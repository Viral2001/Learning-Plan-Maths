// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/cbse_eng_maths6_ch7_M2.S30.T30.C141.2D1_fraction_reducer.html ("Fraction Reducer", M2.S30.T30.C141.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S30.T30.C141.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Fraction Reducer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Fraction Reducer"></svg>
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
/* Fraction Reducer · M2.S30.T30.C141.2D1 (plan cbse_eng_maths6_ch7_v21) · CBSE Class 6 NCERT Ganita Prakash ch 7 Fractions.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (paper, roti, hero) are Gemini images embedded as WebP; the board's lines, labels and controls are drawn.
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero": "data:image/webp;base64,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", "pap_n": "data:image/webp;base64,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", "pap_a": "data:image/webp;base64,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", "pap_b": "data:image/webp;base64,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"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S30.T30.C141.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* an action on the board */

/* ------------------------------------------------------------ state ---- */
var S = null, R = { timers: [], sound: true, starsIn: 0, starAt: [], doneAt: 0, finishedFired: false, lastAct: 0, fx: {} };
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
  clearTimers();
  i = Math.max(0, Math.min(SESSION - 1, i | 0));
  S.i = i; S.si = 0; S.tries = {}; S.chosen = null; S.w = ENG.reset(ENG.rounds[i]); S.hintRung = 0; S.hintCard = false;
  S.closed = false; S.missed = false; S.revealed = false; S.visited[i] = true; S.screen = "walk"; R.fx = {};
  say(stageSay()); R.lastAct = now(); invalidate();
}
function startTool() { if (S.screen !== "intro") return; enterRound(0); }
function restartSession() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(true); enterRound(0); }
function goHome() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(false); invalidate(); }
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
  if (S.tries[id] < 2) { sfx.miss(); say(why, "miss"); return; }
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
  if (S.screen !== "walk" || S.closed || !ready()) return;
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
  if (S.screen !== "walk" || S.closed) return;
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
  if (S && S.screen === "walk" && !S.closed && S.pill.kind !== "hint" && now() - R.lastAct > STUCK_MS) askHint(true);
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
  txt(g, tr("pts", { n: Math.max(0, S.points) }), 1326, 52, { size: "label", anchor: "end", fill: C.ink, maxw: 220 });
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
  var pitch = 66, x1 = 1560, nav = grp(g, { "data-nav": "1" });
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
function tex(key) {   /* a Gemini texture as a fill for any shape: "url(#tx_key)" */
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
  var hasBtn = !S.closed, cw = 1472 - 40 - (hasBtn ? 250 : 0);
  var lay = layoutData(task, cw, ["prompt", "label", "micro"]), th = cardH(lay.lines.length);
  card(g, 64, 108, 1472, th);
  var lh = T[lay.size] * 1.25, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr("check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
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
  el("image", { href: IMG.hero, x: hx, y: hy, width: hw, height: hh, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#heroClip)" }, g);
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
function render() {
  while (main.firstChild) main.removeChild(main.firstChild);
  if (S.screen === "intro" || S.screen === "finish") engEl.style.visibility = "hidden";
  if (S.screen === "intro") introView(main);
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); }
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  post({ type: "state", state: snapshot() }); saveProgress();
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
    phaseDone: S.closed, done: S.finished,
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
  reset: function () { R.finishedFired = false; restartSession(); }, setLang: setLang, setParam: function (n, v) { if (n === "muted") R.sound = !v; }
};
__wl("message", function (e) {
  var d = e.data; if (!d || d.type !== "command") return; var result;
  try { var fn = api[d.method] || (ENG.cmds && ENG.cmds[d.method]); if (typeof fn === "function") result = fn.apply(null, d.args || []); } catch (x) {}
  post({ type: "response", id: d.id, result: result });
});
window.__tool = api;

/* ---------------------------------------------------------------- Fraction Reducer: words */
Object.assign(STR, {
  title: ["Fraction Reducer", "भिन्न सरल करो", "અપૂર્ણાંક સાદો કરો"],
  blurb: ["Divide top and bottom by the same number to reach the simplest fraction!", "ऊपर और नीचे की संख्या को एक ही संख्या से भाग देकर सबसे सरल भिन्न पाओ!", "ઉપર અને નીચેની સંખ્યાને એક જ સંખ્યાથી ભાગીને સૌથી સાદો અપૂર્ણાંક મેળવો!"],
  finishTitle: ["Fractions in lowest terms", "भिन्न सरलतम रूप में", "અપૂર્ણાંક સાદા રૂપમાં"],
  tTask: ["Divide top and bottom by common factors until none is left.", "ऊपर और नीचे को उभयनिष्ठ गुणनखंडों से तब तक भाग दो जब तक कोई न बचे।", "ઉપર અને નીચેને સામાન્ય અવયવોથી ભાગો જ્યાં સુધી કોઈ ન બચે."],
  sayStart: ["Press a divisor: it divides top and bottom together.", "भाजक दबाओ: यह ऊपर और नीचे दोनों को भाग देता है।", "ભાજક દબાવો: તે ઉપર અને નીચે બંનેને ભાગે છે."],
  sayMore: ["Keep dividing, or press Check when you are done.", "भाग देते रहो, या पूरा होने पर जाँचें दबाओ।", "ભાગતા રહો, અથવા પૂરું થાય ત્યારે તપાસો દબાવો."],
  refuse: ["{k} does not divide both ({a} and {b} left over).", "{k} दोनों को पूरा भाग नहीं देता (शेष {a} और {b})।", "{k} બંનેને પૂરો ભાગતો નથી (શેષ {a} અને {b})."],
  missNot: ["Not yet: {n} and {d} can both still be divided by {g}.", "अभी नहीं: {n} और {d} को अब भी {g} से भाग दे सकते हैं।", "હજી નહીં: {n} અને {d} ને હજી {g} થી ભાગી શકાય."],
  rightOne: ["Yes: {an}/{ad}, in one go by the highest common factor {G}.", "सही: {an}/{ad}, एक ही बार में महत्तम समापवर्तक {G} से।", "સાચું: {an}/{ad}, એક જ વારમાં ગુરુત્તમ સામાન્ય અવયવ {G} થી."],
  rightMany: ["Yes: {an}/{ad}. Divide top and bottom by {G}.", "सही: {an}/{ad}। ऊपर और नीचे दोनों को {G} से भाग दो।", "સાચું: {an}/{ad}. ઉપર અને નીચે બંનેને {G} થી ભાગો."],
  ansRed: ["The answer: ({n} ÷ {G}) / ({d} ÷ {G}) = {an}/{ad}.", "उत्तर: ({n} ÷ {G}) / ({d} ÷ {G}) = {an}/{ad}।", "જવાબ: ({n} ÷ {G}) / ({d} ÷ {G}) = {an}/{ad}."],
  hR1: ["What does lowest terms mean?", "सरलतम रूप का क्या मतलब है?", "સાદા રૂપનો શો અર્થ?"],
  hR2: ["Find a number that divides both the numerator and the denominator.", "ऐसी संख्या खोजो जो अंश और हर दोनों को भाग दे।", "એવી સંખ્યા શોધો જે અંશ અને છેદ બંનેને ભાગે."],
  hR3: ["Try 2, then 3, then 5 and 7 until none divides both.", "2, फिर 3, फिर 5 और 7 आज़माओ जब तक कोई दोनों को भाग न दे।", "2, પછી 3, પછી 5 અને 7 અજમાવો જ્યાં સુધી કોઈ બંનેને ન ભાગે."],
  hR4: ["Divide top and bottom by {G}: ({n} ÷ {G}) / ({d} ÷ {G}) = {an}/{ad}.", "ऊपर और नीचे को {G} से भाग दो: ({n} ÷ {G}) / ({d} ÷ {G}) = {an}/{ad}।", "ઉપર અને નીચેને {G} થી ભાગો: ({n} ÷ {G}) / ({d} ÷ {G}) = {an}/{ad}."],
  wR1: ["Find a number that divides both {n} and {d}.", "ऐसी संख्या खोजो जो {n} और {d} दोनों को भाग दे।", "એવી સંખ્યા શોધો જે {n} અને {d} બંનેને ભાગે."],
  wR2: ["Divide both by it, again and again, or once by the highest common factor {G}.", "दोनों को उससे बार-बार भाग दो, या एक बार महत्तम समापवर्तक {G} से।", "બંનેને તેનાથી વારંવાર भागો, અથવા એક વાર ગુરુત્તમ સામાન્ય અવયવ {G} થી."],
  wR3: ["({n} ÷ {G}) / ({d} ÷ {G}) = {an}/{ad}; {an} and {ad} share no factor except 1.", "({n} ÷ {G}) / ({d} ÷ {G}) = {an}/{ad}; {an} और {ad} में 1 के सिवा कोई उभयनिष्ठ गुणनखंड नहीं।", "({n} ÷ {G}) / ({d} ÷ {G}) = {an}/{ad}; {an} અને {ad} માં 1 સિવાય કોઈ સામાન્ય અવયવ નથી."],
  rcParts: ["{n} of {d} equal parts", "{d} बराबर भागों में से {n}", "{d} સરખા ભાગમાંથી {n}"],
  rcMore: ["{n} parts, {d} make one whole", "{n} भाग, {d} से एक पूरा बनता है", "{n} ભાગ, {d} થી એક આખું બને"],
  same: ["Same length", "उतनी ही लंबाई", "એટલી જ લંબાઈ"]
});

/* ---------------------------------------------------------------- the six rounds (plan + textbook; every answer checked with gcd / Fraction in Python) */
var RR = [
  { n: 16, d: 20, an: 4, ad: 5, G: 4 },
  { n: 36, d: 60, an: 3, ad: 5, G: 12 },
  { n: 17, d: 51, an: 1, ad: 3, G: 17 },
  { n: 64, d: 144, an: 4, ad: 9, G: 16 },
  { n: 126, d: 147, an: 6, ad: 7, G: 21 },
  { n: 525, d: 112, an: 75, ad: 16, G: 7 }
];
function rS(r, w) { return { n: w ? w.n : r.n, d: w ? w.d : r.d, an: r.an, ad: r.ad, G: r.G, g: w ? gcd(w.n, w.d) : r.G }; }
function divide(w, k) {
  if (w.n % k || w.d % k) { softMiss(tr("refuse", { k: k, a: w.n % k, b: w.d % k })); return; }
  R.fx.prevD = w.d; w.hist.push([w.n, w.d, k, w.n / k, w.d / k]); w.n /= k; w.d /= k; R.fx.divAt = now(); sfx.pop();
  if (S.pill.kind !== "hint") say(stageSay());
}

function drawHistBox(parent, hist, cx, boxY, boxH, sw) {
  var size = 26;
  function buildItems(sz) {
    var items = [];
    var f0N = String(hist[0][0]), f0D = String(hist[0][1]);
    var tw0 = Math.max(measure(f0N, sz, BOLD), measure(f0D, sz, BOLD)) + 14;
    items.push({ type: "frac", num: f0N, den: f0D, tw: tw0, w: tw0 + 12 });
    hist.forEach(function (h) {
      var eqW = measure(" = ", sz, BOLD);
      items.push({ type: "op", text: " = ", w: eqW });
      var divN = h[0] + " ÷ " + h[2];
      var divD = h[1] + " ÷ " + h[2];
      var twDiv = Math.max(measure(divN, sz, BOLD), measure(divD, sz, BOLD)) + 14;
      items.push({ type: "frac", num: divN, den: divD, tw: twDiv, w: twDiv + 12 });
      items.push({ type: "op", text: " = ", w: eqW });
      var resN = String(h[3]), resD = String(h[4]);
      var twRes = Math.max(measure(resN, sz, BOLD), measure(resD, sz, BOLD)) + 14;
      items.push({ type: "frac", num: resN, den: resD, tw: twRes, w: twRes + 12 });
    });
    return items;
  }
  var items = buildItems(size);
  var totalW = items.reduce(function (sum, it) { return sum + it.w; }, 0);
  if (totalW + 56 > sw) {
    size = 22;
    items = buildItems(size);
    totalW = items.reduce(function (sum, it) { return sum + it.w; }, 0);
  }
  if (totalW + 56 > sw) {
    size = 18;
    items = buildItems(size);
    totalW = items.reduce(function (sum, it) { return sum + it.w; }, 0);
  }
  var boxW = Math.max(280, Math.min(sw, totalW + 56));
  var boxX = cx - boxW / 2;
  var cy = boxY + boxH / 2;
  card(parent, boxX, boxY, boxW, boxH, { r: 22, fill: "#fff" });
  var curX = cx - totalW / 2;
  items.forEach(function (it) {
    if (it.type === "frac") {
      var fracX = curX + it.w / 2;
      el("line", { x1: fracX - it.tw / 2, x2: fracX + it.tw / 2, y1: cy, y2: cy, stroke: C.ink, "stroke-width": Math.max(3, size * 0.07), "stroke-linecap": "round" }, parent);
      var tN = el("text", { x: fracX, y: cy - size * 0.14, "font-size": size, "font-weight": BOLD, "text-anchor": "middle", fill: C.ink, "font-family": FONT }, parent);
      tN.textContent = it.num;
      var tD = el("text", { x: fracX, y: cy + size * 0.88, "font-size": size, "font-weight": BOLD, "text-anchor": "middle", fill: C.ink, "font-family": FONT }, parent);
      tD.textContent = it.den;
    } else {
      var t = el("text", { x: curX, y: cy + size * 0.35, "font-size": size, "font-weight": BOLD, "text-anchor": "start", fill: C.ink, "font-family": FONT }, parent);
      t.textContent = it.text;
    }
    curX += it.w;
  });
}

ENG = {
  rounds: RR,
  steps: function () { return ["act"]; },
  reset: function (r) { return { n: r.n, d: r.d, hist: [], k: 2 }; },
  task: function () { return tr("tTask"); },
  say: function (r, id, w) { return tr(w.hist.length ? "sayMore" : "sayStart"); },
  ready: function () { return true; },
  judge: function (r, id, w) { var g = gcd(w.n, w.d); return g === 1 ? null : { g: g }; },
  reveal: function (r, id, w) { if (gcd(w.n, w.d) > 1) { w.hist.push([w.n, w.d, gcd(w.n, w.d), r.an, r.ad]); w.n = r.an; w.d = r.ad; } },
  pick: function () { return { opts: [], ans: "" }; },
  truth: function (r) { return r.an + "/" + r.ad; },
  msg: function (r, id, kind, j) {
    var s = rS(r, S.w);
    if (kind === "miss") return tr("missNot", { n: s.n, d: s.d, g: j.g });
    if (kind === "ans") { var h = S.w.hist[S.w.hist.length - 1]; s.G = h[2]; s.n = h[0]; s.d = h[1]; return tr("ansRed", s); }   /* the divisor that was applied, to the fraction it was applied to */
    return tr(S.w.hist.length === 1 ? "rightOne" : "rightMany", s);
  },
  hints: function (r) { var s = rS(r); return ["hR1", "hR2", "hR3", "hR4"].map(function (k) { return tr(k, s); }); },
  working: function (r) { var s = rS(r); return ["wR1", "wR2", "wR3"].map(function (k) { return tr(k, s); }); },
  snap: function (r, w) { return { fraction: w.n + "/" + w.d, divisions: w.hist.length }; },
  taps: function (r, id, w) {
    if (r.n === 36) return ["div:2", "div:2", "div:3"];
    if ([2, 3, 5, 7].indexOf(r.G) >= 0) return ["div:" + r.G];
    var o = [], k = w.k; while (k + 5 <= r.G) { o.push("k+5"); k += 5; } while (k < r.G) { o.push("k+1"); k++; } o.push("go"); return o;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, fx = R.fx, closed = S.closed, oy = Math.max(0, Math.floor((bh - 470) / 2)), i;
    /* the big fraction card */
    var cx0 = 50, cw0 = 330, cy0 = 34 + oy, ch0 = 216, L2 = Math.max(String(w.n).length, String(w.d).length), size = L2 >= 3 ? 92 : 110;
    card(g, cx0, cy0, cw0, ch0, { r: 26 });
    var lay = fx.divAt && now() - fx.divAt < 400 ? anim(fx.divAt, 350) : null, fg = grp(g, lay ? { class: "np-lay", style: lay } : {});
    frac(fg, w.n + "/" + w.d, cx0 + cw0 / 2, cy0 + ch0 / 2 - 0.12 * size, size, C.ink);
    /* the divisor buttons */
    var x0 = 410, y1 = 34 + oy, y2 = y1 + 112;
    [2, 3, 5, 7].forEach(function (k, j) {
      bbtn(g, "div:" + k, "Divide by " + k, x0 + j * 164, y1, 150, 104, "÷" + k, function () { divide(w, k); }, { disabled: closed, size: "prompt" });
    });
    /* the custom divisor: a stepper and a divide button */
    function step(id, label, dx, x, d) { bbtn(g, id, label, x, y2, 104, 104, label, function () { w.k = Math.max(2, Math.min(99, w.k + d)); sfx.tick(); }, { kind: "ghost", disabled: closed, size: "label" }); }
    step("k-5", "−5", -5, x0, -5); step("k-1", "−1", -1, x0 + 114, -1);
    el("rect", { x: x0 + 228, y: y2, width: 130, height: 104, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, String(w.k), x0 + 228 + 65, y2 + 104 / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
    step("k+1", "+1", 1, x0 + 368, 1); step("k+5", "+5", 5, x0 + 482, 5);
    bbtn(g, "go", "Divide by " + w.k, x0 + 606, y2, 240, 104, "÷ " + w.k, function () { divide(w, w.k); }, { kind: "warm", disabled: closed, size: "prompt" });
    /* the strip: the same length and shading after every step, only the cells regroup */
    var sx = 70, sw = bw - 140, sy = 272 + oy, sh = 60, Wh = Math.ceil(r.n / r.d), u = sw / Wh, e = sx + u * w.n / w.d;   /* Wh wholes: 525/112 is more than 4 wholes */
    el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 8, fill: tex("pap_n"), stroke: C.edge, "stroke-width": 3 }, g);
    el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 8, fill: "#FFFDF4", "fill-opacity": 0.55 }, g);
    el("rect", { x: sx, y: sy, width: u * w.n / w.d, height: sh, rx: 8, fill: tex("pap_a"), stroke: C.edge, "stroke-width": 3 }, g);
    if (w.d <= 48 && w.d * Wh <= 100) {
      var tg = grp(g, fx.divAt && now() - fx.divAt < 450 ? { class: "np-fade", style: animD(fx.divAt, 0, 400) } : {});
      for (i = 1; i < w.d * Wh; i++) el("line", { x1: sx + u * i / w.d, y1: sy + 3, x2: sx + u * i / w.d, y2: sy + sh - 3, stroke: C.edge, "stroke-opacity": 0.5, "stroke-width": 2 }, tg);
    }
    for (i = 1; i < Wh; i++) el("line", { x1: sx + u * i, y1: sy, x2: sx + u * i, y2: sy + sh, stroke: C.edge, "stroke-width": 5 }, g);   /* where each whole ends */
    el("line", { x1: e, y1: sy - 10, x2: e, y2: sy + sh + 10, stroke: C.brand, "stroke-width": 5, "stroke-linecap": "round" }, g);
    var ly = sy + sh + 40;
    txt(g, tr(w.n > w.d ? "rcMore" : "rcParts", { n: w.n, d: w.d }), sx, ly, { size: "label", fill: C.inkSoft, maxw: sw * 0.55 });
    if (w.hist.length) txt(g, tr("same"), sx + sw, ly, { size: "label", anchor: "end", fill: C.goodDark, maxw: sw * 0.4 });
    /* the log of steps in a white card with stacked fractions */
    if (w.hist.length) {
      drawHistBox(g, w.hist, bw / 2, ly + 14, 90, sw);
    }
  }
};


SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only: the taps that solve the current step, and the right option */
  taps: function () { return ENG.taps(roundOf(), stepId(), S.w); },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; }
};
S = freshState(false);
resumeProgress();
render();
post({ type: "ready", toolId: TOOL_ID, toolKey: "fraction_reducer" });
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
