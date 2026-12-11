// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch10_viral_newtools/class6_ch10_number_line_walker.html ("Number Line Walker", M2.S21.T21.C89.2D1; the HTML's own id was class6_ch10_number_line_walker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S21.T21.C89.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Number Line Walker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Number Line Walker"></svg>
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
/* Number Line Walker · M2.S21.T21.C89.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 10 The Other Side of Zero.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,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","bg_walker":"data:image/webp;base64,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"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S21.T21.C89.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch10:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Number Line Walker
// KEY: number_line_walker
// PICS: hero_walker, bg_walker

/* NCERT Ganita Prakash Grade 6 ch 10 "The Other Side of Zero", Back to the Number Line (slot M2.S21.T21.C89.2D1, plan v88).
   Learning object: a WALKER on a -10..+10 line. The child predicts the movement on a keypad (with a minus key), drags the Start and Target handles to the two
   numbers of the card (they snap to whole numbers), then presses Walk: the walker hops one step at a time while the steps are counted, the arrow is green for a
   right walk (+) and red for a left walk (-), and the sum Start + Movement = Target fills in; a solved card also writes the subtraction Target - Start = Movement.
   Last card: four number chips are dropped on the line and read from left to right (-8 < -3 < 0 < 4). */
Object.assign(STR, {
  title: ["Number Line Walker", "संख्या रेखा पर चलो", "સંખ્યારેખા પર ચાલો"],
  blurb: ["Walk along the line. Find the movement.", "रेखा पर चलो। गति ढूँढो।", "રેખા પર ચાલો. ચાલ શોધો."],
  finishTitle: ["Walking left and right of zero", "शून्य के बाएँ और दाएँ चलना", "શૂન્યની ડાબે અને જમણે ચાલવું"],
  /* tasks */
  tPred: ["Walk from {a} to {b}. Type the movement.", "{a} से {b} तक चलो। गति लिखो।", "{a} થી {b} સુધી ચાલો. ચાલ લખો."],
  tPlace: ["Drag Start to {a} and Target to {b}.", "शुरुआत को {a} पर और लक्ष्य को {b} पर खींचो।", "શરૂઆતને {a} પર અને લક્ષ્યને {b} પર ખેંચો."],
  tWalk: ["Press Walk and count the steps.", "चलो दबाओ और कदम गिनो।", "ચાલો દબાવો અને પગલાં ગણો."],
  tOrder: ["Place {a}, {b}, {c} and {d} on the line.", "{a}, {b}, {c} और {d} को रेखा पर रखो।", "{a}, {b}, {c} અને {d} ને રેખા પર મૂકો."],
  tSmall: ["Which number is the smallest?", "सबसे छोटी संख्या कौन-सी है?", "સૌથી નાની સંખ્યા કઈ છે?"],
  /* words on the board */
  lEnd: ["Left: negative", "बाएँ: ऋणात्मक", "ડાબે: ઋણ"], rEnd: ["Right: positive", "दाएँ: धनात्मक", "જમણે: ધન"],
  wStart: ["Start", "शुरुआत", "શરૂઆત"], wTarget: ["Target", "लक्ष्य", "લક્ષ્ય"], wMove: ["Movement", "गति", "ચાલ"],
  sumWords: ["Start + Movement = Target", "शुरुआत + गति = लक्ष्य", "શરૂઆત + ચાલ = લક્ષ્ય"],
  walkW: ["Walk", "चलो", "ચાલો"], againW: ["Again", "फिर से", "ફરી"], resetW: ["Reset", "दोबारा", "ફરી ગોઠવો"],
  dirR: ["right", "दाएँ", "જમણે"], dirL: ["left", "बाएँ", "ડાબે"],
  pathR: ["{n} steps right", "{n} कदम दाएँ", "{n} પગલાં જમણે"], pathL: ["{n} steps left", "{n} कदम बाएँ", "{n} પગલાં ડાબે"],
  yourMove: ["Your movement: {m}", "आपकी गति: {m}", "તમારી ચાલ: {m}"],
  /* the pill */
  sPred: ["Type how far the walker will move.", "चलने वाला कितना चलेगा? लिखो।", "ચાલનાર કેટલું ચાલશે? લખો."],
  sPlace: ["Drag Start and Target to the numbers.", "शुरुआत और लक्ष्य को संख्याओं पर खींचो।", "શરૂઆત અને લક્ષ્યને સંખ્યાઓ પર ખેંચો."],
  sWalk: ["Press Walk. Watch and count the hops.", "चलो दबाओ। कूद गिनते जाओ।", "ચાલો દબાવો. કૂદકા ગણતા જાઓ."],
  sOrder: ["Drag each chip to its number.", "हर गोटी को उसकी संख्या पर खींचो।", "દરેક ટોકનને તેની સંખ્યા પર ખેંચો."],
  sPick: ["Look at the line. Pick an answer.", "रेखा देखो। उत्तर चुनो।", "રેખા જુઓ. જવાબ પસંદ કરો."],
  rPred: ["Yes! The movement is {m}.", "हाँ! गति {m} है।", "હા! ચાલ {m} છે."],
  rPlace: ["Start and Target are in place.", "शुरुआत और लक्ष्य सही जगह पर हैं।", "શરૂઆત અને લક્ષ્ય સાચી જગ્યાએ છે."],
  rWalk: ["{e}. Well walked!", "{e}। बहुत बढ़िया!", "{e}. બહુ સરસ!"],
  rOrder: ["From the left: {e}", "बाएँ से: {e}", "ડાબેથી: {e}"],
  rPick: ["Yes! {n} is the smallest.", "हाँ! {n} सबसे छोटी है।", "હા! {n} સૌથી નાની છે."],
  mLen: ["The walker went {n} steps {d}.", "चलने वाला {n} कदम {d} चला।", "ચાલનાર {n} પગલાં {d} ચાલ્યો."],
  mPlace: ["Check the card numbers again.", "कार्ड की संख्याएँ फिर देखो।", "કાર્ડની સંખ્યાઓ ફરી જુઓ."],
  mOrder: ["Some chips are not on their numbers.", "कुछ गोटियाँ अपनी संख्या पर नहीं हैं।", "કેટલાક ટોકન પોતાની સંખ્યા પર નથી."],
  mPick: ["Look at the line again.", "रेखा को फिर देखो।", "રેખાને ફરી જુઓ."],
  mTaken: ["That number already has a chip.", "इस संख्या पर गोटी पहले से है।", "આ સંખ્યા પર ટોકન પહેલેથી છે."],
  mSame: ["Start and Target need different numbers.", "शुरुआत और लक्ष्य अलग संख्याओं पर हों।", "શરૂઆત અને લક્ષ્ય અલગ સંખ્યા પર રાખો."],
  aPred: ["The walk goes {d}, so the movement is {m}.", "चाल {d} जाती है, इसलिए गति {m} है।", "રસ્તો {d} જાય છે, તેથી ચાલ {m} છે."],
  aPlace: ["Start {s}, Target {t}. Here they are.", "शुरुआत {s}, लक्ष्य {t}। ये रहे।", "શરૂઆત {s}, લક્ષ્ય {t}. આ રહ્યા."],
  aOrder: ["Here is each chip on its number.", "यह रही हर गोटी अपनी संख्या पर।", "આ રહ્યું દરેક ટોકન પોતાની સંખ્યા પર."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hP1: ["Is the target left or right of the start?", "लक्ष्य शुरुआत के बाएँ है या दाएँ?", "લક્ષ્ય શરૂઆતની ડાબે છે કે જમણે?"],
  hP2: ["Right is positive. Left is negative.", "दाएँ धनात्मक है। बाएँ ऋणात्मक है।", "જમણે ધન છે. ડાબે ઋણ છે."],
  hP3: ["Count the steps from start to target.", "शुरुआत से लक्ष्य तक कदम गिनो।", "શરૂઆતથી લક્ષ્ય સુધી પગલાં ગણો."],
  hL1: ["Find {a} on the number line.", "संख्या रेखा पर {a} ढूँढो।", "સંખ્યારેખા પર {a} શોધો."],
  hL2: ["Drag Start to {a}.", "शुरुआत को {a} पर खींचो।", "શરૂઆતને {a} પર ખેંચો."],
  hL3: ["Now drag Target to {b}.", "अब लक्ष्य को {b} पर खींचो।", "હવે લક્ષ્યને {b} પર ખેંચો."],
  hW1: ["Press Walk. Count each hop.", "चलो दबाओ। हर कूद गिनो।", "ચાલો દબાવો. દરેક કૂદકો ગણો."],
  hW3: ["The steps you count are the movement.", "गिने हुए कदम ही गति हैं।", "ગણેલાં પગલાં એ જ ચાલ છે."],
  hO1: ["Smaller numbers sit to the left of 0.", "छोटी संख्याएँ 0 के बाएँ होती हैं।", "નાની સંખ્યાઓ 0 ની ડાબે હોય છે."],
  hO2: ["Negative numbers are left of 0.", "ऋणात्मक संख्याएँ 0 के बाएँ हैं।", "ઋણ સંખ્યાઓ 0 ની ડાબે છે."],
  hO3: ["Count steps left of 0 for −3 and −8.", "−3 और −8 के लिए 0 से बाएँ कदम गिनो।", "−3 અને −8 માટે 0 થી ડાબે પગલાં ગણો."],
  hK1: ["Smaller numbers lie more to the left.", "छोटी संख्याएँ और बाएँ होती हैं।", "નાની સંખ્યાઓ વધુ ડાબે હોય છે."],
  hK2: ["Which chip is farthest to the left?", "कौन-सी गोटी सबसे बाएँ है?", "કયું ટોકન સૌથી ડાબે છે?"],
  /* the working card */
  w1: ["The walker goes from {a} to {b}: {n} steps {d}.", "चलने वाला {a} से {b} तक {n} कदम {d} जाता है।", "ચાલનાર {a} થી {b} સુધી {n} પગલાં {d} જાય છે."],
  w2: ["Movement {m}, so {e}.", "गति {m}, इसलिए {e}।", "ચાલ {m}, તેથી {e}."],
  wO1: ["Read from the left: {l}.", "बाएँ से पढ़ो: {l}।", "ડાબેથી વાંચો: {l}."],
  wO2: ["A number further left is always smaller.", "जो संख्या और बाएँ हो वह हमेशा छोटी होती है।", "જે સંખ્યા વધુ ડાબે હોય તે હંમેશા નાની હોય છે."]
});

var RR = [
  { steps: ["pred", "place", "walk"], s: 3, t: 8 },
  { steps: ["pred", "place", "walk"], s: 9, t: 3 },
  { steps: ["pred", "place", "walk"], s: 3, t: -2 },
  { steps: ["pred", "place", "walk"], s: -4, t: -9 },
  { steps: ["pred", "place", "walk"], s: -7, t: 2 },
  { steps: ["order", "pickSmall"], k: "order", vals: [-3, 0, -8, 4] }
];
var NL = { m: 80, pitch: 65, x0: 80, y: 236 }, STEP_MS = 480;
function nx(v) { return NL.x0 + (v + 10) * NL.pitch; }
function sn(x) { return clampN(Math.round((x - NL.x0) / NL.pitch) - 10, -10, 10); }
function ns(v) { return v < 0 ? "−" + (-v) : String(v); }
function nsb(v) { return v < 0 ? "(" + ns(v) + ")" : String(v); }
function sgn(v) { return v > 0 ? "+" + v : ns(v); }
function mvOf(r) { return r.t - r.s; }
function sumEq(r) { return ns(r.s) + " + " + nsb(mvOf(r)) + " = " + ns(r.t); }
function subEq(r) { return ns(r.t) + " − " + nsb(r.s) + " = " + ns(mvOf(r)); }
function dirW(r) { return tr(mvOf(r) > 0 ? "dirR" : "dirL"); }
function minOf(a) { return Math.min.apply(null, a); }
function chainOf(a) { return a.slice().sort(function (x, y) { return x - y; }).map(ns).join(" < "); }
function entryVal(w) { return w.dg === "" ? null : (w.neg ? -1 : 1) * parseInt(w.dg, 10); }
function entryStr(w) { return (w.neg ? "−" : "") + w.dg; }
function allPlaced(w) { return w.pos.every(function (p) { return p != null; }); }
function mkWalk(r) { return { dg: "", neg: false, show: false, s: -1, t: 1, dr: null, off: 0, wt0: null, wd: false, lc: 0 }; }

/* the walk: STEP_MS per hop, the count is the number of finished hops */
function walkInfo(r, w) {
  var m = mvOf(r), n = Math.abs(m), dir = m > 0 ? 1 : -1, trav, cnt, f;
  if (w.wd) return { pos: r.t, cnt: n, hop: 0, on: true };
  if (w.wt0 == null) return { pos: r.s, cnt: 0, hop: 0, on: false };
  trav = (now() - w.wt0) / STEP_MS;
  if (trav >= n) { w.wd = true; invalidate(); return { pos: r.t, cnt: n, hop: 0, on: true }; }
  cnt = Math.max(0, Math.floor(trav)); f = Math.max(0, trav - cnt);
  if (cnt !== w.lc) { w.lc = cnt; sfx.tick(); }
  return { pos: r.s + dir * (cnt + ease(f)), cnt: cnt, hop: Math.sin(Math.PI * f) * 16, on: true };
}
function startWalk() {
  var w = S.w, r = roundOf(); if (w.wt0 != null && !w.wd) return;
  w.wd = false; w.wt0 = now(); w.lc = 0; tween(Math.abs(mvOf(r)) * STEP_MS + 420); sfx.pop();
}
function typeDigit(d) { var w = S.w; if (S.closed) return; if (w.dg === "0") w.dg = String(d); else if (w.dg.length < 2) w.dg += d; sfx.tick(); }
function negKey() { var w = S.w; if (S.closed) return; w.neg = !w.neg; sfx.tick(); }
function delKey() { var w = S.w; if (w.dg) w.dg = w.dg.slice(0, -1); else w.neg = false; sfx.tick(); }
function setHandle(w, name, x) {
  var v = sn(x + w.off), other = name === "start" ? w.t : w.s;
  if (v === other) return;
  if (name === "start" ? v !== w.s : v !== w.t) sfx.tick();
  if (name === "start") w.s = v; else w.t = v;
}
function readOf(w, r) {   /* the chips as the child set them, read from left to right */
  var a = [], i;
  for (i = 0; i < 4; i++) if (w.pos[i] != null) a.push({ v: r.vals[i], p: w.pos[i] });
  a.sort(function (x, y) { return x.p - y.p; });
  var vs = a.map(function (q) { return q.v; }), asc = vs.every(function (v, k) { return !k || v > vs[k - 1]; });
  return vs.map(ns).join(asc ? " < " : ",  ");
}

/* ---------------------------------------------------------------- drawing
   Visual upgrade (educator, C78): the intro's cartoon world carries through the whole game. A generated meadow backdrop (bg_walker), the number line is a paved
   path of numbered stepping stones (zero is the gold one), the walker is a proper cartoon boy with a walk cycle and a cheer, and Start / Target are game pins.
   Nothing about the maths changed: the same cards, the same handles (nx / sn), the same judge. Everything the child reads or drags is drawn in code. */
var SKIN = "#F7C9A2", HAIR = "#2F3547", SHIRT = "#E4533B", SHORTS = "#2F6DB5", SHOE = "#F2B705";
function tri(g, pts, fill) { return el("path", { d: "M" + pts.map(function (p) { return p[0] + " " + p[1]; }).join(" L") + " Z", fill: fill, "stroke-linejoin": "round", stroke: fill, "stroke-width": 4 }, g); }
function arrowH(g, xa, xb, y, col) {   /* an arrow from xa to xb on row y */
  var d = xb > xa ? 1 : -1;
  if (Math.abs(xb - xa) < 4) return;
  el("line", { x1: xa, y1: y, x2: xb - d * 16, y2: y, stroke: col, "stroke-width": 10, "stroke-linecap": "round" }, g);
  tri(g, [[xb, y], [xb - d * 26, y - 18], [xb - d * 26, y + 18]], col);
}
function setGeo(bw) { NL.m = bw > 1200 ? 80 : 62; NL.x0 = NL.m; NL.pitch = (bw - 2 * NL.m) / 20; }
function drawBackdrop(g, bw, bh, sd) {   /* the meadow picture, inside the cloth's rounded edge; flat sky + grass if the picture is missing */
  var cp = el("clipPath", { id: "bgclip" }, sd); el("rect", { x: 14, y: 14, width: bw - 28, height: bh - 28, rx: 22 }, cp);
  var bg = grp(g, { "clip-path": "url(#bgclip)", "pointer-events": "none" });
  if (IMG.bg_walker) el("image", { href: IMG.bg_walker, x: 14, y: 14, width: bw - 28, height: bh - 28, preserveAspectRatio: "xMidYMid slice" }, bg);
  else { el("rect", { x: 14, y: 14, width: bw - 28, height: bh * 0.3, fill: "#BFE6F5" }, bg); el("rect", { x: 14, y: 14 + bh * 0.3, width: bw - 28, height: bh, fill: "#A8DB7C" }, bg); }
}
function drawLine(g, bw, lit) {   /* the path: a road bed, one stepping stone per whole number, a gold stone at zero, two direction signs */
  var y = NL.y, v, x, st = y - 38, sh = 86, pw = NL.pitch - 4, bed = grp(g, { "pointer-events": "none" }), dim = bw <= 1200;
  el("rect", { x: 30, y: y - 40, width: bw - 60, height: 104, rx: 24, fill: "#1D2330", "fill-opacity": 0.2 }, bed);
  el("rect", { x: 30, y: y - 46, width: bw - 60, height: 102, rx: 24, fill: "#C3CAD8", stroke: "#fff", "stroke-width": 4 }, bed);
  for (v = -10; v <= 10; v++) {
    x = nx(v);
    var fill = lit && lit[v] ? lit[v] : v < 0 ? "#F7D3C8" : v > 0 ? "#D3EEDA" : "#FFE08A";
    el("rect", { x: x - pw / 2, y: st, width: pw, height: sh, rx: 12, fill: fill, stroke: v ? "#fff" : C.warmDark, "stroke-width": v ? 3 : 6 }, bed);
    el("line", { x1: x, y1: st + 8, x2: x, y2: st + 22, stroke: v < 0 ? C.coralDark : v > 0 ? C.goodDark : C.warmDark, "stroke-width": 5, "stroke-linecap": "round" }, bed);   /* the tick */
    if (!dim || v % 2 === 0) txt(bed, ns(v), x, y + 34, { size: "micro", anchor: "middle", weight: BOLD, fill: v < 0 ? C.coralDark : v > 0 ? C.goodDark : C.warmDark });
  }
  el("path", { d: starPath(nx(0), st - 12, 15), fill: C.star, stroke: "#fff", "stroke-width": 3, "stroke-linejoin": "round" }, bed);   /* zero: the one to find */
  [["lEnd", 1], ["rEnd", -1]].forEach(function (d) {   /* direction signs: left = negative, right = positive; side by side at the top centre, so the sun stays visible */
    var t = tr(d[0]), left = d[1] > 0, w = measure(t, T.micro) + 80, w2 = measure(tr(left ? "rEnd" : "lEnd"), T.micro) + 80, x0 = left ? bw / 2 - 14 - w : bw / 2 + 14, col = left ? C.coral : C.good, ink = left ? C.coralDark : C.goodDark, ax = left ? x0 + 28 : x0 + w - 28;
    el("rect", { x: x0, y: 34, width: w, height: 44, rx: 22, fill: "#fff", "fill-opacity": 0.94, stroke: col, "stroke-width": 3 }, bed);
    tri(bed, left ? [[ax - 12, 56], [ax + 8, 44], [ax + 8, 68]] : [[ax + 12, 56], [ax - 8, 44], [ax - 8, 68]], col);
    txt(bed, t, left ? x0 + 52 : x0 + 20, 66, { size: "micro", fill: ink, maxw: w - 72 });
  });
}
function kid(g, x, y, o) {   /* a cartoon boy, feet on (x, y), about 84 units tall. o: dir (+1 right / -1 left), hop (units up), t (continuous step count while walking), cheer (0..1) */
  var gg = grp(g, { "pointer-events": "none", transform: "translate(" + x + " " + y + ") scale(1.1) translate(" + -x + " " + -y + ")" }), dir = o.dir || 1, hop = o.hop || 0, t = o.t, ch = !!o.cheer, by = y - hop;
  var sw = t == null ? 0 : 0.5 * Math.sin(Math.PI * t), lean = ch ? 0 : (t == null ? 0 : dir * 4);
  el("ellipse", { cx: x, cy: y + 2, rx: 20 - hop * 0.15, ry: 5.5, fill: "#1D2330", "fill-opacity": 0.2 }, gg);
  var b = grp(gg, { transform: "rotate(" + lean + " " + x + " " + by + ")" });
  function limb(x0, y0, len, ang, w, col) {   /* ang: degrees from straight down, positive towards +x */
    var a = ang * Math.PI / 180, x1 = x0 + len * Math.sin(a), y1 = y0 + len * Math.cos(a);
    el("line", { x1: x0, y1: y0, x2: x1, y2: y1, stroke: col, "stroke-width": w, "stroke-linecap": "round" }, b); return [x1, y1];
  }
  var hy = by - 27;   /* hip */
  [-1, 1].forEach(function (sd) {   /* legs + shoes */
    var f = limb(x + sd * 6, hy, 24, ch ? sd * 8 : sd * (sw * 60), 9, SKIN);
    el("ellipse", { cx: f[0] + dir * 3, cy: f[1] + 1, rx: 10, ry: 5.5, fill: SHOE, stroke: "#fff", "stroke-width": 1.5 }, b);
  });
  el("rect", { x: x - 14, y: hy - 8, width: 28, height: 16, rx: 6, fill: SHORTS }, b);
  [-1, 1].forEach(function (sd) {   /* arms: swing while walking, both up when cheering */
    var sy = by - 56, ang = ch ? sd * (150 + 12 * Math.sin((o.cheerT || 0) / 60)) : sd * -(sw * 70) + sd * 8;
    var h = limb(x + sd * 14, sy, 22, ang, 8, SKIN); el("circle", { cx: h[0], cy: h[1], r: 4.5, fill: SKIN }, b);
  });
  el("rect", { x: x - 15, y: by - 60, width: 30, height: 36, rx: 11, fill: SHIRT, stroke: "#fff", "stroke-width": 1.5 }, b);   /* shirt */
  el("circle", { cx: x, cy: by - 74, r: 16, fill: SKIN }, b);   /* head */
  el("path", { d: "M" + (x - 16.5) + " " + (by - 76) + " A16.5 16.5 0 0 1 " + (x + 16.5) + " " + (by - 76) + " Q" + (x + 8) + " " + (by - 85) + " " + (x - 2) + " " + (by - 83) + " Q" + (x - 12) + " " + (by - 82) + " " + (x - 16.5) + " " + (by - 76) + " Z", fill: HAIR }, b);
  el("circle", { cx: x + dir * 4 - 6, cy: by - 74, r: 2.6, fill: C.ink }, b); el("circle", { cx: x + dir * 4 + 6, cy: by - 74, r: 2.6, fill: C.ink }, b);
  el("circle", { cx: x - 10, cy: by - 69, r: 3.4, fill: "#F59AA3", "fill-opacity": 0.7 }, b); el("circle", { cx: x + 10, cy: by - 69, r: 3.4, fill: "#F59AA3", "fill-opacity": 0.7 }, b);
  if (ch) el("path", { d: "M" + (x - 6 + dir * 3) + " " + (by - 68) + " h12 a6 6 0 0 1 -12 0 z", fill: C.coralDark }, b);
  else el("path", { d: "M" + (x - 6 + dir * 3) + " " + (by - 68) + " q6 6 12 0", fill: "none", stroke: C.coralDark, "stroke-width": 2.6, "stroke-linecap": "round" }, b);
}
function cheerFx(g, x, y, ct) {   /* a short burst of stars above the walker; ct = ms since the cheer began (about 1.4 s, then nothing moves) */
  var k, f = clampN(ct / 1300, 0, 1);
  for (k = 0; k < 7; k++) {
    var a = -Math.PI / 2 + (k - 3) * 0.42, d = 30 + 90 * ease(f) * (0.7 + 0.3 * (k % 2));
    el("path", { d: starPath(x + Math.cos(a) * d, y - 70 + Math.sin(a) * d, 11 + (k % 3) * 3), fill: k % 2 ? C.star : C.coralLight, stroke: "#fff", "stroke-width": 2, "stroke-linejoin": "round", opacity: 1 - f * f }, g);
  }
}
function pinDraw(g, v, fill, star, lift, bcx) {   /* the pole and the pin of a marker, planted on its stone (not the grab target); bcx = where its banner hangs */
  var x = nx(v), yb = NL.y - 6 - lift, cy = yb - 36;
  el("line", { x1: bcx, y1: 130, x2: x, y2: NL.y - 50 - lift, stroke: fill, "stroke-width": 7, "stroke-linecap": "round" }, g);
  el("ellipse", { cx: x, cy: NL.y + 2, rx: 17 + lift * 0.25, ry: 6, fill: "#1D2330", "fill-opacity": 0.22 }, g);
  el("path", { d: "M" + x + " " + yb + " C" + (x - 30) + " " + (cy + 14) + " " + (x - 26) + " " + (cy - 26) + " " + x + " " + (cy - 26) + " C" + (x + 26) + " " + (cy - 26) + " " + (x + 30) + " " + (cy + 14) + " " + x + " " + yb + " Z", fill: fill, stroke: "#fff", "stroke-width": 4, "stroke-linejoin": "round" }, g);
  if (star) el("path", { d: starPath(x, cy - 4, 11), fill: "#fff" }, g); else el("circle", { cx: x, cy: cy - 4, r: 9, fill: "#fff" }, g);
}
function bannerPos(v, word, bw) { var cw = Math.max(130, measure(word + " " + ns(v), T.label) + 44); return { cw: cw, cx: clampN(nx(v), 34 + cw / 2, bw - 34 - cw / 2) }; }
function capsule(g, name, v, word, fill, bw, drag, bp, lift) {   /* a labelled banner above the line + a pole to its pin: word and number on one line; the whole thing is one handle */
  var cw = bp.cw, cx = bp.cx, top = 84, hh = 50, x = nx(v);
  var gr = grp(g, drag ? { "data-drag": name, style: "cursor:grab" } : {});
  el("rect", { x: cx - cw / 2, y: top, width: cw, height: hh, rx: 26, fill: fill, stroke: "#fff", "stroke-width": 4 }, gr);
  txt(gr, word + " " + ns(v), cx, top + 36, { size: "label", anchor: "middle", fill: "#fff", maxw: cw - 24 });
  if (drag) { el("rect", { x: cx - cw / 2 - 10, y: top - 26, width: cw + 20, height: 104, rx: 30, fill: "transparent" }, gr); el("circle", { cx: x, cy: NL.y - 34, r: 52, fill: "transparent" }, gr); }
  return gr;
}
function numChip(g, i, cx, cy, v, o) {   /* a number chip (a handle); o.stemTo draws the dashed stem to its tick */
  var gr = grp(g, o.drag ? { "data-drag": "c" + i, style: "cursor:grab" } : {});
  if (o.stemTo != null) {
    el("line", { x1: cx, y1: cy + 38, x2: nx(o.stemTo), y2: NL.y - 6, stroke: o.ring || C.accent, "stroke-width": 4, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, gr);
    el("circle", { cx: nx(o.stemTo), cy: NL.y, r: 13, fill: o.ring || C.accent, stroke: "#fff", "stroke-width": 4 }, gr);
  }
  el("circle", { cx: cx, cy: cy, r: 38, fill: "#fff", stroke: o.ring || C.accent, "stroke-width": 6 }, gr);
  txt(gr, ns(v), cx, cy + 11, { size: "label", anchor: "middle", fill: C.ink });
  if (o.drag) el("circle", { cx: cx, cy: cy, r: 52, fill: "transparent" }, gr);
}
function drawKeys(g, bw, bh, w) {   /* ONE row: [−] 1..9 0 [delete]; every key 104 wide */
  var kw = 104, gp = 8, x0 = (bw - (12 * kw + 11 * gp)) / 2, y = bh - 144, i, off = S.closed, ey = y - 12 - 58, bx = bw / 2 - 150, v = entryVal(w), col = v == null ? C.ink : v < 0 ? C.coralDark : C.goodDark;
  var mw = measure(tr("wMove"), T.label, REG) + 36; el("rect", { x: bx - 14 - mw, y: ey + 2, width: mw, height: 54, rx: 27, fill: "#fff", "fill-opacity": 0.94, stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, tr("wMove"), bx - 14 - mw / 2, ey + 40, { size: "label", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: 300 });
  el("rect", { x: bx, y: ey, width: 300, height: 58, rx: 22, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  if (w.dg !== "" || w.neg) txt(g, entryStr(w), bx + 150, ey + 44, { size: "prompt", anchor: "middle", fill: col });
  else el("line", { x1: bx + 124, x2: bx + 176, y1: ey + 42, y2: ey + 42, stroke: C.hair, "stroke-width": 6, "stroke-linecap": "round" }, g);
  bbtn(g, "kneg", "minus", x0, y, kw, kw, "−", negKey, { kind: w.neg ? "selected" : "ghost", size: "xl", disabled: off });
  for (i = 1; i <= 10; i++) (function (d) {
    bbtn(g, "k" + d, String(d), x0 + (1 + (d + 9) % 10) * (kw + gp), y, kw, kw, String(d), function () { typeDigit(d); }, { kind: "ghost", size: "xl", disabled: off });
  })(i % 10);
  var dx = x0 + 11 * (kw + gp), dl = bbtn(g, "kdel", "delete", dx, y, kw, kw, null, delKey, { kind: "ghost", disabled: off || (w.dg === "" && !w.neg) }), cx = dx + kw / 2, cy = y + kw / 2;
  el("path", { d: "M" + (cx + 26) + " " + (cy - 18) + " h-34 l-24 18 l24 18 h34 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, dl);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 8) + " l16 16 M" + (cx + 14) + " " + (cy - 8) + " l-16 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, dl);
}
function drawWalkRound(g, bw, bh, r, w, id) {
  var m = mvOf(r), n = Math.abs(m), dir = m > 0 ? 1 : -1, col = m > 0 ? C.good : C.coral, colD = m > 0 ? C.goodDark : C.coralDark, pale = m > 0 ? C.goodPale : "#FCE6E1";
  var info = id === "walk" ? walkInfo(r, w) : null, wx, ay = 326, i, lit = {}, ct = w.cel ? now() - w.cel : -1, cheering = ct >= 0 && ct < 1400;
  if (id === "walk") for (i = 0; i <= info.cnt; i++) lit[r.s + dir * i] = m > 0 ? "#9ADBA8" : "#F4A99A";   /* the stones the walker has crossed light up */
  drawLine(g, bw, lit);
  if (S.closed && !S.revealed && !w.celC) { w.celC = 1; w.cel = now(); ct = 0; cheering = true; tween(1500); }   /* the walker cheers when the card is solved */
  var bs = bannerPos(w.s, tr("wStart"), bw), bt = bannerPos(w.t, tr("wTarget"), bw), ov = (bs.cw + bt.cw) / 2 + 10 - Math.abs(bs.cx - bt.cx);
  if (ov > 0) { var sh = ov / 2, lft = bs.cx <= bt.cx ? -1 : 1; bs.cx = clampN(bs.cx + lft * sh, 34 + bs.cw / 2, bw - 34 - bs.cw / 2); bt.cx = clampN(bt.cx - lft * sh, 34 + bt.cw / 2, bw - 34 - bt.cw / 2); }
  var dg = id === "place" && !S.closed, lifS = dg && w.dr === "start" ? 14 : 0, lifT = dg && w.dr === "target" ? 14 : 0;
  pinDraw(g, w.t, C.purple, true, lifT, bt.cx); pinDraw(g, w.s, C.accent, false, lifS, bs.cx);
  if (id === "pred") {   /* the walker stands at the card's start; a miss shows its real path and the length */
    kid(g, nx(r.s), NL.y - 4, { dir: 1 });
    if (w.show) {
      arrowH(g, nx(r.s), nx(r.t), 152, col);
      chip(g, (nx(r.s) + nx(r.t)) / 2, 112, tr(m > 0 ? "pathR" : "pathL", { n: n }), { size: "micro", h: 46, fill: pale, stroke: col, ink: colD });
    }
    drawKeys(g, bw, bh, w); return;
  }
  /* the arrow + the movement chip on row ay */
  if (id === "walk") {
    var xa = nx(r.s), xb = nx(info.pos);
    if (info.on && info.cnt > 0 || w.wd) {
      arrowH(g, xa, xb, ay, col);
      chip(g, (xa + xb) / 2, ay, info.cnt ? (dir > 0 ? "+" : "−") + info.cnt : "0", { size: "label", h: 54, minw: 96, fill: pale, stroke: col, ink: colD });
    }
    wx = nx(info.pos);
  } else {
    chip(g, bw / 2 - 170, ay, tr("yourMove", { m: sgn(m) }), { size: "label", h: 54, fill: "#fff", stroke: C.hair, ink: C.inkSoft });
    wx = nx(w.s);
  }
  var wt = info && info.on && !w.wd ? Math.abs(info.pos - r.s) : null;   /* continuous step count while the hops run */
  kid(g, wx, NL.y - 4, { dir: dir, hop: cheering ? Math.abs(Math.sin(Math.PI * ct / 450)) * 26 : (info ? info.hop : 0), t: wt, cheer: cheering, cheerT: ct });
  if (cheering) cheerFx(g, wx, NL.y - 4, ct);
  /* the sum and, once solved, the subtraction: on white pills, so they read on the grass */
  var cxS = (bw - 340) / 2, done = id === "walk" && w.wd;
  if (done) chip(g, cxS, bh - 124, sumEq(r), { size: "prompt", h: 58, minw: 120, stroke: C.good, ink: C.goodDark });
  else chip(g, cxS, bh - 124, tr("sumWords"), { size: "prompt", h: 58, ink: C.inkSoft });
  if (S.closed && done) chip(g, cxS, bh - 62, subEq(r), { size: "label", h: 52, ink: C.accentDark });
  /* the controls, then the handles LAST so nothing sits on top of a press */
  if (id === "place") {
    bbtn(g, "reset", "Reset", bw - 44 - 300, bh - 144, 300, 104, tr("resetW"), function () { w.s = -1; w.t = 1; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed || (w.s === -1 && w.t === 1) });
  } else {
    bbtn(g, "walk", "Walk", bw - 44 - 300, bh - 144, 300, 104, tr(w.wt0 == null ? "walkW" : "againW"), startWalk, { kind: "primary", size: "prompt", disabled: S.closed || (w.wt0 != null && !w.wd) });
  }
  capsule(g, "start", w.s, tr("wStart"), C.accent, bw, id === "place" && !S.closed, bs, lifS); capsule(g, "target", w.t, tr("wTarget"), C.purple, bw, id === "place" && !S.closed, bt, lifT);
}
function drawOrderRound(g, bw, bh, r, w, id) {
  var i, ty = bh - 84, tx, ring, all = allPlaced(w), solved = S.closed, drag = id === "order" && !S.closed;
  drawLine(g, bw);
  if (id === "order") {
    if (all) chip(g, bw / 2, bh - 78, readOf(w, r), { size: "prompt", h: 64, minw: 160 });
    else for (i = 0; i < 4; i++) { tx = bw / 2 + (i - 1.5) * 132; el("circle", { cx: tx, cy: ty, r: 46, fill: "#fff", "fill-opacity": 0.55, stroke: "#fff", "stroke-width": 5, "stroke-dasharray": "4 10", "stroke-linecap": "round" }, g); }
  } else if (solved) chip(g, bw / 2, bh - 78, chainOf(r.vals), { size: "prompt", h: 64, minw: 160, stroke: C.good, ink: C.goodDark });
  for (i = 0; i < 4; i++) {   /* the chip being dragged is drawn last, so it stays on top */
    if (w.dr === i) continue;
    ring = solved ? C.good : (w.bad && w.bad.indexOf(i) >= 0) ? C.coral : C.accent;
    if (w.pos[i] != null) numChip(g, i, clampN(nx(w.pos[i]), 60, bw - 60), 126, r.vals[i], { drag: drag, stemTo: w.pos[i], ring: ring });
    else numChip(g, i, bw / 2 + (i - 1.5) * 132, ty, r.vals[i], { drag: drag, ring: ring });
  }
  if (w.dr != null) numChip(g, w.dr, w.dx, w.dy, r.vals[w.dr], { drag: true });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return r.k === "order" ? { pos: [null, null, null, null], dr: null, dx: 0, dy: 0, bad: [] } : mkWalk(r); },
  task: function (r, id) {
    if (id === "pred") return tr("tPred", { a: ns(r.s), b: ns(r.t) });
    if (id === "place") return tr("tPlace", { a: ns(r.s), b: ns(r.t) });
    if (id === "walk") return tr("tWalk");
    if (id === "order") return tr("tOrder", { a: ns(r.vals[0]), b: ns(r.vals[1]), c: ns(r.vals[2]), d: ns(r.vals[3]) });
    return tr("tSmall");
  },
  say: function (r, id) { return tr(id === "pred" ? "sPred" : id === "place" ? "sPlace" : id === "walk" ? "sWalk" : id === "order" ? "sOrder" : "sPick"); },
  ready: function (r, id, w) {
    if (id === "pred") return w.dg !== "";
    if (id === "place") return true;
    if (id === "walk") return !!w.wd;
    return allPlaced(w);
  },
  judge: function (r, id, w) {
    if (id === "pred") { if (entryVal(w) === mvOf(r)) return null; w.show = true; return { kind: "len" }; }
    if (id === "place") return w.s === r.s && w.t === r.t ? null : { kind: "place" };
    if (id === "walk") return null;
    var bad = [], i; for (i = 0; i < 4; i++) if (w.pos[i] !== r.vals[i]) bad.push(i);
    w.bad = bad; return bad.length ? { kind: "order" } : null;
  },
  onStep: function (r, id, w) { if (r.k !== "order" && !S.revealed) { w.cel = now(); tween(1500); } },   /* a step was solved: the walker cheers once */
  reveal: function (r, id, w) {
    if (id === "pred") { var m = mvOf(r); w.dg = String(Math.abs(m)); w.neg = m < 0; w.show = true; }
    if (id === "place") { w.s = r.s; w.t = r.t; }
    if (id === "order") { w.pos = r.vals.slice(); w.bad = []; w.dr = null; }
  },
  pick: function (r) { return { opts: [4, -3, -8, 0].map(ns), ans: ns(minOf(r.vals)) }; },
  truth: function (r) { return r.k === "order" ? ns(minOf(r.vals)) : sumEq(r); },
  msg: function (r, id, kind, j) {
    var m = r.k === "order" ? 0 : mvOf(r);
    if (id === "pred") return kind === "right" ? tr("rPred", { m: sgn(m) }) : kind === "ans" ? tr("aPred", { d: dirW(r), m: sgn(m) }) : tr("mLen", { n: Math.abs(m), d: dirW(r) });
    if (id === "place") return kind === "right" ? tr("rPlace") : kind === "ans" ? tr("aPlace", { s: ns(r.s), t: ns(r.t) }) : tr("mPlace");
    if (id === "walk") return tr("rWalk", { e: sumEq(r) });
    if (id === "order") return kind === "right" ? tr("rOrder", { e: chainOf(r.vals) }) : kind === "ans" ? tr("aOrder") : tr("mOrder");
    return kind === "right" ? tr("rPick", { n: ns(minOf(r.vals)) }) : kind === "ans" ? tr("aPick") : tr("mPick");
  },
  hints: function (r, id) {
    if (id === "pred") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "place") return [tr("hL1", { a: ns(r.s) }), tr("hL2", { a: ns(r.s) }), tr("hL3", { b: ns(r.t) })];
    if (id === "walk") return [tr("hW1"), tr("hP2"), tr("hW3")];
    if (id === "order") return [tr("hO1"), tr("hO2"), tr("hO3")];
    return [tr("hK1"), tr("hK2")];
  },
  working: function (r) {
    if (r.k === "order") return [tr("wO1", { l: chainOf(r.vals) }), tr("wO2")];
    return [tr("w1", { a: ns(r.s), b: ns(r.t), n: Math.abs(mvOf(r)), d: dirW(r) }), tr("w2", { m: sgn(mvOf(r)), e: sumEq(r) })];
  },
  snap: function (r, w, id) {
    if (r.k === "order") return { cardIndex: S.i, chipPositions: w.pos.slice(), answer: S.closed ? ns(minOf(r.vals)) : null };
    return { cardIndex: S.i, start: w.s, target: w.t, movement: entryVal(w), answer: S.closed ? mvOf(r) : null };
  },
  solve: function (r, id, w) {
    if (id === "pred") { var m = mvOf(r); w.dg = String(Math.abs(m)); w.neg = m < 0; }
    if (id === "place") { w.s = r.s; w.t = r.t; }
    if (id === "walk") { w.wd = true; w.wt0 = 1; }
    if (id === "order") { w.pos = r.vals.slice(); w.bad = []; w.dr = null; }
  },
  wrong: function (r, id, w) {
    if (id === "pred") { var m = mvOf(r); w.dg = String(Math.abs(m)); w.neg = !(m < 0); }
    if (id === "place") { w.s = r.t; w.t = r.s; }
    if (id === "order") { w.pos = [r.vals[1], r.vals[0], r.vals[2], r.vals[3]]; w.dr = null; }
  },
  introArt: function (g, x, y, w, h) {
    var i, cy = y + h / 2 + 20, x0 = x + 40, p = (w - 80) / 20;
    gline(g, [x0 - 10, cy], [x0 + 20 * p + 10, cy], C.ink, 6);
    for (i = 0; i <= 20; i++) el("line", { x1: x0 + i * p, y1: cy - 10, x2: x0 + i * p, y2: cy + 10, stroke: i === 10 ? C.warmDark : C.ink, "stroke-width": i === 10 ? 8 : 3 }, g);
    walkerDraw(g, x0 + 13 * p, cy - 4, 1, 0);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), i;
    if (id === "place") {
      if (kind === "down" && (name === "start" || name === "target")) { w.dr = name; w.off = nx(name === "start" ? w.s : w.t) - x; }
      else if (kind === "move" && w.dr) setHandle(w, w.dr, x);
      else if (kind === "up" || kind === "cancel") { if (kind === "up" && w.dr) { var other = w.dr === "start" ? w.t : w.s; if (sn(x + w.off) === other) softMiss(tr("mSame")); else setHandle(w, w.dr, x); } w.dr = null; }
    } else if (id === "order") {
      if (kind === "down" && /^c[0-3]$/.test(name)) { w.dr = +name.slice(1); w.dx = x; w.dy = y; w.bad = []; }
      else if (kind === "move" && w.dr != null) { w.dx = x; w.dy = y; }
      else if ((kind === "up" || kind === "cancel") && w.dr != null) {
        i = w.dr; w.dr = null;
        if (kind === "up" && y < NL.y + 70) {
          var v = sn(x);
          if (w.pos.some(function (p, k) { return k !== i && p === v; })) { w.pos[i] = null; softMiss(tr("mTaken")); }
          else { w.pos[i] = v; sfx.pop(); }
        } else w.pos[i] = null;
      }
    }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId();
    setGeo(bw); NL.bh = bh; NL.bw = bw; drawBackdrop(g, bw, bh, sd);
    if (r.k === "order") drawOrderRound(g, bw, bh, r, w, id); else drawWalkRound(g, bw, bh, r, w, id);
  },
  geo: function () { return { x0: NL.x0, pitch: NL.pitch, y: NL.y, s: S.w.s, t: S.w.t, pos: S.w.pos, bh: NL.bh, bw: NL.bw }; },
  pillKeys: { sPred: 0, sPlace: 0, sWalk: 0, sOrder: 0, sPick: 0, rPred: { m: "−6" }, rPlace: 0, rWalk: { e: "−4 + (−5) = −9" }, rOrder: { e: "−8 < −3 < 0 < 4" }, rPick: { n: "−8" },
    mLen: { n: 6, d: "left" }, mPlace: 0, mOrder: 0, mPick: 0, mTaken: 0, mSame: 0, aPred: { d: "left", m: "−6" }, aPlace: { s: "−7", t: 2 }, aOrder: 0, aPick: 0,
    hP1: 0, hP2: 0, hP3: 0, hL1: { a: "−7" }, hL2: { a: "−7" }, hL3: { b: "−9" }, hW1: 0, hW3: 0, hO1: 0, hO2: 0, hO3: 0, hK1: 0, hK2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "number_line_walker" });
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
