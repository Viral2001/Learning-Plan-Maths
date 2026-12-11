// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch5_viral_newtools/class8_ch5_claim_tester.html ("Claim Tester: Always, Sometimes or Never", M1.S10.T10.C33.2D1; the HTML's own id was class8_ch5_claim_tester).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S10.T10.C33.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Claim Tester: Always, Sometimes or Never board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Claim Tester: Always, Sometimes or Never"></svg>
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
/* Claim Tester: Always, Sometimes or Never · M1.S10.T10.C33.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 5.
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
var TOOL_ID = "M1.S10.T10.C33.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Claim Tester: Always, Sometimes or Never
// KEY: claim_tester
// PICS: hero_claim

/* NCERT Ganita Prakash Grade 8 ch 5 "Number Play", "Always, Sometimes or Never" (slot M1.S10.T10.C33.2D1).
   Learning object: a CLAIM about multiples. The child picks numbers the claim talks about, each trial goes into a ledger as a FIT or a BREAK,
   then drags the claim into a verdict tray: Always / Sometimes / Never. One break ends "always"; many fits prove nothing; a reason with letters proves it. */
Object.assign(STR, {
  title: ["Claim Tester: Always, Sometimes or Never", "दावा परखें: हमेशा, कभी-कभी या कभी नहीं", "દાવો ચકાસો: હંમેશા, ક્યારેક, ક્યારેય નહીં"],
  blurb: ["Test a claim. Look for a number that breaks it.", "एक दावा परखो। उसे तोड़ने वाली संख्या ढूँढो।", "એક દાવો ચકાસો. તેને તોડતી સંખ્યા શોધો."],
  finishTitle: ["Six claims sorted with evidence", "छह दावे प्रमाण के साथ छाँटे", "છ દાવા પુરાવા સાથે ગોઠવ્યા"],
  /* the six claims (plan order) */
  c1: ["The sum of two even numbers is a multiple of 3.", "दो सम संख्याओं का योग 3 का गुणज होता है।", "બે બેકી સંખ્યાઓનો સરવાળો 3 નો ગુણક હોય છે."],
  c2: ["The sum of a multiple of 6 and a multiple of 9 is a multiple of 3.", "6 के एक गुणज और 9 के एक गुणज का योग 3 का गुणज होता है।", "6 ના એક ગુણક અને 9 ના એક ગુણકનો સરવાળો 3 નો ગુણક હોય છે."],
  c3: ["The sum of a multiple of 6 and a multiple of 3 is a multiple of 9.", "6 के एक गुणज और 3 के एक गुणज का योग 9 का गुणज होता है।", "6 ના એક ગુણક અને 3 ના એક ગુણકનો સરવાળો 9 નો ગુણક હોય છે."],
  c4: ["If two numbers are not divisible by 6, then their sum is not divisible by 6.", "यदि दो संख्याएँ 6 से विभाज्य नहीं हैं, तो उनका योग भी 6 से विभाज्य नहीं है।", "જો બે સંખ્યાઓ 6 વડે વિભાજ્ય ન હોય, તો તેમનો સરવાળો પણ 6 વડે વિભાજ્ય નથી."],
  c5: ["When you add an odd number to an even number you get a multiple of 6.", "विषम संख्या में सम संख्या जोड़ने पर 6 का गुणज मिलता है।", "એકી સંખ્યામાં બેકી સંખ્યા ઉમેરતાં 6 નો ગુણક મળે છે."],
  c6: ["A number divisible by both 6 and 4 is divisible by 24.", "6 और 4 दोनों से विभाज्य संख्या 24 से भी विभाज्य होती है।", "6 અને 4 બંને વડે વિભાજ્ય સંખ્યા 24 વડે પણ વિભાજ્ય હોય છે."],
  /* tasks */
  tTest: ["Test the claim. Then drop it in a slot.", "दावा परखो। फिर उसे एक खाने में रखो।", "દાવો ચકાસો. પછી તેને એક ખાનામાં મૂકો."],
  tPair: ["Which pair breaks the claim?", "कौन-सी जोड़ी दावे को तोड़ती है?", "કઈ જોડી દાવાને તોડે છે?"],
  tReason: ["Which reason covers every pair?", "कौन-सा कारण हर जोड़ी पर लागू होता है?", "કયું કારણ દરેક જોડી માટે સાચું છે?"],
  tFactor: ["6a + 3b = 3(2a + b). Always a multiple of?", "6a + 3b = 3(2a + b). हमेशा किसका गुणज?", "6a + 3b = 3(2a + b). હંમેશા કોનો ગુણક?"],
  tOdd: ["An odd number plus an even number is always…", "विषम संख्या + सम संख्या हमेशा होती है…", "એકી સંખ્યા + બેકી સંખ્યા હંમેશા હોય છે…"],
  tLcm: ["Smallest number divisible by both 6 and 4?", "6 और 4 दोनों से विभाज्य सबसे छोटी संख्या?", "6 અને 4 બંને વડે વિભાજ્ય સૌથી નાની સંખ્યા?"],
  /* words on the board */
  tryW: ["Try", "आज़माओ", "અજમાવો"], fitsW: ["Fits", "सही बैठते", "બંધબેસે"], breaksW: ["Breaks", "टूटते", "તૂટે"],
  vAlways: ["Always", "हमेशा", "હંમેશા"], vSome: ["Sometimes", "कभी-कभी", "ક્યારેક"], vNever: ["Never", "कभी नहीं", "ક્યારેય નહીં"],
  claimW: ["Claim", "दावा", "દાવો"], trialsW: ["Trials: {n}", "प्रयास: {n}", "પ્રયત્ન: {n}"],
  evBrk: ["Breaks it: {e}", "इसे तोड़ता है: {e}", "તેને તોડે છે: {e}"], evFit: ["Fits it: {e}", "इस पर सही: {e}", "તેમાં બંધબેસે: {e}"],
  verdictW: ["Verdict: {v}", "निर्णय: {v}", "નિર્ણય: {v}"], moreW: ["+{n} more", "+{n} और", "+{n} વધુ"],
  kEven: ["Even", "सम", "બેકી"], kOdd: ["Odd", "विषम", "એકી"], kM6: ["Multiple of 6", "6 का गुणज", "6 નો ગુણક"], kM9: ["Multiple of 9", "9 का गुणज", "9 નો ગુણક"],
  kM3: ["Multiple of 3", "3 का गुणज", "3 નો ગુણક"], kNot6: ["Not multiple of 6", "6 का गुणज नहीं", "6 નો ગુણક નહીં"], kBoth: ["Divisible by 6 and 4", "6 और 4 से विभाज्य", "6 અને 4 વડે વિભાજ્ય"],
  oOdd: ["Odd", "विषम", "એકી"], oEven: ["Even", "सम", "બેકી"], oM6: ["A multiple of 6", "6 का गुणज", "6 નો ગુણક"], oFits5: ["5 pairs all fit", "5 जोड़ियाँ सब सही", "5 જોડી બધી બંધબેસે"],
  /* the message pill (44 characters or fewer in every language) */
  sayTest: ["Pick numbers, press Try, then a slot.", "संख्याएँ चुनो, आज़माओ, फिर खाना चुनो।", "સંખ્યા પસંદ કરો, અજમાવો, પછી ખાનું."],
  sayPick: ["Look at the ledger. Pick an answer.", "बही देखो। उत्तर चुनो।", "ખાતાવહી જુઓ. જવાબ પસંદ કરો."],
  mFit: ["{e} fits the claim.", "{e} दावे पर सही बैठता है।", "{e} દાવામાં બંધબેસે છે."],
  mBrk: ["{e} breaks the claim!", "{e} दावे को तोड़ता है!", "{e} દાવાને તોડે છે!"],
  mDup: ["Already in the ledger. Try another.", "यह बही में है। दूसरा आज़माओ।", "આ ખાતાવહીમાં છે. બીજું અજમાવો."],
  mFull: ["The ledger is full. Choose a slot.", "बही भर गई। एक खाना चुनो।", "ખાતાવહી ભરાઈ. ખાનું પસંદ કરો."],
  mNeedFit: ["Sometimes needs a number that fits.", "'कभी-कभी' को सही संख्या चाहिए।", "'ક્યારેક' માટે બંધબેસતી સંખ્યા જોઈએ."],
  mNeedBrk: ["Sometimes needs a number that breaks.", "'कभी-कभी' को तोड़ने वाली संख्या चाहिए।", "'ક્યારેક' માટે તોડતી સંખ્યા જોઈએ."],
  mNeed2: ["Try at least 2 numbers first.", "पहले कम से कम 2 संख्याएँ आज़माओ।", "પહેલાં ઓછામાં ઓછી 2 સંખ્યા અજમાવો."],
  mPlaced: ["Claim is in {v}. Press Check.", "दावा '{v}' में है। जाँचें दबाओ।", "દાવો '{v}' માં છે. તપાસો દબાવો."],
  rTestAlways: ["Always! Now find the reason.", "हमेशा! अब कारण ढूँढो।", "હંમેશા! હવે કારણ શોધો."],
  rTestSome: ["Sometimes: one fits, one breaks!", "कभी-कभी: एक सही, एक टूटा!", "ક્યારેક: એક બંધબેસે, એક તૂટે!"],
  rTestNever: ["Never! Now find the reason.", "कभी नहीं! अब कारण ढूँढो।", "ક્યારેય નહીં! હવે કારણ શોધો."],
  missBrk: ["{e} breaks it. Not always!", "{e} इसे तोड़ता है। हमेशा नहीं!", "{e} તેને તોડે છે. હંમેશા નહીં!"],
  missFit: ["{e} fits. So not never!", "{e} सही है। इसलिए 'कभी नहीं' गलत!", "{e} બંધબેસે. 'ક્યારેય નહીં' ખોટું!"],
  missNoBrk: ["Many fits prove nothing. Try to break it.", "कई उदाहरण प्रमाण नहीं। तोड़कर देखो।", "ઘણાં ઉદાહરણ પુરાવો નથી. તોડી જુઓ."],
  missNoFit: ["Find a number that fits first.", "पहले एक सही बैठने वाली संख्या ढूँढो।", "પહેલાં બંધબેસતી સંખ્યા શોધો."],
  ansTest: ["The ledger now shows the evidence.", "बही में अब प्रमाण दिख रहा है।", "ખાતાવહીમાં હવે પુરાવો દેખાય છે."],
  rPick: ["Right! That settles it.", "सही! इससे बात पक्की हुई।", "સાચું! આનાથી વાત પાક્કી થઈ."],
  missPick: ["Look at the ledger again.", "बही को फिर देखो।", "ખાતાવહી ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: rung 1 orienting, rung 2 strategic, rung 3 specific (adapted to each claim) */
  hT1: ["Which numbers does the claim talk about?", "दावा किन संख्याओं की बात करता है?", "દાવો કઈ સંખ્યાઓની વાત કરે છે?"],
  hT2: ["Try small numbers. Hunt for a break.", "छोटी संख्याएँ आज़माओ। तोड़ने वाली ढूँढो।", "નાની સંખ્યાઓ અજમાવો. તોડતી શોધો."],
  hT3c1: ["2a + 2b = 2(a + b). Is 3 a factor?", "2a + 2b = 2(a + b). क्या 3 गुणनखंड है?", "2a + 2b = 2(a + b). શું 3 અવયવ છે?"],
  hT3c2: ["Write 6a + 9b. Look for a common factor.", "6a + 9b लिखो। उभयनिष्ठ गुणनखंड खोजो।", "6a + 9b લખો. સામાન્ય અવયવ શોધો."],
  hT3c3: ["Write 6a + 3b. Look for a common factor.", "6a + 3b लिखो। उभयनिष्ठ गुणनखंड खोजो।", "6a + 3b લખો. સામાન્ય અવયવ શોધો."],
  hT3c4: ["Remainders after ÷6 can add up to 6.", "6 से भाग के शेषफल जुड़कर 6 बन सकते हैं।", "6 વડે ભાગતાં શેષનો સરવાળો 6 થઈ શકે."],
  hT3c5: ["Odd + even: is the sum odd or even?", "विषम + सम: योग विषम है या सम?", "એકી + બેકી: સરવાળો એકી કે બેકી?"],
  hT3c6: ["List numbers divisible by both 6 and 4.", "6 और 4 दोनों से विभाज्य संख्याएँ लिखो।", "6 અને 4 બંને વડે વિભાજ્ય સંખ્યાઓ લખો."],
  hPa1: ["Work out each sum.", "हर योग निकालो।", "દરેક સરવાળો કાઢો."],
  hPa2c1: ["Which sum is not a multiple of 3?", "कौन-सा योग 3 का गुणज नहीं है?", "કયો સરવાળો 3 નો ગુણક નથી?"],
  hPa2c4: ["Which sum is a multiple of 6?", "कौन-सा योग 6 का गुणज है?", "કયો સરવાળો 6 નો ગુણક છે?"],
  hRe1: ["Many fits do not prove 'always'.", "कई उदाहरण 'हमेशा' सिद्ध नहीं करते।", "ઘણાં ઉદાહરણ 'હંમેશા' સાબિત કરતાં નથી."],
  hRe2: ["Look for a factor shared by 6a and 9b.", "6a और 9b का उभयनिष्ठ गुणनखंड देखो।", "6a અને 9b નો સામાન્ય અવયવ જુઓ."],
  hFa1: ["Take out the biggest common factor.", "सबसे बड़ा उभयनिष्ठ गुणनखंड निकालो।", "સૌથી મોટો સામાન્ય અવયવ કાઢો."],
  hFa2: ["6 = 3 × 2 and 3 = 3 × 1.", "6 = 3 × 2 और 3 = 3 × 1।", "6 = 3 × 2 અને 3 = 3 × 1."],
  hOd1: ["Odd + even leaves a leftover of 1.", "विषम + सम में 1 बचता है।", "એકી + બેકીમાં 1 વધે છે."],
  hOd2: ["Can a multiple of 6 be odd?", "क्या 6 का गुणज विषम हो सकता है?", "શું 6 નો ગુણક એકી હોઈ શકે?"],
  hLc1: ["List multiples of 6 and of 4.", "6 और 4 के गुणज लिखो।", "6 અને 4 ના ગુણકો લખો."],
  hLc2: ["Find the first number in both lists.", "दोनों सूचियों की पहली साझी संख्या ढूँढो।", "બંને યાદીમાં પહેલી સામાન્ય સંખ્યા શોધો."],
  /* the working (bottom-out rung) */
  wS: ["So the claim is only sometimes true.", "इसलिए दावा कभी-कभी ही सही है।", "એટલે દાવો ક્યારેક જ સાચો છે."],
  wA1: ["Many fits are not a proof.", "कई उदाहरण प्रमाण नहीं होते।", "ઘણાં ઉદાહરણ પુરાવો નથી."],
  wA2: ["A reason with letters covers every number:", "अक्षरों वाला कारण हर संख्या पर लागू होता है:", "અક્ષરવાળું કારણ દરેક સંખ્યાને લાગુ પડે છે:"],
  wAend: ["So the claim is always true.", "इसलिए दावा हमेशा सही है।", "એટલે દાવો હંમેશા સાચો છે."],
  wN1: ["Odd + even is always odd.", "विषम + सम हमेशा विषम होता है।", "એકી + બેકી હંમેશા એકી હોય છે."],
  wN2: ["Every multiple of 6 is even.", "6 का हर गुणज सम होता है।", "6 નો દરેક ગુણક બેકી હોય છે."],
  wNend: ["So the claim is never true.", "इसलिए दावा कभी सही नहीं होता।", "એટલે દાવો ક્યારેય સાચો નથી."],
  wC3: ["6a + 3b = 3(2a + b): only a multiple of 3 is sure.", "6a + 3b = 3(2a + b): केवल 3 का गुणज पक्का है।", "6a + 3b = 3(2a + b): ફક્ત 3 નો ગુણક પાક્કો છે."],
  wC6: ["Divisible by 6 and 4 means divisible by 12 (the LCM), not by 24.", "6 और 4 दोनों से विभाज्य का अर्थ 12 (ल.स.) से विभाज्य, 24 से नहीं।", "6 અને 4 બંને વડે વિભાજ્ય એટલે 12 (લ.સા.અ.) વડે વિભાજ્ય, 24 વડે નહીં."]
});

/* ---- the claims. A, B = the numbers the picker offers (B = null: one number); ok(a,b) = does the trial FIT the claim; t = the true verdict ---- */
function ctSeq(a, b, s) { var o = [], i; for (i = a; i <= b; i += s) o.push(i); return o; }
var CTC = {
  c1: { t: "sometimes", A: ctSeq(2, 30, 2), B: ctSeq(2, 30, 2), kA: "kEven", kB: "kEven", ok: function (a, b) { return (a + b) % 3 === 0; } },
  c2: { t: "always", A: ctSeq(6, 54, 6), B: ctSeq(9, 81, 9), kA: "kM6", kB: "kM9", ok: function (a, b) { return (a + b) % 3 === 0; } },
  c3: { t: "sometimes", A: ctSeq(6, 54, 6), B: ctSeq(3, 45, 3), kA: "kM6", kB: "kM3", ok: function (a, b) { return (a + b) % 9 === 0; } },
  c4: { t: "sometimes", A: ctSeq(1, 31, 1).filter(function (n) { return n % 6; }), B: ctSeq(1, 31, 1).filter(function (n) { return n % 6; }), kA: "kNot6", kB: "kNot6", ok: function (a, b) { return (a + b) % 6 !== 0; } },
  c5: { t: "never", A: ctSeq(1, 29, 2), B: ctSeq(2, 30, 2), kA: "kOdd", kB: "kEven", ok: function (a, b) { return (a + b) % 6 === 0; } },
  c6: { t: "sometimes", A: ctSeq(12, 96, 12), B: null, kA: "kBoth", ok: function (a) { return a % 24 === 0; } }
};
(function () {   /* the stated truth must match what the picker can really produce, or the tool would grade a wrong answer */
  Object.keys(CTC).forEach(function (k) {
    var c = CTC[k], f = 0, b = 0, i, j;
    for (i = 0; i < c.A.length; i++) for (j = 0; j < (c.B ? c.B.length : 1); j++) { if (c.ok(c.A[i], c.B ? c.B[j] : null)) f++; else b++; }
    var want = c.t === "sometimes" ? f > 0 && b > 0 : c.t === "always" ? b === 0 && f > 0 : f === 0 && b > 0;
    if (!want) console.error("claim " + k + " verdict " + c.t + " disagrees with its picker range (fits " + f + ", breaks " + b + ")");
  });
})();
var CT_V = ["always", "sometimes", "never"], CT_VK = { always: "vAlways", sometimes: "vSome", never: "vNever" }, CT_RK = { always: "rTestAlways", sometimes: "rTestSome", never: "rTestNever" };
var CT = { slots: [], tok: [0, 0], home: [0, 0], tryB: null };

/* ---- the six rounds: each = test the claim (numbers -> ledger -> verdict), then one question about it ---- */
function ctFormula() { var g = gcd(6, 9); return "6a + 9b = " + g + "(" + (6 / g) + "a + " + (9 / g) + "b)"; }
var RR = [
  { c: "c1", steps: ["test", "pickR"], pk: { task: "tPair", kind: "pair", pairs: [[4, 8], [6, 10], [10, 8]], h2: "hPa2c1" } },
  { c: "c2", steps: ["test", "pickR"], pk: { task: "tReason", kind: "list", o: [{ s: ctFormula() }, { k: "oFits5" }, { s: "6a + 9b = 15ab" }], ans: 0, h: ["hRe1", "hRe2"] } },
  { c: "c3", steps: ["test", "pickR"], pk: { task: "tFactor", kind: "list", o: [{ s: "6" }, { s: String(gcd(6, 3)) }, { s: "9" }], ans: 1, h: ["hFa1", "hFa2"] } },
  { c: "c4", steps: ["test", "pickR"], pk: { task: "tPair", kind: "pair", pairs: [[1, 4], [7, 9], [4, 8]], h2: "hPa2c4" } },
  { c: "c5", steps: ["test", "pickR"], pk: { task: "tOdd", kind: "list", o: [{ k: "oEven" }, { k: "oM6" }, { k: "oOdd" }], ans: 2, h: ["hOd1", "hOd2"] } },
  { c: "c6", steps: ["test", "pickR"], pk: { task: "tLcm", kind: "list", o: [{ s: "24" }, { s: String(lcm(6, 4)) }, { s: "10" }], ans: 1, h: ["hLc1", "hLc2"] } }
];
function ctC(r) { return CTC[r.c]; }
function ctOpts(r) {   /* [{text, ok}] for the question after the test */
  var p = r.pk, c = ctC(r);
  if (p.kind === "pair") return p.pairs.map(function (q) { return { text: q[0] + " + " + q[1] + " = " + (q[0] + q[1]), ok: !c.ok(q[0], q[1]) }; });
  return p.o.map(function (o, i) { return { text: o.k ? tr(o.k) : o.s, ok: i === p.ans }; });
}
function ctExp(c, t) {
  if (t.b == null) return t.f ? t.a + " ÷ 24 = " + (t.a / 24) : t.a + " ÷ 24: r " + (t.a % 24);
  return t.a + " + " + t.b + " = " + (t.a + t.b);
}
function ctSum(w) { var f = -1, b = -1, i; for (i = 0; i < w.trials.length; i++) { if (w.trials[i].f && f < 0) f = i; if (!w.trials[i].f && b < 0) b = i; } return { f: f, b: b }; }
function ctSeed(c, w) {   /* put the right evidence in the ledger: used by solve, wrong and the reveal */
  var fit = [], brk = [], i, j;
  for (i = 0; i < c.A.length; i++) for (j = 0; j < (c.B ? c.B.length : 1); j++) {
    var a = c.A[i], b = c.B ? c.B[j] : null, f = c.ok(a, b); (f ? fit : brk).push({ a: a, b: b, f: f, t: 0 });
  }
  w.trials = c.t === "sometimes" ? [fit[0], brk[0]] : c.t === "always" ? [fit[0], fit[Math.floor(fit.length / 2)]] : [brk[0], brk[Math.floor(brk.length / 2)]];
  w.ev = null;
}
function ctTry() {
  var w = S.w, c = ctC(roundOf()), a = c.A[w.ia], b = c.B ? c.B[w.ib] : null;
  if (w.trials.length >= 12) { ctNote(tr("mFull")); return; }
  if (w.trials.some(function (t) { return t.a === a && t.b === b; })) { ctNote(tr("mDup")); return; }
  var t = { a: a, b: b, f: c.ok(a, b), t: now() }; w.trials.push(t); w.ev = null; sfx.pop();
  say(tr(t.f ? "mFit" : "mBrk", { e: ctExp(c, t) }), t.f ? "info" : "good");
}
function ctNote(text) { sfx.tick(); say(text, "info"); }   /* a refused move that is not a mistake: no try used, no first-time star lost */
function ctStep(which, d) {
  var w = S.w, c = ctC(roundOf()), L = which === "ia" ? c.A : c.B; w[which] = clampN(w[which] + d, 0, L.length - 1); sfx.tick();
}
function ctDrop(key) {
  var w = S.w;
  if (w.trials.length < 2) { ctNote(tr("mNeed2")); return; }
  if (key === "sometimes") { var s = ctSum(w); if (s.f < 0) { ctNote(tr("mNeedFit")); return; } if (s.b < 0) { ctNote(tr("mNeedBrk")); return; } }
  w.verdict = key; w.ev = null; sfx.tick(); say(tr("mPlaced", { v: tr(CT_VK[key]) }), "info");
}
function ctSlotAt(x, y) { var i, s; for (i = 0; i < CT.slots.length; i++) { s = CT.slots[i]; if (x >= s.x - 20 && x <= s.x + s.w + 20 && y >= s.y - 40 && y <= s.y + s.h + 40) return CT_V[i]; } return null; }

/* ---- drawing parts ---- */
function ctClaimCard(g, x, y, wd, text, extra, o) {   /* the claim card: the claim in words + one status line; returns its height */
  var lay = layoutData(text, wd - 52, ["label", "micro"]), lh = 38, n = lay.lines.length + 1, h = 32 + n * lh, i;
  card(g, x, y, wd, h, { r: 22 });
  el("rect", { x: x + 14, y: y + 18, width: 8, height: h - 36, rx: 4, fill: C.accent }, g);
  lay.lines.forEach(function (ln, k) { txt(g, ln, x + 40, y + 16 + 27 + k * lh, { size: lay.size, fill: C.ink }); });
  if (extra) txt(g, extra.text, x + 40, y + 16 + 27 + lay.lines.length * lh, { size: "micro", fill: extra.fill, weight: extra.weight || BOLD, maxw: wd - 70, sizes: ["micro"] });
  return h;
}
function ctChip(g, x, y, wd, h, text, f, hot, t0) {
  var st = f ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : { fill: "#FCE6E1", stroke: C.coral, ink: C.coralDark };
  var an = t0 ? anim(t0, 350) : null, cg = grp(g, an ? { class: "np-lay", style: an } : {});
  el("rect", { x: x, y: y, width: wd, height: h, rx: h / 2, fill: st.fill, stroke: st.stroke, "stroke-width": hot ? 6 : 3 }, cg);
  txt(cg, text, x + wd / 2, y + h / 2 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: st.ink, maxw: wd - 16, sizes: ["micro"] });
}
function ctLedger(g, x, y, wd, h, w, c) {   /* the ledger: two columns, Fits and Breaks */
  card(g, x, y, wd, h, { r: 22 });
  var cw = (wd - 42) / 2, rows = Math.max(1, Math.floor((h - 12 - 48 - 14) / 56)), cols = [{ f: true }, { f: false }];
  cols.forEach(function (col, ci) {
    var cx = x + 14 + ci * (cw + 14), list = [], i;
    w.trials.forEach(function (t, k) { if (t.f === col.f) list.push(k); });
    var hd = col.f ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : { fill: "#FCE6E1", stroke: C.coral, ink: C.coralDark };
    el("rect", { x: cx, y: y + 12, width: cw, height: 48, rx: 16, fill: hd.fill, stroke: hd.stroke, "stroke-width": 3 }, g);
    if (col.f) tickMark(g, cx + 30, y + 37, 18, hd.ink);
    else el("path", { d: "M" + (cx + 21) + " " + (y + 28) + " l18 18 M" + (cx + 39) + " " + (y + 28) + " l-18 18", stroke: hd.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
    txt(g, tr(col.f ? "fitsW" : "breaksW") + " (" + list.length + ")", cx + 56, y + 12 + 34, { size: "micro", fill: hd.ink, maxw: cw - 70, sizes: ["micro"] });
    var show = list, ry = y + 12 + 48 + 8;
    if (list.length > rows) { show = list.slice(list.length - (rows - 1)); txt(g, tr("moreW", { n: list.length - show.length }), cx + cw / 2, ry + 36, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft }); ry += 56; }
    if (!list.length) el("rect", { x: cx, y: ry, width: cw, height: 48, rx: 24, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, g);
    show.forEach(function (k, i2) { var t = w.trials[k]; ctChip(g, cx, ry + i2 * 56, cw, 48, ctExp(c, t), t.f, w.ev === k, t.t); });
  });
}
function ctLock(g, cx, cy, col) {
  el("path", { d: "M" + (cx - 9) + " " + (cy - 2) + " v-9 a9 9 0 0 1 18 0 v9", fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
  el("rect", { x: cx - 15, y: cy - 4, width: 30, height: 24, rx: 6, fill: col }, g);
}
function ctToken(g, cx, cy, up) {   /* the claim, as a little card you can pick up */
  var s = up ? 1.12 : 1;
  if (up) el("ellipse", { cx: cx + 4, cy: cy + 44, rx: 40, ry: 8, fill: "#1D2330", "fill-opacity": 0.14 }, g);
  el("rect", { x: cx - 40 * s, y: cy - 34 * s, width: 80 * s, height: 68 * s, rx: 12, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  gline(g, [cx - 24 * s, cy - 14 * s], [cx + 24 * s, cy - 14 * s], C.accent, 5);
  gline(g, [cx - 24 * s, cy + 2 * s], [cx + 24 * s, cy + 2 * s], C.accent, 5);
  gline(g, [cx - 24 * s, cy + 18 * s], [cx + 6 * s, cy + 18 * s], C.accent, 5);
}
function ctTray(g, x, y, wd, h, w) {   /* the verdict tray: three slots; the claim card is dragged (or a slot tapped) */
  var homeW = 224, gap = 14, sw = (wd - homeW - 3 * gap) / 3, s = ctSum(w), i;
  el("rect", { x: x, y: y, width: homeW, height: h, rx: 26, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "3 11", "stroke-linecap": "round" }, g);
  CT.home = [x + 62, y + h / 2]; CT.slots = [];
  txt(g, tr("claimW"), x + 112, y + h / 2 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: homeW - 122, sizes: ["micro"] });
  CT_V.forEach(function (key, k) {
    var sx = x + homeW + gap + k * (sw + gap), locked = key === "sometimes" && (s.f < 0 || s.b < 0), sel = w.verdict === key, rect = { x: sx, y: y, w: sw, h: h };
    CT.slots.push(rect);
    var b = bbtn(g, "slot:" + key, tr(CT_VK[key]), sx, y, sw, h, null, function () { ctDrop(key); }, { kind: "ghost", selected: sel, r: 26, dim: false });
    txt(b, tr(CT_VK[key]), sx + 26, y + h / 2 + T.prompt * 0.35, { size: "prompt", fill: locked ? C.inkSoft : sel ? C.accentDark : C.ink, maxw: sw - 52 - 100, sizes: ["prompt", "label", "micro"] });
    if (locked) ctLock(b, sx + sw - 50, y + h / 2 - 8, C.inkSoft);
  });
}
function ctTokenHandle(g, w) {   /* drawn LAST so nothing sits on top of the grab target */
  var drag = !!w.drag, at;
  if (drag) at = [w.drag.x, w.drag.y];
  else if (w.verdict) { var i = CT_V.indexOf(w.verdict), sl = CT.slots[i]; at = [sl.x + sl.w - 62, sl.y + sl.h / 2]; }
  else at = CT.home;
  var h = grp(g, { "data-drag": "token" });
  el("rect", { x: at[0] - 64, y: at[1] - 52, width: 128, height: 104, rx: 20, fill: "transparent" }, h);
  ctToken(h, at[0], at[1], drag);
  CT.tok = at;
}

/* ---- the tool ---- */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { ia: 0, ib: 0, trials: [], verdict: null, ev: null, drag: null }; },
  task: function (r, id) { return id === "test" ? tr("tTest") : tr(r.pk.task); },
  say: function (r, id) { return id === "test" ? tr("sayTest") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "test" ? !!w.verdict && w.trials.length >= 2 : true; },
  judge: function (r, id, w) {
    if (id !== "test") return null;
    var c = ctC(r), v = w.verdict, s = ctSum(w);
    if (v === c.t) return null;
    w.verdict = null;   /* a wrong drop goes back to the child's hand */
    if (v === "never" && s.f >= 0) { w.ev = s.f; return { k: "fit", e: ctExp(c, w.trials[s.f]) }; }
    if (v === "never") return { k: "nofit" };
    if (s.b >= 0) { w.ev = s.b; return { k: "brk", e: ctExp(c, w.trials[s.b]) }; }
    return { k: "nobrk" };
  },
  reveal: function (r, id, w) { if (id === "test") { ctSeed(ctC(r), w); w.verdict = ctC(r).t; w.drag = null; } },
  pick: function (r) { var o = ctOpts(r); return { opts: o.map(function (x) { return x.text; }), ans: o.filter(function (x) { return x.ok; })[0].text }; },
  truth: function (r) { return tr(CT_VK[ctC(r).t]) + ": " + ENG.pick(r).ans; },
  msg: function (r, id, kind, j) {
    if (id === "test") {
      if (kind === "right") return tr(CT_RK[ctC(r).t]);
      if (kind === "ans") return tr("ansTest");
      return j.k === "brk" ? tr("missBrk", { e: j.e }) : j.k === "fit" ? tr("missFit", { e: j.e }) : j.k === "nofit" ? tr("missNoFit") : tr("missNoBrk");
    }
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "test") return [tr("hT1"), tr("hT2"), tr("hT3" + r.c)];
    var p = r.pk;
    return p.kind === "pair" ? [tr("hPa1"), tr(p.h2)] : [tr(p.h[0]), tr(p.h[1])];
  },
  working: function (r) {
    var c = ctC(r), w = { trials: [] }, ls = [], f, b;
    ctSeed(c, w); f = w.trials[0]; b = w.trials[1];
    if (c.t === "sometimes") { ls.push(tr("mFit", { e: ctExp(c, f) })); ls.push(tr("mBrk", { e: ctExp(c, b) })); if (r.c === "c3") ls.push(tr("wC3")); if (r.c === "c6") ls.push(tr("wC6")); ls.push(tr("wS")); }
    else if (c.t === "always") { ls.push(tr("mFit", { e: ctExp(c, f) })); ls.push(tr("wA1")); ls.push(tr("wA2")); ls.push(ctFormula()); ls.push(tr("wAend")); }
    else { ls.push(tr("wN1")); ls.push(tr("wN2")); ls.push(tr("wNend")); }
    return ls;
  },
  snap: function (r, w, id) {
    var s = { claim: tr(r.c), cardIndex: S.i, trials: w.trials.map(function (t) { return { a: t.a, b: t.b, fits: t.f }; }),
      ledger: { fits: w.trials.filter(function (t) { return t.f; }).length, breaks: w.trials.filter(function (t) { return !t.f; }).length }, verdict: w.verdict };
    return s;
  },
  solve: function (r, id, w) { if (id === "test") { ctSeed(ctC(r), w); w.verdict = ctC(r).t; w.drag = null; } },
  wrong: function (r, id, w) { if (id === "test") { var c = ctC(r); ctSeed(c, w); w.verdict = c.t === "always" ? "never" : "always"; w.drag = null; } },
  introArt: function (g, x, y, wd, h) { ctToken(g, x + wd / 2, y + h / 2, true); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w;
    if (stepId() !== "test") return;
    if (kind === "down" && name === "token") w.drag = { x: x, y: y };
    else if (kind === "move" && w.drag) w.drag = { x: x, y: y };
    else if ((kind === "up" || kind === "cancel") && w.drag) {
      var at = kind === "up" ? ctSlotAt(x, y) : null; w.drag = null;
      if (at) ctDrop(at);
    }
  },
  geo: function () { return { tok: CT.tok, home: CT.home, slots: CT.slots, tryB: CT.tryB, verdict: S.w.verdict, trials: S.w.trials.length }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), c = ctC(r), claim = tr(r.c), x0 = 44;
    if (id === "test") {
      var lw = 808, ex = w.ev != null ? { text: tr(w.trials[w.ev].f ? "evFit" : "evBrk", { e: ctExp(c, w.trials[w.ev]) }), fill: w.trials[w.ev].f ? C.goodDark : C.coralDark } : { text: tr("trialsW", { n: w.trials.length }), fill: C.inkSoft, weight: REG };
      var ch = ctClaimCard(g, x0, 44, lw, claim, ex), py = 44 + ch + 10, sy = py + 36, ty = bh - 40 - TOUCH, tw = bw - 2 * x0, cur = { a: c.A[w.ia], b: c.B ? c.B[w.ib] : null };
      ctLedger(g, x0 + lw + 20, 44, bw - x0 - (x0 + lw + 20), ty - 12 - 44, w, c);
      txt(g, "a: " + tr(c.kA), x0, py + 22, { size: "micro", weight: REG, fill: C.inkSoft, maxw: c.B ? 300 : 600, sizes: ["micro"] });
      stepper(g, "ca", x0, sy, 300, TOUCH, String(cur.a), function () { ctStep("ia", -1); }, function () { ctStep("ia", 1); }, { minusOff: w.ia <= 0, plusOff: w.ia >= c.A.length - 1 });
      var tx = x0 + 314;
      if (c.B) {
        txt(g, "b: " + tr(c.kB), tx, py + 22, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 300, sizes: ["micro"] });
        stepper(g, "cb", tx, sy, 300, TOUCH, String(cur.b), function () { ctStep("ib", -1); }, function () { ctStep("ib", 1); }, { minusOff: w.ib <= 0, plusOff: w.ib >= c.B.length - 1 });
        tx += 314;
      }
      CT.tryB = [tx + 90, sy + TOUCH / 2];
      bbtn(g, "try", "Try", tx, sy, 180, TOUCH, tr("tryW"), ctTry, { kind: "primary", size: "prompt" });
      var pv = cur.b == null ? cur.a + " ÷ 24" : cur.a + " + " + cur.b + " = " + (cur.a + cur.b), free = ty - (sy + TOUCH) - 8;
      if (cur.b == null) txt(g, pv, tx + 180 + 24, sy + TOUCH / 2 + T.prompt * 0.35, { size: "prompt", weight: REG, fill: C.inkSoft, maxw: lw + x0 - (tx + 204), sizes: ["prompt", "label"] });
      else if (free >= 54) txt(g, pv, x0 + 330, sy + TOUCH + free / 2 + T.prompt * 0.3, { size: "prompt", anchor: "middle", weight: REG, fill: C.inkSoft });
      ctTray(g, x0, ty, tw, TOUCH, w);
      ctTokenHandle(g, w);
    } else {
      var pw = bw - 2 * x0, ch2 = ctClaimCard(g, x0, 44, pw, claim, { text: tr("verdictW", { v: tr(CT_VK[c.t]) }), fill: C.goodDark });
      ctLedger(g, x0, 44 + ch2 + 12, pw, bh - 40 - (44 + ch2 + 12), w, c);
    }
  },
  pillKeys: { sayTest: 0, sayPick: 0, mFit: { e: "54 + 81 = 135" }, mBrk: { e: "54 + 81 = 135" }, mDup: 0, mFull: 0, mNeedFit: 0, mNeedBrk: 0, mNeed2: 0, mPlaced: { v: "Sometimes" },
    rTestAlways: 0, rTestSome: 0, rTestNever: 0, missBrk: { e: "54 + 81 = 135" }, missFit: { e: "54 + 81 = 135" }, missNoBrk: 0, missNoFit: 0, ansTest: 0, rPick: 0, missPick: 0, ansPick: 0,
    hT1: 0, hT2: 0, hT3c1: 0, hT3c2: 0, hT3c3: 0, hT3c4: 0, hT3c5: 0, hT3c6: 0, hPa1: 0, hPa2c1: 0, hPa2c4: 0, hRe1: 0, hRe2: 0, hFa1: 0, hFa2: 0, hOd1: 0, hOd2: 0, hLc1: 0, hLc2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "claim_tester" });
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
