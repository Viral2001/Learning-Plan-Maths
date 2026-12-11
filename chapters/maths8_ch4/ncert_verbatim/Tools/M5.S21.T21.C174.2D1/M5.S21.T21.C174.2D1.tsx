// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch4_viral_newtools/class8_ch4_kite_slider.html ("Kite Slider", M5.S21.T21.C174.2D1; the HTML's own id was class8_ch4_kite_slider).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M5.S21.T21.C174.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Kite Slider board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Kite Slider"></svg>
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
/* Kite Slider · M5.S21.T21.C174.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 4 Quadrilaterals.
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
var TOOL_ID = "M5.S21.T21.C174.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Kite Slider
// KEY: kite_slider
// PICS: hero_kite

/* NCERT Ganita Prakash Grade 8 ch 4 "Quadrilaterals", The Kite.
   Learning object: ONE fixed diagonal AC (6 cm, midpoint O) and the line through O at right angles to AC. B and D slide on that line; the thread A-B-C-D
   is a kite for every position. AC is drawn upright (A on top), the sliding line is level. Everything shown (sides, OB, OD, BD, angles, names) is computed from OB and OD. */
Object.assign(STR, {
  title: ["Kite Slider", "पतंग स्लाइडर", "પતંગ સ્લાઇડર"],
  blurb: ["Slide B and D. Watch the sides of the kite.", "B और D को खिसकाओ। पतंग की भुजाएँ देखो।", "B અને D ને સરકાવો. પતંગની બાજુઓ જુઓ."],
  finishTitle: ["A kite has two pairs of equal sides", "पतंग की भुजाओं की दो जोड़ियाँ बराबर होती हैं", "પતંગની બાજુઓની બે જોડી સરખી હોય છે"],
  /* task cards */
  tPredict: ["B and D slide along this line. Which sides stay equal?", "B और D इस रेखा पर खिसकते हैं। कौन-सी भुजाएँ बराबर रहेंगी?", "B અને D આ રેખા પર સરકે છે. કઈ બાજુઓ સરખી રહેશે?"],
  tSet: ["Slide B and D so that OB = {b} cm and OD = {d} cm.", "B और D को खिसकाओ ताकि OB = {b} सेमी और OD = {d} सेमी हो।", "B અને D ને એવા સરકાવો કે OB = {b} સેમી અને OD = {d} સેમી થાય."],
  tSetLen: ["Make a kite with AB = BC = {ab} cm and AD = CD = {ad} cm.", "ऐसी पतंग बनाओ जिसमें AB = BC = {ab} सेमी और AD = CD = {ad} सेमी हो।", "એવો પતંગ બનાવો જેમાં AB = BC = {ab} સેમી અને AD = CD = {ad} સેમી હોય."],
  tRead: ["Work it out. How long is AB?", "हिसाब लगाओ। AB कितनी लंबी है?", "ગણતરી કરો. AB કેટલી લાંબી છે?"],
  tSlide: ["BD stays {bd} cm. Slide to OB = {b1}, OD = {d1}, then OB = {b2}, OD = {d2}.", "BD {bd} सेमी ही रहता है। OB = {b1}, OD = {d1} पर, फिर OB = {b2}, OD = {d2} पर खिसकाओ।", "BD {bd} સેમી જ રહે છે. OB = {b1}, OD = {d1} પર, પછી OB = {b2}, OD = {d2} પર સરકાવો."],
  tSame: ["As B and D slide, what stays the same?", "B और D के खिसकने पर क्या वही रहता है?", "B અને D સરકે ત્યારે શું એનું એ જ રહે છે?"],
  tCutAC: ["Does BD cut AC in half?", "क्या BD, AC को दो बराबर भागों में बाँटता है?", "શું BD, AC ને બે સરખા ભાગમાં વહેંચે છે?"],
  tCutBD: ["Does AC cut BD in half?", "क्या AC, BD को दो बराबर भागों में बाँटता है?", "શું AC, BD ને બે સરખા ભાગમાં વહેંચે છે?"],
  tAlso: ["All four sides are equal. What else is this kite called?", "चारों भुजाएँ बराबर हैं। इस पतंग को और क्या कहते हैं?", "ચારેય બાજુ સરખી છે. આ પતંગને બીજું શું કહેવાય?"],
  tSide: ["How long is each side?", "हर भुजा कितनी लंबी है?", "દરેક બાજુ કેટલી લાંબી છે?"],
  tEq: ["How do the diagonals AC and BD compare?", "विकर्ण AC और BD की तुलना कैसे होती है?", "વિકર્ણ AC અને BD ની સરખામણી કેવી છે?"],
  tCount: ["How many names does this figure earn?", "इस आकृति को कितने नाम मिलते हैं?", "આ આકૃતિને કેટલાં નામ મળે છે?"],
  tRh: ["Is this kite also a rhombus?", "क्या यह पतंग समचतुर्भुज भी है?", "શું આ પતંગ સમચતુષ્કોણ પણ છે?"],
  /* answer options */
  oPairA: ["AB = BC, AD = CD", "AB = BC, AD = CD", "AB = BC, AD = CD"], oPairB: ["AB = AD, BC = CD", "AB = AD, BC = CD", "AB = AD, BC = CD"],
  oAll4: ["All four sides", "चारों भुजाएँ", "ચારેય બાજુ"],
  oPairs: ["Equal side pairs", "भुजाओं की जोड़ियाँ", "બાજુઓની જોડીઓ"], oLens: ["Side lengths", "भुजाओं की लंबाइयाँ", "બાજુઓની લંબાઈ"], oAngB: ["The angle at B", "B का कोण", "B નો ખૂણો"],
  oRhombus: ["Rhombus", "समचतुर्भुज", "સમચતુષ્કોણ"], oRect: ["Rectangle", "आयत", "લંબચોરસ"], oNotKite: ["Not a kite", "पतंग नहीं", "પતંગ નથી"],
  oSquare: ["Square", "वर्ग", "ચોરસ"], oPara: ["Parallelogram", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"], oKite: ["Kite", "पतंग", "પતંગ"],
  oEq: ["AC = BD", "AC = BD", "AC = BD"], oACl: ["AC is longer", "AC लंबा है", "AC લાંબો છે"], oBDl: ["BD is longer", "BD लंबा है", "BD લાંબો છે"],
  /* board words */
  pLens: ["Lengths (cm)", "लंबाइयाँ (सेमी)", "લંબાઈ (સેમી)"], pNames: ["This figure is a:", "यह आकृति है:", "આ આકૃતિ છે:"],
  /* what the pill says */
  sayPredict: ["Guess first. Then we test it.", "पहले अनुमान लगाओ। फिर जाँचेंगे।", "પહેલાં અનુમાન કરો. પછી તપાસીશું."],
  saySet: ["Drag B and D along the line.", "B और D को रेखा पर खींचो।", "B અને D ને રેખા પર ખેંચો."],
  saySlide: ["Drag B or D. BD stays {bd} cm.", "B या D खींचो। BD {bd} सेमी रहता है।", "B કે D ખેંચો. BD {bd} સેમી રહે છે."],
  sayLen: ["Slide until the sides match.", "भुजाएँ मिलने तक खिसकाओ।", "બાજુઓ મળે ત્યાં સુધી સરકાવો."],
  sayPick: ["Look at the kite. Pick an answer.", "पतंग को देखो। उत्तर चुनो।", "પતંગ જુઓ. જવાબ પસંદ કરો."],
  mNow: ["OB = {b} cm, OD = {d} cm", "OB = {b} सेमी, OD = {d} सेमी", "OB = {b} સેમી, OD = {d} સેમી"],
  mSplit: ["Split {b} + {d} done!", "विभाजन {b} + {d} पूरा!", "વિભાજન {b} + {d} પૂરું!"],
  rPredict: ["Good guess! Now slide B and D to test.", "अच्छा अनुमान! अब B और D खिसकाकर जाँचो।", "સરસ અનુમાન! હવે B અને D સરકાવી તપાસો."],
  rKite: ["Kite made! Well done.", "पतंग बन गई! शाबाश।", "પતંગ બન્યો! શાબાશ."],   /* shown over the next question: it must say nothing that answers it */
  rSetLen: ["Both pairs match. Kite made!", "दोनों जोड़ियाँ मिल गईं। पतंग बन गई!", "બંને જોડી મળી ગઈ. પતંગ બન્યો!"],
  rRead: ["Yes! AB = BC = {a} cm.", "हाँ! AB = BC = {a} सेमी।", "હા! AB = BC = {a} સેમી."],
  rSlide: ["Both splits done!", "दोनों विभाजन पूरे!", "બંને વિભાજન પૂરાં!"],
  rSame: ["Yes! Equal pairs and 90° stay.", "हाँ! बराबर जोड़ियाँ और 90° वही रहते हैं।", "હા! સરખી જોડીઓ અને 90° એના એ જ રહે છે."],
  rCutAC: ["Yes! BD cuts AC in half at 90°.", "हाँ! BD, AC को 90° पर आधा काटता है।", "હા! BD, AC ને 90° પર દુભાગે છે."],
  rCutBD: ["No. OB ≠ OD, so BD is not halved.", "नहीं। OB ≠ OD, तो BD आधा नहीं कटता।", "ના. OB ≠ OD, તેથી BD અડધો નથી કપાતો."],
  rAlso: ["Yes! Four equal sides: a rhombus.", "हाँ! चार बराबर भुजाएँ: समचतुर्भुज।", "હા! ચાર સરખી બાજુ: સમચતુષ્કોણ."],
  rSide: ["Each side is {s} cm.", "हर भुजा {s} सेमी है।", "દરેક બાજુ {s} સેમી છે."],
  rEq: ["Yes! AC = BD = {bd} cm.", "हाँ! AC = BD = {bd} सेमी।", "હા! AC = BD = {bd} સેમી."],
  rCount: ["Yes! {n} names, and all are true.", "हाँ! {n} नाम, और सब सही हैं।", "હા! {n} નામ, અને બધાં સાચાં છે."],
  rRh: ["No. {ab} ≠ {ad}, so it is only a kite.", "नहीं। {ab} ≠ {ad}, तो यह सिर्फ़ पतंग है।", "ના. {ab} ≠ {ad}, તેથી આ ફક્ત પતંગ છે."],
  missPred: ["Look at where B and D slide.", "देखो B और D कहाँ खिसकते हैं।", "જુઓ B અને D ક્યાં સરકે છે."],
  missPick: ["Look at the kite again.", "पतंग को फिर देखो।", "પતંગને ફરી જુઓ."],
  missOB: ["OB is {x} cm. It should be {t} cm.", "OB {x} सेमी है। इसे {t} सेमी होना चाहिए।", "OB {x} સેમી છે. તે {t} સેમી હોવો જોઈએ."],
  missOD: ["OD is {x} cm. It should be {t} cm.", "OD {x} सेमी है। इसे {t} सेमी होना चाहिए।", "OD {x} સેમી છે. તે {t} સેમી હોવો જોઈએ."],
  missAB: ["AB is {x} cm. It should be {t} cm.", "AB {x} सेमी है। इसे {t} सेमी होना चाहिए।", "AB {x} સેમી છે. તે {t} સેમી હોવો જોઈએ."],
  missAD: ["AD is {x} cm. It should be {t} cm.", "AD {x} सेमी है। इसे {t} सेमी होना चाहिए।", "AD {x} સેમી છે. તે {t} સેમી હોવો જોઈએ."],
  missSlide: ["Try both splits: {b1} + {d1} and {b2} + {d2}.", "दोनों विभाजन आज़माओ: {b1} + {d1} और {b2} + {d2}।", "બંને વિભાજન અજમાવો: {b1} + {d1} અને {b2} + {d2}."],
  ansSet: ["Here: OB = {b} cm and OD = {d} cm.", "यह रहा: OB = {b} सेमी और OD = {d} सेमी।", "આ રહ્યું: OB = {b} સેમી અને OD = {d} સેમી."],
  ansSlide: ["These are the two splits.", "ये रहे दोनों विभाजन।", "આ રહ્યા બંને વિભાજન."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hP1: ["Which diagonal is fixed? Where do B, D go?", "कौन-सा विकर्ण स्थिर है? B, D कहाँ जाते हैं?", "કયો વિકર્ણ સ્થિર છે? B, D ક્યાં જાય છે?"],
  hP2: ["B and D are equally far from A and C.", "B और D, A तथा C से बराबर दूरी पर हैं।", "B અને D, A તથા C થી સરખા અંતરે છે."],
  hP3: ["So AB = BC and AD = CD, whatever OB, OD.", "इसलिए OB, OD कुछ भी हो, AB = BC और AD = CD।", "તેથી OB, OD ગમે તે હોય, AB = BC અને AD = CD."],
  hS1: ["AC is fixed. B and D slide on the line.", "AC स्थिर है। B और D रेखा पर खिसकते हैं।", "AC સ્થિર છે. B અને D રેખા પર સરકે છે."],
  hS2: ["Count the marks from O along the line.", "O से रेखा पर निशान गिनो।", "O થી રેખા પર નિશાન ગણો."],
  hS3: ["B needs {b} marks left, D {d} marks right.", "B बाईं ओर {b} निशान, D दाईं ओर {d} निशान।", "B ડાબી બાજુ {b} નિશાન, D જમણી બાજુ {d} નિશાન."],
  hSL1: ["OB + OD is always {bd}. Drag B or D.", "OB + OD हमेशा {bd} रहता है। B या D खींचो।", "OB + OD હંમેશા {bd} રહે છે. B કે D ખેંચો."],
  hSL2: ["First make OB {b1} and OD {d1}.", "पहले OB {b1} और OD {d1} करो।", "પહેલાં OB {b1} અને OD {d1} કરો."],
  hSL3: ["Then drag B to {b2}. D goes to {d2}.", "फिर B को {b2} पर खींचो। D {d2} पर जाएगा।", "પછી B ને {b2} પર ખેંચો. D {d2} પર જશે."],
  hSm1: ["Watch the marks on the sides.", "भुजाओं के निशान देखो।", "બાજુઓ પરનાં નિશાન જુઓ."],
  hSm2: ["Do the lengths change? Do the pairs?", "क्या लंबाइयाँ बदलती हैं? क्या जोड़ियाँ?", "શું લંબાઈ બદલાય છે? જોડીઓ બદલાય છે?"],
  hSm3: ["Lengths change. Pairs and 90° stay.", "लंबाई बदलती है। जोड़ियाँ और 90° नहीं।", "લંબાઈ બદલાય છે. જોડીઓ અને 90° નહીં."],
  hCA1: ["Look at AO and OC. Are they equal?", "AO और OC देखो। क्या वे बराबर हैं?", "AO અને OC જુઓ. શું તેઓ સરખા છે?"],
  hCA2: ["The marks show AO and OC are equal.", "निशान दिखाते हैं कि AO और OC बराबर हैं।", "નિશાન બતાવે છે કે AO અને OC સરખા છે."],
  hCA3: ["AO = OC = {ao} cm, so O is the midpoint.", "AO = OC = {ao} सेमी, तो O मध्य बिंदु है।", "AO = OC = {ao} સેમી, તેથી O મધ્યબિંદુ છે."],
  hCB1: ["Compare OB and OD.", "OB और OD की तुलना करो।", "OB અને OD ની સરખામણી કરો."],
  hCB2: ["Is O the middle of BD?", "क्या O, BD का मध्य बिंदु है?", "શું O, BD નો મધ્યબિંદુ છે?"],
  hCB3: ["OB = {b} cm, OD = {d} cm. Compare them.", "OB = {b} सेमी, OD = {d} सेमी। तुलना करो।", "OB = {b} સેમી, OD = {d} સેમી. સરખાવો."],
  hAl1: ["Count the equal sides now.", "अब बराबर भुजाएँ गिनो।", "હવે સરખી બાજુઓ ગણો."],
  hAl2: ["Four equal sides: kite or something more?", "चार बराबर भुजाएँ: पतंग या कुछ और?", "ચાર સરખી બાજુ: પતંગ કે બીજું કંઈ?"],
  hAl3: ["A kite with four equal sides is a rhombus.", "चार बराबर भुजाओं वाली पतंग समचतुर्भुज है।", "ચાર સરખી બાજુવાળો પતંગ સમચતુષ્કોણ છે."],
  hSd1: ["Look at triangle AOB. Where is the 90°?", "त्रिभुज AOB देखो। 90° कहाँ है?", "ત્રિકોણ AOB જુઓ. 90° ક્યાં છે?"],
  hSd2: ["Use the right triangle with AO and OB.", "AO और OB वाला समकोण त्रिभुज लो।", "AO અને OB વાળો કાટકોણ ત્રિકોણ લો."],
  hSd3: ["AO² + OB² = {a2} + {q2} = {s2}.", "AO² + OB² = {a2} + {q2} = {s2}।", "AO² + OB² = {a2} + {q2} = {s2}."],
  hEq1: ["Read AC, OB and OD on the right.", "दाईं ओर AC, OB और OD पढ़ो।", "જમણી બાજુ AC, OB અને OD વાંચો."],
  hEq2: ["BD = OB + OD. Work it out.", "BD = OB + OD। हिसाब लगाओ।", "BD = OB + OD. ગણતરી કરો."],
  hEq3: ["BD = {b} + {d}. Compare it with AC = {ac}.", "BD = {b} + {d}। इसकी AC = {ac} से तुलना करो।", "BD = {b} + {d}. તેને AC = {ac} સાથે સરખાવો."],
  hCt1: ["Is it a square? A rhombus? A kite?", "क्या यह वर्ग है? समचतुर्भुज? पतंग?", "શું તે ચોરસ છે? સમચતુષ્કોણ? પતંગ?"],
  hCt2: ["Is it also a rectangle? A parallelogram?", "क्या यह आयत भी है? समांतर चतुर्भुज भी?", "શું તે લંબચોરસ પણ છે? સમાંતર ચતુષ્કોણ પણ?"],
  hCt3: ["Count every name that is true.", "हर सही नाम गिनो।", "દરેક સાચું નામ ગણો."],
  hLn1: ["AB depends on OB. AD depends on OD.", "AB, OB पर निर्भर है। AD, OD पर।", "AB, OB પર આધારિત છે. AD, OD પર."],
  hLn2: ["Slide B until AB reads {a} cm.", "AB {a} सेमी होने तक B खिसकाओ।", "AB {a} સેમી થાય ત્યાં સુધી B સરકાવો."],
  hLn3: ["Try OB = {b} cm and OD = {d} cm.", "OB = {b} सेमी और OD = {d} सेमी आज़माओ।", "OB = {b} સેમી અને OD = {d} સેમી અજમાવો."],
  hRh1: ["Are all four sides equal?", "क्या चारों भुजाएँ बराबर हैं?", "શું ચારેય બાજુ સરખી છે?"],
  hRh2: ["Compare AB with AD.", "AB की AD से तुलना करो।", "AB ની AD સાથે સરખામણી કરો."],
  hRh3: ["{ab} cm and {ad} cm are different.", "{ab} सेमी और {ad} सेमी अलग हैं।", "{ab} સેમી અને {ad} સેમી જુદા છે."],
  /* working (the hint card) */
  wHalf: ["O is the midpoint of AC: AO = OC = {ao} cm.", "O, AC का मध्य बिंदु है: AO = OC = {ao} सेमी।", "O એ AC નો મધ્યબિંદુ છે: AO = OC = {ao} સેમી."],
  wSide: ["{x}² = {ao}² + {o}² = {s2}, so {x} = {s} cm.", "{x}² = {ao}² + {o}² = {s2}, इसलिए {x} = {s} सेमी।", "{x}² = {ao}² + {o}² = {s2}, તેથી {x} = {s} સેમી."],
  wPairs: ["B and D are equally far from A and C: AB = BC and AD = CD.", "B और D, A तथा C से बराबर दूरी पर हैं: AB = BC और AD = CD।", "B અને D, A તથા C થી સરખા અંતરે છે: AB = BC અને AD = CD."],
  wSplit: ["{b} + {d}: {s1} cm and {s2} cm.", "{b} + {d}: {s1} सेमी और {s2} सेमी।", "{b} + {d}: {s1} સેમી અને {s2} સેમી."],
  wBD: ["BD cuts AC in half. AC cuts BD in half only if OB = OD.", "BD, AC को आधा काटता है। AC, BD को तभी आधा काटता है जब OB = OD हो।", "BD, AC ને અડધો કાપે છે. AC, BD ને ત્યારે જ અડધો કાપે જ્યારે OB = OD હોય."],
  wRhombus: ["All sides {s} cm: a kite with 4 equal sides is a rhombus.", "सब भुजाएँ {s} सेमी: चार बराबर भुजाओं वाली पतंग समचतुर्भुज है।", "બધી બાજુ {s} સેમી: ચાર સરખી બાજુવાળો પતંગ સમચતુષ્કોણ છે."],
  wDiag: ["AC = BD = {bd} cm, they cross at 90° and cut each other in half.", "AC = BD = {bd} सेमी, वे 90° पर कटते हैं और एक-दूसरे को आधा काटते हैं।", "AC = BD = {bd} સેમી, તેઓ 90° પર છેદે છે અને એકબીજાને અડધા કાપે છે."],
  wNames: ["Square, rhombus, rectangle, parallelogram, kite: {n} names.", "वर्ग, समचतुर्भुज, आयत, समांतर चतुर्भुज, पतंग: {n} नाम।", "ચોરસ, સમચતુષ્કોણ, લંબચોરસ, સમાંતર ચતુષ્કોણ, પતંગ: {n} નામ."],
  wNoRh: ["{a} cm is not {d} cm: it is a kite, not a rhombus.", "{a} सेमी, {d} सेमी नहीं है: यह पतंग है, समचतुर्भुज नहीं।", "{a} સેમી એ {d} સેમી નથી: આ પતંગ છે, સમચતુષ્કોણ નથી."]
});

var KAO = 3, KAC = 6;   /* AO = OC = half of AC; AC = 6 cm is fixed */
function kgeom(ob, od) {
  return { ob: ob, od: od, ab: Math.hypot(KAO, ob), ad: Math.hypot(KAO, od), bd: ob + od,
    angB: 2 * Math.atan(KAO / ob) / D2R, angD: 2 * Math.atan(KAO / od) / D2R,
    rh: ob === od, par: ob === od, rect: ob === od && ob + od === KAC };
}
function kNames(g) { var n = []; if (g.rh && g.rect) n.push("oSquare"); if (g.rh) n.push("oRhombus"); if (g.rect) n.push("oRect"); if (g.par) n.push("oPara"); n.push("oKite"); return n; }
var KG = { ox: 0, oy: 0, k: 40, mx: 7 };

var RR = [
  { steps: ["pickP", "set", "pickRead"], mx: 7, start: [3, 4], tgt: [2, 6], rset: "rKite" },
  { steps: ["slide", "pickSame"], mx: 7, start: [4, 4], coupled: 8, splits: [[3, 5], [1, 7]], tgt: [1, 7] },
  { steps: ["set", "pickCutAC", "pickCutBD"], mx: 6, start: [4, 4], tgt: [2, 5], rset: "rKite" },
  { steps: ["set", "pickAlso", "pickSide"], mx: 5, start: [3, 5], tgt: [4, 4], rset: "rKite" },
  { steps: ["set", "pickEq", "pickCount"], mx: 5, start: [4, 2], tgt: [3, 3], rset: "rKite", names: true },
  { steps: ["set", "pickRh"], mx: 6, start: [2, 3], tgt: [4, 5], byLen: true, rset: "rSetLen" }
];
function kSlots(r) {
  var t = r.tgt, g = kgeom(t[0], t[1]), sp = r.splits || [[0, 0], [0, 0]];
  return { b: fmt(g.ob), d: fmt(g.od), a: fmt(g.ab, 2), ab: fmt(g.ab, 2), ad: fmt(g.ad, 2), s: fmt(g.ab, 2), bd: r.coupled ? fmt(r.coupled) : fmt(g.bd), ac: fmt(KAC), ao: fmt(KAO),
    b1: fmt(sp[0][0]), d1: fmt(sp[0][1]), b2: fmt(sp[1][0]), d2: fmt(sp[1][1]), n: kNames(g).length,
    a2: fmt(KAO * KAO), q2: fmt(g.ob * g.ob), s2: fmt(KAO * KAO + g.ob * g.ob), x: "AB" };
}
function kUnit(n) { return fmt(n, 2) + " " + tr("cm"); }
function kRot(a, i) { return a.slice(i).concat(a.slice(0, i)); }

/* ---- the multiple-choice steps: question key, answer options (computed from the geometry) and the right-answer text ---- */
function kPick(r, id) {
  var t = r.tgt, g = kgeom(t[0], t[1]), L = function (k) { return tr(k); };
  switch (id) {
    case "pickP": return { q: "tPredict", opts: [L("oPairB"), L("oPairA"), L("oAll4")], ans: L("oPairA"), right: "rPredict", miss: "missPred", h: ["hP1", "hP2", "hP3"] };
    case "pickRead": return { q: "tRead", opts: [kUnit(g.ad), kUnit(g.ab), kUnit(KAO + g.ob)], ans: kUnit(g.ab), right: "rRead", miss: "missPick", h: ["hSd1", "hSd2", "hSd3"] };
    case "pickSame": return { q: "tSame", opts: [L("oLens"), L("oPairs"), L("oAngB")], ans: L("oPairs"), right: "rSame", miss: "missPick", h: ["hSm1", "hSm2", "hSm3"] };
    case "pickCutAC": return { q: "tCutAC", opts: [L("yes"), L("no")], ans: L("yes"), right: "rCutAC", miss: "missPick", h: ["hCA1", "hCA2", "hCA3"] };
    case "pickCutBD": return { q: "tCutBD", opts: [L("yes"), L("no")], ans: g.ob === g.od ? L("yes") : L("no"), right: "rCutBD", miss: "missPick", h: ["hCB1", "hCB2", "hCB3"] };
    case "pickAlso": return { q: "tAlso", opts: [L("oRect"), L("oNotKite"), L("oRhombus")], ans: L("oRhombus"), right: "rAlso", miss: "missPick", h: ["hAl1", "hAl2", "hAl3"] };
    case "pickSide": return { q: "tSide", opts: [kUnit(KAO + g.ob), kUnit(g.ab), kUnit(g.ob)], ans: kUnit(g.ab), right: "rSide", miss: "missPick", h: ["hSd1", "hSd2", "hSd3"] };
    case "pickEq": return { q: "tEq", opts: [L("oACl"), L("oBDl"), L("oEq")], ans: g.bd === KAC ? L("oEq") : g.bd > KAC ? L("oBDl") : L("oACl"), right: "rEq", miss: "missPick", h: ["hEq1", "hEq2", "hEq3"] };
    case "pickCount": { var n = kNames(g).length; return { q: "tCount", opts: [String(n - 1), String(n), String(n - 3), String(n - 2)], ans: String(n), right: "rCount", miss: "missPick", h: ["hCt1", "hCt2", "hCt3"] }; }
    case "pickRh": return { q: "tRh", opts: [L("yes"), L("no")], ans: g.rh ? L("yes") : L("no"), right: "rRh", miss: "missPick", h: ["hRh1", "hRh2", "hRh3"] };
  }
  return null;
}
function kJudgeSet(r, w) {
  var t = r.tgt;
  if (w.ob === t[0] && w.od === t[1]) return null;
  var g = kgeom(w.ob, w.od), tg = kgeom(t[0], t[1]);
  if (r.byLen) return w.ob !== t[0] ? { k: "missAB", x: fmt(g.ab, 2), t: fmt(tg.ab, 2) } : { k: "missAD", x: fmt(g.ad, 2), t: fmt(tg.ad, 2) };
  return w.ob !== t[0] ? { k: "missOB", x: fmt(w.ob), t: fmt(t[0]) } : { k: "missOD", x: fmt(w.od), t: fmt(t[1]) };
}
function kNote(w, r) {   /* remember which splits have been shown */
  if (!r.coupled || w.ob + w.od !== r.coupled) return;
  var lo = Math.min(w.ob, w.od), fresh = false;
  r.splits.forEach(function (sp) { if (sp[0] === lo && w.vis.indexOf(lo) < 0) { w.vis.push(lo); fresh = true; } });
  if (fresh) { sfx.ok(); say(tr("mSplit", { b: w.ob, d: w.od }), "good"); }
}
function kMove(side, v) {   /* side "B" or "D"; v = the distance from O in cm, raw. The result snaps to whole cm. */
  var w = S.w, r = roundOf(), n = clampN(Math.round(v), 1, r.coupled ? r.coupled - 1 : r.mx), ob = w.ob, od = w.od;
  if (side === "B") { ob = n; if (r.coupled) od = r.coupled - n; } else { od = n; if (r.coupled) ob = r.coupled - n; }
  if (ob === w.ob && od === w.od) return;
  w.ob = ob; w.od = od; w.moved = true; sfx.tick(); say(tr("mNow", { b: ob, d: od }), "info"); kNote(w, r);
}

/* ---- drawing ---- */
function kHandle(g, p, name) {   /* the grab target; drawn LAST so nothing sits on top of it */
  var h = grp(g, { "data-drag": name }); el("circle", { cx: p[0], cy: p[1], r: 48, fill: "transparent" }, h);
  el("circle", { cx: p[0], cy: p[1], r: 25, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, h);
  [-1, 1].forEach(function (s) { var a = [p[0] + s * 44, p[1]]; el("path", { d: pathOf([a, [a[0] - s * 14, a[1] - 11], [a[0] - s * 14, a[1] + 11]]), fill: C.purple, "pointer-events": "none" }, h); });
}
function kChip(g, x, y, w, h, label, val, col) {   /* a fixed-size readout: the name on the left, the number on the right */
  el("rect", { x: x, y: y, width: w, height: h, rx: h / 2, fill: "#fff", stroke: col || C.hair, "stroke-width": 3 }, g);
  txt(g, label, x + 16, y + h / 2 + T.micro * 0.35, { size: "micro", fill: C.ink });
  var t = txt(g, val, x + w - 14, y + h / 2 + T.micro * 0.35, { size: "micro", anchor: "end", weight: REG, fill: C.ink });
  if (measure(label, T.micro) + measure(val, T.micro, REG) + 44 > w) t.setAttribute("font-size", 29);
}
function kPassed(r, step) { var i = r.steps.indexOf(step); return i < 0 || S.closed || S.si > i; }
function kHidden(r, id) {   /* the read-outs that ARE the answer of a question still to come in this round: "?" until it is answered */
  var h = {};
  if (id === "pickP") h.AB = h.BC = h.CD = h.DA = 1;
  if (!kPassed(r, "pickRead")) h.AB = h.BC = 1;   /* BC = AB: hiding AB alone would leave its number on the board */
  if (!kPassed(r, "pickSide")) h.AB = h.BC = h.CD = h.DA = 1;
  if (!kPassed(r, "pickEq")) h.BD = 1;
  if (r.names && !S.closed) h.names = 1;
  return h;
}
function kPanel(g, x, y, pw, r, w, gm, id, cols) {
  var cw = (pw - 10) / 2, h = 44, pitch = 52, y0 = y + 40, hid = kHidden(r, id);
  function v(k, s) { return hid[k] ? "?" : s; }
  txt(g, tr("pLens"), x + 4, y + 26, { size: "micro", weight: REG, fill: C.inkSoft });
  var rows = [[["AB", v("AB", fmt(gm.ab, 2)), cols[0]], ["BC", v("BC", fmt(gm.ab, 2)), cols[0]]],
    [["CD", v("CD", fmt(gm.ad, 2)), cols[1]], ["DA", v("DA", fmt(gm.ad, 2)), cols[1]]]];
  rows.push([["OB", fmt(w.ob), null], ["OD", fmt(w.od), null]]);
  rows.push([["AC", fmt(KAC), null], ["BD", v("BD", fmt(gm.bd)), null]]);
  if (!r.names) rows.push([["∠B", fmt(gm.angB, 1) + "°", null], ["∠D", fmt(gm.angD, 1) + "°", null]]);
  rows.forEach(function (rw, i) { rw.forEach(function (c, j) { kChip(g, x + j * (cw + 10), y0 + i * pitch, cw, h, c[0], c[1], c[2]); }); });
  if (r.names && !hid.names) {   /* the list of names answers "how many names?": only once the round is closed */
    var ny = y0 + rows.length * pitch + 32;
    txt(g, tr("pNames"), x + 4, ny, { size: "micro", weight: REG, fill: C.inkSoft });
    kNames(gm).forEach(function (k, i) { txt(g, "• " + tr(k), x + 12, ny + 38 + i * 38, { size: "micro", fill: C.ink, maxw: pw - 20 }); });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { ob: r.start[0], od: r.start[1], moved: false, drag: "", vis: [] }; },
  task: function (r, id) {
    var s = kSlots(r);
    if (id === "set") return r.byLen ? tr("tSetLen", s) : tr("tSet", s);
    if (id === "slide") return tr("tSlide", s);
    return tr(kPick(r, id).q);
  },
  say: function (r, id) {
    if (id === "pickP") return tr("sayPredict");
    if (id === "set") return tr(r.byLen ? "sayLen" : "saySet");
    if (id === "slide") return tr("saySlide", kSlots(r));
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "slide") return r.splits.every(function (sp) { return w.vis.indexOf(sp[0]) >= 0; });
    return !!w.moved;
  },
  judge: function (r, id, w) {
    if (id === "slide") return r.splits.every(function (sp) { return w.vis.indexOf(sp[0]) >= 0; }) ? null : { k: "missSlide" };
    return kJudgeSet(r, w);
  },
  reveal: function (r, id, w) {
    if (id === "slide") { w.vis = r.splits.map(function (sp) { return sp[0]; }); w.ob = r.splits[1][0]; w.od = r.splits[1][1]; }
    else { w.ob = r.tgt[0]; w.od = r.tgt[1]; }
    w.moved = true; w.drag = "";
  },
  pick: function (r, id) { var p = kPick(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { var g = kgeom(r.tgt[0], r.tgt[1]); return r.coupled ? "OB + OD = " + fmt(r.coupled) : "AB = BC = " + fmt(g.ab, 2) + ", AD = CD = " + fmt(g.ad, 2); },
  msg: function (r, id, kind, j) {
    var s = kSlots(r);
    if (id === "set") {
      if (kind === "right") return tr(r.rset, s);
      if (kind === "ans") return tr(r.byLen ? "rSetLen" : "ansSet", s);
      return tr(j.k, { x: j.x, t: j.t });
    }
    if (id === "slide") {
      if (kind === "right") return tr("rSlide");
      if (kind === "ans") return tr("ansSlide");
      return tr("missSlide", s);
    }
    var p = kPick(r, id);
    if (kind === "right") return tr(p.right, s);
    if (kind === "ans") return tr("ansPick");
    return tr(p.miss);
  },
  hints: function (r, id) {
    var s = kSlots(r);
    if (id === "set") return r.byLen ? [tr("hLn1"), tr("hLn2", s), tr("hLn3", s)] : [tr("hS1"), tr("hS2"), tr("hS3", s)];
    if (id === "slide") return [tr("hSL1", s), tr("hSL2", s), tr("hSL3", s)];
    return kPick(r, id).h.map(function (k) { return tr(k, s); });
  },
  working: function (r) {
    var s = kSlots(r), g = kgeom(r.tgt[0], r.tgt[1]);
    function side(x, o) { return tr("wSide", { x: x, o: fmt(o), ao: fmt(KAO), s2: fmt(KAO * KAO + o * o), s: fmt(Math.hypot(KAO, o), 2) }); }
    var i = RR.indexOf(r);
    if (i === 0) return [tr("wHalf", s), side("AB", g.ob), side("AD", g.od)];
    if (i === 1) return [tr("wPairs")].concat(r.splits.map(function (sp) { var q = kgeom(sp[0], sp[1]); return tr("wSplit", { b: sp[0], d: sp[1], s1: fmt(q.ab, 2), s2: fmt(q.ad, 2) }); }));
    if (i === 2) return [tr("wHalf", s), tr("wBD")];
    if (i === 3) return [side("AB", g.ob), tr("wRhombus", s)];
    if (i === 4) return [tr("wDiag", s), tr("wNames", s)];
    return [side("AB", g.ob), side("AD", g.od), tr("wNoRh", { a: fmt(g.ab, 2), d: fmt(g.ad, 2) })];
  },
  snap: function (r, w) {
    var g = kgeom(w.ob, w.od), hid = S.screen === "walk" ? kHidden(r, stepId()) : {};
    function v(k, x) { return hid[k] ? null : +x.toFixed(2); }   /* getState must not carry what the board hides */
    return { pointB: { OB: w.ob }, pointD: { OD: w.od }, lengthAC: KAC, sides: { AB: v("AB", g.ab), BC: v("BC", g.ab), CD: v("CD", g.ad), DA: v("DA", g.ad) }, cardIndex: S.i };
  },
  solve: function (r, id, w) {
    if (id === "slide") { this.reveal(r, id, w); w.vis = r.splits.map(function (sp) { return sp[0]; }); }
    else if (id === "set") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) { if (id === "set") { w.ob = r.tgt[0] === 1 ? 2 : 1; w.od = r.tgt[1]; w.moved = true; } },
  introArt: function (g, x, y, w, h) {
    var c = [x + w / 2, y + h / 2], A = [c[0], c[1] - 110], B = [c[0] - 70, c[1]], C2 = [c[0], c[1] + 110], D = [c[0] + 150, c[1]];
    el("path", { d: pathOf([A, B, C2, D]), fill: "#fff", stroke: C.coral, "stroke-width": 8, "stroke-linejoin": "round" }, g);
    gline(g, A, C2, "#2B2F3A", 4); gline(g, B, D, "#2B2F3A", 4);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (id !== "set" && id !== "slide") return;
    if (kind === "down" && (name === "B" || name === "D")) w.drag = name;
    else if (kind === "move" && w.drag) kMove(w.drag, w.drag === "B" ? (KG.ox - x) / KG.k : (x - KG.ox) / KG.k);
    else if (kind === "up" && !moved && name === "") { if (Math.abs(y - KG.oy) < 70) kMove(x < KG.ox ? "B" : "D", Math.abs(x - KG.ox) / KG.k); }
    if (kind === "up" || kind === "cancel") w.drag = "";
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), act = id === "set" || id === "slide", q = id === "pickP";
    var pw = 360, px = bw - 36 - pw, sx = 44, sw = px - 24 - sx;
    /* fit the kite to the board for THIS step: an action step fits the whole drag range, a pick step fits the kite itself; centred both ways */
    var eL = act ? r.mx : w.ob, eR = act ? r.mx : w.od, mH = act ? 66 : 52, top = r.coupled && !act ? 128 : 62, bot = 114;   /* the split chips sit top-left: only a pick step moves the kite under them */
    var k = Math.min((sw - 2 * mH) / (eL + eR), (bh - top - bot) / 6);
    var ox = sx + mH + eL * k + (sw - 2 * mH - (eL + eR) * k) / 2, oy = top + (bh - top - bot - 6 * k) / 2 + 3 * k;
    var A = [ox, oy - 3 * k], Cc = [ox, oy + 3 * k], O = [ox, oy], B = [ox - w.ob * k, oy], D = [ox + w.od * k, oy], gm = kgeom(w.ob, w.od), i;
    KG = { ox: ox, oy: oy, k: k, mx: r.mx };
    var lo = Math.ceil((sx + 16 - ox) / k), hi = Math.floor((sx + sw - 16 - ox) / k), ry = Cc[1] + 40;   /* the cm ruler: its own band under C, away from the sides */
    gline(g, [sx + 6, oy], [sx + sw - 6, oy], "#B9B1A0", 3, "6 10");   /* the line B and D slide along */
    for (i = lo; i <= hi; i++) if (i) gline(g, [ox + i * k, oy - 9], [ox + i * k, oy + 9], "#9A927F", 3);
    gline(g, [ox + lo * k, ry], [ox + hi * k, ry], "#9A927F", 3);
    for (i = lo; i <= hi; i++) { gline(g, [ox + i * k, ry - 8], [ox + i * k, ry + 8], "#9A927F", 3); txt(g, String(Math.abs(i)), ox + i * k, ry + 42, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft }); }
    [B, D].forEach(function (p) { gline(g, [p[0], oy + 16], [p[0], ry - 10], C.purple, 2, "4 8"); });   /* where B and D read on the ruler (outside the kite) */
    var fig = grp(g, { "data-fig": "kite" });
    el("path", { d: pathOf([A, B, Cc, D]), fill: "#fff", "fill-opacity": 0.7 }, fig);
    var cols = gm.rh ? [C.purple, C.purple] : [C.coral, C.accent], segs = [[A, B, 0], [B, Cc, 0], [Cc, D, 1], [D, A, 1]];
    segs.forEach(function (s) { gline(fig, s[0], s[1], q ? "#2B2F3A" : cols[s[2]], 8); });
    if (!q) segs.forEach(function (s) { equalTicks(fig, s[0], s[1], gm.rh ? 1 : s[2] + 1, "#fff", 18); equalTicks(fig, s[0], s[1], gm.rh ? 1 : s[2] + 1, cols[s[2]], 13); });
    gline(fig, A, Cc, "#2B2F3A", 4); gline(fig, B, D, "#2B2F3A", 4);
    if (!q) {
      rightAngleMark(fig, O, [ox, oy - 30], [ox + 30, oy], 22, C.good);
      equalTicks(fig, A, O, 1, C.good, 13); equalTicks(fig, O, Cc, 1, C.good, 13);
      if (gm.ob === gm.od) { equalTicks(fig, B, O, 2, C.good, 13); equalTicks(fig, O, D, 2, C.good, 13); }
    }
    pointDot(fig, A, "A", { dx: 20, dy: -14, r: 10 }); pointDot(fig, Cc, "C", { dx: 22, dy: 12, r: 10 });
    pointDot(fig, O, "O", w.ob >= w.od ? { dx: -12, dy: -18, anchor: "end", r: 8 } : { dx: 14, dy: 40, r: 8 });   /* the O label goes to the roomier side, off the sides */
    pointDot(fig, B, "B", { dx: -22, dy: -20, anchor: "end", r: 12, fill: C.purple, ink: C.purple }); pointDot(fig, D, "D", { dx: 22, dy: -20, r: 12, fill: C.purple, ink: C.purple });
    kPanel(g, px, 28, pw, r, w, gm, id, [q ? C.hair : cols[0], q ? C.hair : cols[1]]);
    if (r.coupled) r.splits.forEach(function (sp, j) {   /* the two splits to show */
      var done = w.vis.indexOf(sp[0]) >= 0, cx = sx + 8 + j * 156;
      el("rect", { x: cx, y: 30, width: 144, height: 46, rx: 23, fill: done ? C.goodPale : "#fff", stroke: done ? C.good : C.hair, "stroke-width": 3 }, g);
      txt(g, sp[0] + " + " + sp[1], cx + (done ? 84 : 72), 30 + 23 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: done ? C.goodDark : C.ink });
      if (done) tickMark(g, cx + 28, 30 + 24, 16, C.good);
    });
    if (act && !S.closed) { kHandle(g, B, "B"); kHandle(g, D, "D"); }   /* handles last */
  },
  geo: function () { return { ox: KG.ox, oy: KG.oy, k: KG.k, ob: S.w.ob, od: S.w.od, vis: S.w.vis }; },
  pillKeys: { sayPredict: 0, saySet: 0, saySlide: { bd: 8 }, sayLen: 0, sayPick: 0, mNow: { b: 3, d: 5 }, mSplit: { b: 3, d: 5 }, rPredict: 0, rKite: 0, rSetLen: 0,
    rRead: { a: "3.61" }, rSlide: 0, rSame: 0, rCutAC: 0, rCutBD: 0, rAlso: 0, rSide: { s: "5" }, rEq: { bd: 6 }, rCount: { n: 5 }, rRh: { ab: "5", ad: "5.83" },
    missPred: 0, missPick: 0, missOB: { x: "3", t: "2" }, missOD: { x: "5", t: "6" }, missAB: { x: "4.24", t: "5" }, missAD: { x: "4.24", t: "5.83" },
    missSlide: { b1: 3, d1: 5, b2: 1, d2: 7 }, ansSet: { b: 2, d: 6 }, ansSlide: 0, ansPick: 0,
    hP1: 0, hP2: 0, hP3: 0, hS1: 0, hS2: 0, hS3: { b: 2, d: 6 }, hSL1: { bd: 8 }, hSL2: { b1: 3, d1: 5 }, hSL3: { b2: 1, d2: 7 }, hSm1: 0, hSm2: 0, hSm3: 0,
    hCA1: 0, hCA2: 0, hCA3: { ao: 3 }, hCB1: 0, hCB2: 0, hCB3: { b: 2, d: 5 }, hAl1: 0, hAl2: 0, hAl3: 0, hSd1: 0, hSd2: 0, hSd3: { a2: 9, q2: 16, s2: 25 },
    hEq1: 0, hEq2: 0, hEq3: { b: 3, d: 3, ac: 6 }, hCt1: 0, hCt2: 0, hCt3: 0, hLn1: 0, hLn2: { a: "5" }, hLn3: { b: 4, d: 5 }, hRh1: 0, hRh2: 0, hRh3: { ab: "5", ad: "5.83" } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "kite_slider" });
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
