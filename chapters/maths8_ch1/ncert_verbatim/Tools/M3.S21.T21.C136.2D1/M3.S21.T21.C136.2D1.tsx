// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch1_viral_newtools/class8_ch1_cube_root_tripler.html ("Cube Root Tripler", M3.S21.T21.C136.2D1; the HTML's own id was class8_ch1_cube_root_tripler).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S21.T21.C136.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Cube Root Tripler board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Cube Root Tripler"></svg>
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
/* Cube Root Tripler · M3.S21.T21.C136.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 1 A Square and A Cube.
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
var TOOL_ID = "M3.S21.T21.C136.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Cube Root Tripler
// KEY: cube_root_tripler
// PICS: hero_cuberoot

/* NCERT Ganita Prakash Grade 8 ch 1 "A Square and A Cube", cube roots by prime factorisation (grouping in threes).
   Learning object: the PRIME TILE RAIL. The child taps three matching tiles and presses Ring; a ring holds exactly three copies of one prime.
   The cube root is one tile from each ring, multiplied. A loose tile means "not a cube yet"; the smallest multiplier fills each short ring up to three.
   Every number is computed from the integer factorisation below (trial division); no floating cube root decides anything. */
Object.assign(STR, {
  title: ["Cube Root Tripler", "घनमूल ट्रिपलर", "ઘનમૂળ ટ્રિપલર"],
  blurb: ["Ring prime tiles in threes. Find the cube root.", "अभाज्य टाइलों को तीन-तीन के घेरे में रखो। घनमूल ढूँढो।", "અવિભાજ્ય ટાઇલને ત્રણ-ત્રણના ઘેરામાં મૂકો. ઘનમૂળ શોધો."],
  finishTitle: ["Cube roots by ringing in threes", "तीन-तीन के घेरे से घनमूल", "ત્રણ-ત્રણના ઘેરાથી ઘનમૂળ"],
  /* the question on the card */
  tWhy: ["A cube is a product of how many equal factors?", "घन कितने बराबर गुणनखंडों का गुणनफल है?", "ઘન કેટલા સરખા અવયવોનો ગુણાકાર છે?"],
  tRing: ["Ring the prime tiles of {n} in threes.", "{n} की अभाज्य टाइलों को तीन-तीन के घेरे में रखो।", "{n} ની અવિભાજ્ય ટાઇલને ત્રણ-ત્રણના ઘેરામાં મૂકો."],
  tTake: ["Tap one tile from each ring.", "हर घेरे से एक टाइल दबाओ।", "દરેક ઘેરામાંથી એક ટાઇલ ટેપ કરો."],
  tRoot: ["What is the cube root of {n}?", "{n} का घनमूल क्या है?", "{n} નું ઘનમૂળ શું છે?"],
  tThird: ["Whose cube root of {n} is right?", "{n} का घनमूल किसका सही है?", "{n} નું ઘનમૂળ કોનું સાચું છે?"],
  tCube: ["Is {n} a perfect cube?", "क्या {n} एक पूर्ण घन है?", "શું {n} પૂર્ણ ઘન છે?"],
  tDec: ["What shows that {n} is not a perfect cube?", "कौन-सी बात दिखाती है कि {n} पूर्ण घन नहीं है?", "કઈ બાબત બતાવે છે કે {n} પૂર્ણ ઘન નથી?"],
  tMore: ["One {p} is loose. How many more {p}s close its ring?", "एक {p} अकेला है। घेरे को और कितने {p} चाहिए?", "એક {p} એકલો છે. ઘેરાને બીજા કેટલા {p} જોઈએ?"],
  tMult: ["Multiply {n} by what, at least, to get a cube?", "{n} को कम से कम किससे गुणा करें कि घन बने?", "{n} ને ઓછામાં ઓછી કઈ સંખ્યાથી ગુણીએ કે ઘન બને?"],
  tRoot2: ["What is the cube root of {N}?", "{N} का घनमूल क्या है?", "{N} નું ઘનમૂળ શું છે?"],
  /* the classmate's claim, on the board as a given (no verdict until the child answers) */
  claimC: ["Classmate: {n} ÷ 3 = {t}", "सहपाठी: {n} ÷ 3 = {t}", "સહાધ્યાયી: {n} ÷ 3 = {t}"],
  claimR: ["Rings: one tile from each ring", "घेरे: हर घेरे से एक टाइल", "ઘેરા: દરેક ઘેરામાંથી એક ટાઇલ"],
  /* answer buttons (short: they sit in a 396-unit button) */
  oF3: ["3 equal factors", "3 बराबर गुणनखंड", "3 સરખા અવયવ"], oF2: ["2 equal factors", "2 बराबर गुणनखंड", "2 સરખા અવયવ"], oF4: ["4 equal factors", "4 बराबर गुणनखंड", "4 સરખા અવયવ"],
  oClass: ["The classmate", "सहपाठी", "સહાધ્યાયી"], oRings: ["The rings", "घेरे", "ઘેરા"], oBoth: ["Both are right", "दोनों सही हैं", "બંને સાચા છે"],
  oLeft: ["Tiles left over", "टाइल बच गईं", "ટાઇલ બાકી રહી"], oAll: ["All tiles ringed", "सब टाइल घेरे में", "બધી ટાઇલ ઘેરામાં"], oEven: ["It is even", "यह सम है", "તે યુગ્મ છે"],
  /* the pill */
  sayRing: ["Tap 3 matching tiles, then press Ring.", "3 एक-जैसी टाइल दबाओ, फिर घेरो दबाओ।", "3 સરખી ટાઇલ ટેપ કરો, પછી ઘેરો દબાવો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  sayTake: ["Tap one tile in each ring, then Check.", "हर घेरे में एक टाइल दबाओ, फिर जाँचें।", "દરેક ઘેરામાં એક ટાઇલ ટેપ કરો, પછી તપાસો."],
  rTake: ["Right! One tile from each ring.", "सही! हर घेरे से एक टाइल।", "સાચું! દરેક ઘેરામાંથી એક ટાઇલ."],
  mTwo: ["Take only ONE tile from each ring.", "हर घेरे से सिर्फ़ एक टाइल लो।", "દરેક ઘેરામાંથી ફક્ત એક ટાઇલ લો."],
  mNone: ["A ring has no tile taken. Take one.", "किसी घेरे से टाइल नहीं ली। एक लो।", "કોઈ ઘેરામાંથી ટાઇલ લીધી નથી. એક લો."],
  ansTake: ["Here is one tile from each ring.", "ये रही हर घेरे से एक टाइल।", "આ રહી દરેક ઘેરામાંથી એક ટાઇલ."],
  hTake1: ["Look at the rings you made.", "अपने बनाए घेरे देखो।", "તમે બનાવેલા ઘેરા જુઓ."],
  hTake2: ["Tap a tile, then go to the next ring.", "एक टाइल दबाओ, फिर अगले घेरे पर जाओ।", "એક ટાઇલ ટેપ કરો, પછી આગળના ઘેરા પર જાઓ."],
  hTake3: ["Every ring gives exactly one tile.", "हर घेरे से ठीक एक टाइल।", "દરેક ઘેરામાંથી બરાબર એક ટાઇલ."],
  mRing: ["Ring locked: three {p}s.", "घेरा बना: तीन {p} टाइल।", "ઘેરો બન્યો: ત્રણ {p} ટાઇલ."],
  mMix: ["A ring needs the SAME prime 3 times.", "घेरे में एक ही अभाज्य 3 बार चाहिए।", "ઘેરામાં એક જ અવિભાજ્ય 3 વાર જોઈએ."],
  mCount: ["Not 3 tiles: a ring needs exactly three.", "3 टाइल नहीं: घेरे में ठीक तीन चाहिए।", "3 ટાઇલ નથી: ઘેરામાં બરાબર ત્રણ જોઈએ."],
  mOpen: ["Ring opened. The tiles are loose again.", "घेरा खुला। टाइल फिर अलग हैं।", "ઘેરો ખૂલ્યો. ટાઇલ ફરી છૂટી છે."],
  rRing: ["Right! Your rings are correct.", "सही! तुम्हारे घेरे सही हैं।", "સાચું! તમારા ઘેરા સાચા છે."],
  mRingMore: ["More rings can be made. Look again.", "और घेरे बन सकते हैं। फिर देखो।", "વધુ ઘેરા બની શકે છે. ફરી જુઓ."],
  ansRing: ["Here are all the rings you can make.", "ये रहे सभी घेरे जो बन सकते हैं।", "આ રહ્યા બધા ઘેરા જે બની શકે."],
  rWhy: ["Yes! A cube is three equal factors.", "हाँ! घन तीन बराबर गुणनखंड है।", "હા! ઘન ત્રણ સરખા અવયવ છે."],
  missWhy2: ["n × n is a square. A cube needs more.", "n × n वर्ग है। घन को ज़्यादा चाहिए।", "n × n ચોરસ છે. ઘનને વધુ જોઈએ."],
  missWhy4: ["Too many. Count the edges at one corner.", "बहुत ज़्यादा। एक कोने के किनारे गिनो।", "ઘણા વધારે. એક ખૂણાની ધાર ગણો."],
  ansWhy: ["A cube is n × n × n: 3 equal factors.", "घन = n × n × n: 3 बराबर गुणनखंड।", "ઘન = n × n × n: 3 સરખા અવયવ."],
  rRoot: ["Right! {e} = {r}; {r}³ = {n}.", "सही! {e} = {r}; {r}³ = {n}।", "સાચું! {e} = {r}; {r}³ = {n}."],
  missRootAdd: ["Multiply the tiles; do not add them.", "टाइलों का गुणा करो, जोड़ो मत।", "ટાઇલનો ગુણાકાર કરો, સરવાળો નહીં."],
  missRootSq: ["Cube your pick. Do you get {n}?", "अपने उत्तर का घन निकालो। क्या {n} मिला?", "તમારા જવાબનો ઘન કાઢો. શું {n} મળે?"],
  ansRoot: ["The cube root of {n} is {r}.", "{n} का घनमूल {r} है।", "{n} નું ઘનમૂળ {r} છે."],
  rThird: ["Right! {r}³ = {n}, but {t}³ = {t3}.", "सही! {r}³ = {n}, पर {t}³ = {t3}।", "સાચું! {r}³ = {n}, પણ {t}³ = {t3}."],
  missThird: ["Cube both numbers. Compare with {n}.", "दोनों का घन निकालो। {n} से मिलाओ।", "બંનેનો ઘન કાઢો. {n} સાથે સરખાવો."],
  ansThird: ["The rings are right: the root is {r}.", "घेरे सही हैं: घनमूल {r} है।", "ઘેરા સાચા છે: ઘનમૂળ {r} છે."],
  rCube: ["Right! {n} is not a perfect cube.", "सही! {n} पूर्ण घन नहीं है।", "સાચું! {n} પૂર્ણ ઘન નથી."],
  missCube: ["Can {n} be written as a × a × a?", "क्या {n} को a × a × a लिख सकते हैं?", "શું {n} ને a × a × a લખી શકાય?"],
  ansCube: ["{n} is not a perfect cube.", "{n} पूर्ण घन नहीं है।", "{n} પૂર્ણ ઘન નથી."],
  rDec: ["Right! A left-over tile means no cube.", "सही! बची टाइल यानी पूर्ण घन नहीं।", "સાચું! બાકી ટાઇલ એટલે પૂર્ણ ઘન નહીં."],
  missDecAll: ["All tiles ringed would make it a cube.", "सब टाइल घेरे में होतीं तो घन होता।", "બધી ટાઇલ ઘેરામાં હોત તો ઘન બનત."],
  missDecEven: ["216 is even too, and it is a cube.", "216 भी सम है, और वह घन है।", "216 પણ યુગ્મ છે, અને તે ઘન છે."],
  ansDec: ["Tiles left over: not a perfect cube.", "टाइल बचीं: पूर्ण घन नहीं।", "ટાઇલ બાકી: પૂર્ણ ઘન નહીં."],
  rMore: ["Right! {k} more {p}s close the ring.", "सही! घेरा बंद करने को {k} और {p} चाहिए।", "સાચું! ઘેરો પૂરો કરવા {k} વધુ {p} જોઈએ."],
  missMore: ["A ring holds 3. How many are loose?", "घेरे में 3 होते हैं। कितने अकेले हैं?", "ઘેરામાં 3 હોય. કેટલા એકલા છે?"],
  ansMore: ["{k} more {p}s are needed.", "{k} और {p} चाहिए।", "{k} વધુ {p} જોઈએ."],
  rMult: ["Right! {n} × {m} = {N}, a perfect cube.", "सही! {n} × {m} = {N}, एक पूर्ण घन।", "સાચું! {n} × {m} = {N}, એક પૂર્ણ ઘન."],
  rMult2: ["Right! {n} × {m} = {N} = {c}³. Not × 2!", "सही! {n} × {m} = {N} = {c}³। 2 से नहीं!", "સાચું! {n} × {m} = {N} = {c}³. 2 થી નહીં!"],
  missMult: ["Count the copies the loose tiles need.", "अकेली टाइलों को चाहिए प्रतियाँ गिनो।", "એકલી ટાઇલને જોઈતી નકલ ગણો."],
  ansMult: ["Multiply by {m}: {n} × {m} = {N}.", "{m} से गुणा करो: {n} × {m} = {N}।", "{m} થી ગુણો: {n} × {m} = {N}."],
  /* hints */
  hRing1: ["How many copies of one prime make a ring?", "एक घेरे में एक अभाज्य की कितनी प्रतियाँ?", "એક અવિભાજ્યની કેટલી નકલ ઘેરો બનાવે?"],
  hRing2: ["Tap 3 same-number tiles, then press Ring.", "एक ही संख्या की 3 टाइल दबाओ, फिर घेरो।", "એક જ સંખ્યાની 3 ટાઇલ ટેપ કરો, પછી ઘેરો."],
  hRing3: ["Keep going. Look for tiles still loose.", "आगे बढ़ो। अभी अकेली टाइलें ढूँढो।", "આગળ વધો. હજી છૂટી ટાઇલ શોધો."],
  hWhy1: ["A square is n × n: two equal factors.", "वर्ग = n × n: दो बराबर गुणनखंड।", "ચોરસ = n × n: બે સરખા અવયવ."],
  hWhy2: ["A cube has length, breadth and height.", "घन की लंबाई, चौड़ाई और ऊँचाई होती है।", "ઘનને લંબાઈ, પહોળાઈ અને ઊંચાઈ હોય છે."],
  hWhy3: ["In a cube, each of them is the side n.", "घन में हर एक भुजा n है।", "ઘનમાં દરેક બાજુ n છે."],
  hRoot1: ["Look at the tiles you took.", "जो टाइल लीं उन्हें देखो।", "લીધેલી ટાઇલ જુઓ."],
  hRoot2: ["Multiply the tiles you took.", "जो टाइल लीं उन्हें गुणा करो।", "લીધેલી ટાઇલનો ગુણાકાર કરો."],
  hRoot3: ["Work out {e}.", "{e} निकालो।", "{e} કાઢો."],
  hThird1: ["Cube each number. Does it give {n}?", "हर संख्या का घन निकालो। क्या {n} मिलता है?", "દરેક સંખ્યાનો ઘન કાઢો. શું {n} મળે છે?"],
  hThird2: ["Check {t} × {t} × {t}.", "{t} × {t} × {t} जाँचो।", "{t} × {t} × {t} તપાસો."],
  hThird3: ["Now check {r} × {r} × {r}.", "अब {r} × {r} × {r} जाँचो।", "હવે {r} × {r} × {r} તપાસો."],
  hCube1: ["A cube is three equal factors.", "घन तीन बराबर गुणनखंड है।", "ઘન ત્રણ સરખા અવયવ છે."],
  hCube2: ["How do a cube's tiles sit in rings?", "घन की टाइलें घेरों में कैसे बैठती हैं?", "ઘનની ટાઇલ ઘેરામાં કેવી રીતે ગોઠવાય?"],
  hCube3: ["Can every tile go into a ring?", "क्या हर टाइल घेरे में जा सकती है?", "શું દરેક ટાઇલ ઘેરામાં જઈ શકે?"],
  hMore1: ["A ring holds 3 tiles.", "एक घेरे में 3 टाइल होती हैं।", "એક ઘેરામાં 3 ટાઇલ હોય છે."],
  hMore2: ["How many {p}s are in the loose ring?", "खुले घेरे में कितने {p} हैं?", "ખુલ્લા ઘેરામાં કેટલા {p} છે?"],
  hMore3: ["Subtract: 3 minus the {p}s you have.", "घटाओ: 3 में से जितने {p} हैं।", "બાદ કરો: 3 માંથી જેટલા {p} છે."],
  hMult1: ["How many more copies do loose primes need?", "अकेले अभाज्यों को और कितनी प्रतियाँ चाहिए?", "એકલા અવિભાજ્યોને બીજી કેટલી નકલ જોઈએ?"],
  hMult2: ["Fill each ring up to 3 copies.", "हर घेरे को 3 प्रतियों तक भरो।", "દરેક ઘેરો 3 નકલ સુધી ભરો."],
  hMult3: ["Multiply the copies you add.", "जो प्रतियाँ जोड़ो उन्हें गुणा करो।", "ઉમેરેલી નકલનો ગુણાકાર કરો."],
  /* the working card, the board labels and buttons */
  wRings: ["Rings: {l}", "घेरे: {l}", "ઘેરા: {l}"], wRoot: ["Cube root = {e} = {r}", "घनमूल = {e} = {r}", "ઘનમૂળ = {e} = {r}"], wRoot1: ["Cube root = {r}", "घनमूल = {r}", "ઘનમૂળ = {r}"],
  wLeft: ["Left over: {l}", "बची: {l}", "બાકી: {l}"], wNot: ["{n} is not a perfect cube.", "{n} पूर्ण घन नहीं है।", "{n} પૂર્ણ ઘન નથી."],
  wMult: ["Multiply by {m}: {n} × {m} = {N}", "{m} से गुणा: {n} × {m} = {N}", "{m} થી ગુણાકાર: {n} × {m} = {N}"],
  wThird: ["A third of {n} is {t}, but {t}³ = {t3}.", "{n} का तिहाई {t} है, पर {t}³ = {t3}।", "{n} નો ત્રીજો ભાગ {t} છે, પણ {t}³ = {t3}."],
  wContrast: ["A square needs 1 more copy; a cube can need 2.", "वर्ग में 1 और प्रति चाहिए; घन में 2 तक।", "ચોરસમાં 1 વધુ નકલ; ઘનમાં 2 સુધી."],
  cRings: ["Rings: {n}", "घेरे: {n}", "ઘેરા: {n}"], cLeft: ["Left over: {n}", "बची: {n}", "બાકી: {n}"], cSel: ["Chosen: {n}", "चुनी: {n}", "પસંદ: {n}"],
  blocks: ["{n} blocks", "{n} ब्लॉक", "{n} બ્લોક"], bRing: ["Ring", "घेरो", "ઘેરો"]
});

/* ---------------------------------------------------------------- the maths: integer factorisation, exact */
var SUP = ["⁰", "¹", "²", "³", "⁴", "⁵", "⁶", "⁷", "⁸", "⁹"];
function supOf(e) { return String(e).split("").map(function (c) { return SUP[+c]; }).join(""); }
function primesOf(n) { var out = [], d = 2; while (d * d <= n) { while (n % d === 0) { out.push(d); n = n / d; } d++; } if (n > 1) out.push(n); return out; }
function facts(n) {
  var ps = primesOf(n), m = {}, ks, rings = 0, left = 0, root = 1, mult = 1;
  ps.forEach(function (p) { m[p] = (m[p] || 0) + 1; });
  ks = Object.keys(m).map(Number).sort(function (a, b) { return a - b; });
  ks.forEach(function (p) { var e = m[p], q = Math.floor(e / 3), rem = e % 3; rings += q; left += rem; root *= Math.pow(p, q); mult *= Math.pow(p, (3 - rem) % 3); });
  return { ps: ps, m: m, ks: ks, rings: rings, left: left, cube: left === 0, root: root, mult: mult };
}
function canon(ps) {   /* the rings that can be made: for each prime, its tiles in threes (indexes into ps) */
  var by = {}, out = [];
  ps.forEach(function (p, i) { (by[p] = by[p] || []).push(i); });
  Object.keys(by).map(Number).sort(function (a, b) { return a - b; }).forEach(function (p) { var a = by[p]; for (var k = 0; k + 3 <= a.length; k += 3) out.push(a.slice(k, k + 3)); });
  return out;
}
function facBody(ps) {   /* "2 × 2 × 2 × 3 × 3 × 3", or the exponent form when it would not fit */
  if (ps.length <= 7) return ps.join(" × ");
  var m = {}, out = []; ps.forEach(function (p) { m[p] = (m[p] || 0) + 1; });
  Object.keys(m).map(Number).sort(function (a, b) { return a - b; }).forEach(function (p) { out.push(m[p] > 1 ? p + supOf(m[p]) : String(p)); });
  return out.join(" × ");
}
function leftList(f) { var o = []; f.ks.forEach(function (p) { for (var i = 0; i < f.m[p] % 3; i++) o.push(p); }); return o.join(", "); }
function rootPrimes(f) { return canon(f.ps).map(function (rg) { return f.ps[rg[0]]; }); }   /* one prime from each ring */
function cube3(a) { return a + " × " + a + " × " + a; }

/* "take": the child taps one tile from each ring (the tool never writes the product row for them); the answer position of each pick is set per step (pos) */
var RR = [
  { n: 216, steps: ["pickWhy", "ring", "take", "pickRoot"], kind: "root", pos: { pickWhy: 1, pickRoot: 2 } },
  { n: 27, steps: ["ring", "pickThird"], kind: "third", pos: { pickThird: 0 } },
  { n: 3375, steps: ["ring", "take", "pickRoot"], kind: "root", pos: { pickRoot: 1 } },
  { n: 500, steps: ["ring", "pickCube", "pickDecide"], kind: "cube", pos: { pickDecide: 2 } },
  { n: 200, steps: ["ring", "pickMult", "take", "pickRoot2"], kind: "mult", md: [2, 25], pos: { pickMult: 0, pickRoot2: 1 } },
  { n: 128, steps: ["ring", "pickMore", "pickMult"], kind: "mult", md: [2, 8], contrast: true, pos: { pickMult: 2 } }
];
RR.forEach(function (r) {
  r.f = facts(r.n); r.m = r.f.mult; r.N = r.n * r.m; r.fN = facts(r.N); r.t = r.n / 3; r.t3 = r.t * r.t * r.t;
  if (r.kind === "cube" ? r.f.cube : !(r.kind === "mult" ? r.fN.cube : r.f.cube)) throw new Error("round data is not what its kind says: " + r.n);
  /* the loose tiles are laid out in a fixed mixed order (sorted tiles would already show the groups) */
  var a = r.f.ps.map(function (p, i) { return i; }), s = r.n, i, j, t;
  for (i = a.length - 1; i > 0; i--) { s = (s * 9301 + 49297) % 233280; j = Math.floor(s / 233280 * (i + 1)); t = a[i]; a[i] = a[j]; a[j] = t; }
  r.ord = a;
});
var CG = { tiles: [], ring: null, reset: null };
function ringOf(w, i) { for (var k = 0; k < w.rings.length; k++) if (w.rings[k].indexOf(i) >= 0) return k; return -1; }
function tookByRing(v, w) {   /* how many tiles the child took from each ring of the view */
  return v.rings.map(function (rg) { return w.took.filter(function (i) { return rg.indexOf(i) >= 0; }).length; });
}
function cubeRootOf(n) { var a = 0; while ((a + 1) * (a + 1) * (a + 1) <= n) a++; return a * a * a === n ? a : null; }   /* by counting up, not by factors: the selfcheck's second route */
function showMultNow(r) { return r.kind === "mult" && (S.closed || S.si > r.steps.indexOf("pickMult")); }
function viewOf(r, w) {   /* what the rail shows: the child's own rings, or (after the multiplier is found) the multiplied number fully ringed */
  var ps, added = [], rings;
  if (showMultNow(r)) {
    var seen = {}; ps = r.fN.ps.slice();
    ps.forEach(function (p, i) { seen[p] = (seen[p] || 0) + 1; added[i] = seen[p] > (r.f.m[p] || 0); });
    rings = canon(ps); return { ps: ps, added: added, rings: rings, show: true, f: r.fN, n: r.N };
  }
  return { ps: r.f.ps, added: added, rings: w.rings, show: false, f: r.f, n: r.n };
}
function facText(n, f) { return n + " = " + facBody(f.ps); }

/* ---------------------------------------------------------------- actions */
function tapTile(i) {
  var w = S.w, k = ringOf(w, i);
  if (k >= 0) { w.rings.splice(k, 1); w.sel = []; sfx.tick(); say(tr("mOpen"), "info"); return; }
  var j = w.sel.indexOf(i); if (j >= 0) w.sel.splice(j, 1); else w.sel.push(i);
  sfx.tick();
}
function refuse(text) { var w = S.w; w.shake = w.sel.slice(); w.sel = []; w.refuseAt = now(); softMiss(text); tween(560); }
function ringNow() {
  var w = S.w, r = roundOf(), ps = r.f.ps, sel = w.sel, kinds = {}, p;
  if (!sel.length) return;
  sel.forEach(function (i) { kinds[ps[i]] = 1; });
  if (Object.keys(kinds).length > 1) { refuse(tr("mMix")); return; }
  if (sel.length !== 3) { refuse(tr("mCount")); return; }
  p = ps[sel[0]]; w.rings.push(sel.slice().sort(function (a, b) { return a - b; })); w.sel = []; sfx.ok(); say(tr("mRing", { p: p }), "good");
}
function openAll() { var w = S.w; w.rings = []; w.sel = []; sfx.tick(); }
function takeTile(i) { var w = S.w, j = w.took.indexOf(i); if (j >= 0) w.took.splice(j, 1); else w.took.push(i); sfx.tick(); }

/* ---------------------------------------------------------------- the pictures (all drawn: exact tiles, exact cube) */
var TILE = ["#E3ECF6", "#2F5D8A"];   /* one colour for every prime: a colour per prime would do the matching for the child */
function tileDraw(g, x, y, s, p, o) {
  o = o || {}; var col = TILE, fs = Math.max(28, Math.round(s * 0.55));
  var tg = grp(g, o.hit ? { class: "btn" + (o.shake ? " np-shake" : ""), style: o.shake || null } : {});
  el("rect", { class: "face", x: x, y: y, width: s, height: s, rx: Math.min(22, s * 0.2), fill: o.added ? "#fff" : col[0], stroke: o.sel ? C.purple : col[1], "stroke-width": o.sel ? 8 : 4, "stroke-dasharray": o.added ? "10 8" : null }, tg);
  txt(tg, String(p), x + s / 2, y + s / 2 + fs * 0.35, { size: "xl", anchor: "middle", fill: C.ink }).setAttribute("font-size", fs);
  if (o.hit) {
    if (s < TOUCH) el("rect", { x: x - (TOUCH - s) / 2, y: y - (TOUCH - s) / 2, width: TOUCH, height: TOUCH, fill: "transparent" }, tg);
    mkTap(tg, "tile:" + o.i, "tile " + p, A(o.hit), false);
  }
  return tg;
}
function isoCube(g, cx, cy, L, n, solid) {   /* a cube of side n: three visible faces, each cut into n x n cells, so the grid shows the exact layers */
  var s3 = 0.8660254, e1 = [s3 * L, -0.5 * L], e2 = [-s3 * L, -0.5 * L], e3 = [0, L];
  function at(a, b, ea, eb) { return [cx + ea[0] * a + eb[0] * b, cy + ea[1] * a + eb[1] * b]; }
  [{ a: e1, b: e2, fill: "#D6E4F5" }, { a: e2, b: e3, fill: "#A9C4E6" }, { a: e1, b: e3, fill: "#86AAD6" }].forEach(function (F) {
    var P = [at(0, 0, F.a, F.b), at(1, 0, F.a, F.b), at(1, 1, F.a, F.b), at(0, 1, F.a, F.b)], k, t;
    if (solid) {
      el("path", { d: pathOf(P), fill: F.fill, stroke: C.accentDark, "stroke-width": 4, "stroke-linejoin": "round" }, g);
      for (k = 1; k < n; k++) {
        t = k / n;
        el("line", { x1: at(t, 0, F.a, F.b)[0], y1: at(t, 0, F.a, F.b)[1], x2: at(t, 1, F.a, F.b)[0], y2: at(t, 1, F.a, F.b)[1], stroke: "#fff", "stroke-width": 1.6, "stroke-opacity": 0.85 }, g);
        el("line", { x1: at(0, t, F.a, F.b)[0], y1: at(0, t, F.a, F.b)[1], x2: at(1, t, F.a, F.b)[0], y2: at(1, t, F.a, F.b)[1], stroke: "#fff", "stroke-width": 1.6, "stroke-opacity": 0.85 }, g);
      }
    } else el("path", { d: pathOf(P), fill: "none", stroke: C.accent, "stroke-width": 4, "stroke-dasharray": "10 10", "stroke-linejoin": "round", opacity: 0.7 }, g);
  });
}
function cubeColumn(g, cx0, r, v) {
  var cxm = cx0 + 145, L = 96, cy = 52 + L, solid = S.closed && v.f.cube && r.kind !== "cube", n = v.f.root;
  g = grp(g, { "data-fig": "cube" });
  isoCube(g, cxm, cy, L, solid ? n : 1, solid);
  if (!solid) { var qm = txt(g, "?", cxm, cy + 20, { size: "xl", anchor: "middle", fill: C.accent }); qm.setAttribute("stroke", C.cloth); qm.setAttribute("stroke-width", 9); qm.setAttribute("paint-order", "stroke"); qm.setAttribute("stroke-linejoin", "round"); }
  else {
    chip(g, cxm - 82, cy + 0.75 * L + 22, String(n), { size: "micro", minw: 56 });
    chip(g, cxm + 82, cy + 0.75 * L + 22, String(n), { size: "micro", minw: 56 });
  }
  pill2(g, cxm - 135, cy + L + 52, 270, 48, tr("blocks", { n: v.n }), { size: "micro", ink: C.ink });
  if (solid) pill2(g, cxm - 135, cy + L + 108, 270, 48, cube3(n), { size: "micro", ink: C.goodDark, fill: C.goodPale, stroke: C.good });   /* the n × n × n line is the "why": it would answer "how many equal factors" */
}
function mark(g, cx, cy, ok) {
  el("circle", { cx: cx, cy: cy, r: 20, fill: ok ? C.good : C.coral }, g);
  if (ok) tickMark(g, cx, cy + 1, 15, "#fff");
  else el("path", { d: "M" + (cx - 8) + " " + (cy - 8) + " L" + (cx + 8) + " " + (cy + 8) + " M" + (cx + 8) + " " + (cy - 8) + " L" + (cx - 8) + " " + (cy + 8), stroke: "#fff", "stroke-width": 4.5, "stroke-linecap": "round" }, g);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { sel: [], rings: [], took: [], shake: [], refuseAt: 0 }; },
  task: function (r, id) {
    switch (id) {
      case "ring": return tr("tRing", { n: r.n });
      case "take": return tr("tTake");
      case "pickWhy": return tr("tWhy");
      case "pickRoot": return tr("tRoot", { n: r.n });
      case "pickRoot2": return tr("tRoot2", { n: r.n, m: r.m, N: r.N });
      case "pickThird": return tr("tThird", { n: r.n });
      case "pickCube": return tr("tCube", { n: r.n });
      case "pickDecide": return tr("tDec", { n: r.n });
      case "pickMore": return tr("tMore", { p: shortPrime(r) });
      default: return tr("tMult", { n: r.n });
    }
  },
  say: function (r, id) { return id === "ring" ? tr("sayRing") : id === "take" ? tr("sayTake") : tr("sayPick"); },
  ready: function (r, id, w) { return id === "ring" ? w.rings.length >= 1 : id === "take" ? w.took.length >= 1 : true; },
  judge: function (r, id, w) {
    if (id === "ring") return w.rings.length !== r.f.rings ? { kind: "more" } : null;
    if (id === "take") { var c = tookByRing(viewOf(r, w), w); return c.some(function (k) { return k > 1; }) ? { kind: "two" } : c.indexOf(0) >= 0 ? { kind: "none" } : null; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "ring") { w.rings = canon(r.f.ps); w.sel = []; }
    if (id === "take") w.took = viewOf(r, w).rings.map(function (rg) { return rg[0]; });
  },
  pick: function (r, id) {
    var ans, ds, f = id === "pickRoot2" ? r.fN : r.f, rt, sum, opts, pos;
    switch (id) {
      case "pickWhy": ans = tr("oF3"); ds = [tr("oF2"), tr("oF4")]; break;
      case "pickThird": ans = tr("oRings"); ds = [tr("oClass"), tr("oBoth")]; break;
      case "pickCube": return { opts: [tr("yes"), tr("no")], ans: r.f.cube ? tr("yes") : tr("no") };
      case "pickDecide": ans = tr("oLeft"); ds = [tr("oAll"), tr("oEven")]; break;
      case "pickMore": { var k = moreCount(r); return { opts: ["1", "2", "3"], ans: String(k) }; }
      case "pickMult": ans = String(r.m); ds = r.md.map(String); break;
      default:   /* pickRoot, pickRoot2: the root, the SUM of the ring tiles, the square of the root */
        rt = f.root; sum = rootPrimes(f).reduce(function (a, b) { return a + b; }, 0); if (sum === rt) sum += 1;
        ans = String(rt); ds = [String(sum), String(rt * rt)];
    }
    pos = r.pos[id] % (ds.length + 1); opts = ds.slice(); opts.splice(pos, 0, ans);
    return { opts: opts, ans: ans };
  },
  truth: function (r) { return ENG.pick(r, r.steps[r.steps.length - 1]).ans; },
  msg: function (r, id, kind, j) {
    var f = id === "pickRoot2" ? r.fN : r.f, N = id === "pickRoot2" ? r.N : r.n, e = rootPrimes(f).join(" × ");
    var p = isPick(id) ? ENG.pick(r, id) : null, got = p && typeof S.chosen === "number" ? p.opts[S.chosen] : null;   /* the option the child picked: a wrong-answer message is about THAT option */
    switch (id) {
      case "ring": return kind === "right" ? tr("rRing") : kind === "ans" ? tr("ansRing") : tr("mRingMore");
      case "take": return kind === "right" ? tr("rTake") : kind === "ans" ? tr("ansTake") : tr(j && j.kind === "two" ? "mTwo" : "mNone");
      case "pickWhy": return kind === "right" ? tr("rWhy") : kind === "ans" ? tr("ansWhy") : tr(got === tr("oF4") ? "missWhy4" : "missWhy2");
      case "pickRoot": case "pickRoot2": return kind === "right" ? tr("rRoot", { e: e, r: f.root, n: N }) : kind === "ans" ? tr("ansRoot", { n: N, r: f.root }) : got === String(f.root * f.root) ? tr("missRootSq", { n: N }) : tr("missRootAdd");
      case "pickThird": return kind === "right" ? tr("rThird", { r: r.f.root, n: r.n, t: r.t, t3: r.t3 }) : kind === "ans" ? tr("ansThird", { r: r.f.root }) : tr("missThird", { n: r.n });
      case "pickCube": return kind === "right" ? tr("rCube", { n: r.n }) : kind === "ans" ? tr("ansCube", { n: r.n }) : tr("missCube", { n: r.n });
      case "pickDecide": return kind === "right" ? tr("rDec") : kind === "ans" ? tr("ansDec") : tr(got === tr("oEven") ? "missDecEven" : "missDecAll");
      case "pickMore": return kind === "right" ? tr("rMore", { k: moreCount(r), p: shortPrime(r) }) : kind === "ans" ? tr("ansMore", { k: moreCount(r), p: shortPrime(r) }) : tr("missMore");
      default: return kind === "right" ? tr(r.contrast ? "rMult2" : "rMult", { n: r.n, m: r.m, N: r.N, c: r.fN.root }) : kind === "ans" ? tr("ansMult", { n: r.n, m: r.m, N: r.N }) : tr("missMult");
    }
  },
  hints: function (r, id) {
    var f = id === "pickRoot2" ? r.fN : r.f;
    switch (id) {
      case "ring": return [tr("hRing1"), tr("hRing2"), tr("hRing3")];
      case "take": return [tr("hTake1"), tr("hTake2"), tr("hTake3")];
      case "pickWhy": return [tr("hWhy1"), tr("hWhy2"), tr("hWhy3")];
      case "pickRoot": case "pickRoot2": return [tr("hRoot1"), tr("hRoot2"), tr("hRoot3", { e: rootPrimes(f).join(" × ") })];
      case "pickThird": return [tr("hThird1", { n: r.n }), tr("hThird2", { t: r.t }), tr("hThird3", { r: r.f.root })];
      case "pickCube": case "pickDecide": return [tr("hCube1"), tr("hCube2"), tr("hCube3")];
      case "pickMore": return [tr("hMore1"), tr("hMore2", { p: shortPrime(r) }), tr("hMore3", { p: shortPrime(r) })];
      default: return [tr("hMult1"), tr("hMult2"), tr("hMult3")];
    }
  },
  working: function (r) {
    var f = r.f, cr = canon(f.ps), L = [], c, a;
    L.push(facText(r.n, f));
    L.push(tr("wRings", { l: cr.map(function (rg) { return "(" + rg.map(function (i) { return f.ps[i]; }).join(" ") + ")"; }).join(" ") }));
    if (r.kind === "root" || r.kind === "third") {
      var rp = rootPrimes(f);
      L.push(rp.length > 1 ? tr("wRoot", { e: rp.join(" × "), r: f.root }) : tr("wRoot1", { r: f.root }));
      L.push(cube3(f.root) + " = " + r.n);
      if (r.kind === "third") L.push(tr("wThird", { n: r.n, t: r.t, t3: r.t3 }));
    } else if (r.kind === "cube") {
      a = 1; while (Math.pow(a + 1, 3) <= r.n) a++;
      L.push(tr("wLeft", { l: leftList(f) })); L.push(tr("wNot", { n: r.n }));
      L.push(a + "³ = " + Math.pow(a, 3) + " < " + r.n + " < " + Math.pow(a + 1, 3) + " = " + (a + 1) + "³");
    } else {
      c = r.fN.root;
      L.push(tr("wLeft", { l: leftList(f) })); L.push(tr("wMult", { n: r.n, m: r.m, N: r.N }));
      L.push(facText(r.N, r.fN)); L.push(cube3(c) + " = " + r.N);
      if (r.contrast) L.push(tr("wContrast"));
    }
    return L;
  },
  snap: function (r, w, id) {
    var o = { number: r.n, ringsMade: w.rings.length, tilesChosen: w.sel.length, tilesTaken: w.took.length };
    if (S.closed) { o.tilesLeftLoose = r.f.left; o.cubeRoot = r.kind === "mult" ? r.fN.root : r.f.cube ? r.f.root : null; o.smallestMultiplier = r.f.mult; }   /* the left-over count answers "is it a cube": only after the round */
    return o;
  },
  secrets: function (r, id, w) {   /* what must not be on screen before the child answers this step */
    var o = [facText(r.n, r.f)], fr = viewOf(r, w).f;   /* after the multiplier: the multiplied number */
    r.f.ks.forEach(function (p) { if (r.f.m[p] >= 3) o.push(p + "³"); });
    if (id === "ring" || id === "pickCube" || id === "pickDecide" || id === "pickMore" || id === "pickMult") o.push(tr("cLeft", { n: r.f.left }));
    if (id === "pickWhy") o.push("n × n × n");
    if ((id === "take" || id === "pickRoot" || id === "pickRoot2") && fr.root !== RR.length) o.push(String(fr.root), cube3(fr.root));   /* (a root equal to the round count would match the "Score a of 6" line) */
    if (id === "pickThird") o.push(String(r.t3), cube3(r.t), cube3(r.f.root));
    if (id === "pickMult") o.push(r.n + " × " + r.m);
    return o;
  },
  selfcheck: function () {   /* every stored answer re-derived by counting up (no factorisation) */
    var bad = [];
    RR.forEach(function (r) {
      var rt = cubeRootOf(r.n), m = 1;
      while (cubeRootOf(r.n * m) == null) m++;
      if ((rt != null) !== r.f.cube) bad.push(r.n + ": cube? " + r.f.cube);
      if (rt != null && rt !== r.f.root) bad.push(r.n + ": root " + r.f.root + " vs " + rt);
      if (m !== r.m) bad.push(r.n + ": multiplier " + r.m + " vs " + m);
      if (r.kind === "mult" && cubeRootOf(r.N) !== r.fN.root) bad.push(r.N + ": root " + r.fN.root);
      if (canon(r.f.ps).length !== r.f.rings) bad.push(r.n + ": rings");
      r.steps.forEach(function (id) {
        if (!isPick(id)) return; var p = ENG.pick(r, id);
        if (p.opts.indexOf(p.ans) < 0 || p.opts.filter(function (x) { return x === p.ans; }).length !== 1) bad.push(r.n + " " + id + ": answer not once in the options");
        if (id === "pickRoot" && p.ans !== String(rt)) bad.push(r.n + " pickRoot " + p.ans);
        if (id === "pickRoot2" && p.ans !== String(cubeRootOf(r.N))) bad.push(r.N + " pickRoot2 " + p.ans);
        if (id === "pickMult" && p.ans !== String(m)) bad.push(r.n + " pickMult " + p.ans);
        if (id === "pickMore") { var e = r.f.ps.filter(function (q) { return q === shortPrime(r); }).length; if (p.ans !== String(3 - e % 3)) bad.push(r.n + " pickMore " + p.ans); }
        if (id === "pickThird" && (cubeRootOf(r.n) === r.t || r.t3 === r.n)) bad.push(r.n + " pickThird: the third is the root");
      });
    });
    return bad;
  },
  solve: function (r, id, w) { if (id === "ring" || id === "take") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "ring") { w.rings = r.f.rings >= 2 ? canon(r.f.ps).slice(0, 1) : []; w.sel = []; }
    if (id === "take") w.took = viewOf(r, w).rings[0].slice(0, 2);   /* two tiles from one ring */
  },
  introArt: function (g, x, y, w, h) {
    var cx = x + w / 2, cy = y + h / 2;
    el("rect", { x: cx - 190, y: cy - 20, width: 190, height: 150, rx: 24, fill: "#fff", stroke: C.good, "stroke-width": 5 }, g);
    [0, 1, 2].forEach(function (k) { tileDraw(g, cx - 180 + k * 60, cy + 12, 52, 2); });
    isoCube(g, cx + 130, cy + 40, 70, 2, true);
  },
  geo: function () { return { step: stepId(), tiles: CG.tiles, ring: CG.ring, reset: CG.reset, sel: S.w.sel, rings: S.w.rings, took: S.w.took }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), v = viewOf(r, w), colW = 290, cx0 = bw - 44 - colW, lx0 = 44, AW = cx0 - 20 - lx0, i;
    var rowD = Math.min(344, bh - 140), cyR = 218, IT = null;
    if (id === "ring" && !S.closed) IT = function (k) { return function () { tapTile(k); }; };
    if (id === "take" && !S.closed) IT = function (k) { return function () { takeTile(k); }; };
    CG.tiles = []; CG.ring = null; CG.reset = null;
    /* the factorisation, the counters and the p³ under each ring are the "why": they are written only after the round is answered */
    if (S.closed) {
      txt(g, v.show ? r.n + " × " + r.m + " = " + r.N + " = " + facBody(v.f.ps) : facText(r.n, r.f), lx0, 72, { size: "label", fill: C.ink, maxw: AW, sizes: ["label", "micro"] });
      var inR = 0; v.rings.forEach(function (rg) { inR += rg.length; });
      var t1 = tr("cRings", { n: v.rings.length }), t2 = tr("cLeft", { n: v.ps.length - inR }), w1 = measure(t1, T.micro) + 34, w2 = measure(t2, T.micro) + 34;
      chip(g, lx0 + w1 / 2, 118, t1, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
      chip(g, lx0 + w1 + 14 + w2 / 2, 118, t2, { size: "micro" });
    } else if (v.show) txt(g, r.n + " × " + r.m + " = " + r.N, lx0, 72, { size: "label", fill: C.ink, maxw: AW, sizes: ["label", "micro"] });   /* the multiplier the child just found */
    /* the rail: rings first (each a band round three tiles), then the loose tiles in a mixed order */
    var rail = grp(g, { "data-fig": "rail" }), items = [], isIn = {}, tw = 104, tot, x, gapT = 20, RP = 14, RG = 8;
    v.rings.forEach(function (rg) { rg.forEach(function (k) { isIn[k] = 1; }); items.push({ ring: rg }); });
    (v.show ? v.ps.map(function (p, k) { return k; }) : r.ord).forEach(function (k) { if (!isIn[k]) items.push({ tile: k }); });
    function railW(s) { var t = 0; items.forEach(function (it) { t += it.ring ? 3 * s + 2 * RG + 2 * RP : s; }); return t + Math.max(0, items.length - 1) * gapT; }
    while (tw > 52 && railW(tw) > AW) tw -= 2;
    tot = railW(tw); x = lx0 + (AW - tot) / 2;
    var shaking = anim(w.refuseAt, 500), lifted = id === "ring" ? w.sel : w.took;
    function oneTile(k, tx, ty) {
      var sel = lifted.indexOf(k) >= 0, hit = IT && (id === "ring" || isIn[k]) ? IT(k) : null;
      tileDraw(rail, tx, sel ? ty - 12 : ty, tw, v.ps[k], { sel: sel, added: v.added[k], hit: hit, i: k, shake: shaking && w.shake && w.shake.indexOf(k) >= 0 ? shaking : null });
      CG.tiles.push({ i: k, p: v.ps[k], x: tx + tw / 2, y: ty + tw / 2, ringed: !!isIn[k] });
    }
    items.forEach(function (it) {
      if (it.ring) {
        var bwid = 3 * tw + 2 * RG + 2 * RP;
        el("rect", { x: x, y: cyR - tw / 2 - RP, width: bwid, height: tw + 2 * RP, rx: 26, fill: "#fff", stroke: C.good, "stroke-width": 5 }, rail);
        it.ring.forEach(function (k, j) { oneTile(k, x + RP + j * (tw + RG), cyR - tw / 2); });
        if (S.closed) txt(rail, v.ps[it.ring[0]] + supOf(3), x + bwid / 2, cyR + tw / 2 + RP + 36, { size: "micro", anchor: "middle", fill: C.goodDark });
        x += bwid + gapT;
      } else { oneTile(it.tile, x, cyR - tw / 2); x += tw + gapT; }
    });
    /* below the rail */
    if (id === "ring") {
      var off = S.closed;
      bbtn(g, "ring", "Ring", lx0, rowD, 300, 104, tr("bRing"), ringNow, { kind: "primary", size: "prompt", disabled: off || !w.sel.length });
      bbtn(g, "reset", "Reset", lx0 + 316, rowD, 250, 104, tr("reset"), openAll, { kind: "ghost", size: "prompt", disabled: off || (!w.rings.length && !w.sel.length) });
      CG.ring = [lx0 + 150, rowD + 52]; CG.reset = [lx0 + 316 + 125, rowD + 52];
      if (!S.closed) chip(g, lx0 + 582 + 100, rowD + 52, tr("cSel", { n: w.sel.length }), { size: "micro", minw: 200 });
    } else if (id === "take" || id === "pickRoot" || id === "pickRoot2") {   /* the product row holds only the tiles the child took, in ring order */
      var ri = function (k) { for (var q = 0; q < v.rings.length; q++) if (v.rings[q].indexOf(k) >= 0) return q; return 99; };
      var tk = w.took.slice().sort(function (a, b) { return ri(a) - ri(b) || a - b; }), s = 76, gp = 56, px = lx0, k;
      var row = grp(g, { "data-own": "took" });
      if (!tk.length) { el("rect", { x: px, y: rowD + 14, width: s, height: s, rx: 15, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "8 8" }, row); px += s + gp; txt(row, "=", px - gp / 2, rowD + 14 + s / 2 + 14, { size: "prompt", anchor: "middle", fill: C.inkSoft }); }
      for (k = 0; k < tk.length; k++) {
        tileDraw(row, px, rowD + 14, s, v.ps[tk[k]]);
        txt(row, k < tk.length - 1 ? "×" : "=", px + s + gp / 2, rowD + 14 + s / 2 + 14, { size: "prompt", anchor: "middle", fill: C.inkSoft });
        px += s + gp;
      }
      pill2(g, px, rowD + 14, 150, s, S.closed ? String(v.f.root) : "?", { size: "xl", fill: S.closed ? C.goodPale : "#fff", stroke: S.closed ? C.good : C.hair, ink: S.closed ? C.goodDark : C.inkSoft });
    } else if (id === "pickThird") {
      if (S.closed) {   /* the verdict, only after the child has answered */
        mark(g, lx0 + 22, rowD + 30, false);
        txt(g, r.n + " ÷ 3 = " + r.t + "  →  " + cube3(r.t) + " = " + r.t3, lx0 + 60, rowD + 42, { size: "micro", fill: C.ink, maxw: AW - 60, sizes: ["micro"] });
        mark(g, lx0 + 22, rowD + 90, true);
        txt(g, tr("oRings") + ": " + r.f.root + "  →  " + cube3(r.f.root) + " = " + r.n, lx0 + 60, rowD + 102, { size: "micro", fill: C.ink, maxw: AW - 60, sizes: ["micro"] });
      } else {   /* the two claims, as given: no tick, no cross, no cube worked out */
        chip(g, lx0 + (measure(tr("claimC", { n: r.n, t: r.t }), T.label) + 34) / 2, rowD + 30, tr("claimC", { n: r.n, t: r.t }), { size: "label", h: 56, fill: C.warmPale, stroke: C.warm });
        chip(g, lx0 + (measure(tr("claimR"), T.label) + 34) / 2, rowD + 102, tr("claimR"), { size: "label", h: 56, fill: C.goodPale, stroke: C.good });
      }
    } else if (id === "pickMult" && !S.closed && r.steps.indexOf("pickMore") >= 0) {   /* after "how many more" is answered: the short ring with its empty places */
      var gx = lx0, ss = 76;
      r.f.ks.forEach(function (p) {
        var rem = r.f.m[p] % 3, j; if (!rem) return;
        el("rect", { x: gx, y: rowD, width: 3 * ss + 2 * 10 + 28, height: ss + 28, rx: 24, fill: "#fff", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "10 9" }, g);
        for (j = 0; j < 3; j++) {
          if (j < rem) tileDraw(g, gx + 14 + j * (ss + 10), rowD + 14, ss, p);
          else el("rect", { x: gx + 14 + j * (ss + 10), y: rowD + 14, width: ss, height: ss, rx: 15, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "8 8" }, g);
        }
        gx += 3 * ss + 48 + 20;
      });
    } else if (id === "pickCube" && S.closed) {
      var a = 1; while (Math.pow(a + 1, 3) <= r.n) a++;
      txt(g, a + "³ = " + Math.pow(a, 3) + " < " + r.n + " < " + Math.pow(a + 1, 3) + " = " + (a + 1) + "³", lx0, rowD + 52, { size: "micro", fill: C.inkSoft, weight: REG, maxw: AW, sizes: ["micro"] });
    }
    cubeColumn(g, cx0, r, v);
  },
  pillKeys: { sayRing: 0, sayPick: 0, sayTake: 0, mRing: { p: 2 }, mMix: 0, mCount: 0, mOpen: 0, rRing: 0, mRingMore: 0, ansRing: 0, rWhy: 0, missWhy2: 0, missWhy4: 0, ansWhy: 0,
    rTake: 0, mTwo: 0, mNone: 0, ansTake: 0, hTake1: 0, hTake2: 0, hTake3: 0,
    rRoot: { e: "3 × 5", r: 15, n: 3375 }, missRootAdd: 0, missRootSq: { n: 3375 }, ansRoot: { n: 3375, r: 15 }, rThird: { r: 3, n: 27, t: 9, t3: 729 }, missThird: { n: 27 }, ansThird: { r: 3 }, rCube: { n: 500 }, missCube: { n: 500 }, ansCube: { n: 500 },
    rDec: 0, missDecAll: 0, missDecEven: 0, ansDec: 0, rMore: { k: 2, p: 2 }, missMore: 0, ansMore: { k: 2, p: 2 }, rMult: { n: 200, m: 5, N: 1000 }, rMult2: { n: 128, m: 4, N: 512, c: 8 }, missMult: 0, ansMult: { n: 128, m: 4, N: 512 },
    hRing1: 0, hRing2: 0, hRing3: 0, hWhy1: 0, hWhy2: 0, hWhy3: 0, hRoot1: 0, hRoot2: 0, hRoot3: { e: "3 × 5" }, hThird1: { n: 27 }, hThird2: { t: 9 }, hThird3: { r: 3 },
    hCube1: 0, hCube2: 0, hCube3: 0, hMore1: 0, hMore2: { p: 2 }, hMore3: { p: 2 }, hMult1: 0, hMult2: 0, hMult3: 0 }
};
function shortPrime(r) { var ks = r.f.ks, i; for (i = 0; i < ks.length; i++) if (r.f.m[ks[i]] % 3) return ks[i]; return ks[0]; }   /* the first prime that is short of a ring */
function moreCount(r) { return 3 - (r.f.m[shortPrime(r)] % 3); }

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "cube_root_tripler" });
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
