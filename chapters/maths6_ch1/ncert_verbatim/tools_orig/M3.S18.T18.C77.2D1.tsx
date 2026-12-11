// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch1_viral_newtools/class6_ch1_shape_count_table.html ("Shape Count Table", M3.S19.T19.C79.2D1; the HTML's own id was class6_ch1_shape_count_table).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S19.T19.C79.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Shape Count Table board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Shape Count Table"></svg>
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
/* Shape Count Table · M3.S19.T19.C79.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 1 Patterns in Mathematics.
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
var TOOL_ID = "M3.S19.T19.C79.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Shape Count Table
// KEY: shape_count_table
// PICS: hero_table

/* NCERT Ganita Prakash Grade 6 ch 1, "Shape Sequences Hide Number Sequences" (slot M3.S19.T19.C79.2D1, plan v82).
   Learning object: count ONE part of every shape in a shape sequence, fill the counts into a table, read the jumps, name the number sequence.
   Six cards = six rounds. Every round: 1 fill the table (tap a shape, the parts light up and a counter ticks; when the last part lights the count writes itself into that shape's column)
   -> 2 name the number sequence (a wrong name puts the counts beside Table 1) -> 3 pick the next count (the solved card shows how each count comes from the one before).
   Every shape is built in code from polar() / pairs / grids / recursion, and every count in the table is the length of the list of parts that was drawn. */
Object.assign(STR, {
  title: ["Shape Count Table", "आकृति गिनती तालिका", "આકૃતિ ગણતરી કોષ્ટક"],
  blurb: ["Count a part of each shape. Find the number pattern.", "हर आकृति का एक भाग गिनो। संख्या का पैटर्न खोजो।", "દરેક આકૃતિનો એક ભાગ ગણો. સંખ્યાની પેટર્ન શોધો."],
  finishTitle: ["Shape patterns hide number patterns", "आकृतियों में संख्याओं के पैटर्न छिपे हैं", "આકૃતિઓમાં સંખ્યાની પેટર્ન છુપાયેલી છે"],
  rowShape: ["Shape", "आकृति", "આકૃતિ"], rowCount: ["Count", "गिनती", "ગણતરી"], rowJump: ["Jump", "अंतर", "તફાવત"],
  tableOne: ["Table 1", "तालिका 1", "કોષ્ટક 1"], shapeN: ["Shape {k}", "आकृति {k}", "આકૃતિ {k}"],
  pnSides: ["sides", "भुजाएँ", "બાજુઓ"], pnCorners: ["corners", "कोने", "ખૂણા"], pnLines: ["lines", "रेखाएँ", "રેખાઓ"],
  pnSquares: ["little squares", "छोटे वर्ग", "નાના ચોરસ"], pnTris: ["little triangles", "छोटे त्रिभुज", "નાના ત્રિકોણ"], pnSegs: ["segments", "खंड", "ખંડ"],
  tFill: ["Tap each shape. Count the {p}.", "हर आकृति दबाओ। {p} गिनो।", "દરેક આકૃતિ ટેપ કરો. {p} ગણો."],
  tName: ["Look at the counts. Which number sequence is it?", "गिनतियाँ देखो। यह कौन-सा अनुक्रम है?", "ગણતરીઓ જુઓ. આ કયો ક્રમ છે?"],
  tNext: ["Which count comes next in the table?", "तालिका में अगली गिनती कौन-सी है?", "કોષ્ટકમાં આગળની ગણતરી કઈ છે?"],
  sFill: ["Tap a shape. Its count fills in.", "आकृति दबाओ। गिनती अपने आप भरेगी।", "આકૃતિ ટેપ કરો. ગણતરી આપમેળે ભરાશે."],
  sName: ["Look at the jumps. Pick the sequence.", "अंतर देखो। अनुक्रम चुनो।", "તફાવત જુઓ. ક્રમ પસંદ કરો."],
  sNext: ["Use the jumps. Pick the next count.", "अंतर देखो। अगली गिनती चुनो।", "તફાવત જુઓ. આગળની ગણતરી પસંદ કરો."],
  mFilled: ["Shape {k}: {n} filled in.", "आकृति {k}: {n} भर दिया।", "આકૃતિ {k}: {n} ભર્યું."],
  mAllIn: ["The table is full. Press Check.", "तालिका भर गई। जाँचें दबाओ।", "કોષ્ટક ભરાયું. તપાસો દબાવો."],
  rFill: ["Table filled! Every count matches.", "तालिका भर गई! हर गिनती सही है।", "કોષ્ટક ભરાયું! દરેક ગણતરી સાચી છે."],
  mBad: ["Shape {k} has a wrong count. Tap it again.", "आकृति {k} की गिनती ग़लत है। फिर गिनो।", "આકૃતિ {k} ની ગણતરી ખોટી છે. ફરી ગણો."],
  aFill: ["The table is filled in for you.", "तालिका तुम्हारे लिए भर दी गई।", "કોષ્ટક તમારા માટે ભરી દીધું છે."],
  rName: ["Right! Those are {name}.", "सही! ये {name} हैं।", "સાચું! આ {name} છે."],
  mName: ["Not this one. Look at Table 1.", "यह नहीं। तालिका 1 देखो।", "આ નહીં. કોષ્ટક 1 જુઓ."],
  aName: ["These counts are {name}.", "ये गिनतियाँ {name} हैं।", "આ ગણતરીઓ {name} છે."],
  rNext: ["Yes! {n} comes next.", "सही! अगली गिनती {n} है।", "સાચું! આગળની ગણતરી {n} છે."],
  mNext: ["Check how each count grows.", "देखो हर गिनती कैसे बढ़ती है।", "જુઓ દરેક ગણતરી કેવી વધે છે."],
  aNext: ["The next count is {n}.", "अगली गिनती {n} है।", "આગળની ગણતરી {n} છે."],
  hF1: ["Which part of the shape are you counting?", "आकृति का कौन-सा भाग गिन रहे हो?", "આકૃતિનો કયો ભાગ ગણી રહ્યા છો?"],
  hF2: ["Fill a few rows. Look at the jumps.", "कुछ खाने भरो। अंतर देखो।", "થોડાં ખાનાં ભરો. તફાવત જુઓ."],
  hF3: ["Start with shape 1: its count is {n0}.", "आकृति 1 से शुरू करो: गिनती {n0}।", "આકૃતિ 1 થી શરૂ કરો: ગણતરી {n0}."],
  hN1: ["Read the jumps between the counts.", "गिनतियों के बीच का अंतर पढ़ो।", "ગણતરીઓ વચ્ચેનો તફાવત વાંચો."],
  hN2: ["Compare your counts with Table 1.", "अपनी गिनतियों को तालिका 1 से मिलाओ।", "તમારી ગણતરીઓને કોષ્ટક 1 સાથે સરખાવો."],
  hN3: ["Which list starts {a}, {b}, {c}?", "कौन-सी सूची {a}, {b}, {c} से शुरू होती है?", "કઈ યાદી {a}, {b}, {c} થી શરૂ થાય છે?"],
  hX2: ["Do the jumps stay the same?", "क्या अंतर एक-से रहते हैं?", "શું તફાવત સરખા રહે છે?"],
  hX3: ["The last count was {n}. What comes next?", "आख़िरी गिनती {n} थी। अगली कौन-सी?", "છેલ્લી ગણતરી {n} હતી. આગળ કઈ?"],
  nCount: ["Counting numbers", "गिनती की संख्याएँ", "ગણતરીની સંખ્યાઓ"], nOdd: ["Odd numbers", "विषम संख्याएँ", "વિષમ સંખ્યાઓ"], nEven: ["Even numbers", "सम संख्याएँ", "સમ સંખ્યાઓ"],
  nSq: ["Square numbers", "वर्ग संख्याएँ", "ચોરસ સંખ્યાઓ"], nTri: ["Triangular numbers", "त्रिकोणीय संख्याएँ", "ત્રિકોણીય સંખ્યાઓ"],
  nK: ["3 × powers of 4", "4 की घातों का 3 गुना", "4 ની ઘાતોનું 3 ગણું"], nP2: ["Powers of 2", "2 की घातें", "2 ની ઘાતો"], nM3: ["Multiples of 3", "3 के गुणज", "3 ના ગુણાંક"],
  rule0: ["Each count is 1 more than the one before.", "हर गिनती पिछली से 1 ज़्यादा है।", "દરેક ગણતરી પહેલાની કરતાં 1 વધારે છે."],
  rule1: ["Corners and sides give the same counts. Each is 1 more.", "कोने और भुजाएँ एक ही गिनतियाँ देते हैं। हर एक 1 ज़्यादा है।", "ખૂણા અને બાજુઓ એક જ ગણતરી આપે છે. દરેક 1 વધારે છે."],
  rule2: ["A new point adds one line to every old point: +2, +3, +4, +5.", "नया बिंदु हर पुराने बिंदु तक एक रेखा जोड़ता है: +2, +3, +4, +5।", "નવો બિંદુ દરેક જૂના બિંદુ સુધી એક રેખા ઉમેરે છે: +2, +3, +4, +5."],
  rule3: ["Each new layer adds the next odd number: +3, +5, +7, +9.", "हर नई परत अगली विषम संख्या जोड़ती है: +3, +5, +7, +9।", "દરેક નવું સ્તર આગળની વિષમ સંખ્યા ઉમેરે છે: +3, +5, +7, +9."],
  rule4: ["Rows of 1, 3, 5, 7, 9 triangles add up to 1, 4, 9, 16, 25.", "1, 3, 5, 7, 9 त्रिभुजों की पंक्तियों का जोड़: 1, 4, 9, 16, 25।", "1, 3, 5, 7, 9 ત્રિકોણની હરોળોનો સરવાળો: 1, 4, 9, 16, 25."],
  rule5: ["Each count is 4 times the one before: 3 × 4 = 12.", "हर गिनती पिछली से 4 गुनी है: 3 × 4 = 12।", "દરેક ગણતરી પહેલાની 4 ગણી છે: 3 × 4 = 12."]
});

/* the numbers of Table 1 that the name options point at (first terms; Counting numbers shows enough to contain 3..7) */
var TERMS = { nCount: [1, 2, 3, 4, 5, 6, 7, 8], nOdd: [1, 3, 5, 7, 9, 11], nEven: [2, 4, 6, 8, 10, 12], nSq: [1, 4, 9, 16, 25, 36], nTri: [1, 3, 6, 10, 15, 21],
  nK: [3, 12, 48, 192, 768], nP2: [2, 4, 8, 16, 32], nM3: [3, 6, 9, 12, 15, 18] };
/* six cards (the plan's six challenges). dis = the two wrong names; the right name sits at position i % 3 */
var CARDS = [
  { kind: "poly", mode: "sides", pn: "pnSides", ans: "nCount", dis: ["nEven", "nSq"], rule: "rule0" },
  { kind: "poly", mode: "corners", pn: "pnCorners", ans: "nCount", dis: ["nOdd", "nTri"], rule: "rule1" },
  { kind: "graph", pn: "pnLines", ans: "nTri", dis: ["nSq", "nOdd"], rule: "rule2" },
  { kind: "grid", pn: "pnSquares", ans: "nSq", dis: ["nTri", "nEven"], rule: "rule3" },
  { kind: "tri", pn: "pnTris", ans: "nSq", dis: ["nOdd", "nTri"], rule: "rule4" },
  { kind: "koch", pn: "pnSegs", ans: "nK", dis: ["nP2", "nM3"], rule: "rule5" }
];
var RR = CARDS.map(function (c, i) { return { steps: ["fill", "pickname", "picknext"], c: c, i: i }; });
var UNLIT = "#9AA7B8", LIT = C.purple;
var CT = [{ bg: "#F2F7FD", st: "#2F5D8A" }, { bg: "#FBF1FA", st: "#9A3E93" }, { bg: "#FFF9E8", st: "#A97410" }, { bg: "#F5F3FE", st: "#4B45C9" }, { bg: "#EFF8FD", st: "#2A86C4" }];   /* one soft colour a column; no coral / green (wrong / answer) */

/* ---- the shapes, built in code. build() returns { base, dots, parts }; a part is a seg (line), a cell (filled polygon) or a dot; the count is parts.length ---- */
var KOCH_BOX = null;
function kochRec(p, q, lv, out) {
  if (!lv) { out.push([p, q]); return; }
  var d = subP(q, p), a = addP(p, mulP(d, 1 / 3)), b = addP(p, mulP(d, 2 / 3)), ap = addP(midP(p, q), mulP([d[1], -d[0]], Math.sqrt(3) / 6));   /* the bump leans OUT (the left of a clockwise walk) */
  kochRec(p, a, lv - 1, out); kochRec(a, ap, lv - 1, out); kochRec(ap, b, lv - 1, out); kochRec(b, q, lv - 1, out);
}
function kochSegs(level) {
  var a = polar([0, 0], 1, -90), b = polar([0, 0], 1, 30), c = polar([0, 0], 1, 150), out = [];
  [[a, b], [b, c], [c, a]].forEach(function (e) { kochRec(e[0], e[1], level, out); }); return out;
}
function kochBox() {
  if (KOCH_BOX) return KOCH_BOX; var s = kochSegs(4), x0 = 9e9, x1 = -9e9, y0 = 9e9, y1 = -9e9;
  s.forEach(function (e) { e.forEach(function (p) { x0 = Math.min(x0, p[0]); x1 = Math.max(x1, p[0]); y0 = Math.min(y0, p[1]); y1 = Math.max(y1, p[1]); }); });
  KOCH_BOX = { mx: (x0 + x1) / 2, my: (y0 + y1) / 2, span: Math.max(x1 - x0, y1 - y0) }; return KOCH_BOX;
}
function sd(a, b) { return "M" + a[0].toFixed(1) + " " + a[1].toFixed(1) + "L" + b[0].toFixed(1) + " " + b[1].toFixed(1); }
function build(c, k, cx, cy, s) {   /* k = 0..4 (5 for "what comes next"); (cx, cy) the centre, s the half-size of the box */
  var i, j, parts = [], dots = [], base = null;
  if (c.kind === "poly") {
    var n = 3 + k, R = s * 0.9, a0 = n % 2 ? -90 : -90 + 180 / n, yy = n % 2 ? cy + R * (1 - Math.cos(Math.PI / n)) / 2 : cy, vs = [];
    for (i = 0; i < n; i++) vs.push(polar([cx, yy], R, a0 + 360 * i / n));
    base = pathOf(vs);
    for (i = 0; i < n; i++) parts.push(c.mode === "sides" ? { t: "seg", d: sd(vs[i], vs[(i + 1) % n]) } : { t: "dot", x: vs[i][0], y: vs[i][1] });
  } else if (c.kind === "graph") {
    var m = k + 2, vg = []; for (i = 0; i < m; i++) vg.push(polar([cx, cy], s * 0.86, -90 + 360 * i / m));
    dots = vg; for (i = 0; i < m; i++) for (j = i + 1; j < m; j++) parts.push({ t: "seg", d: sd(vg[i], vg[j]) });
  } else if (c.kind === "grid") {
    var g = k + 1, cell = 2 * s * 0.88 / g, ox = cx - g * cell / 2, oy = cy - g * cell / 2;
    for (i = 0; i < g; i++) for (j = 0; j < g; j++) parts.push({ t: "cell", d: pathOf([[ox + j * cell, oy + i * cell], [ox + (j + 1) * cell, oy + i * cell], [ox + (j + 1) * cell, oy + (i + 1) * cell], [ox + j * cell, oy + (i + 1) * cell]]) });
  } else if (c.kind === "tri") {
    var rows = k + 1, aw = 2 * s * 0.95 / rows, hh = aw * Math.sqrt(3) / 2, top = cy - rows * hh / 2;
    for (i = 1; i <= rows; i++) {
      var yt = top + (i - 1) * hh, yb = yt + hh;
      for (j = 0; j < i; j++) {
        var mx = cx - (i - 1) * aw / 2 + j * aw;
        parts.push({ t: "cell", d: pathOf([[mx, yt], [mx + aw / 2, yb], [mx - aw / 2, yb]]) });
        if (j < i - 1) parts.push({ t: "cell", d: pathOf([[mx, yt], [mx + aw, yt], [mx + aw / 2, yb]]) });
      }
    }
  } else {
    var bx = kochBox(), sc = 2 * s * 0.95 / bx.span;
    kochSegs(k).forEach(function (e) { parts.push({ t: "seg", d: sd([cx + (e[0][0] - bx.mx) * sc, cy + (e[0][1] - bx.my) * sc], [cx + (e[1][0] - bx.mx) * sc, cy + (e[1][1] - bx.my) * sc]) }); });
  }
  return { base: base, dots: dots, parts: parts };
}
var TRUTH = {};
function truthsOf(c) { var key = c.pn; if (!TRUTH[key]) TRUTH[key] = [0, 1, 2, 3, 4].map(function (k) { return build(c, k, 0, 0, 100).parts.length; }); return TRUTH[key]; }
function nextOf(c) { return build(c, 5, 0, 0, 100).parts.length; }
function drawShape(g, c, k, cx, cy, s, lit, lc) {
  lc = lc || LIT;
  var b = build(c, k, cx, cy, s), lo = [], un = [], t = c.kind === "koch" ? (k >= 3 ? 1.7 : 2.6) : (c.kind === "poly" ? 6 : 5), i;
  if (b.base) el("path", { d: b.base, fill: "#F3F6FB", stroke: "#C9D2DE", "stroke-width": 3, "stroke-linejoin": "round" }, g);
  var kind = b.parts.length ? b.parts[0].t : "seg";
  if (kind === "dot") {
    b.parts.forEach(function (p, q) { el("circle", { cx: p.x, cy: p.y, r: q < lit ? 13 : 7, fill: q < lit ? lc : "#B9C4D2", stroke: q < lit ? "#fff" : "none", "stroke-width": 3 }, g); });
    return;
  }
  for (i = 0; i < b.parts.length; i++) (i < lit ? lo : un).push(b.parts[i].d);
  if (kind === "seg") {
    if (un.length) el("path", { d: un.join(""), fill: "none", stroke: UNLIT, "stroke-width": t, "stroke-linecap": "round" }, g);
    if (lo.length) el("path", { d: lo.join(""), fill: "none", stroke: lc, "stroke-width": t * 1.5, "stroke-linecap": "round" }, g);
  } else {
    if (un.length) el("path", { d: un.join(" "), fill: "#fff", stroke: UNLIT, "stroke-width": 2.5, "stroke-linejoin": "round" }, g);
    if (lo.length) el("path", { d: lo.join(" "), fill: mixHex(lc, "#ffffff", 0.6), stroke: lc, "stroke-width": 3, "stroke-linejoin": "round" }, g);
  }
  b.dots.forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 7, fill: "#2B2F3A" }, g); });
}

/* ---- state and actions ---- */
function dFor(n) { return clampN(n * 260, 1100, 2400); }
var lastTick = 0;
function filled(w, k, n) {   /* the count of shape k is written into the table, by the tool */
  w.cnt[k] = n; w.bad[k] = false;
  say(w.cnt.every(function (v) { return v != null; }) ? tr("mAllIn") : tr("mFilled", { k: k + 1, n: n }), "info");
}
function tickRun(w) {   /* the counter ticks: part number `lit` lights at its own moment, the first one at once; the last one fills the table */
  var ru = w.run; if (!ru) return;
  var k = ru.k, n = truthsOf(roundOf().c)[k], lit = Math.min(n, Math.floor(n * (now() - ru.t0) / dFor(n)) + 1);
  if (lit !== w.lit[k]) { w.lit[k] = lit; if (now() - lastTick > 60) { sfx.tick(); lastTick = now(); } }
  if (lit >= n) { w.run = null; sfx.pop(); filled(w, k, n); }
}
function tapCol(k) {
  var w = S.w, n = truthsOf(roundOf().c)[k]; tickRun(w);
  if (w.run && w.run.k !== k) { var j = w.run.k, nj = truthsOf(roundOf().c)[j]; w.lit[j] = nj; w.run = null; filled(w, j, nj); }   /* a count still ticking is finished at once, never left half-lit and unfilled */
  w.sel = k; w.lit[k] = 1; w.run = n > 1 ? { k: k, t0: now() } : null; sfx.pop();
  if (n > 1) tween(dFor(n) + 80); else filled(w, k, n);
}
function cap(s) { return lang === "en" ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function nameOf(c) { return tr(c.ans); }
function listOf(a) { return a.join(", "); }
function nameOpts(r) { var o = r.c.dis.slice(); o.splice(r.i % 3, 0, r.c.ans); return o; }
function nextOpts(r) {
  var T5 = truthsOf(r.c), ans = nextOf(r.c), last = T5[4], prev = T5[3], d1 = 2 * last - prev, d2 = last + prev;
  if (d1 === ans) { d1 = ans + 1; d2 = last - 1; } if (d2 === ans || d2 === d1) d2 += 2;
  var o = [d1, d2]; o.splice((r.i + 1) % 3, 0, ans); return { opts: o.map(String), ans: String(ans) };
}

/* ---- the board ---- */
var GEO = { cols: [] };
function drawTable(g, bw, bh) {
  var r = roundOf(), c = r.c, w = S.w, id = stepId(), fillStep = id === "fill", T5 = truthsOf(c);
  var x0 = 44, labelW = 128, tR = fillStep ? bw - 44 - 300 - 24 : bw - 44, innerL = x0 + labelW, colW = (tR - innerL) / 5;
  var cmp = id === "pickname" && w.cmp && !S.closed, solved = S.closed && id === "picknext";
  var cntH = fillStep ? 104 : 76, jumpH = 60, gap = 10, avail = bh - 88, i, k;
  var rule = tr(c.rule), headLine = nameOf(c) + ": " + listOf(T5), ruleLines = wrapLines(rule, tR - x0 - 60, T.micro, REG).slice(0, 3);
  var solvedH = solved ? 30 + (1 + ruleLines.length) * 42 : 0, t1H = cmp ? 56 + 3 * 52 : 0;
  var shapeH = cmp ? 0 : Math.max(110, Math.min(230, avail - cntH - jumpH - 2 * gap - (solved ? solvedH + gap : 0)));
  var Ht = shapeH + cntH + jumpH + (solved ? solvedH + gap : 0) + (cmp ? t1H + gap : 0);
  var y0 = 44 + Math.max(0, (avail - Ht) / 2), ys = y0, shapeY = ys, cntY, jumpY;
  ys += shapeH; cntY = ys; ys += cntH; jumpY = ys; ys += jumpH;
  /* the table: one column per shape, rows Shape / Count / Jump */
  el("rect", { x: x0 - 10, y: y0 - 6, width: tR - x0 + 20, height: ys - y0 + 12, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  for (k = 1; k < 5; k++) el("line", { x1: innerL + k * colW, y1: y0 - 6, x2: innerL + k * colW, y2: cntY + cntH, stroke: C.hair, "stroke-width": 2 }, g);
  el("line", { x1: innerL, y1: y0 - 6, x2: innerL, y2: ys + 6, stroke: C.hair, "stroke-width": 3 }, g);
  if (shapeH) el("line", { x1: x0 - 10, y1: cntY, x2: tR + 10, y2: cntY, stroke: C.hair, "stroke-width": 2 }, g);
  el("line", { x1: x0 - 10, y1: jumpY, x2: tR + 10, y2: jumpY, stroke: C.hair, "stroke-width": 2 }, g);
  if (shapeH) txt(g, tr("rowShape"), x0 + labelW / 2, shapeY + shapeH / 2 + 11, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: labelW - 12, sizes: ["micro"] });
  txt(g, tr("rowCount"), x0 + labelW / 2, cntY + cntH / 2 + 11, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: labelW - 12, sizes: ["micro"] });
  txt(g, tr("rowJump"), x0 + labelW / 2, jumpY + jumpH / 2 + 11, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: labelW - 12, sizes: ["micro"] });
  GEO.cols = [];
  for (k = 0; k < 5; k++) {
    var cl = innerL + k * colW, cg = grp(g, {}), sel = fillStep && w.sel === k && !S.closed;
    if (shapeH) el("rect", { x: cl + 4, y: shapeY + 4, width: colW - 8, height: shapeH - 8, rx: 14, fill: CT[k].bg }, cg);
    if (sel) el("rect", { x: cl + 4, y: (shapeH ? shapeY : cntY) + 2, width: colW - 8, height: (shapeH ? shapeH : 0) + cntH - 4, rx: 16, fill: "none", stroke: CT[k].st, "stroke-width": 4 }, cg);
    if (shapeH) {
      var lit = w.sel === k && w.run && w.run.k === k ? w.lit[k] : w.lit[k] || 0;
      if (!fillStep) lit = T5[k];   /* the naming steps show every part lit: the counts are done */
      drawShape(cg, c, k, cl + colW / 2, shapeY + shapeH / 2, Math.min(colW - 24, shapeH - 18) / 2, lit, CT[k].st);
    }
    /* the count cell */
    var has = w.cnt[k] != null, bad = !!w.bad[k] && has, cx0 = cl + 10, cw0 = colW - 20, cy0 = cntY + 7, ch0 = cntH - 14;
    el("rect", { x: cx0, y: cy0, width: cw0, height: ch0, rx: 14, fill: has ? (bad ? "#FDEDEA" : "#fff") : CT[k].bg, stroke: bad ? C.coral : has ? CT[k].st : mixHex(CT[k].st, "#ffffff", 0.55), "stroke-width": bad ? 5 : 3, "stroke-dasharray": has ? null : "10 8" }, cg);
    if (has) {
      var tx = txt(cg, String(w.cnt[k]), cl + colW / 2, cy0 + ch0 / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: bad ? C.coralDark : CT[k].st, maxw: cw0 - 12, sizes: ["xl", "prompt", "label"] });
      if (bad) { el("circle", { cx: cx0 + cw0 - 6, cy: cy0 + 6, r: 17, fill: C.coral }, cg); el("path", { d: "M" + (cx0 + cw0 - 13) + " " + (cy0 - 1) + " l14 14 M" + (cx0 + cw0 - 13) + " " + (cy0 + 13) + " l14 -14", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, cg); }
    }
    if (fillStep) {
      var hit = el("rect", { x: cl + 4, y: shapeY, width: colW - 8, height: shapeH + cntH, fill: "transparent" }, cg);
      mkTap(cg, "col:" + k, "Shape " + (k + 1), A((function (kk) { return function () { tapCol(kk); }; })(k)), S.closed);
      GEO.cols.push({ x: cl + 4, y: shapeY, w: colW - 8, h: shapeH + cntH });
    }
  }
  /* the jumps between neighbouring filled counts */
  for (k = 0; k < 4; k++) if (w.cnt[k] != null && w.cnt[k + 1] != null) {
    var d = w.cnt[k + 1] - w.cnt[k], tt = (d >= 0 ? "+" : "−") + Math.abs(d);
    chip(g, innerL + (k + 1) * colW, jumpY + jumpH / 2, tt, { size: "micro", fill: C.accentPale, stroke: C.accentLight, ink: C.accentDark, minw: 96 });
  }
  /* beside Table 1 (after a wrong name) */
  if (cmp) {
    var ty = ys + gap + 12;
    txt(g, tr("tableOne"), x0, ty + 28, { size: "label", fill: C.brand });
    var names = nameOpts(r), nameW = 0; names.forEach(function (n) { nameW = Math.max(nameW, measure(tr(n), T.micro)); });
    nameW = Math.min(nameW + 24, 400);
    names.forEach(function (n, q) {
      var yy = ty + 56 + q * 52 + 34, tm = TERMS[n], step = Math.min(78, (tR - x0 - nameW - 20) / tm.length);
      txt(g, tr(n), x0, yy, { size: "micro", fill: C.ink, maxw: nameW - 14, sizes: ["micro"] });
      tm.forEach(function (v, p) { txt(g, String(v), x0 + nameW + 10 + p * step, yy, { size: "micro", weight: REG, fill: C.accentDark }); });
      el("line", { x1: x0, y1: yy + 12, x2: tR, y2: yy + 12, stroke: C.hair, "stroke-width": 2 }, g);
    });
  }
  /* the solved card: how each count comes from the one before */
  if (solved) {
    var sy = ys + gap;
    el("rect", { x: x0 - 10, y: sy, width: tR - x0 + 20, height: solvedH, rx: 22, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
    txt(g, headLine, x0 + 14, sy + 20 + T.label, { size: "label", fill: C.goodDark, maxw: tR - x0 - 28, sizes: ["label", "micro"] });
    ruleLines.forEach(function (ln, q) { txt(g, ln, x0 + 14, sy + 20 + T.label + 42 * (q + 1), { size: "micro", weight: REG, fill: C.ink }); });
  }
  if (fillStep) {   /* the panel: the part and the live counter (the count then writes itself into the table) */
    var px = bw - 44 - 300, k2 = w.sel, shown = k2 != null ? w.lit[k2] : null, ch2 = Math.max(192, ys - y0 - 68), cc = k2 != null ? CT[k2] : null;
    pill2(g, px, y0, 300, 56, cap(tr(c.pn)), { fill: C.warmPale, stroke: C.warm, ink: C.warmDark, size: "label" });
    card(g, px, y0 + 68, 300, ch2, { r: 22, flat: true, fill: cc ? cc.bg : "#fff", stroke: cc ? cc.st : C.hair });
    txt(g, k2 != null ? tr("shapeN", { k: k2 + 1 }) : tr("rowCount"), px + 150, y0 + 68 + 52, { size: "micro", anchor: "middle", fill: cc ? cc.st : C.inkSoft, maxw: 270, sizes: ["micro"] });
    txt(g, shown ? String(shown) : "–", px + 150, y0 + 68 + 52 + (ch2 - 52) / 2 + T.hero * 0.35, { size: "hero", anchor: "middle", fill: shown ? cc.st : C.inkSoft, maxw: 270, sizes: ["hero", "display"] });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { cnt: [null, null, null, null, null], lit: [0, 0, 0, 0, 0], bad: [false, false, false, false, false], sel: null, run: null, cmp: false }; },
  onStep: function (r, id, w) { w.cmp = false; },
  task: function (r, id) {
    if (id === "fill") return tr("tFill", { p: tr(r.c.pn) });
    return id === "pickname" ? tr("tName") : tr("tNext");
  },
  say: function (r, id) { return id === "fill" ? tr("sFill") : id === "pickname" ? tr("sName") : tr("sNext"); },
  ready: function (r, id, w) { return id !== "fill" || w.cnt.every(function (v) { return v != null; }); },
  judge: function (r, id, w) {
    var t = truthsOf(r.c), bad = []; t.forEach(function (n, k) { if (w.cnt[k] !== n) bad.push(k); });
    w.bad = t.map(function (n, k) { return bad.indexOf(k) >= 0; }); return bad.length ? { k: bad[0] } : null;
  },
  reveal: function (r, id, w) { var t = truthsOf(r.c); w.cnt = t.slice(); w.lit = t.slice(); w.bad = [false, false, false, false, false]; w.run = null; },
  pick: function (r, id) {
    if (id === "pickname") return { opts: nameOpts(r).map(function (k) { return tr(k); }), ans: tr(r.c.ans) };
    return nextOpts(r);
  },
  truth: function (r) { return nameOf(r.c) + ": " + listOf(truthsOf(r.c)); },
  msg: function (r, id, kind, j) {
    if (id === "fill") return kind === "right" ? tr("rFill") : kind === "ans" ? tr("aFill") : tr("mBad", { k: (j ? j.k : 0) + 1 });
    if (id === "pickname") {
      if (kind === "miss") S.w.cmp = true;   /* a wrong name puts the counts beside Table 1 */
      return kind === "right" ? tr("rName", { name: nameOf(r.c) }) : kind === "ans" ? tr("aName", { name: nameOf(r.c) }) : tr("mName");
    }
    return kind === "right" ? tr("rNext", { n: nextOf(r.c) }) : kind === "ans" ? tr("aNext", { n: nextOf(r.c) }) : tr("mNext");
  },
  hints: function (r, id) {
    var T5 = truthsOf(r.c);
    if (id === "fill") return [tr("hF1"), tr("hF2"), tr("hF3", { n0: T5[0] })];
    if (id === "pickname") return [tr("hN1"), tr("hN2"), tr("hN3", { a: T5[0], b: T5[1], c: T5[2] })];
    return [tr("hN1"), tr("hX2"), tr("hX3", { n: T5[4] })];
  },
  working: function (r) { return [nameOf(r.c) + ": " + listOf(truthsOf(r.c)), tr(r.c.rule)]; },
  snap: function (r, w, id) { return { part: r.c.pn.replace("pn", "").toLowerCase(), counts: w.cnt.slice(), selectedShape: w.sel == null ? null : w.sel + 1, rowsFilled: w.cnt.filter(function (v) { return v != null; }).length }; },
  solve: function (r, id, w) { if (id === "fill") this.reveal(r, id, w); },
  wrong: function (r, id, w) { if (id === "fill") { var t = truthsOf(r.c); w.cnt = t.slice(); w.cnt[2] = t[2] - 1; w.lit = t.slice(); } },
  geo: function () { return { cols: GEO.cols, sel: S.w.sel, lit: S.w.lit.slice(), cnt: S.w.cnt.slice() }; },
  draw: function (g, bw, bh) { tickRun(S.w); drawTable(g, bw, bh); },
  pillKeys: { sFill: 0, sName: 0, sNext: 0, mFilled: { k: 5, n: 768 }, mAllIn: 0, rFill: 0, mBad: { k: 5 }, aFill: 0, rName: { name: "Triangular numbers" }, mName: 0, aName: { name: "Triangular numbers" },
    rNext: { n: 3072 }, mNext: 0, aNext: { n: 3072 }, hF1: 0, hF2: 0, hF3: { n0: 3 }, hN1: 0, hN2: 0, hN3: { a: 192, b: 768, c: 3072 }, hX2: 0, hX3: { n: 768 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "shape_count_table" });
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
