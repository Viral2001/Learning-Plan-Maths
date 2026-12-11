// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch3_viral_newtools/class7_ch3_equal_part_scale_splitter.html ("Equal Part Scale Splitter", M1.S2.T2.C7.2D1; the HTML's own id was class7_ch3_equal_part_scale_splitter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S2.T2.C7.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Equal Part Scale Splitter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Equal Part Scale Splitter"></svg>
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
/* Equal Part Scale Splitter · M1.S2.T2.C7.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 3 A Peek Beyond the Point.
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
var TOOL_ID = "M1.S2.T2.C7.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch3:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Equal Part Scale Splitter
// KEY: equal_part_scale_splitter
// PICS: hero_scale

/* NCERT Ganita Prakash Grade 7 ch 3 "A Peek Beyond the Point", the need for smaller units and the tenth. Slot M1.S2.T2.C7.2D1.
   Learning object: the SCALE and its unit. The plan's six cards, in order, each ONE step with no stages (educator feedback 2026-11-18: "too many steps inside
   the animation ... a single step ... a good animation, then the student can move ahead", "the answer is given already", "it divides automatically, make it
   student-driven"):
   cards 1-3 (a bolt, a strip, a ribbon) are ONE screen the child drives: the unit the object ends in is zoomed out of the ruler (a view, not the answer); the CHILD
   splits it (2, 4, 5 or 10 equal parts - only 10 puts the end on a mark, and the tool says so), may tap parts to count them, and when it is split in tenths four
   lengths appear to pick from. The pick closes the card at once (Next is ready) and an animation EXPLAINS it: the parts after the lower mark light up one by one and
   the length is written both ways (4 3/10 = 43/10). Card 4 (three straws): drag the cards into order. Cards 5-6: the readings appear on the cards by themselves.
   Every length is an exact integer count of tenths; nothing here uses floating-point arithmetic for a value that is graded or shown. */
Object.assign(STR, {
  title: ["Equal Part Scale Splitter", "बराबर भाग वाला पैमाना", "સમાન ભાગવાળો માપપટ્ટો"],
  blurb: ["Split the unit into tenths. Read every length.", "इकाई को दसवें भागों में बाँटो। हर लंबाई पढ़ो।", "એકમને દશાંશ ભાગમાં વહેંચો. દરેક લંબાઈ વાંચો."],
  finishTitle: ["Lengths read in tenths", "दसवें भागों में पढ़ी लंबाइयाँ", "દશાંશમાં વાંચેલી લંબાઈઓ"],
  /* words that carry a number */
  unit1: ["{n} unit", "{n} इकाई", "{n} એકમ"], unitN: ["{n} units", "{n} इकाई", "{n} એકમ"],
  ten1: ["{n} tenth", "{n} दसवाँ भाग", "{n} દશાંશ"], tenN: ["{n} tenths", "{n} दसवें भाग", "{n} દશાંશ"],
  /* task card */
  tLen: ["Split the unit to read the bolt's length.", "इकाई बाँटकर बोल्ट की लंबाई पढ़ो।", "એકમ વહેંચીને બોલ્ટની લંબાઈ વાંચો."],
  tLenS: ["Split the unit to read the strip's length.", "इकाई बाँटकर पट्टी की लंबाई पढ़ो।", "એકમ વહેંચીને પટ્ટીની લંબાઈ વાંચો."],
  tLenR: ["The ribbon is {t} long. Split the unit to show it.", "रिबन {t} लंबा है। इकाई बाँटकर दिखाओ।", "રિબન {t} લાંબું છે. એકમ વહેંચીને બતાવો."],
  tOrd4: ["Drag the cards: shortest straw first.", "कार्ड खींचो: सबसे छोटा स्ट्रॉ पहले।", "કાર્ડ ખેંચો: સૌથી ટૂંકો સ્ટ્રો પહેલો."],
  tEq: ["Two cards are equal. Tap both.", "दो कार्ड बराबर हैं। दोनों को दबाओ।", "બે કાર્ડ સરખાં છે. બંનેને ટેપ કરો."],
  tOrd6: ["Drag the cards: smallest first.", "कार्ड खींचो: सबसे छोटा पहले।", "કાર્ડ ખેંચો: સૌથી નાનું પહેલું."],
  /* the pill: what to do now */
  sLen: ["Split the unit. Count the parts. Pick.", "इकाई बाँटो। भाग गिनो। चुनो।", "એકમ વહેંચો. ભાગ ગણો. પસંદ કરો."],
  sLenR: ["Split into tenths. Count. Pick the length.", "दसवें भागों में बाँटो। गिनो। चुनो।", "દશાંશમાં વહેંચો. ગણો. પસંદ કરો."],
  mSp: ["{k} equal parts. Count to the end.", "{k} बराबर भाग। अंत तक गिनो।", "{k} સમાન ભાગ. છેડા સુધી ગણો."],
  mSp10: ["Tenths need 10 equal parts.", "दसवें भाग के लिए 10 बराबर भाग चाहिए।", "દશાંશ માટે 10 સમાન ભાગ જોઈએ."],
  mSpOff: ["The end falls inside a part. Try more.", "अंत एक भाग के अंदर है। और भाग लो।", "છેડો એક ભાગની અંદર છે. વધુ ભાગ લો."],
  mCnt: ["{c} parts after the {m} mark.", "{m} के निशान के बाद {c} भाग।", "{m} ના નિશાન પછી {c} ભાગ."],
  sOrd: ["Drag a card to a new place.", "कार्ड को नई जगह खींचो।", "કાર્ડને નવી જગ્યાએ ખેંચો."],
  sEq: ["Tap the two cards that are equal.", "बराबर वाले दो कार्ड दबाओ।", "સરખાં બે કાર્ડ ટેપ કરો."],
  /* right / answer / miss */
  rWrite: ["Right! {u} and {x} = {t}.", "सही! {u} और {x} = {t}।", "સાચું! {u} અને {x} = {t}."],
  rWrite0: ["Right! {x} is less than 1 unit.", "सही! {x} एक इकाई से कम है।", "સાચું! {x} એક એકમથી ઓછું છે."],
  rOrd4: ["Right! Compare units first, then tenths.", "सही! पहले इकाई, फिर दसवें भाग देखो।", "સાચું! પહેલાં એકમ, પછી દશાંશ જુઓ."],
  rOrd6: ["Right! Compare the tenths counts.", "सही! दसवें भागों की गिनती देखो।", "સાચું! દશાંશની ગણતરી સરખાવો."],
  rEq: ["Yes! Both are {t}.", "हाँ! दोनों {t} हैं।", "હા! બંને {t} છે."],
  aWrite: ["{u} and {x} = {t}.", "{u} और {x} = {t}।", "{u} અને {x} = {t}."],
  aWrite0: ["It is {x}: less than 1 unit.", "यह {x} है: एक इकाई से कम।", "તે {x} છે: એક એકમથી ઓછું."],
  aOrd: ["The cards are now in order.", "कार्ड अब क्रम में हैं।", "કાર્ડ હવે ક્રમમાં છે."],
  aEq: ["The two equal cards are marked.", "बराबर वाले दो कार्ड चिह्नित हैं।", "સરખાં બે કાર્ડ ચિહ્નિત છે."],
  mLen: ["Count the parts after the {m} mark.", "{m} के निशान के बाद के भाग गिनो।", "{m} ના નિશાન પછીના ભાગ ગણો."],
  mOrd: ["Not in order yet. Compare each pair.", "अभी क्रम में नहीं। हर जोड़ी की तुलना करो।", "હજી ક્રમમાં નથી. દરેક જોડી સરખાવો."],
  mEq: ["Not equal. Turn both to tenths.", "बराबर नहीं। दोनों को दसवें भाग में बदलो।", "સરખાં નથી. બંનેને દશાંશમાં બદલો."],
  /* hints: orienting -> strategic -> specific */
  hPl1: ["Between which two whole marks does it end?", "यह किन दो पूरे निशानों के बीच ख़त्म होता है?", "તે કયા બે પૂર્ણ નિશાનની વચ્ચે પૂરું થાય છે?"],
  hSp1: ["Which unit does the end fall in?", "अंत किस इकाई में आता है?", "છેડો કયા એકમમાં આવે છે?"],
  hSp2: ["Split that unit into 10 equal parts.", "उस इकाई को 10 बराबर भागों में बाँटो।", "તે એકમને 10 સમાન ભાગમાં વહેંચો."],
  hSp3: ["Count the parts from the lower mark.", "निचले निशान से भाग गिनो।", "નીચેના નિશાનથી ભાગ ગણો."],
  hSe1: ["Ten tenths make one whole unit.", "दस दसवें भाग से एक पूरी इकाई बनती है।", "દસ દશાંશથી એક પૂર્ણ એકમ બને."],
  hSe2: ["Count the tenths: 10, 20, 30 and on.", "दसवें भाग गिनो: 10, 20, 30 और आगे।", "દશાંશ ગણો: 10, 20, 30 અને આગળ."],
  hOr1: ["Compare the whole units first.", "पहले पूरी इकाइयों की तुलना करो।", "પહેલાં પૂર્ણ એકમ સરખાવો."],
  hOr2: ["Same units? Then compare the tenths.", "इकाई बराबर? तो दसवें भाग देखो।", "એકમ સરખા? તો દશાંશ જુઓ."],
  hOr3: ["Change every card to tenths to compare.", "तुलना के लिए हर कार्ड को दसवें भाग में बदलो।", "સરખાવવા દરેક કાર્ડને દશાંશમાં બદલો."],
  hEq1: ["Look at the readings under the cards.", "कार्डों के नीचे लिखा पढ़ना देखो।", "કાર્ડની નીચે લખેલું વાંચન જુઓ."],
  hEq2: ["Change every card to a count of tenths.", "हर कार्ड को दसवें भागों की गिनती में बदलो।", "દરેક કાર્ડને દશાંશની ગણતરીમાં બદલો."],
  hEq3: ["10 tenths = 1 unit, so 4 units = 40 tenths.", "10 दसवें भाग = 1 इकाई। 4 इकाई = 40 भाग।", "10 દશાંશ = 1 એકમ, તો 4 એકમ = 40 દશાંશ."],
  /* board words */
  capA: ["Units and tenths", "इकाई और दसवें भाग", "એકમ અને દશાંશ"],
  capB: ["All tenths together", "कुल दसवें भाग", "કુલ દશાંશ"],
  capC: ["Less than 1 unit", "1 इकाई से कम", "1 એકમથી ઓછું"],
  parts: ["Parts after the {m} mark: {c}", "{m} के निशान के बाद भाग: {c}", "{m} ના નિશાન પછી ભાગ: {c}"],
  oneUnit: ["1 unit", "1 इकाई", "1 એકમ"], kParts: ["{k} equal parts", "{k} बराबर भाग", "{k} સમાન ભાગ"],
  splitCap: ["Split the unit into equal parts", "इकाई को बराबर भागों में बाँटो", "એકમને સમાન ભાગમાં વહેંચો"],
  pickCap: ["Pick the length", "लंबाई चुनो", "લંબાઈ પસંદ કરો"], pickLater: ["The choices appear after the split.", "बाँटने के बाद विकल्प दिखेंगे।", "વહેંચ્યા પછી વિકલ્પો દેખાશે."],
  oSmall: ["smallest", "सबसे छोटा", "સૌથી નાનું"], oBig: ["biggest", "सबसे बड़ा", "સૌથી મોટું"],
  /* working (the hint card) */
  wDef: ["The unit is split into 10 equal parts called tenths.", "इकाई को 10 बराबर भागों में बाँटा गया है, इन्हें दसवें भाग कहते हैं।", "એકમને 10 સમાન ભાગમાં વહેંચ્યો છે, તેમને દશાંશ કહે છે."],
  wLen: ["Length = {u} and {x}.", "लंबाई = {u} और {x}।", "લંબાઈ = {u} અને {x}."],
  wLen0: ["Length = {x} of one unit.", "लंबाई = एक इकाई के {x}।", "લંબાઈ = એક એકમના {x}."],
  wTens: ["{u} = {a}, plus {x} = {t}.", "{u} = {a}, और {x} जोड़ने पर = {t}।", "{u} = {a}, અને {x} ઉમેરતાં = {t}."],
  wSet: ["Ten tenths make 1 unit, so {a} is {u}.", "दस दसवें भाग से 1 इकाई बनती है, तो {a} = {u}।", "દસ દશાંશથી 1 એકમ બને, તો {a} = {u}."],
  wOrdT: ["Shortest to longest, in tenths: {l}.", "सबसे छोटे से बड़े तक, दसवें भागों में: {l}।", "સૌથી નાનાથી મોટા સુધી, દશાંશમાં: {l}."],
  wOrdU: ["Compare the units first, then the tenths.", "पहले इकाई, फिर दसवें भागों की तुलना करो।", "પહેલાં એકમ, પછી દશાંશ સરખાવો."],
  wRdT: ["In tenths the cards are: {l}.", "दसवें भागों में कार्ड ये हैं: {l}।", "દશાંશમાં કાર્ડ આ છે: {l}."],
  wE2: ["4 units and 1 tenth = 40 + 1 = 41 tenths.", "4 इकाई और 1 दसवाँ भाग = 40 + 1 = 41 दसवें भाग।", "4 એકમ અને 1 દશાંશ = 40 + 1 = 41 દશાંશ."],
  wE3: ["Equal cards have the same count of tenths.", "बराबर कार्डों में दसवें भागों की गिनती एक-सी होती है।", "સરખાં કાર્ડમાં દશાંશની ગણતરી સરખી હોય છે."],
  wO2: ["130 tenths = 13 units; 131 = 13 units and 1 tenth.", "130 दसवें भाग = 13 इकाई; 131 = 13 इकाई और 1 दसवाँ भाग।", "130 દશાંશ = 13 એકમ; 131 = 13 એકમ અને 1 દશાંશ."],
  wO3: ["The bigger the count of tenths, the longer.", "दसवें भागों की गिनती जितनी बड़ी, लंबाई उतनी बड़ी।", "દશાંશની ગણતરી જેટલી મોટી, લંબાઈ એટલી મોટી."]
});

/* ---------------------------------------------------------------- the rounds: the plan's six cards, in order. obj = tap the unit, then the animation */
var RR = [
  { kind: "obj", obj: "bolt", lo: 4, n: 3, steps: ["len"], opts: ["3 4/10", "4 3/10", "4 7/10", "3/10"], ans: "4 3/10" },    /* a bolt ending 3 parts after the 4 mark */
  { kind: "obj", obj: "strip", lo: 0, n: 9, steps: ["len"], opts: ["9", "1/10", "9/10", "1 9/10"], ans: "9/10" },            /* a strip ending 9 parts after the 0 mark */
  { kind: "obj", obj: "ribbon", lo: 3, n: 4, given: 1, steps: ["len"], opts: ["4 3/10", "34", "3/10", "3 4/10"], ans: "3 4/10" },   /* a ribbon 34 tenths long */
  { kind: "ord", steps: ["order"], cards: [{ t: 27, mix: 1 }, { t: 32, mix: 1 }, { t: 24, mix: 1 }], start: [0, 1, 2], straws: 1, wk: ["wOrdT", "wOrdU"] },
  { kind: "eq", steps: ["equal"], cards: [{ t: 4 }, { t: 41 }, { t: 41, mix: 1 }, { t: 411, mix: 1 }], read: 1, wk: ["wRdT", "wE2", "wE3"] },
  { kind: "ord", steps: ["order"], cards: [{ t: 9 }, { t: 17, mix: 1 }, { t: 130 }, { t: 131, mix: 1 }], start: [2, 0, 3, 1], read: 1, wk: ["wRdT", "wO2", "wO3"] }
];
var RUL_H = 60, LANE_H = 44, EG = { x0: 70, UW: 220, bw: 1472 };
var OBJCOL = { bolt: "#8794A6", strip: "#2E8540", ribbon: "#D9604C" }, STRAWCOL = ["#D9604C", "#2E8540", "#5B55E7"];
var T_ZOOM = 900, T_CNT = 250;   /* ms: the magnifier (from the card opening); the first part counted by the explaining animation (from the answer) */
function stepMs(r) { return r.n <= 4 ? 420 : Math.max(150, Math.floor(1700 / r.n)); }
function lay(bw, bh) {
  var o = EG, dy = clampN(bh - 520, 0, 44);
  o.bw = bw; o.UW = Math.floor((bw - 140) / 6); o.x0 = 70; o.lane = 38; o.ry = 98;
  o.zy = o.ry + RUL_H + 46 + dy * 0.4; o.zh = 72; o.ly = o.zy + o.zh + 40;
  o.fh = 112; o.fy = bh - 64 - o.fh;
  return o;
}
function tenX(t) { return EG.x0 + t * EG.UW / 10; }
function uTxt(n) { return tr(n === 1 ? "unit1" : "unitN", { n: n }); }
function tTxt(n) { return tr(n === 1 ? "ten1" : "tenN", { n: n }); }
function cardStr(c) { return c.mix ? Math.floor(c.t / 10) + " " + (c.t % 10) + "/10" : c.t + "/10"; }
function lenOf(r) { return r.lo * 10 + r.n; }
function exOf(r) { var L = lenOf(r); return { w: Math.floor(L / 10), n: L % 10, t: L }; }
function sortedIdx(r) { return r.cards.map(function (c, i) { return i; }).sort(function (a, b) { return r.cards[a].t - r.cards[b].t; }); }
function eqPair(r) { var i, j; for (i = 0; i < r.cards.length; i++) for (j = i + 1; j < r.cards.length; j++) if (r.cards[i].t === r.cards[j].t) return [i, j]; return null; }
function timeline(r) { var tRead = T_CNT + r.n * stepMs(r) + 400; return { read: tRead, end: tRead + 1100 }; }
function onMark(r, k) { return (r.n * k) % 10 === 0; }   /* does the object end on a mark when the unit is split into k parts? */
function ansIdx(r) { return r.opts.indexOf(r.ans); }
function lenStr(r) { var ex = exOf(r); return ex.w ? ex.w + " " + ex.n + "/10" : ex.n + "/10"; }
function sinceAnswer(w) { return w.t0 ? now() - w.t0 : -1; }
(function () {   /* self-check: a failure shows on the page (the shell's error box) */
  RR.forEach(function (r) {
    if (r.kind === "ord" && sortedIdx(r).every(function (v, i) { return r.start[i] === v; })) throw new Error("cards start sorted");
    if (r.kind === "eq" && (!eqPair(r) || r.cards.filter(function (c, i) { return r.cards.some(function (d, j) { return i !== j && c.t === d.t; }); }).length !== 2)) throw new Error("equal pair not unique");
    if (r.kind === "ord" && r.cards.some(function (c, i) { return r.cards.some(function (d, j) { return i !== j && c.t === d.t; }); })) throw new Error("tie in ordering");
    if (r.kind === "obj" && (lenOf(r) > 60 || r.n < 1 || r.n > 9 || r.opts.indexOf(r.ans) < 0 || r.ans !== lenStr(r) || r.opts.filter(function (o) { return o === r.ans; }).length !== 1)) throw new Error("object off the scale / answer");
  });
  if (cardStr({ t: 131, mix: 1 }) !== "13 1/10" || cardStr({ t: 130 }) !== "130/10" || exOf(RR[2]).t !== 34 || exOf(RR[2]).w !== 3 || exOf(RR[2]).n !== 4 || exOf(RR[1]).w !== 0) throw new Error("tenths arithmetic");
})();

/* ---------------------------------------------------------------- drawing helpers */
function rulerBar(g, o) {
  var x0 = EG.x0, UW = EG.UW, y = o.y == null ? EG.ry : o.y, h = RUL_H, i, t;
  el("rect", { x: x0 - 34, y: y + 5, width: 6 * UW + 68, height: h, rx: 10, fill: "#1D2330", "fill-opacity": 0.12 }, g);
  el("rect", { x: x0 - 34, y: y, width: 6 * UW + 68, height: h, rx: 10, fill: tex("ruler_tex"), "fill-opacity": 0.85, stroke: "#4E81B6", "stroke-width": 2.5 }, g);
  if (o.hot != null) el("rect", { x: tenX(o.hot * 10), y: y, width: UW, height: h, fill: "#FFE27A", "fill-opacity": 0.5 * (o.hotA == null ? 1 : o.hotA) }, g);
  el("line", { x1: x0 - 34, x2: x0 + 6 * UW + 34, y1: y, y2: y, stroke: "#1B3A5A", "stroke-width": 3 }, g);
  for (t = 1; t < 60; t++) {
    if (t % 10 === 0) continue;
    if (o.all || (o.unit != null && Math.floor(t / 10) === o.unit)) el("line", { x1: tenX(t), x2: tenX(t), y1: y, y2: y + (t % 5 === 0 ? 24 : 15), stroke: "#1B3A5A", "stroke-width": 2 }, g);
  }
  for (i = 0; i <= 6; i++) {
    el("line", { x1: tenX(i * 10), x2: tenX(i * 10), y1: y, y2: y + 28, stroke: "#1B3A5A", "stroke-width": 3.5 }, g);
    txt(g, String(i), tenX(i * 10), y + 50, { size: "micro", anchor: "middle", fill: "#1B3A5A", weight: REG });
  }
}
function objBody(g, kind, x, y, len, h, col) {
  var og = grp(g, { "pointer-events": "none" }), tx;
  if (kind === "bolt") {
    var hx = Math.min(40, len * 0.2);
    el("rect", { x: x + hx - 4, y: y + h * 0.2, width: len - hx + 4, height: h * 0.6, rx: 7, fill: "#B9C3D1", stroke: "#4A5A70", "stroke-width": 3 }, og);
    for (tx = x + hx + 8; tx < x + len - 14; tx += 16) el("line", { x1: tx, y1: y + h * 0.2 + 2, x2: tx + 8, y2: y + h * 0.8 - 2, stroke: "#8794A6", "stroke-width": 3 }, og);
    el("rect", { x: x, y: y, width: hx, height: h, rx: 7, fill: "#8794A6", stroke: "#4A5A70", "stroke-width": 3 }, og);
  } else if (kind === "strip") {
    el("rect", { x: x, y: y, width: len, height: h, rx: 6, fill: "#D9F0E6", stroke: C.good, "stroke-width": 3 }, og);
  } else if (kind === "ribbon") {
    el("path", { d: "M" + x + " " + y + " L" + (x + len) + " " + y + " L" + (x + len - 20) + " " + (y + h / 2) + " L" + (x + len) + " " + (y + h) + " L" + x + " " + (y + h) + " Z", fill: "#F3B1A6", stroke: C.coralDark, "stroke-width": 3, "stroke-linejoin": "round" }, og);
  } else {   /* a straw */
    el("rect", { x: x, y: y, width: len, height: h, rx: h / 2, fill: col, stroke: "#fff", "stroke-width": 2 }, og);
    for (tx = x + 18; tx < x + len - 12; tx += 26) el("line", { x1: tx, y1: y + 2, x2: tx + 10, y2: y + h - 2, stroke: "#fff", "stroke-opacity": 0.6, "stroke-width": 4 }, og);
  }
}
function endMark(g, xe, y0) {   /* a dashed line from the object down to the ruler, and a dot where its end meets it */
  var eg = grp(g, { "pointer-events": "none" });
  el("line", { x1: xe, y1: y0, x2: xe, y2: EG.ry + 3, stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, eg);
  el("circle", { cx: xe, cy: EG.ry, r: 10, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, eg);
}
function stackFrac(g, n, d, cx, cy, size, fill) {   /* a real stacked fraction n over d, centred on the bar at (cx, cy) */
  var tw = Math.max(measure(n, size), measure(d, size)) + 16, fg = grp(g, { "pointer-events": "none" });
  txt(fg, n, cx, cy - size * 0.27, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3, size * 0.07), "stroke-linecap": "round" }, fg);
  txt(fg, d, cx, cy + size * 1.0, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  return tw;
}
function mixedLabel(g, whole, num, cx, cy, size, fill) {   /* "4 3/10", the fraction stacked */
  var wh = String(whole), fs = size * 0.86, ww = measure(wh, size), fw = Math.max(measure(String(num), fs), measure("10", fs)) + 16, x0 = cx - (ww + 14 + fw) / 2;
  txt(g, wh, x0 + ww / 2, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  stackFrac(g, String(num), "10", x0 + ww + 14 + fw / 2, cy, fs, fill);
}
function cardLabel(g, c, cx, cy, size, fill) {   /* "130/10" or the mixed number "13 1/10": always drawn stacked */
  if (!c.mix) { stackFrac(g, String(c.t), "10", cx, cy, size, fill); return; }
  mixedLabel(g, Math.floor(c.t / 10), c.t % 10, cx, cy, size, fill);
}
function fade(g, a, fn) { var q = grp(g, a < 1 ? { opacity: Math.max(0, a) } : {}); fn(q); return q; }

/* ---------------------------------------------------------------- the object rounds: the CHILD splits the unit, counts, picks; then the animation explains */
function qMsgs(r) { var ex = exOf(r); return { u: uTxt(ex.w), x: tTxt(ex.n), t: tTxt(ex.t), lo: r.lo, hi: r.lo + 1 }; }
function hitRect(g, id, aria, x, y, w, h, fn, off) {
  var gg = grp(g, {}); el("rect", { x: x, y: y, width: w, height: h, fill: "transparent" }, gg); mkTap(gg, id, aria, off ? null : A(fn), !!off); return gg;
}
function tapSplit(k) {
  var w = S.w, r = roundOf(); if (S.closed || w.sp === k) return;
  w.sp = k; w.st = now(); w.cnt = 0; w.ans = null; sfx.tick(); tween(9 * 60 + 400);
  say(k === 10 ? tr("mSp", { k: 10 }) : onMark(r, k) ? tr("mSp10") : tr("mSpOff"));
}
function tapPart(i) {
  var w = S.w, r = roundOf(); if (S.closed || w.sp < 2) return;
  w.cnt = w.cnt === i + 1 ? i : i + 1; sfx.tick();
  if (w.cnt && w.sp === 10) say(tr("mCnt", { c: w.cnt, m: r.lo }));
}
function tapAns(i) { var w = S.w; if (S.closed || w.sp !== 10) return; w.ans = i; sfx.tick(); check(); }   /* the pick grades itself: no Check button */
function litCount(r, w, ta) { return ta >= 0 ? (ta < T_CNT ? 0 : clampN(Math.floor((ta - T_CNT) / stepMs(r)) + 1, 0, r.n)) : w.cnt; }
/* the zoom runs on the CARD clock (te = ms since the card opened); the child's split on w.st; the explaining count and readings on the ANSWER clock (ta = ms since the pick) */
function drawZoom(g, r, w, te, ta) {
  var o = EG, n = r.n, lo = r.lo, UW = o.UW, ZX = o.x0, ZW = 6 * UW, st = stepMs(r), sp = w.sp, cw = ZW / sp, k, q;
  var e = ease(te / T_ZOOM), ux = tenX(lo * 10), sx = ux + (ZX - ux) * e, sy = o.ry + (o.zy - o.ry) * e, sw = UW + (ZW - UW) * e, sh = RUL_H + (o.zh - RUL_H) * e;
  var zg = grp(g, { "pointer-events": "none" });
  el("path", { d: "M" + ux + " " + (o.ry + RUL_H) + " L" + (ux + UW) + " " + (o.ry + RUL_H) + " L" + (sx + sw) + " " + sy + " L" + sx + " " + sy + " Z", fill: C.accent, "fill-opacity": 0.1 * e, stroke: "#8794A6", "stroke-width": 3, "stroke-dasharray": "8 8", "stroke-opacity": e }, zg);
  el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 6, fill: "#fff", stroke: "#4E81B6", "stroke-width": 3 }, zg);
  var lit = litCount(r, w, ta);
  for (k = 0; k < lit; k++) {
    q = ta >= 0 ? ease((ta - (T_CNT + k * st)) / 220) : 1;
    if (q > 0) el("rect", { x: sx + k * sw / sp, y: sy, width: sw / sp, height: sh, fill: C.accentPale, "fill-opacity": q }, zg);
  }
  for (k = 1; k < sp; k++) {   /* the child's split: the dividers sweep in one after the other */
    q = clampN((now() - w.st - (k - 1) * 60) / 150, 0, 1);
    if (q > 0) el("line", { x1: sx + k * sw / sp, x2: sx + k * sw / sp, y1: sy, y2: sy + sh * q, stroke: "#4E81B6", "stroke-width": 3 }, zg);
  }
  for (k = 0; k < lit; k++) {
    q = ta >= 0 ? ease((ta - (T_CNT + k * st)) / 220) : 1;
    if (q > 0) txt(zg, String(k + 1), sx + k * sw / sp + sw / sp / 2, sy + sh / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.accentDark }).setAttribute("opacity", q);
  }
  q = ease((te - (T_ZOOM + 100)) / 300);
  if (q > 0) {   /* where the object ends, on the unit: the child splits and counts up to this line */
    var xe = ZX + ZW * n / 10;
    el("line", { x1: xe, y1: sy - 10 * q, x2: xe, y2: sy + sh + 10 * q, stroke: C.purple, "stroke-width": 6, "stroke-linecap": "round" }, zg);
  }
  if (te >= T_ZOOM) {
    txt(zg, String(lo), ZX, o.ly, { size: "label", fill: C.accentDark });
    txt(zg, String(lo + 1), ZX + ZW, o.ly, { size: "label", anchor: "end", fill: C.accentDark });
    var cap = lit && sp === 10 ? tr("parts", { m: lo, c: lit }) : sp > 1 ? tr("kParts", { k: sp }) : tr("oneUnit");
    txt(zg, cap, ZX + ZW / 2, o.ly, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: ZW - 200 });
  }
  if (te >= T_ZOOM && !S.closed && sp > 1) for (k = 0; k < sp; k++) (function (kk) { hitRect(g, "cell:" + kk, "part " + (kk + 1), ZX + kk * cw, o.zy - 16, cw, o.zh + 32, function () { tapPart(kk); }, false); })(k);
}
function drawControls(g, r, w) {   /* before the answer: the split buttons, and the lengths to pick once the unit is split in tenths */
  var o = EG, y = o.fy, bx = o.x0, i, px = 718, pw = 162, pg = 12, ghost;
  [2, 4, 5, 10].forEach(function (v, j) {
    bbtn(g, "sp:" + v, v + " parts", bx + j * 124, y, 112, 104, String(v), function () { tapSplit(v); }, { kind: "ghost", size: "xl", selected: w.sp === v, disabled: S.closed, dim: false });
  });
  txt(g, tr("splitCap"), bx + 232, y + 104 + 30, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: 560 });
  if (w.sp === 10) {
    r.opts.forEach(function (op, j) {
      bbtn(g, "ans:" + j, "length " + op, px + j * (pw + pg), y, pw, 104, op, function () { tapAns(j); }, { kind: "ghost", frac: true, fsize: 40, size: "label", disabled: S.closed, dim: false });
    });
    txt(g, tr("pickCap"), px + (4 * pw + 3 * pg) / 2, y + 104 + 30, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: 4 * pw + 3 * pg });
  } else {
    ghost = el("rect", { x: px, y: y, width: 4 * pw + 3 * pg, height: 104, rx: 26, fill: "none", stroke: "#CFC8B4", "stroke-width": 3, "stroke-dasharray": "8 10" }, g);
    txt(g, tr("pickLater"), px + (4 * pw + 3 * pg) / 2, y + 52 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: 4 * pw + 3 * pg - 40 });
  }
}
function drawBoth(g, r, w, t) {   /* the two ways to write the length: empty frames from the pick on, filled in by the animation */
  var o = EG, ex = exOf(r), one = ex.w === 0, fw1 = 330, fw2 = 250, gap = 120, tot = one ? fw2 : fw1 + gap + fw2, x1 = (o.bw - tot) / 2, x2 = one ? x1 : x1 + fw1 + gap;
  var tl = timeline(r), cy = o.fy + 56, q1 = ease((t - tl.read) / 450), q2 = ease((t - tl.read - (one ? 0 : 500)) / 450), qe = ease((t - tl.read - 250) / 300), qc = ease((t - tl.read - (one ? 500 : 800)) / 300);
  var rg = grp(g, { "pointer-events": "none" }), frames = one ? [[x2, fw2, q2]] : [[x1, fw1, q1], [x2, fw2, q2]];
  frames.forEach(function (f) {
    el("rect", { x: f[0], y: o.fy, width: f[1], height: o.fh, rx: 24, fill: f[2] > 0 ? "#fff" : "none", stroke: f[2] > 0 ? C.accent : "#CFC8B4", "stroke-width": f[2] > 0 ? 4 : 3, "stroke-dasharray": f[2] > 0 ? null : "8 10" }, rg);
  });
  if (!one) txt(rg, "=", x1 + fw1 + gap / 2, cy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft }).setAttribute("opacity", t < 0 ? 0.35 : 0.35 + 0.65 * qe);
  if (!one && q1 > 0) fade(rg, q1, function (a) { mixedLabel(a, ex.w, ex.n, x1 + fw1 / 2, cy - 2, 46, C.accentDark); });
  if (q2 > 0) fade(rg, q2, function (a) { stackFrac(a, String(ex.t), "10", x2 + fw2 / 2, cy - 2, 46, C.goodDark); });
  if (qc > 0) {
    if (one) txt(rg, tr("capC"), x2 + fw2 / 2, o.fy + o.fh + 30, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: fw2 + 120 }).setAttribute("opacity", qc);
    else {
      txt(rg, tr("capA"), x1 + fw1 / 2, o.fy + o.fh + 30, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: fw1 + 60 }).setAttribute("opacity", qc);
      txt(rg, tr("capB"), x2 + fw2 / 2, o.fy + o.fh + 30, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: fw2 + 60 }).setAttribute("opacity", qc);
    }
  }
}
function drawObj(g, bw, bh, r, w) {
  var o = lay(bw, bh), tl = timeline(r), L = lenOf(r);
  if (S.closed && !w.t0) { w.t0 = now(); if (w.sp !== 10) { w.sp = 10; w.st = now(); } }   /* the pick (right, or revealed after two misses) closes the card; the explaining animation starts here */
  var te = now() - w.e0, ta = w.t0 ? now() - w.t0 : -1, e = ease(te / T_ZOOM);
  if (te < T_ZOOM + 500 || now() - w.st < 9 * 60 + 300 || (ta >= 0 && ta < tl.end + 100)) tween(80);
  rulerBar(g, { unit: w.sp === 10 ? r.lo : null, hot: te > 0 ? r.lo : null, hotA: e });
  endMark(g, tenX(L), o.lane + LANE_H);
  objBody(g, r.obj, tenX(0), o.lane, L * o.UW / 10, LANE_H);
  if (te > 0) drawZoom(g, r, w, te, ta);
  if (ta < 0) { if (te >= T_ZOOM) drawControls(g, r, w); } else drawBoth(g, r, w, ta);
}

/* ---------------------------------------------------------------- the card rounds (order, equal): the readings arrive by themselves */
function slotX(j) { return EG.sl.sx0 + j * (EG.sl.sw + EG.sl.gap); }
function readLines(c) { return c.mix ? [uTxt(Math.floor(c.t / 10)), "+ " + tTxt(c.t % 10)] : [tTxt(c.t)]; }
function readQ(w, i) { return ease((now() - w.t0 - 350 * i) / 300); }   /* the i-th card's reading fades in, one after the other */
function drawCard(g, c, x, y, sw, ch, o) {
  o = o || {}; var gg = grp(g, o.drag ? { "data-drag": "card:" + o.drag } : {});
  el("rect", { x: x, y: y, width: sw, height: ch, rx: 22, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": o.sw || 3, filter: o.lift ? "url(#fPanel)" : null }, gg);
  if (o.col) el("rect", { x: x + 14, y: y + 16, width: 12, height: ch - 32, rx: 6, fill: o.col }, gg);
  cardLabel(gg, c, x + sw / 2, y + ch / 2 - 1, EG.sl.fs, o.ink || C.ink);
  return gg;
}
function drawCardReading(g, c, cx, y, a) {
  if (a <= 0) return;
  fade(g, a, function (q) { readLines(c).forEach(function (ln, i) { txt(q, ln, cx, y + 36 + i * 38, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: EG.sl.sw - 12 }); }); });
}
function drawCards(g, bw, bh, r, w, id) {
  lay(bw, bh);
  var n = r.cards.length, sw = n === 3 ? 330 : 316, gap = 24, tot = n * sw + (n - 1) * gap, sx0 = (bw - tot) / 2, ch = r.straws ? 112 : 140, fs = r.straws ? 44 : 56, sy = r.straws ? 268 : clampN(Math.round((bh - 340) / 2), 50, 130), j, i;
  EG.sl = { sx0: sx0, sw: sw, gap: gap, sy: sy, ch: ch, n: n, fs: fs };
  if (r.read && now() - w.t0 < 350 * n + 450) tween(80);
  if (r.straws) {
    var ry = 150, lanes = grp(g, {});
    rulerBar(g, { y: ry, all: true });
    r.cards.forEach(function (c, ci) { var yy = 44 + ci * 34, xe = tenX(c.t); gline(lanes, [xe, yy + 24], [xe, ry + 2], STRAWCOL[ci], 3, "3 8"); });
    r.cards.forEach(function (c, ci) { var yy = 44 + ci * 34; objBody(lanes, "straw", tenX(0), yy, c.t * EG.UW / 10, 24, STRAWCOL[ci]); el("circle", { cx: tenX(c.t), cy: ry, r: 9, fill: STRAWCOL[ci], stroke: "#fff", "stroke-width": 3 }, lanes); });
  }
  if (id === "order") {
    for (j = 0; j < n; j++) el("rect", { x: slotX(j), y: sy, width: sw, height: ch, rx: 22, fill: "none", stroke: "#C9C2B0", "stroke-width": 3, "stroke-dasharray": "8 8" }, g);
    for (j = 0; j < n; j++) {
      var ci = w.ord[j], isDg = w.dg && w.dg.j === j, ok = S.closed;
      if (isDg) continue;
      drawCard(g, r.cards[ci], slotX(j), sy, sw, ch, { drag: S.closed ? 0 : String(j), fill: ok ? C.goodPale : w.sel === j ? C.accentPale : "#fff", stroke: ok ? C.good : w.sel === j ? C.purple : C.hair, sw: w.sel === j ? 5 : 3, col: r.straws ? STRAWCOL[ci] : null });
      if (r.read) drawCardReading(g, r.cards[ci], slotX(j) + sw / 2, sy + ch + 2, readQ(w, ci));
    }
    if (w.dg) { var dc = w.ord[w.dg.j]; drawCard(g, r.cards[dc], w.dg.x - w.dg.ox, w.dg.y - w.dg.oy, sw, ch, { drag: String(w.dg.j), lift: 1, stroke: C.purple, sw: 5, fill: C.accentPale, col: r.straws ? STRAWCOL[dc] : null }); }
    var ay = Math.min(sy + ch + (r.read ? 112 : 36), bh - 70);
    gline(g, [sx0 + 190, ay], [sx0 + tot - 190, ay], C.inkSoft, 5);
    el("path", { d: "M" + (sx0 + tot - 190) + " " + (ay - 14) + " l22 14 l-22 14 Z", fill: C.inkSoft }, g);
    txt(g, tr("oSmall"), sx0, ay + 11, { size: "micro", fill: C.inkSoft, maxw: 170 });
    txt(g, tr("oBig"), sx0 + tot, ay + 11, { size: "micro", anchor: "end", fill: C.inkSoft, maxw: 170 });
  } else {
    for (i = 0; i < n; i++) (function (ii) {
      var c = r.cards[ii], x = slotX(ii), pk = w.pick.indexOf(ii) >= 0;
      var bt = bbtn(g, "eq:" + ii, "card " + cardStr(c), x, sy, sw, ch, null, function () { pickCard(ii); },
        { kind: S.closed && pk ? "good" : "ghost", selected: !S.closed && pk, r: 22, disabled: S.closed, dim: false });
      cardLabel(bt, c, x + sw / 2, sy + ch / 2 - 1, fs, S.closed && pk ? C.goodDark : C.accentDark);
      drawCardReading(g, c, x + sw / 2, sy + ch + 2, readQ(w, ii));
    })(i);
  }
}
function pickCard(i) {
  var w = S.w, k = w.pick.indexOf(i); if (S.closed) return;
  if (k >= 0) w.pick.splice(k, 1); else { if (w.pick.length >= 2) w.pick.shift(); w.pick.push(i); }
  sfx.tick();
}
function swapSlots(w, a, b) { var t = w.ord[a]; w.ord[a] = w.ord[b]; w.ord[b] = t; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    if (r.kind === "obj") return { e0: now() + 350, sp: 1, st: 0, cnt: 0, ans: null, t0: 0 };   /* e0: when the unit starts to zoom (a beat after the card opens); sp/st: the child's split and when; cnt: parts the child tapped; ans/t0: the pick and when */
    return { ord: r.start ? r.start.slice() : r.cards.map(function (c, i) { return i; }), pick: [], sel: null, dg: null, t0: now() };
  },
  task: function (r, id) {
    if (id === "len") return r.given ? tr("tLenR", { t: tTxt(lenOf(r)) }) : tr(r.obj === "strip" ? "tLenS" : "tLen");
    if (id === "equal") return tr("tEq");
    return tr(r.straws ? "tOrd4" : "tOrd6");
  },
  say: function (r, id) { return id === "len" ? tr(r.given ? "sLenR" : "sLen") : id === "equal" ? tr("sEq") : tr("sOrd"); },
  noCheck: function (r, id) { return id === "len"; },   /* the pick grades itself (tapAns): no Check button for a single step */
  ready: function (r, id, w) {
    if (id === "len") return w.ans != null && w.sp === 10;
    if (id === "equal") return w.pick.length === 2;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "len") return w.sp === 10 && w.ans === ansIdx(r) ? null : { k: "len" };
    if (id === "order") return w.ord.every(function (ci, j) { return j === 0 || r.cards[w.ord[j - 1]].t < r.cards[ci].t; }) ? null : { k: "ord" };
    return w.pick.length === 2 && r.cards[w.pick[0]].t === r.cards[w.pick[1]].t ? null : { k: "eq" };
  },
  reveal: function (r, id, w) {
    if (id === "len") { w.sp = 10; w.st = now(); w.ans = ansIdx(r); }   /* two misses: the animation shows the answer */
    if (id === "order") w.ord = sortedIdx(r);
    if (id === "equal") w.pick = eqPair(r);
  },
  pick: function () { return { opts: [], ans: "" }; },
  truth: function (r) {
    if (r.kind === "obj") return r.ans;
    if (r.kind === "eq") return eqPair(r).map(function (i) { return cardStr(r.cards[i]); }).join(" = ");
    return sortedIdx(r).map(function (i) { return cardStr(r.cards[i]); }).join(" < ");
  },
  msg: function (r, id, kind, j) {
    if (id === "len") {
      var P = qMsgs(r), ex = exOf(r);
      return kind === "right" ? tr(ex.w ? "rWrite" : "rWrite0", P) : kind === "ans" ? tr(ex.w ? "aWrite" : "aWrite0", P) : tr("mLen", { m: r.lo });
    }
    if (id === "order") return kind === "right" ? tr(r.straws ? "rOrd4" : "rOrd6") : kind === "ans" ? tr("aOrd") : tr("mOrd");
    var t = eqPair(r) ? r.cards[eqPair(r)[0]].t : 0;
    return kind === "right" ? tr("rEq", { t: tTxt(t) }) : kind === "ans" ? tr("aEq") : tr("mEq");
  },
  hints: function (r, id) {
    if (id === "len") return r.given ? [tr("hPl1"), tr("hSe1"), tr("hSe2")] : [tr("hSp1"), tr("hSp2"), tr("hSp3")];
    if (id === "order") return [tr("hOr1"), tr("hOr2"), tr("hOr3")];
    return [tr("hEq1"), tr("hEq2"), tr("hEq3")];
  },
  working: function (r) {
    if (r.kind === "obj") {
      var ex = exOf(r), P = { u: uTxt(ex.w), x: tTxt(ex.n), t: tTxt(ex.t), a: tTxt(ex.w * 10) };
      if (r.given) return [tr("wSet", P), tr("wLen", P), tr("wTens", P)];
      return ex.w ? [tr("wDef"), tr("wLen", P), tr("wTens", P)] : [tr("wDef"), tr("wLen0", P)];
    }
    var l = r.kind === "ord" && r.straws ? sortedIdx(r).map(function (i) { return r.cards[i].t; }).join(", ") : r.cards.map(function (c) { return c.t; }).join(", ");
    return r.wk.map(function (k) { return tr(k, { l: l }); });
  },
  snap: function (r, w, id) {
    var o = { stepId: id, cardIndex: S.i + 1 };
    if (r.kind === "obj") {
      var ex = exOf(r), ta = sinceAnswer(w), shown = S.closed;
      o.splitCount = w.sp > 1 ? w.sp : 0; o.partsAfter = litCount(r, w, ta); o.lowerMark = shown ? r.lo : null; o.chosenLength = w.ans == null ? null : r.opts[w.ans];
      o.mixedForm = shown ? lenStr(r) : null; o.tenthsCount = shown ? ex.t : null; o.objectLength = shown ? ex.t + "/10" : null;
    } else { o.cardsInOrder = w.ord ? w.ord.map(function (ci) { return cardStr(r.cards[ci]); }) : []; o.picked = w.pick.map(function (ci) { return cardStr(r.cards[ci]); }); }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "len") { w.sp = 10; w.st = now() - 60000; w.ans = ansIdx(r); check(); return; }   /* a tap-graded step closes itself */
    this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "len") { w.sp = 10; w.st = now() - 60000; w.ans = (ansIdx(r) + 1) % r.opts.length; check(); }
    if (id === "order") w.ord = sortedIdx(r).reverse();
    if (id === "equal") w.pick = [0, 1];
  },
  introArt: function (g, x, y, w, h) {
    var s = (w - 80) / 6, i, ry = y + h / 2; el("rect", { x: x + 30, y: ry - 30, width: w - 60, height: 64, rx: 10, fill: "#BFE3F2", stroke: "#4E81B6", "stroke-width": 3 }, g);
    for (i = 0; i <= 6; i++) gline(g, [x + 40 + i * s, ry - 30], [x + 40 + i * s, ry + 6], "#1B3A5A", 4);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (name.indexOf("card:") === 0 && id === "order") {
      var j = +name.slice(5);
      if (kind === "down") w.dg = { j: j, x: x, y: y, ox: x - slotX(j), oy: y - EG.sl.sy };
      else if (kind === "move" && w.dg) { w.dg.x = x; w.dg.y = y; }
      else if ((kind === "up" || kind === "cancel") && w.dg) {
        w.dg = null;
        if (kind === "up" && moved) {
          var tg = clampN(Math.floor((x - EG.sl.sx0 + EG.sl.gap / 2) / (EG.sl.sw + EG.sl.gap)), 0, EG.sl.n - 1);
          if (tg !== j) { swapSlots(w, j, tg); sfx.fold(); } w.sel = null;
        } else if (kind === "up") {
          if (w.sel == null) w.sel = j; else if (w.sel === j) w.sel = null; else { swapSlots(w, w.sel, j); w.sel = null; sfx.fold(); }
        }
      }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (r.kind === "obj") drawObj(g, bw, bh, r, w); else drawCards(g, bw, bh, r, w, id);
  },
  geo: function () {
    var o = EG, r = roundOf(), w = S.w; return { x0: o.x0, UW: o.UW, zy: o.zy, zh: o.zh, fy: o.fy, lo: r.lo, e0: w.e0, sp: w.sp, cnt: w.cnt, t0: w.t0, ans: w.ans, sl: o.sl, ord: w.ord, pick: w.pick, step: stepId() };
  },
  pillKeys: {
    sLen: 0, sLenR: 0, sOrd: 0, sEq: 0, mSp: { k: 10 }, mSp10: 0, mSpOff: 0, mCnt: { c: 10, m: 4 }, rWrite: { u: "@u", x: "@x", t: "@t" }, rWrite0: { x: "@x" }, rOrd4: 0, rOrd6: 0, rEq: { t: "@t" },
    aWrite: { u: "@u", x: "@x", t: "@t" }, aWrite0: { x: "@x" }, aOrd: 0, aEq: 0, mLen: { m: 4 }, mOrd: 0, mEq: 0,
    hPl1: 0, hSp1: 0, hSp2: 0, hSp3: 0, hSe1: 0, hSe2: 0, hOr1: 0, hOr2: 0, hOr3: 0, hEq1: 0, hEq2: 0, hEq3: 0
  }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "equal_part_scale_splitter" });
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
