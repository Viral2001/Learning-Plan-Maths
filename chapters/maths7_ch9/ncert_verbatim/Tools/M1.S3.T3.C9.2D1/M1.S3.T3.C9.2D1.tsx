// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_twin_checker.html ("Twin Checker", M1.S3.T3.C9.2D1; the HTML's own id was class7_ch9_twin_checker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S3.T3.C9.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Twin Checker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Twin Checker"></svg>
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
/* Twin Checker · M1.S3.T3.C9.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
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
var TOOL_ID = "M1.S3.T3.C9.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Twin Checker
// KEY: twin_checker
// PICS: hero_twin

/* NCERT Ganita Prakash Class 7 ch 9 "Geometric Twins": two figures are congruent (twins) when one lands exactly on the other by sliding, turning and flipping.
   Learning object: a sheet of TRACING PAPER over a fixed target. The verdict is earned by landing, never by looking.
   Controls: the child drags the sheet itself (slide), drags the purple dot on its edge (turn, 5 degree steps) and presses Flip; a slim rail holds Flip, Twins, Not twins (and Next sheet in the last round).
   Nothing says "landed", "close" or "overlapping" while a step is open (no verdict strip, no green, no gap marks, no sparkle): the edges and the exact-fit magnet are all the child gets. The verdict and the gap marks appear after Check.
   Everything is measured in cm on a stage whose centre is the origin; the layout (units per cm) is recomputed from the board on every draw, so a sheet
   keeps its pose when the board changes size (a language switch, a question step). "Landed" = every edge of the sheet's figure within TOLL cm of the
   target's edge (Hausdorff distance of the two outlines); a release within SNAPD cm of an exact fit snaps the sheet in. */
Object.assign(STR, {
  title: ["Twin Checker", "जुड़वाँ जाँच", "જોડિયાં તપાસ"],
  blurb: ["Slide, turn or flip the tracing. Does it land?", "ट्रेसिंग को सरकाओ, घुमाओ, पलटो। क्या यह ठीक बैठती है?", "ટ્રેસિંગને સરકાવો, ફેરવો, પલટો. શું તે બરાબર બેસે છે?"],
  finishTitle: ["You tested every pair", "आपने हर जोड़ी जाँची", "તમે દરેક જોડી તપાસી"],
  flip: ["Flip", "पलटो", "પલટો"],
  twins: ["Twins", "जुड़वाँ", "જોડિયાં"], notTwins: ["Not twins", "जुड़वाँ नहीं", "જોડિયાં નથી"], nextSheet: ["Next sheet", "अगली शीट", "આગળની શીટ"],
  target: ["Target", "लक्ष्य", "લક્ષ્ય"], tracing: ["Tracing paper", "ट्रेसिंग पेपर", "ટ્રેસિંગ પેપર"], sheet: ["Sheet {n}", "शीट {n}", "શીટ {n}"],
  tArrow: ["Make it land.", "इसे ठीक बैठाओ।", "તેને બરાબર બેસાડો."],
  tBracket: ["This one needs more than sliding.", "इसके लिए सिर्फ़ सरकाना काफ़ी नहीं।", "આ માટે ફક્ત સરકાવવું પૂરતું નથી."],
  tHalf: ["Turning will not do it this time.", "इस बार सिर्फ़ घुमाने से नहीं होगा।", "આ વખતે ફક્ત ફેરવવાથી નહીં થાય."],
  tFlag: ["Two moves.", "दो चालें।", "બે ચાલ."],
  tTick: ["Now test it with the tracing.", "अब ट्रेसिंग से जाँचो।", "હવે ટ્રેસિંગથી તપાસો."],
  tCircle: ["Make it land. Try turning it too.", "इसे ठीक बैठाओ। घुमाकर भी देखो।", "તેને બરાબર બેસાડો. ફેરવીને પણ જુઓ."],
  tCircle2: ["Now another circle. Test it.", "अब दूसरा वृत्त। जाँचो।", "હવે બીજું વર્તુળ. તપાસો."],
  tRect: ["Make the turned rectangle land.", "घुमा हुआ आयत ठीक बैठाओ।", "ફેરવેલો લંબચોરસ બરાબર બેસાડો."],
  tRect2: ["Now test this rectangle.", "अब इस आयत को जाँचो।", "હવે આ લંબચોરસ તપાસો."],
  tSquares: ["Make these two land.", "इन दोनों को ठीक बैठाओ।", "આ બંનેને બરાબર બેસાડો."],
  tCands: ["Two of these three are twins. Find them.", "इन तीनों में दो जुड़वाँ हैं। ढूँढो।", "આ ત્રણમાંથી બે જોડિયાં છે. શોધો."],
  qMove: ["Which moves did it need?", "इसे कौन-सी चालें चाहिए थीं?", "તેને કઈ ચાલ જોઈતી હતી?"],
  qSlide: ["Will sliding alone land it?", "क्या सिर्फ़ सरकाने से यह बैठेगा?", "શું ફક્ત સરકાવવાથી તે બેસશે?"],
  qLand: ["Guess first. Will it land exactly?", "पहले अनुमान लगाओ। क्या यह ठीक बैठेगा?", "પહેલાં અંદાજ કરો. શું તે બરાબર બેસશે?"],
  qPart: ["Which part is different?", "कौन-सा हिस्सा अलग है?", "કયો ભાગ અલગ છે?"],
  qWhy: ["Why can these two never land?", "ये दोनों कभी क्यों नहीं बैठते?", "આ બંને કદી કેમ નથી બેસતાં?"],
  oSlide: ["Slide only", "सिर्फ़ सरकाना", "ફક્ત સરકાવવું"], oTurn: ["Slide and turn", "सरकाओ और घुमाओ", "સરકાવો અને ફેરવો"], oFlip: ["Slide and flip", "सरकाओ और पलटो", "સરકાવો અને પલટો"], oBoth: ["Turn and flip", "घुमाओ और पलटो", "ફેરવો અને પલટો"],
  oExact: ["Yes, exactly", "हाँ, ठीक", "હા, બરાબર"], oStick: ["No, part sticks out", "नहीं, कुछ बाहर रहेगा", "ના, કંઈક બહાર રહેશે"],
  oArmL: ["Long arm", "लंबी भुजा", "લાંબી બાજુ"], oArmS: ["Short arm", "छोटी भुजा", "ટૂંકી બાજુ"], oAngle: ["The angle", "कोण", "ખૂણો"],
  oBig: ["One is bigger", "एक बड़ा है", "એક મોટો છે"], oFace: ["Turned differently", "अलग घुमे हैं", "અલગ ફરેલા છે"], oCorner: ["Corners differ", "कोने अलग हैं", "શિરોબિંદુ અલગ છે"],
  sayMatch: ["Drag the sheet. Drag the dot to turn it.", "शीट खींचो। बिंदु खींचकर घुमाओ।", "શીટ ખેંચો. ટપકું ખેંચીને ફેરવો."],
  sayCand: ["Test each sheet. Mark the twins.", "हर शीट जाँचो। जुड़वाँ चुनो।", "દરેક શીટ તપાસો. જોડિયાં ચિહ્નિત કરો."],
  sayPick: ["Look at the pair. Pick an answer.", "जोड़ी को देखो। उत्तर चुनो।", "જોડીને જુઓ. જવાબ પસંદ કરો."],
  sayCheck: ["Press Check to confirm.", "पक्का करने के लिए जाँचें दबाओ।", "પાકું કરવા તપાસો દબાવો."],
  mFlip: ["The sheet is flipped over.", "शीट पलट गई।", "શીટ પલટાઈ ગઈ."],
  mShow: ["Show me. Make it land first.", "दिखाओ। पहले इसे बैठाओ।", "બતાવો. પહેલાં તેને બેસાડો."],
  mTest: ["Test first. Move the sheet.", "पहले जाँचो। शीट हिलाओ।", "પહેલાં તપાસો. શીટ ખસેડો."],
  mCanSlide: ["Not so fast. Try sliding it.", "जल्दी नहीं। सरकाकर देखो।", "ઉતાવળ નહીં. સરકાવીને જુઓ."],
  mCanTurn: ["Not so fast. Try turning it.", "जल्दी नहीं। घुमाकर देखो।", "ઉતાવળ નહીં. ફેરવીને જુઓ."],
  mCanFlip: ["Not so fast. Try flipping it over.", "जल्दी नहीं। पलटकर देखो।", "ઉતાવળ નહીં. પલટીને જુઓ."],
  mTwinMark: ["Sheet {n} marked: twin.", "शीट {n} पर निशान: जुड़वाँ।", "શીટ {n} પર ચિહ્ન: જોડિયું."],
  mNotMark: ["Sheet {n} marked: not a twin.", "शीट {n} पर निशान: जुड़वाँ नहीं।", "શીટ {n} પર ચિહ્ન: જોડિયું નથી."],
  rLand: ["Landed. Not a gap anywhere.", "ठीक बैठा। कहीं खाली जगह नहीं।", "બરાબર બેઠું. ક્યાંય ખાલી જગ્યા નથી."],
  rNot: ["Right, no amount of moving will do it.", "सही, कितना भी हिलाओ, नहीं बैठेगा।", "સાચું, ગમે તેટલું ખસેડો, નહીં બેસે."],
  rCand: ["Two twins and one that never lands.", "दो जुड़वाँ और एक जो नहीं बैठता।", "બે જોડિયાં અને એક જે નથી બેસતું."],
  rPick: ["Right! The tracing showed it.", "सही! ट्रेसिंग ने दिखा दिया।", "સાચું! ટ્રેસિંગે બતાવ્યું."],
  missPick: ["Look at the two figures again.", "दोनों आकृतियाँ फिर देखो।", "બંને આકૃતિઓ ફરી જુઓ."],
  missMark: ["Look at the marks again.", "निशान फिर देखो।", "ચિહ્નો ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में है।", "જવાબ લીલા રંગમાં છે."],
  ansLand: ["Here it is, landed exactly.", "यह रहा, ठीक बैठ गया।", "આ રહ્યું, બરાબર બેસી ગયું."],
  ansNot: ["Look: some edge always sticks out.", "देखो, कोई किनारा हमेशा बाहर रहता है।", "જુઓ, કોઈ ધાર હંમેશા બહાર રહે છે."],
  ansCand: ["The twins are sheets {a} and {b}.", "जुड़वाँ शीट {a} और {b} हैं।", "જોડિયાં શીટ {a} અને {b} છે."],
  hM1: ["Looking is a guess. The tracing is the test.", "देखना अंदाज़ा है। ट्रेसिंग ही जाँच है।", "જોવું એ અંદાજ છે. ટ્રેસિંગ જ તપાસ છે."],
  hM2: ["Which of slide, turn, flip is still untried?", "सरकाना, घुमाना, पलटना: क्या बाकी है?", "સરકાવવું, ફેરવવું, પલટવું: શું બાકી છે?"],
  hM3: ["Does any edge stick out however you move it?", "कैसे भी हिलाओ, कोई किनारा बाहर रहता है?", "ગમે તેમ ખસેડો, કોઈ ધાર બહાર રહે છે?"],
  hC1: ["Test one sheet at a time.", "एक बार में एक शीट जाँचो।", "એક વારમાં એક શીટ તપાસો."],
  hC2: ["Press Next sheet to bring the next one.", "अगली शीट लाने के लिए दबाओ।", "આગળની શીટ લાવવા દબાવો."],
  hC3: ["A sheet that always sticks out is no twin.", "जो शीट हमेशा बाहर रहे, वह जुड़वाँ नहीं।", "જે શીટ હંમેશા બહાર રહે તે જોડિયું નથી."],
  hP1: ["Look at both figures again.", "दोनों आकृतियाँ फिर देखो।", "બંને આકૃતિઓ ફરી જુઓ."],
  hP2: ["Think about what the sheet did.", "सोचो कि शीट ने क्या किया।", "વિચારો કે શીટે શું કર્યું."],
  hP3: ["Which answer fits what the tracing showed?", "कौन-सा उत्तर ट्रेसिंग से मेल खाता है?", "કયો જવાબ ટ્રેસિંગ સાથે મેળ ખાય છે?"],
  wk1: ["Twins land exactly: no gap, no overhang.", "जुड़वाँ ठीक बैठते हैं: न खाली जगह, न बाहर।", "જોડિયાં બરાબર બેસે છે: ન ખાલી જગ્યા, ન બહાર."],
  wk2: ["Slide, turn and flip never change a length or an angle.", "सरकाने, घुमाने, पलटने से लंबाई या कोण नहीं बदलते।", "સરકાવવા, ફેરવવા, પલટવાથી લંબાઈ કે ખૂણો બદલાતો નથી."],
  wk3: ["Figures of different sizes can never land.", "अलग माप की आकृतियाँ कभी नहीं बैठतीं।", "અલગ માપની આકૃતિઓ કદી નથી બેસતી."],
  wk4: ["It counts as landed when every edge is within 0.2 cm.", "हर किनारा 0.2 सेमी के भीतर हो तो बैठा माना जाता है।", "દરેક ધાર 0.2 સેમીની અંદર હોય તો બેઠું ગણાય."]
});

/* ---- geometry in cm (y down, degrees clockwise) ---- */
var TOLL = 0.2, SNAPE = 0.06, SNAPD = 1.3, MARG = 0.3;
function mirX(P) { return P.map(function (p) { return [-p[0], p[1]]; }); }
function bboxOf(P) { var b = { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 }; P.forEach(function (p) { b.x0 = Math.min(b.x0, p[0]); b.x1 = Math.max(b.x1, p[0]); b.y0 = Math.min(b.y0, p[1]); b.y1 = Math.max(b.y1, p[1]); }); return b; }
function cenP(P) { var b = bboxOf(P), cx = (b.x0 + b.x1) / 2, cy = (b.y0 + b.y1) / 2; return P.map(function (p) { return [p[0] - cx, p[1] - cy]; }); }
function areaP(P) { var s = 0, i, j; for (i = 0; i < P.length; i++) { j = (i + 1) % P.length; s += P[i][0] * P[j][1] - P[j][0] * P[i][1]; } return s / 2; }
function shiftP(P, dx, dy) { return P.map(function (p) { return [p[0] + dx, p[1] + dy]; }); }
function nrm180(a) { a = nrm360(a); return a > 180 ? a - 360 : a; }
function edgesOf(P, closed) { var n = P.length, m = closed ? n : n - 1, e = [], i; for (i = 0; i < m; i++) e.push([P[i], P[(i + 1) % n]]); return e; }
function segD(p, a, b) { var ab = subP(b, a), l2 = dotP(ab, ab), t = l2 ? clampN(dotP(subP(p, a), ab) / l2, 0, 1) : 0; return dist(p, addP(a, mulP(ab, t))); }
function dPoly(p, P, closed) { var d = 1e9; edgesOf(P, closed).forEach(function (e) { d = Math.min(d, segD(p, e[0], e[1])); }); return d; }
function sampleB(P, closed, step) { var out = []; edgesOf(P, closed).forEach(function (e) { var n = Math.max(1, Math.ceil(dist(e[0], e[1]) / step)), i; for (i = 0; i <= n; i++) out.push(lerpP(e[0], e[1], i / n)); }); return out; }
function cross2(o, a, b) { return (a[0] - o[0]) * (b[1] - o[1]) - (a[1] - o[1]) * (b[0] - o[0]); }
function segX(a, b, c, d) { var d1 = cross2(a, b, c), d2 = cross2(a, b, d), d3 = cross2(c, d, a), d4 = cross2(c, d, b); return d1 * d2 < 0 && d3 * d4 < 0; }
function inPoly(p, P) { var c = false, i, j; for (i = 0, j = P.length - 1; i < P.length; j = i++) if ((P[i][1] > p[1]) !== (P[j][1] > p[1]) && p[0] < (P[j][0] - P[i][0]) * (p[1] - P[i][1]) / (P[j][1] - P[i][1]) + P[i][0]) c = !c; return c; }
function evalPair(P, Q, closed) {   /* how far the two outlines are from each other (Hausdorff), which sample points of each stick out, and whether they touch */
  var sa = sampleB(P, closed, 0.12), sb = sampleB(Q, closed, 0.12), da = sa.map(function (p) { return dPoly(p, Q, closed); }), db = sb.map(function (p) { return dPoly(p, P, closed); });
  var h = Math.max(Math.max.apply(null, da), Math.max.apply(null, db)), mn = Math.min(Math.min.apply(null, da), Math.min.apply(null, db)), x = false;
  edgesOf(P, closed).forEach(function (e) { edgesOf(Q, closed).forEach(function (f) { if (segX(e[0], e[1], f[0], f[1])) x = true; }); });
  if (closed && (inPoly(P[0], Q) || inPoly(Q[0], P))) x = true;
  return { h: h, sa: sa, sb: sb, da: da, db: db, touch: x || mn <= 0.3 };
}
function rigidFit(P, Q) {   /* the turn + slide that carries P[i] onto Q[i] as closely as possible; err = the worst vertex miss, disp = how far the vertices move */
  var n = P.length, cp = [0, 0], cq = [0, 0], a = 0, b = 0, i;
  for (i = 0; i < n; i++) { cp = addP(cp, P[i]); cq = addP(cq, Q[i]); } cp = mulP(cp, 1 / n); cq = mulP(cq, 1 / n);
  for (i = 0; i < n; i++) { var p = subP(P[i], cp), q = subP(Q[i], cq); a += dotP(p, q); b += p[0] * q[1] - p[1] * q[0]; }
  var th = Math.atan2(b, a) / D2R, err = 0, disp = 0;
  for (i = 0; i < n; i++) { var m = addP(rotP(subP(P[i], cp), th), cq); err = Math.max(err, dist(m, Q[i])); disp = Math.max(disp, dist(m, P[i])); }
  return { th: th, cp: cp, cq: cq, err: err, disp: disp };
}
function bestFit(P, Q, closed) {   /* try every way of pairing the corners (a cyclic shift; reversed when P is a mirror image) and keep the closest fit */
  var n = P.length, fwd = closed ? areaP(P) * areaP(Q) >= 0 : true, best = null, maps = [], s;
  function add(fn) { maps.push(fn); }
  if (closed) for (s = 0; s < n; s++) (function (s0) { add(function (i) { return fwd ? (i + s0) % n : ((s0 - i) % n + n) % n; }); })(s);
  else { add(function (i) { return i; }); add(function (i) { return n - 1 - i; }); }
  maps.forEach(function (mp) {
    var f = rigidFit(P, P.map(function (_, i) { return Q[mp(i)]; }));
    if (!best || f.err < best.err - 1e-6 || (Math.abs(f.err - best.err) <= 1e-6 && f.disp < best.disp)) best = f;
  });
  return best;
}
function pose2poly(F, p) { return F.map(function (v) { var q = rotP(p.f ? [-v[0], v[1]] : v, p.a); return [p.x + (p.m == null ? 1 : p.m) * q[0], p.y + q[1]]; }); }
function angAt(A, B, C) { return Math.abs(angDiff(angOf(B, A), angOf(B, C))); }

/* ---- the figures ---- */
var ARROW = [[-3, -0.7], [0.8, -0.7], [0.8, -1.6], [3, 0], [0.8, 1.6], [0.8, 0.7], [-3, 0.7]];
var BRACKET = [[-2, -2.5], [-0.8, -2.5], [-0.8, 1.3], [2, 1.3], [2, 2.5], [-2, 2.5]];
var HALF = (function () { var p = [[-2.4, 1.2], [-1.2, 1.2], [-1.2, 0], [2.4, 0]], t; for (t = 15; t <= 165; t += 15) p.push([2.4 * Math.cos(t * D2R), -2.4 * Math.sin(t * D2R)]); p.push([-2.4, 0]); return p; })();
var FLAG = [[-0.4, -3], [2.6, -1.9], [0.4, -1], [0.4, 3], [-0.4, 3]];
var TRI = [[-2.5, 2], [2.5, 2], [-1, -2.5]];   /* a scalene triangle: sides 5, 4.7 and 5.7 cm, so its mirror image really needs a flip */
function circ(r) { var p = [], i; for (i = 0; i < 48; i++) p.push(polar([0, 0], r, i * 7.5)); return p; }
function rect(w, h) { return [[-w / 2, -h / 2], [w / 2, -h / 2], [w / 2, h / 2], [-w / 2, h / 2]]; }
function dimTxt(P) { return fmt(dist(P[0], P[1]), 1) + " × " + fmt(dist(P[1], P[2]), 1) + " " + tr("cm"); }
function radTxt(P) { return tr("radiusW") + " " + cmS(Math.hypot(P[0][0], P[0][1])); }
function sq(s) { return [[-s / 2, -s / 2], [s / 2, -s / 2], [s / 2, s / 2], [-s / 2, s / 2]]; }
function tickPts(arm1, arm2, ang) { var B = [0, 0]; return [polar(B, arm1, -40 - ang), B, polar(B, arm2, -40)]; }
function mkCard(o) {   /* o.tgt: the target (turned o.tOri), o.fig: the figure on the tracing sheet, o.a0: the sheet's starting tilt */
  var cd = { closed: o.closed !== false, a0: o.a0, spec: o.spec || null, round: !!o.round }, b, hw, hh;
  cd.Q = cenP(o.tgt.map(function (p) { return rotP(p, o.tOri || 0); })); cd.F = cenP(o.fig);
  b = bboxOf(cd.F); hw = (b.x1 - b.x0) / 2 + MARG; hh = (b.y1 - b.y0) / 2 + MARG; cd.hw = hw; cd.hh = hh;
  cd.Rs = o.round ? hw * 1.15 : Math.hypot(hw, hh); cd.Rq = 0; cd.Q.forEach(function (p) { cd.Rq = Math.max(cd.Rq, Math.hypot(p[0], p[1])); });
  cd.Ds = Math.hypot(hw, hh);   /* the sheet's own half-diagonal: how far its corners reach when it is turned (a round card's Rs is smaller) */
  cd.Rf = 0; cd.F.forEach(function (p) { cd.Rf = Math.max(cd.Rf, Math.hypot(p[0], p[1])); });   /* how far the FIGURE reaches from its middle (the sheet's corners reach a little further) */
  cd.G = Math.max(cd.Rs, cd.Rq + MARG) + 0.5;
  return cd;
}
function placed(cd, p) { return pose2poly(cd.F, p); }
function targetPoly(cd) { return shiftP(cd.Q, -cd.G, 0); }
function analyse(cd) {   /* does the pair land at all, and which moves does it need? Decided by fitting the corners, never by eye. */
  var Pq = targetPoly(cd), b0 = bestFit(placed(cd, { x: -cd.G, y: 0, a: cd.a0, f: false }), Pq, cd.closed), b1 = bestFit(placed(cd, { x: -cd.G, y: 0, a: -cd.a0, f: true }), Pq, cd.closed);
  cd.twins = b0.err <= SNAPE || b1.err <= SNAPE; cd.needFlip = cd.twins && b0.err > SNAPE;
  var b = cd.needFlip ? b1 : b0; cd.needTurn = cd.twins && !cd.round && Math.abs(nrm180(b.th)) > 1;   /* a circle looks the same turned, flipped or not */
  cd.moves = !cd.twins ? "none" : cd.needFlip ? (cd.needTurn ? "both" : "flip") : (cd.needTurn ? "turn" : "slide");
  cd.fitErr = Math.min(b0.err, b1.err);
}
function solvedPose(cd) {   /* the pose at which the sheet lands (null if it never can) */
  var Pq = targetPoly(cd), res = null;
  [false, true].forEach(function (f) {
    var p = { x: -cd.G, y: 0, a: f ? -cd.a0 : cd.a0, f: f }, bf = bestFit(placed(cd, p), Pq, cd.closed);
    if (bf.err <= SNAPE && !res) { var th = cd.round ? 0 : bf.th, c2 = addP(rotP(subP([p.x, p.y], bf.cp), th), bf.cq); res = { x: c2[0], y: c2[1], ang: Math.round(nrm180(p.a + th) * 1000) / 1000, f: f }; }
  });
  return res;
}
function overlapPose(cd) {   /* for a pair that never lands: the best fit it can reach (the sheet lying over the target) */
  var Pq = targetPoly(cd), p = { x: -cd.G, y: 0, a: cd.a0, f: false }, bf = bestFit(placed(cd, p), Pq, cd.closed), th = cd.round ? 0 : bf.th, c2 = addP(rotP(subP([p.x, p.y], bf.cp), th), bf.cq);
  return { x: c2[0], y: c2[1], ang: Math.round(nrm180(p.a + th) * 1000) / 1000, f: false };
}
var CARDS = {
  arrow: mkCard({ tgt: ARROW, tOri: 10, fig: ARROW, a0: 10 }),
  circle: mkCard({ tgt: circ(3), fig: circ(3), a0: 25, round: true, spec: function () { return [radTxt(circ(3)), radTxt(circ(3))]; } }),
  circle2: mkCard({ tgt: circ(3), fig: circ(4), a0: 0, round: true, spec: function () { return [radTxt(circ(3)), radTxt(circ(4))]; } }),
  rect: mkCard({ tgt: rect(6, 3), tOri: 10, fig: rect(3, 6), a0: 0, spec: function () { return [dimTxt(rect(6, 3)), dimTxt(rect(3, 6))]; } }),
  rect2: mkCard({ tgt: rect(6, 3), tOri: 10, fig: rect(6, 4), a0: 30, spec: function () { return [dimTxt(rect(6, 3)), dimTxt(rect(6, 4))]; } }),
  bracket: mkCard({ tgt: BRACKET, tOri: -20, fig: BRACKET, a0: 80 }),
  half: mkCard({ tgt: HALF, tOri: 0, fig: mirX(HALF), a0: 0 }),
  flag: mkCard({ tgt: FLAG, tOri: -10, fig: mirX(FLAG), a0: 160 }),
  tick: mkCard({ tgt: tickPts(4, 8, 80), fig: tickPts(4, 8, 55), a0: 20, closed: false, spec: function () { var T = tickPts(4, 8, 80), F = tickPts(4, 8, 55); function f(P) { return fmt(dist(P[0], P[1]), 1) + " · " + fmt(dist(P[1], P[2]), 1) + " " + tr("cm") + " · " + fmt(angAt(P[0], P[1], P[2]), 0) + "°"; } return [f(T), f(F)]; } }),
  squares: mkCard({ tgt: sq(5), tOri: 0, fig: sq(6), a0: 20, spec: function () { var a = sq(5), b = sq(6); return [cmS(dist(a[0], a[1])), cmS(dist(b[0], b[1]))]; } }),
  c0: mkCard({ tgt: TRI, tOri: 5, fig: TRI, a0: 75 }),
  c1: mkCard({ tgt: TRI, tOri: 5, fig: TRI.map(function (p) { return [p[0] * 1.25, p[1]]; }), a0: 35 }),
  c2: mkCard({ tgt: TRI, tOri: 5, fig: mirX(TRI), a0: 0 })
};
(function () { var k, mx = 0, g = 0, mf = 0, md = 0; ["c0", "c1", "c2"].forEach(function (c) { mx = Math.max(mx, CARDS[c].Rs); g = Math.max(g, CARDS[c].G); mf = Math.max(mf, CARDS[c].Rf, CARDS[c].Rq); md = Math.max(md, CARDS[c].Ds); }); ["c0", "c1", "c2"].forEach(function (c) { CARDS[c].Rs = mx; CARDS[c].G = g; CARDS[c].Rf = mf; CARDS[c].Ds = md; CARDS[c].cands = true; }); for (k in CARDS) analyse(CARDS[k]); })();
var CAND_TWIN = [0, 1, 2].filter(function (i) { return CARDS["c" + i].twins; });
var MV = { slide: "oSlide", turn: "oTurn", flip: "oFlip", both: "oBoth" };
function partDiff(cd) {   /* which part of the two signboard symbols differs: the long arm, the short arm or the angle (largest gap) */
  var T = targetPoly(cd), P = placed(cd, { x: 0, y: 0, a: 0, f: false }), a = [dist(T[0], T[1]), dist(T[1], T[2])].sort(function (x, y) { return x - y; }), b = [dist(P[0], P[1]), dist(P[1], P[2])].sort(function (x, y) { return x - y; });
  var dS = Math.abs(a[0] - b[0]), dL = Math.abs(a[1] - b[1]), dA = Math.abs(angAt(T[0], T[1], T[2]) - angAt(P[0], P[1], P[2])) / 20;
  return dA >= dS && dA >= dL ? "oAngle" : dL >= dS ? "oArmL" : "oArmS";
}
function perim(P) { return edgesOf(P, true).reduce(function (s, e) { return s + dist(e[0], e[1]); }, 0); }
var PICKS = {
  pickMove1: { card: "arrow", q: "qMove", opts: ["oTurn", "oSlide", "oFlip"], ans: function () { return MV[CARDS.arrow.moves]; } },
  pickMoveC: { card: "circle", q: "qMove", opts: ["oSlide", "oFlip", "oTurn"], ans: function () { return MV[CARDS.circle.moves]; } },
  pickPred2: { card: "bracket", q: "qSlide", opts: ["yes", "no"], ans: function () { return CARDS.bracket.moves === "slide" ? "yes" : "no"; } },
  pickMoves3: { card: "flag", q: "qMove", opts: ["oSlide", "oFlip", "oBoth"], ans: function () { return MV[CARDS.flag.moves]; } },
  pickPred4: { card: "tick", q: "qLand", opts: ["oExact", "oStick"], ans: function () { return CARDS.tick.twins ? "oExact" : "oStick"; } },
  pickPart4: { card: "tick", q: "qPart", opts: ["oAngle", "oArmL", "oArmS"], ans: function () { return partDiff(CARDS.tick); } },
  pickWhy5: { card: "squares", q: "qWhy", opts: ["oFace", "oCorner", "oBig"], ans: function () { return Math.abs(perim(CARDS.squares.F) - perim(CARDS.squares.Q)) > 0.05 ? "oBig" : "oFace"; } }
};
var RR = [   /* 7 rounds: the shell's step dots touch the message pill from 8 rounds up */
  { steps: ["m:arrow", "pickMove1"] },
  { steps: ["m:circle", "pickMoveC", "m:circle2"] },
  { steps: ["pickPred2", "m:bracket", "m:rect"] },
  { steps: ["m:half", "m:flag", "pickMoves3"] },
  { steps: ["pickPred4", "m:tick", "pickPart4"] },
  { steps: ["m:rect2", "m:squares", "pickWhy5"] },
  { steps: ["m:cands"] }
];

/* ---- the sheet's state (w) ---- */
var LY = null, DR = null, AMB = "#E08A00", TEAL = "#0E8F86";
function isMatch(id) { return id.indexOf("m:") === 0; }
function cardKey(id, w) { return id === "m:cands" ? "c" + (w.cand | 0) : isMatch(id) ? id.slice(2) : PICKS[id].card; }
function curCard(id, w) { return CARDS[cardKey(id, w)]; }
function initSheet(w, key) {
  var cd = CARDS[key]; w.card = key; w.x = cd.G; w.y = 0; w.ang = cd.a0; w.f = false; w.moved = false; w.claim = null; w.landT = 0; w.sn = null; w.fl = 0; w.drag = false;
}
function freshW(r) { var w = { cand: 0, marks: [null, null, null] }; initSheet(w, cardKey(r.steps[0], w)); return w; }
function curPose(w) {   /* the pose being DRAWN: the stored pose, eased in after a snap, squashed through edge-on during a flip */
  var p = { x: w.x, y: w.y, a: w.ang, f: w.f, m: 1 }, t;
  if (w.sn && (t = (now() - w.sn.t0) / 200) < 1) { var e = ease(t); p.x = w.sn.x0 + (w.x - w.sn.x0) * e; p.y = w.sn.y0 + (w.y - w.sn.y0) * e; p.a = w.sn.a0 + angDiff(w.ang, w.sn.a0) * e; }
  if (w.fl && (t = (now() - w.fl) / 420) < 1) { p.a = -w.ang; p.f = !w.f; p.m = Math.cos(Math.PI * t); }
  return p;
}
function restPose(w) { return { x: w.x, y: w.y, a: w.ang, f: w.f, m: 1 }; }
function liveLanded(w, cd) { return evalPair(placed(cd, restPose(w)), targetPoly(cd), cd.closed).h <= TOLL; }
function tcRv(cd) { return Math.max(cd.Rf, cd.Rq) + 0.25; }   /* the half-height the figures need when turned: the sheet's dashed corners may overhang the paper a little */
function tcKnobR(cd, k, ko) {   /* the turn dot sits just outside the sheet's edge, in the direction ko (degrees from the sheet's top): the distance to that edge + 34 units */
  var t = (ko - 90) * D2R, c = Math.abs(Math.cos(t)), s = Math.abs(Math.sin(t));
  return Math.min(c > 1e-6 ? cd.hw / c : 1e9, s > 1e-6 ? cd.hh / s : 1e9) * k + 34;
}
var TC_RAIL = 200, TC_KMAX = 64, TC_EDGE = 20;   /* TC_EDGE: the dashed sheet never comes closer than this to the board edge */   /* the button rail is ~200 units wide (the longest label, "Next sheet", needs it) and only on a step that has buttons */
function stageLay(bw, bh, pick, cd) {   /* a step with no buttons gives the paper the whole board; a step with buttons gives it all but the slim rail. The scale is this step's own figure. */
  var sx = 40, sy = 40, sh = bh - 80, sw = pick ? bw - 80 : bw - 80 - TC_RAIL - 20, top = cd.cands && !pick ? 54 : 40, bot = 12, fh = sh - top - bot;   /* the last round keeps a row for the three sheet marks */
  var cy = sy + top + fh / 2, k = Math.min(sw / (2 * cd.G + 2 * cd.Rs + 2), fh / (2 * tcRv(cd)), (Math.min(cy - TC_EDGE, bh - TC_EDGE - cy)) / cd.Ds, TC_KMAX);   /* the figure fits the paper, and the dashed sheet fits the board at every turn */
  return { sx: sx, sy: sy, sw: sw, sh: sh, fh: fh, k: k, cx: sx + sw / 2, cy: cy, bw: bw, bh: bh, pick: pick };
}
function clampPose(w, cd, L) {   /* keep the whole dashed sheet on the board at its CURRENT turn: inside the paper sideways, inside the cloth up and down */
  var t = w.ang * D2R, c = Math.abs(Math.cos(t)), s = Math.abs(Math.sin(t)), ex = cd.hw * c + cd.hh * s, ey = cd.hw * s + cd.hh * c;
  var lx = Math.max(0, L.sw / (2 * L.k) - ex - 0.1), ly = Math.max(0, Math.min(L.cy - TC_EDGE, L.bh - TC_EDGE - L.cy) / L.k - ey);
  w.x = clampN(w.x, -lx, lx); w.y = clampN(w.y, -ly, ly);
}
function applyFit(w, f, cd) {
  w.sn = { t0: now(), x0: w.x, y0: w.y, a0: w.ang };
  var th = cd.round ? 0 : f.th, c2 = addP(rotP(subP([w.x, w.y], f.cp), th), f.cq); w.x = c2[0]; w.y = c2[1]; w.ang = Math.round(nrm180(w.ang + th) * 1000) / 1000; tween(260);
}
function settle(w, cd) {   /* the sheet was released (or flipped): magnet to an exact fit if one is near. It says nothing about landing: that is shown after Check. */
  var Pq = targetPoly(cd), bf = bestFit(placed(cd, restPose(w)), Pq, cd.closed);
  if (bf.err <= SNAPE && bf.disp <= SNAPD && bf.disp > 1e-4) applyFit(w, bf, cd);
  R.lastAct = now();
}
function flipIcon(gg, cx, cy, col) {
  el("path", { d: "M" + (cx - 4) + " " + (cy - 16) + " L" + (cx - 19) + " " + (cy + 14) + " H" + (cx - 4) + " Z M" + (cx + 4) + " " + (cy - 16) + " L" + (cx + 19) + " " + (cy + 14) + " H" + (cx + 4) + " Z", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linejoin": "round" }, gg);
  el("path", { d: "M" + cx + " " + (cy - 22) + " v44", stroke: col, "stroke-width": 3, "stroke-dasharray": "4 6" }, gg);
}
function dropMove(w) { w.claim = null; w.moved = true; }
function tcFresh() { var w = S.w; if (w.stale) { w.stale = false; say(stageSay()); } }   /* the praise (or the revealed answer) of the step before gives way to this step's instruction as soon as the child acts */
function doFlip() {
  var w = S.w, id = stepId(), cd = curCard(id, w); if (w.fl && now() - w.fl < 460) return;
  w.f = !w.f; w.ang = nrm180(-w.ang); w.fl = now(); dropMove(w); w.stale = false; sfx.fold(); tween(520); say(tr("mFlip"), "info");
  later(470, function () { if (S.w === w) { settle(w, cd); invalidate(); } });
}
function claim(kind) {   /* a claim is only a claim: the tool does not say whether it is right (Check does). The sheet must have been moved first. */
  var w = S.w, id = stepId();
  if (!w.moved) { softMiss(tr("mTest")); return; }
  w.stale = false;
  if (id === "m:cands") { w.marks[w.cand] = kind === "twins" ? 1 : 0; sfx.tick(); say(tr(kind === "twins" ? "mTwinMark" : "mNotMark", { n: w.cand + 1 }), "info"); return; }
  w.claim = kind === "twins" ? "twins" : "not"; sfx.tick(); say(tr("sayCheck"), "info");
}
function nextSheet() { var w = S.w; w.stale = false; w.cand = (w.cand + 1) % 3; var m = w.marks; initSheet(w, "c" + w.cand); w.marks = m; sfx.tick(); say(tr("sayCand"), "info"); }

function runsOf(g, pts, d, toB, col, wd) {   /* draw the stretches of an outline that miss the other one */
  var cur = [];
  function flush() { if (cur.length > 1) el("path", { d: pathOf(cur, true), fill: "none", stroke: col, "stroke-width": wd, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); else if (cur.length === 1) el("circle", { cx: cur[0][0], cy: cur[0][1], r: wd / 2, fill: col }, g); cur = []; }
  pts.forEach(function (p, i) { if (d[i] > TOLL) cur.push(toB(p)); else flush(); }); flush();
}
function figPath(g, P, toB, closed, fill, stroke, sw) {
  var pts = P.map(toB); return el("path", { d: pathOf(pts, !closed), fill: closed ? fill : "none", stroke: stroke, "stroke-width": closed ? sw : sw * 1.7, "stroke-linejoin": "round", "stroke-linecap": "round" }, g);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return freshW(r); },
  onStep: function (r, id, w) { if (isMatch(id)) { var m = w.marks, c = w.cand; initSheet(w, cardKey(id, w)); w.marks = m; w.cand = c; } w.stale = true; },
  task: function (r, id, w) {
    if (id === "m:cands") return tr("tCands");
    if (isMatch(id)) return tr("t" + id.charAt(2).toUpperCase() + id.slice(3));
    return tr(PICKS[id].q);
  },
  say: function (r, id) { return id === "m:cands" ? tr("sayCand") : isMatch(id) ? tr("sayMatch") : tr("sayPick"); },
  ready: function (r, id, w) { if (id === "m:cands") return w.marks.every(function (m) { return m != null; }); return isMatch(id) ? !!w.claim : true; },
  judge: function (r, id, w) {
    if (id === "m:cands") { for (var i = 0; i < 3; i++) if (w.marks[i] !== (CARDS["c" + i].twins ? 1 : 0)) return { kind: "mark" }; return null; }
    var cd = curCard(id, w);
    if (w.claim === "twins") { if (!liveLanded(w, cd)) return { kind: "off" }; w.landT = now(); return null; }   /* the landing sparkle starts here, when Check says yes, never while the step is open */
    return cd.twins ? { kind: "can", cd: cd } : null;
  },
  reveal: function (r, id, w) {
    if (id === "m:cands") { w.marks = [0, 1, 2].map(function (i) { return CARDS["c" + i].twins ? 1 : 0; }); return; }
    var cd = curCard(id, w), sp = cd.twins ? solvedPose(cd) : overlapPose(cd);
    w.x = sp.x; w.y = sp.y; w.ang = sp.ang; w.f = sp.f; w.moved = true; w.drag = false; w.fl = 0; w.sn = null; w.landT = 0; w.claim = cd.twins ? "twins" : "not";
  },
  onChoose: function () { tcFresh(); },
  pick: function (r, id) { var p = PICKS[id]; return { opts: p.opts.map(function (k) { return tr(k); }), ans: tr(p.ans()) }; },
  truth: function (r) { var id = r.steps[r.steps.length - 1]; if (isPick(id)) return tr(PICKS[id].ans()); return id === "m:cands" ? CAND_TWIN.map(function (i) { return i + 1; }).join(", ") : (CARDS[id.slice(2)].twins ? tr("twins") : tr("notTwins")); },
  msg: function (r, id, kind, j) {
    if (isPick(id)) return tr(kind === "right" ? "rPick" : kind === "ans" ? "ansPick" : "missPick");
    if (id === "m:cands") return kind === "right" ? tr("rCand") : kind === "ans" ? tr("ansCand", { a: CAND_TWIN[0] + 1, b: CAND_TWIN[1] + 1 }) : tr("missMark");
    var cd = curCard(id, S.w);
    if (kind === "right") return tr(cd.twins ? "rLand" : "rNot");
    if (kind === "ans") return tr(cd.twins ? "ansLand" : "ansNot");
    if (j && j.kind === "can") return tr(cd.needFlip ? "mCanFlip" : cd.needTurn ? "mCanTurn" : "mCanSlide");
    return tr("mShow");
  },
  hints: function (r, id) {
    if (id === "m:cands") return [tr("hC1"), tr("hC2"), tr("hC3")];
    if (isMatch(id)) return [tr("hM1"), tr("hM2"), tr("hM3")];
    return [tr("hP1"), tr("hP2"), tr("hP3")];
  },
  working: function () { return [tr("wk1"), tr("wk2"), tr("wk3"), tr("wk4")]; },
  snap: function (r, w, id) {
    var o = { sheetX: Math.round(w.x * 100) / 100, sheetY: Math.round(w.y * 100) / 100, sheetAngle: Math.round(w.ang), flipped: !!w.f, claim: w.claim, moved: !!w.moved };
    if (isMatch(id)) { var cd = curCard(id, w); o.landed = S.closed ? liveLanded(w, cd) : null; if (id === "m:cands") { o.sheet = w.cand + 1; o.marks = w.marks.slice(); } }   /* "landed" is not in the state until Check has closed the round */
    return o;
  },
  solve: function (r, id, w) {
    if (id === "m:cands") { this.reveal(r, id, w); w.cand = 2; var m = w.marks; initSheet(w, "c2"); w.marks = m; var sp = solvedPose(CARDS.c2); w.x = sp.x; w.y = sp.y; w.ang = sp.ang; w.f = sp.f; w.moved = true; return; }
    if (!isMatch(id)) return;
    this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "m:cands") { w.marks = [0, 1, 2].map(function (i) { return CARDS["c" + i].twins ? 0 : 1; }); return; }
    if (!isMatch(id)) return;
    var cd = curCard(id, w); w.moved = true; w.claim = cd.twins ? "not" : "twins";
  },
  introArt: function (g, x, y, w, h) { var a = shiftP(ARROW, 0, 0).map(function (p) { return [x + w * 0.3 + p[0] * 34, y + h / 2 + p[1] * 34]; }), b = a.map(function (p) { return [p[0] + w * 0.4, p[1]]; }); el("path", { d: pathOf(a), fill: "none", stroke: AMB, "stroke-width": 8, "stroke-linejoin": "round" }, g); el("path", { d: pathOf(b), fill: "none", stroke: TEAL, "stroke-width": 8, "stroke-linejoin": "round" }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (!isMatch(id) || !LY || S.closed) return;
    var cd = curCard(id, w), L = LY, C = [L.cx + w.x * L.k, L.cy + w.y * L.k];
    if (kind === "down") {
      DR = name === "sheet" ? { t: "s", dx: x - C[0], dy: y - C[1] } : name === "knob" ? { t: "k", raw: w.ang, last: angOf(C, [x, y]) } : null;
      if (DR) { tcFresh(); w.drag = true; w.sn = null; }
    } else if (kind === "move" && DR) {
      if (DR.t === "s") { w.x = (x - DR.dx - L.cx) / L.k; w.y = (y - DR.dy - L.cy) / L.k; clampPose(w, cd, L); }
      else { var a = angOf(C, [x, y]); DR.raw += angDiff(a, DR.last); DR.last = a; w.ang = nrm180(Math.round(DR.raw / 5) * 5); }
      if (moved) { if (w.claim) say(stageSay(), "info"); dropMove(w); }   /* moving the sheet again takes the claim back: Check waits for a new one */
    } else if ((kind === "up" || kind === "cancel") && DR) { DR = null; w.drag = false; settle(w, cd); }
  },
  draw: function (g, bw, bh) {
    var id = stepId(), w = S.w, pick = isPick(id), cd = curCard(id, w), cand = id === "m:cands", L = stageLay(bw, bh, pick, cd), k = L.k, i, off = S.closed;
    LY = L; if (!pick) clampPose(w, cd, L);
    function toB(p) { return [L.cx + p[0] * k, L.cy + p[1] * k]; }
    var Pq = targetPoly(cd), pose = pick ? { x: cd.G, y: 0, a: cd.a0, f: false, m: 1 } : curPose(w), Ps = placed(cd, pose),   /* a question step shows the pair as it began, spread over the whole paper */
         ev = evalPair(Ps, Pq, cd.closed), landed = off && ev.h <= TOLL, still = !w.drag && !(w.fl && now() - w.fl < 460) && !(w.sn && now() - w.sn.t0 < 220);   /* "landed" (green, gap marks, sparkle) only once Check has closed the round */
    var deco = grp(g, { "pointer-events": "none" });
    paperSheet(deco, L.sx, L.sy, L.sw, L.sh);
    el("line", { x1: L.cx, x2: L.cx, y1: L.sy + 44, y2: L.sy + L.sh - 14, stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "3 12", "stroke-linecap": "round" }, deco);
    txt(deco, tr("target"), L.sx + 20, L.sy + 34, { size: "micro", fill: AMB, maxw: L.sw / 2 - 40 });
    txt(deco, cand ? tr("sheet", { n: w.cand + 1 }) : tr("tracing"), L.cx + 20, L.sy + 34, { size: "micro", fill: TEAL, maxw: L.sw / 2 - 40 });
    if (cd.spec) { var sp = cd.spec(); txt(deco, sp[0], L.sx + 20, L.sy + L.sh - 14, { size: "micro", weight: REG, fill: C.inkSoft, maxw: L.sw / 2 - 40 }); txt(deco, sp[1], L.cx + 20, L.sy + L.sh - 14, { size: "micro", weight: REG, fill: C.inkSoft, maxw: L.sw / 2 - 40 }); }
    /* the target: fixed, amber outline */
    figPath(deco, Pq, toB, cd.closed, landed ? "rgba(46,133,64,0.22)" : "rgba(224,138,0,0.20)", landed ? C.good : AMB, 7);
    /* the tracing sheet: translucent grey paper carrying a teal outline */
    var rc = [[-cd.hw, -cd.hh], [cd.hw, -cd.hh], [cd.hw, cd.hh], [-cd.hw, cd.hh]], Rp = pose2poly(rc, pose), sheetD = pathOf(Rp.map(toB));
    el("path", { d: sheetD, fill: "rgba(120,132,152,0.22)", stroke: "#8E9AAE", "stroke-width": 4, "stroke-dasharray": "14 8", "stroke-linejoin": "round" }, deco);
    figPath(deco, Ps, toB, cd.closed, landed ? "rgba(46,133,64,0.30)" : "rgba(14,143,134,0.24)", landed ? C.goodDark : TEAL, 7);
    if (!pick && still && off && !landed && ev.touch) { runsOf(deco, ev.sa, ev.da, toB, C.coral, 9); runsOf(deco, ev.sb, ev.db, toB, C.coral, 9); }   /* where it sticks out: after Check only */
    var ln = anim(w.landT, 900);
    if (ln && !pick) {
      var tc = toB([-cd.G, 0]); el("circle", { cx: tc[0], cy: tc[1], r: cd.Rs * k * 0.35, fill: "none", stroke: C.good, "stroke-width": 8, class: "np-ring", style: ln }, deco);
      for (i = 0; i < 10; i++) { var qa = i * Math.PI / 5; el("circle", { cx: tc[0], cy: tc[1], r: 7, fill: [C.star, C.good, C.accentLight, C.coral][i % 4], class: "np-spark", style: ln + ";--dx:" + Math.round(Math.cos(qa) * cd.Rs * k * 0.8) + "px;--dy:" + Math.round(Math.sin(qa) * cd.Rs * k * 0.8) + "px" }, deco); }
    }
    if (pick) return;   /* a step with no buttons has no rail: the paper has the whole board */
    /* the slim rail: only what a gesture cannot do. Flip, the claim (Twins / Not twins) and, in the last round, Next sheet */
    var RX = L.sx + L.sw + 20, rows = cand ? ["flip", "twins", "not", "next"] : ["flip", "twins", "not"], n = rows.length, gap = clampN((L.sh - n * TOUCH) / (n - 1), 8, 14), cur = cand ? (w.marks[w.cand] === 1 ? "twins" : w.marks[w.cand] === 0 ? "not" : null) : w.claim;
    rows.forEach(function (rw, j) {
      var ry = L.sy + j * (TOUCH + gap), o = { kind: "ghost", size: "label", disabled: off };
      if (rw === "flip") mkIconBtn(g, "mv:flip", "flip", RX, ry, TC_RAIL, TOUCH, flipIcon, tr("flip"), doFlip, o);
      else if (rw === "twins") bbtn(g, "cl:twins", "twins", RX, ry, TC_RAIL, TOUCH, tr("twins"), function () { claim("twins"); }, { kind: "ghost", size: "label", selected: cur === "twins", disabled: off });
      else if (rw === "not") bbtn(g, "cl:not", "not twins", RX, ry, TC_RAIL, TOUCH, tr("notTwins"), function () { claim("not"); }, { kind: "ghost", size: "label", selected: cur === "not", disabled: off });
      else bbtn(g, "cand:next", "next sheet", RX, ry, TC_RAIL, TOUCH, tr("nextSheet"), nextSheet, o);
    });
    if (cand) {   /* what is marked so far, along the top of the paper */
      for (i = 0; i < 3; i++) {
        var mx = L.sx + L.sw - 20 - 300 + i * 104, my = L.sy + 8, m = w.marks[i], on = i === w.cand;
        el("rect", { x: mx, y: my, width: 92, height: 48, rx: 24, fill: off && m === 1 ? C.goodPale : off && m === 0 ? "#FDECE8" : "#fff", stroke: on ? C.accent : C.hair, "stroke-width": on ? 4 : 3 }, g);   /* the child's own marks stay plain ink until Check; green and red only after */
        txt(g, String(i + 1), mx + 26, my + 35, { size: "micro", anchor: "middle", fill: C.ink });
        if (m === 1) tickMark(g, mx + 62, my + 25, 18, off ? C.good : C.accentDark); else if (m === 0) el("path", { d: "M" + (mx + 54) + " " + (my + 17) + " l16 16 M" + (mx + 70) + " " + (my + 17) + " l-16 16", stroke: off ? C.coralDark : C.accentDark, "stroke-width": 5, "stroke-linecap": "round" }, g);
      }
    }
    /* the handles go LAST so nothing drawn after them can swallow a press: the sheet itself (slide) and the dot on its edge (turn) */
    if (off) return;
    var C0 = toB([pose.x, pose.y]), kd = w.drag && DR && DR.t === "k", kp, oi, offs = [0, 40, -40, 80, -80, 120, -120, 160, 180];
    el("path", { d: sheetD, fill: "transparent", "data-drag": "sheet", style: "cursor:grab" }, g);
    if (!kd) { w.ko = 0; for (oi = 0; oi < offs.length; oi++) { kp = polar(C0, tcKnobR(cd, k, offs[oi]), w.ang - 90 + offs[oi]); if (kp[0] > L.sx + 50 && kp[0] < L.sx + L.sw - 50 && kp[1] > L.sy + 86 && kp[1] < L.sy + L.sh - 90) { w.ko = offs[oi]; break; } } }
    var kn = polar(C0, tcKnobR(cd, k, w.ko || 0), w.ang - 90 + (w.ko || 0)), kg = grp(g, { "data-drag": "knob", style: "cursor:grab" });
    el("circle", { cx: kn[0], cy: kn[1], r: 52, fill: "transparent" }, kg); el("circle", { cx: kn[0], cy: kn[1], r: 31, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, kg); turnIcon(kg, kn[0], kn[1], "#fff", true, 0.95);
  },
  geo: function () {
    var w = S.w, id = stepId(), L = LY, cd = curCard(id, w), sp = cd.twins ? solvedPose(cd) : overlapPose(cd);
    function b(x, y) { return [L.cx + x * L.k, L.cy + y * L.k]; }
    var C0 = b(w.x, w.y), Rr = tcKnobR(cd, L.k, w.ko || 0), bx = bboxOf(targetPoly(cd).concat(placed(cd, isPick(id) ? { x: cd.G, y: 0, a: cd.a0, f: false } : restPose(w))));
    return { k: L.k, sheet: C0, target: b(-cd.G, 0), home: b(sp.x, sp.y), homeAng: sp.ang, homeF: sp.f, ring: { c: C0, r: Rr, knob: polar(C0, Rr, w.ang - 90 + (w.ko || 0)) }, ang: w.ang, f: w.f, moved: w.moved, claim: w.claim, marks: w.marks, cand: w.cand, twins: cd.twins, moves: cd.moves, stage: [L.sx, L.sy, L.sw, L.sh], pair: [b(bx.x0, bx.y0), b(bx.x1, bx.y1)] };
  },
  pillKeys: { sayMatch: 0, sayCand: 0, sayPick: 0, sayCheck: 0, mFlip: 0, mShow: 0, mTest: 0, mCanSlide: 0, mCanTurn: 0, mCanFlip: 0, mTwinMark: { n: 3 }, mNotMark: { n: 3 }, rLand: 0, rNot: 0, rCand: 0, rPick: 0, missPick: 0, missMark: 0, ansPick: 0, ansLand: 0, ansNot: 0, ansCand: { a: 1, b: 3 }, hM1: 0, hM2: 0, hM3: 0, hC1: 0, hC2: 0, hC3: 0, hP1: 0, hP2: 0, hP3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "twin_checker" });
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
