// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch1_viral_newtools/class8_ch1_prime_factor_pairing.html ("Prime Factor Pairing", M2.S13.T13.C55.2D1; the HTML's own id was class8_ch1_prime_factor_pairing).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S13.T13.C55.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Prime Factor Pairing board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Prime Factor Pairing"></svg>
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
/* Prime Factor Pairing · M2.S13.T13.C55.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 1 A Square and A Cube.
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
var TOOL_ID = "M2.S13.T13.C55.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Prime Factor Pairing
// KEY: prime_factor_pairing
// PICS: hero_primefac

/* NCERT Ganita Prakash Grade 8 ch 1, square roots by prime factorisation. Learning object: a number as a rail of PRIME TILES.
   Two equal tiles lock into a green pair; a tile with nobody to pair with is outlined red. A number is a perfect square exactly when no
   tile is left red; the product of the red tiles is the smallest multiplier (and the smallest divisor). Every number is computed from the factorisation.
   Educator rule (2026-11-23): the child does the thinking. A "decide" question shows only the number (the tiles, the factor line and the pair
   counts come AFTER the answer); the red outline appears only after the child has paired; the multiplier is built by tapping prime tiles
   (no buttons that step a value, no live "every tile pairs"); the root is taken by tapping one tile from each pair. */
Object.assign(STR, {
  title: ["Prime Factor Pairing", "अभाज्य गुणनखंड की जोड़ी", "અવિભાજ્ય અવયવની જોડી"],
  blurb: ["Pair up the prime tiles. Is the number a perfect square?", "अभाज्य टाइलों की जोड़ी बनाओ। क्या संख्या पूर्ण वर्ग है?", "અવિભાજ્ય ટાઇલની જોડી બનાવો. શું સંખ્યા પૂર્ણ વર્ગ છે?"],
  finishTitle: ["Perfect squares by pairing primes", "जोड़ी बनाकर पूर्ण वर्ग", "જોડી બનાવીને પૂર્ણ વર્ગ"],
  tSqP: ["Is {n} a perfect square? Decide before you pair.", "क्या {n} पूर्ण वर्ग है? जोड़ी बनाने से पहले बताओ।", "શું {n} પૂર્ણ વર્ગ છે? જોડી બનાવતાં પહેલાં કહો."],
  tSq: ["Is {n} a perfect square?", "क्या {n} पूर्ण वर्ग है?", "શું {n} પૂર્ણ વર્ગ છે?"],
  tSq0: ["Is {n} a perfect square? It ends in two zeros.", "क्या {n} पूर्ण वर्ग है? इसके अंत में दो शून्य हैं।", "શું {n} પૂર્ણ વર્ગ છે? તેના અંતે બે શૂન્ય છે."],
  tPair: ["Pair the equal prime tiles of {n}.", "{n} के बराबर अभाज्य टाइलों की जोड़ी बनाओ।", "{n} ની સરખી અવિભાજ્ય ટાઇલની જોડી બનાવો."],
  tRepair: ["Multiply {n} by the smallest number so every tile pairs.", "{n} को सबसे छोटी संख्या से गुणा करो ताकि हर टाइल की जोड़ी बने।", "{n} ને સૌથી નાની સંખ્યાથી ગુણો, જેથી દરેક ટાઇલની જોડી બને."],
  tRoot: ["Find the square root of {n}: take one tile from each pair.", "{n} का वर्गमूल निकालो: हर जोड़ी से एक टाइल लो।", "{n} નું વર્ગમૂળ શોધો: દરેક જોડીમાંથી એક ટાઇલ લો."],
  tDiv: ["What is the smallest number to divide {n} by to get a perfect square?", "{n} को किस सबसे छोटी संख्या से भाग दें कि पूर्ण वर्ग मिले?", "{n} ને કઈ સૌથી નાની સંખ્યાથી ભાગીએ તો પૂર્ણ વર્ગ મળે?"],
  tTiles: ["How many prime tiles does {n} have?", "{n} के कितने अभाज्य टाइल हैं?", "{n} ની કેટલી અવિભાજ્ય ટાઇલ છે?"],
  oYes: ["Yes", "हाँ", "હા"], oNo: ["No", "नहीं", "ના"],
  sayPick: ["Look at the tiles. Pick an answer.", "टाइलें देखो। उत्तर चुनो।", "ટાઇલ જુઓ. જવાબ પસંદ કરો."],
  sayThink: ["Think it through, then pick an answer.", "सोचो, फिर उत्तर चुनो।", "વિચારો, પછી જવાબ પસંદ કરો."],
  sayPair: ["Tap or drag one equal tile onto another.", "बराबर टाइल पर दबाओ या खींचकर रखो।", "સરખી ટાઇલ ટેપ કરો કે ખેંચીને મૂકો."],
  sayRepair: ["Tap a prime tile below to multiply by it.", "गुणा करने के लिए नीचे की अभाज्य टाइल दबाओ।", "ગુણવા માટે નીચેની અવિભાજ્ય ટાઇલ ટેપ કરો."],
  sayRoot: ["Tap a tile to take it. Tap again to undo.", "टाइल लेने को दबाओ। लौटाने को फिर दबाओ।", "ટાઇલ લેવા ટેપ કરો. પાછી મૂકવા ફરી ટેપ કરો."],
  mPair: ["{p} and {p}: a pair!", "{p} और {p}: एक जोड़ी!", "{p} અને {p}: એક જોડી!"],
  mUnlike: ["A pair is two copies of the same prime.", "जोड़ी में एक ही अभाज्य के दो टाइल होते हैं।", "જોડી એટલે એક જ અવિભાજ્યની બે ટાઇલ."],
  mSplit: ["Pair split. The tiles are loose again.", "जोड़ी टूटी। टाइलें फिर अलग हैं।", "જોડી તૂટી. ટાઇલ ફરી છૂટી છે."],
  mAdd: ["You added a {p}. Tap it to take it back.", "{p} जोड़ा। वापस लेने के लिए उसे दबाओ।", "{p} ઉમેર્યો. પાછો લેવા તેને ટેપ કરો."],
  mFull: ["Too many: tap a tile to take it back.", "बहुत ज़्यादा: वापस लेने को टाइल दबाओ।", "ઘણી વધારે: પાછી લેવા ટાઇલ ટેપ કરો."],
  rPair: ["Right! A red tile has no partner.", "सही! लाल टाइल का कोई साथी नहीं।", "સાચું! લાલ ટાઇલને કોઈ જોડીદાર નથી."],   /* names no tile: the next step asks for that number */
  rPairAll: ["Every tile is in a pair!", "हर टाइल जोड़ी में है!", "દરેક ટાઇલ જોડીમાં છે!"],
  ansPair: ["Here are all the pairs.", "ये रही सारी जोड़ियाँ।", "આ રહી બધી જોડીઓ."],
  missPair: ["Look again: equal tiles are still loose.", "फिर देखो: बराबर टाइलें अब भी अलग हैं।", "ફરી જુઓ: સરખી ટાઇલ હજી છૂટી છે."],
  rSqYes: ["Yes! Every prime has a partner.", "हाँ! हर अभाज्य का साथी है।", "હા! દરેક અવિભાજ્યને જોડીદાર છે."],
  rSqNo: ["No! A prime has no partner.", "नहीं! एक अभाज्य अकेला है।", "ના! એક અવિભાજ્ય એકલો છે."],
  rSqOne: ["Yes! 1 × 1 = 1.", "हाँ! 1 × 1 = 1।", "હા! 1 × 1 = 1."],
  rSqThen: ["Right! Now pair the tiles to see why.", "सही! अब टाइलों की जोड़ी बनाकर कारण देखो।", "સાચું! હવે ટાઇલની જોડી બનાવી કારણ જુઓ."],
  missSq: ["Think: do all its primes come in pairs?", "सोचो: क्या सारे अभाज्य जोड़ी में हैं?", "વિચારો: શું બધા અવિભાજ્ય જોડીમાં છે?"],
  missSq1: ["Which number times itself gives 1?", "किस संख्या को उसी से गुणा करें तो 1 मिले?", "કઈ સંખ્યાને તેની સાથે ગુણતાં 1 મળે?"],
  rRoot: ["Right! {l} = {rt}, one from each pair.", "सही! {l} = {rt}, हर जोड़ी से एक।", "સાચું! {l} = {rt}, દરેક જોડીમાંથી એક."],
  missRoot: ["Take just one tile from each pair.", "हर जोड़ी से सिर्फ़ एक टाइल लो।", "દરેક જોડીમાંથી ફક્ત એક ટાઇલ લો."],
  ansRoot: ["Here is one tile from each pair.", "यह रही हर जोड़ी से एक टाइल।", "આ રહી દરેક જોડીમાંથી એક ટાઇલ."],
  rDiv: ["Right! {n} ÷ {m} = {q}, a perfect square.", "सही! {n} ÷ {m} = {q}, पूर्ण वर्ग।", "સાચું! {n} ÷ {m} = {q}, પૂર્ણ વર્ગ."],
  missDiv: ["Divide by the tiles with no partner.", "बिना साथी वाले टाइल से भाग दो।", "જોડી વગરની ટાઇલથી ભાગો."],
  rTiles: ["Right! No prime fits in 1.", "सही! 1 में कोई अभाज्य नहीं आता।", "સાચું! 1 માં કોઈ અવિભાજ્ય બેસતો નથી."],
  missTiles: ["Does any prime fit into 1?", "क्या 1 में कोई अभाज्य आता है?", "શું 1 માં કોઈ અવિભાજ્ય બેસે?"],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  rRepair: ["{n} × {m} = {s}. Every tile pairs!", "{n} × {m} = {s}। हर टाइल की जोड़ी बनी!", "{n} × {m} = {s}. દરેક ટાઇલની જોડી બની!"],
  missLow: ["Not enough: a tile is still red.", "काफ़ी नहीं: एक टाइल अब भी लाल है।", "પૂરતું નથી: એક ટાઇલ હજી લાલ છે."],
  missHigh: ["That works, but a smaller one does too.", "यह चलता है, पर इससे छोटी भी चलती है।", "આ ચાલે છે, પણ તેથી નાની પણ ચાલે."],
  ansRepair: ["The smallest multiplier is {m}.", "सबसे छोटा गुणक {m} है।", "સૌથી નાનો ગુણક {m} છે."],
  cPaired: ["In pairs: {n}", "जोड़ी में: {n}", "જોડીમાં: {n}"], cLoose: ["No pair yet: {n}", "बिना जोड़ी: {n}", "જોડી વગર: {n}"],
  vOne: ["1 = 1 × 1, so 1 is a perfect square.", "1 = 1 × 1, इसलिए 1 पूर्ण वर्ग है।", "1 = 1 × 1, તેથી 1 પૂર્ણ વર્ગ છે."],
  vDiv: ["{n} ÷ {m} = {q} = {rt} × {rt}", "{n} ÷ {m} = {q} = {rt} × {rt}", "{n} ÷ {m} = {q} = {rt} × {rt}"],
  vMul: ["{n} × {m} = {s} = {rt} × {rt}", "{n} × {m} = {s} = {rt} × {rt}", "{n} × {m} = {s} = {rt} × {rt}"],
  hSq1: ["Break {n} into a product of primes.", "{n} को अभाज्यों के गुणनफल में तोड़ो।", "{n} ને અવિભાજ્યના ગુણાકારમાં તોડો."],
  hSq2: ["Every prime needs a partner for a square.", "वर्ग के लिए हर अभाज्य का साथी चाहिए।", "ચોરસ માટે દરેક અવિભાજ્યને જોડીદાર જોઈએ."],
  hSq3: ["Count each prime. Are all counts even?", "हर अभाज्य गिनो। क्या सब गिनतियाँ सम हैं?", "દરેક અવિભાજ્ય ગણો. શું બધી ગણતરી યુગ્મ છે?"],
  hSq3a: ["1 has no prime tiles at all.", "1 में कोई अभाज्य टाइल नहीं है।", "1 માં કોઈ અવિભાજ્ય ટાઇલ નથી."],
  hPr1: ["Which tiles carry the same prime?", "किन टाइलों पर एक ही अभाज्य है?", "કઈ ટાઇલ પર એક જ અવિભાજ્ય છે?"],
  hPr2: ["Start with the smallest prime's tiles.", "सबसे छोटे अभाज्य की टाइलों से शुरू करो।", "સૌથી નાના અવિભાજ્યની ટાઇલથી શરૂ કરો."],
  hPr3: ["Drag one {p} onto the other {p}.", "एक {p} को दूसरे {p} पर खींचो।", "એક {p} ને બીજા {p} પર ખેંચો."],
  hPr3a: ["Is any loose tile equal to another?", "क्या कोई अलग टाइल दूसरी के बराबर है?", "શું કોઈ છૂટી ટાઇલ બીજી જેવી છે?"],
  hRp1: ["Which tiles are red? They need partners.", "कौन-से टाइल लाल हैं? उन्हें साथी चाहिए।", "કઈ ટાઇલ લાલ છે? તેમને જોડીદાર જોઈએ."],
  hRp2: ["Multiply by the product of the red tiles.", "लाल टाइलों के गुणनफल से गुणा करो।", "લાલ ટાઇલના ગુણાકારથી ગુણો."],
  hRp3: ["Give each red tile a partner just like it.", "हर लाल टाइल को उसी जैसा साथी दो।", "દરેક લાલ ટાઇલને તેના જેવો જોડીદાર આપો."],
  hRt1: ["Each pair gives one tile for the root.", "हर जोड़ी मूल के लिए एक टाइल देती है।", "દરેક જોડી મૂળ માટે એક ટાઇલ આપે છે."],
  hRt2: ["Tap one tile in each green pair.", "हर हरी जोड़ी में एक टाइल दबाओ।", "દરેક લીલી જોડીમાં એક ટાઇલ ટેપ કરો."],
  hRt3: ["{k} pairs, so the root has {k} tiles.", "{k} जोड़ियाँ, इसलिए मूल में {k} टाइलें।", "{k} જોડી, તેથી મૂળમાં {k} ટાઇલ."],
  hDv1: ["Which tiles have no partner?", "किन टाइलों का साथी नहीं है?", "કઈ ટાઇલને જોડીદાર નથી?"],
  hDv2: ["Divide by them to remove those tiles.", "भाग देने से वे टाइल हट जाते हैं।", "ભાગવાથી તે ટાઇલ નીકળી જાય છે."],
  hDv3: ["Divide by the product of the red tiles.", "लाल टाइलों के गुणनफल से भाग दो।", "લાલ ટાઇલના ગુણાકારથી ભાગો."],
  hTl1: ["Which primes multiply to make 1?", "कौन-से अभाज्य गुणा करके 1 बनाते हैं?", "કયા અવિભાજ્યનો ગુણાકાર 1 થાય?"],
  hTl2: ["The smallest prime is 2, more than 1.", "सबसे छोटा अभाज्य 2 है, जो 1 से बड़ा है।", "સૌથી નાનો અવિભાજ્ય 2 છે, જે 1 થી મોટો છે."],
  hTl3: ["Can any prime divide 1 exactly?", "क्या कोई अभाज्य 1 को पूरा भाग दे सकता है?", "શું કોઈ અવિભાજ્ય 1 ને પૂરો ભાગી શકે?"],
  wFac: ["{n} = {l}", "{n} = {l}", "{n} = {l}"],
  wNone: ["1 has no prime tiles.", "1 में कोई अभाज्य टाइल नहीं है।", "1 માં કોઈ અવિભાજ્ય ટાઇલ નથી."],
  wOne: ["Nothing is left alone: 1 = 1 × 1, a perfect square.", "कोई अकेला नहीं: 1 = 1 × 1, पूर्ण वर्ग।", "કોઈ એકલું નથી: 1 = 1 × 1, પૂર્ણ વર્ગ."],
  wEven: ["Every prime has a partner, so {n} is a perfect square.", "हर अभाज्य का साथी है, इसलिए {n} पूर्ण वर्ग है।", "દરેક અવિભાજ્યને જોડીદાર છે, તેથી {n} પૂર્ણ વર્ગ છે."],
  wOdd: ["{l} has no partner, so {n} is not a perfect square.", "{l} का साथी नहीं, इसलिए {n} पूर्ण वर्ग नहीं है।", "{l} ને જોડીદાર નથી, તેથી {n} પૂર્ણ વર્ગ નથી."],
  wRoot: ["Square root: {l} = {rt}.", "वर्गमूल: {l} = {rt}।", "વર્ગમૂળ: {l} = {rt}."],
  wMult: ["Multiply by {m}: {n} × {m} = {s} = {rt} × {rt}.", "{m} से गुणा करो: {n} × {m} = {s} = {rt} × {rt}।", "{m} થી ગુણો: {n} × {m} = {s} = {rt} × {rt}."],
  wDiv: ["Divide by {m}: {n} ÷ {m} = {q} = {rt} × {rt}.", "{m} से भाग दो: {n} ÷ {m} = {q} = {rt} × {rt}।", "{m} થી ભાગો: {n} ÷ {m} = {q} = {rt} × {rt}."]
});

var RR = [
  { n: 180, steps: ["pickSq", "pair", "repair"] },
  { n: 1225, steps: ["pair", "root"] },
  { n: 1, steps: ["pickTiles", "pickSq"], d: [1, 2] },
  { n: 2, steps: ["pickSq", "repair"] },
  { n: 2400, steps: ["pair", "repair"] },
  { n: 2800, steps: ["pickSq", "pair", "pickDiv"], d: [5, 14], zero: true }   /* divide here, not after a multiply step: the multiply praise would announce the divisor */
];
var CG = { hits: [], tw: 104 }, MAXADD = 4, TRAY = [2, 3, 5, 7];

/* ---- the maths: all of it from the factorisation ---- */
function pf(n) { var out = [], d = 2; while (d * d <= n) { while (n % d === 0) { out.push(d); n /= d; } d++; } if (n > 1) out.push(n); return out; }
function expMap(n) { var m = {}; pf(n).forEach(function (p) { m[p] = (m[p] || 0) + 1; }); return m; }
function primesOf(n) { return Object.keys(expMap(n)).map(Number).sort(function (a, b) { return a - b; }); }
function isSq(n) { var m = expMap(n); return Object.keys(m).every(function (p) { return m[p] % 2 === 0; }); }
function oddList(n) { var m = expMap(n); return primesOf(n).filter(function (p) { return m[p] % 2; }); }
function prodOf(a) { return a.reduce(function (s, v) { return s * v; }, 1); }
function oddProd(n) { return prodOf(oddList(n)); }
function rootOf(n) { var m = expMap(n), v = 1; Object.keys(m).forEach(function (p) { v *= Math.pow(+p, Math.floor(m[p] / 2)); }); return v; }
function maxPairs(n) { var m = expMap(n), c = 0; Object.keys(m).forEach(function (p) { c += Math.floor(m[p] / 2); }); return c; }
function autoPairs(P) { var out = [], last = {}; P.forEach(function (p, i) { if (last[p] != null) { out.push([last[p], i]); last[p] = null; } else last[p] = i; }); return out; }
function looseIdx(w) { var used = {}; w.pairs.forEach(function (pr) { used[pr[0]] = used[pr[1]] = 1; }); return w.P.map(function (p, i) { return i; }).filter(function (i) { return !used[i]; }); }
function redPrimes(w) { var c = {}; looseIdx(w).forEach(function (i) { c[w.P[i]] = (c[w.P[i]] || 0) + 1; }); return Object.keys(c).filter(function (p) { return c[p] === 1; }).map(Number).sort(function (a, b) { return a - b; }); }
function joinX(a) { return a.join(" × "); }
function halfTiles(n) { var m = expMap(n), out = []; Object.keys(m).forEach(function (p) { for (var k = 0; k < Math.floor(m[p] / 2); k++) out.push(+p); }); return out.sort(function (a, b) { return a - b; }); }
function rootOk(w) {   /* exactly one tile taken from every pair, and nothing taken from outside a pair */
  var inP = {}; w.pairs.forEach(function (pr) { inP[pr[0]] = inP[pr[1]] = 1; });
  return w.take.every(function (i) { return inP[i]; }) && w.pairs.every(function (pr) { return (w.take.indexOf(pr[0]) >= 0) + (w.take.indexOf(pr[1]) >= 0) === 1; });
}

/* ---- what the board may show: nothing of the factorisation before the child has answered ---- */
function shown(r) { return S.si > 0 || S.closed || !isPick(stepId()); }   /* the tiles: a first "decide" question shows only the number */
function known(r) { var k = r.steps.indexOf("pair"); return k >= 0 ? S.si > k || S.closed : S.si > 0 || S.closed; }   /* red tiles, factor line, counters: only after the child has paired (or answered) */

/* ---- the rail of tiles ---- */
function groupsOf(P, pairs) {
  var first = {}, skip = {}, out = [];
  pairs.forEach(function (pr) { first[pr[0]] = pr; skip[pr[1]] = 1; });
  P.forEach(function (p, i) { if (skip[i]) return; out.push(first[i] ? { pair: first[i], p: p } : { i: i, p: p }); });
  return out;
}
function railW(groups, tw) { var s = 0; groups.forEach(function (gr) { s += gr.pair ? 2 * tw + 24 : tw; }); return s + 18 * Math.max(0, groups.length - 1); }
function pickTw(groups, avail, sizes) { for (var i = 0; i < sizes.length; i++) if (railW(groups, sizes[i]) <= avail) return sizes[i]; return sizes[sizes.length - 1]; }
function fitTw(P, pairs, avail, max, min) {   /* the biggest tile that fits this step's rail, loose AND fully paired, so tiles never jump */
  var sz = [150, 136, 128, 120, 112, 104, 96, 88, 80, 72, 64].filter(function (s) { return s <= max && s >= (min || 0); }); if (!sz.length) sz = [min || 64];
  return Math.min(pickTw(groupsOf(P, pairs), avail, sz), pickTw(groupsOf(P, autoPairs(P)), avail, sz));
}
function tileBox(g, x, y, tw, p, st) {
  var fill = "#fff", stroke = C.accent, sw = 4, dash = null, ts = tw >= 128 ? "xl" : tw >= 72 ? "prompt" : "label";
  if (st === "loose") fill = C.accentPale;
  else if (st === "red") { stroke = C.coral; sw = 9; }
  else if (st === "sel") { stroke = C.purple; sw = 9; fill = C.accentPale; }
  else if (st === "pair") stroke = C.good;
  else if (st === "bad") { stroke = C.coralDark; sw = 9; fill = C.warmPale; }
  else if (st === "ghost") { stroke = C.hair; fill = "none"; dash = "8 10"; sw = 4; }
  el("rect", { x: x, y: y, width: tw, height: tw, rx: Math.min(22, tw / 4), fill: fill, stroke: stroke, "stroke-width": sw, "stroke-dasharray": dash }, g);
  if (st !== "ghost") txt(g, String(p), x + tw / 2, y + tw / 2 + T[ts] * 0.35, { size: ts, anchor: "middle", fill: C.ink });
}
function drawRail(g, P, pairs, cx, cy, tw, o) {   /* o: red, sel, drag, bad, split (pair step hits), take (root step hits), taken {i:1} */
  var groups = groupsOf(P, pairs), x = cx - railW(groups, tw) / 2, cnt = {}, tk = o.taken || {}, y = cy - tw / 2;
  if (!P.length) { el("rect", { x: cx - 200, y: y - 8, width: 400, height: tw + 16, rx: 30, fill: "none", stroke: C.hair, "stroke-width": 5, "stroke-dasharray": "10 12" }, g); return; }
  P.forEach(function (p, i) { if (!pairs.some(function (pr) { return pr[0] === i || pr[1] === i; })) cnt[p] = (cnt[p] || 0) + 1; });
  groups.forEach(function (gr) {
    var wd;
    if (gr.pair) {
      wd = 2 * tw + 24;
      el("rect", { x: x, y: y - 8, width: wd, height: tw + 16, rx: Math.min(34, (tw + 16) / 2), fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g);
      gr.pair.forEach(function (i, k) { var tx = x + 8 + k * (tw + 8); tileBox(g, tx, y, tw, gr.p, tk[i] ? "ghost" : "pair"); if (o.take && !tk[i]) CG.hits.push({ name: "t" + i, x: tx, y: y, w: tw, h: tw }); });
      if (o.split) CG.hits.push({ name: "p" + gr.pair[0], x: x, y: y - 8, w: wd, h: tw + 16 });
    } else {
      wd = tw;
      var st = o.drag === gr.i || tk[gr.i] ? "ghost" : o.bad && (o.bad.a === gr.i || o.bad.b === gr.i) ? "bad" : o.sel === gr.i ? "sel" : o.red && cnt[gr.p] === 1 ? "red" : "loose";
      tileBox(g, x, y, tw, gr.p, st);
      if (o.split || (o.take && !tk[gr.i])) CG.hits.push({ name: "t" + gr.i, x: x, y: y, w: tw, h: tw });
    }
    x += wd + 18;
  });
}
function drawHits(g) {   /* the grab targets go LAST so nothing drawn later can sit on top of them */
  CG.hits.forEach(function (h) {
    var hg = grp(g, { "data-drag": h.name }), hw = Math.max(h.w, TOUCH), hh = Math.max(h.h, TOUCH);
    el("rect", { x: h.x - (hw - h.w) / 2, y: h.y - (hh - h.h) / 2, width: hw, height: hh, fill: "transparent" }, hg);
  });
}
/* "180 = 2² × 3² × 5" as one text element with raised exponents */
function expoText(g, x, y, n, maxw, sizes, fill, anchor) {
  var m = expMap(n), ps = primesOf(n), i, key = sizes[sizes.length - 1];
  function sup(s) { return Math.max(28, T[s] * 0.6); }
  function width(s) { var tot = measure(n + " = ", T[s]); ps.forEach(function (p, k) { tot += measure((k ? " × " : "") + p, T[s]) + (m[p] > 1 ? measure(String(m[p]), sup(s)) : 0); }); return tot; }
  if (n === 1) return txt(g, "1", x, y, { size: sizes[0], fill: fill, anchor: anchor || "start" });
  for (i = 0; i < sizes.length; i++) if (width(sizes[i]) <= maxw) { key = sizes[i]; break; }
  var s = T[key], t = el("text", { x: x, y: y, "font-size": s, "font-weight": BOLD, "text-anchor": anchor || "start", fill: fill || C.ink, "font-family": FONT, style: "white-space:pre" }, g), lift = false;
  function span(str, o) { var ts = el("tspan", o || {}, t); ts.textContent = str; return ts; }
  span(n + " = ");
  ps.forEach(function (p, k) {
    span((k ? " × " : "") + p, lift ? { dy: s * 0.35 } : {}); lift = false;
    if (m[p] > 1) { span(String(m[p]), { "font-size": sup(key), dy: -s * 0.35 }); lift = true; }
  });
  return t;
}
function heading(g, n, kn, avail) { if (kn && pf(n).length > 1) expoText(g, 60, 96, n, avail, ["xl", "speech", "prompt"], C.ink); else txt(g, String(n), 60, 96, { size: "xl", fill: C.ink }); }
function chipL(g, x, y, text, o) { var w = measure(text, T.micro) + 34; chip(g, x + w / 2, y, text, o); return x + w + 16; }

/* ---- pairing moves ---- */
function isLoose(w, i) { return looseIdx(w).indexOf(i) >= 0; }
function tryPair(i, j) {
  var w = S.w;
  if (i === j || !isLoose(w, i) || !isLoose(w, j)) return;
  if (w.P[i] === w.P[j]) { w.pairs.push([Math.min(i, j), Math.max(i, j)]); w.sel = null; w.bad = null; sfx.pop(); say(tr("mPair", { p: w.P[i] }), "good"); }   /* no "all pairs made": the child decides when to Check */
  else { w.bad = { a: i, b: j, at: now() }; w.sel = null; tween(1300); softMiss(tr("mUnlike")); }
}
function tapTile(i) {
  var w = S.w; if (!isLoose(w, i)) return;
  if (w.sel == null) { w.sel = i; sfx.tick(); } else if (w.sel === i) w.sel = null; else tryPair(w.sel, i);
}
function splitPair(i) {
  var w = S.w, k = -1; w.pairs.forEach(function (pr, q) { if (pr[0] === i) k = q; });
  if (k < 0) return; w.pairs.splice(k, 1); w.sel = null; sfx.tick(); say(tr("mSplit"), "info");
}
function tileAt(x, y, ex) {
  for (var q = 0; q < CG.hits.length; q++) { var h = CG.hits[q], i = +h.name.slice(1); if (h.name[0] === "t" && i !== ex && x >= h.x - 14 && x <= h.x + h.w + 14 && y >= h.y - 14 && y <= h.y + h.h + 14) return i; }
  return -1;
}

/* ---- the boards ---- */
function numberCard(g, bw, bh, n) {   /* a "decide first" question: the number alone, no tiles, no factor line, no counts */
  var w = Math.max(520, Math.round(bw * 0.62)), h = Math.round(bh * 0.62), x = (bw - w) / 2, y = (bh - h) / 2;
  el("rect", { x: x, y: y, width: w, height: h, rx: 36, fill: "#fff", stroke: C.accent, "stroke-width": 5 }, g);
  txt(g, String(n), bw / 2, y + h / 2 + T.hero * 0.35, { size: "hero", anchor: "middle", fill: C.ink });
}
function rootTray(g, bw, cy, w) {   /* the tiles the child took, one from each pair; "= root" only after Check */
  var t2 = 104, items = w.take.map(function (i) { return w.P[i]; }), k = items.length, eq = S.closed ? "= " + rootOf(roundOf().n) : "";
  var inner = k ? k * t2 + (k - 1) * 64 : t2, eqW = eq ? measure(eq, T.xl) + 30 : 0, trW = Math.max(420, inner + eqW + 60), x = bw / 2 - (inner + eqW) / 2, y = cy - t2 / 2;
  el("rect", { x: bw / 2 - trW / 2, y: y - 14, width: trW, height: t2 + 28, rx: 30, fill: "#fff", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": k ? null : "10 12" }, g);
  if (!k) { tileBox(g, x, y, t2, 0, "ghost"); return; }
  items.forEach(function (p, j) {
    tileBox(g, x, y, t2, p, S.closed ? "pair" : "sel");
    if (!S.closed) CG.hits.push({ name: "r" + w.take[j], x: x, y: y, w: t2, h: t2 });
    x += t2; if (j < k - 1) { txt(g, "×", x + 32, cy + 18, { size: "xl", anchor: "middle", fill: C.inkSoft }); x += 64; }
  });
  if (eq) txt(g, eq, x + 30, cy + 20, { size: "xl", fill: C.goodDark });
}
function drawMain(g, bw, bh) {
  var r = roundOf(), w = S.w, id = stepId(), n = r.n, avail = bw - 120, kn = known(r), root = id === "root";
  if (!shown(r)) { numberCard(g, bw, bh, n); return; }
  var live = !S.closed && (id === "pair" || root), tk = {};
  w.take.forEach(function (i) { tk[i] = 1; });
  heading(g, n, kn, avail);
  var tw = fitTw(w.P, w.pairs, avail, Math.floor(bh * (root ? 0.24 : 0.27)), live ? 80 : 0), cy = Math.round(bh * (root ? 0.4 : 0.47)); CG.tw = tw;
  drawRail(g, w.P, w.pairs, bw / 2, cy, tw, { red: kn, sel: w.sel, drag: w.drag ? w.drag.i : null, bad: w.bad && now() - w.bad.at < 1200 ? w.bad : null, split: live && id === "pair", take: live && root, taken: tk });
  if (root) rootTray(g, bw, cy + tw / 2 + 100, w);
  else if (kn && w.P.length) {
    var cyc = cy + tw / 2 + 58, x = chipL(g, 60, cyc, tr("cPaired", { n: 2 * w.pairs.length }), { fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    chipL(g, x, cyc, tr("cLoose", { n: w.P.length - 2 * w.pairs.length }), redPrimes(w).length ? { fill: "#fff", stroke: C.coral, ink: C.coralDark } : {});
  }
  if (S.closed) {
    var m = oddProd(n), line = id === "pickDiv" ? tr("vDiv", { n: n, m: m, q: n / m, rt: rootOf(n / m) }) : n === 1 && id === "pickSq" ? tr("vOne") : "";
    if (line) pill2(g, 60, bh - 96, bw - 120, 56, line, { fill: C.goodPale, stroke: C.good, ink: C.goodDark, size: "micro" });
  }
  if (w.drag && live) tileBox(g, w.drag.x - tw / 2, w.drag.y - tw / 2, tw, w.P[w.drag.i], "sel");
}
function drawRepair(g, bw, bh) {
  var r = roundOf(), w = S.w, n = r.n, avail = bw - 120;
  if (S.closed) {   /* the rebuilt number: ONE rail, every tile paired, and the line that says why */
    var m = prodOf(w.add), s = n * m, P2 = pf(s), np = autoPairs(P2);
    txt(g, tr("vMul", { n: n, m: m, s: s, rt: rootOf(s) }), 60, 96, { size: "xl", fill: C.goodDark, maxw: avail, sizes: ["xl", "speech", "prompt"] });
    drawRail(g, P2, np, bw / 2, Math.round(bh * 0.55), fitTw(P2, np, avail, Math.floor(bh * 0.3)), { red: true });
    return;
  }
  heading(g, n, true, avail);
  var op = autoPairs(w.P), tw = fitTw(w.P, op, avail, Math.floor(bh * 0.24)), cy = Math.round(bh * 0.38);
  drawRail(g, w.P, op, bw / 2, cy, tw, { red: true });
  /* below: "×" and the tiles the child multiplies by (left), the prime tiles to tap (right). No product and no verdict until Check. */
  var y2 = Math.round(bh * 0.76), t2 = 104, gap = 18, ty = y2 - t2 / 2, x = 128;
  txt(g, "×", 80, y2 + 20, { size: "xl", anchor: "middle", fill: C.ink });
  w.add.forEach(function (p, k) { tileBox(g, x, ty, t2, p, "sel"); CG.hits.push({ name: "m" + k, x: x, y: ty, w: t2, h: t2 }); x += t2 + gap; });
  if (w.add.length < MAXADD) tileBox(g, x, ty, t2, 0, "ghost");
  var trW = TRAY.length * t2 + (TRAY.length - 1) * gap, tx = bw - 60 - trW;
  el("rect", { x: tx - 16, y: ty - 14, width: trW + 32, height: t2 + 28, rx: 30, fill: "#fff", stroke: C.hair, "stroke-width": 4 }, g);
  TRAY.forEach(function (p, k) { var xx = tx + k * (t2 + gap); tileBox(g, xx, ty, t2, p, "loose"); CG.hits.push({ name: "a" + p, x: xx, y: ty, w: t2, h: t2 }); });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { P: pf(r.n), pairs: [], sel: null, drag: null, bad: null, add: [], take: [] }; },
  task: function (r, id) {
    var n = r.n;
    if (id === "pickSq") return tr(r.zero ? "tSq0" : S.si === 0 && r.steps.indexOf("pair") > 0 ? "tSqP" : "tSq", { n: n });
    if (id === "pair") return tr("tPair", { n: n });
    if (id === "repair") return tr("tRepair", { n: n });
    if (id === "root") return tr("tRoot", { n: n });
    if (id === "pickDiv") return tr("tDiv", { n: n });
    return tr("tTiles", { n: n });
  },
  say: function (r, id) { return id === "pair" ? tr("sayPair") : id === "repair" ? tr("sayRepair") : id === "root" ? tr("sayRoot") : tr(shown(r) ? "sayPick" : "sayThink"); },
  ready: function (r, id, w) { return id === "pair" ? w.pairs.length > 0 : id === "root" ? w.take.length > 0 : id === "repair" ? w.add.length > 0 : true; },
  judge: function (r, id, w) {
    if (id === "pair") return w.pairs.length >= maxPairs(r.n) ? null : { kind: "more" };
    if (id === "root") return rootOk(w) ? null : { kind: "root" };
    if (id === "repair") { var m = prodOf(w.add); return m === oddProd(r.n) ? null : { kind: isSq(r.n * m) ? "high" : "low" }; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "pair") { w.pairs = autoPairs(w.P); w.sel = null; w.drag = null; }
    if (id === "repair") w.add = oddList(r.n);
    if (id === "root") w.take = w.pairs.map(function (pr) { return pr[0]; });
  },
  pick: function (r, id) {
    var n = r.n;
    if (id === "pickSq") return { opts: [tr("oYes"), tr("oNo")], ans: tr(isSq(n) ? "oYes" : "oNo") };
    var v = id === "pickDiv" ? oddProd(n) : pf(n).length;
    return { opts: [v].concat(r.d).sort(function (a, b) { return a - b; }).map(String), ans: String(v) };
  },
  truth: function (r) {
    var n = r.n, m = oddProd(n);
    if (isSq(n)) return n + " = " + rootOf(n) + " × " + rootOf(n);
    if (r.steps.indexOf("pickDiv") >= 0) return n + " ÷ " + m + " = " + n / m + " = " + rootOf(n / m) + " × " + rootOf(n / m);
    return n + " × " + m + " = " + n * m + " = " + rootOf(n * m) + " × " + rootOf(n * m);
  },
  msg: function (r, id, kind, j) {
    var n = r.n, w = S.w, m = oddProd(n);
    if (id === "pair") { if (kind === "ans") return tr("ansPair"); if (kind !== "right") return tr("missPair"); return tr(redPrimes(w).length ? "rPair" : "rPairAll"); }
    if (id === "repair") {
      if (kind === "right") return tr("rRepair", { n: n, m: prodOf(w.add), s: n * prodOf(w.add) });
      if (kind === "ans") return tr("ansRepair", { m: m });
      return tr(j && j.kind === "high" ? "missHigh" : "missLow");
    }
    if (id === "root") return kind === "right" ? tr("rRoot", { l: joinX(halfTiles(n)), rt: rootOf(n) }) : kind === "ans" ? tr("ansRoot") : tr("missRoot");
    if (kind === "ans") return tr("ansPick");
    if (id === "pickSq") {
      if (kind !== "right") return tr(n === 1 ? "missSq1" : "missSq");
      return tr(n === 1 ? "rSqOne" : r.steps[S.si + 1] === "pair" ? "rSqThen" : isSq(n) ? "rSqYes" : "rSqNo");   /* before the pair step: no "a prime has no partner" - the child is about to find that */
    }
    if (id === "pickDiv") return kind === "right" ? tr("rDiv", { n: n, m: m, q: n / m }) : tr("missDiv");
    return kind === "right" ? tr("rTiles") : tr("missTiles");
  },
  hints: function (r, id, w) {
    var n = r.n;
    if (id === "pickSq") return n === 1 ? [tr("hSq3a"), tr("hSq2"), tr("missSq1")] : [tr("hSq1", { n: n }), tr("hSq2"), tr("hSq3")];
    if (id === "pair") {
      var c = {}, pp = 0; looseIdx(w).forEach(function (i) { c[w.P[i]] = (c[w.P[i]] || 0) + 1; }); Object.keys(c).forEach(function (p) { if (!pp && c[p] >= 2) pp = +p; });
      return [tr("hPr1"), tr("hPr2"), pp ? tr("hPr3", { p: pp }) : tr("hPr3a")];
    }
    if (id === "repair") return [tr("hRp1"), tr("hRp2"), tr("hRp3")];
    if (id === "root") return [tr("hRt1"), tr("hRt2"), tr("hRt3", { k: w.pairs.length })];
    if (id === "pickDiv") return [tr("hDv1"), tr("hDv2"), tr("hDv3")];
    return [tr("hTl1"), tr("hTl2"), tr("hTl3")];
  },
  working: function (r) {
    var n = r.n, m = oddProd(n), s = n * m;
    if (n === 1) return [tr("wNone"), tr("wOne")];
    var fac = tr("wFac", { n: n, l: joinX(pf(n)) });
    if (isSq(n)) return [fac, tr("wEven", { n: n }), tr("wRoot", { l: joinX(halfTiles(n)), rt: rootOf(n) })];
    var odd = tr("wOdd", { l: joinX(oddList(n)), n: n });
    if (r.steps.indexOf("pickDiv") >= 0) return [fac, odd, tr("wDiv", { m: m, n: n, q: n / m, rt: rootOf(n / m) })];
    return [fac, odd, tr("wMult", { m: m, n: n, s: s, rt: rootOf(s) })];
  },
  snap: function (r, w, id) {   /* the host sees only what the child can see: no verdict or multiplier before Check */
    var sh = S.screen === "walk" && shown(r), kn = S.screen === "walk" && known(r);
    return { number: r.n, primeTiles: sh ? w.P.slice() : [], pairsMade: w.pairs.length, tilesAlone: kn ? w.P.length - 2 * w.pairs.length : null, redTiles: kn ? redPrimes(w) : [],
      multiplierTiles: w.add.slice(), rootTiles: w.take.map(function (i) { return w.P[i]; }),
      isPerfectSquare: S.closed ? isSq(r.n) : null, smallestMultiplier: S.closed ? oddProd(r.n) : null };
  },
  secrets: function (r, id) {   /* what must not be on screen at the START of this step */
    var n = r.n, m = oddProd(n), lone = pf(n).length - 2 * maxPairs(n);
    if (id === "pickSq" || id === "pickTiles" || id === "pair") return n === 1 ? ["1 = 1 × 1", tr("wNone")] : [n + " =", tr("cLoose", { n: lone }), tr("cPaired", { n: 2 * maxPairs(n) })].concat(id === "pair" ? [] : [tr("cLoose", { n: pf(n).length })]);
    if (id === "root") return [String(rootOf(n)), "= " + rootOf(n)];
    if (id === "repair") return [n + " × " + m, "= " + n * m, tr("rPairAll")];
    if (id === "pickDiv") return [n + " ÷", "= " + n / m];
    return [];
  },
  selfcheck: function () {   /* every stored answer re-derived by brute force, not from the factorisation */
    var bad = [];
    function sq(x) { var q = Math.round(Math.sqrt(x)); return q * q === x ? q : -1; }
    RR.forEach(function (r, i) {
      var n = r.n, tag = "round " + (i + 1) + " (" + n + ")", k = 1, d = 1;
      if (prodOf(pf(n)) !== n || pf(n).some(function (p) { return primesOf(p).length !== 1 || pf(p).length !== 1; })) bad.push(tag + ": the tiles are not the prime factors");
      if ((sq(n) >= 0) !== isSq(n)) bad.push(tag + ": perfect-square verdict");
      if (isSq(n) && rootOf(n) !== sq(n)) bad.push(tag + ": root");
      while (sq(n * k) < 0) k++; if (k !== oddProd(n)) bad.push(tag + ": smallest multiplier " + k + " vs " + oddProd(n));
      while (n % d || sq(n / d) < 0) d++; if (d !== oddProd(n)) bad.push(tag + ": smallest divisor " + d + " vs " + oddProd(n));
      if (oddList(n).length > MAXADD || oddList(n).some(function (p) { return TRAY.indexOf(p) < 0; })) bad.push(tag + ": the multiplier tiles are not all in the tray");
      if (r.steps.indexOf("root") >= 0 && prodOf(halfTiles(n)) !== sq(n)) bad.push(tag + ": one tile from each pair is not the root");
      r.steps.forEach(function (id) {
        if (!isPick(id)) return; var p = ENG.pick(r, id);
        if (p.opts.filter(function (o) { return o === p.ans; }).length !== 1 || p.opts.some(function (o, j) { return p.opts.indexOf(o) !== j; })) bad.push(tag + " " + id + ": options");
        if (id === "pickTiles" && p.ans !== String(pf(n).length)) bad.push(tag + ": tile count");
        if (id === "pickDiv") p.opts.forEach(function (o) { if (+o !== d && n % +o === 0 && sq(n / +o) >= 0) bad.push(tag + ": distractor " + o + " also gives a square"); });
      });
    });
    return bad;
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "repair") w.add = oddList(r.n).concat([2]);   /* one tile too many and still a lone prime: "not enough" */
    if (id === "pair") w.pairs = autoPairs(w.P).slice(1);
    if (id === "root") w.take = w.pairs[0].slice();
  },
  introArt: function (g, x, y, w, h) { [2, 2, 3, 3, 5].forEach(function (p, i) { tileBox(g, x + w / 2 - 270 + i * 112, y + h / 2 - 50, 100, p, i < 2 ? "pair" : i < 4 ? "loose" : "red"); }); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), mm = /^([tpram])(\d+)$/.exec(name || ""), k = mm ? mm[1] : "", v = mm ? +mm[2] : -1;
    if (id === "pair") {
      if (kind === "down") { if (k === "t") w.drag = { i: v, x: x, y: y }; }
      else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } }
      else if (kind === "cancel") w.drag = null;
      else {
        var d = w.drag; w.drag = null;
        if (k === "t" && !moved) tapTile(v);
        else if (k === "p" && !moved) splitPair(v);
        else if (d && moved) { var j = tileAt(x, y, d.i); if (j >= 0) tryPair(d.i, j); }
        else if (!name) w.sel = null;
      }
      return;
    }
    if (kind !== "up" || moved) return;
    if (id === "root") {
      if (k === "t" && w.take.indexOf(v) < 0) { w.take.push(v); sfx.pop(); }
      else if (k === "r") { w.take = w.take.filter(function (i) { return i !== v; }); sfx.tick(); }
    }
    if (id === "repair") {
      if (k === "a") { if (w.add.length >= MAXADD) say(tr("mFull"), "info"); else { w.add.push(v); sfx.pop(); say(tr("mAdd", { p: v }), "info"); } }
      else if (k === "m") { w.add.splice(v, 1); sfx.tick(); say(tr("sayRepair"), "info"); }
    }
  },
  draw: function (g, bw, bh) { CG.hits = []; var f = grp(g, { "data-fig": "1" }); if (stepId() === "repair") drawRepair(f, bw, bh); else drawMain(f, bw, bh); drawHits(f); },
  geo: function () { return { tiles: CG.hits.map(function (h) { return { name: h.name, cx: h.x + h.w / 2, cy: h.y + h.h / 2 }; }), P: S.w.P, pairs: S.w.pairs, add: S.w.add, take: S.w.take, step: stepId() }; },
  pillKeys: { sayPick: 0, sayThink: 0, sayPair: 0, sayRepair: 0, sayRoot: 0, mPair: { p: 5 }, mUnlike: 0, mSplit: 0, mAdd: { p: 7 }, mFull: 0, rPair: 0, rPairAll: 0, ansPair: 0, missPair: 0,
    rSqYes: 0, rSqNo: 0, rSqOne: 0, rSqThen: 0, missSq: 0, missSq1: 0, rRoot: { l: "5 × 7", rt: 35 }, missRoot: 0, ansRoot: 0, rDiv: { n: 2800, m: 7, q: 400 }, missDiv: 0, rTiles: 0, missTiles: 0, ansPick: 0,
    rRepair: { n: 2400, m: 6, s: 14400 }, missLow: 0, missHigh: 0, ansRepair: { m: 6 },
    hSq1: { n: 2800 }, hSq2: 0, hSq3: 0, hSq3a: 0, hPr1: 0, hPr2: 0, hPr3: { p: 5 }, hPr3a: 0, hRp1: 0, hRp2: 0, hRp3: 0, hRt1: 0, hRt2: 0, hRt3: { k: 2 }, hDv1: 0, hDv2: 0, hDv3: 0, hTl1: 0, hTl2: 0, hTl3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "prime_factor_pairing" });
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
