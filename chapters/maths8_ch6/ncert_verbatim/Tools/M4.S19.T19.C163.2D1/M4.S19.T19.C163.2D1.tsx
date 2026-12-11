// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch6_viral_newtools/class8_ch6_four_rectangles_square.html ("Four Rectangles Square", M4.S19.T19.C163.2D1; the HTML's own id was class8_ch6_four_rectangles_square).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S19.T19.C163.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Four Rectangles Square board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Four Rectangles Square"></svg>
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
/* Four Rectangles Square · M4.S19.T19.C163.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 6 We Distribute, Yet Things Multiply.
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
var TOOL_ID = "M4.S19.T19.C163.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch6:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Four Rectangles Square
// KEY: four_rectangles_square
// PICS: hero_fourrect

/* NCERT Class 8 ch 6: four equal m by n rectangles are turned round a small square to make a big square of side m + n.
   The small square has area (m + n)^2 - 4mn (taking the rectangles away) and area (n - m)^2 (reading its side): the same number, so the expressions are equal.
   Learning object: the PINWHEEL. Two sliders set m and n (n is never less than m); two read-out cards give the area two ways; a keypad takes typed answers. */
Object.assign(STR, {
  title: ["Four Rectangles Square", "चार आयतों से वर्ग", "ચાર લંબચોરસથી ચોરસ"],
  blurb: ["Four rectangles frame a small square. Find its area two ways.", "चार आयतों के बीच एक छोटा वर्ग। क्षेत्रफल दो तरह से निकालो।", "ચાર લંબચોરસ વચ્ચે નાનો ચોરસ. ક્ષેત્રફળ બે રીતે શોધો."],
  finishTitle: ["Two ways, one area", "दो तरीके, एक क्षेत्रफल", "બે રીત, એક ક્ષેત્રફળ"],
  cTake: ["Take away", "घटाकर", "બાદ કરીને"], cSide: ["Read the side", "भुजा पढ़कर", "બાજુ વાંચીને"],
  note: ["n is never less than m", "n कभी m से कम नहीं", "n ક્યારેય m થી ઓછો નથી"],
  legArea: ["m = {m} · area {a}", "m = {m} · क्षेत्रफल {a}", "m = {m} · ક્ષેત્રફળ {a}"],
  /* option labels */
  oAdd: ["Add them", "जोड़ें", "ઉમેરીએ"], oTake: ["Take them away", "घटाएँ", "બાદ કરીએ"], oMul: ["Multiply them", "गुणा करें", "ગુણીએ"],
  oSum: ["m + n", "m + n", "m + n"], oDiff: ["n − m", "n − m", "n − m"], oProd: ["m × n", "m × n", "m × n"],
  oPoint: ["Shrinks to a point", "एक बिंदु बन जाता है", "બિંદુ બની જાય છે"], oBigger: ["Gets bigger", "बड़ा हो जाता है", "મોટો થાય છે"], oSame: ["Stays the same", "वैसा ही रहता है", "એવો જ રહે છે"],
  oEx1: ["m² − 2mn + n²", "m² − 2mn + n²", "m² − 2mn + n²"], oEx2: ["m² + 2mn + n²", "m² + 2mn + n²", "m² + 2mn + n²"], oEx3: ["m² + n²", "m² + n²", "m² + n²"],
  /* task card */
  tSet: ["Set m = {m} and n = {n}.", "m = {m} और n = {n} सेट करो।", "m = {m} અને n = {n} સેટ કરો."],
  tSetN: ["Set n so the middle area is {a}.", "n ऐसे सेट करो कि बीच का क्षेत्रफल {a} हो।", "n એવો સેટ કરો કે વચ્ચેનું ક્ષેત્રફળ {a} થાય."],
  tSet5: ["Slide n down until it equals m = {m}.", "n को खिसकाकर m = {m} के बराबर करो।", "n ને સરકાવીને m = {m} જેટલો કરો."],
  tTypeA: ["Find the areas: big square, 4 rectangles, middle square.", "क्षेत्रफल निकालो: बड़ा वर्ग, 4 आयत, बीच का वर्ग।", "ક્ષેત્રફળ શોધો: મોટો ચોરસ, 4 લંબચોરસ, વચ્ચેનો ચોરસ."],
  /* the answer boxes (the child types every number; the working is written only after Check) */
  fBig: ["Big square", "बड़ा वर्ग", "મોટો ચોરસ"], fRect: ["4 rectangles", "4 आयत", "4 લંબચોરસ"], fMid: ["Middle", "बीच का वर्ग", "વચ્ચેનો ચોરસ"], fSide: ["Side", "भुजा", "બાજુ"],
  cCheck: ["Put m = {m}, n = {n}", "m = {m}, n = {n} रखो", "m = {m}, n = {n} મૂકો"],
  tTypeS: ["Read the side of the middle square.", "बीच के वर्ग की भुजा पढ़ो।", "વચ્ચેના ચોરસની બાજુ વાંચો."],
  tTypeR: ["Middle area is {a}. What is its side?", "बीच का क्षेत्रफल {a} है। भुजा क्या है?", "વચ્ચેનું ક્ષેત્રફળ {a} છે. બાજુ કેટલી?"],
  tTypeN: ["Side {s} and m = {m}. Find n.", "भुजा {s} और m = {m}। n निकालो।", "બાજુ {s} અને m = {m}. n શોધો."],
  tTypeC: ["m = {m}, n = {n}: find m² − 2mn + n².", "m = {m}, n = {n}: m² − 2mn + n² निकालो।", "m = {m}, n = {n}: m² − 2mn + n² શોધો."],
  tPickHow: ["Middle area: what do we do to the 4 rectangles?", "बीच का क्षेत्रफल: 4 आयतों का क्या करें?", "વચ્ચેનું ક્ષેત્રફળ: 4 લંબચોરસનું શું કરીએ?"],
  tPickSide: ["The middle square's side is …", "बीच के वर्ग की भुजा है …", "વચ્ચેના ચોરસની બાજુ છે …"],
  tPickArea: ["Side {s}. So the middle area is …", "भुजा {s}। तो बीच का क्षेत्रफल है …", "બાજુ {s}. તો વચ્ચેનું ક્ષેત્રફળ છે …"],
  tPickShrink: ["What happens to the middle square?", "बीच के वर्ग का क्या होता है?", "વચ્ચેના ચોરસનું શું થાય છે?"],
  tPickExA: ["(m + n)² − 4mn expands to …", "(m + n)² − 4mn का प्रसार …", "(m + n)² − 4mn નો વિસ્તાર …"],
  tPickExB: ["(n − m)² expands to …", "(n − m)² का प्रसार …", "(n − m)² નો વિસ્તાર …"],
  /* what the pill says when a step opens */
  sSet: ["Drag the dots to set m and n.", "m और n सेट करने के लिए बिंदु खींचो।", "m અને n સેટ કરવા બિંદુ ખેંચો."],
  sSetN: ["Slide n until the middle area fits.", "n खिसकाओ, बीच का क्षेत्रफल मिलाओ।", "n સરકાવો, વચ્ચેનું ક્ષેત્રફળ મેળવો."],
  sSet5: ["Slide n down until it meets m.", "n को खिसकाकर m तक लाओ।", "n ને સરકાવીને m સુધી લાવો."],
  sType: ["Type your answer on the keypad.", "कीपैड पर उत्तर लिखो।", "કીપેડ પર જવાબ લખો."],
  sTypeBox: ["Tap a box, then type its area.", "डिब्बा छुओ, फिर क्षेत्रफल लिखो।", "ખાનું દબાવો, પછી ક્ષેત્રફળ લખો."],
  sPick: ["Look at the figure. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  /* right */
  rSet: ["Built: m = {m}, n = {n}.", "बना: m = {m}, n = {n}।", "બન્યું: m = {m}, n = {n}."],
  rSetN: ["Yes! n = {n} gives area {a}.", "हाँ! n = {n} से क्षेत्रफल {a}।", "હા! n = {n} થી ક્ષેત્રફળ {a}."],
  rSet5: ["n meets m. Both are {m}.", "n और m बराबर हैं: {m}।", "n અને m સરખા છે: {m}."],
  rTypeA: ["Yes! {B} − {F} = {A}.", "हाँ! {B} − {F} = {A}।", "હા! {B} − {F} = {A}."],
  rTypeS: ["Yes! {n} − {m} = {s}, and {s}² = {A}.", "हाँ! {n} − {m} = {s}, और {s}² = {A}।", "હા! {n} − {m} = {s}, અને {s}² = {A}."],
  rTypeS1: ["Yes! The side is {n} − {m} = {s}.", "हाँ! भुजा {n} − {m} = {s} है।", "હા! બાજુ {n} − {m} = {s} છે."],
  rTypeR: ["Yes! {s} × {s} = {a}.", "हाँ! {s} × {s} = {a}।", "હા! {s} × {s} = {a}."],
  rTypeN: ["Yes! n = {m} + {s} = {n}.", "हाँ! n = {m} + {s} = {n}।", "હા! n = {m} + {s} = {n}."],
  rTypeC: ["Yes! {p} − {q} + {t} = {v}.", "हाँ! {p} − {q} + {t} = {v}।", "હા! {p} − {q} + {t} = {v}."],
  rPickHow: ["Right! Big square minus 4 rectangles.", "सही! बड़ा वर्ग घटा 4 आयत।", "સાચું! મોટો ચોરસ બાદ 4 લંબચોરસ."],
  rPickSide: ["Right! The side is n − m.", "सही! भुजा n − m है।", "સાચું! બાજુ n − m છે."],
  rPickArea: ["Right! {s}² = {A} both ways.", "सही! दोनों तरह {s}² = {A}।", "સાચું! બંને રીતે {s}² = {A}."],
  rPickShrink: ["Yes! The area is 0.", "हाँ! क्षेत्रफल 0 है।", "હા! ક્ષેત્રફળ 0 છે."],
  rPickExA: ["Right! That is the take-away area.", "सही! यही घटाकर मिला क्षेत्रफल है।", "સાચું! આ જ બાદ કરીને મળેલું ક્ષેત્રફળ છે."],
  rPickEx: ["Right! It is m² − 2mn + n².", "सही! यह m² − 2mn + n² है।", "સાચું! તે m² − 2mn + n² છે."],
  /* wrong */
  missSet: ["Now m = {a}, n = {b}. Need {m} and {n}.", "अभी m = {a}, n = {b}। चाहिए {m} और {n}।", "હાલ m = {a}, n = {b}. જોઈએ {m} અને {n}."],
  missSetN: ["Area is {a} now. Need {t}.", "अभी क्षेत्रफल {a} है। चाहिए {t}।", "હાલ ક્ષેત્રફળ {a} છે. જોઈએ {t}."],
  missSet5: ["n is {a} now. Make it {m}.", "अभी n = {a} है। इसे {m} करो।", "હાલ n = {a} છે. તેને {m} કરો."],
  missA: ["Big square minus the 4 rectangles.", "बड़ा वर्ग घटा 4 आयत।", "મોટો ચોરસ બાદ 4 લંબચોરસ."],
  missABig: ["{b} is the big square. Take away more.", "{b} बड़ा वर्ग है। आयत घटाओ।", "{b} મોટો ચોરસ છે. લંબચોરસ બાદ કરો."],
  missB: ["Big square: side × side, side m + n.", "बड़ा वर्ग: भुजा × भुजा, भुजा m + n।", "મોટો ચોરસ: બાજુ × બાજુ, બાજુ m + n."],
  missF: ["One rectangle is m × n. There are 4.", "एक आयत m × n है। आयत 4 हैं।", "એક લંબચોરસ m × n છે. એવા 4 છે."],
  missFOne: ["That is one rectangle. There are 4.", "यह एक आयत है। आयत 4 हैं।", "આ એક લંબચોરસ છે. એવા 4 છે."],
  missS: ["Side = long side minus short side.", "भुजा = लंबी भुजा − छोटी भुजा।", "બાજુ = લાંબી બાજુ − ટૂંકી બાજુ."],
  missSum: ["m + n is the big square's side.", "m + n बड़े वर्ग की भुजा है।", "m + n મોટા ચોરસની બાજુ છે."],
  missR: ["Which number times itself is {a}?", "कौन-सी संख्या अपने से गुणा होकर {a} बने?", "કઈ સંખ્યાને પોતાનાથી ગુણતાં {a} થાય?"],
  missN: ["n is m plus the side.", "n = m + भुजा।", "n = m + બાજુ."],
  missNSide: ["That is the side. Add {m} to it.", "यह भुजा है। इसमें {m} जोड़ो।", "આ બાજુ છે. તેમાં {m} ઉમેરો."],
  missC: ["Put m = {m} and n = {n} in.", "m = {m} और n = {n} रखो।", "m = {m} અને n = {n} મૂકો."],
  missPick: ["Look at the figure again.", "आकृति को फिर देखो।", "આકૃતિ ફરી જુઓ."],
  missPickHow: ["The rectangles lie outside the middle.", "आयत बीच के वर्ग के बाहर हैं।", "લંબચોરસ વચ્ચેના ચોરસની બહાર છે."],
  missPickSide: ["Look at the gap in the middle again.", "बीच की खाली जगह फिर देखो।", "વચ્ચેની ખાલી જગ્યા ફરી જુઓ."],
  missPickArea: ["Square the side: side × side.", "भुजा × भुजा निकालो।", "બાજુ × બાજુ કરો."],
  missPickShrink: ["No room is left in the middle.", "बीच में जगह नहीं बची।", "વચ્ચે જગ્યા રહી નથી."],
  missPickEx: ["Check: (m + n)² = m² + 2mn + n².", "जाँचो: (m + n)² = m² + 2mn + n²।", "તપાસો: (m + n)² = m² + 2mn + n²."],
  /* the answer, shown after two misses */
  ansSet: ["Here is m = {m}, n = {n}.", "यह रहा m = {m}, n = {n}।", "આ રહ્યું m = {m}, n = {n}."],
  ansNum: ["The answer is {v}.", "उत्तर {v} है।", "જવાબ {v} છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansWork: ["The working is on the card.", "हल कार्ड पर लिखा है।", "ઉકેલ કાર્ડ પર લખ્યો છે."],
  /* hints: 3 rungs, orienting -> strategic -> specific, never the answer */
  hSet1: ["Drag the round handles on the lines.", "लकीरों पर गोल हैंडल खींचो।", "રેખાઓ પરના ગોળ હેન્ડલ ખેંચો."],
  hSet2: ["Read m and n beside each line.", "हर लकीर के पास m और n पढ़ो।", "દરેક રેખા પાસે m અને n વાંચો."],
  hSet3: ["Stop at m = {m} and n = {n}.", "m = {m} और n = {n} पर रुको।", "m = {m} અને n = {n} પર અટકો."],
  hSetN1: ["Which n gives the middle area {a}?", "कौन-सा n बीच का क्षेत्रफल {a} देता है?", "કયો n વચ્ચેનું ક્ષેત્રફળ {a} આપે?"],
  hSetN2: ["Use the side you found: {s}.", "जो भुजा मिली उसे लो: {s}।", "મળેલી બાજુ લો: {s}."],
  hSet51: ["The middle square gets thinner.", "बीच का वर्ग पतला होता जाता है।", "વચ્ચેનો ચોરસ પાતળો થતો જાય છે."],
  hSet52: ["When does it vanish?", "वह कब गायब होता है?", "તે ક્યારે ગાયબ થાય?"],
  hSet53: ["Slide n down until n equals m.", "n को तब तक घटाओ जब तक n = m हो।", "n ને ત્યાં સુધી ઘટાડો જ્યાં સુધી n = m થાય."],
  hA1: ["What shape is left in the middle?", "बीच में कौन-सी आकृति बची है?", "વચ્ચે કઈ આકૃતિ બાકી છે?"],
  hA2: ["Find its area by taking away.", "घटाकर उसका क्षेत्रफल निकालो।", "બાદ કરીને તેનું ક્ષેત્રફળ શોધો."],
  hABig: ["The big square's side is m + n.", "बड़े वर्ग की भुजा m + n है।", "મોટા ચોરસની બાજુ m + n છે."],
  hA3: ["Big side {S}. One rectangle {m} × {n}.", "बड़ी भुजा {S}। एक आयत {m} × {n}।", "મોટી બાજુ {S}. એક લંબચોરસ {m} × {n}."],
  hS1: ["Look at one edge of the middle square.", "बीच के वर्ग की एक किनारी देखो।", "વચ્ચેના ચોરસની એક ધાર જુઓ."],
  hS2: ["Compare a long side and a short side.", "एक लंबी और एक छोटी भुजा देखो।", "એક લાંબી અને એક ટૂંકી બાજુ જુઓ."],
  hS3: ["Long side {n}, short side {m}.", "लंबी भुजा {n}, छोटी भुजा {m}।", "લાંબી બાજુ {n}, ટૂંકી બાજુ {m}."],
  hR1: ["Area = side × side.", "क्षेत्रफल = भुजा × भुजा।", "ક્ષેત્રફળ = બાજુ × બાજુ."],
  hR3: ["Think of square numbers up to {a}.", "{a} तक की वर्ग संख्याएँ सोचो।", "{a} સુધીની વર્ગ સંખ્યાઓ વિચારો."],
  hN1: ["Side = n − m, and m is {m}.", "भुजा = n − m, और m = {m}।", "બાજુ = n − m, અને m = {m}."],
  hN3: ["Add {m} to the side you found.", "मिली भुजा में {m} जोड़ो।", "મળેલી બાજુમાં {m} ઉમેરો."],
  hHow2: ["The rectangles sit outside it.", "आयत उसके बाहर हैं।", "લંબચોરસ તેની બહાર છે."],
  hHow3: ["Is the middle bigger than the whole?", "क्या बीच का भाग पूरे से बड़ा है?", "શું વચ્ચેનો ભાગ આખા કરતાં મોટો છે?"],
  hAr1: ["Area of a square = side × side.", "वर्ग का क्षेत्रफल = भुजा × भुजा।", "ચોરસનું ક્ષેત્રફળ = બાજુ × બાજુ."],
  hAr2: ["The side is {s}.", "भुजा {s} है।", "બાજુ {s} છે."],
  hAr3: ["Multiply {s} by {s}.", "{s} को {s} से गुणा करो।", "{s} ને {s} વડે ગુણો."],
  hSh1: ["Look at the middle square now.", "अब बीच का वर्ग देखो।", "હવે વચ્ચેનો ચોરસ જુઓ."],
  hSh2: ["Its side is n − m.", "उसकी भुजा n − m है।", "તેની બાજુ n − m છે."],
  hSh3: ["Here n and m are both {m}.", "यहाँ n और m दोनों {m} हैं।", "અહીં n અને m બંને {m} છે."],
  hEA1: ["Expand (m + n)² first.", "पहले (m + n)² का प्रसार करो।", "પહેલાં (m + n)² વિસ્તારો."],
  hEA2: ["(m + n)² = m² + 2mn + n².", "(m + n)² = m² + 2mn + n²।", "(m + n)² = m² + 2mn + n²."],
  hEA3: ["Now take away 4mn.", "अब 4mn घटाओ।", "હવે 4mn બાદ કરો."],
  hEB1: ["(n − m)² means (n − m)(n − m).", "(n − m)² यानी (n − m)(n − m)।", "(n − m)² એટલે (n − m)(n − m)."],
  hEB2: ["Multiply each term by each term.", "हर पद को हर पद से गुणा करो।", "દરેક પદને દરેક પદ વડે ગુણો."],
  hEB3: ["The middle terms add to −2mn.", "बीच के पद मिलकर −2mn बनते हैं।", "વચ્ચેનાં પદ મળીને −2mn થાય છે."],
  hC1: ["Put m and n into the expression.", "व्यंजक में m और n रखो।", "પદાવલિમાં m અને n મૂકો."],
  hC2: ["m² = {a}, 2mn = {b}, n² = {c}.", "m² = {a}, 2mn = {b}, n² = {c}।", "m² = {a}, 2mn = {b}, n² = {c}."],
  hC3: ["Now work out {a} − {b} + {c}.", "अब {a} − {b} + {c} निकालो।", "હવે {a} − {b} + {c} શોધો."],
  /* working (the hint card) */
  w1: ["Big square: {S} × {S} = {B}", "बड़ा वर्ग: {S} × {S} = {B}", "મોટો ચોરસ: {S} × {S} = {B}"],
  w2: ["4 rectangles: 4 × {mn} = {F}", "4 आयत: 4 × {mn} = {F}", "4 લંબચોરસ: 4 × {mn} = {F}"],
  w3: ["Take away: {B} − {F} = {A}", "घटाकर: {B} − {F} = {A}", "બાદ કરીને: {B} − {F} = {A}"],
  w4: ["Read the side: {n} − {m} = {s}, and {s}² = {A}", "भुजा पढ़कर: {n} − {m} = {s}, और {s}² = {A}", "બાજુ વાંચીને: {n} − {m} = {s}, અને {s}² = {A}"],
  w5: ["(m + n)² − 4mn = m² − 2mn + n²", "(m + n)² − 4mn = m² − 2mn + n²", "(m + n)² − 4mn = m² − 2mn + n²"],
  w6: ["(n − m)² = m² − 2mn + n²", "(n − m)² = m² − 2mn + n²", "(n − m)² = m² − 2mn + n²"],
  w7: ["Both ways give the same area.", "दोनों तरीकों से क्षेत्रफल एक ही है।", "બંને રીતે ક્ષેત્રફળ એક જ છે."]
});

/* ---- the rounds ---- */
/* Nothing about the area is on the board until the child has found it: a set step shows the sliders and an un-numbered figure; a type step gives
   one answer box per number the child finds (big square, 4 rectangles, middle square / the side / n / the value); the working lines are written
   only for steps already answered. Every round starts from ENG.reset, so nothing of the last round is left. */
var RR = [
  { m: 2, n: 5, s0: [1, 3], steps: ["set", "pickHow", "pickSide"] },
  { m: 3, n: 8, s0: [1, 4], steps: ["set", "typeA", "typeS"] },
  { m: 4, n: 6, s0: [2, 9], steps: ["set", "typeS", "pickArea"] },
  { m: 3, area: 16, n: 3 + 4, s0: [3, 5], lockM: true, steps: ["typeR", "typeN", "set"] },
  { m: 5, n: 5, s0: [5, 8], lockM: true, steps: ["set", "typeA", "pickShrink"] },
  { m: 1, n: 6, steps: ["pickExA", "pickExB", "typeC"] }
];
var RAIL = { x0: 0, x1: 0, ym: 0, yn: 0, vals: 9 };   /* the slider tracks, in board units (set while drawing; the pointer handler and geo() read it) */
function V(m, n) { var S0 = m + n, B = S0 * S0, F = 4 * m * n, s = n - m; return { S: S0, B: B, F: F, mn: m * n, s: s, A: B - F }; }
function has(r, id) { return r.steps.indexOf(id) >= 0; }
function hasSet(r) { return has(r, "set"); }
function done(r, id) { var k = r.steps.indexOf(id); return k >= 0 && (S.closed || k < S.si); }   /* this step of the round has been answered (or revealed) */
function cval(r) { return r.m * r.m - 2 * r.m * r.n + r.n * r.n; }
function figVals(r, w, id) {   /* what the figure draws: the sliders' values, except while the reversed round asks for n (then the true n is drawn but not named) */
  if (r.area != null && (id === "typeR" || id === "typeN") && !S.closed) return { m: r.m, n: r.n, unk: true };
  return { m: w.m, n: w.n, unk: false };
}
function areaShown(r) { return S.closed || done(r, "typeA") || done(r, "pickHow") || done(r, "pickArea"); }   /* the middle area is written only once the child has found it */
function fields(r, id) {   /* the answer boxes of a type step */
  var v = V(r.m, r.n);
  if (id === "typeA") return [{ a: v.B, l: tr("fBig"), sw: "big" }, { a: v.F, l: tr("fRect"), sw: "rect" }, { a: v.A, l: tr("fMid"), sw: "mid" }];
  if (id === "typeS" || id === "typeR") return [{ a: v.s, l: tr("fSide"), sw: "mid" }];
  if (id === "typeN") return [{ a: r.n, l: "n" }];
  return [{ a: cval(r), l: "m² − 2mn + n²" }];   /* typeC */
}
function wNow() { var w = S.w; if (!Array.isArray(w.e)) { w.e = []; w.f = 0; w.over = false; } return w; }   /* a w saved by an older build (sessionStorage on reload) has no answer boxes */
function ansOf(r, id) { var f = fields(r, id); return f[f.length - 1].a; }
function pickOf(r, id) {
  var v = V(r.m, r.n), o;
  if (id === "pickHow") return { o: ["oAdd", "oTake", "oMul"], a: 1 };
  if (id === "pickSide") return { o: ["oSum", "oProd", "oDiff"], a: 2 };
  if (id === "pickShrink") return { o: ["oBigger", "oPoint", "oSame"], a: 1 };
  if (id === "pickExA") return { o: ["oEx1", "oEx2", "oEx3"], a: 0 };
  if (id === "pickExB") return { o: ["oEx3", "oEx2", "oEx1"], a: 2 };
  /* pickArea: the area, the side (forgot to square) and the whole big side */
  o = [String(v.s * v.s), String(v.s), String(v.S)];
  return { o: [o[1], o[2], o[0]], a: 2, raw: true };
}
function setStart(r) { return hasSet(r) ? r.s0 : [r.m, r.n]; }
function setTo(name, x) {
  var r = roundOf(), w = S.w, v = Math.round(1 + (x - RAIL.x0) / (RAIL.x1 - RAIL.x0) * (RAIL.vals - 1));
  v = clampN(v, 1, RAIL.vals);
  if (name === "m") { if (r.lockM) return; v = Math.min(v, w.n); if (v !== w.m) { w.m = v; sfx.tick(); } }
  else { v = Math.max(v, w.m); if (v !== w.n) { w.n = v; sfx.tick(); } }
}
function keyIn(d) {
  var w = wNow(), f = w.f; if (S.closed) return; sfx.tick();
  if (w.over) { w.over = false; if (d !== "del") w.e[f] = ""; }   /* a box tapped again (or the one a miss points at): the next digit starts it afresh */
  var cur = w.e[f] || "";
  if (d === "del") { w.e[f] = cur.slice(0, -1); return; }
  if (cur.length >= 3) return;
  w.e[f] = cur === "0" ? String(d) : cur + d;
}

/* ---- drawing ---- */
var COL_M = C.coral, COL_N = C.accent, RECT_H = "#D8E7F6", RECT_V = "#FFDCD5";
function pinwheel(g, x0, y0, Fz, m, n, o) {   /* the big square of side m + n: four m x n rectangles turned round a middle square of side n - m */
  o = o || {}; var u = Fz / (m + n), s = n - m, lit = !!o.lit;
  function rc(x, y, w, h, fill, stroke) { el("rect", { x: x, y: y, width: w, height: h, fill: lit ? "#FFE9A8" : fill, stroke: lit ? C.warm : stroke, "stroke-width": lit ? 6 : 3, "stroke-linejoin": "round" }, g); }
  rc(x0, y0, n * u, m * u, RECT_H, COL_N); rc(x0 + n * u, y0, m * u, n * u, RECT_V, COL_M);
  rc(x0 + m * u, y0 + n * u, n * u, m * u, RECT_H, COL_N); rc(x0, y0 + m * u, m * u, n * u, RECT_V, COL_M);
  if (s > 0) el("rect", { x: x0 + m * u, y: y0 + m * u, width: s * u, height: s * u, fill: C.goodPale, stroke: C.good, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  else el("circle", { cx: x0 + m * u, cy: y0 + m * u, r: 7, fill: C.good, stroke: "#fff", "stroke-width": 3 }, g);   /* n = m: the middle square has shrunk to a point */
  el("rect", { x: x0, y: y0, width: Fz, height: Fz, fill: "none", stroke: C.accentDark, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  if (o.mid && s * u >= 56) txt(g, o.mid, x0 + (m + s / 2) * u, y0 + (m + s / 2) * u + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.goodDark, maxw: s * u - 10, sizes: ["micro"] });
  if (!o.noLabels) {
    var ml = o.mLab == null ? String(m) : o.mLab, nl = o.nLab == null ? String(n) : o.nLab;
    txt(g, nl, x0 + n * u / 2, y0 - 14, { size: "micro", anchor: "middle", fill: COL_N });
    txt(g, ml, x0 + n * u + m * u / 2, y0 - 14, { size: "micro", anchor: "middle", fill: COL_M });
    txt(g, ml, x0 - 14, y0 + m * u / 2 + T.micro * 0.35, { size: "micro", anchor: "end", fill: COL_M });
    txt(g, nl, x0 - 14, y0 + m * u + n * u / 2 + T.micro * 0.35, { size: "micro", anchor: "end", fill: COL_N });
  }
}
function swatch(g, kind, x, cy) {
  if (kind === "big") el("rect", { x: x, y: cy - 14, width: 28, height: 28, rx: 4, fill: "#fff", stroke: C.accentDark, "stroke-width": 5 }, g);
  else if (kind === "rect") el("rect", { x: x, y: cy - 14, width: 28, height: 28, rx: 4, fill: RECT_H, stroke: C.accent, "stroke-width": 3 }, g);
  else el("rect", { x: x, y: cy - 14, width: 28, height: 28, rx: 4, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g);
}
function blocks(r, id) {   /* the two read-out cards for this moment of the round: covered (not found yet), answer boxes (this step), or the working (answered) */
  var v = V(r.m, r.n), out = [], live = S.closed ? null : id;
  function blk(t, rows, cov) { out.push({ t: t, rows: rows, cov: !!cov }); }
  function inp(fid) { return fields(r, fid).map(function (f, i) { return { i: i, f: f, n: fields(r, fid).length }; }); }
  if (has(r, "pickExA")) {   /* the algebra round: both expansions appear once both are answered; then the check with numbers */
    var alg = done(r, "pickExB");
    blk(tr("cTake"), [{ s: "(m + n)² − 4mn" }, { s: "= m² − 2mn + n²" }], !alg);
    blk(tr("cSide"), [{ s: "(n − m)²" }, { s: "= m² − 2mn + n²" }], !alg);
    if (live === "typeC") blk(tr("cCheck", { m: r.m, n: r.n }), inp("typeC"));
    else if (S.closed) blk(tr("cCheck", { m: r.m, n: r.n }), [{ s: r.m * r.m + " − " + 2 * r.m * r.n + " + " + r.n * r.n + " = " + cval(r) }]);
    return out;
  }
  var rowsA = [{ s: v.S + " × " + v.S + " = " + v.B, sw: "big" }, { s: "4 × " + v.mn + " = " + v.F, sw: "rect" }, { s: v.B + " − " + v.F + " = " + v.A, sw: "mid" }];
  if (live === "typeA") blk(tr("cTake"), inp("typeA"));
  else blk(tr("cTake"), rowsA, !(done(r, "typeA") || done(r, "pickHow") || S.closed));
  var b1 = { s: r.n + " − " + r.m + " = " + v.s, sw: "mid" }, b2 = { s: v.s + " × " + v.s + " = " + v.A, sw: "mid" }, rb = [];
  if (r.area != null) {   /* the reversed round: the side from the area, then n from the side */
    if (done(r, "typeR")) rb.push({ s: v.s + " × " + v.s + " = " + r.area, sw: "mid" }); else if (live === "typeR") rb = rb.concat(inp("typeR"));
    if (done(r, "typeN")) rb.push({ s: "n = " + r.m + " + " + v.s + " = " + r.n }); else if (live === "typeN") rb = rb.concat(inp("typeN"));
    blk(tr("cSide"), rb, !rb.length);
  } else if (live === "typeS") blk(tr("cSide"), inp("typeS"));
  else {
    var sd = done(r, "typeS") || done(r, "pickSide") || S.closed;
    blk(tr("cSide"), sd ? (has(r, "pickArea") && !done(r, "pickArea") ? [b1] : [b1, b2]) : [], !sd);
  }
  return out;
}
function panel(g, x, y0, W, avail, r, id) {
  var bl = blocks(r, id), RH = 44, IH = 112, TH = 50, GAP = 12, w = S.w, compact = false;
  function hOf(b) { if (b.cov) return 76; var h = TH + 10, inp = b.rows.some(function (q) { return q.f; }); b.rows.forEach(function (q, k) { if (q.f) h += IH; else if (!compact || inp || k === b.rows.length - 1) h += RH; }); return h; }
  function total() { return bl.reduce(function (a, b) { return a + hOf(b); }, 0) + GAP * (bl.length - 1); }
  if (total() > avail) compact = true;   /* not enough room: an answered card keeps only its last line */
  var y = y0, tops = [];
  bl.forEach(function (b) {
    var h = hOf(b); tops.push(y);
    if (b.cov) {
      el("rect", { x: x, y: y, width: W, height: h, rx: 24, fill: "#fff", "fill-opacity": 0.6, stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "10 10" }, g);
      txt(g, b.t, x + 24, y + h / 2 + T.label * 0.35, { size: "label", fill: C.inkSoft, maxw: W - 110, sizes: ["label", "micro"] });
      txt(g, "?", x + W - 44, y + h / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.inkSoft });
      y += h + GAP; return;
    }
    el("rect", { x: x, y: y, width: W, height: h, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, b.t, x + 24, y + 40, { size: "label", fill: C.accentDark, maxw: W - 48, sizes: ["label", "micro"] });
    var ry = y + TH, inp = b.rows.some(function (q) { return q.f; });
    b.rows.forEach(function (q, k) {
      if (q.f) {   /* an answer box: tap it to type into it; it shows only what the child typed */
        var bw2 = 130, bx = x + W - 24 - bw2, cy = ry + IH / 2, tx = x + 24;
        if (q.f.sw) { swatch(g, q.f.sw, tx, cy); tx += 44; }
        txt(g, q.f.l, tx, cy + T.micro * 0.35, { size: "micro", fill: C.ink, maxw: bx - tx - 12, sizes: ["micro"] });
        var val = w.e[q.i] || "", act = q.n > 1 && w.f === q.i && !S.closed;
        var bg = bbtn(g, "box:" + q.i, "answer box", bx, ry + 4, bw2, IH - 8, val || null, (function (i) { return function () { w.f = i; w.over = !!w.e[i]; sfx.tick(); }; })(q.i),
          { kind: "ghost", selected: act, r: 22, size: "xl", sizes: ["xl", "prompt", "label"], disabled: S.closed, dim: false });
        bg.setAttribute("data-own", "1");
        if (!val) el("line", { x1: bx + bw2 / 2 - 22, x2: bx + bw2 / 2 + 22, y1: cy + 18, y2: cy + 18, stroke: act ? C.accent : C.hair, "stroke-width": 6, "stroke-linecap": "round", "pointer-events": "none" }, bg);
        ry += IH; return;
      }
      if (compact && !inp && k !== b.rows.length - 1) return;
      var cy2 = ry + RH / 2 + 11, tx2 = x + 24;
      if (q.sw) { swatch(g, q.sw, tx2, cy2 - 11); tx2 += 44; }
      txt(g, q.s, tx2, cy2, { size: "micro", fill: C.ink, maxw: x + W - 18 - tx2, sizes: ["micro"] });
      ry += RH;
    });
    y += h + GAP;
  });
  if (S.closed && !has(r, "pickExA") && bl.length >= 2) {   /* both ways are written: they are the same number */
    var by = tops[1] - GAP / 2;
    el("circle", { cx: x + W - 44, cy: by, r: 22, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g);
    txt(g, "=", x + W - 44, by + 11, { size: "label", anchor: "middle", fill: C.goodDark });
  }
}
function slider(g, name, label, val, y, col, lock, off) {
  var x0 = RAIL.x0, x1 = RAIL.x1, hx = x0 + (val - 1) / (RAIL.vals - 1) * (x1 - x0), i, tcy = y;
  var sg = grp(g, lock ? { opacity: 0.5, "data-own": "1" } : { "data-own": "1" });
  txt(sg, label + " = " + val, x0 - 30, y - 46, { size: "label", fill: col });
  el("line", { x1: x0, y1: tcy, x2: x1, y2: tcy, stroke: C.hair, "stroke-width": 12, "stroke-linecap": "round" }, sg);
  el("line", { x1: x0, y1: tcy, x2: hx, y2: tcy, stroke: col, "stroke-width": 12, "stroke-linecap": "round" }, sg);
  for (i = 0; i < RAIL.vals; i++) { var tx = x0 + i / (RAIL.vals - 1) * (x1 - x0); el("circle", { cx: tx, cy: tcy, r: 5, fill: i + 1 <= val ? "#fff" : "#B8C4D4" }, sg); }
  /* the handle is drawn LAST so nothing sits on top of it; the whole track is a grab zone too (a tap on it jumps the handle) */
  if (!lock && !off) { var z = grp(g, { "data-drag": name }); el("rect", { x: x0 - 40, y: tcy - 52, width: x1 - x0 + 80, height: 104, fill: "transparent" }, z); }
  var h = grp(g, lock || off ? { "pointer-events": "none", opacity: lock ? 0.5 : 1, "data-own": "1" } : { "data-drag": name, "data-own": "1" });
  if (!lock && !off) el("circle", { cx: hx, cy: tcy, r: 52, fill: "transparent" }, h);
  el("circle", { cx: hx, cy: tcy, r: 30, fill: "#fff", stroke: col, "stroke-width": 7 }, h);
  txt(h, String(val), hx, tcy + T.micro * 0.35, { size: "micro", anchor: "middle", fill: col });
}
function keypad(g, x, y) {   /* 1-9, 0 and delete; the typed number goes into the active answer box on the card */
  var kw = 104, gp = 8, off = S.closed, i, d, w = S.w;
  for (i = 0; i < 10; i++) {
    d = (i + 1) % 10;
    bbtn(g, "k:" + d, String(d), x + (i % 4) * (kw + gp), y + Math.floor(i / 4) * (kw + gp), kw, kw, String(d), (function (dd) { return function () { keyIn(dd); }; })(d), { kind: "ghost", size: "xl", disabled: off });
  }
  var ry = y + 2 * (kw + gp), dx = x + 2 * (kw + gp);
  var dl = bbtn(g, "k:del", "delete", dx, ry, kw, kw, null, function () { keyIn("del"); }, { kind: "ghost", disabled: off || !w.e[w.f] });
  var cx = dx + kw / 2, cy = ry + kw / 2;
  el("path", { d: "M" + (cx + 26) + " " + (cy - 18) + " h-34 l-24 18 l24 18 h34 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, dl);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 8) + " l16 16 M" + (cx + 14) + " " + (cy - 8) + " l-16 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, dl);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var s0 = setStart(r); return { m: s0[0], n: s0[1], drag: null, e: [], f: 0, over: false, lit: false }; },
  pts: function (id) { return id === "set" ? [30, 15] : isPick(id) ? [40, 20] : [60, 30]; },
  onStep: function (r, id, w) { w.lit = false; w.e = []; w.f = 0; w.over = false; },
  task: function (r, id) {
    var v = V(r.m, r.n);
    if (id === "set") return r.area != null ? tr("tSetN", { a: r.area }) : r.n === r.m ? tr("tSet5", { m: r.m }) : tr("tSet", { m: r.m, n: r.n });
    if (id === "typeA") return tr("tTypeA");
    if (id === "typeS") return tr("tTypeS");
    if (id === "typeR") return tr("tTypeR", { a: r.area });
    if (id === "typeN") return tr("tTypeN", { s: v.s, m: r.m });
    if (id === "typeC") return tr("tTypeC", { m: r.m, n: r.n });
    if (id === "pickArea") return tr("tPickArea", { s: v.s });
    return tr({ pickHow: "tPickHow", pickSide: "tPickSide", pickShrink: "tPickShrink", pickExA: "tPickExA", pickExB: "tPickExB" }[id]);
  },
  say: function (r, id) { return id === "set" ? tr(r.area != null ? "sSetN" : r.n === r.m ? "sSet5" : "sSet") : isPick(id) ? tr("sPick") : fields(r, id).length > 1 ? tr("sTypeBox") : tr("sType"); },
  ready: function (r, id, w) {
    w = wNow();
    if (id === "set") { var s0 = setStart(r); return w.m !== s0[0] || w.n !== s0[1]; }
    return fields(r, id).every(function (f, k) { return !!w.e[k]; });
  },
  judge: function (r, id, w) {
    if (id === "set") return w.m === r.m && w.n === r.n ? null : { kind: "set", a: w.m, b: w.n };
    var fs = fields(r, id), k, val;
    for (k = 0; k < fs.length; k++) { val = parseInt(w.e[k], 10); if (val !== fs[k].a) { w.f = k; w.over = true; return { kind: "num", f: k, v: val }; } }   /* the first wrong box becomes the active one */
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "set") { w.m = r.m; w.n = r.n; w.drag = null; } else w.e = fields(r, id).map(function (f) { return String(f.a); });
    w.lit = false;
  },
  pick: function (r, id) { var p = pickOf(r, id); return { opts: p.o.map(function (k) { return p.raw ? k : tr(k); }), ans: p.raw ? p.o[p.a] : tr(p.o[p.a]) }; },
  truth: function (r) { var v = V(r.m, r.n); return r.m + " , " + r.n + " : " + v.A; },
  msg: function (r, id, kind, j) {
    var v = V(r.m, r.n), w = S.w, sl = { m: r.m, n: r.n, s: v.s, A: v.A, B: v.B, F: v.F, a: r.area };
    if (kind === "right") w.lit = false;
    if (id === "set") {
      if (kind === "right") return r.area != null ? tr("rSetN", { n: r.n, a: r.area }) : r.n === r.m ? tr("rSet5", { m: r.m }) : tr("rSet", sl);
      if (kind === "ans") return tr("ansSet", sl);
      if (r.area != null) return tr("missSetN", { a: V(w.m, w.n).A, t: r.area });
      return r.n === r.m ? tr("missSet5", { a: w.n, m: r.m }) : tr("missSet", { a: j ? j.a : w.m, b: j ? j.b : w.n, m: r.m, n: r.n });
    }
    if (!isPick(id)) {
      if (kind === "ans") return fields(r, id).length > 1 ? tr("ansWork") : tr("ansNum", { v: ansOf(r, id) });
      if (kind === "right") return tr(id === "typeS" && has(r, "pickArea") ? "rTypeS1" : { typeA: "rTypeA", typeS: "rTypeS", typeR: "rTypeR", typeN: "rTypeN", typeC: "rTypeC" }[id],
        { B: v.B, F: v.F, A: v.A, n: r.n, m: r.m, s: v.s, a: r.area, p: r.m * r.m, q: 2 * r.m * r.n, t: r.n * r.n, v: ansOf(r, id) });
      var val = j ? j.v : -1, f = j ? j.f : 0;
      if (id === "typeA") return f === 0 ? tr("missB") : f === 1 ? tr(val === v.mn ? "missFOne" : "missF") : val === v.B ? tr("missABig", { b: v.B }) : tr("missA");
      if (id === "typeS") return val === v.S ? tr("missSum") : tr("missS");
      if (id === "typeR") return tr("missR", { a: r.area });
      if (id === "typeN") return val === v.s ? tr("missNSide", { m: r.m }) : tr("missN");
      return tr("missC", { m: r.m, n: r.n });
    }
    if (kind === "right") return tr({ pickHow: "rPickHow", pickSide: "rPickSide", pickArea: "rPickArea", pickShrink: "rPickShrink", pickExA: "rPickExA", pickExB: "rPickEx" }[id], sl);
    if (kind === "ans") { w.lit = false; return tr("ansPick"); }
    /* a miss */
    if (id === "pickSide") { var p = pickOf(r, id), chosen = S.chosen != null ? p.o[S.chosen] : ""; if (chosen === "oSum") { w.lit = true; return tr("missSum"); } return tr("missPickSide"); }
    return tr({ pickHow: "missPickHow", pickArea: "missPickArea", pickShrink: "missPickShrink", pickExA: "missPickEx", pickExB: "missPickEx" }[id]);
  },
  hints: function (r, id) {
    var v = V(r.m, r.n);
    if (id === "set") return r.area != null ? [tr("hSetN1", { a: r.area }), tr("hSetN2", { s: v.s }), tr("missN")]
      : r.n === r.m ? [tr("hSet51"), tr("hSet52"), tr("hSet53")] : [tr("hSet1"), tr("hSet2"), tr("hSet3", { m: r.m, n: r.n })];
    if (id === "typeA") return [tr("hA1"), tr("hABig"), tr("hA3", { S: v.S, m: r.m, n: r.n })];
    if (id === "typeS") return [tr("hS1"), tr("hS2"), tr("hS3", { n: r.n, m: r.m })];
    if (id === "typeR") return [tr("hR1"), tr("missR", { a: r.area }), tr("hR3", { a: r.area })];
    if (id === "typeN") return [tr("hN1", { m: r.m }), tr("missN"), tr("hN3", { m: r.m })];
    if (id === "typeC") return [tr("hC1"), tr("hC2", { a: r.m * r.m, b: 2 * r.m * r.n, c: r.n * r.n }), tr("hC3", { a: r.m * r.m, b: 2 * r.m * r.n, c: r.n * r.n })];
    if (id === "pickHow") return [tr("hA1"), tr("hHow2"), tr("hHow3")];
    if (id === "pickSide") return [tr("hS1"), tr("hS2"), tr("hS3", { n: r.n, m: r.m })];
    if (id === "pickArea") return [tr("hAr1"), tr("hAr2", { s: v.s }), tr("hAr3", { s: v.s })];
    if (id === "pickShrink") return [tr("hSh1"), tr("hSh2"), tr("hSh3", { m: r.m })];
    if (id === "pickExA") return [tr("hEA1"), tr("hEA2"), tr("hEA3")];
    return [tr("hEB1"), tr("hEB2"), tr("hEB3")];
  },
  working: function (r) {
    var v = V(r.m, r.n), sl = { S: v.S, B: v.B, mn: v.mn, F: v.F, A: v.A, n: r.n, m: r.m, s: v.s };
    var l = [tr("w1", sl), tr("w2", sl), tr("w3", sl), tr("w4", sl)];
    if (r.steps.indexOf("pickExA") >= 0) l.push(tr("w5"), tr("w6"));
    l.push(tr("w7")); return l;
  },
  snap: function (r, w, id) {
    w = wNow(); var v = V(w.m, w.n), show = areaShown(r);   /* the area readings are withheld until the child has found the area */
    return { m: w.m, n: w.n, areaTakenAway: show ? v.A : null, areaBySide: show ? v.s * v.s : null, cardIndex: S.i, entry: w.e.slice() };
  },
  secrets: function (r, id) {   /* never on screen while this step is open (the child's own typed values and slider values are data-own) */
    var v = V(r.m, r.n), o = [], big = function (x) { if (x >= 10) o.push(String(x)); };
    if (has(r, "pickExA")) {
      if (id === "typeC") { o.push(r.m * r.m + " − " + 2 * r.m * r.n); big(cval(r)); }
      else o.push(ENG.pick(r, id).ans);
      return o;
    }
    if (!areaShown(r)) { o.push(v.S + " × " + v.S, "4 × " + v.mn, v.B + " − " + v.F); big(v.B); big(v.F); if (r.area == null) big(v.A); }
    if (!(done(r, "typeS") || done(r, "pickSide"))) o.push(r.n + " − " + r.m);
    if ((r.area == null || id === "typeR") && !done(r, "pickArea")) o.push(v.s + " × " + v.s);
    if (id === "typeN") o.push(r.m + " + " + v.s);
    if (isPick(id) && ENG.pick(r, id).ans.length > 1) o.push(ENG.pick(r, id).ans);
    return o;
  },
  selfcheck: function () {   /* every round re-derived: the two areas agree, the expansion agrees, the numbers fit the sliders, options are distinct and hold the answer */
    var out = [];
    RR.forEach(function (r, ri) {
      var v = V(r.m, r.n), k = "round " + (ri + 1) + ": ", u, x;
      if (v.A !== v.s * v.s) out.push(k + "(m + n)² − 4mn differs from (n − m)²");
      if (cval(r) !== v.A) out.push(k + "m² − 2mn + n² differs from the area");
      for (u = r.m; u <= r.n; u++) for (x = 1; x <= 3; x++) if ((u + x) * (u + x) - 4 * u * x !== (x - u) * (x - u)) out.push(k + "identity fails");
      if (r.m < 1 || r.n < r.m || r.n > RAIL.vals) out.push(k + "m, n outside the sliders");
      if (r.area != null && r.area !== v.A) out.push(k + "area " + r.area + " is not (n − m)²");
      if (hasSet(r)) {
        if (r.s0[0] === r.m && r.s0[1] === r.n) out.push(k + "the sliders start at the answer");
        if (r.s0[1] < r.s0[0] || r.s0[1] > RAIL.vals) out.push(k + "bad slider start");
        if (r.lockM && r.s0[0] !== r.m) out.push(k + "locked m starts wrong");
      }
      r.steps.forEach(function (id) {
        if (isPick(id)) { var p = ENG.pick(r, id); if (p.opts.indexOf(p.ans) < 0 || p.opts.some(function (q, i) { return p.opts.indexOf(q) !== i; })) out.push(k + id + " options " + p.opts.join(" | ")); }
        else if (id !== "set" && fields(r, id).some(function (f) { return !(f.a >= 0 && f.a < 1000); })) out.push(k + id + " answer does not fit 3 digits");
      });
    });
    return out;
  },
  solve: function (r, id, w) { if (id === "set") { w.m = r.m; w.n = r.n; } else w.e = fields(r, id).map(function (f) { return String(f.a); }); },
  wrong: function (r, id, w) {
    if (id === "set") { w.m = r.m; w.n = r.n === 9 ? 8 : r.n + 1; if (r.n === 9 && w.n < w.m) w.m = w.n; }
    else w.e = fields(r, id).map(function (f, k, a) { return String(k === a.length - 1 ? f.a + 1 : f.a); });
  },
  introArt: function (g, x, y, w, h) { pinwheel(g, x + w / 2 - 90, y + h / 2 - 90 + 10, 180, 2, 5, { noLabels: true }); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (id !== "set" || S.closed) return;
    if ((kind === "down" || kind === "move") && (name === "m" || name === "n")) { w.drag = name; setTo(name, x); }
    else if (kind === "up" || kind === "cancel") w.drag = null;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = wNow(), id = stepId(), pk = isPick(id);
    var Fz = clampN(Math.min(bh - 186, 380), 250, 380), fx = 100, fy = 74, px = fx + Fz + 56;
    var fv = figVals(r, w, id), m = fv.m, n = fv.n, v = V(m, n);
    var midTxt = fv.unk ? String(r.area) : areaShown(r) && !has(r, "pickExA") || S.closed ? String(v.A) : null;
    var fg = grp(g, { "data-fig": "1" });
    pinwheel(fg, fx, fy, Fz, m, n, { lit: w.lit, mid: midTxt, nLab: fv.unk ? "n" : null });
    chip(fg, fx + Fz / 2, fy + Fz + 40, fv.unk ? tr("legArea", { m: m, a: r.area }) : "m = " + m + " · n = " + n, { size: "micro" });
    panel(g, pk ? px : px + 470, 16, 440, bh - 28, r, id);
    if (!pk) {
      if (id === "set") {
        RAIL.x0 = px + 36; RAIL.x1 = px + 404; RAIL.ym = 130; RAIL.yn = 306;
        slider(g, "m", "m", w.m, RAIL.ym, COL_M, !!r.lockM, S.closed);
        slider(g, "n", "n", w.n, RAIL.yn, COL_N, false, S.closed);
        txt(g, tr("note"), px, 396, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 440, sizes: ["micro"] });
      } else keypad(g, px, 60);
    }
  },
  geo: function () {
    var w = wNow(), hx = function (v) { return RAIL.x0 + (v - 1) / (RAIL.vals - 1) * (RAIL.x1 - RAIL.x0); };
    return { x0: RAIL.x0, x1: RAIL.x1, ym: RAIL.ym, yn: RAIL.yn, m: w.m, n: w.n, hm: [hx(w.m), RAIL.ym], hn: [hx(w.n), RAIL.yn], step: stepId(), e: w.e.slice(), f: w.f };
  },
  pillKeys: {
    sSet: 0, sSetN: 0, sSet5: 0, sType: 0, sTypeBox: 0, sPick: 0,
    rSet: { m: 6, n: 9 }, rSetN: { n: 9, a: 36 }, rSet5: { m: 6 }, rTypeA: { B: 324, F: 288, A: 36 }, rTypeS: { n: 12, m: 10, s: 12, A: 144 }, rTypeS1: { n: 12, m: 10, s: 12 }, rTypeR: { s: 12, a: 144 }, rTypeN: { m: 6, s: 12, n: 18 }, rTypeC: { p: 36, q: 108, t: 81, v: 9 },
    rPickHow: 0, rPickSide: 0, rPickArea: { s: 12, A: 144 }, rPickShrink: 0, rPickEx: 0, rPickExA: 0,
    missSet: { a: 9, b: 9, m: 9, n: 9 }, missSetN: { a: 144, t: 144 }, missSet5: { a: 9, m: 9 }, missA: 0, missABig: { b: 324 }, missB: 0, missF: 0, missFOne: 0, missS: 0, missSum: 0, missR: { a: 144 }, missN: 0, missNSide: { m: 9 }, missC: { m: 9, n: 9 },
    missPick: 0, missPickHow: 0, missPickSide: 0, missPickArea: 0, missPickShrink: 0, missPickEx: 0,
    ansSet: { m: 9, n: 9 }, ansNum: { v: 324 }, ansPick: 0, ansWork: 0,
    hSet1: 0, hSet2: 0, hSet3: { m: 9, n: 9 }, hSetN1: { a: 144 }, hSetN2: { s: 12 }, hSet51: 0, hSet52: 0, hSet53: 0, hA1: 0, hABig: 0, hA3: { S: 18, m: 9, n: 9 }, hS1: 0, hS2: 0, hS3: { n: 12, m: 12 },
    hR1: 0, hR3: { a: 144 }, hN1: { m: 9 }, hN3: { m: 9 }, hHow2: 0, hHow3: 0, hAr1: 0, hAr2: { s: 12 }, hAr3: { s: 12 }, hSh1: 0, hSh2: 0, hSh3: { m: 9 },
    hEA1: 0, hEA2: 0, hEA3: 0, hEB1: 0, hEB2: 0, hEB3: 0, hC1: 0, hC2: { a: 81, b: 162, c: 81 }, hC3: { a: 81, b: 162, c: 81 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "four_rectangles_square" });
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
