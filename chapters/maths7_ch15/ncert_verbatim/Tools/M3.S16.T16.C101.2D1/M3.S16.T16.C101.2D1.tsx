// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch15_viral_newtools/class7_ch15_trick_tracer.html ("Trick Tracer", M3.S16.T16.C101.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S16.T16.C101.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Trick Tracer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Trick Tracer"></svg>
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
/* Trick Tracer · M3.S16.T16.C101.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 15.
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
var TOOL_ID = "M3.S16.T16.C101.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function choose(v) { if (S.closed || !isPick(stepId())) return; clearPraise(); S.chosen = v; sfx.tick(); R.lastAct = now(); invalidate(); }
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
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); }
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  if (!animating()) { post({ type: "state", state: snapshot() }); saveProgress(); }
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "c7ch15:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- shared kit: the ch 15 ALGEBRA block is at the END of this file (Q fractions, L linear forms, keypad). The geometry helpers below are left over from the ch 14 kit and may be ignored.
   (original header) constructions kit (shared by all eight ch 1 tools)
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
  o = o || {}; var leg = o.leg || 330, d = dist(P, Q), m = midP(P, Q), hgt = o.hgt != null ? o.hgt : Math.max(60, Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * (o.view || 0.5));
  /* o.up = the unit direction the hinge stands off the chord (default straight up the screen). Straight up is wrong for a VERTICAL chord: the hinge lands on the
     chord's own line and both legs overlap into one stick, so a tool that measures a steep chord passes the side (the perpendicular to PQ) and, optionally, o.hgt. */
  var up = o.up || [0, -1], H = [m[0] + up[0] * hgt, m[1] + up[1] * hgt];
  var cg = grp(g, { "pointer-events": "none" }), steel = "#8794A6", hi = "#E3EAF2", dark = "#4A5A70";
  function legLine(a, b, extra) { gline(cg, a, b, dark, 17); gline(cg, a, b, steel, 12); gline(cg, a, b, hi, 4); }
  /* shadow of the head on the sheet */
  gline(cg, [P[0] + 8, P[1] + 8], [Q[0] + 8, Q[1] + 8], "#1D2330", 7).setAttribute("opacity", 0.10);   /* the shadow of the span on the sheet */
  legLine(H, P); legLine(H, Q);
  var uQ = unitP(subP(Q, H));
  if (o.up) { var uN = unitP(subP(P, H)), nN = [-uN[1], uN[0]], bN = subP(P, mulP(uN, 40)); el("path", { d: pathOf([addP(bN, mulP(nN, 9)), P, subP(bN, mulP(nN, 9))]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg); }   /* the needle, along its own leg */
  else el("path", { d: pathOf([[P[0] - 8, P[1] - 36], P, [P[0] + 8, P[1] - 36]]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg);   /* the needle */
  var tipLen = 46, a2 = addP(Q, mulP(uQ, -tipLen)), pencilCol = o.pencil || C.purple;
  gline(cg, a2, Q, "#F6E9D0", 15); gline(cg, addP(Q, mulP(uQ, -16)), Q, pencilCol, 13);   /* pencil: wood then lead */
  el("circle", { cx: Q[0], cy: Q[1], r: 6, fill: "#2B2F3A" }, cg);
  gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], dark, 12); gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], steel, 8);   /* the stem and its knob */
  el("circle", { cx: H[0] + up[0] * 46, cy: H[1] + up[1] * 46, r: 15, fill: steel, stroke: dark, "stroke-width": 3 }, cg);
  el("circle", { cx: H[0], cy: H[1], r: 15, fill: hi, stroke: dark, "stroke-width": 4 }, cg);
  return H;
}
function pencilHandle(g, Q, name, on) {   /* the grab target on the pencil end of the compass */
  var h = grp(g, { "data-drag": name }); el("circle", { cx: Q[0], cy: Q[1], r: 40, fill: "transparent" }, h);
  if (on) el("circle", { cx: Q[0], cy: Q[1], r: 24, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h); return h;
}

/* ---- where a compass reads best. A compass measuring a chord PQ lies on the sheet with its hinge standing off the chord; straight up the screen is wrong for a steep chord (see compassDraw),
        so hingeFor() picks the side of PQ AWAY from the vertex V (it never lands on the figure), lowers the hinge to the room that side has, and only when there is none uses the other side.
        lim = the sheet {L, R, T, B}. Returns the options for compassDraw. chipSpotFor() finds a place for the opening's readout chip beside the knob, never on it. ---- */
function roomAlong(P, ang, lim) {   /* the distance from P to the edge of the sheet along ang (degrees) */
  var c = Math.cos(ang * D2R), s = Math.sin(ang * D2R), t = 1e9;
  if (c > 1e-6) t = Math.min(t, (lim.R - P[0]) / c); else if (c < -1e-6) t = Math.min(t, (lim.L - P[0]) / c);
  if (s > 1e-6) t = Math.min(t, (lim.B - P[1]) / s); else if (s < -1e-6) t = Math.min(t, (lim.T - P[1]) / s);
  return Math.max(t, 0);
}
function hingeFor(P, Q, V, lim) {
  var d = dist(P, Q), u = unitP(subP(Q, P)), n = [-u[1], u[0]], m = midP(P, Q), leg = Math.max(d * 1.25, 190), hgt0 = Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * 0.85;
  if (dotP(n, subP(m, V)) < 0) n = mulP(n, -1);
  function room(v) { return roomAlong(m, angOf([0, 0], v), lim) - 72; }   /* the knob and its stem need ~72 beyond the hinge */
  var rA = room(n), rB = room(mulP(n, -1));
  if (rA < Math.max(0.45 * d, 70) && rB > rA) { n = mulP(n, -1); rA = rB; }
  return { up: n, hgt: Math.max(Math.min(hgt0, rA), 40), leg: leg };
}
function chipSpotFor(H, up, cw, lim) {
  var tries = [0, 60, -60, 110, -110, 180], i, v, c;
  for (i = 0; i < tries.length; i++) {
    v = rotP(up, tries[i]); c = addP(H, mulP(v, 61 + 18 + Math.abs(v[0]) * cw + Math.abs(v[1]) * 24));
    if (c[0] - cw >= lim.L && c[0] + cw <= lim.R && c[1] - 24 >= lim.T && c[1] + 24 <= lim.B) return c;
  }
  return [clampN(H[0], lim.L + cw, lim.R - cw), clampN(H[1] + 90, lim.T + 26, lim.B - 26)];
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


/* ================================================================ ch 15 ALGEBRA KIT (shared by all ten tools; read-only for a tool author)
   Exact fractions  Q(n,d) -> {n,d}      linear forms  mkLin(a,b) -> {a:Q,b:Q} (NOT named L: shell.js has a layout object `var L`) meaning  a*v + b      keypad + typed-answer helpers.
   The minus sign is the real one, U+2212, in every string drawn or typed. Digits stay Latin. */
function Q(n, d) { d = d == null ? 1 : d; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; return { n: n / g, d: d / g }; }
function qAdd(a, b) { return Q(a.n * b.d + b.n * a.d, a.d * b.d); }
function qSub(a, b) { return Q(a.n * b.d - b.n * a.d, a.d * b.d); }
function qMul(a, b) { return Q(a.n * b.n, a.d * b.d); }
function qDiv(a, b) { return b.n === 0 ? null : Q(a.n * b.d, a.d * b.n); }          /* null = division by zero */
function qNeg(a) { return Q(-a.n, a.d); }
function qEq(a, b) { return a.n === b.n && a.d === b.d; }
function qIsInt(a) { return a.d === 1; }
function qNum(a) { return a.n / a.d; }
function qStr(a) { return (a.n < 0 ? "\u2212" : "") + Math.abs(a.n) + (a.d === 1 ? "" : "/" + a.d); }   /* -11/5 -> "\u221211/5" */
function parseQ(str) {   /* what a child typed ("-3", "11/5", "2.5") -> Q, or null when it is not a number yet ("", "-", "3/") */
  var t = String(str == null ? "" : str).replace(/[\u2212\u2013\u2014]/g, "-").replace(/\s+/g, ""), m;
  if ((m = /^(-?)(\d+)\/(\d+)$/.exec(t))) return +m[3] === 0 ? null : Q((m[1] ? -1 : 1) * +m[2], +m[3]);
  if ((m = /^(-?)(\d+)\.(\d+)$/.exec(t))) return Q((m[1] ? -1 : 1) * +(m[2] + m[3]), Math.pow(10, m[3].length));
  if ((m = /^(-?)(\d+)\.?$/.exec(t))) return Q((m[1] ? -1 : 1) * +m[2]);
  return null;
}
function mkLin(a, b) { return { a: a == null ? Q(0) : (typeof a === "number" ? Q(a) : a), b: b == null ? Q(0) : (typeof b === "number" ? Q(b) : b) }; }
function lAdd(p, q) { return { a: qAdd(p.a, q.a), b: qAdd(p.b, q.b) }; }
function lSub(p, q) { return { a: qSub(p.a, q.a), b: qSub(p.b, q.b) }; }
function lScale(p, k) { return { a: qMul(p.a, k), b: qMul(p.b, k) }; }
function lDiv(p, k) { return k.n === 0 ? null : { a: qDiv(p.a, k), b: qDiv(p.b, k) }; }
function lEval(p, x) { return qAdd(qMul(p.a, x), p.b); }
function lStr(p, v) {   /* "5x \u2212 4", "x", "\u2212x + 3", "11", "0", "(3/2)x + 1" */
  v = v || "x"; var out = "", a = p.a, b = p.b, k;
  if (a.n !== 0) {
    k = a.n === a.d ? "" : (a.n === -a.d ? "\u2212" : (a.d === 1 ? qStr(a) : (a.n < 0 ? "\u2212(" + Math.abs(a.n) + "/" + a.d + ")" : "(" + qStr(a) + ")")));
    out = k + v;
  }
  if (b.n !== 0 || a.n === 0) out += a.n === 0 ? qStr(b) : (b.n < 0 ? " \u2212 " : " + ") + qStr(Q(Math.abs(b.n), b.d));
  return out;
}
function solveLin(left, right) {   /* left = right  ->  {kind:"one", x:Q} | {kind:"none"} (e.g. x+4 = x+5) | {kind:"all"} */
  var d = lSub(left, right);
  if (d.a.n === 0) return d.b.n === 0 ? { kind: "all" } : { kind: "none" };
  return { kind: "one", x: qDiv(qNeg(d.b), d.a) };
}
function typeKey(cur, key, o) {   /* o = {max:7, neg:true, frac:true, dec:false} -> the new typed string. Pure. */
  o = o || {}; cur = String(cur || "");
  if (key === "back") return cur.slice(0, -1);
  if (key === "clear") return "";
  if (key === "\u2212") return o.neg !== false && cur === "" ? key : cur;
  if (key === "/") return o.frac !== false && /^\u2212?\d+$/.test(cur) ? cur + "/" : cur;
  if (key === ".") return o.dec && /^\u2212?\d+$/.test(cur) ? cur + "." : cur;
  if (/^\d$/.test(key)) return cur.length >= (o.max || 7) || /^(\u2212?)0$/.test(cur) ? (/^(\u2212?)0$/.test(cur) ? cur.slice(0, -1) + key : cur) : cur + key;
  return cur;
}
function qDraw(parent, q, cx, cy, size, fill) {   /* a Q drawn as a stacked fraction (\u2212 in front when negative); returns its width */
  var neg = q.n < 0, n = Math.abs(q.n), mw = neg ? measure("\u2212", size) + 8 : 0, w;
  if (q.d === 1) { txt(parent, qStr(q), cx, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size); return measure(qStr(q), size); }
  w = Math.max(measure(String(n), size), measure(String(q.d), size)) + 14;
  var x0 = cx - (mw + w) / 2;
  if (neg) txt(parent, "\u2212", x0 + (mw - 8) / 2, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  frac(parent, n + "/" + q.d, x0 + mw + w / 2, cy, size, fill); return mw + w;
}
function typedBox(g, x, y, w, h, str, o) {   /* the answer box: placeholder o.ph while empty, the typed text (a fraction like 11/5 drawn stacked) otherwise. o = {ok, bad, size} */
  o = o || {}; var sz = o.size ? T[o.size] : T.xl;
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: o.bad ? C.coral : (o.ok ? C.good : C.accent), "stroke-width": 4 }, g);
  if (!str) { if (o.ph) txt(g, o.ph, x + 24, y + h / 2 + T.label * 0.35, { size: "label", fill: C.inkSoft, weight: REG, maxw: w - 48 }); return; }
  var q = /^\u2212?\d+\/\d+$/.test(str) ? parseQ(str) : null;
  if (q && q.d !== 1 && h >= sz * 1.9) qDraw(g, q, x + w / 2, y + h / 2 - sz * 0.05, sz, o.ok ? C.goodDark : C.ink);
  else txt(g, str, x + w / 2, y + h / 2 + sz * 0.35, { anchor: "middle", fill: o.ok ? C.goodDark : C.ink, size: o.size || "xl", maxw: w - 40, sizes: [o.size || "xl", "prompt", "label"] });
}
function keypadSize(n, cols, kw, kh, gap) { kw = kw || TOUCH; kh = kh || TOUCH; gap = gap == null ? 8 : gap; var rows = Math.ceil(n / cols); return { w: cols * kw + (cols - 1) * gap, h: rows * kh + (rows - 1) * gap, rows: rows }; }
function keypad(g, x, y, o) {   /* o = {keys:[..], cols, kw, kh, gap, off, backOff, onKey}. Every key is >= 104 units. A key named "back" is the delete icon, "clear" a "C".
                                   Default keys: 1..9 0 \u2212 / back. Key ids are "k:<key>" (for the QA / gesture scripts). Returns the {w,h} it occupied. */
  o = o || {}; var keys = o.keys || ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "\u2212", "/", "back"], cols = o.cols || keys.length, kw = Math.max(o.kw || TOUCH, TOUCH), kh = Math.max(o.kh || TOUCH, TOUCH), gap = o.gap == null ? 8 : o.gap;
  keys.forEach(function (key, n) {
    var kx = x + (n % cols) * (kw + gap), ky = y + Math.floor(n / cols) * (kh + gap), fn = function () { o.onKey(key); };
    if (key === "back") mkIconBtn(g, "k:back", "delete", kx, ky, kw, kh, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, fn, { kind: "ghost", disabled: o.off || o.backOff });
    else bbtn(g, "k:" + key, key === "/" ? "slash" : (key === "\u2212" ? "minus" : (key === "clear" ? "clear" : key)), kx, ky, kw, kh, key === "clear" ? "C" : key, fn, { kind: "ghost", size: "xl", disabled: o.off });
  });
  return keypadSize(keys.length, cols, kw, kh, gap);
}
// TITLE: Trick Tracer
// KEY: trick_tracer
// PICS: hero_trick

/* NCERT Ganita Prakash Grade 7 ch 15 "A Tale of Equations" (book chapter 7 "Finding the Unknown"): Example 11 p.178 (Riyaz and Akash's number trick) and the Figure it Out puzzles
   Q3, Q4, Q5 (p.181), Q15, Q17 (p.188).
   Learning object: following a trick or puzzle STEP BY STEP with a number, then with a letter, gives an expression; setting the last expression equal to the result gives the equation.
   Board: a step list of operation GATES down the left, the number PATHWAY (one lane per tried number) in the middle, the LETTER column on the right, an "equals" strip under them (the
   tricks that end in a given number), and a solver. Every number shown is computed (Q / L from the algebra kit).
   Controls (doc 3.4: no steppers): a tried number is a TAP on a number card (1-9; in the first two rounds the first one IS the guess); an expression is TYPED on a small pad with a key that brings
   the line above down; "what does the last step equal" is a TAP (or a drag) on a card of the child's own trail; the answer is typed. A round costs 14-19 real clicks. */
Object.assign(STR, {
  title: ["Trick Tracer", "ट्रिक ट्रेसर", "ટ્રિક ટ્રેસર"],
  blurb: ["Follow a number through every step. Find the hidden one.", "संख्या के साथ हर चरण पार करो। छिपी संख्या ढूँढो।", "સંખ્યા સાથે દરેક પગલું પાર કરો. છુપાયેલી સંખ્યા શોધો."],
  finishTitle: ["Tricks and puzzles solved with letters", "अक्षरों से हल की गई तरकीबें और पहेलियाँ", "અક્ષરોથી ઉકેલેલી યુક્તિઓ અને કોયડા"],
  /* the step list (row labels): one line each, so they stay short; the book's full sentences are in the Working card */
  lThink: ["Think of a number", "एक संख्या सोचो", "એક સંખ્યા વિચારો"], lSub3: ["Subtract 3", "3 घटाओ", "3 બાદ કરો"], lMul4: ["Multiply by 4", "4 से गुणा करो", "4 વડે ગુણાકાર કરો"], lAdd8: ["Add 8", "8 जोड़ो", "8 ઉમેરો"],
  lUnits: ["Unit's digit", "इकाई का अंक", "એકમનો અંક"], lTens: ["Ten's: 3 less", "दहाई: 3 कम", "દશક: 3 ઓછા"], lHund: ["Hundred's: 3 less", "सैकड़ा: 3 कम", "સો: 3 ઓછા"], lSum: ["Sum of digits", "अंकों का योग", "અંકોનો સરવાળો"],
  lBrick: ["Weight of brick", "ईंट का वज़न", "ઈંટનું વજન"], lHalf: ["Half of it", "उसका आधा", "તેનો અડધો"], lPlus1: ["1 kg more", "1 kg और", "1 kg વધુ"],
  lGir: ["Height of giraffe", "जिराफ़ की ऊँचाई", "જિરાફની ઊંચાઈ"], lPlus25: ["2.5 m more", "2.5 m और", "2.5 m વધુ"],
  lNum: ["The number", "वह संख्या", "એ સંખ્યા"], lQuart: ["A quarter of it", "उसका चौथाई", "તેનો ચોથો ભાગ"], lPlus9: ["Increase by 9", "9 बढ़ाओ", "9 વધારો"],
  lPlus36: ["Increase by 36", "36 बढ़ाओ", "36 વધારો"], lTen: ["10 × the number", "संख्या का 10 गुना", "સંખ્યાનો 10 ગણો"],
  sR24: ["Final answer: 24", "अंतिम उत्तर: 24", "છેલ્લો જવાબ: 24"], sR15: ["Sum = 15", "योग = 15", "સરવાળો = 15"],
  hNum: ["Numbers", "संख्याएँ", "સંખ્યાઓ"], hLet: ["Letters", "अक्षर", "અક્ષરો"],
  eqT: ["Equation", "समीकरण", "સમીકરણ"], findT: ["Find {l}", "{l} ज्ञात करो", "{l} શોધો"],
  flagB: ["Start {t}: yours {a}, numbers {b}", "शुरुआत {t}: आपका {a}, संख्याएँ {b}", "શરૂઆત {t}: તમારું {a}, સંખ્યાઓ {b}"],
  /* the clue, always on screen (the book's own words where they fit; two lines at most while the keypad is up) */
  clue1: ["Riyaz's trick. Akash's final answer is 24.", "रियाज़ की तरकीब। आकाश का अंतिम उत्तर 24 है।", "રિયાઝની યુક્તિ. આકાશનો છેલ્લો જવાબ 24 છે."],
  clue2: ["Each digit is 3 less than the one to its right. The sum is 15.", "हर अंक अपने दाएँ वाले से 3 कम है। योग 15 है।", "દરેક અંક તેની જમણી બાજુના અંકથી 3 ઓછો છે. સરવાળો 15 છે."],
  clue3: ["The weight of a brick is 1 kg more than half its weight.", "ईंट का वज़न अपने आधे वज़न से 1 kg अधिक है।", "ઈંટનું વજન તેના અડધા વજન કરતાં 1 kg વધુ છે."],
  clue4: ["The height of a giraffe is two and a half metres more than half its height.", "जिराफ़ की ऊँचाई अपनी आधी ऊँचाई से ढाई मीटर अधिक है।", "જિરાફની ઊંચાઈ તેની અડધી ઊંચાઈ કરતાં અઢી મીટર વધુ છે."],
  clue5: ["One quarter of a number increased by 9 gives the same number.", "किसी संख्या के चौथाई में 9 जोड़ने पर वही संख्या मिलती है।", "કોઈ સંખ્યાના ચોથા ભાગમાં 9 ઉમેરતાં એ જ સંખ્યા મળે છે."],
  clue6: ["A number increased by 36 is equal to ten times itself.", "किसी संख्या में 36 जोड़ने पर वह अपने दस गुने के बराबर हो जाती है।", "કોઈ સંખ્યામાં 36 ઉમેરતાં તે પોતાના દસ ગણા જેટલી થાય છે."],
  /* the task card */
  tG1: ["Akash ends with 24. Tap a guess for his number.", "आकाश का उत्तर 24 है। उसकी संख्या का अनुमान चुनो।", "આકાશનો જવાબ 24 છે. તેની સંખ્યાનું અનુમાન પસંદ કરો."],
  tG2: ["The digits add to 15. Tap a guess for the unit's digit.", "अंकों का योग 15 है। इकाई के अंक का अनुमान चुनो।", "અંકોનો સરવાળો 15 છે. એકમના અંકનું અનુમાન પસંદ કરો."],
  tTest: ["Tap a number to send it through the steps.", "एक संख्या चुनो, उसे चरणों से गुज़ारो।", "એક સંખ્યા પસંદ કરો, તેને પગલાંમાંથી પસાર કરો."],
  tRun2: ["Now tap a different number.", "अब कोई दूसरी संख्या चुनो।", "હવે બીજી સંખ્યા પસંદ કરો."],
  tPick: ["Test w = 6. Which one is half of w?", "w = 6 लेकर देखो। इनमें से कौन w का आधा है?", "w = 6 લઈને જુઓ. આમાંથી કયું w નું અડધું છે?"],
  tLet: ["Write each step with {l}. Match the numbers.", "हर चरण {l} से लिखो। संख्याओं से मिलाओ।", "દરેક પગલું {l} થી લખો. સંખ્યાઓ સાથે મેળવો."],
  tEq: ["Make an equation: tap what the last step equals.", "समीकरण बनाओ: आख़िरी चरण किसके बराबर है, चुनो।", "સમીકરણ બનાવો: છેલ્લું પગલું શાની બરાબર છે તે પસંદ કરો."],
  tAns: ["Solve it. What is {l}?", "इसे हल करो। {l} कितना है?", "તેને ઉકેલો. {l} કેટલો છે?"],
  tSolved: ["Solved: {l} = {v}.", "हल: {l} = {v}।", "ઉકેલ: {l} = {v}."],
  /* the message pill (44 characters or fewer, every language) */
  sayRun: ["Tap a number to send it through.", "संख्या चुनो, उसे आगे भेजो।", "સંખ્યા પસંદ કરો, તેને આગળ મોકલો."],
  sayRun2: ["Tap a different number.", "कोई दूसरी संख्या चुनो।", "બીજી સંખ્યા પસંદ કરો."],
  sayLet: ["Write step {k} with {l}, then tick it.", "चरण {k} को {l} से लिखो, फिर सही दबाओ।", "પગલું {k} ને {l} થી લખો, પછી ટિક દબાવો."],
  sayLetLast: ["Write step {k} with {l}, then press Check.", "चरण {k} को {l} से लिखो, फिर जाँचें दबाओ।", "પગલું {k} ને {l} થી લખો, પછી તપાસો દબાવો."],
  sayEq: ["Tap the card the last step equals.", "आख़िरी चरण जिसके बराबर है, वह कार्ड चुनो।", "છેલ્લું પગલું જેની બરાબર, તે કાર્ડ પસંદ કરો."],
  sayAns: ["Solve it. Type {l}, then press Check.", "हल करो। {l} लिखो, फिर जाँचें दबाओ।", "ઉકેલો. {l} લખો, પછી તપાસો દબાવો."],
  sayPick: ["Look at the bricks. Pick the right one.", "ईंटों को देखो। सही उत्तर चुनो।", "ઈંટો જુઓ. સાચો જવાબ પસંદ કરો."],
  tipPrev: ["Tap the long key to reuse the line above.", "ऊपर की पंक्ति लाने के लिए लंबी कुंजी दबाओ।", "ઉપરની લીટી ફરી વાપરવા લાંબી કી દબાવો."],
  rRun1: ["{t} ends at {e}. Try a different number.", "{t} का अंत {e}। दूसरी संख्या आज़माओ।", "{t} નો અંત {e}. બીજી સંખ્યા અજમાવો."],
  rRun2: ["{t} ends at {e}. Now write the letters.", "{t} का अंत {e}। अब अक्षर लिखो।", "{t} નો અંત {e}. હવે અક્ષરો લખો."],
  mSame: ["Try a different number.", "कोई दूसरी संख्या आज़माओ।", "બીજી સંખ્યા અજમાવો."],
  mDigit: ["Hundred's digit needs 1 or more. Use 7-9.", "सैकड़े का अंक कम से कम 1 हो। 7-9 लो।", "સોનો અંક ઓછામાં ઓછો 1 હોય. 7-9 લો."],
  mParse: ["I can't read that. Check the symbols.", "यह पढ़ नहीं पाया। चिह्न जाँचो।", "આ વાંચી શકાયું નહીં. ચિહ્નો તપાસો."],
  mEq: ["That is not what it equals. Look again.", "यह उसके बराबर नहीं है। फिर देखो।", "તે તેની બરાબર નથી. ફરી જુઓ."],
  rEq: ["Equation set. Now solve for {l}.", "समीकरण बन गया। अब {l} हल करो।", "સમીકરણ બન્યું. હવે {l} ઉકેલો."],
  rCell: ["Step {k} is in. Write step {n}.", "चरण {k} हो गया। चरण {n} लिखो।", "પગલું {k} થઈ ગયું. પગલું {n} લખો."],
  rCellAll: ["All steps written. Press Check.", "सब चरण लिख दिए। जाँचें दबाओ।", "બધાં પગલાં લખ્યાં. તપાસો દબાવો."],
  rTrace: ["The letters match the numbers!", "अक्षर संख्याओं से मेल खाते हैं!", "અક્ષરો સંખ્યાઓ સાથે મેળ ખાય છે!"],
  mFlag: ["Step {k}: yours {a}, numbers {b}", "चरण {k}: आपका {a}, संख्याएँ {b}", "પગલું {k}: તમારું {a}, સંખ્યાઓ {b}"],
  ansTrace: ["The letters are filled in. Study them.", "अक्षर भर दिए हैं। इन्हें देखो।", "અક્ષરો ભરી દીધા છે. તેમને જુઓ."],
  mPlug: ["{l} = {v}: left {a}, right {b}", "{l} = {v}: बायाँ {a}, दायाँ {b}", "{l} = {v}: ડાબું {a}, જમણું {b}"],
  rSolve: ["{l} = {v}. Both sides are equal!", "{l} = {v}। दोनों पक्ष बराबर हैं!", "{l} = {v}. બંને બાજુ સરખી છે!"],
  ansSolve: ["{l} = {v} makes both sides equal.", "{l} = {v} से दोनों पक्ष बराबर होते हैं।", "{l} = {v} થી બંને બાજુ સરખી થાય છે."],
  rPick: ["Right! With w = 6, w/2 gives 3.", "सही! w = 6 पर w/2 से 3 मिलता है।", "સાચું! w = 6 પર w/2 થી 3 મળે છે."],
  mPick: ["{o} gives {v}, but half of 6 is 3.", "{o} से {v} मिलता है, पर 6 का आधा 3 है।", "{o} થી {v} મળે છે, પણ 6 નું અડધું 3 છે."],
  ansPick: ["Half of w is w/2. For 6 that is 3.", "w का आधा w/2 है। 6 के लिए यह 3 है।", "w નું અડધું w/2 છે. 6 માટે તે 3 છે."],
  /* hints, three rungs: orient, strategy, specific */
  hG1: ["What happens to the number in step 1?", "चरण 1 में संख्या के साथ क्या होता है?", "પગલું 1 માં સંખ્યાનું શું થાય છે?"],
  hG2: ["Try a number. Follow it to the end.", "एक संख्या लो। अंत तक उसका पीछा करो।", "એક સંખ્યા લો. અંત સુધી તેને અનુસરો."],
  hG3: ["Any guess is fine. We will test it.", "कोई भी अनुमान चलेगा। हम जाँचेंगे।", "કોઈ પણ અનુમાન ચાલશે. અમે તપાસીશું."],
  hN1: ["Tap a number to send it through.", "संख्या चुनो, उसे आगे भेजो।", "સંખ્યા પસંદ કરો, તેને આગળ મોકલો."],
  hN2: ["Watch it pass each gate.", "देखो, यह हर द्वार से गुज़रती है।", "જુઓ, તે દરેક દ્વારમાંથી પસાર થાય છે."],
  hN3: ["Tap a second, different number.", "एक और अलग संख्या चुनो।", "બીજી અલગ સંખ્યા પસંદ કરો."],
  hC2: ["Do the same step to the letter {l}.", "वही चरण अक्षर {l} पर करो।", "એ જ પગલું અક્ષર {l} પર કરો."],
  hC3: ["Compare your letters with the numbers.", "अपने अक्षरों को संख्याओं से मिलाओ।", "તમારા અક્ષરોને સંખ્યાઓ સાથે સરખાવો."],
  hE1: ["The last step must equal the result.", "आख़िरी चरण परिणाम के बराबर होगा।", "છેલ્લું પગલું પરિણામ જેટલું હશે."],
  hE2: ["Tap the card it equals.", "वह कार्ड चुनो जिसके बराबर है।", "તે કાર્ડ પસંદ કરો જેની બરાબર છે."],
  hE3: ["Read the clue again.", "पहेली को फिर पढ़ो।", "કોયડો ફરી વાંચો."],
  hA1: ["Undo the steps, last one first.", "चरणों को उलटो, आख़िरी पहले।", "પગલાં ઉલટાવો, છેલ્લું પહેલાં."],
  hA2: ["Do the same to both sides.", "दोनों पक्षों पर एक-सा करो।", "બંને બાજુ એકસરખું કરો."],
  hA3: ["Put your answer back to check it.", "अपना उत्तर रखकर जाँचो।", "તમારો જવાબ મૂકીને ચકાસો."],
  hA3h: ["Take {l}/2 off both sides.", "दोनों पक्षों से {l}/2 घटाओ।", "બંને બાજુથી {l}/2 બાદ કરો."],
  hP1: ["Try w = 6. What is half of 6?", "w = 6 लो। 6 का आधा क्या है?", "w = 6 લો. 6 નું અડધું શું છે?"],
  hP2: ["Which one gives that when w = 6?", "w = 6 पर कौन-सा वही देता है?", "w = 6 લેતાં કયું તે આપે છે?"],
  hP3: ["Half means divide by 2. Which one does that?", "आधा यानी 2 से भाग। कौन-सा यह करता है?", "અડધું એટલે 2 વડે ભાગ. કયું એ કરે છે?"],
  /* working card + finish panel */
  wBook1: ["Think of a number. Subtract 3 from the number. Multiply the result by 4. Add 8 to the product.", "एक संख्या सोचो। संख्या में से 3 घटाओ। परिणाम को 4 से गुणा करो। गुणनफल में 8 जोड़ो।", "એક સંખ્યા વિચારો. સંખ્યામાંથી 3 બાદ કરો. પરિણામનો 4 વડે ગુણાકાર કરો. ગુણાકારમાં 8 ઉમેરો."],
  wUndo: ["Undo: 24 ÷ 4 = 6, then 6 + 1 = 7", "उलटो: 24 ÷ 4 = 6, फिर 6 + 1 = 7", "ઉલટાવો: 24 ÷ 4 = 6, પછી 6 + 1 = 7"],
  wR2: ["Digits 2, 5, 8 make the number 258.", "अंक 2, 5, 8 से संख्या 258 बनती है।", "અંકો 2, 5, 8 થી સંખ્યા 258 બને છે."],
  cpGuess: ["You guessed {g}", "आपका अनुमान {g} था", "તમારું અનુમાન {g} હતું"],
  cpCheck: ["Left side {a}, right side {b}", "बायाँ पक्ष {a}, दायाँ पक्ष {b}", "ડાબી બાજુ {a}, જમણી બાજુ {b}"],
  cpPat: ["Ends at 4 × (start − 1)", "अंत 4 × (शुरुआत − 1) पर", "અંત 4 × (શરૂઆત − 1) પર"],
  cpNumber: ["The number is", "संख्या है", "સંખ્યા છે"],
  pkHalf: ["half of w = 3 kg", "w का आधा = 3 kg", "w નું અડધું = 3 kg"]
});

var MINUS = "−", TIMES = "×", HOP = 650, ARW = "→";
/* the shell's `var L = {bubble,...}` layout object overwrites the kit's function L(a,b) at run time, so a tool builds linear forms with its own LF */
function LF(a, b) { return { a: typeof a === "number" ? Q(a) : a, b: typeof b === "number" ? Q(b) : b }; }
function dec(q) { var s = q.d === 1 ? String(q.n) : fmt(q.n / q.d, 2); return s.replace("-", MINUS); }   /* a Q shown as an integer or a short decimal */
function uni(s) { return String(s).replace(/-/g, MINUS); }
var SEEN = { prev: false };   /* the one-time tip about the long key (doc 3.5: a guide the FIRST time only) */

/* ---- the rounds. rows[i].f = the true linear form in the letter; rows[0] is the start (the letter itself). li = the row whose value must equal the target; rhs = what it equals (a form).
        need = how many different numbers the child sends through (the book's first trick: two); guess = the first of them is the child's guess (predict first); dmin = the smallest number that is a legal case.
        tgt: const = a given number (a chip "24"), self = the first row, row = another row (chip i).   extra = the keys after the letter and + on the pad. ---- */
var RR = [
  { L: "x", steps: ["trace", "solve"], need: 2, guess: true, tG: "tG1", def: [5, 10], li: 3, rhs: LF(0, 24), rstr: "24", tgt: { k: "const", q: Q(24) }, clue: "clue1", strip: "sR24", unit: "", extra: [MINUS],
    rows: [{ lab: "lThink", f: LF(1, 0), show: "x" }, { lab: "lSub3", f: LF(1, -3), show: "x " + MINUS + " 3" }, { lab: "lMul4", f: LF(4, -12), show: "4(x " + MINUS + " 3)" }, { lab: "lAdd8", f: LF(4, -4), show: "4x " + MINUS + " 4" }],
    bad: [2, "4x " + MINUS + " 3"], work: ["wBook1", "x " + ARW + " x " + MINUS + " 3 " + ARW + " 4(x " + MINUS + " 3) = 4x " + MINUS + " 12 " + ARW + " 4x " + MINUS + " 12 + 8 = 4x " + MINUS + " 4", "4x " + MINUS + " 4 = 24 " + ARW + " 4(x " + MINUS + " 1) = 24 " + ARW + " x " + MINUS + " 1 = 6 " + ARW + " x = 7", "wUndo"],
    sec: ["4x = 28", "x " + MINUS + " 1 = 6"], hA3: "hA3" },
  { L: "u", steps: ["trace", "solve"], need: 1, guess: true, tG: "tG2", dmin: 7, def: [9, 7], li: 3, rhs: LF(0, 15), rstr: "15", tgt: { k: "const", q: Q(15) }, clue: "clue2", strip: "sR15", unit: "", extra: [MINUS],
    rows: [{ lab: "lUnits", f: LF(1, 0), show: "u" }, { lab: "lTens", f: LF(1, -3), show: "u " + MINUS + " 3" }, { lab: "lHund", f: LF(1, -6), show: "u " + MINUS + " 6" }, { lab: "lSum", f: LF(3, -9), show: "3u " + MINUS + " 9" }],
    bad: [3, "3u " + MINUS + " 6"], work: ["u, u " + MINUS + " 3, u " + MINUS + " 6 " + ARW + " 3u " + MINUS + " 9", "3u " + MINUS + " 9 = 15 " + ARW + " 3u = 24 " + ARW + " u = 8", "wR2"],
    sec: ["258", "3u = 24"], hA3: "hA3" },
  { L: "w", steps: ["pickHalf", "trace", "solve"], need: 1, guess: false, def: [6, 8], li: 2, rhs: LF(1, 0), rstr: "w", tgt: { k: "self" }, clue: "clue3", strip: null, unit: " kg", extra: ["/"],
    rows: [{ lab: "lBrick", f: LF(1, 0), show: "w" }, { lab: "lHalf", f: LF(Q(1, 2), 0), show: "w/2" }, { lab: "lPlus1", f: LF(Q(1, 2), 1), show: "w/2 + 1" }],
    bad: [1, "2w"], work: ["w " + ARW + " w/2 " + ARW + " w/2 + 1", "w/2 + 1 = w " + ARW + " 1 = w/2 " + ARW + " w = 2"], sec: ["w/2 = 1", "1 = w/2"], hA3: "hA3h" },
  { L: "h", steps: ["trace", "solve"], need: 1, guess: false, def: [6, 8], li: 2, rhs: LF(1, 0), rstr: "h", tgt: { k: "self" }, clue: "clue4", strip: null, unit: " m", extra: ["/", "."],
    rows: [{ lab: "lGir", f: LF(1, 0), show: "h" }, { lab: "lHalf", f: LF(Q(1, 2), 0), show: "h/2" }, { lab: "lPlus25", f: LF(Q(1, 2), Q(5, 2)), show: "h/2 + 2.5" }],
    bad: [1, "2h"], work: ["h " + ARW + " h/2 " + ARW + " h/2 + 2.5", "h/2 + 2.5 = h " + ARW + " 2.5 = h/2 " + ARW + " h = 5"], sec: ["h/2 = 2.5", "2.5 = h/2"], hA3: "hA3h" },
  { L: "q", steps: ["trace", "solve"], need: 1, guess: false, def: [8, 4], li: 2, rhs: LF(1, 0), rstr: "q", tgt: { k: "self" }, clue: "clue5", strip: null, unit: "", extra: ["/"],
    rows: [{ lab: "lNum", f: LF(1, 0), show: "q" }, { lab: "lQuart", f: LF(Q(1, 4), 0), show: "q/4" }, { lab: "lPlus9", f: LF(Q(1, 4), 9), show: "q/4 + 9" }],
    bad: [1, "4q"], work: ["q " + ARW + " q/4 " + ARW + " q/4 + 9", "q/4 + 9 = q " + ARW + " 9 = 3q/4 " + ARW + " q = 12"], sec: ["3q/4 = 9", "9 = 3q/4"], hA3: "hA3" },
  { L: "a", steps: ["trace", "solve"], need: 1, guess: false, def: [3, 5], li: 1, rhs: LF(10, 0), rstr: "10a", tgt: { k: "row", i: 2 }, clue: "clue6", strip: null, unit: "", extra: [MINUS],
    rows: [{ lab: "lNum", f: LF(1, 0), show: "a" }, { lab: "lPlus36", f: LF(1, 36), show: "a + 36" }, { lab: "lTen", f: LF(10, 0), show: "10a" }],
    bad: [2, "a + 10"], work: ["a " + ARW + " a + 36 and 10a", "a + 36 = 10a " + ARW + " 36 = 9a " + ARW + " a = 4"], sec: ["9a = 36", "36 = 9a"], hA3: "hA3" }
];
/* the answers are computed from the forms, never typed; the load-time pins below throw (the shell shows the error) if a form, a displayed expression or a wrong-path expression drifts */
(function () {
  var want = [7, 8, 2, 5, 12, 4];
  RR.forEach(function (r, k) {
    var sol = solveLin(r.rows[r.li].f, r.rhs), p = parseExpr(r.rstr, r.L);
    if (sol.kind !== "one" || sol.x.n !== want[k] || sol.x.d !== 1) throw new Error("trick_tracer: round " + (k + 1) + " does not solve to " + want[k]);
    r.ans = sol.x;
    if (!p || !qEq(p.a, r.rhs.a) || !qEq(p.b, r.rhs.b)) throw new Error("trick_tracer: round " + (k + 1) + " rstr");
    r.rows.forEach(function (row, i) {
      var q = parseExpr(row.show, r.L);
      if (!q || !qEq(q.a, row.f.a) || !qEq(q.b, row.f.b)) throw new Error("trick_tracer: round " + (k + 1) + " row " + i + " show differs from its form");
    });
    var bq = parseExpr(r.bad[1], r.L), bf = r.rows[r.bad[0]].f;
    if (!bq || (qEq(bq.a, bf.a) && qEq(bq.b, bf.b))) throw new Error("trick_tracer: round " + (k + 1) + " bad expression is not wrong");
  });
}());
var PICKV = [3, 12, 4], PICKO = ["w/2", "2w", "w " + MINUS + " 2"];

function rowQ(r, i, t) { return lEval(r.rows[i].f, Q(t)); }
function tgtQ(r, t) { var g = r.tgt; return g.k === "const" ? g.q : g.k === "self" ? Q(t) : rowQ(r, g.i, t); }
function lastQ(r, t) { return rowQ(r, r.li, t); }
function runMs(r) { return (r.rows.length - 1) * HOP + 350; }
function nRows(r) { return r.rows.length; }
function chipKeyOf(r) { return r.tgt.k === "const" ? "res" : r.tgt.k === "self" ? "0" : String(r.tgt.i); }   /* which card of the trail (or the given result) the last step equals */

/* ---- reading what the child typed ---- */
function pretty(s) {
  s = uni(s).replace(/\*/g, TIMES).replace(/\s+/g, "").replace(/([+−×])/g, " $1 ").replace(/\s+/g, " ").trim();
  return s.replace(/\(\s+/g, "(").replace(/\s+\)/g, ")").replace(/^− /, MINUS).replace(/\(− /g, "(" + MINUS).replace(/([+−×]) − /g, "$1 " + MINUS);
}
function parseExpr(str, letter) {   /* "4(x - 3)", "4x+8", "w/2 + 1", "1/2w", "2.5" -> L, or null when it is not a linear expression in the letter */
  var s = String(str || "").replace(/[−–—]/g, "-").replace(/[×·]/g, "*").replace(/\s+/g, ""), pos = 0, res;
  function pk() { return s.charAt(pos); }
  function mulL(p, q) { return p.a.n === 0 ? lScale(q, p.b) : q.a.n === 0 ? lScale(p, q.b) : null; }
  function numTok() { var m = /^\d+(\.\d+)?/.exec(s.slice(pos)); if (!m) return null; pos += m[0].length; return parseQ(m[0]); }
  function atom() {
    var c = pk(), e, q;
    if (c === "(") { pos++; e = expr(); if (!e || pk() !== ")") return null; pos++; return e; }
    if (c === letter) { pos++; return LF(1, 0); }
    if (/\d/.test(c)) { q = numTok(); return q ? LF(0, q) : null; }
    return null;
  }
  function unary() { var f; if (pk() === "-") { pos++; f = unary(); return f ? lScale(f, Q(-1)) : null; } return atom(); }
  function term() {
    var f = unary(), c, g;
    while (f) {
      c = pk();
      if (c === "*") { pos++; g = unary(); f = g ? mulL(f, g) : null; }
      else if (c === "/") { pos++; g = unary(); f = g && g.a.n === 0 ? lDiv(f, g.b) : null; }
      else if (c === "(" || c === letter || /\d/.test(c)) { g = atom(); f = g ? mulL(f, g) : null; }
      else break;
    }
    return f;
  }
  function expr() {
    var f = term(), c, g;
    while (f) {
      c = pk();
      if (c === "+") { pos++; g = term(); f = g ? lAdd(f, g) : null; }
      else if (c === "-") { pos++; g = term(); f = g ? lSub(f, g) : null; }
      else break;
    }
    return f;
  }
  res = s ? expr() : null; return res && pos === s.length ? res : null;
}
function firstEmpty(w) { var i; for (i = 1; i < w.cells.length; i++) if (!w.cells[i]) return i; return -1; }
function phaseOf(r, id, w) {
  if (id === "trace") return w.runs.length < r.need ? "num" : "cell";
  if (id === "solve") return w.rhsOk ? "ans" : "eq";
  return "pick";
}
function fillTrace(r, w, at) {
  var k, used = w.runs.map(function (x) { return x.t; });
  for (k = 0; w.runs.length < r.need && k < r.def.length; k++) if (used.indexOf(r.def[k]) < 0) w.runs.push({ t: r.def[k], at: at });
  if (r.guess && w.guess == null && w.runs.length) w.guess = w.runs[0].t;
  w.cells = r.rows.map(function (row) { return row.show; }); w.cur = ""; w.flag = null;
}
function topPM(p) {   /* a + or - outside every bracket: the line needs brackets when something goes in front of it */
  var d = 0, i, c;
  for (i = 0; i < p.length; i++) { c = p.charAt(i); if (c === "(") d++; else if (c === ")") d--; else if (d === 0 && (c === "+" || c === "-" || c === MINUS)) return true; }
  return false;
}

/* ---- the geometry of the table and of the right-hand panel ---- */
var LABX = 44, LABW = 306, NX = 358, NW = 92, NP = 100, KW = 104, KG = 3, PADX = 800, PADW = 6 * KW + 5 * KG;
function colsOf(lanes) { return { letX: NX + lanes * NP + 8, letW: lanes <= 1 ? 300 : 226 }; }
function padRowsOf(ph) { return ph === "cell" ? 3 : 2; }
function padTopY(bh, rows) { return bh - 44 - (rows * KW + (rows - 1) * KG); }
function fitsCell(raw, lanes) { return measure(pretty(raw), T.micro) <= colsOf(lanes).letW - 36; }
function geomT(bh, n, strip) {   /* rows grow to fill the board's height (up to 124 units), so the figure fills it on every round */
  var hdr = 40, sh = strip ? 64 : 0, gp = 6, avail = bh - 88, extra = hdr + gp + (strip ? gp + sh : 0), rh = Math.min(124, Math.floor((avail - extra) / n)), tot = extra + n * rh, y0 = 44 + Math.max(0, Math.floor((avail - tot) / 2));
  return { rh: rh, y0: y0, hdr: hdr, ry0: y0 + hdr + gp, stripY: y0 + hdr + gp + n * rh + gp, strip: sh, tot: tot, cy: function (i) { return y0 + hdr + gp + i * rh + rh / 2; } };
}
var GEO = {}, DR = null;   /* GEO: where the chips and the slot are, in board coordinates (for the selftest); DR: a chip being dragged */
KIND.purple = { fill: "#F3F2FE", ink: C.purple, stroke: C.purple };

/* ---- doing things ---- */
function doRun(t) {   /* a tap on a number card: that number travels down the pathway (in rounds 1-2 the first one is the child's guess) */
  var w = S.w, r = roundOf(), n;
  if (w.runs.length >= r.need) return;
  if (r.dmin && t < r.dmin) { softMiss(tr("mDigit")); return; }
  if (w.runs.some(function (x) { return x.t === t; })) { softMiss(tr("mSame")); return; }
  w.runs.push({ t: t, at: now() }); if (r.guess && w.runs.length === 1) w.guess = t;
  sfx.fold(); n = w.runs.length;
  say(tr(n >= r.need ? "rRun2" : "rRun1", { t: t, e: dec(lastQ(r, t)) }), "info");
}
function commitCell() {
  var w = S.w, r = roundOf(), i = firstEmpty(w), n;
  if (i < 0) return;
  if (!w.cur || !parseExpr(w.cur, r.L)) { softMiss(tr("mParse")); return; }
  w.cells[i] = pretty(w.cur); w.cur = ""; w.flag = null; sfx.pop(); n = firstEmpty(w);
  if (n < 0) say(tr("rCellAll"), "info");
  else if (n >= 2 && !SEEN.prev) say(tr("tipPrev"), "info");
  else say(tr("rCell", { k: i, n: n }), "info");
}
function insertPrev() {   /* the card that came out of the gate above goes into this gate: it is wrapped in brackets when something stands in front of it */
  var w = S.w, r = roundOf(), i = firstEmpty(w), p, nx;
  if (i < 1) return;
  p = String(w.cells[i - 1] || "").replace(/\s+/g, ""); if (w.cur && topPM(p)) p = "(" + p + ")";
  nx = w.cur + p; if (nx.length > 24 || !fitsCell(nx, r.need)) { sfx.miss(); return; }
  w.cur = nx; SEEN.prev = true; sfx.tick();
}
function onKey(k) {
  var w = S.w, r = roundOf(), id = stepId(), ph = phaseOf(r, id, w), j, nx;
  w.flag = null;
  if (ph === "ans") {   /* the answer: whole numbers, one or two digits */
    if (k === "back") w.cur = w.cur.slice(0, -1);
    else if (/^\d$/.test(k) && w.cur.length < 2) w.cur = (w.cur === "0" ? "" : w.cur) + k;
    sfx.tick(); return;
  }
  if (ph !== "cell") return;
  if (k === "ok") { commitCell(); return; }
  if (k === "prev") { insertPrev(); return; }
  if (k === "back") {   /* delete a symbol; with nothing typed, the line just before the open one comes back to be edited */
    if (w.cur) w.cur = w.cur.slice(0, -1);
    else { j = firstEmpty(w); j = j < 0 ? w.cells.length - 1 : j - 1; if (j >= 1 && w.cells[j]) { w.cur = String(w.cells[j]).replace(/\s+/g, ""); w.cells[j] = ""; } }
    sfx.tick(); return;
  }
  if (firstEmpty(w) < 0) return;   /* every step is written: the tick, delete and Check are what is left */
  nx = w.cur + k; if (nx.length > 24 || !fitsCell(nx, r.need)) { sfx.miss(); return; }
  w.cur = nx; sfx.tick();
}
function chipText(r, w, k) { return k === "res" ? dec(r.tgt.q) : (w.cells[+k] || r.rows[+k].show); }
function pickChip(k) {   /* the child says what the last step equals: a card of the trail, or the given result */
  var w = S.w, r = roundOf();
  if (k === chipKeyOf(r)) { w.rhs = chipText(r, w, k); w.rhsOk = true; w.pickK = k; w.cur = ""; sfx.ok(); say(tr("rEq", { l: r.L }), "good"); }
  else softMiss(tr("mEq"));
}
function overSlot(x, y) { var s = GEO.slot; return !!s && Math.abs(x - s.x) < s.w / 2 + 20 && Math.abs(y - s.y) < s.h / 2 + 20; }

/* ---- small drawing pieces ---- */
var STY = {
  empty: { fill: "#F6F9FD", stroke: "#C5D3E4", sw: 3, dash: "6 8" }, full: { fill: "#fff", stroke: C.accent, sw: 3 }, active: { fill: "#fff", stroke: C.accentLight, sw: 6 },
  bad: { fill: "#FDECE8", stroke: C.coral, sw: 5 }, ok: { fill: C.goodPale, stroke: C.good, sw: 4 },
  lempty: { fill: "#F8F7FE", stroke: "#CFCDF5", sw: 3, dash: "6 8" }, lfull: { fill: "#F3F2FE", stroke: C.purple, sw: 3 }, lactive: { fill: "#fff", stroke: C.purple, sw: 6 }
};
function cellBox(g, x, y, w, h, kind) { var s = STY[kind]; return el("rect", { x: x, y: y, width: w, height: h, rx: 14, fill: s.fill, stroke: s.stroke, "stroke-width": s.sw, "stroke-dasharray": s.dash || null }, g); }
function caret(g, text, cx, cy, size, w) { var tw = measure(text, T[size]); el("rect", { x: Math.min(cx + tw / 2 + 5, cx + w / 2 - 6), y: cy - T[size] * 0.62, width: 4, height: T[size] * 1.05, rx: 2, fill: C.accent }, g); }
function markOk(g, cx, cy, ok) {
  if (ok) tickMark(g, cx, cy + 4, 26, C.good);
  else el("path", { d: "M" + (cx - 13) + " " + (cy - 13) + " l26 26 M" + (cx + 13) + " " + (cy - 13) + " l-26 26", stroke: C.coral, "stroke-width": 6, "stroke-linecap": "round" }, g);
}
function backIcon(gg, cx, cy, col) {
  el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
}
/* every motion is a CSS animation with a computed (negative) delay, drawn ONCE: a redraw every frame would rebuild the page under the finger, and a redraw in the middle of a run
   must not restart it. Nothing here loops: each animation plays one time and holds its end state. */
(function () {
  var css = "@keyframes ttLit{0%{opacity:0}18%{opacity:1}75%{opacity:1}100%{opacity:0}}@keyframes ttGone{0%{opacity:1}94%{opacity:1}100%{opacity:0}}.tt-lit{opacity:0;animation:ttLit 640ms ease-out 1 both}.tt-gone{animation:ttGone linear 1 both}@keyframes ttPop{0%{opacity:0;transform:translateY(12px)}100%{opacity:1;transform:translateY(0)}}.tt-pop{animation:ttPop 520ms cubic-bezier(.2,1.2,.4,1) 1 both}@media (prefers-reduced-motion:reduce){.tt-pop,.tt-lit,.tt-gone{animation:none}.tt-lit{display:none}}", n, k, T, ks;
  for (n = 3; n <= 4; n++) {
    T = (n - 1) * HOP + 350; ks = "@keyframes ttMove" + n + "{0%{transform:translateY(0)}";
    for (k = 0; k < n - 1; k++) {
      ks += ((k * HOP + 0.3 * HOP) / T * 100).toFixed(2) + "%{transform:translateY(calc(var(--p)*" + k + "));animation-timing-function:ease-in-out}" + ((k + 1) * HOP / T * 100).toFixed(2) + "%{transform:translateY(calc(var(--p)*" + (k + 1) + "))}";
    }
    css += ks + "100%{transform:translateY(calc(var(--p)*" + (n - 1) + "))}}";
  }
  var st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
}());
function inAt(t0, delay) {   /* the fade-up of a card that arrives `delay` ms after t0; null once it has finished (the card is then simply drawn) */
  var e = now() - (t0 || 0), d = delay - e;
  return t0 && d > -600 ? { class: "tt-pop", style: "animation-delay:" + Math.round(d) + "ms" } : null;
}
function drawGateLights(g, r, runs, G, i) {   /* a soft light passes over the gate while the number goes through it */
  runs.forEach(function (run) {
    if (!run || !run.at) return; var e = now() - run.at, d = i * HOP - 120 - e;
    if (d > -700) el("rect", { x: LABX, y: G.cy(i) - (G.rh - 18) / 2, width: LABW, height: G.rh - 18, rx: 18, fill: C.accentLight, "fill-opacity": 0.55, "pointer-events": "none", class: "tt-lit", style: "animation-delay:" + Math.round(d) + "ms" }, g);
  });
}
function drawToken(g, r, run, lx, G) {   /* the number card travelling down the lane; the cards it passes pop in behind it */
  var T0 = runMs(r), e = now() - run.at, tg;
  if (!run.at || e < 0 || e >= T0) return;
  tg = grp(g, { class: "tt-gone", style: "animation-duration:" + T0 + "ms;animation-delay:-" + Math.round(e) + "ms;pointer-events:none" });
  tg = grp(tg, { style: "--p:" + G.rh + "px;animation:ttMove" + nRows(r) + " " + T0 + "ms linear 1 both;animation-delay:-" + Math.round(e) + "ms" });
  el("rect", { x: lx - 4, y: G.cy(0) - 28, width: NW + 8, height: 56, rx: 18, fill: "url(#gAccent)", "fill-opacity": 0.9, stroke: "#fff", "stroke-width": 4, filter: "url(#fCard)" }, tg);
  el("rect", { x: lx + 14, y: G.cy(0) - 18, width: NW - 28, height: 8, rx: 4, fill: "#fff", "fill-opacity": 0.45 }, tg);
}
function drawTable(g, bw, bh, r, w, mode) {   /* the figure of the trace step (and of the closed round): gates | number lanes | letter column | the "final answer" strip */
  var closed = mode === "closed", n = nRows(r), lanes = closed ? r.need + 1 : r.need, G = geomT(bh, n, !!r.strip), id = stepId(), cl = colsOf(lanes), fg = grp(g, { "data-fig": "1" });
  var ph = closed ? "closed" : phaseOf(r, id, w), runs = w.runs.slice(), fe = firstEmpty(w), ch = G.rh - 18, i, c, cy, lx, run, a, gg, s, txtS, tcol, ownG;
  if (closed) { while (runs.length < r.need) runs.push({ t: r.def[runs.length], at: 0 }); runs[r.need] = { t: r.ans.n, at: w.verify || 0 }; }
  /* header: the captions, or the flag when the columns disagree */
  if (w.flag && !closed) {
    el("rect", { x: LABX, y: G.y0, width: cl.letX + cl.letW - LABX, height: G.hdr, rx: 20, fill: "#FDECE8", stroke: C.coral, "stroke-width": 3 }, fg);
    txt(fg, tr("flagB", { t: w.flag.t, a: w.flag.a, b: w.flag.b }), LABX + 22, G.y0 + 29, { size: "micro", fill: C.coralDark, maxw: cl.letX + cl.letW - LABX - 44 });
  } else {
    txt(fg, tr("hNum"), NX + (lanes * NP - 8) / 2, G.y0 + 30, { size: "micro", weight: REG, anchor: "middle", fill: C.accent });
    txt(fg, tr("hLet"), cl.letX + cl.letW / 2, G.y0 + 30, { size: "micro", weight: REG, anchor: "middle", fill: C.purple });
  }
  for (c = 0; c < lanes; c++) el("rect", { x: NX + c * NP + 8, y: G.ry0 + 4, width: NW - 16, height: n * G.rh - 8, rx: 38, fill: "#E7EFF9" }, fg);
  for (i = 0; i < n; i++) {
    cy = G.cy(i);
    /* the gate: the step, in words */
    el("rect", { x: LABX, y: cy - ch / 2, width: LABW, height: ch, rx: 18, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, fg);
    drawGateLights(fg, r, runs, G, i);
    txt(fg, tr(r.rows[i].lab), LABX + 12, cy + T.label * 0.35, { size: "label", weight: REG, fill: C.ink, maxw: LABW - 24, sizes: ["label", "micro"] });
    /* the number lanes: the numbers the child sent through */
    for (c = 0; c < lanes; c++) {
      lx = NX + c * NP; run = runs[c];
      if (run) {
        a = inAt(run.at, i * HOP); gg = grp(fg, a || {});
        cellBox(gg, lx, cy - ch / 2, NW, ch, w.flag && w.flag.i === i && w.flag.t === run.t ? "bad" : (c === r.need ? "ok" : "full"));
        txt(gg, dec(rowQ(r, i, run.t)), lx + NW / 2, cy + T.prompt * 0.35, { size: "prompt", anchor: "middle", maxw: NW - 10, sizes: ["prompt", "label", "micro"], fill: c === r.need ? C.goodDark : C.ink });
      } else if (!closed && ph === "num" && c === w.runs.length) {
        cellBox(fg, lx, cy - ch / 2, NW, ch, i === 0 ? "active" : "empty");
        if (i === 0) txt(fg, "?", lx + NW / 2, cy + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: C.accent });
      } else cellBox(fg, lx, cy - ch / 2, NW, ch, "empty");
    }
    /* the letter column: the child's own expressions */
    ownG = null; tcol = C.ink; txtS = "";
    if (closed) { s = "ok"; txtS = w.cells[i] || r.rows[i].show; tcol = C.goodDark; }
    else if (i === 0) { s = "lfull"; txtS = r.L; tcol = C.purple; }
    else if (w.cells[i]) { s = "lfull"; txtS = w.cells[i]; ownG = 1; }
    else if (w.flag && w.flag.i === i) { s = "bad"; txtS = w.flag.text; tcol = C.coralDark; ownG = 1; }
    else if (i === fe && ph === "cell") { s = "lactive"; txtS = w.cur ? pretty(w.cur) : ""; ownG = 1; }
    else s = "lempty";
    gg = grp(fg, ownG ? { "data-own": "1" } : {});
    cellBox(gg, cl.letX, cy - ch / 2, cl.letW, ch, s);
    if (txtS) { txt(gg, txtS, cl.letX + cl.letW / 2, cy + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: tcol, maxw: cl.letW - 36, sizes: ["prompt", "label", "micro"] }); if (s === "lactive") caret(gg, txtS, cl.letX + cl.letW / 2, cy, "prompt", cl.letW); }
  }
  /* the strip: the tricks that end in a given number show it here (a tick or a cross only once the round is closed) */
  if (r.strip) {
    cy = G.stripY + G.strip / 2;
    el("rect", { x: LABX, y: G.stripY, width: LABW, height: G.strip, rx: 18, fill: C.warmPale, stroke: C.warm, "stroke-width": 3 }, fg);
    txt(fg, tr(r.strip), LABX + 12, cy + T.label * 0.35, { size: "label", weight: REG, fill: C.warmDark, maxw: LABW - 24, sizes: ["label", "micro"] });
    if (closed) for (c = 0; c < lanes; c++) { lx = NX + c * NP; run = runs[c]; if (run) { a = inAt(run.at, runMs(r) - 200); markOk(grp(fg, a || {}), lx + NW / 2, cy, qEq(lastQ(r, run.t), tgtQ(r, run.t))); } }
  }
  for (c = 0; c < lanes; c++) if (runs[c] && runs[c].at) drawToken(fg, r, runs[c], NX + c * NP, G);
  return G;
}
function drawClue(g, r, yBottom, yTop) {   /* the clue, always on screen: bottom-aligned above the keypad (yBottom) or top-aligned (yTop) */
  var room = (yBottom != null ? yBottom - 44 : 330) - 20, ml = Math.max(1, Math.floor(room / 38)), ls = wrapLines(tr(r.clue), PADW - 34, T.micro, REG).slice(0, ml), h = ls.length * 38 + 20, y = yBottom != null ? yBottom - h : yTop;
  el("rect", { x: PADX, y: y, width: PADW, height: h, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  ls.forEach(function (ln, i) { txt(g, ln, PADX + 18, y + 38 + i * 38 - 6, { size: "micro", weight: REG, fill: C.ink }); });
}
function padKey(g, k, aria, col, y, span, label, o) {
  var wd = span * KW + (span - 1) * KG, x = PADX + col * (KW + KG), b = bbtn(g, "k:" + k, aria, x, y, wd, KW, label, function () { onKey(k); }, o);
  if (o && o.kind === "purple") el("rect", { x: x, y: y, width: wd, height: KW, rx: 26, fill: "none", stroke: C.purple, "stroke-width": 3, "pointer-events": "none" }, b);
  return b;
}
function drawPad(g, bh, r, w, ph) {
  var rows = padRowsOf(ph), y0 = padTopY(bh, rows), dis = S.closed, col, i, x0, ex, span, fe = firstEmpty(w);
  if (ph === "num") {   /* nine number cards: a tap sends that number down the pathway */
    x0 = PADX + (PADW - (5 * KW + 4 * KG)) / 2;
    for (i = 0; i < 9; i++) (function (d) { bbtn(g, "k:" + d, String(d), x0 + (d - 1) % 5 * (KW + KG), y0 + Math.floor((d - 1) / 5) * (KW + KG), KW, KW, String(d), function () { doRun(d); }, { kind: "ghost", size: "xl", disabled: dis }); })(i + 1);
    return;
  }
  for (i = 1; i <= 6; i++) padKey(g, String(i), String(i), i - 1, y0, 1, String(i), { kind: "ghost", size: "xl", disabled: dis });
  [7, 8, 9, 0].forEach(function (d, k) { padKey(g, String(d), String(d), k, y0 + KW + KG, 1, String(d), { kind: "ghost", size: "xl", disabled: dis }); });
  mkIconBtn(g, "k:back", "delete", PADX + 4 * (KW + KG), y0 + KW + KG, KW, KW, backIcon, null, function () { onKey("back"); }, { kind: "ghost", disabled: dis });
  if (ph === "ans") return;
  mkIconBtn(g, "k:ok", "tick", PADX + 5 * (KW + KG), y0 + KW + KG, KW, KW, function (gg, cx, cy, c2) { tickMark(gg, cx, cy + 4, 34, c2); }, null, function () { onKey("ok"); }, { kind: "primary", disabled: dis || !w.cur });
  /* the third row: the letter, +, the extra symbols, and the long key that brings the line above down */
  ex = r.extra.length; padKey(g, r.L, "letter", 0, y0 + 2 * (KW + KG), 1, r.L, { kind: "purple", size: "xl", disabled: dis });
  padKey(g, "+", "plus", 1, y0 + 2 * (KW + KG), 1, "+", { kind: "ghost", size: "xl", disabled: dis });
  r.extra.forEach(function (k, j) { padKey(g, k, k === "/" ? "slash" : k === MINUS ? "minus" : "point", 2 + j, y0 + 2 * (KW + KG), 1, k, { kind: "ghost", size: "xl", disabled: dis }); });
  col = 2 + ex; span = 6 - col;
  padKey(g, "prev", "line above", col, y0 + 2 * (KW + KG), span, fe >= 1 ? String(w.cells[fe - 1]) : "", { kind: "purple", size: "prompt", sizes: ["prompt", "label", "micro"], disabled: dis || fe < 1 });
}
function inputBox(g, x, y, wd, h, str, o) {
  o = o || {}; var s = str ? uni(str) : "";
  el("rect", { x: x, y: y, width: wd, height: h, rx: 22, fill: o.ok ? C.goodPale : "#fff", stroke: o.ok ? C.good : o.active ? C.accentLight : C.hair, "stroke-width": o.active ? 6 : 4, "stroke-dasharray": o.dash ? "8 10" : null }, g);
  if (!s) { if (o.active) txt(g, "?", x + wd / 2, y + h / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.accent }); return; }
  txt(g, s, x + wd / 2, y + h / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: o.ok ? C.goodDark : C.ink, maxw: wd - 40, sizes: ["xl", "prompt", "label"] });
  if (o.active) caret(g, s, x + wd / 2, y + h / 2, "xl", wd);
}
function drawSolve(g, bw, bh, r, w) {   /* the equation board: the child's own trail as cards, the equation card, the answer box */
  var n = nRows(r), fg = grp(g, { "data-fig": "1" }), ph = phaseOf(r, "solve", w), x0 = 44, y0 = 44, chH = 80, cardY = y0 + chH + 20, cardH = Math.min(330, bh - 44 - cardY), bx = x0 + 28, by = cardY + 60, rowTop = by + 154;
  var items = [], i, xx = x0, size = "label", tw = 0, gapA = 34, gapR = 56, lhs = w.cells[r.li] || r.rows[r.li].show, slotX = bx + 354, drawn = [];
  for (i = 0; i < n; i++) items.push({ k: String(i), text: w.cells[i] || r.rows[i].show, own: i > 0 });
  if (r.tgt.k === "const") items.push({ k: "res", text: dec(r.tgt.q), res: true });
  function cw(it, sz) { return Math.max(110, measure(it.text, T[sz]) + 44); }
  items.forEach(function (it, k) { tw += cw(it, "label") + (k < n - 1 ? gapA : k === n - 1 && items.length > n ? gapR : 0); }); if (tw > bw - 88) size = "micro";
  GEO.chips = [];
  items.forEach(function (it, k) {
    var wd = cw(it, size), picked = w.pickK === it.k, drag = ph === "eq" ? { "data-drag": "chip:" + it.k } : {}, cg, st = it.res ? { fill: C.warmPale, stroke: C.warm } : picked ? { fill: C.goodPale, stroke: C.good } : { fill: "#F3F2FE", stroke: C.purple };
    cg = grp(fg, it.own ? Object.assign({ "data-own": "1" }, drag) : drag);
    el("rect", { x: xx, y: y0, width: wd, height: chH, rx: 26, fill: st.fill, stroke: st.stroke, "stroke-width": picked ? 5 : 3, filter: ph === "eq" ? "url(#fCard)" : null }, cg);
    txt(cg, it.text, xx + wd / 2, y0 + chH / 2 + T[size] * 0.35, { size: size, anchor: "middle", fill: it.res ? C.warmDark : picked ? C.goodDark : C.purple });
    if (ph === "eq") el("rect", { x: xx - 4, y: y0 - 12, width: wd + 8, height: chH + 24, fill: "transparent" }, cg);   /* a finger target of 104 units, drawn last */
    GEO.chips.push({ k: it.k, x: xx + wd / 2, y: y0 + chH / 2, text: it.text });
    xx += wd; if (k < n - 1) { el("path", { d: "M" + (xx + 6) + " " + (y0 + chH / 2) + " h20 m-8 -8 l8 8 l-8 8", fill: "none", stroke: C.accentLight, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, fg); xx += gapA; }
    else if (k === n - 1 && items.length > n) xx += gapR;
  });
  el("rect", { x: x0, y: cardY, width: 726, height: cardH, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3, filter: "url(#fCard)" }, fg);
  txt(fg, tr("eqT"), x0 + 28, cardY + 44, { size: "micro", weight: REG, fill: C.inkSoft });
  gg2(fg, function (q) { el("rect", { x: bx, y: by, width: 290, height: 96, rx: 22, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, q); txt(q, lhs, bx + 145, by + 48 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.goodDark, maxw: 250, sizes: ["xl", "prompt", "label"] }); });
  txt(fg, "=", bx + 322, by + 48 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.accent });
  gg2(fg, function (q) { inputBox(q, slotX, by, 290, 96, w.rhsOk ? w.rhs : "", { ok: w.rhsOk, dash: !w.rhsOk, active: false }); });
  GEO.slot = { x: slotX + 145, y: by + 48, w: 290, h: 96 };
  txt(fg, tr("findT", { l: r.L }), x0 + 28, rowTop - 14, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(fg, r.L + " =", bx + 56, rowTop + 48 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
  if (ph === "ans" && !S.closed) gg2(fg, function (q) { inputBox(q, bx + 130, rowTop, 290, 96, w.cur, { active: true }); });
  else cellBox(fg, bx + 130, rowTop, 290, 96, "empty");
  if (DR && DR.moved) {   /* the card being dragged follows the finger, drawn last */
    var it = items.filter(function (z) { return z.k === DR.k; })[0];
    if (it) { var gw = cw(it, size), gx = grp(fg, { "pointer-events": "none" }); el("rect", { x: DR.x - gw / 2, y: DR.y - chH / 2, width: gw, height: chH, rx: 26, fill: "#fff", stroke: C.purple, "stroke-width": 5, filter: "url(#fPanel)" }, gx); txt(gx, it.text, DR.x, DR.y + T[size] * 0.35, { size: size, anchor: "middle", fill: C.purple }); }
  }
  return { cardY: cardY };
}
function gg2(parent, fn) { var q = grp(parent, { "data-own": "1" }); fn(q); return q; }   /* a group the leak scan skips: the child's own values */
function drawClosed(g, bw, bh, r, w) {
  var G = drawTable(g, bw, bh, r, w, "closed"), px = 910, pw = 512, y = G.y0, x = px + 28, v = r.ans, a = lEval(r.rows[r.li].f, v), b = lEval(r.rhs, v), mw = pw - 56;
  el("rect", { x: px, y: y, width: pw, height: G.tot, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3, filter: "url(#fCard)" }, g);
  if (r.guess && w.guess != null) txt(g, tr("cpGuess", { g: w.guess }), x, y + 38, { size: "micro", weight: REG, fill: C.inkSoft, maxw: mw });
  txt(g, r.L + " = " + dec(v) + r.unit, x, y + 100, { size: "xl", fill: C.goodDark, maxw: mw });
  txt(g, tr("cpCheck", { a: dec(a), b: dec(b) }), x, y + 148, { size: "micro", weight: REG, fill: C.inkSoft, maxw: mw });
  if (r.L === "x") {
    txt(g, tr("cpPat"), x, y + 204, { size: "micro", weight: REG, fill: C.inkSoft, maxw: mw });
    w.runs.slice(0, 2).concat([{ t: v.n }]).forEach(function (rn, k) { var t = rn.t; txt(g, t + " " + ARW + " 4 " + TIMES + " (" + t + " " + MINUS + " 1) = " + dec(lastQ(r, t)), x, y + 252 + k * 42, { size: "label", fill: C.ink, maxw: mw, sizes: ["label", "micro"] }); });
    txt(g, tr("wUndo"), x, y + 244 + 3 * 42 + 22, { size: "micro", weight: REG, fill: C.accentDark, maxw: mw });
  } else if (r.L === "u") {
    txt(g, tr("cpNumber"), x, y + 210, { size: "micro", weight: REG, fill: C.inkSoft });
    [v.n - 6, v.n - 3, v.n].forEach(function (d, k) { var bxx = x + k * 112; el("rect", { x: bxx, y: y + 232, width: 96, height: 110, rx: 20, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g); txt(g, String(d), bxx + 48, y + 232 + 55 + T.display * 0.35, { size: "display", anchor: "middle", fill: C.goodDark }); });
  }
  return G;
}
function drawPick(g, bw, bh) {
  var fg = grp(g, { "data-fig": "1" }), bwid = 600, bx = (bw - bwid) / 2, y1 = Math.round(bh * 0.30), h = 104;
  function brick(x, y, wd, hh) {
    el("rect", { x: x + 5, y: y + 9, width: wd, height: hh, rx: 16, fill: "#1D2330", "fill-opacity": 0.14 }, fg);
    el("rect", { x: x, y: y, width: wd, height: hh, rx: 16, fill: C.coralLight, stroke: C.coralDark, "stroke-width": 5 }, fg);
    el("rect", { x: x + 14, y: y + 12, width: wd - 28, height: 14, rx: 7, fill: "#fff", "fill-opacity": 0.32 }, fg);
  }
  txt(fg, "w = 6 kg", bx + bwid / 2, y1 - 22, { size: "xl", anchor: "middle", fill: C.ink });
  brick(bx, y1, bwid, h);
  el("line", { x1: bx + bwid / 2, y1: y1 - 4, x2: bx + bwid / 2, y2: y1 + h + 4, stroke: "#fff", "stroke-width": 5, "stroke-dasharray": "3 10", "stroke-linecap": "round" }, fg);
  var y2 = y1 + h + 90;
  el("path", { d: "M" + (bx + bwid / 2 - 6) + " " + (y1 + h + 20) + " Q" + (bx + bwid / 2 - 6) + " " + (y2 - 20) + " " + (bx + bwid / 2 - 40) + " " + (y2 - 14), fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round", "stroke-dasharray": "2 10" }, fg);
  brick(bx, y2, bwid / 2, h);
  txt(fg, tr("pkHalf"), bx + bwid / 4, y2 + h + 50, { size: "label", anchor: "middle", fill: C.ink, maxw: bwid / 2 + 120 });
}

/* ---- the independent check (ENG.selfcheck): plain arithmetic written apart from the rows, so a drifted form or a drifted answer is caught. Nothing here is randomised. ---- */
var PLAIN = [
  { rows: function (t) { return [t, t - 3, (t - 3) * 4, (t - 3) * 4 + 8]; }, fits: function (v) { return v[3] === 24; } },
  { rows: function (t) { return [t, t - 3, t - 6, (t - 6) + (t - 3) + t]; }, fits: function (v) { return v[3] === 15; } },
  { rows: function (t) { return [t, t / 2, t / 2 + 1]; }, fits: function (v) { return v[2] === v[0]; } },
  { rows: function (t) { return [t, t / 2, t / 2 + 2.5]; }, fits: function (v) { return v[2] === v[0]; } },
  { rows: function (t) { return [t, t / 4, t / 4 + 9]; }, fits: function (v) { return v[2] === v[0]; } },
  { rows: function (t) { return [t, t + 36, 10 * t]; }, fits: function (v) { return v[1] === v[2]; } }
];
var PILLKEYS = [["sayRun", {}], ["sayRun2", {}], ["sayLet", { k: 3, l: "x" }], ["sayLetLast", { k: 3, l: "x" }], ["sayEq", {}], ["sayAns", { l: "x" }], ["sayPick", {}], ["tipPrev", {}], ["rRun1", { t: 9, e: "32" }], ["rRun2", { t: 9, e: "32" }],
  ["mSame", {}], ["mDigit", {}], ["mParse", {}], ["mEq", {}], ["rEq", { l: "x" }], ["rCell", { k: 1, n: 2 }], ["rCellAll", {}], ["rTrace", {}], ["mFlag", { k: 3, a: "17", b: "−12" }], ["ansTrace", {}], ["mPlug", { l: "x", v: "12", a: "44", b: "24" }],
  ["rSolve", { l: "x", v: "7" }], ["ansSolve", { l: "x", v: "7" }], ["rPick", {}], ["mPick", { o: "w − 2", v: 4 }], ["ansPick", {}],
  ["hG1", {}], ["hG2", {}], ["hG3", {}], ["hN1", {}], ["hN2", {}], ["hN3", {}], ["hC2", { l: "x" }], ["hC3", {}], ["hE1", {}], ["hE2", {}], ["hE3", {}], ["hA1", {}], ["hA2", {}], ["hA3", {}], ["hA3h", { l: "w" }], ["hP1", {}], ["hP2", {}], ["hP3", {}]];
function selfcheck() {
  var bad = [], k, t, i, li;
  RR.forEach(function (r, k2) {
    var P = PLAIN[k2], sols = [], v, rowsOk = true;
    for (t = -400; t <= 800; t++) { v = P.rows(t / 2); if (P.fits(v)) sols.push(t / 2); }   /* every multiple of 0.5 from -200 to 400 */
    if (sols.length !== 1 || sols[0] !== qNum(r.ans)) bad.push("round " + (k2 + 1) + ": brute force finds " + JSON.stringify(sols) + ", the stored answer is " + dec(r.ans));
    for (t = -20; t <= 60; t++) { v = P.rows(t); for (i = 0; i < v.length; i++) if (Math.abs(qNum(rowQ(r, i, t)) - v[i]) > 1e-9) rowsOk = false; }
    if (!rowsOk) bad.push("round " + (k2 + 1) + ": a number-column cell differs from plain arithmetic");
    for (t = 1; t <= 9; t++) { if (typeof dec(lastQ(r, t)) !== "string") bad.push("round " + (k2 + 1) + ": no value for " + t); }
    if (r.steps.length > 3 || r.need < 1 || r.need > 2) bad.push("round " + (k2 + 1) + ": shape");
    if (r.tgt.k === "const" && !qEq(r.tgt.q, Q(r.rhs.b.n, r.rhs.b.d))) bad.push("round " + (k2 + 1) + ": the given result and the equation's right side differ");
    li = chipKeyOf(r); if (li !== "res" && !r.rows[+li]) bad.push("round " + (k2 + 1) + ": no card for the right side");
    r.sec.forEach(function (sx) { if (!sx) bad.push("round " + (k2 + 1) + ": empty secret"); });
    [0, 1, 2].forEach(function (L2) { if (wrapLines(STR[r.clue][L2], PADW - 34, T.micro, REG).length > 2) bad.push("round " + (k2 + 1) + ": the clue is over two lines in " + ["en", "hi", "gu"][L2]); });
  });
  for (k = 100; k <= 999; k++) { var h = Math.floor(k / 100), te = Math.floor(k / 10) % 10, un = k % 10; if (h === te - 3 && te === un - 3 && h + te + un === 15 && un !== RR[1].ans.n) bad.push("the three-digit puzzle has a second answer " + k); }
  if (!(258 % 10 === RR[1].ans.n && 2 + 5 + 8 === 15)) bad.push("258 is not the stored digit puzzle answer");
  Object.keys(STR).forEach(function (key) { var e = STR[key]; if (!e || e.length !== 3 || !e[0] || !e[1] || !e[2]) bad.push("string " + key + " is not in three languages"); });
  PILLKEYS.forEach(function (pk) { [0, 1, 2].forEach(function (L2) { var s = STR[pk[0]][L2], q; for (q in pk[1]) s = s.split("{" + q + "}").join(String(pk[1][q])); if (s.length > 44) bad.push("pill " + pk[0] + " [" + ["en", "hi", "gu"][L2] + "] is " + s.length + " characters"); }); });
  return bad;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var cells = [r.L], i; for (i = 1; i < r.rows.length; i++) cells.push(""); DR = null; return { runs: [], cells: cells, flag: null, cur: "", rhs: "", rhsOk: false, pickK: null, guess: null, verify: 0 }; },
  task: function (r, id, w) {
    var ph;
    if (S.closed) return tr("tSolved", { l: r.L, v: dec(r.ans) + r.unit });
    if (id === "pickHalf") return tr("tPick");
    ph = phaseOf(r, id, w);
    if (id === "trace") { if (ph === "cell") return tr("tLet", { l: r.L }); return w.runs.length === 0 ? tr(r.guess ? r.tG : "tTest") : tr("tRun2"); }
    return ph === "eq" ? tr("tEq") : tr("tAns", { l: r.L });
  },
  say: function (r, id, w) {
    var ph;
    if (id === "pickHalf") return tr("sayPick");
    ph = phaseOf(r, id, w);
    if (id === "trace") { if (ph === "num") return tr(w.runs.length === 0 ? "sayRun" : "sayRun2"); if (firstEmpty(w) < 0) return tr("rCellAll"); return tr(firstEmpty(w) === nRows(r) - 1 ? "sayLetLast" : "sayLet", { k: firstEmpty(w), l: r.L }); }
    return ph === "eq" ? tr("sayEq") : tr("sayAns", { l: r.L });
  },
  ready: function (r, id, w) {
    var fe;
    if (id === "trace") { if (w.runs.length < r.need) return false; fe = firstEmpty(w); return fe < 0 || (fe === nRows(r) - 1 && !!w.cur && !!parseExpr(w.cur, r.L)); }
    return w.rhsOk && !!parseQ(w.cur);
  },
  judge: function (r, id, w) {
    var i, k, f, t, ts, fe, got, want, v, row;
    if (id === "trace") {
      fe = firstEmpty(w); if (fe >= 0) { w.cells[fe] = pretty(w.cur); w.cur = ""; }   /* Check writes the last line down: one click fewer */
      ts = w.runs.map(function (x) { return x.t; }).concat([1, 2, 3, 4, 5, 6, 7, 8, 9]);
      for (i = 1; i < nRows(r); i++) {
        f = parseExpr(w.cells[i], r.L); row = r.rows[i].f;
        if (f && qEq(f.a, row.a) && qEq(f.b, row.b)) continue;   /* the same expression: judged by its form, so one tried number is enough */
        for (k = 0; k < ts.length; k++) { t = ts[k]; got = f ? lEval(f, Q(t)) : null; want = rowQ(r, i, t); if (!got || !qEq(got, want)) break; }
        w.flag = { i: i, t: t, a: got ? dec(got) : "?", b: dec(want), text: w.cells[i] }; w.cells[i] = ""; w.cur = ""; return { kind: "flag", i: i, a: w.flag.a, b: w.flag.b };
      }
      return null;
    }
    v = parseQ(w.cur);
    if (v && qEq(v, r.ans)) { w.verify = now(); return null; }
    return { kind: "plug", v: v };
  },
  reveal: function (r, id, w) {
    if (id === "trace") fillTrace(r, w, now());
    if (id === "solve") { w.rhs = chipText(r, w, chipKeyOf(r)); w.rhsOk = true; w.pickK = chipKeyOf(r); w.cur = dec(r.ans); w.verify = now(); }
  },
  pick: function () { return { opts: PICKO.slice(), ans: PICKO[0] }; },
  truth: function (r) { return r.L + " = " + dec(r.ans) + r.unit; },
  secrets: function (r, id, w) {   /* the answer in every form it could be drawn, never a bare digit (a digit can be a given number or a lane value) */
    var v = dec(r.ans), s;
    if (id === "pickHalf") return ["w/2"];
    s = [r.L + " = " + v, r.L + " = " + v + r.unit].concat(r.sec);
    return s;
  },
  selfcheck: selfcheck,
  msg: function (r, id, kind, j) {
    var w = S.w, o;
    if (id === "pickHalf") { if (kind === "right") return tr("rPick"); if (kind === "ans") return tr("ansPick"); o = S.chosen == null ? 1 : S.chosen; return tr("mPick", { o: PICKO[o], v: PICKV[o] }); }
    if (id === "trace") return kind === "right" ? tr("rTrace") : kind === "ans" ? tr("ansTrace") : tr("mFlag", { k: j.i, a: j.a, b: j.b });
    if (kind === "right") return tr("rSolve", { l: r.L, v: dec(r.ans) });
    if (kind === "ans") return tr("ansSolve", { l: r.L, v: dec(r.ans) });
    return tr("mPlug", { l: r.L, v: dec(j.v), a: dec(lEval(r.rows[r.li].f, j.v)), b: dec(lEval(r.rhs, j.v)) });
  },
  hints: function (r, id, w) {
    var ph = phaseOf(r, id, w);
    if (id === "pickHalf") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "trace") { if (ph === "num") return r.guess && w.runs.length === 0 ? [tr("hG1"), tr("hG2"), tr("hG3")] : [tr("hN1"), tr("hN2"), tr("hN3")]; return [tr("hG1"), tr("hC2", { l: r.L }), tr("hC3")]; }
    return ph === "eq" ? [tr("hE1"), tr("hE2"), tr("hE3")] : [tr("hA1"), tr("hA2"), tr(r.hA3, { l: r.L })];
  },
  working: function (r) { return r.work.map(function (k) { return STR[k] ? tr(k) : k; }); },
  pts: function (id) { return id === "pickHalf" ? [40, 20] : [70, 35]; },
  onStep: function (r, id, w) { w.cur = ""; w.flag = null; DR = null; },
  snap: function (r, w, id) {
    return { letter: r.L, triedNumbers: w.runs.map(function (x) { return x.t; }), expressions: w.cells.slice(1).filter(function (s) { return !!s; }), equation: w.rhsOk ? (w.cells[r.li] + " = " + w.rhs) : "", solution: id === "solve" && w.rhsOk ? w.cur : "", guess: w.guess, phase: phaseOf(r, id, w) };
  },
  solve: function (r, id, w) {
    if (id === "trace") fillTrace(r, w, 0);
    if (id === "solve") { w.rhs = chipText(r, w, chipKeyOf(r)); w.rhsOk = true; w.pickK = chipKeyOf(r); w.cur = dec(r.ans); }
  },
  wrong: function (r, id, w) {
    if (id === "trace") { fillTrace(r, w, 0); w.cells[r.bad[0]] = r.bad[1]; }
    if (id === "solve") { w.rhs = chipText(r, w, chipKeyOf(r)); w.rhsOk = true; w.pickK = chipKeyOf(r); w.cur = String(r.ans.n + 1); }
  },
  pointer: function (kind, x, y, name, moved) {   /* the cards of the child's trail: a tap puts one after the = sign, a drag does the same when it is let go over the slot */
    var w = S.w, r = roundOf(), k;
    if (stepId() !== "solve" || phaseOf(r, "solve", w) !== "eq") { DR = null; return; }
    if (kind === "down") DR = /^chip:/.test(name) ? { k: name.slice(5), x: x, y: y, moved: false } : null;
    else if (kind === "move") { if (DR) { DR.x = x; DR.y = y; DR.moved = DR.moved || moved; } }
    else if (kind === "up") { k = DR && DR.k; DR = null; if (k != null && (!moved || overSlot(x, y))) pickChip(k); }
    else DR = null;
  },
  introArt: function (g, x, y, w, h) {
    var i; for (i = 0; i < 4; i++) { el("rect", { x: x + 40 + i * 120, y: y + h / 2 - 40, width: 100, height: 80, rx: 20, fill: i % 2 ? C.accentPale : "#fff", stroke: C.accent, "stroke-width": 4 }, g); txt(g, ["?", "− 3", TIMES + " 4", "+ 8"][i], x + 90 + i * 120, y + h / 2 + 14, { size: "prompt", anchor: "middle", fill: C.accent }); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), ph, S2;
    GEO = {};
    if (isPick(id)) { drawPick(g, bw, bh); return; }
    if (S.closed) { drawClosed(g, bw, bh, r, w); return; }
    ph = phaseOf(r, id, w);
    if (id === "solve") { S2 = drawSolve(g, bw, bh, r, w); if (ph === "eq") drawClue(g, r, null, S2.cardY); else drawPad(g, bh, r, w, "ans"); }
    else { drawTable(g, bw, bh, r, w, "play"); drawClue(g, r, padTopY(bh, padRowsOf(ph)) - 10); drawPad(g, bh, r, w, ph); }
  },
  geo: function () { var w = S.w; return { phase: phaseOf(roundOf(), stepId(), w), need: roundOf().need, runs: w.runs, cells: w.cells, cur: w.cur, flag: w.flag, rhs: w.rhs, rhsOk: w.rhsOk, chips: GEO.chips || [], slot: GEO.slot || null }; },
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "trick_tracer" });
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
