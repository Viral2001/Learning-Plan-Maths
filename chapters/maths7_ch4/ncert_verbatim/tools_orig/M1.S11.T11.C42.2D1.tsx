// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch4_viral_newtools/class7_ch4_letter_slot_loader.html ("Letter Slot Loader", M1.S11.T11.C44.2D1; the HTML's own id was class7_ch4_letter_slot_loader).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S11.T11.C44.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Letter Slot Loader board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Letter Slot Loader"></svg>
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
/* Letter Slot Loader · M1.S11.T11.C44.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 1 Large Numbers Around Us.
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
var TOOL_ID = "M1.S11.T11.C44.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Letter Slot Loader
// KEY: letter_slot_loader
// PICS: hero_slots

/* NCERT Ganita Prakash Grade 7 ch 4 "Expressions using Letter-Numbers": replacing a letter-number by a number.
   Learning object: a SLOT under every letter. Turn the dial, the number loads into the slot, the strip rewrites the expression with a times sign
   (and brackets round a negative number), the child works it in the usual order and types the value. The slip each card is built to show is computed and
   drawn against the right working: 74 for 7k, adding first in 5m + 3, 10 - 4 for 10 - a, 3 x m + 1, subtracting first in 3s - 2, 28 + 1 for 2r + 1. */
Object.assign(STR, {
  title: ["Letter Slot Loader", "अक्षर-संख्या स्लॉट लोडर", "અક્ષર-સંખ્યા સ્લોટ લોડર"],
  blurb: ["Load a number into every slot. Find the value.", "हर स्लॉट में संख्या डालो। मान निकालो।", "દરેક સ્લોટમાં સંખ્યા નાખો. કિંમત શોધો."],
  finishTitle: ["Numbers loaded. Values found.", "संख्याएँ डालीं। मान निकाले।", "સંખ્યા નાખી. કિંમતો શોધી."],
  valW: ["Value", "मान", "કિંમત"], brW: ["Brackets", "कोष्ठक", "કૌંસ"], badW: ["Mistake", "गलती", "ભૂલ"], goodW: ["Right", "सही", "સાચું"],
  tLoad: ["Turn the dial to {l} = {v}.", "डायल को {l} = {v} पर घुमाओ।", "ડાયલને {l} = {v} પર ફેરવો."],
  tLoadNeg: ["Set {l} = {v}. Switch the brackets on.", "{l} = {v} रखो। कोष्ठक चालू करो।", "{l} = {v} મૂકો. કૌંસ ચાલુ કરો."],
  tValue: ["Work the strip. Type the value of {e}.", "पट्टी हल करो। {e} का मान लिखो।", "પટ્ટી ઉકેલો. {e} ની કિંમત લખો."],
  tVary: ["Turn the dial to {a}, then to {b}.", "डायल को {a}, फिर {b} पर घुमाओ।", "ડાયલને {a}, પછી {b} પર ફેરવો."],
  sLoad: ["Turn the dial. It loads into the slot.", "डायल घुमाओ। संख्या स्लॉट में आएगी।", "ડાયલ ફેરવો. સંખ્યા સ્લોટમાં આવશે."],
  sLoadNeg: ["Negative number? Switch the brackets on.", "ऋण संख्या? कोष्ठक चालू करो।", "ઋણ સંખ્યા? કૌંસ ચાલુ કરો."],
  sValue: ["Work the strip in order. Type the value.", "पट्टी को क्रम से हल करो। मान लिखो।", "પટ્ટી ક્રમથી ઉકેલો. કિંમત લખો."],
  sVary: ["Turn the dial. Watch the value change.", "डायल घुमाओ। मान को बदलते देखो।", "ડાયલ ફેરવો. કિંમત બદલાતી જુઓ."],
  rLoad: ["{v} is loaded into every slot.", "{v} हर स्लॉट में डल गया।", "{v} દરેક સ્લોટમાં નંખાઈ ગયું."],
  rValue: ["Right! {e} = {x} when {l} = {v}.", "सही! {l} = {v} पर {e} = {x}।", "સાચું! {l} = {v} પર {e} = {x}."],
  rVary: ["The value changes with the number put in.", "डाली गई संख्या के साथ मान बदलता है।", "નાખેલી સંખ્યા સાથે કિંમત બદલાય છે."],
  mDial: ["The card says {l} = {v}. Turn the dial.", "कार्ड में {l} = {v} है। डायल घुमाओ।", "કાર્ડમાં {l} = {v} છે. ડાયલ ફેરવો."],
  mBr: ["Negative? Brackets needed. See below.", "ऋण संख्या पर कोष्ठक चाहिए। नीचे देखो।", "ઋણ સંખ્યાને કૌંસ જોઈએ. નીચે જુઓ."],
  mJoin: ["{x} joins the digits. Multiply instead.", "{x} में अंक साथ लिखे हैं। गुणा करो।", "{x} માં અંકો સાથે લખ્યા છે. ગુણાકાર કરો."],
  mOrder: ["{x} works the wrong part first. See below.", "{x} में गलत भाग पहले हल हुआ। नीचे देखो।", "{x} માં ખોટો ભાગ પહેલાં ઉકેલ્યો. નીચે જુઓ."],
  mSign: ["{x} drops the minus sign. See below.", "{x} में ऋण चिह्न छूट गया। नीचे देखो।", "{x} માં ઋણ ચિહ્ન રહી ગયું. નીચે જુઓ."],
  mOther: ["{x} is not the value. Work it again.", "{x} मान नहीं है। फिर हल करो।", "{x} કિંમત નથી. ફરી ઉકેલો."],
  aLoad: ["The dial is set to {v}.", "डायल {v} पर रखा है।", "ડાયલ {v} પર મૂક્યું છે."],
  aValue: ["The value is {x}. See the working below.", "मान {x} है। नीचे हल देखो।", "કિંમત {x} છે. નીચે ઉકેલ જુઓ."],
  hLoad1: ["Which letter is in the card? How many slots?", "कार्ड में कौन-सा अक्षर है? कितने स्लॉट?", "કાર્ડમાં કયો અક્ષર છે? કેટલા સ્લોટ?"],
  hLoad2: ["Fill each slot; bracket a negative number.", "हर स्लॉट भरो; ऋण संख्या पर कोष्ठक।", "દરેક સ્લોટ ભરો; ઋણ સંખ્યાને કૌંસ."],
  hLoad3: ["Turn the dial until it shows {v}.", "डायल को {v} तक घुमाओ।", "ડાયલને {v} સુધી ફેરવો."],
  hFirst: ["Which part do you work first?", "सबसे पहले कौन-सा भाग हल होगा?", "સૌથી પહેલાં કયો ભાગ ઉકેલાશે?"],
  hMulLetter: ["A number beside a letter means multiply.", "अक्षर के पास की संख्या का अर्थ गुणा है।", "અક્ષર પાસેની સંખ્યાનો અર્થ ગુણાકાર છે."],
  hMulWrite: ["Put × between them, then multiply.", "बीच में × रखो, फिर गुणा करो।", "વચ્ચે × મૂકો, પછી ગુણાકાર કરો."],
  hMulFirst: ["Multiply before you add or subtract.", "जोड़ने-घटाने से पहले गुणा करो।", "સરવાળા-બાદબાકી પહેલાં ગુણાકાર કરો."],
  hBrFirst: ["Work inside the brackets first.", "पहले कोष्ठक के अंदर हल करो।", "પહેલાં કૌંસની અંદર ઉકેલો."],
  hBrSlot: ["The loaded number goes in with brackets.", "डाली संख्या कोष्ठक के साथ जाती है।", "નાખેલી સંખ્યા કૌંસ સાથે જાય છે."],
  hSubNeg: ["Subtracting a negative number adds it.", "ऋण संख्या घटाना यानी जोड़ना।", "ઋણ સંખ્યા બાદ કરવી એટલે ઉમેરવી."],
  hVy1: ["Use − and + under the dial.", "डायल के नीचे − और + दबाओ।", "ડાયલ નીચે − અને + દબાવો."],
  hVy2: ["Stop at {a}, then go on to {b}.", "{a} पर रुको, फिर {b} पर जाओ।", "{a} પર અટકો, પછી {b} પર જાઓ."],
  hVy3: ["The value box shows each new value.", "मान वाला डिब्बा हर नया मान दिखाता है।", "કિંમતનું ખાનું દરેક નવી કિંમત બતાવે છે."],
  capLoad: ["The same number goes into every slot.", "हर स्लॉट में एक ही संख्या जाती है।", "દરેક સ્લોટમાં એક જ સંખ્યા જાય છે."],
  capOrder: ["Order: brackets, then ×, then + or −", "क्रम: कोष्ठक, फिर ×, फिर + या −", "ક્રમ: કૌંસ, પછી ×, પછી + કે −"]
});

/* ---------------------------------------------------------------- the six cards (the plan's tool_questions) ----
   t: mul = a k | ma = a m + b | sub = c - a | brm = a(m + b).  l = letter, v = dial number the card asks for, exp = the value the plan states.
   wr = the slips the card shows: join (digits side by side) | order (wrong part first) | sign (negative number's sign dropped). */
var RR = [
  { t: "mul", a: 7, l: "k", v: 4, exp: 28, wr: ["join"], vary: [5, 10], steps: ["load", "value", "vary"] },
  { t: "ma", a: 5, b: 3, l: "m", v: 2, exp: 13, wr: ["order"], steps: ["load", "value"] },
  { t: "sub", c: 10, l: "a", v: -4, exp: 14, wr: ["sign"], steps: ["load", "value"] },
  { t: "brm", a: 3, b: 1, l: "m", v: -6, exp: -15, wr: ["order", "sign"], steps: ["load", "value"] }
];
var LS_LO = -9, LS_HI = 12, LS_DG = null, LS_ANG = 180 / (LS_HI - LS_LO + 1);
function lsMn(n) { return n < 0 ? "−" + (-n) : String(n); }
function lsPn(n) { return n < 0 ? "(" + lsMn(n) + ")" : lsMn(n); }
function lsOp(b) { return b < 0 ? " − " + (-b) : " + " + b; }
function lsVal(r, v) { return r.t === "mul" ? r.a * v : r.t === "ma" ? r.a * v + r.b : r.t === "sub" ? r.c - v : r.a * (v + r.b); }
RR.forEach(function (r) { if (lsVal(r, r.v) !== r.exp) throw new Error("card arithmetic: " + r.l + " " + r.v); });

/* ---- tokens ---- */
function lsN(s) { return { k: "num", s: String(s) }; }
function lsOpT(s) { return { k: "op", s: s }; }
function lsPar(s) { return { k: "par", s: s }; }
var LS_VAR = { k: "var" };
function lsCardToks(r) {
  var sg = r.b < 0 ? "−" : "+";
  if (r.t === "mul") return [lsN(r.a), LS_VAR];
  if (r.t === "ma") return [lsN(r.a), LS_VAR, lsOpT(sg), lsN(Math.abs(r.b))];
  if (r.t === "sub") return [lsN(r.c), lsOpT("−"), LS_VAR];
  return [lsN(r.a), lsPar("("), LS_VAR, lsOpT(sg), lsN(Math.abs(r.b)), lsPar(")")];
}
function lsNsp(p, t) { return (p.k === "par" && p.s === "(") || (t.k === "par" && t.s === ")") || (p.k === "num" && (t.k === "var" || (t.k === "par" && t.s === "("))); }
function lsCardStr(r) {
  var ts = lsCardToks(r), s = "";
  ts.forEach(function (t, i) { s += (i && !lsNsp(ts[i - 1], t) ? " " : "") + (t.k === "var" ? r.l : t.s); });
  return s;
}
function lsSlot(r, w) { return w.v < 0 && lsBrOn(w) ? "(" + lsMn(w.v) + ")" : lsMn(w.v); }
function lsLoadToks(r, w, showEq) {   /* the strip: a times sign wherever a number meets a letter or a bracket; the slot holds the dial number */
  var out = [], ts = lsCardToks(r);
  ts.forEach(function (t, i) {
    var p = out[out.length - 1];
    if (p && p.k === "num" && (t.k === "var" || (t.k === "par" && t.s === "("))) out.push(lsOpT("×"));
    out.push(t.k === "var" ? { k: "slot", s: lsSlot(r, w), bad: w.v < 0 && !lsBrOn(w) } : t);
  });
  if (showEq) { out.push(lsOpT("=")); out.push({ k: "res", s: lsMn(lsVal(r, w.v)) }); }
  return out;
}
function lsPlace(toks, size, card, r) {
  var items = [], x = 0;
  toks.forEach(function (t, i) {
    var s = t.k === "var" ? r.l : t.s, wd = measure(s, size) + (t.k === "slot" ? 36 : 0);
    if (i) { var p = toks[i - 1]; x += card ? (lsNsp(p, t) ? 3 : 18) : ((p.k === "par" && p.s === "(") || (t.k === "par" && t.s === ")") ? 4 : 18); }
    items.push({ t: t, s: s, x: x, w: wd }); x += wd;
  });
  return { items: items, total: x };
}
function lsDrawTok(g, it, x0, cy) {
  var t = it.t, size = T.xl, x = x0 + it.x;
  if (t.k === "slot") {
    el("rect", { x: x, y: cy - 40, width: it.w, height: 80, rx: 22, fill: t.bad ? "#FBE3DD" : C.accentPale, stroke: t.bad ? C.coral : C.purple, "stroke-width": 3 }, g);
    txt(g, it.s, x + it.w / 2, cy + size * 0.35, { size: "xl", anchor: "middle", fill: t.bad ? C.coralDark : C.purple });
    return;
  }
  var fill = t.k === "var" ? C.purple : t.k === "par" ? C.inkSoft : t.k === "res" ? C.good : it.s === "×" ? C.accent : C.ink;
  txt(g, it.s, x, cy + size * 0.35, { size: "xl", fill: fill });
}

/* ---- the working: the usual order, computed ---- */
function lsLines(r, v) {
  var p, s;
  if (r.t === "mul") return [r.a + " × " + lsPn(v) + " = " + lsMn(r.a * v)];
  if (r.t === "ma") { p = r.a * v; return [r.a + " × " + lsPn(v) + " = " + lsMn(p), lsMn(p) + lsOp(r.b) + " = " + lsMn(p + r.b)]; }
  if (r.t === "sub") return [v < 0 ? r.c + " − " + lsPn(v) + " = " + r.c + " + " + (-v) + " = " + lsMn(r.c - v) : r.c + " − " + v + " = " + lsMn(r.c - v)];
  s = v + r.b; return [lsMn(v) + lsOp(r.b) + " = " + lsMn(s), r.a + " × " + lsPn(s) + " = " + lsMn(r.a * s)];
}
var LS_ARROW = "  →  ";
function lsWrongVal(r, k) {
  var v = r.v;
  if (k === "join") return parseInt(String(r.a) + String(v), 10) + (r.t === "ma" ? r.b : 0);
  if (k === "order") return r.t === "brm" ? r.a * v + r.b : r.a * (v + r.b);
  return lsVal(r, Math.abs(v));
}
function lsWrongLine(r, k) {
  var v = r.v, w = lsWrongVal(r, k), j = parseInt(String(r.a) + String(v), 10);
  if (k === "join") return r.t === "mul" ? r.a + " " + v + LS_ARROW + j : r.a + " " + v + LS_ARROW + j + LS_ARROW + j + lsOp(r.b) + " = " + lsMn(w);
  if (k === "order") return r.t === "brm" ? r.a + " × " + lsPn(v) + lsOp(r.b) + " = " + lsMn(r.a * v) + lsOp(r.b) + " = " + lsMn(w)
    : r.a + " × (" + v + lsOp(r.b) + ") = " + r.a + " × " + lsMn(v + r.b) + " = " + lsMn(w);
  return lsLines(r, Math.abs(v)).join(LS_ARROW);
}
function lsWrongKind(r, x) { for (var i = 0; i < r.wr.length; i++) if (lsWrongVal(r, r.wr[i]) === x) return r.wr[i]; return null; }
function lsSpan(r) {   /* the part worked first, as token indexes of the loaded strip (null = no highlight) */
  return r.t === "ma" ? [0, 2] : r.t === "brm" ? [2, 6] : null;
}

/* ---- entry ---- */
function lsEntryNum(e) { return /\d/.test(e) ? parseInt(e, 10) : null; }
function lsEntryShow(e) { return e.replace("-", "−"); }
function lsDigit(d) {
  var w = S.w, neg = w.entry.charAt(0) === "-", ds = neg ? w.entry.slice(1) : w.entry;
  if (ds.length >= 3) return; ds = ds === "0" ? String(d) : ds + d; w.entry = (neg ? "-" : "") + ds; sfx.tick();
}
function lsSign() { var w = S.w; w.entry = w.entry.charAt(0) === "-" ? w.entry.slice(1) : "-" + w.entry; sfx.tick(); }
function lsBack() { var w = S.w; w.entry = w.entry.slice(0, -1); if (w.entry === "-") w.entry = ""; sfx.tick(); }

/* ---- the dial ---- */
function lsBrOn(w) { return w.v < 0 && (!!w.br || !!w.loaded || S.closed); }
function lsHist(w, r) { if (!w.hist) w.hist = [r.v]; return w.hist; }
function lsSetV(v) {
  var w = S.w, r = roundOf(), id = stepId(); v = clampN(Math.round(v), LS_LO, LS_HI);
  if (v === w.v) return;
  w.v = v; w.touched = true; w.show = null; w.at = now(); sfx.tick(); tween(520);
  if (id === "vary" || S.closed) { var h = lsHist(w, r); if (h.indexOf(v) < 0) h.push(v); }
}
function lsFromXY(x, y) {
  var d = LS_DG; if (!d) return; var dx = x - d.cx, dy = y - d.cy, a = dy > 0 ? (dx < 0 ? 180 : 0) : Math.atan2(-dy, dx) / D2R;
  lsSetV(LS_LO + (180 - clampN(a, 0, 180)) / LS_ANG - 0.5);
}
function lsDial(g, x, y, wd, rad, w, live) {
  var cx = x + wd / 2, cy = y + rad + 37, A = function (v) { return 180 + (v - LS_LO) * LS_ANG; }, i, c = [cx, cy];
  LS_DG = { cx: cx, cy: cy, R: rad, live: live };
  el("path", { d: arcXY(c, rad, A(LS_LO), A(0)), fill: "none", stroke: "#F8D6CE", "stroke-width": 28 }, g);
  el("path", { d: arcXY(c, rad, A(0), 360), fill: "none", stroke: C.accentPale, "stroke-width": 28 }, g);
  for (i = LS_LO; i <= LS_HI + 1; i++) gline(g, polar(c, rad - 14, A(i)), polar(c, rad + 14, A(i)), "#fff", 3);
  [LS_LO, 0, LS_HI].forEach(function (v) { var p = polar(c, rad - 44, A(v) + LS_ANG / 2); txt(g, lsMn(v), p[0], p[1] + T.micro * 0.35, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft }); });
  var ta = A(w.v) + LS_ANG / 2, tip = polar(c, rad, ta);
  gline(g, c, polar(c, rad - 16, ta), C.purple, 10);
  el("circle", { cx: cx, cy: cy, r: 17, fill: C.accentDark }, g);
  el("circle", { cx: tip[0], cy: tip[1], r: 24, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, g);
  if (live) { var hd = grp(g, { "data-drag": "needle" }); el("circle", { cx: tip[0], cy: tip[1], r: 46, fill: "transparent" }, hd); }
  var sy = cy + 30, LV = function (d) { return function () { if (S.screen !== "walk" || S.guide) return; R.lastAct = now(); lsSetV(w.v + d); invalidate(); }; };
  button(g, "dial-", "less", x, sy, TOUCH, TOUCH, "−", LV(-1), { kind: "ghost", size: "xl", disabled: w.v <= LS_LO, dim: false });
  txt(g, roundOf().l + " = " + lsMn(w.v), cx, sy + TOUCH / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.ink, maxw: wd - 2 * TOUCH - 12, sizes: ["prompt", "label", "micro"] });
  button(g, "dial+", "more", x + wd - TOUCH, sy, TOUCH, TOUCH, "+", LV(1), { kind: "ghost", size: "xl", disabled: w.v >= LS_HI, dim: false });
}
function lsKeypad(g, x, y) {
  var K = [["1", "2", "3", "back"], ["4", "5", "6", "sign"], ["7", "8", "9", "0"]], neg = S.w.entry.charAt(0) === "-";
  K.forEach(function (row, ri) {
    row.forEach(function (k, ci) {
      var kx = x + ci * 112, ky = y + ri * 112;
      if (k === "back") mkIconBtn(g, "k:back", "delete", kx, ky, 104, 104, function (gg, cx, cy, col) {
        el("path", { d: "M" + (cx + 20) + " " + (cy - 14) + " h-26 l-16 14 l16 14 h26 z M" + (cx - 2) + " " + (cy - 7) + " l14 14 M" + (cx + 12) + " " + (cy - 7) + " l-14 14", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, gg);
      }, null, lsBack, { kind: "ghost" });
      else if (k === "sign") bbtn(g, "k:sign", "minus", kx, ky, 104, 104, "−", lsSign, { kind: "ghost", size: "xl", selected: neg });
      else bbtn(g, "k:" + k, k, kx, ky, 104, 104, k, function () { lsDigit(k); }, { kind: "ghost", size: "xl" });
    });
  });
}
function lsValueBox(g, x, y, wd, s, on) {
  el("rect", { x: x, y: y, width: wd, height: 84, rx: 24, fill: "#fff", stroke: on ? C.good : C.accent, "stroke-width": 4 }, g);
  txt(g, tr("valW"), x + 22, y + 52, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 150, sizes: ["micro"] });
  txt(g, s || "?", x + wd - 26, y + 42 + T.xl * 0.35, { size: "xl", anchor: "end", fill: s ? (on ? C.good : C.ink) : C.hair });
}
function lsTag(g, x, y, bad) {
  el("rect", { x: x, y: y, width: 170, height: 48, rx: 24, fill: bad ? C.coral : C.good }, g);
  txt(g, tr(bad ? "badW" : "goodW"), x + 85, y + 24 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff", maxw: 150, sizes: ["micro"] });
}
function lsBracket(g, x, y, h, open, col, op) {
  el("path", { d: open ? "M" + (x + 11) + " " + y + " q-16 " + h / 2 + " 0 " + h : "M" + (x - 11) + " " + y + " q16 " + h / 2 + " 0 " + h, fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", opacity: op }, g);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { v: 0, br: false, entry: "", show: null, loaded: false, touched: false, drag: false, hist: null, at: 0 }; },
  task: function (r, id) {
    if (id === "load") return tr(r.v < 0 ? "tLoadNeg" : "tLoad", { l: r.l, v: lsMn(r.v) });
    if (id === "value") return tr("tValue", { e: lsCardStr(r) });
    return tr("tVary", { a: r.vary[0], b: r.vary[1] });
  },
  say: function (r, id) { return id === "load" ? tr(r.v < 0 ? "sLoadNeg" : "sLoad") : id === "value" ? tr("sValue") : tr("sVary"); },
  ready: function (r, id, w) {
    if (id === "load") return !!w.touched;
    if (id === "value") return lsEntryNum(w.entry) != null;
    var h = lsHist(w, r); return r.vary.every(function (v) { return h.indexOf(v) >= 0; });
  },
  judge: function (r, id, w) {
    if (id === "load") {
      if (w.v !== r.v) return { kind: "dial" };
      if (r.v < 0 && !w.br) { w.show = r.t === "sub" ? "sign" : null; return { kind: "br" }; }   /* brackets change the value only on 10 − a; 3(m + 1) is −15 either way */
      w.show = null; return null;
    }
    if (id === "vary") return null;
    var x = lsEntryNum(w.entry); if (x === lsVal(r, r.v)) return null;
    var k = lsWrongKind(r, x); w.show = k; w.entry = ""; return { kind: k || "other", x: x };
  },
  reveal: function (r, id, w) {
    if (id === "load") { w.v = r.v; w.br = r.v < 0; w.touched = true; }
    if (id === "value") w.entry = String(lsVal(r, r.v));
    if (id === "vary") w.hist = [r.v].concat(r.vary);
  },
  onStep: function (r, id, w) { w.loaded = true; w.entry = ""; if (id === "vary") w.show = null; if (id === "value" && w.show === "sign") w.show = null; },
  msg: function (r, id, kind, j) {
    var v = lsMn(r.v);
    if (id === "load") return kind === "right" ? tr("rLoad", { v: v }) : kind === "ans" ? tr("aLoad", { v: v }) : j && j.kind === "br" ? tr(r.t === "sub" ? "mBr" : "sLoadNeg") : tr("mDial", { l: r.l, v: v });
    if (id === "vary") return tr("rVary");
    var x = lsMn(lsVal(r, r.v));
    if (kind === "right") return tr("rValue", { e: lsCardStr(r), x: x, l: r.l, v: v });
    if (kind === "ans") return tr("aValue", { x: x });
    var k = j ? j.kind : "other", key = k === "join" ? "mJoin" : k === "order" ? "mOrder" : k === "sign" ? "mSign" : "mOther";
    return tr(key, { x: lsMn(j ? j.x : 0) });
  },
  hints: function (r, id) {
    if (id === "load") return [tr("hLoad1"), tr("hLoad2"), tr("hLoad3", { v: lsMn(r.v) })];
    if (id === "vary") return [tr("hVy1"), tr("hVy2", { a: r.vary[0], b: r.vary[1] }), tr("hVy3")];
    if (r.t === "mul") return [tr("hFirst"), tr("hMulLetter"), tr("hMulWrite")];
    if (r.t === "ma") return [tr("hFirst"), tr("hMulLetter"), tr("hMulFirst")];
    if (r.t === "sub") return [tr("hFirst"), tr("hBrSlot"), tr("hSubNeg")];
    return [tr("hFirst"), tr("hBrFirst"), tr("hMulFirst")];
  },
  working: function (r) { return [lsCardStr(r) + "   " + r.l + " = " + lsMn(r.v)].concat(lsLines(r, r.v)); },
  truth: function (r) { return lsMn(r.exp); },
  snap: function (r, w, id) {
    var o = { letter: r.l, letterValue: w.v, bracketsOn: lsBrOn(w), expression: lsCardStr(r), slots: [lsSlot(r, w)], typed: lsEntryShow(w.entry), cardIndex: S.i };
    if (S.closed) o.value = lsVal(r, w.v);
    return o;
  },
  solve: function (r, id, w) {
    if (id === "load") { w.v = r.v; w.br = r.v < 0; w.touched = true; }
    if (id === "value") w.entry = String(lsVal(r, r.v));
    if (id === "vary") w.hist = [r.v].concat(r.vary);
  },
  wrong: function (r, id, w) {
    if (id === "load") { w.v = r.v + 1; w.br = false; w.touched = true; }
    if (id === "value") w.entry = String(lsWrongVal(r, r.wr[0]));
  },
  introArt: function (g, x, y, w, h) { txt(g, "7k", x + w / 2, y + h / 2 + 20, { size: "hero", anchor: "middle", fill: C.purple }); },
  geo: function () { var d = LS_DG || {}, w = S.w; return { cx: d.cx, cy: d.cy, R: d.R, lo: LS_LO, hi: LS_HI, ang: LS_ANG, v: w.v, br: w.br }; },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (id === "value" || !LS_DG) return;
    if (kind === "down" && name === "needle") w.drag = true;
    else if (kind === "move" && w.drag) lsFromXY(x, y);
    else if (kind === "up" || kind === "cancel") {
      if (kind === "up" && !moved) { var d = dist([x, y], [LS_DG.cx, LS_DG.cy]); if (y < LS_DG.cy + 14 && d > LS_DG.R * 0.5 && d < LS_DG.R + 60) lsFromXY(x, y); }
      w.drag = false;
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), closed = S.closed, live = closed || id === "load" || id === "vary", i;
    var px = bw - 44 - 440, lw = px - 24 - 44, dy = Math.max(0, Math.min(36, Math.floor((bh - 518) / 3)));
    /* the expression card: a slot under every place a letter stands */
    el("rect", { x: 44, y: 44, width: lw, height: 150, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    var cp = lsPlace(lsCardToks(r), T.xl, true, r), x0 = 44 + lw / 2 - cp.total / 2, cy = 90, vit = null;
    cp.items.forEach(function (it) { lsDrawTok(g, it, x0, cy); if (it.t.k === "var") vit = it; });
    var sx = x0 + vit.x + vit.w / 2, nsw = measure(lsMn(w.v), T.prompt), sw = Math.max(128, nsw + 96), neg = w.v < 0, on = lsBrOn(w);
    gline(g, [sx, cy + 32], [sx, 122], C.purple, 4, "2 9");
    el("rect", { x: sx - sw / 2, y: 124, width: sw, height: 58, rx: 18, fill: "#fff", stroke: C.purple, "stroke-width": 3.5, "stroke-dasharray": "4 8" }, g);
    if (neg) { lsBracket(g, sx - nsw / 2 - 14, 130, 46, true, on ? C.purple : C.coral, on ? 1 : 0.6); lsBracket(g, sx + nsw / 2 + 14, 130, 46, false, on ? C.purple : C.coral, on ? 1 : 0.6); }
    var nt = txt(g, lsMn(w.v), sx, 153 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.purple }), an = anim(w.at, 480);
    if (an) { nt.setAttribute("class", "np-drop"); nt.setAttribute("style", an); }
    if (neg && id === "load" && !closed) bbtn(g, "br", "brackets", 44 + lw - 16 - 250, 67, 250, TOUCH, "( )  " + tr("brW"), function () { w.br = !w.br; sfx.tick(); }, { kind: "ghost", size: "prompt", selected: !!w.br });
    /* the working strip */
    var sy = 208 + dy, scy = sy + 45, eq = closed || id === "vary", lt = lsLoadToks(r, w, eq), sp = lsPlace(lt, T.xl, false, r), sx0 = 44 + lw / 2 - sp.total / 2;
    el("rect", { x: 44, y: sy, width: lw, height: 90, rx: 24, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
    var span = lsSpan(r), hl = span && (closed || w.show === "order") && w.v === r.v;
    if (hl) el("rect", { x: sx0 + sp.items[span[0]].x - 10, y: scy - 44, width: sp.items[span[1]].x + sp.items[span[1]].w - sp.items[span[0]].x + 20, height: 88, rx: 22, fill: "#EDEBFF", stroke: C.purple, "stroke-width": 3, "stroke-dasharray": "3 8" }, g);
    sp.items.forEach(function (it) { lsDrawTok(g, it, sx0, scy); });
    /* the lower panel: the slip beside the right working, or the worked order, or the reminder */
    var y1 = 312 + 2 * dy, rowH = 58, shown = w.show && w.v === r.v && (id === "value" || id === "load" || closed);
    if (shown) {
      lsTag(g, 44, y1, true); txt(g, lsWrongLine(r, w.show), 44 + 190, y1 + 24 + T.label * 0.35, { size: "label", fill: C.coralDark, maxw: lw - 200, sizes: ["label", "micro"] });
      lsTag(g, 44, y1 + 66, false); txt(g, lsLines(r, r.v).join(LS_ARROW), 44 + 190, y1 + 66 + 24 + T.label * 0.35, { size: "label", fill: C.goodDark, maxw: lw - 200, sizes: ["label", "micro"] });
    } else if (closed || id === "vary") {
      var ls = lsLines(r, w.v);
      ls.forEach(function (ln, k) {
        var by = y1 + k * rowH;
        el("circle", { cx: 44 + 24, cy: by + 24, r: 24, fill: C.purple }, g); txt(g, String(k + 1), 44 + 24, by + 24 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff" });
        txt(g, ln, 44 + 64, by + 24 + T.label * 0.35, { size: "label", fill: C.ink, maxw: lw - 80, sizes: ["label", "micro"] });
      });
      var h = lsHist(w, r).slice(-3), hy = y1 + ls.length * rowH + 8, hx = 44;
      h.forEach(function (hv) {
        var s = r.l + " = " + lsMn(hv) + LS_ARROW + lsMn(lsVal(r, hv)), cwd = chip(g, hx + measure(s, T.micro) / 2 + 17, hy + 24, s, { size: "micro", fill: hv === w.v ? C.accentPale : "#fff", stroke: hv === w.v ? C.accent : C.hair });
        hx += cwd + 14;
      });
    } else if (id === "load") {
      txt(g, tr("capLoad"), 44, y1 + 30 + T.label * 0.35, { size: "label", weight: REG, fill: C.inkSoft, maxw: lw, sizes: ["label", "micro"] });
    } else {
      txt(g, tr("capOrder"), 44, y1 + 30 + T.label * 0.35, { size: "label", weight: REG, fill: C.inkSoft, maxw: lw, sizes: ["label", "micro"] });
    }
    /* the right column: value box, then the dial or the keypad */
    var shownVal = id === "value" && !closed ? (w.entry ? lsEntryShow(w.entry) : "") : (live && (closed || id === "vary") ? lsMn(lsVal(r, w.v)) : (closed ? lsMn(lsVal(r, w.v)) : ""));
    lsValueBox(g, px, 44, 440, shownVal, closed || id === "vary");
    if (id === "value" && !closed) { LS_DG = null; lsKeypad(g, px, 140); }
    else lsDial(g, px, 140, 440, clampN(bh - 341, 110, 175), w, !closed);
  },
  pillKeys: { sLoad: 0, sLoadNeg: 0, sValue: 0, sVary: 0, rLoad: { v: "−6" }, rValue: { e: "3(m + 1)", x: "−15", l: "m", v: "−6" }, rVary: 0, mDial: { l: "m", v: "−6" }, mBr: 0, mJoin: { x: "74" }, mOrder: { x: "−17" }, mSign: { x: "21" }, mOther: { x: "−17" },
    aLoad: { v: "−6" }, aValue: { x: "−15" }, hLoad1: 0, hLoad2: 0, hLoad3: { v: "−6" }, hFirst: 0, hMulLetter: 0, hMulWrite: 0, hMulFirst: 0, hBrFirst: 0, hBrSlot: 0, hSubNeg: 0, hVy1: 0, hVy2: { a: 5, b: 10 }, hVy3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "letter_slot_loader" });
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
