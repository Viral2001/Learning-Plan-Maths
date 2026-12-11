// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch4_viral_newtools/class8_ch4_trapezium_slider.html ("Trapezium Slider", M5.S23.T23.C179.2D1; the HTML's own id was class8_ch4_trapezium_slider).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M5.S23.T23.C179.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Trapezium Slider board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Trapezium Slider"></svg>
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
/* Trapezium Slider · M5.S23.T23.C179.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 4 Quadrilaterals.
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
var TOOL_ID = "M5.S23.T23.C179.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Trapezium Slider
// KEY: trapezium_slider
// PICS: hero_trapezium

/* NCERT Ganita Prakash Grade 8 ch 4 (Quadrilaterals), the trapezium: two parallel lines carry the sides PQ (base) and SR (top).
   Learning object: each slanting side is a transversal of the two parallel lines, so the two angles along it add up to 180 degrees.
   The model is exact: the top side SR (length TT) sits on the top line, the feet P and Q slide on the bottom line, the lines are HH cm apart.
   The angle at P is atan2(HH, S.x - P.x) and the angle at Q is atan2(HH, Q.x - R.x); the angles at S and R are 180 minus those. Nothing shown is typed in. */
Object.assign(STR, {
  title: ["Trapezium Slider", "समलंब चतुर्भुज स्लाइडर", "સમલંબ ચતુષ્કોણ સ્લાઇડર"],
  blurb: ["Slide the top side. Tilt the slanting sides. Find every angle.", "ऊपर की भुजा सरकाओ। तिरछी भुजाएँ झुकाओ। हर कोण ढूँढो।", "ઉપરની બાજુ સરકાવો. ત્રાંસી બાજુઓ નમાવો. દરેક ખૂણો શોધો."],
  finishTitle: ["Trapezium angles, found without measuring", "बिना नापे मिले समलंब चतुर्भुज के कोण", "માપ્યા વિના મળ્યા સમલંબ ચતુષ્કોણના ખૂણા"],
  /* task card */
  tSetPQ: ["Set angle P to {x}° and angle Q to {y}°.", "कोण P को {x}° और कोण Q को {y}° करो।", "ખૂણો P ને {x}° અને ખૂણો Q ને {y}° કરો."],
  tSetSR: ["Set angle S to {x}° and angle R to {y}°.", "कोण S को {x}° और कोण R को {y}° करो।", "ખૂણો S ને {x}° અને ખૂણો R ને {y}° કરો."],
  tLock: ["Switch the lock on. Set angle P to {x}°.", "ताला लगाओ। कोण P को {x}° करो।", "તાળું લગાવો. ખૂણો P ને {x}° કરો."],
  tPara: ["Slide and tilt until the base angles read {x}° and {y}°.", "जब तक आधार के कोण {x}° और {y}° न हो जाएँ, सरकाओ और झुकाओ।", "આધારના ખૂણા {x}° અને {y}° થાય ત્યાં સુધી સરકાવો અને નમાવો."],
  tFind: ["Angle {B} is {x}°. Find angle {A}.", "कोण {B} = {x}° है। कोण {A} ढूँढो।", "ખૂણો {B} = {x}° છે. ખૂણો {A} શોધો."],
  tEqP: ["Which angle is equal to angle P?", "कौन-सा कोण, कोण P के बराबर है?", "કયો ખૂણો, ખૂણા P જેટલો છે?"],
  tSR: ["How are angles S and R related?", "कोण S और R में क्या संबंध है?", "ખૂણા S અને R વચ્ચે શો સંબંધ છે?"],
  tPairs: ["How many pairs of parallel sides does it have?", "इसकी समानांतर भुजाओं की कितनी जोड़ियाँ हैं?", "તેની સમાંતર બાજુઓની કેટલી જોડ છે?"],
  tNames: ["Which names fit this figure?", "इस आकृति पर कौन-से नाम ठीक बैठते हैं?", "આ આકૃતિને કયાં નામ બંધબેસે છે?"],
  tAdd: ["Add the four angles, one press at a time.", "चारों कोण जोड़ो, एक बार में एक।", "ચારેય ખૂણા ઉમેરો, એક વારમાં એક."],
  tCmp: ["Compare the total with 360°.", "कुल की तुलना 360° से करो।", "કુલની સરખામણી 360° સાથે કરો."],
  /* answer options */
  oAngQ: ["Angle Q", "कोण Q", "ખૂણો Q"], oAngS: ["Angle S", "कोण S", "ખૂણો S"], oAngR: ["Angle R", "कोण R", "ખૂણો R"],
  oEq: ["Equal", "बराबर", "સરખા"], oSbig: ["S is bigger", "S बड़ा है", "S મોટો છે"], oRbig: ["R is bigger", "R बड़ा है", "R મોટો છે"],
  oOne: ["One pair", "एक जोड़ी", "એક જોડ"], oTwo: ["Two pairs", "दो जोड़ियाँ", "બે જોડ"], oNone: ["No pair", "कोई नहीं", "એકેય નહીં"],
  oTrapOnly: ["Trapezium only", "सिर्फ़ समलंब चतुर्भुज", "ફક્ત સમલંબ ચતુષ્કોણ"], oParaOnly: ["Parallelogram only", "सिर्फ़ समांतर चतुर्भुज", "ફક્ત સમાંતર ચતુષ્કોણ"], oBoth: ["Both names", "दोनों नाम", "બંને નામ"],
  oEq360: ["Same as 360°", "360° के बराबर", "360° જેટલો"], oLess360: ["Less than 360°", "360° से कम", "360° થી ઓછો"], oMore360: ["More than 360°", "360° से अधिक", "360° થી વધુ"],
  /* board words */
  lockOn: ["Lock on", "ताला लगा", "તાળું લાગ્યું"], lockOff: ["Lock off", "ताला खुला", "તાળું ખુલ્લું"],
  addNext: ["Add angle", "कोण जोड़ो", "ખૂણો ઉમેરો"], totalW: ["Total", "कुल", "કુલ"],
  nameBoth: ["Parallelogram and trapezium", "समांतर चतुर्भुज और समलंब चतुर्भुज", "સમાંતર ચતુષ્કોણ અને સમલંબ ચતુષ્કોણ"],
  /* the pill: what to do */
  sayPQ: ["Drag P and Q along the line.", "P और Q को रेखा पर खींचो।", "P અને Q ને રેખા પર ખેંચો."],
  saySR: ["Drag S and R along the top line.", "S और R को ऊपरी रेखा पर खींचो।", "S અને R ને ઉપરની રેખા પર ખેંચો."],
  sayLock: ["Press the lock, then drag P.", "ताला दबाओ, फिर P खींचो।", "તાળું દબાવો, પછી P ખેંચો."],
  sayPara: ["Drag P, Q or the top bar.", "P, Q या ऊपरी पट्टी खींचो।", "P, Q કે ઉપરની પટ્ટી ખેંચો."],
  sayAdd: ["Press the button for each angle.", "हर कोण के लिए बटन दबाओ।", "દરેક ખૂણા માટે બટન દબાવો."],
  sayPick: ["Think about the slanting side. Pick one.", "तिरछी भुजा के बारे में सोचो। चुनो।", "ત્રાંસી બાજુ વિશે વિચારો. પસંદ કરો."],
  sayLook: ["Look at the figure. Pick one.", "आकृति देखो। एक चुनो।", "આકૃતિ જુઓ. એક પસંદ કરો."],
  /* the pill: things that happen */
  mOff: ["These angles do not fit the page.", "ये कोण पन्ने पर नहीं समाते।", "આ ખૂણા પાના પર સમાતા નથી."],
  mLockSl: ["Switch the lock off to slide the top.", "ऊपर सरकाने के लिए ताला खोलो।", "ઉપર સરકાવવા તાળું ખોલો."],
  mLockOn: ["Slanting sides are equal now.", "तिरछी भुजाएँ अब बराबर हैं।", "ત્રાંસી બાજુઓ હવે સરખી છે."],
  mLockOff: ["Lock off. The sides can differ.", "ताला खुला। भुजाएँ अलग हो सकती हैं।", "તાળું ખુલ્લું. બાજુઓ જુદી હોઈ શકે."],
  mReady: ["Looks right. Press Check.", "ठीक लग रहा है। जाँचें दबाओ।", "બરાબર લાગે છે. તપાસો દબાવો."],
  mAdded: ["Added {x}°. Total so far {t}°.", "{x}° जुड़ा। अब तक कुल {t}°।", "{x}° ઉમેર્યા. અત્યાર સુધી કુલ {t}°."],
  mAddAll: ["All four added. Total {t}°.", "चारों जुड़ गए। कुल {t}°।", "ચારેય ઉમેરાયા. કુલ {t}°."],
  mLockFirst: ["Switch the lock on first.", "पहले ताला लगाओ।", "પહેલાં તાળું લગાવો."],
  /* right */
  rSet: ["Set! Now look at the slanting sides.", "ठीक! अब तिरछी भुजाएँ देखो।", "બરાબર! હવે ત્રાંસી બાજુઓ જુઓ."],
  rLockSet: ["Lock on, P = {x}°. Now read the angles.", "ताला लगा, P = {x}°। अब कोण पढ़ो।", "તાળું લાગ્યું, P = {x}°. હવે ખૂણા વાંચો."],
  rPara: ["Parallelogram! Both pairs are parallel.", "समांतर चतुर्भुज! दोनों जोड़ियाँ समानांतर।", "સમાંતર ચતુષ્કોણ! બંને જોડ સમાંતર છે."],
  rAdd: ["The four angles add up to {t}°.", "चारों कोणों का योग {t}° है।", "ચારેય ખૂણાનો સરવાળો {t}° છે."],
  rSupp: ["Yes! {x}° + {y}° = 180°.", "हाँ! {x}° + {y}° = 180°।", "હા! {x}° + {y}° = 180°."],
  rEqP: ["Yes! Q is {x}°, equal to P.", "हाँ! Q = {x}° है, P के बराबर।", "હા! Q = {x}° છે, P જેટલો."],
  rEqSR: ["Yes! S and R are both {x}°.", "हाँ! S और R दोनों {x}° हैं।", "હા! S અને R બંને {x}° છે."],
  rPairs: ["Yes, two pairs of parallel sides.", "हाँ, समानांतर भुजाओं की दो जोड़ियाँ।", "હા, સમાંતર બાજુઓની બે જોડ."],
  rNames: ["Yes! A parallelogram is a trapezium too.", "हाँ! समांतर चतुर्भुज भी समलंब चतुर्भुज है।", "હા! સમાંતર ચતુષ્કોણ પણ સમલંબ છે."],
  rCmp: ["Yes! It equals 360°.", "हाँ! यह 360° के बराबर है।", "હા! તે 360° જેટલો છે."],
  /* miss */
  mSet: ["{A} is {a}° and {B} is {b}°. Need {x}° and {y}°.", "{A} = {a}° और {B} = {b}° है। चाहिए {x}° और {y}°।", "{A} = {a}°, {B} = {b}° છે. જોઈએ {x}° અને {y}°."],
  mSetLock: ["Angle P is {a}°. Need {x}°.", "कोण P = {a}° है। चाहिए {x}°।", "ખૂણો P = {a}° છે. જોઈએ {x}°."],
  mSetPara: ["Now {a}° and {b}°. Need {x}° and {y}°.", "अभी {a}° और {b}° हैं। चाहिए {x}° और {y}°।", "હમણાં {a}° અને {b}° છે. જોઈએ {x}° અને {y}°."],
  mArc: ["Check the 180° arc on the slanting side.", "तिरछी भुजा पर 180° का चाप देखो।", "ત્રાંસી બાજુ પરનો 180° નો ચાપ જુઓ."],
  mLook: ["Look at the figure again.", "आकृति को फिर देखो।", "આકૃતિને ફરી જુઓ."],
  /* reveal */
  aSet: ["Here is the figure with the right angles.", "सही कोणों वाली आकृति यह रही।", "સાચા ખૂણા સાથેની આકૃતિ આ રહી."],
  aSupp: ["{x}° + {y}° = 180°, so angle {A} is {y}°.", "{x}° + {y}° = 180°, इसलिए कोण {A} = {y}°।", "{x}° + {y}° = 180°, તેથી ખૂણો {A} = {y}° છે."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: three rungs, orienting -> strategic -> specific */
  hPar: ["Which sides are parallel? Which slant?", "कौन-सी भुजाएँ समानांतर हैं? कौन-सी तिरछी?", "કઈ બાજુઓ સમાંતર છે? કઈ ત્રાંસી?"],
  hSet2: ["Drag P and Q along the line.", "P और Q को रेखा पर खींचो।", "P અને Q ને રેખા પર ખેંચો."],
  hSet3: ["Make {A} read {x}° and {B} read {y}°.", "{A} को {x}° और {B} को {y}° करो।", "{A} ને {x}° અને {B} ને {y}° કરો."],
  hSetSR2: ["Drag S and R along the top line.", "S और R को ऊपरी रेखा पर खींचो।", "S અને R ને ઉપરની રેખા પર ખેંચો."],
  hLk1: ["The lock keeps the slanting sides equal.", "ताला तिरछी भुजाओं को बराबर रखता है।", "તાળું ત્રાંસી બાજુઓને સરખી રાખે છે."],
  hLk2: ["Press the lock, then drag P.", "ताला दबाओ, फिर P खींचो।", "તાળું દબાવો, પછી P ખેંચો."],
  hLk3: ["Make angle P read {x}°.", "कोण P को {x}° करो।", "ખૂણો P ને {x}° કરો."],
  hPa1: ["Both slanting sides must become parallel.", "दोनों तिरछी भुजाएँ समानांतर होनी चाहिए।", "બંને ત્રાંસી બાજુઓ સમાંતર થવી જોઈએ."],
  hPa2: ["Then the base angles add up to 180°.", "तब आधार के कोणों का योग 180° होगा।", "ત્યારે આધારના ખૂણાનો સરવાળો 180° થશે."],
  hPa3: ["Set P to {x}° and Q to {y}°.", "P को {x}° और Q को {y}° करो।", "P ને {x}° અને Q ને {y}° કરો."],
  hSu2: ["A slanting side is a transversal: sum 180°.", "तिरछी भुजा तिर्यक रेखा है: योग 180°।", "ત્રાંસી બાજુ છેદિકા છે: ખૂણાનો સરવાળો 180°."],
  hSu3: ["{x}° at {B}, so {A} is 180° − {x}° = {y}°.", "{B} पर {x}°, तो {A} = 180° − {x}° = {y}°।", "{B} પર {x}°, તો {A} = 180° − {x}° = {y}°."],
  hEq1: ["What does the lock keep equal?", "ताला क्या बराबर रखता है?", "તાળું શું સરખું રાખે છે?"],
  hEq2: ["Equal slanting sides: equal base angles.", "बराबर तिरछी भुजाएँ: बराबर आधार कोण।", "સરખી ત્રાંસી બાજુ: સરખા આધાર ખૂણા."],
  hEq3: ["Compare the angles at P and at Q.", "P और Q के कोणों की तुलना करो।", "P અને Q ના ખૂણા સરખાવો."],
  hSR1: ["Compare the two top angles.", "ऊपर के दोनों कोणों की तुलना करो।", "ઉપરના બંને ખૂણા સરખાવો."],
  hSR2: ["Each is 180° minus its base angle.", "हर एक = 180° − आधार का कोण।", "દરેક = 180° − આધારનો ખૂણો."],
  hSR3: ["Equal base angles give equal top angles.", "बराबर आधार कोणों से ऊपरी कोण बराबर।", "સરખા આધાર ખૂણાથી ઉપરના ખૂણા સરખા."],
  hPr1: ["Which sides are parallel now?", "अब कौन-सी भुजाएँ समानांतर हैं?", "હવે કઈ બાજુઓ સમાંતર છે?"],
  hPr2: ["Look at the slanting sides too.", "तिरछी भुजाओं को भी देखो।", "ત્રાંસી બાજુઓને પણ જુઓ."],
  hPr3: ["Both pairs of opposite sides are parallel.", "सामने की दोनों जोड़ियाँ समानांतर हैं।", "સામસામેની બંને જોડ સમાંતર છે."],
  hNm1: ["At least one parallel pair is enough.", "कम से कम एक जोड़ी समानांतर काफ़ी है।", "ઓછામાં ઓછી એક જોડ સમાંતર હોય તો ચાલે."],
  hNm2: ["How many pairs does this figure have?", "इस आकृति में कितनी जोड़ियाँ हैं?", "આ આકૃતિમાં કેટલી જોડ છે?"],
  hNm3: ["It has two pairs, so both names fit.", "इसमें दो जोड़ियाँ हैं, दोनों नाम ठीक।", "તેમાં બે જોડ છે, બંને નામ બંધબેસે."],
  hAd1: ["Add them one by one.", "एक-एक करके जोड़ो।", "એક પછી એક ઉમેરો."],
  hAd2: ["Press the button four times.", "बटन चार बार दबाओ।", "બટન ચાર વાર દબાવો."],
  hAd3: ["P, Q, S, R: {a}° + {b}° + {c}° + {d}°.", "P, Q, S, R: {a}° + {b}° + {c}° + {d}°।", "P, Q, S, R: {a}° + {b}° + {c}° + {d}°."],
  hCm1: ["360° is the angle sum of a quadrilateral.", "चतुर्भुज के कोणों का योग 360° होता है।", "ચતુષ્કોણના ખૂણાનો સરવાળો 360° થાય."],
  hCm2: ["Is the total more, less or the same?", "कुल अधिक, कम या बराबर है?", "કુલ વધુ, ઓછો કે સરખો છે?"],
  hCm3: ["Your total is {t}°.", "आपका कुल {t}° है।", "તમારો કુલ {t}° છે."],
  /* the working shown after the hints */
  wA: ["A slanting side is a transversal of both parallel lines.", "तिरछी भुजा दोनों समानांतर रेखाओं की तिर्यक रेखा है।", "ત્રાંસી બાજુ બંને સમાંતર રેખાઓની છેદિકા છે."],
  wB: ["So the two angles along it add up to 180°.", "इसलिए उसके दोनों कोणों का योग 180° होता है।", "તેથી તેના બંને ખૂણાનો સરવાળો 180° થાય છે."],
  wC: ["Equal slanting sides give equal base angles.", "बराबर तिरछी भुजाओं से आधार के कोण बराबर होते हैं।", "સરખી ત્રાંસી બાજુથી આધારના ખૂણા સરખા થાય છે."],
  wD: ["Parallel slanting sides make a parallelogram.", "तिरछी भुजाएँ समानांतर हों तो समांतर चतुर्भुज बनता है।", "ત્રાંસી બાજુઓ સમાંતર હોય તો સમાંતર ચતુષ્કોણ બને છે."],
  wE: ["It still has a parallel pair: a trapezium too.", "इसमें समानांतर जोड़ी है ही: यह समलंब चतुर्भुज भी है।", "તેમાં સમાંતર જોડ છે જ: તે સમલંબ પણ છે."],
  wF: ["Two slanting sides: 180° + 180° = 360°.", "दो तिरछी भुजाएँ: 180° + 180° = 360°।", "બે ત્રાંસી બાજુ: 180° + 180° = 360°."],
  /* the first-time "How to play" cards (ENG.guide): the drag rounds, then the lock rounds */
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  gD1: ["Drag a purple dot to tilt a slanting side.", "बैंगनी बिंदु खींचकर तिरछी भुजा झुकाओ।", "જાંબલી બિંદુ ખેંચીને ત્રાંસી બાજુ નમાવો."],
  gD2: ["It moves 5° at a time. Watch the angles change.", "यह 5° करके चलता है। कोण बदलते देखो।", "તે 5° કરીને ખસે છે. ખૂણા બદલાતા જુઓ."],
  gD3: ["Make the angles in the task, then press Check.", "काम में दिए कोण बनाओ, फिर जाँचें दबाओ।", "કાર્યમાં આપેલા ખૂણા બનાવો, પછી તપાસો દબાવો."],
  gL1: ["The lock keeps both slanting sides equal. The marks show it.", "ताला दोनों तिरछी भुजाओं को बराबर रखता है। निशान यही दिखाते हैं।", "તાળું બંને ત્રાંસી બાજુઓને સરખી રાખે છે. નિશાન એ જ બતાવે છે."],
  gL2: ["Switching it on moves side QR to match side PS.", "ताला लगाते ही भुजा QR, भुजा PS जैसी हो जाती है।", "તાળું લગાવતાં જ બાજુ QR, બાજુ PS જેવી થઈ જાય છે."],
  gL3: ["Then drag P: side QR tilts with it.", "फिर P खींचो: भुजा QR भी साथ झुकती है।", "પછી P ખેંચો: બાજુ QR પણ સાથે નમે છે."]
});

/* ---- the model ---- */
var HH = 4, TT = 7, XL = 6.4, AMIN = 40, AMAX = 140, MINBASE = 1.8, SNAP = 5;   /* cm: line gap, top side length, page half-width; angle range; shortest base; a drag moves an angle in 5° steps */
var G = { X0: 0, yT: 0, yB: 0, k: 50 };
function cotD(a) { return 1 / Math.tan(a * D2R); }
function aAl(w) { return Math.atan2(HH, w.s - w.p) / D2R; }
function aBe(w) { return Math.atan2(HH, w.q - (w.s + TT)) / D2R; }
function angs(w) { var a = Math.round(aAl(w)), b = Math.round(aBe(w)); return { P: a, Q: b, S: 180 - a, R: 180 - b }; }
function fits(p, q, s) {   /* every vertex on the page, a base that is not tiny, both base angles in range */
  if (Math.abs(p) > XL || Math.abs(q) > XL || Math.abs(s) > XL || Math.abs(s + TT) > XL || q - p < MINBASE) return false;
  var a = Math.atan2(HH, s - p) / D2R, b = Math.atan2(HH, q - (s + TT)) / D2R;
  return a >= AMIN - 0.001 && a <= AMAX + 0.001 && b >= AMIN - 0.001 && b <= AMAX + 0.001;
}
function setBase(w, a, b) {   /* put the base angles at exactly a and b (the top side stays, or re-centres if the figure would leave the page); false if that does not fit */
  if (a < AMIN || a > AMAX || b < AMIN || b > AMAX) return false;
  var dp = -HH * cotD(a), dq = TT + HH * cotD(b), s = w.s;
  if (!fits(s + dp, s + dq, s)) { s = -(Math.min(dp, 0) + Math.max(dq, TT)) / 2; if (!fits(s + dp, s + dq, s)) return false; }
  w.s = s; w.p = s + dp; w.q = s + dq; return true;
}
function snapA(deg) { return clampN(Math.round(deg / SNAP) * SNAP, AMIN, AMAX); }
function dragFoot(w, which, xcm) {   /* drag a foot along the bottom line: the slanting side tilts, its angle snaps to 5° */
  if (which === "P") { var a = snapA(Math.atan2(HH, w.s - xcm) / D2R); setBase(w, a, w.lock ? a : aBe(w)); }
  else { var b = snapA(Math.atan2(HH, xcm - (w.s + TT)) / D2R); setBase(w, w.lock ? b : aAl(w), b); }
}
function dragCorner(w, which, xcm) {   /* drag S or R along the top line: that slanting side tilts about its foot (5° steps); the other side moves along unchanged */
  var a = aAl(w), b = aBe(w), p = w.p, q = w.q, s;
  if (which === "S") { a = snapA(Math.atan2(HH, xcm - w.p) / D2R); s = w.p + HH * cotD(a); q = w.q + s - w.s; }
  else { b = snapA(Math.atan2(HH, w.q - xcm) / D2R); s = w.q - HH * cotD(b) - TT; p = w.p + s - w.s; }
  if (fits(p, q, s)) { w.p = p; w.q = q; w.s = s; } else setBase(w, a, b);   /* near the page edge the figure re-centres */
}
function dragTop(w, xcm) {   /* slide the top side along its line (the feet stay): s is limited so both base angles stay in range */
  var span = HH * cotD(AMIN), lo = Math.max(w.p - span, w.q - TT - span, -XL), hi = Math.min(w.p + span, w.q - TT + span, XL - TT);
  if (lo > hi) return;
  w.s = Math.round(clampN(xcm - TT / 2, lo, hi) * 20) / 20;
}
function isPara(w) { var a = angs(w); return a.P + a.Q === 180; }
function mkState(r) {
  var w = { s: -TT / 2, p: 0, q: 0, lock: false, moves: 0, drag: null, added: 0 };
  setBase(w, r.a0, r.b0); return w;
}

/* ---- the rounds ---- */
function sup(known, ask) { return { t: "supp", known: known, ask: ask }; }
var RR = [
  { k: "pred", steps: ["set", "pickA", "pickB"], ctl: ["P", "Q"], a0: 80, b0: 65, tgt: [70, 55], hide: { S: "pickA", R: "pickB" }, pk: { pickA: sup("P", "S"), pickB: sup("Q", "R") } },
  { k: "find", steps: ["set", "pickA", "pickB"], ctl: ["S", "R"], a0: 70, b0: 60, tgt: [105, 135], hide: { P: "pickA", Q: "pickB" }, pk: { pickA: sup("S", "P"), pickB: sup("R", "Q") } },
  { k: "lock1", steps: ["set", "pickA", "pickB"], ctl: ["P", "Q"], a0: 90, b0: 70, tgt: [100], lockUse: true, hide: { S: "pickB", R: "pickB" }, pk: { pickA: { t: "eqP", opts: ["oAngS", "oAngQ", "oAngR"], ans: 1 }, pickB: sup("P", "S") } },
  { k: "lock2", steps: ["set", "pickA", "pickB"], ctl: ["P", "Q"], a0: 75, b0: 60, tgt: [65], lockUse: true, hide: { S: "pickA", R: "pickA" }, pk: { pickA: sup("P", "S"), pickB: { t: "eqSR", opts: ["oSbig", "oRbig", "oEq"], ans: 2 } } },
  { k: "para", steps: ["set", "pickA", "pickB"], ctl: ["P", "Q"], a0: 75, b0: 95, tgt: [70, 110], pk: { pickA: { t: "pairs", opts: ["oOne", "oTwo", "oNone"], ans: 1 }, pickB: { t: "names", opts: ["oTrapOnly", "oParaOnly", "oBoth"], ans: 2 } } },
  { k: "sum", steps: ["add", "pickA"], ctl: ["P", "Q"], a0: 70, b0: 55, pk: { pickA: { t: "cmp", opts: ["oMore360", "oEq360", "oLess360"], ans: 1 } } }
];
function rSetPair(r) { return r.k === "find" ? ["S", "R"] : ["P", "Q"]; }
function isShown(r, name) {
  var h = r.hide && r.hide[name]; if (!h || S.closed) return true;
  return S.si > r.steps.indexOf(h);
}
function setMiss(r, w) {   /* null when the step's target is met, else what is off */
  var a = angs(w), A;
  if (r.k === "pred") return a.P === r.tgt[0] && a.Q === r.tgt[1] ? null : { A: "P", B: "Q", a: a.P, b: a.Q, x: r.tgt[0], y: r.tgt[1] };
  if (r.k === "find") return a.S === r.tgt[0] && a.R === r.tgt[1] ? null : { A: "S", B: "R", a: a.S, b: a.R, x: r.tgt[0], y: r.tgt[1] };
  if (r.k === "lock1" || r.k === "lock2") {
    if (!w.lock) return { kind: "lock" };
    return a.P === r.tgt[0] ? null : { kind: "ang", a: a.P, x: r.tgt[0] };
  }
  if (r.k === "para") return (a.P === 70 && a.Q === 110) || (a.P === 110 && a.Q === 70) ? null : { kind: "para", a: a.P, b: a.Q, x: 70, y: 110 };
  return null;
}
function putTarget(r, w) {   /* the board in the state the step asks for */
  if (r.k === "pred") setBase(w, r.tgt[0], r.tgt[1]);
  else if (r.k === "find") setBase(w, 180 - r.tgt[0], 180 - r.tgt[1]);
  else if (r.k === "lock1" || r.k === "lock2") { w.lock = true; w.s = -TT / 2; setBase(w, r.tgt[0], r.tgt[0]); }
  else if (r.k === "para") { w.lock = false; setBase(w, 70, 110); }
  w.moves = Math.max(w.moves, 1);
}
function pickOf(r, id) {
  var p = r.pk[id], A = angs(S.w), o, ans, c, i;
  if (p.t === "supp") {
    var x = A[p.known], y = A[p.ask], other = p.ask === "S" ? "R" : p.ask === "R" ? "S" : p.ask === "P" ? "Q" : "P";
    c = [A[other], 90 - x, 2 * x, 90]; var z = null;
    for (i = 0; i < c.length; i++) if (c[i] > 0 && c[i] < 180 && c[i] !== x && c[i] !== y) { z = c[i]; break; }
    o = [y, x, z].sort(function (m, n) { return m - n; }); ans = y + "°";
    return { opts: o.map(function (n) { return n + "°"; }), ans: ans };
  }
  return { opts: p.opts.map(function (k) { return tr(k); }), ans: tr(p.opts[p.ans]) };
}
function pickTask(r, id) {
  var p = r.pk[id], A = angs(S.w);
  if (p.t === "supp") return tr("tFind", { A: p.ask, B: p.known, x: A[p.known] });
  return tr(p.t === "eqP" ? "tEqP" : p.t === "eqSR" ? "tSR" : p.t === "pairs" ? "tPairs" : p.t === "names" ? "tNames" : "tCmp");
}
function totalOf(w) { var A = angs(w); return A.P + A.Q + A.S + A.R; }
function addList(w) { var A = angs(w); return [A.P, A.Q, A.S, A.R].slice(0, w.added); }

function afterAct(r, w) {
  w.moves++; var id = stepId();
  if (id === "set" && !setMiss(r, w)) say(tr("mReady"), "info");
}
function toggleLock() {
  var w = S.w, r = roundOf();
  if (!w.lock) {
    var s0 = w.s, a = Math.round(aAl(w)); w.s = -TT / 2;
    if (!setBase(w, a, a)) { w.s = s0; softMiss(tr("mOff")); return; }
    w.lock = true; sfx.fold(); say(tr("mLockOn"), "info");
  } else { w.lock = false; sfx.tick(); say(tr("mLockOff"), "info"); }
  afterAct(r, w);
}
function addNext() {
  var w = S.w, A = angs(w), v = [A.P, A.Q, A.S, A.R];
  if (w.added >= 4) return;
  w.added++; w.moves++; sfx.pop();
  var t = v.slice(0, w.added).reduce(function (m, n) { return m + n; }, 0);
  say(w.added >= 4 ? tr("mAddAll", { t: t }) : tr("mAdded", { x: v[w.added - 1], t: t }), "info");
}

function lockIcon(on) {
  return function (g, cx, cy, col) {
    el("rect", { x: cx - 14, y: cy - 2, width: 28, height: 22, rx: 5, fill: col }, g);
    el("path", { d: on ? "M" + (cx - 8) + " " + (cy - 2) + " v-9 a8 8 0 0 1 16 0 v9" : "M" + (cx - 8) + " " + (cy - 2) + " v-13 a8 8 0 0 1 16 0 v2", fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
  };
}
function plusIcon(g, cx, cy, col) { gline(g, [cx - 13, cy], [cx + 13, cy], col, 6); gline(g, [cx, cy - 13], [cx, cy + 13], col, 6); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return mkState(r); },
  task: function (r, id, w) {
    if (isPick(id)) return pickTask(r, id);
    if (id === "add") return tr("tAdd");
    if (r.k === "pred") return tr("tSetPQ", { x: r.tgt[0], y: r.tgt[1] });
    if (r.k === "find") return tr("tSetSR", { x: r.tgt[0], y: r.tgt[1] });
    if (r.k === "para") return tr("tPara", { x: 70, y: 110 });
    return tr("tLock", { x: r.tgt[0] });
  },
  say: function (r, id) {
    if (id === "add") return tr("sayAdd");
    if (isPick(id)) return tr(r.pk[id].t === "supp" ? "sayPick" : "sayLook");
    return tr(r.k === "find" ? "saySR" : r.k === "para" ? "sayPara" : r.lockUse ? "sayLock" : "sayPQ");
  },
  ready: function (r, id, w) { return id === "add" ? w.added >= 4 : id === "set" ? w.moves > 0 : true; },
  judge: function (r, id, w) { return id === "set" ? setMiss(r, w) : null; },
  reveal: function (r, id, w) { if (id === "set") putTarget(r, w); if (id === "add") w.added = 4; },
  pick: function (r, id) { return pickOf(r, id); },
  truth: function (r) { var id = r.steps[r.steps.length - 1]; return isPick(id) ? pickOf(r, id).ans : ""; },
  msg: function (r, id, kind, j) {
    var A = angs(S.w);
    if (id === "set") {
      if (kind === "right") return r.lockUse ? tr("rLockSet", { x: r.tgt[0] }) : tr("rSet");
      if (kind === "ans") return tr("aSet");
      if (!j) return tr("mLook");
      if (j.kind === "lock") return tr("mLockFirst");
      if (j.kind === "ang") return tr("mSetLock", { a: j.a, x: j.x });
      if (j.kind === "para") return tr("mSetPara", { a: j.a, b: j.b, x: j.x, y: j.y });
      return tr("mSet", j);
    }
    if (id === "add") return tr("rAdd", { t: totalOf(S.w) });
    var p = r.pk[id];
    if (p.t === "supp") {
      var x = A[p.known], y = A[p.ask];
      if (kind === "right") return tr("rSupp", { x: x, y: y });
      return kind === "ans" ? tr("aSupp", { x: x, y: y, A: p.ask }) : tr("mArc");
    }
    if (kind === "ans") return tr("aPick");
    if (kind === "miss") return tr("mLook");
    return p.t === "eqP" ? tr("rEqP", { x: A.Q }) : p.t === "eqSR" ? tr("rEqSR", { x: A.S }) : p.t === "pairs" ? tr("rPairs") : p.t === "names" ? tr("rNames") : tr("rCmp");
  },
  hints: function (r, id, w) {
    var A = angs(w);
    if (id === "set") {
      if (r.k === "pred" || r.k === "find") { var pr = rSetPair(r); return [tr("hPar"), tr(r.k === "find" ? "hSetSR2" : "hSet2"), tr("hSet3", { A: pr[0], B: pr[1], x: r.tgt[0], y: r.tgt[1] })]; }
      if (r.k === "para") return [tr("hPa1"), tr("hPa2"), tr("hPa3", { x: 70, y: 110 })];
      return [tr("hLk1"), tr("hLk2"), tr("hLk3", { x: r.tgt[0] })];
    }
    if (id === "add") return [tr("hAd1"), tr("hAd2"), tr("hAd3", { a: A.P, b: A.Q, c: A.S, d: A.R })];
    var p = r.pk[id];
    if (p.t === "supp") return [tr("hPar"), tr("hSu2"), tr("hSu3", { A: p.ask, B: p.known, x: A[p.known], y: A[p.ask] })];
    if (p.t === "eqP") return [tr("hEq1"), tr("hEq2"), tr("hEq3")];
    if (p.t === "eqSR") return [tr("hSR1"), tr("hSR2"), tr("hSR3")];
    if (p.t === "pairs") return [tr("hPr1"), tr("hPr2"), tr("hPr3")];
    if (p.t === "names") return [tr("hNm1"), tr("hNm2"), tr("hNm3")];
    return [tr("hCm1"), tr("hCm2"), tr("hCm3", { t: totalOf(w) })];
  },
  working: function (r) {
    if (r.k === "para") return [tr("wD"), tr("wE")];
    if (r.k === "sum") return [tr("wA"), tr("wF")];
    if (r.lockUse) return [tr("wA"), tr("wB"), tr("wC")];
    return [tr("wA"), tr("wB")];
  },
  snap: function (r, w, id) {
    var A = angs(w), o = { lock: !!w.lock, cardIndex: S.i, baseAngleP: isShown(r, "P") ? A.P : null, baseAngleQ: isShown(r, "Q") ? A.Q : null,
      topAngles: [isShown(r, "S") ? A.S : null, isShown(r, "R") ? A.R : null], anglesAdded: w.added };
    if (r.k === "para") o.parallelogram = isPara(w);
    return o;
  },
  solve: function (r, id, w) {
    if (id === "set") putTarget(r, w);
    if (id === "add") { w.added = 4; w.moves = Math.max(1, w.moves); }
  },
  wrong: function (r, id, w) {
    if (id === "set") { w.lock = r.lockUse ? true : false; if (w.lock) w.s = -TT / 2; setBase(w, r.k === "find" ? 105 : r.k === "para" ? 80 : r.k === "lock1" ? 90 : r.k === "lock2" ? 80 : 75, r.k === "find" ? 50 : r.k === "para" ? 80 : r.k === "lock1" || r.k === "lock2" ? (r.k === "lock1" ? 90 : 80) : 60); w.moves = 1; }
  },
  guideKey: function (r) { return r.lockUse ? "lock" : "drag"; },   /* shown the first time a drag round and the first time a lock round opens */
  guide: function (r) {
    return r.lockUse ? [{ pic: "lock", t: tr("gL1") }, { pic: "match", t: tr("gL2") }, { pic: "both", t: tr("gL3") }]
      : [{ pic: "dot", t: tr("gD1") }, { pic: "snap", t: tr("gD2") }, { pic: "check", t: tr("gD3") }];
  },
  guideArt: function (g, pic, cx, cy) {
    function trap(x0, a, b, lock, dot) {   /* a small trapezium between two short parallel lines, base angles a and b */
      var y1 = cy + 30, y0 = cy - 46, hgt = 76, top = 70, s = x0 - top / 2, P = [s - hgt * cotD(a), y1], Q = [s + top + hgt * cotD(b), y1], Sv = [s, y0], Rv = [s + top, y0];
      gline(g, [x0 - 115, y0], [x0 + 115, y0], C.accentDark, 4); gline(g, [x0 - 115, y1], [x0 + 115, y1], C.accentDark, 4);
      el("path", { d: pathOf([P, Q, Rv, Sv]), fill: C.accentPale, stroke: "none" }, g);
      gline(g, P, Sv, C.coral, 6); gline(g, Q, Rv, C.coral, 6);
      if (lock) { equalTicks(g, P, Sv, 1, C.coralDark, 14); equalTicks(g, Q, Rv, 1, C.coralDark, 14); }
      if (dot) el("circle", { cx: P[0], cy: P[1], r: 13, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
      return P;
    }
    function arrow(x, y, len) { el("path", { d: "M" + (x - len) + " " + y + " h" + 2 * len + " m-12 -12 l12 12 l-12 12 M" + (x - len + 12) + " " + (y - 12) + " l-12 12 l12 12", fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
    if (pic === "dot") { var p = trap(cx, 70, 60, false, true); arrow(p[0], cy + 58, 34); }
    else if (pic === "snap") {   /* an angle with its value stepping by 5° */
      gline(g, [cx - 120, cy + 40], [cx + 10, cy + 40], C.accentDark, 5); gline(g, [cx - 120, cy + 40], [cx - 120 + 110 * Math.cos(60 * D2R), cy + 40 - 110 * Math.sin(60 * D2R)], C.coral, 6);
      el("path", { d: "M" + (cx - 120) + " " + (cy + 40) + " L" + arcXY([cx - 120, cy + 40], 40, -60, 0).slice(1) + " Z", fill: C.purple, "fill-opacity": 0.2, stroke: C.purple, "stroke-width": 3 }, g);
      chip(g, cx + 70, cy, "+5°", { size: "micro", fill: "#fff", stroke: C.purple, ink: C.purple });
    } else if (pic === "check") {
      el("rect", { x: cx - 112, y: cy - 30, width: 150, height: 60, rx: 30, fill: "url(#gAccent)" }, g); txt(g, tr("check"), cx - 37, cy + 11, { size: "micro", anchor: "middle", fill: "#fff", maxw: 130 });
      el("circle", { cx: cx + 84, cy: cy, r: 28, fill: C.good }, g); tickMark(g, cx + 84, cy + 2, 26, "#fff");
    } else if (pic === "lock") { trap(cx + 30, 65, 65, true, false); lockIcon(true)(g, cx - 120, cy - 4, C.accent); }
    else if (pic === "match") {   /* uneven -> even */
      var g0 = g; g = el("g", { transform: "translate(" + (cx * 0.45 - 80) + " " + cy * 0.45 + ") scale(0.55)" }, g0); trap(cx, 80, 55, false, false);
      g = el("g", { transform: "translate(" + (cx * 0.45 + 80) + " " + cy * 0.45 + ") scale(0.55)" }, g0); trap(cx, 80, 80, true, false); g = g0;
      el("path", { d: "M" + (cx - 10) + " " + cy + " h22 m-10 -10 l10 10 l-10 10", fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    } else { var p2 = trap(cx, 75, 75, true, true); arrow(p2[0], cy + 58, 34); }
  },
  introArt: function (g, x, y, w, h) {
    var c = [x + w / 2, y + h / 2]; el("path", { d: pathOf([[c[0] - 110, c[1] + 50], [c[0] + 160, c[1] + 50], [c[0] + 70, c[1] - 50], [c[0] - 40, c[1] - 50]]), fill: C.accentPale, stroke: C.accent, "stroke-width": 6, "stroke-linejoin": "round" }, g);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf();
    if (isPick(id) || id === "add") return;
    if (kind === "down") {
      if (name === "top" && w.lock) { softMiss(tr("mLockSl")); return; }
      w.drag = name || null; return;
    }
    if (kind === "move" && w.drag) {
      var xc = (x - G.X0) / G.k, was = w.p + "|" + w.q + "|" + w.s;
      if (w.drag === "P" || w.drag === "Q") dragFoot(w, w.drag, xc); else if (w.drag === "S" || w.drag === "R") dragCorner(w, w.drag, xc); else if (w.drag === "top" && !w.lock) dragTop(w, xc);
      if (was !== w.p + "|" + w.q + "|" + w.s) { w.moves++; if (id === "set" && !setMiss(r, w) && !w.said) { w.said = 1; say(tr("mReady"), "info"); } else if (setMiss(r, w)) w.said = 0; }
    } else if (kind === "up" || kind === "cancel") {
      if (w.drag === "top") { var a0 = Math.round(aAl(w)), b0 = Math.round(aBe(w)), s0 = w.s; if (!setBase(w, a0, b0)) w.s = s0; }   /* the feet settle on the whole degrees shown, so "parallelogram" is exact */
      w.drag = null;
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), done = S.closed, A = angs(w);
    var ax0 = 44, ax1 = bw - 44, ay0 = 56, ay1 = bh - 34, aw = ax1 - ax0, live = !pk && !done && id === "set";
    /* no side panel: the figure takes the whole board. While the child drags it is scaled to the page (so it never re-scales under the finger);
       on every other step it is scaled to the figure itself. Below the base: the labels, then one row for the 180° sums / the lock or add button, then the total. */
    var c0x = live ? -XL : Math.min(w.p, w.s), c1x = live ? XL : Math.max(w.q, w.s + TT);
    var k = Math.min((aw - 380) / (c1x - c0x), (bh - 194 - 92) / HH, 110);
    G.k = k; G.X0 = (ax0 + ax1) / 2 - (c0x + c1x) / 2 * k; G.yT = 92; G.yB = G.yT + HH * k;
    var yT = G.yT, yB = G.yB;
    function X(cm) { return G.X0 + cm * k; }
    var P = [X(w.p), yB], Q = [X(w.q), yB], Sv = [X(w.s), yT], Rv = [X(w.s + TT), yT], i;
    /* the two parallel lines, with the parallel marks */
    [yT, yB].forEach(function (yy) {
      gline(g, [ax0 + 10, yy], [ax1 - 10, yy], C.accentDark, 6);
      for (var m = 0; m < 2; m++) el("path", { d: "M" + (ax1 - 74 + m * 22) + " " + (yy - 12) + " l14 12 l-14 12", fill: "none", stroke: C.accentDark, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    });
    /* the trapezium (data-fig: the main figure, for the size check) */
    var fg = grp(g, { "data-fig": "trapezium" }); g = fg;
    el("path", { d: pathOf([P, Q, Rv, Sv]), fill: C.accentPale, "fill-opacity": 0.85, stroke: "none" }, g);
    gline(g, Sv, Rv, C.accent, 8); gline(g, P, Q, C.accent, 8);
    gline(g, P, Sv, C.coral, 8); gline(g, Q, Rv, C.coral, 8);
    if (w.lock) { equalTicks(g, P, Sv, 1, C.coralDark, 18); equalTicks(g, Q, Rv, 1, C.coralDark, 18); }
    /* the four angles: a sector, and the number (or ? while it is still to be found) */
    var wedges = {
      P: [P, -aAl(w), 0], Q: [Q, 180, 360 + angOf(Q, Rv)], S: [Sv, 0, angOf(Sv, P)], R: [Rv, angOf(Rv, Q), 180]
    };
    var added = addList(w), labs = [];
    ["P", "Q", "S", "R"].forEach(function (nm) {
      var wd = wedges[nm], c = wd[0], a0 = wd[1], a1 = wd[2], shown = isShown(r, nm), mid = (a0 + a1) / 2, half = (a1 - a0) / 2;
      var sec = "M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + arcXY(c, 46, a0, a1).slice(1) + " Z";
      el("path", { d: sec, fill: shown ? C.purple : C.warm, "fill-opacity": 0.2, stroke: shown ? C.purple : C.warm, "stroke-width": 4, "stroke-linejoin": "round" }, g);
      var inTot = r.k === "sum" && added.length > ["P", "Q", "S", "R"].indexOf(nm), left = nm === "P" || nm === "S", top = nm === "S" || nm === "R";
      /* the letter and its angle, outside the figure beside the vertex, so neighbouring values can never meet */
      labs.push(function () {
      var lx = c[0] + (left ? -1 : 1) * (top ? 40 : 42), ly = c[1] + (top ? -26 : 46), lt = el("text", { x: lx, y: ly, "font-size": T.label, "font-weight": BOLD, "text-anchor": left ? "end" : "start", "font-family": FONT, "paint-order": "stroke", stroke: "#fff", "stroke-width": 7, "stroke-linejoin": "round" }, g);
      var t1 = el("tspan", { fill: C.brand }, lt), t2 = el("tspan", { fill: shown ? (inTot ? C.goodDark : C.ink) : C.warmDark }, lt);
      t1.textContent = nm + " "; t2.textContent = shown ? A[nm] + "\u00B0" : "?";
      });
    });
    /* the linking arc along each slanting side, and its sum */
    function side(Aa, Bb, outSign, n1, n2, label, x) {
      var s1 = isShown(r, n1), s2 = isShown(r, n2), cur = r.hide && r.hide[!s1 ? n1 : n2], missing = !(s1 && s2);
      if (missing && !(cur && S.tries[cur] > 0 && !done)) return null;   /* nothing is printed until a guess has gone wrong */
      var m = midP(Aa, Bb), u = unitP(subP(Bb, Aa)), nv = [-u[1], u[0]];
      if (nv[0] * outSign < 0) nv = [-nv[0], -nv[1]];
      var c1 = addP(Aa, mulP(nv, 40)), c2 = addP(Bb, mulP(nv, 40)), cp = addP(m, mulP(nv, 66)), col = missing ? C.warm : C.good;
      gline(g, Aa, c1, col, 3, "2 8"); gline(g, Bb, c2, col, 3, "2 8");
      el("path", { d: "M" + c1[0].toFixed(1) + " " + c1[1].toFixed(1) + " Q" + cp[0].toFixed(1) + " " + cp[1].toFixed(1) + " " + c2[0].toFixed(1) + " " + c2[1].toFixed(1), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g);
      var dd = 52 + 26 * Math.abs(nv[1]) + 60 * Math.abs(nv[0]) + 4, cc = addP(m, mulP(nv, dd));
      chip(g, clampN(cc[0], ax0 + 66, ax1 - 66), clampN(cc[1], ay0 + 30, ay1 - 30), "180°", { size: "micro", fill: missing ? C.warmPale : C.goodPale, stroke: col, ink: missing ? C.warmDark : C.goodDark });
      var vx = A[n1], vy = A[n2];
      return (s1 ? vx + "°" : "?") + " + " + (s2 ? vy + "°" : "?") + " = 180°";
    }
    labs.forEach(function (f) { f(); });
    [P, Q, Sv, Rv].forEach(function (v) { pointDot(g, v, "", { r: 7 }); });
    g = fg.parentNode;
    var eqL = side(P, Sv, -1, "P", "S"), eqR = side(Q, Rv, 1, "Q", "R");
    var ry1 = yB + 84, ry2 = yB + 140, cx = (ax0 + ax1) / 2;   /* the rows sit under the figure, which is centred on the board */
    if (eqL) { var wl = measure(eqL, T.micro) + 34; chip(g, cx - 10 - wl / 2, ry1, eqL, { size: "micro", fill: eqL.indexOf("?") >= 0 ? C.warmPale : C.goodPale, stroke: eqL.indexOf("?") >= 0 ? C.warm : C.good, ink: eqL.indexOf("?") >= 0 ? C.warmDark : C.goodDark }); }
    if (eqR) { var wr = measure(eqR, T.micro) + 34; chip(g, cx + 10 + wr / 2, ry1, eqR, { size: "micro", fill: eqR.indexOf("?") >= 0 ? C.warmPale : C.goodPale, stroke: eqR.indexOf("?") >= 0 ? C.warm : C.good, ink: eqR.indexOf("?") >= 0 ? C.warmDark : C.goodDark }); }
    /* the running total (last round) and the names (parallelogram round) */
    if (r.k === "sum" && (w.added > 0 || done)) {
      var n = done ? 4 : w.added, lst = [A.P, A.Q, A.S, A.R].slice(0, n), sum = lst.reduce(function (m, v) { return m + v; }, 0);
      chip(g, cx, ry2, tr("totalW") + ": " + lst.join(" + ") + " = " + sum + "°", { size: "micro", fill: n >= 4 ? C.goodPale : "#fff", stroke: n >= 4 ? C.good : C.hair, ink: n >= 4 ? C.goodDark : C.ink });
    }
    if (r.k === "para" && done && isPara(w)) chip(g, cx, ry2, tr("nameBoth"), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    /* the one button a step may need (the lock on the lock rounds, Add on the sum round), in the free corner under the base line */
    if (!pk) {
      var off = done, frz = done || id === "add", bx = ax1 - 10 - 330, by = yB + 64;   /* on the add step the 70/55 figure is frozen */
      if (id === "add") mkIconBtn(g, "add", "add next angle", bx, by, 330, 104, plusIcon, tr("addNext"), function () { addNext(); }, { kind: "primary", size: "label", disabled: off || w.added >= 4 });
      else if (r.lockUse) mkIconBtn(g, "lock", "equal slanting sides lock", bx, by, 330, 104, lockIcon(w.lock), tr(w.lock ? "lockOn" : "lockOff"), function () { toggleLock(); }, { kind: w.lock ? "primary" : "ghost", size: "prompt", disabled: off });
      /* the handles come LAST so nothing drawn later can sit on top of a press */
      var mid = midP(Sv, Rv);
      function grab(nm, cx, cy, on) {
        var h = grp(g, on ? { "data-drag": nm } : {});
        el("circle", { cx: cx, cy: cy, r: 52, fill: "transparent" }, h);
        el("circle", { cx: cx, cy: cy, r: 18, fill: on ? C.purple : "#9AA4B2", stroke: "#fff", "stroke-width": 4 }, h);
        if (on) el("circle", { cx: cx, cy: cy, r: 32, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h);
      }
      var th = grp(g, !w.lock && !frz ? { "data-drag": "top" } : {});
      el("circle", { cx: mid[0], cy: mid[1], r: 52, fill: "transparent" }, th);
      el("rect", { x: mid[0] - 46, y: mid[1] - 19, width: 92, height: 38, rx: 19, fill: !w.lock && !frz ? C.purple : "#9AA4B2", stroke: "#fff", "stroke-width": 4 }, th);
      el("path", { d: "M" + (mid[0] - 31) + " " + mid[1] + " l12 -10 v20 z M" + (mid[0] + 31) + " " + mid[1] + " l-12 -10 v20 z", fill: "#fff" }, th);
      r.ctl.forEach(function (nm) { var v = { P: P, Q: Q, S: Sv, R: Rv }[nm]; grab(nm, v[0], v[1], !frz); });   /* the child drags the vertices of the angles the round sets */
    }
  },
  geo: function () {
    var w = S.w, mid = (w.s + TT / 2);
    return { k: G.k, X0: G.X0, yT: G.yT, yB: G.yB, P: [G.X0 + w.p * G.k, G.yB], Q: [G.X0 + w.q * G.k, G.yB], S: [G.X0 + w.s * G.k, G.yT], R: [G.X0 + (w.s + TT) * G.k, G.yT], top: [G.X0 + mid * G.k, G.yT], HH: HH, TT: TT, angs: angs(w), lock: w.lock };
  },
  pillKeys: { sayPQ: 0, saySR: 0, sayLock: 0, sayPara: 0, sayAdd: 0, sayPick: 0, sayLook: 0, mOff: 0, mLockSl: 0, mLockOn: 0, mLockOff: 0, mReady: 0, mAdded: { x: 125, t: 360 }, mAddAll: { t: 360 }, mLockFirst: 0,
    rSet: 0, rLockSet: { x: 100 }, rPara: 0, rAdd: { t: 360 }, rSupp: { x: 130, y: 130 }, rEqP: { x: 100 }, rEqSR: { x: 115 }, rPairs: 0, rNames: 0, rCmp: 0,
    mSet: { A: "P", B: "Q", a: 130, b: 130, x: 105, y: 135 }, mSetLock: { a: 130, x: 100 }, mSetPara: { a: 130, b: 130, x: 110, y: 110 }, mArc: 0, mLook: 0, aSet: 0, aSupp: { x: 105, y: 135, A: "P" }, aPick: 0,
    hPar: 0, hSet2: 0, hSet3: { A: "P", B: "Q", x: 105, y: 135 }, hSetSR2: 0, hLk1: 0, hLk2: 0, hLk3: { x: 100 }, hPa1: 0, hPa2: 0, hPa3: { x: 110, y: 110 }, hSu2: 0, hSu3: { A: "P", B: "S", x: 105, y: 135 },
    hEq1: 0, hEq2: 0, hEq3: 0, hSR1: 0, hSR2: 0, hSR3: 0, hPr1: 0, hPr2: 0, hPr3: 0, hNm1: 0, hNm2: 0, hNm3: 0, hAd1: 0, hAd2: 0, hAd3: { a: 105, b: 135, c: 105, d: 135 }, hCm1: 0, hCm2: 0, hCm3: { t: 360 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "trapezium_slider" });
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
