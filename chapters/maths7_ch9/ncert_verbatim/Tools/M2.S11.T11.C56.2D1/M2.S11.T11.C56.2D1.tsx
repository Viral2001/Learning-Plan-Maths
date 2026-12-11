// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_pull_them_apart.html ("Pull Them Apart", M2.S11.T11.C56.2D1; the HTML's own id was class7_ch9_pull_them_apart).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S11.T11.C56.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pull Them Apart board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Pull Them Apart"></svg>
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
/* Pull Them Apart · M2.S11.T11.C56.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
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
var TOOL_ID = "M2.S11.T11.C56.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Pull Them Apart
// KEY: pull_them_apart
// PICS: hero_pull

/* NCERT Class 7 Ganita Prakash ch 9 "Geometric Twins": SSA does NOT guarantee congruence.
   Learning object: PQ, the angle at P and the side from Q are given. Draw the ray and the arc; the arc can meet the ray in TWO places, R and S.
   Two triangles, same facts, not twins. Later rounds: the arc meets the ray once (side longer than PQ) or not at all (side too short).
   Local frame (cm, y UP): P = (0,0), Q = (b,0), the ray leaves P at angle th, the arc is the circle (Q, s). Every number shown comes from this frame. */
Object.assign(STR, {
  title: ["Pull Them Apart", "इन्हें अलग खींचो", "તેમને અલગ ખેંચો"],
  blurb: ["Same facts, two triangles. Are they twins?", "वही जानकारी, दो त्रिभुज। क्या ये जुड़वाँ हैं?", "સરખી માહિતી, બે ત્રિકોણ. શું તે જોડિયાં છે?"],
  finishTitle: ["SSA does not always make twins", "SSA हमेशा जुड़वाँ नहीं बनाता", "SSA હંમેશા જોડિયાં બનાવતું નથી"],
  tBase: ["Slide Q along the ruler to make PQ = {b} cm.", "Q को पटरी पर सरकाओ ताकि PQ = {b} सेमी हो।", "Q ને પટ્ટી પર સરકાવો, જેથી PQ = {b} સેમી થાય."],
  tBuild: ["Turn the ray to ∠P = {a}°. Draw an arc of {s} cm from Q.", "किरण को ∠P = {a}° तक घुमाओ। Q से {s} सेमी का चाप खींचो।", "કિરણને ∠P = {a}° સુધી ફેરવો. Q થી {s} સેમીનો ચાપ દોરો."],
  tBuildFree: ["PQ = {b} cm, ∠P = {a}°. Choose an arc radius that gives two triangles.", "PQ = {b} सेमी, ∠P = {a}°। ऐसी त्रिज्या चुनो जिससे दो त्रिभुज बनें।", "PQ = {b} સેમી, ∠P = {a}°. એવી ત્રિજ્યા પસંદ કરો જેથી બે ત્રિકોણ બને."],
  tPlace2: ["Drop R and S where the arc meets the ray.", "R और S को वहाँ रखो जहाँ चाप किरण से मिलता है।", "R અને S ને ત્યાં મૂકો જ્યાં ચાપ કિરણને મળે છે."],
  tPlaceAny: ["Mark every point where the arc meets the ray.", "हर उस बिंदु को चिह्नित करो जहाँ चाप किरण से मिलता है।", "ચાપ કિરણને જ્યાં મળે તે દરેક બિંદુ ચિહ્નિત કરો."],
  qCong: ["Are triangles PQR and PQS congruent?", "क्या त्रिभुज PQR और PQS सर्वांगसम हैं?", "શું ત્રિકોણ PQR અને PQS એકરૂપ છે?"],
  qDiff: ["Which sides are NOT equal in the two triangles?", "दोनों त्रिभुजों में कौन-सी भुजाएँ बराबर नहीं हैं?", "બંને ત્રિકોણમાં કઈ બાજુઓ સરખી નથી?"],
  qAngle: ["Which two sides make ∠P?", "कौन-सी दो भुजाएँ ∠P बनाती हैं?", "કઈ બે બાજુઓ ∠P બનાવે છે?"],
  qCount: ["How many triangles can you make?", "तुम कितने त्रिभुज बना सकते हो?", "તમે કેટલા ત્રિકોણ બનાવી શકો?"],
  qWhy: ["Why does the arc miss the ray?", "चाप किरण से क्यों नहीं मिलता?", "ચાપ કિરણને કેમ મળતો નથી?"],
  qAlways: ["Same PQ, QR and ∠P. Are the triangles always twins?", "PQ, QR और ∠P वही हैं। क्या त्रिभुज हमेशा जुड़वाँ होंगे?", "PQ, QR અને ∠P સરખાં છે. શું ત્રિકોણ હંમેશા જોડિયાં હશે?"],
  oYesT: ["Yes, twins", "हाँ, जुड़वाँ", "હા, જોડિયાં"], oNoT: ["No, not twins", "नहीं, जुड़वाँ नहीं", "ના, જોડિયાં નહીં"],
  oNone: ["None", "कोई नहीं", "એકેય નહીં"], oOne: ["One", "एक", "એક"], oTwo: ["Two", "दो", "બે"],
  oShort: ["Arc is too short", "चाप बहुत छोटा है", "ચાપ બહુ નાનો છે"], oSmallA: ["Angle is too small", "कोण बहुत छोटा है", "ખૂણો બહુ નાનો છે"], oLongB: ["Base is too long", "आधार बहुत लंबा है", "પાયો બહુ લાંબો છે"],
  oAlw: ["Yes, always", "हाँ, हमेशा", "હા, હંમેશા"], oNotAlw: ["No, not always", "नहीं, हमेशा नहीं", "ના, હંમેશા નહીં"],
  sayBase: ["Drag Q along the ruler to {b} cm.", "Q को पटरी पर {b} सेमी तक खींचो।", "Q ને પટ્ટી પર {b} સેમી સુધી ખેંચો."],
  sayBuild: ["Drag the ray dot, then the pencil.", "किरण का बिंदु खींचो, फिर पेंसिल।", "કિરણનું ટપકું ખેંચો, પછી પેન્સિલ."],
  sayLay: ["Drag PQS onto PQR, then pick an answer.", "PQS को PQR पर खींचो, फिर उत्तर चुनो।", "PQS ને PQR પર ખેંચો, પછી જવાબ પસંદ કરો."],
  sayPlace: ["Drag R and S near where arc and ray meet.", "R और S को चाप-किरण के मिलन के पास खींचो।", "R અને S ને ચાપ-કિરણના મિલનની પાસે ખેંચો."],
  sayPlaceAny: ["Drag points near where arc and ray meet.", "बिंदुओं को चाप-किरण के मिलन के पास खींचो।", "બિંદુઓને ચાપ-કિરણના મિલનની પાસે ખેંચો."],
  sayPick: ["Look at the picture. Pick an answer.", "चित्र देखो। उत्तर चुनो।", "ચિત્ર જુઓ. જવાબ પસંદ કરો."],
  mBase: ["PQ = {b} cm. The base is ready.", "PQ = {b} सेमी। आधार तैयार है।", "PQ = {b} સેમી. પાયો તૈયાર છે."],
  mBaseOff: ["PQ is {a} cm. It must be {b} cm.", "PQ {a} सेमी है। इसे {b} सेमी होना है।", "PQ {a} સેમી છે. તે {b} સેમી જોઈએ."],
  mArcDone: ["The arc is drawn. Press Check.", "चाप बन गया। जाँचें दबाओ।", "ચાપ દોરાઈ ગયો. તપાસો દબાવો."],
  mPlaced: ["{n} snapped to where arc and ray meet.", "{n} चाप और किरण के मिलन पर जुड़ गया।", "{n} ચાપ અને કિરણના મિલન પર ચોંટી ગયો."],
  mTaken: ["That meeting point is already marked.", "वह मिलन बिंदु पहले से चिह्नित है।", "તે મિલન બિંદુ પહેલેથી ચિહ્નિત છે."],
  mAway: ["Drop it where arc and ray meet.", "इसे चाप और किरण के मिलन पर रखो।", "તેને ચાપ અને કિરણના મિલન પર મૂકો."],
  mRayOnly: ["On the ray, but not on the arc.", "किरण पर है, पर चाप पर नहीं।", "કિરણ પર છે, પણ ચાપ પર નથી."],
  mArcOnly: ["On the arc, but not on the ray.", "चाप पर है, पर किरण पर नहीं।", "ચાપ પર છે, પણ કિરણ પર નથી."],
  mBehind: ["Behind P. The ray starts at P.", "P के पीछे। किरण P से शुरू होती है।", "P ની પાછળ. કિરણ P થી શરૂ થાય છે."],
  mTog: ["PQS is on PQR. What do you see?", "PQS को PQR पर रखा। तुमने क्या देखा?", "PQS ને PQR પર મૂક્યું. તમે શું જોયું?"],
  rBuild: ["Ray and arc ready. Where do they meet?", "किरण और चाप तैयार। ये कहाँ मिलते हैं?", "કિરણ અને ચાપ તૈયાર. તે ક્યાં મળે છે?"],
  rBuild2: ["Ray and arc ready. Look closely.", "किरण और चाप तैयार। ध्यान से देखो।", "કિરણ અને ચાપ તૈયાર. ધ્યાનથી જુઓ."],
  rPlaceOk: ["Right! Every meeting point is marked.", "सही! हर मिलन बिंदु चिह्नित है।", "સાચું! દરેક મિલન બિંદુ ચિહ્નિત છે."],
  rCong: ["Right! Same facts, but not twins.", "सही! वही जानकारी, पर जुड़वाँ नहीं।", "સાચું! સરખી માહિતી, પણ જોડિયાં નહીં."],
  rDiff: ["Right! The third sides are different.", "सही! तीसरी भुजाएँ अलग हैं।", "સાચું! ત્રીજી બાજુઓ અલગ છે."],
  rAngle: ["Right! ∠P is not between PQ and QR.", "सही! ∠P, PQ और QR के बीच नहीं है।", "સાચું! ∠P, PQ અને QR ની વચ્ચે નથી."],
  rCount1: ["Right! The arc meets the ray once.", "सही! चाप किरण से एक बार मिलता है।", "સાચું! ચાપ કિરણને એક વાર મળે છે."],
  rCount0: ["Right! The arc never meets the ray.", "सही! चाप किरण से कभी नहीं मिलता।", "સાચું! ચાપ કિરણને ક્યારેય મળતો નથી."],
  rWhy: ["Right! {s} cm cannot reach {h} cm.", "सही! {s} सेमी, {h} सेमी तक नहीं पहुँचता।", "સાચું! {s} સેમી, {h} સેમી સુધી પહોંચતું નથી."],
  rAlways: ["Right! SSA can make two shapes.", "सही! SSA दो आकृतियाँ बना सकता है।", "સાચું! SSA બે આકૃતિઓ બનાવી શકે છે."],
  missAng: ["The angle reads {a}°. It must be {t}°.", "कोण {a}° है। इसे {t}° होना है।", "ખૂણો {a}° છે. તે {t}° જોઈએ."],
  missRad: ["The radius is {a} cm. It must be {t} cm.", "त्रिज्या {a} सेमी है। {t} सेमी चाहिए।", "ત્રિજ્યા {a} સેમી છે. {t} સેમી જોઈએ."],
  missCnt0: ["This arc misses the ray. Need two points.", "यह चाप किरण से नहीं मिलता। दो बिंदु चाहिए।", "આ ચાપ કિરણને મળતો નથી. બે બિંદુ જોઈએ."],
  missCnt1: ["This arc meets the ray once. Need two.", "यह चाप किरण से एक बार मिलता है। दो चाहिए।", "આ ચાપ કિરણને એક વાર મળે છે. બે જોઈએ."],
  missLess: ["The arc meets the ray once more. Find it.", "चाप किरण से एक बार और मिलता है। ढूँढो।", "ચાપ કિરણને ફરી એક વાર મળે છે. શોધો."],
  missBad: ["A point is not where arc and ray meet.", "एक बिंदु चाप-किरण के मिलन पर नहीं है।", "એક બિંદુ ચાપ-કિરણના મિલન પર નથી."],
  missPick: ["Not quite. Look at the picture again.", "ठीक नहीं। चित्र को फिर से देखो।", "બરાબર નથી. ચિત્ર ફરી જુઓ."],
  ansBuild: ["Here are the ray and the arc to copy.", "यह रही किरण और चाप, इसे देखो।", "આ રહ્યાં કિરણ અને ચાપ, તે જુઓ."],
  ansPlace: ["The points sit where arc and ray meet.", "बिंदु चाप और किरण के मिलन पर हैं।", "બિંદુઓ ચાપ અને કિરણના મિલન પર છે."],
  ansPick: ["The right answer is shown in green.", "सही उत्तर हरे रंग में दिखाया है।", "સાચો જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hB1: ["Q slides along the ruler. Read its mark.", "Q पटरी पर सरकता है। उसका निशान पढ़ो।", "Q પટ્ટી પર સરકે છે. તેનું નિશાન વાંચો."],
  hB2: ["Drag the dot on Q left or right.", "Q के बिंदु को बाएँ या दाएँ खींचो।", "Q ના ટપકાને ડાબે કે જમણે ખેંચો."],
  hB3: ["Stop Q exactly at the {b} cm mark.", "Q को ठीक {b} सेमी के निशान पर रोको।", "Q ને બરાબર {b} સેમીના નિશાન પર રોકો."],
  hA1: ["P is the corner. The ray leaves from P.", "P कोना है। किरण P से निकलती है।", "P ખૂણો છે. કિરણ P થી નીકળે છે."],
  hA2: ["Ray dot to {a}°. Pencil dot to {s} cm.", "किरण का बिंदु {a}° पर, पेंसिल {s} सेमी पर।", "કિરણનું ટપકું {a}° પર, પેન્સિલ {s} સેમી પર."],
  hA3: ["Drag the pencil in or out, then swing it up.", "पेंसिल को अंदर-बाहर खींचो, फिर ऊपर घुमाओ।", "પેન્સિલને અંદર-બહાર ખેંચો, પછી ઉપર ફેરવો."],
  hF1: ["Draw an arc. Does it cross the ray twice?", "चाप खींचो। क्या वह किरण को दो बार काटता है?", "ચાપ દોરો. શું તે કિરણને બે વાર કાપે છે?"],
  hF2: ["Too short misses the ray. Too long: once.", "बहुत छोटा चाप चूकता है। बहुत लंबा: एक बार।", "બહુ નાનો ચાપ ચૂકે છે. બહુ લાંબો: એક વાર."],
  hF3: ["Reach the ray, but stay shorter than PQ.", "किरण तक पहुँचे, पर PQ से छोटा रहे।", "કિરણ સુધી પહોંચે, પણ PQ કરતાં નાનો રહે."],
  hP1: ["Look where the arc crosses the ray.", "देखो चाप किरण को कहाँ काटता है।", "જુઓ ચાપ કિરણને ક્યાં કાપે છે."],
  hP2: ["Drag R and S to the two meeting points.", "R और S को दोनों मिलन बिंदुओं पर खींचो।", "R અને S ને બંને મિલન બિંદુ પર ખેંચો."],
  hP3: ["One meeting point is near P, one is far.", "एक मिलन बिंदु P के पास, एक दूर है।", "એક મિલન બિંદુ P ની પાસે, એક દૂર છે."],
  hPa2: ["Drag a point to each meeting point.", "हर मिलन बिंदु पर एक बिंदु खींचो।", "દરેક મિલન બિંદુ પર એક બિંદુ ખેંચો."],
  hPa3: ["Only meeting points on the ray count.", "सिर्फ़ किरण पर के मिलन बिंदु गिनो।", "ફક્ત કિરણ પરનાં મિલન બિંદુ ગણાય."],
  hC1: ["Look at both triangles, side by side.", "दोनों त्रिभुजों को साथ-साथ देखो।", "બંને ત્રિકોણને સાથે-સાથે જુઓ."],
  hC2: ["Compare the third sides: PR and PS.", "तीसरी भुजाओं की तुलना करो: PR और PS।", "ત્રીજી બાજુઓની સરખામણી કરો: PR અને PS."],
  hC3: ["PR is {pr} cm. PS is {ps} cm. Equal?", "PR {pr} सेमी है। PS {ps} सेमी है। बराबर?", "PR {pr} સેમી છે. PS {ps} સેમી છે. સરખા?"],
  hD1: ["Compare the two triangles, side by side.", "दोनों त्रिभुजों की साथ-साथ तुलना करो।", "બંને ત્રિકોણની સાથે-સાથે સરખામણી કરો."],
  hD2: ["Read each side's length in both.", "दोनों में हर भुजा की लंबाई पढ़ो।", "બંનેમાં દરેક બાજુની લંબાઈ વાંચો."],
  hD3: ["PQ and QR were given. What is left?", "PQ और QR दिए थे। क्या बचा?", "PQ અને QR આપેલ હતી. શું બાકી રહ્યું?"],
  hG1: ["Find ∠P on the picture.", "चित्र में ∠P ढूँढो।", "ચિત્રમાં ∠P શોધો."],
  hG2: ["Which two sides meet at P?", "कौन-सी दो भुजाएँ P पर मिलती हैं?", "કઈ બે બાજુઓ P પર મળે છે?"],
  hG3: ["Side QR does not touch P.", "भुजा QR, P को नहीं छूती।", "બાજુ QR, P ને અડતી નથી."],
  hN1: ["Count the meeting points on the ray.", "किरण पर मिलन बिंदु गिनो।", "કિરણ પરના મિલન બિંદુ ગણો."],
  hN2: ["A meeting point behind P is not on the ray.", "P के पीछे का मिलन बिंदु किरण पर नहीं है।", "P ની પાછળનું મિલન બિંદુ કિરણ પર નથી."],
  hN3: ["The ray starts at P and goes one way.", "किरण P से शुरू होकर एक ओर जाती है।", "કિરણ P થી શરૂ થઈ એક તરફ જાય છે."],
  hN4: ["Does the arc touch the ray anywhere?", "क्या चाप किरण को कहीं छूता है?", "શું ચાપ કિરણને ક્યાંય અડે છે?"],
  hN5: ["Look at the gap between arc and ray.", "चाप और किरण के बीच की दूरी देखो।", "ચાપ અને કિરણ વચ્ચેનું અંતર જુઓ."],
  hN6: ["No meeting point means no triangle.", "मिलन बिंदु नहीं तो त्रिभुज नहीं।", "મિલન બિંદુ નહીં તો ત્રિકોણ નહીં."],
  hW1: ["Q is {h} cm away from the ray.", "Q किरण से {h} सेमी दूर है।", "Q કિરણથી {h} સેમી દૂર છે."],
  hW2: ["The arc reaches only {s} cm from Q.", "चाप Q से सिर्फ़ {s} सेमी तक पहुँचता है।", "ચાપ Q થી ફક્ત {s} સેમી સુધી પહોંચે છે."],
  hW3: ["Can {s} cm reach {h} cm?", "क्या {s} सेमी, {h} सेमी तक पहुँचेगा?", "શું {s} સેમી, {h} સેમી સુધી પહોંચશે?"],
  hY1: ["Think of the two triangles you made.", "तुमने जो दो त्रिभुज बनाए, उन्हें सोचो।", "તમે બનાવેલા બે ત્રિકોણનો વિચાર કરો."],
  hY2: ["Same three facts, but two shapes.", "वही तीन जानकारियाँ, पर दो आकृतियाँ।", "સરખી ત્રણ માહિતી, પણ બે આકૃતિ."],
  hY3: ["So the facts do not fix one triangle.", "इसलिए जानकारी एक ही त्रिभुज तय नहीं करती।", "તેથી માહિતી એક જ ત્રિકોણ નક્કી કરતી નથી."],
  wk1: ["PQ = {b} cm, ∠P = {a}° and QR = QS = {s} cm.", "PQ = {b} सेमी, ∠P = {a}° और QR = QS = {s} सेमी।", "PQ = {b} સેમી, ∠P = {a}° અને QR = QS = {s} સેમી."],
  wk2: ["But PR = {pr} cm and PS = {ps} cm.", "पर PR = {pr} सेमी और PS = {ps} सेमी है।", "પણ PR = {pr} સેમી અને PS = {ps} સેમી છે."],
  wk3: ["The angle is not between the two sides.", "कोण दोनों भुजाओं के बीच में नहीं है।", "ખૂણો બંને બાજુઓની વચ્ચે નથી."],
  wk4: ["SSA fits two triangles, so it is not enough.", "SSA में दो त्रिभुज बैठते हैं, इसलिए यह काफ़ी नहीं है।", "SSA માં બે ત્રિકોણ બેસે છે, તેથી તે પૂરતું નથી."],
  wkO1: ["The arc is longer than PQ.", "चाप PQ से लंबा है।", "ચાપ PQ કરતાં લાંબો છે."],
  wkO2: ["It meets the ray once, so one triangle.", "यह किरण से एक बार मिलता है, इसलिए एक त्रिभुज।", "તે કિરણને એક વાર મળે છે, તેથી એક ત્રિકોણ."],
  wkO3: ["The other meeting point is behind P.", "दूसरा मिलन बिंदु P के पीछे है।", "બીજું મિલન બિંદુ P ની પાછળ છે."],
  wkN1: ["Q is {h} cm from the ray.", "Q किरण से {h} सेमी दूर है।", "Q કિરણથી {h} સેમી દૂર છે."],
  wkN2: ["The arc reaches only {s} cm, so it misses.", "चाप सिर्फ़ {s} सेमी तक पहुँचता है, इसलिए चूकता है।", "ચાપ ફક્ત {s} સેમી સુધી પહોંચે છે, તેથી ચૂકે છે."],
  wkN3: ["No meeting point, so no triangle.", "मिलन बिंदु नहीं, इसलिए त्रिभुज नहीं।", "મિલન બિંદુ નહીં, તેથી ત્રિકોણ નહીં."]
});

var TEAL = "#2A9D96", TEALD = "#17635F", TEALP = "#E0F4F2", AMB = C.warm, AMBD = C.warmDark, AMBP = C.warmPale, INK = "#2B2F3A", GREYL = "#9AA7B8";
var PHI1 = 50, SNAP = 64;
/* b = PQ (cm), th = angle at P, s = the side from Q (cm); flip = mirror the sheet (the angle is at the right end); p0 = where the pencil starts (degrees at Q);
   guided = round 1 builds the base too; free = the child chooses the radius; ext = the line is drawn a little behind P (the second meeting point lies there). */
var RR = [
  { b: 6, th: 30, s: 4, guided: 1, p0: 184, steps: ["build", "place", "pick"], pk: ["cong"] },
  { b: 5, th: 40, s: 4, p0: 184, steps: ["build", "place", "pick"], pk: ["diff"] },
  { b: 6, th: 45, s: 5, flip: 1, p0: 184, steps: ["build", "place", "pick"], pk: ["angle"] },
  { b: 4, th: 35, s: 5, ext: 1, p0: 192, steps: ["build", "place", "pick"], pk: ["count"] },
  { b: 6, th: 30, s: 2, p0: 184, steps: ["build", "pick", "pick2"], pk: ["count", "why"] },
  { b: 6, th: 40, free: 1, flip: 1, p0: 184, steps: ["build", "place", "pick"], pk: ["always"] }
];
var PKD = {
  cong: { q: "qCong", opts: ["oYesT", "oNoT"], fixed: 1 }, diff: { q: "qDiff", opts: ["PQ", "QR, QS", "PR, PS"] }, angle: { q: "qAngle", opts: ["PQ, QR", "PQ, PR", "QR, PR"] },
  count: { q: "qCount", opts: ["oNone", "oOne", "oTwo"], fixed: 1 }, why: { q: "qWhy", opts: ["oShort", "oSmallA", "oLongB"] }, always: { q: "qAlways", opts: ["oAlw", "oNotAlw"], fixed: 1 }
};
var CG = {}, RAYC = 0;

/* ---- geometry (local cm, y up) ---- */
function crossPts(b, th, s) {   /* where the ray from P (angle th) meets the circle (Q, s): "on" = on the ray (t > 0), "behind" = on the line behind P */
  var c = Math.cos(th * D2R), sn = Math.sin(th * D2R), p = b * c, d2 = s * s - b * b * sn * sn, out = { on: [], behind: [] };
  if (d2 < -1e-9) return out;
  var h = Math.sqrt(Math.max(0, d2)), ts = d2 < 1e-9 ? [p] : [p - h, p + h];
  ts.forEach(function (t) { var pt = [t * c, t * sn]; if (t > 0.05) out.on.push({ t: t, p: pt }); else if (t < -0.05) out.behind.push({ t: t, p: pt }); });
  return out;
}
function sOf(r, w) { return r.free ? w.rad : r.s; }
function hOf(r) { return r.b * Math.sin(r.th * D2R); }   /* how far Q is from the ray */
function placed(w) { var o = []; ["R", "S"].forEach(function (n) { if (w.bd[n]) o.push({ n: n, p: w.bd[n] }); }); return o; }
function pkOf(r, id) { return r.pk[id === "pick2" ? 1 : 0]; }
function pkAns(r, k, w) {   /* the key of the right option, computed from the geometry */
  var c = crossPts(r.b, r.th, sOf(r, w)).on;
  if (k === "cong") return c.length === 2 && Math.abs(c[0].t - c[1].t) < 0.05 ? "oYesT" : "oNoT";
  if (k === "diff") return c.length === 2 && Math.abs(c[0].t - c[1].t) > 0.05 ? "PR, PS" : "QR, QS";
  if (k === "angle") return "PQ, PR";
  if (k === "count") return ["oNone", "oOne", "oTwo"][c.length];
  if (k === "why") return sOf(r, w) < hOf(r) ? "oShort" : "oSmallA";
  return c.length === 2 ? "oNotAlw" : "oAlw";
}
function radBounds(r) { return r.free ? [2, 5.5] : [2, 6]; }
function radStep(r) { return r.free ? 0.5 : 1; }   /* the pencil opens in whole cm (half cm in the free round, where a child hunts for a radius) */
function lenS(name, d) { return name + " = " + cmS(d); }
function dir3(sg, a) { return [sg * Math.cos(a * D2R), -Math.sin(a * D2R)]; }

/* ---- the sheet's frame: scaled to THIS step's figure; a slim rail (170 wide) only where the step has something to drag out of it ---- */
function frameOf(r, rad) {   /* rad = the radius the child has set, once the build step is over (the free round fits its sheet to that arc) */
  var ss = r.free ? (rad ? [rad] : [2, 2.5, 3, 3.5, 4, 4.5, 5, 5.5]) : [r.s], b = r.b, xs = [0, b], ys = [0], a;
  if (r.guided) xs.push(b + 1.5);
  if (r.ext) { xs.push(-1.5 * Math.cos(r.th * D2R)); ys.push(-1.5 * Math.sin(r.th * D2R)); }
  ss.forEach(function (s) {
    for (a = PHI1; a <= r.p0; a += 4) { xs.push(b + s * Math.cos(a * D2R)); ys.push(s * Math.sin(a * D2R)); }
    var c = crossPts(b, r.th, s); c.on.concat(c.behind).forEach(function (q) { xs.push(q.p[0]); ys.push(q.p[1]); });
  });
  return { x0: Math.min.apply(null, xs), x1: Math.max.apply(null, xs), y0: Math.min.apply(null, ys), y1: Math.max.apply(null, ys) };
}
function mkFrame(r, bw, bh, rail, ruler, rad) {
  var f = frameOf(r, rad), sx = 44, sy = 44, pw = 170, sw = bw - 88 - (rail ? pw + 24 : 0), sh = bh - 88, padL = 52, padR = 52, padT = 40, padB = ruler ? 126 : 96;   /* the build step keeps room under the base for the ruler and the pencil's start */
  var wc = f.x1 - f.x0, hc = f.y1 - f.y0, k = Math.min(110, (sw - padL - padR) / wc, (sh - padT - padB) / hc), sg = r.flip ? -1 : 1;
  var left = sx + padL + ((sw - padL - padR) - wc * k) / 2, top = sy + padT + ((sh - padT - padB) - hc * k) / 2;
  var F = { k: k, sx: sx, sy: sy, sw: sw, sh: sh, sg: sg, px: bw - 40 - pw, pw: pw, lim: { L: sx + 16, R: sx + sw - 16, T: sy + 16, B: sy + sh - 16 } };
  F.ox = sg > 0 ? left - f.x0 * k : left + f.x1 * k; F.oy = top + f.y1 * k;
  F.p = function (xc, yc) { return [F.ox + sg * k * xc, F.oy - k * yc]; };
  F.toL = function (x, y) { return [sg * (x - F.ox) / k, (F.oy - y) / k]; };
  F.dir = function (a) { return dir3(sg, a); };
  return F;
}
function arcPts(F, cx, s, a0, a1) {
  var pts = [], n = Math.max(2, Math.ceil(Math.abs(a0 - a1) / 2)), i, a; for (i = 0; i <= n; i++) { a = a0 + (a1 - a0) * i / n; pts.push(F.p(cx + s * Math.cos(a * D2R), s * Math.sin(a * D2R))); } return pts;
}
function clampBox(p, lim, hw, hh) { return [clampN(p[0], lim.L + hw, lim.R - hw), clampN(p[1], lim.T + hh, lim.B - hh)]; }

/* ---- the builder's actions: every value is set by dragging a handle on the figure ---- */
function fresh() { if (S.pill.kind === "good" || S.pill.kind === "info") say(stageSay()); }   /* the praise for the step before gives way to this step's instruction on the first action */
function setBase(v) { var r = roundOf(), w = S.w; v = clampN(Math.round(v), 2, r.b + 1); if (v !== w.base) { w.base = v; sfx.tick(); } }   /* 1 cm steps; the base is taken as set when the finger lets go on the length asked for */
function setAng(r, w, v) { v = clampN(Math.round(v / 5) * 5, 5, 85); if (v !== w.ang) { w.ang = v; sfx.tick(); } }   /* the textbook's 5 degrees */
function setPen(r, w, x, y) {   /* swing: the pencil follows the finger round Q; the ink reaches exactly as far as the pencil, so dragging back rubs it out */
  var p = CG.toL(x, y), a = Math.atan2(p[1], p[0] - w.base) / D2R;
  if (a < -84) a += 360;
  a = clampN(a, PHI1, r.p0); if (a >= r.p0 - 4) a = r.p0; else if (a <= PHI1 + 3) a = PHI1;
  w.pen = a; w.lo = a;
  if (a <= PHI1 + 1) { if (!w.said) { w.said = 1; say(tr("mArcDone"), "info"); } }
  else if (w.said) { w.said = 0; say(stageSay()); }
}
function penDrag(r, w, x, y) {   /* one pencil, two gestures: along its own leg (in or out) opens the compass; across it (round Q) swings it */
  var p = CG.toL(x, y), u = [Math.cos(w.pen * D2R), Math.sin(w.pen * D2R)];
  if (!w.pm) {
    var q = CG.toL(w.d0[0], w.d0[1]), d = [p[0] - q[0], p[1] - q[1]];
    if (Math.hypot(d[0], d[1]) * CG.k < 14) return;
    w.pm = Math.abs(dotP(d, u)) > Math.abs(d[1] * u[0] - d[0] * u[1]) ? "rad" : "swing";
  }
  if (w.pm === "rad") { var bd = radBounds(r), st = radStep(r), nr = clampN(Math.round(dotP([p[0] - w.base, p[1]], u) / st) * st, bd[0], bd[1]); if (nr !== w.rad) { w.rad = nr; sfx.tick(); } }
  else setPen(r, w, x, y);
}
function dragBuild(r, w, x, y) {
  var p = CG.toL(x, y);
  if (w.drag === "ray") setAng(r, w, Math.atan2(p[1], p[0]) / D2R);
  else if (w.drag === "pen") penDrag(r, w, x, y);
  else if (w.drag === "base") setBase(p[0]);
}
function dropBead(r, w, n, x, y) {   /* a point is let go at (x, y): it snaps to a meeting point within SNAP units, else it returns to the tray and says why */
  var F = CG, pl = F.toL(x, y), k = F.k, cr = crossPts(w.base, w.ang, w.rad), best = null, bd = 1e9, other = n === "R" ? "S" : "R";
  if (x > F.sx + F.sw - 6) return;
  cr.on.forEach(function (q) { var d = dist(pl, q.p) * k; if (d < bd) { bd = d; best = q; } });
  if (best && bd <= SNAP) {
    if (w.bd[other] && dist(w.bd[other], best.p) < 0.05) { softMiss(tr("mTaken")); return; }
    w.bd[n] = best.p.slice(); sfx.pop(); say(tr("mPlaced", { n: n }), "good"); return;
  }
  var bh = cr.behind[0]; if (bh && dist(pl, bh.p) * k <= SNAP) { softMiss(tr("mBehind")); return; }
  var th = w.ang * D2R, u = [Math.cos(th), Math.sin(th)], t = pl[0] * u[0] + pl[1] * u[1], dRay = t > 0 ? Math.abs(pl[1] * u[0] - pl[0] * u[1]) * k : 1e9;
  var v = [pl[0] - w.base, pl[1]], phi = Math.atan2(v[1], v[0]) / D2R; if (phi < 0) phi += 360;
  var onArc = Math.abs(Math.hypot(v[0], v[1]) - w.rad) * k <= 34 && phi >= PHI1 && phi <= r.p0;
  softMiss(tr(dRay <= 34 ? "mRayOnly" : onArc ? "mArcOnly" : "mAway"));
}
function tapPlace(r, w, x, y) { var n = !w.bd.R ? "R" : !w.bd.S ? "S" : ""; if (n) dropBead(r, w, n, x, y); }

/* ---- drawing ---- */
function tokenAt(g, p, n, rad) {   /* a lettered point token (the thing the child drags) */
  var col = n === "R" ? TEAL : AMB;
  el("circle", { cx: p[0], cy: p[1], r: rad + 4, fill: "#fff", "fill-opacity": 0.95 }, g);
  el("circle", { cx: p[0], cy: p[1], r: rad, fill: col, stroke: "#fff", "stroke-width": 3 }, g);
  txt(g, n, p[0], p[1] + T.label * 0.35, { size: "label", anchor: "middle", fill: "#fff" });
}
var CHIPR = [];   /* the boxes of the chips drawn so far on this sheet, so a point's letter can keep clear of them */
function dimChip(g, p, text, col, dk, lim) { var hw = measure(text, T.micro) / 2 + 17, q = clampBox(p, lim, hw, 24); chip(g, q[0], q[1], text, { size: "micro", stroke: col, ink: dk || C.ink }); CHIPR.push([q[0] - hw, q[1] - 24, q[0] + hw, q[1] + 24]); }
function labelSpot(X, lim, first) {   /* where the letter of a point goes: the first place round it that no chip covers */
  var tries = [first, [0, -42], [-46, -34], [46, -34], [-52, 6], [52, 6], [0, 50]], i, j, q, c, bad;
  for (i = 0; i < tries.length; i++) {
    q = clampBox([X[0] + tries[i][0], X[1] + tries[i][1]], lim, 16, 24); bad = false;
    for (j = 0; j < CHIPR.length; j++) { c = CHIPR[j]; if (q[0] + 18 > c[0] - 4 && q[0] - 18 < c[2] + 4 && q[1] + 22 > c[1] - 4 && q[1] - 22 < c[3] + 4) { bad = true; break; } }
    if (!bad) return q;
  }
  return clampBox([X[0] + first[0], X[1] + first[1]], lim, 16, 24);
}
function sideChip(g, a, b, c, t, text, col, dk, lim) {   /* a length chip beside side a-b, on the side away from c, clear of the side whatever its slope */
  var n = normalOut(a, b, c), hw = measure(text, T.micro) / 2 + 17, off = Math.abs(n[0]) > 0.75 ? 0 : 24 + 18 + Math.abs(n[0]) * hw;   /* a steep side: the chip sits on it */
  dimChip(g, addP(lerpP(a, b, t), mulP(n, off)), text, col, dk, lim);
}
function normalOut(a, b, c) {   /* the unit normal of side a-b pointing away from the point c */
  var u = unitP(subP(b, a)), n = [-u[1], u[0]], m = midP(a, b); return dotP(n, subP(m, c)) < 0 ? mulP(n, -1) : n;
}
function ptBody(hg, c, text, col, arrows) {   /* the value pill of a handle: the child's OWN value, filled so it reads as something to grab; arrows = it slides left and right */
  var w = Math.max(108, measure(text, T.micro) + 44);
  el("rect", { x: c[0] - w / 2, y: c[1] - 27, width: w, height: 54, rx: 27, fill: col, stroke: "#fff", "stroke-width": 4 }, hg);
  txt(hg, text, c[0], c[1] + 11, { size: "micro", anchor: "middle", fill: "#fff" });
  if (arrows) [-1, 1].forEach(function (d) { var x = c[0] + d * (w / 2 + 16); el("path", { d: "M" + (x - d * 7) + " " + (c[1] - 13) + " L" + (x + d * 7) + " " + c[1] + " L" + (x - d * 7) + " " + (c[1] + 13) + " Z", fill: col, stroke: "#fff", "stroke-width": 2, "stroke-linejoin": "round" }, hg); });
  return w;
}
function ptPill(g, name, p, text, col, lim, arrows) {   /* a drag handle that is a pill (drawn LAST so nothing sits on the press); hit area 104 units */
  var w = Math.max(108, measure(text, T.micro) + 44) + (arrows ? 46 : 0), q = clampBox(p, lim, w / 2, 27), hg = grp(g, { "data-drag": name });
  el("circle", { cx: q[0], cy: q[1], r: 52, fill: "transparent" }, hg); ptBody(hg, q, text, col, arrows); return q;
}
function drawAct(g, bw, bh, r, w, id) {
  var build = id === "build", place = id === "place", pickV = isPick(id), F = mkFrame(r, bw, bh, place, build, build ? 0 : w.rad), k, i, b = w.base, th = w.ang, s = w.rad;
  CG = F; k = F.k; CHIPR = [];
  var Ps = F.p(0, 0), Qs = F.p(b, 0), cr = crossPts(b, th, s), n = cr.on.length, pl = placed(w), sg = F.sg, dr = F.dir(th);
  var colOf = { R: [TEAL, TEALP, TEALD], S: [AMB, AMBP, AMBD] };
  paperSheet(g, F.sx, F.sy, F.sw, F.sh);
  if (build && !w.baseOk) rulerDraw(g, { x: Ps[0], y: Ps[1], ang: 0, cm: Math.floor((F.sx + F.sw - 40 - Ps[0]) / k), k: k, w: 70, op: 0.92 });
  if (!build) pl.forEach(function (o) { el("path", { d: pathOf([Ps, Qs, F.p(o.p[0], o.p[1])]), fill: colOf[o.n][0], "fill-opacity": 0.16 }, g); });
  /* the line, the ray, the dotted part behind P */
  if (w.baseOk && r.ext) { var ba = angOf([0, 0], mulP(dr, -1)), len = Math.min(1.5 * k, roomAlong(Ps, ba, F.lim) - 8); gline(g, Ps, addP(Ps, mulP(dr, -len)), GREYL, 5, "3 12"); }
  gline(g, Ps, Qs, INK, 8);
  if (w.baseOk) { var room = roomAlong(Ps, angOf([0, 0], dr), F.lim), endR = addP(Ps, mulP(dr, Math.max(room, 40))); gline(g, Ps, endR, C.purple, 6); }
  /* the arc already inked */
  if (w.baseOk && w.lo < r.p0 - 0.5) el("path", { d: pathOf(arcPts(F, b, s, r.p0, w.lo), true), fill: "none", stroke: INK, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  /* the compass, while the arc is built (under the labels, so a leg never hides a number) */
  var geo = { P: Ps, Q: Qs, k: k, sg: sg };
  if (build && w.baseOk) {
    var pen = F.p(b + s * Math.cos(w.pen * D2R), s * Math.sin(w.pen * D2R)), hg = hingeFor(Qs, pen, Ps, F.lim);
    compassDraw(g, Qs, pen, { leg: hg.leg, hgt: hg.hgt, up: hg.up }); geo.pen = pen;
  }
  /* triangle sides to the placed points */
  pl.forEach(function (o) {
    var X = F.p(o.p[0], o.p[1]), cc = colOf[o.n];
    el("path", { d: pathOf([Ps, X, Qs]), fill: "none", stroke: cc[0], "stroke-width": o.n === "R" ? 9 : 5, "stroke-linejoin": "round", "stroke-linecap": "round", opacity: 0.95 }, g);
    equalTicks(g, Qs, X, 2, cc[2]);
  });
  /* the angle at P (its number rides on the ray handle while the ray is being turned) */
  if (w.baseOk) {
    var ra = Math.min(96, 1.4 * k), ap = [], a; for (a = 0; a <= th; a += 2) ap.push(addP(Ps, mulP(F.dir(a), ra))); ap.push(addP(Ps, mulP(F.dir(th), ra)));
    el("path", { d: pathOf(ap, true), fill: "none", stroke: C.purple, "stroke-width": 4 }, g);
    if (!build) { var ac = clampBox(addP(Ps, mulP(F.dir(th / 2), ra + 56)), F.lim, 50, 24); chip(g, ac[0], ac[1], th + "°", { size: "micro", minw: 92, stroke: C.purple }); CHIPR.push([ac[0] - 50, ac[1] - 24, ac[0] + 50, ac[1] + 24]); }
  }
  /* the base length */
  if (w.baseOk) dimChip(g, [Ps[0] + (Qs[0] - Ps[0]) * 0.66, Ps[1] + (build ? 80 : 58)], cmS(b), C.hair, C.ink, F.lim);
  /* the pencil's own measurements in the places the explanation needs them */
  if (pickV) {
    if (n === 0) {   /* the arc misses: Q is farther from the ray than the arc reaches */
      var foot = F.p(b * Math.cos(th * D2R) * Math.cos(th * D2R), b * Math.cos(th * D2R) * Math.sin(th * D2R)), hh = hOf(r);
      gline(g, Qs, foot, C.coralDark, 5, "4 10"); rightAngleMark(g, foot, Qs, addP(foot, mulP(dr, 40)), 26, C.coralDark);
      dimChip(g, addP(lerpP(Qs, foot, 0.62), [-sg * 62, 0]), cmS(hh), C.coralDark, C.coralDark, F.lim);
      var rp = F.p(b + s * Math.cos(100 * D2R), s * Math.sin(100 * D2R)); gline(g, Qs, rp, INK, 5, "4 10"); dimChip(g, addP(lerpP(Qs, rp, 0.5), [sg * 62, 0]), cmS(s), INK, INK, F.lim);
    }
    if (n === 1 && cr.behind.length) { var gp = F.p(cr.behind[0].p[0], cr.behind[0].p[1]); el("circle", { cx: gp[0], cy: gp[1], r: 17, fill: "#fff", stroke: GREYL, "stroke-width": 5, "stroke-dasharray": "3 6" }, g); }
  }
  /* points: P, Q and the placed R / S */
  var yl = (build && r.guided && !w.baseOk) ? -34 : 46;
  pointDot(g, Ps, "P", { dx: sg > 0 && !r.ext ? -36 : 14, dy: yl, size: "label" });   /* with the dotted line behind P, the letter goes to the other side of it */
  if (w.baseOk || !build) pointDot(g, Qs, "Q", { dx: sg > 0 ? 14 : -36, dy: yl, size: "label" });
  if (pl.length) { var far = pl[0]; pl.forEach(function (o) { if (dist([0, 0], o.p) > dist([0, 0], far.p)) far = o; }); sideChip(g, Qs, F.p(far.p[0], far.p[1]), Ps, 0.5, cmS(w.rad), colOf[far.n][0], colOf[far.n][2], F.lim); }
  pl.forEach(function (o) {
    var X = F.p(o.p[0], o.p[1]), nv = [-dr[1], dr[0]]; if (nv[1] > 0) nv = mulP(nv, -1);
    pointDot(g, X, "", { r: 13, fill: colOf[o.n][0] });
    var q = labelSpot(X, F.lim, mulP(nv, 40)); txt(g, o.n, q[0], q[1] + 11, { size: "label", anchor: "middle", fill: colOf[o.n][2] }).setAttribute("stroke", "#fff");
    var tt = g.lastChild; tt.setAttribute("stroke-width", 7); tt.setAttribute("paint-order", "stroke"); tt.setAttribute("stroke-linejoin", "round");
  });
  /* handles go LAST */
  if (build && w.baseOk && !S.closed) {
    var rm = roomAlong(Ps, angOf([0, 0], dr), F.lim), ra2 = Math.min(96, 1.4 * k), cand = [Math.max(rm - 66, 70), ra2 + 76, (ra2 + 76 + Math.max(rm - 66, 70)) / 2], xs = cr.on.map(function (q) { return F.p(q.p[0], q.p[1]); });
    var best = 0, bestD = -1, order = [RAYC, 0, 1, 2], oi;   /* the number pill sits where it does not cover a meeting point (it keeps its place unless one comes under it) */
    for (oi = 0; oi < 4; oi++) { var hp = addP(Ps, mulP(dr, cand[order[oi]])), md = xs.reduce(function (m, q) { return Math.min(m, dist(hp, q)); }, 1e9); if (md > 100) { best = order[oi]; bestD = 1e9; break; } if (md > bestD) { bestD = md; best = order[oi]; } }
    RAYC = best; var hd = addP(Ps, mulP(dr, cand[best]));
    geo.ray = ptPill(g, "ray", hd, th + "°", C.purple, F.lim);
    var tip = geo.pen, pu = unitP(subP(tip, Qs)), pg = grp(g, { "data-drag": "pen" });   /* the pill rides outside the tip so the end of the ink stays in view; the tip itself is grabbable too */
    el("circle", { cx: tip[0], cy: tip[1], r: 52, fill: "transparent" }, pg);
    ptBody(pg, clampBox(addP(tip, mulP(pu, 62)), F.lim, Math.max(108, measure(cmS(s), T.micro) + 44) / 2 + (w.lo >= r.p0 - 0.5 ? 23 : 0), 27), cmS(s), C.accent, w.lo >= r.p0 - 0.5);   /* arrows while nothing is inked: it slides to open the compass */
    geo.pen = tip;
  }
  if (build && !w.baseOk && !S.closed) {
    var bhd = grp(g, { "data-drag": "base" }), qc = clampBox([Qs[0], Qs[1] - 74], F.lim, 130, 27);
    el("circle", { cx: Qs[0], cy: Qs[1], r: 52, fill: "transparent" }, bhd);
    el("circle", { cx: Qs[0], cy: Qs[1], r: 24, fill: C.accent, stroke: "#fff", "stroke-width": 4 }, bhd); el("circle", { cx: Qs[0], cy: Qs[1], r: 8, fill: "#fff" }, bhd);
    ptBody(bhd, qc, lenS("PQ", b), C.accent, true);
    geo.base = Qs;
  }
  /* the tray: a slim rail with the two points to drag out of it (no buttons; a point dragged back to the rail is taken off the sheet) */
  if (place) {
    var px = F.px, y = F.sy, toks = [];
    ["R", "S"].forEach(function (nm, j) {
      var sy0 = y + j * (TOUCH + 10), cc = colOf[nm], c0 = [px + F.pw / 2, sy0 + TOUCH / 2], here = !w.bd[nm] && w.drag !== nm;
      el("rect", { x: px, y: sy0, width: F.pw, height: TOUCH, rx: 24, fill: here ? "#fff" : cc[1], stroke: cc[0], "stroke-width": 3, "stroke-dasharray": here ? "10 8" : null }, g);
      if (w.bd[nm]) txt(g, nm, c0[0], c0[1] + T.label * 0.35, { size: "label", anchor: "middle", fill: cc[2] });
      else el("circle", { cx: c0[0], cy: c0[1], r: 30, fill: "none", stroke: cc[0], "stroke-width": 3, "stroke-dasharray": "3 8" }, g);
      toks.push({ nm: nm, c0: c0, here: here });
    });
    geo.tray = {};
    toks.forEach(function (t) { geo.tray[t.nm] = t.c0; });
    /* tokens last: the tray ones (when still there), the placed ones (re-grab) and the one in the hand */
    toks.forEach(function (t) { if (t.here && !S.closed) { var hg2 = grp(g, { "data-drag": t.nm }); el("circle", { cx: t.c0[0], cy: t.c0[1], r: 52, fill: "transparent" }, hg2); tokenAt(hg2, t.c0, t.nm, 30); } });
    pl.forEach(function (o) { if (!S.closed) { var X = F.p(o.p[0], o.p[1]), hg3 = grp(g, { "data-drag": o.n }); el("circle", { cx: X[0], cy: X[1], r: 52, fill: "transparent" }, hg3); } });
    if (w.drag) { var hg4 = grp(g, { "pointer-events": "none" }); tokenAt(hg4, [w.dx, w.dy], w.drag, 30); }
  }
  geo.cross = cr.on.map(function (q) { return F.p(q.p[0], q.p[1]); });
  F.geo = geo;
}
function drawCompare(g, bw, bh, r, w) {
  var b = w.base, th = w.ang, sg = r.flip ? -1 : 1, Rp = w.bd.R, Sp = w.bd.S, cw = (bw - 88 - 24) / 2, cy = 44, ch = bh - 88;
  var xmin = Math.min(0, Rp[0], Sp[0]), xmax = Math.max(b, Rp[0], Sp[0]), ymax = Math.max(Rp[1], Sp[1]), padx = 64, padT = 62, padB = 72;
  var k = Math.min((cw - 2 * padx) / (xmax - xmin), (ch - padT - padB) / ymax, 80), u = ease((now() - w.cmpAt) / 650), tog = w.cdrag != null ? w.cdrag : w.cfrom + (w.cmp - w.cfrom) * u, hand = null, hpoly = null;
  if (w.cmpAt && now() - w.cmpAt < 700) tween(120);
  var cols = [{ n: "R", p: Rp, col: TEAL, dk: TEALD }, { n: "S", p: Sp, col: AMB, dk: AMBD }];
  function origin(ci) {
    var cx0 = 44 + ci * (cw + 24), left = cx0 + padx + ((cw - 2 * padx) - (xmax - xmin) * k) / 2;
    return [sg > 0 ? left - xmin * k : left + xmax * k, cy + ch - padB];
  }
  function mp(o) { return function (x, y) { return [o[0] + sg * k * x, o[1] - k * y]; }; }
  var o0 = origin(0), o1 = origin(1), dx = (o0[0] - o1[0]) * tog, dy = (o0[1] - o1[1]) * tog;
  cols.forEach(function (c, ci) {
    var cx0 = 44 + ci * (cw + 24), tw = measure("PQ" + c.n, T.label), aw = measure("∠P = " + th + "°", T.micro) + 34, hx = sg > 0 ? cx0 + 22 : cx0 + cw - 22 - (tw + 22 + aw);   /* the header sits over the side the apex is NOT on */
    paperSheet(g, cx0, cy, cw, ch);
    txt(g, "PQ" + c.n, hx, cy + 46, { size: "label", fill: c.dk });
    chip(g, hx + tw + 22 + aw / 2, cy + 34, "∠P = " + th + "°", { size: "micro", stroke: C.purple });
  });
  [1, 0].forEach(function (ci) {   /* PQS first, so when it is laid over PQR the lengths on PQR stay readable on top */
    CHIPR = []; var c = cols[ci], cx1 = 44 + ci * (cw + 24), lim = { L: cx1 + 8, R: cx1 + cw - 8, T: cy + 8, B: cy + ch - 8 }, o = ci === 0 ? o0 : [o1[0] + dx, o1[1] + dy], m = mp(o), Pp = m(0, 0), Qp = m(b, 0), Xp = m(c.p[0], c.p[1]), cen = [(Pp[0] + Qp[0] + Xp[0]) / 3, (Pp[1] + Qp[1] + Xp[1]) / 3];
    if (ci === 1 && tog > 0.5) el("path", { d: pathOf([mp(o1)(0, 0), mp(o1)(b, 0), mp(o1)(c.p[0], c.p[1])]), fill: "none", stroke: GREYL, "stroke-width": 4, "stroke-dasharray": "10 10", "stroke-linejoin": "round" }, g);
    if (ci === 1 && tog > 0.97) el("path", { d: pathOf([mp(o0)(b, 0), mp(o0)(Rp[0], Rp[1]), mp(o0)(Sp[0], Sp[1])]), fill: C.coral, "fill-opacity": 0.5, stroke: C.coralDark, "stroke-width": 3, "stroke-dasharray": "8 8" }, g);
    el("path", { d: pathOf([Pp, Qp, Xp]), fill: c.col, "fill-opacity": ci === 1 && tog > 0.05 ? 0.12 : 0.22, stroke: c.col, "stroke-width": ci === 1 && tog > 0.05 ? 5 : 7, "stroke-linejoin": "round" }, g);
    if (ci === 1) { hand = Xp; hpoly = [Pp, Qp, Xp]; }   /* the triangle that moves: grab it anywhere, the ring marks its top corner */
    if (ci === 1 && tog > 0.05) return;
    var ra = Math.min(50, 1.0 * k), ap = [], a; for (a = 0; a <= th; a += 3) ap.push(addP(Pp, mulP(dir3(sg, a), ra))); ap.push(addP(Pp, mulP(dir3(sg, th), ra)));
    el("path", { d: pathOf(ap, true), fill: "none", stroke: C.purple, "stroke-width": 4 }, g);
    [[Pp, Qp, b], [Qp, Xp, w.rad], [Pp, Xp, dist([0, 0], c.p)]].forEach(function (sd) { sideChip(g, sd[0], sd[1], cen, 0.5, cmS(sd[2]), c.col, c.dk, lim); });
    pointDot(g, Pp, "P", { dx: sg > 0 ? -36 : 14, dy: 46, size: "label" }); pointDot(g, Qp, "Q", { dx: sg > 0 ? 14 : -36, dy: 46, size: "label" });
    var lp = labelSpot(Xp, lim, [0, -42]);
    pointDot(g, Xp, "", { r: 13, fill: c.col }); txt(g, c.n, lp[0], lp[1] + 11, { size: "label", anchor: "middle", fill: c.dk });
  });
  if (!S.closed) {   /* the moving triangle is the handle: drag PQS onto PQR (and back) */
    var hg = grp(g, { "data-drag": "cmp" });
    el("path", { d: pathOf(hpoly), fill: "#fff", "fill-opacity": 0.01, "pointer-events": "all" }, hg);
    el("circle", { cx: hand[0], cy: hand[1], r: 56, fill: "transparent" }, hg);
    el("circle", { cx: hand[0], cy: hand[1], r: 26, fill: "none", stroke: "#5B6475", "stroke-width": 5, "stroke-dasharray": "2 9", "stroke-linecap": "round", "pointer-events": "none" }, hg);
  }
  CG = { cmp: 1, tog: tog, V: [o0[0] - o1[0], o0[1] - o1[1]], geo: { hand: hand, V: [o0[0] - o1[0], o0[1] - o1[1]], tog: tog } };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    RAYC = 0;
    return { base: r.guided ? 3 : r.b, baseOk: r.guided ? 0 : 1, ang: r.th >= 55 ? 30 : 65, rad: r.free ? 2 : (r.s >= 3 ? r.s - 1 : r.s + 1), pen: r.p0, lo: r.p0, drag: "", pm: "", d0: [0, 0], said: 0,
      bd: { R: null, S: null }, dx: 0, dy: 0, cmp: 0, cfrom: 0, cmpAt: 0, cdrag: null, c0: 0, c1: [0, 0] };
  },
  task: function (r, id, w) {
    if (id === "build") return !w.baseOk ? tr("tBase", { b: r.b }) : r.free ? tr("tBuildFree", { b: r.b, a: r.th }) : tr("tBuild", { a: r.th, s: fmt(r.s) });
    if (id === "place") return tr(r.guided ? "tPlace2" : "tPlaceAny");
    return tr(PKD[pkOf(r, id)].q);
  },
  say: function (r, id, w) { return id === "build" ? (w.baseOk ? tr("sayBuild") : tr("sayBase", { b: r.b })) : id === "place" ? tr(r.guided ? "sayPlace" : "sayPlaceAny") : tr(w.bd.R && w.bd.S ? "sayLay" : "sayPick"); },
  onChoose: function () { fresh(); },   /* the praise of the step before gives way as soon as the child picks */
  ready: function (r, id, w) {
    if (id === "build") return !!w.baseOk && w.lo <= PHI1 + 2;
    if (id === "place") return placed(w).length >= 1;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "build") {
      if (w.base !== r.b) return { kind: "base", a: fmt(w.base) };
      if (w.ang !== r.th) return { kind: "ang", a: w.ang };
      if (r.free) { var nn = crossPts(r.b, r.th, w.rad).on.length; return nn === 2 ? null : { kind: "cnt", n: nn }; }
      return w.rad === r.s ? null : { kind: "rad", a: fmt(w.rad) };
    }
    var c = crossPts(r.b, r.th, sOf(r, w)).on, got = placed(w), used = {}, j, ok;
    if (got.length < c.length) return { kind: "less" };
    if (got.length > c.length) return { kind: "bad" };
    for (var gi = 0; gi < got.length; gi++) {
      ok = false; for (j = 0; j < c.length; j++) if (!used[j] && dist(got[gi].p, c[j].p) < 0.3) { used[j] = 1; ok = true; break; }
      if (!ok) return { kind: "bad" };
    }
    return null;
  },
  reveal: function (r, id, w) { this.solve(r, id, w); },
  solve: function (r, id, w) {
    if (id === "build") { w.base = r.b; w.baseOk = 1; w.ang = r.th; w.rad = r.free ? 4 : r.s; w.pen = PHI1; w.lo = PHI1; w.drag = ""; w.said = 1; }
    if (id === "place") { var c = crossPts(r.b, r.th, sOf(r, w)).on; w.bd = { R: c[0].p.slice(), S: c[1] ? c[1].p.slice() : null }; w.drag = ""; }
  },
  wrong: function (r, id, w) {
    if (id === "build") {
      w.base = r.b; w.baseOk = 1; w.pen = PHI1; w.lo = PHI1; w.drag = "";
      if (r.free) { w.ang = r.th; w.rad = 2; } else { w.ang = r.th + 7; w.rad = r.s; }
    }
    if (id === "place") { var cc = crossPts(r.b, r.th, sOf(r, w)), bad = cc.behind[0] ? cc.behind[0].p.slice() : [cc.on[0].p[0] + 1.5, cc.on[0].p[1]]; w.bd = cc.on.length >= 2 ? { R: cc.on[0].p.slice(), S: null } : { R: bad, S: null }; w.drag = ""; }
  },
  pick: function (r, id) {
    var k = pkOf(r, id), d = PKD[k], keys = d.opts.slice(), rot = d.fixed ? 0 : (S.i + (id === "pick2" ? 1 : 0)) % keys.length;
    keys = keys.slice(rot).concat(keys.slice(0, rot));
    return { opts: keys.map(function (o) { return tr(o); }), ans: tr(pkAns(r, k, S.w)) };
  },
  truth: function (r) { return tr(pkAns(r, r.pk[r.pk.length - 1], S.w)); },
  msg: function (r, id, kind, j) {
    if (id === "build") {
      if (kind === "right") return tr(r.steps[1] === "place" ? "rBuild" : "rBuild2"); if (kind === "ans") return tr("ansBuild");
      if (j.kind === "ang") return tr("missAng", { a: j.a, t: r.th }); if (j.kind === "rad") return tr("missRad", { a: j.a, t: fmt(r.s) });
      if (j.kind === "cnt") return tr(j.n === 0 ? "missCnt0" : "missCnt1"); return tr("mBaseOff", { a: j.a, b: r.b });
    }
    if (id === "place") {
      if (kind === "right") return tr("rPlaceOk"); if (kind === "ans") return tr("ansPlace");
      return tr(j.kind === "less" ? "missLess" : "missBad");
    }
    var k = pkOf(r, id);
    if (kind === "ans") return tr("ansPick"); if (kind === "miss") return tr("missPick");
    return k === "cong" ? tr("rCong") : k === "diff" ? tr("rDiff") : k === "angle" ? tr("rAngle") : k === "why" ? tr("rWhy", { s: fmt(r.s), h: fmt(hOf(r)) }) : k === "always" ? tr("rAlways") :
      tr(crossPts(r.b, r.th, sOf(r, S.w)).on.length ? "rCount1" : "rCount0");
  },
  hints: function (r, id, w) {
    if (id === "build") return r.guided && !w.baseOk ? [tr("hB1"), tr("hB2"), tr("hB3", { b: r.b })] : r.free ? [tr("hF1"), tr("hF2"), tr("hF3")] : [tr("hA1"), tr("hA2", { a: r.th, s: fmt(r.s) }), tr("hA3")];
    if (id === "place") return r.guided ? [tr("hP1"), tr("hP2"), tr("hP3")] : [tr("hP1"), tr("hPa2"), tr("hPa3")];
    var k = pkOf(r, id), c = crossPts(r.b, r.th, sOf(r, w)).on, pr = w.bd.R ? dist([0, 0], w.bd.R) : (c[0] ? c[0].t : 0), ps = w.bd.S ? dist([0, 0], w.bd.S) : (c[1] ? c[1].t : 0);
    if (k === "cong") return [tr("hC1"), tr("hC2"), tr("hC3", { pr: fmt(pr), ps: fmt(ps) })];
    if (k === "diff") return [tr("hD1"), tr("hD2"), tr("hD3")];
    if (k === "angle") return [tr("hG1"), tr("hG2"), tr("hG3")];
    if (k === "count") return c.length ? [tr("hN1"), tr("hN2"), tr("hN3")] : [tr("hN4"), tr("hN5"), tr("hN6")];
    if (k === "why") return [tr("hW1", { h: fmt(hOf(r)) }), tr("hW2", { s: fmt(r.s) }), tr("hW3", { s: fmt(r.s), h: fmt(hOf(r)) })];
    return [tr("hY1"), tr("hY2"), tr("hY3")];
  },
  working: function (r) {
    var w = S.w, c = crossPts(r.b, r.th, sOf(r, w)).on;
    if (c.length === 2) return [tr("wk1", { b: r.b, a: r.th, s: fmt(sOf(r, w)) }), tr("wk2", { pr: fmt(w.bd.R ? dist([0, 0], w.bd.R) : c[0].t), ps: fmt(w.bd.S ? dist([0, 0], w.bd.S) : c[1].t) }), tr("wk3"), tr("wk4")];
    if (c.length === 1) return [tr("wkO1"), tr("wkO2"), tr("wkO3")];
    return [tr("wkN1", { h: fmt(hOf(r)) }), tr("wkN2", { s: fmt(r.s) }), tr("wkN3")];
  },
  snap: function (r, w, id) {
    var c = crossPts(r.b, r.th, sOf(r, w)).on;
    return { baseCm: w.base, angleDeg: w.ang, radiusCm: w.rad, arcDrawn: w.lo <= PHI1 + 1, meetingPoints: S.closed ? c.length : null, pointsPlaced: placed(w).map(function (o) { return o.n; }) };
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf();
    if (id === "build") {
      if (kind === "down") { if ((name === "ray" || name === "pen") && w.baseOk || name === "base" && !w.baseOk) { fresh(); w.drag = name; w.pm = ""; w.d0 = [x, y]; } }
      else if (kind === "move" && w.drag) dragBuild(r, w, x, y);
      else if (kind === "up" || kind === "cancel") { if (w.drag === "base" && w.base === r.b) { w.baseOk = 1; sfx.pop(); say(tr("mBase", { b: r.b }), "info"); } w.drag = ""; w.pm = ""; }
    } else if (id === "place") {
      if (kind === "down") { if (name === "R" || name === "S") { fresh(); w.drag = name; w.bd[name] = null; w.dx = x; w.dy = y; } }
      else if (kind === "move" && w.drag) { w.dx = x; w.dy = y; }
      else if (kind === "up" || kind === "cancel") {
        if (w.drag) { var nm = w.drag; w.drag = ""; if (kind === "up") dropBead(r, w, nm, x, y); }
        else if (kind === "up" && !moved && name === "") { fresh(); tapPlace(r, w, x, y); }
      }
    } else if (w.bd.R && w.bd.S && CG.cmp) {   /* the compare view: drag PQS onto PQR, and back */
      if (kind === "down") { if (name === "cmp") { fresh(); w.cdrag = CG.tog; w.c0 = CG.tog; w.c1 = [x, y]; } }
      else if (kind === "move" && w.cdrag != null) { var V = CG.V; w.cdrag = clampN(w.c0 + ((x - w.c1[0]) * V[0] + (y - w.c1[1]) * V[1]) / (V[0] * V[0] + V[1] * V[1]), 0, 1); }
      else if (kind === "up" || kind === "cancel") {
        if (w.cdrag != null) { var v = w.cdrag; w.cdrag = null; w.cfrom = v; w.cmp = v > 0.5 ? 1 : 0; w.cmpAt = now(); tween(700); sfx.fold(); if (w.cmp) say(tr("mTog"), "info"); }
      }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (w.drag && !PG) w.drag = "";
    if (w.cdrag != null && !PG) w.cdrag = null;
    if (isPick(id) && w.bd.R && w.bd.S) drawCompare(g, bw, bh, r, w); else drawAct(g, bw, bh, r, w, id);
  },
  geo: function () { return CG.geo || CG; },   /* the handles' board positions, for a real-mouse check */
  pillKeys: {
    sayBase: { b: 6 }, sayLay: 0, sayBuild: 0, sayPlace: 0, sayPlaceAny: 0, sayPick: 0, mBase: { b: 6 }, mBaseOff: { a: 6.5, b: 6 }, mArcDone: 0, mPlaced: { n: "R" }, mTaken: 0, mAway: 0, mRayOnly: 0, mArcOnly: 0, mBehind: 0, mTog: 0,
    rBuild: 0, rBuild2: 0, rPlaceOk: 0, rCong: 0, rDiff: 0, rAngle: 0, rCount1: 0, rCount0: 0, rWhy: { s: 2.5, h: 3.2 }, rAlways: 0, missAng: { a: 85, t: 45 }, missRad: { a: 5.5, t: 4.5 }, missCnt0: 0, missCnt1: 0, missLess: 0, missBad: 0, missPick: 0,
    ansBuild: 0, ansPlace: 0, ansPick: 0, hB1: 0, hB2: 0, hB3: { b: 6 }, hA1: 0, hA2: { a: 45, s: 4.5 }, hA3: 0, hF1: 0, hF2: 0, hF3: 0, hP1: 0, hP2: 0, hP3: 0, hPa2: 0, hPa3: 0, hC1: 0, hC2: 0, hC3: { pr: 1.6, ps: 6.9 },
    hD1: 0, hD2: 0, hD3: 0, hG1: 0, hG2: 0, hG3: 0, hN1: 0, hN2: 0, hN3: 0, hN4: 0, hN5: 0, hN6: 0, hW1: { h: 3.2 }, hW2: { s: 2.5 }, hW3: { s: 2.5, h: 3.2 }, hY1: 0, hY2: 0, hY3: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "pull_them_apart" });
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
