// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch4_viral_newtools/class8_ch4_diagonal_lab.html ("Diagonal Lab", M5.S19.T19.C156.2D1; the HTML's own id was class8_ch4_diagonal_lab).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M5.S19.T19.C156.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const CSS = `
#vroot{overflow:hidden;position:absolute;inset:0;background:#fff;font-family:"Noto Sans Devanagari","Noto Sans Gujarati","Segoe UI",system-ui,Arial,sans-serif}
  #wrap{position:absolute;left:50%;top:50%;width:min(var(--bw),calc(var(--bh)*1.777778));height:min(calc(var(--bw)*.5625),var(--bh));transform:translate(-50%,-50%);background:#fff}
  #eng{position:absolute;display:block;margin:0;visibility:hidden;border-radius:26px;overflow:hidden;background:#F4B040;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:none;overscroll-behavior:none}
  #scene{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
  #ui{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;user-select:none;-webkit-user-select:none;touch-action:manipulation}
  #ui .btn,#ui [data-hit]{pointer-events:all}
  @media (min-width:1000px){}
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Diagonal Lab board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Diagonal Lab"></svg>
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
/* Diagonal Lab · M5.S19.T19.C156.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 4 Quadrilaterals.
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
var TOOL_ID = "M5.S19.T19.C156.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed || S.guide) return; R.lastAct = now(); clearPraise(); fn(e); invalidate(); }; }   /* an action on the board */
function clearPraise() { if (S && S.screen === "walk" && !S.closed && !S.guide && S.pill.kind === "good") say(stageSay()); }   /* the praise for the last step must not stay over the next one: the first action replaces it with this step's instruction */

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
function choose(v) { if (S.closed || !isPick(stepId())) return; clearPraise(); S.chosen = v; sfx.tick(); R.lastAct = now(); if (ENG.onChoose) ENG.onChoose(v); invalidate(); }   /* ENG.onChoose: an opt-in hook (a pick that submits itself) */
function hintLines() { return ENG.hints(roundOf(), stepId(), S.w); }
function askHint(auto) {
  if (S.screen !== "walk" || S.guide) return;
  if (S.closed) { if (!auto) { S.hintCard = !S.hintCard; R.lastAct = now(); invalidate(); } return; }   /* after the round: the ? opens the worked solution (the "why") - never before, it is the answer */
  var hs = hintLines(), i = S.i;
  if (!S.hintPaid[i]) { S.hintPaid[i] = true; S.points -= 50; }
  if (S.hintRung < hs.length) { say(hs[S.hintRung], "hint"); if (ENG.onHint) ENG.onHint(roundOf(), stepId(), S.w, S.hintRung); S.hintRung++; S.hintCard = false; }
  else if (!auto && hs.length) { say(hs[hs.length - 1], "hint"); }   /* the rungs are used up: the last one again, never the answer */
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
  R.lastAct = now(); clearPraise(); ENG.pointer("down", xy[0], xy[1], PG.name, false); invalidate();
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
    el("rect", { x: cx - 36, y: 819, width: 72, height: 72, fill: "transparent" }, dg);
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
var SAVE_KEY = "c8ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Diagonal Lab
// KEY: diagonal_lab
// PICS: hero_diagonal

/* NCERT Ganita Prakash Grade 8 ch 4 Quadrilaterals. Learning object: the DIAGONALS are the test for a family.
   Two segments AC and BD cross at O. The child reads the readouts (AC, BD, angle AOB) and the marks (ticks = equal halves, a small square = 90 degrees),
   answers, and only THEN three lights (bisect each other / equal in length / meet at right angles) and every family they guarantee are shown.
   The child turns, stretches and slides the diagonals; nothing sets a right angle for them. The outline is only ever the four ends joined in order. */
Object.assign(STR, {
  title: ["Diagonal Lab", "विकर्ण प्रयोगशाला", "વિકર્ણ પ્રયોગશાળા"],
  blurb: ["Move the diagonals. Watch the lights. Name the shape.", "विकर्ण हिलाओ। बत्तियाँ देखो। आकृति का नाम बताओ।", "વિકર્ણ ખસેડો. લાઇટ જુઓ. આકૃતિનું નામ કહો."],
  finishTitle: ["Diagonals tell us the shape", "विकर्ण आकृति का नाम बताते हैं", "વિકર્ણ આકૃતિનું નામ કહે છે"],
  /* the three lights */
  cBis: ["Bisect each other", "परस्पर समद्विभाजित", "એકબીજાને દુભાગે"],
  cEq: ["Equal in length", "लंबाई में बराबर", "લંબાઈમાં સમાન"],
  cPerp: ["Meet at right angles", "समकोण पर मिलते हैं", "કાટખૂણે મળે છે"],
  /* families */
  fam: ["Must be:", "ज़रूर है:", "ચોક્કસ છે:"],
  famNone: ["Only a quadrilateral. Missing: bisect each other.", "सिर्फ़ चतुर्भुज। कमी: परस्पर समद्विभाजित होना।", "ફક્ત ચતુષ્કોણ. ખૂટે છે: એકબીજાને દુભાગવું."],
  fSq: ["Square", "वर्ग", "ચોરસ"], fRect: ["Rectangle", "आयत", "લંબચોરસ"], fRhom: ["Rhombus", "समचतुर्भुज", "સમચતુષ્કોણ"], fPara: ["Parallelogram", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"],
  sideW: ["side", "भुजा", "બાજુ"],
  /* buttons */
  bJoin: ["Join the ends", "सिरे जोड़ो", "છેડા જોડો"],
  bShow: ["Show outline", "आकृति दिखाओ", "આકૃતિ બતાવો"], bHide: ["Hide outline", "आकृति छिपाओ", "આકૃતિ છુપાવો"],
  /* task cards */
  tPredict: ["The diagonals are equal and bisect each other. What shape will the ends make?", "विकर्ण बराबर हैं और एक-दूसरे को समद्विभाजित करते हैं। सिरों से कौन-सी आकृति बनेगी?", "વિકર્ણ સમાન છે અને એકબીજાને દુભાગે છે. છેડા જોડતાં કઈ આકૃતિ બનશે?"],
  tJoin: ["Join the ends A, B, C, D in order.", "सिरों A, B, C, D को क्रम से जोड़ो।", "છેડા A, B, C, D ક્રમમાં જોડો."],
  tOff: ["What do these diagonals NOT do?", "ये विकर्ण क्या नहीं करते?", "આ વિકર્ણ શું નથી કરતા?"],
  tTurn: ["Turn BD until the diagonals meet at right angles.", "BD को तब तक घुमाओ जब तक विकर्ण समकोण पर न मिलें।", "વિકર્ણ કાટખૂણે મળે ત્યાં સુધી BD ને ફેરવો."],
  tSq: ["Is a square also a rectangle?", "क्या वर्ग भी एक आयत है?", "શું ચોરસ પણ લંબચોરસ છે?"],
  tRhom: ["Build a rhombus that is not a square.", "ऐसा समचतुर्भुज बनाओ जो वर्ग न हो।", "ચોરસ ન હોય તેવો સમચતુષ્કોણ બનાવો."],
  tOffR: ["What do your rhombus diagonals NOT do?", "तुम्हारे समचतुर्भुज के विकर्ण क्या नहीं करते?", "તમારા સમચતુષ્કોણના વિકર્ણ શું નથી કરતા?"],
  tSlide: ["Slide O along a diagonal until both diagonals bisect each other.", "O को विकर्ण पर खिसकाओ, जब तक दोनों विकर्ण परस्पर समद्विभाजित न हों।", "O ને વિકર્ણ પર ખસેડો, જ્યાં સુધી બંને વિકર્ણ એકબીજાને દુભાગે નહીં."],
  tFam: ["Now they bisect each other but are not equal. What must the shape be?", "अब वे परस्पर समद्विभाजित हैं पर बराबर नहीं हैं। आकृति क्या होगी?", "હવે તેઓ એકબીજાને દુભાગે છે પણ સમાન નથી. આકૃતિ કઈ હશે?"],
  tSet: ["Make diagonals {a} and {b} that bisect each other at right angles.", "ऐसे विकर्ण {a} और {b} बनाओ जो समकोण पर परस्पर समद्विभाजित हों।", "{a} અને {b} ના વિકર્ણ બનાવો જે કાટખૂણે એકબીજાને દુભાગે."],
  tSide: ["How long is each side of this rhombus?", "इस समचतुर्भुज की हर भुजा कितनी लंबी है?", "આ સમચતુષ્કોણની દરેક બાજુ કેટલી લાંબી છે?"],
  tOther: ["A rhombus has side {s} and one diagonal {d}. How long is the other diagonal?", "समचतुर्भुज की भुजा {s} और एक विकर्ण {d} है। दूसरा विकर्ण कितना लंबा है?", "સમચતુષ્કોણની બાજુ {s} અને એક વિકર્ણ {d} છે. બીજો વિકર્ણ કેટલો લાંબો?"],
  tTest: ["Test it: drag A and C until side AB reads {s}.", "जाँचो: A और C को तब तक खींचो जब तक भुजा AB {s} न हो।", "ચકાસો: A અને C ને ત્યાં સુધી ખેંચો જ્યાં સુધી બાજુ AB {s} ન થાય."],
  /* answer options */
  oRect: ["Rectangle", "आयत", "લંબચોરસ"], oSqA: ["Always a square", "हमेशा वर्ग", "હંમેશા ચોરસ"], oRh: ["Rhombus", "समचतुर्भुज", "સમચતુષ્કોણ"],
  oYes: ["Yes, always", "हाँ, हमेशा", "હા, હંમેશા"], oNever: ["No, never", "नहीं, कभी नहीं", "ના, ક્યારેય નહીં"], oSome: ["Only sometimes", "कभी-कभी ही", "ક્યારેક જ"],
  /* what the pill says before the child acts */
  sayPredict: ["Read AC, BD and ∠AOB. Name the shape.", "AC, BD और ∠AOB पढ़ो। आकृति का नाम बताओ।", "AC, BD અને ∠AOB વાંચો. આકૃતિનું નામ કહો."],
  sayJoin: ["Press the button to join the ends.", "सिरे जोड़ने के लिए बटन दबाओ।", "છેડા જોડવા બટન દબાવો."],
  sayLook: ["Check AC, BD and ∠AOB.", "AC, BD और ∠AOB जाँचो।", "AC, BD અને ∠AOB તપાસો."],
  sayTurn: ["Drag B or D. Watch ∠AOB.", "B या D को खींचो। ∠AOB देखो।", "B અથવા D ખેંચો. ∠AOB જુઓ."],
  saySq: ["Think about the diagonals of a square.", "वर्ग के विकर्णों के बारे में सोचो।", "ચોરસના વિકર્ણ વિશે વિચારો."],
  sayBuild: ["Drag the ends and O.", "सिरों और O को खींचो।", "છેડા અને O ખેંચો."],
  saySlide: ["Drag O along a diagonal.", "O को विकर्ण पर खींचो।", "O ને વિકર્ણ પર ખેંચો."],
  sayFam: ["Use the diagonals to choose.", "विकर्णों से सोचकर चुनो।", "વિકર્ણ પરથી વિચારીને પસંદ કરો."],
  saySet: ["Drag A, B, C, D. Watch AC, BD, ∠AOB.", "A, B, C, D खींचो। AC, BD, ∠AOB देखो।", "A, B, C, D ખેંચો. AC, BD, ∠AOB જુઓ."],
  saySide: ["Use the two half diagonals.", "आधे विकर्णों का उपयोग करो।", "અડધા વિકર્ણ વાપરો."],
  sayOther: ["Think of the right triangle at O.", "O पर बने समकोण त्रिभुज को सोचो।", "O પરના કાટકોણ ત્રિકોણનો વિચાર કરો."],
  sayTest: ["Drag A and C. Watch AB.", "A और C को खींचो। AB देखो।", "A અને C ખેંચો. AB જુઓ."],
  /* refused actions */
  mLine: ["The diagonals cannot lie on one line.", "विकर्ण एक ही रेखा पर नहीं हो सकते।", "વિકર્ણ એક જ રેખા પર ન હોઈ શકે."],
  mOff: ["The crossing must stay on both diagonals.", "कटान बिंदु दोनों विकर्णों पर रहना चाहिए।", "છેદનબિંદુ બંને વિકર્ણ પર રહેવું જોઈએ."],
  mEdge: ["Keep all four ends on the page.", "चारों सिरे पन्ने पर रखो।", "ચારેય છેડા પાના પર રાખો."],
  /* right / miss / answer shown */
  rP: ["Yes! Equal and bisecting: a rectangle.", "हाँ! बराबर और समद्विभाजित: आयत।", "હા! સમાન અને દુભાગતા: લંબચોરસ."],
  missP: ["Not quite. Is ∠AOB 90°?", "ठीक नहीं। क्या ∠AOB 90° है?", "બરાબર નથી. શું ∠AOB 90° છે?"],
  ansP: ["It is a rectangle. Join the ends to see.", "यह आयत है। देखने के लिए सिरे जोड़ो।", "આ લંબચોરસ છે. જોવા છેડા જોડો."],
  rJoin: ["A rectangle, as the diagonals said.", "आयत बना, जैसा विकर्णों ने बताया।", "લંબચોરસ બન્યો, વિકર્ણે કહ્યું તેમ."],
  rOff: ["Yes. No right angle, so not a square.", "हाँ। समकोण नहीं, इसलिए वर्ग नहीं।", "હા. કાટખૂણો નથી, તેથી ચોરસ નથી."],
  missOff: ["These diagonals do that. Check again.", "ये विकर्ण ऐसा करते हैं। फिर जाँचो।", "આ વિકર્ણ એવું કરે છે. ફરી તપાસો."],
  ansOff: ["They do not meet at right angles.", "वे समकोण पर नहीं मिलते।", "તેઓ કાટખૂણે મળતા નથી."],
  rTurn: ["90°! Now the outline is a square.", "90°! अब आकृति वर्ग है।", "90°! હવે આકૃતિ ચોરસ છે."],
  missTurn: ["∠AOB is {x}°. Keep turning BD.", "∠AOB = {x}° है। BD को घुमाते रहो।", "∠AOB = {x}° છે. BD ફેરવતા રહો."],
  ansTurn: ["Here BD is turned to 90°.", "यह रहा: BD 90° पर घुमाया।", "આ રહ્યું: BD 90° પર ફેરવ્યો."],
  rSq: ["Yes! Every square is a rectangle.", "हाँ! हर वर्ग एक आयत है।", "હા! દરેક ચોરસ એક લંબચોરસ છે."],
  missSq: ["Are a square's diagonals equal? Bisecting?", "क्या वर्ग के विकर्ण बराबर और समद्विभाजित हैं?", "ચોરસના વિકર્ણ સમાન અને દુભાગતા છે?"],
  ansSq: ["Yes: its diagonals are equal and bisect.", "हाँ: विकर्ण बराबर और समद्विभाजित हैं।", "હા: વિકર્ણ સમાન છે અને દુભાગે છે."],
  rBuild: ["A rhombus, but not a square!", "समचतुर्भुज है, पर वर्ग नहीं!", "સમચતુષ્કોણ છે, પણ ચોરસ નથી!"],
  missBis: ["Missing: bisect each other.", "कमी: परस्पर समद्विभाजित होना।", "ખૂટે છે: એકબીજાને દુભાગવું."],
  missPerp: ["Missing: meet at right angles.", "कमी: समकोण पर मिलना।", "ખૂટે છે: કાટખૂણે મળવું."],
  missEqOn: ["These are equal, so it is a square.", "ये बराबर हैं, इसलिए यह वर्ग है।", "આ સમાન છે, તેથી આ ચોરસ છે."],
  ansBuild: ["One way: bisect, right angle, unequal.", "एक तरीका: समद्विभाजित, समकोण, असमान।", "એક રીત: દુભાગે, કાટખૂણો, અસમાન."],
  rOffR: ["Yes. A square needs equal diagonals.", "हाँ। वर्ग के लिए बराबर विकर्ण चाहिए।", "હા. ચોરસ માટે સમાન વિકર્ણ જોઈએ."],
  missOffR: ["Your diagonals do that. Check again.", "तुम्हारे विकर्ण ऐसा करते हैं। फिर जाँचो।", "તમારા વિકર્ણ એવું કરે છે. ફરી તપાસો."],
  ansOffR: ["They are not equal in length.", "वे लंबाई में बराबर नहीं हैं।", "તેઓ લંબાઈમાં સમાન નથી."],
  rSlide: ["O is the midpoint of both diagonals.", "O दोनों विकर्णों का मध्य बिंदु है।", "O બંને વિકર્ણનું મધ્યબિંદુ છે."],
  missSlide: ["O is not the middle of both yet.", "O अभी दोनों का मध्य बिंदु नहीं है।", "O હજી બંનેનું મધ્યબિંદુ નથી."],
  ansSlide: ["O is now in the middle of both.", "O अब दोनों के बीच में है।", "O હવે બંનેની વચ્ચે છે."],
  rFam: ["Yes: bisecting gives a parallelogram.", "हाँ: समद्विभाजन से समांतर चतुर्भुज बनता है।", "હા: દુભાગવાથી સમાંતર ચતુષ્કોણ બને છે."],
  missFam: ["That one needs more than bisecting.", "उसके लिए समद्विभाजन से ज़्यादा चाहिए।", "તેના માટે દુભાગવા કરતાં વધુ જોઈએ."],
  ansFam: ["Only bisecting is on: parallelogram.", "सिर्फ़ समद्विभाजन है: समांतर चतुर्भुज।", "ફક્ત દુભાગવું છે: સમાંતર ચતુષ્કોણ."],
  rSet: ["Diagonals {a} and {b}, crossing at 90°.", "विकर्ण {a} और {b}, 90° पर कटते हैं।", "વિકર્ણ {a} અને {b}, 90° એ છેદે છે."],
  missLen: ["Diagonals are {x} and {y}. Need {a} and {b}.", "विकर्ण {x} और {y} हैं। चाहिए {a} और {b}।", "વિકર્ણ {x} અને {y} છે. જોઈએ {a} અને {b}."],
  ansSet: ["Here are diagonals {a} and {b}.", "ये रहे विकर्ण {a} और {b}।", "આ રહ્યા વિકર્ણ {a} અને {b}."],
  rSide: ["Yes! Pythagoras gives side {s}.", "हाँ! पाइथागोरस से भुजा {s} है।", "હા! પાયથાગોરસથી બાજુ {s} છે."],
  missSide: ["Use the right triangle: {p} and {q}.", "समकोण त्रिभुज लो: {p} और {q}।", "કાટકોણ ત્રિકોણ લો: {p} અને {q}."],
  ansSide: ["{pp} + {qq} = {z}, so the side is {s}.", "{pp} + {qq} = {z}, इसलिए भुजा {s} है।", "{pp} + {qq} = {z}, તેથી બાજુ {s} છે."],
  rOther: ["Yes! Half is {x}, so the diagonal is {y}.", "हाँ! आधा {x} है, इसलिए विकर्ण {y} है।", "હા! અડધો {x} છે, તેથી વિકર્ણ {y} છે."],
  missOther: ["{s} is the longest side of the triangle.", "{s} त्रिभुज की सबसे लंबी भुजा है।", "{s} ત્રિકોણની સૌથી લાંબી બાજુ છે."],
  ansOther: ["{pp} − {qq} = {z}, half is {x}, whole {y}.", "{pp} − {qq} = {z}, आधा {x}, पूरा {y}।", "{pp} − {qq} = {z}, અડધો {x}, આખો {y}."],
  rTest: ["AB reads {s}! Now AC = {y}.", "AB = {s}! अब AC = {y}।", "AB = {s}! હવે AC = {y}."],
  missSideNow: ["AB is {x}. Make it {s}.", "AB = {x} है। इसे {s} करो।", "AB = {x} છે. તેને {s} કરો."],
  ansTest: ["Half of AC is {x}, so AC = {y}.", "AC का आधा {x} है, इसलिए AC = {y}।", "AC નો અડધો {x} છે, તેથી AC = {y}."],
  /* hints: orienting, strategic, specific */
  hP1: ["Are they equal? Bisecting? At 90°?", "क्या वे बराबर हैं? समद्विभाजित? 90° पर?", "શું તેઓ સમાન છે? દુભાગે છે? 90° એ?"],
  hP2: ["Bisecting alone gives a parallelogram.", "सिर्फ़ समद्विभाजन: समांतर चतुर्भुज बनता है।", "ફક્ત દુભાગવાથી સમાંતર ચતુષ્કોણ બને છે."],
  hP3: ["Equal bisecting diagonals: corners are 90°.", "बराबर समद्विभाजित विकर्ण: कोने 90° के।", "સમાન દુભાગતા વિકર્ણ: ખૂણા 90° ના."],
  hJ1: ["Find the button on the right.", "दाईं ओर का बटन ढूँढो।", "જમણી બાજુનું બટન શોધો."],
  hJ2: ["It joins A to B to C to D.", "यह A से B, C, D तक जोड़ता है।", "તે A થી B, C, D સુધી જોડે છે."],
  hJ3: ["Press it, then press Check.", "इसे दबाओ, फिर जाँचें दबाओ।", "તે દબાવો, પછી તપાસો દબાવો."],
  hO1: ["Check each: halves, lengths, ∠AOB.", "हर एक जाँचो: आधे, लंबाई, ∠AOB।", "દરેક તપાસો: અડધા, લંબાઈ, ∠AOB."],
  hO2: ["A square needs all three.", "वर्ग के लिए तीनों चाहिए।", "ચોરસ માટે ત્રણેય જોઈએ."],
  hO3: ["Look at ∠AOB.", "∠AOB देखो।", "∠AOB જુઓ."],
  hTn1: ["Drag B round O. Watch ∠AOB.", "B को O के चारों ओर खींचो। ∠AOB देखो।", "B ને O ની આસપાસ ખેંચો. ∠AOB જુઓ."],
  hTn2: ["A right angle is 90°.", "समकोण 90° का होता है।", "કાટખૂણો 90° નો હોય છે."],
  hTn3: ["Stop when the small square shows at O.", "O पर छोटा वर्ग दिखे तो रुको।", "O પર નાનો ચોરસ દેખાય ત્યારે અટકો."],
  hS1: ["What must a rectangle's diagonals do?", "आयत के विकर्ण क्या करते हैं?", "લંબચોરસના વિકર્ણ શું કરે છે?"],
  hS2: ["Do a square's diagonals do that too?", "क्या वर्ग के विकर्ण भी ऐसा करते हैं?", "શું ચોરસના વિકર્ણ પણ એવું કરે છે?"],
  hS3: ["Equal + bisecting diagonals = rectangle.", "बराबर + समद्विभाजित विकर्ण = आयत।", "સમાન + દુભાગતા વિકર્ણ = લંબચોરસ."],
  hB1: ["Bisecting? 90°? Equal?", "समद्विभाजित? 90°? बराबर?", "દુભાગે? 90°? સમાન?"],
  hB2: ["A rhombus needs bisect + right angle.", "समचतुर्भुज को समद्विभाजन + समकोण चाहिए।", "સમચતુષ્કોણ માટે દુભાગવું + કાટખૂણો જોઈએ."],
  hB3: ["Make the halves match, then turn to 90°.", "आधे बराबर करो, फिर 90° पर घुमाओ।", "અડધા સમાન કરો, પછી 90° પર ફેરવો."],
  hR1: ["Check: halves, lengths, ∠AOB.", "जाँचो: आधे, लंबाई, ∠AOB।", "તપાસો: અડધા, લંબાઈ, ∠AOB."],
  hR2: ["A square needs equal diagonals.", "वर्ग के लिए बराबर विकर्ण चाहिए।", "ચોરસ માટે સમાન વિકર્ણ જોઈએ."],
  hR3: ["Compare AC with BD.", "AC और BD की तुलना करो।", "AC અને BD ની સરખામણી કરો."],
  hD1: ["Is O in the middle of AC? Of BD?", "क्या O, AC और BD के बीच में है?", "શું O, AC અને BD ની વચ્ચે છે?"],
  hD2: ["Compare the two pieces of each diagonal.", "हर विकर्ण के दोनों टुकड़ों की तुलना करो।", "દરેક વિકર્ણના બંને ટુકડાની સરખામણી કરો."],
  hD3: ["Slide O until the pieces match.", "O को तब तक खिसकाओ जब तक टुकड़े बराबर हों।", "ટુકડા સમાન થાય ત્યાં સુધી O ખસેડો."],
  hF1: ["What do these diagonals do?", "ये विकर्ण क्या करते हैं?", "આ વિકર્ણ શું કરે છે?"],
  hF2: ["Equal adds rectangle. 90° adds rhombus.", "बराबर से आयत। 90° से समचतुर्भुज।", "સમાનથી લંબચોરસ. 90° થી સમચતુષ્કોણ."],
  hF3: ["Bisecting makes opposite sides parallel.", "समद्विभाजन से सम्मुख भुजाएँ समांतर होती हैं।", "દુભાગવાથી સામસામેની બાજુઓ સમાંતર થાય છે."],
  hT1: ["Drag each end to half the diagonal.", "हर सिरे को विकर्ण के आधे तक खींचो।", "દરેક છેડાને વિકર્ણના અડધા સુધી ખેંચો."],
  hT2: ["Half of {a} is {x}. Half of {b} is {y}.", "{a} का आधा {x}, {b} का आधा {y}।", "{a} નો અડધો {x}, {b} નો અડધો {y}."],
  hT3: ["Both halves of a diagonal must match.", "विकर्ण के दोनों आधे बराबर हों।", "વિકર્ણના બંને અડધા સમાન હોવા જોઈએ."],
  hSd1: ["Look at the right triangle at O.", "O पर बना समकोण त्रिभुज देखो।", "O પરનો કાટકોણ ત્રિકોણ જુઓ."],
  hSd2: ["The legs are {p} and {q}.", "भुजाएँ {p} और {q} हैं।", "બાજુઓ {p} અને {q} છે."],
  hSd3: ["Side² = {p}² + {q}². Find the root.", "भुजा² = {p}² + {q}²। वर्गमूल निकालो।", "બાજુ² = {p}² + {q}². વર્ગમૂળ કાઢો."],
  hOt1: ["Think of the right triangle at O.", "O पर बने समकोण त्रिभुज को सोचो।", "O પરના કાટકોણ ત્રિકોણનો વિચાર કરો."],
  hOt2: ["One leg is {h}. The longest side is {s}.", "एक भुजा {h} है। सबसे लंबी {s} है।", "એક બાજુ {h} છે. સૌથી લાંબી {s} છે."],
  hOt3: ["{s}² − {h}² is the other leg squared.", "{s}² − {h}² दूसरी भुजा का वर्ग है।", "{s}² − {h}² બીજી બાજુનો વર્ગ છે."],
  hTs1: ["Drag A and C one at a time.", "A और C को एक-एक करके खींचो।", "A અને C ને એક-એક કરીને ખેંચો."],
  hTs2: ["Both halves of AC must stay equal.", "AC के दोनों आधे बराबर रहने चाहिए।", "AC ના બંને અડધા સમાન રહેવા જોઈએ."],
  hTs3: ["Make each half of AC shorter.", "AC के हर आधे को छोटा करो।", "AC ના દરેક અડધાને ટૂંકો કરો."],
  /* the first-time "How to play" cards */
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  gRead: ["Read AC, BD and ∠AOB.", "AC, BD और ∠AOB पढ़ो।", "AC, BD અને ∠AOB વાંચો."],
  gJoin: ["The button joins A, B, C, D in order.", "बटन A, B, C, D को क्रम से जोड़ता है।", "બટન A, B, C, D ને ક્રમમાં જોડે છે."],
  gLights: ["The lights come on after you answer.", "जवाब के बाद बत्तियाँ जलती हैं।", "જવાબ પછી લાઇટ ચાલુ થાય છે."],
  gTurn: ["Drag B or D to turn BD round O.", "BD को O के चारों ओर घुमाने के लिए B या D खींचो।", "BD ને O ની આસપાસ ફેરવવા B અથવા D ખેંચો."],
  gBox: ["At 90° a small square appears at O.", "90° पर O पर छोटा वर्ग दिखता है।", "90° એ O પર નાનો ચોરસ દેખાય છે."],
  gCheck: ["Then press Check.", "फिर जाँचें दबाओ।", "પછી તપાસો દબાવો."],
  gEnds: ["Drag an end to make it longer, shorter or turn it.", "किसी सिरे को खींचकर लंबा, छोटा या घुमाओ।", "છેડો ખેંચીને લાંબો, ટૂંકો કરો કે ફેરવો."],
  gSlideO: ["Drag O to slide the crossing along a diagonal.", "O को खींचकर कटान बिंदु विकर्ण पर खिसकाओ।", "O ખેંચીને છેદનબિંદુ વિકર્ણ પર ખસેડો."],
  gOutline: ["“Show outline” joins A, B, C, D. Press again to hide it.", "“आकृति दिखाओ” A, B, C, D को जोड़ता है। फिर दबाओ तो छिप जाता है।", "“આકૃતિ બતાવો” A, B, C, D ને જોડે છે. ફરી દબાવો તો છુપાય છે."],
  gTicks: ["Ticks mark the two equal halves of a diagonal.", "निशान विकर्ण के दो बराबर आधे दिखाते हैं।", "નિશાન વિકર્ણના બે સમાન અડધા બતાવે છે."],
  gAC: ["Drag A or C to change AC. BD stays put.", "AC बदलने के लिए A या C खींचो। BD वहीं रहता है।", "AC બદલવા A અથવા C ખેંચો. BD ત્યાં જ રહે છે."],
  /* the working card: one calculation per line */
  w1a: ["Bisecting diagonals give a parallelogram.", "समद्विभाजित विकर्ण समांतर चतुर्भुज देते हैं।", "દુભાગતા વિકર્ણ સમાંતર ચતુષ્કોણ આપે છે."],
  w1b: ["Equal diagonals add a rectangle.", "बराबर विकर्ण आयत जोड़ते हैं।", "સમાન વિકર્ણ લંબચોરસ ઉમેરે છે."],
  w1c: ["No right-angle crossing, so not a square.", "समकोण पर नहीं कटते, इसलिए वर्ग नहीं।", "કાટખૂણે છેદતા નથી, તેથી ચોરસ નથી."],
  w2a: ["A right-angle crossing adds a rhombus.", "समकोण पर कटना समचतुर्भुज जोड़ता है।", "કાટખૂણે છેદવું સમચતુષ્કોણ ઉમેરે છે."],
  w2b: ["Rectangle and rhombus together: a square.", "आयत और समचतुर्भुज साथ: वर्ग।", "લંબચોરસ અને સમચતુષ્કોણ સાથે: ચોરસ."],
  w2c: ["So every square is a rectangle too.", "इसलिए हर वर्ग आयत भी है।", "તેથી દરેક ચોરસ લંબચોરસ પણ છે."],
  w3a: ["Unequal diagonals: not a square.", "असमान विकर्ण: वर्ग नहीं।", "અસમાન વિકર્ણ: ચોરસ નહીં."],
  w4a: ["Bisecting needs O in the middle of both.", "समद्विभाजन के लिए O दोनों के बीच में हो।", "દુભાગવા માટે O બંનેની વચ્ચે જોઈએ."],
  w4b: ["Bisecting alone gives a parallelogram.", "सिर्फ़ समद्विभाजन से समांतर चतुर्भुज बनता है।", "ફક્ત દુભાગવાથી સમાંતર ચતુષ્કોણ બને છે."],
  w5a: ["Half diagonals: {p} and {q}.", "आधे विकर्ण: {p} और {q}।", "અડધા વિકર્ણ: {p} અને {q}."],
  w5b: ["Side² = {pp} + {qq} = {z}.", "भुजा² = {pp} + {qq} = {z}।", "બાજુ² = {pp} + {qq} = {z}."],
  w5c: ["Side = {s}.", "भुजा = {s}।", "બાજુ = {s}."],
  w6a: ["Half of {d} is {h}.", "{d} का आधा {h} है।", "{d} નો અડધો {h} છે."],
  w6b: ["{s}² = {h}² + leg², so leg² = {z}.", "{s}² = {h}² + भुजा², इसलिए भुजा² = {z}।", "{s}² = {h}² + બાજુ², તેથી બાજુ² = {z}."],
  w6c: ["Leg = {x}, so the diagonal is {y}.", "भुजा = {x}, इसलिए विकर्ण {y} है।", "બાજુ = {x}, તેથી વિકર્ણ {y} છે."]
});

/* ---- the rounds. init: half lengths a (OA) c (OC) b (OB) d (OD), al = direction of OA, phi = angle AOB. All values sit on a 0.5 unit / 5 degree grid.
   g = the first-time guide this round opens with (once per kind). turn = B and D only turn BD (its length stays). lock (rounds 6) = the GIVEN rhombus keeps BD at 90 degrees to AC;
   no round has a button that sets 90 degrees: the child turns the diagonals there and the small square at O appears when they reach it. ---- */
var RR = [
  { n: 1, steps: ["pickP", "join", "pickOff"], max: 8, hand: [], g: "read",
    init: { a: 8, c: 8, b: 8, d: 8, al: -30, phi: 60 },
    picks: { pickP: { q: "tPredict", ans: "oRect", opts: ["oSqA", "oRect", "oRh"] }, pickOff: { q: "tOff", ans: "cPerp", opts: ["cBis", "cEq", "cPerp"] } }, work: ["w1a", "w1b", "w1c"] },
  { n: 2, steps: ["turn", "pickSq"], max: 8, hand: ["B", "D"], turn: true, g: "turn",
    init: { a: 8, c: 8, b: 8, d: 8, al: -45, phi: 60, outline: true },
    picks: { pickSq: { q: "tSq", ans: "oYes", opts: ["oYes", "oNever", "oSome"] } }, work: ["w2a", "w2b", "w2c"] },
  { n: 3, steps: ["build", "pickOffR"], max: 11, hand: ["A", "B", "C", "D", "O"], outBtn: true, g: "build",
    init: { a: 8, c: 8, b: 5, d: 7, al: -30, phi: 70 },
    picks: { pickOffR: { q: "tOffR", ans: "cEq", opts: ["cBis", "cEq", "cPerp"] } }, work: ["w1a", "w2a", "w3a"] },
  { n: 4, steps: ["slide", "pickFam"], max: 11, hand: ["O"], g: "slide",
    init: { a: 5, c: 11, b: 4, d: 8, al: -30, phi: 70 },
    picks: { pickFam: { q: "tFam", ans: "fPara", opts: ["fRect", "fPara", "fRhom"] } }, work: ["w4a", "w4b"] },
  { n: 5, steps: ["set", "pickSide"], max: 12, hand: ["A", "B", "C", "D"], d1: 18, d2: 24, tri: ["pickSide"], g: "build",
    init: { a: 7, c: 7, b: 10, d: 10, al: -55, phi: 70 }, picks: { pickSide: { q: "tSide" } }, work: ["w5a", "w5b", "w5c"] },
  { n: 6, steps: ["pickOther", "test"], max: 12, hand: ["A", "C"], side: 13, dia: 24, tri: ["test"], myst: "pickOther", g: "build",
    init: { a: 8, c: 8, b: 12, d: 12, al: -55, phi: 90, lock: true }, picks: { pickOther: { q: "tOther" } }, work: ["w6a", "w6b", "w6c"] }
];
var MINH = 2, DEFS = { build: 1, set: 1, test: 1, slide: 1, turn: 1 }, CG = { cx: 0, cy: 0, k: 10, area: null }, PREV = { key: "", at: 0 }, FIT = { key: "", it: null }, lastRef = 0;

/* ---- the model ---- */
function dirU(a) { return polar([0, 0], 1, a); }
function P4(w) { var u = dirU(w.al), v = dirU(w.be); return { O: w.o, A: addP(w.o, mulP(u, w.a)), C: subP(w.o, mulP(u, w.c)), B: addP(w.o, mulP(v, w.b)), D: subP(w.o, mulP(v, w.d)) }; }
function angAOB(w) { var d = nrm360(w.be - w.al); return d > 180 ? 360 - d : d; }
function cond(w) { return { bis: Math.abs(w.a - w.c) < 0.01 && Math.abs(w.b - w.d) < 0.01, eq: Math.abs(w.a + w.c - w.b - w.d) < 0.01, perp: Math.abs(angAOB(w) - 90) < 0.5 }; }
function famKeys(c) { if (!c.bis) return []; var f = []; if (c.eq && c.perp) f.push("fSq"); if (c.eq) f.push("fRect"); if (c.perp) f.push("fRhom"); f.push("fPara"); return f; }
function sideLen(w) { var p = P4(w); return dist(p.A, p.B); }
function otherDia(r) { return 2 * Math.sqrt(r.side * r.side - (r.dia / 2) * (r.dia / 2)); }
function sq(n) { return fmt(n, 0) + "²"; }
function toB(p) { return [CG.cx + p[0] * CG.k, CG.cy + p[1] * CG.k]; }
function toM(x, y) { return [(x - CG.cx) / CG.k, (y - CG.cy) / CG.k]; }
function items(s, tri) {   /* what the figure of state s puts round each point, in board units: a letter 52 out along its diagonal, a handle ring of 28; the side chip of the triangle */
  var p = P4(s), out = [];
  ["A", "B", "C", "D"].forEach(function (n) { var u = unitP(subP(p[n], p.O)); out.push({ P: p[n], ox: 0, oy: 0, hw: 28, hh: 28 }, { P: p[n], ox: u[0] * 52, oy: u[1] * 50, hw: 18, hh: 19 }); });
  var bs = unitP(addP(unitP(subP(p.C, p.O)), unitP(subP(p.D, p.O)))); out.push({ P: p.O, ox: bs[0] * 50, oy: bs[1] * 48, hw: 18, hh: 19 });
  if (tri) { var m = midP(p.A, p.B), u2 = unitP(subP(p.B, p.A)), nv = [-u2[1], u2[0]]; if (dotP(nv, subP(p.O, m)) > 0) nv = [-nv[0], -nv[1]]; out.push({ P: m, ox: nv[0] * 40, oy: nv[1] * 40, hw: 44, hh: 22 }); }
  return out;
}
function boxAt(it, k) { var b = { x0: 1e9, x1: -1e9, y0: 1e9, y1: -1e9 }; it.forEach(function (q) { var x = q.P[0] * k + q.ox, y = q.P[1] * k + q.oy; b.x0 = Math.min(b.x0, x - q.hw); b.x1 = Math.max(b.x1, x + q.hw); b.y0 = Math.min(b.y0, y - q.hh); b.y1 = Math.max(b.y1, y + q.hh); }); return b; }
function inside(w) {   /* every end, its letter and its handle stay on the sheet */
  var A = CG.area; if (!A) return true; var b = boxAt(items(w, false), CG.k);
  return CG.cx + b.x0 >= A.x - 2 && CG.cx + b.x1 <= A.x + A.w + 2 && CG.cy + b.y0 >= A.y - 2 && CG.cy + b.y1 <= A.y + A.h + 2;
}
function cloneW(w) { return JSON.parse(JSON.stringify(w)); }
function refuse(text) { if (now() - lastRef < 1600) return; lastRef = now(); sfx.miss(); say(text, "miss"); }
function txtFit(g, s, x, y, maxw, o) {   /* one line at 31, 29 or 28 units: whichever fits */
  o = o || {}; var wt = o.weight || BOLD, sizes = [31, 29, 28], fs = 28, i;
  for (i = 0; i < sizes.length; i++) if (measure(s, sizes[i], wt) <= maxw) { fs = sizes[i]; break; }
  var t = txt(g, s, x, y, { size: "micro", anchor: o.anchor, fill: o.fill, weight: wt }); t.setAttribute("font-size", fs); return t;
}
function showOutline(on) { var w = S.w; w.outline = on; w.outT = on ? now() : 0; if (on) tween(340); sfx.pop(); w.touched = true; }
function dragEnd(w, r, name, x, y) {   /* an endpoint: its half length and the direction of its diagonal (turn rounds: the direction only; the given rhombus: the length only) */
  var m = toM(x, y), v = subP(m, w.o), arm = name === "A" ? w.al : name === "C" ? w.al + 180 : name === "B" ? w.be : w.be + 180, len, th = arm, t = angOf([0, 0], v);
  if (w.lock) len = dotP(v, dirU(arm));
  else if (r.turn) { len = { A: w.a, B: w.b, C: w.c, D: w.d }[name]; th = Math.round(t / 5) * 5; }
  else { len = Math.hypot(v[0], v[1]); if (Math.abs(angDiff(t, arm)) > 3) th = Math.round(t / 5) * 5; }
  len = clampN(Math.round(len * 2) / 2, MINH, r.max);
  var n = { a: w.a, b: w.b, c: w.c, d: w.d, al: w.al, be: w.be, o: w.o };
  if (name === "A") { n.a = len; n.al = th; } else if (name === "C") { n.c = len; n.al = th - 180; } else if (name === "B") { n.b = len; n.be = th; } else { n.d = len; n.be = th - 180; }
  var an = nrm360(n.be - n.al); an = an > 180 ? 360 - an : an;
  if (an < 20 || an > 160) { refuse(tr("mLine")); return; }
  if (!inside(n)) { refuse(tr("mEdge")); return; }
  if (n.a !== w.a || n.b !== w.b || n.c !== w.c || n.d !== w.d || nrm360(n.al) !== nrm360(w.al) || nrm360(n.be) !== nrm360(w.be)) { sfx.tick(); w.a = n.a; w.b = n.b; w.c = n.c; w.d = n.d; w.al = n.al; w.be = n.be; w.touched = true; }
}
function slideO(w, x, y) {   /* the crossing slides along ONE diagonal (the nearer one); the other diagonal travels with it */
  var g = w.gr, m = toM(x, y), v = subP(m, g.o0), u1 = dirU(w.al), u2 = dirU(w.be);
  var off1 = Math.abs(v[0] * u1[1] - v[1] * u1[0]) * CG.k, off2 = Math.abs(v[0] * u2[1] - v[1] * u2[0]) * CG.k;
  if (!g.line) { if (Math.hypot(v[0], v[1]) * CG.k < 18) return; g.line = off1 <= off2 ? 1 : 2; }
  if ((g.line === 1 ? off1 : off2) > 56) { refuse(tr("mOff")); return; }
  var u = g.line === 1 ? u1 : u2, t = Math.round(dotP(v, u) * 2) / 2;
  t = g.line === 1 ? clampN(t, MINH - g.c0, g.a0 - MINH) : clampN(t, MINH - g.d0, g.b0 - MINH);
  var n = { a: g.a0, b: g.b0, c: g.c0, d: g.d0, al: w.al, be: w.be, o: addP(g.o0, mulP(u, t)) };
  if (g.line === 1) { n.a = g.a0 - t; n.c = g.c0 + t; } else { n.b = g.b0 - t; n.d = g.d0 + t; }
  if (!inside(n)) { refuse(tr("mEdge")); return; }
  if (n.a !== w.a || n.b !== w.b) sfx.tick();
  w.o = n.o; w.a = n.a; w.b = n.b; w.c = n.c; w.d = n.d; w.touched = true;
}
function missOf(r, id, w) {
  var c = cond(w);
  if (id === "turn") return c.perp ? null : { k: "turn", x: fmt(angAOB(w)) };
  if (id === "build") return !c.bis ? { k: "bis" } : !c.perp ? { k: "perp" } : c.eq ? { k: "eqOn" } : null;
  if (id === "slide") return c.bis ? null : { k: "slide" };
  if (id === "set") {
    if (!c.bis) return { k: "bis" }; if (!c.perp) return { k: "perp" };
    var x = w.a + w.c, y = w.b + w.d, lo = Math.min(x, y), hi = Math.max(x, y);
    return Math.abs(lo - Math.min(r.d1, r.d2)) < 0.01 && Math.abs(hi - Math.max(r.d1, r.d2)) < 0.01 ? null : { k: "len", x: fmt(x), y: fmt(y) };
  }
  if (id === "test") return !c.bis ? { k: "bis" } : !c.perp ? { k: "perp" } : Math.abs(sideLen(w) - r.side) > 0.05 ? { k: "side", x: fmt(sideLen(w), 1) } : null;
  return null;
}
function setRight(r, id, w) {   /* put the model in a right state for this step (the reveal after two misses, the QA solve, the figure fit) */
  w.touched = true;
  if (id === "join") { w.outline = true; w.outT = 0; }
  if (id === "turn") w.be = w.al + (angDiff(w.be, w.al) >= 0 ? 90 : -90);
  if (id === "build") { w.a = w.c = 8; w.b = w.d = 5; w.be = w.al + 90; w.outline = true; w.outT = 0; }
  if (id === "slide") { var p = P4(w); w.o = midP(p.A, p.C); w.a = w.c = (w.a + w.c) / 2; w.b = w.d = (w.b + w.d) / 2; }
  if (id === "set") { w.a = w.c = r.d1 / 2; w.b = w.d = r.d2 / 2; w.be = w.al + 90; }
  if (id === "test") { w.a = w.c = Math.round(Math.sqrt(r.side * r.side - w.b * w.b) * 2) / 2; w.be = w.al + 90; }
}
function fitItems(r, id, w) {   /* what the figure of THIS step must keep on the sheet: the state it opens in, its solved state and the natural way between (so a drag rarely meets the edge) */
  var st = [cloneW(w)], i;
  if (DEFS[id]) {
    var sol = cloneW(w); setRight(r, id, sol); st.push(sol);
    if (id === "slide") {   /* O half way: the crossing bisects one diagonal but not yet the other */
      var s1 = cloneW(w), s2 = cloneW(w);
      s1.o = addP(w.o, mulP(dirU(w.al), (w.a - w.c) / 2)); s1.a = s1.c = (w.a + w.c) / 2;
      s2.o = addP(w.o, mulP(dirU(w.be), (w.b - w.d) / 2)); s2.b = s2.d = (w.b + w.d) / 2; st.push(s1, s2);
    } else if (!w.lock) {   /* ends that turn: a little past the solved angle both ways, and each half as long as the longer one */
      [-15, 15].forEach(function (dv) { var q = cloneW(sol); q.be += dv; st.push(q); });
      if (id !== "turn") for (i = st.length - 1; i >= 0; i--) { var e = cloneW(st[i]); e.a = e.c = Math.max(e.a, e.c); e.b = e.d = Math.max(e.b, e.d); st.push(e); }
    }
  }
  var it = [], tri = !!(r.tri && r.tri.indexOf(id) >= 0); st.forEach(function (s) { it = it.concat(items(s, tri)); }); return it;
}
function nums(r) {   /* the numbers the rounds 5 and 6 speak with, all computed */
  if (r.d1) { var p = r.d1 / 2, q = r.d2 / 2, z = p * p + q * q; return { a: r.d1, b: r.d2, p: p, q: q, pp: sq(p), qq: sq(q), z: z, s: fmt(Math.sqrt(z)), x: p, y: q }; }
  if (r.side) { var h = r.dia / 2, o = otherDia(r), zz = r.side * r.side - h * h; return { s: r.side, d: r.dia, h: h, z: zz, x: fmt(o / 2), y: fmt(o), pp: sq(r.side), qq: sq(h) }; }
  return {};
}
function numOpts(r) {   /* the three answers of round 5 / 6, computed from the geometry (the misconceptions are the other two) */
  if (r.d1) { var n = nums(r); return { opts: [fmt((r.d1 + r.d2) / 2), n.s, fmt(Math.hypot(r.d1, r.d2))].sort(function (u, v) { return u - v; }), ans: n.s }; }
  var o = otherDia(r), h = r.dia / 2; return { opts: [fmt(o / 2), fmt(o), fmt(r.side * r.side - h * h)].sort(function (u, v) { return u - v; }), ans: fmt(o) };
}
function lampRow(g, x, y, w, on, label, t0) {
  var h = 50, p = on ? anim(t0, 520) : null;
  el("rect", { x: x, y: y, width: w, height: h, rx: 25, fill: on ? C.goodPale : "#fff", stroke: on ? C.good : C.hair, "stroke-width": 3 }, g);
  var lg = grp(g, p ? { class: "np-pop", style: p } : {});
  el("circle", { cx: x + 28, cy: y + h / 2, r: 14, fill: on ? C.good : "#fff", stroke: on ? "none" : "#B8C4D4", "stroke-width": 3 }, lg);
  if (on) tickMark(lg, x + 28, y + h / 2 + 1, 15, "#fff");
  txtFit(g, label, x + 52, y + h / 2 + 11, w - 62, { fill: on ? C.goodDark : C.inkSoft });
}
function outwardChip(g, a, b, away, text, o) {   /* a chip beside the middle of a-b, on the side away from the point 'away' */
  var m = midP(a, b), u = unitP(subP(b, a)), nv = [-u[1], u[0]]; if (dotP(nv, subP(away, m)) > 0) nv = [-nv[0], -nv[1]];
  chip(g, m[0] + nv[0] * 40, m[1] + nv[1] * 40, text, o || { size: "micro", h: 44 });
}
function miniX(g, cx, cy, s, phi, o) {   /* the guide's small picture of two diagonals crossing at (cx, cy) */
  o = o || {}; var O = [cx, cy], al = o.al == null ? -25 : o.al, pA = polar(O, s, al), pC = polar(O, s, al + 180), pB = polar(O, s * (o.kb || 1), al + phi), pD = polar(O, s * (o.kb || 1), al + phi + 180);
  if (o.outline) el("path", { d: pathOf([pA, pB, pC, pD]), fill: C.purple, "fill-opacity": 0.1, stroke: C.purple, "stroke-width": 4, "stroke-linejoin": "round" }, g);
  gline(g, pA, pC, C.accent, 6); gline(g, pB, pD, C.coral, 6);
  if (o.ticks) { equalTicks(g, pA, O, 1, C.accentDark, 10); equalTicks(g, O, pC, 1, C.accentDark, 10); equalTicks(g, pB, O, 2, "#A63E2E", 10); equalTicks(g, O, pD, 2, "#A63E2E", 10); }
  if (o.box) rightAngleMark(g, O, pA, pB, 20, C.good);
  [pA, pC].forEach(function (q) { el("circle", { cx: q[0], cy: q[1], r: 6, fill: C.accent }, g); });
  [pB, pD].forEach(function (q) { el("circle", { cx: q[0], cy: q[1], r: 6, fill: C.coralDark }, g); });
  el("circle", { cx: cx, cy: cy, r: 6, fill: C.ink }, g);
  (o.handles || []).forEach(function (n) { var q = { A: pA, B: pB, C: pC, D: pD, O: O }[n]; el("circle", { cx: q[0], cy: q[1], r: 17, fill: C.purple, "fill-opacity": 0.16, stroke: C.purple, "stroke-width": 3 }, g); });
  return { O: O, A: pA, B: pB, C: pC, D: pD };
}
function arrowHead(g, tip, dirDeg, col) { var b1 = polar(tip, 16, dirDeg + 150), b2 = polar(tip, 16, dirDeg - 150); el("path", { d: pathOf([tip, b1, b2]), fill: col }, g); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var i = r.init; return { o: [0, 0], a: i.a, c: i.c, b: i.b, d: i.d, al: i.al, be: i.al + i.phi, lock: !!i.lock, outline: !!i.outline, outT: 0, touched: false, gr: null };
  },
  task: function (r, id) {
    if (isPick(id)) return tr(r.picks[id].q, id === "pickOther" ? { s: r.side, d: r.dia } : null);
    if (id === "join") return tr("tJoin"); if (id === "turn") return tr("tTurn"); if (id === "build") return tr("tRhom"); if (id === "slide") return tr("tSlide");
    if (id === "set") return tr("tSet", { a: r.d1, b: r.d2 });
    return tr("tTest", { s: r.side });
  },
  say: function (r, id) {
    return tr({ pickP: "sayPredict", join: "sayJoin", pickOff: "sayLook", turn: "sayTurn", pickSq: "saySq", build: "sayBuild", pickOffR: "sayLook", slide: "saySlide", pickFam: "sayFam", set: "saySet", pickSide: "saySide", pickOther: "sayOther", test: "sayTest" }[id]);
  },
  ready: function (r, id, w) { return id === "join" ? !!w.outline : !!w.touched; },
  judge: function (r, id, w) { return missOf(r, id, w); },
  reveal: function (r, id, w) { setRight(r, id, w); },
  pick: function (r, id) {
    var p = r.picks[id]; if (p.opts) return { opts: p.opts.map(function (k) { return tr(k); }), ans: tr(p.ans) };
    return numOpts(r);
  },
  truth: function (r) { var ids = r.steps.filter(isPick), p = r.picks[ids[ids.length - 1]]; return p.opts ? tr(p.ans) : numOpts(r).ans; },
  msg: function (r, id, kind, j) {
    var n = nums(r), K = { pickP: ["rP", "missP", "ansP"], join: ["rJoin", "rJoin", "rJoin"], pickOff: ["rOff", "missOff", "ansOff"], turn: ["rTurn", null, "ansTurn"], pickSq: ["rSq", "missSq", "ansSq"],
      build: ["rBuild", null, "ansBuild"], pickOffR: ["rOffR", "missOffR", "ansOffR"], slide: ["rSlide", "missSlide", "ansSlide"], pickFam: ["rFam", "missFam", "ansFam"],
      set: ["rSet", null, "ansSet"], pickSide: ["rSide", "missSide", "ansSide"], pickOther: ["rOther", "missOther", "ansOther"], test: ["rTest", null, "ansTest"] }[id];
    var key = K[kind === "right" ? 0 : kind === "miss" ? 1 : 2], sl = n;
    if (kind === "miss" && !key) {
      if (j.k === "bis") key = "missBis"; else if (j.k === "perp") key = "missPerp"; else if (j.k === "eqOn") key = "missEqOn";
      else if (j.k === "turn") { key = "missTurn"; sl = { x: j.x }; }
      else if (j.k === "len") { key = "missLen"; sl = { x: j.x, y: j.y, a: r.d1, b: r.d2 }; } else { key = "missSideNow"; sl = { x: j.x, s: r.side }; }
    }
    if (id === "test" && kind !== "miss") sl = n;
    return tr(key, sl);
  },
  hints: function (r, id) {
    var n = nums(r), T3 = { pickP: ["hP1", "hP2", "hP3"], join: ["hJ1", "hJ2", "hJ3"], pickOff: ["hO1", "hO2", "hO3"], turn: ["hTn1", "hTn2", "hTn3"], pickSq: ["hS1", "hS2", "hS3"], build: ["hB1", "hB2", "hB3"],
      pickOffR: ["hR1", "hR2", "hR3"], slide: ["hD1", "hD2", "hD3"], pickFam: ["hF1", "hF2", "hF3"], set: ["hT1", "hT2", "hT3"], pickSide: ["hSd1", "hSd2", "hSd3"], pickOther: ["hOt1", "hOt2", "hOt3"], test: ["hTs1", "hTs2", "hTs3"] }[id];
    return T3.map(function (k) { return tr(k, id === "set" ? { a: r.d1, b: r.d2, x: r.d1 / 2, y: r.d2 / 2 } : n); });
  },
  working: function (r) { var n = nums(r); return r.work.map(function (k) { return tr(k, n); }); },
  snap: function (r, w) {   /* what the diagonals do and the families they guarantee are the answers: the host sees them only after the round is answered, like the child */
    var o = { AC: w.a + w.c, BD: w.b + w.d, angleAOB: angAOB(w), outlineShown: !!w.outline };
    if (S.closed) { var c = cond(w); o.bisectEachOther = c.bis; o.equalLength = c.eq; o.rightAngles = c.perp; o.families = famKeys(c).map(function (k) { return STR[k][0]; }); }
    return o;
  },
  secrets: function (r, id) {   /* never on screen while a step is open: the family list, and the answer of a pick */
    var s = [tr("fam")]; if (isPick(id)) s.push(ENG.pick(r, id).ans); return s;
  },
  selfcheck: function () {   /* every stored answer re-derived from the geometry of the round (the rounds are fixed, so one pass is the whole space) */
    var out = [];
    RR.forEach(function (r) {
      var w = ENG.reset(r), fam = function (x) { return famKeys(cond(x)); };
      r.steps.forEach(function (id) {
        if (isPick(id)) {
          var p = r.picks[id];
          if (id === "pickP" && fam(w)[0] !== "fRect") out.push("round " + r.n + " pickP: the diagonals do not make a rectangle first");
          if (id === "pickFam" && (fam(w).length !== 1 || fam(w)[0] !== p.ans)) out.push("round " + r.n + " pickFam: the solved diagonals guarantee " + fam(w).join("/"));
          if (p.opts && /^c/.test(p.ans)) { var c = cond(w), m = { cBis: "bis", cEq: "eq", cPerp: "perp" }; p.opts.forEach(function (k) { if ((k === p.ans) === c[m[k]]) out.push("round " + r.n + " " + id + ": '" + k + "' is " + (c[m[k]] ? "true" : "false") + " of the diagonals"); }); }
          if (!p.opts) { var no = numOpts(r); if (no.opts.indexOf(no.ans) < 0 || new Set(no.opts).size !== 3) out.push("round " + r.n + " " + id + ": the options " + no.opts.join(",") + " / " + no.ans); }
          return;
        }
        if (id !== "join" && !missOf(r, id, w)) out.push("round " + r.n + " " + id + ": the board opens already solved");
        var x = cloneW(w); setRight(r, id, x); if (missOf(r, id, x)) out.push("round " + r.n + " " + id + ": the solved state fails its own check"); w = x;
      });
      if (r.d1 && Math.abs(Math.pow(+nums(r).s, 2) - Math.pow(r.d1 / 2, 2) - Math.pow(r.d2 / 2, 2)) > 1e-9) out.push("round " + r.n + ": side is not sqrt(p^2 + q^2)");
      if (r.side) { var o = otherDia(r); if (Math.abs(Math.pow(o / 2, 2) + Math.pow(r.dia / 2, 2) - r.side * r.side) > 1e-9 || o !== Math.round(o)) out.push("round " + r.n + ": the other diagonal " + o + " is wrong"); }
      if (r.tri && r.tri.indexOf("test") >= 0) { var t = ENG.reset(r); setRight(r, "test", t); if (fmt(t.a + t.c) !== nums(r).y) out.push("round " + r.n + ": test solves to AC " + (t.a + t.c)); }
    });
    return out;
  },
  solve: function (r, id, w) { setRight(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "build") { w.touched = true; w.a = w.c = w.b = w.d = 8; w.be = w.al + 60; }
    else if (id === "slide" || id === "set" || id === "test" || id === "turn") w.touched = true;
  },
  guideKey: function (r) { return r.g; },
  guide: function (r) {   /* the first time a kind of round opens: what each control and each mark does (the round's own controls only) */
    var G = { read: [["read", "gRead"], ["join", "gJoin"], ["lights", "gLights"]], turn: [["turn", "gTurn"], ["box", "gBox"], ["check", "gCheck"]],
      slide: [["slideO", "gSlideO"], ["ticks", "gTicks"], ["check", "gCheck"]] }[r.g];
    if (!G) G = r.hand.indexOf("O") >= 0 ? [["ends", "gEnds"], ["slideO", "gSlideO"], ["ticks", "gTicks"], ["outline", "gOutline"]]
      : r.lock ? [["ac", "gAC"], ["box", "gBox"], ["check", "gCheck"]] : [["ends", "gEnds"], ["box", "gBox"], ["check", "gCheck"]];
    if (!r.outBtn) G = G.filter(function (x) { return x[0] !== "outline"; });
    return G.map(function (x) { return { pic: x[0], t: tr(x[1]) }; });
  },
  guideArt: function (g, pic, cx, cy) {
    var p, i;
    if (pic === "read") { ["AC = 16", "BD = 16", "∠AOB = 60°"].forEach(function (s, j) { chip(g, cx + 10, cy - 34 + j * 44, s, { size: "micro", h: 38 }); }); }
    else if (pic === "join") miniX(g, cx, cy, 62, 60, { outline: true });
    else if (pic === "lights") { for (i = 0; i < 3; i++) { var on = i < 2, lx = cx - 70 + i * 70; el("circle", { cx: lx, cy: cy, r: 22, fill: on ? C.good : "#fff", stroke: on ? "none" : "#B8C4D4", "stroke-width": 3 }, g); if (on) tickMark(g, lx, cy + 1, 22, "#fff"); } }
    else if (pic === "turn") { p = miniX(g, cx, cy, 62, 55, { handles: ["B"] }); turnIcon(g, p.B[0] + 26, p.B[1] - 30, C.purple, true, 1.2); }
    else if (pic === "box") miniX(g, cx, cy, 62, 90, { box: true });
    else if (pic === "check") {
      el("rect", { x: cx - 112, y: cy - 30, width: 150, height: 60, rx: 30, fill: "url(#gAccent)" }, g); txt(g, tr("check"), cx - 37, cy + 11, { size: "micro", anchor: "middle", fill: "#fff", maxw: 130 });
      el("circle", { cx: cx + 84, cy: cy, r: 28, fill: C.good }, g); tickMark(g, cx + 84, cy + 2, 26, "#fff");
    } else if (pic === "ends" || pic === "ac") {
      p = miniX(g, cx, cy, 52, 65, { handles: pic === "ac" ? ["A", "C"] : ["A"], al: -20 });
      var tip = polar(p.A, 44, -20); gline(g, polar(p.A, 22, -20), tip, C.purple, 5); arrowHead(g, polar(tip, 6, -20), -20, C.purple);
    } else if (pic === "slideO") {
      p = miniX(g, cx, cy, 62, 65, { handles: ["O"] }); var a1 = polar(p.O, 46, -25), a2 = polar(p.O, -46, -25);
      gline(g, polar(p.O, 22, -25), a1, C.purple, 5); gline(g, polar(p.O, -22, -25), a2, C.purple, 5); arrowHead(g, a1, -25, C.purple); arrowHead(g, a2, 155, C.purple);
    } else if (pic === "ticks") miniX(g, cx, cy, 62, 60, { ticks: true });
    else if (pic === "outline") {
      miniX(g, cx, cy - 32, 38, 60, { outline: true });
      el("rect", { x: cx - 120, y: cy + 10, width: 240, height: 48, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, tr("bShow"), cx, cy + 45, { size: "micro", anchor: "middle", fill: C.accent, maxw: 216 });
    }
  },
  introArt: function (g, x, y, w, h) { var O = [x + w / 2, y + h / 2]; gline(g, polar(O, 130, -30), polar(O, 130, 150), C.accent, 8); gline(g, polar(O, 130, 30), polar(O, 130, 210), C.coral, 8); pointDot(g, O, "O"); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf(), id = stepId();
    if (!DEFS[id] || !name || r.hand.indexOf(name) < 0) return;
    if (kind === "down") { w.gr = { name: name, line: 0, o0: w.o.slice(), a0: w.a, b0: w.b, c0: w.c, d0: w.d }; return; }
    if (!w.gr || w.gr.name !== name) return;
    if (kind === "move") { if (name === "O") slideO(w, x, y); else dragEnd(w, r, name, x, y); }
    else w.gr = null;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), myst = r.myst === id, closed = S.closed, i;
    /* the lights and the family list are the ANSWER: they stand beside the figure only once the round is answered. Open steps: the figure gets the board, a slim rail only where a button is needed. */
    var rail = !pk && !closed && (id === "join" || (r.outBtn && DEFS[id])), panelW = closed ? (pk ? 340 : 380) : rail ? 280 : 0;
    var sx = 44, sy = 34, px = bw - 40 - panelW, sw = (panelW ? px - 24 : bw - 44) - sx, sh = bh - sy - 30;
    var fk = S.i + ":" + S.si; if (FIT.key !== fk) FIT = { key: fk, it: fitItems(r, id, w) };
    var AC = w.a + w.c, BD = w.b + w.d, chips = myst ? ["BD = " + fmt(BD), tr("sideW") + " = " + fmt(r.side), "AC = ?"] : ["AC = " + fmt(AC), "BD = " + fmt(BD), "∠AOB = " + fmt(angAOB(w)) + "°"];
    var cws = chips.map(function (s) { return measure(s, T.micro) + 34; }), colW = Math.max.apply(null, cws);
    /* the readouts go in a column on the left or in a row along the top: whichever leaves the figure bigger */
    var aCol = { x: sx + 18 + colW + 12, y: sy + 8, w: sx + sw - 8 - (sx + 18 + colW + 12), h: sh - 16 }, aRow = { x: sx + 8, y: sy + 66, w: sw - 16, h: sh - 74 };
    var kOf = function (a) {   /* the biggest scale at which the whole step (letters and handles included) fits the area */
      var lo = 2, hi = 48, q, b; for (q = 0; q < 22; q++) { var mid = (lo + hi) / 2; b = boxAt(FIT.it, mid); if (b.x1 - b.x0 <= a.w && b.y1 - b.y0 <= a.h) lo = mid; else hi = mid; } return lo;
    }, useCol = kOf(aCol) >= kOf(aRow), A = useCol ? aCol : aRow;
    CG.k = kOf(A); var fb = boxAt(FIT.it, CG.k); CG.cx = A.x + A.w / 2 - (fb.x0 + fb.x1) / 2; CG.cy = A.y + A.h / 2 - (fb.y0 + fb.y1) / 2; CG.area = A;
    var c = myst ? { bis: true, eq: false, perp: true } : cond(w), p = P4(w), pb = {};
    ["O", "A", "B", "C", "D"].forEach(function (n) { pb[n] = toB(p[n]); });
    paperSheet(g, sx, sy, sw, sh);
    var fg = grp(g, { "data-fig": "1" });
    /* the outline: only ever the four ends joined in order (the child's button, or the answer once the round is closed) */
    if ((w.outline || (closed && !r.tri)) && !myst) {
      var pts = [pb.A, pb.B, pb.C, pb.D], tt = w.outT ? clampN((now() - w.outT) / 320, 0, 1) : 1;
      if (tt >= 1) el("path", { d: pathOf(pts), fill: C.purple, "fill-opacity": 0.1, stroke: C.purple, "stroke-width": 6, "stroke-linejoin": "round" }, fg);
      else {
        var seg = pts.map(function (q, j) { return dist(q, pts[(j + 1) % 4]); }), tot = seg.reduce(function (s0, v) { return s0 + v; }, 0), want = tot * tt, acc = [pts[0]];
        for (i = 0; i < 4 && want > 0; i++) { if (want >= seg[i]) { acc.push(pts[(i + 1) % 4]); want -= seg[i]; } else { acc.push(lerpP(pts[i], pts[(i + 1) % 4], want / seg[i])); want = 0; } }
        el("path", { d: pathOf(acc, true), fill: "none", stroke: C.purple, "stroke-width": 6, "stroke-linejoin": "round", "stroke-linecap": "round" }, fg);
      }
    }
    /* the right triangle at O (rounds 5, 6) */
    if (r.tri && r.tri.indexOf(id) >= 0) {
      el("path", { d: pathOf([pb.O, pb.A, pb.B]), fill: C.warmPale, "fill-opacity": 0.95, stroke: C.warm, "stroke-width": 4, "stroke-dasharray": "2 10", "stroke-linecap": "round" }, fg);
      outwardChip(fg, pb.O, pb.A, pb.B, fmt(w.a), { size: "micro", h: 44, fill: C.warmPale, stroke: C.warm });
      outwardChip(fg, pb.O, pb.B, pb.A, fmt(w.b), { size: "micro", h: 44, fill: C.warmPale, stroke: C.warm });
      outwardChip(fg, pb.A, pb.B, pb.O, id === "test" ? fmt(sideLen(w), 1) : (closed ? nums(r).s : "?"), { size: "micro", h: 44, fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    }
    /* the two diagonals, the ticks only where a diagonal really is cut in half, the right-angle mark the moment the crossing is 90 degrees */
    if (myst) { gline(fg, gline_pt(pb.O, pb.A, -1), gline_pt(pb.O, pb.A, 1), C.accent, 7, "3 14"); gline(fg, pb.B, pb.D, C.coral, 8); }
    else { gline(fg, pb.A, pb.C, C.accent, 8); gline(fg, pb.B, pb.D, C.coral, 8); }
    if (!myst && Math.abs(w.a - w.c) < 0.01) { equalTicks(fg, pb.A, pb.O, 1, C.accentDark, 14); equalTicks(fg, pb.O, pb.C, 1, C.accentDark, 14); }
    if (Math.abs(w.b - w.d) < 0.01) { equalTicks(fg, pb.B, pb.O, 2, "#A63E2E", 14); equalTicks(fg, pb.O, pb.D, 2, "#A63E2E", 14); }
    if (c.perp) rightAngleMark(fg, pb.O, myst ? pb.O.map(function (v, j) { return v + (j ? 0 : 100); }) : pb.A, pb.B, 34, C.good);
    /* letters on the ends and O, outside the handle rings */
    ["A", "B", "C", "D"].forEach(function (n) {
      if (myst && (n === "A" || n === "C")) return;
      var u = unitP(subP(pb[n], pb.O)); pointDot(fg, pb[n], n, { r: 9, fill: n === "A" || n === "C" ? C.accent : C.coralDark, anchor: "middle", dx: u[0] * 52, dy: u[1] * 50 + 11, ink: n === "A" || n === "C" ? C.accentDark : C.coralDark });
    });
    var bis = unitP(addP(unitP(subP(pb.C, pb.O)), unitP(subP(pb.D, pb.O))));
    pointDot(fg, pb.O, "O", { r: 9, fill: C.ink, anchor: "middle", dx: bis[0] * 50, dy: bis[1] * 48 + 11, ink: C.ink });
    /* the readouts (the child's own values while they drag) */
    var rg = grp(g, DEFS[id] ? { "data-own": "1" } : {}), cxp = sx + 18;
    chips.forEach(function (s, j) {
      if (useCol) chip(rg, sx + 18 + cws[j] / 2, sy + 40 + j * 54, s, { size: "micro", h: 46 });
      else { chip(rg, cxp + cws[j] / 2, sy + 36, s, { size: "micro", h: 46 }); cxp += cws[j] + 12; }
    });
    /* the handles go LAST so nothing drawn later can swallow the press: a filled ring round the end, the letter sits outside it */
    if (DEFS[id] && !closed) r.hand.forEach(function (n) {
      var q = pb[n], h = grp(g, { "data-drag": n }); el("circle", { cx: q[0], cy: q[1], r: n === "O" ? 44 : 52, fill: "transparent" }, h);
      el("circle", { cx: q[0], cy: q[1], r: 24, fill: C.purple, "fill-opacity": 0.16, stroke: C.purple, "stroke-width": 3 }, h);
    });
    /* the panel: the three lights and the families they guarantee (only once answered), or the one button this step needs */
    if (closed) {
      var key = S.i + ":" + S.si; if (PREV.key !== key) PREV = { key: key, at: now() };
      [["bis", "cBis"], ["eq", "cEq"], ["perp", "cPerp"]].forEach(function (rw, j) { lampRow(g, px, sy + j * 58, panelW, c[rw[0]], tr(rw[1]), PREV.at); });
      var fam = famKeys(c).length ? tr("fam") + " " + famKeys(c).map(function (k) { return tr(k); }).join(", ") : tr("famNone");
      wrapTxt(g, fam, px + 4, sy + 3 * 58 + 34, panelW - 8, { size: "micro", max: 6, lh: 36, fill: C.ink });
    } else if (rail) {
      if (id === "join") bbtn(g, "join", "Join the ends", px, sy, panelW, 104, tr("bJoin"), function () { showOutline(true); }, { kind: "primary", size: "prompt", disabled: w.outline });
      else bbtn(g, "outline", "Outline", px, sy, panelW, 104, tr(w.outline ? "bHide" : "bShow"), function () { showOutline(!w.outline); }, { kind: "ghost", size: "prompt" });
    }
  },
  geo: function () {
    var w = S.w, p = P4(w), o = { cx: CG.cx, cy: CG.cy, k: CG.k, lock: w.lock, outline: w.outline, cond: cond(w), a: w.a, b: w.b, c: w.c, d: w.d, al: w.al, be: w.be };
    ["O", "A", "B", "C", "D"].forEach(function (n) { o[n] = toB(p[n]); }); return o;
  },
  pillKeys: { sayPredict: 0, sayJoin: 0, sayLook: 0, sayTurn: 0, saySq: 0, sayBuild: 0, saySlide: 0, sayFam: 0, saySet: 0, saySide: 0, sayOther: 0, sayTest: 0, mLine: 0, mOff: 0, mEdge: 0,
    rP: 0, missP: 0, ansP: 0, rJoin: 0, rOff: 0, missOff: 0, ansOff: 0, rTurn: 0, missTurn: { x: 60 }, ansTurn: 0, rSq: 0, missSq: 0, ansSq: 0, rBuild: 0, missBis: 0, missPerp: 0, missEqOn: 0, ansBuild: 0,
    rOffR: 0, missOffR: 0, ansOffR: 0, rSlide: 0, missSlide: 0, ansSlide: 0, rFam: 0, missFam: 0, ansFam: 0,
    rSet: { a: 18, b: 24 }, missLen: { x: 16.5, y: 24, a: 18, b: 24 }, ansSet: { a: 18, b: 24 }, rSide: { s: 15 }, missSide: { p: 9, q: 12 }, ansSide: { pp: "9²", qq: "12²", z: 225, s: 15 },
    rOther: { x: 5, y: 10 }, missOther: { s: 13 }, ansOther: { pp: "13²", qq: "12²", z: 25, x: 5, y: 10 }, rTest: { s: 13, y: 10 }, missSideNow: { x: 14.4, s: 13 }, ansTest: { x: 5, y: 10 },
    hP1: 0, hP2: 0, hP3: 0, hJ1: 0, hJ2: 0, hJ3: 0, hO1: 0, hO2: 0, hO3: 0, hTn1: 0, hTn2: 0, hTn3: 0, hS1: 0, hS2: 0, hS3: 0, hB1: 0, hB2: 0, hB3: 0, hR1: 0, hR2: 0, hR3: 0,
    hD1: 0, hD2: 0, hD3: 0, hF1: 0, hF2: 0, hF3: 0, hT1: 0, hT2: { a: 18, b: 24, x: 9, y: 12 }, hT3: 0, hSd1: 0, hSd2: { p: 9, q: 12 }, hSd3: { p: 9, q: 12 }, hOt1: 0, hOt2: { h: 12, s: 13 }, hOt3: { h: 12, s: 13 }, hTs1: 0, hTs2: 0, hTs3: 0 }
};
function gline_pt(a, b, s) { var u = unitP(subP(b, a)); return addP(a, mulP(u, 130 * s)); }   /* the unknown diagonal drawn dashed, both ways from O, without ends */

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "diagonal_lab" });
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
