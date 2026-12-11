// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch15_viral_newtools/class7_ch15_step_detective.html ("Step Detective", M3.S23.T23.C137.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S23.T23.C137.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const CSS = `
#vroot{overflow:hidden;position:absolute;inset:0;background:#fff;font-family:"Noto Sans Devanagari","Noto Sans Gujarati","Segoe UI",system-ui,Arial,sans-serif}
  #wrap{position:absolute;left:50%;top:50%;width:min(var(--bw),calc(var(--bh)*1.777778));height:min(calc(var(--bw)*.5625),var(--bh));transform:translate(-50%,-50%);background:#fff}
  #eng{position:absolute;display:block;margin:0;visibility:hidden;border-radius:26px;overflow:hidden;background:#F4B040;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:none;overscroll-behavior:none}
  #scene{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
  #ui{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;user-select:none;-webkit-user-select:none;touch-action:manipulation}
  #ui .btn,#ui [data-hit]{pointer-events:all}
  @media (min-width:1000px){}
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Step Detective board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Step Detective"></svg>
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
/* Step Detective · M3.S23.T23.C137.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 15.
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
var TOOL_ID = "M3.S23.T23.C137.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed || S.guide) return; R.lastAct = now(); clearPraise(); fn(e); invalidate(); }; }   /* an action on the board */
function clearPraise() { if (S && S.screen === "walk" && !S.closed && !S.guide && S.pill.kind === "good") say(stageSay()); }   /* the praise for the last step must not stay over the next one: the first action replaces it with this step's instruction */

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
function choose(v) { if (S.closed || !isPick(stepId())) return; clearPraise(); S.chosen = v; sfx.tick(); R.lastAct = now(); invalidate(); }
function hintLines() { return ENG.hints(roundOf(), stepId(), S.w); }
function askHint(auto) {
  if (S.screen !== "walk" || S.guide) return;
  if (S.closed) { if (!auto) { S.hintCard = !S.hintCard; R.lastAct = now(); invalidate(); } return; }   /* after the round: the ? opens the worked solution (the "why") - never before, it is the answer */
  var hs = hintLines(), i = S.i;
  if (!S.hintPaid[i]) { S.hintPaid[i] = true; S.points -= 50; }
  if (S.hintRung < hs.length) { say(hs[S.hintRung], "hint"); if (ENG.onHint) ENG.onHint(roundOf(), stepId(), S.w, S.hintRung); S.hintRung++; S.hintCard = false; }
  else if (!auto && hs.length) { say(hs[hs.length - 1], "hint"); }   /* the rungs are used up: the last one again, never the answer */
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
  R.lastAct = now(); clearPraise(); ENG.pointer("down", xy[0], xy[1], PG.name, false); invalidate();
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
    el("rect", { x: cx - 36, y: 819, width: 72, height: 72, fill: "transparent" }, dg);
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
var SAVE_KEY = "c7ch15:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- shared kit: the ch 15 ALGEBRA block is at the END of this file (Q fractions, L linear forms, keypad). The geometry helpers below are left over from the ch 14 kit and may be ignored.
   (original header) constructions kit (shared by all eight ch 1 tools)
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


/* ================================================================ ch 15 ALGEBRA KIT (shared by all ten tools; read-only for a tool author)
   Exact fractions  Q(n,d) -> {n,d}      linear forms  mkLin(a,b) -> {a:Q,b:Q} (NOT named L: shell.js has a layout object `var L`) meaning  a*v + b      keypad + typed-answer helpers.
   The minus sign is the real one, U+2212, in every string drawn or typed. Digits stay Latin. */
function Q(n, d) { d = d == null ? 1 : d; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; return { n: n / g, d: d / g }; }
function qAdd(a, b) { return Q(a.n * b.d + b.n * a.d, a.d * b.d); }
function qSub(a, b) { return Q(a.n * b.d - b.n * a.d, a.d * b.d); }
function qMul(a, b) { return Q(a.n * b.n, a.d * b.d); }
function qDiv(a, b) { return b.n === 0 ? null : Q(a.n * b.d, a.d * b.n); }          /* null = division by zero */
function qNeg(a) { return Q(-a.n, a.d); }
function qEq(a, b) { return a.n === b.n && a.d === b.d; }
function qIsInt(a) { return a.d === 1; }
function qNum(a) { return a.n / a.d; }
function qStr(a) { return (a.n < 0 ? "\u2212" : "") + Math.abs(a.n) + (a.d === 1 ? "" : "/" + a.d); }   /* -11/5 -> "\u221211/5" */
function parseQ(str) {   /* what a child typed ("-3", "11/5", "2.5") -> Q, or null when it is not a number yet ("", "-", "3/") */
  var t = String(str == null ? "" : str).replace(/[\u2212\u2013\u2014]/g, "-").replace(/\s+/g, ""), m;
  if ((m = /^(-?)(\d+)\/(\d+)$/.exec(t))) return +m[3] === 0 ? null : Q((m[1] ? -1 : 1) * +m[2], +m[3]);
  if ((m = /^(-?)(\d+)\.(\d+)$/.exec(t))) return Q((m[1] ? -1 : 1) * +(m[2] + m[3]), Math.pow(10, m[3].length));
  if ((m = /^(-?)(\d+)\.?$/.exec(t))) return Q((m[1] ? -1 : 1) * +m[2]);
  return null;
}
function mkLin(a, b) { return { a: a == null ? Q(0) : (typeof a === "number" ? Q(a) : a), b: b == null ? Q(0) : (typeof b === "number" ? Q(b) : b) }; }
function lAdd(p, q) { return { a: qAdd(p.a, q.a), b: qAdd(p.b, q.b) }; }
function lSub(p, q) { return { a: qSub(p.a, q.a), b: qSub(p.b, q.b) }; }
function lScale(p, k) { return { a: qMul(p.a, k), b: qMul(p.b, k) }; }
function lDiv(p, k) { return k.n === 0 ? null : { a: qDiv(p.a, k), b: qDiv(p.b, k) }; }
function lEval(p, x) { return qAdd(qMul(p.a, x), p.b); }
function lStr(p, v) {   /* "5x \u2212 4", "x", "\u2212x + 3", "11", "0", "(3/2)x + 1" */
  v = v || "x"; var out = "", a = p.a, b = p.b, k;
  if (a.n !== 0) {
    k = a.n === a.d ? "" : (a.n === -a.d ? "\u2212" : (a.d === 1 ? qStr(a) : (a.n < 0 ? "\u2212(" + Math.abs(a.n) + "/" + a.d + ")" : "(" + qStr(a) + ")")));
    out = k + v;
  }
  if (b.n !== 0 || a.n === 0) out += a.n === 0 ? qStr(b) : (b.n < 0 ? " \u2212 " : " + ") + qStr(Q(Math.abs(b.n), b.d));
  return out;
}
function solveLin(left, right) {   /* left = right  ->  {kind:"one", x:Q} | {kind:"none"} (e.g. x+4 = x+5) | {kind:"all"} */
  var d = lSub(left, right);
  if (d.a.n === 0) return d.b.n === 0 ? { kind: "all" } : { kind: "none" };
  return { kind: "one", x: qDiv(qNeg(d.b), d.a) };
}
function typeKey(cur, key, o) {   /* o = {max:7, neg:true, frac:true, dec:false} -> the new typed string. Pure. */
  o = o || {}; cur = String(cur || "");
  if (key === "back") return cur.slice(0, -1);
  if (key === "clear") return "";
  if (key === "\u2212") return o.neg !== false && cur === "" ? key : cur;
  if (key === "/") return o.frac !== false && /^\u2212?\d+$/.test(cur) ? cur + "/" : cur;
  if (key === ".") return o.dec && /^\u2212?\d+$/.test(cur) ? cur + "." : cur;
  if (/^\d$/.test(key)) return cur.length >= (o.max || 7) || /^(\u2212?)0$/.test(cur) ? (/^(\u2212?)0$/.test(cur) ? cur.slice(0, -1) + key : cur) : cur + key;
  return cur;
}
function qDraw(parent, q, cx, cy, size, fill) {   /* a Q drawn as a stacked fraction (\u2212 in front when negative); returns its width */
  var neg = q.n < 0, n = Math.abs(q.n), mw = neg ? measure("\u2212", size) + 8 : 0, w;
  if (q.d === 1) { txt(parent, qStr(q), cx, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size); return measure(qStr(q), size); }
  w = Math.max(measure(String(n), size), measure(String(q.d), size)) + 14;
  var x0 = cx - (mw + w) / 2;
  if (neg) txt(parent, "\u2212", x0 + (mw - 8) / 2, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  frac(parent, n + "/" + q.d, x0 + mw + w / 2, cy, size, fill); return mw + w;
}
function typedBox(g, x, y, w, h, str, o) {   /* the answer box: placeholder o.ph while empty, the typed text (a fraction like 11/5 drawn stacked) otherwise. o = {ok, bad, size} */
  o = o || {}; var sz = o.size ? T[o.size] : T.xl;
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: o.bad ? C.coral : (o.ok ? C.good : C.accent), "stroke-width": 4 }, g);
  if (!str) { if (o.ph) txt(g, o.ph, x + 24, y + h / 2 + T.label * 0.35, { size: "label", fill: C.inkSoft, weight: REG, maxw: w - 48 }); return; }
  var q = /^\u2212?\d+\/\d+$/.test(str) ? parseQ(str) : null;
  if (q && q.d !== 1 && h >= sz * 1.9) qDraw(g, q, x + w / 2, y + h / 2 - sz * 0.05, sz, o.ok ? C.goodDark : C.ink);
  else txt(g, str, x + w / 2, y + h / 2 + sz * 0.35, { anchor: "middle", fill: o.ok ? C.goodDark : C.ink, size: o.size || "xl", maxw: w - 40, sizes: [o.size || "xl", "prompt", "label"] });
}
function keypadSize(n, cols, kw, kh, gap) { kw = kw || TOUCH; kh = kh || TOUCH; gap = gap == null ? 8 : gap; var rows = Math.ceil(n / cols); return { w: cols * kw + (cols - 1) * gap, h: rows * kh + (rows - 1) * gap, rows: rows }; }
function keypad(g, x, y, o) {   /* o = {keys:[..], cols, kw, kh, gap, off, backOff, onKey}. Every key is >= 104 units. A key named "back" is the delete icon, "clear" a "C".
                                   Default keys: 1..9 0 \u2212 / back. Key ids are "k:<key>" (for the QA / gesture scripts). Returns the {w,h} it occupied. */
  o = o || {}; var keys = o.keys || ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "\u2212", "/", "back"], cols = o.cols || keys.length, kw = Math.max(o.kw || TOUCH, TOUCH), kh = Math.max(o.kh || TOUCH, TOUCH), gap = o.gap == null ? 8 : o.gap;
  keys.forEach(function (key, n) {
    var kx = x + (n % cols) * (kw + gap), ky = y + Math.floor(n / cols) * (kh + gap), fn = function () { o.onKey(key); };
    if (key === "back") mkIconBtn(g, "k:back", "delete", kx, ky, kw, kh, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, fn, { kind: "ghost", disabled: o.off || o.backOff });
    else bbtn(g, "k:" + key, key === "/" ? "slash" : (key === "\u2212" ? "minus" : (key === "clear" ? "clear" : key)), kx, ky, kw, kh, key === "clear" ? "C" : key, fn, { kind: "ghost", size: "xl", disabled: o.off });
  });
  return keypadSize(keys.length, cols, kw, kh, gap);
}
// TITLE: Step Detective
// KEY: step_detective
// PICS: hero_detective

/* NCERT Ganita Prakash Grade 7 ch 15 "A Tale of Equations", 7.3 "Mind the Mistake, Mend the Mistake" (pp 181-182) and Figure it Out Q11 (p 187).
   Learning object: TEST a written solution instead of trusting it. A broken line is a line whose solution differs from the line above it.
   Seven cases (the plan's seven challenges, six of them the book's own worked solutions, line for line): commit a guess -> drag the lens over every line (each line gets the final answer put in it)
   -> choose the line you now think broke the solution (nothing is marked before Check) -> name the move that broke it -> rewrite the line (graded by its SOLUTION against line 1, never by its text)
   -> finish and verify. Every broken solution is DERIVED by a small move engine (expand / take-out / divide / collect / combine / solve) with a NAMED slip injected, so the tool knows which line is
   broken and why. Linear forms are built with the private helper lf(). */
Object.assign(STR, {
  title: ["Step Detective", "स्टेप डिटेक्टिव", "સ્ટેપ ડિટેક્ટિવ"],
  blurb: ["Test the answer. Find the broken line. Mend it.", "उत्तर जाँचो। टूटी पंक्ति ढूँढो। उसे सुधारो।", "જવાબ તપાસો. તૂટેલી લીટી શોધો. તેને સુધારો."],
  finishTitle: ["Mistakes found and mended", "गलतियाँ मिलीं और सुधर गईं", "ભૂલો મળી અને સુધરી"],
  /* the task card */
  tGuess: ["Tap the line you think is broken.", "जिस पंक्ति में गलती लगे, उसे दबाओ।", "જે લીટીમાં ભૂલ લાગે તેને ટેપ કરો."],
  tTest: ["Test the final answer in every line.", "अंतिम उत्तर को हर पंक्ति में जाँचो।", "છેલ્લો જવાબ દરેક લીટીમાં તપાસો."],
  tPick: ["Tap the broken line, or No mistake.", "टूटी पंक्ति दबाओ, या कोई गलती नहीं।", "તૂટેલી લીટી ટેપ કરો, અથવા ભૂલ નથી."],
  tMove: ["Name the move that broke the line.", "जिस चाल से पंक्ति टूटी, उसका नाम बताओ।", "જે ચાલથી લીટી તૂટી તેનું નામ આપો."],
  tMend: ["Rewrite line {k} so it is correct.", "पंक्ति {k} को सही करके फिर लिखो।", "લીટી {k} સાચી કરીને ફરી લખો."],
  tFind: ["Another line broke it. Tap that line.", "एक और पंक्ति ने तोड़ा। उसे दबाओ।", "બીજી લીટીએ તોડ્યું. તે લીટી ટેપ કરો."],
  tValue: ["Finish the solution. What is {v}?", "हल पूरा करो। {v} कितना है?", "ઉકેલ પૂરો કરો. {v} કેટલો છે?"],
  tDone: ["All mended. Press Check.", "सब सुधर गया। जाँचें दबाओ।", "બધું સુધર્યું. તપાસો દબાવો."],
  tClosed: ["The solution is mended and checked.", "हल सुधर गया और जाँच हो गई।", "ઉકેલ સુધર્યો અને તપાસાયો."],
  tVerify: ["Put {v} = {t} in line 1. What is {term}?", "पंक्ति 1 में {v} = {t} रखो। {term} कितना है?", "લીટી 1 માં {v} = {t} મૂકો. {term} કેટલું?"],
  tMake: ["Change one line to break the solution.", "एक पंक्ति बदलकर हल को तोड़ो।", "એક લીટી બદલીને ઉકેલ તોડો."],
  /* the first message of each stage */
  sGuess: ["Guess first: tap a line, or No mistake.", "पहले अंदाज़ा: पंक्ति दबाओ या कोई गलती नहीं।", "પહેલાં અંદાજ: લીટી ટેપ કરો કે ભૂલ નથી."],
  sTest: ["Drag the lens over each line.", "लेंस को हर पंक्ति पर घुमाओ।", "લેન્સને દરેક લીટી પર ફેરવો."],
  sPick: ["Now choose: a broken line or No mistake.", "अब चुनो: टूटी पंक्ति या कोई गलती नहीं।", "હવે પસંદ કરો: તૂટેલી લીટી કે ભૂલ નથી."],
  sMove: ["Compare it with the line above.", "ऊपर की पंक्ति से मिलाओ।", "ઉપરની લીટી સાથે સરખાવો."],
  sFind: ["The new last line is tested in each line.", "नई अंतिम पंक्ति हर पंक्ति में जाँची गई।", "નવી છેલ્લી લીટી દરેકમાં તપાસી."],
  sMend: ["Tap a box and type. Tap its sign to flip.", "बॉक्स दबाकर लिखो। चिह्न दबाकर पलटो।", "ખાનું ટેપ કરી લખો. ચિહ્ન ટેપ કરી પલટો."],
  sValue: ["Type the value, then press Check.", "मान लिखो, फिर जाँचें दबाओ।", "કિંમત લખો, પછી તપાસો દબાવો."],
  sDone: ["Every line now keeps the solution.", "अब हर पंक्ति हल बनाए रखती है।", "હવે દરેક લીટી ઉકેલ જાળવે છે."],
  sVerify: ["Work it out and type the value.", "निकालकर मान लिखो।", "શોધીને કિંમત લખો."],
  sMake: ["Tap a line, then choose a slip.", "पंक्ति दबाओ, फिर कोई चूक चुनो।", "લીટી ટેપ કરો, પછી કોઈ ચૂક પસંદ કરો."],
  /* things said while playing (each at most 44 characters) */
  mFit: ["Line {k} fits: {a} = {b}.", "पंक्ति {k} ठीक: {a} = {b}।", "લીટી {k} બંધબેસે: {a} = {b}."],
  mNoFit: ["Line {k} fails: {a} and {b} differ.", "पंक्ति {k} नहीं बैठी: {a} और {b} अलग।", "લીટી {k} ન બેઠી: {a} અને {b} અલગ."],
  mBad: ["Not yet. Your line gives {a}.", "अभी नहीं। आपकी पंक्ति {a} देती है।", "હજી નહીં. તમારી લીટી {a} આપે છે."],
  mSame: ["That is the same line. Write the next step.", "यह वही पंक्ति है। अगला चरण लिखो।", "આ એ જ લીટી છે. આગળનું પગલું લખો."],
  mBlank: ["Type some numbers first.", "पहले कुछ संख्याएँ लिखो।", "પહેલાં થોડી સંખ્યાઓ લખો."],
  mFrac: ["Finish the fraction first.", "पहले भिन्न पूरी करो।", "પહેલાં અપૂર્ણાંક પૂરો કરો."],
  mHelp: ["Here is a correct line. Test it.", "यह एक सही पंक्ति है। इसे जाँचो।", "આ એક સાચી લીટી છે. તેને તપાસો."],
  mGood: ["Line {k} keeps the solution. Well mended!", "पंक्ति {k} हल बनाए रखती है। बढ़िया!", "લીટી {k} ઉકેલ જાળવે છે. સરસ!"],
  mNameBad: ["Not that move. Compare the lines.", "यह चाल नहीं। पंक्तियाँ मिलाओ।", "આ ચાલ નથી. લીટીઓ સરખાવો."],
  mNameGood: ["Yes! Now rewrite that line.", "हाँ! अब उस पंक्ति को फिर लिखो।", "હા! હવે તે લીટી ફરી લખો."],
  mNameAns: ["It was: {m}. Now rewrite it.", "यह था: {m}। अब फिर लिखो।", "આ હતું: {m}. હવે ફરી લખો."],
  mFindYes: ["Yes! Line {k} broke it. Mend it.", "हाँ! पंक्ति {k} ने तोड़ा। सुधारो।", "હા! લીટી {k} એ તોડ્યું. સુધારો."],
  mFindFirst: ["Yes, but line {k} broke first. Mend it.", "हाँ, पर पंक्ति {k} पहले टूटी। उसे सुधारो।", "હા, પણ લીટી {k} પહેલાં તૂટી. તેને સુધારો."],
  mFindNo: ["Not that line. Look at the chips again.", "यह पंक्ति नहीं। चिह्न फिर देखो।", "આ લીટી નહીં. ચિહ્નો ફરી જુઓ."],
  mTooFar: ["No slip fits here. Try another line.", "यहाँ कोई चूक नहीं बैठती। दूसरी पंक्ति लो।", "અહીં કોઈ ચૂક બેસતી નથી. બીજી લીટી લો."],
  mKeeps: ["That keeps the solution: still {a}.", "इससे हल नहीं बदला: अब भी {a}।", "આથી ઉકેલ ન બદલાયો: હજી {a}."],
  /* answers to the graded things */
  rSusRight: ["You said line {a}. Right!", "आपने पंक्ति {a} कहा। सही!", "તમે લીટી {a} કહી. સાચું!"],
  rSusLater: ["Line {a} is broken. Line {b} broke first.", "पंक्ति {a} टूटी है। पंक्ति {b} पहले टूटी।", "લીટી {a} તૂટેલી છે. લીટી {b} પહેલાં તૂટી."],
  rSusNoRight: ["You said no mistake. Right!", "आपने कहा कोई गलती नहीं। सही!", "તમે કહ્યું ભૂલ નથી. સાચું!"],
  missSus: ["Not yet. Match each line to the one above.", "अभी नहीं। हर पंक्ति को ऊपर वाली से मिलाओ।", "હજી નહીં. દરેક લીટી ઉપરની સાથે સરખાવો."],
  ansSusLine: ["It was line {b}.", "यह पंक्ति {b} थी।", "તે લીટી {b} હતી."],
  ansSusNone: ["There was no mistake.", "कोई गलती नहीं थी।", "ભૂલ નહોતી."],
  rMove: ["Yes! {m}.", "हाँ! {m}।", "હા! {m}."],
  rVal: ["Yes! Line 1 gives {a} on both sides.", "हाँ! पंक्ति 1 दोनों ओर {a} देती है।", "હા! લીટી 1 બંને બાજુ {a} આપે છે."],
  missVal: ["Not yet. Put your value in line 1.", "अभी नहीं। अपना मान पंक्ति 1 में रखो।", "હજી નહીં. તમારી કિંમત લીટી 1 માં મૂકો."],
  ansVal: ["It is {v}. Line 1 fits it.", "यह {v} है। पंक्ति 1 में ठीक बैठता है।", "આ {v} છે. લીટી 1 માં બંધબેસે છે."],
  rVer: ["Yes! That term is {a}.", "हाँ! वह पद {a} है।", "હા! તે પદ {a} છે."],
  missVer: ["Not yet. Work out that term.", "अभी नहीं। वह पद निकालो।", "હજી નહીં. તે પદ શોધો."],
  ansVer: ["That term is {a}.", "वह पद {a} है।", "તે પદ {a} છે."],
  rMake: ["It breaks! {a} became {b}.", "यह टूटा! {a} अब {b} हो गया।", "તૂટ્યું! {a} હવે {b} થયું."],
  /* labels on the board */
  lbTest: ["Test line", "पंक्ति जाँचो", "લીટી તપાસો"],
  lbNoMist: ["No mistake", "कोई गलती नहीं", "ભૂલ નથી"],
  lbTestVal: ["Test value", "जाँचने का मान", "તપાસવાની કિંમત"],
  lbMy: ["Test my line", "मेरी पंक्ति जाँचो", "મારી લીટી તપાસો"],
  lbYour: ["Your line: {s}", "आपकी पंक्ति: {s}", "તમારી લીટી: {s}"],
  lbPut: ["Put it in line 1:", "इसे पंक्ति 1 में रखो:", "તેને લીટી 1 માં મૂકો:"],
  lbVerify: ["Line 1 at {v} = {t}: {a} = {b}", "पंक्ति 1 में {v} = {t}: {a} = {b}", "લીટી 1 માં {v} = {t}: {a} = {b}"],
  lbVerS: ["{term} at {v} = {t}", "{v} = {t} पर {term}", "{v} = {t} પર {term}"],
  lbOther: ["Another equation", "दूसरा समीकरण", "બીજું સમીકરણ"],
  lbSlips: ["Choose a slip", "चूक चुनो", "ચૂક પસંદ કરો"],
  lbNone: ["No slip fits this line.", "इस पंक्ति में चूक नहीं बैठती।", "આ લીટીમાં ચૂક બેસતી નથી."],
  lbThen: ["became", "बन गया", "બન્યું"],
  anyVal: ["any value", "कोई भी मान", "કોઈ પણ કિંમત"], noVal: ["no solution", "कोई हल नहीं", "કોઈ ઉકેલ નથી"],
  /* the six named moves */
  mvKeep: ["Sign kept", "चिह्न नहीं बदला", "ચિહ્ન ન બદલ્યું"],
  mvPart: ["Part divided", "कुछ पद ही बाँटे", "અમુક પદ જ ભાગ્યા"],
  mvHalf: ["Bracket half-opened", "कोष्ठक अधूरा खोला", "કૌંસ અધૂરો ખોલ્યો"],
  mvUpside: ["Upside-down division", "उलटा भाग", "ઊંધો ભાગાકાર"],
  mvUnlike: ["Unlike terms added", "असमान पद जोड़े", "અસમાન પદ ઉમેર્યાં"],
  mvProd: ["Wrong product sign", "गुणनफल का चिह्न गलत", "ગુણાકારનું ચિહ્ન ખોટું"],
  /* hints: three rungs, orienting -> strategic -> specific, never the answer */
  hp1: ["Look at every line before you guess.", "अंदाज़ा लगाने से पहले हर पंक्ति देखो।", "અંદાજ પહેલાં દરેક લીટી જુઓ."],
  hp2: ["Which line do you trust the least?", "किस पंक्ति पर सबसे कम भरोसा है?", "કઈ લીટી પર સૌથી ઓછો ભરોસો છે?"],
  hp3: ["Not sure? You may guess No mistake.", "पक्का नहीं? कोई गलती नहीं भी चुन सकते हो।", "ખાતરી નથી? ભૂલ નથી પણ પસંદ કરી શકો."],
  ht1: ["Put the final answer back into line 1.", "अंतिम उत्तर को पंक्ति 1 में रखकर देखो।", "છેલ્લો જવાબ લીટી 1 માં મૂકી જુઓ."],
  hc1: ["Look at the red and green chips.", "लाल और हरे चिह्न देखो।", "લાલ અને લીલાં ચિહ્નો જુઓ."],
  hc2: ["Where does a red chip turn green?", "लाल चिह्न कहाँ हरा बनता है?", "લાલ ચિહ્ન ક્યાં લીલું બને છે?"],
  hc3: ["That line broke it. All green? No mistake.", "वही पंक्ति टूटी। सब हरे? कोई गलती नहीं।", "એ જ લીટી તૂટી. બધા લીલા? ભૂલ નથી."],
  hm1: ["Compare the broken line with the one above.", "टूटी पंक्ति को ऊपर वाली से मिलाओ।", "તૂટેલી લીટીને ઉપરની સાથે સરખાવો."],
  hm2: ["What changed: signs, brackets or parts?", "क्या बदला: चिह्न, कोष्ठक या पद?", "શું બદલાયું: ચિહ્ન, કૌંસ કે પદ?"],
  hd1: ["Do that move correctly on the line above.", "वही चाल ऊपर की पंक्ति पर सही करो।", "એ જ ચાલ ઉપરની લીટી પર સાચી કરો."],
  hd2: ["Your line must keep line 1's solution.", "आपकी पंक्ति में पंक्ति 1 का हल रहना चाहिए।", "તમારી લીટીમાં લીટી 1 નો ઉકેલ રહેવો જોઈએ."],
  hk_keep: ["A term that crosses = changes its sign.", "पार जाने वाला पद चिह्न बदलता है।", "પાર જતું પદ ચિહ્ન બદલે છે."],
  hk_part: ["Divide every term, on both sides.", "दोनों पक्षों के हर पद को बाँटो।", "બંને બાજુના દરેક પદને ભાગો."],
  hk_half: ["A bracket multiplies every term inside.", "कोष्ठक अंदर के हर पद को गुणा करता है।", "કૌંસ અંદરના દરેક પદને ગુણે છે."],
  hk_upside: ["In c x = d, x is d divided by c.", "c x = d में x = d ÷ c होता है।", "c x = d માં x = d ÷ c થાય."],
  hk_unlike: ["x terms and plain numbers cannot merge.", "x वाले पद और संख्या नहीं मिलते।", "x વાળાં પદ અને સંખ્યા ભળતાં નથી."],
  hk_prod: ["Minus times minus makes plus.", "ऋण गुणा ऋण धन होता है।", "ઋણ ગુણ્યા ઋણ ધન થાય."],
  hf1: ["Put the value into line 1.", "मान को पंक्ति 1 में रखो।", "કિંમત લીટી 1 માં મૂકો."],
  hf2: ["Multiply the number by the value.", "संख्या को मान से गुणा करो।", "સંખ્યાને કિંમતથી ગુણો."],
  hf3: ["Do only that term, nothing else.", "सिर्फ़ वही पद करो, और कुछ नहीं।", "ફક્ત એ જ પદ કરો, બીજું કંઈ નહીં."],
  hl1: ["Put your value into line 1.", "अपना मान पंक्ति 1 में रखो।", "તમારી કિંમત લીટી 1 માં મૂકો."],
  hl2: ["Both sides of line 1 must agree.", "पंक्ति 1 के दोनों पक्ष बराबर हों।", "લીટી 1 ની બંને બાજુ સરખી હોવી જોઈએ."],
  hl3: ["Work on from the line you mended.", "सुधारी पंक्ति से आगे बढ़ो।", "સુધારેલી લીટીથી આગળ વધો."],
  hq1: ["Pick a line with a move you can slip on.", "ऐसी पंक्ति लो जिसमें चूक हो सके।", "એવી લીટી લો જેમાં ચૂક થઈ શકે."],
  hq2: ["What slip would a hurried student make?", "जल्दबाज़ी में विद्यार्थी क्या चूक करेगा?", "ઉતાવળિયો વિદ્યાર્થી કઈ ચૂક કરે?"],
  hq3: ["Tap a line, then choose a slip.", "पंक्ति दबाओ, फिर कोई चूक चुनो।", "લીટી ટેપ કરો, પછી કોઈ ચૂક પસંદ કરો."],
  wSim: ["A similar solution:", "ऐसा ही एक हल:", "આવો જ એક ઉકેલ:"]
});

/* ================================================================ algebra: terms, lines, solutions ================================================================ */
var VAR = "x";
function lf(a, b) { return { a: typeof a === "number" ? Q(a) : a, b: typeof b === "number" ? Q(b) : b }; }
function tn(c) { return { k: "n", c: typeof c === "number" ? Q(c) : c }; }                       /* a plain number */
function tv(c) { return { k: "v", c: typeof c === "number" ? Q(c) : c }; }                       /* c times the letter */
function tb(m, inn) { return { k: "b", c: typeof m === "number" ? Q(m) : m, inn: inn }; }        /* m ( inn ) */
function mkEq(l, r) { return { l: l, r: r }; }
function termL(t) { return t.k === "n" ? lf(0, t.c) : t.k === "v" ? lf(t.c, 0) : lScale(sideL(t.inn), t.c); }
function sideL(ts) { var s = lf(0, 0); ts.forEach(function (t) { s = lAdd(s, termL(t)); }); return s; }
function eqSol(e) { return solveLin(sideL(e.l), sideL(e.r)); }
function eqVals(e, x) { return { l: lEval(sideL(e.l), x), r: lEval(sideL(e.r), x) }; }
function solSame(a, b) { return a.kind === b.kind && (a.kind !== "one" || qEq(a.x, b.x)); }
function solStr(s) { return s.kind === "one" ? VAR + " = " + qStr(s.x) : tr(s.kind === "all" ? "anyVal" : "noVal"); }
function eqKey(e) { return JSON.stringify([e.l, e.r]); }
function qAbs(q) { return Q(Math.abs(q.n), q.d); }
function isOne(q) { return q.n === 1 && q.d === 1; }
function coefStr(q) { return qIsInt(q) ? String(q.n) : "(" + qStr(q) + ")"; }
function flat(ts) {   /* every bracket opened (a pure rewrite: used inside the moves, never shown on its own) */
  var o = []; ts.forEach(function (t) { if (t.k === "b") flat(t.inn).forEach(function (u) { o.push({ k: u.k, c: qMul(u.c, t.c) }); }); else o.push({ k: t.k, c: t.c }); }); return o;
}
function eqStr(e) {   /* plain text, for the working card, the host state and the self-check */
  function ts(a) {
    var o = ""; (a.length ? a : [tn(0)]).forEach(function (t, i) {
      var neg = t.c.n < 0, ab = qAbs(t.c), body = t.k === "b" ? (isOne(ab) ? "" : coefStr(ab)) + "(" + ts(t.inn) + ")" : t.k === "v" ? (isOne(ab) ? "" : coefStr(ab)) + VAR : (t.raw || qStr(ab));
      o += i ? (neg ? " − " : " + ") + body : (neg ? "−" : "") + body;
    }); return o;
  }
  return ts(e.l) + " = " + ts(e.r);
}
function isVt(t) { return t.k === "v"; }
function isNt(t) { return t.k === "n"; }
function negT(t) { return { k: t.k, c: qNeg(t.c) }; }
function isFinal(e) { var l = sideL(e.l), r = sideL(e.r); return qEq(l.a, Q(1)) && l.b.n === 0 && r.a.n === 0; }   /* the line is  v = number */

/* ---- the moves. Each takes a line and returns the next line (or null when it does not apply). A slip is an optional flag on the move. ---- */
function opExpand(e, prodSlip) {   /* open every bracket; slip "prod": the product of the first negative inner term gets the wrong sign */
  var any = false, flipped = false;
  function ex(ts) {
    var o = [];
    ts.forEach(function (t) {
      if (t.k !== "b") { o.push(t); return; }
      any = true; flat(t.inn).forEach(function (u) { var c = qMul(u.c, t.c); if (prodSlip && !flipped && u.c.n < 0) { c = qNeg(c); flipped = true; } o.push({ k: u.k, c: c }); });
    });
    return o;
  }
  var l = ex(e.l), r = ex(e.r); return any && (!prodSlip || flipped) ? mkEq(l, r) : null;
}
function opOutb(e) {   /* slip "half": the plain number is taken out of the bracket and moved across WITHOUT being multiplied by the bracket's multiplier */
  var done = null, l = e.l.map(function (t) {
    if (t.k !== "b" || done) return t;
    var i, inn = [];
    for (i = 0; i < t.inn.length; i++) { if (!done && t.inn[i].k === "n") done = t.inn[i]; else inn.push(t.inn[i]); }
    return done ? { k: "b", c: t.c, inn: inn } : t;
  });
  return done ? mkEq(l, e.r.concat([tn(qNeg(done.c))])) : null;
}
function opDivk(e, k, part, raw) {   /* divide every term of both sides by k; slip "part": that one term is left alone; raw: a plain number is written the way the book writes it, 9/3 */
  k = typeof k === "number" ? Q(k) : k; var skipped = false;
  function dv(ts, side) {
    var o = [];
    ts.forEach(function (t) {
      if (part && part.side === side && !skipped && t.k === part.kind) { skipped = true; o.push(t); return; }
      var c = qDiv(t.c, k), nt;
      if (t.k === "b") { if (isOne(c)) flat(t.inn).forEach(function (u) { o.push(u); }); else o.push({ k: "b", c: c, inn: t.inn }); } else { nt = { k: t.k, c: c }; if (raw && t.k === "n" && qIsInt(t.c) && qIsInt(k)) nt.raw = Math.abs(t.c.n) + "/" + Math.abs(k.n); o.push(nt); }
    });
    return o;
  }
  return mkEq(dv(e.l, "l"), dv(e.r, "r"));
}
function tidyEq(e) {   /* the fractions the book leaves unreduced are worked out (9/3 -> 3) */
  function st(ts) { return ts.map(function (t) { return t.raw ? { k: t.k, c: t.c } : t; }); }
  return mkEq(st(e.l), st(e.r));
}
function opCollect(e, keep) {   /* (the similar solutions) plain numbers go right, letter terms go left; each crosses with its sign flipped */
  var L0 = flat(e.l), R0 = flat(e.r), left = [], right = [], mvN = [], mvV = [], kept = false;
  L0.forEach(function (t) { if (t.k === "v") left.push(t); else mvN.push(t); });
  R0.forEach(function (t) { if (t.k === "n") right.push(t); else mvV.push(t); });
  if (!mvN.length && !mvV.length) return null;
  mvN.forEach(function (t) { var kp = keep === "n" && !kept; kept = kept || kp; right.push({ k: "n", c: kp ? t.c : qNeg(t.c) }); });
  mvV.forEach(function (t) { left.push({ k: "v", c: qNeg(t.c) }); });
  return mkEq(left.length ? left : [tn(0)], right.length ? right : [tn(0)]);
}
function opColV(e) {   /* the letter terms on the right cross to the left with their sign flipped; they stand beside the letter terms already there (book: 7y - 5y + 4 = 3) */
  var L0 = flat(e.l), R0 = flat(e.r), mv = R0.filter(isVt); if (!mv.length) return null;
  var right = R0.filter(isNt); return mkEq(L0.filter(isVt).concat(mv.map(negT)).concat(L0.filter(isNt)), right.length ? right : [tn(0)]);
}
function opColN(e, slip) {   /* the plain numbers on the left cross to the right and the left letter terms are added together.
                                slip null: the number crosses with its sign flipped.   slip "append": it crosses KEEPING its sign (4x - 5 = 9x + 8  ->  4x = 9x + 8 - 5).
                                slip "swap": it keeps its sign and the right side is subtracted from it (2y + 4 = 3  ->  2y = 4 - 3). */
  var L0 = flat(e.l), R0 = flat(e.r), ln = L0.filter(isNt); if (!ln.length) return null;
  var cv = L0.filter(isVt).reduce(function (s, t) { return qAdd(s, t.c); }, Q(0));
  var right = slip === "append" ? R0.concat(ln) : slip === "swap" ? ln.concat(R0.map(negT)) : R0.concat(ln.map(negT));
  return mkEq([cv.n === 0 && !L0.some(isVt) ? tn(0) : tv(cv)], right);
}
function opCombine(e, unlike) {   /* add like terms on each side (slip "unlike": a letter term and a plain number are added as if alike) */
  var used = false;
  function cb(ts) {
    var v = Q(0), n = Q(0), hv = false, hn = false, o = [];
    flat(ts).forEach(function (t) { if (t.k === "v") { v = qAdd(v, t.c); hv = true; } else { n = qAdd(n, t.c); hn = true; } });
    if (unlike && !used && hv && hn) { used = true; return [{ k: "v", c: qAdd(v, n) }]; }
    if (v.n !== 0) o.push({ k: "v", c: v }); if (n.n !== 0) o.push({ k: "n", c: n });
    return o.length ? o : [{ k: "n", c: Q(0) }];
  }
  return mkEq(cb(e.l), cb(e.r));
}
function opSolve(e, upside) {   /* c v = d  ->  v = d / c   (slip "upside": v = c / d); d may still be a sum of plain numbers (book: 2y = 4 - 3  ->  y = 1/2) */
  if (e.l.length !== 1 || e.l[0].k !== "v" || !e.r.length || e.r.some(function (t) { return t.k !== "n"; })) return null;
  var c = e.l[0].c, d = e.r.reduce(function (s, t) { return qAdd(s, t.c); }, Q(0)); if (c.n === 0) return null;
  var val = upside ? qDiv(c, d) : qDiv(d, c), nt; if (!val) return null; nt = tn(val);
  if (!upside && qIsInt(c) && qIsInt(d) && !qIsInt(val) && gcd(c.n, d.n) > 1) nt.raw = Math.abs(d.n) + "/" + Math.abs(c.n);   /* the book leaves x = -20/8 as it is */
  return mkEq([tv(1)], [nt]);
}
function applyOp(sp, e) {
  switch (sp.op) {
    case "expand": return opExpand(e, sp.err === "prod");
    case "outb": return opOutb(e);
    case "divk": return opDivk(e, sp.k, sp.part, sp.raw);
    case "tidy": return tidyEq(e);
    case "collect": return opCollect(e, sp.keep);
    case "colV": return opColV(e);
    case "colN": return opColN(e, sp.slip);
    case "combine": return opCombine(e, sp.err === "unlike");
    case "gather": { var c = opColN(e); return opCombine(c || e); }
    case "solve": return opSolve(e, sp.err === "upside");
  }
  return null;
}
function derive(e0, specs, off) {   /* the lines of a solution: e0, then one line per move that applies (a move that changes nothing is skipped) */
  var out = [e0], cur = e0; off = off || 0;
  specs.forEach(function (sp, i) {
    var nx = applyOp(sp, cur); if (!nx || eqKey(nx) === eqKey(cur)) return;
    nx.si = off + i; nx.how = sp.op; nx.err = sp.err || null; out.push(nx); cur = nx;
  });
  return out;
}
function breaksOf(lines) {   /* a broken line is one whose solution differs from the line above it */
  var o = [], i; for (i = 1; i < lines.length; i++) if (!solSame(eqSol(lines[i]), eqSol(lines[i - 1]))) o.push(i); return o;
}

/* ================================================================ the seven cases ================================================================
   Rounds 1-6 are the book's worked solutions, line for line (p 182: 4(4q+2) = 50, -2(3-4x) = 14, 3(7y+4) = 9+5y;  p 187 Q11: (a) 6x+9 = 66, (b) 14y+24 = 36, (c) 4x-5 = 9x+8).
   Round 7 breaks a solution for a friend; its two solved equations are the book's too (p 181 no. 1: 4x+6 = 10;  p 188 Q18(d): 2(x-4) = -16). */
var FIXE = { op: "expand" }, FIXN = { op: "colN" }, FIXS = { op: "solve" };
var MOVES = ["keep", "part", "half", "upside", "unlike", "prod"];
var MVSTR = { keep: "mvKeep", part: "mvPart", half: "mvHalf", upside: "mvUpside", unlike: "mvUnlike", prod: "mvProd" };
var DISTRACT = { keep: ["part", "upside"], part: ["keep", "unlike"], half: ["keep", "upside"], upside: ["part", "half"], unlike: ["keep", "part"], prod: ["part", "upside"] };
var TRUEC = [{ op: "expand" }, { op: "collect" }, { op: "combine" }, { op: "solve" }];   /* the correct method, for the similar solution on the Working card */
var TRUEN = [{ op: "expand" }, { op: "colN" }, { op: "combine" }, { op: "solve" }];
var RR = [
  { id: "A", v: "q", eq: mkEq([tb(4, [tv(4), tn(2)])], [tn(50)]),
    chain: [{ op: "outb", err: "half", fix: FIXE }, { op: "combine" }, { op: "solve" }],
    sim: { v: "x", eq: mkEq([tb(2, [tv(1), tn(-4)])], [tn(-16)]), chain: TRUEC } },
  { id: "B", v: "x", eq: mkEq([tb(-2, [tn(3), tv(-4)])], [tn(14)]),
    chain: [{ op: "expand", err: "prod", fix: FIXE }, { op: "colN" }, { op: "combine" }, { op: "solve" }],
    sim: { v: "n", eq: mkEq([tb(2, [tn(7), tv(-2)])], [tn(-6)]), chain: TRUEC } },
  { id: "C", v: "y", eq: mkEq([tb(3, [tv(7), tn(4)])], [tn(9), tv(5)]),
    chain: [{ op: "divk", k: 3, part: { side: "r", kind: "v" }, raw: true, err: "part", fix: { op: "divk", k: 3 } }, { op: "tidy" }, { op: "colV" }, { op: "colN", slip: "swap", err: "keep", fix: FIXN }, { op: "solve" }],
    sim: { v: "u", eq: mkEq([tb(-3, [tv(1), tn(2)])], [tb(2, [tv(1), tn(-1)])]), chain: TRUEC } },
  { id: "D", v: "x", eq: mkEq([tv(6), tn(9)], [tn(66)]),
    chain: [{ op: "divk", k: 6, part: { side: "l", kind: "n" }, err: "part", fix: { op: "divk", k: 6 } }, { op: "colN" }, { op: "combine" }, { op: "solve" }],
    sim: { v: "v", eq: mkEq([tv(2), tn(-4)], [tn(6)]), chain: TRUEC } },
  { id: "E", v: "y", none: true, eq: mkEq([tv(14), tn(24)], [tn(36)]),
    chain: [{ op: "divk", k: 2 }, { op: "gather" }, { op: "solve" }],
    sim: { v: "z", eq: mkEq([tv(5), tn(2)], [tv(3), tn(-4)]), chain: TRUEC } },
  { id: "F", v: "x", eq: mkEq([tv(4), tn(-5)], [tv(9), tn(8)]),
    chain: [{ op: "colN", slip: "append", err: "keep", fix: FIXN }, { op: "combine" }, { op: "colV" }, { op: "combine" }, { op: "solve", err: "upside", fix: FIXS }],
    sim: { v: "z", eq: mkEq([tn(7), tv(-8)], [tn(5)]), chain: TRUEC } },
  { id: "G", v: "x", friend: true, bi: 0,
    bases: [
      { eq: mkEq([tv(4), tn(6)], [tn(10)]), chain: [{ op: "colN" }, { op: "combine" }, { op: "solve" }],
        slips: { 1: [{ key: "keep", spec: { op: "colN", slip: "append", err: "keep" } }] } },   /* the book's own wrong working: 4x = 10 + 6, 4x = 16, x = 4 */
      { eq: mkEq([tb(2, [tv(1), tn(-4)])], [tn(-16)]), chain: TRUEN,
        slips: { 1: [{ key: "prod", spec: { op: "expand", err: "prod" } }, { key: "half", spec: { op: "outb", err: "half" } }], 2: [{ key: "keep", spec: { op: "colN", slip: "append", err: "keep" } }, { key: "unlike", spec: { op: "combine", err: "unlike" } }], 4: [{ key: "upside", spec: { op: "solve", err: "upside" } }] } }
    ] }
];
function chainOf(r, w) { return r.bases ? r.bases[w.bi].chain : r.chain; }
function startEq(r, bi) { return r.bases ? r.bases[bi].eq : r.eq; }
function breakKey(w, i) { return w.lines[i] && w.lines[i].err; }
function tvalOf(w) { var s = eqSol(w.lines[w.lines.length - 1]); return s.kind === "one" ? s.x : Q(0); }
function pickOpts(key, seed) {   /* three names: the right one among two it cannot be mistaken for */
  var d = DISTRACT[key], pos = seed % 3, o = d.slice(); o.splice(pos, 0, key); return o;
}
function rIndex(r) { return RR.indexOf(r); }
function sv(r) { VAR = r.v; }

/* ================================================================ the round state ================================================================ */
function blankCF() { return [0, 1, 2, 3].map(function () { return { s: "", neg: false, fr: false }; }); }
function newW(r, bi) {
  var w = { bi: bi || r.bi || 0, lines: [], sus: null, tested: [], res: [], lr: 0, lx: 0, ly: 0, gx: 0, gy: 0, drag: false, at: 0, fx: 0, fy: 0,
    mi: -1, phase: "name", mended: 0, cf: blankCF(), foc: 0, bad: 0, nm: 0, cmp: null, val: { s: "", neg: false, fr: false }, fin: false, slip: null, made: false, sel: -1, helped: false };
  w.lines = derive(startEq(r, w.bi), chainOf(r, w), 0);
  return w;
}
function allTested(w) { return w.lines.length > 0 && w.lines.every(function (l, i) { return w.tested[i]; }); }
function brk1(w) { return breaksOf(w.lines)[0]; }
function neKey(e, key) {   /* one typed number: digits, "/", back. A box that was just filled in or tapped is "fresh": the first digit replaces it (its sign stays) */
  if (key === "back") { if (e.fr) { e.s = ""; e.neg = false; e.fr = false; } else if (e.s) e.s = e.s.slice(0, -1); else e.neg = false; }
  else if (key === "/") { if (!e.fr && /^\d+$/.test(e.s)) e.s += "/"; }
  else if (/^\d$/.test(key)) { if (e.fr) { e.s = ""; e.fr = false; } if (e.s.length < 6) e.s = e.s === "0" ? key : e.s + key; }
}
function neQ(e) { if (!e.s) return Q(0); var m = parseQ(e.s); return m ? (e.neg ? qNeg(m) : m) : null; }
function cfEq(w) {   /* the typed line  A v + B = C v + D  as a line, or null while a number is unfinished */
  var q = w.cf.map(neQ); if (q.some(function (x) { return !x; })) return null;
  function side(a, b) { var o = []; if (a.n !== 0) o.push(tv(a)); if (b.n !== 0) o.push(tn(b)); return o.length ? o : [tn(0)]; }
  return mkEq(side(q[0], q[1]), side(q[2], q[3]));
}
function cfBlank(w) { return w.cf.every(function (c) { return !c.s; }); }
function cfFrom(w, e) {   /* fill the four boxes from a line (the broken line to start from, or the "here is a correct line" help) */
  var l = sideL(e.l), r = sideL(e.r);
  [l.a, l.b, r.a, r.b].forEach(function (q, i) { w.cf[i] = q.n === 0 ? { s: "", neg: false, fr: true } : { s: qStr(qAbs(q)), neg: q.n < 0, fr: true }; });
  w.foc = 0;
}
function refLine(r, w) {   /* the correct line that should stand where the broken one is */
  var mi = w.mi, sp = chainOf(r, w)[w.lines[mi].si], fx = sp.fix || sp;
  return applyOp(fx, w.lines[mi - 1]) || w.lines[mi - 1];
}
function sameAbove(w, e) { var a = w.lines[w.mi - 1]; return !!a && eqKey(a) === eqKey(e); }
function mendApply(r, w, e) {   /* the line e takes the broken line's place; what stood below it is rebuilt (a later slip stays in it). Pure: returns the new lines. */
  var mi = w.mi, s = w.lines[mi].si, above = w.lines.slice(0, mi), rest = chainOf(r, w).slice(s + 1);
  var ne = { l: e.l, r: e.r, si: s, how: "mend", err: null, mended: true }, lines = above.concat([ne]);
  if (rest.some(function (sp) { return sp.err; })) lines = lines.concat(derive(ne, rest, s + 1).slice(1));
  return { lines: lines, mi: mi, nb: breaksOf(lines).filter(function (i) { return i > mi; }) };
}
function testMyLine(r, w) {
  var e = cfEq(w);
  if (!e) { softMiss(tr("mFrac")); return; }
  if (cfBlank(w)) { softMiss(tr("mBlank")); return; }
  var anchor = eqSol(w.lines[0]), sol = eqSol(e), ok = solSame(sol, anchor), evs = sol.kind === "one" ? eqVals(w.lines[0], sol.x) : null;
  w.cmp = { a: solStr(sol), ok: ok, l: evs ? qStr(evs.l) : "", r: evs ? qStr(evs.r) : "" };
  if (!ok) {   /* the child's line is shown against line 1: what it solves to, and that line 1 does not agree with it - never what line 1 solves to */
    w.bad++; softMiss(tr("mBad", { a: solStr(sol) }));
    if (w.bad >= 3 && !w.helped) { w.helped = true; S.revealed = true; ev("solution_revealed", { index: S.i, stage: "mend" }); cfFrom(w, refLine(r, w)); w.cmp = null; say(tr("mHelp"), "hint"); }
    return;
  }
  if (sameAbove(w, e)) { softMiss(tr("mSame")); return; }
  var m = mendApply(r, w, e); w.lines = m.lines; w.cmp = null; w.bad = 0; w.helped = false; w.cf = blankCF(); w.foc = 0; sfx.ok();
  if (m.nb.length) { w.mended = m.mi; w.mi = -1; toPhase(w, "find"); say(tr("mGood", { k: m.mi + 1 }), "good"); }
  else { w.lines = w.lines.slice(0, m.mi + 1); toPhase(w, r.friend || isFinal(e) ? "done" : "value"); w.mi = m.mi; w.val = { s: "", neg: false, fr: false }; say(tr("mGood", { k: m.mi + 1 }), "good"); }
}
function toPhase(w, ph) { w.phase = ph; S.hintRung = 0; S.hintCard = false; }   /* a new phase of the mend step starts its hint ladder again */
function pickName(r, w, key) {
  var ans = breakKey(w, w.mi);
  if (key === ans) { toPhase(w, "line"); w.nm = 0; cfFrom(w, w.lines[w.mi]); sfx.ok(); say(tr("mNameGood"), "good"); return; }
  w.nm++; softMiss(tr("mNameBad"));
  if (w.nm >= 2) { toPhase(w, "line"); cfFrom(w, w.lines[w.mi]); S.revealed = true; ev("solution_revealed", { index: S.i, stage: "name" }); say(tr("mNameAns", { m: tr(MVSTR[ans]) }), "info"); }
}
function pickBroken(r, w, i) {   /* after a mend, a line below it is still broken: the child taps it (the chips say where the new last line stops fitting) */
  var b = breaksOf(w.lines).filter(function (k) { return k > w.mended; });
  if (b.indexOf(i) < 0) { softMiss(tr("mFindNo")); return; }
  w.mi = b[0]; toPhase(w, "line"); w.cmp = null; cfFrom(w, w.lines[w.mi]); sfx.ok();
  say(i === b[0] ? tr("mFindYes", { k: i + 1 }) : tr("mFindFirst", { k: b[0] + 1 }), "good");
}
function findRes(w, i) { var t = tvalOf(w), v = eqVals(w.lines[i], t); return { l: qStr(v.l), r: qStr(v.r), ok: qEq(v.l, v.r) }; }
function testLine(w, k, quiet) {
  if (w.sus == null) { softMiss(tr("sGuess")); return; }
  if (w.tested[k]) return;
  var t = tvalOf(w), v = eqVals(w.lines[k], t), ok = qEq(v.l, v.r);
  w.tested[k] = true; w.res[k] = { l: qStr(v.l), r: qStr(v.r), ok: ok }; w.lr = k; w.fx = w.lx; w.fy = w.ly; w.at = quiet ? 0 : now(); if (!quiet) tween(320);
  sfx.pop(); say(allTested(w) ? tr("sPick") : tr(ok ? "mFit" : "mNoFit", { k: k + 1, a: qStr(v.l), b: qStr(v.r) }), "info");
}
function sweepTest(w, y0, y1) {   /* the lens crossed these rows on its way: each one gets the final answer put in it */
  var lo = Math.min(y0, y1), hi = Math.max(y0, y1);
  LAY.rows.forEach(function (rw, i) { if (!w.tested[i] && rw.cy >= lo && rw.cy <= hi) testLine(w, i, true); });
}
function truthSus(w) { var b = breaksOf(w.lines); return b.length ? b[0] : -1; }
function applySlip(r, w, k, key) {   /* round 7: change line k+1 by a named slip; the lines below are rebuilt from the changed line */
  var b = r.bases[w.bi], base = derive(b.eq, b.chain, 0), list = b.slips[k] || [], sl = list.filter(function (x) { return x.key === key; })[0];
  if (!sl) { softMiss(tr("mTooFar")); return; }
  var s = base[k].si, bad = applyOp(sl.spec, base[k - 1]);
  if (!bad || eqKey(bad) === eqKey(base[k])) { softMiss(tr("mKeeps", { a: solStr(eqSol(base[k - 1])) })); return; }
  if (solSame(eqSol(bad), eqSol(base[k - 1]))) { softMiss(tr("mKeeps", { a: solStr(eqSol(base[k - 1])) })); return; }
  bad.si = s; bad.how = sl.spec.op; bad.err = key;
  w.lines = base.slice(0, k).concat([bad]).concat(derive(bad, b.chain.slice(s + 1), s + 1).slice(1));
  w.slip = { k: k, key: key }; w.made = true; w.mi = -1; w.phase = "name"; w.mk = { a: solStr(eqSol(base[k - 1])), b: solStr(eqSol(bad)) };
  sfx.ok(); say(tr("rMake", { a: solStr(eqSol(base[k - 1])), b: solStr(eqSol(bad)) }), "good");
}
function slipLine(r, w, k, key) {   /* the wrong line a slip would write. The button shows THIS line - a concrete edit - never the name of the move it is (the child names it afterwards) */
  var b = r.bases[w.bi], base = derive(b.eq, b.chain, 0), sl = (b.slips[k] || []).filter(function (x) { return x.key === key; })[0];
  return sl ? applyOp(sl.spec, base[k - 1]) : null;
}
function termVal(w) { var t = w.lines[0].l[0]; return lEval(termL(t), eqSol(w.lines[0]).x); }   /* the value of the first term of line 1 at the solution (round 5's check) */
function termStr(w) { var t = w.lines[0].l[0]; return t.k === "v" ? (isOne(qAbs(t.c)) ? "" : coefStr(qAbs(t.c))) + VAR : eqStr({ l: [t], r: [tn(0)] }).replace(" = 0", ""); }
function valOk(r, w, id) {   /* the typed final value / the typed term value is right */
  var q = neQ(w.val); if (!q || !w.val.s) return false;
  return qEq(q, id === "verify" ? termVal(w) : eqSol(w.lines[0]).x);
}
function addFinal(w) {   /* the finished solution ends in  v = value  (once) */
  var fin = mkEq([tv(1)], [tn(eqSol(w.lines[0]).x)]); fin.mended = true;
  if (eqKey(w.lines[w.lines.length - 1]) !== eqKey(fin)) w.lines.push(fin);
}
function verifyOf(w) {   /* line 1 with the solution put in: both sides */
  var x = eqSol(w.lines[0]).x, v = eqVals(w.lines[0], x); return { x: x, l: v.l, r: v.r };
}

/* ================================================================ drawing ================================================================ */
var TAGR = 18, KPW = 664, LAY = { rows: [], rail: 80, rowsRight: 0, top: 0, rh: 0, lens: [80, 0], names: [] };
function etxt(g, s, x, cy, size, fill) { var t = el("text", { x: x, y: cy + size * 0.35, "font-size": size, "font-weight": BOLD, fill: fill || C.ink, "font-family": FONT }, g); t.textContent = s; return t; }
function tagDraw(g, cx, cy, neg, r) {   /* the sign tag: green plus, red minus */
  r = r || TAGR;
  el("circle", { cx: cx, cy: cy, r: r, fill: neg ? "#FBE4DF" : C.goodPale, stroke: neg ? C.coral : C.good, "stroke-width": 2.5 }, g);
  etxt(g, neg ? "−" : "+", cx, cy, 31, neg ? C.coralDark : C.goodDark).setAttribute("text-anchor", "middle");
}
function eqItems(e, size) {
  var items = [], W2 = 0;
  function put(w, fn) { items.push({ w: w, fn: fn }); W2 += w; }
  function text(s) { put(measure(s, size), function (g, x, cy, fill) { etxt(g, s, x, cy, size, fill); }); }
  function gap(w) { put(w, null); }
  function term(t) {
    var neg = t.c.n < 0, a = qAbs(t.c);
    put(TAGR * 2, function (g, x, cy) { tagDraw(g, x + TAGR, cy, neg); }); gap(8);
    if (t.k === "b") { if (!isOne(a)) text(coefStr(a)); text("("); t.inn.forEach(function (u, i) { if (i) gap(12); term(u); }); text(")"); }
    else if (t.k === "v") text((isOne(a) ? "" : coefStr(a)) + VAR);
    else text(t.raw || qStr(a));
  }
  function side(ts) { (ts.length ? ts : [tn(0)]).forEach(function (t, i) { if (i) gap(16); term(t); }); }
  side(e.l); gap(20); text("="); gap(20); side(e.r);
  return { items: items, w: W2 };
}
function eqFit(e, maxw, sizes) {
  var i, it; for (i = 0; i < sizes.length; i++) { it = eqItems(e, sizes[i]); if (it.w <= maxw) return { it: it, size: sizes[i] }; }
  return { it: it, size: sizes[sizes.length - 1] };
}
function eqPaint(g, it, x, cy, fill) { var xx = x; it.items.forEach(function (i) { if (i.fn) i.fn(g, xx, cy, fill); xx += i.w; }); }
function whiteboard(g, bw, bh) {
  el("rect", { x: 14, y: 14, width: bw - 28, height: bh - 28, rx: 22, fill: "#fff" }, g);
  el("rect", { x: 22, y: 22, width: bw - 44, height: bh - 44, rx: 16, fill: "none", stroke: "#C9D2DE", "stroke-width": 4 }, g);
}
function rowFrame(g, x, y, w, h, n, st) {   /* a whiteboard row: soft tint, number badge, correction marker */
  var fill = st === "bad" ? "#FDECE8" : st === "mend" ? "#EAF6EC" : st === "under" ? C.accentPale : st === "sus" ? "#F3F7FC" : null;
  if (fill || st === "sus") el("rect", { x: x, y: y + 2, width: w, height: h - 4, rx: 16, fill: fill || "none", stroke: st === "sus" ? C.accent : "none", "stroke-width": 3, "stroke-dasharray": st === "sus" ? "10 8" : null }, g);
  if (st === "bad") el("rect", { x: x, y: y + 8, width: 8, height: h - 16, rx: 4, fill: C.coral }, g);
  el("line", { x1: x + 8, x2: x + w - 8, y1: y + h - 1, y2: y + h - 1, stroke: "#E3ECF6", "stroke-width": 2 }, g);
  var bx = x + 42, by = y + h / 2, bad = st === "bad", ok = st === "mend";
  el("circle", { cx: bx, cy: by, r: 24, fill: bad ? C.coral : ok ? C.good : "#fff", stroke: bad || ok ? "none" : C.hair, "stroke-width": 3 }, g);
  etxt(g, String(n), bx, by, 31, bad || ok ? "#fff" : C.inkSoft).setAttribute("text-anchor", "middle");
}
function strikeOut(g, x, cy, w) { el("line", { x1: x - 6, x2: x + w + 6, y1: cy, y2: cy, stroke: C.coral, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.85 }, g); }
function neqSym(g, cx, cy, col, ne, sz) {   /* "=" or "≠" drawn from lines, so it never falls back to another font */
  sz = sz || 13; var w5 = sz * 1.15;
  gline(g, [cx - w5, cy - sz * 0.42], [cx + w5, cy - sz * 0.42], col, 5); gline(g, [cx - w5, cy + sz * 0.42], [cx + w5, cy + sz * 0.42], col, 5);
  if (ne) gline(g, [cx - sz * 0.5, cy + sz * 1.15], [cx + sz * 0.5, cy - sz * 1.15], col, 5);
}
function neqMark(g, cx, cy) {   /* the correction marker: "differs from the line above" */
  el("circle", { cx: cx, cy: cy, r: 22, fill: C.coral }, g); neqSym(g, cx, cy, "#fff", true, 10);
}
function lensDraw(g, cx, cy, o) {   /* the magnifying lens: glass centred on (cx, cy), handle down and to the right */
  o = o || {}; var r = 38, gg = grp(g, { opacity: o.dim ? 0.4 : 1, "pointer-events": "none" });
  gline(gg, [cx + r * 0.72, cy + r * 0.72], [cx + r * 1.7, cy + r * 1.7], "#4A5A70", 16); gline(gg, [cx + r * 0.72, cy + r * 0.72], [cx + r * 1.7, cy + r * 1.7], "#8FA0B6", 9);
  el("circle", { cx: cx, cy: cy, r: r, fill: "#DCEBFA", "fill-opacity": 0.6, stroke: "#4A5A70", "stroke-width": 9 }, gg);
  el("path", { d: arcXY([cx, cy], r - 13, 200, 255), fill: "none", stroke: "#fff", "stroke-width": 6, "stroke-linecap": "round" }, gg);
  if (o.verdict === "ok") tickMark(gg, cx, cy + 2, 26, C.good);
  else if (o.verdict === "bad") el("path", { d: "M" + (cx - 14) + " " + (cy - 14) + " l28 28 M" + (cx + 14) + " " + (cy - 14) + " l-28 28", stroke: C.coral, "stroke-width": 7, "stroke-linecap": "round" }, gg);
  return gg;
}
function lensIcon(gg, cx, cy, col) {   /* the small lens on the Test line button */
  el("circle", { cx: cx - 4, cy: cy - 4, r: 13, fill: "none", stroke: col, "stroke-width": 5 }, gg); gline(gg, [cx + 6, cy + 6], [cx + 17, cy + 17], col, 6);
}
function resChip(g, x, cy, w, res) {   /* "left = right" (green) or "left ≠ right" (red): the line with the test value put in; the sign is drawn, never a font glyph */
  el("rect", { x: x, y: cy - 28, width: w, height: 56, rx: 28, fill: res.ok ? C.goodPale : "#FDECE8", stroke: res.ok ? C.good : C.coral, "stroke-width": 3 }, g);
  var col = res.ok ? C.goodDark : C.coralDark, lw = measure(res.l, T.micro), rw = measure(res.r, T.micro), slot = lw + rw + 56 > w - 16 ? 38 : 56, tot = lw + rw + slot, x0 = x + w / 2 - tot / 2;
  txt(g, res.l, x0, cy + 11, { size: "micro", fill: col }); neqSym(g, x0 + lw + slot / 2, cy, col, !res.ok, slot < 50 ? 8 : 10); txt(g, res.r, x0 + lw + slot, cy + 11, { size: "micro", fill: col });
}
function rowTap(g, id, aria, x, y, w, h, fn) {   /* a whole row of the written solution is tappable: it is part of the figure, not a button, so it carries no button face */
  var gg = grp(g, {}), hh = Math.max(h, TOUCH);
  el("rect", { x: x, y: y + h / 2 - hh / 2, width: w, height: hh, fill: "transparent" }, gg); mkTap(gg, id, aria, A(fn), false); return gg;
}
function drawRows(g, w, o) {   /* the written solution, one row per line. o: x wid top hgt rail rowMax topAlign chips(i) bad[] strike sus under tap(i) noMark sizes.
                                  Returns {fg, rh, y0, bottom}; the rows are the main figure (data-fig) and a row the child mended is the child's own (data-own). */
  var n = w.lines.length, rh = Math.min(o.rowMax || 92, Math.max(48, Math.floor(o.hgt / n))), y0 = o.topAlign ? o.top : o.top + Math.max(0, o.hgt - n * rh) / 2, i;
  var rail = o.rail || 0, fx = o.x + rail, fw = o.wid - rail, chipW = o.chips ? 310 : 0, chipX = o.x + o.wid - chipW, eqx = fx + 80;
  var maxw = (o.chips ? chipX - 58 : fx + fw - 64) - eqx, fg = grp(g, { "data-fig": "1" });
  LAY.rows = [];
  for (i = 0; i < n; i++) {
    var y = y0 + i * rh, cy = y + rh / 2, bad = !!(o.bad && o.bad.indexOf(i) >= 0), ln = w.lines[i];
    var st = bad ? "bad" : o.sus === i ? "sus" : o.under === i ? "under" : ln.mended ? "mend" : "none";
    LAY.rows.push({ y: y, cy: cy });
    var rg = grp(fg, ln.mended ? { "data-own": "1" } : {});
    rowFrame(rg, fx, y, fw, rh, i + 1, st);
    var f = eqFit(ln, maxw, o.sizes || [44, 40, 36, 32]); eqPaint(rg, f.it, eqx, cy, o.strike === i ? C.inkSoft : C.ink);
    if (o.strike === i) strikeOut(rg, eqx, cy, f.it.w);
    var ch = o.chips ? o.chips(i) : null; if (ch) resChip(rg, chipX, cy, chipW, ch);
    if (bad && !o.noMark) neqMark(rg, o.chips ? chipX - 30 : fx + fw - 40, cy);
    var tf = o.tap ? o.tap(i) : null; if (tf) rowTap(fg, "row:" + i, "line " + (i + 1), fx, y, fw, rh, tf);
  }
  return { fg: fg, rh: rh, y0: y0, bottom: y0 + n * rh };
}
function kpadAt(g, bw, bh, onKey) {   /* 12 keys, 6 columns x 2 rows, bottom right (a typing step) */
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "/", "back"], sz = keypadSize(12, 6, TOUCH, TOUCH, 8);
  keypad(g, bw - 40 - sz.w, bh - 30 - sz.h, { keys: keys, cols: 6, onKey: onKey });
}
function slotBox(fg, id, sid, x, y, w, h, e, on, onSign, onFocus) {   /* one typed number: a sign tag you tap to flip (>= 104 wide) and the magnitude (tap to type). The child's own value. */
  var gg = grp(fg, { "data-own": "1" }), m = e.s ? parseQ(e.s) : null, bad = e.s && !m, nw = w - TOUCH;
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: on && e.fr ? C.accentPale : "#fff", stroke: on ? C.accent : (bad ? C.coral : C.hair), "stroke-width": on ? 6 : 3 }, gg);
  tagDraw(gg, x + TOUCH / 2, y + h / 2, e.neg, 28);
  el("line", { x1: x + TOUCH, x2: x + TOUCH, y1: y + 20, y2: y + h - 20, stroke: C.hair, "stroke-width": 2 }, gg);
  if (e.s) txt(gg, e.s, x + TOUCH + nw / 2, y + h / 2 + 15, { size: "prompt", anchor: "middle", fill: C.ink, maxw: nw - 16, sizes: ["prompt", "label", "micro"] });
  else txt(gg, "0", x + TOUCH + nw / 2, y + h / 2 + 15, { size: "prompt", anchor: "middle", fill: "#B8C4D4", weight: REG });
  var sg = grp(gg, {}); el("rect", { x: x, y: y, width: TOUCH, height: h, fill: "transparent" }, sg); mkTap(sg, sid, "sign", A(onSign), false);
  var nb = grp(gg, {}); el("rect", { x: x + TOUCH, y: y, width: nw, height: h, fill: "transparent" }, nb); mkTap(nb, id, "number box", A(onFocus), false);
}

/* ---- the test step (and the re-test after a mend) ---- */
function drawTest(g, bw, bh, r, w, find) {
  var n = w.lines.length, pw = 330, rx = 40, top = 34, rwid = bw - 80 - pw - 24, done = find || allTested(w), i, under = -1;
  var rh0 = Math.min(92, Math.floor((bh - 2 * top) / n)), yy0 = top + (bh - 2 * top - n * rh0) / 2;
  if (!find && w.drag) for (i = 0; i < n; i++) if (w.ly >= yy0 + i * rh0 - 6 && w.ly <= yy0 + (i + 1) * rh0 + 6) under = i;
  var D = drawRows(g, w, { x: rx, wid: rwid, top: top, hgt: bh - 2 * top, rail: find ? 0 : 92, sus: find ? -2 : w.sus, under: under,
    chips: function (k) { return find ? findRes(w, k) : (w.res[k] || null); },
    tap: find ? function (k) { return k > w.mended ? function () { pickBroken(r, w, k); } : null; }
      : function (k) { return k > 0 ? function () { w.sus = k; sfx.tick(); say(tr(allTested(w) ? "sPick" : "sTest")); } : null; } });
  LAY.rail = rx + 44; LAY.rowsRight = rx + rwid; LAY.top = D.y0; LAY.rh = D.rh;
  var px = rx + rwid + 24, vx = tvalOf(w);
  txt(g, tr("lbTestVal"), px, top + 22, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw });
  pill2(g, px, top + 34, pw, 56, VAR + " = " + qStr(vx), { size: "label", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
  if (find) return;
  mkIconBtn(g, "test", "Test line", px, top + 104, pw, TOUCH, lensIcon, tr("lbTest"), function () {
    var k = 0; while (k < n && w.tested[k]) k++; if (k < n) testLine(w, k);
  }, { kind: "primary", size: "label", disabled: !(w.sus != null && !done) });
  bbtn(g, "nomist", "No mistake", px, top + 104 + TOUCH + 12, pw, TOUCH, tr("lbNoMist"), function () { w.sus = -1; sfx.tick(); say(tr(allTested(w) ? "sPick" : "sTest")); }, { kind: "ghost", selected: w.sus === -1, size: "label" });
  /* the lens goes last: it is a handle */
  var rest = [LAY.rail, LAY.rows[w.lr] ? LAY.rows[w.lr].cy : LAY.rows[0].cy], lx = rest[0], ly = rest[1], age = now() - w.at;
  if (w.drag) { lx = w.lx; ly = w.ly; } else if (w.at && age < 320 && (w.fx || w.fy)) { var k2 = ease(age / 320); lx = w.fx + (rest[0] - w.fx) * k2; ly = w.fy + (rest[1] - w.fy) * k2; }
  var vd = !w.drag && w.tested[w.lr] ? (w.res[w.lr].ok ? "ok" : "bad") : null, canTest = w.sus != null && !done;
  lensDraw(g, lx, ly, { dim: !canTest, verdict: vd }); LAY.lens = [lx, ly];
  if (canTest) { var hd = grp(g, { "data-drag": "lens" }); el("circle", { cx: lx + 14, cy: ly + 14, r: 60, fill: "transparent" }, hd); }
}

/* ---- the mend step: name the move, rewrite the line, (find the next broken line), finish ---- */
function typedRow(D, bw, w, r, ph, ty) {   /* the line being written, in the figure's own group */
  var fg = D.fg, cy = ty + 52, i;
  if (ph === "line") {
    var xs = [112, 356, 616, 860], mi = w.mi;
    el("circle", { cx: 70, cy: cy, r: 26, fill: C.accent }, fg); etxt(fg, String(mi + 1), 70, cy, 31, "#fff").setAttribute("text-anchor", "middle");
    [0, 1, 2, 3].forEach(function (k) {
      slotBox(fg, "fld:" + k, "sg:" + k, xs[k], ty, 200, 104, w.cf[k], w.foc === k,
        function () { w.cf[k].neg = !w.cf[k].neg; w.cmp = null; },
        function () { if (w.foc !== k) w.cf[k].fr = true; w.foc = k; sfx.tick(); });
    });
    etxt(fg, VAR, xs[0] + 244 - 22, cy, 48, C.ink).setAttribute("text-anchor", "middle");
    etxt(fg, "=", xs[1] + 200 + 30, cy, 56, C.inkSoft).setAttribute("text-anchor", "middle");
    etxt(fg, VAR, xs[2] + 244 - 22, cy, 48, C.ink).setAttribute("text-anchor", "middle");
    return xs[3] + 200;
  }
  var lab = VAR + " =", lw = measure(lab, T.xl), vx = bw - 40 - KPW + (KPW - (lw + 24 + 270)) / 2;   /* above the keypad */
  txt(fg, lab, vx, ty + 71, { size: "xl", fill: C.ink });
  slotBox(fg, "val", "sgv", vx + lw + 24, ty, 270, 104, w.val, true, function () { w.val.neg = !w.val.neg; }, function () { sfx.tick(); });
  return vx + lw + 24 + 270;
}
function drawMend(g, bw, bh, r, w) {
  var ph = w.phase, top = 34, i;
  if (S.closed) { drawFinished(g, bw, bh, w); return; }
  if (ph === "find") { drawTest(g, bw, bh, r, w, true); return; }
  var mi = w.mi >= 0 ? w.mi : (w.mi = brk1(w));
  if (ph === "name") {   /* the move names are a rail of three; the whole solution below it, the broken line marked (the child found it and the step was checked) */
    var key = breakKey(w, mi), opts = pickOpts(key, rIndex(r) * 2 + 1), cw = Math.floor((bw - 80 - 2 * 16) / 3);
    opts.forEach(function (o, j) { bbtn(g, "nm:" + o, tr(MVSTR[o]), 40 + j * (cw + 16), top, cw, TOUCH, tr(MVSTR[o]), function () { pickName(r, w, o); }, { kind: "ghost", size: "prompt", sizes: ["label", "micro"] }); });
    LAY.names = opts;
    drawRows(g, w, { x: 40, wid: bw - 80, top: top + TOUCH + 14, hgt: bh - 30 - (top + TOUCH + 14), bad: [mi], rowMax: 84 });
    return;
  }
  var showCmp = ph === "line" && w.cmp, ly0 = ph === "value" ? top : top + 104 + 14 + (showCmp ? 62 : 0), lw = bw - 40 - KPW - 24 - 40;
  var shown = { lines: ph === "line" ? w.lines.slice(0, mi + 1) : w.lines };
  if (ph === "done") { drawRows(g, shown, { x: 40, wid: bw - 80, top: top, hgt: bh - 30 - top, rowMax: 92 }); return; }
  var D = drawRows(g, shown, { x: 40, wid: lw, top: ly0, hgt: bh - 30 - ly0, rowMax: 120, topAlign: true, bad: ph === "line" ? [mi] : null, strike: ph === "line" ? mi : -1, noMark: true });
  var rightEnd = typedRow(D, bw, w, r, ph, top);
  if (ph === "line") {
    mkIconBtn(g, "testmy", "Test my line", rightEnd + 20, top, bw - 40 - (rightEnd + 20), TOUCH, lensIcon, tr("lbMy"), function () { testMyLine(r, w); }, { kind: "primary", size: "micro" });
    if (w.cmp) {   /* what the child's line solves to, and that line 1 does not agree: line 1's own solution is never shown (it is the answer of the last step) */
      var sy2 = top + 104 + 10; el("rect", { x: 40, y: sy2, width: bw - 80, height: 50, rx: 20, fill: "#FDECE8", stroke: C.coral, "stroke-width": 3 }, g);
      txt(g, tr("lbYour", { s: w.cmp.a }), 64, sy2 + 35, { size: "micro", fill: C.coralDark, maxw: (bw - 80) * 0.44 });
      if (w.cmp.l) putCard(g, bw - 64, sy2 + 25, w.cmp.l, w.cmp.r);
    }
  }
  kpadAt(g, bw, bh, function (k) { neKey(ph === "value" ? w.val : w.cf[w.foc], k); if (ph === "line") w.cmp = null; sfx.tick(); });
}
function putCard(g, xe, cy, a, b) {   /* "Put it in line 1:  56 ≠ 50", right-aligned at xe, with the not-equal sign drawn */
  var lab = tr("lbPut"), aw = measure(a, T.micro), bw2 = measure(b, T.micro), x = xe;
  txt(g, b, x, cy + 10, { size: "micro", anchor: "end", fill: C.ink }); x -= bw2 + 26; neqSym(g, x, cy, C.coralDark, true, 10); x -= 26;
  txt(g, a, x, cy + 10, { size: "micro", anchor: "end", fill: C.ink }); x -= aw + 16;
  txt(g, lab, x, cy + 10, { size: "micro", anchor: "end", fill: C.ink });
}
function drawFinished(g, bw, bh, w) {   /* the round is closed: the finished solution and its check */
  var D = drawRows(g, w, { x: 40, wid: bw - 80, top: 30, hgt: bh - 30 - 30 - 80, rowMax: 84, topAlign: true }), vf = verifyOf(w), sy = Math.min(D.bottom + 14, bh - 30 - 66);
  el("rect", { x: 40, y: sy, width: bw - 80, height: 66, rx: 22, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
  tickMark(g, 84, sy + 34, 26, C.good);
  txt(g, tr("lbVerify", { v: VAR, t: qStr(vf.x), a: qStr(vf.l), b: qStr(vf.r) }), 120, sy + 44, { size: "label", fill: C.goodDark, maxw: bw - 80 - 120 });
}

/* ---- the verify step (the case with no mistake) ---- */
function drawVerify(g, bw, bh, r, w) {
  if (S.closed) { drawFinished(g, bw, bh, w); return; }
  var top = 34, D = drawRows(g, { lines: [w.lines[0]] }, { x: 40, wid: bw - 80, top: top, hgt: 112, rowMax: 112, topAlign: true });
  var y1 = D.bottom + 36, lab = tr("lbVerS", { term: termStr(w), v: VAR, t: qStr(eqSol(w.lines[0]).x) });
  txt(g, lab, 60, y1 + 40, { size: "label", fill: C.inkSoft, maxw: 640 });
  slotBox(D.fg, "val", "sgv", 60, y1 + 64, 270, 104, w.val, true, function () { w.val.neg = !w.val.neg; }, function () { sfx.tick(); });
  kpadAt(g, bw, bh, function (k) { neKey(w.val, k); sfx.tick(); });
}

/* ---- round 7: break a solution for a friend ---- */
function drawMake(g, bw, bh, r, w) {
  var pw = 360, rx = 40, top = 34, rwid = bw - 80 - pw - 24, b = r.bases[w.bi], slips = b.slips, brk = breaksOf(w.lines), i;
  drawRows(g, w, { x: rx, wid: rwid, top: top, hgt: bh - 2 * top, bad: brk, sus: w.sel, rowMax: 92,
    tap: function (k) { return slips[k] && !S.closed ? function () { w.sel = k; sfx.tick(); } : null; } });
  var px = rx + rwid + 24, py = top;
  if (!S.closed) bbtn(g, "other", "Another equation", px, py, pw, TOUCH, tr("lbOther"), function () {
    var nw = newW(r, (w.bi + 1) % r.bases.length), k; for (k in nw) w[k] = nw[k]; sfx.tick(); say(tr("sMake"));
  }, { kind: "ghost", size: "label" });
  txt(g, tr("lbSlips"), px, py + TOUCH + 44, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw });
  var list = w.sel >= 0 && slips[w.sel] ? slips[w.sel] : [], yy = py + TOUCH + 58;
  if (w.sel >= 0 && !list.length) txt(g, tr("lbNone"), px, yy + 40, { size: "micro", fill: C.inkSoft, maxw: pw });
  list.forEach(function (sl, j) {
    var bad = slipLine(r, w, w.sel, sl.key), lab = bad ? eqStr(bad) : "", on = w.slip && w.slip.k === w.sel && w.slip.key === sl.key, by = yy + j * (TOUCH + 10);
    var bg = grp(g, { class: "btn" });
    el("rect", { class: "face", x: px, y: by, width: pw, height: TOUCH, rx: 24, fill: on ? C.warmPale : "#fff", stroke: on ? C.warm : C.hair, "stroke-width": 3 }, bg);
    txt(bg, lab, px + pw / 2, by + 66, { size: "label", anchor: "middle", fill: C.ink, maxw: pw - 36, sizes: ["label", "micro"] });
    mkTap(bg, "slip:" + sl.key, lab, S.closed ? function () {} : A(function () { applySlip(r, w, w.sel, sl.key); }), S.closed);
  });
}

/* ================================================================ the engine hooks ================================================================ */
function shownNums(w) { var o = {}; w.lines.forEach(function (l) { [l.l, l.r].forEach(function (ts) { flat(ts).forEach(function (t) { o[qStr(qAbs(t.c))] = 1; }); }); }); return o; }
ENG = {
  rounds: RR,
  steps: function (r) { return r.friend ? ["make", "mend"] : r.none ? ["test", "verify"] : ["test", "mend"]; },
  reset: function (r) { sv(r); return newW(r); },
  task: function (r, id, w) {
    sv(r);
    if (S.closed) return tr(r.none ? "sDone" : "tClosed");
    if (id === "test") return tr(w.sus == null ? "tGuess" : allTested(w) ? "tPick" : "tTest");
    if (id === "make") return tr("tMake");
    if (id === "verify") return tr("tVerify", { v: VAR, t: qStr(eqSol(w.lines[0]).x), term: termStr(w) });
    var ph = w.phase; return ph === "name" ? tr("tMove") : ph === "find" ? tr("tFind") : ph === "done" ? tr("tDone") : ph === "value" ? tr("tValue", { v: VAR }) : tr("tMend", { k: (w.mi >= 0 ? w.mi : brk1(w)) + 1 });
  },
  say: function (r, id, w) {
    sv(r);
    if (id === "test") return tr(w.sus == null ? "sGuess" : allTested(w) ? "sPick" : "sTest");
    if (id === "make") return tr("sMake");
    if (id === "verify") return tr("sVerify");
    var ph = w.phase; return tr(ph === "name" ? "sMove" : ph === "find" ? "sFind" : ph === "done" ? "sDone" : ph === "value" ? "sValue" : "sMend");
  },
  ready: function (r, id, w) {
    if (id === "test") return w.sus != null && allTested(w);
    if (id === "make") return !!w.made;
    if (id === "verify") return !!w.val.s && !!neQ(w.val);
    return w.phase === "done" || (w.phase === "value" && !!w.val.s && !!neQ(w.val));
  },
  judge: function (r, id, w) {
    if (id === "make") return null;
    if (id === "test") { var b = breaksOf(w.lines); return (b.length ? w.sus >= 1 && b.indexOf(w.sus) >= 0 : w.sus === -1) ? null : { kind: "sus" }; }
    if (id === "mend" && w.phase === "done") { w.fin = true; addFinal(w); return null; }
    if (valOk(r, w, id)) { w.fin = true; if (id === "mend") addFinal(w); return null; }
    return { kind: "val" };
  },
  reveal: function (r, id, w) {   /* two misses: the tool does the step and shows it */
    ENG.solve(r, id, w);
    if (id === "mend") addFinal(w);
    if (id === "mend" || id === "verify") w.fin = true;
  },
  hints: function (r, id, w) {
    sv(r);
    if (id === "test") return w.sus == null ? [tr("hp1"), tr("hp2"), tr("hp3")] : allTested(w) ? [tr("hc1"), tr("hc2"), tr("hc3")] : [tr("ht1"), tr("sTest"), tr("sMove")];
    if (id === "verify") return [tr("hf1"), tr("hf2"), tr("hf3")];
    if (id === "make") return [tr("hq1"), tr("hq2"), tr("hq3")];
    var ph = w.phase, k = breakKey(w, w.mi >= 0 ? w.mi : brk1(w)) || "keep";
    if (ph === "name") return [tr("hm1"), tr("hm2"), tr("hk_" + k)];
    if (ph === "find") return [tr("hc1"), tr("hc2"), tr("hd2")];
    if (ph === "value" || ph === "done") return [tr("hl1"), tr("hl2"), tr("hl3")];
    return [tr("hd1"), tr("hd2"), tr("hk_" + k)];
  },
  msg: function (r, id, kind) {
    sv(r); var w = S.w, b = breaksOf(w.lines), b1 = b.length ? b[0] : -1;
    if (id === "test") {
      if (kind === "ans") return b1 < 0 ? tr("ansSusNone") : tr("ansSusLine", { b: b1 + 1 });
      if (kind === "miss") return tr("missSus");
      return b1 < 0 ? tr("rSusNoRight") : w.sus === b1 ? tr("rSusRight", { a: w.sus + 1 }) : tr("rSusLater", { a: w.sus + 1, b: b1 + 1 });
    }
    if (id === "make") return tr("rMake", { a: w.mk ? w.mk.a : "", b: w.mk ? w.mk.b : "" });
    if (id === "verify") { var tv0 = qStr(termVal(w)); return kind === "right" ? tr("rVer", { a: tv0 }) : kind === "ans" ? tr("ansVer", { a: tv0 }) : tr("missVer"); }
    var vf2 = verifyOf(w); return kind === "right" ? tr("rVal", { a: qStr(vf2.l) }) : kind === "ans" ? tr("ansVal", { v: VAR + " = " + qStr(vf2.x) }) : tr("missVal");
  },
  working: function (r) {
    sv(r); var s = r.sim || null, w = S.w, lines;
    if (!s) { s = { v: r.v, eq: startEq(r, w ? w.bi : 0), chain: chainOf(r, w || { bi: 0 }) }; }
    var old = VAR; VAR = s.v; lines = derive(s.eq, s.chain.map(function (sp) { return { op: sp.op, k: sp.k }; }), 0).map(eqStr); VAR = old;
    return r.sim ? [tr("wSim")].concat(lines) : lines;
  },
  truth: function (r) { sv(r); var w = S.w; return solStr(eqSol(w.lines[0])); },
  /* what must NOT be on screen before Check: the corrected solution of line 1 (the answer of the last step), in every form it could be drawn */
  secrets: function (r, id, w) {
    sv(r); if (id === "verify" || r.none || r.friend) return []; var s = eqSol(w.lines[0]), o = [], q;   /* round 5 shows the value (it is correct); round 7 shows the solved equation before the child breaks it */
    if (s.kind !== "one") return o;
    q = qStr(s.x); o.push(VAR + " = " + q);
    if (q.indexOf("/") >= 0 && !shownNums(w)[qStr(qAbs(s.x))]) o.push(q);   /* a bare number the given lines already show is not a secret */
    return o;
  },
  snap: function (r, w, id) {
    sv(r); var bi = brk1(w), judged = S.si > 0 || S.closed;   /* the broken line and its move name are given to the host only once the child has found the line */
    return { lines: w.lines.map(eqStr), suspect: w.sus == null ? null : (w.sus === -1 ? "none" : w.sus + 1), testValue: id === "test" || id === "verify" ? qStr(tvalOf(w)) : null,
      brokenLine: judged && bi != null ? bi + 1 : null, moveName: judged && bi != null ? breakKey(w, bi) : null, mend: id === "mend" ? w.phase : null, challengeIndex: S.i };
  },
  solve: function (r, id, w) {
    sv(r);
    if (id === "test") { w.sus = truthSus(w); w.lines.forEach(function (l, i) { if (!w.tested[i]) testLine(w, i, true); }); }
    else if (id === "make") { if (!w.made) { var b = r.bases[w.bi]; var k = +Object.keys(b.slips).filter(function (kk) { return b.slips[kk].some(function (sl) { return sl.key === "keep"; }); })[0]; applySlip(r, w, k, "keep"); w.sel = k; } }
    else if (id === "verify") { var q = termVal(w); w.val = { s: qStr(qAbs(q)), neg: q.n < 0, fr: false }; }
    else if (id === "mend") {
      var guard = 0;
      while (w.phase !== "value" && w.phase !== "done" && guard++ < 14) {
        if (w.phase === "name") { if (w.mi < 0) w.mi = brk1(w); w.phase = "line"; cfFrom(w, w.lines[w.mi]); continue; }
        if (w.phase === "find") { pickBroken(r, w, breaksOf(w.lines).filter(function (i) { return i > w.mended; })[0]); continue; }
        if (w.mi < 0) w.mi = brk1(w); cfFrom(w, refLine(r, w)); testMyLine(r, w);
        if (w.phase === "line") break;
      }
      if (w.phase === "value") { var x = eqSol(w.lines[0]).x; w.val = { s: qStr(qAbs(x)), neg: x.n < 0, fr: false }; }
    }
  },
  wrong: function (r, id, w) {
    sv(r);
    if (id === "test") { var tr0 = truthSus(w); w.sus = tr0 === -1 ? 1 : -1; w.lines.forEach(function (l, i) { if (!w.tested[i]) testLine(w, i, true); }); }
    if (id === "mend" && w.phase === "value") w.val = { s: "7", neg: true, fr: false };
    if (id === "verify") w.val = { s: "999", neg: false, fr: false };
  },
  /* every round's stored answer re-derived by an independent route: a plain-number evaluation of the term tree (two points give the line), compared with the book's own lines (pp 181-182, 187, 188) */
  selfcheck: function () {
    var out = [];
    function fEval(ts, x) { var s = 0; ts.forEach(function (t) { var c = t.c.n / t.c.d; s += t.k === "n" ? c : t.k === "v" ? c * x : c * fEval(t.inn, x); }); return s; }
    function fSol(e) { var f0 = fEval(e.l, 0) - fEval(e.r, 0), a = fEval(e.l, 1) - fEval(e.r, 1) - f0; return Math.abs(a) < 1e-9 ? (Math.abs(f0) < 1e-9 ? "all" : "none") : -f0 / a; }
    function same(a, b) { return typeof a === "number" && typeof b === "number" ? Math.abs(a - b) < 1e-9 : a === b; }
    function brute(lines) { var o = [], i; for (i = 1; i < lines.length; i++) if (!same(fSol(lines[i]), fSol(lines[i - 1]))) o.push(i); return o; }
    var BOOK = [   /* [round, base, lines as the book writes them, the true solution, the final answer the given work reaches, the broken lines] */
      [0, 0, ["4(4q + 2) = 50", "4(4q) = 50 − 2", "16q = 48", "q = 3"], 21 / 8, 3, [1]],
      [1, 0, ["−2(3 − 4x) = 14", "−6 − 8x = 14", "−8x = 14 + 6", "−8x = 20", "x = −20/8"], 5 / 2, -5 / 2, [1]],
      [2, 0, ["3(7y + 4) = 9 + 5y", "7y + 4 = 9/3 + 5y", "7y + 4 = 3 + 5y", "7y − 5y + 4 = 3", "2y = 4 − 3", "y = 1/2"], -3 / 16, 1 / 2, [1, 4]],
      [3, 0, ["6x + 9 = 66", "x + 9 = 11", "x = 11 − 9", "x = 2"], 19 / 2, 2, [1]],
      [4, 0, ["14y + 24 = 36", "7y + 12 = 18", "7y = 6", "y = 6/7"], 6 / 7, 6 / 7, []],
      [5, 0, ["4x − 5 = 9x + 8", "4x = 9x + 8 − 5", "4x = 9x + 3", "4x − 9x = 3", "−5x = 3", "x = −5/3"], -13 / 5, -5 / 3, [1, 5]],
      [6, 0, ["4x + 6 = 10", "4x = 10 − 6", "4x = 4", "x = 1"], 1, 1, []],
      [6, 1, ["2(x − 4) = −16", "2x − 8 = −16", "2x = −16 + 8", "2x = −8", "x = −4"], -4, -4, []]
    ];
    BOOK.forEach(function (bk) {
      var r = RR[bk[0]], w = newW(r, bk[1]), got, i, old = VAR; sv(r);
      got = w.lines.map(eqStr);
      if (JSON.stringify(got) !== JSON.stringify(bk[2])) out.push(r.id + (r.bases ? bk[1] : "") + ": lines " + got.join(" / ") + " are not the book's " + bk[2].join(" / "));
      if (!same(fSol(w.lines[0]), bk[3])) out.push(r.id + ": line 1 solves to " + fSol(w.lines[0]) + ", expected " + bk[3]);
      if (!same(fSol(w.lines[w.lines.length - 1]), bk[4])) out.push(r.id + ": the given work ends at " + fSol(w.lines[w.lines.length - 1]) + ", expected " + bk[4]);
      var es = eqSol(w.lines[0]); if (es.kind !== "one" || Math.abs(qNum(es.x) - bk[3]) > 1e-9) out.push(r.id + ": solveLin disagrees with the brute force");
      if (JSON.stringify(brute(w.lines)) !== JSON.stringify(bk[5]) || JSON.stringify(breaksOf(w.lines)) !== JSON.stringify(bk[5])) out.push(r.id + ": broken lines " + JSON.stringify(breaksOf(w.lines)) + " / brute " + JSON.stringify(brute(w.lines)) + ", expected " + JSON.stringify(bk[5]));
      /* the correct method keeps line 1's solution at every line; the mends rebuild without a crash and every line stays in view */
      if (r.friend) {
        var b = r.bases[bk[1]], k;
        for (k in b.slips) b.slips[k].forEach(function (sl) {
          var base = derive(b.eq, b.chain, 0), bad = applyOp(sl.spec, base[+k - 1]);
          if (!bad || eqKey(bad) === eqKey(base[+k])) { out.push(r.id + " slip " + sl.key + "@" + k + ": no change"); return; }
          if (same(fSol(bad), fSol(base[+k - 1]))) out.push(r.id + " slip " + sl.key + "@" + k + ": keeps the solution");
          var ws = { bi: bk[1], lines: base.slice(0, +k).concat([bad]).concat(derive(bad, b.chain.slice(base[+k].si + 1), base[+k].si + 1).slice(1)) };
          if (ws.lines.length > 6) out.push(r.id + " slip " + sl.key + "@" + k + ": " + ws.lines.length + " lines");
        });
      } else {
        if (breaksOf(w.lines).length) {
          var wq = newW(r); wq.mi = breaksOf(wq.lines)[0];
          var cands = [refLine(r, wq), (function () { var a = sideL(wq.lines[0].l), c2 = sideL(wq.lines[0].r); return mkEq([tv(qMul(a.a, Q(2))), tn(qMul(a.b, Q(2)))], [tv(qMul(c2.a, Q(2))), tn(qMul(c2.b, Q(2)))]); })(), mkEq([tv(1)], [tn(es.x)])];
          cands.forEach(function (c, ci) {
            if (!solSame(eqSol(c), eqSol(wq.lines[0]))) { out.push(r.id + ": mend candidate " + ci + " is not legal"); return; }
            var m = mendApply(r, wq, c); if (m.lines.length > 6) out.push(r.id + ": mend " + ci + " leaves " + m.lines.length + " lines");
            if (JSON.stringify(brute(m.lines)) !== JSON.stringify(breaksOf(m.lines))) out.push(r.id + ": mend " + ci + " breaks disagree");
          });
        }
      }
      VAR = old;
    });
    /* the similar solutions (the Working card) are correct: every line keeps the first line's solution */
    RR.forEach(function (r) {
      if (!r.sim) return; var old = VAR; VAR = r.sim.v;
      var ls = derive(r.sim.eq, r.sim.chain.map(function (sp) { return { op: sp.op, k: sp.k }; }), 0);
      if (brute(ls).length) out.push(r.id + ": the similar solution breaks at " + brute(ls).join(","));
      VAR = old;
    });
    return out;
  },
  introArt: function (g, x, y, w, h) { lensDraw(g, x + w / 2 - 20, y + h / 2 - 10, {}); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (id !== "test") return;
    var canDrag = w.sus != null && !allTested(w);
    if (kind === "down" && name === "lens" && canDrag) { w.drag = true; w.lx = LAY.lens[0]; w.ly = LAY.lens[1]; w.gx = x - w.lx; w.gy = y - w.ly; }   /* the lens keeps its place under the finger */
    else if (kind === "move" && w.drag) { var nx = clampN(x - w.gx, 40, LAY.rowsRight + 200), ny = clampN(y - w.gy, 30, LAY.top + LAY.rh * w.lines.length + 40); sweepTest(w, w.ly, ny); w.lx = nx; w.ly = ny; }
    else if ((kind === "up" || kind === "cancel") && w.drag) {
      w.drag = false;
      var k = -1, i; for (i = 0; i < w.lines.length; i++) if (w.ly >= LAY.top + i * LAY.rh - 6 && w.ly <= LAY.top + (i + 1) * LAY.rh + 6) k = i;
      if (kind === "up" && k >= 0 && x < LAY.rowsRight + 60) { w.fx = w.lx; w.fy = w.ly; w.at = now(); w.lr = k; if (!w.tested[k]) testLine(w, k); else { tween(320); } } else { w.fx = w.lx; w.fy = w.ly; w.at = now(); tween(320); }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(); sv(r); whiteboard(g, bw, bh);
    if (id === "test") drawTest(g, bw, bh, r, w, false);
    else if (id === "mend") drawMend(g, bw, bh, r, w);
    else if (id === "verify") drawVerify(g, bw, bh, r, w);
    else drawMake(g, bw, bh, r, w);
  },
  pts: function (id) { return id === "test" ? [30, 15] : id === "make" ? [30, 15] : id === "mend" ? [80, 40] : [40, 20]; },
  geo: function () { return { rows: LAY.rows, lens: LAY.lens, rail: LAY.rail, names: LAY.names || [] }; },
  pillKeys: { sGuess: 0, sTest: 0, sPick: 0, sMove: 0, sFind: 0, sMend: 0, sValue: 0, sDone: 0, sVerify: 0, sMake: 0, mFit: { k: 2, a: "129/16", b: "129/16" }, mNoFit: { k: 1, a: "171/2", b: "53/2" }, mBad: { a: "x = −13/5" }, mSame: 0, mBlank: 0, mFrac: 0, mHelp: 0, mGood: { k: 2 },
    mNameBad: 0, mNameGood: 0, mNameAns: { m: "Wrong product sign" }, mFindYes: { k: 4 }, mFindFirst: { k: 2 }, mFindNo: 0, mTooFar: 0, mKeeps: { a: "x = −13/5" },
    rSusRight: { a: 2 }, rSusLater: { a: 4, b: 2 }, rSusNoRight: 0, missSus: 0, ansSusLine: { b: 4 }, ansSusNone: 0,
    rMove: { m: "Bracket half-opened" }, rVal: { a: "129/16" }, missVal: 0, ansVal: { v: "y = −3/16" }, rVer: { a: 12 }, missVer: 0, ansVer: { a: 12 }, rMake: { a: "x = −4", b: "x = −12" },
    hp1: 0, hp2: 0, hp3: 0, ht1: 0, hc1: 0, hc2: 0, hc3: 0, hm1: 0, hm2: 0, hd1: 0, hd2: 0, hk_keep: 0, hk_part: 0, hk_half: 0, hk_upside: 0, hk_unlike: 0, hk_prod: 0, hf1: 0, hf2: 0, hf3: 0, hl1: 0, hl2: 0, hl3: 0, hq1: 0, hq2: 0, hq3: 0 }
};
if (qs.get("test") === "1") window.__eng = { eqFit: eqFit, eqItems: eqItems, mkEq: mkEq, tv: tv, tn: tn, derive: derive, breaksOf: breaksOf, eqSol: eqSol, eqStr: eqStr, RR: RR, solStr: solStr, tvalOf: tvalOf, newW: newW, sv: sv };

SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only */
  steps: function () { return stepsOf(); }, step: function () { return stepId(); }, rounds: function () { return SESSION; },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; },
  solve: function () { if (ENG.solve) ENG.solve(roundOf(), stepId(), S.w); invalidate(); },   /* put the board in a right state for this step */
  wrong: function () { if (ENG.wrong) ENG.wrong(roundOf(), stepId(), S.w); invalidate(); },
  S: function () { return S; }, snap: snapshot, str: STR, pillMsgs: function () { return ENG.pillKeys || []; }, measure: measure, layoutData: layoutData, T: T, tr: tr, setLang: setLang,
  /* the doc probes (docprobe.mjs): strings that must not be visible before Check on THIS step. ENG.secrets(r,id,w) -> [str] is the tool's own; without it the round's truth() text and the part after its "=" are used. */
  secrets: function () {
    var o = []; try {
      if (ENG.secrets) o = (ENG.secrets(roundOf(), stepId(), S.w) || []).slice();
      else { var t = ENG.truth ? ENG.truth(roundOf()) : null; if (t && typeof t === "string") { o.push(t); var k = t.lastIndexOf("="); if (k >= 0 && k < t.length - 1) o.push(t.slice(k + 1).trim()); } }
    } catch (e) {} return o;
  },
  selfcheck: function () { return ENG.selfcheck ? ENG.selfcheck() : null; },   /* ENG.selfcheck() -> [problem strings]: every round's stored answer re-derived by an independent route (and x200 for any randomised round) */
  geo: function () { return ENG.geo ? ENG.geo() : null; },   /* the tool's board geometry, so a check script can aim real mouse events at it */
  toClient: function (x, y) { var m = scene.getScreenCTM(), p = scene.createSVGPoint(); p.x = x; p.y = y; var q = p.matrixTransform(m); return [q.x, q.y]; }
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "step_detective" });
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
