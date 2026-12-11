// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch11_viral_newtools/class8_ch11_net_folder.html ("Net Folder: Will It Make a Cube?", M2.S13.T13.C75.2D1; the HTML's own id was class8_ch11_net_folder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S13.T13.C75.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Net Folder: Will It Make a Cube? board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Net Folder: Will It Make a Cube?"></svg>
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
/* Net Folder: Will It Make a Cube? · M2.S13.T13.C75.2D1 · CBSE Class 8 maths ch 11 Exploring Some Geometric Themes.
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
var TOOL_ID = "M2.S13.T13.C75.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch11:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Net Folder: Will It Make a Cube?
// KEY: net_folder
// PICS: hero_net

/* NCERT Class 8 ch 11 (Exploring Some Geometric Themes), nets of a cube and a cuboid.
   Learning object: every net is GIVEN, and the fold is SHOWN. The child predicts, presses Fold and watches six flat pieces wrap into a closed solid, or visibly
   fail (two squares land on one face, one face is left open), then marks / picks from what the animation showed. Nothing is assembled by hand.
   The fold is real geometry: every piece is a 3D rectangle hinged on the edge it shares with its parent, rotated 90 degrees about that edge, and the result
   (which face each piece lands on, which faces clash, which face stays open) is computed from where the pieces ended up - nothing is hard-coded. */
Object.assign(STR, {
  title: ["Net Folder: Will It Make a Cube?", "नेट फोल्डर: क्या यह घन बनेगा?", "નેટ ફોલ્ડર: શું સમઘન બનશે?"],
  blurb: ["Guess first. Then watch the net fold!", "पहले अनुमान लगाओ। फिर जाल को मुड़ते देखो!", "પહેલાં અંદાજ લગાવો. પછી નેટને વળતી જુઓ!"],
  finishTitle: ["Nets of a cube and a cuboid", "घन और घनाभ के जाल", "સમઘન અને લંબઘનની નેટ"],
  fold: ["Fold", "मोड़ें", "વાળો"], unfold: ["Unfold", "खोलें", "ખોલો"],
  markY: ["Cube", "घन", "સમઘન"], markN: ["Not a cube", "घन नहीं", "સમઘન નહીં"],
  /* tasks */
  tPredGiven: ["Look at the net. Will it fold into a cube?", "जाल को देखो। क्या यह घन में मुड़ेगा?", "નેટ જુઓ. શું તે સમઘનમાં વળશે?"],
  tFold1: ["Press Fold. Square B is the bottom.", "मोड़ें दबाओ। वर्ग B नीचे है।", "વાળો દબાવો. ચોરસ B નીચે છે."],
  tFoldGo: ["Press Fold and watch the squares wrap.", "मोड़ें दबाओ और वर्गों को लिपटते देखो।", "વાળો દબાવો અને ચોરસને વીંટાતા જુઓ."],
  tOpp: ["Which square is opposite the bottom square B?", "नीचे वाले वर्ग B के सामने कौन-सा वर्ग है?", "નીચેના ચોરસ B ની સામે કયો ચોરસ છે?"],
  tMark: ["Fold each shape. Is it a cube net?", "हर आकृति को मोड़ो। क्या यह घन का जाल है?", "દરેક આકૃતિને વાળો. શું તે સમઘનની નેટ છે?"],
  tTour: ["Fold at least {n} of the 11 cube nets.", "घन के 11 जालों में से कम से कम {n} मोड़ो।", "સમઘનની 11 નેટમાંથી ઓછામાં ઓછી {n} વાળો."],
  tBoxTour: ["Fold both nets of the 4 × 2 × 1 cm cuboid.", "4 × 2 × 1 सेमी के घनाभ के दोनों जाल मोड़ो।", "4 × 2 × 1 સેમીના લંબઘનની બંને નેટ વાળો."],
  tHow: ["How many different nets make a cube?", "घन के कितने अलग-अलग जाल बनते हैं?", "સમઘનની કેટલી અલગ નેટ બને છે?"],
  tClose: ["Which net closed into the cuboid?", "कौन-सा जाल घनाभ में बंद हुआ?", "કઈ નેટ લંબઘનમાં બંધ થઈ?"],
  tArea: ["A cuboid is 4 cm by 2 cm by 1 cm. What is the area of its net?", "एक घनाभ 4 सेमी, 2 सेमी, 1 सेमी का है। उसके जाल का क्षेत्रफल?", "એક લંબઘન 4 સેમી, 2 સેમી, 1 સેમી નો છે. તેની નેટનું ક્ષેત્રફળ?"],
  /* stage prompts (the message pill: 44 characters or fewer in every language) */
  sayPred: ["Think, then pick Yes or No.", "सोचो, फिर हाँ या नहीं चुनो।", "વિચારો, પછી હા કે ના પસંદ કરો."],
  sayPick: ["Think. Pick an answer.", "सोचो। उत्तर चुनो।", "વિચારો. જવાબ પસંદ કરો."],
  sayFold: ["Press Fold and watch.", "मोड़ें दबाओ और देखो।", "વાળો દબાવો અને જુઓ."],
  sayMark: ["Fold a shape. Then mark it.", "आकृति मोड़ो। फिर निशान लगाओ।", "આકૃતિ વાળો. પછી નિશાન કરો."],
  sayTour: ["Use the arrows. Press Fold.", "तीर दबाओ। मोड़ें दबाओ।", "તીર દબાવો. વાળો દબાવો."],
  sayOpp: ["Look at the cube. Pick the opposite square.", "घन को देखो। सामने वाला वर्ग चुनो।", "સમઘન જુઓ. સામેનો ચોરસ પસંદ કરો."],
  sayArea: ["Add up all six rectangles.", "छहों आयतों का क्षेत्रफल जोड़ो।", "છએ લંબચોરસનું ક્ષેત્રફળ ઉમેરો."],
  /* what the fold showed */
  mCube: ["It folds into a cube!", "यह घन में मुड़ गया!", "તે સમઘનમાં વળી ગયું!"],
  mClash: ["Two squares overlap. One face is open.", "दो वर्ग एक-दूसरे पर आए। एक फलक खुला है।", "બે ચોરસ એકબીજા પર આવ્યા. એક સપાટી ખુલ્લી છે."],
  mBoxOk: ["It closes into the cuboid!", "यह घनाभ में बंद हो गया!", "તે લંબઘનમાં બંધ થયું!"],
  mBoxBad: ["It does not close. Some faces clash.", "यह बंद नहीं हुआ। कुछ फलक टकराते हैं।", "તે બંધ થયું નહીં. કેટલીક સપાટી અથડાય છે."],
  mBoxEdge: ["Joined edges are not equal.", "जुड़ी कोरें बराबर नहीं हैं।", "જોડાતી ધાર સરખી નથી."],
  vCube: ["A cube!", "घन बन गया!", "સમઘન બન્યો!"], vNoCube: ["Not a cube", "घन नहीं बना", "સમઘન ન બન્યો"],
  vBox: ["A cuboid!", "घनाभ बन गया!", "લંબઘન બન્યો!"], vNoBox: ["Does not close", "बंद नहीं हुआ", "બંધ ન થયું"],
  /* results */
  rPred: ["Right! Now you can predict a fold.", "सही! अब तुम मोड़ का अनुमान लगा सकते हो।", "સાચું! હવે તમે વળવાનો અંદાજ લગાવી શકો."],
  rFoldOk: ["The faces meet. No overlaps!", "फलक आपस में मिलते हैं। कोई टकराव नहीं!", "સપાટીઓ મળે છે. કોઈ અથડામણ નથી!"],
  rFoldNo: ["Both extras land on one face.", "दोनों बचे वर्ग एक ही फलक पर आए।", "બંને ચોરસ એક જ સપાટી પર આવ્યા."],
  rOpp: ["Yes! {x} is opposite B.", "हाँ! {x}, B के सामने है।", "હા! {x}, B ની સામે છે."],
  rMark: ["All the marks are right!", "सभी निशान सही हैं!", "બધાં નિશાન સાચાં છે!"],
  rTour: ["{n} nets folded. Well done!", "{n} जाल मोड़े। शाबाश!", "{n} નેટ વાળી. શાબાશ!"],
  rHow: ["Yes! A cube has 11 nets.", "हाँ! घन के 11 जाल हैं।", "હા! સમઘનની 11 નેટ છે."],
  rBoxTour: ["One closes. One does not.", "एक बंद हुआ। एक नहीं हुआ।", "એક બંધ થયું. એક ન થયું."],
  rClose: ["Yes! Equal edges close the box.", "हाँ! बराबर कोरें डिब्बा बंद करती हैं।", "હા! સરખી ધાર ડબ્બો બંધ કરે છે."],
  rArea: ["Yes! {n} sq cm in all.", "हाँ! कुल {n} वर्ग सेमी।", "હા! કુલ {n} ચો સેમી."],
  missPred: ["Not quite. Think where squares land.", "ठीक नहीं। सोचो वर्ग कहाँ आएँगे।", "બરાબર નથી. વિચારો ચોરસ ક્યાં આવશે."],
  missOpp: ["Look at the cube. Which is on top?", "घन को देखो। ऊपर कौन-सा है?", "સમઘન જુઓ. ઉપર કયો છે?"],
  missMark: ["Some marks are wrong. Fold to check.", "कुछ निशान गलत हैं। मोड़कर जाँचो।", "કેટલાં નિશાન ખોટાં છે. વાળીને ચકાસો."],
  missHow: ["Count the different nets again.", "अलग-अलग जाल फिर गिनो।", "અલગ નેટ ફરી ગણો."],
  missClose: ["Look at which net closed.", "देखो कौन-सा जाल बंद हुआ।", "જુઓ કઈ નેટ બંધ થઈ."],
  missArea: ["Add the areas of all six pieces.", "सभी छह टुकड़ों के क्षेत्रफल जोड़ो।", "બધા છ ટુકડાના ક્ષેત્રફળ ઉમેરો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansFold: ["See how the faces meet.", "देखो फलक कैसे मिलते हैं।", "સપાટીઓ કેવી મળે છે તે જુઓ."],
  ansMark: ["The marks are fixed for you.", "निशान तुम्हारे लिए ठीक कर दिए।", "નિશાન તમારા માટે સુધાર્યાં છે."],
  ansTour: ["Some nets are folded for you.", "तुम्हारे लिए कुछ जाल मोड़ दिए।", "તમારા માટે કેટલીક નેટ વાળી છે."],
  /* hints: three rungs, orienting -> strategic -> specific */
  hP1: ["Which square will be the bottom?", "कौन-सा वर्ग नीचे होगा?", "કયો ચોરસ નીચે હશે?"],
  hP2: ["The other squares wrap around it.", "बाकी वर्ग उसके चारों ओर लिपटते हैं।", "બાકીના ચોરસ તેની ફરતે વીંટાય છે."],
  hP3: ["Do two squares land on one face?", "क्या दो वर्ग एक फलक पर आते हैं?", "શું બે ચોરસ એક સપાટી પર આવે છે?"],
  hF1: ["The bottom square stays flat.", "नीचे वाला वर्ग समतल रहता है।", "નીચેનો ચોરસ સપાટ રહે છે."],
  hF2: ["Each square wraps up around it.", "हर वर्ग उसके चारों ओर ऊपर उठता है।", "દરેક ચોરસ તેની ફરતે ઉપર ઊઠે છે."],
  hF3: ["Watch which face each square reaches.", "देखो हर वर्ग किस फलक पर पहुँचता है।", "જુઓ દરેક ચોરસ કઈ સપાટી પર પહોંચે છે."],
  hO1: ["Find the bottom square B.", "नीचे वाला वर्ग B ढूँढो।", "નીચેનો ચોરસ B શોધો."],
  hO2: ["Which square lands on the top?", "कौन-सा वर्ग ऊपर आता है?", "કયો ચોરસ ઉપર આવે છે?"],
  hO3: ["The top face is opposite the bottom.", "ऊपर का फलक नीचे के सामने होता है।", "ઉપરની સપાટી નીચેની સામે હોય છે."],
  hB1: ["A row of four wraps into four sides.", "चार की पंक्ति चार बगल के फलक बनाती है।", "ચારની હરોળ ચાર બાજુની સપાટી બનાવે છે."],
  hB2: ["Where would the top and bottom go?", "ऊपर और नीचे का फलक कहाँ जाएगा?", "ઉપર અને નીચેની સપાટી ક્યાં જશે?"],
  hM1: ["Which squares land on one face?", "कौन-से वर्ग एक फलक पर आएँगे?", "કયા ચોરસ એક સપાટી પર આવશે?"],
  hM2: ["Press Fold to test your guess.", "अपना अनुमान जाँचने के लिए मोड़ें दबाओ।", "અંદાજ ચકાસવા વાળો દબાવો."],
  hM3: ["A shape that clashes is not a net.", "जो आकृति टकराए, वह जाल नहीं है।", "જે આકૃતિ અથડાય તે નેટ નથી."],
  hT1: ["Press the arrows to see another net.", "दूसरा जाल देखने के लिए तीर दबाओ।", "બીજી નેટ જોવા તીર દબાવો."],
  hT2: ["Press Fold to watch it wrap.", "लिपटते देखने के लिए मोड़ें दबाओ।", "વીંટાતી જોવા વાળો દબાવો."],
  hT3: ["Turned or flipped nets are the same net.", "घुमाया या पलटा जाल वही जाल है।", "ફેરવેલી કે ઉલટાવેલી નેટ એ જ નેટ છે."],
  hC1: ["Look at the strip of nets.", "जालों की पट्टी को देखो।", "નેટની પટ્ટી જુઓ."],
  hC2: ["A turned or flipped net counts once.", "घुमाया या पलटा जाल एक ही गिना जाता है।", "ફેરવેલી કે ઉલટાવેલી નેટ એક જ ગણાય."],
  hC3: ["Count the different shapes that folded.", "मुड़ने वाली अलग आकृतियाँ गिनो।", "વળતી અલગ આકૃતિઓ ગણો."],
  hX1: ["Press Fold on each net.", "हर जाल पर मोड़ें दबाओ।", "દરેક નેટ પર વાળો દબાવો."],
  hX2: ["Joined edges must be equal in length.", "जुड़ी कोरें बराबर लंबाई की हों।", "જોડાતી ધાર સરખી લંબાઈની હોય."],
  hX3: ["Watch if all six faces meet.", "देखो क्या सभी छह फलक मिलते हैं।", "જુઓ શું બધી છ સપાટી મળે છે."],
  hK1: ["Which net closed all six faces?", "किस जाल के सभी छह फलक बंद हुए?", "કઈ નેટની બધી છ સપાટી બંધ થઈ?"],
  hK3: ["Fold each net again to check.", "जाँचने के लिए हर जाल फिर मोड़ो।", "ચકાસવા દરેક નેટ ફરી વાળો."],
  hA1: ["Find the area of each rectangle.", "हर आयत का क्षेत्रफल निकालो।", "દરેક લંબચોરસનું ક્ષેત્રફળ કાઢો."],
  hA2: ["The sizes are 4×2, 4×1 and 2×1.", "आकार 4×2, 4×1 और 2×1 हैं।", "કદ 4×2, 4×1 અને 2×1 છે."],
  hA3: ["Each size comes twice. Add all six.", "हर आकार दो बार है। सभी छह जोड़ो।", "દરેક કદ બે વાર છે. બધા છ ઉમેરો."],
  /* working */
  wCube1: ["Six joined squares fold into a cube only when no two land on one face.", "छह जुड़े वर्ग तभी घन बनाते हैं जब कोई दो एक फलक पर न आएँ।", "છ જોડાયેલા ચોરસ ત્યારે જ સમઘન બનાવે જ્યારે કોઈ બે એક સપાટી પર ન આવે."],
  wCross: ["B is the bottom, so D lands on the top.", "B नीचे है, इसलिए D ऊपर आता है।", "B નીચે છે, તેથી D ઉપર આવે છે."],
  wCross2: ["A is opposite C. L is opposite R.", "A, C के सामने है। L, R के सामने है।", "A, C ની સામે છે. L, R ની સામે છે."],
  wRow: ["Both extras on one side meet the same face.", "एक ही ओर के दोनों वर्ग एक फलक पर मिलते हैं।", "એક જ બાજુના બંને ચોરસ એક સપાટી પર મળે છે."],
  wEleven: ["There are exactly 11 different nets of a cube.", "घन के ठीक 11 अलग-अलग जाल हैं।", "સમઘનની બરાબર 11 અલગ નેટ છે."],
  wEleven2: ["A turned or flipped net is the same net.", "घुमाया या पलटा जाल वही जाल है।", "ફેરવેલી કે ઉલટાવેલી નેટ એ જ નેટ છે."],
  wBox: ["A cuboid net has three pairs of equal rectangles.", "घनाभ के जाल में बराबर आयतों के तीन जोड़े होते हैं।", "લંબઘનની નેટમાં સરખા લંબચોરસની ત્રણ જોડ હોય છે."],
  /* board words */
  nNet: ["Net {k} of {n}", "जाल {k} / {n}", "નેટ {k} / {n}"],
  oNet: ["Net {n}", "जाल {n}", "નેટ {n}"],
  sqcm: ["{n} sq cm", "{n} वर्ग सेमी", "{n} ચો સેમી"]
});

/* ---------------------------------------------------------------- the geometry */
var NCOL = ["#4E81B6", "#6DBE8C", "#F2B705", "#E58BA8", "#8D7BEF", "#5CC1D6"], CLASHC = "#D9604C";
var YAW = 0.5, PIT = 0.7;                                      /* the camera */
function id3() { return [1, 0, 0, 0, 0, 1, 0, 0, 0, 0, 1, 0]; }
function m3(A, B) {   /* the move A after the move B (3 x 4 affine) */
  var o = [], i, j;
  for (i = 0; i < 3; i++) {
    for (j = 0; j < 3; j++) o.push(A[i * 4] * B[j] + A[i * 4 + 1] * B[4 + j] + A[i * 4 + 2] * B[8 + j]);
    o.push(A[i * 4] * B[3] + A[i * 4 + 1] * B[7] + A[i * 4 + 2] * B[11] + A[i * 4 + 3]);
  }
  return o;
}
function ap3(M, p) { return [M[0] * p[0] + M[1] * p[1] + M[2] * p[2] + M[3], M[4] * p[0] + M[5] * p[1] + M[6] * p[2] + M[7], M[8] * p[0] + M[9] * p[1] + M[10] * p[2] + M[11]]; }
function rotAxis(a, u, phi) {   /* turn by phi about the line through a along the unit vector u */
  var c = Math.cos(phi), s = Math.sin(phi), t = 1 - c, x = u[0], y = u[1], z = u[2], i;
  var R3 = [t * x * x + c, t * x * y - s * z, t * x * z + s * y, t * x * y + s * z, t * y * y + c, t * y * z - s * x, t * x * z - s * y, t * y * z + s * x, t * z * z + c], o = [];
  for (i = 0; i < 3; i++) o.push(R3[i * 3], R3[i * 3 + 1], R3[i * 3 + 2], a[i] - (R3[i * 3] * a[0] + R3[i * 3 + 1] * a[1] + R3[i * 3 + 2] * a[2]));
  return o;
}
function adjOf(p, q) {   /* the boundary two rectangles share, in grid units (y down), or null */
  var lo, hi, X, Y;
  if (p.x + p.w === q.x || q.x + q.w === p.x) {
    lo = Math.max(p.y, q.y); hi = Math.min(p.y + p.h, q.y + q.h);
    if (hi - lo > 1e-6) { X = p.x + p.w === q.x ? q.x : p.x; return { a: [X, lo], b: [X, hi], vert: true, at: X, pe: [p.y, p.y + p.h], qe: [q.y, q.y + q.h], la: p.h, lb: q.h, len: hi - lo }; }
  }
  if (p.y + p.h === q.y || q.y + q.h === p.y) {
    lo = Math.max(p.x, q.x); hi = Math.min(p.x + p.w, q.x + q.w);
    if (hi - lo > 1e-6) { Y = p.y + p.h === q.y ? q.y : p.y; return { a: [lo, Y], b: [hi, Y], vert: false, at: Y, pe: [p.x, p.x + p.w], qe: [q.x, q.x + q.w], la: p.w, lb: q.w, len: hi - lo }; }
  }
  return null;
}
function buildModel(its, base) {   /* the fold tree: BFS from the bottom piece; each child hinges on the edge it shares with its parent */
  var n = its.length, adjs = [], i, j, dep = [], par = [], hg = [], seen = [], ord = [base], q = [base], k, maxDep = 0;
  for (i = 0; i < n; i++) for (j = i + 1; j < n; j++) { var A0 = adjOf(its[i], its[j]); if (A0) { A0.i = i; A0.j = j; adjs.push(A0); } }
  seen[base] = true; dep[base] = 0; par[base] = -1;
  while (q.length) {
    k = q.shift();
    adjs.forEach(function (A1) {
      var o = A1.i === k ? A1.j : A1.j === k ? A1.i : -1;
      if (o >= 0 && !seen[o]) { seen[o] = true; dep[o] = dep[k] + 1; par[o] = k; hg[o] = A1; maxDep = Math.max(maxDep, dep[o]); ord.push(o); q.push(o); }
    });
  }
  return { ok: ord.length === n, ord: ord, dep: dep, par: par, hg: hg, maxDep: maxDep, adjs: adjs };
}
function cornersOf(it) { return [[it.x, -it.y, 0], [it.x + it.w, -it.y, 0], [it.x + it.w, -(it.y + it.h), 0], [it.x, -(it.y + it.h), 0]]; }
function poseOf(its, M, tL) {   /* the 3D corners of every piece when the fold has reached level tL (0 = flat .. maxDep = closed) */
  var Ms = [], out = [];
  M.ord.forEach(function (i) {
    var T0;
    if (M.par[i] < 0) T0 = id3();
    else {
      var h = M.hg[i], a = [h.a[0], -h.a[1], 0], b = [h.b[0], -h.b[1], 0], u = [b[0] - a[0], b[1] - a[1], 0], ul = Math.hypot(u[0], u[1]) || 1;
      u = [u[0] / ul, u[1] / ul, 0];
      var cc = [its[i].x + its[i].w / 2, -(its[i].y + its[i].h / 2)], mid = [(a[0] + b[0]) / 2, (a[1] + b[1]) / 2], d = [cc[0] - mid[0], cc[1] - mid[1]], dp = d[0] * u[0] + d[1] * u[1];
      d = [d[0] - dp * u[0], d[1] - dp * u[1]]; var dl = Math.hypot(d[0], d[1]) || 1; d = [d[0] / dl, d[1] / dl];
      var sg = (u[0] * d[1] - u[1] * d[0]) >= 0 ? 1 : -1, p = ease(clampN(tL - (M.dep[i] - 1), 0, 1));
      T0 = m3(Ms[M.par[i]], rotAxis(a, u, sg * p * Math.PI / 2));
    }
    Ms[i] = T0; out[i] = cornersOf(its[i]).map(function (c) { return ap3(T0, c); });
  });
  return out;
}
function boxFaces(b, H) {   /* the six faces of the box standing on piece b: bottom, top, x0, x1, y0, y1 as [minx,maxx,miny,maxy,minz,maxz] */
  var x0 = b.x, x1 = b.x + b.w, y0 = -(b.y + b.h), y1 = -b.y;
  return [[x0, x1, y0, y1, 0, 0], [x0, x1, y0, y1, H, H], [x0, x0, y0, y1, 0, H], [x1, x1, y0, y1, 0, H], [x0, x1, y0, y0, 0, H], [x0, x1, y1, y1, 0, H]];
}
function faceQuad(f) {   /* the four corners of a face given as a bounding box */
  var x0 = f[0], x1 = f[1], y0 = f[2], y1 = f[3], z0 = f[4], z1 = f[5];
  if (z0 === z1) return [[x0, y0, z0], [x1, y0, z0], [x1, y1, z0], [x0, y1, z0]];
  if (x0 === x1) return [[x0, y0, z0], [x0, y1, z0], [x0, y1, z1], [x0, y0, z1]];
  return [[x0, y0, z0], [x1, y0, z0], [x1, y0, z1], [x0, y0, z1]];
}
function classify(its, M, base, H) {   /* which face of the box each folded piece lands on; valid = every face exactly once */
  var pose = poseOf(its, M, M.maxDep), faces = boxFaces(its[base], H), cnt = [0, 0, 0, 0, 0, 0], of = [];
  pose.forEach(function (cs, i) {
    var mn = [9e9, 9e9, 9e9], mx = [-9e9, -9e9, -9e9];
    cs.forEach(function (p) { for (var a = 0; a < 3; a++) { mn[a] = Math.min(mn[a], p[a]); mx[a] = Math.max(mx[a], p[a]); } });
    of[i] = -1;
    faces.forEach(function (f, k) { if (Math.abs(mn[0] - f[0]) + Math.abs(mx[0] - f[1]) + Math.abs(mn[1] - f[2]) + Math.abs(mx[1] - f[3]) + Math.abs(mn[2] - f[4]) + Math.abs(mx[2] - f[5]) < 1e-3) of[i] = k; });
    if (of[i] >= 0) cnt[of[i]]++;
  });
  return { of: of, cnt: cnt, faces: faces, valid: cnt.every(function (c) { return c === 1; }) && of.every(function (k) { return k >= 0; }) };
}
function clashed(res, i) { return res.of[i] < 0 || res.cnt[res.of[i]] > 1; }

/* ---- nets as sets of cells ---- */
function xf(c, t) { var x = c[0], y = c[1], s; if (t & 4) { s = x; x = y; y = s; } if (t & 1) x = -x; if (t & 2) y = -y; return [x, y]; }
function normCells(cs) {
  var mx = Math.min.apply(null, cs.map(function (c) { return c[0]; })), my = Math.min.apply(null, cs.map(function (c) { return c[1]; }));
  return cs.map(function (c) { return [c[0] - mx, c[1] - my]; }).sort(function (a, b) { return a[1] - b[1] || a[0] - b[0]; });
}
function cellKey(cs) { return cs.map(function (c) { return c[0] + "," + c[1]; }).join(";"); }
function canonOf(cs) { var best = null, t; for (t = 0; t < 8; t++) { var k = cellKey(normCells(cs.map(function (c) { return xf(c, t); }))); if (best === null || k < best) best = k; } return best; }
function cubeOK(cs) {
  var its = cs.map(function (c) { return { x: c[0], y: c[1], w: 1, h: 1 }; }), M = buildModel(its, 0);
  return M.ok && classify(its, M, 0, 1).valid;
}
var NETS = null;
function netList() {   /* the nets of a cube, found by trying every hexomino: there must be exactly 11 */
  if (NETS) return NETS;
  var cur = [[[0, 0]]], k;
  for (k = 1; k < 6; k++) {
    var seen = {}, nxt = [];
    cur.forEach(function (cs) {
      cs.forEach(function (c) {
        [[1, 0], [-1, 0], [0, 1], [0, -1]].forEach(function (d) {
          var p = [c[0] + d[0], c[1] + d[1]];
          if (cs.some(function (q) { return q[0] === p[0] && q[1] === p[1]; })) return;
          var ns = cs.concat([p]), key = canonOf(ns);
          if (!seen[key]) { seen[key] = 1; nxt.push(normCells(ns)); }
        });
      });
    });
    cur = nxt;
  }
  NETS = cur.filter(cubeOK); return NETS;
}
var CROSS = [[2, 0], [2, 1], [2, 2], [2, 3], [1, 1], [3, 1]];              /* A B C D L R : the column ABCD with L and R beside B */
var STAIR = [[0, 0], [1, 0], [1, 1], [2, 1], [2, 2], [3, 2]];
var ROWX = [[1, 2], [2, 2], [3, 2], [4, 2], [1, 1], [4, 1]];
var S_NO = [[0, 1], [1, 1], [2, 1], [3, 1], [1, 2], [2, 2]], S_YES = [[0, 0], [1, 0], [2, 0], [2, 1], [3, 1], [4, 1]];
var CROSSKEY = canonOf(CROSS);

var CUBD = [[4, 2], [4, 2], [4, 1], [4, 1], [2, 1], [2, 1]];   /* the six rectangles of the 4 x 2 x 1 cuboid: length, breadth */
var N141 = [[0, 0], [0, 1], [1, 1], [2, 1], [3, 1], [3, 2]];   /* a row of four, one extra above one end, one below the other */
var N231 = [[0, 0], [1, 0], [1, 1], [2, 1], [3, 1], [1, 2]];   /* rows of 2, 3 and 1 */
var BLOCK = [[0, 0], [1, 0], [0, 1], [1, 1], [0, 2], [1, 2]];  /* six squares in a 2 x 3 block: not a net */
var CUBX = [[1, 3, 0], [1, 0, 0], [1, 2, 0], [1, 5, 0], [0, 3, 1], [5, 3, 1]];   /* a net that closes into the 4 x 2 x 1 cuboid: x, y, rot for each piece */
var CUBW = [[1, 2, 0], [1, 4, 0], [1, 1, 0], [0, 0, 0], [5, 3, 0], [5, 1, 0]];   /* one that does not: joined edges of different lengths */
function cubRects(a) { return a.map(function (c, i) { var d = CUBD[i]; return [c[0], c[1], c[2] ? d[1] : d[0], c[2] ? d[0] : d[1]]; }); }

/* ---- the nets of every card: all of them GIVEN ---- */
var RR = [
  { n: 0, steps: ["pickP", "fold", "pickO"], nets: [{ cells: CROSS, base: 1 }], labels: "ABCDLR" },
  { n: 1, steps: ["pickP", "fold"], nets: [{ cells: ROWX, base: 1 }] },
  { n: 2, steps: ["pickP", "fold"], nets: [{ cells: STAIR }] },
  { n: 3, steps: ["mark"], nets: [{ cells: N141 }, { cells: S_NO }, { cells: N231 }, { cells: BLOCK }, { cells: S_YES }] },
  { n: 4, steps: ["tour", "pickC"], need: 6, all: true },
  { n: 5, steps: ["tour", "pickK", "pickA"], cuboid: true, need: 2, nets: [{ rects: cubRects(CUBW), base: 0 }, { rects: cubRects(CUBX), base: 0 }] }
];
function netsOf(r) { if (!r.nets) r.nets = netList().map(function (cs) { return { cells: cs }; }); return r.nets; }
function bestBase(its) {   /* the piece to stand on: the one that makes the fewest folds in a row */
  var b = 0, bd = 99, i; for (i = 0; i < its.length; i++) { var M = buildModel(its, i); if (M.ok && M.maxDep < bd) { bd = M.maxDep; b = i; } } return b;
}
function modelOf(r, k) {   /* one net, built once: its pieces, the fold tree, where each piece lands, and whether it closes */
  var ns = netsOf(r); r._m = r._m || []; if (r._m[k]) return r._m[k];
  var n = ns[k], its = n.rects ? n.rects.map(function (a) { return { x: a[0], y: a[1], w: a[2], h: a[3] }; }) : n.cells.map(function (c) { return { x: c[0], y: c[1], w: 1, h: 1 }; });
  var base = n.base != null ? n.base : bestBase(its), M = buildModel(its, base), res = M.ok ? classify(its, M, base, 1) : null;
  r._m[k] = { its: its, base: base, M: M, ok: M.ok, res: res, valid: !!(M.ok && res.valid), mism: r.cuboid && M.ok ? mismatches(its, M) : [] };
  return r._m[k];
}
function mismatches(its, M) { return M.adjs.filter(function (A) { return Math.abs(A.la - A.len) > 1e-6 || Math.abs(A.lb - A.len) > 1e-6; }); }
function areaOf(cm) { var s = 0; cm.its.forEach(function (t) { s += t.w * t.h; }); return s; }
function foldDur(M) { return 650 * M.maxDep + 250; }
function curF(w, M) {   /* how far the fold has gone, 0 (flat) .. 1 (closed) */
  if (!w.t0) return w.f;
  var dur = foldDur(M) * Math.abs(w.f1 - w.f0), p = dur > 0 ? clampN((now() - w.t0) / dur, 0, 1) : 1;
  return w.f0 + (w.f1 - w.f0) * p;
}
function settle(r, w) {   /* a fold or unfold that has run its course: say what it showed */
  if (!w.t0) return;
  var cm = modelOf(r, w.k), dur = foldDur(cm.M) * Math.abs(w.f1 - w.f0);
  if (now() - w.t0 < dur) return;
  w.f = w.f1; w.t0 = 0;
  if (w.f < 1) return;
  w.done[w.k] = true;
  if (r.cuboid) { if (cm.valid) { sfx.ok(); say(tr("mBoxOk"), "good"); } else { sfx.miss(); say(tr(cm.mism.length ? "mBoxEdge" : "mBoxBad"), "info"); } }
  else if (cm.valid) { sfx.ok(); say(tr("mCube"), "good"); } else { sfx.miss(); say(tr("mClash"), "info"); }
}
function foldPress() {   /* Fold, or Unfold; pressed again mid-way it turns round */
  var r = roundOf(), w = S.w, cm = modelOf(r, w.k), f = curF(w, cm.M), to = w.t0 ? 1 - w.f1 : (w.f >= 1 ? 0 : 1);
  w.f0 = f; w.f1 = to; w.f = f; w.t0 = now(); sfx.fold(); tween(foldDur(cm.M) * Math.abs(to - f) + 80);
}
function gotoNet(d) {
  var r = roundOf(), w = S.w, n = netsOf(r).length; w.k = (w.k + d + n) % n; w.f = 0; w.t0 = 0; w.f0 = 0; w.f1 = 0; sfx.pop();
}
function setMark(v) { var w = S.w; if (S.closed) return; w.mark[w.k] = v; sfx.tick(); }
function nDone(w) { return w.done.filter(Boolean).length; }
function markOk(r, w) { return netsOf(r).every(function (n, k) { return w.mark[k] === modelOf(r, k).valid; }); }

/* ---------------------------------------------------------------- drawing */
var FACEN = [[0, 0, -1], [0, 0, 1], [-1, 0, 0], [1, 0, 0], [0, -1, 0], [0, 1, 0]];
function proj(p, s, yaw, pit) { var ca = Math.cos(yaw), sa = Math.sin(yaw), x1 = p[0] * ca - p[1] * sa, y1 = p[0] * sa + p[1] * ca; return { x: x1 * s, y: -(p[2] * Math.cos(pit) + y1 * Math.sin(pit)) * s, d: y1 * Math.cos(pit) - p[2] * Math.sin(pit) }; }
function camOf(yaw, pit) { return [-Math.cos(pit) * Math.sin(yaw), -Math.cos(pit) * Math.cos(yaw), Math.sin(pit)]; }   /* the direction from the solid to the camera */
function outN(cs) {   /* the outer side of a piece in a pose */
  var e1 = [cs[1][0] - cs[0][0], cs[1][1] - cs[0][1], cs[1][2] - cs[0][2]], e2 = [cs[3][0] - cs[0][0], cs[3][1] - cs[0][1], cs[3][2] - cs[0][2]];
  return [e1[1] * e2[2] - e1[2] * e2[1], e1[2] * e2[0] - e1[0] * e2[2], e1[0] * e2[1] - e1[1] * e2[0]];
}
function dot3(a, b) { return a[0] * b[0] + a[1] * b[1] + a[2] * b[2]; }
function bestYaw(cm, full) {   /* when the fold clashes, turn the camera to the side where the clashing faces and the open face can be seen */
  var best = 0, bs = -1, k;
  for (k = 0; k < 4; k++) {
    var cam = camOf(YAW + k * Math.PI / 2, PIT), sc = 0;
    full.forEach(function (cs, i) { if (clashed(cm.res, i) && dot3(outN(cs), cam) > 1e-6) sc += 4; });
    cm.res.cnt.forEach(function (c, f) { if (!c && dot3(FACEN[f], cam) > 1e-6) sc += 3; });
    if (sc > bs) { bs = sc; best = k; }
  }
  return YAW + (best === 3 ? -Math.PI / 2 : best * Math.PI / 2);
}
function labTxt(g, s, x, y, o) {   /* a board label: 31 units or more, centred on (x, y) */
  o = o || {}; var t = txt(g, s, x, y + T[o.size || "label"] * 0.35, { size: o.size || "label", anchor: "middle", fill: o.fill || "#1D2330" }); return t;
}
function stage3d(g, r, cm, f, P, o) {   /* the animation: the net seen from above, tipping and folding into the closed solid */
  o = o || {};
  var tL = f * cm.M.maxDep, pose = poseOf(cm.its, cm.M, tL), full = poseOf(cm.its, cm.M, cm.M.maxDep), flat = poseOf(cm.its, cm.M, 0);
  var yawEnd = cm.valid ? YAW : bestYaw(cm, full), HP = Math.PI / 2;
  var bnd = function (ps, yw, pt, cap) {   /* the projected extent of a pose at scale 1, and the scale at which it fills the stage */
    var mn = [9e9, 9e9], mx = [-9e9, -9e9];
    ps.forEach(function (cs) { cs.forEach(function (p) { var q = proj(p, 1, yw, pt); mn[0] = Math.min(mn[0], q.x); mx[0] = Math.max(mx[0], q.x); mn[1] = Math.min(mn[1], q.y); mx[1] = Math.max(mx[1], q.y); }); });
    return { cx: (mn[0] + mx[0]) / 2, cy: (mn[1] + mx[1]) / 2, s: Math.min(cap, (P.w - 24) / Math.max(0.5, mx[0] - mn[0]), (P.h - 24) / Math.max(0.5, mx[1] - mn[1])) };
  };
  var capF = r.cuboid ? 110 : 120, capC = r.cuboid ? 150 : 250;
  var fr = ease(f), yaw = yawEnd * fr, pit = HP + (PIT - HP) * fr;
  var bc = bnd(pose, yaw, pit, capF + (capC - capF) * fr), s = bc.s, vx = bc.cx, vy = bc.cy;   /* the view fits the shape AS IT IS NOW, so no pose ever leaves the stage */
  var ox = P.x + P.w / 2 - s * vx, oy = P.y + P.h / 2 - s * vy, fl = [], cam = camOf(yaw, pit);
  pose.forEach(function (cs, i) {
    var q = cs.map(function (p) { var z = proj(p, s, yaw, pit); return { x: ox + z.x, y: oy + z.y, d: z.d }; });
    fl.push({ i: i, q: q, d: (q[0].d + q[1].d + q[2].d + q[3].d) / 4, front: dot3(outN(cs), cam) > 1e-6 });
  });
  fl.sort(function (a, b) { return b.d - a.d; });
  var atEnd = f >= 0.999, bad = atEnd && !cm.valid && cm.res, flatNow = f < 0.02;
  var sg = grp(g, o.clip ? { "clip-path": "url(#" + o.clip + ")" } : {});
  fl.forEach(function (F) {
    var clash = bad && clashed(cm.res, F.i), cx = (F.q[0].x + F.q[1].x + F.q[2].x + F.q[3].x) / 4, cy = (F.q[0].y + F.q[1].y + F.q[2].y + F.q[3].y) / 4;
    el("path", { d: F.q.map(function (p, k) { return (k ? "L" : "M") + p.x.toFixed(1) + " " + p.y.toFixed(1); }).join(" ") + " Z", fill: clash ? CLASHC : NCOL[F.i], stroke: "#33405A", "stroke-opacity": 0.6, "stroke-width": 3, "stroke-linejoin": "round" }, sg);
    if (r.labels && (!atEnd || F.front)) labTxt(sg, r.labels.charAt(F.i), cx, cy);   /* once closed, only the faces the camera can see keep their letter */
    if (r.cuboid && flatNow) { var t = cm.its[F.i], lb = fmt(t.w) + "×" + fmt(t.h), wd = Math.abs(F.q[1].x - F.q[0].x), ht = Math.abs(F.q[3].y - F.q[0].y); if (measure(lb, T.micro) + 8 <= wd && ht >= 36) labTxt(sg, lb, cx, cy, { size: "micro" }); }
  });
  if (bad) {
    var qOf = {}; fl.forEach(function (F) { qOf[F.i] = F.q; });
    cm.res.cnt.forEach(function (c, k) {
      var face = dot3(FACEN[k], cam) > 1e-6;
      if (c > 1 && face) {   /* two (or more) squares on one face: drawn one inside the other, so both can be seen */
        var on = []; cm.res.of.forEach(function (fk, i) { if (fk === k) on.push(i); });
        on.forEach(function (i, rank) {
          if (!rank) return; var q = qOf[i], mx = (q[0].x + q[1].x + q[2].x + q[3].x) / 4, my = (q[0].y + q[1].y + q[2].y + q[3].y) / 4, sc = 1 - 0.2 * rank;
          el("path", { d: q.map(function (p, j) { return (j ? "L" : "M") + (mx + (p.x - mx) * sc).toFixed(1) + " " + (my + (p.y - my) * sc).toFixed(1); }).join(" ") + " Z", fill: "#B5402F", stroke: "#33405A", "stroke-opacity": 0.6, "stroke-width": 3, "stroke-linejoin": "round" }, sg);
        });
      }
      if (c) return;   /* the open face of the box, outlined (a face turned away is shown through the solid, fainter) */
      var q2 = faceQuad(cm.res.faces[k]).map(function (p) { var z = proj(p, s, yaw, pit); return [ox + z.x, oy + z.y]; });
      el("path", { d: pathOf(q2), fill: face ? CLASHC : "none", "fill-opacity": 0.14, stroke: CLASHC, "stroke-opacity": face ? 1 : 0.6, "stroke-width": face ? 7 : 5, "stroke-dasharray": "14 10", "stroke-linejoin": "round", "pointer-events": "none" }, sg);
    });
  }
  if (o.mism && flatNow) cm.mism.forEach(function (A) {   /* the pair of joined edges that are not equal, in red */
    [[A.pe, -5], [A.qe, 5]].forEach(function (z) {
      var a = A.vert ? [A.at, z[0][0]] : [z[0][0], A.at], b = A.vert ? [A.at, z[0][1]] : [z[0][1], A.at], pa = proj([a[0], -a[1], 0], s, 0, HP), pb = proj([b[0], -b[1], 0], s, 0, HP);
      gline(sg, [ox + pa.x + (A.vert ? z[1] : 0), oy + pa.y + (A.vert ? 0 : z[1])], [ox + pb.x + (A.vert ? z[1] : 0), oy + pb.y + (A.vert ? 0 : z[1])], CLASHC, 9);
    });
  });
}
function thumbNet(g, cm, cx, cy, bw0, bh0, fill, stroke, tcMax) {   /* a flat net, small, from its pieces */
  var cols = 0, rows = 0; cm.its.forEach(function (t) { cols = Math.max(cols, t.x + t.w); rows = Math.max(rows, t.y + t.h); });
  var tc = Math.min(bw0 / cols, bh0 / rows, tcMax || 40), x0 = cx - cols * tc / 2, y0 = cy - rows * tc / 2;
  cm.its.forEach(function (t) { el("rect", { x: x0 + t.x * tc + 1.5, y: y0 + t.y * tc + 1.5, width: t.w * tc - 3, height: t.h * tc - 3, rx: 4, fill: fill, stroke: stroke, "stroke-width": 2 }, g); });
  return tc;
}
function chev(g, cx, cy, col, dir) { el("path", { d: "M" + (cx - dir * 10) + " " + (cy - 24) + " L" + (cx + dir * 14) + " " + cy + " L" + (cx - dir * 10) + " " + (cy + 24), fill: "none", stroke: col, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
function AL(fn) { return function (e) { if (S.screen !== "walk" || S.guide) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* a board control that stays live after the card is done */
function lbtn(parent, id, aria, x, y, w, h, label, fn, o) { return button(parent, id, aria, x, y, w, h, label, AL(fn), o); }
function lay(bw, bh, id) {
  var pk = isPick(id), car = id === "mark" || id === "tour", colW = 250, o = { pk: pk, car: car, colW: colW };
  o.stage = { x: 44, y: 40, w: pk ? bw - 88 : bw - 88 - colW - 22, h: bh - 80 };
  o.col = { x: bw - 44 - colW, y: 40 };
  o.stripH = car ? 70 : 0; o.stripY = o.stage.y + o.stage.h - o.stripH;
  var topH = pk ? 0 : 56, sd = car ? 124 : 0;
  o.D = { x: o.stage.x + sd, y: o.stage.y + topH, w: o.stage.w - 2 * sd, h: o.stage.h - topH - (car ? o.stripH + 14 : 0) };
  return o;
}
function drawStrip(g, r, w, L) {   /* the nets in the set: the one on show, the ones already folded (a tick), the ones marked (a dot) */
  var ns = netsOf(r), n = ns.length, tw = n > 8 ? 86 : 104, gap = 8, total = n * tw + (n - 1) * gap, x0 = L.stage.x + (L.stage.w - total) / 2, y = L.stripY, i;
  for (i = 0; i < n; i++) {
    var x = x0 + i * (tw + gap), here = i === w.k, cmi = modelOf(r, i);
    el("rect", { x: x, y: y, width: tw, height: L.stripH, rx: 14, fill: here ? C.accentPale : "#fff", stroke: here ? C.accent : C.hair, "stroke-width": here ? 5 : 2.5 }, g);
    thumbNet(g, cmi, x + tw / 2, y + L.stripH / 2, tw - 22, L.stripH - 22, here ? "#BFD6EC" : "#E7EDF5", here ? C.accent : "#8FA6C0", 18);
    if (w.done[i]) { el("circle", { cx: x + tw - 14, cy: y + 14, r: 13, fill: C.good }, g); tickMark(g, x + tw - 14, y + 15, 12, "#fff"); }
    else if (w.mark[i] != null) el("circle", { cx: x + tw - 14, cy: y + 14, r: 8, fill: C.accent }, g);
  }
}
function drawAction(g, r, w, id, L) {
  var cm = modelOf(r, w.k), f = curF(w, cm.M), S0 = L.stage, D = L.D, ns = netsOf(r), car = L.car, cx0 = L.col.x;
  stage3d(g, r, cm, f, D, { clip: "ncClip", mism: r.cuboid && !!w.done[w.k] });
  if (car) labTxt(g, tr("nNet", { k: w.k + 1, n: ns.length }), S0.x + 130, S0.y + 28, { size: "label", fill: C.ink });
  if (w.done[w.k] && f >= 0.999 && !w.t0) {   /* what the fold showed, as a badge */
    var ok = cm.valid, tk = r.cuboid ? (ok ? "vBox" : "vNoBox") : (ok ? "vCube" : "vNoCube");
    chip(g, S0.x + S0.w / 2 + (car ? 60 : 0), S0.y + 28, tr(tk), { size: "label", h: 54, fill: ok ? C.goodPale : "#FBE3DC", stroke: ok ? C.good : C.coral, ink: ok ? C.goodDark : C.coralDark });
  }
  var tgt = w.t0 ? w.f1 : (w.f >= 1 ? 1 : 0);   /* where the fold is heading: the button offers the way back */
  lbtn(g, "fold", "Fold", cx0, L.col.y, L.colW, 104, tr(tgt ? "unfold" : "fold"), foldPress, { kind: "primary", size: "prompt" });
  if (car) {
    var ay = D.y + D.h / 2 - 52;
    chev(lbtn(g, "prev", "Previous net", S0.x, ay, 104, 104, null, function () { gotoNet(-1); }, { kind: "ghost", size: "prompt" }), S0.x + 52, ay + 52, C.accent, -1);
    chev(lbtn(g, "next", "Next net", S0.x + S0.w - 104, ay, 104, 104, null, function () { gotoNet(1); }, { kind: "ghost", size: "prompt" }), S0.x + S0.w - 52, ay + 52, C.accent, 1);
    drawStrip(g, r, w, L);
  }
  if (id === "mark") {
    var my = L.col.y + 104 + 22, m = w.mark[w.k];
    button(g, "mark:y", "Cube", cx0, my, L.colW, 104, tr("markY"), A(function () { setMark(true); }), { kind: "ghost", selected: m === true, size: "prompt", disabled: S.closed, dim: false });
    button(g, "mark:n", "Not a cube", cx0, my + 104 + 14, L.colW, 104, tr("markN"), A(function () { setMark(false); }), { kind: "ghost", selected: m === false, size: "prompt", disabled: S.closed, dim: false });
  }
}
function drawPick(g, r, w, id, L) {
  var P = L.stage, ns = netsOf(r), i;
  if (id === "pickP") stage3d(g, r, modelOf(r, 0), 0, P, { clip: "ncClip" });
  else if (id === "pickO") stage3d(g, r, modelOf(r, 0), 1, P, { clip: "ncClip" });
  else if (id === "pickA") stage3d(g, r, modelOf(r, 1), 0, P, { clip: "ncClip" });
  else if (id === "pickK") {
    var hw = P.w / 2;
    for (i = 0; i < 2; i++) { labTxt(g, tr("oNet", { n: i + 1 }), P.x + hw * i + hw / 2, P.y + 34, { size: "label", fill: C.ink }); thumbNet(g, modelOf(r, i), P.x + hw * i + hw / 2, P.y + 52 + (P.h - 52) / 2, hw - 60, P.h - 120, "#BFD6EC", C.accent, 70); }
  } else if (id === "pickC") {
    var per = 6, cw = P.w / per, ch = P.h / 2;
    for (i = 0; i < ns.length; i++) {
      var cxx = P.x + (i % per) * cw + cw / 2, cyy = P.y + Math.floor(i / per) * ch + ch / 2;
      thumbNet(g, modelOf(r, i), cxx, cyy, cw - 22, ch - 30, w.done[i] ? "#BFE3C8" : "#BFD6EC", w.done[i] ? C.good : C.accent, 36);
    }
  }
}
function drawBoard(g, bw, bh) {
  var r = roundOf(), w = S.w, id = stepId(), L = lay(bw, bh, id), P = L.stage;
  settle(r, w);
  el("rect", { x: P.x - 6, y: P.y - 6, width: P.w + 12, height: P.h + 12 }, el("clipPath", { id: "ncClip" }, PATS.sd));
  if (L.pk) drawPick(g, r, w, id, L); else drawAction(g, r, w, id, L);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { k: 0, f: 0, f0: 0, f1: 0, t0: 0, done: [], mark: [] }; },
  onStep: function (r, id, w) { w.k = 0; w.f = 0; w.f0 = 0; w.f1 = 0; w.t0 = 0; },
  task: function (r, id) {
    if (id === "pickP") return tr("tPredGiven");
    if (id === "pickO") return tr("tOpp");
    if (id === "pickA") return tr("tArea");
    if (id === "pickC") return tr("tHow");
    if (id === "pickK") return tr("tClose");
    if (id === "fold") return tr(r.n === 0 ? "tFold1" : "tFoldGo");
    if (id === "mark") return tr("tMark");
    return tr(r.cuboid ? "tBoxTour" : "tTour", { n: r.need });
  },
  say: function (r, id) {
    if (id === "pickP") return tr("sayPred"); if (id === "pickO") return tr("sayOpp"); if (id === "pickA") return tr("sayArea"); if (isPick(id)) return tr("sayPick");
    return tr(id === "fold" ? "sayFold" : id === "mark" ? "sayMark" : "sayTour");
  },
  ready: function (r, id, w) {
    if (id === "fold") return !!w.done[0];
    if (id === "mark") return netsOf(r).every(function (n, k) { return w.mark[k] != null; });
    if (id === "tour") return nDone(w) >= r.need;
    return true;
  },
  judge: function (r, id, w) { return id === "mark" && !markOk(r, w) ? { kind: "mark" } : null; },
  reveal: function (r, id, w) {
    if (id === "fold") { w.k = 0; w.f = 1; w.t0 = 0; w.done[0] = true; }
    if (id === "mark") netsOf(r).forEach(function (n, k) { w.mark[k] = modelOf(r, k).valid; });
    if (id === "tour") { var k; for (k = 0; k < r.need; k++) w.done[k] = true; w.k = r.need - 1; w.f = 1; w.t0 = 0; }
  },
  pick: function (r, id) {
    var cm0 = modelOf(r, 0), cm;
    if (id === "pickA") { var tot = areaOf(modelOf(r, 1)), vol = CUBD[0][0] * CUBD[0][1] * 1; return { opts: [tr("sqcm", { n: tot / 2 }), tr("sqcm", { n: tot }), tr("sqcm", { n: vol })], ans: tr("sqcm", { n: tot }) }; }
    if (id === "pickO") { var top = cm0.ok ? cm0.res.of.indexOf(1) : 3; return { opts: ["C", "D", "L"], ans: r.labels.charAt(top < 0 ? 3 : top) }; }
    if (id === "pickC") return { opts: ["6", "11", "12"], ans: String(netsOf(r).length) };
    if (id === "pickK") { var good = netsOf(r).map(function (n, k) { return modelOf(r, k).valid; }).indexOf(true); return { opts: [tr("oNet", { n: 1 }), tr("oNet", { n: 2 })], ans: tr("oNet", { n: good + 1 }) }; }
    return { opts: [tr("yes"), tr("no")], ans: tr(cm0.valid ? "yes" : "no") };
  },
  truth: function (r) {
    var w = S.w, id = r.steps[r.steps.length - 1];
    if (id === "pickO") return ENG.pick(r, id).ans;
    if (id === "pickA") return String(areaOf(modelOf(r, 1)));
    if (id === "pickC") return String(netsOf(r).length);
    if (id === "mark") return netsOf(r).map(function (n, k) { return modelOf(r, k).valid ? "cube" : "not a cube"; }).join(", ");
    return modelOf(r, 0).valid ? "folds into a cube" : "does not fold into a cube";
  },
  msg: function (r, id, kind) {
    var w = S.w;
    if (id === "pickP") return kind === "right" ? tr("rPred") : kind === "ans" ? tr("ansPick") : tr("missPred");
    if (id === "pickO") return kind === "right" ? tr("rOpp", { x: ENG.pick(r, id).ans }) : kind === "ans" ? tr("ansPick") : tr("missOpp");
    if (id === "pickA") return kind === "right" ? tr("rArea", { n: areaOf(modelOf(r, 1)) }) : kind === "ans" ? tr("ansPick") : tr("missArea");
    if (id === "pickC") return kind === "right" ? tr("rHow") : kind === "ans" ? tr("ansPick") : tr("missHow");
    if (id === "pickK") return kind === "right" ? tr("rClose") : kind === "ans" ? tr("ansPick") : tr("missClose");
    if (id === "fold") return kind === "right" ? tr(modelOf(r, 0).valid ? "rFoldOk" : "rFoldNo") : tr("ansFold");
    if (id === "mark") return kind === "right" ? tr("rMark") : kind === "ans" ? tr("ansMark") : tr("missMark");
    return kind === "right" ? tr(r.cuboid ? "rBoxTour" : "rTour", { n: nDone(w) }) : tr("ansTour");
  },
  hints: function (r, id) {
    if (id === "pickP") return r.n === 1 ? [tr("hP1"), tr("hB1"), tr("hP3")] : [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "pickO") return [tr("hO1"), tr("hO2"), tr("hO3")];
    if (id === "pickA") return [tr("hA1"), tr("hA2"), tr("hA3")];
    if (id === "pickC") return [tr("hC1"), tr("hC2"), tr("hC3")];
    if (id === "pickK") return [tr("hK1"), tr("hX2"), tr("hK3")];
    if (id === "fold") return [tr("hF1"), tr("hF2"), tr("hF3")];
    if (id === "mark") return [tr("hM1"), tr("hM2"), tr("hM3")];
    return r.cuboid ? [tr("hX1"), tr("hX2"), tr("hX3")] : [tr("hT1"), tr("hT2"), tr("hT3")];
  },
  working: function (r) {
    if (r.cuboid) return [tr("wBox"), "2 × (4×2 + 4×1 + 2×1) = " + tr("sqcm", { n: areaOf(modelOf(r, 1)) })];
    if (r.n === 0) return [tr("wCube1"), tr("wCross"), tr("wCross2")];
    if (r.n === 1) return [tr("wRow"), tr("wCube1")];
    return [tr("wCube1"), tr("wEleven"), tr("wEleven2")];
  },
  snap: function (r, w, id) {   /* what the child has seen and done; never a verdict they have not watched */
    var cm = modelOf(r, w.k), o = { mode: r.cuboid ? "cuboid" : "cube", net: w.k + 1, netsInSet: netsOf(r).length, netsFolded: nDone(w), foldedNow: !!w.done[w.k] && w.f >= 1, marksMade: w.mark.filter(function (m) { return m != null; }).length };
    if (w.done[w.k] && w.f >= 1) { o.foldedIntoSolid = cm.valid; o.overlappingFaces = cm.res ? cm.res.cnt.filter(function (c) { return c > 1; }).length : 0; o.openFaces = cm.res ? cm.res.cnt.filter(function (c) { return c === 0; }).length : 0; }
    return o;
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) { if (id === "mark") netsOf(r).forEach(function (n, k) { w.mark[k] = !modelOf(r, k).valid; }); },
  draw: function (g, bw, bh) { drawBoard(g, bw, bh); },
  geo: function () {
    var r = roundOf(), w = S.w;
    return {
      k: w.k, f: w.f, t0: w.t0, done: w.done, mark: w.mark, n: netsOf(r).length, valid: modelOf(r, w.k).valid,
      audit: RR.map(function (rd) {
        return { n: rd.n, steps: rd.steps, nets: netsOf(rd).map(function (nn, k) { var cm = modelOf(rd, k); return { ok: cm.ok, valid: cm.valid, maxDep: cm.M.maxDep, base: cm.base, mism: cm.mism.length, cnt: cm.res ? cm.res.cnt.join("") : null, area: areaOf(cm) }; }),
          picks: rd.steps.filter(isPick).map(function (id) { var p = ENG.pick(rd, id); return { id: id, opts: p.opts, ans: p.ans, ok: p.opts.indexOf(p.ans) >= 0 && p.opts.filter(function (o, i) { return p.opts.indexOf(o) !== i; }).length === 0 }; }) };
      }),
      selftest: function () {
        var nets = netList(), cross = nets.filter(function (cs) { return canonOf(cs) === CROSSKEY; }).length;
        return { nets: nets.length, cross: cross, stairIn: nets.some(function (cs) { return canonOf(cs) === canonOf(STAIR); }), s3: cubeOK(S_YES), sNo: cubeOK(S_NO), n141: cubeOK(N141), n231: cubeOK(N231), block: cubeOK(BLOCK), rowx: cubeOK(ROWX) };
      }
    };
  },
  pts: function (id) { return isPick(id) ? [40, 20] : [60, 30]; },
  pillKeys: {
    mCube: 0, mClash: 0, mBoxOk: 0, mBoxBad: 0, mBoxEdge: 0,
    rPred: 0, rFoldOk: 0, rFoldNo: 0, rOpp: { x: "D" }, rMark: 0, rTour: { n: 11 }, rHow: 0, rBoxTour: 0, rClose: 0, rArea: { n: 28 },
    missPred: 0, missOpp: 0, missMark: 0, missHow: 0, missClose: 0, missArea: 0, ansPick: 0, ansFold: 0, ansMark: 0, ansTour: 0,
    sayPred: 0, sayPick: 0, sayFold: 0, sayMark: 0, sayTour: 0, sayOpp: 0, sayArea: 0,
    hP1: 0, hP2: 0, hP3: 0, hF1: 0, hF2: 0, hF3: 0, hO1: 0, hO2: 0, hO3: 0, hB1: 0, hM1: 0, hM2: 0, hM3: 0, hT1: 0, hT2: 0, hT3: 0, hC1: 0, hC2: 0, hC3: 0, hX1: 0, hX2: 0, hX3: 0, hK1: 0, hK3: 0, hA1: 0, hA2: 0, hA3: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "net_folder" });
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
