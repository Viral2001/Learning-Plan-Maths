// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch6_viral_newtools/class6_ch6_half_the_rectangle.html ("Half the Rectangle", M2.S18.T18.C117.2D1; the HTML's own id was class6_ch6_half_the_rectangle).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S18.T18.C117.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Half the Rectangle board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Half the Rectangle"></svg>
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
/* Half the Rectangle · M2.S18.T18.C117.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 6 Perimeter and Area.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S18.T18.C117.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function addDefs(d, all) {   /* the board svg gets its own copy: a url(#id) that points into ANOTHER svg breaks when a screenshot tool serialises each svg alone (educator shots showed unfilled board buttons) */
  function lg(id, a, b) { var g = el("linearGradient", { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, d); el("stop", { offset: 0, "stop-color": a }, g); el("stop", { offset: 1, "stop-color": b }, g); }
  lg("gAccent", C.accentLight, C.accent); lg("gSurface", "#fff", "#F8FAFD"); lg("gPale", "#fff", C.accentPale); if (all) lg("gStar", "#FFE27A", C.star);
  function sh(id, dy, bl, op) { var f = el("filter", { id: id, x: "-20%", y: "-20%", width: "140%", height: "150%" }, d); el("feDropShadow", { dx: 0, dy: dy, stdDeviation: bl / 2, "flood-color": "#1D2330", "flood-opacity": op }, f); }
  sh("fCard", 4, 7, 0.14); sh("fPanel", 6, 10, 0.12);
}
addDefs(defs, true);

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
  PATS = { sd: el("defs", null, scene) }; addDefs(PATS.sd, false);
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
var SAVE_KEY = "ch6:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 3 tools)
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
// TITLE: Half the Rectangle
// KEY: half_the_rectangle
// PICS:

/* NCERT Ganita Prakash Grade 6 ch 6 (Perimeter and Area), "Half of a Rectangle". Slot M2.S18.T18.C117.2D1.
   Learning object: a TRIANGLE ON A GRID and the snug rectangle on its base. The child draws a triangle with three taps, drags a corner, cuts a figure with
   straight grid lines; the rectangle's area and the triangle's area (always exactly half) are READOUTS computed from the geometry, never typed numbers.
   Units: one grid square = 1 sq cm. Everything the child reads (areas, pieces, sums, the key of every pick) comes from the polygons below. */
Object.assign(STR, {
  title: ["Half the Rectangle", "आयत का आधा", "લંબચોરસનો અડધો"],
  blurb: ["Draw a triangle. See how it is half of its rectangle.", "त्रिभुज बनाओ। देखो वह अपने आयत का आधा कैसे है।", "ત્રિકોણ દોરો. જુઓ તે પોતાના લંબચોરસનો અડધો કેમ છે."],
  finishTitle: ["Every triangle is half of its rectangle", "हर त्रिभुज अपने आयत का आधा है", "દરેક ત્રિકોણ પોતાના લંબચોરસનો અડધો છે"],
  /* labels on the board */
  rectW: ["Rectangle", "आयत", "લંબચોરસ"], triW: ["Triangle", "त्रिभुज", "ત્રિકોણ"], sqcm: ["sq cm", "वर्ग सेमी", "ચો. સેમી"],
  turnW: ["Turn", "घुमाओ", "ફેરવો"], fitW: ["Fitted: {n} of 2", "फिट: 2 में से {n}", "ફિટ: 2 માંથી {n}"], sumW: ["Sum", "योग", "સરવાળો"], impW: ["Impossible", "असंभव", "અશક્ય"], baseW: ["base", "आधार", "પાયો"],
  figW: ["Figure {n}", "आकृति {n}", "આકૃતિ {n}"],
  pts3: ["Points: {n} of 3", "बिंदु: 3 में से {n}", "બિંદુ: 3 માંથી {n}"], spots: ["Spots: {n} of 3", "स्थान: 3 में से {n}", "જગ્યા: 3 માંથી {n}"],
  tried: ["Tried: {n}", "आज़माए: {n}", "અજમાવ્યા: {n}"],
  /* the task card */
  tGuess: ["Slide E along the top side. Will the area of ABE grow, shrink or stay the same?", "E को ऊपर की भुजा पर खिसकाओ। ABE का क्षेत्रफल बढ़ेगा, घटेगा या वही रहेगा?", "E ને ઉપરની બાજુ પર સરકાવો. ABE નું ક્ષેત્રફળ વધશે, ઘટશે કે એટલું જ રહેશે?"],
  tLoad: ["Tap BAD and ABE to load both triangles.", "BAD और ABE दबाकर दोनों त्रिभुज लाओ।", "BAD અને ABE ટેપ કરીને બંને ત્રિકોણ લાવો."],
  tAreaBAD: ["What is the area of triangle BAD in sq cm?", "त्रिभुज BAD का क्षेत्रफल वर्ग सेमी में कितना है?", "ત્રિકોણ BAD નું ક્ષેત્રફળ ચો. સેમીમાં કેટલું છે?"],
  tCutABE: ["Drag the scissors from E straight down to cut ABE.", "कैंची को E से सीधे नीचे खींचकर ABE को काटो।", "કાતરને E થી સીધી નીચે ખેંચીને ABE ને કાપો."],
  tFit: ["Fill the two grey spaces with the pieces.", "दोनों धूसर खाली जगहों को टुकड़ों से भरो।", "બંને રાખોડી ખાલી જગ્યાઓ ટુકડાથી ભરો."],
  pCmp: ["BAD and ABE look different. How do their areas compare?", "BAD और ABE अलग दिखते हैं। उनके क्षेत्रफल कैसे हैं?", "BAD અને ABE જુદા દેખાય છે. તેમના ક્ષેત્રફળ કેવા છે?"],
  tDraw: ["Tap three grid points to draw a triangle.", "तीन ग्रिड बिंदुओं पर दबाकर त्रिभुज बनाओ।", "ત્રણ ગ્રિડ બિંદુ ટેપ કરીને ત્રિકોણ દોરો."],
  tSlide: ["Drag the top corner along the top side.", "ऊपर के कोने को ऊपर की भुजा पर खिसकाओ।", "ઉપરના ખૂણાને ઉપરની બાજુ પર સરકાવો."],
  pSame: ["When you slid the corner, what happened to the area?", "कोना खिसकाने पर क्षेत्रफल का क्या हुआ?", "ખૂણો સરકાવતાં ક્ષેત્રફળનું શું થયું?"],
  tCutFig: ["Figure {n} of 5: cut it into rectangles and triangles.", "आकृति {n}/5: इसे आयतों और त्रिभुजों में काटो।", "આકૃતિ {n}/5: તેને લંબચોરસ અને ત્રિકોણમાં કાપો."],
  pBig: ["Which figure has the bigger area?", "किस आकृति का क्षेत्रफल बड़ा है?", "કઈ આકૃતિનું ક્ષેત્રફળ મોટું છે?"],
  tTry: ["Draw a triangle whose area is not half of its rectangle.", "ऐसा त्रिभुज बनाओ जिसका क्षेत्रफल उसके आयत का आधा न हो।", "એવો ત્રિકોણ દોરો જેનું ક્ષેત્રફળ તેના લંબચોરસનું અડધું ન હોય."],
  pWhy: ["Why can it not be done? Pick the reason.", "ऐसा क्यों नहीं हो सकता? कारण चुनो।", "આવું કેમ ન થઈ શકે? કારણ પસંદ કરો."],
  /* answer options */
  oGrow: ["It will grow", "बढ़ेगा", "વધશે"], oShrink: ["It will shrink", "घटेगा", "ઘટશે"], oStay: ["It stays the same", "वही रहेगा", "એટલું જ રહેશે"],
  oGrew: ["It grew", "बढ़ा", "વધ્યું"], oShrank: ["It shrank", "घटा", "ઘટ્યું"], oStayed: ["It stayed the same", "वही रहा", "એટલું જ રહ્યું"],
  oBAD: ["BAD is bigger", "BAD बड़ा है", "BAD મોટો છે"], oABE: ["ABE is bigger", "ABE बड़ा है", "ABE મોટો છે"], oEq: ["They are equal", "बराबर हैं", "સરખા છે"],
  oFirst: ["The first", "पहली", "પહેલી"], oSecond: ["The second", "दूसरी", "બીજી"], oSameF: ["Both the same", "दोनों बराबर", "બંને સરખી"],
  rWhy1: ["Only right-angled triangles are half of their rectangle.", "केवल समकोण त्रिभुज ही अपने आयत का आधा होते हैं।", "ફક્ત કાટકોણ ત્રિકોણ જ પોતાના લંબચોરસનો અડધો હોય છે."],
  rWhy2: ["A triangle on the same base as a rectangle and between the same parallels is always half of it.", "आयत के आधार पर बना और उन्हीं समांतर रेखाओं के बीच का त्रिभुज हमेशा उसका आधा होता है।", "લંબચોરસના જ પાયા પર અને એ જ સમાંતર રેખાઓ વચ્ચેનો ત્રિકોણ હંમેશા તેનો અડધો હોય છે."],
  rWhy3: ["A triangle with its top corner in the middle has a different share.", "ऊपर का कोना बीच में हो तो त्रिभुज का हिस्सा अलग होता है।", "ઉપરનો ખૂણો વચ્ચે હોય તો ત્રિકોણનો ભાગ જુદો હોય છે."],
  /* the pill: what to do */
  sGuess: ["Look at ABE. Make your guess.", "ABE को देखो। अनुमान लगाओ।", "ABE ને જુઓ. અનુમાન કરો."],
  sLoad: ["Tap BAD, then tap ABE.", "पहले BAD, फिर ABE दबाओ।", "પહેલાં BAD, પછી ABE ટેપ કરો."],
  sRead: ["Read the two numbers. Pick the area.", "दोनों संख्याएँ पढ़ो। क्षेत्रफल चुनो।", "બંને સંખ્યા વાંચો. ક્ષેત્રફળ પસંદ કરો."],
  sCut: ["Drag across the figure on a grid line.", "ग्रिड रेखा पर आकृति के आर-पार खींचो।", "ગ્રિડ રેખા પર આકૃતિની આરપાર ખેંચો."],
  sCutG: ["Drag the scissors down the dotted line.", "कैंची को बिंदुदार रेखा पर नीचे खींचो।", "કાતરને ટપકાંવાળી રેખા પર નીચે ખેંચો."],
  sFit: ["Drag a piece. Tap it to turn it.", "टुकड़ा खींचो। घुमाने को उसे दबाओ।", "ટુકડો ખેંચો. ફેરવવા તેને ટેપ કરો."],
  sCmp: ["Look at both areas. Pick an answer.", "दोनों क्षेत्रफल देखो। उत्तर चुनो।", "બંને ક્ષેત્રફળ જુઓ. જવાબ પસંદ કરો."],
  sDraw: ["Tap three grid points.", "तीन ग्रिड बिंदुओं पर दबाओ।", "ત્રણ ગ્રિડ બિંદુ ટેપ કરો."],
  sSlide: ["Drag the top corner along the dotted line.", "ऊपर के कोने को बिंदुदार रेखा पर खिसकाओ।", "ઉપરના ખૂણાને ટપકાંવાળી રેખા પર સરકાવો."],
  sSame: ["Think about what you saw. Pick one.", "जो देखा उस पर सोचो। एक चुनो।", "જે જોયું તે વિચારો. એક પસંદ કરો."],
  sBig: ["Add the pieces. Compare the totals.", "टुकड़े जोड़ो। योग की तुलना करो।", "ટુકડા ઉમેરો. સરવાળાની સરખામણી કરો."],
  sTry: ["Draw triangles. Tap Impossible if stuck.", "त्रिभुज बनाओ। न बने तो असंभव दबाओ।", "ત્રિકોણ દોરો. ન બને તો અશક્ય દબાવો."],
  sWhy: ["Pick the best reason: 1, 2 or 3.", "सबसे अच्छा कारण चुनो: 1, 2 या 3।", "શ્રેષ્ઠ કારણ પસંદ કરો: 1, 2 કે 3."],
  /* the pill: what happened */
  mPt: ["Point {n} of 3 placed.", "बिंदु {n}/3 लग गया।", "બિંદુ {n}/3 મુકાયું."],
  mLine: ["Those three points are in one line.", "ये तीनों बिंदु एक रेखा में हैं।", "આ ત્રણે બિંદુ એક રેખામાં છે."],
  mDup: ["That point is already marked.", "यह बिंदु पहले से लगा है।", "આ બિંદુ પહેલેથી મુકાયું છે."],
  mNoBase: ["Move a corner: one side on a grid line.", "कोना खिसकाओ: एक भुजा ग्रिड रेखा पर हो।", "ખૂણો સરકાવો: એક બાજુ ગ્રિડ રેખા પર હોય."],
  mHalf: ["The lower number is half of the upper.", "नीचे की संख्या ऊपर की आधी है।", "નીચેની સંખ્યા ઉપરની અડધી છે."],
  mReset: ["Press Reset to draw a new triangle.", "नया त्रिभुज बनाने को रीसेट दबाओ।", "નવો ત્રિકોણ દોરવા રીસેટ દબાવો."],
  mCut: ["Cut! Now {n} pieces.", "कट गया! अब {n} टुकड़े।", "કપાઈ ગયું! હવે {n} ટુકડા."],
  mUncut: ["Cut removed.", "कट हट गया।", "કાપ હટી ગયો."],
  mNoCut: ["That line does not cross the figure.", "यह रेखा आकृति को नहीं काटती।", "આ રેખા આકૃતિને કાપતી નથી."],
  mMaxCut: ["Enough cuts! Press Undo to remove one.", "बस! एक हटाने को वापस दबाओ।", "બસ! એક હટાવવા પાછું દબાવો."],
  mStay: ["Stay on one straight line.", "एक ही सीधी रेखा पर रहो।", "એક જ સીધી રેખા પર રહો."],
  mFar: ["Keep going to the other end.", "दूसरे सिरे तक चलते रहो।", "બીજા છેડા સુધી ચાલુ રાખો."],
  mKnife: ["Press the scissors, then drag down.", "कैंची दबाओ, फिर नीचे खींचो।", "કાતર દબાવો, પછી નીચે ખેંચો."],
  mDrag: ["Drag the scissors. Do not just tap.", "कैंची खींचो, सिर्फ़ दबाओ मत।", "કાતર ખેંચો, ફક્ત ટેપ ન કરો."],
  mDupCut: ["That cut is already there.", "यह कट पहले से है।", "આ કાપ પહેલેથી છે."],
  mFitOk: ["It fits! One more to go.", "ठीक बैठा! एक और बचा।", "બરાબર બેઠો! હજી એક બાકી."],
  mFitBoth: ["Both fit! Press Check.", "दोनों बैठ गए! जाँचें दबाओ।", "બંને બેસી ગયા! તપાસો દબાવો."],
  mTurn: ["Turn it first. Tap the piece.", "पहले घुमाओ। टुकड़े को दबाओ।", "પહેલાં ફેરવો. ટુકડાને ટેપ કરો."],
  mSlide: ["Almost! Line up the corners.", "लगभग! कोने मिलाओ।", "લગભગ! ખૂણા મેળવો."],
  mOther: ["That space is for the other piece.", "वह जगह दूसरे टुकड़े की है।", "તે જગ્યા બીજા ટુકડાની છે."],
  mFitRs: ["The pieces are back.", "टुकड़े वापस आ गए।", "ટુકડા પાછા આવી ગયા."],
  mTryMore: ["Try 3 different triangles first.", "पहले 3 अलग त्रिभुज आज़माओ।", "પહેલાં 3 જુદા ત્રિકોણ અજમાવો."],
  mImp: ["Now press Check and pick the reason.", "अब जाँचें दबाओ और कारण चुनो।", "હવે તપાસો દબાવો અને કારણ પસંદ કરો."],
  rGuess: ["Good thinking! You will test it soon.", "अच्छा सोचा! जल्दी जाँच करोगे।", "સરસ વિચાર્યું! જલદી ચકાસશો."],
  missGuess: ["Look at base AB. Does it change?", "आधार AB देखो। क्या वह बदलता है?", "પાયો AB જુઓ. શું તે બદલાય છે?"],
  ansGuess: ["It stays the same. You will test it.", "वही रहेगा। आगे जाँच करोगे।", "એટલું જ રહેશે. આગળ ચકાસશો."],
  rLoad: ["Both triangles are loaded.", "दोनों त्रिभुज आ गए।", "બંને ત્રિકોણ આવી ગયા."],
  missLoad: ["Tap both BAD and ABE first.", "पहले BAD और ABE दोनों दबाओ।", "પહેલાં BAD અને ABE બંને ટેપ કરો."],
  ansLoad: ["Both triangles are loaded now.", "अब दोनों त्रिभुज आ गए।", "હવે બંને ત્રિકોણ આવી ગયા."],
  rArea: ["Yes! Half of {r} is {a}.", "हाँ! {r} का आधा {a} है।", "હા! {r} નો અડધો {a} છે."],
  missArea: ["Look at the lower number.", "नीचे की संख्या देखो।", "નીચેની સંખ્યા જુઓ."],
  ansArea: ["BAD is {a} sq cm: half of {r}.", "BAD {a} वर्ग सेमी है: {r} का आधा।", "BAD {a} ચો. સેમી છે: {r} નો અડધો."],
  rCutE: ["Two pieces: {a} + {b} = {s} sq cm.", "दो टुकड़े: {a} + {b} = {s} वर्ग सेमी।", "બે ટુકડા: {a} + {b} = {s} ચો. સેમી."],
  rFit: ["The pieces fill the rest: ABE is half!", "टुकड़ों ने बाकी भर दिया: ABE आधा है!", "ટુકડાએ બાકીનું ભરી દીધું: ABE અડધો છે!"],
  missFit: ["Fill both grey spaces first.", "पहले दोनों धूसर जगहें भरो।", "પહેલાં બંને રાખોડી જગ્યા ભરો."],
  ansFit: ["The pieces fit the two grey spaces.", "टुकड़े दोनों धूसर जगहों में बैठते हैं।", "ટુકડા બંને રાખોડી જગ્યામાં બેસે છે."],
  missCutE: ["Cut from E straight down to line AB.", "E से सीधे नीचे AB तक काटो।", "E થી સીધા નીચે AB સુધી કાપો."],
  ansCutE: ["Cut from E down: {a} + {b} = {s}.", "E से नीचे काटो: {a} + {b} = {s}।", "E થી નીચે કાપો: {a} + {b} = {s}."],
  rCmp: ["Equal! Different shapes, same area.", "बराबर! आकार अलग, क्षेत्रफल वही।", "સરખા! આકાર જુદા, ક્ષેત્રફળ એ જ."],
  missCmp: ["Read the area of each triangle.", "हर त्रिभुज का क्षेत्रफल पढ़ो।", "દરેક ત્રિકોણનું ક્ષેત્રફળ વાંચો."],
  ansCmp: ["They are equal: {a} and {a}.", "वे बराबर हैं: {a} और {a}।", "તે સરખા છે: {a} અને {a}."],
  rDraw: ["A triangle with a base. Well done!", "आधार वाला त्रिभुज। शाबाश!", "પાયાવાળો ત્રિકોણ. શાબાશ!"],
  missDraw: ["Draw a triangle with a side on a grid line.", "एक भुजा ग्रिड रेखा पर रखकर त्रिभुज बनाओ।", "એક બાજુ ગ્રિડ રેખા પર રાખીને ત્રિકોણ દોરો."],
  ansDraw: ["Here is a triangle with a base.", "यह आधार वाला त्रिभुज है।", "આ પાયાવાળો ત્રિકોણ છે."],
  rSlide: ["You slid the corner along the top.", "तुमने कोना ऊपर की भुजा पर खिसकाया।", "તમે ખૂણો ઉપરની બાજુ પર સરકાવ્યો."],
  missSlide: ["Slide the corner to 3 different spots.", "कोने को 3 अलग जगहों पर ले जाओ।", "ખૂણાને 3 જુદી જગ્યાએ લઈ જાઓ."],
  ansSlide: ["The corner has slid along the top.", "कोना ऊपर की भुजा पर खिसक गया।", "ખૂણો ઉપરની બાજુ પર સરકી ગયો."],
  rSame: ["Yes! The area stayed the same.", "हाँ! क्षेत्रफल वही रहा।", "હા! ક્ષેત્રફળ એ જ રહ્યું."],
  missSame: ["Watch the lower number as you slide.", "खिसकाते समय नीचे की संख्या देखो।", "સરકાવતી વખતે નીચેની સંખ્યા જુઓ."],
  ansSame: ["It stayed the same: {a} sq cm.", "वही रहा: {a} वर्ग सेमी।", "એ જ રહ્યું: {a} ચો. સેમી."],
  rFig: ["{a} sq cm! The pieces add up.", "{a} वर्ग सेमी! टुकड़े जुड़ गए।", "{a} ચો. સેમી! ટુકડા ઉમેરાયા."],
  missFig: ["A piece is not a rectangle or triangle.", "कोई टुकड़ा आयत या त्रिभुज नहीं है।", "કોઈ ટુકડો લંબચોરસ કે ત્રિકોણ નથી."],
  ansFig: ["Here are the cuts: {a} sq cm.", "ये रहे कट: {a} वर्ग सेमी।", "આ રહ્યા કાપ: {a} ચો. સેમી."],
  rBig: ["Yes! {b} is more than {a}.", "हाँ! {b}, {a} से ज़्यादा है।", "હા! {b}, {a} કરતાં વધુ છે."],
  missBig: ["Add the pieces of each figure.", "हर आकृति के टुकड़े जोड़ो।", "દરેક આકૃતિના ટુકડા ઉમેરો."],
  ansBig: ["The second: {b} is more than {a}.", "दूसरी: {b}, {a} से ज़्यादा है।", "બીજી: {b}, {a} કરતાં વધુ છે."],
  rTry: ["Every try gave exactly half.", "हर बार ठीक आधा मिला।", "દરેક વખતે બરાબર અડધો મળ્યો."],
  ansTry: ["No such triangle can be drawn.", "ऐसा त्रिभुज बन ही नहीं सकता।", "એવો ત્રિકોણ બની જ ન શકે."],
  rWhy: ["Yes! Every try gives exactly half.", "हाँ! हर बार ठीक आधा मिलता है।", "હા! દરેક વખતે બરાબર અડધો મળે છે."],
  missWhy: ["Think: base and the parallel lines.", "सोचो: आधार और समांतर रेखाएँ।", "વિચારો: પાયો અને સમાંતર રેખાઓ."],
  ansWhy: ["Reason {n}: same base, same parallels.", "कारण {n}: वही आधार, वही समांतर रेखाएँ।", "કારણ {n}: એ જ પાયો, એ જ સમાંતર રેખાઓ."],
  /* hints: orienting, strategic, specific */
  hG1: ["Find the base of triangle ABE.", "त्रिभुज ABE का आधार ढूँढो।", "ત્રિકોણ ABE નો પાયો શોધો."],
  hG2: ["Does the rectangle on AB change?", "क्या AB पर बना आयत बदलता है?", "શું AB પરનો લંબચોરસ બદલાય છે?"],
  hG3: ["Base and height stay the same all along.", "आधार और ऊँचाई हर जगह वही रहते हैं।", "પાયો અને ઊંચાઈ બધે એ જ રહે છે."],
  hL1: ["Look at the two names on the right.", "दाईं ओर दोनों नाम देखो।", "જમણી બાજુ બંને નામ જુઓ."],
  hL2: ["BAD is the blue triangle, ABE the red.", "BAD नीला त्रिभुज है, ABE लाल।", "BAD વાદળી ત્રિકોણ છે, ABE લાલ."],
  hL3: ["Tap each name once to load it.", "हर नाम को एक बार दबाओ।", "દરેક નામ એક વાર ટેપ કરો."],
  hA1: ["Read the two numbers on the right.", "दाईं ओर की दोनों संख्याएँ पढ़ो।", "જમણી બાજુની બંને સંખ્યા વાંચો."],
  hA2: ["The lower one is the triangle's area.", "नीचे वाली संख्या त्रिभुज का क्षेत्रफल है।", "નીચેની સંખ્યા ત્રિકોણનું ક્ષેત્રફળ છે."],
  hA3: ["It is half of the rectangle's {r}.", "यह आयत के {r} का आधा है।", "તે લંબચોરસના {r} નો અડધો છે."],
  hE1: ["Which side of ABE is its base?", "ABE की कौन-सी भुजा आधार है?", "ABE ની કઈ બાજુ પાયો છે?"],
  hE2: ["Cut straight down from E to the base.", "E से सीधे नीचे आधार तक काटो।", "E થી સીધા નીચે પાયા સુધી કાપો."],
  hE3: ["Drag the scissors from E down to AB.", "कैंची को E से नीचे AB तक खींचो।", "કાતરને E થી નીચે AB સુધી ખેંચો."],
  hX1: ["Two grey spaces wait for the pieces.", "दो धूसर जगहें टुकड़ों की राह देख रही हैं।", "બે રાખોડી જગ્યા ટુકડાની રાહ જુએ છે."],
  hX2: ["Tap a piece to turn it round.", "टुकड़े को घुमाने के लिए दबाओ।", "ટુકડાને ફેરવવા ટેપ કરો."],
  hX3: ["Turn it twice, then slide it in.", "दो बार घुमाओ, फिर खिसकाकर बैठाओ।", "બે વાર ફેરવો, પછી સરકાવીને બેસાડો."],
  hC1: ["Find the area of BAD and of ABE.", "BAD और ABE का क्षेत्रफल देखो।", "BAD અને ABE નું ક્ષેત્રફળ જુઓ."],
  hC2: ["Compare the two numbers.", "दोनों संख्याओं की तुलना करो।", "બંને સંખ્યાની સરખામણી કરો."],
  hC3: ["Both are half of the same rectangle.", "दोनों एक ही आयत का आधा हैं।", "બંને એક જ લંબચોરસનો અડધો છે."],
  hD1: ["Which side will lie on a grid line?", "कौन-सी भुजा ग्रिड रेखा पर होगी?", "કઈ બાજુ ગ્રિડ રેખા પર હશે?"],
  hD2: ["Put two points on one grid line.", "दो बिंदु एक ग्रिड रेखा पर रखो।", "બે બિંદુ એક ગ્રિડ રેખા પર મૂકો."],
  hD3: ["Tap two points in a row, then one above.", "एक पंक्ति में दो बिंदु दबाओ, फिर एक ऊपर।", "એક હારમાં બે બિંદુ ટેપ કરો, પછી એક ઉપર."],
  hS1: ["Keep the base. Move only the top corner.", "आधार रखो। सिर्फ़ ऊपर का कोना चलाओ।", "પાયો રાખો. ફક્ત ઉપરનો ખૂણો ફેરવો."],
  hS2: ["Drag the top corner left or right.", "ऊपर का कोना बाएँ या दाएँ खींचो।", "ઉપરનો ખૂણો ડાબે કે જમણે ખેંચો."],
  hS3: ["Drop it on 3 different grid points.", "उसे 3 अलग ग्रिड बिंदुओं पर छोड़ो।", "તેને 3 જુદા ગ્રિડ બિંદુ પર મૂકો."],
  hP1: ["Watch the lower number when you slide.", "खिसकाते समय नीचे की संख्या देखो।", "સરકાવતી વખતે નીચેની સંખ્યા જુઓ."],
  hP2: ["Did the grey rectangle change?", "क्या धूसर आयत बदला?", "શું રાખોડી લંબચોરસ બદલાયો?"],
  hP3: ["Same base, same height, same area.", "वही आधार, वही ऊँचाई, वही क्षेत्रफल।", "એ જ પાયો, એ જ ઊંચાઈ, એ જ ક્ષેત્રફળ."],
  hF1: ["Look for the sloping sides.", "तिरछी भुजाएँ ढूँढो।", "ત્રાંસી બાજુઓ શોધો."],
  hF2: ["Cut where each slope starts.", "जहाँ हर ढलान शुरू हो वहाँ काटो।", "જ્યાં દરેક ઢાળ શરૂ થાય ત્યાં કાપો."],
  hFv: ["Count {n} across from the left. Cut there.", "बाएँ से {n} गिनो। वहाँ काटो।", "ડાબેથી {n} ગણો. ત્યાં કાપો."],
  hFh: ["Count {n} up from the bottom. Cut there.", "नीचे से {n} ऊपर गिनो। वहाँ काटो।", "નીચેથી {n} ઉપર ગણો. ત્યાં કાપો."],
  hB1: ["Add the pieces of each figure.", "हर आकृति के टुकड़े जोड़ो।", "દરેક આકૃતિના ટુકડા ઉમેરો."],
  hB2: ["Compare the two totals.", "दोनों योग की तुलना करो।", "બંને સરવાળાની સરખામણી કરો."],
  hB3: ["Which total is the larger number?", "कौन-सा योग बड़ी संख्या है?", "કયો સરવાળો મોટી સંખ્યા છે?"],
  hT1: ["Draw a few triangles. Watch both numbers.", "कई त्रिभुज बनाओ। दोनों संख्याएँ देखो।", "થોડા ત્રિકોણ દોરો. બંને સંખ્યા જુઓ."],
  hT2: ["Is the lower number ever not half?", "क्या नीचे की संख्या कभी आधी नहीं होती?", "શું નીચેની સંખ્યા ક્યારેય અડધી નથી થતી?"],
  hT3: ["If none works, tap Impossible.", "कोई न बने तो असंभव दबाओ।", "કોઈ ન બને તો અશક્ય દબાવો."],
  hW1: ["Think about the base and parallel lines.", "आधार और समांतर रेखाओं के बारे में सोचो।", "પાયા અને સમાંતર રેખાઓ વિશે વિચારો."],
  hW2: ["Does the corner's place change the half?", "क्या कोने की जगह से आधा बदलता है?", "શું ખૂણાની જગ્યાથી અડધો બદલાય છે?"],
  hW3: ["Same base, same parallels: always half.", "वही आधार, वही समांतर रेखाएँ: हमेशा आधा।", "એ જ પાયો, એ જ સમાંતર રેખાઓ: હંમેશા અડધો."],
  /* the working card */
  w1: ["A triangle is half of the rectangle on its base.", "त्रिभुज अपने आधार वाले आयत का आधा होता है।", "ત્રિકોણ પોતાના પાયા પરના લંબચોરસનો અડધો હોય છે."],
  w2: ["Rectangle ABCD: {w} × {h} = {r} sq cm.", "आयत ABCD: {w} × {h} = {r} वर्ग सेमी।", "લંબચોરસ ABCD: {w} × {h} = {r} ચો. સેમી."],
  w3: ["BAD and ABE: half of {r} = {a} sq cm.", "BAD और ABE: {r} का आधा = {a} वर्ग सेमी।", "BAD અને ABE: {r} નો અડધો = {a} ચો. સેમી."],
  w4: ["Cut ABE from E down: {a} + {b} = {s} sq cm.", "E से नीचे काटने पर ABE: {a} + {b} = {s} वर्ग सेमी।", "E થી નીચે કાપતાં ABE: {a} + {b} = {s} ચો. સેમી."],
  w5: ["1 square = 1 sq cm.", "1 वर्ग = 1 वर्ग सेमी।", "1 ચોરસ = 1 ચો. સેમી."],
  w6: ["Same base and same height give the same area.", "वही आधार और वही ऊँचाई, तो वही क्षेत्रफल।", "એ જ પાયો અને એ જ ઊંચાઈ, તો એ જ ક્ષેત્રફળ."],
  w7: ["Cut into rectangles and triangles, then add.", "आयतों और त्रिभुजों में काटो, फिर जोड़ो।", "લંબચોરસ અને ત્રિકોણમાં કાપો, પછી ઉમેરો."],
  w8: ["Figure 1 is {a} sq cm and figure 2 is {b} sq cm.", "आकृति 1 {a} वर्ग सेमी और आकृति 2 {b} वर्ग सेमी है।", "આકૃતિ 1 {a} ચો. સેમી અને આકૃતિ 2 {b} ચો. સેમી છે."],
  w9: ["The five areas are {a} sq cm.", "पाँचों क्षेत्रफल {a} वर्ग सेमी हैं।", "પાંચેય ક્ષેત્રફળ {a} ચો. સેમી છે."],
  w11: ["The 2 pieces fill the other half of ABCD.", "दोनों टुकड़े ABCD का बाकी आधा भरते हैं।", "બંને ટુકડા ABCD નો બાકીનો અડધો ભાગ ભરે છે."],
  w10: ["Between the same parallels, a triangle is half of its rectangle.", "उन्हीं समांतर रेखाओं के बीच त्रिभुज अपने आयत का आधा होता है।", "એ જ સમાંતર રેખાઓ વચ્ચે ત્રિકોણ પોતાના લંબચોરસનો અડધો હોય છે."]
});

/* ---------------------------------------------------------------- geometry (grid units; y points UP in these, the screen flips it) */
function hrArea(p) { var s = 0, i, n = p.length; for (i = 0; i < n; i++) { var a = p[i], b = p[(i + 1) % n]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
function hrClean(p) {   /* drop repeated points and points in a straight run; [] if nothing is left */
  var changed = true, i;
  while (changed && p.length >= 3) {
    changed = false;
    for (i = 0; i < p.length; i++) {
      var a = p[(i + p.length - 1) % p.length], b = p[i], c = p[(i + 1) % p.length];
      var same = Math.abs(b[0] - a[0]) < 1e-9 && Math.abs(b[1] - a[1]) < 1e-9;
      var col = Math.abs((b[0] - a[0]) * (c[1] - b[1]) - (b[1] - a[1]) * (c[0] - b[0])) < 1e-9;
      if (same || col) { p = p.slice(0, i).concat(p.slice(i + 1)); changed = true; break; }
    }
  }
  return p.length >= 3 && hrArea(p) > 1e-9 ? p : [];
}
function hrClip(p, ax, c, low) {   /* the part of polygon p on the low (<= c) or high (>= c) side of the line coordinate ax = c */
  var out = [], n = p.length, i;
  function inside(q) { return low ? q[ax] <= c + 1e-9 : q[ax] >= c - 1e-9; }
  for (i = 0; i < n; i++) {
    var a = p[i], b = p[(i + 1) % n], ia = inside(a), ib = inside(b);
    if (ia) out.push(a);
    if (ia !== ib) { var t = (c - a[ax]) / (b[ax] - a[ax]), q = [a[0] + (b[0] - a[0]) * t, a[1] + (b[1] - a[1]) * t]; q[ax] = c; out.push(q); }
  }
  return hrClean(out);
}
function hrCen(p) { var s = [0, 0]; p.forEach(function (q) { s[0] += q[0]; s[1] += q[1]; }); return [s[0] / p.length, s[1] / p.length]; }
function hrPieces(poly, cuts) {   /* the figure split by every straight cut ({t:"v"|"h", c:line}); sorted left to right, then bottom to top */
  var ps = [poly];
  cuts.forEach(function (c) {
    var ax = c.t === "v" ? 0 : 1, out = [];
    ps.forEach(function (p) { var lo = hrClip(p, ax, c.c, true), hi = hrClip(p, ax, c.c, false); if (lo.length && hi.length) out.push(lo, hi); else out.push(p); });
    ps = out;
  });
  ps.sort(function (a, b) { var A = hrCen(a), B = hrCen(b); return A[0] - B[0] || A[1] - B[1]; });
  return ps;
}
function hrBasic(p) {   /* a triangle, or a rectangle (4 corners, every side along the grid) */
  if (p.length === 3) return true;
  return p.length === 4 && p.every(function (q, i) { var n = p[(i + 1) % 4]; return Math.abs(q[0] - n[0]) < 1e-9 || Math.abs(q[1] - n[1]) < 1e-9; });
}
function hrBaseOf(t) {   /* the side of triangle t lying along a grid line (the longest; a horizontal one wins a tie), or null */
  var best = null;
  [[0, 1, 2], [1, 2, 0], [0, 2, 1]].forEach(function (s) {
    var a = t[s[0]], b = t[s[1]], hz = a[1] === b[1], vt = a[0] === b[0];
    if (!hz && !vt) return;
    var len = hz ? Math.abs(a[0] - b[0]) : Math.abs(a[1] - b[1]);
    if (len > 0 && (!best || len > best.len || (len === best.len && hz && !best.hz))) best = { a: s[0], b: s[1], ap: s[2], len: len, hz: hz };
  });
  return best;
}
function hrRectOf(t, bs) {   /* the snug rectangle on the base, up to the line through the top corner */
  var a = t[bs.a], b = t[bs.b], p = t[bs.ap];
  if (bs.hz) { var x0 = Math.min(a[0], b[0]), x1 = Math.max(a[0], b[0]); return [[x0, a[1]], [x1, a[1]], [x1, p[1]], [x0, p[1]]]; }
  var y0 = Math.min(a[1], b[1]), y1 = Math.max(a[1], b[1]); return [[a[0], y0], [a[0], y1], [p[0], y1], [p[0], y0]];
}
function hrOff(p, dx, dy) { return p.map(function (q) { return [q[0] + dx, q[1] + dy]; }); }

/* ---------------------------------------------------------------- the shapes (corners in grid units) */
var RC = { A: [1, 1], B: [6, 1], C: [6, 5], D: [1, 5], E: [4, 5], cols: 7, rows: 6 };   /* rectangle ABCD is 5 wide and 4 high; E is 3 along the top from D's side */
var FIGS = {
  ABE: { poly: [RC.A, RC.B, RC.E], sol: [{ t: "v", c: 4 }], need: [{ t: "v", c: 4 }], guide: { t: "v", c: 4 }, cols: 13, rows: 6 },
  F1: { poly: hrOff([[0, 0], [6, 0], [5, 4], [5, 5], [1, 5], [1, 4]], 1, 1), sol: [{ t: "v", c: 2 }, { t: "v", c: 6 }], cols: 8, rows: 7 },
  F2: { poly: hrOff([[0, 0], [6, 0], [6, 4], [3, 6], [0, 4]], 1, 1), sol: [{ t: "h", c: 5 }], cols: 8, rows: 8 },
  F3: { poly: hrOff([[0, 0], [8, 0], [8, 4], [4, 8], [4, 6], [0, 6]], 1, 1), sol: [{ t: "v", c: 5 }, { t: "h", c: 5 }], cols: 10, rows: 10 },
  F4: { poly: hrOff([[0, 0], [4, 0], [6, 4], [2, 4]], 1, 1), sol: [{ t: "v", c: 3 }, { t: "v", c: 5 }], cols: 8, rows: 6 },
  F5: { poly: hrOff([[0, 0], [4, 0], [4, 2], [0, 4]], 1, 1), sol: [{ t: "h", c: 3 }], cols: 6, rows: 6 }
};
var PIECE_COL = ["#BFD7F2", "#C9EBD1", "#F9CFC7", "#D9D6FA", "#FDE8A6", "#BFE9EC"];
var RR = [
  { steps: ["pickGuess", "load", "pickBAD"], pre: false },
  { steps: ["cutABE", "fitABE", "pickCmp"], pre: true },
  { steps: ["draw", "slide", "pickSame"], pre: false },
  { steps: ["cutF1", "cutF2", "pickBig"], pre: false },
  { steps: ["cutF3", "cutF4", "cutF5"], pre: false },
  { steps: ["try", "pickWhy"], pre: false }
];
var HR = { ox: 0, oy: 0, k: 40, cols: 10, rows: 7 };
function figKey(id) { return id === "cutABE" ? "ABE" : id.slice(3); }
function isCut(id) { return id.indexOf("cut") === 0; }
function figArea(key) { return hrArea(FIGS[key].poly); }
function solPieces(key) { return hrPieces(FIGS[key].poly, FIGS[key].sol); }
function rectArea() { return hrArea([RC.A, RC.B, RC.C, RC.D]); }
function triArea(name) { return name === "BAD" ? hrArea([RC.B, RC.A, RC.D]) : hrArea([RC.A, RC.B, RC.E]); }
function pieceSum(ps) { return ps.reduce(function (s, p) { return s + (hrBasic(p) ? hrArea(p) : 0); }, 0); }
function cutsOf(w, key) { return w.c[key] && w.c[key].length ? w.c[key] : []; }
function triState(w) {   /* the numbers on the readouts for the triangle on the grid, or null while it has no base */
  if (!w.tri || !w.bs) return null;
  var r = hrArea(hrRectOf(w.tri, w.bs)); return { rect: r, tri: r / 2 };
}
/* ---- drag-to-cut and the fit game ----
   A cut is a drag of the scissors along ONE grid line, from one end of the figure to the other; when the trail covers the whole line the scissors snip
   and every piece slides GAP squares away from the cut line. Triangle ABE is cut straight down from E into two right triangles; the fit game then asks
   the child to turn each piece half way round and slide it into the grey space it leaves in rectangle ABCD, so the pieces visibly fill the OTHER half. */
var GAP = 0.34;
function hrBox(p) { var xs = p.map(function (q) { return q[0]; }), ys = p.map(function (q) { return q[1]; }); return { x0: Math.min.apply(null, xs), y0: Math.min.apply(null, ys), x1: Math.max.apply(null, xs), y1: Math.max.apply(null, ys) }; }
var FIT_T = [[RC.A, RC.D, RC.E], [RC.E, RC.C, RC.B]];   /* the two grey spaces of ABCD that ABE leaves free: ADE (left) and EBC (right) */
var FIT_FOR = [0, 1];                                    /* the left piece goes to ADE, the right piece to EBC */
var FIT_PIECES = hrPieces(FIGS.ABE.poly, FIGS.ABE.sol).map(function (p) { var b = hrBox(p); return { v: p.map(function (q) { return [q[0] - b.x0, q[1] - b.y0]; }), W: b.x1 - b.x0, H: b.y1 - b.y0, x0: b.x0, y0: b.y0 }; });
function fitDims(i, r) { var b = FIT_PIECES[i]; return r % 2 ? [b.H, b.W] : [b.W, b.H]; }
function fitVerts(i, p) {   /* the piece turned r quarter-turns clockwise about its own centre, its lower-left corner at (p.x, p.y) */
  var b = FIT_PIECES[i], v = b.v.map(function (q) { return [q[0] - b.W / 2, q[1] - b.H / 2]; }), k, mx, my;
  for (k = 0; k < p.r; k++) v = v.map(function (q) { return [q[1], -q[0]]; });
  mx = Math.min.apply(null, v.map(function (q) { return q[0]; })); my = Math.min.apply(null, v.map(function (q) { return q[1]; }));
  return v.map(function (q) { return [q[0] - mx + p.x, q[1] - my + p.y]; });
}
function vsKey(vs) { return vs.map(function (q) { return (Math.round(q[0] * 1000) / 1000 + 0) + "," + (Math.round(q[1] * 1000) / 1000 + 0); }).sort().join("|"); }
function vsNorm(vs) { var b = hrBox(vs); return vsKey(vs.map(function (q) { return [q[0] - b.x0, q[1] - b.y0]; })); }
var FIT_ROT = FIT_PIECES.map(function (b, i) { for (var r = 0; r < 4; r++) if (vsNorm(fitVerts(i, { r: r, x: 0, y: 0 })) === vsNorm(FIT_T[FIT_FOR[i]])) return r; return 2; });
function fitSolved(i) { var b = hrBox(FIT_T[FIT_FOR[i]]); return { r: FIT_ROT[i], x: b.x0, y: b.y0, ok: FIT_FOR[i] }; }
function fitMatch(i, p) { var k = vsKey(fitVerts(i, p)), j; for (j = 0; j < FIT_T.length; j++) if (k === vsKey(FIT_T[j])) return j; return -1; }
var FIT_TRAY = [7.2, 10.6];   /* the pieces wait in a tray to the right of the rectangle: they slide there from where the cut left them */
function hrFitInit() {
  return { p: FIT_PIECES.map(function (b, i) { return { r: 0, x: FIT_TRAY[i], y: b.y0, ok: -1 }; }),
    from: FIT_PIECES.map(function (b, i) { return { x: b.x0 + (i ? GAP : -GAP) / 2, y: b.y0 }; }), t0: now(), sel: 0, drag: null };
}
function hrFit(w) { return w.fit || (w.fit = hrFitInit()); }
function fitAtStart(f) { var s = hrFitInit(); return f.p.every(function (p, i) { return p.r === s.p[i].r && p.x === s.p[i].x && p.y === s.p[i].y && p.ok < 0; }); }
function fitCount(w) { return hrFit(w).p.filter(function (p) { return p.ok >= 0; }).length; }

function sigOf(t) { return t.map(function (p) { return p[0] + "," + p[1]; }).sort().join("|"); }
function dflt() { return [[2, 1], [7, 1], [4, 5]]; }   /* a ready triangle for the reveal and the check scripts */

/* ---------------------------------------------------------------- drawing helpers */
function hrSetGrid(x0, y0, w, h, cols, rows, cap) {
  var k = Math.min(w / cols, h / rows, cap || 100);
  HR.k = k; HR.cols = cols; HR.rows = rows; HR.ox = x0 + (w - cols * k) / 2; HR.oy = y0 + (h + rows * k) / 2;
}
function hx(x) { return HR.ox + x * HR.k; }
function hy(y) { return HR.oy - y * HR.k; }
function hP(q) { return [hx(q[0]), hy(q[1])]; }
function hrGrid(g) {
  var k = HR.k, i, d = "";
  el("rect", { x: hx(0), y: hy(HR.rows), width: HR.cols * k, height: HR.rows * k, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 3 }, g);
  for (i = 1; i < HR.cols; i++) d += "M" + hx(i).toFixed(1) + " " + hy(0).toFixed(1) + "V" + hy(HR.rows).toFixed(1);
  for (i = 1; i < HR.rows; i++) d += "M" + hx(0).toFixed(1) + " " + hy(i).toFixed(1) + "H" + hx(HR.cols).toFixed(1);
  el("path", { d: d, stroke: "#D5DDE8", "stroke-width": 2, fill: "none", "pointer-events": "none" }, g);
}
function hrPoly(g, poly, fill, stroke, sw, op, dash) {
  return el("path", { d: pathOf(poly.map(hP)), fill: fill, "fill-opacity": op == null ? 1 : op, stroke: stroke || "none", "stroke-width": sw || 0, "stroke-linejoin": "round", "stroke-dasharray": dash || null, "pointer-events": "none" }, g);
}
function hrLabel(g, s, p, dx, dy, anchor) {   /* a corner letter with a white halo */
  var q = hP(p), t = txt(g, s, q[0] + dx, q[1] + dy, { size: "label", anchor: anchor || "middle", fill: C.ink });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function hrDot(g, p, col, r) { var q = hP(p); el("circle", { cx: q[0], cy: q[1], r: r || 9, fill: col || C.ink, stroke: "#fff", "stroke-width": 3, "pointer-events": "none" }, g); }
function hrCell(g, x, y, w, h, label, val, fill, stroke, unit) {   /* a readout: a name, a big computed number and (if it fits) the unit */
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: fill, stroke: stroke, "stroke-width": 3 }, g);
  txt(g, label, x + 20, y + 32, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 32 });
  var s = val == null ? "–" : fmt(val, 1), ns = measure(s, T.xl);
  txt(g, s, x + 20, y + 98, { size: "xl", fill: C.ink });
  if (unit && x + 20 + ns + 14 + measure(unit, T.micro, REG) <= x + w - 12) txt(g, unit, x + 20 + ns + 14, y + 98, { size: "micro", weight: REG, fill: C.inkSoft });
}
function hrReadouts(g, x, y, w, rectV, tris) {   /* the rectangle above, a big half sign, the triangle (or two) below */
  var h = 112, un = tr("sqcm");
  hrCell(g, x, y, w, h, tr("rectW"), rectV, C.accentPale, C.accent, un);
  txt(g, "½", x + w / 2, y + h + 47, { size: "speech", anchor: "middle", fill: C.accentDark });   /* the large half sign */
  var ty = y + h + 64;
  if (tris.length === 1) hrCell(g, x, ty, w, h, tr("triW") + (tris[0].name ? " " + tris[0].name : ""), tris[0].v, C.goodPale, C.good, un);
  else tris.forEach(function (t, i) { hrCell(g, x + i * (w / 2 + 4), ty, w / 2 - 4, h, t.name, t.v, C.goodPale, C.good, null); });
}
function hrCaption(g, s, x, y, anchor) { txt(g, s, x, y, { size: "micro", anchor: anchor || "start", weight: REG, fill: C.inkSoft, maxw: 320 }); }

/* ---------------------------------------------------------------- the scenes */
function hrRectScene(g, w, id) {   /* rectangle ABCD with BAD and / or ABE */
  var A = RC.A, B = RC.B, Cc = RC.C, D = RC.D, E = RC.E;
  hrGrid(g);
  hrPoly(g, [A, B, Cc, D], "#DDE3EC", C.ink, 5, 0.85);
  if (id === "pickGuess" || w.loaded.ABE) hrPoly(g, [A, B, E], "#E8806D", C.coral, 4, 0.55);
  if (id !== "pickGuess" && w.loaded.BAD) hrPoly(g, [B, A, D], "#4E81B6", C.accentDark, 4, 0.4);
  hrDot(g, A, C.ink); hrDot(g, B, C.ink); hrDot(g, Cc, C.ink); hrDot(g, D, C.ink); hrDot(g, E, C.coral, 11);
  hrLabel(g, "A", A, -26, 44, "end"); hrLabel(g, "B", B, 26, 44, "start"); hrLabel(g, "C", Cc, 26, -14, "start"); hrLabel(g, "D", D, -26, -14, "end"); hrLabel(g, "E", E, 0, -24, "middle");
  if (id === "pickGuess") {   /* arrows on the top side: E can slide */
    var y = hy(5) - 0, xa = hx(1.8), xb = hx(5.4);
    el("line", { x1: xa, y1: y + 0.5, x2: xb, y2: y + 0.5, stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "2 11", "stroke-linecap": "round", "pointer-events": "none" }, g);
    el("path", { d: "M" + (xa - 6) + " " + (y + 0.5) + " l22 -14 v28 z", fill: C.purple, "pointer-events": "none" }, g);
    el("path", { d: "M" + (xb + 6) + " " + (y + 0.5) + " l-22 -14 v28 z", fill: C.purple, "pointer-events": "none" }, g);
  }
}
function hrOffsets(cuts, ps, gf) {   /* each piece moves GAP/2 away from every cut line; the newest cut opens by the factor gf (0..1) */
  return ps.map(function (p) {
    var c = hrCen(p), dx = 0, dy = 0;
    cuts.forEach(function (ct, j) {
      var fj = j === cuts.length - 1 ? gf : 1;
      if (ct.t === "v") dx += (c[0] > ct.c ? 1 : -1) * fj * GAP / 2; else dy += (c[1] > ct.c ? 1 : -1) * fj * GAP / 2;
    });
    return [dx, dy];
  });
}
function hrLineEnds(key, t, c, ext) {   /* the two ends of grid line c across the figure's box, in board units: [lower/left, upper/right] */
  var b = hrBox(FIGS[key].poly);
  return t === "v" ? [hP([c, b.y0 - ext]), hP([c, b.y1 + ext])] : [hP([b.x0 - ext, c]), hP([b.x1 + ext, c])];
}
function hrFigDraw(g, key, cuts, o) {   /* the figure as pieces, each in its own colour, with its area. o.apart: the pieces have slid apart (o.gf = how far the newest cut has opened); else dashed cuts. Returns the pieces */
  o = o || {}; var f = FIGS[key], ps = hrPieces(f.poly, cuts), offs = o.apart ? hrOffsets(cuts, ps, o.gf == null ? 1 : o.gf) : null, i;
  var sh = ps.map(function (p, j) { return offs ? hrOff(p, offs[j][0], offs[j][1]) : p; });
  if (!cuts.length) hrPoly(g, f.poly, "#E3ECF6", C.ink, 5, 1);
  else sh.forEach(function (p, j) { hrPoly(g, p, PIECE_COL[j % PIECE_COL.length], C.ink, 4, 1); });
  cuts.forEach(function (c, j) {
    if (o.apart && !(j === cuts.length - 1 && (o.gf == null ? 1 : o.gf) < 1)) return;   /* once the pieces are apart the gap IS the cut; the newest cut fades while it opens */
    var e = hrLineEnds(key, c.t, c.c, 0.35), ln = el("line", { x1: e[0][0], y1: e[0][1], x2: e[1][0], y2: e[1][1], stroke: C.ink, "stroke-width": 5, "stroke-dasharray": o.apart ? null : "13 10", "stroke-linecap": "round", "pointer-events": "none" }, g);
    if (o.apart) ln.setAttribute("opacity", Math.max(0, 1 - (o.gf == null ? 1 : o.gf) * 1.4));
  });
  if (cuts.length) sh.forEach(function (p, j) {
    var b = hrBox(p), pw = (b.x1 - b.x0) * HR.k, ph = (b.y1 - b.y0) * HR.k;
    if (pw < 62 || ph < 46) return;
    var c = hP(hrCen(p)), t = txt(g, hrBasic(ps[j]) ? fmt(hrArea(ps[j]), 1) : "?", c[0], c[1] + 11, { size: "label", anchor: "middle", fill: C.ink });
    t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 6); t.setAttribute("paint-order", "stroke");
  });
  return ps;
}
function hrScissors(g, x, y, ang, open, op, s) {   /* scissors with the blade TIP at (x, y), pointing ang degrees clockwise from "right"; open 0..1 = how wide the blades are */
  var k = el("g", { transform: "translate(" + x.toFixed(1) + " " + y.toFixed(1) + ") rotate(" + ang + ") scale(" + (s || 1) + ")", opacity: op == null ? 1 : op, "pointer-events": "none" }, g);
  var a = (9 + 15 * open) * D2R, piv = -26, sg;
  [1, -1].forEach(function (sg) {
    var tip = [piv + 26 * Math.cos(a), -sg * 26 * Math.sin(a)], hd = [piv - 38 * Math.cos(a), sg * 38 * Math.sin(a)];
    el("line", { x1: hd[0], y1: hd[1], x2: tip[0], y2: tip[1], stroke: "#fff", "stroke-width": 15, "stroke-linecap": "round" }, k);
    el("circle", { cx: hd[0] - 6, cy: hd[1] + sg * 8, r: 15, fill: "none", stroke: "#fff", "stroke-width": 13 }, k);
  });
  [1, -1].forEach(function (sg) {
    var tip = [piv + 26 * Math.cos(a), -sg * 26 * Math.sin(a)], hd = [piv - 38 * Math.cos(a), sg * 38 * Math.sin(a)];
    el("line", { x1: hd[0], y1: hd[1], x2: tip[0], y2: tip[1], stroke: "#6F7F96", "stroke-width": 8, "stroke-linecap": "round" }, k);
    el("circle", { cx: hd[0] - 6, cy: hd[1] + sg * 8, r: 15, fill: "none", stroke: C.coral, "stroke-width": 7 }, k);
  });
  el("circle", { cx: piv, cy: 0, r: 5, fill: C.ink }, k);
  return k;
}
function hrKnifeAt(g, p, ang, open) {   /* the parked scissors, tip on p, with a grab area (>= 104 units) round its body and tip: drawn LAST */
  hrScissors(g, p[0], p[1], ang, open, 1, 1);
  var a = ang * D2R, h = grp(g, { "data-drag": "knife" });
  el("circle", { cx: p[0] - 28 * Math.cos(a), cy: p[1] - 28 * Math.sin(a), r: 56, fill: "transparent" }, h);
  el("circle", { cx: p[0], cy: p[1], r: 40, fill: "transparent" }, h);
}
function hrGapF(w, key) { var at = w.cutAt && w.cutAt[key]; return at ? ease((now() - at) / 550) : 1; }
function hrCutDrag(g, key, cd) {   /* while the scissors are being dragged: the locked grid line, the cut so far, the scissors on the line */
  var e = hrLineEnds(key, cd.t, cd.c, 0.35), v = cd.t === "v", tip = v ? hP([cd.c, cd.p]) : hP([cd.p, cd.c]);
  gline(g, e[0], e[1], C.purple, 5, "2 11").setAttribute("pointer-events", "none");
  var bx = hrBox(FIGS[key].poly), lo = v ? bx.y0 : bx.x0, hi = v ? bx.y1 : bx.x1, ta = Math.max(cd.a, lo), tb = Math.min(cd.b, hi);   /* the trail only runs over the figure */
  gline(g, v ? hP([cd.c, ta]) : hP([ta, cd.c]), v ? hP([cd.c, tb]) : hP([tb, cd.c]), C.ink, 7).setAttribute("pointer-events", "none");
  hrScissors(g, tip[0], tip[1], cd.dir, 0.5 + 0.5 * Math.sin(cd.p * 12), 1, 1);
}
function hrGhost(g, w, a, b, ang) {   /* the hint's ghost scissors: they trace the line ONCE (about 1.5 s after the third hint) and stay at its end */
  var p = ease((now() - (w.hintAt || 0)) / 1500), q = lerpP(a, b, p);
  hrScissors(g, q[0], q[1], ang, 0.5, 0.55, 1);
}
function hrCutCues(g, w, key, cuts) {   /* what the hint ladder shows ON THE BOARD: rung 1 / 2 / 3 each add something */
  var f = FIGS[key], rung = S.hintRung, need = null, b = hrBox(f.poly), e, i;
  if (S.closed) return;
  f.sol.forEach(function (c) { if (!need && !hrHasCut(cuts, c)) need = c; });
  if (f.guide) {
    var foot = hP([f.guide.c, b.y0]), top = hP([f.guide.c, RC.E[1]]);
    if (!cuts.length) {
      gline(g, top, foot, C.purple, 5, "2 11").setAttribute("pointer-events", "none");
      el("path", { d: "M" + (foot[0] - 15) + " " + (foot[1] - 24) + " L" + foot[0] + " " + foot[1] + " L" + (foot[0] + 15) + " " + (foot[1] - 24), fill: "none", stroke: C.purple, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round", "pointer-events": "none" }, g);
    }
    if (rung >= 1) {   /* the base, named */
      var a = hP(RC.A), bb = hP(RC.B), m = midP(a, bb);
      gline(g, a, bb, C.accent, 12).setAttribute("opacity", 0.55);
      var bt = txt(g, tr("baseW"), m[0], m[1] + 50, { size: "micro", anchor: "middle", fill: C.accentDark });
      bt.setAttribute("stroke", "#fff"); bt.setAttribute("stroke-width", 6); bt.setAttribute("paint-order", "stroke");
    }
    if (rung >= 2 && !cuts.length) el("path", { d: "M" + (foot[0] + 26) + " " + foot[1] + " v-26 h-26", fill: "none", stroke: C.ink, "stroke-width": 5, "stroke-linejoin": "miter", "pointer-events": "none" }, g);   /* the right angle where the cut meets the base */
    if (rung >= 3 && !cuts.length && !w.cd) hrGhost(g, w, top, foot, 90);
    return;
  }
  if (rung >= 1) {   /* the sloping sides, on the pieces as they now lie */
    var ps0 = hrPieces(f.poly, cuts), of = hrOffsets(cuts, ps0, hrGapF(w, key));
    ps0.forEach(function (pc, j) {
      var q = hrOff(pc, of[j][0], of[j][1]);
      q.forEach(function (p0, k) { var p1 = q[(k + 1) % q.length]; if (Math.abs(p0[0] - p1[0]) > 1e-9 && Math.abs(p0[1] - p1[1]) > 1e-9) gline(g, hP(p0), hP(p1), C.purple, 14).setAttribute("opacity", 0.38); });
    });
  }
  if (rung >= 2 && need) { e = hrLineEnds(key, need.t, need.c, 0.35); gline(g, e[0], e[1], C.purple, 5, "2 11").setAttribute("pointer-events", "none"); }
  if (rung >= 3 && need && !w.cd) { e = hrLineEnds(key, need.t, need.c, 0.35); if (need.t === "v") hrGhost(g, w, e[1], e[0], 90); else hrGhost(g, w, e[0], e[1], 0); }
}
function hrCutPanel(g, w, id, px, ps) {   /* Undo, then the pieces column with a running sum */
  var key = figKey(id), off = S.closed, cuts = cutsOf(w, key), y = 160, i;
  bbtn(g, "undo", "Undo", px, 40, 330, 104, tr("undo"), function () { if (!cuts.length) return; cuts.pop(); (w.cutAt || (w.cutAt = {}))[key] = 0; sfx.tick(); say(tr("mUncut"), "info"); }, { kind: "ghost", size: "prompt", disabled: off || !cuts.length });
  var rows = Math.min(ps.length, 6), rh = ps.length <= 4 ? 48 : 42, fs = ps.length <= 4 ? "label" : "micro";
  ps.slice(0, 6).forEach(function (p, j) {
    var yy = y + j * rh;
    el("rect", { x: px + 4, y: yy, width: 34, height: 34, rx: 8, fill: PIECE_COL[j % PIECE_COL.length], stroke: C.ink, "stroke-width": 3 }, g);
    txt(g, hrBasic(p) ? fmt(hrArea(p), 1) : "?", px + 56, yy + 29, { size: fs, fill: hrBasic(p) ? C.ink : C.inkSoft });
  });
  var sy = y + rows * rh + 10;
  el("line", { x1: px, y1: sy - 2, x2: px + 330, y2: sy - 2, stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("sumW"), px + 4, sy + 46, { size: "label", fill: C.inkSoft, maxw: 150 });
  txt(g, fmt(pieceSum(ps), 1), px + 326, sy + 48, { size: "xl", anchor: "end", fill: C.good });
}
function hrFitPoseOf(f, i) {
  var p = f.p[i], d = f.drag, e = f.t0 ? (now() - f.t0) / 350 : 1, k;
  if (d && d.i === i) return { r: p.r, x: d.cx, y: d.cy, ok: p.ok };
  if (e < 1 && p.ok < 0 && f.from) { k = ease(e); return { r: p.r, x: f.from[i].x + (p.x - f.from[i].x) * k, y: f.from[i].y + (p.y - f.from[i].y) * k, ok: p.ok }; }
  return p;
}
function hrFitScene(g, w) {   /* rectangle ABCD, the two grey spaces ABE leaves, and the two pieces to move into them */
  var f = hrFit(w), rung = S.hintRung, A = RC.A, B = RC.B, Cc = RC.C, D = RC.D, E = RC.E, order = [0, 1], i;
  if (f.t0 && now() - f.t0 < 360) tween(120);   /* the pieces are still sliding to the tray */
  hrGrid(g);
  hrPoly(g, [A, B, Cc, D], "#fff", "#7B8596", 4, 1, "10 8");
  hrPoly(g, [A, B, E], "#fff", C.coral, 4, 1, "3 10");   /* where the pieces came from */
  FIT_T.forEach(function (t, j) {
    var taken = f.p.some(function (p) { return p.ok === j; });
    if (!taken) hrPoly(g, t, "#C5CBD6", rung >= 1 ? C.purple : "#7B8596", rung >= 1 ? 7 : 4, 0.9, "10 8");
  });
  hrDot(g, A, C.ink); hrDot(g, B, C.ink); hrDot(g, Cc, C.ink); hrDot(g, D, C.ink); hrDot(g, E, C.coral, 11);
  hrLabel(g, "A", A, -26, 44, "end"); hrLabel(g, "B", B, 26, 44, "start"); hrLabel(g, "C", Cc, 26, -14, "start"); hrLabel(g, "D", D, -26, -14, "end"); hrLabel(g, "E", E, 0, -24, "middle");
  var open = f.p.map(function (p, j) { return j; }).filter(function (j) { return f.p[j].ok < 0; })[0];
  if (open != null && rung >= 2) {   /* rung 2: this piece, outlined, with a dotted arrow to its space */
    var pc = hP(hrCen(fitVerts(open, hrFitPoseOf(f, open)))), tc = hP(hrCen(FIT_T[FIT_FOR[open]]));
    gline(g, pc, tc, C.purple, 5, "2 11").setAttribute("pointer-events", "none");
  }
  if (open != null && rung >= 3) hrPoly(g, fitVerts(open, fitSolved(open)), C.purple, C.purple, 5, 0.2, "3 10");   /* rung 3: the piece as it sits when it fits */
  order.sort(function (a, b) { return (f.p[b].ok < 0 ? 1 : 0) - (f.p[a].ok < 0 ? 1 : 0) || (a === f.sel ? 1 : 0) - (b === f.sel ? 1 : 0) || (f.drag && f.drag.i === a ? 1 : 0) - (f.drag && f.drag.i === b ? 1 : 0); });
  order.forEach(function (j) {
    var p = hrFitPoseOf(f, j), vs = fitVerts(j, p), c = hP(hrCen(vs)), fit = f.p[j].ok >= 0;
    hrPoly(g, vs, PIECE_COL[j % PIECE_COL.length], fit ? C.good : C.ink, fit ? 5 : 4, 1);
    if (!fit && f.sel === j && !S.closed) hrPoly(g, vs, "none", C.purple, 6, 1, "3 10");
    var t = txt(g, fmt(hrArea(FIT_PIECES[j].v), 1), c[0], c[1] + 11, { size: "label", anchor: "middle", fill: C.ink });
    t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 6); t.setAttribute("paint-order", "stroke");
  });
  if (!S.closed) order.slice().reverse().forEach(function (j) {   /* grab areas go LAST, the selected piece on top, each at least 104 units */
    if (f.p[j].ok >= 0) return;
    var vs = fitVerts(j, hrFitPoseOf(f, j)).map(hP), b = hrBox(vs), cw = Math.max(b.x1 - b.x0, TOUCH), ch = Math.max(b.y1 - b.y0, TOUCH), cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2;
    var h = grp(g, { "data-drag": "pf" + j }); el("rect", { x: cx - cw / 2, y: cy - ch / 2, width: cw, height: ch, fill: "transparent" }, h);
  });
}
function hrTriScene(g, w, id) {   /* the drawn triangle, its snug grey rectangle, the guide and the corner handles */
  var t = w.tri, bs = w.bs, i;
  hrGrid(g);
  w.pts.forEach(function (p) { hrDot(g, p, C.purple, 12); });
  if (!t) return;
  if (bs) {
    hrPoly(g, hrRectOf(t, bs), "#C5CBD6", "#7B8596", 4, 0.62, "10 8");
    if (id === "slide") {   /* the top side, dotted all the way across */
      var ap = t[bs.ap], a = bs.hz ? hP([0, ap[1]]) : hP([ap[0], 0]), b = bs.hz ? hP([HR.cols, ap[1]]) : hP([ap[0], HR.rows]);
      el("line", { x1: a[0], y1: a[1], x2: b[0], y2: b[1], stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "2 11", "stroke-linecap": "round", "pointer-events": "none" }, g);
    }
  }
  hrPoly(g, t, "#E8806D", C.coral, 5, 0.55);
  if (bs) {
    var p0 = hP(t[bs.a]), p1 = hP(t[bs.b]);
    el("line", { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: C.accentDark, "stroke-width": 10, "stroke-linecap": "round", "pointer-events": "none" }, g);
    if (bs.len >= 2) {
      var m = midP(p0, p1), ap2 = hP(t[bs.ap]), off = bs.hz ? [0, (ap2[1] < m[1] ? 44 : -26)] : [(ap2[0] < m[0] ? 12 : -12), 0];
      var lt = txt(g, tr("baseW"), m[0] + off[0], m[1] + off[1] + (bs.hz ? 0 : 0), { size: "micro", anchor: bs.hz ? "middle" : (ap2[0] < m[0] ? "start" : "end"), fill: C.accentDark });
      lt.setAttribute("stroke", "#fff"); lt.setAttribute("stroke-width", 6); lt.setAttribute("paint-order", "stroke");
    }
  }
  /* handles go LAST so nothing drawn later sits on top of a press */
  for (i = 0; i < 3; i++) {
    if (id === "slide" && (!bs || i !== bs.ap)) { hrDot(g, t[i], C.ink, 9); continue; }
    if (id === "pickSame" || S.closed) { hrDot(g, t[i], C.ink, 9); continue; }
    var q = hP(t[i]), h = grp(g, { "data-drag": "c" + i });
    el("circle", { cx: q[0], cy: q[1], r: 40, fill: "transparent" }, h);
    el("circle", { cx: q[0], cy: q[1], r: 14, fill: id === "slide" ? C.purple : C.ink, stroke: "#fff", "stroke-width": 4 }, h);
    if (id === "slide") el("circle", { cx: q[0], cy: q[1], r: 26, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h);
  }
}
function hrBig(g, bw, bh) {   /* the two cut figures side by side, for the comparison */
  var keys = ["F1", "F2"], bwid = (bw - 88 - 30) / 2;
  keys.forEach(function (k, i) {
    var x0 = 44 + i * (bwid + 30), w = S.w, f = FIGS[k], cuts = cutsOf(w, k).length ? cutsOf(w, k) : f.sol;
    el("rect", { x: x0, y: 40, width: bwid, height: bh - 80, rx: 20, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 3 }, g);
    hrSetGrid(x0 + 10, 100, bwid - 20, bh - 160, f.cols, f.rows, 90);
    hrFigDraw(g, k, cuts);
    txt(g, tr("figW", { n: i + 1 }), x0 + bwid / 2, 82, { size: "label", anchor: "middle", fill: C.brand });
  });
}
function hrWhy(g, bw, bh) {   /* the three reasons, each beside the number of its button; the type is as big as the three cards allow */
  var rs = ["rWhy1", "rWhy2", "rWhy3"], tw = bw - 88 - 120, y = 40, fs, lh, hs, tot, gap = 12;
  [38, 34, 31].some(function (sz) {
    fs = sz; lh = Math.round(sz * 1.36); hs = rs.map(function (k) { return wrapLines(tr(k), tw, sz, REG); });
    tot = hs.reduce(function (a, l) { return a + l.length * lh + 30; }, 0) + 2 * gap; return tot <= bh - 80;
  });
  hs.forEach(function (ls, i) {
    var h = ls.length * lh + 30;
    el("rect", { x: 44, y: y, width: bw - 88, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    el("circle", { cx: 44 + 48, cy: y + h / 2, r: 30, fill: C.accent }, g); txt(g, String(i + 1), 44 + 48, y + h / 2 + 14, { size: "prompt", anchor: "middle", fill: "#fff" });
    ls.forEach(function (ln, j) { txt(g, ln, 44 + 100, y + 15 + fs * 0.95 + j * lh, { size: "micro", weight: REG, fill: C.ink }).setAttribute("font-size", fs); });
    y += h + gap;
  });
}
function hrRound(r) { return RR.indexOf(r); }

/* ---------------------------------------------------------------- gestures */
function hrRefuse(text) { sfx.miss(); say(text, "miss"); }   /* a refused tap: it says why but costs nothing */
function hrSnap(x, y, clamp) {
  var u = (x - HR.ox) / HR.k, v = (HR.oy - y) / HR.k;
  if (!clamp && (u < -0.5 || u > HR.cols + 0.5 || v < -0.5 || v > HR.rows + 0.5)) return null;
  return [clampN(Math.round(u), 0, HR.cols), clampN(Math.round(v), 0, HR.rows)];
}
function hrRebase(w) { w.bs = w.tri ? hrBaseOf(w.tri) : null; }
function hrNote(w, id) {   /* a try counts once for each different triangle that has a base */
  if (w.bs && id === "try") { var s = sigOf(w.tri); if (w.sigs.indexOf(s) < 0) w.sigs.push(s); }
}
function hrTriPtr(kind, x, y, name, moved, id) {
  var w = S.w, t = w.tri, q, i;
  if (name && name.charAt(0) === "c" && t) {
    i = +name.slice(1);
    if (kind === "down") { w.drag = i; return; }
    if (kind === "move" && w.drag === i) {
      q = hrSnap(x, y, true);
      if (id === "slide") { if (!w.bs || i !== w.bs.ap) return; q = w.bs.hz ? [q[0], t[i][1]] : [t[i][0], q[1]]; }
      var nt = t.map(function (p) { return p.slice(); }); nt[i] = q;
      if (hrArea(nt) < 0.4) return;
      w.tri = nt;
      if (id === "slide") { var key = w.bs.hz ? q[0] : q[1]; if (w.seen.indexOf(key) < 0) w.seen.push(key); } else hrRebase(w);
      return;
    }
    if ((kind === "up" || kind === "cancel") && w.drag === i) {
      w.drag = -1;
      if (id !== "slide") { if (!w.bs) hrRefuse(tr("mNoBase")); else hrNote(w, id); }
    }
    return;
  }
  if (kind !== "up" || moved || name !== "" || id === "slide") return;
  q = hrSnap(x, y, false); if (!q) return;
  if (w.tri) { if (id === "draw") { hrRefuse(tr("mReset")); return; } w.tri = null; w.pts = []; w.bs = null; }
  if (w.pts.some(function (p) { return p[0] === q[0] && p[1] === q[1]; })) { hrRefuse(tr("mDup")); return; }
  w.pts.push(q);
  if (w.pts.length < 3) { sfx.pop(); say(tr("mPt", { n: w.pts.length }), "info"); return; }
  var tri = w.pts; w.pts = [];
  if (hrArea(tri) < 0.4) { hrRefuse(tr("mLine")); return; }
  w.tri = tri; hrRebase(w); sfx.pop();
  if (!w.bs) { hrRefuse(tr("mNoBase")); return; }
  hrNote(w, id); say(tr("mHalf"), "info");
}
function hrSnip() { blip(1900, 0, 0.05, "square", 0.05); blip(1300, 0.06, 0.07, "square", 0.05); blip(2400, 0.13, 0.04, "triangle", 0.04); }   /* the snip */
function hrCutDone(w, key, cd) {
  var cuts = w.c[key] || (w.c[key] = []);
  cuts.push({ t: cd.t, c: cd.c }); (w.cutAt || (w.cutAt = {}))[key] = now(); w.cd = null;
  hrSnip(); tween(700); say(tr("mCut", { n: hrPieces(FIGS[key].poly, cuts).length }), "info");
}
function hrCutPtr(kind, x, y, name, moved, id) {   /* drag the scissors along ONE grid line, edge to edge. Guided (ABE): the scissors sit on E and the line is fixed. Free: press anywhere, the first move picks the line */
  var w = S.w, key = figKey(id), f = FIGS[key], cuts = w.c[key] || (w.c[key] = []), cd = w.cd, b = hrBox(f.poly);
  var u = (x - HR.ox) / HR.k, v = (HR.oy - y) / HR.k, v_, lo, hi, cross, along, dx, dy;
  if (kind === "cancel") { w.cd = null; return; }
  if (kind === "down") {
    w.cd = null;
    if (cuts.length >= (f.guide ? 1 : 3)) { hrRefuse(tr("mMaxCut")); return; }
    if (f.guide) {
      if (name !== "knife") { hrRefuse(tr("mKnife")); return; }
      w.cd = { t: f.guide.t, c: f.guide.c, a: v, b: v, p: v, last: v, dir: 90 }; sfx.tick(); return;
    }
    if (name !== "" || u < -0.5 || u > HR.cols + 0.5 || v < -0.5 || v > HR.rows + 0.5) return;
    w.cd = { t: null, u0: u, v0: v, x0: x, y0: y };
    return;
  }
  if (kind === "up") {
    if (cd) { if (!moved) hrRefuse(tr("mDrag")); else { say(tr("mFar"), "info"); sfx.tick(); } }
    w.cd = null; return;
  }
  if (!cd) return;
  if (!cd.t) {   /* the first real movement picks the line: a mostly-vertical drag cuts the vertical grid line it started on */
    dx = x - cd.x0; dy = y - cd.y0; if (Math.hypot(dx, dy) < 16) return;
    cd.t = Math.abs(dy) >= Math.abs(dx) ? "v" : "h"; cd.c = Math.round(cd.t === "v" ? cd.u0 : cd.v0);
    cd.a = cd.b = cd.p = cd.last = cd.t === "v" ? cd.v0 : cd.u0; cd.dir = cd.t === "v" ? (dy > 0 ? 90 : -90) : (dx > 0 ? 0 : 180);
    if (cd.c <= (cd.t === "v" ? b.x0 : b.y0) || cd.c >= (cd.t === "v" ? b.x1 : b.y1)) { w.cd = null; hrRefuse(tr("mNoCut")); return; }
    if (hrHasCut(cuts, cd)) { w.cd = null; hrRefuse(tr("mDupCut")); return; }
    sfx.tick();
  }
  cross = cd.t === "v" ? u : v; along = cd.t === "v" ? v : u;
  if (Math.abs(cross - cd.c) > 1.3) { w.cd = null; hrRefuse(tr("mStay")); return; }   /* off the line: the cut is abandoned */
  lo = cd.t === "v" ? b.y0 : b.x0; hi = cd.t === "v" ? b.y1 : b.x1;
  if (Math.abs(along - cd.last) > 0.03) cd.dir = cd.t === "v" ? (along < cd.last ? 90 : -90) : (along > cd.last ? 0 : 180);   /* screen y runs down while grid y runs up */
  if (Math.floor(along) !== Math.floor(cd.last)) blip(700, 0, 0.03, "square", 0.025);
  cd.last = along; cd.p = clampN(along, lo - 0.5, hi + 0.5); cd.a = Math.min(cd.a, along); cd.b = Math.max(cd.b, along);
  if (cd.a <= lo + 0.45 && cd.b >= hi - 0.45) hrCutDone(w, key, cd);
}
function hrFitTurn(w, f, i) {   /* a quarter turn clockwise about the piece's centre; turned onto its own space it clicks in */
  var p = f.p[i], d = fitDims(i, p.r), cx = p.x + d[0] / 2, cy = p.y + d[1] / 2, nd, q;
  p.r = (p.r + 1) % 4; nd = fitDims(i, p.r); p.x = cx - nd[0] / 2; p.y = cy - nd[1] / 2; f.sel = i; sfx.fold();
  q = { r: p.r, x: Math.round(p.x), y: Math.round(p.y) };
  if (Math.hypot(q.x - p.x, q.y - p.y) < 0.8 && fitMatch(i, q) >= 0) { p.x = q.x; p.y = q.y; p.ok = fitMatch(i, q); sfx.pop(); say(tr(fitCount(w) >= 2 ? "mFitBoth" : "mFitOk"), "good"); }
}
function hrFitDrop(w, f) {
  var d = f.drag, i = d.i, p = f.p[i], dm = fitDims(i, p.r), j, c, tc, near = -1;
  f.drag = null; p.x = clampN(Math.round(d.cx), 0, HR.cols - dm[0]); p.y = clampN(Math.round(d.cy), 0, HR.rows - dm[1]);
  j = fitMatch(i, p);
  if (j >= 0) { p.ok = j; sfx.pop(); say(tr(fitCount(w) >= 2 ? "mFitBoth" : "mFitOk"), "good"); return; }
  c = hrCen(fitVerts(i, p));
  FIT_T.forEach(function (t, k) { tc = hrCen(t); if (Math.hypot(c[0] - tc[0], c[1] - tc[1]) < 2.1) near = k; });
  sfx.tick();
  if (near < 0) return;
  if (near !== FIT_FOR[i]) say(tr("mOther"), "info"); else say(tr(p.r !== FIT_ROT[i] ? "mTurn" : "mSlide"), "info");
}
function hrFitPtr(kind, x, y, name) {
  var w = S.w, f = hrFit(w), u = (x - HR.ox) / HR.k, v = (HR.oy - y) / HR.k, i = name.indexOf("pf") === 0 ? +name.slice(2) : -1, p;
  if (kind === "down" && i >= 0 && f.p[i].ok < 0) { p = f.p[i]; f.sel = i; f.drag = { i: i, gx: u - p.x, gy: v - p.y, cx: p.x, cy: p.y, moved: false }; }
  else if (kind === "move" && f.drag) { f.drag.cx = u - f.drag.gx; f.drag.cy = v - f.drag.gy; if (Math.hypot(f.drag.cx - f.p[f.drag.i].x, f.drag.cy - f.p[f.drag.i].y) > 0.25) f.drag.moved = true; }
  else if (kind === "up" && f.drag) { if (f.drag.moved) hrFitDrop(w, f); else { i = f.drag.i; f.drag = null; hrFitTurn(w, f, i); } }
  else if (kind === "cancel") f.drag = null;
}
function hrHasCut(cuts, n) { return cuts.some(function (c) { return c.t === n.t && c.c === n.c; }); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { loaded: { BAD: !!r.pre, ABE: !!r.pre }, c: {}, cutAt: {}, cd: null, fit: null, hintAt: 0, tri: null, pts: [], bs: null, drag: -1, seen: [], sigs: [], imp: false }; },
  onStep: function (r, id, w) {
    if (id === "slide" && w.tri && w.bs) w.seen = [w.bs.hz ? w.tri[w.bs.ap][0] : w.tri[w.bs.ap][1]];
    if (id === "fitABE") w.fit = hrFitInit();
  },
  onHint: function (r, id, w, rung) { if (rung === 2) { w.hintAt = now(); tween(1800); } },   /* the third hint sends the ghost scissors along the line once */
  task: function (r, id) {
    if (isCut(id) && id !== "cutABE") return tr("tCutFig", { n: id.slice(4) });
    return tr({ pickGuess: "tGuess", load: "tLoad", pickBAD: "tAreaBAD", cutABE: "tCutABE", fitABE: "tFit", pickCmp: "pCmp", draw: "tDraw", slide: "tSlide", pickSame: "pSame", pickBig: "pBig", "try": "tTry", pickWhy: "pWhy" }[id]);
  },
  say: function (r, id) {
    if (isCut(id)) return tr(FIGS[figKey(id)].guide ? "sCutG" : "sCut");
    return tr({ fitABE: "sFit", pickGuess: "sGuess", load: "sLoad", pickBAD: "sRead", pickCmp: "sCmp", draw: "sDraw", slide: "sSlide", pickSame: "sSame", pickBig: "sBig", "try": "sTry", pickWhy: "sWhy" }[id]);
  },
  ready: function (r, id, w) {
    if (id === "load") return w.loaded.BAD || w.loaded.ABE;
    if (isCut(id)) return cutsOf(w, figKey(id)).length > 0 && !w.cd;
    if (id === "fitABE") return fitCount(w) >= 2;
    if (id === "draw") return !!(w.tri && w.bs);
    if (id === "slide") return w.seen.length >= 3;
    if (id === "try") return w.imp;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "load") return w.loaded.BAD && w.loaded.ABE ? null : { kind: "both" };
    if (isCut(id)) {
      var key = figKey(id), f = FIGS[key], cuts = cutsOf(w, key);
      if (f.need && !f.need.every(function (n) { return hrHasCut(cuts, n); })) return { kind: "need" };
      return hrPieces(f.poly, cuts).every(hrBasic) ? null : { kind: "shape" };
    }
    if (id === "try") return w.sigs.length >= 3 ? null : { kind: "more" };
    if (id === "fitABE") return fitCount(w) >= 2 ? null : { kind: "fit" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "load") w.loaded = { BAD: true, ABE: true };
    if (isCut(id)) { w.c[figKey(id)] = FIGS[figKey(id)].sol.map(function (c) { return { t: c.t, c: c.c }; }); (w.cutAt || (w.cutAt = {}))[figKey(id)] = 0; w.cd = null; }
    if (id === "fitABE") w.fit = { p: FIT_PIECES.map(function (b, i) { return fitSolved(i); }), sel: 0, drag: null };
    if (id === "draw") { w.tri = dflt(); w.pts = []; hrRebase(w); }
    if (id === "slide") { w.seen = [2, 3, 4]; }
    if (id === "try") { w.imp = true; }
  },
  pick: function (r, id, w) {
    var ra = rectArea();
    if (id === "pickGuess") return { opts: [tr("oShrink"), tr("oStay"), tr("oGrow")], ans: tr("oStay") };
    if (id === "pickBAD") return { opts: [fmt(ra / 2), fmt(ra), fmt(ra / 4)], ans: fmt(ra / 2) };
    if (id === "pickCmp") { var a = triArea("BAD"), b = triArea("ABE"); return { opts: [tr("oBAD"), tr("oABE"), tr("oEq")], ans: a > b ? tr("oBAD") : a < b ? tr("oABE") : tr("oEq") }; }
    if (id === "pickSame") return { opts: [tr("oStayed"), tr("oGrew"), tr("oShrank")], ans: tr("oStayed") };
    if (id === "pickBig") { var f1 = figArea("F1"), f2 = figArea("F2"); return { opts: [tr("oFirst"), tr("oSecond"), tr("oSameF")], ans: f1 > f2 ? tr("oFirst") : f1 < f2 ? tr("oSecond") : tr("oSameF") }; }
    return { opts: ["1", "2", "3"], ans: "2" };   /* pickWhy: reason 2 is the true one */
  },
  truth: function (r) {
    var id = r.steps[r.steps.length - 1];
    if (id === "pickBAD") return fmt(rectArea() / 2);
    if (id === "pickCmp") return fmt(triArea("ABE"));
    if (id === "pickSame") return tr("oStayed");
    if (id === "pickBig") return figArea("F1") + " , " + figArea("F2");
    if (id === "cutF5") return ["F3", "F4", "F5"].map(function (k) { return fmt(figArea(k)); }).join(", ");
    return tr("rWhy2");
  },
  msg: function (r, id, kind, j) {
    var ra = rectArea(), ha = fmt(triArea("BAD")), K = kind === "right" ? "r" : kind === "ans" ? "ans" : "miss";
    if (id === "pickGuess") return tr(K + "Guess");
    if (id === "load") return tr({ right: "rLoad", miss: "missLoad", ans: "ansLoad" }[kind]);
    if (id === "pickBAD") return tr({ right: "rArea", miss: "missArea", ans: "ansArea" }[kind], { r: fmt(ra), a: ha });
    if (id === "cutABE") {
      var ps = solPieces("ABE"), s = { a: fmt(hrArea(ps[0])), b: fmt(hrArea(ps[1])), s: fmt(figArea("ABE")), r: fmt(ra) };
      if (kind === "right") return tr("rCutE", s);
      if (kind === "ans") return tr("ansCutE", s);
      return tr(j && j.kind === "shape" ? "missFig" : "missCutE");
    }
    if (id === "fitABE") return tr({ right: "rFit", miss: "missFit", ans: "ansFit" }[kind]);
    if (id === "pickCmp") return tr({ right: "rCmp", miss: "missCmp", ans: "ansCmp" }[kind], { a: ha });
    if (id === "draw") return tr({ right: "rDraw", miss: "missDraw", ans: "ansDraw" }[kind]);
    if (id === "slide") return tr({ right: "rSlide", miss: "missSlide", ans: "ansSlide" }[kind]);
    if (id === "pickSame") { var ts = triState(w0()); return tr({ right: "rSame", miss: "missSame", ans: "ansSame" }[kind], { a: ts ? fmt(ts.tri) : "" }); }
    if (isCut(id)) { var k = figKey(id); return tr({ right: "rFig", miss: "missFig", ans: "ansFig" }[kind], { a: fmt(figArea(k)) }); }
    if (id === "pickBig") return tr({ right: "rBig", miss: "missBig", ans: "ansBig" }[kind], { a: fmt(figArea("F1")), b: fmt(figArea("F2")) });
    if (id === "try") return tr({ right: "rTry", miss: "mTryMore", ans: "ansTry" }[kind]);
    return tr({ right: "rWhy", miss: "missWhy", ans: "ansWhy" }[kind], { n: 2 });
  },
  hints: function (r, id) {
    var ra = rectArea();
    if (id === "cutABE") return [tr("hE1"), tr("hE2"), tr("hE3")];
    if (id === "fitABE") return [tr("hX1"), tr("hX2"), tr("hX3")];
    if (isCut(id)) { var c = FIGS[figKey(id)].sol[0]; return [tr("hF1"), tr("hF2"), tr(c.t === "v" ? "hFv" : "hFh", { n: c.c - 1 })]; }
    if (id === "pickBAD") return [tr("hA1"), tr("hA2"), tr("hA3", { r: fmt(ra) })];
    var p = { pickGuess: "hG", load: "hL", pickCmp: "hC", draw: "hD", slide: "hS", pickSame: "hP", pickBig: "hB", "try": "hT", pickWhy: "hW" }[id];
    return [tr(p + "1"), tr(p + "2"), tr(p + "3")];
  },
  working: function (r) {
    var i = hrRound(r), ra = rectArea(), b = triArea("BAD"), ps = solPieces("ABE");
    if (i === 0) return [tr("w1"), tr("w2", { w: RC.B[0] - RC.A[0], h: RC.D[1] - RC.A[1], r: fmt(ra) }), tr("w3", { r: fmt(ra), a: fmt(b) }), tr("w5")];
    if (i === 1) return [tr("w4", { a: fmt(hrArea(ps[0])), b: fmt(hrArea(ps[1])), s: fmt(figArea("ABE")) }), tr("w11"), tr("w3", { r: fmt(ra), a: fmt(b) }), tr("w5")];
    if (i === 2) return [tr("w6"), tr("w1"), tr("w5")];
    if (i === 3) return [tr("w7"), tr("w8", { a: fmt(figArea("F1")), b: fmt(figArea("F2")) }), tr("w5")];
    if (i === 4) return [tr("w7"), tr("w9", { a: ["F3", "F4", "F5"].map(function (k) { return fmt(figArea(k)); }).join(", ") }), tr("w5")];
    return [tr("w10"), tr("w1")];
  },
  snap: function (r, w, id) {
    var ts = triState(w), o = { loaded: w.loaded, triangle: w.tri, rectAreaSqCm: ts ? ts.rect : null, triAreaSqCm: ts ? ts.tri : null, triesDrawn: w.sigs.length, impossibleTapped: w.imp };
    if (isCut(id)) { var k = figKey(id), ps = hrPieces(FIGS[k].poly, cutsOf(w, k)); o.cuts = cutsOf(w, k); o.pieceAreas = ps.map(function (p) { return hrBasic(p) ? hrArea(p) : null; }); o.cutting = !!w.cd; }
    if (id === "fitABE") { var ff = hrFit(w); o.fit = { fitted: fitCount(w), pieces: ff.p.map(function (p) { return { turns: p.r, x: p.x, y: p.y, fitted: p.ok >= 0 }; }) }; if (fitCount(w) < 2) o.triAreaSqCm = null; }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "slide") { var a = w.tri[w.bs.ap]; w.tri[w.bs.ap] = [3, a[1]]; w.seen = [a[0], 3, 5]; return; }
    if (id === "try") { w.tri = dflt(); hrRebase(w); w.sigs = ["1", "2", "3"]; w.imp = true; return; }
    this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "load") w.loaded = { BAD: true, ABE: false };
    if (isCut(id)) { w.c[figKey(id)] = [{ t: "v", c: 3 }]; (w.cutAt || (w.cutAt = {}))[figKey(id)] = 0; w.cd = null; }   /* one cut that leaves a piece that is neither a rectangle nor a triangle */
    if (id === "fitABE") { var wf = hrFit(w); wf.p[0] = { r: 1, x: 3, y: 0, ok: -1 }; wf.p[1] = { r: 0, x: 0, y: 0, ok: -1 }; }
    if (id === "slide") w.seen = [1];
    if (id === "try") { w.tri = dflt(); hrRebase(w); w.sigs = ["1"]; w.imp = true; }
  },
  introArt: function (g, x, y, w, h) {
    var k = 56, ox = x + (w - 8 * k) / 2, oy = y + (h + 5 * k) / 2 - 8, i, d = "";
    function P(a, b) { return [ox + a * k, oy - b * k]; }
    el("rect", { x: ox, y: oy - 5 * k, width: 8 * k, height: 5 * k, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 3 }, g);
    for (i = 1; i < 8; i++) d += "M" + (ox + i * k) + " " + oy + "V" + (oy - 5 * k);
    for (i = 1; i < 5; i++) d += "M" + ox + " " + (oy - i * k) + "H" + (ox + 8 * k);
    el("path", { d: d, stroke: "#D5DDE8", "stroke-width": 2, fill: "none" }, g);
    el("path", { d: pathOf([P(1, 1), P(7, 1), P(7, 4), P(1, 4)]), fill: "#C5CBD6", "fill-opacity": 0.7, stroke: "#7B8596", "stroke-width": 4, "stroke-dasharray": "10 8" }, g);
    el("path", { d: pathOf([P(1, 1), P(7, 1), P(4, 4)]), fill: "#E8806D", "fill-opacity": 0.65, stroke: C.coral, "stroke-width": 5, "stroke-linejoin": "round" }, g);
    [P(1, 1), P(7, 1), P(4, 4)].forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 9, fill: C.ink, stroke: "#fff", "stroke-width": 3 }, g); });
  },
  pointer: function (kind, x, y, name, moved) {
    var id = stepId();
    if (id === "draw" || id === "slide" || id === "try") hrTriPtr(kind, x, y, name, moved, id);
    else if (isCut(id)) hrCutPtr(kind, x, y, name, moved, id);
    else if (id === "fitABE") hrFitPtr(kind, x, y, name);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), px = bw - 40 - 330, off = S.closed, gw, ts, tris;
    if (id === "pickWhy") { hrWhy(g, bw, bh); return; }
    if (id === "pickBig") { hrBig(g, bw, bh); return; }
    if (isCut(id)) {
      var key = figKey(id), f = FIGS[key], cuts = cutsOf(w, key), cd = w.cd, guided = !!f.guide, parked = guided && !cuts.length && !cd && !S.closed;
      hrSetGrid(44, 40, px - 30 - 44, bh - 80, f.cols, f.rows);
      hrGrid(g);
      if (key === "ABE") hrPoly(g, [RC.A, RC.B, RC.C, RC.D], "#DDE3EC", "#7B8596", 4, 0.6, "10 8");
      var ps = hrFigDraw(g, key, cuts, { apart: true, gf: hrGapF(w, key) });
      if (key === "ABE") {
        var side = guided && !cuts.length;   /* while the scissors sit on E the letter steps aside */
        hrDot(g, RC.A, C.ink); hrDot(g, RC.B, C.ink); hrDot(g, RC.E, C.coral, 11); hrLabel(g, "A", RC.A, -26, 44, "end"); hrLabel(g, "B", RC.B, 26, 44, "start"); hrLabel(g, "C", RC.C, 26, -14, "start"); hrLabel(g, "D", RC.D, -26, -14, "end");
        hrLabel(g, "E", RC.E, side ? 46 : 0, side ? 12 : -24, side ? "start" : "middle");
      }
      hrCutCues(g, w, key, cuts);
      hrCutPanel(g, w, id, px, ps);
      if (cd && cd.t) hrCutDrag(g, key, cd);
      if (parked) hrKnifeAt(g, hP(RC.E), 90, 0.4);   /* last, so nothing sits on top of the press */
      return;
    }
    if (id === "fitABE") {
      var ft = hrFit(w), both = fitCount(w) >= 2;
      hrSetGrid(44, 40, px - 30 - 44, bh - 80, FIGS.ABE.cols, FIGS.ABE.rows);
      hrFitScene(g, w);
      mkIconBtn(g, "turn", "Turn the piece", px, 40, 159, 104, function (gg, cx, cy, col) { turnIcon(gg, cx, cy, col, true, 0.95); }, tr("turnW"), function () { if (ft.p[ft.sel].ok < 0) hrFitTurn(w, ft, ft.sel); }, { kind: "primary", size: "label", disabled: off || ft.p[ft.sel].ok >= 0 });
      bbtn(g, "fitreset", "Reset", px + 171, 40, 159, 104, tr("reset"), function () { w.fit = hrFitInit(); sfx.tick(); say(tr("mFitRs"), "info"); }, { kind: "ghost", size: "label", disabled: off || fitAtStart(ft) });
      hrReadouts(g, px, 152, 330, rectArea(), [{ name: "ABE", v: both ? triArea("ABE") : null }]);
      hrCaption(g, tr("fitW", { n: fitCount(w) }), px + 4, 480);
      return;
    }
    if (id === "pickGuess" || id === "load" || id === "pickBAD" || id === "pickCmp") {
      var loaded = [];
      if (w.loaded.BAD) loaded.push({ name: "BAD", v: triArea("BAD") });
      if (w.loaded.ABE) loaded.push({ name: "ABE", v: triArea("ABE") });
      if (id === "pickBAD" || id === "pickCmp") { loaded = [{ name: "BAD", v: triArea("BAD") }, { name: "ABE", v: triArea("ABE") }]; w.loaded = { BAD: true, ABE: true }; }
      gw = id === "pickGuess" ? bw - 88 : pk ? bw - 44 - 270 - 30 - 44 : px - 74;
      hrSetGrid(44, 40, gw, bh - 80, RC.cols, RC.rows);
      hrRectScene(g, w, id);
      if (id === "load") {
        bbtn(g, "lib:BAD", "BAD", px, 40, 159, 104, "BAD", function () { w.loaded.BAD = !w.loaded.BAD; sfx.pop(); }, { kind: w.loaded.BAD ? "good" : "ghost", size: "prompt", disabled: off, dim: false });
        bbtn(g, "lib:ABE", "ABE", px + 171, 40, 159, 104, "ABE", function () { w.loaded.ABE = !w.loaded.ABE; sfx.pop(); }, { kind: w.loaded.ABE ? "good" : "ghost", size: "prompt", disabled: off, dim: false });
        hrReadouts(g, px, 152, 330, rectArea(), loaded.length ? loaded : [{ name: "", v: null }]);
      } else if (pk && id !== "pickGuess") hrReadouts(g, bw - 40 - 270, 40, 270, rectArea(), loaded);
      return;
    }
    /* the triangle scenes: draw, slide, pickSame, try */
    gw = pk ? bw - 44 - 270 - 30 - 44 : px - 74;
    hrSetGrid(44, 40, gw, bh - 80, 10, 7);
    hrTriScene(g, w, id);
    ts = triState(w); tris = [{ name: "", v: ts ? ts.tri : null }];
    if (pk) { hrReadouts(g, bw - 40 - 270, 40, 270, ts ? ts.rect : null, tris); return; }
    if (id === "draw") bbtn(g, "reset", "Reset", px, 40, 330, 104, tr("reset"), function () { w.tri = null; w.pts = []; w.bs = null; sfx.tick(); say(tr("sDraw")); }, { kind: "ghost", size: "prompt", disabled: off || (!w.tri && !w.pts.length) });
    if (id === "try") bbtn(g, "imp", "Impossible", px, 40, 330, 104, tr("impW"), function () { if (w.sigs.length < 3) { hrRefuse(tr("mTryMore")); return; } w.imp = true; sfx.tick(); say(tr("mImp"), "info"); }, { kind: w.imp ? "selected" : "primary", size: "prompt", disabled: off });
    hrReadouts(g, px, 152, 330, ts ? ts.rect : null, tris);
    if (id === "draw") hrCaption(g, tr("pts3", { n: w.tri ? 3 : w.pts.length }), px + 4, 480);
    if (id === "slide") hrCaption(g, tr("spots", { n: Math.min(3, w.seen.length) }), px + 4, 480);
    if (id === "try") hrCaption(g, tr("tried", { n: w.sigs.length }), px + 4, 480);
  },
  geo: function () { var w = S.w; return { ox: HR.ox, oy: HR.oy, k: HR.k, cols: HR.cols, rows: HR.rows, tri: w.tri, bs: w.bs, seen: w.seen, sigs: w.sigs, cuts: w.c, cd: w.cd, fit: w.fit, step: stepId() }; },
  pillKeys: {
    sGuess: 0, sLoad: 0, sRead: 0, sCut: 0, sCutG: 0, sFit: 0, sCmp: 0, sDraw: 0, sSlide: 0, sSame: 0, sBig: 0, sTry: 0, sWhy: 0,
    mPt: { n: 2 }, mLine: 0, mDup: 0, mNoBase: 0, mHalf: 0, mReset: 0, mCut: { n: 4 }, mUncut: 0, mNoCut: 0, mMaxCut: 0, mStay: 0, mFar: 0, mKnife: 0, mDrag: 0, mDupCut: 0, mFitOk: 0, mFitBoth: 0, mTurn: 0, mSlide: 0, mOther: 0, mFitRs: 0, rFit: 0, missFit: 0, ansFit: 0, mTryMore: 0, mImp: 0,
    rGuess: 0, missGuess: 0, ansGuess: 0, rLoad: 0, missLoad: 0, ansLoad: 0, rArea: { r: 20, a: 10 }, missArea: 0, ansArea: { a: 10, r: 20 },
    rCutE: { a: 6, b: 4, s: 10, r: 20 }, missCutE: 0, ansCutE: { a: 6, b: 4, s: 10 }, rCmp: 0, missCmp: 0, ansCmp: { a: 10 }, rDraw: 0, missDraw: 0, ansDraw: 0,
    rSlide: 0, missSlide: 0, ansSlide: 0, rSame: 0, missSame: 0, ansSame: { a: 12.5 }, rFig: { a: 48 }, missFig: 0, ansFig: { a: 48 }, rBig: { a: 24, b: 30 }, missBig: 0, ansBig: { a: 24, b: 30 },
    rTry: 0, ansTry: 0, rWhy: 0, missWhy: 0, ansWhy: { n: 2 },
    hG1: 0, hG2: 0, hG3: 0, hL1: 0, hL2: 0, hL3: 0, hA1: 0, hA2: 0, hA3: { r: 20 }, hE1: 0, hE2: 0, hE3: 0, hX1: 0, hX2: 0, hX3: 0, hC1: 0, hC2: 0, hC3: 0, hD1: 0, hD2: 0, hD3: 0,
    hS1: 0, hS2: 0, hS3: 0, hP1: 0, hP2: 0, hP3: 0, hF1: 0, hF2: 0, hFv: { n: 5 }, hFh: { n: 4 }, hB1: 0, hB2: 0, hB3: 0, hT1: 0, hT2: 0, hT3: 0, hW1: 0, hW2: 0, hW3: 0
  }
};
function w0() { return S.w; }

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "half_the_rectangle" });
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
