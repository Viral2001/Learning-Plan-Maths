// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch1_viral_newtools/class6_ch1_dot_picture_builder.html ("Dot Picture Builder", M2.S6.T6.C19.2D1; the HTML's own id was class6_ch1_dot_picture_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S6.T6.C19.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Dot Picture Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Dot Picture Builder"></svg>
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
/* Dot Picture Builder · M2.S6.T6.C19.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 1 Patterns in Mathematics.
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
var TOOL_ID = "M2.S6.T6.C19.2D1", DONE_ID = TOOL_ID + ".DONE";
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
           msg(r,id,kind,j), hints(r,id,w), working(r), truth(r), draw(g,bw,bh,sd), snap(r,w,id), taps(r,id,w), onHint(r,id,w,rung), onStep(r,id,w), pts(id), cmds,
           overlay(root) + modal() = an optional full-frame overlay painted after the footer (modal() true = Check / options / board actions are asleep under it) } */
function roundOf() { return ENG.rounds[S.i]; }
function stepsOf() { return ENG.steps(roundOf()); }
function stepId() { return stepsOf()[S.si]; }
function isPick(id) { return id.indexOf("pick") === 0; }
function lastStep() { return S.si >= stepsOf().length - 1; }
function modalOpen() { return !!(ENG && ENG.modal && ENG.modal()); }   /* a tool's full-frame overlay (ENG.overlay) is open: the controls under it are asleep */
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed || S.guide || modalOpen()) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* an action on the board */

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
  if (S.screen !== "walk" || S.closed || S.guide || modalOpen() || !ready()) return;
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
function choose(v) { if (S.closed || !isPick(stepId()) || modalOpen()) return; S.chosen = v; sfx.tick(); R.lastAct = now(); invalidate(); }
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
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); if (S.screen === "walk" && ENG.overlay) ENG.overlay(main); }   /* ENG.overlay paints LAST, over the footer */
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  if (!animating()) { post({ type: "state", state: snapshot() }); saveProgress(); }
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "ch1:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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

/* ---- glass marbles (the hero pictures show them): a glossy ball for a counted dot. The gradient lives in the ui <defs> (never wiped), so any board can use it.
        MARBLE = blue, green, amber, purple, red, orange. o.cls / o.style = the pop-in animation of a freshly added ball. ---- */
var MARBLE = ["#2E64B8", "#2E9B4A", "#E9A91E", "#8446B3", "#C42B3B", "#E8782A"];
function mixHex(a, b, t) { var x = parseInt(a.slice(1), 16), y = parseInt(b.slice(1), 16), o = "#", k, v; for (k = 16; k >= 0; k -= 8) { v = Math.round(((x >> k) & 255) * (1 - t) + ((y >> k) & 255) * t); o += (v < 16 ? "0" : "") + v.toString(16); } return o; }
function marbleFill(col) {
  var id = "mb_" + col.slice(1);
  if (!document.getElementById(id)) {
    var rg = el("radialGradient", { id: id, cx: "0.5", cy: "0.5", r: "0.5", fx: "0.34", fy: "0.28" }, defs);
    el("stop", { offset: 0, "stop-color": mixHex(col, "#ffffff", 0.55) }, rg); el("stop", { offset: 0.5, "stop-color": col }, rg); el("stop", { offset: 1, "stop-color": mixHex(col, "#000000", 0.38) }, rg);
  }
  return "url(#" + id + ")";
}
function marble(g, cx, cy, r, col, o) {
  o = o || {}; var m = grp(g, o.cls ? { class: o.cls, style: o.style } : {}), hx = cx - r * 0.34, hy = cy - r * 0.38;
  el("circle", { cx: cx + r * 0.1, cy: cy + r * 0.2, r: r * 0.96, fill: "#1D2330", "fill-opacity": 0.13 }, m);
  el("circle", { cx: cx, cy: cy, r: r, fill: marbleFill(col) }, m);
  el("ellipse", { cx: hx, cy: hy, rx: r * 0.27, ry: r * 0.16, fill: "#fff", "fill-opacity": 0.78, transform: "rotate(-35 " + hx.toFixed(1) + " " + hy.toFixed(1) + ")" }, m);
  return m;
}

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
// TITLE: Dot Picture Builder
// KEY: dot_picture_builder
// PICS: hero_dots

/* NCERT Ganita Prakash Grade 6 ch 1, section 1.4 (Pictures of number sequences): counting, odd, triangular, square, cube and even numbers drawn with dots / blocks.
   Learning object: every sequence can be drawn, and the next picture comes from the SAME growth rule. Six cards, one round each:
   predict how many dots picture 6 will have (pick, a total) -> grow picture 5 into picture 6 with Add Dots / Add Layer. A dot is a glass marble coloured by the picture it first appears in. */
Object.assign(STR, {
  title: ["Dot Picture Builder", "बिंदु चित्र बनाओ", "બિંદુ આકૃતિ બનાવો"],
  blurb: ["Grow the dot picture. Count the dots.", "बिंदु चित्र बढ़ाओ। बिंदु गिनो।", "બિંદુ આકૃતિ વધારો. બિંદુ ગણો."],
  finishTitle: ["Number pictures built and counted", "संख्या चित्र बने और गिने गए", "સંખ્યા આકૃતિઓ બની અને ગણાઈ"],
  sCount: ["Counting numbers", "गिनती की संख्याएँ", "ગણતરીની સંખ્યાઓ"], sOdd: ["Odd numbers", "विषम संख्याएँ", "વિષમ સંખ્યાઓ"],
  sTri: ["Triangular numbers", "त्रिकोणीय संख्याएँ", "ત્રિકોણીય સંખ્યાઓ"], sSq: ["Square numbers", "वर्ग संख्याएँ", "ચોરસ સંખ્યાઓ"],
  sCube: ["Cube numbers", "घन संख्याएँ", "ઘન સંખ્યાઓ"], sEven: ["Even numbers", "सम संख्याएँ", "સમ સંખ્યાઓ"],
  nDots: ["dots", "बिंदु", "બિંદુ"], nBlocks: ["blocks", "ब्लॉक", "બ્લોક"],
  pic: ["Picture {n}", "चित्र {n}", "આકૃતિ {n}"],
  addDots: ["Add Dots", "बिंदु जोड़ें", "બિંદુ ઉમેરો"], addBlock: ["Add Blocks", "ब्लॉक जोड़ें", "બ્લોક ઉમેરો"], addLayer: ["Add Layer", "परत जोड़ें", "સ્તર ઉમેરો"],
  cnt: ["Dots: {n}", "बिंदु: {n}", "બિંદુ: {n}"], cntB: ["Blocks: {n}", "ब्लॉक: {n}", "બ્લોક: {n}"],
  oldW: ["{a} old", "{a} पुराने", "{a} જૂના"], newW: ["+ {b} new", "+ {b} नए", "+ {b} નવા"],
  tPick: ["How many {u} will picture 6 have?", "चित्र 6 में कितने {u} होंगे?", "આકૃતિ 6 માં કેટલા {u} હશે?"],
  tBuild: ["Grow picture 5 into picture 6.", "चित्र 5 को बढ़ाकर चित्र 6 बनाओ।", "આકૃતિ 5 ને વધારીને આકૃતિ 6 બનાવો."],
  sayPick: ["Look at pictures 1 to 5. Predict.", "चित्र 1 से 5 देखो। अनुमान लगाओ।", "આકૃતિ 1 થી 5 જુઓ. અંદાજ લગાવો."],
  sayBuild: ["Add new {u} to grow the picture.", "चित्र बढ़ाने को नए {u} जोड़ो।", "આકૃતિ વધારવા નવા {u} ઉમેરો."],
  mSet6: ["Set the picture number to 6 first.", "पहले चित्र संख्या 6 करो।", "પહેલાં આકૃતિ નંબર 6 કરો."],
  mDots: ["Now {n} {u}.", "अब {n} {u}।", "હવે {n} {u}."],
  mLayer: ["Layer added: {a} new {u}.", "परत जुड़ी: {a} नए {u}।", "સ્તર ઉમેર્યું: {a} નવા {u}."],
  rPick: ["Yes! Picture 6 has {n} {u}.", "सही! चित्र 6 में {n} {u} होंगे।", "સાચું! આકૃતિ 6 માં {n} {u} હશે."],
  rBuild: ["Picture 6 is built: {n} {u}!", "चित्र 6 बन गया: {n} {u}!", "આકૃતિ 6 બની ગઈ: {n} {u}!"],
  missPick: ["Look at pictures 4 and 5 again.", "चित्र 4 और 5 फिर देखो।", "આકૃતિ 4 અને 5 ફરી જુઓ."],
  missBuild: ["{k} {u} still missing. See the rings.", "{k} {u} अभी बाकी हैं। घेरे देखो।", "{k} {u} હજુ બાકી છે. ઘેરા જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansBuild: ["Here is picture 6, finished.", "यह रहा पूरा चित्र 6।", "આ રહી પૂરી આકૃતિ 6."],
  hOri: ["What does each picture add to the last?", "हर चित्र पिछले में क्या जोड़ता है?", "દરેક આકૃતિ પાછલીમાં શું ઉમેરે છે?"],
  hStr: ["Pictures 4 to 5 added {d} {u}.", "चित्र 4 से 5 में {d} {u} जुड़े।", "આકૃતિ 4 થી 5 માં {d} {u} ઉમેરાયા."],
  hSpec: ["Add one more row, layer or ring. Count.", "एक और पंक्ति, परत या घेरा जोड़ो। गिनो।", "એક વધુ હરોળ, સ્તર કે ઘેરો ઉમેરો. ગણો."],
  wCount: ["Each picture has 1 more dot: 5 + 1 = 6.", "हर चित्र में 1 बिंदु बढ़ता है: 5 + 1 = 6।", "દરેક આકૃતિમાં 1 બિંદુ વધે છે: 5 + 1 = 6."],
  wOdd: ["Each picture adds 2 dots: 9 + 2 = 11.", "हर चित्र में 2 बिंदु बढ़ते हैं: 9 + 2 = 11।", "દરેક આકૃતિમાં 2 બિંદુ વધે છે: 9 + 2 = 11."],
  wTri: ["A new bottom row of 6 dots: 15 + 6 = 21.", "नीचे 6 बिंदुओं की नई पंक्ति: 15 + 6 = 21।", "નીચે 6 બિંદુની નવી હરોળ: 15 + 6 = 21."],
  wSq: ["A 6 by 6 grid of dots: 6 × 6 = 36.", "बिंदुओं का 6 गुणा 6 जाल: 6 × 6 = 36।", "બિંદુઓની 6 ગુણ્યા 6 જાળી: 6 × 6 = 36."],
  wCube: ["Six layers of 36 blocks: 6 × 36 = 216.", "36 ब्लॉक की छह परतें: 6 × 36 = 216।", "36 બ્લોકના છ સ્તર: 6 × 36 = 216."],
  wEven: ["Two rows of 6 dots: 6 + 6 = 12.", "6 बिंदुओं की दो पंक्तियाँ: 6 + 6 = 12।", "6 બિંદુની બે હરોળ: 6 + 6 = 12."],
  wSame: ["The next picture follows the same rule.", "अगला चित्र उसी नियम से बनता है।", "આગલી આકૃતિ એ જ નિયમથી બને છે."]
});

/* ---- the six cards: the options are the TOTAL of picture 6 (the right one, picture 5's total, and a wrong growth) ---------------------------- */
var DP = { ghost: C.purple, nwInk: "#C2561F" };
function dpCells(k, n) {   /* the cells of picture n: [x, y, z] */
  var o = [], i, j, m;
  if (k === "count") for (i = 0; i < n; i++) o.push([i, 0, 0]);
  else if (k === "odd") { for (i = 0; i < n; i++) o.push([i, 0, 0]); for (i = 0; i < n - 1; i++) o.push([i, 1, 0]); }
  else if (k === "tri") for (j = 0; j < n; j++) for (i = 0; i <= j; i++) o.push([i - j / 2, j, 0]);
  else if (k === "sq") for (j = 0; j < n; j++) for (i = 0; i < n; i++) o.push([i, j, 0]);
  else if (k === "even") for (j = 0; j < 2; j++) for (i = 0; i < n; i++) o.push([i, j, 0]);
  else for (m = 0; m < n; m++) for (j = 0; j < n; j++) for (i = 0; i < n; i++) o.push([i, j, m]);
  return o;
}
function dpGroups(k) {   /* what picture 6 adds to picture 5, in the order of the Add Layer presses */
  var a = [], b = [], c = [], i, j, z;
  if (k === "count") return [[[5, 0, 0]]];
  if (k === "odd") return [[[5, 0, 0], [4, 1, 0]]];
  if (k === "tri") { for (i = 0; i < 6; i++) a.push([i - 2.5, 5, 0]); return [a]; }
  if (k === "sq") { for (j = 0; j < 6; j++) a.push([5, j, 0]); for (i = 0; i < 5; i++) b.push([i, 5, 0]); return [a, b]; }
  if (k === "even") return [[[5, 0, 0], [5, 1, 0]]];
  for (z = 0; z < 5; z++) for (j = 0; j < 6; j++) a.push([5, j, z]);   /* the right wall, then the front wall: five layers of 6 x 6 ... */
  for (z = 0; z < 5; z++) for (i = 0; i < 5; i++) b.push([i, 5, z]);
  for (j = 0; j < 6; j++) for (i = 0; i < 6; i++) c.push([i, j, 5]);   /* ... then the sixth 6 x 6 layer on top */
  return [a, b, c];
}
var RR = [
  { k: "count", name: "sCount", u: "nDots", opts: [7, 5, 6], wk: "wCount" },
  { k: "odd", name: "sOdd", u: "nDots", opts: [10, 11, 9], wk: "wOdd" },
  { k: "tri", name: "sTri", u: "nDots", opts: [21, 15, 20], wk: "wTri" },
  { k: "sq", name: "sSq", u: "nDots", opts: [25, 36, 30], wk: "wSq" },
  { k: "cube", name: "sCube", u: "nBlocks", opts: [125, 180, 216], wk: "wCube" },
  { k: "even", name: "sEven", u: "nDots", opts: [12, 10, 14], wk: "wEven" }
];
RR.forEach(function (r) {
  var gs = dpGroups(r.k), t = 0;
  r.base = dpCells(r.k, 5); r.add = []; r.ends = [];
  gs.forEach(function (gp) { gp.forEach(function (c) { r.add.push(c); }); t += gp.length; r.ends.push(t); });
  r.total = r.base.length + r.add.length;
  if (r.opts.indexOf(r.total) < 0) throw new Error("Dot Picture Builder: the options of card " + r.k + " do not hold the total " + r.total);
  r.d45 = dpCells(r.k, 5).length - dpCells(r.k, 4).length;
  r.steps = ["pickP", "build"];
});

/* ---- drawing: dots (glass marbles) and blocks (isometric), both from the cells ------------------------------------------------------------- */
function dpKey(c) { return c[0] + "," + c[1] + "," + c[2]; }
var DPL = {};
function dpLayer(k, c) {   /* the picture a cell first appears in (1..6): that picture's marble colour, so a growing picture shows what each step added */
  if (!DPL[k]) { DPL[k] = {}; for (var m = 1; m <= 6; m++) dpCells(k, m).forEach(function (q) { var kk = dpKey(q); if (DPL[k][kk] == null) DPL[k][kk] = m; }); }
  return DPL[k][dpKey(c)] || 6;
}
function dpPoly(g, pts, fill, o) {
  return el("polygon", { points: pts.map(function (p) { return p[0].toFixed(1) + "," + p[1].toFixed(1); }).join(" "), fill: fill, stroke: o.stroke || "#fff", "stroke-width": o.sw, "stroke-linejoin": "round", "stroke-dasharray": o.dash || null }, g);
}
function dpPicture(g, k, spec, box, nExt, o) {   /* spec: [{c, st: old|new|ghost, fresh, fi}]; the layout comes from picture nExt, so a picture never shifts while it grows. o.enter = the moment the board opened (the dots pop in one by one) */
  o = o || {};
  var i, it, grpEl;
  if (k === "cube") {
    var s = Math.min(box.w / (2 * nExt * 0.866), box.h / (2 * nExt)), ox = box.x + box.w / 2, oy = box.y + box.h / 2, occ = {}, sw = Math.max(1, s * 0.07);
    var P = function (X, Y, Z) { return [ox + (X - Y) * 0.866 * s, oy + (X + Y) * 0.5 * s - Z * s]; };
    spec.forEach(function (q) { occ[dpKey(q.c)] = 1; });
    spec.slice().sort(function (a, b) { return (a.c[0] + a.c[1] + a.c[2]) - (b.c[0] + b.c[1] + b.c[2]); }).forEach(function (q) {
      var x = q.c[0], y = q.c[1], z = q.c[2], ghost = q.st === "ghost", col = MARBLE[dpLayer("cube", q.c) - 1];
      var cT = mixHex(col, "#ffffff", 0.3), cY = col, cX = mixHex(col, "#000000", 0.22);
      var fo = ghost ? { stroke: DP.ghost, sw: 2.5, dash: "5 4" } : { sw: sw }, fa = q.fresh ? animD(o.at, Math.min(q.fi * 8, 600), 500) : null;
      grpEl = grp(g, fa ? { class: "np-pop", style: fa } : {});
      if (!occ[dpKey([x, y, z + 1])]) dpPoly(grpEl, [P(x, y, z + 1), P(x + 1, y, z + 1), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], ghost ? "none" : cT, fo);
      if (!occ[dpKey([x + 1, y, z])]) dpPoly(grpEl, [P(x + 1, y, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x + 1, y, z + 1)], ghost ? "none" : cX, fo);
      if (!occ[dpKey([x, y + 1, z])]) dpPoly(grpEl, [P(x, y + 1, z), P(x + 1, y + 1, z), P(x + 1, y + 1, z + 1), P(x, y + 1, z + 1)], ghost ? "none" : cY, fo);
    });
    return;
  }
  var tg = dpCells(k, nExt), x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  tg.forEach(function (c) { x0 = Math.min(x0, c[0]); x1 = Math.max(x1, c[0]); y0 = Math.min(y0, c[1]); y1 = Math.max(y1, c[1]); });
  var wu = x1 - x0 + 1, hu = y1 - y0 + 1, pitch = Math.min(box.w / wu, box.h / hu, o.maxp || 50), r = pitch * 0.4;
  var bx = box.x + (box.w - wu * pitch) / 2, by = box.y + (box.h - hu * pitch) / 2;
  for (i = 0; i < spec.length; i++) {
    it = spec[i]; var cx = bx + (it.c[0] - x0 + 0.5) * pitch, cy = by + (it.c[1] - y0 + 0.5) * pitch;
    if (it.st === "ghost") { el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: DP.ghost, "stroke-width": 4, "stroke-dasharray": "7 6" }, g); continue; }
    var col = MARBLE[dpLayer(k, it.c) - 1], fd = it.fresh ? Math.min(it.fi * 45, 600) : 0;
    var fa2 = it.fresh ? animD(o.at, fd, 520) : (o.enter ? animD(o.enter, (o.eDelay || 0) + Math.min(i * 28, 400), 460) : null);
    marble(g, cx, cy, r, col, fa2 ? { cls: "np-pop", style: fa2 } : null);
    if (it.fresh) {   /* a ring bursts once from every new marble, then it is gone */
      var ra = animD(o.at, fd + 120, 800);
      if (ra) el("circle", { cx: cx, cy: cy, r: r, fill: "none", stroke: col, "stroke-width": 3, opacity: 0, class: "np-ring", style: ra + ";animation-fill-mode:forwards" }, g);
    }
  }
}
function dpSpecN(r, n) { return dpCells(r.k, n).map(function (c) { return { c: c, st: "old" }; }); }
function dpSpec(r, w) {   /* the building area: picture 5 (old) + the cells added so far (new) [+ the missing ones as rings] */
  if (w.n !== 6) return dpSpecN(r, w.n);
  var out = r.base.map(function (c) { return { c: c, st: "old" }; }), i;
  for (i = 0; i < r.add.length; i++) {
    if (i < w.added) out.push({ c: r.add[i], st: "new", fresh: i >= w.from, fi: i - w.from });
    else if (w.gaps) out.push({ c: r.add[i], st: "ghost" });
  }
  return out;
}
function dpPlaced(r, w) { return w.n === 6 ? r.base.length + w.added : dpCells(r.k, w.n).length; }

/* ---- actions ---- */
function dpAdd(layer) {
  var r = roundOf(), w = S.w, i, to = 0, e = r.ends;
  if (w.n !== 6) { softMiss(tr("mSet6")); return; }
  if (w.added >= r.add.length) return;
  if (layer) { for (i = 0; i < e.length; i++) if (e[i] > w.added) { to = e[i]; break; } } else to = w.added + 1;
  w.hist.push(w.added); w.from = w.added; w.at = now(); w.gaps = false; var was = w.added; w.added = to; sfx.pop();
  say(tr(layer ? "mLayer" : "mDots", { n: r.base.length + w.added, a: to - was, u: tr(r.u) }));
}
function dpUndo() { var w = S.w; if (!w.hist.length) return; w.added = w.hist.pop(); w.from = w.added; w.gaps = false; sfx.tick(); }
function dpPic(d) { var w = S.w; w.n = clampN(w.n + d, 1, 6); w.gaps = false; sfx.tick(); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { n: 6, added: 0, from: 0, at: 0, hist: [], gaps: false, t0: now() }; },
  task: function (r, id) { return id === "pickP" ? tr("tPick", { u: tr(r.u) }) : tr("tBuild"); },
  say: function (r, id) { return id === "pickP" ? tr("sayPick") : tr("sayBuild", { u: tr(r.u) }); },
  ready: function (r, id, w) { return w.n === 6 && w.added >= 1; },
  judge: function (r, id, w) { var miss = r.add.length - w.added; if (miss <= 0) return null; w.gaps = true; return { k: miss }; },
  reveal: function (r, id, w) { w.n = 6; w.added = r.add.length; w.from = 0; w.gaps = false; },
  pick: function (r) { return { opts: r.opts.map(String), ans: String(r.total) }; },
  truth: function (r) { return String(r.total); },
  msg: function (r, id, kind, j) {
    var u = tr(r.u);
    if (id === "pickP") return kind === "right" ? tr("rPick", { n: r.total, u: u }) : kind === "ans" ? tr("ansPick") : tr("missPick");
    return kind === "right" ? tr("rBuild", { n: r.total, u: u }) : kind === "ans" ? tr("ansBuild") : tr("missBuild", { k: j ? j.k : 0, u: u });
  },
  hints: function (r) { return [tr("hOri"), tr("hStr", { d: r.d45, u: tr(r.u) }), tr("hSpec")]; },
  working: function (r) { return [tr(r.wk), tr("wSame")]; },
  snap: function (r, w) { return { sequence: r.k, pictureNo: w.n, dots: dpPlaced(r, w), cardIndex: S.i }; },
  solve: function (r, id, w) { w.n = 6; w.added = r.add.length; w.from = 0; w.gaps = false; },
  wrong: function (r, id, w) { if (r.add.length > 1) { w.n = 6; w.added = 1; w.from = 0; } },
  introArt: function (g, x, y, w, h) { dpPicture(g, "tri", dpSpecN({ k: "tri" }, 6), { x: x + 40, y: y + 20, w: w - 80, h: h - 40 }, 6, {}); },
  pointer: function () {},
  geo: function () { var r = roundOf(), w = S.w; return { n: w.n, added: w.added, addN: r.add.length }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = id === "pickP", blocks = r.k === "cube", i;
    var PW = 590, px = bw - 44 - PW, lw = (pk ? bw : px - 20) - 44;
    if (pk) {   /* pictures 1 to 5, and the empty slot for picture 6 */
      txt(g, tr(r.name), 56, 72, { size: "label", fill: C.brand, maxw: bw - 112 });
      var sw = (bw - 88) / 6, sy = 90, sh = bh - sy - 34;
      for (i = 1; i <= 6; i++) {
        var sx = 44 + (i - 1) * sw;
        el("rect", { x: sx + 4, y: sy, width: sw - 8, height: sh, rx: 16, fill: i < 6 ? "#fff" : "none", stroke: i < 6 ? C.hair : C.purple, "stroke-width": 3, "stroke-dasharray": i < 6 ? null : "10 8" }, g);
        if (i < 6) dpPicture(g, r.k, dpSpecN(r, i), { x: sx + 14, y: sy + 10, w: sw - 28, h: sh - 64 }, 5, { maxp: 36, enter: w.t0, eDelay: (i - 1) * 110 });
        else txt(g, "?", sx + sw / 2, sy + (sh - 40) / 2 + 40, { size: "hero", anchor: "middle", fill: C.purple });
        txt(g, String(i), sx + sw / 2, sy + sh - 14, { size: "label", anchor: "middle", fill: C.inkSoft });
      }
      return;
    }
    /* the strip: pictures 1 to 5 */
    var s5 = lw / 5;
    for (i = 1; i <= 5; i++) {
      var tx = 44 + (i - 1) * s5;
      el("rect", { x: tx + 4, y: 40, width: s5 - 8, height: 124, rx: 14, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      dpPicture(g, r.k, dpSpecN(r, i), { x: tx + 12, y: 46, w: s5 - 24, h: 76 }, 5, { maxp: 26 });
      txt(g, String(i), tx + s5 / 2, 154, { size: "label", anchor: "middle", fill: C.inkSoft });
    }
    /* the building area */
    var ay = 176, ah = bh - 34 - ay, box = { x: 58, y: ay + 12, w: lw - 28, h: ah - 24 };
    el("rect", { x: 44, y: ay, width: lw, height: ah, rx: 14, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    dpPicture(g, r.k, dpSpec(r, w), box, 6, { at: w.at, maxp: 50 });
    /* the panel */
    txt(g, tr(r.name), px, 72, { size: "label", fill: C.brand, maxw: PW });
    var full = w.added >= r.add.length, off = S.closed;
    stepper(g, "pic", px, 84, PW, 104, tr("pic", { n: w.n }), function () { dpPic(-1); }, function () { dpPic(1); }, { off: off, minusOff: w.n <= 1, plusOff: w.n >= 6 });
    bbtn(g, "dots", "add dots", px, 200, 290, 104, tr(blocks ? "addBlock" : "addDots"), function () { dpAdd(false); }, { kind: "primary", size: "prompt", disabled: off || (w.n === 6 && full) });
    bbtn(g, "layer", "add layer", px + 300, 200, 290, 104, tr("addLayer"), function () { dpAdd(true); }, { kind: "primary", size: "prompt", disabled: off || (w.n === 6 && full) });
    var n = dpPlaced(r, w), nOld = w.n === 6 ? r.base.length : n, nNew = w.n === 6 ? w.added : 0;
    el("rect", { x: px, y: 316, width: 380, height: 104, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, tr(blocks ? "cntB" : "cnt", { n: n }), px + 24, 316 + 48, { size: "prompt", fill: C.ink, maxw: 332 });
    var r1 = tr("oldW", { a: nOld }), x2 = px + 24 + measure(r1, T.micro) + 22;
    txt(g, r1, px + 24, 316 + 90, { size: "micro", fill: C.inkSoft });
    if (nNew) txt(g, tr("newW", { b: nNew }), x2, 316 + 90, { size: "micro", fill: DP.nwInk });
    bbtn(g, "undo", "undo", px + 390, 316, 200, 104, tr("undo"), dpUndo, { kind: "ghost", size: "prompt", disabled: off || !w.hist.length });
  },
  pillKeys: { sayPick: 0, sayBuild: { u: "blocks" }, mSet6: 0, mDots: { n: 216, u: "blocks" }, mLayer: { a: 91, u: "blocks" }, rPick: { n: 216, u: "blocks" }, rBuild: { n: 216, u: "blocks" },
    missPick: 0, missBuild: { k: 91, u: "blocks" }, ansPick: 0, ansBuild: 0, hOri: 0, hStr: { d: 91, u: "blocks" }, hSpec: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "dot_picture_builder" });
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
