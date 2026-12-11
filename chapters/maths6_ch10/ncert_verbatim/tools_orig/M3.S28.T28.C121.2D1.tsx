// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch10_viral_newtools/class6_ch10_token_taker.html ("Token Taker", M3.S28.T28.C121.2D1; the HTML's own id was class6_ch10_token_taker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S28.T28.C121.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Token Taker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Token Taker"></svg>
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
/* Token Taker · M3.S28.T28.C121.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 10 The Other Side of Zero.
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
var TOOL_ID = "M3.S28.T28.C121.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch10:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Token Taker
// KEY: token_taker
// PICS: hero_tokentaker

/* NCERT Ganita Prakash Grade 6 ch 10 "The Other Side of Zero", Subtracting with Tokens (slot M3.S28.T28.C121.2D1).
   REWORKED (educator, C121: "tokens should show first, and by animation cancel and show the answer - as simple as that, the student just selects once").
   Each card is ONE step. The board shows the tokens of the first number (green = +1, red = -1) and the tray shows the tokens the subtraction will take away.
   The student SELECTS ONCE: the answer, from three tiles; it submits itself (no Check). Then the animation does everything: if the board has too few tokens of the kind
   to take, zero pairs (one green + one red, total unchanged) pop in; then the tokens fly out to Take Away one by one while the total counts down to the answer,
   and the sum appears. A wrong pick gets the same animation (one try, no retry): the board shows the right answer. Everything is computed from the card (a, b). */
Object.assign(STR, {
  title: ["Token Taker", "गोटी निकालो", "ટોકન બાદ કરો"],
  blurb: ["Pick the answer. Then watch the tokens take away.", "उत्तर चुनो। फिर गोटियों को निकलते देखो।", "જવાબ પસંદ કરો. પછી ટોકન નીકળતા જુઓ."],
  finishTitle: ["Subtracting with tokens", "गोटियों से घटाना", "ટોકનથી બાદબાકી"],
  tTake: ["{e}: what is left? Pick the answer.", "{e}: क्या बचेगा? उत्तर चुनो।", "{e}: શું બચશે? જવાબ પસંદ કરો."],
  cG: ["green", "हरी", "લીલા"], cR: ["red", "लाल", "લાલ"],
  gLabel: ["Green +", "हरी +", "લીલા +"], rLabel: ["Red −", "लाल −", "લાલ −"],
  takeAway: ["Take Away", "निकालो", "બાદ કરો"], total: ["Total", "कुल", "કુલ"],
  needT: ["{n} {c} tokens", "{n} {c} गोटी", "{n} {c} ટોકન"],
  sPairs: ["Zero pairs added: {k}", "जोड़ी गई शून्य जोड़ियाँ: {k}", "ઉમેરેલી શૂન્ય જોડી: {k}"],
  sSame: ["Same as {e2} = {v}", "वही जो {e2} = {v}", "{e2} = {v} જેટલું જ"],
  /* the pill */
  sayPick: ["Pick the answer, then watch.", "उत्तर चुनो, फिर देखो।", "જવાબ પસંદ કરો, પછી જુઓ."],
  rPick: ["Right! Watch the tokens take it away.", "सही! देखो गोटियाँ कैसे निकलती हैं।", "સાચું! જુઓ ટોકન કેવી રીતે નીકળે છે."],
  aPick: ["Not quite. Watch: the answer is {v}.", "ठीक नहीं। देखो: उत्तर {v} है।", "બરાબર નથી. જુઓ: જવાબ {v} છે."],
  /* hints: orienting, strategic, specific */
  h1: ["Look at the tokens you start with.", "शुरू की गोटियाँ देखो।", "શરૂઆતના ટોકન જુઓ."],
  h2: ["Too few to take? Zero pairs fill the gap.", "कम पड़ें? शून्य जोड़ी कमी भर देती है।", "ઓછા પડે? શૂન્ય જોડી ઉણપ પૂરે છે."],
  h3: ["Count what is left: green +, red −.", "बचा गिनो: हरी +, लाल −।", "જે બચ્યું ગણો: લીલા +, લાલ −."],
  /* the working (hint card) */
  w1: ["{e}: take away {n} {c} tokens.", "{e}: {n} {c} गोटियाँ निकालो।", "{e}: {n} {c} ટોકન બાદ કરો."],
  w2a: ["Only {h} {c} on the board: add {k} zero pairs.", "बोर्ड पर केवल {h} {c} हैं: {k} शून्य जोड़ी जोड़ो।", "બોર્ડ પર ફક્ત {h} {c} છે: {k} શૂન્ય જોડી ઉમેરો."],
  w2b: ["Enough tokens: no zero pair needed.", "गोटियाँ काफ़ी हैं: शून्य जोड़ी नहीं चाहिए।", "ટોકન પૂરતા છે: શૂન્ય જોડી નથી જોઈતી."],
  w3: ["A zero pair never changes the total.", "शून्य जोड़ी कुल नहीं बदलती।", "શૂન્ય જોડી કુલ બદલતી નથી."],
  w4: ["Left: {n} {c}. So {e} = {v}.", "बचीं: {n} {c}। तो {e} = {v}।", "બચ્યા: {n} {c}. તો {e} = {v}."],
  w5: ["Same as {e2} = {v}.", "यह {e2} = {v} के बराबर है।", "આ {e2} = {v} જેટલું જ છે."]
});

var RR = [
  { steps: ["pickLeft"], a: 5, b: 4 },
  { steps: ["pickLeft"], a: -7, b: -5, also: 5 },
  { steps: ["pickLeft"], a: 5, b: 6 },
  { steps: ["pickLeft"], a: 4, b: -6, also: 6 },
  { steps: ["pickLeft"], a: -3, b: 2 },
  { steps: ["pickLeft"], a: -2, b: -6 }
];
var TT_SLOTS = 12, CX = { PAIR: 380, POP: 300, MEET: 250, STAG: 200, FLY: 520, HOLD: 700 };

/* ---- numbers, all computed from the card ---- */
function ttSg(n) { return n > 0 ? "+" + n : n < 0 ? "−" + (-n) : "0"; }
function ttP(n) { return "(" + ttSg(n) + ")"; }
function ttExpr(r) { return ttP(r.a) + " − " + ttP(r.b); }
function ttExpr2(r) { return ttP(r.a) + " + " + ttP(r.also); }
function ttAns(r) { return r.a - r.b; }
function ttCw(c) { return tr(c === "g" ? "cG" : "cR"); }
function ttPlan(r) {   /* what the animation does: zero pairs first (k), then n tokens of colour c go out */
  var c = r.b > 0 ? "g" : "r", n = Math.abs(r.b), g0 = r.a > 0 ? r.a : 0, r0 = r.a < 0 ? -r.a : 0, have = c === "g" ? g0 : r0, k = Math.max(0, n - have);
  var t0 = k * CX.PAIR + (k ? CX.MEET : 150), dur = t0 + (n - 1) * CX.STAG + CX.FLY + CX.HOLD;
  return { c: c, n: n, g0: g0, r0: r0, have: have, k: k, gN: g0 + k, rN: r0 + k, t0: t0, dur: dur };
}
function ttOpts(r) {   /* the answer, its opposite (the sign slip) and the sum (the "subtract = add" slip); the answer rotates by card */
  var a = ttAns(r), c = [a], x = [-a, r.a + r.b, a + 1, a - 1], i; for (i = 0; i < x.length && c.length < 3; i++) if (c.indexOf(x[i]) < 0) c.push(x[i]);
  var o = c.slice(1).map(ttSg), at = RR.indexOf(r) % 3; o.splice(at, 0, ttSg(a)); return { opts: o, ans: ttSg(a) };
}

/* ---- drawing ---- */
function ttTok(g, x, y, rad, c, o) {   /* a token: colour AND a drawn + / - sign, so the two kinds differ without colour */
  o = o || {}; var G = grp(g, o.op != null ? { opacity: o.op } : {}), s = rad * 0.46;
  el("circle", { cx: x, cy: y, r: rad, fill: c === "g" ? C.good : C.coral, stroke: c === "g" ? C.goodDark : C.coralDark, "stroke-width": 4 }, G);
  el("circle", { cx: x, cy: y, r: rad * 0.7, fill: "none", stroke: "#fff", "stroke-opacity": 0.5, "stroke-width": 2.5 }, G);
  el("path", { d: "M" + (x - s) + " " + y + "h" + 2 * s + (c === "g" ? "M" + x + " " + (y - s) + "v" + 2 * s : ""), stroke: "#fff", "stroke-width": Math.max(5, rad * 0.2), "stroke-linecap": "round", fill: "none" }, G);
  return G;
}
function ttGhost(g, x, y, rad, c) {   /* an empty place: a dashed ring with a faint sign */
  var s = rad * 0.46;
  el("circle", { cx: x, cy: y, r: rad, fill: "none", stroke: "#CFC8B4", "stroke-width": 3, "stroke-dasharray": "5 8" }, g);
  el("path", { d: "M" + (x - s) + " " + y + "h" + 2 * s + (c === "g" ? "M" + x + " " + (y - s) + "v" + 2 * s : ""), stroke: c === "g" ? C.good : C.coral, "stroke-opacity": 0.55, "stroke-width": 5, "stroke-linecap": "round", fill: "none" }, g);
}
function ttPos(rx, rw, gy, rh, k) { var pw = rw / 4; return [rx + pw * (k % 4) + pw / 2, gy + rh * Math.floor(k / 4) + rh / 2]; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  noCheck: function () { return true; },   /* the pick submits itself */
  onChoose: function () { later(260, function () { if (!S.closed && isPick(stepId()) && S.chosen != null) check(); }); },
  maxTries: function () { return 1; },     /* one selection: a wrong pick is answered by the animation, not by a retry */
  reset: function () { return { run: 0 }; },
  pts: function (id) { return [60, 30]; },
  task: function (r) { return tr("tTake", { e: ttExpr(r) }); },
  say: function () { return tr("sayPick"); },
  ready: function () { return true; },
  judge: function () { return null; },
  reveal: function () {},
  pick: function (r) { return ttOpts(r); },
  truth: function (r) { return ttSg(ttAns(r)); },
  msg: function (r, id, kind) { return kind === "right" ? tr("rPick") : tr("aPick", { v: ttSg(ttAns(r)) }); },
  hints: function () { return [tr("h1"), tr("h2"), tr("h3")]; },
  working: function (r) {
    var p = ttPlan(r), c = ttCw(p.c), a = ttAns(r), out = [];
    out.push(tr("w1", { e: ttExpr(r), n: p.n, c: c }));
    out.push(p.k > 0 ? tr("w2a", { h: p.have, c: c, k: p.k }) : tr("w2b"));
    if (p.k > 0) out.push(tr("w3"));
    out.push(tr("w4", { n: Math.abs(a), c: ttCw(a >= 0 ? "g" : "r"), e: ttExpr(r), v: ttSg(a) }));
    if (r.also != null) out.push(tr("w5", { e2: ttExpr2(r), v: ttSg(a) }));
    return out;
  },
  snap: function (r, w) { var p = ttPlan(r); return { greenCount: p.g0, redCount: p.r0, tokensToTake: p.n, tokenColour: p.c === "g" ? "green" : "red", cardIndex: S.i, answer: S.closed ? ttAns(r) : null }; },
  solve: function () {},
  wrong: function () {},
  introArt: function (g, x, y, w, h) {
    var i; for (i = 0; i < 5; i++) ttTok(g, x + w / 2 - 160 + i * 80, y + h / 2 - 40, 34, "g");
    for (i = 0; i < 3; i++) ttTok(g, x + w / 2 - 80 + i * 80, y + h / 2 + 50, 34, "r");
  },
  geo: function () { var r = roundOf(), p = ttPlan(r); return { plan: p, run: S.w.run, closed: S.closed }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, p = ttPlan(r), ans = ttAns(r);
    if (S.closed && !w.run) { w.run = now(); tween(p.dur + 80); }
    var t = S.closed && w.run ? now() - w.run : -1, running = t >= 0 && t < p.dur;
    if (running) tween(60);
    var x0 = 44, y0 = 44, ph = bh - y0 - 30, bpw = 590, P = { x: x0, y: y0, w: bpw, h: ph };
    var rw = (P.w - 48) / 2, gx = P.x + 16, rx = P.x + 32 + rw, gy = P.y + 64, rh = Math.min(90, (P.h - 64 - 104) / 3), rad = Math.max(24, Math.min(34, rh / 2 - 6, rw / 8 - 6)), i, k;
    /* ---- the board: the first number's tokens (and the zero pairs that pop in) ---- */
    el("rect", { x: P.x, y: P.y, width: P.w, height: P.h, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, tr("gLabel"), gx + rw / 2, P.y + 44, { size: "label", anchor: "middle", fill: C.goodDark, maxw: rw - 12 });
    txt(g, tr("rLabel"), rx + rw / 2, P.y + 44, { size: "label", anchor: "middle", fill: C.coralDark, maxw: rw - 12 });
    el("line", { x1: P.x + P.w / 2, x2: P.x + P.w / 2, y1: P.y + 20, y2: gy + 3 * rh, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "4 10" }, g);
    for (k = 0; k < TT_SLOTS; k++) {
      var pg = ttPos(gx, rw, gy, rh, k), pr = ttPos(rx, rw, gy, rh, k);
      el("circle", { cx: pg[0], cy: pg[1], r: rad, fill: "none", stroke: "#EEE8D8", "stroke-width": 3 }, g); el("circle", { cx: pr[0], cy: pr[1], r: rad, fill: "none", stroke: "#EEE8D8", "stroke-width": 3 }, g);
    }
    /* the tray: where the tokens go */
    var T0 = { x: x0 + bpw + 16, y: y0, w: bw - 44 - (x0 + bpw + 16), h: 214 }, tw = T0.w - 24, trad = Math.max(20, Math.min(28, tw / 12 - 3)), flights = [], onG = 0, onR = 0, popRings = [];
    ["g", "r"].forEach(function (c) {
      var base = c === "g" ? p.g0 : p.r0, total = c === "g" ? p.gN : p.rN, x00 = c === "g" ? gx : rx;
      for (var idx = 0; idx < total; idx++) {
        var pos = ttPos(x00, rw, gy, rh, idx), pi = idx - base, isNew = pi >= 0, born = isNew ? pi * CX.PAIR : -1;
        if (isNew && (t < 0 || t < born)) continue;   /* a zero-pair token that has not popped in yet */
        var gone = c === p.c && idx >= total - p.n, j = gone ? idx - (total - p.n) : -1, st = gone ? p.t0 + j * CX.STAG : 0;
        if (gone && t >= st) { flights.push({ c: c, from: pos, j: j, f: clamp01((t - st) / CX.FLY) }); continue; }
        var sc = isNew && t < born + CX.POP ? ease((t - born) / CX.POP) : 1;
        if (isNew && t < born + 420) popRings.push({ x: pos[0], y: pos[1], f: (t - born) / 420 });
        ttTok(g, pos[0], pos[1], rad * sc, c);
        if (c === "g") onG++; else onR++;
      }
    });
    popRings.forEach(function (q) { el("circle", { cx: q.x, cy: q.y, r: rad * (1 + 0.9 * q.f), fill: "none", stroke: C.star, "stroke-width": 5, opacity: Math.max(0, 1 - q.f) }, g); });
    /* the live total: it counts down as the tokens leave */
    var tot = t < 0 ? p.g0 - p.r0 : onG - onR, rwid = Math.min(P.w - 48, 400), ry = P.y + P.h - 84;
    el("rect", { x: P.x + P.w / 2 - rwid / 2, y: ry, width: rwid, height: 68, rx: 34, fill: tot < 0 ? "#FCEBE7" : tot > 0 ? C.goodPale : C.accentPale, stroke: tot < 0 ? C.coral : tot > 0 ? C.good : C.accent, "stroke-width": 3 }, g);
    txt(g, tr("total"), P.x + P.w / 2 - rwid / 2 + 30, ry + 46, { size: "label", fill: C.inkSoft, maxw: rwid / 2 - 40 });
    txt(g, ttSg(tot), P.x + P.w / 2 + rwid / 2 - 30, ry + 50, { size: "xl", anchor: "end", fill: tot < 0 ? C.coralDark : tot > 0 ? C.goodDark : C.accentDark });
    /* ---- the tray ---- */
    el("rect", { x: T0.x, y: T0.y, width: T0.w, height: T0.h, rx: 26, fill: "#fff", stroke: C.warm, "stroke-width": 4, "stroke-dasharray": "14 10" }, g);
    txt(g, tr("takeAway"), T0.x + T0.w / 2, T0.y + 44, { size: "label", anchor: "middle", fill: C.warmDark, maxw: T0.w - 24 });
    ttTok(g, T0.x + 46, T0.y + 90, 24, p.c);
    txt(g, tr("needT", { n: p.n, c: ttCw(p.c) }), T0.x + 86, T0.y + 101, { size: "label", fill: C.ink, maxw: T0.w - 86 - 16, sizes: ["label", "micro"] });
    var land = {}; flights.forEach(function (q) { if (q.f >= 1) land[q.j] = 1; });
    function slotT(j) { return [T0.x + 12 + (j + 0.5) * tw / 6, T0.y + 164]; }   /* one row of up to six */
    for (i = 0; i < p.n; i++) {
      var tp = slotT(i);
      if (land[i]) ttTok(g, tp[0], tp[1], trad, p.c); else ttGhost(g, tp[0], tp[1], trad, p.c);
    }
    flights.forEach(function (q) {   /* the tokens in the air, on top of everything */
      if (q.f >= 1) return; var tp = slotT(q.j), e = ease(q.f);
      ttTok(g, q.from[0] + (tp[0] - q.from[0]) * e, q.from[1] + (tp[1] - q.from[1]) * e - Math.sin(Math.PI * q.f) * 46, rad + (trad - rad) * e, q.c);
    });
    /* ---- the sum, once the tokens are out ---- */
    var ea = t < 0 ? 0 : clamp01((t - (p.dur - CX.HOLD - 100)) / 400);
    if (ea > 0) {
      var cy0 = T0.y + T0.h + 14, ch = ph - T0.h - 14, eg = grp(g, { opacity: ea }), lines = [], yy = cy0 + 108;
      el("rect", { x: T0.x, y: cy0, width: T0.w, height: ch, rx: 26, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, eg);
      txt(eg, ttExpr(r) + " = " + ttSg(ans), T0.x + T0.w / 2, cy0 + 58, { size: "prompt", anchor: "middle", fill: C.goodDark, maxw: T0.w - 40, sizes: ["prompt", "label", "micro"] });
      if (p.k > 0) lines.push(tr("sPairs", { k: p.k }));
      if (r.also != null) lines.push(tr("sSame", { e2: ttExpr2(r), v: ttSg(ans) }));
      lines.forEach(function (ln) { yy = wrapTxt(eg, ln, T0.x + 24, yy, T0.w - 48, { size: "micro", fill: C.ink, max: 2, lh: 36 }) + 8; });
    }
  },
  pillKeys: { sayPick: 0, rPick: 0, aPick: { v: "−12" }, h1: 0, h2: 0, h3: 0 }
};
function clamp01(v) { return v < 0 ? 0 : v > 1 ? 1 : v; }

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "token_taker" });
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
