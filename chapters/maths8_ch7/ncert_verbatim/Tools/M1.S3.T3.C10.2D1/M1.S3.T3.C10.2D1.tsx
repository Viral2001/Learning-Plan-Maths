// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch7_viral_newtools/class8_ch7_scale_figure_stretcher.html ("Scale Figure Stretcher", M1.S3.T3.C10.2D1; the HTML's own id was class8_ch7_scale_figure_stretcher).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S3.T3.C10.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Scale Figure Stretcher board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Scale Figure Stretcher"></svg>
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
/* Scale Figure Stretcher · M1.S3.T3.C10.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 7 Proportional Reasoning.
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
var TOOL_ID = "M1.S3.T3.C10.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Scale Figure Stretcher
// KEY: scale_figure_stretcher
// PICS: hero_stretcher

/* NCERT Ganita Prakash Grade 8 ch 7 (7.1 Observing Similarity in Change): a figure keeps its shape exactly when BOTH sides are multiplied by the SAME factor.
   Learning object: a figure on a unit grid, its original outline left behind as a ghost. The figure IS the control (the textbook's own hook:
   "dragging a corner keeps the picture, pulling one side elongates it"): the purple dot pulls the width, the orange dot pulls the height,
   the blue corner dot pulls both by one factor. Adding rounds pull each side by whole squares.
   Educator rule (2026-11-23): nothing that is or gives away the answer is on the board before the child answers. The Same-shape light,
   the green/red colours, the ray through the corner, ticks/crosses, factor chips and the "≠" all wait for Check (S.closed).
   The cross products are chosen by the child (tap two numbers across) and typed on the in-file keypad. */
Object.assign(STR, {
  title: ["Scale Figure Stretcher", "आकृति खींचने की मशीन", "આકૃતિ ખેંચવાનું મશીન"],
  blurb: ["Stretch a figure. Watch its two sides. Find what keeps the shape.", "आकृति खींचो। दोनों भुजाओं को देखो। जानो आकार कब बना रहता है।", "આકૃતિ ખેંચો. બંને બાજુ જુઓ. જાણો આકાર ક્યારે જળવાય છે."],
  finishTitle: ["The same factor keeps the shape", "एक ही गुणनखंड आकार बचाता है", "એક જ ગુણક આકાર જાળવે છે"],
  ratio: ["Ratio", "अनुपात", "ગુણોત્તર"], wLbl: ["Width", "चौड़ाई", "પહોળાઈ"], hLbl: ["Height", "ऊँचाई", "ઊંચાઈ"],
  sameQ: ["Same shape: ?", "आकार वही: ?", "આકાર એ જ: ?"], sameYes: ["Same shape: Yes", "आकार वही: हाँ", "આકાર એ જ: હા"], sameNo: ["Same shape: No", "आकार वही: नहीं", "આકાર એ જ: ના"],
  kHeight: ["New height =", "नई ऊँचाई =", "નવી ઊંચાઈ ="], oldL: ["Old", "पुरानी", "જૂની"], newL: ["New", "नई", "નવી"],
  sqT: ["Square", "वर्ग", "ચોરસ"], figT: ["Figure", "आकृति", "આકૃતિ"],
  pairW: ["Pair {p}", "जोड़ी {p}", "જોડી {p}"], neq: ["{p} and {q} differ", "{p} और {q} अलग हैं", "{p} અને {q} અલગ છે"],
  /* the first-time "How to play" card */
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Purple dot: pull the width.", "बैंगनी बिंदु: चौड़ाई खींचो।", "જાંબલી ટપકું: પહોળાઈ ખેંચો."],
  g2: ["Orange dot: pull the height.", "नारंगी बिंदु: ऊँचाई खींचो।", "નારંગી ટપકું: ઊંચાઈ ખેંચો."],
  g3: ["Blue corner dot: both sides together.", "नीला कोने का बिंदु: दोनों भुजाएँ साथ।", "વાદળી ખૂણાનું ટપકું: બંને બાજુ સાથે."],
  g4: ["Pull a dot one square: that side gets 1 longer.", "बिंदु एक खाना खींचो: वह भुजा 1 बढ़ती है।", "ટપકું એક ખાનું ખેંચો: એ બાજુ 1 વધે છે."],
  g5: ["Tap two numbers across, then type their product.", "तिरछे दो अंक चुनो, फिर उनका गुणनफल लिखो।", "ત્રાંસા બે અંક પસંદ કરો, પછી તેમનો ગુણાકાર લખો."],
  /* the task card */
  tStretch: ["Drag the purple dot to make the {w} by {h} figure twice as wide. Keep the height.", "बैंगनी बिंदु खींचकर {w} गुणा {h} की आकृति दुगुनी चौड़ी करो। ऊँचाई वही रखो।", "જાંબલી ટપકું ખેંચીને {w} બાય {h} ની આકૃતિ બમણી પહોળી કરો. ઊંચાઈ એ જ રાખો."],
  tA: ["Twice as wide, same height. Is it still the same shape?", "दुगुनी चौड़ी, ऊँचाई वही। क्या आकार अब भी वही है?", "બમણી પહોળી, ઊંચાઈ એ જ. શું આકાર હજી એ જ છે?"],
  tMatch: ["Now drag the orange dot until the shape comes back.", "अब नारंगी बिंदु खींचो जब तक आकार लौट न आए।", "હવે નારંગી ટપકું ખેંચો જ્યાં સુધી આકાર પાછો ન આવે."],
  tShrink: ["Drag the blue corner dot to make both factors {a}.", "नीला कोने का बिंदु खींचकर दोनों गुणनखंड {a} करो।", "વાદળી ખૂણાનું ટપકું ખેંચીને બંને ગુણક {a} કરો."],
  tB: ["The figure got smaller. What keeps its shape?", "आकृति छोटी हो गई। आकार किससे बना रहता है?", "આકૃતિ નાની થઈ. આકાર શાનાથી જળવાય છે?"],
  tAdd: ["Drag the two dots to add {a} to each side of the {w} by {h} figure.", "दोनों बिंदु खींचकर {w} गुणा {h} की आकृति की हर भुजा में {a} जोड़ो।", "બંને ટપકાં ખેંચીને {w} બાય {h} ની આકૃતિની દરેક બાજુમાં {a} ઉમેરો."],
  tCross: ["Cross multiply the old and new ratios: tap two numbers across and type their product. Do both pairs.", "पुराने और नए अनुपात का तिरछा गुणा करो: तिरछे दो अंक चुनो और गुणनफल लिखो। दोनों जोड़ियाँ करो।", "જૂના અને નવા ગુણોત્તરનો ત્રાંસો ગુણાકાર કરો: ત્રાંસા બે અંક પસંદ કરો અને ગુણાકાર લખો. બંને જોડી કરો."],
  tC: ["You added {a} to each side. Does the figure keep its shape?", "तुमने हर भुजा में {a} जोड़ा। क्या आकृति का आकार वही रहा?", "તમે દરેક બાજુમાં {a} ઉમેર્યું. શું આકૃતિનો આકાર એ જ રહ્યો?"],
  tSq: ["Drag the two dots to add {a} to each side of this square.", "दोनों बिंदु खींचकर इस वर्ग की हर भुजा में {a} जोड़ो।", "બંને ટપકાં ખેંચીને આ ચોરસની દરેક બાજુમાં {a} ઉમેરો."],
  tRect: ["Now add {a} to each side of this {w} by {h} figure.", "अब इस {w} गुणा {h} की आकृति की हर भुजा में {a} जोड़ो।", "હવે આ {w} બાય {h} ની આકૃતિની દરેક બાજુમાં {a} ઉમેરો."],
  tD: ["Adding {a} worked on the square. Does it work for every figure?", "वर्ग पर {a} जोड़ना चला। क्या यह हर आकृति पर चलता है?", "ચોરસ પર {a} ઉમેરવું ચાલ્યું. શું તે દરેક આકૃતિ પર ચાલે?"],
  tWide: ["Drag the purple dot until the width is {n}. Leave the height alone.", "बैंगनी बिंदु खींचो जब तक चौड़ाई {n} न हो जाए। ऊँचाई मत छेड़ो।", "જાંબલી ટપકું ખેંચો જ્યાં સુધી પહોળાઈ {n} ન થાય. ઊંચાઈને અડશો નહીં."],
  tType: ["Which height keeps the shape? Type it.", "कौन-सी ऊँचाई आकार बचाती है? लिखो।", "કઈ ઊંચાઈ આકાર જાળવે છે? લખો."],
  tTall: ["Drag the orange dot to that height.", "नारंगी बिंदु को उस ऊँचाई तक खींचो।", "નારંગી ટપકું એ ઊંચાઈ સુધી ખેંચો."],
  tNear: ["Set the width factor to {a} and the height factor to {b}.", "चौड़ाई का गुणनखंड {a} और ऊँचाई का {b} करो।", "પહોળાઈનો ગુણક {a} અને ઊંચાઈનો {b} કરો."],
  tE: ["When does a figure keep its shape?", "आकृति का आकार कब बना रहता है?", "આકૃતિનો આકાર ક્યારે જળવાય છે?"],
  tF: ["Which pair of factors keeps the shape?", "गुणनखंडों की कौन-सी जोड़ी आकार बचाती है?", "ગુણકની કઈ જોડી આકાર જાળવે છે?"],
  /* what the child may do now (pill) */
  sSl: ["Drag a dot and watch the sides.", "बिंदु खींचो और भुजाएँ देखो।", "ટપકું ખેંચો અને બાજુઓ જુઓ."],
  sAdd: ["Drag the dots. One square adds 1.", "बिंदु खींचो। एक खाना 1 जोड़ता है।", "ટપકાં ખેંચો. એક ખાનું 1 ઉમેરે."],
  sCx: ["Tap two numbers across.", "तिरछे दो अंक चुनो।", "ત્રાંસા બે અંક પસંદ કરો."],
  sKey: ["Type your answer, then press Check.", "उत्तर लिखो, फिर जाँचें दबाओ।", "જવાબ લખો, પછી તપાસો દબાવો."],
  sPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  /* live feedback while the child moves things: the child's own values only, never a verdict */
  lvF: ["Width ×{a}, height ×{b}", "चौड़ाई ×{a}, ऊँचाई ×{b}", "પહોળાઈ ×{a}, ઊંચાઈ ×{b}"],
  lvL: ["Width {nw}, height {nh}", "चौड़ाई {nw}, ऊँचाई {nh}", "પહોળાઈ {nw}, ઊંચાઈ {nh}"],
  lvAdd: ["New sides: {nw} by {nh}.", "नई भुजाएँ: {nw} गुणा {nh}।", "નવી બાજુઓ: {nw} બાય {nh}."],
  lvPair: ["Now type {a} × {b}.", "अब {a} × {b} लिखो।", "હવે {a} × {b} લખો."],
  mPair: ["Pick one old and one new, across.", "एक पुरानी और एक नई संख्या, तिरछी चुनो।", "એક જૂની અને એક નવી, ત્રાંસી પસંદ કરો."],
  mPair1: ["Tap two numbers first.", "पहले दो अंक चुनो।", "પહેલાં બે અંક પસંદ કરો."],
  mHave: ["You have that pair. Tap the other.", "वह जोड़ी हो गई। दूसरी चुनो।", "એ જોડી થઈ ગઈ. બીજી પસંદ કરો."],
  /* options of the pick steps */
  oYesSame: ["Yes, same shape", "हाँ, आकार वही", "હા, આકાર એ જ"], oNoChanges: ["No, it changes", "नहीं, बदलता है", "ના, બદલાય છે"],
  oFactor: ["Same factor on both", "दोनों पर एक गुणनखंड", "બંને પર સરખો ગુણક"], oSmaller: ["Both got smaller", "दोनों छोटी हुईं", "બંને નાની થઈ"], oLost: ["Same length lost", "बराबर लंबाई घटी", "સરખી લંબાઈ ઘટી"],
  oMoved: ["No, ratio moved", "नहीं, अनुपात बदला", "ના, ગુણોત્તર બદલાયો"], oGrew: ["Yes, it grew", "हाँ, बड़ी हो गई", "હા, મોટી થઈ"],
  oAll: ["Yes, all figures", "हाँ, सब आकृतियाँ", "હા, બધી આકૃતિઓ"], oOnlyEq: ["Only equal sides", "सिर्फ़ बराबर भुजाएँ", "ફક્ત સરખી બાજુઓ"], oNever: ["Never works", "कभी नहीं चलता", "ક્યારેય નથી ચાલતું"],
  oAddSame: ["Add same length", "बराबर लंबाई जोड़ो", "સરખી લંબાઈ ઉમેરો"], oNearEq: ["Close factors", "लगभग बराबर", "લગભગ સરખા"],
  oPairA: ["Pair A", "जोड़ी A", "જોડી A"], oPairB: ["Pair B", "जोड़ी B", "જોડી B"], oBoth: ["Both", "दोनों", "બંને"], oNeither: ["Neither", "कोई नहीं", "એકેય નહીં"],
  /* verdicts: right / miss / answer */
  rA: ["Right! Unequal factors change the shape.", "सही! अलग गुणनखंड आकार बदलते हैं।", "સાચું! અલગ ગુણક આકાર બદલે છે."],
  rStretch: ["Width {w} → {nw}. Height stays {h}.", "चौड़ाई {w} → {nw}। ऊँचाई {h} ही।", "પહોળાઈ {w} → {nw}. ઊંચાઈ {h} જ."],
  rMatch: ["Both ×{a}: ratio is {w} : {h} again!", "दोनों ×{a}: अनुपात फिर {w} : {h}!", "બંને ×{a}: ગુણોત્તર ફરી {w} : {h}!"],
  rShrink: ["Now it is {nw} by {nh}.", "अब यह {nw} गुणा {nh} है।", "હવે તે {nw} બાય {nh} છે."],
  rB: ["Yes! One factor on both sides.", "सही! दोनों भुजाओं पर एक ही गुणनखंड।", "સાચું! બંને બાજુ પર એક જ ગુણક."],
  rAdd: ["{w} by {h} became {nw} by {nh}.", "{w} गुणा {h} से {nw} गुणा {nh} बना।", "{w} બાય {h} થી {nw} બાય {nh} બન્યું."],
  rCross: ["Your products: {p} and {q}.", "तुम्हारे गुणनफल: {p} और {q}।", "તમારા ગુણાકાર: {p} અને {q}."],
  rC: ["Right! {p} and {q} differ.", "सही! {p} और {q} अलग हैं।", "સાચું! {p} અને {q} અલગ છે."],
  rD: ["Right! A square is a special case.", "सही! वर्ग एक विशेष स्थिति है।", "સાચું! ચોરસ એક ખાસ કિસ્સો છે."],
  rWide: ["Width {n}. Now find the height.", "चौड़ाई {n}। अब ऊँचाई निकालो।", "પહોળાઈ {n}. હવે ઊંચાઈ શોધો."],
  rType: ["Yes! {h} × {a} = {th}.", "सही! {h} × {a} = {th}।", "સાચું! {h} × {a} = {th}."],
  rTall: ["Height {th}. Both factors ×{a}!", "ऊँचाई {th}। दोनों गुणनखंड ×{a}!", "ઊંચાઈ {th}. બંને ગુણક ×{a}!"],
  rNear: ["Set: width ×{a}, height ×{b}.", "हो गया: चौड़ाई ×{a}, ऊँचाई ×{b}।", "થઈ ગયું: પહોળાઈ ×{a}, ઊંચાઈ ×{b}."],
  rF: ["Right! Pair {p} has equal factors.", "सही! जोड़ी {p} के गुणनखंड बराबर हैं।", "સાચું! જોડી {p} ના ગુણક સરખા છે."],
  mPick: ["Look at the factors again.", "गुणनखंडों को फिर देखो।", "ગુણકને ફરી જુઓ."],
  mA1: ["Width grew, height did not. Look again.", "चौड़ाई बढ़ी, ऊँचाई नहीं। फिर देखो।", "પહોળાઈ વધી, ઊંચાઈ નહીં. ફરી જુઓ."],
  mB1: ["Smaller alone does not keep a shape.", "सिर्फ़ छोटा होना आकार नहीं बचाता।", "ફક્ત નાનું થવું આકાર નથી જાળવતું."],
  mB2: ["{w} lost {lw}, {h} lost {lh}. Not equal.", "{w} में {lw} घटा, {h} में {lh}। बराबर नहीं।", "{w} માં {lw} ઘટ્યું, {h} માં {lh}. સરખું નથી."],
  mC1: ["It grew. But did the ratio stay?", "बड़ी हुई। पर क्या अनुपात वही रहा?", "મોટી થઈ. પણ શું ગુણોત્તર એ જ રહ્યો?"],
  mC2: ["Compare your two products.", "अपने दोनों गुणनफल मिलाओ।", "તમારા બંને ગુણાકાર સરખાવો."],
  mD1: ["Try it on the {w} by {h} figure.", "{w} गुणा {h} की आकृति पर देखो।", "{w} બાય {h} ની આકૃતિ પર જુઓ."],
  mD2: ["It did work on the square.", "वर्ग पर तो यह चला।", "ચોરસ પર તો તે ચાલ્યું."],
  mE1: ["2 and 2.1 are close. Is close enough?", "2 और 2.1 पास हैं। क्या पास काफ़ी है?", "2 અને 2.1 નજીક છે. શું નજીક પૂરતું?"],
  mE2: ["Think back: what did adding do?", "याद करो: जोड़ने से क्या हुआ?", "યાદ કરો: ઉમેરવાથી શું થયું?"],
  mF1: ["Pair B: compare ×1.5 with ×2.", "जोड़ी B: ×1.5 और ×2 मिलाओ।", "જોડી B: ×1.5 અને ×2 સરખાવો."],
  mF2: ["Check the two factors in each pair.", "हर जोड़ी के दोनों गुणनखंड जाँचो।", "દરેક જોડીના બંને ગુણક તપાસો."],
  mSt: ["Not yet: twice as wide, same height.", "अभी नहीं: दुगुनी चौड़ी, ऊँचाई वही।", "હજી નહીં: બમણી પહોળી, ઊંચાઈ એ જ."],
  mMt: ["Not yet. Compare the two factors.", "अभी नहीं। दोनों गुणनखंड मिलाओ।", "હજી નહીં. બંને ગુણક સરખાવો."],
  mSh: ["Not yet. Both factors must read {a}.", "अभी नहीं। दोनों गुणनखंड {a} हों।", "હજી નહીં. બંને ગુણક {a} જોઈએ."],
  mWd: ["Not yet: width {n}, height unchanged.", "अभी नहीं: चौड़ाई {n}, ऊँचाई वही।", "હજી નહીં: પહોળાઈ {n}, ઊંચાઈ એ જ."],
  mTl: ["Not yet. Drag to the height you typed.", "अभी नहीं। लिखी ऊँचाई तक खींचो।", "હજી નહીં. લખેલી ઊંચાઈ સુધી ખેંચો."],
  mNe: ["Not yet: width ×{a}, height ×{b}.", "अभी नहीं: चौड़ाई ×{a}, ऊँचाई ×{b}।", "હજી નહીં: પહોળાઈ ×{a}, ઊંચાઈ ×{b}."],
  mAdd: ["Not yet. Add {r} to each side.", "अभी नहीं। हर भुजा में {r} जोड़ो।", "હજી નહીં. દરેક બાજુમાં {r} ઉમેરો."],
  mCross: ["Check {a} × {b} again.", "{a} × {b} फिर से जाँचो।", "{a} × {b} ફરી તપાસો."],
  mType: ["Not {b}. Multiply {h} by the width's factor.", "{b} नहीं। {h} को उसी गुणनखंड से गुणा करो।", "{b} નહીં. {h} ને પહોળાઈના ગુણકથી ગુણો."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  aSl: ["Here it is: {r} and {s}.", "यह रहा: {r} और {s}।", "આ રહ્યું: {r} અને {s}."],
  aWide: ["Width ×{r} makes it {n} wide.", "चौड़ाई ×{r} से {n} चौड़ी होती है।", "પહોળાઈ ×{r} થી {n} પહોળી થાય છે."],
  aTall: ["Height ×{s} makes it {th} tall.", "ऊँचाई ×{s} से {th} ऊँची होती है।", "ઊંચાઈ ×{s} થી {th} ઊંચી થાય છે."],
  aAdd: ["Adding {r} gives {nw} by {nh}.", "{r} जोड़ने पर {nw} गुणा {nh}।", "{r} ઉમેરતાં {nw} બાય {nh}."],
  aCross: ["{w} × {h2} = {p} and {h} × {nw} = {q}.", "{w} × {h2} = {p} और {h} × {nw} = {q}।", "{w} × {h2} = {p} અને {h} × {nw} = {q}."],
  aType: ["The height must be {th}.", "ऊँचाई {th} होनी चाहिए।", "ઊંચાઈ {th} હોવી જોઈએ."],
  /* the hint ladder: orienting, then strategic, then specific; none states the answer */
  hA1: ["Compare the figure with its dashed outline.", "आकृति को बिंदीदार रूपरेखा से मिलाओ।", "આકૃતિને ટપકાંવાળી રૂપરેખા સાથે સરખાવો."],
  hA2: ["Compare ×2 on width with ×1 on height.", "चौड़ाई पर ×2 और ऊँचाई पर ×1 की तुलना करो।", "પહોળાઈ પર ×2 અને ઊંચાઈ પર ×1 ની સરખામણી કરો."],
  hA3: ["Is {nw} : {h} the same ratio as {w} : {h}?", "क्या {nw} : {h} और {w} : {h} एक अनुपात है?", "શું {nw} : {h} અને {w} : {h} એક ગુણોત્તર છે?"],
  hSt1: ["Drag the purple dot at the bottom right.", "नीचे दाईं ओर का बैंगनी बिंदु खींचो।", "નીચે જમણી બાજુનું જાંબલી ટપકું ખેંચો."],
  hSt2: ["Twice as wide: the width doubles.", "दुगुनी चौड़ी: चौड़ाई दो गुना।", "બમણી પહોળી: પહોળાઈ બે ગણી."],
  hSt3: ["Twice {w} is {w} + {w}. Count squares.", "{w} का दुगुना = {w} + {w}। खाने गिनो।", "{w} નું બમણું = {w} + {w}. ખાનાં ગણો."],
  hMt1: ["Compare the two factors.", "दोनों गुणनखंडों की तुलना करो।", "બંને ગુણકની સરખામણી કરો."],
  hMt2: ["The shape comes back when factors match.", "गुणनखंड बराबर हों, तो आकार लौटता है।", "ગુણક સરખા થાય તો આકાર પાછો આવે."],
  hMt3: ["Width went {w} → {nw}. Grow {h} the same way.", "चौड़ाई {w} → {nw} हुई। {h} को वैसे ही बढ़ाओ।", "પહોળાઈ {w} → {nw} થઈ. {h} ને એમ જ વધારો."],
  hSh1: ["Drag the blue corner dot: both move.", "नीला कोने का बिंदु खींचो: दोनों चलेंगे।", "વાદળી ખૂણાનું ટપકું ખેંચો: બંને ચાલશે."],
  hSh2: ["Shrinking needs factors below 1.", "छोटा करने के लिए गुणनखंड 1 से कम चाहिए।", "નાનું કરવા ગુણક 1 થી ઓછા જોઈએ."],
  hSh3: ["Stop where both read {a}.", "जहाँ दोनों {a} दिखें, वहाँ रुको।", "જ્યાં બંને {a} બતાવે ત્યાં અટકો."],
  hB1: ["Compare the old and new sides.", "पुरानी और नई भुजाएँ मिलाओ।", "જૂની અને નવી બાજુઓ સરખાવો."],
  hB2: ["New ÷ old, for each side.", "हर भुजा के लिए नई ÷ पुरानी।", "દરેક બાજુ માટે નવી ÷ જૂની."],
  hB3: ["{nw} ÷ {w} and {nh} ÷ {h}: compare.", "{nw} ÷ {w} और {nh} ÷ {h}: मिलाओ।", "{nw} ÷ {w} અને {nh} ÷ {h}: સરખાવો."],
  hAd1: ["Drag purple right and orange up.", "बैंगनी दाएँ और नारंगी ऊपर खींचो।", "જાંબલી જમણે અને નારંગી ઉપર ખેંચો."],
  hAd2: ["Adding {a} makes each side {a} longer.", "{a} जोड़ने पर हर भुजा {a} बढ़ती है।", "{a} ઉમેરતાં દરેક બાજુ {a} વધે છે."],
  hAd3: ["Count {a} squares on each side.", "हर भुजा पर {a} खाने गिनो।", "દરેક બાજુ પર {a} ખાનાં ગણો."],
  hCx1: ["Tap one old number and one new number.", "एक पुरानी और एक नई संख्या चुनो।", "એક જૂની અને એક નવી સંખ્યા પસંદ કરો."],
  hCx2: ["Across means a width with a height.", "तिरछा यानी चौड़ाई के साथ ऊँचाई।", "ત્રાંસું એટલે પહોળાઈ સાથે ઊંચાઈ."],
  hCx3: ["Old width × new height. Then the other.", "पुरानी चौड़ाई × नई ऊँचाई। फिर दूसरी।", "જૂની પહોળાઈ × નવી ઊંચાઈ. પછી બીજી."],
  hC1: ["Compare the two products.", "दोनों गुणनफलों की तुलना करो।", "બંને ગુણાકારની સરખામણી કરો."],
  hC2: ["Equal ratios give equal cross products.", "बराबर अनुपात, बराबर तिरछे गुणनफल।", "સરખા ગુણોત્તરના ત્રાંસા ગુણાકાર સરખા હોય."],
  hC3: ["Are {p} and {q} equal?", "क्या {p} और {q} बराबर हैं?", "શું {p} અને {q} સરખા છે?"],
  hSq1: ["Drag each dot {a} squares.", "हर बिंदु {a} खाने खींचो।", "દરેક ટપકું {a} ખાનાં ખેંચો."],
  hRc1: ["Same as the square: drag both dots.", "वर्ग जैसा: दोनों बिंदु खींचो।", "ચોરસ જેવું: બંને ટપકાં ખેંચો."],
  hD1: ["Compare the square with the {w} by {h} figure.", "वर्ग की तुलना {w} गुणा {h} की आकृति से करो।", "ચોરસની {w} બાય {h} ની આકૃતિ સાથે સરખામણી કરો."],
  hD2: ["The square began with equal sides.", "वर्ग की भुजाएँ पहले से बराबर थीं।", "ચોરસની બાજુઓ પહેલેથી સરખી હતી."],
  hD3: ["Cross multiply {w} : {h} and {nw} : {nh}.", "{w} : {h} और {nw} : {nh} का तिरछा गुणा करो।", "{w} : {h} અને {nw} : {nh} નો ત્રાંસો ગુણાકાર કરો."],
  hWd1: ["Watch the width under the figure.", "आकृति के नीचे चौड़ाई देखो।", "આકૃતિ નીચે પહોળાઈ જુઓ."],
  hWd2: ["Drag the purple dot to the right.", "बैंगनी बिंदु दाईं ओर खींचो।", "જાંબલી ટપકું જમણી બાજુ ખેંચો."],
  hWd3: ["Stop when the width reads {n}.", "चौड़ाई {n} दिखे तो रुको।", "પહોળાઈ {n} દેખાય ત્યારે અટકો."],
  hTy1: ["New width ÷ old width: {n} ÷ {w}.", "नई चौड़ाई ÷ पुरानी चौड़ाई: {n} ÷ {w}।", "નવી પહોળાઈ ÷ જૂની પહોળાઈ: {n} ÷ {w}."],
  hTy2: ["The height needs that same factor.", "ऊँचाई पर भी वही गुणनखंड लगना चाहिए।", "ઊંચાઈ પર પણ એ જ ગુણક લાગવો જોઈએ."],
  hTy3: ["Multiply the height {h} by that factor.", "ऊँचाई {h} को उसी गुणनखंड से गुणा करो।", "ઊંચાઈ {h} ને એ જ ગુણકથી ગુણો."],
  hTl1: ["Drag the orange dot up.", "नारंगी बिंदु ऊपर खींचो।", "નારંગી ટપકું ઉપર ખેંચો."],
  hTl2: ["Watch the height beside the figure.", "आकृति के पास ऊँचाई देखो।", "આકૃતિ પાસે ઊંચાઈ જુઓ."],
  hTl3: ["Stop at the height you typed: {th}.", "लिखी ऊँचाई पर रुको: {th}।", "લખેલી ઊંચાઈ પર અટકો: {th}."],
  hNe1: ["Drag the purple dot to width ×{a}.", "बैंगनी बिंदु चौड़ाई ×{a} तक खींचो।", "જાંબલી ટપકું પહોળાઈ ×{a} સુધી ખેંચો."],
  hNe2: ["Then the orange dot to height ×{b}.", "फिर नारंगी बिंदु ऊँचाई ×{b} तक।", "પછી નારંગી ટપકું ઊંચાઈ ×{b} સુધી."],
  hNe3: ["Read the two factors on the labels.", "लेबल पर दोनों गुणनखंड पढ़ो।", "લેબલ પર બંને ગુણક વાંચો."],
  hE1: ["Think about what stayed the same.", "सोचो क्या एक-सा रहा।", "વિચારો શું એ જ રહ્યું."],
  hE2: ["Which move leaves the ratio alone?", "कौन-सा कदम अनुपात नहीं बदलता?", "કયું પગલું ગુણોત્તર નથી બદલતું?"],
  hE3: ["Which change kept the shape every time?", "किस बदलाव से हर बार आकार बचा?", "કયા ફેરફારથી દર વખતે આકાર જળવાયો?"],
  hF1: ["Look at the two factors in each pair.", "हर जोड़ी के दोनों गुणनखंड देखो।", "દરેક જોડીના બંને ગુણક જુઓ."],
  hF2: ["Same shape needs the same factor twice.", "समान आकार में दोनों गुणनखंड एक-से होते हैं।", "સમાન આકાર માટે બંને ગુણક સરખા જોઈએ."],
  hF3: ["Compare ×1.5 with ×1.5, and ×1.5 with ×2.", "×1.5 को ×1.5 से, और ×1.5 को ×2 से मिलाओ।", "×1.5 ને ×1.5 સાથે, ×1.5 ને ×2 સાથે સરખાવો."],
  /* the working card (blackboard, after the round) */
  wA1: ["Start: {w} : {h}.", "शुरुआत: {w} : {h}।", "શરૂઆત: {w} : {h}."],
  wA2: ["Width ×2, height ×1: {nw} : {h}. The ratio moved.", "चौड़ाई ×2, ऊँचाई ×1: {nw} : {h}। अनुपात बदला।", "પહોળાઈ ×2, ઊંચાઈ ×1: {nw} : {h}. ગુણોત્તર બદલાયો."],
  wA3: ["Height ×2 too: {nw} : {nh} is {w} : {h} again.", "ऊँचाई ×2 भी: {nw} : {nh} फिर {w} : {h} है।", "ઊંચાઈ ×2 પણ: {nw} : {nh} ફરી {w} : {h} છે."],
  wB1: ["Both ×{a}: {w} by {h} becomes {nw} by {nh}.", "दोनों ×{a}: {w} गुणा {h} से {nw} गुणा {nh}।", "બંને ×{a}: {w} બાય {h} થી {nw} બાય {nh}."],
  wB2: ["The ratio {w} : {h} and {nw} : {nh} match.", "अनुपात {w} : {h} और {nw} : {nh} बराबर हैं।", "ગુણોત્તર {w} : {h} અને {nw} : {nh} સરખા છે."],
  wB3: ["Equal factors keep the shape, even below 1.", "बराबर गुणनखंड आकार बचाते हैं, 1 से कम भी।", "સરખા ગુણક આકાર જાળવે છે, 1 થી ઓછા પણ."],
  wC1: ["Add {a} to each: {w} by {h} becomes {nw} by {nh}.", "हर भुजा में {a}: {w} गुणा {h} से {nw} गुणा {nh}।", "દરેકમાં {a}: {w} બાય {h} થી {nw} બાય {nh}."],
  wC2: ["Cross multiply: {w} × {h2} = {p}.", "तिरछा गुणा: {w} × {h2} = {p}।", "ત્રાંસો ગુણાકાર: {w} × {h2} = {p}."],
  wC3: ["And {h} × {nw} = {q}. The products differ.", "और {h} × {nw} = {q}। गुणनफल अलग हैं।", "અને {h} × {nw} = {q}. ગુણાકાર અલગ છે."],
  wD1: ["Square: {s} by {s} becomes {s2} by {s2}. Still equal.", "वर्ग: {s} गुणा {s} से {s2} गुणा {s2}। अब भी बराबर।", "ચોરસ: {s} બાય {s} થી {s2} બાય {s2}. હજી સરખા."],
  wD2: ["Figure: {w} by {h} becomes {nw} by {nh}.", "आकृति: {w} गुणा {h} से {nw} गुणा {nh}।", "આકૃતિ: {w} બાય {h} થી {nw} બાય {nh}."],
  wD3: ["{w} × {h2} = {p} and {h} × {nw} = {q}. They differ.", "{w} × {h2} = {p} और {h} × {nw} = {q}। अलग हैं।", "{w} × {h2} = {p} અને {h} × {nw} = {q}. અલગ છે."],
  wE1: ["Width: {n} ÷ {w} = {a}.", "चौड़ाई: {n} ÷ {w} = {a}।", "પહોળાઈ: {n} ÷ {w} = {a}."],
  wE2: ["Height: {h} × {a} = {th}.", "ऊँचाई: {h} × {a} = {th}।", "ઊંચાઈ: {h} × {a} = {th}."],
  wE3: ["Both factors are {a}, so the shape is kept.", "दोनों गुणनखंड {a} हैं, इसलिए आकार वही है।", "બંને ગુણક {a} છે, એટલે આકાર એ જ છે."],
  wF1: ["{w} × 2 = {nw}, and {h} × 2.1 = {nh}.", "{w} × 2 = {nw}, और {h} × 2.1 = {nh}।", "{w} × 2 = {nw}, અને {h} × 2.1 = {nh}."],
  wF2: ["2 and 2.1 are not equal, so the shape is lost.", "2 और 2.1 बराबर नहीं हैं, इसलिए आकार बिगड़ा।", "2 અને 2.1 સરખા નથી, એટલે આકાર બગડ્યો."],
  wF3: ["The shape is kept only when the factors are equal.", "आकार तभी बचता है जब गुणनखंड बराबर हों।", "આકાર ત્યારે જ જળવાય જ્યારે ગુણક સરખા હોય."]
});

/* ---- the rounds. fig = [width, height]; factors snap to 0.1 (reach per step in FMAX); ad = adding rounds (whole squares, up to amax) ---- */
var RR = [
  { id: "stretch", fig: [3, 5], steps: ["stretch", "pickA", "match"] },
  { id: "shrink", fig: [4, 6], steps: ["shrink", "pickB"] },
  { id: "add", fig: [3, 7], ad: true, addN: 2, amax: 4, steps: ["add", "cross", "pickC"] },
  { id: "square", fig: [3, 5], sq: [6, 6], ad: true, addN: 4, amax: 6, steps: ["sq", "rect", "pickD"] },
  { id: "repair", fig: [4, 7], tw: 12, steps: ["wide", "type", "tall"] },
  { id: "near", fig: [10, 5], steps: ["near", "pickE", "pickF"] }
];
var FMAX = { stretch: [25, 15], match: [25, 25], shrink: [20, 20], wide: [35, 15], tall: [35, 35], near: [25, 25] };   /* [width, height] reach of each drag step, in tenths: past the target, so no edge is the answer, and no bigger than the step needs, so the figure stays big */
var NEED = { stretch: [20, 10], match: [20, 20], shrink: [5, 5], wide: [30, null], tall: [30, 30], near: [20, 21] };
var PK = {
  pickA: { q: "tA", ans: "oNoChanges", opts: ["oYesSame", "oNoChanges"] },
  pickB: { q: "tB", ans: "oFactor", opts: ["oSmaller", "oFactor", "oLost"] },
  pickC: { q: "tC", ans: "oMoved", opts: ["oGrew", "oYesSame", "oMoved"] },
  pickD: { q: "tD", ans: "oOnlyEq", opts: ["oAll", "oNever", "oOnlyEq"] },
  pickE: { q: "tE", ans: "oFactor", opts: ["oNearEq", "oFactor", "oAddSame"] },
  pickF: { q: "tF", ans: "oPairA", opts: ["oPairA", "oPairB", "oBoth", "oNeither"] }
};
var MISS = { pickA: { oYesSame: "mA1" }, pickB: { oSmaller: "mB1", oLost: "mB2" }, pickC: { oGrew: "mC1", oYesSame: "mC2" }, pickD: { oAll: "mD1", oNever: "mD2" },
  pickE: { oNearEq: "mE1", oAddSame: "mE2" }, pickF: { oPairB: "mF1", oBoth: "mF2", oNeither: "mF2" } };   /* each wrong option gets a message about THAT option */
var PAIRS = [[1.5, 1.5], [1.5, 2]], PAIR_BASE = [4, 3];   /* pickF: pair A keeps the shape, pair B squashes it */
var SK = { u: 30, O: [0, 0], h: {}, tiles: [] };
var KW = 552, KH = 328;   /* the in-file keypad: [display or Reset | delete] over 5 x 2 digit keys */

function isKeyStep(id) { return id === "cross" || id === "type"; }
function modeOf(id) { return isPick(id) ? "pick" : (id === "add" || id === "sq" || id === "rect") ? "ad" : isKeyStep(id) ? "key" : "sl"; }
function figFor(r, id) { return r.sq && id === "sq" ? r.sq : r.fig; }
function dimsOf(r, id, w) { var f = figFor(r, id); return r.ad ? [f[0] + w.aw, f[1] + w.ah] : [f[0] * w.wt / 10, f[1] * w.ht / 10]; }
function sameShape(r, id, w) { var f = figFor(r, id), d = dimsOf(r, id, w); return Math.abs(f[0] * d[1] - f[1] * d[0]) < 1e-9; }
function stepExt(r, id, w) {   /* the grid for THIS step: an action step's drag range, a pick step's own figure */
  var f = figFor(r, id), m = modeOf(id), d = dimsOf(r, id, w), c = function (v) { return Math.ceil(v - 1e-9); };
  if (m === "sl") { var F = FMAX[id]; return [c(f[0] * F[0] / 10), c(f[1] * F[1] / 10)]; }
  if (m === "ad") return [f[0] + r.amax, f[1] + r.amax];
  return [c(Math.max(f[0], d[0])), c(Math.max(f[1], d[1]))];
}
function tilesOf(r) { return [r.fig[0], r.fig[1], r.fig[0] + r.addN, r.fig[1] + r.addN]; }   /* old width, old height, new width, new height */
function isDiag(a, b) { var s = Math.min(a, b) * 10 + Math.max(a, b); return s === 3 || s === 12; }   /* {0,3} or {1,2}: one old, one new, a width with a height */
function crossProds(r) { var f = r.fig; return [f[0] * (f[1] + r.addN), f[1] * (f[0] + r.addN)]; }
function typeAns(r) { return r.fig[1] * r.tw / r.fig[0]; }
function showF(r, id) { return !isPick(id) && !r.ad && r.id !== "repair"; }   /* factor readouts only where the task is about factors (the repair round asks for lengths) */
function Z(r, id, w) {
  w = w || S.w; var f = figFor(r, id), d = dimsOf(r, id, w), N = NEED[id] || [];
  var z = { w: f[0], h: f[1], nw: fmt(d[0]), nh: fmt(d[1]), a: fmt(w.wt / 10), b: fmt(w.ht / 10) };
  if (r.ad) { var cp = crossProds(r); z.a = r.addN; z.h2 = f[1] + r.addN; z.p = cp[0]; z.q = cp[1]; z.nw = f[0] + r.addN; z.nh = f[1] + r.addN; }
  if (r.id === "repair") { z.n = r.tw; z.a = fmt(r.tw / r.fig[0]); z.th = typeAns(r); }
  if (r.id === "stretch") { z.nw = fmt(f[0] * 2); z.nh = fmt(f[1] * 2); z.a = 2; }
  if (r.id === "shrink") { z.a = 0.5; z.nw = fmt(f[0] / 2); z.nh = fmt(f[1] / 2); }
  if (r.id === "near") { z.a = 2; z.b = 2.1; z.nw = fmt(f[0] * 2); z.nh = fmt(f[1] * 2.1); }
  if (N.length) { z.r = fmt(N[0] / 10); z.s = N[1] == null ? "" : fmt(N[1] / 10); }
  return z;
}

/* ---- state changes ---- */
function liveSay() {
  var w = S.w, r = roundOf(), id = stepId(), d = dimsOf(r, id, w);
  if (r.ad) say(tr("lvAdd", { nw: d[0], nh: d[1] }), "info");
  else if (showF(r, id)) say(tr("lvF", { a: fmt(w.wt / 10), b: fmt(w.ht / 10) }), "info");
  else say(tr("lvL", { nw: fmt(d[0]), nh: fmt(d[1]) }), "info");
}
function dragTo(x, y) {   /* the handle under the finger follows it, snapped to 0.1 of a factor (or to whole squares when adding) */
  var w = S.w, r = roundOf(), id = stepId(), f = figFor(r, id), u = SK.u, gx = (x - SK.O[0]) / u, gy = (SK.O[1] - y) / u;
  var p = [w.wt, w.ht, w.aw, w.ah];
  if (r.ad) {
    if (w.drag === "w") w.aw = clampN(Math.round(gx - f[0]), 0, r.amax);
    if (w.drag === "h") w.ah = clampN(Math.round(gy - f[1]), 0, r.amax);
  } else {
    var F = FMAX[id], k = function (v, mx) { return clampN(Math.round(v * 10), 5, mx); };
    if (w.drag === "w") w.wt = k(gx / f[0], F[0]);
    if (w.drag === "h") w.ht = k(gy / f[1], F[1]);
    if (w.drag === "c") { var v = k((gx * f[0] + gy * f[1]) / (f[0] * f[0] + f[1] * f[1]), Math.min(F[0], F[1])); w.wt = v; w.ht = v; }   /* the corner moves along its own ray: one factor for both sides */
  }
  if (p[0] !== w.wt || p[1] !== w.ht || p[2] !== w.aw || p[3] !== w.ah) { sfx.tick(); liveSay(); }
}
function keyIn(c) {
  var w = S.w, cx = stepId() === "cross" ? w.cx : null, b;
  if (cx && !cx.pairs.length) { softMiss(tr("mPair1")); return; }
  b = cx ? cx.bufs[cx.act] : w.buf;
  if (c === "del") b = b.slice(0, -1); else if (b.length < 3) b = (b === "0" ? "" : b) + c;
  if (cx) cx.bufs[cx.act] = b; else w.buf = b; sfx.tick();
}
function tapTile(i) {
  var c = S.w.cx, V = tilesOf(roundOf());
  if (c.sel < 0) { c.sel = i; sfx.tick(); return; }
  var a = c.sel; c.sel = -1; if (a === i) return;
  if (!isDiag(a, i)) { softMiss(tr("mPair")); return; }
  for (var k = 0; k < c.pairs.length; k++) if (c.pairs[k].indexOf(a) >= 0) { c.act = k; say(tr("mHave"), "info"); return; }   /* the two cross pairs share no number: a used number means that pair is already chosen */
  if (c.pairs.length >= 2) return;
  c.pairs.push([a, i]); c.act = c.pairs.length - 1; sfx.tick(); say(tr("lvPair", { a: V[a], b: V[i] }), "info");
}
function resetCross() { S.w.cx = { pairs: [], sel: -1, bufs: ["", ""], act: 0 }; sfx.tick(); say(stageSay(), "info"); }

/* ---- drawing helpers ---- */
function sfChip(g, x, y, text, o) {   /* a left-aligned readout chip; returns its width */
  o = o || {}; var size = o.size || "micro", h = o.h || 52, pad = 20, ic = o.icon ? 40 : 0, wd = measure(text, T[size]) + pad * 2 + ic;
  var cg = grp(g, o.own ? { "data-own": "1" } : {});
  el("rect", { x: x, y: y, width: wd, height: h, rx: h / 2, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, cg);
  if (o.icon) badge(cg, x + pad + 14, y + h / 2, 15, o.icon === "ok");
  txt(cg, text, x + pad + ic, y + h / 2 + T[size] * 0.35, { size: size, fill: o.ink || C.ink });
  return wd;
}
function chipW(text, o) { o = o || {}; return measure(text, T[o.size || "micro"]) + 40 + (o.icon ? 40 : 0); }
function badge(g, cx, cy, rr, ok) {   /* a tick in green or a cross in coral: drawn only after Check */
  el("circle", { cx: cx, cy: cy, r: rr, fill: ok ? C.good : C.coral, stroke: "#fff", "stroke-width": rr > 18 ? 4 : 0 }, g);
  if (ok) tickMark(g, cx, cy + 1, rr, "#fff");
  else { var q = rr * 0.42; el("path", { d: "M" + (cx - q) + " " + (cy - q) + " l" + 2 * q + " " + 2 * q + " M" + (cx + q) + " " + (cy - q) + " l" + -2 * q + " " + 2 * q, stroke: "#fff", "stroke-width": Math.max(4, rr * 0.27), "stroke-linecap": "round" }, g); }
}
function halo(t) { t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function verdict(r, id, w) { return S.closed ? (sameShape(r, id, w) ? "on" : "off") : "hide"; }
function indText(st) { return tr(st === "on" ? "sameYes" : st === "off" ? "sameNo" : "sameQ"); }
function indChip(g, x, y, st) {
  if (st === "hide") return sfChip(g, x, y, tr("sameQ"), { size: "label", ink: C.inkSoft });
  if (st === "on") return sfChip(g, x, y, tr("sameYes"), { size: "label", icon: "ok", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
  return sfChip(g, x, y, tr("sameNo"), { size: "label", icon: "no", fill: "#FDECE8", stroke: C.coralDark, ink: C.coralDark });
}
function sideLabels(r, id, w, f, d) {   /* the two lengths, from the drawn figure (with the child's own factor or added squares on an action step) */
  var fw = showF(r, id), wl = fmt(f[0]), hl = fmt(f[1]);
  if (d[0] !== f[0]) wl += " → " + fmt(d[0]); if (d[1] !== f[1]) hl += " → " + fmt(d[1]);
  if (fw) { wl += "  (×" + fmt(w.wt / 10) + ")"; hl += "  (×" + fmt(w.ht / 10) + ")"; }
  if (r.ad && !isPick(id)) { wl += "  (+" + w.aw + ")"; hl += "  (+" + w.ah + ")"; }
  return [wl, hl];
}
function labTpl(r, id) {   /* the widest height label this step can show: the figure never shifts while a dot is dragged */
  var f = figFor(r, id), e = stepExt(r, id, S.w), s = fmt(f[1]) + " → " + fmt(e[1] + 0.5);
  if (showF(r, id)) s += "  (×0.0)"; if (r.ad && !isPick(id)) s += "  (+" + r.amax + ")";
  return measure(s, T.micro) + 46;
}
/* ---- the figure on its unit grid. O = the bottom-left corner (fixed); u = board units per grid square ---- */
function drawFig(g, L, r, id, w) {
  var ext = L.ext, u = L.u, O = L.O, f = figFor(r, id), d = dimsOf(r, id, w), st = verdict(r, id, w), i;
  var fg = grp(g, { "data-fig": "1" }), fw = ext[0] * u, fh = ext[1] * u;
  el("rect", { x: O[0], y: O[1] - fh, width: fw, height: fh, fill: "#FFFEFA", stroke: "#CFC8B4", "stroke-width": 3 }, fg);
  var gd = ""; for (i = 1; i < ext[0]; i++) gd += "M" + (O[0] + i * u) + " " + (O[1] - fh) + "v" + fh; for (i = 1; i < ext[1]; i++) gd += "M" + O[0] + " " + (O[1] - i * u) + "h" + fw;
  el("path", { d: gd, stroke: "#E8E1CB", "stroke-width": 2, fill: "none", "pointer-events": "none" }, fg);
  if (S.closed && !r.ad) {   /* the ray through the ORIGINAL corner (a same-shape figure has its corner on it): it is the "why", so it waits for Check */
    var t = Math.min(ext[0] / f[0], ext[1] / f[1]);
    el("line", { x1: O[0], y1: O[1], x2: O[0] + f[0] * t * u, y2: O[1] - f[1] * t * u, stroke: C.purple, "stroke-width": 3, "stroke-dasharray": "4 11", opacity: 0.6 }, fg);
  }
  var col = st === "on" ? C.good : st === "off" ? C.coralDark : C.accent, fill = st === "on" ? C.goodPale : st === "off" ? "#FDECE8" : C.accentPale;
  var X = O[0], Y = O[1] - d[1] * u, WW = d[0] * u, HH = d[1] * u;
  el("rect", { x: X, y: Y, width: WW, height: HH, fill: fill, "fill-opacity": 0.9, stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, fg);
  el("rect", { x: O[0], y: O[1] - f[1] * u, width: f[0] * u, height: f[1] * u, fill: "none", stroke: "#5B6475", "stroke-width": 4, "stroke-dasharray": "12 9" }, fg);   /* the ghost: the original outline, left behind */
  el("line", { x1: X, y1: O[1], x2: X + WW, y2: O[1], stroke: C.purple, "stroke-width": 10, "stroke-linecap": "round" }, fg);   /* width side purple, height side orange: the dot that pulls a side has its colour */
  el("line", { x1: X, y1: O[1], x2: X, y2: Y, stroke: C.warm, "stroke-width": 10, "stroke-linecap": "round" }, fg);
  var lb = sideLabels(r, id, w, f, d), own = isPick(id) ? {} : { "data-own": "1" };
  halo(txt(grp(fg, own), lb[0], X + WW / 2, O[1] + 52, { size: "micro", anchor: "middle", fill: C.purple }));
  halo(txt(grp(fg, own), lb[1], X - 34, O[1] - HH / 2 + 11, { size: "micro", anchor: "end", fill: C.warmDark }));
  return { X: X, Y: Y, WW: WW, HH: HH };
}
function handle(g, name, cx, cy, col, dir) {   /* a drag dot: drawn LAST, a 104-unit finger target, arrows on it say which way it goes */
  var h = grp(g, { "data-drag": name });
  el("circle", { cx: cx, cy: cy, r: 52, fill: "transparent" }, h);
  el("circle", { cx: cx, cy: cy, r: 25, fill: col, stroke: "#fff", "stroke-width": 5 }, h);
  var a = dir === "h" ? [1, 0] : dir === "v" ? [0, 1] : [0.71, -0.71], q = 11, p = [-a[1], a[0]], s = "";
  [1, -1].forEach(function (sg) { var tx = cx + sg * a[0] * q, ty = cy + sg * a[1] * q; s += "M" + (cx - sg * a[0] * 2) + " " + (cy - sg * a[1] * 2) + " L" + tx + " " + ty + " M" + (tx - sg * a[0] * 6 + p[0] * 6) + " " + (ty - sg * a[1] * 6 + p[1] * 6) + " L" + tx + " " + ty + " L" + (tx - sg * a[0] * 6 - p[0] * 6) + " " + (ty - sg * a[1] * 6 - p[1] * 6); });
  el("path", { d: s, fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round", "stroke-linejoin": "round", "pointer-events": "none" }, h);
  SK.h[name] = [cx, cy];
}
function chipsOf(r, id, w) {   /* the readouts beside the figure: the Same-shape light (waits for Check), the ratio, and per-step evidence */
  var f = figFor(r, id), d = dimsOf(r, id, w), st = verdict(r, id, w), out = [{ ind: st }];
  out.push({ t: tr("ratio") + " " + fmt(f[0]) + " : " + fmt(f[1]) + "  →  " + fmt(d[0]) + " : " + fmt(d[1]) });
  if (id === "pickC") {   /* the child's own two products (from the cross step); the "≠" verdict comes after Check */
    var V = tilesOf(r); w.cx.pairs.forEach(function (pr, k) { out.push({ t: V[pr[0]] + " × " + V[pr[1]] + " = " + (w.cx.bufs[k] || "?"), own: true }); });
    if (S.closed) { var cp = crossProds(r); out.push({ t: tr("neq", { p: cp[0], q: cp[1] }), icon: "no", fill: "#FDECE8", stroke: C.coralDark, ink: C.coralDark }); }
  }
  if (id === "pickB" && S.closed) [[tr("wLbl"), w.wt], [tr("hLbl"), w.ht]].forEach(function (p) { out.push({ t: p[0] + " ×" + fmt(p[1] / 10), icon: "ok", fill: C.goodPale, stroke: C.good, ink: C.goodDark }); });
  return out;
}
function chipTplW(r, id) {   /* the widest chip column this step can need (so nothing moves when a value or the language changes) */
  var e = stepExt(r, id, S.w), f = figFor(r, id), m = Math.max(chipW(tr("sameYes"), { size: "label", icon: 1 }), chipW(tr("sameNo"), { size: "label", icon: 1 }), chipW(tr("sameQ"), { size: "label" }));
  m = Math.max(m, chipW(tr("ratio") + " " + fmt(f[0]) + " : " + fmt(f[1]) + "  →  " + fmt(e[0] + 0.5) + " : " + fmt(e[1] + 0.5)));
  if (id === "pickC") m = Math.max(m, chipW("00 × 00 = 000"), chipW(tr("neq", { p: "00", q: "00" }), { icon: 1 }));
  if (id === "pickB") m = Math.max(m, chipW(tr("wLbl") + " ×0.5", { icon: 1 }), chipW(tr("hLbl") + " ×0.5", { icon: 1 }));
  return m;
}
function layoutFig(r, id, w, ax, aw, top, bot) {   /* the biggest grid square that fits the area: the figure fills the board */
  var ext = stepExt(r, id, w), LW = labTpl(r, id), u = Math.floor(Math.min((bot - top) / ext[1], (aw - LW - 70) / ext[0], 96));
  var fw = ext[0] * u, O0 = ax + LW + Math.max(0, Math.floor((aw - LW - 70 - fw) / 2));
  SK.u = u; SK.O = [O0, bot]; SK.ext = ext;
  return { u: u, O: [O0, bot], ext: ext };
}
function drawMain(g, bw, bh, r, id, w) {   /* an action step or a one-figure question: figure + chip column (or chip row, whichever lets the figure grow more) */
  var cs = chipsOf(r, id, w), CW = chipTplW(r, id), bot = bh - 92, n = cs.length, top = 46;
  var rowW = cs.reduce(function (a, c) { return a + (c.ind ? chipW(indText(c.ind), { size: "label", icon: c.ind !== "hide" }) : chipW(c.t, c)) + 16; }, 0);
  var ext = stepExt(r, id, w), LW = labTpl(r, id);
  var uCol = Math.min((bot - top) / ext[1], (bw - 88 - CW - 30 - LW - 70) / ext[0]), uRow = rowW <= bw - 88 && n <= 3 ? Math.min((bot - top - 70) / ext[1], (bw - 88 - LW - 70) / ext[0]) : 0;
  var L = uRow > uCol ? layoutFig(r, id, w, 44, bw - 88, top + 70, bot) : layoutFig(r, id, w, 44, bw - 88 - CW - 30, top, bot);
  var fr = drawFig(g, L, r, id, w), x = uRow > uCol ? 44 : bw - 44 - CW, y = top;
  cs.forEach(function (c) {
    var wd = c.ind ? indChip(g, x, y, c.ind) : sfChip(g, x, y, c.t, c);
    if (uRow > uCol) x += wd + 16; else y += 64;
  });
  return fr;
}
function drawTwo(g, bw, bh, items) {   /* two figures at ONE scale, for comparing (pickD: the square and the figure; pickF: the two factor pairs) */
  var X = 44, half = (bw - 88) / 2, top = items[0].chip ? 176 : 116, bot = bh - 92, ext = [0, 0];
  items.forEach(function (it) { ext[0] = Math.max(ext[0], it.base[0], it.d[0]); ext[1] = Math.max(ext[1], it.base[1], it.d[1]); });
  var u = Math.floor(Math.min((bot - top) / ext[1], (half - 170) / ext[0], 90)), fg = grp(g, { "data-fig": "1" });
  items.forEach(function (it, k) {
    var hx = X + k * half, fw = it.d[0] * u, ox = hx + 30 + Math.max(0, Math.floor((half - 170 - fw) / 2)), oy = bot, st = S.closed ? (it.same ? "on" : "off") : "hide";
    var col = st === "on" ? C.good : st === "off" ? C.coralDark : C.accent, fill = st === "on" ? C.goodPale : st === "off" ? "#FDECE8" : C.accentPale;
    txt(g, it.title, hx + 30, 86, { size: "label", fill: C.accentDark, maxw: half - 60 });
    if (it.chip) sfChip(g, hx + 30, 106, it.chip, { size: "micro" });
    el("rect", { x: ox, y: oy - it.d[1] * u, width: fw, height: it.d[1] * u, fill: fill, "fill-opacity": 0.9, stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, fg);
    el("rect", { x: ox, y: oy - it.base[1] * u, width: it.base[0] * u, height: it.base[1] * u, fill: "none", stroke: "#5B6475", "stroke-width": 4, "stroke-dasharray": "12 9" }, fg);
    el("line", { x1: ox, y1: oy, x2: ox + fw, y2: oy, stroke: C.purple, "stroke-width": 10, "stroke-linecap": "round" }, fg);
    el("line", { x1: ox, y1: oy, x2: ox, y2: oy - it.d[1] * u, stroke: C.warm, "stroke-width": 10, "stroke-linecap": "round" }, fg);
    halo(txt(fg, fmt(it.base[0]) + " → " + fmt(it.d[0]), ox + fw / 2, oy + 52, { size: "micro", anchor: "middle", fill: C.purple }));
    halo(txt(fg, fmt(it.base[1]) + " → " + fmt(it.d[1]), ox + fw + 18, oy - it.d[1] * u / 2 + 11, { size: "micro", fill: C.warmDark }));
    if (S.closed) badge(fg, ox + fw, oy - it.d[1] * u, 24, it.same);
  });
}
function drawKeys(g, x, y, id, w) {   /* [display | delete] (or [Reset | delete] on the cross step) over 5 x 2 digit keys */
  var off = S.closed, i, d;
  if (id === "cross") bbtn(g, "reset", "Reset", x, y, 440, 104, tr("reset"), resetCross, { kind: "ghost", size: "label", disabled: off || (!w.cx.pairs.length && w.cx.sel < 0) });
  else {
    el("rect", { x: x, y: y, width: 440, height: 104, rx: 26, fill: "#fff", stroke: off ? C.good : C.accent, "stroke-width": 5 }, g);
    txt(g, tr("kHeight"), x + 22, y + 52 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 250, sizes: ["micro"] });
    txt(grp(g, { "data-own": "1" }), w.buf === "" ? "?" : w.buf, x + 418, y + 52 + T.xl * 0.35, { size: "xl", anchor: "end", fill: w.buf === "" ? C.inkSoft : C.ink, maxw: 150, sizes: ["xl", "prompt"] });
  }
  var db = bbtn(g, "k:del", "delete", x + 448, y, 104, 104, null, function () { keyIn("del"); }, { kind: "ghost", disabled: off });
  var cx = x + 500, cy = y + 52, kc = off ? C.inkSoft : C.accent;
  el("path", { d: "M" + (cx + 24) + " " + cy + " H" + (cx - 22) + " M" + (cx - 22) + " " + cy + " l16 -16 M" + (cx - 22) + " " + cy + " l16 16", fill: "none", stroke: kc, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, db);
  for (i = 0; i < 10; i++) {
    d = (i + 1) % 10;
    bbtn(g, "k:" + d, String(d), x + (i % 5) * 112, y + 112 + Math.floor(i / 5) * 112, 104, 104, String(d), (function (dd) { return function () { keyIn(String(dd)); }; })(d), { kind: "ghost", size: "xl", sizes: ["xl", "prompt"], disabled: off });
  }
}
function drawCross(g, bw, bh, r, w) {   /* the old and new ratios as four tiles; the child taps a pair across and types its product */
  var V = tilesOf(r), c = w.cx, aw = bw - 88 - KW - 40, tW = 160, tH = 132, colon = 56, gapY = 96, eqW = measure("00 × 00 =", T.prompt) + 16, prW = eqW + 130;
  var total = 2 * tW + colon + 40 + prW, x0 = 44 + Math.max(0, Math.floor((aw - total) / 2)), y0 = Math.max(84, Math.floor((bh - 2 * tH - gapY) / 2) + 18), fg = grp(g, { "data-fig": "1" }), i;
  var pos = []; for (i = 0; i < 4; i++) { var row = i < 2 ? 0 : 1, colI = i % 2; pos.push([x0 + colI * (tW + colon), y0 + row * (tH + gapY)]); }
  [tr("oldL"), tr("newL")].forEach(function (s, k) { txt(fg, s, x0 + 6, y0 + k * (tH + gapY) - 12, { size: "label", fill: C.inkSoft, maxw: tW, sizes: ["label", "micro"] }); txt(fg, ":", x0 + tW + colon / 2, y0 + k * (tH + gapY) + tH / 2 + 18, { size: "xl", anchor: "middle", fill: C.ink }); });
  var lc = [C.purple, C.warm];
  c.pairs.forEach(function (pr, k) {   /* the cross line from tile edge to tile edge, so it never strikes a number */
    var a = pos[pr[0]], b = pos[pr[1]], top = a[1] < b[1] ? a : b, bo = a[1] < b[1] ? b : a, s = top[0] < bo[0] ? 1 : -1;
    el("line", { x1: top[0] + tW / 2 + s * 36, y1: top[1] + tH + 8, x2: bo[0] + tW / 2 - s * 36, y2: bo[1] - 8, stroke: lc[k], "stroke-width": 7, "stroke-linecap": "round" }, fg);
  });
  for (i = 0; i < 4; i++) {
    var used = c.pairs.some(function (pr) { return pr.indexOf(i) >= 0; });
    bbtn(fg, "tile:" + i, String(V[i]), pos[i][0], pos[i][1], tW, tH, String(V[i]), (function (ii) { return function () { tapTile(ii); }; })(i), { kind: used ? "warm" : "ghost", selected: c.sel === i, size: "display", sizes: ["display", "xl"], disabled: S.closed, dim: false, r: 26 });
  }
  var px = x0 + 2 * tW + colon + 40, ph = 96;
  [0, 1].forEach(function (k) {
    var py = Math.floor(bh / 2) + (k ? 14 : -14 - ph), pr = c.pairs[k], act = !S.closed && c.act === k && pr;
    var lab = pr ? V[pr[0]] + " × " + V[pr[1]] + " =" : "? × ? =";
    txt(fg, lab, px, py + ph / 2 + 14, { size: "prompt", fill: pr ? lc[k] : C.inkSoft });
    var bx = px + eqW, og = grp(fg, { "data-own": "1" });
    el("rect", { x: bx, y: py, width: 130, height: ph, rx: 22, fill: "#fff", stroke: act ? C.accent : C.hair, "stroke-width": act ? 5 : 3 }, og);
    txt(og, c.bufs[k] || "?", bx + 65, py + ph / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: c.bufs[k] ? C.ink : C.inkSoft });
    if (pr && !S.closed) { var hb = grp(fg, {}); el("rect", { x: px - 10, y: py - 4, width: bx + 140 - px, height: ph + 8, fill: "transparent" }, hb); mkTap(hb, "prow:" + k, "product " + (k + 1), A(function () { c.act = k; sfx.tick(); }), false); }
  });
  SK.tiles = pos.map(function (p) { return [p[0] + tW / 2, p[1] + tH / 2]; });
}
function pairsItems() { return PAIRS.map(function (pr, k) { return { title: tr("pairW", { p: k ? "B" : "A" }), base: PAIR_BASE, d: [PAIR_BASE[0] * pr[0], PAIR_BASE[1] * pr[1]], same: pr[0] === pr[1], chip: tr("wLbl") + " ×" + fmt(pr[0]) + "   " + tr("hLbl") + " ×" + fmt(pr[1]) }; }); }
function sqItems(r) { var a = r.addN; return [{ title: tr("sqT"), base: r.sq, d: [r.sq[0] + a, r.sq[1] + a], same: true }, { title: tr("figT"), base: r.fig, d: [r.fig[0] + a, r.fig[1] + a], same: false }]; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { wt: 10, ht: 10, aw: 0, ah: 0, buf: "", drag: null, s0: [10, 10, 0, 0], cx: { pairs: [], sel: -1, bufs: ["", ""], act: 0 } }; },
  task: function (r, id) {
    if (id === "stretch") return tr("tStretch", { w: r.fig[0], h: r.fig[1] });
    if (id === "match") return tr("tMatch");
    if (id === "shrink") return tr("tShrink", { a: 0.5 });
    if (id === "add") return tr("tAdd", { a: r.addN, w: r.fig[0], h: r.fig[1] });
    if (id === "cross") return tr("tCross");
    if (id === "sq") return tr("tSq", { a: r.addN });
    if (id === "rect") return tr("tRect", { a: r.addN, w: r.fig[0], h: r.fig[1] });
    if (id === "wide") return tr("tWide", { n: r.tw });
    if (id === "type") return tr("tType");
    if (id === "tall") return tr("tTall");
    if (id === "near") return tr("tNear", { a: 2, b: 2.1 });
    if (id === "pickC" || id === "pickD") return tr(PK[id].q, { a: r.addN });
    return tr(PK[id].q);
  },
  say: function (r, id) { var m = modeOf(id); return m === "pick" ? tr("sPick") : m === "ad" ? tr("sAdd") : id === "cross" ? tr("sCx") : m === "key" ? tr("sKey") : tr("sSl"); },
  ready: function (r, id, w) {
    var m = modeOf(id);
    if (m === "sl") return w.wt !== w.s0[0] || w.ht !== w.s0[1];
    if (m === "ad") return w.aw !== w.s0[2] || w.ah !== w.s0[3];
    if (id === "cross") return w.cx.pairs.length === 2 && w.cx.bufs[0] !== "" && w.cx.bufs[1] !== "";
    if (m === "key") return w.buf !== "";
    return true;
  },
  judge: function (r, id, w) {
    var m = modeOf(id);
    if (m === "sl") { var N = NEED[id]; var ok = (N[0] == null || w.wt === N[0]) && (N[1] == null || w.ht === N[1]) && (N[1] != null || w.ht === w.s0[1]); return ok ? null : { a: fmt(w.wt / 10), b: fmt(w.ht / 10) }; }
    if (m === "ad") return w.aw === r.addN && w.ah === r.addN ? null : { a: w.aw };
    if (id === "cross") {
      var V = tilesOf(r);
      for (var k = 0; k < 2; k++) { var pr = w.cx.pairs[k]; if (Number(w.cx.bufs[k]) !== V[pr[0]] * V[pr[1]]) return { a: V[pr[0]], b: V[pr[1]] }; }
      return null;
    }
    return Number(w.buf) === typeAns(r) ? null : { b: w.buf };
  },
  reveal: function (r, id, w) {
    var m = modeOf(id);
    if (m === "sl") { var N = NEED[id]; if (N[0] != null) w.wt = N[0]; w.ht = N[1] != null ? N[1] : w.s0[1]; }
    if (m === "ad") { w.aw = r.addN; w.ah = r.addN; }
    if (id === "cross") { var cp = crossProds(r); w.cx = { pairs: [[0, 3], [1, 2]], sel: -1, bufs: [String(cp[0]), String(cp[1])], act: 1 }; }
    else if (m === "key") w.buf = String(typeAns(r));
  },
  pick: function (r, id) { var p = PK[id]; return { opts: p.opts.map(function (k) { return tr(k); }), ans: tr(p.ans) }; },
  truth: function (r) { var id = r.steps[r.steps.length - 1]; return isPick(id) ? tr(PK[id].ans) : ""; },
  msg: function (r, id, kind, j) {
    var z = Z(r, id), m = modeOf(id), N = NEED[id], f = r.fig;
    if (m === "pick") {
      if (kind === "right") return tr(id === "pickA" ? "rA" : id === "pickC" ? "rC" : id === "pickD" ? "rD" : id === "pickF" ? "rF" : "rB", { p: id === "pickF" ? "A" : z.p, q: z.q });
      if (kind === "ans") return tr("aPick");
      var ok = typeof S.chosen === "number" ? PK[id].opts[S.chosen] : null, mk = ok && MISS[id] ? MISS[id][ok] : null;   /* the message is about the option the child picked */
      return mk ? tr(mk, { w: f[0], h: f[1], lw: fmt(f[0] / 2), lh: fmt(f[1] / 2) }) : tr("mPick");
    }
    if (m === "sl") {
      var rr = N[0] == null ? "" : fmt(N[0] / 10), ss = N[1] == null ? "1" : fmt(N[1] / 10);
      if (kind === "right") {
        if (id === "stretch") return tr("rStretch", { w: f[0], nw: fmt(f[0] * 2), h: f[1] });
        if (id === "match") return tr("rMatch", { a: 2, w: f[0], h: f[1] });
        if (id === "shrink") return tr("rShrink", { nw: fmt(f[0] / 2), nh: fmt(f[1] / 2) });
        if (id === "wide") return tr("rWide", { n: r.tw });
        if (id === "tall") return tr("rTall", { th: typeAns(r), a: fmt(r.tw / f[0]) });
        return tr("rNear", { a: 2, b: 2.1 });
      }
      if (kind === "ans") return id === "wide" ? tr("aWide", { r: rr, n: r.tw }) : id === "tall" ? tr("aTall", { s: ss, th: typeAns(r) }) : tr("aSl", { r: rr, s: ss });
      return tr({ stretch: "mSt", match: "mMt", shrink: "mSh", wide: "mWd", tall: "mTl", near: "mNe" }[id], { a: id === "near" ? 2 : 0.5, b: 2.1, n: r.tw });
    }
    if (m === "ad") {
      var ff = figFor(r, id);
      if (kind === "right") return tr("rAdd", { w: ff[0], h: ff[1], nw: ff[0] + r.addN, nh: ff[1] + r.addN });
      if (kind === "ans") return tr("aAdd", { r: r.addN, nw: ff[0] + r.addN, nh: ff[1] + r.addN });
      return tr("mAdd", { r: r.addN });
    }
    if (id === "cross") return kind === "right" ? tr("rCross", { p: z.p, q: z.q }) : kind === "ans" ? tr("aCross", { w: f[0], h2: z.h2, p: z.p, h: f[1], nw: z.nw, q: z.q }) : tr("mCross", { a: j.a, b: j.b });
    var fa = fmt(r.tw / f[0]);
    return kind === "right" ? tr("rType", { h: f[1], a: fa, th: typeAns(r) }) : kind === "ans" ? tr("aType", { th: typeAns(r) }) : tr("mType", { h: f[1], b: j.b });
  },
  hints: function (r, id, w) {
    var z = Z(r, id, w), f = figFor(r, id), s = { w: f[0], h: f[1], nw: z.nw, nh: z.nh, a: z.a, b: z.b, h2: z.h2, p: z.p, q: z.q, n: r.tw, th: r.tw ? typeAns(r) : "" };
    var map = {
      stretch: ["hSt1", "hSt2", "hSt3"], pickA: ["hA1", "hA2", "hA3"], match: ["hMt1", "hMt2", "hMt3"], shrink: ["hSh1", "hSh2", "hSh3"], pickB: ["hB1", "hB2", "hB3"],
      add: ["hAd1", "hAd2", "hAd3"], cross: ["hCx1", "hCx2", "hCx3"], pickC: ["hC1", "hC2", "hC3"], sq: ["hSq1", "hAd2", "hAd3"], rect: ["hRc1", "hAd2", "hAd3"], pickD: ["hD1", "hD2", "hD3"],
      wide: ["hWd1", "hWd2", "hWd3"], type: ["hTy1", "hTy2", "hTy3"], tall: ["hTl1", "hTl2", "hTl3"], near: ["hNe1", "hNe2", "hNe3"], pickE: ["hE1", "hE2", "hE3"], pickF: ["hF1", "hF2", "hF3"]
    };
    if (id === "pickA") { s.nw = fmt(f[0] * 2); }
    if (id === "pickB") { s.nw = fmt(f[0] / 2); s.nh = fmt(f[1] / 2); }
    if (r.ad) s.a = r.addN;
    return map[id].map(function (k) { return tr(k, s); });
  },
  onStep: function (r, id, w) {
    w.buf = ""; w.drag = null;
    if (r.sq && id === "rect") { w.aw = 0; w.ah = 0; }
    if (id === "cross") w.cx = { pairs: [], sel: -1, bufs: ["", ""], act: 0 };
    w.s0 = [w.wt, w.ht, w.aw, w.ah];
  },
  working: function (r) {
    var f = r.fig, cp = r.ad ? crossProds(r) : null;
    if (r.id === "stretch") return [tr("wA1", { w: f[0], h: f[1] }), tr("wA2", { nw: fmt(f[0] * 2), h: f[1] }), tr("wA3", { nw: fmt(f[0] * 2), nh: fmt(f[1] * 2), w: f[0], h: f[1] })];
    if (r.id === "shrink") return [tr("wB1", { a: 0.5, w: f[0], h: f[1], nw: fmt(f[0] / 2), nh: fmt(f[1] / 2) }), tr("wB2", { w: f[0], h: f[1], nw: fmt(f[0] / 2), nh: fmt(f[1] / 2) }), tr("wB3")];
    if (r.id === "add") return [tr("wC1", { a: r.addN, w: f[0], h: f[1], nw: f[0] + r.addN, nh: f[1] + r.addN }), tr("wC2", { w: f[0], h2: f[1] + r.addN, p: cp[0] }), tr("wC3", { h: f[1], nw: f[0] + r.addN, q: cp[1] })];
    if (r.id === "square") return [tr("wD1", { s: r.sq[0], s2: r.sq[0] + r.addN }), tr("wD2", { w: f[0], h: f[1], nw: f[0] + r.addN, nh: f[1] + r.addN }), tr("wD3", { w: f[0], h2: f[1] + r.addN, p: cp[0], h: f[1], nw: f[0] + r.addN, q: cp[1] })];
    if (r.id === "repair") { var fa = fmt(r.tw / f[0]); return [tr("wE1", { n: r.tw, w: f[0], a: fa }), tr("wE2", { h: f[1], a: fa, th: typeAns(r) }), tr("wE3", { a: fa })]; }
    return [tr("wF1", { w: f[0], nw: f[0] * 2, h: f[1], nh: fmt(f[1] * 2.1) }), tr("wF2"), tr("wF3")];
  },
  snap: function (r, w, id) {
    var d = dimsOf(r, id, w);
    return { widthFactor: r.ad ? null : w.wt / 10, heightFactor: r.ad ? null : w.ht / 10, addedToWidth: r.ad ? w.aw : null, addedToHeight: r.ad ? w.ah : null, newWidth: d[0], newHeight: d[1],
      originalWidth: figFor(r, id)[0], originalHeight: figFor(r, id)[1], shapeKept: S.closed ? sameShape(r, id, w) : null, typed: id === "cross" ? w.cx.bufs.slice() : w.buf };
  },
  solve: function (r, id, w) { S.guide = null; if (!isPick(id)) this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    var m = modeOf(id); S.guide = null;
    if (m === "sl") { var W2 = { stretch: [20, 15], match: [20, 15], shrink: [7, 8], wide: [20, 10], tall: [30, 27], near: [20, 22] }[id]; w.wt = W2[0]; w.ht = W2[1]; }
    if (m === "ad") { w.aw = r.addN; w.ah = r.addN === 1 ? 2 : 1; }
    if (id === "cross") w.cx = { pairs: [[0, 3], [1, 2]], sel: -1, bufs: ["11", "11"], act: 1 };
    else if (m === "key") w.buf = "7";
  },
  guideKey: function (r) { return r.ad ? "add" : "drag"; },
  guide: function (r) { return r.ad ? [{ pic: "add", t: tr("g4") }, { pic: "cross", t: tr("g5") }] : [{ pic: "w", t: tr("g1") }, { pic: "h", t: tr("g2") }, { pic: "c", t: tr("g3") }]; },
  guideArt: function (g, pic, cx, cy) {
    if (pic === "cross") {
      [[-1, -1, "3"], [1, -1, "7"], [-1, 1, "5"], [1, 1, "9"]].forEach(function (p) { el("rect", { x: cx + p[0] * 56 - 40, y: cy + p[1] * 34 - 26, width: 80, height: 52, rx: 12, fill: "#fff", stroke: C.accentLight, "stroke-width": 3 }, g); txt(g, p[2], cx + p[0] * 56, cy + p[1] * 34 + 11, { size: "micro", anchor: "middle", fill: C.ink }); });
      el("line", { x1: cx - 30, y1: cy - 6, x2: cx + 30, y2: cy + 6, stroke: C.purple, "stroke-width": 5, "stroke-linecap": "round" }, g);
      return;
    }
    var x0 = cx - 80, y0 = cy + 50, ww = 110, hh = 80;
    el("rect", { x: x0, y: y0 - hh, width: 70, height: 60 * hh / 80, fill: "none", stroke: "#5B6475", "stroke-width": 3, "stroke-dasharray": "8 6" }, g);
    el("rect", { x: x0, y: y0 - hh, width: ww, height: hh, fill: C.accentPale, stroke: C.accent, "stroke-width": 4 }, g);
    el("line", { x1: x0, y1: y0, x2: x0 + ww, y2: y0, stroke: C.purple, "stroke-width": 7, "stroke-linecap": "round" }, g);
    el("line", { x1: x0, y1: y0, x2: x0, y2: y0 - hh, stroke: C.warm, "stroke-width": 7, "stroke-linecap": "round" }, g);
    var at = pic === "h" ? [x0, y0 - hh, C.warm] : pic === "c" ? [x0 + ww, y0 - hh, C.accent] : [x0 + ww, y0, C.purple];
    if (pic === "add") { el("circle", { cx: x0 + ww, cy: y0, r: 14, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g); at = [x0, y0 - hh, C.warm]; }
    el("circle", { cx: at[0], cy: at[1], r: 16, fill: at[2], stroke: "#fff", "stroke-width": 4 }, g);
    var dv = pic === "h" || pic === "add" ? [0, -1] : pic === "c" ? [0.71, -0.71] : [1, 0];
    el("path", { d: "M" + (at[0] + dv[0] * 26) + " " + (at[1] + dv[1] * 26) + " l" + dv[0] * 34 + " " + dv[1] * 34, stroke: at[2], "stroke-width": 5, "stroke-linecap": "round" }, g);
  },
  introArt: function (g, x, y, w, h) { var O = [x + w / 2 - 70, y + h - 60]; el("rect", { x: O[0], y: O[1] - 120, width: 90, height: 120, fill: "none", stroke: "#7A8499", "stroke-width": 5, "stroke-dasharray": "12 9" }, g); el("rect", { x: O[0], y: O[1] - 120, width: 180, height: 120, fill: C.accentPale, stroke: C.accent, "stroke-width": 6 }, g); },
  pointer: function (kind, x, y, name) {
    var w = S.w, m = modeOf(stepId());
    if (m !== "sl" && m !== "ad") return;
    if (kind === "down") { if (name === "w" || name === "h" || (name === "c" && m === "sl")) { w.drag = name; dragTo(x, y); } }
    else if (kind === "move" && w.drag) dragTo(x, y);
    else if (kind === "up" || kind === "cancel") w.drag = null;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w, m = modeOf(id);
    SK.h = {}; SK.tiles = [];
    if (id === "pickF") { drawTwo(g, bw, bh, pairsItems()); return; }
    if (id === "pickD") { drawTwo(g, bw, bh, sqItems(r)); return; }
    var ky = Math.floor((bh - KH) / 2) - 6;
    if (id === "cross") { drawCross(g, bw, bh, r, w); drawKeys(g, bw - 44 - KW, ky, id, w); return; }
    if (m === "key") { var L = layoutFig(r, id, w, 44, bw - 88 - KW - 40, 46, bh - 92); drawFig(g, L, r, id, w); drawKeys(g, bw - 44 - KW, ky, id, w); return; }
    var fr = drawMain(g, bw, bh, r, id, w);
    if (S.closed || m === "pick") return;   /* a question step draws no dot that looks draggable */
    var hg = grp(g, {});   /* the dots go on top of everything */
    if (m === "ad") { handle(hg, "h", fr.X, fr.Y, C.warm, "v"); handle(hg, "w", fr.X + fr.WW, SK.O[1], C.purple, "h"); }
    else { handle(hg, "h", fr.X, fr.Y, C.warm, "v"); handle(hg, "w", fr.X + fr.WW, SK.O[1], C.purple, "h"); handle(hg, "c", fr.X + fr.WW, fr.Y, C.accent, "d"); }
  },
  geo: function () { return { u: SK.u, O: SK.O, ext: SK.ext, h: SK.h, tiles: SK.tiles }; },
  pts: function (id) { return isPick(id) ? [40, 20] : [60, 30]; },
  secrets: function (r, id, w) {   /* what must not be on screen before the child answers THIS step */
    var o = [tr("sameYes"), tr("sameNo")];
    if (id === "pickB") o.push("×0.5");
    if (id === "cross") { var cp = crossProds(r); o.push(String(cp[0]), String(cp[1])); }
    if (id === "pickC") { var c2 = crossProds(r); o.push(tr("neq", { p: c2[0], q: c2[1] })); }
    if (id === "type") o.push(String(typeAns(r)));
    return o;
  },
  selfcheck: function () {   /* every stored answer re-derived by a second route */
    var bad = [], k;
    RR.forEach(function (r) {
      var f = r.fig;
      if (r.id === "stretch") { if (f[0] * NEED.stretch[0] / 10 !== 2 * f[0] || NEED.stretch[1] !== 10) bad.push("stretch target is not twice as wide"); if (NEED.match[0] !== NEED.match[1]) bad.push("match factors differ"); if (NEED.stretch[0] === NEED.stretch[1]) bad.push("pickA: stretched figure keeps its shape"); }
      if (r.id === "shrink" && (NEED.shrink[0] !== 5 || NEED.shrink[1] !== 5)) bad.push("shrink target is not 0.5 and 0.5");
      if (r.id === "add") { var cp = crossProds(r), V = tilesOf(r); if (cp[0] !== V[0] * V[3] || cp[1] !== V[1] * V[2]) bad.push("cross products"); if ((f[0] + r.addN) * f[1] === (f[1] + r.addN) * f[0]) bad.push("pickC: adding kept the shape"); if (r.addN > r.amax - 1) bad.push("add target sits on the grid edge"); }
      if (r.id === "square") { var a = r.addN; if ((r.sq[0] + a) * r.sq[1] !== (r.sq[1] + a) * r.sq[0]) bad.push("square lost its shape"); if ((f[0] + a) * f[1] === (f[1] + a) * f[0]) bad.push("pickD: the figure kept its shape"); }
      if (r.id === "repair") { var th = typeAns(r); if (th !== Math.round(th) || th / f[1] !== r.tw / f[0]) bad.push("repair height " + th); if (f[0] * NEED.wide[0] / 10 !== r.tw || NEED.tall[1] * f[1] / 10 !== th) bad.push("repair targets"); }
      if (r.id === "near" && NEED.near[0] === NEED.near[1]) bad.push("near factors equal");
      if (!r.ad) for (var sid in NEED) if (r.steps.indexOf(sid) >= 0) { var N = NEED[sid], F = FMAX[sid]; if (N[0] >= F[0] || (N[1] != null ? N[1] : 10) >= F[1]) bad.push(sid + " target sits on the grid edge"); }
    });
    for (k = 0; k < PAIRS.length; k++) if ((PAIRS[k][0] === PAIRS[k][1]) !== (k === 0)) bad.push("pickF pair " + k);
    for (k = 5; k <= 30; k++) for (var j = 5; j <= 30; j++) { var ww = { wt: k, ht: j, aw: 0, ah: 0 }; if (sameShape(RR[0], "stretch", ww) !== (k === j)) { bad.push("sameShape " + k + "," + j); k = 99; break; } }
    return bad;
  },
  pillKeys: {
    sSl: 0, sAdd: 0, sCx: 0, sKey: 0, sPick: 0, lvF: { a: 2.5, b: 0.5 }, lvL: { nw: 12, nh: 24.5 }, lvAdd: { nw: 12, nh: 12 }, lvPair: { a: 3, b: 9 }, mPair: 0, mPair1: 0, mHave: 0,
    rA: 0, rStretch: { w: 3, nw: 6, h: 5 }, rMatch: { a: 2, w: 3, h: 5 }, rShrink: { nw: 2, nh: 3 }, rB: 0, rAdd: { w: 3, h: 7, nw: 10, nh: 10 }, rCross: { p: 27, q: 35 }, rC: { p: 27, q: 35 },
    rD: 0, rWide: { n: 12 }, rType: { h: 7, a: 3, th: 21 }, rTall: { th: 21, a: 3 }, rNear: { a: 2, b: 2.1 }, rF: { p: "A" },
    mPick: 0, mA1: 0, mB1: 0, mB2: { w: 4, h: 6, lw: 2, lh: 3 }, mC1: 0, mC2: 0, mD1: { w: 3, h: 5 }, mD2: 0, mE1: 0, mE2: 0, mF1: 0, mF2: 0,
    mSt: 0, mMt: 0, mSh: { a: 0.5 }, mWd: { n: 12 }, mTl: 0, mNe: { a: 2, b: 2.1 }, mAdd: { r: 4 }, mCross: { a: 7, b: 5 }, mType: { h: 7, b: 999 },
    aPick: 0, aSl: { r: 2, s: 2.1 }, aWide: { r: 3, n: 12 }, aTall: { s: 3, th: 21 }, aAdd: { r: 4, nw: 10, nh: 10 }, aCross: { w: 3, h2: 9, p: 27, h: 7, nw: 5, q: 35 }, aType: { th: 21 },
    hA1: 0, hA2: 0, hA3: { nw: 6, h: 5, w: 3 }, hSt1: 0, hSt2: 0, hSt3: { w: 3 }, hMt1: 0, hMt2: 0, hMt3: { w: 3, nw: 6, h: 5 }, hSh1: 0, hSh2: 0, hSh3: { a: 0.5 }, hB1: 0, hB2: 0, hB3: { nw: 2, w: 4, nh: 3, h: 6 },
    hAd1: 0, hAd2: { a: 4 }, hAd3: { a: 4 }, hCx1: 0, hCx2: 0, hCx3: 0, hC1: 0, hC2: 0, hC3: { p: 27, q: 35 }, hSq1: { a: 4 }, hRc1: 0, hD1: { w: 3, h: 5 }, hD2: 0, hD3: { w: 3, h: 5, nw: 7, nh: 9 },
    hWd1: 0, hWd2: 0, hWd3: { n: 12 }, hTy1: { n: 12, w: 4 }, hTy2: 0, hTy3: { h: 7 }, hTl1: 0, hTl2: 0, hTl3: { th: 21 }, hNe1: { a: 2 }, hNe2: { b: 2.1 }, hNe3: 0, hE1: 0, hE2: 0, hE3: 0, hF1: 0, hF2: 0, hF3: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "scale_figure_stretcher" });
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
