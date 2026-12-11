// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch1_viral_newtools/class8_ch1_odd_number_corners.html ("Odd Number Corners", M2.S6.T6.C46.2D1; the HTML's own id was class8_ch1_odd_number_corners).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S6.T6.C46.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Odd Number Corners board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Odd Number Corners"></svg>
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
/* Odd Number Corners · M2.S6.T6.C46.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 1 A Square and A Cube.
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
var TOOL_ID = "M2.S6.T6.C46.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Odd Number Corners
// KEY: odd_number_corners
// PICS: hero_corners

/* NCERT Ganita Prakash Grade 8 ch 1 "A Square and A Cube": a square grows into the next square by wrapping an inverted L (a "corner") of the
   next odd number of dots round it, so the first n odd numbers add to n x n; taking the corners 1, 3, 5, ... off a number tests whether it is a square.
   Learning object: the DOT GRID. Every dot, corner colour, sum and remainder is computed here, never typed.
   Educator rule (2026-11-23): nothing that is or gives a step's answer (a corner's size, the odd list, a sum, what is left) is on the board, in the pill,
   in a hint or a wrong-answer message before the child answers that step; a take-off round shows N as a plain pile, never inside a square frame. */
Object.assign(STR, {
  title: ["Odd Number Corners", "विषम संख्या के कोने", "અયુગ્મ સંખ્યાના ખૂણા"],
  blurb: ["Wrap odd corners round a dot. Squares grow!", "बिंदु पर विषम कोने लगाओ। वर्ग बढ़ेंगे!", "ટપકા પર અયુગ્મ ખૂણા લગાવો. ચોરસ વધશે!"],
  finishTitle: ["Squares built from odd corners", "विषम कोनों से बने वर्ग", "અયુગ્મ ખૂણાથી બનેલા ચોરસ"],
  /* tasks */
  tPredNext: ["Predict: how many dots will the next corner hold?", "अनुमान लगाओ: अगले कोने में कितने बिंदु होंगे?", "અંદાજ લગાવો: આગલા ખૂણામાં કેટલાં ટપકાં હશે?"],
  tPred6: ["A {n} by {n} square. How many dots will the next corner hold?", "{n} गुणा {n} का वर्ग है। अगले कोने में कितने बिंदु होंगे?", "{n} બાય {n} નો ચોરસ છે. આગલા ખૂણામાં કેટલાં ટપકાં હશે?"],
  tPredBig: ["{n} by {n} holds {sq} dots. How many dots in the next corner?", "{n} गुणा {n} में {sq} बिंदु हैं। अगले कोने में कितने बिंदु?", "{n} બાય {n} માં {sq} ટપકાં છે. આગલા ખૂણામાં કેટલાં ટપકાં?"],
  tBuild: ["Press Add corner until the square is {n} by {n}.", "वर्ग {n} गुणा {n} होने तक कोना जोड़ें दबाओ।", "ચોરસ {n} બાય {n} થાય ત્યાં સુધી ખૂણો ઉમેરો દબાવો."],
  tBuildSum: ["Add the corners one at a time: {l}", "एक-एक कोना जोड़ो: {l}", "એક-એક ખૂણો ઉમેરો: {l}"],
  tAddOne: ["Add one corner to the {n} by {n} square.", "{n} गुणा {n} के वर्ग में एक कोना जोड़ो।", "{n} બાય {n} ના ચોરસમાં એક ખૂણો ઉમેરો."],
  tTake: ["Take corners off {N}. Stop when you cannot go on.", "{N} से कोने हटाओ। जब आगे न हटें तब रुको।", "{N} માંથી ખૂણા કાઢો. આગળ ન નીકળે ત્યારે અટકો."],
  tTake0: ["Take corners off {N} until you reach 0.", "{N} से कोने हटाओ, जब तक 0 न आए।", "{N} માંથી 0 આવે ત્યાં સુધી ખૂણા કાઢો."],
  tName: ["Which odd numbers did the corners add?", "कोनों में कौन-सी विषम संख्याएँ जुड़ीं?", "ખૂણામાં કઈ અયુગ્મ સંખ્યાઓ ઉમેરાઈ?"],
  tSum: ["What is {l}?", "{l} कितना होता है?", "{l} કેટલા થાય?"],
  tDots: ["How many dots are in the {n} by {n} square now?", "अब {n} गुणा {n} के वर्ग में कितने बिंदु हैं?", "હવે {n} બાય {n} ના ચોરસમાં કેટલાં ટપકાં છે?"],
  tStops: ["Taking corners off {N}: what is left when it stops?", "{N} से कोने हटाने पर रुकने पर क्या बचता है?", "{N} માંથી ખૂણા કાઢતાં અટકે ત્યારે શું બાકી રહે?"],
  tIsSq: ["Is {N} a square number?", "क्या {N} एक वर्ग संख्या है?", "શું {N} ચોરસ સંખ્યા છે?"],
  tRoot: ["{N} reached 0 exactly. What is the square root of {N}?", "{N} ठीक 0 पर पहुँचा। {N} का वर्गमूल क्या है?", "{N} બરાબર 0 પર પહોંચ્યો. {N} નું વર્ગમૂળ શું છે?"],
  tSqM: ["What is {m} squared?", "{m} का वर्ग कितना है?", "{m} નો વર્ગ કેટલો?"],
  /* options */
  oYes: ["Yes", "हाँ", "હા"], oNo: ["No", "नहीं", "ના"],
  /* the pill: say / hints / results (each at most 44 characters in every language). Nothing here states a step's answer before the child gives it. */
  sayBuild: ["Press Add corner. Watch the dots.", "कोना जोड़ें दबाओ। बिंदु देखो।", "ખૂણો ઉમેરો દબાવો. ટપકાં જુઓ."],
  sayTake: ["Press Take off. Watch the dots move.", "हटाएँ दबाओ। बिंदु हटते देखो।", "કાઢો દબાવો. ટપકાં ખસતાં જુઓ."],
  sayPick: ["Look at the dots. Pick an answer.", "बिंदुओं को देखो। उत्तर चुनो।", "ટપકાં જુઓ. જવાબ પસંદ કરો."],
  mAddC: ["Corner {c} is on.", "कोना {c} लग गया।", "ખૂણો {c} લાગી ગયો."],
  mAddH: ["Corner {c}: {d} dots.", "कोना {c}: {d} बिंदु।", "ખૂણો {c}: {d} ટપકાં."],
  mUndo: ["Corner {c} taken off.", "कोना {c} हटाया।", "ખૂણો {c} કાઢ્યો."],
  mTake1: ["Took 1 dot.", "1 बिंदु हटा।", "1 ટપકું નીકળ્યું."],
  mTake: ["Took {d} dots.", "{d} बिंदु हटे।", "{d} ટપકાં નીકળ્યાં."],
  mStuck: ["The next corner needs {d} dots. Too few left.", "अगले कोने को {d} बिंदु चाहिए। इतने नहीं बचे।", "આગલા ખૂણાને {d} ટપકાં જોઈએ. એટલાં બાકી નથી."],
  mZero: ["Reached 0 exactly!", "ठीक 0 पर पहुँचे!", "બરાબર 0 પર પહોંચ્યા!"],
  rBuild: ["Built a {n} by {n} square!", "{n} गुणा {n} का वर्ग बन गया!", "{n} બાય {n} નો ચોરસ બન્યો!"],
  missBuild: ["That is {a} by {a}. Need {n} by {n}.", "यह {a} गुणा {a} है। {n} गुणा {n} चाहिए।", "આ {a} બાય {a} છે. {n} બાય {n} જોઈએ."],
  ansBuild: ["Here is the {n} by {n} square.", "यह रहा {n} गुणा {n} का वर्ग।", "આ રહ્યો {n} બાય {n} નો ચોરસ."],
  rTake: ["Done! No more corners come off.", "पूरा! अब कोई कोना नहीं हटता।", "પૂરું! હવે કોઈ ખૂણો નીકળતો નથી."],
  mMore: ["You can still take a corner.", "अभी एक कोना और हट सकता है।", "હજી એક ખૂણો કાઢી શકાય."],
  ansTake: ["It stops here. Look at what is left.", "यहाँ रुकता है। देखो क्या बचा।", "અહીં અટકે છે. શું બાકી રહ્યું તે જુઓ."],
  rP1: ["Yes! The corner holds {d} dots.", "सही! कोने में {d} बिंदु हैं।", "સાચું! ખૂણામાં {d} ટપકાં છે."],
  mP1: ["Not quite. Two arms plus one corner dot.", "ठीक नहीं। दो भुजाएँ और एक कोने का बिंदु।", "બરાબર નથી. બે બાજુ અને એક ખૂણાનું ટપકું."],
  mPArm: ["You counted the arms. Add the corner dot.", "भुजाएँ गिनीं। कोने का बिंदु भी जोड़ो।", "બાજુ ગણી. ખૂણાનું ટપકું પણ ઉમેરો."],
  mPOne: ["The corner runs along two sides, not one.", "कोना एक नहीं, दो भुजाओं पर चलता है।", "ખૂણો એક નહીં, બે બાજુ પર ચાલે છે."],
  aP1: ["The corner holds {d} dots.", "कोने में {d} बिंदु हैं।", "ખૂણામાં {d} ટપકાં છે."],
  rName: ["Right! {l} add to {s}.", "सही! {l} का योग {s} है।", "સાચું! {l} નો સરવાળો {s} છે."],
  aName: ["The corners were {l}.", "कोने थे {l}।", "ખૂણા હતા {l}."],
  rSum: ["Right! {n} by {n} gives {s}.", "सही! {n} गुणा {n} = {s}।", "સાચું! {n} બાય {n} = {s}."],
  mSum: ["Count the dots in the whole square.", "पूरे वर्ग के बिंदु गिनो।", "આખા ચોરસનાં ટપકાં ગણો."],
  aSum: ["The square holds {s} dots.", "वर्ग में {s} बिंदु हैं।", "ચોરસમાં {s} ટપકાં છે."],
  rStop: ["Right! It stops at {b}.", "सही! यह {b} पर रुकता है।", "સાચું! તે {b} પર અટકે છે."],
  mStop: ["Count the dots that are left.", "बचे हुए बिंदु गिनो।", "બાકી રહેલાં ટપકાં ગણો."],
  aStop: ["It stops at {b}.", "यह {b} पर रुकता है।", "તે {b} પર અટકે છે."],
  rIsSq: ["Right! It stopped above 0.", "सही! यह 0 से ऊपर रुका।", "સાચું! તે 0 થી ઉપર અટક્યું."],
  mIsSq: ["A square number reaches exactly 0.", "वर्ग संख्या ठीक 0 पर पहुँचती है।", "ચોરસ સંખ્યા બરાબર 0 પર પહોંચે છે."],
  aIsSq: ["{N} is not a square number.", "{N} वर्ग संख्या नहीं है।", "{N} ચોરસ સંખ્યા નથી."],
  rRoot: ["Right! {c} corners, so the root is {c}.", "सही! {c} कोने, तो वर्गमूल {c} है।", "સાચું! {c} ખૂણા, તો વર્ગમૂળ {c} છે."],
  mRoot: ["Count the corners you took off.", "हटाए गए कोने गिनो।", "કાઢેલા ખૂણા ગણો."],
  aRoot: ["{c} corners came off. The root is {c}.", "{c} कोने हटे। वर्गमूल {c} है।", "{c} ખૂણા નીકળ્યા. વર્ગમૂળ {c} છે."],
  rSqM: ["Right! {a} + {b} = {s}.", "सही! {a} + {b} = {s}।", "સાચું! {a} + {b} = {s}."],
  mSqM: ["Add the corner to {a}.", "{a} में कोना जोड़ो।", "{a} માં ખૂણો ઉમેરો."],
  aSqM: ["{a} + {b} = {s}", "{a} + {b} = {s}", "{a} + {b} = {s}"],
  /* hint ladders, one per kind of step: orient, strategy, specific - none states the step's answer */
  hP1: ["Look at the empty corner by the square.", "वर्ग के पास का खाली कोना देखो।", "ચોરસ પાસેનો ખાલી ખૂણો જુઓ."],
  hP2: ["A corner has two arms and one corner dot.", "कोने में दो भुजाएँ और एक कोने का बिंदु है।", "ખૂણામાં બે બાજુ અને એક ખૂણાનું ટપકું છે."],
  hP3: ["Each arm is as long as a side: {n} dots.", "हर भुजा वर्ग की भुजा जितनी: {n} बिंदु।", "દરેક બાજુ ચોરસની બાજુ જેટલી: {n} ટપકાં."],
  hP3one: ["Each arm is as long as a side: 1 dot.", "हर भुजा वर्ग की भुजा जितनी: 1 बिंदु।", "દરેક બાજુ ચોરસની બાજુ જેટલી: 1 ટપકું."],
  hB1: ["Each press adds the next corner.", "हर बार दबाने पर अगला कोना जुड़ता है।", "દરેક વાર દબાવવાથી આગલો ખૂણો ઉમેરાય."],
  hB2: ["Each corner makes each side one dot longer.", "हर कोना हर भुजा को एक बिंदु बढ़ाता है।", "દરેક ખૂણો દરેક બાજુને એક ટપકું વધારે."],
  hB3: ["Stop when the square is {n} by {n}.", "वर्ग {n} गुणा {n} होने पर रुको।", "ચોરસ {n} બાય {n} થાય ત્યારે અટકો."],
  hN1: ["Each colour is one corner.", "हर रंग एक कोना है।", "દરેક રંગ એક ખૂણો છે."],
  hN2: ["Count the dots in each colour.", "हर रंग के बिंदु गिनो।", "દરેક રંગનાં ટપકાં ગણો."],
  hN3: ["The first corner is 1 dot. Count the next.", "पहला कोना 1 बिंदु है। अगला गिनो।", "પહેલો ખૂણો 1 ટપકું છે. આગલો ગણો."],
  hS1: ["The corners made one square.", "कोनों से एक वर्ग बना।", "ખૂણાથી એક ચોરસ બન્યો."],
  hS3: ["{n} rows, {n} dots in each row.", "{n} पंक्तियाँ, हर पंक्ति में {n} बिंदु।", "{n} હાર, દરેક હારમાં {n} ટપકાં."],
  hQ1: ["{n} by {n} plus one corner is the next square.", "{n} गुणा {n} में एक कोना जोड़ो, अगला वर्ग।", "{n} બાય {n} માં એક ખૂણો ઉમેરો, આગલો ચોરસ."],
  hQ3: ["Work out {a} + {b}.", "{a} + {b} निकालो।", "{a} + {b} ગણો."],
  hT1: ["Can the next corner come off what is left?", "क्या अगला कोना बचे हुए में से हट सकता है?", "શું આગલો ખૂણો બાકીમાંથી નીકળી શકે?"],
  hT2: ["Take 1, then 3, then 5. A square ends at 0.", "1, फिर 3, फिर 5 हटाओ। वर्ग 0 पर रुकता है।", "પહેલાં 1, પછી 3, પછી 5. ચોરસ 0 પર અટકે."],
  hT3: ["Keep going until the next corner is too big.", "तब तक हटाओ जब तक अगला कोना बड़ा न पड़े।", "આગલો ખૂણો મોટો ન પડે ત્યાં સુધી કાઢો."],
  hT4: ["A square reaches exactly 0. Count corners.", "वर्ग ठीक 0 पर पहुँचता है। कोने गिनो।", "ચોરસ બરાબર 0 પર પહોંચે. ખૂણા ગણો."],
  hA1: ["Some dots could not make a corner.", "कुछ बिंदु कोना नहीं बना सके।", "કેટલાંક ટપકાં ખૂણો ન બનાવી શક્યાં."],
  hA3: ["Or work out {N} − {s}.", "या {N} − {s} निकालो।", "અથવા {N} − {s} ગણો."],
  hY1: ["Did taking corners reach 0?", "क्या कोने हटाकर 0 आया?", "શું ખૂણા કાઢતાં 0 આવ્યું?"],
  hY3: ["Look at the dots that are left.", "बचे हुए बिंदु देखो।", "બાકી રહેલાં ટપકાં જુઓ."],
  hR3: ["Count the dots along one side.", "एक भुजा के बिंदु गिनो।", "એક બાજુનાં ટપકાં ગણો."],
  /* the board */
  addC: ["Add corner", "कोना जोड़ें", "ખૂણો ઉમેરો"], takeC: ["Take off", "हटाएँ", "કાઢો"],
  oddW: ["Odd numbers added", "जुड़ी विषम संख्याएँ", "ઉમેરેલી અયુગ્મ સંખ્યાઓ"], subW: ["Corners taken off", "हटाए गए कोने", "કાઢેલા ખૂણા"],
  gLab: ["{n} by {n}", "{n} गुणा {n}", "{n} બાય {n}"],
  gStart: ["Start: {N} dots", "शुरू में: {N} बिंदु", "શરૂઆતમાં: {N} ટપકાં"], gLeft: ["{b} dots left", "{b} बिंदु बचे", "{b} ટપકાં બાકી"],
  sumL: ["Sum = {s}", "योग = {s}", "સરવાળો = {s}"],
  lastC: ["Corner {c} holds {d} dots", "कोना {c} में {d} बिंदु", "ખૂણો {c} માં {d} ટપકાં"],
  lastC1: ["Corner 1 holds 1 dot", "कोना 1 में 1 बिंदु", "ખૂણો 1 માં 1 ટપકું"],
  armS: ["{d} = {a} + {a} + 1", "{d} = {a} + {a} + 1", "{d} = {a} + {a} + 1"],
  dotsN: ["{d} dots", "{d} बिंदु", "{d} ટપકાં"], bigSum: ["{a} + {b} = {s}", "{a} + {b} = {s}", "{a} + {b} = {s}"],
  /* the working card */
  wOdds: ["{l} = {s} = {n} × {n}", "{l} = {s} = {n} × {n}", "{l} = {s} = {n} × {n}"],
  wSquare: ["The first n odd numbers add to n × n.", "पहली n विषम संख्याओं का योग n × n है।", "પહેલી n અયુગ્મ સંખ્યાઓનો સરવાળો n × n છે."],
  wArms: ["{d} = {a} + {a} + 1: two arms and a corner.", "{d} = {a} + {a} + 1: दो भुजाएँ और एक कोना।", "{d} = {a} + {a} + 1: બે બાજુ અને એક ખૂણો."],
  wEq: ["{a} + {b} = {s}", "{a} + {b} = {s}", "{a} + {b} = {s}"],
  wTake: ["{e}", "{e}", "{e}"],
  wNotSq: ["{N} stops at {b}, not 0. It is not a square number.", "{N} 0 पर नहीं, {b} पर रुका। यह वर्ग संख्या नहीं है।", "{N} 0 પર નહીં, {b} પર અટક્યો. તે ચોરસ સંખ્યા નથી."],
  wRoot: ["{N} reaches 0 after {c} corners. So the square root of {N} is {c}.", "{N} {c} कोनों के बाद 0 पर पहुँचा। इसलिए {N} का वर्गमूल {c} है।", "{N} {c} ખૂણા પછી 0 પર પહોંચ્યો. તેથી {N} નું વર્ગમૂળ {c} છે."],
  wNthM: ["The {m}th odd number is 2 × {m} − 1 = {d}.", "{m}वीं विषम संख्या 2 × {m} − 1 = {d} है।", "{m}મી અયુગ્મ સંખ્યા 2 × {m} − 1 = {d} છે."]
});

/* ---- the numbers, all computed ---- */
var PAL = ["#5B55E7", "#D9604C", "#2A9D96", "#4E81B6", "#E05A9A", "#2E8540", "#F2B705", "#8E5BD6"];
var PILE = "#8A94A6", PCOLS = 10, TSIDE = 7;   /* take-off rounds: N sits as a plain pile in rows of 10 (never inside a square frame); each corner taken off moves into a square of up to 7 by 7 */
function pc(c) { return PAL[(c - 1) % PAL.length]; }
function chipInk(c) { return (c - 1) % 8 === 6 ? C.ink : "#fff"; }
function oddOf(n) { return 2 * n - 1; }
function oddL(n, sep) { var a = [], i; for (i = 1; i <= n; i++) a.push(oddOf(i)); return a.join(sep); }
function natL(n) { var a = [], i; for (i = 1; i <= n; i++) a.push(i); return a.join(", "); }
function evenL(n) { var a = [], i; for (i = 1; i <= n; i++) a.push(2 * i); return a.join(", "); }
function stops(N) { var j = 0, rem = N; while (rem >= oddOf(j + 1)) { j++; rem -= oddOf(j); } return { j: j, rem: rem }; }   /* take 1, 3, 5, ... while the next corner fits */
function takeEq(N) { var s = stops(N), i, t = String(N); for (i = 1; i <= s.j; i++) t += " − " + oddOf(i); return t + " = " + s.rem; }
function place(ok, bad, pos) { var a = bad.slice(); a.splice(pos % (bad.length + 1), 0, ok); return a; }
function ot(o) { return o.charAt(0) === "@" ? tr(o.slice(1)) : o; }
function past(r, id) { return S.closed || r.steps.indexOf(stepId()) > r.steps.indexOf(id); }   /* has the child already answered step id of this round? */
var CELLS = {};
function cellsOf(side) {   /* corner c is the inverted L of 2c-1 cells: column c-1 (rows 0..c-1) then row c-1 (columns 0..c-2); the first j*j cells are the j-by-j square */
  if (CELLS[side]) return CELLS[side];
  var a = [], c, i; for (c = 1; c <= side; c++) { for (i = 0; i < c; i++) a.push([i, c - 1, c]); for (i = 0; i < c - 1; i++) a.push([c - 1, i, c]); }
  return (CELLS[side] = a);
}
function lPath(x, y, a, p, e) {   /* the empty slot of the next corner round an a-wide square at (x, y), p thick, inset by e */
  return "M" + (x + a + e) + " " + (y + e) + " H" + (x + a + p - e) + " V" + (y + a + p - e) + " H" + (x + e) + " V" + (y + a + e) + " H" + (x + a + e) + " Z";
}

var RR = [
  { n: 1, kind: "build", start: 1, target: 5, steps: ["pickP", "build", "pickN"] },
  { n: 2, kind: "build", start: 1, target: 7, hideSum: true, steps: ["build", "pickS"] },
  { n: 3, kind: "build", start: 6, target: 7, hideSum: true, steps: ["pickP", "build", "pickS"] },
  { n: 4, kind: "take", N: 38, steps: ["take", "pickA", "pickB"] },
  { n: 5, kind: "take", N: 49, steps: ["take", "pickA"] },
  { n: 6, kind: "big", start: 35, target: 36, hideSum: true, steps: ["pickP", "build", "pickS"] }
];
function PK(r, id) {   /* the multiple-choice step: task, options (the right one rotates), and its three messages */
  var pos = (r.n + r.steps.indexOf(id)) % 3, n = r.n, d, s, o;
  if (n === 1 && id === "pickP") { d = oddOf(2); return { t: ["tPredNext"], opts: place(String(d), [String(d - 1), String(d + 1)], pos), ok: String(d), R: ["rP1", { d: d }], M: ["mP1"], A: ["aP1", { d: d }] }; }
  if (n === 1) { s = r.target * r.target; return { t: ["tName"], opts: place(oddL(5, ", "), [natL(5), evenL(5)], pos), ok: oddL(5, ", "), R: ["rName", { l: oddL(5, ", "), s: s }], M: ["hN2"], A: ["aName", { l: oddL(5, ", ") }] }; }
  if (n === 2) { s = r.target * r.target; return { t: ["tSum", { l: oddL(7, " + ") }], opts: place(String(s), [String(r.target * oddOf(7)), String(oddOf(7) * oddOf(7))], pos), ok: String(s), R: ["rSum", { n: 7, s: s }], M: ["mSum"], A: ["aSum", { s: s }] }; }
  if (n === 3 && id === "pickP") { d = oddOf(r.start + 1); return { t: ["tPred6", { n: r.start }], opts: place(String(d), [String(2 * r.start), String(r.start + 1)], pos), ok: String(d), R: ["rP1", { d: d }], M: ["mP1"], A: ["aP1", { d: d }] }; }
  if (n === 3) { s = r.target * r.target; return { t: ["tDots", { n: r.target }], opts: place(String(s), [String(r.start * r.target), String(oddOf(r.target))], pos), ok: String(s), R: ["rSum", { n: 7, s: s }], M: ["mSum"], A: ["aSum", { s: s }] }; }
  if (n === 4 && id === "pickA") { var st = stops(r.N); return { t: ["tStops", { N: r.N }], opts: place(String(st.rem), ["0", String(oddOf(st.j + 1))], pos), ok: String(st.rem), R: ["rStop", { b: st.rem }], M: ["mStop"], A: ["aStop", { b: st.rem }] }; }
  if (n === 4) return { t: ["tIsSq", { N: r.N }], opts: place("@oNo", ["@oYes"], pos), ok: "@oNo", R: ["rIsSq"], M: ["mIsSq"], A: ["aIsSq", { N: r.N }] };
  if (n === 5) { var c = stops(r.N).j; return { t: ["tRoot", { N: r.N }], opts: place(String(c), [String(2 * c), String((r.N - 1) / 2)], pos), ok: String(c), R: ["rRoot", { c: c }], M: ["mRoot"], A: ["aRoot", { c: c }] }; }
  if (id === "pickP") { d = oddOf(r.target); return { t: ["tPredBig", { n: r.start, sq: r.start * r.start }], opts: place(String(d), [String(2 * r.start), String(r.target)], pos), ok: String(d), R: ["rP1", { d: d }], M: ["mP1"], A: ["aP1", { d: d }] }; }
  s = r.target * r.target; o = r.start * r.start;
  return { t: ["tSqM", { m: r.target }], opts: place(String(s), [String(r.start * r.target), String(o + r.target)], pos), ok: String(s), R: ["rSqM", { a: o, b: oddOf(r.target), s: s }], M: ["mSqM", { a: o }], A: ["aSqM", { a: o, b: oddOf(r.target), s: s }] };
}
function maxK(r) { return r.kind === "big" ? r.target : r.target + 1; }   /* one corner past the target is allowed (Undo takes it back) */
function addCorner() {
  var r = roundOf(), w = S.w, d;
  if (w.k >= maxK(r)) return;
  w.k++; w.at = now(); sfx.pop(); d = oddOf(w.k);
  say(r.kind === "big" ? tr("aP1", { d: d }) : r.n === 1 ? tr("mAddC", { c: w.k }) : tr("mAddH", { c: w.k, d: d }), "info");   /* round 1 asks for the corner sizes next, so it does not announce them */
}
function undoCorner() {
  var r = roundOf(), w = S.w;
  if (w.k <= r.start) return;
  say(tr("mUndo", { c: w.k }), "info"); w.k--; w.at = 0; sfx.tick();
}
function takeCorner() {   /* moves the next corner from the pile into the square; never says how many are left (the next step asks) */
  var r = roundOf(), w = S.w, rem = r.N - w.j * w.j, d = oddOf(w.j + 1);
  if (rem >= d) { w.j++; w.at = now(); sfx.fold(); if (rem === d) { sfx.ok(); say(tr("mZero"), "good"); } else say(d === 1 ? tr("mTake1") : tr("mTake", { d: d }), "info"); }
  else softMiss(tr("mStuck", { d: d }));
}
function chipsRow(g, items, x0, y0, wMax) {   /* coloured number chips joined by "+", wrapping to a second row; returns the bottom of the last row */
  var x = x0, y = y0, i;
  for (i = 0; i < items.length; i++) {
    var cw = measure(items[i].t, T.micro) + 34, last = i === items.length - 1;
    if (x > x0 && x + cw + (last ? 0 : 30) > x0 + wMax) { x = x0; y += 50; }
    chip(g, x + cw / 2, y, items[i].t, { size: "micro", fill: pc(items[i].c), stroke: pc(items[i].c), ink: chipInk(items[i].c), h: 44 });
    x += cw; if (!last) { txt(g, "+", x + 15, y + 11, { size: "micro", anchor: "middle", fill: C.inkSoft }); x += 30; }
  }
  return y + 22;
}
function dot(g, cx, cy, rd, fill, pp) { return el("circle", { cx: cx, cy: cy, r: rd, fill: fill, stroke: "#1D2330", "stroke-opacity": 0.45, "stroke-width": 2.5, class: pp ? "np-pop" : null, style: pp }, g); }

function drawGrid(g, bw, bh, r, w, id, pick, top, gh, by) {   /* rounds 1-3: the dot square on a white card, scaled to this step's own figure */
  var k = w.k, F = id === "pickP" ? k + 1 : pick ? k : maxK(r), p = Math.min(110, Math.floor((gh - 56) / F)), rd = p * 0.36, i;
  var shown = !r.hideSum || S.closed || k <= r.start, list = r.n === 1 ? S.closed : id !== "pickP", limit = pick ? bh - 70 : by - 8;
  var pw = Math.min(560, bw - 88 - gh - 36), gx = 44 + (bw - 88 - (pick && !list ? gh : gh + 36 + pw)) / 2, px = gx + gh + 36, ox = gx + (gh - F * p) / 2, oy = top + (gh - F * p) / 2;   /* nothing beside it: the card sits in the middle */
  txt(g, tr("gLab", { n: k }), gx + gh / 2, 72, { size: "label", anchor: "middle", fill: C.brand, maxw: gh, sizes: ["label", "micro"] });
  var fig = grp(g, { "data-fig": "1" });
  el("rect", { x: gx, y: top, width: gh, height: gh, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, fig);
  if (id === "pickP") el("path", { d: lPath(ox, oy, k * p, p, 5), fill: C.accentPale, stroke: C.accent, "stroke-width": 3, "stroke-dasharray": "10 8", "stroke-linejoin": "round" }, fig);   /* an EMPTY slot: its shape, never its dots */
  var cells = cellsOf(k);
  for (i = 0; i < cells.length; i++) { var cl = cells[i]; dot(fig, ox + cl[1] * p + p / 2, oy + cl[0] * p + p / 2, rd, pc(cl[2]), cl[2] === k && w.at && k > r.start ? anim(w.at, 500) : null); }
  if (list) {   /* round 1 asks which odd numbers were added, so its list and sum wait until that is answered; a predict step hides the list (its next term is the answer) */
    txt(g, tr("oddW"), px, 72, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw });
    var items = [], c; for (c = 1; c <= k; c++) items.push({ t: String(oddOf(c)), c: c });
    var ys = chipsRow(g, items, px, 108, pw) + 52;
    txt(g, tr("sumL", { s: shown ? k * k : "?" }), px, ys, { size: "speech", fill: C.ink, maxw: pw });
    txt(g, k === 1 ? tr("lastC1") : tr("lastC", { c: k, d: oddOf(k) }), px, ys + 44, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw });
    if (k >= 2 && w.at && ys + 88 <= limit) txt(g, tr("armS", { d: oddOf(k), a: k - 1 }), px, ys + 88, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw });
  }
  if (!pick) {
    var bwid = (pw - 14) / 2, off = S.closed;
    bbtn(g, "add", "Add corner", px, by, bwid, 104, tr("addC"), addCorner, { kind: "primary", size: "prompt", disabled: off || k >= maxK(r) });
    bbtn(g, "undo", "Undo", px + bwid + 14, by, bwid, 104, tr("undo"), undoCorner, { kind: "ghost", size: "prompt", disabled: off || k <= r.start });
  }
}
function drawBig(g, bw, bh, r, w, id, pick, top, gh, by) {   /* round 6: 35 by 35 is too many dots to draw, so it is a block with the corner wrapped round it */
  var k = w.k, t = 30, bs = Math.min(gh - t - 10, 400), gridW = bs + t + 150, pw = Math.min(560, bw - 88 - gridW - 36);
  var gx = 44 + (bw - 88 - (gridW + 36 + pw)) / 2, px = gx + gridW + 36, by0 = top + (gh - bs - t) / 2, pa = anim(w.at, 500);
  var armD = "M" + (gx + bs) + " " + by0 + " h" + t + " v" + (bs + t) + " h" + (-(bs + t)) + " v" + (-t) + " h" + bs + " Z";
  txt(g, tr("gLab", { n: k }), gx + bs / 2, 72, { size: "label", anchor: "middle", fill: C.brand, maxw: gridW, sizes: ["label", "micro"] });
  var fig = grp(g, { "data-fig": "1" });
  el("rect", { x: gx, y: by0, width: bs, height: bs, rx: 6, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, fig);
  txt(fig, r.start + " × " + r.start, gx + bs / 2, by0 + bs / 2 - 6, { size: "prompt", anchor: "middle", fill: C.accentDark, maxw: bs - 20, sizes: ["prompt", "label"] });
  txt(fig, "= " + (r.start * r.start), gx + bs / 2, by0 + bs / 2 + 44, { size: "prompt", anchor: "middle", fill: C.accentDark, maxw: bs - 20, sizes: ["prompt", "label"] });
  if (id === "pickP") el("path", { d: armD, fill: "none", stroke: C.accent, "stroke-width": 3, "stroke-dasharray": "10 8", "stroke-linejoin": "round" }, fig);
  if (k > r.start) {
    el("path", { d: armD, fill: pc(k), stroke: "#1D2330", "stroke-opacity": 0.45, "stroke-width": 2.5, "stroke-linejoin": "round", class: pa ? "np-lay" : null, style: pa }, fig);
    txt(g, tr("dotsN", { d: oddOf(k) }), gx + bs + t + 14, by0 + bs / 2 + 11, { size: "micro", fill: C.ink });
    txt(g, tr("lastC", { c: k, d: oddOf(k) }), px, 100, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw });
    txt(g, tr("armS", { d: oddOf(k), a: k - 1 }), px, 150, { size: "label", fill: C.ink, maxw: pw });
    txt(g, tr("bigSum", { a: r.start * r.start, b: oddOf(k), s: S.closed ? k * k : "?" }), px, 214, { size: "speech", fill: C.ink, maxw: pw });
  } else txt(g, tr("bigSum", { a: r.start * r.start, b: "?", s: "?" }), px, 150, { size: "speech", fill: C.inkSoft, maxw: pw });
  if (!pick) {
    var bwid = (pw - 14) / 2, off = S.closed;
    bbtn(g, "add", "Add corner", px, by, bwid, 104, tr("addC"), addCorner, { kind: "primary", size: "prompt", disabled: off || k >= maxK(r) });
    bbtn(g, "undo", "Undo", px + bwid + 14, by, bwid, 104, tr("undo"), undoCorner, { kind: "ghost", size: "prompt", disabled: off || k <= r.start });
  }
}
function drawTake(g, bw, bh, r, w, id, pick, top, gh, by) {   /* rounds 4-5: the pile of N dots on the left, the square the taken corners build on the right */
  var rail = pick ? 0 : 260, avail = bw - 88 - (rail ? rail + 36 : 0), pad = 26, gap = 64, rows = Math.ceil(r.N / PCOLS);
  var p = Math.floor(Math.min(64, (gh - 2 * pad) / TSIDE, (avail - 2 * pad - gap) / (PCOLS + TSIDE))), rd = p * 0.36;
  var mw = (PCOLS + TSIDE) * p + gap + 2 * pad, mx = 44 + (avail - mw) / 2, ax = mx + pad, sx = ax + PCOLS * p + gap;
  var ay = top + (gh - rows * p) / 2, sy = top + (gh - TSIDE * p) / 2, rem = r.N - w.j * w.j, cells = cellsOf(TSIDE), i, cl;
  var fig = grp(g, { "data-fig": "1" });
  el("rect", { x: mx, y: top, width: mw, height: gh, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, fig);
  el("line", { x1: sx - gap / 2, y1: top + 24, x2: sx - gap / 2, y2: top + gh - 24, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "8 10" }, fig);
  for (i = 0; i < rem; i++) dot(fig, ax + (i % PCOLS) * p + p / 2, ay + Math.floor(i / PCOLS) * p + p / 2, rd, PILE, null);
  for (i = 0; i < w.j * w.j; i++) { cl = cells[i]; dot(fig, sx + cl[1] * p + p / 2, sy + cl[0] * p + p / 2, rd, pc(cl[2]), cl[2] === w.j && w.at ? anim(w.at, 500) : null); }
  var told = w.j && (r.n !== 4 || past(r, "pickA"));   /* round 4 asks what is left: the count waits until that is answered */
  txt(g, told ? tr("gLeft", { b: rem }) : tr("gStart", { N: r.N }), ax + PCOLS * p / 2, 72, { size: "label", anchor: "middle", fill: C.brand, maxw: PCOLS * p + gap - 16, sizes: ["label", "micro"] });
  txt(g, tr("subW"), sx + TSIDE * p / 2, 72, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: TSIDE * p + gap - 16, sizes: ["label", "micro"] });
  if (!pick) {
    var rx = mx + mw + 36, off = S.closed;
    bbtn(g, "take", "Take off", rx, by - 118, rail, 104, tr("takeC"), takeCorner, { kind: "primary", size: "prompt", disabled: off });
    bbtn(g, "reset", "Reset", rx, by, rail, 104, tr("reset"), function () { w.j = 0; w.at = 0; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || !w.j });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return r.kind === "take" ? { j: 0, at: 0 } : { k: r.start, at: 0 }; },
  task: function (r, id) {
    if (isPick(id)) { var p = PK(r, id); return tr(p.t[0], p.t[1]); }
    if (id === "take") return tr(r.N === 49 ? "tTake0" : "tTake", { N: r.N });
    if (r.n === 1) return tr("tBuild", { n: r.target });
    if (r.n === 2) return tr("tBuildSum", { l: oddL(r.target, " + ") });
    return tr("tAddOne", { n: r.start });
  },
  say: function (r, id) { return isPick(id) ? tr("sayPick") : id === "take" ? tr("sayTake") : tr("sayBuild"); },
  ready: function (r, id, w) { return id === "take" ? w.j >= 1 : w.k > r.start; },
  judge: function (r, id, w) {
    if (id === "take") return r.N - w.j * w.j < oddOf(w.j + 1) ? null : { kind: "more" };
    return w.k === r.target ? null : { kind: "side", a: w.k };
  },
  reveal: function (r, id, w) { if (id === "take") w.j = stops(r.N).j; else w.k = r.target; w.at = 0; },
  pick: function (r, id) { var p = PK(r, id); return { opts: p.opts.map(ot), ans: ot(p.ok) }; },
  truth: function (r) {
    var id = r.steps[r.steps.length - 1];
    if (r.kind === "take") return r.n === 4 ? String(stops(r.N).rem) : String(stops(r.N).j);
    return ot(PK(r, id).ok);
  },
  msg: function (r, id, kind, j) {
    var p, m, v;
    if (isPick(id)) {
      p = PK(r, id); m = kind === "right" ? p.R : kind === "ans" ? p.A : p.M;
      if (kind === "miss" && id === "pickP" && S.chosen != null) { v = p.opts[S.chosen]; m = v === String(2 * r.start) ? ["mPArm"] : v === String(r.start + 1) ? ["mPOne"] : ["mP1"]; }   /* about the option picked, never naming the right one */
      return tr(m[0], m[1]);
    }
    if (id === "take") return kind === "right" ? tr("rTake") : kind === "ans" ? tr("ansTake") : tr("mMore");
    return kind === "right" ? tr("rBuild", { n: r.target }) : kind === "ans" ? tr("ansBuild", { n: r.target }) : tr("missBuild", { a: j ? j.a : 0, n: r.target });
  },
  hints: function (r, id) {   /* one ladder per kind of step: orient, strategy, specific - none states the step's answer */
    var o = r.start * r.start;
    if (id === "pickP") return [tr("hP1"), tr("hP2"), r.start === 1 ? tr("hP3one") : tr("hP3", { n: r.start })];
    if (id === "build") return [tr("hB1"), tr("hB2"), tr("hB3", { n: r.target })];
    if (id === "pickN") return [tr("hN1"), tr("hN2"), tr("hN3")];
    if (id === "pickS") return r.kind === "big" ? [tr("hQ1", { n: r.start }), tr("mSqM", { a: o }), tr("hQ3", { a: o, b: oddOf(r.target) })] : [tr("hS1"), tr("mSum"), tr("hS3", { n: r.target })];
    if (id === "take") return [tr("hT1"), tr("hT2"), tr(r.n === 5 ? "hT4" : "hT3")];
    if (r.n === 5) return [tr("hS1"), tr("mRoot"), tr("hR3")];
    if (id === "pickA") { var q = stops(r.N).j; return [tr("hA1"), tr("mStop"), tr("hA3", { N: r.N, s: q * q })]; }
    return [tr("hY1"), tr("mIsSq"), tr("hY3")];
  },
  working: function (r) {
    var N = r.N, st = r.kind === "take" ? stops(N) : null, d;
    if (r.n === 1) return [tr("wOdds", { l: oddL(5, " + "), s: 25, n: 5 }), tr("wSquare")];
    if (r.n === 2) return [tr("wOdds", { l: oddL(7, " + "), s: 49, n: 7 }), tr("wSquare")];
    if (r.n === 3) return [tr("wArms", { d: 13, a: 6 }), tr("wEq", { a: 36, b: 13, s: 49 })];
    if (r.n === 4) return [tr("wTake", { e: takeEq(N) }), tr("wNotSq", { N: N, b: st.rem })];
    if (r.n === 5) return [tr("wTake", { e: takeEq(N) }), tr("wRoot", { N: N, c: st.j })];
    d = oddOf(r.target); return [tr("wNthM", { m: r.target, d: d }), tr("wEq", { a: r.start * r.start, b: d, s: r.target * r.target })];
  },
  snap: function (r, w, id) {   /* the teacher agent reads this: an answer the child has not given yet is null here too */
    var take = r.kind === "take", shown = r.n === 1 ? S.closed : !r.hideSum || S.closed || w.k <= r.start;
    return { cardIndex: S.i + 1, corners: take ? (r.n === 5 && !S.closed ? null : w.j) : w.k, side: take ? null : w.k, sum: take ? null : (shown ? w.k * w.k : null), remainder: take && S.closed ? r.N - w.j * w.j : null };
  },
  secrets: function (r, id) {   /* what must not be on screen at the start of this step */
    if (id === "pickP") return [String(oddOf(r.start + 1))];
    if (r.n === 1) return [oddL(5, ", "), oddL(5, " + "), "25"];
    if (id === "pickS" || id === "build") return [String(r.target * r.target)];
    if (r.n === 4) return id === "pickB" ? [tr("aIsSq", { N: r.N })] : [String(stops(r.N).rem)];
    return [String(stops(r.N).j)];
  },
  selfcheck: function () {   /* every stored answer re-derived another way */
    var bad = [], N, n, s, i, q, st, c, seen;
    for (N = 1; N <= 3000; N++) { q = Math.floor(Math.sqrt(N)); while (q * q > N) q--; while ((q + 1) * (q + 1) <= N) q++; st = stops(N); if (st.j !== q || st.rem !== N - q * q) bad.push("stops(" + N + ")"); }
    for (n = 1; n <= 60; n++) { for (s = 0, i = 1; i <= n; i++) s += i + (i - 1); if (s !== n * n || oddOf(n) !== n + n - 1) bad.push("odd sum " + n); }
    for (n = 1; n <= 9; n++) { c = cellsOf(n); seen = {}; if (c.length !== n * n) bad.push("cells " + n); for (i = 0; i < c.length; i++) { if (Math.max(c[i][0], c[i][1]) + 1 !== c[i][2] || seen[c[i][0] + "," + c[i][1]]) bad.push("cell " + c[i]); seen[c[i][0] + "," + c[i][1]] = 1; } }
    RR.forEach(function (r) { r.steps.forEach(function (id) { if (!isPick(id)) return; var p = PK(r, id); if (p.opts.indexOf(p.ok) < 0) bad.push("r" + r.n + " " + id + ": answer not offered"); if (p.opts.filter(function (x, k) { return p.opts.indexOf(x) !== k; }).length) bad.push("r" + r.n + " " + id + ": two options are the same"); }); });
    if (PK(RR[0], "pickP").ok !== "3" || PK(RR[2], "pickP").ok !== "13" || PK(RR[3], "pickA").ok !== "2" || PK(RR[4], "pickA").ok !== "7" || PK(RR[5], "pickP").ok !== "71" || PK(RR[5], "pickS").ok !== String(1225 + 71) || 36 * 36 !== 1296) bad.push("the plan's answers (3, 13, 2, 7, 71, 1296) differ");
    return bad;
  },
  solve: function (r, id, w) { if (id === "take") w.j = stops(r.N).j; else if (id === "build") w.k = r.target; },
  wrong: function (r, id, w) {
    if (id === "take") w.j = 1;
    else if (id === "build") { var wk = r.target - 1 > r.start ? r.target - 1 : r.target + 1; w.k = wk > maxK(r) ? r.start : wk; }
  },
  introArt: function (g, x, y, w, h) { var i, j, p = 52, x0 = x + w / 2 - 2 * p, y0 = y + h / 2 - 1.5 * p; for (i = 0; i < 4; i++) for (j = 0; j < 4; j++) el("circle", { cx: x0 + i * p, cy: y0 + j * p, r: 16, fill: pc(Math.max(i, j) + 1) }, g); },
  geo: function () { return { k: S.w.k, j: S.w.j, rem: S.w.j != null ? RR[S.i].N - S.w.j * S.w.j : null }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), top = 92, gh = bh - top - 40, by = bh - 48 - 104;
    (r.kind === "take" ? drawTake : r.kind === "big" ? drawBig : drawGrid)(g, bw, bh, r, w, id, pick, top, gh, by);
  },
  pillKeys: { sayBuild: 0, sayTake: 0, sayPick: 0, mAddC: { c: 8 }, mAddH: { c: 8, d: 15 }, mUndo: { c: 8 }, mTake1: 0, mTake: { d: 13 }, mStuck: { d: 13 }, mZero: 0, rBuild: { n: 7 }, missBuild: { a: 8, n: 7 }, ansBuild: { n: 7 },
    rTake: 0, mMore: 0, ansTake: 0, rP1: { d: 13 }, mP1: 0, mPArm: 0, mPOne: 0, aP1: { d: 71 }, rName: { l: "1, 3, 5, 7, 9", s: 25 }, aName: { l: "1, 3, 5, 7, 9" }, rSum: { n: 7, s: 49 }, mSum: 0, aSum: { s: 49 },
    rStop: { b: 2 }, mStop: 0, aStop: { b: 2 }, rIsSq: 0, mIsSq: 0, aIsSq: { N: 38 }, rRoot: { c: 7 }, mRoot: 0, aRoot: { c: 7 }, rSqM: { a: 1225, b: 71, s: 1296 }, mSqM: { a: 1225 }, aSqM: { a: 1225, b: 71, s: 1296 },
    hP1: 0, hP2: 0, hP3: { n: 35 }, hP3one: 0, hB1: 0, hB2: 0, hB3: { n: 36 }, hN1: 0, hN2: 0, hN3: 0, hS1: 0, hS3: { n: 7 }, hQ1: { n: 35 }, hQ3: { a: 1225, b: 71 },
    hT1: 0, hT2: 0, hT3: 0, hT4: 0, hA1: 0, hA3: { N: 38, s: 36 }, hY1: 0, hY3: 0, hR3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "odd_number_corners" });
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
