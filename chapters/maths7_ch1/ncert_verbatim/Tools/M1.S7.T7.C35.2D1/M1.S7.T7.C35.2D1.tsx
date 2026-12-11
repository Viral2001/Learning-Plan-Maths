// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch1_viral_newtools/class7_ch1_comma_ladder.html ("Comma Ladder", M1.S7.T7.C35.2D1; the HTML's own id was class7_ch1_comma_ladder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S7.T7.C35.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Comma Ladder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Comma Ladder"></svg>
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
/* Comma Ladder · M1.S7.T7.C35.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 1 Large Numbers Around Us.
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
var TOOL_ID = "M1.S7.T7.C35.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  /* opt-in: ENG.checkCue(r,id,w) true => a 3-pulse halo round Check (same bounded cue as Next), for "it is right, now press Check" */
  if (hasBtn && ready() && ENG.checkCue && ENG.checkCue(r, id, S.w)) el("rect", { x: 1536 - 24 - 220 - 6, y: 108 + th / 2 - 32 - 6, width: 232, height: 76, rx: 32, fill: "none", stroke: C.accentLight, "stroke-width": 5, class: "np-halo" }, g);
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
var SAVE_KEY = "c7ch1:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Comma Ladder
// KEY: comma_ladder
// PICS: hero_comma

/* NCERT Ganita Prakash Grade 7 ch 1, "Large Numbers Around Us" - reading and writing large numbers in the Indian system.
   Learning object: commas cut a number into GROUPS (3 digits first, then 2 each) that carry the names thousand, lakh, crore, arab.
   The child drags comma markers into the gaps of a row of digit boxes, names each group against the place ladder, builds a words line,
   and turns a number name back into digits (keypad) - writing a zero for every place that nothing is said about. */
Object.assign(STR, {
  title: ["Comma Ladder", "कॉमा सीढ़ी", "કોમા નિસરણી"],
  blurb: ["Place commas. Read big numbers.", "कॉमा लगाओ। बड़ी संख्याएँ पढ़ो।", "કોમા મૂકો. મોટી સંખ્યાઓ વાંચો."],
  finishTitle: ["Large numbers with commas", "कॉमा से बड़ी संख्याएँ", "કોમાથી મોટી સંખ્યાઓ"],
  /* the task card */
  tPickFirst: ["Guess: after how many digits from the right does the first comma go?", "अनुमान लगाओ: दाईं ओर से कितने अंकों के बाद पहला कॉमा आएगा?", "અનુમાન કરો: જમણેથી કેટલા અંક પછી પહેલો કોમા આવશે?"],
  tComma: ["Place the commas in {n}. Start from the right.", "{n} में कॉमा लगाओ। दाईं ओर से शुरू करो।", "{n} માં કોમા મૂકો. જમણેથી શરૂ કરો."],
  tRead: ["Tap a group, then pick its name.", "एक समूह दबाओ, फिर उसका नाम चुनो।", "એક જૂથ ટેપ કરો, પછી તેનું નામ પસંદ કરો."],
  tWords: ["Write {m} in words. Tap words to build the line.", "{m} को शब्दों में लिखो। शब्द दबाकर पंक्ति बनाओ।", "{m} ને શબ્દોમાં લખો. શબ્દ ટેપ કરી લીટી બનાવો."],
  tParts: ["Write {w} in digits.", "{w} को अंकों में लिखो।", "{w} ને અંકોમાં લખો."],
  tPickZ: ["How many zeros come after the 1 in one arab?", "एक अरब में 1 के बाद कितने शून्य आते हैं?", "એક અબજમાં 1 પછી કેટલા શૂન્ય આવે છે?"],
  /* the message pill (<= 44 characters in every language) */
  sPick: ["Guess first, then pick an answer.", "पहले अनुमान लगाओ, फिर उत्तर चुनो।", "પહેલાં અનુમાન કરો, પછી જવાબ પસંદ કરો."],
  sComma: ["Drag a comma into a gap, from the right.", "कॉमा को दाईं ओर से खाली जगह में खींचो।", "કોમાને જમણેથી ખાલી જગ્યામાં ખેંચો."],
  sRead: ["Tap a group, then pick its name.", "समूह दबाओ, फिर उसका नाम चुनो।", "જૂથ ટેપ કરો, પછી તેનું નામ પસંદ કરો."],
  sWords: ["Tap words to build the line.", "शब्द दबाकर पंक्ति बनाओ।", "શબ્દ ટેપ કરી લીટી બનાવો."],
  sWrite: ["Type each digit. Use 0 for empty places.", "हर अंक लिखो। खाली स्थान पर 0 लिखो।", "દરેક અંક લખો. ખાલી સ્થાને 0 લખો."],
  sPickZ: ["Count the zeros, then pick.", "शून्य गिनो, फिर चुनो।", "શૂન્ય ગણો, પછી પસંદ કરો."],
  mFirst: ["The first group has 3 digits.", "पहले समूह में 3 अंक होते हैं।", "પહેલા જૂથમાં 3 અંક હોય છે."],
  mNext: ["The next group has 2 digits.", "अगले समूह में 2 अंक होते हैं।", "પછીના જૂથમાં 2 અંક હોય છે."],
  mClosed: ["Good! A group of {k} digits closed.", "बढ़िया! {k} अंकों का समूह बन गया।", "સરસ! {k} અંકનું જૂથ બન્યું."],
  mAllPlaced: ["All commas placed. Press Check.", "सारे कॉमा लग गए। जाँचें दबाओ।", "બધા કોમા મૂકાઈ ગયા. તપાસો દબાવો."],
  mEmpty: ["Nothing is said for an empty group.", "खाली समूह के लिए कुछ नहीं बोलते।", "ખાલી જૂથ માટે કંઈ બોલાતું નથી."],
  mPickGrp: ["Tap a group first.", "पहले एक समूह दबाओ।", "પહેલાં એક જૂથ ટેપ કરો."],
  mFilled: ["That box already has its digit.", "इस डिब्बे में अंक पहले से है।", "આ ખાનામાં અંક પહેલેથી છે."],
  mPickBox: ["Tap an empty box first.", "पहले खाली डिब्बा दबाओ।", "પહેલાં ખાલી ખાનું ટેપ કરો."],
  mFull: ["The line is full. Press Undo.", "पंक्ति भर गई। वापस दबाओ।", "લીટી ભરાઈ ગઈ. પાછું દબાવો."],
  rPickFirst: ["Yes! The first group has 3 digits.", "हाँ! पहले समूह में 3 अंक होते हैं।", "હા! પહેલા જૂથમાં 3 અંક હોય છે."],
  rPickZ: ["Yes: one arab is 1 and nine zeros.", "हाँ: एक अरब यानी 1 और नौ शून्य।", "હા: એક અબજ એટલે 1 અને નવ શૂન્ય."],
  rComma: ["Commas placed! Now read each group.", "कॉमा लग गए! अब हर समूह पढ़ो।", "કોમા મૂકાઈ ગયા! હવે દરેક જૂથ વાંચો."],
  rRead: ["Every group has the right name!", "हर समूह का नाम सही है!", "દરેક જૂથનું નામ સાચું છે!"],
  rWords: ["That line reads {n}. Well done!", "यह पंक्ति {n} पढ़ती है। शाबाश!", "આ લીટી {n} વાંચે છે. શાબાશ!"],
  rWrite: ["{n}: the commas appear!", "{n}: कॉमा आ गए!", "{n}: કોમા આવી ગયા!"],
  missPick: ["Not quite. Look at the number again.", "ठीक नहीं। संख्या फिर से देखो।", "બરાબર નથી. સંખ્યા ફરી જુઓ."],
  missComma: ["Some commas are in the wrong gaps.", "कुछ कॉमा गलत जगह पर हैं।", "કેટલાક કોમા ખોટી જગ્યાએ છે."],
  missRead: ["Fix the red groups. See the ladder.", "लाल समूह ठीक करो। सीढ़ी देखो।", "લાલ જૂથ સુધારો. નિસરણી જુઓ."],
  missWords: ["Not yet. Check each word and name.", "अभी नहीं। हर शब्द और नाम जाँचो।", "હજી નહીં. દરેક શબ્દ અને નામ તપાસો."],
  missWrite: ["Check the red boxes and try again.", "लाल डिब्बे जाँचो और फिर कोशिश करो।", "લાલ ખાનાં તપાસો અને ફરી પ્રયત્ન કરો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansComma: ["Here are the commas: {n}", "ये रहे कॉमा: {n}", "આ રહ્યા કોમા: {n}"],
  ansRead: ["The correct names are filled in.", "सही नाम भर दिए गए हैं।", "સાચાં નામ ભરી દીધાં છે."],
  ansWords: ["Here is the correct line.", "यह रही सही पंक्ति।", "આ રહી સાચી લીટી."],
  ansWrite: ["The digits are written in.", "अंक लिख दिए गए हैं।", "અંક લખી દીધા છે."],
  /* hints: orienting -> strategic -> specific */
  hPf1: ["How many digits are in the first group?", "पहले समूह में कितने अंक होते हैं?", "પહેલા જૂથમાં કેટલા અંક હોય છે?"],
  hPf2: ["Count from the right, not the left.", "बाईं नहीं, दाईं ओर से गिनो।", "ડાબેથી નહીં, જમણેથી ગણો."],
  hPf3: ["In the Indian system it is 3 digits.", "भारतीय पद्धति में यह 3 अंक होते हैं।", "ભારતીય પદ્ધતિમાં તે 3 અંક હોય છે."],
  hCm2: ["From the right: 3 digits, then groups of 2.", "दाईं ओर से: 3 अंक, फिर 2-2 अंकों के समूह।", "જમણેથી: 3 અંક, પછી 2-2 અંકનાં જૂથ."],
  hCm3: ["Comma after 3 digits, then after 2 more.", "3 अंकों के बाद कॉमा, फिर 2 और के बाद।", "3 અંક પછી કોમા, પછી 2 વધુ પછી."],
  hRd1: ["Which place does each group end at?", "हर समूह किस स्थान पर पूरा होता है?", "દરેક જૂથ કયા સ્થાને પૂરું થાય છે?"],
  hRd2: ["Find the group's last digit on the ladder.", "समूह का आखिरी अंक सीढ़ी पर ढूँढो।", "જૂથનો છેલ્લો અંક નિસરણી પર શોધો."],
  hRd3: ["Its rung gives the name: lakh, thousand...", "उसकी सीढ़ी से नाम मिलता है: लाख, हज़ार...", "તેની નિસરણીથી નામ મળે: લાખ, હજાર..."],
  hRdZ: ["A group of only zeros: say nothing.", "सिर्फ़ शून्य वाला समूह: कुछ मत बोलो।", "ફક્ત શૂન્યવાળું જૂથ: કંઈ ન બોલો."],
  hWd1: ["Say each group: its number, then its name.", "हर समूह बोलो: पहले संख्या, फिर नाम।", "દરેક જૂથ બોલો: પહેલાં સંખ્યા, પછી નામ."],
  hWd2: ["A group of only zeros is not said.", "सिर्फ़ शून्य वाला समूह नहीं बोला जाता।", "ફક્ત શૂન્યવાળું જૂથ બોલાતું નથી."],
  hWd3: ["Build: {w}", "बनाओ: {w}", "બનાવો: {w}"],
  hPt1: ["Which number goes with each name?", "हर नाम के साथ कौन-सी संख्या आती है?", "દરેક નામ સાથે કઈ સંખ્યા આવે છે?"],
  hPt3: ["Type {a} for lakh, {b} for thousand, {c}.", "लाख के लिए {a}, हज़ार के लिए {b}, फिर {c}।", "લાખ માટે {a}, હજાર માટે {b}, પછી {c}."],
  hZr2: ["A place with nothing said still holds a 0.", "जहाँ कुछ नहीं बोला, वहाँ भी 0 रहता है।", "જ્યાં કંઈ ન બોલાય ત્યાં પણ 0 રહે છે."],
  hPz1: ["Look at the groups after the 1.", "1 के बाद के समूह देखो।", "1 પછીનાં જૂથ જુઓ."],
  hPz2: ["Count the zeros in each group.", "हर समूह के शून्य गिनो।", "દરેક જૂથના શૂન્ય ગણો."],
  hPz3: ["The groups have 3, 2, 2 and 2 zeros.", "समूहों में 3, 2, 2 और 2 शून्य हैं।", "જૂથોમાં 3, 2, 2 અને 2 શૂન્ય છે."],
  wArab: ["An arab is a 1 followed by nine zeros.", "एक अरब यानी 1 के बाद नौ शून्य।", "એક અબજ એટલે 1 પછી નવ શૂન્ય."],
  /* names */
  nmT: ["thousand", "हज़ार", "હજાર"], nmL: ["lakh", "लाख", "લાખ"], nmC: ["crore", "करोड़", "કરોડ"], nmA: ["arab", "अरब", "અબજ"],
  hundred: ["hundred", "सौ", "સો"],
  cNone: ["no name", "कोई नाम नहीं", "નામ નહીં"], cNothing: ["say nothing", "कुछ नहीं बोलना", "કંઈ ન બોલવું"],
  r0: ["ones", "इकाई", "એકમ"], r1: ["tens", "दहाई", "દશક"], r2: ["hundreds", "सैकड़ा", "શતક"], r3: ["thousands", "हज़ार", "હજાર"],
  r4: ["ten thousands", "दस हज़ार", "દસ હજાર"], r5: ["lakhs", "लाख", "લાખ"], r6: ["ten lakhs", "दस लाख", "દસ લાખ"],
  r7: ["crores", "करोड़", "કરોડ"], r8: ["ten crores", "दस करोड़", "દસ કરોડ"], r9: ["arabs", "अरब", "અબજ"],
  o2: ["2 digits", "2 अंक", "2 અંક"], o3: ["3 digits", "3 अंक", "3 અંક"], o4: ["4 digits", "4 अंक", "4 અંક"],
  o8: ["8 zeros", "8 शून्य", "8 શૂન્ય"], o9: ["9 zeros", "9 शून्य", "9 શૂન્ય"], o10: ["10 zeros", "10 शून्य", "10 શૂન્ય"],
  digitsN: ["{n} digits", "{n} अंक", "{n} અંક"]
});

var NUMW = {   /* number names for the values this tool speaks (anything else falls back to digits) */
  1: ["one", "एक", "એક"], 2: ["two", "दो", "બે"], 3: ["three", "तीन", "ત્રણ"], 4: ["four", "चार", "ચાર"], 5: ["five", "पाँच", "પાંચ"],
  6: ["six", "छह", "છ"], 7: ["seven", "सात", "સાત"], 8: ["eight", "आठ", "આઠ"], 9: ["nine", "नौ", "નવ"], 10: ["ten", "दस", "દસ"],
  12: ["twelve", "बारह", "બાર"], 27: ["twenty seven", "सत्ताईस", "સત્તાવીસ"], 50: ["fifty", "पचास", "પચાસ"],
  78: ["seventy eight", "अठहत्तर", "અઠ્યોતેર"], 90: ["ninety", "नब्बे", "નેવું"]
};
var RUNG = ["r0", "r1", "r2", "r3", "r4", "r5", "r6", "r7", "r8", "r9"], NMK = ["", "nmT", "nmL", "nmC", "nmA"];
var CHIPK = ["thousand", "lakh", "crore", "arab", "none", "nothing"], CHIPTR = { thousand: "nmT", lakh: "nmL", crore: "nmC", arab: "nmA", none: "cNone", nothing: "cNothing" };
var TOKTR = { thousand: "nmT", lakh: "nmL", crore: "nmC", arab: "nmA", hundred: "hundred" };
var GT = [C.accentPale, C.goodPale, C.warmPale, "#FBE3DE", "#EAE8FD"], GS = [C.accentLight, C.good, C.warm, C.coral, C.purple];
var CL = { rowY: 0, trayY: 0, nd: 0, geo: null };

var RR = [
  { steps: ["pickFirst", "comma", "read"], n: "450678", pick: ["pickFirst", "o3", ["o2", "o3", "o4"]] },
  { steps: ["comma", "read"], n: "2705300" },
  { steps: ["comma", "read"], n: "30800000" },
  { steps: ["words"], n: "9000500", want: ["n90", "lakh", "n5", "hundred"], chips: ["n5", "lakh", "n90", "thousand", "n50", "hundred", "n9"] },
  { steps: ["write"], n: "1206010", parts: [12, 6, 10], pname: ["nmL", "nmT", ""] },
  { steps: ["comma", "read", "pickZeros"], n: "1000000000", arab: true, pick: ["pickZeros", "o9", ["o8", "o9", "o10"]] }
];

/* ---------- number helpers (all numbers on the board come from these) ---------- */
function clFmt(s) {   /* Indian grouping: "450678" -> "4,50,678" */
  var out, rest; if (s.length <= 3) return s; out = s.slice(-3); rest = s.slice(0, -3);
  while (rest.length > 2) { out = rest.slice(-2) + "," + out; rest = rest.slice(0, -2); }
  return rest ? rest + "," + out : out;
}
function clCuts(nd) { var c = [], k = 3; while (k < nd) { c.push(k); k = k === 3 ? 5 : k + 2; } return c; }   /* digits to the right of each correct comma */
function clSort(a) { return a.slice().sort(function (x, y) { return x - y; }); }
function clGroups(n, cuts) {   /* the groups these commas cut out, rightmost first: j, lo/hi = place range, s = digits, v = value */
  var nd = n.length, b = [0].concat(cuts, [nd]), out = [], j;
  for (j = 0; j < b.length - 1; j++) { var s = n.slice(nd - b[j + 1], nd - b[j]); out.push({ j: j, lo: b[j], hi: b[j + 1], s: s, v: parseInt(s, 10) }); }
  return out;
}
function clNw(v) { var e = NUMW[v]; return e ? e[LI[lang]] || e[0] : String(v); }
function clNm(j) { return j ? tr(NMK[j]) : ""; }
function clExp(gq) { return gq.v === 0 ? "nothing" : gq.j === 0 ? "none" : ["thousand", "lakh", "crore", "arab"][gq.j - 1]; }
function clGroupWords(gq) {   /* what is said for the number part of one group */
  if (gq.v === 0) return "";
  if (gq.j === 0) { var h = Math.floor(gq.v / 100), t = gq.v % 100; return (h ? clNw(h) + " " + tr("hundred") : "") + (h && t ? " " : "") + (t ? clNw(t) : ""); }
  return clNw(gq.v);
}
function clWordsFull(r) {
  var gs = clGroups(r.n, clCuts(r.n.length)), out = [], j;
  for (j = gs.length - 1; j >= 0; j--) { var gw = clGroupWords(gs[j]); if (gw) out.push(gw + (j ? " " + tr(NMK[j]) : "")); }
  return out.join(" ");
}
function clPartsWords(r) { return r.parts.map(function (v, i) { return clNw(v) + (r.pname[i] ? " " + tr(r.pname[i]) : ""); }).join(" "); }
function clHasZero(r) { return clGroups(r.n, clCuts(r.n.length)).some(function (gq) { return gq.v === 0; }); }
function clTokText(k) { return /^n\d+$/.test(k) ? clNw(+k.slice(1)) : tr(TOKTR[k]); }
function clNextBlank(r, w, from) {   /* the next box that is still empty (left to right, wrapping); `from` if none */
  var nd = r.n.length, i, q;
  for (i = 1; i <= nd; i++) { q = (from + i + nd) % nd; if (!w.wr[q]) return q; }
  return from;
}

/* ---------- geometry ---------- */
function clGeom(nd, x0, aw, maxBox) {
  var gap = 34, bwid = Math.min(maxBox, (aw - (nd - 1) * gap) / nd), tot = nd * bwid + (nd - 1) * gap, sx = x0 + (aw - tot) / 2, xs = [], i;
  for (i = 0; i < nd; i++) xs.push(sx + i * (bwid + gap));
  return { bwid: bwid, gap: gap, xs: xs };
}
function clGapX(k) { return CL.geo.xs[CL.nd - k] - CL.geo.gap / 2; }   /* k = digits to the right of this gap */
function clGapAt(x, y, tol) {
  if (!CL.geo || y < CL.rowY - 50 || y > CL.rowY + 104 + 50) return 0;
  var best = 0, bd = 1e9, k;
  for (k = 1; k < CL.nd; k++) { var d = Math.abs(x - clGapX(k)); if (d < bd) { bd = d; best = k; } }
  return bd <= tol ? best : 0;
}

/* ---------- actions ---------- */
function clNote(t) { sfx.tick(); say(t, "info"); }
function tryPlace(k) {
  var r = roundOf(), w = S.w, all = clCuts(r.n.length), m = w.commas.length;
  if (m >= all.length || w.commas.indexOf(k) >= 0) return;
  if (k !== all[m]) {   /* a refused comma: it shakes, and the group size that belongs there is shown */
    w.shake = { k: k, at: now(), need: all[m] }; later(4100, invalidate);
    softMiss(tr(m === 0 ? "mFirst" : "mNext")); return;
  }
  w.commas.push(k); w.cAt = now(); w.shake = null; w.hintK = 0; sfx.pop();
  var gs = clGroups(r.n, w.commas), gq = gs[m];
  say(m + 1 >= all.length ? tr("mAllPlaced") : tr("mClosed", { k: gq.hi - gq.lo }), "good");
}
function clName(key) {
  var r = roundOf(), w = S.w, gs = clGroups(r.n, clCuts(r.n.length)), j;
  if (w.sel < 0) { clNote(tr("mPickGrp")); return; }
  w.names[w.sel] = key; w.flag = w.flag.filter(function (x) { return x !== w.sel; }); sfx.tick();
  if (key === "nothing" && gs[w.sel].v === 0) say(tr("mEmpty"), "info"); else say(tr("sRead"), "info");
  for (j = gs.length - 1; j >= 0; j--) if (w.names[j] == null) { w.sel = j; return; }
}
function clTok(key) { var w = S.w; if (w.line.length >= 8) { clNote(tr("mFull")); return; } w.line.push(key); sfx.tick(); }
function clKey(k) {   /* the write step: type into the selected box, then move on to the next empty one; Back clears the nearest typed box on the left */
  var r = roundOf(), w = S.w, q;
  if (stepId() !== "write") return;
  if (w.dsel < 0) { clNote(tr("mPickBox")); return; }
  if (k === "bs") {
    q = w.dsel; while (q > 0 && !w.wr[q]) q--;
    w.wr[q] = ""; w.dsel = q;
  } else { w.wr[w.dsel] = k; w.dsel = clNextBlank(r, w, w.dsel); }
  w.bad = []; sfx.tick();
}
function clLine(g, x, y, wmax, segs) {   /* pills left to right on a white rail (the words line) */
  var size = "label", pad = 20, gap = 10, wd, tot, cx;
  function widths() { wd = segs.map(function (s) { return measure(s.t, T[size]) + pad * 2; }); tot = wd.reduce(function (a, b) { return a + b; }, 0) + gap * Math.max(0, segs.length - 1); }
  widths(); if (tot > wmax - 24) { size = "micro"; pad = 12; gap = 6; widths(); }
  el("rect", { x: x, y: y, width: wmax, height: 68, rx: 34, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  if (!segs.length) { txt(g, "…", x + 30, y + 46, { size: "label", fill: C.inkSoft }); return; }
  cx = x + 12;
  segs.forEach(function (s, k) {
    el("rect", { x: cx, y: y + 6, width: wd[k], height: 56, rx: 28, fill: s.fill || "#fff", stroke: s.stroke || C.hair, "stroke-width": s.sw || 3 }, g);
    txt(g, s.t, cx + wd[k] / 2, y + 34 + T[size] * 0.35, { size: size, anchor: "middle", fill: s.ink || C.ink });
    cx += wd[k] + gap;
  });
}
function clBack(g, x, y, off) {   /* the backspace key: a drawn arrow */
  var b = bbtn(g, "kbs", "backspace", x, y, 104, 104, null, function () { clKey("bs"); }, { kind: "ghost", disabled: off });
  var col = C.accent;
  el("path", { d: "M" + (x + 74) + " " + (y + 52) + " H" + (x + 32) + " M" + (x + 50) + " " + (y + 34) + " L" + (x + 32) + " " + (y + 52) + " L" + (x + 50) + " " + (y + 70), fill: "none", stroke: col, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, b);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var nd = r.n.length, ng = clCuts(nd).length + 1, names = [], wr = [], i;
    for (i = 0; i < ng; i++) names.push(null);
    for (i = 0; i < nd; i++) wr.push("");
    return { commas: [], drag: null, shake: null, cAt: 0, hintK: 0, names: names, sel: ng - 1, flag: [], line: [], bad: [], wr: wr, dsel: r.steps[0] === "write" ? 0 : -1 };   /* the write step is a round of its own: box 1 is selected from the start (onStep only fires on a step change) */
  },
  task: function (r, id) {
    var n = r.n;
    if (id === "pickFirst") return tr("tPickFirst");
    if (id === "comma") return tr("tComma", { n: n });
    if (id === "read") return tr("tRead");
    if (id === "words") return tr("tWords", { m: clFmt(n) });
    if (id === "write") return tr("tParts", { w: clPartsWords(r) });
    return tr("tPickZ");
  },
  say: function (r, id) { return tr({ pickFirst: "sPick", comma: "sComma", read: "sRead", words: "sWords", write: "sWrite", pickZeros: "sPickZ" }[id]); },
  ready: function (r, id, w) {
    if (id === "comma") return w.commas.length >= clCuts(r.n.length).length;
    if (id === "read") return w.names.every(function (x) { return x != null; });
    if (id === "words") return w.line.length > 0;
    if (id === "write") return w.wr.every(function (x) { return x !== ""; });
    return true;
  },
  judge: function (r, id, w) {
    var all = clCuts(r.n.length), gs = clGroups(r.n, all), bad = [];
    if (id === "comma") return JSON.stringify(clSort(w.commas)) === JSON.stringify(all) ? null : { c: 1 };
    if (id === "read") { gs.forEach(function (gq) { if (w.names[gq.j] !== clExp(gq)) bad.push(gq.j); }); w.flag = bad; return bad.length ? { bad: bad } : null; }
    if (id === "words") {
      if (w.line.join("|") === r.want.join("|")) return null;
      var zn = gs.filter(function (gq) { return gq.v === 0 && gq.j; }).map(function (gq) { return ["thousand", "lakh", "crore", "arab"][gq.j - 1]; });
      return { empty: w.line.some(function (k) { return zn.indexOf(k) >= 0; }) };
    }
    if (id === "write") { r.n.split("").forEach(function (c, i) { if (w.wr[i] !== c) bad.push(i); }); w.bad = bad; return bad.length ? { bad: bad } : null; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "comma") w.commas = clCuts(r.n.length);
    if (id === "read") { clGroups(r.n, clCuts(r.n.length)).forEach(function (gq) { w.names[gq.j] = clExp(gq); }); w.flag = []; }
    if (id === "words") w.line = r.want.slice();
    if (id === "write") { w.wr = r.n.split(""); w.bad = []; }
    w.shake = null;
  },
  pick: function (r) { var p = r.pick; return { opts: p[2].map(function (k) { return tr(k); }), ans: tr(p[1]) }; },
  truth: function (r) { return clFmt(r.n) + " = " + clWordsFull(r); },
  msg: function (r, id, kind, j) {
    var pk = id.indexOf("pick") === 0;
    if (pk) return kind === "right" ? tr(id === "pickFirst" ? "rPickFirst" : "rPickZ") : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (kind === "right") return id === "words" ? tr("rWords", { n: clFmt(r.n) }) : id === "write" ? tr("rWrite", { n: clFmt(r.n) }) : tr({ comma: "rComma", read: "rRead" }[id]);
    if (kind === "ans") return id === "comma" ? tr("ansComma", { n: clFmt(r.n) }) : tr({ read: "ansRead", words: "ansWords", write: "ansWrite" }[id]);
    if (id === "words" && j && j.empty) return tr("mEmpty");
    return tr({ comma: "missComma", read: "missRead", words: "missWords", write: "missWrite" }[id]);
  },
  hints: function (r, id) {
    if (id === "pickFirst") return [tr("hPf1"), tr("hPf2"), tr("hPf3")];
    if (id === "comma") return [tr("hPf1"), tr("hCm2"), tr("hCm3")];
    if (id === "read") return [tr("hRd1"), tr("hRd2"), tr(clHasZero(r) ? "hRdZ" : "hRd3")];
    if (id === "words") return [tr("hWd1"), tr("hWd2"), tr("hWd3", { w: clWordsFull(r) })];
    if (id === "write") return [tr("hPt1"), tr("hZr2"), tr("hPt3", { a: r.parts[0], b: r.parts[1], c: r.parts[2] })];
    return [tr("hPz1"), tr("hPz2"), tr("hPz3")];
  },
  onHint: function (r, id, w, rung) { if (id === "comma" && rung >= 2) w.hintK = clCuts(r.n.length)[w.commas.length] || 0; },
  working: function (r) {
    var l = [clFmt(r.n) + " = " + clWordsFull(r)];
    if (clHasZero(r)) l.push(tr("mEmpty"));
    if (r.arab) l.push(tr("wArab"));
    return l;
  },
  snap: function (r, w, id) {
    return { digits: id === "write" && !S.closed ? "" : r.n, commas: clSort(w.commas), wordsLine: id === "words" ? w.line.join(" ") : id === "read" ? w.names.join(" ") : "", cardIndex: S.i, groupNames: w.names.slice(), typedDigits: id === "write" ? w.wr.join("") : "" };
  },
  solve: function (r, id, w) {
    if (id === "comma" || id === "read" || id === "words" || id === "write") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    var all = clCuts(r.n.length);
    if (id === "comma") { w.commas = all.slice(); w.commas[0] = 2; }
    if (id === "read") w.names = w.names.map(function () { return "none"; });
    if (id === "words") w.line = ["thousand"];
    if (id === "write") w.wr = r.n.split("").map(function (c) { return String((+c + 1) % 10); });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, k;
    if (stepId() !== "comma") return;
    if (kind === "down" && name === "comma") w.drag = { x: x, y: y };
    else if (kind === "move" && w.drag) { w.drag.x = x; w.drag.y = y; }
    else if (kind === "up" || kind === "cancel") {
      if (w.drag) { k = kind === "up" ? clGapAt(x, y, 80) : 0; w.drag = null; if (k) tryPlace(k); }
      else if (kind === "up" && !moved && name === "") { k = clGapAt(x, y, 56); if (k) tryPlace(k); }
    }
  },
  geo: function () {
    var r = roundOf(), all = clCuts(r.n.length), gx = {}, k, ph = S.w ? S.w.commas.length : 0;
    if (CL.geo) for (k = 1; k < CL.nd; k++) gx[k] = clGapX(k);
    return { nd: CL.nd, rowY: CL.rowY, trayY: CL.trayY, need: all.length, gapX: gx, token: [40 + ph * 118 + 52, CL.trayY + 52], boxW: CL.geo && CL.geo.bwid, xs: CL.geo && CL.geo.xs };
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), n = r.n, nd = n.length, pk = isPick(id), numer = id === "write", off = S.closed, i, j, p, q;
    var slack = Math.max(0, bh - 518), X0 = 40, AW = bw - 80 - (numer ? 352 : 0), all = clCuts(nd);
    var shown = id === "comma" ? clSort(w.commas) : id === "pickFirst" ? [] : numer ? (S.closed ? all : []) : all;
    var gs = clGroups(n, shown), nclosed = shown.length < all.length ? shown.length : gs.length;
    var geo = clGeom(nd, X0, AW, 112), nrows = 2 * (geo.bwid + geo.gap) >= 250 ? 2 : 3;
    var cellsY = 46 + slack * 0.15, rowY = numer ? cellsY + 90 : pk ? Math.max(50, (bh - (104 + 40 + nrows * 40)) / 2 - 10) : 46 + slack * 0.25, trayY = bh - 144, bot = rowY + 104;
    CL.rowY = rowY; CL.trayY = trayY; CL.nd = nd; CL.geo = geo;
    function gOf(pl) { for (var z = 0; z < gs.length; z++) if (pl >= gs[z].lo && pl < gs[z].hi) return gs[z]; return null; }
    var sh = w.shake && now() - w.shake.at < 4000 ? w.shake : null;
    var hov = id === "comma" && w.drag ? clGapAt(w.drag.x, w.drag.y, 80) : 0;

    /* the span a refused comma should have closed */
    if (sh && id === "comma") {
      var lo = w.commas.length ? clSort(w.commas)[w.commas.length - 1] : 0, sx = geo.xs[nd - sh.need], ex = geo.xs[nd - 1 - lo] + geo.bwid;
      el("rect", { x: sx - 8, y: rowY - 10, width: ex - sx + 16, height: 124, rx: 20, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "4 12", "stroke-linecap": "round" }, g);
    }
    /* the digit boxes */
    for (i = 0; i < nd; i++) {
      p = nd - 1 - i; var gk = gOf(p), tint = gk && gk.j < nclosed ? gk : null, x = geo.xs[i], ch = n.charAt(i), writable = false;
      var fill = tint ? GT[Math.min(tint.j, 4)] : "#fff", stroke = tint ? GS[Math.min(tint.j, 4)] : C.hair, sw = 3, dash = null, ink = C.ink;
      if (id === "write" && !S.closed) { writable = true; ch = w.wr[i] || ""; dash = "6 8"; stroke = w.bad.indexOf(i) >= 0 ? C.coral : C.purple; ink = C.purple; if (w.dsel === i) { fill = C.accentPale; sw = 6; } }
      if (id === "read" && tint && w.flag.indexOf(tint.j) >= 0) { stroke = C.coral; sw = 6; }
      el("rect", { x: x, y: rowY, width: geo.bwid, height: 104, rx: 16, fill: fill, stroke: stroke, "stroke-width": sw, "stroke-dasharray": dash }, g);
      if (ch) txt(g, ch, x + geo.bwid / 2, rowY + 72, { size: "xl", anchor: "middle", fill: ink });
    }
    /* gap slots (comma step) and the commas themselves */
    if (id === "comma") {
      for (q = 1; q < nd; q++) {
        if (w.commas.indexOf(q) >= 0) continue;
        var gxq = clGapX(q);
        el("rect", { x: gxq - 4, y: rowY + 26, width: 8, height: 52, rx: 4, fill: hov === q ? C.purple : C.hair }, g);
        if (w.hintK === q) el("circle", { cx: gxq, cy: rowY + 52, r: 30, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "4 10", "stroke-linecap": "round" }, g);
        if (sh && sh.k === q) { var sa = anim(sh.at, 500), sg = grp(g, sa ? { class: "np-shake", style: sa } : {}); txt(sg, ",", gxq, rowY + 86, { size: "xl", anchor: "middle", fill: C.coral }); }
      }
    }
    shown.forEach(function (k, ci) {
      var pa = id === "comma" && ci === shown.length - 1 ? anim(w.cAt, 500) : null, cg = grp(g, pa ? { class: "np-pop", style: pa } : {});
      txt(cg, ",", clGapX(k), rowY + 86, { size: "xl", anchor: "middle", fill: C.coralDark });
    });
    /* the place ladder, drawn from the right; a rung lights when the group ending on it is closed */
    var lit = {}, flagRung = {}, psRung = id === "write" && !off && w.dsel >= 0 ? nd - 1 - w.dsel : -1;   /* the place the selected box stands for */
    gs.forEach(function (gq) { if (gq.j < nclosed) lit[gq.lo] = gq.j; });
    if (id === "read") w.flag.forEach(function (fj) { flagRung[gs[fj].lo] = 1; });
    for (p = 0; p < nd; p++) {
      var cx = geo.xs[nd - 1 - p] + geo.bwid / 2, by = bot + 40 + (p % nrows) * 40, lb = tr(RUNG[p]), isLit = lit[p] != null, hi = flagRung[p] || psRung === p;
      el("line", { x1: cx, y1: bot + 2, x2: cx, y2: by - 31, stroke: "#CFC8B4", "stroke-width": 3, "stroke-linecap": "round" }, g);
      if (isLit || hi) {
        var lw = measure(lb, T.micro, BOLD) + 26;
        el("rect", { x: cx - lw / 2, y: by - 30, width: lw, height: 40, rx: 20, fill: flagRung[p] ? C.goodPale : isLit ? GT[Math.min(lit[p], 4)] : C.accentPale, stroke: flagRung[p] ? C.good : isLit ? GS[Math.min(lit[p], 4)] : C.purple, "stroke-width": flagRung[p] ? 5 : 3 }, g);
      }
      txt(g, lb, cx, by, { size: "micro", anchor: "middle", weight: isLit || hi ? BOLD : REG, fill: isLit || hi ? C.ink : C.inkSoft });
    }

    /* ---- comma step: words line, tray ---- */
    var lineY = bot + 40 * nrows + 24, noteY = lineY + 68 + 36, segs = [];
    if (id === "comma" || id === "read") {
      for (j = gs.length - 1; j >= 0; j--) {
        var gq = gs[j]; if (j >= nclosed) continue;
        if (id === "comma") segs.push({ t: gq.v ? clGroupWords(gq) : "—", fill: GT[Math.min(j, 4)], stroke: GS[Math.min(j, 4)] });
        else {
          var a = w.names[j], sel = w.sel === j, bad = w.flag.indexOf(j) >= 0, t;
          if (gq.v === 0) t = a == null ? "___" : a === "nothing" ? "—" : gq.s + " " + tr(CHIPTR[a] || "cNone");
          else t = clGroupWords(gq) + " " + (a == null ? "___" : a === "none" ? "" : a === "nothing" ? "—" : tr(CHIPTR[a]));
          segs.push({ t: t.replace(/\s+$/, ""), fill: GT[Math.min(j, 4)], stroke: bad ? C.coral : sel ? C.purple : GS[Math.min(j, 4)], sw: bad || sel ? 6 : 3 });
        }
      }
      clLine(g, X0, lineY, AW, segs);
      if (gs.some(function (gq) { return gq.j < nclosed && gq.v === 0; })) txt(g, tr("mEmpty"), X0 + 16, noteY, { size: "micro", weight: REG, fill: C.inkSoft, maxw: AW - 32 });
    }
    if (id === "comma") {
      var need = all.length, used = w.commas.length, ux = X0 + need * 118 + 14;
      for (i = 0; i < need; i++) {
        var tx = X0 + i * 118;
        if (i < used) el("rect", { x: tx, y: trayY, width: 104, height: 104, rx: 20, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "6 8" }, g);
        else {
          el("rect", { x: tx, y: trayY, width: 104, height: 104, rx: 20, fill: "#fff", stroke: C.coral, "stroke-width": 3, opacity: w.drag && i === used ? 0.35 : 1 }, g);
          txt(g, ",", tx + 52, trayY + 72, { size: "hero", anchor: "middle", fill: C.coralDark }).setAttribute("opacity", w.drag && i === used ? 0.35 : 1);
        }
      }
      bbtn(g, "undo", "Undo", ux, trayY, 170, 104, tr("undo"), function () { if (w.commas.length) { w.commas.pop(); w.shake = null; w.hintK = 0; sfx.tick(); } }, { kind: "ghost", size: "label", disabled: off || !used });
      chip(g, bw - 40 - 90, trayY + 52, tr("digitsN", { n: nd }), { size: "micro" });
    }
    /* ---- read step: group hit areas and name chips ---- */
    if (id === "read") {
      gs.forEach(function (gq) {
        var x1 = geo.xs[nd - gq.hi], x2 = geo.xs[nd - 1 - gq.lo] + geo.bwid, jj = gq.j;
        if (w.sel === jj) el("rect", { x: x1 - 8, y: rowY - 8, width: x2 - x1 + 16, height: 120, rx: 22, fill: "none", stroke: C.purple, "stroke-width": 6 }, g);
        var hg = grp(g, { class: "btn" }); el("rect", { x: x1, y: rowY, width: x2 - x1, height: 104, fill: "transparent" }, hg);
        mkTap(hg, "g:" + jj, "group", A(function () { w.sel = jj; sfx.tick(); say(tr("sRead"), "info"); }), off);
      });
      var cw = Math.min(220, (AW - 5 * 12) / 6), cur = w.sel >= 0 ? w.names[w.sel] : null;
      CHIPK.forEach(function (key, ci) {
        bbtn(g, "c:" + key, key, X0 + ci * (cw + 12), trayY, cw, 104, tr(CHIPTR[key]), function () { clName(key); }, { kind: "ghost", size: "label", sizes: ["label", "micro"], selected: cur === key, disabled: off });
      });
    }
    /* ---- words step: the line the child builds, and the word chips ---- */
    if (id === "words") {
      var ws = w.line.map(function (k) { return { t: clTokText(k), fill: /^n\d+$/.test(k) ? C.accentPale : C.warmPale, stroke: /^n\d+$/.test(k) ? C.accentLight : C.warm }; });
      clLine(g, X0, lineY, AW, ws);
      if (clHasZero(r)) txt(g, tr("mEmpty"), X0 + 16, noteY, { size: "micro", weight: REG, fill: C.inkSoft, maxw: AW - 32 });
      var kc = r.chips.length + 1, kw = Math.min(190, (AW - (kc - 1) * 8) / kc);
      r.chips.forEach(function (key, ci) {
        bbtn(g, "t:" + key, key, X0 + ci * (kw + 8), trayY, kw, 104, clTokText(key), function () { clTok(key); }, { kind: "ghost", size: "label", sizes: ["label", "micro"], disabled: off });
      });
      bbtn(g, "undo", "Undo", X0 + r.chips.length * (kw + 8), trayY, kw, 104, tr("undo"), function () { if (w.line.length) { w.line.pop(); sfx.tick(); } }, { kind: "ghost", size: "label", disabled: off || !w.line.length });
    }
    /* ---- write step: the keypad, and a tap target over every box ---- */
    if (numer) {
      var kx = bw - 40 - 320, ky = cellsY, KP = [["7", "8", "9"], ["4", "5", "6"], ["1", "2", "3"], ["bs", "0", ""]];
      KP.forEach(function (row, ri) {
        row.forEach(function (k, ci) {
          if (!k) return; var bx = kx + ci * 108, by2 = ky + ri * 108;
          if (k === "bs") clBack(g, bx, by2, off);
          else bbtn(g, "k" + k, "key " + k, bx, by2, 104, 104, k, (function (kk) { return function () { clKey(kk); }; })(k), { kind: "ghost", size: "xl", sizes: ["xl", "prompt"], disabled: off });
        });
      });
      if (!off) for (i = 0; i < nd; i++) (function (bi) {
        var hg2 = grp(g, { class: "btn" });
        el("rect", { x: geo.xs[bi] - 4, y: rowY, width: geo.bwid + 8, height: 104, fill: "transparent" }, hg2);
        mkTap(hg2, "b:" + bi, "box", A(function () { w.dsel = bi; sfx.tick(); }), false);
      })(i);
    }
    /* ---- the comma being dragged (drawn last: its handle must sit on top of everything) ---- */
    if (id === "comma" && !off) {
      var used2 = w.commas.length, need2 = all.length;
      if (w.drag) {
        var dg = grp(g, { "pointer-events": "none" });
        el("rect", { x: w.drag.x - 52, y: w.drag.y - 52, width: 104, height: 104, rx: 20, fill: "#fff", stroke: C.coral, "stroke-width": 4, opacity: 0.95 }, dg);
        txt(dg, ",", w.drag.x, w.drag.y + 20, { size: "hero", anchor: "middle", fill: C.coralDark });
      }
      if (used2 < need2) { var hh = grp(g, { "data-drag": "comma" }); el("circle", { cx: X0 + used2 * 118 + 52, cy: trayY + 52, r: 56, fill: "transparent" }, hh); }
    }
  },
  pillKeys: { sPick: 0, sComma: 0, sRead: 0, sWords: 0, sWrite: 0, sPickZ: 0, mFirst: 0, mNext: 0, mClosed: { k: 3 }, mAllPlaced: 0, mEmpty: 0, mPickGrp: 0, mFilled: 0, mPickBox: 0, mFull: 0,
    rPickFirst: 0, rPickZ: 0, rComma: 0, rRead: 0, rWords: { n: "90,00,500" }, rWrite: { n: "12,06,010" }, missPick: 0, missComma: 0, missRead: 0, missWords: 0, missWrite: 0,
    ansPick: 0, ansComma: { n: "1,00,00,00,000" }, ansRead: 0, ansWords: 0, ansWrite: 0,
    hPf1: 0, hPf2: 0, hPf3: 0, hCm2: 0, hCm3: 0, hRd1: 0, hRd2: 0, hRd3: 0, hRdZ: 0, hWd1: 0, hWd2: 0, hWd3: { w: "ninety lakh five hundred" }, hPt1: 0, hPt3: { a: 12, b: 6, c: 10 }, hZr2: 0, hPz1: 0, hPz2: 0, hPz3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "comma_ladder" });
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
