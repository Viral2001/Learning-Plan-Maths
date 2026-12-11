// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch7_viral_newtools/class8_ch7_ratio_mixer.html ("Ratio Mixer", M2.S11.T11.C54.2D1; the HTML's own id was class8_ch7_ratio_mixer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S11.T11.C54.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Ratio Mixer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Ratio Mixer"></svg>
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
/* Ratio Mixer · M2.S11.T11.C54.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 7 Proportional Reasoning.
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
var TOOL_ID = "M2.S11.T11.C54.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Ratio Mixer
// KEY: ratio_mixer
// PICS: hero_mixer

/* NCERT Ganita Prakash Grade 8 ch 7 (Proportional Reasoning), slot M2.S11.T11.C54.2D1.
   Learning object: a mixture is fixed by the RATIO of its parts, not by its size. Two glasses of unit blocks (concentrate | water) sit under a "taste bar":
   the colour of each glass comes from the REDUCED ratio only, so equal ratios give byte-identical colours. Adding the same amount to both parts moves the
   colour, multiplying both parts by one number never does. Equality is always tested by exact integer cross multiplication, never by colour.
   Educator feedback 2026-11-23: no verdict (pill, merged bar, =/≠ badge, green/red chips) before the child answers; each step's "why" shows only after the
   pick it explains; "swatch" -> "colour"; the child sets glass B by dragging its stacks (no +/- steppers); Compare / Simplest get a first-time guide. */
Object.assign(STR, {
  title: ["Ratio Mixer", "अनुपात मिक्सर", "ગુણોત્તર મિક્સર"],
  blurb: ["Mix glasses. Does a bigger glass taste the same?", "गिलास मिलाओ। क्या बड़े गिलास का स्वाद वही रहता है?", "ગ્લાસ ભેળવો. મોટા ગ્લાસનો સ્વાદ સરખો રહે?"],
  finishTitle: ["Mixtures made by ratio", "अनुपात से बने मिश्रण", "ગુણોત્તરથી બનેલાં મિશ્રણ"],
  conc: ["Concentrate", "सांद्र", "સાંદ્ર"], water: ["Water", "पानी", "પાણી"],
  glassBw: ["Glass B", "गिलास B", "ગ્લાસ B"], guessW: ["Your guess", "तुम्हारा अंदाज़ा", "તમારો અંદાજ"],
  bSame: ["Same taste", "एक-सा स्वाद", "સરખો સ્વાદ"], bDiff: ["Different taste", "अलग स्वाद", "અલગ સ્વાદ"],
  bAdd: ["+1 to both parts", "दोनों भागों में +1", "બંને ભાગમાં +1"],
  bCmp: ["Compare", "तुलना", "સરખામણી"], bSimp: ["Simplest", "सरलतम", "સાદું રૂપ"], inAll: ["{n} in all", "कुल {n}", "કુલ {n}"], qmark: ["?", "?", "?"],
  tPredict: ["One spoon of each goes into glass B. Does B taste like A?", "B में दोनों की एक-एक चम्मच डालें। क्या B का स्वाद A जैसा रहेगा?", "B માં બંનેની એક-એક ચમચી નાખો. શું B નો સ્વાદ A જેવો રહેશે?"],
  tAdd1: ["Press +1 to both parts of glass B.", "गिलास B के दोनों भागों में +1 करें।", "ગ્લાસ B ના બંને ભાગમાં +1 કરો."],
  tAdd2: ["Glass B is {c} : {w}. Press +1 to both parts twice.", "गिलास B है {c} : {w}। दोनों भागों में दो बार +1 करें।", "ગ્લાસ B છે {c} : {w}. બંને ભાગમાં બે વાર +1 કરો."],
  tMult: ["Multiply both parts of glass B. Watch the colour.", "गिलास B के दोनों भागों को गुणा करें। रंग देखो।", "ગ્લાસ B ના બંને ભાગને ગુણો. રંગ જુઓ."],
  tBuild: ["Make B taste like A, with {c} concentrate blocks.", "B का स्वाद A जैसा बनाओ, {c} सांद्र ब्लॉक से।", "B નો સ્વાદ A જેવો બનાવો, {c} સાંદ્ર બ્લોકથી."],
  tBuildTot: ["Make B taste like A, with {t} blocks in all.", "B का स्वाद A जैसा बनाओ, कुल {t} ब्लॉक से।", "B નો સ્વાદ A જેવો બનાવો, કુલ {t} બ્લોકથી."],
  tZero: ["Make plain water: 0 concentrate. Then take away all the water.", "सादा पानी बनाओ: 0 सांद्र। फिर सारा पानी हटाओ।", "સાદું પાણી બનાવો: 0 સાંદ્ર. પછી બધું પાણી કાઢો."],
  tNum: ["B has {t} blocks and tastes like A. How many concentrate?", "B में कुल {t} ब्लॉक हैं, स्वाद A जैसा है। सांद्र कितने?", "B માં કુલ {t} બ્લોક છે, સ્વાદ A જેવો છે. સાંદ્ર કેટલા?"],
  pWhy: ["Both parts grew by 1. Why does B taste different?", "दोनों भाग 1 बढ़े। B का स्वाद अलग क्यों है?", "બંને ભાગ 1 વધ્યા. B નો સ્વાદ અલગ કેમ છે?"],
  pBig: ["B is a bigger glass now. Do A and B taste the same?", "B अब बड़ा गिलास है। क्या A और B का स्वाद एक-सा है?", "B હવે મોટો ગ્લાસ છે. A અને B નો સ્વાદ સરખો છે?"],
  pOp: ["You made B match A. What did you do to both parts?", "तुमने B को A जैसा बनाया। दोनों भागों के साथ क्या किया?", "તમે B ને A જેવો બનાવ્યો. બંને ભાગ સાથે શું કર્યું?"],
  pEq: ["When does adding 1 to both parts keep the taste?", "दोनों भागों में 1 जोड़ने पर स्वाद कब वही रहता है?", "બંને ભાગમાં 1 ઉમેરતાં સ્વાદ ક્યારે સરખો રહે?"],
  pNo: ["Which glass can the mixer not show?", "मिक्सर कौन-सा गिलास नहीं दिखा सकता?", "મિક્સર કયો ગ્લાસ બતાવી શકતું નથી?"],
  oRatio: ["The ratio changed", "अनुपात बदल गया", "ગુણોત્તર બદલાયો"], oGap: ["The gap changed", "अंतर बदल गया", "તફાવત બદલાયો"], oBigger: ["B is bigger", "B बड़ा है", "B મોટો છે"],
  oSame: ["Same taste", "एक-सा स्वाद", "સરખો સ્વાદ"], oStrong: ["B is stronger", "B ज़्यादा गाढ़ा", "B વધુ ગાઢો"], oWeak: ["B is weaker", "B ज़्यादा हल्का", "B વધુ હળવો"],
  oMul: ["Multiplied by {n}", "{n} से गुणा किया", "{n} થી ગુણ્યા"], oAdd: ["Added {n} to each", "हर भाग में {n} जोड़ा", "દરેકમાં {n} ઉમેર્યા"],
  oEqual: ["Parts are equal", "भाग बराबर हों", "ભાગ સરખા હોય"], oAlways: ["Always", "हमेशा", "હંમેશા"], oNever: ["Never", "कभी नहीं", "ક્યારેય નહીં"], oRat: ["{c} : {w}", "{c} : {w}", "{c} : {w}"],
  sayPredict: ["Choose your guess, then press Check.", "अपना अंदाज़ा चुनो, फिर जाँचें दबाओ।", "તમારો અંદાજ પસંદ કરો, પછી તપાસો દબાવો."],
  sayAdd: ["Press the +1 button and watch the colours.", "+1 बटन दबाओ और रंग देखो।", "+1 બટન દબાવો અને રંગ જુઓ."],
  sayMult: ["Press a × button to multiply both parts.", "× बटन दबाकर दोनों भाग गुणा करो।", "× બટન દબાવી બંને ભાગ ગુણો."],
  sayBuild: ["Drag B's stacks until the colours match.", "B के ढेर खींचो, जब तक रंग मिलें।", "B ના ઢગલા ખેંચો, રંગ મળે ત્યાં સુધી."],
  sayZero: ["Make 0 concentrate, then remove all water.", "0 सांद्र करो, फिर सारा पानी हटाओ।", "0 સાંદ્ર કરો, પછી બધું પાણી કાઢો."],
  sayNum: ["Type the number, then press Check.", "संख्या लिखो, फिर जाँचें दबाओ।", "સંખ્યા લખો, પછી તપાસો દબાવો."],
  sayPick: ["Look at the glasses. Pick an answer.", "गिलास देखो। उत्तर चुनो।", "ગ્લાસ જુઓ. જવાબ પસંદ કરો."],
  mNow: ["B is {c} : {w}.", "B है {c} : {w}।", "B છે {c} : {w}."],
  mWater: ["B is {c} : {w}. Plain water.", "B है {c} : {w}। सादा पानी।", "B છે {c} : {w}. સાદું પાણી."],
  mNoWater: ["No water, no mixture to show.", "पानी नहीं तो मिश्रण नहीं।", "પાણી નહીં તો મિશ્રણ નહીં."],
  mFull: ["A part holds {n} blocks at most.", "एक भाग में अधिकतम {n} ब्लॉक।", "એક ભાગમાં વધુમાં વધુ {n} બ્લોક."],
  rPredict: ["Guess saved. Now test it.", "अंदाज़ा सहेजा। अब जाँचो।", "અંદાજ સાચવ્યો. હવે ચકાસો."],
  rAdd: ["Gap is still {g}, but the ratio changed.", "अंतर अब भी {g}, पर अनुपात बदला।", "તફાવત હજી {g}, પણ ગુણોત્તર બદલાયો."],
  rMult: ["Bigger glass, same colour. Nice!", "बड़ा गिलास, वही रंग। बढ़िया!", "મોટો ગ્લાસ, એ જ રંગ. સરસ!"],
  rBuild: ["B matches A! Same ratio, same taste.", "B, A से मिल गया! वही अनुपात।", "B, A સાથે મળ્યો! એ જ ગુણોત્તર."],
  rBuildTot: ["{t} blocks, and B tastes like A!", "{t} ब्लॉक, और B का स्वाद A जैसा!", "{t} બ્લોક, અને B નો સ્વાદ A જેવો!"],
  rEq: ["Equal parts stay equal, so taste holds.", "बराबर भाग बराबर रहते हैं।", "સરખા ભાગ સરખા રહે છે."],
  rZero: ["Plain water is allowed. No water is not.", "सादा पानी चलेगा। बिना पानी नहीं।", "સાદું પાણી ચાલે. પાણી વિના નહીં."],
  rDone: ["Done! Now look and answer.", "हो गया! अब देखो और उत्तर दो।", "થઈ ગયું! હવે જુઓ અને જવાબ આપો."],
  rPick3: ["Right! Both parts times {n}.", "सही! दोनों भाग {n} गुना।", "સાચું! બંને ભાગ {n} ગણા."],
  rNum: ["Yes! {c} concentrate and {w} water.", "हाँ! {c} सांद्र और {w} पानी।", "હા! {c} સાંદ્ર અને {w} પાણી."],
  missPick: ["Look at the colours again.", "रंगों को फिर देखो।", "રંગ ફરી જુઓ."],
  missConc: ["Use exactly {c} concentrate blocks.", "ठीक {c} सांद्र ब्लॉक लो।", "બરાબર {c} સાંદ્ર બ્લોક લો."],
  missTot: ["B holds {t} blocks. Need {n} in all.", "B में {t} ब्लॉक हैं। कुल {n} चाहिए।", "B માં {t} બ્લોક છે. કુલ {n} જોઈએ."],
  missRatio: ["The colours differ. Check the ratio again.", "रंग अलग हैं। अनुपात फिर देखो।", "રંગ અલગ છે. ગુણોત્તર ફરી જુઓ."],
  missNum: ["Not yet. Split {t} in the ratio.", "अभी नहीं। {t} को अनुपात में बाँटो।", "હજી નહીં. {t} ને ગુણોત્તરમાં વહેંચો."],
  mi1a: ["Size is not taste. Look at the colours.", "माप स्वाद नहीं है। रंग देखो।", "માપ સ્વાદ નથી. રંગ જુઓ."],
  mi1c: ["Look at the gap marks on both glasses.", "दोनों गिलासों के अंतर के निशान देखो।", "બંને ગ્લાસનાં તફાવતનાં નિશાન જુઓ."],
  mi3b: ["Adding {n} would make the water {w}.", "{n} जोड़ने पर पानी {w} होता।", "{n} ઉમેરતાં પાણી {w} થાત."],
  mi3c: ["Times {n} gives {c} concentrate, not {t}.", "{n} गुना से सांद्र {c} होता, {t} नहीं।", "{n} ગણાથી સાંદ્ર {c} થાત, {t} નહીં."],
  mi4a: ["Always? Recall 2 : 3 in round 1.", "हमेशा? पहले दौर का 2 : 3 याद करो।", "હંમેશા? પહેલા રાઉન્ડનો 2 : 3 યાદ કરો."],
  mi4b: ["Never? Look at the colours of A and B now.", "कभी नहीं? अब A और B के रंग देखो।", "ક્યારેય નહીં? હવે A અને B ના રંગ જુઓ."],
  mi5b: ["Think of the glass with 0 concentrate.", "0 सांद्र वाला गिलास याद करो।", "0 સાંદ્રવાળો ગ્લાસ યાદ કરો."],
  mi5c: ["2 : 3 is on the board right now.", "2 : 3 तो अभी बोर्ड पर है।", "2 : 3 તો અત્યારે બોર્ડ પર છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansBuild: ["B is now {c} : {w}, the same as A.", "B अब {c} : {w} है, A जैसा।", "B હવે {c} : {w} છે, A જેવો."],
  ansNum: ["The answer is {n}.", "उत्तर {n} है।", "જવાબ {n} છે."],
  hP1: ["Picture one more block in each part of B.", "B के हर भाग में एक और ब्लॉक सोचो।", "B ના દરેક ભાગમાં એક વધુ બ્લોક વિચારો."],
  hP2: ["Is {c} : {w} as strong as {x} : {y}?", "क्या {c} : {w} उतना गाढ़ा है जितना {x} : {y}?", "શું {c} : {w} એટલો ગાઢો છે જેટલો {x} : {y}?"],
  hP3: ["Just guess. The next step tests it.", "बस अंदाज़ा लगाओ। अगला कदम जाँचेगा।", "બસ અંદાજ કરો. આગળનું પગલું ચકાસશે."],
  hA1: ["Press +1. One block joins each part.", "+1 दबाओ। हर भाग में एक ब्लॉक जुड़ेगा।", "+1 દબાવો. દરેક ભાગમાં એક બ્લોક ઉમેરાશે."],
  hA3: ["Press +1 once, then press Check.", "+1 एक बार दबाओ, फिर जाँचें दबाओ।", "+1 એક વાર દબાવો, પછી તપાસો દબાવો."],
  hE1: ["Remember the 2 : 3 glass in round 1.", "पहले दौर का 2 : 3 गिलास याद करो।", "પહેલા રાઉન્ડનો 2 : 3 ગ્લાસ યાદ કરો."],
  hE4: ["Press +1 two times, then press Check.", "+1 दो बार दबाओ, फिर जाँचें दबाओ।", "+1 બે વાર દબાવો, પછી તપાસો દબાવો."],
  hM1: ["Press a × button. Both parts grow.", "× बटन दबाओ। दोनों भाग बढ़ेंगे।", "× બટન દબાવો. બંને ભાગ વધશે."],
  hM2: ["Watch the colour of B as it grows.", "B बढ़ते समय उसका रंग देखो।", "B વધે ત્યારે તેનો રંગ જુઓ."],
  hM3: ["Press × 2, then press Check.", "× 2 दबाओ, फिर जाँचें दबाओ।", "× 2 દબાવો, પછી તપાસો દબાવો."],
  hB1: ["Concentrate: {a} became {c}. How many times?", "सांद्र {a} से {c} हुआ। कितने गुना?", "સાંદ્ર {a} થી {c} થયો. કેટલા ગણો?"],
  hB2: ["Make the water that many times bigger too.", "पानी को भी उतने ही गुना बड़ा करो।", "પાણીને પણ એટલા જ ગણું મોટું કરો."],
  hB3: ["Press Compare to check the cross products.", "आड़े गुणनफल जाँचने को तुलना दबाओ।", "આડા ગુણાકાર ચકાસવા સરખામણી દબાવો."],
  hT1: ["{a} + {b} = {s} equal parts in the ratio.", "{a} + {b} = {s} बराबर भाग अनुपात में।", "{a} + {b} = {s} સરખા ભાગ ગુણોત્તરમાં."],
  hT2: ["{t} ÷ {s} = {u} blocks in each part.", "{t} ÷ {s} = {u} ब्लॉक प्रति भाग।", "{t} ÷ {s} = {u} બ્લોક દરેક ભાગમાં."],
  hT3: ["Each part is {u} blocks. Scale both numbers.", "हर भाग {u} ब्लॉक है। दोनों संख्याएँ बढ़ाओ।", "દરેક ભાગ {u} બ્લોક છે. બંને સંખ્યા વધારો."],
  hZ1: ["Drag the concentrate stack down to 0.", "सांद्र का ढेर नीचे 0 तक खींचो।", "સાંદ્રનો ઢગલો નીચે 0 સુધી ખેંચો."],
  hZ2: ["Then drag the water stack all the way down.", "फिर पानी का ढेर पूरा नीचे खींचो।", "પછી પાણીનો ઢગલો છેક નીચે ખેંચો."],
  hZ3: ["Watch what the mixer says at 1 water block.", "1 पानी ब्लॉक पर मिक्सर की बात देखो।", "1 પાણી બ્લોક પર મિક્સરની વાત જુઓ."],
  hN1: ["Add the two parts of the ratio first.", "पहले अनुपात के दोनों भाग जोड़ो।", "પહેલાં ગુણોત્તરના બંને ભાગ ઉમેરો."],
  hN2: ["Split {t} blocks into that many equal parts.", "{t} ब्लॉक को उतने बराबर भागों में बाँटो।", "{t} બ્લોકને એટલા સરખા ભાગમાં વહેંચો."],
  hN3: ["Each part is {u} blocks. Take {c} parts.", "हर भाग {u} ब्लॉक है। {c} भाग लो।", "દરેક ભાગ {u} બ્લોક છે. {c} ભાગ લો."],
  hK1: ["Look at the two colours.", "दोनों रंगों को देखो।", "બંને રંગ જુઓ."],
  hK2: ["Compare the ratios, not the sizes.", "आकार नहीं, अनुपात की तुलना करो।", "માપ નહીં, ગુણોત્તર સરખાવો."],
  hQ1b: ["Did the gap between the parts change?", "क्या भागों के बीच का अंतर बदला?", "શું ભાગો વચ્ચેનો તફાવત બદલાયો?"],
  hQ1c: ["Cross multiply {a} : {b} and {c} : {d}.", "{a} : {b} और {c} : {d} का आड़ा गुणा करो।", "{a} : {b} અને {c} : {d} નો આડો ગુણાકાર કરો."],
  hQ2c: ["Write {c} : {w} in simplest form.", "{c} : {w} को सरलतम रूप में लिखो।", "{c} : {w} ને સાદા રૂપમાં લખો."],
  hQ3a: ["{a} : {b} became {c} : {w}. How?", "{a} : {b} से {c} : {w} बना। कैसे?", "{a} : {b} માંથી {c} : {w} બન્યો. કેવી રીતે?"],
  hQ3b: ["Was that adding or multiplying?", "यह जोड़ना था या गुणा करना?", "એ ઉમેરવું હતું કે ગુણવું?"],
  hQ3c: ["Is {c} ÷ {a} the same as {w} ÷ {b}?", "क्या {c} ÷ {a} और {w} ÷ {b} बराबर हैं?", "શું {c} ÷ {a} અને {w} ÷ {b} સરખા છે?"],
  hQ4c: ["What is alike in {a} : {a} and {c} : {w}?", "{a} : {a} और {c} : {w} में क्या एक-सा है?", "{a} : {a} અને {c} : {w} માં શું સરખું છે?"],
  hQ5a: ["Think back to the last step.", "पिछला कदम याद करो।", "છેલ્લું પગલું યાદ કરો."],
  hQ5b: ["Which glass did the mixer refuse?", "मिक्सर ने कौन-सा गिलास मना किया?", "મિક્સરે કયા ગ્લાસની ના પાડી?"],
  hQ5c: ["Can a mixture have 0 water?", "क्या मिश्रण में 0 पानी हो सकता है?", "શું મિશ્રણમાં 0 પાણી હોઈ શકે?"],
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Dark blocks are concentrate. Light blocks are water.", "गहरे ब्लॉक सांद्र हैं। हल्के ब्लॉक पानी हैं।", "ઘેરા બ્લોક સાંદ્ર છે. આછા બ્લોક પાણી છે."],
  g2: ["The colour bar shows how each glass tastes.", "रंग की पट्टी हर गिलास का स्वाद दिखाती है।", "રંગની પટ્ટી દરેક ગ્લાસનો સ્વાદ બતાવે છે."],
  g3: ["Drag a stack in glass B up or down.", "गिलास B का ढेर ऊपर या नीचे खींचो।", "ગ્લાસ B નો ઢગલો ઉપર કે નીચે ખેંચો."],
  g4: ["Compare shows the two cross products. Equal means same taste.", "तुलना दोनों आड़े गुणनफल दिखाती है। बराबर हों तो स्वाद एक-सा।", "સરખામણી બંને આડા ગુણાકાર બતાવે છે. સરખા હોય તો સ્વાદ સરખો."],
  g5: ["Simplest writes each ratio in simplest form, like 4 : 10 = 2 : 5.", "सरलतम हर अनुपात को सरलतम रूप में लिखता है, जैसे 4 : 10 = 2 : 5।", "સાદું રૂપ દરેક ગુણોત્તરને સાદા રૂપમાં લખે છે, જેમ કે 4 : 10 = 2 : 5."],
  w11: ["{a} : {b} plus one each is {c} : {d}.", "{a} : {b} में हर भाग +1 करने पर {c} : {d}।", "{a} : {b} માં દરેકમાં +1 કરતાં {c} : {d}."],
  w12: ["Cross multiply: {a} × {d} = {p}, {b} × {c} = {q}.", "आड़ा गुणा: {a} × {d} = {p}, {b} × {c} = {q}।", "આડા ગુણાકાર: {a} × {d} = {p}, {b} × {c} = {q}."],
  w13: ["{p} and {q} differ, so the taste changed.", "{p} और {q} अलग हैं, इसलिए स्वाद बदला।", "{p} અને {q} અલગ છે, તેથી સ્વાદ બદલાયો."],
  w21: ["Both parts times the same number.", "दोनों भाग एक ही संख्या से गुणा।", "બંને ભાગ એક જ સંખ્યાથી ગુણ્યા."],
  w22: ["Each part keeps its share of the glass.", "हर भाग का हिस्सा गिलास में वही रहता है।", "દરેક ભાગનો હિસ્સો ગ્લાસમાં એ જ રહે છે."],
  w23: ["So the colour does not change.", "इसलिए रंग नहीं बदलता।", "તેથી રંગ બદલાતો નથી."],
  w31: ["Concentrate: {a} × {f} = {c}. The factor is {f}.", "सांद्र: {a} × {f} = {c}। गुणनखंड {f} है।", "સાંદ્ર: {a} × {f} = {c}. ગુણક {f} છે."],
  w32: ["Water: {b} × {f} = {w}.", "पानी: {b} × {f} = {w}।", "પાણી: {b} × {f} = {w}."],
  w33: ["Cross: {a} × {w} = {p} and {b} × {c} = {p}.", "आड़ा: {a} × {w} = {p} और {b} × {c} = {p}।", "આડા: {a} × {w} = {p} અને {b} × {c} = {p}."],
  w41: ["Equal parts: add 1 to both, still equal.", "बराबर भाग: दोनों में 1 जोड़ो, फिर भी बराबर।", "સરખા ભાગ: બંનેમાં 1 ઉમેરો, તોય સરખા."],
  w42: ["{a} : {a} and {b} : {b} are both 1 : 1.", "{a} : {a} और {b} : {b} दोनों 1 : 1 हैं।", "{a} : {a} અને {b} : {b} બંને 1 : 1 છે."],
  w43: ["Unequal parts, like 2 : 3, do change.", "असमान भाग, जैसे 2 : 3, बदल जाते हैं।", "અસમાન ભાગ, જેમ કે 2 : 3, બદલાય છે."],
  w51: ["0 : 4 reduces to 0 : 1, plain water.", "0 : 4 घटकर 0 : 1 है, सादा पानी।", "0 : 4 ઘટીને 0 : 1 છે, સાદું પાણી."],
  w52: ["3 : 0 needs water as a multiplier.", "3 : 0 में पानी को गुणक बनाना पड़ता है।", "3 : 0 માં પાણીને ગુણક બનાવવું પડે છે."],
  w53: ["Anything times 0 is 0: no mixture.", "कुछ × 0 = 0: कोई मिश्रण नहीं।", "કંઈપણ × 0 = 0: કોઈ મિશ્રણ નહીં."],
  w61: ["{a} + {b} = {s} equal parts.", "{a} + {b} = {s} बराबर भाग।", "{a} + {b} = {s} સરખા ભાગ."],
  w62: ["{t} ÷ {s} = {u} blocks in each part.", "{t} ÷ {s} = {u} ब्लॉक प्रति भाग।", "{t} ÷ {s} = {u} બ્લોક દરેક ભાગમાં."],
  w63: ["Concentrate {a} × {u} = {c}, water {b} × {u} = {w}.", "सांद्र {a} × {u} = {c}, पानी {b} × {u} = {w}।", "સાંદ્ર {a} × {u} = {c}, પાણી {b} × {u} = {w}."]
});

/* ---- rounds. A = the reference glass [concentrate, water], B = the glass the child works [c, w], cap = most blocks in a part this round.
   pick.ok = the "why", shown only AFTER the pick; pick.miss[i] = the miss line for option i (null = the answer, or the generic missPick) ---- */
var RR = [
  { steps: ["predict", "add", "pick1"], A: [2, 3], B: [2, 3], cap: 6, gap: true, adds: 1, pick: { q: "pWhy", ai: 1, opts: [["oBigger"], ["oRatio"], ["oGap"]], ok: "rAdd", okS: { g: 1 }, miss: [["mi1a"], null, ["mi1c"]] } },
  { steps: ["mult", "pick1"], A: [2, 3], B: [2, 3], cap: 12, row2: true, pick: { q: "pBig", ai: 2, opts: [["oStrong"], ["oWeak"], ["oSame"]], ok: "rMult" } },
  { steps: ["build", "pick1"], A: [2, 3], B: [2, 3], cap: 12, row2: true, need: 6, fac: 3, pick: { q: "pOp", ai: 0, opts: [["oMul", { n: 3 }], ["oAdd", { n: 4 }], ["oMul", { n: 2 }]], ok: "rPick3", okS: { n: 3 }, miss: [null, ["mi3b", { n: 4, w: 7 }], ["mi3c", { n: 2, c: 4, t: 6 }]] } },
  { steps: ["add", "pick1"], A: [5, 5], B: [5, 5], cap: 8, adds: 2, pick: { q: "pEq", ai: 2, opts: [["oAlways"], ["oNever"], ["oEqual"]], ok: "rEq", miss: [["mi4a"], ["mi4b"], null] } },
  { steps: ["zero", "pick1"], A: [2, 3], B: [2, 3], cap: 6, pick: { q: "pNo", ai: 0, opts: [["oRat", { c: 3, w: 0 }], ["oRat", { c: 0, w: 4 }], ["oRat", { c: 2, w: 3 }]], ok: "rZero", miss: [null, ["mi5b"], ["mi5c"]] } },
  { steps: ["build", "num"], A: [2, 3], B: [2, 3], cap: 12, row2: true, tot: 20, num: { A: [3, 5], tot: 16, ans: 6 } }
];
var MX = { c: "#4A4DC9", cd: "#2F32A0", w: "#8FD0F0", wd: "#1B6F99", wst: "#4F9CC4" };
function mxRed(c, w) { var g = gcd(c, w) || 1; return [c / g, w / g]; }
function mxSame(a, b) { return a[0] * b[1] === a[1] * b[0]; }   /* exact integer cross multiplication, never the colour */
function mxCol(p) { var r = mxRed(p[0], p[1]), f = r[0] / (r[0] + r[1]); return "hsl(" + (195 + 160 * f).toFixed(1) + ",72%," + (92 - 62 * f).toFixed(1) + "%)"; }   /* from the REDUCED ratio only */
function mxA(r, id) { return id === "num" ? r.num.A : r.A; }
function mxSol(r) {   /* the glass B the "build" step wants */
  if (r.need) return [r.need, r.A[1] * r.need / r.A[0]];
  var u = r.tot / (r.A[0] + r.A[1]); return [r.A[0] * u, r.A[1] * u];
}
function mxLive() { var b = S.w.b; say(tr(b[0] === 0 ? "mWater" : "mNow", { c: b[0], w: b[1] }), "info"); }   /* the child's own glass only: never a same/different verdict before Check */
function mxSetTo(ci, nv) {   /* a drag / tap on a stack of glass B sets that part to nv blocks */
  var w = S.w, r = roundOf(); nv = clampN(nv, 0, r.cap) + 0;   /* + 0: never a -0 from the ceil */
  if (ci === 1 && nv < 1) {   /* no water = no mixture: refused (once per press), not a lost try - the zero round needs the child to find this */
    if (!w.refusing) { w.refusing = true; w.refused = true; sfx.miss(); say(tr("mNoWater"), "info"); }
    nv = 1;
  }
  if (nv === w.b[ci]) return;
  var up = nv > w.b[ci]; w.b[ci] = nv; w.touched = true; w.fx = { ci: ci, up: up, at: now() }; if (w.b[0] === 0) w.plain = true;
  tween(240); sfx.tick(); if (!w.refusing || ci === 0) mxLive(); ev("value_changed", { concentrate: w.b[0], water: w.b[1] });
}
function mxAddBoth() {
  var w = S.w, r = roundOf();
  if (w.b[0] + 1 > r.cap || w.b[1] + 1 > r.cap) { softMiss(tr("mFull", { n: r.cap })); return; }
  w.b = [w.b[0] + 1, w.b[1] + 1]; w.adds++; w.touched = true; w.fx = { ci: 2, up: true, at: now() }; tween(240); sfx.fold(); mxLive(); ev("value_changed", { concentrate: w.b[0], water: w.b[1] });
}
function mxKMax(r, w) { return Math.floor(r.cap / Math.max(w.b[0], w.b[1], 1)); }
function mxMulBoth(k) {
  var w = S.w, r = roundOf();
  if (k > mxKMax(r, w)) { softMiss(tr("mFull", { n: r.cap })); return; }
  w.b = [w.b[0] * k, w.b[1] * k]; w.muls++; w.touched = true; w.fx = { ci: 2, up: true, at: now() }; tween(240); sfx.fold(); mxLive(); ev("value_changed", { concentrate: w.b[0], water: w.b[1] });
}
function mxReset() { var w = S.w, r = roundOf(); w.b = [r.B[0], r.B[1]]; w.adds = 0; w.muls = 0; w.touched = false; w.fx = null; sfx.tick(); say(stageSay()); }
function mxDigit(d) { var w = S.w; if (S.closed) return; if (w.entry === "0") w.entry = ""; if (w.entry.length >= 2) return; w.entry += d; sfx.tick(); }
function mxDel() { var w = S.w; if (S.closed) return; w.entry = w.entry.slice(0, -1); sfx.tick(); }

/* ---- drawing ---- */
function mxGlass(g, cx, bottom, bs, cap, p, fx, ghost) {
  var cw = 76, pd = 14, gw = 2 * cw + 3 * pd, x0 = cx - gw / 2, top = bottom - cap * bs - 12, j, d = "";
  el("rect", { x: x0, y: top, width: gw, height: bottom - top + 10, rx: 16, fill: "#fff", "fill-opacity": 0.75, stroke: ghost ? "#B8C4D4" : "#7C879B", "stroke-width": 5, "stroke-dasharray": ghost ? "12 10" : null }, g);
  for (j = 1; j < cap; j++) d += "M" + (x0 + 10) + " " + (bottom - j * bs).toFixed(1) + " h" + (gw - 20);
  el("path", { d: d, stroke: C.hair, "stroke-width": 2, fill: "none" }, g);
  if (ghost) return;
  [0, 1].forEach(function (k) {
    var n = p[k], bx = x0 + pd + k * (cw + pd), col = k ? MX.w : MX.c, st = k ? MX.wst : MX.cd, off, t;
    for (j = 0; j < n; j++) {
      off = 0;
      if (j === n - 1 && fx && fx.up && (fx.ci === k || fx.ci === 2)) { t = (now() - fx.at) / 200; if (t < 1) off = -(1 - ease(t)) * 46; }
      el("rect", { x: bx, y: bottom - (j + 1) * bs + 2 + off, width: cw, height: bs - 4, rx: 5, fill: col, stroke: st, "stroke-width": 2.5 }, g);
    }
  });
}
function mxRatio(g, cx, y, letter, c, w, simple) {
  var parts = [[letter, C.inkSoft, 24], [String(c), MX.cd, 12], [":", C.ink, 12], [String(w), MX.wd, 12]], tot = 0, x;
  if (simple) { var p = mxRed(c, w); parts.push(["=", C.ink, 12], [String(p[0]), MX.cd, 12], [":", C.ink, 12], [String(p[1]), MX.wd, 0]); } else parts[3][2] = 0;
  parts.forEach(function (q) { q[3] = measure(q[0], T.label); tot += q[3] + q[2]; });
  x = cx - tot / 2; parts.forEach(function (q) { txt(g, q[0], x, y, { size: "label", fill: q[1] }); x += q[3] + q[2]; });
}
function mxBadge(g, x, y, ok) {
  var col = ok ? C.good : C.coralDark;
  el("circle", { cx: x, cy: y, r: 30, fill: "#fff", stroke: col, "stroke-width": 5 }, g);
  el("path", { d: "M" + (x - 14) + " " + (y - 7) + " h28 M" + (x - 14) + " " + (y + 7) + " h28" + (ok ? "" : " M" + (x + 9) + " " + (y - 17) + " l-18 34"), stroke: col, "stroke-width": 5, "stroke-linecap": "round", fill: "none" }, g);
}
function mxGap(g, x, y1, y2, label) {
  var lo = Math.min(y1, y2), hi = Math.max(y1, y2);
  el("path", { d: "M" + (x - 9) + " " + lo + " h9 V" + hi + " h-9", fill: "none", stroke: C.coralDark, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  txt(g, label, x + 14, (lo + hi) / 2 + 11, { size: "label", fill: C.coralDark });
}
function mxKeypad(g, x, y) {   /* digits 1-5 / 6-9,0, then [ answer box ] [ delete ]; every key is 104 wide */
  var kw = TOUCH, gp = 8, off = S.closed, w = S.w, ry = y + 2 * (kw + gp), ew = 5 * kw + 4 * gp - kw - gp;
  [1, 2, 3, 4, 5, 6, 7, 8, 9, 0].forEach(function (d, j) {
    bbtn(g, "k:" + d, String(d), x + (j % 5) * (kw + gp), y + Math.floor(j / 5) * (kw + gp), kw, kw, String(d), function () { mxDigit(d); }, { kind: "ghost", size: "xl", disabled: off });
  });
  el("rect", { x: x, y: ry, width: ew, height: kw, rx: 26, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  if (w.entry) txt(g, w.entry, x + ew / 2, ry + kw / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
  else el("line", { x1: x + ew / 2 - 26, x2: x + ew / 2 + 26, y1: ry + kw / 2 + 18, y2: ry + kw / 2 + 18, stroke: C.hair, "stroke-width": 6, "stroke-linecap": "round" }, g);
  var dx = x + ew + gp, dl = bbtn(g, "kdel", "delete", dx, ry, kw, kw, null, mxDel, { kind: "ghost", disabled: off || !w.entry }), cx = dx + kw / 2, cy = ry + kw / 2;
  el("path", { d: "M" + (cx + 26) + " " + (cy - 18) + " h-34 l-24 18 l24 18 h34 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, dl);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 8) + " l16 16 M" + (cx + 14) + " " + (cy - 8) + " l-16 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, dl);
}
var MXG = {};   /* the geometry the last draw used (for the check scripts) */

function mxCols(cx) { return [cx - 45, cx + 45]; }   /* the centres of glass B's concentrate and water columns (mxGlass: cw 76, pd 14) */
function mxGuideBtn(g, cx, cy, key) {   /* a picture of a board button, so the guide card shows what to look for */
  var wd = Math.max(200, measure(tr(key), T.micro) + 60);
  el("rect", { x: cx - wd / 2, y: cy - 40, width: wd, height: 80, rx: 24, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  txt(g, tr(key), cx, cy + 11, { size: "micro", anchor: "middle", fill: C.accent });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { R.guideSeen.basic = 1;   /* only the Compare / Simplest guide opens by itself; the i button shows the basic one on demand */
    return { b: [r.B[0], r.B[1]], pred: null, adds: 0, muls: 0, touched: false, simple: false, cmp: false, refused: false, refusing: false, plain: false, entry: "", fx: null, drag: -1 }; },
  task: function (r, id, w) {
    if (id === "predict") return tr("tPredict");
    if (id === "add") return r.adds === 2 ? tr("tAdd2", { c: r.B[0], w: r.B[1] }) : tr("tAdd1");
    if (id === "mult") return tr("tMult");
    if (id === "build") return r.need ? tr("tBuild", { c: r.need }) : tr("tBuildTot", { t: r.tot });
    if (id === "zero") return tr("tZero");
    if (id === "num") return tr("tNum", { t: r.num.tot });
    return tr(r.pick.q);
  },
  say: function (r, id) { return id === "predict" ? tr("sayPredict") : id === "add" ? tr("sayAdd") : id === "mult" ? tr("sayMult") : id === "build" ? tr("sayBuild") : id === "zero" ? tr("sayZero") : id === "num" ? tr("sayNum") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "predict") return w.pred != null;
    if (id === "add") return w.adds >= (r.adds || 1);
    if (id === "mult") return w.muls >= 1;
    if (id === "build") return w.touched;
    if (id === "zero") return w.plain && w.refused;
    if (id === "num") return w.entry.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "build") {
      var tot = w.b[0] + w.b[1];
      if (r.need && w.b[0] !== r.need) return { kind: "conc" };
      if (r.tot && tot !== r.tot) return { kind: "tot", t: tot };
      return mxSame(r.A, w.b) ? null : { kind: "ratio" };
    }
    if (id === "num") return parseInt(w.entry, 10) === r.num.ans ? null : { kind: "num" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") { w.b = mxSol(r); w.touched = true; }
    if (id === "num") w.entry = String(r.num.ans);
  },
  pick: function (r) { var p = r.pick; return { opts: p.opts.map(function (o) { return tr(o[0], o[1]); }), ans: tr(p.opts[p.ai][0], p.opts[p.ai][1]) }; },
  truth: function (r) {
    if (r.num) { var s = mxSol(r); return s[0] + " / " + s[1] + " / " + r.num.ans; }
    var p = r.pick; return tr(p.opts[p.ai][0], p.opts[p.ai][1]);
  },
  msg: function (r, id, kind, j) {
    if (id === "predict") return tr("rPredict");
    if (id === "add" || id === "mult" || id === "zero") return tr("rDone");   /* neutral: the "why" belongs to the pick that follows, after it is answered */
    if (id === "build") {
      if (kind === "right") return r.tot ? tr("rBuildTot", { t: r.tot }) : tr("rBuild");
      if (kind === "ans") { var s = mxSol(r); return tr("ansBuild", { c: s[0], w: s[1] }); }
      return j.kind === "conc" ? tr("missConc", { c: r.need }) : j.kind === "tot" ? tr("missTot", { t: j.t, n: r.tot }) : tr("missRatio");
    }
    if (id === "num") return kind === "right" ? tr("rNum", { c: r.num.ans, w: r.num.A[1] * r.num.tot / (r.num.A[0] + r.num.A[1]) }) : kind === "ans" ? tr("ansNum", { n: r.num.ans }) : tr("missNum", { t: r.num.tot });
    if (kind === "right") return tr(r.pick.ok, r.pick.okS);
    if (kind === "ans") return tr("ansPick");
    var m = r.pick.miss && r.pick.miss[S.chosen]; return m ? tr(m[0], m[1]) : tr("missPick");   /* the line is about the option the child picked */
  },
  hints: function (r, id, w) {
    var A = r.A, b = w.b, u;
    if (id === "predict") return [tr("hP1"), tr("hP2", { c: A[0] + 1, w: A[1] + 1, x: A[0], y: A[1] }), tr("hP3")];
    if (id === "add") return [tr("hA1"), tr("hK1"), tr(r.gap ? "hA3" : "hE4")];
    if (id === "mult") return [tr("hM1"), tr("hM2"), tr("hM3")];
    if (id === "build") { if (r.need) return [tr("hB1", { a: A[0], c: r.need }), tr("hB2"), tr("hB3")]; u = r.tot / (A[0] + A[1]); return [tr("hT1", { a: A[0], b: A[1], s: A[0] + A[1] }), tr("hT2", { t: r.tot, s: A[0] + A[1], u: u }), tr("hT3", { u: u })]; }
    if (id === "zero") return [tr("hZ1"), tr("hZ2"), tr("hZ3")];
    if (id === "num") { var n = r.num; u = n.tot / (n.A[0] + n.A[1]); return [tr("hN1"), tr("hN2", { t: n.tot }), tr("hN3", { u: u, c: n.A[0] })]; }
    if (r.gap) return [tr("hK1"), tr("hQ1b"), tr("hQ1c", { a: A[0], b: A[1], c: b[0], d: b[1] })];
    if (r.need) return [tr("hQ3a", { a: A[0], b: A[1], c: b[0], w: b[1] }), tr("hQ3b"), tr("hQ3c", { a: A[0], b: A[1], c: b[0], w: b[1] })];
    if (r.adds === 2) return [tr("hE1"), tr("hK1"), tr("hQ4c", { a: A[0], c: b[0], w: b[1] })];
    if (r.steps[0] === "zero") return [tr("hQ5a"), tr("hQ5b"), tr("hQ5c")];
    return [tr("hK1"), tr("hK2"), tr("hQ2c", { c: b[0], w: b[1] })];
  },
  working: function (r) {
    var a = r.A[0], b = r.A[1], id = stepId(), c, d, f, s, u, n;
    if (r.gap) { c = a + 1; d = b + 1; return [tr("w11", { a: a, b: b, c: c, d: d }), tr("w12", { a: a, b: b, c: c, d: d, p: a * d, q: b * c }), tr("w13", { p: a * d, q: b * c })]; }
    if (r.row2 && !r.need && !r.tot) return [tr("w21"), tr("w22"), tr("w23")];
    if (r.need) { f = r.fac; return [tr("w31", { a: a, f: f, c: r.need }), tr("w32", { b: b, f: f, w: b * f }), tr("w33", { a: a, b: b, c: r.need, w: b * f, p: a * b * f })]; }
    if (r.adds === 2) return [tr("w41"), tr("w42", { a: r.B[0], b: r.B[0] + 1 }), tr("w43")];
    if (r.steps[0] === "zero") return [tr("w51"), tr("w52"), tr("w53")];
    if (id === "num") { n = r.num; s = n.A[0] + n.A[1]; u = n.tot / s; return [tr("w61", { a: n.A[0], b: n.A[1], s: s }), tr("w62", { t: n.tot, s: s, u: u }), tr("w63", { a: n.A[0], b: n.A[1], u: u, c: n.A[0] * u, w: n.A[1] * u })]; }
    s = a + b; u = r.tot / s; return [tr("w61", { a: a, b: b, s: s }), tr("w62", { t: r.tot, s: s, u: u }), tr("w63", { a: a, b: b, u: u, c: a * u, w: b * u })];
  },
  pts: function (id) { return id === "predict" ? [20, 20] : (id === "add" || id === "mult") ? [40, 20] : isPick(id) ? [40, 20] : [60, 30]; },
  snap: function (r, w, id) {   /* the verdict, the reduced ratios and the colours reach the host only once the round is checked */
    var A = mxA(r, id), o = { glassA: { concentrate: A[0], water: A[1] }, steps: r.steps };
    if (id !== "num") o.glassB = { concentrate: w.b[0], water: w.b[1], total: w.b[0] + w.b[1] };
    if (S.closed && id !== "num") { o.coloursMatch = mxSame(A, w.b); o.glassA.reduced = mxRed(A[0], A[1]); o.glassB.reduced = mxRed(w.b[0], w.b[1]); o.glassA.colour = mxCol(A); o.glassB.colour = mxCol(w.b); }
    o.prediction = w.pred == null ? null : (w.pred ? "different" : "same"); o.typed = w.entry; return o;
  },
  solve: function (r, id, w) {
    S.guide = null;
    if (id === "predict") w.pred = 1;
    if (id === "add") while (w.adds < (r.adds || 1)) { w.b = [w.b[0] + 1, w.b[1] + 1]; w.adds++; w.touched = true; }
    if (id === "mult") { if (!w.muls) { w.b = [w.b[0] * 2, w.b[1] * 2]; w.muls = 1; w.touched = true; } }
    if (id === "build") { w.b = mxSol(r); w.touched = true; }
    if (id === "zero") { w.b = [0, 4]; w.plain = true; w.refused = true; w.touched = true; }
    if (id === "num") w.entry = String(r.num.ans);
  },
  wrong: function (r, id, w) {
    S.guide = null;
    if (id === "build") { var s = mxSol(r); w.b = [s[0], s[1] - 1]; w.touched = true; }
    if (id === "num") w.entry = String(r.num.ans + 1);
  },
  secrets: function (r, id, w) {   /* what must not be on screen before the child answers THIS step */
    var p = r.pick, s, o = [];
    if (id === "predict") return o;
    if (id === "build") { s = mxSol(r); o = r.need ? [String(s[1])] : [String(s[0]), String(s[1])]; }
    if (id === "num") return [ENG.msg(r, id, "right"), ENG.msg(r, id, "ans")];   /* a bare "6" would match the footer's "Score 5 of 6" */
    if (p) { o.push(tr(p.ok, p.okS)); if (!isPick(id)) o.push(tr(p.opts[p.ai][0], p.opts[p.ai][1])); }   /* on the pick itself the answer button is allowed */
    return o;
  },
  selfcheck: function () {   /* every stored answer re-derived by exact integer arithmetic */
    var bad = [], r;
    RR.forEach(function (q, i) { if (q.pick && (q.pick.ai < 0 || q.pick.ai >= q.pick.opts.length)) bad.push("r" + (i + 1) + ": answer index"); });
    r = RR[0]; if (mxSame(r.A, [r.A[0] + 1, r.A[1] + 1]) || r.pick.opts[r.pick.ai][0] !== "oRatio" || r.pick.okS.g !== r.A[1] - r.A[0]) bad.push("r1: +1 must change 2 : 3, gap kept");
    r = RR[1]; for (var k = 2; k <= mxKMax(r, { b: r.B }); k++) if (!mxSame(r.A, [r.B[0] * k, r.B[1] * k])) bad.push("r2: x" + k + " changed the taste"); if (r.pick.opts[r.pick.ai][0] !== "oSame") bad.push("r2: answer");
    r = RR[2]; var s3 = mxSol(r); if (s3[1] % 1 || s3[0] / r.A[0] !== r.fac || s3[1] / r.A[1] !== r.fac || r.pick.opts[r.pick.ai][1].n !== r.fac) bad.push("r3: factor");
    if (r.pick.miss[1][1].w !== r.A[1] + r.pick.miss[1][1].n || r.pick.miss[2][1].c !== r.A[0] * r.pick.miss[2][1].n || r.pick.miss[2][1].t !== r.need) bad.push("r3: miss lines");
    r = RR[3]; if (r.A[0] !== r.A[1] || !mxSame(r.A, [r.B[0] + r.adds, r.B[1] + r.adds]) || mxSame(RR[0].A, [RR[0].A[0] + 1, RR[0].A[1] + 1]) || r.pick.opts[r.pick.ai][0] !== "oEqual") bad.push("r4: equal parts");
    r = RR[4]; if (r.pick.opts[r.pick.ai][1].w !== 0 || r.pick.opts.filter(function (o) { return o[1].w === 0; }).length !== 1) bad.push("r5: the no-water glass");
    r = RR[5]; var s6 = mxSol(r); if (s6[0] % 1 || s6[1] % 1 || s6[0] + s6[1] !== r.tot || !mxSame(r.A, s6)) bad.push("r6: build");
    var n = r.num; if (n.A[0] * n.tot % (n.A[0] + n.A[1]) || n.A[0] * n.tot / (n.A[0] + n.A[1]) !== n.ans) bad.push("r6: num");
    return bad;
  },
  guideKey: function (r) { return r.steps.indexOf("build") >= 0 ? "build" : "basic"; },
  guide: function (r) {
    return r.steps.indexOf("build") >= 0 ? [{ pic: "drag", t: tr("g3") }, { pic: "cmp", t: tr("g4") }, { pic: "simp", t: tr("g5") }] : [{ pic: "glass", t: tr("g1") }, { pic: "bar", t: tr("g2") }];
  },
  guideArt: function (g, pic, cx, cy) {
    if (pic === "glass") { mxGlass(g, cx, cy + 62, 22, 5, [2, 3], null, false); return; }
    if (pic === "bar") {
      el("rect", { x: cx - 160, y: cy - 28, width: 152, height: 56, rx: 18, fill: mxCol([2, 3]), stroke: "#7C879B", "stroke-opacity": 0.4, "stroke-width": 2 }, g);
      el("rect", { x: cx + 8, y: cy - 28, width: 152, height: 56, rx: 18, fill: mxCol([1, 4]), stroke: "#7C879B", "stroke-opacity": 0.4, "stroke-width": 2 }, g);
      return;
    }
    if (pic === "drag") {
      for (var j = 0; j < 3; j++) el("rect", { x: cx - 38, y: cy + 50 - (j + 1) * 34, width: 76, height: 30, rx: 5, fill: MX.w, stroke: MX.wst, "stroke-width": 2.5 }, g);
      el("rect", { x: cx - 34, y: cy - 78, width: 68, height: 50, rx: 25, fill: "#fff", stroke: MX.wst, "stroke-width": 4 }, g);
      txt(g, "3", cx, cy - 42, { size: "micro", anchor: "middle", fill: MX.wd });
      [-1, 1].forEach(function (d) { el("path", { d: "M" + (cx + 78) + " " + (cy + d * 6) + " v" + (d * 40) + " m-14 " + (-d * 14) + " l14 " + (d * 14) + " l14 " + (-d * 14), fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); });
      return;
    }
    mxGuideBtn(g, cx, cy, pic === "cmp" ? "bCmp" : "bSimp");
  },
  geo: function () { return { b: S.w.b, adds: S.w.adds, muls: S.w.muls, entry: S.w.entry, MXG: MXG }; },
  pointer: function (kind, x, y, name) {   /* glass B's stacks: press anywhere on a column (or its value pill) and drag; the top of the stack follows */
    var w = S.w, id = stepId(); if (id !== "build" && id !== "zero") return;
    if (kind === "down") { w.refusing = false; w.drag = name === "bc" ? 0 : name === "bw" ? 1 : -1; }
    if (w.drag == null || w.drag < 0) return;
    if (kind === "down" || kind === "move") mxSetTo(w.drag, Math.ceil((MXG.sb - y) / MXG.bs - 0.15));
    else { w.drag = -1; w.refusing = false; }
  },
  introArt: function (g, x, y, w, h) { mxGlass(g, x + w / 2, y + h - 40, 20, 12, [2, 3], null, false); },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), num = id === "num", A = mxA(r, id), B = num ? null : w.b, drag = id === "build" || id === "zero";
    var pw = pk || id === "zero" ? 0 : num ? 552 : id === "build" ? 300 : id === "mult" ? 360 : 480, aL = 44, aR = pw ? bw - 44 - pw - 22 : bw - 44, gl = aL + (aR - aL - 680) / 2, px = bw - 44 - pw;
    var row2 = r.row2 && !num, base1 = bh - 40 - (row2 ? 44 : 0), sb = base1 - 44, bs = Math.max(12, Math.min(52, Math.floor((sb - 118 - 14) / r.cap)));
    var cxA = gl + 170, cxB = gl + 510, fxB = w.fx && now() - w.fx.at < 260 ? w.fx : null, same = B ? mxSame(A, B) : false, verdict = !!B && S.closed;
    var fg = grp(g, { "data-fig": "1" });
    MXG = { gl: gl, cxA: cxA, cxB: cxB, bs: bs, sb: sb, px: px, bw: bw, bh: bh, cols: mxCols(cxB) };
    /* the taste bar: A's colour | B's colour. While the step is open the two halves stand apart with no badge (the child judges the colours);
       once the round is checked, equal ratios merge into one unbroken bar and a =/≠ badge explains the answer */
    if (!B) {
      el("rect", { x: gl, y: 44, width: 332, height: 56, rx: 18, fill: mxCol(A), stroke: "#7C879B", "stroke-opacity": 0.4, "stroke-width": 2 }, fg);
      el("rect", { x: gl + 348, y: 44, width: 332, height: 56, rx: 18, fill: "none", stroke: "#B8C4D4", "stroke-width": 4, "stroke-dasharray": "12 10" }, fg);
      txt(fg, tr("qmark"), gl + 514, 86, { size: "xl", anchor: "middle", fill: C.inkSoft });
    } else if (verdict && same) el("rect", { x: gl, y: 44, width: 680, height: 56, rx: 18, fill: mxCol(A), stroke: "#7C879B", "stroke-opacity": 0.4, "stroke-width": 2 }, fg);
    else {
      el("rect", { x: gl, y: 44, width: 332, height: 56, rx: 18, fill: mxCol(A), stroke: "#7C879B", "stroke-opacity": 0.4, "stroke-width": 2 }, fg);
      el("rect", { x: gl + 348, y: 44, width: 332, height: 56, rx: 18, fill: mxCol(B), stroke: "#7C879B", "stroke-opacity": 0.4, "stroke-width": 2 }, fg);
    }
    [["A", gl + 10], ["B", gl + 388]].forEach(function (q) {
      el("rect", { x: q[1], y: 52, width: 40, height: 40, rx: 10, fill: "#fff", "fill-opacity": 0.92 }, fg);
      txt(fg, q[0], q[1] + 20, 83, { size: "micro", anchor: "middle", fill: C.ink });
    });
    if (verdict) mxBadge(fg, gl + 340, 72, same);
    /* the glasses */
    mxGlass(fg, cxA, sb, bs, r.cap, A, null, false);
    mxGlass(fg, cxB, sb, bs, r.cap, B || [0, 0], fxB, !B);
    if (r.gap && w.adds > 0 && B) { mxGap(fg, cxA + 119, sb - A[0] * bs, sb - A[1] * bs, String(Math.abs(A[1] - A[0]))); mxGap(fg, cxB + 119, sb - B[0] * bs, sb - B[1] * bs, String(Math.abs(B[1] - B[0]))); }
    mxRatio(fg, cxA, base1, "A", A[0], A[1], w.simple && id === "build");
    if (B) mxRatio(fg, cxB, base1, "B", B[0], B[1], w.simple && id === "build");
    else txt(fg, "B  " + tr("inAll", { n: r.num.tot }), cxB, base1, { size: "label", anchor: "middle", fill: C.inkSoft });
    if (row2) {
      if (id === "build" && w.cmp) {   /* the two cross products, in a neutral colour: the child decides whether they agree */
        var st = { size: "micro", h: 40, fill: "#fff", stroke: C.accent, ink: C.accentDark };
        chip(fg, cxA, bh - 51, A[0] + " × " + B[1] + " = " + A[0] * B[1], st); chip(fg, cxB, bh - 51, A[1] + " × " + B[0] + " = " + A[1] * B[0], st);
      } else {
        txt(fg, tr("inAll", { n: A[0] + A[1] }), cxA, bh - 40, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
        txt(fg, tr("inAll", { n: B[0] + B[1] }), cxB, bh - 40, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft });
      }
    }
    /* glass B's drag handles: a value pill on top of each stack (the child's own count), and a press band over each column, drawn last */
    if (drag && !S.closed) {
      var cs = mxCols(cxB), gx0 = cxB - 97, gtop = sb - r.cap * bs - 12;
      [0, 1].forEach(function (k) {
        var py = Math.min(sb - w.b[k] * bs, sb - 27), hg = grp(fg, { "data-own": "1", "pointer-events": "none" });
        el("rect", { x: cs[k] - 34, y: py - 25, width: 68, height: 50, rx: 25, fill: "#fff", stroke: k ? MX.wst : MX.c, "stroke-width": 4 }, hg);
        txt(hg, String(w.b[k]), cs[k], py + 11, { size: "micro", anchor: "middle", fill: k ? MX.wd : MX.cd });
      });
      [0, 1].forEach(function (k) {
        var hit = grp(fg, { "data-drag": k ? "bw" : "bc", style: "cursor:ns-resize" });
        el("rect", { x: k ? cxB : gx0 - 24, y: gtop - 30, width: 121, height: sb - gtop + 46, fill: "transparent" }, hit);
      });
    }
    /* the control rail (not on a pick step, nor on the zero step, which is all drag) */
    if (pk || !pw) return;
    var off = S.closed, ry = function (n) { return 92 + n * 116; };
    if (num) { mxKeypad(g, px, 44); return; }
    if (id !== "build") txt(g, id === "predict" ? tr("guessW") : tr("glassBw"), px, 62, { size: "micro", weight: REG, fill: C.inkSoft });
    if (id === "predict") {
      bbtn(g, "pS", "same", px, ry(0), pw, TOUCH, tr("bSame"), function () { w.pred = 0; sfx.tick(); ev("prediction_made", { prediction: "same" }); }, { kind: "ghost", size: "prompt", selected: w.pred === 0, disabled: off });
      bbtn(g, "pD", "different", px, ry(1), pw, TOUCH, tr("bDiff"), function () { w.pred = 1; sfx.tick(); ev("prediction_made", { prediction: "different" }); }, { kind: "ghost", size: "prompt", selected: w.pred === 1, disabled: off });
    } else if (id === "add") {
      bbtn(g, "add", "add one to both", px, ry(0), pw, TOUCH, tr("bAdd"), mxAddBoth, { kind: "primary", size: "prompt", disabled: off });
      bbtn(g, "rst", "Reset", px, ry(1), pw, TOUCH, tr("reset"), mxReset, { kind: "ghost", size: "prompt", disabled: off || !w.touched });
    } else if (id === "mult") {   /* one press = one multiplication of BOTH parts (an action, not a value the child dials in) */
      var kb = (pw - 24) / 3;
      [2, 3, 4].forEach(function (k, j) { bbtn(g, "x" + k, "multiply both by " + k, px + j * (kb + 12), ry(0), kb, TOUCH, "× " + k, function () { mxMulBoth(k); }, { kind: "primary", size: "prompt", disabled: off || k > mxKMax(r, w) }); });
      bbtn(g, "rst", "Reset", px, ry(1), pw, TOUCH, tr("reset"), mxReset, { kind: "ghost", size: "prompt", disabled: off || !w.touched });
    } else {   /* build: two helpers, explained by the first-time guide */
      bbtn(g, "cmp", "compare", px, ry(0), pw, TOUCH, tr("bCmp"), function () { w.cmp = !w.cmp; sfx.tick(); }, { kind: "ghost", size: "label", selected: w.cmp, disabled: off });
      bbtn(g, "simp", "simplest form", px, ry(1), pw, TOUCH, tr("bSimp"), function () { w.simple = !w.simple; sfx.tick(); }, { kind: "ghost", size: "label", selected: w.simple, disabled: off });
    }
  },
  pillKeys: { sayPredict: 0, sayAdd: 0, sayMult: 0, sayBuild: 0, sayZero: 0, sayNum: 0, sayPick: 0, mNow: { c: 12, w: 12 }, mWater: { c: 0, w: 12 }, mNoWater: 0, mFull: { n: 12 },
    rPredict: 0, rDone: 0, rAdd: { g: 1 }, rMult: 0, rBuild: 0, rBuildTot: { t: 20 }, rEq: 0, rZero: 0, rPick3: { n: 3 }, rNum: { c: 6, w: 10 },
    missPick: 0, missConc: { c: 6 }, missTot: { t: 24, n: 20 }, missRatio: 0, missNum: { t: 16 }, ansPick: 0, ansBuild: { c: 12, w: 12 }, ansNum: { n: 12 },
    mi1a: 0, mi1c: 0, mi3b: { n: 4, w: 7 }, mi3c: { n: 2, c: 4, t: 6 }, mi4a: 0, mi4b: 0, mi5b: 0, mi5c: 0,
    hP1: 0, hP2: { c: 12, w: 12, x: 12, y: 12 }, hP3: 0, hA1: 0, hA3: 0, hE1: 0, hE4: 0, hM1: 0, hM2: 0, hM3: 0, hB1: { a: 12, c: 12 }, hB2: 0, hB3: 0,
    hT1: { a: 12, b: 12, s: 24 }, hT2: { t: 20, s: 24, u: 12 }, hT3: { u: 12 }, hZ1: 0, hZ2: 0, hZ3: 0, hN1: 0, hN2: { t: 16 }, hN3: { u: 12, c: 12 }, hK1: 0, hK2: 0,
    hQ1b: 0, hQ1c: { a: 12, b: 12, c: 12, d: 12 }, hQ2c: { c: 12, w: 12 }, hQ3a: { a: 12, b: 12, c: 12, w: 12 }, hQ3b: 0, hQ3c: { a: 12, b: 12, c: 12, w: 12 }, hQ4c: { a: 12, c: 12, w: 12 }, hQ5a: 0, hQ5b: 0, hQ5c: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "ratio_mixer" });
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
