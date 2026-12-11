// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_proof_builder.html ("Proof Builder", M4.S23.T23.C138.2D1; the HTML's own id was class7_ch9_proof_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S23.T23.C138.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Proof Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Proof Builder"></svg>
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
/* Proof Builder · M4.S23.T23.C138.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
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
var TOOL_ID = "M4.S23.T23.C138.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Proof Builder
// KEY: proof_builder
// PICS: hero_proof

/* NCERT Ganita Prakash Grade 7 ch 9 "Geometric Twins", using SSS / SAS / ASA / AAS / RHS in short proofs.
   Learning object: a CASE FILE. A figure hides two triangles. The child TAPS the figure to mark the equal parts (clues), DRAGS a reason card onto each
   clue, then PICKS the rule. Nothing is typed, and nothing is marked right or wrong until Check (marks and cards only sit there neutral). Everything the figure says is DERIVED from its coordinates in code: whether two parts are equal
   (tolerance 0.0001 cm / 0.01 deg), which reasons are true for them, which parts are usable facts, and which rule the three facts make.
   A decoy reason card is one that is genuinely false for that figure (pbHolds is the only judge). */
Object.assign(STR, {
  title: ["Proof Builder", "प्रमाण बनाओ", "સાબિતી બનાવો"],
  blurb: ["Be a detective. Find the clues. Prove the twins.", "जासूस बनो। सुराग खोजो। जुड़वाँ सिद्ध करो।", "જાસૂસ બનો. સુરાગ શોધો. જોડિયાં સાબિત કરો."],
  finishTitle: ["Every case solved!", "हर मामला सुलझ गया!", "દરેક કેસ ઉકેલાયો!"],
  caseN: ["Case {n}", "मामला {n}", "કેસ {n}"],
  nKite: ["Kite", "पतंग", "પતંગ"], nRect: ["Rectangle", "आयत", "લંબચોરસ"], nCross: ["Crossing lines", "कटती रेखाएँ", "છેદતી રેખાઓ"],
  nPara: ["Parallelogram", "समानांतर चतुर्भुज", "સમાંતરબાજુ ચતુષ્કોણ"], nTwo: ["Two triangles", "दो त्रिभुज", "બે ત્રિકોણ"], nIso: ["Isosceles", "समद्विबाहु", "સમદ્વિબાજુ"],
  cKite: ["ABCD is a kite.", "ABCD एक पतंग है।", "ABCD એક પતંગ છે."],
  cRect: ["ABCD is a rectangle.", "ABCD एक आयत है।", "ABCD એક લંબચોરસ છે."],
  cCross: ["O is the midpoint of AD and BC.", "O, AD और BC का मध्य बिंदु है।", "O એ AD અને BC નું મધ્યબિંદુ છે."],
  cPara: ["Opposite sides are parallel.", "सम्मुख भुजाएँ समानांतर हैं।", "સામસામેની બાજુઓ સમાંતર છે."],
  cTwo: ["BC is the base of both triangles.", "BC दोनों त्रिभुजों का आधार है।", "BC બંને ત્રિકોણનો પાયો છે."],
  cIso: ["AD is perpendicular to BC.", "AD, BC पर लंब है।", "AD, BC ને લંબ છે."],
  tFind: ["Find the clues. Tap a side or an angle.", "सुराग खोजो। भुजा या कोण पर दबाओ।", "સુરાગ શોધો. બાજુ કે ખૂણા પર ટેપ કરો."],
  tFind2: ["All clues marked. Press Check.", "सारे सुराग चुन लिए। जाँचें दबाओ।", "બધા સુરાગ પસંદ કર્યા. તપાસો દબાવો."],
  tWhy: ["Give each clue a reason. Drag a card.", "हर सुराग का कारण दो। कार्ड खींचो।", "દરેક સુરાગનું કારણ આપો. કાર્ડ ખેંચો."],
  tWhy2: ["All reasons placed. Press Check.", "सारे कारण लगे। जाँचें दबाओ।", "બધાં કારણ મૂકાયાં. તપાસો દબાવો."],
  tRule: ["Look at your three facts. Which rule?", "अपने तीन तथ्य देखो। कौन-सा नियम?", "તમારાં ત્રણ તથ્ય જુઓ. કયો નિયમ?"],
  /* the reason cards: "|" is an authored line break */
  rCommon: ["Common|side", "उभयनिष्ठ|भुजा", "સામાન્ય|બાજુ"], rVert: ["Vertically|opposite", "शीर्षाभिमुख|कोण", "અભિકોણ"],
  rAlt: ["Alternate|angles", "एकांतर|कोण", "એકાંતર|ખૂણા"], rMid: ["Midpoint|halves", "मध्य बिंदु|के आधे", "મધ્યબિંદુના|અડધા ભાગ"],
  rRect: ["Rectangle|sides", "आयत की|भुजाएँ", "લંબચોરસની|બાજુઓ"], rSq: ["Square|sides", "वर्ग की|भुजाएँ", "ચોરસની|બાજુઓ"], rRight: ["Both right|angles", "दोनों|समकोण", "બંને|કાટખૂણા"],
  given: ["Given", "दिया है", "આપેલ"], marked: ["Marked {n} of {m}", "{m} में से {n} चुने", "{m} માંથી {n} પસંદ"],
  dropH: ["Drop a reason", "कारण यहाँ रखो", "કારણ અહીં મૂકો"], andSo: ["And so", "इसलिए", "તેથી"],
  sayFind: ["Tap equal parts. Tap again to undo.", "बराबर भाग दबाओ। दोबारा दबाकर हटाओ।", "સરખા ભાગ ટેપ કરો. ફરી ટેપ કરી કાઢો."],
  sayWhy: ["Drag a reason card to each clue.", "हर सुराग पर एक कारण-कार्ड खींचो।", "દરેક સુરાગ પર એક કારણ-કાર્ડ ખેંચો."],
  sayRule: ["Look at your three facts. Pick the rule.", "अपने तीन तथ्य देखो। नियम चुनो।", "તમારાં ત્રણ તથ્ય જુઓ. નિયમ પસંદ કરો."],
  mMarked: ["Marked: {t}", "चुना: {t}", "પસંદ કર્યું: {t}"],
  mAllMarked: ["All marked! Press Check.", "सब चुन लिए! जाँचें दबाओ।", "બધું પસંદ કર્યું! તપાસો દબાવો."],
  mUnmarked: ["Mark removed.", "निशान हटा दिया।", "નિશાન કાઢી નાખ્યું."],
  mFull: ["All rows are full. Tap a mark to remove it.", "सारी पंक्तियाँ भरी हैं। निशान दबाकर हटाओ।", "બધી હરોળ ભરાઈ ગઈ છે. નિશાન ટેપ કરી કાઢો."],
  mGiven: ["That one was given. Find a hidden one.", "यह दिया हुआ है। छिपा सुराग खोजो।", "આ આપેલ છે. છુપાયેલો સુરાગ શોધો."],
  mGoal: ["You will prove that one later.", "इसे तुम बाद में सिद्ध करोगे।", "આ તમે પછી સાબિત કરશો."],
  mNoClue: ["Nothing says these are equal yet.", "अभी कुछ नहीं कहता कि ये बराबर हैं।", "હજી કંઈ કહેતું નથી કે આ સરખા છે."],
  mOutside: ["That part is not in the two triangles.", "यह भाग दोनों त्रिभुजों में नहीं है।", "આ ભાગ બંને ત્રિકોણમાં નથી."],
  mPlaced: ["Reason placed.", "कारण लग गया।", "કારણ મૂકાયું."],
  mAllWhy: ["All reasons set. Press Check.", "सारे कारण लगे। जाँचें दबाओ।", "બધાં કારણ મૂકાયાં. તપાસો દબાવો."],
  mGivenSlot: ["This one was given. No reason needed.", "यह दिया है। कारण नहीं चाहिए।", "આ આપેલ છે. કારણ જોઈતું નથી."],
  bKindS: ["That card is for sides, not angles.", "यह कार्ड भुजाओं का है, कोणों का नहीं।", "આ કાર્ડ બાજુઓ માટે છે, ખૂણા માટે નહીં."],
  bKindA: ["That card is for angles, not sides.", "यह कार्ड कोणों का है, भुजाओं का नहीं।", "આ કાર્ડ ખૂણા માટે છે, બાજુઓ માટે નહીં."],
  b_common: ["These are not the same side.", "ये एक ही भुजा नहीं हैं।", "આ એક જ બાજુ નથી."],
  b_mid: ["No midpoint splits these sides.", "कोई मध्य बिंदु इन भुजाओं को नहीं बाँटता।", "કોઈ મધ્યબિંદુ આ બાજુઓને વહેંચતું નથી."],
  b_rect: ["Not opposite sides of a rectangle.", "आयत की सम्मुख भुजाएँ नहीं हैं।", "લંબચોરસની સામસામેની બાજુઓ નથી."],
  b_sq: ["There is no square in this figure.", "इस आकृति में वर्ग नहीं है।", "આ આકૃતિમાં ચોરસ નથી."],
  b_vert: ["These are not vertically opposite.", "ये शीर्षाभिमुख कोण नहीं हैं।", "આ અભિકોણ નથી."],
  b_alt: ["No parallel lines make these angles.", "इन कोणों में समानांतर रेखाएँ नहीं।", "આ ખૂણામાં સમાંતર રેખાઓ નથી."],
  b_right: ["These are not both right angles.", "ये दोनों समकोण नहीं हैं।", "આ બંને કાટખૂણા નથી."],
  rFind: ["Good detective work! Now the reasons.", "बढ़िया खोज! अब कारण दो।", "સરસ શોધ! હવે કારણ આપો."],
  rWhy: ["The chain holds! Now name the rule.", "कड़ी जुड़ गई! अब नियम बताओ।", "કડી જોડાઈ! હવે નિયમ કહો."],
  rRule: ["{rule}! So {g}.", "{rule}! इसलिए {g}।", "{rule}! તેથી {g}."],
  mRule: ["Sides: {s}, angles: {a}. Look again.", "भुजाएँ: {s}, कोण: {a}। फिर देखो।", "બાજુ: {s}, ખૂણા: {a}. ફરી જુઓ."],
  ansFind: ["The clues are now shown.", "सुराग अब दिखा दिए हैं।", "સુરાગ હવે બતાવ્યા છે."],
  ansWhy: ["The reasons are now shown.", "कारण अब दिखा दिए हैं।", "કારણ હવે બતાવ્યાં છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hFind1: ["Which parts of the two triangles match?", "दोनों त्रिभुजों के कौन-से भाग मेल खाते हैं?", "બંને ત્રિકોણના કયા ભાગ મેળ ખાય છે?"],
  hFind2: ["Tap a side or angle with no mark yet.", "बिना निशान वाली भुजा या कोण पर दबाओ।", "નિશાન વગરની બાજુ કે ખૂણા પર ટેપ કરો."],
  hWhy1: ["A reason must be true in this figure.", "कारण इस आकृति में सही होना चाहिए।", "કારણ આ આકૃતિમાં સાચું હોવું જોઈએ."],
  hWhy2: ["Look at the two parts. How are they linked?", "दोनों भागों को देखो। ये कैसे जुड़े हैं?", "બંને ભાગ જુઓ. તે કેવી રીતે જોડાયેલા છે?"],
  hr_common: ["Both triangles use the very same line.", "दोनों त्रिभुज एक ही रेखा लेते हैं।", "બંને ત્રિકોણ એક જ રેખા વાપરે છે."],
  hr_vert: ["Two straight lines cross at this point.", "इस बिंदु पर दो सीधी रेखाएँ कटती हैं।", "આ બિંદુએ બે સીધી રેખાઓ છેદે છે."],
  hr_alt: ["A line cuts across two parallel lines.", "एक रेखा दो समानांतर रेखाओं को काटती है।", "એક રેખા બે સમાંતર રેખાઓને છેદે છે."],
  hr_mid: ["One point cuts a line into two halves.", "एक बिंदु रेखा को दो आधों में बाँटता है।", "એક બિંદુ રેખાને બે અડધા ભાગમાં વહેંચે છે."],
  hr_rect: ["These sides belong to a rectangle.", "ये भुजाएँ एक आयत की हैं।", "આ બાજુઓ એક લંબચોરસની છે."],
  hr_sq: ["These sides belong to a square.", "ये भुजाएँ एक वर्ग की हैं।", "આ બાજુઓ એક ચોરસની છે."],
  hr_right: ["Look for a perpendicular or a rectangle.", "लंब या आयत देखो।", "લંબ કે લંબચોરસ જુઓ."],
  hRule1: ["Count the sides and the angles you have.", "अपनी भुजाएँ और कोण गिनो।", "તમારી બાજુઓ અને ખૂણા ગણો."],
  hRule2: ["Is the angle between the two sides?", "क्या कोण दोनों भुजाओं के बीच में है?", "શું ખૂણો બંને બાજુઓની વચ્ચે છે?"],
  hRule3: ["Sides: {s}, angles: {a}. Which rules fit?", "भुजाएँ: {s}, कोण: {a}। कौन-से नियम?", "બાજુ: {s}, ખૂણા: {a}. કયા નિયમ?"],
  wF1: ["Same marks mean equal parts.", "एक-से निशान यानी बराबर भाग।", "સરખાં નિશાન એટલે સરખા ભાગ."],
  wF2: ["Look for a common side, crossing lines, parallel lines, a midpoint or a rectangle.", "उभयनिष्ठ भुजा, कटती रेखाएँ, समानांतर रेखाएँ, मध्य बिंदु या आयत देखो।", "સામાન્ય બાજુ, છેદતી રેખાઓ, સમાંતર રેખાઓ, મધ્યબિંદુ કે લંબચોરસ શોધો."],
  wW1: ["Every reason must be true in this figure.", "हर कारण इस आकृति में सही होना चाहिए।", "દરેક કારણ આ આકૃતિમાં સાચું હોવું જોઈએ."],
  wW2: ["Match each card to what you see in the figure.", "हर कार्ड को आकृति में दिखने वाली बात से मिलाओ।", "દરેક કાર્ડને આકૃતિમાં દેખાતી બાબત સાથે મેળવો."],
  wSSS: ["SSS: three pairs of equal sides.", "SSS: तीन जोड़ी बराबर भुजाएँ।", "SSS: ત્રણ જોડ સરખી બાજુઓ."],
  wSAS: ["SAS: two sides and the angle between them.", "SAS: दो भुजाएँ और उनके बीच का कोण।", "SAS: બે બાજુઓ અને તેમની વચ્ચેનો ખૂણો."],
  wASA: ["ASA: two angles and the side between them.", "ASA: दो कोण और उनके बीच की भुजा।", "ASA: બે ખૂણા અને તેમની વચ્ચેની બાજુ."],
  wAAS: ["AAS: two angles and a side not between them.", "AAS: दो कोण और उनके बीच की नहीं एक भुजा।", "AAS: બે ખૂણા અને તેમની વચ્ચે ન હોય તેવી એક બાજુ."],
  wRHS: ["RHS: a right angle, the hypotenuse and a side.", "RHS: समकोण, कर्ण और एक भुजा।", "RHS: કાટખૂણો, કર્ણ અને એક બાજુ."]
});

var RS = { common: "s", mid: "s", rect: "s", sq: "s", vert: "a", alt: "a", right: "a" };   /* a reason justifies a SIDE pair ("s") or an ANGLE pair ("a") */
var RCAT = ["common", "vert", "alt", "mid", "rect", "sq", "right"], RKEY = { common: "rCommon", vert: "rVert", alt: "rAlt", mid: "rMid", rect: "rRect", sq: "rSq", right: "rRight" };
var RULES = ["SSS", "SAS", "ASA", "AAS", "RHS"], FC = [C.purple, C.coral, C.accent], GC = C.good, PKEYS = ["s0", "s1", "s2", "a0", "a1", "a2"];

/* ---- the six cases. A case is a figure (points, drawn segments), the two triangles T1, T2 (vertex i of T1 matches vertex i of T2), what the problem
        DECLARES (rectangle / midpoint / parallel / perpendicular: each is re-checked against the coordinates before it counts), which equal pairs are
        marked as GIVEN, and the GOAL pair that the twins deliver at the end. Side k of a triangle is opposite vertex k; angle k is at vertex k. ---- */
var OV = (function () { var b = 65 * D2R, g = 45 * D2R, ab = 6.4 * Math.sin(g) / Math.sin(b + g), ax = ab * Math.cos(b); return { A: [ax, 4.4 - ab * Math.sin(b)], D: [6.4 - ax, 4.4 - ab * Math.sin(b)] }; })();   /* A, D by the sine rule: angle B = 65, angle C = 45 */
var RR = [
  { name: "nKite", cap: "cKite", P: { A: [4, 0], B: [0, 2.2], C: [4, 5.2], D: [8, 2.2] }, T1: ["A", "B", "C"], T2: ["A", "D", "C"], segs: ["AB", "BC", "CD", "DA", "AC"], decl: {}, given: ["s2", "s0"], goal: "a0", decoys: ["mid", "rect", "sq"] },
  { name: "nRect", cap: "cRect", P: { A: [0, 0], B: [6.4, 0], C: [6.4, 3.6], D: [0, 3.6] }, T1: ["A", "B", "C"], T2: ["D", "C", "B"], segs: ["AB", "BC", "CD", "DA", "AC", "BD"], decl: { rect: [["A", "B", "C", "D"]] }, given: [], goal: "s1", decoys: ["sq", "vert", "alt"] },
  { name: "nCross", cap: "cCross", P: { A: [0, 0.4], B: [0.8, 4], C: [7.2, 0], D: [8, 3.6], O: [4, 2] }, T1: ["A", "O", "B"], T2: ["D", "O", "C"], segs: ["AO", "OD", "BO", "OC", "AB", "DC"], decl: { mid: [["O", "A", "D"], ["O", "B", "C"]] }, given: [], goal: "s1", decoys: ["alt", "rect", "common"] },
  { name: "nPara", cap: "cPara", P: { A: [1.6, 0], B: [7.2, 0], C: [5.6, 3.6], D: [0, 3.6] }, T1: ["A", "B", "C"], T2: ["C", "D", "A"], segs: ["AB", "BC", "CD", "DA", "AC"], decl: { par: [[["A", "B"], ["D", "C"]], [["A", "D"], ["B", "C"]]] }, given: [], goal: "s2", decoys: ["vert", "right", "mid"] },
  { name: "nTwo", cap: "cTwo", P: { B: [0, 4.4], C: [6.4, 4.4], A: OV.A, D: OV.D }, T1: ["A", "B", "C"], T2: ["D", "C", "B"], segs: ["AB", "BC", "CA", "DC", "DB"], decl: {}, given: ["a0", "a1"], goal: "s2", decoys: ["mid", "rect", "sq"] },
  { name: "nIso", cap: "cIso", P: { A: [3.4, 0], B: [0, 4.4], C: [6.8, 4.4], D: [3.4, 4.4] }, T1: ["A", "B", "D"], T2: ["A", "C", "D"], segs: ["AB", "AC", "BD", "DC", "AD"], decl: { perp: [["A", "D", "B", "C"]] }, given: ["s2"], goal: "a1", decoys: ["mid", "rect", "vert"] }
];

/* ---- geometry: parts, equality, reasons, the rule. A part is a side {t:"s",a,b} or an angle {t:"a",v,p,q} (vertex v, rays to p and q). ---- */
function pbEnds(p) { return [p.a, p.b]; }
function pbSame(a, b) { return (a[0] === b[0] && a[1] === b[1]) || (a[0] === b[1] && a[1] === b[0]); }
function pbSamePart(a, b) { return a.t === b.t && (a.t === "s" ? pbSame(pbEnds(a), pbEnds(b)) : a.v === b.v && pbSame([a.p, a.q], [b.p, b.q])); }
function pbLen(m, p) { return p.t === "s" ? dist(m.P[p.a], m.P[p.b]) : Math.abs(angDiff(angOf(m.P[p.v], m.P[p.p]), angOf(m.P[p.v], m.P[p.q]))); }
function pbCross(a, b) { return a[0] * b[1] - a[1] * b[0]; }
function pbColl(m, a, b, c) { var u = subP(m.P[b], m.P[a]), v = subP(m.P[c], m.P[a]), l = Math.hypot(u[0], u[1]) * Math.hypot(v[0], v[1]); return l < 1e-9 || Math.abs(pbCross(u, v)) / l < 1e-6; }
function pbDir(m, v, o) { return unitP(subP(m.P[o], m.P[v])); }
function pbSide(T, k) { return { t: "s", a: T[(k + 1) % 3], b: T[(k + 2) % 3] }; }
function pbAngle(T, k) { return { t: "a", v: T[k], p: T[(k + 1) % 3], q: T[(k + 2) % 3] }; }
function pbText(m, pr) {   /* "AB = DC" or "∠ABC = ∠DCB" */
  function nm(p) { return p.t === "s" ? p.a + p.b : "∠" + p.p + p.v + p.q; }
  return nm(pr.x) + " = " + nm(pr.y);
}
function pbOpposite(q, a, b) { return [0, 1].some(function (i) { return (pbSame(a, [q[i], q[i + 1]]) && pbSame(b, [q[i + 2], q[(i + 3) % 4]])) || (pbSame(b, [q[i], q[i + 1]]) && pbSame(a, [q[i + 2], q[(i + 3) % 4]])); }); }
function pbIsSideOf(q, a) { return [0, 1, 2, 3].some(function (i) { return pbSame(a, [q[i], q[(i + 1) % 4]]); }); }
function pbRightAt(m, x) {   /* a right angle the problem DECLARES (a rectangle corner or a perpendicular), and that really measures 90 */
  if (Math.abs(pbLen(m, x) - 90) > 0.01) return false;
  var v = x.v, p = x.p, q = x.q;
  return m.rects.some(function (r4) { var i = r4.indexOf(v); if (i < 0) return false; var n1 = r4[(i + 1) % 4], n2 = r4[(i + 3) % 4]; return (pbColl(m, v, n1, p) && pbColl(m, v, n2, q)) || (pbColl(m, v, n1, q) && pbColl(m, v, n2, p)); }) ||
    m.perps.some(function (e) { var l1 = pbColl(m, e[0], e[1], v), l2 = pbColl(m, e[2], e[3], v); return l1 && l2 && ((pbColl(m, e[0], e[1], p) && pbColl(m, e[2], e[3], q)) || (pbColl(m, e[0], e[1], q) && pbColl(m, e[2], e[3], p))); });
}
function pbAlt(m, x, y) {   /* alternate angles: a transversal V1V2, and the other two rays are parallel (declared) and point opposite ways */
  var V1 = x.v, V2 = y.v, d12 = pbDir(m, V1, V2), d21 = pbDir(m, V2, V1), o1 = null, o2 = null;
  [x.p, x.q].forEach(function (n, i) { if (dotP(pbDir(m, V1, n), d12) > 0.9999) o1 = i ? x.p : x.q; });
  [y.p, y.q].forEach(function (n, i) { if (dotP(pbDir(m, V2, n), d21) > 0.9999) o2 = i ? y.p : y.q; });
  if (!o1 || !o2) return false;
  var u1 = pbDir(m, V1, o1), u2 = pbDir(m, V2, o2);
  if (Math.abs(pbCross(u1, u2)) > 1e-6 || dotP(u1, u2) > 0) return false;
  function on(e, v, o) { return pbColl(m, e[0], e[1], v) && pbColl(m, e[0], e[1], o); }
  return m.pars.some(function (e) { return (on(e[0], V1, o1) && on(e[1], V2, o2)) || (on(e[1], V1, o1) && on(e[0], V2, o2)); });
}
function pbHolds(m, rid, pr) {   /* is this reason TRUE for this pair of parts in this figure? the only judge of a card */
  if (RS[rid] !== pr.kind) return false;
  var x = pr.x, y = pr.y;
  if (rid === "common") return pbSamePart(x, y);
  if (rid === "mid") return m.mids.some(function (e) { return (pbSame(pbEnds(x), [e[0], e[1]]) && pbSame(pbEnds(y), [e[0], e[2]])) || (pbSame(pbEnds(x), [e[0], e[2]]) && pbSame(pbEnds(y), [e[0], e[1]])); });
  if (rid === "rect") return m.rects.some(function (q) { return pbOpposite(q, pbEnds(x), pbEnds(y)); });
  if (rid === "sq") return m.sqs.some(function (q) { return pbIsSideOf(q, pbEnds(x)) && pbIsSideOf(q, pbEnds(y)) && !pbSamePart(x, y); });
  if (rid === "vert") return x.v === y.v && ((dotP(pbDir(m, x.v, x.p), pbDir(m, y.v, y.p)) < -0.9999 && dotP(pbDir(m, x.v, x.q), pbDir(m, y.v, y.q)) < -0.9999) || (dotP(pbDir(m, x.v, x.p), pbDir(m, y.v, y.q)) < -0.9999 && dotP(pbDir(m, x.v, x.q), pbDir(m, y.v, y.p)) < -0.9999));
  if (rid === "alt") return x.v !== y.v && pbAlt(m, x, y);
  if (rid === "right") return pbRightAt(m, x) && pbRightAt(m, y);
  return false;
}
function pbClassify(m, facts) {   /* the rule three facts make, from WHERE each part sits in its triangle */
  var s = facts.filter(function (f) { return f.kind === "s"; }), a = facts.filter(function (f) { return f.kind === "a"; }), k;
  if (s.length === 3) return "SSS";
  if (a.length === 3) return "AAA";
  if (s.length === 2) { k = a[0].k; if (s.every(function (f) { return f.k !== k; })) return "SAS"; return Math.abs(pbLen(m, a[0].x) - 90) < 0.01 ? "RHS" : "SSA"; }   /* the angle is between the sides unless one side is the one opposite it */
  k = s[0].k; return a.every(function (f) { return f.k !== k; }) ? "ASA" : "AAS";   /* side k lies between the angles at the other two vertices */
}
function pbModel(r) {
  if (r._m) return r._m;
  var m = { P: r.P, segs: r.segs.map(function (s) { return [s.charAt(0), s.charAt(1)]; }), T: [r.T1, r.T2], by: {}, pairs: [] }, d = r.decl, near = function (a, b) { return Math.abs(a - b) < 1e-4; };
  function sd(a, b) { return dist(m.P[a], m.P[b]); }
  m.mids = (d.mid || []).filter(function (e) { return near(sd(e[0], e[1]), sd(e[0], e[2])) && pbColl(m, e[1], e[2], e[0]) && dotP(subP(m.P[e[1]], m.P[e[0]]), subP(m.P[e[2]], m.P[e[0]])) < 0; });
  m.rects = (d.rect || []).filter(function (q) { return [0, 1, 2, 3].every(function (i) { return Math.abs(pbLen(m, { t: "a", v: q[i], p: q[(i + 1) % 4], q: q[(i + 3) % 4] }) - 90) < 0.01; }); });
  m.sqs = m.rects.filter(function (q) { return near(sd(q[0], q[1]), sd(q[1], q[2])); });
  m.pars = (d.par || []).filter(function (e) { return Math.abs(pbCross(pbDir(m, e[0][0], e[0][1]), pbDir(m, e[1][0], e[1][1]))) < 1e-6; });
  m.perps = (d.perp || []).filter(function (e) { return Math.abs(dotP(pbDir(m, e[0], e[1]), pbDir(m, e[2], e[3]))) < 1e-6; });
  PKEYS.forEach(function (key) {
    var kind = key.charAt(0), k = +key.charAt(1), mk = kind === "s" ? pbSide : pbAngle, x = mk(r.T1, k), y = mk(r.T2, k);
    var pr = { key: key, kind: kind, k: k, x: x, y: y, eq: Math.abs(pbLen(m, x) - pbLen(m, y)) < (kind === "s" ? 1e-4 : 0.01) };
    m.pairs.push(pr); m.by[key] = pr; pr.why = RCAT.filter(function (rid) { return pbHolds(m, rid, pr); });
  });
  var given = r.given.filter(function (g) { return m.by[g].eq; });   /* a "given" mark that the coordinates do not bear out is dropped, never drawn */
  m.facts = m.pairs.filter(function (pr) { return pr.eq && pr.key !== r.goal && (given.indexOf(pr.key) >= 0 || pr.why.length); });
  m.facts.sort(function (a, b) { return (given.indexOf(b.key) >= 0 ? 1 : 0) - (given.indexOf(a.key) >= 0 ? 1 : 0); });   /* told facts first */
  m.gv = m.facts.map(function (f) { return given.indexOf(f.key) >= 0; });
  m.rule = pbClassify(m, m.facts); m.goal = m.by[r.goal];
  var hid = m.facts.filter(function (f, i) { return !m.gv[i]; }), need = [];
  hid.forEach(function (f) { f.why.forEach(function (rid) { if (need.indexOf(rid) < 0) need.push(rid); }); });
  var dec = r.decoys.filter(function (rid) { return need.indexOf(rid) < 0 && hid.every(function (f) { return !pbHolds(m, rid, f); }); });
  m.pal = need.concat(dec.slice(0, Math.max(0, 5 - need.length))).sort(function (a, b) { return ((a.charCodeAt(0) * 7 + a.length * 5 + m.facts.length) % 11) - ((b.charCodeAt(0) * 7 + b.length * 5 + m.facts.length) % 11); });
  /* every angle a child can tap: any two drawn rays at a vertex that open less than 180 degrees. Nested angles get larger wedge radii so each can be told apart. */
  m.angs = [];
  Object.keys(m.P).forEach(function (v) {
    var rays = [], list = [];
    m.segs.forEach(function (sg) { if (sg[0] === v) rays.push([sg[1], angOf(m.P[v], m.P[sg[1]])]); else if (sg[1] === v) rays.push([sg[0], angOf(m.P[v], m.P[sg[0]])]); });
    rays.forEach(function (a, i) { rays.forEach(function (b, j) { if (j <= i) return; var dd = angDiff(b[1], a[1]); if (Math.abs(dd) > 1 && Math.abs(dd) < 179.5) list.push({ v: v, p: a[0], q: b[0], a1: a[1], d: dd, lv: 0 }); }); });
    function inside(o, a) { return [o.a1, o.a1 + o.d].every(function (al) { var t = angDiff(al, a.a1) / a.d; return t > -1e-6 && t < 1 + 1e-6; }); }
    list.sort(function (a, b) { return Math.abs(a.d) - Math.abs(b.d); });
    list.forEach(function (a, i) { var lv = -1; list.forEach(function (o, j) { if (j < i && Math.abs(o.d) < Math.abs(a.d) - 1e-6 && inside(o, a)) lv = Math.max(lv, o.lv); }); a.lv = lv + 1; a.rad = Math.max(46, Math.min(100, 16 / Math.sin(Math.abs(a.d) / 2 * D2R))) + 28 * a.lv; m.angs.push(a);   /* a narrow angle's wedge sits far enough from its two lines to be tapped on its own */ });
  });
  r._m = m; return m;
}
function pbAng(m, p) { return m.angs.filter(function (a) { return a.v === p.v && pbSame([a.p, a.q], [p.p, p.q]); })[0]; }
function pbPairOf(m, pt) { return m.pairs.filter(function (pr) { return pbSamePart(pr.x, pt) || pbSamePart(pr.y, pt); })[0] || null; }
function pbIsGoalKey(r, pr) { return pr.key === r.goal; }

/* ---- transient state (not saved): the figure's screen layout, the slots, the card being dragged, the part just tapped ---- */
var FG = null, SLOTS = [], CARDS = {}, pbDR = null, pbTap = null, pbFound = {};
function pbInfo(text) { sfx.tick(); say(text, "info"); }
function pbFresh() { if (S.pill.kind === "good") say(stageSay()); }   /* the praise for the step before gives way to this step's instruction on the child's first action */
function pbPartAt(m, x, y) {
  var Pp = FG.Pp, ds = 1e9, side = null, da = 1e9, an = null, q = [x, y];
  m.segs.forEach(function (sg) { var a = Pp[sg[0]], b = Pp[sg[1]], t = clampN(dotP(subP(q, a), unitP(subP(b, a))) / dist(a, b), 0, 1), d = dist(lerpP(a, b, t), q); if (d < ds) { ds = d; side = sg; } });
  m.angs.forEach(function (a) { var V = Pp[a.v], rr = dist(V, q); if (rr > 190 || rr < 8) return; var t = angDiff(angOf(V, q), a.a1) / a.d; if (t < 0 || t > 1) return; var dd = Math.abs(rr - a.rad); if (dd < da) { da = dd; an = a; } });
  if (an && da < 52 && !(side && ds <= 6)) return { t: "a", v: an.v, p: an.p, q: an.q };   /* near a corner a tap means the angle, unless it is right ON a line */
  if (side && ds < 52) return { t: "s", a: side[0], b: side[1] };   /* 104 units across = 44 px on a phone */
  return null;
}
function pbHidden(m) { return m.gv.filter(function (g) { return !g; }).length; }   /* how many clues the child has to find */
function pbTapPart(x, y) {   /* a tap only MARKS the pair (a second tap removes it): whether it really is a clue shows after Check */
  var r = roundOf(), m = pbModel(r), w = S.w, pt = FG ? pbPartAt(m, x, y) : null; if (!pt) return;
  pbTap = { pt: pt, at: now() }; tween(1500);
  var pr = pbPairOf(m, pt); if (!pr) { pbInfo(tr("mOutside")); return; }
  var fi = m.facts.indexOf(pr); if (fi >= 0 && m.gv[fi]) { pbInfo(tr("mGiven")); return; }
  var at = w.mk.indexOf(pr.key);
  if (at >= 0) { w.mk.splice(at, 1); w.mv.splice(at, 1); pbInfo(tr("mUnmarked")); return; }
  if (w.mk.length >= pbHidden(m)) { pbInfo(tr("mFull")); return; }
  w.mk.push(pr.key); w.mv.push(null); sfx.pop();
  say(w.mk.length >= pbHidden(m) ? tr("mAllMarked") : tr("mMarked", { t: pbText(m, pr) }), "info");
}
function pbFindMiss(m, j) { return tr(pbIsGoalKey(roundOf(), m.by[S.w.mk[j.k]]) ? "mGoal" : "mNoClue"); }   /* after Check: why the first wrong mark is wrong */
function pbSlotAt(x, y) {
  var i; for (i = 0; i < SLOTS.length; i++) { var s = SLOTS[i]; if (x >= s.x - 14 && x <= s.x + s.w + 14 && y >= s.y - 10 && y <= s.y + s.h + 10) return s.k; }
  return -1;
}
function pbDrop(cid, x, y) {   /* a card is only PLACED: right or wrong shows after Check, never while the step is open */
  var w = S.w, m = pbModel(roundOf()), k = pbSlotAt(x, y); if (k < 0) return;
  if (m.gv[k]) { pbInfo(tr("mGivenSlot")); return; }
  w.rs[k] = cid; w.v[k] = null; w.sel = null; sfx.pop(); say(w.rs.every(Boolean) ? tr("mAllWhy") : tr("mPlaced"), "info");
}
function pbWhyMiss(m, j) {   /* after Check: what is wrong with the first wrong card, in words, without naming the right one */
  var pr = m.facts[j.k], cid = S.w.rs[j.k]; return tr(RS[cid] !== pr.kind ? (RS[cid] === "s" ? "bKindS" : "bKindA") : "b_" + cid);
}

/* ---- drawing ---- */
function pbRName(rid, long) { var s = tr(RKEY[rid]); return long ? s.split("|").join(" ") : s; }
function pbFit(m, box, pad) {   /* the biggest scale at which the points AND their letters fit the box */
  var names = Object.keys(m.P), lab = {}, Pp = {}, lo = 1, hi = 400, k, e;
  names.forEach(function (n) { lab[n] = pbLabelDir(m, n); });
  function extent(s) {
    var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
    names.forEach(function (n) {
      var px = m.P[n][0] * s, py = m.P[n][1] * s, cx = px + lab[n][0] * 40, cy = py + lab[n][1] * 40;
      [[px - 12, py - 12], [px + 12, py + 12], [cx - 22, cy - 20], [cx + 22, cy + 20]].forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); });
    });
    return [x0, x1, y0, y1];
  }
  for (k = 0; k < 30; k++) { var mid = (lo + hi) / 2; e = extent(mid); if (e[1] - e[0] <= box.w - 2 * pad && e[3] - e[2] <= box.h - 2 * pad) lo = mid; else hi = mid; }
  e = extent(lo);
  names.forEach(function (n) { Pp[n] = [box.x + box.w / 2 - (e[0] + e[1]) / 2 + m.P[n][0] * lo, box.y + box.h / 2 - (e[2] + e[3]) / 2 + m.P[n][1] * lo]; });
  return { Pp: Pp, s: lo, box: box };
}
function pbLabelDir(m, n) {   /* the middle of the widest gap between the lines at this point, so the letter never sits on a line */
  var as = [], best = 0, bd = -1, k, i;
  m.segs.forEach(function (sg) { if (sg[0] === n) as.push(angOf(m.P[n], m.P[sg[1]])); else if (sg[1] === n) as.push(angOf(m.P[n], m.P[sg[0]])); });
  if (!as.length) return [0, -1];
  for (k = 0; k < 36; k++) { var a = k * 10, md = 360; for (i = 0; i < as.length; i++) md = Math.min(md, Math.abs(angDiff(a, as[i]))); if (md > bd + 1e-9) { bd = md; best = a; } }
  return [Math.cos(best * D2R), Math.sin(best * D2R)];
}
function pbMarks(g, m, Pp, pr, col, n, popStyle) {   /* equal-part marks: n ticks on a side, n arcs (or a square) on an angle; the SAME n on both parts of a pair */
  var gg = el("g", popStyle ? { class: "np-pop", style: popStyle } : {}, g), seen = [];
  [pr.x, pr.y].forEach(function (p) {
    if (seen.some(function (o) { return pbSamePart(o, p); })) return; seen.push(p);
    if (p.t === "s") { equalTicks(gg, Pp[p.a], Pp[p.b], n, col, 20); return; }
    if (Math.abs(pbLen(m, p) - 90) < 0.01) { rightAngleMark(gg, Pp[p.v], Pp[p.p], Pp[p.q], 36, col); return; }
    var a = pbAng(m, p), i; for (i = 0; i < n; i++) el("path", { d: arcXY(Pp[p.v], a.rad - 6 + 10 * i, a.a1, a.a1 + a.d), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, gg);
  });
}
function pbPartPos(m, Pp, p) {   /* where a tap lands on a part (for the check scripts) */
  if (p.t === "s") return midP(Pp[p.a], Pp[p.b]);
  var a = pbAng(m, p); return polar(Pp[p.v], a.rad, a.a1 + a.d / 2);
}
function pbLand(m, Pp, t) {   /* T1 carried onto T2 by the slide + turn (+ flip) that matches vertex i to vertex i; t 0..1 */
  var A = m.T[0].map(function (n) { return Pp[n]; }), B = m.T[1].map(function (n) { return Pp[n]; }), e = ease(t);
  var ua = unitP(subP(A[1], A[0])), na = [-ua[1], ua[0]], ub = unitP(subP(B[1], B[0])), nb = [-ub[1], ub[0]];
  var s = (dotP(subP(A[2], A[0]), na) >= 0 ? 1 : -1) * (dotP(subP(B[2], B[0]), nb) >= 0 ? 1 : -1), fl = 1 + (s - 1) * e;
  var pa = angOf(A[0], A[1]), phi = pa + angDiff(angOf(B[0], B[1]), pa) * e, pos = lerpP(A[0], B[0], e), u = [Math.cos(phi * D2R), Math.sin(phi * D2R)], n = [-u[1], u[0]];
  return A.map(function (p) { var q = subP(p, A[0]); return addP(pos, addP(mulP(u, dotP(q, ua)), mulP(n, dotP(q, na) * fl))); });
}
function pbGlow(g, m, Pp, p, col, op) {   /* a soft highlight under a side or inside an angle */
  if (p.t === "s") { gline(g, Pp[p.a], Pp[p.b], col, 20).setAttribute("opacity", op); return; }
  var a = pbAng(m, p), V = Pp[p.v], q = polar(V, a.rad + 14, a.a1);
  el("path", { d: "M" + V[0] + " " + V[1] + " L" + q[0] + " " + q[1] + " " + arcXY(V, a.rad + 14, a.a1, a.a1 + a.d).replace(/^M[^A]*/, "") + " Z", fill: col, "fill-opacity": op }, g);
}
function pbFigure(g, r, m, box, o) {
  o = o || {}; var f = pbFit(m, box, 10), Pp = f.Pp, w = S.w; FG = f;
  if (o.tint) m.T.forEach(function (T3, ti) { el("path", { d: pathOf(T3.map(function (n) { return Pp[n]; })), fill: ti ? "#E8743B" : "#2A9D96", "fill-opacity": 0.15, stroke: "none" }, g); });
  if (o.marks) o.marks.forEach(function (mk) { var seen = []; [mk.pr.x, mk.pr.y].forEach(function (p) { if (!seen.some(function (q) { return pbSamePart(q, p); })) { seen.push(p); pbGlow(g, m, Pp, p, mk.col, 0.5); } }); });   /* the child's marks: neutral until Check */
  if (pbTap && now() - pbTap.at < 1500) pbGlow(g, m, Pp, pbTap.pt, "#FFD23F", 0.75 * (1 - (now() - pbTap.at) / 1500));   /* the part just tapped glows, then fades */
  if (o.wedges) m.angs.forEach(function (a) { el("path", { d: arcXY(Pp[a.v], a.rad, a.a1, a.a1 + a.d), fill: "none", stroke: "#B9C2D0", "stroke-width": 5, "stroke-linecap": "round" }, g); });
  m.segs.forEach(function (sg) { gline(g, Pp[sg[0]], Pp[sg[1]], "#2B2F3A", 6); });
  m.pars.forEach(function (e, i) {   /* parallel arrows: the same number on lines the problem calls parallel */
    e.forEach(function (sg) { var a = Pp[sg[0]], b = Pp[sg[1]], c = lerpP(a, b, 0.32), u = unitP(subP(b, a)), nv = [-u[1], u[0]], j; for (j = 0; j <= i; j++) { var q = addP(c, mulP(u, j * 14)); el("path", { d: pathOf([addP(subP(q, mulP(u, 12)), mulP(nv, 11)), addP(q, mulP(u, 4)), subP(subP(q, mulP(u, 12)), mulP(nv, 11))], true), fill: "none", stroke: "#2B2F3A", "stroke-width": 4.5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); } });
  });
  m.facts.forEach(function (pr, k) { if (o.show(k)) pbMarks(g, m, Pp, pr, FC[k], k + 1, pbFound[k] ? anim(pbFound[k], 500) : null); });
  if (o.goal) pbMarks(g, m, Pp, m.goal, GC, 4);
  if (o.land != null) {
    var T2 = m.T[1].map(function (n) { return Pp[n]; }), mv = pbLand(m, Pp, o.land);
    el("path", { d: pathOf(m.T[0].map(function (n) { return Pp[n]; })), fill: "none", stroke: "#2A9D96", "stroke-width": 4, "stroke-dasharray": "3 10", "stroke-linecap": "round", opacity: o.land < 1 ? 1 : 0 }, g);
    el("path", { d: pathOf(T2), fill: GC, "fill-opacity": 0.12 + 0.28 * ease((o.land - 0.8) * 5), stroke: o.land >= 1 ? GC : "#E8743B", "stroke-width": 6, "stroke-linejoin": "round" }, g);
    el("path", { d: pathOf(mv), fill: "#2A9D96", "fill-opacity": o.land >= 1 ? 0.3 : 0.5, stroke: o.land >= 1 ? GC : "#2A9D96", "stroke-width": 6, "stroke-linejoin": "round" }, g);
  }
  Object.keys(m.P).forEach(function (n) { var d = pbLabelDir(m, n), V = Pp[n]; pointDot(g, V, n, { r: 9, fill: C.ink, ink: C.ink, dx: d[0] * 40, dy: d[1] * 40 + 11, anchor: "middle" }); });
  return f;
}
function pbHeader(g, r, bw, cap) {   /* "Case 3 · Crossing lines" and, beside it, what the problem tells us */
  var t = tr("caseN", { n: S.i + 1 }) + " · " + tr(r.name), cw = measure(t, T.micro) + 40;
  chip(g, 44 + cw / 2, 62, t, { size: "micro", h: 44, minw: cw, fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
  if (cap) txt(g, tr(r.cap), 44 + cw + 22, 73, { size: "micro", weight: REG, fill: C.ink, maxw: bw - 44 - cw - 22 - 40, sizes: ["micro"] });
}
function pbFactRow(g, m, w, k, x, y, wd, h, o) {   /* one clue: a coloured stripe, the fact, and a second line (Given / the reason) */
  var col = FC[k], known = w.f[k], pr = m.facts[k], two = o.sub;
  el("rect", { x: x, y: y, width: wd, height: h, rx: 18, fill: known ? "#fff" : "none", stroke: known ? col : "#B9C2D0", "stroke-width": known ? 4 : 3, "stroke-dasharray": known ? null : "10 10" }, g);
  if (!known) { txt(g, "?", x + wd / 2, y + h / 2 + 22, { size: "xl", anchor: "middle", fill: "#B9C2D0" }); return; }
  el("rect", { x: x + 4, y: y + 14, width: 10, height: h - 28, rx: 5, fill: col }, g);
  var ty = two ? y + h / 2 - 6 : y + h / 2 + 11;
  txt(g, pbText(m, pr), x + 34, ty, { size: "label", fill: C.ink, maxw: wd - 50, sizes: ["label", "micro"] });
  if (two) txt(g, two, x + 34, y + h / 2 + 32, { size: "micro", weight: REG, fill: C.inkSoft, maxw: wd - 50, sizes: ["micro"] });
}
function pbMarkRow(g, m, pr, x, y, wd, h, v) {   /* a clue the child has only MARKED: neutral until Check, then green (a clue) or red (not one) */
  var col = v === 1 ? C.good : v === 0 ? C.coral : C.accent;
  el("rect", { x: x, y: y, width: wd, height: h, rx: 18, fill: v === 1 ? C.goodPale : v === 0 ? "#FDECEA" : C.accentPale, stroke: col, "stroke-width": 4 }, g);
  el("rect", { x: x + 4, y: y + 14, width: 10, height: h - 28, rx: 5, fill: col }, g);
  txt(g, pbText(m, pr), x + 34, y + h / 2 + 11, { size: "label", fill: v === 1 ? C.goodDark : v === 0 ? C.coralDark : C.accentDark, maxw: wd - 50 - (v === 1 ? 44 : 0), sizes: ["label", "micro"] });
  if (v === 1) tickMark(g, x + wd - 40, y + h / 2 + 2, 22, C.good);
}
function drawFind(g, r, m, w, bw, bh) {
  var colW = 380, X = bw - 44 - colW, n = m.facts.length, i, hid = pbHidden(m), gn = n - hid, y0 = 162, rh = Math.min(120, (bh - 36 - y0 - 2 * 10) / 3);
  var marks = w.mk.map(function (key, j) { var v = w.mv[j]; return { pr: m.by[key], col: v === 1 ? C.good : v === 0 ? C.coral : C.accent }; });
  pbHeader(g, r, bw, true);
  pbFigure(g, r, m, { x: 44, y: 96, w: X - 20 - 44, h: bh - 96 - 36 }, { tint: true, wedges: true, marks: marks, show: function (k) { return w.f[k]; } });
  pill2(g, X, 100, colW, 48, tr("marked", { n: w.mk.length, m: hid }), { size: "micro" });
  for (i = 0; i < n; i++) {   /* the told clues first, then one row for each clue still to find: a mark if the child has put one there, else a gap */
    var yy = y0 + i * (rh + 10), j = i - gn;
    if (j >= 0 && !w.f[i] && w.mk[j]) pbMarkRow(g, m, m.by[w.mk[j]], X, yy, colW, rh, w.mv[j]);
    else pbFactRow(g, m, w, i, X, yy, colW, rh, { sub: w.f[i] && m.gv[i] ? tr("given") : null });
  }
}
function pbCardDraw(g, rid, x, y, cw, ch, o) {
  o = o || {}; var gg = el("g", o.ghost ? { "pointer-events": "none", opacity: 0.93 } : { opacity: o.dim ? 0.4 : 1 }, g), ls = pbRName(rid).split("|"), i, cy = y + ch / 2;
  if (o.ghost) el("rect", { x: x + 5, y: y + 8, width: cw, height: ch, rx: 18, fill: "#1D2330", "fill-opacity": 0.18 }, gg);
  el("rect", { x: x, y: y, width: cw, height: ch, rx: 18, fill: o.fill || "#fff", stroke: o.stroke || (o.sel ? C.accent : "#B9C2D0"), "stroke-width": o.sel ? 6 : 3 }, gg);
  for (i = 0; i < ls.length; i++) txt(gg, ls[i], x + cw / 2, cy - (ls.length - 1) * 18 + i * 36 + 11, { size: "micro", anchor: "middle", fill: o.ink || C.ink, maxw: cw - 20, sizes: ["micro"] });
  return gg;
}
function pbZone(g, m, w, i, x, y, wd, h) {   /* where a clue's reason goes: dashed while empty, the card once placed; green tick / red only after Check */
  var rid = w.rs[i], v = w.v[i], ok = v === 1, bad = v === 0, cy = y + h / 2, ls, j;
  if (m.gv[i]) { el("rect", { x: x, y: y, width: wd, height: h, rx: 18, fill: "#EEF1F6", stroke: "#B9C2D0", "stroke-width": 3 }, g); txt(g, tr("given"), x + wd / 2, cy + 11, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: wd - 20 }); return; }
  if (!rid) {
    el("rect", { x: x, y: y, width: wd, height: h, rx: 18, fill: w.sel ? C.accentPale : "none", stroke: w.sel ? C.accent : "#B9C2D0", "stroke-width": 4, "stroke-dasharray": "10 10" }, g);
    txt(g, tr("dropH"), x + wd / 2, cy + 11, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: wd - 20, sizes: ["micro"] }); return;
  }
  el("rect", { x: x, y: y, width: wd, height: h, rx: 18, fill: ok ? C.goodPale : bad ? "#FDECEA" : C.accentPale, stroke: w.sh[i] ? C.warm : ok ? C.good : bad ? C.coral : C.accent, "stroke-width": 4 }, g);
  ls = pbRName(rid).split("|");
  for (j = 0; j < ls.length; j++) txt(g, ls[j], x + wd / 2 + (ok ? 18 : 0), cy - (ls.length - 1) * 18 + j * 36 + 11, { size: "micro", anchor: "middle", fill: ok ? C.goodDark : bad ? C.coralDark : C.accentDark, maxw: wd - 80, sizes: ["micro"] });
  if (ok) tickMark(g, x + 38, cy + 2, 22, C.good);
}
function drawWhy(g, r, m, w, bw, bh) {   /* the figure takes the whole left side; the clue rows and the reason cards share one slim column on the right */
  var n = m.facts.length, np = m.pal.length, i, RW = 600, X = bw - 44 - RW, fw = 280, zw = RW - fw - 10, y0 = 96, bot = bh - 36;
  var cols = np <= 4 ? 2 : 3, rows = Math.ceil(np / cols), CH = 80, cg = 12, cw = (RW - (cols - 1) * cg) / cols, cardsH = rows * CH + (rows - 1) * cg, rh = Math.min(92, (bot - y0 - cardsH - 14 - 2 * 8) / n), cy0 = bot - cardsH;
  pbHeader(g, r, bw, true);
  pbFigure(g, r, m, { x: 44, y: y0, w: X - 20 - 44, h: bot - y0 }, { tint: true, show: function (k) { return w.f[k]; } });
  SLOTS = []; CARDS = {};
  for (i = 0; i < n; i++) {
    var yy = y0 + i * (rh + 8);
    pbFactRow(g, m, w, i, X, yy, fw, rh, {}); pbZone(g, m, w, i, X + fw + 10, yy, zw, rh); SLOTS.push({ x: X, y: yy, w: RW, h: rh, k: i });
  }
  for (i = 0; i < np; i++) {   /* the reason cards: the grab target of each is drawn LAST on top of it, 104 units tall (the 12-unit gap on both sides) */
    var rd = m.pal[i], cx = X + (i % cols) * (cw + cg), cyy = cy0 + Math.floor(i / cols) * (CH + cg), moving = pbDR && pbDR.id === rd;
    pbCardDraw(g, rd, cx, cyy, cw, CH, { sel: w.sel === rd, dim: moving }); CARDS[rd] = [cx + cw / 2, cyy + CH / 2];
    var hd = el("g", { "data-drag": "card:" + rd }, g); el("rect", { x: cx - cg / 2, y: cyy - cg, width: cw + cg, height: CH + 2 * cg, fill: "transparent" }, hd);
  }
  if (pbDR) pbCardDraw(g, pbDR.id, pbDR.x - cw / 2, pbDR.y - CH / 2, cw, CH, { ghost: true, sel: true });
}
function drawRule(g, r, m, w, bw, bh) {
  var colW = 330, X = bw - 44 - colW, i, n = m.facts.length, y0 = 96, chH = 104, rh = Math.min(92, (bh - 36 - y0 - chH - 16 - 2 * 8) / 3), land = null;
  if (S.closed) { if (!w.landAt) { w.landAt = now(); tween(3000); } land = clampN((now() - w.landAt - 300) / 1800, 0, 1); }
  pbHeader(g, r, bw, false);
  pbFigure(g, r, m, { x: 44, y: 96, w: X - 20 - 44, h: bh - 96 - 36 }, { tint: land == null, show: function () { return true; }, goal: land != null && land >= 1, land: land });
  for (i = 0; i < n; i++) pbFactRow(g, m, { f: [1, 1, 1] }, i, X, y0 + i * (rh + 8), colW, rh, m.gv[i] ? { sub: tr("given") } : { sub: pbRName(w.rs[i] && w.rs[i] !== "given" ? w.rs[i] : m.facts[i].why[0], true) });
  var cy = bh - 36 - chH;
  if (S.closed) {
    el("rect", { x: X, y: cy, width: colW, height: chH, rx: 20, fill: C.goodPale, stroke: GC, "stroke-width": 5 }, g);
    txt(g, tr("andSo"), X + 24, cy + 38, { size: "micro", weight: REG, fill: C.goodDark });
    txt(g, pbText(m, m.goal), X + colW / 2, cy + 82, { size: "label", anchor: "middle", fill: C.goodDark, maxw: colW - 30, sizes: ["label", "micro"] });
  } else {
    el("rect", { x: X, y: cy, width: colW, height: chH, rx: 20, fill: "none", stroke: "#B9C2D0", "stroke-width": 3, "stroke-dasharray": "10 10" }, g);
    txt(g, "? = ?", X + colW / 2, cy + chH / 2 + 18, { size: "xl", anchor: "middle", fill: "#B9C2D0" });
  }
}
function pbCount(m, kind) { return m.facts.filter(function (f) { return f.kind === kind; }).length; }

ENG = {
  rounds: RR,
  steps: function () { return ["find", "why", "pickR"]; },
  reset: function (r) { var m = pbModel(r); pbDR = null; pbTap = null; pbFound = {}; return { f: m.gv.map(function (g) { return g ? 1 : 0; }), rs: m.gv.map(function (g) { return g ? "given" : null; }), v: m.gv.map(function () { return null; }), mk: [], mv: [], sh: [0, 0, 0], sel: null, landAt: 0 }; },
  task: function (r, id, w) { return id === "find" ? tr(w.mk.length >= pbHidden(pbModel(r)) ? "tFind2" : "tFind") : id === "why" ? tr(w.rs.every(Boolean) ? "tWhy2" : "tWhy") : tr("tRule"); },
  say: function (r, id) { return tr(id === "find" ? "sayFind" : id === "why" ? "sayWhy" : "sayRule"); },
  ready: function (r, id, w) { return id === "find" ? w.mk.length === pbHidden(pbModel(r)) : id === "why" ? w.rs.every(Boolean) : true; },
  judge: function (r, id, w) {
    var m = pbModel(r), bad = [];
    if (id === "find") {   /* every mark must be a hidden clue; the verdict on each is drawn from here on, after Check */
      w.mk.forEach(function (key, i) { var fi = m.facts.indexOf(m.by[key]); if (fi < 0 || m.gv[fi]) bad.push(i); });
      w.mv = w.mk.map(function (key, i) { return bad.indexOf(i) < 0 ? 1 : 0; });
      if (bad.length) return { k: bad[0] };
      w.f = [1, 1, 1]; m.facts.forEach(function (f, i) { if (!m.gv[i]) pbFound[i] = now(); }); return null;
    }
    if (id !== "why") return null;
    w.rs.forEach(function (c, k) { if (c !== "given" && !pbHolds(m, c, m.facts[k])) bad.push(k); });
    w.v = w.rs.map(function (c, k) { return c === "given" ? null : bad.indexOf(k) < 0 ? 1 : 0; });   /* the verdict on each card is drawn from here on, after Check */
    return bad.length ? { k: bad[0] } : null;
  },
  reveal: function (r, id, w) { var m = pbModel(r); w.f = [1, 1, 1]; if (id === "find") { w.mk = []; w.mv = []; m.facts.forEach(function (f, i) { if (!m.gv[i]) pbFound[i] = now(); }); } if (id === "why") { m.facts.forEach(function (f, k) { if (!m.gv[k]) { w.rs[k] = f.why[0]; w.sh[k] = 1; w.v[k] = 1; } }); } },
  pick: function (r) { return { opts: RULES.slice(), ans: pbModel(r).rule }; },
  truth: function (r) { return pbModel(r).rule; },
  msg: function (r, id, kind, j) {
    var m = pbModel(r);
    if (id === "find") return kind === "right" ? tr("rFind") : kind === "ans" ? tr("ansFind") : pbFindMiss(m, j);
    if (id === "why") return kind === "right" ? tr("rWhy") : kind === "ans" ? tr("ansWhy") : pbWhyMiss(m, j);
    return kind === "right" ? tr("rRule", { rule: m.rule, g: pbText(m, m.goal) }) : kind === "ans" ? tr("ansPick") : tr("mRule", { s: pbCount(m, "s"), a: pbCount(m, "a") });
  },
  hints: function (r, id, w) {   /* rung 3 points at WHERE to look (what the figure shows there), never at the part or the card */
    var m = pbModel(r), k = m.gv.indexOf(false), why;
    if (id === "find") { k = w.f.indexOf(0); why = m.facts[k < 0 ? m.gv.indexOf(false) : k].why[0]; return [tr("hFind1"), tr("hFind2"), tr(why ? "hr_" + why : "hFind2")]; }
    if (id === "why") { k = w.v.indexOf(0); if (k < 0) k = w.rs.indexOf(null); why = m.facts[k < 0 ? m.gv.indexOf(false) : k].why[0]; return [tr("hWhy1"), tr("hWhy2"), tr(why ? "hr_" + why : "hWhy2")]; }
    return [tr("hRule1"), tr("hRule2"), tr("hRule3", { s: pbCount(m, "s"), a: pbCount(m, "a") })];
  },
  working: function (r) {   /* the help card never names this case's answer: it says what the step is about, and (for the rule) lists all five rules */
    var id = stepId();
    if (id === "find") return [tr("wF1"), tr("wF2")];
    if (id === "why") return [tr("wW1"), tr("wW2")];
    return RULES.map(function (k) { return tr("w" + k); });
  },
  onStep: function () { pbTap = null; },   /* the glow of the last tapped part must not follow the child into the next step */
  onChoose: function () { pbFresh(); },
  pts: function (id) { return id === "find" ? [30, 15] : id === "why" ? [60, 30] : [40, 20]; },
  snap: function (r, w, id) { var m = pbModel(r); return { case: S.i + 1, cluesFound: w.f.filter(Boolean).length, cluesMarked: w.mk.length, reasonsPlaced: w.rs.filter(function (x) { return x && x !== "given"; }).length, rule: S.closed ? m.rule : null }; },
  solve: function (r, id, w) {
    var m = pbModel(r); if (id === "find") { w.mk = m.facts.filter(function (f, k) { return !m.gv[k]; }).map(function (f) { return f.key; }); w.mv = w.mk.map(function () { return null; }); }
    if (id === "why") { w.f = [1, 1, 1]; w.rs = m.facts.map(function (f, k) { return m.gv[k] ? "given" : f.why[0]; }); }
  },
  wrong: function (r, id, w) {
    var m = pbModel(r), k = m.gv.indexOf(false); this.solve(r, id, w);
    if (id === "find") { w.mk[0] = m.pairs.filter(function (pr) { return m.facts.indexOf(pr) < 0; })[0].key; return; }   /* a pair that is not a clue */
    if (id !== "why") return;
    w.rs[k] = m.pal.filter(function (rid) { return !pbHolds(m, rid, m.facts[k]); })[0];
  },
  introArt: function (g, x, y, w, h) { var a = [x + w * 0.2, y + h * 0.75], b = [x + w * 0.5, y + h * 0.75], c = [x + w * 0.35, y + h * 0.25]; el("path", { d: pathOf([a, b, c]), fill: "none", stroke: "#2B2F3A", "stroke-width": 6 }, g); pointDot(g, a, "A"); pointDot(g, b, "B"); pointDot(g, c, "C"); },
  draw: function (g, bw, bh) {
    var r = roundOf(), m = pbModel(r), w = S.w, id = stepId(); SLOTS = []; CARDS = {};
    if (id === "find") drawFind(g, r, m, w, bw, bh); else if (id === "why") drawWhy(g, r, m, w, bw, bh); else drawRule(g, r, m, w, bw, bh);
  },
  pointer: function (kind, x, y, name, moved) {
    var id = stepId(), w = S.w;
    if (id === "find") { if (kind === "up" && !moved && name === "") pbTapPart(x, y); return; }
    if (id !== "why") return;
    if (kind === "down") pbFresh();
    if (kind === "down" && name.indexOf("card:") === 0) { pbDR = { id: name.slice(5), x: x, y: y }; return; }
    if (kind === "move" && pbDR) { pbDR.x = x; pbDR.y = y; return; }
    if ((kind === "up" || kind === "cancel") && pbDR) {
      var d = pbDR; pbDR = null;
      if (kind === "up") { if (moved) pbDrop(d.id, x, y); else { w.sel = w.sel === d.id ? null : d.id; sfx.tick(); } }
      return;
    }
    if (kind === "up" && !moved && name === "" && w.sel) pbDrop(w.sel, x, y);
  },
  geo: function () {
    if (!FG) return null; var m = pbModel(roundOf()), o = { Pp: FG.Pp, box: FG.box, slots: SLOTS, cards: CARDS, tap: {}, facts: m.facts.map(function (f) { return pbText(m, f); }), why: m.facts.map(function (f) { return f.why; }), gv: m.gv, pal: m.pal, rule: m.rule, W: scene.viewBox.baseVal.width, H: scene.viewBox.baseVal.height };
    o.cls = {}; o.ang = {}; m.pairs.forEach(function (pr) { if (pr.kind === "a") { var aa = pbAng(m, pr.x); o.ang[pr.key] = [FG.Pp[pr.x.v], aa.rad, aa.a1 + aa.d / 2, aa.d]; } var fi = m.facts.indexOf(pr); o.tap[pr.key] = [pbPartPos(m, FG.Pp, pr.x), pbPartPos(m, FG.Pp, pr.y)]; o.cls[pr.key] = fi < 0 ? (pr.key === roundOf().goal ? "goal" : "none") : m.gv[fi] ? "given" : "fact"; });
    return o;
  },
  pillKeys: { sayFind: 0, sayWhy: 0, sayRule: 0, mMarked: { t: "∠BAC = ∠DCA" }, mAllMarked: 0, mUnmarked: 0, mFull: 0, mGiven: 0, mGoal: 0, mNoClue: 0, mOutside: 0, mPlaced: 0, mAllWhy: 0, mGivenSlot: 0, bKindS: 0, bKindA: 0, b_common: 0, b_mid: 0, b_rect: 0, b_sq: 0, b_vert: 0, b_alt: 0, b_right: 0, rFind: 0, rWhy: 0, rRule: { rule: "SAS", g: "∠BAC = ∠DCA" }, mRule: { s: 2, a: 1 }, ansFind: 0, ansWhy: 0, ansPick: 0, hFind1: 0, hFind2: 0, hWhy1: 0, hWhy2: 0, hr_common: 0, hr_vert: 0, hr_alt: 0, hr_mid: 0, hr_rect: 0, hr_sq: 0, hr_right: 0, hRule1: 0, hRule2: 0, hRule3: { s: 2, a: 1 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "proof_builder" });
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
