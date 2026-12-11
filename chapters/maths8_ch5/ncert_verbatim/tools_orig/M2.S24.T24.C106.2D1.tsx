// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch5_viral_newtools/class8_ch5_combined_divisibility_trap.html ("Combined Divisibility Trap", M2.S24.T24.C106.2D1; the HTML's own id was class8_ch5_combined_divisibility_trap).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S24.T24.C106.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Combined Divisibility Trap board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Combined Divisibility Trap"></svg>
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
/* Combined Divisibility Trap · M2.S24.T24.C106.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 5.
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
var TOOL_ID = "M2.S24.T24.C106.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Combined Divisibility Trap
// KEY: combined_divisibility_trap
// PICS: hero_trap

/* NCERT Ganita Prakash Grade 8 ch 5 "Number Play", divisibility. Plan slot C106 (older tool_config shape: cards live in tool_questions.learn / .practice).
   Learning object: a COMBINATION CLAIM. "Pass the test for a and the test for b, so you pass the test for a x b." Three verdict chips fill as the child
   slides a number along a strip; a number that passes both small tests and fails the product test is the trap. Then the sweep, the HCF, the rule.
   Everything shown (verdicts, remainders, counts, blocks, HCFs) is computed from the numbers on the board. */
Object.assign(STR, {
  title: ["Combined Divisibility Trap", "संयुक्त विभाज्यता जाल", "સંયુક્ત વિભાજ્યતા જાળ"],
  blurb: ["Pass two tests. Must you pass the product test? Hunt the trap.", "दो परीक्षण पास हों, तो क्या गुणनफल का भी? जाल ढूँढो।", "બે કસોટી પાસ થાય, તો ગુણાકારની પણ? જાળ શોધો."],
  finishTitle: ["Combining divisibility tests", "विभाज्यता परीक्षण मिलाना", "વિભાજ્યતા કસોટીઓ ભેગી કરવી"],
  /* tasks */
  tPredict: ["Pass the tests for {a} and {b}. Must you pass {p} too?", "{a} और {b} के परीक्षण पास हों, तो क्या {p} का भी पास होगा?", "{a} અને {b} ની કસોટી પાસ થાય, તો {p} ની પણ પાસ થશે?"],
  tHunt: ["Find a number that passes {a} and {b} but fails {p}.", "ऐसी संख्या ढूँढो जो {a} और {b} में पास, {p} में फेल हो।", "એવી સંખ્યા શોધો જે {a} અને {b} માં પાસ, {p} માં નાપાસ થાય."],
  tSweep: ["Sweep 1 to {m}. Which numbers break the claim for {p}?", "1 से {m} तक जाँचो। कौन-सी संख्याएँ {p} का दावा तोड़ती हैं?", "1 થી {m} સુધી તપાસો. કઈ સંખ્યાઓ {p} નો દાવો તોડે છે?"],
  tSmall: ["Type the smallest number that breaks the claim for {p}.", "{p} का दावा तोड़ने वाली सबसे छोटी संख्या लिखो।", "{p} નો દાવો તોડનારી સૌથી નાની સંખ્યા લખો."],
  tCount: ["How many numbers up to {m} break the claim for {p}?", "{m} तक कितनी संख्याएँ {p} का दावा तोड़ती हैं?", "{m} સુધી કેટલી સંખ્યાઓ {p} નો દાવો તોડે છે?"],
  tHcf: ["Type the HCF of {a} and {b}.", "{a} और {b} का म.स.प. लिखो।", "{a} અને {b} નો ગુ.સા.અ. લખો."],
  tPair: ["Set the divisors to {a} and {b}.", "भाजक {a} और {b} रखो।", "ભાજક {a} અને {b} રાખો."],
  tOrder: ["Tap the pairs, smallest HCF first.", "जोड़ियाँ छूओ: सबसे छोटा म.स.प. पहले।", "જોડીઓ ટેપ કરો: સૌથી નાનો ગુ.સા.અ. પહેલાં."],
  tCombine: ["Tap the pairs that combine into a product test.", "जो जोड़ियाँ गुणनफल के परीक्षण में मिलती हैं, उन्हें छूओ।", "જે જોડીઓ ગુણાકારની કસોટીમાં ભળે તેને ટેપ કરો."],
  tW: ["Your number breaks the claim for {p}. Count the 2-blocks.", "आपकी संख्या {p} का दावा तोड़ती है। 2 वाले ब्लॉक गिनो।", "તમારી સંખ્યા {p} નો દાવો તોડે છે. 2 વાળા બ્લોક ગણો."],
  tDiv: ["{a} divides {b}. Passing both tests is the same as passing...", "{b} में {a} पूरा जाता है। दोनों परीक्षण पास = कौन-सा परीक्षण पास?", "{b} માં {a} પૂરો જાય છે. બંને કસોટી પાસ = કઈ કસોટી પાસ?"],
  tNone: ["Nothing breaks the claim for {p}. What decides this?", "{p} का दावा कोई नहीं तोड़ता। यह किससे तय होता है?", "{p} નો દાવો કોઈ તોડતું નથી. તે શાનાથી નક્કી થાય?"],
  tRule: ["Rule: tests combine only for one odd, one even divisor. Test {a} and {b}.", "नियम: एक विषम, एक सम भाजक हों तभी परीक्षण मिलते हैं। {a} और {b} जाँचो।", "નિયમ: એક એકી, એક બેકી ભાજક હોય તો જ કસોટી ભળે. {a} અને {b} તપાસો."],
  /* labels */
  sweepW: ["Sweep", "पूरी जाँच", "પૂરી તપાસ"], numW: ["Number", "संख्या", "સંખ્યા"], hcfW: ["HCF", "म.स.प.", "ગુ.સા.અ."],
  foundW: ["Found: {k}", "मिलीं: {k}", "મળી: {k}"], noneW: ["None found", "कोई नहीं मिली", "એક પણ નહીં"], remW: ["rem {r}", "शेष {r}", "શેષ {r}"],
  yourGuess: ["Your guess", "आपका अनुमान", "તમારું અનુમાન"], predYes: ["Yes, it must", "हाँ, ज़रूर", "હા, જરૂર"], predNo: ["No, not always", "नहीं, ज़रूरी नहीं", "ના, જરૂરી નથી"],
  andW: ["{a} and {b}", "{a} और {b}", "{a} અને {b}"], oddW: ["odd", "विषम", "એકી"], evenW: ["even", "सम", "બેકી"],
  legendCE: ["breaks the claim for {p}", "{p} का दावा तोड़ती है", "{p} નો દાવો તોડે છે"], blocksW: ["Prime blocks", "अभाज्य ब्लॉक", "અવિભાજ્ય બ્લોક"],
  smallestW: ["smallest HCF", "सबसे छोटा म.स.प.", "સૌથી નાનો ગુ.સા.અ."], biggestW: ["biggest HCF", "सबसे बड़ा म.स.प.", "સૌથી મોટો ગુ.સા.અ."],
  pairA: ["Claim A", "दावा A", "દાવો A"], pairB: ["Claim B", "दावा B", "દાવો B"], upTo: ["up to {m}", "{m} तक", "{m} સુધી"],
  /* options */
  oTestN: ["The test for {n}", "{n} का परीक्षण", "{n} ની કસોટી"], oHcf: ["The HCF of the pair", "जोड़ी का म.स.प.", "જોડીનો ગુ.સા.અ."],
  oSizeP: ["How big {p} is", "{p} कितना बड़ा है", "{p} કેટલો મોટો છે"], oLen: ["How long the strip is", "पट्टी कितनी लंबी है", "પટ્ટી કેટલી લાંબી છે"],
  oRuleFails: ["The rule fails", "नियम गलत है", "નિયમ ખોટો છે"], oRuleHolds: ["The rule holds", "नियम सही है", "નિયમ સાચો છે"], oNoComb: ["They cannot combine", "ये नहीं मिल सकते", "આ ભળી ન શકે"],
  /* the pill at the start of a step */
  sayPredict: ["Make your guess, then test it.", "पहले अनुमान लगाओ, फिर जाँचो।", "પહેલાં અનુમાન કરો, પછી ચકાસો."],
  sayHunt: ["Pick a number. Tap ÷{a}, ÷{b}, ÷{p} to group it.", "संख्या चुनो। ÷{a}, ÷{b}, ÷{p} छूकर समूह बनाओ।", "સંખ્યા પસંદ કરો. ÷{a}, ÷{b}, ÷{p} ટેપ કરી જૂથ બનાવો."],
  saySweep: ["Press Sweep and watch the dots.", "'पूरी जाँच' दबाओ, बिंदु देखो।", "'પૂરી તપાસ' દબાવો, બિંદુ જુઓ."],
  sayType: ["Type your answer on the keypad.", "कीपैड पर उत्तर लिखो।", "કીપેડ પર જવાબ લખો."],
  sayPair: ["Use − and + to set the divisors.", "− और + से भाजक रखो।", "− અને + થી ભાજક રાખો."],
  sayOrder: ["Tap the pair with the smallest HCF.", "सबसे छोटे म.स.प. वाली जोड़ी छूओ।", "સૌથી નાના ગુ.સા.અ. વાળી જોડી ટેપ કરો."],
  sayCombine: ["Tap each pair that combines.", "जो जोड़ियाँ मिलती हैं, उन्हें छूओ।", "જે જોડીઓ ભળે છે તેને ટેપ કરો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  mWait: ["Wait for the sweep to finish.", "जाँच पूरी होने दो।", "તપાસ પૂરી થવા દો."], mDigits: ["Three digits at most.", "अधिकतम तीन अंक।", "વધુમાં વધુ ત્રણ અંક."],
  /* right / miss / answer */
  rPred: ["Right, not always! Now find a number that shows it.", "सही, ज़रूरी नहीं! अब ऐसी संख्या ढूँढो।", "સાચું, જરૂરી નથી! હવે એવી સંખ્યા શોધો."],
  mPred: ["It is not a must. Test a multiple of {b}: does it pass {p}?", "यह ज़रूरी नहीं। {b} का कोई गुणज लो: क्या वह {p} में पास है?", "એ જરૂરી નથી. {b} નો કોઈ ગુણક લો: શું તે {p} માં પાસ છે?"],
  ansPred: ["Not always. Now find a number that shows it.", "ज़रूरी नहीं। अब ऐसी संख्या ढूँढो।", "જરૂરી નથી. હવે એવી સંખ્યા શોધો."],
  rHunt: ["{n} passes {a} and {b}, but not {p}!", "{n}, {a} और {b} में पास, {p} में फेल!", "{n}, {a} અને {b} માં પાસ, {p} માં નાપાસ!"],
  mHuntA: ["{n} fails ÷{a}: dots left over. Try a multiple of {a}.", "{n}, ÷{a} में फेल: बिंदु बचे। {a} का गुणज लो।", "{n}, ÷{a} માં નાપાસ: બિંદુ વધ્યા. {a} નો ગુણક લો."],
  mHuntB: ["{n} fails ÷{b}: dots left over. Try a multiple of {b}.", "{n}, ÷{b} में फेल: बिंदु बचे। {b} का गुणज लो।", "{n}, ÷{b} માં નાપાસ: બિંદુ વધ્યા. {b} નો ગુણક લો."],
  mHuntP: ["{n} passes ÷{p} too. You need dots left in {p}s.", "{n}, ÷{p} में भी पास। {p} के समूहों में बिंदु बचें।", "{n}, ÷{p} માં પણ પાસ. {p} ના જૂથમાં બિંદુ વધવા જોઈએ."],
  ansHunt: ["Here is one: {n}. It passes {a} and {b}, not {p}.", "यह रही एक: {n}। {a}, {b} में पास, {p} में फेल।", "આ રહી એક: {n}. {a}, {b} માં પાસ, {p} માં નાપાસ."],
  rSweepN: ["{k} numbers up to {m} break the claim.", "{m} तक {k} संख्याएँ दावा तोड़ती हैं।", "{m} સુધી {k} સંખ્યાઓ દાવો તોડે છે."],
  rSweep0: ["No number up to {m} breaks the claim.", "{m} तक कोई संख्या दावा नहीं तोड़ती।", "{m} સુધી કોઈ સંખ્યા દાવો તોડતી નથી."],
  rSweepH: ["The sweep is done. Look at the dots.", "जाँच पूरी हुई। बिंदु देखो।", "તપાસ પૂરી થઈ. બિંદુ જુઓ."],
  rSweepOk: ["Swept! Every number was tested.", "जाँच हो गई! हर संख्या परखी गई।", "તપાસ થઈ! દરેક સંખ્યા ચકાસાઈ."],
  rSmall: ["Yes! {v} is the smallest one.", "हाँ! {v} सबसे छोटी है।", "હા! {v} સૌથી નાની છે."],
  mSmallNot: ["{x} is not a counterexample.", "{x} प्रति-उदाहरण नहीं है।", "{x} પ્રતિઉદાહરણ નથી."],
  mSmallBig: ["{x} works, but a smaller one exists.", "{x} ठीक है, पर इससे छोटी भी है।", "{x} ચાલે, પણ તેથી નાની પણ છે."],
  rCount: ["Yes! {v} numbers up to {m}.", "हाँ! {m} तक {v} संख्याएँ।", "હા! {m} સુધી {v} સંખ્યાઓ."],
  mCount: ["Count the lit dots again.", "जले बिंदु फिर गिनो।", "પ્રકાશિત બિંદુ ફરી ગણો."],
  rHcfNum: ["Yes! The HCF of {a} and {b} is {v}.", "हाँ! {a} और {b} का म.स.प. {v} है।", "હા! {a} અને {b} નો ગુ.સા.અ. {v} છે."],
  mHcf: ["Find the biggest shared factor.", "सबसे बड़ा उभयनिष्ठ गुणनखंड ढूँढो।", "સૌથી મોટો સામાન્ય અવયવ શોધો."],
  ansNum: ["The answer is {v}.", "उत्तर {v} है।", "જવાબ {v} છે."],
  rPair: ["Set! {a} and {b} give the claim {p}.", "ठीक! {a} और {b} से {p} का दावा।", "બરાબર! {a} અને {b} થી {p} નો દાવો."],
  mPair: ["Not yet: you need {a} and {b}.", "अभी नहीं: {a} और {b} चाहिए।", "હજી નહીં: {a} અને {b} જોઈએ."],
  ansPair: ["Here are {a} and {b}.", "ये रहे {a} और {b}।", "આ રહ્યા {a} અને {b}."],
  rOrder: ["Right! Smallest HCF first.", "सही! सबसे छोटा म.स.प. पहले।", "સાચું! સૌથી નાનો ગુ.સા.અ. પહેલાં."],
  mOrder: ["Not in order. Check each HCF.", "क्रम सही नहीं। हर म.स.प. जाँचो।", "ક્રમ સાચો નથી. દરેક ગુ.સા.અ. તપાસો."],
  ansOrder: ["Here is the order, with each HCF.", "यह रहा क्रम, हर म.स.प. के साथ।", "આ રહ્યો ક્રમ, દરેક ગુ.સા.અ. સાથે."],
  rCombine: ["Right! They share no factor above 1.", "सही! कोई उभयनिष्ठ गुणनखंड नहीं।", "સાચું! 1 થી મોટો સામાન્ય અવયવ નથી."],
  mCombine: ["Some pairs are wrong. Test each pair.", "कुछ जोड़ियाँ गलत हैं। हर जोड़ी जाँचो।", "કેટલીક જોડીઓ ખોટી છે. દરેક તપાસો."],
  ansCombine: ["The pairs with HCF 1 are marked.", "म.स.प. 1 वाली जोड़ियाँ चिह्नित हैं।", "ગુ.સા.અ. 1 વાળી જોડીઓ ચિહ્નિત છે."],
  rPickW: ["Only {k} twos, but {p} needs {m}.", "सिर्फ़ {k} बार 2, पर {p} को {m} चाहिए।", "ફક્ત {k} વાર 2, પણ {p} ને {m} જોઈએ."],
  rPickDiv: ["Yes! The smaller test adds nothing.", "हाँ! छोटा परीक्षण कुछ नहीं जोड़ता।", "હા! નાની કસોટી કશું ઉમેરતી નથી."],
  rPickNone: ["Yes! HCF 1 means no trap can exist.", "हाँ! म.स.प. 1 हो तो जाल बन ही नहीं सकता।", "હા! ગુ.સા.અ. 1 હોય તો જાળ બને જ નહીં."],
  rPickRule: ["Right! {a} and {b} combine, both odd.", "सही! {a} और {b} मिलते हैं, दोनों विषम।", "સાચું! {a} અને {b} ભળે છે, બંને એકી."],
  missPick: ["Look at the board again.", "बोर्ड को फिर देखो।", "બોર્ડ ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hPred1: ["Think of a number that passes {a} and {b}.", "ऐसी संख्या सोचो जो {a} और {b} में पास हो।", "{a} અને {b} માં પાસ થાય એવી સંખ્યા વિચારો."],
  hPred2: ["Is it always a multiple of {p}? Guess.", "क्या वह हमेशा {p} का गुणज होगी? अनुमान लगाओ।", "શું તે હંમેશા {p} નો ગુણક હશે? અનુમાન કરો."],
  hPred3: ["Test {l}: does it pass {a}, {b} and {p}?", "{l} जाँचो: क्या वह {a}, {b} और {p} में पास है?", "{l} ચકાસો: શું તે {a}, {b} અને {p} માં પાસ છે?"],
  hHunt1: ["Tap a ÷ card: the dots split into groups.", "÷ कार्ड छूओ: बिंदु समूहों में बँटेंगे।", "÷ કાર્ડ ટેપ કરો: બિંદુ જૂથોમાં વહેંચાશે."],
  hHunt2: ["Want: none left in {a}s and {b}s, some left in {p}s.", "चाहिए: {a} और {b} के समूहों में कुछ न बचे, {p} में बचे।", "જોઈએ: {a} અને {b} ના જૂથમાં કશું ન વધે, {p} માં વધે."],
  hHunt3: ["Try multiples of {l}, the LCM of {a}, {b}.", "{a}, {b} के ल.स.प. {l} के गुणज देखो।", "{a}, {b} ના લ.સા.અ. {l} ના ગુણક જુઓ."],
  hSweep1: ["Press Sweep. A scanner tests every number.", "'पूरी जाँच' दबाओ। स्कैनर हर संख्या परखेगा।", "'પૂરી તપાસ' દબાવો. સ્કેનર ચકાસશે."],
  hSweep2: ["A lit dot passes {a} and {b}, fails {p}.", "जला बिंदु {a}, {b} में पास, {p} में फेल है।", "પ્રકાશિત: {a}, {b} માં પાસ, {p} માં નાપાસ."],
  hSweep3: ["Wait until the scanner reaches {m}.", "स्कैनर के {m} तक पहुँचने तक रुको।", "સ્કેનર {m} સુધી પહોંચે ત્યાં સુધી રાહ જુઓ."],
  hSmall1: ["It passes both tests and fails the {p} test.", "वह दोनों में पास, {p} के परीक्षण में फेल हो।", "તે બંનેમાં પાસ, {p} ની કસોટીમાં નાપાસ."],
  hSmall2: ["The smallest number passing both is the LCM.", "दोनों में पास होने वाली सबसे छोटी: ल.स.प.", "બંનેમાં પાસ થતી સૌથી નાની સંખ્યા લ.સા.અ. છે."],
  hSmall3: ["LCM of {a}, {b} is {l}. Does {l} pass {p}?", "ल.स.प. {l} है। क्या {l}, {p} में पास है?", "લ.સા.અ. {l} છે. શું {l}, {p} માં પાસ છે?"],
  hCount1: ["Each lit dot breaks the claim.", "हर जला बिंदु दावा तोड़ता है।", "દરેક પ્રકાશિત બિંદુ દાવો તોડે છે."],
  hCount2: ["They are multiples of {l} that skip {p}.", "ये {l} के गुणज हैं जो {p} के नहीं।", "આ {l} ના ગુણક છે જે {p} ના નથી."],
  hCount3: ["Up to {m}: {x} multiples of {l}, {y} of {p}.", "{m} तक: {l} के {x} गुणज, {p} के {y}।", "{m} સુધી: {l} ના {x} ગુણક, {p} ના {y}."],
  hHcf1: ["Factors of {a}: {f}.", "{a} के गुणनखंड: {f}।", "{a} ના અવયવ: {f}."],
  hHcf2: ["Factors of {b}: {f}.", "{b} के गुणनखंड: {f}।", "{b} ના અવયવ: {f}."],
  hHcf3: ["Shared: {f}. Take the biggest.", "उभयनिष्ठ: {f}। सबसे बड़ा लो।", "સામાન્ય: {f}. સૌથી મોટો લો."],
  hPair1: ["Tap − or + under each divisor.", "हर भाजक के − या + को दबाओ।", "દરેક ભાજકનું − કે + દબાવો."],
  hPair2: ["The first divisor is {a}, the second {b}.", "पहला भाजक {a}, दूसरा {b} है।", "પહેલો ભાજક {a}, બીજો {b} છે."],
  hPair3: ["Press until you see {a} and {b}.", "जब तक {a} और {b} न दिखें, दबाओ।", "{a} અને {b} દેખાય ત્યાં સુધી દબાવો."],
  hOrder1: ["Find the HCF of each pair first.", "पहले हर जोड़ी का म.स.प. निकालो।", "પહેલાં દરેક જોડીનો ગુ.સા.અ. કાઢો."],
  hOrder2: ["Tap the pair with the smallest HCF first.", "सबसे छोटे म.स.प. वाली जोड़ी पहले छूओ।", "સૌથી નાના ગુ.સા.અ. વાળી જોડી પહેલાં ટેપ કરો."],
  hOrder3: ["HCF 1 comes first: {a} and {b}.", "म.स.प. 1 पहले: {a} और {b}।", "ગુ.સા.અ. 1 પહેલાં: {a} અને {b}."],
  hComb1: ["Which pairs share a factor above 1?", "किन जोड़ियों में उभयनिष्ठ गुणनखंड है?", "કઈ જોડીમાં 1 થી મોટો સામાન્ય અવયવ છે?"],
  hComb2: ["Pairs that share a factor do not combine.", "उभयनिष्ठ गुणनखंड वाली जोड़ियाँ नहीं मिलतीं।", "સામાન્ય અવયવ વાળી જોડીઓ ભળતી નથી."],
  hComb3: ["Only pairs with HCF 1 combine.", "सिर्फ़ म.स.प. 1 वाली जोड़ियाँ मिलती हैं।", "ફક્ત ગુ.સા.અ. 1 વાળી જોડીઓ ભળે છે."],
  hW1: ["Count the 2-blocks in your number.", "अपनी संख्या के 2 वाले ब्लॉक गिनो।", "તમારી સંખ્યાના 2 વાળા બ્લોક ગણો."],
  hW2: ["Count the 2-blocks in {p} too.", "{p} के 2 वाले ब्लॉक भी गिनो।", "{p} ના 2 વાળા બ્લોક પણ ગણો."],
  hW3: ["Yours has {k}. The claim {p} needs {m}.", "आपकी में {k}, दावे {p} को {m} चाहिए।", "તમારામાં {k}, દાવા {p} ને {m} જોઈએ."],
  hDiv1: ["Is every multiple of {b} a multiple of {a}?", "क्या {b} का हर गुणज {a} का गुणज है?", "શું {b} નો દરેક ગુણક {a} નો ગુણક છે?"],
  hDiv2: ["So the test for {a} adds nothing new.", "तो {a} का परीक्षण कुछ नया नहीं जोड़ता।", "તો {a} ની કસોટી કશું નવું ઉમેરતી નથી."],
  hDiv3: ["Passing both is passing the test for {b}.", "दोनों पास होना = {b} का परीक्षण पास।", "બંને પાસ થવું = {b} ની કસોટી પાસ."],
  hNone1: ["Compare with the pair on the left.", "बाईं ओर की जोड़ी से तुलना करो।", "ડાબી બાજુની જોડી સાથે સરખાવો."],
  hNone2: ["Look at the two HCF badges.", "दोनों म.स.प. बैज देखो।", "બંને ગુ.સા.અ. બૅજ જુઓ."],
  hNone3: ["HCF 1 means no trap can exist.", "म.स.प. 1 हो तो जाल बन ही नहीं सकता।", "ગુ.સા.અ. 1 હોય તો જાળ બને જ નહીં."],
  hRule1: ["Are {a} and {b} odd or even?", "{a} और {b} विषम हैं या सम?", "{a} અને {b} એકી છે કે બેકી?"],
  hRule2: ["Do {a} and {b} share a factor above 1?", "क्या {a}, {b} में 1 से बड़ा उभयनिष्ठ गुणनखंड है?", "શું {a}, {b} માં 1 થી મોટો સામાન્ય અવયવ છે?"],
  hRule3: ["They combine, though both are odd.", "दोनों विषम हैं, फिर भी ये मिलते हैं।", "બંને એકી છે, છતાં ભળે છે."],
  /* working card */
  wk1: ["Passing {a} and {b} means a multiple of {l}.", "{a} और {b} में पास = {l} का गुणज।", "{a} અને {b} માં પાસ = {l} નો ગુણક."],
  wk2a: ["{a} × {b} = {p}, but {l} is smaller than {p}.", "{a} × {b} = {p}, पर {l}, {p} से छोटा है।", "{a} × {b} = {p}, પણ {l}, {p} થી નાનો છે."],
  wk2b: ["{a} × {b} = {p} = {l}, so no number escapes.", "{a} × {b} = {p} = {l}, इसलिए कोई संख्या नहीं बचती।", "{a} × {b} = {p} = {l}, તેથી કોઈ સંખ્યા બચતી નથી."],
  wk3: ["The HCF of {a} and {b} is {h}.", "{a} और {b} का म.स.प. {h} है।", "{a} અને {b} નો ગુ.સા.અ. {h} છે."],
  wk4: ["Tests combine exactly when the HCF is 1.", "परीक्षण तभी मिलते हैं जब म.स.प. 1 हो।", "કસોટી ત્યારે જ ભળે જ્યારે ગુ.સા.અ. 1 હોય."],
  /* the first-time "How to play" card for the hunt (shell ENG.guide) */
  gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"], gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"],
  gH1: ["Drag the dot on the strip to pick a number.", "पट्टी पर बिंदु खींचकर संख्या चुनो।", "પટ્ટી પર બિંદુ ખેંચીને સંખ્યા પસંદ કરો."],
  gH2: ["Tap a ÷ card. The dots split into groups.", "÷ कार्ड छूओ। बिंदु समूहों में बँट जाएँगे।", "÷ કાર્ડ ટેપ કરો. બિંદુ જૂથોમાં વહેંચાઈ જશે."],
  gH3: ["See what is left over. Then press Check.", "देखो कितने बचे। फिर 'जाँचें' दबाओ।", "જુઓ કેટલા વધ્યા. પછી 'તપાસો' દબાવો."],
  /* the same card for the other rounds (only on the i button: it never opens by itself) */
  gB1: ["Read the task at the top.", "ऊपर लिखा काम पढ़ो।", "ઉપર લખેલું કામ વાંચો."],
  gB2: ["Work on the board: tap, type or sweep.", "बोर्ड पर करो: छूओ, लिखो या जाँचो।", "બોર્ડ પર કરો: ટેપ કરો, લખો કે તપાસો."],
  gB3: ["Then press Check. ? gives a hint.", "फिर 'जाँचें' दबाओ। ? से संकेत मिलता है।", "પછી 'તપાસો' દબાવો. ? થી સંકેત મળે."]
});

var SWEEP_MS = 1700, GROUP_MS = 650;
var RR = [
  { steps: ["predict", "hunt", "pickW"], a: 2, b: 4, max: 200, hmax: 100, n0: 30 },
  { steps: ["sweep", "typeSmall"], a: 6, b: 9, max: 200 },
  { steps: ["hunt", "pickDiv"], a: 3, b: 9, max: 200, hmax: 100, n0: 40 },
  { steps: ["setpair", "sweep", "pickNone"], sa: 2, sb: 4, a: 2, b: 3, max: 200 },
  { steps: ["sweep", "typeCount", "typeHcf"], a: 8, b: 12, max: 240, hideCount: true },
  { steps: ["order", "combine", "pickRule"], rule: [5, 7], max: 200,
    pairs: [[10, 15], [5, 7], [8, 20], [9, 12]], combo: [[2, 4], [3, 9], [2, 3], [4, 9], [5, 7]] }
];
var GEO = { x0: 0, x1: 1, ay: 0, max: 200, by0: 0, by1: 0 };

/* ------------------------------------------------------------ number helpers (names kept clear of shell.js / lib.js) ---- */
function isCE(n, a, b) { return n % a === 0 && n % b === 0 && n % (a * b) !== 0; }
function ceList(a, b, m) { var o = [], n; for (n = 1; n <= m; n++) if (isCE(n, a, b)) o.push(n); return o; }
function ceSmall(a, b) { var l = lcm(a, b); return l < a * b ? l : 0; }
function primeF(n) { var o = [], d = 2; while (n > 1 && d * d <= n) { while (n % d === 0) { o.push(d); n = n / d; } d++; } if (n > 1) o.push(n); return o; }
function facsOf(n) { var o = [], i; for (i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; }
function cntOf(arr, v) { return arr.filter(function (x) { return x === v; }).length; }
function orderKey(r) { return r.pairs.map(function (p, i) { return i; }).sort(function (x, y) { return gcd(r.pairs[x][0], r.pairs[x][1]) - gcd(r.pairs[y][0], r.pairs[y][1]); }); }
function comboKey(r) { var o = []; r.combo.forEach(function (p, i) { if (gcd(p[0], p[1]) === 1) o.push(i); }); return o; }
function sameSet(x, y) { return x.length === y.length && x.slice().sort().join() === y.slice().sort().join(); }
function vv(a, b, m) { return { a: a, b: b, p: a * b, l: lcm(a, b), h: gcd(a, b), m: m }; }
function V(r, w) { return vv(w && w.a ? w.a : r.a || 0, w && w.b ? w.b : r.b || 0, r.max); }
function tgt(r) { return vv(r.a || 0, r.b || 0, r.max); }
function truthNum(r, id) {
  var v = tgt(r);
  return id === "typeSmall" ? ceSmall(v.a, v.b) : id === "typeCount" ? ceList(v.a, v.b, r.max).length : gcd(v.a, v.b);
}
function nOfX(x) { return clampN(Math.round((x - GEO.x0) / (GEO.x1 - GEO.x0) * GEO.max), 1, GEO.max); }
function XofN(n) { return GEO.x0 + n / GEO.max * (GEO.x1 - GEO.x0); }
function setN(w, n) {   /* a new number clears the child's groupings: nothing about it is known until they group it again (no live verdicts) */
  n = clampN(Math.round(n), 1, roundOf().hmax || roundOf().max); w.touched = true;
  if (n !== w.n) { w.n = n; w.seen = {}; w.split = 0; w.prev = 0; w.splitAt = 0; }
}
function groupBy(w, d) {   /* the child's tap on a ÷ card: the dots regroup into groups of d (a second tap goes back to tens) */
  w.prev = w.split; w.split = w.split === d ? 0 : d; w.splitAt = now(); w.seen[d] = 1; tween(GROUP_MS + 60); sfx.pop();
}
function sweepP(w) {
  if (!w.sw) return 0; if (w.swept) return 1;
  var p = clampN((now() - w.sw) / SWEEP_MS, 0, 1);
  if (p >= 1) { w.swept = true; sfx.ok(); var v = V(roundOf(), w), k = ceList(v.a, v.b, v.m).length; say(roundOf().hideCount ? tr("rSweepH") : k ? tr("rSweepN", { k: k, m: v.m }) : tr("rSweep0", { m: v.m }), "good"); }
  return p;
}
function startSweep() { var w = S.w; if (w.sw) { return; } w.sw = now(); w.swept = false; tween(SWEEP_MS + 80); sfx.fold(); }
function pressKey(k) {
  var w = S.w;
  if (k === "del") { w.typed = w.typed.slice(0, -1); sfx.tick(); return; }
  if (k === "clr") { w.typed = ""; sfx.tick(); return; }
  if (w.typed.length >= 3) { softMiss(tr("mDigits")); return; }
  if (w.typed === "0") w.typed = ""; w.typed += k; sfx.tick();
}

/* ------------------------------------------------------------ drawing pieces ---- */
var PRIME_COL = { 2: "#2F5D8A", 3: "#2E8540", 5: "#C4841D", 7: "#5B55E7" };
function primeCol(p) { return PRIME_COL[p] || "#D9604C"; }
function claimChips(g, x, y, wTot, w, nv, qmark) {   /* [÷a] + [÷b] -> [÷ab]; with nv each chip carries that number's verdict and remainder */
  var a = w.a, b = w.b, ds = [a, b, a * b], gap = wTot > 1000 ? 64 : 48, cw = (wTot - 2 * gap) / 3, h = 104, i;
  for (i = 0; i < 3; i++) {
    var cx = x + i * (cw + gap), d = ds[i], ok = nv != null ? nv % d === 0 : null, rem = nv != null ? nv % d : 0;
    el("rect", { x: cx, y: y, width: cw, height: h, rx: 26, fill: ok == null ? (i < 2 ? "#fff" : C.warmPale) : ok ? C.goodPale : "#FCE4DF", stroke: ok == null ? (i < 2 ? C.hair : C.warm) : ok ? C.good : C.coral, "stroke-width": 4 }, g);
    txt(g, "÷ " + d, cx + 24, y + 68, { size: "prompt", fill: C.ink });
    var ix = cx + cw - 46, iy = y + 52;
    if (ok != null) {
      var rt = tr("remW", { r: rem }), tw = measure("÷ " + d, T.prompt) + 24;
      if (cw - tw - 90 >= measure(rt, T.micro)) txt(g, rt, ix - 34, y + 63, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft });
      if (ok) tickMark(g, ix, iy + 2, 24, C.good);
      else el("path", { d: "M" + (ix - 14) + " " + (iy - 14) + " l28 28 M" + (ix + 14) + " " + (iy - 14) + " l-28 28", stroke: C.coralDark, "stroke-width": 7, "stroke-linecap": "round" }, g);
    } else if (qmark && i === 2) {
      el("circle", { cx: ix - 6, cy: iy, r: 28, fill: "#fff", stroke: C.warm, "stroke-width": 4 }, g);
      txt(g, "?", ix - 6, iy + 13, { size: "prompt", anchor: "middle", fill: C.warmDark });
    }
    if (i < 2) {
      var mx = cx + cw + gap / 2, my = y + 52;
      if (i === 0) { gline(g, [mx - 14, my], [mx + 14, my], C.inkSoft, 6); gline(g, [mx, my - 14], [mx, my + 14], C.inkSoft, 6); }
      else { gline(g, [mx - 16, my], [mx + 16, my], C.inkSoft, 6); el("path", { d: "M" + (mx + 4) + " " + (my - 14) + " L" + (mx + 18) + " " + my + " L" + (mx + 4) + " " + (my + 14), fill: "none", stroke: C.inkSoft, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
    }
  }
}
function stripBase(g, x0, x1, ay, max) {
  var n;
  gline(g, [x0, ay], [x1, ay], "#8B94A5", 6);
  for (n = 0; n <= max; n += 10) {
    var X = x0 + n / max * (x1 - x0), big = n % 50 === 0;
    gline(g, [X, ay], [X, ay + (big ? 26 : 14)], "#8B94A5", big ? 4 : 3);
    if (big && n > 0 && X < x1 - 24) txt(g, String(n), X, ay + 62, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  }
}
function ceDots(g, x0, x1, ry, a, b, max, upTo) {
  ceList(a, b, max).forEach(function (n) {
    if (n > upTo) return; var X = x0 + n / max * (x1 - x0);
    el("circle", { cx: X, cy: ry, r: 11, fill: C.coral, stroke: "#fff", "stroke-width": 3 }, g);
  });
}
function keypad(g, kx, bh, w) {
  var keys = [["7", "8", "9", "del"], ["4", "5", "6", "clr"], ["1", "2", "3", "0"]], ky = 34 + 76 + 10, r, c;
  el("rect", { x: kx, y: 34, width: 456, height: 76, rx: 22, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  txt(g, w.typed || "?", kx + 228, 34 + 52, { size: "xl", anchor: "middle", fill: w.typed ? C.ink : "#A9B1BF" });
  for (r = 0; r < 3; r++) for (c = 0; c < 4; c++) (function (k) {
    var x = kx + c * 117, y = ky + r * 110;
    if (k === "del") mkIconBtn(g, "key:del", "delete", x, y, 104, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx + 22) + " " + cy + " H" + (cx - 22) + " M" + (cx - 22) + " " + cy + " l16 -16 M" + (cx - 22) + " " + cy + " l16 16", fill: "none", stroke: col, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
    }, "", function () { pressKey("del"); }, { kind: "ghost" });
    else bbtn(g, "key:" + k, k === "clr" ? "clear" : k, x, y, 104, 104, k === "clr" ? "C" : k, function () { pressKey(k); }, { kind: k === "clr" ? "warm" : "ghost", size: "prompt" });
  })(keys[r][c]);
}
function blocksRow(g, x, y, primes, ghosts, label) {   /* label, then one 78x78 block per prime factor; ghosts are dashed blocks still missing */
  var lw = measure(label, T.label) + 24, i, bx = x + lw;
  txt(g, label, x, y + 52, { size: "label", fill: C.ink });
  primes.forEach(function (p) {
    el("rect", { x: bx, y: y, width: 78, height: 78, rx: 14, fill: primeCol(p), stroke: "#fff", "stroke-width": 3 }, g);
    txt(g, String(p), bx + 39, y + 53, { size: "label", anchor: "middle", fill: "#fff" }); bx += 88;
  });
  ghosts.forEach(function (p) {
    el("rect", { x: bx, y: y, width: 78, height: 78, rx: 14, fill: "none", stroke: primeCol(p), "stroke-width": 4, "stroke-dasharray": "9 8" }, g);
    txt(g, String(p), bx + 39, y + 53, { size: "label", anchor: "middle", fill: primeCol(p) }); bx += 88;
  });
}
function badge(g, cx, cy, r, num, col, pale) {
  el("circle", { cx: cx, cy: cy, r: r, fill: pale, stroke: col, "stroke-width": 5 }, g);
  txt(g, String(num), cx, cy + 26, { size: "display", anchor: "middle", fill: col });
}

/* ------------------------------------------------------------ the board, step by step ---- */
function drawPredict(g, bw, bh, r, w) {   /* the claim, drawn big, then the two guesses */
  var zw = bw - 88, sc = 1.7, ty = Math.round(bh * 0.07), bhh = 140, by = bh - 44 - bhh;
  claimChips(grp(g, { transform: "translate(44 " + ty + ") scale(" + sc + ")", "data-fig": "claim" }), 0, 0, zw / sc, w, null, true);
  txt(g, tr("yourGuess"), bw / 2, by - 26, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  var bwid = Math.min(600, (zw - 40) / 2);
  bbtn(g, "pred:yes", "yes", bw / 2 - 20 - bwid, by, bwid, bhh, tr("predYes"), function () { w.pred = 1; sfx.tick(); }, { kind: "ghost", selected: w.pred === 1, size: "prompt" });
  bbtn(g, "pred:no", "no", bw / 2 + 20, by, bwid, bhh, tr("predNo"), function () { w.pred = 2; sfx.tick(); }, { kind: "ghost", selected: w.pred === 2, size: "prompt" });
}
/* The hunt board: the number is a block of dots; the child groups it in a's, b's and p's by tapping the ÷ cards. A group is a ring of d dots, the dots that
   do not fill a group stay outside it, hollow (the child's own remainder). Colours stay neutral while the step is open: a verdict (rem, tick, cross) is drawn
   only for the number that was Checked. */
function groupShape(d) { var h = 1, i; for (i = 1; i * i <= d; i++) if (d % i === 0) h = i; return [d / h, h]; }   /* 2 -> 2x1, 8 -> 4x2, 9 -> 3x3, 27 -> 9x3, 10 -> 5x2 */
function packDots(n, d, X, Y, W, H) {
  /* a group is gw x gh dots at pitch s plus a 0.3 s ring margin on each side (PD), groups 0.5 s apart (K): everything stays inside X, Y, W, H */
  var sh = groupShape(d), gw = sh[0], gh = sh[1], q = Math.floor(n / d), slots = q + (n % d ? 1 : 0), K = 0.5, PD = 0.3, best = null, c, i;
  for (c = 1; c <= slots; c++) { var rr = Math.ceil(slots / c), ss = Math.min(W / (c * (gw + 2 * PD) + (c - 1) * K), H / (rr * (gh + 2 * PD) + (rr - 1) * K)); if (!best || ss > best.s + 1e-6) best = { s: ss, c: c, r: rr }; }
  var s = Math.min(best.s, 96), cs = (gw + 2 * PD + K) * s, rs = (gh + 2 * PD + K) * s, pts = [], boxes = [];
  var ox = X + (W - (best.c * (gw + 2 * PD) + (best.c - 1) * K) * s) / 2 + PD * s, oy = Y + (H - (best.r * (gh + 2 * PD) + (best.r - 1) * K) * s) / 2 + PD * s;
  for (i = 0; i < n; i++) { var sl = Math.floor(i / d), k = i % d; pts.push([ox + (sl % best.c) * cs + (k % gw + 0.5) * s, oy + Math.floor(sl / best.c) * rs + (Math.floor(k / gw) + 0.5) * s]); }
  for (i = 0; i < q; i++) boxes.push([ox + (i % best.c) * cs, oy + Math.floor(i / best.c) * rs]);
  return { pts: pts, boxes: boxes, s: s, gw: gw, gh: gh, q: q };
}
function groupIcon(g, cx, cy, on) {   /* a little ring of three dots: "tap to group" (filled once the child has grouped by this card) */
  var col = on ? C.accent : "#B8C1CF";
  el("rect", { x: cx - 34, y: cy - 20, width: 68, height: 40, rx: 20, fill: on ? C.accentPale : "#fff", stroke: col, "stroke-width": 3 }, g);
  [-17, 0, 17].forEach(function (dx) { el("circle", { cx: cx + dx, cy: cy, r: 6.5, fill: col }, g); });
}
function huntCards(g, x, y, wTot, w, ds, checked) {   /* [÷a] + [÷b] -> [÷p]: each card is a button that groups the dots; a verdict only after Check */
  var gap = 64, cw = (wTot - 2 * gap) / 3, h = 104, i;
  for (i = 0; i < 3; i++) (function (i) {
    var cx = x + i * (cw + gap), d = ds[i], b = bbtn(g, "grp:" + d, "group in " + d, cx, y, cw, h, null, function () { groupBy(w, d); }, { kind: "ghost", selected: w.split === d });
    txt(b, "÷ " + d, cx + 24, y + 68, { size: "prompt", fill: C.ink });
    var ix = cx + cw - 46, iy = y + 52;
    if (checked) {
      var ok = w.n % d === 0, rt = tr("remW", { r: w.n % d }), tw = measure("÷ " + d, T.prompt) + 24;
      if (cw - tw - 90 >= measure(rt, T.micro)) txt(b, rt, ix - 34, y + 63, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft });
      if (ok) tickMark(b, ix, iy + 2, 24, C.good);
      else el("path", { d: "M" + (ix - 14) + " " + (iy - 14) + " l28 28 M" + (ix + 14) + " " + (iy - 14) + " l-28 28", stroke: C.coralDark, "stroke-width": 7, "stroke-linecap": "round" }, b);
    } else groupIcon(b, cx + cw - 58, iy, !!w.seen[d]);
    if (i < 2) {
      var mx = cx + cw + gap / 2, my = y + 52;
      if (i === 0) { gline(g, [mx - 14, my], [mx + 14, my], C.inkSoft, 6); gline(g, [mx, my - 14], [mx, my + 14], C.inkSoft, 6); }
      else { gline(g, [mx - 16, my], [mx + 16, my], C.inkSoft, 6); el("path", { d: "M" + (mx + 4) + " " + (my - 14) + " L" + (mx + 18) + " " + my + " L" + (mx + 4) + " " + (my + 14), fill: "none", stroke: C.inkSoft, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
    }
  })(i);
}
function drawHunt(g, bw, bh, r, w) {
  var mx = r.hmax || r.max, x0 = 80, x1 = bw - 80, ay = bh - 104, n, ds = [w.a, w.b, w.a * w.b], checked = w.checkedN === w.n;
  GEO = { x0: x0, x1: x1, ay: ay, max: mx, by0: ay - 70, by1: ay + 50 };
  huntCards(g, 44, 30, bw - 88, w, ds, checked);
  /* the number as dots, in tens (5 x 2) until the child groups it */
  var X = 56, Y = 30 + 104 + 24, W = bw - 112, H = ay - 76 - Y, p = w.splitAt ? ease((now() - w.splitAt) / GROUP_MS) : 1;
  var B = packDots(w.n, w.split || 10, X, Y, W, H), A0 = p < 1 ? packDots(w.n, w.prev || 10, X, Y, W, H) : B, s = A0.s + (B.s - A0.s) * p, pad = B.s * 0.3;
  var fg = grp(g, { "data-fig": "dots" }), rg = grp(fg, p < 1 ? { opacity: p.toFixed(2) } : {});
  B.boxes.forEach(function (bx) {
    if (w.split) el("rect", { x: bx[0] - pad, y: bx[1] - pad, width: B.gw * B.s + 2 * pad, height: B.gh * B.s + 2 * pad, rx: Math.min(B.s * 0.6, 26), fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, rg);
    else el("rect", { x: bx[0] - pad, y: bx[1] - pad, width: B.gw * B.s + 2 * pad, height: B.gh * B.s + 2 * pad, rx: B.s * 0.4, fill: "#fff", stroke: C.hair, "stroke-width": 2 }, rg);
  });
  for (n = 0; n < w.n; n++) {
    var a0 = A0.pts[n], b0 = B.pts[n], left = w.split && n >= B.q * w.split;
    el("circle", { cx: a0[0] + (b0[0] - a0[0]) * p, cy: a0[1] + (b0[1] - a0[1]) * p, r: s * 0.33, fill: left ? "#fff" : C.accent, stroke: left ? C.accent : "none", "stroke-width": Math.max(2.5, s * 0.08) }, fg);
  }
  /* the strip 1..mx: small ticks every 5, labels every 10 */
  var sg = grp(g, { "data-fig": "strip" });
  gline(sg, [x0, ay], [x1, ay], "#8B94A5", 6);
  for (n = 0; n <= mx; n += 5) {
    var TX = XofN(n), big = n % 10 === 0;
    gline(sg, [TX, ay], [TX, ay + (big ? 24 : 13)], "#8B94A5", big ? 4 : 3);
    if (big && n > 0) txt(sg, String(n), TX, ay + 66, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  }
  /* the handle goes LAST so nothing sits on top of it */
  var hx = XofN(w.n), hh = grp(g, { "data-drag": "num", "data-own": "1" });
  gline(hh, [hx, ay - 58], [hx, ay - 38], C.purple, 5);
  el("circle", { cx: hx, cy: ay, r: 38, fill: "#fff", stroke: C.purple, "stroke-width": 6 }, hh);
  txt(hh, String(w.n), hx, ay + 11, { size: "micro", anchor: "middle", fill: C.purple });
  el("circle", { cx: hx, cy: ay, r: 52, fill: "transparent" }, hh);
}
function drawStripStep(g, bw, bh, r, w, id) {
  var typed = id.indexOf("type") === 0, kx = bw - 44 - 456, zw = typed ? kx - 30 - 44 : bw - 88, x0 = 66, x1 = 44 + zw - 22, v = V(r, w);
  var cy0 = bh - 30 - 104, ay = Math.round(150 + (cy0 - 150) * 0.5), p = sweepP(w), rail = ay - 56;
  GEO = { x0: x0, x1: x1, ay: ay, max: r.max, by0: 0, by1: 0 };
  claimChips(g, 44, 36, zw, w, null, false);
  stripBase(g, x0, x1, ay, r.max);
  if (w.sw && !w.swept) { var sx = x0 + p * (x1 - x0); el("rect", { x: x0, y: ay - 5, width: sx - x0, height: 10, rx: 5, fill: C.accentLight, opacity: 0.55 }, g); gline(g, [sx, rail - 26], [sx, ay + 16], C.accent, 6); }
  if (w.sw) ceDots(g, x0, x1, rail, v.a, v.b, r.max, w.swept ? r.max : Math.floor(p * r.max));
  var k = ceList(v.a, v.b, r.max).length, shown = w.swept ? k : ceList(v.a, v.b, Math.floor(p * r.max)).length;
  if (id === "sweep") {
    bbtn(g, "sweep", "sweep", 44, cy0, 330, 104, tr("sweepW"), function () { startSweep(); }, { kind: "primary", size: "prompt", disabled: !!w.sw });
    if (w.sw && !r.hideCount) txt(g, tr("foundW", { k: shown }), 44 + 330 + 30, cy0 + 66, { size: "prompt", fill: C.ink });
  } else {
    el("circle", { cx: 58, cy: cy0 + 24, r: 11, fill: C.coral }, g);
    txt(g, tr("legendCE", { p: v.p }), 82, cy0 + 35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: zw - 60 });
    if (w.swept && !r.hideCount) txt(g, tr("foundW", { k: k }), 44, cy0 + 84, { size: "label", fill: C.ink });
    keypad(g, kx, bh, w);
  }
}
function drawPair(g, bw, bh, r, w) {
  var v = V(r, w), y2 = Math.max(200, Math.round(bh * 0.45));
  claimChips(g, 44, 36, bw - 88, w, null, false);
  stepper(g, "a", 44, y2, 360, 104, String(w.a), function () { w.a = clampN(w.a - 1, 1, 12); w.touched = true; sfx.tick(); }, function () { w.a = clampN(w.a + 1, 1, 12); w.touched = true; sfx.tick(); }, { minusOff: w.a <= 1, plusOff: w.a >= 12 });
  txt(g, "×", 44 + 360 + 30, y2 + 70, { size: "xl", anchor: "middle", fill: C.inkSoft });
  stepper(g, "b", 44 + 360 + 60, y2, 360, 104, String(w.b), function () { w.b = clampN(w.b - 1, 1, 12); w.touched = true; sfx.tick(); }, function () { w.b = clampN(w.b + 1, 1, 12); w.touched = true; sfx.tick(); }, { minusOff: w.b <= 1, plusOff: w.b >= 12 });
  txt(g, "=", 44 + 360 + 60 + 360 + 30, y2 + 70, { size: "xl", anchor: "middle", fill: C.inkSoft });
  pill2(g, 44 + 360 + 60 + 360 + 60, y2, 220, 104, String(v.p), { size: "xl", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
  txt(g, "a", 44 + 180, y2 - 14, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  txt(g, "b", 44 + 360 + 60 + 180, y2 - 14, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
}
function pairLabel(a, b) { return tr("andW", { a: a, b: b }); }
function drawOrder(g, bw, bh, r, w) {
  var tw = (bw - 88 - 3 * 24) / 4, th = 130, oy = Math.max(0, Math.floor((bh - 400) / 2)), ty = 34 + oy, sy = ty + th + 96, i;
  r.pairs.forEach(function (pr, k) {
    var x = 44 + k * (tw + 24), at = w.order.indexOf(k), picked = at >= 0;
    var b = bbtn(g, "pair:" + k, pairLabel(pr[0], pr[1]), x, ty, tw, th, null, function () { if (w.order.indexOf(k) < 0) { w.order.push(k); sfx.pop(); } }, { kind: "ghost", selected: picked, dim: false, disabled: picked });
    txt(b, pairLabel(pr[0], pr[1]), x + tw / 2, ty + th / 2 + 12, { size: "prompt", anchor: "middle", fill: picked ? C.accentDark : C.ink, maxw: tw - 24, sizes: ["prompt", "label", "micro"] });
    if (w.showH) txt(b, tr("hcfW") + " " + gcd(pr[0], pr[1]), x + tw / 2, ty + th - 14, { size: "micro", anchor: "middle", weight: REG, fill: C.goodDark });
  });
  var sw = (bw - 88 - 320 - 3 * 14) / 4;
  txt(g, tr("smallestW"), 44, sy - 22, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, tr("biggestW"), 44 + 4 * sw + 3 * 14, sy - 22, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft });
  gline(g, [44 + measure(tr("smallestW"), T.micro, REG) + 24, sy - 32], [44 + 4 * sw + 3 * 14 - measure(tr("biggestW"), T.micro, REG) - 24, sy - 32], "#B8C1CF", 4);
  for (i = 0; i < 4; i++) {
    var sx = 44 + i * (sw + 14), k = w.order[i], has = k != null;
    el("rect", { x: sx, y: sy, width: sw, height: 104, rx: 22, fill: has ? C.accentPale : "#fff", stroke: has ? C.accent : C.hair, "stroke-width": 4, "stroke-dasharray": has ? null : "10 9" }, g);
    el("circle", { cx: sx + 30, cy: sy + 30, r: 20, fill: has ? C.accent : "#B8C1CF" }, g);
    txt(g, String(i + 1), sx + 30, sy + 41, { size: "micro", anchor: "middle", fill: "#fff" });
    if (has) txt(g, pairLabel(r.pairs[k][0], r.pairs[k][1]), sx + sw / 2 + 12, sy + 70, { size: "label", anchor: "middle", fill: C.ink, maxw: sw - 70, sizes: ["label", "micro"] });
  }
  bbtn(g, "undo", "undo", bw - 44 - 320, sy, 320, 104, tr("undo"), function () { w.order.pop(); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: !w.order.length });
}
function drawCombine(g, bw, bh, r, w) {
  var tw = (bw - 88 - 4 * 16) / 5, th = clampN(bh - 200, 170, 240), ty = Math.max(34, Math.round((bh - th) / 2) - 24);
  r.combo.forEach(function (pr, k) {
    var x = 44 + k * (tw + 16), on = w.sel.indexOf(k) >= 0, show = w.showH;
    var good = show && gcd(pr[0], pr[1]) === 1;
    var b = bbtn(g, "cp:" + k, pairLabel(pr[0], pr[1]), x, ty, tw, th, null, function () { var i = w.sel.indexOf(k); if (i >= 0) w.sel.splice(i, 1); else w.sel.push(k); sfx.tick(); }, { kind: good ? "good" : "ghost", selected: on && !good, dim: false });
    txt(b, pairLabel(pr[0], pr[1]), x + tw / 2, ty + th / 2 - 2, { size: "prompt", anchor: "middle", fill: on ? C.accentDark : C.ink, maxw: tw - 24, sizes: ["prompt", "label", "micro"] });
    txt(b, "→ " + pr[0] * pr[1], x + tw / 2, ty + th / 2 + 56, { size: "label", anchor: "middle", weight: REG, fill: C.inkSoft });
    if (on) { el("circle", { cx: x + tw - 30, cy: ty + 30, r: 20, fill: C.accent }, b); tickMark(b, x + tw - 30, ty + 32, 16, "#fff"); }
    if (show) txt(b, tr("hcfW") + " " + gcd(pr[0], pr[1]), x + tw / 2, ty + th + 44, { size: "micro", anchor: "middle", weight: REG, fill: C.goodDark });
  });
}
function drawPick(g, bw, bh, r, w, id) {
  var v = r.a ? V(r, w) : null, x = 44, zw = bw - 88, i;
  if (id === "pickW") {
    var n = w.found || ceSmall(v.a, v.b), pn = primeF(n), pp = primeF(v.p), ghosts = [];
    claimChips(grp(g, { "data-fig": "verdicts" }), x, 36, zw, w, n, false);
    var bs = 1.35, y1 = Math.max(206, Math.round(206 + (bh - 206 - 198 * bs - 40) / 2)), bg = grp(g, { "data-fig": "blocks", transform: "translate(" + x + " " + y1 + ") scale(" + bs + ")" });   /* the blocks, scaled up to fill the board */
    txt(g, tr("blocksW"), x, y1 - 22, { size: "micro", weight: REG, fill: C.inkSoft });
    var seen = {}; pp.forEach(function (q) { if (!seen[q]) { seen[q] = 1; for (i = cntOf(pn, q); i < cntOf(pp, q); i++) ghosts.push(q); } });
    blocksRow(bg, 0, 0, pn, ghosts, n + " =");
    blocksRow(bg, 0, 120, pp, [], v.p + " =");
  } else if (id === "pickDiv") {
    var hiN = Math.max(v.a, v.b), loN = Math.min(v.a, v.b), x0 = 130, x1 = bw - 60, mx = r.max, ry = Math.round(bh * 0.16), ry2 = Math.round(bh * 0.46), m;
    g = grp(g, { "data-fig": "strips" });   /* the two strips, spread over the board's height */
    gline(g, [x0, ry + 36], [x1, ry + 36], "#B8C1CF", 4); gline(g, [x0, ry2 + 36], [x1, ry2 + 36], "#B8C1CF", 4);
    pill2(g, 44, ry - 6, 76, 60, "÷" + loN, { size: "micro", fill: C.accentPale, stroke: C.accent, ink: C.accentDark });
    pill2(g, 44, ry2 - 6, 76, 60, "÷" + hiN, { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    for (m = loN; m <= mx; m += loN) { var X = x0 + m / mx * (x1 - x0), both = m % hiN === 0; gline(g, [X, ry + 36 - (both ? 34 : 24)], [X, ry + 36], both ? C.good : C.accent, both ? 7 : 4); }
    for (m = hiN; m <= mx; m += hiN) { var X2 = x0 + m / mx * (x1 - x0); gline(g, [X2, ry2 + 36 - 34], [X2, ry2 + 36], C.good, 7); if (m % loN === 0) gline(g, [X2, ry + 36 + 4], [X2, ry2 + 2], "#A9D4B2", 3, "3 8"); }
    stripBase(g, x0, x1, Math.round(bh * 0.74), mx);
  } else if (id === "pickNone") {
    var pw = (zw - 24) / 2, ph = bh - 80;
    [[r.sa, r.sb, "pairA"], [r.a, r.b, "pairB"]].forEach(function (pr, k) {
      var px = x + k * (pw + 24), q = vv(pr[0], pr[1], r.max), cnt = ceList(q.a, q.b, r.max).length, col = cnt ? C.coralDark : C.goodDark, pale = cnt ? "#FCE4DF" : C.goodPale, bd = cnt ? C.coral : C.good;
      el("rect", { x: px, y: 40, width: pw, height: ph, rx: 26, fill: "#fff", stroke: bd, "stroke-width": 4 }, g);
      txt(g, pairLabel(q.a, q.b) + " → " + q.p, px + pw / 2, 40 + 62, { size: "label", anchor: "middle", fill: C.ink, maxw: pw - 30, sizes: ["label", "micro"] });
      txt(g, cnt ? tr("foundW", { k: cnt }) : tr("noneW"), px + pw / 2, 40 + 122, { size: "prompt", anchor: "middle", fill: col, maxw: pw - 30, sizes: ["prompt", "label", "micro"] });
      txt(g, tr("upTo", { m: r.max }), px + pw / 2, 40 + 166, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
      badge(g, px + pw / 2, 40 + 270, 62, q.h, col, pale);
      txt(g, tr("hcfW"), px + pw / 2, 40 + 270 + 62 + 44, { size: "label", anchor: "middle", fill: C.ink });
    });
  } else if (id === "pickRule") {
    var A = r.rule[0], B = r.rule[1], q2 = vv(A, B, r.max), k2 = ceList(A, B, r.max).length, bx = 60;
    [A, B].forEach(function (nn, k) {
      var cx = bx + k * 230;
      el("rect", { x: cx, y: 40, width: 190, height: 176, rx: 24, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
      txt(g, String(nn), cx + 95, 40 + 80, { size: "display", anchor: "middle", fill: C.accentDark });
      txt(g, tr(nn % 2 ? "oddW" : "evenW"), cx + 95, 40 + 152, { size: "label", anchor: "middle", fill: C.inkSoft });
    });
    txt(g, "→ " + q2.p, bx + 2 * 230 + 20, 40 + 110, { size: "xl", fill: C.warmDark });
    txt(g, k2 ? tr("foundW", { k: k2 }) : tr("noneW"), bx, 300, { size: "prompt", fill: k2 ? C.coralDark : C.goodDark });
    txt(g, tr("upTo", { m: r.max }), bx, 346, { size: "micro", weight: REG, fill: C.inkSoft });
    badge(g, bw - 60 - 70, 150, 62, q2.h, C.goodDark, C.goodPale);
    txt(g, tr("hcfW"), bw - 60 - 70, 150 + 62 + 44, { size: "label", anchor: "middle", fill: C.ink });
  }
}

function pickData(r, id) {
  var w = S.w, v = r.a ? V(r, w) : null;
  if (id === "pickW") { var n = w.found || ceSmall(v.a, v.b), k = cntOf(primeF(n), 2); return { opts: [String(k + 1), String(k), String(Math.max(0, k - 1))], ans: String(k), k: k, m: cntOf(primeF(v.p), 2) }; }
  if (id === "pickDiv") { var hi = Math.max(v.a, v.b), lo = Math.min(v.a, v.b); return { opts: [tr("oTestN", { n: v.p }), tr("oTestN", { n: lo }), tr("oTestN", { n: hi })], ans: tr("oTestN", { n: hi }) }; }
  if (id === "pickNone") return { opts: [tr("oHcf"), tr("oSizeP", { p: r.a * r.b }), tr("oLen")], ans: tr("oHcf") };
  return { opts: [tr("oRuleHolds"), tr("oRuleFails"), tr("oNoComb")], ans: tr("oRuleFails") };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    R.guideSeen.steps = 1;   /* the non-hunt rounds' card opens only from the i button */
    return { a: r.sa || r.a || 0, b: r.sb || r.b || 0, n: r.n0 || 1, touched: false, found: 0, pred: 0, sw: 0, swept: false, typed: "", order: [], sel: [], showH: false, drag: false,
      split: 0, prev: 0, splitAt: 0, seen: {}, checkedN: 0 };
  },
  task: function (r, id, w) {
    var v = id === "pickW" || id === "pickDiv" ? V(r, w) : tgt(r);
    if (id === "predict") return tr("tPredict", v);
    if (id === "hunt") return tr("tHunt", v);
    if (id === "sweep") return tr("tSweep", v);
    if (id === "typeSmall") return tr("tSmall", v);
    if (id === "typeCount") return tr("tCount", v);
    if (id === "typeHcf") return tr("tHcf", v);
    if (id === "setpair") return tr("tPair", v);
    if (id === "order") return tr("tOrder");
    if (id === "combine") return tr("tCombine");
    if (id === "pickW") return tr("tW", v);
    if (id === "pickDiv") return tr("tDiv", v);
    if (id === "pickNone") return tr("tNone", v);
    return tr("tRule", { a: r.rule[0], b: r.rule[1] });
  },
  say: function (r, id) {
    if (id === "hunt") return tr("sayHunt", tgt(r));
    return tr(id === "predict" ? "sayPredict" : id === "sweep" ? "saySweep" : id.indexOf("type") === 0 ? "sayType" : id === "setpair" ? "sayPair" : id === "order" ? "sayOrder" : id === "combine" ? "sayCombine" : "sayPick");
  },
  ready: function (r, id, w) {
    if (id === "predict") return w.pred > 0;
    if (id === "hunt") { var vh = V(r, w); return !!(w.seen[vh.a] && w.seen[vh.b] && w.seen[vh.p]) && w.checkedN !== w.n; }   /* the child groups the number by all three before Check; a Checked number is not checked twice */
    if (id === "setpair") return w.touched;
    if (id === "sweep") return !!w.swept;
    if (id.indexOf("type") === 0) return w.typed.length > 0;
    if (id === "order") return w.order.length === r.pairs.length;
    if (id === "combine") return w.sel.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "predict") { if (w.pred === 2) return null; w.pred = 0; return { kind: "pred" }; }   /* "Yes, it must" is wrong: 2 and 4 share a factor; the pick is cleared so one tap cannot burn both tries */
    if (id === "hunt") {
      var v = V(r, w); w.checkedN = w.n;   /* from now on the cards show THIS number's verdicts (until the number moves) */
      if (w.n % v.a) return { kind: "A", n: w.n };
      if (w.n % v.b) return { kind: "B", n: w.n };
      if (w.n % v.p === 0) return { kind: "P", n: w.n };
      w.found = w.n; return null;
    }
    if (id.indexOf("type") === 0) {
      var x = +w.typed, t = truthNum(r, id), q = tgt(r);
      if (x === t) return null;
      return { kind: id === "typeSmall" ? (isCE(x, q.a, q.b) ? "big" : "not") : "x", x: x };
    }
    if (id === "setpair") return w.a === r.a && w.b === r.b ? null : { kind: "pair" };
    if (id === "order") return w.order.join() === orderKey(r).join() ? null : { kind: "order" };
    if (id === "combine") return sameSet(w.sel, comboKey(r)) ? null : { kind: "combo" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "predict") w.pred = 2;
    if (id === "hunt") { var v = V(r, w); w.n = ceSmall(v.a, v.b); w.found = w.n; w.touched = true; w.checkedN = w.n; w.seen = {}; w.split = 0; w.splitAt = 0; }
    if (id.indexOf("type") === 0) w.typed = String(truthNum(r, id));
    if (id === "setpair") { w.a = r.a; w.b = r.b; w.touched = true; }
    if (id === "order") { w.order = orderKey(r); w.showH = true; }
    if (id === "combine") { w.sel = comboKey(r); w.showH = true; }
  },
  pick: function (r, id) { var p = pickData(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return r.pairs ? tr("wk4") : tr("wk3", { a: r.a, b: r.b, h: gcd(r.a, r.b) }); },
  msg: function (r, id, kind, j) {
    var w = S.w, v = V(r, w), t = tgt(r);
    if (id === "predict") return kind === "right" ? tr("rPred") : kind === "ans" ? tr("ansPred") : tr("mPred", t);
    if (id === "hunt") {
      if (kind === "right") return tr("rHunt", { n: w.n, a: v.a, b: v.b, p: v.p });
      if (kind === "ans") return tr("ansHunt", { n: w.n, a: v.a, b: v.b, p: v.p });
      return tr(j.kind === "A" ? "mHuntA" : j.kind === "B" ? "mHuntB" : "mHuntP", { n: j.n, a: v.a, b: v.b, p: v.p });
    }
    if (id === "sweep") return tr("rSweepOk");
    if (id.indexOf("type") === 0) {
      var tv = truthNum(r, id);
      if (kind === "ans") return tr("ansNum", { v: tv });
      if (kind === "right") return id === "typeSmall" ? tr("rSmall", { v: tv }) : id === "typeCount" ? tr("rCount", { v: tv, m: r.max }) : tr("rHcfNum", { a: t.a, b: t.b, v: tv });
      return id === "typeSmall" ? tr(j.kind === "big" ? "mSmallBig" : "mSmallNot", { x: j.x }) : id === "typeCount" ? tr("mCount") : tr("mHcf");
    }
    if (id === "setpair") return kind === "right" ? tr("rPair", t) : kind === "ans" ? tr("ansPair", t) : tr("mPair", t);
    if (id === "order") return tr(kind === "right" ? "rOrder" : kind === "ans" ? "ansOrder" : "mOrder");
    if (id === "combine") return tr(kind === "right" ? "rCombine" : kind === "ans" ? "ansCombine" : "mCombine");
    if (kind === "ans") return tr("ansPick");
    if (kind === "miss") return tr("missPick");
    var pd = pickData(r, id);
    if (id === "pickW") return tr("rPickW", { k: pd.k, m: pd.m, p: v.p });
    if (id === "pickDiv") return tr("rPickDiv");
    if (id === "pickNone") return tr("rPickNone");
    return tr("rPickRule", { a: r.rule[0], b: r.rule[1] });
  },
  hints: function (r, id, w) {
    var v = V(r, w), t = tgt(r), f = function (n) { return facsOf(n).join(", "); };
    if (id === "predict") return [tr("hPred1", v), tr("hPred2", v), tr("hPred3", v)];
    if (id === "hunt") return [tr("hHunt1"), tr("hHunt2", v), tr("hHunt3", v)];
    if (id === "sweep") return [tr("hSweep1"), tr("hSweep2", v), tr("hSweep3", v)];
    if (id === "typeSmall") return [tr("hSmall1", t), tr("hSmall2"), tr("hSmall3", t)];
    if (id === "typeCount") return [tr("hCount1"), tr("hCount2", t), tr("hCount3", { m: r.max, l: t.l, p: t.p, x: Math.floor(r.max / t.l), y: Math.floor(r.max / t.p) })];
    if (id === "typeHcf") return [tr("hHcf1", { a: t.a, f: f(t.a) }), tr("hHcf2", { b: t.b, f: f(t.b) }), tr("hHcf3", { f: facsOf(t.a).filter(function (d) { return t.b % d === 0; }).join(", ") })];
    if (id === "setpair") return [tr("hPair1"), tr("hPair2", t), tr("hPair3", t)];
    if (id === "order") { var k0 = r.pairs[orderKey(r)[0]]; return [tr("hOrder1"), tr("hOrder2"), tr("hOrder3", { a: k0[0], b: k0[1] })]; }
    if (id === "combine") return [tr("hComb1"), tr("hComb2"), tr("hComb3")];
    if (id === "pickW") { var pd = pickData(r, id); return [tr("hW1"), tr("hW2", v), tr("hW3", { k: pd.k, m: pd.m, p: v.p })]; }
    if (id === "pickDiv") return [tr("hDiv1", { a: Math.min(v.a, v.b), b: Math.max(v.a, v.b) }), tr("hDiv2", { a: Math.min(v.a, v.b) }), tr("hDiv3", { b: Math.max(v.a, v.b) })];
    if (id === "pickNone") return [tr("hNone1"), tr("hNone2"), tr("hNone3")];
    return [tr("hRule1", { a: r.rule[0], b: r.rule[1] }), tr("hRule2", { a: r.rule[0], b: r.rule[1] }), tr("hRule3")];
  },
  working: function (r) {
    if (r.pairs) return [tr("wk4")];
    var t = tgt(r); return [tr("wk1", t), tr(t.l < t.p ? "wk2a" : "wk2b", t), tr("wk3", t)];
  },
  snap: function (r, w, id) {
    var o = { divisorA: w.a, divisorB: w.b, claimProduct: w.a * w.b, pairsOrdered: w.order.length, pairsTicked: w.sel.length, guess: w.pred, swept: !!w.swept, typed: w.typed };
    if (id === "hunt") { o.number = w.n; o.groupedBy = w.split; o.groupingsMade = Object.keys(w.seen).length; if (w.checkedN === w.n) o.verdicts = [w.n % w.a === 0, w.n % w.b === 0, w.n % (w.a * w.b) === 0]; }   /* verdicts only for a Checked number */
    return o;
  },
  solve: function (r, id, w) {
    if (id === "predict") w.pred = 2;
    else if (id === "hunt") { var v = V(r, w); setN(w, ceSmall(v.a, v.b)); w.seen[v.a] = w.seen[v.b] = w.seen[v.p] = 1; }
    else if (id === "sweep") { w.sw = 1; w.swept = true; }
    else if (id.indexOf("type") === 0) w.typed = String(truthNum(r, id));
    else if (id === "setpair") { w.a = r.a; w.b = r.b; w.touched = true; }
    else if (id === "order") w.order = orderKey(r);
    else if (id === "combine") w.sel = comboKey(r);
  },
  wrong: function (r, id, w) {
    if (id === "predict") w.pred = 1;
    else if (id === "hunt") { var v = V(r, w); setN(w, w.checkedN === v.p ? 2 * v.p : v.p); w.seen[v.a] = w.seen[v.b] = w.seen[v.p] = 1; }   /* a second wrong is a different number (a Checked one cannot be Checked again) */
    else if (id.indexOf("type") === 0) w.typed = String(truthNum(r, id) + 1);
    else if (id === "setpair") { w.a = r.a === 12 ? 11 : r.a + 1; w.touched = true; }
    else if (id === "order") w.order = orderKey(r).slice().reverse();
    else if (id === "combine") w.sel = [0];
  },
  guideKey: function (r) { return r.steps.indexOf("hunt") >= 0 ? "hunt" : "steps"; },   /* the hunt card opens the first time; "steps" only from the i button */
  guide: function (r) {
    if (r.steps.indexOf("hunt") < 0) return [{ pic: "b1", t: tr("gB1") }, { pic: "b2", t: tr("gB2") }, { pic: "b3", t: tr("gB3") }];
    return [{ pic: "h1", t: tr("gH1") }, { pic: "h2", t: tr("gH2") }, { pic: "h3", t: tr("gH3") }];
  },
  guideArt: function (g, pic, cx, cy) {
    function ring(x, y, k, hollow) { el("rect", { x: x - 6, y: y - 16, width: k * 26 + 6, height: 32, rx: 16, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g); for (var i = 0; i < k; i++) el("circle", { cx: x + 10 + i * 26, cy: y, r: 9, fill: C.accent }, g); }
    function arrow(x) { el("path", { d: "M" + (x - 20) + " " + cy + " h36 m-13 -13 l13 13 l-13 13", fill: "none", stroke: C.inkSoft, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
    if (pic === "b1") { el("rect", { x: cx - 120, y: cy - 34, width: 240, height: 68, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); gline(g, [cx - 96, cy - 8], [cx + 80, cy - 8], C.inkSoft, 6); gline(g, [cx - 96, cy + 12], [cx + 30, cy + 12], C.inkSoft, 6); }
    else if (pic === "b2") { gline(g, [cx - 150, cy + 10], [cx + 150, cy + 10], "#8B94A5", 5); [-90, -10, 70].forEach(function (dx) { el("circle", { cx: cx + dx, cy: cy - 14, r: 11, fill: C.coral, stroke: "#fff", "stroke-width": 3 }, g); }); }
    else if (pic === "b3") {
      el("rect", { x: cx - 130, y: cy - 28, width: 140, height: 56, rx: 28, fill: "url(#gAccent)" }, g); txt(g, tr("check"), cx - 60, cy + 10, { size: "micro", anchor: "middle", fill: "#fff", maxw: 126 });
      el("circle", { cx: cx + 80, cy: cy, r: 30, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); txt(g, "?", cx + 80, cy + 12, { size: "prompt", anchor: "middle", fill: C.accent });
    } else if (pic === "h1") {
      gline(g, [cx - 150, cy + 10], [cx + 150, cy + 10], "#8B94A5", 5);
      for (var t = -150; t <= 150; t += 30) gline(g, [cx + t, cy + 10], [cx + t, cy + 22], "#8B94A5", 3);
      el("path", { d: "M" + (cx - 90) + " " + (cy - 34) + " h180 M" + (cx - 90) + " " + (cy - 34) + " l12 -10 M" + (cx - 90) + " " + (cy - 34) + " l12 10 M" + (cx + 90) + " " + (cy - 34) + " l-12 -10 M" + (cx + 90) + " " + (cy - 34) + " l-12 10", fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-linecap": "round" }, g);
      el("circle", { cx: cx, cy: cy + 10, r: 24, fill: "#fff", stroke: C.purple, "stroke-width": 5 }, g);
    } else if (pic === "h2") {
      el("rect", { x: cx - 160, y: cy - 30, width: 96, height: 60, rx: 14, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
      txt(g, "÷ 3", cx - 112, cy + 11, { size: "micro", anchor: "middle", fill: C.ink });
      arrow(cx - 26); ring(cx + 20, cy - 22, 3); ring(cx + 20, cy + 22, 3);
    } else {
      ring(cx - 150, cy, 3);
      el("circle", { cx: cx - 52, cy: cy, r: 9, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
      el("circle", { cx: cx - 52, cy: cy, r: 20, fill: "none", stroke: C.warm, "stroke-width": 3, "stroke-dasharray": "6 5" }, g);
      arrow(cx + 4);
      el("rect", { x: cx + 36, y: cy - 28, width: 124, height: 56, rx: 28, fill: "url(#gAccent)" }, g);
      txt(g, tr("check"), cx + 98, cy + 10, { size: "micro", anchor: "middle", fill: "#fff", maxw: 112 });
    }
  },
  secrets: function (r, id, w) {   /* what must not be on screen before Check (the leak scan) */
    if (id === "predict") return [];
    if (id === "hunt") return w.checkedN === w.n ? [] : [w.a, w.b, w.a * w.b].map(function (d) { return tr("remW", { r: w.n % d }); });
    var t = ENG.truth(r), o = [t], k = t.lastIndexOf("="); if (k >= 0 && k < t.length - 1) o.push(t.slice(k + 1).trim()); return o;
  },
  selfcheck: function () {   /* every stored answer re-derived by a second route */
    var bad = [];
    function brute(a, b, m) { var o = [], n; for (n = 1; n <= m; n++) if (n % a === 0 && n % b === 0 && n % (a * b)) o.push(n); return o; }
    function cnt(a, b, m) { return Math.floor(m / lcm(a, b)) - Math.floor(m / (a * b)); }   /* multiples of the LCM minus multiples of the product */
    RR.forEach(function (r, i) {
      var R = "round " + (i + 1) + ": ";
      if (r.a) {
        if (ceList(r.a, r.b, r.max).length !== cnt(r.a, r.b, r.max)) bad.push(R + "counterexample count");
        var bl = brute(r.a, r.b, r.a * r.b); if (ceSmall(r.a, r.b) !== (bl[0] || 0)) bad.push(R + "smallest counterexample");
      }
      if (r.steps.indexOf("hunt") >= 0) {
        var hm = r.hmax || r.max, hl = brute(r.a, r.b, hm), ds = [r.a, r.b, r.a * r.b];
        if (!hl.length) bad.push(R + "no counterexample on the hunt strip");
        if (isCE(r.n0 || 1, r.a, r.b)) bad.push(R + "the hunt opens on an answer");
        if (ds[0] === ds[1] || ds[1] === ds[2]) bad.push(R + "two ÷ cards are the same");
        if (r.steps.indexOf("pickW") >= 0) hl.forEach(function (n) { var k = cntOf(primeF(n), 2), m = cntOf(primeF(r.a * r.b), 2); if (k >= m || k < 1) bad.push(R + "pickW twos for " + n); });
      }
      if (r.steps.indexOf("pickDiv") >= 0 && Math.max(r.a, r.b) % Math.min(r.a, r.b)) bad.push(R + "pickDiv needs one divisor to divide the other");
      if (r.steps.indexOf("pickNone") >= 0 && (brute(r.a, r.b, r.max).length || !brute(r.sa, r.sb, r.max).length || gcd(r.a, r.b) !== 1)) bad.push(R + "pickNone pair");
      if (r.steps.indexOf("typeSmall") >= 0 && truthNum(r, "typeSmall") !== brute(r.a, r.b, r.max)[0]) bad.push(R + "typeSmall");
      if (r.steps.indexOf("typeCount") >= 0 && truthNum(r, "typeCount") !== brute(r.a, r.b, r.max).length) bad.push(R + "typeCount");
      if (r.steps.indexOf("typeHcf") >= 0) { var h = 1, d; for (d = 1; d <= r.a; d++) if (r.a % d === 0 && r.b % d === 0) h = d; if (truthNum(r, "typeHcf") !== h) bad.push(R + "typeHcf"); }
      if (r.pairs) {
        var hs = orderKey(r).map(function (k) { return gcd(r.pairs[k][0], r.pairs[k][1]); }); for (var j = 1; j < hs.length; j++) if (hs[j] <= hs[j - 1]) bad.push(R + "order HCFs not distinct");
        var cb = []; r.combo.forEach(function (pr, k) { if (!brute(pr[0], pr[1], 2 * pr[0] * pr[1]).length) cb.push(k); }); if (!sameSet(cb, comboKey(r))) bad.push(R + "combine key");
        if (!(r.rule[0] % 2 && r.rule[1] % 2 && !brute(r.rule[0], r.rule[1], r.max).length)) bad.push(R + "pickRule pair must be two odd divisors that combine");
      }
    });
    if (ceList(2, 4, 200).length !== 25) bad.push("plan: 25 counterexamples for 2 and 4 up to 200");
    return bad;
  },
  introArt: function (g, x, y, w, h) { claimChips(g, x + 30, y + h / 2 - 52, w - 60, { a: 2, b: 4 }, null, true); },
  pointer: function (kind, x, y, name) {
    var w = S.w, id = stepId(); if (id !== "hunt") return;
    var inBand = y > GEO.by0 && y < GEO.by1 && x > GEO.x0 - 36 && x < GEO.x1 + 36;
    if (kind === "down" && (name === "num" || inBand)) { w.drag = true; setN(w, nOfX(x)); }
    else if (kind === "move" && w.drag) setN(w, nOfX(x));
    else if ((kind === "up" || kind === "cancel") && w.drag) w.drag = false;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (id === "predict") drawPredict(g, bw, bh, r, w);
    else if (id === "hunt") drawHunt(g, bw, bh, r, w);
    else if (id === "sweep" || id.indexOf("type") === 0) drawStripStep(g, bw, bh, r, w, id);
    else if (id === "setpair") drawPair(g, bw, bh, r, w);
    else if (id === "order") drawOrder(g, bw, bh, r, w);
    else if (id === "combine") drawCombine(g, bw, bh, r, w);
    else drawPick(g, bw, bh, r, w, id);
  },
  onStep: function (r, id, w) { w.typed = ""; w.touched = false; w.drag = false; },
  geo: function () { return { x0: GEO.x0, x1: GEO.x1, ay: GEO.ay, max: GEO.max, n: S.w.n, a: S.w.a, b: S.w.b }; },
  pillKeys: {
    sayPredict: 0, sayHunt: { a: 12, b: 12, p: 144 }, saySweep: 0, sayType: 0, sayPair: 0, sayOrder: 0, sayCombine: 0, sayPick: 0, mWait: 0, mDigits: 0,
    rPred: 0, mPred: { b: 12, p: 144 }, ansPred: 0, rHunt: { n: 144, a: 12, b: 12, p: 144 }, mHuntA: { n: 100, a: 12 }, mHuntB: { n: 100, b: 12 }, mHuntP: { n: 100, p: 144 }, ansHunt: { n: 100, a: 12, b: 12, p: 144 },
    rSweepN: { k: 25, m: 240 }, rSweep0: { m: 240 }, rSweepH: 0, rSweepOk: 0, rSmall: { v: 144 }, mSmallNot: { x: 999 }, mSmallBig: { x: 999 },
    rCount: { v: 25, m: 240 }, mCount: 0, rHcfNum: { a: 12, b: 12, v: 12 }, mHcf: 0, ansNum: { v: 144 },
    rPair: { a: 12, b: 12, p: 144 }, mPair: { a: 12, b: 12 }, ansPair: { a: 12, b: 12 }, rOrder: 0, mOrder: 0, ansOrder: 0, rCombine: 0, mCombine: 0, ansCombine: 0,
    rPickW: { k: 2, m: 3, p: 8 }, rPickDiv: 0, rPickNone: 0, rPickRule: { a: 5, b: 7 }, missPick: 0, ansPick: 0,
    hPred1: { a: 12, b: 12 }, hPred2: { p: 144 }, hPred3: { l: 144, a: 12, b: 12, p: 144 }, hHunt1: 0, hHunt2: { a: 12, b: 12, p: 144 }, hHunt3: { l: 144, a: 12, b: 12 }, hSweep1: 0, hSweep2: { a: 12, b: 12, p: 144 }, hSweep3: { m: 240 },
    hSmall1: { p: 144 }, hSmall2: 0, hSmall3: { a: 12, b: 12, l: 144, p: 144 }, hCount1: 0, hCount2: { l: 144, p: 144 }, hCount3: { m: 240, x: 10, l: 24, y: 2, p: 96 },
    hHcf1: { a: 12, f: "1, 2, 3, 4, 6, 12" }, hHcf2: { b: 12, f: "1, 2, 3, 4, 6, 12" }, hHcf3: { f: "1, 2, 3, 4, 6, 12" }, hPair1: 0, hPair2: { a: 12, b: 12 }, hPair3: { a: 12, b: 12 },
    hOrder1: 0, hOrder2: 0, hOrder3: { a: 12, b: 12 }, hComb1: 0, hComb2: 0, hComb3: 0, hW1: 0, hW2: { p: 144 }, hW3: { k: 2, p: 144, m: 3 },
    hDiv1: { a: 12, b: 12 }, hDiv2: { a: 12 }, hDiv3: { b: 12 }, hNone1: 0, hNone2: 0, hNone3: 0, hRule1: { a: 5, b: 7 }, hRule2: { a: 5, b: 7 }, hRule3: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "combined_divisibility_trap" });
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
