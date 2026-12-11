// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch2_viral_newtools/class7_ch2_bracket_signs.html ("Bracket Signs", M3.S17.T17.C65.2D1; the HTML's own id was class7_ch2_bracket_signs).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S17.T17.C65.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Bracket Signs board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Bracket Signs"></svg>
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
/* Bracket Signs · M3.S17.T17.C65.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 2 Arithmetic Expressions.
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
var TOOL_ID = "M3.S17.T17.C65.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Bracket Signs
// KEY: bracket_signs
// PICS: hero_bracket

/* NCERT Ganita Prakash Grade 7 ch 2 "Arithmetic Expressions", removing brackets. Learning object: the SIGN BEFORE A BRACKET decides what happens to the signs inside.
   One strip holds  a  +/-  ( token token ).  Each round token shows its sign and turns over when tapped. The child sets the signs she EXPECTS, THEN presses Drop bracket:
   the brackets slide away, and a Before / After value strip says whether the opened form still has the same value. Rounds 5-6 are Fix it: a bracket already opened
   wrongly sits on the strip, the child works out both values and flips the failed tokens. Every value is computed from the tokens. */
Object.assign(STR, {
  title: ["Bracket Signs", "कोष्ठक के चिह्न", "કૌંસના ચિહ્ન"],
  blurb: ["Drop the bracket. Watch the signs. Check the value.", "कोष्ठक हटाओ। चिह्न देखो। मान जाँचो।", "કૌંસ હટાવો. ચિહ્ન જુઓ. કિંમત તપાસો."],
  finishTitle: ["Brackets opened with the right signs", "सही चिह्नों से खुले कोष्ठक", "સાચા ચિહ્નથી ખુલેલા કૌંસ"],
  tOpen: ["Predict the signs. Then drop the bracket in {e}.", "चिह्न सोचो। फिर {e} का कोष्ठक हटाओ।", "ચિહ્નનું અનુમાન કરો. પછી {e} નો કૌંસ હટાવો."],
  tFix: ["{e} was opened as {o}. Repair the signs.", "{e} को {o} खोला गया। चिह्न ठीक करो।", "{e} ને {o} તરીકે ખોલ્યું. ચિહ્ન સુધારો."],
  tPlus: ["The bracket follows +. What happens to the signs inside?", "कोष्ठक से पहले + है। अंदर के चिह्नों का क्या होता है?", "કૌંસ પહેલાં + છે. અંદરના ચિહ્નોનું શું થાય?"],
  tWhy: ["Taking away ({b} + {c}) means taking away…", "({b} + {c}) घटाने का मतलब है घटाना…", "({b} + {c}) બાદ કરવું એટલે બાદ કરવું…"],
  tForm: ["Which is the right opening of {e}?", "{e} का सही खुला रूप कौन-सा है?", "{e} નું સાચું ખુલ્લું રૂપ કયું?"],
  tZero: ["Is the value of {e} below zero or above it?", "{e} का मान शून्य से कम है या ज़्यादा?", "{e} ની કિંમત શૂન્યથી ઓછી છે કે વધારે?"],
  oStay: ["They stay the same", "वैसे ही रहते हैं", "એમ જ રહે છે"], oAll: ["They all turn over", "सब पलट जाते हैं", "બધા ઊલટાય છે"], oFirst: ["Only the first turns", "सिर्फ़ पहला पलटता है", "ફક્ત પહેલો ઊલટાય છે"],
  oBoth: ["−{b} and −{c}", "−{b} और −{c}", "−{b} અને −{c}"], oMix: ["−{b} and +{c}", "−{b} और +{c}", "−{b} અને +{c}"], oOnly: ["Only −{c}", "सिर्फ़ −{c}", "ફક્ત −{c}"],
  oBelow: ["Below zero", "शून्य से कम", "શૂન્યથી ઓછું"], oAbove: ["Above zero", "शून्य से ज़्यादा", "શૂન્યથી વધારે"], oZero: ["Exactly zero", "ठीक शून्य", "બરાબર શૂન્ય"],
  dropB: ["Drop bracket", "कोष्ठक हटाओ", "કૌંસ હટાવો"], fixIt: ["Fix it", "सुधारो", "સુધારો"],
  vBefore: ["Before", "पहले", "પહેલાં"], vAfter: ["After", "बाद में", "પછી"], capBefore: ["Before: {e}", "पहले: {e}", "પહેલાં: {e}"],
  sOpen: ["Set each sign first. Then Drop bracket.", "पहले हर चिह्न चुनो। फिर कोष्ठक हटाओ।", "પહેલાં દરેક ચિહ્ન ગોઠવો. પછી કૌંસ હટાવો."],
  sFix: ["Values differ. Flip the wrong signs.", "मान अलग हैं। गलत चिह्न पलटो।", "કિંમત અલગ છે. ખોટા ચિહ્ન ઊલટાવો."],
  sPick: ["Look at the opened strip. Pick an answer.", "खुली पट्टी देखो। उत्तर चुनो।", "ખુલ્લી પટ્ટી જુઓ. જવાબ પસંદ કરો."],
  dOk: ["Opened! Both values are {v}.", "खुल गया! दोनों मान {v} हैं।", "ખુલ્યો! બંને કિંમત {v} છે."],
  dBadP: ["After a plus, signs stay. Values differ.", "+ के बाद चिह्न वही रहते हैं। मान अलग हैं।", "+ પછી ચિહ્ન એમ જ રહે. કિંમત અલગ છે."],
  dBadM: ["After a minus, signs flip. Values differ.", "− के बाद चिह्न पलटते हैं। मान अलग हैं।", "− પછી ચિહ્ન ઊલટાય. કિંમત અલગ છે."],
  rOpen: ["Right! Both values are {v}.", "सही! दोनों मान {v} हैं।", "સાચું! બંને કિંમત {v} છે."],
  rFix: ["Repaired! Both values are {v}.", "ठीक हो गया! दोनों मान {v} हैं।", "સુધર્યું! બંને કિંમત {v} છે."],
  mOpenP: ["After a plus, signs stay. Undo, retry.", "+ के बाद चिह्न वही रहते हैं। वापस करो।", "+ પછી ચિહ્ન એમ જ રહે. પાછું કરો."],
  mOpenM: ["After a minus, all flip. Undo, retry.", "− के बाद सब पलटते हैं। वापस करो।", "− પછી બધા ઊલટાય. પાછું કરો."],
  mFix: ["After is {a}, Before is {b}. Flip a sign.", "बाद में {a}, पहले {b}। चिह्न पलटो।", "પછી {a}, પહેલાં {b}. ચિહ્ન ઊલટાવો."],
  aOpen: ["It opens as {e}.", "यह {e} बनता है।", "આ {e} બને છે."], aFix: ["It should be {e}.", "यह {e} होना चाहिए।", "આ {e} હોવું જોઈએ."],
  rPick: ["Right! That is the rule.", "सही! यही नियम है।", "સાચું! આ જ નિયમ છે."], mPick: ["Not quite. Look at the strip again.", "ठीक नहीं। पट्टी फिर देखो।", "બરાબર નથી. પટ્ટી ફરી જુઓ."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  mLocked: ["Tap Undo to change the signs.", "चिह्न बदलने के लिए वापस दबाओ।", "ચિહ્ન બદલવા પાછું દબાવો."],
  mUndo: ["Bracket is back. Set the signs again.", "कोष्ठक लौट आया। चिह्न फिर चुनो।", "કૌંસ પાછો આવ્યો. ચિહ્ન ફરી ગોઠવો."],
  hO1: ["Which sign comes right before the bracket?", "कोष्ठक से ठीक पहले कौन-सा चिह्न है?", "કૌંસ પહેલાં તરત કયું ચિહ્ન છે?"],
  hO2: ["After +, signs stay. After −, all flip.", "+ के बाद चिह्न वही। − के बाद सब पलटते हैं।", "+ પછી ચિહ્ન એમ જ. − પછી બધા ઊલટાય."],
  hO3: ["Work out both forms. Do the values agree?", "दोनों रूपों का मान निकालो। क्या बराबर हैं?", "બંને રૂપની કિંમત કાઢો. શું સરખી છે?"],
  hQ1: ["Which sign was before the bracket?", "कोष्ठक से पहले कौन-सा चिह्न था?", "કૌંસ પહેલાં કયું ચિહ્ન હતું?"],
  hQ2: ["Did any token turn over in the strip?", "क्या पट्टी में कोई गोटी पलटी?", "પટ્ટીમાં કોઈ ટોકન ઊલટાયો?"],
  hQ3: ["After a plus, the signs stay the same.", "+ के बाद चिह्न वैसे ही रहते हैं।", "+ પછી ચિહ્ન એમ જ રહે છે."],
  hW1: ["Think: take away {b}, then take away {c}.", "सोचो: {b} घटाओ, फिर {c} घटाओ।", "વિચારો: {b} બાદ કરો, પછી {c} બાદ કરો."],
  hW2: ["Taking away a group takes away each part.", "समूह घटाने पर हर भाग घटता है।", "સમૂહ બાદ કરતાં દરેક ભાગ બાદ થાય."],
  hW3: ["So each sign turns over.", "इसलिए हर चिह्न पलट जाता है।", "એટલે દરેક ચિહ્ન ઊલટાય છે."],
  hF2: ["Each sign inside turns over after a minus.", "− के बाद अंदर का हर चिह्न पलटता है।", "− પછી અંદરનું દરેક ચિહ્ન ઊલટાય છે."],
  hF3: ["Check: does it give {v}, like the bracket?", "जाँचो: क्या कोष्ठक की तरह {v} आता है?", "તપાસો: શું કૌંસ જેમ {v} આવે છે?"],
  hZ1: ["Work out the bracket form first.", "पहले कोष्ठक वाला रूप हल करो।", "પહેલાં કૌંસવાળું રૂપ ઉકેલો."],
  hZ2: ["Take {i} away from {a}.", "{a} में से {i} घटाओ।", "{a} માંથી {i} બાદ કરો."],
  hZ3: ["Is the result below or above 0?", "नतीजा 0 से कम है या ज़्यादा?", "પરિણામ 0 થી ઓછું છે કે વધારે?"],
  wkP: ["After a plus, nothing changes.", "+ के बाद कुछ नहीं बदलता।", "+ પછી કંઈ બદલાતું નથી."],
  wkM: ["After a minus, every sign inside turns over.", "− के बाद अंदर का हर चिह्न पलट जाता है।", "− પછી અંદરનું દરેક ચિહ્ન ઊલટાય છે."],
  wkG: ["Taking away a whole group takes away each part.", "पूरा समूह घटाने पर उसका हर भाग घटता है।", "આખો સમૂહ બાદ કરતાં તેનો દરેક ભાગ બાદ થાય છે."],
  wkS: ["Both forms have the same value: {v}.", "दोनों रूपों का मान एक है: {v}।", "બંને રૂપની કિંમત સરખી છે: {v}."]
});

/* a = the leading number, P = the sign before the bracket, tok = the signed numbers inside it, start = the (wrong) opening a Fix it card begins with */
var RR = [
  { a: 28, P: 1, tok: [35, -10], steps: ["open", "pick"], pk: "plus" },
  { a: 200, P: -1, tok: [40, 3], steps: ["open", "pick"], pk: "why" },
  { a: 500, P: -1, tok: [250, -100], steps: ["open", "pick"], pk: "form" },
  { a: 14, P: -1, tok: [12, 10], steps: ["open", "pick"], pk: "zero" },
  { a: 500, P: -1, tok: [250, -100], fix: true, start: [-1, -1], steps: ["fix"] },
  { a: 27, P: -1, tok: [8, -3], fix: true, start: [-1, -1], steps: ["fix"] }
];
var MINUS = "−", LYT = { tok: [], btn: {} };
function sg(n) { return n < 0 ? -1 : 1; }
function ab(n) { return Math.abs(n); }
function sv(n) { return n < 0 ? MINUS + (-n) : String(n); }
function sy(s) { return s < 0 ? MINUS : "+"; }
function expS(r) { return r.tok.map(function (t) { return r.P * sg(t); }); }                            /* the signs the opened form needs */
function beforeV(r) { return r.a + r.P * (r.tok[0] + r.tok[1]); }                                       /* the bracket worked out first */
function afterV(r, w) { return r.a + w.s[0] * ab(r.tok[0]) + w.s[1] * ab(r.tok[1]); }                   /* the opened form, with the signs on the tokens now */
function openStr(r, s) { return r.a + " " + sy(s[0]) + " " + ab(r.tok[0]) + " " + sy(s[1]) + " " + ab(r.tok[1]); }
function exprS(r) { return r.a + " " + sy(r.P) + " (" + (r.tok[0] < 0 ? MINUS : "") + ab(r.tok[0]) + " " + sy(r.tok[1]) + " " + ab(r.tok[1]) + ")"; }
function badAt(r, w, i) { return w.s[i] !== expS(r)[i]; }
function okAll(r, w) { return !badAt(r, w, 0) && !badAt(r, w, 1); }
function lerpN(a, b, t) { return a + (b - a) * t; }

function tapTok(i) {
  var r = roundOf(), w = S.w;
  if (!r.fix && w.drop) { softMiss(tr("mLocked")); return; }
  w.s[i] = -w.s[i]; w.fl[i] = now(); w.flips++; sfx.tick(); tween(500);
  if (S.pill.kind !== "info") say(stageSay(), "info");
}
function dropBracket() {
  var r = roundOf(), w = S.w; if (w.drop || S.closed) return;
  w.drop = true; w.t0 = now(); tween(580); sfx.fold();
  if (okAll(r, w)) { sfx.ok(); say(tr("dOk", { v: sv(beforeV(r)) }), "good"); }
  else { w.show = true; S.missed = true; say(tr(r.P > 0 ? "dBadP" : "dBadM"), "miss"); sfx.miss(); }
}
function undoFn() {
  var r = roundOf(), w = S.w; if (S.closed) return;
  if (r.fix) { w.s = r.start.slice(); w.flips = 0; w.show = false; w.fl = [0, 0]; sfx.tick(); say(stageSay(), "info"); return; }
  if (!w.drop) return;
  w.drop = false; w.t0 = now(); w.show = false; tween(580); sfx.tick(); say(tr("mUndo"), "info");
}
function dropE(w) { var p = clampN((now() - (w.t0 || 0)) / 520, 0, 1), e = ease(p); return w.drop ? e : 1 - e; }   /* 0 = bracket form, 1 = opened form */

function tokG(parent, i, cx, cy, tk, sgn, num, size, o) {   /* a round token: the sign is DRAWN in it, so + and − differ without colour */
  var g = grp(parent, { class: o.tap ? "btn" : null }), plus = sgn > 0, col = plus ? C.good : C.coral, pale = plus ? C.goodPale : "#FDECE8", ink = plus ? C.goodDark : C.coralDark;
  var inner = grp(g, { transform: "translate(" + cx.toFixed(1) + "," + cy.toFixed(1) + ") scale(" + Math.max(0.06, o.sx).toFixed(3) + ",1)" });
  el("circle", { class: "face", cx: 0, cy: 0, r: tk / 2, fill: pale, stroke: col, "stroke-width": 7 }, inner);
  txt(inner, sy(sgn) + num, 0, T[size] * 0.35, { size: size, anchor: "middle", fill: ink });
  if (o.bad) el("circle", { cx: cx, cy: cy, r: tk / 2 + 10, fill: "none", stroke: C.coralDark, "stroke-width": 7, "stroke-dasharray": "12 9", "stroke-linecap": "round", "pointer-events": "none" }, g);
  if (o.tap) {
    var bx = cx + tk * 0.36, by = cy - tk * 0.36;
    el("circle", { cx: bx, cy: by, r: 25, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g); turnIcon(g, bx, by, C.accent, true, 0.9);
    el("rect", { x: cx - tk / 2, y: cy - tk / 2, width: tk, height: tk, fill: "transparent" }, g);
    mkTap(g, "tok" + i, "sign of " + num, A(function () { tapTok(i); }), false);
  }
  return g;
}
function parenG(parent, x, cy, h, left, op) {
  var s = left ? 1 : -1, d = "M" + (x + s * 9) + " " + (cy - h / 2) + " Q" + (x - s * 11) + " " + cy + " " + (x + s * 9) + " " + (cy + h / 2);
  el("path", { d: d, fill: "none", stroke: C.ink, "stroke-width": 9, "stroke-linecap": "round", opacity: op, "pointer-events": "none" }, parent);
}
function valBox(g, x, y, w, label, val, st, popStyle) {
  var stroke = st === "good" ? C.good : st === "bad" ? C.coral : st === "plain" ? C.accent : C.hair;
  var bg = grp(g, popStyle ? { class: "np-pop", style: popStyle } : {});
  el("rect", { x: x, y: y, width: w, height: 104, rx: 26, fill: st === "good" ? C.goodPale : "#fff", stroke: stroke, "stroke-width": 5 }, bg);
  var lw = measure(label, T.micro) + 30;
  txt(bg, label, x + 22, y + 52 + T.micro * 0.35, { size: "micro", fill: C.inkSoft });
  txt(bg, val, x + w - 22, y + 52 + T.xl * 0.35, { size: "xl", anchor: "end", fill: val === "?" ? C.hair : st === "bad" ? C.coralDark : st === "good" ? C.goodDark : C.ink, maxw: w - 44 - lw, sizes: ["xl", "prompt", "label"] });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { s: r.fix ? r.start.slice() : r.tok.map(sg), drop: !!r.fix, t0: 0, fl: [0, 0], show: false, flips: 0 }; },
  task: function (r, id) {
    var b = ab(r.tok[0]), c = ab(r.tok[1]);
    if (id === "open") return tr("tOpen", { e: exprS(r) });
    if (id === "fix") return tr("tFix", { e: exprS(r), o: openStr(r, r.start) });
    return r.pk === "plus" ? tr("tPlus") : r.pk === "why" ? tr("tWhy", { b: b, c: c }) : r.pk === "form" ? tr("tForm", { e: exprS(r) }) : tr("tZero", { e: exprS(r) });
  },
  say: function (r, id) { return id === "open" ? tr("sOpen") : id === "fix" ? tr("sFix") : tr("sPick"); },
  ready: function (r, id, w) { return id === "open" ? w.drop : w.flips > 0; },
  judge: function (r, id, w) { if (okAll(r, w)) return null; w.show = true; return { k: r.P > 0 ? "p" : "m" }; },
  reveal: function (r, id, w) { w.s = expS(r); w.drop = true; w.t0 = 0; w.show = false; w.flips = Math.max(1, w.flips); },
  pick: function (r) {
    var b = ab(r.tok[0]), c = ab(r.tok[1]), e = expS(r), v = beforeV(r);
    if (r.pk === "plus") return { opts: [tr("oAll"), tr("oStay"), tr("oFirst")], ans: tr("oStay") };
    if (r.pk === "why") return { opts: [tr("oMix", { b: b, c: c }), tr("oOnly", { c: c }), tr("oBoth", { b: b, c: c })], ans: tr("oBoth", { b: b, c: c }) };
    if (r.pk === "form") return { opts: [openStr(r, e), openStr(r, [e[0], -e[1]]), openStr(r, r.tok.map(sg))], ans: openStr(r, e) };
    return { opts: [tr("oAbove"), tr("oBelow"), tr("oZero")], ans: tr(v < 0 ? "oBelow" : v > 0 ? "oAbove" : "oZero") };
  },
  truth: function (r) { return r.pk ? this.pick(r).ans : openStr(r, expS(r)); },
  msg: function (r, id, kind, j) {
    if (id === "pick") return kind === "right" ? tr("rPick") : kind === "ans" ? tr("aPick") : tr("mPick");
    if (kind === "right") return tr(r.fix ? "rFix" : "rOpen", { v: sv(beforeV(r)) });
    if (kind === "ans") return tr(r.fix ? "aFix" : "aOpen", { e: openStr(r, expS(r)) });
    return r.fix ? tr("mFix", { a: sv(afterV(r, S.w)), b: sv(beforeV(r)) }) : tr(r.P > 0 ? "mOpenP" : "mOpenM");
  },
  hints: function (r, id) {
    var b = ab(r.tok[0]), c = ab(r.tok[1]);
    if (id !== "pick") return [tr("hO1"), tr("hO2"), tr("hO3")];
    if (r.pk === "plus") return [tr("hQ1"), tr("hQ2"), tr("hQ3")];
    if (r.pk === "why") return [tr("hW1", { b: b, c: c }), tr("hW2"), tr("hW3")];
    if (r.pk === "form") return [tr("hO1"), tr("hF2"), tr("hF3", { v: sv(beforeV(r)) })];
    return [tr("hZ1"), tr("hZ2", { i: r.tok[0] + r.tok[1], a: r.a }), tr("hZ3")];
  },
  working: function (r) {
    var v = beforeV(r), L = [exprS(r) + " = " + openStr(r, expS(r)) + " = " + sv(v), tr(r.P > 0 ? "wkP" : "wkM")];
    if (r.P < 0) L.push(tr("wkG")); L.push(tr("wkS", { v: sv(v) })); return L;
  },
  snap: function (r, w) {
    return { mode: r.fix ? "fix" : "open", expression: exprS(r), precedingSign: sy(r.P), tokens: w.s.map(function (s, i) { return s * ab(r.tok[i]); }), bracketDropped: !!w.drop,
      valueBefore: w.drop ? beforeV(r) : null, valueAfter: w.drop ? afterV(r, w) : null, valuesMatch: w.drop ? beforeV(r) === afterV(r, w) : null };
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) { w.s = r.fix ? r.start.slice() : expS(r).map(function (x) { return -x; }); w.drop = true; w.t0 = 0; w.flips = Math.max(1, w.flips); },
  introArt: function (g, x, y, w, h) { tokG(g, 0, x + w / 2 - 80, y + h / 2, 120, 1, 35, "xl", { sx: 1 }); tokG(g, 1, x + w / 2 + 80, y + h / 2, 120, -1, 10, "xl", { sx: 1 }); },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), pad = 44, i;
    var rowC = bh - 146, avail = rowC - 70 - 40, tk = clampN(avail - 36, 112, 160), stripH = tk + 36;
    var stripTop = 40 + Math.max(0, (avail - stripH) / 2), cy = stripTop + stripH / 2, cap = stripTop + stripH + 44;
    var lw = Math.max(130, measure(String(r.a), T.display) + 56), gp = 30, pw = 92, pr = 36;
    var wB = lw + gp + pw + gp + pr + gp + tk + gp + tk + gp + pr, wA = lw + gp + tk + gp + tk, xb = bw / 2 - wB / 2, xa = bw / 2 - wA / 2, e = dropE(w);
    var Bt0 = xb + lw + gp + pw + gp + pr + gp + tk / 2, At0 = xa + lw + gp + tk / 2, t0x = lerpN(Bt0, At0, e), t1x = t0x + tk + gp, ldx = lerpN(xb + lw / 2, xa + lw / 2, e);
    var fade = Math.max(0, 1 - e * 2.2), size = fitSize(sy(w.s[0]) + Math.max(ab(r.tok[0]), ab(r.tok[1])), tk - 30, ["xl", "prompt", "label"]), sz = [], dropped = w.drop && e > 0.5;
    /* the strip */
    el("rect", { x: pad, y: stripTop, width: bw - 2 * pad, height: stripH, rx: 28, fill: "#fff", stroke: C.hair, "stroke-width": 4 }, g);
    el("rect", { x: ldx - lw / 2, y: cy - tk / 2, width: lw, height: tk, rx: 28, fill: C.accentPale, stroke: C.accent, "stroke-width": 5 }, g);
    txt(g, String(r.a), ldx, cy + T.display * 0.35, { size: "display", anchor: "middle", fill: C.accentDark });
    if (fade > 0) {
      var px = ldx + lw / 2 + gp + pw / 2;
      el("rect", { x: px - pw / 2, y: cy - 46, width: pw, height: 92, rx: 24, fill: C.warmPale, stroke: C.warm, "stroke-width": 5, opacity: fade, "pointer-events": "none" }, g);
      if (fade > 0.5) txt(g, sy(r.P), px, cy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.warmDark });
      parenG(g, t0x - tk / 2 - gp - pr / 2, cy, tk + 8, true, fade); parenG(g, t1x + tk / 2 + gp + pr / 2, cy, tk + 8, false, fade);
    }
    var tap = !pick && !S.closed, showBad = !pick && w.show && w.drop && e > 0.95;
    [t0x, t1x].forEach(function (x, k) {
      var p = clampN((now() - (w.fl[k] || 0)) / 460, 0, 1), face = p < 0.5 ? -w.s[k] : w.s[k], sx = p >= 1 ? 1 : Math.abs(Math.cos(Math.PI * p));
      sz[k] = tokG(g, k, x, cy, tk, p >= 1 ? w.s[k] : face, ab(r.tok[k]), size, { sx: sx, tap: tap, bad: showBad && badAt(r, w, k) });
      LYT.tok[k] = [x, cy, tk];
    });
    /* what the bracket form was, and the value strip */
    if (dropped) txt(g, tr("capBefore", { e: exprS(r) }), pad + 14, cap, { size: "micro", weight: REG, fill: C.inkSoft, maxw: bw - 2 * pad - 28, sizes: ["micro"] });
    var shown = w.drop && e > 0.3, bv = beforeV(r), av = afterV(r, w), same = bv === av, pop = w.t0 && now() - w.t0 < 900 ? anim(w.t0, 700) : null;
    valBox(g, pad, rowC, 300, tr("vBefore"), shown ? sv(bv) : "?", shown ? "plain" : "none", shown ? pop : null);
    valBox(g, pad + 360, rowC, 300, tr("vAfter"), shown ? sv(av) : "?", shown ? (same ? "good" : "bad") : "none", shown ? pop : null);
    if (shown) txt(g, same ? "=" : "≠", pad + 330, rowC + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: same ? C.good : C.coral });
    if (!pick) {
      var xB = bw - pad - 678;
      bbtn(g, "drop", "Drop bracket", xB, rowC, 330, 104, tr("dropB"), dropBracket, { kind: "primary", size: "prompt", disabled: !!r.fix || w.drop || S.closed });
      el("rect", { x: xB + 344, y: rowC, width: 170, height: 104, rx: 26, fill: r.fix ? C.warmPale : "#fff", stroke: r.fix ? C.warm : C.hair, "stroke-width": r.fix ? 5 : 3, opacity: r.fix ? 1 : 0.55 }, g);
      txt(g, tr("fixIt"), xB + 344 + 85, rowC + 52 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: r.fix ? C.warmDark : C.inkSoft, maxw: 146, sizes: ["prompt", "label", "micro"] });
      bbtn(g, "undo", "Undo", xB + 528, rowC, 150, 104, tr("undo"), undoFn, { kind: "ghost", size: "prompt", disabled: S.closed || (r.fix ? w.flips === 0 : !w.drop) });
    }
  },
  geo: function () { var w = S.w; return { tok: LYT.tok, s: w.s, drop: w.drop, show: w.show }; },
  pillKeys: { sOpen: 0, sFix: 0, sPick: 0, dOk: { v: MINUS + "250" }, dBadP: 0, dBadM: 0, rOpen: { v: MINUS + "250" }, rFix: { v: MINUS + "250" }, mOpenP: 0, mOpenM: 0, mFix: { a: MINUS + "250", b: MINUS + "250" },
    aOpen: { e: "500 − 250 + 100" }, aFix: { e: "500 − 250 + 100" }, rPick: 0, mPick: 0, aPick: 0, mLocked: 0, mUndo: 0, hO1: 0, hO2: 0, hO3: 0, hQ1: 0, hQ2: 0, hQ3: 0, hW1: { b: 250, c: 100 }, hW2: 0, hW3: 0, hF2: 0, hF3: { v: MINUS + "250" },
    hZ1: 0, hZ2: { i: 250, a: 500 }, hZ3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "bracket_signs" });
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
