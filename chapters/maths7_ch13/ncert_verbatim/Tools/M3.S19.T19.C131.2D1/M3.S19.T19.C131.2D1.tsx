// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch13_viral_newtools/class7_ch13_monthly_to_daily_daylight_converter.html ("Monthly to Daily Daylight Converter", M3.S19.T19.C131.2D1; the HTML's own id was class7_ch13_monthly_to_daily_daylight_converter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S19.T19.C131.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Monthly to Daily Daylight Converter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Monthly to Daily Daylight Converter"></svg>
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
/* Monthly to Daily Daylight Converter · M3.S19.T19.C131.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 13 Connecting the Dots (statistics).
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
var TOOL_ID = "M3.S19.T19.C131.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch13:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Monthly to Daily Daylight Converter
// KEY: monthly_to_daily_daylight_converter
// PICS: hero_daylight

/* NCERT Ganita Prakash Grade 7 ch 13, "Summer and Winter at the Same Time". Learning object: a CLUSTERED BAR CHART that grows as the child
   turns each monthly total into hours a day (total / days in that month), with a 24-hour bar beside it; a month table feeds it.
   Cards (plan tool_questions): 1 June City 1 (564 / 30), 2 June City 2 (276 / 30), 3 December City 1 (186 / 31), 4 February City 1 (257 / 28),
   5 what fraction of a 24-hour day is 18 hours (3/4), 6 all twelve months for both cities and where each peaks.
   DATA: the plan quotes only City 1 Jan 210, Feb 257, Jun 564, Dec 186 and City 2 Jun 276, Dec 468. The other 16 monthly totals are MODEL-FILLED
   (sun-angle model, about 60 N and 41 S, scaled to those six anchors) and must be replaced by the textbook table when it is available. */
Object.assign(STR, {
  title: ["Monthly to Daily Daylight Converter", "मासिक से दैनिक दिन-उजाला परिवर्तक", "માસિકથી દૈનિક દિવસ-પ્રકાશ રૂપાંતર"],
  blurb: ["Divide each month's hours by its days. Watch the bars grow.", "हर महीने के घंटों को उसके दिनों से भाग दो। दंड बढ़ते देखो।", "દરેક મહિનાના કલાકને તેના દિવસથી ભાગો. સ્તંભ વધતા જુઓ."],
  finishTitle: ["Daylight a day, from monthly totals", "मासिक योग से प्रतिदिन का उजाला", "માસિક કુલ પરથી દિવસનો પ્રકાશ"],
  city: ["City {n}", "शहर {n}", "શહેર {n}"], nDays: ["{n} days", "{n} दिन", "{n} દિવસ"],
  hrs: ["hours", "घंटे", "કલાક"], hrsDay: ["hours a day", "घंटे प्रति दिन", "કલાક પ્રતિ દિવસ"], hrsN: ["{n} hours", "{n} घंटे", "{n} કલાક"],
  hrsOf: ["{n} of 24 hours", "24 में से {n} घंटे", "24 માંથી {n} કલાક"], oneDay: ["1 day", "1 दिन", "1 દિવસ"],
  divDays: ["÷ {d} days", "÷ {d} दिन", "÷ {d} દિવસ"], dayBar: ["One whole day = 24 hours", "पूरा दिन = 24 घंटे", "આખો દિવસ = 24 કલાક"],
  calT: ["{M} has {n} days", "{M} में {n} दिन होते हैं", "{M}માં {n} દિવસ હોય છે"], monthW: ["Month", "महीना", "મહિનો"],
  tPickD: ["How many days are in {M}?", "{M} में कितने दिन होते हैं?", "{M}માં કેટલા દિવસ હોય છે?"],
  tCalc: ["{M}, {C}: {T} hours ÷ {d} days. Type the hours a day.", "{M}, {C}: {T} घंटे ÷ {d} दिन। प्रति दिन के घंटे लिखो।", "{M}, {C}: {T} કલાક ÷ {d} દિવસ. દિવસના કલાક લખો."],
  tCalcF: ["{M}, {C}: {T} hours ÷ {d} days. Give it to 1 decimal place.", "{M}, {C}: {T} घंटे ÷ {d} दिन। एक दशमलव स्थान तक लिखो।", "{M}, {C}: {T} કલાક ÷ {d} દિવસ. એક દશાંશ સ્થાન સુધી લખો."],
  tCmp: ["On a {M} day, which city has more daylight?", "{M} के एक दिन में किस शहर में उजाला ज़्यादा है?", "{M}ના એક દિવસમાં કયા શહેરમાં પ્રકાશ વધુ છે?"],
  tHours: ["Shade 18 hours of the 24-hour day.", "24 घंटे के दिन में 18 घंटे रंगो।", "24 કલાકના દિવસમાં 18 કલાક રંગો."],
  tFrac: ["What fraction of a 24-hour day is 18 hours?", "24 घंटे के दिन का कितना भाग 18 घंटे है?", "24 કલાકના દિવસનો કેટલો ભાગ 18 કલાક છે?"],
  tFill: ["Set the days of each month. Watch the bars.", "हर महीने के दिन चुनो। दंड देखो।", "દરેક મહિનાના દિવસ પસંદ કરો. સ્તંભ જુઓ."],
  tPeak: ["Which month is highest for City 1 and for City 2? City 1 first.", "शहर 1 और शहर 2 का सबसे ऊँचा दंड किस महीने में है? पहले शहर 1।", "શહેર 1 અને શહેર 2 નો સૌથી ઊંચો સ્તંભ કયા મહિનામાં છે? પહેલાં શહેર 1."],
  tWhy: ["The highest bars are in opposite seasons. What does it suggest?", "सबसे ऊँचे दंड उलटे मौसमों में हैं। इससे क्या पता चलता है?", "સૌથી ઊંચા સ્તંભ ઊલટી ઋતુઓમાં છે. એનાથી શું સમજાય છે?"],
  oEq: ["The same", "बराबर", "સરખું"], oPk: ["{a} and {b}", "{a} और {b}", "{a} અને {b}"],
  oHopp: ["Opposite hemispheres", "विपरीत गोलार्ध", "વિરુદ્ધ ગોળાર્ધ"], oHsame: ["The same hemisphere", "एक ही गोलार्ध", "એક જ ગોળાર્ધ"], oHeq: ["Both on the Equator", "दोनों भूमध्य रेखा पर", "બંને વિષુવવૃત્ત પર"],
  sD: ["Count the days. Pick the number.", "दिन गिनो। संख्या चुनो।", "દિવસ ગણો. સંખ્યા પસંદ કરો."],
  sCalc: ["Type the answer with the keypad.", "कीपैड से उत्तर लिखो।", "કીપેડથી જવાબ લખો."],
  sCmp: ["Look at the two bars. Pick a city.", "दोनों दंड देखो। शहर चुनो।", "બંને સ્તંભ જુઓ. શહેર પસંદ કરો."],
  sHours: ["Tap a box or drag the dot.", "किसी खाने को दबाओ या बिंदु खींचो।", "ખાનાને ટેપ કરો કે બિંદુ ખેંચો."],
  sFrac: ["Think of 18 out of 24.", "24 में से 18 के बारे में सोचो।", "24 માંથી 18 વિશે વિચારો."],
  sFill: ["Tap a month to change its days.", "महीने को दबाकर उसके दिन बदलो।", "મહિનાને ટેપ કરી તેના દિવસ બદલો."],
  sPeak: ["Find the tallest bar of each city.", "हर शहर का सबसे ऊँचा दंड ढूँढो।", "દરેક શહેરનો સૌથી ઊંચો સ્તંભ શોધો."],
  sWhy: ["Compare the two patterns.", "दोनों पैटर्न की तुलना करो।", "બંને પેટર્નની સરખામણી કરો."],
  rD: ["{M} has {n} days.", "{M} में {n} दिन होते हैं।", "{M}માં {n} દિવસ હોય છે."],
  mD: ["Not that one. Count the calendar days.", "यह नहीं। कैलेंडर के दिन गिनो।", "આ નહીં. કૅલેન્ડરના દિવસ ગણો."],
  rCalc: ["{T} ÷ {d} = {v} hours a day.", "{T} ÷ {d} = {v} घंटे प्रति दिन।", "{T} ÷ {d} = {v} કલાક પ્રતિ દિવસ."],
  mCalc: ["{v} is not right. Work out {T} ÷ {d}.", "{v} सही नहीं। {T} ÷ {d} निकालो।", "{v} સાચું નથી. {T} ÷ {d} કાઢો."],
  aCalc: ["{T} ÷ {d} = {v}. Its bar is drawn.", "{T} ÷ {d} = {v}। उसका दंड बन गया।", "{T} ÷ {d} = {v}. તેનો સ્તંભ દોર્યો."],
  mOver: ["No day has more than 24 hours.", "किसी दिन में 24 घंटे से ज़्यादा नहीं होते।", "કોઈ દિવસમાં 24 કલાકથી વધુ નથી હોતા."],
  mLong: ["That is enough digits.", "इतने अंक काफ़ी हैं।", "આટલા અંક પૂરતા છે."], mDot: ["Only one decimal point.", "दशमलव बिंदु एक ही होता है।", "દશાંશ ચિહ્ન એક જ હોય."],
  rCmp: ["City {n} has more daylight in {M}.", "{M} में शहर {n} में उजाला ज़्यादा है।", "{M}માં શહેર {n} માં પ્રકાશ વધુ છે."],
  mCmp: ["Compare the bar heights again.", "दंडों की ऊँचाई फिर देखो।", "સ્તંભની ઊંચાઈ ફરી જુઓ."],
  aCmp: ["The taller bar is City {n}.", "ऊँचा दंड शहर {n} का है।", "ઊંચો સ્તંભ શહેર {n} નો છે."],
  rHours: ["18 of the 24 hours are shaded.", "24 में से 18 घंटे रंगे गए।", "24 માંથી 18 કલાક રંગાયા."],
  mHours: ["You shaded {n} hours. Need 18.", "तुमने {n} घंटे रंगे। 18 चाहिए।", "તમે {n} કલાક રંગ્યા. 18 જોઈએ."],
  aHours: ["Here are 18 of the 24 hours.", "ये रहे 24 में से 18 घंटे।", "આ રહ્યા 24 માંથી 18 કલાક."],
  rFrac: ["18/24 is the same as 3/4.", "18/24 और 3/4 बराबर हैं।", "18/24 અને 3/4 સરખા છે."],
  mFrac: ["Divide 18 and 24 by one number.", "18 और 24 को एक ही संख्या से भाग दो।", "18 અને 24 ને એક જ સંખ્યાથી ભાગો."],
  aFrac: ["18/24 = 3/4 of the day.", "18/24 = दिन का 3/4 भाग।", "18/24 = દિવસનો 3/4 ભાગ."],
  rFill: ["All twelve months are set.", "बारहों महीने सही हैं।", "બારેય મહિના સાચા છે."],
  mFill: ["Months with wrong days: {n}.", "ग़लत दिनों वाले महीने: {n}।", "ખોટા દિવસવાળા મહિના: {n}."],
  aFill: ["The days are set for you.", "दिन तुम्हारे लिए भर दिए।", "દિવસ તમારા માટે ભરી દીધા."],
  rPeak: ["Highest: City 1 {a}, City 2 {b}.", "सबसे ऊँचा: शहर 1 {a}, शहर 2 {b}।", "સૌથી ઊંચું: શહેર 1 {a}, શહેર 2 {b}."],
  mPeak: ["Not quite. See the circled peaks.", "ठीक नहीं। घेरे हुए शिखर देखो।", "બરાબર નથી. ગોળ કરેલાં શિખર જુઓ."],
  aPeak: ["The highest bars are circled.", "सबसे ऊँचे दंडों पर घेरा है।", "સૌથી ઊંચા સ્તંભ પર ગોળ છે."],
  rWhy: ["Opposite patterns, opposite hemispheres.", "उलटे पैटर्न, विपरीत गोलार्ध।", "ઊલટા પેટર્ન, વિરુદ્ધ ગોળાર્ધ."],
  mWhy: ["Summer in one, winter in the other.", "एक में गर्मी, दूसरे में सर्दी।", "એકમાં ઉનાળો, બીજામાં શિયાળો."],
  aWhy: ["They lie in opposite hemispheres.", "वे विपरीत गोलार्धों में हैं।", "તે વિરુદ્ધ ગોળાર્ધમાં છે."],
  hD1: ["How many days does this month have?", "इस महीने में कितने दिन होते हैं?", "આ મહિનામાં કેટલા દિવસ હોય છે?"],
  hD2: ["Months have 28, 30 or 31 days.", "महीनों में 28, 30 या 31 दिन होते हैं।", "મહિનામાં 28, 30 કે 31 દિવસ હોય છે."],
  hD3: ["Four months have 30 days; Feb 28.", "चार महीनों में 30 दिन; फ़रवरी में 28।", "ચાર મહિનામાં 30 દિવસ; ફેબ્રુઆરીમાં 28."],
  hC2: ["A day's share = the month's total ÷ days.", "एक दिन का हिस्सा = महीने का योग ÷ दिन।", "એક દિવસનો ભાગ = મહિનાનો કુલ ÷ દિવસ."],
  hC3: ["Work out {T} ÷ {d} on the keypad.", "कीपैड पर {T} ÷ {d} निकालो।", "કીપેડ પર {T} ÷ {d} કાઢો."],
  hP1: ["Compare the two bars for the month.", "इस महीने के दोनों दंडों की तुलना करो।", "આ મહિનાના બંને સ્તંભની સરખામણી કરો."],
  hP2: ["A taller bar means more daylight.", "ऊँचे दंड का मतलब ज़्यादा उजाला।", "ઊંચા સ્તંભ એટલે વધુ પ્રકાશ."],
  hP3: ["Compare {a} and {b} hours a day.", "{a} और {b} घंटे प्रति दिन की तुलना करो।", "{a} અને {b} કલાક પ્રતિ દિવસ સરખાવો."],
  hH1: ["The whole bar is one day: 24 hours.", "पूरी पट्टी एक दिन है: 24 घंटे।", "આખી પટ્ટી એક દિવસ છે: 24 કલાક."],
  hH2: ["Tap a box or drag the dot along.", "खाने को दबाओ या बिंदु खींचो।", "ખાનાને ટેપ કરો કે બિંદુ ખેંચો."],
  hH3: ["Shade the first 18 boxes.", "पहले 18 खाने रंगो।", "પહેલાં 18 ખાનાં રંગો."],
  hF1: ["18 out of 24 hours. Make a fraction.", "24 में से 18 घंटे। भिन्न बनाओ।", "24 માંથી 18 કલાક. અપૂર્ણાંક બનાવો."],
  hF2: ["Divide top and bottom by one number.", "ऊपर और नीचे को एक संख्या से भाग दो।", "ઉપર અને નીચે એક સંખ્યાથી ભાગો."],
  hF3: ["18 ÷ 6 = 3 and 24 ÷ 6 = 4.", "18 ÷ 6 = 3 और 24 ÷ 6 = 4।", "18 ÷ 6 = 3 અને 24 ÷ 6 = 4."],
  hL2: ["Tap a month again to change its days.", "दिन बदलने के लिए महीने को फिर दबाओ।", "દિવસ બદલવા મહિનાને ફરી ટેપ કરો."],
  hK1: ["Find the tallest bar of each colour.", "हर रंग का सबसे ऊँचा दंड ढूँढो।", "દરેક રંગનો સૌથી ઊંચો સ્તંભ શોધો."],
  hK2: ["Read its month number at the bottom.", "नीचे उसकी महीने की संख्या पढ़ो।", "નીચે તેની મહિનાની સંખ્યા વાંચો."],
  hK3: ["Blue is high mid-year, orange at the end.", "नीला साल के बीच में, नारंगी अंत में ऊँचा।", "વાદળી વર્ષ મધ્યે, નારંગી અંતે ઊંચું."],
  hW1: ["Compare the two patterns.", "दोनों पैटर्न की तुलना करो।", "બંને પેટર્નની સરખામણી કરો."],
  hW2: ["One city has summer, the other winter.", "एक शहर में गर्मी, दूसरे में सर्दी।", "એક શહેરમાં ઉનાળો, બીજામાં શિયાળો."],
  hW3: ["Opposite patterns: opposite hemispheres.", "उलटे पैटर्न: विपरीत गोलार्ध।", "ઊલટા પેટર્ન: વિરુદ્ધ ગોળાર્ધ."],
  wDiv: ["{T} hours ÷ {d} days = {v} hours a day.", "{T} घंटे ÷ {d} दिन = {v} घंटे प्रति दिन।", "{T} કલાક ÷ {d} દિવસ = {v} કલાક પ્રતિ દિવસ."],
  wMax: ["No day has more than 24 hours.", "किसी दिन में 24 घंटे से ज़्यादा नहीं होते।", "કોઈ દિવસમાં 24 કલાકથી વધુ નથી હોતા."],
  wFrac1: ["18 ÷ 6 = 3 and 24 ÷ 6 = 4, so 18/24 = 3/4.", "18 ÷ 6 = 3 और 24 ÷ 6 = 4, इसलिए 18/24 = 3/4।", "18 ÷ 6 = 3 અને 24 ÷ 6 = 4, તેથી 18/24 = 3/4."],
  wFrac2: ["City 1 has daylight for about 3/4 of a June day.", "शहर 1 में जून के दिन का लगभग 3/4 भाग उजाला रहता है।", "શહેર 1 માં જૂનના દિવસનો લગભગ 3/4 ભાગ પ્રકાશ રહે છે."],
  wPk1: ["City 1 is highest in {a} and lowest in {b}.", "शहर 1 में सबसे ज़्यादा {a} में और सबसे कम {b} में है।", "શહેર 1 માં સૌથી વધુ {a} માં અને સૌથી ઓછું {b} માં છે."],
  wPk2: ["City 2 is highest in {a} and lowest in {b}.", "शहर 2 में सबसे ज़्यादा {a} में और सबसे कम {b} में है।", "શહેર 2 માં સૌથી વધુ {a} માં અને સૌથી ઓછું {b} માં છે."],
  wPk3: ["Opposite patterns point to opposite hemispheres.", "उलटे पैटर्न विपरीत गोलार्धों की ओर इशारा करते हैं।", "ઊલટા પેટર્ન વિરુદ્ધ ગોળાર્ધ સૂચવે છે."]
});

/* hours of daylight in each whole month, January to December, and the days in each month (a non-leap year) */
var MD = [31, 28, 31, 30, 31, 30, 31, 31, 30, 31, 30, 31];
var HR = [[210, 257, 365, 439, 536, 564, 557, 479, 379, 304, 219, 186], [457, 384, 383, 329, 303, 276, 295, 328, 358, 414, 436, 468]];
var MS = [["Jan", "जनवरी", "જાન્યુ"], ["Feb", "फ़रवरी", "ફેબ્રુ"], ["Mar", "मार्च", "માર્ચ"], ["Apr", "अप्रैल", "એપ્રિલ"], ["May", "मई", "મે"], ["Jun", "जून", "જૂન"],
  ["Jul", "जुलाई", "જુલાઈ"], ["Aug", "अगस्त", "ઑગસ્ટ"], ["Sep", "सितंबर", "સપ્ટે"], ["Oct", "अक्तूबर", "ઑક્ટો"], ["Nov", "नवंबर", "નવે"], ["Dec", "दिसंबर", "ડિસે"]];
var MF = [["January", "जनवरी", "જાન્યુઆરી"], ["February", "फ़रवरी", "ફેબ્રુઆરી"], ["March", "मार्च", "માર્ચ"], ["April", "अप्रैल", "એપ્રિલ"], ["May", "मई", "મે"], ["June", "जून", "જૂન"],
  ["July", "जुलाई", "જુલાઈ"], ["August", "अगस्त", "ઑગસ્ટ"], ["September", "सितंबर", "સપ્ટેમ્બર"], ["October", "अक्तूबर", "ઑક્ટોબર"], ["November", "नवंबर", "નવેમ્બર"], ["December", "दिसंबर", "ડિસેમ્બર"]];
function mn(i, full) { return (full ? MF : MS)[i][LI[lang]]; }
function dly(c, m) { return HR[c][m] / MD[m]; }                                  /* the true hours a day */
function topM(c, lo) { var b = 0, m; for (m = 1; m < 12; m++) if (lo ? dly(c, m) < dly(c, b) : dly(c, m) > dly(c, b)) b = m; return b; }
var CC = [C.accentLight, "#E8743B"], CS = [C.accent, "#B8470F"];                  /* City 1 blue, City 2 orange (bar fill, outline) */
var CELLS = [[5, 0], [5, 1], [11, 0], [1, 0]];                                     /* the four single-cell cards, in order */
var RR = [
  { kind: "calc", m: 5, c: 0, steps: ["pickD", "calc"] },
  { kind: "calc", m: 5, c: 1, steps: ["pickD", "calc", "pickC"] },
  { kind: "calc", m: 11, c: 0, steps: ["pickD", "calc"] },
  { kind: "calc", m: 1, c: 0, steps: ["pickD", "calc"], round1: true },
  { kind: "frac", steps: ["hours", "pickF"] },
  { kind: "all", steps: ["fill", "pickP", "pickW"] }
];
var G = { x0: 60, cw: 50, barY: 100, barH: 110 };
function typed(w) { var v = parseFloat(w.txt); return isNaN(v) ? 0 : v; }
function tolOk(r, w) { return Math.abs(typed(w) - dly(r.c, r.m)) <= 0.06; }
function slotsOf(r) { return r.kind === "calc" ? { M: mn(r.m, true), C: tr("city", { n: r.c + 1 }), T: HR[r.c][r.m], d: MD[r.m], v: fmt(dly(r.c, r.m), 2), n: MD[r.m] } : {}; }
function keyIn(ch) {
  var w = S.w, t = w.txt || "";
  if (ch === "B") { w.txt = t.slice(0, -1); sfx.tick(); return; }
  if (ch === ".") { if (t.indexOf(".") >= 0) { softMiss(tr("mDot")); return; } w.txt = (t || "0") + "."; sfx.tick(); return; }
  if (t.replace(".", "").length >= 4) { softMiss(tr("mLong")); return; }
  var nt = t === "0" ? ch : t + ch;
  if (parseFloat(nt) > 24) { w.flash = now(); tween(1800); softMiss(tr("mOver")); return; }   /* no day has more than 24 hours: refused, the 24-hour bar lights up */
  w.txt = nt; sfx.tick();
}
function setHours(n) { var w = S.w; n = clampN(Math.round(n), 0, 24); if (n !== w.hours) { w.hours = n; sfx.tick(); } }
function cycleDays(m) { var w = S.w, d = w.days[m]; w.days[m] = d === 0 ? 28 : d === 28 ? 30 : d === 30 ? 31 : 28; sfx.tick(); w.bad = []; }

/* ---- drawing: the calendar (days counted), the month table, the clustered bar chart ---- */
function dlCalendar(g, x, y, w, h, m, n) {
  var cols = 10, cell = (w - 40) / cols, i, r0 = y + 84;
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.good, "stroke-width": 4 }, g);
  txt(g, tr("calT", { M: mn(m, true), n: n }), x + 24, y + 54, { size: "label", fill: C.goodDark, maxw: w - 48 });
  for (i = 0; i < n; i++) {
    var cx = x + 20 + (i % cols) * cell, cy = r0 + Math.floor(i / cols) * (cell + 4);
    el("rect", { x: cx + 2, y: cy, width: cell - 4, height: cell - 2, rx: 9, fill: C.goodPale, stroke: C.good, "stroke-width": 2.5 }, g);
    txt(g, String(i + 1), cx + cell / 2, cy + cell / 2 + 10, { size: "micro", anchor: "middle", fill: C.goodDark });
  }
}
function dlLegend(g, x, y, w) {
  var i, lx = x + 22;
  for (i = 0; i < 2; i++) {
    var t = tr("city", { n: i + 1 });
    el("rect", { x: lx, y: y + 14, width: 26, height: 26, rx: 6, fill: CC[i], stroke: CS[i], "stroke-width": 2.5 }, g);
    txt(g, t, lx + 36, y + 39, { size: "micro", fill: C.ink }); lx += 36 + measure(t, T.micro) + 26;
  }
  return lx;
}
function dlTable(g, x, y, w, h, am, ac) {
  var hw = (w - 28) / 2, top = 62, pitch = (h - top - 14) / 6, hf, i;
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  dlLegend(g, x, y, w);
  txt(g, tr("hrs"), x + w - 20, y + 39, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft });
  for (hf = 0; hf < 2; hf++) {
    var hx = x + 14 + hf * (hw + 0);
    for (i = 0; i < 6; i++) {
      var m = hf * 6 + i, ry = y + top + i * pitch, c2 = hx + hw - 18, c1 = c2 - 86;
      if (m === am) el("rect", { x: hx + 4, y: ry + 3, width: hw - 8, height: pitch - 6, rx: 12, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g);
      txt(g, String(m + 1), hx + 18, ry + pitch / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft });
      txt(g, mn(m), hx + 62, ry + pitch / 2 + 11, { size: "micro", weight: m === am ? BOLD : REG, fill: C.ink, maxw: c1 - 60 - (hx + 62) });
      txt(g, String(HR[0][m]), c1, ry + pitch / 2 + 11, { size: "micro", weight: m === am && ac === 0 ? BOLD : REG, anchor: "end", fill: m === am && ac === 0 ? C.accentDark : C.ink });
      txt(g, String(HR[1][m]), c2, ry + pitch / 2 + 11, { size: "micro", weight: m === am && ac === 1 ? BOLD : REG, anchor: "end", fill: m === am && ac === 1 ? CS[1] : C.ink });
    }
  }
}
function dlChart(g, x, y, w, h, o) {
  var ty = y + 70, by = y + h - 52, s = (by - ty) / 25, px0 = x + 62, zone = 100, px1 = x + w - zone, sw = (px1 - px0 - 10) / 12, i, k, flash = o.flash;
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  dlLegend(g, x, y, w);
  txt(g, tr("hrsDay"), x + w - 18, y + 39, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft, maxw: Math.max(120, w - 340) });
  if (o.am >= 0) el("rect", { x: px0 + 5 + o.am * sw, y: ty - 4, width: sw, height: by - ty + 8, rx: 8, fill: C.accentPale }, g);
  for (k = 0; k <= 5; k++) {   /* 1 gridline = 5 hours */
    var yy = by - k * 5 * s;
    el("line", { x1: px0, y1: yy, x2: px1, y2: yy, stroke: k ? C.hair : C.pill, "stroke-width": k ? 2 : 3 }, g);
    txt(g, String(k * 5), px0 - 10, yy + 11, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft });
  }
  var y24 = by - 24 * s;
  el("line", { x1: px0, y1: y24, x2: px1 + zone - 22, y2: y24, stroke: flash ? C.coralDark : C.good, "stroke-width": flash ? 7 : 3, "stroke-dasharray": "12 9" }, g);
  var bx24 = px1 + 30;   /* the 24-hour bar beside the chart */
  el("rect", { x: bx24, y: y24, width: 48, height: 24 * s, rx: 6, fill: flash ? "#FFE9A8" : C.goodPale, stroke: flash ? C.coralDark : C.good, "stroke-width": flash ? 7 : 3 }, g);
  txt(g, "24", bx24 + 24, by - 14, { size: "micro", anchor: "middle", fill: C.goodDark });
  txt(g, tr("oneDay"), bx24 + 24, by + 36, { size: "micro", weight: REG, anchor: "middle", fill: C.goodDark });
  for (i = 0; i < 12; i++) txt(g, String(i + 1), px0 + 5 + (i + 0.5) * sw, by + 36, { size: "micro", weight: i === o.am ? BOLD : REG, anchor: "middle", fill: i === o.am ? C.accentDark : C.inkSoft });
  var bw2 = Math.min(28, sw * 0.42), liveTop = null;
  o.bars.forEach(function (b) {
    var cx = px0 + 5 + (b.m + 0.5) * sw, bx = b.c === 0 ? cx - bw2 - 1 : cx + 1, hh = Math.max(0, b.v * s);
    if (hh > 0) el("rect", { x: bx, y: by - hh, width: bw2, height: hh, rx: 4, fill: CC[b.c], stroke: CS[b.c], "stroke-width": 2.5, "stroke-dasharray": b.live ? "7 5" : null }, g);
    if (b.live) liveTop = { x: bx + bw2 / 2, y: by - hh };
  });
  if (o.circle) [0, 1].forEach(function (c) {   /* both cities' peaks circled */
    var m = topM(c, false), cx = px0 + 5 + (m + 0.5) * sw + (c === 0 ? -bw2 / 2 - 1 : bw2 / 2 + 1);
    el("circle", { cx: cx, cy: by - dly(c, m) * s, r: 30, fill: "none", stroke: C.coralDark, "stroke-width": 6 }, g);
  });
  if (liveTop && o.liveText) chip(g, clampN(liveTop.x, x + 90, px1 - 50), Math.max(y + 78, liveTop.y - 34), o.liveText, { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.ink });
}
function barsOf(r, id, w) {
  var out = [], i, m, c;
  if (r.kind === "all") {
    for (m = 0; m < 12; m++) for (c = 0; c < 2; c++) {
      if (id === "fill") { if (w.days[m]) out.push({ m: m, c: c, v: HR[c][m] / w.days[m] }); } else out.push({ m: m, c: c, v: dly(c, m) });
    }
  } else if (r.kind === "calc") {
    for (i = 0; i < S.i; i++) out.push({ m: CELLS[i][0], c: CELLS[i][1], v: dly(CELLS[i][1], CELLS[i][0]) });
    if (id === "calc") out.push({ m: r.m, c: r.c, v: typed(w), live: !S.closed });
    else if (id === "pickC") out.push({ m: r.m, c: r.c, v: dly(r.c, r.m) });
  }
  return out;
}
function dlHours(g, bw, bh, hours, live) {
  var x0 = 60, cw = (bw - 120) / 24, bY = 100, bH = 110, i; G = { x0: x0, cw: cw, barY: bY, barH: bH };
  txt(g, tr("dayBar"), x0, 76, { size: "label", fill: C.ink, maxw: bw - 120 });
  for (i = 0; i < 24; i++) {
    el("rect", { x: x0 + i * cw + 1.5, y: bY, width: cw - 3, height: bH, rx: 7, fill: i < hours ? CC[0] : "#EEF1F6", stroke: i < hours ? CS[0] : C.hair, "stroke-width": 2.5 }, g);
    txt(g, String(i + 1), x0 + (i + 0.5) * cw, bY + bH + 36, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
  }
  [6, 12, 18].forEach(function (q) { el("line", { x1: x0 + q * cw, y1: bY - 12, x2: x0 + q * cw, y2: bY + bH + 8, stroke: C.pill, "stroke-width": 4, "stroke-linecap": "round" }, g); });
  if (hours > 0) chip(g, clampN(x0 + hours * cw / 2, 160, bw - 160), bY + bH + 92, tr("hrsOf", { n: hours }), { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { txt: "", flash: 0, days: r.kind === "all" ? [0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0] : [], bad: [], hours: 0, drag: false }; },
  task: function (r, id) {
    if (id === "pickD") return tr("tPickD", { M: mn(r.m, true) });
    if (id === "calc") return tr(r.round1 ? "tCalcF" : "tCalc", slotsOf(r));
    if (id === "pickC") return tr("tCmp", { M: mn(r.m, true) });
    if (id === "hours") return tr("tHours");
    if (id === "pickF") return tr("tFrac");
    if (id === "fill") return tr("tFill");
    return tr(id === "pickP" ? "tPeak" : "tWhy");
  },
  say: function (r, id) { return tr({ pickD: "sD", calc: "sCalc", pickC: "sCmp", hours: "sHours", pickF: "sFrac", fill: "sFill", pickP: "sPeak", pickW: "sWhy" }[id]); },
  ready: function (r, id, w) {
    if (id === "calc") return w.txt !== "" && w.txt !== "." && !isNaN(parseFloat(w.txt));
    if (id === "hours") return w.hours > 0;
    if (id === "fill") return w.days.every(function (d) { return d > 0; });
    return true;
  },
  judge: function (r, id, w) {
    if (id === "calc") return tolOk(r, w) ? null : { v: w.txt };
    if (id === "hours") return w.hours === 18 ? null : { n: w.hours };
    if (id === "fill") { w.bad = []; w.days.forEach(function (d, m) { if (d !== MD[m]) w.bad.push(m); }); return w.bad.length ? { n: w.bad.length } : null; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "calc") w.txt = fmt(dly(r.c, r.m), 2);
    if (id === "hours") w.hours = 18;
    if (id === "fill") { w.days = MD.slice(); w.bad = []; }
  },
  pick: function (r, id) {
    if (id === "pickD") return { opts: [28, 30, 31].map(function (n) { return tr("nDays", { n: n }); }), ans: tr("nDays", { n: MD[r.m] }) };
    if (id === "pickC") return { opts: [tr("city", { n: 1 }), tr("city", { n: 2 }), tr("oEq")], ans: tr("city", { n: dly(0, r.m) > dly(1, r.m) ? 1 : 2 }) };
    if (id === "pickF") return { opts: ["1/4\u200B", "3/4\u200B", "2/3\u200B"], ans: "3/4\u200B" };   /* a zero-width mark keeps the shell from stacking them (its stacked numerator/denominator boxes touch) */
    if (id === "pickP") {
      var a = topM(0, false), b = topM(1, false);
      return { opts: [tr("oPk", { a: mn(b, true), b: mn(a, true) }), tr("oPk", { a: mn(a, true), b: mn(b, true) }), tr("oPk", { a: mn(a, true), b: mn(a, true) })], ans: tr("oPk", { a: mn(a, true), b: mn(b, true) }) };
    }
    return { opts: [tr("oHeq"), tr("oHsame"), tr("oHopp")], ans: tr("oHopp") };
  },
  truth: function (r) {
    if (r.kind === "calc") return fmt(dly(r.c, r.m), 2);
    if (r.kind === "frac") return "3/4";
    return tr("oPk", { a: mn(topM(0, false), true), b: mn(topM(1, false), true) });
  },
  msg: function (r, id, kind, j) {
    var sl = slotsOf(r);
    if (id === "pickD") return kind === "miss" ? tr("mD") : tr("rD", sl);
    if (id === "calc") return kind === "right" ? tr("rCalc", sl) : kind === "ans" ? tr("aCalc", sl) : tr("mCalc", { v: j ? j.v : "", T: sl.T, d: sl.d });
    if (id === "pickC") { var n = dly(0, r.m) > dly(1, r.m) ? 1 : 2; return kind === "right" ? tr("rCmp", { n: n, M: sl.M }) : kind === "ans" ? tr("aCmp", { n: n }) : tr("mCmp"); }
    if (id === "hours") return kind === "right" ? tr("rHours") : kind === "ans" ? tr("aHours") : tr("mHours", { n: j ? j.n : 0 });
    if (id === "pickF") return kind === "right" ? tr("rFrac") : kind === "ans" ? tr("aFrac") : tr("mFrac");
    if (id === "fill") return kind === "right" ? tr("rFill") : kind === "ans" ? tr("aFill") : tr("mFill", { n: j ? j.n : 0 });
    if (id === "pickP") return kind === "right" || kind === "ans" ? (kind === "right" ? tr("rPeak", { a: mn(topM(0, false), true), b: mn(topM(1, false), true) }) : tr("aPeak")) : tr("mPeak");
    return kind === "right" ? tr("rWhy") : kind === "ans" ? tr("aWhy") : tr("mWhy");
  },
  hints: function (r, id) {
    var sl = slotsOf(r);
    if (id === "pickD") return [tr("hD1"), tr("hD2"), tr("hD3")];
    if (id === "calc") return [tr("hD1"), tr("hC2"), tr("hC3", sl)];
    if (id === "pickC") return [tr("hP1"), tr("hP2"), tr("hP3", { a: fmt(dly(0, r.m), 1), b: fmt(dly(1, r.m), 1) })];
    if (id === "hours") return [tr("hH1"), tr("hH2"), tr("hH3")];
    if (id === "pickF") return [tr("hF1"), tr("hF2"), tr("hF3")];
    if (id === "fill") return [tr("hD2"), tr("hL2"), tr("hD3")];
    if (id === "pickP") return [tr("hK1"), tr("hK2"), tr("hK3")];
    return [tr("hW1"), tr("hW2"), tr("hW3")];
  },
  working: function (r) {
    if (r.kind === "calc") return [tr("wDiv", slotsOf(r)), tr("wMax")];
    if (r.kind === "frac") return [tr("wFrac1"), tr("wFrac2")];
    return [tr("wPk1", { a: mn(topM(0, false), true), b: mn(topM(0, true), true) }), tr("wPk2", { a: mn(topM(1, false), true), b: mn(topM(1, true), true) }), tr("wPk3")];
  },
  snap: function (r, w, id) {
    var o = { round: r.kind, dailyCity1: [], dailyCity2: [], daysInMonths: MD.slice() };
    if (r.kind === "calc") {
      o.month = r.m + 1; o.city = r.c + 1; o.monthlyTotal = HR[r.c][r.m]; o.days = MD[r.m]; o.typedValue = w.txt;
      CELLS.forEach(function (c, i) { if (i < S.i || (i === S.i && S.closed)) (c[1] ? o.dailyCity2 : o.dailyCity1).push({ month: c[0] + 1, value: +fmt(dly(c[1], c[0]), 2) }); });
    }
    if (r.kind === "frac") o.hoursShaded = w.hours;
    if (r.kind === "all") { o.daysSet = w.days.slice(); o.peakCity1 = topM(0, false) + 1; o.peakCity2 = topM(1, false) + 1; }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "calc") w.txt = fmt(dly(r.c, r.m), 2);
    if (id === "hours") w.hours = 18;
    if (id === "fill") w.days = MD.slice();
  },
  wrong: function (r, id, w) {
    if (id === "calc") { var t = dly(r.c, r.m); w.txt = fmt(t > 12 ? t - 4 : t + 4, 1); }
    if (id === "hours") w.hours = 12;
    if (id === "fill") w.days = MD.map(function (d) { return d === 31 ? 30 : 31; });
  },
  introArt: function (g, x, y, w, h) {
    var i; for (i = 0; i < 6; i++) { var bh = 30 + i * 30; el("rect", { x: x + 60 + i * 70, y: y + h - 40 - bh, width: 40, height: bh, rx: 6, fill: CC[i % 2] }, g); }
  },
  pointer: function (kind, x, y, name) {
    var w = S.w; if (stepId() !== "hours") return;
    if (kind === "down" && name === "hr") w.drag = true;
    else if (kind === "move" && w.drag) setHours((x - G.x0) / G.cw);
    else if (kind === "up" || kind === "cancel") {
      if (kind === "up" && !w.drag && name === "" && y > G.barY - 30 && y < G.barY + G.barH + 40 && x > G.x0 && x < G.x0 + 24 * G.cw) { var k = Math.ceil((x - G.x0) / G.cw); setHours(k === w.hours ? k - 1 : k); }
      w.drag = false;
    }
  },
  geo: function () { return { x0: G.x0, cw: G.cw, barY: G.barY, barH: G.barH, hours: S.w.hours, txt: S.w.txt, days: S.w.days }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), tries = S.tries[id] || 0, ix = 44, iy = 42, iw = bw - 88, ih = bh - 84, flash = now() - (w.flash || 0) < 1700, i, o;
    if (id === "pickD") {
      var tw = 720, ac = r.c;
      if (tries) dlCalendar(g, ix, iy, tw, ih, r.m, MD[r.m]); else dlTable(g, ix, iy, tw, ih, r.m, ac);   /* a miss shows the month's calendar, days counted, in place of the table */
      var cx = ix + tw + 24, cwid = bw - 44 - cx;
      o = grp(g, {}); el("rect", { x: cx, y: iy, width: cwid, height: ih, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, o);
      txt(o, mn(r.m), cx + cwid / 2, iy + 70, { size: "prompt", anchor: "middle", fill: C.ink, maxw: cwid - 24 });
      el("rect", { x: cx + 24, y: iy + 104, width: 26, height: 26, rx: 6, fill: CC[ac], stroke: CS[ac], "stroke-width": 2.5 }, o);
      txt(o, tr("city", { n: ac + 1 }), cx + 62, iy + 128, { size: "micro", fill: C.ink, maxw: cwid - 90 });
      txt(o, String(HR[ac][r.m]), cx + cwid / 2, iy + 214, { size: "xl", anchor: "middle", fill: C.accentDark });
      txt(o, tr("hrs"), cx + cwid / 2, iy + 282, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
      txt(o, tr("divDays", { d: "?" }), cx + cwid / 2, iy + 350, { size: "label", anchor: "middle", fill: C.ink, maxw: cwid - 24 });
    } else if (id === "calc") {
      var lw = 372, kx = bw - 44 - 336, cx2 = ix + lw + 24, f = clampN(ih / 430, 0.8, 1), sl = slotsOf(r), ac2 = r.c;
      el("rect", { x: ix, y: iy, width: lw, height: ih, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, mn(r.m, true), ix + 24, iy + 56 * f, { size: "prompt", fill: C.ink, maxw: lw - 48 });
      el("rect", { x: ix + 24, y: iy + 78 * f, width: 26, height: 26, rx: 6, fill: CC[ac2], stroke: CS[ac2], "stroke-width": 2.5 }, g);
      txt(g, tr("city", { n: ac2 + 1 }), ix + 62, iy + 102 * f, { size: "micro", fill: C.ink, maxw: lw - 90 });
      txt(g, HR[ac2][r.m] + " " + tr("hrs"), ix + 24, iy + 162 * f, { size: "prompt", fill: C.accentDark, maxw: lw - 48 });
      txt(g, tr("divDays", { d: MD[r.m] }), ix + 24, iy + 212 * f, { size: "prompt", fill: C.ink, maxw: lw - 48 });
      el("line", { x1: ix + 24, y1: iy + 236 * f, x2: ix + lw - 24, y2: iy + 236 * f, stroke: C.pill, "stroke-width": 4, "stroke-linecap": "round" }, g);
      el("rect", { x: ix + 24, y: iy + 256 * f, width: lw - 48, height: 88, rx: 16, fill: flash ? "#FFE9A8" : C.warmPale, stroke: flash ? C.coralDark : C.warm, "stroke-width": 3 }, g);
      txt(g, w.txt === "" ? "?" : w.txt, ix + lw / 2, iy + 256 * f + 62, { size: "xl", anchor: "middle", fill: w.txt === "" ? C.inkSoft : C.ink, maxw: lw - 80, sizes: ["xl", "prompt"] });
      txt(g, tr("hrsDay"), ix + 24, iy + 396 * f, { size: "micro", weight: REG, fill: C.inkSoft, maxw: lw - 48 });
      dlChart(g, cx2, iy, kx - 24 - cx2, ih, { bars: barsOf(r, id, w), am: r.m, flash: flash, liveText: w.txt, circle: false });
      var rows = [["7", "8", "9"], ["4", "5", "6"], ["1", "2", "3"], [".", "0", "B"]], ky = (bh - 440) / 2;
      rows.forEach(function (rw, ri) {
        rw.forEach(function (ch, ci) {
          var bx = kx + ci * 116, bg = bbtn(g, "k" + ch, ch === "B" ? "backspace" : "key " + ch, bx, ky + ri * 112, 104, 104, ch === "B" ? null : ch, function () { keyIn(ch); }, { kind: "ghost", size: "prompt", disabled: S.closed });
          if (ch === "B") {
            var mx = bx + 52, my = ky + ri * 112 + 52;
            el("path", { d: "M" + (mx + 22) + " " + my + " H" + (mx - 22) + " M" + (mx - 22) + " " + my + " l16 -16 M" + (mx - 22) + " " + my + " l16 16", fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, bg);
          }
        });
      });
    } else if (id === "hours" || id === "pickF") {
      var hrs = id === "hours" ? w.hours : 18;
      dlHours(g, bw, bh, hrs, id === "hours");
      if (id === "hours") {
        stepper(g, "hrs", (bw - 520) / 2, bh - 40 - 104, 520, 104, hrs + " " + tr("hrs"), function () { setHours(w.hours - 1); }, function () { setHours(w.hours + 1); }, { off: S.closed, minusOff: hrs <= 0, plusOff: hrs >= 24 });
        if (!S.closed) { var hg = grp(g, { "data-drag": "hr" }); el("circle", { cx: G.x0 + hrs * G.cw, cy: G.barY + G.barH / 2, r: 40, fill: "transparent" }, hg); el("circle", { cx: G.x0 + hrs * G.cw, cy: G.barY + G.barH / 2, r: 20, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, hg); }
      }
    } else if (id === "fill") {
      var cw2 = 250, ky2 = (bh - 440) / 2, chx = ix + 3 * cw2 + 2 * 10 + 24, shown = tries > 0 && w.bad.length && !S.closed;
      for (i = 0; i < 12; i++) (function (m) {
        var bx = ix + (m % 3) * (cw2 + 10), by2 = ky2 + Math.floor(m / 3) * 112, d = w.days[m], isBad = tries > 0 && w.bad.indexOf(m) >= 0 && !S.closed;
        var b = bbtn(g, "mo" + m, mn(m, true), bx, by2, cw2, 104, null, function () { cycleDays(m); }, { kind: isBad ? "warm" : "ghost", size: "prompt", disabled: S.closed, r: 22 });
        txt(b, String(m + 1) + " " + mn(m), bx + 16, by2 + 46, { size: "micro", fill: C.ink, maxw: 150 });
        txt(b, d ? tr("nDays", { n: "" }).replace(/\s+$/, "") : "", bx + 16, by2 + 88, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 120 });
        txt(b, d ? String(d) : "?", bx + cw2 - 18, by2 + 68, { size: "xl", anchor: "end", fill: d ? C.accentDark : C.inkSoft });
      })(i);
      if (shown) dlCalendar(g, chx, iy, bw - 44 - chx, ih, w.bad[0], MD[w.bad[0]]); else dlChart(g, chx, iy, bw - 44 - chx, ih, { bars: barsOf(r, id, w), am: -1, flash: false, circle: false });
    } else {   /* pickC, pickP, pickW: the chart, large */
      dlChart(g, ix, iy, iw, ih, { bars: barsOf(r, id, w), am: r.kind === "calc" ? r.m : -1, flash: false, circle: id === "pickW" || (id === "pickP" && (tries > 0 || S.closed)) });
    }
  },
  pillKeys: { sD: 0, sCalc: 0, sCmp: 0, sHours: 0, sFrac: 0, sFill: 0, sPeak: 0, sWhy: 0,
    rD: { M: "ફેબ્રુઆરી", n: 28 }, mD: 0, rCalc: { T: 564, d: 30, v: "18.88" }, mCalc: { v: "18.88", T: 564, d: 30 }, aCalc: { T: 564, d: 30, v: "18.88" }, mOver: 0, mLong: 0, mDot: 0,
    rCmp: { n: 1, M: "ફેબ્રુઆરી" }, mCmp: 0, aCmp: { n: 1 }, rHours: 0, mHours: { n: 24 }, aHours: 0, rFrac: 0, mFrac: 0, aFrac: 0, rFill: 0, mFill: { n: 12 }, aFill: 0,
    rPeak: { a: "જૂન", b: "ડિસેમ્બર" }, mPeak: 0, aPeak: 0, rWhy: 0, mWhy: 0, aWhy: 0,
    hD1: 0, hD2: 0, hD3: 0, hC2: 0, hC3: { T: 564, d: 30 }, hP1: 0, hP2: 0, hP3: { a: "18.8", b: "9.2" }, hH1: 0, hH2: 0, hH3: 0, hF1: 0, hF2: 0, hF3: 0, hL2: 0, hK1: 0, hK2: 0, hK3: 0, hW1: 0, hW2: 0, hW3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "monthly_to_daily_daylight_converter" });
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
