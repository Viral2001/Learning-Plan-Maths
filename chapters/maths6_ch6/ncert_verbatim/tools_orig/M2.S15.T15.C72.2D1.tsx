// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch6_viral_newtools/class6_ch6_grid_counter.html ("Grid Counter", M2.S15.T15.C72.2D1; the HTML's own id was class6_ch6_grid_counter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S15.T15.C72.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Grid Counter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Grid Counter"></svg>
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
/* Grid Counter · M2.S15.T15.C72.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 6 Perimeter and Area.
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
var TOOL_ID = "M2.S15.T15.C72.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  if (S.guide) { engEl.style.visibility = "hidden"; guideView(g, 64, wy, 1472, bh); return; }   /* the card hides the board, so it never needs the narrow pick layout */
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
// TITLE: Grid Counter
// KEY: grid_counter
// PICS:

/* NCERT Ganita Prakash Grade 6 ch 6 (Perimeter and Area), "Counting Squares": the half-square rule and why squares, not circles, are the unit of area. Slot M2.S15.T15.C72.2D1.
   Learning object: SORTING the squares under a shape. The child guesses the area, then TAPS each square under the figure to fill it (the colour is clipped to the figure, so a half-covered square looks half-filled;
   a whole square fills blue, an edge square fills its inside part and its real piece lifts), then TAPS the tray the lifted piece belongs in (More than half / Exactly half / Less than half; a wrong tray wobbles it
   and says why; dragging it there works too), then PAIRS the pieces (TAP one, then TAP its partner - or drop one on the other): two halves, or a more-than-half piece with a less-than-half piece, snap into 1 whole.
   Show my total adds wholes + pairs (a leftover more-than-half piece counts 1, a leftover half 1/2, a leftover less-than-half piece is skipped - the figures here leave none). A tap never says right or wrong:
   only the total is judged. Last round: the same rectangle packed with circles two ways (42 and 44).
   Every piece is the exact polygon of the figure clipped to its square, so every number shown is computed; colour is clipped to the figure, so a half-covered square looks half-filled. */
Object.assign(STR, {
  title: ["Grid Counter", "ग्रिड गिनती", "ગ્રિડ ગણતરી"],
  blurb: ["Count the squares under a shape. Find its area.", "आकृति के नीचे के वर्ग गिनो। क्षेत्रफल निकालो।", "આકૃતિ નીચેના ચોરસ ગણો. ક્ષેત્રફળ શોધો."],
  finishTitle: ["Area is counted in square units", "क्षेत्रफल वर्ग इकाइयों में गिना जाता है", "ક્ષેત્રફળ ચોરસ એકમમાં ગણાય છે"],
  lWhole: ["Whole", "पूरा", "આખો"], lMore: ["More than half", "आधे से ज़्यादा", "અડધાથી વધુ"], lLess: ["Less than half", "आधे से कम", "અડધાથી ઓછો"], lHalf: ["Exactly half", "ठीक आधा", "બરાબર અડધો"],
  tMore: ["More than|half", "आधे से|ज़्यादा", "અડધાથી|વધુ"], tHalf: ["Exactly|half", "ठीक|आधा", "બરાબર|અડધો"], tLess: ["Less than|half", "आधे से|कम", "અડધાથી|ઓછો"],
  area: ["Area", "क्षेत्रफल", "ક્ષેત્રફળ"], sq: ["square units", "वर्ग इकाई", "ચોરસ એકમ"], oneSq: ["= 1 square unit", "= 1 वर्ग इकाई", "= 1 ચોરસ એકમ"],
  showTotal: ["Show my total", "मेरा कुल दिखाओ", "મારો કુલ બતાવો"], recount: ["Recount", "फिर गिनो", "ફરી ગણો"],
  tGuessF: ["Guess the area of figure {n} in square units.", "आकृति {n} का क्षेत्रफल वर्ग इकाई में अनुमान से बताओ।", "આકૃતિ {n} નું ક્ષેત્રફળ ચોરસ એકમમાં અંદાજે કહો."],
  tGuessC: ["Guess the area of the circle in square units.", "वृत्त का क्षेत्रफल वर्ग इकाई में अनुमान से बताओ।", "વર્તુળનું ક્ષેત્રફળ ચોરસ એકમમાં અંદાજે કહો."],
  tCount: ["Fill figure {n}. Sort the edge pieces. Show my total.", "आकृति {n} भरो। किनारे के टुकड़े छाँटो। मेरा कुल दिखाओ।", "આકૃતિ {n} ભરો. કિનારાના ટુકડા છૂટા પાડો. મારો કુલ બતાવો."],
  tCountC: ["Circle, diameter 3. Fill, sort, pair. Show my total.", "वृत्त, व्यास 3। भरो, छाँटो, जोड़ी बनाओ। मेरा कुल दिखाओ।", "વર્તુળ, વ્યાસ 3. ભરો, છૂટા પાડો, જોડી બનાવો. મારો કુલ બતાવો."],
  pHalf: ["How many square units does an exactly-half square add?", "ठीक आधे वाला वर्ग कितनी वर्ग इकाई जोड़ता है?", "બરાબર અડધો ચોરસ કેટલા ચોરસ એકમ ઉમેરે છે?"],
  pLess: ["Which squares are left out of the total?", "कुल में कौन-से वर्ग छोड़ दिए जाते हैं?", "કુલમાં કયા ચોરસ છોડી દેવાય છે?"],
  tPack: ["Fill the same rectangle with circles in two ways. Count each.", "एक ही आयत को वृत्तों से दो तरीकों से भरो। हर बार गिनो।", "એક જ લંબચોરસને વર્તુળોથી બે રીતે ભરો. દરેક વખતે ગણો."],
  pSame: ["You packed the rectangle with circles twice. Was the count the same?", "आयत को वृत्तों से दो बार भरा। क्या गिनती एक जैसी थी?", "લંબચોરસને વર્તુળોથી બે વાર ભર્યો. શું ગણતરી સરખી હતી?"],
  pGap: ["Which unit fills a floor with no gaps?", "कौन-सी इकाई फर्श को बिना खाली जगह के भरती है?", "કયો એકમ ફ્લોર ખાલી જગ્યા વગર ભરે છે?"],
  oH1: ["1/2 square unit", "1/2 वर्ग इकाई", "1/2 ચોરસ એકમ"], oH2: ["1 square unit", "1 वर्ग इकाई", "1 ચોરસ એકમ"], oH3: ["2 square units", "2 वर्ग इकाई", "2 ચોરસ એકમ"],
  oYes: ["Yes, the same", "हाँ, एक जैसी", "હા, સરખી"], oNo: ["No, different", "नहीं, अलग-अलग", "ના, અલગ"], oSq: ["Squares", "वर्ग", "ચોરસ"], oCir: ["Circles", "वृत्त", "વર્તુળ"],
  bandLo: ["{a} or fewer", "{a} या कम", "{a} કે ઓછા"], bandMid: ["{a} to {b}", "{a} से {b}", "{a} થી {b}"], bandHi: ["{a} or more", "{a} या ज़्यादा", "{a} કે વધુ"],
  bRows: ["Pack in rows", "पंक्तियों में भरो", "હારમાં ભરો"], bStag: ["Pack staggered", "खिसकाकर भरो", "ખસેડીને ભરો"], cRows: ["In rows", "पंक्तियों में", "હારમાં"], cStag: ["Staggered", "खिसकाकर", "ખસેડીને"],
  sGuess: ["Look at the figure. Pick a guess.", "आकृति देखो। अनुमान चुनो।", "આકૃતિ જુઓ. અંદાજ પસંદ કરો."],
  sCount: ["Step 1: tap every square inside the shape.", "चरण 1: आकृति के अंदर हर वर्ग को दबाओ।", "પગલું 1: આકૃતિની અંદરના દરેક ચોરસ પર ટેપ કરો."],
  sPack: ["Press a button to fill the rectangle.", "आयत भरने के लिए बटन दबाओ।", "લંબચોરસ ભરવા બટન દબાવો."],
  sPick: ["Look at your board. Pick an answer.", "अपना बोर्ड देखो। उत्तर चुनो।", "તમારું બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mShown: ["Total shown. Press Check.", "कुल दिखाया। जाँचें दबाओ।", "કુલ બતાવ્યો. તપાસો દબાવો."],
  mLocked: ["The tally is locked. Press Recount.", "गिनती बंद है। फिर गिनो दबाओ।", "ગણતરી બંધ છે. ફરી ગણો દબાવો."],
  /* painting, lifting, sorting, pairing */
  mLift: ["Tap its tray: more than half, half, or less.", "उसकी ट्रे दबाओ: आधे से ज़्यादा, आधा या कम।", "તેની ટ્રે ટેપ કરો: અડધાથી વધુ, અડધો કે ઓછો."],
  mFill: ["Whole squares: {n}. Then tap an edge square.", "पूरे वर्ग: {n}। फिर किनारे का वर्ग दबाओ।", "આખા ચોરસ: {n}. પછી કિનારાનો ચોરસ ટેપ કરો."],
  mSorted: ["Sorted. Left to sort: {n}", "छाँट लिया। बाकी: {n}", "છૂટો પાડ્યો. બાકી: {n}"],
  mAllSorted: ["All sorted. Tap a piece, then its partner.", "सब छाँट लिए। एक टुकड़ा, फिर उसका जोड़ीदार दबाओ।", "બધા છૂટા પાડ્યા. એક ટુકડો, પછી તેનો જોડીદાર ટેપ કરો."],
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Tap every square fully inside the shape.", "आकृति के पूरी तरह अंदर वाले हर वर्ग को दबाओ।", "આકૃતિની પૂરેપૂરી અંદરના દરેક ચોરસ પર ટેપ કરો."],
  g2: ["Tap a square the line cuts. Its piece lifts.", "जिस वर्ग को रेखा काटती है उसे दबाओ। टुकड़ा उठ जाएगा।", "જે ચોરસને રેખા કાપે તેને ટેપ કરો. ટુકડો ઊંચકાશે."],
  g3: ["More than half, half, or less? Tap its tray.", "आधे से ज़्यादा, आधा या कम? उसकी ट्रे दबाओ।", "અડધાથી વધુ, અડધો કે ઓછો? તેની ટ્રે ટેપ કરો."],
  g4: ["Tap two pieces that make 1 whole.", "1 पूरा बनाने वाले दो टुकड़े दबाओ।", "1 આખો બનાવતા બે ટુકડા ટેપ કરો."],
  gp1: ["Press Pack in rows. Count the circles.", "पंक्तियों में भरो दबाओ। वृत्त गिनो।", "હારમાં ભરો દબાવો. વર્તુળ ગણો."],
  gp2: ["Then press Pack staggered. Compare.", "फिर खिसकाकर भरो दबाओ। मिलाओ।", "પછી ખસેડીને ભરો દબાવો. સરખાવો."],
  mPickPartner: ["Now tap its partner.", "अब इसका जोड़ीदार दबाओ।", "હવે તેના જોડીદારને ટેપ કરો."],
  mPair: ["Pair snaps into 1 whole!", "जोड़ी मिलकर 1 पूरा बन गई!", "જોડી મળીને 1 આખો બની ગઈ!"],
  mAllDone: ["Everything is counted. Show my total.", "सब गिन लिया। मेरा कुल दिखाओ।", "બધું ગણાઈ ગયું. મારો કુલ બતાવો."],
  xMH: ["Not more. It is exactly half.", "ज़्यादा नहीं। यह ठीक आधा है।", "વધુ નથી. આ બરાબર અડધો છે."],
  xML: ["Not more. It is under half.", "ज़्यादा नहीं। यह आधे से कम है।", "વધુ નથી. આ અડધાથી ઓછો છે."],
  xHM: ["Not half. It is over half.", "आधा नहीं। यह आधे से ज़्यादा है।", "અડધો નથી. આ અડધાથી વધુ છે."],
  xHL: ["Not half. It is under half.", "आधा नहीं। यह आधे से कम है।", "અડધો નથી. આ અડધાથી ઓછો છે."],
  xLM: ["Not less. It is over half.", "कम नहीं। यह आधे से ज़्यादा है।", "ઓછો નથી. આ અડધાથી વધુ છે."],
  xLH: ["Not less. It is exactly half.", "कम नहीं। यह ठीक आधा है।", "ઓછો નથી. આ બરાબર અડધો છે."],
  mBig: ["Two big pieces are more than 1 whole.", "दो बड़े टुकड़े 1 पूरे से ज़्यादा हैं।", "બે મોટા ટુકડા 1 આખાથી વધુ છે."],
  mSmall: ["Two small pieces are less than 1 whole.", "दो छोटे टुकड़े 1 पूरे से कम हैं।", "બે નાના ટુકડા 1 આખાથી ઓછા છે."],
  mHalfNeed: ["A half pairs with another half.", "आधा टुकड़ा दूसरे आधे से जुड़ता है।", "અડધો ટુકડો બીજા અડધા સાથે જોડાય."],
  rGuess: ["Good guess! Now count to check.", "अच्छा अनुमान! अब गिनकर जाँचो।", "સરસ અંદાજ! હવે ગણીને તપાસો."],
  missGuess: ["Not quite. Look at the figure again.", "ठीक नहीं। आकृति फिर देखो।", "બરાબર નથી. આકૃતિ ફરી જુઓ."],
  ansGuess: ["A good guess is {a} to {b} square units.", "{a} से {b} वर्ग इकाई अच्छा अनुमान है।", "{a} થી {b} ચોરસ એકમ સારો અંદાજ છે."],
  rCount: ["{t} square units. Well counted!", "{t} वर्ग इकाई। बढ़िया गिनती!", "{t} ચોરસ એકમ. સરસ ગણતરી!"],
  rCircle: ["Estimating is meant to be close, not exact.", "अनुमान पास का होता है, ठीक-ठीक नहीं।", "અંદાજ નજીકનો હોય છે, સચોટ નહીં."],
  mFillLeft: ["Some inside squares are not filled.", "अंदर के कुछ वर्ग रंगे नहीं हैं।", "અંદરના કેટલાક ચોરસ રંગ્યા નથી."],
  mSortLeft: ["Some edge pieces are not sorted yet.", "किनारे के कुछ टुकड़े अभी छाँटे नहीं।", "કિનારાના કેટલાક ટુકડા હજી છૂટા પાડ્યા નથી."],
  mPairLeft: ["Some pieces are not paired yet.", "कुछ टुकड़ों की जोड़ी बनी नहीं।", "કેટલાક ટુકડાની જોડી બની નથી."],
  mCirc: ["Total {t}. Fill, sort and pair every square.", "कुल {t}। हर वर्ग रंगो, छाँटो, जोड़ी बनाओ।", "કુલ {t}. દરેક ચોરસ રંગો, છૂટા પાડો, જોડી બનાવો."],
  ansCount: ["The finished board is shown. Area {t}.", "पूरा बोर्ड दिखाया है। क्षेत्रफल {t}।", "પૂરું બોર્ડ બતાવ્યું છે. ક્ષેત્રફળ {t}."],
  mPack: ["{n} circles fit. Try the other way.", "{n} वृत्त आए। दूसरा तरीका आज़माओ।", "{n} વર્તુળ સમાયાં. બીજી રીત અજમાવો."],
  mPackBoth: ["Both packings are done. Press Check.", "दोनों तरीके पूरे हुए। जाँचें दबाओ।", "બંને રીત પૂરી થઈ. તપાસો દબાવો."],
  rPack: ["Both counts are on the board.", "दोनों गिनतियाँ बोर्ड पर हैं।", "બંને ગણતરી બોર્ડ પર છે."],
  ansPack: ["Both packings are shown.", "दोनों तरीके दिखाए हैं।", "બંને રીત બતાવી છે."],
  rHalf: ["Yes! Two halves make one whole square.", "सही! दो आधे मिलकर एक पूरा वर्ग बनते हैं।", "સાચું! બે અડધા મળીને એક આખો ચોરસ બને."],
  rLess: ["Right! Less than half is not counted.", "सही! आधे से कम वाले नहीं गिने जाते।", "સાચું! અડધાથી ઓછા ગણાતા નથી."],
  rSame: ["Right! Circles leave gaps, so counts differ.", "सही! वृत्तों के बीच जगह बचती है।", "સાચું! વર્તુળો વચ્ચે જગ્યા રહે છે."],
  rGap: ["Right! Squares fit with no gaps.", "सही! वर्ग बिना खाली जगह के बैठते हैं।", "સાચું! ચોરસ ખાલી જગ્યા વગર બેસે છે."],
  missPick: ["Think about it again. Look at the board.", "फिर सोचो। बोर्ड को देखो।", "ફરી વિચારો. બોર્ડ જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hGs1: ["Count the whole squares you can see.", "जो पूरे वर्ग दिखें, उन्हें गिनो।", "જે આખા ચોરસ દેખાય તે ગણો."],
  hGs2: ["Edge squares add a little more.", "किनारे वाले वर्ग थोड़ा और जोड़ते हैं।", "કિનારાના ચોરસ થોડું વધુ ઉમેરે છે."],
  hGs3: ["The area is less than the box around it.", "क्षेत्रफल उसके चारों ओर के आयत से कम है।", "ક્ષેત્રફળ તેની આસપાસના લંબચોરસથી ઓછું છે."],
  hC1: ["Tap each square under the shape to fill it.", "आकृति के नीचे हर वर्ग को भरने के लिए दबाओ।", "આકૃતિની નીચેના દરેક ચોરસ ભરવા ટેપ કરો."],
  hC2: ["Tap an edge square. Then tap its tray.", "किनारे के वर्ग पर दबाओ। फिर उसकी ट्रे दबाओ।", "કિનારાના ચોરસ પર ટેપ કરો. પછી તેની ટ્રે ટેપ કરો."],
  hC3: ["Tap two halves, or a big piece and a small one.", "दो आधे दबाओ, या एक बड़ा और एक छोटा टुकड़ा।", "બે અડધા ટેપ કરો, અથવા એક મોટો અને એક નાનો ટુકડો."],
  hHf1: ["Think of two halves put together.", "दो आधों को जोड़कर सोचो।", "બે અડધાને જોડીને વિચારો."],
  hHf2: ["Two half squares make how many squares?", "दो आधे वर्ग मिलकर कितने वर्ग बनते हैं?", "બે અડધા ચોરસ મળીને કેટલા ચોરસ બને?"],
  hHf3: ["Two halves make 1, so each adds 1/2.", "दो आधे मिलकर 1 बनते हैं, हर एक 1/2 है।", "બે અડધા મળીને 1 બને, દરેક 1/2 ઉમેરે છે."],
  hLs1: ["Read the sum on the tally board.", "तालिका पर लिखा जोड़ पढ़ो।", "ગણતરી પાટિયા પરનો સરવાળો વાંચો."],
  hLs2: ["Which count never goes into the sum?", "कौन-सी गिनती जोड़ में कभी नहीं आती?", "કઈ ગણતરી સરવાળામાં આવતી નથી?"],
  hLs3: ["Squares less than half are ignored.", "आधे से कम वाले वर्ग छोड़ दिए जाते हैं।", "અડધાથી ઓછા ચોરસ છોડી દેવાય છે."],
  hPk1: ["Press Pack in rows to fill a rectangle.", "आयत भरने के लिए पंक्तियों में भरो दबाओ।", "લંબચોરસ ભરવા હારમાં ભરો દબાવો."],
  hPk2: ["Now press Pack staggered: the other way.", "अब खिसकाकर भरो दबाओ: दूसरा तरीका।", "હવે ખસેડીને ભરો દબાવો: બીજી રીત."],
  hPk3: ["Read both counts on the cards below.", "नीचे के कार्डों पर दोनों गिनतियाँ पढ़ो।", "નીચેનાં કાર્ડ પર બંને ગણતરી વાંચો."],
  hSm1: ["Look at the two counts on the cards.", "कार्डों पर दोनों गिनतियाँ देखो।", "કાર્ડ પરની બંને ગણતરી જુઓ."],
  hSm2: ["Are the two numbers equal?", "क्या दोनों संख्याएँ बराबर हैं?", "શું બંને સંખ્યા સરખી છે?"],
  hSm3: ["A different packing gave a different number.", "अलग तरीके से भरने पर अलग संख्या मिली।", "જુદી રીતે ભરતાં જુદી સંખ્યા મળી."],
  hGp1: ["Think of tiles on a floor.", "फर्श पर लगी टाइलों के बारे में सोचो।", "ફ્લોર પરની ટાઇલ્સ વિશે વિચારો."],
  hGp2: ["Look at the white gaps between circles.", "वृत्तों के बीच की सफ़ेद जगह देखो।", "વર્તુળો વચ્ચેની સફેદ જગ્યા જુઓ."],
  hGp3: ["Circles leave gaps. Squares do not.", "वृत्त खाली जगह छोड़ते हैं, वर्ग नहीं।", "વર્તુળ ખાલી જગ્યા છોડે છે, ચોરસ નહીં."],
  wf1: ["Whole squares inside: {w}", "अंदर के पूरे वर्ग: {w}", "અંદરના આખા ચોરસ: {w}"],
  wf2: ["Pairs of pieces: {p}. Each makes 1 whole.", "टुकड़ों की जोड़ियाँ: {p}। हर जोड़ी 1 पूरा है।", "ટુકડાની જોડી: {p}. દરેક જોડી 1 આખો છે."],
  wc4: ["Area = {t} square units", "क्षेत्रफल = {t} वर्ग इकाई", "ક્ષેત્રફળ = {t} ચોરસ એકમ"],
  wp1: ["In rows: {a} circles. Staggered: {b} circles.", "पंक्तियों में: {a} वृत्त। खिसकाकर: {b} वृत्त।", "હારમાં: {a} વર્તુળ. ખસેડીને: {b} વર્તુળ."],
  wp2: ["Circles leave gaps, so the counts differ.", "वृत्त खाली जगह छोड़ते हैं, इसलिए गिनतियाँ अलग हैं।", "વર્તુળ ખાલી જગ્યા છોડે છે, તેથી ગણતરી અલગ છે."]
});

/* ---------------------------------------------------------------- geometry: the figures and the exact piece of each square they cover ---- */
var GC_R = 4, GC_C = 6, GC_N = 24;
var GC_F = [   /* figures in grid units (x right, y down) on a 6 x 4 grid; the circle is centre + radius */
  { p: [[1, 3], [4, 3], [4, 2], [3, 2], [2, 1], [1, 2]] },
  { p: [[0, 2], [1, 1], [2, 1], [3, 0], [4, 1], [5, 2], [4, 3], [1, 3]] },
  { p: [[0, 2], [1, 1], [2, 1], [3, 0], [4, 1], [5, 2], [4, 3], [3, 3], [3, 4], [2, 4], [2, 3], [1, 3]] },
  { c: [2.5, 2.25, 1.5] }
];
var GC_CACHE = {}, GL = { cell: 105, gx: 44, gy: 49 };
function gcPoly(f) {
  if (GC_CACHE["p" + f]) return GC_CACHE["p" + f];
  var F = GC_F[f], p = F.p, i;
  if (F.c) { p = []; for (i = 0; i < 360; i++) p.push(polar([F.c[0], F.c[1]], F.c[2], i)); }
  GC_CACHE["p" + f] = p; return p;
}
function gcClip(poly, x0, y0, x1, y1) {   /* the part of the polygon inside the box (Sutherland-Hodgman: the box is convex, so it is exact even for a concave figure) */
  function cut(p, inside, cross) {
    var out = [], i; for (i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length], ia = inside(a), ib = inside(b);
      if (ia && ib) out.push(b); else if (ia) out.push(cross(a, b)); else if (ib) { out.push(cross(a, b)); out.push(b); } }
    return out;
  }
  var p = poly;
  p = cut(p, function (q) { return q[0] >= x0; }, function (a, b) { return [x0, a[1] + (x0 - a[0]) / (b[0] - a[0]) * (b[1] - a[1])]; });
  p = cut(p, function (q) { return q[0] <= x1; }, function (a, b) { return [x1, a[1] + (x1 - a[0]) / (b[0] - a[0]) * (b[1] - a[1])]; });
  p = cut(p, function (q) { return q[1] >= y0; }, function (a, b) { return [a[0] + (y0 - a[1]) / (b[1] - a[1]) * (b[0] - a[0]), y0]; });
  p = cut(p, function (q) { return q[1] <= y1; }, function (a, b) { return [a[0] + (y1 - a[1]) / (b[1] - a[1]) * (b[0] - a[0]), y1]; });
  return p;
}
function gcPolyArea(p) { var s = 0, i; for (i = 0; i < p.length; i++) { var a = p[i], b = p[(i + 1) % p.length]; s += a[0] * b[1] - b[0] * a[1]; } return Math.abs(s) / 2; }
function gcCells(f) {   /* per square: its row/column, the piece q of the figure inside it, and its class (0 none, 1 whole, 2 more than half, 3 less than half, 4 exactly half) from the exact area */
  if (GC_CACHE["c" + f]) return GC_CACHE["c" + f];
  var out = [], p = gcPoly(f), i; for (i = 0; i < GC_N; i++) {
    var rr = Math.floor(i / GC_C), cc = i % GC_C, q = gcClip(p, cc, rr, cc + 1, rr + 1), a = gcPolyArea(q);
    out.push({ r: rr, c: cc, q: q, a: a, cls: a < 1e-6 ? 0 : a > 1 - 1e-6 ? 1 : Math.abs(a - 0.5) < 1e-6 ? 4 : a > 0.5 ? 2 : 3 });
  }
  GC_CACHE["c" + f] = out; return out;
}
function gcTruthMarks(f) { return gcCells(f).map(function (c) { return c.cls; }); }
function gcCounts(m) { var n = [0, 0, 0, 0, 0], i; for (i = 0; i < GC_N; i++) n[m[i] || 0]++; return n; }
function gcAreaOf(n) { return n[1] + n[2] + n[4] / 2; }
function gcTruthT(r) { return gcAreaOf(gcCounts(gcTruthMarks(r.fig))); }
var GC_LBL = { 1: "lWhole", 2: "lMore", 3: "lLess", 4: "lHalf" };
var GC_BANDS = [[0, 2], [3, 5], [6, 8], [9, 99]];
function gcBandIdx(T) { var t = Math.floor(T + 1e-9), i; for (i = 0; i < 4; i++) if (t >= GC_BANDS[i][0] && t <= GC_BANDS[i][1]) return i; return 3; }
function gcBandTxt(i) { var b = GC_BANDS[i]; return i === 0 ? tr("bandLo", { a: b[1] }) : i === 3 ? tr("bandHi", { a: b[0] }) : tr("bandMid", { a: b[0], b: b[1] }); }

/* circles packed in a rectangle 6.2 x 7.2 circle-widths: in rows, and staggered (every other row shifted half a circle) - counted by the geometry */
var GC_PW = 6.2, GC_PH = 7.2;
function gcPacks(kind) {
  if (GC_CACHE[kind]) return GC_CACHE[kind];
  var p = [], i, j, dy = Math.sqrt(3) / 2;
  if (kind === "rows") { for (i = 0; i + 1 <= GC_PH + 1e-9; i++) for (j = 0; j + 1 <= GC_PW + 1e-9; j++) p.push([j + 0.5, i + 0.5, i]); }
  else for (i = 0; 1 + i * dy <= GC_PH + 1e-9; i++) { var off = i % 2 ? 1 : 0.5; for (j = 0; off + j + 0.5 <= GC_PW + 1e-9; j++) p.push([off + j, 0.5 + i * dy, i]); }
  GC_CACHE[kind] = p; return p;
}
function gcEq(kind) {   /* "7 × 6 = 42" or "4 × 6 + 4 × 5 = 44": rows of each length, from the packing itself */
  var p = gcPacks(kind), per = {}, order = [], i;
  for (i = 0; i < p.length; i++) { per[p[i][2]] = (per[p[i][2]] || 0) + 1; }
  var rowsN = {}; Object.keys(per).forEach(function (k) { var c = per[k]; if (!rowsN[c]) { rowsN[c] = 0; order.push(c); } rowsN[c]++; });
  return order.map(function (c) { return rowsN[c] + " × " + c; }).join(" + ") + " = " + p.length;
}
var GC_PACK_MS = 900;
function gcAnim(w) { return (w.pa && now() - w.pa < GC_PACK_MS) || (w.pb && now() - w.pb < GC_PACK_MS); }

var RR = [
  { k: "figure", fig: 0, steps: ["pickG", "count"] },
  { k: "figure", fig: 1, steps: ["count", "pickHalf"] },
  { k: "figure", fig: 2, steps: ["count", "pickLess"] },
  { k: "circle", fig: 3, steps: ["pickG", "count"] },
  { k: "pack", steps: ["pack", "pickSame", "pickGap"] }
];

/* ---------------------------------------------------------------- the child's work: painted squares, sorted pieces, pairs ---- */
/* w.p[i] 1 = square i is painted; w.s[i] = the tray (2 more / 3 less / 4 half) the piece of edge square i was put in; w.o = sorted squares in the order they were put down;
   w.pr = the pairs [i, j] already snapped into a whole; w.lift = the piece floating over its square; transient: w.g (the gesture), w.dp (a tray piece being dragged), w.ret (a piece going home), w.fx (the sparkle). */
function gcN(w, f) {   /* [_, whole squares painted, more, less, half] - only what the child has done */
  var cl = gcTruthMarks(f), n = [0, 0, 0, 0, 0], i;
  for (i = 0; i < GC_N; i++) { if (cl[i] === 1 && w.p[i]) n[1]++; else if (w.s[i]) n[w.s[i]]++; }
  return n;
}
function gcPairedMap(w) { var m = {}; w.pr.forEach(function (q) { m[q[0]] = 1; m[q[1]] = 1; }); return m; }
function gcLoose(w) { var pm = gcPairedMap(w); return w.o.filter(function (i) { return !pm[i]; }); }
function gcLeft(w, f) { var cl = gcTruthMarks(f), n = 0, i; for (i = 0; i < GC_N; i++) if (cl[i] > 1 && !w.s[i]) n++; return n; }
function gcCanPair(w) { var c = { 2: 0, 3: 0, 4: 0 }; gcLoose(w).forEach(function (i) { c[w.s[i]]++; }); return (c[2] > 0 && c[3] > 0) || c[4] >= 2; }
function gcWholes(w, f) { return gcN(w, f)[1] + w.pr.length; }
function gcPairWhy(a, b) { return (a === 4 && b === 4) || (a === 2 && b === 3) || (a === 3 && b === 2) ? 0 : (a === 4 || b === 4) ? "mHalfNeed" : a === 2 ? "mBig" : "mSmall"; }
var GC_X = { "2,4": "xMH", "2,3": "xML", "4,2": "xHM", "4,3": "xHL", "3,2": "xLM", "3,4": "xLH" };   /* "tray tried, what it really is" -> the reason */

var GCG = { L: null, bw: 1472, bh: 572, trays: [], tiles: {} };   /* the layout of the last draw, for the pointer */
function gcCellAt(x, y) {
  var L = GCG.L; if (!L) return -1;
  var c = Math.floor((x - L.gx) / L.cell), r = Math.floor((y - L.gy) / L.cell);
  return c < 0 || c >= GC_C || r < 0 || r >= GC_R ? -1 : r * GC_C + c;
}
function gcTrayAt(x, y) { var i; for (i = 0; i < GCG.trays.length; i++) { var t = GCG.trays[i]; if (x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) return t; } return null; }
function gcTileAt(x, y, skip) {
  var k; for (k in GCG.tiles) { var t = GCG.tiles[k]; if (+k !== skip && Math.abs(x - t.x) <= t.pitch / 2 + 4 && Math.abs(y - t.y) <= t.th / 2) return +k; }
  return -1;
}
function gcCentre(f, i) { var c = gcCells(f)[i], L = GCG.L; return [L.gx + (c.c + 0.5) * L.cell, L.gy + (c.r + 0.5) * L.cell]; }
function gcShow() {
  var w = S.w, f = roundOf().fig;
  if (w.shown) { w.shown = false; w.last = null; sfx.tick(); say(gcSay(), "info"); return; }   /* Recount */
  var n = gcN(w, f); w.last = { n: n, t: gcAreaOf(n) }; w.shown = true; w.lift = null; sfx.tick(); say(tr("mShown"), "info");
}
function gcSay() { var id = stepId(); return id === "count" ? tr("sCount") : id === "pack" ? tr("sPack") : isPick(id) ? (id === "pickG" ? tr("sGuess") : tr("sPick")) : tr("sCount"); }
function gcPackGo(which) {
  var w = S.w; if (gcAnim(w) || w[which]) return;
  w[which] = now(); tween(GC_PACK_MS + 40); sfx.pop();
  var both = w.pa && w.pb;
  say(both ? tr("mPackBoth") : tr("mPack", { n: gcPacks(which === "pa" ? "rows" : "stag").length }), "info");
}
function gcSetTruth(r, w) {   /* the finished board: every square painted, every piece in its tray and paired off */
  var cl = gcTruthMarks(r.fig), i, loose = { 2: [], 3: [], 4: [] };
  w.p = cl.map(function (k) { return k ? 1 : 0; }); w.s = cl.map(function (k) { return k > 1 ? k : 0; }); w.o = []; w.pr = [];
  for (i = 0; i < GC_N; i++) if (cl[i] > 1) { w.o.push(i); loose[cl[i]].push(i); }
  while (loose[4].length >= 2) w.pr.push([loose[4].shift(), loose[4].shift()]);
  while (loose[2].length && loose[3].length) w.pr.push([loose[2].shift(), loose[3].shift()]);
  w.lift = null; w.g = null; w.dp = null; w.ret = null; w.fx = null; w.sel = -1;
  var n = gcN(w, r.fig); w.last = { n: n, t: gcAreaOf(n) }; w.shown = true;
}
function gcDropLift(w, f, x, y, moved) {   /* the floating piece was let go */
  var i = w.lift.i, cl = gcTruthMarks(f), home = gcCentre(f, i), from = [w.lift.px, w.lift.py];
  if (!moved) { w.lift = null; sfx.tick(); say(gcSay(), "info"); return; }   /* a tap on the floating piece puts it back */
  var t = gcTrayAt(x, y);
  w.lift.px = home[0]; w.lift.py = home[1];
  if (!t) { w.ret = { i: i, kind: "lift", t0: now(), fx: from[0], fy: from[1], wob: false }; tween(380); return; }
  if (t.k === cl[i]) {
    w.s[i] = t.k; w.p[i] = 1; w.o.push(i); w.lift = null; w.sel = -1; sfx.pop();
    var left = gcLeft(w, f); say(left ? tr("mSorted", { n: left }) : gcCanPair(w) ? tr("mAllSorted") : tr("mAllDone"), "info"); return;
  }
  w.ret = { i: i, kind: "lift", t0: now(), fx: from[0], fy: from[1], wob: true }; tween(760);
  softMiss(tr(GC_X[t.k + "," + cl[i]]));   /* a refused drop is not a wrong answer: it does not cost a try */
}
function gcTapPc(w, f, i) {   /* a tap on a sorted piece: pick it up for pairing; a tap on a second piece pairs them (a wrong partner says why and keeps the first picked) */
  var s = w.sel;
  if (s === i) { w.sel = -1; sfx.tick(); say(gcSay(), "info"); return; }
  if (s < 0 || !GCG.tiles[s]) { w.sel = i; sfx.tick(); say(tr("mPickPartner"), "info"); return; }
  var why = gcPairWhy(w.s[s], w.s[i]);
  if (why) { softMiss(tr(why)); return; }
  var tj = GCG.tiles[i]; w.pr.push([s, i]); w.sel = -1; w.fx = { t0: now(), x: tj.x, y: tj.y }; w.pop = now(); sfx.ok(); tween(960);
  say(gcLeft(w, f) || gcCanPair(w) ? tr("mPair") : tr("mAllDone"), "good");
}
function gcDropPc(w, f, x, y, g) {   /* a sorted piece was let go: onto another piece, they pair */
  var i = g.i, j = gcTileAt(x, y, i), from = [w.dp.px, w.dp.py];
  if (j < 0) { w.ret = { i: i, kind: "pc", t0: now(), fx: from[0], fy: from[1], wob: false }; tween(380); return; }
  var why = gcPairWhy(w.s[i], w.s[j]);
  if (why) { w.ret = { i: i, kind: "pc", t0: now(), fx: from[0], fy: from[1], wob: true }; tween(760); softMiss(tr(why)); return; }
  var tj = GCG.tiles[j]; w.pr.push([i, j]); w.sel = -1; w.fx = { t0: now(), x: tj.x, y: tj.y }; w.pop = now(); sfx.ok(); tween(960);
  say(gcLeft(w, f) || gcCanPair(w) ? tr("mPair") : tr("mAllDone"), "good");
}

/* ---------------------------------------------------------------- drawing ---- */
var GCOL = { 1: C.accent, 2: C.good, 3: C.coral, 4: C.purple }, GPAL = { 1: "#CFE0F2", 2: "#CDEBD3", 3: "#FADDD7", 4: "#DAD8FB" };
function gcIcon(g, k, x, y, s) {   /* a little square with the part of it that the mark stands for filled in */
  var f = k === 1 ? [0, 0, 1, 1] : k === 2 ? [0, 0.25, 1, 0.75] : k === 3 ? [0, 0.75, 1, 0.25] : [0, 0, 0.5, 1];
  el("rect", { x: x, y: y, width: s, height: s, rx: 4, fill: "#fff", stroke: GCOL[k], "stroke-width": 3 }, g);
  el("rect", { x: x + f[0] * s, y: y + f[1] * s, width: f[2] * s, height: f[3] * s, fill: GCOL[k] }, g);
}
function gcLay(bw, bh, mode) {
  var cell = Math.min(116, Math.floor((bh - 96) / 4));
  if (mode === "tally" && bw < 1472) cell = Math.min(cell, Math.floor((bw - 44 - 24 - 380 - 44) / 6));
  if (mode === "bare") cell = Math.min(cell, Math.floor((bw - 44 - 30 - 260 - 44) / 6));
  return { cell: cell, gx: 44, gy: Math.round((bh - cell * 4) / 2), gw: cell * 6, gh: cell * 4 };
}
function gcPx(q, L) { return pathOf(q.map(function (p) { return [L.gx + p[0] * L.cell, L.gy + p[1] * L.cell]; })); }
function gcGrid(g, L, f, w, live) {
  var i, F = GC_F[f], cells = gcCells(f);
  for (i = 0; i < GC_N; i++) {
    var c = cells[i], x = L.gx + c.c * L.cell, y = L.gy + c.r * L.cell, k = !c.cls ? 0 : w.s[i] ? w.s[i] : w.p[i] ? 1 : 0, up = w.lift && w.lift.i === i;
    el("rect", { x: x, y: y, width: L.cell, height: L.cell, fill: "#fff", stroke: "#B8C4D4", "stroke-width": 2.5 }, g);
    if (k && !up) { var fs = i === w.fi && !w.s[i] ? anim(w.fa, 380) : null; el("path", { d: gcPx(c.q, L), fill: GPAL[k], stroke: w.s[i] ? GCOL[k] : "none", "stroke-width": 3, "stroke-linejoin": "round", "pointer-events": "none", class: fs ? "np-lay" : null, style: fs }, g); }   /* the colour is clipped to the figure; the square just tapped pops in */
    if (up) el("path", { d: gcPx(c.q, L), fill: "none", stroke: C.purple, "stroke-width": 3, "stroke-dasharray": "9 8", "pointer-events": "none" }, g);   /* the empty place the piece was lifted from */
    else if (live && c.cls > 1 && w.p[i] && !w.s[i]) el("rect", { x: x + 6, y: y + 6, width: L.cell - 12, height: L.cell - 12, rx: 6, fill: "none", stroke: C.purple, "stroke-width": 3.5, "stroke-dasharray": "9 8", "pointer-events": "none" }, g);   /* an edge square still to sort */
  }
  el("rect", { x: L.gx, y: L.gy, width: L.gw, height: L.gh, fill: "none", stroke: "#8E9BAE", "stroke-width": 3, "pointer-events": "none" }, g);
  /* the figure: a thin dark outline, drawn after the squares so it lies on top but takes no touches */
  if (F.c) {
    el("circle", { cx: L.gx + F.c[0] * L.cell, cy: L.gy + F.c[1] * L.cell, r: F.c[2] * L.cell, fill: "none", stroke: C.ink, "stroke-width": 5, "pointer-events": "none" }, g);
    gline(g, [L.gx + (F.c[0] - F.c[2]) * L.cell, L.gy + F.c[1] * L.cell], [L.gx + (F.c[0] + F.c[2]) * L.cell, L.gy + F.c[1] * L.cell], C.purple, 4, "3 12").setAttribute("pointer-events", "none");
  } else el("path", { d: pathOf(F.p.map(function (p) { return [L.gx + p[0] * L.cell, L.gy + p[1] * L.cell]; })), fill: "none", stroke: C.ink, "stroke-width": 5, "stroke-linejoin": "round", "pointer-events": "none" }, g);
}
function gcTally(g, x, y, tw, h, w, f) {
  el("rect", { x: x, y: y, width: tw, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var cn = gcN(w, f), rh = 40;
  [1, 2, 3, 4].forEach(function (k, i) {
    var ry = y + 10 + i * rh;
    gcIcon(g, k, x + 20, ry + (rh - 30) / 2, 30);
    txt(g, tr(GC_LBL[k]), x + 66, ry + rh / 2 + 11, { size: "micro", weight: REG, fill: C.ink, maxw: tw - 66 - 62, sizes: ["micro"] });
    txt(g, String(cn[k]), x + tw - 22, ry + rh / 2 + 11, { size: "label", anchor: "end", fill: GCOL[k] });
  });
  var b = y + 10 + 4 * rh;
  el("line", { x1: x + 16, x2: x + tw - 16, y1: b + 4, y2: b + 4, stroke: C.hair, "stroke-width": 3 }, g);
  var L = w.last;
  if (L) txt(g, L.n[1] + " + " + L.n[2] + " + " + L.n[4] + " ÷ 2", x + 22, b + 38, { size: "micro", weight: REG, fill: C.inkSoft, maxw: tw - 44, sizes: ["micro"] });
  txt(g, tr("area") + " = " + (L ? fmt(L.t, 1) : "?"), x + 22, b + 80, { size: "label", fill: L ? C.accentDark : C.inkSoft, maxw: tw - 44, sizes: ["label", "micro"] });
  if (L) txt(g, tr("sq"), x + 22, b + 118, { size: "micro", weight: REG, fill: C.inkSoft, maxw: tw - 44, sizes: ["micro"] });
}
function gcTile(g, cx, cy, s, c, k) {   /* an edge piece in its real shape, inside its square; k = the tray colour (0 = not sorted yet) */
  var x = cx - s / 2, y = cy - s / 2, P = c.q.map(function (p) { return [x + (p[0] - c.c) * s, y + (p[1] - c.r) * s]; });
  el("rect", { x: x, y: y, width: s, height: s, rx: 6, fill: "#fff", stroke: k ? GCOL[k] : "#8E9BAE", "stroke-width": 3 }, g);
  el("path", { d: pathOf(P), fill: GPAL[k || 1], stroke: k ? GCOL[k] : C.ink, "stroke-width": 3, "stroke-linejoin": "round" }, g);
}
function gcRight(bw, bh, L) {   /* the right column: three trays, then the whole count + Show my total */
  var x0 = L.gx + L.gw + 26, W = bw - 44 - x0, top = 44, H = bh - 88, bot = 104, gap = 10, zone = H - bot - 14, th = Math.floor((zone - 2 * gap) / 3);
  return { x0: x0, W: W, by: top + H - bot, th: th, trays: [2, 4, 3].map(function (k, q) { return { k: k, x: x0, y: top + q * (th + gap), w: W, h: th }; }) };
}
function gcTileLayout(R_, w) {   /* where every loose piece sits in its tray (also read by the pointer) */
  GCG.tiles = {}; var loose = gcLoose(w);
  R_.trays.forEach(function (t) {
    var mine = loose.filter(function (i) { return w.s[i] === t.k; }), z0 = t.x + 248, z1 = t.x + t.w - 14, pitch = Math.min(84, (z1 - z0) / Math.max(mine.length, 1)), ts = Math.min(t.h - 24, pitch - 8, 76);
    mine.forEach(function (i, q) { GCG.tiles[i] = { x: z0 + pitch * (q + 0.5), y: t.y + t.h / 2, ts: ts, pitch: pitch, th: t.h, k: t.k }; });
  });
}
function gcTrays(g, R_, w, f, hot, over) {
  var cells = gcCells(f);
  R_.trays.forEach(function (t) {
    var col = GCOL[t.k], on = hot === t.k, ls = tr(t.k === 2 ? "tMore" : t.k === 4 ? "tHalf" : "tLess").split("|");
    var armed = !!w.lift && !on;   /* a piece is lifted: every tray is a button waiting for a tap */
    el("rect", { x: t.x, y: t.y, width: t.w, height: t.h, rx: 22, fill: on ? GPAL[t.k] : "#fff", stroke: col, "stroke-width": on ? 6 : armed ? 5 : 3, "stroke-dasharray": armed ? "14 9" : null }, g);
    gcIcon(g, t.k, t.x + 14, t.y + (t.h - 48) / 2, 48);   /* how much of the square the pieces in this tray fill */
    ls.forEach(function (s, q) { txt(g, s, t.x + 76, t.y + t.h / 2 + 11 + (q - (ls.length - 1) / 2) * 38, { size: "micro", fill: col, maxw: 162, sizes: ["micro"] }); });
  });
  var k; for (k in GCG.tiles) {
    var tl = GCG.tiles[k], ret = w.ret && w.ret.kind === "pc" && w.ret.i === +k, dp = w.dp && w.dp.i === +k;
    if (ret || dp) continue;   /* drawn on top, by gcFloaters */
    gcTile(g, tl.x, tl.y, tl.ts, cells[+k], tl.k);
    if (over === +k || w.sel === +k) el("rect", { x: tl.x - tl.ts / 2 - 7, y: tl.y - tl.ts / 2 - 7, width: tl.ts + 14, height: tl.ts + 14, rx: 10, fill: "none", stroke: C.purple, "stroke-width": 5 }, g);
    else if (w.sel >= 0 && w.sel !== +k && !gcPairWhy(w.s[w.sel], w.s[+k])) el("rect", { x: tl.x - tl.ts / 2 - 6, y: tl.y - tl.ts / 2 - 6, width: tl.ts + 12, height: tl.ts + 12, rx: 10, fill: "none", stroke: C.good, "stroke-width": 4, "stroke-dasharray": "9 7" }, g);   /* a piece it can pair with */
  }
}
function gcBottom(g, R_, w, f) {
  var n = gcN(w, f), y = R_.by, cw = 300, x = R_.x0, pp = anim(w.pop, 350);
  el("rect", { x: x, y: y, width: cw, height: 104, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var gg = grp(g, pp ? { class: "np-lay", style: pp } : {});
  txt(gg, tr("lWhole") + ": " + gcWholes(w, f), x + 22, y + 44, { size: "label", fill: GCOL[1], maxw: cw - 44, sizes: ["label", "micro"] });
  txt(g, tr("area") + " = " + (w.last ? fmt(w.last.t, 1) : "?"), x + 22, y + 86, { size: "micro", fill: w.last ? C.accentDark : C.inkSoft, maxw: cw - 44, sizes: ["micro"] });
  bbtn(g, "total", "Show my total", x + cw + 14, y, R_.W - cw - 14, 104, w.shown ? tr("recount") : tr("showTotal"), gcShow, { kind: w.shown ? "ghost" : "primary", size: "prompt", disabled: S.closed || (!w.shown && n[1] + n[2] + n[3] + n[4] === 0) });
}
function gcBack(w) {   /* a piece going home: [x, y] now, or null when it has arrived */
  var q = w.ret; if (!q) return null;
  var e = now() - q.t0, T0 = 340, T1 = q.wob ? 720 : T0; if (e >= T1) { w.ret = null; return null; }
  var home = q.kind === "lift" ? gcCentre(roundOf().fig, q.i) : [GCG.tiles[q.i] ? GCG.tiles[q.i].x : q.fx, GCG.tiles[q.i] ? GCG.tiles[q.i].y : q.fy], p = ease(Math.min(1, e / T0));
  return [q.fx + (home[0] - q.fx) * p + (q.wob ? Math.sin(e / 38) * 13 * (1 - e / T1) : 0), q.fy + (home[1] - q.fy) * p];
}
function gcLifted(g, L, c, x, y, pop, wob) {   /* the piece floating above its square, in its real shape, with the square's middle lines */
  var s = L.cell * (1 + 0.25 * pop), x0 = x - s / 2, y0 = y - s / 2, gg = grp(g, { "pointer-events": "none" }), P = c.q.map(function (p) { return [x0 + (p[0] - c.c) * s, y0 + (p[1] - c.r) * s]; });
  el("rect", { x: x0, y: y0, width: s, height: s, rx: 8, fill: "#fff", stroke: wob ? C.coralDark : C.purple, "stroke-width": 4, filter: "url(#fPanel)" }, gg);
  el("path", { d: pathOf(P), fill: GPAL[1], stroke: "none" }, gg);
  gline(gg, [x0 + s / 2, y0], [x0 + s / 2, y0 + s], C.inkSoft, 2.5, "10 8"); gline(gg, [x0, y0 + s / 2], [x0 + s, y0 + s / 2], C.inkSoft, 2.5, "10 8");
  el("path", { d: pathOf(P), fill: "none", stroke: C.ink, "stroke-width": 4, "stroke-linejoin": "round" }, gg);
  return s;
}
function gcFloaters(g, L, w, f, bk) {   /* everything that is in the air: the lifted piece, a dragged / returning tray piece, the sparkle of a new whole */
  var cells = gcCells(f), k;
  if (w.dp || (w.ret && w.ret.kind === "pc")) {
    var i = w.dp ? w.dp.i : w.ret.i, t = GCG.tiles[i], pos = w.dp ? [w.dp.px, w.dp.py] : bk;
    if (t && pos) { var gt = grp(g, { "pointer-events": "none", filter: "url(#fCard)" }); gcTile(gt, pos[0], pos[1], t.ts * 1.2, cells[i], t.k); }
  }
  if (w.lift) {
    var pop = clampN((now() - (w.lift.t0 || 0)) / 200, 0, 1), lp = w.g && w.g.k === "lift" ? [w.lift.px, w.lift.py] : bk && w.ret.kind === "lift" ? bk : [w.lift.px, w.lift.py];
    gcLifted(g, L, cells[w.lift.i], lp[0], lp[1], ease(pop), !!(w.ret && w.ret.kind === "lift" && w.ret.wob));
  }
  if (w.fx && now() - w.fx.t0 < 960) {
    var e = anim(w.fx.t0, 900), fg = grp(g, { "pointer-events": "none" }), x = w.fx.x, y = w.fx.y;
    el("rect", { x: x - 38, y: y - 38, width: 76, height: 76, rx: 8, fill: GPAL[1], stroke: GCOL[1], "stroke-width": 4, class: "np-pop", style: e }, fg);
    txt(fg, "+1", x, y + 11, { size: "label", anchor: "middle", fill: GCOL[1] });
    el("circle", { cx: x, cy: y, r: 40, fill: "none", stroke: C.good, "stroke-width": 4, class: "np-ring", style: e }, fg);
    var sc = [C.star, C.good, C.accentLight, C.coral];
    for (k = 0; k < 8; k++) { var qa = k * Math.PI / 4; el("circle", { cx: x, cy: y, r: 6, fill: sc[k % 4], class: "np-spark", style: e + ";--dx:" + Math.round(Math.cos(qa) * 70) + "px;--dy:" + Math.round(Math.sin(qa) * 70) + "px" }, fg); }
  }
}
function gcHandle(g, name, cx, cy, hw, hh) { var h = grp(g, { "data-drag": name }); el("rect", { x: cx - hw / 2, y: cy - hh / 2, width: hw, height: hh, fill: "transparent" }, h); }
function gcPackDraw(g, bw, bh, w, act) {
  var d = Math.floor((bh - 40 - 12 - 56 - 36) / GC_PH), rw = GC_PW * d, rh = GC_PH * d, colW = 372, gap = 36, pairW = colW * 2 + gap;
  var x0 = act ? 44 : Math.round((bw - pairW) / 2), y0 = Math.round((bh - (rh + 12 + 56)) / 2);
  [["rows", w.pa, "cRows", "#CFE0F2", C.accent], ["stag", w.pb, "cStag", "#DAD8FB", C.purple]].forEach(function (p, q) {
    var cx = x0 + q * (colW + gap), rx = cx + (colW - rw) / 2, list = gcPacks(p[0]), prog = p[1] ? clampN((now() - p[1]) / GC_PACK_MS, 0, 1) : 0, n = Math.ceil(list.length * ease(prog)), i;
    el("rect", { x: rx, y: y0, width: rw, height: rh, rx: 6, fill: "#fff", stroke: C.ink, "stroke-width": 4 }, g);
    for (i = 0; i < n; i++) el("circle", { cx: rx + list[i][0] * d, cy: y0 + list[i][1] * d, r: d / 2 - 1.5, fill: p[3], stroke: p[4], "stroke-width": 3 }, g);
    var done = p[1] && prog >= 1;
    pill2(g, cx, y0 + rh + 12, colW, 56, done ? gcEq(p[0]) : tr(p[2]), { size: "micro", fill: done ? C.goodPale : "#fff", stroke: done ? C.good : C.hair, ink: done ? C.goodDark : C.inkSoft });
  });
  if (!act) return;
  var px = 44 + pairW + 36, pw = bw - 44 - px, py = Math.round((bh - 340) / 2), busy = !!gcAnim(w), off = S.closed;
  bbtn(g, "rows", "Pack in rows", px, py, pw, 104, tr("bRows"), function () { gcPackGo("pa"); }, { kind: "primary", size: "prompt", disabled: off || busy || !!w.pa });
  bbtn(g, "stag", "Pack staggered", px, py + 118, pw, 104, tr("bStag"), function () { gcPackGo("pb"); }, { kind: "primary", size: "prompt", disabled: off || busy || !!w.pb });
  bbtn(g, "clear", "Reset", px, py + 236, pw, 104, tr("reset"), function () { w.pa = 0; w.pb = 0; sfx.tick(); say(tr("sPack"), "info"); }, { kind: "ghost", size: "prompt", disabled: off || busy || (!w.pa && !w.pb) });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var z = [], i; for (i = 0; i < GC_N; i++) z.push(0);
    var w = { p: z.slice(), s: z.slice(), o: [], pr: [], lift: null, g: null, dp: null, ret: null, fx: null, pop: 0, hx: 0, hy: 0, shown: false, last: null, pa: 0, pb: 0, fa: 0, fi: -1, sel: -1 };
    return w;
  },
  task: function (r, id) {
    if (id === "pickG") return r.k === "circle" ? tr("tGuessC") : tr("tGuessF", { n: r.fig + 1 });
    if (id === "count") return r.k === "circle" ? tr("tCountC") : tr("tCount", { n: r.fig + 1 });
    if (id === "pack") return tr("tPack");
    return tr({ pickHalf: "pHalf", pickLess: "pLess", pickSame: "pSame", pickGap: "pGap" }[id]);
  },
  say: function (r, id) { return id === "pickG" ? tr("sGuess") : id === "count" ? tr("sCount") : id === "pack" ? tr("sPack") : tr("sPick"); },
  ready: function (r, id, w) { return id === "count" ? !!w.shown : id === "pack" ? !!(w.pa && w.pb && !gcAnim(w)) : true; },
  judge: function (r, id, w) {
    if (id !== "count") return null;
    var n = gcN(w, r.fig), t = gcAreaOf(n), T = gcTruthT(r), tn = gcCounts(gcTruthMarks(r.fig)), left = gcLeft(w, r.fig);
    if (r.k === "circle") { if (t >= T - 1 - 1e-9 && t <= T + 1 + 1e-9) return null; }
    else if (n[1] === tn[1] && !left && !gcCanPair(w)) return null;
    w.shown = false;   /* unlock so the child can go on working; the pieces stay where they are */
    return { k: n[1] < tn[1] ? "fill" : left ? "sort" : r.k === "circle" ? "circ" : "pair", t: t };
  },
  reveal: function (r, id, w) { if (id === "count") gcSetTruth(r, w); if (id === "pack") { w.pa = 1; w.pb = 1; } },
  pick: function (r, id) {
    if (id === "pickG") { var T = gcTruthT(r), bi = gcBandIdx(T); return { opts: [0, 1, 2, 3].map(gcBandTxt), ans: gcBandTxt(bi) }; }
    if (id === "pickHalf") return { opts: [tr("oH2"), tr("oH1"), tr("oH3")], ans: tr("oH1") };
    if (id === "pickLess") return { opts: [tr("lMore"), tr("lLess"), tr("lHalf")], ans: tr("lLess") };
    if (id === "pickSame") return { opts: [tr("oYes"), tr("oNo")], ans: tr("oNo") };
    return { opts: [tr("oSq"), tr("oCir")], ans: tr("oSq") };
  },
  truth: function (r) { return r.k === "pack" ? gcPacks("rows").length + " / " + gcPacks("stag").length : fmt(gcTruthT(r), 1) + " " + tr("sq"); },
  msg: function (r, id, kind, j) {
    if (id === "pickG") { var bi = gcBandIdx(gcTruthT(r)); return kind === "right" ? tr("rGuess") : kind === "ans" ? tr("ansGuess", { a: GC_BANDS[bi][0], b: GC_BANDS[bi][1] }) : tr("missGuess"); }
    if (id === "count") {
      var T = fmt(gcTruthT(r), 1);
      if (kind === "right") return r.k === "circle" ? tr("rCircle") : tr("rCount", { t: T });
      if (kind === "ans") return tr("ansCount", { t: T });
      if (j.k === "circ") return tr("mCirc", { t: fmt(j.t, 1) });
      return tr({ fill: "mFillLeft", sort: "mSortLeft", pair: "mPairLeft" }[j.k]);
    }
    if (id === "pack") return kind === "ans" ? tr("ansPack") : tr("rPack");
    if (kind === "right") return tr({ pickHalf: "rHalf", pickLess: "rLess", pickSame: "rSame", pickGap: "rGap" }[id]);
    return kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "pickG") return [tr("hGs1"), tr("hGs2"), tr("hGs3")];
    if (id === "count") return [tr("hC1"), tr("hC2"), tr("hC3")];
    if (id === "pack") return [tr("hPk1"), tr("hPk2"), tr("hPk3")];
    var k = { pickHalf: "hHf", pickLess: "hLs", pickSame: "hSm", pickGap: "hGp" }[id]; return [tr(k + "1"), tr(k + "2"), tr(k + "3")];
  },
  working: function (r) {
    if (r.k === "pack") return [tr("wp1", { a: gcPacks("rows").length, b: gcPacks("stag").length }), tr("wp2")];
    var n = gcCounts(gcTruthMarks(r.fig)), T = gcAreaOf(n);
    return [tr("wf1", { w: n[1] }), tr("wf2", { p: fmt(T - n[1], 1) }), tr("wc4", { t: fmt(T, 1) })];
  },
  snap: function (r, w, id) {
    if (r.k === "pack") return { packedRows: !!w.pa, packedStaggered: !!w.pb };
    var n = gcN(w, r.fig);   /* only what the child has done: never the truth before Check */
    return { figure: r.fig + 1, tally: { whole: n[1], moreThanHalf: n[2], lessThanHalf: n[3], exactlyHalf: n[4] }, wholeSquares: gcWholes(w, r.fig), pairsMade: w.pr.length, totalShown: !!w.shown, areaSquareUnits: w.shown && w.last ? w.last.t : null };
  },
  solve: function (r, id, w) { if (id === "count" || id === "pack") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id !== "count") return;
    gcSetTruth(r, w);
    var cl = gcTruthMarks(r.fig), i;
    if (r.k === "circle") { for (i = 0; i < GC_N; i++) { w.p[i] = 0; w.s[i] = 0; } w.o = []; w.pr = []; w.p[8] = 1; } else { i = cl.indexOf(1); w.p[i] = 0; }
    var n = gcN(w, r.fig); w.last = { n: n, t: gcAreaOf(n) }; w.shown = true;
  },
  /* the card opens when the COUNT opens: at the top of a round that counts first, or (a round that guesses first) from onStep when the guess is done - never over the guess screen */
  guideKey: function (r) { if (r.k === "pack") return "pack"; if (r.steps[0] !== "count") { R.guideSeen.skip = 1; return "skip"; } return "fig"; },
  onStep: function (r, id) { if (id === "count" && !R.guideSeen.fig) { R.guideSeen.fig = 1; S.guide = "fig"; R.lastAct = now(); } },
  guide: function (r) {
    return r.k === "pack" ? [{ pic: "rows", t: tr("gp1") }, { pic: "stag", t: tr("gp2") }]
      : [{ pic: "whole", t: tr("g1") }, { pic: "edge", t: tr("g2") }, { pic: "tray", t: tr("g3") }, { pic: "pair", t: tr("g4") }];
  },
  guideArt: function (g, pic, cx, cy) {   /* one small picture per step, drawn from the same colours and icons as the board */
    var i, j, s;
    if (pic === "whole") {   /* a 3 x 2 grid, the shape covering two columns, those squares filled */
      s = 38; var x0 = cx - 1.5 * s, y0 = cy - s;
      for (i = 0; i < 3; i++) for (j = 0; j < 2; j++) el("rect", { x: x0 + i * s, y: y0 + j * s, width: s, height: s, fill: i < 2 ? GPAL[1] : "#fff", stroke: "#B8C4D4", "stroke-width": 2.5 }, g);
      el("rect", { x: x0, y: y0, width: 2 * s, height: 2 * s, fill: "none", stroke: C.ink, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    } else if (pic === "edge") {   /* the lifted piece: a square the line cuts, its inside part filled */
      s = 84; var x1 = cx - s / 2, y1 = cy - 50, P = [[x1, y1], [x1, y1 + s], [x1 + s, y1 + s]];
      el("rect", { x: x1, y: y1, width: s, height: s, rx: 6, fill: "#fff", stroke: C.purple, "stroke-width": 4 }, g);
      el("path", { d: pathOf(P), fill: GPAL[1], stroke: "none" }, g);
      gline(g, [x1 + s / 2, y1], [x1 + s / 2, y1 + s], C.inkSoft, 2.5, "8 6"); gline(g, [x1, y1 + s / 2], [x1 + s, y1 + s / 2], C.inkSoft, 2.5, "8 6");
      gline(g, [x1, y1], [x1 + s, y1 + s], C.ink, 4);
    } else if (pic === "tray") {   /* more than half, exactly half, less than half */
      [2, 4, 3].forEach(function (k, q) { gcIcon(g, k, cx - 96 + q * 68, cy - 36, 56); });
    } else if (pic === "pair") {   /* more + less = 1 whole */
      gcIcon(g, 2, cx - 104, cy - 34, 44); txt(g, "+", cx - 46, cy + 4, { size: "prompt", anchor: "middle", fill: C.ink });
      gcIcon(g, 3, cx - 28, cy - 34, 44); txt(g, "=", cx + 38, cy + 4, { size: "prompt", anchor: "middle", fill: C.ink });
      el("rect", { x: cx + 58, y: cy - 34, width: 44, height: 44, rx: 4, fill: GPAL[1], stroke: GCOL[1], "stroke-width": 3 }, g);
    } else {   /* rows | stag: circles packed in a small rectangle */
      var st = pic === "stag", rw = 150, rh = 96, rx0 = cx - rw / 2, ry0 = cy - 44, d = 30;
      el("rect", { x: rx0, y: ry0, width: rw, height: rh, rx: 6, fill: "#fff", stroke: C.ink, "stroke-width": 3 }, g);
      for (i = 0; i < 3; i++) for (j = 0; j < (st && i % 2 ? 4 : 5); j++) el("circle", { cx: rx0 + 15 + j * d + (st && i % 2 ? 15 : 0), cy: ry0 + 18 + i * (st ? 26 : 30), r: 13, fill: GPAL[1], stroke: GCOL[1], "stroke-width": 2.5 }, g);
    }
  },
  introArt: function (g, x, y, w, h) {
    var c = 80, gx = x + (w - 6 * c) / 2, gy = y + (h - 3 * c) / 2, i, P = GC_F[0].p.map(function (p) { return [gx + p[0] * c, gy + (p[1] - 1) * c]; });
    el("path", { d: pathOf(P), fill: "#CFE0F2" }, g);
    for (i = 0; i <= 6; i++) gline(g, [gx + i * c, gy], [gx + i * c, gy + 3 * c], "#B8C4D4", 2.5);
    for (i = 0; i <= 3; i++) gline(g, [gx, gy + i * c], [gx + 6 * c, gy + i * c], "#B8C4D4", 2.5);
    el("path", { d: pathOf(P), fill: "none", stroke: C.ink, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  },
  pointer: function (kind, x, y, name, moved) {   /* the whole board is taps: a tap fills a square, a tap on an edge square also lifts its piece, a tap on a tray sorts it, a tap on two sorted pieces pairs them (a drag still works) */
    var r = roundOf(), w = S.w, id = stepId(); if (id !== "count" || r.k === "pack") return;
    var f = r.fig, cl = gcTruthMarks(f), g = w.g, i, c;
    w.hx = x; w.hy = y;
    if (kind === "down") {
      w.g = null; w.dp = null;
      if (w.shown) { softMiss(tr("mLocked")); w.g = { k: "none" }; return; }
      if (name === "lift" && w.lift) { w.g = { k: "lift", gx: x - w.lift.px, gy: y - w.lift.py }; return; }
      if (w.lift) { var ty = gcTrayAt(x, y); if (ty) { w.g = { k: "tray", t: ty.k }; return; } }   /* a piece is lifted: a tap on a tray sorts it */
      if (name.indexOf("pc:") === 0) { i = +name.slice(3); var tl = GCG.tiles[i]; if (!tl) return; w.g = { k: "pc", i: i, gx: x - tl.x, gy: y - tl.y }; w.dp = { i: i, px: tl.x, py: tl.y }; return; }
      i = gcCellAt(x, y);
      if (i < 0 || !cl[i] || w.s[i]) { w.g = { k: "none" }; return; }
      w.g = { k: "tap", i: i };
      return;
    }
    if (!g) return;
    if (kind === "move") {
      if (g.k === "lift") { w.lift.px = clampN(x - g.gx, 0, GCG.bw); w.lift.py = clampN(y - g.gy, 0, GCG.bh); }
      else if (g.k === "pc") { w.dp.px = clampN(x - g.gx, 0, GCG.bw); w.dp.py = clampN(y - g.gy, 0, GCG.bh); }
      return;
    }
    w.g = null; var wasDp = w.dp; w.dp = null;
    if (kind === "cancel") return;
    if (g.k === "tray") { var ty2 = gcTrayAt(x, y); if (w.lift && ty2 && ty2.k === g.t) gcDropLift(w, f, x, y, true); }   /* the same test as a drop on that tray */
    else if (g.k === "tap") {   /* a tap fills a square (a little finger wobble still counts as a tap); on an edge square its piece also lifts */
      if (gcCellAt(x, y) !== g.i) return;
      w.fi = g.i; w.fa = now();
      if (cl[g.i] === 1) { w.p[g.i] = w.p[g.i] ? 0 : 1; sfx.tick(); say(tr("mFill", { n: gcWholes(w, f) }), "info"); }
      else { w.p[g.i] = 1; c = gcCentre(f, g.i); w.lift = { i: g.i, px: c[0], py: c[1], t0: now() }; w.ret = null; sfx.pop(); tween(260); say(tr("mLift"), "info"); }
    } else if (g.k === "lift") gcDropLift(w, f, x, y, moved);
    else if (g.k === "pc" && wasDp) {
      if (!moved || gcTileAt(x, y, -1) === g.i) gcTapPc(w, f, g.i);
      else { w.dp = wasDp; gcDropPc(w, f, x, y, g); w.dp = null; }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id);
    if (r.k === "pack") { gcPackDraw(g, bw, bh, w, id === "pack"); return; }
    var L = gcLay(bw, bh, pk ? (id === "pickG" ? "bare" : "tally") : "full"); GL = L; GCG.L = L; GCG.bw = bw; GCG.bh = bh;
    gcGrid(g, L, r.fig, w, !pk);
    if (id === "pickG") {   /* the unit, so the guess is in square units */
      var lx = L.gx + L.gw + 30, ly = Math.round(bh / 2);
      el("rect", { x: lx, y: ly - 80, width: 56, height: 56, fill: GPAL[1], stroke: "#8E9BAE", "stroke-width": 3 }, g);
      txt(g, tr("oneSq"), lx, ly + 10, { size: "micro", weight: REG, fill: C.ink, maxw: 260, sizes: ["micro"] });
      return;
    }
    var x0 = L.gx + L.gw + (pk ? 24 : 26);
    if (pk) { gcTally(g, x0, L.gy, bw - 44 - x0, L.gh, w, r.fig); return; }
    var R_ = gcRight(bw, bh, L); GCG.trays = R_.trays; gcTileLayout(R_, w);
    var bk = gcBack(w), hot = w.g && w.g.k === "lift" ? (gcTrayAt(w.hx, w.hy) || {}).k : 0, over = w.g && w.g.k === "pc" ? gcTileAt(w.hx, w.hy, w.g.i) : -1;
    gcTrays(g, R_, w, r.fig, hot, over); gcBottom(g, R_, w, r.fig); gcFloaters(g, L, w, r.fig, bk);
    if (!S.closed) {   /* the grab targets go LAST so nothing drawn later covers them */
      var k; for (k in GCG.tiles) { var tl = GCG.tiles[k]; if (!(w.dp && w.dp.i === +k)) gcHandle(g, "pc:" + k, tl.x, tl.y, tl.pitch, tl.th); }
      if (w.lift && !(w.ret && w.ret.kind === "lift")) { var s = Math.max(TOUCH, L.cell * 1.25); gcHandle(g, "lift", w.lift.px, w.lift.py, s, s); }
    }
  },
  geo: function () {
    var w = S.w, f = roundOf().fig, L = GCG.L || GL;
    return { cell: L.cell, gx: L.gx, gy: L.gy, cls: gcTruthMarks(f), trays: GCG.trays.map(function (t) { return { k: t.k, x: t.x, y: t.y, w: t.w, h: t.h }; }), tiles: GCG.tiles, lift: w.lift, sorted: w.s, painted: w.p, pairs: w.pr, sel: w.sel, bw: GCG.bw, bh: GCG.bh };
  },
  pillKeys: { sGuess: 0, sCount: 0, sPack: 0, sPick: 0, mShown: 0, mLocked: 0, mFill: { n: 12 }, mLift: 0, mSorted: { n: 12 }, mAllSorted: 0, mPair: 0, mAllDone: 0, xMH: 0, xML: 0, xHM: 0, xHL: 0, xLM: 0, xLH: 0, mBig: 0, mSmall: 0, mHalfNeed: 0,
    rGuess: 0, missGuess: 0, ansGuess: { a: 3, b: 5 }, rCount: { t: 10 }, rCircle: 0, mFillLeft: 0, mSortLeft: 0, mPairLeft: 0, mCirc: { t: 12 }, ansCount: { t: 10 }, mPack: { n: 44 }, mPackBoth: 0, rPack: 0, ansPack: 0, rHalf: 0, rLess: 0, rSame: 0, rGap: 0, missPick: 0, ansPick: 0,
    hGs1: 0, hGs2: 0, hGs3: 0, hC1: 0, hC2: 0, hC3: 0, hHf1: 0, hHf2: 0, hHf3: 0, hLs1: 0, hLs2: 0, hLs3: 0, hPk1: 0, hPk2: 0, hPk3: 0, hSm1: 0, hSm2: 0, hSm3: 0, hGp1: 0, hGp2: 0, hGp3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "grid_counter" });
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
