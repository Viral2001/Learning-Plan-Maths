// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch15_viral_newtools/class7_ch15_both_sides_stepper.html ("Both-Sides Stepper", M2.S9.T9.C55.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S9.T9.C55.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Both-Sides Stepper board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Both-Sides Stepper"></svg>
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
/* Both-Sides Stepper · M2.S9.T9.C55.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 15.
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
var TOOL_ID = "M2.S9.T9.C55.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Both-Sides Stepper
// KEY: both_sides_stepper
// PICS: hero_stepper

/* NCERT Ganita Prakash Grade 7 ch 15 "A Tale of Equations" (platform: "Finding the Unknown"), section 7.2 (pp 169-173): solve by doing the SAME operation to both sides.
   Learning object: a line of a solution comes from the line above by ONE operation done to BOTH sides; terms come off before factors; the answer is checked in the FIRST line.
   Every line is a list of TERMS (a sign tag + a value) and every number on it is COMPUTED from those terms with the kit's exact fractions - nothing is typed in as a string.
   This file builds its linear forms with its own LF() (it does not depend on the kit's constructor).
   THE CONTROLS (doc 3.4): the child TAPS a term on the line (its number goes in the box) and DRAGS an operation chip (+ − × ÷) onto the = sign: that does it to both sides.
   Dropped on one panel only, the move is refused and the beam tips. No keypad, no switch, no Apply: the keypad appears only to type the check value. */
Object.assign(STR, {
  title: ["Both-Sides Stepper", "दोनों पक्षों पर कदम", "બંને બાજુ પગલાં"],
  blurb: ["Do the same to both sides. Keep it level.", "दोनों पक्षों पर एक-सा करो। तराज़ू बराबर रखो।", "બંને બાજુ સરખું કરો. ત્રાજવું સમતોલ રાખો."],
  finishTitle: ["Every line kept the same solution", "हर पंक्ति में हल वही रहा", "દરેક લીટીમાં ઉકેલ એ જ રહ્યો"],
  lSideW: ["Left side", "बायाँ पक्ष", "ડાબી બાજુ"], rSideW: ["Right side", "दायाँ पक्ष", "જમણી બાજુ"], bothW: ["Both sides", "दोनों पक्ष", "બંને બાજુ"],
  lOnly: ["Left side only", "केवल बायाँ पक्ष", "ફક્ત ડાબી બાજુ"], rOnly: ["Right side only", "केवल दायाँ पक्ष", "ફક્ત જમણી બાજુ"],
  noSol: ["No solution", "कोई हल नहीं", "ઉકેલ નથી"],
  tapW: ["Tap a term", "पद दबाओ", "પદને ટેપ કરો"],
  tFirst: ["Which goes first: the term or the factor? Tap it.", "पहले क्या हटेगा: पद या गुणनखंड? दबाओ।", "પહેલાં શું દૂર થશે: પદ કે અવયવ? ટેપ કરો."],
  tMinus: ["What is {a} − (−{b})?", "{a} − (−{b}) कितना होता है?", "{a} − (−{b}) કેટલા થાય?"],
  tUnk: ["Which unknown term comes off first? Tap it.", "पहले कौन-सा अज्ञात पद हटाएँ? दबाओ।", "પહેલાં કયું અજ્ઞાત પદ દૂર કરવું? ટેપ કરો."],
  tOpen: ["Open the bracket: {e} = ?", "कोष्ठक खोलो: {e} = ?", "કૌંસ ખોલો: {e} = ?"],
  tUndo: ["What undoes dividing by {n}?", "{n} से भाग को क्या उलटता है?", "{n} વડે ભાગાકારને શું ઊલટાવે?"],
  tWhy: ["{a} and {b}: how do they differ?", "{a} और {b} में क्या अंतर है?", "{a} અને {b} વચ્ચે શું તફાવત છે?"],
  tSolve: ["Solve: {e}", "हल करो: {e}", "ઉકેલો: {e}"],
  tSolveNone: ["{e}: what happens?", "{e}: क्या होता है?", "{e}: શું થાય છે?"],
  tCheck: ["Check: put {v} = {c} in the first line.", "जाँचो: पहली पंक्ति में {v} = {c} रखो।", "તપાસો: પહેલી લીટીમાં {v} = {c} મૂકો."],
  tNoneDone: ["{a} = {b} is false. Press Check.", "{a} = {b} गलत है। जाँचें दबाओ।", "{a} = {b} ખોટું છે. તપાસો દબાવો."],
  oDiv: ["Divide by {n}", "{n} से भाग दो", "{n} વડે ભાગો"], oMul: ["Multiply by {n}", "{n} से गुणा करो", "{n} વડે ગુણો"],
  oWhy1: ["Always by 1", "हमेशा 1 से", "હંમેશા 1 થી"], oWhy2: ["Only if {v} = 0", "सिर्फ़ {v} = 0 पर", "ફક્ત {v} = 0 પર"],
  sayPick: ["Predict first. Pick an answer.", "पहले अनुमान लगाओ। उत्तर चुनो।", "પહેલાં અનુમાન કરો. જવાબ પસંદ કરો."],
  sayTap: ["Predict first. Tap your answer.", "पहले अनुमान लगाओ। उत्तर दबाओ।", "પહેલાં અનુમાન કરો. જવાબને ટેપ કરો."],
  sayMove: ["Tap a term, then drag a move onto =.", "पद दबाओ, फिर संक्रिया को = पर खींचो।", "પદને ટેપ કરો, પછી ક્રિયાને = પર ખેંચો."],
  sayDrag: ["Now drag a move onto the = sign.", "अब संक्रिया को = चिह्न पर खींचो।", "હવે ક્રિયાને = ચિહ્ન પર ખેંચો."],
  sayDone: ["{v} = {c}. Now check it in line 1.", "{v} = {c}। अब पहली पंक्ति में जाँचो।", "{v} = {c}. હવે પહેલી લીટીમાં તપાસો."],
  sayNone: ["{a} = {b} is never true. No solution!", "{a} = {b} कभी सच नहीं। कोई हल नहीं!", "{a} = {b} ક્યારેય સાચું નથી. ઉકેલ નથી!"],
  mAdd: ["Added {n} to both sides. Still level.", "दोनों पक्षों में {n} जोड़ा। अब भी बराबर।", "બંને બાજુ {n} ઉમેર્યા. હજુ સમતોલ."],
  mSub: ["Subtracted {n} from both sides. Level.", "दोनों पक्षों से {n} घटाया। अब भी बराबर।", "બંને બાજુથી {n} બાદ કર્યા. હજુ સમતોલ."],
  mMul: ["Multiplied both sides by {n}. Level.", "दोनों पक्षों को {n} से गुणा किया। बराबर।", "બંને બાજુને {n} વડે ગુણ્યા. સમતોલ."],
  mDiv: ["Divided both sides by {n}. Level.", "दोनों पक्षों को {n} से भाग दिया। बराबर।", "બંને બાજુને {n} વડે ભાગ્યા. સમતોલ."],
  mTidy: ["Tidied. Only the writing changed.", "सरल किया। सिर्फ़ लिखावट बदली।", "સરળ કર્યું. ફક્ત લખાવટ બદલાઈ."],
  rRight: ["Right side did not get the same operation", "दायें पक्ष पर वही संक्रिया नहीं हुई", "જમણી બાજુ પર એ જ ક્રિયા ન થઈ"],
  rLeft: ["Left side did not get the same operation", "बायें पक्ष पर वही संक्रिया नहीं हुई", "ડાબી બાજુ પર એ જ ક્રિયા ન થઈ"],
  rDiv0: ["You cannot divide by 0.", "0 से भाग नहीं दे सकते।", "0 વડે ભાગી શકાય નહીં."],
  rMul0: ["Times 0 would lose the solution.", "0 से गुणा करने पर हल खो जाता है।", "0 વડે ગુણતાં ઉકેલ ખોવાય છે."],
  rBracket: ["Tap the bracket to open it.", "कोष्ठक दबाओ, वह खुल जाएगा।", "કૌંસને ટેપ કરો, તે ખૂલશે."],
  rBig: ["That number is too big. Undo and try less.", "यह संख्या बहुत बड़ी है। वापस जाओ।", "આ સંખ્યા બહુ મોટી છે. પાછા જાઓ."],
  rBroke: ["That move changed the solution.", "इस चाल से हल बदल गया।", "આ ચાલથી ઉકેલ બદલાઈ ગયો."],
  rVer: ["The first line holds: both sides are {v}.", "पहली पंक्ति सही: दोनों पक्ष {v} हैं।", "પહેલી લીટી સાચી: બંને બાજુ {v} છે."],
  missVer: ["Not quite. Work out the left side again.", "अभी नहीं। बायाँ पक्ष फिर निकालो।", "હજી નહીં. ડાબી બાજુ ફરી કાઢો."],
  ansVer: ["The left side comes to {v}.", "बायाँ पक्ष {v} आता है।", "ડાબી બાજુ {v} આવે છે."],
  rNone: ["Yes: no number makes {a} = {b} true.", "हाँ: कोई संख्या {a} = {b} सच नहीं करती।", "હા: કોઈ સંખ્યા {a} = {b} સાચું કરતી નથી."],
  yesW: ["Yes.", "सही।", "સાચું."],   /* "Yes." + the reason is the praise; the reason alone is the answer shown after two misses */
  rFirst: ["Take off the term, then the factor.", "पहले पद हटाओ, फिर गुणनखंड।", "પહેલાં પદ, પછી અવયવ કાઢો."],
  rMinus: ["Two minuses make a plus: {v}.", "दो ऋण मिलकर धन बनते हैं: {v}।", "બે ઋણ મળીને ધન બને: {v}."],
  rUnk: ["The smaller unknown term goes first.", "छोटा अज्ञात पद पहले हटता है।", "નાનું અજ્ઞાત પદ પહેલાં જાય."],
  rOpen: ["The bracket opens to {e}.", "कोष्ठक खुलकर {e} बनता है।", "કૌંસ ખૂલીને {e} બને છે."],
  rUndo: ["Multiplying undoes dividing.", "गुणा भाग को उलट देता है।", "ગુણાકાર ભાગાકારને ઊલટાવે છે."],
  rWhy: ["They always differ by 1.", "उनका अंतर हमेशा 1 है।", "તેમનો તફાવત હંમેશા 1 છે."],
  missPick: ["Not quite. Look at the line again.", "अभी नहीं। पंक्ति फिर देखो।", "હજી નહીં. લીટી ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hOrient: ["Find the unknown. What is stuck to it?", "अज्ञात ढूँढो। उससे क्या जुड़ा है?", "અજ્ઞાત શોધો. તેને શું ચોંટેલું છે?"],
  hSmall: ["Take the smaller unknown term off first.", "पहले छोटा अज्ञात पद हटाओ।", "પહેલાં નાનું અજ્ઞાત પદ કાઢો."],
  hUndo: ["What undoes {t}?", "{t} को क्या उलटता है?", "{t} ને શું ઊલટાવે?"],
  hBoth: ["Drop it on the = sign.", "इसे = चिह्न पर छोड़ो।", "તેને = ચિહ્ન પર મૂકો."],
  hNext: ["Next: {m}", "अगला: {m}", "હવે: {m}"],
  pAdd: ["add {n} to both sides", "दोनों पक्षों में {n} जोड़ो", "બંને બાજુ {n} ઉમેરો"], pSub: ["subtract {n} from both sides", "दोनों पक्षों से {n} घटाओ", "બંને બાજુથી {n} બાદ કરો"],
  pMul: ["multiply both sides by {n}", "दोनों पक्षों को {n} से गुणा करो", "બંને બાજુને {n} વડે ગુણો"], pDiv: ["divide both sides by {n}", "दोनों पक्षों को {n} से भाग दो", "બંને બાજુને {n} વડે ભાગો"],
  pTidy: ["tidy the line", "पंक्ति सरल करो", "લીટી સરળ કરો"],
  hP1: ["Read the line. What touches the unknown?", "पंक्ति पढ़ो। अज्ञात से क्या जुड़ा है?", "લીટી વાંચો. અજ્ઞાતને શું અડે છે?"],
  hq1first: ["Terms add or subtract. Factors multiply.", "पद जुड़ते-घटते हैं। गुणनखंड गुणा करते हैं।", "પદ ઉમેરાય-બાદ થાય. અવયવ ગુણે છે."],
  hq2first: ["Which one joins with + or −, not ×?", "कौन + या − से जुड़ा है, × से नहीं?", "કોણ + કે − થી જોડાયેલું છે, × થી નહીં?"],
  hq1minus: ["Look at the two minus signs.", "दोनों ऋण-चिह्न देखो।", "બંને ઋણ-ચિહ્ન જુઓ."],
  hq2minus: ["A minus of a minus turns into a plus.", "ऋण का ऋण धन हो जाता है।", "ઋણનું ઋણ ધન થઈ જાય છે."],
  hq1unk: ["Which unknown term is the smaller one?", "कौन-सा अज्ञात पद छोटा है?", "કયું અજ્ઞાત પદ નાનું છે?"],
  hq2unk: ["The smaller one keeps the unknown positive.", "छोटा पद हटाने से अज्ञात धन रहता है।", "નાનું પદ કાઢતાં અજ્ઞાત ધન રહે છે."],
  hq1open: ["Multiply {k} by each part in the bracket.", "कोष्ठक के हर भाग को {k} से गुणा करो।", "કૌંસના દરેક ભાગને {k} વડે ગુણો."],
  hq2open: ["{k} × {v}, then {k} × {c}.", "{k} × {v}, फिर {k} × {c}।", "{k} × {v}, પછી {k} × {c}."],
  hq1undo: ["Dividing by {n} is what we must undo.", "हमें {n} से भाग को उलटना है।", "આપણે {n} વડે ભાગાકાર ઊલટાવવો છે."],
  hq2undo: ["Use the opposite operation.", "उलटी संक्रिया का प्रयोग करो।", "ઊલટી ક્રિયા વાપરો."],
  hq1why: ["Try a number: {v} = 1, then {v} = 10.", "संख्या आज़माओ: {v} = 1, फिर {v} = 10।", "સંખ્યા અજમાવો: {v} = 1, પછી {v} = 10."],
  hq2why: ["Compare {a} with {b} each time.", "हर बार {a} और {b} की तुलना करो।", "દર વખતે {a} અને {b} ની સરખામણી કરો."],
  hV1: ["Put the value where the letter is.", "अक्षर की जगह मान रखो।", "અક્ષરની જગ્યાએ મૂલ્ય મૂકો."],
  hV2: ["Multiply first, then add or subtract.", "पहले गुणा करो, फिर जोड़ो या घटाओ।", "પહેલાં ગુણાકાર, પછી સરવાળો કે બાદબાકી."],
  hV3: ["It should match the right side.", "यह दायें पक्ष के बराबर होना चाहिए।", "તે જમણી બાજુ જેટલું થવું જોઈએ."],
  wCheck: ["Check: {s} = {v}", "जाँच: {s} = {v}", "તપાસ: {s} = {v}"]
});

/* ---------------------------------------------------------------- the data model: a line = two lists of TERMS ---- */
function LF(a, b) { return { a: a, b: b }; }   /* a linear form a*v + b */
function Tm(op, kind, a, inner) { return { op: op, kind: kind, a: a, inner: inner || null }; }   /* op = +1 | -1 (the sign TAG); kind "v" = a*letter, "c" = a number, "br" = a*(inner form) */
function termL(t) {
  var k = Q(t.op);
  if (t.kind === "v") return LF(qMul(t.a, k), Q(0));
  if (t.kind === "c") return LF(Q(0), qMul(t.a, k));
  var m = qMul(t.a, k); return LF(qMul(m, t.inner.a), qMul(m, t.inner.b));
}
function termsL(ts) { var s = LF(Q(0), Q(0)); ts.forEach(function (t) { s = lAdd(s, termL(t)); }); return s; }
function sgnTm(f, kind, q) { return Tm(q.n < 0 ? -1 : 1, kind, Q(Math.abs(q.n), q.d)); }
function tidyTerms(f) {   /* a form written the short way: the unknown term, then the number */
  var out = [];
  if (f.a.n !== 0) out.push(sgnTm(f, "v", f.a));
  if (f.b.n !== 0 || f.a.n === 0) out.push(sgnTm(f, "c", f.b));
  return out;
}
function expandTerms(ts) {   /* open every bracket; like terms are NOT joined yet */
  var out = [];
  ts.forEach(function (t) {
    if (t.kind !== "br") { out.push(t); return; }
    var f = termL(t);
    if (f.a.n !== 0) out.push(sgnTm(f, "v", f.a));
    if (f.b.n !== 0) out.push(sgnTm(f, "c", f.b));
  });
  return out;
}
function asItems(ts) { return ts.map(function (t) { return { k: "t", T: t }; }); }
function parenQ(q) { return q.n < 0 ? "(" + qStr(q) + ")" : qStr(q); }
function termText(t, v) {
  var a = t.a, s;
  if (t.kind === "c") return parenQ(a);
  if (t.kind === "v") {
    var m = Q(Math.abs(a.n), a.d);
    s = m.d === 1 ? (m.n === 1 ? "" : String(m.n)) + v : (m.n === 1 ? v : m.n + v) + "/" + m.d;
    return a.n < 0 ? "(−" + s + ")" : s;
  }
  return (qEq(a, Q(1)) ? "" : qStr(a)) + "(" + lStr(t.inner, v) + ")";
}
function sideText(ts, v) {
  return ts.map(function (t, i) { var s = termText(t, v); return i === 0 ? (t.op < 0 ? "−" + s : s) : (t.op < 0 ? " − " : " + ") + s; }).join("");
}
function eqText(e, v) { return sideText(e.lt, v) + " = " + sideText(e.rt, v); }
function mkStart(r) { return { lt: r.lt, rt: r.rt, L: termsL(r.lt), R: termsL(r.rt), wl: null, wr: null, born: 0, mv: null }; }
function lastE(w) { return w.lines[w.lines.length - 1]; }
function hasBr(e) { return e.lt.concat(e.rt).some(function (t) { return t.kind === "br"; }); }
function solvedVal(e) {   /* the letter alone (coefficient 1) on one side, a number on the other -> that number, else null */
  if (qEq(e.L.a, Q(1)) && e.L.b.n === 0 && e.R.a.n === 0) return e.R.b;
  if (qEq(e.R.a, Q(1)) && e.R.b.n === 0 && e.L.a.n === 0) return e.L.b;
  return null;
}
function contra(e) { return e.L.a.n === 0 && e.R.a.n === 0 && !qEq(e.L.b, e.R.b); }   /* the letter has gone and what is left is false */
function sameSol(a, b) { return a.kind === b.kind && (a.kind !== "one" || qEq(a.x, b.x)); }
function isLocked(w) { var e = lastE(w); return w.lines.length > 1 && e.born && now() - e.born < SETTLE; }
function verifyMode(r, w) { return !r.none && solvedVal(lastE(w)) !== null; }
function applyTo(f, mv) {   /* the form of ONE side after the move (null = divide by zero) */
  var o = mv.kind === "v" ? LF(mv.q, Q(0)) : LF(Q(0), mv.q);
  if (mv.op === "add") return lAdd(f, o);
  if (mv.op === "sub") return lSub(f, o);
  if (mv.op === "mul") return lScale(f, mv.q);
  return lDiv(f, mv.q);
}
function writtenSide(ts, mv) {   /* the side as it is WRITTEN right after the move, before it is tidied */
  var items = asItems(ts);
  if (mv.op === "add" || mv.op === "sub") { items.push({ k: "t", T: Tm(mv.op === "add" ? 1 : -1, mv.kind, mv.q), fresh: true }); return items; }
  var op = { k: "o", sym: mv.op === "mul" ? "×" : "÷", q: mv.q, fresh: true };
  if (ts.length > 1) return [{ k: "p", ch: "(" }].concat(items, [{ k: "p", ch: ")" }, op]);
  return items.concat([op]);
}
function pushMove(w, mv, instant) {   /* state changes at once; the drawing plays the raw line, then the tidy one, from e.born */
  var prev = lastE(w), e;
  if (mv.op === "tidy") e = { mv: mv, wl: asItems(expandTerms(prev.lt)), wr: asItems(expandTerms(prev.rt)), L: prev.L, R: prev.R };
  else {
    var nl = applyTo(prev.L, mv), nr = applyTo(prev.R, mv); if (!nl || !nr) return false;
    e = { mv: mv, wl: writtenSide(prev.lt, mv), wr: writtenSide(prev.rt, mv), L: nl, R: nr };
  }
  e.lt = tidyTerms(e.L); e.rt = tidyTerms(e.R); e.born = instant ? 0 : now();
  w.lines.push(e); return true;
}
function nextMove(r, e) {   /* the one canonical next legal move: used by solve, reveal, the hints and the working. It follows the term AS WRITTEN: 11y + (-5) -> subtract (-5), as the book does */
  if (hasBr(e)) return { op: "tidy" };
  var lf = e.L, rf = e.R, s, t, ks;
  if (lf.a.n !== 0 && rf.a.n !== 0) { s = qNum(lf.a) <= qNum(rf.a) ? lf.a : rf.a; return { op: "sub", kind: "v", q: s }; }   /* the smaller unknown term comes off first */
  if (lf.a.n === 0 && rf.a.n === 0) return null;
  var V = lf.a.n !== 0 ? lf : rf, ts = lf.a.n !== 0 ? e.lt : e.rt, a = V.a;
  if (V.b.n !== 0) {   /* terms before factors */
    ks = ts.filter(function (x) { return x.kind === "c"; });
    if (ks.length === 1) { t = ks[0]; return { op: t.op > 0 ? "sub" : "add", kind: "c", q: t.a, from: t }; }
    return V.b.n > 0 ? { op: "sub", kind: "c", q: V.b } : { op: "add", kind: "c", q: qNeg(V.b) };
  }
  if (qEq(a, Q(1))) return null;
  return a.d !== 1 ? { op: "mul", kind: "c", q: Q(a.d) } : { op: "div", kind: "c", q: a };
}
function autoSolve(r, w) {
  var g = 0, e, mv;
  while (g++ < 12) {
    e = lastE(w); if (r.none ? contra(e) : solvedVal(e) !== null) break;
    mv = nextMove(r, e); if (!mv || !pushMove(w, mv, true)) break;
  }
}
function mvN(mv, v) { return mv.kind === "v" ? (qEq(mv.q, Q(1)) ? v : (mv.q.n < 0 ? "(" + qStr(mv.q) + v + ")" : qStr(mv.q) + v)) : parenQ(mv.q); }
function phrase(mv, v) { return mv.op === "tidy" ? tr("pTidy") : tr({ add: "pAdd", sub: "pSub", mul: "pMul", div: "pDiv" }[mv.op], { n: mvN(mv, v) }); }
function cap(s) { return s ? s.charAt(0).toUpperCase() + s.slice(1) : s; }
function sub1(t, x, first) {   /* a term with the value put in the place of the letter (no sign in front), written as the book writes it: 5(11/5), 2(−10) */
  var a = t.a, xs = parenQ(x), s;
  if (t.kind === "c") return parenQ(a);
  if (t.kind === "v") {
    if (a.d !== 1) return (a.n === 1 ? xs : qStr(Q(a.n)) + " × " + xs) + " ÷ " + a.d;
    return a.n === 1 ? (first ? qStr(x) : xs) : qStr(a) + "(" + qStr(x) + ")";
  }
  var inn = t.inner; s = "";
  if (inn.a.n !== 0) s = qEq(inn.a, Q(1)) ? qStr(x) : qStr(inn.a) + "(" + qStr(x) + ")";
  if (inn.b.n !== 0 || inn.a.n === 0) s += s ? (inn.b.n < 0 ? " − " : " + ") + qStr(Q(Math.abs(inn.b.n), inn.b.d)) : qStr(inn.b);
  return (qEq(a, Q(1)) ? "" : qStr(a)) + "(" + s + ")";
}
function substText(ts, x) { return ts.map(function (t, i) { var s = sub1(t, x, i === 0); return i === 0 ? (t.op < 0 ? "−" + s : s) : (t.op < 0 ? " − " : " + ") + s; }).join(""); }

/* ---------------------------------------------------------------- the rounds (the plan's challenges, in order; the last three were cut on the educator's word, 2026-11-24) ---- */
var SETTLE = 1100, TWRIT = 650;   /* ms: a move is drawn raw for TWRIT, then tidied; it is settled at SETTLE */
var COACH = true;                 /* the first-time guide (a halo round the = sign) until the child has made one move */
var GEO = null;                   /* the layout of the last solve-step draw: the drop zones and the check scripts read it */
var OPSYM = { add: "+", sub: "−", mul: "×", div: "÷" };
var RR = [
  { v: "x", steps: ["tapfirst", "solve"], pk: "first", lt: [Tm(1, "v", Q(5)), Tm(-1, "c", Q(4))], rt: [Tm(1, "c", Q(7))] },
  { v: "y", steps: ["pickminus", "solve"], pk: "minus", lt: [Tm(1, "v", Q(11)), Tm(1, "c", Q(-5))], rt: [Tm(1, "c", Q(61))] },
  { v: "y", steps: ["tapunk", "solve"], pk: "unk", lt: [Tm(1, "v", Q(6)), Tm(1, "c", Q(7))], rt: [Tm(1, "v", Q(4)), Tm(1, "c", Q(21))] },
  { v: "x", steps: ["solve"], lt: [Tm(1, "v", Q(3)), Tm(-1, "c", Q(10))], rt: [Tm(1, "c", Q(35))] }
  /* educator feedback 2026-11-24 (M2.S9.T9.C55): the last three rounds (the bracket, the divide-by-15 and the no-solution round) were removed - four rounds are left */
];
function isTap(id) { return id.indexOf("tap") === 0; }
function isPred(id) { return isPick(id) || isTap(id); }
function predKey(r) {   /* the right tap of a tap-prediction */
  return r.pk === "first" ? "T" : (qNum(r.lt[0].a) < qNum(r.rt[0].a) ? "L0" : "R0");
}
function predWrong(r) { return r.pk === "first" ? "F" : (predKey(r) === "L0" ? "R0" : "L0"); }
function predTask(r) { return tr(r.pk === "first" ? "tFirst" : "tUnk"); }

function pickData(r) {   /* the predict / explain question of a round: its TWO options and the right one (all computed from the round) */
  var v = r.v, k = r.pk, o = {}, a, b;
  if (k === "minus") {
    a = r.rt[0].a.n; b = Math.abs(r.lt[1].a.n);
    o.opts = [qStr(Q(a + b)), qStr(Q(a - b))]; o.ans = o.opts[0]; o.task = tr("tMinus", { a: a, b: b });
  } else if (k === "open") {
    var br = r.lt[0], f = termL(br), kk = br.a, inn = br.inner;
    o.opts = [lStr(LF(qMul(kk, inn.a), inn.b), v), lStr(f, v)]; o.ans = o.opts[1]; o.task = tr("tOpen", { e: termText(br, v) });
  } else if (k === "undo") {
    var n = r.lt[0].a.d;
    o.opts = [tr("oDiv", { n: n }), tr("oMul", { n: n })]; o.ans = o.opts[1]; o.task = tr("tUndo", { n: n });
  } else {
    o.opts = [tr("oWhy2", { v: v }), tr("oWhy1")]; o.ans = o.opts[1]; o.task = tr("tWhy", { a: sideText(r.lt, v), b: sideText(r.rt, v) });
  }
  return o;
}
function pickRight(r) { return tr("yesW") + " " + pickBody(r); }
function pickBody(r) {
  var k = r.pk, v = r.v;
  if (k === "first") return tr("rFirst");
  if (k === "minus") return tr("rMinus", { v: qStr(Q(r.rt[0].a.n + Math.abs(r.lt[1].a.n))) });
  if (k === "unk") return tr("rUnk");
  if (k === "open") return tr("rOpen", { e: lStr(termL(r.lt[0]), v) });
  if (k === "undo") return tr("rUndo");
  return tr("rWhy");
}
function wantVal(w) { var c = solvedVal(lastE(w)); return c ? lEval(w.lines[0].L, c) : Q(0); }
function nextHints(r, e) {   /* the dynamic rungs: what is stuck, what undoes it, "both sides", and finally the next line */
  var nm = nextMove(r, e), v = r.v, t, strat;
  if (!nm) return [tr("hOrient"), tr("hBoth")];
  if (nm.op === "tidy") strat = tr("rBracket");
  else if (nm.kind === "v") strat = tr("hSmall");
  else if (nm.op === "add" || nm.op === "sub") {
    if (nm.from) t = (nm.from.op > 0 ? "+ " : "− ") + parenQ(nm.from.a); else { var b = (nm.op === "sub" ? nm.q : qNeg(nm.q)); t = (b.n > 0 ? "+" : "") + qStr(b); }
    strat = tr("hUndo", { t: t });
  } else { t = nm.op === "div" ? "× " + nm.q.n : "÷ " + nm.q.n; strat = tr("hUndo", { t: t }); }
  return [tr("hOrient"), strat, tr("hBoth"), tr("hNext", { m: phrase(nm, v) })];
}

/* ---------------------------------------------------------------- the controls ---- */
/* The term in hand (w.opd) is what a tap on a term of the line picked up: its number (and the letter, for + and -), and the number to multiply or divide by.
   JSON-able: it is saved on a reload.  {k: "c"|"v", qn, qd: the term as written, mn, md: the number for x and /} */
function mkOpd(t) {
  var a = t.a, m = t.kind === "c" ? a : (a.d !== 1 ? Q(a.d) : a);   /* 5x -> divide by 5; u/15 -> multiply by 15 */
  return { k: t.kind, qn: a.n, qd: a.d, mn: m.n, md: m.d };
}
function opdTxt(o, v) { return termText(Tm(1, o.k, Q(o.qn, o.qd)), v); }
function mvFrom(op, o) {
  if (op === "add" || op === "sub") return { op: op, kind: o.k, q: Q(o.qn, o.qd) };
  return { op: op, kind: "c", q: Q(o.mn, o.md) };
}
function selTerm(side, i) {   /* a tap on a term of the line: its number goes in the box; a tap on the bracket opens it */
  var w = S.w, e = lastE(w), t = (side === "L" ? e.lt : e.rt)[i];
  if (!t || isLocked(w)) return;
  if (t.kind === "br") { doTidy(); return; }
  w.opd = mkOpd(t); w.sel = side + i; w.ghost = null; sfx.tick(); say(tr("sayDrag"), "info");
}
function pickZero() { var w = S.w; if (isLocked(w)) return; w.opd = { k: "c", qn: 0, qd: 1, mn: 0, md: 1 }; w.sel = null; w.ghost = null; sfx.tick(); }   /* the one number that is not on the line: to try x 0 and / 0 */
function selPk(key) { S.w.pk = key; sfx.tick(); }
function typeIn(key) {   /* the keypad types the value of the check only */
  var w = S.w, f;
  if (key === "−") w.verify = w.verify.charAt(0) === "−" ? w.verify.slice(1) : "−" + w.verify;
  else { f = w.verify.charAt(0) === "−"; w.verify = (f ? "−" : "") + typeKey(f ? w.verify.slice(1) : w.verify, key, { max: 3, frac: false }); }
  sfx.tick();
}
function doUndo() {
  var w = S.w; if (w.lines.length > 1) w.lines.pop(); w.verify = ""; w.ghost = null; w.opd = null; w.sel = null; sfx.tick(); say(stageSay(), "info");
}
function doTidy() {
  var w = S.w, e = lastE(w); if (!hasBr(e) || isLocked(w)) return;
  pushMove(w, { op: "tidy" }, false); w.ghost = null; w.opd = null; w.sel = null; COACH = false; tween(SETTLE + 60); sfx.fold(); say(tr("mTidy"), "good");
}
function oneSided(w, e, mv, side) {   /* refused as a step: no line is written, the beam tips towards the side that got heavier */
  var f = solveLin(w.lines[0].L, w.lines[0].R), x0 = f.kind === "one" ? f.x : Q(0);
  var nl = side === "L" ? applyTo(e.L, mv) : e.L, nr = side === "R" ? applyTo(e.R, mv) : e.R;
  if (!nl || !nr) { softMiss(tr("rDiv0")); return; }
  var d = qNum(qSub(lEval(nl, x0), lEval(nr, x0))), dir = d > 0 ? -1 : d < 0 ? 1 : (side === "L" ? -1 : 1);   /* -1 = the left side is the heavier one */
  w.ghost = { side: side, dir: dir, born: now(),
    wl: side === "L" ? writtenSide(e.lt, mv) : asItems(e.lt).concat([{ k: "ph" }]), wr: side === "R" ? writtenSide(e.rt, mv) : asItems(e.rt).concat([{ k: "ph" }]) };
  tween(900); softMiss(tr(side === "L" ? "rRight" : "rLeft"));
}
function doApply(side, op) {   /* side "B" = both sides (the chip dropped on the = sign), "L" / "R" = one panel only (refused) */
  var w = S.w, r = roundOf(), e = lastE(w), v = r.v;
  if (isLocked(w) || !w.opd) return;
  if (hasBr(e)) { softMiss(tr("rBracket")); return; }
  var mv = mvFrom(op, w.opd);
  if (mv.op === "div" && mv.q.n === 0) { softMiss(tr("rDiv0")); return; }
  if (mv.op === "mul" && mv.q.n === 0) { softMiss(tr("rMul0")); return; }   /* x0 turns every line into 0 = 0: the solution would be lost */
  if (side !== "B") { oneSided(w, e, mv, side); return; }
  var first = w.lines[0];
  if (!pushMove(w, mv, false)) { softMiss(tr("rDiv0")); return; }
  var ne = lastE(w);
  if (!sameSol(solveLin(first.L, first.R), solveLin(ne.L, ne.R))) { w.lines.pop(); softMiss(tr("rBroke")); return; }   /* every new line is tested against the first */
  if ([ne.L.a, ne.L.b, ne.R.a, ne.R.b].some(function (q) { return Math.abs(q.n) > 99999 || q.d > 99999; })) { w.lines.pop(); softMiss(tr("rBig")); return; }
  w.opd = null; w.sel = null; w.ghost = null; COACH = false; tween(SETTLE + 60); sfx.fold();
  say(tr({ add: "mAdd", sub: "mSub", mul: "mMul", div: "mDiv" }[mv.op], { n: mvN(mv, v) }), "good");
  var sv = solvedVal(ne);
  if (r.none ? contra(ne) : sv !== null) say(r.none ? tr("sayNone", { a: qStr(ne.L.b), b: qStr(ne.R.b) }) : tr("sayDone", { v: v, c: qStr(sv) }), "good");
}
function zoneAt(x, y) {   /* where a chip let go at (x, y) lands: the = sign (both sides), one panel, or nowhere */
  var z = GEO && GEO.zone; if (!z || y < z.y0 - 20 || y > z.y1 + 10 || x < z.x0 - 10 || x > z.x1 + 10) return null;
  return x < z.eqC - 100 ? "L" : x > z.eqC + 100 ? "R" : "B";
}

/* ---------------------------------------------------------------- drawing: terms as chips with a sign tag ---- */
function tagD(ch) { return Math.round(ch * 0.6); }
function stk(t, v) { if (t.kind !== "v" || t.a.d === 1 || t.a.n < 0) return null; return { n: t.a.n === 1 ? v : t.a.n + v, d: String(t.a.d) }; }   /* u/15 is written stacked, as the book writes it */
function stkSz(fs, ch) { return Math.max(31, Math.min(fs, Math.floor(ch * 0.46))); }
function termW(t, fs, v, ch) { var k = stk(t, v), z; if (!k) return measure(termText(t, v), fs); z = stkSz(fs, ch); return Math.max(measure(k.n, z), measure(k.d, z)) + 10; }
/* PLAIN PAN (educator 2026-11-24, M2.S9.T9.C55: "make this box simple and understandable"): on the balance pans a term is written the way the book writes it -
   no + / - discs, the sign is part of the term, a first positive term has no sign: 5x - 4, 6y + 7. The solve rows keep the sign-tag chips. */
var PLAIN = false;
function plainSign(it) { return it.T.op < 0 ? "\u2212 " : (it.first ? "" : "+ "); }
function plainOn(it, v) { return PLAIN && (it.k === "fx" || it.k === "o" || (it.k === "t" && !stk(it.T, v))); }
function markFirst(items) {   /* a term has no leading + when it opens a side or a bracket */
  return items.map(function (it, i) { var p = items[i - 1]; return Object.assign({ first: !(p && (p.k === "t" || p.k === "fx" || p.k === "ph")) }, it); });
}
function plainW(it, fs, v) {
  if (it.k === "o") return measure(it.sym + " " + parenQ(it.q), fs) + 14;
  var sg = plainSign(it);
  if (it.k === "fx") return (sg ? measure(sg, fs) + 6 : 0) + (measure(qStr(it.T.a), fs) + 22) + 3 + measure(v, fs) + 4;
  return measure(sg + termText(it.T, v), fs) + (PLAIN === 2 ? 30 : 10);   /* room for a box only where the pan can be tapped */
}
function plainDraw(g, it, x, cy, fs, v, ch, tapFn, sel, born) {
  var w = plainW(it, fs, v), bh = ch - 14, ty = cy + fs * 0.35, fx = it.fresh ? anim(born, 550) : null, cg = grp(g, fx ? { class: "np-cardin", style: fx } : {}), t, neg, sg, fac, fw, fx0;
  if (it.k === "o") { setFs(txt(cg, it.sym + " " + parenQ(it.q), x + 7, ty, { fill: C.accentDark }), fs); return w; }   /* the operation just done to the side: x 3, / 5 */
  t = it.T; neg = t.op < 0; sg = plainSign(it);
  if (it.k === "fx") {   /* the factor in a box of its own (it can be tapped), the letter against it: 5x */
    fac = qStr(t.a); fw = measure(fac, fs) + 22; fx0 = x;
    if (sg) { setFs(txt(cg, sg, x, ty, { fill: C.ink }), fs); fx0 = x + measure(sg, fs) + 6; }
    el("rect", { x: fx0, y: cy - bh / 2, width: fw, height: bh, rx: 12, fill: C.accentPale, stroke: sel ? C.accent : "#8FB0D3", "stroke-width": sel ? 5 : 2.5 }, cg);
    setFs(txt(cg, fac, fx0 + fw / 2, ty, { anchor: "middle", fill: C.ink }), fs);
    setFs(txt(cg, v, fx0 + fw + 3, ty, { fill: C.ink }), fs);
    if (tapFn) tapRect(g, fx0, fw, cy, tapFn);
  } else {   /* a term: its sign and value on one line; a box round it only when it can be tapped */
    if (tapFn) el("rect", { x: x, y: cy - bh / 2, width: w, height: bh, rx: 14, fill: neg ? "#FDECE8" : C.accentPale, stroke: sel ? C.accent : (neg ? C.coral : "#8FB0D3"), "stroke-width": sel ? 5 : 2.5 }, cg);
    setFs(txt(cg, sg + termText(t, v), x + w / 2, ty, { anchor: "middle", fill: C.ink }), fs);
    if (tapFn) tapRect(g, x, w, cy, tapFn);
  }
  return w;
}
function itemW(it, fs, v, ch) {
  if (plainOn(it, v)) return plainW(it, fs, v);
  if (it.k === "t") return 10 + tagD(ch) + 8 + termW(it.T, fs, v, ch) + 14;
  if (it.k === "fx") return 10 + tagD(ch) + 8 + (measure(qStr(it.T.a), fs) + 22) + 3 + measure(v, fs) + 14;   /* the letter sits against the factor: "5x", not "5 x" (a gap reads as 5 times) */
  if (it.k === "o") return 18 + measure(it.sym + " " + parenQ(it.q), fs) + 14;
  if (it.k === "p") return measure(it.ch, fs * 1.3, REG) + 4;
  return Math.round(ch * 2);
}
function itemsW(items, fs, v, ch) { var w = 0; items.forEach(function (it, i) { w += itemW(it, fs, v, ch) + (i ? (PLAIN ? 12 : 6) : 0); }); return w; }
function setFs(t, fs) { t.setAttribute("font-size", fs); return t; }
function tapRect(g, x, w, cy, fn) {   /* a finger target of at least 104 units round a chip */
  var th = grp(g, {}); el("rect", { x: x - Math.max(0, (TOUCH - w) / 2), y: cy - TOUCH / 2, width: Math.max(w, TOUCH), height: TOUCH, fill: "transparent" }, th); mkTap(th, fn.id, fn.aria || "use this term", A(fn.fn), false);
}
function drawItem(g, it, x, cy, fs, v, ch, born, tapFn, sel) {
  if (plainOn(it, v)) return plainDraw(g, it, x, cy, fs, v, ch, tapFn, sel, born);
  var w = itemW(it, fs, v, ch), td = tagD(ch), fx, cg;
  if (it.k === "t" || it.k === "fx") {
    var t = it.T, neg = t.op < 0, col = neg ? C.coral : C.good, tcx = x + 10 + td / 2, s = td * 0.24, sw = Math.max(3.5, td * 0.11);
    fx = it.fresh ? anim(born, 550) : null; cg = grp(g, fx ? { class: "np-cardin", style: fx } : {});
    el("rect", { x: x, y: cy - ch / 2, width: w, height: ch, rx: 14, fill: neg ? "#FDECE8" : C.goodPale, stroke: col, "stroke-width": 2.5 }, cg);
    el("circle", { cx: tcx, cy: cy, r: td / 2, fill: col }, cg);
    el("line", { x1: tcx - s, y1: cy, x2: tcx + s, y2: cy, stroke: "#fff", "stroke-width": sw, "stroke-linecap": "round" }, cg);
    if (!neg) el("line", { x1: tcx, y1: cy - s, x2: tcx, y2: cy + s, stroke: "#fff", "stroke-width": sw, "stroke-linecap": "round" }, cg);
    if (it.k === "t") {
      var sk = stk(t, v), tx = x + 10 + td + 8;
      if (sk) {   /* the unknown over its divisor: u over 15 */
        var z = stkSz(fs, ch), tw = termW(t, fs, v, ch), mx = tx + tw / 2;
        setFs(txt(cg, sk.n, mx, cy - z * 0.28, { anchor: "middle", fill: C.ink }), z);
        el("line", { x1: mx - tw / 2, y1: cy, x2: mx + tw / 2, y2: cy, stroke: C.ink, "stroke-width": Math.max(3, z * 0.08), "stroke-linecap": "round" }, cg);
        setFs(txt(cg, sk.d, mx, cy + z * 1.02, { anchor: "middle", fill: C.ink }), z);
      } else setFs(txt(cg, termText(t, v), tx, cy + fs * 0.35, { fill: C.ink }), fs);
      if (sel) el("rect", { x: x - 5, y: cy - ch / 2 - 5, width: w + 10, height: ch + 10, rx: 18, fill: "none", stroke: C.accent, "stroke-width": 5 }, cg);   /* the term in hand */
      if (tapFn) tapRect(g, x, w, cy, tapFn);
    } else {   /* the unknown term drawn as its FACTOR and its letter, the factor on its own tappable piece */
      var fac = qStr(t.a), fw = measure(fac, fs) + 22, fx0 = x + 10 + td + 8;
      el("rect", { x: fx0, y: cy - ch / 2 + 7, width: fw, height: ch - 14, rx: 12, fill: C.accentPale, stroke: sel ? C.accent : "#8FB0D3", "stroke-width": sel ? 5 : 2.5 }, cg);
      setFs(txt(cg, fac, fx0 + fw / 2, cy + fs * 0.35, { anchor: "middle", fill: C.ink }), fs);
      setFs(txt(cg, v, fx0 + fw + 3, cy + fs * 0.35, { fill: C.ink }), fs);
      if (tapFn) tapRect(g, fx0, fw, cy, tapFn);
    }
  } else if (it.k === "o") {
    fx = it.fresh ? anim(born, 550) : null; cg = grp(g, fx ? { class: "np-cardin", style: fx } : {});
    el("rect", { x: x, y: cy - ch / 2, width: w, height: ch, rx: 14, fill: C.accentPale, stroke: C.accent, "stroke-width": 2.5 }, cg);
    setFs(txt(cg, it.sym + " " + parenQ(it.q), x + 18, cy + fs * 0.35, { fill: C.accentDark }), fs);
  } else if (it.k === "p") {
    setFs(txt(g, it.ch, x + 2, cy + fs * 1.3 * 0.35, { fill: C.ink, weight: REG }), fs * 1.3);
  } else {   /* the empty place where the same operation was NOT written */
    el("rect", { x: x, y: cy - ch / 2, width: w, height: ch, rx: 14, fill: "none", stroke: C.coral, "stroke-width": 3, "stroke-dasharray": "9 8" }, g);
    setFs(txt(g, "?", x + w / 2, cy + fs * 0.35, { anchor: "middle", fill: C.coralDark }), fs);
  }
  return w;
}
function drawItems(g, items, x, cy, fs, v, ch, born, tapOf, selOf) {   /* tapOf(i, item) -> {id, fn} | null, selOf(i, item) -> bool */
  items.forEach(function (it, i) { x += drawItem(g, it, x, cy, fs, v, ch, born, tapOf ? tapOf(i, it) : null, selOf ? selOf(i, it) : false) + (PLAIN ? 12 : 6); });
}
function fitFs(lists, maxw, fsMax, v, ch) {
  var fs; for (fs = fsMax; fs > 31; fs--) { if (lists.every(function (l) { return itemsW(l, fs, v, ch) <= maxw; })) return fs; } return 31;
}
function fitTxt(g, s, x, cy, maxw, fsMax, anchor, fill) {
  var fs = fsMax; while (fs > 31 && measure(s, fs) > maxw) fs--;
  return setFs(txt(g, s, x, cy + fs * 0.35, { anchor: anchor || "start", fill: fill || C.ink }), fs);
}
function balIcon(g, cx, cy, col, ang) {   /* the small balance beside a line: level for every legal line */
  var bg = grp(g, {}), tg;
  el("path", { d: "M" + cx + " " + (cy - 4) + " L" + (cx - 10) + " " + (cy + 20) + " L" + (cx + 10) + " " + (cy + 20) + " Z", fill: col, opacity: 0.55 }, bg);
  tg = grp(bg, { transform: "rotate(" + ang.toFixed(1) + " " + cx + " " + (cy - 4) + ")" });
  el("line", { x1: cx - 24, y1: cy - 4, x2: cx + 24, y2: cy - 4, stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, tg);
  [-1, 1].forEach(function (s) {
    var px = cx + s * 24;
    el("line", { x1: px, y1: cy - 4, x2: px - 10, y2: cy + 12, stroke: col, "stroke-width": 3, "stroke-linecap": "round" }, tg);
    el("line", { x1: px, y1: cy - 4, x2: px + 10, y2: cy + 12, stroke: col, "stroke-width": 3, "stroke-linecap": "round" }, tg);
    el("path", { d: "M" + (px - 12) + " " + (cy + 12) + " Q" + px + " " + (cy + 27) + " " + (px + 12) + " " + (cy + 12) + " Z", fill: col, opacity: 0.8 }, tg);
  });
}

/* the big balance: the equation written ACROSS a balance beam (the prediction steps and the intro). o.tapOf(side, i, item) / o.selOf(side, i, item) make its chips tappable */
function balanceArt(g, o) {
  var cx = o.cx, yb = o.yBeam, dx = o.span, ang = o.ang || 0, pw = o.plateW, yd = o.plateY, s = Math.sin(ang * D2R) * dx, bg, fg = grp(g, { "data-fig": "1" });
  el("path", { d: "M" + cx + " " + yb + " L" + (cx - 30) + " " + o.baseY + " L" + (cx + 30) + " " + o.baseY + " Z", fill: "#C5CFDC", stroke: "#8794A6", "stroke-width": 3, "stroke-linejoin": "round" }, fg);
  el("rect", { x: cx - 110, y: o.baseY - 2, width: 220, height: 20, rx: 10, fill: "#8794A6" }, fg);
  bg = grp(fg, { transform: "rotate(" + ang.toFixed(2) + " " + cx + " " + yb + ")" });
  el("rect", { x: cx - dx - 36, y: yb - 9, width: 2 * dx + 72, height: 18, rx: 9, fill: "#9AA7B8", stroke: "#5E6B7E", "stroke-width": 2.5 }, bg);
  el("rect", { x: cx - dx - 28, y: yb - 6, width: 2 * dx + 56, height: 5, rx: 2.5, fill: "#E3EAF2" }, bg);
  el("circle", { cx: cx, cy: yb, r: 15, fill: "#E3EAF2", stroke: "#5E6B7E", "stroke-width": 4 }, fg);
  [[-1, o.left], [1, o.right]].forEach(function (p) {
    var px = cx + p[0] * dx, pg = grp(fg, { transform: "translate(0," + (p[0] * s).toFixed(1) + ")" }), fs, items = markFirst(p[1] || []), side = p[0] < 0 ? "L" : "R";
    gline(pg, [px, yb], [px - pw / 2 + 14, yd], "#8794A6", 5); gline(pg, [px, yb], [px + pw / 2 - 14, yd], "#8794A6", 5);
    el("circle", { cx: px, cy: yb, r: 8, fill: "#5E6B7E" }, pg);
    el("path", { d: "M" + (px - pw / 2 + 10) + " " + (yd + 8) + " Q" + px + " " + (yd + 74) + " " + (px + pw / 2 - 10) + " " + (yd + 8) + " Z", fill: "#AEB9C8", stroke: "#8794A6", "stroke-width": 3 }, pg);
    el("rect", { x: px - pw / 2, y: yd - 4, width: pw, height: 16, rx: 8, fill: "#8794A6", stroke: "#5E6B7E", "stroke-width": 2 }, pg);
    if (items.length) {
      PLAIN = o.tapOf ? 2 : 1;
      fs = fitFs([items], pw - 24, o.fs, o.v, o.ch);
      drawItems(pg, items, px - itemsW(items, fs, o.v, o.ch) / 2, yd - 10 - o.ch / 2, fs, o.v, o.ch, 0,
        o.tapOf ? function (i, it) { return o.tapOf(side, i, it); } : null, o.selOf ? function (i, it) { return o.selOf(side, i, it); } : null);
      PLAIN = false;
    }
  });
  eqBadge(fg, cx, yb - 62, ang ? C.coral : C.accent, ang * 3, 38);
}

/* ---------------------------------------------------------------- drawing: the solving board ---- */
function rowSpecs(r, w) {
  var v = r.v, n = w.lines.length, out = [], gh = w.ghost, age, pr;
  w.lines.forEach(function (e, i) {
    var sp = { v: v, lt: asItems(e.lt), rt: asItems(e.rt), kind: "line", active: i === n - 1, idx: i };
    if (i > 0 && e.born) {
      age = now() - e.born;
      if (age < SETTLE) {
        if (age < TWRIT) { sp.lt = e.wl; sp.rt = e.wr; sp.born = e.born; }
        else if (age < TWRIT + 130) { sp.lt = e.wl; sp.rt = e.wr; sp.fade = 1 - (age - TWRIT) / 130; }
        else sp.fade = (age - TWRIT - 130) / (SETTLE - TWRIT - 130);
      }
    }
    out.push(sp);
  });
  if (gh) { pr = ease((now() - gh.born) / 450); out.push({ v: v, lt: gh.wl, rt: gh.wr, kind: "ghost", tilt: gh.dir * pr, born: gh.born, idx: n }); }
  return out;
}
function panel(g, x, y, w, h, fill, stroke, dash, sw) {
  return el("rect", { x: x, y: y, width: w, height: h, rx: 16, fill: fill, stroke: stroke, "stroke-width": sw || 3, "stroke-dasharray": dash || null }, g);
}
var PL = "#EAF1FA", PR = "#EFEDFC";
function drawRow(g, G, y, sp, w) {
  var ph = G.slot - 8, cy = y + 4 + ph / 2, tp = sp.tilt || 0, dyL = -tp * 12, dyR = tp * 12, ghost = sp.kind === "ghost";
  var rg = grp(g, Object.assign(sp.fade != null ? { opacity: clampN(sp.fade, 0, 1).toFixed(2) } : {}, sp.idx > 0 ? { "data-own": "1" } : {}));   /* a line after the first is the child's own work */
  var tap = sp.active && !ghost && sp.born == null && sp.fade == null && !S.closed && stepId() === "solve" && !verifyMode(roundOf(), w) && !(roundOf().none && contra(lastE(w)));
  PLAIN = tap ? 2 : 1; sp = Object.assign({}, sp, { lt: markFirst(sp.lt), rt: markFirst(sp.rt) });   /* plain terms on every line: a box (so a tap) only on the line the child is working on, the earlier lines are written tight */
  var fs = fitFs([sp.lt, sp.rt], G.pw - 28, G.fsMax, sp.v, G.chipH), stroke = ghost ? C.coral : (sp.active ? C.accent : C.hair);
  panel(rg, G.leftX, y + 4 + dyL, G.pw, ph, PL, stroke, ghost ? "10 8" : null, sp.active || ghost ? 3.5 : 3);
  panel(rg, G.rightX, y + 4 + dyR, G.pw, ph, PR, stroke, ghost ? "10 8" : null, sp.active || ghost ? 3.5 : 3);
  function tapOf(side) { return tap ? function (i, it) { return it.k === "t" ? { id: "term:" + side + ":" + i, fn: function () { selTerm(side, i); } } : null; } : null; }
  function selOf(side) { return function (i) { return tap && w.sel === side + i; }; }
  drawItems(rg, sp.lt, G.leftX + 14, cy + dyL, fs, sp.v, G.chipH, sp.born, tapOf("L"), selOf("L"));
  drawItems(rg, sp.rt, G.rightX + 14, cy + dyR, fs, sp.v, G.chipH, sp.born, tapOf("R"), selOf("R"));
  PLAIN = false;
  eqBadge(rg, G.eqC, cy, ghost ? C.coral : (sp.active ? C.accent : "#9AA7B8"), tp * 14);
  balIcon(rg, G.x0 + G.iconW / 2 - 4, cy - 6, ghost ? C.coral : (sp.active ? C.accent : "#9AA7B8"), tp * 18);
  return cy;
}
function eqBadge(g, cx, cy, col, rot, r) {   /* the equals sign: a disc, so it is the most prominent thing between the two panels */
  r = r || 27; var eg = grp(g, { transform: "rotate(" + rot.toFixed(1) + " " + cx + " " + cy + ")" });
  el("circle", { cx: cx, cy: cy, r: r, fill: col }, eg);
  txt(eg, "=", cx, cy + r * 1.7 * 0.35, { size: "xl", anchor: "middle", fill: "#fff" }).setAttribute("font-size", r * 1.7);
}
function arrowMark(g, x, cy, w, col) {
  el("path", { d: "M" + x + " " + cy + " H" + (x + w) + " M" + (x + w - 14) + " " + (cy - 12) + " L" + (x + w) + " " + cy + " L" + (x + w - 14) + " " + (cy + 12), fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function drawCheckRow(g, G, y, r, w) {   /* the answer is put back into the FIRST line: both sides are written with the value in, the child types what the LEFT side comes to */
  var ph = G.slot - 8, cy = y + 4 + ph / 2, first = w.lines[0], c = solvedVal(lastE(w)), done = S.closed, boxW = 214, bh = Math.min(ph - 10, 96), by = cy - bh / 2;
  var ls = substText(first.lt, c), rs = substText(first.rt, c), rg = grp(g, {}), rv = lEval(first.R, c);
  panel(rg, G.leftX, y + 4, G.pw, ph, "#fff", done ? C.good : C.accent, null, 3.5); panel(rg, G.rightX, y + 4, G.pw, ph, "#fff", done ? C.good : C.hair, null, 3);
  var bx = G.leftX + G.pw - 12 - boxW;
  fitTxt(rg, ls, G.leftX + 16, cy, bx - 56 - (G.leftX + 16), G.fsMax, "start");
  arrowMark(rg, bx - 44, cy, 32, C.inkSoft);
  var own = grp(rg, { "data-own": "1" });
  typedBox(own, bx, by, boxW, bh, w.verify, { ph: "?", ok: done, size: "xl" });
  if (w.verify !== "" && !done) {   /* tap the box (or its x) to wipe it and type again */
    el("circle", { cx: bx + boxW - 30, cy: cy, r: 17, fill: "#B8C4D4" }, own);
    el("path", { d: "M" + (bx + boxW - 37) + " " + (cy - 7) + " l14 14 M" + (bx + boxW - 23) + " " + (cy - 7) + " l-14 14", stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, own);
    var th = grp(rg, {}); el("rect", { x: bx, y: cy - TOUCH / 2, width: boxW, height: TOUCH, fill: "transparent" }, th); mkTap(th, "k:clear", "clear", A(function () { S.w.verify = ""; sfx.tick(); }), false);
  }
  var rbw = done ? 150 : 0, rbx = G.rightX + G.pw - 12 - rbw;
  fitTxt(rg, rs, G.rightX + 16, cy, G.pw - 32 - (done ? rbw + 56 : 0), G.fsMax, "start");
  if (done) {   /* only after Check: the value both sides come to */
    arrowMark(rg, rbx - 44, cy, 32, C.inkSoft);
    el("rect", { x: rbx, y: cy - bh / 2, width: rbw, height: bh, rx: 22, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, rg);
    fitTxt(rg, qStr(rv), rbx + rbw / 2, cy, rbw - 30, 40, "middle", C.goodDark);
  }
  eqBadge(rg, G.eqC, cy, done ? C.good : C.accent, 0);
  if (done) { el("circle", { cx: G.x0 + G.iconW / 2 - 4, cy: cy, r: 26, fill: C.good }, rg); tickMark(rg, G.x0 + G.iconW / 2 - 4, cy + 1, 28, "#fff"); }
  else balIcon(rg, G.x0 + G.iconW / 2 - 4, cy - 6, C.accent, 0);
}
function drawBanner(g, G, y, r, e) {   /* the letter has gone and what is left is false: no solution */
  var ph = G.slot - 8, cy = y + 4 + ph / 2, rg = grp(g, {}), x = G.leftX, w = G.rightX + G.pw - G.leftX;
  panel(rg, x, y + 4, w, ph, "#FDECE8", C.coral, null, 3.5);
  fitTxt(rg, tr("sayNone", { a: qStr(e.L.b), b: qStr(e.R.b) }), x + w / 2, cy, w - 40, G.fsMax, "middle", C.coralDark);
  balIcon(rg, G.x0 + G.iconW / 2 - 4, cy - 6, C.coral, 0);
}
function opChip(g, x, y, op, on) {   /* a draggable operation: look like a token, drawn last so nothing sits on top of the press */
  var KH = 104, cg = grp(g, on ? { "data-drag": "op:" + op, style: "cursor:grab", role: "button", tabindex: "0", "aria-label": { add: "add", sub: "subtract", mul: "multiply", div: "divide" }[op] } : { class: "off" });
  if (on) cg.addEventListener("keydown", function (e) { if (e.key === "Enter" || e.key === " ") { e.preventDefault(); A(function () { doApply("B", op); })(e); } });   /* a keyboard has no drag: Enter does it to both sides */
  el("rect", { x: x, y: y, width: KH, height: KH, rx: 24, fill: on ? "url(#gAccent)" : "#fff", stroke: on ? "none" : C.hair, "stroke-width": 3 }, cg);
  txt(cg, OPSYM[op], x + KH / 2, y + KH / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: on ? "#fff" : C.inkSoft });
  if (on) el("rect", { x: x, y: y, width: KH, height: KH, fill: "transparent" }, cg);
  return cg;
}
function drawRail(g, r, w, e, railX, y0) {   /* the slim rail: the term in hand, + − × ÷ to drag, undo, and the one number that is not on the line */
  var v = r.v, KH = 104, RW = 2 * KH + 8, o = w.opd, locked = isLocked(w), on = !!o && !locked && !hasBr(e) && !S.closed, bx = grp(g, { "data-own": "1" });
  el("rect", { x: railX, y: y0, width: RW, height: KH, rx: 22, fill: "#fff", stroke: o ? C.accent : C.hair, "stroke-width": 4, "stroke-dasharray": o ? null : "10 8" }, bx);
  if (o) txt(bx, opdTxt(o, v), railX + RW / 2, y0 + KH / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink, maxw: RW - 28, sizes: ["xl", "prompt", "label"] });
  else txt(bx, tr("tapW"), railX + RW / 2, y0 + KH / 2 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: RW - 20 });
  ["add", "sub", "mul", "div"].forEach(function (op, k) {
    var cx0 = railX + (k % 2) * (KH + 8), cy0 = y0 + KH + 8 + Math.floor(k / 2) * (KH + 8);
    opChip(g, cx0, cy0, op, on && !(w.dr && w.dr.op === op)); GEO.chips[op] = [cx0 + KH / 2, cy0 + KH / 2];
  });
  var yb = y0 + 3 * (KH + 8), off = S.closed || locked;
  mkIconBtn(g, "undo", "Undo", railX, yb, KH, KH, function (gg, cx, cy, col) { turnIcon(gg, cx, cy, col, false, 1.25); }, null, doUndo, { kind: "ghost", disabled: off || (w.lines.length < 2 && !w.ghost) });
  bbtn(g, "zero", "zero", railX + KH + 8, yb, KH, KH, "0", pickZero, { kind: "warm", size: "xl", r: 22, disabled: off });
}
function drawKeypad(g, bw, bh, w) {   /* only to type the value of the check: 0-9 and the minus; the box is wiped by tapping it */
  var KH = 104, gap = 6, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "−"], kx0 = Math.round((bw - (keys.length * KH + (keys.length - 1) * gap)) / 2), yK = bh - 18 - KH;
  keys.forEach(function (k, n) {
    bbtn(g, "k:" + k, k === "−" ? "minus" : k, kx0 + n * (KH + gap), yK, KH, KH, k, function () { typeIn(k); },
      { kind: "ghost", size: "xl", r: 22, selected: k === "−" && w.verify.charAt(0) === "−", disabled: S.closed });
  });
}
function drawSolve(g, bw, bh, r, w) {
  var v = r.v, n = w.lines.length, e = lastE(w), i, age = 0, KH = 104, padX = 36, padT = 20, padB = 18;
  var cn = r.none && contra(e), vm = verifyMode(r, w), wide = vm || cn || S.closed, settled = !isLocked(w);
  el("rect", { x: 14, y: 14, width: bw - 28, height: bh - 28, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 2 }, g);
  var yK = bh - padB - KH, yRows = padT + 44, areaB = vm ? yK - 12 : bh - 30, maxRows = vm ? 4 : 5, RW = 2 * KH + 8;
  var slot = Math.min(104, Math.floor((areaB - yRows) / maxRows)), ch = slot - 18;
  var G = { x0: padX, slot: slot, chipH: ch, fsMax: clampN(Math.round(ch * 0.8), 31, 56), iconW: 76, eqW: 78 }, availW = bw - 2 * padX - (wide ? 0 : RW + 24);
  G.pw = Math.floor((availW - G.iconW - G.eqW) / 2) - 8; G.leftX = padX + G.iconW; G.rightX = G.leftX + G.pw + G.eqW; G.eqC = G.leftX + G.pw + G.eqW / 2;
  GEO = { zone: { x0: G.leftX, x1: G.rightX + G.pw, y0: yRows, y1: areaB, eqC: G.eqC }, chips: {}, drop: {}, rowCy: 0 };
  var fg = grp(g, { "data-fig": "1" });   /* the figure: the equation lines on their balance */
  var dragging = !!(w.dr && w.dr.moved);   /* while a chip is carried the three places it can land are named: both sides, or one panel (which is refused) */
  txt(fg, tr(dragging ? "lOnly" : "lSideW"), G.leftX + G.pw / 2, padT + 26, { size: "micro", anchor: "middle", fill: dragging ? C.coralDark : C.accentDark });
  txt(fg, tr(dragging ? "rOnly" : "rSideW"), G.rightX + G.pw / 2, padT + 26, { size: "micro", anchor: "middle", fill: dragging ? C.coralDark : "#4A44B8" });
  if (dragging) txt(fg, tr("bothW"), G.eqC, padT + 26, { size: "micro", anchor: "middle", fill: C.accentDark });
  gline(fg, [G.eqC, yRows - 2], [G.eqC, areaB - 4], "#E4EAF2", 10);   /* the post of the balance, behind the equals signs */
  var specs = rowSpecs(r, w);
  if (n > 1 && e.born) { age = now() - e.born; if (age < SETTLE) tween(SETTLE - age + 60); }
  if (w.ghost && now() - w.ghost.born < 500) tween(560);
  var rows = specs.map(function (s) { return { spec: s }; });
  if (vm && settled) rows.push({ check: true });
  if (cn && settled) rows.push({ banner: true });
  var hidden = false, vis = rows;
  if (rows.length > maxRows) { vis = [rows[0]].concat(rows.slice(rows.length - (maxRows - 1))); hidden = true; }
  vis.forEach(function (row, k) {
    var y = yRows + k * slot + (row.spec && row.spec.kind === "ghost" ? 8 : 0), cy;
    if (row.check) drawCheckRow(fg, G, y, r, w); else if (row.banner) drawBanner(fg, G, y, r, e);
    else { cy = drawRow(fg, G, y, row.spec, w); if (row.spec.active) GEO.rowCy = cy; }
    if (hidden && k === 1) for (i = -1; i <= 1; i++) el("circle", { cx: 25, cy: y + i * 10, r: 3.5, fill: C.inkSoft }, fg);
  });
  GEO.drop = { B: [G.eqC, GEO.rowCy || yRows + slot / 2], L: [G.leftX + G.pw / 2, GEO.rowCy || yRows + slot / 2], R: [G.rightX + G.pw / 2, GEO.rowCy || yRows + slot / 2] };
  if (COACH && !wide && w.opd && !w.dr && settled) el("circle", { cx: G.eqC, cy: GEO.rowCy, r: 46, fill: "none", stroke: C.accentLight, "stroke-width": 6, class: "np-halo", "pointer-events": "none" }, g);   /* first time only: drop it HERE */
  if (vm) drawKeypad(g, bw, bh, w);
  if (!wide) drawRail(g, r, w, e, bw - padX - RW, yRows);
  if (w.dr && w.dr.moved) {   /* the chip is being dragged: light the place it would land, and carry it under the finger */
    var zz = zoneAt(w.dr.x, w.dr.y), zr = GEO.zone, mv = mvFrom(w.dr.op, w.opd), lbl = OPSYM[w.dr.op] + " " + mvN(mv, v), cw = Math.max(130, measure(lbl, T.prompt) + 44);
    if (zz) {
      var xa = zz === "L" ? zr.x0 : zz === "B" ? zr.eqC - 100 : zr.eqC + 100, xb = zz === "L" ? zr.eqC - 100 : zz === "B" ? zr.eqC + 100 : zr.x1, zc = zz === "B" ? C.accent : C.coral;
      el("rect", { x: xa, y: zr.y0, width: xb - xa, height: zr.y1 - zr.y0, rx: 18, fill: zc, "fill-opacity": 0.12, stroke: zc, "stroke-width": 4, "stroke-dasharray": "12 9", "pointer-events": "none" }, g);
    }
    var dg = grp(g, { "data-own": "1", "pointer-events": "none" }), gy = w.dr.y - 94 < yRows - 8 ? w.dr.y + 18 : w.dr.y - 94;   /* above the finger, or below it near the top so the label row stays clear */
    el("rect", { x: w.dr.x - cw / 2, y: gy, width: cw, height: 84, rx: 26, fill: "url(#gAccent)", stroke: "#fff", "stroke-width": 4, filter: "url(#fCard)" }, dg);
    txt(dg, lbl, w.dr.x, gy + 42 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: "#fff" });
  }
}
function pickItems(r, w) {   /* the equation of line 1 written on the two pans */
  var e0 = w.lines[0];
  return { left: r.pk === "first" && isTap(stepId()) ? [{ k: "fx", T: r.lt[0] }, { k: "t", T: r.lt[1] }] : asItems(e0.lt), right: asItems(e0.rt) };
}
function drawPick(g, bw, bh, r, w) {   /* a conceptual question: two answer buttons stand beside the balance (shell layout) */
  var v = r.v, cx = bw / 2, yb = Math.round(bh * 0.27), yd = yb + Math.round(bh * 0.31), ch = 70, pw = Math.min(400, Math.floor(bw / 2.6)), span = Math.round(pw * 0.66), it = pickItems(r, w);
  el("rect", { x: 14, y: 14, width: bw - 28, height: bh - 28, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 2 }, g);
  txt(g, tr("lSideW"), cx - span, 62, { size: "micro", anchor: "middle", fill: C.accentDark });
  txt(g, tr("rSideW"), cx + span, 62, { size: "micro", anchor: "middle", fill: "#4A44B8" });
  balanceArt(g, { cx: cx, yBeam: yb, span: span, plateW: pw, plateY: yd, baseY: bh - 52, ang: r.none ? 6 : 0, left: it.left, right: it.right, v: v, ch: ch, fs: 42 });
  if (r.pk === "minus") {   /* the two sign tags that decide the answer: 61 and then minus (-5) */
    var its = [{ k: "t", T: Tm(1, "c", r.rt[0].a) }, { k: "t", T: Tm(-1, "c", r.lt[1].a) }], fs = 40, tw = itemsW(its, fs, v, ch) + 20 + measure("= ?", 56), x0 = cx - tw / 2, cy = bh - 118;
    PLAIN = 1; its = markFirst(its); tw = itemsW(its, fs, v, ch) + 20 + measure("= ?", 56); x0 = cx - tw / 2; drawItems(g, its, x0, cy, fs, v, ch, 0); PLAIN = false; txt(g, "= ?", x0 + tw - measure("= ?", 56), cy + 56 * 0.35, { size: "xl", fill: C.accentDark });
  }
}
function drawPred(g, bw, bh, r, w) {   /* a prediction on the figure itself: TAP the part of the line (full width, no answer buttons) */
  var v = r.v, cx = bw / 2, yb = Math.round(bh * 0.3), yd = yb + Math.round(bh * 0.3), ch = 88, pw = Math.min(560, Math.floor(bw / 2.6)), span = Math.round(pw * 0.62), it = pickItems(r, w);
  el("rect", { x: 14, y: 14, width: bw - 28, height: bh - 28, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 2 }, g);
  txt(g, tr("lSideW"), cx - span, 62, { size: "micro", anchor: "middle", fill: C.accentDark });
  txt(g, tr("rSideW"), cx + span, 62, { size: "micro", anchor: "middle", fill: "#4A44B8" });
  function keyOf(side, i) { return r.pk === "first" ? (side === "L" ? (i === 0 ? "F" : "T") : null) : side + i; }
  balanceArt(g, { cx: cx, yBeam: yb, span: span, plateW: pw, plateY: yd, baseY: bh - 52, ang: 0, left: it.left, right: it.right, v: v, ch: ch, fs: 58,
    tapOf: function (side, i) { var k = keyOf(side, i); return k ? { id: "pk:" + k, aria: "pick this part", fn: function () { selPk(k); } } : null; },
    selOf: function (side, i) { var k = keyOf(side, i); return !!k && w.pk === k; } });
}

/* ---------------------------------------------------------------- the engine ---- */
function givenNums(r) {   /* every number written in the first line: a bare copy of one of these is not an answer */
  var o = {}, add = function (q) { o[qStr(Q(Math.abs(q.n), q.d))] = 1; };
  r.lt.concat(r.rt).forEach(function (t) { add(t.a); if (t.inner) { add(t.inner.a); add(t.inner.b); } });
  return o;
}
function solStrs(r) {   /* the right answer in every form it could be drawn */
  var s = solveLin(termsL(r.lt), termsL(r.rt)), c, out, g = givenNums(r);
  if (s.kind !== "one") return [];
  c = qStr(s.x); out = [r.v + " = " + c];
  if (!g[qStr(Q(Math.abs(s.x.n), s.x.d))]) out.push(c);   /* a bare "7" in 6y + 7 = 4y + 21 is a given, not the answer */
  return out;
}
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { lines: [mkStart(r)], opd: null, sel: null, dr: null, ghost: null, verify: "", pk: null }; },
  task: function (r, id, w) {
    if (isPick(id)) return pickData(r).task;
    if (isTap(id)) return predTask(r);
    var e = lastE(w), v = r.v;
    if (r.none) return contra(e) ? tr("tNoneDone", { a: qStr(e.L.b), b: qStr(e.R.b) }) : tr("tSolveNone", { e: eqText(w.lines[0], v) });
    var sv = solvedVal(e); return sv !== null ? tr("tCheck", { v: v, c: qStr(sv) }) : tr("tSolve", { e: eqText(w.lines[0], v) });
  },
  say: function (r, id, w) {
    if (isPick(id)) return tr("sayPick");
    if (isTap(id)) return tr("sayTap");
    var e = lastE(w), sv = solvedVal(e);
    if (r.none && contra(e)) return tr("sayNone", { a: qStr(e.L.b), b: qStr(e.R.b) });
    if (!r.none && sv !== null) return tr("sayDone", { v: r.v, c: qStr(sv) });
    return hasBr(e) ? tr("rBracket") : tr("sayMove");
  },
  ready: function (r, id, w) {
    if (isTap(id)) return w.pk != null;
    var e = lastE(w); if (isLocked(w)) return false;
    return r.none ? contra(e) : (solvedVal(e) !== null && w.verify !== "" && w.verify !== "−");
  },
  judge: function (r, id, w) {
    if (isTap(id)) { if (w.pk === predKey(r)) return null; w.pk = null; return { want: predKey(r) }; }
    if (r.none) return null;
    var q = parseQ(w.verify), want = wantVal(w); return q && qEq(q, want) ? null : { want: want };
  },
  reveal: function (r, id, w) { if (isTap(id)) { w.pk = predKey(r); return; } if (isPick(id)) return; autoSolve(r, w); if (!r.none) w.verify = qStr(wantVal(w)); },
  pick: function (r) { var p = pickData(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return r.none ? "∅" : qStr(solveLin(termsL(r.lt), termsL(r.rt)).x); },
  msg: function (r, id, kind) {
    if (isPred(id)) return kind === "right" ? pickRight(r) : (kind === "ans" ? (r.pk === "why" ? tr("ansPick") : pickBody(r)) : tr("missPick"));   /* a prediction that is not the last step moves on at once: say the answer in words */
    var w = S.w, e = lastE(w);
    if (r.none) return kind === "right" ? tr("rNone", { a: qStr(e.L.b), b: qStr(e.R.b) }) : (kind === "ans" ? tr("sayNone", { a: qStr(e.L.b), b: qStr(e.R.b) }) : tr("missVer"));
    return kind === "right" ? tr("rVer", { v: qStr(wantVal(w)) }) : (kind === "ans" ? tr("ansVer", { v: qStr(wantVal(w)) }) : tr("missVer"));
  },
  hints: function (r, id, w) {
    var v = r.v, k = r.pk, e = w ? lastE(w) : null;
    if (isPred(id)) {
      var o = { k: r.lt[0].kind === "br" ? r.lt[0].a.n : "", v: v, c: r.lt[0].kind === "br" ? qStr(r.lt[0].inner.b) : "", n: r.lt[0].a.d, a: sideText(r.lt, v), b: sideText(r.rt, v) };
      return [tr("hP1"), tr("hq1" + k, o), tr("hq2" + k, o)];
    }
    if (r.none && contra(e)) return [tr("hq1why", { v: v }), tr("hq2why", { a: sideText(r.lt, v), b: sideText(r.rt, v) })];
    if (verifyMode(r, w)) return [tr("hV1"), tr("hV2"), tr("hV3")];
    return nextHints(r, e);
  },
  working: function (r) {
    var w = { lines: [mkStart(r)] }, v = r.v, out = [eqText(w.lines[0], v)], g = 0, nm, e;
    while (g++ < 12) {
      e = lastE(w); if (r.none ? contra(e) : solvedVal(e) !== null) break;
      nm = nextMove(r, e); if (!nm || !pushMove(w, nm, true)) break;
      out.push(cap(phrase(nm, v)) + ": " + eqText(lastE(w), v));
    }
    if (!r.none) { var c = solvedVal(lastE(w)); out.push(tr("wCheck", { s: substText(w.lines[0].lt, c), v: qStr(lEval(w.lines[0].L, c)) })); }
    return out;
  },
  snap: function (r, w, id) {
    var e = lastE(w);
    return { lines: w.lines.map(function (x) { return eqText(x, r.v); }), line: eqText(e, r.v), selectedTerm: w.opd ? opdTxt(w.opd, r.v) : "", operation: w.dr ? w.dr.op : null, checkValue: w.verify, prediction: w.pk || null,
      bothSides: !w.ghost, challengeIndex: S.i, solved: r.none ? contra(e) : solvedVal(e) !== null, signTags: e.lt.concat(e.rt).map(function (t) { return t.op < 0 ? "-" : "+"; }), moveRefused: !!w.ghost };
  },
  /* the answer is secret until the line is solved; once it is, the value is the child's OWN work and the secret is what the check row asks for (the left side's value, unless it is a given) */
  secrets: function (r, id, w) {
    if (isPick(id)) return [pickData(r).ans];
    if (r.none) return isPred(id) || !contra(lastE(w)) ? ["no solution", "No solution", tr("noSol")] : [];
    if (!isTap(id) && verifyMode(r, w)) { var c = qStr(wantVal(w)), g = givenNums(r); return g[qStr(Q(Math.abs(wantVal(w).n), wantVal(w).d))] ? [] : [c]; }
    return solStrs(r);
  },
  solve: function (r, id, w) { if (isTap(id)) { w.pk = predKey(r); return; } if (isPick(id)) return; autoSolve(r, w); if (!r.none) w.verify = qStr(wantVal(w)); w.ghost = null; w.dr = null; w.opd = null; w.sel = null; },
  wrong: function (r, id, w) {
    if (isTap(id)) { w.pk = predWrong(r); return; }
    if (id !== "solve" || r.none) return;
    w.opd = { k: "c", qn: 3, qd: 1, mn: 3, md: 1 }; doApply("L", "add"); w.opd = null; w.sel = null; w.ghost = null; animUntil = 0;   /* a one-sided try is refused (no line is written); no animation is left running for the check script */
    autoSolve(r, w); w.verify = qStr(qAdd(wantVal(w), Q(1)));
  },
  introArt: function (g, x, y, w, h) {
    balanceArt(g, { cx: x + w / 2, yBeam: y + h * 0.3, span: w * 0.27, plateW: w * 0.4, plateY: y + h * 0.66, baseY: y + h - 36, ang: 0, left: asItems(RR[0].lt), right: asItems(RR[0].rt), v: "x", ch: 44, fs: 30 });
  },
  geo: function () { var w = S.w; return { lines: w.lines.length, opd: w.opd ? opdTxt(w.opd, roundOf().v) : null, ghost: !!w.ghost, verify: w.verify, pk: w.pk || null, locked: isLocked(w), chips: GEO && GEO.chips, drop: GEO && GEO.drop, zone: GEO && GEO.zone }; },
  pointer: function (kind, x, y, name, moved) {   /* a chip is pressed, carried, and let go: on the = sign (both sides), on one panel (refused), or nowhere */
    var w = S.w, op, z;
    if (stepId() !== "solve") return;
    if (kind === "down") { if (name.indexOf("op:") === 0 && w.opd) w.dr = { op: name.slice(3), x: x, y: y, moved: false }; return; }
    if (!w.dr) return;
    if (kind === "move") { w.dr.x = x; w.dr.y = y; w.dr.moved = !!moved; return; }
    op = w.dr.op; w.dr = null;
    if (kind === "cancel") return;
    if (!moved) { doApply("B", op); return; }   /* a plain tap on a chip does it to both sides too */
    z = zoneAt(x, y); if (z) doApply(z, op);
  },
  pillKeys: { sayPick: 0, sayTap: 0, sayMove: 0, sayDrag: 0, sayDone: { v: "x", c: "−11/5" }, sayNone: { a: "−3", b: "12" }, mAdd: { n: "(−5)" }, mSub: { n: "(−5)" }, mMul: { n: "−15" }, mDiv: { n: "−11" }, mTidy: 0,
    rRight: 0, rLeft: 0, rDiv0: 0, rMul0: 0, rBracket: 0, rBig: 0, rBroke: 0, rVer: { v: "−24" }, missVer: 0, ansVer: { v: "−24" }, rNone: { a: "−3", b: "12" },
    rFirst: 0, rMinus: { v: "66" }, rUnk: 0, rOpen: { e: "4m + 24" }, rUndo: 0, rWhy: 0, missPick: 0, ansPick: 0, hOrient: 0, hSmall: 0, hUndo: { t: "× 11" }, hBoth: 0,
    hNext: { m: "subtract (−5y) from both sides" }, hP1: 0, hq1first: 0, hq2first: 0, hq1minus: 0, hq2minus: 0, hq1unk: 0, hq2unk: 0, hq1open: { k: 4 }, hq2open: { k: 4, v: "m", c: "6" },
    hq1undo: { n: 15 }, hq2undo: 0, hq1why: { v: "x" }, hq2why: { a: "x + 4", b: "x + 5" }, hV1: 0, hV2: 0, hV3: 0 },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(); GEO = null;
    if (isPick(id)) drawPick(g, bw, bh, r, w); else if (isTap(id)) drawPred(g, bw, bh, r, w); else drawSolve(g, bw, bh, r, w);
  }
};

/* ---------------------------------------------------------------- the maths self-check (the doc's "maths x200"): every stored answer re-derived by a route that shares no code with solveLin ---- */
/* Nothing in this tool is randomised: the seven equations are the book's. So the x200 is a fuzz instead: 200 random legal move chains, each line tested against the solution found by brute force. */
function evalSide(ts, x) {   /* plain JS arithmetic on the TERMS (its own: no Q, no LF, no solveLin) */
  var s = 0; ts.forEach(function (t) {
    var a = t.a.n / t.a.d, val = t.kind === "c" ? a : t.kind === "v" ? a * x : a * (t.inner.a.n / t.inner.a.d * x + t.inner.b.n / t.inner.b.d); s += t.op * val;
  }); return s;
}
function evalItems(items, x) {   /* a line as it is WRITTEN right after a move: terms, then maybe ( ... ) x n or / n */
  var s = 0, op = null; items.forEach(function (it) { if (it.k === "t") s += it.T.op * (it.T.kind === "c" ? it.T.a.n / it.T.a.d : it.T.kind === "v" ? it.T.a.n / it.T.a.d * x : 0); else if (it.k === "o") op = it; });
  return op ? (op.sym === "×" ? s * op.q.n / op.q.d : s / (op.q.n / op.q.d)) : s;
}
function bruteX(r) {   /* every p/q with q <= 15, |p/q| <= 200 that makes the two sides equal */
  var hits = [], p, q, x; for (q = 1; q <= 15; q++) for (p = -200 * q; p <= 200 * q; p++) { x = p / q; if (Math.abs(evalSide(r.lt, x) - evalSide(r.rt, x)) < 1e-9 && !hits.some(function (h) { return Math.abs(h - x) < 1e-9; })) hits.push(x); }
  return hits;
}
ENG.selfcheck = function () {
  var bad = [], BOOK = ["x = 11/5", "y = 6", "y = 7", "x = 15"], EQ = ["5x − 4 = 7", "11y + (−5) = 61", "6y + 7 = 4y + 21", "3x − 10 = 35"];
  var save = lang; lang = "en";
  RR.forEach(function (r, i) {
    var tag = "round " + (i + 1) + " ", bx = bruteX(r), w = { lines: [mkStart(r)] }, e, k, c, v = r.v, said, got;
    if (eqText(w.lines[0], v) !== EQ[i]) bad.push(tag + "the first line reads '" + eqText(w.lines[0], v) + "', the book has '" + EQ[i] + "'");
    if (r.none) { if (bx.length) bad.push(tag + "has a solution by brute force: " + bx[0]); if (solveLin(termsL(r.lt), termsL(r.rt)).kind !== "none") bad.push(tag + "solveLin should say none"); }
    else {
      if (bx.length !== 1) bad.push(tag + "brute force found " + bx.length + " solutions");
      else {
        got = ENG.truth(r); said = v + " = " + got; if (said !== BOOK[i]) bad.push(tag + "truth is '" + said + "', the book has '" + BOOK[i] + "'");
        c = parseQ(got); if (!c || Math.abs(c.n / c.d - bx[0]) > 1e-9) bad.push(tag + "truth " + got + " differs from brute force " + bx[0]);
      }
    }
    autoSolve(r, w);   /* the canonical chain: every line keeps the first line's solution, and it ends solved */
    for (k = 0; k < w.lines.length; k++) {
      e = w.lines[k];
      if (!r.none && bx.length && Math.abs(evalSide(e.lt, bx[0]) - evalSide(e.rt, bx[0])) > 1e-9) bad.push(tag + "line " + (k + 1) + " '" + eqText(e, v) + "' does not keep the solution");
      if (!r.none && bx.length && k > 0 && e.mv.op !== "tidy" && Math.abs(evalItems(e.wl, bx[0]) - evalItems(e.wr, bx[0])) > 1e-9) bad.push(tag + "line " + (k + 1) + " as first written is not equal");
      if (r.none && Math.abs(evalSide(e.lt, 0) - evalSide(e.lt, 1)) > 1e-9 !== (Math.abs(evalSide(e.rt, 0) - evalSide(e.rt, 1)) > 1e-9)) bad.push(tag + "line " + (k + 1) + " lost the equal slopes");
    }
    e = lastE(w);
    if (r.none ? !contra(e) : solvedVal(e) === null) bad.push(tag + "the canonical chain does not finish");
    else if (!r.none) { c = solvedVal(e); if (bx.length && Math.abs(c.n / c.d - bx[0]) > 1e-9) bad.push(tag + "the chain ends on " + qStr(c)); w.lines[0].lt && (got = evalSide(w.lines[0].lt, c.n / c.d)); if (Math.abs(got - evalSide(w.lines[0].rt, c.n / c.d)) > 1e-9) bad.push(tag + "the check in line 1 fails"); }
    if (r.pk === "minus") { var p = pickData(r); if (p.ans !== "66" || p.opts.length !== 2 || p.opts.indexOf("66") < 0) bad.push(tag + "61 − (−5) should be 66, options " + p.opts.join("/")); }
    if (r.pk === "open") { var po = pickData(r); if (po.ans !== "4m + 24") bad.push(tag + "4(m + 6) opens to 4m + 24, not " + po.ans); }
    if (r.pk === "undo") { var pu = pickData(r); if (pu.ans !== tr("oMul", { n: 15 })) bad.push(tag + "the inverse of dividing by 15 is multiplying by 15"); }
    if (r.pk === "unk" && predKey(r) !== "R0") bad.push(tag + "the smaller unknown term is 4y on the right");
    if (r.pk === "first" && predKey(r) !== "T") bad.push(tag + "the term comes off first");
  });
  /* the x200: random move chains from random rounds; the operand is a number of the line, as a tap gives it; every new line must keep the brute-force solution */
  var seed = 12345, rnd = function (n) { seed = (seed * 1103515245 + 12345) & 0x7fffffff; return seed % n; }, run, st, w2, ops = ["add", "sub", "mul", "div"], terms, t, mv, o, e2, bx2, r2, ok;
  for (run = 0; run < 200; run++) {
    r2 = RR[rnd(RR.length)]; bx2 = bruteX(r2); w2 = { lines: [mkStart(r2)] };
    for (st = 0; st < 6; st++) {
      e2 = lastE(w2);
      if (hasBr(e2)) { pushMove(w2, { op: "tidy" }, true); continue; }
      terms = e2.lt.concat(e2.rt).filter(function (x) { return x.kind !== "br"; }); t = terms[rnd(terms.length)]; o = mkOpd(t); mv = mvFrom(ops[rnd(4)], o);
      if ((mv.op === "div" || mv.op === "mul") && mv.q.n === 0) continue;
      if (!pushMove(w2, mv, true)) continue;
      e2 = lastE(w2);
      ok = r2.none ? !bx2.length : bx2.length === 1 && Math.abs(evalSide(e2.lt, bx2[0]) - evalSide(e2.rt, bx2[0])) < 1e-6;
      if (!ok || (!r2.none && !sameSol(solveLin(w2.lines[0].L, w2.lines[0].R), solveLin(e2.L, e2.R)))) { bad.push("fuzz " + run + ": '" + eqText(e2, r2.v) + "' after " + mv.op + " " + qStr(mv.q) + " does not keep the solution of " + eqText(w2.lines[0], r2.v)); break; }
    }
  }
  lang = save; return bad;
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "both_sides_stepper" });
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
