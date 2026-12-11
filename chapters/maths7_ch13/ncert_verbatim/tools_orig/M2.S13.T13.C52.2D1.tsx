// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch13_viral_newtools/class7_ch13_zero_or_missing_entry_sorter.html ("Zero or Missing Entry Sorter", M2.S13.T13.C52.2D1; the HTML's own id was class7_ch13_zero_or_missing_entry_sorter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S13.T13.C52.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zero or Missing Entry Sorter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Zero or Missing Entry Sorter"></svg>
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
/* Zero or Missing Entry Sorter · M2.S13.T13.C52.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 13 Connecting the Dots (statistics).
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
var TOOL_ID = "M2.S13.T13.C52.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch13:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Zero or Missing Entry Sorter
// KEY: zero_or_missing_entry_sorter
// PICS: hero_zero

/* NCERT Ganita Prakash Grade 7 ch 13, "Zero, No Value and Choosing the Data". Learning object: a ROW OF DATA TILES that the child tags
   Count it / Leave it out (tap a tile, or swipe across several), with a live panel (total, count, mean, sorted list, median boxed).
   A zero is a real value and counts; a missing entry (or a value outside the question) is left out of the total AND the count. */
Object.assign(STR, {
  title: ["Zero or Missing Entry Sorter", "शून्य या खाली प्रविष्टि छाँटें", "શૂન્ય કે ખાલી નોંધ છટણી"],
  blurb: ["A zero is a real score. A blank is not.", "शून्य एक असली मान है। खाली जगह नहीं।", "શૂન્ય એક સાચી કિંમત છે. ખાલી જગ્યા નથી."],
  finishTitle: ["You chose the data before averaging", "माध्य से पहले तुमने आँकड़े चुने", "સરેરાશ પહેલાં તમે માહિતી પસંદ કરી"],
  ban1: ["Mean runs per match played", "खेले गए मैचों के रनों का माध्य", "રમાયેલી મેચના રનની સરેરાશ"],
  ban2: ["Mean runs per batter", "प्रति बल्लेबाज़ रनों का माध्य", "બેટ્સમેન દીઠ રનની સરેરાશ"],
  ban3: ["Mean mangoes per month ", "", ""], ban3h: ["in season", "मौसम में", "મોસમમાં"], ban3p: ["", " प्रति माह आमों का माध्य", " દર મહિને કેરીની સરેરાશ"],
  ban4: ["Mean pets per child", "प्रति बच्चा पालतू जानवरों का माध्य", "બાળક દીઠ પાળતુ પ્રાણીની સરેરાશ"],
  ban5: ["Mean points per game played", "खेले गए खेलों के अंकों का माध्य", "રમાયેલી રમતોના ગુણની સરેરાશ"],
  tg1: ["Runs in {n} matches. Tag each tile.", "{n} मैचों के रन। हर टाइल पर निशान लगाओ।", "{n} મેચના રન. દરેક ટાઇલ પર નિશાન કરો."],
  tg2: ["Runs by {n} batters. Tag each tile.", "{n} बल्लेबाज़ों के रन। हर टाइल पर निशान लगाओ।", "{n} બેટ્સમેનના રન. દરેક ટાઇલ પર નિશાન કરો."],
  tg3: ["Mangoes in {n} months. Tag each tile.", "{n} महीनों के आम। हर टाइल पर निशान लगाओ।", "{n} મહિનાની કેરી. દરેક ટાઇલ પર નિશાન કરો."],
  tg4: ["Pets of {n} children. Tag each tile.", "{n} बच्चों के पालतू जानवर। हर टाइल पर निशान लगाओ।", "{n} બાળકોનાં પાળતુ પ્રાણી. દરેક ટાઇલ પર નિશાન કરો."],
  tg5: ["Points in {n} games. Tag each tile.", "{n} खेलों के अंक। हर टाइल पर निशान लगाओ।", "{n} રમતોના ગુણ. દરેક ટાઇલ પર નિશાન કરો."],
  tN: ["Divide the total by how many?", "कुल को कितने से भाग दोगे?", "કુલને કેટલાથી ભાગશો?"],
  tMean: ["Which is the mean? (2 decimals)", "माध्य कौन-सा है? (2 दशमलव)", "સરેરાશ કઈ છે? (2 દશાંશ)"],
  tMed: ["Which is the median?", "माध्यिका कौन-सी है?", "મધ્યસ્થ કઈ છે?"],
  bCount: ["Count it", "गिनो", "ગણો"], bLeave: ["Leave it out", "छोड़ दो", "છોડી દો"],
  pTotal: ["Total", "कुल", "કુલ"], pCount: ["Count", "गिनती", "ગણતરી"], pMean: ["Mean", "माध्य", "સરેરાશ"], pMedian: ["Median", "माध्यिका", "મધ્યસ્થ"],
  pSorted: ["Sorted", "क्रम में", "ક્રમમાં"],
  pEmpty: ["Counted values appear here.", "गिने गए मान यहाँ दिखेंगे।", "ગણેલી કિંમતો અહીં દેખાશે."],
  tileNo: ["no entry", "खाली", "ખાલી"], tileDnp: ["did not play", "खेला नहीं", "રમ્યો નથી"],
  mo0: ["Jan", "जन", "જાન્યુ"], mo1: ["Feb", "फ़र", "ફેબ્રુ"], mo2: ["Mar", "मार्च", "માર્ચ"], mo3: ["Apr", "अप्रैल", "એપ્રિલ"], mo4: ["May", "मई", "મે"], mo5: ["Jun", "जून", "જૂન"],
  mo6: ["Jul", "जुलाई", "જુલાઈ"], mo7: ["Aug", "अग", "ઑગ"], mo8: ["Sep", "सित", "સપ્ટે"], mo9: ["Oct", "अक्टू", "ઑક્ટો"], mo10: ["Nov", "नव", "નવે"], mo11: ["Dec", "दिस", "ડિસે"],
  extra: ["Team total {a} = {b} + {e} extras", "टीम का कुल {a} = {b} + {e} अतिरिक्त", "ટીમનો કુલ {a} = {b} + {e} વધારાના"],
  sayTag: ["Did it really happen? Tag each tile.", "क्या सच में हुआ? हर टाइल पर निशान लगाओ।", "શું ખરેખર થયું? દરેક ટાઇલ પર નિશાન કરો."],
  sayTag3: ["Mangoes ripen from March to July.", "आम मार्च से जुलाई तक पकते हैं।", "કેરી માર્ચથી જુલાઈ સુધી પાકે છે."],
  sayN: ["Count the tiles you tagged Count it.", "जिन टाइलों को गिनो कहा, उन्हें गिनो।", "જે ટાઇલને ગણો કહ્યું તેમને ગણો."],
  sayMean: ["Divide the total by the count.", "कुल को गिनती से भाग दो।", "કુલને ગણતરીથી ભાગો."],
  sayMed: ["The median is the middle value.", "माध्यिका बीच का मान होती है।", "મધ્યસ્થ વચ્ચેની કિંમત છે."],
  zReal: ["That is a real value. Count it.", "यह असली मान है। इसे गिनो।", "આ સાચી કિંમત છે. તેને ગણો."],
  zn1: ["Played and scored 0. Count it.", "खेला और 0 रन बने। इसे गिनो।", "રમ્યો અને 0 રન બન્યા. તેને ગણો."],
  zn2: ["A batter can score 0. Count it.", "बल्लेबाज़ 0 बना सकता है। गिनो।", "બેટ્સમેન 0 બનાવી શકે. તેને ગણો."],
  zn4: ["0 pets is a real answer. Count it.", "0 पालतू भी असली उत्तर है। गिनो।", "0 પાળતુ પ્રાણી પણ સાચો જવાબ. ગણો."],
  zn5: ["A game played: 0 is a score. Count it.", "खेला गया खेल: 0 भी अंक है। गिनो।", "રમાયેલી રમત: 0 પણ ગુણ છે. ગણો."],
  dmgFull: ["Count grew to {n}. Mean falls to {m}.", "गिनती {n} हुई। माध्य घटकर {m}।", "ગણતરી {n} થઈ. સરેરાશ ઘટીને {m}."],
  dmgMiss: ["No value here. Leave it out.", "यहाँ कोई मान नहीं। इसे छोड़ दो।", "અહીં કોઈ કિંમત નથી. તેને છોડી દો."],
  dmgSeason: ["Not in season. Leave it out.", "मौसम में नहीं। इसे छोड़ दो।", "મોસમમાં નથી. તેને છોડી દો."],
  lvOk: ["Left out: it adds no value.", "छोड़ दिया: इससे कोई मान नहीं जुड़ता।", "છોડી દીધું: તેનાથી કોઈ કિંમત ઉમેરાતી નથી."],
  rTag: ["Right! Total {t}, count {n}.", "सही! कुल {t}, गिनती {n}।", "સાચું! કુલ {t}, ગણતરી {n}."],
  mExtra: ["Something counted has no real value.", "गिनी गई कोई टाइल असली मान नहीं है।", "ગણેલી કોઈ ટાઇલ સાચી કિંમત નથી."],
  mLeft: ["A real value is left out. Count it.", "एक असली मान छूट गया। इसे गिनो।", "એક સાચી કિંમત રહી ગઈ. તેને ગણો."],
  ansTag: ["Tagged for you: {n} tiles count.", "तुम्हारे लिए निशान लगे: {n} टाइलें।", "તમારા માટે નિશાન કર્યાં: {n} ટાઇલ."],
  rN: ["Yes! Divide by {n}, the counted tiles.", "सही! {n} से भाग दो, गिनी गई टाइलों से।", "સાચું! {n} થી ભાગો, ગણેલી ટાઇલથી."],
  mN: ["Use only tiles tagged Count it.", "सिर्फ़ गिनो वाली टाइलें लो।", "ફક્ત ગણો વાળી ટાઇલ લો."],
  rMean: ["Yes! {t} ÷ {n} = {m}.", "सही! {t} ÷ {n} = {m}।", "સાચું! {t} ÷ {n} = {m}."],
  mMean: ["Divide by the count, not all tiles.", "गिनती से भाग दो, सब टाइलों से नहीं।", "ગણતરીથી ભાગો, બધી ટાઇલથી નહીં."],
  rMed: ["Yes! The median is {m}.", "सही! माध्यिका {m} है।", "સાચું! મધ્યસ્થ {m} છે."],
  mMed: ["Find the middle of the sorted list.", "क्रम वाली सूची का बीच का मान खोजो।", "ક્રમવાળી યાદીની વચ્ચેની કિંમત શોધો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hT1: ["Did it come from something that happened?", "क्या यह किसी हुई बात से आया है?", "શું તે કોઈ બનેલી વાતમાંથી આવ્યું છે?"],
  hT2: ["A zero is real; a missing entry is not.", "शून्य असली है; खाली प्रविष्टि नहीं।", "શૂન્ય સાચું છે; ખાલી નોંધ નહીં."],
  hT3: ["Divide by tiles tagged Count it.", "गिनो वाली टाइलों से भाग दो।", "ગણો વાળી ટાઇલથી ભાગો."],
  hN1: ["Which tiles are tagged Count it?", "कौन-सी टाइलें गिनो वाली हैं?", "કઈ ટાઇલ ગણો વાળી છે?"],
  hN2: ["Skip the Leave it out tiles.", "छोड़ दो वाली टाइलें मत लो।", "છોડી દો વાળી ટાઇલ ન લો."],
  hN3: ["Count the tiles with a green tick.", "हरे निशान वाली टाइलें गिनो।", "લીલા નિશાનવાળી ટાઇલ ગણો."],
  hM1: ["Total ÷ count gives the mean.", "कुल ÷ गिनती से माध्य मिलता है।", "કુલ ÷ ગણતરીથી સરેરાશ મળે."],
  hM2: ["Read the Total and the Count.", "कुल और गिनती पढ़ो।", "કુલ અને ગણતરી વાંચો."],
  hM3: ["Divide, then round to 2 decimals.", "भाग दो, फिर 2 दशमलव तक लो।", "ભાગો, પછી 2 દશાંશ સુધી લો."],
  hD1: ["Look at the sorted list.", "क्रम वाली सूची देखो।", "ક્રમવાળી યાદી જુઓ."],
  hD2: ["The median is the middle value.", "माध्यिका बीच का मान है।", "મધ્યસ્થ વચ્ચેની કિંમત છે."],
  hD3: ["Two in the middle? Take their mean.", "बीच में दो? उनका माध्य लो।", "વચ્ચે બે? તેમની સરેરાશ લો."],
  wCounted: ["Counted: {l}", "गिने गए: {l}", "ગણેલા: {l}"],
  wMean: ["Total {t} ÷ count {n} = {m}", "कुल {t} ÷ गिनती {n} = {m}", "કુલ {t} ÷ ગણતરી {n} = {m}"],
  wMed: ["Median of the sorted list: {m}", "क्रम वाली सूची की माध्यिका: {m}", "ક્રમવાળી યાદીનું મધ્યસ્થ: {m}"],
  wAll: ["Counting every tile: count {n}, mean {m}.", "हर टाइल गिनने पर: गिनती {n}, माध्य {m}।", "દરેક ટાઇલ ગણતાં: ગણતરી {n}, સરેરાશ {m}."],
  wExt: ["Team total {a} = {b} + {e} extras. Extras belong to no batter.", "टीम का कुल {a} = {b} + {e} अतिरिक्त। अतिरिक्त रन किसी बल्लेबाज़ के नहीं।", "ટીમનો કુલ {a} = {b} + {e} વધારાના. વધારાના રન કોઈ બેટ્સમેનના નથી."]
});

/* the six cards, data copied from the plan (tool_questions). tiles: v = the value (null = no entry), real = 1 if it came from something that
   happened / is inside the question. Everything shown (total, count, mean, median, every wrong-answer option) is computed from this. */
function zTiles(vals, real) { return vals.map(function (v, i) { return { v: v, real: v === null ? 0 : (real ? real[i] : 1) }; }); }
var PET = [3, 0, 2, 6, 1, 7, null, 2, 10, 0, 5, 1, 8, 2, 6, 0, null, 7, 9, 1, 0, 2];
var RR = [
  { k: 1, steps: ["tag", "pickN", "pickMean"], tiles: zTiles([57, 13, 0, 84, null, 51, 27]), no: "tileNo", ban: "ban1", tg: "tg1", zn: "zn1" },
  { k: 2, steps: ["tag", "pickMed", "pickMean"], tiles: zTiles([19, 0, 0, 22, 158, 0, 184, 5, 0, 0, 0]), no: "tileNo", ban: "ban2", tg: "tg2", zn: "zn2", ext: 19 },
  { k: 3, steps: ["tag", "pickMean", "pickMed"], tiles: zTiles([0, 0, 8, 24, 41, 16, 5, 0, 0, 0, 0, 0], [0, 0, 1, 1, 1, 1, 1, 0, 0, 0, 0, 0]), no: "tileNo", ban: "ban3", tg: "tg3", zn: "zReal", months: true },
  { k: 4, steps: ["tag", "pickMean", "pickMed"], tiles: zTiles(PET), no: "tileNo", ban: "ban4", tg: "tg4", zn: "zn4" },
  { k: 5, steps: ["tag", "pickMean"], tiles: zTiles([0, 8, 6, 4]), no: "tileNo", ban: "ban5", tg: "tg5", zn: "zn5" },
  { k: 6, steps: ["tag", "pickN", "pickMean"], tiles: zTiles([8, 11, null, 13]), no: "tileDnp", ban: "ban5", tg: "tg5", zn: "zReal" }
];
var TG = { rects: [] };

/* ---- numbers: all from the tiles and the child's tags (tag 1 = Count it, 2 = Leave it out, 0 = not tagged yet) ---- */
function medianOf(a) { var m = a.length >> 1; return a.length % 2 ? a[m] : (a[m - 1] + a[m]) / 2; }
function calc(r, tags) {
  var n = 0, total = 0, vals = [], bad = 0;
  r.tiles.forEach(function (t, i) { if (tags[i] === 1) { n++; if (t.v !== null) { total += t.v; vals.push(t.v); } if (!t.real) bad++; } });
  vals.sort(function (a, b) { return a - b; });
  return { n: n, total: total, vals: vals, mean: n ? total / n : null, med: vals.length ? medianOf(vals) : null, bad: bad };
}
function want(r) { return r.tiles.map(function (t) { return t.real ? 1 : 2; }); }
function truth3(r) { return calc(r, want(r)); }
function f2(x) { return fmt(x, 2); }
function distinct(list) { var seen = {}, out = []; list.forEach(function (x) { if (x !== null && !seen[x]) { seen[x] = 1; out.push(x); } }); return out; }
function pickOf(r, id) {
  var t = truth3(r), al = calc(r, r.tiles.map(function () { return 1; })), nz = calc(r, r.tiles.map(function (q) { return q.real && q.v !== 0 ? 1 : 2; })), c;
  if (id === "pickN") c = [t.n, r.tiles.length, t.n - 1 > 0 ? t.n - 1 : null, t.n + 1].map(function (x) { return x === null ? null : String(x); });
  else if (id === "pickMean") c = [f2(t.mean), f2(al.mean), f2(nz.mean), r.ext ? f2((t.total + r.ext) / r.tiles.length) : null, f2(t.total)];
  else c = [f2(t.med), f2(al.med), f2(nz.med), f2(t.mean)];
  var opts = distinct(c).slice(0, 3), ans = opts[0], k = (r.k + r.steps.indexOf(id)) % opts.length, i, out = [];
  for (i = 0; i < opts.length; i++) out[(i + k) % opts.length] = opts[i];
  return { opts: out, ans: ans };
}
function hideOf(id) { var cl = S.closed; return { count: id === "pickN" && !cl, mean: (id === "pickN" || id === "pickMean") && !cl, med: id === "pickMed" && !cl }; }
function tileAt(x, y) {
  var i, b; for (i = 0; i < TG.rects.length; i++) { b = TG.rects[i]; if (x >= b.x - 5 && x <= b.x + b.w + 5 && y >= b.y - 5 && y <= b.y + b.h + 5) return i; }
  return -1;
}

/* ---- the child's one verb: tag a tile (tap it, or swipe across several) ---- */
function paintAt(i, toggle) {
  var w = S.w, r = roundOf(), t = r.tiles[i], b = w.brush;
  w.lastP = i;
  if (w.tags[i] === b) { if (toggle) { w.tags[i] = 0; sfx.tick(); say(stageSay()); } return; }
  if (b === 2 && t.real) {   /* a real value tagged Leave it out comes straight back, with the reason */
    w.bounce = { i: i, at: now() }; softMiss(tr(t.v === 0 ? r.zn : "zReal")); return;
  }
  w.tags[i] = b;
  if (b === 1 && !t.real) {   /* a tile with no value tagged Count it is ALLOWED, so the child sees the damage */
    var st = calc(r, w.tags), clean = r.tiles.every(function (q, j) { return !q.real || w.tags[j] === 1; });
    sfx.miss(); say(clean && st.mean !== null ? tr("dmgFull", { n: st.n, m: f2(st.mean) }) : tr(r.k === 3 ? "dmgSeason" : "dmgMiss"), "miss");
  } else if (b === 2) { sfx.fold(); say(tr("lvOk")); }
  else { sfx.pop(); say(stageSay()); }
}

/* ---- drawing ---- */
function gridFit(n, x, y, w, h, gap) {   /* the largest tile size that fits n tiles in the box; a single row wins ties (the order of a series matters) */
  var best = null, c, rows, tw, th, sc;
  for (c = 1; c <= n; c++) {
    rows = Math.ceil(n / c); tw = Math.min(170, (w - (c - 1) * gap) / c); th = Math.min(130, (h - (rows - 1) * gap) / rows);
    if (tw < 56 || th < 50) continue;
    sc = tw * th * (rows === 1 ? 1.5 : 1); if (!best || sc > best.sc) best = { sc: sc, c: c, rows: rows, tw: tw, th: th };
  }
  if (!best) { var cc = Math.ceil(Math.sqrt(n)); best = { c: cc, rows: Math.ceil(n / cc), tw: (w - (cc - 1) * gap) / cc, th: (h - (Math.ceil(n / cc) - 1) * gap) / Math.ceil(n / cc) }; }
  var out = [], i, row, col, inRow, x0, y0 = y + (h - (best.rows * best.th + (best.rows - 1) * gap)) / 2;
  for (i = 0; i < n; i++) {
    row = Math.floor(i / best.c); col = i % best.c; inRow = Math.min(best.c, n - row * best.c);
    x0 = x + (w - (inRow * best.tw + (inRow - 1) * gap)) / 2;
    out.push({ x: x0 + col * (best.tw + gap), y: y0 + row * (best.th + gap), w: best.tw, h: best.th });
  }
  return out;
}
function setSz(t, px) { t.setAttribute("font-size", px); return t; }
function zBanner(g, r, w, bw) {
  var bx = 44, by = 44, bh0 = 56, parts = r.ban === "ban3" ? ["ban3", "ban3h", "ban3p"].map(function (k) { return STR[k][LI[lang]]; }) : [tr(r.ban), "", ""], sizeK = "label", tot;
  function wid(k) { return parts.reduce(function (a, p) { return a + measure(p.trim(), T[k]) + (/^\s/.test(p) ? measure(" ", T[k]) : 0) + (/\s$/.test(p) ? measure(" ", T[k]) : 0); }, 0); }
  tot = wid("label"); if (tot > bw - 88 - 56) sizeK = "micro";
  el("rect", { x: bx, y: by, width: bw - 88, height: bh0, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var xx = bx + 28, hot = r.ban === "ban3" && w.tags.some(function (tg, i) { return tg === 1 && !r.tiles[i].real; }), spk = measure(" ", T[sizeK]);
  parts.forEach(function (p, i) {
    var s = p.trim(); if (/^\s/.test(p)) xx += spk; if (!s) { return; }
    var tw = measure(s, T[sizeK]);
    if (i === 1 && hot) el("rect", { x: xx - 10, y: by + 8, width: tw + 20, height: bh0 - 16, rx: 10, fill: "#FFD66B", stroke: C.warm, "stroke-width": 3 }, g);
    txt(g, s, xx, by + bh0 / 2 + T[sizeK] * 0.35, { size: sizeK, fill: i === 1 ? C.warmDark : C.ink }); xx += tw; if (/\s$/.test(p)) xx += spk;
  });
}
function zTile(g, r, w, t, b, i) {
  var tag = w.tags[i], bo = w.bounce && w.bounce.i === i ? anim(w.bounce.at, 500) : null, tg = grp(g, bo ? { class: "np-shake", style: bo } : {});
  var fill = tag === 1 ? C.goodPale : tag === 2 ? "#EEF0F3" : t.v === null ? "#FBF7EC" : "#fff", stroke = tag === 1 ? C.good : tag === 2 ? C.inkSoft : C.hair;
  el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 16, fill: fill, stroke: stroke, "stroke-width": tag ? 5 : 3, "stroke-dasharray": tag === 2 || (t.v === null && !tag) ? "10 8" : null }, tg);
  var lab = r.months ? tr("mo" + i) : "", labH = lab ? 34 : 0, regionH = b.h - 16 - labH, cy = b.y + 8 + regionH / 2, ink = tag === 2 ? C.inkSoft : C.ink, k, sz;
  if (t.v === null) {
    var words = tr(r.no).split(" "), px = 31, lines = [tr(r.no)];
    if (words.length > 1 && measure(tr(r.no), px) > b.w - 16) { var bestW = 1e9; words.slice(1).forEach(function (_, q) { var l1 = words.slice(0, q + 1).join(" "), l2 = words.slice(q + 1).join(" "), mw = Math.max(measure(l1, px), measure(l2, px)); if (mw < bestW) { bestW = mw; lines = [l1, l2]; } }); }
    while (px > 28 && Math.max.apply(null, lines.map(function (s) { return measure(s, px); })) > b.w - 12) px--;
    lines.forEach(function (s, j) { setSz(txt(tg, s, b.x + b.w / 2, cy + px * 0.35 + (j - (lines.length - 1) / 2) * (px * 1.3 + 2), { anchor: "middle", fill: ink }), px); });
  } else {
    var s = String(t.v); sz = 32; ["xl", "prompt", "label"].some(function (kk) { k = kk; return T[kk] <= regionH * 0.78 && measure(s, T[kk]) <= b.w - 18; }); sz = T[k];
    txt(tg, s, b.x + b.w / 2, cy + sz * 0.35, { size: k, anchor: "middle", fill: ink });
    if (tag === 2) el("line", { x1: b.x + 18, y1: cy, x2: b.x + b.w - 18, y2: cy, stroke: C.inkSoft, "stroke-width": 5, "stroke-linecap": "round" }, tg);
  }
  if (lab) txt(tg, lab, b.x + b.w / 2, b.y + b.h - 12, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: b.w - 12 });
  if (tag) {
    var bx = b.x + b.w - 15, by = b.y + 15; el("circle", { cx: bx, cy: by, r: 14, fill: tag === 1 ? C.good : C.inkSoft }, tg);
    if (tag === 1) tickMark(tg, bx, by + 1, 14, "#fff"); else el("path", { d: "M" + (bx - 6) + " " + (by - 6) + " l12 12 M" + (bx + 6) + " " + (by - 6) + " l-12 12", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, tg);
  }
}
function zPanel(g, x, y, pw, ph, r, w, id, st, hid) {
  el("rect", { x: x, y: y, width: pw, height: ph, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3, filter: "url(#fCard)" }, g);
  var pad = 14, gap = 8, cw = (pw - 2 * pad - 2 * gap) / 3, cy = y + pad, i;
  [["pTotal", String(st.total), false, C.accentPale], ["pCount", String(st.n), hid.count, C.accentPale], ["pMean", st.mean === null ? "–" : f2(st.mean), hid.mean, C.warmPale]].forEach(function (c, j) {
    var cx = x + pad + j * (cw + gap);
    el("rect", { x: cx, y: cy, width: cw, height: 90, rx: 16, fill: c[3] }, g);
    txt(g, tr(c[0]), cx + cw / 2, cy + 32, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: cw - 10 });
    txt(g, hid.count && j === 1 || (j === 2 && hid.mean) ? "?" : c[1], cx + cw / 2, cy + 74, { size: "label", anchor: "middle", fill: C.ink, maxw: cw - 10, sizes: ["label", "micro"] });
  });
  var fy = cy + 90 + 36;
  if (st.n) txt(g, st.total + " ÷ " + (hid.count ? "?" : st.n) + " = " + (hid.mean ? "?" : st.mean === null ? "–" : f2(st.mean)), x + pw / 2, fy, { size: "micro", anchor: "middle", fill: C.ink, maxw: pw - 2 * pad });
  var hy = fy + 44;
  txt(g, tr("pSorted"), x + pad + 4, hy, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw / 2 - 20 });
  txt(g, tr("pMedian") + " " + (hid.med ? "?" : st.med === null ? "–" : f2(st.med)), x + pw - pad - 4, hy, { size: "micro", anchor: "end", fill: C.warmDark, maxw: pw / 2 - 10 });
  var ly = hy + 14, bh1 = Math.max(36, Math.min(42, (y + ph - ly - 12 - 2 * 6) / 3)), lx = x + pad, rowW = pw - 2 * pad, cx2 = lx, ry = ly, m = st.vals.length >> 1;
  if (!st.vals.length) { wrapTxt(g, tr("pEmpty"), lx + 4, ly + 34, rowW - 8, { size: "micro", lh: 36, max: 3 }); return; }
  st.vals.forEach(function (v, j) {
    var s = f2(v), bw1 = Math.max(48, measure(s, T.micro) + 22);
    if (cx2 + bw1 > lx + rowW + 0.1) { cx2 = lx; ry += bh1 + 6; }
    var mid = !hid.med && (st.vals.length % 2 ? j === m : (j === m - 1 || j === m));
    el("rect", { x: cx2, y: ry, width: bw1, height: bh1, rx: 10, fill: mid ? C.warmPale : "#fff", stroke: mid ? C.warm : C.hair, "stroke-width": mid ? 5 : 3 }, g);
    txt(g, s, cx2 + bw1 / 2, ry + bh1 / 2 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.ink });
    cx2 += bw1 + 6;
  });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { tags: r.tiles.map(function () { return 0; }), brush: 1, d0: -1, dragged: false, lastP: -1, bounce: null }; },
  task: function (r, id) { return id === "tag" ? tr(r.tg, { n: r.tiles.length }) : tr(id === "pickN" ? "tN" : id === "pickMean" ? "tMean" : "tMed"); },
  say: function (r, id) { return id === "tag" ? tr(r.k === 3 ? "sayTag3" : "sayTag") : tr(id === "pickN" ? "sayN" : id === "pickMean" ? "sayMean" : "sayMed"); },
  ready: function (r, id, w) { return id !== "tag" || w.tags.every(function (t) { return t !== 0; }); },
  judge: function (r, id, w) {
    if (id !== "tag") return null;
    var bad = null; r.tiles.forEach(function (t, i) { if (bad) return; if (t.real && w.tags[i] !== 1) bad = { kind: "left" }; else if (!t.real && w.tags[i] === 1) bad = { kind: "extra" }; });
    return bad;
  },
  reveal: function (r, id, w) { if (id === "tag") w.tags = want(r); },
  pick: function (r, id) { return pickOf(r, id); },
  truth: function (r) { var t = truth3(r); return tr("pMean") + " " + f2(t.mean) + (r.steps.indexOf("pickMed") >= 0 ? " · " + tr("pMedian") + " " + f2(t.med) : ""); },
  msg: function (r, id, kind, j) {
    var t = truth3(r);
    if (kind === "ans") return id === "tag" ? tr("ansTag", { n: t.n }) : tr("ansPick");
    if (id === "tag") return kind === "right" ? tr("rTag", { t: t.total, n: t.n }) : tr(j && j.kind === "left" ? "mLeft" : "mExtra");
    if (id === "pickN") return kind === "right" ? tr("rN", { n: t.n }) : tr("mN");
    if (id === "pickMean") return kind === "right" ? tr("rMean", { t: t.total, n: t.n, m: f2(t.mean) }) : tr("mMean");
    return kind === "right" ? tr("rMed", { m: f2(t.med) }) : tr("mMed");
  },
  hints: function (r, id) {
    return id === "tag" ? [tr("hT1"), tr("hT2"), tr("hT3")] : id === "pickN" ? [tr("hN1"), tr("hN2"), tr("hN3")] : id === "pickMean" ? [tr("hM1"), tr("hM2"), tr("hM3")] : [tr("hD1"), tr("hD2"), tr("hD3")];
  },
  working: function (r) {
    var t = truth3(r), al = calc(r, r.tiles.map(function () { return 1; })), out = [tr("wCounted", { l: r.tiles.filter(function (q) { return q.real; }).map(function (q) { return q.v; }).join(", ") }), tr("wMean", { t: t.total, n: t.n, m: f2(t.mean) })];
    if (r.steps.indexOf("pickMed") >= 0) out.push(tr("wMed", { m: f2(t.med) }));
    if (r.ext) out.push(tr("wExt", { a: t.total + r.ext, b: t.total, e: r.ext }));
    else if (al.n !== t.n) out.push(tr("wAll", { n: al.n, m: f2(al.mean) }));
    return out;
  },
  snap: function (r, w, id) {
    var st = calc(r, w.tags), hid = hideOf(id), o = { tags: w.tags.slice(), brush: w.brush === 1 ? "count" : "leave", counted: w.tags.filter(function (t) { return t === 1; }).length };
    if (!hid.count) o.count = st.n; o.total = st.total; if (!hid.mean) o.mean = st.mean === null ? null : +f2(st.mean); if (!hid.med) o.median = st.med; return o;
  },
  solve: function (r, id, w) { if (id === "tag") w.tags = want(r); },
  wrong: function (r, id, w) { if (id === "tag") w.tags = r.tiles.map(function (t) { return t.real ? 2 : 1; }); },
  introArt: function (g, x, y, w, h) {
    [["57", 0], ["0", 1], ["", 2]].forEach(function (d, i) {
      var bx = x + 40 + i * 160, by = y + h / 2 - 60; el("rect", { x: bx, y: by, width: 140, height: 120, rx: 16, fill: d[1] === 1 ? C.goodPale : "#fff", stroke: d[1] === 1 ? C.good : C.hair, "stroke-width": 5, "stroke-dasharray": d[1] === 2 ? "10 8" : null }, g);
      if (d[0]) txt(g, d[0], bx + 70, by + 78, { size: "xl", anchor: "middle", fill: C.ink });
    });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, i = tileAt(x, y); if (stepId() !== "tag") return;
    if (kind === "down") { w.d0 = i; w.dragged = false; w.lastP = -1; }
    else if (kind === "move") { if (moved) { if (!w.dragged) { w.dragged = true; if (w.d0 >= 0) paintAt(w.d0, false); } if (i >= 0 && i !== w.lastP) paintAt(i, false); } }
    else if (kind === "up") { if (!moved && i >= 0) paintAt(i, true); w.dragged = false; w.d0 = -1; }
    else { w.dragged = false; w.d0 = -1; }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), hid = hideOf(id), st = calc(r, w.tags);
    zBanner(g, r, w, bw);
    var top = 116, bot = bh - 40, pw = pk ? 400 : 430, px = bw - 44 - pw, ax = 44, aw = px - 16 - ax, ah = bot - top - (pk ? 0 : 116), note = pk && r.ext;
    if (note) ah -= 80;
    TG.rects = gridFit(r.tiles.length, ax, top, aw, ah, 10);
    r.tiles.forEach(function (t, i) { zTile(g, r, w, t, TG.rects[i], i); });
    if (note) wrapTxt(g, tr("extra", { a: truth3(r).total + r.ext, b: truth3(r).total, e: r.ext }), ax + 8, bot - 40, aw - 16, { size: "micro", lh: 36, max: 2, fill: C.inkSoft });
    if (!pk) {
      var by = bot - 104;
      bbtn(g, "brush:count", "Count it", 44, by, 330, 104, tr("bCount"), function () { w.brush = 1; sfx.tick(); }, { kind: w.brush === 1 ? "good" : "ghost", size: "prompt", disabled: S.closed, dim: false });
      bbtn(g, "brush:leave", "Leave it out", 386, by, 330, 104, tr("bLeave"), function () { w.brush = 2; sfx.tick(); }, { kind: w.brush === 2 ? "warm" : "ghost", size: "prompt", disabled: S.closed, dim: false });
      bbtn(g, "reset", "Reset", 728, by, 240, 104, tr("reset"), function () { w.tags = w.tags.map(function () { return 0; }); sfx.tick(); say(stageSay()); }, { kind: "ghost", size: "prompt", disabled: S.closed || !w.tags.some(function (t) { return t; }) });
    }
    zPanel(g, px, top, pw, bot - top, r, w, id, st, hid);
  },
  geo: function () { return { rects: TG.rects, brush: S.w.brush, tags: S.w.tags }; },
  pillKeys: { sayTag: 0, sayTag3: 0, sayN: 0, sayMean: 0, sayMed: 0, zReal: 0, zn1: 0, zn2: 0, zn4: 0, zn5: 0, dmgFull: { n: 22, m: "33.14" }, dmgMiss: 0, dmgSeason: 0, lvOk: 0, rTag: { t: 388, n: 22 }, mExtra: 0, mLeft: 0, ansTag: { n: 22 }, rN: { n: 22 }, mN: 0,
    rMean: { t: 388, n: 22, m: "38.67" }, mMean: 0, rMed: { m: "35.27" }, mMed: 0, ansPick: 0, hT1: 0, hT2: 0, hT3: 0, hN1: 0, hN2: 0, hN3: 0, hM1: 0, hM2: 0, hM3: 0, hD1: 0, hD2: 0, hD3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "zero_or_missing_entry_sorter" });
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
