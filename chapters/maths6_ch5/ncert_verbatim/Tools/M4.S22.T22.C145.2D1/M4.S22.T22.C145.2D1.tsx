// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch5_viral_newtools/class6_ch5_last_digit_lens.html ("Last Digit Lens", M4.S22.T22.C145.2D1; the HTML's own id was class6_ch5_last_digit_lens).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S22.T22.C145.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Last Digit Lens board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Last Digit Lens"></svg>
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
/* Last Digit Lens · M4.S22.T22.C145.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 5 Prime Time.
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
var TOOL_ID = "M4.S22.T22.C145.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Last Digit Lens
// KEY: last_digit_lens
// PICS: hero_lens

/* NCERT Ganita Prakash Grade 6 ch 5 (Prime Time), divisibility by 10, 5 and 2.
   Learning object: ONE digit decides. A glass lens is slid to the last digit of a number (the other digits dim), three test lights
   (10, 5, 2) are set from that one digit, and "Check by division" divides and shows the remainders. Six cards = six rounds. */
Object.assign(STR, {
  title: ["Last Digit Lens", "आख़िरी अंक का लेंस", "છેલ્લા અંકનો લેન્સ"],
  blurb: ["Look at the last digit. Light the tests for 10, 5 and 2.", "आख़िरी अंक देखो। 10, 5 और 2 की बत्तियाँ जलाओ।", "છેલ્લો અંક જુઓ. 10, 5 અને 2 ની બત્તી ચાલુ કરો."],
  finishTitle: ["The last digit decides 10, 5 and 2", "आख़िरी अंक से तय होते हैं 10, 5 और 2", "છેલ્લા અંકથી નક્કી થાય 10, 5 અને 2"],
  tLights: ["{n}: is it divisible by 10, 5 or 2?", "{n}: क्या यह 10, 5 या 2 से विभाज्य है?", "{n}: શું તે 10, 5 કે 2 થી વિભાજ્ય છે?"],
  tStep: ["Find the largest number below 399 divisible by 5.", "399 से छोटी, 5 से विभाज्य सबसे बड़ी संख्या खोजो।", "399 થી નાની, 5 થી વિભાજ્ય સૌથી મોટી સંખ્યા શોધો."],
  tRem: ["{n}: what is left over on dividing by 10, 5 and 2?", "{n} को 10, 5 और 2 से भाग देने पर क्या शेष बचता है?", "{n} ને 10, 5 અને 2 વડે ભાગતાં શેષ કેટલો વધે?"],
  pq1: ["A number ends in 0. Which lights come on?", "जिस संख्या के अंत में 0 हो, उसकी कौन-सी बत्तियाँ जलती हैं?", "જે સંખ્યાના અંતે 0 હોય તેની કઈ બત્તી ચાલુ થાય?"],
  pq2: ["20 ends in 0. Does it pass the 5 light?", "20 के अंत में 0 है। क्या वह 5 की बत्ती जलाता है?", "20 ના અંતે 0 છે. શું તે 5 ની બત્તી ચાલુ કરે?"],
  pq3: ["Which last digits turn the 2 light on?", "कौन-से आख़िरी अंक 2 की बत्ती जलाते हैं?", "કયા છેલ્લા અંકો 2 ની બત્તી ચાલુ કરે?"],
  pq4: ["What is the remainder of {n} ÷ 10?", "{n} ÷ 10 का शेष क्या है?", "{n} ÷ 10 નો શેષ કેટલો?"],
  pq5: ["What is the next number below {m} for the 5 light?", "5 की बत्ती के लिए {m} से ठीक नीचे अगली संख्या कौन-सी है?", "5 ની બત્તી માટે {m} થી નીચેની પછીની સંખ્યા કઈ?"],
  pq6: ["{n} ÷ 10 leaves 5. Where does that 5 come from?", "{n} ÷ 10 का शेष 5 है। यह 5 कहाँ से आया?", "{n} ÷ 10 નો શેષ 5 છે. આ 5 ક્યાંથી આવ્યો?"],
  oAll: ["All three", "तीनों", "ત્રણેય"], o10: ["10 only", "सिर्फ़ 10", "ફક્ત 10"], o5: ["5 only", "सिर्फ़ 5", "ફક્ત 5"], o2: ["2 only", "सिर्फ़ 2", "ફક્ત 2"],
  o52: ["5 and 2", "5 और 2", "5 અને 2"], oNone: ["None", "कोई नहीं", "એકેય નહીં"],
  oLast: ["The last digit", "आख़िरी अंक", "છેલ્લો અંક"], oFirst: ["The first digit", "पहला अंक", "પહેલો અંક"], oSum: ["The sum of digits", "अंकों का योग", "અંકોનો સરવાળો"],
  sayLens: ["Slide the lens to the last digit.", "लेंस को आख़िरी अंक पर सरकाओ।", "લેન્સને છેલ્લા અંક પર સરકાવો."],
  sayLights: ["Tap the lights that should be on.", "जो बत्तियाँ जलनी चाहिए उन्हें दबाओ।", "જે બત્તી ચાલુ થવી જોઈએ તેને દબાવો."],
  sayStep: ["Press −1. Watch the 5 light.", "−1 दबाओ। 5 की बत्ती देखो।", "−1 દબાવો. 5 ની બત્તી જુઓ."],
  sayRem: ["Tap a box, then type the remainder.", "एक खाना दबाओ, फिर शेष लिखो।", "એક ખાનું દબાવો, પછી શેષ લખો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mLastOk: ["The lens shows {d}. Now set the lights.", "लेंस में {d} है। अब बत्तियाँ जलाओ।", "લેન્સમાં {d} છે. હવે બત્તી ચાલુ કરો."],
  mNotLast: ["That is not the last digit. Slide right.", "यह आख़िरी अंक नहीं है। दाईं ओर सरकाओ।", "આ છેલ્લો અંક નથી. જમણી તરફ સરકાવો."],
  mStep: ["{n} ÷ 5 leaves {r}.", "{n} ÷ 5 का शेष {r}।", "{n} ÷ 5 નો શેષ {r}."],
  mStepOn: ["{n} ÷ 5 leaves 0. The 5 light is on!", "{n} ÷ 5 का शेष 0। 5 की बत्ती जली!", "{n} ÷ 5 નો શેષ 0. 5 ની બત્તી ચાલુ!"],
  rLights: ["Right! Ends in {d}. Lit: {s}.", "सही! अंत में {d}। जली: {s}।", "સાચું! અંતે {d}. ચાલુ: {s}."],
  rStep: ["Yes! 395 is the largest. It ends in 5.", "हाँ! 395 सबसे बड़ी है। अंत में 5।", "હા! 395 સૌથી મોટી છે. અંતે 5."],
  rRem: ["Right! {n} leaves {a}, {b} and {c}.", "सही! {n} का शेष {a}, {b} और {c}।", "સાચું! {n} નો શેષ {a}, {b} અને {c}."],
  rPick: ["Right! The last digit tells it all.", "सही! आख़िरी अंक सब बताता है।", "સાચું! છેલ્લો અંક બધું કહે છે."],
  missOn: ["{n} ÷ {d} leaves 0. That light is on.", "{n} ÷ {d} का शेष 0। यह बत्ती जलेगी।", "{n} ÷ {d} નો શેષ 0. આ બત્તી ચાલુ."],
  missOff: ["{n} ÷ {d} leaves {r}. Keep it off.", "{n} ÷ {d} का शेष {r}। इसे बंद रखो।", "{n} ÷ {d} નો શેષ {r}. તેને બંધ રાખો."],
  missNo5: ["{n} ends in {d}. The 5 light is off.", "{n} के अंत में {d} है। 5 की बत्ती बंद है।", "{n} ના અંતે {d} છે. 5 ની બત્તી બંધ છે."],
  missSmall: ["{n} works, but a larger one is above.", "{n} ठीक है, पर इससे बड़ी भी है।", "{n} બરાબર છે, પણ તેનાથી મોટી પણ છે."],
  missRem: ["Not yet. Check the ÷{d} box again.", "अभी नहीं। ÷{d} वाला खाना फिर देखो।", "હજી નહીં. ÷{d} વાળું ખાનું ફરી જુઓ."],
  missPick: ["Look at the lens and the lights again.", "लेंस और बत्तियाँ फिर देखो।", "લેન્સ અને બત્તી ફરી જુઓ."],
  ansLights: ["Shown: the lit lights and the remainders.", "दिखाया: जली बत्तियाँ और शेष।", "બતાવ્યું: ચાલુ બત્તી અને શેષ."],
  ansStep: ["395 ends in 5, so the 5 light is on.", "395 के अंत में 5 है, इसलिए 5 की बत्ती जली।", "395 ના અંતે 5 છે, તેથી 5 ની બત્તી ચાલુ."],
  ansRem: ["The remainders are {a}, {b} and {c}.", "शेष हैं {a}, {b} और {c}।", "શેષ છે {a}, {b} અને {c}."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hL1: ["Which digit does the lens show?", "लेंस में कौन-सा अंक दिखता है?", "લેન્સમાં કયો અંક દેખાય છે?"],
  hL2: ["The last digit alone decides 10, 5 and 2.", "सिर्फ़ आख़िरी अंक से 10, 5, 2 तय होते हैं।", "ફક્ત છેલ્લા અંકથી 10, 5, 2 નક્કી થાય."],
  hL3: ["Is it 0? Is it 0 or 5? Is it even?", "क्या 0 है? 0 या 5 है? सम है?", "શું 0 છે? 0 કે 5 છે? બેકી છે?"],
  hS1: ["Press −1 and watch the lens digit.", "−1 दबाओ और लेंस का अंक देखो।", "−1 દબાવો અને લેન્સનો અંક જુઓ."],
  hS2: ["Watch the remainder on the 5 light.", "5 की बत्ती का शेष देखो।", "5 ની બત્તીનો શેષ જુઓ."],
  hS3: ["Stop when the remainder is 0.", "शेष 0 होने पर रुको।", "શેષ 0 થાય ત્યારે અટકો."],
  hR2: ["÷10 leaves exactly the last digit.", "÷10 में शेष ठीक आख़िरी अंक होता है।", "÷10 માં શેષ બરાબર છેલ્લો અંક હોય."],
  hR3: ["Divide just that digit by 10, 5 and 2.", "उसी अंक को 10, 5 और 2 से भाग दो।", "એ જ અંકને 10, 5 અને 2 વડે ભાગો."],
  hP1: ["Look at the lens and the lights.", "लेंस और बत्तियाँ देखो।", "લેન્સ અને બત્તી જુઓ."],
  hP2: ["Think about the numbers you tried.", "आज़माई संख्याओं के बारे में सोचो।", "અજમાવેલી સંખ્યાઓ વિશે વિચારો."],
  hP31: ["Test 0 with each rule.", "0 को हर नियम से परखो।", "0 ને દરેક નિયમથી ચકાસો."],
  hP32: ["Is a 0 at the end allowed for 5?", "क्या 5 के लिए अंत में 0 चलता है?", "5 માટે અંતે 0 ચાલે?"],
  hP33: ["Which digits are even?", "कौन-से अंक सम हैं?", "કયા અંકો બેકી છે?"],
  hP34: ["Divide the number by 10. What is left?", "संख्या को 10 से भाग दो। क्या बचा?", "સંખ્યાને 10 વડે ભાગો. શું વધ્યું?"],
  hP35: ["Multiples of 5 are 5 apart.", "5 के गुणज 5 के अंतर पर होते हैं।", "5 ના ગુણિત 5 ના અંતરે હોય છે."],
  hP36: ["Which digit decided 10, 5 and 2?", "10, 5 और 2 किस अंक ने तय किए?", "10, 5 અને 2 કયા અંકે નક્કી કર્યા?"],
  wk1: ["The last digit alone decides 10, 5 and 2.", "सिर्फ़ आख़िरी अंक से 10, 5 और 2 की विभाज्यता तय होती है।", "ફક્ત છેલ્લા અંકથી 10, 5 અને 2 ની વિભાજ્યતા નક્કી થાય છે."],
  wk2: ["10: the last digit is 0. 5: it is 0 or 5. 2: it is 0, 2, 4, 6 or 8.", "10: आख़िरी अंक 0। 5: आख़िरी अंक 0 या 5। 2: आख़िरी अंक 0, 2, 4, 6 या 8।", "10: છેલ્લો અંક 0. 5: છેલ્લો અંક 0 કે 5. 2: છેલ્લો અંક 0, 2, 4, 6 કે 8."],
  wk3: ["{n} ends in {d}. Lit: {s}.", "{n} के अंत में {d} है। जली: {s}।", "{n} ના અંતે {d} છે. ચાલુ: {s}."],
  lensRead: ["Last digit: {d}", "आख़िरी अंक: {d}", "છેલ્લો અંક: {d}"],
  slideLens: ["Slide the lens to the last digit", "लेंस को आख़िरी अंक पर सरकाओ", "લેન્સને છેલ્લા અંક પર સરકાવો"],
  remL: ["remainder {r}", "शेष {r}", "શેષ {r}"], remS: ["rem {r}", "शेष {r}", "શેષ {r}"],
  rOn: ["on", "जली", "ચાલુ"], rOff: ["off", "बंद", "બંધ"],
  ru10: ["zero", "शून्य", "શૂન્ય"], ru5: ["0 or 5", "0 या 5", "0 કે 5"], ru2: ["even", "सम", "બેકી"],
  divBy: ["÷ {d}", "÷ {d}", "÷ {d}"]
});

var DIV = [10, 5, 2], LG = { x0: 0, x1: 0, tiles: [], tw: 0, tTop: 0, tBot: 0 };
var RR = [
  { n: 8560, steps: ["lights", "pick"], pq: 1 },
  { n: 125, steps: ["lights", "pick"], pq: 2 },
  { n: 682, steps: ["lights", "pick"], pq: 3 },
  { n: 173, steps: ["lights", "pick"], pq: 4 },
  { n: 398, mode: "step", target: 395, steps: ["step", "pick"], pq: 5 },
  { n: 2345, mode: "rem", steps: ["rem", "pick"], pq: 6 }
];
function lightsOf(n) { return DIV.map(function (d) { return n % d === 0; }); }
function remsOf(n) { return DIV.map(function (d) { return n % d; }); }
function lastIx(n) { return String(n).length - 1; }
function numOf(r, w) { return r.mode === "step" ? w.n : r.n; }
function lensIx(r, w) {
  if (r.mode) return lastIx(numOf(r, w));
  if (w.drag && w.lensX != null) return nearTile(w.lensX);
  return w.lens;
}
function nearTile(x) { var b = 0, i; for (i = 1; i < LG.tiles.length; i++) if (Math.abs(LG.tiles[i] - x) < Math.abs(LG.tiles[b] - x)) b = i; return b; }
function lc(s) { return lang === "en" ? s.charAt(0).toLowerCase() + s.slice(1) : s; }
function setLabel(s) {
  var a = s[0], b = s[1], c = s[2];
  if (a && b && c) return tr("oAll"); if (!a && !b && !c) return tr("oNone");
  if (a && !b && !c) return tr("o10"); if (!a && b && !c) return tr("o5"); if (!a && !b && c) return tr("o2"); return tr("o52");
}
function digitsJoin(f) { var o = [], d; for (d = 0; d < 10; d++) if (f(d)) o.push(d); return o.join(", "); }
function pickOf(r) {   /* {q, opts, ans}: every option is computed from the same rules the lights use */
  var n = r.target || r.n, t = lightsOf(n);
  if (r.pq === 1) { var a1 = setLabel(lightsOf(0)); return { q: tr("pq1"), opts: [tr("o10"), a1, tr("o5")], ans: a1 }; }
  if (r.pq === 2) { var a2 = lightsOf(20)[1] ? tr("yes") : tr("no"); return { q: tr("pq2"), opts: [tr("yes"), tr("no")], ans: a2 }; }
  if (r.pq === 3) { var ev = digitsJoin(function (d) { return d % 2 === 0; }); return { q: tr("pq3"), opts: [digitsJoin(function (d) { return d % 5 === 0; }), digitsJoin(function (d) { return d % 2 === 1; }), ev], ans: ev }; }
  if (r.pq === 4) { var a4 = String(n % 10); return { q: tr("pq4", { n: n }), opts: [String(10 - n % 10), a4, "0"], ans: a4 }; }
  if (r.pq === 5) { var a5 = String(n - 5); return { q: tr("pq5", { m: n }), opts: [a5, String(n - 1), String(n - 10)], ans: a5 }; }
  return { q: tr("pq6", { n: n }), opts: [tr("oFirst"), tr("oSum"), tr("oLast")], ans: tr("oLast") };
}
function bulb(g, cx, cy, on) {
  if (on) el("circle", { cx: cx, cy: cy, r: 44, fill: C.goodPale }, g);
  el("rect", { x: cx - 13, y: cy + 26, width: 26, height: 15, rx: 4, fill: "#8A93A3" }, g);
  el("circle", { cx: cx, cy: cy, r: 31, fill: on ? C.good : "#E7EBF1", stroke: on ? C.goodDark : "#9AA5B5", "stroke-width": 3 }, g);
  el("path", { d: "M" + (cx - 11) + " " + (cy + 14) + " l7 -17 l8 11 l7 -17", fill: "none", stroke: on ? "#fff" : "#9AA5B5", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  if (on) el("circle", { cx: cx - 12, cy: cy - 13, r: 6, fill: "#fff", "fill-opacity": 0.7 }, g);
}
function crossMark(g, cx, cy, s, col) {
  el("path", { d: "M" + (cx - s) + " " + (cy - s) + " L" + (cx + s) + " " + (cy + s) + " M" + (cx + s) + " " + (cy - s) + " L" + (cx - s) + " " + (cy + s), stroke: col, "stroke-width": 7, "stroke-linecap": "round" }, g);
}
function setLens(w, i) {
  w.lens = i; sfx.tick();
  var n = S.w.n != null && roundOf().mode ? S.w.n : roundOf().n, d = String(n).charAt(i);
  if (i === lastIx(n)) say(tr("mLastOk", { d: d }), "good"); else say(tr("mNotLast"), "info");
}
function tapLight(i) {
  var w = S.w; w.pred[i] = !w.pred[i]; w.bad[i] = 0; sfx.tick();
}
function stepN(d) {
  var w = S.w, r = roundOf(); w.n = clampN(w.n + d, 380, 398); w.steps++; sfx.tick();
  if (w.n % 5 === 0) { say(tr("mStepOn", { n: w.n }), "good"); } else say(tr("mStep", { n: w.n, r: w.n % 5 }), "info");
}
function typeKey(d) {
  var w = S.w, i = w.sel; if (i == null) i = 0;
  w.slot[i] = d; w.bad[i] = 0; sfx.tick();
  var j; for (j = i + 1; j < 3; j++) if (w.slot[j] == null) { w.sel = j; return; }
  for (j = 0; j < i; j++) if (w.slot[j] == null) { w.sel = j; return; }
  w.sel = i;
}
function backKey() {
  var w = S.w, i = w.sel == null ? 0 : w.sel; sfx.tick();
  if (w.slot[i] == null && i > 0) i--;
  w.slot[i] = null; w.bad[i] = 0; w.sel = i;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { lens: 0, lensX: null, drag: false, pred: [false, false, false], bad: [0, 0, 0], shown: false, n: r.n, steps: 0, slot: [null, null, null], sel: 0 }; },
  task: function (r, id, w) {
    if (id === "lights") return tr("tLights", { n: r.n });
    if (id === "step") return tr("tStep");
    if (id === "rem") return tr("tRem", { n: r.n });
    return pickOf(r).q;
  },
  say: function (r, id, w) {
    if (id === "lights") return lensIx(r, w) === lastIx(r.n) ? tr("sayLights") : tr("sayLens");
    return id === "step" ? tr("sayStep") : id === "rem" ? tr("sayRem") : tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "lights") return w.lens === lastIx(r.n);
    if (id === "step") return w.steps > 0;
    if (id === "rem") return w.slot.every(function (v) { return v != null; });
    return true;
  },
  judge: function (r, id, w) {
    var i, bad = [0, 0, 0], first = -1, t;
    if (id === "lights") {
      t = lightsOf(r.n);
      for (i = 0; i < 3; i++) if (w.pred[i] !== t[i]) { bad[i] = 1; if (first < 0) first = i; }
      w.bad = bad; if (first < 0) { w.shown = true; return null; }
      return { i: first };
    }
    if (id === "step") { if (w.n === r.target) { w.shown = true; return null; } return { n: w.n }; }
    if (id === "rem") {
      t = remsOf(r.n);
      for (i = 0; i < 3; i++) if (w.slot[i] !== t[i]) { bad[i] = 1; if (first < 0) first = i; }
      w.bad = bad; if (first < 0) { w.shown = true; return null; }
      return { i: first };
    }
    return null;
  },
  reveal: function (r, id, w) {
    w.bad = [0, 0, 0]; w.shown = true;
    if (id === "lights") { w.lens = lastIx(r.n); w.pred = lightsOf(r.n); w.drag = false; w.lensX = null; }
    if (id === "step") w.n = r.target;
    if (id === "rem") w.slot = remsOf(r.n);
  },
  pick: function (r) { var p = pickOf(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return pickOf(r).ans; },
  msg: function (r, id, kind, j) {
    var n = r.target || r.n, t = lightsOf(n), rm = remsOf(n), d;
    if (id === "lights") {
      if (kind === "right") return tr("rLights", { d: n % 10, s: lc(setLabel(t)) });
      if (kind === "ans") return tr("ansLights");
      d = DIV[j.i]; return t[j.i] ? tr("missOn", { n: n, d: d }) : tr("missOff", { n: n, d: d, r: n % d });
    }
    if (id === "step") {
      if (kind === "right") return tr("rStep");
      if (kind === "ans") return tr("ansStep");
      return j.n % 5 ? tr("missNo5", { n: j.n, d: j.n % 10 }) : tr("missSmall", { n: j.n });
    }
    if (id === "rem") {
      if (kind === "right") return tr("rRem", { n: n, a: rm[0], b: rm[1], c: rm[2] });
      if (kind === "ans") return tr("ansRem", { a: rm[0], b: rm[1], c: rm[2] });
      return tr("missRem", { d: DIV[j.i] });
    }
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "lights") return [tr("hL1"), tr("hL2"), tr("hL3")];
    if (id === "step") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "rem") return [tr("hL1"), tr("hR2"), tr("hR3")];
    return [tr("hP1"), tr("hP2"), tr("hP3" + r.pq)];
  },
  working: function (r) {
    var n = r.target || r.n;
    return [tr("wk1"), tr("wk2"), tr("wk3", { n: n, d: n % 10, s: lc(setLabel(lightsOf(n))) })];
  },
  snap: function (r, w, id) {
    var n = numOf(r, w);
    return { number: n, lastDigit: n % 10, lensOnLastDigit: lensIx(r, w) === lastIx(n), lights: r.mode === "step" ? lightsOf(n) : w.pred.slice(), answer: r.mode === "rem" ? w.slot.slice() : null, cardIndex: S.i };
  },
  solve: function (r, id, w) {
    if (id === "lights") { w.lens = lastIx(r.n); w.drag = false; w.lensX = null; w.pred = lightsOf(r.n); }
    if (id === "step") { w.n = r.target; w.steps = Math.max(1, w.steps); }
    if (id === "rem") w.slot = remsOf(r.n);
  },
  wrong: function (r, id, w) {
    if (id === "lights") { w.lens = lastIx(r.n); w.drag = false; w.lensX = null; w.pred = lightsOf(r.n).map(function (v) { return !v; }); }
    if (id === "step") { w.n = 397; w.steps = Math.max(1, w.steps); }
    if (id === "rem") w.slot = remsOf(r.n).map(function (v) { return (v + 1) % 10; });
  },
  introArt: function (g, x, y, w, h) {
    var t = txt(g, "8560", x + w / 2, y + h / 2 + 30, { size: "hero", anchor: "middle", fill: C.ink }); t.setAttribute("opacity", 0.35);
    el("circle", { cx: x + w / 2 + 130, cy: y + h / 2, r: 90, fill: "#fff", "fill-opacity": 0.7, stroke: C.accent, "stroke-width": 10 }, g);
  },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), w = S.w, id = stepId(), i;
    if (id !== "lights") return;
    if (kind === "down" && name === "lens") { w.drag = true; w.lensX = clampN(x, LG.x0, LG.x1); }
    else if (kind === "move" && w.drag) w.lensX = clampN(x, LG.x0, LG.x1);
    else if (kind === "up" || kind === "cancel") {
      if (w.drag) { w.drag = false; i = nearTile(w.lensX == null ? LG.tiles[w.lens] : w.lensX); w.lensX = null; setLens(w, i); }
      else if (kind === "up" && !moved && name === "" && y >= LG.tTop && y <= LG.tBot) { i = nearTile(x); if (Math.abs(LG.tiles[i] - x) <= LG.tw / 2 + 5) setLens(w, i); }
    }
  },
  geo: function () { return { tiles: LG.tiles, cy: (LG.tTop + LG.tBot) / 2, lens: S.w.lens, pred: S.w.pred }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), n = numOf(r, w), ds = String(n).split(""), nd = ds.length, i;
    var tw = pick ? 120 : 150, th = pick ? 150 : 170, boxH = th + 28, boxW = nd * tw + (nd - 1) * 10 + 32, leftW = 4 * tw + 30 + 32;
    var rowH = clampN(Math.floor((bh - 116) / 3), 112, 130), top0 = Math.max(44, (bh - (3 * rowH + 28)) / 2);
    var bx = 44 + (leftW - boxW) / 2, by = top0, cy = by + boxH / 2, li = lensIx(r, w), last = lastIx(n), movable = !r.mode && id === "lights" && !S.closed;
    LG.tw = tw; LG.tTop = by; LG.tBot = by + boxH; LG.tiles = ds.map(function (d, k) { return bx + 16 + k * (tw + 10) + tw / 2; }); LG.x0 = LG.tiles[0]; LG.x1 = LG.tiles[nd - 1];
    /* the number box: every digit in its own tile, all dimmed but the one under the lens */
    el("rect", { x: bx, y: by, width: boxW, height: boxH, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    ds.forEach(function (d, k) {
      var tx = LG.tiles[k] - tw / 2;
      el("rect", { x: tx, y: by + 14, width: tw, height: th, rx: 16, fill: k === li ? C.accentPale : "#F4F6FA", stroke: k === li ? C.accent : C.hair, "stroke-width": 3 }, g);
      if (k !== li) txt(g, d, LG.tiles[k], cy + T.hero * 0.35, { size: "hero", anchor: "middle", fill: C.ink }).setAttribute("opacity", 0.28);
    });
    var rowsX = 44 + leftW + (pick ? 30 : 40), rw = bw - 44 - rowsX, compact = pick || rw < 600;
    var showInfo = r.mode === "step" || w.shown || S.closed;
    /* the three test lights: rows of bulb | number | word | remainder | mark */
    var keypad = r.mode === "rem" && !pick && !w.shown;
    if (!keypad) {
      var tr3 = lightsOf(n), rm = remsOf(n);
      for (i = 0; i < 3; i++) (function (i) {
        var ry = top0 + i * (rowH + 14), predict = !pick && id === "lights" && !w.shown && !S.closed, lit = predict ? w.pred[i] : tr3[i];
        var showRem = r.mode === "step" || w.shown || S.closed || !!w.bad[i], rg;
        if (id === "lights" && !S.closed) rg = bbtn(g, "light:" + i, "light " + DIV[i], rowsX, ry, rw, rowH, null, function () { tapLight(i); }, { kind: lit ? "good" : "ghost", r: 26, dim: false });
        else {
          rg = grp(g, {});
          el("rect", { x: rowsX, y: ry, width: rw, height: rowH, rx: 26, fill: lit ? C.goodPale : "#fff", stroke: lit ? C.good : C.hair, "stroke-width": 3 }, rg);
        }
        bulb(rg, rowsX + 56, ry + rowH / 2 - 4, lit);
        txt(rg, String(DIV[i]), rowsX + 112, ry + rowH / 2 + 20, { size: "xl", fill: C.ink });
        if (compact) {
          if (showRem) txt(rg, tr("remS", { r: rm[i] }), rowsX + 200, ry + rowH / 2 + 10, { size: "micro", fill: C.ink, maxw: rw - 200 - 66 });
        } else {
          var word = showInfo ? tr("ru" + DIV[i]) : tr(lit ? "rOn" : "rOff");
          txt(rg, word, rowsX + 200, ry + rowH / 2 + 10, { size: "label", weight: REG, fill: showInfo ? C.inkSoft : (lit ? C.goodDark : C.inkSoft), maxw: 150 });
          if (showRem) txt(rg, tr("remL", { r: rm[i] }), rowsX + 372, ry + rowH / 2 + 10, { size: "label", fill: C.ink, maxw: rw - 372 - 70 });
        }
        if (id === "lights" && !pick && (w.shown || w.bad[i])) { if (w.bad[i]) crossMark(rg, rowsX + rw - 40, ry + rowH / 2, 14, C.coral); else tickMark(rg, rowsX + rw - 40, ry + rowH / 2 + 2, 26, C.good); }
      })(i);
    }
    /* what sits under the number box depends on the step */
    var yb = by + boxH + 20, lastD = ds[last];
    if (id === "lights" || pick) {
      card(g, 44, yb, leftW, 104, { flat: true });
      var onLast = li === last;
      txt(g, onLast ? tr("lensRead", { d: lastD }) : tr("slideLens"), 44 + leftW / 2, yb + 66, { size: "label", anchor: "middle", fill: onLast ? C.goodDark : C.inkSoft, maxw: leftW - 40 });
    }
    if (r.mode === "step" && !pick) {
      var off = S.closed;
      bbtn(g, "dec", "minus one", 44, yb, 190, 104, "−1", function () { stepN(-1); }, { kind: "ghost", size: "xl", disabled: off || w.n <= 380 });
      bbtn(g, "inc", "plus one", 44 + leftW - 190, yb, 190, 104, "+1", function () { stepN(1); }, { kind: "ghost", size: "xl", disabled: off || w.n >= 398 });
      txt(g, tr("lensRead", { d: lastD }), 44 + leftW / 2, yb + 66, { size: "label", anchor: "middle", fill: C.goodDark, maxw: leftW - 2 * 190 - 24 });
    }
    if (r.mode === "rem" && !pick) {
      DIV.forEach(function (d, k) {
        var sx = 44 + k * 228, sel = w.sel === k, bad = !!w.bad[k], v = w.slot[k], sg;
        sg = bbtn(g, "slot:" + k, "remainder of divide by " + d, sx, yb, 206, 112, null, function () { w.sel = k; sfx.tick(); }, { kind: sel ? "good" : "ghost", r: 26, dim: false, disabled: S.closed });
        txt(sg, tr("divBy", { d: d }), sx + 22, yb + 40, { size: "micro", weight: REG, fill: C.inkSoft });
        txt(sg, v == null ? "?" : String(v), sx + 184, yb + 94, { size: "xl", anchor: "end", fill: v == null ? C.inkSoft : C.ink });
        if (bad) el("rect", { x: sx, y: yb, width: 206, height: 112, rx: 26, fill: "none", stroke: C.coral, "stroke-width": 6, "pointer-events": "none" }, g);
      });
      /* the on-board number keypad */
      var kx = bw - 44 - 664, ky = top0, kk;
      for (kk = 1; kk <= 10; kk++) (function (kk) {
        var d = kk % 10, row = kk <= 6 ? 0 : 1, col = kk <= 6 ? kk - 1 : kk - 7;
        bbtn(g, "key:" + d, "digit " + d, kx + col * 112, ky + row * 112, 104, 104, String(d), function () { typeKey(d); }, { kind: "ghost", size: "xl", disabled: S.closed });
      })(kk);
      var bk = bbtn(g, "key:back", "delete", kx + 4 * 112, ky + 112, 216, 104, null, backKey, { kind: "ghost", disabled: S.closed });
      el("path", { d: "M" + (kx + 4 * 112 + 62) + " " + (ky + 164) + " l32 -26 h56 v52 h-56 Z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, bk);
      el("path", { d: "M" + (kx + 4 * 112 + 112) + " " + (ky + 150) + " l22 28 M" + (kx + 4 * 112 + 134) + " " + (ky + 150) + " l-22 28", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, bk);
      card(g, kx, ky + 244, 664, 104, { flat: true });
      txt(g, tr("lensRead", { d: lastD }), kx + 332, ky + 244 + 66, { size: "label", anchor: "middle", fill: C.goodDark, maxw: 620 });
    }
    /* the lens, drawn LAST so nothing sits on top of its drag handle */
    var lcx = movable && w.drag && w.lensX != null ? w.lensX : LG.tiles[li], lr = tw / 2 + 8, lg = grp(g, { "pointer-events": "none" });
    var hx = lcx - lr * 0.707, hy = cy + lr * 0.707;   /* the handle points down-left: down-right would run into the lights */
    gline(lg, [hx, hy], [hx - 33, hy + 33], C.accentDark, 16);
    el("circle", { cx: lcx, cy: cy, r: lr, fill: "#fff", "fill-opacity": 0.82, stroke: C.accent, "stroke-width": 10 }, lg);
    el("path", { d: arcXY([lcx, cy], lr - 18, 200, 262), fill: "none", stroke: C.accentLight, "stroke-width": 5, "stroke-linecap": "round", opacity: 0.7 }, lg);
    txt(lg, ds[li], lcx, cy + 150 * 0.35, { size: "hero", anchor: "middle", fill: li === last ? C.accentDark : C.inkSoft }).setAttribute("font-size", 150);
    if (movable) { var hg = grp(g, { "data-drag": "lens" }); el("circle", { cx: lcx, cy: cy, r: lr, fill: "transparent" }, hg); }
  },
  pillKeys: { sayLens: 0, sayLights: 0, sayStep: 0, sayRem: 0, sayPick: 0, mLastOk: { d: 8 }, mNotLast: 0, mStep: { n: 398, r: 3 }, mStepOn: { n: 395 }, rLights: { d: 5, s: "5 only" }, rStep: 0, rRem: { n: 2345, a: 5, b: 0, c: 1 },
    rPick: 0, missOn: { n: 8560, d: 10 }, missOff: { n: 8560, d: 10, r: 5 }, missNo5: { n: 398, d: 8 }, missSmall: { n: 390 }, missRem: { d: 10 }, missPick: 0, ansLights: 0, ansStep: 0, ansRem: { a: 5, b: 0, c: 1 }, ansPick: 0,
    hL1: 0, hL2: 0, hL3: 0, hS1: 0, hS2: 0, hS3: 0, hR2: 0, hR3: 0, hP1: 0, hP2: 0, hP31: 0, hP32: 0, hP33: 0, hP34: 0, hP35: 0, hP36: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "last_digit_lens" });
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
