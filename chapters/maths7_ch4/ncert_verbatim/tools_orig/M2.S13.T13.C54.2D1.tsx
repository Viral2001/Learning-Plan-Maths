// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch4_viral_newtools/class7_ch4_like_term_gatherer.html ("Like Term Gatherer and Equality Tester", M2.S13.T13.C56.2D1; the HTML's own id was class7_ch4_like_term_gatherer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S13.T13.C56.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Like Term Gatherer and Equality Tester board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Like Term Gatherer and Equality Tester"></svg>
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
/* Like Term Gatherer and Equality Tester · M2.S13.T13.C56.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 1 Large Numbers Around Us.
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
var TOOL_ID = "M2.S13.T13.C56.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Like Term Gatherer and Equality Tester
// KEY: like_term_gatherer
// PICS: hero_bins

/* NCERT Ganita Prakash Grade 7 ch 4 "Expressions using Letter-Numbers", simplifying: like terms.
   Learning object: term CARDS dragged into BINS (one per letter-number), an Add button per bin, and an EQUALITY TESTER with a dial per letter.
   Round = gather (cards -> bins -> Add) / test (3 different dial settings, original vs gathered) / pick (can it be simplified further?).
   The misconception (unlike terms added into one number) is SHOWN twice: the bin refuses with the two letters, and the tester prints the wrong sum beside the right one. */
Object.assign(STR, {
  title: ["Like Term Gatherer and Equality Tester", "सजातीय पद समेटक और समानता परीक्षक", "સજાતીય પદ એકઠા કરનાર અને સમાનતા ચકાસક"],
  blurb: ["Sort the cards into bins. Add. Test the values.", "कार्ड डिब्बों में रखो। जोड़ो। मान जाँचो।", "કાર્ડ ડબ્બામાં મૂકો. ઉમેરો. કિંમત તપાસો."],
  finishTitle: ["Expressions gathered and tested", "व्यंजक समेटे और जाँचे गए", "અભિવ્યક્તિઓ એકઠી કરી અને તપાસી"],
  tGather: ["Gather {e}. Drag each card to its bin. Press Add.", "{e} को समेटो। हर कार्ड को उसके डिब्बे में खींचो। जोड़ो दबाओ।", "{e} ને એકઠું કરો. દરેક કાર્ડ તેના ડબ્બામાં ખેંચો. ઉમેરો દબાવો."],
  tTest: ["Use the tester with 3 different numbers.", "परीक्षक में 3 अलग संख्याएँ आज़माओ।", "ચકાસકમાં 3 અલગ સંખ્યા અજમાવો."],
  tPick: ["Can {g} be simplified further?", "क्या {g} को और सरल किया जा सकता है?", "શું {g} ને વધુ સાદું કરી શકાય?"],
  oNo: ["No, it is simplest", "नहीं, यह सबसे सरल है", "ના, આ સૌથી સાદું છે"],
  oYes: ["Yes, join the terms", "हाँ, पद जोड़ो", "હા, પદ ભેગાં કરો"],
  oNum: ["Yes, make it {n}", "हाँ, इसे {n} बनाओ", "હા, તેને {n} બનાવો"],
  binW: ["{x} bin", "{x} का डिब्बा", "{x} નો ડબ્બો"], binNum: ["Numbers", "संख्याएँ", "સંખ્યાઓ"], numW: ["number", "संख्या", "સંખ્યા"],
  diffL: ["different letters", "अलग अक्षर", "અલગ અક્ષર"],
  oneCard: ["one card, it stays", "एक कार्ड, वैसा ही रहेगा", "એક કાર્ડ, તે એમ જ રહેશે"],
  addW: ["Add", "जोड़ो", "ઉમેરો"], tryW: ["Try", "आज़माओ", "અજમાવો"],
  testerW: ["Equality tester", "समानता परीक्षक", "સમાનતા ચકાસક"],
  colDial: ["Dial", "डायल", "ડાયલ"], colOrig: ["Original", "मूल", "મૂળ"], colGath: ["Gathered", "समेटा", "એકઠું"], colWrong: ["Wrong", "गलत", "ખોટો"],
  wrongCap: ["Wrong = numbers added, letters ignored.", "गलत = संख्याएँ जोड़ो, अक्षर छोड़ो।", "ખોટો = સંખ્યા ઉમેરો, અક્ષર છોડો."],
  testsN: ["Tests: {n} of 3", "जाँचें: 3 में से {n}", "તપાસ: 3 માંથી {n}"],
  testedOk: ["Tested: both values match", "जाँचा: दोनों मान बराबर", "તપાસ્યું: બંને કિંમત સરખી"],
  noteWrong: ["Wrong sum {l}. But {e} with {s} is {v}.", "गलत योग {l}। पर {s} के साथ {e} का मान {v} है।", "ખોટો સરવાળો {l}. પણ {s} સાથે {e} ની કિંમત {v} છે."],
  sayGather: ["Drag each card into its bin.", "हर कार्ड को उसके डिब्बे में खींचो।", "દરેક કાર્ડ તેના ડબ્બામાં ખેંચો."],
  sayTest: ["Turn the dials. Press Try. Do 3 tests.", "डायल घुमाओ। आज़माओ दबाओ। 3 जाँच करो।", "ડાયલ ફેરવો. અજમાવો દબાવો. 3 તપાસ કરો."],
  sayPick: ["Look at the answer. Pick one.", "उत्तर देखो। एक चुनो।", "જવાબ જુઓ. એક પસંદ કરો."],
  mSel: ["Now tap its bin.", "अब उसके डिब्बे पर दबाओ।", "હવે તેના ડબ્બા પર ટેપ કરો."],
  mPlaced: ["{t} goes in the {b} bin.", "{t} {b} के डिब्बे में गया।", "{t} {b} ના ડબ્બામાં ગયું."],
  mRefuse: ["{a} and {b} differ. They stay apart.", "{a} और {b} अलग हैं। ये अलग रहते हैं।", "{a} અને {b} અલગ છે. તે અલગ રહે છે."],
  mMore: ["Some {x} cards are still on the table.", "कुछ {x} कार्ड अभी मेज़ पर हैं।", "કેટલાંક {x} કાર્ડ હજી ટેબલ પર છે."],
  mEmpty: ["Drop the cards in the bin first.", "पहले कार्ड डिब्बे में डालो।", "પહેલાં કાર્ડ ડબ્બામાં નાખો."],
  mAdd: ["{e} = {s}, so {r}", "{e} = {s}, इसलिए {r}", "{e} = {s}, તેથી {r}"],
  mAllAdd: ["All placed. Press Add on full bins.", "सब रखे गए। भरे डिब्बों में जोड़ो दबाओ।", "બધાં મૂક્યાં. ભરેલા ડબ્બામાં ઉમેરો દબાવો."],
  mAllCheck: ["All placed. Press Check.", "सब रखे गए। जाँचें दबाओ।", "બધાં મૂક્યાં. તપાસો દબાવો."],
  mOne: ["One {x} card only. It stays.", "{x} का एक ही कार्ड। वह वैसा ही रहेगा।", "{x} નું એક જ કાર્ડ. તે એમ જ રહેશે."],
  mMatch: ["Both give {v}. They match!", "दोनों {v} देते हैं। बराबर!", "બંને {v} આપે છે. સરખા!"],
  mLump: ["Wrong sum {l}, but the value is {v}.", "गलत योग {l}, पर मान {v} है।", "ખોટો સરવાળો {l}, પણ કિંમત {v} છે."],
  mChance: ["Equal by chance! Try other numbers.", "संयोग से बराबर! और संख्याएँ आज़माओ।", "સંયોગથી સરખા! બીજી સંખ્યા અજમાવો."],
  mSame: ["Try numbers you have not used.", "नई संख्याएँ आज़माओ।", "નવી સંખ્યાઓ અજમાવો."],
  rGather: ["All gathered. One term in each bin.", "सब समेट लिया। हर डिब्बे में एक पद।", "બધું એકઠું થયું. દરેક ડબ્બામાં એક પદ."],
  rTest: ["Every test matched. Same value!", "हर जाँच में मिलान हुआ। मान वही!", "દરેક તપાસમાં મેળ બેઠો. કિંમત એ જ!"],
  rPick: ["Right! {x} is the simplest form.", "सही! {x} सबसे सरल रूप है।", "સાચું! {x} સૌથી સાદું રૂપ છે."],
  missG: ["Place every card and add each bin.", "हर कार्ड रखो और हर डिब्बा जोड़ो।", "દરેક કાર્ડ મૂકો અને દરેક ડબ્બો ઉમેરો."],
  missT: ["Do 3 different tests first.", "पहले 3 अलग जाँचें करो।", "પહેલાં 3 અલગ તપાસ કરો."],
  missP: ["Look at the letters again.", "अक्षरों को फिर देखो।", "અક્ષરો ફરી જુઓ."],
  ansG: ["Here the cards are gathered in bins.", "यहाँ कार्ड डिब्बों में समेटे गए हैं।", "અહીં કાર્ડ ડબ્બામાં એકઠાં કર્યાં છે."],
  ansT: ["These 3 tests all match.", "ये 3 जाँचें सब मेल खाती हैं।", "આ 3 તપાસ બધી મેળ ખાય છે."],
  ansP: ["{x} cannot be simplified more.", "{x} को और सरल नहीं किया जा सकता।", "{x} ને વધુ સાદું ન કરી શકાય."],
  hG1: ["Which cards have the same letter-number?", "किन कार्डों की अक्षर-संख्या एक-सी है?", "કયા કાર્ડની અક્ષર-સંખ્યા સરખી છે?"],
  hG2: ["Put like cards in one bin. Press Add.", "एक-से कार्ड एक डिब्बे में रखो। जोड़ो दबाओ।", "સરખાં કાર્ડ એક ડબ્બામાં મૂકો. ઉમેરો દબાવો."],
  hG3: ["d alone is 1 × d. Unlike terms stay apart.", "अकेला d यानी 1 × d। असजातीय पद अलग रहते हैं।", "એકલો d એટલે 1 × d. અસજાતીય પદ અલગ રહે."],
  hT1: ["Turn a dial and look at both values.", "डायल घुमाओ और दोनों मान देखो।", "ડાયલ ફેરવો અને બંને કિંમત જુઓ."],
  hT2: ["Press Try. Do it for 3 different numbers.", "आज़माओ दबाओ। 3 अलग संख्याओं के लिए करो।", "અજમાવો દબાવો. 3 અલગ સંખ્યા માટે કરો."],
  hT3: ["Gathered and original match every time.", "समेटा और मूल हर बार बराबर होते हैं।", "એકઠું અને મૂળ દર વખતે સરખાં હોય છે."],
  hP1: ["Look at the letters in the answer.", "उत्तर के अक्षरों को देखो।", "જવાબના અક્ષરો જુઓ."],
  hP2: ["Can any two terms still be added?", "क्या कोई दो पद अब भी जुड़ सकते हैं?", "શું કોઈ બે પદ હજી ઉમેરી શકાય?"],
  hP3: ["Only terms with the same letters can join.", "सिर्फ़ एक-से अक्षर वाले पद जुड़ते हैं।", "ફક્ત સરખા અક્ષરવાળાં પદ જ ભળે છે."],
  w1: ["Only like terms join: add their numbers.", "सिर्फ़ सजातीय पद जुड़ते हैं: उनकी संख्याएँ जोड़ो।", "ફક્ત સજાતીય પદ ભળે છે: તેમની સંખ્યા ઉમેરો."],
  wUnlike: ["{a} and {b} are unlike, so they stay.", "{a} और {b} असजातीय हैं, इसलिए वैसे ही रहते हैं।", "{a} અને {b} અસજાતીય છે, તેથી એમ જ રહે છે."],
  w2: ["The tester: both values match every time.", "परीक्षक: दोनों मान हर बार बराबर।", "ચકાસક: બંને કિંમત દર વખતે સરખી."]
});

function ltT(c, v) { return { c: c, v: v || "" }; }
/* bins: the bin keys left to right ("" = the plain-number bin); a bin no card belongs to is a decoy that refuses everything.
   ord: the order of the three answer buttons [no, yes-join, yes-number]; the right one moves from round to round. */
var RR = [
  { terms: [ltT(5, "c"), ltT(3, "c"), ltT(10, "c")], bins: ["d", "c"], ord: [0, 1, 2] },
  { terms: [ltT(4, "d"), ltT(6, "d"), ltT(1, "d")], bins: ["d", "n"], ord: [1, 0, 2] },
  { terms: [ltT(18, "c"), ltT(11, "d")], bins: ["c", "d"], ord: [2, 1, 0] },
  { terms: [ltT(12, "n"), ltT(-4, "n")], bins: ["m", "n"], ord: [1, 2, 0] },
  { terms: [ltT(3, "p"), ltT(2, "q"), ltT(1, "p"), ltT(-1, "q")], bins: ["p", "q"], ord: [0, 2, 1] },
  { terms: [ltT(6, "a"), ltT(-2, "b"), ltT(-1, "a"), ltT(5, "b"), ltT(3, "")], bins: ["a", "b", ""], ord: [2, 0, 1] }
];

/* ---------------------------------------------------------------- the algebra, all computed ---- */
var LC = { c: ["#ECEBFF", "#5B55E7"], d: ["#E3ECF6", "#2F5D8A"], n: ["#E2F3E5", "#2E8540"], m: ["#FFF3DA", "#C4841D"], p: ["#ECEBFF", "#5B55E7"], q: ["#FBE5E0", "#D9604C"], a: ["#E3ECF6", "#2F5D8A"], b: ["#FBE5E0", "#D9604C"], "": ["#EEF0F3", "#5B6475"] };
function ltCol(v) { return LC[v] || LC[""]; }
function ltSg(n) { return n < 0 ? "−" + (-n) : String(n); }
function ltTerm(t) { var a = Math.abs(t.c), s = t.c < 0 ? "−" : ""; return t.v ? s + (a === 1 ? "" : a) + t.v : s + a; }
function ltExpr(ts) { return ts.map(function (t, i) { return i === 0 ? ltTerm(t) : (t.c < 0 ? " − " : " + ") + ltTerm({ c: Math.abs(t.c), v: t.v }); }).join(""); }
function ltCoef(cs) { return cs.map(function (c, i) { return i === 0 ? ltSg(c) : (c < 0 ? " − " : " + ") + Math.abs(c); }).join(""); }
function ltKeyW(k) { return k === "" ? tr("numW") : k; }
function ltNeed(r, j) { return r.terms.filter(function (t) { return t.v === r.bins[j]; }).length; }
function ltBinTerms(r, j) { return r.terms.filter(function (t) { return t.v === r.bins[j]; }); }
function ltSum(r, j) { return ltBinTerms(r, j).reduce(function (a, t) { return a + t.c; }, 0); }
function ltHave(w, j) { return w.place.filter(function (p) { return p === j; }).length; }
function ltGath(r) { var o = []; r.bins.forEach(function (k, j) { if (ltNeed(r, j) && ltSum(r, j)) o.push({ c: ltSum(r, j), v: k, j: j }); }); return o; }
function ltEval(ts, vals) { return ts.reduce(function (a, t) { return a + t.c * (t.v ? vals[t.v] : 1); }, 0); }
function ltLump(r) { return r.terms.reduce(function (a, t) { return a + t.c; }, 0); }
function ltUnlike(r) { return ltGath(r).length > 1; }
function ltLetters(r) { var o = []; r.terms.forEach(function (t) { if (t.v && o.indexOf(t.v) < 0) o.push(t.v); }); return o; }
function ltSetStr(r, vals) { return ltLetters(r).map(function (v) { return v + " = " + vals[v]; }).join(", "); }
function ltKey(r, vals) { return ltLetters(r).map(function (v) { return vals[v]; }).join(","); }
function ltSettled(r, w, j) { var n = ltNeed(r, j); return n > 0 && (w.merged[j] || (n === 1 && ltHave(w, j) === 1)); }
function ltAllPlaced(w) { return w.place.every(function (p) { return p >= 0; }); }
function ltGatherReady(r, w) { return ltAllPlaced(w) && r.bins.every(function (k, j) { return ltNeed(r, j) < 2 || w.merged[j]; }); }
function ltSample(r) { var o = {}, s = [2, 5, 4]; ltLetters(r).forEach(function (v, i) { o[v] = s[i]; }); return o; }
var LG = { slots: [], bins: [], adds: [], px: 0, LW: 0 };
function ltLayout(bw, r) {
  var px = bw - 44 - 350, LW = px - 24 - 44, n = r.bins.length, gap = 16, bwid = Math.min(330, Math.floor((LW - (n - 1) * gap) / n));
  var bx0 = 44 + (LW - n * bwid - (n - 1) * gap) / 2, cn = r.terms.length, cw = 150, cg = 16, cx0 = 44 + (LW - cn * cw - (cn - 1) * cg) / 2;
  LG.px = px; LG.LW = LW;
  LG.slots = r.terms.map(function (t, i) { return { x: cx0 + i * (cw + cg), y: 52, w: cw, h: 104 }; });
  LG.bins = r.bins.map(function (k, j) { return { x: bx0 + j * (bwid + gap), y: 184, w: bwid, h: 168 }; });
  LG.adds = LG.bins.map(function (b) { return { x: b.x, y: 360, w: b.w, h: 104 }; });
}
/* "=" or "≠" drawn as shapes, not as a glyph: the glyph is not in the Devanagari / Gujarati faces and the font fallback it triggers crashed headless Chrome */
function ltEqSym(g, cx, cy, s, col, ne) {
  var h = s * 0.2;
  el("line", { x1: cx - s * 0.45, y1: cy - h, x2: cx + s * 0.45, y2: cy - h, stroke: col, "stroke-width": Math.max(5, s * 0.12), "stroke-linecap": "round" }, g);
  el("line", { x1: cx - s * 0.45, y1: cy + h, x2: cx + s * 0.45, y2: cy + h, stroke: col, "stroke-width": Math.max(5, s * 0.12), "stroke-linecap": "round" }, g);
  if (ne) el("line", { x1: cx - s * 0.3, y1: cy + s * 0.55, x2: cx + s * 0.3, y2: cy - s * 0.55, stroke: col, "stroke-width": Math.max(5, s * 0.12), "stroke-linecap": "round" }, g);
}
function ltBinAt(x, y) { var j; for (j = 0; j < LG.bins.length; j++) { var b = LG.bins[j]; if (x >= b.x && x <= b.x + b.w && y >= b.y && y <= b.y + b.h) return j; } return -1; }

/* ---------------------------------------------------------------- actions ---- */
function ltDrop(i, j) {
  var r = roundOf(), w = S.w, t = r.terms[i], k = r.bins[j];
  w.sel = null;
  if (t.v !== k) { w.refuse = { bin: j, a: ltKeyW(t.v), b: ltKeyW(k) }; softMiss(tr("mRefuse", { a: ltKeyW(t.v), b: ltKeyW(k) })); return; }
  w.place[i] = j; w.refuse = null; sfx.pop();
  if (ltAllPlaced(w)) { if (ltGatherReady(r, w)) say(tr("mAllCheck"), "info"); else say(tr("mAllAdd"), "info"); }
  else if (ltNeed(r, j) === 1) say(tr("mOne", { x: ltKeyW(k) }), "good");
  else say(tr("mPlaced", { t: ltTerm(t), b: ltKeyW(k) }), "good");
}
function ltAdd(j) {
  var r = roundOf(), w = S.w, k = r.bins[j], have = ltHave(w, j), need = ltNeed(r, j), cs = ltBinTerms(r, j).map(function (t) { return t.c; }), sum = ltSum(r, j);
  if (w.merged[j] || need < 2) return;
  if (!have) { softMiss(tr("mEmpty")); return; }
  if (have < need) { softMiss(tr("mMore", { x: ltKeyW(k) })); return; }
  w.merged[j] = true; w.refuse = null; sfx.ok();
  say(tr("mAdd", { e: ltCoef(cs), s: ltSg(sum), r: ltTerm({ c: sum, v: k }) }), "good");
}
function ltDial(v, d) { var w = S.w; w.dial[v] = clampN(w.dial[v] + d, 1, 9); sfx.tick(); }
function ltTry() {
  var r = roundOf(), w = S.w, vals = {}, gt = ltGath(r), key, o, g;
  ltLetters(r).forEach(function (v) { vals[v] = w.dial[v]; });
  key = ltKey(r, vals);
  if (w.logs.some(function (l) { return ltKey(r, l) === key; })) { softMiss(tr("mSame")); return; }
  if (w.logs.length >= 3) return;
  w.logs.push(vals); sfx.pop();
  o = ltEval(r.terms, vals); g = ltEval(gt, vals);
  if (ltUnlike(r)) { if (ltLump(r) === o) say(tr("mChance"), "info"); else say(tr("mLump", { l: ltLump(r), v: o }), "good"); }
  else say(tr("mMatch", { v: g }), "good");
}
function ltFillGather(r, w) { w.place = r.terms.map(function (t) { return r.bins.indexOf(t.v); }); w.merged = r.bins.map(function (k, j) { return ltNeed(r, j) > 1; }); w.refuse = null; w.sel = null; w.drag = null; }
function ltFillTest(r, w) {
  var S3 = [[2, 5], [3, 1], [4, 2]], ls = ltLetters(r);
  w.logs = S3.map(function (p) { var o = {}; ls.forEach(function (v, i) { o[v] = p[i]; }); return o; });
}

/* ---------------------------------------------------------------- drawing ---- */
function ltCard(g, x, y, w, h, t, o) {
  o = o || {}; var c = ltCol(t.v), gg = grp(g, o.name ? { "data-drag": o.name, style: "cursor:grab" } : {}), sz = o.sz || "xl";
  el("rect", { x: x, y: y, width: w, height: h, rx: Math.min(22, h / 2.2), fill: c[0], stroke: o.hl ? C.ink : o.good ? C.good : c[1], "stroke-width": o.hl ? 7 : 4 }, gg);
  txt(gg, ltTerm(t), x + w / 2, y + h / 2 + T[sz] * 0.35, { size: sz, anchor: "middle", fill: C.ink, maxw: w - 16, sizes: [sz, "prompt"] });
  return gg;
}
function ltBinDraw(g, r, w, j) {
  var b = LG.bins[j], k = r.bins[j], c = ltCol(k), need = ltNeed(r, j), rf = w.refuse && w.refuse.bin === j, i, slot = 0;
  el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 22, fill: "#fff", stroke: c[1], "stroke-width": 4 }, g);
  el("rect", { x: b.x + 10, y: b.y + 8, width: b.w - 20, height: 44, rx: 22, fill: c[0] }, g);
  txt(g, k === "" ? tr("binNum") : tr("binW", { x: k }), b.x + b.w / 2, b.y + 40, { size: "label", anchor: "middle", fill: C.ink, maxw: b.w - 40, sizes: ["label", "micro"] });
  if (rf) {
    el("rect", { x: b.x + 10, y: b.y + 58, width: b.w - 20, height: 100, rx: 16, fill: "#FBE5E0", stroke: C.coral, "stroke-width": 3 }, g);
    var ra = w.refuse.a, rb = w.refuse.b, rs = "prompt", sw = 56;
    while (rs !== "micro" && measure(ra, T[rs]) + measure(rb, T[rs]) + sw + 24 > b.w - 40) rs = rs === "prompt" ? "label" : "micro";
    var wa = measure(ra, T[rs]), wb = measure(rb, T[rs]), tx = b.x + b.w / 2 - (wa + wb + sw + 24) / 2;
    txt(g, ra, tx, b.y + 100, { size: rs, fill: C.coralDark });
    ltEqSym(g, tx + wa + 12 + sw / 2, b.y + 100 - T[rs] * 0.32, 32, C.coralDark, true);
    txt(g, rb, tx + wa + sw + 24, b.y + 100, { size: rs, fill: C.coralDark });
    txt(g, tr("diffL"), b.x + b.w / 2, b.y + 148, { size: "micro", anchor: "middle", weight: REG, fill: C.coralDark, maxw: b.w - 40 });
    return;
  }
  if (ltSettled(r, w, j)) {
    var cap = need === 1 ? tr("oneCard") : "(" + ltCoef(ltBinTerms(r, j).map(function (t) { return t.c; })) + ") × " + k;
    txt(g, cap, b.x + b.w / 2, b.y + 92, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: b.w - 28 });
    ltCard(g, b.x + b.w / 2 - 85, b.y + 108, 170, 50, { c: ltSum(r, j), v: k }, { sz: "label", good: true });
    return;
  }
  var cw2 = Math.floor((b.w - 28 - 12) / 2);
  for (i = 0; i < r.terms.length; i++) if (w.place[i] === j) {
    ltCard(g, b.x + 14 + (slot % 2) * (cw2 + 12), b.y + 58 + Math.floor(slot / 2) * 54, cw2, 50, r.terms[i], { sz: "label" }); slot++;
  }
}
function ltGatherDraw(g, r, w) {
  var i, dr = w.drag;
  r.bins.forEach(function (k, j) { ltBinDraw(g, r, w, j); });
  r.bins.forEach(function (k, j) {
    var a = LG.adds[j];
    bbtn(g, "add" + j, "Add", a.x, a.y, a.w, a.h, tr("addW"), function () { ltAdd(j); }, { kind: "primary", size: "prompt", disabled: S.closed || ltNeed(r, j) < 2 || !!w.merged[j] });
  });
  el("rect", { x: 44, y: 40, width: LG.LW, height: 128, rx: 22, fill: "#fff", "fill-opacity": 0.6, stroke: C.hair, "stroke-width": 3 }, g);
  LG.slots.forEach(function (s, n) { if (w.place[n] >= 0 || (dr && dr.i === n)) el("rect", { x: s.x, y: s.y, width: s.w, height: s.h, rx: 22, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "8 10" }, g); });
  for (i = 0; i < r.terms.length; i++) if (w.place[i] < 0 && !(dr && dr.i === i)) { var s = LG.slots[i]; ltCard(g, s.x, s.y, s.w, s.h, r.terms[i], { name: "card:" + i, hl: w.sel === i }); }
  if (dr) ltCard(g, dr.x - 75, dr.y - 52, 150, 104, r.terms[dr.i], { name: "card:" + dr.i, hl: true });   /* the dragged card goes LAST so nothing sits on top of it */
}
function ltTester(g, r, w, active) {
  var px = LG.px, pw = 350, lt = ltLetters(r), y = 92, ey;
  el("rect", { x: px - 14, y: 40, width: pw + 28, height: 62 + lt.length * 114 + 104 + 62, rx: 22, fill: "#fff", "fill-opacity": 0.6, stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("testerW"), px + pw / 2, 76, { size: "label", anchor: "middle", fill: C.brand, maxw: pw });
  lt.forEach(function (v) {
    stepper(g, "d" + v, px, y, pw, 104, v + " = " + w.dial[v], function () { ltDial(v, -1); }, function () { ltDial(v, 1); }, { off: !active || S.closed, minusOff: w.dial[v] <= 1, plusOff: w.dial[v] >= 9 });
    y += 114;
  });
  bbtn(g, "try", "Try", px, y, pw, 104, tr("tryW"), ltTry, { kind: "primary", size: "prompt", disabled: !active || S.closed || w.logs.length >= 3 });
  ey = y + 104 + 38;
  txt(g, tr("testsN", { n: Math.min(3, w.logs.length) }), px + pw / 2, ey, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: pw });
}
function ltTable(g, r, w) {
  var lump = ltUnlike(r), gt = ltGath(r), ws = lump ? [230, 360, 230, 190] : [260, 380, 370], xs = [], x = 44, i, k, LW = 1010;
  ws.forEach(function (c) { xs.push(x); x += c; });
  var labels = [tr("colDial"), tr("colOrig"), tr("colGath"), tr("colWrong")], sub = ["", ltExpr(r.terms), ltExpr(gt), String(ltLump(r))], subCol = [C.ink, C.ink, C.goodDark, C.coralDark];
  el("rect", { x: 44, y: 44, width: LW, height: 356, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  for (i = 0; i < ws.length; i++) {
    var cx = xs[i] + ws[i] / 2;
    if (i) el("line", { x1: xs[i], y1: 56, x2: xs[i], y2: 388, stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, labels[i], cx, i ? 78 : 100, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: ws[i] - 16 });
    if (sub[i]) txt(g, sub[i], cx, 118, { size: "label", anchor: "middle", fill: subCol[i], maxw: ws[i] - 20, sizes: ["label", "micro"] });
  }
  var ys = [138, 206, 270, 334];
  for (k = 0; k < 4; k++) {
    var vals = k === 0 ? w.dial : w.logs[k - 1], y0 = ys[k], cy = y0 + 29;
    el("rect", { x: 54, y: y0, width: LW - 20, height: 58, rx: 16, fill: k === 0 ? C.accentPale : "none", stroke: k === 0 ? C.accent : C.hair, "stroke-width": k === 0 ? 3 : 2 }, g);
    if (!vals) { for (i = 0; i < ws.length; i++) txt(g, "–", xs[i] + ws[i] / 2, cy + 11, { size: "label", anchor: "middle", weight: REG, fill: C.inkSoft }); continue; }
    var o = ltEval(r.terms, vals), gv = ltEval(gt, vals), lp = ltLump(r);
    txt(g, ltSetStr(r, vals), xs[0] + 28, cy + 11, { size: "label", fill: k === 0 ? C.accentDark : C.ink, maxw: ws[0] - 40, sizes: ["label", "micro"] });
    txt(g, String(o), xs[1] + ws[1] / 2, cy + 14, { size: "prompt", anchor: "middle", fill: C.ink });
    txt(g, String(gv), xs[2] + ws[2] / 2 - 16, cy + 14, { size: "prompt", anchor: "middle", fill: C.goodDark });
    if (o === gv) tickMark(g, xs[2] + ws[2] - 34, cy + 2, 18, C.good);
    if (lump) {
      txt(g, String(lp), xs[3] + ws[3] / 2 - 10, cy + 14, { size: "prompt", anchor: "end", fill: C.coralDark });
      ltEqSym(g, xs[3] + ws[3] / 2 + 40, cy + 1, 38, lp === o ? C.warmDark : C.coralDark, lp !== o);
    }
  }
  if (lump) txt(g, tr("wrongCap"), 52, 440, { size: "micro", weight: REG, fill: C.inkSoft, maxw: LW });
}
function ltPickBoard(g, r, w, bw) {
  var gt = ltGath(r), cx = bw / 2, cw = 170, sp = 76, tot = gt.length * cw + (gt.length - 1) * sp, x0 = cx - tot / 2, k;
  el("rect", { x: 44, y: 40, width: bw - 88, height: 112, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("colOrig"), 68, 78, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, ltExpr(r.terms), cx, 132, { size: "prompt", anchor: "middle", fill: C.ink, maxw: bw - 140, sizes: ["prompt", "label", "micro"] });
  txt(g, tr("colGath"), 68, 196, { size: "micro", weight: REG, fill: C.inkSoft });
  gt.forEach(function (t, n) {
    var xx = x0 + n * (cw + sp);
    if (n) txt(g, t.c < 0 ? "−" : "+", xx - sp / 2, 214 + 52 + 20, { size: "xl", anchor: "middle", fill: C.inkSoft });
    ltCard(g, xx, 214, cw, 104, { c: n ? Math.abs(t.c) : t.c, v: t.v }, { sz: "xl", good: S.closed });
  });
  if (w.logs.length >= 3) { tickMark(g, 76, 354, 18, C.good); txt(g, tr("testedOk"), 104, 364, { size: "micro", weight: REG, fill: C.goodDark, maxw: bw - 160 }); }
  if (ltUnlike(r) && (S.tries.pick > 0 || S.closed)) {
    var sm = ltSample(r), ey = 384;
    el("rect", { x: 44, y: ey, width: bw - 88, height: 104, rx: 18, fill: "#FBE5E0", stroke: C.coral, "stroke-width": 3 }, g);
    wrapTxt(g, tr("noteWrong", { l: ltLump(r), e: ltExpr(gt), s: ltSetStr(r, sm), v: ltEval(r.terms, sm) }), 68, ey + 40, bw - 136, { size: "micro", fill: C.coralDark, max: 2, lh: 40 });
  }
}

ENG = {
  rounds: RR,
  steps: function () { return ["gather", "test", "pick"]; },
  reset: function (r) { var d = {}; ltLetters(r).forEach(function (v) { d[v] = 1; }); return { place: r.terms.map(function () { return -1; }), merged: r.bins.map(function () { return false; }), dial: d, logs: [], refuse: null, sel: null, drag: null }; },
  task: function (r, id) {
    if (id === "gather") return tr("tGather", { e: ltExpr(r.terms) });
    if (id === "test") return tr("tTest");
    return tr("tPick", { g: ltExpr(ltGath(r)) });
  },
  say: function (r, id) { return id === "gather" ? tr("sayGather") : id === "test" ? tr("sayTest") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "gather" ? ltGatherReady(r, w) : w.logs.length >= 3; },
  judge: function () { return null; },   /* a refusal never uses a try; once every card is in and every bin added, the gathered form is the only one there is */
  reveal: function (r, id, w) { if (id === "gather") ltFillGather(r, w); if (id === "test") ltFillTest(r, w); },
  pick: function (r) {
    var all = [{ k: "no", s: tr("oNo") }, { k: "yes", s: tr("oYes") }, { k: "num", s: tr("oNum", { n: ltLump(r) }) }];
    var opts = r.ord.map(function (n) { return all[n].s; });
    return { opts: opts, ans: tr("oNo") };
  },
  truth: function (r) { return ltExpr(ltGath(r)); },
  msg: function (r, id, kind) {
    var x = ltExpr(ltGath(r));
    if (id === "gather") return kind === "right" ? tr("rGather") : kind === "ans" ? tr("ansG") : tr("missG");
    if (id === "test") return kind === "right" ? tr("rTest") : kind === "ans" ? tr("ansT") : tr("missT");
    return kind === "right" ? tr("rPick", { x: x }) : kind === "ans" ? tr("ansP", { x: x }) : tr("missP");
  },
  hints: function (r, id) {
    if (id === "gather") return [tr("hG1"), tr("hG2"), tr("hG3")];
    if (id === "test") return [tr("hT1"), tr("hT2"), tr("hT3")];
    return [tr("hP1"), tr("hP2"), tr("hP3")];
  },
  working: function (r) {
    var out = [];
    r.bins.forEach(function (k, j) {
      if (ltNeed(r, j) < 2) return;
      var ts = ltBinTerms(r, j);
      out.push(ltExpr(ts) + " = (" + ltCoef(ts.map(function (t) { return t.c; })) + ") × " + k + " = " + ltTerm({ c: ltSum(r, j), v: k }));
    });
    if (!out.length) { var gt = ltGath(r); out.push(tr("wUnlike", { a: ltTerm(gt[0]), b: ltTerm(gt[1]) })); }
    else out.push(tr("w1"));
    out.push(tr("w2"));
    return out;
  },
  snap: function (r, w, id) {
    var o = { placed: w.place.map(function (p, i) { return p >= 0 ? { card: ltTerm(r.terms[i]), bin: r.bins[p] || "number" } : null; }), binsAdded: w.merged.slice(), testsLogged: w.logs.length, dial: w.dial };
    if (ltGatherReady(r, w)) o.gathered = ltExpr(ltGath(r));
    return o;
  },
  solve: function (r, id, w) { if (id === "gather") ltFillGather(r, w); if (id === "test") ltFillTest(r, w); },
  wrong: function (r, id, w) {   /* drop the first loose card into a bin that is not its own: the bin must refuse */
    if (id !== "gather") return;
    var i, j; for (i = 0; i < r.terms.length; i++) if (w.place[i] < 0) break;
    if (i >= r.terms.length) return;
    for (j = 0; j < r.bins.length; j++) if (r.bins[j] !== r.terms[i].v) break;
    ltDrop(i, j);
  },
  introArt: function (g, x, y, w, h) { [ltT(5, "c"), ltT(3, "c"), ltT(-4, "n")].forEach(function (t, i) { ltCard(g, x + w / 2 - 270 + i * 190, y + h / 2 - 52, 170, 104, t, {}); }); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, j, d;
    if (stepId() !== "gather") return;
    if (kind === "down") {
      if (name.indexOf("card:") === 0) { var i = +name.slice(5); if (w.place[i] < 0) { w.drag = { i: i, x: x, y: y }; w.refuse = null; } }
    } else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } }
    else {
      d = w.drag; w.drag = null;
      if (d && kind === "up") {
        if (moved) { j = ltBinAt(x, y); if (j >= 0) ltDrop(d.i, j); }
        else { w.sel = w.sel === d.i ? null : d.i; if (w.sel != null) say(tr("mSel"), "info"); }
      } else if (kind === "up" && !moved && name === "" && w.sel != null) {
        j = ltBinAt(x, y); if (j >= 0) ltDrop(w.sel, j); else w.sel = null;
      }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (isPick(id)) { ltPickBoard(g, r, w, bw); return; }
    ltLayout(bw, r);
    if (id === "gather") ltGatherDraw(g, r, w); else ltTable(g, r, w);
    ltTester(g, r, w, id === "test");
  },
  geo: function () { return { step: stepId(), slots: LG.slots, bins: LG.bins, adds: LG.adds, place: S.w.place, merged: S.w.merged, dial: S.w.dial, logs: S.w.logs.length }; },
  pillKeys: {
    sayGather: 0, sayTest: 0, sayPick: 0, mSel: 0, mPlaced: { t: "−4n", b: "n" }, mRefuse: { a: "number", b: "c" }, mMore: { x: "number" }, mEmpty: 0, mAdd: { e: "−2 + 5", s: "3", r: "3b" },
    mAllAdd: 0, mAllCheck: 0, mOne: { x: "number" }, mMatch: { v: 100 }, mLump: { l: 29, v: 100 }, mChance: 0, mSame: 0,
    rGather: 0, rTest: 0, rPick: { x: "5a + 3b + 3" }, missG: 0, missT: 0, missP: 0, ansG: 0, ansT: 0, ansP: { x: "5a + 3b + 3" },
    hG1: 0, hG2: 0, hG3: 0, hT1: 0, hT2: 0, hT3: 0, hP1: 0, hP2: 0, hP3: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "like_term_gatherer" });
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
