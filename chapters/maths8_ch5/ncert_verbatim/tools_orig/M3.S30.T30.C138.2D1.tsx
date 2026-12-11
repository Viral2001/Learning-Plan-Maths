// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch5_viral_newtools/class8_ch5_digit_puzzle_solver.html ("Digit Puzzle Solver", M3.S30.T30.C138.2D1; the HTML's own id was class8_ch5_digit_puzzle_solver).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S30.T30.C138.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Digit Puzzle Solver board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Digit Puzzle Solver"></svg>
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
/* Digit Puzzle Solver · M3.S30.T30.C138.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 5.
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
var TOOL_ID = "M3.S30.T30.C138.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function choose(v) { if (S.closed || !isPick(stepId())) return; clearPraise(); S.chosen = v; sfx.tick(); R.lastAct = now(); if (ENG.onChoose) ENG.onChoose(v); invalidate(); }   /* ENG.onChoose: an opt-in hook (a pick that submits itself) */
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
  var g = grp(parent, { class: off && o.dim !== false ? "off" : "btn" }), face = scene.contains(parent) ? st.fill.replace("url(#g", "url(#s") : st.fill;
  el("rect", { class: "face", x: x, y: y, width: w, height: h, rx: o.r != null ? o.r : Math.min(h / 2, 26), fill: face, stroke: st.stroke, "stroke-width": o.kind === "ghost" || o.selected || o.kind === "good" || o.kind === "warm" ? 3 : 0 }, g);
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
  /* the board's own copies of the button gradients: a screenshot tool that serialises #scene on its own cannot see #ui's defs, and a button face
     filled with url(#gAccent) came out white with white text (educator report, C109). button() picks the s* copy for anything inside #scene. */
  [["sAccent", C.accentLight, C.accent], ["sPale", "#fff", C.accentPale]].forEach(function (d) {
    var lgr = el("linearGradient", { id: d[0], x1: 0, y1: 0, x2: 0, y2: 1 }, PATS.sd); el("stop", { offset: 0, "stop-color": d[1] }, lgr); el("stop", { offset: 1, "stop-color": d[2] }, lgr);
  });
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
  var hasBtn = !S.closed && !S.guide && !(ENG.noCheck && ENG.noCheck(r, id)), cw = 1472 - 40 - (hasBtn ? 250 : 0);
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
var SAVE_KEY = "c8ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Digit Puzzle Solver
// KEY: digit_puzzle_solver
// PICS: hero_puzzle

/* NCERT Ganita Prakash Grade 8 ch 5 "Number Play", the letter-for-digit addition puzzles (section 5.3).
   Learning object: an addition set out in a notebook with letters for digits, a carry row above the columns and a tray of digits 0-9.
   The child drags a digit onto a letter (it fills everywhere that letter appears), the two standing rules refuse a repeated digit and a leading 0,
   columns turn green from the units end, and a wrong grid names the failing COLUMN, never the letter. Every digit, carry and sum shown is computed
   from the child's own grid by dzEval(); the puzzles are solved by brute force at load (dzSols) so any valid answer is accepted. */
Object.assign(STR, {
  title: ["Digit Puzzle Solver", "अंक पहेली हल करें", "અંક કોયડો ઉકેલો"],
  blurb: ["Every letter hides a digit. Solve it column by column.", "हर अक्षर एक अंक छिपाए है। स्तंभ-दर-स्तंभ हल करो।", "દરેક અક્ષર એક અંક છુપાવે છે. સ્તંભ પ્રમાણે ઉકેલો."],
  finishTitle: ["Puzzles solved by thinking, not guessing", "सोचकर हल की पहेलियाँ, अंदाज़े से नहीं", "અંદાજે નહીં, વિચારીને ઉકેલેલા કોયડા"],
  /* the board words */
  rule1: ["Each letter, its own digit", "हर अक्षर का अलग अंक", "દરેક અક્ષરનો જુદો અંક"],
  rule2: ["The first letter is not 0", "पहला अक्षर 0 नहीं होता", "પહેલો અક્ષર 0 ન હોય"],
  notesT: ["Ruled out", "हटाए अंक", "બાકાત અંક"],
  carryW: ["carry", "हासिल", "હાથ"],
  cU: ["Units", "इकाई", "એકમ"], cT: ["Tens", "दहाई", "દશક"], cH: ["Hundreds", "सैकड़ा", "શતક"],
  stLet: ["Letters {a} of {b}", "अक्षर: {b} में से {a}", "અક્ષર: {b} માંથી {a}"],
  stCol: ["Columns {a} of {b}", "स्तंभ: {b} में से {a}", "સ્તંભ: {b} માંથી {a}"],
  multi: ["More than one answer works.", "एक से ज़्यादा हल सही हैं।", "એક કરતાં વધુ ઉકેલ સાચા છે."],
  tooShort: ["Too short!", "बहुत छोटा!", "બહુ ટૂંકો!"],
  figMax: ["The two biggest digits", "दो सबसे बड़े अंक", "બે સૌથી મોટા અંક"],
  lenAdd: ["Numbers added: {a} digits", "जोड़ी संख्याएँ: {a} अंक", "ઉમેરેલી સંખ્યા: {a} અંક"],
  lenTot: ["Total: {b} digits", "योग: {b} अंक", "સરવાળો: {b} અંક"],
  /* tasks */
  tLead: ["Before any digit goes in: which digit can {x} never be?", "कोई अंक रखने से पहले: {x} कौन-सा अंक कभी नहीं हो सकता?", "કોઈ અંક મૂકતાં પહેલાં: {x} કયો અંક કદી ન હોય?"],
  tSolve: ["Solve {z}. Drag digits onto the letters and the carries, then Check.", "{z} हल करो। अक्षरों और हासिल पर अंक खींचो, फिर जाँचें।", "{z} ઉકેલો. અક્ષરો અને હાથ પર અંક ખેંચો, પછી તપાસો."],
  tFirst: ["Which column did you solve first?", "आपने पहले कौन-सा स्तंभ हल किया?", "તમે પહેલાં કયો સ્તંભ ઉકેલ્યો?"],
  tMax: ["Adding two numbers, how big can a carry be?", "दो संख्याएँ जोड़ने पर हासिल कितना बड़ा हो सकता है?", "બે સંખ્યા ઉમેરતાં હાથનો અંક કેટલો મોટો હોય?"],
  tCl: ["Look at the whole sum. Which digit is {x}?", "पूरा जोड़ देखो। {x} कौन-सा अंक है?", "આખો સરવાળો જુઓ. {x} કયો અંક છે?"],
  tDrillU: ["Units column: {a} + {x} ends in {t}. Drag the right digit onto {x}.", "इकाई स्तंभ: {a} + {x} का अंत {t} पर होता है। {x} पर सही अंक खींचो।", "એકમ સ્તંભ: {a} + {x} નો અંત {t} પર આવે છે. {x} પર સાચો અંક ખેંચો."],
  tDrillT: ["Tens column: {x} + {a} + carry {k} ends in {t}. Drag the right digit onto {x}.", "दहाई स्तंभ: {x} + {a} + हासिल {k} का अंत {t} पर होता है। {x} पर सही अंक खींचो।", "દશક સ્તંભ: {x} + {a} + હાથ {k} નો અંત {t} પર આવે છે. {x} પર સાચો અંક ખેંચો."],
  tSum: ["Tens column: {l} + carry. What does it add up to?", "दहाई स्तंभ: {l} + हासिल। कुल कितना हुआ?", "દશક સ્તંભ: {l} + હાથ. કુલ કેટલું થયું?"],
  tCar: ["What carry reaches the leftmost column?", "सबसे बाएँ स्तंभ में कितना हासिल पहुँचा?", "સૌથી ડાબા સ્તંભમાં કેટલો હાથનો અંક પહોંચ્યો?"],
  tOrd: ["Smallest digit first: which order is right?", "सबसे छोटा अंक पहले: सही क्रम कौन-सा है?", "નાનો અંક પહેલાં: સાચો ક્રમ કયો?"],
  oUnits: ["Units column", "इकाई स्तंभ", "એકમ સ્તંભ"], oTens: ["Tens column", "दहाई स्तंभ", "દશક સ્તંભ"], oAny: ["Any column", "कोई भी स्तंभ", "કોઈ પણ સ્તંભ"],
  /* pill: before and during */
  sayLead: ["The puzzle is empty. Think first.", "पहेली खाली है। पहले सोचो।", "કોયડો ખાલી છે. પહેલાં વિચારો."],
  sayFill: ["Drag a digit onto a letter. Tap works too.", "अंक को अक्षर पर खींचो। दबाना भी चलेगा।", "અંકને અક્ષર પર ખેંચો. ટેપ પણ ચાલશે."],
  sayPick: ["Look at the puzzle. Pick an answer.", "पहेली देखो। उत्तर चुनो।", "કોયડો જુઓ. જવાબ પસંદ કરો."],
  mPut: ["{x} is now {d}.", "{x} अब {d} है।", "{x} હવે {d} છે."],
  mAll: ["Every letter has a digit. Press Check.", "हर अक्षर पर अंक है। जाँचें दबाओ।", "દરેક અક્ષર પર અંક છે. તપાસો દબાવો."],
  mAll2: ["Letters done. Write carries, then Check.", "अक्षर पूरे। हासिल लिखो, फिर जाँचें।", "અક્ષર પૂરા. હાથ લખો, પછી તપાસો."],
  mCar: ["Carry into {c}: {d}.", "{c} में हासिल: {d}।", "{c}માં હાથ: {d}."],
  mCarClear: ["That carry box is empty again.", "हासिल का खाना फिर खाली है।", "હાથનું ખાનું ફરી ખાલી છે."],
  mUsed: ["{x} and {y} cannot share a digit.", "{x} और {y} का अंक एक-सा नहीं हो सकता।", "{x} અને {y} નો અંક સરખો ન હોય."],
  mLead: ["{x} starts a number, so it is not 0.", "{x} संख्या का पहला अंक है, 0 नहीं हो सकता।", "{x} સંખ્યાનો પહેલો અંક છે, 0 ન હોય."],
  mClear: ["{x} is empty again.", "{x} फिर खाली है।", "{x} ફરી ખાલી છે."],
  mNote: ["Noted: {x} is not {d}.", "नोट: {x} = {d} नहीं।", "નોંધ: {x} = {d} નથી."],
  mUnnote: ["Note removed.", "नोट हटाया।", "નોંધ કાઢી."],
  mHeld: ["That one is ruled out already.", "यह पहले से हटा हुआ है।", "આ પહેલેથી બાકાત છે."],
  /* pill: right */
  rLead: ["Right! A leading 0 shortens the number.", "सही! पहला 0 संख्या को छोटा कर देता है।", "સાચું! પહેલો 0 સંખ્યા ટૂંકી કરે છે."],
  rFirst: ["Yes. Units has no carry coming in.", "हाँ। इकाई में हासिल नहीं आता।", "હા. એકમમાં હાથનો અંક આવતો નથી."],
  rMax: ["Right! 9 + 9 + 1 = {s}, carry {k}.", "सही! 9 + 9 + 1 = {s}, हासिल {k}।", "સાચું! 9 + 9 + 1 = {s}, હાથ {k}."],
  rCl: ["Yes, {x} = {d}: a carry is at most 1.", "हाँ, {x} = {d}: हासिल अधिकतम 1 है।", "હા, {x} = {d}: હાથ વધુમાં વધુ 1 છે."],
  rEq: ["{n}. It works!", "{n}। बन गया!", "{n}. બરાબર બેસે છે!"],
  rSolve: ["Every column adds up!", "हर स्तंभ ठीक बैठा!", "દરેક સ્તંભ બરાબર બેસે છે!"],
  rDrill: ["Right! {e} = {s}, ends in {t}.", "सही! {e} = {s}, अंत {t}।", "સાચું! {e} = {s}, અંત {t}."],
  rSum: ["Yes: {s}. Write {w}, carry {k}.", "हाँ: {s}। {w} लिखो, हासिल {k}।", "હા: {s}. {w} લખો, હાથ {k}."],
  rOrd: ["Right! Smallest first: {o}.", "सही! छोटे से बड़ा: {o}।", "સાચું! નાનાથી મોટા: {o}."],
  /* pill: miss and answer */
  missCol: ["The {c} column does not add up.", "{c} स्तंभ का जोड़ नहीं बैठा।", "{c} સ્તંભનો સરવાળો બેસતો નથી."],
  missCar: ["The carry from {c} is not right.", "{c} स्तंभ का हासिल सही नहीं है।", "{c} સ્તંભનો હાથ સાચો નથી."],
  missDrill: ["{e} = {s}. That does not end in {t}.", "{e} = {s}। अंत {t} नहीं है।", "{e} = {s}. અંત {t} નથી."],
  missPick: ["Look at the puzzle again.", "पहेली को फिर देखो।", "કોયડાને ફરી જુઓ."],
  missMax: ["Think of the biggest sum one column makes.", "सोचो: एक स्तंभ का सबसे बड़ा जोड़ कितना?", "વિચારો: એક સ્તંભનો સૌથી મોટો સરવાળો કેટલો?"],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansSolve: ["Here is one answer that works.", "यह एक सही हल है।", "આ એક સાચો ઉકેલ છે."],
  ansDrill: ["Here is the digit that fits.", "यह रहा सही बैठने वाला अंक।", "આ રહ્યો બંધબેસતો અંક."],
  /* hints */
  hS1: ["Start at the right: the units column.", "दाईं ओर से शुरू करो: इकाई स्तंभ।", "જમણી બાજુથી શરૂ કરો: એકમ સ્તંભ."],
  hLx: ["{x} is only a carry. How big can that be?", "{x} सिर्फ़ हासिल है। हासिल कितना बड़ा?", "{x} ફક્ત હાથનો અંક છે. તે કેટલો મોટો હોય?"],
  hP1a: ["1 + B must end in 0. Which B does that?", "1 + B का अंत 0 हो। कौन-सा B?", "1 + B નો અંત 0 આવે. કયો B?"],
  hP1b: ["Carry 1 goes up. Tens: A + 1 + 1 makes B.", "हासिल 1 ऊपर गया। दहाई: A + 1 + 1 = B।", "હાથ 1 ઉપર ગયો. દશક: A + 1 + 1 = B."],
  hP2: ["B = 1. Units: A + 1 = C. Tens: A + C = 11.", "B = 1। इकाई: A + 1 = C। दहाई: A + C = 11।", "B = 1. એકમ: A + 1 = C. દશક: A + C = 11."],
  hP3: ["C = 1: B + A ends in 1. Tens ends in A.", "C = 1: B + A का अंत 1। दहाई का अंत A।", "C = 1: B + A નો અંત 1. દશકનો અંત A."],
  hP4: ["B = 1: 1 + C ends in A. A + A ends in C.", "B = 1: 1 + C का अंत A। A + A का अंत C।", "B = 1: 1 + C નો અંત A. A + A નો અંત C."],
  hP5: ["C = 1: A + 1 = B. Tens: A + B makes 11.", "C = 1: A + 1 = B। दहाई: A + B = 11।", "C = 1: A + 1 = B. દશક: A + B = 11."],
  hLeadA: ["{x} is the first digit of {n}.", "{x}, {n} का पहला अंक है।", "{x}, {n} નો પહેલો અંક છે."],
  hLeadC: ["Is {z} really a two-digit number?", "क्या {z} सच में दो अंकों की संख्या है?", "શું {z} ખરેખર બે અંકની સંખ્યા છે?"],
  missCl: ["Where does the extra left digit come from?", "बाईं ओर का अतिरिक्त अंक कहाँ से आया?", "ડાબી બાજુનો વધારાનો અંક ક્યાંથી આવ્યો?"],
  hLeadB: ["What would a leading 0 do to a number?", "पहला अंक 0 हो तो संख्या का क्या होगा?", "પહેલો અંક 0 હોય તો સંખ્યાનું શું થાય?"],
  hFirstA: ["Which column has no carry coming in?", "किस स्तंभ में हासिल नहीं आता?", "કયા સ્તંભમાં હાથનો અંક આવતો નથી?"],
  hFirstB: ["Start where adding starts: on the right.", "जोड़ जहाँ से शुरू होता है, दाईं ओर।", "સરવાળો જ્યાંથી શરૂ થાય, જમણી બાજુ."],
  hMaxC: ["Which two digits give the biggest sum?", "कौन-से दो अंक सबसे बड़ा जोड़ देते हैं?", "કયા બે અંક સૌથી મોટો સરવાળો આપે?"],
  hMaxA: ["Try the biggest digit in a column: 9 and 9.", "स्तंभ का सबसे बड़ा अंक आज़माओ: 9 और 9।", "સ્તંભનો સૌથી મોટો અંક અજમાવો: 9 અને 9."],
  hMaxB: ["Add 9 + 9, then the carry that came in.", "9 + 9 जोड़ो, फिर आया हुआ हासिल।", "9 + 9 ઉમેરો, પછી આવેલો હાથનો અંક."],
  hClA: ["Count the digits in each number.", "हर संख्या के अंक गिनो।", "દરેક સંખ્યાના અંક ગણો."],
  hClB: ["The extra column holds only the carry.", "अतिरिक्त स्तंभ में सिर्फ़ हासिल है।", "વધારાના સ્તંભમાં ફક્ત હાથનો અંક છે."],
  hSumA: ["Read the two digits off the puzzle.", "पहेली से दोनों अंक पढ़ो।", "કોયડામાંથી બંને અંક વાંચો."],
  hSumB: ["Add them, then add the carry shown above.", "इन्हें जोड़ो, फिर ऊपर दिखा हासिल जोड़ो।", "તેમને ઉમેરો, પછી ઉપરનો હાથ ઉમેરો."],
  hCarA: ["Add the two digits in the tens column.", "दहाई स्तंभ के दोनों अंक जोड़ो।", "દશક સ્તંભના બંને અંક ઉમેરો."],
  hCarB: ["If the sum is 10 or more, a 1 moves up.", "जोड़ 10 या ज़्यादा हो तो 1 ऊपर जाता है।", "સરવાળો 10 કે વધુ હોય તો 1 ઉપર જાય છે."],
  hOrdA: ["Read each letter's digit off the puzzle.", "पहेली से हर अक्षर का अंक पढ़ो।", "કોયડામાંથી દરેક અક્ષરનો અંક વાંચો."],
  hOrdB: ["Put the smallest digit first.", "सबसे छोटा अंक पहले रखो।", "સૌથી નાનો અંક પહેલાં મૂકો."],
  hDk: ["Add the carry first: {a} + {k} = {b}.", "पहले हासिल जोड़ो: {a} + {k} = {b}।", "પહેલાં હાથ ઉમેરો: {a} + {k} = {b}."],
  hDa: ["Which digit added to {b} ends in {t}?", "{b} में कौन-सा अंक जोड़ें कि अंत {t} हो?", "{b} માં કયો અંક ઉમેરીએ કે અંત {t} આવે?"],
  hDb: ["Count up from {b} until you land on {t}.", "{b} से आगे गिनो जब तक {t} न आए।", "{b} થી આગળ ગણો, જ્યાં સુધી {t} ન આવે."],
  hDc: ["{b} + ? = {g}", "{b} + ? = {g}", "{b} + ? = {g}"],
  /* the working (hint card and the answer line) */
  wBound: ["A carry is at most 1, because 9 + 9 + 1 = {s}.", "हासिल अधिकतम 1 है, क्योंकि 9 + 9 + 1 = {s}।", "હાથનો અંક વધુમાં વધુ 1 છે, કારણ કે 9 + 9 + 1 = {s}."],
  wLead: ["The total is longer, so {x} is only a carry: {x} = {d}.", "योग लंबा है, इसलिए {x} सिर्फ़ हासिल है: {x} = {d}।", "સરવાળો લાંબો છે, એટલે {x} ફક્ત હાથનો અંક છે: {x} = {d}."],
  wCol: ["{c}: {e} = {s}. Write {w}, carry {k}.", "{c}: {e} = {s}। {w} लिखो, हासिल {k}।", "{c}: {e} = {s}. {w} લખો, હાથ {k}."],
  clear: ["Reset", "रीसेट", "રીસેટ"]
});

/* ---- the puzzles: AB + CA = BBC style. rows are the top addend, the bottom addend and the total, as strings of letters and digits ---- */
var DZ_MAXD = 9, DZ_MAXS = DZ_MAXD * 2 + 1, DZ_MAXC = Math.floor(DZ_MAXS / 10);   /* the worst column: 9 + 9 + a carry of 1 = 19, so a carry is at most 1 */
function dzMk(p) {
  var seen = {}, j;
  p.rows = [p.top, p.bot, p.tot]; p.n = Math.max(p.top.length, p.bot.length, p.tot.length); p.L = []; p.lead = {};
  p.rows.forEach(function (t) {
    for (j = 0; j < t.length; j++) { var c = t.charAt(j); if (/[A-Z]/.test(c) && !seen[c]) { seen[c] = 1; p.L.push(c); } }
    if (!p.open && /[A-Z]/.test(t.charAt(0))) p.lead[t.charAt(0)] = 1;   /* a leading letter is never 0 */
  });
  p.L.sort(); return p;
}
var DZP = {
  p1: dzMk({ top: "A1", bot: "1B", tot: "B0" }),
  p2: dzMk({ top: "AB", bot: "CA", tot: "BBC" }),
  p3: dzMk({ top: "AB", bot: "BA", tot: "CAC" }),
  p4: dzMk({ top: "AB", bot: "AC", tot: "BCA" }),
  p5: dzMk({ top: "AA", bot: "BC", tot: "CCB" })
};
var DZ_DR = [{ a: 8, t: 5, x: "P", k: 0, cn: "cU" }, { a: 6, t: 4, x: "Q", k: 1, cn: "cT" }];   /* the short drills: 8 + P ends in 5; Q + 6 + a carry of 1 ends in 4 */
DZ_DR.forEach(function (d, i) {
  d.pz = dzMk(i === 0 ? { top: String(d.a), bot: d.x, tot: String(d.t), open: true, cin: 0, cname: d.cn } : { top: d.x, bot: String(d.a), tot: String(d.t), open: true, cin: d.k, cname: d.cn });
});
var RR = [
  { pz: "p1", steps: ["pickLead", "solve", "pickFirst"] },
  { pz: "p2", steps: ["pickMax", "pickCl", "solve"] },
  { drill: true, steps: ["dUnit", "dTens"] },
  { pz: "p3", steps: ["solve", "pickSum"] },
  { pz: "p4", steps: ["solve", "pickCar"] },
  { pz: "p5", steps: ["solve", "pickOrd"] }
];
function dzPz(r, id) { return r.drill ? DZ_DR[id === "dUnit" ? 0 : 1].pz : DZP[r.pz]; }
function dzChAt(p, row, col) { var t = p.rows[row], i = t.length - 1 - col; return i >= 0 ? t.charAt(i) : ""; }   /* col 0 = the units column */
function dzVal(p, asg, row, col) { var c = dzChAt(p, row, col); if (c === "") return 0; if (/[0-9]/.test(c)) return +c; return asg[c] == null ? null : asg[c]; }
function dzEval(p, asg) {   /* the carry chain, column by column from the units: a column is judged only once it and every column below it are known */
  var out = [], cin = p.cin || 0, known = true, i;
  for (i = 0; i < p.n; i++) {
    var a = dzVal(p, asg, 0, i), b = dzVal(p, asg, 1, i), t = dzVal(p, asg, 2, i), c = { cin: known ? cin : null, st: "un", s: null, cout: null };
    if (known && a != null && b != null && t != null) {
      var s = a + b + cin; c.s = s; c.cout = s >= 10 ? 1 : 0;
      c.st = (s % 10 === t) && !(i === p.n - 1 && !p.open && c.cout) ? "ok" : "bad"; cin = c.cout;
    } else known = false;
    out.push(c);
  }
  return out;
}
function dzOkAll(p, asg) { return dzEval(p, asg).every(function (c) { return c.st === "ok"; }); }
function dzSols(p) {   /* every assignment that satisfies both rules and every column (brute force: at most 3 letters) */
  if (p._sol) return p._sol;
  var res = [], used = [], cur = {};
  (function rec(k) {
    if (k === p.L.length) { if (dzOkAll(p, cur)) res.push(JSON.parse(JSON.stringify(cur))); return; }
    for (var d = 0; d < 10; d++) { if (used[d] || (d === 0 && p.lead[p.L[k]])) continue; used[d] = 1; cur[p.L[k]] = d; rec(k + 1); used[d] = 0; delete cur[p.L[k]]; }
  })(0);
  p._sol = res; return res;
}
function dzWrong(p) {   /* a full, rule-abiding grid that does NOT add up */
  var used = [], cur = {}, bad = null;
  (function rec(k) {
    if (bad) return;
    if (k === p.L.length) { if (!dzOkAll(p, cur)) bad = JSON.parse(JSON.stringify(cur)); return; }
    for (var d = 0; d < 10 && !bad; d++) { if (used[d] || (d === 0 && p.lead[p.L[k]])) continue; used[d] = 1; cur[p.L[k]] = d; rec(k + 1); used[d] = 0; delete cur[p.L[k]]; }
  })(0);
  return bad;
}
function dzSol(p) { return dzSols(p)[0]; }
function dzCname(p, i) { return tr(p.cname || ["cU", "cT", "cH"][Math.min(2, i)]); }
function dzNum(p, row, asg) { var s = "", t = p.rows[row], j; for (j = 0; j < t.length; j++) { var c = t.charAt(j); s += /[0-9]/.test(c) ? c : String(asg[c]); } return s; }
function dzExpr(p, asg, i, c) {   /* the digits one column adds, "6 + 7 + 1", from the grid */
  var parts = [], k;
  for (k = 0; k < 2; k++) { var ch = dzChAt(p, k, i); if (ch !== "") parts.push(/[0-9]/.test(ch) ? ch : String(asg[ch])); }
  if (c.cin > 0) parts.push(String(c.cin));
  return parts.join(" + ");
}
function dzAssigned(p, w) { return p.L.filter(function (k) { return w.asg[k] != null; }).length; }
function dzLines(p) {
  var s = dzSol(p), cs = dzEval(p, s), out = [], i;
  if (!p.open && p.n > Math.max(p.top.length, p.bot.length)) { out.push(tr("wBound", { s: DZ_MAXS })); out.push(tr("wLead", { x: p.tot.charAt(0), d: s[p.tot.charAt(0)] })); }
  for (i = 0; i < p.n; i++) { if (dzChAt(p, 0, i) === "" && dzChAt(p, 1, i) === "") continue; out.push(tr("wCol", { c: dzCname(p, i), e: dzExpr(p, s, i, cs[i]), s: cs[i].s, w: cs[i].s % 10, k: cs[i].cout })); }
  return out;
}

/* ---- gestures ---- */
var DZL = { cells: [], notes: [], tiles: {}, first: {} };
function dzCellAt(x, y) {   /* the letter cell or note row under a point (generous margin, nearest centre wins) */
  var best = null, bd = 1e9;
  DZL.cells.concat(DZL.notes).forEach(function (c) {
    if (x < c.x - 16 || x > c.x + c.w + 16 || y < c.y - 16 || y > c.y + c.h + 16) return;
    var d = Math.hypot(x - (c.x + c.w / 2), y - (c.y + c.h / 2)); if (d < bd) { bd = d; best = c; }
  });
  return best;
}
function dzBack(d, x, y) { if (x != null) { S.w.back = { d: d, x: x, y: y, t0: now() }; tween(320); } }
function dzHelped(id) { return (S.tries[id] || 0) >= 1 && !S.closed; }   /* a wrong try on this step: the board helps appear only now, never before */
function dzRuled(p, w, k, help) {   /* the digits ruled out against letter k: by the child's own notes (coral), and after a wrong Check also by the rules (grey) */
  var auto = {}, mine = {};
  if (help) { if (p.lead[k]) auto[0] = 1; p.L.forEach(function (o) { if (o !== k && w.asg[o] != null) auto[w.asg[o]] = 1; }); }
  (w.notes[k] || []).forEach(function (d) { mine[d] = 1; });
  return { auto: auto, mine: mine };
}
function dzPlace(p, k, d, fx, fy) {
  var w = S.w;
  if (S.closed) return;
  if (w.asg[k] === d) { w.sel = null; return; }
  if (p.lead[k] && d === 0) {   /* a leading 0 springs back beside a ghost of the total drawn one column short */
    w.ghost = { t0: now() }; w.flash = { ls: [k], t0: now() }; w.r2 = true; w.sel = null; dzBack(d, fx, fy); tween(1700); softMiss(tr("mLead", { x: k })); return;
  }
  var other = null; p.L.forEach(function (o) { if (o !== k && w.asg[o] === d) other = o; });
  if (other) { w.flash = { ls: [k, other], t0: now() }; w.sel = null; dzBack(d, fx, fy); tween(1700); softMiss(tr("mUsed", { x: k, y: other })); return; }
  w.asg[k] = d; w.sel = null; w.ghost = null; w.flash = null; dzUnjudge(w); sfx.pop();   /* no live verdict: columns are judged only by Check */
  if (dzAssigned(p, w) === p.L.length) say(tr(dzCarN(p) > dzCarFilled(p, w) ? "mAll2" : "mAll"), "info");
  else say(tr("mPut", { x: k, d: d }), "info");
}
/* the carry boxes: the CHILD writes each carry (an empty box reads as 0, as in a notebook); the tool never fills one in while the step is open */
function dzCarN(p) { return p.open ? 0 : p.n - 1; }
function dzCarFilled(p, w) { var n = 0, i; for (i = 1; i < p.n; i++) if (w.car[i] != null) n++; return p.open ? 0 : n; }
function dzCarW(w, i) { return w.car[i] == null ? 0 : w.car[i]; }
function dzUnjudge(w) { w.bad = -1; w.badK = null; w.ok = null; }
function dzCarry(p, i, d) {
  var w = S.w; if (S.closed) return;
  w.sel = null; w.car[i] = d; dzUnjudge(w); sfx.pop(); tween(500); w.cAt[i] = now();
  say(tr("mCar", { c: dzCname(p, i), d: d }), "info");
}
function dzNote(p, k, d) {
  var w = S.w, rl = dzRuled(p, w, k, dzHelped(stepId())); if (S.closed) return;
  w.sel = null;
  if (rl.auto[d]) { sfx.tick(); say(tr("mHeld"), "info"); return; }
  var a = w.notes[k] || (w.notes[k] = []), i = a.indexOf(d);
  if (i >= 0) { a.splice(i, 1); say(tr("mUnnote"), "info"); } else { a.push(d); say(tr("mNote", { x: k, d: d }), "info"); }
  sfx.tick();
}
function dzResetBoard(w) { w.asg = {}; w.car = {}; w.notes = {}; w.sel = null; w.drag = null; w.back = null; w.ghost = null; w.flash = null; dzUnjudge(w); w.okAt = {}; w.cAt = {}; }

/* ---- drawing parts ---- */
function dzTile(g, x, y, d, o) {
  o = o || {};
  el("rect", { x: x, y: y, width: 104, height: 104, rx: 20, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": o.sw || 3, opacity: o.op }, g);
  txt(g, String(d), x + 52, y + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: o.ink || C.ink });
}
function dzRules(g, x, y, wd, w) {   /* rule 2 (no leading 0) is the child's own discovery: shown once they have found it (round 1's first question) or run into it (a refused 0) */
  pill2(g, x, y, wd, 46, tr("rule1"), { size: "micro" }); if (w.r2) pill2(g, x, y + 54, wd, 46, tr("rule2"), { size: "micro" });
}
function dzWorst(g, x, y, wd) {   /* the help after a wrong try: the two biggest digits a column can add, their sum left for the child (no carry tile: that would show the answer) */
  var tw = 104, gp = 44, items = [String(DZ_MAXD), "+", String(DZ_MAXD), "=", "?"], tot = 3 * tw + 2 * gp, x0 = x + (wd - tot) / 2, k = 0, i;
  txt(g, tr("figMax"), x + wd / 2, y + 30, { size: "label", anchor: "middle", fill: C.brand, maxw: wd });
  for (i = 0; i < items.length; i++) {
    if (items[i] === "+" || items[i] === "=") { txt(g, items[i], x0 + k + gp / 2, y + 112 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft }); k += gp; continue; }
    var q = items[i] === "?";
    el("rect", { x: x0 + k, y: y + 68, width: tw, height: tw, rx: 18, fill: "#fff", stroke: q ? C.inkSoft : C.hair, "stroke-width": 3, "stroke-dasharray": q ? "5 9" : null }, g);
    txt(g, items[i], x0 + k + tw / 2, y + 120 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: q ? C.inkSoft : C.ink });
    k += tw;
  }
}
function dzLegend(g, p, w, x, y) {   /* "A = 5": the digit each letter holds, read off the child's grid */
  p.L.forEach(function (k, i) { pill2(g, x + i * 170, y, 160, 52, k + " = " + (w.asg[k] == null ? "?" : w.asg[k]), { size: "label", fill: C.accentPale, stroke: C.accent }); });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = {}; dzResetBoard(w); return w; },
  onStep: function (r, id, w) { if (r.drill) dzResetBoard(w); if (r.steps[0] === "pickLead") w.r2 = true; },   /* round 1: the child has just said a first letter is never 0 */
  task: function (r, id) {
    var p = dzPz(r, id), d;
    if (id === "pickLead") return tr("tLead", { x: p.top.charAt(0) });
    if (id === "solve") return tr("tSolve", { z: p.top + " + " + p.bot + " = " + p.tot });
    if (id === "pickFirst") return tr("tFirst");
    if (id === "pickMax") return tr("tMax");
    if (id === "pickCl") return tr("tCl", { x: p.tot.charAt(0) });
    if (id === "dUnit" || id === "dTens") { d = DZ_DR[id === "dUnit" ? 0 : 1]; return id === "dUnit" ? tr("tDrillU", { a: d.a, x: d.x, t: d.t }) : tr("tDrillT", { a: d.a, x: d.x, t: d.t, k: d.k }); }
    if (id === "pickSum") return tr("tSum", { l: dzChAt(p, 0, 1) + " + " + dzChAt(p, 1, 1) });
    if (id === "pickCar") return tr("tCar");
    return tr("tOrd");
  },
  say: function (r, id) { return id === "pickLead" ? tr("sayLead") : isPick(id) ? tr("sayPick") : tr("sayFill"); },
  ready: function (r, id, w) { var p = dzPz(r, id); return dzAssigned(p, w) === p.L.length; },
  judge: function (r, id, w) {   /* from the units end: the column's sum, then the carry the child wrote into the next column (an empty box is 0) */
    var p = dzPz(r, id), cs = dzEval(p, w.asg), bad = -1, kind = "col", i, t = now();
    for (i = 0; i < p.n && bad < 0; i++) {
      if (cs[i].st !== "ok") bad = i;
      else if (i + 1 < p.n && !p.open && dzCarW(w, i + 1) !== cs[i].cout) { bad = i; kind = "car"; }
    }
    w.ok = bad < 0 ? p.n : kind === "car" ? bad + 1 : bad; w.okAt = {}; for (i = 0; i < w.ok; i++) w.okAt[i] = t;
    if (bad < 0) return null;
    w.bad = bad; w.badK = kind; return { col: bad, kind: kind, e: dzExpr(p, w.asg, bad, cs[bad]), s: cs[bad].s };
  },
  reveal: function (r, id, w) {
    if (isPick(id)) return;
    var p = dzPz(r, id), cs, i; w.asg = JSON.parse(JSON.stringify(dzSol(p))); cs = dzEval(p, w.asg);
    w.car = {}; if (!p.open) for (i = 1; i < p.n; i++) w.car[i] = cs[i - 1].cout;
    w.bad = -1; w.badK = null; w.ok = p.n; w.sel = null; w.ghost = null; w.okAt = {}; w.cAt = {};
  },
  pick: function (r, id) {
    var p = dzPz(r, id), s = dzSol(p), cs = dzEval(p, s), ans, i;
    if (id === "pickLead") return { opts: ["3", "0", "5"], ans: "0" };
    if (id === "pickFirst") return { opts: [tr("oTens"), tr("oUnits"), tr("oAny")], ans: tr("oUnits") };
    if (id === "pickMax") { ans = String(DZ_MAXC); return { opts: [ans, "2", "9"], ans: ans }; }
    if (id === "pickCl") { ans = String(s[p.tot.charAt(0)]); return { opts: ["0", "9", ans], ans: ans }; }
    if (id === "pickSum") { i = 1; ans = cs[i].s; return { opts: [String(ans - 1), String(ans), String(ans + 1)], ans: String(ans) }; }
    if (id === "pickCar") { ans = String(cs[p.n - 1].cin); return { opts: ans === "1" ? [ans, "0", "2"] : ["0", "1", "2"], ans: ans }; }
    var order = p.L.slice().sort(function (a, b) { return s[a] - s[b]; });   /* pickOrd: the letters, smallest digit first */
    var f = function (a) { return a.join(" < "); };
    return { opts: [f([order[1], order[2], order[0]]), f([order[2], order[1], order[0]]), f(order)], ans: f(order) };
  },
  truth: function (r) {
    var last = r.steps[r.steps.length - 1];
    if (isPick(last)) return ENG.pick(r, last).ans;
    var s = dzSol(dzPz(r, last)); return Object.keys(s).sort().map(function (k) { return k + " = " + s[k]; }).join(", ");
  },
  msg: function (r, id, kind, j) {
    var p = dzPz(r, id), s = dzSol(p), cs = dzEval(p, s), q;
    if (kind === "ans") return id === "solve" ? tr("ansSolve") : (id === "dUnit" || id === "dTens") ? tr("ansDrill") : tr("ansPick");
    if (id === "pickLead") return kind === "right" ? tr("rLead") : tr("hLeadA", { x: p.top.charAt(0), n: p.top });
    if (id === "pickFirst") return kind === "right" ? tr("rFirst") : tr("missPick");
    if (id === "pickMax") return kind === "right" ? tr("rMax", { s: DZ_MAXS, k: DZ_MAXC }) : tr("missMax");
    if (id === "pickCl") return kind === "right" ? tr("rCl", { x: p.tot.charAt(0), d: s[p.tot.charAt(0)] }) : tr("missCl");
    if (id === "solve") {
      if (kind === "right") return dzSols(p).length === 1 ? tr("rEq", { n: dzNum(p, 0, s) + " + " + dzNum(p, 1, s) + " = " + dzNum(p, 2, s) }) : tr("rSolve");
      return tr(j && j.kind === "car" ? "missCar" : "missCol", { c: dzCname(p, j ? j.col : 0) });
    }
    if (id === "dUnit" || id === "dTens") {
      if (kind === "right") return tr("rDrill", { e: dzExpr(p, s, 0, cs[0]), s: cs[0].s, t: p.tot });
      return tr("missDrill", { e: j.e, s: j.s, t: p.tot });
    }
    if (id === "pickSum") { q = cs[1]; return kind === "right" ? tr("rSum", { s: q.s, w: q.s % 10, k: q.cout }) : tr("missPick"); }
    if (id === "pickCar") { q = cs[p.n - 2]; return kind === "right" ? tr("rSum", { s: q.s, w: q.s % 10, k: q.cout }) : tr("missPick"); }
    return kind === "right" ? tr("rOrd", { o: p.L.slice().sort(function (a, b) { return s[a] - s[b]; }).join(", ") }) : tr("missPick");
  },
  hints: function (r, id) {
    var p = dzPz(r, id), x = p.tot.charAt(0), d, b, g;
    /* after a wrong try the miss line already said rung 1 (lead) / the board shows the counts (carry-only letter): the ladder starts one rung later */
    if (id === "pickLead") return [tr("hLeadA", { x: p.top.charAt(0), n: p.top }), tr("hLeadC", { z: "0" + p.top.slice(1) }), tr("hLeadB")].slice(dzHelped(id) ? 1 : 0);
    if (id === "pickFirst") return [tr("hFirstA"), tr("hFirstB")];
    if (id === "pickMax") return [tr("hMaxC"), tr("hMaxA"), tr("hMaxB")];
    if (id === "pickCl") return [tr("hClA"), tr("hClB"), tr("hLx", { x: x })].slice(dzHelped(id) ? 1 : 0);
    if (id === "pickSum") return [tr("hSumA"), tr("hSumB")];
    if (id === "pickCar") return [tr("hCarA"), tr("hCarB")];
    if (id === "pickOrd") return [tr("hOrdA"), tr("hOrdB")];
    if (id === "dUnit" || id === "dTens") {
      d = DZ_DR[id === "dUnit" ? 0 : 1]; b = d.a + d.k; g = b <= d.t ? d.t : d.t + 10;
      return [d.k ? tr("hDk", { a: d.a, k: d.k, b: b }) : tr("hDa", { b: b, t: d.t }), tr("hDb", { b: b, t: d.t }), tr("hDc", { b: b, g: g })];
    }
    if (r.pz === "p1") return [tr("hS1"), tr("hP1a"), tr("hP1b")];
    return [tr("hS1"), tr("hLx", { x: x }), tr({ p2: "hP2", p3: "hP3", p4: "hP4", p5: "hP5" }[r.pz])];
  },
  working: function (r) {
    if (r.drill) return DZ_DR.reduce(function (a, d) { return a.concat(dzLines(d.pz)); }, []);
    return dzLines(DZP[r.pz]);
  },
  snap: function (r, w, id) {
    var p = dzPz(r, id), cs = dzEval(p, w.asg);
    return { assignment: JSON.parse(JSON.stringify(w.asg)), carries: JSON.parse(JSON.stringify(w.car)), lettersAssigned: dzAssigned(p, w), lettersTotal: p.L.length, columnsConsistent: w.ok, columnsTotal: p.n, ruledOut: JSON.parse(JSON.stringify(w.notes)) };   /* columnsConsistent is null until Check: a live count would be a verdict */
  },
  solve: function (r, id, w) { this.reveal(r, id, w); dzUnjudge(w); },   /* the test hook: a right board, not yet judged */
  wrong: function (r, id, w) { if (!isPick(id)) { w.asg = dzWrong(dzPz(r, id)); w.car = {}; dzUnjudge(w); w.ghost = null; } },
  secrets: function (r, id, w) {   /* before the first wrong try nothing of the deduction may be on screen (the doc probe's leak scan) */
    var p = dzPz(r, id), s = dzSol(p), o = [];
    if ((S.tries[id] || 0) >= 1) return o;
    if (!w.r2) o.push(tr("rule2"));
    if (id === "pickMax") o.push(tr("figMax"), "9 + 9 + 1");
    if (id === "pickCl") o.push(tr("lenAdd", { a: Math.max(p.top.length, p.bot.length) }), tr("lenTot", { b: p.tot.length }), tr("hLx", { x: p.tot.charAt(0) }), tr("hClB"));
    if (id === "solve") o.push(dzNum(p, 0, s) + " + " + dzNum(p, 1, s) + " = " + dzNum(p, 2, s), tr("stCol", { a: p.n, b: p.n }));
    return o;
  },
  selfcheck: function () {   /* every stored answer re-derived by a second route: whole-number addition by brute force, not the column solver */
    var bad = [], want = { p1: "71 + 19 = 90", p2: "51 + 65 = 116", p3: "29 + 92 = 121", p4: "91 + 98 = 189" };
    Object.keys(DZP).forEach(function (k) {
      var p = DZP[k], L = p.L, found = [], a, j;
      for (a = 0; a < Math.pow(10, L.length); a++) {
        var asg = {}, used = {}, ok = true;
        for (j = 0; j < L.length; j++) { var d = Math.floor(a / Math.pow(10, j)) % 10; if (used[d]) { ok = false; break; } used[d] = 1; asg[L[j]] = d; }
        if (!ok || p.rows.some(function (t) { return /[A-Z]/.test(t.charAt(0)) && asg[t.charAt(0)] === 0; })) continue;
        if (+dzNum(p, 0, asg) + +dzNum(p, 1, asg) === +dzNum(p, 2, asg)) found.push(asg);
      }
      if (found.length !== 1) { bad.push(k + ": " + found.length + " solutions by whole-number search"); return; }
      var s = dzSol(p), line = dzNum(p, 0, s) + " + " + dzNum(p, 1, s) + " = " + dzNum(p, 2, s);
      if (dzSols(p).length !== 1 || JSON.stringify(s) !== JSON.stringify(found[0])) bad.push(k + ": the column solver disagrees");
      if (want[k] && want[k] !== line) bad.push(k + ": " + line + ", the book has " + want[k]);
      var t = +dzNum(p, 0, s), b = +dzNum(p, 1, s), r = RR.filter(function (x) { return x.pz === k; })[0];
      if (!r) return;
      if (dzCarN(p) !== p.n - 1) bad.push(k + ": carry boxes");
      r.steps.forEach(function (id) {
        if (!isPick(id)) return; var pk = ENG.pick(r, id), exp = null;
        if (pk.opts.indexOf(pk.ans) < 0 || pk.opts.some(function (o, i) { return pk.opts.indexOf(o) !== i; })) bad.push(k + " " + id + ": options");
        if (id === "pickMax") exp = String(Math.floor((9 + 9 + 1) / 10));
        if (id === "pickCl") exp = String(s[p.tot.charAt(0)]);
        if (id === "pickSum") exp = String(Math.floor(t / 10) % 10 + Math.floor(b / 10) % 10 + Math.floor((t % 10 + b % 10) / 10));
        if (id === "pickCar") exp = String(Math.floor((t % Math.pow(10, p.n - 1) + b % Math.pow(10, p.n - 1)) / Math.pow(10, p.n - 1)));
        if (id === "pickOrd") exp = L.slice().sort(function (x, y) { return s[x] - s[y]; }).join(" < ");
        if (exp != null && exp !== pk.ans) bad.push(k + " " + id + ": " + pk.ans + " but " + exp);
      });
    });
    DZ_DR.forEach(function (d, i) {   /* the drills: exactly one digit makes the column end right */
      var xs = []; for (var x = 0; x < 10; x++) if ((d.a + x + d.k) % 10 === d.t) xs.push(x);
      if (xs.length !== 1 || dzSol(d.pz)[d.x] !== xs[0]) bad.push("drill " + i + ": " + xs.join(","));
    });
    return bad;
  },
  introArt: function (g, x, y, w, h) {
    var cx = x + w / 2, i, ch = ["A", "B", "C"];
    for (i = 0; i < 3; i++) { el("rect", { x: cx - 168 + i * 116, y: y + 110, width: 104, height: 104, rx: 20, fill: "#fff", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "6 9" }, g); txt(g, ch[i], cx - 116 + i * 116, y + 182, { size: "xl", anchor: "middle", fill: C.purple }); }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf(), id = stepId(), p = dzPz(r, id), c, dg;
    if (isPick(id)) return;
    if (kind === "down") { if (name.length === 2 && name.charAt(0) === "d") w.drag = { d: +name.charAt(1), x: x, y: y }; return; }
    if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } return; }
    dg = w.drag; w.drag = null;
    if (kind === "cancel") return;
    if (dg && moved) {   /* a digit dropped */
      c = dzCellAt(x, y);
      if (!c) { dzBack(dg.d, x, y); return; }
      if (c.carry != null) dzCarry(p, c.carry, dg.d); else if (c.note) dzNote(p, c.L, dg.d); else dzPlace(p, c.L, dg.d, x, y);
    } else if (dg) { w.sel = w.sel === dg.d ? null : dg.d; sfx.tick(); }   /* a tap on a tile selects it */
    else if (!moved && name === "") {   /* a tap on the bare board: put the chosen digit on a letter, or clear a filled letter */
      c = dzCellAt(x, y);
      if (c && w.sel != null) { if (c.carry != null) dzCarry(p, c.carry, w.sel); else if (c.note) dzNote(p, c.L, w.sel); else dzPlace(p, c.L, w.sel); }
      else if (c && c.carry != null && w.car[c.carry] != null) { delete w.car[c.carry]; dzUnjudge(w); sfx.tick(); say(tr("mCarClear"), "info"); }
      else if (c && c.carry == null && !c.note && w.asg[c.L] != null) { delete w.asg[c.L]; dzUnjudge(w); w.ghost = null; sfx.tick(); say(tr("mClear", { x: c.L }), "info"); }
      else w.sel = null;
    }
  },
  draw: function (g0, bw, bh) {
    var r = roundOf(), id = stepId(), p = dzPz(r, id), w = S.w, pick = isPick(id), help = dzHelped(id), i, k;
    var tgt = w.drag ? dzCellAt(w.drag.x, w.drag.y) : null;
    var cs = dzEval(p, w.asg), lt = now(), cw = 108;
    DZL = { cells: [], notes: [], tiles: {}, first: {} };
    /* ---- the notebook sheet (the main figure) ---- */
    var g = grp(g0, { "data-fig": "sheet" });
    var sx = 34, sw = 450, sy = 30, sh = bh - 60, rgt = sx + sw - 26, cx0 = sy + 14;
    var rh = clampN(Math.floor((bh - 152 - 96) / 3), 60, 90), r0 = sy + 80, rowY = [r0, r0 + rh + 8, r0 + 2 * (rh + 8) + 14];
    paperSheet(g, sx, sy, sw, sh);
    var colX = function (c) { return rgt - cw / 2 - c * cw; };
    /* column backgrounds, only after Check: green for each column it found right (from the units end), coral on the column it named */
    for (i = 0; i < p.n; i++) {
      var good = w.ok != null && i < w.ok, badc = w.bad === i && w.badK !== "car";
      if (good || badc) { var fa = good ? anim(w.okAt[i], 400) : null; el("rect", { x: colX(i) - cw / 2 + 3, y: cx0 - 4, width: cw - 6, height: rowY[2] + rh - cx0 + 8, rx: 16, fill: good ? C.goodPale : "#FBE3DE", stroke: good ? C.good : C.coral, "stroke-width": 2.5, class: fa ? "np-fade" : null, style: fa }, g); }
    }
    /* the carry row */
    txt(g, tr("carryW"), sx + 22, cx0 + 36, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 96 });
    for (i = 0; i < p.n; i++) {
      if (i === 0 && !p.cin) continue;
      /* i = 0 on a drill: the carry the task gives. Any other box: the carry the CHILD wrote (a drop target), hidden on the step that asks for it */
      var given = i === 0, kx = colX(i) - 38, ask = id === "pickCar" && i === p.n - 1 && !S.closed, v = given ? p.cin : ask ? null : w.car[i];
      var known = v != null, ka = known && !given ? anim(w.cAt[i], 500) : null, onK = tgt && tgt.carry === i, badK = w.bad === i - 1 && w.badK === "car";
      var kg = grp(g, ka ? { class: "np-pop", style: ka } : {});
      el("rect", { x: kx, y: cx0, width: 76, height: 58, rx: 14, fill: onK ? C.accentPale : known ? "#fff" : "none", stroke: badK ? C.coral : onK || known ? C.purple : "#B8C4D4", "stroke-width": badK || onK ? 5 : 3, "stroke-dasharray": known || onK || badK ? null : "4 8" }, kg);
      if (known) { var kt = txt(kg, String(v), kx + 38, cx0 + 41, { size: "label", anchor: "middle", fill: C.purple }); if (!given) kt.setAttribute("data-own", "1"); }
      else if (ask) txt(kg, "?", kx + 38, cx0 + 41, { size: "label", anchor: "middle", fill: C.inkSoft });
      if (!given && !pick) DZL.cells.push({ L: "", carry: i, x: kx, y: cx0, w: 76, h: 58 });
    }
    /* the three rows: letters are drop targets, given digits are tinted */
    var flash = w.flash && lt - w.flash.t0 < 1600 ? w.flash.ls : [];
    for (var row = 0; row < 3; row++) {
      for (i = 0; i < p.n; i++) {
        var ch = dzChAt(p, row, i); if (ch === "") continue;
        var x = colX(i) - cw / 2 + 6, y = rowY[row], ww = cw - 12, isL = /[A-Z]/.test(ch), fl = isL && flash.indexOf(ch) >= 0, on = isL && tgt && !tgt.note && tgt.L === ch;
        if (!isL) { el("rect", { x: x, y: y, width: ww, height: rh, rx: 16, fill: C.accentPale }, g); txt(g, ch, x + ww / 2, y + rh / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.accentDark }); continue; }
        var has = w.asg[ch] != null;
        el("rect", { x: x, y: y, width: ww, height: rh, rx: 16, fill: on ? C.accentPale : "#fff", stroke: fl ? C.coral : on ? C.purple : has ? C.accent : C.purple, "stroke-width": fl || on ? 6 : has ? 3 : 4, "stroke-dasharray": has || fl || on ? null : "6 9" }, g);
        if (has) { txt(g, String(w.asg[ch]), x + ww / 2 + 6, y + rh / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink }).setAttribute("data-own", "1"); txt(g, ch, x + 9, y + 34, { size: "micro", weight: REG, fill: C.purple }).setAttribute("font-size", 28); }
        else txt(g, ch, x + ww / 2, y + rh / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: fl ? C.coral : C.purple });
        DZL.cells.push({ L: ch, x: x, y: y, w: ww, h: rh }); if (!DZL.first[ch]) DZL.first[ch] = [x + ww / 2, y + rh / 2];
        if (id === "pickLead" && ch === p.top.charAt(0) && row === 0 && i === p.n - 1 && !S.closed) el("rect", { x: x - 6, y: y - 6, width: ww + 12, height: rh + 12, rx: 20, fill: "none", stroke: C.brand, "stroke-width": 5 }, g);
        if (id === "pickCl" && row === 2 && i === p.n - 1 && help) el("rect", { x: x - 6, y: y - 6, width: ww + 12, height: rh + 12, rx: 20, fill: "none", stroke: C.brand, "stroke-width": 5 }, g);
        if (id === "pickSum" && row === 0 && i === 1 && !S.closed) el("rect", { x: colX(1) - cw / 2 + 2, y: cx0 - 8, width: cw - 4, height: rowY[2] + rh - cx0 + 16, rx: 18, fill: "none", stroke: C.brand, "stroke-width": 4, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, g);
        if (id === "pickCar" && row === 0 && i === 1 && !S.closed) el("rect", { x: colX(1) - cw / 2 + 2, y: cx0 - 8, width: cw - 4, height: rowY[2] + rh - cx0 + 16, rx: 18, fill: "none", stroke: C.brand, "stroke-width": 4, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, g);
      }
    }
    txt(g, "+", colX(p.n - 1) - cw / 2 - 26, rowY[1] + rh / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
    gline(g, [sx + 22, rowY[2] - 11], [rgt + 6, rowY[2] - 11], C.ink, 5);
    /* the ghost of the total drawn one column short (after a leading 0 is refused) */
    if (w.ghost) {
      var gy = rowY[2] + rh + 12, t = p.tot;
      for (i = 0; i < p.n - 1; i++) {
        var gch = t.charAt(t.length - 1 - i); el("rect", { x: colX(i) - cw / 2 + 6, y: gy, width: cw - 12, height: 54, rx: 14, fill: "none", stroke: C.coral, "stroke-width": 3.5, "stroke-dasharray": "5 8" }, g);
        txt(g, gch, colX(i), gy + 38, { size: "label", anchor: "middle", fill: C.inkSoft });
      }
      txt(g, tr("tooShort"), sx + 24, gy + 38, { size: "micro", fill: C.coral, maxw: (p.n - 1 >= 1 ? colX(p.n - 2) - cw / 2 : rgt) - sx - 36 });
    }
    /* ---- the right-hand side ---- */
    g = g0;
    if (pick) {   /* the help a wrong try earns: the biggest column (carry question), the digit counts (leading-letter question) */
      var px = 510, pw = bw - px - 34;
      dzRules(g, px, 34, pw, w);
      if (id === "pickMax" && help) dzWorst(g, px, 160, pw);
      if (id === "pickCl" && help) { txt(g, tr("lenAdd", { a: Math.max(p.top.length, p.bot.length) }), px + 20, 210, { size: "prompt", fill: C.ink, maxw: pw - 20 }); txt(g, tr("lenTot", { b: p.tot.length }), px + 20, 276, { size: "prompt", fill: C.ink, maxw: pw - 20 }); }
      if (id === "pickSum" || id === "pickCar" || id === "pickOrd") dzLegend(g, p, w, px, 170);
      return;
    }
    /* the notes panel: each letter with the digits ruled out against it (a drop target: drag a digit here to note it) */
    var nx = 506, nw = 300, ny = 34, nh = 62 + p.L.length * 66;
    el("rect", { x: nx, y: ny, width: nw, height: nh, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, tr("notesT"), nx + 22, ny + 44, { size: "label", fill: C.brand, maxw: nw - 40 });
    p.L.forEach(function (kk, n) {
      var yy = ny + 62 + n * 66, rl = dzRuled(p, w, kk, help), cur = nx + 74, d, nd = 0, onN = tgt && tgt.note && tgt.L === kk;
      if (onN) el("rect", { x: nx + 8, y: yy, width: nw - 16, height: 62, rx: 14, fill: C.accentPale, stroke: C.purple, "stroke-width": 4 }, g);
      txt(g, kk, nx + 24, yy + 42, { size: "label", fill: C.purple });
      for (d = 0; d < 10; d++) if (rl.auto[d] || rl.mine[d]) nd++;
      for (d = 0; d < 10; d++) if (rl.auto[d] || rl.mine[d]) { txt(g, String(d), cur, yy + 42, { size: "micro", weight: rl.mine[d] ? BOLD : REG, fill: rl.mine[d] ? C.coral : C.inkSoft }); cur += Math.min(34, (nw - 96) / nd); }   /* spaced so 0 and 9 never read as "09" */
      DZL.notes.push({ L: kk, note: true, x: nx + 8, y: yy, w: nw - 16, h: 62 });
    });
    bbtn(g, "clear", "Reset", nx, bh - 34 - 104, nw, 104, tr("clear"), function () { dzResetBoard(w); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed || (!Object.keys(w.asg).length && !Object.keys(w.car).length && !Object.keys(w.notes).length) });
    /* rules, status, and the digit tray */
    var rx = 836, rw = 600;
    dzRules(g, rx, 34, rw, w);
    var tx0 = rx + (rw - (5 * 104 + 4 * 12)) / 2, ty0 = 146, usedBy = {};
    p.L.forEach(function (kk) { if (w.asg[kk] != null) usedBy[w.asg[kk]] = kk; });
    for (i = 0; i < 10; i++) {
      var tX = tx0 + (i % 5) * 116, tY = ty0 + Math.floor(i / 5) * 116, sel = w.sel === i;
      DZL.tiles[i] = [tX + 52, tY + 52];
      dzTile(g, tX, tY, i, { fill: sel ? C.accentPale : "#fff", stroke: sel ? C.purple : C.hair, sw: sel ? 6 : 3, op: usedBy[i] != null ? 0.45 : 1 });
    }
    pill2(g, rx, ty0 + 2 * 116 + 4, 292, 52, tr("stLet", { a: dzAssigned(p, w), b: p.L.length }), { size: "micro" });
    if (w.ok != null) pill2(g, rx + 308, ty0 + 2 * 116 + 4, 292, 52, tr("stCol", { a: w.ok, b: p.n }), { size: "micro" });   /* the column count is a verdict: only after Check */
    if (dzSols(p).length > 1) txt(g, tr("multi"), rx + rw / 2, ty0 + 2 * 116 + 94, { size: "micro", anchor: "middle", weight: REG, fill: C.coral, maxw: rw });
    /* the handles go LAST, so nothing drawn later can sit on top of a press */
    for (i = 0; i < 10; i++) { var hd = grp(g, { "data-drag": "d" + i }); el("rect", { x: DZL.tiles[i][0] - 52, y: DZL.tiles[i][1] - 52, width: 104, height: 104, fill: "transparent" }, hd); }
    if (w.drag) { var fx = w.drag.x - 52, fy = w.drag.y - 52; el("rect", { x: fx + 6, y: fy + 9, width: 104, height: 104, rx: 20, fill: "#1D2330", "fill-opacity": 0.16, "pointer-events": "none" }, g); var fg = grp(g, { "pointer-events": "none" }); dzTile(fg, fx, fy, w.drag.d, { stroke: C.purple, sw: 6 }); }
    else if (w.back && lt - w.back.t0 < 300) {   /* the refused digit springs back to its tile */
      var tb = ease((lt - w.back.t0) / 280), home = DZL.tiles[w.back.d], bg = grp(g, { "pointer-events": "none" });
      dzTile(bg, w.back.x + (home[0] - w.back.x) * tb - 52, w.back.y + (home[1] - w.back.y) * tb - 52, w.back.d, { stroke: C.coral, sw: 5 });
    }
  },
  geo: function () {
    var o = { tiles: DZL.tiles, cells: DZL.first, notes: {}, carries: {} };
    DZL.cells.forEach(function (c) { if (c.carry != null) o.carries[c.carry] = [c.x + c.w / 2, c.y + c.h / 2]; });
    DZL.notes.forEach(function (n) { o.notes[n.L] = [n.x + n.w / 2, n.y + n.h / 2]; }); return o;
  },
  pillKeys: { sayLead: 0, sayFill: 0, sayPick: 0, mPut: { x: "A", d: 7 }, mAll: 0, mAll2: 0, mCar: { c: "Hundreds", d: 1 }, mCarClear: 0, mUsed: { x: "A", y: "B" }, mLead: { x: "A" }, mClear: { x: "A" }, mNote: { x: "A", d: 7 }, mUnnote: 0, mHeld: 0,
    rLead: 0, rFirst: 0, rMax: { s: 19, k: 1 }, rCl: { x: "B", d: 1 }, rEq: { n: "51 + 65 = 116" }, rSolve: 0, rDrill: { e: "6 + 7 + 1", s: 14, t: 4 }, rSum: { s: 18, w: 8, k: 1 }, rOrd: { o: "C, A, B" },
    missCol: { c: "Hundreds" }, missCar: { c: "Hundreds" }, missDrill: { e: "6 + 7 + 1", s: 14, t: 4 }, missPick: 0, missMax: 0, ansPick: 0, ansSolve: 0, ansDrill: 0,
    hS1: 0, hLx: { x: "B" }, hP1a: 0, hP1b: 0, hP2: 0, hP3: 0, hP4: 0, hP5: 0, hLeadA: { x: "A", n: "A1" }, hLeadC: { z: "01" }, hLeadB: 0, missCl: 0, hFirstA: 0, hFirstB: 0, hMaxC: 0, hMaxA: 0, hMaxB: 0, hClA: 0, hClB: 0, hSumA: 0, hSumB: 0, hCarA: 0, hCarB: 0, hOrdA: 0, hOrdB: 0,
    hDk: { a: 6, k: 1, b: 7 }, hDa: { b: 8, t: 5 }, hDb: { b: 8, t: 5 }, hDc: { b: 8, g: 15 } }
};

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "digit_puzzle_solver" });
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
