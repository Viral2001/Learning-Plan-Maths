// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch2_viral_newtools/class8_ch2_power_line_walker.html ("Power Line Walker", M4.S18.T18.C117.2D1; the HTML's own id was class8_ch2_power_line_walker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S18.T18.C117.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Power Line Walker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Power Line Walker"></svg>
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
/* Power Line Walker · M4.S18.T18.C117.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 14 Area.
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
var TOOL_ID = "M4.S18.T18.C117.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Power Line Walker
// KEY: power_line_walker
// PICS: hero_walker

/* NCERT Ganita Prakash Grade 8 ch 2 "Power Play" (plan v34, slot C93): the power line.
   Learning object: a WIRE with a hanging tag for every power from base^-4 to base^7 and a TOKEN that walks it. Each step up multiplies by the base, each step
   down divides by it, so multiplying powers adds exponents, dividing subtracts them, and the gap between two stops says how many times larger one is.
   The child predicts the landing stop, walks the token one counted step at a time, reads the landing as a number, then measures a gap. */
Object.assign(STR, {
  title: ["Power Line Walker", "घात रेखा पर चलो", "ઘાત રેખા પર ચાલો"],
  blurb: ["Walk the token along the power line. Up is ×, down is ÷.", "टोकन को घात रेखा पर चलाओ। ऊपर ×, नीचे ÷।", "ટોકનને ઘાત રેખા પર ચલાવો. ઉપર ×, નીચે ÷."],
  finishTitle: ["Powers walked along the power line", "घात रेखा पर चलकर घातें समझीं", "ઘાત રેખા પર ચાલીને ઘાતો સમજ્યા"],
  sStart: ["Start", "शुरू", "શરૂ"], sNow: ["Now", "अभी", "હવે"],
  stepsUp: ["Steps up: {n}", "ऊपर कदम: {n}", "ઉપર પગલાં: {n}"], stepsDown: ["Steps down: {n}", "नीचे कदम: {n}", "નીચે પગલાં: {n}"], stepsNone: ["Steps: 0", "कदम: 0", "પગલાં: 0"],
  mulW: ["multiply", "गुणा करो", "ગુણાકાર કરો"], divW: ["divide", "भाग दो", "ભાગ કરો"], cardGap: ["times larger?", "कितना गुना बड़ा?", "કેટલા ગણો મોટો?"],
  baseN: ["Base {b}", "आधार {b}", "આધાર {b}"], timesW: ["times larger", "गुना बड़ा", "ગણો મોટો"], landedOn: ["The token landed on", "टोकन यहाँ रुका", "ટોકન અહીં અટક્યો"],
  /* the task card */
  tMul: ["Start at {s} and multiply by {k}. Where does the token land?", "{s} से शुरू करो और {k} से गुणा करो। टोकन कहाँ रुकेगा?", "{s} થી શરૂ કરો અને {k} વડે ગુણો. ટોકન ક્યાં અટકશે?"],
  tDiv: ["Start at {s} and divide by {k}. Where does the token land?", "{s} से शुरू करो और {k} से भाग दो। टोकन कहाँ रुकेगा?", "{s} થી શરૂ કરો અને {k} વડે ભાગો. ટોકન ક્યાં અટકશે?"],
  tDivB: ["On the power line of {b}, start at {s} and divide by {k}. Where does it land?", "{b} की घात रेखा पर {s} से शुरू करो और {k} से भाग दो। टोकन कहाँ रुकेगा?", "{b} ની ઘાત રેખા પર {s} થી શરૂ કરો અને {k} વડે ભાગો. ટોકન ક્યાં અટકશે?"],
  tWalk: ["Walk the token with the step buttons. Count the steps.", "कदम बटनों से टोकन चलाओ। कदम गिनो।", "પગલાં બટનોથી ટોકન ચલાવો. પગલાં ગણો."],
  tWalkG: ["How many times larger is {b} than {a}? First walk from {a} to {b}.", "{b}, {a} से कितना गुना बड़ा है? पहले {a} से {b} तक चलो।", "{b}, {a} કરતાં કેટલા ગણો મોટો છે? પહેલાં {a} થી {b} સુધી ચાલો."],
  tPickN: ["The token landed on {p}. What number is {p}?", "टोकन {p} पर रुका। {p} कौन-सी संख्या है?", "ટોકન {p} પર અટક્યો. {p} કઈ સંખ્યા છે?"],
  tPickG: ["How many stops apart are {a} and {b}?", "{a} और {b} में कितने पड़ाव का अंतर है?", "{a} અને {b} વચ્ચે કેટલા સ્ટોપનું અંતર છે?"],
  tTimes: ["So how many times larger is {b} than {a}? Type it.", "तो {b}, {a} से कितना गुना बड़ा है? लिखो।", "તો {b}, {a} કરતાં કેટલા ગણો મોટો છે? લખો."],
  /* the message pill: what to do (<= 44 characters in every language) */
  sPred: ["Tap the stop where the token will land.", "टोकन जहाँ रुकेगा, उस पड़ाव को दबाओ।", "ટોકન જ્યાં અટકશે તે સ્ટોપ દબાવો."],
  sPredB: ["Tap Base {b} first. Then pick the stop.", "पहले आधार {b} दबाओ। फिर पड़ाव चुनो।", "પહેલાં આધાર {b} દબાવો. પછી સ્ટોપ પસંદ કરો."],
  sWalk: ["Press × or ÷ to walk. Count the steps.", "चलने के लिए × या ÷ दबाओ। कदम गिनो।", "ચાલવા × કે ÷ દબાવો. પગલાં ગણો."],
  sPickN: ["Pick the number for that stop.", "उस पड़ाव की संख्या चुनो।", "તે સ્ટોપની સંખ્યા પસંદ કરો."],
  sPickG: ["Pick the number of stops apart.", "पड़ावों का अंतर चुनो।", "સ્ટોપનું અંતર પસંદ કરો."],
  sTimes: ["Type how many times larger.", "लिखो कि कितना गुना बड़ा है।", "કેટલા ગણો મોટો છે તે લખો."],
  rPred: ["Good guess! Now walk and check it.", "बढ़िया अनुमान! अब चलकर जाँचो।", "સરસ અંદાજ! હવે ચાલીને ચકાસો."],
  rWalkU: ["{n} steps up: {p} = {v}", "{n} कदम ऊपर: {p} = {v}", "{n} પગલાં ઉપર: {p} = {v}"],
  rWalkD: ["{n} steps down: {p} = {v}", "{n} कदम नीचे: {p} = {v}", "{n} પગલાં નીચે: {p} = {v}"],
  rPickN: ["Right! {p} = {v}.", "सही! {p} = {v}।", "સાચું! {p} = {v}."],
  rPickG: ["Yes! {n} stops apart.", "हाँ! {n} पड़ाव का अंतर।", "હા! {n} સ્ટોપનું અંતર."],
  rTimes: ["Yes! {v} times larger.", "हाँ! {v} गुना बड़ा।", "હા! {v} ગણો મોટો."],
  mProd: ["Not {p}! {a} × {b} = {c}.", "{p} नहीं! {a} × {b} = {c}।", "{p} નહીં! {a} × {b} = {c}."],
  mDirU: ["× moves the token up the line.", "× से टोकन ऊपर जाता है।", "× થી ટોકન ઉપર જાય છે."],
  mDirD: ["÷ moves the token down the line.", "÷ से टोकन नीचे जाता है।", "÷ થી ટોકન નીચે જાય છે."],
  mUpBig: ["To get larger, walk up the line.", "बड़ी घात के लिए ऊपर चलो।", "મોટી ઘાત માટે ઉપર ચાલો."],
  mCount: ["Count {k} steps from the start stop.", "शुरू के पड़ाव से {k} कदम गिनो।", "શરૂના સ્ટોપથી {k} પગલાં ગણો."],
  mRevM: ["{a} ÷ {b} is more than 1.", "{a} ÷ {b}, 1 से बड़ा है।", "{a} ÷ {b}, 1 કરતાં મોટું છે."],
  mRevL: ["{a} ÷ {b} is less than 1.", "{a} ÷ {b}, 1 से छोटा है।", "{a} ÷ {b}, 1 કરતાં નાનું છે."],
  mWalkN: ["You walked {n} steps. Need {k}.", "तुम {n} कदम चले। {k} चाहिए।", "તમે {n} પગલાં ચાલ્યા. {k} જોઈએ."],
  mEnd: ["That is the end of the line.", "यह रेखा का अंत है।", "આ રેખાનો છેડો છે."],
  mBase: ["Tap Base {b} to rebuild the line.", "रेखा बनाने के लिए आधार {b} दबाओ।", "રેખા બનાવવા આધાર {b} દબાવો."],
  mWhyP: ["That is {p}. The token is on {q}.", "यह {p} है। टोकन {q} पर है।", "આ {p} છે. ટોકન {q} પર છે."],
  mWhyE: ["That is the exponent. Work out {p}.", "यह घातांक है। {p} निकालो।", "આ ઘાતાંક છે. {p} શોધો."],
  mWhyN: ["A negative power gives a fraction.", "ऋणात्मक घात भिन्न देती है।", "ઋણ ઘાત અપૂર્ણાંક આપે છે."],
  mWhyG: ["Not yet. Stop 0 is 1; count from there.", "अभी नहीं। पड़ाव 0 है 1; वहीं से गिनो।", "હજી નહીં. સ્ટોપ 0 એટલે 1; ત્યાંથી ગણો."],
  mGapAdd: ["Stops apart: subtract the exponents.", "पड़ावों का अंतर: घातांक घटाओ।", "સ્ટોપનું અંતર: ઘાતાંક બાદ કરો."],
  mGapG: ["Count the numbered steps on the line.", "रेखा पर क्रमांक वाले कदम गिनो।", "રેખા પર ક્રમાંકવાળાં પગલાં ગણો."],
  mTStops: ["{n} is the stops. How many times?", "{n} पड़ाव हैं। कितना गुना?", "{n} સ્ટોપ છે. કેટલા ગણો?"],
  mTChk: ["Check: {a} ÷ {b} = ?", "जाँचो: {a} ÷ {b} = ?", "ચકાસો: {a} ÷ {b} = ?"],
  aPred: ["The token lands on {p}.", "टोकन {p} पर रुकता है।", "ટોકન {p} પર અટકે છે."],
  aWalk: ["Here it lands: {p} = {v}.", "यहाँ रुका: {p} = {v}।", "અહીં અટક્યો: {p} = {v}."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में है।", "જવાબ લીલા રંગમાં છે."],
  aTimes: ["It is {v} times larger.", "यह {v} गुना बड़ा है।", "આ {v} ગણો મોટો છે."],
  /* hints: three rungs, orienting -> strategic -> specific */
  hP1: ["Find the start stop. Is it × or ÷ ?", "शुरू का पड़ाव देखो। × है या ÷ ?", "શરૂનો સ્ટોપ જુઓ. × છે કે ÷ ?"],
  hP1B: ["Tap Base {b}, then find the start stop.", "आधार {b} दबाओ, फिर शुरू का पड़ाव देखो।", "આધાર {b} દબાવો, પછી શરૂનો સ્ટોપ જુઓ."],
  hP2: ["× moves the token up, ÷ moves it down.", "× से टोकन ऊपर, ÷ से नीचे जाता है।", "× થી ટોકન ઉપર, ÷ થી નીચે જાય છે."],
  hP3: ["Count {k} steps from the card's power.", "कार्ड की घात जितने {k} कदम गिनो।", "કાર્ડની ઘાત જેટલા {k} પગલાં ગણો."],
  hW1: ["× is a step up. ÷ is a step down.", "× एक कदम ऊपर, ÷ एक कदम नीचे।", "× એક પગલું ઉપર, ÷ એક પગલું નીચે."],
  hW2: ["One press is one stop, × or ÷ {b}.", "एक दबाव = एक पड़ाव, × या ÷ {b}।", "એક દબાવ = એક સ્ટોપ, × કે ÷ {b}."],
  hW3U: ["Take exactly {k} steps up.", "ठीक {k} कदम ऊपर चलो।", "બરાબર {k} પગલાં ઉપર ચાલો."],
  hW3D: ["Take exactly {k} steps down.", "ठीक {k} कदम नीचे चलो।", "બરાબર {k} પગલાં નીચે ચાલો."],
  hN1: ["Look at the power the token is on.", "देखो टोकन किस घात पर है।", "જુઓ ટોકન કઈ ઘાત પર છે."],
  hN2: ["Stop 0 is 1. Each step up is × {b}.", "पड़ाव 0 है 1। हर कदम ऊपर × {b}।", "સ્ટોપ 0 એટલે 1. દરેક પગલું ઉપર × {b}."],
  hN3U: ["From 1, go {e} steps up, × {b} each.", "1 से {e} कदम ऊपर, हर बार × {b}।", "1 થી {e} પગલાં ઉપર, દર વખતે × {b}."],
  hN3D: ["From 1, go {e} steps down, ÷ {b} each.", "1 से {e} कदम नीचे, हर बार ÷ {b}।", "1 થી {e} પગલાં નીચે, દર વખતે ÷ {b}."],
  hG1: ["Find the two stops on the line.", "रेखा पर दोनों पड़ाव ढूँढो।", "રેખા પર બંને સ્ટોપ શોધો."],
  hG2: ["Count the steps between them.", "उनके बीच के कदम गिनो।", "તેમની વચ્ચેનાં પગલાં ગણો."],
  hG3: ["Bigger exponent minus smaller exponent.", "बड़ा घातांक − छोटा घातांक।", "મોટો ઘાતાંક − નાનો ઘાતાંક."],
  hT1: ["One step up multiplies by {b}.", "एक कदम ऊपर यानी × {b}।", "એક પગલું ઉપર એટલે × {b}."],
  hT2: ["{n} steps up multiplies by {p}.", "{n} कदम ऊपर यानी × {p}।", "{n} પગલાં ઉપર એટલે × {p}."],
  hT3: ["Or divide the numbers: {a} ÷ {b}.", "या संख्याएँ भाग दो: {a} ÷ {b}।", "અથવા સંખ્યાઓ ભાગો: {a} ÷ {b}."],
  /* the working shown in the hint card */
  wMulB: ["Add the exponents: {x} + {y} = {z}, so {p}.", "घातांक जोड़ो: {x} + {y} = {z}, इसलिए {p}।", "ઘાતાંક ઉમેરો: {x} + {y} = {z}, તેથી {p}."],
  wDivB: ["Subtract the exponents: {x} − {y} = {z}, so {p}.", "घातांक घटाओ: {x} − {y} = {z}, इसलिए {p}।", "ઘાતાંક બાદ કરો: {x} − {y} = {z}, તેથી {p}."],
  wGapB: ["{x} − {y} = {z} stops apart, so {p} = {v} times.", "{x} − {y} = {z} पड़ाव का अंतर, इसलिए {p} = {v} गुना।", "{x} − {y} = {z} સ્ટોપનું અંતર, તેથી {p} = {v} ગણો."],
  stU: ["× {b}", "× {b}", "× {b}"], stD: ["÷ {b}", "÷ {b}", "÷ {b}"]
});

var EMIN = -4, EMAX = 7, HOP_MS = 360, SUPD = "⁰¹²³⁴⁵⁶⁷⁸⁹", MINUS = "−";
var RR = [
  { kind: "mul", b: 4, b0: 4, start: 3, k: 2, land: 5, steps: ["predict", "walk", "pickNum"], opts: ["4096", "1024", "20"], why: ["P", "", "G"] },
  { kind: "div", b: 4, b0: 4, start: 6, k: 4, land: 2, steps: ["predict", "walk", "pickNum"], opts: ["2", "16", "8"], why: ["E", "", "G"] },
  { kind: "div", b: 4, b0: 4, start: 2, k: 5, land: -3, steps: ["predict", "walk", "pickNum"], opts: [MINUS + "64", "64", "1/64"], why: ["N", "N", ""] },
  { kind: "div", b: 3, b0: 4, start: 5, k: 7, land: -2, steps: ["predict", "walk", "pickNum"], opts: ["1/6", "1/9", MINUS + "9"], why: ["G", "", "N"] },
  { kind: "gap", b: 4, b0: 4, lo: 3, hi: 7, steps: ["walk", "pickGap", "times"], opts: ["10", "4", "21"], why: ["A", "", "A"] },
  { kind: "gap", b: 4, b0: 4, lo: -2, hi: 1, steps: ["walk", "pickGap", "times"], opts: ["2", "3", MINUS + "1"], why: ["G", "", "A"] }
];

/* ---- numbers, exactly (small integers: every value here is far below 2^53) ---- */
function pwr(b, k) { var v = 1, i; for (i = 0; i < k; i++) v *= b; return v; }
function valStr(b, e) { return e >= 0 ? String(pwr(b, e)) : "1/" + pwr(b, -e); }
function supOf(e) { return (e < 0 ? MINUS : "") + Math.abs(e); }
function supSz(size) { return Math.max(28, Math.round(size * 0.62)); }
function sups(e) { return (e < 0 ? "⁻" : "") + String(Math.abs(e)).split("").map(function (c) { return SUPD.charAt(+c); }).join(""); }
function pw(b, e) { return e === 1 ? String(b) : b + sups(e); }   /* plain-text power: 4³ */
function startOf(r) { return r.kind === "gap" ? r.lo : r.start; }
function targetOf(r) { return r.kind === "gap" ? r.hi : r.land; }
function gapAns(r) { return pwr(r.b, r.hi - r.lo); }
function isFrac(s) { return s.indexOf("/") > 0; }
function fracDisp(s) { return s.replace("/", "\u2044"); }   /* one-line "1⁄64" for the answer buttons */
function fracStk(g, s, cx, cy, fs, fill) {   /* a stacked fraction whose two lines are far enough apart never to touch (the line box is 1.31 em tall); cy = the bar */
  var p = s.split("/"), nb = cy - 0.26 * fs, db = nb + 1.25 * fs, tw = Math.max(measure(p[0], fs), measure(p[1], fs)) + 14;
  txt(g, p[0], cx, nb, { anchor: "middle", fill: fill }).setAttribute("font-size", fs);
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3, fs * 0.07), "stroke-linecap": "round" }, g);
  txt(g, p[1], cx, db, { anchor: "middle", fill: fill }).setAttribute("font-size", fs);
  return tw;
}

/* ---- drawing: a power is a base with a raised exponent (never "^"); runs mix text, powers and gaps ---- */
function powTxt(g, b, e, x, y, size, anchor, fill) {
  var es = supSz(size), bs = String(b), xs = supOf(e), bwid = measure(bs, size), ewid = measure(xs, es), tot = bwid + 2 + ewid;
  var x0 = anchor === "middle" ? x - tot / 2 : anchor === "end" ? x - tot : x;
  txt(g, bs, x0, y, { fill: fill }).setAttribute("font-size", size);
  txt(g, xs, x0 + bwid + 2, y - size * 0.45, { fill: fill }).setAttribute("font-size", es);
  return tot;
}
function runsW(list, size) {
  return list.reduce(function (a, q) { return a + (typeof q === "string" ? measure(q, size) : typeof q === "number" ? q : measure(String(q[0]), size) + 2 + measure(supOf(q[1]), supSz(size))); }, 0);
}
function runsDraw(g, list, x, y, size, fill) {
  list.forEach(function (q) {
    if (typeof q === "string") { txt(g, q, x, y, { fill: fill }).setAttribute("font-size", size); x += measure(q, size); }
    else if (typeof q === "number") x += q;
    else x += powTxt(g, q[0], q[1], x, y, size, "start", fill);
  });
  return x;
}
function tagChip(g, x, ym, list, o) {   /* a readout chip, left edge at x; returns the right edge */
  o = o || {}; var size = 31, pad = 34, h = 52, dot = o.dot ? 28 : 0, w = runsW(list, size) + pad + dot;
  el("rect", { x: x, y: ym - h / 2, width: w, height: h, rx: h / 2, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g);
  if (o.dot) el("circle", { cx: x + pad / 2 + 9, cy: ym, r: 9, fill: o.dot }, g);
  runsDraw(g, list, x + pad / 2 + dot, ym + size * 0.35, size, o.ink || C.ink);
  return x + w;
}
function fitNum(g, s, cx, y, maxw, size, fill) {   /* a number on one line, its type stepped down to fit the tag */
  var sz = size; while (sz > 28 && measure(s, sz) > maxw) sz--;
  txt(g, s, cx, y, { anchor: "middle", fill: fill }).setAttribute("font-size", sz);
}
function curHop(w) {
  if (!w.t0) return { e: w.pos, t: 1 };
  var t = (now() - w.t0) / HOP_MS; if (t >= 1) return { e: w.pos, t: 1 };
  return { e: w.from + (w.pos - w.from) * ease(t), t: t };
}
var G = {};
function lay(bw, bh) {
  var L = { bw: bw, bh: bh, x0: 44, x1: bw - 44 };
  L.slot = (L.x1 - L.x0) / 12; L.ctrlY = bh - 38 - 104;
  L.cardH = clampN(L.ctrlY - 226, 112, 150); L.cardsY = L.ctrlY - 14 - L.cardH;
  L.full = { railY: L.cardsY - 8 }; L.compact = { railY: 100 + (bh >= 500 ? 112 : 90) };
  [L.full, L.compact].forEach(function (K) {
    K.lane = K.railY - 100; K.trad = clampN(Math.round(K.lane * 0.24), 24, 32); K.hh = clampN(Math.round(K.lane * 0.40), 28, 54);
    K.tokY = K.railY - 8 - K.trad; K.flagH = 2 * K.trad + 26;
  });
  return L;
}
function sx(L, e) { return L.x0 + (e - EMIN + 0.5) * L.slot; }

function drawWalker(g, x, y, rad, hopT) {
  var sq = 1 + 0.06 * Math.sin(hopT * Math.PI);
  el("ellipse", { cx: x, cy: y + rad + 6, rx: rad * 0.8, ry: 5, fill: "#1D2330", "fill-opacity": 0.14 }, g);
  el("circle", { cx: x, cy: y, r: rad * sq, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, g);
  el("circle", { cx: x - rad * 0.34, cy: y - rad * 0.14, r: rad * 0.2, fill: "#fff" }, g);
  el("circle", { cx: x + rad * 0.34, cy: y - rad * 0.14, r: rad * 0.2, fill: "#fff" }, g);
  el("circle", { cx: x - rad * 0.3, cy: y - rad * 0.12, r: rad * 0.09, fill: C.ink }, g);
  el("circle", { cx: x + rad * 0.38, cy: y - rad * 0.12, r: rad * 0.09, fill: C.ink }, g);
  el("path", { d: "M" + (x - rad * 0.3) + " " + (y + rad * 0.3) + " Q" + x + " " + (y + rad * 0.62) + " " + (x + rad * 0.3) + " " + (y + rad * 0.3), fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, g);
}
function flagAt(g, x, railY, h, col) {
  var top = railY - 8 - h;
  el("line", { x1: x, y1: railY - 6, x2: x, y2: top, stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
  el("path", { d: "M" + x + " " + top + " l40 12 l-40 12 Z", fill: col }, g);
}
function railDraw(g, L, K) {
  el("rect", { x: L.x0 - 14, y: K.railY - 5, width: L.x1 - L.x0 + 28, height: 10, rx: 5, fill: C.pill }, g);
  el("rect", { x: L.x0 - 14, y: K.railY - 5, width: L.x1 - L.x0 + 28, height: 3, rx: 1.5, fill: "#fff", "fill-opacity": 0.35 }, g);
}
function arcsDraw(g, L, K, r, w) {   /* the counted steps: a dashed arc for each, a numbered disc on top */
  var s = startOf(r), n = Math.abs(w.pos - s), dir = w.pos >= s ? 1 : -1, i, ty = K.railY - 14;
  for (i = 0; i < n; i++) {
    var a = sx(L, s + i * dir), c = sx(L, s + (i + 1) * dir), m = (a + c) / 2;
    el("path", { d: "M" + a.toFixed(1) + " " + ty + " Q" + m.toFixed(1) + " " + (ty - 2 * K.hh) + " " + c.toFixed(1) + " " + ty, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, g);
  }
  for (i = 0; i < n; i++) {
    var mm = (sx(L, s + i * dir) + sx(L, s + (i + 1) * dir)) / 2, cy = ty - K.hh;
    el("circle", { cx: mm, cy: cy, r: 22, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
    txt(g, String(i + 1), mm, cy + 10, { anchor: "middle", fill: "#fff" }).setAttribute("font-size", 28);
  }
}
function tokenDraw(g, L, K, w) {
  var h = curHop(w), bounce = 4 * h.t * (1 - h.t) * K.hh * 0.7, hopT = h.t >= 1 ? 0 : h.t;
  drawWalker(g, sx(L, h.e), K.tokY - bounce, K.trad, hopT);
}

/* ---- the strip of readouts along the top ---- */
function strip(g, L, r, w, id) {
  var x = L.x0, ym = 64, b = w.base, s = startOf(r), n = Math.abs(w.pos - s), t = w.t0 && now() - w.t0 < HOP_MS, pos = Math.round(curHop(w).e);
  var gap = r.kind === "gap";
  x = tagChip(g, x, ym, [tr("sStart"), 14, [b, s], 8, "= " + valStr(b, s)], { dot: C.good }) + 14;
  if (id === "walk") {
    x = tagChip(g, x, ym, [tr("sNow"), 14, [b, t ? pos : w.pos], 8, "= " + valStr(b, t ? pos : w.pos)], { dot: C.purple, fill: C.warmPale, stroke: C.warm }) + 14;
    if (n > 0) tagChip(g, x, ym, [tr(w.pos > s ? "stepsUp" : "stepsDown", { n: n }), 18, "(" + (w.pos > s ? "× " : "÷ "), [b, n], ")"], {});
    else tagChip(g, x, ym, [tr("stepsNone")], {});
  } else if (id === "predict" && w.test) {
    var pe = w.test.e;
    x = tagChip(g, x, ym, [[b, pe], 8, "= " + valStr(b, pe)], { dot: C.coral, fill: "#FDECEA", stroke: C.coral }) + 14;
    tagChip(g, x, ym, [valStr(b, r.start) + " × " + valStr(b, r.k) + " = " + valStr(b, r.land)], { dot: C.good, fill: C.goodPale, stroke: C.good });
  } else if (id === "pickNum" || id === "pickGap") {
    if (n > 0) tagChip(g, x, ym, [tr(w.pos > s ? "stepsUp" : "stepsDown", { n: n }), 18, "(" + (w.pos > s ? "× " : "÷ "), [b, n], ")"], {});
  }
}

/* ---- the move card ---- */
function moveCard(g, x, y, wd, h, r) {
  el("rect", { x: x, y: y, width: wd, height: h, rx: 22, fill: C.warmPale, stroke: C.warm, "stroke-width": 3 }, g);
  var list, cap;
  if (r.kind === "gap") { cap = tr("cardGap"); list = [[r.b, r.hi], 14, "÷", 14, [r.b, r.lo]]; }
  else { cap = tr(r.kind === "mul" ? "mulW" : "divW"); list = [(r.kind === "mul" ? "×" : "÷") + " ", [r.b, r.k]]; }
  txt(g, cap, x + wd / 2, y + 30, { anchor: "middle", weight: REG, fill: C.warmDark, size: "micro", maxw: wd - 24, sizes: ["micro"] });
  var size = 52, tw = runsW(list, size);
  runsDraw(g, list, x + wd / 2 - tw / 2, y + 92, size, C.ink);
}

/* ---- actions ---- */
function pickStop(e) { var w = S.w; w.sel = e; w.test = null; sfx.tick(); }
function setBase(b) { var w = S.w; if (w.base === b) return; w.base = b; sfx.fold(); }
function hop(dir) {
  var w = S.w; if (stepId() !== "walk") return;
  var np = w.pos + dir; if (np < EMIN || np > EMAX) { softMiss(tr("mEnd")); return; }
  w.from = curHop(w).e; w.pos = np; w.t0 = now(); tween(HOP_MS); sfx.pop();
}
function toStart() { var w = S.w, r = roundOf(); w.pos = startOf(r); w.from = w.pos; w.t0 = 0; sfx.tick(); }
function typeDigit(d) { var w = S.w; sfx.tick(); w.typed = w.typed === "0" ? d : (w.typed.length < 5 ? w.typed + d : w.typed); }
function backspace() { var w = S.w; sfx.tick(); w.typed = w.typed.slice(0, -1); }
function clearTyped() { var w = S.w; sfx.tick(); w.typed = ""; }
function keypad(g, L) {
  var tot = L.x1 - L.x0, kg = 8, kw = (tot - 11 * kg) / 12, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back", "clr"];
  keys.forEach(function (key, n) {
    var x = L.x0 + n * (kw + kg), dis = S.closed;
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, L.ctrlY, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, backspace, { kind: "ghost", disabled: dis });
    else if (key === "clr") bbtn(g, "k:clr", "clear", x, L.ctrlY, kw, 104, "C", clearTyped, { kind: "ghost", size: "xl", disabled: dis });
    else bbtn(g, "k:" + key, key, x, L.ctrlY, kw, 104, key, function () { typeDigit(key); }, { kind: "ghost", size: "xl", disabled: dis });
  });
}

/* ---- the stops ---- */
function stopCard(g, L, r, w, id, e, cw, curStop) {
  var x = sx(L, e) - cw / 2, y = L.cardsY, ph = L.cardH, b = w.base, kind = "ghost", flagE = r.kind === "gap" ? r.hi : w.sel, bt;
  if (id === "predict") kind = w.sel === e ? "selected" : "ghost";
  else kind = e === curStop ? "warm" : e === flagE ? "selected" : e === startOf(r) ? "good" : "ghost";
  if (id === "predict") bt = bbtn(g, "stop:" + e, pw(b, e), x, y, cw, ph, null, function () { pickStop(e); }, { kind: kind, dim: false, r: 18 });
  else {
    bt = grp(g, {}); var st = KIND[kind];
    el("rect", { x: x, y: y, width: cw, height: ph, rx: 18, fill: st.fill, stroke: st.stroke, "stroke-width": 3 }, bt);
  }
  if (kind === "ghost" && e < 0) el("rect", { x: x + 3, y: y + 3, width: cw - 6, height: ph - 6, rx: 15, fill: C.accentPale, "fill-opacity": 0.75, "pointer-events": "none" }, bt);
  if (kind === "ghost" && e === 0) el("rect", { x: x + 3, y: y + 3, width: cw - 6, height: ph - 6, rx: 15, fill: C.warmPale, "pointer-events": "none" }, bt);
  var cx = sx(L, e), ps = ph >= 140 ? 40 : ph >= 124 ? 36 : 32, fs = ph >= 124 ? 31 : 28, pwY = ps + 6, vs = valStr(b, e);
  var nb = Math.round(pwY + 0.41 * ps + 0.9 * fs - 4), cy = nb + 0.26 * fs, mid = (nb - 0.73 * fs + nb + 1.25 * fs) / 2;
  powTxt(bt, b, e, cx, y + pwY, ps, "middle", C.ink);
  if (isFrac(vs)) fracStk(bt, vs, cx, y + cy, fs, C.accentDark);
  else fitNum(bt, vs, cx, y + mid + 0.365 * fs, cw - 12, fs, C.accentDark);
}
function lineFull(g, L, r, w, id) {
  var K = L.full, e, cw = L.slot - 8, h = curHop(w), curStop = Math.round(h.e);
  railDraw(g, L, K);
  if (id === "walk") arcsDraw(g, L, K, r, w);
  for (e = EMIN; e <= EMAX; e++) stopCard(g, L, r, w, id, e, cw, id === "walk" ? curStop : -99);
  for (e = EMIN; e <= EMAX; e++) { el("line", { x1: sx(L, e), y1: K.railY, x2: sx(L, e), y2: L.cardsY + 2, stroke: C.pill, "stroke-width": 4 }, g); el("circle", { cx: sx(L, e), cy: K.railY, r: 8, fill: "#fff", stroke: C.pill, "stroke-width": 4 }, g); }
  if (id === "predict" && w.sel != null) flagAt(g, sx(L, w.sel), K.railY, K.flagH, C.accent);
  if (id === "walk") {
    if (r.kind === "gap") flagAt(g, sx(L, r.hi), K.railY, K.flagH, C.good);
    else if (w.sel != null) flagAt(g, sx(L, w.sel), K.railY, K.flagH, C.accent);
  }
  if (id === "walk" || id === "predict") tokenDraw(g, L, K, id === "predict" ? { pos: startOf(r), from: startOf(r), t0: 0 } : w);
}
function lineCompact(g, L, r, w, id) {
  var K = L.compact, e, s = startOf(r);
  railDraw(g, L, K);
  arcsDraw(g, L, K, r, w);
  for (e = EMIN; e <= EMAX; e++) {
    var on = e === w.pos || (r.kind === "gap" && e === r.hi), x = sx(L, e);
    el("circle", { cx: x, cy: K.railY, r: 9, fill: e === s ? C.good : "#fff", stroke: e === s ? C.goodDark : C.pill, "stroke-width": 4 }, g);
    txt(g, supOf(e), x, K.railY + 46, { anchor: "middle", weight: on ? BOLD : REG, fill: on ? C.accentDark : C.inkSoft, size: "micro" });
  }
  if (r.kind === "gap") { flagAt(g, sx(L, r.lo), K.railY, K.flagH, C.good); flagAt(g, sx(L, r.hi), K.railY, K.flagH, C.good); }
  tokenDraw(g, L, K, w);
  /* the panel: what the child is asked about */
  var py = K.railY + 74, ph = L.ctrlY - 14 - py, px = L.x0, pwd = L.x1 - L.x0, size = ph >= 70 ? 56 : 46;
  el("rect", { x: px, y: py, width: pwd, height: ph, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var list, ym = py + ph / 2 + size * 0.34;
  if (id === "pickNum") list = [tr("landedOn"), 28, [r.b, r.land], 10, "= " + (S.closed ? valStr(r.b, r.land) : "?")];
  else list = [[r.b, r.lo], 26, "→", 26, [r.b, r.hi]];
  var tw = runsW(list, size);
  if (id === "pickNum") {   /* the caption in small type, the power big */
    var cw2 = measure(list[0], 31), pl = [[r.b, r.land], 10, "= " + (S.closed ? valStr(r.b, r.land) : "?")], pwid = runsW(pl, size), tot = cw2 + 30 + pwid, x0 = px + pwd / 2 - tot / 2;
    txt(g, list[0], x0, py + ph / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft });
    runsDraw(g, pl, x0 + cw2 + 30, ym, size, C.ink);
  } else runsDraw(g, list, px + pwd / 2 - tw / 2, ym, size, C.ink);
}
function drawTimes(g, L, r, w) {
  var hi = r.hi, lo = r.lo, b = r.b, size = 52, fz = 48, th = 112, rowY = 92 + (L.ctrlY - 92) / 2 - 16, i;
  function tile(list, vs, x) {   /* power = value, the value stacked when it is a fraction */
    var pwid = runsW(list, size), vw = isFrac(vs) ? Math.max(measure(vs.split("/")[0], fz), measure(vs.split("/")[1], fz)) + 14 : measure(vs, size), tw = pwid + 60 + vw + 40;
    el("rect", { x: x, y: rowY - th / 2, width: tw, height: th, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    runsDraw(g, list, x + 20, rowY + size * 0.34, size, C.ink);
    var ex = x + 20 + pwid + 14;
    txt(g, "=", ex + 12, rowY + size * 0.34, { anchor: "middle", fill: C.inkSoft }).setAttribute("font-size", size);
    var vx = ex + 36;
    if (isFrac(vs)) fracStk(g, vs, vx + vw / 2, rowY, fz, C.accentDark); else txt(g, vs, vx, rowY + size * 0.34, { fill: C.accentDark }).setAttribute("font-size", size);
    return tw;
  }
  var vh = valStr(b, hi), vl = valStr(b, lo);
  function tileW(list, vs) { var pwid = runsW(list, size), vw = isFrac(vs) ? Math.max(measure(vs.split("/")[0], fz), measure(vs.split("/")[1], fz)) + 14 : measure(vs, size); return pwid + 60 + vw + 40; }
  var w1 = tileW([[b, hi]], vh), w2 = tileW([[b, lo]], vl), fw = 270, gp = 22, opw = 60, tot = w1 + gp + opw + gp + w2 + gp + opw + gp + fw, x = L.x0 + (L.x1 - L.x0) / 2 - tot / 2;
  tile([[b, hi]], vh, x); x += w1 + gp;
  txt(g, "÷", x + opw / 2, rowY + 18, { anchor: "middle", fill: C.accent }).setAttribute("font-size", 60); x += opw + gp;
  tile([[b, lo]], vl, x); x += w2 + gp;
  txt(g, "=", x + opw / 2, rowY + 18, { anchor: "middle", fill: C.accent }).setAttribute("font-size", 60); x += opw + gp;
  var ok = S.closed && w.typed === String(gapAns(r));
  el("rect", { x: x, y: rowY - th / 2, width: fw, height: th, rx: 24, fill: ok ? C.goodPale : C.accentPale, stroke: ok ? C.good : C.accent, "stroke-width": 4 }, g);
  txt(g, w.typed || "?", x + fw / 2, rowY + 26, { anchor: "middle", fill: w.typed ? (ok ? C.goodDark : C.accentDark) : C.inkSoft }).setAttribute("font-size", 72);
  txt(g, tr("timesW"), x + fw / 2, rowY + th / 2 + 46, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: fw + 40 });
  keypad(g, L);
}

function controls(g, L, r, w, id) {
  var y = L.ctrlY, x = L.x0, b = w.base;
  moveCard(g, x, y, 300, 104, r);
  if (id === "predict" && r.b0 !== r.b) [4, 3].forEach(function (bb, i) {
    bbtn(g, "base:" + bb, "Base " + bb, x + 300 + 20 + i * 210, y, 190, 104, tr("baseN", { b: bb }), function () { setBase(bb); }, { kind: "ghost", selected: w.base === bb, size: "prompt", dim: false });
  });
  if (id === "walk") {
    var bw2 = 260, up = L.x1 - bw2, dn = up - 16 - bw2, s = startOf(r);
    bbtn(g, "reset", "Reset", x + 300 + 20, y, 190, 104, tr("reset"), toStart, { kind: "ghost", size: "prompt", disabled: S.closed || w.pos === s });
    mkIconBtn(g, "hop:down", "step down", dn, y, bw2, 104, function (gg, cx, cy, col) { el("path", { d: "M" + (cx + 14) + " " + (cy - 18) + " L" + (cx - 14) + " " + cy + " L" + (cx + 14) + " " + (cy + 18) + " Z", fill: col }, gg); }, tr("stD", { b: b }), function () { hop(-1); }, { kind: "primary", size: "prompt", disabled: S.closed || w.pos <= EMIN });
    mkIconBtn(g, "hop:up", "step up", up, y, bw2, 104, function (gg, cx, cy, col) { el("path", { d: "M" + (cx - 14) + " " + (cy - 18) + " L" + (cx + 14) + " " + cy + " L" + (cx - 14) + " " + (cy + 18) + " Z", fill: col }, gg); }, tr("stU", { b: b }), function () { hop(1); }, { kind: "primary", size: "prompt", disabled: S.closed || w.pos >= EMAX });
  }
}

/* ---- question text helpers ---- */
function pickOf(r, id) {
  if (id === "pickGap") return { opts: r.opts, ans: String(r.hi - r.lo) };
  return { opts: r.opts.map(fracDisp), ans: fracDisp(valStr(r.b, r.land)) };
}
function whyMsg(r, id) {
  var p = pickOf(r, id), i = S.chosen, k = r.why[i];
  if (id === "pickGap") return k === "A" ? tr("mGapAdd") : tr("mGapG");
  if (k === "P") return tr("mWhyP", { p: pw(r.b, r.start * r.k), q: pw(r.b, r.land) });
  if (k === "E") return tr("mWhyE", { p: pw(r.b, r.land) });
  if (k === "N") return tr("mWhyN");
  return tr("mWhyG");
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { base: r.b0, pos: startOf(r), from: startOf(r), t0: 0, sel: null, test: null, typed: "" }; },
  task: function (r, id) {
    var b = r.b;
    if (id === "predict") { var s = pw(b, r.start), k = pw(b, r.k); return r.kind === "mul" ? tr("tMul", { s: s, k: k }) : r.b0 !== r.b ? tr("tDivB", { b: b, s: s, k: k }) : tr("tDiv", { s: s, k: k }); }
    if (id === "walk") return r.kind === "gap" ? tr("tWalkG", { a: pw(b, r.lo), b: pw(b, r.hi) }) : tr("tWalk");
    if (id === "pickNum") return tr("tPickN", { p: pw(b, r.land) });
    if (id === "pickGap") return tr("tPickG", { a: pw(b, r.lo), b: pw(b, r.hi) });
    return tr("tTimes", { a: pw(b, r.lo), b: pw(b, r.hi) });
  },
  say: function (r, id) {
    if (id === "predict") return r.b0 !== r.b ? tr("sPredB", { b: r.b }) : tr("sPred");
    return tr(id === "walk" ? "sWalk" : id === "pickNum" ? "sPickN" : id === "pickGap" ? "sPickG" : "sTimes");
  },
  ready: function (r, id, w) {
    if (id === "predict") return w.sel != null && w.base === r.b;
    if (id === "walk") return w.pos !== startOf(r);
    if (id === "times") return w.typed.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "predict") {
      if (w.base !== r.b) return { kind: "base" };
      if (w.sel === r.land) return null;
      if (r.kind === "mul" && w.sel === r.start * r.k) { w.test = { e: w.sel }; return { kind: "prod" }; }
      if (r.kind === "div" && w.sel === r.k - r.start) return { kind: "rev" };
      if (r.kind === "mul" ? w.sel < r.start : w.sel > r.start) return { kind: "dir" };
      return { kind: "count" };
    }
    if (id === "walk") {
      var d = w.pos - startOf(r), want = targetOf(r) - startOf(r);
      if (d === want) return null;
      if ((d > 0) !== (want > 0)) return { kind: "dir" };
      return { kind: "num", n: Math.abs(d), k: Math.abs(want) };
    }
    if (id === "times") {
      if (+w.typed === gapAns(r)) return null;
      return { kind: +w.typed === r.hi - r.lo ? "stops" : "chk" };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "predict") { w.base = r.b; w.sel = r.land; w.test = null; }
    if (id === "walk") { w.pos = targetOf(r); w.from = w.pos; w.t0 = 0; }
    if (id === "times") w.typed = String(gapAns(r));
  },
  pick: function (r, id) { return pickOf(r, id); },
  truth: function (r) { return r.kind === "gap" ? String(gapAns(r)) : valStr(r.b, r.land); },
  msg: function (r, id, kind, j) {
    var b = r.b, p = pw(b, r.land);
    if (id === "predict") {
      if (kind === "right") return tr("rPred");
      if (kind === "ans") return tr("aPred", { p: p });
      if (j.kind === "base") return tr("mBase", { b: b });
      if (j.kind === "prod") return tr("mProd", { p: pw(b, r.start * r.k), a: pwr(b, r.start), b: pwr(b, r.k), c: pwr(b, r.land) });
      if (j.kind === "rev") { var va = pwr(b, r.start), vb = pwr(b, r.k); return tr(va > vb ? "mRevM" : "mRevL", { a: va, b: vb }); }
      if (j.kind === "dir") return tr(r.kind === "mul" ? "mDirU" : "mDirD");
      return tr("mCount", { k: r.k });
    }
    if (id === "walk") {
      var up = targetOf(r) > startOf(r), n = Math.abs(targetOf(r) - startOf(r));
      if (kind === "right") return r.kind === "gap" ? tr("rWalkU", { n: n, p: pw(b, r.hi), v: valStr(b, r.hi) }) : tr(up ? "rWalkU" : "rWalkD", { n: n, p: p, v: valStr(b, r.land) });
      if (kind === "ans") return tr("aWalk", { p: pw(b, targetOf(r)), v: valStr(b, targetOf(r)) });
      if (j.kind === "dir") return tr(r.kind === "gap" ? "mUpBig" : up ? "mDirU" : "mDirD");
      return tr("mWalkN", { n: j.n, k: j.k });
    }
    if (id === "pickNum") return kind === "right" ? tr("rPickN", { p: p, v: valStr(b, r.land) }) : kind === "ans" ? tr("aPick") : whyMsg(r, id);
    if (id === "pickGap") return kind === "right" ? tr("rPickG", { n: r.hi - r.lo }) : kind === "ans" ? tr("aPick") : whyMsg(r, id);
    if (kind === "right") return tr("rTimes", { v: gapAns(r) });
    if (kind === "ans") return tr("aTimes", { v: gapAns(r) });
    return j.kind === "stops" ? tr("mTStops", { n: r.hi - r.lo }) : tr("mTChk", { a: valStr(b, r.hi), b: valStr(b, r.lo) });
  },
  hints: function (r, id) {
    var b = r.b, d = targetOf(r) - startOf(r);
    if (id === "predict") return [r.b0 !== r.b ? tr("hP1B", { b: b }) : tr("hP1"), tr("hP2"), tr("hP3", { k: r.k })];
    if (id === "walk") return [tr("hW1"), tr("hW2", { b: b }), tr(d > 0 ? "hW3U" : "hW3D", { k: Math.abs(d) })];
    if (id === "pickNum") return [tr("hN1"), tr("hN2", { b: b }), tr(r.land >= 0 ? "hN3U" : "hN3D", { e: Math.abs(r.land), b: b })];
    if (id === "pickGap") return [tr("hG1"), tr("hG2"), tr("hG3")];
    return [tr("hT1", { b: b }), tr("hT2", { n: r.hi - r.lo, p: pw(b, r.hi - r.lo) }), tr("hT3", { a: valStr(b, r.hi), b: valStr(b, r.lo) })];
  },
  working: function (r) {
    var b = r.b;
    if (r.kind === "gap") return [pw(b, r.hi) + " ÷ " + pw(b, r.lo) + " = " + valStr(b, r.hi) + " ÷ " + valStr(b, r.lo) + " = " + gapAns(r),
      tr("wGapB", { x: r.hi, y: supOf(r.lo), z: r.hi - r.lo, p: pw(b, r.hi - r.lo), v: gapAns(r) })];
    var m = r.kind === "mul", sg = m ? " × " : " ÷ ";
    return [pw(b, r.start) + sg + pw(b, r.k) + " = " + valStr(b, r.start) + sg + valStr(b, r.k) + " = " + valStr(b, r.land),
      tr(m ? "wMulB" : "wDivB", { x: r.start, y: r.k, z: supOf(r.land), p: pw(b, r.land) })];
  },
  snap: function (r, w, id) {
    return { base: w.base, tokenStop: w.pos, moveCard: r.kind === "gap" ? "how many times larger: base^" + r.hi + " than base^" + r.lo : (r.kind === "mul" ? "multiply by " : "divide by ") + "base^" + r.k,
      prediction: w.sel == null ? "" : w.sel, cardIndex: S.i + 1, stepsWalked: Math.abs(w.pos - startOf(r)), typedAnswer: w.typed };
  },
  solve: function (r, id, w) {
    if (id === "predict") { w.base = r.b; w.sel = r.land; w.test = null; }
    if (id === "walk") { w.pos = targetOf(r); w.from = w.pos; w.t0 = 0; }
    if (id === "times") w.typed = String(gapAns(r));
  },
  wrong: function (r, id, w) {
    if (id === "predict") { w.sel = r.land + (r.land < EMAX ? 1 : -1); w.test = null; }
    if (id === "walk") { var t = targetOf(r) + (targetOf(r) < EMAX ? 1 : -1); w.pos = t; w.from = t; w.t0 = 0; }
    if (id === "times") w.typed = String(r.hi - r.lo);
  },
  introArt: function (g, x, y, wd, h) {
    var ry = y + h * 0.5, i;
    el("rect", { x: x + 20, y: ry - 5, width: wd - 40, height: 10, rx: 5, fill: C.pill }, g);
    for (i = 0; i < 5; i++) {
      var cx = x + 70 + i * (wd - 140) / 4;
      el("rect", { x: cx - 36, y: ry + 8, width: 72, height: 96, rx: 14, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      powTxt(g, 4, i + 1, cx, ry + 56, 36, "middle", C.ink);
      el("circle", { cx: cx, cy: ry, r: 8, fill: "#fff", stroke: C.pill, "stroke-width": 4 }, g);
    }
    drawWalker(g, x + 70 + 2 * (wd - 140) / 4, ry - 50, 34, 0);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), L = lay(bw, bh);
    G = { bw: bw, bh: bh, slot: L.slot, x0: L.x0, cardsY: L.cardsY, cardH: L.cardH, ctrlY: L.ctrlY, stops: {}, step: id };
    var e; for (e = EMIN; e <= EMAX; e++) G.stops[e] = sx(L, e);
    if (id === "times") { drawTimes(g, L, r, w); return; }
    strip(g, L, r, w, id);
    if (id === "predict" || id === "walk") lineFull(g, L, r, w, id); else lineCompact(g, L, r, w, id);
    controls(g, L, r, w, id);
  },
  geo: function () { return G; },
  pillKeys: {
    sPred: 0, sPredB: { b: 3 }, sWalk: 0, sPickN: 0, sPickG: 0, sTimes: 0, rPred: 0, rWalkU: { n: 5, p: "4⁻³", v: "1/64" }, rWalkD: { n: 7, p: "3⁻²", v: "1/9" }, rPickN: { p: "4⁻³", v: "1/64" }, rPickG: { n: 4 }, rTimes: { v: 256 },
    mProd: { p: "4⁶", a: 64, b: 16, c: 1024 }, mDirU: 0, mDirD: 0, mUpBig: 0, mCount: { k: 5 }, mRevM: { a: 4096, b: 256 }, mRevL: { a: 16, b: 1024 }, mWalkN: { n: 7, k: 5 }, mEnd: 0, mBase: { b: 3 },
    mWhyP: { p: "4⁶", q: "4⁵" }, mWhyE: { p: "4²" }, mWhyN: 0, mWhyG: 0, mGapAdd: 0, mGapG: 0, mTStops: { n: 4 }, mTChk: { a: 16384, b: 64 }, aPred: { p: "4⁻³" }, aWalk: { p: "4⁻³", v: "1/64" }, aPick: 0, aTimes: { v: 256 },
    hP1: 0, hP1B: { b: 3 }, hP2: 0, hP3: { k: 5 }, hW1: 0, hW2: { b: 4 }, hW3U: { k: 4 }, hW3D: { k: 7 }, hN1: 0, hN2: { b: 4 }, hN3U: { e: 5, b: 4 }, hN3D: { e: 3, b: 4 }, hG1: 0, hG2: 0, hG3: 0, hT1: { b: 4 }, hT2: { n: 4, p: "4⁴" }, hT3: { a: 16384, b: 64 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "power_line_walker" });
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
