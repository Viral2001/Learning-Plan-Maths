// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch11_viral_newtools/class7_ch11_pattern_explorer.html ("Pattern Explorer", M3.S27.T27.C125.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S27.T27.C125.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pattern Explorer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pattern Explorer"></svg>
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
/* Pattern Explorer · class7_ch11_pattern_explorer · CBSE Class 7 NCERT Ganita Prakash ch 11 "Finding Common Ground" (HCF and LCM).
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Nothing is a picture: the board, chips, cards and the intro art are all drawn.
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S27.T27.C125.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* an action on the board */

/* ------------------------------------------------------------ state ---- */
var S = null, R = { timers: [], sound: true, starsIn: 0, starAt: [], doneAt: 0, finishedFired: false, lastAct: 0, fx: {} };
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
  clearTimers();
  i = Math.max(0, Math.min(SESSION - 1, i | 0));
  S.i = i; S.si = 0; S.tries = {}; S.chosen = null; S.w = ENG.reset(ENG.rounds[i]); S.hintRung = 0; S.hintCard = false;
  S.closed = false; S.missed = false; S.revealed = false; S.visited[i] = true; S.screen = "walk"; R.fx = {};
  say(stageSay()); R.lastAct = now(); invalidate();
}
function startTool() { if (S.screen !== "intro") return; enterRound(0); }
function restartSession() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(true); enterRound(0); }
function goHome() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(false); invalidate(); }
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
  if (S.tries[id] < 2) { sfx.miss(); say(why, "miss"); return; }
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
  if (S.screen !== "walk" || S.closed || !ready()) return;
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
  if (S.screen !== "walk" || S.closed) return;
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
  if (S && S.screen === "walk" && !S.closed && S.pill.kind !== "hint" && now() - R.lastAct > STUCK_MS) askHint(true);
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
  txt(g, tr("pts", { n: Math.max(0, S.points) }), 1326, 52, { size: "label", anchor: "end", fill: C.ink, maxw: 220 });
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
  var pitch = SESSION > 6 ? 56 : 66, x1 = 1560, nav = grp(g, { "data-nav": "1" });
  for (var i = 0; i < SESSION; i++) {
    var cx = x1 - pitch * (SESSION - i) + pitch / 2, cy = L.bar.y + L.bar.h / 2, here = i === S.i, doneP = S.results[i] != null || (S.visited[i] && i < S.i);
    var dg = grp(nav, { class: "btn" });
    if (here) el("circle", { cx: cx, cy: cy, r: 12, fill: C.accent }, dg);
    else el("circle", { cx: cx, cy: cy, r: 9, fill: doneP ? "#8FB0D3" : "#fff", stroke: doneP ? "none" : "#B8C4D4", "stroke-width": doneP ? 0 : 2.5 }, dg);
    el("rect", { x: cx - pitch / 2, y: 822, width: pitch, height: 66, fill: "transparent" }, dg);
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
  var hasBtn = !S.closed, cw = 1472 - 40 - (hasBtn ? 250 : 0);
  var lay = layoutData(task, cw, ["prompt", "label", "micro"]), th = cardH(lay.lines.length);
  card(g, 64, 108, 1472, th);
  var lh = T[lay.size] * 1.25, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr("check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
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
  var hw = 540, hh = 360, hx = 800 - hw / 2, hy = 226;
  el("rect", { x: hx - 6, y: hy - 6, width: hw + 12, height: hh + 12, rx: 34, fill: "#fff", stroke: C.hair, "stroke-width": 3, filter: "url(#fCard)" }, g);
  el("rect", { x: hx, y: hy, width: hw, height: hh, rx: 30, fill: C.cloth, stroke: C.frame, "stroke-width": 10 }, g);
  [[hx + 60, "12", C.accentPale, C.accent], [hx + 330, "18", "#FDE4DF", C.coral]].forEach(function (t) {
    el("rect", { x: t[0], y: hy + 46, width: 150, height: 150, rx: 28, fill: t[2], stroke: t[3], "stroke-width": 5 }, g);
    txt(g, t[1], t[0] + 75, hy + 46 + 75 + T.display * 0.35, { size: "display", anchor: "middle", fill: t[3] });
  });
  txt(g, "&", hx + 270, hy + 140, { size: "xl", anchor: "middle", fill: C.inkSoft });
  [[hx + 50, "hcfEq", 6, KIND.good], [hx + 290, "lcmEq", 36, KIND.warm]].forEach(function (t) {
    el("rect", { x: t[0], y: hy + 244, width: 200, height: 76, rx: 22, fill: t[3].fill, stroke: t[3].stroke, "stroke-width": 3 }, g);
    txt(g, tr(t[1], { v: t[2] }), t[0] + 100, hy + 244 + 38 + T.label * 0.35, { size: "label", anchor: "middle", fill: t[3].ink, maxw: 176, sizes: ["label", "micro"] });
  });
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
function render() {
  while (main.firstChild) main.removeChild(main.firstChild);
  if (S.screen === "intro" || S.screen === "finish") engEl.style.visibility = "hidden";
  if (S.screen === "intro") introView(main);
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); }
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  post({ type: "state", state: snapshot() }); saveProgress();
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "c7ch11:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
    phaseDone: S.closed, done: S.finished,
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
  reset: function () { R.finishedFired = false; restartSession(); }, setLang: setLang, setParam: function (n, v) { if (n === "muted") R.sound = !v; }
};
__wl("message", function (e) {
  var d = e.data; if (!d || d.type !== "command") return; var result;
  try { var fn = api[d.method] || (ENG.cmds && ENG.cmds[d.method]); if (typeof fn === "function") result = fn.apply(null, d.args || []); } catch (x) {}
  post({ type: "response", id: d.id, result: result });
});
window.__tool = api;

/* ---------------------------------------------------------------- Pattern Explorer: words */
Object.assign(STR, {
  title: ["Pattern Explorer", "पैटर्न खोजो", "પેટર્ન શોધો"],
  blurb: ["Try pairs of numbers, watch the HCF and LCM, and spot the patterns!", "संख्याओं की जोड़ियाँ आज़माओ, म.स.प. और ल.स.प. देखो और पैटर्न खोजो!", "સંખ્યાઓની જોડી અજમાવો, ગુ.સા.અ. અને લ.સા.અ. જુઓ અને પેટર્ન શોધો!"],
  finishTitle: ["Patterns in HCF and LCM", "म.स.प. और ल.स.प. के पैटर्न", "ગુ.સા.અ. અને લ.સા.અ. ના પેટર્ન"],
  hcf: ["HCF", "म.स.प.", "ગુ.સા.અ."], lcm: ["LCM", "ल.स.प.", "લ.સા.અ."], pairCol: ["Pair", "जोड़ी", "જોડી"],
  hcfEq: ["HCF = {v}", "म.स.प. = {v}", "ગુ.સા.અ. = {v}"], lcmEq: ["LCM = {v}", "ल.स.प. = {v}", "લ.સા.અ. = {v}"],
  find: ["Find", "खोजो", "શોધો"], dbl: ["Double both", "दोनों दुगने करो", "બંને બમણા કરો"],
  chipRes: ["HCF {h} · LCM {l}", "म.स.प. {h} · ल.स.प. {l}", "ગુ.સા.અ. {h} · લ.સા.અ. {l}"],
  dblLine: ["×2:\u00A0\u00A0{a} & {b}\u00A0\u00A0→\u00A0\u00A0HCF {h} · LCM {l}", "×2:\u00A0\u00A0{a} & {b}\u00A0\u00A0→\u00A0\u00A0म.स.प. {h} · ल.स.प. {l}", "×2:\u00A0\u00A0{a} & {b}\u00A0\u00A0→\u00A0\u00A0ગુ.સા.અ. {h} · લ.સા.અ. {l}"],
  panelHelp0: ["Tap a pair above to begin.", "शुरू करने के लिए ऊपर कोई जोड़ी चुनो।", "શરૂ કરવા ઉપરથી કોઈ જોડી પસંદ કરો."],
  panelHelp1: ["Press Find to see its HCF and LCM.", "इसके म.स.प. और ल.स.प. देखने के लिए खोजो दबाओ।", "તેના ગુ.સા.અ. અને લ.સા.અ. જોવા શોધો દબાવો."],
  panelDbl: ["Now double both numbers.", "अब दोनों संख्याओं को दुगना करो।", "હવે બંને સંખ્યાઓને બમણી કરો."],
  m3tile: ["multiples of 3", "3 के गुणज", "3 ના ગુણિત"],
  sayStart: ["Tap a pair, then press Find.", "एक जोड़ी चुनो, फिर खोजो दबाओ।", "એક જોડી પસંદ કરો, પછી શોધો દબાવો."],
  sayStartD: ["Tap a pair, press Find, then double both.", "जोड़ी चुनो, खोजो दबाओ, फिर दोनों दुगने करो।", "જોડી પસંદ કરો, શોધો દબાવો, પછી બંને બમણા કરો."],
  sayLeft: ["{n} more to try. Spot what stays the same.", "{n} और आज़माओ। देखो क्या एक-सा रहता है।", "હજી {n} અજમાવો. જુઓ શું સરખું રહે છે."],
  sayDone: ["All tried! Look for a pattern, then press Check.", "सब आज़मा लिए! पैटर्न देखो, फिर जाँचें दबाओ।", "બધી અજમાવી! પેટર્ન જુઓ, પછી તપાસો દબાવો."],
  sayNotes: ["Good notes! Now predict with your pattern.", "बढ़िया नोट्स! अब अपने पैटर्न से अनुमान लगाओ।", "સરસ નોંધ! હવે તમારા પેટર્નથી અનુમાન લગાવો."],
  sayPick: ["Use your notes to predict.", "अपने नोट्स से अनुमान लगाओ।", "તમારી નોંધથી અનુમાન લગાવો."],
  /* act tasks */
  tA_fac: ["One number is a factor of the other. Find the HCF and LCM of each pair.", "हर जोड़ी में एक संख्या दूसरी का गुणनखंड है। हर जोड़ी का म.स.प. और ल.स.प. खोजो।", "દરેક જોડીમાં એક સંખ્યા બીજીનો અવયવ છે. દરેક જોડીનો ગુ.સા.અ. અને લ.સા.અ. શોધો."],
  tA_con: ["Consecutive numbers, one apart. Find the HCF and LCM of each pair.", "क्रमागत संख्याएँ, जिनमें 1 का अंतर है। हर जोड़ी का म.स.प. और ल.स.प. खोजो।", "ક્રમિક સંખ્યાઓ, જેમાં 1 નો તફાવત છે. દરેક જોડીનો ગુ.સા.અ. અને લ.સા.અ. શોધો."],
  tA_ceven: ["Consecutive even numbers, two apart. Find the HCF and LCM of each pair.", "क्रमागत सम संख्याएँ, जिनमें 2 का अंतर है। हर जोड़ी का म.स.प. और ल.स.प. खोजो।", "ક્રમિક બેકી સંખ્યાઓ, જેમાં 2 નો તફાવત છે. દરેક જોડીનો ગુ.સા.અ. અને લ.સા.અ. શોધો."],
  tA_codd: ["Consecutive odd numbers, two apart. Find the HCF and LCM of each pair.", "क्रमागत विषम संख्याएँ, जिनमें 2 का अंतर है। हर जोड़ी का म.स.प. और ल.स.प. खोजो।", "ક્રમિક એકી સંખ્યાઓ, જેમાં 2 નો તફાવત છે. દરેક જોડીનો ગુ.સા.અ. અને લ.સા.અ. શોધો."],
  tA_mul3: ["Each pair has two multiples of 3. Find the HCF and LCM of each pair.", "हर जोड़ी में 3 के दो गुणज हैं। हर जोड़ी का म.स.प. और ल.स.प. खोजो।", "દરેક જોડીમાં 3 ના બે ગુણિત છે. દરેક જોડીનો ગુ.સા.અ. અને લ.સા.અ. શોધો."],
  tA_cop: ["Co-prime numbers share no factor except 1. Find each HCF and LCM.", "सह-अभाज्य संख्याओं में 1 के सिवा कोई उभयनिष्ठ गुणनखंड नहीं होता। हर म.स.प. और ल.स.प. खोजो।", "પરસ્પર અવિભાજ્ય સંખ્યાઓમાં 1 સિવાય કોઈ સામાન્ય અવયવ નથી. દરેકનો ગુ.સા.અ. અને લ.સા.અ. શોધો."],
  tA_dbl: ["Find each HCF, then double both numbers. What happens to the HCF?", "हर म.स.प. खोजो, फिर दोनों को दुगना करो। म.स.प. का क्या होता है?", "દરેક ગુ.સા.અ. શોધો, પછી બંને સંખ્યાઓને બમણી કરો. ગુ.સા.અ. નું શું થાય છે?"],
  /* pick tasks */
  tPred: ["Predict first: what is the {k} of {a} and {b}?", "पहले अनुमान लगाओ: {a} और {b} का {k} क्या है?", "પહેલાં અનુમાન કરો: {a} અને {b} નો {k} શું છે?"],
  tCould: ["Which of these could be the HCF of two multiples of 3?", "इनमें से कौन 3 के दो गुणजों का म.स.प. हो सकता है?", "આમાંથી કયો 3 ના બે ગુણિતોનો ગુ.સા.અ. હોઈ શકે?"],
  tDouble: ["The HCF of {a} and {b} is {h}. What is the HCF of {da} and {db}?", "{a} और {b} का म.स.प. {h} है। {da} और {db} का म.स.प. क्या है?", "{a} અને {b} નો ગુ.સા.અ. {h} છે. {da} અને {db} નો ગુ.સા.અ. શું છે?"],
  /* hints: orienting, strategic, specific, bottom-out */
  hA2: ["Do all three pairs. Watch the HCF and LCM.", "तीनों जोड़ियाँ करो। म.स.प. और ल.स.प. देखो।", "ત્રણેય જોડીઓ કરો. ગુ.સા.અ. અને લ.સા.અ. જુઓ."],
  h1: ["Look at the HCF column. What repeats?", "म.स.प. वाला स्तंभ देखो। क्या दोहराता है?", "ગુ.સા.અ. વાળો કૉલમ જુઓ. શું ફરી આવે છે?"],
  h2: ["Write each number as HCF × something.", "हर संख्या को म.स.प. × कुछ के रूप में लिखो।", "દરેક સંખ્યાને ગુ.સા.અ. × કંઈક તરીકે લખો."],
  h3_fac: ["Compare the HCF and LCM with the numbers.", "म.स.प. और ल.स.प. की तुलना संख्याओं से करो।", "ગુ.સા.અ. અને લ.સા.અ. ને સંખ્યાઓ સાથે સરખાવો."],
  h3_con: ["Does anything but 1 divide both {a} and {b}?", "क्या 1 के सिवा कोई {a} और {b} दोनों को भाग देता है?", "શું 1 સિવાય કોઈ {a} અને {b} બંનેને ભાગે છે?"],
  h3_ceven: ["Both numbers are even. What do they share?", "दोनों संख्याएँ सम हैं। उनमें क्या उभयनिष्ठ है?", "બંને સંખ્યાઓ બેકી છે. તેમાં શું સામાન્ય છે?"],
  h3_codd: ["Odd numbers 2 apart: any common factor?", "2 के अंतर वाली विषम संख्याएँ: कोई उभयनिष्ठ गुणनखंड?", "2 ના તફાવતવાળી એકી સંખ્યાઓ: કોઈ સામાન્ય અવયવ?"],
  h3_mul3: ["Every pair shares 3. What must the HCF be?", "हर जोड़ी में 3 उभयनिष्ठ है। म.स.प. क्या होगा?", "દરેક જોડીમાં 3 સામાન્ય છે. ગુ.સા.અ. શું હશે?"],
  h3_cop: ["Compare each LCM with the product of the pair.", "हर ल.स.प. की तुलना जोड़ी के गुणनफल से करो।", "દરેક લ.સા.અ. ને જોડીના ગુણાકાર સાથે સરખાવો."],
  h3_dbl: ["Compare each new HCF with the one before.", "हर नए म.स.प. की तुलना पहले वाले से करो।", "દરેક નવા ગુ.સા.અ. ને પહેલાના સાથે સરખાવો."],
  h4_fac: ["HCF = smaller number, LCM = larger number.", "म.स.प. = छोटी संख्या, ल.स.प. = बड़ी संख्या।", "ગુ.સા.અ. = નાની સંખ્યા, લ.સા.અ. = મોટી સંખ્યા."],
  h4_one: ["HCF is 1, so LCM = the two numbers multiplied.", "म.स.प. 1 है, इसलिए ल.स.प. = दोनों का गुणनफल।", "ગુ.સા.અ. 1 છે, તેથી લ.સા.અ. = બંનેનો ગુણાકાર."],
  h4_ceven: ["HCF is always 2 for consecutive even numbers.", "क्रमागत सम संख्याओं का म.स.प. हमेशा 2 होता है।", "ક્રમિક બેકી સંખ્યાઓનો ગુ.સા.અ. હંમેશા 2 હોય છે."],
  h4_mul3: ["The HCF is always a multiple of 3.", "म.स.प. हमेशा 3 का गुणज होता है।", "ગુ.સા.અ. હંમેશા 3 નો ગુણિત હોય છે."],
  h4_dbl: ["Double both numbers and the HCF doubles too.", "दोनों संख्याएँ दुगनी करो तो म.स.प. भी दुगना होता है।", "બંને સંખ્યાઓ બમણી કરો તો ગુ.સા.અ. પણ બમણો થાય છે."],
  /* working card while exploring */
  wA2: ["Try all three pairs, then press Check.", "तीनों जोड़ियाँ आज़माओ, फिर जाँचें दबाओ।", "ત્રણેય જોડીઓ અજમાવો, પછી તપાસો દબાવો."],
  /* answers */
  pRight: ["Yes: {v}. Read the rule below.", "सही: {v}। नीचे नियम पढ़ो।", "સાચું: {v}. નીચે નિયમ વાંચો."],
  pAns: ["The answer is {v}. Read the rule below.", "उत्तर {v} है। नीचे नियम पढ़ो।", "જવાબ {v} છે. નીચે નિયમ વાંચો."],
  anyL: ["Not {v}: the LCM is a multiple of both numbers.", "{v} नहीं: ल.स.प. दोनों संख्याओं का गुणज होता है।", "{v} નહીં: લ.સા.અ. બંને સંખ્યાઓનો ગુણિત હોય છે."],
  anyH: ["Not {v}: the HCF must divide both numbers.", "{v} नहीं: म.स.प. दोनों संख्याओं को भाग देता है।", "{v} નહીં: ગુ.સા.અ. બંને સંખ્યાઓને ભાગે છે."],
  mCommon: ["{v} is a common multiple, but not the least.", "{v} उभयनिष्ठ गुणज है, पर सबसे छोटा नहीं।", "{v} સામાન્ય ગુણિત છે, પણ સૌથી નાનો નથી."],
  mSum: ["{v} is the sum. Check the multiples instead.", "{v} योगफल है। गुणजों को जाँचो।", "{v} સરવાળો છે. ગુણિતો તપાસો."],
  mOne: ["1 divides both, but a bigger factor does too.", "1 दोनों को भाग देता है, पर बड़ा गुणनखंड भी देता है।", "1 બંનેને ભાગે છે, પણ મોટો અવયવ પણ ભાગે છે."],
  mSame: ["{v} is the old HCF. Doubling changes it.", "{v} पुराना म.स.प. है। दुगना करने पर यह बदलता है।", "{v} જૂનો ગુ.સા.અ. છે. બમણા કરવાથી તે બદલાય છે."],
  mM3: ["Not {v}: that is not a multiple of 3.", "{v} नहीं: यह 3 का गुणज नहीं है।", "{v} નહીં: તે 3 નો ગુણિત નથી."],
  /* the general rules, shown only after the round is done */
  rule_fac: ["When one number is a factor of the other, the HCF is the smaller number and the LCM is the larger number.", "जब एक संख्या दूसरी का गुणनखंड हो, तब म.स.प. छोटी संख्या और ल.स.प. बड़ी संख्या होती है।", "જ્યારે એક સંખ્યા બીજી સંખ્યાનો અવયવ હોય, ત્યારે ગુ.સા.અ. નાની સંખ્યા અને લ.સા.અ. મોટી સંખ્યા હોય છે."],
  why_fac: ["The smaller number divides the larger, so it is the greatest common factor. The larger is already a multiple of both.", "छोटी संख्या बड़ी को भाग देती है, इसलिए वही सबसे बड़ा उभयनिष्ठ गुणनखंड है। बड़ी संख्या पहले से दोनों का गुणज है।", "નાની સંખ્યા મોટીને ભાગે છે, તેથી તે જ ગુરુત્તમ સામાન્ય અવયવ છે. મોટી સંખ્યા પહેલેથી બંનેનો ગુણિત છે."],
  rule_con: ["For two consecutive numbers the HCF is 1 and the LCM is their product.", "दो क्रमागत संख्याओं का म.स.प. 1 और ल.स.प. उनका गुणनफल होता है।", "બે ક્રમિક સંખ્યાઓનો ગુ.સા.અ. 1 અને લ.સા.અ. તેમનો ગુણાકાર હોય છે."],
  why_con: ["A number that divides both also divides their difference, 1. So only 1 is common.", "जो संख्या दोनों को भाग दे, वह उनके अंतर 1 को भी भाग देती है। इसलिए केवल 1 उभयनिष्ठ है।", "જે સંખ્યા બંનેને ભાગે તે તેમના તફાવત 1 ને પણ ભાગે. તેથી ફક્ત 1 સામાન્ય છે."],
  rule_ceven: ["For two consecutive even numbers the HCF is always 2.", "दो क्रमागत सम संख्याओं का म.स.प. हमेशा 2 होता है।", "બે ક્રમિક બેકી સંખ્યાઓનો ગુ.સા.અ. હંમેશા 2 હોય છે."],
  why_ceven: ["Both are even, so 2 divides both. Their difference is 2, so nothing bigger can divide both.", "दोनों सम हैं, इसलिए 2 दोनों को भाग देता है। उनका अंतर 2 है, इसलिए इससे बड़ी कोई संख्या दोनों को भाग नहीं दे सकती।", "બંને બેકી છે, તેથી 2 બંનેને ભાગે છે. તેમનો તફાવત 2 છે, તેથી તેનાથી મોટી કોઈ સંખ્યા બંનેને ભાગી ન શકે."],
  rule_codd: ["For two consecutive odd numbers the HCF is 1 and the LCM is their product.", "दो क्रमागत विषम संख्याओं का म.स.प. 1 और ल.स.प. उनका गुणनफल होता है।", "બે ક્રમિક એકી સંખ્યાઓનો ગુ.સા.અ. 1 અને લ.સા.અ. તેમનો ગુણાકાર હોય છે."],
  why_codd: ["Both are odd, so 2 is not a factor. Their difference is 2, so a common factor must divide 2: only 1 is left.", "दोनों विषम हैं, इसलिए 2 गुणनखंड नहीं है। उनका अंतर 2 है, इसलिए उभयनिष्ठ गुणनखंड 2 को भाग देगा: केवल 1 बचता है।", "બંને એકી છે, તેથી 2 અવયવ નથી. તેમનો તફાવત 2 છે, તેથી સામાન્ય અવયવ 2 ને ભાગશે: ફક્ત 1 બચે છે."],
  rule_mul3: ["Two multiples of 3 always have 3 as a common factor, so their HCF is a multiple of 3.", "3 के दो गुणजों में 3 हमेशा उभयनिष्ठ गुणनखंड होता है, इसलिए उनका म.स.प. 3 का गुणज होता है।", "3 ના બે ગુણિતોમાં 3 હંમેશા સામાન્ય અવયવ હોય છે, તેથી તેમનો ગુ.સા.અ. 3 નો ગુણિત હોય છે."],
  why_mul3: ["Every common factor divides the HCF. Since 3 is common, 3 divides the HCF.", "हर उभयनिष्ठ गुणनखंड म.स.प. को भाग देता है। 3 उभयनिष्ठ है, इसलिए 3 म.स.प. को भाग देता है।", "દરેક સામાન્ય અવયવ ગુ.સા.અ. ને ભાગે છે. 3 સામાન્ય છે, તેથી 3 ગુ.સા.અ. ને ભાગે છે."],
  rule_cop: ["Co-prime numbers have HCF 1, so their LCM is the product of the two numbers.", "सह-अभाज्य संख्याओं का म.स.प. 1 होता है, इसलिए उनका ल.स.प. दोनों का गुणनफल होता है।", "પરસ્પર અવિભાજ્ય સંખ્યાઓનો ગુ.સા.અ. 1 હોય છે, તેથી તેમનો લ.સા.અ. બંનેનો ગુણાકાર હોય છે."],
  why_cop: ["They share no factor except 1, so there is no common part to cut away from the product.", "उनमें 1 के सिवा कोई उभयनिष्ठ गुणनखंड नहीं, इसलिए गुणनफल में से घटाने के लिए कोई साझा भाग नहीं बचता।", "તેમાં 1 સિવાય કોઈ સામાન્ય અવયવ નથી, તેથી ગુણાકારમાંથી કાઢવા માટે કોઈ સામાન્ય ભાગ નથી."],
  rule_dbl: ["Doubling both numbers doubles the HCF. The LCM doubles too.", "दोनों संख्याओं को दुगना करने पर म.स.प. दुगना हो जाता है। ल.स.प. भी दुगना होता है।", "બંને સંખ્યાઓ બમણી કરવાથી ગુ.સા.અ. બમણો થાય છે. લ.સા.અ. પણ બમણો થાય છે."],
  why_dbl: ["Each number is HCF × something. Doubling both doubles the HCF part and keeps the rest.", "हर संख्या म.स.प. × कुछ होती है। दोनों को दुगना करने से म.स.प. वाला भाग दुगना होता है, बाकी वही रहता है।", "દરેક સંખ્યા ગુ.સા.અ. × કંઈક હોય છે. બંને બમણી કરવાથી ગુ.સા.અ. વાળો ભાગ બમણો થાય છે, બાકીનો એ જ રહે છે."]
});

/* ---------------------------------------------------------------- the seven rounds (every number is computed with gcd / lcm; the node check re-proves answers and distractors) */
var RR = [
  { k: "fac",   pairs: [[6, 18], [5, 15], [7, 21]], pos: 2, q: { a: 12, b: 48, ask: "lcm", wrong: [[12, "any"], [576, "common"], [24, "any"]] }, h4: "h4_fac" },
  { k: "con",   pairs: [[7, 8], [14, 15], [20, 21]], pos: 0, q: { a: 11, b: 12, ask: "lcm", wrong: [[66, "any"], [23, "sum"], [12, "any"]] }, h4: "h4_one" },
  { k: "ceven", pairs: [[4, 6], [8, 10], [12, 14]], pos: 3, q: { a: 30, b: 32, ask: "hcf", wrong: [[1, "one"], [4, "any"], [30, "any"]] }, h4: "h4_ceven" },
  { k: "codd",  pairs: [[3, 5], [7, 9], [11, 13]], pos: 1, q: { a: 25, b: 27, ask: "lcm", wrong: [[52, "sum"], [25, "any"], [1350, "common"]] }, h4: "h4_one" },
  { k: "mul3",  pairs: [[6, 9], [12, 18], [9, 18]], pos: 2, q: { a: 15, b: 30, ask: "could", ans: 15, wrong: [[10, "m3"], [14, "m3"], [8, "m3"]] }, h4: "h4_mul3" },
  { k: "cop",   pairs: [[4, 9], [8, 15], [10, 21]], pos: 0, q: { a: 7, b: 20, ask: "lcm", wrong: [[70, "any"], [27, "sum"], [20, "any"]] }, h4: "h4_one" },
  { k: "dbl",   pairs: [[6, 18], [5, 15], [9, 12]], pos: 3, dbl: true, q: { a: 16, b: 40, ask: "dbl", base: [8, 20], wrong: [[4, "same"], [16, "any"], [12, "any"]] }, h4: "h4_dbl" }
];
function pairHcf(p) { return gcd(p[0], p[1]); }
function pairLcm(p) { return lcm(p[0], p[1]); }
function pickOf(r) {
  var q = r.q, ans = q.ask === "lcm" ? lcm(q.a, q.b) : q.ask === "could" ? q.ans : gcd(q.a, q.b);
  var opts = q.wrong.map(function (x) { return String(x[0]); }); opts.splice(r.pos, 0, String(ans));
  return { opts: opts, ans: String(ans) };
}
function doneCount(r, w) { return (r.dbl ? w.dbl : w.found).filter(Boolean).length; }
function dispPair(a, b) { return a + " & " + b; }

/* ---------------------------------------------------------------- the board */
function drawCard(g, x, y, w, h, text, o) {   /* a result card: white until the value is known */
  o = o || {}; var st = o.good ? KIND.good : KIND.ghost, c = grp(g, o.fx ? { class: "np-lay", style: o.fx } : {});
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: st.fill, stroke: st.stroke, "stroke-width": 3 }, c);
  txt(c, text, x + w / 2, y + h / 2 + T[o.size || "prompt"] * 0.35, { anchor: "middle", fill: st.ink, size: o.size || "prompt", maxw: w - 24, sizes: [o.size || "prompt", "label", "micro"] });
}
function drawAct(g, bw, bh, r, w, fx) {
  var uw = bw - 100, x0 = 50, cw = (uw - 52) / 3, blockH = r.dbl ? 372 : 330, y0 = Math.max(36, Math.floor((bh - blockH) / 2)), i;
  var sel = w.sel, fnd = sel != null && w.found[sel], dn = sel != null && w.dbl[sel];
  r.pairs.forEach(function (p, i) {
    var cx = x0 + i * (cw + 26), isSel = sel === i, f = w.found[i], d = r.dbl ? w.dbl[i] : f, kind = d ? "good" : "ghost";
    var b = button(g, "pair:" + i, dispPair(p[0], p[1]), cx, y0, cw, 104, null, A(function () { w.sel = i; sfx.tick(); if (S.pill.kind !== "hint") say(stageSay()); }), { kind: kind, selected: isSel, r: 26 });
    var ink = KIND[isSel ? "selected" : kind].ink;
    txt(b, dispPair(p[0], p[1]), cx + cw / 2, y0 + (f ? 46 : 66), { size: "prompt", anchor: "middle", fill: ink, maxw: cw - 24, sizes: ["prompt", "label", "micro"] });
    if (f) txt(b, tr("chipRes", { h: pairHcf(p), l: pairLcm(p) }), cx + cw / 2, y0 + 88, { size: "micro", weight: REG, anchor: "middle", fill: ink, maxw: cw - 24 });
    if (r.dbl && w.dbl[i]) txt(b, "×2", cx + cw - 18, y0 + 36, { size: "micro", anchor: "end", fill: C.goodDark });
  });
  var py = y0 + 124, ph = r.dbl ? 238 : 190;
  card(g, x0, py, uw, ph, { fill: "#fff", flat: true });
  var by = py + 20, p = sel != null ? r.pairs[sel] : null, lay = fx.foundAt ? anim(fx.foundAt, 400) : null;
  bbtn(g, "find", "Find", x0 + 24, by, 220, 104, tr("find"), function () { w.found[sel] = true; R.fx.foundAt = now(); sfx.pop(); if (S.pill.kind !== "hint") say(stageSay()); },
    { size: "prompt", disabled: sel == null || fnd });
  drawCard(g, x0 + 268, by, 280, 104, tr("hcfEq", { v: fnd ? pairHcf(p) : "?" }), { good: fnd, fx: fnd ? lay : null });
  drawCard(g, x0 + 564, by, 280, 104, tr("lcmEq", { v: fnd ? pairLcm(p) : "?" }), { good: fnd, fx: fnd ? lay : null });
  if (r.dbl) bbtn(g, "dbl", "Double both", x0 + 868, by, 320, 104, tr("dbl"), function () { w.dbl[sel] = true; R.fx.foundAt = now(); sfx.fold(); if (S.pill.kind !== "hint") say(stageSay()); },
    { size: "label", kind: "warm", disabled: !fnd || dn });
  var ly = by + 104 + 44, lw = uw - 48;
  if (fnd) {
    var h = pairHcf(p);
    txt(g, p[0] + " = " + h + " × " + (p[0] / h) + "\u00A0\u00A0·\u00A0\u00A0" + p[1] + " = " + h + " × " + (p[1] / h), x0 + 24, ly, { size: "label", fill: C.ink, maxw: lw });
    if (r.dbl) {
      if (dn) txt(g, tr("dblLine", { a: p[0] * 2, b: p[1] * 2, h: gcd(p[0] * 2, p[1] * 2), l: lcm(p[0] * 2, p[1] * 2) }), x0 + 24, ly + 48, { size: "label", fill: C.goodDark, maxw: lw });
      else txt(g, tr("panelDbl"), x0 + 24, ly + 48, { size: "label", weight: REG, fill: C.inkSoft, maxw: lw });
    }
  } else txt(g, tr(sel == null ? "panelHelp0" : "panelHelp1"), x0 + 24, ly, { size: "label", weight: REG, fill: C.inkSoft, maxw: lw });
}
function rowCells(r, p) {
  var h = pairHcf(p), l = pairLcm(p);
  return r.dbl ? [dispPair(p[0], p[1]) + " → " + dispPair(p[0] * 2, p[1] * 2), h + " → " + gcd(p[0] * 2, p[1] * 2), l + " → " + lcm(p[0] * 2, p[1] * 2)] : [dispPair(p[0], p[1]), String(h), String(l)];
}
function drawPick(g, bw, bh, r, w, fx) {
  var uw = bw - 100, x0 = 50, y0 = 40, q = r.q, closed = S.closed, h = gcd(q.a, q.b), l = lcm(q.a, q.b);
  drawCard(g, x0, y0, 300, 104, closed || q.ask !== "could" ? dispPair(q.a, q.b) : tr("m3tile"), { size: "prompt" });
  drawCard(g, x0 + 325, y0, 300, 104, tr("hcfEq", { v: closed ? h : "?" }), { good: closed });
  drawCard(g, x0 + 650, y0, 300, 104, tr("lcmEq", { v: closed ? l : "?" }), { good: closed });
  var ty = y0 + 104 + 18;
  if (!closed) {
    card(g, x0, ty, uw, 206, { fill: "#fff", flat: true });
    var cx = [x0 + 24, x0 + 500, x0 + 720], cwid = [440, 200, 200], hd = [tr("pairCol"), tr("hcf"), tr("lcm")];
    hd.forEach(function (s, k) { txt(g, s, cx[k], ty + 36, { size: "micro", fill: C.inkSoft, maxw: cwid[k] }); });
    el("line", { x1: x0 + 16, x2: x0 + uw - 16, y1: ty + 50, y2: ty + 50, stroke: C.hair, "stroke-width": 3 }, g);
    r.pairs.forEach(function (p, i) {
      rowCells(r, p).forEach(function (s, k) { txt(g, s, cx[k], ty + 50 + 36 + i * 50, { size: "label", fill: C.ink, maxw: cwid[k] }); });
    });
  } else {
    var avail = bh - ty - 34, sizes = ["label", "micro"], res = null;
    for (var s = 0; s < 2 && !res; s++) {
      var lr = layoutData(tr("rule_" + r.k), uw - 56, [sizes[s]]), lw = layoutData(tr("why_" + r.k), uw - 56, [sizes[s]]), lh = T[sizes[s]] * 1.3;
      var tot = 28 + lr.lines.length * lh + 14 + lw.lines.length * lh + 20;
      if (tot <= avail || s === 1) res = { lr: lr, lw: lw, lh: lh, tot: tot };
    }
    var cg = grp(g, { class: "np-lay", style: anim(fx.ruleAt || (fx.ruleAt = now()), 400) });
    el("rect", { x: x0, y: ty, width: uw, height: res.tot, rx: 24, fill: C.warmPale, stroke: C.warm, "stroke-width": 3 }, cg);
    var yy = ty + 28 + T[res.lr.size] * 0.8;
    res.lr.lines.forEach(function (ln) { txt(cg, ln, x0 + 28, yy, { size: res.lr.size, fill: C.warmDark }); yy += res.lh; });
    yy += 14;
    res.lw.lines.forEach(function (ln) { txt(cg, ln, x0 + 28, yy, { size: res.lw.size, weight: REG, fill: C.ink }); yy += res.lh; });
  }
}

/* ---------------------------------------------------------------- the engine hooks */
ENG = {
  rounds: RR,
  steps: function () { return ["act", "pick"]; },
  reset: function (r) { return { sel: null, found: [false, false, false], dbl: [false, false, false] }; },
  task: function (r, id) {
    if (id === "act") return tr("tA_" + r.k);
    var q = r.q;
    if (q.ask === "could") return tr("tCould");
    if (q.ask === "dbl") return tr("tDouble", { a: q.base[0], b: q.base[1], h: gcd(q.base[0], q.base[1]), da: q.a, db: q.b });
    return tr("tPred", { k: tr(q.ask), a: q.a, b: q.b });
  },
  say: function (r, id, w) {
    if (id === "pick") return tr("sayPick");
    var n = 3 - doneCount(r, w);
    return n === 3 ? tr(r.dbl ? "sayStartD" : "sayStart") : n === 0 ? tr("sayDone") : tr("sayLeft", { n: n });
  },
  ready: function (r, id, w) { return doneCount(r, w) === 3; },
  judge: function () { return null; },
  reveal: function () {},
  pick: function (r) { return pickOf(r); },
  truth: function (r) { return pickOf(r).ans; },
  pts: function (id) { return id === "act" ? [20, 10] : [60, 30]; },
  msg: function (r, id, kind) {
    if (id === "act") return tr("sayNotes");
    var p = pickOf(r);
    if (kind === "right") return tr("pRight", { v: p.ans });
    if (kind === "ans") return tr("pAns", { v: p.ans });
    var v = p.opts[S.chosen], wr = r.q.wrong.filter(function (x) { return String(x[0]) === v; })[0], why = wr ? wr[1] : "any";
    var key = why === "any" ? (r.q.ask === "lcm" ? "anyL" : "anyH") : { m3: "mM3", common: "mCommon", sum: "mSum", one: "mOne", same: "mSame" }[why];
    return tr(key, { v: v });
  },
  hints: function (r, id) {
    var p = r.pairs[0];
    if (id === "act") return r.dbl ? [tr("sayStartD"), tr("hA2")] : [tr("sayStart"), tr("hA2")];
    return [tr("h1"), tr("h2"), tr("h3_" + r.k, { a: p[0], b: p[1] }), tr(r.h4)];
  },
  working: function (r) {
    if (stepId() === "act") return [tr(r.dbl ? "sayStartD" : "sayStart"), tr("wA2")];
    return [tr("rule_" + r.k), tr("why_" + r.k)];
  },
  snap: function (r, w, id) { return { pairs: r.pairs.map(function (p) { return p.slice(); }), found: w.found.slice(), doubled: w.dbl.slice(), selectedPair: w.sel }; },
  taps: function (r, id, w) {
    if (id !== "act") return [];
    var o = []; for (var i = 0; i < 3; i++) { o.push("pair:" + i, "find"); if (r.dbl) o.push("dbl"); } o.push("core:check"); return o;
  },
  draw: function (g, bw, bh) { if (stepId() === "act") drawAct(g, bw, bh, roundOf(), S.w, R.fx); else drawPick(g, bw, bh, roundOf(), S.w, R.fx); }
};


SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only: the taps that solve the current step, and the right option */
  taps: function () { return ENG.taps(roundOf(), stepId(), S.w); },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; }
};
S = freshState(false);
resumeProgress();
render();
post({ type: "ready", toolId: TOOL_ID, toolKey: "pattern_explorer" });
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
