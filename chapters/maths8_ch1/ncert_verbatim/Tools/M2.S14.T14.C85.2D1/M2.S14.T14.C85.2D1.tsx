// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch1_viral_newtools/class8_ch1_root_between_which_numbers.html ("Root Between Which Numbers", M2.S14.T14.C85.2D1; the HTML's own id was class8_ch1_root_between_which_numbers).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S14.T14.C85.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Root Between Which Numbers board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Root Between Which Numbers"></svg>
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
/* Root Between Which Numbers · M2.S14.T14.C85.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 1 A Square and A Cube.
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
var TOOL_ID = "M2.S14.T14.C85.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Root Between Which Numbers
// KEY: root_between_which_numbers
// PICS: hero_between

/* NCERT Ganita Prakash Grade 8 ch 1, estimating a square root. Learning object: a number line 0..15 with a flag.
   The child drops the flag where the root of a number sits; the tool shades the two whole numbers it sits between. The flag starts at 0 every
   round, and the squares row + the two multiplications (a x a from the left, b x b from the right, A < N < B) appear only once the round's
   last question is answered (educator feedback 2026-11-23: nothing the child is asked may already be on the board). Every number is computed in code. */
Object.assign(STR, {
  title: ["Root Between Which Numbers", "वर्गमूल किन संख्याओं के बीच", "વર્ગમૂળ કઈ સંખ્યાઓ વચ્ચે"],
  blurb: ["Drop the flag. Trap the root between two squares.", "झंडा लगाओ। वर्गमूल को दो वर्गों के बीच पकड़ो।", "ધ્વજ મૂકો. વર્ગમૂળને બે વર્ગ વચ્ચે પકડો."],
  finishTitle: ["Roots trapped between squares", "वर्गों के बीच पकड़े गए वर्गमूल", "વર્ગો વચ્ચે પકડાયેલાં વર્ગમૂળ"],
  tPlace: ["Drop the flag where the root of {n} sits.", "{n} का वर्गमूल जहाँ हो, वहाँ झंडा लगाओ।", "{n} નું વર્ગમૂળ જ્યાં હોય ત્યાં ધ્વજ મૂકો."],
  tPlaceCloth: ["A square cloth has area {n}. Drop the flag at its side.", "वर्गाकार कपड़े का क्षेत्रफल {n} है। झंडा उसकी भुजा पर लगाओ।", "ચોરસ કપડાનું ક્ષેત્રફળ {n} છે. ધ્વજ તેની બાજુ પર મૂકો."],
  tPair: ["The root of {n} sits between which two whole numbers?", "{n} का वर्गमूल किन दो पूर्ण संख्याओं के बीच है?", "{n} નું વર્ગમૂળ કઈ બે પૂર્ણ સંખ્યાઓ વચ્ચે છે?"],
  tProof: ["Which multiplications prove it?", "कौन-से गुणा इसे सिद्ध करते हैं?", "કયા ગુણાકાર તેને સાબિત કરે છે?"],
  tWhole: ["Is the root of {n} a whole number?", "क्या {n} का वर्गमूल पूर्ण संख्या है?", "શું {n} નું વર્ગમૂળ પૂર્ણ સંખ્યા છે?"],
  tNear: ["Is the root of {n} nearer {a} or {b}?", "{n} का वर्गमूल {a} के पास है या {b} के?", "{n} નું વર્ગમૂળ {a} ની નજીક છે કે {b} ની?"],
  tSide: ["The cloth has area {n}. Largest whole side?", "कपड़े का क्षेत्रफल {n} है। सबसे बड़ी पूर्ण भुजा?", "કપડાનું ક્ષેત્રફળ {n} છે. સૌથી મોટી પૂર્ણ બાજુ?"],
  oPair: ["{a} and {b}", "{a} और {b}", "{a} અને {b}"],
  oOnly: ["{x} only", "सिर्फ़ {x}", "ફક્ત {x}"],
  oYes: ["Yes, exactly {a}", "हाँ, ठीक {a}", "હા, બરાબર {a}"],
  oNoBet: ["No, between {a} and {b}", "नहीं, {a} और {b} के बीच", "ના, {a} અને {b} વચ્ચે"],
  oNear: ["Nearer {a}", "{a} के पास", "{a} ની નજીક"],
  oHalf: ["Halfway", "ठीक बीच में", "બરાબર વચ્ચે"],
  oSide: ["{a} units", "{a} इकाई", "{a} એકમ"],
  rootOf: ["root of {n}", "{n} का वर्गमूल", "{n} નું વર્ગમૂળ"],
  liveBet: ["Flag: between {a} and {b}", "झंडा: {a} और {b} के बीच", "ધ્વજ: {a} અને {b} વચ્ચે"],
  liveOn: ["Flag: on {a}", "झंडा: {a} पर", "ધ્વજ: {a} પર"],
  liveNone: ["Drag the flag", "झंडा खींचो", "ધ્વજ ખેંચો"],
  zoom: ["Zoom", "ज़ूम", "ઝૂમ"],
  rootCap: ["root", "वर्गमूल", "વર્ગમૂળ"], sqCap: ["square", "वर्ग", "વર્ગ"],
  approx: ["About {e}", "लगभग {e}", "લગભગ {e}"],
  sayPlace: ["Drag the flag along the line.", "झंडे को रेखा पर खींचो।", "ધ્વજને રેખા પર ખેંચો."],
  sayPredict: ["Guess first. Nothing is shaded yet.", "पहले अनुमान लगाओ। अभी कुछ रंगा नहीं।", "પહેલાં અંદાજ કરો. હજી કંઈ રંગ્યું નથી."],
  sayPick: ["Think it through, then pick an answer.", "सोचो, फिर उत्तर चुनो।", "વિચારો, પછી જવાબ પસંદ કરો."],
  mDrop: ["Flag is between {a} and {b}. Press Check.", "झंडा {a} और {b} के बीच है। जाँचें दबाओ।", "ધ્વજ {a} અને {b} વચ્ચે છે. તપાસો દબાવો."],
  mDropOn: ["Flag is on {a}. Press Check.", "झंडा {a} पर है। जाँचें दबाओ।", "ધ્વજ {a} પર છે. તપાસો દબાવો."],
  mZoom: ["Each small tick is one tenth.", "हर छोटा निशान एक दशमांश है।", "દરેક નાનું નિશાન એક દશાંશ છે."],
  rPlace: ["Trapped! {A} < {n} < {B}.", "पकड़ा! {A} < {n} < {B}।", "પકડાયું! {A} < {n} < {B}."],
  rPlaceEx: ["Exactly on {a}: {a}×{a} = {n}.", "ठीक {a} पर: {a}×{a} = {n}।", "બરાબર {a} પર: {a}×{a} = {n}."],
  rPair: ["Right! Between {a} and {b}.", "सही! {a} और {b} के बीच।", "સાચું! {a} અને {b} વચ્ચે."],
  rGoFlag: ["Right! Now drop the flag on the line.", "सही! अब रेखा पर झंडा लगाओ।", "સાચું! હવે રેખા પર ધ્વજ મૂકો."],
  rNearLo: ["Nearer {a}: {n} is {d} above {A}.", "{a} के पास: {n}, {A} से {d} ऊपर।", "{a} ની નજીક: {n}, {A} થી {d} ઉપર."],
  rNearHi: ["Nearer {b}: {n} is {d} below {B}.", "{b} के पास: {n}, {B} से {d} नीचे।", "{b} ની નજીક: {n}, {B} થી {d} નીચે."],
  rSide: ["Side {a}: {A} fits, {B} is too big.", "भुजा {a}: {A} समाया, {B} बड़ा है।", "બાજુ {a}: {A} સમાય, {B} મોટું છે."],
  mGapLow: ["Too far left: {B} is below {n}.", "बहुत बाएँ: {B}, {n} से छोटा है।", "બહુ ડાબે: {B}, {n} થી નાનું છે."],
  mGapHigh: ["Too far right: {A} is above {n}.", "बहुत दाएँ: {A}, {n} से बड़ा है।", "બહુ જમણે: {A}, {n} થી મોટું છે."],
  mOnWhole: ["{j}×{j} = {J}, not {n}. Look between.", "{j}×{j} = {J}, {n} नहीं। बीच में देखो।", "{j}×{j} = {J}, {n} નથી. વચ્ચે જુઓ."],
  mExact: ["Which number times itself is {n}?", "कौन-सी संख्या का वर्ग {n} है?", "કઈ સંખ્યાનો વર્ગ {n} છે?"],
  mHalf: ["Right pair. Compare {n} with {A}, {B}.", "सही जोड़ी। {n} को {A}, {B} से तोलो।", "સાચી જોડી. {n} ને {A}, {B} સાથે સરખાવો."],
  mPick: ["Not quite. Square the numbers and compare.", "ठीक नहीं। संख्याओं का वर्ग करके तुलना करो।", "બરાબર નથી. સંખ્યાઓનો વર્ગ કરી સરખાવો."],
  mShift: ["One square must be below {n}, one above.", "एक वर्ग {n} से छोटा, एक बड़ा होना चाहिए।", "એક વર્ગ {n} થી નાનો, એક મોટો હોવો જોઈએ."],
  mNear: ["How far is {n} from each square?", "{n} हर वर्ग से कितनी दूर है?", "{n} દરેક વર્ગથી કેટલું દૂર છે?"],
  mProof: ["One side only. Name the other too.", "सिर्फ़ एक ओर। दूसरी ओर भी बताओ।", "ફક્ત એક બાજુ. બીજી બાજુ પણ કહો."],
  ansPlace: ["The flag moves: {A} < {n} < {B}.", "झंडा चला: {A} < {n} < {B}।", "ધ્વજ ખસ્યો: {A} < {n} < {B}."],
  ansPlaceEx: ["The flag moves to {a}: {a}×{a} = {n}.", "झंडा {a} पर गया: {a}×{a} = {n}।", "ધ્વજ {a} પર ગયો: {a}×{a} = {n}."],
  ansPlaceMid: ["The flag moves between {a} and {b}.", "झंडा {a} और {b} के बीच गया।", "ધ્વજ {a} અને {b} વચ્ચે ગયો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hSq1: ["Which squares sit just below and above {n}?", "{n} के ठीक नीचे और ऊपर कौन-से वर्ग हैं?", "{n} ની ઠીક નીચે અને ઉપર કયા વર્ગ છે?"],
  hSq2: ["Write both multiplications, one each side.", "दोनों ओर का एक-एक गुणा लिखो।", "બંને બાજુનો એક-એક ગુણાકાર લખો."],
  hTry: ["Try {c}×{c}, then the next, up to {n}.", "{c}×{c} से शुरू करो, फिर अगला, {n} तक।", "{c}×{c} થી શરૂ કરો, પછી આગળનું, {n} સુધી."],
  hHalf: ["Is {n} nearer the lower or upper square?", "{n} छोटे वर्ग के पास है या बड़े के?", "{n} નાના વર્ગની નજીક છે કે મોટાની?"],
  hPf3: ["One square leaves the other side open.", "एक ही वर्ग से दूसरी ओर खुली रहती है।", "એક જ વર્ગથી બીજી બાજુ ખુલ્લી રહે છે."],
  hEx2: ["Which number times itself is {n}?", "कौन-सी संख्या का वर्ग {n} है?", "કઈ સંખ્યાનો વર્ગ {n} છે?"],
  hNr2: ["Which of those two squares is closer?", "इन दो वर्गों में कौन पास है?", "આ બે વર્ગોમાંથી કયો નજીક છે?"],
  hNr3: ["Find {n}−{A} and {B}−{n}. Which is smaller?", "{n}−{A} और {B}−{n} निकालो। कौन छोटा है?", "{n}−{A} અને {B}−{n} શોધો. કયું નાનું છે?"],
  hSd2: ["Side × side must not go past {n}.", "भुजा × भुजा {n} से आगे न जाए।", "બાજુ × બાજુ {n} થી વધે નહીં."],
  wk1: ["{a}×{a} = {A}, which is below {n}.", "{a}×{a} = {A}, जो {n} से छोटा है।", "{a}×{a} = {A}, જે {n} થી નાનું છે."],
  wk2: ["{b}×{b} = {B}, which is above {n}.", "{b}×{b} = {B}, जो {n} से बड़ा है।", "{b}×{b} = {B}, જે {n} થી મોટું છે."],
  wk3: ["So the root of {n} is between {a} and {b}.", "इसलिए {n} का वर्गमूल {a} और {b} के बीच है।", "તેથી {n} નું વર્ગમૂળ {a} અને {b} વચ્ચે છે."],
  wk4: ["{n} is {d1} above {A} but {d2} below {B}.", "{n}, {A} से {d1} ऊपर पर {B} से {d2} नीचे है।", "{n}, {A} થી {d1} ઉપર પણ {B} થી {d2} નીચે છે."],
  wkE1: ["{a}×{a} = {n}.", "{a}×{a} = {n}।", "{a}×{a} = {n}."],
  wkE2: ["So the root of {n} is exactly {a}.", "इसलिए {n} का वर्गमूल ठीक {a} है।", "તેથી {n} નું વર્ગમૂળ બરાબર {a} છે."],
  wkE3: ["A perfect square sits right on a whole number.", "पूर्ण वर्ग ठीक एक पूर्ण संख्या पर होता है।", "પૂર્ણ વર્ગ બરાબર એક પૂર્ણ સંખ્યા પર હોય છે."]
});

var RR = [
  { N: 55, steps: ["pickPair", "place", "pickProof"], rot: 0, proof: "one" },
  { N: 2, steps: ["pickPair", "place", "pickProof"], rot: 1, proof: "shift" },
  { N: 49, steps: ["pickWhole", "place"], rot: 2 },
  { N: 50, steps: ["place", "pickNear"], rot: 1, near: true },
  { N: 224, steps: ["pickWhole", "place"], rot: 0, half: true },
  { N: 125, steps: ["pickSide", "place"], rot: 2, half: true, cloth: true }
];
var RG = { x0: 170, x1: 1422, u: 83, LY: 220, rowY: 370, bw: 1472 };

function rbLow(n) { var a = 0; while ((a + 1) * (a + 1) <= n) a++; return a; }
function rbRot(arr, k) { k = ((k % arr.length) + arr.length) % arr.length; return arr.slice(k).concat(arr.slice(0, k)); }
function rbF(r) { var N = r.N, a = rbLow(N); return { N: N, a: a, b: a + 1, A: a * a, B: (a + 1) * (a + 1), exact: a * a === N, lo: N - a * a <= a }; }
function rbMul(k) { return k + "×" + k + "=" + k * k; }
function rbBoth(a) { return rbMul(a) + ", " + rbMul(a + 1); }
function rbVAt(x) { return clampN((x - RG.x0) / RG.u, 0, 15); }
function rbPair(a) { return tr("oPair", { a: a, b: a + 1 }); }
function rbSl(w) { return anim(w.dropAt, 520); }
function rbSlide(parent, w, fx) { var s = rbSl(w); return grp(parent, s ? { class: "np-slide", style: s + ";--fx:" + fx + "px;--fy:0px;--tx:0px;--ty:0px" } : {}); }
function rbShow() { return !!S.closed; }   /* squares, multiplications, gaps and Zoom: only after the round's last answer */
function rbZoomOK(r, w) { return !rbF(r).exact && w.dropped && rbShow(); }
function rbLastPlace(r) { return r.steps[r.steps.length - 1] === "place"; }
function rbSecrets(r) {   /* the squares that decide every step of a round: never on screen before the round's last answer */
  var f = rbF(r), o = [f.a + " × " + f.a, f.b + " × " + f.b, f.a + "×" + f.a, f.b + "×" + f.b, "Trapped"];
  if (f.A > 15 && f.A !== r.N) o.push(String(f.A)); if (f.B > 15) o.push(String(f.B));
  if (r.near) o.push(r.N + " − " + f.A, f.B + " − " + r.N);
  return o;
}
function rbTask(r, id) {
  if (id === "place") return r.cloth ? tr("tPlaceCloth", { n: r.N }) : tr("tPlace", { n: r.N });
  var f = rbF(r);
  if (id === "pickPair") return tr("tPair", { n: r.N });
  if (id === "pickProof") return tr("tProof");
  if (id === "pickWhole") return tr("tWhole", { n: r.N });
  if (id === "pickNear") return tr("tNear", { n: r.N, a: f.a, b: f.b });
  return tr("tSide", { n: r.N });
}
function rbHold(r, w) { return w.v != null && w.dropped; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { v: null, drag: false, dropped: false, dropAt: 0, zoom: false }; },   /* v null = the flag is parked at 0, whatever the round's answer */
  onStep: function (r, id, w) { w.zoom = false; },
  task: function (r, id) { return rbTask(r, id); },
  say: function (r, id, w) { return id === "place" ? tr("sayPlace") : (id === "pickPair" && !w.dropped) ? tr("sayPredict") : tr("sayPick"); },
  ready: function (r, id, w) { return id !== "place" || (w.v != null && w.dropped && !w.drag); },
  judge: function (r, id, w) {
    if (id !== "place") return null;
    var f = rbF(r), v = w.v;
    if (f.exact) return v === f.a ? null : { kind: "exact" };
    if (v === Math.round(v)) return { kind: "whole", j: v, J: v * v };
    var k = Math.floor(v);
    if (k < f.a) return { kind: "low", B: (k + 1) * (k + 1) };
    if (k > f.a) return { kind: "high", A: k * k };
    if (r.half && (v < f.a + 0.5) !== f.lo) return { kind: "half" };
    return null;
  },
  reveal: function (r, id, w) { if (id === "place") { var f = rbF(r); w.v = f.exact ? f.a : Math.sqrt(r.N); w.dropped = true; w.drag = false; w.dropAt = now(); w.zoom = false; } },
  pick: function (r, id) {
    var f = rbF(r), o, i;
    if (id === "pickPair") o = [rbPair(f.a), rbPair(f.a - 1), rbPair(f.a + 1)];
    else if (id === "pickProof") {
      if (r.proof === "one") o = [rbBoth(f.a), tr("oOnly", { x: rbMul(f.a) }), tr("oOnly", { x: rbMul(f.b) })];
      else o = [rbBoth(f.a), rbBoth(f.a - 1), rbBoth(f.b)];
    } else if (id === "pickWhole") {
      if (f.exact) o = [tr("oYes", { a: f.a }), tr("oNoBet", { a: f.a - 1, b: f.a }), tr("oNoBet", { a: f.a, b: f.b })];
      else o = [tr("oNoBet", { a: f.a, b: f.b }), tr("oYes", { a: f.b }), tr("oNoBet", { a: f.b, b: f.b + 1 })];
    } else if (id === "pickNear") o = [tr("oNear", { a: f.lo ? f.a : f.b }), tr("oNear", { a: f.lo ? f.b : f.a }), tr("oHalf")];
    else { var d2 = (f.a !== 15 && f.b !== 15) ? 15 : f.a - 1; o = [tr("oSide", { a: f.a }), tr("oSide", { a: f.b }), tr("oSide", { a: d2 })]; }
    return { opts: rbRot(o, r.rot), ans: o[0] };
  },
  truth: function (r) { var f = rbF(r); return f.exact ? String(f.a) : f.a + " < root < " + f.b; },
  msg: function (r, id, kind, j) {
    var f = rbF(r), d = { n: r.N, a: f.a, b: f.b, A: f.A, B: f.B };
    var last = rbLastPlace(r);   /* a place step with a question still to come must not state the squares (the question asks for them) */
    if (kind === "ans") return id === "place" ? tr(!last ? "ansPlaceMid" : f.exact ? "ansPlaceEx" : "ansPlace", d) : tr("ansPick");
    if (id === "place") {
      if (kind === "right") return tr(!last ? "rPair" : f.exact ? "rPlaceEx" : r.cloth ? "rSide" : "rPlace", d);
      if (!j) return tr("mPick");
      if (j.kind === "exact") return tr("mExact", d);
      if (j.kind === "low") return tr("mGapLow", { B: j.B, n: r.N });
      if (j.kind === "high") return tr("mGapHigh", { A: j.A, n: r.N });
      if (j.kind === "whole") return tr("mOnWhole", { j: j.j, J: j.J, n: r.N });
      return tr("mHalf", d);
    }
    if (kind === "miss") {
      if (id === "pickProof") return r.proof === "one" ? tr("mProof") : tr("mShift", d);
      if (id === "pickNear") return tr("mNear", d);
      if (id === "pickSide") return tr("hSd2", d);
      return tr("mPick");
    }
    if (r.steps.indexOf(id) < r.steps.indexOf("place")) return tr("rGoFlag");   /* a question before the flag: its "why" (the squares) waits for the flag's Check */
    if (id === "pickProof") return tr("rPlace", d);
    if (id === "pickNear") return f.lo ? tr("rNearLo", { a: f.a, n: r.N, d: r.N - f.A, A: f.A }) : tr("rNearHi", { b: f.b, n: r.N, d: f.B - r.N, B: f.B });
    return tr("rPlace", d);
  },
  hints: function (r, id) {
    /* 1 orients, 2 strategy, 3 specific - none names the answer (the old rung 3 said "Use 7, 8" / "The flag lands on 7") */
    var f = rbF(r), d = { n: r.N, a: f.a, b: f.b, A: f.A, B: f.B }, t = tr("hTry", { c: Math.max(1, f.a - 1), n: r.N });
    if (id === "pickNear") return [tr("hSq1", d), tr("hNr2"), tr("hNr3", d)];
    if (id === "pickSide") return [tr("hSq1", d), tr("hSd2", d), t];
    if (id === "pickProof") return [tr("hSq1", d), tr("hSq2"), r.proof === "one" ? tr("hPf3") : t];
    if (f.exact) return [tr("hSq1", d), tr("hEx2", d), t];
    if (id === "place" && r.half) return [tr("hSq1", d), t, tr("hHalf", d)];
    return [tr("hSq1", d), tr("hSq2"), t];
  },
  working: function (r) {
    var f = rbF(r), d = { n: r.N, a: f.a, b: f.b, A: f.A, B: f.B };
    if (f.exact) return [tr("wkE1", d), tr("wkE2", d), tr("wkE3")];
    var L = [tr("wk1", d), tr("wk2", d), tr("wk3", d)];
    if (r.near) L.push(tr("wk4", { n: r.N, A: f.A, B: f.B, d1: r.N - f.A, d2: f.B - r.N }));
    return L;
  },
  snap: function (r, w, id) {
    var o = { radicand: r.N, flagValue: w.v == null ? null : +fmt(w.v, 2), flagPlaced: !!w.dropped, zoomed: !!w.zoom, squaresShown: rbShow() };
    if (w.v != null) { var k = Math.floor(w.v); o.flagBetween = w.v === k ? [k, k] : [k, k + 1]; }
    return o;
  },
  solve: function (r, id, w) { if (id === "place") { this.reveal(r, id, w); } },
  wrong: function (r, id, w) {
    if (id !== "place") return;
    var f = rbF(r); w.v = f.a >= 2 ? f.a - 1 + 0.5 : f.a + 1.5; if (f.exact && w.v === f.a) w.v += 0.5; w.dropped = true; w.drag = false; w.dropAt = now();
  },
  introArt: function (g, x, y, w, h) {
    var ly = y + h / 2 + 30, x0 = x + 50, x1 = x + w - 50, i;
    el("line", { x1: x0, y1: ly, x2: x1, y2: ly, stroke: C.ink, "stroke-width": 8, "stroke-linecap": "round" }, g);
    for (i = 0; i <= 8; i++) el("line", { x1: x0 + i * (x1 - x0) / 8, y1: ly - 14, x2: x0 + i * (x1 - x0) / 8, y2: ly + 14, stroke: C.ink, "stroke-width": 5 }, g);
    el("path", { d: "M" + (x0 + 3.5 * (x1 - x0) / 8) + " " + (ly - 100) + " l60 20 l-60 20 Z", fill: C.purple }, g);
    gline(g, [x0 + 3.5 * (x1 - x0) / 8, ly], [x0 + 3.5 * (x1 - x0) / 8, ly - 100], C.ink, 7);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf();
    if (id !== "place" || w.zoom) return;
    if (kind === "down") {
      if (name !== "flag" && (y < RG.LY - 110 || y > RG.LY + 140)) { w.drag = false; return; }
      w.drag = true; w.dropped = false; w.v = rbVAt(x);
    } else if (kind === "move") { if (w.drag) w.v = rbVAt(x); }
    else if (w.drag) {
      var j = Math.round(w.v), eps = rbF(r).exact ? 0.25 : 0.05;
      w.drag = false; if (Math.abs(w.v - j) <= eps) w.v = j;
      w.dropped = true; w.dropAt = now(); sfx.pop();
      var k = Math.floor(w.v);
      say(w.v === k ? tr("mDropOn", { a: k }) : tr("mDrop", { a: k, b: k + 1 }), "info");
    }
  },
  geo: function () { return { x0: RG.x0, u: RG.u, LY: RG.LY, v: S.w.v, N: roundOf().N, bw: RG.bw }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), place = id === "place", f = rbF(r), x0 = 170, x1 = bw - 50, u = (x1 - x0) / 15;
    var LY = clampN(bh - 298, 150, 290), rowY = LY + 150, zoomed = !!w.zoom && rbZoomOK(r, w), i, k, X;
    RG = { x0: x0, x1: x1, u: u, LY: LY, rowY: rowY, bw: bw };
    X = zoomed ? function (t) { return x0 + (t - f.a) * (x1 - x0); } : function (t) { return x0 + t * u; };
    var held = rbHold(r, w), whole = held && w.v === Math.round(w.v), kk = held ? Math.floor(w.v) : -1, show = rbShow();
    var lblBase = LY + 52, sqBase = LY + 104;
    /* ---- control row: the number, the live readout, Zoom (only once the round is answered) ---- */
    var cy0 = 30, ch = 104, rootTxt = tr("rootOf", { n: r.N }), wR = measure(rootTxt, T.label) + 34;
    chip(g, 56 + wR / 2, cy0 + ch / 2, rootTxt, { size: "label", h: 68, fill: C.accentPale, stroke: C.accent });
    if (place) {
      var lt = w.v == null ? tr("liveNone") : (w.v === Math.round(w.v) ? tr("liveOn", { a: w.v }) : tr("liveBet", { a: Math.floor(w.v), b: Math.floor(w.v) + 1 })), wL = measure(lt, T.label) + 34;
      chip(g, 56 + wR + 20 + wL / 2, cy0 + ch / 2, lt, { size: "label", h: 68 });
    }
    /* Zoom shows the estimate, i.e. the answer: it exists only after the round's last Check (bbtn's A() refuses a closed round, so a plain button) */
    if (rbZoomOK(r, w)) button(g, "zoom", "Zoom", bw - 56 - 190, cy0, 190, ch, tr("zoom"), function () { w.zoom = !w.zoom; if (w.zoom) say(tr("mZoom"), "info"); sfx.tick(); R.lastAct = now(); invalidate(); }, { kind: "ghost", selected: !!w.zoom, size: "label" });
    var fig = grp(g, { "data-fig": "1" }); g = fig;   /* the number line + flag: the figure */
    /* ---- the shaded span (behind the line) ---- */
    if (held && !whole && !zoomed) el("rect", { x: X(kk), y: LY - 34, width: u, height: 162, rx: 14, fill: C.accentPale, stroke: C.accentLight, "stroke-width": 3 }, g);
    /* ---- the line, ticks, whole-number labels, the squares row ---- */
    el("line", { x1: x0 - 24, y1: LY, x2: x1 + 24, y2: LY, stroke: C.ink, "stroke-width": 8, "stroke-linecap": "round" }, g);
    if (!zoomed) {
      var cap = function (s, y) { var t = txt(g, s, 40, y, { size: "micro", weight: REG, fill: C.inkSoft }); t.setAttribute("font-size", 28); };
      cap(tr("rootCap"), lblBase); if (show) cap(tr("sqCap"), sqBase);
      for (k = 0; k <= 15; k++) {
        var on = held && !whole && (k === kk || k === kk + 1), xx = X(k);
        el("line", { x1: xx, y1: LY - 14, x2: xx, y2: LY + 14, stroke: C.ink, "stroke-width": 5 }, g);
        txt(g, String(k), xx, lblBase, { size: "micro", anchor: "middle", fill: on ? C.accentDark : C.ink });
        if (show) { var sq = txt(g, String(k * k), xx, sqBase, { size: "micro", anchor: "middle", weight: on ? BOLD : REG, fill: on ? C.accentDark : C.accent }); sq.setAttribute("font-size", 28); }
      }
    } else {
      for (i = 0; i <= 10; i++) {
        var zx = x0 + i * (x1 - x0) / 10, big = i === 0 || i === 10;
        el("line", { x1: zx, y1: LY - (big ? 20 : 12), x2: zx, y2: LY + (big ? 20 : 12), stroke: C.ink, "stroke-width": big ? 6 : 4 }, g);
        txt(g, fmt(f.a + i / 10, 1), zx, lblBase, { size: "micro", anchor: "middle", fill: C.ink });
      }
      var e = Math.sqrt(r.N), mx = X(e);
      var s1 = txt(g, String(f.A), x0, sqBase, { size: "micro", anchor: "middle", fill: C.accentDark }); s1.setAttribute("font-size", 28);
      var s2 = txt(g, String(f.B), x1, sqBase, { size: "micro", anchor: "middle", fill: C.accentDark }); s2.setAttribute("font-size", 28);
      el("path", { d: "M" + mx + " " + (LY - 22) + " l16 22 l-16 22 l-16 -22 Z", fill: C.good, stroke: "#fff", "stroke-width": 3 }, g);
      var at = txt(g, tr("approx", { e: fmt(e, 2) }), clampN(mx, x0 + 40, bw - 40 - 90), LY - 54, { size: "label", anchor: "middle", fill: C.goodDark });
      at.setAttribute("stroke", "#fff"); at.setAttribute("stroke-width", 7); at.setAttribute("paint-order", "stroke"); at.setAttribute("stroke-linejoin", "round");
    }
    /* ---- the two multiplications: a x a from the left, b x b from the right, meeting at N ---- */
    if (held && show) {
      var cw0 = bw / 2, ty = rowY + 32, ok1, ok2, items = [], tot = 0, J, sym;
      var nTxt = String(r.N), wN = measure(nTxt, T.micro) + 34 + 20, gap = 64;
      if (whole) {
        J = w.v * w.v; ok1 = J === r.N; sym = J < r.N ? "<" : J > r.N ? ">" : "=";
        items = [{ t: rbMul(w.v).replace(/×/, " × ").replace("=", " = "), w: 0, ok: ok1, side: -1 }, { sym: sym, ok: ok1 }, { t: nTxt, n: true }];
      } else {
        var A = kk * kk, B = (kk + 1) * (kk + 1); ok1 = A < r.N; ok2 = r.N < B;
        items = [{ t: kk + " × " + kk + " = " + A, ok: ok1, side: -1 }, { sym: A < r.N ? "<" : A > r.N ? ">" : "=", ok: ok1 }, { t: nTxt, n: true }, { sym: r.N < B ? "<" : r.N > B ? ">" : "=", ok: ok2 }, { t: (kk + 1) + " × " + (kk + 1) + " = " + B, ok: ok2, side: 1 }];
      }
      items.forEach(function (it) { it.w = it.sym ? gap : measure(it.t, T.micro) + 34 + 20; tot += it.w; });
      var cx = cw0 - tot / 2, cents = [];
      items.forEach(function (it) {
        var c = cx + it.w / 2; cents.push(c);
        if (it.sym) txt(g, it.sym, c, ty + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: it.ok ? C.good : C.coral });
        else {
          var gg = it.side ? rbSlide(g, w, it.side * 300) : g;
          chip(gg, c, ty, it.t, { size: "micro", h: 64, minw: it.w, fill: it.n ? C.accentPale : it.ok ? C.goodPale : "#FDE9E5", stroke: it.n ? C.accent : it.ok ? C.good : C.coral, ink: it.n ? C.accentDark : it.ok ? C.goodDark : C.coralDark });
        }
        cx += it.w;
      });
      if (r.near && !whole) {
        var dl = txt(g, r.N + " − " + A + " = " + (r.N - A), cents[2] - 10, ty + 74, { size: "micro", anchor: "end", fill: C.accentDark });
        var dr = txt(g, B + " − " + r.N + " = " + (B - r.N), cents[2] + 10, ty + 74, { size: "micro", anchor: "start", fill: C.accentDark });
      }
    }
    /* ---- the flag, drawn LAST so nothing sits on its grab target ---- */
    if (!zoomed) {
      var parked = w.v == null, fx = parked ? X(0) : X(w.v), base = parked ? LY - 22 : LY, dir = fx > bw - 160 ? -1 : 1;
      gline(g, [fx, base], [fx, base - 60], C.ink, 7);
      el("path", { d: "M" + fx + " " + (base - 60) + " l" + 62 * dir + " 19 l" + (-62 * dir) + " 19 Z", fill: C.purple, stroke: "#fff", "stroke-width": 2, "stroke-linejoin": "round" }, g);
      el("circle", { cx: fx, cy: base, r: 9, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g);
      if (place && !S.closed) {
        var h = grp(g, { "data-drag": "flag" }); el("circle", { cx: fx, cy: base - 40, r: 46, fill: "transparent" }, h);
        if (!w.dropped) el("circle", { cx: fx, cy: base - 40, r: 44, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h);
      }
    }
  },
  secrets: function (r) { return rbSecrets(r); },
  selfcheck: function () {   /* every round re-derived another way: Math.sqrt instead of the counting loop, and the judge run on the true root */
    var bad = [];
    RR.forEach(function (r, i) {
      var f = rbF(r), s = Math.sqrt(r.N), a = Math.floor(s + 1e-9), tag = "r" + (i + 1) + " N=" + r.N, w0 = ENG.reset(r), id;
      if (a !== f.a) bad.push(tag + ": whole part " + f.a + " but sqrt gives " + a);
      if (f.exact !== (a * a === r.N)) bad.push(tag + ": exact flag wrong");
      if (!f.exact && !(f.A < r.N && r.N < f.B)) bad.push(tag + ": " + f.A + " < N < " + f.B + " fails");
      if (f.lo !== (s - a < 0.5)) bad.push(tag + ": nearer end wrong");
      if (w0.v !== null) bad.push(tag + ": the flag does not start parked at 0");
      if (r.near && rbLastPlace(r)) bad.push(tag + ": nearer question must come after the flag");
      var wt = ENG.reset(r); wt.v = f.exact ? a : s; wt.dropped = true; if (ENG.judge(r, "place", wt)) bad.push(tag + ": the true root is marked wrong");
      var ww = ENG.reset(r); ENG.wrong(r, "place", ww); if (!ENG.judge(r, "place", ww)) bad.push(tag + ": the wrong() flag is marked right");
      if (f.exact) { var we = ENG.reset(r); we.v = a + 0.5; we.dropped = true; if (!ENG.judge(r, "place", we)) bad.push(tag + ": a flag off the whole number passes"); }
      for (var k = 0; k < r.steps.length; k++) { id = r.steps[k]; if (!isPick(id)) continue;
        var p = ENG.pick(r, id); if (p.opts.indexOf(p.ans) < 0) bad.push(tag + " " + id + ": answer not among options");
        if (new Set(p.opts).size !== p.opts.length) bad.push(tag + " " + id + ": repeated option"); }
      if (r.steps.indexOf("pickSide") >= 0 && !(a * a <= r.N && (a + 1) * (a + 1) > r.N)) bad.push(tag + ": largest whole side wrong");
    });
    return bad;
  },
  pillKeys: {
    sayPlace: 0, sayPredict: 0, sayPick: 0, mDrop: { a: 14, b: 15 }, mDropOn: { a: 14 }, mZoom: 0,
    rPlace: { A: 196, n: 224, B: 225 }, rPlaceEx: { a: 14, n: 196 }, rPair: { a: 14, b: 15 }, rGoFlag: 0,
    rNearLo: { a: 11, n: 143, d: 22, A: 121 }, rNearHi: { b: 12, n: 143, d: 22, B: 144 }, rSide: { a: 11, A: 121, B: 144 },
    mGapLow: { B: 196, n: 224 }, mGapHigh: { A: 196, n: 150 }, mOnWhole: { j: 14, J: 196, n: 224 }, mExact: { n: 196 }, mHalf: { n: 224, A: 196, B: 225 }, mPick: 0, mProof: 0, mShift: { n: 224 }, mNear: { n: 224 },
    ansPlace: { A: 196, n: 224, B: 225 }, ansPlaceEx: { a: 14, n: 196 }, ansPlaceMid: { a: 14, b: 15 }, ansPick: 0,
    hSq1: { n: 224 }, hSq2: 0, hTry: { c: 13, n: 224 }, hHalf: { n: 224 }, hPf3: 0, hEx2: { n: 196 }, hNr2: 0, hNr3: { n: 224, A: 196, B: 225 }, hSd2: { n: 125 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "root_between_which_numbers" });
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
