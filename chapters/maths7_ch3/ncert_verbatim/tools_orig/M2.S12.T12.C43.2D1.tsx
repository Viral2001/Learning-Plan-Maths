// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch3_viral_newtools/class7_ch3_place_chart_to_decimal_writer.html ("Place Chart to Decimal Writer", M2.S12.T12.C43.2D1; the HTML's own id was class7_ch3_place_chart_to_decimal_writer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S12.T12.C43.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Place Chart to Decimal Writer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Place Chart to Decimal Writer"></svg>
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
/* Place Chart to Decimal Writer · M2.S12.T12.C43.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 3 A Peek Beyond the Point.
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
var TOOL_ID = "M2.S12.T12.C43.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch3:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Place Chart to Decimal Writer
// KEY: place_chart_to_decimal_writer
// PICS: hero_chart

/* NCERT Ganita Prakash Grade 7 ch 3 "A Peek Beyond the Point", decimal notation (slot M2.S12.T12.C43.2D1).
   Learning object: the PLACE CHART. A decimal is the place value chart written without its headings: the child drops each digit into its column
   (a zero in every empty column between digits), puts the decimal point after the Units column, reads the chart back and says it aloud.
   Every quantity is an exact integer count of thousandths (no floating point); the numeral is formatted from that integer. */
Object.assign(STR, {
  title: ["Place Chart to Decimal Writer", "स्थान तालिका से दशमलव लिखो", "સ્થાન કોષ્ટકથી દશાંશ લખો"],
  blurb: ["Drop digits into the place chart. Add the point.", "अंक तालिका में रखो। बिंदु लगाओ।", "અંક કોષ્ટકમાં મૂકો. ચિહ્ન લગાવો."],
  finishTitle: ["Decimals written from the place chart", "स्थान तालिका से लिखे दशमलव", "સ્થાન કોષ્ટકથી લખેલા દશાંશ"],
  /* the columns */
  cH: ["Hundreds", "सैकड़ा", "સો"], cT: ["Tens", "दहाई", "દશક"], cU: ["Units", "इकाई", "એકમ"],
  cTe: ["Tenths", "दसवाँ भाग", "દશમો ભાગ"], cHu: ["Hundredths", "सौवाँ भाग", "સોમો ભાગ"], cTh: ["Thousandths", "हज़ारवाँ भाग", "હજારમો ભાગ"],
  point: ["point", "दशमलव", "દશાંશ"],
  /* tasks */
  tBuild: ["Write {q} in the chart.", "{q} को तालिका में लिखो।", "{q} ને કોષ્ટકમાં લખો."],
  tMixed: ["Write each mixed number in the chart.", "हर मिश्र संख्या को तालिका में लिखो।", "દરેક મિશ્ર સંખ્યા કોષ્ટકમાં લખો."],
  /* the pill: what to do now */
  sayBuild: ["Fill the columns, then add the point.", "खाने भरो, फिर बिंदु लगाओ।", "ખાનાં ભરો, પછી ચિહ્ન મૂકો."],
  sayPick: ["Look at the chart. Pick an answer.", "तालिका देखो। उत्तर चुनो।", "કોષ્ટક જુઓ. જવાબ પસંદ કરો."],
  /* refused actions and misses */
  mSel: ["Tap a column first.", "पहले एक खाना चुनो।", "પહેલાં એક ખાનું પસંદ કરો."],
  mPtKey: ["Drag the point into the chart.", "बिंदु को तालिका में खींचो।", "ચિહ્નને કોષ્ટકમાં ખેંચો."],
  mZero: ["Put a zero in {c}.", "{c} में शून्य रखो।", "{c} માં શૂન્ય મૂકો."],
  mExtra: ["Leave {c} empty.", "{c} खाली रहने दो।", "{c} ખાલી રહેવા દો."],
  mEmpty: ["{c} needs a digit.", "{c} में अंक चाहिए।", "{c} માં અંક જોઈએ."],
  mDigit: ["Check the digit in {c}.", "{c} का अंक जाँचो।", "{c} નો અંક તપાસો."],
  mPt: ["A point there makes {d} read as tenths.", "वहाँ बिंदु से {d} दसवाँ भाग पढ़ा जाता है।", "ત્યાં ચિહ્નથી {d} દશમો ભાગ વંચાય છે."],
  mPtNone: ["No digit comes after your point.", "तुम्हारे बिंदु के बाद कोई अंक नहीं।", "તમારા ચિહ્ન પછી કોઈ અંક નથી."],
  rBuild: ["Right! {s}.", "सही! {s}।", "સાચું! {s}."],
  ansBuild: ["Here it is: {n}.", "यह रहा: {n}।", "આ રહ્યું: {n}."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* the five question cards */
  qRead: ["How do we say the digits after the point in 2.35?", "2.35 में दशमलव के बाद के अंक कैसे बोलते हैं?", "2.35 માં દશાંશ પછીના અંક કેવી રીતે બોલાય?"],
  oRd1: ["thirty-five", "पैंतीस", "પાંત્રીસ"], oRd2: ["three, five", "तीन, पाँच", "ત્રણ, પાંચ"], oRd3: ["three hundred five", "तीन सौ पाँच", "ત્રણસો પાંચ"],
  rRead: ["Right! Say each digit on its own.", "सही! हर अंक अलग बोलो।", "સાચું! દરેક અંક અલગ બોલો."],
  mRead: ["Each digit after the point stands alone.", "बिंदु के बाद हर अंक अलग होता है।", "ચિહ્ન પછી દરેક અંક અલગ હોય છે."],
  hRd1: ["Look at the digits after the point.", "दशमलव के बाद के अंक देखो।", "દશાંશ પછીના અંક જુઓ."],
  hRd2: ["Say each of them, one at a time.", "हर अंक एक-एक करके बोलो।", "દરેક અંક એક-એક કરીને બોલો."],
  hRd3: ["2.35 is two point, then 3, then 5.", "2.35: दो दशमलव, फिर 3, फिर 5।", "2.35: બે દશાંશ, પછી 3, પછી 5."],
  qZero: ["Why is there a 0 in the Units column of 10.5?", "10.5 के इकाई खाने में 0 क्यों है?", "10.5 ના એકમ ખાનામાં 0 કેમ છે?"],
  oZe1: ["It makes it bigger", "यह संख्या बड़ी करता है", "તે સંખ્યા મોટી કરે છે"], oZe2: ["There are no ones", "कोई इकाई नहीं है", "કોઈ એકમ નથી"], oZe3: ["It marks the point", "यह बिंदु दिखाता है", "તે ચિહ્ન બતાવે છે"],
  rZero: ["Right! A zero holds the empty place.", "सही! शून्य खाली जगह भरता है।", "સાચું! શૂન્ય ખાલી જગ્યા ભરે છે."],
  mZeroP: ["Look at the Units column again.", "इकाई का खाना फिर देखो।", "એકમનું ખાનું ફરી જુઓ."],
  hZe1: ["Look at the Units column. How many ones?", "इकाई का खाना देखो। कितनी इकाई?", "એકમનું ખાનું જુઓ. કેટલા એકમ?"],
  hZe2: ["A zero fills a column with nothing in it.", "शून्य खाली खाने को भरता है।", "શૂન્ય ખાલી ખાનાને ભરે છે."],
  hZe3: ["10.5 is 1 ten, 0 ones and 5 tenths.", "10.5 = 1 दहाई, 0 इकाई, 5 दसवें भाग।", "10.5 = 1 દશક, 0 એકમ, 5 દશમા ભાગ."],
  qSix: ["What does the 6 in 4.06 stand for?", "4.06 में 6 क्या बताता है?", "4.06 માં 6 શું બતાવે છે?"],
  oSx1: ["6 tenths", "6 दसवें भाग", "6 દશમા ભાગ"], oSx2: ["6 hundredths", "6 सौवें भाग", "6 સોમા ભાગ"], oSx3: ["6 ones", "6 इकाई", "6 એકમ"],
  rSix: ["Right! The 6 sits in Hundredths.", "सही! 6 सौवें भाग के खाने में है।", "સાચું! 6 સોમા ભાગના ખાનામાં છે."],
  mSix: ["Not that one. Check its column heading.", "वह नहीं। खाने का शीर्षक जाँचो।", "એ નહીં. ખાનાનું શીર્ષક તપાસો."],
  hSx1: ["Find the column the 6 sits in.", "देखो 6 किस खाने में है।", "જુઓ 6 કયા ખાનામાં છે."],
  hSx2: ["Read the heading above that column.", "उस खाने का शीर्षक पढ़ो।", "તે ખાનાનું શીર્ષક વાંચો."],
  hSx3: ["The 6 is two places after the point.", "6 दशमलव के बाद दूसरे स्थान पर है।", "6 દશાંશ પછી બીજા સ્થાને છે."],
  qAfter: ["Which digits come after the point in 101.01?", "101.01 में दशमलव के बाद कौन-से अंक हैं?", "101.01 માં દશાંશ પછી કયા અંક છે?"],
  oAf1: ["one", "एक", "એક"], oAf2: ["zero, one", "शून्य, एक", "શૂન્ય, એક"], oAf3: ["zero, zero, one", "शून्य, शून्य, एक", "શૂન્ય, શૂન્ય, એક"],
  rAfter: ["Right! Keep the zero. Say each digit.", "सही! शून्य रखो। हर अंक बोलो।", "સાચું! શૂન્ય રાખો. દરેક અંક બોલો."],
  mAfter: ["Check each column after the point.", "बिंदु के बाद का हर खाना जाँचो।", "ચિહ્ન પછીનું દરેક ખાનું તપાસો."],
  hAf1: ["Look at the columns right of the point.", "बिंदु के दाईं ओर के खाने देखो।", "ચિહ્નની જમણી બાજુનાં ખાનાં જુઓ."],
  hAf2: ["Do not skip the zero in Tenths.", "दसवाँ भाग का शून्य मत छोड़ो।", "દશમા ભાગનું શૂન્ય ન છોડો."],
  hAf3: ["Tenths is 0 and Hundredths is 1.", "दसवाँ भाग 0, सौवाँ भाग 1।", "દશમો ભાગ 0, સોમો ભાગ 1."],
  qWhat: ["Both use the digits 2, 3, 4. What is different?", "दोनों में अंक 2, 3, 4 हैं। क्या अलग है?", "બંનેમાં અંક 2, 3, 4 છે. શું અલગ છે?"],
  oWh1: ["The digits", "अंक", "અંક"], oWh2: ["Where they sit", "वे कहाँ बैठते हैं", "તેઓ ક્યાં બેસે છે"], oWh3: ["Nothing", "कुछ नहीं", "કંઈ નહીં"],
  rWhat: ["Right! The columns change the value.", "सही! खाने बदलने से मान बदलता है।", "સાચું! ખાનાં બદલાતાં કિંમત બદલાય છે."],
  mWhat: ["Look at the digits. Are they the same?", "अंक देखो। क्या वे एक-से हैं?", "અંક જુઓ. શું તે સરખા છે?"],
  hWh1: ["Compare the two charts column by column.", "दोनों तालिकाएँ खाने-दर-खाने मिलाओ।", "બંને કોષ્ટક ખાના પ્રમાણે સરખાવો."],
  hWh2: ["Look at where the last digit 4 sits.", "अंतिम अंक 4 कहाँ है, देखो।", "છેલ્લો અંક 4 ક્યાં છે તે જુઓ."],
  hWh3: ["4 is in Tenths, then in Hundredths.", "4 पहले दसवाँ भाग में, फिर सौवाँ भाग में।", "4 પહેલાં દશમા ભાગમાં, પછી સોમા ભાગમાં."],
  /* hints for a build step: orienting -> strategic -> specific */
  hB1: ["Which columns are used? Which are empty?", "कौन-से खाने भरे हैं? कौन-से खाली?", "કયાં ખાનાં ભરેલાં છે? કયાં ખાલી?"],
  hB2: ["Empty column between digits? Write a zero.", "अंकों के बीच खाली खाना? शून्य लिखो।", "અંકો વચ્ચે ખાલી ખાનું? શૂન્ય લખો."],
  hB3: ["The point goes just after Units.", "बिंदु इकाई के ठीक बाद आता है।", "ચિહ્ન એકમ પછી તરત આવે છે."],
  /* board words and the working */
  reads: ["Chart reads:", "तालिका पढ़ती है:", "કોષ્ટક વાંચે છે:"], afterPt: ["After the point:", "दशमलव के बाद:", "દશાંશ પછી:"],
  wLine: ["{n} = {q}", "{n} = {q}", "{n} = {q}"],
  wSay: ["Say it: {s}.", "ऐसे बोलो: {s}।", "આમ બોલો: {s}."],
  wZero: ["Each empty column between digits gets a zero.", "अंकों के बीच के हर खाली खाने में शून्य आता है।", "અંકો વચ્ચેના દરેક ખાલી ખાનામાં શૂન્ય આવે છે."],
  wPoint: ["The point goes right after the Units column.", "बिंदु इकाई के खाने के ठीक बाद आता है।", "ચિહ્ન એકમના ખાના પછી તરત આવે છે."]
});

/* ---------------------------------------------------------------- the mathematics: exact integer counts of thousandths */
var COLK = ["cH", "cT", "cU", "cTe", "cHu", "cTh"], PVAL = ["100", "10", "1", "1/10", "1/100", "1/1000"], PTAT = 3;   /* the point belongs after column 3 (Units is column 2) */
var DIGW = [["zero", "शून्य", "શૂન્ય"], ["one", "एक", "એક"], ["two", "दो", "બે"], ["three", "तीन", "ત્રણ"], ["four", "चार", "ચાર"], ["five", "पाँच", "પાંચ"], ["six", "छह", "છ"], ["seven", "सात", "સાત"], ["eight", "आठ", "આઠ"], ["nine", "नौ", "નવ"]];
var INTW = { "2": ["two", "दो", "બે"], "4": ["four", "चार", "ચાર"], "7": ["seven", "सात", "સાત"], "10": ["ten", "दस", "દસ"], "23": ["twenty-three", "तेईस", "ત્રેવીસ"], "101": ["one hundred one", "एक सौ एक", "એકસો એક"] };
function wd(a) { return a[LI[lang]] || a[0]; }
function numStr(v) { var f = ("00" + (v % 1000)).slice(-3).replace(/0+$/, ""); return String(Math.floor(v / 1000)) + (f ? "." + f : ""); }
function cellsOf(v) {   /* the six cells of the chart for v thousandths: "" before the first digit and after the last, "0" for every empty column between digits */
  var d = [], i, first = 2, last = 2;
  for (i = 0; i < 6; i++) d.push(Math.floor(v / Math.pow(10, 5 - i)) % 10);
  for (i = 5; i >= 0; i--) if (d[i]) { first = Math.min(first, i); last = Math.max(last, i); }
  return d.map(function (x, j) { return j < first || j > last ? "" : String(x); });
}
function spoken(n) {
  var p = n.split("."), s = INTW[p[0]] ? wd(INTW[p[0]]) : p[0].split("").map(function (c) { return wd(DIGW[+c]); }).join(" ");
  return p[1] ? s + " " + tr("point") + " " + p[1].split("").map(function (c) { return wd(DIGW[+c]); }).join(" ") : s;
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function Q(parts, d, mix) {   /* parts = [count, k] meaning count units of 10^-k (k: -2 hundreds, -1 tens, 0 ones, 1 tenths, 2 hundredths, 3 thousandths) */
  var v = 0; parts.forEach(function (p) { v += p[0] * Math.pow(10, 3 - p[1]); });
  return { v: v, d: d, mix: mix || null, cells: cellsOf(v), n: numStr(v) };
}
function qdesc(q) { return wd(q.d); }
var Q1 = Q([[2, 0], [3, 1], [5, 2]], ["2 ones, 3 tenths and 5 hundredths", "2 इकाई, 3 दसवें भाग और 5 सौवें भाग", "2 એકમ, 3 દશમા ભાગ અને 5 સોમા ભાગ"]),
  Q2 = Q([[1, -1], [5, 1]], ["1 ten and 5 tenths", "1 दहाई और 5 दसवें भाग", "1 દશક અને 5 દશમા ભાગ"]),
  Q3 = Q([[4, 0], [6, 2]], ["4 ones and 6 hundredths", "4 इकाई और 6 सौवें भाग", "4 એકમ અને 6 સોમા ભાગ"]),
  Q4 = Q([[1, -2], [1, 0], [1, 2]], ["1 hundred, 1 one and 1 hundredth", "1 सैकड़ा, 1 इकाई और 1 सौवाँ भाग", "1 સો, 1 એકમ અને 1 સોમો ભાગ"]),
  Q5a = Q([[234, 1]], ["234 tenths", "234 दसवें भाग", "234 દશમા ભાગ"]), Q5b = Q([[234, 2]], ["234 hundredths", "234 सौवें भाग", "234 સોમા ભાગ"]),
  Q6a = Q([[2, 0], [1, 2]], ["2 ones and 1 hundredth", "2 इकाई और 1 सौवाँ भाग", "2 એકમ અને 1 સોમો ભાગ"], "2 1/100"),
  Q6b = Q([[4, 0], [1, 1]], ["4 ones and 1 tenth", "4 इकाई और 1 दसवाँ भाग", "4 એકમ અને 1 દશમો ભાગ"], "4 1/10"),
  Q6c = Q([[7, 0], [7, 3]], ["7 ones and 7 thousandths", "7 इकाई और 7 हज़ारवें भाग", "7 એકમ અને 7 હજારમા ભાગ"], "7 7/1000");
(function () {   /* self-check: a failure shows on the page (the shell's error box) instead of a silently wrong card */
  var want = [[Q1, "2.35"], [Q2, "10.5"], [Q3, "4.06"], [Q4, "101.01"], [Q5a, "23.4"], [Q5b, "2.34"], [Q6a, "2.01"], [Q6b, "4.1"], [Q6c, "7.007"]];
  want.forEach(function (x) { if (x[0].n !== x[1]) throw new Error("quantity " + x[1] + " came out " + x[0].n); });
  if (Q4.cells.join("|") !== "1|0|1|0|1|" || Q2.cells.join("|") !== "|1|0|5||" || Q6c.cells.join("|") !== "||7|0|0|7") throw new Error("cells");
})();

var PK = {   /* the five question cards: question key, correct option key, options in the order shown, right / miss messages, three hints */
  pickRead: { q: "qRead", a: "oRd2", o: ["oRd1", "oRd2", "oRd3"], ok: "rRead", no: "mRead", h: ["hRd1", "hRd2", "hRd3"] },
  pickZero: { q: "qZero", a: "oZe2", o: ["oZe1", "oZe2", "oZe3"], ok: "rZero", no: "mZeroP", h: ["hZe1", "hZe2", "hZe3"] },
  pickSix: { q: "qSix", a: "oSx2", o: ["oSx1", "oSx2", "oSx3"], ok: "rSix", no: "mSix", h: ["hSx1", "hSx2", "hSx3"] },
  pickAfter: { q: "qAfter", a: "oAf2", o: ["oAf1", "oAf2", "oAf3"], ok: "rAfter", no: "mAfter", h: ["hAf1", "hAf2", "hAf3"] },
  pickWhat: { q: "qWhat", a: "oWh2", o: ["oWh1", "oWh2", "oWh3"], ok: "rWhat", no: "mWhat", h: ["hWh1", "hWh2", "hWh3"] }
};
var RR = [
  { steps: ["build", "pickRead"], q: [Q1] },
  { steps: ["build", "pickZero"], q: [Q2] },
  { steps: ["build", "pickSix"], q: [Q3] },
  { steps: ["build", "pickAfter"], q: [Q4] },
  { steps: ["build", "build2", "pickWhat"], q: [Q5a, Q5b] },
  { steps: ["build", "build2", "build3"], q: [Q6a, Q6b, Q6c], mixed: true }
];
function qiOf(id) { return id === "build" ? 0 : id === "build2" ? 1 : 2; }
function curQ() { var id = stepId(); return roundOf().q[isPick(id) ? 0 : qiOf(id)]; }
function newB() { return { c: ["", "", "", "", "", ""], p: -1 }; }
function filled(b) { return b.c.filter(function (x) { return x !== ""; }).length; }
function readsOf(b) {   /* the numeral as WRITTEN: the digits left of the point, the point, the digits right of it (an empty column writes nothing) */
  var L = "", R2 = "", i;
  for (i = 0; i < 6; i++) if (b.c[i] !== "") { if (b.p >= 1 && i >= b.p) R2 += b.c[i]; else L += b.c[i]; }
  return { n: b.p >= 1 ? (L || "0") + (R2 ? "." + R2 : "") : L, right: R2 };
}
function judgeB(q, b) {
  var i, e, c;
  for (i = 0; i < 6; i++) {
    e = q.cells[i]; c = b.c[i]; if (e === c) continue;
    if (e === "") return { k: "extra", c: i };
    if (c === "") return { k: e === "0" ? "zero" : "empty", c: i };
    return { k: "digit", c: i };
  }
  if (b.p !== PTAT) { for (i = Math.max(0, b.p); i < 6; i++) if (b.c[i] !== "") return { k: "pt", d: b.c[i] }; return { k: "ptn" }; }
  return null;
}
function nudge(text) { sfx.miss(); say(text, "miss"); }
function writeCell(w, b, c, d) { b.c[c] = d; w.sel = Math.min(5, c + 1); w.fx = { c: c, t: now() }; sfx.pop(); }
function setPoint(w, b, k) { if (b.p === k) { b.p = -1; sfx.tick(); } else { b.p = k; w.fx = { pt: 1, t: now() }; sfx.pop(); } }
function eraseKey() {
  var w = S.w, b = w.b[qiOf(stepId())], c = w.sel;
  if (c >= 0 && b.c[c] !== "") b.c[c] = "";
  else { for (c = 5; c >= 0 && b.c[c] === ""; c--); if (c >= 0) { b.c[c] = ""; w.sel = c; } }
  sfx.tick();
}
function inBand(y) { return y >= GEO.cellsY - 60 && y <= GEO.cellsY + GEO.cellH + 60; }
function bndX(k) { return 44 + k * GEO.pitch; }
function cellAt(x, y) { if (!inBand(y) || x < 44 || x > GEO.bw - 44) return -1; return Math.max(0, Math.min(5, Math.floor((x - 44) / GEO.pitch))); }
function bndAt(x, y, tol) { var k, best = -1; if (!inBand(y)) return -1; for (k = 1; k <= 5; k++) if (Math.abs(x - bndX(k)) <= tol) best = k; return best; }
function dropKey(w, b, k, x, y) {
  if (k === "pt") { var bk = bndAt(x, y, 80); if (bk > 0) setPoint(w, b, bk); return; }
  var c = cellAt(x, y); if (c >= 0) writeCell(w, b, c, k);
}
function tapKey(w, b, k) {
  if (k === "pt") { nudge(tr("mPtKey")); return; }
  if (w.sel < 0) { nudge(tr("mSel")); return; }
  writeCell(w, b, w.sel, k);
}
function tapBoard(w, b, x, y) {
  var bk = bndAt(x, y, 50), c;
  if (bk > 0 && y >= GEO.cellsY - 20 && y <= GEO.cellsY + GEO.cellH + 20) { setPoint(w, b, bk); return; }
  c = cellAt(x, y); if (c < 0 || y < GEO.cellsY - 20 || y > GEO.cellsY + GEO.cellH + 20) return;
  if (w.sel === c && b.c[c] !== "") b.c[c] = ""; else w.sel = c;
  sfx.tick();
}

/* ---------------------------------------------------------------- drawing */
var GEO = {};
function headCol(g, c, cx, yb, maxw) {
  var s = tr(COLK[c]), col = c < 3 ? C.accentDark : C.coralDark, p = s.split(" "), h;
  if (p.length < 2 || measure(s, T.micro) <= maxw) { txt(g, s, cx, yb, { size: "micro", anchor: "middle", fill: col, maxw: maxw }); return; }
  h = Math.ceil(p.length / 2);
  txt(g, p.slice(0, h).join(" "), cx, yb - 38, { size: "micro", anchor: "middle", fill: col, maxw: maxw });
  txt(g, p.slice(h).join(" "), cx, yb, { size: "micro", anchor: "middle", fill: col, maxw: maxw });
}
function mixedNum(g, s, cx, cy, fill) {   /* "2 1/100" drawn as a whole number beside a real stacked fraction, with room for both lines */
  var m = /^(\d+) (\d+)\/(\d+)$/.exec(s), ww = measure(m[1], T.xl), fw = Math.max(measure(m[2], T.micro), measure(m[3], T.micro)) + 16, x0 = cx - (ww + 14 + fw) / 2, fx = x0 + ww + 14 + fw / 2;
  txt(g, m[1], x0 + ww / 2, cy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: fill });
  txt(g, m[2], fx, cy - 7, { size: "micro", anchor: "middle", fill: fill });
  el("line", { x1: fx - fw / 2, x2: fx + fw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": 3, "stroke-linecap": "round" }, g);
  txt(g, m[3], fx, cy + 32, { size: "micro", anchor: "middle", fill: fill });
}
function pointMark(g, cx, cy, anim) {
  var pg = grp(g, anim ? { class: "np-pop", style: anim } : {});
  el("circle", { cx: cx, cy: cy, r: 22, fill: "#fff", "fill-opacity": 0.92 }, pg); el("circle", { cx: cx, cy: cy, r: 13, fill: C.ink }, pg);
}
function miniRow(g, x0, pitch, cwid, y, ch, cells, p, fs) {   /* a read-only chart row (the finished chart) with its point */
  var c;
  for (c = 0; c < 6; c++) {
    var x = x0 + c * pitch + (pitch - cwid) / 2, f = cells[c] !== "";
    el("rect", { x: x, y: y, width: cwid, height: ch, rx: 16, fill: f ? "#fff" : (c < 3 ? "#F3F7FC" : "#FFF9EA"), stroke: f ? (c < 3 ? C.accentLight : C.warm) : C.hair, "stroke-width": 3, "stroke-dasharray": f ? null : "9 8" }, g);
    if (f) { var t = txt(g, cells[c], x + cwid / 2, y + ch / 2 + fs * 0.35, { size: "xl", anchor: "middle", fill: C.ink }); t.setAttribute("font-size", fs); }
  }
  if (p > 0) pointMark(g, x0 + p * pitch, y + ch - 22, null);
}
function drawBuild(g, bw, bh, r, w, qi) {
  var q = r.q[qi], b = w.b[qi], pitch = (bw - 88) / 6, cwid = pitch - 30, trayY = bh - 150, cellsY = trayY - 190, ch = 104, c, k, i;
  GEO = { bw: bw, bh: bh, pitch: pitch, cw: cwid, cellsY: cellsY, cellH: ch, trayY: trayY, id: stepId(), qi: qi };
  /* top row: the mixed number as a stacked fraction (a mixed round), and the quantities already written */
  var tx = 44;
  if (r.mixed) {
    el("rect", { x: 44, y: 30, width: 260, height: 94, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    mixedNum(g, q.mix, 44 + 130, 77, C.ink); tx = 44 + 260 + 26;
  }
  for (i = 0; i < qi; i++) { var tw = measure(r.q[i].n, T.label) + 40; chip(g, tx + tw / 2, 75, r.q[i].n, { size: "label", h: 56, minw: 140, fill: C.goodPale, stroke: C.good, ink: C.goodDark }); tx += Math.max(140, tw) + 14; }
  /* headings, cells */
  for (c = 0; c < 6; c++) headCol(g, c, 44 + c * pitch + pitch / 2, cellsY - 14, pitch - 14);
  for (c = 0; c < 6; c++) {
    var x = 44 + c * pitch + 15, f = b.c[c] !== "", sel = w.sel === c && !S.closed, pop = w.fx && w.fx.c === c ? anim(w.fx.t, 500) : null;
    el("rect", { x: x, y: cellsY, width: cwid, height: ch, rx: 18, fill: f ? (S.closed ? C.goodPale : "#fff") : (c < 3 ? "#F3F7FC" : "#FFF9EA"),
      stroke: sel ? C.purple : f ? (S.closed ? C.good : c < 3 ? C.accentLight : C.warm) : C.hair, "stroke-width": sel ? 6 : 3, "stroke-dasharray": f || sel ? null : "9 8" }, g);
    if (f) { var dg = grp(g, pop ? { class: "np-pop", style: pop } : {}); txt(dg, b.c[c], x + cwid / 2, cellsY + ch / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: S.closed ? C.goodDark : C.ink }); }
  }
  /* the point: faint sockets between the columns, the placed point on top of its socket */
  var nb = w.dr && w.dr.k === "pt" ? bndAt(w.dr.x, w.dr.y, 80) : -1;
  for (k = 1; k <= 5; k++) {
    if (b.p === k) pointMark(g, bndX(k), cellsY + ch - 22, w.fx && w.fx.pt ? anim(w.fx.t, 500) : null);
    else el("circle", { cx: bndX(k), cy: cellsY + ch - 22, r: nb === k ? 17 : 10, fill: "none", stroke: nb === k ? C.purple : "#C9C2B0", "stroke-width": nb === k ? 5 : 4, "stroke-dasharray": nb === k ? null : "3 7", "stroke-linecap": "round" }, g);
  }
  /* the read-out: the numeral as written, and the digits after the point said one by one */
  var rd = readsOf(b), ry = trayY - 30;
  txt(g, tr("reads") + " " + (rd.n || "–"), 44, ry, { size: "prompt", fill: C.ink, maxw: 560, sizes: ["prompt", "label", "micro"] });
  if (rd.right) txt(g, tr("afterPt") + " " + rd.right.split("").join(", "), bw - 44, ry, { size: "label", anchor: "end", fill: C.inkSoft, weight: REG, maxw: bw - 44 - 680, sizes: ["label", "micro"] });
  /* the digit tray: ten digit cards, the point, and an eraser; every key is a >= 104 target */
  var tp = (bw - 88) / 12, kw = tp - 8, keys = ["0", "1", "2", "3", "4", "5", "6", "7", "8", "9", "pt"];
  GEO.keys = {};
  keys.forEach(function (key, n) {
    var kx = 44 + n * tp + 4; GEO.keys[key] = [kx + kw / 2, trayY + ch / 2];
    var kg = S.closed ? grp(g, { opacity: 0.42 }) : grp(g, { "data-drag": "k" + key, style: "cursor:grab" }), held = w.dr && w.dr.k === key;
    el("rect", { x: kx, y: trayY, width: kw, height: ch, rx: 20, fill: key === "pt" ? C.warmPale : "#fff", stroke: key === "pt" ? C.warm : C.hair, "stroke-width": 3, opacity: held ? 0.4 : 1 }, kg);
    if (key === "pt") el("circle", { cx: kx + kw / 2, cy: trayY + ch / 2, r: 14, fill: C.ink }, kg);
    else txt(kg, key, kx + kw / 2, trayY + ch / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
  });
  GEO.keys.back = [44 + 11 * tp + 4 + kw / 2, trayY + ch / 2];
  mkIconBtn(g, "k:back", "erase", 44 + 11 * tp + 4, trayY, kw, ch, function (gg, cx, cy, col) {
    el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
    el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
  }, null, eraseKey, { kind: "ghost", disabled: S.closed });
  /* the card being dragged goes LAST */
  if (w.dr) {
    var gg2 = grp(g, { "pointer-events": "none", opacity: 0.9 });
    el("rect", { x: w.dr.x - kw / 2, y: w.dr.y - ch / 2, width: kw, height: ch, rx: 20, fill: w.dr.k === "pt" ? C.warmPale : "#fff", stroke: C.purple, "stroke-width": 5, filter: "url(#fCard)" }, gg2);
    if (w.dr.k === "pt") el("circle", { cx: w.dr.x, cy: w.dr.y, r: 14, fill: C.ink }, gg2); else txt(gg2, w.dr.k, w.dr.x, w.dr.y + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
  }
}
function drawPick(g, bw, bh, r) {   /* the finished chart(s) of this round, read-only, under the place values written as numbers */
  var n = r.q.length, pitch = (bw - 88) / 6, cwid = pitch - 24, ch = 104, c, y0, i;
  GEO = { id: stepId() };
  PVAL.forEach(function (s, c2) {
    var cx = 44 + c2 * pitch + pitch / 2, col = c2 < 3 ? C.accentDark : C.coralDark;
    if (s.indexOf("/") > 0) {   /* a stacked fraction with room for both lines (the shell's frac() is tighter than the collision check allows at this size) */
      var pp = s.split("/"), bwid = measure(pp[1], T.micro) + 16;
      txt(g, pp[0], cx, 58, { size: "micro", anchor: "middle", fill: col }); el("line", { x1: cx - bwid / 2, x2: cx + bwid / 2, y1: 68, y2: 68, stroke: col, "stroke-width": 3, "stroke-linecap": "round" }, g);
      txt(g, pp[1], cx, 106, { size: "micro", anchor: "middle", fill: col });
    } else txt(g, s, cx, 70 + 11, { size: "label", anchor: "middle", fill: col });
  });
  for (i = 0; i < n; i++) {
    y0 = n === 1 ? Math.max(150, (bh - ch) / 2 + 30) : 176 + i * 172;
    if (n > 1) chip(g, 44 + (measure(qdesc(r.q[i]), T.micro) + 34) / 2, y0 - 30, qdesc(r.q[i]), { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
    miniRow(g, 44, pitch, cwid, y0, ch, r.q[i].cells, PTAT, T.xl);
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { b: r.q.map(newB), sel: -1, dr: null, fx: null }; },
  onStep: function (r, id, w) { w.sel = -1; w.dr = null; w.fx = null; },
  task: function (r, id) { return isPick(id) ? tr(PK[id].q) : r.mixed ? tr("tMixed") : tr("tBuild", { q: qdesc(r.q[qiOf(id)]) }); },
  say: function (r, id) { return isPick(id) ? tr("sayPick") : tr("sayBuild"); },
  ready: function (r, id, w) { var b = w.b[qiOf(id)]; return filled(b) >= 1 && b.p >= 1; },
  judge: function (r, id, w) { return judgeB(r.q[qiOf(id)], w.b[qiOf(id)]); },
  reveal: function (r, id, w) { var b = w.b[qiOf(id)]; b.c = r.q[qiOf(id)].cells.slice(); b.p = PTAT; },
  pick: function (r, id) { var p = PK[id]; return { opts: p.o.map(function (k) { return tr(k); }), ans: tr(p.a) }; },
  truth: function (r) { return r.q.map(function (q) { return q.n; }).join(", "); },
  msg: function (r, id, kind, j) {
    if (isPick(id)) return kind === "right" ? tr(PK[id].ok) : kind === "ans" ? tr("ansPick") : tr(PK[id].no);
    var q = r.q[qiOf(id)];
    if (kind === "right") return tr("rBuild", { s: cap(spoken(q.n)) });
    if (kind === "ans") return tr("ansBuild", { n: q.n });
    if (j.k === "pt") return tr("mPt", { d: j.d });
    if (j.k === "ptn") return tr("mPtNone");
    return tr(j.k === "zero" ? "mZero" : j.k === "extra" ? "mExtra" : j.k === "empty" ? "mEmpty" : "mDigit", { c: tr(COLK[j.c]) });
  },
  hints: function (r, id) { return isPick(id) ? PK[id].h.map(function (k) { return tr(k); }) : [tr("hB1"), tr("hB2"), tr("hB3")]; },
  working: function (r) {
    var L = r.q.map(function (q) { return tr("wLine", { n: q.n, q: qdesc(q) }); });
    if (r.q.length === 1) L.push(tr("wSay", { s: spoken(r.q[0].n) }));
    if (r.q.some(function (q) { return q.cells.indexOf("0") >= 0; })) L.push(tr("wZero"));
    L.push(tr("wPoint")); return L;
  },
  snap: function (r, w, id) {
    var b = w.b[isPick(id) ? 0 : qiOf(id)], rd = readsOf(b);
    return { quantity: r.q.map(function (q) { return q.d[0]; }), digitsPlaced: b.c.join("|"), zerosAdded: b.c.filter(function (x) { return x === "0"; }).length,
      pointPosition: b.p < 0 ? "none" : b.p === PTAT ? "after Units" : "after column " + b.p, readAloud: rd.n, cardIndex: S.i };
  },
  solve: function (r, id, w) { if (!isPick(id)) this.reveal(r, id, w); },
  wrong: function (r, id, w) { if (isPick(id)) return; this.reveal(r, id, w); w.b[qiOf(id)].p = PTAT + 1; },
  introArt: function (g, x, y, w, h) { var p = (w - 60) / 6; miniRow(g, x + 30, p, p - 20, y + h / 2 - 52, 104, ["", "", "2", "3", "5", ""], 3, T.xl); },
  pointer: function (kind, x, y, name, moved) {
    var id = stepId(); if (isPick(id)) return;
    var w = S.w, b = w.b[qiOf(id)];
    if (kind === "down") { if (name.charAt(0) === "k") w.dr = { k: name.slice(1), x: x, y: y }; return; }
    if (kind === "move") { if (w.dr) { w.dr.x = x; w.dr.y = y; } return; }
    var d = w.dr; w.dr = null;
    if (kind === "cancel") return;
    if (d) { if (moved) dropKey(w, b, d.k, x, y); else tapKey(w, b, d.k); return; }
    if (!moved && name === "") tapBoard(w, b, x, y);
  },
  geo: function () {
    var o = { cell: [], bnd: [null], keys: GEO.keys || {}, cellsY: GEO.cellsY, id: GEO.id }, c, k;
    if (GEO.pitch) { for (c = 0; c < 6; c++) o.cell.push([44 + c * GEO.pitch + GEO.pitch / 2, GEO.cellsY + GEO.cellH / 2]); for (k = 1; k <= 5; k++) o.bnd.push([bndX(k), GEO.cellsY + GEO.cellH - 22]); }
    return o;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (isPick(id)) drawPick(g, bw, bh, r); else drawBuild(g, bw, bh, r, w, qiOf(id));
  },
  pillKeys: { sayBuild: 0, sayPick: 0, mSel: 0, mPtKey: 0, mZero: { c: "Thousandths" }, mExtra: { c: "Thousandths" }, mEmpty: { c: "Thousandths" }, mDigit: { c: "Thousandths" }, mPt: { d: 2 }, mPtNone: 0,
    rBuild: { s: "One hundred one point zero one" }, ansBuild: { n: "101.01" }, ansPick: 0, rRead: 0, mRead: 0, hRd1: 0, hRd2: 0, hRd3: 0, rZero: 0, mZeroP: 0, hZe1: 0, hZe2: 0, hZe3: 0,
    rSix: 0, mSix: 0, hSx1: 0, hSx2: 0, hSx3: 0, rAfter: 0, mAfter: 0, hAf1: 0, hAf2: 0, hAf3: 0, rWhat: 0, mWhat: 0, hWh1: 0, hWh2: 0, hWh3: 0, hB1: 0, hB2: 0, hB3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "place_chart_to_decimal_writer" });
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
