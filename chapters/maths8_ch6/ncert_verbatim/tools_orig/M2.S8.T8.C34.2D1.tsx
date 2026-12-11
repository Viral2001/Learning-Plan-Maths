// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch6_viral_newtools/class8_ch6_neighbour_digit_adder.html ("Neighbour Digit Adder", M2.S8.T8.C34.2D1; the HTML's own id was class8_ch6_neighbour_digit_adder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S8.T8.C34.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Neighbour Digit Adder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Neighbour Digit Adder"></svg>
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
/* Neighbour Digit Adder · M2.S8.T8.C34.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 6 We Distribute, Yet Things Multiply.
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
var TOOL_ID = "M2.S8.T8.C34.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Neighbour Digit Adder
// KEY: neighbour_digit_adder
// PICS: hero_neighbour

/* NCERT Class 8 Mathematics ch 6 "We Distribute, Yet Things Multiply": the shortcuts for x 11, x 101 and x 99.
   Learning object: a number sits in digit boxes with a COPY of itself underneath. The child slides the copy left (11 = 10 + 1, so the copy is the number x 10);
   then every column holds a digit and its neighbour. The child works from the right: taps the digits of a column, types their sum, and when the sum is 10 or
   more decides what to do with it (write the units digit, carry 1) BEFORE anything is written. For 99 the copy slides two places (100 x the number) and the
   number is taken away. Nothing is lit, slid, summed or carried for the child; the copy's value and the working appear only after Check.
   Every digit, carry and product is computed from the round's number. */
Object.assign(STR, {
  title: ["Neighbour Digit Adder", "पड़ोसी अंकों का योग", "પડોશી અંકોનો સરવાળો"],
  blurb: ["Slide the copy. Add each digit to its neighbour.", "नकल खिसकाओ। हर अंक को उसके पड़ोसी से जोड़ो।", "નકલ ખસેડો. દરેક અંકને તેના પડોશી સાથે ઉમેરો."],
  finishTitle: ["Quick ways to multiply by 11, 101 and 99", "11, 101 और 99 से गुणा करने के तेज़ तरीके", "11, 101 અને 99 થી ગુણાકારની ઝડપી રીતો"],
  lblNum: ["Number", "संख्या", "સંખ્યા"], lblCopy: ["Copy", "नकल", "નકલ"], lblCarry: ["Carry", "हासिल", "હાથ પર"], lblSum: ["Sum", "योग", "સરવાળો"],
  lblTake: ["Take away", "घटाओ", "બાદ કરો"], lblAns: ["Answer", "उत्तर", "જવાબ"],
  mulBy: ["Multiply by", "इससे गुणा करो", "આનાથી ગુણો"], slideCap: ["Slide the copy", "नकल खिसकाओ", "નકલ ખસેડો"],
  tSlide: ["Find {n} × 11. Slide the copy one place left.", "{n} × 11 निकालो। नकल को एक स्थान बाएँ खिसकाओ।", "{n} × 11 શોધો. નકલને એક સ્થાન ડાબે ખસેડો."],
  tSlide101: ["Find {n} × 101. Flip the switch, then slide the copy.", "{n} × 101 निकालो। स्विच बदलो, फिर नकल खिसकाओ।", "{n} × 101 શોધો. સ્વિચ બદલો, પછી નકલ ખસેડો."],
  tSum: ["Find {n} × {m}. Add each column from the right.", "{n} × {m} निकालो। दाईं ओर से हर स्तंभ जोड़ो।", "{n} × {m} શોધો. જમણેથી દરેક સ્તંભ ઉમેરો."],
  tAsk: ["This column adds up to {s}. What do we do with {s}?", "इस स्तंभ का योग {s} है। {s} का क्या करें?", "આ સ્તંભનો સરવાળો {s} છે. {s} નું શું કરવું?"],
  tSub: ["Find {n} × 99. Make 100 × {n}, then take {n} away.", "{n} × 99 निकालो। 100 × {n} बनाओ, फिर {n} घटाओ।", "{n} × 99 શોધો. 100 × {n} બનાવો, પછી {n} બાદ કરો."],
  pAway: ["{n} × 99. What is taken away from 100 × {n}?", "{n} × 99। 100 × {n} में से क्या घटाया जाता है?", "{n} × 99. 100 × {n} માંથી શું બાદ કરાય છે?"],
  oWr: ["Write {u}, carry {t}", "{u} लिखो, {t} हासिल", "{u} લખો, {t} હાથ પર"], oWr3: ["Write {s}", "{s} लिखो", "{s} લખો"],
  oNoC: ["Write {u}, no carry", "{u} लिखो, हासिल नहीं", "{u} લખો, હાથ પર નહીં"],
  oNum: ["The number", "संख्या", "સંખ્યા"], oTenN: ["10 × the number", "10 × संख्या", "10 × સંખ્યા"], o99: ["99", "99", "99"],
  saySlide: ["Drag the copy one place left.", "नकल को एक स्थान बाएँ खींचो।", "નકલને એક સ્થાન ડાબે ખેંચો."],
  saySw: ["Flip the switch, then drag the copy.", "स्विच बदलो, फिर नकल खींचो।", "સ્વિચ બદલો, પછી નકલ ખેંચો."],
  saySum: ["From the right, tap the digits of a column.", "दाईं ओर से, एक स्तंभ के अंकों को छुओ।", "જમણેથી, એક સ્તંભના અંકોને સ્પર્શ કરો."],
  sayType: ["Now type their sum, with any carry.", "अब उनका योग लिखो, हासिल हो तो वह भी।", "હવે તેમનો સરવાળો લખો, હાથ પરનો અંક પણ."],
  sayAsk: ["Choose what to do with your sum.", "चुनो कि अपने योग का क्या करें।", "તમારા સરવાળાનું શું કરવું તે પસંદ કરો."],
  saySub: ["Slide the copy, then type the answer.", "नकल खिसकाओ, फिर उत्तर लिखो।", "નકલ ખસેડો, પછી જવાબ લખો."],
  sayPick: ["Think first. Pick an answer.", "पहले सोचो। उत्तर चुनो।", "પહેલાં વિચારો. જવાબ પસંદ કરો."],
  mSwitch: ["Switched to × {m}.", "× {m} पर बदला।", "× {m} પર બદલ્યું."],
  mEdge: ["That is as far as it goes.", "इससे आगे नहीं जा सकती।", "આથી આગળ જઈ શકાય નહીં."],
  mAdd: ["Add again: {x}.", "फिर जोड़ो: {x}।", "ફરી ઉમેરો: {x}."],
  mWhole: ["Type the whole sum, both digits.", "पूरा योग लिखो, दोनों अंक।", "આખો સરવાળો લખો, બંને અંક."],
  mAlone: ["Just {s}: nothing to add.", "सिर्फ़ {s}: जोड़ने को कुछ नहीं।", "ફક્ત {s}: ઉમેરવાનું કંઈ નથી."],
  mColOk: ["{x} = {s}. Next column.", "{x} = {s}। अगला स्तंभ।", "{x} = {s}. આગળનો સ્તંભ."],
  mCarried: ["Write {d}, carry 1. Next column.", "{d} लिखा, 1 हासिल। अगला स्तंभ।", "{d} લખ્યો, 1 હાથ પર. આગળનો સ્તંભ."],
  mRight: ["Go from the right, one column at a time.", "दाईं ओर से, एक-एक स्तंभ करके चलो।", "જમણેથી, એક-એક સ્તંભ કરીને આગળ વધો."],
  mPickFirst: ["First tap the digits of a column.", "पहले एक स्तंभ के अंकों को छुओ।", "પહેલાં એક સ્તંભના અંકોને સ્પર્શ કરો."],
  mStay: ["The units digit stays in this column.", "इकाई का अंक इसी स्तंभ में रहता है।", "એકમનો અંક આ જ સ્તંભમાં રહે છે."],
  mOneBox: ["One box holds only one digit.", "एक खाने में एक ही अंक आता है।", "એક ખાનામાં એક જ અંક આવે છે."],
  mTens: ["The tens digit goes to the next column.", "दहाई का अंक अगले स्तंभ में जाता है।", "દશકનો અંક આગળના સ્તંભમાં જાય છે."],
  mAllIn: ["All columns are filled. Press Check.", "सब स्तंभ भर गए। जाँचें दबाओ।", "બધા સ્તંભ ભરાઈ ગયા. તપાસો દબાવો."],
  rSlide: ["The copy is {n} × {p} = {v}.", "नकल {n} × {p} = {v} है।", "નકલ {n} × {p} = {v} છે."],
  rSum: ["Yes! {q} + {n} = {p}.", "हाँ! {q} + {n} = {p}।", "હા! {q} + {n} = {p}."],
  rSub: ["Yes! {h} − {n} = {p}.", "हाँ! {h} − {n} = {p}।", "હા! {h} − {n} = {p}."],
  rPick99: ["Right! 100 × the number, minus the number.", "सही! 100 × संख्या में से संख्या घटाओ।", "સાચું! 100 × સંખ્યામાંથી સંખ્યા બાદ કરો."],
  missSw: ["Flip the switch to {m} first.", "पहले स्विच को {m} पर करो।", "પહેલાં સ્વિચ {m} પર કરો."],
  missShift: ["Two zeros make 100: slide 2 places.", "दो शून्य = 100: 2 स्थान खिसकाओ।", "બે શૂન્ય = 100: 2 સ્થાન ખસેડો."],
  missSum: ["Check column {c} again.", "स्तंभ {c} फिर जाँचो।", "સ્તંભ {c} ફરી તપાસો."],
  missAns99: ["Not yet. Take {n} away from {h}.", "अभी नहीं। {h} में से {n} घटाओ।", "હજી નહીં. {h} માંથી {n} બાદ કરો."],
  missAway: ["99 = 100 − 1. What is {n} × 1?", "99 = 100 − 1। {n} × 1 कितना है?", "99 = 100 − 1. {n} × 1 કેટલા છે?"],
  ansSlide: ["Here the copy is slid for you.", "यहाँ नकल खिसका दी गई है।", "અહીં નકલ ખસેડી દીધી છે."],
  ansSum: ["The columns are filled for you.", "स्तंभ भर दिए गए हैं।", "સ્તંભ ભરી દીધા છે."],
  ansSub: ["The answer is {p}.", "उत्तर {p} है।", "જવાબ {p} છે."],
  ansAway: ["The number {n} is taken away.", "संख्या {n} घटाई जाती है।", "સંખ્યા {n} બાદ કરાય છે."],
  hSl1: ["11 = 10 + 1. Which two numbers add?", "11 = 10 + 1। कौन-सी दो संख्याएँ जुड़ेंगी?", "11 = 10 + 1. કઈ બે સંખ્યાઓ ઉમેરાશે?"],
  hSl2: ["Put a copy one place to the left.", "एक नकल को एक स्थान बाएँ रखो।", "એક નકલ એક સ્થાન ડાબે મૂકો."],
  hSl3: ["Slide it so {b} sits under {a}.", "इसे ऐसे खिसकाओ कि {b} अंक {a} के नीचे आए।", "તેને એવી રીતે ખસેડો કે {b} અંક {a} ની નીચે આવે."],
  hSw1: ["101 = 100 + 1. How many zeros in 100?", "101 = 100 + 1। 100 में कितने शून्य हैं?", "101 = 100 + 1. 100 માં કેટલાં શૂન્ય છે?"],
  hSw2: ["Flip the switch to 101.", "स्विच को 101 पर करो।", "સ્વિચ 101 પર કરો."],
  hSw3: ["Slide the copy as many places as zeros.", "जितने शून्य, उतने स्थान नकल खिसकाओ।", "જેટલાં શૂન્ય, તેટલાં સ્થાન નકલ ખસેડો."],
  hSu1: ["{m} = {t} + 1: add the number and its copy.", "{m} = {t} + 1: संख्या और उसकी नकल जोड़ो।", "{m} = {t} + 1: સંખ્યા અને તેની નકલ ઉમેરો."],
  hSu2: ["Add each column's digits, from the right.", "दाईं ओर से हर स्तंभ के अंक जोड़ो।", "જમણેથી દરેક સ્તંભના અંકો ઉમેરો."],
  hSu3: ["Column {c} from the right: {x}.", "दाईं ओर से स्तंभ {c}: {x}।", "જમણેથી સ્તંભ {c}: {x}."],
  hSb1: ["Two zeros at the end make 100 ×.", "अंत में दो शून्य लगाने से 100 × बनता है।", "અંતે બે શૂન્ય મૂકવાથી 100 × બને છે."],
  hSb2: ["Slide the copy two places left.", "नकल को दो स्थान बाएँ खिसकाओ।", "નકલને બે સ્થાન ડાબે ખસેડો."],
  hSb3: ["Now take {n} away from {h}.", "अब {h} में से {n} घटाओ।", "હવે {h} માંથી {n} બાદ કરો."],
  hPa1: ["99 is 1 less than 100.", "99, 100 से 1 कम है।", "99, 100 કરતાં 1 ઓછા છે."],
  hPa2: ["Multiply {n} by 100, and by 1.", "{n} को 100 से और 1 से गुणा करो।", "{n} ને 100 વડે અને 1 વડે ગુણો."],
  hPa3: ["{n} × 99 = {n} × 100 − {n} × 1", "{n} × 99 = {n} × 100 − {n} × 1", "{n} × 99 = {n} × 100 − {n} × 1"],
  wT11: ["{m} = {t} + 1, so add the number × {t} and the number.", "{m} = {t} + 1, इसलिए संख्या × {t} और संख्या को जोड़ो।", "{m} = {t} + 1, તેથી સંખ્યા × {t} અને સંખ્યાને ઉમેરો."],
  wT99: ["99 = 100 − 1, so take the number away from 100 × the number.", "99 = 100 − 1, इसलिए 100 × संख्या में से संख्या घटाओ।", "99 = 100 − 1, તેથી 100 × સંખ્યામાંથી સંખ્યા બાદ કરો."],
  w1: ["{n} × {m} = {n} × {t} + {n}", "{n} × {m} = {n} × {t} + {n}", "{n} × {m} = {n} × {t} + {n}"],
  w2: ["{q} + {n} = {p}", "{q} + {n} = {p}", "{q} + {n} = {p}"],
  w3: ["{n} × 99 = 100 × {n} − {n}", "{n} × 99 = 100 × {n} − {n}", "{n} × 99 = 100 × {n} − {n}"],
  w4: ["{h} − {n} = {p}", "{h} − {n} = {p}", "{h} − {n} = {p}"],
  tChk: ["Check: {q} + {n} = {p}", "जाँच: {q} + {n} = {p}", "ચકાસણી: {q} + {n} = {p}"],
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Drag the copy to the left.", "नकल को बाईं ओर खींचो।", "નકલને ડાબી બાજુ ખેંચો."],
  g2: ["From the right, tap the digits of one column.", "दाईं ओर से, एक स्तंभ के अंकों को छुओ।", "જમણેથી, એક સ્તંભના અંકોને સ્પર્શ કરો."],
  g3: ["Type their sum. 10 or more? Choose the carry.", "उनका योग लिखो। 10 या अधिक? हासिल चुनो।", "તેમનો સરવાળો લખો. 10 કે વધુ? હાથ પરનો અંક પસંદ કરો."]
});

/* ---- the rounds: N = the number, mult = the multiplier, need = places the copy slides, ai = position of the right option of the x 99 question ---- */
var RR = [
  { N: 23, mult: 11, need: 1, steps: ["slide", "sum"] },
  { N: 68, mult: 11, need: 1, steps: ["slide", "sum"] },
  { N: 365, mult: 11, need: 1, steps: ["slide", "sum"] },
  { N: 2718, mult: 11, need: 1, steps: ["slide", "sum"] },
  { N: 523, mult: 101, need: 2, sw: [11, 101], steps: ["slide", "sum"] },
  { nums: [47, 623], mult: 99, steps: ["pick", "sub0", "sub1"], ai: 0 }
];
var GM = { P: 104, nc: 3, rh: 90, ry: [0, 0, 0, 0], gx: 214 };   /* the board geometry of the last draw: the pointer code and geo() read it */
var PAIR = { fill: "#FFE9A8", stroke: C.warm };   /* the digits the CHILD tapped */

/* ---- the arithmetic: every digit, carry and product is computed from the number ---- */
function pow10(n) { return Math.pow(10, n); }
function dgs(n) { return String(n).split("").map(Number); }          /* left to right */
function rdig(n) { return dgs(n).reverse(); }                         /* units first */
function numOf(r, id) { return id && id.indexOf("sub") === 0 ? r.nums[+id.slice(3)] : r.N; }
function ncols(r) { return r.nums ? 0 : String(r.N).length + r.need; }
function colsOf(N, shift, nc) {   /* column p (0 = units): the number's digit a, the copy's digit b, the carry in, the sum, its units digit and the carry out */
  var dn = rdig(N), len = dn.length, out = [], cin = 0, p, a, b, s;
  for (p = 0; p < nc; p++) {
    a = p < len ? dn[p] : 0; b = p - shift >= 0 && p - shift < len ? dn[p - shift] : 0; s = a + b + cin;
    out.push({ a: a, b: b, cin: cin, s: s, d: s % 10, co: s >= 10 ? 1 : 0, ha: p < len, hb: p >= shift && p < shift + len });   /* hb: a real copy digit (not a slid-in 0) */
    cin = s >= 10 ? 1 : 0;
  }
  return out;
}
function termsOf(c) { var t = []; if (c.ha) t.push(c.a); if (c.hb) t.push(c.b); if (c.cin) t.push(c.cin); return t; }
function exprOf(c) { return termsOf(c).join(" + "); }
function colsFor(r) { return colsOf(r.N, r.need, ncols(r)); }
function settled(cs, w, c) { return w.digits[c] != null && (!cs[c].co || w.carry[c + 1] === 1); }
function activeCol(cs, w) { for (var c = 0; c < cs.length; c++) if (!settled(cs, w, c)) return c; return cs.length; }
function pairDone(cc, w) { return (!cc.ha || !!w.pk.n) && (!cc.hb || !!w.pk.c); }   /* every real digit of the column has been tapped */
function carryOpts(cc, c) {   /* the carry question for a column whose sum is 10 or more: the right choice first, then moved to place c % 3 */
  var u = cc.d, t = Math.floor(cc.s / 10), o = [{ k: "ok", t: tr("oWr", { u: u, t: t }) },
    u === t ? { k: "nc", t: tr("oNoC", { u: u }) } : { k: "swap", t: tr("oWr", { u: t, t: u }) }, { k: "one", t: tr("oWr3", { s: cc.s }) }];
  var ok = o.shift(); o.splice(c % 3, 0, ok); return o;
}
function shiftObj(r, id, w) {
  if (id === "slide") return { o: w, max: r.need, n: r.N };
  if (id && id.indexOf("sub") === 0) return { o: w.sub[+id.slice(3)], max: 2, n: r.nums[+id.slice(3)] };
  return null;
}

/* ---- the child's actions ---- */
function applyShift(so, s) {   /* the copy lands where the child left it; its value is NOT announced (that is the step's answer) */
  so.o.shift = clampN(Math.round(s), 0, so.max); so.o.dx = null; sfx.fold(); say(stageSay(), "info");
}
function slideBy(d) {
  var r = roundOf(), so = shiftObj(r, stepId(), S.w); if (!so) return;
  var s = clampN(so.o.shift + d, 0, so.max);
  if (s === so.o.shift) { sfx.tick(); say(tr("mEdge"), "info"); return; }
  applyShift(so, s);
}
function setMult(m) { var w = S.w; if (w.mult === m) return; w.mult = m; sfx.tick(); say(tr("mSwitch", { m: m }), "info"); }
function commitCol(w, c, d, carry) { w.digits[c] = d; if (carry) w.carry[c + 1] = 1; w.pk = {}; w.tot = ""; w.ask = 0; w.log.push(c); }
function cellTap(r, w, row, q) {   /* the child picks the digits of a column (a tap again un-picks one) */
  var cs = colsFor(r), c = activeCol(cs, w);
  if (c >= cs.length) { softMiss(tr("mAllIn")); return; }
  if (w.ask) { softMiss(tr("sayAsk")); return; }
  if (q !== c) { softMiss(tr("mRight")); return; }
  if (w.tot !== "") { softMiss(tr("sayType")); return; }
  w.pk[row] = !w.pk[row]; sfx.tick(); say(stageSay(), "info");
}
function sumKey(r, w, k) {   /* the child types the column's whole sum; one that is 10 or more opens the carry question before anything is written */
  var cs = colsFor(r), c = activeCol(cs, w), cc;
  if (c >= cs.length) { softMiss(tr("mAllIn")); return; }
  if (w.ask) { softMiss(tr("sayAsk")); return; }
  cc = cs[c];
  if (!pairDone(cc, w)) { softMiss(tr("mPickFirst")); return; }
  var t = w.tot + String(k), sv = String(cc.s);
  if (sv.indexOf(t) !== 0) { softMiss(cc.s >= 10 && w.tot === "" && k === cc.d ? tr("mWhole") : tr("mAdd", { x: exprOf(cc) })); return; }
  w.tot = t; sfx.tick();
  if (t !== sv) return;
  if (cc.s >= 10) { w.ask = 1; sfx.pop(); say(tr("sayAsk"), "info"); return; }
  commitCol(w, c, cc.d, 0); sfx.pop();
  say(termsOf(cc).length === 1 ? tr("mAlone", { s: cc.s }) : tr("mColOk", { x: exprOf(cc), s: cc.s }), "good");
}
function carryPick(r, w, kind) {
  var cs = colsFor(r), c = activeCol(cs, w), cc = cs[c];
  if (!w.ask || !cc) return;
  if (kind === "ok") { commitCol(w, c, cc.d, 1); sfx.pop(); say(tr("mCarried", { d: cc.d }), "good"); return; }
  softMiss(tr(kind === "swap" ? "mStay" : kind === "one" ? "mOneBox" : "mTens"));
}
function subKey(r, id, w, k) {
  var o = w.sub[+id.slice(3)], cap = String(numOf(r, id) * 100).length;
  if (o.ans === "" && k === 0) return;
  if (o.ans.length >= cap) { sfx.tick(); return; }
  o.ans += String(k); sfx.tick();
}
function pressKey(k) {
  var r = roundOf(), id = stepId(), w = S.w;
  if (id === "sum") sumKey(r, w, k); else if (id.indexOf("sub") === 0) subKey(r, id, w, k);
}
function backKey() {
  var id = stepId(), w = S.w;
  if (id === "sum") {
    if (w.ask) { w.ask = 0; w.tot = w.tot.slice(0, -1); }
    else if (w.tot) w.tot = w.tot.slice(0, -1);
    else if (w.pk.n || w.pk.c) w.pk = {};
    else { var c = w.log.pop(); if (c == null) return; w.digits[c] = null; w.carry[c + 1] = 0; }
    sfx.tick(); say(stageSay(), "info");
  } else if (id.indexOf("sub") === 0) { var o = w.sub[+id.slice(3)]; o.ans = o.ans.slice(0, -1); sfx.tick(); }
}
function clearKey() {
  var id = stepId(), w = S.w;
  if (id === "sum") { w.digits = []; w.carry = []; w.log = []; w.pk = {}; w.tot = ""; w.ask = 0; sfx.tick(); say(stageSay(), "info"); }
  else if (id.indexOf("sub") === 0) { w.sub[+id.slice(3)].ans = ""; sfx.tick(); }
}

/* ---- the x 99 question (asked BEFORE the child does it): options computed from the round, the right one sits at r.ai ---- */
function pickOf(r) {
  var opts = [tr("oTenN"), tr("o99")], ans = tr("oNum"); opts.splice(r.ai, 0, ans);
  return { task: tr("pAway", { n: r.nums[0] }), opts: opts, ans: ans };
}

/* ---- drawing helpers (tool-specific, kept in this file) ---- */
function geom(bw, bh, nc, rows) {
  var m = { P: 104, lx: 44, LW: 170, top: 44, bot: bh - 40, gap: 10, nc: nc };
  m.gx = m.lx + m.LW; m.rh = Math.min(100, Math.floor((m.bot - m.top - 40 - m.gap * (rows - 1)) / rows));
  m.ry = []; for (var i = 0; i < rows; i++) m.ry.push(m.top + i * (m.rh + m.gap));
  m.colX = function (q) { return m.gx + (nc - 1 - q) * m.P + m.P / 2; };
  m.right = m.gx + nc * m.P; m.chkY = m.ry[rows - 1] + m.rh + 10 + 28;
  m.px = bw - 40 - 440; m.kx = bw - 40 - 324;
  return m;
}
function cellBox(g, cx, y, h, o) {
  var w = GM.P - 10;
  el("rect", { x: cx - w / 2, y: y + 3, width: w, height: h - 6, rx: 14, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": o.sw || 3, "stroke-dasharray": o.dash || null, opacity: o.op == null ? null : o.op }, g);
  if (o.t != null && o.t !== "") txt(o.own ? grp(g, { "data-own": "1" }) : g, String(o.t), cx, y + h / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: o.ink || C.ink, weight: BOLD });
}
function rowLabel(g, m, row, key) { txt(g, tr(key), m.lx, m.ry[row] + m.rh / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft, maxw: m.LW - 12, sizes: ["micro"] }); }
function chipRow(g, m, row, text, o) {
  o = o || {}; var h = 56, cy = m.ry[row] + m.rh / 2, w = measure(text, T.micro) + 36;
  el("rect", { x: m.right + 18, y: cy - h / 2, width: w, height: h, rx: h / 2, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": 3 }, g);
  txt(g, text, m.right + 18 + w / 2, cy + T.micro * 0.35, { size: "micro", anchor: "middle", fill: o.ink || C.ink });
}
function bands(g, m) {   /* the column bands behind the boxes: never lit (the child finds the column) */
  for (var p = 0; p < m.nc; p++) el("rect", { x: m.colX(p) - m.P / 2 + 2, y: m.ry[0] - 6, width: m.P - 4, height: m.ry[3] + m.rh - m.ry[0] + 12, rx: 16, fill: "#fff", "fill-opacity": 0.4 }, g);
}
function arrowIcon(dir) {
  return function (gg, cx, cy, col) {
    el("path", { d: "M" + (cx - dir * 22) + " " + cy + " H" + (cx + dir * 22) + " M" + (cx + dir * 6) + " " + (cy - 16) + " L" + (cx + dir * 22) + " " + cy + " L" + (cx + dir * 6) + " " + (cy + 16), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
  };
}
function backIcon(gg, cx, cy, col) {
  el("path", { d: "M" + (cx - 24) + " " + cy + " L" + (cx - 10) + " " + (cy - 18) + " H" + (cx + 22) + " V" + (cy + 18) + " H" + (cx - 10) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 8) + " l14 16 M" + (cx + 12) + " " + (cy - 8) + " l-14 16", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
}
function keypad(g, m, off) {
  var x = m.kx, y = m.top, s = 104, gp = 6, i, k;
  for (i = 0; i < 9; i++) { k = i + 1; bbtn(g, "key:" + k, "digit " + k, x + (i % 3) * (s + gp), y + Math.floor(i / 3) * (s + gp), s, s, String(k), (function (kk) { return function () { pressKey(kk); }; })(k), { kind: "ghost", size: "xl", disabled: off, dim: false }); }
  mkIconBtn(g, "key:back", "delete", x, y + 3 * (s + gp), s, s, backIcon, null, backKey, { kind: "ghost", size: "xl", disabled: off });
  bbtn(g, "key:0", "digit 0", x + s + gp, y + 3 * (s + gp), s, s, "0", function () { pressKey(0); }, { kind: "ghost", size: "xl", disabled: off, dim: false });
  mkIconBtn(g, "key:clear", "clear", x + 2 * (s + gp), y + 3 * (s + gp), s, s, function (gg, cx, cy, col) { turnIcon(gg, cx, cy, col, false, 1.1); }, null, clearKey, { kind: "ghost", size: "xl", disabled: off });
}
function carryPanel(g, m, r, w, cc, c) {   /* the carry question: three choices where the keypad was, plus Back to change the typed sum */
  carryOpts(cc, c).forEach(function (o, i) {
    bbtn(g, "cq:" + i, o.t, m.kx, m.top + i * 116, 324, 104, o.t, function () { carryPick(r, S.w, o.k); }, { kind: "ghost", size: "label", sizes: ["label", "micro"], dim: false });
  });
  mkIconBtn(g, "key:back", "delete", m.kx, m.top + 3 * 116, 104, 104, backIcon, null, backKey, { kind: "ghost", size: "xl" });
}
function slideArrows(g, x, y, w, off, tailRight) {   /* two >=104 arrows: the copy one place to the left / to the right */
  mkIconBtn(g, "sl:left", "slide left", x, y, w, 104, arrowIcon(-1), null, function () { slideBy(1); }, { kind: "primary", size: "xl", disabled: off });
  mkIconBtn(g, "sl:right", "slide right", tailRight ? x + w + 12 : x, tailRight ? y : y + 116, w, 104, arrowIcon(1), null, function () { slideBy(-1); }, { kind: "ghost", size: "xl", disabled: off });
}
function copyHandle(g, m, so, len, off) {   /* the grab target of the copy row: drawn LAST so nothing sits on top of it */
  var shf = so.o.dx != null ? so.o.dx : so.o.shift, x0 = m.colX(shf + len - 1) - m.P / 2, x1 = m.colX(shf) + m.P / 2, cy = m.ry[1] + m.rh / 2;
  var h = grp(g, { "data-drag": "copy" });
  el("rect", { x: m.gx, y: cy - 58, width: m.nc * m.P, height: 116, fill: "transparent" }, h);
  if (!off) el("rect", { x: x0 - 2, y: m.ry[1] - 2, width: x1 - x0 + 4, height: m.rh + 4, rx: 16, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h);
  return h;
}
function cellHit(g, m, row, q, r) {   /* a >=104 finger target over one digit box of the number or the copy */
  var tg = grp(g, { class: "btn" }), cy = m.ry[row === "n" ? 0 : 1] + m.rh / 2;
  el("rect", { x: m.colX(q) - m.P / 2, y: cy - 52, width: m.P, height: 104, fill: "transparent" }, tg);
  mkTap(tg, "cell:" + row + ":" + q, "digit box", A(function () { cellTap(r, S.w, row, q); }), false);
}

function drawAdd(g, bw, bh, r, id, w) {
  var N = r.N, dn = rdig(N), len = dn.length, nc = ncols(r), m = geom(bw, bh, nc, 4), P = m.P, cs = colsFor(r);
  var sl = id === "slide", sm = id === "sum", open = sm && !S.closed, so = sl ? shiftObj(r, id, w) : null;
  var shf = w.dx != null ? w.dx : w.shift, shR = Math.round(shf), ac = sm ? activeCol(cs, w) : -1, cc = open && ac < nc ? cs[ac] : null, typing = cc && pairDone(cc, w), p, cx;
  GM = m;
  var fig = grp(g, { "data-fig": "1" });
  bands(fig, m);
  rowLabel(fig, m, 0, "lblNum"); rowLabel(fig, m, 1, "lblCopy"); rowLabel(fig, m, 2, "lblCarry"); rowLabel(fig, m, 3, "lblSum");
  for (p = 0; p < len; p++) { var pn = open && p === ac && w.pk.n; cellBox(fig, m.colX(p), m.ry[0], m.rh, { t: dn[p], fill: pn ? PAIR.fill : "#fff", stroke: pn ? PAIR.stroke : C.hair, sw: pn ? 5 : 3 }); }
  for (p = 0; p < shR; p++) cellBox(fig, m.colX(p), m.ry[1], m.rh, { t: 0, ink: "#9AA7B8", fill: "#F4F8FD", stroke: "#B8C4D4", dash: "6 8" });
  for (p = 0; p < len; p++) {
    cx = m.gx + (nc - 1 - (p + shf)) * P + P / 2; var pc = open && p + shR === ac && w.pk.c;
    cellBox(fig, cx, m.ry[1], m.rh, { t: dn[p], fill: pc ? PAIR.fill : C.accentPale, stroke: pc ? PAIR.stroke : C.accentLight, ink: C.accentDark, sw: pc ? 5 : 3 });
  }
  for (p = 1; p < nc; p++) {
    var placed = w.carry[p] === 1;
    cellBox(fig, m.colX(p), m.ry[2], m.rh, { t: placed ? 1 : "", fill: placed ? C.warmPale : "#fff", stroke: C.warm, dash: placed ? null : "5 8", ink: C.warmDark, op: sl ? 0.4 : null, own: true });
  }
  for (p = 0; p < nc; p++) {
    var dv = w.digits[p], act = typing && p === ac;
    cellBox(fig, m.colX(p), m.ry[3], m.rh, { t: dv != null ? dv : act ? w.tot : "", fill: "#fff", stroke: act ? C.purple : dv != null ? C.good : C.hair, dash: act ? "6 8" : null, ink: dv != null ? C.goodDark : C.purple, op: sl ? 0.4 : null, own: true });
  }
  chipRow(fig, m, 0, "= " + N);
  if (S.closed) {   /* the copy's value and the working appear only after Check */
    chipRow(fig, m, 1, "= " + N * pow10(shR), { stroke: C.accentLight, fill: C.accentPale, ink: C.accentDark });
    chipRow(fig, m, 3, "= " + N * r.mult, { stroke: C.good, fill: C.goodPale, ink: C.goodDark });
    txt(fig, tr("tChk", { q: N * (r.mult - 1), n: N, p: N * r.mult }), m.lx, m.chkY, { size: "micro", weight: REG, fill: C.goodDark });
  }
  if (open) {
    for (p = 0; p < len; p++) { cellHit(g, m, "n", p, r); cellHit(g, m, "c", p + shR, r); }
    if (w.ask && cc) carryPanel(g, m, r, w, cc, ac); else keypad(g, m, false);
  } else if (sm) keypad(g, m, true);
  if (sl) {
    var off = S.closed, px = m.px, sw = r.sw;
    txt(g, tr("mulBy"), px, 72, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 440, sizes: ["micro"] });
    if (sw) sw.forEach(function (mm, i) { bbtn(g, "sw:" + mm, "multiply by " + mm, px + i * 226, 84, 214, 104, "× " + mm, function () { setMult(mm); }, { kind: "ghost", selected: w.mult === mm, size: "prompt", disabled: off, dim: false }); });
    else pill2(g, px, 96, 214, 64, "× " + r.mult, { size: "prompt", stroke: C.accentLight, fill: C.accentPale, ink: C.accentDark });
    txt(g, tr("slideCap"), px, 252, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 440, sizes: ["micro"] });
    slideArrows(g, px, 268, 214, off, true);
  }
  if (sl && !S.closed) copyHandle(g, m, so, len, false);   /* the handle goes on last */
}
function drawSub(g, bw, bh, r, id, w) {
  var pk = id === "pick", idx = pk ? 0 : +id.slice(3), N = r.nums[idx], o = w.sub[idx], dn = rdig(N), len = dn.length, nc = len + 2, m = geom(bw, bh, nc, 4), P = m.P;
  var shf = o.dx != null ? o.dx : o.shift, shR = Math.round(shf), p, cx, ans = o.ans;
  GM = m; var fig = grp(g, { "data-fig": "1" }); bands(fig, m);
  rowLabel(fig, m, 0, "lblNum"); rowLabel(fig, m, 1, "lblCopy"); rowLabel(fig, m, 2, "lblTake"); rowLabel(fig, m, 3, "lblAns");
  for (p = 0; p < len; p++) cellBox(fig, m.colX(p), m.ry[0], m.rh, { t: dn[p] });
  for (p = 0; p < shR; p++) cellBox(fig, m.colX(p), m.ry[1], m.rh, { t: 0, ink: "#9AA7B8", fill: "#F4F8FD", stroke: "#B8C4D4", dash: "6 8" });
  for (p = 0; p < len; p++) { cx = m.gx + (nc - 1 - (p + shf)) * P + P / 2; cellBox(fig, cx, m.ry[1], m.rh, { t: dn[p], fill: C.accentPale, stroke: C.accentLight, ink: C.accentDark }); }
  if (pk) for (p = 0; p < len; p++) cellBox(fig, m.colX(p), m.ry[2], m.rh, { t: "", stroke: C.coral, dash: "5 8" });   /* the question is what goes here: the row stays empty */
  else {
    for (p = 0; p < len; p++) cellBox(fig, m.colX(p), m.ry[2], m.rh, { t: dn[p], fill: "#FDEDEA", stroke: C.coral, ink: C.coralDark });
    txt(fig, "−", m.colX(len), m.ry[2] + m.rh / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.coral });
    chipRow(fig, m, 2, "= " + N, { stroke: C.coral, ink: C.coralDark });
  }
  for (p = 0; p < nc; p++) {
    var ch = p < ans.length ? ans.charAt(ans.length - 1 - p) : "";
    cellBox(fig, m.colX(p), m.ry[3], m.rh, { t: ch, fill: "#fff", stroke: S.closed && ch !== "" ? C.good : ch !== "" ? C.purple : C.hair, dash: ch === "" ? "5 8" : null, ink: S.closed ? C.goodDark : C.ink, own: true });
  }
  chipRow(fig, m, 0, "= " + N);
  if (S.closed) {   /* the copy's value and the working appear only after Check */
    chipRow(fig, m, 1, "= " + N * pow10(shR), { stroke: C.accentLight, fill: C.accentPale, ink: C.accentDark });
    txt(fig, "100 × " + N + " = " + N * 100, m.lx, m.chkY, { size: "micro", weight: REG, fill: C.accentDark });
  }
  if (!pk) {
    keypad(g, m, S.closed);
    slideArrows(g, m.kx - 116, m.top, 104, S.closed, false);
    if (!S.closed) copyHandle(g, m, shiftObj(r, id, w), len, false);
  }
}
function guideCells(g, cx, cy, digits, o) {   /* the guide's small digit boxes (a picture, not a control) */
  o = o || {}; var s = 50, x0 = cx - digits.length * (s + 6) / 2;
  digits.forEach(function (d, i) {
    var on = o.lit && o.lit.indexOf(i) >= 0;
    el("rect", { x: x0 + i * (s + 6), y: cy - s / 2, width: s, height: s, rx: 9, fill: on ? PAIR.fill : o.fill || "#fff", stroke: on ? PAIR.stroke : o.stroke || C.hair, "stroke-width": 3, "stroke-dasharray": o.dash || null }, g);
    if (d !== "") txt(g, String(d), x0 + i * (s + 6) + s / 2, cy + 11, { size: "micro", anchor: "middle", fill: o.ink || C.ink });
  });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    return { mult: r.sw ? 11 : r.mult, shift: 0, dx: null, drag: null, digits: [], carry: [], log: [], pk: {}, tot: "", ask: 0,
      sub: r.nums ? r.nums.map(function () { return { shift: 0, dx: null, ans: "" }; }) : [] };
  },
  onStep: function (r, id, w) { if (id === "sum") { w.mult = r.mult; w.shift = r.need; w.dx = null; } },
  task: function (r, id, w) {
    if (id === "slide") return r.sw ? tr("tSlide101", { n: r.N }) : tr("tSlide", { n: r.N });
    if (id === "sum") return w && w.ask && !S.closed ? tr("tAsk", { s: w.tot }) : tr("tSum", { n: r.N, m: r.mult });
    if (id.indexOf("sub") === 0) return tr("tSub", { n: numOf(r, id) });
    return pickOf(r).task;
  },
  say: function (r, id, w) {
    if (id === "slide") return tr(r.sw ? "saySw" : "saySlide");
    if (id === "sum") { var cs = colsFor(r), c = activeCol(cs, w); return w.ask ? tr("sayAsk") : c < cs.length && pairDone(cs[c], w) ? tr("sayType") : tr("saySum"); }
    return id.indexOf("sub") === 0 ? tr("saySub") : tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "slide") return w.shift > 0 && w.dx == null;
    if (id === "sum") return activeCol(colsFor(r), w) >= ncols(r) && !w.ask;
    if (id.indexOf("sub") === 0) return w.sub[+id.slice(3)].ans.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "slide") return w.mult !== r.mult ? { kind: "mult" } : w.shift !== r.need ? { kind: "shift" } : null;
    if (id === "sum") {
      var cs = colsFor(r), c;
      for (c = 0; c < cs.length; c++) if (w.digits[c] !== cs[c].d || (cs[c].co && w.carry[c + 1] !== 1)) return { kind: "col", c: c + 1 };
      return null;
    }
    if (id.indexOf("sub") === 0) { var o = w.sub[+id.slice(3)]; return o.shift !== 2 ? { kind: "shift" } : Number(o.ans) !== numOf(r, id) * 99 ? { kind: "ans" } : null; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "slide") { w.mult = r.mult; w.shift = r.need; w.dx = null; w.drag = null; }
    if (id === "sum") {
      var cs = colsFor(r); w.digits = []; w.carry = []; w.log = []; w.pk = {}; w.tot = ""; w.ask = 0;
      cs.forEach(function (c, p) { w.digits[p] = c.d; if (c.co) w.carry[p + 1] = 1; });
    }
    if (id.indexOf("sub") === 0) { var o = w.sub[+id.slice(3)]; o.shift = 2; o.dx = null; o.ans = String(numOf(r, id) * 99); w.drag = null; }
  },
  pick: function (r) { var p = pickOf(r); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return r.nums ? r.nums.map(function (n) { return n + " × 99 = " + n * 99; }).join(", ") : r.N + " × " + r.mult + " = " + r.N * r.mult; },
  secrets: function (r, id) {   /* what must not be on screen before this step's Check */
    if (r.nums) { var ns = id === "pick" ? r.nums : [numOf(r, id)], o = []; ns.forEach(function (n) { o.push(String(n * 99), String(n * 100)); }); return o; }
    var o2 = [String(r.N * r.mult), r.N + " × " + r.mult + " = " + r.N * r.mult];
    if (id === "slide") o2.push(String(r.N * pow10(r.need)));   /* the copy's value is the slide step's answer (its praise names it, after Check) */
    return o2;
  },
  msg: function (r, id, kind, j) {
    if (id === "slide") {
      if (kind === "right") return tr("rSlide", { n: r.N, p: pow10(r.need), v: r.N * pow10(r.need) });
      if (kind === "ans") return tr("ansSlide");
      return j && j.kind === "mult" ? tr("missSw", { m: r.mult }) : tr("missShift");
    }
    if (id === "sum") {
      if (kind === "right") return tr("rSum", { q: r.N * (r.mult - 1), n: r.N, p: r.N * r.mult });
      if (kind === "ans") return tr("ansSum");
      return tr("missSum", { c: j ? j.c : 1 });
    }
    if (id.indexOf("sub") === 0) {
      var n = numOf(r, id);
      if (kind === "right") return tr("rSub", { h: n * 100, n: n, p: n * 99 });
      if (kind === "ans") return tr("ansSub", { p: n * 99 });
      return j && j.kind === "shift" ? tr("missShift") : tr("missAns99", { n: n, h: n * 100 });
    }
    return kind === "right" ? tr("rPick99") : kind === "ans" ? tr("ansAway", { n: r.nums[0] }) : tr("missAway", { n: r.nums[0] });   /* the question is not the last step: the answer is said in words */
  },
  hints: function (r, id, w) {
    if (id === "slide") {
      if (r.sw) return [tr("hSw1"), tr("hSw2"), tr("hSw3")];
      var d = dgs(r.N); return [tr("hSl1"), tr("hSl2"), tr("hSl3", { a: d[0], b: d[1] })];
    }
    if (id === "sum") {
      var cs = colsFor(r), c = Math.min(activeCol(cs, w), cs.length - 1);
      return [tr("hSu1", { m: r.mult, t: r.mult - 1 }), tr("hSu2"), tr("hSu3", { c: c + 1, x: exprOf(cs[c]) })];
    }
    if (id.indexOf("sub") === 0) { var n = numOf(r, id); return [tr("hSb1"), tr("hSb2"), tr("hSb3", { n: n, h: n * 100 })]; }
    return [tr("hPa1"), tr("hPa2", { n: r.nums[0] }), tr("hPa3", { n: r.nums[0] })];
  },
  working: function (r) {
    if (r.nums) {
      var out = [tr("wT99")]; r.nums.forEach(function (n) { out.push(tr("w3", { n: n })); out.push(tr("w4", { h: n * 100, n: n, p: n * 99 })); }); return out;
    }
    return [tr("wT11", { m: r.mult, t: r.mult - 1 }), tr("w1", { n: r.N, m: r.mult, t: r.mult - 1 }), tr("w2", { q: r.N * (r.mult - 1), n: r.N, p: r.N * r.mult })];
  },
  snap: function (r, w, id) {
    var o = { number: r.nums ? r.nums.slice() : r.N, multiplier: r.nums ? 99 : w.mult };
    if (r.nums) o.typed = w.sub.map(function (s) { return s.ans; }); else { o.copyShift = w.shift; o.digitsWritten = w.digits.map(function (x) { return x == null ? null : x; }); o.carriesPlaced = w.carry.map(function (x) { return x === 1 ? 1 : 0; }); o.typing = w.tot; }
    return o;
  },
  solve: function (r, id, w) { if (id !== "pick") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "slide") { w.mult = r.mult; w.shift = r.need > 1 ? 1 : 0; w.dx = null; }
    if (id === "sum") { this.reveal(r, id, w); w.digits[0] = (w.digits[0] + 1) % 10; }
    if (id.indexOf("sub") === 0) { var o = w.sub[+id.slice(3)]; o.shift = 2; o.dx = null; o.ans = numOf(r, id) * 99 === 1 ? "2" : "1"; }
  },
  selfcheck: function () {   /* every product re-derived from the columns, the carry questions, the x 99 subtraction */
    var bad = [], carryRounds = 0;
    RR.forEach(function (r, i) {
      if (r.nums) {
        r.nums.forEach(function (n) { if (n * 100 - n !== n * 99) bad.push("r" + (i + 1) + " " + n + " x 99"); });
        var p = pickOf(r); if (p.opts.indexOf(p.ans) !== r.ai || p.opts.filter(function (x) { return x === p.ans; }).length !== 1) bad.push("r" + (i + 1) + " options");
        return;
      }
      var cs = colsFor(r), v = 0, any = 0;
      cs.forEach(function (c, p) {
        v += c.d * pow10(p);
        if (c.co) { any = 1; var o = carryOpts(c, p).map(function (x) { return x.t; }); if (o.length !== 3 || o[0] === o[1] || o[1] === o[2] || o[0] === o[2]) bad.push("r" + (i + 1) + " carry options col " + p); }
        if (!c.ha && !c.hb) bad.push("r" + (i + 1) + " col " + p + " has no digit to tap");
      });
      if (cs[cs.length - 1].co) bad.push("r" + (i + 1) + " carry out of the last column");
      if (v !== r.N * r.mult || v !== r.N * (r.mult - 1) + r.N) bad.push("r" + (i + 1) + " " + r.N + " x " + r.mult + ": columns give " + v);
      carryRounds += any;
    });
    if (carryRounds < 2) bad.push("fewer than two rounds place a carry");
    return bad;
  },
  guideKey: function () { return "add"; },
  guide: function () { return [{ pic: "drag", t: tr("g1") }, { pic: "tap", t: tr("g2") }, { pic: "type", t: tr("g3") }]; },
  guideArt: function (g, pic, cx, cy) {
    if (pic === "drag") {
      guideCells(g, cx + 28, cy - 28, [6, 8]); guideCells(g, cx - 28, cy + 30, [6, 8], { fill: C.accentPale, stroke: C.accentLight, ink: C.accentDark });
      el("path", { d: "M" + (cx + 60) + " " + (cy + 30) + " H" + (cx + 110) + " M" + (cx + 74) + " " + (cy + 18) + " L" + (cx + 60) + " " + (cy + 30) + " L" + (cx + 74) + " " + (cy + 42), fill: "none", stroke: C.purple, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    } else if (pic === "tap") {
      guideCells(g, cx, cy - 28, ["", 6, 8], { lit: [1] }); guideCells(g, cx, cy + 30, [6, 8, 0], { fill: C.accentPale, stroke: C.accentLight, ink: C.accentDark, lit: [1] });
      el("circle", { cx: cx + 18, cy: cy + 48, r: 11, fill: C.purple, opacity: 0.85 }, g);
    } else {
      guideCells(g, cx - 40, cy + 28, ["14"], { stroke: C.purple, dash: "5 6", ink: C.purple });
      guideCells(g, cx + 60, cy - 30, [1], { fill: C.warmPale, stroke: C.warm, ink: C.warmDark }); guideCells(g, cx + 60, cy + 28, [4], { stroke: C.good, ink: C.goodDark });
      el("path", { d: "M" + (cx - 8) + " " + (cy + 28) + " H" + (cx + 26), fill: "none", stroke: C.inkSoft, "stroke-width": 4, "stroke-linecap": "round" }, g);
    }
  },
  introArt: function (g, x, y, w, h) { txt(g, "23 × 11", x + w / 2, y + h / 2 + 18, { size: "display", anchor: "middle", fill: C.brand }); },
  pointer: function (kind, x, y, name) {
    var r = roundOf(), id = stepId(), w = S.w, so = shiftObj(r, id, w);
    if (!so) return;
    if (kind === "down" && name === "copy") { w.drag = { x0: x, s0: so.o.shift }; so.o.dx = so.o.shift; }
    else if (kind === "move" && w.drag) so.o.dx = clampN(w.drag.s0 + (w.drag.x0 - x) / GM.P, 0, so.max);
    else if ((kind === "up" || kind === "cancel") && w.drag) { var s = so.o.dx != null ? so.o.dx : so.o.shift; w.drag = null; applyShift(so, s); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w;
    if (r.nums) drawSub(g, bw, bh, r, id, w); else drawAdd(g, bw, bh, r, id, w);
  },
  geo: function () {
    var r = roundOf(), id = stepId(), w = S.w, so = shiftObj(r, id, w), m = GM, sh = so ? so.o.shift : w.shift || 0;
    return { P: m.P, nc: m.nc, gx: m.gx, ry: m.ry, rh: m.rh, shift: sh, need: r.need, mult: w.mult, N: r.N,
      copyPt: [m.colX(sh), m.ry[1] + m.rh / 2], colX: m.nc ? [0, 1, 2, 3, 4, 5].map(function (q) { return m.colX(q); }) : [] };
  },
  pillKeys: {
    saySlide: 0, saySw: 0, saySum: 0, sayType: 0, sayAsk: 0, saySub: 0, sayPick: 0, mSwitch: { m: 101 }, mEdge: 0, mAdd: { x: "9 + 9 + 1" }, mWhole: 0, mAlone: { s: 19 },
    mColOk: { x: "9 + 9 + 1", s: 19 }, mCarried: { d: 9 }, mRight: 0, mPickFirst: 0, mStay: 0, mOneBox: 0, mTens: 0, mAllIn: 0,
    rSlide: { n: 2718, p: 100, v: 271800 }, rSum: { q: 27180, n: 2718, p: 29898 }, rSub: { h: 62300, n: 623, p: 61677 }, rPick99: 0, missSw: { m: 101 }, missShift: 0,
    missSum: { c: 5 }, missAns99: { n: 623, h: 62300 }, missAway: { n: 623 }, ansSlide: 0, ansSum: 0, ansSub: { p: 61677 }, ansAway: { n: 623 }, hSl1: 0, hSl2: 0, hSl3: { a: 2, b: 3 }, hSw1: 0, hSw2: 0, hSw3: 0,
    hSu1: { m: 101, t: 100 }, hSu2: 0, hSu3: { c: 5, x: "9 + 9 + 1" }, hSb1: 0, hSb2: 0, hSb3: { n: 623, h: 62300 }, hPa1: 0, hPa2: { n: 623 }, hPa3: { n: 623 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "neighbour_digit_adder" });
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
