// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch1_viral_newtools/class8_ch1_gap_between_squares.html ("Gap Between Squares", M2.S8.T8.C56.2D1; the HTML's own id was class8_ch1_gap_between_squares).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S8.T8.C56.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Gap Between Squares board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Gap Between Squares"></svg>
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
/* Gap Between Squares · M2.S8.T8.C56.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 1 A Square and A Cube.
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
var TOOL_ID = "M2.S8.T8.C56.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  button(g, "core:go", "Let's go", x + w - 60 - 340, y + 36, 340, 68, tr("gGo"),   /* on the title row: at the bottom it sat on top of the cards whenever the task card took two lines (board shorter) */
    function () { S.guide = null; sfx.tick(); R.lastAct = now(); say(stageSay()); invalidate(); }, { kind: "primary", size: "prompt" });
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
var SAVE_KEY = "c8ch1:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Gap Between Squares
// KEY: gap_between_squares
// PICS: hero_gap

/* NCERT Ganita Prakash Grade 8 ch 1, "Gaps between squares". Between n^2 and (n+1)^2 there are exactly 2n whole numbers, not n:
   the gap is the odd number 2n + 1 and the numbers strictly between are one fewer.
   Learning object: a strip of whole numbers with the squares drawn as tall flags, two handles that snap to a pair of neighbouring squares,
   and (for big squares, where counting is hopeless) the rule gap - 1 = 2n.
   The child does the counting: the gap, the numbers between and the count are drawn only AFTER the child has answered the count
   (educator feedback 2026-11-23: the boxes, the gap and a "take 1 off" message used to give the count away before it was asked).
   Every number on the board is computed here from n; nothing is typed in by hand. */
Object.assign(STR, {
  title: ["Gap Between Squares", "वर्गों के बीच का अंतर", "ચોરસ વચ્ચેનું અંતર"],
  blurb: ["Slide the flags. Count the numbers between two squares.", "झंडे खिसकाओ। दो वर्गों के बीच की संख्याएँ गिनो।", "ધ્વજ ખસેડો. બે ચોરસ વચ્ચેની સંખ્યાઓ ગણો."],
  finishTitle: ["Between n² and the next square: 2n numbers", "n² और अगले वर्ग के बीच: 2n संख्याएँ", "n² અને પછીના ચોરસ વચ્ચે: 2n સંખ્યાઓ"],
  /* the first-time "How to play" card */
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Drag a purple handle, or tap a flag.", "बैंगनी हैंडल खींचो या झंडे को छुओ।", "જાંબલી હેન્ડલ ખેંચો અથવા ધ્વજને અડકો."],
  g2: ["Type a number on the keys. Press Check.", "बटनों से संख्या लिखो। जाँचें दबाओ।", "બટનોથી સંખ્યા લખો. તપાસો દબાવો."],
  /* tasks */
  tSet: ["Slide the flags to the squares {lo} and {hi}.", "झंडों को वर्ग {lo} और {hi} पर ले जाओ।", "ધ્વજને ચોરસ {lo} અને {hi} પર લઈ જાઓ."],
  tCount: ["How many numbers are between {lo} and {hi}?", "{lo} और {hi} के बीच कितनी संख्याएँ हैं?", "{lo} અને {hi} ની વચ્ચે કેટલી સંખ્યાઓ છે?"],
  tGap: ["Work out the gap: {hi} − {lo} = ?", "अंतर निकालो: {hi} − {lo} = ?", "તફાવત કાઢો: {hi} − {lo} = ?"],
  tRoot: ["{s} is a square number. Type its square root.", "{s} एक वर्ग संख्या है। उसका वर्गमूल लिखो।", "{s} એક ચોરસ સંખ્યા છે. તેનું વર્ગમૂળ લખો."],
  tNext: ["Type the next square number after {s}.", "{s} के बाद की अगली वर्ग संख्या लिखो।", "{s} પછીની આગળની ચોરસ સંખ્યા લખો."],
  tCmp: ["{lo} = n², n = {n}. Which equals the count {c}?", "{lo} = n², n = {n}। गिनती {c} किसके बराबर है?", "{lo} = n², n = {n}. ગણતરી {c} કોના બરાબર છે?"],
  tTwice: ["The count {c} is twice which number?", "गिनती {c} किस संख्या की दुगुनी है?", "ગણતરી {c} કઈ સંખ્યાથી બમણી છે?"],
  tLonger: ["From {a} to {b} the counts go {l}. So the runs get…", "{a} से {b} तक गिनती {l} होती है। तो कतारें…", "{a} થી {b} સુધી ગણતરી {l} થાય છે. તો હરોળ…"],
  tRule: ["The count is {c}. Which rule gave it?", "गिनती {c} है। यह किस नियम से मिली?", "ગણતરી {c} છે. આ કયા નિયમથી મળી?"],
  oLonger: ["Longer", "लंबी", "લાંબી"], oShorter: ["Shorter", "छोटी", "ટૂંકી"], oSame: ["The same", "वैसी ही", "એટલી જ"],
  /* the pill while a step is open */
  sSet: ["Drag a purple handle, or tap a flag.", "बैंगनी हैंडल खींचो या झंडे को छुओ।", "જાંબલી હેન્ડલ ખેંચો અથવા ધ્વજને અડકો."],
  sCount: ["Type the count, then press Check.", "गिनती लिखो, फिर जाँचें दबाओ।", "ગણતરી લખો, પછી તપાસો દબાવો."],
  sGap: ["Subtract the two squares.", "दोनों वर्गों को घटाओ।", "બંને ચોરસને બાદ કરો."],
  sBig: ["Too many to count. Use the rule.", "गिनने को बहुत हैं। नियम लगाओ।", "ગણવા માટે બહુ છે. નિયમ વાપરો."],
  sRoot: ["Think: which number times itself?", "सोचो: कौन-सी संख्या अपने से गुणा?", "વિચારો: કઈ સંખ્યા પોતાનાથી ગુણાય?"],
  sNext: ["Add 1 to the root, then square it.", "वर्गमूल में 1 जोड़ो, फिर वर्ग करो।", "વર્ગમૂળમાં 1 ઉમેરો, પછી વર્ગ કરો."],
  sPick: ["Look at the lit numbers. Pick one.", "जगमगाती संख्याएँ देखो। एक चुनो।", "ચમકતી સંખ્યાઓ જુઓ. એક પસંદ કરો."],
  /* right */
  rSet: ["Flags on {lo} and {hi}.", "झंडे {lo} और {hi} पर हैं।", "ધ્વજ {lo} અને {hi} પર છે."],
  rCount: ["Yes! {c} numbers lie between.", "सही! बीच में {c} संख्याएँ हैं।", "સાચું! વચ્ચે {c} સંખ્યાઓ છે."],
  rCount3: ["Yes! {c} numbers between, not {n}.", "सही! बीच में {c} संख्याएँ, {n} नहीं।", "સાચું! વચ્ચે {c} સંખ્યાઓ, {n} નહીં."],
  rCountBig: ["{c} = 2 × {n}. The rule works!", "{c} = 2 × {n}। नियम काम करता है!", "{c} = 2 × {n}. નિયમ કામ કરે છે!"],
  rGap: ["Yes, the gap is {g}.", "सही, अंतर {g} है।", "સાચું, તફાવત {g} છે."],
  rRoot: ["Yes, {r} × {r} = {s}.", "सही, {r} × {r} = {s}।", "સાચું, {r} × {r} = {s}."],
  rNext: ["Yes! {m} × {m} = {x}.", "सही! {m} × {m} = {x}।", "સાચું! {m} × {m} = {x}."],
  rPick: ["Right! {c} = 2 × {n}.", "सही! {c} = 2 × {n}।", "સાચું! {c} = 2 × {n}."],
  rLonger: ["Right! Squares get rarer.", "सही! वर्ग दूर-दूर होते जाते हैं।", "સાચું! ચોરસ દૂર-દૂર આવતા જાય છે."],
  /* miss: about the method, never the count */
  mSet: ["Those flags are on {a} and {b}. Try again.", "झंडे {a} और {b} पर हैं। फिर कोशिश करो।", "ધ્વજ {a} અને {b} પર છે. ફરી પ્રયત્ન કરો."],
  mCountRoot: ["{g} is the root. Count each number between.", "{g} वर्गमूल है। बीच की हर संख्या गिनो।", "{g} વર્ગમૂળ છે. વચ્ચેની દરેક સંખ્યા ગણો."],
  mCountGap: ["The two ends are not between. Count again.", "दोनों सिरे बीच में नहीं आते। फिर गिनो।", "બંને છેડા વચ્ચે નથી આવતા. ફરી ગણો."],
  mCountElse: ["Not {g}. Count each number between.", "{g} नहीं। बीच की हर संख्या गिनो।", "{g} નથી. વચ્ચેની દરેક સંખ્યા ગણો."],
  mBigRoot: ["{g} is the root. Use the gap rule.", "{g} वर्गमूल है। अंतर वाला नियम लगाओ।", "{g} વર્ગમૂળ છે. તફાવતનો નિયમ વાપરો."],
  mBigElse: ["Not {g}. Gap, then take 1 off.", "{g} नहीं। अंतर लो, फिर 1 घटाओ।", "{g} નથી. તફાવત લો, પછી 1 ઘટાડો."],
  mGap: ["Work out {hi} − {lo} again.", "{hi} − {lo} फिर से निकालो।", "{hi} − {lo} ફરી કાઢો."],
  mRootX: ["Not {g}. {g} × {g} = {gg}.", "{g} नहीं। {g} × {g} = {gg}।", "{g} નથી. {g} × {g} = {gg}."],
  mNextX: ["Not {g}. Work out {m} × {m}.", "{g} नहीं। {m} × {m} निकालो।", "{g} નથી. {m} × {m} કાઢો."],
  mCmN: ["n = {n}, but the count is {c}.", "n = {n}, पर गिनती {c} है।", "n = {n}, પણ ગણતરી {c} છે."],
  mCmG: ["2n + 1 = {g} is the gap, not the count.", "2n + 1 = {g} अंतर है, गिनती नहीं।", "2n + 1 = {g} તફાવત છે, ગણતરી નહીં."],
  mTw: ["2 × {p} = {x}, not {c}.", "2 × {p} = {x}, {c} नहीं।", "2 × {p} = {x}, {c} નહીં."],
  mRl: ["{p} = {x}, not {c}.", "{p} = {x}, {c} नहीं।", "{p} = {x}, {c} નહીં."],
  mLgS: ["Shorter runs would have smaller counts.", "छोटी कतारों में गिनती कम होती।", "ટૂંકી હરોળમાં ગણતરી ઓછી હોત."],
  mLgE: ["The same runs would have equal counts.", "वैसी ही कतारों में गिनती बराबर होती।", "એટલી જ હરોળમાં ગણતરી સરખી હોત."],
  mPick: ["Look at the lit numbers once more.", "जगमगाती संख्याएँ एक बार और देखो।", "ચમકતી સંખ્યાઓ ફરી એક વાર જુઓ."],
  /* answer shown */
  aSet: ["The flags go on {lo} and {hi}.", "झंडे {lo} और {hi} पर जाते हैं।", "ધ્વજ {lo} અને {hi} પર જાય છે."],
  aCountP: ["The count is {c}.", "गिनती {c} है।", "ગણતરી {c} છે."],
  aCount: ["The count is {c}, which is 2 × {n}.", "गिनती {c} है, यानी 2 × {n}।", "ગણતરી {c} છે, એટલે કે 2 × {n}."],
  aGap: ["The gap is {g}: {hi} − {lo}.", "अंतर {g} है: {hi} − {lo}।", "તફાવત {g} છે: {hi} − {lo}."],
  aRoot: ["{r} × {r} = {s}. The root is {r}.", "{r} × {r} = {s}। वर्गमूल {r} है।", "{r} × {r} = {s}. વર્ગમૂળ {r} છે."],
  aNext: ["Next square: {m} × {m} = {x}.", "अगला वर्ग: {m} × {m} = {x}।", "આગળનો ચોરસ: {m} × {m} = {x}."],
  aPick: ["The green answer is shown.", "हरा उत्तर दिखाया है।", "લીલો જવાબ બતાવ્યો છે."],
  /* hints: orienting, strategic, specific (none states the answer) */
  hOrient: ["Which two squares are the ends of the gap?", "अंतर के दोनों सिरे कौन-से दो वर्ग हैं?", "તફાવતના બંને છેડા કયા બે ચોરસ છે?"],
  hStrat: ["Gap minus 1, or twice the smaller root.", "अंतर घटा 1, या छोटे वर्गमूल का दुगुना।", "તફાવત ઓછા 1, અથવા નાના વર્ગમૂળનો બમણો."],
  hSpec: ["{a} and {b}: {b} − {a} − 1 = {c}, which is 2 × {n}.", "{a} और {b}: {b} − {a} − 1 = {c}, यानी 2 × {n}।", "{a} અને {b}: {b} − {a} − 1 = {c}, એટલે કે 2 × {n}."],
  hSet1: ["Find {lo} and {hi} on the strip.", "पट्टी पर {lo} और {hi} ढूँढो।", "પટ્ટી પર {lo} અને {hi} શોધો."],
  hSet2: ["Each handle jumps from flag to flag.", "हर हैंडल एक झंडे से अगले झंडे पर कूदता है।", "દરેક હેન્ડલ એક ધ્વજથી બીજા ધ્વજ પર કૂદે છે."],
  hSet3: ["Both flags must sit on {lo} and {hi}.", "दोनों झंडे {lo} और {hi} पर होने चाहिए।", "બંને ધ્વજ {lo} અને {hi} પર હોવા જોઈએ."],
  hGap2: ["Bigger square minus smaller square.", "बड़ा वर्ग घटा छोटा वर्ग।", "મોટો ચોરસ બાદ નાનો ચોરસ."],
  hGap3: ["Work out {hi} − {lo}.", "{hi} − {lo} निकालो।", "{hi} − {lo} કાઢો."],
  hRoot1: ["Which number times itself gives {s}?", "कौन-सी संख्या अपने से गुणा होकर {s} देती है?", "કઈ સંખ્યા પોતાનાથી ગુણાઈને {s} આપે છે?"],
  hRoot2: ["It lies between {a} × {a} and {b} × {b}.", "यह {a} × {a} और {b} × {b} के बीच है।", "તે {a} × {a} અને {b} × {b} ની વચ્ચે છે."],
  hRoot3: ["{s} ends in 1: the root ends in 1 or 9.", "{s} का अंतिम अंक 1: वर्गमूल 1 या 9 पर खत्म।", "{s} નો છેલ્લો અંક 1: વર્ગમૂળ 1 કે 9 પર પૂરું"],
  hNext1: ["The next square comes from the next root.", "अगला वर्ग अगले वर्गमूल से मिलता है।", "આગળનો ચોરસ આગળના વર્ગમૂળથી મળે છે."],
  hNext2: ["The next root is {r} + 1 = {m}.", "अगला वर्गमूल {r} + 1 = {m} है।", "આગળનું વર્ગમૂળ {r} + 1 = {m} છે."],
  hNext3: ["Work out {m} × {m}.", "{m} × {m} निकालो।", "{m} × {m} કાઢો."],
  hCm1: ["Compare the count {c} with n = {n}.", "गिनती {c} की तुलना n = {n} से करो।", "ગણતરી {c} ને n = {n} સાથે સરખાવો."],
  hCm2: ["Work out 2n and 2n + 1 for n = {n}.", "n = {n} के लिए 2n और 2n + 1 निकालो।", "n = {n} માટે 2n અને 2n + 1 કાઢો."],
  hCm3: ["2 × {n} = ? Is that the count?", "2 × {n} = ? क्या यही गिनती है?", "2 × {n} = ? શું એ જ ગણતરી છે?"],
  hPk1: ["Compare the count {c} with the roots.", "गिनती {c} की वर्गमूलों से तुलना करो।", "ગણતરી {c} ને વર્ગમૂળો સાથે સરખાવો."],
  hTw2: ["Which number, added to itself, makes {c}?", "कौन-सी संख्या खुद में जुड़कर {c} बनती है?", "કઈ સંખ્યા પોતાનામાં ઉમેરતાં {c} બને?"],
  hTw3: ["Halve {c}. Which option do you get?", "{c} का आधा करो। कौन-सा विकल्प मिला?", "{c} નું અડધું કરો. કયો વિકલ્પ મળ્યો?"],
  hRl2: ["One option is the gap, not the count.", "एक विकल्प अंतर है, गिनती नहीं।", "એક વિકલ્પ તફાવત છે, ગણતરી નહીં."],
  hRl3: ["Work out each option. Which makes {c}?", "हर विकल्प निकालो। कौन-सा {c} बनाता है?", "દરેક વિકલ્પ કાઢો. કયો {c} બનાવે છે?"],
  hLg1: ["Look at the counts: {l}.", "गिनतियाँ देखो: {l}।", "ગણતરીઓ જુઓ: {l}."],
  hLg2: ["Does each count get bigger or smaller?", "क्या हर गिनती बढ़ती है या घटती है?", "દરેક ગણતરી વધે છે કે ઘટે છે?"],
  hLg3: ["{a} has {x} between, {b} has {y}. Compare.", "{a} के बीच {x}, {b} के बीच {y}। तुलना करो।", "{a} વચ્ચે {x}, {b} વચ્ચે {y}. સરખાવો."],
  /* the working card */
  wRule: ["Between n² and the next square there are 2n numbers.", "n² और अगले वर्ग के बीच 2n संख्याएँ होती हैं।", "n² અને પછીના ચોરસ વચ્ચે 2n સંખ્યાઓ હોય છે."],
  /* board words */
  gapChip: ["Gap: {a}", "अंतर: {a}", "તફાવત: {a}"],
  betweenChip: ["Between: {c}", "बीच में: {c}", "વચ્ચે: {c}"],
  guessChip: ["Your guess: {g}", "तुम्हारा अनुमान: {g}", "તમારો અંદાજ: {g}"],
  ansChip: ["Your answer: {c}", "तुम्हारा उत्तर: {c}", "તમારો જવાબ: {c}"],
  pairChip: ["Squares: {a} and {b}", "वर्ग: {a} और {b}", "ચોરસ: {a} અને {b}"]
});

/* ord = the order the three options are shown in; pk = what the pick step compares */
var RR = [
  { n: 5, kind: "small", start: 2, steps: ["set", "count", "pick"], pk: "cmp", ord: [0, 1, 2] },
  { n: 7, kind: "small", start: 3, steps: ["set", "count", "pick"], pk: "twice", ord: [1, 2, 0] },
  { n: 3, kind: "small", start: 5, steps: ["set", "count", "pick"], pk: "longer", ord: [0, 1, 2] },
  { n: 16, kind: "big", steps: ["gap", "count", "pick"], pk: "twice", ord: [2, 0, 1] },
  { n: 99, kind: "big", steps: ["count", "pick"], pk: "rule", ord: [2, 1, 0] },
  { n: 31, kind: "find", steps: ["root", "next", "count"] }
];
var LAY = { ox: 70, ow: 1000, yb: 180, ovTop: 100, hy: 206 };
function sqr(k) { return k * k; }
function info(r) { var n = r.n, lo = sqr(n), hi = sqr(n + 1); return { n: n, lo: lo, hi: hi, g: hi - lo, c: hi - lo - 1, m: n + 1, s: lo, t: 2 * n, r: n }; }
function typeStep(id) { return id === "count" || id === "gap" || id === "root" || id === "next"; }
function want(r, id) { var I = info(r); return id === "count" ? I.c : id === "gap" ? I.g : id === "root" ? I.n : id === "next" ? I.hi : -1; }
function startLight(w, c) { w.litN = c; w.litT0 = now(); }   /* the lights are CSS fades, one per number, 130 ms apart: nothing redraws on a timer */
function setPair(w, n) { n = clampN(n, 1, 7); w.touched = true; if (n !== w.n) { w.n = n; sfx.tick(); } }
function setFromX(w, name, x) {
  var v = (x - LAY.ox) / LAY.ow * 63 + 1, k = clampN(Math.round(Math.sqrt(clampN(v, 1, 64))), 1, 8);
  setPair(w, name === "hL" ? k : k - 1);
}
function typeKey(k) {
  var w = S.w; if (S.closed) return;
  if (k === "del") w.txt = w.txt.slice(0, -1);
  else if (w.txt.length < 5) w.txt = w.txt === "0" ? k : w.txt + k;
  sfx.tick();
}
function optVal(s) { var m = /^(\d+) ([×+]) (\d+)$/.exec(s); return m ? (m[2] === "×" ? +m[1] * +m[3] : +m[1] + +m[3]) : parseInt(s, 10); }
function delIcon(g, cx, cy, col) {
  el("path", { d: "M" + (cx - 28) + " " + cy + " l16 -20 h38 v40 h-38 z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  el("path", { d: "M" + (cx - 4) + " " + (cy - 9) + " l16 18 M" + (cx + 12) + " " + (cy - 9) + " l-16 18", fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
}
function flagAt(g, x, yb, label, sel, small) {   /* a tall flag standing on the baseline, its number above */
  var col = sel ? C.accent : "#8FB0D3";
  el("line", { x1: x, y1: yb, x2: x, y2: yb - 46, stroke: sel ? C.accentDark : "#8FB0D3", "stroke-width": 6, "stroke-linecap": "round" }, g);
  el("path", { d: "M" + x + " " + (yb - 46) + " l" + (small ? 20 : 26) + " 8 l" + (small ? -20 : -26) + " 8 z", fill: col }, g);
  el("circle", { cx: x, cy: yb, r: 8, fill: col }, g);
  if (label) txt(g, label, x, yb - 56, { size: "micro", anchor: "middle", fill: sel ? C.accentDark : C.inkSoft, weight: sel ? BOLD : REG });
}
function handle(g, x, yb, col) { el("path", { d: "M" + x + " " + (yb + 12) + " l-17 28 h34 z", fill: col, stroke: "#fff", "stroke-width": 3, "stroke-linejoin": "round" }, g); }
function cell(g, x, y, w, h, t, kind, lit) {   /* t === "" is a number not shown yet: an empty dashed box */
  var fill = kind === "end" ? "url(#gAccent)" : lit ? C.warmPale : "#fff", stroke = kind === "end" ? "none" : lit ? C.warm : C.hair;
  el("rect", { x: x, y: y, width: w, height: h, rx: 14, fill: fill, stroke: t === "" ? "#B8C4D4" : stroke, "stroke-width": lit ? 5 : 3, "stroke-dasharray": t === "" ? "10 8" : null }, g);
  if (t !== "") txt(g, t, x + w / 2, y + h / 2 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: kind === "end" ? "#fff" : lit ? C.warmDark : C.inkSoft });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { n: r.start || r.n, txt: "", guess: null, litN: 0, litT0: 0, know: {}, drag: null, touched: false }; },
  onStep: function (r, id, w) { w.txt = ""; w.guess = null; w.drag = null; },
  task: function (r, id, w) {
    var I = info(r);
    if (id === "set") return tr("tSet", I);
    if (id === "count") return tr("tCount", I);
    if (id === "gap") return tr("tGap", I);
    if (id === "root") return tr("tRoot", I);
    if (id === "next") return tr("tNext", I);
    if (r.pk === "cmp") return tr("tCmp", I);
    if (r.pk === "twice") return tr("tTwice", I);
    if (r.pk === "rule") return tr("tRule", I);
    var l = [], k; for (k = 1; k <= r.n; k++) l.push(2 * k);
    return tr("tLonger", { a: "1–4", b: sqr(r.n) + "–" + sqr(r.n + 1), l: l.join(", ") });
  },
  say: function (r, id) {
    return tr(id === "set" ? "sSet" : id === "count" ? (r.kind === "small" ? "sCount" : "sBig") : id === "gap" ? "sGap" : id === "root" ? "sRoot" : id === "next" ? "sNext" : "sPick");
  },
  ready: function (r, id, w) { return id === "set" ? !!w.touched : w.txt.length > 0; },   /* the flags can be checked anywhere: Check lighting up only on the right pair would give it away */
  judge: function (r, id, w) {
    var I = info(r);
    if (id === "set") return w.n === r.n ? null : { a: sqr(w.n), b: sqr(w.n + 1) };
    var v = parseInt(w.txt, 10), ok = v === want(r, id);
    if (ok) { w.know[id] = true; w.guess = null; if (id === "count" && r.kind === "small") startLight(w, I.c); return null; }   /* the numbers light up one by one only once the child has the count */
    w.guess = v; w.txt = "";
    return { g: v };
  },
  reveal: function (r, id, w) {
    var I = info(r);
    if (id === "set") w.n = r.n;
    else { w.know[id] = true; w.txt = String(want(r, id)); w.guess = null; if (id === "count" && r.kind === "small") startLight(w, I.c); }
  },
  pick: function (r) {
    var I = info(r), base, a;
    if (r.pk === "cmp") { base = ["n", "2n", "2n + 1"]; a = base[1]; }   /* bare forms: with the values on the buttons the count would just be matched */
    else if (r.pk === "twice") { base = [String(I.n), String(I.n + 1), String(I.g)]; a = base[0]; }
    else if (r.pk === "rule") { base = ["2 × " + I.n, "2 × " + (I.n + 1), I.n + " + " + (I.n + 1)]; a = base[0]; }
    else { base = [tr("oLonger"), tr("oShorter"), tr("oSame")]; a = base[0]; }
    return { opts: r.ord.map(function (i) { return base[i]; }), ans: a };
  },
  truth: function (r) { return r.pk ? ENG.pick(r).ans : String(info(r).c); },
  secrets: function (r, id) {   /* what must not be on screen before this step is answered (the leak probe reads it) */
    var I = info(r);
    if (id === "count") return I.c === RR.length ? ["2 × " + I.n] : [String(I.c), "2 × " + I.n];   /* 9 and 16 give 6, which is also the shell's "Score a of 6" round total: not a leak */
    if (id === "gap") return [String(I.g)];
    if (id === "root") return [String(I.n)];
    if (id === "next") return [String(I.hi)];
    if (r.pk === "cmp" || r.pk === "twice" || r.pk === "rule") return ["2 × " + I.n];
    return [];
  },
  msg: function (r, id, kind, j) {
    var I = info(r), big = r.kind !== "small", hasPick = r.steps.indexOf("pick") >= 0;
    if (id === "set") return tr(kind === "ans" ? "aSet" : kind === "right" ? "rSet" : "mSet", kind === "miss" ? j : I);
    if (id === "count") {
      if (kind === "right") return tr(hasPick ? (r.pk === "longer" ? "rCount3" : "rCount") : "rCountBig", I);   /* "2 × n" is what the pick step asks: it is said only where no pick follows */
      if (kind === "ans") return tr(hasPick ? "aCountP" : "aCount", I);
      if (j.g === I.n) return tr(big ? "mBigRoot" : "mCountRoot", j);
      if (j.g === I.g) return tr("mCountGap");
      return tr(big ? "mBigElse" : "mCountElse", j);
    }
    if (id === "gap") return kind === "right" ? tr("rGap", I) : kind === "ans" ? tr("aGap", I) : tr("mGap", I);
    if (id === "root") return kind === "right" ? tr("rRoot", I) : kind === "ans" ? tr("aRoot", I) : tr("mRootX", { g: j.g, gg: sqr(j.g) });
    if (id === "next") return kind === "right" ? tr("rNext", { m: I.m, x: I.hi }) : kind === "ans" ? tr("aNext", { m: I.m, x: I.hi }) : tr("mNextX", { g: j.g, m: I.m });
    if (kind === "right") return tr(r.pk === "longer" ? "rLonger" : "rPick", I);
    if (kind === "ans") return tr("aPick");
    var p = ENG.pick(r), o = typeof S.chosen === "number" ? p.opts[S.chosen] : null;   /* the miss is about the option the child picked */
    if (o == null) return tr("mPick");
    if (r.pk === "cmp") return tr(o === "n" ? "mCmN" : "mCmG", I);
    if (r.pk === "twice") return tr("mTw", { p: o, x: 2 * optVal(o), c: I.c });
    if (r.pk === "rule") return tr("mRl", { p: o, x: optVal(o), c: I.c });
    return tr(o === tr("oShorter") ? "mLgS" : "mLgE");
  },
  hints: function (r, id) {
    var I = info(r), ex = r.n === 5 ? { a: 16, b: 25, c: 8, n: 4 } : { a: 25, b: 36, c: 10, n: 5 }, d = Math.floor(Math.sqrt(I.lo) / 10) * 10;
    if (id === "set") return [tr("hSet1", I), tr("hSet2"), tr("hSet3", I)];
    if (id === "gap") return [tr("hOrient"), tr("hGap2"), tr("hGap3", I)];
    if (id === "root") return [tr("hRoot1", I), tr("hRoot2", { a: d, b: d + 10 }), tr("hRoot3", I)];
    if (id === "next") return [tr("hNext1"), tr("hNext2", I), tr("hNext3", I)];
    if (id === "count") return [tr("hOrient"), tr("hStrat"), tr("hSpec", ex)];
    if (r.pk === "longer") { var l = [], k; for (k = 1; k <= r.n; k++) l.push(2 * k); return [tr("hLg1", { l: l.join(", ") }), tr("hLg2"), tr("hLg3", { a: "1–4", x: 2, b: sqr(r.n) + "–" + sqr(r.n + 1), y: 2 * r.n })]; }
    if (r.pk === "cmp") return [tr("hCm1", I), tr("hCm2", I), tr("hCm3", I)];
    if (r.pk === "twice") return [tr("hPk1", I), tr("hTw2", I), tr("hTw3", I)];
    return [tr("hPk1", I), tr("hRl2"), tr("hRl3", I)];
  },
  working: function (r) { var I = info(r); return [I.hi + " − " + I.lo + " = " + I.g, I.g + " − 1 = " + I.c, I.c + " = 2 × " + I.n, tr("wRule")]; },
  snap: function (r, w, id) {
    var find = r.kind === "find", o = { cardIndex: S.i, typed: w.txt };   /* the last card gives only 961: its roots go to the host once the child has found them */
    if (!find || w.know.root) o.lowerRoot = w.n;
    if (!find || w.know.next) o.upperRoot = w.n + 1;
    if (w.know.gap || w.know.count) o.gap = sqr(w.n + 1) - sqr(w.n);   /* host state follows the board: nothing before the child has it */
    if (w.know.count) o.between = info(r).c;
    return o;
  },
  solve: function (r, id, w) { if (id === "set") { w.n = r.n; w.touched = true; } else w.txt = String(want(r, id)); },
  wrong: function (r, id, w) {
    if (id === "set") { w.n = r.n === 7 ? 6 : 7; w.touched = true; }
    else w.txt = id === "count" ? String(r.n) : id === "gap" ? "1" : id === "root" ? "30" : "1000";
  },
  selfcheck: function () {   /* every stored answer re-derived by listing the numbers one by one */
    var bad = [];
    RR.forEach(function (r, k) {
      var I = info(r), n = r.n, between = 0, v, p, hits;
      for (v = n * n + 1; v < (n + 1) * (n + 1); v++) between++;
      if (between !== I.c || between !== 2 * n) bad.push("round " + (k + 1) + ": count " + I.c + " vs listed " + between);
      if (I.g !== between + 1 || I.g !== 2 * n + 1) bad.push("round " + (k + 1) + ": gap " + I.g);
      if (want(r, "root") !== Math.round(Math.sqrt(I.lo)) || want(r, "next") !== sqr(Math.round(Math.sqrt(I.lo)) + 1)) bad.push("round " + (k + 1) + ": root/next");
      if (!r.pk) return;
      p = ENG.pick(r);
      if (p.opts.indexOf(p.ans) < 0) { bad.push("round " + (k + 1) + ": answer not among the options"); return; }
      if (r.pk === "cmp") hits = p.opts.filter(function (o) { return (o === "n" ? n : o === "2n" ? 2 * n : 2 * n + 1) === between; });
      else if (r.pk === "twice") hits = p.opts.filter(function (o) { return 2 * optVal(o) === between; });
      else if (r.pk === "rule") hits = p.opts.filter(function (o) { return optVal(o) === between; });
      else { var c = []; for (v = 1; v <= n; v++) c.push(2 * v); hits = c.every(function (x, i) { return !i || x > c[i - 1]; }) ? [tr("oLonger")] : []; }
      if (hits.length !== 1 || hits[0] !== p.ans) bad.push("round " + (k + 1) + ": pick " + r.pk + " has " + hits.length + " right options");
    });
    return bad;
  },
  geo: function () { return { ox: LAY.ox, ow: LAY.ow, yb: LAY.yb, hy: LAY.hy, n: S.w.n, lo: sqr(S.w.n), hi: sqr(S.w.n + 1), txt: S.w.txt }; },
  introArt: function (g, x, y, w, h) { var yb = y + h - 50, k; for (k = 1; k <= 4; k++) flagAt(g, x + 60 + k * (w - 120) / 5, yb, String(k * k), true, false); },
  guideKey: function () { return "play"; },
  guide: function () { return [{ pic: "drag", t: tr("g1") }, { pic: "keys", t: tr("g2") }]; },
  guideArt: function (g, pic, cx, cy) {
    if (pic === "drag") {
      var yb = cy + 6;
      el("line", { x1: cx - 150, y1: yb, x2: cx + 150, y2: yb, stroke: "#B8C4D4", "stroke-width": 5, "stroke-linecap": "round" }, g);
      flagAt(g, cx - 90, yb, "", false, true); flagAt(g, cx + 90, yb, "", true, true);
      handle(g, cx - 20, yb, C.purple);
      el("path", { d: "M" + (cx + 8) + " " + (yb + 26) + " h66 m-14 -12 l14 12 l-14 12", fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    } else {
      ["1", "2", "3"].forEach(function (k, i) {
        var x = cx - 110 + i * 76;
        el("rect", { x: x, y: cy - 34, width: 66, height: 66, rx: 14, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
        txt(g, k, x + 33, cy + 10, { size: "label", anchor: "middle", fill: C.accent });
      });
    }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (id !== "set" || S.closed) return;
    if (kind === "down" && (name === "hL" || name === "hR")) w.drag = name;
    else if (kind === "move" && w.drag) setFromX(w, w.drag, x);
    else if (kind === "up" || kind === "cancel") {
      if (kind === "up" && !moved && name === "" && y > LAY.ovTop - 10 && y < LAY.hy + 50) {   /* a tap on a flag moves the nearest handle there */
        var k = clampN(Math.round(Math.sqrt(clampN((x - LAY.ox) / LAY.ow * 63 + 1, 1, 64))), 1, 8);
        if (k > w.n + 1) setPair(w, k - 1); else if (k < w.n) setPair(w, k);
      }
      w.drag = null;
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), I = info(r), big = r.kind !== "small", K = w.know, open = !S.closed, i, v;
    var kp = typeStep(id) && open, setp = id === "set", ky = bh - 40 - 104, known = !!K.count;   /* known: the count has been answered - only now are the numbers between drawn */
    var lo = sqr(w.n), hi = sqr(w.n + 1), cnt = hi - lo - 1, slack = Math.max(0, bh - 518);
    var ox = 70, ow = bw - 140, xr = 150, yb, cellsY, cellH;
    function xOf(val) { return ox + (val - 1) * ow / 63; }
    /* ---- the chips row: your answer (right), then only what the child already knows (left) ---- */
    var limit = bw - 44, x = 44;
    if (kp) {
      var ansTxt = tr("ansChip", { c: w.txt || "_" }), ww = Math.max(280, measure(ansTxt, T.micro) + 34);
      chip(grp(g, { "data-own": "1" }), bw - 44 - ww / 2, 70, ansTxt, { minw: ww, stroke: C.purple }); limit = bw - 44 - ww - 14;
    }
    function put(text, o, own) { var wd = Math.max((o && o.minw) || 0, measure(text, T.micro) + 34); if (x + wd > limit) return; chip(own ? grp(g, { "data-own": "1" }) : g, x + wd / 2, 70, text, o); x += wd + 14; }
    if (K.gap || known) put(tr("gapChip", { a: hi + " − " + lo + " = " + (hi - lo) }), { fill: C.warmPale, stroke: C.warm }, !!K.gap);   /* round 4: the child's own answer from the gap step */
    if (known) put(tr("betweenChip", { c: cnt }), { fill: C.warmPale, stroke: C.warm });
    if (w.guess != null && kp) put(tr("guessChip", { g: w.guess }), { fill: "#FDECE8", stroke: C.coral }, true);
    var fg = grp(g, { "data-fig": "1" });
    /* ---- the strip: every whole number to 64 (small) or the zoomed-out strip (big) ---- */
    if (!big) {
      var lit = known ? cnt : 0, bottomTop = kp || setp ? ky : bh - 26;
      yb = Math.round((94 + bottomTop) / 2 + (known ? -51 : 7));   /* strip (and, once the count is in, the number row) centred in the free space */
      cellsY = yb + 82; cellH = 100;
      el("rect", { x: xOf(lo), y: yb - 18, width: xOf(hi) - xOf(lo), height: 36, rx: 12, fill: C.warmPale }, fg);
      for (v = 1; v <= 64; v++) {
        if (Math.sqrt(v) % 1 === 0) continue;
        el("circle", { cx: xOf(v), cy: yb, r: 4.5, fill: "#B8C4D4" }, fg);
        if (v > lo && v < hi && lit) { var ds = w.litT0 ? animD(w.litT0, (v - lo - 1) * 130, 400) : null; el("circle", { cx: xOf(v), cy: yb, r: 4.5, fill: C.warm, class: ds ? "np-fade" : null, style: ds }, fg); }
      }
      for (i = 1; i <= 8; i++) flagAt(fg, xOf(sqr(i)), yb, String(sqr(i)), sqr(i) === lo || sqr(i) === hi, true);
      if (known) {   /* the numbers between, lit one by one: the "why" after the child's count */
        var cells = [], cw0, tot, st;
        for (v = lo; v <= hi; v++) cells.push({ t: String(v), k: v === lo || v === hi ? "end" : "mid", at: v - lo - 1 });
        cw0 = Math.min(110, (bw - 88 - (cells.length - 1) * 8) / cells.length); tot = cells.length * cw0 + (cells.length - 1) * 8; st = (bw - tot) / 2;
        cells.forEach(function (c, k) {
          var cxx = st + k * (cw0 + 8); cell(fg, cxx, cellsY, cw0, cellH, c.t, c.k, false);
          if (c.k === "mid") { var cs = w.litT0 ? animD(w.litT0, c.at * 130, 400) : null; cell(grp(fg, cs ? { class: "np-fade", style: cs } : {}), cxx, cellsY, cw0, cellH, c.t, c.k, true); }
        });
      }
    } else {
      yb = 194 + slack * 0.25; cellsY = (kp ? 252 : 276) + slack * 0.5; cellH = kp ? 72 : 100;
      var x1 = xr, x2 = bw - xr, L2 = x2 - x1, dcol = known ? C.warm : "#B8C4D4";
      var lw = r.kind === "find" ? (K.root ? r.n + "² = " + lo : "?² = " + lo) : r.n + "² = " + lo;
      var rw = r.kind === "find" ? (K.next ? (r.n + 1) + "² = " + hi : K.root ? (r.n + 1) + "² = ?" : "?") : (r.n + 1) + "² = " + hi;
      /* zoomed out: the strip breaks in the middle, so its dots are not something to count */
      el("line", { x1: x1, y1: yb, x2: x1 + L2 * 0.38, y2: yb, stroke: "#B8C4D4", "stroke-width": 5, "stroke-linecap": "round" }, fg);
      el("line", { x1: x2 - L2 * 0.38, y1: yb, x2: x2, y2: yb, stroke: "#B8C4D4", "stroke-width": 5, "stroke-linecap": "round" }, fg);
      for (i = 1; i <= 8; i++) { el("circle", { cx: x1 + L2 * i / 30, cy: yb, r: 3.5, fill: dcol }, fg); el("circle", { cx: x2 - L2 * i / 30, cy: yb, r: 3.5, fill: dcol }, fg); }
      for (i = -1; i <= 1; i++) el("circle", { cx: x1 + L2 * (0.5 + i * 0.05), cy: yb, r: 6, fill: C.inkSoft }, fg);
      flagAt(fg, x1, yb, lw, true, false); flagAt(fg, x2, yb, rw, K.next || r.kind !== "find", false);
      /* the number row: the two ends; the numbers next to them only once the count is in */
      var hiTxt = r.kind === "find" && !K.next ? "?" : String(hi), bc = [{ t: String(lo), k: "end" }];
      for (i = 1; i <= 3; i++) bc.push({ t: known ? String(lo + i) : "", k: "mid" });
      bc.push({ t: "…", k: "dots" });
      for (i = 3; i >= 1; i--) bc.push({ t: known ? String(hi - i) : "", k: "mid" });
      bc.push({ t: hiTxt, k: "end" });
      var cwb = Math.min(150, (bw - 88 - (bc.length - 1) * 8) / bc.length), totb = bc.length * cwb + (bc.length - 1) * 8, sb = (bw - totb) / 2;
      bc.forEach(function (c, k) {
        var cxx = sb + k * (cwb + 8);
        if (c.k === "dots") { for (var d = -1; d <= 1; d++) el("circle", { cx: cxx + cwb / 2 + d * 18, cy: cellsY + cellH / 2, r: 5, fill: C.inkSoft }, fg); }
        else cell(fg, cxx, cellsY, cwb, cellH, c.t, c.k, c.k === "mid" && known);
      });
      /* the rule line, under the numbers - only when no keypad needs the row (it sat on the keys before) */
      if (!kp && (K.gap || known)) {
        var rl = hi + " − " + lo + " = " + (hi - lo);
        if (known) rl += "  →  " + (hi - lo) + " − 1 = " + I.c;
        if (S.closed) rl += " = 2 × " + I.n;   /* "2 × n" is the pick step's answer: shown once the round is done */
        chip(g, bw / 2, Math.min(cellsY + cellH + 40, bh - 56), rl, { fill: S.closed ? C.goodPale : "#fff", stroke: S.closed ? C.good : C.hair, ink: S.closed ? C.goodDark : C.ink });
      }
    }
    LAY = { ox: ox, ow: ow, yb: yb, ovTop: yb - 94, hy: yb + 26 };
    /* ---- the bottom row: a number keypad, or (setting the flags) the pair the child holds ---- */
    if (kp) {
      var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "del"], kx0 = (bw - (11 * 104 + 10 * 10)) / 2;
      keys.forEach(function (k, j) {
        var kx = kx0 + j * 114, off = (k !== "del" && w.txt.length >= 5) || (k === "del" && !w.txt.length);
        var b = bbtn(g, "k:" + k, k === "del" ? "delete" : "key " + k, kx, ky, 104, 104, k === "del" ? null : k, (function (kk) { return function () { typeKey(kk); }; })(k), { kind: "ghost", size: "xl", disabled: off });
        if (k === "del") delIcon(b, kx + 52, ky + 52, off ? C.inkSoft : C.accent);
      });
    }
    if (setp) { var pw = 520; pill2(grp(g, { "data-own": "1" }), (bw - pw) / 2, ky, pw, 104, tr("pairChip", { a: lo, b: hi }), { size: "label" }); }   /* neutral: no colour says "right" before Check */
    /* ---- the handles go LAST so nothing drawn later can sit on top of them ---- */
    if (!big) {
      var act = setp && open;
      [["hL", lo], ["hR", hi]].forEach(function (h) {
        var hx = xOf(h[1]), hg = grp(g, { "data-drag": h[0] });
        handle(hg, hx, yb, act ? C.purple : "#9AA7B8");
        el("circle", { cx: hx, cy: yb + 26, r: 40, fill: "transparent" }, hg);
      });
    }
  },
  pts: null,
  pillKeys: {
    sSet: 0, sCount: 0, sGap: 0, sBig: 0, sRoot: 0, sNext: 0, sPick: 0,
    rSet: { lo: 49, hi: 64 }, rCount: { c: 198 }, rCount3: { c: 14, n: 7 }, rCountBig: { c: 198, n: 99 }, rGap: { g: 199 }, rRoot: { r: 31, s: 961 }, rNext: { m: 32, x: 1024 }, rPick: { c: 198, n: 99 }, rLonger: 0,
    mSet: { a: 49, b: 64 }, mCountRoot: { g: 99 }, mCountGap: 0, mCountElse: { g: 197 }, mBigRoot: { g: 99 }, mBigElse: { g: 1000 }, mGap: { hi: 289, lo: 256 },
    mRootX: { g: 30, gg: 900 }, mNextX: { g: 1000, m: 32 }, mCmN: { n: 5, c: 10 }, mCmG: { g: 11 }, mTw: { p: 17, x: 34, c: 32 }, mRl: { p: "2 × 100", x: 200, c: 198 }, mLgS: 0, mLgE: 0, mPick: 0,
    aSet: { lo: 49, hi: 64 }, aCountP: { c: 198 }, aCount: { c: 198, n: 99 }, aGap: { g: 199, hi: 10000, lo: 9801 }, aRoot: { r: 31, s: 961 }, aNext: { m: 32, x: 1024 }, aPick: 0,
    hOrient: 0, hStrat: 0, hSpec: { a: 25, b: 36, c: 10, n: 5 }, hSet1: { lo: 49, hi: 64 }, hSet2: 0, hSet3: { lo: 49, hi: 64 }, hGap2: 0, hGap3: { hi: 289, lo: 256 },
    hRoot1: { s: 961 }, hRoot2: { a: 30, b: 40 }, hRoot3: { s: 961 }, hNext1: 0, hNext2: { r: 31, m: 32 }, hNext3: { m: 32 },
    hCm1: { c: 14, n: 7 }, hCm2: { n: 7 }, hCm3: { n: 7 }, hPk1: { c: 198 }, hTw2: { c: 198 }, hTw3: { c: 198 }, hRl2: 0, hRl3: { c: 198 }, hLg1: { l: "2, 4, 6" }, hLg2: 0, hLg3: { a: "1–4", x: 2, b: "9–16", y: 6 }
  }
};
if (qs.get("test") === "1" && qs.get("guide") !== "1") R.guideSeen = { play: 1 };   /* the check scripts drive the board; the guide card is checked with &guide=1 */

SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only */
  steps: function () { return stepsOf(); }, step: function () { return stepId(); }, rounds: function () { return SESSION; },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; },
  solve: function () { if (ENG.solve) ENG.solve(roundOf(), stepId(), S.w); invalidate(); },   /* put the board in a right state for this step */
  wrong: function () { if (ENG.wrong) ENG.wrong(roundOf(), stepId(), S.w); invalidate(); },
  S: function () { return S; }, snap: snapshot, str: STR, pillMsgs: function () { return ENG.pillKeys || []; }, measure: measure, layoutData: layoutData, T: T, tr: tr, setLang: setLang,
  /* the doc probes (docprobe.mjs): strings that must not be visible before Check on THIS step. ENG.secrets(r,id,w) -> [str] is the tool's own; without it the round's truth() text and the part after its "=" are used. */
  secrets: function () {
    var o = []; try {
      if (ENG.secrets) o = (ENG.secrets(roundOf(), stepId(), S.w) || []).slice();
      else { var t = ENG.truth ? ENG.truth(roundOf()) : null; if (t && typeof t === "string") { o.push(t); var k = t.lastIndexOf("="); if (k >= 0 && k < t.length - 1) o.push(t.slice(k + 1).trim()); } }
    } catch (e) {} return o;
  },
  selfcheck: function () { return ENG.selfcheck ? ENG.selfcheck() : null; },   /* ENG.selfcheck() -> [problem strings]: every round's stored answer re-derived by an independent route (and x200 for any randomised round) */
  geo: function () { return ENG.geo ? ENG.geo() : null; },   /* the tool's board geometry, so a check script can aim real mouse events at it */
  toClient: function (x, y) { var m = scene.getScreenCTM(), p = scene.createSVGPoint(); p.x = x; p.y = y; var q = p.matrixTransform(m); return [q.x, q.y]; }
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "gap_between_squares" });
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
