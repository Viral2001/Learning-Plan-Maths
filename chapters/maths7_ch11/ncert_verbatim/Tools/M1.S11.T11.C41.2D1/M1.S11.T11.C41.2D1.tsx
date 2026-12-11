// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch11_viral_newtools/class7_ch11_factor_builder.html ("Factor Builder", M1.S11.T11.C41.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S11.T11.C41.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Factor Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Factor Builder"></svg>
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
/* Factor Builder (class7_ch11_factor_builder) · CBSE Class 7 NCERT Ganita Prakash ch 3 "Finding Common Ground" (factors from the prime factorisation).
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Picture (hero) is a Gemini image embedded as WebP; the board's primes, products and collection are drawn.
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = { hero: "data:image/webp;base64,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" };
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M1.S11.T11.C41.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  if (S.screen === "intro" || S.screen === "finish") { engEl.style.visibility = "hidden"; while (scene.firstChild) scene.removeChild(scene.firstChild); }
  if (S.screen === "intro") introView(main);
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); }
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  post({ type: "state", state: snapshot() }); saveProgress();
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "c7ch11:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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

/* ---------------------------------------------------------------- Factor Builder: words */
Object.assign(STR, {
  title: ["Factor Builder", "गुणनखंड बनाओ", "અવયવ બનાવો"],
  blurb: ["Combine prime factors to build every factor of a number!", "अभाज्य गुणनखंडों को मिलाकर संख्या के सभी गुणनखंड बनाओ!", "અવિભાજ્ય અવયવોને ભેળવીને સંખ્યાના બધા અવયવ બનાવો!"],
  finishTitle: ["Every factor from its primes", "अभाज्य गुणनखंडों से सभी गुणनखंड", "અવિભાજ્ય અવયવોથી બધા અવયવ"],
  tAct: ["Combine the primes of {N} to build all its factors.", "{N} के अभाज्य गुणनखंडों को मिलाकर इसके सभी गुणनखंड बनाओ।", "{N} ના અવિભાજ્ય અવયવોને ભેળવીને તેના બધા અવયવ બનાવો."],
  tPick: ["Which one is NOT a factor of {N}?", "इनमें से कौन {N} का गुणनखंड नहीं है?", "આમાંથી કયો {N} નો અવયવ નથી?"],
  sayStart: ["Tap primes, then press Add factor.", "अभाज्य दबाओ, फिर गुणनखंड जोड़ें दबाओ।", "અવિભાજ્ય દબાવો, પછી અવયવ ઉમેરો દબાવો."],
  sayMore: ["Keep building, or press Check when done.", "बनाते रहो, या पूरा होने पर जाँचें दबाओ।", "બનાવતા રહો, અથવા પૂરું થાય ત્યારે તપાસો દબાવો."],
  sayPick: ["Does it use only the primes of {N}?", "क्या इसमें केवल {N} के अभाज्य हैं?", "શું તેમાં ફક્ત {N} ના અવિભાજ્ય છે?"],
  addBtn: ["Add factor", "गुणनखंड जोड़ें", "અવયવ ઉમેરો"],
  clearBtn: ["Clear", "साफ़ करें", "સાફ કરો"],
  foundOf: ["{a} of {b} found", "{b} में से {a} मिले", "{b} માંથી {a} મળ્યા"],
  primesOf: ["The primes of {N}", "{N} के अभाज्य गुणनखंड", "{N} ના અવિભાજ્ય અવયવ"],
  time1: ["1 time", "1 बार", "1 વાર"], timesN: ["{e} times", "{e} बार", "{e} વાર"],
  noPrimes: ["No primes chosen yet", "अभी कोई अभाज्य नहीं चुना", "હજી કોઈ અવિભાજ્ય પસંદ નથી"],
  added: ["{p} is a factor: {N} ÷ {p} = {q}.", "{p} गुणनखंड है: {N} ÷ {p} = {q}।", "{p} અવયવ છે: {N} ÷ {p} = {q}."],
  addOne: ["No prime gives 1, a factor of every number.", "कोई अभाज्य नहीं चुना तो 1: हर संख्या का गुणनखंड।", "કોઈ અવિભાજ્ય નહીં તો 1: દરેક સંખ્યાનો અવયવ."],
  dupe: ["{p} is already in your collection.", "{p} पहले से संग्रह में है।", "{p} પહેલેથી સંગ્રહમાં છે."],
  allIn: ["All {a} found! Press Check.", "सभी {a} मिल गए! जाँचें दबाओ।", "બધા {a} મળી ગયા! તપાસો દબાવો."],
  missK: ["Missing: {m}. Try building with {k} primes.", "बाकी: {m}। {k} अभाज्य मिलाकर बनाओ।", "બાકી: {m}. {k} અવિભાજ્ય ભેળવીને બનાવો."],
  missK1: ["Missing: {m}. Try one prime at a time.", "बाकी: {m}। एक-एक अभाज्य लेकर देखो।", "બાકી: {m}. એક-એક અવિભાજ્ય લઈ જુઓ."],
  missOne: ["Missing: {m}. What if you choose no prime?", "बाकी: {m}। कोई अभाज्य न चुनो तो क्या मिले?", "બાકી: {m}. કોઈ અવિભાજ્ય ન લો તો શું મળે?"],
  missAll: ["Missing: {m}. Try every prime together.", "बाकी: {m}। सभी अभाज्य साथ लेकर देखो।", "બાકી: {m}. બધા અવિભાજ્ય સાથે લઈ જુઓ."],
  rightAct: ["All {c} factors found, including 1 and {N}!", "सभी {c} गुणनखंड मिले, 1 और {N} सहित!", "બધા {c} અવયવ મળ્યા, 1 અને {N} સાથે!"],
  ansAct: ["All {c} factors are now in the collection.", "सभी {c} गुणनखंड संग्रह में आ गए।", "બધા {c} અવયવ સંગ્રહમાં આવી ગયા."],
  missPick: ["{x} = {xf} uses only the primes of {N}.", "{x} = {xf} में केवल {N} के अभाज्य हैं।", "{x} = {xf} માં ફક્ત {N} ના અવિભાજ્ય છે."],
  whyMany: ["{x} needs {e} of the prime {p}; {N} has only {f}.", "{x} को अभाज्य {p} {e} बार चाहिए; {N} में {f} बार है।", "{x} ને અવિભાજ્ય {p} {e} વાર જોઈએ; {N} માં {f} વાર છે."],
  whyNone: ["{x} needs the prime {p}, which {N} lacks.", "{x} को अभाज्य {p} चाहिए, जो {N} में नहीं है।", "{x} ને અવિભાજ્ય {p} જોઈએ, જે {N} માં નથી."],
  hA1: ["Tap some primes: their product is a factor of {N}.", "कुछ अभाज्य दबाओ: उनका गुणनफल {N} का गुणनखंड है।", "કેટલાક અવિભાજ્ય દબાવો: તેમનો ગુણાકાર {N} નો અવયવ છે."],
  hA2: ["Go in order: one prime, then two, then three...", "क्रम से चलो: एक अभाज्य, फिर दो, फिर तीन...", "ક્રમમાં જાઓ: એક અવિભાજ્ય, પછી બે, પછી ત્રણ..."],
  hA3: ["{m} to find. Try putting {k} primes together.", "{m} और खोजने हैं। {k} अभाज्य साथ लेकर देखो।", "{m} હજી શોધવાના. {k} અવિભાજ્ય સાથે લઈ જુઓ."],
  hA3k1: ["{m} to find. Try one prime at a time.", "{m} और खोजने हैं। एक-एक अभाज्य लेकर देखो।", "{m} હજી શોધવાના. એક-એક અવિભાજ્ય લઈ જુઓ."],
  hA3one: ["{m} to find. Also try no prime at all.", "{m} और खोजने हैं। कोई अभाज्य न चुनकर भी देखो।", "{m} હજી શોધવાના. કોઈ અવિભાજ્ય ન લઈને પણ જુઓ."],
  hA3all: ["{m} to find. Also try every prime together.", "{m} और खोजने हैं। सभी अभाज्य साथ लेकर भी देखो।", "{m} હજી શોધવાના. બધા અવિભાજ્ય સાથે લઈને પણ જુઓ."],
  hA4: ["Try {x} = {xf}. It is selected: press Add.", "{x} = {xf} आज़माओ। चुन दिया है: जोड़ें दबाओ।", "{x} = {xf} અજમાવો. પસંદ કર્યું છે: ઉમેરો દબાવો."],
  hA4one: ["Try 1: no prime selected. Press Add factor.", "1 आज़माओ: कोई अभाज्य नहीं चुना। जोड़ें दबाओ।", "1 અજમાવો: કોઈ અવિભાજ્ય નહીં. ઉમેરો દબાવો."],
  hAdone: ["Every factor is in. Press Check.", "सभी गुणनखंड आ गए। जाँचें दबाओ।", "બધા અવયવ આવી ગયા. તપાસો દબાવો."],
  hP1: ["Which number cannot be made from the primes of {N}?", "कौन-सी संख्या {N} के अभाज्यों से नहीं बन सकती?", "કઈ સંખ્યા {N} ના અવિભાજ્યથી બની ન શકે?"],
  hP2: ["A factor uses each prime no more often than {N} does.", "गुणनखंड हर अभाज्य को {N} से ज़्यादा बार नहीं लेता।", "અવયવ દરેક અવિભાજ્યને {N} કરતાં વધુ વાર લેતો નથી."],
  hP3: ["Look for a prime that {N} lacks, or has too few of.", "ऐसा अभाज्य खोजो जो {N} में न हो या कम हो।", "એવો અવિભાજ્ય શોધો જે {N} માં ન હોય કે ઓછો હોય."],
  wf1: ["{N} = {pf}", "{N} = {pf}", "{N} = {pf}"],
  wf2: ["Choose some of these primes and multiply: that gives a factor.", "इनमें से कुछ अभाज्य चुनकर गुणा करो: यह एक गुणनखंड देता है।", "આમાંથી કેટલાક અવિભાજ્ય લઈને ગુણાકાર કરો: તે એક અવયવ આપે છે."],
  wf3: ["Choosing none gives 1; choosing all gives {N}.", "कोई न चुनो तो 1; सभी चुनो तो {N}।", "કોઈ ન લો તો 1; બધા લો તો {N}."],
  wf4: ["Factors: {list}", "गुणनखंड: {list}", "અવયવ: {list}"],
  wf4n: ["{c} factors in all.", "कुल {c} गुणनखंड।", "કુલ {c} અવયવ."]
});

/* ---------------------------------------------------------------- the six rounds (every factor is COMPUTED from the prime list; nf = the number that is not a factor, three = factors shown beside it) */
function primeList(n) { var o = [], p = 2; while (n > 1) { while (n % p === 0) { o.push(p); n /= p; } p++; } return o; }
function expo(list) { var m = {}; list.forEach(function (p) { m[p] = (m[p] || 0) + 1; }); return m; }
function allFactors(pf) {   /* every sub-product of the prime list, 1 and the number included, no repeats */
  var seen = {}, out = []; for (var mask = 0; mask < (1 << pf.length); mask++) { var v = 1; for (var i = 0; i < pf.length; i++) if (mask & (1 << i)) v *= pf[i]; if (!seen[v]) { seen[v] = 1; out.push(v); } }
  return out.sort(function (a, b) { return a - b; });
}
function expr(list) { return list.join(" × "); }
function mkRound(N, nf, three) {
  var pf = primeList(N), opts = three.concat([nf]).sort(function (a, b) { return a - b; });
  return { N: N, pf: pf, facs: allFactors(pf), nf: nf, opts: opts.map(String) };
}
var RR = [mkRound(225, 27, [15, 45, 75]), mkRound(90, 12, [18, 30, 45]), mkRound(105, 70, [15, 35, 105]), mkRound(132, 88, [12, 22, 33]), mkRound(360, 50, [30, 36, 60]), mkRound(840, 98, [56, 60, 70])];
function prod(list) { return list.reduce(function (a, b) { return a * b; }, 1); }
function omega(x) { return primeList(x).length; }
function subsetFor(pf, x) {   /* the chips (by index) whose product is x */
  var sel = pf.map(function () { return false; }), rest = x;
  pf.forEach(function (p, i) { if (rest % p === 0) { sel[i] = true; rest /= p; } }); return sel;
}
function missingOf(r, w) { return r.facs.filter(function (f) { return w.found.indexOf(f) < 0; }).sort(function (a, b) { return omega(a) - omega(b) || a - b; }); }
function whyNot(r) {   /* the first prime of nf that N has too few of */
  var xe = expo(primeList(r.nf)), ne = expo(r.pf), ps = Object.keys(xe).map(Number).sort(function (a, b) { return a - b; });
  for (var i = 0; i < ps.length; i++) if (xe[ps[i]] > (ne[ps[i]] || 0)) return { p: ps[i], e: xe[ps[i]], f: ne[ps[i]] || 0 };
  return null;
}
function whyText(r) { var y = whyNot(r); return tr(y.f ? "whyMany" : "whyNone", { x: r.nf, N: r.N, p: y.p, e: y.e, f: y.f }); }
function selProd(r, w) { var p = 1; r.pf.forEach(function (q, i) { if (w.sel[i]) p *= q; }); return p; }
function selAny(w) { return w.sel.some(Boolean); }
function addFactor(r, w) {
  var p = selProd(r, w);
  if (w.found.indexOf(p) >= 0) { R.fx.dup = p; R.fx.dupAt = now(); later(950, invalidate); sfx.miss(); say(tr("dupe", { p: p }), "miss"); return; }   /* a harmless slip: no try used, no first-time credit lost */
  w.found.push(p); w.found.sort(function (a, b) { return a - b; }); w.sel = r.pf.map(function () { return false; });
  R.fx.add = p; R.fx.addAt = now(); sfx.pop();
  if (w.found.length >= r.facs.length) say(tr("allIn", { a: r.facs.length }), "good");
  else say(p === 1 ? tr("addOne") : tr("added", { p: p, N: r.N, q: r.N / p }), "good");
}

function drawCollection(g, x, y, w, h, r, found, title) {
  var total = r.facs.length, fx = R.fx, i;
  card(g, x, y, w, h, { r: 22, fill: "#fff", flat: true });
  var headH = title ? 58 : 0;
  if (title) txt(g, title, x + 26, y + 42, { size: "label", fill: C.inkSoft, maxw: w - 60 });
  var gx = x + 20, gy = y + headH + 10, gw = w - 40, gh = h - headH - 20;
  var perMax = Math.max(1, Math.floor(gw / 76)), rows = Math.ceil(total / perMax), per = Math.ceil(total / rows), cw = Math.min(136, gw / per), rowH = Math.min(92, gh / rows);
  var x0 = gx + (gw - per * cw) / 2, y0 = gy + (gh - rows * rowH) / 2;
  for (i = 0; i < total; i++) {
    var cx = x0 + (i % per) * cw + 4, cy = y0 + Math.floor(i / per) * rowH + 4, ww = cw - 8, hh = rowH - 8, v = found[i];
    if (v == null) { el("rect", { x: cx, y: cy, width: ww, height: hh, rx: 14, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "9 7" }, g); continue; }
    var pa = fx.add === v ? anim(fx.addAt, 500) : null, dp = fx.dup === v ? anim(fx.dupAt, 900) : null, cg = grp(g, pa ? { class: "np-pop", style: pa } : dp ? { class: "np-pop", style: dp } : {});
    el("rect", { x: cx, y: cy, width: ww, height: hh, rx: 14, fill: dp ? C.warmPale : C.goodPale, stroke: dp ? C.warm : C.good, "stroke-width": 3 }, cg);
    var big = ww >= 100 && hh >= 64, sz = big ? "prompt" : "label";
    txt(cg, String(v), cx + ww / 2, cy + hh / 2 + T[sz] * 0.35, { size: sz, anchor: "middle", fill: dp ? C.warmDark : C.goodDark, maxw: ww - 10, sizes: big ? ["prompt", "label", "micro"] : ["label", "micro"] });
  }
}

ENG = {
  rounds: RR,
  steps: function () { return ["act", "pick"]; },
  reset: function (r) { return { sel: r.pf.map(function () { return false; }), found: [] }; },
  task: function (r, id) { return tr(isPick(id) ? "tPick" : "tAct", { N: r.N }); },
  say: function (r, id, w) { return isPick(id) ? tr("sayPick", { N: r.N }) : tr(w.found.length ? "sayMore" : "sayStart"); },
  ready: function () { return true; },
  judge: function (r, id, w) {
    var m = missingOf(r, w); if (!m.length) return null;
    return { m: m.length, k: omega(m[0]), x: m[0] };
  },
  reveal: function (r, id, w) { w.found = r.facs.slice(); w.sel = r.pf.map(function () { return false; }); },
  pick: function (r) { return { opts: r.opts, ans: String(r.nf) }; },
  truth: function (r) { return r.facs.join(", "); },
  msg: function (r, id, kind, j) {
    if (isPick(id)) {
      if (kind === "miss") { var x = Number(r.opts[S.chosen]); return tr("missPick", { x: x, xf: expr(primeList(x)), N: r.N }); }
      return whyText(r);
    }
    if (kind === "right") return tr("rightAct", { c: r.facs.length, N: r.N });
    if (kind === "ans") return tr("ansAct", { c: r.facs.length });
    return tr(j.k === 0 ? "missOne" : j.k === r.pf.length ? "missAll" : j.k === 1 ? "missK1" : "missK", { m: j.m, k: j.k });
  },
  hints: function (r, id, w) {
    if (isPick(id)) return [tr("hP1", { N: r.N }), tr("hP2", { N: r.N }), tr("hP3", { N: r.N }), whyText(r)];
    var m = missingOf(r, w), a = [tr("hA1", { N: r.N }), tr("hA2")];
    if (!m.length) return a.concat([tr("hAdone"), tr("hAdone")]);
    var k = omega(m[0]), x = m[0];
    a.push(tr(k === 0 ? "hA3one" : k === r.pf.length ? "hA3all" : k === 1 ? "hA3k1" : "hA3", { m: m.length, k: k }));
    a.push(x === 1 ? tr("hA4one") : tr("hA4", { x: x, xf: expr(primeList(x)) }));
    return a;
  },
  onHint: function (r, id, w, rung) {   /* the bottom-out rung selects the chips of the first missing factor */
    if (isPick(id) || rung !== 3) return; var m = missingOf(r, w); if (m.length) w.sel = subsetFor(r.pf, m[0]);
  },
  working: function (r) {
    var o = [tr("wf1", { N: r.N, pf: expr(r.pf) }), tr("wf2"), tr("wf3", { N: r.N })];
    o.push(r.facs.length <= 16 ? tr("wf4", { list: r.facs.join(", ") }) : tr("wf4n", { c: r.facs.length })); return o;
  },
  snap: function (r, w, id) {
    return { number: r.N, primeFactors: r.pf.slice(), selected: w.sel.slice(), builtProduct: selAny(w) ? selProd(r, w) : null, factorsFound: w.found.slice(), foundCount: w.found.length };
  },
  taps: function (r, id, w) {   /* test mode only: the taps that solve the step */
    if (isPick(id)) return ["opt:" + r.nf];
    var o = []; missingOf(r, w).forEach(function (x) { subsetFor(r.pf, x).forEach(function (b, i) { if (b) o.push("p:" + i); }); o.push("add"); }); return o.concat(["check"]);
  },
  cmds: {
    toggle: function (i) { if (S.screen !== "walk" || S.closed || isPick(stepId())) return; var w = S.w; if (w.sel[i] != null) { w.sel[i] = !w.sel[i]; invalidate(); } },
    add: function () { if (S.screen !== "walk" || S.closed || isPick(stepId())) return; addFactor(roundOf(), S.w); invalidate(); },
    clear: function () { if (S.screen !== "walk" || S.closed) return; S.w.sel = S.w.sel.map(function () { return false; }); invalidate(); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, closed = S.closed, pk = isPick(stepId()), n = r.pf.length, i;
    var lab = r.N + " =", labW = measure(lab, T.xl) + 30;
    if (pk) {
      /* step 2: the number with its primes (not tappable) and the complete factor list */
      var cs = 84, gp = 34, cy = 44 + cs / 2, x = 50;
      txt(g, lab, x, cy + T.xl * 0.35, { size: "xl", fill: C.ink }); x += labW;
      r.pf.forEach(function (p, k) {
        el("rect", { x: x, y: cy - cs / 2, width: cs, height: cs, rx: 20, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
        txt(g, String(p), x + cs / 2, cy + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.accentDark });
        if (k < n - 1) txt(g, "×", x + cs + gp / 2, cy + 11, { size: "label", anchor: "middle", fill: C.inkSoft });
        x += cs + gp;
      });
      var ex = expo(r.pf), ps = Object.keys(ex).map(Number).sort(function (u, v) { return u - v; }), py = 152, ph = bh - py - 34;
      card(g, 50, py, bw - 100, ph, { r: 22, fill: "#fff", flat: true });
      txt(g, tr("primesOf", { N: r.N }), 76, py + 44, { size: "label", fill: C.inkSoft, maxw: bw - 160 });
      var tw = 190, tg = 24, tx0 = 50 + (bw - 100 - (ps.length * tw + (ps.length - 1) * tg)) / 2, th = Math.min(170, ph - 96), ty = py + 70 + (ph - 70 - th) / 2;
      ps.forEach(function (q, k) {
        var tx = tx0 + k * (tw + tg);
        el("rect", { x: tx, y: ty, width: tw, height: th, rx: 24, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g);
        txt(g, String(q), tx + tw / 2, ty + th * 0.5, { size: "display", anchor: "middle", fill: C.accentDark });
        txt(g, tr(ex[q] === 1 ? "time1" : "timesN", { e: ex[q] }), tx + tw / 2, ty + th - 26, { size: "label", anchor: "middle", fill: C.ink, maxw: tw - 20, sizes: ["label", "micro"] });
      });
      return;
    }
    /* step 1: tap primes -> product -> Add factor -> collection */
    var chip = 104, gap = 40, cy1 = 44 + chip / 2, x1 = 50;
    txt(g, lab, x1, cy1 + T.xl * 0.35, { size: "xl", fill: C.ink }); x1 += labW;
    r.pf.forEach(function (p, k) {
      var on = w.sel[k];
      bbtn(g, "p:" + k, "prime " + p, x1, cy1 - chip / 2, chip, chip, String(p), function () { w.sel[k] = !w.sel[k]; sfx.tick(); },
        { kind: on ? "primary" : "ghost", size: "xl", sizes: ["xl", "prompt"], r: 26, disabled: closed, dim: false });
      if (k < n - 1) txt(g, "×", x1 + chip + gap / 2, cy1 + 11, { size: "label", anchor: "middle", fill: C.inkSoft });
      x1 += chip + gap;
    });
    var by = 170, any = selAny(w);
    card(g, 50, by, 600, 104, { r: 26, fill: "#fff", flat: true });
    var str = any ? (function () { var sp = r.pf.filter(function (q, k) { return w.sel[k]; }); return sp.length > 1 ? expr(sp) + " = " + prod(sp) : String(sp[0]); })() : tr("noPrimes");
    txt(g, str, 350, by + 52 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: any ? C.ink : C.inkSoft, maxw: 560, sizes: ["prompt", "label", "micro"], weight: any ? BOLD : REG });
    bbtn(g, "add", "Add factor", 670, by, 300, 104, tr("addBtn"), function () { addFactor(r, w); }, { disabled: closed, size: "prompt", sizes: ["prompt", "label", "micro"] });
    bbtn(g, "clear", "Clear", 984, by, 190, 104, tr("clearBtn"), function () { w.sel = w.sel.map(function () { return false; }); sfx.tick(); }, { kind: "ghost", disabled: closed || !any, size: "label", sizes: ["label", "micro"] });
    txt(g, tr("foundOf", { a: w.found.length, b: r.facs.length }), 1190, by + 52 + T.label * 0.35, { size: "label", fill: C.inkSoft, maxw: 240, sizes: ["label", "micro"] });
    drawCollection(g, 50, 294, bw - 100, bh - 294 - 34, r, w.found, null);
  }
};

SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only */
  taps: function () { return ENG.taps(roundOf(), stepId(), S.w); }, measure: measure, T: T, tr: tr, STR: STR, lang: function () { return lang; },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; },
  RR: RR, ENG: ENG, S: function () { return S; }
};
S = freshState(false);
resumeProgress();
render();
post({ type: "ready", toolId: TOOL_ID, toolKey: "factor_builder" });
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
