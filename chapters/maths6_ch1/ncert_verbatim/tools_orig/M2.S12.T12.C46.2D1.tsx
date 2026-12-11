// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch1_viral_newtools/class6_ch1_diamond_dot_builder.html ("Diamond Dot Builder", M2.S13.T13.C48.2D1; the HTML's own id was class6_ch1_diamond_dot_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S13.T13.C48.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Diamond Dot Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Diamond Dot Builder"></svg>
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
/* Diamond Dot Builder · M2.S13.T13.C48.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 1 Patterns in Mathematics.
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
var TOOL_ID = "M2.S13.T13.C48.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Diamond Dot Builder
// KEY: diamond_dot_builder
// PICS: hero_diamond

/* NCERT Ganita Prakash Grade 6 ch 1, "Up and then down: another way to get squares" (slot M2.S13.T13.C48.2D1).
   Learning object: a diamond of dots (rows 1, 2, .. n, .. 2, 1) is an n x n grid seen along its diagonals, so the up-and-down sum is n x n.
   Geometry: dot (a, b) of the n x n grid sits in row a + b of the diamond; the grid is turned 45 degrees (the tween helper) to become the diamond. */
Object.assign(STR, {
  title: ["Diamond Dot Builder", "बिंदुओं का हीरा", "બિંદુઓનો હીરો"],
  blurb: ["Build a diamond of dots. Tilt it into a square.", "बिंदुओं का हीरा बनाओ। उसे वर्ग में झुकाओ।", "બિંદુઓનો હીરો બનાવો. તેને ચોરસમાં નમાવો."],
  finishTitle: ["Up and down gives square numbers", "ऊपर-नीचे जोड़ने से वर्ग संख्याएँ", "ઉપર-નીચે ઉમેરવાથી ચોરસ સંખ્યાઓ"],
  tBuild: ["Build the diamond up to {n} and back down. Tap each row.", "{n} तक और वापस नीचे हीरा बनाओ। हर पंक्ति दबाओ।", "{n} સુધી અને પાછા નીચે હીરો બનાવો. દરેક હરોળ ટેપ કરો."],
  tSet: ["Set n to {n}. Read the rows of dots.", "n को {n} करो। बिंदुओं की पंक्तियाँ पढ़ो।", "n ને {n} કરો. બિંદુઓની હરોળો વાંચો."],
  tGrid: ["Guess the total first. Then press Show Grid.", "पहले कुल का अनुमान लगाओ। फिर ग्रिड दिखाओ दबाओ।", "પહેલાં કુલનો અંદાજ લગાવો. પછી ગ્રિડ બતાવો દબાવો."],
  tTotal: ["Type the total number of dots.", "कुल बिंदुओं की संख्या लिखो।", "કુલ બિંદુઓની સંખ્યા લખો."],
  tMid: ["Imagine the diamond up to 100. How many dots in the middle row?", "100 तक का हीरा सोचो। बीच की पंक्ति में कितने बिंदु?", "100 સુધીનો હીરો કલ્પો. વચ્ચેની હરોળમાં કેટલા બિંદુ?"],
  tTotal100: ["Imagine it up to 100 and back down. Type the total.", "100 तक और वापस नीचे सोचो। कुल लिखो।", "100 સુધી અને પાછા નીચે કલ્પો. કુલ લખો."],
  showGrid: ["Show Grid", "ग्रिड दिखाओ", "ગ્રિડ બતાવો"], showDiamond: ["Show Diamond", "हीरा दिखाओ", "હીરો બતાવો"],
  rowsOf: ["Rows: {a} of {b}", "पंक्तियाँ: {b} में से {a}", "હરોળ: {b} માંથી {a}"], rowsN: ["{r} rows", "{r} पंक्तियाँ", "{r} હરોળ"],
  sideW: ["side {n}", "भुजा {n}", "બાજુ {n}"], rowHas: ["Row {r}: {c}", "पंक्ति {r}: {c}", "હરોળ {r}: {c}"], imagine: ["Imagine it bigger", "और बड़ा सोचो", "મોટું કલ્પો"],
  sBuild: ["Tap a row to add it.", "पंक्ति दबाकर जोड़ो।", "હરોળ ટેપ કરીને ઉમેરો."],
  sFull: ["All rows are in. Press Check.", "सब पंक्तियाँ आ गईं। जाँचें दबाओ।", "બધી હરોળ આવી ગઈ. તપાસો દબાવો."],
  sSet: ["Press + or − to set n.", "n चुनने के लिए + या − दबाओ।", "n પસંદ કરવા + કે − દબાવો."],
  sGotN: ["n is {n}. Press Check.", "n = {n} है। जाँचें दबाओ।", "n = {n} છે. તપાસો દબાવો."],
  sGrid: ["Guess, then press Show Grid.", "अनुमान लगाओ, फिर ग्रिड दिखाओ।", "અંદાજ લગાવો, પછી ગ્રિડ બતાવો."],
  sTilt: ["The rows are now diagonals. Press Check.", "पंक्तियाँ अब तिरछी हैं। जाँचें दबाओ।", "હરોળો હવે ત્રાંસી છે. તપાસો દબાવો."],
  sTotal: ["Use the keys to type the total.", "कुल लिखने को अंक दबाओ।", "કુલ લખવા અંકો દબાવો."],
  sMid: ["Think of the row in the middle.", "बीच की पंक्ति के बारे में सोचो।", "વચ્ચેની હરોળ વિશે વિચારો."],
  rBuild: ["The diamond is complete!", "हीरा पूरा बन गया!", "હીરો પૂરો બની ગયો!"],
  rSet: ["Yes, n is {n}. The rows are shown.", "हाँ, n = {n}। पंक्तियाँ दिख रही हैं।", "હા, n = {n}. હરોળો દેખાય છે."],
  rGrid: ["The diamond became a square grid!", "हीरा वर्ग ग्रिड बन गया!", "હીરો ચોરસ ગ્રિડ બની ગયો!"],
  rTotal: ["Yes! {n} × {n} = {t}.", "हाँ! {n} × {n} = {t}।", "હા! {n} × {n} = {t}."],
  rMid: ["Right! The middle row has {n} dots.", "सही! बीच की पंक्ति में {n} बिंदु हैं।", "સાચું! વચ્ચેની હરોળમાં {n} બિંદુ છે."],
  mBuild: ["Row {r} is left out. See the sum.", "पंक्ति {r} छूट गई। योग देखो।", "હરોળ {r} રહી ગઈ. સરવાળો જુઓ."],
  mDouble: ["{v} doubles the up-sum. Side is {n}.", "{v} ऊपर के योग का दुगना है। भुजा {n}।", "{v} ઉપરના સરવાળાથી બમણું છે. બાજુ {n}."],
  mTotal: ["Not {v}. The grid side is {n}.", "{v} नहीं। ग्रिड की भुजा {n} है।", "{v} નથી. ગ્રિડની બાજુ {n} છે."],
  mMid: ["Not that. Think of the middle row.", "ऐसा नहीं। बीच की पंक्ति सोचो।", "એમ નહીં. વચ્ચેની હરોળ વિચારો."],
  aBuild: ["All the rows are now added.", "सब पंक्तियाँ जोड़ दी गई हैं।", "બધી હરોળ ઉમેરી દીધી છે."],
  aTotal: ["The total is {t}: {n} × {n}.", "कुल {t} है: {n} × {n}।", "કુલ {t} છે: {n} × {n}."],
  aMid: ["The middle row has {n} dots.", "बीच की पंक्ति में {n} बिंदु हैं।", "વચ્ચેની હરોળમાં {n} બિંદુ છે."],
  hB1: ["Look at the ghost rows. Tap one.", "धुंधली पंक्तियाँ देखो। एक दबाओ।", "ઝાંખી હરોળો જુઓ. એક ટેપ કરો."],
  hB2: ["Go 1, 2, … up to {n}, then back down.", "1, 2, … {n} तक जाओ, फिर नीचे आओ।", "1, 2, … {n} સુધી જાઓ, પછી નીચે આવો."],
  hB3: ["A grey gap in the sum is a missing row.", "योग में खाली जगह = छूटी पंक्ति।", "સરવાળામાં ખાલી જગ્યા = રહી ગયેલી હરોળ."],
  hS1: ["Look at the number beside the stepper.", "स्टेपर के पास की संख्या देखो।", "સ્ટેપર પાસેની સંખ્યા જુઓ."],
  hS2: ["Press + until n shows {n}.", "n = {n} दिखे तब तक + दबाओ।", "n = {n} દેખાય ત્યાં સુધી + દબાવો."],
  hS3: ["{n} rows go up, then {m} come down.", "{n} पंक्तियाँ ऊपर, फिर {m} नीचे।", "{n} હરોળ ઉપર, પછી {m} નીચે."],
  hP1: ["How many dots are in the middle row?", "बीच की पंक्ति में कितने बिंदु हैं?", "વચ્ચેની હરોળમાં કેટલા બિંદુ છે?"],
  hP2: ["Middle row: {n}. The grid is {n} by {n}.", "बीच की पंक्ति {n}। ग्रिड {n} गुणा {n}।", "વચ્ચેની હરોળ {n}. ગ્રિડ {n} બાય {n}."],
  hP3: ["Multiply {n} by itself.", "{n} को {n} से गुणा करो।", "{n} ને {n} વડે ગુણો."],
  hM1: ["Count up: 1, 2, 3, … Where does it stop?", "गिनो: 1, 2, 3, … कहाँ रुकता है?", "ગણો: 1, 2, 3, … ક્યાં અટકે છે?"],
  hM2: ["Row 1 has 1 dot. Row 2 has 2 dots.", "पंक्ति 1 में 1 बिंदु। पंक्ति 2 में 2।", "હરોળ 1 માં 1 બિંદુ. હરોળ 2 માં 2."],
  hM3: ["Row {n} has {n} dots. That is the middle.", "पंक्ति {n} में {n} बिंदु। यही बीच है।", "હરોળ {n} માં {n} બિંદુ. એ જ વચ્ચે છે."],
  wSum: ["The rows add up: {s}", "पंक्तियों का योग: {s}", "હરોળોનો સરવાળો: {s}"],
  wMid: ["The middle row has {n} dots.", "बीच की पंक्ति में {n} बिंदु हैं।", "વચ્ચેની હરોળમાં {n} બિંદુ છે."],
  wGrid: ["The diamond is an {n} by {n} grid seen along its diagonals.", "हीरा {n} गुणा {n} का ग्रिड है, जिसे तिरछा देखा गया है।", "હીરો {n} બાય {n} ગ્રિડ છે, જેને ત્રાંસો જોયો છે."],
  wMul: ["{n} × {n} = {t}", "{n} × {n} = {t}", "{n} × {n} = {t}"]
});

var RR = [
  { n: 2, steps: ["build", "grid", "total"] },
  { n: 3, steps: ["build", "grid", "total"] },
  { n: 4, steps: ["build", "grid", "total"] },
  { n: 7, steps: ["setn", "grid", "total"] },
  { n: 10, steps: ["setn", "grid", "total"] },
  { n: 100, imag: true, steps: ["pickMid", "total"] }
];
var TILT_MS = 1000, SQ2 = Math.SQRT2, SUMGAP = 12;
var DG = { cx: 0, cy: 0, rh: 40, n: 1 };
function rowCount(n, k) { return n - Math.abs(n - 1 - k); }                       /* dots in row k (0 = top) of the diamond of n */
function totalOf(n) { var t = 0, k; for (k = 0; k < 2 * n - 1; k++) t += rowCount(n, k); return t; }   /* counted row by row */
function rowSumItems(n) { var o = [], k; for (k = 0; k < 2 * n - 1; k++) o.push(String(rowCount(n, k))); return o; }
function dotXY(a, b, n, s, th, cx, cy) {   /* the n x n grid turned by th degrees about its centre: th = 45 is the diamond, th = 0 the plain grid */
  var x0 = (a - (n - 1) / 2) * s, y0 = (b - (n - 1) / 2) * s, c = Math.cos(th * D2R), sn = Math.sin(th * D2R);
  return [cx + x0 * c - y0 * sn, cy + x0 * sn + y0 * c];
}
function theta(w) { var t = w.tilt; if (!t) return 45; if (!t.t0) return t.to; return t.from + (t.to - t.from) * ease((now() - t.t0) / TILT_MS); }
function tiltTo(w, grid) { w.grid = grid; w.tilt = { t0: now(), from: grid ? 45 : 0, to: grid ? 0 : 45 }; tween(TILT_MS); }
function filledN(w) { return w.rows ? w.rows.filter(Boolean).length : 0; }
function toggleRow(k) {
  var w = S.w; if (!w.rows || S.closed) return;
  w.rows[k] = !w.rows[k]; if (w.rows[k]) { w.pk = k; w.pat = now(); sfx.pop(); } else sfx.tick();
  say(filledN(w) === w.rows.length ? tr("sFull") : tr("sBuild"));
}
function setN(d) { var w = S.w, r = roundOf(); w.n = clampN(w.n + d, 1, 10); sfx.tick(); say(w.n === r.n ? tr("sGotN", { n: r.n }) : tr("sSet")); }
function toggleGrid() { var w = S.w; if (animating()) return; tiltTo(w, !w.grid); sfx.fold(); say(w.grid ? tr("sTilt") : tr("sGrid")); }
function keyDigit(d) { var w = S.w; if (S.closed || w.typ.length >= 5) return; w.typ = (w.typ === "0" ? "" : w.typ) + d; sfx.tick(); }
function sumItems(r, w, id) {   /* the sum written beside the diamond, as coloured tokens */
  var parts = [], items = [], k, closed = S.closed;
  if (id === "build") for (k = 0; k < w.rows.length; k++) parts.push(w.rows[k] ? { t: String(rowCount(w.n, k)), col: C.ink } : { t: "?", col: w.marked ? C.coral : C.inkSoft });
  else if (r.imag) [1, 2, "…", r.n, "…", 2, 1].forEach(function (v) { parts.push({ t: String(v), col: C.ink }); });
  else rowSumItems(w.n).forEach(function (v) { parts.push({ t: v, col: C.ink }); });
  parts.forEach(function (p, i) { if (i) items.push({ t: "+", col: C.inkSoft }); items.push(p); });
  if (id === "grid" || id === "total" || id === "pickMid") { items.push({ t: "=", col: C.inkSoft }); items.push({ t: closed ? String(totalOf(r.n)) : "?", col: closed ? C.good : C.inkSoft }); }
  return items;
}
function flowItems(items, w, fs) {
  var lines = [[]], cur = 0;
  items.forEach(function (it) {
    it.w = measure(it.t, fs); var need = (cur ? SUMGAP : 0) + it.w;
    if (cur && cur + need > w) { lines.push([]); cur = 0; need = it.w; }
    it.x = cur ? cur + SUMGAP : 0; cur += need; lines[lines.length - 1].push(it);
  });
  return lines;
}
function sumBlock(g, items, x, y, w) {   /* the biggest size that keeps the sum to two lines; returns the y under it */
  var sizes = ["speech", "prompt", "label"], size, lines, si;
  for (si = 0; si < sizes.length; si++) { size = sizes[si]; lines = flowItems(items, w, T[size]); if (lines.length <= 2) break; }
  var fs = T[size], lh = Math.round(fs * 1.3);
  lines.forEach(function (ln, li) { ln.forEach(function (it) { txt(g, it.t, x + it.x, y + fs * 0.8 + li * lh, { size: size, fill: it.col }); }); });
  return y + lines.length * lh;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var build = r.steps[0] === "build";
    return { n: build ? r.n : r.imag ? 10 : 1, rows: build ? Array.apply(null, Array(2 * r.n - 1)).map(function () { return false; }) : null, marked: false, miss: false,
      grid: false, tilt: { t0: 0, from: 45, to: 45 }, typ: "", h: 0, pk: -1, pat: 0 };
  },
  task: function (r, id) {
    if (id === "build") return tr("tBuild", { n: r.n });
    if (id === "setn") return tr("tSet", { n: r.n });
    if (id === "grid") return tr("tGrid");
    if (id === "pickMid") return tr("tMid");
    return r.imag ? tr("tTotal100") : tr("tTotal");
  },
  say: function (r, id) { return id === "build" ? tr("sBuild") : id === "setn" ? tr("sSet") : id === "grid" ? tr("sGrid") : id === "pickMid" ? tr("sMid") : tr("sTotal"); },
  ready: function (r, id, w) {
    if (id === "build") return filledN(w) > 0;
    if (id === "setn") return w.n === r.n;
    if (id === "grid") return !!w.grid && now() - (w.tilt.t0 || 0) >= TILT_MS;
    return w.typ.length > 0;
  },
  judge: function (r, id, w) {
    if (id === "build") {
      var miss = []; w.rows.forEach(function (v, k) { if (!v) miss.push(k); });
      if (!miss.length) return null; w.marked = true; return { kind: "rows", first: miss[0] + 1 };
    }
    if (id === "total") {
      var v = Number(w.typ), t = totalOf(r.n);
      if (v === t) return null; w.miss = true; return { kind: v === r.n * (r.n + 1) ? "double" : "other", v: v };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") { w.rows = w.rows.map(function () { return true; }); w.marked = false; }
    if (id === "setn") w.n = r.n;
    if (id === "grid") { w.grid = true; w.tilt = { t0: 0, from: 45, to: 0 }; }
    if (id === "total") { w.typ = String(totalOf(r.n)); w.miss = true; }
  },
  onStep: function (r, id, w) { if (id === "total" && r.imag && !w.grid) { w.grid = true; w.tilt = { t0: 0, from: 45, to: 0 }; } },   /* the imagined card arrives already tilted (the child tilted a real one in cards 1-5) */
  onHint: function (r, id, w, rung) { w.h = Math.max(w.h, rung + 1); },
  pick: function (r) { return { opts: [String(r.n / 10), String(r.n * 2), String(r.n)], ans: String(r.n) }; },
  truth: function (r) { return String(totalOf(r.n)); },
  msg: function (r, id, kind, j) {
    var n = r.n, t = totalOf(n);
    if (id === "build") return kind === "right" ? tr("rBuild") : kind === "ans" ? tr("aBuild") : tr("mBuild", { r: j ? j.first : 1 });
    if (id === "setn") return kind === "ans" ? tr("rSet", { n: n }) : tr("rSet", { n: n });
    if (id === "grid") return tr("rGrid");
    if (id === "pickMid") return kind === "right" ? tr("rMid", { n: n }) : kind === "ans" ? tr("aMid", { n: n }) : tr("mMid");
    if (kind === "right") return tr("rTotal", { n: n, t: t });
    if (kind === "ans") return tr("aTotal", { n: n, t: t });
    return tr(j && j.kind === "double" ? "mDouble" : "mTotal", { v: j ? j.v : 0, n: n });
  },
  hints: function (r, id) {
    var n = r.n;
    if (id === "build") return [tr("hB1"), tr("hB2", { n: n }), tr("hB3")];
    if (id === "setn") return [tr("hS1"), tr("hS2", { n: n }), tr("hS3", { n: n, m: n - 1 })];
    if (id === "pickMid") return [tr("hM1"), tr("hM2"), tr("hM3", { n: n })];
    return [tr("hP1"), tr("hP2", { n: n }), tr("hP3", { n: n })];
  },
  working: function (r) {
    var n = r.n, t = totalOf(n), s = (r.imag || n > 5 ? "1 + 2 + … + " + n + " + … + 2 + 1" : rowSumItems(n).join(" + ")) + " = " + t;
    return [tr("wSum", { s: s }), tr("wMid", { n: n }), tr("wGrid", { n: n }), tr("wMul", { n: n, t: t })];
  },
  snap: function (r, w, id) { return { n: w.n, rowsFilled: filledN(w), gridShown: !!w.grid, typedTotal: w.typ === "" ? null : Number(w.typ), cardIndex: S.i }; },
  solve: function (r, id, w) {
    if (id === "build") { w.rows = w.rows.map(function () { return true; }); w.marked = false; }
    if (id === "setn") w.n = r.n;
    if (id === "grid") { w.grid = true; w.tilt = { t0: 0, from: 45, to: 0 }; }
    if (id === "total") w.typ = String(totalOf(r.n));
  },
  wrong: function (r, id, w) {
    if (id === "build") w.rows = w.rows.map(function (v, k, arr) { return k !== arr.length - 1; });
    if (id === "total") w.typ = String(r.n * (r.n + 1));
  },
  pointer: function (kind, x, y, name, moved) {   /* a tap on a row of the diamond adds / removes that row */
    var w = S.w;
    if (kind !== "up" || moved || name !== "" || stepId() !== "build" || !w.rows) return;
    var k = Math.round((y - DG.cy) / DG.rh + (w.n - 1));
    if (k < 0 || k > 2 * w.n - 2 || Math.abs(y - (DG.cy + (k - (w.n - 1)) * DG.rh)) > DG.rh * 0.55 || x > 520) return;
    toggleRow(k);
  },
  geo: function () { var w = S.w, rows = [], k; for (k = 0; k < 2 * w.n - 1; k++) rows.push([DG.cx, DG.cy + (k - (w.n - 1)) * DG.rh]); return { rows: rows, cx: DG.cx, cy: DG.cy, n: w.n, filled: filledN(w), typ: w.typ, grid: w.grid }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), n = w.n, build = id === "build", a, b, k;
    var lx = 44, lw = 456, ty = 50, by = bh - 44, rx0 = 556, rw = bw - 44 - rx0;
    if (S.closed && !w.grid) tiltTo(w, true);   /* a solved card ends as the n x n grid */
    var th = theta(w), RAD = Math.min((lw - 70) / 2, (by - ty) / 2) - 20 - (r.imag ? 34 : 0);
    var cx = lx + 22 + (lw - 70) / 2, cy = (ty + by) / 2 - (r.imag ? 12 : 0);
    var s0 = n > 1 ? Math.min(RAD * SQ2 / (n - 1), 120) : 120, cs = Math.cos(th * D2R) + Math.sin(th * D2R), G0 = Math.min(RAD, 138), G = G0 + (RAD - G0) * clampN(th / 45, 0, 1);
    var s = n > 1 ? Math.min(s0 * SQ2 / cs, 2 * G / ((n - 1) * cs)) : s0, dr = clampN(s * 0.3, 8.5, 30);   /* the grid is drawn a little larger than the diamond so it fills the room the corners left empty */
    DG = { cx: cx, cy: cy, rh: s / SQ2, n: n };
    /* ---- the dots ---- */
    if (r.imag) {
      var oc = [[-0.9, -0.9], [n - 0.1, -0.9], [n - 0.1, n - 0.1], [-0.9, n - 0.1]].map(function (p) { return dotXY(p[0], p[1], n, s, th, cx, cy); });
      el("path", { d: pathOf(oc), fill: "none", stroke: C.accentLight, "stroke-width": 4, "stroke-dasharray": "10 10", "stroke-linejoin": "round" }, g);
    }
    for (a = 0; a < n; a++) for (b = 0; b < n; b++) {
      k = a + b; var p = dotXY(a, b, n, s, th, cx, cy);
      if (!build || w.rows[k]) { var pop = build && k === w.pk ? animD(w.pat, a * 28, 450) : null; marble(g, p[0], p[1], dr, MARBLE[k % 6], pop ? { cls: "np-pop", style: pop } : null); }
      else el("circle", { cx: p[0], cy: p[1], r: dr, fill: "none", stroke: w.marked ? C.coral : "#B8C4D4", "stroke-width": 3, "stroke-dasharray": "4 6" }, g);
    }
    var showMid = !build && (w.h >= 1 || S.closed || (r.imag && id === "total")), showSide = !build && (w.h >= 2 || w.miss || S.closed || (r.imag && id === "total" && w.h >= 1));
    if (showMid) {
      for (a = 0; a < n; a++) { var q = dotXY(a, n - 1 - a, n, s, th, cx, cy); el("circle", { cx: q[0], cy: q[1], r: dr + 6, fill: "none", stroke: C.coral, "stroke-width": 4 }, g); }
      var e = dotXY(n - 1, 0, n, s, th, cx, cy), cw = measure(String(r.n), T.micro) + 34;
      chip(g, e[0] + dr + 10 + cw / 2, e[1], String(r.n), { size: "micro", stroke: C.coral, ink: C.coralDark });
    }
    if (showSide && th < 8) {
      var half = (n - 1) * s / 2 + dr + 8;
      gline(g, [cx - half, cy - half - 8], [cx + half, cy - half - 8], C.coral, 4); gline(g, [cx - half - 8, cy - half], [cx - half - 8, cy + half], C.coral, 4);
      chip(g, cx, cy - half - 40, String(r.n), { size: "micro", stroke: C.coral, ink: C.coralDark }); chip(g, cx - half - 44, cy, String(r.n), { size: "micro", stroke: C.coral, ink: C.coralDark });
    }
    if (r.imag) chip(g, cx, by - 8, tr("imagine"), { size: "micro", fill: C.accentPale, stroke: C.accentLight, ink: C.accentDark });
    /* ---- the sum, and the controls beside the diamond ---- */
    var sy = sumBlock(g, sumItems(r, w, id), rx0, ty - 6, rw), y1 = Math.max(sy + 18, 176), i;
    if (build) {
      var m = w.rows.length, gap = Math.min(12, (rw - m * 104) / Math.max(1, m - 1));
      for (i = 0; i < m; i++) {
        (function (kk) {
          var x = rx0 + kk * (104 + gap), on = w.rows[kk];
          bbtn(g, "row:" + kk, "row " + (kk + 1), x, y1, 104, 104, String(rowCount(n, kk)), function () { toggleRow(kk); }, { kind: on ? "good" : "ghost", size: "xl", sizes: ["xl"], disabled: S.closed, dim: false, r: 22 });
          if (w.marked && !on) el("rect", { x: x - 4, y: y1 - 4, width: 112, height: 112, rx: 26, fill: "none", stroke: C.coral, "stroke-width": 4, "stroke-dasharray": "8 6", "pointer-events": "none" }, g);
        })(i);
      }
      pill2(g, rx0, y1 + 104 + 24, 400, 60, tr("rowsOf", { a: filledN(w), b: m }), { size: "micro" });
    } else if (id === "setn") {
      stepper(g, "n", rx0, y1, 420, 104, "n = " + n, function () { setN(-1); }, function () { setN(1); }, { off: S.closed, minusOff: n <= 1, plusOff: n >= 10 });
      pill2(g, rx0, y1 + 104 + 24, 300, 60, tr("rowsN", { r: 2 * n - 1 }), { size: "micro" });
    } else if (id === "grid") {
      bbtn(g, "grid", "Show Grid", rx0, y1, 420, 104, tr(w.grid ? "showDiamond" : "showGrid"), toggleGrid, { kind: "primary", size: "prompt", disabled: S.closed || animating() });
      pill2(g, rx0 + 444, y1 + 22, 200, 60, "n = " + n, { size: "label" });
    } else if (id === "total") {
      var ky = Math.round(sy + 12 + Math.max(0, by - sy - 12 - 216) / 2), kx = rx0, dx = rx0 + 680, dw = rw - 680, ok = S.closed, bad = w.miss && !ok;
      for (i = 0; i < 10; i++) (function (d) {
        var col = d === 0 ? 4 : (d - 1) % 5, row = d === 0 ? 1 : Math.floor((d - 1) / 5);
        bbtn(g, "k" + d, "digit " + d, kx + col * 112, ky + row * 112, 104, 104, String(d), function () { keyDigit(d); }, { kind: "ghost", size: "xl", sizes: ["xl"], disabled: S.closed, r: 22 });
      })(i === 0 ? 0 : i);
      mkIconBtn(g, "kback", "backspace", kx + 5 * 112, ky, 104, 104, function (gg, x0, y0, col) {
        el("path", { d: "M" + (x0 - 24) + " " + y0 + " L" + (x0 - 6) + " " + (y0 - 17) + " H" + (x0 + 24) + " V" + (y0 + 17) + " H" + (x0 - 6) + " Z", fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linejoin": "round" }, gg);
        el("path", { d: "M" + (x0 + 2) + " " + (y0 - 7) + " L" + (x0 + 16) + " " + (y0 + 7) + " M" + (x0 + 16) + " " + (y0 - 7) + " L" + (x0 + 2) + " " + (y0 + 7), stroke: col, "stroke-width": 4.5, "stroke-linecap": "round" }, gg);
      }, null, function () { if (!S.closed) { S.w.typ = S.w.typ.slice(0, -1); sfx.tick(); } }, { kind: "ghost", disabled: S.closed, r: 22 });
      bbtn(g, "kclr", "clear", kx + 5 * 112, ky + 112, 104, 104, "C", function () { if (!S.closed) { S.w.typ = ""; sfx.tick(); } }, { kind: "ghost", size: "xl", sizes: ["xl"], disabled: S.closed, r: 22 });
      el("rect", { x: dx, y: ky, width: dw, height: 104, rx: 22, fill: "#fff", stroke: ok ? C.good : bad ? C.coral : C.accent, "stroke-width": 5 }, g);
      txt(g, w.typ === "" ? "?" : w.typ, dx + dw / 2, ky + 104 / 2 + 20, { anchor: "middle", fill: w.typ === "" ? C.inkSoft : ok ? C.goodDark : bad ? C.coralDark : C.ink, size: "xl", maxw: dw - 24, sizes: ["xl", "speech", "prompt"] });
      if (ok) pill2(g, dx, ky + 112, dw, 104, r.n + " × " + r.n, { size: "label", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
      else if (w.miss) pill2(g, dx, ky + 112, dw, 104, tr("sideW", { n: r.n }), { size: "label", fill: "#fff", stroke: C.coral, ink: C.coralDark });
    } else if (id === "pickMid") {
      var yy = sy + 30;
      [1, 2, 3].forEach(function (rr) { txt(g, tr("rowHas", { r: rr, c: rr }), rx0, yy, { size: "micro", weight: REG, fill: C.ink }); yy += 46; });
      txt(g, "⋮", rx0 + 40, yy - 4, { size: "micro", weight: REG, fill: C.inkSoft }); yy += 40;
      txt(g, tr("rowHas", { r: r.n, c: "?" }), rx0, yy, { size: "micro", fill: C.coralDark });
    }
  },
  pillKeys: { sBuild: 0, sFull: 0, sSet: 0, sGotN: { n: 100 }, sGrid: 0, sTilt: 0, sTotal: 0, sMid: 0, rBuild: 0, rSet: { n: 10 }, rGrid: 0, rTotal: { n: 100, t: 10000 }, rMid: { n: 100 }, mBuild: { r: 19 }, mDouble: { v: 20100, n: 100 }, mTotal: { v: 20100, n: 100 }, mMid: 0, aBuild: 0, aTotal: { n: 100, t: 10000 }, aMid: { n: 100 },
    hB1: 0, hB2: { n: 10 }, hB3: 0, hS1: 0, hS2: { n: 10 }, hS3: { n: 10, m: 9 }, hP1: 0, hP2: { n: 100 }, hP3: { n: 100 }, hM1: 0, hM2: 0, hM3: { n: 100 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "diamond_dot_builder" });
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
