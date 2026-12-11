// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch5_viral_newtools/class6_ch5_idli_vada_caller.html ("Idli-Vada Caller", M1.S2.T2.C5.2D1; the HTML's own id was class6_ch5_idli_vada_caller).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S2.T2.C5.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Idli-Vada Caller board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Idli-Vada Caller"></svg>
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
/* Idli-Vada Caller · M1.S2.T2.C5.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 5 Prime Time.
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
var TOOL_ID = "M1.S2.T2.C5.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Idli-Vada Caller
// KEY: idli_vada_caller
// PICS: hero_idli

/* NCERT Ganita Prakash Grade 6 ch 5 "Prime Time", Multiples and Common Multiples (idli-vada).
   Learning object: a RING of 60 children called round one at a time. Idli is said at the multiples of one number, vada at the multiples of another,
   and a child who must say both glows gold: the gold numbers are the common multiples. The child sets the two numbers, presses Play, reads the colours and the tally,
   taps a gold child to see the two skip-counting lists side by side, and types the first gold number (or how many gold children there are).
   Cards: 3 and 5 -> 15; 4 and 6 -> 12; 2 and 5 up to 60 -> 6 calls; 3 and 7 -> 21; then two open challenges (nobody says just vada; first call after 50). */
Object.assign(STR, {
  title: ["Idli-Vada Caller", "इडली-वड़ा कॉलर", "ઇડલી-વડા કૉલર"],
  blurb: ["Call idli and vada round the ring. Find the gold children!", "इडली और वड़ा बोलो। सुनहरे बच्चों को ढूँढो!", "ઇડલી અને વડા બોલાવો. સોનેરી બાળકો શોધો!"],
  finishTitle: ["Common multiples found", "सामान्य गुणज मिल गए", "સામાન્ય ગુણિત મળી ગયા"],
  /* the words on the board */
  idliW: ["Idli", "इडली", "ઇડલી"], vadaW: ["Vada", "वड़ा", "વડા"],
  nIdli: ["Idli number", "इडली संख्या", "ઇડલી સંખ્યા"], nVada: ["Vada number", "वड़ा संख्या", "વડા સંખ્યા"],
  play: ["Play", "चलाओ", "ચલાવો"], bothLists: ["Both lists", "दोनों सूचियाँ", "બંને યાદી"],
  nextGold: ["Next gold", "अगला सुनहरा", "આગળનું સોનેરી"], closeW: ["Close", "बंद करो", "બંધ કરો"],
  tIdli: ["Just idli", "सिर्फ़ इडली", "ફક્ત ઇડલી"], tVada: ["Just vada", "सिर्फ़ वड़ा", "ફક્ત વડા"], tBoth: ["Idli-vada", "इडली-वड़ा", "ઇડલી-વડા"], tPlain: ["Plain", "सादे", "સાદા"],
  called: ["Called {n} of 60", "बोले: 60 में से {n}", "બોલાયા: 60 માંથી {n}"],
  yourGuess: ["Your guess", "तुम्हारा अनुमान", "તમારું અનુમાન"], yourAns: ["Your answer", "तुम्हारा उत्तर", "તમારો જવાબ"],
  guessIs: ["Guess: {g}", "अनुमान: {g}", "અનુમાન: {g}"],
  noGold: ["No gold up to 60. First: {n}", "60 तक कोई सुनहरा नहीं। पहला: {n}", "60 સુધી કોઈ સોનેરી નથી. પહેલું: {n}"],
  tapGold: ["Tap a gold child", "सुनहरे बच्चे को दबाओ", "સોનેરી બાળકને ટેપ કરો"],
  listTitle: ["Child {n} says idli AND vada", "बच्चा {n} इडली और वड़ा दोनों बोलता है", "બાળક {n} ઇડલી અને વડા બંને બોલે છે"],
  listRule: ["A number in both lists is a common multiple.", "दोनों सूचियों में आने वाली संख्या सामान्य गुणज है।", "બંને યાદીમાં આવતી સંખ્યા સામાન્ય ગુણિત છે."],
  wNow: ["Now at child {n}", "अब बच्चा {n} पर", "હવે બાળક {n} પર"], wFirst: ["First gold: {n}", "पहला सुनहरा: {n}", "પહેલું સોનેરી: {n}"],
  wCount: ["Gold so far: {n}", "अब तक सुनहरे: {n}", "અત્યાર સુધી સોનેરી: {n}"],
  /* the task card */
  tPredF: ["Idli {a}, vada {b}. Guess the first idli-vada number.", "इडली {a}, वड़ा {b}। पहली इडली-वड़ा संख्या का अनुमान लगाओ।", "ઇડલી {a}, વડા {b}. પહેલી ઇડલી-વડા સંખ્યાનું અનુમાન કરો."],
  tPredC: ["Idli {a}, vada {b}, up to 60. Guess how many idli-vada calls.", "इडली {a}, वड़ा {b}, 60 तक। इडली-वड़ा कितनी बार बोलेंगे? अनुमान लगाओ।", "ઇડલી {a}, વડા {b}, 60 સુધી. ઇડલી-વડા કેટલી વાર બોલાશે? અનુમાન કરો."],
  tPlay: ["Set idli to {a} and vada to {b}. Press Play.", "इडली {a} और वड़ा {b} रखो। चलाओ दबाओ।", "ઇડલી {a} અને વડા {b} રાખો. ચલાવો દબાવો."],
  tAnsF: ["Which child says idli-vada first? Type the number.", "इडली-वड़ा सबसे पहले कौन बोलता है? संख्या लिखो।", "ઇડલી-વડા સૌથી પહેલાં કોણ બોલે? સંખ્યા લખો."],
  tAnsC: ["How many children say idli-vada? Type the number.", "कितने बच्चे इडली-वड़ा बोलते हैं? संख्या लिखो।", "કેટલાં બાળકો ઇડલી-વડા બોલે? સંખ્યા લખો."],
  tNever: ["Choose two numbers so nobody says just vada. Press Play.", "दो संख्याएँ ऐसी चुनो कि कोई सिर्फ़ वड़ा न बोले। चलाओ दबाओ।", "બે સંખ્યા એવી પસંદ કરો કે કોઈ ફક્ત વડા ન બોલે. ચલાવો દબાવો."],
  tLate: ["Choose two numbers below 10. The first idli-vada comes after 50.", "10 से छोटी दो संख्याएँ चुनो। पहला इडली-वड़ा 50 के बाद आए।", "10 થી નાની બે સંખ્યા પસંદ કરો. પહેલો ઇડલી-વડા 50 પછી આવે."],
  pNever: ["Is every vada child also an idli child?", "क्या हर वड़ा बोलने वाला बच्चा इडली भी बोलता है?", "શું દરેક વડા બોલતું બાળક ઇડલી પણ બોલે છે?"],
  pLate: ["How do you get the first idli-vada number from {a} and {b}?", "{a} और {b} से पहली इडली-वड़ा संख्या कैसे मिलती है?", "{a} અને {b} પરથી પહેલી ઇડલી-વડા સંખ્યા કેવી રીતે મળે?"],
  oAlways: ["Yes, always", "हाँ, हमेशा", "હા, હંમેશા"], oNever: ["No, never", "नहीं, कभी नहीं", "ના, ક્યારેય નહીં"], oSome: ["Only some", "सिर्फ़ कुछ", "ફક્ત કેટલાક"],
  /* the message pill (<= 44 characters in every language) */
  sayPred: ["Think first. Type your guess.", "पहले सोचो। अनुमान लिखो।", "પહેલાં વિચારો. અનુમાન લખો."],
  sayPlay: ["Use + and −, then press Play.", "+ और − दबाओ, फिर चलाओ दबाओ।", "+ અને − દબાવો, પછી ચલાવો દબાવો."],
  sayAnsF: ["Read the colours. Type the first gold.", "रंग देखो। पहला सुनहरा लिखो।", "રંગ જુઓ. પહેલું સોનેરી લખો."],
  sayAnsC: ["Read the tally. Type the count.", "गिनती देखो। संख्या लिखो।", "ગણતરી જુઓ. સંખ્યા લખો."],
  sayNever: ["Keep vada bigger than idli.", "वड़ा संख्या इडली से बड़ी रखो।", "વડા સંખ્યા ઇડલીથી મોટી રાખો."],
  sayLate: ["Try two numbers below 10.", "10 से छोटी दो संख्याएँ आज़माओ।", "10 થી નાની બે સંખ્યા અજમાવો."],
  sayPick: ["Look at the ring. Pick an answer.", "घेरा देखो। उत्तर चुनो।", "વર્તુળ જુઓ. જવાબ પસંદ કરો."],
  mCall: ["Calling round the ring!", "घेरे में बुलाया जा रहा है!", "વર્તુળમાં બોલાવાઈ રહ્યું છે!"],
  mPlayed: ["All called! Gold children: {g}.", "सब बोल चुके! सुनहरे बच्चे: {g}।", "બધાં બોલી ગયાં! સોનેરી બાળકો: {g}."],
  mIn: ["{n} is in both lists!", "{n} दोनों सूचियों में है!", "{n} બંને યાદીમાં છે!"],
  mNotGold: ["That child is not gold.", "यह बच्चा सुनहरा नहीं है।", "આ બાળક સોનેરી નથી."],
  mZero: ["Start with a digit from 1 to 9.", "1 से 9 में से कोई अंक लिखो।", "1 થી 9 માંથી કોઈ અંક લખો."],
  mFull: ["Two digits are enough.", "दो अंक काफ़ी हैं।", "બે અંક પૂરતા છે."],
  rPred: ["Guess {g} saved. Now test it!", "अनुमान {g} सहेजा। अब जाँचो!", "અનુમાન {g} સાચવ્યું. હવે ચકાસો!"],
  rPlay: ["The caller ran. Look at the gold!", "खेल चला। सुनहरे बच्चे देखो!", "રમત ચાલી. સોનેરી બાળકો જુઓ!"],
  rAnsHit: ["You guessed it: {n}!", "तुमने सही अनुमान लगाया: {n}!", "તમે સાચું અનુમાન કર્યું: {n}!"],
  rAnsOk: ["Right! It is {n}. You guessed {g}.", "सही! यह {n} है। अनुमान था {g}।", "સાચું! તે {n} છે. અનુમાન {g} હતું."],
  rNever: ["Nobody says just vada. Well done!", "कोई सिर्फ़ वड़ा नहीं बोलता। शाबाश!", "કોઈ ફક્ત વડા બોલતું નથી. શાબાશ!"],
  rLate: ["First gold at {n}. After 50!", "पहला सुनहरा {n} पर। 50 के बाद!", "પહેલું સોનેરી {n} પર. 50 પછી!"],
  rPickN: ["Right! Every green child is gold too.", "सही! हर हरा बच्चा सुनहरा भी है।", "સાચું! દરેક લીલું બાળક સોનેરી પણ છે."],
  rPickL: ["Right! {a} × {b} = {p}.", "सही! {a} × {b} = {p}।", "સાચું! {a} × {b} = {p}."],
  missSet: ["Set idli {a} and vada {b} first.", "पहले इडली {a} और वड़ा {b} रखो।", "પહેલાં ઇડલી {a} અને વડા {b} રાખો."],
  missLists: ["Tap a gold child to see both lists.", "सूचियाँ देखने सुनहरा बच्चा दबाओ।", "યાદી જોવા સોનેરી બાળક ટેપ કરો."],
  missBigger: ["Make vada bigger than idli.", "वड़ा संख्या इडली से बड़ी रखो।", "વડા સંખ્યા ઇડલીથી મોટી રાખો."],
  missJV: ["Still {n} say just vada. Try again.", "अब भी {n} सिर्फ़ वड़ा बोलते हैं।", "હજી {n} ફક્ત વડા બોલે છે."],
  missBelow: ["Both numbers must be below 10.", "दोनों संख्याएँ 10 से छोटी हों।", "બંને સંખ્યા 10 થી નાની હોય."],
  missEarly: ["First gold is {n}. Need one after 50.", "पहला सुनहरा {n} है। 50 के बाद चाहिए।", "પહેલું સોનેરી {n} છે. 50 પછી જોઈએ."],
  missNotGold: ["{n} is not gold. Check its colour.", "{n} सुनहरा नहीं है। रंग देखो।", "{n} સોનેરી નથી. રંગ જુઓ."],
  missLater: ["{n} is gold, but one comes earlier.", "{n} सुनहरा है, पर पहले एक और है।", "{n} સોનેરી છે, પણ એક પહેલાં આવે છે."],
  missBig: ["The ring stops at 60.", "घेरा 60 पर रुकता है।", "વર્તુળ 60 પર અટકે છે."],
  missMany: ["Too many. Count only the gold ones.", "बहुत ज़्यादा। सिर्फ़ सुनहरे गिनो।", "બહુ વધારે. ફક્ત સોનેરી ગણો."],
  missFew: ["Too few. Count every gold child.", "बहुत कम। हर सुनहरा बच्चा गिनो।", "બહુ ઓછા. દરેક સોનેરી બાળક ગણો."],
  missPick: ["Look at the ring again.", "घेरे को फिर देखो।", "વર્તુળને ફરી જુઓ."],
  ansPlay: ["Here is a pair that works.", "यह रही एक सही जोड़ी।", "આ રહી એક સાચી જોડી."],
  ansFirst: ["The walk stops at the first gold: {n}.", "चलने पर पहला सुनहरा {n} पर रुकता है।", "ચાલતાં પહેલું સોનેરી {n} પર અટકે છે."],
  ansCount: ["Counting the gold children: {n}.", "सुनहरे बच्चे गिनने पर: {n}।", "સોનેરી બાળકો ગણતાં: {n}."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansPred: ["Any guess is fine. Now test it.", "कोई भी अनुमान ठीक है। अब जाँचो।", "કોઈ પણ અનુમાન ચાલે. હવે ચકાસો."],
  /* hints: orienting, strategic, specific */
  hPr1: ["Picture the idli list and the vada list.", "इडली और वड़ा की सूचियाँ सोचो।", "ઇડલી અને વડાની યાદી વિચારો."],
  hPr2: ["Idli-vada numbers are in both lists.", "इडली-वड़ा संख्याएँ दोनों सूचियों में हैं।", "ઇડલી-વડા સંખ્યાઓ બંને યાદીમાં છે."],
  hPr3: ["Write a few of each. Find the first match.", "दोनों की कुछ संख्याएँ लिखो। पहला मेल ढूँढो।", "બંનેની થોડી સંખ્યા લખો. પહેલો મેળ શોધો."],
  hPr3c: ["Find every match up to 60. Count them.", "60 तक हर मेल ढूँढो। उन्हें गिनो।", "60 સુધી દરેક મેળ શોધો. તેમને ગણો."],
  hPl1: ["Each colour is a list. Read the colours.", "हर रंग एक सूची है। रंग पढ़ो।", "દરેક રંગ એક યાદી છે. રંગ વાંચો."],
  hPl3: ["Press Play and find the first gold.", "चलाओ दबाओ, पहला सुनहरा ढूँढो।", "ચલાવો દબાવો, પહેલું સોનેરી શોધો."],
  hAn1: ["Which children glow gold?", "कौन-से बच्चे सुनहरे हैं?", "કયાં બાળકો સોનેરી છે?"],
  hAn2: ["Gold means both lists. Start at 1.", "सुनहरा यानी दोनों सूचियाँ। 1 से चलो।", "સોનેરી એટલે બંને યાદી. 1 થી ચાલો."],
  hAn3F: ["Walk from 1. Stop at the first gold.", "1 से चलो। पहले सुनहरे पर रुको।", "1 થી ચાલો. પહેલા સોનેરી પર અટકો."],
  hAn3C: ["The tally counts idli-vada children.", "गिनती में इडली-वड़ा बच्चे गिने जाते हैं।", "ગણતરીમાં ઇડલી-વડા બાળકો ગણાય છે."],
  hNv1: ["Vada children should be idli ones too.", "हर वड़ा बच्चा इडली भी बोले।", "દરેક વડા બાળક ઇડલી પણ બોલે."],
  hNv2: ["Make vada a multiple of idli.", "वड़ा संख्या को इडली का गुणज रखो।", "વડા સંખ્યાને ઇડલીનો ગુણિત રાખો."],
  hNv3: ["Try idli 4 and vada 8. Press Play.", "इडली 4, वड़ा 8 आज़माओ। चलाओ दबाओ।", "ઇડલી 4, વડા 8 અજમાવો. ચલાવો દબાવો."],
  hLt1: ["You want the first gold far away.", "पहला सुनहरा दूर चाहिए।", "પહેલું સોનેરી દૂર જોઈએ."],
  hLt2: ["Try two big numbers below 10.", "10 से छोटी दो बड़ी संख्याएँ लो।", "10 થી નાની બે મોટી સંખ્યા લો."],
  hLt3: ["Try idli 7 and vada 8. Press Play.", "इडली 7, वड़ा 8 आज़माओ। चलाओ दबाओ।", "ઇડલી 7, વડા 8 અજમાવો. ચલાવો દબાવો."],
  hPkN1: ["Look at the green children.", "हरे बच्चों को देखो।", "લીલાં બાળકોને જુઓ."],
  hPkN2: ["Are they gold too?", "क्या वे सुनहरे भी हैं?", "શું તેઓ સોનેરી પણ છે?"],
  hPkN3: ["Is a green child always an idli child?", "क्या हरा बच्चा हमेशा इडली भी बोलता है?", "શું લીલું બાળક હંમેશા ઇડલી પણ બોલે?"],
  hPkL1: ["Look at the first gold number.", "पहली सुनहरी संख्या देखो।", "પહેલી સોનેરી સંખ્યા જુઓ."],
  hPkL2: ["Compare it with {a} and {b}.", "इसे {a} और {b} से मिलाओ।", "તેને {a} અને {b} સાથે સરખાવો."],
  hPkL3: ["Try multiplying {a} and {b}.", "{a} और {b} का गुणा करके देखो।", "{a} અને {b} નો ગુણાકાર કરી જુઓ."],
  /* the working (opened after the hints) */
  wk1: ["Idli: multiples of {a}. Vada: multiples of {b}.", "इडली: {a} के गुणज। वड़ा: {b} के गुणज।", "ઇડલી: {a} ના ગુણિત. વડા: {b} ના ગુણિત."],
  wk2: ["Idli-vada numbers: {l}.", "इडली-वड़ा संख्याएँ: {l}।", "ઇડલી-વડા સંખ્યાઓ: {l}."],
  wk3: ["Each is a multiple of {f}. The first one shows where the rest fall.", "हर एक {f} का गुणज है। पहली संख्या बाकी की जगह बताती है।", "દરેક {f} નો ગુણિત છે. પહેલી સંખ્યા બાકીની જગ્યા બતાવે છે."],
  wk4: ["Nobody says just vada: every multiple of {b} is a multiple of {a}.", "कोई सिर्फ़ वड़ा नहीं बोलता: {b} का हर गुणज {a} का भी गुणज है।", "કોઈ ફક્ત વડા બોલતું નથી: {b} નો દરેક ગુણિત {a} નો પણ ગુણિત છે."],
  wk5: ["First gold: {f}. It is {a} × {b} = {f}.", "पहला सुनहरा: {f}। यह {a} × {b} = {f} है।", "પહેલું સોનેરી: {f}. તે {a} × {b} = {f} છે."]
});

var RR = [
  { k: "first", a: 3, b: 5, steps: ["predict", "play", "answer"], lists: true },
  { k: "first", a: 4, b: 6, steps: ["predict", "play", "answer"] },
  { k: "count", a: 2, b: 5, steps: ["predict", "play", "answer"] },
  { k: "first", a: 3, b: 7, steps: ["predict", "play", "answer"] },
  { k: "never", steps: ["play", "pick"] },
  { k: "late", steps: ["play", "pick"] }
];
var PER = 70, SND = 0, GEO = { pts: [], rt: 24, ix0: 94, ix1: 1378, oy: 94, ih: 330 };
var COL = { 0: { f: "#FFFFFF", s: "#B8C4D4", sw: 3 }, 1: { f: "#FFD9B5", s: "#E8743B", sw: 4 }, 2: { f: "#C8EBD0", s: "#2E8540", sw: 4 }, 3: { f: "#F9D44C", s: "#B07A00", sw: 6 } };
function kindOf(n, a, b) { var i = n % a === 0, v = n % b === 0; return i && v ? 3 : i ? 1 : v ? 2 : 0; }
function goldList(a, b) { var o = [], n; for (n = 1; n <= 60; n++) if (kindOf(n, a, b) === 3) o.push(n); return o; }
function tallyOf(a, b, upto) { var t = [0, 0, 0, 0], n; for (n = 1; n <= upto; n++) t[kindOf(n, a, b)]++; return t; }
function justVada(a, b) { var t = tallyOf(a, b, 60); return t[2]; }
function truthOf(r) { return r.k === "count" ? Math.floor(60 / lcm(r.a, r.b)) : lcm(r.a, r.b); }
function cardA(r) { return r.a == null ? S.w.a : r.a; }
function cardB(r) { return r.b == null ? S.w.b : r.b; }
function listShort(arr) { return arr.length > 7 ? arr.slice(0, 4).join(", ") + " … " + arr[arr.length - 1] : arr.join(", "); }
function note(text) { sfx.miss(); say(text, "miss"); }
function shownN(w) { return w.play ? Math.min(60, Math.floor((now() - w.play.t0) / PER) + 1) : w.done ? 60 : 0; }
function tickPlay(w) {
  if (!w.play) return;
  var n = shownN(w), k;
  for (k = SND + 1; k <= n; k++) if (kindOf(k, w.a, w.b) === 3) { sfx.pop(); break; }
  SND = Math.max(SND, n);
  if (now() - w.play.t0 >= 60 * PER) { w.play = null; w.done = true; sfx.ok(); say(tr("mPlayed", { g: goldList(w.a, w.b).length })); R.lastAct = now(); invalidate(); }
}
function setNum(which, d) { var w = S.w; if (w.play) return; w[which] = clampN(w[which] + d, 2, 12); w.done = false; w.open = 0; w.walk = null; sfx.tick(); }
function doPlay() { var w = S.w; if (w.play) return; w.open = 0; w.walk = null; w.play = { t0: now() }; w.done = false; SND = 0; tween(60 * PER + 120); sfx.fold(); say(tr("mCall")); }
function openList(n) { var w = S.w; w.open = n; w.saw = true; sfx.pop(); say(tr("mIn", { n: n }), "good"); }
function nextGold() { var w = S.w, g = goldList(w.a, w.b), i = g.indexOf(w.open); if (!g.length) return; w.open = g[(i + 1) % g.length]; sfx.tick(); }
function typeDigit(d) {
  var w = S.w; if (w.kp.length >= 2) { note(tr("mFull")); return; }
  if (w.kp === "" && d === "0") { note(tr("mZero")); return; }
  w.kp += d; sfx.tick();
}
function backspace() { var w = S.w; w.kp = w.kp.slice(0, -1); sfx.tick(); }
function clearKp() { var w = S.w; w.kp = ""; sfx.tick(); }
function startWalk(w, r) {
  var L = lcm(w.a, w.b), per = r.k === "count" ? 28 : 65, to = r.k === "count" ? 60 : L, test = qs.get("test") === "1", t0 = test ? now() - to * per - 1000 : now();   /* a check script gets the finished walk, not the animation */
  w.walk = { t0: t0, to: to, per: per, mode: r.k }; if (!test) tween(to * per + 300);
}
function walkPos(w) { return w.walk ? Math.min(w.walk.to, Math.floor((now() - w.walk.t0) / w.walk.per) + 1) : 0; }

function ringGeom(bw, bh) {   /* 60 points evenly spaced round a rounded rectangle, child 1 at the top left, clockwise */
  var ins = 56, x0 = ins, y0 = ins, x1 = bw - ins, y1 = bh - ins, rc = 62, Lx = x1 - x0 - 2 * rc, Ly = y1 - y0 - 2 * rc, arc = Math.PI * rc / 2;
  var P = 2 * Lx + 2 * Ly + 4 * arc, step = P / 60, pts = [], k, s, p;
  for (k = 0; k < 60; k++) {
    s = (k + 0.5) * step;
    if (s < Lx) p = [x0 + rc + s, y0];
    else if ((s -= Lx) < arc) p = polar([x1 - rc, y0 + rc], rc, -90 + s / rc / D2R);
    else if ((s -= arc) < Ly) p = [x1, y0 + rc + s];
    else if ((s -= Ly) < arc) p = polar([x1 - rc, y1 - rc], rc, s / rc / D2R);
    else if ((s -= arc) < Lx) p = [x1 - rc - s, y1];
    else if ((s -= Lx) < arc) p = polar([x0 + rc, y1 - rc], rc, 90 + s / rc / D2R);
    else if ((s -= arc) < Ly) p = [x0, y1 - rc - s];
    else { s -= Ly; p = polar([x0 + rc, y0 + rc], rc, 180 + s / rc / D2R); }
    pts.push(p);
  }
  var d = Math.min(52, step - 3);
  return { pts: pts, rt: d / 2, ix0: 94, ix1: bw - 94, oy: 94 + Math.max(0, (bh - 188 - 330) / 2), ih: 330 };
}
function drawRing(g, w) {
  var n, a = w.a, b = w.b, up = shownN(w), pos = w.walk ? walkPos(w) : 0, G = GEO, rt = G.rt;
  for (n = 1; n <= 60; n++) {
    var p = G.pts[n - 1], k = n <= up ? kindOf(n, a, b) : 0, c = COL[k];
    el("circle", { cx: p[0], cy: p[1], r: rt, fill: c.f, stroke: c.s, "stroke-width": c.sw }, g);
    txt(g, String(n), p[0], p[1] + T.micro * 0.35, { size: "micro", anchor: "middle", weight: k ? BOLD : REG, fill: k ? C.ink : C.inkSoft });
  }
  if (w.play) { var q = G.pts[up - 1]; el("circle", { cx: q[0], cy: q[1], r: rt + 7, fill: "none", stroke: C.purple, "stroke-width": 5 }, g); }
  if (w.walk && pos) {
    var m = G.pts[pos - 1]; el("circle", { cx: m[0], cy: m[1], r: rt + 7, fill: "none", stroke: C.purple, "stroke-width": 6 }, g);
    if (w.walk.mode !== "count" && pos >= w.walk.to) el("circle", { cx: m[0], cy: m[1], r: rt + 14, fill: "none", stroke: C.good, "stroke-width": 4, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, g);
  }
}
function tallyDraw(g, x, y, wd, w) {   /* four counts, each drawn from what has been called so far */
  var t = tallyOf(w.a, w.b, shownN(w)), names = ["tPlain", "tIdli", "tVada", "tBoth"], order = [1, 2, 3, 0], i;
  order.forEach(function (k, i) {
    var yy = y + i * 62 + 30, c = COL[k];
    el("circle", { cx: x + 22, cy: yy, r: 19, fill: c.f, stroke: c.s, "stroke-width": c.sw > 4 ? 5 : 3 }, g);
    txt(g, tr(names[k]), x + 56, yy + T.micro * 0.35, { size: "micro", weight: REG, fill: C.ink, maxw: wd - 56 - 62 });
    txt(g, String(t[k]), x + wd, yy + T.label * 0.35, { size: "label", anchor: "end", fill: C.ink });
  });
}
function infoBox(g, x, y, wd, h, which, num) {   /* "Idli 3" / "Vada 5" as a tinted box (display only) */
  var c = COL[which === "idli" ? 1 : 2];
  el("rect", { x: x, y: y, width: wd, height: h, rx: 26, fill: c.f, stroke: c.s, "stroke-width": 4 }, g);
  txt(g, tr(which === "idli" ? "idliW" : "vadaW") + "  " + num, x + wd / 2, y + h / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.ink, maxw: wd - 28, sizes: ["prompt", "label", "micro"] });
}
function keypadDraw(g, x, y, off) {   /* 1..9 0, delete, clear: 4 columns x 3 rows, every key 104 */
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back", "clr"];
  keys.forEach(function (key, q) {
    var kx = x + (q % 4) * 112, ky = y + Math.floor(q / 4) * 112;
    if (key === "back") mkIconBtn(g, "k:back", "delete", kx, ky, 104, 104, function (gg, cx, cy, col) { el("path", { d: "M" + (cx + 20) + " " + (cy - 14) + " h-26 l-16 14 l16 14 h26 z M" + (cx - 2) + " " + (cy - 7) + " l14 14 M" + (cx + 12) + " " + (cy - 7) + " l-14 14", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linejoin": "round", "stroke-linecap": "round" }, gg); }, null, backspace, { kind: "ghost", disabled: off });
    else if (key === "clr") mkIconBtn(g, "k:clr", "clear", kx, ky, 104, 104, function (gg, cx, cy, col) { el("path", { d: "M" + (cx - 14) + " " + (cy - 14) + " l28 28 M" + (cx + 14) + " " + (cy - 14) + " l-28 28", fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, gg); }, null, clearKp, { kind: "ghost", disabled: off });
    else bbtn(g, "k:" + key, key, kx, ky, 104, 104, key, function () { typeDigit(key); }, { kind: "ghost", size: "xl", disabled: off });
  });
}
function typedBox(g, x, y, label, v) {
  txt(g, tr(label), x, y + 30, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 330 });
  el("rect", { x: x, y: y + 44, width: 330, height: 104, rx: 26, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  txt(g, v || "?", x + 165, y + 44 + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: v ? C.ink : C.hair });
}
function listsCard(g, x, y, wd, h, w) {   /* the two skip-counting lists of one gold child, side by side with the child's number in both */
  var n = w.open, ar = x + wd - 28 - 250, i;
  el("rect", { x: x, y: y, width: wd, height: h, rx: 26, fill: "#fff", stroke: C.warm, "stroke-width": 4, filter: "url(#fCard)" }, g);
  txt(g, tr("listTitle", { n: n }), x + 28, y + 46, { size: "label", fill: C.brand, maxw: ar - x - 56 });
  [[1, w.a], [2, w.b]].forEach(function (pr, q) {
    var kind = pr[0], d = pr[1], arr = [], m, cy = y + 112 + q * 72, lab = tr(kind === 1 ? "idliW" : "vadaW") + " " + d, c = COL[kind];
    for (m = d; m <= n; m += d) arr.push(m);
    var head = arr.slice(0, -1); if (head.length > 4) head = head.slice(0, 3).concat(["…", head[head.length - 1]]);
    var lw = measure(lab, T.micro) + 34, nw = measure(String(n), T.micro) + 34, tx = x + 28 + lw + 14, s = head.length ? head.join(", ") + "," : "";
    el("rect", { x: x + 28, y: cy - 24, width: lw, height: 48, rx: 24, fill: c.f, stroke: c.s, "stroke-width": 3 }, g);
    txt(g, lab, x + 28 + lw / 2, cy + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.ink });
    var tw = Math.min(measure(s, T.micro, REG), ar - 14 - tx - nw - 14);
    if (s) txt(g, s, tx, cy + T.micro * 0.35, { size: "micro", weight: REG, fill: C.ink, maxw: ar - 14 - tx - nw - 14, sizes: ["micro"] });
    var gx = tx + (s ? tw + 12 : 0);
    el("rect", { x: gx, y: cy - 24, width: nw, height: 48, rx: 24, fill: COL[3].f, stroke: COL[3].s, "stroke-width": 4 }, g);
    txt(g, String(n), gx + nw / 2, cy + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.ink });
  });
  wrapTxt(g, tr("listRule"), x + 28, y + 262, ar - x - 40, { size: "micro", max: 2, lh: 38, fill: C.ink });
  bbtn(g, "gnext", "next gold", ar, y + 40, 250, 104, tr("nextGold"), nextGold, { kind: "ghost", size: "label" });
  bbtn(g, "gclose", "close", ar, y + 168, 250, 104, tr("closeW"), function () { S.w.open = 0; sfx.tick(); }, { kind: "primary", size: "prompt" });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { a: 2, b: 2, play: null, done: false, open: 0, kp: "", guess: "", saw: false, walk: null }; },
  onStep: function (r, id, w) { w.kp = ""; w.open = 0; },
  pts: function (id) { return id === "predict" ? [20, 10] : id === "play" ? [50, 25] : id === "answer" ? [70, 35] : null; },
  task: function (r, id) {
    var w = S.w;
    if (id === "predict") return tr(r.k === "count" ? "tPredC" : "tPredF", { a: r.a, b: r.b });
    if (id === "play") return r.k === "never" ? tr("tNever") : r.k === "late" ? tr("tLate") : tr("tPlay", { a: r.a, b: r.b });
    if (id === "answer") return tr(r.k === "count" ? "tAnsC" : "tAnsF");
    return r.k === "never" ? tr("pNever") : tr("pLate", { a: Math.min(w.a, w.b), b: Math.max(w.a, w.b) });
  },
  say: function (r, id) {
    if (id === "predict") return tr("sayPred");
    if (id === "play") return r.k === "never" ? tr("sayNever") : r.k === "late" ? tr("sayLate") : tr("sayPlay");
    if (id === "answer") return tr(r.k === "count" ? "sayAnsC" : "sayAnsF");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "predict" || id === "answer") return w.kp.length > 0;
    if (id === "play") return w.done && !w.play;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "predict") { w.guess = w.kp; return null; }
    if (id === "play") {
      if (r.k === "never") { if (w.b <= w.a) return { kind: "bigger" }; var jv = justVada(w.a, w.b); return jv ? { kind: "jv", n: jv } : null; }
      if (r.k === "late") { if (w.a >= 10 || w.b >= 10) return { kind: "below" }; var L = lcm(w.a, w.b); return L > 50 ? null : { kind: "early", n: L }; }
      if (w.a !== r.a || w.b !== r.b) return { kind: "set" };
      return r.lists && !w.saw ? { kind: "lists" } : null;
    }
    if (id === "answer") {
      var t = Number(w.kp), tr_ = truthOf(r);
      if (t === tr_) return null;
      startWalk(w, r);
      if (r.k === "count") return { kind: t > tr_ ? "many" : "few", n: t };
      return t > 60 ? { kind: "big", n: t } : kindOf(t, r.a, r.b) === 3 ? { kind: "later", n: t } : { kind: "notgold", n: t };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "play") { var ab = r.k === "never" ? [4, 8] : r.k === "late" ? [7, 8] : [r.a, r.b]; w.a = ab[0]; w.b = ab[1]; w.play = null; w.done = true; w.saw = true; w.open = 0; }
    if (id === "answer") { w.kp = String(truthOf(r)); startWalk(w, r); }
  },
  pick: function (r) {
    var w = S.w;
    if (r.k === "never") return { opts: [tr("oAlways"), tr("oNever"), tr("oSome")], ans: tr("oAlways") };
    var a = Math.min(w.a, w.b), b = Math.max(w.a, w.b);
    return { opts: [a + " + " + b, a + " × " + b, b + " − " + a], ans: a + " × " + b };
  },
  truth: function (r) {
    var w = S.w;
    if (r.k === "never") return tr("oAlways"); if (r.k === "late") return String(w.a * w.b);
    return String(truthOf(r));
  },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (id === "predict") return kind === "right" ? tr("rPred", { g: w.guess }) : tr("ansPred");
    if (id === "play") {
      if (kind === "right") return r.k === "never" ? tr("rNever") : r.k === "late" ? tr("rLate", { n: lcm(w.a, w.b) }) : tr("rPlay");
      if (kind === "ans") return tr("ansPlay");
      if (!j) return tr("ansPlay");
      return j.kind === "bigger" ? tr("missBigger") : j.kind === "jv" ? tr("missJV", { n: j.n }) : j.kind === "below" ? tr("missBelow") : j.kind === "early" ? tr("missEarly", { n: j.n }) : j.kind === "lists" ? tr("missLists") : tr("missSet", { a: r.a, b: r.b });
    }
    if (id === "answer") {
      var f = truthOf(r);
      if (kind === "right") return String(w.guess) === String(f) ? tr("rAnsHit", { n: f }) : tr("rAnsOk", { n: f, g: w.guess });
      if (kind === "ans") return tr(r.k === "count" ? "ansCount" : "ansFirst", { n: f });
      return j.kind === "many" ? tr("missMany") : j.kind === "few" ? tr("missFew") : j.kind === "big" ? tr("missBig") : j.kind === "later" ? tr("missLater", { n: j.n }) : tr("missNotGold", { n: j.n });
    }
    if (kind === "right") return r.k === "never" ? tr("rPickN") : tr("rPickL", { a: w.a, b: w.b, p: w.a * w.b });
    return kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id, w) {
    if (id === "predict") return [tr("hPr1"), tr("hPr2"), tr(r.k === "count" ? "hPr3c" : "hPr3")];
    if (id === "play") return r.k === "never" ? [tr("hNv1"), tr("hNv2"), tr("hNv3")] : r.k === "late" ? [tr("hLt1"), tr("hLt2"), tr("hLt3")] : [tr("hPl1"), tr("hPr2"), tr("hPl3")];
    if (id === "answer") return [tr("hAn1"), tr("hAn2"), tr(r.k === "count" ? "hAn3C" : "hAn3F")];
    return r.k === "never" ? [tr("hPkN1"), tr("hPkN2"), tr("hPkN3")] : [tr("hPkL1"), tr("hPkL2", { a: w.a, b: w.b }), tr("hPkL3", { a: w.a, b: w.b })];
  },
  working: function (r) {
    var w = S.w, a = cardA(r), b = cardB(r), g = goldList(a, b), f = lcm(a, b), out = [tr("wk1", { a: a, b: b })];
    if (r.k === "never") return out.concat([tr("wk4", { a: Math.min(a, b), b: Math.max(a, b) })]);
    if (r.k === "late") return out.concat([tr("wk5", { a: Math.min(a, b), b: Math.max(a, b), f: f })]);
    return out.concat([tr("wk2", { l: listShort(g) }), tr("wk3", { f: f })]);
  },
  snap: function (r, w, id) {
    return { idliNumber: w.a, vadaNumber: w.b, goldNumbers: w.done ? goldList(w.a, w.b) : [], played: !!w.done, typed: w.kp, cardIndex: S.i, cardKind: r.k };
  },
  solve: function (r, id, w) {
    if (id === "predict") w.kp = String(truthOf(r));
    if (id === "play") this.reveal(r, id, w);
    if (id === "answer") w.kp = String(truthOf(r));
  },
  wrong: function (r, id, w) {
    if (id === "play") { var ab = r.k === "never" ? [6, 4] : r.k === "late" ? [2, 3] : [r.a === 3 ? 4 : 3, 5]; w.a = ab[0]; w.b = ab[1]; w.play = null; w.done = true; w.open = 0; }
    if (id === "answer") w.kp = String(r.k === "count" ? truthOf(r) + 1 : Math.min(60, truthOf(r) * 2));
  },
  introArt: function (g, x, y, w, h) {
    var i; for (i = 0; i < 8; i++) { var p = polar([x + w / 2, y + h / 2], 110, i * 45), k = i % 4 === 0 ? 3 : i % 2 ? 1 : 2; el("circle", { cx: p[0], cy: p[1], r: 30, fill: COL[k].f, stroke: COL[k].s, "stroke-width": 5 }, g); }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (kind !== "up" || moved || name !== "" || id !== "play" || !w.done || w.play) return;
    var best = 0, bd = 1e9, n, d;
    for (n = 1; n <= 60; n++) { d = dist([x, y], GEO.pts[n - 1]); if (d < bd) { bd = d; best = n; } }
    if (bd > GEO.rt + 14) return;
    if (kindOf(best, w.a, w.b) === 3) openList(best); else { sfx.tick(); say(tr("mNotGold"), "info"); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), G, M, Rr, L;
    G = GEO = ringGeom(bw, bh);
    tickPlay(w);
    drawRing(g, w);
    L = G.ix0; M = L + 370; Rr = L + 740;
    var oy = G.oy, off = S.closed || !!w.play;
    if (id === "predict") {
      infoBox(g, L, oy + 52, 330, 104, "idli", r.a); infoBox(g, L, oy + 170, 330, 104, "vada", r.b);
      typedBox(g, M, oy + 90, "yourGuess", w.kp);
      keypadDraw(g, G.ix1 - 440, oy + 1, off);
      return;
    }
    if (id === "answer") {
      tallyDraw(g, L, oy + 40, 330, w);
      typedBox(g, M, oy + 2, "yourAns", w.kp);
      if (w.guess) chip(g, M + 165, oy + 188, tr("guessIs", { g: w.guess }), { size: "micro", minw: 200 });
      if (w.walk) {
        var pos = walkPos(w), done = pos >= w.walk.to;
        var k, gc = 0; for (k = 1; k <= pos; k++) if (kindOf(k, w.a, w.b) === 3) gc++;
        var txtW = w.walk.mode === "count" ? tr("wCount", { n: gc }) : done ? tr("wFirst", { n: w.walk.to }) : tr("wNow", { n: pos });
        chip(g, M + 165, oy + 252, txtW, { size: "micro", minw: 240, fill: done ? COL[3].f : "#fff", stroke: done ? COL[3].s : C.hair });
      }
      keypadDraw(g, G.ix1 - 440, oy + 1, off);
      return;
    }
    if (pick) {
      tallyDraw(g, L, oy + 40, 330, w);
      infoBox(g, M, oy + 50, 330, 104, "idli", w.a); infoBox(g, M, oy + 168, 330, 104, "vada", w.b);
      var gl = goldList(w.a, w.b);
      if (!gl.length) chip(g, M + 165, oy + 306, tr("noGold", { n: lcm(w.a, w.b) }), { size: "micro", minw: 200 });
      return;
    }
    /* the play step */
    txt(g, tr("nIdli"), L, oy + 30, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 330 });
    stepper(g, "idli", L, oy + 42, 330, 104, String(w.a), function () { setNum("a", -1); }, function () { setNum("a", 1); }, { off: off, minusOff: w.a <= 2, plusOff: w.a >= 12 });
    txt(g, tr("nVada"), L, oy + 184, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 330 });
    stepper(g, "vada", L, oy + 196, 330, 104, String(w.b), function () { setNum("b", -1); }, function () { setNum("b", 1); }, { off: off, minusOff: w.b <= 2, plusOff: w.b >= 12 });
    if (w.open) { listsCard(g, M, oy, G.ix1 - M, 330, w); return; }
    var up = shownN(w), gold = goldList(w.a, w.b);
    if (up) txt(g, tr("called", { n: up }), M, oy + 30, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 330 });
    bbtn(g, "play", "play", M, oy + 42, 330, 104, tr("play"), doPlay, { kind: "primary", size: "prompt", disabled: off });
    bbtn(g, "lists", "both lists", M, oy + 196, 330, 104, tr("bothLists"), function () { var gg = goldList(S.w.a, S.w.b); if (gg.length) openList(gg[0]); }, { kind: "ghost", size: "prompt", disabled: off || !w.done || !gold.length });
    tallyDraw(g, Rr, oy + 20, G.ix1 - Rr, w);
    if (w.done && !gold.length) chip(g, Rr + (G.ix1 - Rr) / 2, oy + 296, tr("noGold", { n: lcm(w.a, w.b) }), { size: "micro", minw: 200 });
    else if (w.done) txt(g, tr("tapGold"), Rr + (G.ix1 - Rr) / 2, oy + 300, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: G.ix1 - Rr });
  },
  geo: function () { return { pts: GEO.pts, rt: GEO.rt, w: S.w, step: stepId() }; },
  pillKeys: {
    sayPred: 0, sayPlay: 0, sayAnsF: 0, sayAnsC: 0, sayNever: 0, sayLate: 0, sayPick: 0, mCall: 0, mPlayed: { g: 12 }, mIn: { n: 60 }, mNotGold: 0, mZero: 0, mFull: 0,
    rPred: { g: 60 }, rPlay: 0, rAnsHit: { n: 60 }, rAnsOk: { n: 60, g: 60 }, rNever: 0, rLate: { n: 72 }, rPickN: 0, rPickL: { a: 8, b: 9, p: 72 },
    missSet: { a: 12, b: 12 }, missLists: 0, missBigger: 0, missJV: { n: 12 }, missBelow: 0, missEarly: { n: 50 }, missNotGold: { n: 60 }, missLater: { n: 60 }, missBig: 0, missMany: 0, missFew: 0, missPick: 0,
    ansPlay: 0, ansFirst: { n: 60 }, ansCount: { n: 30 }, ansPick: 0, ansPred: 0,
    hPr1: 0, hPr2: 0, hPr3: 0, hPr3c: 0, hPl1: 0, hPl3: 0, hAn1: 0, hAn2: 0, hAn3F: 0, hAn3C: 0, hNv1: 0, hNv2: 0, hNv3: 0, hLt1: 0, hLt2: 0, hLt3: 0,
    hPkN1: 0, hPkN2: 0, hPkN3: 0, hPkL1: 0, hPkL2: { a: 12, b: 12 }, hPkL3: { a: 12, b: 12 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "idli_vada_caller" });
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
