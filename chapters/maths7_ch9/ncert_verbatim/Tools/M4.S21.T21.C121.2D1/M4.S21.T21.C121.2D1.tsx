// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_fold_the_isosceles.html ("Fold the Isosceles", M4.S21.T21.C121.2D1; the HTML's own id was class7_ch9_fold_the_isosceles).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S21.T21.C121.2D1';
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
  .np-bob{transform-box:fill-box;transform-origin:center bottom;animation:npBob 1.8s ease-in-out infinite}
  @keyframes npBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
  .np-halo{animation:npHalo 1.2s ease-in-out 3 both}
  @keyframes npHalo{0%,100%{opacity:.25}50%{opacity:.95}}
  @media (prefers-reduced-motion:reduce){.np-shake,.np-pop,.np-lay,.np-drop,.np-fold,.np-fade,.np-fadeout,.np-slide,.np-crease,.np-glow,.np-cardin{animation:none}.np-ring,.np-spark,.np-confetti,.np-draw{display:none}.np-halo{animation:none;opacity:.7}.np-bob{animation:none}}
`;

type Lang = 'en' | 'hi' | 'gu';
const normLang = (l: any): Lang => (l === 'hi' || l === 'gu' ? l : 'en');

// the HTML's markup minus #lang; no children are ever rendered into #scene / #ui by React (the engine draws them),
// and the memo keeps React from ever reconciling them
const Stage = React.memo(function Stage() {
  return (
    <div id="vroot">
      <div id="wrap">
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Fold the Isosceles board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Fold the Isosceles"></svg>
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
/* Fold the Isosceles · M4.S21.T21.C121.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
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
var TOOL_ID = "M4.S21.T21.C121.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  txt(parent, m[1], cx, cy - size * 0.27, { anchor: "middle", fill: fill }).setAttribute("font-size", size);   /* air above the bar: at -0.12 / 0.88 the two glyph boxes overlapped (qa OVERLAP "4" x "10") */
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3, size * 0.07), "stroke-linecap": "round" }, parent);
  txt(parent, m[2], cx, cy + size * 1.0, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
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
function choose(v) { if (S.closed || !isPick(stepId())) return; S.chosen = v; sfx.tick(); R.lastAct = now(); if (ENG.onChoose) ENG.onChoose(v); invalidate(); }   /* ENG.onChoose: an opt-in hook (a pick that submits itself) */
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
var SAVE_KEY = "c7ch9:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
  o = o || {}; var leg = o.leg || 330, d = dist(P, Q), m = midP(P, Q), hgt = o.hgt != null ? o.hgt : Math.max(60, Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * (o.view || 0.5));
  /* o.up = the unit direction the hinge stands off the chord (default straight up the screen). Straight up is wrong for a VERTICAL chord: the hinge lands on the
     chord's own line and both legs overlap into one stick, so a tool that measures a steep chord passes the side (the perpendicular to PQ) and, optionally, o.hgt. */
  var up = o.up || [0, -1], H = [m[0] + up[0] * hgt, m[1] + up[1] * hgt];
  var cg = grp(g, { "pointer-events": "none" }), steel = "#8794A6", hi = "#E3EAF2", dark = "#4A5A70";
  function legLine(a, b, extra) { gline(cg, a, b, dark, 17); gline(cg, a, b, steel, 12); gline(cg, a, b, hi, 4); }
  /* shadow of the head on the sheet */
  gline(cg, [P[0] + 8, P[1] + 8], [Q[0] + 8, Q[1] + 8], "#1D2330", 7).setAttribute("opacity", 0.10);   /* the shadow of the span on the sheet */
  legLine(H, P); legLine(H, Q);
  var uQ = unitP(subP(Q, H));
  if (o.up) { var uN = unitP(subP(P, H)), nN = [-uN[1], uN[0]], bN = subP(P, mulP(uN, 40)); el("path", { d: pathOf([addP(bN, mulP(nN, 9)), P, subP(bN, mulP(nN, 9))]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg); }   /* the needle, along its own leg */
  else el("path", { d: pathOf([[P[0] - 8, P[1] - 36], P, [P[0] + 8, P[1] - 36]]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg);   /* the needle */
  var tipLen = 46, a2 = addP(Q, mulP(uQ, -tipLen)), pencilCol = o.pencil || C.purple;
  gline(cg, a2, Q, "#F6E9D0", 15); gline(cg, addP(Q, mulP(uQ, -16)), Q, pencilCol, 13);   /* pencil: wood then lead */
  el("circle", { cx: Q[0], cy: Q[1], r: 6, fill: "#2B2F3A" }, cg);
  gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], dark, 12); gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], steel, 8);   /* the stem and its knob */
  el("circle", { cx: H[0] + up[0] * 46, cy: H[1] + up[1] * 46, r: 15, fill: steel, stroke: dark, "stroke-width": 3 }, cg);
  el("circle", { cx: H[0], cy: H[1], r: 15, fill: hi, stroke: dark, "stroke-width": 4 }, cg);
  return H;
}
function pencilHandle(g, Q, name, on) {   /* the grab target on the pencil end of the compass */
  var h = grp(g, { "data-drag": name }); el("circle", { cx: Q[0], cy: Q[1], r: 40, fill: "transparent" }, h);
  if (on) el("circle", { cx: Q[0], cy: Q[1], r: 24, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h); return h;
}

/* ---- where a compass reads best. A compass measuring a chord PQ lies on the sheet with its hinge standing off the chord; straight up the screen is wrong for a steep chord (see compassDraw),
        so hingeFor() picks the side of PQ AWAY from the vertex V (it never lands on the figure), lowers the hinge to the room that side has, and only when there is none uses the other side.
        lim = the sheet {L, R, T, B}. Returns the options for compassDraw. chipSpotFor() finds a place for the opening's readout chip beside the knob, never on it. ---- */
function roomAlong(P, ang, lim) {   /* the distance from P to the edge of the sheet along ang (degrees) */
  var c = Math.cos(ang * D2R), s = Math.sin(ang * D2R), t = 1e9;
  if (c > 1e-6) t = Math.min(t, (lim.R - P[0]) / c); else if (c < -1e-6) t = Math.min(t, (lim.L - P[0]) / c);
  if (s > 1e-6) t = Math.min(t, (lim.B - P[1]) / s); else if (s < -1e-6) t = Math.min(t, (lim.T - P[1]) / s);
  return Math.max(t, 0);
}
function hingeFor(P, Q, V, lim) {
  var d = dist(P, Q), u = unitP(subP(Q, P)), n = [-u[1], u[0]], m = midP(P, Q), leg = Math.max(d * 1.25, 190), hgt0 = Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * 0.85;
  if (dotP(n, subP(m, V)) < 0) n = mulP(n, -1);
  function room(v) { return roomAlong(m, angOf([0, 0], v), lim) - 72; }   /* the knob and its stem need ~72 beyond the hinge */
  var rA = room(n), rB = room(mulP(n, -1));
  if (rA < Math.max(0.45 * d, 70) && rB > rA) { n = mulP(n, -1); rA = rB; }
  return { up: n, hgt: Math.max(Math.min(hgt0, rA), 40), leg: leg };
}
function chipSpotFor(H, up, cw, lim) {
  var tries = [0, 60, -60, 110, -110, 180], i, v, c;
  for (i = 0; i < tries.length; i++) {
    v = rotP(up, tries[i]); c = addP(H, mulP(v, 61 + 18 + Math.abs(v[0]) * cw + Math.abs(v[1]) * 24));
    if (c[0] - cw >= lim.L && c[0] + cw <= lim.R && c[1] - 24 >= lim.T && c[1] + 24 <= lim.B) return c;
  }
  return [clampN(H[0], lim.L + cw, lim.R - cw), clampN(H[1] + 90, lim.T + 26, lim.B - 26)];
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
// TITLE: Fold the Isosceles
// KEY: fold_the_isosceles
// PICS: hero_fold

/* NCERT Ganita Prakash Grade 7 ch 9 (Geometric Twins): the base angles of an isosceles triangle, and the angles of an equilateral triangle.
   Learning object: a PAPER TRIANGLE. Verbs: drag the top corner down to make the altitude, fold along it (drag the flap corner over, or tap it), tap sides, drag angle pieces onto a straight line. No buttons on the board:
   every verb is a drag or a tap on the figure itself (Check is the shell's), so each step's figure gets the whole sheet and is scaled to itself.
   Stage 1 = isosceles (rounds 1-4), Stage 2 = equilateral (rounds 5-6): consecutive stages of one sequence, no mode selector. Every figure is computed from the coordinates. */
Object.assign(STR, {
  title: ["Fold the Isosceles", "समद्विबाहु को मोड़ो", "સમદ્વિબાજુને વાળો"],
  blurb: ["Fold a paper triangle. See what matches.", "कागज़ का त्रिभुज मोड़ो। देखो क्या मेल खाता है।", "કાગળનો ત્રિકોણ વાળો. શું મેળ ખાય છે તે જુઓ."],
  finishTitle: ["Folds that show equal angles", "मोड़ से बराबर कोण दिखे", "વાળવાથી સરખા ખૂણા દેખાયા"],
  sg1: ["Stage 1 · Isosceles", "चरण 1 · समद्विबाहु", "તબક્કો 1 · સમદ્વિબાજુ"],
  sg2: ["Stage 2 · Equilateral", "चरण 2 · समबाहु", "તબક્કો 2 · સમબાજુ"],
  tCrease: ["Pull the top corner down to the base at a right angle.", "ऊपर के कोने को आधार तक समकोण पर खींचो।", "ઉપરના ખૂણાને પાયા સુધી કાટખૂણે ખેંચો."],
  tFold: ["Fold the paper along the crease.", "कागज़ को तह पर मोड़ो।", "કાગળને ગડી પર વાળો."],
  tFoldC: ["Tap a corner, then fold. Try all three.", "एक कोना छुओ, फिर मोड़ो। तीनों आज़माओ।", "એક ખૂણો ટેપ કરો, પછી વાળો. ત્રણેય અજમાવો."],
  tSides: ["Tap each side to measure it.", "हर भुजा को छूकर नापो।", "દરેક બાજુ ટેપ કરીને માપો."],
  tJoin: ["Drag the three corners onto the straight line.", "तीनों कोनों को सीधी रेखा पर खींचो।", "ત્રણેય ખૂણા સીધી રેખા પર ખેંચો."],
  pEq: ["How do the two bottom angles compare?", "नीचे के दोनों कोण कैसे हैं?", "નીચેના બંને ખૂણા કેવા છે?"],
  pRHS: ["Which rule makes the two halves twins?", "कौन-सा नियम दोनों भागों को जुड़वाँ बनाता है?", "કયો નિયમ બંને ભાગને જોડિયાં બનાવે છે?"],
  pVal: ["How big is each bottom angle?", "नीचे का हर कोण कितना बड़ा है?", "નીચેનો દરેક ખૂણો કેટલો મોટો છે?"],
  pFix: ["It never folds onto itself. What is missing?", "यह कभी खुद पर नहीं मुड़ता। क्या कमी है?", "તે ક્યારેય પોતાના પર વળતો નથી. શું ખૂટે છે?"],
  pAll: ["How do the three angles compare?", "तीनों कोण कैसे हैं?", "ત્રણેય ખૂણા કેવા છે?"],
  pEach: ["The angles add up to 180°. How big is each?", "कोणों का योग 180° है। हर कोण कितना है?", "ખૂણાઓનો સરવાળો 180° છે. દરેક ખૂણો કેટલો?"],
  oEq: ["Equal", "बराबर", "સરખા"], oLeft: ["Left is bigger", "बायाँ बड़ा है", "ડાબો મોટો છે"], oRight: ["Right is bigger", "दायाँ बड़ा है", "જમણો મોટો છે"],
  oTwo: ["Two equal sides", "दो बराबर भुजाएँ", "બે સરખી બાજુ"], oBig: ["A bigger triangle", "बड़ा त्रिभुज", "મોટો ત્રિકોણ"], oRA: ["A right angle", "एक समकोण", "એક કાટખૂણો"],
  oAll3: ["All three equal", "तीनों बराबर", "ત્રણેય સરખા"], oTwoEq: ["Two are equal", "दो बराबर", "બે સરખા"], oDiff: ["All different", "सब अलग", "બધા જુદા"],
  cTried: ["Corners: {n} of 3", "कोने: 3 में से {n}", "ખૂણા: 3 માંથી {n}"],
  cSides: ["Sides: {n} of 3", "भुजाएँ: 3 में से {n}", "બાજુ: 3 માંથી {n}"],
  cPieces: ["Pieces: {n} of 3", "टुकड़े: 3 में से {n}", "ટુકડા: 3 માંથી {n}"],
  sayCrease: ["Drag the dot down to the base.", "बिंदु को नीचे आधार तक खींचो।", "બિંદુને નીચે પાયા સુધી ખેંચો."],
  sayFold: ["Drag the corner over the crease.", "कोने को तह के पार खींचो।", "ખૂણાને ગડીની પાર ખેંચો."],
  sayFoldC: ["Tap a corner to start a crease.", "तह के लिए एक कोना छुओ।", "ગડી માટે એક ખૂણો ટેપ કરો."],
  saySides: ["Tap a side to see its length.", "भुजा छुओ, लंबाई दिखेगी।", "બાજુ ટેપ કરો, લંબાઈ દેખાશે."],
  sayJoin: ["Drag a corner piece to the line.", "कोने का टुकड़ा रेखा पर खींचो।", "ખૂણાનો ટુકડો રેખા પર ખેંચો."],
  sayPick: ["Look at the paper. Pick an answer.", "कागज़ को देखो। उत्तर चुनो।", "કાગળ જુઓ. જવાબ પસંદ કરો."],
  mAng: ["That crease meets the base at {a}°.", "यह तह आधार से {a}° पर मिलती है।", "આ ગડી પાયાને {a}° એ મળે છે."],
  mDrop: ["Keep going. Drag it to the base.", "आगे खींचो। आधार तक ले जाओ।", "આગળ ખેંચો. પાયા સુધી લઈ જાઓ."],
  mLand: ["Landed! Every point on its partner.", "ठीक बैठा! हर बिंदु अपने जोड़े पर।", "બરાબર બેઠું! દરેક બિંદુ પોતાના જોડે."],
  cHang: ["Off by {d} cm", "{d} सेमी का अंतर", "{d} સેમીનો તફાવત"],
  mHang: ["It does not land. Off by {d} cm.", "यह मेल नहीं खाता। {d} सेमी का अंतर।", "તે મેળ ખાતું નથી. {d} સેમીનો તફાવત."],
  mSide: ["This side is {d} cm.", "यह भुजा {d} सेमी है।", "આ બાજુ {d} સેમી છે."],
  mSides3: ["All three sides are {d} cm.", "तीनों भुजाएँ {d} सेमी की हैं।", "ત્રણેય બાજુ {d} સેમીની છે."],
  mJoin: ["That fits. {n} of 3 placed.", "ठीक बैठा। 3 में से {n} लगे।", "બરાબર બેઠું. 3 માંથી {n} મૂકાયા."],
  mAway: ["Drop the piece on the half circle.", "टुकड़ा अर्धवृत्त पर छोड़ो।", "ટુકડો અર્ધવર્તુળ પર છોડો."],
  rCrease: ["Right angle. That is the altitude.", "समकोण। यही ऊँचाई है।", "કાટખૂણો. આ જ ઊંચાઈ છે."],
  rFold: ["The two halves land exactly.", "दोनों भाग ठीक एक-दूसरे पर बैठे।", "બંને ભાગ બરાબર એકબીજા પર બેઠા."],
  rFoldNo: ["No fold lands. All three are off.", "कोई मोड़ मेल नहीं खाता। तीनों में अंतर है।", "કોઈ ગડી મેળ ખાતી નથી. ત્રણેયમાં તફાવત છે."],
  rFoldAll: ["All three folds land!", "तीनों मोड़ ठीक बैठे!", "ત્રણેય ગડી બરાબર બેઠી!"],
  rSides: ["All three sides are equal!", "तीनों भुजाएँ बराबर हैं!", "ત્રણેય બાજુ સરખી છે!"],
  rJoin: ["A straight line: 180° in all.", "सीधी रेखा: कुल 180°।", "સીધી રેખા: કુલ 180°."],
  rPick: ["Right! That matches the paper.", "सही! यह कागज़ से मेल खाता है।", "સાચું! તે કાગળ સાથે મેળ ખાય છે."],
  missCrease: ["Not square to the base. Try again.", "आधार से समकोण नहीं। फिर कोशिश करो।", "પાયાને કાટખૂણે નથી. ફરી પ્રયત્ન કરો."],
  missPick: ["Look at the paper again.", "कागज़ को फिर से देखो।", "કાગળ ફરી જુઓ."],
  ansCrease: ["Here is the crease at 90°.", "यह रही 90° की तह।", "આ રહી 90° ની ગડી."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hCr1: ["Find the top corner. It has a dot.", "ऊपर का कोना ढूँढो। उसपर बिंदु है।", "ઉપરનો ખૂણો શોધો. તેના પર બિંદુ છે."],
  hCr2: ["Pull that dot down to the base.", "उस बिंदु को नीचे आधार तक खींचो।", "તે બિંદુને નીચે પાયા સુધી ખેંચો."],
  hCr3: ["Slide along the base until it is 90°.", "आधार पर सरकाओ जब तक 90° न हो।", "90° ન થાય ત્યાં સુધી પાયા પર સરકાવો."],
  hFo1: ["The crease cuts the paper in two.", "तह कागज़ को दो भागों में बाँटती है।", "ગડી કાગળને બે ભાગમાં વહેંચે છે."],
  hFo2: ["Fold one half over the other.", "एक भाग को दूसरे पर मोड़ो।", "એક ભાગને બીજા પર વાળો."],
  hFo3: ["Drag the corner over. Or tap it.", "कोना खींचकर ले जाओ। या उसे छुओ।", "ખૂણો ખેંચી લઈ જાઓ. અથવા તેને ટેપ કરો."],
  hFc1: ["Any corner can start a crease.", "कोई भी कोना तह शुरू कर सकता है।", "કોઈ પણ ખૂણો ગડી શરૂ કરી શકે."],
  hFc2: ["Tap one corner. A crease appears.", "एक कोना छुओ। तह दिखेगी।", "એક ખૂણો ટેપ કરો. ગડી દેખાશે."],
  hFc3: ["Fold it. Then tap another corner.", "मोड़ो। फिर दूसरा कोना छुओ।", "વાળો. પછી બીજો ખૂણો ટેપ કરો."],
  hSi1: ["Equal sides have the same length.", "बराबर भुजाओं की लंबाई एक-सी होती है।", "સરખી બાજુની લંબાઈ એકસરખી હોય છે."],
  hSi2: ["Tap one side at a time.", "एक-एक भुजा छुओ।", "એક-એક બાજુ ટેપ કરો."],
  hSi3: ["Tap all three. Compare the lengths.", "तीनों छुओ। लंबाइयाँ मिलाओ।", "ત્રણેય ટેપ કરો. લંબાઈ સરખાવો."],
  hJo1: ["Each piece is one angle of the triangle.", "हर टुकड़ा त्रिभुज का एक कोण है।", "દરેક ટુકડો ત્રિકોણનો એક ખૂણો છે."],
  hJo2: ["Place them side by side at the dot.", "उन्हें बिंदु पर साथ-साथ रखो।", "તેમને બિંદુ પર બાજુ બાજુમાં મૂકો."],
  hJo3: ["Drag one piece at a time to the line.", "एक-एक टुकड़ा रेखा तक खींचो।", "એક-એક ટુકડો રેખા સુધી ખેંચો."],
  hEq1: ["Look at the two bottom angles.", "नीचे के दोनों कोणों को देखो।", "નીચેના બંને ખૂણા જુઓ."],
  hEq2: ["What did the fold do to them?", "मोड़ ने उनके साथ क्या किया?", "વાળવાથી તેમનું શું થયું?"],
  hEq3: ["One angle landed exactly on the other.", "एक कोण ठीक दूसरे पर बैठ गया।", "એક ખૂણો બરાબર બીજા પર બેઠો."],
  hRH1: ["Each half has a square corner.", "हर भाग में एक समकोण है।", "દરેક ભાગમાં એક કાટખૂણો છે."],
  hRH2: ["Compare the two hypotenuses.", "दोनों कर्णों की तुलना करो।", "બંને કર્ણની સરખામણી કરો."],
  hRH3: ["Right angle + hypotenuse + one side.", "समकोण + कर्ण + एक भुजा।", "કાટખૂણો + કર્ણ + એક બાજુ."],
  hVa1: ["The fold cuts the top angle in half.", "मोड़ ऊपर के कोण को आधा करता है।", "વાળવાથી ઉપરનો ખૂણો અડધો થાય છે."],
  hVa2: ["A triangle's angles add up to 180°.", "त्रिभुज के कोणों का योग 180° होता है।", "ત્રિકોણના ખૂણાનો સરવાળો 180° હોય છે."],
  hVa3: ["In one half: 90° + {a}° + the base angle.", "एक भाग में: 90° + {a}° + आधार कोण।", "એક ભાગમાં: 90° + {a}° + પાયાનો ખૂણો."],
  hFx1: ["Did any fold land exactly?", "क्या कोई मोड़ ठीक बैठा?", "શું કોઈ ગડી બરાબર બેઠી?"],
  hFx2: ["Remember the triangle that did fold.", "वह त्रिभुज याद करो जो मुड़ा था।", "જે ત્રિકોણ વળ્યો હતો તે યાદ કરો."],
  hFx3: ["It had two sides that matched.", "उसकी दो भुजाएँ मेल खाती थीं।", "તેની બે બાજુ મેળ ખાતી હતી."],
  hAl1: ["Compare the arcs in the corners.", "कोनों के चापों की तुलना करो।", "ખૂણાના ચાપ સરખાવો."],
  hAl2: ["Each fold matched two angles.", "हर मोड़ ने दो कोण मिलाए।", "દરેક ગડીએ બે ખૂણા મેળવ્યા."],
  hAl3: ["Three folds link all three angles.", "तीन मोड़ तीनों कोणों को जोड़ते हैं।", "ત્રણ ગડી ત્રણેય ખૂણાને જોડે છે."],
  hEa1: ["The straight line shows 180°.", "सीधी रेखा 180° दिखाती है।", "સીધી રેખા 180° બતાવે છે."],
  hEa2: ["The three pieces are the same size.", "तीनों टुकड़े एक-जैसे हैं।", "ત્રણેય ટુકડા સરખા છે."],
  hEa3: ["Share 180° equally among three.", "180° को तीन बराबर भागों में बाँटो।", "180° ને ત્રણ સરખા ભાગમાં વહેંચો."],
  wEq1: ["The fold lands, so the two bottom angles match.", "मोड़ ठीक बैठता है, इसलिए नीचे के दोनों कोण बराबर हैं।", "ગડી બરાબર બેસે છે, તેથી નીચેના બંને ખૂણા સરખા છે."],
  wEq2: ["In an isosceles triangle the base angles are equal.", "समद्विबाहु त्रिभुज में आधार कोण बराबर होते हैं।", "સમદ્વિબાજુ ત્રિકોણમાં પાયાના ખૂણા સરખા હોય છે."],
  wRH1: ["Each half has a right angle (R).", "हर भाग में एक समकोण (R) है।", "દરેક ભાગમાં એક કાટખૂણો (R) છે."],
  wRH2: ["The hypotenuses (H) and the shared side (S) match: RHS.", "कर्ण (H) और उभयनिष्ठ भुजा (S) बराबर हैं: RHS।", "કર્ણ (H) અને સામાન્ય બાજુ (S) સરખી છે: RHS."],
  wVa1: ["180° − {a}° = {b}° for the two bottom angles.", "दोनों निचले कोणों के लिए 180° − {a}° = {b}°।", "નીચેના બંને ખૂણા માટે 180° − {a}° = {b}°."],
  wVa2: ["The two are equal, so {b}° ÷ 2 = {c}° each.", "दोनों बराबर हैं, इसलिए {b}° ÷ 2 = {c}° हर एक।", "બંને સરખા છે, તેથી {b}° ÷ 2 = {c}° દરેક."],
  wFx1: ["A triangle folds onto itself only with two equal sides.", "त्रिभुज तभी खुद पर मुड़ता है जब दो भुजाएँ बराबर हों।", "ત્રિકોણ ત્યારે જ પોતાના પર વળે જ્યારે બે બાજુ સરખી હોય."],
  wFx2: ["This triangle has no equal sides.", "इस त्रिभुज की कोई भुजाएँ बराबर नहीं हैं।", "આ ત્રિકોણની કોઈ બાજુ સરખી નથી."],
  wAl1: ["Each fold matched two angles.", "हर मोड़ ने दो कोण मिलाए।", "દરેક ગડીએ બે ખૂણા મેળવ્યા."],
  wAl2: ["Three folds: all three angles are equal.", "तीन मोड़: तीनों कोण बराबर हैं।", "ત્રણ ગડી: ત્રણેય ખૂણા સરખા છે."],
  wEa1: ["Three equal angles add up to 180°.", "तीन बराबर कोणों का योग 180° है।", "ત્રણ સરખા ખૂણાનો સરવાળો 180° છે."],
  wEa2: ["180° ÷ 3 = 60° each.", "180° ÷ 3 = 60° हर एक।", "180° ÷ 3 = 60° દરેક."]
});

var FC = { front: "#7ED4C9", frontDk: "#1F8A82", back: "#FFCB5C", backDk: "#E08A00", crease: "#E0457B", ghost: "#8FBDB7", tick: "#1B3A5A", over: "#E8743B", piece: ["#E8806D", "#6FA8DC", "#8FCB7A"] };
var FI = { G: null, H: {} }, FOLD_MS = 1500, FQ = { eq: "pEq", rhs: "pRHS", val: "pVal", fix: "pFix", all: "pAll", each: "pEach" };
var FH = { eq: ["hEq1", "hEq2", "hEq3"], rhs: ["hRH1", "hRH2", "hRH3"], val: ["hVa1", "hVa2", "hVa3"], fix: ["hFx1", "hFx2", "hFx3"], all: ["hAl1", "hAl2", "hAl3"], each: ["hEa1", "hEa2", "hEa3"] };
var RR = [
  { st: 1, kind: "iso", steps: ["crease", "fold", "pick"], b: 6, h: 4, rot: 0, own: 1, pk: "eq", pos: 1, rhs: 1 },
  { st: 1, kind: "iso", steps: ["crease", "fold", "pick"], b: 8, h: 3, rot: -10, own: 1, pk: "rhs", pos: 2, twins: 1 },
  { st: 1, kind: "iso", steps: ["crease", "fold", "pick"], apex: 80, side: 7, rot: 12, own: 1, pk: "val", pos: 0, lab: 1, open: 1 },
  { st: 1, kind: "sca", steps: ["fold", "pick"], sides: [5, 6, 7], rot: 0, pk: "fix", pos: 1, open: 1 },
  { st: 2, kind: "equi", steps: ["sides", "fold", "pick"], side: 6, rot: 0, pk: "all", pos: 0, open: 1 },
  { st: 2, kind: "equi", steps: ["join", "pick"], side: 5, rot: 0, pk: "each", pos: 2 }
];

/* ---- the triangle (cm), then fitted to the sheet ---- */
function fiTri(r) {
  var m, s3 = Math.sqrt(3) / 2;
  if (r.kind === "iso") { var h = r.h, bb = r.b; if (r.apex) { var hf = r.apex / 2 * D2R; h = r.side * Math.cos(hf); bb = 2 * r.side * Math.sin(hf); } m = [[0, 0], [-bb / 2, h], [bb / 2, h]]; }
  else if (r.kind === "equi") m = [[0, 0], [-r.side / 2, r.side * s3], [r.side / 2, r.side * s3]];
  else { var c = r.sides[0], a = r.sides[1], b = r.sides[2], x = (c * c + a * a - b * b) / (2 * a), hh = Math.sqrt(c * c - x * x); m = [[-a / 2 + x, 0], [-a / 2, hh], [a / 2, hh]]; }
  return m.map(function (p) { return rotP(p, r.rot || 0); });
}
function fiAng(m, i) { var j = (i + 1) % 3, k = (i + 2) % 3; return Math.abs(angDiff(angOf(m[i], m[j]), angOf(m[i], m[k]))); }
function fiMirror(m) {   /* where each corner would land if the paper were folded along the crease from the corner before it: the far corner, reflected in the crease */
  return [0, 1, 2].map(function (v) { var V = m[v], F = footOf(V, m[(v + 1) % 3], m[(v + 2) % 3]), u = unitP(subP(F, V)), d = subP(m[(v + 2) % 3], V); return addP(V, subP(mulP(u, 2 * dotP(d, u)), d)); });
}
/* ONE scale per STEP, from the figure that step draws (the whole sheet is the figure's: no panel takes a side of it). The fold step of a triangle that does not fold
   onto itself also holds the corners that hang over the crease, so it is scaled to the triangle AND where they land. */
function fiGeo(r, id, ax, ay, aw, ah) {
  var m = fiTri(r), pts = m.slice(), x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  if (id === "fold" && r.kind !== "iso") pts = pts.concat(fiMirror(m));
  pts.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); });
  var mx = 96, mt = 62, mb = 80, k = Math.min((aw - 2 * mx) / (x1 - x0), (ah - mt - mb) / (y1 - y0), 150), cx = ax + aw / 2, cy = ay + mt + (ah - mt - mb) / 2;
  var P = m.map(function (p) { return [cx + (p[0] - (x0 + x1) / 2) * k, cy + (p[1] - (y0 + y1) / 2) * k]; });
  return { P: P, k: k, cen: [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], sx: ax, sy: ay, sw: aw, sh: ah };
}
/* the crease: from corner V to the foot F on the opposite side PQ; n = the unit normal towards the flap (the half holding Q) */
function fiCrease(r, w, P) {
  var v = w.v < 0 ? 0 : w.v, V = P[v], Pp = P[(v + 1) % 3], Q = P[(v + 2) % 3], F = r.own ? lerpP(Pp, Q, w.cd) : footOf(V, Pp, Q), u = unitP(subP(F, V)), n = [-u[1], u[0]];
  if (dotP(subP(Q, V), n) < 0) n = [u[1], -u[0]];
  return { V: V, P: Pp, Q: Q, F: F, u: u, n: n, v: v };
}
function fiFlap(c, X, phi) { var d = subP(X, c.V); return addP(c.V, addP(mulP(c.u, dotP(d, c.u)), mulP(c.n, dotP(d, c.n) * Math.cos(phi * D2R)))); }   /* the flap turns about the crease: its distance from the crease shrinks by cos(phi), and flips sign past 90 */
function fiPhi(w) { var a = w.anim; return a ? a.a0 + (a.a1 - a.a0) * ease((now() - a.t0) / a.ms) : w.fa; }
function fiTried(w) { return (w.tried[0] ? 1 : 0) + (w.tried[1] ? 1 : 0) + (w.tried[2] ? 1 : 0); }
function fiHalo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function fiBeside(m, cen, text, base) { var n = unitP(subP(m, cen)); return addP(m, mulP(n, Math.max(base, (measure(text, T.micro) / 2 + 20) * Math.abs(n[0]) + 24 * Math.abs(n[1]) + 18))); }   /* the chip's centre, out from a side far enough that the chip's own corner clears the line */
function fiOut(p, from, d) { var u = unitP(subP(p, from)); return [p[0] + u[0] * d, p[1] + u[1] * d]; }
function fiChip(g, G, x, y, text, o) { o = o || {}; var hw = measure(text, T.micro) / 2 + 20; return chip(g, clampN(x, G.sx + hw, G.sx + G.sw - hw), clampN(y, G.sy + 28, G.sy + G.sh - 28), text, o); }
function fiHandle(g, p, name, icon) {   /* a handle: a filled dot with an arrow on it, drawn LAST so nothing sits on top of the press; the press target is 104 units across (>= 44 px on the phone) */
  var h = grp(g, { "data-drag": name }); FI.H[name] = p;
  el("circle", { cx: p[0], cy: p[1], r: 28, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, h);
  if (icon) icon(h, p[0], p[1]); else el("circle", { cx: p[0], cy: p[1], r: 8, fill: "#fff" }, h);
  el("circle", { cx: p[0], cy: p[1], r: 52, fill: "transparent" }, h); return h;
}
function fiArrow(u) {   /* a white arrow along the unit direction u, for the middle of a handle */
  return function (g, cx, cy) { var n = [-u[1], u[0]], b = [cx + u[0] * 13, cy + u[1] * 13]; gline(g, [cx - u[0] * 13, cy - u[1] * 13], b, "#fff", 5); gline(g, b, [b[0] - u[0] * 10 + n[0] * 9, b[1] - u[1] * 10 + n[1] * 9], "#fff", 5); gline(g, b, [b[0] - u[0] * 10 - n[0] * 9, b[1] - u[1] * 10 - n[1] * 9], "#fff", 5); };
}
function fiMove(g, p) { var i, d, n; for (i = 0; i < 4; i++) { d = [Math.cos(i * Math.PI / 2), Math.sin(i * Math.PI / 2)]; n = [-d[1], d[0]]; var b = [p[0] + d[0] * 14, p[1] + d[1] * 14]; gline(g, p, b, "#5B6475", 4); gline(g, b, [b[0] - d[0] * 6 + n[0] * 5, b[1] - d[1] * 6 + n[1] * 5], "#5B6475", 4); gline(g, b, [b[0] - d[0] * 6 - n[0] * 5, b[1] - d[1] * 6 - n[1] * 5], "#5B6475", 4); } }   /* four arrows: it moves anywhere */
function fiTurn(g, cx, cy) { turnIcon(g, cx, cy, "#fff", true, 1); }
function fiFresh(w) { if (w.stale && S.pill.at === w.stale) say(stageSay()); w.stale = 0; }   /* the praise (or the shown answer) of the step before gives way to this step's instruction on the child's first action */
function fiSpot(G, hw, from, segs, keep) {   /* the nearest place to `from` for a chip hw wide that sits on no label, no handle, no chip and no line of the figure; segs = the lines, keep = boxes [cx, cy, halfW, halfH] */
  var cs = [], i, a, r, best = null, rings = [0, 66, 96, 130, 176, 230, 290, 360];
  for (r = 0; r < rings.length; r++) for (a = 0; a < 24; a++) cs.push([from[0] + rings[r] * Math.cos(a * Math.PI / 12), from[1] + rings[r] * Math.sin(a * Math.PI / 12)]);
  for (i = 0; i < cs.length; i++) {
    var x = clampN(cs[i][0], G.sx + hw, G.sx + G.sw - hw), y = clampN(cs[i][1], G.sy + 28, G.sy + G.sh - 28), bad = 0;
    keep.forEach(function (k) { if (Math.abs(k[0] - x) < k[2] + hw + 8 && Math.abs(k[1] - y) < k[3] + 32) bad = 1; });
    segs.forEach(function (sg) { var n = Math.ceil(dist(sg[0], sg[1]) / 12), q; for (q = 0; q <= n; q++) { var p = lerpP(sg[0], sg[1], q / n); if (Math.abs(p[0] - x) < hw + 6 && Math.abs(p[1] - y) < 30) bad = 1; } });
    if (!bad) return [x, y];
    if (!best) best = [x, y];
  }
  return best;
}
function fiStage(g, G, r, off) {   /* which stage, top left (top right, `off` units in from the edge, where the triangle stands at the left): named on the board so the task line stays one line and the figure keeps the height */
  var t = tr(r.st === 1 ? "sg1" : "sg2"), hw = measure(t, T.micro) / 2 + 20;
  fiChip(g, G, off == null ? G.sx + hw : G.sx + G.sw - off - hw, G.sy + 28, t, { fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
}
function fiCount(g, G, text) { var hw = measure(text, T.micro) / 2 + 20; fiChip(g, G, G.sx + G.sw - hw, G.sy + 28, text); }   /* progress, top right: how many of the three are done (never a verdict) */
function fiSector(g, c, rad, a0, a1, fill, stroke, op, sw) {
  var p0 = polar(c, rad, a0), p1 = polar(c, rad, a1);
  return el("path", { d: "M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + "L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + "A" + rad.toFixed(1) + " " + rad.toFixed(1) + " 0 " + (Math.abs(a1 - a0) > 180 ? 1 : 0) + " " + (a1 >= a0 ? 1 : 0) + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + "Z", fill: fill, "fill-opacity": op == null ? 1 : op, stroke: stroke, "stroke-width": sw || 4, "stroke-linejoin": "round" }, g);
}
function fiWedge(g, c, p, q, rad, fill, stroke, op) { var a0 = angOf(c, p); return fiSector(g, c, rad, a0, a0 + angDiff(angOf(c, q), a0), fill, stroke, op); }

/* ---- fold: start an animation, finish it (landing is DECIDED by the numbers, not by the picture) ---- */
function fiStart(r, w, to) {
  if (w.anim) return;
  if (Math.abs(to - w.fa) < 1) { fiSettle(r, w, FI.G, to); return; }   /* a drag that already ended exactly there */
  var ms = Math.max(450, Math.abs(to - w.fa) / 180 * (to > w.fa ? FOLD_MS : 900));
  if (to > w.fa) w.land = null;
  w.anim = { t0: now(), a0: w.fa, a1: to, ms: ms }; sfx.fold(); tween(ms + 160);
}
function fiLanding(r, w, G) {
  var c = fiCrease(r, w, G.P), q = fiFlap(c, c.Q, 180), d = dist(q, c.P) / G.k;
  w.fa = 180; w.land = d <= 0.12; w.gap = d; w.landAt = now(); w.tried[c.v] = w.land ? 1 : 2;
  if (w.land) { w.landed = true; if (r.kind === "iso") w.rev = true; else { w.eq[(c.v + 1) % 3] = 1; w.eq[(c.v + 2) % 3] = 1; } sfx.ok(); say(tr("mLand"), "info"); }
  else { sfx.tick(); say(tr("mHang", { d: fmt(d, 1) }), "info"); }
}
function fiSettle(r, w, G, to) { w.anim = null; w.fa = to; if (to >= 179) fiLanding(r, w, G); else { w.fa = 0; w.land = null; if (!r.own) w.v = -1; } }
function fiTick(r, w, G) { var a = w.anim; if (a && now() - a.t0 >= a.ms) fiSettle(r, w, G, a.a1); }

/* ---- the paper itself ---- */
function fiPaper(g, r, w, G, id) {
  var late = null, P = G.P, k = G.k, cen = G.cen, phi = fiPhi(w), iso = r.kind === "iso", halves = iso ? S.si >= 1 : w.v >= 0, i;
  var c = halves ? fiCrease(r, w, P) : null, Qf = c ? fiFlap(c, c.Q, phi) : null, pos = P.slice(), qI = c ? (c.v + 2) % 3 : -1, pI = c ? (c.v + 1) % 3 : -1;
  if (c) pos[qI] = Qf;
  if (!halves) el("path", { d: pathOf(P), fill: FC.front, stroke: FC.frontDk, "stroke-width": 6, "stroke-linejoin": "round" }, g);
  else {
    if (phi > 3) el("path", { d: pathOf([c.V, c.F, c.Q]), fill: "none", stroke: FC.ghost, "stroke-width": 4, "stroke-dasharray": "3 12", "stroke-linecap": "round" }, g);
    el("path", { d: pathOf([c.V, c.P, c.F]), fill: FC.front, stroke: FC.frontDk, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    var back = phi > 90;
    if (phi > 6 && phi < 176) el("path", { d: pathOf([addP(c.V, [6, 11]), addP(c.F, [6, 11]), addP(Qf, [6, 11])]), fill: "#1D2330", "fill-opacity": 0.16 * Math.min(1, phi / 40) }, g);   /* the soft shadow of the lifted flap */
    el("path", { d: pathOf([c.V, c.F, Qf]), fill: back ? FC.back : FC.front, stroke: back ? FC.backDk : FC.frontDk, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    if (phi > 3 && phi < 177) el("path", { d: pathOf([c.V, c.F, Qf]), fill: "#1D2330", "fill-opacity": 0.09 * Math.sin(phi * D2R) }, g);
    if (phi >= 150) el("path", { d: pathOf([c.V, c.P, c.F]), fill: "none", stroke: FC.frontDk, "stroke-width": 3, "stroke-dasharray": "10 9" }, g);   /* the half underneath stays outlined, so the match can be seen */
    if (phi >= 179 && w.land === false) {   /* it hangs over: the mismatch is the triangle V, P, Q' - outlined and measured */
      el("path", { d: pathOf([c.V, c.P, Qf]), fill: "url(#fiHatch)", stroke: FC.over, "stroke-width": 5, "stroke-dasharray": "12 8", "stroke-linejoin": "round" }, g);
      var mid = midP(c.P, Qf);
      late = function () {   /* the size of the miss, beside the mismatch and clear of every letter, handle, chip and line */
        var tx = tr("cHang", { d: fmt(w.gap, 1) }), hw = measure(tx, T.micro) / 2 + 20, keep = [], j, hs = measure(tr(r.st === 1 ? "sg1" : "sg2"), T.micro) / 2 + 20, hc = measure(tr("cTried", { n: 3 }), T.micro) / 2 + 20;
        for (j = 0; j < 3; j++) { if (j === qI && phi > 3) continue; var lq = fiOut(P[j], cen, 48); keep.push([lq[0], lq[1], 22, 26]); }
        keep.push([Qf[0], Qf[1], 56, 56], [G.sx + hs, G.sy + 28, hs, 24], [G.sx + G.sw - hc, G.sy + 28, hc, 24]);
        var q = fiSpot(G, hw, mid, [[P[0], P[1]], [P[1], P[2]], [P[2], P[0]], [c.V, c.F], [c.V, Qf], [c.P, Qf]], keep);
        fiChip(g, G, q[0], q[1], tx, { fill: C.warmPale, stroke: FC.over });
      };
    }
    gline(g, c.V, c.F, FC.crease, 6, "14 12");
    rightAngleMark(g, c.F, c.V, c.P, 30, C.good); if (phi < 3) rightAngleMark(g, c.F, c.V, c.Q, 30, C.good);   /* before the fold: two right-angled triangles, a square at each */
    var fl = anim(w.landAt, 900);
    if (w.land && fl) el("path", { d: pathOf([c.V, c.P, c.F]), fill: "none", stroke: C.good, "stroke-width": 8, "stroke-linejoin": "round", class: "np-glow", style: fl }, g);
  }
  if (r.rhs && c && w.landed) {   /* the guided demonstration: right angle, hypotenuse, shared side - the three matching parts - and the rule's name */
    gline(g, c.V, c.P, C.accent, 9); equalTicks(g, c.V, c.F, 2, FC.tick); late = function () { var q = addP(midP(c.V, c.F), mulP(c.n, 118)); fiChip(g, G, q[0], q[1], "RHS", { fill: C.accentPale, stroke: C.accent, ink: C.accentDark }); };
  }
  /* equal-side ticks */
  var edges = [];
  if (iso) edges = [[0, 1], [2, 0]];
  else if (r.kind === "equi" && (r.steps[0] !== "sides" || S.si >= 1)) edges = [[0, 1], [1, 2], [2, 0]];
  else if (id === "sides") edges = [0, 1, 2].filter(function (e) { return w.sm[e]; }).map(function (e) { return [e, (e + 1) % 3]; });
  edges.forEach(function (e) { if (dist(pos[e[0]], pos[e[1]]) > 40) equalTicks(g, pos[e[0]], pos[e[1]], 1, FC.tick); });
  /* the angles the fold has shown to be equal (arcs); the folded flap's arc sits inside the arc beneath it */
  [0, 1, 2].forEach(function (i2) {
    var on = iso ? (w.rev && i2 > 0) : !!w.eq[i2]; if (!on) return;
    if (!c || phi < 3) fiWedge(g, P[i2], P[(i2 + 1) % 3], P[(i2 + 2) % 3], 62, C.purple, C.purple, 0.28);
    else if (i2 === qI) fiWedge(g, Qf, c.V, c.F, phi > 100 ? 56 : 62, C.purple, C.purple, 0.36);
    else if (i2 === pI) fiWedge(g, c.P, c.V, c.F, phi > 100 ? 84 : 62, C.purple, C.purple, 0.28);
  });
  if (iso && w.rev && S.si >= 1 && (r.pk !== "eq" || S.closed)) {   /* round 1 asks exactly this, so its chip waits until the question is answered */   /* the one result, in letters (no translation needed) */
    var M = midP(P[1], P[2]), o = fiOut(M, P[0], 58); fiChip(g, G, o[0], o[1], "∠B = ∠C", { fill: C.goodPale, stroke: C.good, ink: C.goodDark });
  }
  /* given values (round 3): the top angle and one equal side */
  if (r.lab && phi < 3) {
    fiWedge(g, P[0], P[1], P[2], 54, C.accent, C.accent, 0.2);
    var aq = fiOut(P[0], cen, 48), at = fmt(fiAng(fiTri(r), 0), 0) + "°", ap = [aq[0] + 34 + measure(at, T.micro) / 2 + 20, aq[1] + 2], sd = fiBeside(midP(P[0], P[1]), cen, cmS(dist(P[0], P[1]) / k), 56);   /* the given top angle sits beside its corner letter, clear of the crease that runs down the middle */
    fiChip(g, G, ap[0], ap[1], at, { fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
    fiChip(g, G, sd[0], sd[1], cmS(dist(P[0], P[1]) / k), { fill: "#fff", stroke: C.hair });
  }
  [0, 1, 2].forEach(function (i2) { if (i2 === qI && phi > 3) return; var q = fiOut(P[i2], cen, 48); fiHalo(txt(g, ["A", "B", "C"][i2], q[0], q[1] + 11, { size: "label", anchor: "middle", fill: C.ink })); });
  return { c: c, Qf: Qf, phi: phi, late: late };
}
function fiTwins(g, G, r, w) {   /* the two halves, drawn apart: each a right-angled triangle, with the three matching parts marked */
  var c = fiCrease(r, w, G.P), gap = 38, o1 = mulP(c.n, -gap), o2 = mulP(c.n, gap), h1 = [addP(c.V, o1), addP(c.P, o1), addP(c.F, o1)], h2 = [addP(c.V, o2), addP(c.Q, o2), addP(c.F, o2)];
  el("path", { d: pathOf(h1), fill: FC.front, stroke: FC.frontDk, "stroke-width": 6, "stroke-linejoin": "round" }, g);
  el("path", { d: pathOf(h2), fill: FC.back, stroke: FC.backDk, "stroke-width": 6, "stroke-linejoin": "round" }, g);
  rightAngleMark(g, h1[2], h1[0], h1[1], 30, C.good); rightAngleMark(g, h2[2], h2[0], h2[1], 30, C.good);
  equalTicks(g, h1[0], h1[1], 1, FC.tick); equalTicks(g, h2[0], h2[1], 1, FC.tick);   /* the slanted sides (hypotenuses) */
  equalTicks(g, h1[0], h1[2], 2, FC.tick); equalTicks(g, h2[0], h2[2], 2, FC.tick);   /* the shared side */
  gline(g, h1[0], h1[2], FC.crease, 5, "14 12"); gline(g, h2[0], h2[2], FC.crease, 5, "14 12");
}

/* ---- the three step kinds on the paper ---- */
function fiCreaseDraw(g, r, w, G) {
  var P = G.P, A0 = P[0], D = lerpP(P[1], P[2], w.cd), E = lerpP(A0, D, w.cs);
  if (w.cs > 0.02) gline(g, A0, E, FC.crease, 6, "14 12");
  if (w.cs >= 1) {   /* the child's own reading of the angle, in a plain chip: no square mark and no green while the step is open (that is Check's to say) */
    var o = fiOut(D, A0, 62);
    el("circle", { cx: D[0], cy: D[1], r: 10, fill: FC.crease, stroke: "#fff", "stroke-width": 3 }, g);
    fiChip(g, G, o[0], o[1], fmt(fiCreaseAng(G, w), 0) + "°");
  }
  return E;
}
function fiTF(G) { var B0 = G.P[1], C0 = G.P[2], F0 = footOf(G.P[0], B0, C0); return dotP(subP(F0, B0), subP(C0, B0)) / dotP(subP(C0, B0), subP(C0, B0)); }
function fiCreaseAng(G, w) { var D = lerpP(G.P[1], G.P[2], w.cd); return Math.abs(angDiff(angOf(D, G.P[0]), angOf(D, G.P[1]))); }   /* the angle the crease makes with the base, on the B side */
function fiCreaseTo(w, G, x, y) {   /* the crease follows the pointer, but its angle with the base snaps to 5 degrees: the foot sits h cot(angle) from the foot of the perpendicular */
  var P = G.P, A0 = P[0], B0 = P[1], C0 = P[2], F0 = footOf(A0, B0, C0), hh = dist(A0, F0), u = unitP(subP(F0, A0)), bc = subP(C0, B0), L = Math.sqrt(dotP(bc, bc)), ub = unitP(bc);
  var xF = dotP(subP(F0, B0), ub), th = Math.atan2(hh, dotP(subP([x, y], B0), ub) - xF) / D2R, s = clampN(dotP(subP([x, y], A0), u) / hh, 0, 1);
  th = clampN(Math.round(th / 5) * 5, 5, 175);
  w.cd = clampN((xF + hh / Math.tan(th * D2R)) / L, 0, 1); w.cs = s > 0.9 ? 1 : s;
}
function fiSideTap(r, w, G, x, y) {
  var P = G.P, best = -1, bd = 56, i;
  for (i = 0; i < 3; i++) { var a = P[i], b = P[(i + 1) % 3], t = clampN(dotP(subP([x, y], a), subP(b, a)) / dotP(subP(b, a), subP(b, a)), 0, 1), d = dist([x, y], lerpP(a, b, t)); if (d < bd) { bd = d; best = i; } }
  if (best < 0) return;
  w.sm[best] = 1; sfx.pop();
  var len = fmt(dist(P[best], P[(best + 1) % 3]) / G.k, 1);
  say(w.sm[0] && w.sm[1] && w.sm[2] ? tr("mSides3", { d: len }) : tr("mSide", { d: len }), "info");
}

/* ---- the piece puzzle (round 6): the three corners of the triangle laid side by side on a straight line ---- */
function fiJoinGeo(r, bw, bh, pick) {   /* the triangle and the half circle share the WHOLE sheet; the pair is scaled to the height this step has */
  var sx = 40, sy = 36, sw = bw - 80, sh = bh - 72, s3 = 0.8660254, gap = pick ? 70 : 130, mt = 62, mb = 56;
  var side = Math.min((sh - mt - mb) / s3, (sw - gap - 152) / 1.92), k = side / r.side, rad = Math.round(0.46 * side), gw = side + gap + 2 * rad + 72, left = sx + (sw - gw) / 2;
  var m = fiTri(r), x0 = Math.min(m[0][0], m[1][0], m[2][0]), y0 = Math.min(m[0][1], m[1][1], m[2][1]), x1 = Math.max(m[0][0], m[1][0], m[2][0]), y1 = Math.max(m[0][1], m[1][1], m[2][1]);
  var cx = left + side / 2, cy = sy + mt + (sh - mt - mb) / 2, P = m.map(function (p) { return [cx + (p[0] - (x0 + x1) / 2) * k, cy + (p[1] - (y0 + y1) / 2) * k]; });
  var ox = left + side + gap + 36 + rad;
  return { P: P, k: k, cen: [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3], sx: sx, sy: sy, sw: sw, sh: sh, rad: rad, O: [ox, cy + (rad - 70) / 2], m: m };
}
function fiAt(G, w, i) { var a = 180; [0, 1, 2].forEach(function (j) { if (w.pc[j] >= 0 && w.pc[j] < w.pc[i]) a += fiAng(G.m, j); }); return a; }   /* a placed piece lies against the ones placed before it */
function fiJoinDraw(g, r, w, G, id, pick) {
  var P = G.P, O = G.O, rad = G.rad, cen = G.cen, drag = id === "join" && !S.closed, i, placed = 0;
  w.pc.forEach(function (j) { if (j >= 0) placed++; });
  el("path", { d: pathOf(P), fill: FC.front, stroke: FC.frontDk, "stroke-width": 6, "stroke-linejoin": "round" }, g);
  [[0, 1], [1, 2], [2, 0]].forEach(function (e) { equalTicks(g, P[e[0]], P[e[1]], 1, FC.tick); });
  /* the straight line, the dot and one half disc: not cut into slots (three equal cuts would say each angle is a third of 180 before the question does) */
  fiSector(g, O, rad, 180, 360, "#fff", C.hair, 0.7, 3);
  gline(g, [O[0] - rad - 36, O[1]], [O[0] + rad + 36, O[1]], FC.tick, 7);
  /* each corner of the triangle as a coloured piece: at home, in the slot it was dropped in, or in the child's hand */
  var held = [];
  for (i = 0; i < 3; i++) {
    var al = fiAng(G.m, i), dir = angOf(P[i], cen);
    fiSector(g, P[i], rad, dir - al / 2, dir + al / 2, "none", "#fff", 1, 3).setAttribute("stroke-dasharray", "8 8");   /* where the piece was torn from */
    if (w.pc[i] >= 0) { var a0 = fiAt(G, w, i); fiSector(g, O, rad, a0, a0 + al, FC.piece[i], "#fff", 0.95, 4); } else held.push(i);
  }
  el("circle", { cx: O[0], cy: O[1], r: 11, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
  if (placed === 3 && pick) fiChip(g, G, O[0], O[1] + 58, "180°", { fill: C.goodPale, stroke: C.good, ink: C.goodDark });   /* the total only once the step has been checked (the next step is the question) */
  var ct = tr("cPieces", { n: placed });
  fiStage(g, G, r, id === "join" ? measure(ct, T.micro) + 40 + 14 : 0);   /* both chips on the right: the triangle stands at the left of this step */
  if (id === "join") fiCount(g, G, ct);
  [0, 1, 2].forEach(function (i2) { var q = fiOut(P[i2], cen, 46); fiHalo(txt(g, ["A", "B", "C"][i2], q[0], q[1] + 11, { size: "label", anchor: "middle", fill: C.ink })); });
  held.forEach(function (i2) {   /* the movable pieces go LAST */
    var al = fiAng(G.m, i2), dir = angOf(P[i2], cen), pd = w.pd[i2], ap = [P[i2][0] + pd[0], P[i2][1] + pd[1]], h = grp(g, drag ? { "data-drag": "w" + i2 } : {});
    fiSector(h, ap, rad, dir - al / 2, dir + al / 2, FC.piece[i2], "#fff", 0.96, 4);
    var cp = polar(ap, rad * 0.6, dir);
    if (drag) { FI.H["w" + i2] = cp; el("circle", { cx: cp[0], cy: cp[1], r: 24, fill: "#fff", "fill-opacity": 0.92, stroke: "#5B6475", "stroke-width": 4 }, h); fiMove(h, cp); }   /* a grip on every piece that can be dragged */
    el("circle", { cx: cp[0], cy: cp[1], r: 52, fill: "transparent" }, h);
  });
}
function fiJoinUp(w, G, i, x, y) {
  var pd = w.pd[i]; w.pd[i] = [0, 0];
  if (dist([x, y], G.O) > G.rad + 70) { say(tr("mAway"), "info"); return; }
  var n = 0; w.pc.forEach(function (j) { if (j >= 0) n++; });
  w.pc[i] = n; sfx.pop(); say(tr("mJoin", { n: n + 1 }), "info");   /* "A straight line: 180° in all" is Check's to say */
}

/* ---- the pick questions: the right answer is COMPUTED from the geometry ---- */
function fiPickOf(r) {
  var m = fiTri(r), ans, others, ap = fiAng(m, 0);
  if (r.pk === "eq") { ans = tr(Math.abs(fiAng(m, 1) - fiAng(m, 2)) < 0.5 ? "oEq" : "oLeft"); others = [tr("oLeft"), tr("oRight")]; }
  else if (r.pk === "rhs") { ans = "RHS"; others = ["SAS", "AAA"]; }
  else if (r.pk === "val") { ans = fmt(fiAng(m, 1), 0) + "°"; others = [fmt(ap / 2, 0) + "°", fmt(ap, 0) + "°", fmt(180 - ap, 0) + "°"]; }
  else if (r.pk === "fix") { ans = tr("oTwo"); others = [tr("oBig"), tr("oRA")]; }
  else if (r.pk === "all") { ans = tr(Math.abs(fiAng(m, 0) - fiAng(m, 1)) < 0.5 && Math.abs(fiAng(m, 1) - fiAng(m, 2)) < 0.5 ? "oAll3" : "oTwoEq"); others = [tr("oTwoEq"), tr("oDiff")]; }
  else { ans = fmt(fiAng(m, 0), 0) + "°"; others = ["90°", "45°", "30°"]; }
  others = others.filter(function (o) { return o !== ans; }); var opts = others.slice(); opts.splice(Math.min(r.pos, opts.length), 0, ans);
  return { ans: ans, opts: opts };
}
function fiAllWork(r) { var ap = fiAng(fiTri(r), 0); return { a: fmt(ap, 0), b: fmt(180 - ap, 0), c: fmt((180 - ap) / 2, 0) }; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { cd: 0.5, cs: 0, fa: 0, anim: null, v: r.own ? 0 : -1, tried: [0, 0, 0], landed: false, landAt: 0, land: null, gap: 0, eq: [0, 0, 0], sm: [0, 0, 0], pc: [-1, -1, -1], pd: [[0, 0], [0, 0], [0, 0]], drag: 0, g0: [0, 0], rev: false, stale: 0 }; },
  task: function (r, id) {
    if (isPick(id)) return tr(FQ[r.pk]);
    return tr(id === "crease" ? "tCrease" : id === "fold" ? (r.own ? "tFold" : "tFoldC") : id === "sides" ? "tSides" : "tJoin");
  },
  say: function (r, id) { return tr(id === "crease" ? "sayCrease" : id === "fold" ? (r.own ? "sayFold" : "sayFoldC") : id === "sides" ? "saySides" : id === "join" ? "sayJoin" : "sayPick"); },
  ready: function (r, id, w) {
    if (id === "crease") return w.cs >= 1;
    if (id === "fold") return r.own ? !!w.landed && !w.anim : fiTried(w) === 3 && !w.anim;
    if (id === "sides") return !!(w.sm[0] && w.sm[1] && w.sm[2]);
    if (id === "join") return w.pc.every(function (j) { return j >= 0; });
    return true;
  },
  judge: function (r, id, w) {
    if (id !== "crease" || !FI.G) return null;
    var a = fiCreaseAng(FI.G, w);
    return Math.abs(a - 90) < 2.5 ? null : { kind: "sq", a: fmt(a, 0) };
  },
  reveal: function (r, id, w) {
    if (id === "crease") { w.cd = FI.G ? fiTF(FI.G) : 0.5; w.cs = 1; }
    if (id === "fold") { var G = FI.G; w.anim = null; if (G) { w.v = w.v < 0 ? 0 : w.v; w.fa = 180; if (r.own) { w.landed = true; w.rev = true; } else { [0, 1, 2].forEach(function (v) { w.v = v; fiLanding(r, w, G); }); w.fa = 0; w.v = -1; w.land = null; } } }
    if (id === "sides") w.sm = [1, 1, 1];
    if (id === "join") w.pc = [0, 1, 2];
  },
  pick: function (r) { var p = fiPickOf(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return r.pk ? fiPickOf(r).ans : ""; },
  msg: function (r, id, kind) {
    if (id === "crease") return kind === "right" ? tr("rCrease") : kind === "ans" ? tr("ansCrease") : tr("missCrease");
    if (id === "fold") return tr(r.own ? "rFold" : r.kind === "sca" ? "rFoldNo" : "rFoldAll");
    if (id === "sides") return tr("rSides");
    if (id === "join") return tr("rJoin");
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    var n = id === "crease" ? ["hCr1", "hCr2", "hCr3"] : id === "fold" ? (r.own ? ["hFo1", "hFo2", "hFo3"] : ["hFc1", "hFc2", "hFc3"]) : id === "sides" ? ["hSi1", "hSi2", "hSi3"] : id === "join" ? ["hJo1", "hJo2", "hJo3"] : FH[r.pk];
    return n.map(function (k) { return tr(k, r.pk === "val" ? { a: fmt(fiAng(fiTri(r), 0) / 2, 0) } : null); });
  },
  working: function (r) {
    var k = { eq: ["wEq1", "wEq2"], rhs: ["wRH1", "wRH2"], val: ["wVa1", "wVa2"], fix: ["wFx1", "wFx2"], all: ["wAl1", "wAl2"], each: ["wEa1", "wEa2"] }[r.pk], x = r.pk === "val" ? fiAllWork(r) : null;
    return k.map(function (s) { return tr(s, x); });
  },
  snap: function (r, w, id) { return { foldAngle: Math.round(fiPhi(w)), landed: !!w.landed, creaseAtFoot: w.cs >= 1 && !!FI.G && Math.abs(w.cd - fiTF(FI.G)) < 0.05, cornersTried: fiTried(w), sidesMeasured: w.sm[0] + w.sm[1] + w.sm[2], piecesPlaced: w.pc.filter(function (j) { return j >= 0; }).length }; },
  solve: function (r, id, w) {
    if (id === "crease") this.reveal(r, id, w);
    if (id === "fold") { if (!w.anim && fiPhi(w) >= 179 && (r.own ? w.landed : fiTried(w) === 3)) return; this.reveal(r, id, w); }
    if (id === "sides" || id === "join") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) { if (id === "crease") { var tf = FI.G ? fiTF(FI.G) : 0.5; w.cd = tf > 0.5 ? tf - 0.25 : tf + 0.25; w.cs = 1; } },
  onStep: function (r, id, w) {
    w.anim = null; w.drag = 0; w.stale = S.pill.at;   /* the pill still holds the step before's praise (or shown answer): the first action replaces it */
    if (isPick(id) && r.open) { w.fa = 0; w.v = r.own ? 0 : -1; w.land = null; }
  },
  onChoose: function () { fiFresh(S.w); },
  introArt: function (g, x, y, w, h) { var a = [x + w / 2, y + 60], b = [x + w / 2 - 130, y + h - 60], c = [x + w / 2 + 130, y + h - 60]; el("path", { d: pathOf([a, b, c]), fill: FC.front, stroke: FC.frontDk, "stroke-width": 6, "stroke-linejoin": "round" }, g); gline(g, a, [a[0], b[1]], FC.crease, 6, "14 12"); },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), w = S.w, id = stepId(), G = FI.G; if (!G) return;
    if (kind === "down") fiFresh(w);
    if (id === "crease") {
      if (name !== "crease") return;
      if (kind === "down") w.drag = 1;
      else if (kind === "move" && w.drag) fiCreaseTo(w, G, x, y);
      else if (kind === "up" || kind === "cancel") {
        if (!w.drag) return; w.drag = 0;
        if (w.cs < 1) { if (moved) say(tr("mDrop"), "info"); return; }
        sfx.tick(); say(tr("mAng", { a: fmt(fiCreaseAng(G, w), 0) }), "info");   /* the reading, never "right": Check says that */
      }
    } else if (id === "fold") {
      if (/^c\d$/.test(name)) { if (kind === "up" && !moved && !w.anim) { w.v = +name.charAt(1); w.fa = 0; w.land = null; sfx.tick(); say(tr("sayFold")); } return; }
      if (name !== "flap" || w.anim) return;
      var c = fiCrease(r, w, G.P);
      if (kind === "down") w.drag = 1;
      else if (kind === "move" && w.drag) { var pp = dotP(subP([x, y], c.V), c.n), p0 = dotP(subP(c.Q, c.V), c.n); w.fa = Math.acos(clampN(pp / p0, -1, 1)) / D2R; w.land = null; }
      else if (kind === "up" || kind === "cancel") { if (!w.drag) return; w.drag = 0; fiStart(r, w, !moved ? (w.fa >= 90 ? 0 : 180) : (w.fa >= 100 ? 180 : 0)); if (!moved && w.fa < 1) w.fa = 0; }
    } else if (id === "sides") { if (kind === "up" && !moved && name === "") fiSideTap(r, w, G, x, y); }
    else if (id === "join") {
      var i = /^w\d$/.test(name) ? +name.charAt(1) : -1; if (i < 0 || w.pc[i] >= 0) return;
      if (kind === "down") { w.drag = i + 1; w.g0 = [x - G.P[i][0], y - G.P[i][1]]; }
      else if (kind === "move" && w.drag === i + 1) w.pd[i] = [x - G.P[i][0] - w.g0[0], y - G.P[i][1] - w.g0[1]];
      else if (kind === "up" || kind === "cancel") { if (w.drag !== i + 1) return; w.drag = 0; if (kind === "cancel") w.pd[i] = [0, 0]; else fiJoinUp(w, G, i, x, y); }
    }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), sx = 40, sy = 36, sw = bw - 80, sh = bh - 72, G, st;   /* the whole sheet: there is no panel */
    FI.H = {};
    if (r.steps[0] === "join") { G = fiJoinGeo(r, bw, bh, pick); FI.G = G; fiJoinDraw(g, r, w, G, id, pick); return; }
    G = fiGeo(r, id, sx, sy, sw, sh); FI.G = G; fiTick(r, w, G);
    var hp = el("pattern", { id: "fiHatch", patternUnits: "userSpaceOnUse", width: 18, height: 18, patternTransform: "rotate(45)" }, sd); el("rect", { width: 18, height: 18, fill: "#fff", "fill-opacity": 0.35 }, hp); el("line", { x1: 0, y1: 0, x2: 0, y2: 18, stroke: FC.over, "stroke-width": 6 }, hp);
    if (r.twins && pick) { fiTwins(g, G, r, w); }
    else {
      st = fiPaper(g, r, w, G, id);
      if (id === "sides") [0, 1, 2].forEach(function (e) {
        var a = G.P[e], b = G.P[(e + 1) % 3], mid = midP(a, b), o = fiBeside(mid, G.cen, cmS(dist(a, b) / G.k), 56);
        if (w.sm[e]) fiChip(g, G, o[0], o[1], cmS(dist(a, b) / G.k), { fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
        else { var nv = unitP(subP(mid, G.cen)), off = mulP(nv, 30); gline(g, addP(a, off), addP(b, off), C.purple, 5, "2 13"); }
      });
    }
    var hs = !S.closed && !pick, E;
    if (id === "crease") E = fiCreaseDraw(g, r, w, G);
    if (st && st.late) st.late();   /* the chips first: a handle is drawn LAST so nothing lies over its press */
    fiStage(g, G, r);
    if (id === "sides") fiCount(g, G, tr("cSides", { n: w.sm[0] + w.sm[1] + w.sm[2] }));
    if (id === "fold" && !r.own) fiCount(g, G, tr("cTried", { n: fiTried(w) }));
    if (id === "crease" && hs) fiHandle(g, E, "crease", fiArrow(unitP(subP(footOf(G.P[0], G.P[1], G.P[2]), G.P[0]))));
    if (id === "fold" && hs && !w.anim) {
      if (!r.own) [0, 1, 2].forEach(function (i) { if (!(st && st.c && w.v >= 0 && dist(G.P[i], st.Qf) < 64)) fiHandle(g, G.P[i], "c" + i, null); });   /* a corner can be tapped on the open OR the folded paper (that opens it and picks the corner); not under the flap handle, which opens it too */
      if (st && st.c && w.v >= 0) fiHandle(g, st.Qf, "flap", fiTurn);
    }
  },
  geo: function () {
    var G = FI.G, w = S.w, r = roundOf();
    if (!G) return null;
    if (r.steps[0] === "join") return { P: G.P, O: G.O, rad: G.rad, k: G.k, H: FI.H, sheet: [G.sx, G.sy, G.sw, G.sh] };
    var c = fiCrease(r, w, G.P); return { P: G.P, k: G.k, F: c.F, Ft: footOf(G.P[0], G.P[1], G.P[2]), Qf: fiFlap(c, c.Q, fiPhi(w)), E: lerpP(G.P[0], lerpP(G.P[1], G.P[2], w.cd), w.cs), tF: fiTF(G), v: w.v, H: FI.H, sheet: [G.sx, G.sy, G.sw, G.sh] };
  },
  pillKeys: { sayCrease: 0, sayFold: 0, sayFoldC: 0, saySides: 0, sayJoin: 0, sayPick: 0, mAng: { a: 78 }, mDrop: 0, mLand: 0, mHang: { d: 4.2 }, mSide: { d: 6 }, mSides3: { d: 6 }, mJoin: { n: 2 }, mAway: 0, rCrease: 0, rFold: 0, rFoldNo: 0, rFoldAll: 0, rSides: 0, rJoin: 0, rPick: 0, missCrease: 0, missPick: 0, ansCrease: 0, ansPick: 0, hCr1: 0, hCr2: 0, hCr3: 0, hFo1: 0, hFo2: 0, hFo3: 0, hFc1: 0, hFc2: 0, hFc3: 0, hSi1: 0, hSi2: 0, hSi3: 0, hJo1: 0, hJo2: 0, hJo3: 0, hEq1: 0, hEq2: 0, hEq3: 0, hRH1: 0, hRH2: 0, hRH3: 0, hVa1: 0, hVa2: 0, hVa3: { a: 40 }, hFx1: 0, hFx2: 0, hFx3: 0, hAl1: 0, hAl2: 0, hAl3: 0, hEa1: 0, hEa2: 0, hEa3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "fold_the_isosceles" });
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
