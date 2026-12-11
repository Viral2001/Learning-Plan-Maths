// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_shortest_list.html ("Shortest List", M1.S3.T3.C10.2D1; the HTML's own id was class7_ch9_shortest_list).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S3.T3.C10.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Shortest List board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Shortest List"></svg>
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
/* Shortest List · M1.S3.T3.C10.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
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
var TOOL_ID = "M1.S3.T3.C10.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Shortest List
// KEY: shortest_list
// PICS: hero_shortest

/* NCERT Ganita Prakash Grade 7 ch 9 "Geometric Twins", "What would you measure?" - the SHORTEST LIST of measurements that leaves nobody a choice.
   Learning object: a notebook of numbers. The child taps the PARTS of the figure (a side, an angle, the radius) to write their numbers down; four painters redraw the figure from that list, LIVE.
   While something is still free the four drawings differ; the moment the list fixes the figure they slide together into one (that is the evidence the child reads). The panel stays NEUTRAL while the step is open: the FORCED / NOT FORCED tag and its green / amber colour appear only after Check (w.shown).
   Every figure is a small parameter vector; each part's number is a function of it; the painters keep the written values EXACTLY and vary the free parameters;
   "forced" = the four painted figures are all congruent to the original (equal labelled point distances, tolerance SL_TOL cm) - decided by numbers, never by eye.
   Controls: the tap target is the chip sitting on each part (drawn last, on the figure); the shell sends a tap on the bare board and ENG.pointer picks the chip. No buttons on the board at all but Check. */
Object.assign(STR, {
  title: ["Shortest List", "सबसे छोटी सूची", "સૌથી ટૂંકી યાદી"],
  blurb: ["Write the fewest numbers that fix the figure.", "आकृति को तय करने वाली सबसे कम संख्याएँ लिखो।", "આકૃતિ નક્કી કરે તેવી સૌથી ઓછી સંખ્યાઓ લખો."],
  finishTitle: ["Shortest lists found", "सबसे छोटी सूचियाँ मिलीं", "સૌથી ટૂંકી યાદીઓ મળી"],
  pOrig: ["Original", "मूल आकृति", "મૂળ આકૃતિ"], pPaint: ["Four painters", "चार चित्रकार", "ચાર ચિત્રકાર"],
  pCount: ["Numbers written: {n}", "लिखी संख्याएँ: {n}", "લખેલી સંખ્યાઓ: {n}"], forced: ["FORCED", "निश्चित", "નિશ્ચિત"], notForced: ["NOT FORCED", "निश्चित नहीं", "નિશ્ચિત નથી"],
  nRad: ["Radius", "त्रिज्या", "ત્રિજ્યા"], nDia: ["Diameter", "व्यास", "વ્યાસ"], nAround: ["Distance around", "चारों ओर की दूरी", "ચારે બાજુનું અંતર"],
  nAng: ["Angle {x}", "कोण {x}", "ખૂણો {x}"], nArm: ["Arm {x}", "भुजा {x}", "બાજુ {x}"],
  t1: ["Force the circle with as few numbers as you can.", "कम से कम संख्याओं से वृत्त तय करो।", "ઓછામાં ઓછી સંખ્યાઓથી વર્તુળ નક્કી કરો."],
  t2: ["Now the rectangle. Use as few numbers as you can.", "अब आयत। कम से कम संख्याएँ लिखो।", "હવે લંબચોરસ. ઓછામાં ઓછી સંખ્યાઓ લખો."],
  t3: ["A square. Fewer numbers than the rectangle?", "एक वर्ग। क्या आयत से कम संख्याएँ चाहिए?", "એક ચોરસ. શું લંબચોરસ કરતાં ઓછી સંખ્યાઓ જોઈએ?"],
  t4: ["The signboard symbol. Two numbers will not do it. Find out why.", "साइनबोर्ड का चिह्न। दो संख्याएँ काफ़ी नहीं हैं। कारण खोजो।", "સાઇનબોર્ડનું ચિહ્ન. બે સંખ્યાઓ પૂરતી નથી. કારણ શોધો."],
  t5: ["Three roads from a crossing. Use as few numbers as you can.", "एक चौराहे से तीन सड़कें। कम से कम संख्याएँ लिखो।", "એક ચોકમાંથી ત્રણ રસ્તા. ઓછામાં ઓછી સંખ્યાઓ લખો."],
  t6: ["Force this triangle using angles only. Write all three.", "केवल कोणों से त्रिभुज तय करो। तीनों लिखो।", "ફક્ત ખૂણાઓથી ત્રિકોણ નક્કી કરો. ત્રણેય લખો."],
  q1: ["How many numbers fix the circle?", "वृत्त को तय करने के लिए कितनी संख्याएँ चाहिए?", "વર્તુળ નક્કી કરવા કેટલી સંખ્યાઓ જોઈએ?"],
  q2: ["Why does angle B not help?", "कोण B से मदद क्यों नहीं मिलती?", "ખૂણો B થી મદદ કેમ નથી મળતી?"],
  q3: ["Which needs fewer numbers?", "किसे कम संख्याएँ चाहिए?", "કોને ઓછી સંખ્યાઓ જોઈએ?"],
  q4: ["Both arms are written. What is still free?", "दोनों भुजाएँ लिखी हैं। अब क्या खुला है?", "બંને બાજુ લખેલી છે. હવે શું ખુલ્લું છે?"],
  q5: ["How many numbers fix the three roads?", "तीन सड़कों को तय करने के लिए कितनी संख्याएँ चाहिए?", "ત્રણ રસ્તા નક્કી કરવા કેટલી સંખ્યાઓ જોઈએ?"],
  q6: ["It is impossible. Why?", "यह असंभव है। क्यों?", "આ અશક્ય છે. કેમ?"],
  oAl90: ["It is always 90°", "हमेशा 90° रहता है", "હંમેશા 90° રહે છે"], oChg: ["It keeps changing", "बदलता रहता है", "બદલાતો રહે છે"], oNoM: ["Cannot be measured", "नापा नहीं जा सकता", "માપી શકાતો નથી"],
  oSq: ["Square", "वर्ग", "ચોરસ"], oRect: ["Rectangle", "आयत", "લંબચોરસ"], oSame: ["The same", "बराबर", "સરખું"],
  oFree: ["Size is still free", "माप अभी तय नहीं", "માપ હજી નક્કી નથી"], oFew: ["Too few angles", "कोण कम हैं", "ખૂણા ઓછા છે"], oInex: ["Angles are not exact", "कोण सटीक नहीं होते", "ખૂણા ચોક્કસ નથી હોતા"],
  sTap: ["Tap a part to write its number.", "किसी भाग को दबाकर उसकी संख्या लिखो।", "કોઈ ભાગ દબાવીને તેની સંખ્યા લખો."],
  sFree: ["Four painters, four answers. Not fixed yet.", "चार चित्रकार, चार उत्तर। अभी तय नहीं।", "ચાર ચિત્રકાર, ચાર જવાબ. હજી નક્કી નથી."],
  sLong: ["That works, but could you take one away?", "यह चलेगा, पर क्या एक हटा सकते हो?", "આ ચાલશે, પણ એક કાઢી શકો?"],
  sPick: ["Look at your painters. Pick an answer.", "अपने चित्रकारों को देखो। उत्तर चुनो।", "તમારા ચિત્રકારોને જુઓ. જવાબ પસંદ કરો."],
  rList: ["Fewest numbers: {n}. Well done!", "सबसे कम संख्याएँ: {n}। शाबाश!", "સૌથી ઓછી સંખ્યાઓ: {n}. શાબાશ!"],
  rSize: ["Four sizes! Angles never fix the size.", "चार माप! कोण माप तय नहीं करते।", "ચાર માપ! ખૂણા માપ નક્કી કરતા નથી."],
  rP1: ["Right! One number fixes a circle.", "सही! एक संख्या वृत्त तय करती है।", "સાચું! એક સંખ્યા વર્તુળ નક્કી કરે છે."],
  rP2: ["Right! Rectangle corners are always 90°.", "सही! आयत के कोने हमेशा 90° के होते हैं।", "સાચું! લંબચોરસના ખૂણા હંમેશા 90° ના હોય છે."],
  rP3: ["Right! A square needs just one number.", "सही! वर्ग को बस एक संख्या चाहिए।", "સાચું! ચોરસને ફક્ત એક સંખ્યા જોઈએ."],
  rP4: ["Right! The angle between the arms was free.", "सही! भुजाओं के बीच का कोण खुला था।", "સાચું! બાજુઓ વચ્ચેનો ખૂણો ખુલ્લો હતો."],
  rP5: ["Right! 3 lengths and 2 angles make 5.", "सही! 3 लंबाइयाँ और 2 कोण: कुल 5।", "સાચું! 3 લંબાઈ અને 2 ખૂણા: કુલ 5."],
  rP6: ["Right! Angles fix shape, never size.", "सही! कोण आकृति तय करते हैं, माप नहीं।", "સાચું! ખૂણા આકૃતિ નક્કી કરે, માપ નહીં."],
  missP: ["Look at the four painters again.", "चारों चित्रकारों को फिर देखो।", "ચારેય ચિત્રકારોને ફરી જુઓ."],
  ansList: ["A shortest list is now written.", "एक सबसे छोटी सूची लिख दी गई है।", "એક સૌથી ટૂંકી યાદી લખી દીધી છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hC1: ["Four circles differ in one thing. What?", "चारों वृत्त एक बात में अलग हैं। क्या?", "ચારેય વર્તુળ એક બાબતમાં અલગ છે. શામાં?"],
  hC2: ["Write that one measurement.", "वही एक माप लिखो।", "એ જ એક માપ લખો."],
  hC3: ["Any one part is enough. Tap one.", "कोई भी एक भाग काफ़ी है। एक दबाओ।", "કોઈ પણ એક ભાગ પૂરતો છે. એક દબાવો."],
  hR1: ["Which parts of the rectangle can change?", "आयत के कौन-से भाग बदल सकते हैं?", "લંબચોરસના કયા ભાગ બદલાઈ શકે?"],
  hR2: ["Corners stay 90°. They need no number.", "कोने 90° रहते हैं। संख्या नहीं चाहिए।", "ખૂણા 90° રહે છે. સંખ્યા નથી જોઈતી."],
  hX3: ["Tap one again to remove it. Still forced?", "एक को फिर दबाकर हटाओ। क्या अब भी निश्चित?", "એકને ફરી દબાવીને કાઢો. શું હજી નિશ્ચિત?"],
  hS1: ["All sides of a square are equal.", "वर्ग की सभी भुजाएँ बराबर होती हैं।", "ચોરસની બધી બાજુ સરખી હોય છે."],
  hS2: ["So how many sides must you write?", "तो कितनी भुजाएँ लिखनी होंगी?", "તો કેટલી બાજુ લખવી પડે?"],
  hT1: ["Four painters, four signs. What differs?", "चार चित्रकार, चार चिह्न। क्या अलग है?", "ચાર ચિત્રકાર, ચાર ચિહ્ન. શું અલગ છે?"],
  hT2: ["The arms are the same. What swings?", "भुजाएँ वही हैं। क्या घूमता है?", "બાજુ એ જ છે. શું ફરે છે?"],
  hT3: ["Write the angle between the arms.", "भुजाओं के बीच का कोण लिखो।", "બાજુઓ વચ્ચેનો ખૂણો લખો."],
  hY1: ["Count what can change: lengths, angles.", "गिनो क्या बदल सकता है: लंबाई, कोण।", "ગણો શું બદલાય: લંબાઈ, ખૂણા."],
  hY2: ["The three angles fill a full turn: 360°.", "तीनों कोण मिलकर पूरा चक्कर हैं: 360°।", "ત્રણેય ખૂણા મળી પૂરું ચક્કર: 360°."],
  hY3: ["Two angles are enough. One is left over.", "दो कोण काफ़ी हैं। तीसरा बचता है।", "બે ખૂણા પૂરતા છે. ત્રીજો બાકી રહે છે."],
  hA1: ["Write an angle. Watch the four painters.", "एक कोण लिखो। चारों चित्रकारों को देखो।", "એક ખૂણો લખો. ચારેય ચિત્રકારોને જુઓ."],
  hA2: ["Same angles. Are the sizes the same?", "कोण वही हैं। क्या माप भी वही हैं?", "ખૂણા એ જ છે. શું માપ પણ એ જ છે?"],
  hA3: ["Write all three angles, then press Check.", "तीनों कोण लिखो, फिर जाँचें दबाओ।", "ત્રણેય ખૂણા લખો, પછી તપાસો દબાવો."],
  hPk1: ["Look at the original and the painters.", "मूल आकृति और चित्रकारों को देखो।", "મૂળ આકૃતિ અને ચિત્રકારોને જુઓ."],
  hPk2: ["Think about what you wrote in the list.", "सोचो तुमने सूची में क्या लिखा था।", "વિચારો કે તમે યાદીમાં શું લખ્યું હતું."],
  wC1: ["A circle has one free number: its size.", "वृत्त में एक ही खुली संख्या है: उसका माप।", "વર્તુળમાં એક જ ખુલ્લી સંખ્યા છે: તેનું માપ."],
  wC2: ["Radius, diameter or distance around: any one fixes it.", "त्रिज्या, व्यास या चारों ओर की दूरी: कोई एक काफ़ी है।", "ત્રિજ્યા, વ્યાસ કે ચારે બાજુનું અંતર: કોઈ એક પૂરતું છે."],
  wR1: ["A rectangle has two free numbers: two sides.", "आयत में दो खुली संख्याएँ हैं: दो भुजाएँ।", "લંબચોરસમાં બે ખુલ્લી સંખ્યાઓ છે: બે બાજુ."],
  wR2: ["Its corners are always 90°, so no angle is needed.", "इसके कोने हमेशा 90° होते हैं, इसलिए कोण नहीं चाहिए।", "તેના ખૂણા હંમેશા 90° હોય છે, તેથી ખૂણો જોઈતો નથી."],
  wS1: ["A square has four equal sides.", "वर्ग की चारों भुजाएँ बराबर होती हैं।", "ચોરસની ચારેય બાજુ સરખી હોય છે."],
  wS2: ["So one side, or the diagonal, is enough.", "इसलिए एक भुजा या विकर्ण काफ़ी है।", "તેથી એક બાજુ અથવા વિકર્ણ પૂરતું છે."],
  wT1: ["Two arms can swing to any angle.", "दो भुजाएँ किसी भी कोण पर घूम सकती हैं।", "બે બાજુ કોઈ પણ ખૂણે ફરી શકે છે."],
  wT2: ["So the angle between them is the third number.", "इसलिए बीच का कोण तीसरी संख्या है।", "તેથી વચ્ચેનો ખૂણો ત્રીજી સંખ્યા છે."],
  wY1: ["Three roads: three lengths and three angles could be written.", "तीन सड़कें: तीन लंबाइयाँ और तीन कोण लिखे जा सकते हैं।", "ત્રણ રસ્તા: ત્રણ લંબાઈ અને ત્રણ ખૂણા લખી શકાય."],
  wY2: ["The angles make 360°, so two are enough: 5 numbers.", "कोण मिलकर 360° हैं, इसलिए दो काफ़ी हैं: 5 संख्याएँ।", "ખૂણા મળીને 360° છે, તેથી બે પૂરતા છે: 5 સંખ્યાઓ."],
  wA1: ["Angles fix the shape, never the size.", "कोण आकृति तय करते हैं, माप नहीं।", "ખૂણા આકૃતિ નક્કી કરે, માપ નહીં."],
  wA2: ["A bigger copy has the same angles.", "बड़ी नकल के कोण वही रहते हैं।", "મોટી નકલના ખૂણા એ જ રહે છે."]
});

/* ---------------------------------------------------------------- the maths: every name here starts with sl / SL so it can never replace a shell or lib name */
var SL_TEAL = "#168F8B", SL_TEALP = "#E2F4F2", SL_PURP = C.purple, SL_PURPD = "#3B36B8", SL_CAND = "#9AA7B8", SL_TOL = 0.05, SL_MG = 650, SL_AN = [];
function slHas(sel, id) { return sel.indexOf(id) >= 0; }
function slAt(a, i) { return a[((i % 4) + 4) % 4]; }
function slHyp(a, b) { return Math.sqrt(a * a + b * b); }
function slNm(key) { return function () { return tr(key); }; }
function slPtsOf(shape, p) {   /* the labelled points (cm, y down) of a figure: congruence = equal distance between every pair */
  var O = [0, 0];
  if (shape === "rect" || shape === "square") { var b = shape === "square" ? p.a : p.b; return { D: [0, 0], C: [p.a, 0], B: [p.a, b], A: [0, b] }; }
  if (shape === "tick") return { B: O, C: polar(O, p.b, -15), A: polar(O, p.a, -15 - p.th) };
  if (shape === "roads") return { O: O, P1: polar(O, p.l1, -90), P2: polar(O, p.l2, -90 + p.th1), P3: polar(O, p.l3, -90 + p.th1 + p.th2) };
  if (shape === "tri") { var c = 5 * p.s, C3 = 180 - p.A - p.B, bb = c * Math.sin(p.B * D2R) / Math.sin(C3 * D2R); return { A: O, B: [c, 0], C: [bb * Math.cos(p.A * D2R), -bb * Math.sin(p.A * D2R)] }; }
  return { O: O };
}
function slCong(shape, p, q) {
  if (shape === "circle") return Math.abs(p.r - q.r) < SL_TOL;
  var a = slPtsOf(shape, p), b = slPtsOf(shape, q), ks = Object.keys(a), i, j;
  for (i = 0; i < ks.length; i++) for (j = i + 1; j < ks.length; j++) if (Math.abs(dist(a[ks[i]], a[ks[j]]) - dist(b[ks[i]], b[ks[j]])) > SL_TOL) return false;
  return true;
}
function slBBox(shape, p) {   /* the box the drawn figure fills, in cm */
  if (shape === "circle") return { w: 2 * p.r, h: 2 * p.r };
  var ps = slPtsOf(shape, p), ks = Object.keys(ps), x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  ks.forEach(function (k) { x0 = Math.min(x0, ps[k][0]); x1 = Math.max(x1, ps[k][0]); y0 = Math.min(y0, ps[k][1]); y1 = Math.max(y1, ps[k][1]); });
  return { w: x1 - x0, h: y1 - y0, cx: (x0 + x1) / 2, cy: (y0 + y1) / 2 };
}
/* each shape: chips (the parts a child can write: id, s = the short label on its chip, value of the figure, angle?) and alts(sel, p0) = the four painters' figures for the written list */
var SLS = {
  circle: {
    chips: [{ id: "r", s: slNm("nRad"), v: function (p) { return p.r; } }, { id: "d", s: slNm("nDia"), v: function (p) { return 2 * p.r; } }, { id: "c", s: slNm("nAround"), v: function (p) { return 2 * Math.PI * p.r; } }],
    alts: function (s, p) { return s.length ? [p, p, p, p] : [0.5, 0.8, 1.35, 1.6].map(function (f) { return { r: p.r * f }; }); }
  },
  rect: {
    chips: [{ id: "AB", s: "AB", v: function (p) { return p.a; } }, { id: "BC", s: "BC", v: function (p) { return p.b; } },
      { id: "AC", s: "AC", v: function (p) { return slHyp(p.a, p.b); } }, { id: "angB", s: "B", ang: 1, v: function () { return 90; } }],
    alts: function (s, p) {
      var n = slHas(s, "AB") + slHas(s, "BC") + slHas(s, "AC"), d = slHyp(p.a, p.b);
      if (n >= 2) return [p, p, p, p];
      if (slHas(s, "AB")) return [0.5, 0.8, 1.4, 1.8].map(function (f) { return { a: p.a, b: p.b * f }; });
      if (slHas(s, "BC")) return [0.5, 0.75, 1.3, 1.6].map(function (f) { return { a: p.a * f, b: p.b }; });
      if (slHas(s, "AC")) return [15, 45, 60, 75].map(function (t) { return { a: d * Math.cos(t * D2R), b: d * Math.sin(t * D2R) }; });
      return [[3, 2], [4, 6.5], [7.5, 2.5], [8, 5.5]].map(function (q) { return { a: q[0], b: q[1] }; });
    }
  },
  square: {
    chips: [{ id: "AB", s: "AB", v: function (p) { return p.a; } }, { id: "BC", s: "BC", v: function (p) { return p.a; } },
      { id: "AC", s: "AC", v: function (p) { return p.a * Math.SQRT2; } }, { id: "angB", s: "B", ang: 1, v: function () { return 90; } }],
    alts: function (s, p) { return slHas(s, "AB") || slHas(s, "BC") || slHas(s, "AC") ? [p, p, p, p] : [0.5, 0.75, 1.2, 1.5].map(function (f) { return { a: p.a * f }; }); }
  },
  tick: {
    chips: [{ id: "AB", s: "AB", v: function (p) { return p.a; } }, { id: "BC", s: "BC", v: function (p) { return p.b; } }, { id: "angB", s: "B", ang: 1, v: function (p) { return p.th; } }],
    alts: function (s, p) {
      var F = [0.45, 0.7, 1.15, 1.3], TH = [25, 45, 110, 145], i, o = [];
      for (i = 0; i < 4; i++) o.push({ a: slHas(s, "AB") ? p.a : p.a * slAt(F, i + 2), b: slHas(s, "BC") ? p.b : p.b * slAt(F, i + 1), th: slHas(s, "angB") ? p.th : slAt(TH, i) });
      return o;
    }
  },
  roads: {
    chips: [{ id: "OA", s: "OA", v: function (p) { return p.l1; } }, { id: "OB", s: "OB", v: function (p) { return p.l2; } }, { id: "OC", s: "OC", v: function (p) { return p.l3; } },
      { id: "aAOB", s: "AOB", ang: 1, v: function (p) { return p.th1; } }, { id: "aBOC", s: "BOC", ang: 1, v: function (p) { return p.th2; } }, { id: "aCOA", s: "COA", ang: 1, v: function (p) { return 360 - p.th1 - p.th2; } }],
    alts: function (s, p) {
      var F = [0.45, 0.7, 1.15, 1.3], D = [-45, -25, 25, 50], i, o = [], g1 = slHas(s, "aAOB"), g2 = slHas(s, "aBOC"), g3 = slHas(s, "aCOA"), ng = g1 + g2 + g3, t1, t2, q;
      for (i = 0; i < 4; i++) {
        t1 = p.th1; t2 = p.th2;
        if (ng === 1 && g1) t2 = p.th2 + D[i];
        else if (ng === 1 && g2) t1 = p.th1 + D[i];
        else if (ng === 1 && g3) { t1 = p.th1 + D[i]; t2 = 360 - p.th3 - t1; }
        else if (ng === 0) { q = [[60, 100], [120, 70], [75, 165], [150, 130]][i]; t1 = q[0]; t2 = q[1]; }
        o.push({ l1: slHas(s, "OA") ? p.l1 : p.l1 * slAt(F, i), l2: slHas(s, "OB") ? p.l2 : p.l2 * slAt(F, i + 1), l3: slHas(s, "OC") ? p.l3 : p.l3 * slAt(F, i + 2), th1: t1, th2: t2, th3: 360 - p.th1 - p.th2 });
      }
      return o;
    }
  },
  tri: {
    chips: [{ id: "angA", s: "A", ang: 1, v: function (p) { return p.A; } }, { id: "angB", s: "B", ang: 1, v: function (p) { return p.B; } }, { id: "angC", s: "C", ang: 1, v: function (p) { return 180 - p.A - p.B; } }],
    alts: function (s, p) {   /* there is no chip for the size, so it is never fixed: with two angles written the shape is fixed, the size is not */
      var S = [0.55, 0.8, 1.2, 1.5], D = [-22, -10, 20, 34], ga = slHas(s, "angA"), gb = slHas(s, "angB"), gc = slHas(s, "angC"), ng = ga + gb + gc, i, o = [], A = p.A, B = p.B, q;
      for (i = 0; i < 4; i++) {
        A = p.A; B = p.B;
        if (ng === 1 && ga) B = p.B + D[i];
        else if (ng === 1 && gb) A = p.A + D[i];
        else if (ng === 1 && gc) { A = p.A + D[i]; B = 180 - (180 - p.A - p.B) - A; }
        else if (ng === 0) { q = [[35, 45], [70, 55], [40, 95], [85, 40]][i]; A = q[0]; B = q[1]; }
        o.push({ A: A, B: B, s: ng >= 2 ? S[i] : 1 });
      }
      return o;
    }
  }
};
SLS.roads.chips[5].v = function (p) { return 360 - p.th1 - p.th2; };
function slShapeOf(r) { return SLS[r.shape]; }
function slFix(r, sel) {   /* the four painters for the list `sel`, and whether the list forces the figure */
  var alts = slShapeOf(r).alts(sel, r.p0), forced = alts.every(function (q) { return slCong(r.shape, q, r.p0); });
  return { alts: alts, forced: forced };
}
var SL_MIN = {};
function slMinLen(r) {   /* the shortest forcing list, found by trying every subset of the parts (cached: it never changes) */
  var key = r.shape + (r.p0.a || ""); if (SL_MIN[key] != null) return SL_MIN[key];
  var ids = slShapeOf(r).chips.map(function (c) { return c.id; }), n = ids.length, best = 99, m, i, sel;
  for (m = 0; m < (1 << n); m++) {
    sel = []; for (i = 0; i < n; i++) if (m >> i & 1) sel.push(ids[i]);
    if (sel.length < best && slFix(r, sel).forced) best = sel.length;
  }
  SL_MIN[key] = best; return best;
}
function slValTxt(c, p) { return c.ang ? fmt(c.v(p), 1) + "°" : cmS(c.v(p)); }
function slFreeParams(r, sel) {   /* the parameters the four painters still disagree about (for the questions) */
  var alts = slFix(r, sel).alts, p0 = r.p0, out = [];
  Object.keys(p0).forEach(function (k) { if (alts.some(function (q) { return Math.abs(q[k] - p0[k]) > 1e-6; })) out.push(k); });
  return out;
}

/* ---------------------------------------------------------------- the rounds (the slot's cards 1-6, easiest first) */
var RR = [
  { shape: "circle", steps: ["list", "pick"], p0: { r: 3 }, best: ["r"], t: "t1", q: "q1", rp: "rP1", hs: ["hC1", "hC2", "hC3"], ws: ["wC1", "wC2"] },
  { shape: "rect", steps: ["list", "pick"], p0: { a: 6, b: 4 }, best: ["AB", "BC"], t: "t2", q: "q2", rp: "rP2", hs: ["hR1", "hR2", "hX3"], ws: ["wR1", "wR2"] },
  { shape: "square", steps: ["list", "pick"], p0: { a: 5 }, best: ["AB"], t: "t3", q: "q3", rp: "rP3", hs: ["hS1", "hS2", "hX3"], ws: ["wS1", "wS2"] },
  { shape: "tick", steps: ["list", "pick"], p0: { a: 4, b: 8, th: 70 }, best: ["AB", "BC", "angB"], t: "t4", q: "q4", rp: "rP4", hs: ["hT1", "hT2", "hT3"], ws: ["wT1", "wT2"] },
  { shape: "roads", steps: ["list", "pick"], p0: { l1: 3, l2: 4, l3: 3.5, th1: 90, th2: 120, th3: 150 }, best: ["OA", "OB", "OC", "aAOB", "aBOC"], t: "t5", q: "q5", rp: "rP5", hs: ["hY1", "hY2", "hY3"], ws: ["wY1", "wY2"] },
  { shape: "tri", steps: ["list", "pick"], p0: { A: 50, B: 60, s: 1 }, best: ["angA", "angB", "angC"], t: "t6", q: "q6", rp: "rP6", hs: ["hA1", "hA2", "hA3"], ws: ["wA1", "wA2"], impossible: true }
];
function slE(w) { var m = w.mg; return m.from + (m.to - m.from) * ease((now() - m.t0) / SL_MG); }
function slSet(w, sel, instant) {   /* write the list; the four painters slide together (or apart) over SL_MG ms */
  var f = slFix(roundOf(), sel), to = f.forced ? 1 : 0;
  w.sel = sel.slice();
  if (instant) w.mg = { from: to, to: to, t0: 0 };
  else if (to !== w.mg.to) { w.mg = { from: slE(w), to: to, t0: now() }; tween(SL_MG + 60); }
}
function slToggle(id) {
  var r = roundOf(), w = S.w, sel = w.sel.slice(), i = sel.indexOf(id);
  if (i >= 0) sel.splice(i, 1); else sel.push(id);
  w.shown = 0; sfx.tick(); slSet(w, sel, false); say(tr("sTap"));   /* a change of the list puts the panel back to neutral: nothing says right or wrong while the step is open */
}
function slPick(r) {   /* the multiple-choice question about the construction just made; the answer is worked out from the figure */
  var q = r.shape, mn = slMinLen(r);
  if (q === "circle") return { opts: [String(mn), "2", "3"], ans: String(mn) };
  if (q === "rect") return { opts: [tr("oChg"), tr("oAl90"), tr("oNoM")], ans: tr("oAl90") };
  if (q === "square") { var ms = mn, mr = slMinLen(RR[1]); return { opts: [tr("oRect"), tr("oSame"), tr("oSq")], ans: tr(ms < mr ? "oSq" : ms > mr ? "oRect" : "oSame") }; }
  if (q === "tick") { var fr = slFreeParams(r, ["AB", "BC"]); return { opts: [tr("nArm", { x: "AB" }), tr("nAng", { x: "B" }), tr("nArm", { x: "BC" })], ans: fr.length === 1 && fr[0] === "th" ? tr("nAng", { x: "B" }) : tr("nArm", { x: "AB" }) }; }
  if (q === "roads") return { opts: ["4", "6", "5"], ans: String(mn) };
  return { opts: [tr("oFree"), tr("oFew"), tr("oInex")], ans: tr("oFree") };
}

/* ---------------------------------------------------------------- drawing the figures */
function slLet(g, q, s, dx, dy, col) { pointDot(g, q, s, { r: 8, fill: col, ink: C.ink, size: "micro", dx: dx, dy: dy + 11, anchor: "middle" }); }
function slArcBetween(g, V, a0, a1, r, col, w, dash) {   /* the short arc at V from direction a0 to a1 (degrees) */
  el("path", { d: arcXY(V, r, a0, a0 + angDiff(a1, a0)), fill: "none", stroke: col, "stroke-width": w, "stroke-dasharray": dash || null, "stroke-linecap": "round" }, g);
}
function slFig(shape, g, p, c, k, o) {   /* draw figure p centred on c at k units per cm. o: fill, stroke, hi (parts written), cand (draw the parts not yet written as dashed grey lines), let (letters), fo (fill opacity) */
  var hi = o.hi || {}, bb = slBBox(shape, p), ps = slPtsOf(shape, p), P = function (q) { return [c[0] + (q[0] - (bb.cx || 0)) * k, c[1] + (q[1] - (bb.cy || 0)) * k]; };
  var fo = o.fo == null ? 1 : o.fo, ink = o.stroke, PU = SL_PURP, hw = o.thin ? 0.4 : 1, aw = o.thin ? 6 : 9, bw1 = o.bw || 7, bw2 = o.bw || 10;
  if (shape === "circle") {
    var R = p.r * k, d1 = polar(c, R, -40);
    el("circle", { cx: c[0], cy: c[1], r: R, fill: o.fill, "fill-opacity": fo, stroke: ink, "stroke-width": bw1 }, g);
    if (o.cand && !hi.d) gline(g, [c[0] - R, c[1]], [c[0] + R, c[1]], SL_CAND, 5, "10 12");
    if (o.cand && !hi.r) gline(g, c, d1, SL_CAND, 5, "10 12");
    if (hi.c) el("circle", { cx: c[0], cy: c[1], r: R, fill: "none", stroke: PU, "stroke-width": 12 * hw }, g);
    if (hi.d) gline(g, [c[0] - R, c[1]], [c[0] + R, c[1]], PU, 12 * hw);
    if (hi.r) gline(g, c, d1, PU, 12 * hw);
    if (o.let) pointDot(g, c, "O", { r: 8, fill: ink, ink: C.ink, size: "micro", dx: -34, dy: 40, anchor: "middle" });
    return;
  }
  if (shape === "rect" || shape === "square") {
    var A = P(ps.A), B = P(ps.B), Cc = P(ps.C), D = P(ps.D);
    el("path", { d: pathOf([A, B, Cc, D]), fill: o.fill, "fill-opacity": fo, stroke: ink, "stroke-width": bw1, "stroke-linejoin": "round" }, g);
    if (o.let || hi.angB) rightAngleMark(g, B, A, Cc, hi.angB ? 34 : 26, hi.angB ? PU : ink);
    if (o.cand && !hi.AC) gline(g, A, Cc, SL_CAND, 5, "10 12");
    if (hi.AB) gline(g, A, B, PU, 13 * hw); if (hi.BC) gline(g, B, Cc, PU, 13 * hw); if (hi.AC) gline(g, A, Cc, PU, 13 * hw);
    if (o.let) { slLet(g, A, "A", -26, 38, ink); slLet(g, B, "B", 26, 38, ink); slLet(g, Cc, "C", 26, -22, ink); slLet(g, D, "D", -26, -22, ink); }
    return;
  }
  if (shape === "tick") {
    var Bt = P(ps.B), Ct = P(ps.C), At = P(ps.A), ar = clampN(0.35 * Math.min(p.a, p.b) * k, 26, 62), fa = -15 - p.th;
    gline(g, Bt, At, ink, bw2); gline(g, Bt, Ct, ink, bw2);
    if (hi.AB) gline(g, Bt, At, PU, 15 * hw); if (hi.BC) gline(g, Bt, Ct, PU, 15 * hw);
    el("path", { d: arcXY(Bt, ar, fa, -15), fill: "none", stroke: hi.angB ? PU : ink, "stroke-width": hi.angB ? aw : 4, "stroke-dasharray": hi.angB ? null : "3 10", "stroke-linecap": "round" }, g);
    if (o.let) { var vA = [Math.cos(fa * D2R), Math.sin(fa * D2R)], vC = [Math.cos(-15 * D2R), Math.sin(-15 * D2R)]; slLet(g, At, "A", vA[0] * 32, vA[1] * 32 - 4, ink); slLet(g, Bt, "B", 0, 44, ink); slLet(g, Ct, "C", vC[0] * 34 + 6, vC[1] * 34, ink); }
    return;
  }
  if (shape === "roads") {
    var dirs = [-90, -90 + p.th1, -90 + p.th1 + p.th2], O = P(ps.O), E = [P(ps.P1), P(ps.P2), P(ps.P3)], ids = ["OA", "OB", "OC"], aids = ["aAOB", "aBOC", "aCOA"], ar2 = 38, i;
    var da = [dirs[0], dirs[1], dirs[2], dirs[0] + 360];
    for (i = 0; i < 3; i++) el("path", { d: arcXY(O, ar2, da[i], da[i + 1]), fill: "none", stroke: hi[aids[i]] ? PU : ink, "stroke-width": hi[aids[i]] ? aw : 4, "stroke-dasharray": hi[aids[i]] ? null : "3 10", "stroke-linecap": "round" }, g);
    for (i = 0; i < 3; i++) gline(g, O, E[i], ink, bw2);
    for (i = 0; i < 3; i++) if (hi[ids[i]]) gline(g, O, E[i], PU, 15 * hw);
    if (o.let) {
      for (i = 0; i < 3; i++) slLet(g, E[i], "ABC".charAt(i), Math.cos(dirs[i] * D2R) * 34, Math.sin(dirs[i] * D2R) * 34 - 4, ink);
      var op = polar([0, 0], 28, da[2] + (da[3] - da[2]) / 2); slLet(g, O, "O", op[0], op[1], ink);
    }
    return;
  }
  if (shape === "tri") {
    var Ta = P(ps.A), Tb = P(ps.B), Tc = P(ps.C), r3 = 44;
    el("path", { d: pathOf([Ta, Tb, Tc]), fill: o.fill, "fill-opacity": fo, stroke: ink, "stroke-width": bw1, "stroke-linejoin": "round" }, g);
    var Vs = [[Ta, Tb, Tc, "angA", "A"], [Tb, Tc, Ta, "angB", "B"], [Tc, Ta, Tb, "angC", "C"]], cen = [(Ta[0] + Tb[0] + Tc[0]) / 3, (Ta[1] + Tb[1] + Tc[1]) / 3];
    Vs.forEach(function (v) {
      var on = hi[v[3]]; slArcBetween(g, v[0], angOf(v[0], v[1]), angOf(v[0], v[2]), r3, on ? PU : ink, on ? aw : 4, on ? null : "3 10");
      if (o.let) { var ou = unitP(subP(v[0], cen)); slLet(g, v[0], v[4], ou[0] * 34, ou[1] * 34 - 4, ink); }
    });
  }
}
function slFitK(shape, p, iw, ih) { var b = slBBox(shape, p); return Math.min(90, iw / b.w, ih / b.h); }
function slCells(x, y, w, h, grid) {   /* four cells: one row, or 2 x 2 */
  var o = [], i;
  if (!grid) for (i = 0; i < 4; i++) o.push({ x: x + i * w / 4, y: y, w: w / 4, h: h });
  else for (i = 0; i < 4; i++) o.push({ x: x + (i % 2) * w / 2, y: y + Math.floor(i / 2) * h / 2, w: w / 2, h: h / 2 });
  return o;
}
function slPaint(shape, alts, x, y, w, h) {   /* the arrangement of the four painters that lets them draw biggest, and their common scale */
  var best = null;
  [0, 1].forEach(function (grid) {
    var cs = slCells(x, y, w, h, grid), k = 90, i;
    for (i = 0; i < 4; i++) k = Math.min(k, slFitK(shape, alts[i], cs[i].w - 44, cs[i].h - 56));
    if (!best || k > best.k + 0.5) best = { cells: cs, k: k };
  });
  return best;
}
/* the room each shape's original needs round the figure for the chips and the letters (board units); a step with no chips uses SL_PAD_PICK */
var SL_PAD = { circle: { x: 100, y: 56 }, rect: { x: 70, y: 62 }, square: { x: 70, y: 62 }, tick: { x: 66, y: 40 }, roads: { x: 120, y: 56 }, tri: { x: 50, y: 70 } }, SL_PAD_PICK = { x: 60, y: 54 };
function slAnchors(shape, p, c, k) {   /* where each part's chip sits (board units, the middle of the chip), for the original drawn centred on c at k per cm */
  var bb = slBBox(shape, p), ps = slPtsOf(shape, p), P = function (q) { return [c[0] + (q[0] - (bb.cx || 0)) * k, c[1] + (q[1] - (bb.cy || 0)) * k]; }, o = {}, i;
  if (shape === "circle") { var R = p.r * k; o.r = polar(c, R, -40); o.d = [c[0] - R, c[1]]; o.c = [c[0], c[1] + R]; }
  else if (shape === "rect" || shape === "square") { var A = P(ps.A), B = P(ps.B), Cc = P(ps.C); o.AB = midP(A, B); o.BC = midP(B, Cc); o.AC = midP(A, Cc); o.angB = [B[0] - 90, B[1] - 52]; }
  else if (shape === "tick") { var Bt = P(ps.B); o.AB = lerpP(Bt, P(ps.A), 0.75); o.BC = lerpP(Bt, P(ps.C), 0.55); o.angB = polar(Bt, 112, -15 - p.th / 2); }
  else if (shape === "roads") {
    var O = P(ps.O), E = [P(ps.P1), P(ps.P2), P(ps.P3)];
    ["OA", "OB", "OC"].forEach(function (id, j) { o[id] = lerpP(O, E[j], [0.72, 0.7, 0.7][j]); });   /* a road's chip sits on it, short of its far end; the angle chips sit in their own sectors (90, 120, 150 degrees) */
    o.aAOB = [O[0] + 112, O[1] - 82]; o.aBOC = [O[0] + 60, O[1] + 108]; o.aCOA = [O[0] - 118, O[1] - 35];
  } else if (shape === "tri") {
    var V = [P(ps.A), P(ps.B), P(ps.C)], cen = [(V[0][0] + V[1][0] + V[2][0]) / 3, (V[0][1] + V[1][1] + V[2][1]) / 3];
    ["angA", "angB", "angC"].forEach(function (id, j) { o[id] = addP(V[j], mulP(unitP(subP(cen, V[j])), j === 2 ? 100 : 95)); });
  }
  return o;
}
function slChip(g, a, on) {   /* a part's chip, on the figure: white with a purple rim and its name until it is written, then a filled purple pill with ITS value */
  var s = on ? a.val : a.name, ic = !on && a.ang ? 34 : 0, tw = measure(s, T.micro), cw = ic + tw, w = Math.max(88, cw + 36), x0 = a.x - cw / 2;
  a.w = w;
  el("rect", { x: a.x - w / 2, y: a.y - 28, width: w, height: 56, rx: 28, fill: on ? SL_PURP : "#fff", stroke: on ? "#fff" : SL_PURP, "stroke-width": on ? 4 : 3 }, g);
  if (ic) el("path", { d: "M" + (x0 + 24) + " " + (a.y - 11) + " L" + (x0 + 4) + " " + (a.y + 9) + " L" + (x0 + 26) + " " + (a.y + 9), fill: "none", stroke: SL_PURPD, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  txt(g, s, x0 + ic, a.y + 11, { size: "micro", fill: on ? "#fff" : SL_PURPD });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { sel: [], shown: 0, mg: { from: 0, to: 0, t0: 0 } }; },
  task: function (r, id) { return tr(id === "list" ? r.t : r.q); },
  say: function (r, id) { return tr(id === "list" ? "sTap" : "sPick"); },
  ready: function (r, id, w) { return r.impossible ? w.sel.length >= 3 : w.sel.length >= 1; },   /* Check is open as soon as something is written: it must not say whether the list forces the figure */
  judge: function (r, id, w) {   /* the verdict is shown from here on (w.shown); the shortest list is judged exactly as before */
    w.shown = 1; if (r.impossible) return null;
    if (!slFix(r, w.sel).forced) return { kind: "free" };
    return w.sel.length === slMinLen(r) ? null : { kind: "long" };
  },
  reveal: function (r, id, w) { slSet(w, r.best, true); },
  pick: function (r) { return slPick(r); },
  truth: function (r) { return r.impossible ? tr("oFree") : String(slMinLen(r)); },
  msg: function (r, id, kind, j) {
    if (id === "list") return kind === "right" ? (r.impossible ? tr("rSize") : tr("rList", { n: slMinLen(r) })) : kind === "ans" ? tr("ansList") : tr(j && j.kind === "free" ? "sFree" : "sLong");
    return kind === "right" ? tr(r.rp) : kind === "ans" ? tr("ansPick") : tr("missP");
  },
  hints: function (r, id) { return id === "list" ? r.hs.map(function (k) { return tr(k); }) : [tr("hPk1"), tr("hPk2")]; },
  working: function (r) { return r.ws.map(function (k) { return tr(k); }); },
  snap: function (r, w, id) { return { written: w.sel.slice(), numbersWritten: w.sel.length, listForces: isPick(id) || S.closed || w.shown ? slFix(r, w.sel).forced : null }; },   /* the verdict is not in the state until Check */
  solve: function (r, id, w) { if (id === "list") slSet(w, r.best, true); },
  wrong: function (r, id, w) {   /* a list that forces the figure but is too long; where every part is needed, a list with one part missing; round 6: a single angle */
    if (id !== "list") return;
    var all = slShapeOf(r).chips.map(function (c) { return c.id; });
    slSet(w, r.impossible ? ["angA"] : all.length === slMinLen(r) ? r.best.slice(0, -1) : all, true);
  },
  introArt: function (g, x, y, w, h) { slFig("tick", g, { a: 4, b: 8, th: 70 }, [x + w / 2, y + h / 2], 26, { fill: "none", stroke: SL_TEAL }); },
  onChoose: function () { if (S.pill.kind === "good") say(stageSay()); },   /* the praise for the list gives way to this step's instruction on the child's first action */
  pointer: function (kind, x, y, name, moved) {   /* a tap on the bare board writes (or rubs out) the part whose chip it lands on; the chip's tap area is at least 104 x 104 units */
    if (kind !== "up" || moved || name || isPick(stepId())) return;
    var best = null, bd = 1e12;
    SL_AN.forEach(function (a) { var dx = Math.abs(x - a.x), dy = Math.abs(y - a.y); if (dx <= Math.max(a.w / 2, 52) && dy <= 52 && dx * dx + dy * dy < bd) { bd = dx * dx + dy * dy; best = a; } });
    if (best) slToggle(best.id);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), shape = r.shape, fx = slFix(r, w.sel), e = slE(w);
    var M = 44, top = pk ? 88 : 74, ow = pk ? 440 : 520, px = M + ow + 24, pw = bw - M - px, bot = bh - (pk ? 44 : 40), ph = bot - top;
    var hi = {}, shown = pk || S.closed || !!w.shown, vf = shown && fx.forced; w.sel.forEach(function (k) { hi[k] = 1; });   /* shown: the child has pressed Check on this list, so the verdict may be coloured */
    /* titles and the count (a step with no buttons: nothing but the two panels) */
    txt(g, tr("pOrig"), M, top - 12, { size: "label", fill: SL_TEAL, maxw: ow });
    txt(g, tr("pPaint"), px, top - 12, { size: "label", fill: C.warmDark, maxw: 300 });
    if (!pk) txt(g, tr("pCount", { n: w.sel.length }), bw - M, top - 12, { size: "label", anchor: "end", fill: C.ink, maxw: 360 });
    /* the two panels and the scale: one unit scale for the original and the merged stack (fitted to THIS step's figure), a common one for the four painters */
    el("rect", { x: M, y: top, width: ow, height: ph, rx: 20, fill: "#fff", stroke: SL_TEAL, "stroke-width": 3 }, g);
    el("rect", { x: px, y: top, width: pw, height: ph, rx: 20, fill: "#fff", stroke: vf ? C.good : shown ? C.warm : C.hair, "stroke-width": vf ? 6 : shown ? 4 : 3 }, g);
    var pad = pk ? SL_PAD_PICK : SL_PAD[shape], kO = slFitK(shape, r.p0, ow - 2 * pad.x, ph - 2 * pad.y), kM = slFitK(shape, r.p0, pw - 80, ph - 70), k1 = Math.min(kO, kM);
    var pp = slPaint(shape, fx.alts, px, top, pw, ph), cells = pp.cells, kP = pp.k;
    var cO = [M + ow / 2, top + ph / 2 + (pk ? 0 : 4)], cM = [px + pw / 2, top + ph / 2 + 8];
    slFig(shape, g, r.p0, cO, k1, { fill: SL_TEALP, stroke: SL_TEAL, hi: hi, cand: !pk, let: 1 });
    var kk = kP + (k1 - kP) * e, i;
    for (i = 0; i < 4; i++) {
      var cc = [cells[i].x + cells[i].w / 2, cells[i].y + cells[i].h / 2 + 8], pos = [cc[0] + (cM[0] - cc[0]) * e, cc[1] + (cM[1] - cc[1]) * e];
      slFig(shape, g, fx.alts[i], pos, kk, { fill: !shown ? "#EEF1F6" : fx.forced ? C.goodPale : C.warmPale, fo: vf ? 0.75 : 0.9, stroke: !shown ? "#7A8699" : fx.forced ? C.good : C.warm, hi: hi, thin: 1, bw: 11 });
    }
    /* cell dividers while the four are apart; after Check, the verdict tag (FORCED once the four have become one, NOT FORCED while they differ) */
    if (e < 0.98) {
      var dop = 1 - e;
      if (cells[0].y === cells[1].y) { for (i = 1; i < 4; i++) el("line", { x1: cells[i].x, y1: top + 16, x2: cells[i].x, y2: bot - 16, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "3 10", "stroke-linecap": "round", opacity: dop }, g); }
      else { el("line", { x1: px + pw / 2, y1: top + 16, x2: px + pw / 2, y2: bot - 16, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "3 10", "stroke-linecap": "round", opacity: dop }, g); el("line", { x1: px + 16, y1: top + ph / 2, x2: px + pw - 16, y2: top + ph / 2, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "3 10", "stroke-linecap": "round", opacity: dop }, g); }
    }
    if (vf ? e > 0.85 : shown && e < 0.05) {   /* the verdict tag, only after Check */
      var vt = tr(vf ? "forced" : "notForced"), fw = measure(vt, T.micro) + 40; el("rect", { x: px + 16, y: top + 14, width: fw, height: 48, rx: 24, fill: vf ? C.good : C.warm }, g);
      txt(g, vt, px + 16 + fw / 2, top + 14 + 24 + 11, { size: "micro", anchor: "middle", fill: "#fff" });
    }
    /* the parts of the original, as chips ON the figure, drawn last; a tap on one is the only control of the step */
    SL_AN = [];
    if (!pk) {
      var an = slAnchors(shape, r.p0, cO, k1);
      SLS[shape].chips.forEach(function (c) { var a = { id: c.id, x: an[c.id][0], y: an[c.id][1], name: typeof c.s === "function" ? c.s() : c.s, val: slValTxt(c, r.p0), ang: !!c.ang }; SL_AN.push(a); slChip(g, a, !!hi[c.id]); });
    }
  },
  geo: function () { if (!S.w.sel) return null; var r = roundOf(); return { shape: r.shape, sel: S.w.sel.slice(), chips: slShapeOf(r).chips.map(function (c) { return c.id; }), at: SL_AN.map(function (a) { return { id: a.id, x: a.x, y: a.y, w: a.w }; }), min: slMinLen(r), forced: slFix(r, S.w.sel).forced, e: slE(S.w) }; },
  pillKeys: { sTap: 0, sFree: 0, sLong: 0, sPick: 0, rList: { n: 5 }, rSize: 0, rP1: 0, rP2: 0, rP3: 0, rP4: 0, rP5: 0, rP6: 0, missP: 0, ansList: 0, ansPick: 0,
    hC1: 0, hC2: 0, hC3: 0, hR1: 0, hR2: 0, hX3: 0, hS1: 0, hS2: 0, hT1: 0, hT2: 0, hT3: 0, hY1: 0, hY2: 0, hY3: 0, hA1: 0, hA2: 0, hA3: 0, hPk1: 0, hPk2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "shortest_list" });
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
