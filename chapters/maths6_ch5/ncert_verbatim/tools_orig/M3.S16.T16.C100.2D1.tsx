// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch5_viral_newtools/class6_ch5_factor_tree_builder.html ("Factor Tree Builder", M3.S16.T16.C100.2D1; the HTML's own id was class6_ch5_factor_tree_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S16.T16.C100.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Factor Tree Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Factor Tree Builder"></svg>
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
/* Factor Tree Builder · M3.S16.T16.C100.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 5 Prime Time.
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
var TOOL_ID = "M3.S16.T16.C100.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Factor Tree Builder
// KEY: factor_tree_builder
// PICS: hero_tree

/* NCERT Ganita Prakash Grade 6 ch 5 "Prime Time", prime factorisation (slot M3.S16.T16.C100.2D1).
   Learning object: a FACTOR TREE you grow yourself. Tap an open number, press Split, type two numbers that multiply to it on the on-board keypad;
   a prime leaf turns green and drops into the "Primes found" bar (sorted), a composite leaf stays open. Every tree of a number ends in the same primes.
   Six cards: 72 (free tree) | 72 again, a different first split, set beside Tree A | 64 | 105 | 198 (build it from prime tiles, then split it back) |
   1955 (start from the number, divide by primes from the tray: 5, 17, 23). Every number on the board is computed. */
Object.assign(STR, {
  title: ["Factor Tree Builder", "गुणनखंड वृक्ष बनाओ", "અવયવ વૃક્ષ બનાવો"],
  blurb: ["Split a number again and again until only primes are left.", "संख्या को तब तक तोड़ो जब तक केवल अभाज्य न बचें।", "સંખ્યાને ત્યાં સુધી તોડો જ્યાં સુધી ફક્ત અવિભાજ્ય બાકી રહે."],
  finishTitle: ["Factor trees grown down to the primes", "अभाज्य तक बने गुणनखंड वृक्ष", "અવિભાજ્ય સુધી બનેલાં અવયવ વૃક્ષો"],
  /* the task card */
  tTree: ["Split {n} until every leaf is prime.", "{n} को तोड़ो, जब तक हर पत्ता अभाज्य न हो।", "{n} ને તોડો, જ્યાં સુધી દરેક પાન અવિભાજ્ય ન બને."],
  tTree2: ["Tree B for {n}: start with a new split.", "वृक्ष B: {n} को नए तरीके से तोड़ो।", "વૃક્ષ B: {n} ને નવી રીતે તોડો."],
  tTiles: ["Make a number from one 2, two 3s and one 11.", "एक 2, दो 3 और एक 11 से संख्या बनाओ।", "એક 2, બે 3 અને એક 11 થી સંખ્યા બનાવો."],
  tChk: ["Split {n} to check the primes.", "{n} को तोड़कर अभाज्य जाँचो।", "{n} ને તોડીને અવિભાજ્ય તપાસો."],
  tDiv: ["Find 3 primes below 30 that multiply to {n}.", "30 से छोटे 3 अभाज्य ढूँढो, जिनका गुणनफल {n} हो।", "30 થી નાના 3 અવિભાજ્ય શોધો, જેમનો ગુણાકાર {n} થાય."],
  pFact: ["The prime factorisation of {n} is:", "{n} का अभाज्य गुणनखंडन है:", "{n} નું અવિભાજ્ય અવયવીકરણ છે:"],
  pSame: ["Do both trees end in the same primes?", "क्या दोनों वृक्ष एक ही अभाज्यों पर रुकते हैं?", "શું બંને વૃક્ષ એક જ અવિભાજ્ય પર પૂરાં થાય?"],
  pCount: ["How many 2s multiply to make {n}?", "कितने 2 गुणा करने पर {n} बनता है?", "કેટલા 2 નો ગુણાકાર કરતાં {n} બને?"],
  pOrder: ["Is {a} the same as {b}?", "क्या {a} और {b} एक ही हैं?", "શું {a} અને {b} સરખા છે?"],
  pTwice: ["Which prime shows up twice in {n}?", "{n} में कौन-सा अभाज्य दो बार आया?", "{n} માં કયો અવિભાજ્ય બે વાર આવ્યો?"],
  /* answer buttons */
  oSame: ["Same primes", "वही अभाज्य", "એ જ અવિભાજ્ય"], oDiff: ["Different primes", "अलग अभाज्य", "અલગ અવિભાજ્ય"], oDep: ["Depends on tree", "वृक्ष पर निर्भर", "વૃક્ષ પર આધાર"],
  oYes: ["Yes, both are {n}", "हाँ, दोनों {n}", "હા, બંને {n}"], oNo: ["No, order matters", "नहीं, क्रम मायने रखता", "ના, ક્રમ મહત્ત્વનો"], oOnly: ["Only if {p} is first", "केवल {p} पहले हो", "ફક્ત {p} પહેલાં હોય"],
  /* words on the board */
  splitW: ["Split", "तोड़ें", "તોડો"], splitN: ["Split {n}", "{n} तोड़ें", "{n} તોડો"],
  treeA: ["Tree A", "वृक्ष A", "વૃક્ષ A"], treeB: ["Tree B", "वृक्ष B", "વૃક્ષ B"],
  primesFound: ["Primes found", "मिले अभाज्य", "મળેલા અવિભાજ્ય"], primesW: ["Primes", "अभाज्य", "અવિભાજ્ય"],
  tilesW: ["Prime tiles", "अभाज्य टाइल", "અવિભાજ્ય ટાઇલ"], tryW: ["Try a prime", "अभाज्य आज़माओ", "અવિભાજ્ય અજમાવો"],
  lgPrime: ["Prime", "अभाज्य", "અવિભાજ્ય"], lgOpen: ["Not prime yet", "अभी अभाज्य नहीं", "હજી અવિભાજ્ય નથી"], lgSel: ["Chosen", "चुना हुआ", "પસંદ કરેલ"],
  prodW: ["Product", "गुणनफल", "ગુણાકાર"],
  /* the message pill (each <= 44 characters in every language) */
  sayTree: ["Tap a number, then press Split.", "संख्या दबाओ, फिर तोड़ें दबाओ।", "સંખ્યા ટેપ કરો, પછી તોડો દબાવો."],
  sayTiles: ["Tap prime tiles to multiply them.", "अभाज्य टाइल दबाकर गुणा करो।", "અવિભાજ્ય ટાઇલ ટેપ કરી ગુણાકાર કરો."],
  sayDiv: ["Tap a leaf, then try a prime.", "पत्ता दबाओ, फिर अभाज्य आज़माओ।", "પાન ટેપ કરો, પછી અવિભાજ્ય અજમાવો."],
  sayPick: ["Look at your tree. Pick an answer.", "अपना वृक्ष देखो। उत्तर चुनो।", "તમારું વૃક્ષ જુઓ. જવાબ પસંદ કરો."],
  sayEnt: ["Type two numbers that multiply to {n}.", "दो संख्याएँ लिखो, जिनका गुणनफल {n} हो।", "બે સંખ્યા લખો, જેમનો ગુણાકાર {n} થાય."],
  mPickLeaf: ["Tap an open number first.", "पहले कोई खुली संख्या दबाओ।", "પહેલાં કોઈ ખુલ્લી સંખ્યા ટેપ કરો."],
  mPrimeLeaf: ["{n} is prime. It stays as it is.", "{n} अभाज्य है। इसे नहीं तोड़ते।", "{n} અવિભાજ્ય છે. તેને તોડાતો નથી."],
  mType: ["Type both numbers first.", "पहले दोनों संख्याएँ लिखो।", "પહેલાં બંને સંખ્યા લખો."],
  mProd: ["{a} × {b} = {p}, not {n}.", "{a} × {b} = {p}, {n} नहीं।", "{a} × {b} = {p}, {n} નહીં."],
  mOne: ["1 × {n} gets nowhere. Try others.", "1 × {n} से कुछ नहीं बनता। और लो।", "1 × {n} થી કંઈ ન મળે. બીજી લો."],
  mFirst: ["Tree A started {a} × {b}. Be different.", "वृक्ष A {a} × {b} से शुरू हुआ। अलग करो।", "વૃક્ષ A {a} × {b} થી શરૂ થયું. અલગ કરો."],
  mSplit: ["{n} = {a} × {b}. Keep going!", "{n} = {a} × {b}। आगे बढ़ो!", "{n} = {a} × {b}. આગળ વધો!"],
  mSplitDone: ["{n} = {a} × {b}. All leaves are prime!", "{n} = {a} × {b}। सब पत्ते अभाज्य!", "{n} = {a} × {b}. બધાં પાન અવિભાજ્ય!"],
  mNotDiv: ["{n} ÷ {p} leaves a remainder.", "{n} ÷ {p} में शेष बचता है।", "{n} ÷ {p} માં શેષ વધે છે."],
  mDivOk: ["{p} divides {n}: {n} = {p} × {q}.", "{p} से {n} बँटता है: {n} = {p} × {q}।", "{p} થી {n} ભાગાય: {n} = {p} × {q}."],
  mTile: ["Product: {p}", "गुणनफल: {p}", "ગુણાકાર: {p}"],
  mFull: ["The strip is full. Use Undo.", "पट्टी भर गई। वापस दबाओ।", "પટ્ટી ભરાઈ ગઈ. પાછું દબાવો."],
  missOpen: ["{n} is not prime yet. Split it more.", "{n} अभी अभाज्य नहीं है। और तोड़ो।", "{n} હજી અવિભાજ્ય નથી. વધુ તોડો."],
  missTiles: ["It makes {p}. Use one 2, two 3s, one 11.", "यह {p} बना। एक 2, दो 3, एक 11 लो।", "આ {p} બન્યું. એક 2, બે 3, એક 11 લો."],
  missPick: ["Look at the trees again.", "वृक्षों को फिर देखो।", "વૃક્ષોને ફરી જુઓ."],
  rTree: ["{n} = {f}. Tree done!", "{n} = {f}। वृक्ष पूरा!", "{n} = {f}. વૃક્ષ પૂરું!"],
  rTree2: ["Same primes again: {f} = {n}.", "फिर वही अभाज्य: {f} = {n}।", "ફરી એ જ અવિભાજ્ય: {f} = {n}."],
  rTiles: ["{f} = {p}. Now split {p}.", "{f} = {p}। अब {p} को तोड़ो।", "{f} = {p}. હવે {p} ને તોડો."],
  rDiv: ["{n} = {f}. All 3 primes found!", "{n} = {f}। तीनों अभाज्य मिले!", "{n} = {f}. ત્રણેય અવિભાજ્ય મળ્યા!"],
  rpF: ["Yes! {n} = {f}.", "हाँ! {n} = {f}।", "હા! {n} = {f}."],
  rpS: ["Yes! Different trees, same primes.", "हाँ! अलग वृक्ष, वही अभाज्य।", "હા! અલગ વૃક્ષ, એ જ અવિભાજ્ય."],
  rpC: ["Yes! {c} twos multiply to make {n}.", "हाँ! {c} दो गुणा करने पर {n} बनता है।", "હા! {c} બે ગુણતાં {n} બને છે."],
  rpO: ["Yes! The order makes no difference.", "हाँ! क्रम से कोई फ़र्क नहीं पड़ता।", "હા! ક્રમથી કોઈ ફરક પડતો નથી."],
  rpT: ["Yes! {p} shows up twice in {n}.", "हाँ! {n} में {p} दो बार आया।", "હા! {n} માં {p} બે વાર આવ્યો."],
  ansTree: ["Tree finished for you. Read the primes.", "वृक्ष पूरा कर दिया। अभाज्य पढ़ो।", "વૃક્ષ પૂરું કર્યું. અવિભાજ્ય વાંચો."],
  ansTiles: ["The tiles are set: {f} = {p}.", "टाइल लग गईं: {f} = {p}।", "ટાઇલ ગોઠવી: {f} = {p}."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting -> strategic -> specific */
  hT1: ["Which two numbers multiply to this leaf?", "किन दो संख्याओं का गुणनफल यह पत्ता है?", "કઈ બે સંખ્યાનો ગુણાકાર આ પાન થાય?"],
  hT2: ["Split open leaves. Stop when all are prime.", "खुले पत्ते तोड़ो। सब अभाज्य हों तब रुको।", "ખુલ્લાં પાન તોડો. બધાં અવિભાજ્ય થતાં અટકો."],
  hT3: ["Smallest prime first: {n} = {p} × {q}.", "सबसे छोटा अभाज्य: {n} = {p} × {q}।", "સૌથી નાનો અવિભાજ્ય: {n} = {p} × {q}."],
  hD1: ["Tap a leaf. Then tap a prime tile.", "पत्ता दबाओ। फिर अभाज्य टाइल दबाओ।", "પાન ટેપ કરો. પછી અવિભાજ્ય ટાઇલ ટેપ કરો."],
  hD2: ["Does the prime divide the leaf exactly?", "क्या अभाज्य पत्ते को पूरा बाँटता है?", "શું અવિભાજ્ય પાનને પૂરેપૂરું ભાગે છે?"],
  hD3: ["Try {p} on {n}.", "{n} पर {p} आज़माओ।", "{n} પર {p} અજમાવો."],
  hL1: ["Count: one 2, two 3s and one 11.", "गिनो: एक 2, दो 3 और एक 11।", "ગણો: એક 2, બે 3 અને એક 11."],
  hL2: ["Tap a tile to add it to the product.", "टाइल दबाकर गुणनफल में जोड़ो।", "ટાઇલ ટેપ કરી ગુણાકારમાં ઉમેરો."],
  hL3: ["Tap 2, 3, 3 and 11.", "2, 3, 3 और 11 दबाओ।", "2, 3, 3 અને 11 ટેપ કરો."],
  hP1: ["Look at the primes bar.", "अभाज्य पट्टी देखो।", "અવિભાજ્ય પટ્ટી જુઓ."],
  hP2: ["Compare it with your tree.", "अपने वृक्ष से मिलाओ।", "તમારા વૃક્ષ સાથે સરખાવો."],
  w1: ["Split a number into two factors, again and again.", "संख्या को बार-बार दो गुणनखंडों में तोड़ो।", "સંખ્યાને વારંવાર બે અવયવમાં તોડો."],
  w2: ["Stop when every leaf is prime.", "जब हर पत्ता अभाज्य हो जाए तब रुको।", "દરેક પાન અવિભાજ્ય થાય ત્યારે અટકો."],
  w3: ["Every tree of a number ends in the same primes.", "एक संख्या के हर वृक्ष में वही अभाज्य आते हैं।", "એક સંખ્યાના દરેક વૃક્ષમાં એ જ અવિભાજ્ય આવે છે."],
  w4: ["The order of multiplying makes no difference.", "गुणा करने के क्रम से कोई फ़र्क नहीं पड़ता।", "ગુણાકારના ક્રમથી કોઈ ફરક પડતો નથી."]
});

var RR = [
  { n: 72, steps: ["tree", "pickF"], pick: "F" },
  { n: 72, steps: ["tree", "pickS"], pick: "S", ref: true },
  { n: 64, steps: ["tree", "pickC"], pick: "C" },
  { n: 105, steps: ["tree", "pickO"], pick: "O" },
  { n: 198, steps: ["tiles", "tree", "pickT"], pick: "T", tiles: [2, 3, 3, 11] },
  { n: 1955, steps: ["divide"], tray: [2, 3, 5, 7, 11, 13, 17, 19, 23, 29] }
];
var TILE_SET = [2, 3, 5, 7, 11, 13], FT = { pos: [], sp: 0 };

/* ---- number sense, all computed ---- */
function isPrime(n) { if (n < 2) return false; for (var i = 2; i * i <= n; i++) if (n % i === 0) return false; return true; }
function pfOf(n) { var o = [], p = 2; while (n > 1) { if (p * p > n) { o.push(n); break; } while (n % p === 0) { o.push(p); n /= p; } p++; } return o; }
function fx(a) { return a.join(" × "); }
function prodOf(a) { return a.reduce(function (x, y) { return x * y; }, 1); }
function rot(a, k) { k = k % a.length; return a.slice(k).concat(a.slice(0, k)); }
/* ---- the tree: a flat list of {n, par, k:[child, child] | null, t}; leaves have k === null ---- */
function trSplit(tree, i, a, b) { var t = tree.length; tree.push({ n: a, par: i, k: null, t: now() }, { n: b, par: i, k: null, t: now() }); tree[i].k = [t, t + 1]; }
function trLeaves(tree) { var o = []; tree.forEach(function (nd, i) { if (!nd.k) o.push(i); }); return o; }
function trOpen(tree) { return trLeaves(tree).filter(function (i) { return !isPrime(tree[i].n); }); }
function trPrimes(tree) { return trLeaves(tree).filter(function (i) { return isPrime(tree[i].n); }).map(function (i) { return tree[i].n; }).sort(function (a, b) { return a - b; }); }
function trDone(tree) { return tree.length > 1 && trOpen(tree).length === 0; }
function trDepth(tree) { var m = 0; (function go(i, d) { if (d > m) m = d; if (tree[i].k) { go(tree[i].k[0], d + 1); go(tree[i].k[1], d + 1); } })(0, 0); return m; }
function trAuto(w) { var o = trOpen(w.tree); w.sel = o.length === 1 ? o[0] : -1; }
function trFinish(w) { var o; while ((o = trOpen(w.tree)).length) { var nd = w.tree[o[0]], p = pfOf(nd.n)[0]; trSplit(w.tree, o[0], p, nd.n / p); } w.ent = null; trAuto(w); }
function mkRef() { var t = [{ n: 72, par: -1, k: null, t: 0 }]; trSplit(t, 0, 8, 9); trSplit(t, 1, 2, 4); trSplit(t, 4, 2, 2); trSplit(t, 2, 3, 3); t.forEach(function (nd) { nd.t = 0; }); return t; }
var REF = mkRef();
function sameLeaves(w) { return fx(trPrimes(w.tree)) === fx(trPrimes(REF)); }

/* ---- actions ---- */
function ftSelect(i) {
  var w = S.w, nd = w.tree[i];
  if (!nd || nd.k) return;
  if (isPrime(nd.n)) { softMiss(tr("mPrimeLeaf", { n: nd.n })); return; }
  if (w.sel === i && w.ent) { w.ent = null; sfx.tick(); say(tr("sayTree")); return; }
  w.sel = i; w.ent = null; sfx.tick();
}
function ftDoSplit(w, i, a, b, why) {
  var n = w.tree[i].n; trSplit(w.tree, i, a, b); w.ent = null; trAuto(w); sfx.pop();
  if (trDone(w.tree)) { sfx.ok(); say(tr(why === "div" ? "mDivOk" : "mSplitDone", { n: n, a: a, b: b, p: a, q: b }), "good"); }
  else say(tr(why === "div" ? "mDivOk" : "mSplit", { n: n, a: a, b: b, p: a, q: b }), "good");
}
function ftOpenEntry() {
  var w = S.w; if (w.sel < 0) { softMiss(tr("mPickLeaf")); return; }
  w.ent = { a: "", b: "", f: 0 }; sfx.tick(); say(tr("sayEnt", { n: w.tree[w.sel].n }));
}
function ftSubmit() {
  var w = S.w, r = roundOf(), e = w.ent, nd = w.tree[w.sel], a = +e.a, b = +e.b, n = nd.n;
  if (a * b !== n) { w.ent = { a: "", b: "", f: 0 }; softMiss(tr("mProd", { a: a, b: b, p: a * b, n: n })); return; }
  if (a === 1 || b === 1) { w.ent = { a: "", b: "", f: 0 }; softMiss(tr("mOne", { n: n })); return; }
  if (r.ref && w.sel === 0 && ((a === 8 && b === 9) || (a === 9 && b === 8))) { w.ent = { a: "", b: "", f: 0 }; softMiss(tr("mFirst", { a: 8, b: 9 })); return; }
  ftDoSplit(w, w.sel, a, b, "split");
}
function ftKey(k) {
  var w = S.w, e = w.ent; if (!e) return; var f = e.f ? "b" : "a";
  if (k === "bs") { if (e[f].length) e[f] = e[f].slice(0, -1); else if (e.f) e.f = 0; else { w.ent = null; say(tr("sayTree")); } sfx.tick(); return; }
  if (k === "ok") {
    if (!e[f].length) { softMiss(tr("mType")); return; }
    if (!e.f) { e.f = 1; sfx.tick(); return; }
    ftSubmit(); return;
  }
  if (e[f] === "0") e[f] = ""; if (e[f].length < 3) e[f] += k; sfx.tick();
}
function ftUndo() {
  var w = S.w; sfx.tick();
  if (w.ent) { w.ent = null; return; }
  if (w.tree.length > 1) { var nd = w.tree[w.tree.length - 1], par = w.tree[nd.par]; par.k = null; w.tree.length -= 2; trAuto(w); }
}
function ftReset() { var w = S.w, r = roundOf(); sfx.tick(); w.tree = [{ n: r.n, par: -1, k: null, t: 0 }]; w.ent = null; w.tiles = []; trAuto(w); }
function ftTryPrime(p) {
  var w = S.w; if (w.sel < 0) { softMiss(tr("mPickLeaf")); return; }
  var n = w.tree[w.sel].n;
  if (n % p !== 0) { softMiss(tr("mNotDiv", { n: n, p: p })); return; }
  ftDoSplit(w, w.sel, p, n / p, "div");
}
function ftTile(p) {
  var w = S.w; if (w.tiles.length >= 6) { softMiss(tr("mFull")); return; }
  w.tiles.push(p); sfx.pop(); say(tr("mTile", { p: prodOf(w.tiles) }), "info");
}
function ftTileUndo() { var w = S.w; sfx.tick(); w.tiles.pop(); }
function firstOpen(w) { var o = trOpen(w.tree); return w.sel >= 0 && !w.tree[w.sel].k ? w.sel : (o.length ? o[0] : -1); }

/* ---- drawing ---- */
function ftNode(g, tree, i, p, nh, o) {
  var nd = tree[i], leaf = !nd.k, prime = isPrime(nd.n), open = leaf && !prime, s = String(nd.n), wd = Math.max(nh + 8, measure(s, T.label) + 28);
  var fill = "#fff", stroke = "#B8C4D4", ink = C.ink, sw = 3;
  if (leaf && prime) { fill = C.goodPale; stroke = C.good; ink = C.goodDark; sw = 4; }
  else if (open) { stroke = C.accent; ink = C.accentDark; sw = 4; }
  var fresh = anim(nd.t, 500), og = grp(g, fresh && leaf && prime ? { class: "np-pop", style: fresh } : {});
  var tappable = open && o.tap, sel = open && o.sel === i;
  var ng = grp(og, tappable ? { class: "btn" } : {});
  el("rect", { class: "face", x: p[0] - wd / 2, y: p[1] - nh / 2, width: wd, height: nh, rx: nh / 2, fill: sel ? "url(#gAccent)" : fill, stroke: sel ? "none" : stroke, "stroke-width": sw }, ng);
  txt(ng, s, p[0], p[1] + T.label * 0.35, { size: "label", anchor: "middle", fill: sel ? "#fff" : ink });
  if (tappable) { el("rect", { x: p[0] - TOUCH / 2, y: p[1] - TOUCH / 2, width: TOUCH, height: TOUCH, fill: "transparent" }, ng); mkTap(ng, "leaf:" + i, "number " + nd.n, A(function () { ftSelect(i); }), S.closed); }
  return wd;
}
function ftTreeView(g, tree, x0, x1, yTop, yEnd, barTop, o) {
  var L = trLeaves(tree), depth = trDepth(tree), pitch = depth ? Math.max(48, Math.min(92, (yEnd - yTop) / depth)) : 0, nh = clampN(pitch - 8, 44, 54) || 54;
  var sp = Math.min(170, (x1 - x0) / L.length), w0 = (x0 + x1) / 2 - sp * L.length / 2, k = 0, pos = [], i;
  (function go(j, d) {
    var nd = tree[j], x;
    if (!nd.k) x = w0 + sp * (k++ + 0.5); else { go(nd.k[0], d + 1); go(nd.k[1], d + 1); x = (pos[nd.k[0]][0] + pos[nd.k[1]][0]) / 2; }
    pos[j] = [x, yTop + d * pitch];
  })(0, 0);
  if (o.title) txt(g, tr(o.title), (x0 + x1) / 2, 56, { size: "label", anchor: "middle", fill: C.accentDark, maxw: x1 - x0 });
  tree.forEach(function (nd, j) {   /* branches first, so the numbers sit on top */
    if (nd.k) nd.k.forEach(function (c) { var f = anim(tree[c].t, 400); var ln = gline(g, [pos[j][0], pos[j][1] + nh / 2], [pos[c][0], pos[c][1] - nh / 2], "#8794A6", 4); if (f) { ln.setAttribute("class", "np-fade"); ln.setAttribute("style", f); } });
  });
  L.forEach(function (j) {   /* the factors still waiting under an open number (never under the first number: that is the question) */
    var nd = tree[j]; if (j === 0 || isPrime(nd.n) || nd.n >= 100) return;
    var f = pfOf(nd.n), s = f.join("·");
    if (f.length <= 4 && measure(s, T.micro, REG) < sp - 16) txt(g, s, pos[j][0], pos[j][1] + nh / 2 + 30, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
  });
  tree.forEach(function (nd, j) { ftNode(g, tree, j, pos[j], nh, o); });   /* open numbers are the handles: drawn last */
  ftBar(g, x0, x1, barTop, tree, o.bar || "primesFound");
  return pos;
}
function ftBar(g, x0, x1, y, tree, labelKey) {   /* the Primes found bar: sorted, "x × y × z = n" once every leaf is prime */
  var pr = trPrimes(tree), done = trDone(tree), h = 66, cy = y + h / 2, i, label = tr(labelKey), lw = measure(label, T.micro) + 16, res = done ? "= " + tree[0].n : "", rw = done ? measure(res, T.label) + 18 : 0;
  var avail = x1 - x0 - 24, mn = 54, gap = 34, cw, chipsW;
  function sizeChips() { cw = pr.map(function (p) { return Math.max(mn, measure(String(p), T.label) + 26); }); chipsW = cw.reduce(function (a, b) { return a + b; }, 0) + Math.max(0, pr.length - 1) * gap; }
  sizeChips(); if (chipsW > avail - 16) { gap = 26; mn = 44; sizeChips(); }
  var showL = true, showR = done;
  if (lw + chipsW + rw > avail) showL = false;
  if ((showL ? lw : 0) + chipsW + rw > avail) showR = false;
  el("rect", { x: x0, y: y, width: x1 - x0, height: h, rx: h / 2, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var x = x0 + 22;
  if (showL) { txt(g, label, x, cy + 11, { size: "micro", weight: REG, fill: C.inkSoft }); x += lw; }
  if (!pr.length) { el("rect", { x: x, y: cy - 27, width: 54, height: 54, rx: 27, fill: "none", stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "4 8" }, g); return; }
  for (i = 0; i < pr.length; i++) {
    el("rect", { x: x, y: cy - 27, width: cw[i], height: 54, rx: 27, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
    txt(g, String(pr[i]), x + cw[i] / 2, cy + T.label * 0.35, { size: "label", anchor: "middle", fill: C.goodDark });
    x += cw[i];
    if (i < pr.length - 1) { txt(g, "×", x + gap / 2, cy + 11, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG }); x += gap; }
  }
  if (showR) txt(g, res, x + 16, cy + T.label * 0.35, { size: "label", fill: C.ink });
}
function ftTilesView(g, x0, x1, bh, w) {
  var cx = (x0 + x1) / 2, t = w.tiles, tw = 96, gap = 44, tot = t.length * tw + Math.max(0, t.length - 1) * gap, xx = cx - tot / 2, i, p = prodOf(t);
  txt(g, tr("prodW"), cx, 78, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG });
  el("rect", { x: x0 + 20, y: 104, width: x1 - x0 - 40, height: 150, rx: 40, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  if (!t.length) el("rect", { x: cx - 48, y: 131, width: 96, height: 96, rx: 28, fill: "none", stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "4 8" }, g);
  for (i = 0; i < t.length; i++) {
    var f = i === t.length - 1 ? anim(w.tAt, 450) : null, tg = grp(g, f ? { class: "np-pop", style: f } : {});
    el("rect", { x: xx, y: 131, width: tw, height: 96, rx: 28, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, tg);
    txt(tg, String(t[i]), xx + tw / 2, 131 + 48 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.goodDark });
    xx += tw;
    if (i < t.length - 1) { txt(g, "×", xx + gap / 2, 131 + 48 + 11, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG }); xx += gap; }
  }
  var big = t.length >= 2 ? "= " + p : t.length === 1 ? "= " + p : "";
  if (big) txt(g, big, cx, 360, { size: "display", anchor: "middle", fill: C.ink });
}
function ftPanel(g, bw, bh, id, w) {
  var px = bw - 480, yP = Math.max(30, Math.round((bh - 442) / 2)), off = S.closed, i;
  function cell(y0, k) { return [px + (k % 4) * 112, y0 + Math.floor(k / 4) * 112]; }
  function undoReset(y0, k, undoFn, resetFn, undoOff, resetOff) {
    var c = cell(y0, k), c2 = cell(y0, k + 1);
    bbtn(g, "undo", "Undo", c[0], c[1], 104, 104, tr("undo"), undoFn, { kind: "ghost", size: "label", disabled: off || undoOff });
    bbtn(g, "reset", "Reset", c2[0], c2[1], 104, 104, tr("reset"), resetFn, { kind: "ghost", size: "label", disabled: off || resetOff });
  }
  if (id === "tiles" || id === "divide") {
    var vals = id === "tiles" ? TILE_SET : roundOf().tray, y0 = yP + 70;
    txt(g, tr(id === "tiles" ? "tilesW" : "tryW"), px, yP + 28, { size: "label", fill: C.inkSoft, weight: REG });
    vals.forEach(function (p, k) { var c = cell(y0, k); bbtn(g, "tile:" + p, "prime " + p, c[0], c[1], 104, 104, String(p), function () { if (id === "tiles") { w.tAt = now(); ftTile(p); } else ftTryPrime(p); }, { kind: "selected", size: "prompt", disabled: off }); });
    if (id === "tiles") undoReset(y0, vals.length, function () { ftTileUndo(); }, function () { w.tiles = []; sfx.tick(); }, !w.tiles.length, !w.tiles.length);
    else undoReset(y0, vals.length, function () { ftUndo(); }, function () { ftReset(); }, w.tree.length < 2, w.tree.length < 2);
    return;
  }
  if (w.ent) {   /* the number keypad: [a] x [b] = n, then 0-9, back, tick */
    var e = w.ent, n = w.tree[w.sel].n;
    [0, 1].forEach(function (f) {
      var fx0 = f ? px + 164 : px, s = f ? e.b : e.a, on = e.f === f;
      bbtn(g, "fld:" + f, f ? "second number" : "first number", fx0, yP, 124, 104, s || "?", function () { e.f = f; sfx.tick(); }, { kind: on ? "selected" : "ghost", size: "xl", r: 26, disabled: off, dim: false });
    });
    txt(g, "×", px + 144, yP + 52 + 11, { size: "label", anchor: "middle", fill: C.inkSoft });
    txt(g, "= " + n, px + 300, yP + 52 + T.label * 0.35, { size: "label", fill: C.ink, maxw: 140, sizes: ["label", "micro"] });
    var y1 = yP + 112, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "bs", "ok"];
    keys.forEach(function (k, j) {
      var c = cell(y1, j);
      if (k === "bs") mkIconBtn(g, "key:bs", "backspace", c[0], c[1], 104, 104, function (gg, cx, cy, col) { el("path", { d: "M" + (cx + 18) + " " + cy + " H" + (cx - 18) + " M" + (cx - 4) + " " + (cy - 16) + " L" + (cx - 18) + " " + cy + " L" + (cx - 4) + " " + (cy + 16), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg); }, null, function () { ftKey("bs"); }, { kind: "ghost", disabled: off });
      else if (k === "ok") mkIconBtn(g, "key:ok", "enter", c[0], c[1], 104, 104, function (gg, cx, cy, col) { tickMark(gg, cx, cy + 2, 32, col); }, null, function () { ftKey("ok"); }, { kind: "primary", disabled: off });
      else bbtn(g, "key:" + k, "digit " + k, c[0], c[1], 104, 104, k, function () { ftKey(k); }, { kind: "ghost", size: "xl", disabled: off });
    });
    return;
  }
  var sel = w.sel >= 0 ? w.tree[w.sel] : null;
  bbtn(g, "split", "Split", px, yP, 440, 104, sel ? tr("splitN", { n: sel.n }) : tr("splitW"), function () { ftOpenEntry(); }, { kind: "primary", size: "prompt", disabled: off });
  bbtn(g, "undo", "Undo", px, yP + 116, 216, 104, tr("undo"), function () { ftUndo(); }, { kind: "ghost", size: "prompt", disabled: off || w.tree.length < 2 });
  bbtn(g, "reset", "Reset", px + 224, yP + 116, 216, 104, tr("reset"), function () { ftReset(); }, { kind: "ghost", size: "prompt", disabled: off || w.tree.length < 2 });
  var ly = yP + 268;
  [[C.goodPale, C.good, "lgPrime"], ["#fff", C.accent, "lgOpen"], [C.accent, C.accent, "lgSel"]].forEach(function (L2, k) {
    el("rect", { x: px, y: ly + k * 52 - 18, width: 58, height: 38, rx: 19, fill: L2[0], stroke: L2[1], "stroke-width": 4 }, g);
    txt(g, tr(L2[2]), px + 78, ly + k * 52 + 11, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 360 });
  });
}

/* ---- the pick step ---- */
function ftPick(r) {
  var w = S.w, n = r.n, pr = trPrimes(w.tree), f = fx(pr), opts, ans;
  if (r.pick === "F") {
    var m = pr.slice(); m.splice(0, 2, m[0] * m[1]); var up = pr.slice(); up[0] = pr[0] === 2 ? 3 : pr[0] + 2;
    ans = f; opts = rot([f, fx(m.sort(function (x, y) { return x - y; })), fx(up.sort(function (x, y) { return x - y; }))], 1);
  } else if (r.pick === "S") {
    ans = tr(sameLeaves(w) ? "oSame" : "oDiff"); opts = rot([tr("oSame"), tr("oDiff"), tr("oDep")], 1);
  } else if (r.pick === "C") {
    var c = pr.filter(function (p) { return p === 2; }).length; ans = String(c); opts = rot([String(c), String(c - 1), String(c + 2)], 2);
  } else if (r.pick === "O") {
    ans = tr("oYes", { n: n }); opts = rot([tr("oYes", { n: n }), tr("oNo"), tr("oOnly", { p: pr[0] })], 1);
  } else {
    var cnt = {}; pr.forEach(function (p) { cnt[p] = (cnt[p] || 0) + 1; }); var twice = pr.filter(function (p) { return cnt[p] === 2; })[0];
    ans = String(twice); opts = rot(Object.keys(cnt).map(Number).sort(function (x, y) { return y - x; }).map(String), 0);
  }
  return { opts: opts, ans: ans };
}
function ftPickTask(r) {
  if (r.pick === "O") { var pr = pfOf(r.n); return tr("pOrder", { a: fx(pr), b: fx(pr.slice().reverse()) }); }
  return tr({ F: "pFact", S: "pSame", C: "pCount", T: "pTwice" }[r.pick], { n: r.n });
}
function ftFactStr(r) { return fx(pfOf(r.n)); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = { tree: [{ n: r.n, par: -1, k: null, t: 0 }], sel: 0, ent: null, tiles: [], tAt: 0 }; return w; },
  task: function (r, id) {
    if (id === "tiles") return tr("tTiles");
    if (id === "divide") return tr("tDiv", { n: r.n });
    if (id === "tree") return tr(r.ref ? "tTree2" : r.tiles ? "tChk" : "tTree", { n: r.n });
    return ftPickTask(r);
  },
  say: function (r, id) { return id === "tiles" ? tr("sayTiles") : id === "divide" ? tr("sayDiv") : id === "tree" ? tr("sayTree") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "tiles" ? w.tiles.length > 0 : w.tree.length > 1; },
  judge: function (r, id, w) {
    if (id === "tiles") { var a = w.tiles.slice().sort(function (x, y) { return x - y; }), b = r.tiles.slice().sort(function (x, y) { return x - y; }); return fx(a) === fx(b) ? null : { kind: "tiles", p: prodOf(w.tiles) }; }
    var o = trOpen(w.tree); return o.length ? { kind: "open", n: w.tree[o[0]].n } : null;
  },
  reveal: function (r, id, w) { if (id === "tiles") w.tiles = r.tiles.slice(); else trFinish(w); },
  pick: function (r) { return ftPick(r); },
  truth: function (r) { return r.pick ? ftPick(r).ans : ftFactStr(r); },
  msg: function (r, id, kind, j) {
    var w = S.w, f = fx(trPrimes(w.tree));
    if (id === "tiles") return kind === "right" ? tr("rTiles", { f: fx(w.tiles), p: prodOf(w.tiles) }) : kind === "ans" ? tr("ansTiles", { f: fx(r.tiles), p: prodOf(r.tiles) }) : tr("missTiles", { p: j ? j.p : 0 });
    if (id === "tree" || id === "divide") {
      if (kind === "right") return id === "divide" ? tr("rDiv", { n: r.n, f: f }) : r.ref ? tr("rTree2", { f: f, n: r.n }) : tr("rTree", { n: r.n, f: f });
      return kind === "ans" ? tr("ansTree") : tr("missOpen", { n: j ? j.n : r.n });
    }
    if (kind === "right") return tr({ F: "rpF", S: "rpS", C: "rpC", O: "rpO", T: "rpT" }[r.pick], { n: r.n, f: f, c: trPrimes(w.tree).filter(function (p) { return p === 2; }).length, p: ftPick(r).ans });
    return kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id, w) {
    if (id === "tiles") return [tr("hL1"), tr("hL2"), tr("hL3")];
    if (id === "tree" || id === "divide") {
      var i = firstOpen(w), n = i >= 0 ? w.tree[i].n : r.n, p = pfOf(n)[0];
      return id === "divide" ? [tr("hD1"), tr("hD2"), tr("hD3", { p: p, n: n })] : [tr("hT1"), tr("hT2"), tr("hT3", { n: n, p: p, q: n / p })];
    }
    return [tr("hP1"), tr("hP2")];
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3"), tr("w4")]; },
  snap: function (r, w, id) {
    var o = { rootNumber: r.n, cardIndex: S.i, splits: Math.floor((w.tree.length - 1) / 2), leaves: trLeaves(w.tree).map(function (i) { return w.tree[i].n; }), primesFound: trPrimes(w.tree) };
    if (r.tiles) o.tiles = w.tiles.slice();
    return o;
  },
  solve: function (r, id, w) { if (id === "tiles") w.tiles = r.tiles.slice(); else if (id === "tree" || id === "divide") trFinish(w); },
  wrong: function (r, id, w) {
    if (id === "tiles") { w.tiles = [2, 3, 3]; return; }
    if (id === "tree" || id === "divide") { var p = pfOf(r.n)[0]; w.tree = [{ n: r.n, par: -1, k: null, t: 0 }]; trSplit(w.tree, 0, p, r.n / p); w.ent = null; trAuto(w); }
  },
  introArt: function (g, x, y, w, h) { var c = x + w / 2; el("circle", { cx: c, cy: y + 90, r: 44, fill: "#fff", stroke: C.accent, "stroke-width": 5 }, g); txt(g, "72", c, y + 104, { size: "prompt", anchor: "middle", fill: C.ink }); },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), xa0 = 44, xa1 = pk ? bw - 44 : bw - 504, barTop = bh - 98, yEnd = barTop - 62;
    if (id === "tiles") { ftTilesView(g, xa0, xa1, bh, w); ftPanel(g, bw, bh, id, w); return; }
    var x0 = xa0, yTop = r.ref ? 112 : 68;
    if (r.ref) { ftTreeView(g, REF, xa0, xa0 + 372, yTop, yEnd, barTop, { title: "treeA", bar: "primesW", tap: false, sel: -1 }); x0 = xa0 + 396; }
    FT.pos = ftTreeView(g, w.tree, x0, xa1, yTop, yEnd, barTop, { title: r.ref ? "treeB" : null, bar: r.ref ? "primesW" : "primesFound", tap: !pk && !S.closed, sel: w.sel });
    if (!pk) ftPanel(g, bw, bh, id, w);
  },
  geo: function () { return { pos: FT.pos, sel: S.w.sel, tree: S.w.tree.map(function (nd) { return nd.n; }) }; },
  pillKeys: { sayTree: 0, sayTiles: 0, sayDiv: 0, sayPick: 0, sayEnt: { n: 1955 }, mPickLeaf: 0, mPrimeLeaf: { n: 1955 }, mType: 0, mProd: { a: 99, b: 999, p: 98901, n: 198 }, mOne: { n: 1955 }, mFirst: { a: 8, b: 9 },
    mSplit: { n: 1955, a: 5, b: 391 }, mSplitDone: { n: 1955, a: 17, b: 23 }, mNotDiv: { n: 1955, p: 29 }, mDivOk: { n: 1955, p: 5, q: 391 }, mTile: { p: 4826809 }, mFull: 0,
    missOpen: { n: 1955 }, missTiles: { p: 4826809 }, missPick: 0, rTree: { n: 64, f: "2 × 2 × 2 × 2 × 2 × 2" }, rTree2: { f: "2 × 2 × 2 × 3 × 3", n: 72 }, rTiles: { f: "2 × 3 × 3 × 11", p: 198 }, rDiv: { n: 1955, f: "5 × 17 × 23" },
    rpF: { n: 72, f: "2 × 2 × 2 × 3 × 3" }, rpS: 0, rpC: { c: 6, n: 64 }, rpO: 0, rpT: { p: 3, n: 198 }, ansTree: 0, ansTiles: { f: "2 × 3 × 3 × 11", p: 198 }, ansPick: 0,
    hT1: 0, hT2: 0, hT3: { n: 1955, p: 5, q: 391 }, hD1: 0, hD2: 0, hD3: { p: 29, n: 1955 }, hL1: 0, hL2: 0, hL3: 0, hP1: 0, hP2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "factor_tree_builder" });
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
