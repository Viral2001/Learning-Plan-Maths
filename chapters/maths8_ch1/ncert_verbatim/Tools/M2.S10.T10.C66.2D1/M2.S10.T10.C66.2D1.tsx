// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch1_viral_newtools/class8_ch1_root_as_side_length.html ("Root As Side Length", M2.S10.T10.C66.2D1; the HTML's own id was class8_ch1_root_as_side_length).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S10.T10.C66.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Root As Side Length board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Root As Side Length"></svg>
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
/* Root As Side Length · M2.S10.T10.C66.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 1 A Square and A Cube.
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
var TOOL_ID = "M2.S10.T10.C66.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Root As Side Length
// KEY: root_as_side_length
// PICS: hero_rootside

/* NCERT Ganita Prakash Grade 8 ch 1, the square-root section: the side of a square is the NUMBER THAT MULTIPLIES BY ITSELF to give the area.
   Learning object: ONE square on a unit grid whose bottom-right corner is a drag handle (whole sides only), and a number line of side lengths.
   The child always answers FIRST: a question is asked with the side hidden ("?"), or the child drags to a side and presses Check. The true side,
   the half-of-the-area marker, the shaded whole-number band and "about 6.324..." appear only after the answer (educator feedback 2026-11-23:
   no side, no area of the child's square, no Gap readout, no green before Check; no -/+ stepper, no switches; option texts never carry the answer). */
Object.assign(STR, {
  title: ["Root As Side Length", "भुजा के रूप में वर्गमूल", "બાજુ તરીકે વર્ગમૂળ"],
  blurb: ["The side of a square is its root. Drag the corner to find it.", "वर्ग की भुजा उसका वर्गमूल है। कोना खींचकर ढूँढो।", "ચોરસની બાજુ એટલે તેનું વર્ગમૂળ. ખૂણો ખેંચીને શોધો."],
  finishTitle: ["Roots are the sides of squares", "वर्गमूल वर्ग की भुजाएँ हैं", "વર્ગમૂળ એટલે ચોરસની બાજુઓ"],
  /* the "How to play" card (first time a drag step opens) */
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Drag the purple dot at the corner.", "कोने का बैंगनी बिंदु खींचो।", "ખૂણાનું જાંબલી ટપકું ખેંચો."],
  g2: ["The number on top is your side.", "ऊपर की संख्या तुम्हारी भुजा है।", "ઉપરની સંખ્યા તમારી બાજુ છે."],
  g3: ["Work out side × side, then press Check.", "भुजा × भुजा निकालो, फिर जाँचें दबाओ।", "બાજુ × બાજુ ગણો, પછી તપાસો દબાવો."],
  g4: ["Read the question. Tap an answer, then Check.", "प्रश्न पढ़ो। उत्तर छुओ, फिर जाँचें।", "પ્રશ્ન વાંચો. જવાબ ટેપ કરો, પછી તપાસો."],
  /* the task card */
  tPred: ["Area {A}. Is the side closer to {a} or to {b}?", "क्षेत्रफल {A}। भुजा {a} के पास है या {b} के?", "ક્ષેત્રફળ {A}. બાજુ {a} ની નજીક છે કે {b} ની?"],
  tDrag: ["Drag the corner to make a square of area {A}.", "कोना खींचकर क्षेत्रफल {A} का वर्ग बनाओ।", "ખૂણો ખેંચીને ક્ષેત્રફળ {A} નો ચોરસ બનાવો."],
  tBelow: ["Find the biggest whole side with area less than {A}.", "सबसे बड़ी पूर्ण भुजा ढूँढो जिसका क्षेत्रफल {A} से कम हो।", "સૌથી મોટી પૂર્ણ બાજુ શોધો જેનું ક્ષેત્રફળ {A} થી ઓછું હોય."],
  tAbove: ["Now find the smallest whole side with area more than {A}.", "अब सबसे छोटी पूर्ण भुजा ढूँढो जिसका क्षेत्रफल {A} से अधिक हो।", "હવે સૌથી નાની પૂર્ણ બાજુ શોધો જેનું ક્ષેત્રફળ {A} થી વધારે હોય."],
  tHalfSay: ["A student says the side is {h}, half of {A}. Right?", "एक छात्र कहता है भुजा {h} है, यानी {A} का आधा। सही?", "એક વિદ્યાર્થી કહે છે બાજુ {h} છે, એટલે {A} નું અડધું. સાચું?"],
  tEdge: ["Side and half are both {s}. Does half work for area {B}?", "भुजा और आधा दोनों {s} हैं। क्या क्षेत्रफल {B} में आधा चलेगा?", "બાજુ અને અડધું બંને {s} છે. શું ક્ષેત્રફળ {B} માં અડધું ચાલે?"],
  tWhole: ["Does a square of area {A} have a whole number side?", "क्या क्षेत्रफल {A} के वर्ग की भुजा पूर्ण संख्या है?", "શું ક્ષેત્રફળ {A} ના ચોરસની બાજુ પૂર્ણ સંખ્યા છે?"],
  tPair: ["The side of area {A} lies between which whole numbers?", "क्षेत्रफल {A} की भुजा किन दो पूर्ण संख्याओं के बीच है?", "ક્ષેત્રફળ {A} ની બાજુ કઈ બે પૂર્ણ સંખ્યાઓ વચ્ચે છે?"],
  tMult: ["Area {A}. Which two multiplications show where the side lies?", "क्षेत्रफल {A}। कौन-से दो गुणन बताते हैं कि भुजा कहाँ है?", "ક્ષેત્રફળ {A}. કયા બે ગુણાકાર બતાવે છે કે બાજુ ક્યાં છે?"],
  /* the options: none carries the side, the pair or the working */
  oCloser: ["Closer to {n}", "{n} के पास", "{n} ની નજીક"],
  oMoreThan: ["No: the side is more than {h}", "नहीं: भुजा {h} से अधिक है", "ના: બાજુ {h} થી વધારે છે"],
  oNotSide: ["No: {h} is not the side", "नहीं: {h} भुजा नहीं है", "ના: {h} બાજુ નથી"],
  oHalfAdd: ["Yes: because {h}+{h}={A}", "हाँ: क्योंकि {h}+{h}={A}", "હા: કારણ કે {h}+{h}={A}"],
  oNoSide: ["No: area {B} has no side", "नहीं: क्षेत्रफल {B} की भुजा नहीं", "ના: ક્ષેત્રફળ {B} ને બાજુ નથી"],
  oEdgeAll: ["Yes, for every area", "हाँ, हर क्षेत्रफल में", "હા, દરેક ક્ષેત્રફળમાં"],
  oWholeNone: ["No: no whole side fits", "नहीं: कोई पूर्ण भुजा नहीं", "ના: કોઈ પૂર્ણ બાજુ નથી"],
  oWholeYes: ["Yes: side {n}", "हाँ: भुजा {n}", "હા: બાજુ {n}"],
  oNoneAtAll: ["No: it has no side at all", "नहीं: इसकी कोई भुजा ही नहीं", "ના: તેને કોઈ બાજુ જ નથી"],
  oPair: ["{a} and {b}", "{a} और {b}", "{a} અને {b}"],
  oMult: ["{a}×{a}={a2}, {b}×{b}={b2}", "{a}×{a}={a2}, {b}×{b}={b2}", "{a}×{a}={a2}, {b}×{b}={b2}"],
  /* the board */
  chSide: ["side {s}", "भुजा {s}", "બાજુ {s}"],
  chHalf: ["half {h}", "आधा {h}", "અડધું {h}"],
  chBoth: ["side = half = {s}", "भुजा = आधा = {s}", "બાજુ = અડધું = {s}"],
  chApprox: ["about {s}…", "लगभग {s}…", "લગભગ {s}…"],
  /* the pill */
  sayPred: ["Guess first. Then test with the square.", "पहले अनुमान लगाओ, फिर वर्ग से जाँचो।", "પહેલાં અંદાજ લગાવો, પછી ચોરસથી તપાસો."],
  sayDrag: ["Drag the purple dot. Then press Check.", "बैंगनी बिंदु खींचो। फिर जाँचें दबाओ।", "જાંબલી ટપકું ખેંચો. પછી તપાસો દબાવો."],
  sayPick: ["Think it out. Pick an answer.", "सोचकर देखो। उत्तर चुनो।", "વિચારી જુઓ. જવાબ પસંદ કરો."],
  mEnd: ["That is the end of the board.", "यह बोर्ड का अंत है।", "આ બોર્ડનો છેડો છે."],
  /* right */
  rPred: ["Good! Now find it with the corner.", "बढ़िया! अब कोने से ढूँढो।", "સરસ! હવે ખૂણાથી શોધો."],
  rDrag: ["Yes! {s}×{s}={A}. The side is {s}.", "हाँ! {s}×{s}={A}। भुजा {s} है।", "હા! {s}×{s}={A}. બાજુ {s} છે."],
  rBelow: ["Right! {s}×{s}={a}, less than {A}.", "सही! {s}×{s}={a}, {A} से कम।", "સાચું! {s}×{s}={a}, {A} થી ઓછું."],
  rHalf: ["Right! Halving is not rooting.", "सही! आधा करना वर्गमूल नहीं है।", "સાચું! અડધું કરવું વર્ગમૂળ નથી."],
  rEdge: ["Right! Only area 4 works.", "सही! सिर्फ़ क्षेत्रफल 4 में चलता है।", "સાચું! ફક્ત ક્ષેત્રફળ 4 માં ચાલે."],
  rWhole: ["Right! No whole side. But it has a side.", "सही! पूर्ण भुजा नहीं, पर भुजा तो है।", "સાચું! પૂર્ણ બાજુ નથી, પણ બાજુ તો છે."],
  rPair: ["Right! It lies between {a} and {b}.", "सही! यह {a} और {b} के बीच है।", "સાચું! તે {a} અને {b} વચ્ચે છે."],
  rMult: ["Right! One is less, one is more.", "सही! एक कम है, एक अधिक।", "સાચું! એક ઓછું છે, એક વધારે."],
  /* misses: about the child's own side or the option picked, never the answer */
  mLess: ["{s}×{s}={a}, less than {A}.", "{s}×{s}={a}, {A} से कम।", "{s}×{s}={a}, {A} થી ઓછું."],
  mMore: ["{s}×{s}={a}, more than {A}.", "{s}×{s}={a}, {A} से अधिक।", "{s}×{s}={a}, {A} થી વધારે."],
  mBigger: ["{s}×{s}={a}. Try a bigger side.", "{s}×{s}={a}। बड़ी भुजा आज़माओ।", "{s}×{s}={a}. મોટી બાજુ અજમાવો."],
  mSmaller: ["{s}×{s}={a}. Try a smaller side.", "{s}×{s}={a}। छोटी भुजा आज़माओ।", "{s}×{s}={a}. નાની બાજુ અજમાવો."],
  missTest: ["Test it: what is {n}×{n}?", "जाँचो: {n}×{n} कितना है?", "તપાસો: {n}×{n} કેટલા થાય?"],
  missMoreLess: ["Work out {h}×{h}. More or less than {A}?", "{h}×{h} निकालो। {A} से अधिक या कम?", "{h}×{h} ગણો. {A} થી વધારે કે ઓછું?"],
  missHasSide: ["{B} is a square's area. It has a side.", "{B} एक वर्ग का क्षेत्रफल है। उसकी भुजा है।", "{B} એક ચોરસનું ક્ષેત્રફળ છે. તેને બાજુ છે."],
  missNone: ["Not whole is not the same as none.", "पूर्ण न होना, भुजा न होना नहीं है।", "પૂર્ણ ન હોવું એટલે બાજુ ન હોવી નથી."],
  missAdd: ["{h}+{h} is doubling. Area is side × side.", "{h}+{h} दुगुना है। क्षेत्रफल = भुजा × भुजा", "{h}+{h} બમણું છે. ક્ષેત્રફળ = બાજુ × બાજુ"],
  missAll: ["Test it on {B}: half is {h}. What is {h}×{h}?", "{B} पर जाँचो: आधा {h} है। {h}×{h} कितना?", "{B} પર તપાસો: અડધું {h} છે. {h}×{h} કેટલા?"],
  missPair: ["Work out {a}×{a} and {b}×{b}. Is {A} between?", "{a}×{a} और {b}×{b} निकालो। क्या {A} बीच में है?", "{a}×{a} અને {b}×{b} ગણો. શું {A} વચ્ચે છે?"],
  missBothMore: ["Both are more than {A}. Find one below.", "दोनों {A} से अधिक हैं। एक नीचे वाला ढूँढो।", "બંને {A} થી વધારે છે. એક નીચેનું શોધો."],
  missBothLess: ["Both are less than {A}. Find one above.", "दोनों {A} से कम हैं। एक ऊपर वाला ढूँढो।", "બંને {A} થી ઓછા છે. એક ઉપરનું શોધો."],
  missPick: ["Look at the question again.", "प्रश्न फिर से पढ़ो।", "પ્રશ્ન ફરી વાંચો."],
  /* after two misses (the only early exit) */
  ansDrag: ["The side is {s}: {s}×{s}={A}.", "भुजा {s} है: {s}×{s}={A}।", "બાજુ {s} છે: {s}×{s}={A}."],
  ansBelow: ["{s}×{s}={a} is just below {A}.", "{s}×{s}={a}, {A} के ठीक नीचे है।", "{s}×{s}={a}, {A} ની ઠીક નીચે છે."],
  ansAbove: ["{s}×{s}={a} is just above {A}.", "{s}×{s}={a}, {A} के ठीक ऊपर है।", "{s}×{s}={a}, {A} ની ઠીક ઉપર છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: three rungs, orienting -> strategic -> specific; none states the answer */
  hD1: ["Which number times itself is {A}?", "कौन-सी संख्या खुद से गुणा होकर {A} दे?", "કઈ સંખ્યાને પોતાનાથી ગુણતાં {A} મળે?"],
  hD2: ["Try a side and multiply it by itself.", "कोई भुजा लो और उसे खुद से गुणा करो।", "કોઈ બાજુ લો અને તેને પોતાનાથી ગુણો."],
  hD3: ["{t}×{t}={t2}. Is {A} more or less?", "{t}×{t}={t2}। {A} इससे अधिक है या कम?", "{t}×{t}={t2}. {A} તેનાથી વધારે કે ઓછું?"],
  hBl1: ["Side × side must stay less than {A}.", "भुजा × भुजा, {A} से कम रहना चाहिए।", "બાજુ × બાજુ, {A} થી ઓછું રહેવું જોઈએ."],
  hAb1: ["Side × side must be more than {A}.", "भुजा × भुजा, {A} से अधिक होना चाहिए।", "બાજુ × બાજુ, {A} થી વધારે હોવું જોઈએ."],
  hPr1: ["Side times side makes the area.", "भुजा × भुजा = क्षेत्रफल।", "બાજુ × બાજુ = ક્ષેત્રફળ."],
  hPr2: ["Try {a}×{a}. What do you get?", "{a}×{a} करके देखो। क्या मिला?", "{a}×{a} કરી જુઓ. શું મળ્યું?"],
  hPr3: ["And {b}×{b}? Compare with {A}.", "और {b}×{b}? {A} से मिलाओ।", "અને {b}×{b}? {A} સાથે સરખાવો."],
  hQ1: ["Side times side must equal the area.", "भुजा × भुजा = क्षेत्रफल होना चाहिए।", "બાજુ × બાજુ = ક્ષેત્રફળ થવું જોઈએ."],
  hQ2: ["Multiply the claimed side by itself.", "बताई भुजा को खुद से गुणा करो।", "કહેલી બાજુને પોતાનાથી ગુણો."],
  hQ3: ["Is {h}×{h} equal to {A}?", "क्या {h}×{h} बराबर {A} है?", "શું {h}×{h} બરાબર {A} છે?"],
  hW1: ["Look for a whole number times itself.", "खुद से गुणा होने वाली पूर्ण संख्या ढूँढो।", "પોતાનાથી ગુણાતી પૂર્ણ સંખ્યા શોધો."],
  hW2: ["Compare {A} with the squares near it.", "{A} को पास के वर्गों से मिलाओ।", "{A} ને નજીકના ચોરસો સાથે સરખાવો."],
  hW3: ["Try {t}×{t}={t2}, then go up one.", "{t}×{t}={t2} से शुरू करो, फिर एक बढ़ो।", "{t}×{t}={t2} થી શરૂ કરો, પછી એક વધો."],
  /* the working card (after the round only) */
  wk1: ["Area = side × side.", "क्षेत्रफल = भुजा × भुजा।", "ક્ષેત્રફળ = બાજુ × બાજુ."],
  wk2: ["{s} × {s} = {A}, so the side is {s}.", "{s} × {s} = {A}, इसलिए भुजा {s} है।", "{s} × {s} = {A}, તેથી બાજુ {s} છે."],
  wk3: ["Half of {A} is {h}. Halving is not rooting.", "{A} का आधा {h} है। आधा करना वर्गमूल नहीं है।", "{A} નું અડધું {h} છે. અડધું કરવું વર્ગમૂળ નથી."],
  wk3e: ["Half of 4 is 2 too, but only for area 4.", "4 का आधा भी 2 है, पर सिर्फ़ क्षेत्रफल 4 में।", "4 નું અડધું પણ 2 છે, પણ ફક્ત ક્ષેત્રફળ 4 માં."],
  wn1: ["{lo} × {lo} = {lo2}, less than {A}.", "{lo} × {lo} = {lo2}, {A} से कम।", "{lo} × {lo} = {lo2}, {A} થી ઓછું."],
  wn2: ["{hi} × {hi} = {hi2}, more than {A}.", "{hi} × {hi} = {hi2}, {A} से अधिक।", "{hi} × {hi} = {hi2}, {A} થી વધારે."],
  wn3: ["So the side lies between {lo} and {hi}.", "इसलिए भुजा {lo} और {hi} के बीच है।", "તેથી બાજુ {lo} અને {hi} વચ્ચે છે."],
  wn4: ["It is about {r}… The digits never stop.", "यह लगभग {r}… है। अंक कभी नहीं रुकते।", "તે લગભગ {r}… છે. અંકો ક્યારેય અટકતા નથી."]
});

/* The six rounds. A = the area. Every round asks first and shows the side only after the answer.
   drag = steer the corner to the side of a perfect square; below / above = the whole sides just under and just over A (the child spots the
   two squares); pick* = a question asked with the side hidden. max = the largest side the corner reaches (not derived from the root, so the
   board size gives nothing away); line = the end of the number line; half = draw the half-of-the-area marker after the answer;
   ht = the number used by the third hint rung (never the root or its neighbour). rot rotates the options. */
var RR = [
  { A: 64, steps: ["pickP", "drag"], init: 4, max: 11, line: 35, half: 1, pred: [8, 32], ht: 10, rot: 1 },
  { A: 144, steps: ["pickH", "drag"], init: 6, max: 15, line: 75, half: 1, ht: 10, rot: 2 },
  { A: 4, steps: ["drag", "pickE"], init: 1, max: 5, line: 5, half: 1, B: 16, ht: 4, rot: 1 },
  { A: 40, steps: ["pickW", "below", "above"], init: 3, max: 10, line: 10, ht: 9, rot: 1 },
  { A: 72, steps: ["pickPair"], line: 12, rot: 2 },
  { A: 90, steps: ["pickM"], line: 12, rot: 1 }
];
var CG = { ox: 0, oy: 0, u: 1 };
function rootOf(r) { return Math.sqrt(r.A); }
function isPerf(r) { var q = Math.round(rootOf(r)); return q * q === r.A; }
function loOf(r) { return Math.floor(rootOf(r) + 1e-9); }
function hiOf(r) { return isPerf(r) ? loOf(r) : loOf(r) + 1; }
function trunc3(v) { return (Math.floor(v * 1000 + 1e-9) / 1000).toFixed(3); }   /* "about 6.324…": cut, never rounded up */
function tickStep(L) { var c = [1, 2, 5, 10, 20, 50, 100], i; for (i = 0; i < c.length; i++) if (L / c[i] <= 7) return c[i]; return 100; }
function rotate(list, k) { k = k % list.length; return list.slice(k).concat(list.slice(0, k)); }
function isAct(id) { return id === "drag" || id === "below" || id === "above"; }
function goalOf(r, id) { return id === "above" ? hiOf(r) : loOf(r); }   /* the side a drag step is looking for */
function lay(bw, bh) {
  var sx = 64, sy = 80, Z = Math.max(220, bh - sy - 46), secL = sx + Z + 70, secR = bw - 56;
  return { sx: sx, sy: sy, Z: Z, secL: secL, secR: secR, LX0: secL + 34, LX1: secR - 34, ly: Math.round(sy + Z * 0.64) };
}
function setS(raw) {   /* the corner sets the side: whole sides only */
  var r = roundOf(), w = S.w, v = clampN(Math.round(raw), 1, r.max);
  if (raw > r.max + 0.4) say(tr("mEnd"), "info");
  if (v !== w.s) { w.s = v; w.moved = true; sfx.tick(); }
}
function pickSpec(r, id) {   /* the question, the options and a miss line for EACH option (rule: the message matches the option picked) */
  var A = r.A, lo = loOf(r), hi = hiOf(r), P = { task: "", opts: [], ans: "", miss: [] }, h, list;
  if (id === "pickP") {
    P.task = tr("tPred", { A: A, a: r.pred[0], b: r.pred[1] });
    list = [[tr("oCloser", { n: r.pred[0] }), null], [tr("oCloser", { n: r.pred[1] }), tr("missTest", { n: r.pred[1] })]];
  } else if (id === "pickH") {
    h = A / 2; P.task = tr("tHalfSay", { A: A, h: h });
    list = [[tr("oNotSide", { h: h }), null], [tr("oMoreThan", { h: h }), tr("missMoreLess", { h: h, A: A })], [tr("oHalfAdd", { h: h, A: A }), tr("missAdd", { h: h })]];
  } else if (id === "pickE") {
    h = r.B / 2; P.task = tr("tEdge", { s: rootOf(r), B: r.B });
    list = [[tr("oNotSide", { h: h }), null], [tr("oEdgeAll"), tr("missAll", { B: r.B, h: h })], [tr("oNoSide", { B: r.B }), tr("missHasSide", { B: r.B })]];
  } else if (id === "pickW") {
    P.task = tr("tWhole", { A: A });
    list = [[tr("oWholeNone"), null], [tr("oWholeYes", { n: A / 2 }), tr("missTest", { n: A / 2 })], [tr("oNoneAtAll"), tr("missNone")]];
  } else if (id === "pickPair") {
    P.task = tr("tPair", { A: A });
    list = [[tr("oPair", { a: lo, b: hi }), null], [tr("oPair", { a: lo - 1, b: lo }), tr("missPair", { a: lo - 1, b: lo, A: A })], [tr("oPair", { a: hi, b: hi + 1 }), tr("missPair", { a: hi, b: hi + 1, A: A })]];
  } else {
    P.task = tr("tMult", { A: A });
    list = [[tr("oMult", { a: lo, a2: lo * lo, b: hi, b2: hi * hi }), null],
      [tr("oMult", { a: hi, a2: hi * hi, b: hi + 1, b2: (hi + 1) * (hi + 1) }), tr("missBothMore", { A: A })],
      [tr("oMult", { a: lo - 1, a2: (lo - 1) * (lo - 1), b: lo, b2: lo * lo }), tr("missBothLess", { A: A })]];
  }
  P.ans = list[0][0]; list = rotate(list, r.rot || 0);
  P.opts = list.map(function (x) { return x[0]; }); P.miss = list.map(function (x) { return x[1]; });
  return P;
}
function hiddenStep(id) { return isPick(id) && id !== "pickE" && !S.closed; }   /* a question is open: the side is not drawn */
function actMiss(r, id, s) {
  var a = s * s, o = { s: s, a: a, A: r.A };
  if (id === "below") return tr(a > r.A ? "mMore" : "mBigger", o);
  if (id === "above") return tr(a < r.A ? "mLess" : "mSmaller", o);
  return tr(a < r.A ? "mLess" : "mMore", o);
}
function hintsOf(r, id) {
  var A = r.A, lo = loOf(r), t = r.ht, t2 = t * t;
  if (id === "drag") return [tr("hD1", { A: A }), tr("hD2"), tr("hD3", { t: t, t2: t2, A: A })];
  if (id === "below") return [tr("hBl1", { A: A }), tr("hD2"), tr("hD3", { t: t, t2: t2, A: A })];
  if (id === "above") return [tr("hAb1", { A: A }), tr("hD2"), tr("hD3", { t: t, t2: t2, A: A })];
  if (id === "pickP") return [tr("hPr1"), tr("hPr2", { a: r.pred[0] }), tr("hPr3", { b: r.pred[1], A: A })];
  if (id === "pickH" || id === "pickE") { var B = id === "pickE" ? r.B : A; return [tr("hQ1"), tr("hQ2"), tr("hQ3", { h: B / 2, A: B })]; }
  if (id === "pickW") return [tr("hW1"), tr("hW2", { A: A }), tr("hW3", { t: lo - 1, t2: (lo - 1) * (lo - 1) })];
  return [tr("hPr1"), tr("hW2", { A: A }), tr("hW3", { t: lo - 1, t2: (lo - 1) * (lo - 1) })];
}
function chipAt(g, x, y, text, o, L) {   /* a marker chip kept inside the number-line section */
  var cw = measure(text, T.micro) + 34, cx = clampN(x, L.secL + cw / 2, L.secR - cw / 2);
  chip(g, cx, y, text, o); return cx;
}
function marker(g, L, xv, ly, y, text, warm, o) {   /* a dot or diamond on the line, a stalk, and its chip */
  var st = warm ? { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark } : { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark };
  var cs = clampN(xv, L.secL + (measure(text, T.micro) + 34) / 2, L.secR - (measure(text, T.micro) + 34) / 2);
  gline(g, [xv, ly], [cs, y + 24], warm ? C.warm : C.accent, 4);
  if (o && o.diamond) el("path", { d: pathOf([[xv, ly - 14], [xv + 13, ly], [xv, ly + 14], [xv - 13, ly]]), fill: C.warm, stroke: "#fff", "stroke-width": 3 }, g);
  else el("circle", { cx: xv, cy: ly, r: 14, fill: warm ? C.warm : C.accent, stroke: "#fff", "stroke-width": 3 }, g);
  chipAt(g, xv, y, text, st, L);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { s: r.init || 1, moved: false, drag: false }; },
  task: function (r, id) {
    if (id === "drag") return tr("tDrag", { A: r.A });
    if (id === "below") return tr("tBelow", { A: r.A });
    if (id === "above") return tr("tAbove", { A: r.A });
    return pickSpec(r, id).task;
  },
  say: function (r, id) { return id === "pickP" ? tr("sayPred") : isAct(id) ? tr("sayDrag") : tr("sayPick"); },
  ready: function () { return true; },
  judge: function (r, id, w) { return w.s === goalOf(r, id) ? null : { s: w.s }; },
  reveal: function (r, id, w) { if (isAct(id)) w.s = goalOf(r, id); },
  pick: function (r, id) { var P = pickSpec(r, id); return { opts: P.opts, ans: P.ans }; },
  truth: function (r) { return isPerf(r) ? String(rootOf(r)) : loOf(r) + " - " + hiOf(r); },
  msg: function (r, id, kind, j) {
    var lo = loOf(r), hi = hiOf(r);
    if (kind === "right") {
      if (id === "pickP") return tr("rPred");
      if (id === "drag") return tr("rDrag", { s: rootOf(r), A: r.A });
      if (id === "below") return tr("rBelow", { s: lo, a: lo * lo, A: r.A });
      if (id === "above" || id === "pickPair") return tr("rPair", { a: lo, b: hi });
      return tr({ pickH: "rHalf", pickE: "rEdge", pickW: "rWhole", pickM: "rMult" }[id]);
    }
    if (kind === "ans") {
      if (id === "drag") return tr("ansDrag", { s: rootOf(r), A: r.A });
      if (id === "below") return tr("ansBelow", { s: lo, a: lo * lo, A: r.A });
      if (id === "above") return tr("ansAbove", { s: hi, a: hi * hi, A: r.A });
      return tr("ansPick");
    }
    if (isAct(id)) return actMiss(r, id, j ? j.s : S.w.s);
    var P = pickSpec(r, id), k = typeof S.chosen === "number" ? S.chosen : -1;   /* check() asks for this line before it clears S.chosen */
    return (k >= 0 && P.miss[k]) || tr("missPick");
  },
  hints: function (r, id) { return hintsOf(r, id); },
  working: function (r) {
    var A = r.A, lo = loOf(r), hi = hiOf(r);
    if (isPerf(r)) return [tr("wk1"), tr("wk2", { s: rootOf(r), A: A }), tr(A === 4 ? "wk3e" : "wk3", { A: A, h: A / 2 })];
    return [tr("wn1", { lo: lo, lo2: lo * lo, A: A }), tr("wn2", { hi: hi, hi2: hi * hi, A: A }), tr("wn3", { lo: lo, hi: hi }), tr("wn4", { r: trunc3(rootOf(r)) })];
  },
  snap: function (r, w, id) { return { side: isAct(id) && !S.closed ? w.s : null, targetArea: r.A }; },
  solve: function (r, id, w) { S.guide = null; if (isAct(id)) w.s = goalOf(r, id); },
  wrong: function (r, id, w) { S.guide = null; if (isAct(id)) w.s = goalOf(r, id) + 1; },
  onStep: function (r, id) { if (isAct(id) && !R.guideSeen.drag) { R.guideSeen.drag = 1; S.guide = "drag"; } },
  guideKey: function (r) { var k = isAct(r.steps[0]) ? "drag" : "pick"; if (k === "pick") R.guideSeen.pick = 1; return k; },   /* a round that opens on a question shows the drag guide when its drag step arrives (onStep) */
  guide: function () {
    return isAct(stepId()) ? [{ pic: "dot", t: tr("g1") }, { pic: "top", t: tr("g2") }, { pic: "check", t: tr("g3") }] : [{ pic: "pick", t: tr("g4") }];
  },
  guideArt: function (g, pic, cx, cy) {
    var k, x0, y0;
    if (pic === "dot" || pic === "top") {
      x0 = cx - 50; y0 = cy - (pic === "top" ? 30 : 50);
      el("rect", { x: x0, y: y0, width: 100, height: 100, fill: C.accentPale, stroke: C.accent, "stroke-width": 4 }, g);
      for (k = 1; k < 4; k++) { gline(g, [x0 + k * 25, y0], [x0 + k * 25, y0 + 100], C.accentLight, 2); gline(g, [x0, y0 + k * 25], [x0 + 100, y0 + k * 25], C.accentLight, 2); }
      if (pic === "dot") {
        el("path", { d: "M" + (x0 + 112) + " " + (y0 + 112) + " l26 26 m0 -18 v18 h-18", fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
        el("circle", { cx: x0 + 100, cy: y0 + 100, r: 14, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, g);
      } else txt(g, "4", cx, y0 - 14, { size: "micro", anchor: "middle", fill: C.accentDark });
    } else if (pic === "check") {
      el("rect", { x: cx - 100, y: cy - 34, width: 200, height: 68, rx: 30, fill: "url(#gAccent)" }, g);
      txt(g, tr("check"), cx, cy + 11, { size: "micro", anchor: "middle", fill: "#fff", maxw: 180 });
    } else {
      for (k = 0; k < 3; k++) el("rect", { x: cx - 110, y: cy - 62 + k * 44, width: 220, height: 36, rx: 14, fill: k === 1 ? C.accentPale : "#fff", stroke: k === 1 ? C.accent : C.hair, "stroke-width": 3 }, g);
    }
  },
  introArt: function (g, x, y, w, h) {
    var k = 8, u = Math.min(w, h) * 0.6 / k, ox = x + w / 2 - k * u / 2, oy = y + h / 2 - k * u / 2, i;
    el("rect", { x: ox, y: oy, width: k * u, height: k * u, fill: C.accentPale, stroke: C.accent, "stroke-width": 5 }, g);
    for (i = 1; i < k; i++) { gline(g, [ox + i * u, oy], [ox + i * u, oy + k * u], C.accentLight, 2); gline(g, [ox, oy + i * u], [ox + k * u, oy + i * u], C.accentLight, 2); }
    pointDot(g, [ox + k * u, oy + k * u], "", { r: 14, fill: C.purple });
  },
  pointer: function (kind, x, y, name) {
    var w = S.w, id = stepId();
    if (!isAct(id)) return;
    if (kind === "down" && name === "corner") w.drag = true;
    else if (kind === "move" && w.drag) setS(((x - CG.ox) + (y - CG.oy)) / (2 * CG.u));
    else if ((kind === "up" || kind === "cancel") && w.drag) w.drag = false;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), L = lay(bw, bh), A = r.A, root = rootOf(r), perf = isPerf(r), k;
    var act = isAct(id) && !S.closed, hidden = hiddenStep(id), s = act ? w.s : root, u = act ? L.Z / r.max : L.Z / root;
    var ox = L.sx, oy = L.sy, sp = s * u, ly = L.ly, done = !act && !hidden, good = done && !S.revealed;
    CG.ox = ox; CG.oy = oy; CG.u = u;
    var fig = grp(g, { "data-fig": "1" });
    /* the square: the reach of the corner (action steps), the child's square or the answer's square */
    if (act) el("rect", { x: ox, y: oy, width: L.Z, height: L.Z, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "4 10" }, fig);
    el("rect", { x: ox, y: oy, width: sp, height: sp, fill: good ? C.goodPale : C.accentPale, stroke: good ? C.good : C.accent, "stroke-width": 5 }, fig);
    if (!hidden) for (k = 1; k < s - 1e-9; k++) {   /* whole units only: a side that is not whole leaves a thin strip */
      gline(fig, [ox + k * u, oy], [ox + k * u, oy + sp], good ? C.good : C.accentLight, 2);
      gline(fig, [ox, oy + k * u], [ox + sp, oy + k * u], good ? C.good : C.accentLight, 2);
    }
    if (!act) {   /* the area is printed only when it is given (a question) or answered: never on the child's own square while it is being set */
      var at = String(A), sz = null;
      ["display", "xl", "prompt", "micro"].forEach(function (n) { if (!sz && measure(at, T[n]) + 24 <= sp && T[n] * 1.4 <= sp) sz = n; });
      if (sz) { var tt = txt(fig, at, ox + sp / 2, oy + sp / 2 + T[sz] * 0.35, { size: sz, anchor: "middle", fill: good ? C.goodDark : C.accentDark }); tt.setAttribute("stroke", good ? C.goodPale : C.accentPale); tt.setAttribute("stroke-width", 8); tt.setAttribute("paint-order", "stroke"); tt.setAttribute("stroke-linejoin", "round"); }
    }
    if (hidden) txt(fig, "?", ox + sp / 2, oy - 18, { size: "label", anchor: "middle", fill: C.accentDark });
    else if (act) txt(grp(fig, { "data-own": "1" }), String(s), ox + sp / 2, oy - 18, { size: "label", anchor: "middle", fill: C.accentDark });
    else if (perf) txt(fig, String(root), ox + sp / 2, oy - 18, { size: "label", anchor: "middle", fill: C.goodDark });
    /* the number line of side lengths, from one zero */
    var lm = r.line, st = tickStep(lm), x = function (v) { return L.LX0 + v / lm * (L.LX1 - L.LX0); }, lg = grp(g, { "data-fig": "1" });
    if (done && !perf) el("rect", { x: x(loOf(r)), y: ly - 13, width: x(hiOf(r)) - x(loOf(r)), height: 26, rx: 6, fill: C.warmPale, stroke: C.warm, "stroke-width": 3 }, lg);
    gline(lg, [L.LX0 - 10, ly], [L.LX1 + 10, ly], C.ink, 5);
    for (k = 0; k <= lm; k += st) { gline(lg, [x(k), ly - 10], [x(k), ly + 10], C.ink, 3); txt(lg, String(k), x(k), ly + 50, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft }); }
    if (act) marker(grp(lg, { "data-own": "1" }), L, x(s), ly, ly - 58, tr("chSide", { s: s }), false);
    else if (done && perf) {
      var both = r.half && Math.abs(root - A / 2) < 1e-9;
      if (r.half && !both) marker(lg, L, x(A / 2), ly, ly - 116, tr("chHalf", { h: A / 2 }), true, { diamond: true });
      marker(lg, L, x(root), ly, ly - 58, both ? tr("chBoth", { s: root }) : tr("chSide", { s: root }), both);
    } else if (done) marker(lg, L, x(root), ly, ly - 58, tr("chApprox", { s: trunc3(root) }), true);
    /* the grab target goes LAST, so nothing drawn later can sit on top of it */
    if (act) {
      var hg = grp(g, { "data-drag": "corner" });
      el("circle", { cx: ox + sp, cy: oy + sp, r: 54, fill: "transparent" }, hg);
      el("circle", { cx: ox + sp, cy: oy + sp, r: 16, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, hg);
      el("circle", { cx: ox + sp, cy: oy + sp, r: 28, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg);
    }
  },
  geo: function () { var w = S.w, r = roundOf(); return { ox: CG.ox, oy: CG.oy, u: CG.u, s: w.s, max: r.max, A: r.A, hx: CG.ox + w.s * CG.u, hy: CG.oy + w.s * CG.u }; },
  secrets: function (r, id) {   /* what must not be on screen before the child answers this step (bare digits that are tick labels are left out) */
    var lo = loOf(r), hi = hiOf(r), o = [];
    if (id === "pickP") return ["side " + rootOf(r), rootOf(r) + "×" + rootOf(r)];
    if (id === "drag" || id === "pickH") { o = [tr("chSide", { s: rootOf(r) }), rootOf(r) + "×" + rootOf(r)]; if (rootOf(r) % tickStep(r.line)) o.push(String(rootOf(r))); return o; }   /* a bare root only when it is not a tick label */
    if (id === "pickE") return [tr("chSide", { s: Math.sqrt(r.B) }), Math.sqrt(r.B) + "×" + Math.sqrt(r.B)];
    if (id === "below") return [String(lo * lo), lo + "×" + lo];
    if (id === "above") return [String(hi * hi), hi + "×" + hi];
    if (id === "pickW") return [String(lo * lo), String(hi * hi), trunc3(rootOf(r)).slice(0, 4), tr("rPair", { a: lo, b: hi })];
    o = [trunc3(rootOf(r)).slice(0, 4), tr("chApprox", { s: trunc3(rootOf(r)) })]; if (id === "pickPair") o.push(String(lo * lo), String(hi * hi)); return o;
  },
  selfcheck: function () {   /* every stored answer re-derived by counting up, every option and pill line checked in en / hi / gu */
    var bad = [], keep = lang;
    function rootByCount(A) { var n = 0; while ((n + 1) * (n + 1) <= A) n++; return n; }
    ["en", "hi", "gu"].forEach(function (lg) {
      lang = lg;
      RR.forEach(function (r, ri) {
        var n = rootByCount(r.A), perf = n * n === r.A, tag = "r" + (ri + 1) + " " + lg + " ";
        if (perf !== isPerf(r) || loOf(r) !== n || (!perf && hiOf(r) !== n + 1)) bad.push(tag + "root of " + r.A + " re-derived as " + n);
        if (!perf && !(loOf(r) * loOf(r) < r.A && r.A < hiOf(r) * hiOf(r))) bad.push(tag + "bracket does not hold");
        r.steps.forEach(function (id) {
          var lines = [ENG.say(r, id), ENG.msg(r, id, "right"), ENG.msg(r, id, "ans")].concat(hintsOf(r, id));
          if (isAct(id)) {
            if (id === "drag" && !perf) bad.push(tag + "drag on a non-perfect area");
            var g = goalOf(r, id); if (g > r.max || g < 1) bad.push(tag + id + " goal outside the board");
            if (ENG.judge(r, id, { s: g }) !== null || ENG.judge(r, id, { s: g + 1 }) === null) bad.push(tag + id + " judge");
            for (var s = 1; s <= r.max; s++) if (s !== g) lines.push(actMiss(r, id, s));
            if (r.ht === n || r.ht === n + 1 || r.ht === n - 1) bad.push(tag + "third hint names the side or its neighbour");
          } else {
            var P = pickSpec(r, id);
            if (P.opts.indexOf(P.ans) < 0) bad.push(tag + id + " answer not among the options");
            if (P.opts.some(function (o, i) { return P.opts.indexOf(o) !== i; })) bad.push(tag + id + " options repeat");
            P.opts.forEach(function (o, i) { if (o !== P.ans && !P.miss[i]) bad.push(tag + id + " no miss line for " + o); if (P.miss[i]) lines.push(P.miss[i]); });
            if (id === "pickH" || id === "pickE" || id === "pickW") {   /* the right option's Yes / No must not be the odd one out */
              var lead = function (o) { return o.split(/[:,]/)[0].trim(); };
              if (!P.opts.some(function (o) { return o !== P.ans && lead(o) === lead(P.ans); })) bad.push(tag + id + " the right option is the only '" + lead(P.ans) + "'");
            }
            if (id === "pickH" || id === "pickE") { var B = id === "pickE" ? r.B : r.A, h = B / 2; if (h * h === B) bad.push(tag + "halving works for " + B); }
            if (id === "pickH" || id === "pickW" || id === "pickP" || id === "pickE") {   /* no option may carry the side the question is about */
              var side = id === "pickE" ? Math.sqrt(r.B) : id === "pickW" ? null : n;
              P.opts.forEach(function (o) { if (side != null && new RegExp("(^|[^0-9.])" + side + "($|[^0-9.])").test(o) && id !== "pickP") bad.push(tag + id + " option carries the side: " + o); if (id === "pickW" && (o.indexOf(String(n * n)) >= 0 || o.indexOf(String((n + 1) * (n + 1))) >= 0)) bad.push(tag + "pickW option carries a bracket square: " + o); });
            }
          }
          lines.forEach(function (t) { if (t.length > 44) bad.push(tag + id + " pill line over 44 chars (" + t.length + "): " + t); });
        });
      });
    });
    lang = keep; return bad;
  },
  pillKeys: {
    sayPred: 0, sayDrag: 0, sayPick: 0, mEnd: 0,
    rPred: 0, rDrag: { s: 12, A: 144 }, rBelow: { s: 6, a: 36, A: 40 }, rHalf: 0, rEdge: 0, rWhole: 0, rPair: { a: 8, b: 9 }, rMult: 0,
    mLess: { s: 11, a: 121, A: 144 }, mMore: { s: 13, a: 169, A: 144 }, mBigger: { s: 10, a: 100, A: 40 }, mSmaller: { s: 10, a: 100, A: 40 },
    missTest: { n: 32 }, missMoreLess: { h: 72, A: 144 }, missHasSide: { B: 16 }, missNone: 0, missAdd: { h: 72 }, missAll: { B: 16, h: 8 }, missPair: { a: 9, b: 10, A: 72 },
    missBothMore: { A: 90 }, missBothLess: { A: 90 }, missPick: 0,
    ansDrag: { s: 12, A: 144 }, ansBelow: { s: 6, a: 36, A: 40 }, ansAbove: { s: 7, a: 49, A: 40 }, ansPick: 0,
    hD1: { A: 144 }, hD2: 0, hD3: { t: 10, t2: 100, A: 144 }, hBl1: { A: 40 }, hAb1: { A: 40 }, hPr1: 0, hPr2: { a: 8 }, hPr3: { b: 32, A: 64 },
    hQ1: 0, hQ2: 0, hQ3: { h: 72, A: 144 }, hW1: 0, hW2: { A: 72 }, hW3: { t: 7, t2: 49 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "root_as_side_length" });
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
