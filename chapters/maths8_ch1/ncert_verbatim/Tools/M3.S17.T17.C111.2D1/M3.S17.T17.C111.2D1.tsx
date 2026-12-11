// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch1_viral_newtools/class8_ch1_cube_stacker.html ("Cube Stacker", M3.S17.T17.C111.2D1; the HTML's own id was class8_ch1_cube_stacker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S17.T17.C111.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Cube Stacker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Cube Stacker"></svg>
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
/* Cube Stacker · M3.S17.T17.C111.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 1 A Square and A Cube.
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
var TOOL_ID = "M3.S17.T17.C111.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Cube Stacker
// KEY: cube_stacker
// PICS: hero_cube

/* NCERT Ganita Prakash Grade 8 ch 1, section 1.3 (cubes): a cube of side n is n layers of n x n unit cubes, n x n x n = n cubed.
   Learning object: the STACK. The child stacks the layers by dragging up on the cube (or tapping the level to fill), then COUNTS:
   types the cubes in one layer and the total. The tool never shows a layer count, a total or a cube number before the child answers
   (educator report 2026-11-23: the old readouts and captions did the multiplying). The drawing ends at side 6, so side 7 and 16 use the rule. */
Object.assign(STR, {
  title: ["Cube Stacker", "घन स्टैकर", "ઘન સ્ટેકર"],
  blurb: ["Stack layers. Count the cubes.", "परतें लगाओ। घन गिनो।", "સ્તર ગોઠવો. ઘન ગણો."],
  finishTitle: ["Cubes stacked and counted", "घन जमाए और गिने", "ઘન ગોઠવ્યા અને ગણ્યા"],
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Drag up on the cube, or tap the top of the outline, to stack layers.", "घन पर ऊपर की ओर खींचो, या आकृति के ऊपर दबाओ, परतें लग जाएँगी।", "ઘન પર ઉપર તરફ ખેંચો, અથવા આકૃતિની ટોચ પર ટેપ કરો, સ્તર ગોઠવાશે."],
  g2: ["Tap a box, then type its number with the keys.", "किसी डिब्बे को दबाओ, फिर कुंजियों से उसकी संख्या लिखो।", "કોઈ ખાનાને ટેપ કરો, પછી કી થી તેની સંખ્યા લખો."],
  lPer: ["One layer", "एक परत", "એક સ્તર"], lTotal: ["Total cubes", "कुल घन", "કુલ ઘન"], lSide: ["Side", "भुजा", "બાજુ"],
  chLay: ["Layers: {k}", "परतें: {k}", "સ્તર: {k}"], chPer: ["One layer: {p}", "एक परत: {p}", "એક સ્તર: {p}"], chTot: ["Total: {t}", "कुल: {t}", "કુલ: {t}"],
  capTrip: ["3 × {n} = {m}, but the cube holds {t}.", "3 × {n} = {m}, पर घन में {t} हैं।", "3 × {n} = {m}, પણ ઘનમાં {t} છે."],
  capCap: ["The drawing stops at side 6 (216 cubes).", "चित्र भुजा 6 (216 घन) तक ही बनता है।", "ચિત્ર બાજુ 6 (216 ઘન) સુધી જ બને છે."],
  chTray: ["Tray: {t}", "ट्रे: {t}", "ટ્રે: {t}"], chCube: ["Cube: side {n}", "घन: भुजा {n}", "ઘન: બાજુ {n}"], chSq: ["Square: side {n}", "वर्ग: भुजा {n}", "ચોરસ: બાજુ {n}"],
  chSide: ["Side {n}: {t}", "भुजा {n}: {t}", "બાજુ {n}: {t}"], chSideN: ["Side {n}", "भुजा {n}", "બાજુ {n}"],
  tB: ["Stack layers to fill the cube of side {n}. Then count its cubes.", "भुजा {n} का घन परतों से भरो। फिर उसके घन गिनो।", "બાજુ {n} નો ઘન સ્તરોથી ભરો. પછી તેના ઘન ગણો."],
  tW: ["What does {n} cubed mean?", "{n} का घन क्या दर्शाता है?", "{n} નો ઘન શું દર્શાવે છે?"],
  tC: ["A friend says side {n} needs 3 × {n} = {m} cubes. Right?", "दोस्त कहता है, भुजा {n} में 3 × {n} = {m} घन लगेंगे। सही?", "મિત્ર કહે છે, બાજુ {n} માં 3 × {n} = {m} ઘન લાગશે. સાચું?"],
  tL: ["How is the total made from the layers?", "कुल घन परतों से कैसे बनता है?", "કુલ ઘન સ્તરોમાંથી કેવી રીતે બને છે?"],
  tSide: ["{t} unit cubes make one cube. What is its side?", "{t} इकाई घनों से एक घन बनता है। उसकी भुजा क्या है?", "{t} એકમ ઘનથી એક ઘન બને છે. તેની બાજુ કેટલી?"],
  tM: ["Which holds more: a cube of side {c} or a square of side {m}?", "किसमें ज़्यादा: भुजा {c} का घन या भुजा {m} का वर्ग?", "કોનામાં વધુ: બાજુ {c} નો ઘન કે બાજુ {m} નો ચોરસ?"],
  tCubes: ["A tray has {t} cubes. How many do sides {a} and {b} hold?", "ट्रे में {t} घन हैं। भुजा {a} और {b} के घनों में कितने?", "ટ્રેમાં {t} ઘન છે. બાજુ {a} અને {b} ના ઘનમાં કેટલા?"],
  tCan: ["Can {t} unit cubes make a cube with none left over?", "क्या {t} इकाई घनों से बिना बचे एक घन बन सकता है?", "શું {t} એકમ ઘનથી કંઈ બાકી રહ્યા વગર ઘન બને?"],
  tRule: ["Side {n} cannot be drawn. How many unit cubes does it hold?", "भुजा {n} का घन नहीं बन सकता। उसमें कितने इकाई घन होंगे?", "બાજુ {n} નો ઘન દોરી શકાતો નથી. તેમાં કેટલા એકમ ઘન હોય?"],
  oN3: ["{n} × {n} × {n}", "{n} × {n} × {n}", "{n} × {n} × {n}"], oN2: ["{n} × {n}", "{n} × {n}", "{n} × {n}"], oAdd: ["{n} + {n} + {n}", "{n} + {n} + {n}", "{n} + {n} + {n}"],
  oCYes: ["Yes, {m} cubes", "हाँ, {m} घन", "હા, {m} ઘન"], oCMore: ["No, more than {m}", "नहीं, {m} से ज़्यादा", "ના, {m} થી વધુ"], oCLess: ["No, fewer than {m}", "नहीं, {m} से कम", "ના, {m} થી ઓછા"],
  oLxP: ["{n} layers × {p} cubes", "{n} परतें × {p} घन", "{n} સ્તર × {p} ઘન"], oLpP: ["{n} layers + {p} cubes", "{n} परतें + {p} घन", "{n} સ્તર + {p} ઘન"],
  oLx3: ["{n} layers × 3", "{n} परतें × 3", "{n} સ્તર × 3"],
  oBoth: ["Both hold {t}", "दोनों में {t}", "બંનેમાં {t}"], oCube: ["Cube holds more", "घन में ज़्यादा", "ઘનમાં વધુ"], oSq: ["Square holds more", "वर्ग में ज़्यादा", "ચોરસમાં વધુ"],
  oYes: ["Yes, side {s}", "हाँ, भुजा {s}", "હા, બાજુ {s}"], oNoB: ["No: between {a} and {b}", "नहीं: {a} और {b} के बीच", "ના: {a} અને {b} ની વચ્ચે"],
  sayB: ["Drag up on the cube, or tap its top.", "घन पर ऊपर खींचो, या उसके ऊपर दबाओ।", "ઘન પર ઉપર ખેંચો, અથવા તેની ટોચ ટેપ કરો."],
  sayClaim: ["Think first. Then pick an answer.", "पहले सोचो। फिर उत्तर चुनो।", "પહેલા વિચારો. પછી જવાબ પસંદ કરો."],
  sayPick: ["Look at your stack. Pick an answer.", "अपना ढेर देखो। उत्तर चुनो।", "તમારો ઢગલો જુઓ. જવાબ પસંદ કરો."],
  sayPickC: ["Look at the cubes. Pick an answer.", "घनों को देखो। उत्तर चुनो।", "ઘન જુઓ. જવાબ પસંદ કરો."],
  sayType: ["Tap a box, then type with the keys.", "डिब्बा दबाओ, फिर कुंजियों से लिखो।", "ખાનું ટેપ કરો, પછી કી થી લખો."],
  sayType1: ["Type the side with the keys.", "कुंजियों से भुजा लिखो।", "કી થી બાજુ લખો."],
  mLay: ["Layer {k} of {n}.", "{n} में से परत {k}।", "{n} માંથી સ્તર {k}."], mEmpty: ["The stack is empty.", "ढेर खाली है।", "ઢગલો ખાલી છે."],
  mFull: ["Full cube! Now count and type.", "पूरा घन! अब गिनो और लिखो।", "પૂરો ઘન! હવે ગણો અને લખો."],
  rWhy: ["Yes! {n} × {n} × {n} = {t}.", "हाँ! {n} × {n} × {n} = {t}।", "હા! {n} × {n} × {n} = {t}."],
  rC: ["Right! 3 × {n} is less than one layer.", "सही! 3 × {n} तो एक परत से भी कम है।", "સાચું! 3 × {n} તો એક સ્તરથી પણ ઓછું છે."],
  rLxP: ["Yes! Layers × cubes per layer = total.", "हाँ! परतें × प्रति परत घन = कुल।", "હા! સ્તર × દરેક સ્તરમાં ઘન = કુલ."],
  rBuilt: ["Yes! {t} cubes in all.", "हाँ! कुल {t} घन।", "હા! કુલ {t} ઘન."], rBuiltTrip: ["Yes! {t} cubes, not {m}.", "हाँ! {t} घन, {m} नहीं।", "હા! {t} ઘન, {m} નહીં."],
  rSide: ["Yes! {s} × {s} × {s} = {t}.", "हाँ! {s} × {s} × {s} = {t}।", "હા! {s} × {s} × {s} = {t}."],
  rCubes: ["Yes! Side {u}: {a}. Side {s}: {b}.", "हाँ! भुजा {u}: {a}। भुजा {s}: {b}।", "હા! બાજુ {u}: {a}. બાજુ {s}: {b}."],
  rBoth: ["{t} is a square and a cube number.", "{t} वर्ग संख्या भी है और घन संख्या भी।", "{t} ચોરસ સંખ્યા પણ છે અને ઘન સંખ્યા પણ."],
  rCan: ["Right! {t} is between {a} and {b}.", "सही! {t}, {a} और {b} के बीच है।", "સાચું! {t}, {a} અને {b} ની વચ્ચે છે."],
  rType: ["Yes! {n} × {n} × {n} = {t}.", "हाँ! {n} × {n} × {n} = {t}।", "હા! {n} × {n} × {n} = {t}."],
  missPick: ["Look at the stack again.", "ढेर को फिर देखो।", "ઢગલાને ફરી જુઓ."],
  missWAdd: ["Adding the side counts too few cubes.", "भुजा जोड़ने से बहुत कम घन गिने जाते हैं।", "બાજુ ઉમેરવાથી બહુ ઓછા ઘન ગણાય છે."],
  missWN2: ["{n} × {n} is one layer. Count the layers.", "{n} × {n} एक परत है। परतें गिनो।", "{n} × {n} એક સ્તર છે. સ્તર ગણો."],
  missCYes: ["3 × {n} adds sides. One layer is {n} × {n}.", "3 × {n} भुजाएँ जोड़ता है। एक परत {n} × {n} है।", "3 × {n} બાજુ ઉમેરે છે. એક સ્તર {n} × {n} છે."],
  missCLess: ["Fewer? One layer alone is {n} × {n}.", "कम? अकेली एक परत {n} × {n} है।", "ઓછા? એકલું એક સ્તર {n} × {n} છે."],
  missLAdd: ["{n} + {p} is less than your total.", "{n} + {p} तुम्हारे कुल से कम है।", "{n} + {p} તમારા કુલ કરતાં ઓછું છે."],
  missLx3: ["There are {n} layers, not 3.", "परतें {n} हैं, 3 नहीं।", "સ્તર {n} છે, 3 નહીં."],
  missMSq: ["Count both: {c} layers of {c} × {c}.", "दोनों गिनो: {c} × {c} की {c} परतें।", "બંને ગણો: {c} × {c} ના {c} સ્તર."],
  missMCube: ["Count the square: {m} rows of {m}.", "वर्ग गिनो: {m} की {m} पंक्तियाँ।", "ચોરસ ગણો: {m} ની {m} હાર."],
  missCan: ["Side {s} holds {x}. Is that {t}?", "भुजा {s} में {x} हैं। क्या वह {t} है?", "બાજુ {s} માં {x} છે. શું તે {t} છે?"],
  missPer: ["One layer has {n} rows of {n} cubes.", "एक परत में {n} पंक्तियाँ, हर एक में {n} घन।", "એક સ્તરમાં {n} હાર, દરેકમાં {n} ઘન."],
  missType3: ["That is 3 × {n}. Cubing is {n} × {n} × {n}.", "यह 3 × {n} है। घन = {n} × {n} × {n}।", "આ 3 × {n} છે. ઘન = {n} × {n} × {n}."],
  missTypeLayer: ["{g} is one layer. Multiply by {n}.", "{g} एक परत है। {n} से गुणा करो।", "{g} એક સ્તર છે. {n} થી ગુણો."],
  missTypeAny: ["{g} is not it. Layers × per layer.", "{g} नहीं। परतें × प्रति परत।", "{g} નહીં. સ્તર × દરેક સ્તરમાં."],
  missSideLo: ["Side {g}: {g} × {g} × {g} is too few.", "भुजा {g}: {g} × {g} × {g} कम है।", "બાજુ {g}: {g} × {g} × {g} ઓછા છે."],
  missSideHi: ["Side {g}: {g} × {g} × {g} is too many.", "भुजा {g}: {g} × {g} × {g} ज़्यादा है।", "બાજુ {g}: {g} × {g} × {g} વધુ છે."],
  missCube: ["Side {s} is {s} × {s} × {s}. Try again.", "भुजा {s} = {s} × {s} × {s}। फिर करो।", "બાજુ {s} = {s} × {s} × {s}. ફરી કરો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansType: ["{t} cubes: {n} × {p}.", "{t} घन: {n} × {p}।", "{t} ઘન: {n} × {p}."],
  ansSide: ["Side {s}: {s} × {s} × {s} = {t}.", "भुजा {s}: {s} × {s} × {s} = {t}।", "બાજુ {s}: {s} × {s} × {s} = {t}."],
  ansCubes: ["Side {u}: {a}. Side {s}: {b}.", "भुजा {u}: {a}। भुजा {s}: {b}।", "બાજુ {u}: {a}. બાજુ {s}: {b}."],
  hQ1: ["How many cubes in a layer? How many layers?", "एक परत में कितने घन? कितनी परतें?", "એક સ્તરમાં કેટલા ઘન? કેટલા સ્તર?"],
  hQ2: ["Multiply cubes per layer by the layers.", "प्रति परत घन को परतों से गुणा करो।", "દરેક સ્તરના ઘનને સ્તર સંખ્યાથી ગુણો."],
  hB1: ["Stack layers until the outline is full.", "आकृति भरने तक परतें लगाओ।", "આકૃતિ ભરાય ત્યાં સુધી સ્તર ગોઠવો."],
  hB2: ["One layer has {n} rows of {n} cubes.", "एक परत में {n} पंक्तियाँ, हर एक में {n} घन।", "એક સ્તરમાં {n} હાર, દરેકમાં {n} ઘન."],
  hB3: ["The total is {n} equal layers together.", "कुल = {n} बराबर परतें एक साथ।", "કુલ = {n} સરખા સ્તર એક સાથે."],
  hW2: ["Cubed uses the number three times.", "घन में संख्या तीन बार आती है।", "ઘનમાં સંખ્યા ત્રણ વાર આવે છે."],
  hW3: ["{n} layers, each {n} by {n}.", "{n} परतें, हर एक {n} × {n} की।", "{n} સ્તર, દરેક {n} × {n} નું."],
  hC1: ["How many cubes fit in one layer?", "एक परत में कितने घन आते हैं?", "એક સ્તરમાં કેટલા ઘન સમાય?"],
  hC2: ["One layer alone is {n} rows of {n}.", "अकेली एक परत में {n} की {n} पंक्तियाँ हैं।", "એકલા એક સ્તરમાં {n} ની {n} હાર છે."],
  hC3: ["Compare {m} with just one layer.", "{m} की तुलना सिर्फ़ एक परत से करो।", "{m} ને ફક્ત એક સ્તર સાથે સરખાવો."],
  hL1: ["Look at one layer and the total.", "एक परत और कुल को देखो।", "એક સ્તર અને કુલને જુઓ."],
  hL2: ["All {n} layers hold the same number.", "सभी {n} परतों में बराबर घन हैं।", "બધા {n} સ્તરમાં સરખા ઘન છે."],
  hL3: ["Adding {p}, {n} times: what is quicker?", "{p} को {n} बार जोड़ना: इससे जल्दी क्या?", "{p} ને {n} વાર ઉમેરવું: તેનાથી ઝડપી શું?"],
  hS1: ["Try a side. Work out side × side × side.", "कोई भुजा लो। भुजा × भुजा × भुजा निकालो।", "કોઈ બાજુ લો. બાજુ × બાજુ × બાજુ શોધો."],
  hS2: ["Too few cubes? Try a bigger side.", "घन कम हैं? बड़ी भुजा लो।", "ઘન ઓછા છે? મોટી બાજુ લો."],
  hS3: ["Side {a} holds {x}. Side {b} holds {y}.", "भुजा {a} में {x}। भुजा {b} में {y}।", "બાજુ {a} માં {x}. બાજુ {b} માં {y}."],
  hM1: ["Count the cubes in the stack.", "ढेर में घन गिनो।", "ઢગલામાં ઘન ગણો."],
  hM2: ["Count the little squares in the grid.", "जाल में छोटे वर्ग गिनो।", "જાળીમાં નાના ચોરસ ગણો."],
  hM3: ["{c} × {c} × {c} and {m} × {m}. Compare.", "{c} × {c} × {c} और {m} × {m}। तुलना करो।", "{c} × {c} × {c} અને {m} × {m}. સરખાવો."],
  hU1: ["Each side is used three times.", "हर भुजा तीन बार गुणा होती है।", "દરેક બાજુ ત્રણ વાર ગુણાય છે."],
  hU2: ["Side {s}: {s} layers of {s} × {s}.", "भुजा {s}: {s} × {s} की {s} परतें।", "બાજુ {s}: {s} × {s} ના {s} સ્તર."],
  hX1: ["Compare {t} with your two cubes.", "{t} की तुलना अपने दोनों घनों से करो।", "{t} ને તમારા બંને ઘન સાથે સરખાવો."],
  hX2: ["Is {t} the same as {a} or {b}?", "क्या {t} बराबर है {a} या {b} के?", "શું {t} એ {a} કે {b} બરાબર છે?"],
  hX3: ["Sides are whole. Is one between {u} and {s}?", "भुजा पूर्ण संख्या है। {u} और {s} के बीच कोई?", "બાજુ પૂર્ણ સંખ્યા છે. {u} અને {s} વચ્ચે કોઈ?"],
  hR1: ["Find one layer: {n} × {n}.", "एक परत निकालो: {n} × {n}।", "એક સ્તર શોધો: {n} × {n}."],
  hR3: ["Like side 3: 3 layers of 9 make 27.", "जैसे भुजा 3: 3 परतें × 9 = 27।", "જેમ બાજુ 3: 3 સ્તર × 9 = 27."],
  wLayer: ["A layer is {n} × {n} = {p} cubes.", "एक परत में {n} × {n} = {p} घन।", "એક સ્તરમાં {n} × {n} = {p} ઘન."],
  wLayers: ["{n} layers of {p} = {t} cubes.", "{n} परतें × {p} = {t} घन।", "{n} સ્તર × {p} = {t} ઘન."],
  wCubed: ["{n} × {n} × {n} = {t}, called {n} cubed.", "{n} × {n} × {n} = {t}, इसे {n} का घन कहते हैं।", "{n} × {n} × {n} = {t}, તેને {n} નો ઘન કહે છે."],
  wSq: ["{m} × {m} = {t} too. {t} is a square and a cube.", "{m} × {m} = {t} भी। {t} वर्ग भी है और घन भी।", "{m} × {m} = {t} પણ. {t} ચોરસ પણ છે અને ઘન પણ."],
  wTwo: ["{u} × {u} × {u} = {a} and {s} × {s} × {s} = {b}.", "{u} × {u} × {u} = {a} और {s} × {s} × {s} = {b}।", "{u} × {u} × {u} = {a} અને {s} × {s} × {s} = {b}."],
  wBetween: ["{a} < {t} < {b}, so no side fits.", "{a} < {t} < {b}, इसलिए कोई भुजा नहीं।", "{a} < {t} < {b}, એટલે કોઈ બાજુ નહીં."],
  wRule: ["{n} × {n} = {p}, then {p} × {n} = {t}.", "{n} × {n} = {p}, फिर {p} × {n} = {t}।", "{n} × {n} = {p}, પછી {p} × {n} = {t}."]
});

/* ---- the rounds: 1 stack and count side 3, then name n cubed; 2 judge the "times three" claim FIRST, then stack and count side 4;
        3 stack and count side 5, then say how layers make the total; 4 the side from a total (and a square); 5 a total between two cubes;
        6 the rule past the drawing. Every number the child is asked for is typed by the child: nothing on the board says it first. ---- */
var RR = [
  { n: 3, steps: ["build", "pickW"] },
  { n: 4, steps: ["pickC", "build"], trip: true },
  { n: 5, steps: ["build", "pickL"] },
  { t: 64, steps: ["side", "pickM"] },
  { t: 12, steps: ["cubes", "pickCan"] },
  { sides: [7, 16], steps: ["typeA", "typeB"] }
];
var LAYC = ["#6FA8DC", "#7CC98F", "#F2B84B", "#E98A9A", "#9C8CE8", "#5CCBC4"], TRAYC = "#B8C7DA", KPW = 552, GEO = {};
function cube3(n) { return n * n * n; }
function firstOver(t) { var s = 1; while (cube3(s) <= t) s++; return s; }
function rootOf(t) { var s = 1; while (cube3(s) < t) s++; return cube3(s) === t ? s : 0; }
function trayDims(t) { var a = Math.floor(Math.sqrt(t)); while (t % a) a--; return [t / a, a]; }
function isTy(id) { return id.indexOf("type") === 0; }
function hasFields(id) { return id === "build" || id === "side" || id === "cubes" || isTy(id); }
function nOf(r, id) { return isTy(id) ? r.sides[id === "typeA" ? 0 : 1] : r.t ? (rootOf(r.t) || firstOver(r.t)) : r.n; }
function fieldsOf(r, id) {   /* the boxes the child types into on this step, with their answers */
  var n = nOf(r, id), s;
  if (id === "side") return [{ lab: tr("lSide"), ans: rootOf(r.t) }];
  if (id === "cubes") { s = firstOver(r.t); return [{ lab: tr("chSideN", { n: s - 1 }), ans: cube3(s - 1) }, { lab: tr("chSideN", { n: s }), ans: cube3(s) }]; }
  return [{ lab: tr("lPer"), ans: n * n }, { lab: tr("lTotal"), ans: cube3(n) }];
}
function mixC(hex, k) {
  var n = parseInt(hex.slice(1), 16), c = [n >> 16 & 255, n >> 8 & 255, n & 255], t = k > 0 ? 255 : 0, f = Math.abs(k);
  return "rgb(" + c.map(function (v) { return Math.round(v + (t - v) * f); }).join(",") + ")";
}

/* ---- the isometric drawing: i runs right-and-down, j runs left-and-down, z runs up; nearer = larger i + j + z ---- */
function fitBox(zx, zy, zw, zh, nx, ny, nz) {
  var wu = (nx + ny) * 0.8660254, hu = (nx + ny) * 0.5 + nz, s = Math.min((zw - 90) / wu, (zh - 50) / hu, 64);
  return { s: s, a: 0.8660254 * s, b: 0.5 * s, c: s, cx: zx + zw / 2 - (nx - ny) * 0.8660254 * s / 2, y0: zy + 6 + (zh - 50 - hu * s) / 2, nx: nx, ny: ny, nz: nz, hh: hu * s, col: function () { return TRAYC; } };
}
function PP(o, i, j, z) { return [o.cx + (i - j) * o.a, o.y0 + (i + j) * o.b + (o.nz - z) * o.c]; }
function ghostBox(g, o, noGrid) {
  var X = o.nx, Y = o.ny, Z = o.nz, i, j;
  if (!noGrid) for (i = 0; i <= X; i++) gline(g, PP(o, i, 0, 0), PP(o, i, Y, 0), C.purple, 2, null).setAttribute("opacity", 0.3);
  if (!noGrid) for (j = 0; j <= Y; j++) gline(g, PP(o, 0, j, 0), PP(o, X, j, 0), C.purple, 2, null).setAttribute("opacity", 0.3);
  var V = function (a, b, c) { return PP(o, a * X, b * Y, c * Z); };
  [[0, 0, 0, 1, 0, 0], [0, 1, 0, 1, 1, 0], [0, 0, 1, 1, 0, 1], [0, 1, 1, 1, 1, 1], [0, 0, 0, 0, 1, 0], [1, 0, 0, 1, 1, 0], [0, 0, 1, 0, 1, 1], [1, 0, 1, 1, 1, 1], [0, 0, 0, 0, 0, 1], [1, 0, 0, 1, 0, 1], [0, 1, 0, 0, 1, 1], [1, 1, 0, 1, 1, 1]].forEach(function (e) {
    gline(g, V(e[0], e[1], e[2]), V(e[3], e[4], e[5]), C.purple, 4, "3 11").setAttribute("opacity", 0.75);
  });
}
function animOf(w) {
  var A = { drop: 1, flash: 0, rm: null, lit: !!w.lit }, e = now() - (w.addAt || 0);
  if (w.addAt && e < 1100) { A.drop = clampN(e / 450, 0, 1); A.flash = e > 450 ? Math.max(0, 0.7 * (1 - (e - 450) / 600)) : 0; }
  if (w.rm) { var t = (now() - w.rm.at) / 450; if (t < 1) A.rm = { z: w.rm.z, t: t }; }
  return A;
}
var STILL = { drop: 1, flash: 0, rm: null, lit: false };
function drawCubes(g, o, h, A) {   /* h layers of nx x ny unit cubes; only the faces a viewer can see are drawn (one per unit cube face) */
  var list = [], top = h - 1, dropping = A.drop < 1, z, i, j;
  function push(zz, dy, al, topOn) {
    for (i = 0; i < o.nx; i++) for (j = 0; j < o.ny; j++) { var l = j === o.ny - 1, rr = i === o.nx - 1; if (topOn || l || rr) list.push({ i: i, j: j, z: zz, dy: dy, al: al, t: topOn, l: l, r: rr, key: i + j + zz }); }
  }
  for (z = 0; z < h; z++) {
    var dy = 0, al = 1, topOn = z === top || (dropping && z === top - 1);
    if (z === top && dropping) { dy = -(1 - ease(A.drop)) * 90; al = 0.3 + 0.7 * A.drop; }
    if (A.lit && z !== top) al *= 0.35;
    push(z, dy, al, topOn);
  }
  if (A.rm) push(A.rm.z, -ease(A.rm.t) * 90, 1 - A.rm.t, true);
  list.sort(function (a, b) { return a.key - b.key; });
  list.forEach(function (c) {
    var col = o.col(c.z);
    function face(pts, fill) { el("path", { d: pathOf(pts.map(function (p) { return [p[0], p[1] + c.dy]; })), fill: fill, "fill-opacity": c.al, stroke: "#1D2330", "stroke-opacity": 0.35 * c.al, "stroke-width": 2, "stroke-linejoin": "round" }, g); }
    if (c.t) face([PP(o, c.i, c.j, c.z + 1), PP(o, c.i + 1, c.j, c.z + 1), PP(o, c.i + 1, c.j + 1, c.z + 1), PP(o, c.i, c.j + 1, c.z + 1)], mixC(col, 0.35));
    if (c.l) face([PP(o, c.i, c.j + 1, c.z + 1), PP(o, c.i + 1, c.j + 1, c.z + 1), PP(o, c.i + 1, c.j + 1, c.z), PP(o, c.i, c.j + 1, c.z)], col);
    if (c.r) face([PP(o, c.i + 1, c.j, c.z + 1), PP(o, c.i + 1, c.j + 1, c.z + 1), PP(o, c.i + 1, c.j + 1, c.z), PP(o, c.i + 1, c.j, c.z)], mixC(col, -0.22));
  });
  if ((A.flash > 0 || A.lit) && h > 0) {   /* the top layer flashes when it lands, and glows (no number on it) while the child counts one layer */
    var tdy = dropping ? -(1 - ease(A.drop)) * 90 : 0;
    for (i = 0; i < o.nx; i++) for (j = 0; j < o.ny; j++) {
      var q = [PP(o, i, j, h), PP(o, i + 1, j, h), PP(o, i + 1, j + 1, h), PP(o, i, j + 1, h)].map(function (p) { return [p[0], p[1] + tdy]; });
      el("path", { d: pathOf(q), fill: A.lit ? "#FFE27A" : "#fff", "fill-opacity": A.lit ? 0.7 : A.flash, stroke: A.lit ? C.purple : "none", "stroke-width": 4, "stroke-linejoin": "round" }, g);
    }
  }
}
function edgeLabel(g, x, y, s) { var t = txt(g, String(s), x, y + 11, { size: "micro", anchor: "middle", fill: C.purple }); t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); }
function edgeLabels(g, o, n) {   /* the two bottom edges and the left upright: the right side stays free for the stack handle */
  var m1 = PP(o, o.nx / 2, o.ny, 0), m2 = PP(o, o.nx, o.ny / 2, 0), m3 = PP(o, 0, o.ny, o.nz / 2);
  edgeLabel(g, m1[0] - 26, m1[1] + 30, n); edgeLabel(g, m2[0] + 26, m2[1] + 30, n); edgeLabel(g, m3[0] - 32, m3[1] + 6, n);
}
function caption(g, G, bh, text, col) {
  var ls = wrapLines(text, G.zw, T.micro, REG), i;
  for (i = 0; i < ls.length && i < 2; i++) txt(g, ls[i], G.zx, bh - 92 + i * 38, { size: "micro", weight: REG, fill: col || C.inkSoft });
}

/* ---- screen layout: the figure zone, and (only on a step where the child types) the boxes + keypad rail on the right ---- */
function lay(bw, bh, kp) {
  var G = { zx: 44, zh: bh - 172, kp: kp };
  if (kp) { G.px = bw - 40 - KPW; G.zw = G.px - 24 - 44; G.ty = Math.max(36, Math.round((bh - 104 - 16 - 328) / 2)); } else G.zw = bw - 88;
  return G;
}
function tile(g, x, y, w, label, value, o) {
  o = o || {};
  var body = grp(g, {}); el("rect", { x: x, y: y, width: w, height: 104, rx: 22, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": o.sw || 3 }, body);
  txt(body, label, x + 20, y + 32, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 40, sizes: ["micro"] });
  var v = grp(body, { "data-own": "1" }); txt(v, String(value), x + 20, y + 92, { size: "prompt", fill: o.ink || C.ink, maxw: w - 40, sizes: ["prompt", "label"] });
  return body;
}
function fieldTiles(g, G, r, id, w) {   /* the child's own numbers: "?" until typed; tap a box to type into it */
  var fs = fieldsOf(r, id), k = fs.length, tw = (KPW - (k - 1) * 16) / k;
  fs.forEach(function (f, i) {
    var on = !S.closed && w.act === i, b = tile(g, G.px + i * (tw + 16), G.ty, tw, f.lab, w.f[i] || "?", on ? { stroke: C.accent, fill: C.accentPale, sw: 5 } : null);
    if (k > 1) { mkTap(b, "f:" + i, f.lab, A(function () { w.act = i; sfx.tick(); }), S.closed); b.style.cursor = "pointer"; }
  });
}
function keyPress(k) {
  var w = S.w, s = w.f[w.act] || ""; sfx.tick();
  if (k === "b") s = s.slice(0, -1); else if (k === "c") s = "";
  else if (s.length < (stepId() === "side" ? 2 : 5)) s = s === "0" ? k : s + k;
  w.f[w.act] = s;
}
function keypad(g, G) {
  var y = G.ty + 120, x = G.px, k, row, col, cur = S.w.f[S.w.act] || "";
  for (row = 0; row < 2; row++) for (col = 0; col < 5; col++) {
    k = String(row * 5 + col + 1 === 10 ? 0 : row * 5 + col + 1);
    bbtn(g, "k:" + k, "key " + k, x + col * 112, y + row * 112, 104, 104, k, (function (kk) { return function () { keyPress(kk); }; })(k), { kind: "ghost", size: "xl", disabled: S.closed });
  }
  bbtn(g, "k:back", "backspace", x, y + 224, 328, 104, "←", function () { keyPress("b"); }, { kind: "ghost", size: "xl", disabled: S.closed || !cur });
  bbtn(g, "k:clr", "clear", x + 336, y + 224, 216, 104, "C", function () { keyPress("c"); }, { kind: "ghost", size: "xl", disabled: S.closed || !cur });
}

/* ---- stacking by hand: drag up or down anywhere on the cube (one layer per cube height), tap the outline to fill up to that level,
        tap the handle to add one layer. No Add-layer button: one drag or one tap builds the whole cube. ---- */
function setLayers(k) {
  var w = S.w, r = roundOf(), n = r.n; k = clampN(k, 0, n);
  if (k === w.layers) return;
  if (k > w.layers) { w.rm = null; w.addAt = now(); sfx.pop(); } else { w.rm = { z: w.layers - 1, at: now() }; w.addAt = 0; sfx.fold(); }
  w.layers = k; tween(1100);
  if (k === n) { sfx.ok(); say(tr("mFull")); w.act = w.f[0] ? 1 : 0; }
  else say(k ? tr("mLay", { k: k, n: n }) : tr("mEmpty"));
}
function tapLevel(x, y) {   /* the level of the outline under (x, y): count up from the bottom edge of the column the tap is in */
  var o = GEO.o; if (!o) return null; var n = o.nx;
  var d = (x - o.cx) / o.a; if (Math.abs(d) > n + 0.3) return null;
  var ybot = o.y0 + (2 * n - Math.abs(d)) * o.b + n * o.c;
  return clampN(Math.ceil((ybot - y) / o.c), 0, n);
}
function stackHandle(g, o, h) {
  var q = PP(o, o.nx, 0, h), p = [q[0] + 76, q[1]], hg = grp(g, { "data-drag": "stack" });   /* beside the right upright, at the top of the stack: off the cube, so a tap on the cube is a level */
  el("circle", { cx: p[0], cy: p[1], r: 52, fill: "transparent" }, hg);
  el("circle", { cx: p[0], cy: p[1], r: 30, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, hg);
  [-1, 1].forEach(function (d) { el("path", { d: "M" + (p[0] - 11) + " " + (p[1] + d * 4) + " l11 " + (d * 11) + " l11 " + (-d * 11), fill: "none", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, hg); });
  GEO.handle = p;
}

/* ---- the scenes ---- */
function sceneStack(g, G, bw, bh, id, r, w) {
  var n = r.n, fig = grp(g, { "data-fig": "1" }), build = id === "build", full = w.layers === n, o = fitBox(G.zx, 46, G.zw, build && !r.trip ? bh - 100 : G.zh, n, n, n);   /* nothing sits under the cube while building: let it use the height */
  o.col = function (z) { return LAYC[z % 6]; }; GEO.o = o; GEO.handle = null;
  ghostBox(fig, o);
  var A = animOf(w); A.lit = build && full && !S.closed && w.act === 0 && fieldsOf(r, id).length > 1;
  if (w.layers > 0 || w.rm) drawCubes(fig, o, w.layers, A);
  edgeLabels(fig, o, n);
  if (build && S.closed && r.trip) caption(g, G, bh, tr("capTrip", { n: n, m: 3 * n, t: cube3(n) }), C.accentDark);
  if (id === "pickW" || id === "pickL") {   /* the child's own counts from the step before (already checked) */
    var cg = grp(g, { "data-own": "1" }), cx = G.zx + G.zw / 2;
    chip(cg, cx - 150, bh - 86, tr("chPer", { p: n * n }), { size: "micro" }); chip(cg, cx + 150, bh - 86, tr("chTot", { t: cube3(n) }), { size: "micro" });
  }
  if (build && !full && !S.closed) { var lg = grp(g, { "data-own": "1" }); chip(lg, G.zx + 100, 66, tr("chLay", { k: w.layers }), { size: "micro" }); stackHandle(g, o, w.layers); }
}
function sceneTray(g, G, bw, bh, id, r, w) {   /* step "side": a tray of t cubes; the cube it makes waits as an outline marked "?" until the child answers */
  var d = trayDims(r.t), tw = Math.min(G.zw * 0.36, 260), fig = grp(g, { "data-fig": "1" }), o1 = fitBox(G.zx, 46, tw, G.zh, d[0], d[1], 1), s = rootOf(r.t);
  drawCubes(fig, o1, 1, STILL);
  chip(g, G.zx + tw / 2, bh - 86, tr("chTray", { t: r.t }), { size: "micro" });
  if (S.closed) {
    var o2 = fitBox(G.zx + tw + 10, 46, G.zw - tw - 10, G.zh, s, s, s); o2.col = function (z) { return LAYC[z % 6]; };
    ghostBox(fig, o2); drawCubes(fig, o2, s, STILL); edgeLabels(fig, o2, s);
  } else {
    var o3 = fitBox(G.zx + tw + 10, 46, G.zw - tw - 10, G.zh, 3, 3, 3), c = PP(o3, 1.5, 1.5, 1.5);
    ghostBox(fig, o3, true); edgeLabels(fig, o3, "?"); txt(fig, "?", c[0], c[1] + 20, { size: "hero", anchor: "middle", fill: C.purple });
  }
}
function sceneMix(g, G, bw, bh, id, r, w) {
  var c = rootOf(r.t), m = Math.round(Math.sqrt(r.t)), half = G.zw * 0.5, fig = grp(g, { "data-fig": "1" }), o = fitBox(G.zx, 46, half, G.zh, c, c, c), cs = Math.min((G.zw - half - 60) / m, (G.zh - 50) / m, 46), sx = G.zx + half + (G.zw - half - cs * m) / 2, sy = 46 + (G.zh - 50 - cs * m) / 2 + 6, a, b;
  o.col = function (z) { return LAYC[z % 6]; };
  ghostBox(fig, o); drawCubes(fig, o, c, STILL); edgeLabels(fig, o, c);
  for (a = 0; a < m; a++) for (b = 0; b < m; b++) el("rect", { x: sx + a * cs, y: sy + b * cs, width: cs, height: cs, fill: "#9CD9A6", stroke: "#fff", "stroke-width": 2 }, fig);
  el("rect", { x: sx, y: sy, width: cs * m, height: cs * m, fill: "none", stroke: C.good, "stroke-width": 4 }, fig);
  chip(g, G.zx + half / 2, bh - 86, tr("chCube", { n: c }), { size: "micro" }); chip(g, sx + cs * m / 2, bh - 86, tr("chSq", { n: m }), { size: "micro" });
}
function sceneCan(g, G, bw, bh, id, r, w) {   /* steps "cubes" and "pickCan": the tray, and the cubes of the two sides round it (outlines until the child has typed them) */
  var s = firstOver(r.t), d = trayDims(r.t), zh = G.zh + 22, wT = G.zw * 0.22, w1 = G.zw * 0.3, w2 = G.zw - wT - w1, fig = grp(g, { "data-fig": "1" }), oT = fitBox(G.zx, 46, wT, zh, d[0], d[1], 1), o1 = fitBox(G.zx + wT, 46, w1, zh, s - 1, s - 1, s - 1), o2 = fitBox(G.zx + wT + w1, 46, w2, zh, s, s, s);
  var filled = id === "pickCan" || S.closed;
  drawCubes(fig, oT, 1, STILL);
  [o1, o2].forEach(function (o) { o.col = function (z) { return LAYC[z % 6]; }; ghostBox(fig, o); if (filled) drawCubes(fig, o, o.nz, STILL); edgeLabels(fig, o, o.nz); });
  chip(g, G.zx + wT / 2, bh - 86, tr("chTray", { t: r.t }), { size: "micro" });
  var vals = id === "cubes" && S.closed;   /* the numbers only after the child has answered them */
  chip(g, G.zx + wT + w1 / 2, bh - 86, vals ? tr("chSide", { n: s - 1, t: cube3(s - 1) }) : tr("chSideN", { n: s - 1 }), { size: "micro" });
  chip(g, G.zx + wT + w1 + w2 / 2, bh - 86, vals ? tr("chSide", { n: s, t: cube3(s) }) : tr("chSideN", { n: s }), { size: "micro" });
}
function sceneType(g, G, bw, bh, id, r, w) {
  var n = nOf(r, id), fig = grp(g, { "data-fig": "1" }), o = fitBox(G.zx, 46, G.zw, G.zh, 3, 3, 3), c;
  ghostBox(fig, o, true); edgeLabels(fig, o, n);
  c = PP(o, 1.5, 1.5, 1.5); txt(fig, "?", c[0], c[1] + 20, { size: "hero", anchor: "middle", fill: C.purple });
  caption(g, G, bh, tr("capCap"), C.inkSoft);
}

function pickOf(r, id) {
  var n = nOf(r, id), p = n * n, m = 3 * n, a;
  if (id === "pickW") return { opts: [tr("oAdd", { n: n }), tr("oN3", { n: n }), tr("oN2", { n: n })], ans: tr("oN3", { n: n }) };
  if (id === "pickC") { a = tr("oCMore", { m: m }); return { opts: [tr("oCYes", { m: m }), a, tr("oCLess", { m: m })], ans: a }; }
  if (id === "pickL") { a = tr("oLxP", { n: n, p: p }); return { opts: [tr("oLpP", { n: n, p: p }), a, tr("oLx3", { n: n })], ans: a }; }
  if (id === "pickM") { a = tr("oBoth", { t: r.t }); return { opts: [tr("oSq"), tr("oCube"), a], ans: a }; }
  var s = firstOver(r.t); a = tr("oNoB", { a: cube3(s - 1), b: cube3(s) });   /* pickCan */
  return { opts: [tr("oYes", { s: s - 1 }), a, tr("oYes", { s: s })], ans: a };
}
function fieldMiss(r, id, j) {   /* a wrong typed box: point at the method for THAT box, never the number */
  var n = nOf(r, id), p = n * n, s;
  if (id === "side") return tr(isNaN(j.g) || cube3(j.g) < r.t ? "missSideLo" : "missSideHi", { g: isNaN(j.g) ? 0 : j.g });
  if (id === "cubes") { s = firstOver(r.t) - 1 + j.k; return tr("missCube", { s: s }); }
  if (j.k === 0) return tr("missPer", { n: n });
  if (j.g === 3 * n) return tr("missType3", { n: n });
  if (j.g === p) return tr("missTypeLayer", { g: j.g, n: n });
  return tr("missTypeAny", { g: isNaN(j.g) ? "?" : j.g });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { layers: 0, addAt: 0, rm: null, lit: false, f: ["", ""], act: 0, drag: null }; },
  onStep: function (r, id, w) { w.f = ["", ""]; w.act = 0; w.drag = null; },
  task: function (r, id) {
    var n = nOf(r, id), s;
    if (id === "build") return tr("tB", { n: n });
    if (id === "pickW") return tr("tW", { n: n });
    if (id === "pickC") return tr("tC", { n: n, m: 3 * n });
    if (id === "pickL") return tr("tL");
    if (id === "side") return tr("tSide", { t: r.t });
    if (id === "pickM") return tr("tM", { c: rootOf(r.t), m: Math.round(Math.sqrt(r.t)) });
    if (id === "cubes") { s = firstOver(r.t); return tr("tCubes", { t: r.t, a: s - 1, b: s }); }
    if (id === "pickCan") return tr("tCan", { t: r.t });
    return tr("tRule", { n: n });
  },
  say: function (r, id) {
    if (id === "build") return tr("sayB");
    if (id === "side") return tr("sayType1");
    if (hasFields(id)) return tr("sayType");
    if (id === "pickC") return tr("sayClaim");
    if (id === "pickM" || id === "pickCan") return tr("sayPickC");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (!hasFields(id)) return true;
    if (id === "build" && w.layers !== r.n) return false;
    return fieldsOf(r, id).every(function (f, i) { return !!w.f[i]; });
  },
  judge: function (r, id, w) {
    if (!hasFields(id)) return null;
    var fs = fieldsOf(r, id), i, g;
    for (i = 0; i < fs.length; i++) { g = parseInt(w.f[i], 10); if (g !== fs[i].ans) return { k: i, g: g }; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") { w.layers = r.n; w.addAt = 0; w.rm = null; }
    if (hasFields(id)) w.f = fieldsOf(r, id).map(function (f) { return String(f.ans); }).concat([""]).slice(0, 2);
  },
  pick: function (r, id) { return pickOf(r, id); },
  truth: function (r) {
    if (r.sides) return r.sides.map(function (s) { return cube3(s); }).join(", ");
    if (r.t) return r.steps[0] === "side" ? String(r.t) + " = " + rootOf(r.t) + "³" : tr("oNoB", { a: cube3(firstOver(r.t) - 1), b: cube3(firstOver(r.t)) });
    return String(cube3(r.n));
  },
  msg: function (r, id, kind, j) {
    var n = nOf(r, id), p = n * n, t = cube3(n), s = r.t ? firstOver(r.t) : 0, c = S.chosen;
    if (hasFields(id)) {
      if (kind === "miss") return fieldMiss(r, id, j);
      if (id === "side") return tr(kind === "right" ? "rSide" : "ansSide", { s: n, t: r.t });
      if (id === "cubes") return tr(kind === "right" ? "rCubes" : "ansCubes", { u: s - 1, a: cube3(s - 1), s: s, b: cube3(s) });
      if (kind === "ans") return tr("ansType", { n: n, p: p, t: t });
      if (id === "build") return r.trip ? tr("rBuiltTrip", { t: t, m: 3 * n }) : tr("rBuilt", { t: t });
      return tr("rType", { n: n, t: t });
    }
    if (kind === "ans") return tr("ansPick");
    if (id === "pickW") return kind === "right" ? tr("rWhy", { n: n, t: t }) : c === 0 ? tr("missWAdd") : c === 2 ? tr("missWN2", { n: n }) : tr("missPick");
    if (id === "pickC") return kind === "right" ? tr("rC", { n: n }) : c === 0 ? tr("missCYes", { n: n }) : c === 2 ? tr("missCLess", { n: n }) : tr("missPick");
    if (id === "pickL") return kind === "right" ? tr("rLxP") : c === 0 ? tr("missLAdd", { n: n, p: p }) : c === 2 ? tr("missLx3", { n: n }) : tr("missPick");
    if (id === "pickM") { var cc = rootOf(r.t); return kind === "right" ? tr("rBoth", { t: r.t }) : c === 0 ? tr("missMSq", { c: cc }) : c === 1 ? tr("missMCube", { m: Math.round(Math.sqrt(r.t)) }) : tr("missPick"); }
    if (kind === "right") return tr("rCan", { t: r.t, a: cube3(s - 1), b: cube3(s) });   /* pickCan */
    return c === 0 ? tr("missCan", { s: s - 1, x: cube3(s - 1), t: r.t }) : c === 2 ? tr("missCan", { s: s, x: cube3(s), t: r.t }) : tr("missPick");
  },
  hints: function (r, id) {
    var n = nOf(r, id), p = n * n, m = 3 * n, s, q;
    if (id === "build") return [tr("hB1"), tr("hB2", { n: n }), tr("hB3", { n: n })];
    if (id === "pickW") return [tr("hQ1"), tr("hW2"), tr("hW3", { n: n })];
    if (id === "pickC") return [tr("hC1"), tr("hC2", { n: n }), tr("hC3", { m: m })];
    if (id === "pickL") return [tr("hL1"), tr("hL2", { n: n }), tr("hL3", { n: n, p: p })];
    if (id === "side") { q = rootOf(r.t); return [tr("hS1"), tr("hS2"), tr("hS3", { a: q - 1, x: cube3(q - 1), b: q + 1, y: cube3(q + 1) })]; }
    if (id === "pickM") { var c = rootOf(r.t); return [tr("hM1"), tr("hM2"), tr("hM3", { c: c, m: Math.round(Math.sqrt(r.t)) })]; }
    if (id === "cubes") { s = firstOver(r.t); return [tr("hU1"), tr("hU2", { s: s - 1 }), tr("hU2", { s: s })]; }
    if (id === "pickCan") { s = firstOver(r.t); return [tr("hX1", { t: r.t }), tr("hX2", { t: r.t, a: cube3(s - 1), b: cube3(s) }), tr("hX3", { u: s - 1, s: s })]; }
    return [tr("hR1", { n: n }), tr("hQ2"), tr("hR3")];
  },
  working: function (r) {
    var n, s;
    if (r.sides) return [tr("wRule", { n: r.sides[0], p: r.sides[0] * r.sides[0], t: cube3(r.sides[0]) }), tr("wRule", { n: r.sides[1], p: r.sides[1] * r.sides[1], t: cube3(r.sides[1]) })];
    if (r.t && r.steps[0] === "side") { n = rootOf(r.t); return [tr("wLayer", { n: n, p: n * n }), tr("wCubed", { n: n, t: r.t }), tr("wSq", { m: Math.round(Math.sqrt(r.t)), t: r.t })]; }
    if (r.t) { s = firstOver(r.t); return [tr("wTwo", { u: s - 1, a: cube3(s - 1), s: s, b: cube3(s) }), tr("wBetween", { t: r.t, a: cube3(s - 1), b: cube3(s) })]; }
    return [tr("wLayer", { n: r.n, p: r.n * r.n }), tr("wLayers", { n: r.n, p: r.n * r.n, t: cube3(r.n) }), tr("wCubed", { n: r.n, t: cube3(r.n) })];
  },
  snap: function (r, w, id) {   /* only what the child built and typed: no total or per-layer count before Check (the host agent reads this) */
    var o = { layersBuilt: w.layers, typed: w.f.slice(0, hasFields(id) ? fieldsOf(r, id).length : 0), lang: lang };
    if (r.n) o.side = r.n; if (isTy(id)) o.side = nOf(r, id); if (r.t) o.tray = r.t;
    return o;
  },
  secrets: function (r, id) {   /* what must not be on screen while this step is open */
    var n = nOf(r, id), s;
    if (id === "build" || isTy(id) || id === "pickC") return [String(n * n), String(cube3(n))];
    if (id === "side") return [String(rootOf(r.t))];
    if (id === "cubes") { s = firstOver(r.t); return [String(cube3(s - 1)), String(cube3(s))]; }
    return [pickOf(r, id).ans];
  },
  solve: function (r, id, w) { S.guide = null; if (isPick(id)) return; this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    S.guide = null; if (!hasFields(id)) return;
    if (id === "build") { w.layers = r.n; w.addAt = 0; }
    var fs = fieldsOf(r, id); w.f = fs.map(function (f, i) { return String(i === fs.length - 1 ? f.ans + 1 : f.ans); }).concat([""]).slice(0, 2);
  },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), w = S.w, k;
    if (stepId() !== "build" || !GEO.o) return;
    if (kind === "down") { w.drag = { y0: y, k0: w.layers }; return; }
    if (!w.drag) return;
    if (kind === "move") { if (moved) setLayers(w.drag.k0 + Math.round((w.drag.y0 - y) / GEO.o.c)); return; }
    var d = w.drag; w.drag = null;
    if (kind !== "up" || moved) return;
    if (name === "stack") setLayers(w.layers + 1);   /* a tap on the handle adds one layer */
    else if ((k = tapLevel(x, y)) != null) setLayers(k);   /* a tap on the outline fills up to that level */
  },
  guideKey: function (r) { return r.n ? "stack" : "type"; },
  guide: function (r) { return r.n ? [{ pic: "drag", t: tr("g1") }, { pic: "box", t: tr("g2") }] : [{ pic: "box", t: tr("g2") }]; },
  guideArt: function (g, pic, cx, cy) {
    if (pic === "drag") {
      var o = fitBox(cx - 160, cy - 78, 270, 172, 2, 2, 2); o.col = function (z) { return LAYC[z % 6]; }; ghostBox(g, o, true); drawCubes(g, o, 1, STILL);
      el("path", { d: "M" + (cx + 74) + " " + (cy + 40) + " v-80 m-16 16 l16 -16 l16 16", fill: "none", stroke: C.accent, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    } else {
      el("rect", { x: cx - 110, y: cy - 46, width: 220, height: 92, rx: 20, fill: C.accentPale, stroke: C.accent, "stroke-width": 5 }, g);
      txt(g, "?", cx - 70, cy + 18, { size: "xl", anchor: "middle", fill: C.ink });
      [0, 1, 2].forEach(function (i) { el("rect", { x: cx - 10 + i * 40, y: cy - 16, width: 32, height: 32, rx: 8, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); });
    }
  },
  introArt: function (g, x, y, w, h) {
    var o = fitBox(x, y, w, h, 3, 3, 3); o.col = function (z) { return LAYC[z % 6]; }; drawCubes(g, o, 3, STILL);
  },
  geo: function () {   /* for the real-mouse test: the outline (bottom front, top centre), one layer's height and the handle */
    var w = S.w, o = GEO.o, n = o ? o.nx : 0;
    return { layers: w.layers, f: w.f.slice(), act: w.act, step: stepId(), c: o ? o.c : null, top: o ? PP(o, n / 2, n / 2, n) : null, front: o ? PP(o, n, n, 0) : null, mid: o ? PP(o, n, n, n / 2) : null, handle: GEO.handle };
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), kp = hasFields(id) && (id !== "build" || w.layers === r.n), G = lay(bw, bh, kp);
    GEO = {};
    if (id === "pickM") sceneMix(g, G, bw, bh, id, r, w);
    else if (id === "pickCan" || id === "cubes") sceneCan(g, G, bw, bh, id, r, w);
    else if (id === "side") sceneTray(g, G, bw, bh, id, r, w);
    else if (isTy(id)) sceneType(g, G, bw, bh, id, r, w);
    else sceneStack(g, G, bw, bh, id, r, w);
    if (kp) { fieldTiles(g, G, r, id, w); keypad(g, G); }
  },
  selfcheck: function () {   /* every stored answer re-derived by counting (repeated addition), and every pill line <= 44 characters in all three languages */
    var bad = [], L0 = lang, C0 = S.chosen;
    function sumOf(k, v) { var s = 0; for (var i = 0; i < k; i++) s += v; return s; }
    ["en", "hi", "gu"].forEach(function (l) {
      lang = l;
      RR.forEach(function (r, ri) {
        r.steps.forEach(function (id) {
          var lines = [ENG.say(r, id)].concat(ENG.hints(r, id));
          if (hasFields(id)) {
            fieldsOf(r, id).forEach(function (f, i) {
              var n = nOf(r, id), want = id === "side" ? (function () { for (var s = 1; s < 50; s++) if (sumOf(s, sumOf(s, s)) === r.t) return s; return -1; })()
                : id === "cubes" ? sumOf(firstOver(r.t) - 1 + i, sumOf(firstOver(r.t) - 1 + i, firstOver(r.t) - 1 + i)) : i === 0 ? sumOf(n, n) : sumOf(n, sumOf(n, n));
              if (want !== f.ans) bad.push("r" + (ri + 1) + " " + id + " box " + i + ": stored " + f.ans + ", counted " + want);
              lines.push(ENG.msg(r, id, "miss", { k: i, g: 3 * n }), ENG.msg(r, id, "miss", { k: i, g: n * n }), ENG.msg(r, id, "miss", { k: i, g: id === "side" ? 99 : 99999 }), ENG.msg(r, id, "miss", { k: i, g: 1 }));
            });
            lines.push(ENG.msg(r, id, "right"), ENG.msg(r, id, "ans"));
          } else {
            var p = pickOf(r, id); if (p.opts.indexOf(p.ans) < 0) bad.push("r" + (ri + 1) + " " + id + ": answer not among the options");
            if (p.opts.some(function (o, i) { return p.opts.indexOf(o) !== i; })) bad.push("r" + (ri + 1) + " " + id + ": two options read the same");
            for (var c = 0; c < p.opts.length; c++) { S.chosen = c; if (p.opts[c] !== p.ans) lines.push(ENG.msg(r, id, "miss")); }
            lines.push(ENG.msg(r, id, "right"), ENG.msg(r, id, "ans"));
          }
          lines.forEach(function (s) { if (s.length > 44) bad.push(l + " r" + (ri + 1) + " " + id + " pill over 44: " + s); });
        });
      });
    });
    lang = L0; S.chosen = C0;
    var t4 = RR[3].t, c4 = rootOf(t4), m4 = Math.round(Math.sqrt(t4)); if (sumOf(c4, sumOf(c4, c4)) !== t4 || sumOf(m4, m4) !== t4) bad.push("round 4 tray is not both a cube and a square");
    var t5 = RR[4].t, s5 = firstOver(t5); if (!(cube3(s5 - 1) < t5 && t5 < cube3(s5)) || rootOf(t5)) bad.push("round 5 tray is a cube or is not between two cubes");
    RR.forEach(function (r) { if (r.n && 3 * r.n === cube3(r.n)) bad.push("side " + r.n + ": cube equals three times the side"); });
    if (3 * RR[1].n >= RR[1].n * RR[1].n) bad.push("round 2: 3 × n is not less than one layer");
    return bad;
  },
  pillKeys: {}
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "cube_stacker" });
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
