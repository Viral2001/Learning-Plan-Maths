// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch7_viral_newtools/class8_ch7_ratio_sharer.html ("Ratio Sharer", M4.S24.T24.C121.2D1; the HTML's own id was class8_ch7_ratio_sharer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S24.T24.C121.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Ratio Sharer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Ratio Sharer"></svg>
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
/* Ratio Sharer · M4.S24.T24.C121.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 7 Proportional Reasoning.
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
var TOOL_ID = "M4.S24.T24.C121.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Ratio Sharer
// KEY: ratio_sharer
// PICS: hero_sharer

/* NCERT Ganita Prakash Grade 8 ch 7 (Proportional Reasoning), slot M4.S24.T24.C121.2D1, plan v22.
   Learning object: ONE BAR cut into EQUAL parts. Sharing in the ratio m : n needs m + n equal parts, one part is the total divided by that
   sum, and each share is its own number of parts times one part. The child TYPES the number of parts (the bar cuts itself into that many),
   drags the group divider(s), then works out ONE PART (typed, or picked when it is a fraction), and only then types a share. Nothing the child
   is about to work out is on the board before Check: the part value appears only after the child's own one-part answer is checked
   (educator feedback 2026-11-23: the bar used to print "One part = Rs 240" the moment it was cut).
   Rounds (plan numbers only): 1200 in 2:3 (cut, one part 240, shares 480 and 720) / the wrong route on 1200 / 2100 in 4:3 / 1080 in 1:2:3
   (middle share) / 1000 in 3:4 (one part 1000/7, picked) / reverse: 4:7 with the smaller share 640 (part value 160, total 1760). */
Object.assign(STR, {
  title: ["Ratio Sharer", "अनुपात से बाँटो", "ગુણોત્તરથી વહેંચો"],
  blurb: ["Cut the bar into equal parts. Share it in a ratio.", "पट्टी को बराबर भागों में काटो। अनुपात में बाँटो।", "પટ્ટીને સરખા ભાગમાં કાપો. ગુણોત્તરમાં વહેંચો."],
  finishTitle: ["Shared in the right ratio", "सही अनुपात में बाँटा", "સાચા ગુણોત્તરમાં વહેંચ્યું"],
  /* tasks (two lines at most) */
  tSplit: ["Share ₹{t} in the ratio {r}. Type the number of equal parts, then group them.", "₹{t} को {r} के अनुपात में बाँटो। बराबर भागों की संख्या लिखो, फिर समूह बनाओ।", "₹{t} ને {r} ના ગુણોત્તરમાં વહેંચો. સરખા ભાગની સંખ્યા લખો, પછી જૂથ બનાવો."],
  tSplitR: ["Ratio {r}. The first share is ₹{s}. Type the number of equal parts, then group them.", "अनुपात {r}। पहला हिस्सा ₹{s} है। बराबर भागों की संख्या लिखो, फिर समूह बनाओ।", "ગુણોત્તર {r}. પહેલો હિસ્સો ₹{s} છે. સરખા ભાગની સંખ્યા લખો, પછી જૂથ બનાવો."],
  tOne: ["Type the value of one part, in rupees.", "एक भाग का मान रुपयों में लिखो।", "એક ભાગની કિંમત રૂપિયામાં લખો."],
  tOneP: ["What is one part worth?", "एक भाग का मान कितना है?", "એક ભાગની કિંમત કેટલી છે?"],
  tFirst: ["Type the first share, in rupees.", "पहला हिस्सा रुपयों में लिखो।", "પહેલો હિસ્સો રૂપિયામાં લખો."],
  tSecond: ["Type the second share, in rupees.", "दूसरा हिस्सा रुपयों में लिखो।", "બીજો હિસ્સો રૂપિયામાં લખો."],
  tMid: ["Type the middle share, in rupees.", "बीच का हिस्सा रुपयों में लिखो।", "વચ્ચેનો હિસ્સો રૂપિયામાં લખો."],
  tLay: ["A student cuts ₹{t} into 2 pieces. Lay {a} pieces, then {b} pieces.", "छात्र ने ₹{t} के 2 टुकड़े किए। {a} टुकड़े रखो, फिर {b} टुकड़े।", "વિદ્યાર્થીએ ₹{t} ના 2 ટુકડા કર્યા. {a} ટુકડા મૂકો, પછી {b} ટુકડા."],
  tPickSum: ["What do the two shares come to together?", "दोनों हिस्से मिलाकर कितने होते हैं?", "બંને હિસ્સા ભેગા કેટલા થાય?"],
  tFrac: ["Share ₹{t} in the ratio {r}. What is the first share?", "₹{t} को {r} के अनुपात में बाँटो। पहला हिस्सा क्या है?", "₹{t} ને {r} ના ગુણોત્તરમાં વહેંચો. પહેલો હિસ્સો કેટલો?"],
  tPv: ["{a} parts make ₹{s}. What is one part worth, in rupees?", "{a} भागों से ₹{s} बनते हैं। एक भाग कितने रुपये का है?", "{a} ભાગથી ₹{s} બને છે. એક ભાગ કેટલા રૂપિયાનો?"],
  tTotal: ["One part is ₹{p}. Type the total, in rupees.", "एक भाग ₹{p} का है। कुल रुपये लिखो।", "એક ભાગ ₹{p} નો છે. કુલ રૂપિયા લખો."],
  /* board words */
  total: ["Total ₹{v}", "कुल ₹{v}", "કુલ ₹{v}"], ratioIs: ["Ratio {r}", "अनुपात {r}", "ગુણોત્તર {r}"],
  pcs1: ["1 part", "1 भाग", "1 ભાગ"], pcsN: ["{n} parts", "{n} भाग", "{n} ભાગ"],
  onePart: ["One part = ₹{p}", "एक भाग = ₹{p}", "એક ભાગ = ₹{p}"],
  needMore: ["Cut more parts to make groups", "समूह बनाने को और भाग काटो", "જૂથ બનાવવા વધુ ભાગ કાપો"],
  lblFirst: ["First share", "पहला हिस्सा", "પહેલો હિસ્સો"], lblMid: ["Middle share", "बीच का हिस्सा", "વચ્ચેનો હિસ્સો"],
  lblPv: ["One part", "एक भाग", "એક ભાગ"], lblTotal: ["Total", "कुल", "કુલ"], lblCut: ["Equal parts", "बराबर भाग", "સરખા ભાગ"],
  layFirst: ["First share", "पहला हिस्सा", "પહેલો હિસ્સો"], laySecond: ["Second share", "दूसरा हिस्सा", "બીજો હિસ્સો"],
  pieceIs: ["Each piece ₹{v}", "हर टुकड़ा ₹{v}", "દરેક ટુકડો ₹{v}"],
  pc1: ["First: {n} pieces", "पहला: {n} टुकड़े", "પહેલો: {n} ટુકડા"], pc2: ["Second: {n} pieces", "दूसरा: {n} टुकड़े", "બીજો: {n} ટુકડા"],
  mn1: ["First share ₹{v}", "पहला हिस्सा ₹{v}", "પહેલો હિસ્સો ₹{v}"], mn2: ["Second share ₹{v}", "दूसरा हिस्सा ₹{v}", "બીજો હિસ્સો ₹{v}"],
  over: ["₹{v} too much", "₹{v} ज़्यादा", "₹{v} વધુ"],
  /* say */
  saySplit: ["Type the parts, then drag the divider.", "भाग लिखो, फिर विभाजक खिसकाओ।", "ભાગ લખો, પછી વિભાજક ખેંચો."],
  sayType: ["Type the number, then press Check.", "संख्या लिखो, फिर जाँचें दबाओ।", "સંખ્યા લખો, પછી તપાસો દબાવો."],
  sayLay: ["Lay the pieces. Watch where they end.", "टुकड़े रखो। देखो कहाँ खत्म होते हैं।", "ટુકડા મૂકો. જુઓ ક્યાં પૂરા થાય છે."],
  sayPick: ["Look at the bars. Pick an answer.", "पट्टियाँ देखो। उत्तर चुनो।", "પટ્ટીઓ જુઓ. જવાબ પસંદ કરો."],
  /* right */
  rSplit: ["{s} equal parts grouped {r}. Well cut!", "{s} बराबर भाग, {r} में बँटे। शाबाश!", "{s} સરખા ભાગ, {r} માં વહેંચાયા. વાહ!"],
  rShare: ["Yes! {e} = ₹{t}. Adds back!", "सही! {e} = ₹{t}। जोड़ मिल गया!", "સાચું! {e} = ₹{t}. કુલ મળ્યો!"],
  rShareP: ["Yes! {a} x ₹{p} = ₹{v}.", "सही! {a} × ₹{p} = ₹{v}।", "સાચું! {a} × ₹{p} = ₹{v}."],
  rLay: ["See? The pieces run past the bar!", "देखो! टुकड़े पट्टी से बाहर निकल गए!", "જુઓ! ટુકડા પટ્ટીની બહાર નીકળ્યા!"],
  rSum: ["Yes! ₹{x} is more than ₹{t}.", "सही! ₹{x}, ₹{t} से ज़्यादा है।", "સાચું! ₹{x}, ₹{t} કરતાં વધુ છે."],
  rFrac: ["Yes! The exact fraction keeps the sum.", "सही! सटीक भिन्न जोड़ को बनाए रखती है।", "સાચું! ચોક્કસ અપૂર્ણાંક સરવાળો જાળવે છે."],
  rPv: ["Yes! One part = ₹{p}.", "सही! एक भाग = ₹{p}।", "સાચું! એક ભાગ = ₹{p}."],
  rTotal: ["Yes! {s} parts x ₹{p} = ₹{t}.", "सही! {s} भाग × ₹{p} = ₹{t}।", "સાચું! {s} ભાગ × ₹{p} = ₹{t}."],
  /* miss */
  mPick: ["Not that. Think about the parts.", "यह नहीं। भागों के बारे में सोचो।", "આ નહીં. ભાગો વિશે વિચારો."],
  mSplitN: ["Not {n} parts. Add the terms: {e}.", "{n} भाग नहीं। पद जोड़ो: {e}।", "{n} ભાગ નહીં. પદ ઉમેરો: {e}."],
  mSplitG: ["Groups are {g}. Need {r}.", "समूह {g} हैं। चाहिए {r}।", "જૂથ {g} છે. જોઈએ {r}."],
  mShare: ["Not {a}. Its parts x one part.", "{a} नहीं। उसके भाग × एक भाग।", "{a} નહીં. તેના ભાગ × એક ભાગ."],
  mPv: ["Not {a}. Share ÷ its parts.", "{a} नहीं। हिस्सा ÷ उसके भाग।", "{a} નહીં. હિસ્સો ÷ તેના ભાગ."],
  mPvT: ["Not {a}. Total ÷ all the parts.", "{a} नहीं। कुल ÷ सारे भाग।", "{a} નહીં. કુલ ÷ બધા ભાગ."],
  mPvA: ["That is ₹{t} ÷ {a}. Count every part.", "यह ₹{t} ÷ {a} है। हर भाग गिनो।", "આ ₹{t} ÷ {a} છે. દરેક ભાગ ગણો."],
  mPvR: ["{a} x {s} is not {t}. Keep it exact.", "{a} × {s} = {t} नहीं होता। सटीक रखो।", "{a} × {s} = {t} થતું નથી. ચોક્કસ રાખો."],
  mTotal: ["Not {a}. All parts x one part.", "{a} नहीं। सारे भाग × एक भाग।", "{a} નહીં. બધા ભાગ × એક ભાગ."],
  mLay: ["First needs {a}, second {b}. Count.", "पहले को {a}, दूसरे को {b}। गिनो।", "પહેલાને {a}, બીજાને {b}. ગણો."],
  mSumT: ["₹{v} is just the bar. Add both shares.", "₹{v} सिर्फ़ पट्टी है। दोनों हिस्से जोड़ो।", "₹{v} ફક્ત પટ્ટી છે. બંને હિસ્સા ઉમેરો."],
  mSumO: ["₹{v} is one share. Add both shares.", "₹{v} एक ही हिस्सा है। दोनों जोड़ो।", "₹{v} એક જ હિસ્સો છે. બંને ઉમેરો."],
  mFracH: ["₹{v} is half. The ratio is not 1 : 1.", "₹{v} आधा है। अनुपात 1 : 1 नहीं है।", "₹{v} અડધું છે. ગુણોત્તર 1 : 1 નથી."],
  mFracS: ["That is {b} parts: the second share.", "यह {b} भाग हैं: दूसरा हिस्सा।", "આ {b} ભાગ છે: બીજો હિસ્સો."],
  /* answer shown after two misses */
  aSplit: ["Set to {s} parts, grouped {r}.", "{s} भाग, {r} में बँटे हैं।", "{s} ભાગ, {r} માં વહેંચ્યા છે."],
  aNum: ["The answer is {a}.", "उत्तर {a} है।", "જવાબ {a} છે."],
  aLay: ["Here are the pieces laid out.", "टुकड़े इस तरह रखे जाते हैं।", "ટુકડા આ રીતે મૂકાય છે."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hP1: ["How many equal parts does {r} make?", "{r} से कितने बराबर भाग बनते हैं?", "{r} થી કેટલા સરખા ભાગ બને?"],
  hP2: ["Each share is some parts. Count them all.", "हर हिस्सा कुछ भाग है। सब गिनो।", "દરેક હિસ્સો થોડા ભાગ છે. બધા ગણો."],
  hS2: ["What is one part worth? Total ÷ parts.", "एक भाग का मान? कुल ÷ भाग।", "એક ભાગની કિંમત? કુલ ÷ ભાગ."],
  hS3: ["Divider goes after part {c}.", "विभाजक भाग {c} के बाद लगाओ।", "વિભાજક ભાગ {c} પછી મૂકો."],
  hU1: ["How many parts are in this share?", "इस हिस्से में कितने भाग हैं?", "આ હિસ્સામાં કેટલા ભાગ છે?"],
  hT3: ["The share is {a} parts x one part.", "हिस्सा = {a} भाग × एक भाग।", "હિસ્સો = {a} ભાગ × એક ભાગ."],
  hL1: ["Watch where the pieces end.", "देखो टुकड़े कहाँ खत्म होते हैं।", "જુઓ ટુકડા ક્યાં પૂરા થાય છે."],
  hL2: ["Lay {a} pieces for the first share.", "पहले हिस्से के लिए {a} टुकड़े रखो।", "પહેલા હિસ્સા માટે {a} ટુકડા મૂકો."],
  hL3: ["Then lay {b} for the second share.", "फिर दूसरे हिस्से के लिए {b} रखो।", "પછી બીજા હિસ્સા માટે {b} મૂકો."],
  hM1: ["Add the first and second share.", "पहला और दूसरा हिस्सा जोड़ो।", "પહેલો અને બીજો હિસ્સો ઉમેરો."],
  hM2: ["First share: {a} pieces of ₹{h}.", "पहला हिस्सा: ₹{h} के {a} टुकड़े।", "પહેલો હિસ્સો: ₹{h} ના {a} ટુકડા."],
  hM3: ["Second share: {b} pieces of ₹{h}.", "दूसरा हिस्सा: ₹{h} के {b} टुकड़े।", "બીજો હિસ્સો: ₹{h} ના {b} ટુકડા."],
  hF2: ["One part need not be a whole number.", "एक भाग पूर्ण संख्या हो, ज़रूरी नहीं।", "એક ભાગ પૂર્ણ સંખ્યા હોય જરૂરી નથી."],
  hF3: ["The first share is {a} parts of ₹{p}.", "पहला हिस्सा ₹{p} के {a} भाग है।", "પહેલો હિસ્સો ₹{p} ના {a} ભાગ છે."],
  hV1: ["{a} parts together make the share.", "{a} भाग मिलकर हिस्सा बनाते हैं।", "{a} ભાગ ભેગા થઈને હિસ્સો બને."],
  hV2: ["Divide ₹{s} by {a}.", "₹{s} को {a} से भाग दो।", "₹{s} ને {a} વડે ભાગો."],
  hV3: ["Check: {a} x one part = ₹{s}.", "जाँचो: {a} × एक भाग = ₹{s}।", "તપાસો: {a} × એક ભાગ = ₹{s}."],
  hO1: ["How many equal parts in all?", "कुल कितने बराबर भाग हैं?", "કુલ કેટલા સરખા ભાગ છે?"],
  hO2: ["There are {s} parts of ₹{p} each.", "₹{p} के {s} भाग हैं।", "₹{p} ના {s} ભાગ છે."],
  hO3: ["Total = {s} x one part.", "कुल = {s} × एक भाग।", "કુલ = {s} × એક ભાગ."],
  /* working */
  wParts: ["{e} = {s} equal parts", "{e} = {s} बराबर भाग", "{e} = {s} સરખા ભાગ"],
  wOne: ["One part = ₹{t} ÷ {s} = ₹{p}", "एक भाग = ₹{t} ÷ {s} = ₹{p}", "એક ભાગ = ₹{t} ÷ {s} = ₹{p}"],
  wSh: ["Share {i} = {a} x ₹{p} = ₹{v}", "हिस्सा {i} = {a} × ₹{p} = ₹{v}", "હિસ્સો {i} = {a} × ₹{p} = ₹{v}"],
  wShs: ["Shares: {v}", "हिस्से: {v}", "હિસ્સા: {v}"],
  wAdd: ["{e} = ₹{t}, the whole bar", "{e} = ₹{t}, पूरी पट्टी", "{e} = ₹{t}, આખી પટ્ટી"],
  wLay1: ["₹{t} ÷ 2 = ₹{h} for each piece", "₹{t} ÷ 2 = हर टुकड़ा ₹{h}", "₹{t} ÷ 2 = દરેક ટુકડો ₹{h}"],
  wLay2: ["{n} pieces x ₹{h} = ₹{v}", "{n} टुकड़े × ₹{h} = ₹{v}", "{n} ટુકડા × ₹{h} = ₹{v}"],
  wLay3: ["₹{v} is more than ₹{t}: wrong route", "₹{v}, ₹{t} से ज़्यादा है: गलत रास्ता", "₹{v}, ₹{t} કરતાં વધુ છે: ખોટો રસ્તો"],
  wRev1: ["One part = ₹{s} ÷ {a} = ₹{p}", "एक भाग = ₹{s} ÷ {a} = ₹{p}", "એક ભાગ = ₹{s} ÷ {a} = ₹{p}"],
  wTot: ["Total = {n} x ₹{p} = ₹{t}", "कुल = {n} × ₹{p} = ₹{t}", "કુલ = {n} × ₹{p} = ₹{t}"]
});

var RR = [
  { steps: ["split", "pv", "first", "second"], t: 1200, terms: [2, 3], ask: 0 },
  { steps: ["lay", "pickSum"], t: 1200, terms: [2, 3], wrong: true },
  { steps: ["split", "pv", "first"], t: 2100, terms: [4, 3], ask: 0 },
  { steps: ["split", "pv", "mid"], t: 1080, terms: [1, 2, 3], ask: 1 },
  { steps: ["split", "pickPv", "pickFrac"], t: 1000, terms: [3, 4], ask: 0 },
  { steps: ["rsplit", "pv", "total"], t: 1760, terms: [4, 7], given: 640 }
];
var GC = [
  { fill: "#CFE0F3", stroke: "#2F5D8A", ink: "#1B3A5A" },
  { fill: "#F9D5CD", stroke: "#D9604C", ink: "#A63E2E" },
  { fill: "#DDF0DF", stroke: "#2E8540", ink: "#1D5E2B" }
];
var GD = { x0: 56, sw: 100, y: 76, h: 72, n: 1 };   /* the bar on the board, for the divider drag and for geo() */
var TYP = { pv: 1, first: 1, second: 1, mid: 1, total: 1 }, SPL = { split: 1, rsplit: 1 }, SHR = ["first", "second", "mid"];

function sumT(r) { return r.terms.reduce(function (a, b) { return a + b; }, 0); }
function cumD(r) { var c = [], s = 0; r.terms.slice(0, -1).forEach(function (t) { s += t; c.push(s); }); return c; }
function frS(a, b) { var g = gcd(a, b) || 1; a /= g; b /= g; return b === 1 ? String(a) : a + "/" + b; }   /* an exact fraction in lowest terms, "240" or "1000/7" */
function pvOf(r) { return r.given ? frS(r.given, r.terms[0]) : frS(r.t, sumT(r)); }
function shOf(r, i) { return frS(r.t * r.terms[i], sumT(r)); }
function ratioS(r) { return r.terms.join(" : "); }
function sumE(r) { return r.terms.join(" + "); }
function idxOf(r, id) { return r.steps.indexOf(id); }
function done(r, id) { var i = idxOf(r, id); return S.closed || (i >= 0 && i < S.si); }   /* that step of this round is already answered */
function shIdx(r, id) { return id === "second" ? 1 : r.ask; }   /* which share a typed share step asks for */
function pvKnown(r) { return done(r, "pv") || done(r, "pickPv"); }   /* the part value is on the board only after the child's OWN answer to it was checked */
function shKnown(r, i) { return S.closed || (r.given && i === 0) || SHR.some(function (id) { return idxOf(r, id) >= 0 && done(r, id) && shIdx(r, id) === i; }); }
function groupsOf(w, k) { var b = [0].concat(w.d.slice(0, k - 1), [w.n]), o = [], i; for (i = 0; i < k; i++) o.push(b[i + 1] - b[i]); return o; }
function sameArr(a, b) { return a.length === b.length && a.every(function (v, i) { return v === b[i]; }); }
function normD(w, k) {   /* keep the k-1 dividers strictly increasing and inside the bar */
  var i; if (w.n < k) return;
  for (i = 0; i < k - 1; i++) { var lo = (i ? w.d[i - 1] : 0) + 1, hi = w.n - (k - 1 - i); w.d[i] = clampN(w.d[i], lo, hi); }
}
function moveDiv(w, k, i, p) {
  var lo = (i ? w.d[i - 1] : 0) + 1, hi = (i < k - 2 ? w.d[i + 1] : w.n) - 1; p = clampN(p, lo, hi);
  if (p !== w.d[i]) { w.d[i] = p; w.moved = true; sfx.tick(); }
}
function keyIn(kk) {   /* the on-board keypad: the number of parts on a cut step (the bar re-cuts as it is typed), else a rupee value */
  var w = S.w, r = roundOf(), id = stepId(); if (S.closed) return;
  var t = kk === "back" ? w.typed.slice(0, -1) : (w.typed === "0" ? "" : w.typed) + kk;
  if (SPL[id]) {
    if (kk !== "back" && (t.length > 2 || +t > 24 || +t < 1)) { sfx.miss(); return; }   /* the bar cuts into 1 to 24 parts */
    w.typed = t; w.n = Math.max(1, +t || 1); normD(w, r.terms.length);
  } else { if (t.length > 5) return; w.typed = t; }
  sfx.tick();
}
function tAns(r, id) {   /* the number the child types for this step */
  if (id === "pv") return r.given ? r.given / r.terms[0] : r.t / sumT(r);
  if (id === "total") return r.t;
  return r.t * r.terms[shIdx(r, id)] / sumT(r);
}
function wrongSum(r) { return r.t / 2 * (r.terms[0] + r.terms[1]); }
function pcsL(n) { return n === 1 ? tr("pcs1") : tr("pcsN", { n: n }); }

/* ---- drawing ---- */
function barDraw(g, x0, wd, y, h, r, w, gs, vals) {   /* vals[gi]: a value written inside group gi (that group then drops its part numbers) */
  var n = w.n, sw = wd / n, i, gi = 0, acc = 0;
  GD.x0 = x0; GD.sw = sw; GD.y = y; GD.h = h; GD.n = n;
  el("rect", { x: x0 - 4, y: y - 4, width: wd + 8, height: h + 8, rx: 10, fill: "#fff", stroke: C.accentDark, "stroke-width": 4 }, g);
  for (i = 0; i < n; i++) {
    while (gs && gi < gs.length - 1 && i >= acc + gs[gi]) { acc += gs[gi]; gi++; }
    el("rect", { x: x0 + i * sw, y: y, width: sw, height: h, fill: gs ? GC[gi].fill : "#fff", stroke: C.accentDark, "stroke-width": n > 12 ? 2 : 3 }, g);
    if (sw >= 44 && n > 1 && !(vals && vals[gi])) txt(g, String(i + 1), x0 + (i + 0.5) * sw, y + 34, { size: "micro", anchor: "middle", weight: REG, fill: gs ? GC[gi].ink : C.inkSoft });
  }
  if (n === 1) txt(g, "₹" + (r.given && !S.closed ? "?" : r.t), x0 + wd / 2, y + h / 2 + 14, { size: "prompt", anchor: "middle", fill: C.accentDark });
  if (vals) {
    acc = 0;
    gs.forEach(function (c, k) {
      if (vals[k]) {   /* a chip in the group's own colour, so the cut lines do not run through the number */
        var cx = x0 + (acc + c / 2) * sw, gw = c * sw - 16, sz = fitSize(vals[k], gw - 28, ["prompt", "label", "micro"]), cw = Math.min(gw, measure(vals[k], T[sz]) + 28);
        el("rect", { x: cx - cw / 2, y: y + h / 2 - 28, width: cw, height: 56, rx: 16, fill: GC[k].fill, stroke: GC[k].stroke, "stroke-width": 3 }, g);
        txt(g, vals[k], cx, y + h / 2 + T[sz] * 0.35, { size: sz, anchor: "middle", fill: GC[k].ink });
      }
      acc += c;
    });
  }
}
function keyRow(g, y) {   /* one row of number keys under the bar: the child types the value, nothing steps it */
  var kw = 96, gp = 16;
  ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"].forEach(function (kk, j) {
    var x = 60 + j * (kw + gp), b = bbtn(g, "k:" + kk, kk === "back" ? "delete" : kk, x, y + 4, kw, kw, kk === "back" ? null : kk, function () { keyIn(kk); }, { kind: "ghost", size: "xl", disabled: S.closed, r: 24 });
    if (kk === "back") {
      var cx = x + kw / 2, cy = y + 4 + kw / 2;
      el("path", { d: "M" + (cx + 22) + " " + cy + " H" + (cx - 20) + " M" + (cx - 20) + " " + cy + " l15 -15 M" + (cx - 20) + " " + cy + " l15 15", fill: "none", stroke: C.accent, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, b);
    }
  });
}
function readout(g, x, y, wid, label, val, has) {   /* the child's own typed value (data-own: the leak probe skips it) */
  var b = grp(g, { "data-own": "1" });
  el("rect", { x: x, y: y, width: wid, height: 64, rx: 18, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, b);
  txt(b, label, x + 22, y + 43, { size: "micro", weight: REG, fill: C.inkSoft, maxw: wid * 0.55, sizes: ["micro"] });
  txt(b, val, x + wid - 22, y + 46, { size: "prompt", anchor: "end", fill: has ? C.ink : C.inkSoft, maxw: wid * 0.4, sizes: ["prompt", "label"] });
}
function divHandles(g, r, w) {
  var k = r.terms.length, i, hr = k > 2 ? clampN(GD.sw / 2, 40, 52) : 52;   /* a 104-unit finger target */
  for (i = 0; i < k - 1; i++) {
    var x = GD.x0 + w.d[i] * GD.sw, cy = GD.y + GD.h - 21, h = grp(g, { "data-drag": "d" + i });
    el("circle", { cx: x, cy: cy, r: hr, fill: "transparent" }, h);
    el("line", { x1: x, y1: GD.y - 12, x2: x, y2: GD.y + GD.h + 12, stroke: C.ink, "stroke-width": 7, "stroke-linecap": "round" }, h);
    el("circle", { cx: x, cy: cy, r: 21, fill: "#fff", stroke: C.ink, "stroke-width": 5 }, h);
    el("path", { d: "M" + (x - 6) + " " + (cy - 8) + " l-8 8 l8 8 M" + (x + 6) + " " + (cy - 8) + " l8 8 l-8 8", fill: "none", stroke: C.ink, "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round" }, h);
  }
}
function layScene(g, bw, bh, r, w, id, oy) {
  var x0 = 56, lane = bw - 112, a = r.terms[0], b = r.terms[1], pc = r.t / 2, u = lane / Math.max(pc * (a + b), r.t);   /* ONE unit for the bar and the run, so the run visibly bursts past the end */
  var eh = Math.round(Math.min(48, Math.max(0, (oy / 0.35) * 0.45)) / 2), yb = 76 + oy, hB = 64 + eh, yr = 160 + oy + eh, cum = 0, n0 = 0, n1 = 0, closed = S.closed, bot = bh - 142;
  var fg = grp(g, { "data-fig": "1" });
  w.lay.forEach(function (who) { if (who) n1++; else n0++; });
  txt(g, tr("total", { v: r.t }), x0, 62 + oy, { size: "label", maxw: lane * 0.5 - 8, sizes: ["label", "micro"] });
  txt(g, tr("pieceIs", { v: fmt(pc) }), x0 + lane, 62 + oy, { size: "label", anchor: "end", maxw: lane * 0.5 - 8, sizes: ["label", "micro"] });
  el("rect", { x: x0, y: yr, width: lane, height: hB, rx: 8, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "10 10" }, fg);   /* the track the pieces are laid along */
  el("rect", { x: x0, y: yb, width: r.t * u, height: hB, rx: 8, fill: "#fff", stroke: C.accentDark, "stroke-width": 4 }, fg);
  txt(fg, "₹" + r.t, x0 + r.t * u / 2, yb + hB / 2 + 12, { size: "label", anchor: "middle", fill: C.accentDark, maxw: r.t * u - 12, sizes: ["label", "micro"] });
  w.lay.forEach(function (who, i) {
    var x = x0 + cum * u, ww = pc * u, c = GC[who], fresh = i === w.lay.length - 1 ? anim(w.lastAt, 350) : null;
    var pg = grp(fg, fresh ? { class: "np-lay", style: fresh } : {});
    el("rect", { x: x, y: yr, width: ww, height: hB, fill: c.fill, stroke: c.stroke, "stroke-width": 4 }, pg);
    if (ww >= 70) txt(pg, fmt(pc), x + ww / 2, yr + hB / 2 + 11, { size: "micro", anchor: "middle", weight: REG, fill: c.ink });
    cum += pc;
  });
  if (cum > r.t) {
    var ex = x0 + r.t * u;
    el("rect", { x: ex, y: yr - 8, width: (cum - r.t) * u, height: hB + 16, fill: C.coral, "fill-opacity": 0.16, stroke: C.coralDark, "stroke-width": 3, "stroke-dasharray": "10 8" }, fg);
    el("line", { x1: ex, y1: yb - 10, x2: ex, y2: yr + hB + 12, stroke: C.coralDark, "stroke-width": 5, "stroke-dasharray": "10 8", "stroke-linecap": "round" }, fg);
  }
  var yl = yr + hB + 44;
  if (!closed) {   /* piece COUNTS only: the rupee amounts of the two runs are the question of the next step */
    txt(g, tr("pc1", { n: n0 }), x0, yl, { size: "label", fill: GC[0].ink, maxw: lane / 2 - 10, sizes: ["label", "micro"] });
    txt(g, tr("pc2", { n: n1 }), x0 + lane / 2, yl, { size: "label", fill: GC[1].ink, maxw: lane / 2 - 10, sizes: ["label", "micro"] });
  }
  if (id === "lay") {
    var full = w.lay.length >= a + b, bwid = [440, 440, 300];
    bbtn(g, "lay0", "Lay a first-share piece", x0, bot, bwid[0], 104, tr("layFirst"), function () { if (w.lay.length < a + b) { w.lay.push(0); w.lastAt = now(); sfx.pop(); } }, { kind: "primary", size: "prompt", disabled: full });
    var b1 = bbtn(g, "lay1", "Lay a second-share piece", x0 + 460, bot, bwid[1], 104, tr("laySecond"), function () { if (w.lay.length < a + b) { w.lay.push(1); w.lastAt = now(); sfx.pop(); } }, { kind: "ghost", size: "prompt", disabled: full });
    el("rect", { x: x0 + 460, y: bot, width: bwid[1], height: 104, rx: 26, fill: "none", stroke: C.coral, "stroke-width": 6, "pointer-events": "none" }, b1);
    bbtn(g, "layreset", "Reset", x0 + 920, bot, bwid[2], 104, tr("reset"), function () { w.lay = []; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: !w.lay.length || closed });
  } else if (closed) {
    txt(g, tr("mn1", { v: n0 * pc }), x0, yl, { size: "label", fill: GC[0].ink, maxw: lane / 2 - 10, sizes: ["label", "micro"] });
    txt(g, tr("mn2", { v: n1 * pc }), x0 + lane / 2, yl, { size: "label", fill: GC[1].ink, maxw: lane / 2 - 10, sizes: ["label", "micro"] });
    txt(g, "₹" + (n0 * pc) + " + ₹" + (n1 * pc) + " = ₹" + cum, x0, yl + 52, { size: "label", fill: C.ink, maxw: lane * 0.6, sizes: ["label", "micro"] });
    txt(g, tr("over", { v: cum - r.t }), x0 + lane, yl + 52, { size: "label", anchor: "end", fill: C.coralDark, maxw: lane * 0.4 - 12, sizes: ["label", "micro"] });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var d = [], i; for (i = 1; i < r.terms.length; i++) d.push(i); return { n: 1, d: d, moved: false, typed: "", lay: [], drag: -1, mark: false, lastAt: 0 }; },
  task: function (r, id) {
    var sl = { t: r.t, r: ratioS(r), a: r.terms[0], b: r.terms[1] };
    if (id === "split") return tr("tSplit", sl);
    if (id === "rsplit") return tr("tSplitR", { r: ratioS(r), s: r.given });
    if (id === "pv") return r.given ? tr("tPv", { a: r.terms[0], s: r.given }) : tr("tOne");
    if (id === "pickPv") return tr("tOneP");
    if (id === "first") return tr("tFirst");
    if (id === "second") return tr("tSecond");
    if (id === "mid") return tr("tMid");
    if (id === "lay") return tr("tLay", sl);
    if (id === "pickSum") return tr("tPickSum");
    if (id === "pickFrac") return tr("tFrac", sl);
    return tr("tTotal", { p: pvOf(r) });
  },
  say: function (r, id) { return SPL[id] ? tr("saySplit") : TYP[id] ? tr("sayType") : id === "lay" ? tr("sayLay") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (SPL[id]) return w.n >= r.terms.length && w.moved;
    if (id === "lay") return w.lay.length >= 1;
    return w.typed.length > 0;
  },
  judge: function (r, id, w) {
    var k = r.terms.length;
    if (SPL[id]) {
      if (w.n !== sumT(r)) return { kind: "n", n: w.n };
      return sameArr(w.d, cumD(r)) ? null : { kind: "g", g: groupsOf(w, k).join(" : ") };
    }
    if (id === "lay") { var n0 = w.lay.filter(function (v) { return !v; }).length; return n0 === r.terms[0] && w.lay.length - n0 === r.terms[1] ? null : { kind: "lay" }; }
    return Number(w.typed) === tAns(r, id) ? null : { kind: "num", a: w.typed };
  },
  reveal: function (r, id, w) {
    if (SPL[id]) { w.n = sumT(r); w.d = cumD(r); w.moved = true; w.typed = String(w.n); }
    else if (id === "lay") w.lay = Array(r.terms[0]).fill(0).concat(Array(r.terms[1]).fill(1));
    else w.typed = String(tAns(r, id));
  },
  pick: function (r, id) {
    if (id === "pickSum") { var ws = wrongSum(r); return { opts: ["₹" + r.t, "₹" + (ws - r.t), "₹" + ws], ans: "₹" + ws }; }
    if (id === "pickPv") return { opts: ["₹" + frS(r.t, r.terms[0]), "₹" + pvOf(r), "₹" + Math.floor(r.t / sumT(r))], ans: "₹" + pvOf(r) };   /* only the terms of one share / the exact part / the part rounded down */
    return { opts: ["₹" + r.t / 2, "₹" + shOf(r, 0), "₹" + shOf(r, 1)], ans: "₹" + shOf(r, 0) };   /* no bare a/b: the shell would stack it and the two lines touch */
  },
  truth: function (r) { return r.wrong ? "₹" + wrongSum(r) : r.given ? "₹" + r.t : r.terms.map(function (t, i) { return shOf(r, i); }).join(", "); },
  msg: function (r, id, kind, j) {
    var s = sumT(r), p = pvOf(r), shares = r.terms.map(function (t, i) { return shOf(r, i); });
    if (kind === "right") {
      if (SPL[id]) return tr("rSplit", { s: s, r: ratioS(r) });
      if (SHR.indexOf(id) >= 0) { var q = shIdx(r, id); return lastStep() ? tr("rShare", { e: shares.join(" + "), t: r.t }) : tr("rShareP", { a: r.terms[q], p: p, v: shares[q] }); }
      if (id === "lay") return tr("rLay");
      if (id === "pickSum") return tr("rSum", { x: wrongSum(r), t: r.t });
      if (id === "pickFrac") return tr("rFrac");
      if (id === "pv" || id === "pickPv") return tr("rPv", { p: p });
      return tr("rTotal", { s: s, p: p, t: r.t });
    }
    if (kind === "ans") {
      if (SPL[id]) return tr("aSplit", { s: s, r: ratioS(r) });
      if (id === "lay") return tr("aLay");
      if (TYP[id]) return tr("aNum", { a: tAns(r, id) });
      return tr("aPick");
    }
    var ch = id.indexOf("pick") === 0 && S.chosen != null ? ENG.pick(r, id).opts[S.chosen] : "";   /* the miss line is about the option the child picked */
    if (SPL[id]) return j && j.kind === "g" ? tr("mSplitG", { g: j.g, r: ratioS(r) }) : tr("mSplitN", { n: j ? j.n : 0, e: sumE(r) });
    if (id === "lay") return tr("mLay", { a: r.terms[0], b: r.terms[1] });
    if (id === "pickSum") return ch === "₹" + r.t ? tr("mSumT", { v: r.t }) : tr("mSumO", { v: wrongSum(r) - r.t });
    if (id === "pickPv") return ch === "₹" + frS(r.t, r.terms[0]) ? tr("mPvA", { t: r.t, a: r.terms[0] }) : tr("mPvR", { a: Math.floor(r.t / s), s: s, t: r.t });
    if (id === "pickFrac") return ch === "₹" + r.t / 2 ? tr("mFracH", { v: r.t / 2 }) : tr("mFracS", { b: r.terms[1] });
    if (id === "pv") return tr(r.given ? "mPv" : "mPvT", { a: j ? j.a : "" });
    if (id === "total") return tr("mTotal", { a: j ? j.a : "" });
    return tr("mShare", { a: j ? j.a : "" });
  },
  hints: function (r, id) {
    var s = sumT(r), p = pvOf(r), h = r.t / 2, c = cumD(r).join(", ");
    if (SPL[id]) return [tr("hP1", { r: ratioS(r) }), tr("hP2"), tr("hS3", { c: c })];
    if (id === "pv" && r.given) return [tr("hV1", { a: r.terms[0] }), tr("hV2", { s: r.given, a: r.terms[0] }), tr("hV3", { s: r.given, a: r.terms[0] })];
    if (id === "pv" || id === "pickPv") return [tr("hO1"), tr(id === "pv" ? "hS2" : "hF2"), tr("hV2", { s: r.t, a: s })];
    if (SHR.indexOf(id) >= 0) { var a = r.terms[shIdx(r, id)]; return [tr("hU1"), tr("hT3", { a: a }), tr("hO2", { s: a, p: p })]; }
    if (id === "lay") return [tr("hL1"), tr("hL2", { a: r.terms[0] }), tr("hL3", { b: r.terms[1] })];
    if (id === "pickSum") return [tr("hM1"), tr("hM2", { a: r.terms[0], h: fmt(h) }), tr("hM3", { b: r.terms[1], h: fmt(h) })];
    if (id === "pickFrac") return [tr("hU1"), tr("hT3", { a: r.terms[0] }), tr("hF3", { a: r.terms[0], p: p })];
    return [tr("hO1"), tr("hO2", { s: s, p: p }), tr("hO3", { s: s })];
  },
  onStep: function (r, id, w) { w.typed = ""; w.mark = false; },   /* a new step starts with an empty keypad */
  onHint: function (r, id, w, rung) { if (rung === 2 && SPL[id]) w.mark = true; },   /* the third rung marks where the dividers belong */
  working: function (r) {
    var s = sumT(r), p = pvOf(r), k = r.terms.length, sh = r.terms.map(function (t, i) { return shOf(r, i); }), L = [];
    if (r.wrong) { var h = r.t / 2, n = r.terms[0] + r.terms[1]; return [tr("wLay1", { t: r.t, h: fmt(h) }), tr("wLay2", { n: n, h: fmt(h), v: n * h }), tr("wLay3", { v: n * h, t: r.t })]; }
    if (r.given) return [tr("wParts", { e: sumE(r), s: s }), tr("wRev1", { s: r.given, a: r.terms[0], p: p }), tr("wTot", { n: s, p: p, t: r.t })];
    L.push(tr("wParts", { e: sumE(r), s: s }), tr("wOne", { t: r.t, s: s, p: p }));
    if (k === 2) r.terms.forEach(function (t, i) { L.push(tr("wSh", { i: i + 1, a: t, p: p, v: sh[i] })); }); else L.push(tr("wShs", { v: sh.join(", ") }));
    L.push(tr("wAdd", { e: sh.join(" + "), t: r.t }));
    return L;
  },
  /* the doc's leak probe: what must not be on screen at the START of this step (pick steps show their options by design) */
  secrets: function (r, id) {
    if (r.wrong || id.indexOf("pick") === 0) return [];
    var o = [];
    if (!pvKnown(r)) o.push(pvOf(r));
    r.terms.forEach(function (t, i) { if (!shKnown(r, i)) o.push(shOf(r, i)); });
    if (r.given) o.push(String(r.t));
    if (SPL[id]) o.push(tr("pcsN", { n: sumT(r) }));
    return o.filter(function (v, i) { return o.indexOf(v) === i && !(pvKnown(r) && v === pvOf(r)); });   /* a one-part share IS the part value the child already found */
  },
  /* every round's stored answers re-derived another way: the shares are whole multiples of one part and add back to the total */
  selfcheck: function () {
    var bad = [];
    RR.forEach(function (r, ri) {
      var s = sumT(r), tag = "round " + (ri + 1) + ": ";
      if (r.wrong) { if (wrongSum(r) !== r.t / 2 * r.terms[0] + r.t / 2 * r.terms[1] || wrongSum(r) <= r.t) bad.push(tag + "wrong-route sum"); return; }
      var part = r.given ? r.given / r.terms[0] : r.t / s;
      if (r.given && part * s !== r.t) bad.push(tag + "given share does not give the total");
      if (r.terms.reduce(function (a, t) { return a + r.t * t; }, 0) !== r.t * s) bad.push(tag + "shares do not add back");
      r.steps.forEach(function (id) {
        if (TYP[id]) { var a = tAns(r, id); if (a !== Math.round(a)) bad.push(tag + id + " is not a whole number of rupees");
          var want = id === "pv" ? part : id === "total" ? part * s : part * r.terms[shIdx(r, id)]; if (Math.abs(a - want) > 1e-9) bad.push(tag + id + " " + a + " != " + want); }
        if (id.indexOf("pick") === 0) { var pk = ENG.pick(r, id); if (pk.opts.indexOf(pk.ans) < 0 || pk.opts.some(function (o, i) { return pk.opts.indexOf(o) !== i; })) bad.push(tag + id + " options"); }
      });
      if (r.steps.indexOf("pickPv") >= 0 && pvOf(r) !== r.t / gcd(r.t, s) + "/" + s / gcd(r.t, s)) bad.push(tag + "part value fraction");
    });
    return bad;
  },
  snap: function (r, w, id) {
    var k = r.terms.length, o = { stepId: id, ratioTerms: r.terms.slice(), partCount: w.n, dividers: w.d.slice(), groups: w.n >= k ? groupsOf(w, k) : [], typed: w.typed || "", piecesLaid: (w.lay || []).length };
    if (!r.given || S.closed) o.totalRupees = r.t;
    if (!r.wrong && pvKnown(r)) o.partValue = pvOf(r);
    return o;
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    var k = r.terms.length;
    if (SPL[id]) { w.n = k; w.typed = String(k); w.d = []; for (var i = 1; i < k; i++) w.d.push(i); w.moved = true; }
    else if (id === "lay") w.lay = [0, 1, 1];
    else w.typed = String(tAns(r, id) + 1);
  },
  introArt: function (g, x, y, w, h) {
    var bx = x + 60, bwid = w - 120, by = y + h / 2 - 40, i;
    for (i = 0; i < 5; i++) el("rect", { x: bx + i * bwid / 5, y: by, width: bwid / 5, height: 80, fill: GC[i < 2 ? 0 : 1].fill, stroke: C.accentDark, "stroke-width": 4 }, g);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf(), k = r.terms.length, i, best;
    if (!SPL[id] || w.n < k) return;
    if (kind === "down" && /^d\d$/.test(name)) w.drag = +name.slice(1);
    else if (kind === "move" && w.drag >= 0) moveDiv(w, k, w.drag, Math.round((x - GD.x0) / GD.sw));
    else if (kind === "up" || kind === "cancel") {
      if (kind === "up" && !moved && name === "" && w.drag < 0 && y > GD.y - 40 && y < GD.y + GD.h + 40) {   /* a tap on a cut moves the nearest divider there */
        var p = Math.round((x - GD.x0) / GD.sw); best = 0;
        for (i = 1; i < k - 1; i++) if (Math.abs(w.d[i] - p) < Math.abs(w.d[best] - p)) best = i;
        moveDiv(w, k, best, p);
      }
      w.drag = -1;
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), k = r.terms.length, oy = Math.max(0, Math.round((bh - 464) * 0.35));
    if (r.wrong) { layScene(g, bw, bh, r, w, id, oy); return; }
    var eh = Math.round(Math.min(48, Math.max(0, (bh - 464) * 0.45))), x0 = 56, wd = bw - 112, y = 76 + oy, h = 72 + eh, rev = !!r.given, closed = S.closed, bot = bh - 142;   /* a roomier board gets a taller bar and more air under it */
    var spl = !!SPL[id], typed = !!TYP[id], keys = (spl || typed) && !closed, grouped = w.n >= k, gs = grouped ? groupsOf(w, k) : null, okG = grouped && sameArr(gs, r.terms), sw = wd / w.n, acc;
    var fig = grp(g, { "data-fig": "1" });
    txt(g, tr("total", { v: rev && !closed ? "?" : r.t }), x0, 62 + oy, { size: "label", maxw: wd * 0.5 - 8, sizes: ["label", "micro"] });
    txt(g, tr("ratioIs", { r: ratioS(r) }), x0 + wd, 62 + oy, { size: "label", anchor: "end", maxw: wd * 0.5 - 8, sizes: ["label", "micro"] });
    /* after the cut step the groups are fixed: a share is written inside its group once it is known (given, or the child's own checked answer) */
    var vals = okG && !spl ? r.terms.map(function (t, i) { return shKnown(r, i) ? "₹" + shOf(r, i) : null; }) : null;
    barDraw(fig, x0, wd, y, h, r, w, gs, vals);
    if (w.mark && spl && w.n === sumT(r)) cumD(r).forEach(function (c) { var mx = x0 + c * sw; el("line", { x1: mx, y1: y - 14, x2: mx, y2: y + h + 14, stroke: C.purple, "stroke-width": 6, "stroke-dasharray": "3 11", "stroke-linecap": "round" }, g); });
    /* the groups: bracket and count under the bar; once the cut is checked, the part or group being asked about is ringed (never while cutting: a ring would say the grouping is right) */
    if (gs) {
      acc = 0;
      gs.forEach(function (c, gi) {
        var xa = x0 + acc * sw + 6, xb = x0 + (acc + c) * sw - 6, yb = y + h + 20, lbl = pcsL(c);
        el("path", { d: "M" + xa + " " + (yb - 10) + " V" + yb + " H" + xb + " V" + (yb - 10), fill: "none", stroke: GC[gi].stroke, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, fig);
        if (measure(lbl, T.micro) > xb - xa) lbl = String(c);
        txt(fig, lbl, (xa + xb) / 2, yb + 38, { size: "micro", anchor: "middle", fill: GC[gi].ink });
        var ring = !spl && !closed && okG && ((SHR.indexOf(id) >= 0 && gi === shIdx(r, id)) || (rev && gi === 0) || (id === "pickFrac" && gi === 0));
        if (ring) el("rect", { x: xa - 6, y: y - 8, width: xb - xa + 12, height: h + 16, rx: 10, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "12 9" }, fig);
        acc += c;
      });
    }
    if (!rev && !closed && (id === "pv" || id === "pickPv")) el("rect", { x: x0 - 4, y: y - 8, width: sw + 8, height: h + 16, rx: 10, fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-dasharray": "12 9" }, fig);   /* ONE part, ringed */
    /* the line under the groups: what is known so far, never what is being asked */
    var ly = y + h + 116, lw = keys ? wd - 600 : wd, line = null;
    if (spl && w.n < k) line = tr("needMore");
    else if (pvKnown(r)) line = tr("onePart", { p: pvOf(r) });
    else if (rev && spl) line = tr("onePart", { p: "?" });
    if (line) txt(g, line, x0, ly, { size: "label", fill: spl && w.n < k ? C.inkSoft : C.accentDark, maxw: lw, sizes: ["label", "micro"] });
    if (keys) {
      var lab = tr(spl ? "lblCut" : id === "first" ? "lblFirst" : id === "second" ? "laySecond" : id === "mid" ? "lblMid" : id === "pv" ? "lblPv" : "lblTotal");
      readout(g, x0 + wd - 580, ly - 44, 580, lab, spl ? (w.typed || "?") : "₹" + (w.typed || "?"), !!w.typed);
      keyRow(g, bot);
    }
    if (closed) txt(g, (rev ? [r.given, shOf(r, 1)] : r.terms.map(function (t, i) { return shOf(r, i); })).join(" + ") + " = " + r.t, x0, ly + 84, { size: "label", fill: C.ink, maxw: wd, sizes: ["label", "micro"] });
    if (spl && grouped && !closed) divHandles(g, r, w);   /* the handles go LAST, so nothing drawn later can sit on top of them */
  },
  geo: function () { var w = S.w; return { x0: GD.x0, sw: GD.sw, y: GD.y, h: GD.h, n: w.n, d: (w.d || []).slice(), knobY: GD.y + GD.h - 21, typed: w.typed, lay: (w.lay || []).length }; },
  pillKeys: {
    saySplit: 0, sayType: 0, sayLay: 0, sayPick: 0,
    rSplit: { s: 11, r: "1 : 2 : 3" }, rShare: { e: "180 + 360 + 540", t: 1080 }, rShareP: { a: 3, p: 240, v: 720 }, rLay: 0, rSum: { x: 3000, t: 1200 }, rFrac: 0, rPv: { p: "1000/7" }, rTotal: { s: 11, p: 160, t: 1760 },
    mPick: 0, mSplitN: { n: 24, e: "1 + 2 + 3" }, mSplitG: { g: "1 : 1 : 4", r: "1 : 2 : 3" }, mShare: { a: 10000 }, mPv: { a: 10000 }, mPvT: { a: 10000 }, mPvA: { t: 1000, a: 3 }, mPvR: { a: 142, s: 7, t: 1000 },
    mTotal: { a: 10000 }, mLay: { a: 2, b: 3 }, mSumT: { v: 1200 }, mSumO: { v: 1800 }, mFracH: { v: 500 }, mFracS: { b: 4 },
    aSplit: { s: 11, r: "1 : 2 : 3" }, aNum: { a: 10000 }, aLay: 0, aPick: 0,
    hP1: { r: "1 : 2 : 3" }, hP2: 0, hS2: 0, hS3: { c: "1, 3" }, hU1: 0, hT3: { a: 4 }, hL1: 0, hL2: { a: 2 }, hL3: { b: 3 },
    hM1: 0, hM2: { a: 2, h: 600 }, hM3: { b: 3, h: 600 }, hF2: 0, hF3: { a: 3, p: "1000/7" }, hV1: { a: 4 }, hV2: { s: 1000, a: 7 }, hV3: { s: 640, a: 4 }, hO1: 0, hO2: { s: 11, p: 160 }, hO3: { s: 11 }
  }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "ratio_sharer" });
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
