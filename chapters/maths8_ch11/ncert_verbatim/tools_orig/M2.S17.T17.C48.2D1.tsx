// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch11_viral_newtools/class8_ch11_net_roller.html ("Net Roller: Unroll a Cylinder and a Cone", M2.S17.T17.C48.2D1; the HTML's own id was class8_ch11_net_roller).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S17.T17.C48.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Net Roller: Unroll a Cylinder and a Cone board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Net Roller: Unroll a Cylinder and a Cone"></svg>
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
/* Net Roller: Unroll a Cylinder and a Cone · M2.S17.T17.C48.2D1 · CBSE Class 8 maths ch 11 Exploring Some Geometric Themes.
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
var TOOL_ID = "M2.S17.T17.C48.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch11:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Net Roller: Unroll a Cylinder and a Cone
// KEY: net_roller
// PICS: hero_roller

/* NCERT Class 8 ch 11 "Exploring Some Geometric Themes", nets of other solids: a cylinder unrolls into two circles and a rectangle
   (circumference x height); a cone unrolls into a circle and a sector of radius = slant length whose arc = the circumference of the base.
   Learning object: the UNROLLING itself. A slider peels the curved surface off the solid (drawn in code, oblique view); the thread
   round the base lies along the long side / the curved edge of the sector. Every number comes from the geometry on screen. */
Object.assign(STR, {
  title: ["Net Roller: Unroll a Cylinder and a Cone", "नेट रोलर: बेलन और शंकु खोलो", "નેટ રોલર: નળાકાર અને શંકુ ખોલો"],
  blurb: ["Unroll solids. Find the sides of the net.", "ठोस खोलो। जाल की भुजाएँ ढूँढो।", "ઘનને ખોલો. નેટની બાજુઓ શોધો."],
  finishTitle: ["You unrolled a cylinder and a cone", "तुमने बेलन और शंकु खोले", "તમે નળાકાર અને શંકુ ખોલ્યા"],
  /* tasks */
  tShape: ["The curved wall is cut open and laid flat. What shape is it?", "बेलन की वक्र दीवार काटकर सपाट बिछाई। यह कौन-सी आकृति है?", "નળાકારની વળેલી દીવાલ કાપીને સપાટ મૂકી. આ કઈ આકૃતિ છે?"],
  tUnrollCyl: ["Drag Unroll. Watch the thread. Try r and h with + and −.", "खोलो को खींचो। धागा देखो। + और − से r और h बदलो।", "ખોલો ખેંચો. દોરો જુઓ. + અને − થી r અને h બદલો."],
  tUnrollCyl2: ["Drag Unroll. Does the rectangle match your answer?", "खोलो को खींचो। क्या आयत तुम्हारे उत्तर से मिलता है?", "ખોલો ખેંચો. શું લંબચોરસ તમારા જવાબ સાથે મેળ ખાય છે?"],
  tCyl: ["Cylinder of radius {r} cm and height {h} cm, with π = 22/7: find the sides of the rectangle.", "{r} सेमी त्रिज्या और {h} सेमी ऊँचाई का बेलन, π = 22/7: आयत की भुजाएँ ज्ञात करो।", "{r} સેમી ત્રિજ્યા અને {h} સેમી ઊંચાઈનો નળાકાર, π = 22/7: લંબચોરસની બાજુઓ શોધો."],
  tLong: ["Which side of the rectangle is as long as the circle round the base?", "आयत की कौन-सी भुजा आधार की परिधि के बराबर है?", "લંબચોરસની કઈ બાજુ આધારના પરિઘ જેટલી છે?"],
  tRect: ["A cylinder net has a rectangle {L} cm long and {h} cm tall, with π = 22/7: find the radius of the base.", "बेलन के जाल में {L} सेमी लंबा और {h} सेमी ऊँचा आयत है, π = 22/7: आधार की त्रिज्या ज्ञात करो।", "નળાકારની નેટમાં {L} સેમી લાંબો અને {h} સેમી ઊંચો લંબચોરસ છે, π = 22/7: આધારની ત્રિજ્યા શોધો."],
  tRoll: ["Drag the slider to roll it up. Does it wrap exactly once round?", "लपेटने के लिए स्लाइडर खींचो। क्या यह ठीक एक चक्कर लिपटता है?", "વીંટવા સ્લાઇડર ખેંચો. શું તે બરાબર એક આંટો વીંટાય છે?"],
  tRollCone: ["Drag the slider to roll the sector up. Does it close into the cone?", "त्रिज्यखंड लपेटने के लिए स्લાइडर खींचो। क्या यह शंकु बन जाता है?", "ત્રિજ્યખંડ વીંટવા સ્લાઇડર ખેંચો. શું તે શંકુ બને છે?"],
  tFrac: ["Cone of base radius {r} cm and slant length {s} cm: what fraction of a full circle is the sector?", "आधार त्रिज्या {r} सेमी और तिरछी ऊँचाई {s} सेमी का शंकु: त्रिज्यखंड पूरे वृत्त का कितना भाग है?", "આધાર ત્રિજ્યા {r} સેમી અને ત્રાંસી ઊંચાઈ {s} સેમીનો શંકુ: ત્રિજ્યખંડ આખા વર્તુળનો કેટલો ભાગ છે?"],
  tUnrollCone: ["Drag Unroll. Try r and s with + and −.", "खोलो को खींचो। + और − से r और s बदलो।", "ખોલો ખેંચો. + અને − થી r અને s બદલો."],
  tRule: ["The curved edge of the sector is as long as what?", "त्रिज्यखंड की वक्र किनारी किसके बराबर लंबी है?", "ત્રિજ્યખંડની વળેલી ધાર શેના જેટલી લાંબી છે?"],
  tCut: ["Cone of base radius {r} cm and slant length {s} cm: cut the right fraction of the circle, then roll it up.", "आधार त्रिज्या {r} सेमी और तिरछी ऊँचाई {s} सेमी का शंकु: वृत्त का सही भाग काटो, फिर लपेटो।", "આધાર ત્રિજ્યા {r} સેમી અને ત્રાંસી ઊંચાઈ {s} સેમીનો શંકુ: વર્તુળનો સાચો ભાગ કાપો, પછી વીંટો."],
  tAngle: ["Cone of base radius {r} cm and slant length {s} cm: now find the angle of the sector, in degrees.", "आधार त्रिज्या {r} सेमी और तिरछी ऊँचाई {s} सेमी: अब त्रिज्यखंड का कोण अंशों में ज्ञात करो।", "આધાર ત્રિજ્યા {r} સેમી અને ત્રાંસી ઊંચાઈ {s} સેમી: હવે ત્રિજ્યખંડનો ખૂણો અંશમાં શોધો."],
  tSlant: ["A cone of base radius {r} cm unrolls into a quarter of a circle: find its slant length.", "{r} सेमी आधार त्रिज्या का शंकु वृत्त के चौथाई भाग में खुलता है: तिरछी ऊँचाई ज्ञात करो।", "{r} સેમી આધાર ત્રિજ્યાનો શંકુ વર્તુળના ચોથા ભાગમાં ખુલે છે: ત્રાંસી ઊંચાઈ શોધો."],
  /* options */
  oRect: ["Rectangle", "आयत", "લંબચોરસ"], oCircle: ["Circle", "वृत्त", "વર્તુળ"], oTri: ["Triangle", "त्रिभुज", "ત્રિકોણ"],
  oLong: ["The long side", "लंबी भुजा", "લાંબી બાજુ"], oShort: ["The short side", "छोटी भुजा", "ટૂંકી બાજુ"], oBoth: ["Both sides", "दोनों भुजाएँ", "બંને બાજુઓ"],
  oRound: ["Circle round base", "आधार की परिधि", "આધારનો પરિઘ"], oSlant: ["Slant length", "तिरछी ऊँचाई", "ત્રાંસી ઊંચાઈ"], oHeight: ["Height", "ऊँचाई", "ઊંચાઈ"],
  /* panel, chips, fields */
  slideUnroll: ["Unroll", "खोलो", "ખોલો"], slideRoll: ["Roll up", "लपेटो", "વીંટો"], bRoll: ["Roll up", "लपेटो", "વીંટો"], bUnroll: ["Unroll", "खोलो", "ખોલો"],
  lblLong: ["Long side", "लंबी भुजा", "લાંબી બાજુ"], lblShort: ["Short side", "छोटी भुजा", "ટૂંકી બાજુ"], lblRadius: ["Radius r", "त्रिज्या r", "ત્રિજ્યા r"], lblSlant: ["Slant s", "तिरछी ऊँचाई s", "ત્રાંસી ઊંચાઈ s"], lblAngle: ["Angle", "कोण", "ખૂણો"],
  chR: ["Radius r = {v} cm", "त्रिज्या r = {v} सेमी", "ત્રિજ્યા r = {v} સેમી"], chH: ["Height h = {v} cm", "ऊँचाई h = {v} सेमी", "ઊંચાઈ h = {v} સેમી"], chS: ["Slant s = {v} cm", "तिरछी ऊँचाई s = {v} सेमी", "ત્રાંસી ઊંચાઈ s = {v} સેમી"],
  chLong: ["Long side {v} cm", "लंबी भुजा {v} सेमी", "લાંબી બાજુ {v} સેમી"], chShort: ["Short side {v} cm", "छोटी भुजा {v} सेमी", "ટૂંકી બાજુ {v} સેમી"],
  chSec: ["Sector: {f} of the circle", "त्रिज्यखंड: वृत्त का {f}", "ત્રિજ્યખંડ: વર્તુળનો {f}"], chAng: ["Angle {a}°", "कोण {a}°", "ખૂણો {a}°"],
  chGap: ["Gap at the seam", "जोड़ पर खाली जगह", "સાંધા પર ખાલી જગ્યા"], chOver: ["Overlap at the seam", "जोड़ पर परत चढ़ी", "સાંધા પર ઓવરલેપ"], chFit: ["Closes exactly", "ठीक बंद हुआ", "બરાબર બંધ થયું"],
  /* pill: prompts */
  sayShape: ["Think of a label peeled off a tin.", "टिन से उतारा लेबल सोचो।", "ટિન પરથી ઉતારેલું લેબલ વિચારો."],
  sayUnroll: ["Drag Unroll to the end.", "खोलो को अंत तक खींचो।", "ખોલોને છેડા સુધી ખેંચો."],
  sayType: ["Tap a box. Type with the keypad.", "डिब्बा दबाओ। कीपैड से लिखो।", "ખાનું ટેપ કરો. કીપેડથી લખો."],
  sayPick: ["Look at the picture. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  sayRoll: ["Drag the slider to the other end.", "स्लाइडर को दूसरे छोर तक खींचो।", "સ્લાઇડરને બીજા છેડા સુધી ખેંચો."],
  sayCut: ["Press − or +. Then roll it up.", "− या + दबाओ। फिर लपेटो।", "− કે + દબાવો. પછી વીંટો."],
  /* pill: right */
  rShape: ["Yes! The wall is a rectangle.", "सही! दीवार आयत है।", "સાચું! દીવાલ લંબચોરસ છે."],
  rUnrollCyl: ["Long side {L} cm: once round the base.", "लंबी भुजा {L} सेमी: आधार का एक चक्कर।", "લાંબી બાજુ {L} સેમી: આધારનો એક આંટો."],
  rTypeCyl: ["Right! {L} cm by {h} cm.", "सही! {L} सेमी × {h} सेमी।", "સાચું! {L} સેમી × {h} સેમી."],
  rLong: ["Yes! The long side goes once round.", "सही! लंबी भुजा एक चक्कर घूमती है।", "સાચું! લાંબી બાજુ એક આંટો ફરે છે."],
  rRad: ["Right! Radius {v} cm wraps {L} cm.", "सही! त्रिज्या {v} सेमी, परिधि {L} सेमी।", "સાચું! ત્રિજ્યા {v} સેમી, પરિઘ {L} સેમી."],
  rRoll: ["It wraps exactly. No gap, no overlap.", "ठीक लिपटा। न खाली जगह, न परत।", "બરાબર વીંટાયું. ન જગ્યા, ન ઓવરલેપ."],
  rUnrollCone: ["Sector: {f} of the circle, {a}°.", "त्रिज्यखंड: वृत्त का {f}, {a}°।", "ત્રિજ્યખંડ: વર્તુળનો {f}, {a}°."],
  rFrac: ["Right! {f} of the circle.", "सही! वृत्त का {f} भाग।", "સાચું! વર્તુળનો {f} ભાગ."],
  rRule: ["Yes! The arc is the circle round the base.", "सही! चाप आधार की परिधि के बराबर है।", "સાચું! ચાપ આધારના પરિઘ જેટલી છે."],
  rCut: ["No gap, no overlap. It closes!", "न खाली जगह, न परत। बंद हो गया!", "ન જગ્યા, ન ઓવરલેપ. બંધ થયું!"],
  rAngle: ["Right! {a} degrees.", "सही! {a} अंश।", "સાચું! {a} અંશ."],
  rSlant: ["Right! The slant length is {s} cm.", "सही! तिरछी ऊँचाई {s} सेमी है।", "સાચું! ત્રાંસી ઊંચાઈ {s} સેમી છે."],
  /* pill: miss */
  mShape: ["Think of a flat label from a tin.", "टिन का सपाट लेबल सोचो।", "ટિનનું સપાટ લેબલ વિચારો."],
  mDiam: ["{v} cm is across the circle, not round.", "{v} सेमी आर-पार है, चारों ओर नहीं।", "{v} સેમી આરપાર છે, ફરતે નહીં."],
  mSwap: ["The long side comes first.", "पहले लंबी भुजा लिखो।", "પહેલાં લાંબી બાજુ લખો."],
  mLong: ["The long side goes once round the base.", "लंबी भुजा आधार का एक चक्कर है।", "લાંબી બાજુ આધારનો એક આંટો છે."],
  mShortSide: ["The short side is the height.", "छोटी भुजा ऊँचाई के बराबर है।", "ટૂંકી બાજુ ઊંચાઈ જેટલી છે."],
  mRad: ["Radius {v} cm wraps {c} cm, not {L} cm.", "त्रिज्या {v} सेमी से {c} सेमी, {L} नहीं।", "ત્રિજ્યા {v} સેમીથી {c} સેમી, {L} નહીં."],
  mLongPick: ["Which side wraps round the circle?", "कौन-सी भुजा वृत्त के चारों ओर लिपटती है?", "કઈ બાજુ વર્તુળ ફરતે વીંટાય છે?"],
  mFrac: ["How many times does r fit in s?", "s में r कितनी बार आता है?", "s માં r કેટલી વાર સમાય?"],
  mRule: ["Roll the sector up. Which edge goes round?", "त्रिज्यखंड लपेटो। कौन-सी किनारी घूमती है?", "ત્રિજ્યખંડ વીંટો. કઈ ધાર ફરતે જાય?"],
  mAngle: ["Angle = fraction × 360. Try again.", "कोण = भाग × 360। फिर कोशिश करो।", "ખૂણો = ભાગ × 360. ફરી પ્રયત્ન કરો."],
  mSlantS: ["The slant length is the longest side.", "तिरछी ऊँचाई सबसे लंबी भुजा है।", "ત્રાંસી ઊંચાઈ સૌથી લાંબી બાજુ છે."],
  mSlantQ: ["The arc is 1/4 of the circle of radius s.", "चाप, त्रिज्या s के वृत्त का 1/4 है।", "ચાપ, ત્રિજ્યા s ના વર્તુળનો 1/4 છે."],
  mCutSmall: ["Gap at the seam: sector too small.", "जोड़ पर खाली जगह: त्रिज्यखंड छोटा है।", "સાંધા પર જગ્યા: ત્રિજ્યખંડ નાનો છે."],
  mCutBig: ["Overlap at the seam: sector too big.", "जोड़ पर परत: त्रिज्यखंड बड़ा है।", "સાંધા પર ઓવરલેપ: ત્રિજ્યખંડ મોટો છે."],
  mSlantRej: ["The slant length must be longer than r.", "तिरछी ऊँचाई r से बड़ी होनी चाहिए।", "ત્રાંસી ઊંચાઈ r કરતાં મોટી જોઈએ."],
  mRoll: ["Roll all the way to the end first.", "पहले अंत तक लपेटो।", "પહેલાં છેડા સુધી વીંટો."],
  /* pill: answer revealed */
  aShape: ["A flat label is a rectangle.", "सपाट लेबल आयत होता है।", "સપાટ લેબલ લંબચોરસ હોય છે."],
  aCyl: ["{L} by {h} cm: long side once round.", "{L} × {h} सेमी: लंबी भुजा एक चक्कर।", "{L} × {h} સેમી: લાંબી બાજુ એક આંટો."],
  aLong: ["The long side goes once round.", "लंबी भुजा एक चक्कर घूमती है।", "લાંબી બાજુ એક આંટો ફરે છે."],
  aRad: ["r = {v} cm. See it wrap exactly.", "r = {v} सेमी। देखो, ठीक लिपटता है।", "r = {v} સેમી. બરાબર વીંટાય છે."],
  aFrac: ["Fraction = r ÷ s = {f}.", "भाग = r ÷ s = {f}।", "ભાગ = r ÷ s = {f}."],
  aRule: ["The arc equals the circle round the base.", "चाप आधार की परिधि के बराबर है।", "ચાપ આધારના પરિઘ જેટલી છે."],
  aCut: ["The right sector is {f} of the circle.", "सही त्रिज्यखंड वृत्त का {f} है।", "સાચો ત્રિજ્યખંડ વર્તુળનો {f} છે."],
  aAngle: ["{f} of 360 = {a} degrees.", "360 का {f} = {a} अंश।", "360 નો {f} = {a} અંશ."],
  aSlant: ["s = {s} cm. The arc fits the base.", "s = {s} सेमी। चाप आधार पर बैठता है।", "s = {s} સેમી. ચાપ આધાર પર બેસે છે."],
  /* pill: after a gesture */
  gGap: ["Gap at the seam. The sector is too small.", "जोड़ पर खाली जगह। त्रिज्यखंड छोटा है।", "સાંધા પર જગ્યા. ત્રિજ્યખંડ નાનો છે."],
  gOver: ["Overlap at the seam. The sector is too big.", "जोड़ पर परत। त्रिज्यखंड बड़ा है।", "સાંધા પર ઓવરલેપ. ત્રિજ્યખંડ મોટો છે."],
  /* hints (3 rungs) */
  hShape1: ["Peel the label off a tin and flatten it.", "टिन का लेबल उतारकर सपाट करो।", "ટિનનું લેબલ ઉતારીને સપાટ કરો."],
  hShape2: ["The label has four corners.", "लेबल के चार कोने होते हैं।", "લેબલને ચાર ખૂણા હોય છે."],
  hShape3: ["Opposite sides equal, corners square.", "सामने की भुजाएँ बराबर, कोने समकोण।", "સામસામી બાજુ સરખી, ખૂણા કાટખૂણા."],
  hOrient: ["Which part unrolls? Which stay circles?", "कौन-सा भाग खुलता है? कौन वृत्त रहते हैं?", "કયો ભાગ ખૂલે? કયા વર્તુળ રહે?"],
  hEdge: ["Net edge = length of the circle it wrapped.", "जाल की किनारी = लपेटे वृत्त की लंबाई।", "નેટની ધાર = વીંટેલા વર્તુળની લંબાઈ."],
  hCylRule: ["Long side = 2 × π × r. Short side = h.", "लंबी भुजा = 2 × π × r। छोटी = h।", "લાંબી બાજુ = 2 × π × r. ટૂંકી = h."],
  hConeRule: ["Sector fraction = r ÷ s.", "त्रिज्यखंड का भाग = r ÷ s।", "ત્રિજ્યખંડનો ભાગ = r ÷ s."],
  hRect1: ["The long side goes once round the base.", "लंबी भुजा आधार का एक चक्कर है।", "લાંબી બાજુ આધારનો એક આંટો છે."],
  hRect2: ["{L} = 2 × π × r. Solve for r.", "{L} = 2 × π × r। r निकालो।", "{L} = 2 × π × r. r શોધો."],
  hRect3: ["r = {L} × 7 ÷ 44", "r = {L} × 7 ÷ 44", "r = {L} × 7 ÷ 44"],
  hLong1: ["Which side wraps round the base?", "कौन-सी भुजा आधार के चारों ओर लिपटती है?", "કઈ બાજુ આધાર ફરતે વીંટાય છે?"],
  hLong2: ["The thread goes round, then lies flat.", "धागा घूमकर फिर सपाट लेट जाता है।", "દોરો ફરીને પછી સપાટ પડે છે."],
  hLong3: ["The thread lies along the long side.", "धागा लंबी भुजा पर लेटता है।", "દોરો લાંબી બાજુ પર પડે છે."],
  hFrac1: ["How many times does r fit in s?", "s में r कितनी बार आता है?", "s માં r કેટલી વાર સમાય?"],
  hFrac2: ["Roll the sector up: its arc is the base.", "त्रिज्यखंड लपेटो: चाप ही आधार है।", "ત્રિજ્યખંડ વીંટો: ચાપ જ આધાર છે."],
  hRule1: ["Roll the sector up. Which edge goes round?", "त्रिज्यखंड लपेटो। कौन-सी किनारी घूमती है?", "ત્રિજ્યખંડ વીંટો. કઈ ધાર ફરતે જાય?"],
  hRule2: ["The curved edge becomes the base circle.", "वक्र किनारी आधार का वृत्त बनती है।", "વળેલી ધાર આધારનું વર્તુળ બને છે."],
  hRule3: ["So the arc = the circle round the base.", "तो चाप = आधार की परिधि।", "તો ચાપ = આધારનો પરિઘ."],
  hCut1: ["Fraction of the circle = r ÷ s.", "वृत्त का भाग = r ÷ s।", "વર્તુળનો ભાગ = r ÷ s."],
  hCut2: ["What angle is that fraction of 360?", "360 का वह भाग कितने अंश है?", "360 નો તે ભાગ કેટલા અંશ છે?"],
  hCut3: ["Press − or + until it fits. Then roll up.", "ठीक आने तक − या + दबाओ। फिर लपेटो।", "બંધ બેસે ત્યાં સુધી − કે + દબાવો. પછી વીંટો."],
  hAng1: ["The sector is a fraction of the circle.", "त्रिज्यखंड वृत्त का एक भाग है।", "ત્રિજ્યખંડ વર્તુળનો એક ભાગ છે."],
  hAng2: ["A full circle is 360 degrees.", "पूरा वृत्त 360 अंश का होता है।", "આખું વર્તુળ 360 અંશનું હોય છે."],
  hAng3: ["Angle = fraction × 360.", "कोण = भाग × 360।", "ખૂણો = ભાગ × 360."],
  hQ1: ["A quarter circle has a quarter of the arc.", "चौथाई वृत्त में चाप का चौथाई भाग है।", "ચોથા ભાગના વર્તુળમાં ચાપનો ચોથો ભાગ છે."],
  hQ2: ["That arc is the circle round the base.", "वह चाप आधार की परिधि है।", "તે ચાપ આધારનો પરિઘ છે."],
  hQ3: ["Slant s = 4 × r.", "तिरछी ऊँचाई s = 4 × r।", "ત્રાંસી ઊંચાઈ s = 4 × r."],
  hRoll1: ["Drag the slider all the way across.", "स्लाइडर को पूरा खींचो।", "સ્લાઇડરને પૂરું ખેંચો."],
  hRoll2: ["Watch the thread meet itself.", "देखो, धागा खुद से मिलता है।", "જુઓ, દોરો પોતાની સાથે મળે છે."],
  /* working */
  wCyl1: ["Long side = 2 × π × r = 2 × 22/7 × {r} = {L} cm", "लंबी भुजा = 2 × π × r = 2 × 22/7 × {r} = {L} सेमी", "લાંબી બાજુ = 2 × π × r = 2 × 22/7 × {r} = {L} સેમી"],
  wCyl2: ["Short side = height = {h} cm", "छोटी भुजा = ऊँचाई = {h} सेमी", "ટૂંકી બાજુ = ઊંચાઈ = {h} સેમી"],
  wRect1: ["Long side = 2 × π × r, so {L} = 2 × 22/7 × r", "लंबी भुजा = 2 × π × r, इसलिए {L} = 2 × 22/7 × r", "લાંબી બાજુ = 2 × π × r, તેથી {L} = 2 × 22/7 × r"],
  wRect2: ["r = {L} × 7 ÷ 44 = {r} cm", "r = {L} × 7 ÷ 44 = {r} सेमी", "r = {L} × 7 ÷ 44 = {r} સેમી"],
  wCone1: ["The arc of the sector = the circle round the base.", "त्रिज्यखंड का चाप = आधार की परिधि।", "ત્રિજ્યખંડનો ચાપ = આધારનો પરિઘ."],
  wCone2: ["Fraction = r ÷ s = {r}/{s} = {f}", "भाग = r ÷ s = {r}/{s} = {f}", "ભાગ = r ÷ s = {r}/{s} = {f}"],
  wCone3: ["Angle = {f} × 360 = {a}°", "कोण = {f} × 360 = {a}°", "ખૂણો = {f} × 360 = {a}°"],
  wQ1: ["Arc = 1/4 of 2 × π × s, and it equals 2 × π × {r}", "चाप = 2 × π × s का 1/4 = 2 × π × {r}", "ચાપ = 2 × π × s નો 1/4 = 2 × π × {r}"],
  wQ2: ["So s = 4 × {r} = {s} cm", "इसलिए s = 4 × {r} = {s} सेमी", "તેથી s = 4 × {r} = {s} સેમી"]
});

var PI7 = 22 / 7, ZV0 = 0.34;
var RR = [
  { k: "cyl", r: 14, h: 20, steps: ["pickShape", "unroll", "type"] },
  { k: "cyl", r: 3.5, h: 5, steps: ["type", "unroll", "pickLong"] },
  { k: "rect", r: 10.5, h: 4, L: 66, steps: ["type", "roll"] },
  { k: "cone", r: 7, s: 14, fo: ["1/4", "1/2", "1/3"], steps: ["pickFrac", "unroll", "pickRule"] },
  { k: "cone", r: 3, s: 9, fo: ["1/2", "1/6", "1/3"], steps: ["cut", "pickFrac"] },
  { k: "cone", r: 4, s: 5, fo: ["1/5", "4/5", "4/9"], steps: ["pickFrac", "type", "roll"] },
  { k: "quarter", r: 6, s: 24, steps: ["type", "roll"] }
];
var SL = { x0: 0, x1: 0, y: 0 };   /* the slider track, board units, set by the last draw */

/* ---------------------------------------------------------------- small maths ---- */
function lerp(a, b, t) { return a + (b - a) * t; }
function hexRGB(h) { return [parseInt(h.substr(1, 2), 16), parseInt(h.substr(3, 2), 16), parseInt(h.substr(5, 2), 16)]; }
function mixC(a, b, t) { var p = hexRGB(a), q = hexRGB(b); return "rgb(" + [0, 1, 2].map(function (i) { return Math.round(lerp(p[i], q[i], t)); }).join(",") + ")"; }
function halo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function fracA(a) { var g = gcd(Math.round(a), 360); return (Math.round(a) / g) + "/" + (360 / g); }
function fracRS(r, s) { var g = gcd(r, s); return (r / g) + "/" + (s / g); }
function pf(f) { return f.replace("/", " / "); }
function hOf(r, s) { return Math.sqrt(Math.max(0, s * s - r * r)); }
function Lof(w) { return 2 * w.pi * w.r; }
function needAng(r) { return 360 * r.r / r.s; }
function piTxt(w) { return w.pi === PI7 ? "π = 22/7" : "π = 3.14"; }
function stepKind(r, id) { return id === "type" ? (r.k === "cyl" ? "tCyl" : r.k === "rect" ? "tRect" : r.k === "cone" ? "tAngle" : "tSlant") : id; }

/* ---------------------------------------------------------------- per-step state ---- */
function enter(r, id, w) {
  w.r = r.r; w.h = r.h; w.s = r.s; w.pi = PI7; w.typed = ["", ""]; w.fi = 0; w.chk = null; w.wrap = null; w.roll = null; w.drag = false; w.ang = 180;
  w.u = (id === "roll" || id === "cut" || id === "pickLong" || id === "pickRule" || (id === "type" && (r.k === "rect" || r.k === "quarter"))) ? 1 : 0;
  if (r.k === "rect") { w.s = 0; w.h = r.h; }
}
function tickAnim(w) {
  if (!w.roll) return;
  var t = (now() - w.roll.t0) / 1400, id = stepId();
  w.u = lerp(w.roll.from, w.roll.to, Math.min(1, t));
  if (t >= 1) {
    w.u = w.roll.to; w.roll = null;
    if (id === "cut" && w.u === 0) { var d = w.ang - needAng(roundOf()); say(Math.abs(d) < 0.5 ? tr("rCut") : d < 0 ? tr("gGap") : tr("gOver"), Math.abs(d) < 0.5 ? "good" : "info"); }
  }
}
function slideTo(x) {
  var w = S.w, id = stepId(), v = clampN((x - SL.x0) / (SL.x1 - SL.x0), 0, 1), prev = w.u;
  if (v > 0.97) v = 1; if (v < 0.03) v = 0;
  w.u = v;
  if (id === "unroll" && prev < 1 && v === 1) { sfx.fold(); say(unrollMsg(w, roundOf()), "good"); }
  if (id === "roll" && prev > 0 && v === 0) { sfx.fold(); say(tr("rRoll"), "good"); }
}
function unrollMsg(w, r) { return r.k === "cyl" ? tr("rUnrollCyl", { L: fmt(Lof(w), 1) }) : tr("rUnrollCone", { f: fracRS(w.r, w.s), a: fmt(360 * w.r / w.s, 1) }); }
function doRoll() { var w = S.w; if (w.roll) return; w.roll = { t0: now(), from: w.u, to: w.u > 0.5 ? 0 : 1 }; tween(1460); sfx.fold(); }
function adj(which, d) {
  var w = S.w, r = roundOf(), lim = { r: [1, r.k === "cyl" ? 14 : 12], h: [1, 20], s: [2, 24] }[which], nv = w[which] + d;
  if (nv < lim[0] || nv > lim[1]) return;
  if (r.k === "cone" && ((which === "s" && nv <= w.r) || (which === "r" && nv >= w.s))) { softMiss(tr("mSlantRej")); return; }
  w[which] = nv; w.u = Math.min(w.u, 1); sfx.tick();
}
function adjAng(d) { var w = S.w; w.ang = clampN(w.ang + d, 12, 348); w.u = 1; w.roll = null; sfx.tick(); }
function typeKey(k) {
  var w = S.w; if (S.closed) return; var t = w.typed[w.fi] || "";
  if (k === "back") t = t.slice(0, -1);
  else if (k === ".") { if (t.indexOf(".") >= 0) return; t = t ? t + "." : "0."; }
  else { if (t.length >= 5) return; t = t === "0" ? k : t + k; }
  w.typed[w.fi] = t; w.chk = null; w.wrap = null; sfx.tick();
}
function nFields(r, id) { return r.k === "cyl" && id === "type" ? 2 : 1; }
function typedVal(w, i) { var t = w.typed[i]; return (!t || t === "0." || t === ".") ? NaN : parseFloat(t); }
function answers(r) { return r.k === "cyl" ? [fmt(2 * PI7 * r.r, 1), fmt(r.h, 1)] : r.k === "rect" ? [fmt(r.r, 1)] : r.k === "cone" ? [fmt(needAng(r), 1)] : [fmt(r.s, 1)]; }

/* ---------------------------------------------------------------- drawing: the cylinder ---- */
function cylDraw(g, box, o) {
  var r = o.r, h = o.h, L = o.L, u = o.u, phA = ease(clampN(u / 0.62, 0, 1)), phB = ease(clampN((u - 0.62) / 0.38, 0, 1));
  var caps = o.caps !== false;
  function lay(cl, pad) {   /* where the solid sits when it is shown closed (cl) or as the whole net */
    var Wn = cl ? 2 * r : Math.max(L, 2 * r), Hn = cl ? h + 2 * r * ZV0 : (caps ? h + 4 * r : h), k = Math.min((box.w - pad) / Wn, (box.h - 20) / Hn), cy = box.y + box.h / 2;
    return { k: k, cx: box.x + box.w / 2 - (pad > 100 ? 50 : 0), yTop: cl ? cy - Hn * k / 2 + 2 * r * ZV0 * k : cy - h * k / 2 };
  }
  var LA, tz = clampN(u / 0.8, 0, 1);
  if (o.fit === "closed") LA = lay(true, 240); else { var LN = lay(false, 80), LC = lay(true, 80); LA = { k: lerp(LC.k, LN.k, tz), cx: lerp(LC.cx, LN.cx, tz), yTop: lerp(LC.yTop, LN.yTop, tz) }; }   /* the solid grows to fill the pane while it is closed, shrinks to fit the net as it opens */
  var N = 64, c = (1 - phA) * 2 * Math.PI / L, flat = c < 1e-6, i, T = [], B = [], Z = [];
  var Wcur = flat ? L : 2 * Math.sin(Math.min(L * c / 2, Math.PI / 2)) / c;   /* the width the half-open wall really spans */
  var k = o.fit === "closed" ? LA.k : Math.min(LA.k, (box.w - 60) / Math.max(Wcur, 2 * r)), cx = LA.cx, cyB = box.y + box.h / 2, yTop = cyB + (LA.yTop - cyB) * k / LA.k, yBot = yTop + h * k;
  for (i = 0; i <= N; i++) {
    var s = -L / 2 + L * i / N, th = s * c, x = flat ? s : Math.sin(th) / c, z = flat ? 0 : (1 - Math.cos(th)) / c;
    T.push([cx + x * k, yTop - z * ZV0 * k]); B.push([cx + x * k, yBot - z * ZV0 * k]); Z.push({ z: z, th: th, s: s });
  }
  var capRx = r * k, ryF = lerp(ZV0, 1, phB), topCy = lerp(yTop - r * ZV0 * k, yTop - r * k, phB), botCy = lerp(yBot - r * ZV0 * k, yBot + r * k, phB);
  function cap(cyv) { el("ellipse", { cx: cx, cy: cyv, rx: capRx, ry: capRx * ryF, fill: "#CFEBD3", stroke: C.good, "stroke-width": 4 }, g); }
  if (caps) cap(botCy);
  var order = []; for (i = 0; i < N; i++) order.push(i);
  order.sort(function (a, b) { return (Z[b].z + Z[b + 1].z) - (Z[a].z + Z[a + 1].z); });
  order.forEach(function (i) {
    var thm = (Z[i].th + Z[i + 1].th) / 2, inner = !flat && Math.abs(thm) > Math.PI / 2, lit = 0.5 + 0.5 * Math.cos(thm - 0.6);
    var fill = inner ? mixC("#E9F1FA", "#C5D9EF", lit) : mixC("#6C9ACB", "#B2D0EE", lit);
    el("path", { d: pathOf([T[i], T[i + 1], B[i + 1], B[i]]), fill: fill, stroke: fill, "stroke-width": 1.5, "stroke-linejoin": "round" }, g);
    gline(g, T[i], T[i + 1], C.accentDark, 3);
    if (o.thread !== false) { var sm = (Z[i].s + Z[i + 1].s) / 2 + L / 4, shortP = o.wrap != null && (sm < 0 || sm > o.wrap);   /* a thread of the typed length laid from the left of the front */ gline(g, B[i], B[i + 1], shortP ? C.coral : C.purple, shortP ? 6 : 9); }
    if (i === 0) gline(g, T[0], B[0], C.accentDark, 3);
    if (i === N - 1) gline(g, T[N], B[N], C.accentDark, 3);
  });
  if (caps) cap(topCy);
  if (o.mark && u < 0.02) {
    var xh = cx + capRx + 96, t1;
    gline(g, [cx, topCy], [cx + capRx, topCy], C.coral, 6, "10 8"); halo(txt(g, "r", cx + capRx + 12, topCy + 11, { size: "micro", fill: C.coralDark }));
    gline(g, [xh, yTop], [xh, yBot], C.accentDark, 5, "10 8"); gline(g, [xh - 12, yTop], [xh + 12, yTop], C.accentDark, 5); gline(g, [xh - 12, yBot], [xh + 12, yBot], C.accentDark, 5);
    halo(txt(g, "h", xh + 20, (yTop + yBot) / 2 + 11, { size: "micro", fill: C.accentDark }));
  }
  if (u > 0.985) {
    var xl = cx - L * k / 2, xr = cx + L * k / 2;
    gline(g, [xl, yBot - 14], [xl, yBot + 14], C.purple, 6); gline(g, [xr, yBot - 14], [xr, yBot + 14], C.purple, 6);
    gline(g, [xl - 26, yTop], [xl - 26, yBot], C.accentDark, 5); gline(g, [xl - 38, yTop], [xl - 14, yTop], C.accentDark, 5); gline(g, [xl - 38, yBot], [xl - 14, yBot], C.accentDark, 5);
  }
}

/* ---------------------------------------------------------------- drawing: the cone and its sector ---- */
function coneDraw(g, box, o) {
  var r = o.r, s = o.s, h = hOf(r, s), th = (o.theta != null ? o.theta : 360 * r / s) * D2R, sin0 = r / s, a0 = Math.asin(sin0), u = o.u;
  var phA = ease(clampN(u / 0.62, 0, 1)), phB = ease(clampN((u - 0.62) / 0.38, 0, 1)), al = a0 + (Math.PI / 2 - a0) * phA, sa = Math.sin(al), ca = Math.cos(al), ZV = lerp(ZV0, 1, phB);
  var off = o.front ? Math.PI * (1 - phA) : 0, N = 72, j;
  function lay(cl, pad) {   /* the closed cone, or the whole net: its bounding box fitted to the pane */
    var bx = [], by = [];
    if (cl) { bx = [-r, r]; by = [0, h + r * ZV0]; }
    else {
      bx.push(0); by.push(0); var hl = o.full ? Math.PI : th / 2;
      for (var q = 0; q <= 24; q++) { var a = -hl + 2 * hl * q / 24; bx.push(s * Math.sin(a)); by.push(s * Math.cos(a)); }
      by.push(s + 2 * r); bx.push(r, -r);
    }
    var mnX = Math.min.apply(null, bx), mxX = Math.max.apply(null, bx), mnY = Math.min.apply(null, by), mxY = Math.max.apply(null, by);
    var k = Math.min((box.w - pad) / (mxX - mnX), (box.h - 24) / (mxY - mnY)), cx = box.x + box.w / 2 - (pad > 100 ? 40 : 0), cy = box.y + box.h / 2;
    return { k: k, Ax: cx - (mnX + mxX) / 2 * k, Ay: cy - (mnY + mxY) / 2 * k };
  }
  var LA, tz = clampN(u / 0.8, 0, 1);
  if (o.fit === "closed") LA = lay(true, 260); else { var LN = lay(false, 80), LC = lay(true, 80); LA = { k: lerp(LC.k, LN.k, tz), Ax: lerp(LC.Ax, LN.Ax, tz), Ay: lerp(LC.Ay, LN.Ay, tz) }; }
  var k = LA.k, Ax = LA.Ax, Ay = LA.Ay;
  var capCy = lerp(Ay + h * k, Ay + (s + r) * k, phB), capRx = r * k;
  if (o.disc && phB > 0.98) el("circle", { cx: Ax, cy: Ay, r: s * k, fill: "none", stroke: "#B8C4D4", "stroke-width": 4, "stroke-dasharray": "6 12" }, g);
  el("ellipse", { cx: Ax, cy: capCy, rx: capRx, ry: capRx * lerp(ZV0, 1, phB), fill: "#CFEBD3", stroke: C.good, "stroke-width": 4 }, g);
  var P = [];
  for (j = 0; j <= N; j++) {
    var psi = -th / 2 + th * j / N, ph = psi / sa + off;
    P.push({ X: Ax + s * sa * Math.sin(ph) * k, Y: Ay + (s * ca + s * sa * Math.cos(ph) * ZV) * k, ph: ph, psi: psi });
  }
  var order = []; for (j = 0; j < N; j++) order.push(j);
  function over(j) { return Math.abs((P[j].psi + P[j + 1].psi) / 2 / sa) > Math.PI + 0.02; }
  order.sort(function (a, b) { return Math.cos((P[a].ph + P[a + 1].ph) / 2) + (over(a) ? 0.03 : 0) - Math.cos((P[b].ph + P[b + 1].ph) / 2) - (over(b) ? 0.03 : 0); });   /* the overlapping end lies ON TOP of the first layer */
  order.forEach(function (j) {
    var pm = (P[j].ph + P[j + 1].ph) / 2, ov = over(j), inner = ca > 0.04 && Math.cos(pm) < 0, lit = 0.5 + 0.5 * Math.cos(pm - 0.6);
    var fill = ov ? "#F3A99B" : inner ? mixC("#E9F1FA", "#C5D9EF", lit) : mixC("#6C9ACB", "#B2D0EE", lit);
    var A0 = [Ax, Ay], p0 = [P[j].X, P[j].Y], p1 = [P[j + 1].X, P[j + 1].Y];
    el("path", { d: pathOf([A0, p0, p1]), fill: fill, stroke: fill, "stroke-width": 3, "stroke-linejoin": "round" }, g);
    gline(g, p0, p1, C.purple, 9);
    if (j === 0) gline(g, A0, p0, C.accentDark, 3);
    if (j === N - 1) gline(g, A0, p1, C.accentDark, 3);
  });
  if (o.front && u < 0.03 && Math.abs(th / sin0 - 2 * Math.PI) > 0.01) {   /* the seam is on show: a gap or an overlap */
    var Phi = th / sin0, gap = Phi < 2 * Math.PI, e0 = P[0].ph, e1 = P[N].ph, pts = [[Ax, Ay]];
    if (gap) for (j = 0; j <= 12; j++) { var q = e1 + (e0 + 2 * Math.PI - e1) * j / 12; pts.push([Ax + s * sin0 * Math.sin(q) * k, Ay + (s * Math.cos(a0) + s * sin0 * Math.cos(q) * ZV0) * k]); }
    if (gap) el("path", { d: pathOf(pts), fill: C.coral, "fill-opacity": 0.45, stroke: C.coralDark, "stroke-width": 5, "stroke-dasharray": "10 8", "stroke-linejoin": "round" }, g);
    else { var lo = P[0], hi = P[N]; gline(g, [Ax, Ay], [lo.X, lo.Y], C.coralDark, 7); gline(g, [Ax, Ay], [hi.X, hi.Y], C.coralDark, 7); }
  }
  el("circle", { cx: Ax, cy: Ay, r: 7, fill: C.accentDark }, g);
  if (o.mark && u < 0.02) {
    var baseY = Ay + h * k, rimR = [Ax + capRx, baseY], ux = r / s, uy = h / s, nx = uy, ny = -ux;
    gline(g, [Ax, baseY], [Ax - capRx, baseY], C.coral, 6, "10 8"); halo(txt(g, "r", Ax - capRx - 14, baseY + 11, { size: "micro", anchor: "end", fill: C.coralDark }));
    gline(g, [Ax, Ay], [Ax, baseY], C.accentDark, 5, "10 8"); halo(txt(g, "h", Ax - 28, (Ay + baseY) / 2 + 11, { size: "micro", anchor: "middle", fill: C.accentDark }));
    var so = 30; gline(g, [Ax + nx * so, Ay + ny * so], [rimR[0] + nx * so, rimR[1] + ny * so], C.warmDark, 5, "10 8");
    halo(txt(g, "s", (Ax + rimR[0]) / 2 + nx * (so + 22), (Ay + baseY) / 2 + ny * (so + 22) + 11, { size: "micro", anchor: "middle", fill: C.warmDark }));
  }
  if (o.sq && u > 0.98) {   /* the unknown slant length of the quarter circle */
    var m = [Ax - s * k * 0.5 * Math.sin(th / 2) - 36, Ay + s * k * 0.5 * Math.cos(th / 2)];
    halo(txt(g, "s = ?", m[0], m[1], { size: "label", anchor: "end", fill: C.warmDark }));
  }
}

/* ---------------------------------------------------------------- panel parts ---- */
function chipFlow(g, x0, y0, maxw, list) {   /* readout chips in rows; returns the y of the bottom of the last row */
  var x = x0, y = y0, rowH = 56;
  list.forEach(function (c) {
    var w = measure(c.t, T.micro) + 34;
    if (x > x0 && x + w > x0 + maxw) { x = x0; y += rowH; }
    chip(g, x + w / 2, y + 24, c.t, { size: "micro", fill: c.fill || "#fff", stroke: c.stroke || C.hair, ink: c.ink || C.ink });
    x += w + 12;
  });
  return y + 48;
}
function sliderHandle(g, x, y, w, label, u) {
  var x0 = x + 62, x1 = x + w - 62, ty = y + 92, hx = lerp(x0, x1, u);
  SL = { x0: x0, x1: x1, y: ty };
  txt(g, label, x + w / 2, y + 34, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: w - 20 });
  el("line", { x1: x0, y1: ty, x2: x1, y2: ty, stroke: "#DAD5C8", "stroke-width": 16, "stroke-linecap": "round" }, g);
  el("line", { x1: x0, y1: ty, x2: hx, y2: ty, stroke: C.purple, "stroke-width": 16, "stroke-linecap": "round" }, g);
  var hd = grp(g, { "data-drag": "slide" });
  el("circle", { cx: hx, cy: ty, r: 54, fill: "transparent" }, hd);
  el("circle", { cx: hx, cy: ty, r: 40, fill: "#fff", stroke: C.purple, "stroke-width": 6 }, hd);
  el("path", { d: "M" + (hx - 12) + " " + (ty - 14) + " l-14 14 l14 14 M" + (hx + 12) + " " + (ty - 14) + " l14 14 l-14 14", fill: "none", stroke: C.purple, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, hd);
}
function fieldBox(g, i, x, y, w, label, w0, active) {
  var t = S.w.typed[i], st = S.w.chk, ok = st ? st[i] : null;
  el("rect", { x: x, y: y, width: w, height: 104, rx: 26, fill: ok === true ? C.goodPale : ok === false ? "#FBE3DE" : "#fff", stroke: ok === true ? C.good : ok === false ? C.coralDark : active ? C.purple : C.hair, "stroke-width": active || ok != null ? 6 : 3 }, g);
  txt(g, label, x + 22, y + 62, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w * 0.5 - 20, sizes: ["micro"] });
  txt(g, t ? t : "–", x + w - 22, y + 66, { size: "prompt", anchor: "end", fill: t ? C.ink : "#B8C4D4", maxw: w * 0.5 - 20, sizes: ["prompt", "label", "micro"] });
  var hit = el("rect", { x: x, y: y, width: w, height: 104, fill: "transparent" }, g);
  var n = grp(g, {}); n.appendChild(hit); mkTap(n, "field:" + i, label, A(function () { w0.fi = i; sfx.tick(); }), S.closed);
  return n;
}
function keypad(g, x, y, dec) {
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", ".", "back"], s = 104, gap = 10;
  keys.forEach(function (key, n) {
    var kx = x + (n % 4) * (s + gap), ky = y + Math.floor(n / 4) * (s + gap);
    if (key === "back") mkIconBtn(g, "k:back", "delete", kx, ky, s, s, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, function () { typeKey("back"); }, { kind: "ghost", disabled: S.closed });
    else bbtn(g, "k:" + key, key, kx, ky, s, s, key, function () { typeKey(key); }, { kind: "ghost", size: "xl", disabled: S.closed || (key === "." && !dec) });
  });
}

/* ---------------------------------------------------------------- what each step shows ---- */
function chipsFor(r, id, w) {
  var P = { stroke: C.purple, ink: C.ink }, Bl = { stroke: C.accentDark }, Co = { stroke: C.coralDark }, Wm = { stroke: C.warmDark }, out = [];
  if (r.k === "cyl") {
    if (id === "pickLong") return [{ t: tr("chLong", { v: fmt(Lof(w), 1) }), stroke: C.purple }, { t: tr("chShort", { v: fmt(w.h) }), stroke: C.accentDark }];
    out = [{ t: tr("chR", { v: fmt(w.r) }), stroke: C.coralDark }, { t: tr("chH", { v: fmt(w.h) }), stroke: C.accentDark }];
    if (id === "unroll" && w.u === 1) out.push({ t: tr("chLong", { v: fmt(Lof(w), 1) }), stroke: C.purple, fill: "#EEEDFC" }, { t: tr("chShort", { v: fmt(w.h) }), stroke: C.accentDark, fill: C.accentPale });
    return out;
  }
  if (r.k === "rect") return id === "type" ? [{ t: tr("chLong", { v: r.L }), stroke: C.purple }, { t: tr("chShort", { v: r.h }), stroke: C.accentDark }] : [{ t: tr("chR", { v: fmt(r.r) }), stroke: C.coralDark }, { t: tr("chLong", { v: r.L }), stroke: C.purple }, { t: tr("chShort", { v: r.h }), stroke: C.accentDark }];
  if (r.k === "quarter") return id === "type" ? [{ t: tr("chR", { v: r.r }), stroke: C.coralDark }, { t: tr("chSec", { f: "1/4" }), stroke: C.purple }] : [{ t: tr("chR", { v: r.r }), stroke: C.coralDark }, { t: tr("chS", { v: r.s }), stroke: C.warmDark }];
  /* cone */
  if (id === "cut") {
    out = [{ t: tr("chR", { v: w.r }), stroke: C.coralDark }, { t: tr("chS", { v: w.s }), stroke: C.warmDark }, { t: tr("chSec", { f: fracA(w.ang) }), stroke: C.purple }, { t: tr("chAng", { a: w.ang }), stroke: C.purple }];
    if (w.u === 0 && !w.roll) { var d = w.ang - needAng(r); out.push(Math.abs(d) < 0.5 ? { t: tr("chFit"), stroke: C.good, fill: C.goodPale } : { t: tr(d < 0 ? "chGap" : "chOver"), stroke: C.coralDark, fill: "#FBE3DE" }); }
    return out;
  }
  out = [{ t: tr("chR", { v: w.r }), stroke: C.coralDark }, { t: tr("chS", { v: w.s }), stroke: C.warmDark }];
  if (id !== "pickRule") out.push({ t: tr("chH", { v: fmt(hOf(w.r, w.s), 1) }), stroke: C.accentDark });
  if (id === "unroll" && w.u === 1) out.push({ t: tr("chSec", { f: fracRS(w.r, w.s) }), stroke: C.purple, fill: "#EEEDFC" }, { t: tr("chAng", { a: fmt(360 * w.r / w.s, 1) }), stroke: C.purple, fill: "#EEEDFC" });
  return out;
}
function workingLines(r) {
  if (r.k === "cyl") return [tr("wCyl1", { r: fmt(r.r), L: fmt(2 * PI7 * r.r, 1) }), tr("wCyl2", { h: fmt(r.h) })];
  if (r.k === "rect") return [tr("wRect1", { L: r.L }), tr("wRect2", { L: r.L, r: fmt(r.r) })];
  if (r.k === "cone") return [tr("wCone1"), tr("wCone2", { r: r.r, s: r.s, f: fracRS(r.r, r.s) }), tr("wCone3", { f: fracRS(r.r, r.s), a: fmt(needAng(r), 1) })];
  return [tr("wQ1", { r: r.r }), tr("wQ2", { r: r.r, s: r.s })];
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = {}; enter(r, r.steps[0], w); return w; },
  onStep: function (r, id, w) { enter(r, id, w); },
  task: function (r, id, w) {
    if (id === "pickShape") return tr("tShape");
    if (id === "pickLong") return tr("tLong");
    if (id === "pickFrac") return tr("tFrac", { r: r.r, s: r.s });
    if (id === "pickRule") return tr("tRule");
    if (id === "cut") return tr("tCut", { r: r.r, s: r.s });
    if (id === "roll") return tr(r.k === "rect" ? "tRoll" : "tRollCone");
    if (id === "unroll") return tr(r.k === "cone" ? "tUnrollCone" : r.steps[0] === "type" ? "tUnrollCyl2" : "tUnrollCyl");
    if (r.k === "cyl") return tr("tCyl", { r: fmt(r.r), h: fmt(r.h) });
    if (r.k === "rect") return tr("tRect", { L: r.L, h: r.h });
    if (r.k === "cone") return tr("tAngle", { r: r.r, s: r.s });
    return tr("tSlant", { r: r.r });
  },
  say: function (r, id) { return id === "pickShape" ? tr("sayShape") : isPick(id) ? tr("sayPick") : id === "unroll" ? tr("sayUnroll") : id === "type" ? tr("sayType") : id === "cut" ? tr("sayCut") : tr("sayRoll"); },
  ready: function (r, id, w) {
    if (id === "unroll") return w.u >= 0.97 && !w.roll;
    if (id === "roll") return w.u <= 0.03 && !w.roll;
    if (id === "cut") return w.u <= 0.03 && !w.roll;
    if (id === "type") { for (var i = 0; i < nFields(r, id); i++) if (isNaN(typedVal(w, i))) return false; return true; }
    return true;
  },
  judge: function (r, id, w) {
    if (id === "cut") { var d = w.ang - needAng(r); return Math.abs(d) < 0.5 ? null : { kind: d < 0 ? "small" : "big" }; }
    if (id !== "type") return null;
    var a = typedVal(w, 0), b = typedVal(w, 1), j = null;
    if (r.k === "cyl") {
      var L = 2 * PI7 * r.r, okA = Math.abs(a - L) < 0.06, okB = Math.abs(b - r.h) < 0.06;
      if (okA && okB) { w.chk = [true, true]; return null; }
      w.chk = [okA, okB];
      if (Math.abs(a - 2 * r.r) < 0.06) { w.wrap = a; j = { kind: "diam", v: fmt(a, 1) }; }
      else if (Math.abs(a - r.h) < 0.06 && Math.abs(b - L) < 0.06) j = { kind: "swap" };
      else if (!okA) j = { kind: "long" }; else j = { kind: "short" };
      return j;
    }
    if (r.k === "rect") { var okR = Math.abs(a - r.r) < 0.01; w.chk = [okR]; return okR ? null : { kind: "rad", v: fmt(a, 2), c: fmt(2 * PI7 * a, 1) }; }
    if (r.k === "cone") { var okG = Math.abs(a - needAng(r)) < 0.51; w.chk = [okG]; return okG ? null : { kind: "angle" }; }
    var okS = Math.abs(a - r.s) < 0.01; w.chk = [okS]; return okS ? null : { kind: a <= r.r ? "short" : "q" };
  },
  reveal: function (r, id, w) {
    if (id === "cut") { w.ang = needAng(r); w.u = 0; w.roll = null; return; }
    if (id === "type") { w.typed = answers(r).concat([""]).slice(0, 2); w.chk = r.k === "cyl" ? [true, true] : [true]; w.wrap = null; }
  },
  pick: function (r, id) {
    if (id === "pickShape") return { opts: [tr("oRect"), tr("oCircle"), tr("oTri")], ans: tr("oRect") };
    if (id === "pickLong") return { opts: [tr("oShort"), tr("oLong"), tr("oBoth")], ans: tr("oLong") };
    if (id === "pickRule") return { opts: [tr("oSlant"), tr("oRound"), tr("oHeight")], ans: tr("oRound") };
    return { opts: r.fo.map(pf), ans: pf(fracRS(r.r, r.s)) };   /* "1 / 2" with spaces: the shell would stack "1/2", and its two glyph boxes overlap */
  },
  truth: function (r) { return r.k === "cyl" ? fmt(2 * PI7 * r.r, 1) + " x " + fmt(r.h) : r.k === "rect" ? fmt(r.r) : fracRS(r.r, r.s) + " / " + fmt(needAng(r), 1) + " / " + r.s; },
  msg: function (r, id, kind, j) {
    var L = fmt(2 * PI7 * r.r, 1);
    if (id === "pickShape") return tr(kind === "right" ? "rShape" : kind === "ans" ? "aShape" : "mShape");
    if (id === "pickLong") return tr(kind === "right" ? "rLong" : kind === "ans" ? "aLong" : "mLongPick");
    if (id === "pickFrac") return kind === "right" ? tr("rFrac", { f: fracRS(r.r, r.s) }) : kind === "ans" ? tr("aFrac", { f: fracRS(r.r, r.s) }) : tr("mFrac");
    if (id === "pickRule") return tr(kind === "right" ? "rRule" : kind === "ans" ? "aRule" : "mRule");
    if (id === "unroll") return unrollMsg(S.w, r);
    if (id === "roll") return tr("rRoll");
    if (id === "cut") return kind === "right" ? tr("rCut") : kind === "ans" ? tr("aCut", { f: fracRS(r.r, r.s) }) : tr(j && j.kind === "small" ? "mCutSmall" : "mCutBig");
    if (r.k === "cyl") {
      if (kind === "right") return tr("rTypeCyl", { L: L, h: fmt(r.h) });
      if (kind === "ans") return tr("aCyl", { L: L, h: fmt(r.h) });
      return j.kind === "diam" ? tr("mDiam", { v: j.v }) : j.kind === "swap" ? tr("mSwap") : j.kind === "long" ? tr("mLong") : tr("mShortSide");
    }
    if (r.k === "rect") return kind === "right" ? tr("rRad", { v: fmt(r.r), L: r.L }) : kind === "ans" ? tr("aRad", { v: fmt(r.r) }) : tr("mRad", { v: j.v, c: j.c, L: r.L });
    if (r.k === "cone") return kind === "right" ? tr("rAngle", { a: fmt(needAng(r), 1) }) : kind === "ans" ? tr("aAngle", { f: fracRS(r.r, r.s), a: fmt(needAng(r), 1) }) : tr("mAngle");
    return kind === "right" ? tr("rSlant", { s: r.s }) : kind === "ans" ? tr("aSlant", { s: r.s }) : tr(j && j.kind === "short" ? "mSlantS" : "mSlantQ");
  },
  hints: function (r, id, w) {
    if (id === "pickShape") return [tr("hShape1"), tr("hShape2"), tr("hShape3")];
    if (id === "pickLong") return [tr("hLong1"), tr("hLong2"), tr("hLong3")];
    if (id === "pickFrac") return [tr("hFrac1"), tr("hFrac2"), tr("hConeRule")];
    if (id === "pickRule") return [tr("hRule1"), tr("hRule2"), tr("hRule3")];
    if (id === "cut") return [tr("hCut1"), tr("hCut2"), tr("hCut3")];
    if (id === "roll") return [tr("hRoll1"), tr("hRoll2")];
    if (id === "unroll") return [tr("hOrient"), tr("hEdge"), tr(r.k === "cyl" ? "hCylRule" : "hConeRule")];
    if (r.k === "cyl") return [tr("hOrient"), tr("hEdge"), tr("hCylRule")];
    if (r.k === "rect") return [tr("hRect1"), tr("hRect2", { L: r.L }), tr("hRect3", { L: r.L })];
    if (r.k === "cone") return [tr("hAng1"), tr("hAng2"), tr("hAng3")];
    return [tr("hQ1"), tr("hQ2"), tr("hQ3")];
  },
  working: function (r) { return workingLines(r); },
  snap: function (r, w, id) {
    var o = { solid: r.k === "cyl" || r.k === "rect" ? "cylinder" : "cone", unroll: Math.round(w.u * 100) / 100 };
    if (r.k === "cyl") { o.radiusCm = w.r; o.heightCm = w.h; } else if (r.k === "cone") { o.radiusCm = w.r; o.slantCm = w.s; } else o.radiusCm = r.r;
    if (id === "type") o.typed = w.typed.slice(0, nFields(r, id));
    if (id === "cut") o.sectorAngleDeg = w.ang;
    return o;
  },
  solve: function (r, id, w) {
    if (id === "unroll") { w.u = 1; w.roll = null; }
    if (id === "roll") { w.u = 0; w.roll = null; }
    if (id === "cut") { w.ang = needAng(r); w.u = 0; w.roll = null; }
    if (id === "type") { w.typed = answers(r).concat([""]).slice(0, 2); w.chk = null; }
  },
  wrong: function (r, id, w) {
    if (id === "type") w.typed = r.k === "cyl" ? [fmt(2 * r.r, 1), fmt(r.h, 1)] : r.k === "rect" ? ["12", ""] : r.k === "cone" ? ["100", ""] : ["5", ""];
    if (id === "cut") { w.ang = needAng(r) === 120 ? 84 : 240; w.u = 0; w.roll = null; }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (id !== "unroll" && id !== "roll") return;
    if (kind === "down" && name === "slide") { w.drag = true; w.roll = null; slideTo(x); }
    else if (kind === "move" && w.drag) slideTo(x);
    else if (kind === "up" || kind === "cancel") { if (w.drag) w.drag = false; else if (kind === "up" && !moved && name === "" && Math.abs(y - SL.y) < 70 && x > SL.x0 - 40 && x < SL.x1 + 40) slideTo(x); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), PW = pk ? 0 : id === "type" ? 446 : 400, i;
    tickAnim(w);
    var x0 = 44, x1 = pk ? bw - 44 : bw - 40 - PW - 24, y0 = 40, ys = y0;
    /* the readout strip (chips), and the pi switch on the first exploring step */
    var showPi = r.k === "cyl" && id === "unroll" && r.steps[0] === "pickShape", chips = chipsFor(r, id, w), stripBottom;
    stripBottom = chipFlow(g, x0, ys, (x1 - x0) - (showPi ? 270 : 0), chips);
    if (showPi) { bbtn(g, "pi", "pi", x1 - 250, ys, 250, 104, piTxt(w), function () { w.pi = w.pi === PI7 ? 3.14 : PI7; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed }); stripBottom = Math.max(stripBottom, ys + 104); }
    var fieldsH = id === "type" ? 116 : 0, box = { x: x0, y: stripBottom + 8, w: x1 - x0, h: bh - 40 - fieldsH - (stripBottom + 8) };
    /* the solid */
    var staticClosed = id === "type" || id === "pickShape" || id === "pickFrac", front = id === "roll" || id === "cut";
    if (r.k === "cyl") cylDraw(g, box, { r: w.r, h: w.h, L: Lof(w), u: w.u, fit: staticClosed || (id === "pickShape") ? "closed" : "net", mark: staticClosed, wrap: w.wrap });
    else if (r.k === "rect") cylDraw(g, box, { r: r.r, h: r.h, L: r.L, u: w.u, caps: id === "roll", fit: "net" });
    else coneDraw(g, box, { r: r.k === "quarter" ? r.r : w.r, s: r.k === "quarter" ? r.s : w.s, u: w.u, theta: id === "cut" ? w.ang : null, full: id === "cut", disc: id === "cut", front: front, fit: staticClosed && r.k !== "quarter" ? "closed" : "net", mark: staticClosed && r.k !== "quarter", sq: r.k === "quarter" && id === "type" });
    if (pk) return;
    var px = bw - 40 - PW, pyy = 44;
    if (id === "type") {
      var n = nFields(r, id), fy = bh - 40 - 104, fw = n === 2 ? Math.floor((x1 - x0 - 16) / 2) : Math.min(520, x1 - x0), lbl = r.k === "cyl" ? [tr("lblLong"), tr("lblShort")] : [tr(r.k === "rect" ? "lblRadius" : r.k === "cone" ? "lblAngle" : "lblSlant")];
      for (i = 0; i < n; i++) fieldBox(g, i, n === 2 ? x0 + i * (fw + 16) : x0 + (x1 - x0 - fw) / 2, fy, fw, lbl[i], w, w.fi === i);
      keypad(g, px, pyy + 40, r.k === "rect");
    } else if (id === "unroll" || id === "roll") {
      var step = id === "unroll" && (r.k === "cone" ? r.steps[0] === "pickFrac" : r.steps[0] === "pickShape");
      if (step) {
        var ky1 = "r", ky2 = r.k === "cyl" ? "h" : "s", lim = r.k === "cyl" ? { r: [1, 14], h: [1, 20] } : { r: [1, 12], s: [2, 24] };
        stepper(g, "s1", px, pyy + 146, PW, 104, ky1 + " = " + fmt(w[ky1]) + " " + tr("cm"), function () { adj(ky1, -1); }, function () { adj(ky1, 1); }, { off: S.closed || !!w.roll, minusOff: w[ky1] <= lim[ky1][0], plusOff: w[ky1] >= lim[ky1][1] });
        stepper(g, "s2", px, pyy + 262, PW, 104, ky2 + " = " + fmt(w[ky2]) + " " + tr("cm"), function () { adj(ky2, -1); }, function () { adj(ky2, 1); }, { off: S.closed || !!w.roll, minusOff: w[ky2] <= lim[ky2][0], plusOff: w[ky2] >= lim[ky2][1] });
      }
    } else if (id === "cut") {
      stepper(g, "ang", px, pyy + 0, PW, 104, w.ang + "°", function () { adjAng(-12); }, function () { adjAng(12); }, { off: S.closed || !!w.roll, minusOff: w.ang <= 12, plusOff: w.ang >= 348 });
      bbtn(g, "roll", "roll", px, pyy + 120, PW, 104, tr(w.u > 0.5 ? "bRoll" : "bUnroll"), doRoll, { kind: "primary", size: "prompt", disabled: S.closed || !!w.roll });
    }
    if (id === "unroll" || id === "roll") sliderHandle(g, px, pyy, PW, tr(id === "roll" ? "slideRoll" : "slideUnroll"), w.u);   /* the handle is drawn LAST so nothing sits on top of it */
  },
  geo: function () { var w = S.w; return { slider: SL, u: w.u, ang: w.ang, r: w.r, h: w.h, s: w.s, typed: w.typed, fi: w.fi }; },
  pillKeys: {
    sayShape: 0, sayUnroll: 0, sayType: 0, sayPick: 0, sayRoll: 0, sayCut: 0,
    rShape: 0, rUnrollCyl: { L: 88 }, rTypeCyl: { L: 88, h: 20 }, rLong: 0, rRad: { v: 10.5, L: 66 }, rRoll: 0, rUnrollCone: { f: "11/12", a: 330 }, rFrac: { f: "4/5" }, rRule: 0, rCut: 0, rAngle: { a: 288 }, rSlant: { s: 24 },
    mShape: 0, mDiam: { v: 28 }, mSwap: 0, mLong: 0, mShortSide: 0, mRad: { v: 12.25, c: 77, L: 66 }, mLongPick: 0, mFrac: 0, mRule: 0, mAngle: 0, mSlantS: 0, mSlantQ: 0, mCutSmall: 0, mCutBig: 0, mSlantRej: 0, mRoll: 0,
    aShape: 0, aCyl: { L: 88, h: 20 }, aLong: 0, aRad: { v: 10.5 }, aFrac: { f: "4/5" }, aRule: 0, aCut: { f: "1/3" }, aAngle: { f: "4/5", a: 288 }, aSlant: { s: 24 }, gGap: 0, gOver: 0,
    hShape1: 0, hShape2: 0, hShape3: 0, hOrient: 0, hEdge: 0, hCylRule: 0, hConeRule: 0, hRect1: 0, hRect2: { L: 66 }, hRect3: { L: 66 }, hLong1: 0, hLong2: 0, hLong3: 0, hFrac1: 0, hFrac2: 0,
    hRule1: 0, hRule2: 0, hRule3: 0, hCut1: 0, hCut2: 0, hCut3: 0, hAng1: 0, hAng2: 0, hAng3: 0, hQ1: 0, hQ2: 0, hQ3: 0, hRoll1: 0, hRoll2: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "net_roller" });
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
