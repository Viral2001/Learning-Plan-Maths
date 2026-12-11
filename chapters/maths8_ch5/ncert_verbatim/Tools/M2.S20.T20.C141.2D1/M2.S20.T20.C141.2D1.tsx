// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch5_viral_newtools/class8_ch5_excess_shortfall_board.html ("Excess and Shortfall Board: Remainders by 11", M2.S20.T20.C141.2D1; the HTML's own id was class8_ch5_excess_shortfall_board).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S20.T20.C141.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Excess and Shortfall Board: Remainders by 11 board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Excess and Shortfall Board: Remainders by 11"></svg>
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
/* Excess and Shortfall Board: Remainders by 11 · M2.S20.T20.C141.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 5.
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
var TOOL_ID = "M2.S20.T20.C141.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Excess and Shortfall Board: Remainders by 11
// KEY: excess_shortfall_board
// PICS: hero_excess

/* NCERT Ganita Prakash Grade 8 ch 5 "Number Play", A Shortcut for 11: 1, 100, 10000 ... are one more than a multiple of 11; 10, 1000 ... are one less.
   Learning object: the digit cells are numbered from the units end. The child finds the one more / one less places and slides each digit into the Excess pan
   or the Shortfall pan (no marks, no totals shown: a misplaced digit is flagged only at Check), types each pan's total, then the difference or the remainder,
   and the 0-10 dial reveals it (a negative difference is counted back from 11). Marks, totals and the difference appear only after the child has answered them. */
Object.assign(STR, {
  title: ["Excess and Shortfall Board: Remainders by 11", "अधिक-कमी बोर्ड: 11 से शेषफल", "વધારો-ઘટ બોર્ડ: 11 થી શેષ"],
  blurb: ["Slide digits into Excess or Shortfall. Find the remainder.", "अंकों को अधिक या कमी में खिसकाओ। शेषफल पाओ।", "અંકોને વધારો કે ઘટમાં સરકાવો. શેષ શોધો."],
  finishTitle: ["Remainders by 11, found with the board", "बोर्ड से 11 का शेषफल", "બોર્ડથી 11 નો શેષ"],
  /* task card */
  tSort: ["Slide each digit of {n} into Excess or Shortfall.", "{n} के हर अंक को अधिक या कमी में खिसकाओ।", "{n} ના દરેક અંકને વધારો કે ઘટમાં સરકાવો."],
  tSumE: ["Add the digits in the Excess pan.", "अधिक पलड़े के अंक जोड़ो।", "વધારાના પલ્લાના અંક ઉમેરો."],
  tSumF: ["Add the digits in the Shortfall pan.", "कमी पलड़े के अंक जोड़ो।", "ઘટના પલ્લાના અંક ઉમેરો."],
  tDiff: ["Type Excess − Shortfall for {n}.", "{n} के लिए अधिक − कमी लिखो।", "{n} માટે વધારો − ઘટ લખો."],
  tRem: ["Predict the remainder when {n} is divided by 11.", "{n} को 11 से भाग देने पर शेषफल का अनुमान लगाओ।", "{n} ને 11 થી ભાગતાં શેષનો અંદાજ લગાવો."],
  tFill: ["Which digit for the ? in {n} makes the pans level?", "{n} में ? की जगह कौन-सा अंक पलड़े बराबर करेगा?", "{n} માં ? ની જગ્યાએ કયો અંક પલ્લાં સરખાં કરશે?"],
  pDiv: ["Is {n} divisible by 11?", "क्या {n}, 11 से विभाज्य है?", "શું {n}, 11 થી વિભાજ્ય છે?"],
  pBack: ["The difference is {d}. Now what?", "अंतर {d} है। अब क्या करें?", "તફાવત {d} છે. હવે શું કરવું?"],
  oYes: ["Yes, 11 divides it", "हाँ, 11 से विभाज्य है", "હા, 11 થી વિભાજ્ય છે"], oNo: ["No, a remainder is left", "नहीं, शेषफल बचता है", "ના, શેષ વધે છે"],
  oBack: ["Count back {d} from 11", "11 से {d} पीछे गिनो", "11 થી {d} પાછળ ગણો"], oDrop: ["Drop the minus sign", "ऋण का चिह्न हटाओ", "ઋણ ચિહ્ન કાઢી નાખો"], oZero: ["The remainder is 0", "शेषफल 0 है", "શેષ 0 છે"],
  /* board words */
  panE: ["Excess", "अधिक", "વધારો"], panF: ["Shortfall", "कमी", "ઘટ"], diffW: ["Difference", "अंतर", "તફાવત"], dialW: ["Remainder", "शेषफल", "શેષ"],
  remIs: ["Remainder {r}", "शेषफल {r}", "શેષ {r}"], lblFill: ["Missing digit", "छूटा अंक", "ખૂટતો અંક"],
  /* the pill: say */
  sSort: ["Cells count from the units end.", "खानों की गिनती इकाई से शुरू होती है।", "ખાનાં એકમથી ગણાય છે."],
  sDiff: ["Subtract: Excess − Shortfall.", "घटाओ: अधिक − कमी।", "બાદ કરો: વધારો − ઘટ."],
  sRem: ["Predict first. Then check to see the dial.", "पहले अनुमान लगाओ, फिर डायल देखो।", "પહેલાં અંદાજ લગાવો, પછી ડાયલ જુઓ."],
  sFill: ["Type the missing digit. Then Check.", "छूटा अंक लिखो, फिर जाँचो।", "ખૂટતો અંક લખો, પછી તપાસો."],
  sSum: ["Type the total. Then Check.", "योग लिखो, फिर जाँचो।", "સરવાળો લખો, પછી તપાસો."],
  sPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  /* the pill: results */
  rSort: ["All digits sit in the right pans!", "सभी अंक सही पलड़े में हैं!", "બધા અંક સાચા પલ્લામાં છે!"],
  missSort: ["Red digits: wrong pan. Count from units.", "लाल अंक गलत पलड़े में। इकाई से गिनो।", "લાલ અંક ખોટા પલ્લામાં. એકમથી ગણો."],
  ansSort: ["Digits moved to the right pans.", "अंक सही पलड़ों में रखे गए।", "અંક સાચા પલ્લામાં મૂક્યા."],
  rSumE: ["Right! Excess = {e}.", "सही! अधिक = {e}।", "સાચું! વધારો = {e}."],
  rSumF: ["Right! Shortfall = {f}.", "सही! कमी = {f}।", "સાચું! ઘટ = {f}."],
  missSum: ["Not yet. Add this pan's digits again.", "अभी नहीं। इस पलड़े के अंक फिर जोड़ो।", "હજી નહીં. આ પલ્લાના અંક ફરી ઉમેરો."],
  ansSumE: ["Excess is {e}.", "अधिक {e} है।", "વધારો {e} છે."],
  ansSumF: ["Shortfall is {f}.", "कमी {f} है।", "ઘટ {f} છે."],
  rDiff: ["Right! {e} − {f} = {d}.", "सही! {e} − {f} = {d}।", "સાચું! {e} − {f} = {d}."],
  missDiff: ["Not yet. Subtract {e} − {f} again.", "अभी नहीं। {e} − {f} फिर करो।", "હજી નહીં. {e} − {f} ફરી કરો."],
  ansDiff: ["The difference is {d}.", "अंतर {d} है।", "તફાવત {d} છે."],
  rRem: ["Yes! The dial shows {r}.", "हाँ! डायल पर {r} है।", "હા! ડાયલ પર {r} છે."],
  missRemNeg: ["Negative difference: count back from 11.", "अंतर ऋण है: 11 से पीछे गिनो।", "તફાવત ઋણ છે: 11 થી પાછળ ગણો."],
  missRemPos: ["Not yet. Subtract the two totals.", "अभी नहीं। दोनों योग घटाओ।", "હજી નહીં. બંને સરવાળા બાદ કરો."],
  ansRem: ["The remainder is {r}. See the dial.", "शेषफल {r} है। डायल देखो।", "શેષ {r} છે. ડાયલ જુઓ."],
  rFill: ["Level! The missing digit is {v}.", "बराबर! छूटा अंक {v} है।", "સરખું! ખૂટતો અંક {v} છે."],
  missFill: ["Not level. Shortfall must equal Excess.", "बराबर नहीं। कमी = अधिक होनी चाहिए।", "સરખું નથી. ઘટ = વધારો હોવો જોઈએ."],
  ansFill: ["{v} makes the pans level.", "{v} से पलड़े बराबर होते हैं।", "{v} થી પલ્લાં સરખાં થાય છે."],
  rPick: ["Right! That is the rule.", "सही! यही नियम है।", "સાચું! આ જ નિયમ છે."],
  missPick: ["Look at the dial again.", "डायल को फिर देखो।", "ડાયલ ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hS1: ["Which places are one more, which one less?", "कौन-से स्थान एक ज़्यादा, कौन-से एक कम?", "કયા સ્થાન એક વધુ, કયા એક ઓછા?"],
  hS2: ["Units is one more. Then alternate leftward.", "इकाई एक ज़्यादा है। फिर बारी-बारी से बाएँ।", "એકમ એક વધુ છે. પછી વારાફરતી ડાબે."],
  hS3: ["Units digit to Excess, next to Shortfall.", "इकाई का अंक अधिक में, अगला कमी में।", "એકમનો અંક વધારામાં, પછીનો ઘટમાં."],
  hA1: ["Add only the digits in this pan.", "केवल इस पलड़े के अंक जोड़ो।", "ફક્ત આ પલ્લાના અંક ઉમેરો."],
  hA2: ["Add two digits, then add the next.", "दो अंक जोड़ो, फिर अगला जोड़ो।", "બે અંક ઉમેરો, પછી આગળનો ઉમેરો."],
  hAE: ["Excess: {a} = ?", "अधिक: {a} = ?", "વધારો: {a} = ?"],
  hAF: ["Shortfall: {a} = ?", "कमी: {a} = ?", "ઘટ: {a} = ?"],
  hD1: ["Add the digits in each pan first.", "पहले हर पलड़े के अंक जोड़ो।", "પહેલાં દરેક પલ્લાના અંક ઉમેરો."],
  hD2: ["Now subtract: Excess − Shortfall.", "अब घटाओ: अधिक − कमी।", "હવે બાદ કરો: વધારો − ઘટ."],
  hD3: ["{e} − {f} gives the difference.", "{e} − {f} से अंतर मिलता है।", "{e} − {f} થી તફાવત મળે."],
  hR1: ["Difference 0 to 10 is the remainder.", "अंतर 0 से 10 हो तो वही शेषफल है।", "તફાવત 0 થી 10 હોય તો તે જ શેષ."],
  hR2: ["If it is negative, count back from 11.", "ऋण हो तो 11 से पीछे गिनो।", "ઋણ હોય તો 11 થી પાછળ ગણો."],
  hR3: ["{e} − {f}: fit it into 0 to 10.", "{e} − {f}: इसे 0 से 10 में लाओ।", "{e} − {f}: તેને 0 થી 10 માં લાવો."],
  hF1: ["Excess is {e}. What must Shortfall be?", "अधिक {e} है। कमी कितनी हो?", "વધારો {e} છે. ઘટ કેટલી હોય?"],
  hF2: ["Level pans mean a difference of 0.", "पलड़े बराबर यानी अंतर 0।", "પલ્લાં સરખાં એટલે તફાવત 0."],
  hF3: ["The ? is the only Shortfall digit.", "कमी में केवल ? ही अंक है।", "ઘટમાં ફક્ત ? જ અંક છે."],
  hPd1: ["Look at the difference on the board.", "बोर्ड पर अंतर देखो।", "બોર્ડ પરનો તફાવત જુઓ."],
  hPd2: ["0 or a multiple of 11 means divisible.", "0 या 11 का गुणज हो तो विभाज्य।", "0 કે 11 નો ગુણક હોય તો વિભાજ્ય."],
  hPb1: ["A negative difference is below 0.", "ऋण अंतर 0 से नीचे होता है।", "ઋણ તફાવત 0 થી નીચે હોય."],
  hPb2: ["Watch the dial count back from 11.", "डायल को 11 से पीछे गिनते देखो।", "ડાયલને 11 થી પાછળ ગણતાં જુઓ."],
  /* the working (hint card and finish) */
  wk1: ["Excess: {a} = {s}", "अधिक: {a} = {s}", "વધારો: {a} = {s}"],
  wk2: ["Shortfall: {a} = {s}", "कमी: {a} = {s}", "ઘટ: {a} = {s}"],
  wk3: ["{e} − {f} = {d}", "{e} − {f} = {d}", "{e} − {f} = {d}"],
  wk4: ["Count back: {c}", "पीछे गिनो: {c}", "પાછળ ગણો: {c}"],
  wk5: ["Remainder on dividing by 11: {r}", "11 से भाग देने पर शेषफल: {r}", "11 થી ભાગતાં શેષ: {r}"],
  wk6: ["So the missing digit is {v}.", "इसलिए छूटा अंक {v} है।", "તેથી ખૂટતો અંક {v} છે."]
});

var RR = [   /* diffAfter / dialAfter: the step whose answer shows the difference / the dial (every round names a step it HAS) */
  { n: 462, show: "462", steps: ["sort", "sumE", "sumF", "rem", "pickDiv"], diffAfter: "rem", dialAfter: "rem", pk: { id: "pDiv", ans: "oYes", opts: ["oYes", "oNo"] } },
  { n: 481, show: "481", steps: ["sort", "sumE", "sumF", "diff", "rem"], diffAfter: "diff", dialAfter: "rem" },
  { n: 5529, show: "5529", steps: ["sort", "sumE", "sumF", "rem"], diffAfter: "rem", dialAfter: "rem" },
  { n: 90904, show: "90904", steps: ["sort", "sumE", "sumF", "diff", "pickDiv"], diffAfter: "diff", dialAfter: "diff", pk: { id: "pDiv", ans: "oYes", opts: ["oNo", "oYes"] } },
  { n: 320185, show: "320185", steps: ["sort", "sumE", "sumF", "rem", "pickBack"], diffAfter: "rem", dialAfter: "rem", pk: { id: "pBack", ans: "oBack", opts: ["oDrop", "oBack", "oZero"] } },
  { n: 462, show: "4?2", unk: 1, vAns: 6, steps: ["sort", "sumE", "fill"], diffAfter: "fill", dialAfter: "fill" }
];
var ES = { trE: null, trF: null, tp: [], cp: [] };   /* board geometry of the last draw, for the pointer and for geo() */
var ES_TYPE = ["sumE", "sumF", "diff", "rem", "fill"];   /* the steps answered on the keypad */
function esDigits(r) { return String(r.n).split("").reverse().map(Number); }   /* index 0 = the units digit */
function esAns(r) { var ds = esDigits(r); if (r.unk != null) ds[r.unk] = r.vAns; return ds; }
function esSum(ds, par) { var s = 0, i; for (i = par; i < ds.length; i += 2) s += ds[i]; return s; }
function esMod(d) { return ((d % 11) + 11) % 11; }
function esS(d) { return d < 0 ? "−" + (-d) : String(d); }
function esTrue(r) { var ds = esAns(r), e = esSum(ds, 0), f = esSum(ds, 1); return { e: e, f: f, d: e - f, rem: esMod(e - f) }; }
function esAfter(r, id) { var k = r.steps.indexOf(id); return k < 0 || S.closed || S.si > k; }
function esFOn(r) { return esAfter(r, r.unk != null ? "fill" : "sumF"); }   /* the Shortfall total is shown once the child has answered it */
function esVal(r, w, i) {   /* the missing digit: "?" until the fill step, then the child's typed digit, then the answer */
  if (r.unk !== i) return esDigits(r)[i];
  if (esAfter(r, "fill")) return r.vAns;
  return stepId() === "fill" && w.typ !== "" ? +w.typ : null;
}
function esLab(r, w, i) { var v = esVal(r, w, i); return v == null ? "?" : String(v); }
function esTot(r, w, pan) { var s = 0, unk = false; esDigits(r).forEach(function (d, i) { if (w.loc[i] === pan) { var v = esVal(r, w, i); if (v == null) unk = true; else s += v; } }); return unk ? null : s; }
function esPlus(ds, par) { var a = [], i; for (i = par; i < ds.length; i += 2) a.push(ds[i]); return a.join(" + "); }
function esPlusLab(r, par) { var a = [], i, ds = esDigits(r); for (i = par; i < ds.length; i += 2) a.push(r.unk === i ? "?" : ds[i]); return a.join(" + "); }
function esCalc(t) {   /* "11 − 3 = 8", "22 − 22 = 0" or "" when the difference is already 0..10 */
  var k = (t.rem - t.d) / 11;
  if (k === 0) return "";
  if (k > 0) return t.d < 0 && k === 1 ? "11 − " + (-t.d) + " = " + t.rem : t.d + " + " + (11 * k) + " = " + t.rem;
  return t.d + " − " + (-11 * k) + " = " + t.rem;
}
function esCorrect(i) { return i % 2 === 0 ? "E" : "F"; }
function esPlace(r, w, i, loc) { w.loc[i] = loc; w.flag[i] = false; sfx.tick(); }   /* a drop is not judged (that would give the mark away): Check judges the sort */
function esKey(k) {
  var w = S.w, id = stepId(), body = w.typ.replace("-", ""), max = id === "fill" ? 1 : 3;
  if (k === "del") w.typ = w.typ.slice(0, -1);
  else if (k === "neg") { if (id === "diff") w.typ = w.typ.charAt(0) === "-" ? w.typ.slice(1) : "-" + w.typ; }
  else if (id === "fill") w.typ = String(k);   /* one digit: a new key replaces it */
  else if (body.length < max) w.typ = (body === "0" ? w.typ.replace("0", "") : w.typ) + k;
  sfx.tick();
}
function esKeypad(g, x, y, wd, id) {
  var kw = (wd - 12) / 4, rows = [[7, 8, 9, "del"], [4, 5, 6, "neg"], [1, 2, 3, 0]];
  rows.forEach(function (row, ri) {
    row.forEach(function (k, ci) {
      var kx = x + ci * (kw + 4), ky = y + ri * (TOUCH + 4), off = S.closed || (k === "neg" && id !== "diff");
      var b = bbtn(g, "k:" + k, k === "del" ? "delete" : k === "neg" ? "minus" : String(k), kx, ky, kw, TOUCH, typeof k === "number" ? String(k) : k === "neg" ? "−" : null,
        (function (kk) { return function () { esKey(kk); }; })(k), { kind: "ghost", size: "xl", disabled: off });
      if (k === "del") {
        var cx = kx + kw / 2, cy = ky + TOUCH / 2;
        el("path", { d: "M" + (cx - 28) + " " + cy + " L" + (cx - 8) + " " + (cy - 20) + " H" + (cx + 28) + " V" + (cy + 20) + " H" + (cx - 8) + " Z M" + (cx - 2) + " " + (cy - 9) + " L" + (cx + 16) + " " + (cy + 9) + " M" + (cx + 16) + " " + (cy - 9) + " L" + (cx - 2) + " " + (cy + 9),
          fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, b);
      }
    });
  });
}
function esTile(g, i, cx, cy, ts, label, st, drag, lift) {
  var a = { "data-own": "1" }; if (drag) a["data-drag"] = "t" + i;
  var h = grp(g, a);
  if (lift) el("rect", { x: cx - ts / 2 + 4, y: cy - ts / 2 + 10, width: ts, height: ts, rx: 14, fill: "#1D2330", "fill-opacity": 0.18 }, h);
  el("rect", { x: cx - ts / 2, y: cy - ts / 2, width: ts, height: ts, rx: 14, fill: st.fill, stroke: st.stroke, "stroke-width": st.sw || 4 }, h);
  var t = txt(h, label, cx, cy + 16, { size: "xl", anchor: "middle", fill: st.ink }); t.setAttribute("font-size", ts >= 70 ? 52 : 44);
  el("circle", { cx: cx, cy: cy, r: Math.max(40, ts / 2), fill: "transparent" }, h);
  return h;
}
function esDial(g, cx, cy, R, t, on, w) {
  var j, ang, p, labR = R - 30, travel = t.d < 0 ? (t.rem === 0 ? 0 : t.rem - 11) : t.rem, pr = 1;
  if (on && !w.dialT0) w.dialT0 = now();
  el("circle", { cx: cx, cy: cy, r: R, fill: "#fff", stroke: C.accent, "stroke-width": 5 }, g);
  for (j = 0; j < 11; j++) {
    ang = -90 + j * 360 / 11; p = polar([cx, cy], labR, ang);
    var hit = on && pr >= 1 && j === t.rem;
    if (hit) el("circle", { cx: p[0], cy: p[1], r: 24, fill: C.good }, g);
    txt(g, String(j), p[0], p[1] + 11, { size: "micro", anchor: "middle", fill: hit ? "#fff" : C.ink });
  }
  if (!on) { txt(g, "?", cx, cy + 12, { size: "prompt", anchor: "middle", fill: C.inkSoft }); return; }
  var a1 = -90 + travel * 360 / 11 * pr, ar = 40, fa = anim(w.dialT0, 600);
  g = grp(g, fa ? { class: "np-fade", style: fa } : {});   /* the reveal fades in once (stateless, so a redraw does not restart it) */
  if (travel !== 0) {
    var cwise = travel > 0, e = polar([cx, cy], ar, a1), s = Math.sin(a1 * D2R), c = Math.cos(a1 * D2R), dir = cwise ? [-s, c] : [s, -c];
    el("path", { d: arcXY([cx, cy], ar, -90, a1), fill: "none", stroke: C.purple, "stroke-width": 7, "stroke-linecap": "round" }, g);
    el("path", { d: pathOf([[e[0] + dir[0] * 16, e[1] + dir[1] * 16], [e[0] + c * 11, e[1] + s * 11], [e[0] - c * 11, e[1] - s * 11]]), fill: C.purple }, g);
  }
  var nd = polar([cx, cy], R - 64, a1);
  gline(g, [cx, cy], nd, C.coralDark, 8); el("circle", { cx: cx, cy: cy, r: 11, fill: C.accentDark }, g);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var ds = esDigits(r); return { loc: ds.map(function () { return "C"; }), flag: ds.map(function () { return false; }), typ: "", drag: null, dx: 0, dy: 0, dialT0: 0 }; },
  onStep: function (r, id, w) { w.typ = ""; },   /* every typed step starts with an empty box: the last step's answer must not sit in the next one */
  task: function (r, id) {
    if (id === "sort") return tr("tSort", { n: r.show });
    if (id === "sumE" || id === "sumF") return tr(id === "sumE" ? "tSumE" : "tSumF");
    if (id === "diff") return tr("tDiff", { n: r.show });
    if (id === "rem") return tr("tRem", { n: r.show });
    if (id === "fill") return tr("tFill", { n: r.show });
    return tr(r.pk.id, { n: r.show, d: esS(esTrue(r).d) });
  },
  say: function (r, id) { return tr(id === "sort" ? "sSort" : id === "sumE" || id === "sumF" ? "sSum" : id === "diff" ? "sDiff" : id === "rem" ? "sRem" : id === "fill" ? "sFill" : "sPick"); },
  ready: function (r, id, w) {
    if (id === "sort") return w.loc.every(function (l) { return l !== "C"; });
    if (ES_TYPE.indexOf(id) >= 0) return w.typ !== "" && w.typ !== "-";
    return true;
  },
  judge: function (r, id, w) {
    var t = esTrue(r), v = parseInt(w.typ, 10);
    if (id === "sort") {   /* the misplaced digits are flagged red (and nothing is added up while any digit is misplaced) */
      w.flag = w.loc.map(function (l, i) { return l !== esCorrect(i); });
      return w.flag.some(Boolean) ? { kind: "sort" } : null;
    }
    if (id === "sumE") return v === t.e ? null : { kind: "sum" };
    if (id === "sumF") return v === t.f ? null : { kind: "sum" };
    if (id === "diff") return v === t.d ? null : { kind: "diff" };
    if (id === "rem") return v === t.rem ? null : { kind: "rem", neg: t.d < 0 };
    if (id === "fill") return v === r.vAns ? null : { kind: "fill" };
    return null;
  },
  reveal: function (r, id, w) {
    var t = esTrue(r);
    if (id === "sort") { w.loc = w.loc.map(function (l, i) { return esCorrect(i); }); w.flag = w.flag.map(function () { return false; }); w.drag = null; }
    if (id === "sumE") w.typ = String(t.e);
    if (id === "sumF") w.typ = String(t.f);
    if (id === "diff") w.typ = esS(t.d).replace("−", "-");
    if (id === "rem") w.typ = String(t.rem);
    if (id === "fill") w.typ = String(r.vAns);
  },
  pick: function (r) { return { opts: r.pk.opts.map(function (k) { return tr(k, { d: Math.abs(esTrue(r).d) }); }), ans: tr(r.pk.ans, { d: Math.abs(esTrue(r).d) }) }; },
  truth: function (r) { return r.pk ? tr(r.pk.ans, { d: Math.abs(esTrue(r).d) }) : String(esTrue(r).rem); },
  msg: function (r, id, kind, j) {
    var t = esTrue(r), P = { e: t.e, f: t.f, d: esS(t.d), r: t.rem, v: r.vAns };
    if (id === "sort") return tr(kind === "right" ? "rSort" : kind === "ans" ? "ansSort" : "missSort");
    if (id === "sumE" || id === "sumF") { var F = id === "sumF"; return tr(kind === "right" ? (F ? "rSumF" : "rSumE") : kind === "ans" ? (F ? "ansSumF" : "ansSumE") : "missSum", P); }
    if (id === "diff") return tr(kind === "right" ? "rDiff" : kind === "ans" ? "ansDiff" : "missDiff", P);
    if (id === "rem") return kind === "right" ? tr("rRem", P) : kind === "ans" ? tr("ansRem", P) : tr(j && j.neg ? "missRemNeg" : "missRemPos");
    if (id === "fill") return tr(kind === "right" ? "rFill" : kind === "ans" ? "ansFill" : "missFill", P);
    return tr(kind === "right" ? "rPick" : kind === "ans" ? "ansPick" : "missPick");
  },
  hints: function (r, id) {
    var t = esTrue(r);
    if (id === "sort") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "sumE") return [tr("hA1"), tr("hA2"), tr("hAE", { a: esPlusLab(r, 0) })];
    if (id === "sumF") return [tr("hA1"), tr("hA2"), tr("hAF", { a: esPlusLab(r, 1) })];
    if (id === "diff") return [tr("hD1"), tr("hD2"), tr("hD3", { e: t.e, f: t.f })];
    if (id === "rem") return [tr("hR1"), tr("hR2"), tr("hR3", { e: t.e, f: t.f })];
    if (id === "fill") return [tr("hF1", { e: t.e }), tr("hF2"), tr("hF3")];
    return r.pk.id === "pBack" ? [tr("hPb1"), tr("hPb2")] : [tr("hPd1"), tr("hPd2")];
  },
  working: function (r) {
    var ds = esAns(r), t = esTrue(r), c = esCalc(t), out = [
      tr("wk1", { a: esPlus(ds, 0), s: t.e }), tr("wk2", { a: esPlus(ds, 1), s: t.f }), tr("wk3", { e: t.e, f: t.f, d: esS(t.d) })];
    if (c) out.push(tr("wk4", { c: c }));
    out.push(tr("wk5", { r: t.rem })); if (r.unk != null) out.push(tr("wk6", { v: r.vAns }));
    return out;
  },
  snap: function (r, w, id) {   /* getState: only what the board shows - a total / the difference only once the child has answered it */
    var ds = esDigits(r), E = [], F = [], te = esAfter(r, "sumE") ? esTot(r, w, "E") : null, tf = esFOn(r) ? esTot(r, w, "F") : null;
    ds.forEach(function (d, i) { if (w.loc[i] === "E") E.push(esLab(r, w, i)); if (w.loc[i] === "F") F.push(esLab(r, w, i)); });
    return { number: r.show, excessPan: E, shortfallPan: F, misplaced: w.flag.filter(Boolean).length, excessTotal: te, shortfallTotal: tf,
      difference: esAfter(r, r.diffAfter) && te != null && tf != null ? te - tf : null, prediction: w.typ, cardIndex: S.i };
  },
  secrets: function (r, id, w) {   /* what must not be on screen before it is answered. Left out: numbers that are also fixed text (0-10: place numbers, dial face,
                                      "Score a of 6"; 11: the title) and a value equal to a total the child has already answered (it is on the board legitimately) */
    var t = esTrue(r), out = [], fixed = { 11: 1 }, i;
    for (i = 0; i <= 10; i++) fixed[i] = 1;
    if (esAfter(r, "sumE")) fixed[t.e] = 1;
    if (esFOn(r)) fixed[t.f] = 1;
    if (esAfter(r, r.diffAfter)) fixed[esS(t.d)] = 1;
    if (!esAfter(r, "sumE")) out.push(t.e);
    if (r.unk == null && !esAfter(r, "sumF")) out.push(t.f);
    if (!esAfter(r, r.diffAfter)) out.push(esS(t.d));
    if (!esAfter(r, r.dialAfter)) { out.push(t.rem, tr("remIs", { r: t.rem })); if (esCalc(t)) out.push(esCalc(t)); }
    if (r.unk != null && !esAfter(r, "fill")) out.push(r.vAns);
    return out.filter(function (s) { return !fixed[s]; }).map(String);
  },
  selfcheck: function () {   /* every stored answer re-derived by another route: the number itself divided by 11 */
    var bad = [];
    RR.forEach(function (r, k) {
      var t = esTrue(r), num = Number(esAns(r).slice().reverse().join(""));
      if (num % 11 !== t.rem) bad.push("round " + (k + 1) + ": " + num + " % 11 = " + (num % 11) + ", board says " + t.rem);
      if (r.unk != null && num % 11 !== 0) bad.push("round " + (k + 1) + ": filled number not divisible");
      if (r.pk && r.pk.id === "pDiv" && (r.pk.ans === "oYes") !== (num % 11 === 0)) bad.push("round " + (k + 1) + ": divisible pick");
      if (r.pk && r.pk.id === "pBack" && (r.pk.ans !== "oBack" || t.d >= 0 || 11 + t.d !== t.rem)) bad.push("round " + (k + 1) + ": count-back pick");
      if (r.steps.indexOf(r.diffAfter) < 0 || r.steps.indexOf(r.dialAfter) < 0) bad.push("round " + (k + 1) + ": diffAfter / dialAfter names a missing step");
    });
    return bad;
  },
  solve: function (r, id, w) { if (id === "sort" || ES_TYPE.indexOf(id) >= 0) this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "sort") { w.loc = w.loc.map(function (l, i) { return i === 0 ? "F" : esCorrect(i); }); w.flag = w.flag.map(function () { return false; }); }
    if (id === "sumE" || id === "sumF" || id === "diff") w.typ = "99";
    if (id === "rem") w.typ = "9";
    if (id === "fill") w.typ = String((r.vAns + 1) % 10);
  },
  pointer: function (kind, x, y, name, moved) {
    var r = roundOf(), w = S.w, id = stepId(), m = /^t(\d)$/.exec(name || "");
    if (id !== "sort") return;
    if (kind === "down") { if (m) { w.drag = { i: +m[1] }; w.dx = x; w.dy = y; } return; }
    if (kind === "move") { if (w.drag) { w.dx = x; w.dy = y; } return; }
    var d = w.drag; w.drag = null; if (!d || kind === "cancel") return;
    if (!moved) { esPlace(r, w, d.i, { C: "E", E: "F", F: "C" }[w.loc[d.i]]); return; }   /* a tap sends the digit to the next place: cell, Excess, Shortfall */
    var inR = function (b) { return b && x >= b.x - 20 && x <= b.x + b.w + 20 && y >= b.y - 20 && y <= b.y + b.h + 20; };
    esPlace(r, w, d.i, inR(ES.trE) ? "E" : inR(ES.trF) ? "F" : "C");
  },
  geo: function () { return { trE: ES.trE, trF: ES.trF, tp: ES.tp, cp: ES.cp, loc: S.w.loc }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), ds = esDigits(r), n = ds.length, pk = isPick(id), t = esTrue(r), i;
    g = grp(g, { "data-fig": "1" });
    var panel = ES_TYPE.indexOf(id) >= 0 && !S.closed, sortStep = id === "sort" && !S.closed;
    var m = 40, rw = panel ? 440 : pk ? 240 : 300, lw = bw - 2 * m - rw - 16, rx = bw - m - rw;
    var mid = pk ? 170 : 190, tw = (lw - mid - 16) / 2, yT = 232, yB = bh - 40, hT = yB - yT;
    var pitch = Math.min(150, lw / n), cw = pitch - 10, x0 = m + (lw - pitch * n) / 2;
    var te = esAfter(r, "sumE") ? esTot(r, w, "E") : null, tf = esFOn(r) ? esTot(r, w, "F") : null, known = te != null && tf != null, dOn = esAfter(r, r.diffAfter), dv = te - tf;
    var dialOn = esAfter(r, r.dialAfter) && !panel, showMk = esAfter(r, "sort");   /* the +1 / -1 marks are the child's to find: shown only once the sort is answered */
    ES.trE = { x: m, y: yT, w: tw, h: hT }; ES.trF = { x: m + tw + mid + 16, y: yT, w: tw, h: hT }; ES.tp = []; ES.cp = [];
    /* digit cells, marks and place numbers */
    for (i = 0; i < n; i++) {
      var cx = x0 + (n - 1 - i) * pitch + pitch / 2, away = w.loc[i] !== "C", plus = i % 2 === 0;
      el("rect", { x: cx - cw / 2, y: 92, width: cw, height: 90, rx: 16, fill: away ? "#F7F1E0" : "#fff", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": away ? "6 8" : null }, g);
      if (showMk) chip(g, cx, 66, plus ? "+1" : "−1", { size: "label", minw: 74, fill: plus ? C.goodPale : C.warmPale, stroke: plus ? C.good : C.warm, ink: plus ? C.goodDark : C.warmDark });
      txt(g, String(i + 1), cx, 214, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
      ES.cp[i] = [cx, 137];
    }
    /* the two pans (the pan being added up is outlined) */
    var hov = function (b) { return w.drag && w.dx >= b.x - 20 && w.dx <= b.x + b.w + 20 && w.dy >= b.y - 20 && w.dy <= b.y + b.h + 20; };
    [["E", ES.trE, C.goodPale, C.good, C.goodDark, te, "panE", "+1"], ["F", ES.trF, C.warmPale, C.warm, C.warmDark, tf, "panF", "−1"]].forEach(function (p) {
      var b = p[1], head = tr(p[6]), full = head + "  " + p[7], tot = p[5] == null ? "?" : String(p[5]), hot = hov(b) || (id === "sum" + p[0] && !S.closed);
      el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 22, fill: p[2], stroke: p[3], "stroke-width": hot ? 7 : 3, "stroke-dasharray": hot ? null : "10 8" }, g);
      txt(g, measure(full, T.label) <= b.w - 100 ? full : head, b.x + 18, b.y + 44, { size: "label", fill: p[4], maxw: b.w - 100, sizes: ["label", "micro"] });
      el("circle", { cx: b.x + b.w - 40, cy: b.y + 34, r: 28, fill: "#fff", stroke: p[3], "stroke-width": 4 }, g);
      txt(g, tot, b.x + b.w - 40, b.y + 46, { size: "label", anchor: "middle", fill: tot === "?" ? C.inkSoft : p[4] });
    });
    /* middle: difference, beam (both stay blank until the child has answered the difference) */
    var mx = m + tw + 8 + mid / 2, dtxt = known && dOn ? esS(dv) : "?", tilt = known && dOn ? clampN(dv * 2.5, -12, 12) : 0, by = yT + hT - 46, lvl = known && dOn && dv === 0;
    txt(g, tr("diffW"), mx, yT + 44, { size: "label", anchor: "middle", maxw: mid - 8, sizes: ["label", "micro"] });
    txt(g, dtxt, mx, yT + 108, { size: "xl", anchor: "middle", fill: lvl ? C.goodDark : dtxt === "?" ? C.inkSoft : C.ink });
    var b1 = polar([mx, by], 68, 180 + tilt), b2 = polar([mx, by], 68, tilt);
    el("path", { d: pathOf([[mx - 18, by + 34], [mx + 18, by + 34], [mx, by + 4]]), fill: C.pill }, g);
    if (known && dOn) {   /* the beam only once the difference is answered: a flat beam before that would say "level" */
      gline(g, b1, b2, lvl ? C.good : C.pill, 9);
      el("circle", { cx: b1[0], cy: b1[1], r: 11, fill: C.good }, g); el("circle", { cx: b2[0], cy: b2[1], r: 11, fill: C.warm }, g);
    }
    /* right column: the keypad, or the dial */
    if (panel) {
      var lab = id === "sumE" ? "panE" : id === "sumF" ? "panF" : id === "diff" ? "diffW" : id === "fill" ? "lblFill" : "dialW";
      el("rect", { x: rx, y: 44, width: rw, height: 60, rx: 18, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
      txt(g, tr(lab), rx + 18, 84, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 260 });
      var own = grp(g, { "data-own": "1" });
      txt(own, w.typ ? w.typ.replace("-", "−") : "_", rx + rw - 18, 91, { size: "xl", anchor: "end", fill: w.typ ? C.ink : C.inkSoft });
      esKeypad(g, rx, 112, rw, id);
    } else {
      var R = Math.min(rw / 2 - 8, (bh - 198) / 2), dcx = rx + rw / 2, dcy = 100 + R;
      txt(g, tr("dialW"), dcx, 72, { size: "label", anchor: "middle", maxw: rw });
      esDial(g, dcx, dcy, R, t, dialOn, w);
      if (dialOn) { var cs = esCalc(t); chip(g, dcx, dcy + R + 38, cs || tr("remIs", { r: t.rem }), { size: "micro", h: 48, fill: C.goodPale, stroke: C.good, ink: C.goodDark }); }
    }
    /* the digit tiles - drawn LAST so a handle is never covered; the dragged one is on top of all */
    var inPan = { E: [], F: [] };
    ds.forEach(function (d, k) { if (w.loc[k] !== "C") inPan[w.loc[k]].push(k); });
    var rowH = clampN((hT - 76) / 2, 58, 84), ts = clampN(rowH - 6, 52, 76), ts0 = Math.min(76, cw - 8), perRow = Math.max(1, Math.floor((tw - 24) / (ts + 8)));
    var pos = [];
    ["E", "F"].forEach(function (pan) {
      var b = pan === "E" ? ES.trE : ES.trF;
      inPan[pan].forEach(function (k, q) {
        var row = Math.floor(q / perRow), cnt = Math.min(perRow, inPan[pan].length - row * perRow), col = q % perRow;
        pos[k] = [b.x + b.w / 2 - (cnt * (ts + 8) - 8) / 2 + col * (ts + 8) + ts / 2, b.y + 70 + row * rowH + ts / 2, ts];
      });
    });
    ds.forEach(function (d, k) { if (w.loc[k] === "C") pos[k] = [ES.cp[k][0], 137, ts0]; ES.tp[k] = pos[k]; });
    var order = ds.map(function (d, k) { return k; }).sort(function (a, b) { return (w.drag && w.drag.i === a ? 1 : 0) - (w.drag && w.drag.i === b ? 1 : 0); });
    order.forEach(function (k) {
      var p = pos[k], dr = w.drag && w.drag.i === k, loc = w.loc[k], st = { fill: "#fff", stroke: C.accent, ink: C.ink };
      if (loc === "E") st = { fill: C.goodPale, stroke: C.good, ink: C.goodDark }; else if (loc === "F") st = { fill: C.warmPale, stroke: C.warm, ink: C.warmDark };
      if (w.flag[k]) st = { fill: "#FBE3DE", stroke: C.coral, ink: C.coralDark, sw: 6 };
      if (r.unk === k && esVal(r, w, k) == null) st = { fill: st.fill, stroke: C.purple, ink: C.purple };
      esTile(g, k, dr ? w.dx : p[0], dr ? w.dy : p[1], dr ? ts0 : p[2], esLab(r, w, k), st, sortStep, dr);
    });
  },
  introArt: function (g, x, y, w, h) { txt(g, "+1  −1", x + w / 2, y + h / 2 + 18, { size: "display", anchor: "middle", fill: C.brand }); },
  pillKeys: { sSort: 0, sSum: 0, sDiff: 0, sRem: 0, sFill: 0, sPick: 0, rSort: 0, missSort: 0, ansSort: 0, rSumE: { e: 22 }, rSumF: { f: 11 }, missSum: 0, ansSumE: { e: 22 }, ansSumF: { f: 11 }, rDiff: { e: 14, f: 7, d: 7 }, missDiff: { e: 14, f: 7 }, ansDiff: { d: "−3" }, rRem: { r: 8 }, missRemNeg: 0, missRemPos: 0, ansRem: { r: 8 }, rFill: { v: 6 }, missFill: 0, ansFill: { v: 6 }, rPick: 0, missPick: 0, ansPick: 0, hS1: 0, hS2: 0, hS3: 0, hA1: 0, hA2: 0, hAE: { a: "8 + 1 + 2" }, hAF: { a: "8 + 0 + 3" }, hD1: 0, hD2: 0, hD3: { e: 14, f: 7 }, hR1: 0, hR2: 0, hR3: { e: 14, f: 7 }, hF1: { e: 6 }, hF2: 0, hF3: 0, hPd1: 0, hPd2: 0, hPb1: 0, hPb2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "excess_shortfall_board" });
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
