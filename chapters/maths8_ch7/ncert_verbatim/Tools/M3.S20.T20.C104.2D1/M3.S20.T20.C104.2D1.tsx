// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch7_viral_newtools/class8_ch7_additive_vs_multiplicative_judge.html ("Additive Vs Multiplicative Judge", M3.S20.T20.C104.2D1; the HTML's own id was class8_ch7_additive_vs_multiplicative_judge).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S20.T20.C104.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Additive Vs Multiplicative Judge board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Additive Vs Multiplicative Judge"></svg>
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
/* Additive Vs Multiplicative Judge · M3.S20.T20.C104.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 7 Proportional Reasoning.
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
var TOOL_ID = "M3.S20.T20.C104.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Additive Vs Multiplicative Judge
// KEY: additive_vs_multiplicative_judge
// PICS: hero_judge

/* NCERT Ganita Prakash Grade 8 ch 7 (Proportional Reasoning), slot M3.S20.T20.C104.2D1.
   Learning object: a situation, a table of pairs with a RATIO column and a GAP column, and the two tests - double it, and look at the pair at 0.
   The child commits a guess, then runs the test BY HAND: types the doubled number, its real partner and the double of the second number on a
   keypad (or the value at 0). Only after Check does the tool draw the new row, the bars or the dots - the "why". Cards: Neelima and her mother,
   lemonade, taxi with a fixed charge, a repair firm's two bills, a square's area, and a four-situation sort. Every number is computed from the
   situation's own rule (and re-derived another way in ENG.selfcheck). */
Object.assign(STR, {
  title: ["Additive Vs Multiplicative Judge", "जोड़ बनाम गुणा की परख", "સરવાળો કે ગુણાકાર: પરખ"],
  blurb: ["Is it proportional? Test it and decide.", "क्या यह समानुपाती है? परखकर तय करो।", "શું આ સમપ્રમાણ છે? ચકાસીને નક્કી કરો."],
  finishTitle: ["You judged proportional situations", "तुमने समानुपाती स्थितियाँ परखीं", "તમે સમપ્રમાણ સ્થિતિઓ પરખી"],
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Gap = second number − first number.", "अंतर = दूसरी संख्या − पहली संख्या।", "તફાવત = બીજી સંખ્યા − પહેલી સંખ્યા."],
  g2: ["Tap a box, then type on the keypad.", "खाना दबाओ, फिर कीपैड पर लिखो।", "ખાનું દબાવો, પછી કીપેડ પર લખો."],
  g3: ["Press Check. Then the bars or dots appear.", "जाँचें दबाओ। फिर स्तंभ या बिंदु दिखेंगे।", "તપાસો દબાવો. પછી સ્તંભ કે બિંદુ દેખાશે."],
  /* quantity names (table headers) */
  nNee: ["Neelima", "नीलिमा", "નીલિમા"], nMom: ["Mother", "माँ", "માતા"], nGlass: ["Glasses", "गिलास", "ગ્લાસ"], nSpoon: ["Spoons", "चम्मच", "ચમચી"],
  nKm: ["Km", "किमी", "કિમી"], nFare: ["Fare", "किराया", "ભાડું"], nHour: ["Hours", "घंटे", "કલાક"], nBill: ["Bill", "बिल", "બિલ"],
  nSide: ["Side", "भुजा", "બાજુ"], nArea: ["Area", "क्षेत्रफल", "ક્ષેત્રફળ"], hRatio: ["Ratio", "अनुपात", "ગુણોત્તર"], hGap: ["Gap", "अंतर", "તફાવત"],
  bPro: ["Proportional", "समानुपाती", "સમપ્રમાણ"], bNot: ["Not proportional", "समानुपाती नहीं", "સમપ્રમાણ નથી"],
  yourGuess: ["Your guess", "तुम्हारा अनुमान", "તમારું અનુમાન"], guessL: ["Guess: {g}", "अनुमान: {g}", "અનુમાન: {g}"], truthL: ["Truth: {g}", "सही: {g}", "સાચું: {g}"],
  lStart: ["Start", "शुरू", "શરૂ"], lDouble: ["Double", "दुगुना", "બમણું"], lReal: ["Real", "असली", "ખરેખર"], at0: ["At 0: {b}", "0 पर: {b}", "0 પર: {b}"],
  pickQ: ["Proportional?", "समानुपाती?", "સમપ્રમાણ?"],
  sPetrol: ["Petrol: litres, rupees", "पेट्रोल: लीटर, रुपये", "પેટ્રોલ: લિટર, રૂપિયા"], sRiya: ["Ages: brother, Riya", "उम्र: भाई, रिया", "ઉંમર: ભાઈ, રિયા"],
  sTaxi: ["Taxi: km, rupees", "टैक्सी: किमी, रुपये", "ટેક્સી: કિમી, રૂપિયા"], sTap: ["Tap: minutes, bottles", "नल: मिनट, बोतलें", "નળ: મિનિટ, બોટલ"],
  sameRatio: ["The ratio stays the same", "अनुपात वही रहता है", "ગુણોત્તર એ જ રહે છે"], changeRatio: ["The ratio changes", "अनुपात बदलता है", "ગુણોત્તર બદલાય છે"],
  /* task card */
  tNee: ["Neelima is 3 and her mother is 30. Is her mother's age proportional to Neelima's age?", "नीलिमा 3 साल की है और उसकी माँ 30 की। क्या माँ की उम्र नीलिमा की उम्र की समानुपाती है?", "નીલિમા 3 વર્ષની છે અને તેની માતા 30 વર્ષની. શું માતાની ઉંમર નીલિમાની ઉંમરના સમપ્રમાણમાં છે?"],
  tLem: ["Lemonade, the same mix each time: 6 glasses take 10 spoons, 18 glasses take 30. Are the spoons proportional to the glasses?", "नींबू पानी, हर बार एक-सा घोल: 6 गिलास में 10 चम्मच, 18 गिलास में 30। क्या चम्मच गिलासों के समानुपाती हैं?", "લીંબુ પાણી, દર વખતે એક જ મિશ્રણ: 6 ગ્લાસમાં 10 ચમચી, 18 ગ્લાસમાં 30. શું ચમચી ગ્લાસના સમપ્રમાણમાં છે?"],
  tTaxi: ["A taxi: 65 rupees plus 14 a km. A 4 km trip costs 121. Is the fare proportional to the distance?", "टैक्सी: 65 रुपये और 14 रुपये प्रति किमी। 4 किमी का किराया 121 है। क्या किराया दूरी का समानुपाती है?", "ટેક્સી: 65 રૂપિયા અને કિમી દીઠ 14. 4 કિમીનું ભાડું 121 છે. શું ભાડું અંતરના સમપ્રમાણમાં છે?"],
  tFix: ["A repair firm bills 255 rupees for 3 hours and 475 for 7 hours. Is the bill proportional to the hours?", "मरम्मत की दुकान 3 घंटे का 255 रुपये और 7 घंटे का 475 लेती है। क्या बिल घंटों का समानुपाती है?", "રિપેર ફર્મ 3 કલાકના 255 રૂપિયા અને 7 કલાકના 475 લે છે. શું બિલ કલાકના સમપ્રમાણમાં છે?"],
  tSq: ["A square: side 3 has area 9 and side 6 has area 36. Is the area proportional to the side?", "वर्ग: भुजा 3 का क्षेत्रफल 9 और भुजा 6 का 36 है। क्या क्षेत्रफल भुजा का समानुपाती है?", "ચોરસ: બાજુ 3 નું ક્ષેત્રફળ 9 અને બાજુ 6 નું 36 છે. શું ક્ષેત્રફળ બાજુના સમપ્રમાણમાં છે?"],
  tSqDbl: ["A square: side 3, area 9. Double the side. Type the new pair, then double 9.", "वर्ग: भुजा 3, क्षेत्रफल 9। भुजा दुगुनी करो। नई जोड़ी लिखो, फिर 9 का दुगुना।", "ચોરસ: બાજુ 3, ક્ષેત્રફળ 9. બાજુ બમણી કરો. નવી જોડ લખો, પછી 9 નું બમણું."],
  tDbl: ["Double the first number, {x}. Type the new pair, then double {y}.", "पहली संख्या {x} दुगुनी करो। नई जोड़ी लिखो, फिर {y} का दुगुना।", "પહેલી સંખ્યા {x} બમણી કરો. નવી જોડ લખો, પછી {y} નું બમણું."],
  tPlotF: ["What would the bill be for 0 hours? Type it.", "0 घंटे का बिल कितना होगा? लिखो।", "0 કલાકનું બિલ કેટલું થાય? લખો."],
  tPlotS: ["What is the area of a square of side 0? Type it.", "भुजा 0 वाले वर्ग का क्षेत्रफल क्या है? लिखो।", "બાજુ 0 વાળા ચોરસનું ક્ષેત્રફળ શું છે? લખો."],
  tSort: ["Is each situation proportional? Tap Yes or No.", "क्या हर स्थिति समानुपाती है? हाँ या नहीं दबाओ।", "શું દરેક સ્થિતિ સમપ્રમાણ છે? હા કે ના ટેપ કરો."],
  pKeep: ["Look at the table. Which column stays the same?", "तालिका देखो। कौन-सा स्तंभ वही रहता है?", "કોષ્ટક જુઓ. કયો સ્તંભ એક સરખો રહે છે?"],
  pPlus: ["Add 12 to both numbers of the first pair. Is the ratio still {r}?", "पहली जोड़ी की दोनों संख्याओं में 12 जोड़ो। क्या अनुपात अब भी {r} है?", "પહેલી જોડની બંને સંખ્યામાં 12 ઉમેરો. શું ગુણોત્તર હજી {r} છે?"],
  pGap: ["The gap between the two bars is {g}. What is it?", "दोनों स्तंभों के बीच का अंतर {g} है। यह क्या है?", "બે સ્તંભ વચ્ચેનો તફાવત {g} છે. તે શું છે?"],
  pZero: ["What does the pair at 0 show?", "0 वाली जोड़ी क्या दिखाती है?", "0 વાળી જોડ શું બતાવે છે?"],
  pCurve: ["The dot at 0 sits on the origin. What breaks proportion?", "0 वाला बिंदु मूल बिंदु पर है। समानुपात किसने तोड़ा?", "0 વાળું બિંદુ ઉદ્ગમબિંદુ પર છે. સમપ્રમાણ શાથી તૂટ્યું?"],
  pTest: ["Which test would you use every time?", "तुम हर बार कौन-सी जाँच करोगे?", "તમે દર વખતે કઈ ચકાસણી કરશો?"],
  /* answer options (short: they sit on one line) */
  oKRatio: ["Ratio", "अनुपात", "ગુણોત્તર"], oKGap: ["Gap", "अंतर", "તફાવત"], oKBoth: ["Both", "दोनों", "બંને"],
  oSameR: ["Still {r}", "अब भी {r}", "હજી {r}"], oChanges: ["It changes", "बदल जाता है", "બદલાય છે"],
  oFixed: ["Fixed charge", "तय शुल्क", "નિશ્ચિત ચાર્જ"], oRate: ["The rate", "दर", "દર"], oTrip: ["Trip length", "यात्रा की दूरी", "મુસાફરીનું અંતર"],
  oNothing: ["Nothing", "कुछ नहीं", "કંઈ નહીં"], oFixedC: ["Fixed charge", "तय शुल्क", "નિશ્ચિત ચાર્જ"], oHourly: ["Hourly rate", "घंटे की दर", "કલાકનો દર"],
  oNoBreak: ["Nothing breaks it", "कुछ नहीं तोड़ता", "કંઈ તોડતું નથી"], oCurve: ["Not a straight line", "सीधी रेखा नहीं", "સીધી રેખા નથી"],
  oBoth: ["Both numbers grow", "दोनों संख्याएँ बढ़ें", "બંને સંખ્યા વધે"], oRatio0: ["Same ratio from 0", "0 से एक-सा अनुपात", "0 થી સરખો ગુણોત્તર"], oGapS: ["Same gap always", "अंतर हमेशा एक-सा", "તફાવત હંમેશા સરખો"],
  /* pill: instructions, results, misses */
  sayPre: ["Guess first. Then test it.", "पहले अनुमान लगाओ, फिर परखो।", "પહેલાં અનુમાન કરો, પછી ચકાસો."],
  sayType: ["Tap a box, type, then press Check.", "खाना दबाओ, लिखो, फिर जाँचें दबाओ।", "ખાનું દબાવો, લખો, પછી તપાસો દબાવો."],
  sayPick: ["Look at the table. Pick an answer.", "तालिका देखो। उत्तर चुनो।", "કોષ્ટક જુઓ. જવાબ પસંદ કરો."],
  saySort: ["Tap Yes or No on every row.", "हर पंक्ति में हाँ या नहीं दबाओ।", "દરેક હરોળમાં હા કે ના ટેપ કરો."],
  mGuess: ["Guess locked. Now test it.", "अनुमान तय। अब परखो।", "અનુમાન નક્કી. હવે ચકાસો."],
  mDblBad: ["Doubled: you get {a}, not {b}.", "दुगुना करने पर {a} मिला, {b} नहीं।", "બમણું કરતાં {a} મળ્યું, {b} નહીં."],
  mDblOk: ["Doubled: {a}. It doubles too!", "दुगुना करने पर {a}। यह भी दुगुना!", "બમણું કરતાં {a}. તે પણ બમણું!"],
  mAt0Bad: ["At 0 the value is {b}, not 0.", "0 पर मान {b} है, 0 नहीं।", "0 પર કિંમત {b} છે, 0 નહીં."],
  mAt0Ok: ["At 0 the value is 0: on the origin.", "0 पर मान 0 है: मूल बिंदु पर।", "0 પર કિંમત 0 છે: ઉદ્ગમબિંદુ પર."],
  mX: ["First number: double {v}.", "पहली संख्या: {v} का दुगुना।", "પહેલી સંખ્યા: {v} નું બમણું."],
  mD: ["Last box: double {v}.", "आखिरी खाना: {v} का दुगुना।", "છેલ્લું ખાનું: {v} નું બમણું."],
  ruleNee: ["Mother gets older by the same years.", "माँ भी उतने ही साल बड़ी होती है।", "માતા પણ એટલાં જ વર્ષ મોટી થાય છે."],
  ruleLem: ["Same mix: 10 spoons for each 6 glasses.", "वही घोल: हर 6 गिलास पर 10 चम्मच।", "એ જ મિશ્રણ: દર 6 ગ્લાસે 10 ચમચી."],
  ruleTaxi: ["Fare = 65 + 14 for each km.", "किराया = 65 + हर किमी के 14।", "ભાડું = 65 + દરેક કિમીના 14."],
  ruleSq: ["Area = side × side.", "क्षेत्रफल = भुजा × भुजा।", "ક્ષેત્રફળ = બાજુ × બાજુ."],
  ruleFix: ["Each hour adds the same. Go back to 0.", "हर घंटा उतना ही जोड़ता है। 0 तक लौटो।", "દરેક કલાક એટલું જ ઉમેરે. 0 સુધી પાછા જાઓ."],
  aDbl: ["The right numbers are in. See the bars.", "सही संख्याएँ भर दीं। स्तंभ देखो।", "સાચી સંખ્યાઓ ભરી. સ્તંભ જુઓ."],
  aPlot: ["The pair at 0 is in. See the dots.", "0 वाली जोड़ी भर दी। बिंदु देखो।", "0 વાળી જોડ ભરી. બિંદુ જુઓ."],
  rKeep: ["The gap stays {g}. Not proportional.", "अंतर {g} रहता है। समानुपाती नहीं।", "તફાવત {g} રહે છે. સમપ્રમાણ નથી."],
  rPlus: ["Ratio becomes {r}. It changed!", "अनुपात {r} हो गया। बदल गया!", "ગુણોત્તર {r} થયો. બદલાઈ ગયો!"],
  rGap: ["{g} is paid once: the fixed charge.", "{g} एक बार लगता है: तय शुल्क।", "{g} એક જ વાર લાગે: નિશ્ચિત ચાર્જ."],
  rZero: ["At 0 it already has {b}: a fixed charge.", "0 पर ही {b} है: तय शुल्क।", "0 પર જ {b} છે: નિશ્ચિત ચાર્જ."],
  rCurve: ["The dots bend. Not a straight line.", "बिंदु मुड़ते हैं। सीधी रेखा नहीं।", "બિંદુ વળે છે. સીધી રેખા નથી."],
  rTest: ["Same ratio, and 0 goes with 0.", "अनुपात एक-सा, और 0 के साथ 0।", "ગુણોત્તર સરખો, અને 0 સાથે 0."],
  rSort: ["All four judged right!", "चारों सही परखे!", "ચારેય સાચા પરખ્યા!"],
  mKeep: ["Compare the numbers down each column.", "हर स्तंभ की संख्याओं की तुलना करो।", "દરેક સ્તંભના આંકડા સરખાવો."],
  mPlus: ["Add 12 to both, then reduce the ratio.", "दोनों में 12 जोड़ो, फिर अनुपात सरल करो।", "બંનેમાં 12 ઉમેરો, પછી ગુણોત્તર સાદો કરો."],
  mGap: ["What is paid once, however far you go?", "कितनी भी दूर जाओ, क्या एक बार लगता है?", "ગમે તેટલે દૂર જાઓ, એક જ વાર શું લાગે?"],
  mZero: ["Where did the dot at 0 land?", "0 वाला बिंदु कहाँ गिरा?", "0 વાળું બિંદુ ક્યાં પડ્યું?"],
  mCurve: ["Look at the dots. Are they in a line?", "बिंदु देखो। क्या वे एक रेखा में हैं?", "બિંદુ જુઓ. શું તે એક રેખામાં છે?"],
  mTest: ["Would that test catch a fixed charge?", "क्या वह जाँच तय शुल्क पकड़ेगी?", "શું તે ચકાસણી નિશ્ચિત ચાર્જ પકડશે?"],
  mSort: ["{n} of 4 are wrong. Check the ratios.", "4 में से {n} गलत हैं। अनुपात देखो।", "4 માંથી {n} ખોટા છે. ગુણોત્તર જુઓ."],
  aSort: ["Green shows the right answers.", "हरे रंग में सही उत्तर हैं।", "લીલા રંગમાં સાચા જવાબ છે."],
  /* hints: orienting, strategic, specific - none states the step's answer (the pill holds 44 characters) */
  hPre1: ["Does the second double when the first does?", "पहला दुगुना हो तो क्या दूसरा भी होता है?", "પહેલું બમણું થાય તો બીજું પણ થાય?"],
  hPre2: ["Think of two pairs. Compare ratio and gap.", "दो जोड़ियाँ लो। अनुपात और अंतर देखो।", "બે જોડ લો. ગુણોત્તર અને તફાવત જુઓ."],
  hPre3: ["A guess is fine. You will test it next.", "अनुमान ठीक है। आगे परखोगे।", "અનુમાન ચાલશે. આગળ ચકાસશો."],
  hDbl1: ["Double the first number. Find its partner.", "पहली संख्या दुगुनी करो। उसकी जोड़ी खोजो।", "પહેલી સંખ્યા બમણી કરો. તેની જોડ શોધો."],
  hDbl3: ["Last box: {y} × 2. Then compare.", "आखिरी खाना: {y} × 2। फिर तुलना करो।", "છેલ્લું ખાનું: {y} × 2. પછી સરખાવો."],
  hPlot1: ["A proportional line starts at the origin.", "समानुपाती रेखा मूल बिंदु से शुरू होती है।", "સમપ્રમાણ રેખા ઉદ્ગમબિંદુથી શરૂ થાય."],
  hPlotF2: ["{n} more hours add {d} rupees.", "{n} घंटे और, तो {d} रुपये और।", "{n} કલાક વધુ, તો {d} રૂપિયા વધુ."],
  hPlotF3: ["1 hour adds {h}. Take {x} hours off {y}.", "1 घंटा {h} जोड़ता है। {y} से {x} घंटे हटाओ।", "1 કલાક {h} ઉમેરે. {y} માંથી {x} કલાક બાદ કરો."],
  hPlotS3: ["Side 0 means there is no square at all.", "भुजा 0 यानी वर्ग है ही नहीं।", "બાજુ 0 એટલે ચોરસ છે જ નહીં."],
  hKeep1: ["Look at the Ratio and Gap columns.", "अनुपात और अंतर स्तंभ देखो।", "ગુણોત્તર અને તફાવત સ્તંભ જુઓ."],
  hKeep2: ["Which has the same number in every row?", "किसमें हर पंक्ति में वही संख्या है?", "કયામાં દરેક હરોળમાં એ જ સંખ્યા છે?"],
  hKeep3: ["Ratio: {a}, {b}. Gap: {c}, {d}.", "अनुपात: {a}, {b}। अंतर: {c}, {d}।", "ગુણોત્તર: {a}, {b}. તફાવત: {c}, {d}."],
  hPlus1: ["Add the same to both. What happens?", "दोनों में एक-सा जोड़ो। क्या होता है?", "બંનેમાં સરખું ઉમેરો. શું થાય?"],
  hPlus2: ["Write the new pair and reduce its ratio.", "नई जोड़ी लिखो और अनुपात छोटा करो।", "નવી જોડ લખો અને ગુણોત્તર સાદો કરો."],
  hPlus3: ["{a} + 12 and {b} + 12. Reduce that pair.", "{a} + 12 और {b} + 12। उस जोड़ी को सरल करो।", "{a} + 12 અને {b} + 12. એ જોડ સાદી કરો."],
  hGap1: ["How far is Real from the Double bar?", "असली स्तंभ दुगुने से कितना कम है?", "ખરેખર સ્તંભ બમણાથી કેટલો ઓછો છે?"],
  hGap2: ["Think: which charge is paid only once?", "सोचो: कौन-सा शुल्क सिर्फ़ एक बार लगता है?", "વિચારો: કયો ચાર્જ ફક્ત એક જ વાર લાગે?"],
  hGap3: ["Fare = {g} + 14 a km. What is that {g}?", "किराया = {g} + 14 प्रति किमी। वह {g} क्या है?", "ભાડું = {g} + 14 કિમી દીઠ. એ {g} શું છે?"],
  hZero1: ["What should a proportional line give at 0?", "समानुपाती रेखा 0 पर क्या दे?", "સમપ્રમાણ રેખા 0 પર શું આપે?"],
  hZero2: ["Look at the dot you placed at 0.", "0 पर रखा बिंदु देखो।", "0 પર મૂકેલું બિંદુ જુઓ."],
  hZero3: ["At 0 the bill already shows {b}.", "0 पर ही बिल {b} दिखाता है।", "0 પર જ બિલ {b} બતાવે છે."],
  hCurve1: ["Is the dot at 0 on the origin?", "क्या 0 वाला बिंदु मूल बिंदु पर है?", "શું 0 વાળું બિંદુ ઉદ્ગમબિંદુ પર છે?"],
  hCurve2: ["Now look: do all the dots line up?", "अब देखो: क्या सारे बिंदु एक रेखा में हैं?", "હવે જુઓ: શું બધાં બિંદુ એક રેખામાં છે?"],
  hCurve3: ["Twice the side gives four times the area.", "भुजा दुगुनी तो क्षेत्रफल चार गुना।", "બાજુ બમણી તો ક્ષેત્રફળ ચાર ગણું."],
  hSort1: ["Reduce each pair's ratio. Are they equal?", "हर जोड़ी का अनुपात देखो। क्या बराबर हैं?", "દરેક જોડનો ગુણોત્તર જુઓ. શું સરખા છે?"],
  hSort2: ["A fixed gap or charge breaks the ratio.", "तय अंतर या शुल्क अनुपात तोड़ देता है।", "નિશ્ચિત તફાવત કે ચાર્જ ગુણોત્તર તોડે છે."],
  hSort3: ["Double the first. Does the second double?", "पहला दुगुना करो। क्या दूसरा भी दुगुना?", "પહેલું બમણું કરો. શું બીજું પણ બમણું?"],
  hTest1: ["A good test must catch a fixed charge.", "अच्छी जाँच को तय शुल्क पकड़ना चाहिए।", "સારી ચકાસણીએ નિશ્ચિત ચાર્જ પકડવો જોઈએ."],
  hTest2: ["Both grow in Riya's ages. Proportional?", "रिया की उम्रें दोनों बढ़ती हैं। समानुपाती?", "રિયાની ઉંમર બંને વધે છે. સમપ્રમાણ?"],
  hTest3: ["Which test catches Riya and the taxi?", "कौन-सी जाँच रिया और टैक्सी को पकड़ती है?", "કઈ ચકાસણી રિયા અને ટેક્સીને પકડે છે?"],
  /* the Working card (what the hint card lists once the round is over) */
  wRatio: ["{x} : {y} is the ratio {r}.", "{x} : {y} यानी अनुपात {r}।", "{x} : {y} એટલે ગુણોત્તર {r}."],
  wDbl: ["Double of {y} is {e}, but the real one is {a}.", "{y} का दुगुना {e} है, पर असली {a} है।", "{y} નું બમણું {e} છે, પણ ખરું {a} છે."],
  wDiff: ["The ratios differ. The gap stays {g}.", "अनुपात अलग हैं। अंतर {g} रहता है।", "ગુણોત્તર જુદા છે. તફાવત {g} રહે છે."],
  wSame: ["The ratio stays {r}. 0 goes with 0.", "अनुपात {r} रहता है। 0 के साथ 0।", "ગુણોત્તર {r} રહે છે. 0 સાથે 0."],
  wFixed: ["The gap {g} is the fixed charge, paid once.", "अंतर {g} तय शुल्क है, जो एक बार लगता है।", "તફાવત {g} નિશ્ચિત ચાર્જ છે, એક જ વાર લાગે."],
  wCurve: ["The ratios differ. The dots bend upward.", "अनुपात अलग हैं। बिंदु ऊपर की ओर मुड़ते हैं।", "ગુણોત્તર જુદા છે. બિંદુ ઉપર વળે છે."],
  vProp: ["So it is proportional.", "इसलिए यह समानुपाती है।", "તેથી તે સમપ્રમાણ છે."], vNot: ["So it is not proportional.", "इसलिए यह समानुपाती नहीं है।", "તેથી તે સમપ્રમાણ નથી."],
  wSort1: ["Petrol and tap: the ratio stays the same.", "पेट्रोल और नल: अनुपात वही रहता है।", "પેટ્રોલ અને નળ: ગુણોત્તર એ જ રહે છે."],
  wSort2: ["Riya and taxi: the ratio changes.", "रिया और टैक्सी: अनुपात बदलता है।", "રિયા અને ટેક્સી: ગુણોત્તર બદલાય છે."],
  wSort3: ["The test: same ratio, and 0 goes with 0.", "जाँच: अनुपात एक-सा और 0 के साथ 0।", "ચકાસણી: ગુણોત્તર સરખો અને 0 સાથે 0."]
});

/* each situation is one rule; every pair, bar and dot below is computed from it. seed = the extra given pairs the task card states. rule = the
   wrong-answer pointer for the partner box (the method, never the number) */
var SIT = {
  nee: { f: function (x) { return x + 27; }, xs: [3, 6, 9, 12, 15], x0: 3, nx: "nNee", ny: "nMom", rule: "ruleNee" },
  lem: { f: function (x) { return x * 5 / 3; }, xs: [6, 12, 18, 24, 30], x0: 6, nx: "nGlass", ny: "nSpoon", plus: 12, rule: "ruleLem" },
  taxi: { f: function (x) { return 65 + 14 * x; }, xs: [2, 4, 6, 8, 10], x0: 4, nx: "nKm", ny: "nFare", rule: "ruleTaxi" },
  fix: { f: function (x) { return 90 + 55 * x; }, xs: [1, 3, 5, 7, 9], x0: 3, seed: [7], nx: "nHour", ny: "nBill", rule: "ruleFix" },
  sq: { f: function (x) { return x * x; }, xs: [1, 2, 3, 4, 5, 6], x0: 3, nx: "nSide", ny: "nArea", rule: "ruleSq" }
};
var SORTS = [
  { k: "sPetrol", pairs: [[2, 192], [4, 384]], prop: 1 }, { k: "sRiya", pairs: [[7, 12], [14, 19]], prop: 0 },
  { k: "sTaxi", pairs: [[4, 121], [8, 177]], prop: 0 }, { k: "sTap", pairs: [[2, 90], [4, 180]], prop: 1 }
];
var RR = [
  { k: "nee", steps: ["predict", "dbl", "pickKeep"], t: "tNee" },
  { k: "lem", steps: ["predict", "dbl", "pickPlus"], t: "tLem" },
  { k: "taxi", steps: ["predict", "dbl", "pickGap"], t: "tTaxi" },
  { k: "fix", steps: ["predict", "plot", "pickZero"], t: "tFix", tp: "tPlotF" },
  { k: "sq", steps: ["dbl", "plot", "pickCurve"], t: "tSq", td: "tSqDbl", tp: "tPlotS" },
  { k: "sort", steps: ["sort", "pickTest"], t: "tSort" }
];
var PICKS = {   /* the question, the answer, and the options (the right one moves from round to round) */
  pickKeep: { q: "pKeep", ans: "oKGap", opts: ["oKRatio", "oKGap", "oKBoth"] },
  pickPlus: { q: "pPlus", ans: "oChanges", opts: ["oSameR", "oChanges"] },
  pickGap: { q: "pGap", ans: "oFixed", opts: ["oRate", "oFixed", "oTrip"] },
  pickZero: { q: "pZero", ans: "oFixedC", opts: ["oFixedC", "oHourly", "oNothing"] },
  pickCurve: { q: "pCurve", ans: "oCurve", opts: ["oNoBreak", "oFixedC", "oCurve"] },
  pickTest: { q: "pTest", ans: "oRatio0", opts: ["oBoth", "oRatio0", "oGapS"] }
};
var FIELDS = { dbl: ["x", "y", "d"], plot: ["z"] };   /* the boxes the child types into on a typing step */

function ratioStr(x, y) { var g = gcd(x, y); return (x === 0 || y === 0 || g <= 1) ? x + " : " + y : (x / g) + " : " + (y / g); }
function tight(r) { return r.replace(/ /g, ""); }   /* "3 : 5" -> "3:5" inside a sentence, so a line never breaks between the numbers */
function gapOf(row) { return row[1] - row[0]; }
function sameRatio(a, b) { return a[0] * b[1] === b[0] * a[1]; }
function isProp(s) { var y0 = s.f(s.x0); return s.f(0) === 0 && s.xs.every(function (x) { return s.f(x) * s.x0 === y0 * x; }); }
function sitOf(r) { return SIT[r.k] || null; }
function stats(r) {
  var s = sitOf(r); if (!s) return null;
  var x0 = s.x0, y0 = s.f(x0), x2 = 2 * x0, f2 = s.f(x2), e2 = 2 * y0;
  return { s: s, x0: x0, y0: y0, x2: x2, f2: f2, e2: e2, sh: e2 - f2, b0: s.f(0), gap: y0 - x0, prop: isProp(s), r0: ratioStr(x0, y0), r2: ratioStr(x2, f2),
    pa: s.plus ? x0 + s.plus : 0, pb: s.plus ? y0 + s.plus : 0, pr: s.plus ? ratioStr(x0 + s.plus, y0 + s.plus) : "" };
}
function verdictKey(r) { var st = stats(r); return st ? (st.prop ? "bPro" : "bNot") : null; }
function needs(r, id) { return r.steps.indexOf(id) >= 0; }
function hasRow(w, x) { return w.rows.some(function (q) { return q[0] === x; }); }
function putRow(w, s, x) { if (!hasRow(w, x)) w.rows.push([x, s.f(x)]); }
function truthOf(st, f) { return f === "x" ? st.x2 : f === "y" ? st.f2 : f === "d" ? st.e2 : st.b0; }   /* the number that belongs in box f */

/* ---- the child's actions ---- */
function keyIn(k) {
  var w = S.w, f = w.act; if (!f || S.closed) return;
  var v = w.f[f] || "";
  if (k === "back") v = v.slice(0, -1); else if (k === "clear") v = ""; else if (v.length < 4) v = (v === "0" ? "" : v) + k;
  w.f[f] = v; sfx.tick();
}
function setGuess(v) { S.w.guess = v; sfx.tick(); }
function setSort(i, v) { S.w.sort[i] = v; sfx.tick(); }
function sortWrong(w) { var n = 0; SORTS.forEach(function (c, i) { if (w.sort[i] !== c.prop) n++; }); return n; }
function guessWord(w) { return w.guess == null ? "" : tr(w.guess ? "bPro" : "bNot"); }

/* ---- drawing ---- */
function layoutOf(bw, act) {
  var tx = 44, tw = 520, RX = tx + tw + 20, PW = 336, PX = bw - 40 - PW;
  return { tx: tx, tw: tw, RX: RX, PX: PX, PW: PW, RW: (act ? PX - 16 : bw - 40) - RX, W: bw };
}
var TB = { y0: 44, rh: 48, hh: 54 };
function colX(L) { return [L.tx + 67, L.tx + 199, L.tx + 336, L.tx + 462]; }
function tableView(g, L, w, s, hi, plusRow, tall) {   /* tall: the table is the whole figure (the guess step), so it runs the board's height */
  var rows = w.rows.slice().sort(function (a, b) { return a[0] - b[0]; }), cx = colX(L), y0 = TB.y0, rh = TB.rh, hh = TB.hh, j;
  el("rect", { x: L.tx, y: y0, width: L.tw, height: Math.max(hh + 5 * rh + 10, tall || 0), rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var hd = [tr(s.nx), tr(s.ny), tr("hRatio"), tr("hGap")], mw = [128, 124, 132, 108];
  for (j = 0; j < 4; j++) txt(g, hd[j], cx[j], y0 + 37, { size: "micro", anchor: "middle", fill: j < 2 ? C.accentDark : C.warmDark, maxw: mw[j], sizes: ["micro"] });
  gline(g, [L.tx + 16, y0 + hh], [L.tx + L.tw - 16, y0 + hh], C.hair, 3);
  var all = rows.slice(); if (plusRow) all.push(plusRow);
  var ratioConst = hi && rows.length > 1 && rows.every(function (q) { return sameRatio(q, rows[0]); }), gapConst = hi && rows.length > 1 && rows.every(function (q) { return gapOf(q) === gapOf(rows[0]); });
  all.forEach(function (q, i) {
    var yy = y0 + hh + i * rh, ty = yy + rh / 2 + 11, extra = plusRow && i === all.length - 1;
    if (extra) el("rect", { x: L.tx + 8, y: yy + 2, width: L.tw - 16, height: rh - 4, rx: 14, fill: "#FDE9E4" }, g);
    if (!extra && ratioConst) el("rect", { x: cx[2] - 66, y: yy + 3, width: 132, height: rh - 6, rx: 12, fill: C.goodPale }, g);
    if (!extra && gapConst) el("rect", { x: cx[3] - 50, y: yy + 3, width: 100, height: rh - 6, rx: 12, fill: C.goodPale }, g);
    txt(g, String(q[0]), cx[0], ty, { size: "label", anchor: "middle", fill: C.ink });
    txt(g, String(q[1]), cx[1], ty, { size: "label", anchor: "middle", fill: C.ink });
    txt(g, ratioStr(q[0], q[1]), cx[2], ty, { size: "label", anchor: "middle", fill: ratioConst && !extra ? C.goodDark : extra ? C.coralDark : C.ink, maxw: 138, sizes: ["label", "micro"] });
    txt(g, String(gapOf(q)), cx[3], ty, { size: "label", anchor: "middle", fill: gapConst && !extra ? C.goodDark : C.ink, maxw: 96, sizes: ["label", "micro"] });
  });
}
function field(g, f, x, y, w, aria) {   /* a box the child types into: tap it to choose it; it shows only the child's own digits */
  var v = S.w.f[f] || "", b = bbtn(g, "f:" + f, aria, x, y, w, 104, v || "?", function () { S.w.act = f; sfx.tick(); },
    { kind: "ghost", selected: S.w.act === f && !S.closed, size: "prompt", sizes: ["prompt", "label"], disabled: S.closed, dim: false, r: 20 });
  b.setAttribute("data-own", "1"); return b;
}
function typeRow(g, L, w, id) {   /* the row the child is filling in, under the given rows of the table */
  var cx = colX(L), yy = TB.y0 + TB.hh + w.rows.length * TB.rh + 4, bwid = 124;
  if (id === "dbl") { field(g, "x", cx[0] - bwid / 2, yy, bwid, "new first number"); field(g, "y", cx[1] - bwid / 2, yy, bwid, "new second number"); }
  else { txt(g, "0", cx[0], yy + 52 + 11, { size: "label", anchor: "middle", fill: C.ink }); field(g, "z", cx[1] - bwid / 2, yy, bwid, "second number at 0"); }
}
function barsView(g, L, bh, w, st) {
  var RX = L.RX, RW = L.RW, zone = 92, slot = (RW - zone) / 3, bwid = Math.min(104, slot - 18), base = bh - 124, top = 96, hmax = base - top;
  var sc = w.dbl ? hmax / Math.max(st.y0, st.e2, st.f2) : hmax * 0.45 / st.y0, p = w.dbl ? ease((now() - (w.dblAt || 0)) / 700) : 0, cx = [RX + slot * 0.5, RX + slot * 1.5, RX + slot * 2.5];
  gline(g, [RX + 6, base], [RX + slot * 3 + 4, base], C.inkSoft, 4);
  function bar(k, v, o) {
    var h = v * sc * (o.grow == null ? 1 : o.grow);
    el("rect", { x: cx[k] - bwid / 2, y: base - h, width: bwid, height: Math.max(h, 0.1), rx: 10, fill: o.fill, stroke: o.stroke, "stroke-width": 4, "stroke-dasharray": o.dash || null }, g);
    return base - h;
  }
  var t0 = bar(0, st.y0, { fill: "#D8E6F5", stroke: C.accent });
  txt(g, String(st.y0), cx[0], t0 - 14, { size: "label", anchor: "middle", fill: C.accentDark });
  if (!w.dbl) {   /* before Check: empty slots; the Double slot holds the child's own box for "the second number x 2" */
    [1, 2].forEach(function (k) { el("rect", { x: cx[k] - bwid / 2, y: base - 150, width: bwid, height: 150, rx: 10, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "5 11" }, g); });
    txt(g, "?", cx[2], base - 62, { size: "xl", anchor: "middle", fill: C.hair });
    var fw = Math.min(slot - 8, 132);
    txt(g, st.y0 + " × 2", cx[1], base - 150 - 16, { size: "micro", anchor: "middle", fill: C.purple, maxw: slot - 4, sizes: ["micro"] });
    field(g, "d", cx[1] - fw / 2, base - 150 + 23, fw, "double of the second number");
  } else {
    var t1 = bar(1, st.e2, { fill: "#EDEBFF", stroke: C.purple, dash: "10 9", grow: p }), eq = st.sh === 0;
    var t2 = bar(2, st.f2, { fill: eq ? C.goodPale : "#FBE3DE", stroke: eq ? C.good : C.coral, grow: p });
    if (p >= 1) {
      txt(g, String(st.e2), cx[1], t1 - 14, { size: "label", anchor: "middle", fill: C.purple });
      txt(g, String(st.f2), cx[2], t2 - 14, { size: "label", anchor: "middle", fill: eq ? C.goodDark : C.coralDark });
      var bx = RX + slot * 3 + 14;
      if (eq) chip(g, bx + 28, t1 + 6, "=", { size: "label", minw: 56, fill: C.goodPale, stroke: C.good, ink: C.goodDark });
      else {
        var ya = Math.min(t1, t2), yb = Math.max(t1, t2);
        gline(g, [cx[1] + bwid / 2, t1], [bx, t1], C.purple, 3, "3 9"); gline(g, [cx[2] + bwid / 2, t2], [bx, t2], C.coral, 3, "3 9");
        el("path", { d: "M" + (bx - 10) + " " + ya + " h10 V" + yb + " h-10", fill: "none", stroke: C.coralDark, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        chip(g, bx + 40, (ya + yb) / 2, String(Math.abs(st.sh)), { size: "label", minw: 56, fill: "#FDE9E4", stroke: C.coral, ink: C.coralDark });
      }
    }
  }
  var xs = [st.x0, st.x2, st.x2], wd = ["lStart", "lDouble", "lReal"], k;
  for (k = 0; k < 3; k++) {
    if (k === 0 || w.dbl) txt(g, String(xs[k]), cx[k], base + 36, { size: "label", anchor: "middle", fill: C.ink });   /* the doubled first number is the child's to find */
    txt(g, tr(wd[k]), cx[k], base + 80, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: slot - 6, sizes: ["micro"] });
  }
}
function plotView(g, L, bh, w, st) {
  var s = st.s, ox = L.RX + 84, oy = bh - 108, pw = L.RW - 84 - 22, ph = oy - 84, xm = s.xs[s.xs.length - 1], ym = s.f(xm), rows = w.rows.slice().sort(function (a, b) { return a[0] - b[0]; });
  function X(v) { return ox + pw * v / xm; }
  function Y(v) { return oy - ph * v / ym; }
  s.xs.forEach(function (x) { gline(g, [X(x), oy], [X(x), 70], C.hair, 2); gline(g, [X(x), oy], [X(x), oy + 10], C.inkSoft, 3); txt(g, String(x), X(x), oy + 42, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft }); });
  gline(g, [ox, oy], [ox + pw + 8, oy], C.inkSoft, 4); gline(g, [ox, oy], [ox, 66], C.inkSoft, 4);
  txt(g, String(ym), ox - 12, Y(ym) + 11, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft });
  txt(g, tr(s.ny), ox + 14, 74, { size: "micro", fill: C.accentDark, maxw: L.RW - 120, sizes: ["micro"] });
  txt(g, tr(s.nx), ox + pw, oy - 16, { size: "micro", anchor: "end", fill: C.accentDark, maxw: 200, sizes: ["micro"] });
  if (w.zero && rows.length > 1) el("path", { d: pathOf(rows.map(function (q) { return [X(q[0]), Y(q[1])]; }), true), fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round", opacity: 0.75 }, g);   /* the line through the dots only once the pair at 0 is in */
  el("circle", { cx: ox, cy: oy, r: 15, fill: "#fff", stroke: C.ink, "stroke-width": 5 }, g);
  txt(g, "0", ox - 4, oy + 42, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft });
  rows.forEach(function (q) {
    var onO = q[0] === 0 && q[1] === 0, zero = q[0] === 0;
    if (zero && !onO) { var lab = tr("at0", { b: q[1] }), cw = measure(lab, T.micro) + 34; chip(g, ox + 26 + cw / 2, Y(q[1]), lab, { size: "micro", fill: "#FDE9E4", stroke: C.coral, ink: C.coralDark }); }
    el("circle", { cx: X(q[0]), cy: Y(q[1]), r: onO ? 8 : 13, fill: zero ? (onO ? C.good : C.coral) : C.purple, stroke: "#fff", "stroke-width": 3 }, g);
  });
}
function keypad(g, x, bh) {   /* 1-9, then back / 0 / clear: a 3 x 4 block of 104-unit keys in the right rail */
  var kw = 104, gx = 12, gy = clampN((bh - 72 - 4 * kw) / 3, 4, 10), y0 = Math.max(30, (bh - 4 * kw - 3 * gy) / 2);
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "back", "0", "clear"].forEach(function (k, j) {
    var kx = x + (j % 3) * (kw + gx), ky = y0 + Math.floor(j / 3) * (kw + gy), lab = k === "back" ? "←" : k === "clear" ? "C" : k;
    bbtn(g, "k:" + k, k === "back" ? "delete" : k === "clear" ? "clear" : k, kx, ky, kw, kw, lab, function () { keyIn(k); }, { kind: "ghost", size: "xl", disabled: S.closed || !S.w.act, r: 22 });
  });
}
function sortView(g, bw, bh, w) {
  var y0 = 100, pitch = Math.min(124, (bh - y0 - 34) / 4), bx = bw - 44 - 2 * 112 - 12;
  txt(g, tr("pickQ"), bx + 118, 78, { size: "micro", anchor: "middle", fill: C.accentDark });
  SORTS.forEach(function (c, i) {
    var ry = y0 + i * pitch, ty = ry + 52;
    el("rect", { x: 44, y: ry, width: bw - 88, height: 104, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, tr(c.k), 68, ty + 11, { size: "label", fill: C.ink, maxw: 400, sizes: ["label", "micro"] });
    c.pairs.forEach(function (q, j) { var s = q[0] + " : " + q[1], r = ratioStr(q[0], q[1]); if (r !== s && S.closed) s += " = " + r; txt(g, s, 490 + j * 330, ty + 11, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 310, sizes: ["micro"] }); });   /* reducing the ratios is the child's work: shown after Check */
    [1, 0].forEach(function (v, k) {
      var picked = w.sort[i] === v, truth = c.prop === v, kind = S.closed ? (truth ? "good" : (picked ? "warm" : "ghost")) : "ghost";
      bbtn(g, "sort:" + i + ":" + v, v ? "Yes" : "No", bx + k * 124, ry, 112, 104, tr(v ? "yes" : "no"), (function (ii, vv) { return function () { if (!S.closed) setSort(ii, vv); }; })(i, v), { kind: kind, selected: picked && !S.closed, size: "prompt", dim: false, disabled: S.closed });
    });
  });
}
function testView(g, bw, bh) {   /* before the last question: the four cards, split by the sort just checked; what the ratio does is said after the answer */
  var cw = (bw - 88 - 20) / 2, hh = bh - 100;
  [[1, "bPro", C.goodPale, C.good, C.goodDark, "sameRatio"], [0, "bNot", "#FDE9E4", C.coral, C.coralDark, "changeRatio"]].forEach(function (c, i) {
    var x = 44 + i * (cw + 20);
    el("rect", { x: x, y: 52, width: cw, height: hh, rx: 24, fill: c[2], stroke: c[3], "stroke-width": 3 }, g);
    txt(g, tr(c[1]), x + 28, 104, { size: "label", fill: c[4], maxw: cw - 56, sizes: ["label", "micro"] });
    if (S.closed) txt(g, tr(c[5]), x + 28, 146, { size: "micro", weight: REG, fill: c[4], maxw: cw - 56, sizes: ["micro"] });
    var n = 0; SORTS.forEach(function (q) { if (q.prop === c[0]) { txt(g, tr(q.k), x + 28, 214 + n * 64, { size: "micro", fill: C.ink, maxw: cw - 56, sizes: ["micro"] }); n++; } });
  });
}
function guideBox(g, x, y, w, h, s, o) { o = o || {}; el("rect", { x: x, y: y, width: w, height: h, rx: 12, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g); txt(g, s, x + w / 2, y + h / 2 + 11, { size: "micro", anchor: "middle", fill: o.ink || C.ink }); }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var st = stats(r);
    if (!st) return { sort: [null, null, null, null] };
    var w = { guess: null, rows: [[st.x0, st.y0]], dbl: false, dblAt: 0, zero: false, f: { x: "", y: "", d: "", z: "" }, act: (FIELDS[r.steps[0]] || [null])[0] };
    (st.s.seed || []).forEach(function (x) { putRow(w, st.s, x); });
    return w;
  },
  onStep: function (r, id, w) {   /* the step before was answered (or revealed): only NOW does its row, bar or dot appear */
    var prev = r.steps[S.si - 1], st = stats(r); if (!st) return;
    if (prev === "dbl") { putRow(w, st.s, st.x2); w.dbl = true; w.dblAt = now(); tween(800); }
    if (prev === "plot") { putRow(w, st.s, 0); w.zero = true; }
    w.act = (FIELDS[id] || [null])[0];
  },
  task: function (r, id) {
    var st = stats(r);
    if (id === "predict") return tr(r.t);
    if (id === "dbl") return tr(r.td || "tDbl", { x: st.x0, y: st.y0 });
    if (id === "plot") return tr(r.tp);
    if (id === "sort") return tr("tSort");
    var p = PICKS[id];
    return tr(p.q, st ? { r: tight(st.r0), g: id === "pickGap" ? st.sh : st.gap } : null);
  },
  say: function (r, id) { return id === "predict" ? tr("sayPre") : FIELDS[id] ? tr("sayType") : id === "sort" ? tr("saySort") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "predict") return w.guess != null;
    if (FIELDS[id]) return FIELDS[id].every(function (f) { return w.f[f] !== ""; });
    if (id === "sort") return w.sort.every(function (v) { return v != null; });
    return true;
  },
  judge: function (r, id, w) {
    if (id === "sort") { var n = sortWrong(w); return n ? { n: n } : null; }
    if (FIELDS[id]) { var st = stats(r), bad = FIELDS[id].filter(function (f) { return Number(w.f[f]) !== truthOf(st, f); })[0]; return bad ? { k: bad } : null; }   /* the first wrong box, in reading order */
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "sort") w.sort = SORTS.map(function (c) { return c.prop; });
    if (FIELDS[id]) { var st = stats(r); FIELDS[id].forEach(function (f) { w.f[f] = String(truthOf(st, f)); }); }
  },
  pick: function (r, id) {
    var p = PICKS[id], st = stats(r), sl = st ? { r: tight(st.r0) } : null;
    return { opts: p.opts.map(function (k) { return tr(k, sl); }), ans: tr(p.ans, sl) };
  },
  truth: function (r) { var k = verdictKey(r); return k ? tr(k) : tr("rSort"); },
  pts: function (id) { return id === "predict" ? [0, 0] : FIELDS[id] ? [30, 30] : null; },
  msg: function (r, id, kind, j) {
    var st = stats(r);
    if (id === "predict") return tr("mGuess");
    if (id === "dbl") {
      if (kind === "right") return tr(st.sh ? "mDblBad" : "mDblOk", { a: st.f2, b: st.e2 });
      if (kind === "ans") return tr("aDbl");
      var k = j ? j.k : "x"; return k === "x" ? tr("mX", { v: st.x0 }) : k === "d" ? tr("mD", { v: st.y0 }) : tr(st.s.rule);   /* the method for the box that is wrong, never its number */
    }
    if (id === "plot") return kind === "right" ? tr(st.b0 === 0 ? "mAt0Ok" : "mAt0Bad", { b: st.b0 }) : kind === "ans" ? tr("aPlot") : tr(st.s.rule);
    if (id === "sort") return kind === "right" ? tr("rSort") : kind === "ans" ? tr("aSort") : tr("mSort", { n: j ? j.n : 1 });
    var good = { pickKeep: ["rKeep", { g: st && st.gap }], pickPlus: ["rPlus", { r: st && st.pr }], pickGap: ["rGap", { g: st && st.sh }], pickZero: ["rZero", { b: st && st.b0 }], pickCurve: ["rCurve", null], pickTest: ["rTest", null] }[id];
    var bad = { pickKeep: ["mKeep", null], pickPlus: ["mPlus", null], pickGap: ["mGap", null], pickZero: ["mZero", null], pickCurve: ["mCurve", null], pickTest: ["mTest", null] }[id];
    return kind === "miss" ? tr(bad[0], bad[1]) : tr(good[0], good[1]);
  },
  hints: function (r, id) {
    var st = stats(r);
    if (id === "predict") return [tr("hPre1"), tr("hPre2"), tr("hPre3")];
    if (id === "dbl") return [tr("hDbl1"), tr(st.s.rule), tr("hDbl3", { y: st.y0 })];
    if (id === "plot") {
      if (r.k === "fix") { var x1 = st.s.seed[0], y1 = st.s.f(x1), d = y1 - st.y0, n = x1 - st.x0; return [tr("hPlot1"), tr("hPlotF2", { n: n, d: d }), tr("hPlotF3", { h: d / n, x: st.x0, y: st.y0 })]; }
      return [tr("hPlot1"), tr(st.s.rule), tr("hPlotS3")];
    }
    if (id === "pickKeep") { var rs = S.w.rows.slice().sort(function (a, b) { return a[0] - b[0]; }); return [tr("hKeep1"), tr("hKeep2"), tr("hKeep3", { a: tight(ratioStr(rs[0][0], rs[0][1])), b: tight(ratioStr(rs[1][0], rs[1][1])), c: gapOf(rs[0]), d: gapOf(rs[1]) })]; }
    if (id === "pickPlus") return [tr("hPlus1"), tr("hPlus2"), tr("hPlus3", { a: st.x0, b: st.y0 })];
    if (id === "pickGap") return [tr("hGap1"), tr("hGap2"), tr("hGap3", { g: st.b0 })];
    if (id === "pickZero") return [tr("hZero1"), tr("hZero2"), tr("hZero3", { b: st.b0 })];
    if (id === "pickCurve") return [tr("hCurve1"), tr("hCurve2"), tr("hCurve3")];
    if (id === "sort") return [tr("hSort1"), tr("hSort2"), tr("hSort3")];
    return [tr("hTest1"), tr("hTest2"), tr("hTest3")];
  },
  working: function (r) {
    var st = stats(r); if (!st) return [tr("wSort1"), tr("wSort2"), tr("wSort3")];
    var a = tr("wRatio", { x: st.x0, y: st.y0, r: st.r0 }), b = tr("wRatio", { x: st.x2, y: st.f2, r: st.r2 });
    if (r.k === "nee") return [a, b, tr("wDiff", { g: st.gap }), tr("vNot")];
    if (r.k === "lem") return [a, b, tr("wSame", { r: st.r0 }), tr("vProp")];
    if (r.k === "taxi") return [a, b, tr("wDbl", { y: st.y0, e: st.e2, a: st.f2 }), tr("wFixed", { g: st.sh }), tr("vNot")];
    if (r.k === "fix") return [a, tr("wRatio", { x: 7, y: st.s.f(7), r: ratioStr(7, st.s.f(7)) }), tr("mAt0Bad", { b: st.b0 }), tr("vNot")];
    return [a, b, tr("wCurve"), tr("vNot")];
  },
  secrets: function (r, id) {   /* what must not be on screen before the child answers this step (strings the givens show legitimately are left out) */
    var st = stats(r), o = [];
    if (id === "dbl") { o.push(String(st.f2), String(st.e2)); if (st.r2 !== st.r0) o.push(st.r2); if (st.f2 - st.x2 !== st.gap) o.push(String(st.f2 - st.x2)); }
    if (id === "plot" && st.b0 !== 0) o.push(String(st.b0), tr("at0", { b: st.b0 }));
    if (id === "pickPlus") o.push(st.pa + " : " + st.pb, st.pr, String(st.pa), String(st.pb));
    if (id === "pickGap" || id === "pickZero") o.push(tr("oFixed"));
    if (id === "pickCurve") o.push(tr("oCurve"));
    if (id === "sort") SORTS.forEach(function (c) { c.pairs.forEach(function (q) { var x = ratioStr(q[0], q[1]); if (x !== q[0] + " : " + q[1]) o.push(x); }); });
    if (id === "pickTest") o.push(tr("sameRatio"), tr("changeRatio"));
    return o;
  },
  selfcheck: function () {   /* every stored answer re-derived from the task card's own numbers, by a different route */
    var bad = [];
    function eq(a, b, what) { if (a !== b) bad.push(what + ": tool " + a + ", re-derived " + b); }
    var nee = stats(RR[0]), lem = stats(RR[1]), tx = stats(RR[2]), fx = stats(RR[3]), sq = stats(RR[4]);
    eq(nee.x2, 6, "nee doubled age"); eq(nee.f2, 30 + (6 - 3), "nee mother at 6"); eq(nee.e2, 60, "nee 30 x 2"); eq(nee.gap, 27, "nee gap"); eq(nee.prop, 3 * 33 === 6 * 30, "nee verdict");
    eq(lem.f2, 30 * 12 / 18, "lemonade spoons at 12 (from 18 : 30)"); eq(lem.f2, 10 * 12 / 6, "lemonade spoons at 12 (from 6 : 10)"); eq(lem.prop, true, "lemonade verdict");
    eq(lem.pr, "9 : 11", "lemonade +12 ratio"); eq(18 * 5 === 22 * 3, false, "18 : 22 is not 3 : 5"); eq(lem.pa + " : " + lem.pb, "18 : 22", "lemonade +12 pair");
    eq(tx.y0, 121, "taxi 4 km"); eq(tx.f2, 121 + 14 * 4, "taxi 8 km"); eq(tx.e2, 242, "taxi 121 x 2"); eq(tx.sh, 65, "taxi shortfall = fixed charge"); eq(tx.b0, 65, "taxi at 0"); eq(tx.prop, false, "taxi verdict");
    var rate = (475 - 255) / (7 - 3); eq(fx.y0, 255, "repair 3 h"); eq(fx.s.f(7), 475, "repair 7 h"); eq(fx.b0, 255 - 3 * rate, "repair at 0 h"); eq(fx.prop, false, "repair verdict");
    eq(sq.f2, 6 * 6, "square side 6"); eq(sq.e2, 18, "square 9 x 2"); eq(sq.b0, 0, "square side 0"); eq(sq.prop, false, "square verdict");
    SORTS.forEach(function (c) { eq(!!c.prop, c.pairs[0][0] * c.pairs[1][1] === c.pairs[1][0] * c.pairs[0][1], c.k + " sort verdict"); });
    RR.forEach(function (r, i) { r.steps.forEach(function (id) { if (PICKS[id]) { var p = ENG.pick(r, id); if (p.opts.filter(function (o) { return o === p.ans; }).length !== 1) bad.push("round " + (i + 1) + " " + id + " options"); } }); });
    return bad;
  },
  snap: function (r, w, id) {
    var st = stats(r), o = { situation: r.k, step: id };
    if (st) { o.pairs = w.rows.map(function (q) { return [q[0], q[1], ratioStr(q[0], q[1]), gapOf(q)]; }); o.typed = FIELDS[id] ? FIELDS[id].map(function (f) { return w.f[f]; }) : []; o.guess = w.guess == null ? null : (w.guess ? "proportional" : "not proportional"); o.doubled = !!w.dbl; o.zeroPair = !!w.zero; o.proportional = S.closed ? !!st.prop : null; }
    else o.sorted = w.sort.slice();
    return o;
  },
  solve: function (r, id, w) {
    var st = stats(r);
    if (id === "predict") w.guess = st.prop ? 1 : 0;
    else ENG.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "sort") w.sort = SORTS.map(function (c, i) { return i === 0 ? 1 - c.prop : c.prop; });
    if (FIELDS[id]) { ENG.reveal(r, id, w); var f = FIELDS[id][FIELDS[id].length > 1 ? 1 : 0]; w.f[f] = String(Number(w.f[f]) + 1); }   /* the partner box one off */
  },
  guideKey: function () { return "judge"; },   /* once, at the first round */
  guide: function () { return [{ pic: "gap", t: tr("g1") }, { pic: "type", t: tr("g2") }, { pic: "bars", t: tr("g3") }]; },
  guideArt: function (g, pic, cx, cy) {
    if (pic === "gap") { guideBox(g, cx - 120, cy - 30, 70, 56, "3"); guideBox(g, cx - 40, cy - 30, 80, 56, "30"); guideBox(g, cx + 54, cy - 30, 80, 56, "27", { fill: C.warmPale, stroke: C.warm, ink: C.warmDark }); }
    else if (pic === "type") {
      guideBox(g, cx - 130, cy - 40, 100, 80, "33", { fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
      for (var i = 0; i < 6; i++) guideBox(g, cx - 4 + (i % 3) * 46, cy - 46 + Math.floor(i / 3) * 48, 40, 42, String(i + 1));
    } else {
      [[60, C.accent, "#D8E6F5"], [110, C.purple, "#EDEBFF"], [70, C.coral, "#FBE3DE"]].forEach(function (b, k) { el("rect", { x: cx - 100 + k * 72, y: cy + 50 - b[0], width: 52, height: b[0], rx: 8, fill: b[2], stroke: b[1], "stroke-width": 4 }, g); });
      gline(g, [cx - 116, cy + 50], [cx + 116, cy + 50], C.inkSoft, 4);
    }
  },
  geo: function () { var w = S.w; return { step: stepId(), rows: w.rows, f: w.f, act: w.act, guess: w.guess, dbl: w.dbl, zero: w.zero, sort: w.sort }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), st = stats(r), pk = isPick(id), typing = !!FIELDS[id];
    if (id === "sort") { sortView(grp(g, { "data-fig": "sort" }), bw, bh, w); return; }
    if (id === "pickTest") { testView(grp(g, { "data-fig": "cards" }), bw, bh); return; }
    var L = layoutOf(bw, typing), plotR = needs(r, "plot") && (pk || id === "plot"), fig = grp(g, { "data-fig": "table" });
    L.RW = (id === "predict" ? bw - 40 : typing ? L.PX - 16 : bw - 40) - L.RX;
    tableView(fig, L, w, st.s, pk && S.closed, id === "pickPlus" && S.closed ? [st.pa, st.pb] : null, id === "predict" ? bh - 88 : 0);   /* the +12 row is the "why": after the answer only */
    if (id === "predict") {
      var bwid = (bw - 40 - L.RX - 24) / 2, by = bh / 2 - 38;
      txt(g, tr("yourGuess"), L.RX + 6, by - 30, { size: "micro", fill: C.accentDark });
      [[1, "bPro"], [0, "bNot"]].forEach(function (c, i) {
        bbtn(g, "guess:" + c[0], c[1], L.RX + i * (bwid + 24), by, bwid, 130, tr(c[1]), function () { setGuess(c[0]); }, { kind: "ghost", selected: w.guess === c[0], size: "prompt", dim: false });
      });
      return;
    }
    if (plotR) plotView(fig, L, bh, w, st); else barsView(fig, L, bh, w, st);
    if (typing) { typeRow(fig, L, w, id); keypad(g, L.PX, bh); return; }
    if (w.guess != null) txt(g, tr("guessL", { g: guessWord(w) }), L.tx + 6, 392, { size: "micro", weight: REG, fill: C.inkSoft, maxw: L.tw - 6, sizes: ["micro"] });
    if (S.closed) txt(g, tr("truthL", { g: tr(verdictKey(r)) }), L.tx + 6, 434, { size: "micro", fill: st.prop ? C.goodDark : C.coralDark, maxw: L.tw - 6, sizes: ["micro"] });
  },
  pillKeys: { sayPre: 0, sayType: 0, sayPick: 0, saySort: 0, mGuess: 0, mDblBad: { a: 177, b: 242 }, mDblOk: { a: 20, b: 20 }, mAt0Bad: { b: 90 }, mAt0Ok: 0,
    mX: { v: 3 }, mD: { v: 121 }, ruleNee: 0, ruleLem: 0, ruleTaxi: 0, ruleSq: 0, ruleFix: 0, aDbl: 0, aPlot: 0,
    rKeep: { g: 27 }, rPlus: { r: "9 : 11" }, rGap: { g: 65 }, rZero: { b: 90 }, rCurve: 0, rTest: 0, rSort: 0, mKeep: 0, mPlus: 0, mGap: 0, mZero: 0, mCurve: 0, mTest: 0, mSort: { n: 2 }, aSort: 0,
    hPre1: 0, hPre2: 0, hPre3: 0, hDbl1: 0, hDbl3: { y: 121 }, hPlot1: 0, hPlotF2: { n: 4, d: 220 }, hPlotF3: { h: 55, x: 3, y: 255 }, hPlotS3: 0,
    hKeep1: 0, hKeep2: 0, hKeep3: { a: "1:10", b: "2:11", c: 27, d: 27 }, hPlus1: 0, hPlus2: 0, hPlus3: { a: 6, b: 10 },
    hGap1: 0, hGap2: 0, hGap3: { g: 65 }, hZero1: 0, hZero2: 0, hZero3: { b: 90 }, hCurve1: 0, hCurve2: 0, hCurve3: 0, hSort1: 0, hSort2: 0, hSort3: 0, hTest1: 0, hTest2: 0, hTest3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "additive_vs_multiplicative_judge" });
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
