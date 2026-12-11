// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch5_viral_newtools/class8_ch5_nines_and_ones.html ("Nines and Ones: Remainders by 9", M2.S15.T15.C112.2D1; the HTML's own id was class8_ch5_nines_and_ones).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S15.T15.C112.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Nines and Ones: Remainders by 9 board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Nines and Ones: Remainders by 9"></svg>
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
/* Nines and Ones: Remainders by 9 · M2.S15.T15.C112.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 5.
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
var TOOL_ID = "M2.S15.T15.C112.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Nines and Ones: Remainders by 9
// KEY: nines_and_ones
// PICS: hero_nines

/* NCERT Ganita Prakash Grade 8 ch 5 "Number Play", Shortcuts for 9 and 3.
   Learning object: place-value BLOCKS. Every block of 10, 100, 1000 ... is a block of nines plus ONE (10 = 9 + 1, 100 = 99 + 1).
   Each place value has its own block (rod, flat, cube, rod of cubes, flat of cubes), one copy per unit of the digit, fanned so every copy shows.
   Split: the corner one of every copy breaks out and flies to the tray; the body that stays is the nines. The tray never shows a count:
   the child counts, and makes the groups of nine (or three) by drawing round the dots. What is left is the remainder = the digit sum's remainder.
   Every number on the board is read from the tool's own state. */
Object.assign(STR, {
  title: ["Nines and Ones: Remainders by 9", "नौ और इकाइयाँ: 9 से शेषफल", "નવ અને એકમ: 9 થી શેષ"],
  blurb: ["Split blocks into nines and one. Find the remainder.", "ब्लॉक को नौ और एक में बाँटो। शेषफल ढूँढो।", "બ્લોકને નવ અને એકમાં વહેંચો. શેષ શોધો."],
  finishTitle: ["Remainders found with blocks", "ब्लॉक से शेषफल ढूँढा", "બ્લોકથી શેષ શોધ્યો"],
  /* words on the board */
  trayW: ["Tray", "ट्रे", "ટ્રે"], lLoose: ["Loose ones", "खुली इकाइयाँ", "છૂટા એકમ"], lGroups: ["Groups of {d}", "{d} के समूह", "{d} ના જૂથ"],
  lSplit: ["Split", "बाँटो", "વહેંચો"],
  yourNum: ["Your number", "तुम्हारी संख्या", "તમારી સંખ્યા"], target: ["Remainder {m} on ÷ {d}", "÷ {d} पर शेषफल {m}", "÷ {d} પર શેષ {m}"],
  typeHere: ["Blocks appear as you type.", "टाइप करते ही ब्लॉक दिखेंगे।", "ટાઇપ કરતાં બ્લોક દેખાશે."],
  digSum: ["Digit sum: {e}", "अंकों का योग: {e}", "અંકોનો સરવાળો: {e}"],
  /* task cards */
  tSplit: ["Split the blocks of {n}.", "{n} के ब्लॉक बाँटो।", "{n} ના બ્લોક વહેંચો."],
  tLoose: ["How many loose ones in the tray?", "ट्रे में कितनी खुली इकाइयाँ हैं?", "ટ્રેમાં કેટલા છૂટા એકમ છે?"],
  tGroupAsk: ["Make groups of {d}. Find the remainder of {n} ÷ {d}.", "{d} के समूह बनाओ। {n} ÷ {d} का शेषफल ढूँढो।", "{d} ના જૂથ બનાવો. {n} ÷ {d} નો શેષ શોધો."],
  tGroup: ["Make groups of {d} with the loose ones.", "खुली इकाइयों से {d} के समूह बनाओ।", "છૂટા એકમથી {d} ના જૂથ બનાવો."],
  tBuild: ["Make a number with remainder {m} on ÷ {d}.", "ऐसी संख्या बनाओ जिसका ÷ {d} पर शेषफल {m} हो।", "એવી સંખ્યા બનાવો જેનો ÷ {d} પર શેષ {m} હોય."],
  pWhy: ["Why is nothing left for {n}?", "{n} में कुछ क्यों नहीं बचा?", "{n} માં કશું કેમ ન બચ્યું?"],
  pDiv: ["Is {n} divisible by {d}?", "क्या {n}, {d} से विभाज्य है?", "શું {n}, {d} થી વિભાજ્ય છે?"],
  pEnds9: ["{n} ends in 9. Divisible by 9?", "{n} के अंत में 9 है। 9 से विभाज्य?", "{n} ના છેડે 9 છે. 9 થી વિભાજ્ય?"],
  /* answer choices (kept short: one line) */
  oEach9: ["Each 9 makes 9 ones", "हर 9 से 9 इकाइयाँ", "દરેક 9 થી 9 એકમ"], oZero: ["Zeros make 9 ones", "शून्य से 9 इकाइयाँ", "શૂન્યથી 9 એકમ"], oLast: ["Only the last 9", "सिर्फ़ आख़िरी 9", "ફક્ત છેલ્લો 9"],
  oYesNone: ["Yes, none left", "हाँ, कुछ नहीं बचा", "હા, કશું બચ્યું નથી"], oNoLeft: ["No, {n} left", "नहीं, {n} बचे", "ના, {n} બચ્યા"], oYesEnds9: ["Yes, it ends in 9", "हाँ, अंत में 9 है", "હા, છેડે 9 છે"],
  /* the line under the board */
  sSplit: ["Tap Split under each block.", "हर ब्लॉक के नीचे बाँटो दबाओ।", "દરેક બ્લોક નીચે વહેંચો દબાવો."],
  sLoose: ["Count the ones in the tray.", "ट्रे की इकाइयाँ गिनो।", "ટ્રેના એકમ ગણો."],
  sGroup: ["Draw around {d} dots to make a group.", "समूह बनाने के लिए {d} बिंदुओं को घेरो।", "જૂથ બનાવવા {d} ટપકાંને ઘેરો."],
  sGroupAsk: ["Make the groups. Then type what is left.", "समूह बनाओ। फिर जो बचा वह लिखो।", "જૂથ બનાવો. પછી જે બચ્યું તે લખો."],
  sBuild: ["Type a number on the keypad.", "कीपैड पर संख्या लिखो।", "કીપેડ પર સંખ્યા લખો."],
  sPick: ["Look at the tray. Pick an answer.", "ट्रे देखो। उत्तर चुनो।", "ટ્રે જુઓ. જવાબ પસંદ કરો."],
  mSplit: ["Split! {p} = {q} + 1", "बँट गया! {p} = {q} + 1", "વહેંચાયું! {p} = {q} + 1"],
  mGroup: ["A group of {d}!", "{d} का एक समूह!", "{d} નું એક જૂથ!"],
  mNotD: ["A group needs exactly {d} dots.", "एक समूह में ठीक {d} बिंदु चाहिए।", "એક જૂથમાં બરાબર {d} ટપકાં જોઈએ."],
  mHow: ["Draw a loop around {d} dots.", "{d} बिंदुओं के चारों ओर घेरा बनाओ।", "{d} ટપકાંની આસપાસ ઘેરો દોરો."],
  mFirst: ["First make all the groups of {d}.", "पहले {d} के सारे समूह बनाओ।", "પહેલાં {d} ના બધા જૂથ બનાવો."],
  mLong: ["Up to {n} digits.", "{n} अंकों तक।", "{n} અંક સુધી."],
  rSplit: ["All split! One loose one from each block.", "सब बँट गए! हर ब्लॉक से एक इकाई।", "બધા વહેંચાયા! દરેક બ્લોકમાંથી એક એકમ."],
  rNum: ["Yes! The remainder is {r}.", "हाँ! शेषफल {r} है।", "હા! શેષ {r} છે."],
  rLoose: ["Yes! {t} loose ones.", "हाँ! {t} खुली इकाइयाँ।", "હા! {t} છૂટા એકમ."],
  rGrp: ["Right! No more groups of {d} can be made.", "सही! अब {d} का और समूह नहीं बनता।", "સાચું! હવે {d} નું બીજું જૂથ ન બને."],
  rBuild: ["{n} leaves {m}. Well made!", "{n} का शेषफल {m}। बहुत बढ़िया!", "{n} નો શેષ {m}. સરસ!"],
  rPick: ["Right! Loose ones = digit sum.", "सही! खुली इकाइयाँ = अंकों का योग।", "સાચું! છૂટા એકમ = અંકોનો સરવાળો."],
  missNum: ["Not {v}. Look at the tray again.", "{v} नहीं। ट्रे फिर देखो।", "{v} નહીં. ટ્રે ફરી જુઓ."],
  missLeft: ["Not {v}. Count the dots outside the groups.", "{v} नहीं। समूहों के बाहर के बिंदु गिनो।", "{v} નહીં. જૂથની બહારના ટપકાં ગણો."],
  missMore: ["You can still make a group of {d}.", "अभी {d} का एक और समूह बन सकता है।", "હજી {d} નું એક જૂથ બની શકે છે."],
  missBuild: ["{n} leaves {m}, not {r}.", "{n} का शेषफल {m} है, {r} नहीं।", "{n} નો શેષ {m} છે, {r} નહીં."],
  missShort: ["Use two digits or more.", "दो या अधिक अंक लो।", "બે કે વધુ અંક લો."],
  missPick: ["Not quite. Look at the tray.", "ठीक नहीं। ट्रे देखो।", "બરાબર નથી. ટ્રે જુઓ."],
  ansNum: ["The remainder is {r}. See the groups.", "शेषफल {r} है। समूह देखो।", "શેષ {r} છે. જૂથ જુઓ."],
  ansGrp: ["The groups are made. See what is left.", "समूह बना दिए। देखो क्या बचा।", "જૂથ બનાવી દીધા. જુઓ શું બચ્યું."],
  ansLoose: ["There are {t} loose ones.", "{t} खुली इकाइयाँ हैं।", "{t} છૂટા એકમ છે."],
  ansBuild: ["{n} works: it leaves {m}.", "{n} चलेगा: शेषफल {m}।", "{n} ચાલશે: શેષ {m}."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints */
  hO: ["10 ÷ 9 and 100 ÷ 9: what is left over?", "10 ÷ 9 और 100 ÷ 9: क्या बचता है?", "10 ÷ 9 અને 100 ÷ 9: શું વધે છે?"],
  hSplitQ: ["Split a block: how many loose ones?", "ब्लॉक बाँटो: कितनी खुली इकाइयाँ?", "બ્લોક વહેંચો: કેટલા છૂટા એકમ?"],
  hSplit3: ["Tap Split under each block above 1.", "1 से बड़े हर ब्लॉक के नीचे बाँटो दबाओ।", "1 થી મોટા દરેક બ્લોક નીચે વહેંચો દબાવો."],
  hDigit: ["Each digit gives that many loose ones.", "हर अंक उतनी ही खुली इकाइयाँ देता है।", "દરેક અંક એટલા જ છૂટા એકમ આપે છે."],
  hAdd: ["Add the digits to get the loose ones.", "अंक जोड़ो, खुली इकाइयाँ मिल जाएँगी।", "અંકો ઉમેરો, છૂટા એકમ મળી જશે."],
  hCount: ["Count the dots in the tray, row by row.", "ट्रे के बिंदु पंक्ति-पंक्ति गिनो।", "ટ્રેના ટપકાં હરોળ પ્રમાણે ગણો."],
  hG1: ["Draw a loop around {d} dots, then let go.", "{d} बिंदुओं के चारों ओर घेरा बनाकर छोड़ो।", "{d} ટપકાંની આસપાસ ઘેરો દોરી છોડો."],
  hT1: ["What stays behind is fewer than {d}.", "जो बचेगा वह {d} से कम होगा।", "જે બચશે તે {d} થી ઓછું હશે."],
  hLeft: ["Count the dots that are not in a group.", "जो बिंदु किसी समूह में नहीं, उन्हें गिनो।", "જે ટપકાં કોઈ જૂથમાં નથી તે ગણો."],
  hB2: ["Try digits that add up to {m}.", "ऐसे अंक लो जिनका योग {m} हो।", "એવા અંક લો જેનો સરવાળો {m} થાય."],
  hB3: ["A digit sum of {a} or {b} works.", "अंकों का योग {a} या {b} चलेगा।", "અંકોનો સરવાળો {a} કે {b} ચાલે."],
  hP1: ["Think of the loose ones and the groups.", "खुली इकाइयों और समूहों के बारे में सोचो।", "છૂટા એકમ અને જૂથ વિશે વિચારો."],
  hPe: ["{t} loose ones: {q} groups, {r} left.", "{t} खुली इकाइयाँ: {q} समूह, {r} बचे।", "{t} છૂટા એકમ: {q} જૂથ, {r} બચ્યા."],
  /* the first-time "How to play" card (shell ENG.guide) */
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Tap Split. Each block gives one loose one.", "बाँटो दबाओ। हर ब्लॉक एक खुली इकाई देता है।", "વહેંચો દબાવો. દરેક બ્લોક એક છૂટો એકમ આપે છે."],
  g2: ["Draw a loop around 9 dots to make a group.", "9 बिंदुओं को घेरकर एक समूह बनाओ।", "9 ટપકાંને ઘેરીને એક જૂથ બનાવો."],
  g3: ["Count the dots that are left over.", "बचे हुए बिंदु गिनो।", "બચેલા ટપકાં ગણો."],
  /* the working card */
  w1: ["10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1.", "10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1।", "10 = 9 + 1, 100 = 99 + 1, 1000 = 999 + 1."],
  w2: ["The nines divide exactly. Each block leaves one over.", "नौ पूरे बँट जाते हैं। हर ब्लॉक से एक बचता है।", "નવ પૂરા વહેંચાય છે. દરેક બ્લોકમાંથી એક બચે છે."],
  w3: ["So the loose ones are the digit sum: {e}.", "इसलिए खुली इकाइयाँ अंकों का योग हैं: {e}।", "તેથી છૂટા એકમ અંકોનો સરવાળો છે: {e}."]
});

/* Rounds = the six cards of the plan: 427, 7309, 99009, make remainder 5, 123456 (groups of 3), 109.
   ask = the round's one remainder question is typed at the end of the group step (asked once, after the groups are made). */
function nbOptsWhy() { return [{ k: "oLast" }, { k: "oEach9" }, { k: "oZero" }]; }
function nbOptsDiv(r) { var m = nbRem(r); return [{ k: "oNoLeft", n: m + 1 }, { k: "oYesNone" }, { k: "oNoLeft", n: m + 2 }]; }
function nbOptsEnds(r) { return [{ k: "oYesEnds9" }, { k: "oNoLeft", n: nbRem(r) }, { k: "oYesNone" }]; }
var RR = [
  { n: 427, d: 9, ask: true, steps: ["split", "group"] },
  { n: 7309, d: 9, ask: true, steps: ["split", "loose", "group"] },
  { n: 99009, d: 9, steps: ["split", "group", "pick"], pick: { q: "pWhy", opts: nbOptsWhy, ans: 1 } },
  { n: 0, d: 9, build: 5, steps: ["build", "split", "group"] },
  { n: 123456, d: 3, steps: ["split", "group", "pick"], pick: { q: "pDiv", opts: nbOptsDiv, ans: 1 } },
  { n: 109, d: 9, steps: ["split", "group", "pick"], pick: { q: "pEnds9", opts: nbOptsEnds, ans: 1 } }
];

var NB = { from: {}, pos: {}, pitch: 60 }, NBCH = null;   /* NBCH = the loop being drawn (not saved: a reload drops a half-drawn loop) */
var POP = 300, GAPK = 160, FLY = 650;   /* split timing: each copy's one breaks out (POP), the copies go one after another (GAPK), the flight to the tray (FLY) */
function nbDigits(n) { return n > 0 ? String(n).split("").map(Number) : []; }
function nbDS(n) { return nbDigits(n).reduce(function (a, b) { return a + b; }, 0); }
function nbRem(r) { return nbDS(r.n) % r.d; }
function nbSumE(n) { return nbDigits(n).join(" + ") + " = " + nbDS(n); }
function nbDivE(n, d) { var t = nbDS(n), q = Math.floor(t / d), m = t % d; return t + " = " + q + " × " + d + (m ? " + " + m : ""); }
function nbFirst(m) { var n = 10; while (n % 9 !== m) n++; return n; }
function nbFree(w) { return w.ones.filter(function (o) { return o.g < 0; }).length; }
function nbEnsure(w) {   /* the unit blocks are already ones: they slide into the tray when the splitting begins */
  if (w.units) return; w.units = true;
  var ds = nbDigits(w.num), nc = ds.length, k, t = now() + 250;
  for (k = 0; k < (ds[nc - 1] || 0); k++) w.ones.push({ c: nc - 1, k: k, t0: t + k * 90, g: -1 });
  tween(250 + 9 * 90 + FLY);
}
function nbSplit(c) {
  var w = S.w, ds = nbDigits(w.num), dd = ds[c], k, t = now(), p = ds.length - 1 - c;
  if (stepId() !== "split" || S.closed || w.sp[c] || !dd || c === ds.length - 1) return;   /* the unit blocks are already ones */
  w.sp[c] = t; for (k = 0; k < dd; k++) w.ones.push({ c: c, k: k, t0: t + k * GAPK + POP, g: -1 });
  sfx.fold(); say(tr("mSplit", { p: Math.pow(10, p), q: Math.pow(10, p) - 1 }), "good"); tween(POP + dd * GAPK + FLY + 60);
}
function nbForm(w, ids, anim) {   /* the chosen loose ones become one group */
  var g = w.groups++; ids.forEach(function (i, j) { w.ones[i].g = g; w.ones[i].j = j; }); w.gAt[g] = anim ? now() : 0;
  if (anim) tween(520);
}
function nbFormAll(w, d) {   /* the reveal / the test hook: every group still possible, taken in tray order */
  var free; while ((free = w.ones.map(function (o, i) { return o.g < 0 ? i : -1; }).filter(function (i) { return i >= 0; })).length >= d) nbForm(w, free.slice(0, d), false);
}
function nbKey(k) {
  var w = S.w, id = stepId(), r = RR[S.i], max = id === "build" ? 5 : 2;
  if (S.closed || (id !== "loose" && id !== "build" && !(id === "group" && r.ask))) return;
  if (id === "group" && nbFree(w) >= w.div) { softMiss(tr("mFirst", { d: w.div })); return; }   /* the remainder is read from the tray: groups first */
  if (k === "back") { w.val = w.val.slice(0, -1); w.bad = false; sfx.tick(); return; }
  if (w.val.length >= max) { softMiss(tr("mLong", { n: max })); return; }
  if (id === "build" && w.val === "" && k === "0") return;
  w.val = w.val === "0" ? k : w.val + k; w.bad = false; sfx.tick();
}

/* ---- the loop the child draws round the dots ---- */
function nbSegD(p, a, b) { var dx = b[0] - a[0], dy = b[1] - a[1], L = dx * dx + dy * dy, t = L ? clampN(((p[0] - a[0]) * dx + (p[1] - a[1]) * dy) / L, 0, 1) : 0; return Math.hypot(p[0] - a[0] - t * dx, p[1] - a[1] - t * dy); }
function nbInside(p, pts) { var c = false, i, j; for (i = 0, j = pts.length - 1; i < pts.length; j = i++) { var a = pts[i], b = pts[j]; if ((a[1] > p[1]) !== (b[1] > p[1]) && p[0] < (b[0] - a[0]) * (p[1] - a[1]) / (b[1] - a[1]) + a[0]) c = !c; } return c; }
function nbSelect(pts, d) {   /* the free dots a gesture takes. An open path: the dots the finger passed over. A closed loop: the dots inside it -
     a dot whose centre is inside but which the line runs right over is ambiguous: it is left out when that makes a group of d (a dot outside the line never counts) */
  var P = NB.pitch, closed = pts.length > 5 && dist(pts[0], pts[pts.length - 1]) < P * 1.3, ins = [], core = [], touch = [], i, k;
  function near(p) { var m = 1e9; for (k = 0; k < pts.length; k++) m = Math.min(m, nbSegD(p, pts[k], pts[k + 1] || pts[k])); return m; }
  for (i in NB.pos) {
    var p = NB.pos[i], dn = near(p), inn = closed && nbInside(p, pts);
    if (!closed) { if (dn <= P * 0.42) touch.push(+i); continue; }
    if (inn) ins.push(+i);
    if (inn && dn > P * 0.32) core.push(+i);
  }
  var out = !closed ? touch : ins.length !== d && core.length === d ? core : ins;
  return out.sort(function (a, b) { return a - b; });
}

/* ---- drawing parts ---- */
var NBCOL = [null, ["#2A8C89", "#5CB8B5", "#1E6967"], [C.purple, "#8C88F0", "#433DBF"], [C.accent, "#5F8DBA", "#1F4469"], ["#D9604C", "#EB8F7F", "#B04635"], [C.good, "#5DB06D", "#1F6230"]];
/* the block of 10^p, in units of A: rod (10), flat (100), cube (1000), rod of ten cubes (10000), flat of cubes (100000) - each its own shape, size and colour */
var NBSH = [null, { fw: 0.16, fh: 1, dz: 0.08, rows: 10, cols: 1 }, { fw: 1, fh: 1, dz: 0.07, rows: 10, cols: 10 }, { fw: 1, fh: 1, dz: 0.5, rows: 10, cols: 10 },
  { fw: 0.36, fh: 1.8, dz: 0.3, rows: 10, cols: 1, thick: true }, { fw: 1.8, fh: 1.8, dz: 0.3, rows: 10, cols: 10, thick: true }];
function nbShape(p, A) { var s = NBSH[Math.min(p, 5)], q = NBCOL[Math.min(p, 5)]; return { fw: s.fw * A, fh: s.fh * A, dz: s.dz * A, rows: s.rows, cols: s.cols, thick: !!s.thick, face: q[0], top: q[1], side: q[2], oc: clampN(0.13 * A, 8, 18) }; }
function nbStep(A) { return clampN(0.13 * A, 8, 18) + 3; }   /* the fan offset between copies (left, and half as much down): more than the corner one, so every copy's one shows */
function nbDot(g, x, y, r, o) { o = o || {}; return el("circle", { cx: x, cy: y, r: r, fill: o.fill || C.star, stroke: o.stroke || C.starEdge, "stroke-width": o.sw || 2.5, opacity: o.op == null ? null : o.op }, g); }
function nbBlock(g, sh, bx, by, hole, lbl) {   /* one copy; (bx, by) = top-left of its box; the one sits in the bottom-left corner of the front face */
  var fx = bx, fy = by + sh.dz, fw = sh.fw, fh = sh.fh, dz = sh.dz, i, lw = sh.thick ? 3 : 1.4;
  el("path", { d: "M" + fx + " " + fy + " l" + dz + " " + -dz + " h" + fw + " l" + -dz + " " + dz + " Z", fill: sh.top, stroke: sh.side, "stroke-width": 2, "stroke-linejoin": "round" }, g);
  el("path", { d: "M" + (fx + fw) + " " + fy + " l" + dz + " " + -dz + " v" + fh + " l" + -dz + " " + dz + " Z", fill: sh.side, stroke: sh.side, "stroke-width": 2, "stroke-linejoin": "round" }, g);
  el("rect", { x: fx, y: fy, width: fw, height: fh, fill: sh.face, stroke: sh.side, "stroke-width": 2 }, g);
  var gl = grp(g, { stroke: "#fff", "stroke-opacity": 0.42, "stroke-width": lw });
  for (i = 1; i < sh.rows; i++) el("line", { x1: fx, x2: fx + fw, y1: fy + fh * i / sh.rows, y2: fy + fh * i / sh.rows }, gl);
  for (i = 1; i < sh.cols; i++) el("line", { x1: fx + fw * i / sh.cols, x2: fx + fw * i / sh.cols, y1: fy, y2: fy + fh }, gl);
  if (dz >= 8) {
    for (i = 1; i < sh.cols; i++) el("line", { x1: fx + fw * i / sh.cols, y1: fy, x2: fx + fw * i / sh.cols + dz, y2: fy - dz }, gl);
    for (i = 1; i < sh.rows; i++) el("line", { x1: fx + fw, y1: fy + fh * i / sh.rows, x2: fx + fw + dz, y2: fy + fh * i / sh.rows - dz }, gl);
  }
  if (hole) el("rect", { x: fx + 1.5, y: fy + fh - sh.oc + 1.5 - 0, width: Math.min(sh.oc, fw) - 3, height: sh.oc - 3, fill: "#fff", stroke: "#8E9AAB", "stroke-width": 2, "stroke-dasharray": "4 3" }, g);
  if (lbl && lbl.inside) txt(g, lbl.s, fx + fw / 2, fy + fh / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: "#fff" });
}
function nbLbl(p, sh) { var s = new Array(p + 1).join("9"), wd = measure(s, T.label); return { s: s, inside: wd <= sh.fw - 14 && sh.fh >= 48, w: wd }; }
function nbColNeed(dd, p, A, btn) {   /* the width one column needs at block scale A */
  var head = measure(dd + " × " + Math.pow(10, p), T.label) + 26, need = Math.max(head, 120);
  if (p === 0) return Math.max(need, 3 * 46 + 2 * 8 + 26);
  if (!dd) return need;
  var sh = nbShape(p, A), lb = nbLbl(p, sh), cap = measure((Math.pow(10, p) - 1) + " + 1", T.micro) + 26;
  return Math.max(need, cap, btn ? 130 : 0, sh.fw + sh.dz + (dd - 1) * nbStep(A) + 30);   /* a body name too wide for its face sits above the front copy, not beside it */
}
function nbFit(ds, zw, hb, btn) {   /* the largest block scale A at which every column fits the zone and every fan fits the height */
  var nc = ds.length, lo = 20, hi = 170, k;
  function ok(A) {
    var tot = 0; for (var c = 0; c < nc; c++) { var p = nc - 1 - c, dd = ds[c]; tot += nbColNeed(dd, p, A, btn); if (p && dd) { var sh = nbShape(p, A); if (sh.fh + sh.dz + (dd - 1) * nbStep(A) * 0.5 + (nbLbl(p, sh).inside ? 0 : 44) > hb) return false; } }
    return tot <= zw;
  }
  for (k = 0; k < 24; k++) { var m = (lo + hi) / 2; if (ok(m)) lo = m; else hi = m; }
  return lo;
}
function nbCols(g, x0, y0, zw, bottom, num, w, btn) {   /* one column per digit: "4 × 100" over a fan of four 100-blocks; Split under each block that is more than a one */
  var ds = nbDigits(num), nc = ds.length; NB.from = {};
  if (!nc) return;
  var btnY = btn ? bottom - 64 : null, capY = (btn ? btnY - 14 : bottom - 4), yb = capY - 44, hb = yb - (y0 + 64), A = nbFit(ds, zw, hb, btn), st = nbStep(A), tm = now();
  var needs = ds.map(function (dd, c) { return nbColNeed(dd, nc - 1 - c, A, btn); }), extra = Math.max(0, zw - needs.reduce(function (a, b) { return a + b; }, 0)) / nc, cx0 = x0, pops = [];
  var fg = grp(g, { "data-fig": "blocks" });
  ds.forEach(function (dd, c) {
    var p = nc - 1 - c, pv = Math.pow(10, p), cw = needs[c] + extra, cx = cx0 + cw / 2, sp = w.sp[c], k;
    cx0 += cw;
    el("rect", { x: cx - cw / 2 + 4, y: y0, width: cw - 8, height: bottom - y0 + (btn ? 0 : 6), rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, fg);
    txt(fg, dd + " × " + pv, cx, y0 + 42, { size: "label", anchor: "middle", fill: p ? NBCOL[Math.min(p, 5)][2] : C.accentDark, maxw: cw - 20, sizes: ["label", "micro"] });
    if (!dd) return;
    if (p === 0) {   /* the unit cubes: already ones */
      var TS = 46, GP = 8, rows = Math.ceil(dd / 3), ty0 = yb - rows * (TS + GP) + GP;
      for (k = 0; k < dd; k++) {
        var rowN = Math.min(3, dd - Math.floor(k / 3) * 3), gx = cx - (rowN * (TS + GP) - GP) / 2, tx = gx + (k % 3) * (TS + GP), ty = ty0 + Math.floor(k / 3) * (TS + GP);
        NB.from[c + ":" + k] = [tx + TS / 2, ty + TS / 2];
        if (w.units) el("rect", { x: tx, y: ty, width: TS, height: TS, rx: 9, fill: "none", stroke: "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "6 6" }, fg);
        else { el("rect", { x: tx, y: ty, width: TS, height: TS, rx: 9, fill: C.warmPale, stroke: C.warm, "stroke-width": 3 }, fg); nbDot(fg, tx + TS / 2, ty + TS / 2, 12); }
      }
      return;
    }
    var sh = nbShape(p, A), lb = nbLbl(p, sh), bw0 = sh.fw + sh.dz, bh0 = sh.fh + sh.dz, fanW = bw0 + (dd - 1) * st, dx0 = cx - fanW / 2, dy0 = yb - bh0 - (dd - 1) * st * 0.5;
    for (k = dd - 1; k >= 0; k--) {   /* back copy first: copy k sits k steps down-left of the front copy */
      var bx = dx0 + (dd - 1 - k) * st, by = dy0 + k * st * 0.5, t1 = sp ? sp + k * GAPK : 0, ocx = bx + Math.min(sh.oc, sh.fw) / 2, ocy = by + sh.dz + sh.fh - sh.oc / 2, out = [ocx - sh.oc * 0.7 - 6, ocy + sh.oc * 0.7 + 6];
      nbBlock(fg, sh, bx, by, sp && tm >= t1, k === 0 && sp ? lb : null);
      NB.from[c + ":" + k] = out;
      if (sp && tm >= t1 && tm < t1 + POP) pops.push({ a: [ocx, ocy], b: out, e: ease((tm - t1) / POP), r0: sh.oc / 2, r1: Math.max(11, sh.oc * 0.8) });
    }
    if (sp && !lb.inside) txt(fg, lb.s, dx0 + (dd - 1) * st + sh.fw / 2 + sh.dz / 2, dy0 - 12, { size: "label", anchor: "middle", fill: sh.side });
    if (sp) txt(fg, (pv - 1) + " + 1", cx, capY, { size: "micro", anchor: "middle", fill: sh.side, maxw: cw - 16, sizes: ["micro"] });
    if (btn && !sp) { var bwd = Math.min(cw - 24, 170); bbtn(g, "split:" + c, "split " + pv, cx - bwd / 2, btnY, bwd, 64, tr("lSplit"), function () { nbSplit(c); }, { kind: "primary", size: "label", disabled: S.closed }); }
  });
  pops.forEach(function (q) { nbDot(g, q.a[0] + (q.b[0] - q.a[0]) * q.e, q.a[1] + (q.b[1] - q.a[1]) * q.e, q.r0 + (q.r1 - q.r0) * q.e); });   /* the one breaking out of its block */
}
function nbGrid(N, x, y, wd, ht, cap) {   /* N dots in rows, as big as the box allows; rows of five or ten win unless they cost a lot (easy to count, and nine = a row and a bit, easy to loop) */
  var best = null, cols;
  for (cols = 1; cols <= 14; cols++) {
    var rows = Math.ceil(Math.max(1, N) / cols), p = Math.min(wd / cols, ht / rows, cap), sc = p * (cols % 5 === 0 ? 1.25 : 1);
    if (!best || sc > best.sc) best = { sc: sc, p: p, cols: cols, rows: rows };
  }
  var gx = x + (wd - best.cols * best.p) / 2 + best.p / 2, gy = y + (ht - best.rows * best.p) / 2 + best.p / 2;
  return { p: best.p, at: function (i) { return [gx + (i % best.cols) * best.p, gy + Math.floor(i / best.cols) * best.p]; } };
}
function nbFlyPile(g, w, x, y, wd, ht, fly) {   /* the tray during split / loose: every loose one, a fresh one flying in from its block */
  var N = nbDS(w.num), G = nbGrid(N, x, y, wd, ht, 58), r = G.p * 0.36, tm = now();
  w.ones.forEach(function (it, i) {
    var P = G.at(i), e = fly && it.t0 ? (tm - it.t0) / FLY : 1, o = NB.from[it.c + ":" + it.k];
    if (e < 0) return;   /* still breaking out of its block */
    if (e < 1 && o) { var s = ease(e); P = [o[0] + (P[0] - o[0]) * s, o[1] + (P[1] - o[1]) * s - Math.sin(Math.PI * s) * 70]; }
    nbDot(g, P[0], P[1], r);
  });
}
function nbGroupAt(G, d, gx, gy, gw, gh, cap) {   /* where group g sits and where its j-th dot goes */
  var hq = d === 9 ? 3.5 : 1.5, best = null, gc;
  for (gc = 1; gc <= Math.max(1, G); gc++) {
    var rows = Math.ceil(Math.max(1, G) / gc), q = Math.min(gw / (3.5 * gc + 0.25 * (gc - 1)), gh / (hq * rows + 0.25 * (rows - 1)), cap);
    if (!best || q > best.q) best = { q: q, gc: gc };
  }
  var q = best.q, cw = 3.5 * q, ch = hq * q, gap = 0.25 * q, tw = best.gc * cw + (best.gc - 1) * gap, x0 = gx + (gw - tw) / 2;
  return { q: q, cw: cw, ch: ch, cell: function (g) { return [x0 + (g % best.gc) * (cw + gap) + cw / 2, gy + Math.floor(g / best.gc) * (ch + gap) + ch / 2]; },
    dot: function (g, j) { var c = this.cell(g); return d === 9 ? [c[0] + (j % 3 - 1) * q, c[1] + (Math.floor(j / 3) - 1) * q] : [c[0] + (j - 1) * q, c[1]]; } };
}
function nbTray(g, w, d, x, y, wd, ht, live) {   /* the tray of the group step / the pick step: loose ones on the left, the child's groups on the right */
  var fg = grp(g, { "data-fig": "tray" }), N = w.ones.length, sx = x + Math.round(wd * 0.5), tm = now(), hy = y + 50;
  el("rect", { x: x, y: y, width: wd, height: ht, rx: 24, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, fg);
  el("line", { x1: sx, x2: sx, y1: y + 22, y2: y + ht - 22, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "10 10" }, fg);
  txt(fg, tr("lLoose"), x + 24, hy, { size: "label", fill: C.accentDark, maxw: sx - x - 48, sizes: ["label", "micro"] });
  txt(fg, tr("lGroups", { d: d }), sx + 24, hy, { size: "label", fill: C.warmDark, maxw: x + wd - sx - 48, sizes: ["label", "micro"] });
  var pr = [x + 14, y + 70, sx - x - 28, ht - 84], P = nbGrid(N, pr[0], pr[1], pr[2], pr[3], 84), Q = nbGroupAt(Math.floor(N / d), d, sx + 18, y + 72, x + wd - sx - 36, ht - 90, P.p);
  NB.pos = {}; NB.pitch = P.p;
  var cells = grp(fg, {}), dots = grp(fg, {}), sel = live && NBCH ? nbSelect(NBCH.pts, d) : [];
  for (var k = 0; k < w.groups; k++) {
    var cc = Q.cell(k), e = w.gAt[k] ? clampN((tm - w.gAt[k]) / 450, 0, 1) : 1;
    el("rect", { x: cc[0] - Q.cw / 2, y: cc[1] - Q.ch / 2, width: Q.cw, height: Q.ch, rx: 16, fill: C.warmPale, stroke: C.warm, "stroke-width": 4, opacity: 0.3 + 0.7 * e }, cells);
  }
  w.ones.forEach(function (it, i) {
    var P0 = P.at(i);
    if (it.g < 0) { NB.pos[i] = P0; nbDot(dots, P0[0], P0[1], P.p * 0.34, sel.indexOf(i) >= 0 ? { stroke: C.purple, sw: 6 } : null); return; }
    var T1 = Q.dot(it.g, it.j), e = w.gAt[it.g] ? ease((tm - w.gAt[it.g]) / 450) : 1;
    nbDot(dots, P0[0] + (T1[0] - P0[0]) * e, P0[1] + (T1[1] - P0[1]) * e, P.p * 0.34 + (Q.q * 0.36 - P.p * 0.34) * e);
  });
  if (live && NBCH && NBCH.pts.length > 1) el("path", { d: pathOf(NBCH.pts, true), fill: "none", stroke: C.purple, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round", "stroke-opacity": 0.75, "pointer-events": "none" }, fg);
  if (live) el("rect", { x: x, y: y, width: sx - x, height: ht, fill: "transparent", "data-drag": "pile", style: "cursor:crosshair" }, g);   /* drawn LAST: the press lands on it */
}
function nbVal(g, x, y, wd, h, s, st) {   /* a typed value: st = edit | bad | good (the child's own value: data-own) */
  g = grp(g, { "data-own": "1" });
  var fill = st === "good" ? C.goodPale : st === "bad" ? "#FBE3DE" : "#FFFDF4", stroke = st === "good" ? C.good : st === "bad" ? C.coralDark : C.purple;
  el("rect", { x: x, y: y, width: wd, height: h, rx: 18, fill: fill, stroke: stroke, "stroke-width": 6 }, g);
  if (s) txt(g, s, x + wd / 2, y + h / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: st === "good" ? C.goodDark : C.ink, maxw: wd - 20, sizes: ["xl", "prompt", "label"] });
  else el("line", { x1: x + wd / 2, x2: x + wd / 2, y1: y + 18, y2: y + h - 18, stroke: C.purple, "stroke-width": 4, "stroke-linecap": "round" }, g);
}
function nbChipL(g, x, y, text, o) {   /* a readout chip whose LEFT edge is at x */
  o = o || {}; var wd = measure(text, T.label) + 40; el("rect", { x: x, y: y, width: wd, height: 60, rx: 30, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g);
  txt(g, text, x + wd / 2, y + 30 + T.label * 0.35, { size: "label", anchor: "middle", fill: o.ink || C.ink }); return wd;
}
function nbKeypad(g, x0, y, tot) {   /* the on-board number keypad: 1-9, 0, delete */
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"], kg = 8, kw = (tot - (keys.length - 1) * kg) / keys.length;
  keys.forEach(function (key, i) {
    var x = x0 + i * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, y, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, function () { nbKey("back"); }, { kind: "ghost" });
    else bbtn(g, "k:" + key, key, x, y, kw, 104, key, function () { nbKey(key); }, { kind: "ghost", size: "xl" });
  });
}
function nbPanel(g, px, py, pw, ph, head, hmax) {   /* the tray of the split / loose steps: a white box with its name (never a count) */
  el("rect", { x: px, y: py, width: pw, height: ph, rx: 24, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  txt(g, head, px + 24, py + 46, { size: "label", fill: C.accentDark, maxw: hmax || pw - 48, sizes: ["label", "micro"] });
}
function nbSelfcheck() {   /* every stored answer re-derived another way: the block split counted one by one, groups taken away by repeated subtraction */
  var bad = [];
  RR.forEach(function (r, i) {
    if (r.build != null) { var f = nbFirst(r.build); if (f < 10 || f % 9 !== r.build) bad.push("round " + (i + 1) + ": shown answer " + f + " does not leave " + r.build); return; }
    var ones = 0; nbDigits(r.n).forEach(function (dd, c, a) { var p = a.length - 1 - c, k; for (k = 0; k < dd; k++) ones += 1; if (p && (Math.pow(10, p) - 1) % 9) bad.push("round " + (i + 1) + ": " + Math.pow(10, p) + " - 1 is not nines"); });
    var left = ones; while (left >= r.d) left -= r.d;
    if (left !== r.n % r.d) bad.push("round " + (i + 1) + ": tray leaves " + left + ", " + r.n + " % " + r.d + " = " + (r.n % r.d));
    if (ones !== nbDS(r.n)) bad.push("round " + (i + 1) + ": loose ones " + ones + " != digit sum");
    if (r.pick) {
      var os = r.pick.opts(r).map(function (o) { return o.k + (o.n != null ? o.n : ""); }), a = os[r.pick.ans];
      if (new Set(os).size !== os.length) bad.push("round " + (i + 1) + ": two options are the same");
      if (r.pick.q === "pDiv" && (a === "oYesNone") !== (r.n % r.d === 0)) bad.push("round " + (i + 1) + ": divisibility option wrong");
      if (r.pick.q === "pEnds9" && a !== "oNoLeft" + (r.n % 9)) bad.push("round " + (i + 1) + ": ends-in-9 option wrong");
      if (r.pick.q === "pWhy" && r.n % 9) bad.push("round " + (i + 1) + ": nothing left, but " + r.n + " % 9 != 0");
    }
  });
  for (var k = 0; k < 200; k++) { var n = 10 + Math.floor(Math.random() * 99990); if (nbDS(n) % 9 !== n % 9 || nbDS(n) % 3 !== n % 3) bad.push("digit sum rule fails for " + n); }   /* the build round accepts any typed number: its judge uses n % 9, the tray the digit sum */
  return bad;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { NBCH = null; var w = { num: r.n, ones: [], sp: {}, div: r.d, val: "", bad: false, units: false, groups: 0, gAt: [] }; if (r.n) nbEnsure(w); return w; },
  onStep: function (r, id, w) { NBCH = null; w.val = ""; w.bad = false; if (id === "split" && w.num) nbEnsure(w); },
  task: function (r, id, w) {
    if (id === "split") return tr("tSplit", { n: w.num });
    if (id === "loose") return tr("tLoose");
    if (id === "group") return r.ask ? tr("tGroupAsk", { n: r.n, d: r.d }) : tr("tGroup", { d: r.d });
    if (id === "build") return tr("tBuild", { m: r.build, d: r.d });
    return tr(r.pick.q, { n: r.n, d: r.d });
  },
  say: function (r, id) {
    return id === "split" ? tr("sSplit") : id === "loose" ? tr("sLoose") : id === "group" ? (r.ask ? tr("sGroupAsk") : tr("sGroup", { d: r.d })) : id === "build" ? tr("sBuild") : tr("sPick");
  },
  ready: function (r, id, w) {
    if (id === "split") { var ds = nbDigits(w.num); return ds.length > 0 && ds.every(function (dd, c) { return c === ds.length - 1 || !dd || w.sp[c]; }); }
    if (id === "group") return r.ask ? w.val !== "" : (w.groups > 0 || nbFree(w) < r.d);
    if (id === "loose" || id === "build") return w.val !== "";
    return true;
  },
  judge: function (r, id, w) {
    if (id === "loose") { var v = parseInt(w.val, 10); if (v === w.ones.length) return null; w.bad = true; return { kind: "num", v: v }; }
    if (id === "group") {
      if (nbFree(w) >= r.d) return { kind: "more" };
      if (!r.ask) return null;
      var u = parseInt(w.val, 10); if (u === nbFree(w)) return null; w.bad = true; return { kind: "num", v: u };
    }
    if (id === "build") {
      var n = parseInt(w.val, 10);
      if (n < 10) { w.bad = true; return { kind: "short" }; }
      if (n % 9 === r.build) { w.num = n; w.bad = false; return null; }
      w.bad = true; return { kind: "build", n: n, m: n % 9 };
    }
    return null;
  },
  reveal: function (r, id, w) {
    w.bad = false; NBCH = null;
    if (id === "loose") w.val = String(w.ones.length);
    if (id === "group") { nbFormAll(w, r.d); w.ones.forEach(function (o) { o.t0 = 0; }); if (r.ask) w.val = String(nbFree(w)); }
    if (id === "build") { w.val = String(nbFirst(r.build)); w.num = nbFirst(r.build); }
  },
  pick: function (r) { var p = r.pick, os = p.opts(r); return { opts: os.map(function (o) { return tr(o.k, { n: o.n }); }), ans: tr(os[p.ans].k, { n: os[p.ans].n }) }; },
  truth: function (r) { return r.pick ? this.pick(r).ans : String(r.build != null ? r.build : nbRem(r)); },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (id === "split") return tr("rSplit");
    if (id === "loose") return kind === "right" ? tr("rLoose", { t: w.ones.length }) : kind === "ans" ? tr("ansLoose", { t: w.ones.length }) : tr("missNum", { v: j ? j.v : 0 });
    if (id === "group") {
      if (kind === "right") return r.ask ? tr("rNum", { r: nbFree(w) }) : tr("rGrp", { d: r.d });
      if (kind === "ans") return r.ask ? tr("ansNum", { r: nbFree(w) }) : tr("ansGrp");
      return j && j.kind === "more" ? tr("missMore", { d: r.d }) : tr("missLeft", { v: j ? j.v : 0 });
    }
    if (id === "build") {
      if (kind === "right") return tr("rBuild", { n: w.num, m: r.build });
      if (kind === "ans") return tr("ansBuild", { n: nbFirst(r.build), m: r.build });
      return j && j.kind === "short" ? tr("missShort") : tr("missBuild", { n: j ? j.n : 0, m: j ? j.m : 0, r: r.build });
    }
    return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id, w) {
    var t = nbDS(r.n), q = Math.floor(t / r.d), m = t % r.d;
    if (id === "split") return [tr("hO"), tr("hSplitQ"), tr("hSplit3")];
    if (id === "loose") return [tr("hDigit"), tr("hCount"), tr("hAdd")];
    if (id === "group") return [tr("hG1", { d: r.d }), tr("hT1", { d: r.d }), tr("hLeft")];
    if (id === "build") return [tr("hO"), tr("hB2", { m: r.build }), tr("hB3", { a: r.build, b: r.build + 9 })];
    return [tr("hP1"), tr("hAdd"), tr("hPe", { t: t, q: q, r: m })];
  },
  working: function (r) { return r.build != null ? [tr("w1"), tr("w2")] : [tr("w1"), tr("w2"), tr("w3", { e: nbSumE(r.n) })]; },
  snap: function (r, w, id) {   /* no count of the tray before the round is answered: the child counts */
    return { number: w.num, divisor: w.div, blocksSplit: Object.keys(w.sp).length, typed: w.val, groupsMade: w.groups, trayOnes: S.closed ? w.ones.length : null, leftOver: S.closed ? nbFree(w) : null };
  },
  secrets: function (r, id, w) {   /* what must not be on screen before the child answers this step (a single digit is left out: it is also a block's name) */
    var t = nbDS(w.num || r.n), o = [];
    if ((id === "split" || id === "loose") && t > 9 && [10, 100, 1000].indexOf(t) < 0) o.push(String(t), tr("trayW") + ": " + t);
    if (id === "group" && r.ask) o.push(String(t % r.d), tr("trayW") + ": " + t);
    if (isPick(id)) o.push(this.pick(r).ans);
    return o;
  },
  selfcheck: nbSelfcheck,
  solve: function (r, id, w) {
    w.bad = false; NBCH = null;
    if (id === "split") nbDigits(w.num).forEach(function (dd, c) { nbSplit(c); });
    if (id === "loose") w.val = String(w.ones.length);
    if (id === "build") w.val = String(nbFirst(r.build));
    if (id === "group") { nbFormAll(w, r.d); if (r.ask) w.val = String(nbFree(w)); }
    Object.keys(w.sp).forEach(function (c) { w.sp[c] = 1; }); w.ones.forEach(function (it) { it.t0 = 0; }); w.gAt = w.gAt.map(function () { return 0; }); animUntil = 0;   /* a check script puts the board in its final state at once */
  },
  wrong: function (r, id, w) {
    if (id === "loose") w.val = String(w.ones.length + 1);
    if (id === "build") w.val = "10";
    if (id === "group") {
      if (r.ask) { nbFormAll(w, r.d); w.val = String(nbFree(w) + 1); }
      else if (nbFree(w) >= 2 * r.d) { var f = w.ones.map(function (o, i) { return o.g < 0 ? i : -1; }).filter(function (i) { return i >= 0; }); nbForm(w, f.slice(0, r.d), false); }   /* one group made, more still possible */
    }
  },
  pointer: function (kind, x, y, name, moved) {   /* the group step: draw a loop round the dots; on release exactly d dots become a group */
    var w = S.w, r = RR[S.i];
    if (stepId() !== "group" || S.closed) { NBCH = null; return; }
    if (kind === "down") { NBCH = name === "pile" ? { pts: [[x, y]] } : null; return; }
    if (!NBCH) return;
    if (kind === "move") { var L = NBCH.pts[NBCH.pts.length - 1]; if (dist(L, [x, y]) > 5) NBCH.pts.push([x, y]); return; }
    var pts = NBCH.pts; NBCH = null;
    if (kind !== "up") return;
    var sel = nbSelect(pts, r.d);
    if (sel.length === r.d) { nbForm(w, sel, true); sfx.pop(); say(tr("mGroup", { d: r.d }), "good"); }
    else softMiss(!moved || sel.length < 2 ? tr("mHow", { d: r.d }) : tr("mNotD", { d: r.d }));
  },
  guideKey: function () { return "play"; },
  guide: function () { return [{ pic: "split", t: tr("g1") }, { pic: "loop", t: tr("g2") }, { pic: "left", t: tr("g3") }]; },
  guideArt: function (g, pic, cx, cy) {   /* small pictures drawn with the board's own block / dot / group code */
    var i;
    if (pic === "split") {
      var sh = nbShape(2, 70); nbBlock(g, sh, cx - 60, cy - 38, true, null);
      nbDot(g, cx - 60 - 4, cy + 46, 11); el("path", { d: "M" + (cx - 40) + " " + (cy + 52) + " q60 20 110 -30", fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-dasharray": "8 7" }, g); nbDot(g, cx + 80, cy + 14, 13);
    } else if (pic === "loop") {
      for (i = 0; i < 9; i++) nbDot(g, cx - 50 + (i % 5) * 26 + (i >= 5 ? 0 : 0), cy - 16 + Math.floor(i / 5) * 32, 10);
      el("ellipse", { cx: cx + 2, cy: cy, rx: 82, ry: 44, fill: "none", stroke: C.purple, "stroke-width": 5 }, g);
      nbDot(g, cx + 108, cy + 30, 10);
    } else {
      el("rect", { x: cx - 120, y: cy - 46, width: 104, height: 92, rx: 14, fill: C.warmPale, stroke: C.warm, "stroke-width": 4 }, g);
      for (i = 0; i < 9; i++) nbDot(g, cx - 68 + (i % 3 - 1) * 28, cy + (Math.floor(i / 3) - 1) * 28, 10);
      nbDot(g, cx + 40, cy, 13); nbDot(g, cx + 80, cy, 13);
    }
  },
  introArt: function (g, x, y, w, h) { var sh = nbShape(3, 120); nbBlock(g, sh, x + w / 2 - 110, y + h / 2 - 90, true, null); nbDot(g, x + w / 2 - 130, y + h / 2 + 100, 16); },
  draw: function (g, bw, bh) {
    var r = RR[S.i], w = S.w, id = stepId(), pk = isPick(id), ky = bh - 144, d = r.d;
    NB.pos = {};
    /* ---------- BUILD: type a number, its blocks appear as you type ---------- */
    if (id === "build") {
      var pw0 = 380, px0 = bw - 44 - pw0, num = parseInt(w.val, 10) || 0;
      if (num) nbCols(g, 44, 36, px0 - 24 - 44, ky - 14, num, { sp: {}, units: false }, false);
      else txt(g, tr("typeHere"), (44 + px0 - 24) / 2, 156, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: px0 - 90 });
      var yg = grp(g, { "data-fig": "number" });
      nbPanel(yg, px0, 36, pw0, ky - 50, tr("yourNum"));
      nbVal(yg, px0 + (pw0 - 300) / 2, 108, 300, 100, w.val, S.closed ? "good" : w.bad ? "bad" : "edit");
      txt(yg, tr("target", { m: r.build, d: d }), px0 + pw0 / 2, 268, { size: "label", anchor: "middle", fill: C.accentDark, maxw: pw0 - 40, sizes: ["label", "micro"] });
      if (!S.closed) nbKeypad(g, 44, ky, bw - 88);
      return;
    }
    /* ---------- PICK: the digit sum over the tray the child grouped; one question ---------- */
    if (pk) {
      var c1 = measure(tr("digSum", { e: nbSumE(r.n) }), T.label) + 40, one = 44 + c1 + 20 + measure(nbDivE(r.n, d), T.label) + 40 <= bw - 44, ty = one ? 110 : 180;   /* the result chip goes beside the digit sum when it fits */
      nbChipL(g, 44, 36, tr("digSum", { e: nbSumE(r.n) }), { fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
      if (S.closed) nbChipL(g, one ? 44 + c1 + 20 : 44, one ? 36 : 106, nbDivE(r.n, d), { fill: C.goodPale, stroke: C.good, ink: C.goodDark });
      nbTray(g, w, d, 44, ty, bw - 88, bh - 30 - ty, false);
      return;
    }
    /* ---------- GROUP: the tray fills the board; the child draws round d dots at a time ---------- */
    if (id === "group") {
      var low = r.ask || lastStep(), tb = low ? bh - 160 : bh - 30;
      nbTray(g, w, d, 44, 36, bw - 88, tb - 36, !S.closed);
      if (r.ask && !S.closed) { nbVal(g, 44, ky, 160, 104, w.val, w.bad ? "bad" : "edit"); nbKeypad(g, 44 + 176, ky, bw - 88 - 176); }
      if (S.closed) { var cw1 = nbChipL(g, 44, bh - 116, tr("digSum", { e: nbSumE(w.num) }), { fill: C.accentPale, stroke: C.accent, ink: C.accentDark }); nbChipL(g, 44 + cw1 + 20, bh - 116, nbDivE(w.num, d), { fill: C.goodPale, stroke: C.good, ink: C.goodDark }); }
      return;
    }
    /* ---------- SPLIT / LOOSE: the blocks on the left, the tray on the right ---------- */
    var ans = id === "loose", pw = ans ? 400 : 300, px = bw - 44 - pw, py = 36, bot = ans ? ky - 14 : bh - 30, ph = bot - py;
    nbCols(g, 44, py, px - 24 - 44, bot, w.num, w, id === "split" && !S.closed);
    var tg = grp(g, { "data-fig": "tray" });
    nbPanel(tg, px, py, pw, ph, tr("trayW"), ans ? pw - 48 - 190 : pw - 48);
    if (ans) nbVal(g, px + pw - 24 - 170, py + 12, 170, 84, w.val, S.closed ? "good" : w.bad ? "bad" : "edit");
    nbFlyPile(tg, w, px + 14, py + (ans ? 108 : 68), pw - 28, ph - (ans ? 120 : 80), id === "split");
    if (ans && !S.closed) nbKeypad(g, 44, ky, bw - 88);
    if (ans && S.closed) nbChipL(g, 44, ky + 22, tr("digSum", { e: nbSumE(w.num) }), { fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
  },
  geo: function () { var w = S.w; return { num: w.num, step: stepId(), d: w.div, groups: w.groups, pitch: NB.pitch, free: Object.keys(NB.pos).map(function (i) { return NB.pos[i]; }), cols: nbDigits(w.num).length, val: w.val }; },
  pillKeys: {
    sSplit: 0, sLoose: 0, sGroup: { d: 9 }, sGroupAsk: 0, sBuild: 0, sPick: 0,
    mSplit: { p: 10000, q: 9999 }, mGroup: { d: 9 }, mNotD: { d: 9 }, mHow: { d: 9 }, mFirst: { d: 9 }, mLong: { n: 5 },
    rSplit: 0, rNum: { r: 4 }, rLoose: { t: 19 }, rGrp: { d: 9 }, rBuild: { n: 99995, m: 5 }, rPick: 0,
    missNum: { v: 27 }, missLeft: { v: 3 }, missMore: { d: 9 }, missBuild: { n: 99999, m: 0, r: 5 }, missShort: 0, missPick: 0,
    ansNum: { r: 4 }, ansGrp: 0, ansLoose: { t: 19 }, ansBuild: { n: 14, m: 5 }, ansPick: 0,
    hO: 0, hSplitQ: 0, hSplit3: 0, hDigit: 0, hAdd: 0, hCount: 0, hG1: { d: 9 }, hT1: { d: 9 }, hLeft: 0, hB2: { m: 5 }, hB3: { a: 5, b: 14 }, hP1: 0, hPe: { t: 21, q: 7, r: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "nines_and_ones" });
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
