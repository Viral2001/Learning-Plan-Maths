// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch1_viral_newtools/class6_ch1_next_shape_drawer.html ("Next Shape Drawer", M3.S17.T17.C72.2D1; the HTML's own id was class6_ch1_next_shape_drawer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S17.T17.C72.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Next Shape Drawer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Next Shape Drawer"></svg>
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
/* Next Shape Drawer · M3.S17.T17.C72.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 1 Patterns in Mathematics.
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
var TOOL_ID = "M3.S17.T17.C72.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Next Shape Drawer
// KEY: next_shape_drawer
// PICS: hero_shapeseq

/* NCERT Ganita Prakash Grade 6 ch 1, Table 3 (shape sequences): every sequence has a RULE for going from one shape to the next, and a rule is tested by drawing the next shape.
   Learning object: the verb. Each card shows its shapes so far in a column; the child predicts the change (pick), draws the next shape with the one verb that card needs
   (Add Side / Add Point / Add Row / Add Bump) and taps the board, presses Check (a shape that breaks the rule is marked where it differs), then picks the rule (pick).
   All geometry is drawn exactly in code: polygons by polar(), complete graphs on a regular pentagon, stacks as exact cell grids, the Koch snowflake by recursive segment replacement. */
Object.assign(STR, {
  title: ["Next Shape Drawer", "अगली आकृति बनाओ", "આગળની આકૃતિ દોરો"],
  blurb: ["Find the rule. Draw the next shape.", "नियम खोजो। अगली आकृति बनाओ।", "નિયમ શોધો. આગળની આકૃતિ દોરો."],
  finishTitle: ["Shape sequences and their rules", "आकृति अनुक्रम और उनके नियम", "આકૃતિ ક્રમ અને તેના નિયમો"],
  soFar: ["So far", "अब तक", "અત્યાર સુધી"],
  cntPoly: ["Number of sides", "भुजाओं की संख्या", "બાજુની સંખ્યા"], cntK: ["Number of points", "बिंदुओं की संख्या", "બિંદુની સંખ્યા"],
  cntSq: ["Number of squares", "वर्गों की संख्या", "ચોરસની સંખ્યા"], cntTri: ["Number of triangles", "त्रिभुजों की संख्या", "ત્રિકોણની સંખ્યા"],
  cntKoch: ["Number of segments", "खंडों की संख्या", "ખંડની સંખ્યા"],
  vSide: ["Add Side", "भुजा जोड़ो", "બાજુ ઉમેરો"], vPoint: ["Add Point", "बिंदु जोड़ो", "બિંદુ ઉમેરો"], vRow: ["Add Row", "पंक्ति जोड़ो", "હરોળ ઉમેરો"], vBump: ["Add Bump", "उभार जोड़ो", "ઉભાર ઉમેરો"],
  rdSides: ["Sides: {n}", "भुजाएँ: {n}", "બાજુ: {n}"], rdPts: ["Points: {n}", "बिंदु: {n}", "બિંદુ: {n}"], rdLines: ["Lines: {n}", "रेखाएँ: {n}", "રેખા: {n}"],
  rdSq: ["Squares: {n}", "वर्ग: {n}", "ચોરસ: {n}"], rdRows: ["Rows: {n}", "पंक्तियाँ: {n}", "હરોળ: {n}"], rdTri: ["Triangles: {n}", "त्रिभुज: {n}", "ત્રિકોણ: {n}"],
  rdBump: ["Bumps: {j} of {m}", "उभार: {m} में {j}", "ઉભાર: {m} માંથી {j}"], rdSeg: ["Segments: {n}", "खंड: {n}", "ખંડ: {n}"],
  tPred: ["Look at the last two shapes. What changes?", "पिछली दो आकृतियाँ देखो। क्या बदलता है?", "છેલ્લી બે આકૃતિ જુઓ. શું બદલાય છે?"],
  tdPoly: ["Draw the next regular polygon.", "अगला समबहुभुज बनाओ।", "આગળનો નિયમિત બહુકોણ દોરો."],
  tdK: ["Draw the next shape: points joined by lines.", "अगली आकृति बनाओ: बिंदु रेखाओं से जुड़े हों।", "આગળની આકૃતિ દોરો: બિંદુઓ રેખાથી જોડાયેલાં હોય."],
  tdSq: ["Draw the next stack of squares.", "वर्गों का अगला ढेर बनाओ।", "ચોરસનો આગળનો ઢગલો દોરો."],
  tdTri: ["Draw the next stack of triangles.", "त्रिभुजों का अगला ढेर बनाओ।", "ત્રિકોણનો આગળનો ઢગલો દોરો."],
  tdKoch: ["Draw the next stage of the snowflake.", "स्नोफ्लेक का अगला चरण बनाओ।", "સ્નોફ્લેકનો આગળનો તબક્કો દોરો."],
  tdDeca: ["Draw the shape after the 10-sided one.", "10 भुजाओं वाली के बाद की आकृति बनाओ।", "10 બાજુવાળી પછીની આકૃતિ દોરો."],
  tRule: ["Which rule made the next shape?", "अगली आकृति किस नियम से बनी?", "આગળની આકૃતિ કયા નિયમથી બની?"],
  oChSide: ["One more side", "एक भुजा और", "એક બાજુ વધુ"], oChPoint: ["One more point", "एक बिंदु और", "એક બિંદુ વધુ"],
  oChRC: ["A row and a column", "एक पंक्ति, एक स्तंभ", "એક હરોળ, એક સ્તંભ"], oChRowB: ["A new bottom row", "नीचे एक नई पंक्ति", "નીચે એક નવી હરોળ"],
  oChRow: ["One new row", "एक नई पंक्ति", "એક નવી હરોળ"], oChBump: ["Each part gets a bump", "हर भाग पर उभार", "દરેક ભાગ પર ઉભાર"],
  oChSize: ["It just gets bigger", "बस बड़ी हो जाती है", "બસ મોટી થાય છે"],
  rAdd1S: ["1 more side each time", "हर बार 1 भुजा अधिक", "દર વખતે 1 બાજુ વધુ"], rAdd2S: ["2 more sides each time", "हर बार 2 भुजाएँ अधिक", "દર વખતે 2 બાજુ વધુ"],
  rDblS: ["Sides double each time", "भुजाएँ हर बार दुगुनी", "બાજુ દર વખતે બમણી"],
  rNewP: ["New point joins all", "नया बिंदु सबसे जुड़ता है", "નવું બિંદુ બધાને જોડે"], rNewP1: ["New point joins one", "नया बिंदु एक से जुड़ता है", "નવું બિંદુ એકને જોડે"],
  rTwoP: ["2 new points each time", "हर बार 2 नए बिंदु", "દર વખતે 2 નવાં બિંદુ"],
  rRC: ["Add a row and a column", "एक पंक्ति, एक स्तंभ जोड़ो", "એક હરોળ, એક સ્તંભ ઉમેરો"], rRowOnly: ["Add 1 row only", "सिर्फ़ 1 पंक्ति जोड़ो", "ફક્ત 1 હરોળ ઉમેરો"],
  rDblSq: ["Double the squares", "वर्ग दुगुने करो", "ચોરસ બમણા કરો"], rBotRow: ["Add a bottom row", "नीचे एक पंक्ति जोड़ो", "નીચે એક હરોળ ઉમેરો"],
  rTopRow: ["Add a top row", "ऊपर एक पंक्ति जोड़ो", "ઉપર એક હરોળ ઉમેરો"],
  rBumpAll: ["A bump on each segment", "हर खंड पर उभार", "દરેક ખંડ પર ઉભાર"], rBumpOne: ["A bump on one segment", "एक खंड पर उभार", "એક ખંડ પર ઉભાર"],
  rBumpCorner: ["Bumps only at corners", "सिर्फ़ कोनों पर उभार", "ફક્ત ખૂણા પર ઉભાર"],
  sayPred: ["Compare the last two shapes.", "पिछली दो आकृतियाँ मिलाओ।", "છેલ્લી બે આકૃતિ સરખાવો."],
  sdPoly: ["Press Add Side, then Check.", "भुजा जोड़ो दबाओ, फिर जाँचें।", "બાજુ ઉમેરો દબાવો, પછી તપાસો."],
  sdK: ["Add a point, then join it.", "बिंदु जोड़ो, फिर मिलाओ।", "બિંદુ ઉમેરો, પછી જોડો."],
  sdSq: ["Press Add Row, then Check.", "पंक्ति जोड़ो दबाओ, फिर जाँचें।", "હરોળ ઉમેરો દબાવો, પછી તપાસો."],
  sdKoch: ["Tap segments or press Add Bump.", "खंड दबाओ या उभार जोड़ो दबाओ।", "ખંડ ટેપ કરો કે ઉભાર ઉમેરો દબાવો."],
  sayRule: ["Pick the rule you used.", "अपना नियम चुनो।", "તમારો નિયમ પસંદ કરો."],
  aSide: ["Now {n} sides.", "अब {n} भुजाएँ।", "હવે {n} બાજુ."], aPoint: ["New point! Join it to the others.", "नया बिंदु! बाकी से मिलाओ।", "નવું બિંદુ! બાકીનાં સાથે જોડો."],
  aJoin: ["{j} of {m} old points joined.", "{m} पुराने बिंदुओं में {j} जुड़े।", "{m} જૂના બિંદુમાંથી {j} જોડાયાં."],
  aSq: ["Now {r} rows and {c} columns.", "अब {r} पंक्तियाँ, {c} स्तंभ।", "હવે {r} હરોળ, {c} સ્તંભ."], aTri: ["Now {r} rows.", "अब {r} पंक्तियाँ।", "હવે {r} હરોળ."],
  aSqN: ["{n} squares on the board.", "बोर्ड पर {n} वर्ग।", "બોર્ડ પર {n} ચોરસ."], aTriN: ["{n} triangles on the board.", "बोर्ड पर {n} त्रिभुज।", "બોર્ડ પર {n} ત્રિકોણ."],
  aBump: ["{j} of {m} segments have a bump.", "{m} में से {j} खंड पर उभार।", "{m} માંથી {j} ખંડ પર ઉભાર."],
  aMax: ["That is the most the board holds.", "बोर्ड पर इससे ज़्यादा नहीं आता।", "બોર્ડ પર આથી વધુ સમાય નહીં."],
  aAll: ["Every segment has a bump already.", "हर खंड पर उभार पहले से है।", "દરેક ખંડ પર ઉભાર પહેલેથી છે."],
  mPredR: ["Yes! Now draw the next shape.", "हाँ! अब अगली आकृति बनाओ।", "હા! હવે આગળની આકૃતિ દોરો."],
  mPredM: ["Look at the last two shapes again.", "पिछली दो आकृतियाँ फिर देखो।", "છેલ્લી બે આકૃતિ ફરી જુઓ."],
  mPredA: ["The change is shown in green.", "बदलाव हरे रंग में है।", "ફેરફાર લીલા રંગમાં છે."],
  mdPoly: ["A regular polygon with {n} sides!", "{n} भुजाओं वाला समबहुभुज!", "{n} બાજુવાળો નિયમિત બહુકોણ!"],
  mdK: ["{n} points, all joined in pairs!", "{n} बिंदु, सब आपस में जुड़े!", "{n} બિંદુ, બધાં સામસામે જોડાયાં!"],
  mdSq: ["A {n} by {n} stack of squares!", "{n} × {n} वर्गों का ढेर!", "{n} × {n} ચોરસનો ઢગલો!"],
  mdTri: ["{n} rows. {t} little triangles!", "{n} पंक्तियाँ। {t} छोटे त्रिभुज!", "{n} હરોળ. {t} નાના ત્રિકોણ!"],
  mdKoch: ["All {n} segments have a bump!", "सभी {n} खंडों पर उभार है!", "બધા {n} ખંડ પર ઉભાર છે!"],
  mmFew: ["Only {a} sides. Check the rule.", "केवल {a} भुजाएँ। नियम देखो।", "ફક્ત {a} બાજુ. નિયમ જુઓ."], mmMany: ["{a} sides is too many.", "{a} भुजाएँ बहुत ज़्यादा हैं।", "{a} બાજુ બહુ વધારે છે."],
  mmNoPt: ["Add a new point, then join it.", "नया बिंदु जोड़ो, फिर मिलाओ।", "નવું બિંદુ ઉમેરો, પછી જોડો."],
  mmJoin: ["The new point misses some points.", "नया बिंदु कुछ से नहीं जुड़ा।", "નવું બિંદુ કેટલાંકથી જોડાયું નથી."],
  mmCells: ["The marked cells break the rule.", "चिह्नित खाने नियम तोड़ते हैं।", "ચિહ્નિત ખાના નિયમ તોડે છે."],
  mmKoch: ["Marked segments have no bump.", "चिह्नित खंडों पर उभार नहीं।", "ચિહ્નિત ખંડ પર ઉભાર નથી."],
  mdAns: ["Here is the next shape.", "यह रही अगली आकृति।", "આ રહી આગળની આકૃતિ."],
  mrRule: ["Right! That is the rule.", "सही! यही नियम है।", "સાચું! આ જ નિયમ છે."],
  mrKoch: ["Right! Clear rule, hard to draw.", "सही! नियम साफ़ है, बनाना कठिन।", "સાચું! નિયમ સ્પષ્ટ, દોરવું અઘરું."],
  mrM: ["Compare with the last two shapes.", "पिछली दो आकृतियों से मिलाओ।", "છેલ્લી બે આકૃતિ સાથે સરખાવો."],
  mrA: ["The rule is shown in green.", "नियम हरे रंग में है।", "નિયમ લીલા રંગમાં છે."],
  hOr: ["What changed between the last two shapes?", "पिछली दो आकृतियों में क्या बदला?", "છેલ્લી બે આકૃતિમાં શું બદલાયું?"],
  hSay: ["Say the change in one short sentence.", "बदलाव एक छोटे वाक्य में कहो।", "ફેરફાર એક નાના વાક્યમાં કહો."],
  hPick3: ["Pick the sentence that fits the change.", "बदलाव से मेल खाता वाक्य चुनो।", "ફેરફાર સાથે મેળ ખાતું વાક્ય પસંદ કરો."],
  hv3Side: ["Press Add Side to draw one step.", "एक चरण बनाने को भुजा जोड़ो दबाओ।", "એક પગલું દોરવા બાજુ ઉમેરો દબાવો."],
  hv3Point: ["Add a point, then tap the old points.", "बिंदु जोड़ो, फिर पुराने बिंदु दबाओ।", "બિંદુ ઉમેરો, પછી જૂનાં બિંદુ ટેપ કરો."],
  hv3Sq: ["Press Add Row to draw one step.", "एक चरण बनाने को पंक्ति जोड़ो दबाओ।", "એક પગલું દોરવા હરોળ ઉમેરો દબાવો."],
  hv3Bump: ["Press Add Bump or tap a segment.", "उभार जोड़ो दबाओ या खंड दबाओ।", "ઉભાર ઉમેરો દબાવો કે ખંડ ટેપ કરો."],
  yourRule: ["Your rule: {t}", "तुम्हारा नियम: {t}", "તમારો નિયમ: {t}"],
  tCmp: ["Does your rule turn the left shape into the right one?", "क्या तुम्हारा नियम बाईं आकृति को दाईं बनाता है?", "શું તમારો નિયમ ડાબી આકૃતિને જમણી બનાવે છે?"],
  kNote: ["The next stage has {n} tiny segments. That is very hard to draw by hand.", "अगले चरण में {n} नन्हे खंड होंगे। हाथ से बनाना बहुत कठिन है।", "આગળના તબક્કામાં {n} નાના ખંડ હશે. હાથે દોરવું બહુ અઘરું છે."],
  wSides: ["Sides: {l}", "भुजाएँ: {l}", "બાજુ: {l}"], wPts: ["Points: {l}", "बिंदु: {l}", "બિંદુ: {l}"], wLines: ["Lines: {l}", "रेखाएँ: {l}", "રેખા: {l}"],
  wSq: ["Squares: {l}", "वर्ग: {l}", "ચોરસ: {l}"], wTri: ["Little triangles: {l}", "छोटे त्रिभुज: {l}", "નાના ત્રિકોણ: {l}"], wSeg: ["Segments: {l}", "खंड: {l}", "ખંડ: {l}"],
  wKoch: ["The stage after has {n} tiny segments.", "उसके बाद के चरण में {n} नन्हे खंड हैं।", "ત્યાર પછીના તબક્કામાં {n} નાના ખંડ છે."]
});

var RR = [
  { kind: "poly", shown: [3, 4], from: 4, to: 5, td: "tdPoly", ch: ["oChSize", "oChSide", "oChPoint"], chAns: "oChSide", ru: ["rAdd2S", "rAdd1S", "rDblS"], ruAns: "rAdd1S" },
  { kind: "k", shown: [2, 3, 4], from: 4, to: 5, td: "tdK", ch: ["oChPoint", "oChRC", "oChSide"], chAns: "oChPoint", ru: ["rNewP", "rNewP1", "rTwoP"], ruAns: "rNewP" },
  { kind: "sq", shown: [1, 2, 3], from: 3, to: 4, td: "tdSq", ch: ["oChRow", "oChSize", "oChRC"], chAns: "oChRC", ru: ["rRowOnly", "rDblSq", "rRC"], ruAns: "rRC" },
  { kind: "tri", shown: [1, 2, 3, 4], from: 4, to: 5, td: "tdTri", ch: ["oChRC", "oChRowB", "oChPoint"], chAns: "oChRowB", ru: ["rRC", "rBotRow", "rTopRow"], ruAns: "rBotRow" },
  { kind: "koch", shown: [0, 1], from: 1, to: 2, td: "tdKoch", ch: ["oChSize", "oChPoint", "oChBump"], chAns: "oChBump", ru: ["rBumpOne", "rBumpAll", "rBumpCorner"], ruAns: "rBumpAll" },
  { kind: "poly", shown: [7, 8, 9, 10], from: 10, to: 11, td: "tdDeca", ch: ["oChSide", "oChSize", "oChPoint"], chAns: "oChSide", ru: ["rAdd1S", "rDblS", "rAdd2S"], ruAns: "rAdd1S" }
];
RR.forEach(function (r) { r.steps = ["pickP", "draw", "pickR"]; });
var VERB = { poly: ["vSide", "hv3Side", "sdPoly"], k: ["vPoint", "hv3Point", "sdK"], sq: ["vRow", "hv3Sq", "sdSq"], tri: ["vRow", "hv3Sq", "sdSq"], koch: ["vBump", "hv3Bump", "sdKoch"] };
var CNTK = { poly: "cntPoly", k: "cntK", sq: "cntSq", tri: "cntTri", koch: "cntKoch" };
var GEO = { kind: "", pts: [], cells: [], segs: [] }, KB = null;

/* ---- exact geometry ---- */
function polyPts(c, R, n) { var a0 = n % 2 ? -90 : -90 + 180 / n, o = [], i; for (i = 0; i < n; i++) o.push(polar(c, R, a0 + 360 * i / n)); return o; }
function cnt(kind, v) { return kind === "koch" ? 3 * Math.pow(4, v) : kind === "sq" || kind === "tri" ? v * v : v; }
function kochBump(A, B) {   /* the segment A-B becomes A, one third, the peak of an equilateral bump, two thirds (B starts the next segment); the triangle is walked clockwise, so (dy,-dx) points outward */
  var d = subP(B, A), a1 = lerpP(A, B, 1 / 3), a2 = lerpP(A, B, 2 / 3), h = Math.hypot(d[0], d[1]) / 3 * 0.8660254, nv = unitP([d[1], -d[0]]);
  return [A, a1, addP(midP(a1, a2), mulP(nv, h)), a2];
}
function kochUnit(stage) {   /* the snowflake outline of that stage for a triangle of circumradius 1 */
  var pts = [0, 1, 2].map(function (i) { return polar([0, 0], 1, -90 + 120 * i); }), st;
  for (st = 0; st < stage; st++) { var out = [], n = pts.length, i; for (i = 0; i < n; i++) out = out.concat(kochBump(pts[i], pts[(i + 1) % n])); pts = out; }
  return pts;
}
function kochXf(s, cx, cy) {   /* one scale for every stage, so a bigger stage really is more detail on the same triangle */
  if (!KB) { var p = kochUnit(3), x0 = 9, x1 = -9, y0 = 9, y1 = -9; p.forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }); KB = { c: [(x0 + x1) / 2, (y0 + y1) / 2], d: Math.max(x1 - x0, y1 - y0) }; }
  var k = s / KB.d; return function (p) { return [cx + (p[0] - KB.c[0]) * k, cy + (p[1] - KB.c[1]) * k]; };
}
function triVerts(cx, top, c, i, p) {   /* triangle p (0..2i, left to right, even = point up) of row i */
  var h = c * 0.8660254, y0 = top + i * h, y1 = y0 + h, j = p >> 1, xa = cx + (j - i / 2) * c;
  return p % 2 === 0 ? [[xa, y0], [xa - c / 2, y1], [xa + c / 2, y1]] : [[xa, y0], [xa + c, y0], [xa + c / 2, y1]];
}
function inTri(p, t) { function sg(a, b, c) { return (a[0] - c[0]) * (b[1] - c[1]) - (b[0] - c[0]) * (a[1] - c[1]); } var d1 = sg(p, t[0], t[1]), d2 = sg(p, t[1], t[2]), d3 = sg(p, t[2], t[0]); return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0)); }
function dSeg(p, a, b) { var u = subP(b, a), t = clampN(dotP(subP(p, a), u) / dotP(u, u), 0, 1); return dist(p, addP(a, mulP(u, t))); }
function rowOfIdx(i) { return Math.floor(Math.sqrt(i)); }

/* one finished shape of a sequence: v = sides | points | n (n by n squares) | rows | stage; s = its box; o.max = the biggest v of the card (keeps the cell/radius fixed along the row) */
function drawShape(g, kind, v, cx, cy, s, o) {
  o = o || {}; var fill = o.fill || C.accentPale, st = o.stroke || C.accentDark, sw = Math.max(3, s / 30), mx = o.max || v, i, j, c;
  if (kind === "poly") el("path", { d: pathOf(polyPts([cx, cy], s / 2, v)), fill: fill, stroke: st, "stroke-width": sw, "stroke-linejoin": "round" }, g);
  else if (kind === "k") {
    var P = v === 1 ? [[cx, cy]] : polyPts([cx, cy], s / 2, v);
    for (i = 0; i < v; i++) for (j = i + 1; j < v; j++) gline(g, P[i], P[j], st, Math.max(2.5, s / 40));
    P.forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: Math.max(4.5, s / 17), fill: st }, g); });
  } else if (kind === "sq") {
    c = s / mx; for (i = 0; i < v; i++) for (j = 0; j < v; j++) el("rect", { x: cx - mx * c / 2 + j * c, y: cy - mx * c / 2 + i * c, width: c, height: c, fill: fill, stroke: st, "stroke-width": Math.max(2.5, s / 45), "stroke-linejoin": "round" }, g);
  } else if (kind === "tri") {
    c = s / mx; var top = cy - mx * c * 0.8660254 / 2;
    for (i = 0; i < v; i++) for (j = 0; j <= 2 * i; j++) el("path", { d: pathOf(triVerts(cx, top, c, i, j)), fill: fill, stroke: st, "stroke-width": Math.max(2.5, s / 45), "stroke-linejoin": "round" }, g);
  } else {
    var xf = kochXf(s, cx, cy); el("path", { d: pathOf(kochUnit(v).map(xf)), fill: fill, stroke: st, "stroke-width": Math.max(2.5, s / 50), "stroke-linejoin": "round" }, g);
  }
}

/* ---- a soft colour per card (blue, orchid, amber, indigo, sky): the card, the shape and its number. No coral and no green: those already mean "wrong" and "the answer" ---- */
var SPAL = [{ bg: "#F2F7FD", fill: "#D5E4F8", st: "#2F5D8A" }, { bg: "#FBF1FA", fill: "#F1D3EE", st: "#9A3E93" }, { bg: "#FFF9E8", fill: "#FBE6A8", st: "#A97410" },
  { bg: "#F5F3FE", fill: "#DDD8F8", st: "#4B45C9" }, { bg: "#EFF8FD", fill: "#CDE9F8", st: "#2A86C4" }];
function spal(i) { return SPAL[i % SPAL.length]; }

/* ---- tap a shape to see it BIG: a full-frame overlay the shell paints after the footer (ENG.overlay); any tap, the X or Esc closes it ---- */
var ZM = null;   /* { kind, v, i } while open; never saved; cleared when a card opens */
function openZoom(kind, v, i) { ZM = { kind: kind, v: v, i: i }; sfx.pop(); R.lastAct = now(); invalidate(); }
function closeZoom() { if (!ZM) return; ZM = null; sfx.tick(); invalidate(); }
__dl("keydown", function (e) { if (e.key === "Escape") closeZoom(); });
function zoomHit(g, x, y, w, h, kind, v, i, tint) {   /* the whole card is the target (it works after the card is answered too); a small magnifier says so */
  var z = grp(g, {}), mx = x + w - 34, my = y + 34;
  el("rect", { x: x, y: y, width: w, height: h, rx: 16, fill: "transparent" }, z);
  el("circle", { cx: mx - 3, cy: my - 3, r: 10, fill: "none", stroke: tint || C.accent, "stroke-width": 4, "pointer-events": "none" }, z);
  el("path", { d: "M" + (mx + 4) + " " + (my + 4) + " l11 11", stroke: tint || C.accent, "stroke-width": 5, "stroke-linecap": "round", "pointer-events": "none" }, z);
  mkTap(z, "zoom:" + i, "zoom shape " + (i + 1), function () { openZoom(kind, v, i); }, false);
}

/* ---- actions ---- */
function commit(w) { w.hist.push(JSON.stringify({ n: w.n, pts: w.pts, joined: w.joined, cells: w.cells, bump: w.bump })); if (w.hist.length > 80) w.hist.shift(); w.diff = null; }
function undo() { var w = S.w; if (!w.hist.length) return; var o = JSON.parse(w.hist.pop()); Object.keys(o).forEach(function (k) { w[k] = o[k]; }); w.diff = null; sfx.tick(); say(stageSay()); }
function refuse(text) { sfx.miss(); say(text, "miss"); }   /* a refused action does not use up a try */
function sum(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function rowsCols(w) { var rows = 0, cols = 0, i; for (i = 0; i < 25; i++) if (w.cells[i]) { rows = Math.max(rows, Math.floor(i / 5) + 1); cols = Math.max(cols, i % 5 + 1); } return [rows, cols]; }
function triRows(w) { var n = 0, i; for (i = 0; i < 36; i++) if (w.cells[i]) n = Math.max(n, rowOfIdx(i) + 1); return n; }
function wantCells(r) { var o = [], i; for (i = 0; i < (r.kind === "sq" ? 25 : 36); i++) o.push(r.kind === "sq" ? (Math.floor(i / 5) < r.to && i % 5 < r.to ? 1 : 0) : (i < r.to * r.to ? 1 : 0)); return o; }
function setTarget(r, w) {
  if (r.kind === "poly") w.n = r.to;
  else if (r.kind === "k") { w.pts = r.to; w.joined = []; for (var i = 0; i < r.from; i++) w.joined.push(i); }
  else if (r.kind === "koch") w.bump = w.bump.map(function () { return 1; });
  else w.cells = wantCells(r);
  w.diff = null;
}
function verb() {
  var r = roundOf(), w = S.w, k = r.kind, i;
  if (k === "poly") { if (w.n >= 14) return refuse(tr("aMax")); commit(w); w.n++; sfx.pop(); say(tr("aSide", { n: w.n })); }
  else if (k === "k") { if (w.pts >= r.to) return refuse(tr("aMax")); commit(w); w.pts++; w.joined = []; sfx.pop(); say(tr("aPoint")); }
  else if (k === "sq") {
    var rc = rowsCols(w); if (rc[0] >= 5 || rc[1] >= 5) return refuse(tr("aMax")); commit(w);
    for (i = 0; i <= rc[1]; i++) w.cells[rc[0] * 5 + i] = 1;
    for (i = 0; i <= rc[0]; i++) w.cells[i * 5 + rc[1]] = 1;
    sfx.pop(); say(tr("aSq", { r: rc[0] + 1, c: rc[1] + 1 }));
  } else if (k === "tri") {
    var nr = triRows(w); if (nr >= 6) return refuse(tr("aMax")); commit(w);
    for (i = nr * nr; i <= nr * nr + 2 * nr; i++) w.cells[i] = 1;
    sfx.pop(); say(tr("aTri", { r: nr + 1 }));
  } else {
    var b = w.bump.indexOf(0); if (b < 0) return refuse(tr("aAll")); commit(w); w.bump[b] = 1; sfx.pop(); say(tr("aBump", { j: sum(w.bump), m: w.bump.length }));
  }
}
function tapBoard(x, y) {
  var w = S.w, k = roundOf().kind, r = roundOf(), i, b = -1, bd = 1e9;
  if (k === "k") {
    if (w.pts <= r.from) return;
    for (i = 0; i < w.pts - 1; i++) { var d = dist([x, y], GEO.pts[i]); if (d < 76 && d < bd) { bd = d; b = i; } }
    if (b < 0) return; commit(w); var at = w.joined.indexOf(b); if (at >= 0) w.joined.splice(at, 1); else w.joined.push(b);
    sfx.pop(); say(tr("aJoin", { j: w.joined.length, m: w.pts - 1 }));
  } else if (k === "sq") {
    GEO.cells.forEach(function (c) { if (x >= c.x && x < c.x + c.w && y >= c.y && y < c.y + c.w) b = c.idx; });
    if (b < 0) return; commit(w); w.cells[b] = w.cells[b] ? 0 : 1; sfx.pop(); say(tr("aSqN", { n: sum(w.cells) }));
  } else if (k === "tri") {
    GEO.cells.forEach(function (c) { if (inTri([x, y], c.v)) b = c.idx; });
    if (b < 0) return; commit(w); w.cells[b] = w.cells[b] ? 0 : 1; sfx.pop(); say(tr("aTriN", { n: sum(w.cells) }));
  } else if (k === "koch") {
    GEO.segs.forEach(function (s, a) { var d = dSeg([x, y], s[0], s[1]); if (d < 52 && d < bd) { bd = d; b = a; } });
    if (b < 0) return; commit(w); w.bump[b] = w.bump[b] ? 0 : 1; sfx.pop(); say(tr("aBump", { j: sum(w.bump), m: w.bump.length }));
  }
}

/* ---- the board: action step ---- */
function strip(g, r, x, y, w, h) {   /* the shapes so far, in order, top to bottom */
  var n = r.shown.length, p = Math.min(132, (h - 6) / Math.max(n, 3)), s = Math.min(p - 26, w - 60), i; y += 6;
  txt(g, tr("soFar"), x + w / 2, 58, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: w });
  for (i = 0; i < n; i++) {
    var top = y + i * p, cy = top + (p - 14) / 2;
    var pal = spal(i);
    el("rect", { x: x, y: top, width: w, height: p - 14, rx: 16, fill: pal.bg, stroke: mixHex(pal.st, "#ffffff", 0.6), "stroke-width": 3 }, g);
    drawShape(g, r.kind, r.shown[i], x + w / 2, cy, s, { max: r.to, fill: pal.fill, stroke: pal.st });
    zoomHit(g, x, top, w, p - 14, r.kind, r.shown[i], i, pal.st);
    if (i < n - 1) el("path", { d: "M" + (x + w / 2 - 10) + " " + (top + p - 12) + " l10 8 l10 -8", fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  }
}
function drawWork(g, r, w, ax, ay, aw, ah) {
  var cx = ax + aw / 2, cy = ay + ah / 2, k = r.kind, df = w.diff, i, j;
  GEO = { kind: k, pts: [], cells: [], segs: [] };
  if (k === "poly") {
    var R = Math.min(aw / 2, ah / 2) - 46, c = [cx, cy + 6];
    el("path", { d: pathOf(polyPts(c, R, r.from)), fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-dasharray": "10 12", "stroke-linejoin": "round" }, g);   /* the shape before, for comparing */
    var P = polyPts(c, R, w.n);
    var nx = spal(r.shown.length);
    el("path", { d: pathOf(P), fill: nx.fill, stroke: nx.st, "stroke-width": 7, "stroke-linejoin": "round" }, g);
    P.forEach(function (p, a) { var q = P[(a + 1) % w.n]; if (df && df.sides.indexOf(a) >= 0) gline(g, p, q, C.coral, 13); if (w.n <= 12) equalTicks(g, p, q, 1, nx.st, 14); });
    P.forEach(function (p) { el("circle", { cx: p[0], cy: p[1], r: 8, fill: nx.st }, g); });
  } else if (k === "k") {
    var Rk = Math.min(aw / 2, ah / 2) - 46, ck = [cx, cy + 8], Q = [0, 1, 2, 3, 4].map(function (a) { return polar(ck, Rk, -90 + 72 * a); });
    GEO.pts = Q.slice(0, w.pts);
    for (i = 0; i < r.from; i++) for (j = i + 1; j < r.from; j++) gline(g, Q[i], Q[j], C.accentDark, 5);
    if (w.pts > r.from) for (i = 0; i < w.pts - 1; i++) {
      if (w.joined.indexOf(i) >= 0) gline(g, Q[i], Q[w.pts - 1], C.purple, 8);
      else if (df && df.miss && df.miss.indexOf(i) >= 0) gline(g, Q[i], Q[w.pts - 1], C.coral, 9, "14 12");
    }
    for (i = 0; i < w.pts; i++) {
      var nw = i >= r.from;
      if (nw || (w.pts > r.from && w.joined.indexOf(i) < 0)) el("circle", { cx: Q[i][0], cy: Q[i][1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, g);
      pointDot(g, Q[i], "", { r: 15, fill: nw ? C.purple : C.accentDark });
    }
  } else if (k === "sq") {
    var cc = Math.min((aw - 60) / 5, (ah - 36) / 5), ox = cx - 2.5 * cc, oy = cy - 2.5 * cc;
    for (i = 0; i < 25; i++) GEO.cells.push({ idx: i, x: ox + (i % 5) * cc, y: oy + Math.floor(i / 5) * cc, w: cc });
    GEO.cells.forEach(function (q) {
      var on = w.cells[q.idx], base = Math.floor(q.idx / 5) < r.from && q.idx % 5 < r.from;
      if (!on) el("rect", { x: q.x + 3, y: q.y + 3, width: q.w - 6, height: q.w - 6, rx: 6, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "6 8" }, g);
      else el("rect", { x: q.x, y: q.y, width: q.w, height: q.w, fill: base ? C.accentPale : C.goodPale, stroke: base ? C.accentDark : C.good, "stroke-width": 4, "stroke-linejoin": "round" }, g);
    });
    if (df) df.cells.forEach(function (idx) { var q = GEO.cells[idx]; if (w.cells[idx]) el("rect", { x: q.x, y: q.y, width: q.w, height: q.w, fill: C.coral, "fill-opacity": 0.5, stroke: C.coralDark, "stroke-width": 6 }, g); else el("rect", { x: q.x + 5, y: q.y + 5, width: q.w - 10, height: q.w - 10, fill: "none", stroke: C.coralDark, "stroke-width": 6, "stroke-dasharray": "12 8" }, g); });
  } else if (k === "tri") {
    var ct = Math.min((aw - 60) / 6, (ah - 36) / (6 * 0.8660254)), top = cy - 3 * ct * 0.8660254;
    for (i = 0; i < 6; i++) for (j = 0; j <= 2 * i; j++) GEO.cells.push({ idx: i * i + j, v: triVerts(cx, top, ct, i, j) });
    GEO.cells.forEach(function (q) {
      var on = w.cells[q.idx], base = q.idx < r.from * r.from;
      el("path", { d: pathOf(q.v), fill: on ? (base ? C.accentPale : C.goodPale) : "none", stroke: on ? (base ? C.accentDark : C.good) : C.hair, "stroke-width": on ? 4 : 3, "stroke-dasharray": on ? null : "6 8", "stroke-linejoin": "round" }, g);
    });
    if (df) df.cells.forEach(function (idx) { var q = GEO.cells[idx]; el("path", { d: pathOf(q.v), fill: w.cells[idx] ? C.coral : "none", "fill-opacity": 0.5, stroke: C.coralDark, "stroke-width": 6, "stroke-dasharray": w.cells[idx] ? null : "12 8", "stroke-linejoin": "round" }, g); });
  } else {
    var xf = kochXf(Math.min(aw - 30, ah - 24), cx, cy), P1 = kochUnit(r.from).map(xf), np = P1.length, out = [];
    for (i = 0; i < np; i++) { var A = P1[i], B = P1[(i + 1) % np]; GEO.segs.push([A, B]); if (w.bump[i]) out = out.concat(kochBump(A, B)); else out.push(A); }
    var kx = spal(r.shown.length); el("path", { d: pathOf(out), fill: kx.fill, stroke: kx.st, "stroke-width": 6, "stroke-linejoin": "round" }, g);
    GEO.segs.forEach(function (s, a) {
      if (df && df.segs.indexOf(a) >= 0) gline(g, s[0], s[1], C.coral, 13);
      if (!w.bump[a]) { var m = midP(s[0], s[1]); el("circle", { cx: m[0], cy: m[1], r: 13, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "3 8", "stroke-linecap": "round" }, g); }
    });
  }
}
function readouts(r, w) {
  var k = r.kind, nb;
  if (k === "poly") return [tr("rdSides", { n: w.n })];
  if (k === "k") return [tr("rdPts", { n: w.pts }), tr("rdLines", { n: r.from * (r.from - 1) / 2 + w.joined.length })];
  if (k === "sq") return [tr("rdSq", { n: sum(w.cells) }), tr("rdRows", { n: rowsCols(w)[0] })];
  if (k === "tri") return [tr("rdTri", { n: sum(w.cells) }), tr("rdRows", { n: triRows(w) })];
  nb = sum(w.bump); return [tr("rdBump", { j: nb, m: w.bump.length }), tr("rdSeg", { n: w.bump.length + 3 * nb })];
}
function panel(g, r, w, px) {
  var ro = readouts(r, w), v = VERB[r.kind];
  pill2(g, px, 40, 330, 56, ro[0], { size: "micro" }); if (ro[1]) pill2(g, px, 104, 330, 56, ro[1], { size: "micro" });
  bbtn(g, "verb", tr(v[0]), px, 176, 330, 104, tr(v[0]), verb, { kind: "primary", size: "prompt", disabled: S.closed });
  bbtn(g, "undo", "Undo", px, 292, 330, 104, tr("undo"), undo, { kind: "ghost", size: "prompt", disabled: S.closed || !w.hist.length });
}

/* ---- the board: pick steps (shapes in a row; a wrong rule is shown next to the last two shapes) ---- */
function pickBoard(g, bw, bh, r, w, id) {
  var ax = 44, ay = 44, aw = bw - 88, ah = bh - 72, k = r.kind, n = r.shown.length, i;
  paperSheet(g, ax, ay, aw, ah);
  if (id === "pickR" && w.wrong != null && !S.closed) {
    var rule = ENG.pick(r, id).opts[w.wrong], zt = ay + 92, zb = ay + ah - 92, s2 = Math.min(200, zb - zt - 8), cy2 = (zt + zb) / 2, xa = ax + aw * 0.27, xb = ax + aw * 0.73;
    pill2(g, ax + 40, ay + 20, aw - 80, 56, tr("yourRule", { t: rule }), { size: "micro", fill: "#FDEBE8", stroke: C.coral, ink: C.coralDark });
    drawShape(g, k, r.shown[n - 2], xa, cy2, s2, { max: r.to, fill: spal(n - 2).fill, stroke: spal(n - 2).st }); drawShape(g, k, r.shown[n - 1], xb, cy2, s2, { max: r.to, fill: spal(n - 1).fill, stroke: spal(n - 1).st });
    zoomHit(g, xa - s2 / 2 - 14, cy2 - s2 / 2 - 14, s2 + 28, s2 + 28, k, r.shown[n - 2], n - 2, spal(n - 2).st); zoomHit(g, xb - s2 / 2 - 14, cy2 - s2 / 2 - 14, s2 + 28, s2 + 28, k, r.shown[n - 1], n - 1, spal(n - 1).st);
    var x1 = xa + s2 / 2 + 26, x2 = xb - s2 / 2 - 26;
    gline(g, [x1, cy2], [x2, cy2], C.inkSoft, 6); el("path", { d: "M" + (x2 - 20) + " " + (cy2 - 18) + " L" + x2 + " " + cy2 + " L" + (x2 - 20) + " " + (cy2 + 18), fill: "none", stroke: C.inkSoft, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    wrapTxt(g, tr("tCmp"), ax + 40, ay + ah - 62, aw - 80, { size: "micro", max: 2, lh: 38, fill: C.ink });
    return;
  }
  var cells = n + 1, cw = aw / cells, top = ay + 68, note = id === "pickR" && k === "koch", bot = ay + ah - (note ? 112 : 52), hh = bot - top, s = Math.min(cw - 46, hh - 52, 190), cy = top + (hh - 44) / 2;
  txt(g, tr(CNTK[k]), ax + 30, ay + 46, { size: "micro", weight: REG, fill: C.inkSoft, maxw: aw - 60 });
  for (i = 0; i <= n; i++) {
    var x = ax + 17 + i * cw, cx = x + (cw - 34) / 2, last = i === n, got = last && id === "pickR", pal = spal(i);
    el("rect", { x: x, y: top, width: cw - 34, height: hh, rx: 18, fill: got ? C.goodPale : last ? "#fff" : pal.bg, stroke: got ? C.good : last ? C.hair : mixHex(pal.st, "#ffffff", 0.6), "stroke-width": 3, "stroke-dasharray": last && !got ? "10 9" : null }, g);
    if (!last) drawShape(g, k, r.shown[i], cx, cy, s, { max: r.to, fill: pal.fill, stroke: pal.st });
    else if (got) drawShape(g, k, r.to, cx, cy, s, { max: r.to, fill: "#fff", stroke: C.goodDark });
    else txt(g, "?", cx, cy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft });
    if (!last || got) txt(g, String(cnt(k, last ? r.to : r.shown[i])), cx, top + hh - 14, { size: "micro", anchor: "middle", fill: got ? C.goodDark : pal.st });
    if (!last || got) zoomHit(g, x, top, cw - 34, hh, k, last ? r.to : r.shown[i], i, got ? C.goodDark : pal.st);
    if (!last) el("path", { d: "M" + (x + cw - 34 + 11) + " " + (cy - 12) + " l12 12 l-12 12", fill: "none", stroke: C.inkSoft, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  }
  if (note) wrapTxt(g, tr("kNote", { n: cnt("koch", r.to + 1) }), ax + 30, ay + ah - 76, aw - 60, { size: "micro", max: 2, lh: 36, fill: C.coralDark });
}

function countList(r, upto) { var o = r.shown.map(function (v) { return cnt(r.kind, v); }); o.push(cnt(r.kind, r.to)); return o.join(", "); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  modal: function () { return !!ZM; },
  overlay: function (root) {
    if (!ZM) return;
    var z = ZM, pal = spal(z.i), g = grp(root, { "data-band": "zoom" }), bgp = grp(g, { class: "np-fade" });
    el("rect", { x: 0, y: 0, width: 1600, height: 900, fill: "#1D2330", "fill-opacity": 0.62 }, bgp);
    mkTap(bgp, "zoom:bg", "close", closeZoom, false);   /* the card has no hit targets of its own, so a tap anywhere reaches this */
    var cx0 = 200, cy0 = 60, cw = 1200, ch = 780, cg = grp(g, { class: "np-cardin" });
    el("rect", { x: cx0, y: cy0, width: cw, height: ch, rx: 36, fill: pal.bg, stroke: pal.st, "stroke-width": 5, filter: "url(#fPanel)" }, cg);
    txt(cg, tr(CNTK[z.kind]) + ": " + cnt(z.kind, z.v), 800, cy0 + 96, { size: "prompt", anchor: "middle", fill: pal.st, maxw: cw - 260, sizes: ["prompt", "label", "micro"] });
    drawShape(cg, z.kind, z.v, 800, cy0 + 96 + 60 + 270, 500, { max: z.v, fill: pal.fill, stroke: pal.st });
    button(g, "zoom:x", "close", cx0 + cw - 104 - 24, cy0 + 24, 104, 104, "×", closeZoom, { kind: "ghost", size: "xl", r: 52 });
  },
  reset: function (r) {
    ZM = null;
    var w = { n: r.from, pts: r.from, joined: [], cells: [], bump: [], hist: [], diff: null, wrong: null }, i;
    if (r.kind === "sq") for (i = 0; i < 25; i++) w.cells.push(Math.floor(i / 5) < r.from && i % 5 < r.from ? 1 : 0);
    if (r.kind === "tri") for (i = 0; i < 36; i++) w.cells.push(i < r.from * r.from ? 1 : 0);
    if (r.kind === "koch") for (i = 0; i < cnt("koch", r.from); i++) w.bump.push(0);
    return w;
  },
  task: function (r, id) { return id === "pickP" ? tr("tPred") : id === "draw" ? tr(r.td) : tr("tRule"); },
  say: function (r, id) { return id === "pickP" ? tr("sayPred") : id === "draw" ? tr(VERB[r.kind][2]) : tr("sayRule"); },
  ready: function (r, id, w) { return w.hist.length > 0; },
  judge: function (r, id, w) {
    var k = r.kind, i, bad = [];
    if (k === "poly") {
      if (w.n === r.to) return null; var sd = []; for (i = r.to; i < w.n; i++) sd.push(i);
      w.diff = { sides: sd }; return { kind: w.n < r.to ? "few" : "many", a: w.n };
    }
    if (k === "k") {
      if (w.pts < r.to) return { kind: "nopt" };
      for (i = 0; i < w.pts - 1; i++) if (w.joined.indexOf(i) < 0) bad.push(i);
      if (!bad.length) return null; w.diff = { miss: bad }; return { kind: "join" };
    }
    if (k === "koch") { w.bump.forEach(function (b, a) { if (!b) bad.push(a); }); if (!bad.length) return null; w.diff = { segs: bad }; return { kind: "koch" }; }
    var want = wantCells(r); want.forEach(function (c, a) { if (c !== w.cells[a]) bad.push(a); });
    if (!bad.length) return null; w.diff = { cells: bad }; return { kind: "cells" };
  },
  reveal: function (r, id, w) { if (id === "draw") setTarget(r, w); },
  pick: function (r, id) { return id === "pickP" ? { opts: r.ch.map(function (k) { return tr(k); }), ans: tr(r.chAns) } : { opts: r.ru.map(function (k) { return tr(k); }), ans: tr(r.ruAns) }; },
  truth: function (r) { return tr(r.ruAns); },
  msg: function (r, id, kind, j) {
    var k = r.kind;
    if (id === "pickP") return kind === "right" ? tr("mPredR") : kind === "ans" ? tr("mPredA") : tr("mPredM");
    if (id === "draw") {
      if (kind === "ans") return tr("mdAns");
      if (kind === "right") return k === "poly" ? tr("mdPoly", { n: r.to }) : k === "k" ? tr("mdK", { n: r.to }) : k === "sq" ? tr("mdSq", { n: r.to }) : k === "tri" ? tr("mdTri", { n: r.to, t: r.to * r.to }) : tr("mdKoch", { n: 48 });
      return j.kind === "few" ? tr("mmFew", { a: j.a }) : j.kind === "many" ? tr("mmMany", { a: j.a }) : j.kind === "nopt" ? tr("mmNoPt") : j.kind === "join" ? tr("mmJoin") : j.kind === "koch" ? tr("mmKoch") : tr("mmCells");
    }
    if (kind === "right") return k === "koch" ? tr("mrKoch") : tr("mrRule");
    if (kind === "ans") return tr("mrA");
    S.w.wrong = S.chosen; return tr("mrM");   /* remembers which rule was picked, so the board can set it beside the last two shapes */
  },
  hints: function (r, id) { return id === "draw" ? [tr("hOr"), tr("hSay"), tr(VERB[r.kind][1])] : [tr("hOr"), tr("hSay"), tr("hPick3")]; },
  working: function (r) {
    var k = r.kind, l = countList(r), o = [];
    o.push(tr(k === "poly" ? "wSides" : k === "k" ? "wPts" : k === "sq" ? "wSq" : k === "tri" ? "wTri" : "wSeg", { l: l }));
    if (k === "k") o.push(tr("wLines", { l: r.shown.concat([r.to]).map(function (m) { return m * (m - 1) / 2; }).join(", ") }));
    o.push(tr(r.ruAns));
    if (k === "koch") o.push(tr("wKoch", { n: cnt("koch", r.to + 1) }));
    return o;
  },
  snap: function (r, w, id) {
    var k = r.kind, o = { sequence: k, shownSizes: r.shown.slice(), actions: w.hist.length, zoomOpen: !!ZM };
    if (k === "poly") o.sides = w.n; else if (k === "k") { o.points = w.pts; o.joinedToNewPoint = w.joined.length; }
    else if (k === "koch") { o.segments = w.bump.length + 3 * sum(w.bump); o.bumped = sum(w.bump); } else { o.filled = sum(w.cells); o.rows = k === "sq" ? rowsCols(w)[0] : triRows(w); }
    return o;
  },
  solve: function (r, id, w) { if (id === "draw") { commit(w); setTarget(r, w); } },
  wrong: function (r, id, w) {
    if (id !== "draw") return; commit(w);
    if (r.kind === "poly") w.n = r.to + 1; else if (r.kind === "k") { w.pts = r.to; w.joined = []; } else if (r.kind === "koch") w.bump[0] = 1; else w.cells[0] = 0;
  },
  introArt: function (g, x, y, w, h) { [3, 4, 5].forEach(function (n, i) { drawShape(g, "poly", n, x + w * (0.2 + 0.3 * i), y + h / 2, 110, { max: 5 }); }); },
  pointer: function (kind, x, y, name, moved) { if (stepId() === "draw" && kind === "up" && !moved && name === "") tapBoard(x, y); },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (isPick(id)) { pickBoard(g, bw, bh, r, w, id); return; }
    var px = bw - 40 - 330, ax = 262, ay = 68, aw = px - 24 - ax, ah = bh - 96;
    strip(g, r, 44, ay, 200, ah); paperSheet(g, ax, ay, aw, ah); drawWork(g, r, w, ax, ay, aw, ah); panel(g, r, w, px);
  },
  geo: function () { return { kind: GEO.kind, pts: GEO.pts, cells: GEO.cells.map(function (c) { return { idx: c.idx, x: c.x == null ? c.v[0][0] : c.x, y: c.y == null ? (c.v[0][1] + c.v[1][1] * 2) / 3 : c.y, w: c.w, v: c.v }; }), segs: GEO.segs, w: S.w }; },
  pillKeys: { sayPred: 0, sdPoly: 0, sdK: 0, sdSq: 0, sdKoch: 0, sayRule: 0, aSide: { n: 11 }, aPoint: 0, aJoin: { j: 4, m: 4 }, aSq: { r: 4, c: 4 }, aTri: { r: 5 }, aSqN: { n: 16 }, aTriN: { n: 25 }, aBump: { j: 12, m: 12 }, aMax: 0, aAll: 0,
    mPredR: 0, mPredM: 0, mPredA: 0, mdPoly: { n: 11 }, mdK: { n: 5 }, mdSq: { n: 4 }, mdTri: { n: 5, t: 25 }, mdKoch: { n: 48 }, mmFew: { a: 10 }, mmMany: { a: 12 }, mmNoPt: 0, mmJoin: 0, mmCells: 0, mmKoch: 0, mdAns: 0, mrRule: 0, mrKoch: 0, mrM: 0, mrA: 0,
    hOr: 0, hSay: 0, hPick3: 0, hv3Side: 0, hv3Point: 0, hv3Sq: 0, hv3Bump: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "next_shape_drawer" });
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
