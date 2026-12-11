// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch5_viral_newtools/class6_ch5_last_two_and_three_digits.html ("Last Two and Three Digits", M4.S25.T25.C152.2D1; the HTML's own id was class6_ch5_last_two_and_three_digits).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S25.T25.C152.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Last Two and Three Digits board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Last Two and Three Digits"></svg>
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
/* Last Two and Three Digits · M4.S25.T25.C152.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 5 Prime Time.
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
var TOOL_ID = "M4.S25.T25.C152.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Last Two and Three Digits
// KEY: last_two_and_three_digits
// PICS: hero_lens2

/* NCERT Ganita Prakash Grade 6 ch 5 "Prime Time": divisibility by 4 and by 8.
   Learning object: a number box, a purple LENS that slides over the last 1-4 digits, two test lights (4 and 8) and a list of the multiples near the lens number.
   The child slides the lens, predicts a light, types what the lens reads, and checks by division. One digit cannot decide 4 (12 and 22); two digits decide 4;
   two digits cannot decide 8 (128 and 228); three digits decide 8. Every number on the board is computed. */
Object.assign(STR, {
  title: ["Last Two and Three Digits", "आख़िरी दो और तीन अंक", "છેલ્લા બે અને ત્રણ અંક"],
  blurb: ["Slide the lens. Read the last digits. Light the 4 and 8 bulbs.", "लेंस खिसकाओ। आख़िरी अंक पढ़ो। 4 और 8 की बत्ती जलाओ।", "લેન્સ સરકાવો. છેલ્લા અંક વાંચો. 4 અને 8 ની બત્તી પ્રગટાવો."],
  finishTitle: ["The last digits decide 4 and 8", "4 और 8 का फ़ैसला आख़िरी अंक करते हैं", "4 અને 8 નો નિર્ણય છેલ્લા અંક કરે છે"],
  /* tasks */
  tRead: ["Type the number inside the lens.", "लेंस के अंदर की संख्या लिखो।", "લેન્સની અંદરની સંખ્યા લખો."],
  tLight: ["Is {n} divisible by {k}? Set the {k} light, then Check.", "क्या {n}, {k} से विभाज्य है? {k} की बत्ती तय करो, फिर जाँचो।", "શું {n}, {k} થી વિભાજ્ય છે? {k} ની બત્તી નક્કી કરો, પછી તપાસો."],
  tLens3: ["8 looks at three digits. Slide the lens over them.", "8 के लिए तीन अंक देखने हैं। लेंस को उन पर खिसकाओ।", "8 માટે ત્રણ અંક જોવાના છે. લેન્સને તેમના પર સરકાવો."],
  tEdit: ["Change the last two digits of {n} to make a new multiple of 8.", "{n} के आख़िरी दो अंक बदलकर 8 का नया गुणज बनाओ।", "{n} ના છેલ્લા બે અંક બદલીને 8 નો નવો ગુણિત બનાવો."],
  tTry: ["The lens shows {v}. Tap the 8 light to test {n}.", "लेंस में {v} है। {n} को परखने के लिए 8 की बत्ती दबाओ।", "લેન્સમાં {v} છે. {n} ચકાસવા 8 ની બત્તી દબાવો."],
  tPal: ["Type the largest 4-digit palindrome divisible by 4.", "4 से विभाज्य सबसे बड़ा 4 अंकों का पैलिंड्रोम लिखो।", "4 થી વિભાજ્ય સૌથી મોટો 4 અંકનો પેલિન્ડ્રોમ લખો."],
  tYear: ["Start at {y}. Step to the next leap year.", "{y} से शुरू करो। अगले लीप वर्ष तक चलो।", "{y} થી શરૂ કરો. આગલા લીપ વર્ષ સુધી જાઓ."],
  tCount: ["How many leap years from 2024 to 2099? Type it.", "2024 से 2099 तक कितने लीप वर्ष हैं? लिखो।", "2024 થી 2099 સુધી કેટલાં લીપ વર્ષ છે? લખો."],
  /* questions */
  pOut: ["The digits outside the lens are hundreds. Why ignore them?", "लेंस के बाहर के अंक सैकड़े हैं। इन्हें क्यों छोड़ें?", "લેન્સની બહારના અંક સેંકડા છે. તેમને કેમ છોડાય?"],
  pWhich4: ["Which digits decide a multiple of 4?", "4 का गुणज कौन-से अंक तय करते हैं?", "4 નો ગુણિત કયા અંક નક્કી કરે છે?"],
  pWhy8: ["Why does 8 need the last three digits?", "8 के लिए आख़िरी तीन अंक क्यों चाहिए?", "8 માટે છેલ્લા ત્રણ અંક કેમ જોઈએ?"],
  pNeed8: ["Which digits decide a multiple of 8?", "8 का गुणज कौन-से अंक तय करते हैं?", "8 નો ગુણિત કયા અંક નક્કી કરે છે?"],
  pOdd: ["Why can 9 at both ends not work?", "दोनों सिरों पर 9 क्यों नहीं चलेगा?", "બંને છેડે 9 કેમ ન ચાલે?"],
  oH100: ["100 is a multiple of 4", "100, 4 का गुणज है", "100, 4 નો ગુણિત છે"], oSmall: ["They are too small", "वे बहुत छोटे हैं", "તે બહુ નાના છે"], oEven: ["They are always even", "वे हमेशा सम हैं", "તે હંમેશા બેકી છે"],
  oL1: ["The last digit", "आख़िरी अंक", "છેલ્લો અંક"], oL2: ["The last 2 digits", "आख़िरी 2 अंक", "છેલ્લા 2 અંક"], oL3: ["The last 3 digits", "आख़िरी 3 अंक", "છેલ્લા 3 અંક"], oF2: ["The first 2 digits", "पहले 2 अंक", "પહેલા 2 અંક"],
  o1000: ["1000 is a multiple of 8", "1000, 8 का गुणज है", "1000, 8 નો ગુણિત છે"], o100: ["100 is a multiple of 8", "100, 8 का गुणज है", "100, 8 નો ગુણિત છે"], o10: ["10 is a multiple of 8", "10, 8 का गुणज है", "10, 8 નો ગુણિત છે"],
  oOdd: ["The number is odd", "संख्या विषम है", "સંખ્યા એકી છે"], oBig: ["9 is too big", "9 बहुत बड़ा है", "9 બહુ મોટો છે"], oPal: ["It is not a palindrome", "यह पैलिंड्रोम नहीं है", "તે પેલિન્ડ્રોમ નથી"],
  /* board words */
  lensReads: ["Lens: {v}", "लेंस: {v}", "લેન્સ: {v}"], leapN: ["Leap years: {v}", "लीप वर्ष: {v}", "લીપ વર્ષ: {v}"],
  nDig: ["{n} digits", "{n} अंक", "{n} અંક"], nDig1: ["1 digit", "1 अंक", "1 અંક"],
  lightK: ["{k} light", "{k} बत्ती", "{k} બત્તી"], rem: ["r", "शेष", "શેષ"],
  multNear: ["Multiples of {k} near {v}: {l}", "{v} के पास {k} के गुणज: {l}", "{v} પાસેના {k} ના ગુણિત: {l}"],
  evidIdle: ["Check by division shows here.", "भाग से जाँच यहाँ दिखेगी।", "ભાગથી ચકાસણી અહીં દેખાશે."],
  /* pill: guidance */
  sayRead: ["The lens window shows two digits.", "लेंस की खिड़की में दो अंक दिखते हैं।", "લેન્સની બારીમાં બે અંક દેખાય છે."],
  sayLight: ["Predict the light. Then Check.", "बत्ती का अनुमान लगाओ, फिर जाँचो।", "બત્તીનું અનુમાન કરો, પછી તપાસો."],
  sayLens: ["Drag the lens edge or tap a digit.", "लेंस का किनारा खींचो या अंक दबाओ।", "લેન્સની કિનાર ખેંચો કે અંક દબાવો."],
  sayEdit: ["Type two digits after {a}.", "{a} के बाद दो अंक लिखो।", "{a} પછી બે અંક લખો."],
  sayTry: ["Tap the 8 light and see.", "8 की बत्ती दबाकर देखो।", "8 ની બત્તી દબાવીને જુઓ."],
  sayPal: ["A palindrome reads the same both ways.", "पैलिंड्रोम दोनों ओर से एक-सा पढ़ा जाता है।", "પેલિન્ડ્રોમ બંને બાજુથી સરખો વંચાય."],
  sayYear: ["Press + and watch the 4 light.", "+ दबाओ और 4 की बत्ती देखो।", "+ દબાવો અને 4 ની બત્તી જુઓ."],
  sayCount: ["Count the leap years. Type the number.", "लीप वर्ष गिनो। संख्या लिखो।", "લીપ વર્ષ ગણો. સંખ્યા લખો."],
  sayPick: ["Look at the lens. Pick an answer.", "लेंस देखो। उत्तर चुनो।", "લેન્સ જુઓ. જવાબ પસંદ કરો."],
  /* pill: actions */
  mDemo4: ["One digit cannot decide 4. Widen the lens.", "एक अंक 4 तय नहीं करता। लेंस बढ़ाओ।", "એક અંક 4 નક્કી ન કરે. લેન્સ વધારો."],
  mDemo8: ["Two digits cannot decide 8. Widen the lens.", "दो अंक 8 तय नहीं करते। लेंस बढ़ाओ।", "બે અંક 8 નક્કી ન કરે. લેન્સ વધારો."],
  mFull: ["Only {n} digits fit here.", "यहाँ सिर्फ़ {n} अंक आएँगे।", "અહીં ફક્ત {n} અંક સમાય."],
  /* pill: right */
  rRead: ["Yes! The lens reads {v}.", "हाँ! लेंस में {v} है।", "હા! લેન્સમાં {v} છે."],
  rOn: ["{s}. The {k} light is on!", "{s}। {k} की बत्ती जल गई!", "{s}. {k} ની બત્તી પ્રગટી!"],
  rOff: ["{s}. The {k} light stays off.", "{s}। {k} की बत्ती बुझी रही।", "{s}. {k} ની બત્તી બંધ રહી."],
  rLens: ["Yes! The lens covers {n} digits.", "हाँ! लेंस {n} अंकों पर है।", "હા! લેન્સ {n} અંક પર છે."],
  rEdit: ["{m} = 8 × {q}. A new multiple of 8!", "{m} = 8 × {q}। 8 का नया गुणज!", "{m} = 8 × {q}. 8 નો નવો ગુણિત!"],
  rTry: ["Two digits cannot decide 8. Go wider!", "दो अंक 8 तय नहीं करते। बढ़ाओ!", "બે અંક 8 નક્કી ન કરે. વધારો!"],
  rPal: ["{n}: {l} ÷ 4 = {q}. The largest!", "{n}: {l} ÷ 4 = {q}। सबसे बड़ा!", "{n}: {l} ÷ 4 = {q}. સૌથી મોટો!"],
  rYear: ["{y}: {l} ÷ 4 = {q}. A leap year!", "{y}: {l} ÷ 4 = {q}। लीप वर्ष!", "{y}: {l} ÷ 4 = {q}. લીપ વર્ષ!"],
  rCount: ["{c} leap years: 2024, 2028 ... 2096.", "{c} लीप वर्ष: 2024, 2028 ... 2096।", "{c} લીપ વર્ષ: 2024, 2028 ... 2096."],
  rPick: ["Right! That is why the lens works.", "सही! इसीलिए लेंस काम करता है।", "સાચું! એટલે જ લેન્સ કામ કરે છે."],
  /* pill: miss */
  missRead: ["Read only the digits inside the lens.", "सिर्फ़ लेंस के अंदर के अंक पढ़ो।", "ફક્ત લેન્સની અંદરના અંક વાંચો."],
  missLight: ["Divide the lens number by {k} and see.", "लेंस की संख्या को {k} से भाग दो।", "લેન્સની સંખ્યાને {k} થી ભાગો."],
  missLens: ["Widen the lens first. Use {n} digits.", "पहले लेंस बढ़ाओ। {n} अंक लो।", "પહેલાં લેન્સ વધારો. {n} અંક લો."],
  missLens2: ["Slide the lens to {n} digits.", "लेंस को {n} अंकों पर खिसकाओ।", "લેન્સને {n} અંક પર સરકાવો."],
  missSame: ["That is {n} again. Choose new digits.", "यह फिर {n} है। नए अंक चुनो।", "આ ફરી {n} છે. નવા અંક પસંદ કરો."],
  missEdit: ["{v} ÷ 8 leaves {m}. Try other digits.", "{v} ÷ 8 में शेष {m}। दूसरे अंक आज़माओ।", "{v} ÷ 8 માં શેષ {m}. બીજા અંક અજમાવો."],
  missTry: ["Tap the 8 light first.", "पहले 8 की बत्ती दबाओ।", "પહેલાં 8 ની બત્તી દબાવો."],
  missPal: ["{n} is not a palindrome.", "{n} पैलिंड्रोम नहीं है।", "{n} પેલિન્ડ્રોમ નથી."],
  missNo4: ["{l} ÷ 4 leaves {m}. Not a multiple.", "{l} ÷ 4 में शेष {m}। गुणज नहीं।", "{l} ÷ 4 માં શેષ {m}. ગુણિત નથી."],
  missSmall: ["{n} works. Find a bigger one.", "{n} चलता है। इससे बड़ा ढूँढो।", "{n} ચાલે છે. તેથી મોટો શોધો."],
  missYear: ["{y}: {l} ÷ 4 leaves {m}. Go on.", "{y}: {l} ÷ 4 में शेष {m}। आगे बढ़ो।", "{y}: {l} ÷ 4 માં શેષ {m}. આગળ વધો."],
  missPast: ["You passed a leap year. Step back.", "आप एक लीप वर्ष से आगे आ गए। पीछे जाओ।", "તમે એક લીપ વર્ષથી આગળ નીકળ્યા. પાછા જાઓ."],
  missCount: ["Not quite. They are 4 years apart.", "ठीक नहीं। ये 4 वर्ष के अंतर पर हैं।", "બરાબર નથી. તે 4 વર્ષના અંતરે છે."],
  missPick: ["Look at the lens again.", "लेंस को फिर देखो।", "લેન્સને ફરી જુઓ."],
  /* pill: answers */
  ansRead: ["The lens reads {v}.", "लेंस में {v} है।", "લેન્સમાં {v} છે."],
  ansOn: ["See: {s}. The {k} light is on.", "देखो: {s}। {k} की बत्ती जलती है।", "જુઓ: {s}. {k} ની બત્તી પ્રગટે છે."],
  ansOff: ["See: {s}. The {k} light is off.", "देखो: {s}। {k} की बत्ती बुझी है।", "જુઓ: {s}. {k} ની બત્તી બંધ છે."],
  ansLens: ["The lens now covers {n} digits.", "लेंस अब {n} अंकों पर है।", "લેન્સ હવે {n} અંક પર છે."],
  ansEdit: ["One answer: {m} = 8 × {q}.", "एक उत्तर: {m} = 8 × {q}।", "એક જવાબ: {m} = 8 × {q}."],
  ansTry: ["Two digits are not enough for 8.", "8 के लिए दो अंक काफ़ी नहीं।", "8 માટે બે અંક પૂરતા નથી."],
  ansPal: ["The largest is 8888: 88 ÷ 4 = 22.", "सबसे बड़ा 8888 है: 88 ÷ 4 = 22।", "સૌથી મોટો 8888 છે: 88 ÷ 4 = 22."],
  ansYear: ["{y}: {l} ÷ 4 = {q}. The next leap year.", "{y}: {l} ÷ 4 = {q}। अगला लीप वर्ष।", "{y}: {l} ÷ 4 = {q}. આગલું લીપ વર્ષ."],
  ansCount: ["There are 19 leap years.", "कुल 19 लीप वर्ष हैं।", "કુલ 19 લીપ વર્ષ છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hLens: ["How many digits does the lens show?", "लेंस कितने अंक दिखा रहा है?", "લેન્સ કેટલા અંક બતાવે છે?"],
  hLast2: ["For 4, look at the last two digits.", "4 के लिए आख़िरी दो अंक देखो।", "4 માટે છેલ્લા બે અંક જુઓ."],
  hLast3: ["For 8, look at the last three digits.", "8 के लिए आख़िरी तीन अंक देखो।", "8 માટે છેલ્લા ત્રણ અંક જુઓ."],
  hDiv: ["Divide only the lens number by {k}.", "सिर्फ़ लेंस की संख्या को {k} से भाग दो।", "ફક્ત લેન્સની સંખ્યાને {k} થી ભાગો."],
  hRd2: ["Look only inside the purple lens.", "सिर्फ़ बैंगनी लेंस के अंदर देखो।", "ફક્ત જાંબલી લેન્સની અંદર જુઓ."],
  hRd3: ["Read the last two digits of {n}.", "{n} के आख़िरी दो अंक पढ़ो।", "{n} ના છેલ્લા બે અંક વાંચો."],
  hLn2: ["8 needs the last three digits.", "8 के लिए आख़िरी तीन अंक चाहिए।", "8 માટે છેલ્લા ત્રણ અંક જોઈએ."],
  hLn3: ["Press + once, or tap the digit {d}.", "+ एक बार दबाओ, या अंक {d} दबाओ।", "+ એક વાર દબાવો, અથવા અંક {d} દબાવો."],
  hE1: ["Only the last two digits can change.", "सिर्फ़ आख़िरी दो अंक बदल सकते हैं।", "ફક્ત છેલ્લા બે અંક બદલાઈ શકે."],
  hE2: ["Test the three-digit lens number by 8.", "लेंस की तीन अंकों की संख्या को 8 से परखो।", "લેન્સની ત્રણ અંકની સંખ્યાને 8 થી ચકાસો."],
  hE3: ["Type two digits and watch the lens.", "दो अंक लिखो और लेंस देखो।", "બે અંક લખો અને લેન્સ જુઓ."],
  hTy2: ["Are two digits enough for 8?", "क्या 8 के लिए दो अंक काफ़ी हैं?", "શું 8 માટે બે અંક પૂરતા છે?"],
  hTy3: ["Tap the 8 light now.", "अब 8 की बत्ती दबाओ।", "હવે 8 ની બત્તી દબાવો."],
  hP1: ["A palindrome reads the same both ways.", "पैलिंड्रोम दोनों ओर से एक-सा पढ़ा जाता है।", "પેલિન્ડ્રોમ બંને બાજુથી સરખો વંચાય."],
  hP2: ["For 4, look at its last two digits.", "4 के लिए उसके आख़िरी दो अंक देखो।", "4 માટે તેના છેલ્લા બે અંક જુઓ."],
  hP3: ["Start with 8 at both ends.", "दोनों सिरों पर 8 से शुरू करो।", "બંને છેડે 8 થી શરૂ કરો."],
  hY1: ["The lens shows the last two digits.", "लेंस आख़िरी दो अंक दिखाता है।", "લેન્સ છેલ્લા બે અંક બતાવે છે."],
  hY2: ["Watch for the 4 light to turn on.", "देखो 4 की बत्ती कब जलती है।", "જુઓ 4 ની બત્તી ક્યારે પ્રગટે છે."],
  hY3: ["Press + until the light is on.", "बत्ती जलने तक + दबाओ।", "બત્તી પ્રગટે ત્યાં સુધી + દબાવો."],
  hC1: ["Leap years here are multiples of 4.", "यहाँ लीप वर्ष 4 के गुणज हैं।", "અહીં લીપ વર્ષ 4 ના ગુણિત છે."],
  hC2: ["Count 2024, 2028, 2032 ... up to 2099.", "गिनो 2024, 2028, 2032 ... 2099 तक।", "ગણો 2024, 2028, 2032 ... 2099 સુધી."],
  hC3: ["The last one is 2096. Count the jumps.", "आख़िरी 2096 है। छलाँगें गिनो।", "છેલ્લું 2096 છે. કૂદકા ગણો."],
  hPk1: ["Look at the lens and the lights.", "लेंस और बत्तियों को देखो।", "લેન્સ અને બત્તીઓ જુઓ."],
  hPk3a: ["Read the bottom row: digits × 100.", "नीचे की पंक्ति पढ़ो: अंक × 100।", "નીચેની પંક્તિ વાંચો: અંક × 100."],
  hPk3b: ["{a} and {b} both end in {dd}. Compare.", "{a} और {b} दोनों {dd} पर खत्म हैं। तुलना करो।", "{a} અને {b} બંને {dd} પર પૂરા થાય. સરખાવો."],
  hPk3c: ["Read the bottom row: 1000 ÷ 8.", "नीचे की पंक्ति पढ़ो: 1000 ÷ 8।", "નીચેની પંક્તિ વાંચો: 1000 ÷ 8."],
  hPk3d: ["{a} and {b} end alike. Do both work?", "{a} और {b} एक-से खत्म हैं। क्या दोनों चलें?", "{a} અને {b} સરખા પૂરા થાય. શું બંને ચાલે?"],
  hPk3e: ["Its last digit is 9, an odd number.", "इसका आख़िरी अंक 9 है, यानी विषम।", "તેનો છેલ્લો અંક 9 છે, એટલે એકી."],
  hPk2: ["Think about what the lens hides.", "सोचो लेंस के बाहर क्या छिपा है।", "વિચારો લેન્સની બહાર શું છુપાયું છે."],
  /* hint card */
  wOn: ["{s}, so the {k} light is on.", "{s}, इसलिए {k} की बत्ती जलती है।", "{s}, તેથી {k} ની બત્તી પ્રગટે છે."],
  wOut: ["Outside the lens: {s}.", "लेंस के बाहर: {s}।", "લેન્સની બહાર: {s}."],
  wOut2: ["So the digits outside never change the answer.", "इसलिए बाहर के अंक उत्तर नहीं बदलते।", "તેથી બહારના અંક જવાબ બદલતા નથી."],
  wLeap: ["2024, 2028 ... 2096: (2096 − 2024) ÷ 4 + 1 = 19.", "2024, 2028 ... 2096: (2096 − 2024) ÷ 4 + 1 = 19।", "2024, 2028 ... 2096: (2096 − 2024) ÷ 4 + 1 = 19."],
  wYear: ["28 ÷ 4 = 7, so 2028 is a leap year.", "28 ÷ 4 = 7, इसलिए 2028 लीप वर्ष है।", "28 ÷ 4 = 7, તેથી 2028 લીપ વર્ષ છે."],
  wOdd: ["A number ending in 9 is odd, and 98 is not a multiple of 4.", "9 पर खत्म होने वाली संख्या विषम है, और 98, 4 का गुणज नहीं।", "9 પર પૂરી થતી સંખ્યા એકી છે, અને 98, 4 નો ગુણિત નથી."],
  wLast: ["{a} and {b} both end in {dd}, but only {m} is a multiple of {k}.", "{a} और {b} दोनों {dd} पर खत्म होते हैं, पर {k} का गुणज सिर्फ़ {m} है।", "{a} અને {b} બંને {dd} પર પૂરા થાય છે, પણ {k} નો ગુણિત ફક્ત {m} છે."]
});

/* ---------------------------------------------------------------- the rounds (the six cards of the plan) ---- */
var RR = [
  { lens0: 2, k: 4, wl: 2, steps: ["read", "light", "pick"], show: 8536,
    spec: { read: { kind: "read", n: 8536, fix: 2, max: 3 }, light: { kind: "light", n: 8536, ask: 4 }, pick: { kind: "pick", show: 8536, k: 4 } },
    pick: ["pOut", "oH100", ["oH100", "oSmall", "oEven"]], hp3: "hPk3a" },
  { lens0: 1, k: 4, wl: 2, steps: ["lightA", "lightB", "pick"], show: 1736,
    spec: { lightA: { kind: "light", n: 1732, ask: 4 }, lightB: { kind: "light", n: 1736, ask: 4 }, pick: { kind: "pick", show: 1736, k: 4 } },
    pick: ["pWhich4", "oL2", ["oL1", "oL2", "oF2"]], hp3: "hPk3b", hd: [4, 1732] },
  { lens0: 2, k: 8, wl: 3, keep: "85", steps: ["lens", "edit", "pick"], show: 8552,
    spec: { lens: { kind: "lens", n: 8560, need: 3, k: 8 }, edit: { kind: "edit", n: 8560, fix: 3, max: 2, k: 8 }, pick: { kind: "pick", show: 8552, k: 8, useMade: true } },
    pick: ["pWhy8", "o1000", ["o100", "o1000", "o10"]], hp3: "hPk3c" },
  { lens0: 2, k: 8, wl: 3, steps: ["try", "light", "pick"], show: 1128,
    spec: { try: { kind: "try", n: 1128, fix: 2, k: 8 }, light: { kind: "light", n: 1128, ask: 8 }, pick: { kind: "pick", show: 1128, k: 8 } },
    pick: ["pNeed8", "oL3", ["oL2", "oL1", "oL3"]], hp3: "hPk3d", hd: [8, 1128] },
  { lens0: 2, k: 4, wl: 2, steps: ["type", "pick"], show: 8888,
    spec: { type: { kind: "pal", fix: 2, max: 4, k: 4 }, pick: { kind: "pick", show: 8888, k: 4 } },
    pick: ["pOdd", "oOdd", ["oBig", "oPal", "oOdd"]], hp3: "hPk3e" },
  { lens0: 2, k: 4, wl: 2, steps: ["year", "count"], show: 2028,
    spec: { year: { kind: "year", k: 4, fix: 2 }, count: { kind: "count", max: 2 } } }
];

/* ---------------------------------------------------------------- maths helpers (all numbers on the board come from here) ---- */
var TW = 130, TG = 12, TH = 116, GEO = { tx0: 0, ty: 0, tiles: [], grip: null, keys: [], lights: {}, k: 2 };
function pad(v, k) { var s = String(v); while (s.length < k) s = "0" + s; return s; }
function pow10(k) { return Math.pow(10, k); }
function lensV(n, k) { return n % pow10(k); }
function needDig(k) { return k === 4 ? 2 : 3; }
function divS(v, k) { var q = Math.floor(v / k), m = v % k; return v + " ÷ " + k + " = " + q + (m ? " " + tr("rem") + " " + m : ""); }
function nDigS(n) { return n === 1 ? tr("nDig1") : tr("nDig", { n: n }); }
function multList(v, k) { var lo = Math.floor(v / k) * k; return v % k === 0 ? (v >= k ? [v - k, v, v + k] : [v, v + k, v + 2 * k]) : [lo, lo + k]; }
function spOf() { return roundOf().spec[stepId()]; }
function adjustable(s) { return !S.closed && (s.kind === "light" || s.kind === "lens"); }
function kOf(s, r) { return s.ask || s.k || r.k; }
function lensK(s, w) { return s.fix || w.lens; }
function digitsFor(r, s, w) {   /* the four number-box cells ("" = an empty cell) */
  var d = [], i, t = w.typed || "";
  if (s.kind === "edit") { d = String(r.keep).split(""); for (i = 0; i < 2; i++) d.push(t.charAt(i)); return d; }
  if (s.kind === "pal") { for (i = 0; i < 4; i++) d.push(t.charAt(i)); return d; }
  if (s.kind === "year") return String(w.year).split("");
  if (s.kind === "pick") return String(s.useMade && w.made ? w.made : s.show).split("");
  if (s.kind === "count") return String(2024).split("");
  return String(s.n).split("");
}
function numOf(d) { return d.indexOf("") < 0 && d.join("").length === 4 ? Number(d.join("")) : null; }
function lensStr(d, k) { return d.slice(4 - k).map(function (c) { return c || "_"; }).join(""); }
function demoFor(k, n) {   /* two numbers that end in the SAME digits as n: one is a multiple, one is not (computed, never typed) */
  var p = k === 4 ? 10 : 100, dd = k === 4 ? n % 10 : n % 100, own = Math.floor(n / p) % 10, lo, a, b, c;
  if (k === 4) dd = dd % 2 === 0 ? dd : 2; else dd = dd % 4 === 0 ? dd : 8;
  a = [1, 3].filter(function (t) { return t !== own; })[0]; b = [2, 4].filter(function (t) { return t !== own; })[0];
  c = [a * p + dd, b * p + dd].sort(function (x, y) { return x - y; });
  return { k: k, a: c[0], b: c[1], dd: dd };
}
function setLens(k) { var w = S.w, s = spOf(); if (!adjustable(s)) return; k = clampN(k, 1, 4); if (k !== w.lens) { w.lens = k; w.demo = null; w.chk = false; } sfx.tick(); }
function typeKey(c) { var w = S.w, s = spOf(); if ((w.typed || "").length >= s.max) { softMiss(tr("mFull", { n: s.max })); return; } w.typed += c; w.chk = false; sfx.tick(); }
function tapLight(k) {
  var w = S.w, s = spOf(), r = roundOf();
  if (s.kind === "try" || w.lens < needDig(k)) {   /* the lens is too narrow for this test: show why, with two numbers that end alike */
    w.demo = demoFor(k, s.n); if (s.kind === "try") w.seen = true;
    sfx.tick(); say(tr(k === 4 ? "mDemo4" : "mDemo8"), "info"); return;
  }
  var p = w.p[String(k)]; w.p[String(k)] = p === true ? false : true; sfx.tick();
}
function yearStep(d) { var w = S.w; w.year = clampN(w.year + d, 2024, 2099); w.chk = false; sfx.tick(); }

/* ---------------------------------------------------------------- the engine ---- */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { lens: r.lens0, p: { "4": null, "8": null }, typed: "", demo: null, seen: false, chk: false, year: 2024, made: 0 }; },
  onStep: function (r, id, w) { w.typed = ""; w.demo = null; w.chk = false; w.seen = false; w.p = { "4": null, "8": null }; },
  task: function (r, id, w) {
    var s = r.spec[id];
    switch (s.kind) {
      case "read": return tr("tRead");
      case "light": return tr("tLight", { n: s.n, k: s.ask });
      case "lens": return tr("tLens3");
      case "edit": return tr("tEdit", { n: s.n });
      case "try": return tr("tTry", { v: pad(lensV(s.n, 2), 2), n: s.n });
      case "pal": return tr("tPal");
      case "year": return tr("tYear", { y: 2024 });
      case "count": return tr("tCount");
    }
    return tr(r.pick[0]);
  },
  say: function (r, id, w) {
    var s = r.spec[id];
    switch (s.kind) {
      case "read": return tr("sayRead"); case "light": return tr("sayLight"); case "lens": return tr("sayLens"); case "edit": return tr("sayEdit", { a: r.keep });
      case "try": return tr("sayTry"); case "pal": return tr("sayPal"); case "year": return tr("sayYear"); case "count": return tr("sayCount");
    }
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    var s = r.spec[id];
    switch (s.kind) {
      case "read": return w.typed.length > 0; case "light": return w.p[String(s.ask)] !== null; case "edit": return w.typed.length === 2;
      case "pal": return w.typed.length === 4; case "year": return w.year !== 2024; case "count": return w.typed.length > 0;
    }
    return true;
  },
  judge: function (r, id, w) {
    var s = r.spec[id], v, t, m;
    w.chk = true;
    switch (s.kind) {
      case "read": v = lensV(s.n, s.fix); return Number(w.typed) === v ? null : { kind: "read" };
      case "light":
        if (w.lens < needDig(s.ask)) return { kind: "lens", n: needDig(s.ask) };
        return w.p[String(s.ask)] === (s.n % s.ask === 0) ? null : { kind: "wrong", k: s.ask };
      case "lens": return w.lens === s.need ? null : { kind: "lens", n: s.need };
      case "try": return w.seen ? null : { kind: "try" };
      case "edit":
        m = Number(r.keep + w.typed); w.made = m;
        if (m === s.n) return { kind: "same", n: s.n };
        return m % 8 === 0 ? null : { kind: "no", v: lensV(m, 3), m: m % 8 };
      case "pal":
        t = Number(w.typed); w.made = t;
        if (w.typed.charAt(0) === "0" || w.typed !== w.typed.split("").reverse().join("")) return { kind: "pal", n: w.typed };
        if (t % 4 !== 0) return { kind: "no4", l: t % 100, m: (t % 100) % 4 };
        return t === 8888 ? null : { kind: "small", n: t };
      case "year":
        if (w.year === 2028) return null;
        return w.year % 4 === 0 ? { kind: "past" } : { kind: "no", y: w.year, l: w.year % 100, m: (w.year % 100) % 4 };
      case "count": return Number(w.typed) === 19 ? null : { kind: "count" };
    }
    return null;
  },
  reveal: function (r, id, w) {
    var s = r.spec[id];
    switch (s.kind) {
      case "read": w.typed = String(lensV(s.n, s.fix)); break;
      case "light": w.lens = Math.max(w.lens, needDig(s.ask)); w.p[String(s.ask)] = s.n % s.ask === 0; w.chk = true; break;
      case "lens": w.lens = s.need; break;
      case "try": w.seen = true; w.demo = demoFor(8, s.n); break;
      case "edit": w.typed = "52"; w.made = Number(r.keep + "52"); break;
      case "pal": w.typed = "8888"; w.made = 8888; break;
      case "year": w.year = 2028; break;
      case "count": w.typed = "19"; break;
    }
    w.chk = true;
  },
  pick: function (r) { var p = r.pick; return { opts: p[2].map(function (k) { return tr(k); }), ans: tr(p[1]) }; },
  truth: function (r) { return r.pick ? tr(r.pick[1]) : "19"; },
  msg: function (r, id, kind, j) {
    var s = r.spec[id], w = S.w, v, k, m, q;
    switch (s.kind) {
      case "read": v = pad(lensV(s.n, s.fix), s.fix);
        return kind === "right" ? tr("rRead", { v: v }) : kind === "ans" ? tr("ansRead", { v: v }) : tr("missRead");
      case "light":
        k = s.ask; v = lensV(s.n, Math.max(w.lens, needDig(k))); m = s.n % k === 0;
        if (kind === "right") return tr(m ? "rOn" : "rOff", { s: divS(v, k), k: k });
        if (kind === "ans") return tr(m ? "ansOn" : "ansOff", { s: divS(v, k), k: k });
        return j && j.kind === "lens" ? tr("missLens", { n: j.n }) : tr("missLight", { k: k });
      case "lens": return kind === "right" ? tr("rLens", { n: s.need }) : kind === "ans" ? tr("ansLens", { n: s.need }) : tr("missLens2", { n: s.need });
      case "try": return kind === "miss" ? tr("missTry") : kind === "ans" ? tr("ansTry") : tr("rTry");
      case "edit":
        m = Number(r.keep + w.typed); q = m / 8;
        if (kind === "right") return tr("rEdit", { m: m, q: q });
        if (kind === "ans") return tr("ansEdit", { m: 8552, q: 1069 });
        return j && j.kind === "same" ? tr("missSame", { n: j.n }) : tr("missEdit", { v: j ? j.v : 0, m: j ? j.m : 0 });
      case "pal":
        if (kind === "right") return tr("rPal", { n: 8888, l: 88, q: 22 });
        if (kind === "ans") return tr("ansPal");
        return !j ? tr("missPal", { n: "" }) : j.kind === "pal" ? tr("missPal", { n: j.n }) : j.kind === "no4" ? tr("missNo4", { l: j.l, m: j.m }) : tr("missSmall", { n: j.n });
      case "year":
        if (kind === "right") return tr("rYear", { y: 2028, l: 28, q: 7 });
        if (kind === "ans") return tr("ansYear", { y: 2028, l: 28, q: 7 });
        return j && j.kind === "no" ? tr("missYear", { y: j.y, l: j.l, m: j.m }) : tr("missPast");
      case "count": return kind === "right" ? tr("rCount", { c: 19 }) : kind === "ans" ? tr("ansCount") : tr("missCount");
    }
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    var s = r.spec[id];
    switch (s.kind) {
      case "light": return [tr("hLens"), tr(s.ask === 4 ? "hLast2" : "hLast3"), tr("hDiv", { k: s.ask })];
      case "read": return [tr("hLens"), tr("hRd2"), tr("hRd3", { n: s.n })];
      case "lens": return [tr("hLens"), tr("hLn2"), tr("hLn3", { d: String(s.n).charAt(1) })];
      case "edit": return [tr("hE1"), tr("hE2"), tr("hE3")];
      case "try": return [tr("hLens"), tr("hTy2"), tr("hTy3")];
      case "pal": return [tr("hP1"), tr("hP2"), tr("hP3")];
      case "year": return [tr("hY1"), tr("hY2"), tr("hY3")];
      case "count": return [tr("hC1"), tr("hC2"), tr("hC3")];
    }
    var dm = r.hd ? demoFor(r.hd[0], r.hd[1]) : null;
    return [tr("hPk1"), tr("hPk2"), tr(r.hp3, dm ? { a: dm.a, b: dm.b, dd: pad(dm.dd, dm.k === 4 ? 1 : 2) } : null)];
  },
  working: function (r) {
    var n = r.show, kk = r.wl, k = r.k, v, p, ls = [];
    if (r === RR[5]) return [tr("wYear"), tr("wLeap")];
    if (r.hd) { var dm = demoFor(r.hd[0], r.hd[1]); ls.push(tr("wLast", { a: dm.a, b: dm.b, dd: pad(dm.dd, dm.k === 4 ? 1 : 2), k: dm.k, m: dm.a % dm.k === 0 ? dm.a : dm.b })); }
    if (r === RR[4]) return [tr("wOdd"), tr("wOn", { s: divS(88, 4), k: 4 })];
    if (r === RR[2] && S.w && S.w.made) n = S.w.made;
    v = lensV(n, kk); p = pow10(kk);
    ls.push(tr("wOn", { s: divS(v, k), k: k }));
    ls.push(tr("wOut", { s: (n - v) + " = " + ((n - v) / p) + " × " + p + ", " + divS(p, k) }));
    ls.push(tr("wOut2"));
    return ls;
  },
  snap: function (r, w, id) {
    var s = r.spec[id], d = digitsFor(r, s, w), n = numOf(d);
    return { number: n === null ? d.join("") : String(n), lensDigits: lensK(s, w), lights: { four: w.p["4"], eight: w.p["8"] }, answer: w.typed || "", cardIndex: S.i, year: w.year };
  },
  solve: function (r, id, w) { var s = r.spec[id]; if (s.kind === "try") { w.seen = true; w.demo = demoFor(8, s.n); } else if (s.kind === "light") { w.lens = Math.max(w.lens, needDig(s.ask)); w.p[String(s.ask)] = s.n % s.ask === 0; } else if (s.kind !== "pick") this.reveal(r, id, w); w.chk = false; },
  wrong: function (r, id, w) {
    var s = r.spec[id];
    switch (s.kind) {
      case "read": w.typed = "99"; break;
      case "light": w.lens = Math.max(w.lens, needDig(s.ask)); w.p[String(s.ask)] = !(s.n % s.ask === 0); break;
      case "lens": w.lens = s.need === 3 ? 2 : 3; break;
      case "try": w.seen = false; break;
      case "edit": w.typed = "60"; break;
      case "pal": w.typed = "9999"; break;
      case "year": w.year = 2026; break;
      case "count": w.typed = "18"; break;
    }
  },
  introArt: function (g, x, y, w, h) {
    var d = ["8", "5", "3", "6"], i, tx = x + (w - 4 * 70 - 3 * 8) / 2;
    for (i = 0; i < 4; i++) { el("rect", { x: tx + i * 78, y: y + h / 2 - 40, width: 70, height: 80, rx: 12, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); txt(g, d[i], tx + i * 78 + 35, y + h / 2 + 22, { size: "xl", anchor: "middle", fill: C.ink }); }
    el("rect", { x: tx + 2 * 78 - 8, y: y + h / 2 - 52, width: 2 * 70 + 8 + 16, height: 104, rx: 20, fill: "none", stroke: C.purple, "stroke-width": 7 }, g);
  },
  pointer: function (kind, x, y, name) {
    var s = spOf(), w = S.w;
    if (name !== "lens" || !adjustable(s) || (kind !== "down" && kind !== "move")) return;
    var k = 4 - clampN(Math.round((x - GEO.tx0 - TW / 2) / (TW + TG)), 0, 3);
    if (k !== w.lens) { w.lens = k; w.demo = null; w.chk = false; sfx.tick(); }
  },
  geo: function () { return GEO; },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), s = r.spec[id], w = S.w, pk = isPick(id), kind = s.kind, i, k = kOf(s, r);
    var keypad = kind === "read" || kind === "edit" || kind === "pal" || kind === "count", PW = pk ? 330 : keypad ? 456 : 360;
    var x0 = 44, px = bw - 44 - PW, LW = px - 30 - x0, ext = Math.max(0, bh - 464);
    TW = Math.min(176, Math.floor((LW - 3 * TG) / 4)); TH = Math.round(116 + ext * 0.45);   /* the number box grows with the room the board has */
    var d = digitsFor(r, s, w), kl = pk ? clampN(w.lens, 1, 4) : lensK(s, w), adj = adjustable(s), n = numOf(d);
    var ty = 84 + ext * 0.12, yA = ty + TH + 62 + ext * 0.25, yB = yA + 84, tx0 = x0 + (LW - (4 * TW + 3 * TG)) / 2;
    GEO = { tx0: tx0, ty: ty, tiles: [], grip: null, keys: [], lights: {}, k: kl };
    /* ---- count: the leap years laid out as chips; every other kind: the number box + lens ---- */
    if (kind === "count") {
      var cs = ["2024", "2028", "2032", "2096"], cw = 150, gap = (LW - 4 * cw) / 3, gl = ["+4", "+4", "…"];
      cs.forEach(function (c, j) {
        var cx = x0 + j * (cw + gap); pill2(g, cx, ty + TH / 2 - 38, cw, 76, c, { size: "label", stroke: C.purple, fill: "#F1F0FF" });
        if (j < 3) txt(g, gl[j], cx + cw + gap / 2, ty + TH / 2 + 11, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG });
      });
    } else {
      for (i = 0; i < 4; i++) {
        var tx = tx0 + i * (TW + TG), inL = i >= 4 - kl, ch = d[i], tg = grp(g, adj ? { class: "btn" } : {});
        el("rect", { x: tx, y: ty, width: TW, height: TH, rx: 18, fill: ch ? (inL ? "#fff" : "#EEF1F6") : "#FBFBFD", stroke: ch ? (inL ? C.accent : C.hair) : "#B8C4D4", "stroke-width": 3, "stroke-dasharray": ch ? null : "8 8" }, tg);
        if (ch) { var fs = Math.min(96, Math.round(TH * 0.62)); txt(tg, ch, tx + TW / 2, ty + TH / 2 + fs * 0.35, { size: "display", anchor: "middle", fill: inL ? C.ink : "#8A93A3" }).setAttribute("font-size", fs); }
        if (adj) mkTap(tg, "tile:" + i, "digit " + (i + 1), A((function (kk) { return function () { setLens(kk); }; })(4 - i)), false);
        GEO.tiles.push([tx + TW / 2, ty + TH / 2]);
        txt(g, ["1000", "100", "10", "1"][i], tx + TW / 2, ty + TH + 46, { size: "micro", anchor: "middle", fill: inL ? C.accent : C.inkSoft, weight: REG });
      }
      var fx = tx0 + (4 - kl) * (TW + TG) - 10, fw = kl * TW + (kl - 1) * TG + 20;
      el("rect", { x: fx, y: ty - 12, width: fw, height: TH + 24, rx: 24, fill: "none", stroke: C.purple, "stroke-width": 8, "pointer-events": "none" }, g);
      if (adj) {
        var gh = grp(g, { "data-drag": "lens" });   /* the grip is drawn LAST on the number box so nothing swallows the press */
        el("circle", { cx: fx, cy: ty - 12, r: 40, fill: "transparent" }, gh);
        el("circle", { cx: fx, cy: ty - 12, r: 26, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, gh);
        el("path", { d: "M" + (fx - 5) + " " + (ty - 21) + " l-9 9 l9 9 M" + (fx + 5) + " " + (ty - 21) + " l9 9 l-9 9", fill: "none", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round", "pointer-events": "none" }, gh);
        GEO.grip = [fx, ty - 12];
      }
    }
    /* ---- row A: what the lens reads | the multiples near it (or the check by division on a question step) ---- */
    var vStr = kind === "count" ? (w.typed || "_") : kind === "read" ? (w.typed || "_") : lensStr(d, kl), vNum = n === null ? null : lensV(n, kl);
    var lt = kind === "count" ? tr("leapN", { v: vStr }) : tr("lensReads", { v: vStr }), lwid = Math.max(230, measure(lt, T.label) + 50);
    pill2(g, x0, yA, lwid, 72, lt, { size: "label", stroke: C.purple, fill: "#F1F0FF" });
    var rx0 = x0 + lwid + 20, rw = LW - lwid - 20;
    if (pk) { if (vNum !== null) pill2(g, rx0, yA, rw, 72, divS(vNum, k), { size: "label", fill: vNum % k === 0 ? C.goodPale : "#fff", stroke: vNum % k === 0 ? C.good : C.hair, ink: vNum % k === 0 ? C.goodDark : C.ink }); }
    else if (kind !== "count" && kind !== "read" && vNum !== null) {
      var kk2 = kind === "lens" ? 8 : k, mv = vNum;
      pill2(g, rx0, yA, rw, 72, tr("multNear", { k: kk2, v: pad(mv, kl), l: multList(mv, kk2).join(", ") }), { size: "label", fill: "#fff", stroke: C.hair, ink: C.inkSoft });
    }
    /* ---- row B: the check by division, or the two-number demo; on a question step: why the outside digits do not matter ---- */
    if (pk) {
      if (n !== null && kl < 4) { var o = n - vNum, p = pow10(kl); pill2(g, x0, yB, LW, 72, o + " = " + (o / p) + " × " + p + "  ·  " + divS(p, k), { size: "label", fill: "#fff", stroke: C.hair, ink: C.inkSoft }); }
    } else if (w.demo) {
      var dm = w.demo, hw = (LW - 16) / 2;
      [dm.a, dm.b].forEach(function (a, j) {
        var ok = a % dm.k === 0; pill2(g, x0 + j * (hw + 16), yB, hw, 72, divS(a, dm.k), { size: "label", fill: ok ? C.goodPale : C.warmPale, stroke: ok ? C.good : C.coral, ink: ok ? C.goodDark : C.coralDark });
      });
    } else if (w.chk && n !== null && kind !== "lens" && kind !== "read" && kind !== "count" && kind !== "try") {
      var ev = kind === "year" ? divS(n % 100, 4) : divS(lensV(n, Math.max(kl, kind === "light" ? needDig(s.ask) : kl)), k);
      pill2(g, x0, yB, LW, 72, ev, { size: "label", fill: "#fff", stroke: C.hair, ink: C.ink });
    } else if (kind === "year" && n !== null) pill2(g, x0, yB, LW, 72, divS(n % 100, 4), { size: "label", fill: n % 4 === 0 ? C.goodPale : "#fff", stroke: n % 4 === 0 ? C.good : C.hair, ink: n % 4 === 0 ? C.goodDark : C.ink });
    else if (kind === "light" || kind === "edit" || kind === "pal") pill2(g, x0, yB, LW, 72, tr("evidIdle"), { size: "label", fill: "#fff", stroke: C.hair, ink: C.inkSoft });
    /* ---- the side panel ---- */
    function light(kx, y, spec) {
      var st = spec.state, lit = st === "on" || st === "yes", b, cx = px + 56, cy = y + 52, wd = PW, rays = st === "on", j;
      if (spec.fn) b = bbtn(g, "light" + kx, kx + " light", px, y, wd, 104, null, spec.fn, { kind: lit ? "warm" : "ghost", size: "prompt", disabled: !!spec.off, dim: true });
      else { b = grp(g, { opacity: spec.off ? 0.5 : 1 }); el("rect", { x: px, y: y, width: wd, height: 104, rx: 26, fill: lit ? C.warmPale : "#fff", stroke: lit ? C.warm : C.hair, "stroke-width": 3 }, b); }
      if (rays) for (j = 0; j < 8; j++) { var a = polar([cx, cy], 38, j * 45), c2 = polar([cx, cy], 48, j * 45); el("line", { x1: a[0], y1: a[1], x2: c2[0], y2: c2[1], stroke: C.star, "stroke-width": 5, "stroke-linecap": "round", "pointer-events": "none" }, b); }
      el("circle", { cx: cx, cy: cy, r: 30, fill: st === "on" ? "#FFD94A" : st === "yes" ? "#FFF1B5" : "#E5E8EE", stroke: lit ? C.starEdge : "#9AA7B8", "stroke-width": 4, "pointer-events": "none" }, b);
      if (st === "yes") el("circle", { cx: cx, cy: cy, r: 42, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round", "pointer-events": "none" }, b);
      txt(b, tr("lightK", { k: kx }), px + 108, cy + 11, { size: "label", fill: C.ink, maxw: wd - 108 - 96, sizes: ["label", "micro"] });
      txt(b, st === "unk" ? "?" : st === "yes" || st === "on" ? tr("yes") : st === "dash" ? "–" : tr("no"), px + wd - 18, cy + 11, { size: "label", anchor: "end", fill: lit ? C.warmDark : C.inkSoft });
      GEO.lights[kx] = [px + wd / 2, y + 52];
    }
    function stOf(kx) { var p = w.p[String(kx)]; return p === null ? "unk" : p ? "yes" : "no"; }
    if (keypad) {
      var kd = [["1", "2", "3", "back"], ["4", "5", "6", "clr"], ["7", "8", "9", "0"]];
      kd.forEach(function (row, ri) { row.forEach(function (c, ci) {
        var kx = px + ci * 114, ky = 44 + ri * 114, f = (function (cc) { return function () { if (cc === "back") { w.typed = w.typed.slice(0, -1); w.chk = false; sfx.tick(); } else if (cc === "clr") { w.typed = ""; w.chk = false; sfx.tick(); } else typeKey(cc); }; })(c);
        if (c === "back") mkIconBtn(g, "key:back", "delete", kx, ky, 104, 104, function (gg, cx, cy, col) { el("path", { d: "M" + (cx + 16) + " " + (cy - 13) + " h-22 l-14 13 l14 13 h22 z M" + (cx - 3) + " " + (cy - 6) + " l10 12 M" + (cx + 7) + " " + (cy - 6) + " l-10 12", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg); }, null, f, { kind: "ghost", size: "prompt", disabled: S.closed || !w.typed });
        else bbtn(g, "key:" + c, c === "clr" ? "clear" : c, kx, ky, 104, 104, c === "clr" ? "C" : c, f, { kind: "ghost", size: "xl", disabled: S.closed });
        GEO.keys.push([c, kx + 52, ky + 52]);
      }); });
    } else if (kind === "year") {
      stepper(g, "yr", px, 44, PW, 104, String(w.year), function () { yearStep(-1); }, function () { yearStep(1); }, { off: S.closed, minusOff: w.year <= 2024, plusOff: w.year >= 2099 });
      light(4, 160, { state: w.year % 4 === 0 ? "on" : "no" });
    } else if (pk) {
      var tk = s.k, other = tk === 4 ? 8 : 4, lit = (n !== null && n % tk === 0);
      light(4, ty - 24, tk === 4 ? { state: lit ? "on" : "no" } : { state: "dash", off: true });
      light(8, ty - 24 + 116, tk === 8 ? { state: lit ? "on" : "no" } : { state: "dash", off: true });
    } else {
      stepper(g, "lens", px, 44, PW, 104, nDigS(kl), function () { setLens(w.lens - 1); }, function () { setLens(w.lens + 1); }, { off: !adj, minusOff: w.lens <= 1, plusOff: w.lens >= 4 });
      var l4 = kind === "light" && s.ask === 4, l8 = (kind === "light" && s.ask === 8) || kind === "try";
      light(4, 160, l4 ? { state: stOf(4), fn: function () { tapLight(4); } } : { state: "dash", off: true });
      light(8, 276, l8 ? { state: kind === "try" ? "unk" : stOf(8), fn: function () { tapLight(8); } } : { state: "dash", off: true });
    }
  }
};
ENG.pillKeys = (function () {
  var o = {}, k;
  for (k in STR) if (/^(say|m[A-Z]|r[A-Z]|miss|ans|h[A-Z0-9])/.test(k) && !/^(rem)$/.test(k)) o[k] = { n: 3, a: 1234, v: "528", k: 8, m: 4, q: 1069, y: 2028, l: 28, c: 19, d: 6, s: "528 ÷ 8 = 66 " + "r" + " 7" };
  return o;
})();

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "last_two_and_three_digits" });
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
