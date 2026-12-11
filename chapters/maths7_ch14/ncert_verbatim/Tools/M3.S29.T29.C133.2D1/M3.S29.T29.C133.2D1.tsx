// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch14_viral_newtools/class7_ch14_outside_point_drop_line.html ("Outside Point Drop Line", M3.S29.T29.C133.2D1; the HTML's own id was class7_ch14_outside_point_drop_line).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S29.T29.C133.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Outside Point Drop Line board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Outside Point Drop Line"></svg>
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
/* Outside Point Drop Line · M3.S29.T29.C133.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 14 Constructions and Tilings.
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
var TOOL_ID = "M3.S29.T29.C133.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch14:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Outside Point Drop Line
// KEY: outside_point_drop_line
// PICS: hero_drop

/* NCERT Ganita Prakash Grade 7 ch 14, "Constructions and Tilings" (slot M3.S29.T29.C133.2D1): dropping a perpendicular from a point P outside a line l,
   then building and halving angles (60 -> 30 -> 15) with the same three moves.
   Learning object: ONE idea in two costumes. An arc from the centre cuts two points on the figure (l, or the two arms); equal arcs from those two points cross
   on the far side; the line from the centre to the crossing is the perpendicular bisector of the two points. The plan's Perpendicular / Angle mode switch is NOT a
   mode here: rounds 1-4 are the perpendicular (flat l, P close to l, slanting l, an arc too small to reach l), rounds 5-6 are the angle cards (30 by halving 60,
   15 by halving 30), each with its own task.
   The child sets a radius and taps the centre; the tool draws a TRUE circle arc from the geometry. Every length and angle on the board (PA = PB, the angle with l,
   P to l, the halves) is computed from what was really drawn, so unequal radii give a crossing that is NOT on the bisector and a red, wrong angle.
   World coordinates are in cm (y down); one scale k maps them to the board.
   Tolerances: a tap is accepted within 1 cm (60 board units at least) of the point; radii move in 0.5 cm steps; an angle counts within 0.5 degrees. */
Object.assign(STR, {
  title: ["Outside Point Drop Line", "बाहर के बिंदु से लंब", "બહારના બિંદુથી લંબ"],
  blurb: ["Draw arcs from a point. Drop a perpendicular.", "बिंदु से चाप खींचो। लंब गिराओ।", "બિંદુથી ચાપ દોરો. લંબ ઉતારો."],
  finishTitle: ["Perpendiculars and angles built", "बनाए गए लंब और कोण", "બનાવેલા લંબ અને ખૂણા"],
  tDrop1: ["Drop the perpendicular from P to line l.", "P से रेखा l पर लंब गिराओ।", "P થી રેખા l પર લંબ ઉતારો."],
  tDrop2: ["P is close to l. Drop the perpendicular.", "P, l के पास है। लंब गिराओ।", "P, l ની નજીક છે. લંબ ઉતારો."],
  tDrop3: ["Line l slants. Drop the perpendicular from P.", "रेखा l तिरछी है। P से लंब गिराओ।", "રેખા l ત્રાંસી છે. P થી લંબ ઉતારો."],
  tSmall: ["Draw an arc from P that is too small to reach l.", "P से ऐसा छोटा चाप खींचो जो l तक न पहुँचे।", "P થી એવો નાનો ચાપ દોરો જે l સુધી ન પહોંચે."],
  tReach: ["Make the arc bigger so it cuts l twice.", "चाप इतना बड़ा करो कि वह l को दो बार काटे।", "ચાપ એટલો મોટો કરો કે તે l ને બે વાર છેદે."],
  tSix: ["Build a 60° angle with two equal arcs.", "दो बराबर चाप से 60° का कोण बनाओ।", "બે સરખા ચાપથી 60° નો ખૂણો બનાવો."],
  tHalf: ["Halve the {a}° angle to make {b}°.", "{a}° के कोण को आधा करके {b}° बनाओ।", "{a}° ના ખૂણાને અડધો કરી {b}° બનાવો."],
  pAng: ["What angle does PQ make with l?", "PQ रेखा l से कितना कोण बनाती है?", "PQ રેખા l સાથે કેટલો ખૂણો બનાવે છે?"],
  pDist: ["How far is P from line l?", "P, रेखा l से कितनी दूर है?", "P, રેખા l થી કેટલું દૂર છે?"],
  pWhy: ["Why are triangles PAQ and PBQ the same?", "त्रिभुज PAQ और PBQ एक-जैसे क्यों हैं?", "ત્રિકોણ PAQ અને PBQ સરખા કેમ છે?"],
  pMore: ["How big must the radius be to cut l twice?", "l को दो बार काटने के लिए त्रिज्या कितनी हो?", "l ને બે વાર છેદવા ત્રિજ્યા કેટલી જોઈએ?"],
  pHalf: ["Each half of {a}° is how many degrees?", "{a}° का हर आधा कितने अंश का है?", "{a}° નો દરેક અડધો ભાગ કેટલા અંશનો છે?"],
  pTwice: ["Halving {a}° twice gives which angle?", "{a}° को दो बार आधा करने पर कौन-सा कोण मिलता है?", "{a}° ને બે વાર અડધો કરતાં કયો ખૂણો મળે?"],
  oSSS: ["SSS: sides match", "SSS: भुजाएँ बराबर", "SSS: બાજુ સરખી"], oOne: ["Only one side", "सिर्फ़ एक भुजा", "ફક્ત એક બાજુ"], oLooks: ["Only looks equal", "सिर्फ़ दिखने में", "ફક્ત દેખાવમાં"],
  oCm: ["{v} cm", "{v} सेमी", "{v} સેમી"], oDeg: ["{a}°", "{a}°", "{a}°"],
  oMore: ["More than {h} cm", "{h} सेमी से ज़्यादा", "{h} સેમીથી વધુ"], oExact: ["Exactly {h} cm", "ठीक {h} सेमी", "બરાબર {h} સેમી"], oLess: ["Less than {h} cm", "{h} सेमी से कम", "{h} સેમીથી ઓછું"],
  join: ["Join", "जोड़ो", "જોડો"],
  lArc: ["Arc from {z}", "{z} से चाप", "{z} થી ચાપ"], lEq: ["Equal arcs", "बराबर चाप", "સરખા ચાપ"], lJoin: ["Join {z} to {q}", "{z} को {q} से जोड़ो", "{z} ને {q} સાથે જોડો"],
  eqRad: ["{a} = {b} = {v}", "{a} = {b} = {v}", "{a} = {b} = {v}"], eqLen: ["{a} = {v}", "{a} = {v}", "{a} = {v}"],
  angleP: ["Angle with l: {v}", "l से कोण: {v}", "l સાથે ખૂણો: {v}"], angleV: ["Angle: {v}", "कोण: {v}", "ખૂણો: {v}"], pToL: ["P to l: {v}", "P से l: {v}", "P થી l: {v}"],
  gapW: ["Gap {g} cm", "खाली जगह {g} सेमी", "ખાલી જગ્યા {g} સેમી"],
  angleW: ["Angle: {t}°", "कोण: {t}°", "ખૂણો: {t}°"], halvesW: ["Halves: {a}° and {b}°", "भाग: {a}° और {b}°", "ભાગ: {a}° અને {b}°"], halvesBlank: ["Halves: – and –", "भाग: – और –", "ભાગ: – અને –"],
  sZ0: ["Set a radius. Tap {z} to draw an arc.", "त्रिज्या चुनो। चाप के लिए {z} दबाओ।", "ત્રિજ્યા પસંદ કરો. ચાપ માટે {z} ટેપ કરો."],
  sXY: ["Use one radius. Tap A, then tap B.", "एक ही त्रिज्या लो। A दबाओ, फिर B।", "એક જ ત્રિજ્યા લો. A ટેપ કરો, પછી B."],
  sX6: ["Keep the radius. Tap A for the next arc.", "त्रिज्या वही रखो। अगले चाप के लिए A दबाओ।", "ત્રિજ્યા એ જ રાખો. આગલા ચાપ માટે A ટેપ કરો."],
  sJoin: ["Press Join to draw {z}{q}.", "{z}{q} खींचने के लिए जोड़ो दबाओ।", "{z}{q} દોરવા જોડો દબાવો."],
  sSmall: ["Set a small radius. Tap P.", "छोटी त्रिज्या चुनो। P दबाओ।", "નાની ત્રિજ્યા પસંદ કરો. P ટેપ કરો."],
  sReach: ["Press + to grow it. Tap P again.", "+ दबाकर बढ़ाओ। फिर P दबाओ।", "+ દબાવી વધારો. ફરી P ટેપ કરો."],
  sayPick: ["Look at your drawing. Pick an answer.", "अपनी आकृति देखो। उत्तर चुनो।", "તમારી આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  mCutL: ["Arc cuts l at A and B. PA = PB.", "चाप l को A, B पर काटता है। PA = PB।", "ચાપ l ને A, B પર છેદે છે. PA = PB."],
  mCutArms: ["Arc cuts the arms at A and B.", "चाप भुजाओं को A, B पर काटता है।", "ચાપ ભુજાઓને A, B પર છેદે છે."],
  mCutBase: ["Arc cuts the base line at A.", "चाप आधार रेखा को A पर काटता है।", "ચાપ આધાર રેખાને A પર છેદે છે."],
  mNoCut: ["No cut points. Try a bigger radius.", "कटान बिंदु नहीं। बड़ी त्रिज्या लो।", "છેદબિંદુ નથી. મોટી ત્રિજ્યા લો."],
  mTouch: ["The arc only touches l. Go bigger.", "चाप l को बस छूता है। बड़ा करो।", "ચાપ l ને ફક્ત અડે છે. મોટો કરો."],
  mShort: ["The arc falls {g} cm short of l.", "चाप l से {g} सेमी पहले रुक गया।", "ચાપ l થી {g} સેમી ટૂંકો પડ્યો."],
  mArc2: ["Arc from {c} drawn. Now tap {d}.", "{c} से चाप बना। अब {d} दबाओ।", "{c} થી ચાપ બન્યો. હવે {d} ટેપ કરો."],
  mCross: ["Arcs cross at {q}. Press Join.", "चाप {q} पर कटते हैं। जोड़ो दबाओ।", "ચાપ {q} પર છેદે છે. જોડો દબાવો."],
  mNoCross: ["The arcs do not meet. Use a bigger radius.", "चाप नहीं मिलते। बड़ी त्रिज्या लो।", "ચાપ મળતા નથી. મોટી ત્રિજ્યા લો."],
  mOff: ["Crossing is off the paper. Undo it.", "कटान बिंदु कागज़ से बाहर है। वापस करो।", "છેદબિંદુ કાગળ બહાર છે. પાછું કરો."],
  mTapZ: ["Tap {z}, within 1 cm.", "{z} के 1 सेमी के भीतर दबाओ।", "{z} ની 1 સેમી અંદર ટેપ કરો."],
  mTapAB: ["Tap A or B, within 1 cm.", "A या B के 1 सेमी के भीतर दबाओ।", "A કે B ની 1 સેમી અંદર ટેપ કરો."],
  mTapA: ["Tap A, within 1 cm.", "A के 1 सेमी के भीतर दबाओ।", "A ની 1 સેમી અંદર ટેપ કરો."],
  mLaid: ["Line drawn. Read the readouts above.", "रेखा खिंची। ऊपर की रीडिंग पढ़ो।", "રેખા દોરાઈ. ઉપરના રીડિંગ વાંચો."],
  rBuildP: ["Perpendicular! PQ meets l at 90°.", "लंब बन गया! PQ, l से 90° पर मिलती है।", "લંબ બન્યો! PQ, l ને 90° પર મળે છે."],
  mWrongP: ["Angle is {a}°, not 90°. Check the radii.", "कोण {a}° है, 90° नहीं। त्रिज्याएँ देखो।", "ખૂણો {a}° છે, 90° નથી. ત્રિજ્યા જુઓ."],
  ansBuildP: ["Equal arcs give a line at 90° to l.", "बराबर चाप से l पर 90° की रेखा बनती है।", "સરખા ચાપથી l પર 90° ની રેખા બને છે."],
  rBuildA: ["Bisector done! Both halves are {h}°.", "समद्विभाजक बन गया! दोनों भाग {h}° हैं।", "દ્વિભાજક બન્યો! બંને ભાગ {h}° છે."],
  mUneq: ["Halves {a}° and {b}° differ. Check radii.", "भाग {a}° और {b}° अलग हैं। त्रिज्याएँ देखो।", "ભાગ {a}° અને {b}° અલગ છે. ત્રિજ્યા જુઓ."],
  ansBuild: ["The bisector gives two halves of {h}°.", "समद्विभाजक से दो भाग {h}° के बनते हैं।", "દ્વિભાજકથી બે ભાગ {h}° ના બને છે."],
  rSix: ["60° built! OA = OB = AB.", "60° बन गया! OA = OB = AB।", "60° બની ગયો! OA = OB = AB."],
  mSixNo: ["Angle is {a}°, not 60°. Check the radii.", "कोण {a}° है, 60° नहीं। त्रिज्याएँ देखो।", "ખૂણો {a}° છે, 60° નથી. ત્રિજ્યા જુઓ."],
  ansSix: ["Equal arcs from O and A give 60°.", "O और A से बराबर चाप 60° देते हैं।", "O અને A થી સરખા ચાપ 60° આપે છે."],
  rSmall: ["No cut points: {g} cm short of l.", "कटान बिंदु नहीं: l से {g} सेमी पहले।", "છેદબિંદુ નથી: l થી {g} સેમી ટૂંકો."],
  mReachJ: ["This arc reaches l. Make it smaller.", "यह चाप l तक पहुँचता है। छोटा करो।", "આ ચાપ l સુધી પહોંચે છે. નાનો કરો."],
  ansSmall: ["An arc of {r} cm stops short of l.", "{r} सेमी का चाप l तक नहीं पहुँचता।", "{r} સેમીનો ચાપ l સુધી પહોંચતો નથી."],
  rReach: ["Now the arc cuts l at A and B!", "अब चाप l को A और B पर काटता है!", "હવે ચાપ l ને A અને B પર છેદે છે!"],
  mStill: ["Still no two cut points. Go bigger.", "अब भी दो कटान बिंदु नहीं। बड़ा करो।", "હજી બે છેદબિંદુ નથી. મોટો કરો."],
  ansReach: ["A radius of {r} cm cuts l twice.", "{r} सेमी त्रिज्या l को दो बार काटती है।", "{r} સેમી ત્રિજ્યા l ને બે વાર છેદે છે."],
  rAng: ["Right! PQ meets l at {a}°.", "सही! PQ, l से {a}° पर मिलती है।", "સાચું! PQ, l ને {a}° પર મળે છે."],
  rDist: ["Right! P is {v} cm from l.", "सही! P, l से {v} सेमी दूर है।", "સાચું! P, l થી {v} સેમી દૂર છે."],
  rSSS: ["Right! Three pairs of sides match.", "सही! भुजाओं के तीनों जोड़े बराबर।", "સાચું! બાજુની ત્રણે જોડ સરખી."],
  rMore: ["Right! More than {h} cm.", "सही! {h} सेमी से ज़्यादा।", "સાચું! {h} સેમીથી વધુ."],
  rHalf: ["Right! Each half is {h}°.", "सही! हर आधा {h}° का है।", "સાચું! દરેક અડધો {h}° નો છે."],
  rTwice: ["Right! Halving twice gives {x}°.", "सही! दो बार आधा करने पर {x}° मिला।", "સાચું! બે વાર અડધો કરતાં {x}° મળ્યો."],
  missPick: ["Look at your drawing again.", "अपनी आकृति फिर देखो।", "તમારી આકૃતિ ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hP01: ["Find two points on l equally far from P.", "l पर P से बराबर दूरी के दो बिंदु ढूँढो।", "l પર P થી સરખા અંતરે બે બિંદુ શોધો."],
  hP02: ["An arc centred at P gives those two points.", "P केंद्र वाला चाप वे दो बिंदु देता है।", "P કેન્દ્રવાળો ચાપ તે બે બિંદુ આપે છે."],
  hP03: ["Use a radius over {d} cm. Tap P.", "{d} सेमी से बड़ी त्रिज्या लो। P दबाओ।", "{d} સેમીથી મોટી ત્રિજ્યા લો. P ટેપ કરો."],
  hP11: ["Now A and B each need an arc.", "अब A और B हर एक से चाप चाहिए।", "હવે A અને B દરેકથી ચાપ જોઈએ."],
  hP12: ["Use the same radius for both.", "दोनों के लिए एक ही त्रिज्या लो।", "બંને માટે એક જ ત્રિજ્યા લો."],
  hP13: ["The arcs cross on the side away from P.", "चाप P से दूर वाली ओर कटते हैं।", "ચાપ P થી દૂરની બાજુએ છેદે છે."],
  hP21: ["Join the crossing to P.", "कटान बिंदु को P से जोड़ो।", "છેદબિંદુને P સાથે જોડો."],
  hJ2: ["Press the Join button.", "जोड़ो बटन दबाओ।", "જોડો બટન દબાવો."],
  hP23: ["PA = PB, so the line meets l at 90°.", "PA = PB, इसलिए रेखा l से 90° पर मिलती है।", "PA = PB, તેથી રેખા l ને 90° પર મળે છે."],
  hU1: ["Angles within 0.5° of {t}° count.", "{t}° से 0.5° के भीतर के कोण मान्य हैं।", "{t}° થી 0.5° ની અંદરના ખૂણા માન્ય છે."],
  hU2: ["Were the radii from A and B equal?", "क्या A और B की त्रिज्याएँ बराबर थीं?", "શું A અને B ની ત્રિજ્યા સરખી હતી?"],
  hU3: ["Undo the arcs and use one radius.", "चाप वापस करो और एक त्रिज्या लो।", "ચાપ પાછા કરો અને એક ત્રિજ્યા લો."],
  hO01: ["Put the needle on O. Draw an arc.", "सुई O पर रखो। चाप खींचो।", "સોય O પર મૂકો. ચાપ દોરો."],
  hO02: ["The arc cuts both arms at A and B.", "चाप दोनों भुजाओं को A, B पर काटे।", "ચાપ બંને ભુજાને A, B પર છેદે."],
  hO03: ["Set a radius, then tap O.", "त्रिज्या चुनो, फिर O दबाओ।", "ત્રિજ્યા પસંદ કરો, પછી O ટેપ કરો."],
  hO11: ["Which two points start the next arcs?", "अगले चाप किन दो बिंदुओं से बनते हैं?", "આગલા ચાપ કયા બે બિંદુથી બને?"],
  hO12: ["Use one radius from A and from B.", "A और B से एक ही त्रिज्या लो।", "A અને B થી એક જ ત્રિજ્યા લો."],
  hO13: ["The arcs cross inside the angle at C.", "चाप कोण के भीतर C पर कटते हैं।", "ચાપ ખૂણાની અંદર C પર છેદે છે."],
  hO21: ["Join O to C.", "O को C से जोड़ो।", "O ને C સાથે જોડો."],
  hO23: ["OC splits the angle into equal halves.", "OC कोण को बराबर भागों में बाँटती है।", "OC ખૂણાને સરખા ભાગમાં વહેંચે છે."],
  hS02: ["The arc cuts the base line at A.", "चाप आधार रेखा को A पर काटता है।", "ચાપ આધાર રેખાને A પર છેદે છે."],
  hS11: ["Now put the needle on A.", "अब सुई A पर रखो।", "હવે સોય A પર મૂકો."],
  hS12: ["Use the same radius as before.", "पहले वाली ही त्रिज्या लो।", "પહેલાંની જ ત્રિજ્યા લો."],
  hS13: ["The arcs cross at B, above the line.", "चाप रेखा के ऊपर B पर कटते हैं।", "ચાપ રેખાની ઉપર B પર છેદે છે."],
  hS21: ["Join O to B.", "O को B से जोड़ो।", "O ને B સાથે જોડો."],
  hS23: ["OA, OB and AB are equal: 60°.", "OA, OB और AB बराबर हैं: 60°।", "OA, OB અને AB સરખા છે: 60°."],
  hSm1: ["The arc must stop before it reaches l.", "चाप l तक पहुँचने से पहले रुके।", "ચાપ l સુધી પહોંચતાં પહેલાં અટકે."],
  hSm2: ["Press − to make the radius smaller.", "त्रिज्या छोटी करने के लिए − दबाओ।", "ત્રિજ્યા નાની કરવા − દબાવો."],
  hSm3: ["Pick a radius under {d} cm. Tap P.", "{d} सेमी से छोटी त्रिज्या लो। P दबाओ।", "{d} સેમીથી નાની ત્રિજ્યા લો. P ટેપ કરો."],
  hRc1: ["What happens when the radius grows?", "त्रिज्या बढ़ने पर क्या होता है?", "ત્રિજ્યા વધતાં શું થાય છે?"],
  hRc2: ["Press + until the arc crosses l.", "चाप के l को पार करने तक + दबाओ।", "ચાપ l ને પાર કરે ત્યાં સુધી + દબાવો."],
  hRc3: ["Try more than {d} cm. Tap P again.", "{d} सेमी से बड़ी लो। फिर P दबाओ।", "{d} સેમીથી મોટી લો. ફરી P ટેપ કરો."],
  hPk1: ["Read the readouts above the paper.", "कागज़ के ऊपर की रीडिंग पढ़ो।", "કાગળ ઉપરના રીડિંગ વાંચો."],
  hPk2: ["Compare the numbers you see.", "दिखने वाली संख्याओं की तुलना करो।", "દેખાતી સંખ્યાઓની સરખામણી કરો."],
  hW1: ["Look at triangles PAQ and PBQ.", "त्रिभुज PAQ और PBQ देखो।", "ત્રિકોણ PAQ અને PBQ જુઓ."],
  hW2: ["Compare their sides one by one.", "उनकी भुजाओं की एक-एक करके तुलना करो।", "તેમની બાજુઓની એક-એક સરખામણી કરો."],
  hW3: ["PA = PB, AQ = BQ and PQ is shared.", "PA = PB, AQ = BQ और PQ उभयनिष्ठ है।", "PA = PB, AQ = BQ અને PQ સામાન્ય છે."],
  hM1: ["Does a small arc reach l?", "क्या छोटा चाप l तक पहुँचता है?", "શું નાનો ચાપ l સુધી પહોંચે છે?"],
  hM2: ["It needs to go past l, not just touch.", "उसे l के पार जाना है, सिर्फ़ छूना नहीं।", "તેણે l ને પાર જવું જોઈએ, ફક્ત અડવું નહીં."],
  hH1: ["Half of {t}° is how many degrees?", "{t}° का आधा कितने अंश है?", "{t}° નો અડધો કેટલા અંશ છે?"],
  hT1: ["Halve the first half again.", "पहले आधे को फिर आधा करो।", "પહેલા અડધાને ફરી અડધો કરો."],
  hT2: ["What is half of {a}°?", "{a}° का आधा कितना है?", "{a}° નો અડધો કેટલો?"],
  wP1: ["A and B are on one arc from P, so PA = PB.", "A और B, P के एक ही चाप पर हैं, इसलिए PA = PB।", "A અને B, P ના એક જ ચાપ પર છે, તેથી PA = PB."],
  wP2: ["Equal arcs from A and B make AQ = BQ.", "A और B से बराबर चाप लेने पर AQ = BQ।", "A અને B થી સરખા ચાપ લેતાં AQ = BQ."],
  wP3: ["PQ is shared: SSS, so PQ meets l at 90°.", "PQ उभयनिष्ठ है: SSS, इसलिए PQ, l से 90° पर मिलती है।", "PQ સામાન્ય છે: SSS, તેથી PQ, l ને 90° પર મળે છે."],
  wR4: ["An arc cuts l twice only if its radius is more than the distance from P to l.", "चाप l को दो बार तभी काटता है जब उसकी त्रिज्या P से l की दूरी से ज़्यादा हो।", "ચાપ l ને બે વાર ત્યારે જ છેદે જ્યારે તેની ત્રિજ્યા P થી l ના અંતર કરતાં વધુ હોય."],
  wA1: ["OA = OB, AC = BC and OC is shared: SSS.", "OA = OB, AC = BC और OC उभयनिष्ठ है: SSS।", "OA = OB, AC = BC અને OC સામાન્ય છે: SSS."],
  wA2: ["So OC splits the angle into equal halves.", "इसलिए OC कोण को बराबर भागों में बाँटती है।", "તેથી OC ખૂણાને સરખા ભાગમાં વહેંચે છે."],
  wA3: ["Halving 60° gives 30°, and halving 30° gives 15°.", "60° को आधा करने पर 30° और 30° को आधा करने पर 15° मिलता है।", "60° ને અડધો કરતાં 30° અને 30° ને અડધો કરતાં 15° મળે છે."],
  wS1: ["Equal arcs from O and A make OA = OB = AB.", "O और A से बराबर चाप लेने पर OA = OB = AB।", "O અને A થી સરખા ચાપ લેતાં OA = OB = AB."],
  wS2: ["A triangle with three equal sides has 60° angles.", "तीन बराबर भुजाओं वाले त्रिभुज के कोण 60° के होते हैं।", "ત્રણ સરખી બાજુવાળા ત્રિકોણના ખૂણા 60° ના હોય છે."]
});

var ARC_MS = 520, CUR_RMAX = 5;
var MP = { k: 60, cx: 0, cy: 0, ox: 0, oy: 0 };   /* world cm -> board units */
function W2(p) { return [MP.ox + MP.k * (p[0] - MP.cx), MP.oy + MP.k * (p[1] - MP.cy)]; }
function dirU(a) { return [Math.cos(a * D2R), Math.sin(a * D2R)]; }
function dgr(x) { return fmt(x, 1) + "°"; }
function mkPerp(al, h, s, win, r0, extra) {   /* line l through (0,0) tilted al degrees; P is h cm off it, s cm along it from the foot */
  var u = dirU(al), n = [Math.sin(al * D2R), -Math.cos(al * D2R)], o = { kind: "perp", u: u, F: [0, 0], P: addP(mulP(n, h), mulP(u, s)), win: win, r0: r0 }, key;
  for (key in extra) o[key] = extra[key];
  return o;
}
var ANG = { kind: "ang", O: [-3.4, 1.7], a1: 0, th: 60, win: [-4.3, -3.3, 4.6, 2.5], r0: 3 };
var RR = [
  mkPerp(0, 2.5, -0.5, [-4.6, -3.5, 3.8, 3.5], 3, { steps: ["build", "pick"], last: "build", pk: "ang", tk: "tDrop1" }),
  mkPerp(0, 1.2, 0.6, [-3.6, -2.3, 4.5, 2.7], 2.5, { steps: ["build", "pick"], last: "build", pk: "dist", tk: "tDrop2" }),
  mkPerp(-20, 2.5, 0, [-4.3, -3.3, 4.3, 3.4], 3, { steps: ["build", "pick"], last: "build", pk: "why", tk: "tDrop3" }),
  mkPerp(0, 3, 0.4, [-4.3, -4, 4.9, 1.5], 3.5, { steps: ["small", "reach", "pick"], last: "reach", pk: "more" }),
  Object.assign({ steps: ["sixty", "build", "pick"], last: "build", pk: "half" }, ANG),
  Object.assign({ steps: ["build", "build2", "pick"], last: "build2", pk: "twice" }, ANG)
];
function cfg(rd, id) {   /* the figure the CURRENT step works on */
  var foot, th;
  if (rd.kind === "perp") { foot = footOf(rd.P, rd.F, addP(rd.F, rd.u)); return { kind: "perp", Z: rd.P, F: rd.F, u: rd.u, foot: foot, d: dist(rd.P, foot), n: unitP(subP(rd.P, foot)), zn: "P", qn: "Q" }; }
  th = id === "build2" ? rd.th / 2 : rd.th;
  return { kind: id === "sixty" ? "six" : "ang", Z: rd.O, a1: rd.a1, th: th, a2: rd.a1 - th, zn: "O", qn: id === "sixty" ? "B" : "C" };
}
function inWin(rd, p) { var v = rd.win; return p[0] >= v[0] - 1e-6 && p[0] <= v[2] + 1e-6 && p[1] >= v[1] - 1e-6 && p[1] <= v[3] + 1e-6; }
function geom(rd, id, w) {   /* everything the figure shows, computed from the arcs drawn: cut points A, B and the crossing Q */
  var c = cfg(rd, id), a = w.arcs || {}, g = { c: c, Z: c.Z }, rz, cs, cc, nS;
  if (!a.Z) return g;
  rz = a.Z.r;
  if (c.kind === "perp") {
    if (Math.abs(rz - c.d) < 1e-6) g.touch = true;
    else if (rz < c.d) g.nocut = true;
    else { cs = lineCircle(c.F, addP(c.F, c.u), c.Z, rz); g.X = cs[1]; g.Y = cs[0]; }
  } else if (c.kind === "six") g.X = polar(c.Z, rz, c.a1);
  else { g.X = polar(c.Z, rz, c.a1); g.Y = polar(c.Z, rz, c.a2); }
  if (g.X && g.Y) { g.mid = midP(g.X, g.Y); g.nF = unitP(subP(g.mid, c.Z)); }
  if (!g.X || !a.X) return g;
  if (c.kind === "six") {
    cc = circleCircle(c.Z, rz, g.X, a.X.r); nS = dirU(c.a1 - 90);
    if (!cc.length) g.nocross = true; else g.Q = dotP(subP(cc[0], c.Z), nS) > 0 ? cc[0] : cc[1];
  } else if (g.Y && a.Y) {
    cc = circleCircle(g.X, a.X.r, g.Y, a.Y.r);
    if (!cc.length) g.nocross = true; else g.Q = dotP(subP(cc[0], g.mid), g.nF) > 0 ? cc[0] : cc[1];
  }
  if (g.Q) g.off = !inWin(rd, g.Q);
  return g;
}
function stageOf(rd, id, w) {   /* 0 centre arc, 1 arcs from A and B, 2 ready to join, 3 joined */
  var g = geom(rd, id, w);
  return !g.X ? 0 : (!g.Q || g.off) ? 1 : w.joined ? 3 : 2;
}
function resOf(rd, id, w) {   /* what the joined line really did: computed from the geometry, never from the plan */
  var g = geom(rd, id, w), c = g.c, d, a, t, den, F2, ang, h1, h2;
  if (!w.joined || !g.Q) return null;
  d = subP(g.Q, c.Z); a = angOf(c.Z, g.Q);
  if (c.kind === "perp") {
    den = d[0] * c.u[1] - d[1] * c.u[0]; if (Math.abs(den) < 1e-9) return null;
    t = ((c.F[0] - c.Z[0]) * c.u[1] - (c.F[1] - c.Z[1]) * c.u[0]) / den; F2 = addP(c.Z, mulP(d, t));
    ang = Math.abs(angDiff(a, angOf([0, 0], c.u))); if (ang > 90) ang = 180 - ang;
    return { ang: ang, F2: F2, pf: dist(c.Z, F2), right: Math.abs(ang - 90) < 0.5 };
  }
  if (c.kind === "six") { ang = Math.abs(angDiff(a, c.a1)); return { ang: ang, ok: Math.abs(ang - 60) < 0.5 }; }
  h1 = Math.abs(angDiff(a, c.a1)); h2 = Math.abs(angDiff(c.a2, a));
  return { h1: h1, h2: h2, eq: Math.abs(h1 - h2) < 0.5 && Math.abs(h1 + h2 - c.th) < 1 };
}
function goodOf(res, c) { return !!res && (c.kind === "perp" ? res.right : c.kind === "six" ? res.ok : res.eq); }
function arcSpec(gm, key, a) {   /* the stretch of circle drawn for one arc: centre, radius, start angle, sweep (all in world cm / degrees) */
  var c = gm.c, ctr, a0, sw, half;
  if (key === "Z") {
    ctr = c.Z;
    if (c.kind === "perp") { half = a.r >= c.d ? Math.min(88, Math.acos(Math.min(1, c.d / a.r)) / D2R + 25) : 42; a0 = angOf(c.Z, c.foot) - half; sw = 2 * half; }
    else if (c.kind === "six") { a0 = c.a1 - 150; sw = 160; }
    else { half = c.th / 2 + 14; a0 = c.a1 - c.th / 2 - half; sw = 2 * half; }
  } else {
    if (!gm[key]) return null;
    ctr = gm[key];
    if (c.kind === "six") { a0 = c.a1 + 175; sw = 130; }
    else { if (!gm.nF) return null; a0 = angOf([0, 0], gm.nF) - 90; sw = 180; }   /* the half circle on the far side of AB */
  }
  return { c: ctr, r: a.r, a0: a0, sw: sw };
}
function rmaxOf(rd, id, w) {   /* the biggest radius (0.5 cm steps) whose cut points / crossing still stay on the paper */
  var st = stageOf(rd, id, w), best = 0.5, rr, w2, g, ok, single = id === "small" || id === "reach";
  for (rr = 0.5; rr <= 9; rr += 0.5) {
    if (st === 0 || single) {
      w2 = { arcs: { Z: { r: rr } }, joined: null }; g = geom(rd, id, w2);
      ok = (!g.X || inWin(rd, g.X)) && (!g.Y || inWin(rd, g.Y)) && (g.c.kind !== "six" || inWin(rd, polar(g.c.Z, rr, g.c.a1 - 60)));
    } else { w2 = { arcs: { Z: w.arcs.Z, X: { r: rr }, Y: { r: rr } }, joined: null }; g = geom(rd, id, w2); ok = !g.Q || inWin(rd, g.Q); }
    if (!ok) break; best = rr;
  }
  return best;
}
function setRadius(d) { var w = S.w; w.r = clampN(w.r + d, 0.5, CUR_RMAX); sfx.tick(); }
function pushLog(w, k) { w.log = w.log.filter(function (x) { return x !== k; }); w.log.push(k); }
function drawArc(key) {
  var r = roundOf(), id = stepId(), w = S.w, c = cfg(r, id), g, other = key === "X" ? "B" : "A", single = id === "small" || id === "reach";
  w.arcs[key] = { r: w.r, t0: now() }; pushLog(w, key); sfx.fold(); tween(ARC_MS + 80);
  g = geom(r, id, w);
  if (key === "Z") {
    if (id === "small") { if (g.nocut) say(tr("mShort", { g: fmt(c.d - w.r, 1) }), "good"); else say(g.touch ? tr("mTouch") : tr("mReachJ"), "miss"); return; }
    if (g.X) say(tr(single || c.kind === "perp" ? "mCutL" : c.kind === "six" ? "mCutBase" : "mCutArms"), "good");
    else say(g.touch ? tr("mTouch") : tr("mNoCut"), "miss");
    return;
  }
  if (c.kind !== "six" && !(w.arcs.X && w.arcs.Y)) { say(tr("mArc2", { c: key === "X" ? "A" : "B", d: other }), "good"); return; }
  if (g.nocross) say(tr("mNoCross"), "miss");
  else if (g.off) say(tr("mOff"), "miss");
  else say(tr("mCross", { q: c.qn }), "good");
}
function tapAt(x, y) {
  var r = roundOf(), id = stepId(), w = S.w, g = geom(r, id, w), st = stageOf(r, id, w), tol = Math.max(60, MP.k), best = null, bd = tol, cand;
  if (w.joined) return;
  cand = (id === "small" || id === "reach" || st === 0) ? [["Z", g.Z]] : [["X", g.X], ["Y", g.Y]];
  cand.forEach(function (q) { if (!q[1]) return; var dd = dist([x, y], W2(q[1])); if (dd <= bd) { bd = dd; best = q[0]; } });
  if (!best) { softMiss(cand[0][0] === "Z" ? tr("mTapZ", { z: g.c.zn }) : g.c.kind === "six" ? tr("mTapA") : tr("mTapAB")); return; }
  sfx.pop(); drawArc(best);
}
function doJoin() {
  var r = roundOf(), id = stepId(), w = S.w;
  if (stageOf(r, id, w) !== 2) return;
  w.joined = { t0: now() }; pushLog(w, "join"); sfx.fold(); tween(1200); say(tr("mLaid"));
}
function doUndo() {
  var w = S.w, k = w.log.pop();
  if (!k) return;
  if (k === "join") w.joined = null; else delete w.arcs[k];
  sfx.tick(); say(ENG.say(roundOf(), stepId(), w), "info");
}
function plab(g, s, p, col) {
  var t = txt(g, s, p[0], p[1] + 11, { size: "label", anchor: "middle", fill: col || C.brand });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function chipRow(g, list, sx, sw) {
  var gp = 12, i, tot = 0, ws = list.map(function (c) { return Math.max(c.minw || 0, measure(c.t, T.micro) + 34); }), x = sx;
  ws.forEach(function (v) { tot += v + gp; });
  if (tot - gp > sw) ws = list.map(function (c) { return measure(c.t, T.micro) + 34; });
  list.forEach(function (c, n) {
    var st = c.o === "g" ? { fill: C.goodPale, stroke: C.good, ink: C.goodDark } : c.o === "b" ? { fill: "#FDECE8", stroke: C.coralDark, ink: C.coralDark } : {};
    chip(g, x + ws[n] / 2, 40, c.t, { size: "micro", minw: ws[n], fill: st.fill, stroke: st.stroke, ink: st.ink }); x += ws[n] + gp;
  });
}
function pickOf(r) {
  var w = S.w, res = resOf(r, r.last, w), a, v, rz, ansS, oth, h, x;
  if (r.pk === "ang") { a = Math.round(res ? res.ang : 90); return { opts: [dgr(a === 60 ? 45 : 60), dgr(a), dgr(a === 45 ? 30 : 45)], ans: dgr(a) }; }
  if (r.pk === "dist") {
    v = res ? res.pf : cfg(r, "build").d; rz = w.arcs.Z ? w.arcs.Z.r : r.r0; ansS = fmt(v, 1); oth = [];
    [fmt(rz, 1), fmt(2 * v, 1), fmt(v + 1, 1), fmt(v + 2, 1)].forEach(function (s) { if (s !== ansS && oth.indexOf(s) < 0) oth.push(s); });
    return { opts: [tr("oCm", { v: oth[0] }), tr("oCm", { v: oth[1] }), tr("oCm", { v: ansS })], ans: tr("oCm", { v: ansS }) };
  }
  if (r.pk === "why") return { opts: [tr("oOne"), tr("oSSS"), tr("oLooks")], ans: tr("oSSS") };
  if (r.pk === "more") { h = fmt(cfg(r, "reach").d, 1); return { opts: [tr("oLess", { h: h }), tr("oExact", { h: h }), tr("oMore", { h: h })], ans: tr("oMore", { h: h }) }; }
  if (r.pk === "half") { x = res ? res.h1 : r.th / 2; return { opts: [dgr(x), dgr(r.th), dgr(r.th / 3)], ans: dgr(x) }; }
  x = res ? res.h1 : r.th / 4;
  return { opts: [dgr(r.th / 3), dgr(r.th / 2), dgr(x)], ans: dgr(x) };
}
function revealFor(r, id, w) {
  var T0 = now() - ARC_MS - 200, c = cfg(r, id), rr = r.r0;
  if (id === "small") { rr = Math.max(0.5, c.d - 1); w.arcs = { Z: { r: rr, t0: T0 } }; w.r = rr; w.joined = null; return; }
  if (id === "reach") { rr = c.d + 1; w.arcs = { Z: { r: rr, t0: T0 } }; w.r = rr; w.joined = null; return; }
  w.arcs = { Z: { r: rr, t0: T0 }, X: { r: rr, t0: T0 } }; if (c.kind !== "six") w.arcs.Y = { r: rr, t0: T0 };
  w.joined = { t0: T0 - 2000 }; w.log = Object.keys(w.arcs).concat(["join"]); w.r = rr;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { r: r.r0, arcs: {}, log: [], joined: null, done: [] }; },
  onStep: function (r, id, w) {
    if (isPick(id) || !w.arcs.Z) return;
    w.done.push({ id: r.steps[r.steps.indexOf(id) - 1], arcs: JSON.parse(JSON.stringify(w.arcs)) });
    w.arcs = {}; w.log = []; w.joined = null;
  },
  task: function (r, id) {
    var c;
    if (id === "small") return tr("tSmall");
    if (id === "reach") return tr("tReach");
    if (id === "sixty") return tr("tSix");
    if (id === "build" || id === "build2") { if (r.kind === "perp") return tr(r.tk); c = cfg(r, id); return tr("tHalf", { a: fmt(c.th, 1), b: fmt(c.th / 2, 1) }); }
    return tr({ ang: "pAng", dist: "pDist", why: "pWhy", more: "pMore", half: "pHalf", twice: "pTwice" }[r.pk], { a: fmt(r.th || 0, 1) });
  },
  say: function (r, id, w) {
    var c, st, g;
    if (isPick(id)) return tr("sayPick");
    if (id === "small") return tr("sSmall");
    if (id === "reach") return tr("sReach");
    c = cfg(r, id); st = stageOf(r, id, w); g = geom(r, id, w);
    if (st === 0) return w.arcs.Z ? (g.touch ? tr("mTouch") : tr("mNoCut")) : tr("sZ0", { z: c.zn });
    if (st === 1) {
      if (c.kind === "six") return w.arcs.X ? (g.off ? tr("mOff") : tr("mNoCross")) : tr("sX6");
      if (!w.arcs.X && !w.arcs.Y) return tr("sXY");
      if (!(w.arcs.X && w.arcs.Y)) return tr("mArc2", { c: w.arcs.X ? "A" : "B", d: w.arcs.X ? "B" : "A" });
      return g.off ? tr("mOff") : tr("mNoCross");
    }
    return st === 2 ? tr("sJoin", { z: c.zn, q: c.qn }) : tr("mLaid");
  },
  ready: function (r, id, w) {
    if (id === "small" || id === "reach") return !!w.arcs.Z;
    return !!w.joined && !!geom(r, id, w).Q;
  },
  judge: function (r, id, w) {
    var g = geom(r, id, w), res;
    if (id === "small") return g.nocut ? null : { kind: "reach" };
    if (id === "reach") return g.X ? null : { kind: "still" };
    res = resOf(r, id, w); if (!res) return { kind: "none", a: 0, b: 0 };
    if (id === "sixty") return res.ok ? null : { a: res.ang };
    if (g.c.kind === "perp") return res.right ? null : { a: res.ang };
    return res.eq ? null : { a: res.h1, b: res.h2 };
  },
  reveal: function (r, id, w) { if (!isPick(id)) revealFor(r, id, w); },
  pick: function (r) { return pickOf(r); },
  truth: function (r) { return pickOf(r).ans; },
  msg: function (r, id, kind, j) {
    var w = S.w, c, res, rz;
    if (isPick(id)) {
      if (kind === "ans") return tr("ansPick");
      if (kind === "miss") return tr("missPick");
      res = resOf(r, r.last, w);
      return { ang: function () { return tr("rAng", { a: Math.round(res ? res.ang : 90) }); }, dist: function () { return tr("rDist", { v: fmt(res ? res.pf : 0, 1) }); }, why: function () { return tr("rSSS"); },
        more: function () { return tr("rMore", { h: fmt(cfg(r, "reach").d, 1) }); }, half: function () { return tr("rHalf", { h: fmt(r.th / 2, 1) }); }, twice: function () { return tr("rTwice", { x: fmt(r.th / 4, 1) }); } }[r.pk]();
    }
    rz = w.arcs.Z ? w.arcs.Z.r : r.r0;
    if (id === "small") return kind === "right" ? tr("rSmall", { g: fmt(cfg(r, id).d - rz, 1) }) : kind === "ans" ? tr("ansSmall", { r: fmt(rz, 1) }) : tr("mReachJ");
    if (id === "reach") return kind === "right" ? tr("rReach") : kind === "ans" ? tr("ansReach", { r: fmt(rz, 1) }) : tr("mStill");
    c = cfg(r, id);
    if (id === "sixty") return kind === "right" ? tr("rSix") : kind === "ans" ? tr("ansSix") : tr("mSixNo", { a: fmt(j ? j.a : 0, 1) });
    if (c.kind === "perp") return kind === "right" ? tr("rBuildP") : kind === "ans" ? tr("ansBuildP") : tr("mWrongP", { a: fmt(j ? j.a : 0, 1) });
    return kind === "right" ? tr("rBuildA", { h: fmt(c.th / 2, 1) }) : kind === "ans" ? tr("ansBuild", { h: fmt(c.th / 2, 1) }) : tr("mUneq", { a: fmt(j ? j.a : 0, 1), b: fmt(j ? j.b : 0, 1) });
  },
  hints: function (r, id, w) {
    var c, st, d;
    if (isPick(id)) {
      if (r.pk === "why") return [tr("hW1"), tr("hW2"), tr("hW3")];
      if (r.pk === "more") return [tr("hM1"), tr("hM2")];
      if (r.pk === "half") return [tr("hH1", { t: fmt(r.th, 1) }), tr("hPk2")];
      if (r.pk === "twice") return [tr("hT1"), tr("hT2", { a: fmt(r.th / 2, 1) })];
      return [tr("hPk1"), tr("hPk2")];
    }
    c = cfg(r, id); d = fmt(c.d || 0, 1); st = stageOf(r, id, w);
    if (id === "small") return [tr("hSm1"), tr("hSm2"), tr("hSm3", { d: d })];
    if (id === "reach") return [tr("hRc1"), tr("hRc2"), tr("hRc3", { d: d })];
    if (st === 3) { var res = resOf(r, id, w); if (!goodOf(res, c)) return [tr("hU1", { t: c.kind === "perp" ? 90 : c.kind === "six" ? 60 : fmt(c.th / 2, 1) }), tr("hU2"), tr("hU3")]; }
    if (c.kind === "perp") return st === 0 ? [tr("hP01"), tr("hP02"), tr("hP03", { d: d })] : st === 1 ? [tr("hP11"), tr("hP12"), tr("hP13")] : [tr("hP21"), tr("hJ2"), tr("hP23")];
    if (c.kind === "six") return st === 0 ? [tr("hO01"), tr("hS02"), tr("hO03")] : st === 1 ? [tr("hS11"), tr("hS12"), tr("hS13")] : [tr("hS21"), tr("hJ2"), tr("hS23")];
    return st === 0 ? [tr("hO01"), tr("hO02"), tr("hO03")] : st === 1 ? [tr("hO11"), tr("hO12"), tr("hO13")] : [tr("hO21"), tr("hJ2"), tr("hO23")];
  },
  working: function (r) {
    if (r.pk === "more") return [tr("wR4"), tr("wP1")];
    if (r.kind === "perp") return [tr("wP1"), tr("wP2"), tr("wP3")];
    if (r.pk === "half") return [tr("wS1"), tr("wS2"), tr("wA1"), tr("wA2")];
    return [tr("wA1"), tr("wA2"), tr("wA3")];
  },
  snap: function (r, w, id) {
    var did = isPick(id) ? r.last : id, res = resOf(r, did, w), o = { radiusCm: w.r, arcsDrawn: {}, lineDrawn: !!w.joined }, g = geom(r, did, w);
    Object.keys(w.arcs).forEach(function (k) { o.arcsDrawn[k] = w.arcs[k].r; });
    if (g.c.kind === "perp") o.pToLCm = +g.c.d.toFixed(2);
    if (res) { if (res.ang != null) o.angleDeg = +res.ang.toFixed(2); if (res.pf != null) o.footDistCm = +res.pf.toFixed(2); if (res.h1 != null) { o.halvesDeg = [+res.h1.toFixed(2), +res.h2.toFixed(2)]; o.halvesEqual = res.eq; } }
    return o;
  },
  solve: function (r, id, w) { if (!isPick(id)) revealFor(r, id, w); },
  wrong: function (r, id, w) {
    var T0 = now() - ARC_MS - 200, c, rr, cand, i, w2;
    if (isPick(id)) return;
    c = cfg(r, id);
    if (id === "small") { w.arcs = { Z: { r: c.d + 1, t0: T0 } }; w.r = c.d + 1; return; }
    if (id === "reach") { w.arcs = { Z: { r: Math.max(0.5, c.d - 0.5), t0: T0 } }; w.r = Math.max(0.5, c.d - 0.5); return; }
    rr = r.r0;
    if (c.kind === "six") { w.arcs = { Z: { r: rr, t0: T0 }, X: { r: rr + 1, t0: T0 } }; w.joined = { t0: T0 - 2000 }; w.log = ["Z", "X", "join"]; w.r = rr; return; }
    cand = [rr + 0.5, rr - 0.5, rr + 1];
    for (i = 0; i < cand.length; i++) {
      w2 = { arcs: { Z: { r: rr, t0: T0 }, X: { r: rr, t0: T0 }, Y: { r: cand[i], t0: T0 } }, joined: { t0: T0 - 2000 } };
      var g2 = geom(r, id, w2); if (g2.Q && !g2.off) { w.arcs = w2.arcs; w.joined = w2.joined; w.log = ["Z", "X", "Y", "join"]; w.r = rr; return; }
    }
  },
  introArt: function (g, x, y, w, h) {
    var P = [x + w / 2 - 80, y + h / 2 - 70], L0 = y + h / 2 + 70;
    gline(g, [x + 60, L0], [x + w - 60, L0], "#2B2F3A", 8); gline(g, P, [P[0], L0], C.good, 7); rightAngleMark(g, [P[0], L0], [P[0] + 40, L0], P, 34, C.good); pointDot(g, P, "P", { dx: 22, dy: -14 });
  },
  pointer: function (kind, x, y, name, moved) {
    if (kind !== "up" || moved || name !== "" || S.closed || isPick(stepId())) return;
    tapAt(x, y);
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), id = stepId(), w = S.w, pk = isPick(id), did = pk ? r.last : id, i, win = r.win;
    var px = bw - 40 - 330, sx = 44, sy = 68, sw = (pk ? bw - 40 : px - 30) - sx, sh = bh - sy - 28;
    var k = Math.min(sw / (win[2] - win[0]), sh / (win[3] - win[1]), 78);
    MP = { k: k, cx: (win[0] + win[2]) / 2, cy: (win[1] + win[3]) / 2, ox: sx + sw / 2, oy: sy + sh / 2 };
    CUR_RMAX = rmaxOf(r, did, w); if (!pk) w.r = clampN(w.r, 0.5, CUR_RMAX);
    var gm = geom(r, did, w), c = gm.c, res = resOf(r, did, w), st = pk ? 3 : stageOf(r, did, w), Zs = W2(c.Z), anim = false, comp = [], good = goodOf(res, c);
    var single = id === "small" || id === "reach";
    var Xs = gm.X ? W2(gm.X) : null, Ys = gm.Y ? W2(gm.Y) : null, Qs = gm.Q ? W2(gm.Q) : null;
    paperSheet(g, sx, sy, sw, sh);
    var cp = el("clipPath", { id: "odclip" }, sd); el("rect", { x: sx + 3, y: sy + 3, width: sw - 6, height: sh - 6, rx: 10 }, cp);
    var ag = grp(g, { "clip-path": "url(#odclip)" });
    /* the congruent triangles, shaded once the construction is right */
    if (good && Qs) {
      if (c.kind === "six") el("path", { d: pathOf([Zs, Xs, Qs]), fill: "#8FD19B", "fill-opacity": 0.4 }, ag);
      else { el("path", { d: pathOf([Zs, Xs, Qs]), fill: "#9CC0EA", "fill-opacity": 0.45 }, ag); el("path", { d: pathOf([Zs, Ys, Qs]), fill: "#8FD19B", "fill-opacity": 0.45 }, ag); }
    }
    /* the figure: the line l, or the arm(s) of the angle */
    if (c.kind === "perp") {
      gline(ag, W2(addP(c.F, mulP(c.u, -30))), W2(addP(c.F, mulP(c.u, 30))), "#2B2F3A", 7);
      var lp = addP(c.F, mulP(c.u, (win[2] - 0.7 - c.F[0]) / c.u[0]));
      plab(ag, "l", W2(addP(lp, mulP(c.n, 0.5))), "#2B2F3A");
    } else {
      gline(ag, Zs, W2(addP(c.Z, mulP(dirU(c.a1), 11))), "#2B2F3A", 7);
      if (c.kind !== "six") gline(ag, Zs, W2(addP(c.Z, mulP(dirU(c.a2), 11))), "#2B2F3A", 7);
      if (did === "build2") gline(ag, Zs, W2(addP(c.Z, mulP(dirU(c.a1 - r.th), 11))), "#9AA7B8", 5, "4 10");
    }
    /* arcs from earlier steps stay as faint ghosts */
    w.done.forEach(function (d) {
      var g0 = geom(r, d.id, { arcs: d.arcs, joined: null });
      Object.keys(d.arcs).forEach(function (key) { var sp = arcSpec(g0, key, d.arcs[key]); if (sp) el("path", { d: arcXY(W2(sp.c), sp.r * k, sp.a0, sp.a0 + sp.sw), fill: "none", stroke: "#9AA7B8", "stroke-width": 3, "stroke-linecap": "round", opacity: 0.75 }, ag); });
    });
    /* the arcs being drawn: true circle arcs, with the compass following the pencil */
    ["Z", "X", "Y"].forEach(function (key) {
      var a = w.arcs[key], sp, cs, rp, p, col;
      if (!a) return; sp = arcSpec(gm, key, a); if (!sp) return;
      cs = W2(sp.c); rp = sp.r * k; p = ease((now() - a.t0) / ARC_MS); col = key === "Z" ? "#2B2F3A" : key === "X" ? C.accent : C.coral;
      if (p > 0) el("path", { d: arcXY(cs, rp, sp.a0, sp.a0 + Math.max(0.01, sp.sw * p)), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, ag);
      if (p < 1) { anim = true; comp.push({ c: cs, tip: polar(cs, rp, sp.a0 + sp.sw * p), r: rp, col: key === "Z" ? C.purple : col }); }
    });
    var zDone = !!w.arcs.Z && now() - w.arcs.Z.t0 >= ARC_MS, xyDone = !!w.arcs.X && now() - w.arcs.X.t0 >= ARC_MS && (c.kind === "six" || (!!w.arcs.Y && now() - w.arcs.Y.t0 >= ARC_MS));
    /* the two equal radii after the first arc */
    if (zDone && Xs) {
      if (c.kind === "perp") { gline(ag, Zs, Xs, C.purple, 4, "3 9"); gline(ag, Zs, Ys, C.purple, 4, "3 9"); }
      equalTicks(ag, Zs, Xs, 2, C.purple); if (Ys) equalTicks(ag, Zs, Ys, 2, C.purple);
    }
    if (zDone && gm.nocut) {   /* the arc that falls short: how far */
      var dF = unitP(subP(c.foot, c.Z)), p0 = W2(addP(c.Z, mulP(dF, w.arcs.Z.r))), p1 = W2(c.foot), nn = [-dF[1], dF[0]];
      gline(ag, p0, p1, C.coralDark, 11); [p0, p1].forEach(function (q) { gline(ag, addP(q, mulP(nn, 20)), subP(q, mulP(nn, 20)), C.coralDark, 6); });
    }
    if (xyDone && Qs && w.joined) {
      equalTicks(ag, Xs, Qs, 1, C.accentDark); if (Ys) equalTicks(ag, Ys, Qs, w.arcs.X.r === w.arcs.Y.r ? 1 : 2, C.accentDark);
    }
    /* the line from the centre to the crossing: an unmarked ruler lays itself along it first */
    var dC = 0;
    if (w.joined && Qs) {
      var e0 = now() - w.joined.t0, q = ease(e0 / 500), jc = good ? C.good : C.coralDark, lm = midP(Zs, Qs);
      if (e0 < 900) {
        var rg = grp(ag, { transform: "translate(" + lm[0].toFixed(1) + "," + lm[1].toFixed(1) + ") rotate(" + angOf(Zs, Qs).toFixed(2) + ")", "pointer-events": "none", opacity: (0.75 * (1 - e0 / 900)).toFixed(3) });
        el("rect", { x: -560, y: 0, width: 1120, height: 62, rx: 8, fill: tex("ruler_tex"), "fill-opacity": 0.85, stroke: "#4E81B6", "stroke-width": 2.5 }, rg);
        el("line", { x1: -560, y1: 0, x2: 560, y2: 0, stroke: "#1B3A5A", "stroke-width": 3 }, rg);
      }
      gline(ag, Zs, lerpP(Zs, Qs, q), jc, 7);
      if (e0 < 1200) anim = true;
      if (res && e0 >= 500) {
        if (c.kind === "perp") { if (res.right) rightAngleMark(ag, W2(res.F2), addP(W2(res.F2), mulP(c.u, 40)), Zs, 34, C.good); }
        else {
          dC = c.a1 + angDiff(angOf(c.Z, gm.Q), c.a1); var rr = Math.min(96, 1.8 * k), ca = good ? [C.accentLight, C.good] : [C.coral, C.coral];
          ag.appendChild(el("path", { d: arcXY(Zs, rr, dC, c.a1), fill: "none", stroke: ca[0], "stroke-width": 7, "stroke-linecap": "round" }));
          if (c.kind !== "six") ag.appendChild(el("path", { d: arcXY(Zs, rr + 14, c.a2, dC), fill: "none", stroke: ca[1], "stroke-width": 7, "stroke-linecap": "round" }));
        }
      }
    }
    /* tappable points are ringed (still, not pulsing) */
    if (!pk && !S.closed && !w.joined) {
      var rings = [];
      if (single ? !w.arcs.Z : st === 0 && !gm.X) rings.push(Zs);
      else if (!single && st >= 1) { if (Xs && !w.arcs.X) rings.push(Xs); if (Ys && !w.arcs.Y) rings.push(Ys); }
      rings.forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 34, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, g); });
    }
    /* points and their letters */
    var bis = c.kind === "perp" ? 0 : c.a1 - c.th / 2;
    pointDot(g, Zs, "", { r: 13, fill: C.brand });
    plab(g, c.zn, c.kind === "perp" ? [Zs[0] - 38, Zs[1] - 30] : polar(Zs, 50, bis + 180), C.brand);
    if (zDone && Xs) {
      pointDot(g, Xs, "", { r: 12, fill: C.accent });
      plab(g, "A", c.kind === "perp" ? subP(addP(Xs, mulP(c.n, 44)), mulP(c.u, 22)) : polar(Xs, 44, c.a1 + 90), C.accent);
      if (Ys) { pointDot(g, Ys, "", { r: 12, fill: C.accent }); plab(g, "B", c.kind === "perp" ? addP(addP(Ys, mulP(c.n, 44)), mulP(c.u, 22)) : polar(Ys, 44, c.a2 - 90), C.accent); }
    }
    if (xyDone && Qs && !gm.off) { pointDot(g, Qs, "", { r: 12, fill: C.coral }); plab(g, c.qn, c.kind === "perp" ? subP(Qs, mulP(c.n, 44)) : polar(Qs, 44, angOf(Zs, Qs)), C.coralDark); }
    if (zDone && gm.touch) pointDot(g, W2(c.foot), "", { r: 11, fill: C.good });
    comp.forEach(function (cm) { compassDraw(g, cm.c, cm.tip, { leg: Math.max(cm.r * 1.15, 230), view: 0.5, pencil: cm.col }); });
    if (anim) tween(ARC_MS + 80);
    /* the readouts, all computed from what was drawn */
    var rz = w.arcs.Z ? w.arcs.Z.r : null, lst;
    if (c.kind === "perp") {
      var eqT = tr("eqRad", { a: "PA", b: "PB", v: rz != null && gm.X ? cmS(rz) : "–" }), tl = tr("pToL", { v: res ? cmS(res.pf) : "–" });
      if (r.steps[0] === "small") lst = [{ t: tr("pToL", { v: cmS(c.d) }), minw: 250 }, { t: zDone && gm.nocut ? tr("gapW", { g: fmt(c.d - rz, 1) }) : eqT, minw: 260, o: zDone && gm.nocut ? "b" : "" }];
      else lst = [{ t: eqT, minw: 300 }, { t: tr("angleP", { v: res ? dgr(res.ang) : "–" }), minw: 300, o: res ? (res.right ? "g" : "b") : "" }, { t: tl, minw: 240 }];
    } else if (c.kind === "six") {
      lst = [{ t: tr("eqLen", { a: "OA", v: rz != null ? cmS(rz) : "–" }), minw: 190 }, { t: tr("eqLen", { a: "AB", v: w.arcs.X ? cmS(w.arcs.X.r) : "–" }), minw: 190 }, { t: tr("angleV", { v: res ? dgr(res.ang) : "–" }), minw: 220, o: res ? (res.ok ? "g" : "b") : "" }];
    } else {
      lst = [{ t: tr("angleW", { t: fmt(c.th, 1) }), minw: 200 }, { t: tr("eqRad", { a: "OA", b: "OB", v: rz != null && gm.X ? cmS(rz) : "–" }), minw: 250 }, { t: res ? tr("halvesW", { a: fmt(res.h1, 1), b: fmt(res.h2, 1) }) : tr("halvesBlank"), minw: 330, o: res ? (res.eq ? "g" : "b") : "" }];
    }
    chipRow(g, lst, sx, sw);
    if (pk) return;
    /* the control panel: the three-line step list, the radius, Join and Undo */
    var off = S.closed, yR = 54, yS = 70, yB = 186;
    if (!single) {
      var tk = [st >= 1, st >= 2, !!w.joined], cur = tk[0] ? (tk[1] ? 2 : 1) : 0, names = c.kind === "six" ? [tr("lArc", { z: "O" }), tr("lArc", { z: "A" }), tr("lJoin", { z: "O", q: "B" })] : [tr("lArc", { z: c.zn }), tr("lEq"), tr("lJoin", { z: c.zn, q: c.qn })];
      names.forEach(function (nm, n) {
        var cy = 46 + n * 38;
        el("circle", { cx: px + 20, cy: cy, r: 15, fill: tk[n] ? C.good : n === cur ? C.accent : "#fff", stroke: tk[n] || n === cur ? "none" : C.hair, "stroke-width": 3 }, g);
        if (tk[n]) tickMark(g, px + 20, cy + 1, 13, "#fff");
        txt(g, nm, px + 48, cy + 11, { size: "micro", weight: n === cur && !tk[n] ? BOLD : REG, fill: tk[n] ? C.goodDark : C.ink, maxw: 280, sizes: ["micro"] });
      });
      yR = 176; yS = 188; yB = 304;
    }
    txt(g, tr("radiusW"), px, yR, { size: "micro", weight: REG, fill: C.inkSoft });
    stepper(g, "rad", px, yS, 330, 104, cmS(w.r), function () { setRadius(-0.5); }, function () { setRadius(0.5); }, { off: off || !!w.joined, minusOff: w.r <= 0.5, plusOff: w.r >= CUR_RMAX });
    if (single) mkIconBtn(g, "undo", "Undo", px, yB, 330, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, false, 1.25); }, tr("undo"), doUndo, { kind: "ghost", size: "prompt", disabled: off || !w.log.length });
    else {
      mkIconBtn(g, "join", "Join with the ruler", px, yB, 205, 104, function (gg, x0, y0, col) {
        gline(gg, [x0 - 14, y0 + 12], [x0 + 14, y0 - 12], col, 6); el("circle", { cx: x0 - 14, cy: y0 + 12, r: 7, fill: col }, gg); el("circle", { cx: x0 + 14, cy: y0 - 12, r: 7, fill: col }, gg);
      }, tr("join"), doJoin, { kind: "primary", size: "prompt", disabled: off || st !== 2 });
      mkIconBtn(g, "undo", "Undo", px + 217, yB, 113, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, false, 1.25); }, null, doUndo, { kind: "ghost", size: "prompt", disabled: off || !w.log.length });
    }
  },
  geo: function () {
    var r = roundOf(), id = stepId(), did = isPick(id) ? r.last : id, w = S.w, g = geom(r, did, w);
    return { Z: W2(g.Z), A: g.X ? W2(g.X) : null, B: g.Y ? W2(g.Y) : null, Q: g.Q ? W2(g.Q) : null, k: MP.k, tol: Math.max(60, MP.k), r: w.r, rmax: CUR_RMAX, stage: stageOf(r, did, w), step: id };
  },
  pillKeys: {
    sZ0: { z: "P" }, sXY: 0, sX6: 0, sJoin: { z: "P", q: "Q" }, sSmall: 0, sReach: 0, sayPick: 0, mCutL: 0, mCutArms: 0, mCutBase: 0, mNoCut: 0, mTouch: 0, mShort: { g: 0.5 }, mArc2: { c: "A", d: "B" }, mCross: { q: "Q" },
    mNoCross: 0, mOff: 0, mTapZ: { z: "P" }, mTapAB: 0, mTapA: 0, mLaid: 0, rBuildP: 0, mWrongP: { a: 87.5 }, ansBuildP: 0, rBuildA: { h: 15 }, mUneq: { a: 28.5, b: 31.5 }, ansBuild: { h: 15 }, rSix: 0, mSixNo: { a: 51.2 }, ansSix: 0,
    rSmall: { g: 0.5 }, mReachJ: 0, ansSmall: { r: 2 }, rReach: 0, mStill: 0, ansReach: { r: 4 }, rAng: { a: 90 }, rDist: { v: 1.2 }, rSSS: 0, rMore: { h: 3 }, rHalf: { h: 30 }, rTwice: { x: 15 }, missPick: 0, ansPick: 0,
    hP01: 0, hP02: 0, hP03: { d: 2.5 }, hP11: 0, hP12: 0, hP13: 0, hP21: 0, hJ2: 0, hP23: 0, hU1: { t: 90 }, hU2: 0, hU3: 0, hO01: 0, hO02: 0, hO03: 0, hO11: 0, hO12: 0, hO13: 0, hO21: 0, hO23: 0,
    hS02: 0, hS11: 0, hS12: 0, hS13: 0, hS21: 0, hS23: 0, hSm1: 0, hSm2: 0, hSm3: { d: 3 }, hRc1: 0, hRc2: 0, hRc3: { d: 3 }, hPk1: 0, hPk2: 0, hW1: 0, hW2: 0, hW3: 0, hM1: 0, hM2: 0, hH1: { t: 60 }, hT1: 0, hT2: { a: 30 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "outside_point_drop_line" });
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
