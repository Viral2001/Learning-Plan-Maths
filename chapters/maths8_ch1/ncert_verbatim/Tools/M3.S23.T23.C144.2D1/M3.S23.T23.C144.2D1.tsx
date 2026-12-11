// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch1_viral_newtools/class8_ch1_difference_ladder.html ("Difference Ladder", M3.S23.T23.C144.2D1; the HTML's own id was class8_ch1_difference_ladder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S23.T23.C144.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Difference Ladder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Difference Ladder"></svg>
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
/* Difference Ladder · M3.S23.T23.C144.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 1 A Square and A Cube.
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
var TOOL_ID = "M3.S23.T23.C144.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Difference Ladder
// KEY: difference_ladder
// PICS: hero_ladder

/* NCERT Ganita Prakash Grade 8 ch 1, "Taxicab Numbers and Cube Patterns": successive differences. Squares become constant at level 2, cubes at level 3.
   Learning object: a LADDER of difference rows. The child TYPES every difference, row by row (the tool only checks a row and then opens the next rung),
   then names the level where every number is the same - asked once, after the rows exist, never announced first. Then the child climbs back up
   with the constant to extend a list. (Educator feedback 2026-11-23: the old "Take difference" button subtracted for the child.) */
Object.assign(STR, {
  title: ["Difference Ladder", "अंतर की सीढ़ी", "તફાવતની નિસરણી"],
  blurb: ["Take differences. Climb down the ladder. Find the level that repeats.", "अंतर निकालो। सीढ़ी उतरो। दोहराने वाला स्तर खोजो।", "તફાવત કાઢો. નિસરણી ઉતરો. પુનરાવર્તિત સ્તર શોધો."],
  finishTitle: ["Squares and cubes on the ladder", "सीढ़ी पर वर्ग और घन", "નિસરણી પર ચોરસ અને ઘન"],
  lvl: ["Level {n}", "स्तर {n}", "સ્તર {n}"], nSq: ["Squares", "वर्ग", "ચોરસ"], nCu: ["Cubes", "घन", "ઘન"], firstRow: ["first row", "पहली पंक्ति", "પહેલી હરોળ"],
  allC: ["all {c}", "सब {c}", "બધી {c}"],
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Each box sits under two numbers. Type the right one minus the left one.", "हर खाना दो संख्याओं के नीचे है। दायीं में से बायीं घटाकर लिखो।", "દરેક ખાનું બે સંખ્યાની નીચે છે. જમણીમાંથી ડાબી બાદ કરીને લખો."],
  g2: ["Type with the keys. A box takes two digits, then moves on.", "कुंजियों से लिखो। दो अंक होते ही अगला खाना आ जाता है।", "કી થી લખો. બે અંક થતાં જ આગળનું ખાનું આવે છે."],
  g3: ["One digit? Press → or tap the next box. Tap a box to change it.", "एक अंक? → दबाओ या अगला खाना दबाओ। बदलने के लिए खाना दबाओ।", "એક અંક? → દબાવો અથવા આગળનું ખાનું ટેપ કરો. બદલવા ખાનું ટેપ કરો."],
  tRow: ["Level {l}: type right − left in each box.", "स्तर {l}: हर खाने में दायाँ − बायाँ लिखो।", "સ્તર {l}: દરેક ખાનામાં જમણું − ડાબું લખો."],
  tLevel: ["Which level has every number the same?", "किस स्तर में हर संख्या एक-सी है?", "કયા સ્તરમાં દરેક સંખ્યા સરખી છે?"],
  tFill: ["Type the new number at level {l}.", "स्तर {l} पर नई संख्या लिखो।", "સ્તર {l} પર નવી સંખ્યા લખો."],
  tNextSq: ["Type the next square after 36.", "36 के बाद का अगला वर्ग लिखो।", "36 પછીનો આગળનો ચોરસ લખો."],
  tNextCu: ["Type the next cube after 216.", "216 के बाद का अगला घन लिखो।", "216 પછીનો આગળનો ઘન લખો."],
  tGrow: ["Compare the two first rows. Which climbs faster?", "दोनों पहली पंक्तियों की तुलना करो। कौन तेज़ चढ़ती है?", "બંને પહેલી હરોળની સરખામણી કરો. કઈ ઝડપથી ચઢે છે?"],
  tCmp: ["Without working out the powers: which is greater?", "घात निकाले बिना: कौन-सा बड़ा है?", "ઘાત ગણ્યા વગર: કયું મોટું છે?"],
  oBoth: ["Both the same", "दोनों एक-से", "બંને સરખા"], oEq: ["They are equal", "दोनों बराबर", "બંને સરખા"],
  sayRow: ["Type each box. → moves to the next box.", "हर खाना लिखो। → अगले खाने पर ले जाता है।", "દરેક ખાનું લખો. → આગળના ખાના પર લઈ જાય છે."],
  sayLevel: ["Look at your rows. Pick a level.", "अपनी पंक्तियाँ देखो। एक स्तर चुनो।", "તમારી હરોળ જુઓ. એક સ્તર પસંદ કરો."],
  sayExt: ["Last number here + new number below.", "यहाँ की आख़िरी + नीचे की नई संख्या।", "અહીંની છેલ્લી + નીચેની નવી સંખ્યા."],
  sayGrow: ["Compare the two first rows.", "दोनों पहली पंक्तियाँ देखो।", "બંને પહેલી હરોળ જુઓ."],
  sayCmp: ["Think about how the gaps grow.", "सोचो कि अंतर कैसे बढ़ते हैं।", "વિચારો કે તફાવત કેવી રીતે વધે છે."],
  rRow: ["Yes! Every box is right.", "सही! हर खाना सही है।", "સાચું! દરેક ખાનું સાચું છે."],
  mRow: ["Fix the red boxes: right − left above.", "लाल खाने ठीक करो: ऊपर दायाँ − बायाँ।", "લાલ ખાના સુધારો: ઉપર જમણું − ડાબું."],
  ansRow: ["Here is the row, worked out.", "यह रही हल की हुई पंक्ति।", "આ રહી ઉકેલેલી હરોળ."],
  rLv: ["Yes! Level {n}: every number is {c}.", "सही! स्तर {n}: हर संख्या {c} है।", "સાચું! સ્તર {n}: દરેક સંખ્યા {c} છે."],
  mLv: ["Look at level {g} again. All the same?", "स्तर {g} फिर देखो। सब एक-सी?", "સ્તર {g} ફરી જુઓ. બધી સરખી?"],
  mLvEmpty: ["Level {g} is empty. Look at your rows.", "स्तर {g} खाली है। अपनी पंक्तियाँ देखो।", "સ્તર {g} ખાલી છે. તમારી હરોળ જુઓ."],
  ansLv: ["Level {n}: every number is {c}.", "स्तर {n}: हर संख्या {c} है।", "સ્તર {n}: દરેક સંખ્યા {c} છે."],
  rExt: ["Yes! {a} + {b} = {t}.", "सही! {a} + {b} = {t}।", "સાચું! {a} + {b} = {t}."],
  mExt: ["Not quite. Add the new number below.", "ठीक नहीं। नीचे की नई संख्या जोड़ो।", "બરાબર નથી. નીચેની નવી સંખ્યા ઉમેરો."],
  ansExt: ["{a} + {b} = {t}", "{a} + {b} = {t}", "{a} + {b} = {t}"],
  rGrow: ["Yes! Cube steps keep growing.", "सही! घन के कदम बढ़ते जाते हैं।", "સાચું! ઘનનાં પગલાં વધતાં જાય છે."],
  mGrow: ["Compare the steps in both rows.", "दोनों पंक्तियों के कदम देखो।", "બંને હરોળનાં પગલાં જુઓ."],
  ansGrow: ["The cube row grows faster.", "घन की पंक्ति तेज़ बढ़ती है।", "ઘનની હરોળ ઝડપથી વધે છે."],
  rCmp: ["Yes! Check: {a} against {b}.", "सही! जाँच: {a} और {b}।", "સાચું! ચકાસણી: {a} અને {b}."],
  mCmp: ["Think: which first row grows faster?", "सोचो: कौन-सी पहली पंक्ति तेज़ बढ़ती है?", "વિચારો: કઈ પહેલી હરોળ ઝડપથી વધે છે?"],
  ansCmp: ["The cube difference is greater.", "घन का अंतर बड़ा है।", "ઘનનો તફાવત મોટો છે."],
  hR1: ["Each box sits under two numbers.", "हर खाना दो संख्याओं के नीचे है।", "દરેક ખાનું બે સંખ્યાની નીચે છે."],
  hR2: ["Box = right number − left number.", "खाना = दायीं संख्या − बायीं संख्या।", "ખાનું = જમણી સંખ્યા − ડાબી સંખ્યા."],
  hR3: ["This box: {b} − {a}.", "यह खाना: {b} − {a}।", "આ ખાનું: {b} − {a}."],
  hL1: ["Read each level you made.", "अपना बनाया हर स्तर पढ़ो।", "તમે બનાવેલું દરેક સ્તર વાંચો."],
  hL2: ["Find a row where nothing changes.", "वह पंक्ति खोजो जिसमें कुछ न बदले।", "એવી હરોળ શોધો જેમાં કંઈ ન બદલાય."],
  hL3: ["Compare the numbers inside each row.", "हर पंक्ति के अंदर की संख्याएँ मिलाओ।", "દરેક હરોળની અંદરની સંખ્યા સરખાવો."],
  hLast: ["Look at the last number at level {l}.", "स्तर {l} की आख़िरी संख्या देखो।", "સ્તર {l} ની છેલ્લી સંખ્યા જુઓ."],
  hLast0: ["Look at the last number in the list.", "सूची की आख़िरी संख्या देखो।", "સૂચિની છેલ્લી સંખ્યા જુઓ."],
  hAddBelow: ["Add the new number just below it.", "इसमें नीचे की नई संख्या जोड़ो।", "તેમાં નીચેની નવી સંખ્યા ઉમેરો."],
  hTry: ["Try {a} + {b}.", "{a} + {b} करके देखो।", "{a} + {b} કરી જુઓ."],
  hG1: ["Look at how each first row climbs.", "देखो हर पहली पंक्ति कैसे चढ़ती है।", "જુઓ દરેક પહેલી હરોળ કેવી રીતે ચઢે છે."],
  hG2: ["Find the gaps between neighbours.", "पास-पास की संख्याओं के अंतर निकालो।", "બાજુ-બાજુની સંખ્યાના તફાવત શોધો."],
  hG3: ["Squares go up by {n} each time. Cubes?", "वर्ग हर बार {n} बढ़ते हैं। और घन?", "ચોરસ દર વખતે {n} વધે છે. અને ઘન?"],
  hC1: ["Each first row holds neighbour gaps.", "पहली पंक्ति में पास-पास के अंतर हैं।", "પહેલી હરોળમાં બાજુ-બાજુના તફાવત છે."],
  hC2: ["Steady steps stay small.", "एक-से कदम छोटे ही रहते हैं।", "સરખાં પગલાં નાનાં જ રહે છે."],
  hC3: ["Both are gaps far along a first row.", "दोनों पहली पंक्ति में बहुत आगे के अंतर हैं।", "બંને પહેલી હરોળમાં ઘણા આગળના તફાવત છે."],
  wRule: ["Each box = right number − left number above.", "हर खाना = ऊपर दायीं − बायीं संख्या।", "દરેક ખાનું = ઉપર જમણી − ડાબી સંખ્યા."],
  wSame: ["Every number is {c}: level {n}.", "हर संख्या {c} है: स्तर {n}।", "દરેક સંખ્યા {c} છે: સ્તર {n}."],
  wConst: ["The constant row stays {c}.", "स्थिर पंक्ति {c} ही रहती है।", "સ્થિર હરોળ {c} જ રહે છે."],
  wBig: ["The cube difference is far bigger.", "घन का अंतर कहीं बड़ा है।", "ઘનનો તફાવત ઘણો મોટો છે."]
});

var SQ = [1, 4, 9, 16, 25, 36], CU = [1, 8, 27, 64, 125, 216], RUNGS = 3, CAP = 2;   /* CAP: a box takes two digits for every box (the same for all, so it says nothing about any answer) */
/* Typing rounds: squares (5 numbers, so a round stays under 20 taps), cubes level 1, then cubes levels 2-3 (level 1 given: the child typed it in round 2).
   The level is asked ONCE, after the child's own rows are on the board. Then two climb-back rounds and the squares-vs-cubes card. */
var RR = [
  { kind: "sq", n: 5, steps: ["row1", "row2", "pickL"] },
  { kind: "cu", steps: ["row1"] },
  { kind: "cu", given: 1, steps: ["row2", "row3", "pickL"] },
  { kind: "sq", ext: true, steps: ["k0", "k1"] },
  { kind: "cu", ext: true, steps: ["k0", "k1", "k2"] },
  { kind: "cmp", steps: ["pickG", "pickC"] }
];
var CMP = { a: 67, b: 66 };
function dif(a) { var o = [], i; for (i = 1; i < a.length; i++) o.push(a[i] - a[i - 1]); return o; }
function sameRow(a) { return a.length > 1 && a.every(function (v) { return v === a[0]; }); }
function ladderOf(list) { var rows = [list]; while (!sameRow(rows[rows.length - 1]) && rows[rows.length - 1].length > 2) rows.push(dif(rows[rows.length - 1])); return rows; }
function listOf(r) { return (r.kind === "sq" ? SQ : CU).slice(0, r.n || 6); }
function rowsOf(r) { return ladderOf(listOf(r)); }
function LV(r) { return rowsOf(r).length - 1; }
function extOf(rows) { var L = rows.length - 1, E = [], l; E[L] = rows[L][0]; for (l = L - 1; l >= 0; l--) E[l] = rows[l][rows[l].length - 1] + E[l + 1]; return E; }
function lvOfStep(r, id) { return LV(r) - 1 - parseInt(id.slice(1), 10); }
function powD(n, p) { return Math.pow(n, p); }
function diffPow(p) { return powD(CMP.a, p) - powD(CMP.b, p); }
function expr(p) { return CMP.a + (p === 2 ? "²" : "³") + " − " + CMP.b + (p === 2 ? "²" : "³"); }
function isK(id) { return id.charAt(0) === "k"; }
function isRow(id) { return id.indexOf("row") === 0; }
function rowLv(id) { return parseInt(id.slice(3), 10); }
function typRow(w, r, l) { if (!w.typ[l]) w.typ[l] = rowsOf(r)[l].map(function () { return ""; }); return w.typ[l]; }

/* ---------- typing (the keypad and a tap on a box) ---------- */
function keyDigit(d) {
  var w = S.w, r = roundOf(), id = stepId();
  if (isK(id)) { if (w.val.length < 4) w.val += d; sfx.tick(); return; }
  var t = typRow(w, r, rowLv(id)), a = w.act;
  if (w.fresh) t[a] = "";
  w.fresh = false;
  if (t[a].length < CAP) t[a] += d;
  w.bad = w.bad.filter(function (x) { return x !== a; });
  if (t[a].length >= CAP && a < t.length - 1) { w.act = a + 1; w.fresh = true; }
  sfx.tick();
}
function keyDel() {
  var w = S.w, r = roundOf(), id = stepId();
  if (isK(id)) { w.val = w.val.slice(0, -1); sfx.tick(); return; }
  var t = typRow(w, r, rowLv(id)), a = w.act;
  if (t[a] === "" && a > 0) { a = w.act = a - 1; }
  t[a] = t[a].slice(0, -1); w.fresh = false; w.bad = w.bad.filter(function (x) { return x !== a; }); sfx.tick();
}
function keyNext() { var w = S.w, t = typRow(w, roundOf(), rowLv(stepId())); if (w.act < t.length - 1) { w.act++; w.fresh = true; sfx.tick(); } }
function tapBox(j) { var w = S.w; w.act = j; w.fresh = true; sfx.tick(); }

/* ---------- the ladder drawing ---------- */
var GEO = null;
function geomOf(bw, bh, r, panelW) {
  var nR = (r.ext ? LV(r) : RUNGS) + 1, n = listOf(r).length, cols = n + (r.ext ? 1 : 0), lbl = 150, W = bw - 88 - (panelW ? panelW + 24 : 0);
  var cp = Math.min(150, (W - lbl) / cols), rp = Math.min(112, (bh - 52 - 34) / nR), ch = Math.min(60, rp - 42), hh = (nR - 1) * rp + ch;
  return { x0: 44 + Math.max(0, (W - lbl - cols * cp) / 2), y0: Math.max(46, (bh - hh) / 2), lbl: lbl, cp: cp, cw: Math.min(110, cp - 16), rp: rp, ch: ch, nR: nR, W: W };
}
function cX(G, row, j) { return G.x0 + G.lbl + (j + row / 2 + 0.5) * G.cp; }
function cY(G, row) { return G.y0 + row * G.rp + G.ch / 2; }
function arcUnder(g, G, xa, xb, row, dash, col) {   /* a bowl under the pair (xa, xb) on `row`, with a stem down to the cell between them */
  var y = cY(G, row) + G.ch / 2, sag = (G.rp - G.ch) * 1.2, xm = (xa + xb) / 2, top = cY(G, row + 1) - G.ch / 2;
  el("path", { d: "M" + xa.toFixed(1) + " " + y.toFixed(1) + " Q" + xm.toFixed(1) + " " + (y + sag).toFixed(1) + " " + xb.toFixed(1) + " " + y.toFixed(1), fill: "none", stroke: col || C.accentLight, "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": dash || null }, g);
  el("line", { x1: xm, y1: y + sag / 2, x2: xm, y2: top - 2, stroke: col || C.accentLight, "stroke-width": 4, "stroke-linecap": "round", "stroke-dasharray": dash || null }, g);
}
function cell(g, G, cx, cy, s, st, own) {
  var fill = "#fff", stroke = C.hair, ink = C.ink, dash = null, sw = 3;
  if (own) g = grp(g, { "data-own": "1" });   /* the child's own value: the leak probe skips it */
  if (st === "const") { fill = C.goodPale; stroke = C.good; ink = C.goodDark; }
  else if (st === "new") { fill = C.warmPale; stroke = C.warm; ink = C.warmDark; }
  else if (st === "ghost") { fill = "none"; stroke = "#B8B2A0"; ink = C.inkSoft; dash = "6 8"; }
  else if (st === "active") { fill = C.accentPale; stroke = C.accent; ink = C.accentDark; sw = 5; }
  else if (st === "activeBad") { fill = C.accentPale; stroke = C.coral; ink = C.accentDark; sw = 5; }
  else if (st === "bad") { stroke = C.coral; ink = C.coralDark; sw = 5; }
  else if (st === "typed") { stroke = C.accentLight; ink = C.accentDark; }
  el("rect", { x: cx - G.cw / 2, y: cy - G.ch / 2, width: G.cw, height: G.ch, rx: 14, fill: fill, stroke: stroke, "stroke-width": sw, "stroke-dasharray": dash }, g);
  if (s) txt(g, s, cx, cy + 11, { size: "label", anchor: "middle", fill: ink });
}
function ring(g, G, cx, cy) { el("rect", { x: cx - G.cw / 2 - 7, y: cy - G.ch / 2 - 7, width: G.cw + 14, height: G.ch + 14, rx: 18, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, g); }
function rowState(r, l) {   /* given | done | active | empty, for level l in this round */
  if (r.ext || l <= (r.given || 0)) return "given";
  var k = r.steps.indexOf("row" + l);
  if (k < 0 || k > S.si) return "empty";
  return k < S.si || S.closed ? "done" : "active";
}
function ladderDraw(g0, G, r, o) {
  var g = grp(g0, { "data-fig": "1" }), rows = rowsOf(r), L = rows.length - 1, n = rows[0].length, maxLv = r.ext ? L : RUNGS, w = S.w, row, j, hits = [];
  var showConst = r.ext || (stepId() === "pickL" && S.closed);   /* the "every number the same" highlight only AFTER the child has named the level */
  GEO = { cells: [], step: stepId() };
  for (row = 0; row <= maxLv; row++) {
    var st = row === 0 ? "given" : row > L ? "empty" : rowState(r, row), lab = row === 0 ? tr(r.kind === "sq" ? "nSq" : "nCu") : tr("lvl", { n: row });
    if (st === "empty") {   /* an empty rung that waits for its row */
      var yy = cY(G, row), last = Math.max(0, n - row - 1);
      el("line", { x1: cX(G, row, 0) - G.cw / 2, y1: yy, x2: cX(G, row, last) + G.cw / 2, y2: yy, stroke: "#CFC8B4", "stroke-width": 4, "stroke-dasharray": "6 12", "stroke-linecap": "round" }, g);
      txt(g, lab, G.x0 + 6, yy + 11, { size: "micro", fill: C.inkSoft, maxw: G.lbl - 10 });
      continue;
    }
    var data = rows[row], isConst = row > 0 && sameRow(data) && showConst, rg = grp(g, {});
    var t = st === "active" || st === "done" ? typRow(w, r, row) : null;
    if (isConst) el("rect", { x: cX(G, row, 0) - G.cw / 2 - 12, y: cY(G, row) - G.ch / 2 - 9, width: (data.length - 1) * G.cp + G.cw + 24, height: G.ch + 18, rx: 18, fill: C.goodPale, "fill-opacity": 0.7, stroke: C.good, "stroke-width": 3, "stroke-dasharray": "2 8", "stroke-linecap": "round" }, rg);
    if (row > 0) for (j = 0; j < data.length; j++) { var empty = st === "active" && !t[j]; arcUnder(rg, G, cX(G, row - 1, j), cX(G, row - 1, j + 1), row - 1, empty ? "3 9" : null, empty ? "#9AA7B8" : null); }
    for (j = 0; j < data.length; j++) {
      var cx = cX(G, row, j), cy = cY(G, row);
      if (st === "active") {
        var act = j === w.act && !S.closed, bad = w.bad.indexOf(j) >= 0;
        cell(rg, G, cx, cy, t[j] || (act ? "" : "?"), act ? (bad ? "activeBad" : "active") : bad ? "bad" : t[j] ? "typed" : "ghost", true);
        hits.push({ j: j, cx: cx, cy: cy }); GEO.cells.push([cx, cy]);
      } else if (st === "done") cell(rg, G, cx, cy, t[j], isConst ? "const" : "norm", true);
      else cell(rg, G, cx, cy, String(data[j]), isConst ? "const" : "norm");
    }
    txt(rg, lab, G.x0 + 6, cY(G, row) + 11, { size: "micro", fill: isConst ? C.goodDark : C.inkSoft, maxw: G.lbl - 10 });
    if (isConst) {
      tickMark(rg, G.x0 + 14 + measure(lab, T.micro) + 16, cY(G, row) - 20, 18, C.good);
      if (!r.ext) chip(rg, cX(G, row, data.length - 1) + G.cw / 2 + 24 + measure(tr("allC", { c: data[0] }), T.micro) / 2 + 17, cY(G, row), tr("allC", { c: data[0] }), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    }
    if (st === "active" && !S.closed && w.act < data.length) { ring(rg, G, cX(G, row - 1, w.act), cY(G, row - 1)); ring(rg, G, cX(G, row - 1, w.act + 1), cY(G, row - 1)); }
  }
  if (o.ext) {   /* the new cells on the right, filled from the constant row upwards */
    var E = o.ext.E, f = o.ext.filled, lv, k;
    for (lv = L; lv >= 0; lv--) {
      k = L - 1 - lv; var jn = rows[lv].length, x = cX(G, lv, jn), y = cY(G, lv), isNew = lv === L, done = !isNew && k < f, actE = !isNew && k === f && !S.closed;
      if (lv > 0) arcUnder(g, G, cX(G, lv - 1, rows[lv - 1].length - 1), cX(G, lv - 1, rows[lv - 1].length), lv - 1, isNew || done ? null : "3 9", isNew || done ? C.accentLight : "#9AA7B8");
      if (isNew) cell(g, G, x, y, String(E[lv]), "const");
      else if (done) cell(g, G, x, y, String(E[lv]), "new", true);
      else if (actE) { cell(g, G, x, y, o.ext.val || "?", "active", true); ring(g, G, cX(G, lv, rows[lv].length - 1), y); ring(g, G, cX(G, lv + 1, rows[lv + 1].length), cY(G, lv + 1)); }
      else cell(g, G, x, y, "?", "ghost");
    }
  }
  hits.forEach(function (h) {   /* the boxes of the row being typed: tap one to type into it (drawn last, so nothing sits on top of the press) */
    var hg = grp(g0, {}); el("rect", { x: h.cx - Math.max(G.cw, 104) / 2, y: h.cy - 52, width: Math.max(G.cw, 104), height: 104, fill: "transparent" }, hg);
    mkTap(hg, "box:" + h.j, "box " + (h.j + 1), A(function () { tapBox(h.j); }), S.closed); hg.style.cursor = "pointer";
  });
}

/* ---------- the keypad (3 x 4: digits, Delete, 0, next box) ---------- */
function keyPad(g, bw, bh, id) {
  var w = S.w, KW = 104, GP = 8, PW = 3 * KW + 2 * GP, PH = 4 * KW + 3 * GP, px = bw - 44 - PW, py = Math.max(36, (bh - PH) / 2), i;
  var row = isRow(id), t = row ? typRow(w, roundOf(), rowLv(id)) : null;
  for (i = 0; i <= 9; i++) (function (d) {
    var col = d === 0 ? 1 : (d - 1) % 3, rw = d === 0 ? 3 : Math.floor((d - 1) / 3);
    bbtn(g, "k:" + d, String(d), px + col * (KW + GP), py + rw * (KW + GP), KW, KW, String(d), function () { keyDigit(String(d)); }, { kind: "ghost", size: "xl", disabled: S.closed });
  })(i);
  var canDel = row ? t.some(function (s) { return s !== ""; }) : !!w.val, by = py + 3 * (KW + GP);
  var bk = bbtn(g, "k:del", "Delete", px, by, KW, KW, null, keyDel, { kind: "ghost", disabled: S.closed || !canDel });
  el("path", { d: "M" + (px + 30) + " " + (by + 52) + " h44 M" + (px + 30) + " " + (by + 52) + " l14 -14 M" + (px + 30) + " " + (by + 52) + " l14 14", fill: "none", stroke: C.accent, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, bk);
  if (row) bbtn(g, "k:next", "next box", px + 2 * (KW + GP), by, KW, KW, "→", keyNext, { kind: "ghost", size: "xl", disabled: S.closed || w.act >= t.length - 1 });
}

/* ---------- the last round: two first rows side by side ---------- */
function cmpDraw(g0, bw, bh, id) {
  var g = grp(g0, { "data-fig": "1" }), lbl = 150, x0 = 44, cp = Math.min(130, (bw - 88 - lbl) / 5), cw = Math.min(112, cp - 14), ch = 54, sh = (bh - 52 - 100) / 2, i, j;
  for (i = 0; i < 2; i++) {
    var list = i ? CU : SQ, f = dif(list), d = dif(f), yt = 50 + i * sh, cy = yt + 20 + ch / 2;
    txt(g, tr(i ? "nCu" : "nSq"), x0 + 6, cy - 2, { size: "micro", fill: C.ink, maxw: lbl - 10 });
    txt(g, tr("firstRow"), x0 + 6, cy + 34, { size: "micro", weight: REG, fill: C.inkSoft, maxw: lbl - 10 });
    for (j = 0; j < f.length; j++) {
      var cx = x0 + lbl + (j + 0.5) * cp;
      if (id === "pickC" && j < d.length) {
        var nx = cx + cp, y = cy + ch / 2, xm = cx + cp / 2;
        el("path", { d: "M" + cx + " " + y + " Q" + xm + " " + (y + 40) + " " + nx + " " + y, fill: "none", stroke: C.accentLight, "stroke-width": 4, "stroke-linecap": "round" }, g);
        el("line", { x1: xm, y1: y + 20, x2: xm, y2: y + 34, stroke: C.accentLight, "stroke-width": 4, "stroke-linecap": "round" }, g);
        chip(g, xm, y + 58, "+" + d[j], { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
      }
      el("rect", { x: cx - cw / 2, y: cy - ch / 2, width: cw, height: ch, rx: 14, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, String(f[j]), cx, cy + 11, { size: "label", anchor: "middle", fill: C.ink });
    }
  }
  if (id === "pickC" && S.closed) {
    var a = expr(2) + " = " + diffPow(2), b = expr(3) + " = " + diffPow(3);
    chip(g, bw * 0.27, bh - 62, a, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    chip(g, bw * 0.73, bh - 62, b, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
  }
}

/* ---------- maths re-derived by another route (n² and n³ closed forms) ---------- */
function dlSelfcheck() {
  var bad = [], i, a, b, c;
  a = dif(SQ); b = dif(a); for (i = 0; i < a.length; i++) if (a[i] !== 2 * i + 3) bad.push("square gap " + i);
  if (!b.every(function (v) { return v === 2; })) bad.push("square level 2 not all 2");
  a = dif(CU); b = dif(a); c = dif(b);
  for (i = 0; i < a.length; i++) { var k = i + 1; if (a[i] !== 3 * k * k + 3 * k + 1) bad.push("cube gap " + i); }
  for (i = 0; i < b.length; i++) if (b[i] !== 6 * (i + 2)) bad.push("cube level 2 at " + i);
  if (!c.every(function (v) { return v === 6; })) bad.push("cube level 3 not all 6");
  RR.forEach(function (r, ri) {
    if (r.kind === "cmp") return;
    var rows = rowsOf(r), L = rows.length - 1, want = r.kind === "sq" ? 2 : 3;
    if (L !== want) bad.push("r" + (ri + 1) + " constant level " + L);
    rows.forEach(function (row, l) { if (l > 0 && row.some(function (v) { return v < 0 || String(v).length > CAP; })) bad.push("r" + (ri + 1) + " level " + l + " does not fit a " + CAP + "-digit box"); });
    if (r.ext) { var E = extOf(rows), m = listOf(r).length + 1; if (E[0] !== (r.kind === "sq" ? m * m : m * m * m)) bad.push("r" + (ri + 1) + " next number " + E[0]); }
    r.steps.forEach(function (id) { if (id === "pickL") { var p = ENG.pick(r, id); if (p.opts.filter(function (x) { return x === p.ans; }).length !== 1) bad.push("r" + (ri + 1) + " options"); } });
  });
  if (diffPow(2) !== CMP.a + CMP.b) bad.push("67² − 66²");
  if (diffPow(3) !== CMP.a * CMP.a + CMP.a * CMP.b + CMP.b * CMP.b) bad.push("67³ − 66³");
  return bad;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = { typ: {}, act: 0, fresh: true, bad: [], val: "" }; if (isRow(r.steps[0])) typRow(w, r, rowLv(r.steps[0])); return w; },
  onStep: function (r, id, w) { w.val = ""; w.act = 0; w.fresh = true; w.bad = []; if (isRow(id)) typRow(w, r, rowLv(id)); },
  task: function (r, id) {
    if (isRow(id)) return tr("tRow", { l: rowLv(id) });
    if (id === "pickL") return tr("tLevel");
    if (isK(id)) { var l = lvOfStep(r, id); return l === 0 ? tr(r.kind === "sq" ? "tNextSq" : "tNextCu") : tr("tFill", { l: l }); }
    if (id === "pickG") return tr("tGrow");
    return tr("tCmp");
  },
  say: function (r, id) { return tr(isRow(id) ? "sayRow" : id === "pickL" ? "sayLevel" : isK(id) ? "sayExt" : id === "pickG" ? "sayGrow" : "sayCmp"); },
  ready: function (r, id, w) {
    if (isRow(id)) return typRow(w, r, rowLv(id)).every(function (s) { return s !== ""; });
    if (isK(id)) return w.val.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    if (isRow(id)) {
      var need = rowsOf(r)[rowLv(id)], t = typRow(w, r, rowLv(id)), bad = [];
      need.forEach(function (v, j) { if (t[j] !== String(v)) bad.push(j); });
      w.bad = bad; if (bad.length) { w.act = bad[0]; w.fresh = true; }
      return bad.length ? { bad: bad } : null;
    }
    if (!isK(id)) return null;
    var E = extOf(rowsOf(r)), v = parseInt(w.val, 10); return v === E[lvOfStep(r, id)] ? null : { t: v };
  },
  reveal: function (r, id, w) { if (isRow(id)) { w.typ[rowLv(id)] = rowsOf(r)[rowLv(id)].map(String); w.bad = []; } },
  pick: function (r, id) {
    if (id === "pickL") return { opts: [1, 2, 3].map(function (n) { return tr("lvl", { n: n }); }), ans: tr("lvl", { n: LV(r) }) };
    if (id === "pickG") return { opts: [tr("nSq"), tr("nCu"), tr("oBoth")], ans: tr("nCu") };
    return { opts: [expr(2), expr(3), tr("oEq")], ans: expr(3) };
  },
  truth: function (r) {
    if (r.kind === "cmp") return expr(3) + " > " + expr(2);
    var rows = rowsOf(r); if (r.ext) return String(extOf(rows)[0]);
    if (r.steps.indexOf("pickL") >= 0) return tr("lvl", { n: rows.length - 1 });
    return rows[1].join(", ");
  },
  secrets: function (r, id) {   /* what must not be on screen before this step is answered (a single digit is left out: it is everywhere, "Score 2 of 6") */
    if (r.kind === "cmp") return id === "pickC" ? [String(diffPow(2)), String(diffPow(3))] : [tr("ansGrow")];
    var rows = rowsOf(r), L = rows.length - 1;
    if (isRow(id)) { var need = rows[rowLv(id)]; return need.filter(function (v) { return v >= 10; }).map(String).concat([need.join(", ")]); }
    if (id === "pickL") return [tr("allC", { c: rows[L][0] }), tr("ansLv", { n: L, c: rows[L][0] })];
    return [String(extOf(rows)[lvOfStep(r, id)])];
  },
  msg: function (r, id, kind) {
    var rows = r.kind === "cmp" ? null : rowsOf(r), L = rows ? rows.length - 1 : 0;
    if (isRow(id)) return kind === "right" ? tr("rRow") : kind === "ans" ? tr("ansRow") : tr("mRow");
    if (id === "pickL") {
      var c = rows[L][0];
      if (kind === "right") return tr("rLv", { n: L, c: c });
      var g = typeof S.chosen === "number" ? S.chosen + 1 : 0;
      if (kind === "ans" || !g) return tr("ansLv", { n: L, c: c });
      return g <= L ? tr("mLv", { g: g }) : tr("mLvEmpty", { g: g });   /* about the level the child picked, never which one is right */
    }
    if (isK(id)) {
      var l = lvOfStep(r, id), E = extOf(rows), q = { a: rows[l][rows[l].length - 1], b: E[l + 1], t: E[l] };
      return kind === "right" ? tr("rExt", q) : kind === "ans" ? tr("ansExt", q) : tr("mExt");
    }
    if (id === "pickG") return kind === "right" ? tr("rGrow") : kind === "ans" ? tr("ansGrow") : tr("mGrow");
    return kind === "right" ? tr("rCmp", { a: diffPow(2), b: diffPow(3) }) : kind === "ans" ? tr("ansCmp") : tr("mCmp");
  },
  hints: function (r, id, w) {
    var rows = r.kind === "cmp" ? null : rowsOf(r);
    if (isRow(id)) { var up = rows[rowLv(id) - 1], a = Math.max(0, Math.min(w.act, up.length - 2)); return [tr("hR1"), tr("hR2"), tr("hR3", { a: up[a], b: up[a + 1] })]; }
    if (id === "pickL") return [tr("hL1"), tr("hL2"), tr("hL3")];
    if (isK(id)) { var l = lvOfStep(r, id), E = extOf(rows); return [tr(l === 0 ? "hLast0" : "hLast", { l: l }), tr("hAddBelow"), tr("hTry", { a: rows[l][rows[l].length - 1], b: E[l + 1] })]; }
    if (id === "pickG") return [tr("hG1"), tr("hG2"), tr("hG3", { n: dif(dif(SQ))[0] })];
    return [tr("hC1"), tr("hC2"), tr("hC3")];
  },
  working: function (r) {
    if (r.kind === "cmp") return [expr(2) + " = " + diffPow(2), expr(3) + " = " + diffPow(3), tr("wBig")];
    var rows = rowsOf(r), L = rows.length - 1, out = [tr(r.kind === "sq" ? "nSq" : "nCu") + ": " + rows[0].join(", ")], i;
    for (i = 1; i <= L; i++) if (r.ext || i <= (r.given || 0) || r.steps.indexOf("row" + i) >= 0) out.push(tr("lvl", { n: i }) + ": " + rows[i].join(", "));
    if (r.ext) { var E = extOf(rows); out.push(tr("wConst", { c: E[L] })); for (i = L - 1; i >= 0; i--) out.push(tr("lvl", { n: i }) + ": " + rows[i][rows[i].length - 1] + " + " + E[i + 1] + " = " + E[i]); }
    else if (r.steps.indexOf("pickL") >= 0) out.push(tr("wSame", { c: rows[L][0], n: L }));
    else out.push(tr("wRule"));
    return out;
  },
  snap: function (r, w, id) { return { level: isRow(id) ? rowLv(id) : null, rowTyped: isRow(id) ? typRow(w, r, rowLv(id)).slice() : null, activeBox: w.act, typed: w.val }; },   /* the child's own entries only, never an answer */
  solve: function (r, id, w) {
    if (isRow(id)) { w.typ[rowLv(id)] = rowsOf(r)[rowLv(id)].map(String); w.bad = []; }
    if (isK(id)) w.val = String(extOf(rowsOf(r))[lvOfStep(r, id)]);
  },
  wrong: function (r, id, w) {
    if (isRow(id)) { var t = rowsOf(r)[rowLv(id)].map(String); t[0] = String(+t[0] + 1); w.typ[rowLv(id)] = t; }
    if (isK(id)) w.val = String(extOf(rowsOf(r))[lvOfStep(r, id)] + 1);
  },
  selfcheck: dlSelfcheck,
  guideKey: function () { return "play"; },
  guide: function () { return [{ pic: "arc", t: tr("g1") }, { pic: "keys", t: tr("g2") }, { pic: "next", t: tr("g3") }]; },
  guideArt: function (g, pic, cx, cy) {   /* small pictures in the board's own box style (a picture, not a control) */
    function box(x, y, s, o) { o = o || {}; el("rect", { x: x - 34, y: y - 24, width: 68, height: 48, rx: 12, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": o.sw || 3, "stroke-dasharray": o.dash || null }, g); if (s) txt(g, s, x, y + 11, { size: "micro", anchor: "middle", fill: o.ink || C.ink }); }
    if (pic === "arc") {
      box(cx - 44, cy - 30, "9"); box(cx + 44, cy - 30, "16");
      el("path", { d: "M" + (cx - 44) + " " + (cy - 6) + " Q" + cx + " " + (cy + 22) + " " + (cx + 44) + " " + (cy - 6), fill: "none", stroke: C.accentLight, "stroke-width": 4, "stroke-linecap": "round" }, g);
      box(cx, cy + 34, "?", { fill: C.accentPale, stroke: C.accent, sw: 4, ink: C.accentDark });
    } else if (pic === "keys") {
      box(cx - 80, cy - 26, "1"); box(cx, cy - 26, "2"); box(cx + 80, cy - 26, "3");
      box(cx, cy + 34, "12", { fill: C.accentPale, stroke: C.accent, sw: 4, ink: C.accentDark });
    } else {
      box(cx - 50, cy, "7", { stroke: C.accentLight, ink: C.accentDark }); box(cx + 50, cy, "", { fill: C.accentPale, stroke: C.accent, sw: 4 });
      box(cx, cy + 58, "→");
      el("circle", { cx: cx + 62, cy: cy + 14, r: 11, fill: C.purple, opacity: 0.85 }, g);
    }
  },
  introArt: function (g, x, y, w, h) { var i; for (i = 0; i < 4; i++) { el("rect", { x: x + w / 2 - 60 - i * 40, y: y + 40 + i * 70, width: 120 + i * 80, height: 50, rx: 12, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); } },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (r.kind === "cmp") { GEO = null; cmpDraw(g, bw, bh, id); return; }
    var panel = isRow(id) || isK(id) ? 328 : 0, G = geomOf(bw, bh, r, panel), rows = rowsOf(r), o = {};
    if (isK(id)) o.ext = { E: extOf(rows), filled: S.si + (S.closed ? 1 : 0), val: w.val };
    ladderDraw(g, G, r, o);
    if (panel) keyPad(g, bw, bh, id);
  },
  geo: function () { var w = S.w; return { step: stepId(), act: w.act, val: w.val, typ: JSON.parse(JSON.stringify(w.typ)), cells: GEO ? GEO.cells : [] }; },
  pillKeys: { sayRow: 0, sayLevel: 0, sayExt: 0, sayGrow: 0, sayCmp: 0, rRow: 0, mRow: 0, ansRow: 0, rLv: { n: 3, c: 6 }, mLv: { g: 2 }, mLvEmpty: { g: 3 }, ansLv: { n: 3, c: 6 },
    rExt: { a: 216, b: 127, t: 343 }, mExt: 0, ansExt: { a: 216, b: 127, t: 343 }, rGrow: 0, mGrow: 0, ansGrow: 0, rCmp: { a: 133, b: 13267 }, mCmp: 0, ansCmp: 0,
    hR1: 0, hR2: 0, hR3: { a: 61, b: 91 }, hL1: 0, hL2: 0, hL3: 0, hLast: { l: 2 }, hLast0: 0, hAddBelow: 0, hTry: { a: 216, b: 127 },
    hG1: 0, hG2: 0, hG3: { n: 2 }, hC1: 0, hC2: 0, hC3: 0 }
};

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "difference_ladder" });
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
