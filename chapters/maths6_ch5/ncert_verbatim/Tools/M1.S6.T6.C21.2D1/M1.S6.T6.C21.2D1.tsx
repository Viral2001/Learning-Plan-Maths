// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch5_viral_newtools/class6_ch5_jump_jackpot.html ("Jump Jackpot", M1.S6.T6.C21.2D1; the HTML's own id was class6_ch5_jump_jackpot).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S6.T6.C21.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Jump Jackpot board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Jump Jackpot"></svg>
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
/* Jump Jackpot · M1.S6.T6.C21.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 5 Prime Time.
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
var TOOL_ID = "M1.S6.T6.C21.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Jump Jackpot
// KEY: jump_jackpot
// PICS: hero_jump

/* NCERT Ganita Prakash Grade 6 ch 5 (Prime Time), section 5.3 factors and common factors.
   Learning object: a number line 0..72 and a hopper. A jump size REACHES a treasure only if it divides the treasure number exactly,
   so the sizes that land are its factors; the sizes that reach two treasures are the common factors. The landing spots are multiples. */
Object.assign(STR, {
  title: ["Jump Jackpot", "जंप जैकपॉट", "જમ્પ જેકપોટ"],
  blurb: ["Hop Jumpy to the treasure. Find every size that lands.", "जंपी को खज़ाने तक कुदाओ। हर वह माप ढूँढो जो ठीक पहुँचे।", "જમ્પીને ખજાના સુધી કુદાવો. બરાબર પહોંચે એવાં બધાં માપ શોધો."],
  finishTitle: ["Factors and common factors found", "गुणनखंड और उभयनिष्ठ गुणनखंड मिले", "અવયવ અને સામાન્ય અવયવ મળ્યા"],
  jumpSize: ["Jump size", "कूद का माप", "કૂદનું માપ"], jump: ["Jump", "कूदो", "કૂદો"], run: ["Keep going", "चलते रहो", "આગળ કૂદો"],
  worked: ["Jump sizes that worked", "काम आए कूद-माप", "કામ લાગેલાં કૂદ-માપ"], none: ["none yet", "अभी कोई नहीं", "હજી કોઈ નહીં"],
  jumps: ["Jumps: {n}", "कूद: {n}", "કૂદ: {n}"],
  tOne: ["One treasure on {a}. Find every jump size that lands on it.", "खज़ाना {a} पर है। हर वह कूद-माप ढूँढो जो ठीक उस पर उतरे।", "ખજાનો {a} પર છે. બરાબર તેના પર ઊતરે એવાં બધાં કૂદ-માપ શોધો."],
  tTwo: ["Treasures on {a} and {b}. Find every jump size that reaches both.", "खज़ाने {a} और {b} पर हैं। दोनों तक पहुँचने वाले सब कूद-माप ढूँढो।", "ખજાના {a} અને {b} પર છે. બંને સુધી પહોંચે એવાં બધાં કૂદ-માપ શોધો."],
  pMult: ["Size {s} lands on {a}, {b}, {c} and so on. These numbers are the ___ of {s}.", "माप {s} {a}, {b}, {c} ... पर उतरता है। ये {s} के ___ हैं।", "માપ {s} {a}, {b}, {c} ... પર ઊતરે છે. આ {s} ના ___ છે."],
  pCommon: ["Sizes {l} reach both {a} and {b}. What are they called?", "माप {l} दोनों {a} और {b} तक पहुँचते हैं। इन्हें क्या कहते हैं?", "માપ {l} બંને {a} અને {b} સુધી પહોંચે છે. તેમને શું કહેવાય?"],
  pHop: ["Size {s} lands on {s}. How many jumps to reach {b}?", "माप {s} पहली कूद में {s} पर उतरता है। {b} तक कितनी कूद लगेंगी?", "માપ {s} પહેલી કૂદમાં {s} પર ઊતરે છે. {b} સુધી કેટલી કૂદ લાગશે?"],
  pNot: ["Which jump size reaches {a} but not {b}?", "कौन-सा कूद-माप {a} तक पहुँचता है पर {b} तक नहीं?", "કયું કૂદ-માપ {a} સુધી પહોંચે છે પણ {b} સુધી નહીં?"],
  pCount: ["How many jump sizes reach both {a} and {b}?", "कितने कूद-माप {a} और {b} दोनों तक पहुँचते हैं?", "કેટલાં કૂદ-માપ {a} અને {b} બંને સુધી પહોંચે છે?"],
  pBig: ["Which is the biggest jump size that reaches both {a} and {b}?", "{a} और {b} दोनों तक पहुँचने वाला सबसे बड़ा कूद-माप कौन-सा है?", "{a} અને {b} બંને સુધી પહોંચતું સૌથી મોટું કૂદ-માપ કયું છે?"],
  oMultiples: ["Multiples", "गुणज", "ગુણિત"], oFactors: ["Factors", "गुणनखंड", "અવયવ"], oNeither: ["Neither", "इनमें से कोई नहीं", "બેમાંથી એક નહીં"],
  oCF: ["Common factors", "उभयनिष्ठ गुणनखंड", "સામાન્ય અવયવ"], oCM: ["Common multiples", "उभयनिष्ठ गुणज", "સામાન્ય ગુણિત"], oSum: ["Totals", "योगफल", "સરવાળા"],
  sayFind: ["Pick a jump size, then press Jump.", "कूद-माप चुनो, फिर कूदो दबाओ।", "કૂદ-માપ પસંદ કરો, પછી કૂદો દબાવો."],
  sayPick: ["Look at the line. Pick an answer.", "रेखा को देखो। उत्तर चुनो।", "રેખા જુઓ. જવાબ પસંદ કરો."],
  mSize: ["Jump size {s}. Press Jump.", "कूद-माप {s}। कूदो दबाओ।", "કૂદ-માપ {s}. કૂદો દબાવો."],
  mAt: ["Jumpy is on {n}.", "जंपी {n} पर है।", "જમ્પી {n} પર છે."],
  mTreas: ["Jumpy opens the treasure on {n}!", "जंपी ने {n} का खज़ाना खोला!", "જમ્પીએ {n} નો ખજાનો ખોલ્યો!"],
  mHit1: ["Size {s} lands on {a}! Added to the list.", "माप {s} ठीक {a} पर उतरा! सूची में जुड़ा।", "માપ {s} {a} પર ઊતર્યું! યાદીમાં ઉમેર્યું."],
  mHitBoth: ["Size {s} reaches both! Added to the list.", "माप {s} दोनों तक पहुँचा! सूची में जुड़ा।", "માપ {s} બંને પર પહોંચ્યું! યાદીમાં ઉમેર્યું."],
  mOver1: ["Size {s} jumps over {a}.", "माप {s} {a} को लाँघ गया।", "માપ {s} {a} ને કૂદી ગયું."],
  mOne: ["Size {s} reaches {r} but jumps over {o}.", "माप {s} {r} पर पहुँचा, {o} को लाँघ गया।", "માપ {s} {r} પર પહોંચ્યું, {o} કૂદી ગયું."],
  mNone: ["Size {s} misses both {a} and {b}.", "माप {s} {a} और {b} दोनों से चूका।", "માપ {s} {a} અને {b} બંનેથી ચૂક્યું."],
  mDup: ["Size {s} is already in the list.", "माप {s} सूची में पहले से है।", "માપ {s} યાદીમાં પહેલેથી છે."],
  mFew: ["You have {a} of {b}. Try size {n}.", "{b} में से {a} मिले। माप {n} आज़माओ।", "{b} માંથી {a} મળ્યાં. માપ {n} અજમાવો."],
  rFind: ["Every size found. Well hopped!", "सभी माप मिल गए। शाबाश!", "બધાં માપ મળી ગયાં. શાબાશ!"],
  ansFind: ["These are all the sizes that work.", "ये सभी माप काम करते हैं।", "આ બધાં માપ કામ કરે છે."],
  rPick: ["Right! Well spotted.", "सही! अच्छा देखा।", "સાચું! સરસ જોયું."],
  missPick: ["Look at the line again.", "रेखा को फिर देखो।", "રેખાને ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hF1: ["Where does Jumpy land with this size?", "इस माप से जंपी कहाँ-कहाँ उतरता है?", "આ માપથી જમ્પી ક્યાં ઊતરે છે?"],
  hF2: ["It works if it divides exactly. Try 1!", "ठीक भाग दे तो काम करे। 1 भी आज़माओ!", "બરાબર ભાગે તો કામ કરે. 1 પણ અજમાવો!"],
  hF3: ["Try each size from 1 up. Keep the hits.", "1 से शुरू कर हर माप आज़माओ। सही रखो।", "1 થી શરૂ કરી દરેક માપ અજમાવો. સાચાં રાખો."],
  hP1: ["Look at the line. Where did Jumpy land?", "रेखा देखो। जंपी कहाँ उतरा?", "રેખા જુઓ. જમ્પી ક્યાં ઊતર્યો?"],
  hP2: ["Check the numbers in your list.", "अपनी सूची की संख्याएँ देखो।", "તમારી યાદીની સંખ્યાઓ જુઓ."],
  hMult3: ["Skip-count by {s}: you get its multiples.", "{s} की छलाँग गिनो: गुणज मिलते हैं।", "{s} ની છલાંગ ગણો: ગુણિત મળે છે."],
  hCommon3: ["They divide both numbers exactly.", "ये दोनों संख्याओं को ठीक भाग देते हैं।", "તે બંને સંખ્યાઓને બરાબર ભાગે છે."],
  hHop3: ["Think: {s} times what makes {b}?", "सोचो: {s} को किससे गुणा करें तो {b}?", "વિચારો: {s} ને શાથી ગુણતાં {b} થાય?"],
  hNot3: ["Test each size against {b} on the line.", "हर माप को रेखा पर {b} से परखो।", "દરેક માપને રેખા પર {b} સાથે ચકાસો."],
  hCount3: ["Count the sizes in your list.", "अपनी सूची के माप गिनो।", "તમારી યાદીનાં માપ ગણો."],
  hBig3: ["Find the largest number in your list.", "अपनी सूची की सबसे बड़ी संख्या ढूँढो।", "તમારી યાદીની સૌથી મોટી સંખ્યા શોધો."],
  wDef: ["A factor divides a number exactly.", "गुणनखंड संख्या को ठीक-ठीक भाग देता है।", "અવયવ સંખ્યાને બરાબર ભાગે છે."],
  wF: ["Factors of {a}: {l}", "{a} के गुणनखंड: {l}", "{a} ના અવયવ: {l}"],
  wPairs: ["Pairs: {l}", "जोड़े: {l}", "જોડ: {l}"],
  wCommon: ["Common: {l}", "उभयनिष्ठ: {l}", "સામાન્ય: {l}"]
});

var RR = [
  { T: [24], steps: ["find", "pick"], kind: "mult", rot: 0, size: 4 },
  { T: [14, 36], steps: ["find", "pick"], kind: "common", rot: 1, size: 3 },
  { T: [15, 30], steps: ["find", "pick"], kind: "hop", rot: 0, size: 2 },
  { T: [28, 70], steps: ["find", "pick"], kind: "not", rot: 0, size: 3 },
  { T: [20, 28], steps: ["find", "pick"], kind: "count", rot: 0, size: 3 },
  { T: [12, 18], steps: ["find", "pick"], kind: "big", rot: 0, size: 5 }
];
var RUNNING = false, MAXN = 78, JG = { x0: 96, k: 16.4, ay: 176, ctrlY: 380 };
function divs(n) { var o = [], d; for (d = 1; d <= n; d++) if (n % d === 0) o.push(d); return o; }
function comm(T) { return divs(T[0]).filter(function (d) { return T.every(function (t) { return t % d === 0; }); }); }
function maxT(r) { return Math.max.apply(null, r.T); }
function joinL(a) { return a.join(", "); }
function gcdOf(T) { return T.reduce(function (a, b) { return gcd(a, b); }); }
function finished(r, w) { return w.hops.length > 1 && w.pos >= maxT(r); }
function busy(w) { return RUNNING || (w.anim && now() - w.anim.t0 < w.anim.ms + 40); }
function pairsOf(n) { var o = [], d; for (d = 1; d * d <= n; d++) if (n % d === 0) o.push(d + " × " + (n / d)); return joinL(o); }
function around(n) { return [n - 1, n, n + 1].filter(function (x) { return x >= 1; }).map(String); }
function rotate(a, n) { var o = a.slice(), i; for (i = 0; i < n % a.length; i++) o.push(o.shift()); return o; }
function pickDef(r) {   /* the question after the line: text, options and the right one, all computed from the treasures */
  var T = r.T, a = T[0], b = T[1], g = gcdOf(T), c = comm(T), n, o;
  if (r.kind === "mult") return { task: tr("pMult", { s: r.size, a: r.size, b: 2 * r.size, c: 3 * r.size }), opts: rotate([tr("oMultiples"), tr("oFactors"), tr("oNeither")], r.rot), ans: tr("oMultiples"), h3: tr("hMult3", { s: r.size }) };
  if (r.kind === "common") return { task: tr("pCommon", { l: joinL(c), a: a, b: b }), opts: rotate([tr("oCF"), tr("oCM"), tr("oSum")], r.rot), ans: tr("oCF"), h3: tr("hCommon3") };
  if (r.kind === "hop") { n = b / g; return { task: tr("pHop", { s: g, b: b }), opts: around(n), ans: String(n), h3: tr("hHop3", { s: g, b: b }) }; }
  if (r.kind === "not") {
    var yes = divs(a).filter(function (d) { return d > 1 && b % d !== 0; })[0], no = c.filter(function (d) { return d > 1; }).slice(-2);
    o = [yes].concat(no).sort(function (x, y) { return x - y; });
    return { task: tr("pNot", { a: a, b: b }), opts: o.map(String), ans: String(yes), h3: tr("hNot3", { b: b }) };
  }
  if (r.kind === "count") return { task: tr("pCount", { a: a, b: b }), opts: around(c.length), ans: String(c.length), h3: tr("hCount3") };
  var below = c.filter(function (d) { return d < g; }).slice(-1)[0];
  o = [below, g, Math.min(a, b)].sort(function (x, y) { return x - y; });
  return { task: tr("pBig", { a: a, b: b }), opts: o.map(String), ans: String(g), h3: tr("hBig3") };
}
function reachedBy(r, s) { return r.T.filter(function (t) { return t % s === 0; }); }
function pathOf2(r, s) { var h = [0]; while (h[h.length - 1] < maxT(r)) h.push(h[h.length - 1] + s); return h; }
function clearRun(w) { w.pos = 0; w.hops = [0]; w.anim = null; }
function setSize(d) {
  var w = S.w, r = roundOf(); if (busy(w)) return;
  w.size = clampN(w.size + d, 1, 36); clearRun(w); sfx.tick(); say(tr("mSize", { s: w.size }));
}
function landed(r, w) {   /* the frog's feet touch down (the landing squash plays on after this) */
  if (S.w !== w || S.closed) { RUNNING = false; return; }
  w.puff = { at: w.pos, t0: now() }; tween(380);
  if (!finished(r, w)) {
    if (r.T.indexOf(w.pos) >= 0) { sfx.pop(); say(tr("mTreas", { n: w.pos }), "good"); } else say(tr("mAt", { n: w.pos }));
    if (RUNNING) startHop(r, w, true); else invalidate();
    return;
  }
  RUNNING = false;
  var s = w.size, got = reachedBy(r, s), T = r.T, all = got.length === T.length;
  if (all) {
    if (w.found.indexOf(s) >= 0) { sfx.tick(); say(tr("mDup", { s: s })); }
    else { w.found.push(s); w.found.sort(function (x, y) { return x - y; }); sfx.ok(); say(T.length === 1 ? tr("mHit1", { s: s, a: T[0] }) : tr("mHitBoth", { s: s }), "good"); }
  } else {
    sfx.tick();
    say(T.length === 1 ? tr("mOver1", { s: s, a: T[0] }) : got.length ? tr("mOne", { s: s, r: got[0], o: T.filter(function (t) { return got.indexOf(t) < 0; })[0] }) : tr("mNone", { s: s, a: T[0], b: T[1] }));
  }
  invalidate();
}
function apexOf(dx) { return clampN(dx * 0.5, 14, Math.max(14, JG.ay - 124)); }   /* the frog's feet peak this high above the line; the dashed trail uses the same height */
function startHop(r, w, chain) {
  /* one hop = crouch (c) + flight (a) + landing squash (l). Keep-going hops run into each other: the landing squash IS the next crouch */
  if (finished(r, w)) clearRun(w);
  var to = w.pos + w.size, fin = to >= maxT(r), c = chain ? 80 : 120, a = Math.round(clampN(290 + w.size * JG.k * 0.45, 300, 520)), l = chain && !fin ? 0 : 170;
  w.anim = { from: w.pos, to: to, t0: now(), c: c, a: a, l: l, ms: c + a + l, q0: chain ? 0.5 : 0 }; w.pos = to; w.hops.push(to);
  tween(c + a + l + 60);
  later(c, function () { if (S.w === w && !S.closed) sfx.tick(); });
  later(c + a, function () { landed(r, w); });
}
function doJump(all) { var w = S.w, r = roundOf(); if (busy(w)) return; RUNNING = !!all; startHop(r, w, false); }
function poseAt(an, e) {   /* the frog's pose e ms into a hop: crouch -> launch stretch -> arc, nose up then down, legs trailing then tucking -> landing squash */
  var P = { x: an.from, lift: 0, sx: 1, sy: 1, tilt: -4, ext: 0, arm: 0 }, u, t, q, ds;
  function squash(s) { P.sy = 1 - 0.27 * s; P.sx = 1 + 0.17 * s; }
  if (e < an.c) { u = ease(e / an.c); squash(an.q0 + (1 - an.q0) * u); P.tilt = -3 - 7 * u; return P; }
  if (e < an.c + an.a) {
    t = (e - an.c) / an.a; P.x = an.from + (an.to - an.from) * t; P.lift = apexOf(Math.abs(an.to - an.from) * JG.k) * 4 * t * (1 - t);
    ds = t < 0.16 ? -0.27 + 0.43 * ease(t / 0.16) : 0.16 * (1 - ease(clampN((t - 0.16) / 0.4, 0, 1)));
    P.sy = 1 + ds; P.sx = 1 - ds * 0.6; P.tilt = -18 * (1 - 2 * t);
    P.ext = P.arm = t < 0.16 ? ease(t / 0.16) : t < 0.6 ? 1 : 1 - 0.7 * ease((t - 0.6) / 0.4);
    return P;
  }
  u = clampN((e - an.c - an.a) / Math.max(1, an.l), 0, 1); q = Math.pow(1 - u, 1.6); squash(q);
  P.x = an.to; P.tilt = -4 + 22 * (1 - u) * (1 - u); P.ext = P.arm = 0.3 * clampN(1 - u * 2, 0, 1); return P;
}

var FROG_BODY = "M-38 -26 C-40 -48 -22 -58 -4 -58 C10 -58 18 -60 30 -56 C44 -52 50 -42 50 -33 C50 -22 40 -10 14 -4 C-10 -1 -36 -6 -38 -26 Z";
function frogTube(g, pts, w, cols) {   /* a limb lit from the top left: dark base, mid body, light ridge */
  var d = "M" + pts.map(function (p) { return p[0].toFixed(1) + " " + p[1].toFixed(1); }).join(" L");
  [[0, w, cols[0]], [-1, w * 0.66, cols[1]], [-2.5, w * 0.26, cols[2]]].forEach(function (s) {
    el("path", { d: d, transform: s[0] ? "translate(" + s[0] + " " + s[0] + ")" : null, fill: "none", stroke: s[2], "stroke-width": s[1], "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  });
}
function frogLeg(g, e, far) {   /* e 0 = folded under the body, 1 = stretched out behind */
  function m(a, b) { return a + (b - a) * e; }
  var Hp = [-16, -22], K = [m(-34, -44), m(-11, -20)], A = [m(-14, -72), m(-3, -9)], Tp = [m(8, -90), m(-1, -4)];
  var cols = far ? ["#154B27", "#256E3A", "#3F8F55"] : ["#1D5E2B", "#3B9E4F", "#A6EA94"], ang = Math.atan2(Tp[1] - A[1], Tp[0] - A[0]);
  frogTube(g, [Hp, K], 20, cols); frogTube(g, [K, A], 11, cols); frogTube(g, [A, Tp], 8, cols);
  [-0.45, 0, 0.45].forEach(function (da) { frogTube(g, [Tp, [Tp[0] + 10 * Math.cos(ang + da), Tp[1] + 10 * Math.sin(ang + da)]], 6, cols); });
}
function frogEye(g, x, y, r, look) {   /* a green bulb with a glossy eyeball in it */
  el("circle", { cx: x, cy: y, r: r + 3.5, fill: "url(#jjB)", stroke: C.goodDark, "stroke-width": 3 }, g);
  el("circle", { cx: x + 1, cy: y - 1, r: r, fill: "url(#jjE)", stroke: "#9DB3A6", "stroke-width": 1.5 }, g);
  el("circle", { cx: x + 1 + look[0], cy: y - 1 + look[1], r: r * 0.52, fill: C.ink }, g);
  el("circle", { cx: x + 1 + look[0] + r * 0.2, cy: y - 1 + look[1] - r * 0.22, r: Math.max(1.6, r * 0.2), fill: "#fff" }, g);
}
function jumpy(g, cx, gy, P) {   /* the hopper: a side-on green frog facing right, shaded as a solid, its feet on the line at gy. P = the pose (poseAt) */
  P = P || { lift: 0, sx: 1, sy: 1, tilt: -4, ext: 0, arm: 0 };
  var d = el("defs", null, g), lift = P.lift || 0, gl = clampN(lift / 70, 0, 1), air = lift > 4, f;
  function rad(id, stops, o) { var n = el("radialGradient", o, d); n.setAttribute("id", id); stops.forEach(function (s) { el("stop", { offset: s[0], "stop-color": s[1], "stop-opacity": s.length > 2 ? s[2] : 1 }, n); }); }
  rad("jjB", [[0, "#B7F0A0"], [0.42, "#4DB35E"], [1, "#1E6A33"]], { cx: 0.35, cy: 0.28, r: 0.85 });
  rad("jjE", [[0, "#FFFFFF"], [0.65, "#F1F6F2"], [1, "#B9C9C0"]], { cx: 0.38, cy: 0.32, r: 0.8 });
  rad("jjS", [[0, "#1D2330", 0.5], [1, "#1D2330", 0]], { cx: 0.5, cy: 0.5, r: 0.5 });
  var lgF = el("linearGradient", { id: "jjF", x1: 0, y1: 0, x2: 0, y2: 1 }, d); el("stop", { offset: 0, "stop-color": "#F6FCDD" }, lgF); el("stop", { offset: 1, "stop-color": "#BFE38F" }, lgF);
  el("path", { d: FROG_BODY }, el("clipPath", { id: "jjC" }, d));
  /* the shadow stays on the line while the frog rises: smaller and fainter the higher he is */
  el("ellipse", { cx: cx, cy: gy, rx: 42 * (1 - 0.35 * gl), ry: 9 * (1 - 0.3 * gl), fill: "url(#jjS)", opacity: 1 - 0.45 * gl }, g);
  f = grp(g, { transform: "translate(" + cx.toFixed(1) + " " + (gy - lift).toFixed(1) + ") rotate(" + P.tilt.toFixed(1) + " 0 -30) scale(" + P.sx.toFixed(3) + " " + P.sy.toFixed(3) + ")" });
  frogLeg(f, P.ext, true);
  frogEye(f, 6, -63, 8.5, [3, air ? 1.5 : -0.5]);
  el("path", { d: FROG_BODY, fill: "url(#jjB)", stroke: C.goodDark, "stroke-width": 3.5, "stroke-linejoin": "round" }, f);
  var sh = grp(f, { "clip-path": "url(#jjC)" });
  el("ellipse", { cx: 4, cy: -11, rx: 31, ry: 11, fill: "url(#jjF)", opacity: 0.95 }, sh);
  [[-22, -42, 6, 4], [-8, -49, 5, 3.4], [-30, -30, 5, 3.6]].forEach(function (s) { el("ellipse", { cx: s[0], cy: s[1], rx: s[2], ry: s[3], fill: "#1E6A33", opacity: 0.28 }, sh); });
  el("ellipse", { cx: -12, cy: -49, rx: 17, ry: 5.5, fill: "#fff", opacity: 0.38, transform: "rotate(-14 -12 -49)" }, sh);
  el("path", { d: "M47 -31 Q33 -20 18 -24", fill: "none", stroke: C.goodDark, "stroke-width": 3.2, "stroke-linecap": "round" }, f);
  el("circle", { cx: 44, cy: -44, r: 2.2, fill: C.goodDark }, f);
  el("ellipse", { cx: 28, cy: -28, rx: 6.5, ry: 4, fill: C.coral, opacity: 0.34 }, f);
  frogLeg(f, P.ext, false);
  var ae = P.arm, S0 = [16, -16], E = [24 + 12 * ae, -8 - 14 * ae], Hd = [33 + 21 * ae, -1 - 31 * ae], acol = ["#1D5E2B", "#3B9E4F", "#A6EA94"];
  frogTube(f, [S0, E], 11, acol); frogTube(f, [E, Hd], 8, acol);
  el("circle", { cx: Hd[0], cy: Hd[1], r: 5.5, fill: "#3B9E4F", stroke: C.goodDark, "stroke-width": 2 }, f);
  frogEye(f, 23, -62, 11, [4, air ? 1.5 : -1]);
}
function dust(g, x, gy, u) {   /* two soft puffs kicked up where the frog lands; u 0..1, gone at 1 */
  [-1, 1].forEach(function (s) { el("circle", { cx: x + s * (18 + 26 * u), cy: gy - 4 - 9 * u, r: 5 + 9 * u, fill: "#D8CFB8", opacity: 0.75 * (1 - u) }, g); });
}
function chest(g, cx, top, n, state) {   /* state: closed | open | over (jumped past) */
  var open = state === "open";
  if (open) { el("circle", { cx: cx, cy: top + 32, r: 52, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g); }
  var body = grp(g, {});
  el("rect", { x: cx - 30, y: top + 16, width: 60, height: 40, rx: 8, fill: "#FFE27A", stroke: C.starEdge, "stroke-width": 3 }, body);
  el("rect", { x: cx - 4, y: top + 16, width: 8, height: 40, fill: C.hem }, body);
  var lid = grp(body, open ? { transform: "rotate(-34 " + (cx - 32) + " " + (top + 18) + ")" } : {});
  el("rect", { x: cx - 32, y: top, width: 64, height: 20, rx: 10, fill: C.star, stroke: C.starEdge, "stroke-width": 3 }, lid);
  el("rect", { x: cx - 4, y: top, width: 8, height: 20, fill: C.hem }, lid);
  txt(body, String(n), cx, top + 46, { size: "micro", anchor: "middle", fill: C.ink });
  if (open) [[-34, -10], [0, -22], [34, -10]].forEach(function (p) { el("circle", { cx: cx + p[0], cy: top + p[1], r: 6, fill: C.star, stroke: C.starEdge, "stroke-width": 2 }, g); });
  if (state === "over") {
    var xs = grp(g, {}); gline(xs, [cx + 12, top - 16], [cx + 36, top - 40], C.coralDark, 6); gline(xs, [cx + 36, top - 16], [cx + 12, top - 40], C.coralDark, 6);
  }
}

function sceneDefs(sd) {   /* the board svg carries its own copy of the shell fills the board uses: a url(#id) that points into the OTHER svg breaks when a board is captured alone (the primary Jump button showed no fill at all) */
  function lg(id, a, b) { var n = el("linearGradient", { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, sd); el("stop", { offset: 0, "stop-color": a }, n); el("stop", { offset: 1, "stop-color": b }, n); }
  lg("gAccent", C.accentLight, C.accent); lg("gPale", "#fff", C.accentPale);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { RUNNING = false; return { size: r.size, pos: 0, hops: [0], anim: null, found: [] }; },
  task: function (r, id) {
    if (id === "find") return r.T.length === 1 ? tr("tOne", { a: r.T[0] }) : tr("tTwo", { a: r.T[0], b: r.T[1] });
    return pickDef(r).task;
  },
  say: function (r, id) { return id === "find" ? tr("sayFind") : tr("sayPick"); },
  ready: function (r, id, w) { return id !== "find" || (w.found.length > 0 && !busy(w)); },
  judge: function (r, id, w) {
    if (id !== "find") return null;
    var c = comm(r.T), miss = c.filter(function (d) { return w.found.indexOf(d) < 0; });
    if (!miss.length) return null;
    var n = miss.indexOf(1) >= 0 ? 1 : miss.indexOf(gcdOf(r.T)) >= 0 ? gcdOf(r.T) : miss[0];
    w.size = n; clearRun(w);   /* point the missing size out on the line: it is ready to run */
    return { kind: "few", a: w.found.length, b: c.length, n: n };
  },
  reveal: function (r, id, w) {
    if (id !== "find") return;
    var c = comm(r.T); w.found = c.slice(); w.size = c[c.length - 1]; w.pos = 0; w.hops = pathOf2(r, w.size); w.pos = w.hops[w.hops.length - 1]; w.anim = null; RUNNING = false;
  },
  pick: function (r) { var p = pickDef(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return pickDef(r).ans; },
  msg: function (r, id, kind, j) {
    if (id === "find") return kind === "right" ? tr("rFind") : kind === "ans" ? tr("ansFind") : tr("mFew", { a: j ? j.a : 0, b: j ? j.b : 0, n: j ? j.n : 1 });
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) { return id === "find" ? [tr("hF1"), tr("hF2"), tr("hF3")] : [tr("hP1"), tr("hP2"), pickDef(r).h3]; },
  working: function (r) {
    var c = comm(r.T);
    if (r.T.length === 1) return [tr("wDef"), tr("wF", { a: r.T[0], l: joinL(c) }), tr("wPairs", { l: pairsOf(r.T[0]) })];
    return [tr("wF", { a: r.T[0], l: joinL(divs(r.T[0])) }), tr("wF", { a: r.T[1], l: joinL(divs(r.T[1])) }), tr("wCommon", { l: joinL(c) })];
  },
  snap: function (r, w, id) { return { treasures: r.T.slice(), jumpSize: w.size, position: w.pos, landings: w.hops.slice(), foundSizes: w.found.slice() }; },
  solve: function (r, id, w) { if (id === "find") this.reveal(r, id, w); },
  wrong: function (r, id, w) { if (id === "find") { w.found = [1]; clearRun(w); } },
  introArt: function (g, x, y, w, h) { var ay = y + h * 0.7; gline(g, [x + 40, ay], [x + w - 40, ay], C.ink, 6); jumpy(g, x + 120, ay - 2, null); chest(g, x + w - 120, ay - 90, "24", "closed"); },
  geo: function () { var w = S.w; return { size: w.size, pos: w.pos, found: w.found.slice(), hops: w.hops.slice(), T: roundOf().T }; },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pk = id === "pick", T = r.T, i, ay = Math.round(176 + (bh - 518) * 0.2), x0 = 96, k = (bw - 192) / MAXN;   /* 96 units each side: room for the frog's tail at 0 and his snout at the far end */
    var ctrlY = bh - 36 - TOUCH, an = w.anim, e = an ? now() - an.t0 : 0, playing = !!an && e < an.ms, flying = playing && e < an.c + an.a;
    var done = flying ? w.hops.slice(0, -1) : w.hops, last = done.length - 1;   /* done = the spots the frog has actually touched down on */
    JG = { x0: x0, k: k, ay: ay, ctrlY: ctrlY };
    sceneDefs(sd);
    function X(n) { return x0 + Math.min(n, MAXN) * k; }
    /* the number line: unit ticks, a taller tick every 6, and a dashed run-on past 72 */
    gline(g, [X(0), ay], [X(72), ay], C.ink, 6); gline(g, [X(72), ay], [X(MAXN), ay], C.inkSoft, 4, "2 10");
    for (i = 0; i <= 72; i++) gline(g, [X(i), ay], [X(i), ay + (i % 6 === 0 ? 17 : 10)], C.inkSoft, i % 6 === 0 ? 3 : 2);
    /* the hops: an arc per jump, coral and dashed when it flies over a treasure */
    for (i = 1; i <= last; i++) {
      var a = done[i - 1], b = done[i], xa = X(a), xb = X(b), hh = apexOf(xb - xa), over = T.some(function (t) { return a < t && t < b; });
      el("path", { d: "M" + xa.toFixed(1) + " " + ay + " Q" + ((xa + xb) / 2).toFixed(1) + " " + (ay - 2 * hh).toFixed(1) + " " + xb.toFixed(1) + " " + ay, fill: "none", stroke: over ? C.coral : C.purple, "stroke-width": over ? 6 : 4, "stroke-dasharray": over ? "3 11" : null, "stroke-linecap": "round", opacity: over ? 1 : 0.7 }, g);
    }
    /* treasures hang under the line: open when landed on, crossed out when flown over */
    T.forEach(function (t) {
      var hit = done.indexOf(t) >= 0, over = !hit && !flying && done[last] > t, cx = X(t);
      gline(g, [cx, ay + 4], [cx, ay + 62], C.starEdge, 4, "2 9");
      chest(g, cx, ay + 62, t, hit ? "open" : over ? "over" : "closed");
    });
    /* the landing spots: a dot each, and its number under the line when there is room for it */
    var spots = done, placed = [];
    spots.forEach(function (h) { if (h <= MAXN) { el("circle", { cx: X(h), cy: ay, r: 8, fill: T.indexOf(h) >= 0 ? C.good : C.purple, stroke: "#fff", "stroke-width": 2.5 }, g); } });
    function label(n, strong) {
      var x = X(n); if (n > MAXN) return;
      if (placed.some(function (p) { return Math.abs(p - x) < 54; }) || T.some(function (t) { return Math.abs(X(t) - x) < 50; })) return;
      placed.push(x); txt(g, String(n), x, ay + 52, { size: "micro", anchor: "middle", fill: strong ? C.purple : C.inkSoft, weight: strong ? BOLD : REG });
    }
    if (w.size * k >= 54) spots.forEach(function (h) { label(h, true); }); else { label(0, true); if (spots.length > 1) label(spots[spots.length - 1], true); }
    [0, 12, 24, 36, 48, 60, 72].forEach(function (n) { label(n, false); });
    /* Jumpy, drawn after the arcs so he stands on top of them */
    var P = playing ? poseAt(an, e) : { x: w.pos, lift: 0, sx: 1, sy: 1, tilt: -4, ext: 0, arm: 0 }, pu = w.puff ? (now() - w.puff.t0) / 380 : 1;
    if (pu >= 0 && pu < 1) dust(g, X(w.puff.at), ay - 2, pu);
    jumpy(g, X(P.x), ay - 2, P);
    chip(g, bw - 150, 66, tr("jumps", { n: Math.max(0, last) }), { size: "micro", minw: 190 });   /* top right: the frog's arc never passes behind it */
    /* the list of sizes that worked, and the controls */
    var lx = pk ? 56 : 860;
    txt(g, tr("worked"), lx, ctrlY + 34, { size: "micro", weight: REG, fill: C.inkSoft, maxw: bw - lx - 48 });
    if (!w.found.length) txt(g, tr("none"), lx, ctrlY + 88, { size: "micro", weight: REG, fill: C.inkSoft });
    w.found.forEach(function (s, j) { chip(g, lx + 30 + j * 66, ctrlY + 76, String(s), { size: "micro", minw: 58, h: 50, fill: C.goodPale, stroke: C.good, ink: C.goodDark }); });
    if (!pk) {
      var off = S.closed || busy(w);
      txt(g, tr("jumpSize"), 56, ctrlY - 14, { size: "micro", weight: REG, fill: C.inkSoft });
      stepper(g, "size", 56, ctrlY, 330, TOUCH, String(w.size), function () { setSize(-1); }, function () { setSize(1); }, { off: S.closed, minusOff: w.size <= 1 || busy(w), plusOff: w.size >= 36 || busy(w) });
      bbtn(g, "jump", "Jump", 402, ctrlY, 190, TOUCH, tr("jump"), function () { doJump(false); }, { kind: "primary", size: "prompt", disabled: off });
      bbtn(g, "run", "Keep going", 608, ctrlY, 230, TOUCH, tr("run"), function () { doJump(true); }, { kind: "ghost", size: "prompt", disabled: off });
    }
  },
  pillKeys: { sayFind: 0, sayPick: 0, mSize: { s: 36 }, mAt: { n: 100 }, mTreas: { n: 70 }, mHit1: { s: 24, a: 24 }, mHitBoth: { s: 14 }, mOver1: { s: 36, a: 24 }, mOne: { s: 14, r: 14, o: 36 }, mNone: { s: 35, a: 28, b: 70 },
    mDup: { s: 24 }, mFew: { a: 10, b: 10, n: 14 }, rFind: 0, ansFind: 0, rPick: 0, missPick: 0, ansPick: 0, hF1: 0, hF2: 0, hF3: 0, hP1: 0, hP2: 0, hMult3: { s: 4 }, hCommon3: 0, hHop3: { s: 15, b: 30 }, hNot3: { b: 70 }, hCount3: 0, hBig3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "jump_jackpot" });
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
