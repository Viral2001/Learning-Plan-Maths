// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch9_viral_newtools/class6_ch9_tile_designer.html ("Tile Designer", M3.S24.T24.C182.2D1; the HTML's own id was class6_ch9_tile_designer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S24.T24.C182.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Tile Designer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Tile Designer"></svg>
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
/* Tile Designer · M3.S24.T24.C182.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 9 Symmetry.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper) are generated images (OpenAI gpt-image-2) embedded as WebP; the board's geometry, labels and controls are drawn exactly (a generated picture cannot be exactly symmetric).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S24.T24.C182.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch9:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- symmetry kit (shared geometry) */
var D2R = Math.PI / 180;
function nrm(a) { a = a % 360; if (a < 0) a += 360; return a; }
function rotP(p, a) { var c = Math.cos(a * D2R), s = Math.sin(a * D2R); return [p[0] * c - p[1] * s, p[0] * s + p[1] * c]; }   /* y points down, so a positive angle turns CLOCKWISE */
function addP(a, b) { return [a[0] + b[0], a[1] + b[1]]; }
function subP(a, b) { return [a[0] - b[0], a[1] - b[1]]; }
function dotP(a, b) { return a[0] * b[0] + a[1] * b[1]; }
function clampN(v, a, b) { return v < a ? a : v > b ? b : v; }
function ease(t) { t = clampN(t, 0, 1); return t * t * (3 - 2 * t); }
function dirOf(ang) { return [Math.cos(ang * D2R), Math.sin(ang * D2R)]; }                 /* a fold line's direction; 0 = horizontal, 90 = vertical */
function normOf(ang) { return [-Math.sin(ang * D2R), Math.cos(ang * D2R)]; }
function reflectP(p, m, ang) { var u = dirOf(ang), v = subP(p, m), k = 2 * dotP(v, u); return [m[0] + k * u[0] - v[0], m[1] + k * u[1] - v[1]]; }
function pathOf(pts, open) { return pts.map(function (p, i) { return (i ? "L" : "M") + p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" ") + (open ? "" : " Z"); }
function pathD(pts) { return pathOf(pts, true); }
function tfm(p, c, a, s) { var q = rotP([p[0] * (s || 1), p[1] * (s || 1)], a || 0); return [c[0] + q[0], c[1] + q[1]]; }
function clipHalf(poly, m, n, sign) {   /* the part of a polygon with sign * (p - m).n >= 0  (Sutherland-Hodgman against one half-plane) */
  var out = [], i, a, b, da, db, t;
  for (i = 0; i < poly.length; i++) {
    a = poly[i]; b = poly[(i + 1) % poly.length];
    da = sign * dotP(subP(a, m), n); db = sign * dotP(subP(b, m), n);
    if (da >= -1e-9) out.push(a);
    if ((da > 1e-9 && db < -1e-9) || (da < -1e-9 && db > 1e-9)) { t = da / (da - db); out.push([a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])]); }
  }
  return out;
}
function polyArea(pts) { var s = 0, i; for (i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length]; s += a[0] * b[1] - b[0] * a[1]; } return s / 2; }
function polyCentroid(pts) {
  var A = polyArea(pts), cx = 0, cy = 0, i; if (Math.abs(A) < 1e-9) return [0, 0];
  for (i = 0; i < pts.length; i++) { var a = pts[i], b = pts[(i + 1) % pts.length], k = a[0] * b[1] - b[0] * a[1]; cx += (a[0] + b[0]) * k; cy += (a[1] + b[1]) * k; }
  return [cx / (6 * A), cy / (6 * A)];
}
function samePoly(A, B, tol) {   /* the same outline: every vertex of A lands on a vertex of B and every edge of A on an edge of B */
  tol = tol || 0.7; var n = A.length, i, j, map = [], used = {};
  if (B.length !== n) return false;
  for (i = 0; i < n; i++) {
    var hit = -1; for (j = 0; j < n; j++) if (Math.hypot(A[i][0] - B[j][0], A[i][1] - B[j][1]) < tol) { hit = j; break; }
    if (hit < 0 || used[hit]) return false; used[hit] = 1; map.push(hit);
  }
  for (i = 0; i < n; i++) { var d = Math.abs(map[i] - map[(i + 1) % n]); if (d !== 1 && d !== n - 1) return false; }
  return true;
}

/* the shapes: centred on their own centre of turning (x right, y down), about 190 units from the centre to the farthest corner */
function regular(n, R, start) { var o = [], i; for (i = 0; i < n; i++) o.push(rotP([R, 0], start + i * 360 / n)); return o; }
function pinwheel(k, R, rr, off) { var o = [], i; for (i = 0; i < k; i++) { o.push(rotP([R, 0], i * 360 / k)); o.push(rotP([rr, 0], i * 360 / k + off)); } return o; }
function recentre(pts) { var c = polyCentroid(pts); return pts.map(function (p) { return [p[0] - c[0], p[1] - c[1]]; }); }
var SHAPE = {
  square: { pts: [[-130, -130], [130, -130], [130, 130], [-130, 130]], word: "shSquare", lines: 4, order: 4 },
  rect: { pts: [[-168, -100], [168, -100], [168, 100], [-168, 100]], word: "shRect", lines: 2, order: 2 },
  eqtri: { pts: regular(3, 190, -90), word: "shEqTri", lines: 3, order: 3 },
  isos: { pts: [[0, -170], [125, 85], [-125, 85]], word: "shIsos", lines: 1, order: 1 },
  para: { pts: [[-170, -80], [90, -80], [170, 80], [-90, 80]], word: "shPara", lines: 0, order: 2 },
  hex: { pts: regular(6, 180, 0), word: "shHex", lines: 6, order: 6 },
  circle: { circle: 170, pts: regular(48, 170, 0), word: "shCircle", lines: 99, order: 99 },
  irreg: { pts: recentre([[190, -30], [70, -170], [-110, -130], [-170, 20], [-40, 150], [120, 110]]), word: "shIrreg", lines: 0, order: 1 },
  irreg2: { pts: recentre([[170, -60], [30, -160], [-120, -90], [-150, 70], [-20, 160], [110, 90]]), word: "shIrreg", lines: 0, order: 1 },
  wind4: { pts: pinwheel(4, 190, 62, 55), word: "shWind4", lines: 0, order: 4 },
  wind3: { pts: pinwheel(3, 190, 62, 75), word: "shWind3", lines: 0, order: 3 },
  cross4: { pts: [[-34, -190], [34, -190], [34, -34], [190, -34], [190, 34], [34, 34], [34, 190], [-34, 190], [-34, 34], [-190, 34], [-190, -34], [-34, -34]], word: "shCross", lines: 4, order: 4 }
};
function scaled(sh, k) { return sh.circle ? { circle: sh.circle * k, pts: sh.pts.map(function (p) { return [p[0] * k, p[1] * k]; }) } : { pts: sh.pts.map(function (p) { return [p[0] * k, p[1] * k]; }) }; }
function turnFits(sh, a) {   /* does the shape land on itself when turned by a degrees about its centre? */
  if (sh.circle) return true; var t = nrm(a); if (t < 0.01 || t > 359.99) return true;
  return samePoly(sh.pts.map(function (p) { return rotP(p, a); }), sh.pts, 0.7);
}
function foldFits(sh, m, ang) {   /* does folding along the line through m at angle ang make the two halves match exactly? */
  if (sh.circle) return Math.hypot(m[0], m[1]) < 1;
  return samePoly(sh.pts.map(function (p) { return reflectP(p, m, ang); }), sh.pts, 0.7);
}
function fitAngles(sh, step) { var o = [], a; for (a = step; a <= 360; a += step) if (turnFits(sh, a)) o.push(a); return o; }
function foldAxes(sh, step) { var o = [], a; for (a = 0; a < 180; a += step) if (foldFits(sh, [0, 0], a)) o.push(a); return o; }

/* drawing: a paper shape at (cx, cy), turned a degrees, scaled k */
function paperShape(g, sh, cx, cy, a, k, o) {
  o = o || {}; var grp2 = grp(g, { transform: "translate(" + cx.toFixed(1) + "," + cy.toFixed(1) + ") rotate(" + (a || 0).toFixed(2) + ") scale(" + (k || 1) + ")", opacity: o.op == null ? null : o.op });
  var at = { fill: o.fill || tex(o.tex || "pap_blue"), stroke: o.stroke || C.accentDark, "stroke-width": (o.sw || 4) / (k || 1), "stroke-linejoin": "round", "stroke-dasharray": o.dash || null };
  if (sh.circle) { at.cx = 0; at.cy = 0; at.r = sh.circle; el("circle", at, grp2); } else { at.d = pathOf(sh.pts); el("path", at, grp2); }
  return grp2;
}
function ghostShape(g, sh, cx, cy, k, o) {   /* the dotted outline of where the shape started */
  o = o || {}; var grp2 = grp(g, { transform: "translate(" + cx.toFixed(1) + "," + cy.toFixed(1) + ") scale(" + (k || 1) + ")", "pointer-events": "none" });
  var at = { fill: o.fill || "none", stroke: o.stroke || "#3B2A1E", "stroke-width": (o.sw || 3.5) / (k || 1), "stroke-dasharray": (o.dash || "3 11"), "stroke-linecap": "round", "stroke-linejoin": "round" };
  if (sh.circle) { at.cx = 0; at.cy = 0; at.r = sh.circle; el("circle", at, grp2); } else { at.d = pathOf(sh.pts); el("path", at, grp2); }
  return grp2;
}
function diffMask(g, sd, id, whites, blacks, box, fill, op) {   /* paint fill where a white polygon is and no black one is (SVG mask) */
  var mk = el("mask", { id: id, maskUnits: "userSpaceOnUse", x: box[0], y: box[1], width: box[2], height: box[3] }, sd);
  whites.forEach(function (p) { el("path", { d: pathOf(p), fill: "#fff" }, mk); });
  blacks.forEach(function (p) { el("path", { d: pathOf(p), fill: "#000", stroke: "#000", "stroke-width": 3, "stroke-linejoin": "round" }, mk); });
  el("rect", { x: box[0], y: box[1], width: box[2], height: box[3], fill: fill, "fill-opacity": op, mask: "url(#" + id + ")", "pointer-events": "none" }, g);
}
function centrePin(g, cx, cy, r) {   /* the fixed centre of rotation */
  el("circle", { cx: cx, cy: cy, r: (r || 13) + 5, fill: "#fff", "fill-opacity": 0.9 }, g);
  el("circle", { cx: cx, cy: cy, r: r || 13, fill: C.brand, stroke: "#fff", "stroke-width": 3 }, g);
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
  if (o.disabled) ink = o.kind === "ghost" ? C.accent : "#fff";
  var lw = label ? measure(label, T[o.size || "prompt"]) : 0, gap = label ? 10 : 0, iw = 40, x0 = x + w / 2 - (iw + gap + lw) / 2;
  icon(b, x0 + iw / 2, y + h / 2, ink);
  if (label) txt(b, label, x0 + iw + gap, y + h / 2 + T[o.size || "prompt"] * 0.35, { size: o.size || "prompt", fill: ink });
  return b;
}
function pill2(g, x, y, w, h, text, o) {   /* a rounded readout chip */
  o = o || {}; el("rect", { x: x, y: y, width: w, height: h, rx: h / 2, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g);
  txt(g, text, x + w / 2, y + h / 2 + T[o.size || "label"] * 0.35, { size: o.size || "label", anchor: "middle", fill: o.ink || C.ink, maxw: w - 28, sizes: [o.size || "label", "micro"] });
}
function dLabel(n) { return n + "°"; }
function hole(g, cx, cy, r) {   /* a punched hole: the cloth shows through, with a dark rim and a little shadow */
  el("circle", { cx: cx, cy: cy, r: r + 3, fill: C.edge, "fill-opacity": 0.22 }, g);
  el("circle", { cx: cx, cy: cy, r: r, fill: C.cloth, stroke: C.edge, "stroke-width": 3 }, g);
  el("path", { d: arcPath(cx, cy, r - 3, 200, 340), fill: "none", stroke: C.edge, "stroke-opacity": 0.35, "stroke-width": 3, "stroke-linecap": "round" }, g);
}

/* the fold, drawn: shape sh centred at (cx, cy); the fold line passes through board point m at angle ang; phi 0..PI is how far the flap has swung over */
var FLIP = -1;
function foldDraw(g, sd, uid, sh, cx, cy, m, ang, phi, o) {
  o = o || {}; var u = dirOf(ang), n = normOf(ang), mm = [m[0] - cx, m[1] - cy];   /* work in shape coordinates */
  var pts = sh.pts, stat = clipHalf(pts, mm, n, 1), flap = clipHalf(pts, mm, n, -1), match = o.match, k = Math.cos(phi);
  function board(p) { return [cx + p[0], cy + p[1]]; }
  var statB = stat.map(board), flapB = flap.map(board), refB = flap.map(function (p) { return board(reflectP(p, mm, ang)); });
  var paperFront = tex(o.tex || "pap_blue"), paperBack = tex("pap_n");
  if (phi < 0.001) { el("path", { d: pathOf(pts.map(board)), fill: paperFront, stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, g); return; }   /* not folded: one piece, no seam */
  if (stat.length > 2) el("path", { d: pathOf(statB), fill: paperFront, stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, g);
  if (flap.length > 2) {
    if (phi < 0.001) el("path", { d: pathOf(flapB), fill: paperFront, stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    else {
      var L00 = u[0] * u[0] + k * n[0] * n[0], L01 = u[0] * u[1] + k * n[0] * n[1], L11 = u[1] * u[1] + k * n[1] * n[1];
      var mb = board(mm), tx = mb[0] - (L00 * mb[0] + L01 * mb[1]), ty = mb[1] - (L01 * mb[0] + L11 * mb[1]);
      var fg = grp(g, { transform: "matrix(" + [L00, L01, L01, L11, tx, ty].map(function (v) { return v.toFixed(5); }).join(" ") + ")" });
      var back = phi > Math.PI / 2, flat = phi >= Math.PI - 0.001;
      el("path", { d: pathOf(flapB), fill: back ? paperBack : paperFront, stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, fg);
      el("path", { d: pathOf(flapB), fill: "#1D2330", "fill-opacity": 0.16 * Math.sin(phi), stroke: "none" }, fg);
    }
  }
  if (flat2(phi) && match === false && stat.length > 2 && flap.length > 2) {
    var box = [cx - 300, cy - 300, 600, 600];
    diffMask(g, sd, uid + "a", [refB], [statB], box, C.coral, 0.9);    /* the flap sticks out past the other half; the blue still showing is the half it does not cover */
  }
  if (flat2(phi) && match === true && stat.length > 2) el("path", { d: pathOf(statB), fill: "none", stroke: C.good, "stroke-width": 8, "stroke-linejoin": "round", "pointer-events": "none" }, g);
}
function flat2(phi) { return phi >= Math.PI - 0.001; }
Object.assign(STR, {   /* shape names every symmetry tool uses */
  shSquare: ["Square", "वर्ग", "ચોરસ"], shRect: ["Rectangle", "आयत", "લંબચોરસ"], shEqTri: ["Equilateral triangle", "समबाहु त्रिभुज", "સમબાજુ ત્રિકોણ"],
  shIsos: ["Isosceles triangle", "समद्विबाहु त्रिभुज", "સમદ્વિબાજુ ત્રિકોણ"], shPara: ["Parallelogram", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"],
  shHex: ["Regular hexagon", "सम षट्भुज", "સમષટ્કોણ"], shCircle: ["Circle", "वृत्त", "વર્તુળ"], shIrreg: ["Irregular shape", "अनियमित आकृति", "અનિયમિત આકૃતિ"],
  shWind4: ["Windmill", "पवनचक्की", "પવનચક્કી"], shWind3: ["Three-blade windmill", "तीन पंखों की पवनचक्की", "ત્રણ પાંખની પવનચક્કી"], shCross: ["Four-arm figure", "चार भुजाओं की आकृति", "ચાર હાથની આકૃતિ"]
});
Object.assign(STR, { centre: ["Centre", "केंद्र", "કેન્દ્ર"] });
function wrapTxt(g, s, x, y, w, o) {   /* a readout that wraps instead of running off the panel; returns the y after the last line */
  o = o || {}; var size = o.size || "micro", ls = wrapLines(s, w, T[size], REG), lh = (o.lh || 38), i;
  for (i = 0; i < ls.length && i < (o.max || 4); i++) txt(g, ls[i], x, y + i * lh, { size: size, weight: REG, fill: o.fill || C.inkSoft });
  return y + Math.min(ls.length, o.max || 4) * lh;
}
function clipShape(sd, id, sh, cx, cy) {   /* a clip path of the shape, so a fold line is drawn only across the paper */
  var cp = el("clipPath", { id: id }, sd); el("path", { d: pathOf(sh.pts.map(function (p) { return [cx + p[0], cy + p[1]]; })) }, cp); return "url(#" + id + ")";
}
// TITLE: Tile Designer
// KEY: tile_designer
// PICS:

/* ---------------------------------------------------------------- Tile Designer: words
   Textbook: Grade 6 Ganita Prakash ch 9 Symmetry, "Playing with Tiles" (pp. 239-240).
   Step 1 = complete the 4 x 4 pattern (4 tiles in every quadrant) across the horizontal and the vertical line.  Step 2 = a fresh 3 x 3 grid, 9 tiles: exactly 1 line, then exactly 2 lines. */
Object.assign(STR, {
  title: ["Tile Designer", "टाइल डिज़ाइनर", "ટાઇલ ડિઝાઇનર"],
  blurb: ["Place and turn tiles to make symmetrical designs.", "टाइलें रखकर और घुमाकर सममित डिज़ाइन बनाओ।", "ટાઇલ મૂકી અને ફેરવીને સમમિત ડિઝાઇન બનાવો."],
  finishTitle: ["Symmetrical designs made", "सममित डिज़ाइन बन गए", "સમમિત ડિઝાઇન બની ગઈ"],
  tTask1: ["Step 1: Complete the pattern.", "चरण 1: पैटर्न पूरा करो।", "પગલું 1: પેટર્ન પૂરી કરો."],
  tTask3: ["Step 2: Make exactly 1 line of symmetry.", "चरण 2: ठीक 1 सममिति रेखा बनाओ।", "પગલું 2: બરાબર 1 સમમિતિ રેખા બનાવો."],
  tTask4: ["Step 2: Make exactly 2 lines of symmetry.", "चरण 2: ठीक 2 सममिति रेखाएँ बनाओ।", "પગલું 2: બરાબર 2 સમમિતિ રેખા બનાવો."],
  reqKeep: ["Both purple lines must be lines of symmetry", "दोनों बैंगनी रेखाएँ सममिति रेखाएँ हों", "બંને જાંબલી રેખા સમમિતિ રેખા હોવી જોઈએ"],
  reqOne: ["Use {n} tiles: exactly 1 line of symmetry", "{n} टाइलें: ठीक 1 सममिति रेखा", "{n} ટાઇલ: બરાબર 1 સમમિતિ રેખા"],
  reqTwo: ["Use {n} tiles: exactly 2 lines of symmetry", "{n} टाइलें: ठीक 2 सममिति रेखाएँ", "{n} ટાઇલ: બરાબર 2 સમમિતિ રેખા"],
  gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"], gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"],
  g1a: ["Purple lines are mirror lines. Both sides must match.", "बैंगनी रेखाएँ दर्पण रेखाएँ हैं। दोनों तरफ़ एक जैसा हो।", "જાંબલી રેખા અરીસાની રેખા છે. બંને બાજુ સરખું હોય."],
  g1b: ["Pick a tile. Tap an empty square to place it.", "टाइल चुनो। खाली खाना दबाकर रखो।", "ટાઇલ પસંદ કરો. ખાલી ખાનું દબાવી મૂકો."],
  g1c: ["Tap Rotate to turn the tile. Match the faded tiles.", "घुमाओ दबाकर टाइल घुमाओ। फीकी टाइलों जैसा करो।", "ફેરવો દબાવી ટાઇલ ફેરવો. ઝાંખી ટાઇલ જેવું કરો."],
  g1d: ["Fill every square. Press Check.", "हर खाना भरो। जाँचें दबाओ।", "દરેક ખાનું ભરો. તપાસો દબાવો."],
  g2a: ["You get an empty grid and {n} tiles.", "तुम्हें खाली ग्रिड और {n} टाइलें मिलती हैं।", "તમને ખાલી ગ્રિડ અને {n} ટાઇલ મળે છે."],
  g2b: ["Place and rotate tiles. Make a mirror pattern.", "टाइलें रखो और घुमाओ। दर्पण पैटर्न बनाओ।", "ટાઇલ મૂકો અને ફેરવો. અરીસા જેવી પેટર્ન બનાવો."],
  g2c: ["Press Check. Green lines show your symmetry.", "जाँचें दबाओ। हरी रेखाएँ सममिति दिखाती हैं।", "તપાસો દબાવો. લીલી રેખા સમમિતિ બતાવે છે."],
  lnV: ["Vertical line", "खड़ी रेखा", "ઊભી રેખા"], lnH: ["Horizontal line", "आड़ी रेखा", "આડી રેખા"], lnD1: ["Diagonal 1", "विकर्ण 1", "વિકર્ણ 1"], lnD2: ["Diagonal 2", "विकर्ण 2", "વિકર્ણ 2"],
  foundNeed: ["Lines found: {n} (need {k})", "मिली रेखाएँ: {n} (चाहिए {k})", "મળેલી રેખા: {n} (જોઈએ {k})"],
  vOk: ["Both halves match", "दोनों भाग मिलते हैं", "બંને ભાગ મળે છે"], vNo: ["Some squares do not match", "कुछ खाने नहीं मिलते", "કેટલાંક ખાનાં મળતાં નથી"],
  foundNot: ["Not checked yet", "अभी जाँचा नहीं", "હજી તપાસ્યું નથી"],
  placedN: ["Placed {a} of {b}", "{b} में से {a} रखे", "{b} માંથી {a} મૂક્યા"],
  bTurn: ["Rotate", "घुमाओ", "ફેરવો"], bReset: ["Reset", "फिर से", "ફરી"],
  tDiag: ["Two-colour tile", "दो रंग की टाइल", "બે રંગની ટાઇલ"], tBlue: ["Blue tile", "नीली टाइल", "વાદળી ટાઇલ"], tYellow: ["Yellow tile", "पीली टाइल", "પીળી ટાઇલ"],
  sayStart: ["Pick a tile, then tap an empty square.", "टाइल चुनो, फिर खाली खाना दबाओ।", "ટાઇલ પસંદ કરો, પછી ખાલી ખાનું દબાવો."],
  sayMore: ["Fill every square, then press Check.", "हर खाना भरो, फिर जाँचें दबाओ।", "દરેક ખાનું ભરો, પછી તપાસો દબાવો."],
  sayGhost: ["Faded tiles = mirror squares. Match them.", "फीकी टाइलें = प्रतिबिंब के खाने। मिलाओ।", "ઝાંખી ટાઇલ = પ્રતિબિંબનાં ખાનાં. મેળવો."],
  sayFull: ["All squares filled. Press Check!", "सभी खाने भर गए। जाँचें दबाओ!", "બધાં ખાનાં ભરાઈ ગયાં. તપાસો દબાવો!"],
  missBad: ["Red squares do not match their mirror.", "लाल खाने अपने प्रतिबिंब से नहीं मिलते।", "લાલ ખાનાં પોતાના પ્રતિબિંબ સાથે મળતાં નથી."],
  missCount: ["Found {n} lines. Need exactly {k}.", "{n} रेखाएँ मिलीं। ठीक {k} चाहिए।", "{n} રેખા મળી. બરાબર {k} જોઈએ."],
  missNone: ["No line of symmetry yet. Change a tile.", "अभी कोई सममिति रेखा नहीं। टाइल बदलो।", "હજી કોઈ સમમિતિ રેખા નથી. ટાઇલ બદલો."],
  right2: ["Yes! Both lines of symmetry work.", "हाँ! दोनों सममिति रेखाएँ ठीक हैं।", "હા! બંને સમમિતિ રેખા સાચી છે."],
  rightN: ["Yes! Lines of symmetry found: {n}.", "हाँ! सममिति रेखाएँ मिलीं: {n}।", "હા! સમમિતિ રેખા મળી: {n}."],
  ans: ["Here is one design that works.", "यह एक डिज़ाइन है जो ठीक बैठता है।", "આ એક ડિઝાઇન છે જે બરાબર બેસે છે."],
  hc1: ["Fold the grid along a purple line.", "ग्रिड को बैंगनी रेखा पर मोड़ो।", "ગ્રિડને જાંબલી રેખા પર વાળો."],
  hc2: ["Tap a given tile: see its mirror squares.", "दी गई टाइल दबाओ: प्रतिबिंब खाने देखो।", "આપેલી ટાઇલ દબાવો: પ્રતિબિંબ ખાનાં જુઓ."],
  hc3: ["Fix the gold ring. Rotate the tile.", "सुनहरे घेरे को ठीक करो। टाइल घुमाओ।", "સોનેરી વર્તુળ સુધારો. ટાઇલ ફેરવો."],
  hc4: ["Fix every gold ring, then Check.", "हर सुनहरा घेरा ठीक करो, फिर जाँचें।", "દરેક સોનેરી વર્તુળ સુધારો, પછી તપાસો."],
  ho1: ["Choose a line: up-down, across or slant.", "रेखा चुनो: खड़ी, आड़ी या तिरछी।", "રેખા પસંદ કરો: ઊભી, આડી કે ત્રાંસી."],
  ho2: ["Fill one side, then copy it flipped.", "एक तरफ़ भरो, फिर उसे उलटा कॉपी करो।", "એક બાજુ ભરો, પછી તેની ઊલટી નકલ કરો."],
  ho3: ["Mirror tiles are flipped copies.", "प्रतिबिंब टाइलें उलटी नकल होती हैं।", "પ્રતિબિંબ ટાઇલ ઊલટી નકલ હોય છે."],
  ho4a: ["Too many lines? Change one tile.", "रेखाएँ ज़्यादा हैं? एक टाइल बदलो।", "રેખા વધારે છે? એક ટાઇલ બદલો."],
  ho4b: ["Got 4 lines? Change one tile.", "4 रेखाएँ? एक टाइल बदलो।", "4 રેખા? એક ટાઇલ બદલો."],
  wc1: ["Fold along each purple line: both halves must match.", "हर बैंगनी रेखा पर मोड़ो: दोनों भाग मिलने चाहिए।", "દરેક જાંબલી રેખા પર વાળો: બંને ભાગ મળવા જોઈએ."],
  wc2: ["A tile and its partner are flipped copies.", "टाइल और उसका साथी उलटी नकल होते हैं।", "ટાઇલ અને તેનો જોડીદાર ઊલટી નકલ છે."],
  wc3: ["Rotate the tiles in the red squares to fix them.", "लाल खानों की टाइलें घुमाकर ठीक करो।", "લાલ ખાનાંની ટાઇલ ફેરવીને સુધારો."],
  wo1: ["A line of symmetry splits the design into mirror halves.", "सममिति रेखा डिज़ाइन को दो प्रतिबिंब भागों में बाँटती है।", "સમમિતિ રેખા ડિઝાઇનને બે પ્રતિબિંબ ભાગમાં વહેંચે છે."],
  wo2: ["These square designs can have 0, 1, 2 or 4 lines.", "ऐसे वर्गाकार डिज़ाइन में 0, 1, 2 या 4 रेखाएँ हो सकती हैं।", "આવી ચોરસ ડિઝાઇનમાં 0, 1, 2 કે 4 રેખા હોઈ શકે."],
  wo3: ["Press Check to see every line of your design.", "अपने डिज़ाइन की हर रेखा देखने के लिए जाँचें दबाओ।", "તમારી ડિઝાઇનની દરેક રેખા જોવા તપાસો દબાવો."]
});

/* ---------------------------------------------------------------- the tiles and the four possible lines
   A grid cell holds -1 (empty), 0..3 (the blue-and-yellow tile; the number is the corner that holds the BLUE right angle: 0 top-left, 1 top-right,
   2 bottom-right, 3 bottom-left - so a quarter turn clockwise is +1) or 4 / 5 (a plain blue / plain yellow tile).
   Every answer is computed from the grid (a line is a line when every cell equals the mirrored tile of its partner); none is typed. */
var LINES = ["V", "H", "D1", "D2"], BLUE = "#4E7FC0", YEL = "#F7C93E";
var REFL = {
  V: { pos: function (r, c, n) { return [r, n - 1 - c]; }, cor: [1, 0, 3, 2] },
  H: { pos: function (r, c, n) { return [n - 1 - r, c]; }, cor: [3, 2, 1, 0] },
  D1: { pos: function (r, c, n) { return [c, r]; }, cor: [0, 3, 2, 1] },
  D2: { pos: function (r, c, n) { return [n - 1 - c, n - 1 - r]; }, cor: [2, 1, 0, 3] }
};
var LNAME = { V: "lnV", H: "lnH", D1: "lnD1", D2: "lnD2" };
function nOf(g) { return Math.round(Math.sqrt(g.length)); }
function mapTile(a, v) { return v < 0 || v > 3 ? v : REFL[a].cor[v]; }
function partner(a, i, n) { var p = REFL[a].pos(Math.floor(i / n), i % n, n); return p[0] * n + p[1]; }
function isLine(g, a) { var n = nOf(g); for (var i = 0; i < g.length; i++) if (g[partner(a, i, n)] !== mapTile(a, g[i])) return false; return true; }
function foundLines(g) { return LINES.filter(function (a) { return isLine(g, a); }); }
function filled(g) { return g.filter(function (v) { return v >= 0; }).length; }
function badCells(r, w) {   /* Step 1: the given quadrant fixes every mirror pair, so the finished pattern is unique - flag every square that is not it */
  return w.g.map(function (v, i) { return !w.fixed[i] && v !== r.target[i] ? i : -1; }).filter(function (i) { return i >= 0; });
}
function ghostsOf(g, axes, s) {   /* where the mirror copies of tile s would go: {cell: value}, empty squares only */
  var n = nOf(g), seen = {}, q = [s], out = {}, i;
  seen[s] = g[s];
  while (q.length) {
    i = q.shift();
    axes.forEach(function (a) { var j = partner(a, i, n); if (seen[j] === undefined) { seen[j] = mapTile(a, seen[i]); q.push(j); if (g[j] < 0) out[j] = seen[j]; } });
  }
  return out;
}

/* ---------------------------------------------------------------- the rounds
   Step 1: the upper-left 4 x 4 of the 8 x 8 grid is given; the other three quadrants are its reflections across the two marked lines.
   Step 2: a fresh 4 x 4 grid and 16 tiles; `sample` is one design that works (shown only after the tries run out; the self-test re-checks it). */
var QUAD = [3, 1,
            2, 4];   /* the given upper-left quarter: 2 x 2 = 4 tiles, so every quadrant of the 4 x 4 grid holds 4 */
function quadTarget(n) {
  var h = n / 2, t = [], r, c, v;
  for (r = 0; r < n; r++) for (c = 0; c < n; c++) {
    v = QUAD[(r < h ? r : n - 1 - r) * h + (c < h ? c : n - 1 - c)];
    if (c >= h) v = mapTile("V", v);
    if (r >= h) v = mapTile("H", v);
    t.push(v);
  }
  return t;
}
var RR = [
  { kind: "complete", n: 4, axes: ["V", "H"], need: 2, target: quadTarget(4), given: [] },
  { kind: "own", n: 3, need: 1, sample: [1, 5, 0, 1, 4, 0, 0, 4, 1] },
  { kind: "own", n: 3, need: 2, sample: [4, 2, 4, 2, 4, 0, 4, 0, 4] }
];
(function () { for (var i = 0; i < 16; i++) if (i % 4 < 2 && i < 8) RR[0].given.push(i); })();
function isComplete(r) { return r.kind === "complete"; }
function push(w) { w.hist.push(w.g.join(",")); if (w.hist.length > 80) w.hist.shift(); }
function touched(w) { w.test = null; w.bad = []; w.ring = 0; }   /* any edit drops the last check and the hint rings */
function refreshSay() { if (S.pill.kind !== "hint") say(stageSay()); }
function handVal(w) { return w.tool === 0 ? w.o : w.tool + 3; }   /* the tile in hand: 0..3 two-colour, 4 blue, 5 yellow */

/* ---------------------------------------------------------------- geometry of the board (set by draw, read by the pointer) */
var GEO = null;
function cellAt(x, y) {
  if (!GEO) return -1; var c = Math.floor((x - GEO.gx0) / GEO.GS), r = Math.floor((y - GEO.gy0) / GEO.GS);
  return c < 0 || r < 0 || c >= GEO.n || r >= GEO.n ? -1 : r * GEO.n + c;
}
function trayAt(x, y) { if (!GEO) return -1; for (var k = 0; k < GEO.tray.length; k++) { var t = GEO.tray[k]; if (x >= t.x && x <= t.x + t.s && y >= t.y && y <= t.y + t.s) return k; } return -1; }

/* ---------------------------------------------------------------- drawing */
function tileGfx(g, v, x, y, s, o) {
  o = o || {}; var gg = grp(g, o.op != null ? { opacity: o.op } : {});
  var cor = [[x, y], [x + s, y], [x + s, y + s], [x, y + s]];
  function P(p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }
  if (v >= 4) el("rect", { x: x, y: y, width: s, height: s, fill: v === 4 ? BLUE : YEL }, gg);
  else {
    var a = cor[(v + 1) % 4], b = cor[(v + 3) % 4];
    el("path", { d: "M" + P(cor[v]) + " L" + P(a) + " L" + P(b) + " Z", fill: BLUE }, gg);
    el("path", { d: "M" + P(cor[(v + 2) % 4]) + " L" + P(a) + " L" + P(b) + " Z", fill: YEL }, gg);
    el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: C.accentDark, "stroke-width": o.sw ? o.sw - 1 : 2 }, gg);
  }
  el("rect", { x: x, y: y, width: s, height: s, fill: "none", stroke: C.accentDark, "stroke-width": o.sw || 3, "stroke-linejoin": "round" }, gg);
  return gg;
}
function lineIcon(g, a, cx, cy, s, col) {   /* a small square with one of the four lines through it */
  var h = s / 2, P = { V: [cx, cy - h - 4, cx, cy + h + 4], H: [cx - h - 4, cy, cx + h + 4, cy], D1: [cx - h - 3, cy - h - 3, cx + h + 3, cy + h + 3], D2: [cx + h + 3, cy - h - 3, cx - h - 3, cy + h + 3] }[a];
  el("rect", { x: cx - h, y: cy - h, width: s, height: s, rx: 3, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 3 }, g);
  el("line", { x1: P[0], y1: P[1], x2: P[2], y2: P[3], stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g);
}
function lineEnds(a, gx0, gy0, gw) {   /* a line across the whole grid, a little longer than the grid (the tips stay inside the board's hem) */
  var e = 10;
  return { V: [gx0 + gw / 2, gy0 - e, gx0 + gw / 2, gy0 + gw + e], H: [gx0 - e, gy0 + gw / 2, gx0 + gw + e, gy0 + gw / 2],
    D1: [gx0 - e, gy0 - e, gx0 + gw + e, gy0 + gw + e], D2: [gx0 + gw + e, gy0 - e, gx0 - e, gy0 + gw + e] }[a];
}
function crossIcon(g, cx, cy, col, h) { h = h || 15; el("path", { d: "M" + (cx - h) + " " + (cy - h) + " l" + 2 * h + " " + 2 * h + " M" + (cx + h) + " " + (cy - h) + " l" + -2 * h + " " + 2 * h + "", stroke: col, "stroke-width": h < 10 ? 5 : 7, "stroke-linecap": "round" }, g); }
function undoIcon(g, cx, cy, col) {   /* a back arrow */
  el("path", { d: "M" + (cx + 22) + " " + (cy + 14) + " C" + (cx + 22) + " " + (cy - 8) + " " + (cx + 8) + " " + (cy - 14) + " " + (cx - 8) + " " + (cy - 14), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g);
  el("path", { d: "M" + (cx - 26) + " " + (cy - 14) + " L" + (cx - 6) + " " + (cy - 30) + " L" + (cx - 6) + " " + (cy + 2) + " Z", fill: col }, g);
}
function resetIcon(g, cx, cy, col) {   /* a circle of arrow, opened at the top */
  el("path", { d: "M" + (cx + 10) + " " + (cy - 19) + " A22 22 0 1 1 " + (cx - 15) + " " + (cy - 16), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g);
  el("path", { d: "M" + (cx - 28) + " " + (cy - 20) + " L" + (cx - 6) + " " + (cy - 28) + " L" + (cx - 12) + " " + (cy - 5) + " Z", fill: col }, g);
}
function stackBtn(g, id, aria, x, y, w, h, icon, label, fn, disabled) {   /* an icon over a one-line label */
  var b = bbtn(g, id, aria, x, y, w, h, null, fn, { kind: "ghost", disabled: disabled, r: 26 }), ink = C.accent;
  icon(b, x + w / 2, y + h * 0.4, ink);
  txt(b, label, x + w / 2, y + h - 22, { size: "micro", anchor: "middle", fill: ink, maxw: w - 16 });
  return b;
}

/* ---------------------------------------------------------------- the actions */
function tapCell(r, w, i) {
  if (i < 0) { w.cell = -1; return; }
  if (!w.fixed[i]) {   /* the tile in hand goes down (over whatever was there) and the square is selected, so its mirror squares show */
    var v = handVal(w);
    if (w.g[i] !== v) { push(w); w.g[i] = v; w.fx = { i: i, at: now() }; touched(w); sfx.pop(); } else sfx.tick();
  } else sfx.tick();   /* a given tile can be selected too: it shows where its mirror copies go */
  w.cell = i; refreshSay();
}
function turnNow(w) { if (w.tool === 0) { w.o = (w.o + 1) % 4; sfx.fold(); } }
function trayTap(w, k) {
  if (k === 0 && w.tool === 0) { turnNow(w); return; }   /* tapping the chosen two-colour tile turns it */
  w.tool = k; sfx.tick();
}
function undoNow(w) { if (!w.hist.length) return; w.g = w.hist.pop().split(",").map(Number); w.cell = -1; touched(w); sfx.tick(); refreshSay(); }
function resetNow(r, w) { push(w); var z = ENG.reset(r); w.g = z.g; w.cell = -1; touched(w); sfx.tick(); refreshSay(); }
function pristine(r, w) { return w.g.every(function (v, n) { return v === (w.fixed[n] ? r.target[n] : -1); }); }

ENG = {
  rounds: RR,
  steps: function () { return ["act"]; },
  maxTries: function () { return 3; },
  reset: function (r) {
    var n = r.n, g = [], fixed = [], i;
    for (i = 0; i < n * n; i++) { var f = isComplete(r) && r.given.indexOf(i) >= 0; fixed.push(f); g.push(f ? r.target[i] : -1); }
    return { g: g, fixed: fixed, tool: 0, o: 0, cell: -1, down: -1, hist: [], test: null, bad: [], ring: 0, fx: null };
  },
  task: function (r) { return tr(isComplete(r) ? "tTask1" : r.need === 1 ? "tTask3" : "tTask4"); },
  say: function (r, id, w) {
    var n = filled(w.g), start = isComplete(r) ? r.given.length : 0;
    if (n >= w.g.length) return tr("sayFull");
    if (isComplete(r) && w.cell >= 0) return tr("sayGhost");
    return tr(n > start ? "sayMore" : "sayStart");
  },
  ready: function (r, id, w) { return filled(w.g) >= w.g.length; },
  judge: function (r, id, w) {
    var found = foundLines(w.g); w.test = found;
    if (isComplete(r)) { w.bad = badCells(r, w); return w.bad.length ? { bad: w.bad.length } : null; }
    w.bad = [];
    return found.length === r.need ? null : { n: found.length };
  },
  reveal: function (r, id, w) { w.g = (r.target || r.sample).slice(); w.cell = -1; w.bad = []; w.ring = 0; w.test = foundLines(w.g); },
  pick: function () { return { opts: [], ans: "" }; },
  truth: function (r) { return foundLines(S.w.g).join("+"); },
  msg: function (r, id, kind, j) {
    if (kind === "right") return isComplete(r) ? tr("right2") : tr("rightN", { n: foundLines(S.w.g).length });
    if (kind === "ans") return tr("ans");
    if (j && j.bad) return tr("missBad");
    return j && j.n ? tr("missCount", { n: j.n, k: r.need }) : tr("missNone");
  },
  hints: function (r) {
    if (isComplete(r)) return [tr("hc1"), tr("hc2"), tr("hc3"), tr("hc4")];
    return [tr("ho1"), tr("ho2"), tr("ho3"), tr(r.need === 1 ? "ho4a" : "ho4b")];
  },
  onHint: function (r, id, w, rung) { if (isComplete(r)) { if (rung === 2) w.ring = 1; if (rung === 3) w.ring = 6; } },
  working: function (r) { return isComplete(r) ? [tr("wc1"), tr("wc2"), tr("wc3")] : [tr("wo1"), tr("wo2"), tr("wo3")]; },
  snap: function (r, w) {
    var full = filled(w.g) >= w.g.length;
    return { grid: w.g.join(","), gridSize: r.n, tilesPlaced: filled(w.g), linesNeeded: r.need, requiredLines: r.axes || [], tileInHand: handVal(w), selectedCell: w.cell, linesFound: full ? foundLines(w.g) : [], tested: !!w.test };
  },
  solve: function (r, id, w) { w.g = (r.target || r.sample).slice(); touched(w); },
  wrong: function (r, id, w) {
    if (isComplete(r)) { var i = 0; while (w.fixed[i]) i++; w.g = r.target.slice(); w.g[i] = w.g[i] === 4 ? 5 : 4; }
    else w.g = [4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4, 4];
    touched(w);
  },
  introArt: function (g, x, y, w, h) {
    var s = 104, gx = x + w / 2 - 2 * s, gy = y + h / 2 - s, left = [2, 3, 5, 1], i;
    for (i = 0; i < 8; i++) {
      var c = i % 4, r = Math.floor(i / 4), v = c < 2 ? (r ? [4, 1][c] : left[c]) : mapTile("V", (r ? [4, 1] : left)[3 - c]);
      tileGfx(g, v, gx + c * s, gy + r * s, s, { sw: 3 });
    }
    el("line", { x1: x + w / 2, y1: gy - 22, x2: x + w / 2, y2: gy + 2 * s + 22, stroke: C.purple, "stroke-width": 7, "stroke-linecap": "round" }, g);
  },
  guideKey: function (r) { return r.kind; },
  guide: function (r) {
    var n = r.n * r.n;
    return isComplete(r) ? [{ pic: "mirror", t: tr("g1a") }, { pic: "place", t: tr("g1b") }, { pic: "rotate", t: tr("g1c") }, { pic: "check", t: tr("g1d") }]
      : [{ pic: "empty", t: tr("g2a", { n: n }) }, { pic: "make", t: tr("g2b") }, { pic: "check2", t: tr("g2c") }];
  },
  guideArt: function (g, pic, cx, cy) {   /* one small picture per step, drawn from the same tile / grid code as the board */
    function mini(n, s, x0, y0, vals, op) {
      el("rect", { x: x0 - 4, y: y0 - 4, width: n * s + 8, height: n * s + 8, rx: 6, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      for (var i = 0; i < n * n; i++) {
        var x = x0 + (i % n) * s, y = y0 + Math.floor(i / n) * s, v = vals ? vals[i] : -1;
        el("rect", { x: x, y: y, width: s, height: s, fill: "#FFFDF4", stroke: "#E4D8BC", "stroke-width": 1.5 }, g);
        if (v >= 0) tileGfx(g, v, x + 2, y + 2, s - 4, { sw: 2, op: op && op[i] ? op[i] : null });
      }
    }
    function vline(x, y0, y1, col) { el("line", { x1: x, y1: y0, x2: x, y2: y1, stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g); }
    function hline(y, x0, x1, col) { el("line", { x1: x0, y1: y, x2: x1, y2: y, stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g); }
    var i, t4, v, s;
    if (pic === "mirror") {   /* the given quarter solid, the other three faded, both lines purple */
      s = 28; t4 = quadTarget(4); v = t4.slice(); var op = t4.map(function (q, k) { return k % 4 < 2 && k < 8 ? null : 0.3; });
      mini(4, s, cx - 2 * s, cy - 2 * s, v, op); vline(cx, cy - 2 * s - 12, cy + 2 * s + 12, C.purple); hline(cy, cx - 2 * s - 12, cx + 2 * s + 12, C.purple);
    } else if (pic === "place") {   /* a tile in hand, an arrow, a square with a gold ring */
      s = 42; tileGfx(g, 0, cx - 120, cy - 28, 56, { sw: 3 });
      el("path", { d: "M" + (cx - 50) + " " + cy + " h40 m-14 -14 l14 14 l-14 14", fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      mini(3, s, cx + 4, cy - 1.5 * s, [-1, -1, -1, -1, 0, -1, -1, -1, -1]);
      el("rect", { x: cx + 4 + s, y: cy - 1.5 * s + s, width: s, height: s, fill: "none", stroke: "#F2B632", "stroke-width": 5 }, g);
    } else if (pic === "rotate") {   /* the tile, the turn arrow, the tile turned a quarter */
      tileGfx(g, 0, cx - 138, cy - 30, 60, { sw: 3 }); turnIcon(g, cx - 4, cy, C.accent, true, 1.9); tileGfx(g, 1, cx + 66, cy - 30, 60, { sw: 3 });
    } else if (pic === "check") {   /* the Check button and a tick */
      el("rect", { x: cx - 112, y: cy - 30, width: 150, height: 60, rx: 30, fill: "url(#gAccent)" }, g); txt(g, tr("check"), cx - 37, cy + 11, { size: "micro", anchor: "middle", fill: "#fff", maxw: 130 });
      el("circle", { cx: cx + 84, cy: cy, r: 28, fill: C.good }, g); tickMark(g, cx + 84, cy + 2, 26, "#fff");
    } else if (pic === "empty") {
      s = 40; mini(3, s, cx - 1.5 * s, cy - 1.5 * s, null);
    } else {   /* "make" / "check2": a finished 3 x 3 design; check2 adds the green line and a tick */
      s = 40; mini(3, s, cx - 1.5 * s - 30, cy - 1.5 * s, RR[1].sample);
      if (pic === "make") vline(cx - 30, cy - 1.5 * s - 10, cy + 1.5 * s + 10, C.purple);
      else { vline(cx - 30, cy - 1.5 * s - 10, cy + 1.5 * s + 10, C.good); el("circle", { cx: cx + 84, cy: cy, r: 28, fill: C.good }, g); tickMark(g, cx + 84, cy + 2, 26, "#fff"); }
    }
  },
  pointer: function (kind, x, y, name, moved) {   /* taps only: a finger that wobbles a few pixels is still a tap on the square it landed on */
    var w = S.w, r = roundOf(), k, c;
    if (kind === "down") { w.down = trayAt(x, y) >= 0 ? -2 - trayAt(x, y) : cellAt(x, y); return; }
    if (kind !== "up") return;
    k = trayAt(x, y); c = cellAt(x, y);
    if (k >= 0) { if (w.down === -2 - k) trayTap(w, k); }
    else if (c >= 0) { if (w.down === c) tapCell(r, w, c); }
    else w.cell = -1;
    w.down = -1;
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, closed = S.closed, n = r.n, NC = n * n, i, k;
    var gw = 480, GS = gw / n, gx0 = 64, gy0 = Math.round((bh - gw) / 2), ins = 6, tsw = 3;
    var px = gx0 + gw + 56, pw = bw - 40 - px, lines = w.test || (closed ? foundLines(w.g) : null);
    if (lines && r.axes) lines = lines.filter(function (a) { return r.axes.indexOf(a) >= 0; });   /* Step 1 is about the two marked lines only */
    GEO = { gx0: gx0, gy0: gy0, GS: GS, n: n, tray: [] };
    function cx(c) { return gx0 + (c % n) * GS; }
    function cy(c) { return gy0 + Math.floor(c / n) * GS; }
    /* the grid */
    el("rect", { x: gx0 - 6, y: gy0 - 6, width: gw + 12, height: gw + 12, rx: 10, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    for (i = 0; i < NC; i++) el("rect", { x: cx(i), y: cy(i), width: GS, height: GS, fill: w.fixed[i] ? C.accentPale : "#FFFDF4", stroke: "#E4D8BC", "stroke-width": 2 }, g);
    /* the selected tile's mirror squares: a faded copy of the tile that belongs there */
    if (w.cell >= 0 && !closed && r.axes) {
      var gh = ghostsOf(w.g, r.axes, w.cell);
      for (i in gh) {
        tileGfx(g, gh[i], cx(+i) + ins, cy(+i) + ins, GS - 2 * ins, { op: 0.34, sw: 2 });
        el("rect", { x: cx(+i) + ins, y: cy(+i) + ins, width: GS - 2 * ins, height: GS - 2 * ins, fill: "none", stroke: C.purple, "stroke-width": 3, "stroke-dasharray": "5 6", "stroke-opacity": 0.8 }, g);
      }
    }
    /* the tiles */
    for (i = 0; i < NC; i++) if (w.g[i] >= 0) {
      var tg = tileGfx(g, w.g[i], cx(i) + ins, cy(i) + ins, GS - 2 * ins, { sw: tsw }), fa = w.fx && w.fx.i === i ? anim(w.fx.at, 350) : null;
      if (fa) { tg.setAttribute("class", "np-lay"); tg.setAttribute("style", fa); }
    }
    if (isComplete(r)) el("rect", { x: gx0 - 1, y: gy0 - 1, width: gw / 2 + 2, height: gw / 2 + 2, rx: 4, fill: "none", stroke: C.accent, "stroke-width": 4, "pointer-events": "none" }, g);   /* the given quadrant */
    /* the lines: the marked ones in purple, the ones the check found in green */
    function drawLine(a, col, sw) { var P = lineEnds(a, gx0, gy0, gw); el("line", { x1: P[0], y1: P[1], x2: P[2], y2: P[3], stroke: col, "stroke-width": sw, "stroke-linecap": "round", "stroke-opacity": 0.95, "pointer-events": "none" }, g); el("line", { x1: P[0], y1: P[1], x2: P[2], y2: P[3], stroke: "#fff", "stroke-width": 2.5, "stroke-opacity": 0.75, "stroke-linecap": "round", "pointer-events": "none" }, g); }
    if (r.axes) r.axes.forEach(function (a) { drawLine(a, C.purple, 8); });
    if (lines) lines.forEach(function (a) { drawLine(a, C.good, 11); });
    /* red squares that do not match; gold rings of the hint ladder; the selected square */
    w.bad.forEach(function (c) { el("rect", { x: cx(c) + 2, y: cy(c) + 2, width: GS - 4, height: GS - 4, rx: 4, fill: C.coral, "fill-opacity": 0.22, stroke: C.coralDark, "stroke-width": 5, "pointer-events": "none" }, g); });
    if (w.ring && !closed) badCells(r, w).slice(0, w.ring).forEach(function (c) { el("circle", { cx: cx(c) + GS / 2, cy: cy(c) + GS / 2, r: GS * 0.44, fill: "none", stroke: "#F2B632", "stroke-width": 6, "stroke-dasharray": "3 8", "stroke-linecap": "round", "pointer-events": "none" }, g); });
    if (w.cell >= 0 && !closed) el("rect", { x: cx(w.cell) + 1, y: cy(w.cell) + 1, width: GS - 2, height: GS - 2, rx: 4, fill: "none", stroke: "#F2B632", "stroke-width": 6, "pointer-events": "none" }, g);

    /* the palette (blue-and-yellow tile, plain blue, plain yellow) and the three controls, one row of 128-unit squares */
    var names = ["tDiag", "tBlue", "tYellow"], PS = 128, gap = 12, tx;
    for (k = 0; k < 3; k++) {
      tx = px + k * (PS + gap); GEO.tray.push({ x: tx, y: gy0, s: PS });
      var on = w.tool === k, tg2 = grp(g, closed ? { opacity: 0.45 } : {});
      el("rect", { x: tx, y: gy0, width: PS, height: PS, rx: 22, fill: on ? C.accentPale : "#fff", stroke: on ? C.accent : C.hair, "stroke-width": on ? 6 : 3 }, tg2);
      tileGfx(tg2, k === 0 ? w.o : k + 3, tx + 18, gy0 + 18, PS - 36, {});
      el("rect", { x: tx, y: gy0, width: PS, height: PS, fill: "transparent", role: "button", "aria-label": tr(names[k]) }, tg2);
    }
    var bx = px + 3 * (PS + gap) + 12;
    stackBtn(g, "turn", "Rotate", bx, gy0, PS, PS, function (gg, x, y, col) { turnIcon(gg, x, y, col, true, 1.6); }, tr("bTurn"), function () { turnNow(w); }, closed || w.tool !== 0);
    stackBtn(g, "undo", "Undo", bx + PS + gap, gy0, PS, PS, undoIcon, tr("undo"), function () { undoNow(w); }, closed || !w.hist.length);
    stackBtn(g, "reset", "Reset", bx + 2 * (PS + gap), gy0, PS, PS, resetIcon, tr("bReset"), function () { resetNow(r, w); }, closed || pristine(r, w));

    /* what is asked, and the lines that matter */
    var ry = gy0 + PS + 50, cy0 = ry + 20, CH = 64, many = r.axes ? 1 : 2, cwid = many === 1 ? pw : pw / 2 - 6, shown = r.axes || LINES;
    txt(g, tr(isComplete(r) ? "reqKeep" : r.need === 1 ? "reqOne" : "reqTwo", { n: NC }), px, ry, { size: "label", fill: C.accentDark, maxw: pw });
    shown.forEach(function (a, q) {
      var x = px + (many === 1 ? 0 : (q % 2) * (cwid + 12)), y = cy0 + (many === 1 ? q : Math.floor(q / 2)) * (CH + 10), f = lines && lines.indexOf(a) >= 0, req = r.axes && r.axes.indexOf(a) >= 0;
      el("rect", { x: x, y: y, width: cwid, height: CH, rx: CH / 2, fill: f ? C.goodPale : "#fff", stroke: f ? C.good : req ? C.purple : C.hair, "stroke-width": 3 }, g);
      lineIcon(g, a, x + 42, y + CH / 2, 30, f ? C.good : req ? C.purple : "#8A93A6");
      txt(g, tr(LNAME[a]), x + 84, y + CH / 2 + 11, { size: "micro", weight: REG, fill: C.ink, maxw: cwid - 84 - 64 });
      if (f) { el("circle", { cx: x + cwid - 36, cy: y + CH / 2, r: 18, fill: C.good }, g); tickMark(g, x + cwid - 36, y + CH / 2 + 1, 15, "#fff"); }
      else el("circle", { cx: x + cwid - 36, cy: y + CH / 2, r: 15, fill: "none", stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "4 6" }, g);
    });
    /* the verdict of the last check, then the count of squares filled */
    var sy = cy0 + 2 * (CH + 10) + 44, nf = lines ? lines.length : 0, okN = lines && (isComplete(r) ? !w.bad.length && nf === r.need : nf === r.need);
    if (lines) {
      el("circle", { cx: px + 18, cy: sy - 10, r: 16, fill: okN ? C.good : C.coral }, g);
      if (okN) tickMark(g, px + 18, sy - 9, 14, "#fff"); else crossIcon(g, px + 18, sy - 10, "#fff", 7);
    }
    txt(g, lines ? tr(isComplete(r) ? (okN ? "vOk" : "vNo") : "foundNeed", { n: nf, k: r.need }) : tr("foundNot"), px + (lines ? 46 : 0), sy, { size: "micro", weight: REG, fill: lines ? (okN ? C.goodDark : C.coralDark) : C.inkSoft, maxw: pw - 250 });
    var need = isComplete(r) ? NC - r.given.length : NC, got = filled(w.g) - (isComplete(r) ? r.given.length : 0);
    txt(g, tr("placedN", { a: got, b: need }), px + pw, sy, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft, maxw: 240 });
    el("rect", { x: px, y: sy + 20, width: pw, height: 18, rx: 9, fill: "#fff", stroke: C.hair, "stroke-width": 2 }, g);
    if (got > 0) el("rect", { x: px, y: sy + 20, width: Math.max(18, pw * got / need), height: 18, rx: 9, fill: got >= need ? C.good : C.accentLight }, g);
  },
  pillKeys: { sayStart: 0, sayMore: 0, sayGhost: 0, sayFull: 0, missBad: 0, missCount: { n: 4, k: 2 }, missNone: 0, right2: 0, rightN: { n: 2 }, ans: 0,
    hc1: 0, hc2: 0, hc3: 0, hc4: 0, ho1: 0, ho2: 0, ho3: 0, ho4a: 0, ho4b: 0 }
};

SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only */
  steps: function () { return stepsOf(); }, step: function () { return stepId(); }, rounds: function () { return SESSION; },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; },
  solve: function () { if (ENG.solve) ENG.solve(roundOf(), stepId(), S.w); invalidate(); },   /* put the board in a right state for this step */
  wrong: function () { if (ENG.wrong) ENG.wrong(roundOf(), stepId(), S.w); invalidate(); },
  S: function () { return S; }, snap: snapshot, str: STR, pillMsgs: function () { return ENG.pillKeys || []; }, measure: measure, layoutData: layoutData, T: T, tr: tr, setLang: setLang
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "tile_designer" });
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
