// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_right_angle_rescue.html ("Right Angle Rescue", M3.S19.T19.C109.2D1; the HTML's own id was class7_ch9_right_angle_rescue).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S19.T19.C109.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Right Angle Rescue board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Right Angle Rescue"></svg>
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
/* Right Angle Rescue · M3.S19.T19.C109.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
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
var TOOL_ID = "M3.S19.T19.C109.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Right Angle Rescue
// KEY: right_angle_rescue
// PICS: hero_rescue

/* NCERT Ganita Prakash Grade 7 ch 9 "Geometric Twins": the RHS condition (right angle, hypotenuse, one side).
   Learning object: the RESCUE. A torn right triangle is rebuilt from one side + the hypotenuse: snap a perpendicular at Q, swing a compass arc from P, drop the corner R.
   The arc cuts the grey line twice (R above, S below): fold the sheet along the base and the two triangles land on each other. Take the right angle away and they do not.
   Geometry: P = (0,0), Q = (b,0) in cm, y points DOWN. Everything shown is computed from those coordinates (lineCircle / footOf / dist). */
Object.assign(STR, {
  title: ["Right Angle Rescue", "समकोण बचाव", "કાટખૂણો બચાવ"],
  blurb: ["Rebuild a torn triangle from one side and the hypotenuse.", "एक भुजा और कर्ण से फटा त्रिभुज फिर बनाओ।", "એક બાજુ અને કર્ણથી ફાટેલો ત્રિકોણ ફરી બનાવો."],
  finishTitle: ["Triangles rescued with a right angle", "समकोण से बचाए गए त्रिभुज", "કાટખૂણાથી બચાવેલા ત્રિકોણ"],
  sBuild: ["Stage 1 · Build", "चरण 1 · बनाओ", "તબક્કો 1 · બનાવો"],
  sProve: ["Stage 2 · Prove it", "चरण 2 · सिद्ध करो", "તબક્કો 2 · સાબિત કરો"],
  sTest: ["Stage 3 · Test the rule", "चरण 3 · नियम परखो", "તબક્કો 3 · નિયમ ચકાસો"],
  sFinal: ["Stage 4 · Final challenge", "चरण 4 · अंतिम चुनौती", "તબક્કો 4 · અંતિમ પડકાર"],
  /* the task card */
  tGuide: ["Drag the purple dot until the grey line is a right angle.", "बैंगनी बिंदु खींचो जब तक धूसर रेखा समकोण न बने।", "જાંબલી બિંદુ ખેંચો, રાખોડી રેખા કાટખૂણો બને ત્યાં સુધી."],
  tArc: ["Set the compass to {h} cm, the hypotenuse. Swing.", "परकार को {h} सेमी (कर्ण) पर रखो। घुमाओ।", "પરકાર {h} સેમી (કર્ણ) પર મૂકો. ફેરવો."],
  tArcTry: ["Try a hypotenuse of {h} cm. Set the compass, Swing.", "कर्ण {h} सेमी आज़माओ। परकार रखो, घुमाओ।", "કર્ણ {h} સેમી અજમાવો. પરકાર મૂકો, ફેરવો."],
  tLandUp: ["Tap the dot above the base.", "आधार के ऊपर वाले बिंदु पर दबाओ।", "પાયાની ઉપરના બિંદુ પર ટેપ કરો."],
  tLandDown: ["Tap the dot below the base. Build the other triangle.", "आधार के नीचे वाले बिंदु पर दबाओ। दूसरा त्रिभुज बनाओ।", "પાયાની નીચેના બિંદુ પર ટેપ કરો. બીજો ત્રિકોણ બનાવો."],
  tLandBoth: ["Tap both dots to build both triangles.", "दोनों बिंदुओं पर दबाओ। दोनों त्रिभुज बनाओ।", "બંને બિંદુ પર ટેપ કરો. બંને ત્રિકોણ બનાવો."],
  tFold2: ["New triangle, or the first one flipped? Press Fold.", "नया त्रिभुज या पहले वाला पलटा हुआ? मोड़ो दबाओ।", "નવો ત્રિકોણ કે પહેલો પલટાયેલો? વાળો દબાવો."],
  tFold3: ["Fold along the base. Do they land on each other?", "आधार पर मोड़ो। क्या वे एक-दूसरे पर बैठते हैं?", "પાયા પર વાળો. શું તે એકબીજા પર બેસે છે?"],
  tTry: ["Get two dots on one side of the base, or press Impossible.", "आधार की एक ही ओर दो बिंदु लाओ, या असंभव दबाओ।", "પાયાની એક જ બાજુ બે બિંદુ લાવો, અથવા અશક્ય દબાવો."],
  tLay: ["Lay the loose triangle exactly on yours. Turn or flip it.", "खुले त्रिभुज को ठीक अपने त्रिभुज पर रखो। घुमाओ या पलटो।", "છૂટા ત્રિકોણને બરાબર તમારા ત્રિકોણ પર મૂકો. ફેરવો કે પલટો."],
  pSame: ["Are the two triangles congruent?", "क्या दोनों त्रिभुज सर्वांगसम हैं?", "શું બંને ત્રિકોણ એકરૂપ છે?"],
  pShort: ["Why does the arc not reach the grey line?", "चाप धूसर रेखा तक क्यों नहीं पहुँचती?", "ચાપ રાખોડી રેખા સુધી કેમ પહોંચતી નથી?"],
  pWhere: ["With a right angle, where do the two dots land?", "समकोण हो तो दोनों बिंदु कहाँ बैठते हैं?", "કાટખૂણો હોય તો બંને બિંદુ ક્યાં બેસે છે?"],
  pRule: ["Which rule makes the two triangles congruent?", "कौन-सा नियम दोनों को सर्वांगसम बनाता है?", "કયો નિયમ બંનેને એકરૂપ બનાવે છે?"],
  pLeg: ["How long is the third side of the loose triangle?", "खुले त्रिभुज की तीसरी भुजा कितनी लंबी है?", "છૂટા ત્રિકોણની ત્રીજી બાજુ કેટલી લાંબી છે?"],
  /* answer buttons (one line, about 20 characters at most) */
  oYesC: ["Yes, congruent", "हाँ, सर्वांगसम", "હા, એકરૂપ"], oNoC: ["No, different", "नहीं, अलग", "ના, અલગ"],
  oHypS: ["Hypotenuse too short", "कर्ण बहुत छोटा है", "કર્ણ બહુ ટૂંકો છે"], oNot90: ["Q is not 90°", "Q समकोण नहीं है", "Q કાટખૂણો નથી"], oBaseS: ["Base too short", "आधार बहुत छोटा है", "પાયો બહુ ટૂંકો છે"],
  oOpp: ["Opposite sides", "विपरीत ओर", "સામસામે બાજુએ"], oSameSide: ["The same side", "एक ही ओर", "એક જ બાજુએ"], oAnywhere: ["Anywhere", "कहीं भी", "ગમે ત્યાં"],
  /* board and buttons */
  swingW: ["Swing", "घुमाओ", "ફેરવો"], foldW: ["Fold", "मोड़ो", "વાળો"], flipW: ["Flip", "पलटो", "પલટો"],
  impW: ["Impossible", "असंभव", "અશક્ય"],
  angQ: ["Angle Q = {a}°", "कोण Q = {a}°", "ખૂણો Q = {a}°"],
  gv90: ["Base {b} cm · Hypotenuse {h} cm", "आधार {b} सेमी · कर्ण {h} सेमी", "પાયો {b} સેમી · કર્ણ {h} સેમી"],
  gvAng: ["Base {b} cm · Angle {a}° · Side {h} cm", "आधार {b} सेमी · कोण {a}° · भुजा {h} सेमी", "પાયો {b} સેમી · ખૂણો {a}° · બાજુ {h} સેમી"],
  /* the message pill (44 characters at most, in every language) */
  sayGuide: ["Drag the purple dot to make a right angle.", "बैंगनी बिंदु खींचकर समकोण बनाओ।", "જાંબલી બિંદુ ખેંચીને કાટખૂણો બનાવો."],
  sayArc: ["Drag the pencil end, then press Swing.", "पेंसिल वाला सिरा खींचो, फिर घुमाओ दबाओ।", "પેન્સિલવાળો છેડો ખેંચો, પછી ફેરવો દબાવો."],
  sayLand1: ["Tap the ringed dot.", "घेरे वाले बिंदु पर दबाओ।", "વર્તુળવાળા બિંદુ પર ટેપ કરો."], sayLand2: ["Tap each ringed dot.", "हर घेरे वाले बिंदु पर दबाओ।", "દરેક વર્તુળવાળા બિંદુ પર ટેપ કરો."],
  sayFold: ["Press Fold and watch.", "मोड़ो दबाओ और देखो।", "વાળો દબાવો અને જુઓ."],
  sayLay: ["Move it, turn it by the dot, or flip it.", "खींचो, बिंदु से घुमाओ, या पलटो।", "ખેંચો, બિંદુથી ફેરવો, કે પલટો."],
  sayTry: ["Drag the pencil end or Q. Then Swing.", "पेंसिल वाला सिरा या Q खींचो। फिर घुमाओ।", "પેન્સિલવાળો છેડો કે Q ખેંચો. પછી ફેરવો."],
  sayPick: ["Look at your drawing. Pick an answer.", "अपनी आकृति देखो। उत्तर चुनो।", "તમારી આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  mWait: ["Wait for the arc to finish.", "चाप पूरी होने दो।", "ચાપ પૂરી થવા દો."],
  mTap: ["Tap one of the ringed dots.", "घेरे वाले किसी बिंदु पर दबाओ।", "વર્તુળવાળા કોઈ બિંદુ પર ટેપ કરો."],
  mUp: ["That dot is below. Tap the one above.", "वह बिंदु नीचे है। ऊपर वाले पर दबाओ।", "તે બિંદુ નીચે છે. ઉપરના પર ટેપ કરો."],
  mDown: ["That dot is above. Tap the one below.", "वह बिंदु ऊपर है। नीचे वाले पर दबाओ।", "તે બિંદુ ઉપર છે. નીચેના પર ટેપ કરો."],
  mDot: ["Triangle PQ{n} built.", "त्रिभुज PQ{n} बन गया।", "ત્રિકોણ PQ{n} બન્યો."],
  mTry: ["Try at least two different arcs first.", "पहले कम से कम दो अलग चाप आज़माओ।", "પહેલાં ઓછામાં ઓછી બે જુદી ચાપ અજમાવો."],
  mReach: ["The arc cuts the line at R and S.", "चाप रेखा को R और S पर काटती है।", "ચાપ રેખાને R અને S પર કાપે છે."],
  mNever: ["It never reaches the line.", "वह रेखा तक कभी नहीं पहुँचती।", "તે રેખા સુધી કદી પહોંચતી નથી."],
  mTouch: ["It only touches the line at Q.", "वह रेखा को सिर्फ़ Q पर छूती है।", "તે રેખાને ફક્ત Q પર અડે છે."],
  mLaid: ["Laid on top. Press Check.", "ऊपर रख दिया। जाँचें दबाओ।", "ઉપર મૂક્યું. તપાસો દબાવો."],
  mFolded: ["Folded. Look at the two triangles.", "मोड़ दिया। दोनों त्रिभुज देखो।", "વાળી દીધું. બંને ત્રિકોણ જુઓ."],
  rGuide: ["Perpendicular ready: a right angle at Q.", "लंब तैयार: Q पर समकोण।", "લંબ તૈયાર: Q પર કાટખૂણો."],
  rArc: ["Good: opening {h} cm. R and S found.", "बढ़िया: खुलाव {h} सेमी। R और S मिले।", "સરસ: ખુલ્લાપણું {h} સેમી. R અને S મળ્યા."],
  rShort: ["Yes! {h} cm never reaches the line.", "हाँ! {h} सेमी रेखा तक नहीं पहुँचता।", "હા! {h} સેમી રેખા સુધી પહોંચતું નથી."],
  rLand1: ["Triangle PQR! The third side is {l} cm.", "त्रिभुज PQR! तीसरी भुजा {l} सेमी है।", "ત્રિકોણ PQR! ત્રીજી બાજુ {l} સેમી છે."],
  rLand2: ["Two triangles now: PQR and PQS.", "अब दो त्रिभुज: PQR और PQS।", "હવે બે ત્રિકોણ: PQR અને PQS."],
  rLand3: ["Both triangles are above the base.", "दोनों त्रिभुज आधार के ऊपर हैं।", "બંને ત્રિકોણ પાયાની ઉપર છે."],
  rFold: ["Folded. Now decide.", "मोड़ दिया। अब तय करो।", "વાળી દીધું. હવે નક્કી કરો."],
  rSame: ["Yes! You proved it with the fold.", "हाँ! तुमने मोड़कर सिद्ध किया।", "હા! તમે વાળીને સાબિત કર્યું."],
  rDiff: ["Right: two different triangles.", "सही: दो अलग त्रिभुज।", "સાચું: બે અલગ ત્રિકોણ."],
  rWhy: ["Yes! {h} cm is less than the {b} cm base.", "हाँ! {h} सेमी आधार {b} सेमी से छोटा है।", "હા! {h} સેમી પાયા {b} સેમી કરતાં નાનું છે."],
  rTry: ["Right: it can never be done.", "सही: यह कभी नहीं हो सकता।", "સાચું: આ કદી થઈ શકતું નથી."],
  rWhere: ["Yes! One dot on each side, always.", "हाँ! हमेशा हर ओर एक बिंदु।", "હા! હંમેશા દરેક બાજુ એક બિંદુ."],
  rLay: ["It fits exactly: congruent!", "ठीक बैठ गया: सर्वांगसम!", "બરાબર બેસી ગયું: એકરૂપ!"],
  rRule: ["RHS: Right angle, Hypotenuse, Side.", "RHS: समकोण, कर्ण, भुजा।", "RHS: કાટખૂણો, કર્ણ, બાજુ."],
  rLeg: ["Yes, {l} cm. Same as your triangle.", "हाँ, {l} सेमी। तुम्हारे त्रिभुज जितनी।", "હા, {l} સેમી. તમારા ત્રિકોણ જેટલી."],
  missGuide: ["Not a right angle yet: {a}°.", "अभी समकोण नहीं: {a}°।", "હજી કાટખૂણો નથી: {a}°."],
  missArc: ["The opening is {a} cm. Need {h} cm.", "खुलाव {a} सेमी है। {h} चाहिए।", "ખુલ્લાપણું {a} સેમી છે. {h} જોઈએ."],
  missLay: ["It does not fit yet. Turn or flip.", "अभी नहीं बैठा। घुमाओ या पलटो।", "હજી નથી બેઠો. ફેરવો કે પલટો."],
  missPick: ["Look at the two triangles again.", "दोनों त्रिभुज फिर देखो।", "બંને ત્રિકોણ ફરી જુઓ."],
  ansGuide: ["The grey line is now at 90°.", "धूसर रेखा अब 90° पर है।", "રાખોડી રેખા હવે 90° પર છે."],
  ansArc: ["The compass is set to {h} cm.", "परकार {h} सेमी पर रखा है।", "પરકાર {h} સેમી પર મૂક્યું છે."],
  ansLand: ["The triangle is built for you.", "त्रिभुज तुम्हारे लिए बना दिया।", "ત્રિકોણ તમારા માટે બનાવી દીધો."],
  ansLay: ["Here it fits: right angles together.", "यहाँ बैठता है: समकोण साथ-साथ।", "અહીં બેસે છે: કાટખૂણા સાથે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting -> strategic -> specific */
  hGu1: ["The grey line turns about the corner Q.", "धूसर रेखा कोने Q के चारों ओर घूमती है।", "રાખોડી રેખા ખૂણા Q ની આસપાસ ફરે છે."],
  hGu2: ["Drag the dot and read the number on it.", "बिंदु खींचो और उस पर संख्या पढ़ो।", "બિંદુ ખેંચો અને તેના પર સંખ્યા વાંચો."],
  hGu3: ["Stop when the dot says 90°.", "बिंदु पर 90° दिखे तो रुक जाओ।", "બિંદુ પર 90° દેખાય ત્યારે અટકો."],
  hAr1: ["The compass needle stands on P.", "परकार की सुई P पर टिकी है।", "પરકારની સોય P પર ટકેલી છે."],
  hAr2: ["The opening is the hypotenuse: {h} cm.", "खुलाव ही कर्ण है: {h} सेमी।", "ખુલ્લાપણું એ જ કર્ણ છે: {h} સેમી."],
  hAr3: ["Drag the pencil end to {h} cm, then Swing.", "पेंसिल का सिरा {h} सेमी तक खींचो, फिर घुमाओ।", "પેન્સિલનો છેડો {h} સેમી સુધી ખેંચો, પછી ફેરવો."],
  hLa1: ["Look for the dots where the arc crosses.", "देखो चाप कहाँ रेखा को काटती है।", "જુઓ ચાપ ક્યાં રેખાને કાપે છે."],
  hLa2: ["One dot is above the base, one below.", "एक बिंदु आधार के ऊपर, एक नीचे है।", "એક બિંદુ પાયાની ઉપર, એક નીચે છે."],
  hLa2b: ["Both dots sit on the grey line.", "दोनों बिंदु धूसर रेखा पर हैं।", "બંને બિંદુ રાખોડી રેખા પર છે."],
  hLa3: ["Tap the ringed dot to place the corner.", "घेरे वाले बिंदु पर दबाकर कोना रखो।", "વર્તુળવાળા બિંદુ પર ટેપ કરી ખૂણો મૂકો."],
  hFo1: ["Are the dots on opposite sides of the base?", "क्या बिंदु आधार की विपरीत ओर हैं?", "શું બિંદુઓ પાયાની સામસામે બાજુએ છે?"],
  hFo2: ["Folding swings the upper triangle down.", "मोड़ने पर ऊपर का त्रिभुज नीचे आता है।", "વાળતાં ઉપરનો ત્રિકોણ નીચે આવે છે."],
  hFo3: ["Does corner R land exactly on S?", "क्या कोना R ठीक S पर बैठता है?", "શું ખૂણો R બરાબર S પર બેસે છે?"],
  hLy1: ["Match the corners with the little square.", "छोटे वर्ग वाले कोने पहले मिलाओ।", "નાના ચોરસવાળા ખૂણા પહેલાં મેળવો."],
  hLy2: ["Turn with the round dot. Flip mirrors it.", "गोल बिंदु से घुमाओ। पलटो शीशे जैसा।", "ગોળ બિંદુથી ફેરવો. પલટો અરીસા જેવું."],
  hLy3: ["One tick: base. Two ticks: hypotenuse.", "एक निशान आधार, दो निशान कर्ण।", "એક નિશાન પાયો, બે નિશાન કર્ણ."],
  hTr1: ["Try a short hypotenuse, then a long one.", "पहले छोटा कर्ण, फिर लंबा आज़माओ।", "પહેલાં ટૂંકો કર્ણ, પછી લાંબો અજમાવો."],
  hTr2: ["Drag Q to change the base, too.", "आधार बदलने के लिए Q भी खींचो।", "પાયો બદલવા Q પણ ખેંચો."],
  hTr3: ["Count the dots above and below each time.", "हर बार ऊपर और नीचे के बिंदु गिनो।", "દરેક વખતે ઉપર અને નીચેના બિંદુ ગણો."],
  hPs1: ["Look at the two third sides, QR and QS.", "दोनों तीसरी भुजाएँ QR और QS देखो।", "બંને ત્રીજી બાજુ QR અને QS જુઓ."],
  hPs2: ["Do the sides match, one by one?", "क्या भुजाएँ एक-एक करके मिलती हैं?", "શું બાજુઓ એક-એક કરીને મળે છે?"],
  hPs3: ["Equal sides all round means congruent.", "सब भुजाएँ बराबर हों तो सर्वांगसम।", "બધી બાજુ સરખી હોય તો એકરૂપ."],
  hSh1: ["How far is the grey line from P?", "धूसर रेखा P से कितनी दूर है?", "રાખોડી રેખા P થી કેટલી દૂર છે?"],
  hSh2: ["The arc is a circle with radius {h} cm.", "चाप {h} सेमी त्रिज्या के वृत्त की है।", "ચાપ {h} સેમી ત્રિજ્યાના વર્તુળની છે."],
  hSh3: ["Compare the arc {h} cm with the base {b} cm.", "चाप {h} सेमी की आधार {b} सेमी से तुलना करो।", "ચાપ {h} સેમીની પાયા {b} સેમી સાથે સરખામણી કરો."],
  hWh1: ["Look at where R and S sit every time.", "हर बार R और S की जगह देखो।", "દરેક વખતે R અને S ની જગ્યા જુઓ."],
  hWh2: ["The grey line is a perpendicular at Q.", "धूसर रेखा Q पर लंब है।", "રાખોડી રેખા Q પર લંબ છે."],
  hWh3: ["Follow the grey line up and down from Q.", "Q से धूसर रेखा ऊपर-नीचे दोनों ओर देखो।", "Q થી રાખોડી રેખા ઉપર-નીચે જુઓ."],
  hRu1: ["What do the two triangles share?", "दोनों त्रिभुजों में क्या समान है?", "બંને ત્રિકોણમાં શું સરખું છે?"],
  hRu2: ["A right angle, a side and the hypotenuse.", "एक समकोण, एक भुजा और कर्ण।", "એક કાટખૂણો, એક બાજુ અને કર્ણ."],
  hRu3: ["Look at the square corner and the ticks.", "वर्ग वाला कोना और निशान देखो।", "ચોરસવાળો ખૂણો અને નિશાન જુઓ."],
  hLe1: ["The loose triangle fits yours exactly.", "खुला त्रिभुज तुम्हारे जैसा ही है।", "છૂટો ત્રિકોણ તમારા જેવો જ છે."],
  hLe2: ["So its sides equal yours, one by one.", "इसलिए इसकी भुजाएँ तुम्हारी जितनी हैं।", "તેથી તેની બાજુઓ તમારા જેટલી છે."],
  hLe3: ["Read the third side off the dot grid.", "बिंदु ग्रिड से तीसरी भुजा पढ़ो।", "ડૉટ ગ્રિડ પરથી ત્રીજી બાજુ વાંચો."],
  w1: ["A right angle, one side and the hypotenuse fix a triangle.", "समकोण, एक भुजा और कर्ण से त्रिभुज तय हो जाता है।", "કાટખૂણો, એક બાજુ અને કર્ણથી ત્રિકોણ નક્કી થાય છે."],
  w2: ["Two such triangles are congruent: the RHS rule.", "ऐसे दो त्रिभुज सर्वांगसम होते हैं: RHS नियम।", "આવા બે ત્રિકોણ એકરૂપ હોય છે: RHS નિયમ."]
});

var TEAL = "#1B9C94", AMB = "#E39B14", GREY = "#AEB8C6", HYPBG = "#EEEDFD", HYPINK = "#3B35B8", SW_MS = 1500, FOLD_MS = 1400, KR = 2.3, raV = null, raGeoNow = {};
/* Rounds. b = base (cm), h = hypotenuse / swinging side (cm), th = angle at Q (degrees). th0 / h0 / b0 = where the child starts; pre = arc already swung;
   built = triangles already built; need = the dots the child must tap; hmin / hmax / bmin / bmax = how far the handles may go. */
var RR = [
  { id: "build", st: "sBuild", steps: ["guide", "arc", "land"], b: 4, h: 5, th: 90, th0: 60, h0: 3, hmin: 2, hmax: 5, need: ["R"], tL: "tLandUp" },
  { id: "prove", st: "sProve", steps: ["land", "fold", "pick"], b: 4, h: 5, th: 90, pre: 1, built: ["R"], need: ["S"], tL: "tLandDown", tF: "tFold2" },
  { id: "trap", st: "sTest", steps: ["land", "fold", "pick"], b: 6, h: 4, th: 30, pre: 1, need: ["R", "S"], tL: "tLandBoth", tF: "tFold3" },
  { id: "short", st: "sTest", steps: ["arc", "pick"], b: 4, h: 3.5, th: 90, h0: 5, hmin: 2, hmax: 5, tA: "tArcTry" },
  { id: "free", st: "sTest", steps: ["try", "pick"], b: 4, h: 5, th: 90, hmin: 1, hmax: 5, bmin: 4, bmax: 6 },
  { id: "final", st: "sFinal", steps: ["lay", "pick", "pick2"], b: 6, h: 7.5, th: 90, lay: 1 }
];

/* ---- the geometry (cm). P = (0,0), Q = (b,0); the grey line runs through Q and leans th degrees from QP; the arc is centred on P with radius h. ---- */
function raG(b, h, th) {
  var P = [0, 0], Q = [b, 0], u = [-Math.cos(th * D2R), -Math.sin(th * D2R)], f = footOf(P, Q, addP(Q, u)), d = dist(P, f);
  var X = h > d + 1e-9 ? lineCircle(Q, addP(Q, u), P, h) : [];   /* [] when the arc never reaches the line */
  return { b: b, h: h, th: th, Q: Q, u: u, f: f, d: d, R: X[0] || null, S: X[1] || null };
}
function raLeg(b, h) { return Math.sqrt(Math.max(0, h * h - b * b)); }
function raRange(G) {   /* the arc is inked between these two angles (degrees, seen from P) */
  if (G.R) { var a = angOf([0, 0], G.R), c = angOf([0, 0], G.S); return [Math.min(a, c) - 16, Math.max(a, c) + 16]; }
  var m = angOf([0, 0], G.f); return [m - 34, m + 34];
}
function raDots(G) { return [G.R ? { k: "R", p: G.R, col: TEAL } : null, G.S ? { k: "S", p: G.S, col: AMB } : null].filter(Boolean); }
function raLanded(G) { return !!(G.R && G.S && dist([G.R[0], -G.R[1]], G.S) < 0.02); }   /* folding along the base takes R onto S */
function raCong(G) { return !!(G.R && G.S && Math.abs(dist(G.Q, G.R) - dist(G.Q, G.S)) < 0.02); }   /* PQR and PQS share PQ and PR = PS = h, so they are congruent iff QR = QS */
function raA(r) { return [[0, 0], [r.b, 0], [r.b, -raLeg(r.b, r.h)]]; }   /* the child's triangle in the last round */
function raCen(v) { return [(v[0][0] + v[1][0] + v[2][0]) / 3, (v[0][1] + v[1][1] + v[2][1]) / 3]; }
function raRelX(r) { var A = raA(r), cA = raCen(A); return Math.max.apply(null, A.map(function (p) { return Math.abs(p[0] - cA[0]); })); }   /* how far A reaches left / right of its centre */

/* ---- the loose triangle: its pose is c (centre, cm), a (turn, degrees) and m (mirrored). Its corners always come from A's own shape, so it can never be a different triangle. ---- */
function raBRel(r) { var A = raA(r), cA = raCen(A); return A.map(function (p) { return subP(p, cA); }); }
function raBInit(r) { return { c: [r.b + 0.8 + raRelX(r), raCen(raA(r))[1]], a: 180, m: 1 }; }   /* A turned upside down: a mirror image, to the right of A */
function raBv(w, r) { var B = w.B; return raBRel(r).map(function (p) { if (B.m) p = [-p[0], p[1]]; return addP(B.c, rotP(p, B.a)); }); }
function raKeepIn(w, r) {   /* the loose triangle is never pushed out of the sheet, by a drag, a turn or a flip */
  var V = raV, v = raBv(w, r), xs = v.map(function (p) { return p[0]; }), ys = v.map(function (p) { return p[1]; }), m = 34;
  var lo = [(V.sx + m - V.ox) / V.k, (V.sy + m - V.oy) / V.k], hi = [(V.sx + V.sw - m - V.ox) / V.k, (V.sy + V.sh - m - V.oy) / V.k];
  var x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
  var dx = x0 < lo[0] ? lo[0] - x0 : x1 > hi[0] ? hi[0] - x1 : 0, dy = y0 < lo[1] ? lo[1] - y0 : y1 > hi[1] ? hi[1] - y1 : 0;
  if (dx || dy) w.B.c = [w.B.c[0] + dx, w.B.c[1] + dy];
}
function raFitNow(w, r) { var A = raA(r); return raBv(w, r).every(function (p, i) { return dist(p, A[i]) < 0.1; }); }
function raLaySnap(w, r) {   /* a loose triangle left near A (in ANY pose) settles on A's centre; whether it fits is for Check to say */
  var cA = raCen(raA(r));
  if (dist(cA, w.B.c) < 0.9) { if (dist(cA, w.B.c) > 1e-9) sfx.pop(); w.B.c = cA.slice(); say(tr("mLaid"), "info"); }
}

/* ---- layout: every step is scaled to its OWN figure, so it fills the sheet. A step with buttons gets a slim rail on the right; a step with none gets the full width. ---- */
function raActKey(r, id) { var i = r.steps.indexOf(id); while (i > 0 && isPick(r.steps[i])) i--; return r.steps[i]; }   /* a question is drawn on the figure of the action before it */
function raRail(r, id) { var k = raActKey(r, id); return isPick(id) ? 0 : k === "try" ? 200 : (k === "arc" || k === "fold" || k === "lay") ? 170 : 0; }
function raBoxOf(r, key, pk, w) {   /* the world box (cm) this step's figure needs, margins for the labels included */
  var b = r.b, mx = 0.9, yt = 0.65, yb = 1.15, G, xs, ys, y0, y1, ly, bm, bb, hh;
  if (r.lay) return [-mx, b + 1.4, -raLeg(b, r.h) - yt, yb];   /* the question after the laying: A alone, the loose triangle sits on it */
  if (pk && r.id === "short") { ly = r.h * Math.sin(34 * D2R); return [-mx, b + mx, -(ly + yt), ly + yt]; }   /* the arc that falls short: it is drawn 34 degrees each side of the base */
  if (pk && r.id === "free") { w = w.last || { b: r.b, h: r.h }; G = raG(w.b, w.h, r.th); ly = Math.abs(G.R[1]); return [-mx, Math.max(w.b, G.R[0]) + mx, -(ly + yt), ly + yt]; }   /* the last arc that cut the line twice (the round's own if the child never made one) */
  if (key === "guide") return [-mx, b + KR + 0.9, -(KR + 0.55), 0.8];
  if (key === "arc" || key === "try") { bm = r.bmin || b; bb = r.bmax || b; hh = r.hmax || r.h; ly = hh > bm ? raLeg(bm, hh) : 0; return [-mx, Math.max(bb, hh) + mx, -(ly + yt), ly + yt]; }
  G = raG(b, r.h, r.th); xs = [0, b, G.R[0], G.S[0]]; ys = [0, G.R[1], G.S[1]]; if (key === "fold") ys.push(-G.R[1]);
  y0 = Math.min.apply(null, ys); y1 = Math.max.apply(null, ys);
  return [Math.min.apply(null, xs) - mx, Math.max.apply(null, xs) + mx, y0 - (y0 < -0.01 ? yt : 0.85), y1 + (y1 > 0.01 ? yt : yb)];
}
function raLayout(bw, bh, r, id) {
  var key = raActKey(r, id), pk = isPick(id), rail = raRail(r, id), sx = 44, sy = 68, sh = bh - sy - 28, sw = (rail ? bw - 40 - rail - 30 : bw - 40) - sx, k, ox, oy, bx;
  if (r.lay && !pk) {   /* two figures to compare: one scale, small enough that the loose triangle fits the sheet turned any way */
    var gw = r.b + 0.8 + 2 * raRelX(r), ry = Math.max.apply(null, raBRel(r).map(function (p) { return Math.abs(p[1]); })), cy = raCen(raA(r))[1], yT = Math.min(-raLeg(r.b, r.h), cy - ry), yB = Math.max(0, cy + ry);
    k = Math.min((sh - 30) / r.h, (sw - 110) / gw, 90); ox = sx + (sw - gw * k) / 2; oy = sy + sh / 2 - (yT + yB) / 2 * k;   /* A and the loose triangle as it first lies, centred together */
  } else {
    bx = raBoxOf(r, key, pk, S.w); k = Math.min(key === "guide" ? 120 : 100, sw / (bx[1] - bx[0]), sh / (bx[3] - bx[2]));
    ox = sx + sw / 2 - (bx[0] + bx[1]) / 2 * k; oy = sy + sh / 2 - (bx[2] + bx[3]) / 2 * k;
  }
  return { sx: sx, sy: sy, sw: sw, sh: sh, k: k, ox: ox, oy: oy, rail: rail, px: bw - 40 - rail };
}

/* ---- what the child does (every action first lets last step's praise give way to this step's instruction) ---- */
function raFresh() { if (S.pill.kind === "good" || S.pill.kind === "miss") say(stageSay(), "info"); }
function raSwing() {
  var w = S.w; if (w.sw) return;
  raFresh(); w.sw = { t0: now() }; w.built = []; w.folded = false; tween(SW_MS + 60); sfx.fold();
}
function raTick(w) {
  var r = roundOf(), G, key;
  if (w.sw && now() - w.sw.t0 >= SW_MS) {
    w.sw = null; w.swung = true; G = raG(w.b, w.h, w.th); key = fmt(w.b, 1) + "|" + fmt(w.h, 1);
    if (w.tried.indexOf(key) < 0) w.tried.push(key);
    if (G.R) w.last = { b: w.b, h: w.h };
    say(G.R ? tr("mReach") : tr(w.h < G.d - 1e-9 ? "mNever" : "mTouch"), "info");
  }
  if (w.fd && now() - w.fd.t0 >= FOLD_MS) { w.fd = null; w.folded = true; sfx.pop(); say(tr("mFolded"), "info"); }   /* the picture shows how it landed; the child says it in the next question */
}
function raBuild(k) {
  var w = S.w, r = roundOf();
  if (w.built.indexOf(k) >= 0) return;
  if (r.need.indexOf(k) < 0) { softMiss(tr(r.need[0] === "R" ? "mUp" : "mDown")); return; }
  w.built.push(k); sfx.pop(); say(tr("mDot", { n: k }), "good");
}
function raFold() {   /* one button: Fold, then Undo, so the fold can be watched again */
  var w = S.w; if (w.fd) return;
  raFresh();
  if (w.folded) { w.folded = false; sfx.tick(); say(stageSay(), "info"); return; }
  w.fd = { t0: now() }; tween(FOLD_MS + 60); sfx.fold();
}
function raSetH(v) {   /* the pencil end of the compass is dragged along the base; the opening snaps to every half cm */
  var w = S.w, r = roundOf(), h = clampN(Math.round(v * 2) / 2, r.hmin, r.hmax);
  if (w.sw || h === w.h) return;
  w.h = h; w.swung = false; w.built = []; w.folded = false; sfx.tick(); say(stageSay(), "info");
}
function raSetB(v) {   /* Q is dragged along the base; the base snaps to every whole cm */
  var w = S.w, r = roundOf(), b = clampN(Math.round(v), r.bmin, r.bmax);
  if (w.sw || b === w.b) return;
  w.b = b; w.swung = false; w.built = []; sfx.tick(); say(stageSay(), "info");
}
function raAim(x, y) {   /* the grey line turns to point at the finger, in steps of 5 degrees */
  var w = S.w, V = raV, Qp = [V.ox + w.b * V.k, V.oy], a = nrm360(angOf(Qp, [x, y])), th = a >= 180 ? a - 180 : (a < 90 ? 170 : 10);
  th = clampN(Math.round(th / 5) * 5, 10, 170); w.touched = true;
  if (th !== w.th) { raFresh(); w.th = th; sfx.tick(); }
}
function raTurnTo(x, y) {   /* the round dot on a corner of the loose triangle follows the finger round the triangle's centre, in steps of 5 degrees */
  var w = S.w, r = roundOf(), V = raV, rel = raBRel(r)[2], cp = [V.ox + w.B.c[0] * V.k, V.oy + w.B.c[1] * V.k], a;
  if (w.B.m) rel = [-rel[0], rel[1]];
  a = nrm360(Math.round(nrm360(angOf(cp, [x, y]) - angOf([0, 0], rel)) / 5) * 5);
  if (a !== w.B.a) { raFresh(); w.B.a = a; w.touched = true; raKeepIn(w, r); }
}
function raFlip() {
  var w = S.w, r = roundOf(); raFresh();
  w.B.m = 1 - w.B.m; w.B.a = nrm360(-w.B.a); w.touched = true; sfx.fold(); raKeepIn(w, r); raLaySnap(w, r);
}

/* ---- the questions (answers are worked out from the geometry) ---- */
function raPk(r, id) {
  var G = raG(r.b, r.h, r.th), l = raLeg(r.b, r.h), vals, o;
  if (r.id === "prove" || r.id === "trap") return { q: "pSame", opts: [tr("oYesC"), tr("oNoC")], ans: tr(raCong(G) ? "oYesC" : "oNoC") };
  if (r.id === "short") return { q: "pShort", opts: [tr("oNot90"), tr("oHypS"), tr("oBaseS")], ans: tr(r.h < r.b ? "oHypS" : "oBaseS") };
  if (r.id === "free") return { q: "pWhere", opts: [tr("oAnywhere"), tr("oOpp"), tr("oSameSide")], ans: tr(G.R && G.S && (G.R[1] < 0) !== (G.S[1] < 0) ? "oOpp" : "oSameSide") };
  if (id === "pick") return { q: "pRule", opts: ["SSA", "RHS", "AAA"], ans: "RHS" };
  vals = [r.h, r.b, l]; vals.sort(function (x, y) { return y - x; });
  return { q: "pLeg", opts: vals.map(cmS), ans: cmS(l) };
}

/* ---- drawing ---- */
function raGrid(g, V) {   /* a dot at every whole cm from P: the child can read lengths off it */
  var k = V.k, i0 = Math.ceil((V.sx + 14 - V.ox) / k), i1 = Math.floor((V.sx + V.sw - 14 - V.ox) / k), j0 = Math.ceil((V.sy + 14 - V.oy) / k), j1 = Math.floor((V.sy + V.sh - 14 - V.oy) / k), d = "", i, j;
  for (i = i0; i <= i1; i++) for (j = j0; j <= j1; j++) d += "M" + (V.ox + i * k).toFixed(1) + " " + (V.oy + j * k).toFixed(1) + "h0.01";
  el("path", { d: d, stroke: "#C5CEDB", "stroke-width": 5, "stroke-linecap": "round", fill: "none", "pointer-events": "none" }, g);
}
function raTri(g, a, b, c, col, fill, fo) { el("path", { d: pathOf([a, b, c]), fill: fill, "fill-opacity": fo == null ? 0.3 : fo, stroke: col, "stroke-width": 6, "stroke-linejoin": "round", "pointer-events": "none" }, g); }
function raPlacer(V) {   /* chips are put where they touch no text, no corner and no drawn side */
  var rs = [], ss = [];
  var pl = {
    box: function (cx, cy, w, h) { rs.push([cx - w / 2, cy - h / 2, cx + w / 2, cy + h / 2]); },
    seg: function (a, b) { ss.push([a, b]); },
    corner: function (p, label, dx, dy) { var w = measure(label, T.label) + 10; pl.box(p[0] + dx - 4 + w / 2, p[1] + dy - 12, w, 44); pl.box(p[0], p[1], 40, 40); },
    free: function (cx, cy, w, h) {
      var x0 = cx - w / 2 - 3, y0 = cy - h / 2 - 3, x1 = cx + w / 2 + 3, y1 = cy + h / 2 + 3, i, j, n, a, b, x, y;
      if (x0 < V.sx + 8 || y0 < V.sy + 8 || x1 > V.sx + V.sw - 8 || y1 > V.sy + V.sh - 8) return false;
      for (i = 0; i < rs.length; i++) if (x0 < rs[i][2] && x1 > rs[i][0] && y0 < rs[i][3] && y1 > rs[i][1]) return false;
      for (i = 0; i < ss.length; i++) {
        a = ss[i][0]; b = ss[i][1]; n = Math.max(2, Math.ceil(dist(a, b) / 8));
        for (j = 0; j <= n; j++) { x = a[0] + (b[0] - a[0]) * j / n; y = a[1] + (b[1] - a[1]) * j / n; if (x > x0 && x < x1 && y > y0 && y < y1) return false; }
      }
      return true;
    },
    put: function (g, cands, text, o) {
      var w = measure(text, T.micro) + 34, c = cands[0], i;
      for (i = 0; i < cands.length; i++) if (pl.free(cands[i][0], cands[i][1], w, 48)) { c = cands[i]; break; }
      c = [clampN(c[0], V.sx + w / 2 + 6, V.sx + V.sw - w / 2 - 6), clampN(c[1], V.sy + 30, V.sy + V.sh - 30)];
      chip(g, c[0], c[1], text, o); pl.box(c[0], c[1], w, 48);
    },
    side: function (g, a, b, third, text, hyp) {   /* beside the side a-b, away from the third corner first, then nearer, then the other side */
      var m = midP(a, b), n = unitP([-(b[1] - a[1]), b[0] - a[0]]), t = unitP(subP(b, a)), L = dist(a, b), w = measure(text, T.micro) + 34, c = [], sg, od, sh, off;
      if (dotP(n, subP(third, m)) > 0) n = mulP(n, -1);
      for (sg = 1; sg >= -1; sg -= 2) for (od = 0; od < 6; od++) for (sh = 0; sh < 5; sh++) {
        off = 8 + Math.abs(n[0]) * w / 2 + Math.abs(n[1]) * 24 + od * 22; c.push(addP(addP(m, mulP(n, sg * off)), mulP(t, [0, -0.2, 0.2, -0.35, 0.35][sh] * L)));
      }
      pl.put(g, c, text, hyp ? { size: "micro", fill: HYPBG, stroke: C.purple, ink: HYPINK } : { size: "micro" });
    }
  };
  return pl;
}
function raHandle(g, name, cx, cy, text, col, arrows) {   /* a pill handle that carries the child's own value (and arrows when it slides): drawn LAST, hit area >= 104 units */
  var gh = grp(g, { "data-drag": name }), w = Math.max(112, measure(text, T.micro) + (arrows ? 62 : 40)), hw = Math.max(w, 104);
  el("rect", { x: cx - w / 2, y: cy - 27, width: w, height: 54, rx: 27, fill: col, stroke: "#fff", "stroke-width": 4 }, gh);
  txt(gh, text, cx, cy + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff" });
  if (arrows) [-1, 1].forEach(function (s) { var tx = cx + s * (w / 2 - 12), bx = cx + s * (w / 2 - 25); el("path", { d: "M" + tx + " " + cy + " L" + bx + " " + (cy - 9) + " L" + bx + " " + (cy + 9) + " Z", fill: "#fff" }, gh); });
  el("rect", { x: cx - hw / 2, y: cy - 52, width: hw, height: 104, fill: "transparent" }, gh);
  return w;
}
function raSlideDot(g, name, cx, cy, col) {   /* a round handle with arrows on it (it slides along the base): drawn LAST, hit area 104 units */
  var gh = grp(g, { "data-drag": name }), s;
  el("circle", { cx: cx, cy: cy, r: 27, fill: col, stroke: "#fff", "stroke-width": 4 }, gh);
  [-1, 1].forEach(function (s) { el("path", { d: "M" + (cx + s * 19) + " " + cy + " L" + (cx + s * 8) + " " + (cy - 9) + " L" + (cx + s * 8) + " " + (cy + 9) + " Z", fill: "#fff" }, gh); });
  el("circle", { cx: cx, cy: cy, r: 52, fill: "transparent" }, gh);
}
function raBuildDraw(g, cg, V, w, r, id) {
  var pk = isPick(id), gd = id === "guide";
  if (r.id === "free" && pk) { var lt = w.last || { b: r.b, h: r.h }; w = Object.assign({}, w, { b: lt.b, h: lt.h, swung: true, sw: null }); }   /* the question is about the last arc that cut the line twice (the round's own if the child never made one) */
  var k = V.k, X = function (p) { return [V.ox + p[0] * k, V.oy + p[1] * k]; }, G = raG(w.b, w.h, w.th), Pp = X([0, 0]), Qp = X(G.Q), rg = raRange(G), dts = raDots(G), pl = raPlacer(V);
  /* the pencil lifts from the base line to the top of the arc, then draws down to the end of it */
  var lift = Math.abs(rg[0]), tot = lift + rg[1] - rg[0], s = (w.sw ? clampN((now() - w.sw.t0) / SW_MS, 0, 1) : (w.swung ? 1 : 0)) * tot, done = !w.sw && w.swung;
  var inking = s > lift, cur = inking ? rg[0] + (s - lift) : (rg[0] < 0 ? -s : s);
  var shown = dts.filter(function (d) { return done || (inking && cur >= angOf([0, 0], d.p)); });
  var fp = w.fd ? clampN((now() - w.fd.t0) / FOLD_MS, 0, 1) : (w.folded ? 1 : 0), sY = Math.cos(Math.PI * ease(fp)), fold = fp > 0, landed = raLanded(G);
  var out = fold && fp === 1 && S.closed ? (landed ? C.good : C.hem) : null, built = function (kk) { return w.built.indexOf(kk) >= 0; };   /* the verdict colour waits for the round to close */
  var lim = { L: V.sx + 10, R: V.sx + V.sw - 10, T: V.sy + 10, B: V.sy + V.sh - 10 }, rightOn = G.th === 90, Sp = G.S ? X(G.S) : null, Rp = G.R ? X(G.R) : null;
  var arcH = id === "arc" || id === "try";
  var qL = r.th === 90 && w.h > w.b + 1e-9 && (gd || arcH || (pk && r.id === "free")), qw = measure("Q", T.label), qdx = qL ? -24 - qw : 24;   /* Q's letter goes to the side the arc is NOT on (never onto a triangle) */
  var tipLive = arcH && !S.closed && !w.sw, tipPx = [Pp[0] + w.h * k, Pp[1]], knob = addP(Qp, mulP(G.u, KR * k)), qy = Qp[1] + 70;
  gline(cg, addP(Qp, mulP(G.u, -2400)), addP(Qp, mulP(G.u, 2400)), GREY, 5);   /* the grey line, up and down, full length */
  gline(cg, Pp, Qp, "#2B2F3A", 7);   /* the base */
  /* triangles: the lower / second one first, then the one that folds */
  if (built("S")) { raTri(cg, Pp, Qp, Sp, out || AMB, AMB, 0.36); gline(cg, Pp, Sp, C.purple, 9); }
  if (built("R")) { var Rf = X([G.R[0], G.R[1] * (fold ? sY : 1)]); raTri(cg, Pp, Qp, Rf, out || TEAL, TEAL, 0.36); gline(cg, Pp, Rf, C.purple, 9); }
  if (inking && cur - rg[0] > 0.2) el("path", { d: arcXY(Pp, w.h * k, rg[0], cur), fill: "none", stroke: C.purple, "stroke-width": 6, "stroke-linecap": "round", opacity: 0.85 }, cg);
  /* the right angle (or the angle) at Q: while the child is still making it, the square waits for Check */
  if (rightOn && !gd && (built("R") || (!built("S") && !w.fd))) rightAngleMark(cg, Qp, Pp, addP(Qp, mulP(G.u, 100)), 30, C.good);
  if (rightOn && !gd && built("S") && !(fold && built("R") && !landed)) rightAngleMark(cg, Qp, Pp, addP(Qp, mulP(G.u, -100)), 30, C.good);
  if (gd || !rightOn) el("path", { d: arcXY(Qp, 78, 180, 180 + w.th), fill: "none", stroke: C.purple, "stroke-width": 5 }, cg);
  /* what the chips must keep clear of */
  pl.seg(Pp, Qp); pl.seg(addP(Qp, mulP(G.u, -V.sh)), addP(Qp, mulP(G.u, V.sh)));
  pl.corner(Pp, "P", -40, -14); if (id !== "try") pl.corner(Qp, "Q", qdx, 58);
  if (gd && !S.closed) pl.box(knob[0], knob[1], 130, 62);
  if (tipLive) pl.box(tipPx[0], tipPx[1], 70, 70);
  if (id === "try" && !S.closed) pl.box(Qp[0], qy, 150, 62);
  shown.forEach(function (d) { var q = X(d.p); pl.corner(q, d.k, 22, 10); });
  if (built("S")) { pl.seg(Pp, Sp); pl.seg(Qp, Sp); }
  if (built("R") && !fold) { pl.seg(Pp, Rp); pl.seg(Qp, Rp); }
  if (arcH && !S.closed) pl.put(cg, [[0, 70], [0, -70], [84, 70], [-84, 70], [84, -70], [-84, -70], [0, 140], [0, -140]].map(function (o) { return addP(tipPx, o); }), cmS(w.h), { size: "micro", fill: HYPBG, stroke: C.purple, ink: HYPINK });   /* the opening the child has set */
  if (!gd && !rightOn) pl.put(cg, [20, -20, 50, -50, 80, -80, 110, -110, 140, -140, 170, 180].map(function (a) { return polar(Qp, 112, a); }), fmt(w.th, 0) + "°", { size: "micro" });
  /* length chips: none on a triangle that is moving or has just landed on another; the round that takes the right angle away shows only the two sides that differ */
  if (built("S")) { if (r.id !== "trap") pl.side(cg, Pp, Sp, Qp, cmS(w.h), 1); pl.side(cg, Qp, Sp, Pp, cmS(dist(G.Q, G.S))); }
  if (built("R") && !fold) { if (r.id !== "trap") pl.side(cg, Pp, Rp, Qp, cmS(w.h), 1); pl.side(cg, Qp, Rp, Pp, cmS(dist(G.Q, G.R))); }
  if (r.id !== "trap") pl.side(cg, Pp, Qp, built("S") && !built("R") ? Sp : (Rp || [Qp[0], Qp[1] - 100]), cmS(w.b));
  /* the compass, from the moment the opening is set until the arc is finished */
  if (arcH && !done) {
    var tip = polar(Pp, w.h * k, cur), hg = hingeFor(Pp, tip, [Pp[0] + 2000, Pp[1] + 2000], lim);
    compassDraw(g, Pp, tip, { leg: hg.leg, hgt: hg.hgt, up: hg.up });
  }
  /* the corners and dots */
  pointDot(g, Pp, "P", { dx: -40, dy: -14 }); pointDot(g, Qp, id === "try" ? "" : "Q", { dx: qdx, dy: 58 });
  shown.forEach(function (d) { var q = X(d.p); pointDot(g, q, d.k, { fill: d.col, ink: d.col === TEAL ? "#0F6B65" : "#9A6208", r: 13, dx: 22, dy: 10 }); });
  var hand = grp(g, {});   /* the grab targets go LAST, so nothing drawn later can sit on top of them */
  raGeoNow = { k: k, ox: V.ox, oy: V.oy, P: Pp, Q: Qp, R: Rp, S: Sp, knob: gd ? knob : null, tip: tipLive ? tipPx : null, qh: id === "try" ? [Qp[0], qy] : null, sheet: V };
  if (gd && !S.closed) raHandle(hand, "arm", knob[0], knob[1], fmt(w.th, 0) + "°", C.purple);
  if (tipLive) raSlideDot(hand, "tip", tipPx[0], tipPx[1], C.purple);
  if (id === "try" && !S.closed) raHandle(hand, "Q", Qp[0], qy, "Q", C.accent, 1);
  if (id === "land" && !S.closed) shown.forEach(function (d) { var q = X(d.p), hh = grp(hand, { "data-drag": d.k }); el("circle", { cx: q[0], cy: q[1], r: 52, fill: "transparent" }, hh); if (r.need.indexOf(d.k) >= 0 && !built(d.k)) el("circle", { cx: q[0], cy: q[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hh); });
}
function raLayDraw(g, cg, V, w, r, id) {
  var pk = isPick(id), k = V.k, X = function (p) { return [V.ox + p[0] * k, V.oy + p[1] * k]; }, A = raA(r).map(X), B = raBv(w, r).map(X), col = S.closed && raFitNow(w, r) ? C.good : null, pl = raPlacer(V);   /* green only after Check */
  raTri(cg, A[0], A[1], A[2], col || TEAL, TEAL, 0.3); raTri(cg, B[0], B[1], B[2], col || AMB, AMB, 0.4);
  gline(cg, A[0], A[2], C.purple, 9); gline(cg, B[0], B[2], C.purple, 9);
  [A, B].forEach(function (T3) { equalTicks(cg, T3[0], T3[1], 1, C.accentDark); equalTicks(cg, T3[0], T3[2], 2, C.accentDark); rightAngleMark(cg, T3[1], T3[0], T3[2], 28, C.good); });
  pl.seg(A[0], A[1]); pl.seg(A[0], A[2]); pl.seg(A[1], A[2]); pl.corner(A[0], "P", -40, -14); pl.corner(A[1], "Q", 24, 58); pl.corner(A[2], "R", 22, 10);
  pl.side(cg, A[0], A[2], A[1], cmS(r.h), 1); pl.side(cg, A[0], A[1], A[2], cmS(r.b));
  if (S.closed) pl.side(cg, A[1], A[2], A[0], cmS(raLeg(r.b, r.h)));
  pointDot(g, A[0], "P", { dx: -40, dy: -14 }); pointDot(g, A[1], "Q", { dx: 24, dy: 58 }); pointDot(g, A[2], "R", { dx: 22, dy: 10 });
  var cB = X(w.B.c), hand = grp(g, {});
  raGeoNow = { k: k, ox: V.ox, oy: V.oy, A: A, B: B, Bc: cB, Bturn: B[2], sheet: V };
  if (!pk && !S.closed) {
    var hb = grp(hand, { "data-drag": "B" });   /* the body: drag it anywhere */
    el("path", { d: pathOf(B), fill: "transparent" }, hb); el("circle", { cx: cB[0], cy: cB[1], r: 52, fill: "transparent" }, hb);
    el("circle", { cx: cB[0], cy: cB[1], r: 30, fill: "#fff", "fill-opacity": 0.9, stroke: "#5B6475", "stroke-width": 4, "stroke-dasharray": "2 8", "stroke-linecap": "round", "pointer-events": "none" }, hb);
    el("circle", { cx: cB[0], cy: cB[1], r: 9, fill: "#5B6475", "pointer-events": "none" }, hb);
    var ht = grp(hand, { "data-drag": "Bturn" });   /* the round dot on a corner: drag it round to turn the triangle */
    el("circle", { cx: B[2][0], cy: B[2][1], r: 28, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, ht);
    turnIcon(ht, B[2][0], B[2][1], "#fff", true, 0.95); el("circle", { cx: B[2][0], cy: B[2][1], r: 52, fill: "transparent" }, ht);
  }
}
function raFlipIcon(gg, cx, cy, col) {
  el("path", { d: "M" + (cx - 4) + " " + (cy - 16) + " L" + (cx - 19) + " " + (cy + 14) + " L" + (cx - 4) + " " + (cy + 14) + " Z", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linejoin": "round" }, gg);
  el("path", { d: "M" + (cx + 4) + " " + (cy - 16) + " L" + (cx + 19) + " " + (cy + 14) + " L" + (cx + 4) + " " + (cy + 14) + " Z", fill: col, stroke: col, "stroke-width": 4.5, "stroke-linejoin": "round" }, gg);
}
function raFoldIcon(gg, cx, cy, col) {
  el("path", { d: "M" + (cx - 20) + " " + cy + " h40", stroke: col, "stroke-width": 4, "stroke-dasharray": "5 5" }, gg);
  el("path", { d: "M" + (cx - 14) + " " + (cy - 4) + " L" + (cx + 14) + " " + (cy - 4) + " L" + (cx + 14) + " " + (cy - 20) + " Z", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linejoin": "round" }, gg);
  el("path", { d: "M" + (cx - 14) + " " + (cy + 4) + " L" + (cx + 14) + " " + (cy + 4) + " L" + (cx + 14) + " " + (cy + 20) + " Z", fill: col, stroke: col, "stroke-width": 4.5, "stroke-linejoin": "round" }, gg);
}
function raPanel(g, V, w, r, id) {   /* a slim rail of BUTTONS, only for what a gesture cannot do: Swing, Impossible, Fold / Undo, Flip */
  var x = V.px, W2 = V.rail, off = S.closed || !!w.sw || !!w.fd, rows = id === "arc" ? ["swing"] : id === "try" ? ["swing", "imp"] : id === "fold" ? ["fold"] : id === "lay" ? ["flip"] : [];
  rows.forEach(function (rw, i) {
    var y = V.sy + i * (TOUCH + 18);
    if (rw === "swing") bbtn(g, "swing", "Swing", x, y, W2, TOUCH, tr("swingW"), raSwing, { kind: "primary", size: "prompt", disabled: off });
    else if (rw === "imp") bbtn(g, "imp", "Impossible", x, y, W2, TOUCH, tr("impW"), function () { if (w.tried.length < 2) { softMiss(tr("mTry")); return; } raFresh(); w.imp = !w.imp; sfx.tick(); }, { kind: "warm", size: "prompt", selected: w.imp, disabled: S.closed || !!w.sw });
    else if (rw === "fold") { if (w.folded) bbtn(g, "unfold", "Undo", x, y, W2, TOUCH, tr("undo"), raFold, { kind: "ghost", size: "prompt", disabled: S.closed }); else mkIconBtn(g, "fold", "Fold", x, y, W2, TOUCH, raFoldIcon, tr("foldW"), raFold, { kind: "primary", size: "prompt", disabled: off }); }
    else if (rw === "flip") mkIconBtn(g, "flip", "Flip", x, y, W2, TOUCH, raFlipIcon, tr("flipW"), raFlip, { kind: "primary", size: "prompt", disabled: S.closed });
  });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { b: r.b, h: r.h0 != null ? r.h0 : r.h, th: r.th0 || r.th, swung: !!r.pre, sw: null, built: (r.built || []).slice(), fd: null, folded: false, touched: false, drag: null, imp: false, tried: [], B: null, last: null };
    if (r.lay) w.B = raBInit(r);
    return w;
  },
  task: function (r, id) {
    var st = tr(r.st) + ". ";
    if (id === "guide") return st + tr("tGuide");
    if (id === "arc") return st + tr(r.tA || "tArc", { h: r.h });
    if (id === "land") return st + tr(r.tL);
    if (id === "fold") return st + tr(r.tF);
    if (id === "try") return st + tr("tTry");
    if (id === "lay") return st + tr("tLay");
    return st + tr(raPk(r, id).q);
  },
  say: function (r, id) { return tr(id === "guide" ? "sayGuide" : id === "arc" ? "sayArc" : id === "land" ? (r.need.length > 1 ? "sayLand2" : "sayLand1") : id === "fold" ? "sayFold" : id === "try" ? "sayTry" : id === "lay" ? "sayLay" : "sayPick"); },
  onChoose: function () { raFresh(); },   /* the first tap on an answer lets the praise of the step before give way */
  ready: function (r, id, w) {
    if (id === "guide") return !!w.touched;
    if (id === "arc") return w.swung && !w.sw;
    if (id === "land") return r.need.every(function (kk) { return w.built.indexOf(kk) >= 0; });
    if (id === "fold") return w.folded;
    if (id === "lay") return !!w.touched;
    if (id === "try") return w.imp;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "guide") return w.th === 90 ? null : { a: fmt(w.th, 0) };
    if (id === "arc") return w.h === r.h ? null : { a: fmt(w.h, 1) };
    if (id === "lay") return raFitNow(w, r) ? null : {};
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "guide") { w.th = 90; w.touched = true; }
    if (id === "arc") { w.h = r.h; w.swung = true; w.sw = null; }
    if (id === "land") r.need.forEach(function (kk) { if (w.built.indexOf(kk) < 0) w.built.push(kk); });
    if (id === "lay") { w.B = { c: raCen(raA(r)), a: 0, m: 0 }; w.touched = true; }
  },
  pick: function (r, id) { var p = raPk(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { var id = stepId(); return isPick(id) ? raPk(r, id).ans : r.id; },
  msg: function (r, id, kind, j) {
    var G = raG(r.b, r.h, r.th), leg = G.R ? dist(G.Q, G.R) : 0;
    if (id === "guide") return kind === "right" ? tr("rGuide") : kind === "ans" ? tr("ansGuide") : tr("missGuide", { a: j ? j.a : "" });
    if (id === "arc") return kind === "right" ? (r.id === "short" ? tr("rShort", { h: r.h }) : tr("rArc", { h: r.h })) : kind === "ans" ? tr("ansArc", { h: r.h }) : tr("missArc", { a: j ? j.a : "", h: r.h });
    if (id === "land") return kind === "right" ? (r.id === "build" ? tr("rLand1", { l: fmt(leg, 1) }) : tr(r.need.length > 1 ? "rLand3" : "rLand2")) : tr("ansLand");
    if (id === "fold") return tr("rFold");
    if (id === "lay") return kind === "right" ? tr("rLay") : kind === "ans" ? tr("ansLay") : tr("missLay");
    if (id === "try") return tr("rTry");
    if (kind === "ans") return tr("ansPick");
    if (kind === "miss") return tr("missPick");
    if (r.id === "prove") return tr("rSame");
    if (r.id === "trap") return tr("rDiff");
    if (r.id === "short") return tr("rWhy", { h: r.h, b: r.b });
    if (r.id === "free") return tr("rWhere");
    return id === "pick" ? tr("rRule") : tr("rLeg", { l: fmt(raLeg(r.b, r.h), 1) });
  },
  hints: function (r, id) {
    if (id === "guide") return [tr("hGu1"), tr("hGu2"), tr("hGu3")];
    if (id === "arc") return [tr("hAr1"), tr("hAr2", { h: r.h }), tr("hAr3", { h: r.h })];
    if (id === "land") return [tr("hLa1"), tr(r.need.length > 1 ? "hLa2b" : "hLa2"), tr("hLa3")];
    if (id === "fold") return [tr("hFo1"), tr("hFo2"), tr("hFo3")];
    if (id === "lay") return [tr("hLy1"), tr("hLy2"), tr("hLy3")];
    if (id === "try") return [tr("hTr1"), tr("hTr2"), tr("hTr3")];
    if (r.id === "prove" || r.id === "trap") return [tr("hPs1"), tr("hPs2"), tr("hPs3")];
    if (r.id === "short") return [tr("hSh1"), tr("hSh2", { h: r.h }), tr("hSh3", { h: r.h, b: r.b })];
    if (r.id === "free") return [tr("hWh1"), tr("hWh2"), tr("hWh3")];
    return id === "pick" ? [tr("hRu1"), tr("hRu2"), tr("hRu3")] : [tr("hLe1"), tr("hLe2"), tr("hLe3")];
  },
  working: function () { return [tr("w1"), tr("w2")]; },
  snap: function (r, w, id) {
    var G = raG(w.b, w.h, w.th), o = { cardNumber: S.i + 1, baseLength: w.b, baseAngle: w.th, hypotenuseLength: w.h, dotsAbove: 0, dotsBelow: 0, folded: !!w.folded };
    if (w.swung && !r.lay) raDots(G).forEach(function (d) { if (d.p[1] < -1e-9) o.dotsAbove++; else o.dotsBelow++; });
    if (S.closed && (r.id === "prove" || r.id === "trap")) o.sameOrDifferent = raCong(G) ? "same" : "different";
    return o;
  },
  solve: function (r, id, w) {
    if (id === "guide" || id === "arc" || id === "land" || id === "lay") this.reveal(r, id, w);
    if (id === "fold") { w.fd = null; w.folded = true; }
    if (id === "try") { w.tried = ["4|5", "4|3"]; w.imp = true; w.last = { b: 4, h: 5 }; }
  },
  wrong: function (r, id, w) {
    if (id === "guide") { w.th = 60; w.touched = true; }
    if (id === "arc") { w.h = r.h > r.hmin + 1 ? r.h - 1 : r.h + 1; w.swung = true; w.sw = null; }
    if (id === "lay") { w.B = raBInit(r); w.touched = true; }
    if (id === "land") w.built = (r.built || []).slice();
  },
  introArt: function (g, x, y, w, h) {
    var P = [x + w / 2 - 110, y + h / 2 + 70], Q = [P[0] + 220, P[1]], Rr = [Q[0], Q[1] - 165];
    el("path", { d: pathOf([P, Q, Rr]), fill: TEAL, "fill-opacity": 0.3, stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g); rightAngleMark(g, Q, P, Rr, 26, C.good); gline(g, P, Rr, C.purple, 9); pointDot(g, Rr, "R", {});
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf(), V = raV, end = kind === "up" || kind === "cancel";
    if (!V) return;
    if (id === "land") { if (kind === "up" && !moved) { if (name === "R" || name === "S") raBuild(name); else softMiss(tr("mTap")); } return; }
    if (id === "guide") { if (end) w.drag = null; else if (kind === "down") { w.drag = {}; raAim(x, y); } else if (w.drag) raAim(x, y); return; }
    if (id === "arc" || id === "try") {
      if (end) w.drag = null;
      else if (kind === "down") { w.drag = name === "tip" || (id === "try" && name === "Q") ? name : null; if (w.drag && w.sw) { w.drag = null; sfx.miss(); say(tr("mWait"), "info"); } }
      else if (w.drag === "tip") raSetH((x - V.ox) / V.k);
      else if (w.drag === "Q") raSetB((x - V.ox) / V.k);
      return;
    }
    if (id === "lay") {
      var c = w.B.c;
      if (end) { var was = w.drag; w.drag = null; if (was) { w.B.a = nrm360(Math.round(w.B.a / 90) * 90); raKeepIn(w, r); raLaySnap(w, r); } return; }
      if (kind === "down") { w.drag = name === "B" ? { dx: c[0] - (x - V.ox) / V.k, dy: c[1] - (y - V.oy) / V.k } : name === "Bturn" ? "turn" : null; if (w.drag) w.touched = true; return; }
      if (!w.drag) return;
      if (w.drag === "turn") raTurnTo(x, y);
      else { raFresh(); w.B.c = [(x - V.ox) / V.k + w.drag.dx, (y - V.oy) / V.k + w.drag.dy]; raKeepIn(w, r); }
    }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), V = raLayout(bw, bh, r, id), gv;
    raV = V; raTick(w);
    paperSheet(g, V.sx, V.sy, V.sw, V.sh);
    var cp = el("clipPath", { id: "raClip" }, sd); el("rect", { x: V.sx, y: V.sy, width: V.sw, height: V.sh, rx: 12 }, cp);
    var cg = grp(g, { "clip-path": "url(#raClip)" });
    raGrid(cg, V);
    gv = r.id === "free" ? null : r.th === 90 ? tr("gv90", { b: r.b, h: r.h }) : tr("gvAng", { b: r.b, a: r.th, h: r.h });
    if (gv && !r.lay) chip(g, V.sx + (measure(gv, T.micro) + 34) / 2 + 4, 40, gv, { size: "micro", fill: "#fff", stroke: C.hair });
    if (r.id === "free") chip(g, V.sx + 150, 40, tr("angQ", { a: 90 }), { size: "micro" });
    if (!pk) raPanel(g, V, w, r, id);
    if (r.lay) raLayDraw(g, cg, V, w, r, id); else raBuildDraw(g, cg, V, w, r, id);   /* the figure last, so its handles are the last thing drawn */
  },
  geo: function () { return raGeoNow; },
  pillKeys: {}
};
(function () {   /* every pill message with sample slots, so the length check can see them */
  var s = { h: 5, a: 58, b: 4, l: 3, n: "R", m: 2 }, k, pk = ENG.pillKeys;
  for (k in STR) if (/^(say|m[A-Z]|r[A-Z]|miss|ans|h[A-Z])/.test(k)) pk[k] = s;
})();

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "right_angle_rescue" });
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
