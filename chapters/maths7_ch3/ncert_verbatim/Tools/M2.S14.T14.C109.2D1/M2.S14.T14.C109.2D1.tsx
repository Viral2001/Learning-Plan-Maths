// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch3_viral_newtools/class7_ch3_exchange_rate_step_counter.html ("Exchange Rate Step Counter", M2.S14.T14.C109.2D1; the HTML's own id was class7_ch3_exchange_rate_step_counter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S14.T14.C109.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Exchange Rate Step Counter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Exchange Rate Step Counter"></svg>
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
/* Exchange Rate Step Counter · M2.S14.T14.C109.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 3 A Peek Beyond the Point.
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
var TOOL_ID = "M2.S14.T14.C109.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Exchange Rate Step Counter
// KEY: exchange_rate_step_counter
// PICS: hero_exchange

/* NCERT Ganita Prakash Grade 7 ch 3, "Units of Measurement": a smaller unit is 1/10, 1/100 or 1/1000 of the bigger one, so changing unit moves
   the decimal point by as many places as the exchange rate has zeroes.
   Learning object: the UNIT LADDER. The child climbs a ladder of units (Up / Down, or drags the pin); every step is labelled with its exchange rate
   and slides the decimal point of the number card. Then: how far did the point move (pick), and type the new number (keypad). Every number is an
   exact digit string (ds) with the point after its pt-th digit - no floating point anywhere. */
Object.assign(STR, {
  title: ["Exchange Rate Step Counter", "बदलाव दर की सीढ़ी", "બદલાવ દરની સીડી"],
  blurb: ["Climb the unit ladder. Slide the decimal point.", "इकाई की सीढ़ी चढ़ो। दशमलव बिंदु खिसकाओ।", "એકમની સીડી ચઢો. દશાંશ ચિહ્ન ખસેડો."],
  finishTitle: ["Units changed on the ladder", "सीढ़ी से बदली गई इकाइयाँ", "સીડીથી બદલાયેલા એકમો"],
  tClimb: ["Change {v} {a} into {b}. Climb the steps.", "{v} {a} को {b} में बदलो। सीढ़ी चढ़ो।", "{v} {a} ને {b} માં બદલો. સીડી ચઢો."],
  tCrowd: ["45 paise from each of 100000 passengers. Climb to total rupees.", "100000 यात्रियों में से हर एक से 45 पैसे। कुल रुपये तक चढ़ो।", "100000 મુસાફરોમાંથી દરેક પાસેથી 45 પૈસા. કુલ રૂપિયા સુધી ચઢો."],
  tShift: ["How did the decimal point move?", "दशमलव बिंदु कैसे खिसका?", "દશાંશ ચિહ્ન કેવી રીતે ખસ્યું?"],
  tShiftAll: ["How far did the point move in all?", "बिंदु कुल कितना खिसका?", "ચિહ્ન કુલ કેટલું ખસ્યું?"],
  tType: ["{v} {a} = how many {b}?", "{v} {a} = कितने {b}?", "{v} {a} = કેટલા {b}?"],
  tTypeC: ["How many rupees in all? Type it.", "कुल कितने रुपये? लिखो।", "કુલ કેટલા રૂપિયા? લખો."],
  sayClimb: ["Use Up and Down, or drag the pin.", "ऊपर-नीचे दबाओ, या पिन खींचो।", "ઉપર-નીચે દબાવો, કે પિન ખેંચો."],
  sayPick: ["Look at the number card. Pick one.", "संख्या कार्ड देखो। एक चुनो।", "સંખ્યા કાર્ડ જુઓ. એક પસંદ કરો."],
  sayType: ["Type it with the keypad.", "कीपैड से लिखो।", "કીપેડથી લખો."],
  up: ["Up", "ऊपर", "ઉપર"], down: ["Down", "नीचे", "નીચે"],
  goalW: ["Goal: {b}", "लक्ष्य: {b}", "લક્ષ્ય: {b}"], startW: ["Start: {v} {a}", "शुरू: {v} {a}", "શરૂ: {v} {a}"],
  netW: ["Point so far: {s}", "अब तक बिंदु: {s}", "અત્યાર સુધી ચિહ્ન: {s}"], netNone: ["The point has not moved yet.", "बिंदु अभी नहीं खिसका।", "ચિહ્ન હજી ખસ્યું નથી."],
  pointW: ["The point moved {s}.", "बिंदु {s} खिसका।", "ચિહ્ન {s} ખસ્યું."],
  nBig: ["The number got bigger.", "संख्या बड़ी हुई।", "સંખ્યા મોટી થઈ."], nSmall: ["The number got smaller.", "संख्या छोटी हुई।", "સંખ્યા નાની થઈ."],
  mMul: ["×{f}: the point moves right by {k}.", "×{f}: बिंदु दाईं ओर {k} खिसका।", "×{f}: ચિહ્ન જમણે {k} ખસ્યું."],
  mDiv: ["÷{f}: the point moves left by {k}.", "÷{f}: बिंदु बाईं ओर {k} खिसका।", "÷{f}: ચિહ્ન ડાબે {k} ખસ્યું."],
  mWayBig: ["Wrong way. The number must get bigger.", "उल्टी दिशा। संख्या बड़ी होनी चाहिए।", "ઊંધી દિશા. સંખ્યા મોટી થવી જોઈએ."],
  mWaySmall: ["Wrong way. The number must get smaller.", "उल्टी दिशा। संख्या छोटी होनी चाहिए।", "ઊંધી દિશા. સંખ્યા નાની થવી જોઈએ."],
  mAt: ["You are at {x}. We need {b}.", "आप {x} पर हैं। {b} चाहिए।", "તમે {x} પર છો. {b} જોઈએ."],
  mAt6: ["Keep climbing to total rupees.", "कुल रुपये तक चढ़ते रहो।", "કુલ રૂપિયા સુધી ચઢતા રહો."],
  mFew: ["One place too few. Count the zeroes.", "एक स्थान कम खिसका। शून्य गिनो।", "એક સ્થાન ઓછું ખસ્યું. શૂન્ય ગણો."],
  mMany: ["One place too many. Count the zeroes.", "एक स्थान ज़्यादा खिसका। शून्य गिनो।", "એક સ્થાન વધુ ખસ્યું. શૂન્ય ગણો."],
  mDir: ["Wrong way. Bigger or smaller number?", "उल्टी दिशा। संख्या बड़ी या छोटी?", "ઊંધી દિશા. સંખ્યા મોટી કે નાની?"],
  mBack: ["Change it back to {a}. Is it {v}?", "वापस {a} में बदलो। क्या {v} मिला?", "પાછા {a} માં બદલો. {v} મળ્યું?"],
  mRup: ["Now change paise into rupees too.", "अब पैसे को रुपये में भी बदलो।", "હવે પૈસાને રૂપિયામાં પણ બદલો."],
  mCrowd: ["Now count all 100000 passengers.", "अब सभी 100000 यात्रियों को गिनो।", "હવે બધા 100000 મુસાફરો ગણો."],
  mDot: ["Only one decimal point.", "एक ही दशमलव बिंदु।", "એક જ દશાંશ ચિહ્ન."], mFull: ["That is enough digits.", "इतने अंक काफ़ी हैं।", "આટલા અંક પૂરતા છે."],
  missPick: ["Look at the number card again.", "संख्या कार्ड फिर देखो।", "સંખ્યા કાર્ડ ફરી જુઓ."],
  rClimb: ["Reached {b}: the number is {n}.", "{b} पर पहुँचे: संख्या {n} है।", "{b} પર પહોંચ્યા: સંખ્યા {n} છે."],
  rPick: ["Yes! The point moved {s}.", "हाँ! बिंदु {s} खिसका।", "હા! ચિહ્ન {s} ખસ્યું."],
  rBack: ["Back check: {n} {u} = {v} {a}.", "वापस जाँच: {n} {u} = {v} {a}।", "પાછી તપાસ: {n} {u} = {v} {a}."],
  rBackC: ["Back check: 45000 ÷ 100000 = 0.45 rupees.", "वापस जाँच: 45000 ÷ 100000 = 0.45 रुपये।", "પાછી તપાસ: 45000 ÷ 100000 = 0.45 રૂપિયા."],
  ansClimb: ["Here is the climb to {b}.", "यह रहा {b} तक का रास्ता।", "આ રહ્યો {b} સુધીનો રસ્તો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansType: ["The number is {n} {u}.", "संख्या {n} {u} है।", "સંખ્યા {n} {u} છે."],
  h1: ["Is the new unit smaller or bigger?", "नई इकाई छोटी है या बड़ी?", "નવો એકમ નાનો છે કે મોટો?"],
  h2: ["Smaller unit: more of them, bigger number.", "छोटी इकाई: ज़्यादा गिनती, बड़ी संख्या।", "નાનો એકમ: વધુ ગણતરી, મોટી સંખ્યા."],
  h3: ["Zeroes in the rate = places to move.", "दर के शून्य जितने स्थान बिंदु खिसकाओ।", "દરના શૂન્ય જેટલા સ્થાન ચિહ્ન ખસેડો."],
  hc1: ["Two jumps: the crowd, then paise to rupees.", "दो छलाँग: यात्री, फिर पैसे से रुपये।", "બે કૂદકા: મુસાફરો, પછી પૈસાથી રૂપિયા."],
  hc2: ["More passengers: bigger. Rupees: smaller.", "ज़्यादा यात्री: बड़ी। रुपये: छोटी।", "વધુ મુસાફરો: મોટી. રૂપિયા: નાની."],
  hc3: ["Move 5 places right, then 2 places left.", "5 स्थान दाएँ, फिर 2 स्थान बाएँ।", "5 સ્થાન જમણે, પછી 2 સ્થાન ડાબે."],
  hTy: ["Point: {s}. Do that to {v}.", "बिंदु: {s}। {v} पर यही करो।", "ચિહ્ન: {s}. {v} પર એમ જ કરો."],
  wMul: ["{rate}: ×{f}, point right {k}: {n}", "{rate}: ×{f}, बिंदु दाएँ {k}: {n}", "{rate}: ×{f}, ચિહ્ન જમણે {k}: {n}"],
  wDiv: ["{rate}: ÷{f}, point left {k}: {n}", "{rate}: ÷{f}, बिंदु बाएँ {k}: {n}", "{rate}: ÷{f}, ચિહ્ન ડાબે {k}: {n}"],
  oR: ["{k} places right", "{k} स्थान दाईं ओर", "{k} સ્થાન જમણી તરફ"], oL: ["{k} places left", "{k} स्थान बाईं ओर", "{k} સ્થાન ડાબી તરફ"],
  oR1: ["1 place right", "1 स्थान दाईं ओर", "1 સ્થાન જમણી તરફ"], oL1: ["1 place left", "1 स्थान बाईं ओर", "1 સ્થાન ડાબી તરફ"],
  crowdRate: ["100000 passengers", "100000 यात्री", "100000 મુસાફરો"], crowdW: ["× 100000 passengers", "× 100000 यात्री", "× 100000 મુસાફરો"]
});
/* the units: the ladder names (a "|" is a line break the author chose) and, for the exchange-rate line, the singular */
var UN = {
  mm: ["mm", "मिमी", "મિમી"], cm: ["cm", "सेमी", "સેમી"], m: ["m", "मी", "મી"], km: ["km", "किमी", "કિમી"],
  mg: ["mg", "मिग्रा", "મિગ્રા"], g: ["g", "ग्राम", "ગ્રામ"], kg: ["kg", "किग्रा", "કિગ્રા"],
  paise: ["paise", "पैसे", "પૈસા"], rupees: ["rupees", "रुपये", "રૂપિયા"], rupee: ["rupee", "रुपया", "રૂપિયો"],
  c0: ["paise|each", "पैसे|(एक के)", "પૈસા|(એકના)"], c1: ["total|paise", "कुल|पैसे", "કુલ|પૈસા"], c2: ["total|rupees", "कुल|रुपये", "કુલ|રૂપિયા"]
};
var SING = { rupees: "rupee" };
function flat(s) { return s.split("|").join(" "); }
function un(k) { return flat(UN[k][LI[lang]]); }
function un1(k) { return flat(UN[SING[k] || k][LI[lang]]); }

/* ---- exact decimal strings: ds = all the digits, pt = how many of them are before the point ---- */
function dispTxt(ds, pt) { return ds.slice(0, pt) + (pt < ds.length ? "." + ds.slice(pt) : ""); }
function normTxt(s) { var p = String(s).split("."), a = p[0].replace(/^0+/, "") || "0", b = (p[1] || "").replace(/0+$/, ""); return b ? a + "." + b : a; }
function shiftDs(o, s) {   /* slide the point s places (+ right, - left): zeroes are added to keep every digit */
  var ds = o.ds, pt = o.pt + s;
  if (pt < 1) { ds = "0".repeat(1 - pt) + ds; pt = 1; }
  if (pt > ds.length) ds += "0".repeat(pt - ds.length);
  while (pt > 1 && ds.charAt(0) === "0") { ds = ds.slice(1); pt--; }
  if (/^0*$/.test(ds.slice(pt))) ds = ds.slice(0, pt);
  return { ds: ds, pt: pt };
}
function zeros(f) { return String(f).length - 1; }
function lk(f, upMul) { return { f: f, upMul: !!upMul }; }
function plcTxt(k, right) { return k === 1 ? tr(right ? "oR1" : "oL1") : tr(right ? "oR" : "oL", { k: k }); }

/* ---- the plan cards, in order (four of the six: see the note under the array) ---- */
var RR = [
  { steps: ["climb", "pick", "type"], rungs: ["mm", "cm", "m"], links: [lk(10), lk(100)], from: 1, to: 0, ds: "56", pt: 1, ans: "56", rot: 1 },
  { steps: ["climb", "pick", "type"], rungs: ["mm", "cm", "m"], links: [lk(10), lk(100)], from: 1, to: 2, ds: "36", pt: 2, ans: "0.36", rot: 0 },
  { steps: ["climb", "pick", "type"], rungs: ["mg", "g", "kg"], links: [lk(1000), lk(1000)], from: 1, to: 2, ds: "254", pt: 3, ans: "0.254", rot: 2 },
  { steps: ["climb", "pick", "type"], rungs: ["paise", "rupees"], links: [lk(100)], from: 0, to: 1, ds: "250", pt: 3, ans: "2.50", rot: 2 }
  /* the last two cards (1 mm in km, 45 paise x 100000 passengers) were removed on educator feedback 2026-11-18: four rounds */
];
function isC(r) { return r.kind === "c"; }
function walkPath(r) {   /* the climb from -> to as a list of moves, with the number after each */
  var o = { ds: r.ds, pt: r.pt }, pos = r.from, dir = r.to > r.from ? 1 : -1, mv = [], net = 0;
  while (pos !== r.to) {
    var li = dir > 0 ? pos : pos - 1, l = r.links[li], mul = dir > 0 ? l.upMul : !l.upMul, k = zeros(l.f);
    o = shiftDs(o, mul ? k : -k); net += mul ? k : -k; pos += dir; mv.push({ li: li, mul: mul, f: l.f, k: k, n: dispTxt(o.ds, o.pt), to: pos });
  }
  return { o: o, net: net, mv: mv };
}
RR.forEach(function (r) {
  var p = walkPath(r); r.net = p.net; r.v = dispTxt(r.ds, r.pt);
  if (normTxt(dispTxt(p.o.ds, p.o.pt)) !== normTxt(r.ans)) throw new Error("exchange rate answer " + r.v + " -> " + r.ans);
});
function su(r) { return isC(r) ? un("paise") : un(r.rungs[r.from]); }   /* the unit the card starts in */
function fu(r) { return isC(r) ? un("rupees") : un(r.rungs[r.to]); }     /* the unit it must end in */
function rateOf(r, i) {   /* the exchange rate of the step between rung i and rung i+1 */
  if (isC(r)) return i === 0 ? tr("crowdRate") : "1 " + un1("rupees") + " = 100 " + un("paise");
  return "1 " + un1(r.rungs[i + 1]) + " = " + r.links[i].f + " " + un(r.rungs[i]);
}

/* ---- the child's moves ---- */
var XG = { ys: [0], pinX: 0 };
function setPath(w, r, to) {   /* back to the start, then climb to rung `to` */
  w.pos = r.from; w.ds = r.ds; w.pt = r.pt; w.net = 0; w.moves = 0; w.last = null; w.prev = null; w.mvAt = 0; w.drag = false;
  while (w.pos !== to) climb(w, to > w.pos ? 1 : -1, true);
}
function climb(w, dir, quiet) {
  var r = roundOf(), n = r.rungs.length, to = w.pos + dir; if (to < 0 || to >= n) return false;
  var li = dir > 0 ? w.pos : w.pos - 1, l = r.links[li], mul = dir > 0 ? l.upMul : !l.upMul, k = zeros(l.f), o = shiftDs({ ds: w.ds, pt: w.pt }, mul ? k : -k);
  w.ds = o.ds; w.pt = o.pt; w.net += mul ? k : -k; w.moves++; w.last = { li: li, mul: mul, f: l.f, k: k }; w.prev = w.pos; w.pos = to;
  if (!quiet) { w.mvAt = now(); tween(560); sfx.pop(); say(tr(mul ? "mMul" : "mDiv", { f: l.f, k: k }), "info"); }
  return true;
}
function rungAt(y) { var b = 0, i; for (i = 1; i < XG.ys.length; i++) if (Math.abs(XG.ys[i] - y) < Math.abs(XG.ys[b] - y)) b = i; return b; }
function keyType(d) {
  var w = S.w; if (S.closed) return;
  if (d === ".") { if (w.typ.indexOf(".") >= 0) { softMiss(tr("mDot")); return; } if (w.typ === "") w.typ = "0"; }
  if (w.typ.length >= 8) { softMiss(tr("mFull")); return; }
  w.typ += d; sfx.tick();
}
function keyBack() { var w = S.w; w.typ = w.typ.slice(0, -1); sfx.tick(); }
function altTxt(r, s) { var o = shiftDs({ ds: r.ds, pt: r.pt }, s); return normTxt(dispTxt(o.ds, o.pt)); }

/* ---- drawing ---- */
function arrowIcon(g, cx, cy, up, col) {
  var s = up ? -1 : 1;
  el("path", { d: "M" + cx + " " + (cy - 12 * s) + " V" + (cy + 12 * s) + " M" + (cx - 10) + " " + (cy + 2 * s) + " L" + cx + " " + (cy + 12 * s) + " L" + (cx + 10) + " " + (cy + 2 * s), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function pinY(w) {
  var ys = XG.ys; if (w.drag) return clampN(w.dy, ys[ys.length - 1], ys[0]);
  var t = (now() - w.mvAt) / 320; if (w.prev != null && t >= 0 && t < 1) return ys[w.prev] + (ys[w.pos] - ys[w.prev]) * ease(t);
  return ys[w.pos];
}
function drawLadder(g, lx, ly, lh, r, w, compact) {
  var n = r.rungs.length, two = UN[r.rungs[0]][0].indexOf("|") >= 0 || UN[r.rungs[n - 1]][0].indexOf("|") >= 0, pitch = Math.min(compact ? 100 : 128, lh / n), y0 = ly + (lh - pitch * n) / 2, rowH = two ? Math.min(92, pitch - 10) : Math.min(76, pitch - 14), ys = [], i;
  var xl = lx + 64, xr = lx + 268, rx = lx + 78, rw = 176, tall = pitch >= 92;
  for (i = 0; i < n; i++) ys[i] = y0 + (n - 1 - i) * pitch + pitch / 2;
  XG.ys = ys; XG.pinX = lx + 24;
  gline(g, [xl, y0 + 6], [xl, y0 + pitch * n - 6], "#B8C4D4", 9); gline(g, [xr, y0 + 6], [xr, y0 + pitch * n - 6], "#B8C4D4", 9);
  for (i = 0; i < n; i++) {
    var here = i === w.pos, goal = i === r.to, start = i === r.from, y = ys[i];
    gline(g, [xl, y], [xr, y], "#B8C4D4", 9);
    el("rect", { x: rx, y: y - rowH / 2, width: rw, height: rowH, rx: 16, fill: here ? "url(#gAccent)" : goal ? C.goodPale : start ? C.accentPale : "#fff", stroke: goal ? C.good : start ? C.accent : C.hair, "stroke-width": goal || here ? 5 : 3, "stroke-dasharray": goal && !here ? "10 8" : null }, g);
    var ink = here ? "#fff" : C.ink, parts = UN[r.rungs[i]][LI[lang]].split("|");
    if (parts.length === 1) txt(g, parts[0], rx + rw / 2, y + T.label * 0.35, { size: "label", anchor: "middle", fill: ink, maxw: rw - 20, sizes: [compact ? "micro" : "prompt", "label", "micro"] });
    else parts.forEach(function (p, j) { txt(g, p, rx + rw / 2, y + T.micro * 0.35 + (j - (parts.length - 1) / 2) * 44, { size: "micro", anchor: "middle", fill: ink, maxw: rw - 16 }); });
  }
  for (i = 0; i < n - 1; i++) {   /* the exchange rate of each step */
    var cy = (ys[i] + ys[i + 1]) / 2, l = r.links[i], dmul = !l.upMul, hot = w.last && w.last.li === i, ch = tall ? 84 : 44, cx0 = lx + 284, cw = 200;
    el("rect", { x: cx0, y: cy - ch / 2, width: cw, height: ch, rx: 18, fill: hot ? C.accentPale : "#fff", stroke: hot ? C.accent : C.hair, "stroke-width": 3 }, g);
    gline(g, [xr + 4, cy], [cx0, cy], "#B8C4D4", 5);
    if (tall) {
      arrowIcon(g, cx0 + 26, cy - 20, false, C.accent); txt(g, (dmul ? "×" : "÷") + l.f, cx0 + 50, cy - 20 + T.micro * 0.35, { size: "micro", fill: C.accentDark });
      arrowIcon(g, cx0 + 26, cy + 20, true, C.coralDark); txt(g, (dmul ? "÷" : "×") + l.f, cx0 + 50, cy + 20 + T.micro * 0.35, { size: "micro", fill: C.coralDark });
    } else { arrowIcon(g, cx0 + 26, cy, false, C.accent); txt(g, (dmul ? "×" : "÷") + l.f, cx0 + 50, cy + T.micro * 0.35, { size: "micro", fill: C.accentDark }); }
  }
  var py = pinY(w), px = XG.pinX;   /* the pin that stands on the current step */
  el("path", { d: "M" + (px + 22) + " " + py + " L" + (px - 6) + " " + (py - 20) + " L" + (px - 6) + " " + (py + 20) + " Z", fill: C.coral, stroke: "#fff", "stroke-width": 3, "stroke-linejoin": "round" }, g);
}
function pinHandle(g, w) {   /* last, so nothing drawn later covers it */
  var h = grp(g, { "data-drag": "pin" }); el("circle", { cx: XG.pinX, cy: pinY(w), r: 44, fill: "transparent" }, h);
  if (!S.closed) el("circle", { cx: XG.pinX + 4, cy: pinY(w), r: 31, fill: "none", stroke: C.coralDark, "stroke-width": 3.5, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h);
}
function tileRow(g, cx, y, maxW, th, ds, pt, pop) {
  var n = ds.length, gap = 30, tw = Math.min(84, (maxW - gap) / n), fs = clampN(tw * 0.82, 31, 64), tot = n * tw + gap, x0 = cx - tot / 2, i;
  for (i = 0; i < n; i++) {
    var xx = x0 + i * tw + (i >= pt ? gap : 0), isF = i >= pt;
    el("rect", { x: xx + 2, y: y, width: tw - 4, height: th, rx: 12, fill: isF ? C.goodPale : "#fff", stroke: isF ? C.good : C.accent, "stroke-width": 3 }, g);
    txt(g, ds.charAt(i), xx + tw / 2, y + th / 2 + fs * 0.35, { anchor: "middle", fill: C.ink }).setAttribute("font-size", fs);
  }
  var px = x0 + pt * tw + gap / 2, pg = grp(g, pop ? { class: "np-pop", style: pop } : {});
  el("circle", { cx: px, cy: y + th - 18, r: 17, fill: "#fff" }, pg); el("circle", { cx: px, cy: y + th - 18, r: 12, fill: C.coral }, pg);
}
function cardView(g, bw, bh, r, w, id) {
  var x0 = 554, W = bw - 44 - x0, y0 = 44;
  card(g, x0, y0, W, 178, { r: 26 });
  tileRow(g, x0 + W / 2, y0 + 22, W - 36, 88, w.ds, w.pt, anim(w.mvAt, 500));
  txt(g, un(isC(r) ? r.rungs[w.pos] : r.rungs[w.pos]), x0 + W / 2, y0 + 154, { size: "prompt", anchor: "middle", fill: C.accentDark, maxw: W - 40, sizes: ["prompt", "label", "micro"] });
  var lines = [], ly = 262;
  if (id === "climb") {
    lines.push(w.last ? rateOf(r, w.last.li) : tr("goalW", { b: un(r.rungs[r.to]) }));
    lines.push(w.net ? tr("netW", { s: plcTxt(Math.abs(w.net), w.net > 0) }) : tr("netNone"));
    if (w.last && bh - 144 >= 360) lines.push(tr(w.last.mul ? "nBig" : "nSmall"));
  } else {
    lines.push(tr("startW", { v: r.v, a: un(r.rungs[r.from]) }));
    if (S.closed) lines.push(tr("pointW", { s: plcTxt(Math.abs(r.net), r.net > 0) }));
  }
  lines.forEach(function (s, i) { txt(g, s, x0 + 8, ly + i * 38, { size: "micro", weight: REG, fill: C.ink, maxw: W - 16 }); });
}
function typeView(g, bw, bh, r, w) {
  var x0 = 554, W = bw - 44 - x0, ry = 60, closed = S.closed, ok = closed && !S.revealed, crowd = isC(r), bx = x0 + 340;
  txt(g, r.v + " " + su(r), x0, ry + (crowd ? 44 : 62), { size: "prompt", fill: C.ink, maxw: 290, sizes: ["prompt", "label", "micro"] });
  if (crowd) txt(g, tr("crowdW"), x0, ry + 90, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 290 });
  txt(g, "=", x0 + 315, ry + 66, { size: "xl", anchor: "middle", fill: C.inkSoft });
  el("rect", { x: bx, y: ry, width: 300, height: 100, rx: 20, fill: ok ? C.goodPale : "#fff", stroke: ok ? C.good : C.accent, "stroke-width": 4 }, g);
  var shown = closed && S.revealed && !w.typ ? r.ans : w.typ;
  if (shown) txt(g, shown, bx + 150, ry + 70, { size: "xl", anchor: "middle", fill: ok ? C.goodDark : C.ink, maxw: 270, sizes: ["xl", "prompt"] });
  else txt(g, "?", bx + 150, ry + 70, { size: "xl", anchor: "middle", fill: C.hair });
  txt(g, fu(r), bx + 320, ry + 66, { size: "prompt", fill: C.ink, maxw: x0 + W - bx - 322, sizes: ["prompt", "label", "micro"] });
  var s = tr("pointW", { s: plcTxt(Math.abs(r.net), r.net > 0) });
  chip(g, x0 + (measure(s, T.micro) + 34) / 2, ry + 100 + 54, s, { size: "micro" });
  if (ok) { var b = ENG.msg(r, "type", "right"); chip(g, x0 + (measure(b, T.micro) + 34) / 2, ry + 100 + 116, b, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark }); }
}
function keypad(g, bw, bh, off, backOff) {
  var x0 = 44, gap = 8, kw = (bw - 88 - 11 * gap) / 12, py = bh - 144, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "back"];
  keys.forEach(function (key, n) {
    var x = x0 + n * (kw + gap);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, keyBack, { kind: "ghost", disabled: off || backOff });
    else bbtn(g, "k:" + key, key === "." ? "decimal point" : key, x, py, kw, 104, key, function () { keyType(key); }, { kind: "ghost", size: "xl", disabled: off });
  });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { pos: r.from, ds: r.ds, pt: r.pt, net: 0, moves: 0, last: null, prev: null, mvAt: 0, drag: false, dy: 0, typ: "" }; },
  task: function (r, id) {
    var o = { v: r.v, a: su(r), b: fu(r) };
    if (id === "climb") return isC(r) ? tr("tCrowd") : tr("tClimb", o);
    if (id === "pick") return tr(isC(r) ? "tShiftAll" : "tShift");
    return isC(r) ? tr("tTypeC") : tr("tType", o);
  },
  say: function (r, id) { return tr(id === "climb" ? "sayClimb" : id === "pick" ? "sayPick" : "sayType"); },
  ready: function (r, id, w) { return id === "climb" ? w.pos !== r.from : id === "type" ? /\d/.test(w.typ) : true; },
  judge: function (r, id, w) {
    if (id === "climb") {
      if (w.pos === r.to) return null;
      if (!isC(r) && (r.to > r.from ? w.pos < r.from : w.pos > r.from)) return { kind: "way", big: r.net > 0 };
      return { kind: "at", pos: w.pos };
    }
    if (id === "type") {
      var t = normTxt(w.typ); if (t === normTxt(r.ans)) return null;
      var sg = r.net > 0 ? 1 : -1;
      if (isC(r) && t === altTxt(r, 5)) return { kind: "rup" };
      if (isC(r) && t === altTxt(r, -2)) return { kind: "crowd" };
      if (t === altTxt(r, r.net - sg)) return { kind: "few" };
      if (t === altTxt(r, r.net + sg)) return { kind: "many" };
      if (t === altTxt(r, -r.net)) return { kind: "dir" };
      return { kind: "back" };
    }
    return null;
  },
  reveal: function (r, id, w) { if (id === "climb") setPath(w, r, r.to); if (id === "type") w.typ = r.ans; },
  pick: function (r) {
    var k = Math.abs(r.net), right = r.net > 0, a = isC(r) ? [[3, true], [3, false], [5, true]] : [[k, right], [k, !right], [k > 1 ? k - 1 : k + 1, right]], o = a.map(function (x) { return plcTxt(x[0], x[1]); }), i, out = [];
    for (i = 0; i < 3; i++) out.push(o[(i + r.rot) % 3]);
    return { opts: out, ans: o[0] };
  },
  truth: function (r) { return r.ans + " " + fu(r); },
  msg: function (r, id, kind, j) {
    if (id === "climb") {
      if (kind === "right") return tr("rClimb", { b: un(r.rungs[r.to]), n: r.ans });
      if (kind === "ans") return tr("ansClimb", { b: un(r.rungs[r.to]) });
      if (j && j.kind === "way") return tr(j.big ? "mWayBig" : "mWaySmall");
      return isC(r) ? tr("mAt6") : tr("mAt", { x: j ? un(r.rungs[j.pos]) : "", b: un(r.rungs[r.to]) });
    }
    if (id === "pick") return kind === "right" ? tr("rPick", { s: plcTxt(Math.abs(r.net), r.net > 0) }) : kind === "ans" ? tr("ansPick") : tr("missPick");
    if (kind === "right") return isC(r) ? tr("rBackC") : tr("rBack", { n: r.ans, u: fu(r), v: r.v, a: su(r) });
    if (kind === "ans") return tr("ansType", { n: r.ans, u: fu(r) });
    var k = j ? j.kind : "back";
    return k === "few" ? tr("mFew") : k === "many" ? tr("mMany") : k === "dir" ? tr("mDir") : k === "rup" ? tr("mRup") : k === "crowd" ? tr("mCrowd") : tr("mBack", { a: su(r), v: r.v });
  },
  hints: function (r, id) {
    var h = isC(r) ? [tr("hc1"), tr("hc2"), tr("hc3")] : [tr("h1"), tr("h2"), tr("h3")];
    if (id === "type") h[2] = tr("hTy", { s: plcTxt(Math.abs(r.net), r.net > 0), v: r.v });
    return h;
  },
  working: function (r) {
    var p = walkPath(r), out = p.mv.map(function (m) { return tr(m.mul ? "wMul" : "wDiv", { rate: rateOf(r, m.li), f: m.f, k: m.k, n: m.n + " " + un(r.rungs[m.to]) }); });
    out.push(isC(r) ? tr("rBackC") : tr("rBack", { n: r.ans, u: fu(r), v: r.v, a: su(r) })); return out;
  },
  snap: function (r, w, id) {
    var o = { startValue: r.v, startUnit: su(r), targetUnit: fu(r), rate: rateOf(r, w.last ? w.last.li : Math.min(r.from, r.to)), steps: w.moves, pointShift: w.net, cardIndex: S.i, unitNow: un(r.rungs[w.pos]) };
    if (id !== "type" || S.closed) o.valueNow = dispTxt(w.ds, w.pt);
    return o;
  },
  solve: function (r, id, w) {
    if (id === "climb") setPath(w, r, r.to);
    if (id === "type") w.typ = r.ans;
  },
  wrong: function (r, id, w) {
    if (id === "climb") { var n = r.rungs.length, bad = r.to < r.from ? Math.min(r.from + 1, n - 1) : Math.max(r.from - 1, 0); if (bad !== r.from && bad !== r.to) setPath(w, r, bad); }
    if (id === "type") w.typ = "7";
  },
  introArt: function (g, x, y, w, h) { drawLadder(g, x + w / 2 - 240, y + 10, h - 20, RR[0], { pos: 1, last: null, mvAt: 0, drag: false }, false); },
  pointer: function (kind, x, y, name) {
    var w = S.w; if (stepId() !== "climb") return;
    if (kind === "down" && name === "pin") { w.drag = true; w.dy = y; }
    else if (kind === "move" && w.drag) {
      w.dy = y; var idx = rungAt(y), guard = 0;
      while (w.pos !== idx && guard++ < 6) { if (!climb(w, idx > w.pos ? 1 : -1)) break; }
    } else if (kind === "up" || kind === "cancel") w.drag = false;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), type = id === "type", off = S.closed, lh = type ? bh - 44 - 160 : bh - 72;
    drawLadder(g, 44, 44, lh, r, w, type);
    if (type) { typeView(g, bw, bh, r, w); keypad(g, bw, bh, off, !w.typ); return; }
    cardView(g, bw, bh, r, w, id);
    if (id === "climb") {
      var x0 = 554, W = bw - 44 - x0, bwid = (W - 32) / 3, by = bh - 144, n = r.rungs.length;
      mkIconBtn(g, "up", "Up", x0, by, bwid, 104, function (gg, cx, cy, col) { arrowIcon(gg, cx, cy, true, col); }, tr("up"), function () { if (!climb(w, 1)) softMiss(tr("mFull")); }, { kind: "primary", size: "prompt", disabled: off || w.pos >= n - 1 });
      mkIconBtn(g, "down", "Down", x0 + bwid + 16, by, bwid, 104, function (gg, cx, cy, col) { arrowIcon(gg, cx, cy, false, col); }, tr("down"), function () { climb(w, -1); }, { kind: "primary", size: "prompt", disabled: off || w.pos <= 0 });
      bbtn(g, "reset", "Reset", x0 + 2 * (bwid + 16), by, bwid, 104, tr("reset"), function () { setPath(w, r, r.from); sfx.tick(); say(tr("sayClimb")); }, { kind: "ghost", size: "prompt", disabled: off || !w.moves });
      if (!off) pinHandle(g, w);
    }
  },
  geo: function () { var w = S.w; return { pinX: XG.pinX, pinY: pinY(w), ys: XG.ys, pos: w.pos, net: w.net }; },
  pillKeys: { sayClimb: 0, sayPick: 0, sayType: 0, mMul: { f: 100000, k: 5 }, mDiv: { f: 100000, k: 5 }, mWayBig: 0, mWaySmall: 0, mAt: { x: "kg", b: "mm" }, mAt6: 0, mFew: 0, mMany: 0, mDir: 0, mBack: { a: "paise", v: 250 }, mRup: 0, mCrowd: 0, mDot: 0, mFull: 0, missPick: 0,
    rClimb: { b: "total rupees", n: "1000000" }, rPick: { s: "3 places right" }, rBack: { n: "1000000", u: "mm", v: 1, a: "km" }, rBackC: 0, ansClimb: { b: "total rupees" }, ansPick: 0, ansType: { n: "1000000", u: "mm" },
    h1: 0, h2: 0, h3: 0, hc1: 0, hc2: 0, hc3: 0, hTy: { s: "3 places right", v: 45 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "exchange_rate_step_counter" });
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
