// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch6_viral_newtools/class8_ch6_binomial_tile_multiplier.html ("Binomial Tile Multiplier", M2.S4.T4.C28.2D1; the HTML's own id was class8_ch6_binomial_tile_multiplier).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S4.T4.C28.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Binomial Tile Multiplier board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Binomial Tile Multiplier"></svg>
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
/* Binomial Tile Multiplier · M2.S4.T4.C28.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 6 We Distribute, Yet Things Multiply.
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
var TOOL_ID = "M2.S4.T4.C28.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Binomial Tile Multiplier
// KEY: binomial_tile_multiplier
// PICS: hero_binomial

/* NCERT Ganita Prakash Grade 8 ch 6 (Algebraic expressions): the product of two binomials as a rectangle of tiles.
   Learning object: TWO terms times TWO terms is always FOUR regions. The child predicts the piece count BEFORE the cuts are drawn, then MULTIPLIES
   each region (top term x side term, picked from three products) - a region's tiles are laid only after the child's own product is checked -,
   drags every block into the tray for its KIND (a tray holds one kind: that refusal IS "like terms"), presses Combine and reads the expansion off the trays.
   Tiles are drawn at true size: an x tile is 5 unit lengths. A negative term is a red tile with a minus bar that cancels a purple one. */
Object.assign(STR, {
  title: ["Binomial Tile Multiplier", "द्विपद टाइल गुणक", "દ્વિપદી ટાઇલ ગુણક"],
  blurb: ["Multiply each part of the rectangle. Sort the tiles into trays.", "आयत के हर भाग का गुणा करो। टाइलों को ट्रे में छाँटो।", "લંબચોરસના દરેક ભાગનો ગુણાકાર કરો. ટાઇલને ટ્રેમાં ગોઠવો."],
  finishTitle: ["Binomials multiplied with tiles", "टाइलों से द्विपदों का गुणा", "ટાઇલથી દ્વિપદીઓનો ગુણાકાર"],
  kSq: ["Squares", "वर्ग", "ચોરસ"], kSt: ["Strips", "पट्टियाँ", "પટ્ટીઓ"], kUn: ["Units", "इकाइयाँ", "એકમ"],
  kUp: ["Upright strips", "खड़ी पट्टियाँ", "ઊભી પટ્ટીઓ"], kFl: ["Flat strips", "आड़ी पट्टियाँ", "આડી પટ્ટીઓ"],
  combine: ["Combine", "मिलाओ", "ભેગું કરો"], setL: ["Left side", "बायीं भुजा", "ડાબી બાજુ"], setT: ["Top side", "ऊपरी भुजा", "ઉપરની બાજુ"],
  oSquares: ["The squares", "वर्ग टाइलें", "ચોરસ ટાઇલ"], oStrips: ["The strips", "पट्टी टाइलें", "પટ્ટી ટાઇલ"], oUnits: ["The units", "इकाइयाँ", "એકમ"],
  oTwoR: ["Two regions", "दो भाग", "બે ભાગ"], oFourR: ["Four regions", "चार भाग", "ચાર ભાગ"], oThreeR: ["Three regions", "तीन भाग", "ત્રણ ભાગ"],
  oDiff: ["They differ in size", "उनके आकार अलग हैं", "તેમનાં માપ જુદાં છે"], oBig: ["{b} is more than {a}", "{b}, {a} से बड़ा है", "{b}, {a} કરતાં મોટો છે"], oNeg: ["Units are negative", "इकाइयाँ ऋणात्मक हैं", "એકમ ઋણ છે"],
  tPickN: ["Both sides are split in two. How many pieces will the rectangle have?", "दोनों भुजाएँ दो-दो भागों में बँटी हैं। आयत में कितने टुकड़े होंगे?", "બંને બાજુ બે-બે ભાગમાં વહેંચાયેલી છે. લંબચોરસમાં કેટલા ટુકડા થશે?"],
  tPickR: ["The sides are ({l}) and ({t}). How many regions will the rectangle have?", "भुजाएँ ({l}) और ({t}) हैं। आयत में कितने भाग होंगे?", "બાજુઓ ({l}) અને ({t}) છે. લંબચોરસમાં કેટલા ભાગ થશે?"],
  tMul: ["Multiply the two sides of each region. Pick each product, then press Check.", "हर भाग की दोनों भुजाओं का गुणा करो। हर गुणनफल चुनो, फिर जाँचें दबाओ।", "દરેક ભાગની બંને બાજુનો ગુણાકાર કરો. દરેક ગુણાકાર પસંદ કરો, પછી તપાસો દબાવો."],
  tSort: ["Drag each block into its tray. Then press Combine.", "हर ब्लॉक को उसकी ट्रे में खींचो। फिर 'मिलाओ' दबाओ।", "દરેક બ્લૉકને તેની ટ્રેમાં ખેંચો. પછી 'ભેગું કરો' દબાવો."],
  tSet: ["Set the sides so the tiles make {e}.", "भुजाएँ ऐसी रखो कि टाइलों से {e} बने।", "બાજુઓ એવી ગોઠવો કે ટાઇલથી {e} બને."],
  tPickHole: ["For ({l})({t}) a student wrote {e}. Which tiles are missing?", "({l})({t}) के लिए एक छात्र ने {e} लिखा। कौन-सी टाइलें छूट गईं?", "({l})({t}) માટે એક વિદ્યાર્થીએ {e} લખ્યું. કઈ ટાઇલ રહી ગઈ?"],
  tPickCoef: ["What is the coefficient of x in ({l})({t})?", "({l})({t}) में x का गुणांक क्या है?", "({l})({t}) માં x નો સહગુણક શું છે?"],
  tPickExp: ["Expand ({l})({t}). Which one is right?", "({l})({t}) का प्रसार करो। कौन-सा सही है?", "({l})({t}) નો વિસ્તાર કરો. કયું સાચું છે?"],
  tPickLike: ["The trays hold {a} strips and {b} units. Why can they not join as {c}x?", "ट्रे में {a} पट्टियाँ और {b} इकाइयाँ हैं। ये {c}x क्यों नहीं बन सकतीं?", "ટ્રેમાં {a} પટ્ટી અને {b} એકમ છે. તે {c}x કેમ ન બની શકે?"],
  sayN: ["Each side has two parts. Predict!", "हर भुजा के दो भाग हैं। अनुमान लगाओ!", "દરેક બાજુના બે ભાગ છે. અનુમાન કરો!"],
  sayMul: ["Tap a region. Pick its product.", "भाग दबाओ। उसका गुणनफल चुनो।", "ભાગ ટેપ કરો. તેનો ગુણાકાર પસંદ કરો."],
  saySort: ["Drag a block into the tray for its kind.", "ब्लॉक को उसके प्रकार की ट्रे में खींचो।", "બ્લૉકને તેના પ્રકારની ટ્રેમાં ખેંચો."],
  saySet: ["Press + or − to change a side.", "भुजा बदलने के लिए + या − दबाओ।", "બાજુ બદલવા + કે − દબાવો."],
  sayPick: ["Look at the tiles. Pick an answer.", "टाइलें देखो। उत्तर चुनो।", "ટાઇલ જુઓ. જવાબ પસંદ કરો."],
  mAllPicked: ["All four picked. Press Check.", "चारों चुन लिए। जाँचें दबाओ।", "ચારેય પસંદ કર્યા. તપાસો દબાવો."],
  mRefuse: ["A tray holds one kind of tile.", "एक ट्रे में एक ही तरह की टाइल रहती है।", "એક ટ્રેમાં એક જ પ્રકારની ટાઇલ રહે છે."],
  mPlaced: ["Placed: {t}", "रखा: {t}", "મૂક્યું: {t}"],
  mNoSel: ["Tap a block first, then a tray.", "पहले ब्लॉक दबाओ, फिर ट्रे।", "પહેલાં બ્લૉક ટેપ કરો, પછી ટ્રે."],
  mCombined: ["The trays read {e}.", "ट्रे में लिखा है {e}।", "ટ્રેમાં {e} લખ્યું છે."],
  mCancel: ["{n} red strips cancel {n} purple ones.", "{n} लाल पट्टियाँ {n} बैंगनी को काटती हैं।", "{n} લાલ પટ્ટી {n} જાંબલીને કાપે છે."],
  rMul: ["Yes! Four products, four regions.", "हाँ! चार गुणनफल, चार भाग।", "હા! ચાર ગુણાકાર, ચાર ભાગ."],
  rSort: ["Well sorted! One kind in each tray.", "बढ़िया छँटाई! हर ट्रे में एक तरह।", "સરસ ગોઠવણી! દરેક ટ્રેમાં એક પ્રકાર."],
  rYes: ["Yes! {e}", "हाँ! {e}", "હા! {e}"],
  rN: ["Yes, four pieces!", "हाँ, चार टुकड़े!", "હા, ચાર ટુકડા!"],
  rR: ["Yes! Any sizes: still four regions.", "हाँ! कोई भी माप: फिर भी चार भाग।", "હા! કોઈ પણ માપ: છતાં ચાર ભાગ."],
  rHole: ["Right! {s}x was left out.", "सही! {s}x छूट गया।", "સાચું! {s}x રહી ગયું."],
  rCoef: ["Yes! {a} + {b} = {c}.", "हाँ! {a} + {b} = {c}।", "હા! {a} + {b} = {c}."],
  rLike: ["Right! A strip and a unit differ.", "सही! पट्टी और इकाई अलग हैं।", "સાચું! પટ્ટી અને એકમ જુદાં છે."],
  missPick: ["Look at the tiles again.", "टाइलों को फिर देखो।", "ટાઇલને ફરી જુઓ."],
  missN: ["Not yet. Count the parts of each side.", "अभी नहीं। हर भुजा के भाग गिनो।", "હજી નહીં. દરેક બાજુના ભાગ ગણો."],
  missAdd: ["Red: multiply, do not add.", "लाल: गुणा करो, जोड़ो मत।", "લાલ: ગુણાકાર કરો, સરવાળો નહીં."],
  missPow: ["Red: count the x's multiplied.", "लाल: गुणा हुए x गिनो।", "લાલ: ગુણાયેલા x ગણો."],
  missSign: ["Red: check the sign.", "लाल: चिह्न जाँचो।", "લાલ: ચિહ્ન તપાસો."],
  missSet: ["Not yet. Those sides make {e}.", "अभी नहीं। इनसे {e} बनता है।", "હજી નહીં. આ બાજુઓથી {e} બને છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansMul: ["Each region now shows its product.", "हर भाग में अब उसका गुणनफल है।", "દરેક ભાગમાં હવે તેનો ગુણાકાર છે."],
  ansSort: ["Each block is now in its tray.", "हर ब्लॉक अब अपनी ट्रे में है।", "દરેક બ્લૉક હવે તેની ટ્રેમાં છે."],
  ansSet: ["These sides make {e}.", "ये भुजाएँ {e} बनाती हैं।", "આ બાજુઓથી {e} બને છે."],
  hN1: ["Each side has two terms: two parts.", "हर भुजा में दो पद हैं: दो भाग।", "દરેક બાજુમાં બે પદ છે: બે ભાગ."],
  hN2: ["Every top part meets every side part.", "ऊपर का हर भाग बगल के हर भाग से मिलता है।", "ઉપરનો દરેક ભાગ બાજુના દરેક ભાગને મળે છે."],
  hN3: ["2 parts × 2 parts: how many pieces?", "2 भाग × 2 भाग: कितने टुकड़े?", "2 ભાગ × 2 ભાગ: કેટલા ટુકડા?"],
  hR1: ["Count the terms on each side.", "हर भुजा के पद गिनो।", "દરેક બાજુનાં પદ ગણો."],
  hR2: ["Bigger numbers make bigger parts, not more.", "बड़ी संख्या से भाग बड़े होते हैं, ज़्यादा नहीं।", "મોટી સંખ્યાથી ભાગ મોટા થાય, વધુ નહીં."],
  hR3: ["Every top term meets every side term.", "ऊपर का हर पद बगल के हर पद से मिलता है।", "ઉપરનું દરેક પદ બાજુના દરેક પદને મળે છે."],
  hM1: ["A region = its top term × its side term.", "भाग = ऊपर का पद × बगल का पद।", "ભાગ = ઉપરનું પદ × બાજુનું પદ."],
  hM2: ["x × x makes one big square tile.", "x × x से एक बड़ी वर्ग टाइल बनती है।", "x × x થી એક મોટી ચોરસ ટાઇલ બને છે."],
  hM3: ["A number × x makes that many strips.", "संख्या × x से उतनी पट्टियाँ बनती हैं।", "સંખ્યા × x થી એટલી પટ્ટીઓ બને છે."],
  hS1: ["A tray holds one kind of tile only.", "ट्रे में एक ही तरह की टाइल रहती है।", "ટ્રેમાં એક જ પ્રકારની ટાઇલ રહે છે."],
  hS2: ["Squares, strips and units: a tray each.", "वर्ग, पट्टियाँ, इकाइयाँ: हर एक की ट्रे।", "ચોરસ, પટ્ટી, એકમ: દરેકની એક ટ્રે."],
  hS3: ["The {t} block goes in the {k} tray.", "{t} वाला ब्लॉक {k} की ट्रे में जाता है।", "{t} વાળો બ્લૉક {k} ની ટ્રેમાં જાય છે."],
  hS3b: ["All placed. Press Combine now.", "सब रख दिए। अब 'मिलाओ' दबाओ।", "બધું મૂક્યું. હવે 'ભેગું કરો' દબાવો."],
  hSet1: ["Watch the strips and units change.", "पट्टियाँ और इकाइयाँ बदलते देखो।", "પટ્ટી અને એકમ બદલાતાં જુઓ."],
  hSet2: ["The two numbers must add to {s}.", "दोनों संख्याओं का योग {s} होना चाहिए।", "બંને સંખ્યાનો સરવાળો {s} હોવો જોઈએ."],
  hSet3: ["And they must multiply to {p}.", "और उनका गुणनफल {p} होना चाहिए।", "અને તેમનો ગુણાકાર {p} હોવો જોઈએ."],
  hH1: ["Two terms times two terms: 4 products.", "दो पद × दो पद: 4 गुणनफल।", "બે પદ × બે પદ: 4 ગુણાકાર."],
  hH2: ["Which tiles does {e} not have?", "{e} में कौन-सी टाइलें नहीं हैं?", "{e} માં કઈ ટાઇલ નથી?"],
  hH3: ["Check the counts on the right.", "दाईं ओर की गिनती देखो।", "જમણી બાજુની ગણતરી જુઓ."],
  hC1: ["The x term comes from the strips.", "x वाला पद पट्टियों से आता है।", "x વાળું પદ પટ્ટીઓમાંથી આવે છે."],
  hC2: ["Add both kinds of strips.", "दोनों तरह की पट्टियाँ जोड़ो।", "બંને પ્રકારની પટ્ટીઓ ઉમેરો."],
  hC3: ["Add {a} and {b}.", "{a} और {b} जोड़ो।", "{a} અને {b} ઉમેરો."],
  hX1: ["Read all four counts on the right.", "दाईं ओर की चारों गिनती पढ़ो।", "જમણી બાજુની ચારેય ગણતરી વાંચો."],
  hX2: ["Red tiles cancel purple ones.", "लाल टाइलें बैंगनी को काटती हैं।", "લાલ ટાઇલ જાંબલીને કાપે છે."],
  hX3: ["Strips left: {a} − {b}.", "बची पट्टियाँ: {a} − {b}।", "બાકી પટ્ટીઓ: {a} − {b}."],
  hL1: ["Compare a strip with a unit.", "पट्टी और इकाई की तुलना करो।", "પટ્ટી અને એકમની સરખામણી કરો."],
  hL2: ["Do they cover the same area?", "क्या उनका क्षेत्रफल बराबर है?", "શું તેમનું ક્ષેત્રફળ સરખું છે?"],
  hL3: ["Only same-size tiles can join.", "सिर्फ़ बराबर माप की टाइलें जुड़ती हैं।", "ફક્ત સરખા માપની ટાઇલ જોડાય છે."],
  wReg: ["Four regions: {e}", "चार भाग: {e}", "ચાર ભાગ: {e}"],
  wJoin: ["Same-size tiles join: {e}", "बराबर माप की टाइलें जुड़ती हैं: {e}", "સરખા માપની ટાઇલ જોડાય છે: {e}"]
});

/* ---- the algebra: every number on the board comes from these ---- */
var MINUS = "−", SQ2 = "x²", CAP = 25, RAILW = 240;
function sgnN(n) { return n < 0 ? MINUS + Math.abs(n) : String(n); }
function tX(c) { return c === 1 ? "x" : c === -1 ? MINUS + "x" : sgnN(c) + "x"; }
function binom(p, a) { return tX(p) + (a >= 0 ? " + " + a : " " + MINUS + " " + Math.abs(a)); }
function termStr(c, body) { if (!c) return "0"; var m = Math.abs(c); return (c < 0 ? MINUS : "") + (m === 1 && body ? body : m + body); }
function sumStr(list) {   /* [[coefficient, body], ...] -> "x² − 3x + 7x − 21" (zero terms left out, nothing merged) */
  var s = "";
  list.forEach(function (t) { var c = t[0]; if (!c) return; var m = Math.abs(c), b = (m === 1 && t[1]) ? t[1] : m + t[1]; s += s ? (c < 0 ? " " + MINUS + " " : " + ") + b : (c < 0 ? MINUS : "") + b; });
  return s || "0";
}
function expStr(A, B, C) { return sumStr([[A, SQ2], [B, "x"], [C, ""]]); }
function par(f) { return f.charAt(0) === MINUS ? "(" + f + ")" : f; }
function sgS(n) { return n >= 0 ? "+" + n : MINUS + Math.abs(n); }
function SD(w) { return { p: w.L[0], a: w.L[1], q: w.T[0], b: w.T[1] }; }
function sidesR(r) { return r.roots ? { p: 1, a: r.roots[0], q: 1, b: r.roots[1] } : { p: r.L[0], a: r.L[1], q: r.T[0], b: r.T[1] }; }
function regs(s) {   /* the four regions: 0 = x*x, 1 = (left x term)*(top number), 2 = (left number)*(top x term), 3 = number*number */
  return [
    { k: 0, kind: "sq", n: s.p * s.q, nx: s.q, ny: s.p, tw: 5, th: 5, rf: tX(s.p), cf: tX(s.q), body: SQ2 },
    { k: 1, kind: "st", n: s.p * s.b, nx: Math.abs(s.b), ny: s.p, tw: 1, th: 5, rf: tX(s.p), cf: sgnN(s.b), body: "x" },
    { k: 2, kind: "st", n: s.a * s.q, nx: s.q, ny: Math.abs(s.a), tw: 5, th: 1, rf: sgnN(s.a), cf: tX(s.q), body: "x" },
    { k: 3, kind: "un", n: s.a * s.b, nx: Math.abs(s.b), ny: Math.abs(s.a), tw: 1, th: 1, rf: sgnN(s.a), cf: sgnN(s.b), body: "" }
  ];
}
function prodOf(s) { return { A: s.p * s.q, B: s.p * s.b + s.a * s.q, C: s.a * s.b }; }
function expOfSides(s) { var P = prodOf(s); return expStr(P.A, P.B, P.C); }
function termOf(rg) { return termStr(rg.n, rg.body); }
function eqOf(rg) { return par(rg.rf) + " × " + par(rg.cf) + " = " + termOf(rg); }
function regsStr(RG) { return sumStr(RG.map(function (rg) { return [rg.n, rg.body]; })); }
function mulOpts(rg, s, ri) {   /* the three products offered for a region: its product, the SUM of its two sides (adding instead of multiplying), and an x too many / too few or the wrong sign */
  var add, third, tk;
  if (rg.kind === "sq") { add = termStr(s.p + s.q, "x"); third = termStr(rg.n, "x"); tk = "pow"; }
  else if (rg.kind === "st") { add = rg.k === 1 ? sumStr([[s.p, "x"], [s.b, ""]]) : sumStr([[s.a, ""], [s.q, "x"]]); third = rg.n < 0 ? termStr(-rg.n, "x") : termStr(rg.n, SQ2); tk = rg.n < 0 ? "sign" : "pow"; }
  else { add = sgnN(s.a + s.b); third = rg.n < 0 ? sgnN(-rg.n) : termStr(rg.n, "x"); tk = rg.n < 0 ? "sign" : "pow"; }
  var L = [{ v: termOf(rg), k: "ok" }, { v: add, k: "add" }, { v: third, k: tk }], rot = (rg.k * 2 + ri) % 3;
  return L.slice(rot).concat(L.slice(0, rot));
}
function pillList(id, s) {   /* the read-only counts shown beside a question */
  var RG = regs(s), c = function (rg) { return sgnN(rg.n); };
  if (id === "pickHole" || id === "pickExp") return [["kSq", c(RG[0])], ["kUp", c(RG[1])], ["kFl", c(RG[2])], ["kUn", c(RG[3])]];
  if (id === "pickCoef") return [["kUp", c(RG[1])], ["kFl", c(RG[2])]];
  if (id === "pickLike") { var P = prodOf(s); return [["kSt", sgnN(P.B)], ["kUn", sgnN(P.C)]]; }
  return [];
}

var RR = [
  { L: [1, 3], T: [1, 2], steps: ["pickN", "mul", "sort"] },
  { L: [1, 4], T: [1, 2], steps: ["pickR", "mul", "sort"] },
  { L: [1, 6], T: [1, 5], steps: ["mul", "sort", "pickHole"] },
  { L: [2, 3], T: [1, 5], steps: ["mul", "sort", "pickCoef"] },
  { L: [1, 7], T: [1, -3], steps: ["mul", "sort", "pickExp"] },
  { roots: [3, 4], steps: ["set", "pickLike"] }
];
var TK = { sq: "kSq", st: "kSt", un: "kUn" }, TB = { sq: SQ2, st: "x", un: "" };
var KC = { sq: ["#4E81B6", "#1B3A5A"], st: ["#5B55E7", "#3A34B8"], un: ["#F2B705", "#B58500"], neg: ["#E8806D", "#A63E2E"] };
var GEO = { u: 0, regs: [], trays: {}, combine: null }, TRAY = {};

function inkOn(rg) { return rg.n < 0 || rg.kind === "un" ? C.ink : "#fff"; }
function drawTiles(g, rg, x, y, u, op) {   /* the region's tiles at true size (u = one unit length); more than CAP tiles draw as one labelled block */
  var n = Math.abs(rg.n), neg = rg.n < 0, pal = neg ? KC.neg : KC[rg.kind], W = rg.nx * rg.tw * u, H = rg.ny * rg.th * u, tg = grp(g, op != null ? { opacity: op } : {}), ix, iy;
  if (n > CAP) {
    el("rect", { x: x, y: y, width: W, height: H, rx: 6, fill: pal[0], stroke: pal[1], "stroke-width": 3 }, tg);
    txt(tg, (neg ? MINUS : "") + n, x + W / 2, y + H / 2 + 14, { size: "prompt", anchor: "middle", fill: inkOn(rg) });
    return tg;
  }
  for (iy = 0; iy < rg.ny; iy++) for (ix = 0; ix < rg.nx; ix++) {
    var tx = x + ix * rg.tw * u, ty = y + iy * rg.th * u, tw = rg.tw * u, th = rg.th * u;
    el("rect", { x: tx, y: ty, width: tw, height: th, rx: 3, fill: pal[0], stroke: "#fff", "stroke-width": 2.5 }, tg);
    if (neg) { var m = Math.min(tw, th) * 0.28; gline(tg, [tx + tw / 2 - m, ty + th / 2], [tx + tw / 2 + m, ty + th / 2], "#fff", 4); }
  }
  return tg;
}
function trayCount(kd, w) {
  var RG = regs(SD(w)), pos = 0, neg = 0;
  RG.forEach(function (rg) { if (w.placed[rg.k] === kd) { if (rg.n > 0) pos += rg.n; else neg -= rg.n; } });
  return { pos: pos, neg: neg };
}
function allPlaced(w) { return regs(SD(w)).every(function (rg) { return !rg.n || w.placed[rg.k] != null; }); }
function allAnswered(w) { return regs(SD(w)).every(function (rg) { return !rg.n || w.filled[rg.k] || w.ans[rg.k] != null; }); }
function cancelPairs(w) { return ["sq", "st", "un"].reduce(function (a, kd) { var c = trayCount(kd, w); return a + Math.min(c.pos, c.neg); }, 0); }
function trayAt(x, y) { var kd; for (kd in TRAY) { var t = TRAY[kd]; if (x >= t.x && x <= t.x + t.w && y >= t.y && y <= t.y + t.h) return kd; } return null; }
function okW(r, w) {   /* a round state saved by an older build (no products / red marks) is started afresh, never patched: an old one may have its tiles laid */
  if (w && w.ans && w.bad && w.newK) return w;
  return (S.w = ENG.reset(r));
}
function nextOpen(w, from) {   /* the next region still waiting for the child's product, after `from` */
  for (var i = 1; i <= 4; i++) { var k = (from + i) % 4; if (!w.filled[k] && w.ans[k] == null) return k; }
  return -1;
}

function pickProduct(v) {   /* the child's product for the selected region: it is their own value until Check */
  var w = S.w, k = w.msel; if (k < 0 || w.filled[k] || S.closed) return;
  w.ans[k] = v; w.bad = w.bad.filter(function (b) { return b !== k; }); sfx.tick();
  var nk = nextOpen(w, k); if (nk >= 0) w.msel = nk; else say(tr("mAllPicked"), "info");
}
function placeReg(k, kd) {
  var w = S.w, rg = regs(SD(w))[k]; if (!rg || !rg.n || w.placed[k] != null || w.combined || S.closed) return;
  if (rg.kind !== kd) { w.shake = { k: k, at: now() }; w.refuse = { t: kd, at: now() }; sfx.miss(); say(tr("mRefuse"), "miss"); tween(900); return; }   /* a refusal costs no try: it is the lesson */
  w.placed[k] = kd; w.sel = -1; sfx.pop(); say(tr("mPlaced", { t: termOf(rg) }), "good");
}
function placeSel(kd) { var w = S.w; if (w.sel < 0 || w.placed[w.sel] != null) { say(tr("mNoSel"), "info"); return; } placeReg(w.sel, kd); }
function doCombine() {
  var w = S.w; if (w.combined || !allPlaced(w)) return;
  w.combined = true; w.combAt = now(); tween(600); sfx.ok();
  var c = cancelPairs(w); say(c ? tr("mCancel", { n: c }) : tr("mCombined", { e: expOfSides(SD(w)) }), "good");
}
function adj(which, d) { var w = S.w, a = which === "L" ? w.L : w.T; a[1] = clampN(a[1] + d, 0, 9); sfx.tick(); }

function trayDraw(g, kd, x, y, wd, ht) {   /* a tray: every block placed in it is one labelled block (the child's own products); Combine fades them into one term */
  var w = S.w, RG = regs(SD(w)).filter(function (rg) { return rg.n && w.placed[rg.k] === kd; }), tc = trayCount(kd, w), off = S.closed || w.combined, rec = w.refuse && w.refuse.t === kd && now() - w.refuse.at < 900;
  TRAY[kd] = { x: x, y: y, w: wd, h: ht };
  bbtn(g, "tray:" + kd, tr(TK[kd]), x, y, wd, ht, null, function () { placeSel(kd); }, { kind: "ghost", r: 22, disabled: off, dim: false });
  var og = grp(g, { "pointer-events": "none" });
  el("rect", { x: x + 6, y: y + 6, width: wd - 12, height: ht - 12, rx: 17, fill: "none", stroke: rec ? C.coral : KC[kd][0], "stroke-width": rec ? 6 : 3, "stroke-dasharray": "10 8" }, og);
  txt(og, tr(TK[kd]), x + wd / 2, y + 42, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: wd - 20 });
  var bx = x + 18, bw2 = wd - 36, top = y + 60, bh2 = Math.min(84, (ht - 60 - 78 - 10) / 2);
  RG.forEach(function (rg, i) {
    var pal = rg.n < 0 ? KC.neg : KC[kd], by = top + i * (bh2 + 10), bg = grp(og, { opacity: w.combined ? 0.3 : 1 });
    el("rect", { x: bx, y: by, width: bw2, height: bh2, rx: 10, fill: pal[0], stroke: pal[1], "stroke-width": 3 }, bg);
    txt(bg, termOf(rg), bx + bw2 / 2, by + bh2 / 2 + 14, { size: "prompt", anchor: "middle", fill: inkOn(rg), maxw: bw2 - 16, sizes: ["prompt", "label"] });
  });
  if (w.combined) {
    var pa = anim(w.combAt, 500), tg = grp(og, pa ? { class: "np-pop", style: pa } : {});
    txt(tg, termStr(tc.pos - tc.neg, TB[kd]), x + wd / 2, y + ht - 22, { size: "xl", anchor: "middle", fill: C.ink, maxw: wd - 24, sizes: ["xl", "prompt"] });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var f = r.steps.indexOf("mul") < 0;   /* a round that multiplies lays NO tile before the child's product is checked */
    return { L: r.roots ? [1, 1] : r.L.slice(), T: r.roots ? [1, 1] : r.T.slice(), filled: [f, f, f, f], ans: [null, null, null, null], bad: [], msel: 0, newK: [0, 0, 0, 0],
      placed: [null, null, null, null], sel: -1, drag: null, combined: false, combAt: 0, tapAt: 0, shake: null, refuse: null };
  },
  task: function (r, id) {
    var s = sidesR(r), l = binom(s.p, s.a), t = binom(s.q, s.b), P = prodOf(s);
    if (id === "pickN") return tr("tPickN");
    if (id === "pickR") return tr("tPickR", { l: l, t: t });
    if (id === "mul") return tr("tMul");
    if (id === "sort") return tr("tSort");
    if (id === "set") return tr("tSet", { e: expStr(P.A, P.B, P.C) });
    if (id === "pickHole") return tr("tPickHole", { l: l, t: t, e: expStr(P.A, 0, P.C) });
    if (id === "pickCoef") return tr("tPickCoef", { l: l, t: t });
    if (id === "pickExp") return tr("tPickExp", { l: l, t: t });
    return tr("tPickLike", { a: P.B, b: P.C, c: P.B + P.C });
  },
  say: function (r, id) { return id === "pickN" || id === "pickR" ? tr("sayN") : id === "mul" ? tr("sayMul") : id === "sort" ? tr("saySort") : id === "set" ? tr("saySet") : tr("sayPick"); },
  ready: function (r, id, w) { w = okW(r, w); return id === "mul" ? allAnswered(w) : id === "sort" ? w.combined : true; },
  judge: function (r, id, w) {
    if (id === "mul") {   /* each region the child got right is laid with its tiles now; a wrong one is emptied, outlined red and asked again */
      var s = sidesR(r), ri = RR.indexOf(r), bad = [], kind = null;
      regs(s).forEach(function (rg) {
        var k = rg.k; if (!rg.n || w.filled[k]) return;
        if (w.ans[k] === termOf(rg)) { w.filled[k] = true; w.newK[k] = 1; return; }
        bad.push(k); if (!kind) { var o = mulOpts(rg, s, ri).filter(function (x) { return x.v === w.ans[k]; })[0]; kind = o ? o.k : "add"; }
        w.ans[k] = null;
      });
      w.tapAt = now(); tween(450); w.bad = bad;
      if (!bad.length) return null;
      w.msel = bad[0]; return { kind: kind };
    }
    if (id !== "set") return null;
    var P = prodOf(SD(w)), q = prodOf(sidesR(r)); return P.B === q.B && P.C === q.C ? null : { e: expStr(P.A, P.B, P.C) };
  },
  reveal: function (r, id, w) {
    if (id === "mul") { regs(sidesR(r)).forEach(function (rg) { if (!w.filled[rg.k]) w.newK[rg.k] = 1; w.ans[rg.k] = termOf(rg); }); w.filled = [true, true, true, true]; w.bad = []; w.msel = -1; w.tapAt = now(); tween(450); }
    if (id === "sort") { w.filled = [true, true, true, true]; regs(SD(w)).forEach(function (rg) { if (rg.n) w.placed[rg.k] = rg.kind; }); w.combined = true; w.combAt = 0; w.sel = -1; w.drag = null; }
    if (id === "set") { w.L = [1, r.roots[0]]; w.T = [1, r.roots[1]]; }
  },
  pick: function (r, id) {
    var s = sidesR(r), P = prodOf(s), RG = regs(s), o, ans;
    if (id === "pickN") return { opts: ["2", "3", "4"], ans: "4" };
    if (id === "pickR") return { opts: [tr("oThreeR"), tr("oFourR"), tr("oTwoR")], ans: tr("oFourR") };
    if (id === "pickHole") return { opts: [tr("oSquares"), tr("oStrips"), tr("oUnits")], ans: tr("oStrips") };
    if (id === "pickCoef") { o = [P.B, Math.abs(RG[1].n), Math.abs(RG[2].n)].sort(function (a, b) { return a - b; }).map(String); return { opts: o, ans: String(P.B) }; }
    if (id === "pickExp") {
      var up = Math.abs(RG[1].n) + Math.abs(RG[2].n); ans = expStr(P.A, P.B, P.C);
      return { opts: [expStr(P.A, up, P.C), ans, expStr(P.A, P.B, -P.C)], ans: ans };
    }
    return { opts: [tr("oDiff"), tr("oBig", { a: P.B, b: P.C }), tr("oNeg")], ans: tr("oDiff") };
  },
  truth: function (r) { return expOfSides(sidesR(r)); },
  msg: function (r, id, kind, j) {
    var s = sidesR(r), P = prodOf(s), RG = regs(s), e = expStr(P.A, P.B, P.C);
    if (kind === "ans") return id === "set" ? tr("ansSet", { e: e }) : id === "mul" ? tr("ansMul") : id === "sort" ? tr("ansSort") : tr("ansPick");
    if (kind === "miss") return id === "set" ? tr("missSet", { e: j ? j.e : "" }) : id === "mul" ? tr(j && j.kind === "sign" ? "missSign" : j && j.kind === "pow" ? "missPow" : "missAdd") : id === "pickN" || id === "pickR" ? tr("missN") : tr("missPick");
    if (id === "mul") return tr("rMul");
    if (id === "sort") return tr("rSort");
    if (id === "set" || id === "pickExp") return tr("rYes", { e: e });
    if (id === "pickN") return tr("rN");
    if (id === "pickR") return tr("rR");
    if (id === "pickHole") return tr("rHole", { s: P.B });
    if (id === "pickCoef") return tr("rCoef", { a: Math.abs(RG[1].n), b: Math.abs(RG[2].n), c: P.B });
    return tr("rLike");
  },
  hints: function (r, id, w) {
    var s = sidesR(r), P = prodOf(s), RG = regs(s), e = expStr(P.A, 0, P.C), k = -1, i;
    if (id === "pickN") return [tr("hN1"), tr("hN2"), tr("hN3")];
    if (id === "pickR") return [tr("hR1"), tr("hR2"), tr("hR3")];
    if (id === "mul") return [tr("hM1"), tr("hM2"), tr("hM3")];
    if (id === "sort") {
      for (i = 0; i < 4 && k < 0; i++) if (RG[i].n && w.placed[i] == null) k = i;
      return [tr("hS1"), tr("hS2"), k < 0 ? tr("hS3b") : tr("hS3", { t: termOf(RG[k]), k: tr(TK[RG[k].kind]) })];
    }
    if (id === "set") return [tr("hSet1"), tr("hSet2", { s: P.B }), tr("hSet3", { p: P.C })];
    if (id === "pickHole") return [tr("hH1"), tr("hH2", { e: e }), tr("hH3")];
    if (id === "pickCoef") return [tr("hC1"), tr("hC2"), tr("hC3", { a: Math.abs(RG[1].n), b: Math.abs(RG[2].n) })];
    if (id === "pickExp") return [tr("hX1"), tr("hX2"), tr("hX3", { a: RG[2].n, b: Math.abs(RG[1].n) })];
    return [tr("hL1"), tr("hL2"), tr("hL3")];
  },
  working: function (r) { var s = sidesR(r); return [tr("wReg", { e: regsStr(regs(s)) }), tr("wJoin", { e: expOfSides(s) })]; },
  snap: function (r, w, id) { return { leftSide: w.L.slice(), topSide: w.T.slice(), productsPicked: w.ans.slice(), regionsLaid: w.filled.slice(), regionsPlaced: w.placed.slice(), combined: !!w.combined }; },
  secrets: function (r, id, w) {   /* what must not be on screen before the child answers this step */
    if (id === "mul") return regs(sidesR(r)).filter(function (rg) { return rg.n && !w.filled[rg.k]; }).map(termOf).concat([expOfSides(sidesR(r))]);
    if (isPick(id)) return [ENG.pick(r, id).ans];
    return [];   /* sort: the products are the child's own (checked on the step before); Combine is the tool's collecting, as the plan has it */
  },
  selfcheck: function () {   /* every product re-derived by evaluating both sides at three values of x; every offered set has its product exactly once */
    var out = [];
    RR.forEach(function (r, ri) {
      var s = sidesR(r), P = prodOf(s), RG = regs(s);
      [2, 3, 7].forEach(function (x) { var lhs = (s.p * x + s.a) * (s.q * x + s.b), rhs = P.A * x * x + P.B * x + P.C, sum4 = RG.reduce(function (a, rg) { return a + rg.n * (rg.kind === "sq" ? x * x : rg.kind === "st" ? x : 1); }, 0); if (lhs !== rhs || lhs !== sum4) out.push("round " + (ri + 1) + ": expansion wrong at x=" + x); });
      if (r.steps.indexOf("mul") >= 0) RG.forEach(function (rg) {
        var o = mulOpts(rg, s, ri), vs = o.map(function (q) { return q.v; });
        if (vs.filter(function (v) { return v === termOf(rg); }).length !== 1 || vs.some(function (v, i) { return vs.indexOf(v) !== i; })) out.push("round " + (ri + 1) + " region " + rg.k + ": options " + vs.join(" | "));
        if ([tX(s.p), tX(s.q), sgnN(s.a), sgnN(s.b), sgS(s.a), sgS(s.b)].indexOf(termOf(rg)) >= 0) out.push("round " + (ri + 1) + " region " + rg.k + ": product equals a side label");
        if (!rg.n) out.push("round " + (ri + 1) + " region " + rg.k + ": empty region");
      });
    });
    return out;
  },
  solve: function (r, id, w) {
    if (id === "mul") { regs(sidesR(r)).forEach(function (rg) { if (!w.filled[rg.k]) w.ans[rg.k] = termOf(rg); }); w.bad = []; }
    if (id === "sort") this.reveal(r, id, w);
    if (id === "set") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "mul") { var s = sidesR(r), ri = RR.indexOf(r); regs(s).forEach(function (rg) { if (!w.filled[rg.k]) w.ans[rg.k] = mulOpts(rg, s, ri).filter(function (o) { return o.k !== "ok"; })[0].v; }); }
    if (id === "set") { w.L = [1, 1]; w.T = [1, 1]; }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), mm = /^reg(\d)$/.exec(name || ""), k = mm ? +mm[1] : -1;
    if (id === "mul") { if (kind === "up" && !moved && k >= 0 && !w.filled[k]) { w.msel = k; sfx.tick(); } return; }
    if (id !== "sort" || w.combined) return;
    if (kind === "down" && k >= 0 && w.placed[k] == null) { w.drag = { k: k, x: x, y: y }; w.sel = k; }
    else if (kind === "move" && w.drag) { w.drag.x = x; w.drag.y = y; }
    else if (kind === "up" || kind === "cancel") {
      if (w.drag) { var d = w.drag; w.drag = null; if (kind === "up" && moved) { var t = trayAt(x, y); if (t) placeReg(d.k, t); } }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = okW(roundOf(), S.w), id = stepId(), s = SD(w), RG = regs(s), ri = RR.indexOf(r);
    var pre = id === "pickN" || id === "pickR", mul = id === "mul", panel = id === "sort" || id === "set", pills = pillList(id, s).length > 0;
    var wu = 5 * s.q + Math.max(Math.abs(s.b), 0.8), hu = 5 * s.p + Math.max(Math.abs(s.a), 0.8);
    var dEnd = panel ? 700 : pills ? 620 : mul ? bw - 44 - RAILW - 40 : bw - 44, aw = dEnd - 44 - 80, ah = bh - (id === "sort" ? 176 : 130), u = Math.min(aw / wu, ah / hu, 60);
    var ox = 44 + 80 + (aw - wu * u) / 2, oy = 84 + (ah - hu * u) / 2;
    var w0 = 5 * s.q * u, w1 = Math.max(Math.abs(s.b), 0.8) * u, h0 = 5 * s.p * u, h1 = Math.max(Math.abs(s.a), 0.8) * u;
    var RX = [ox, ox + w0, ox, ox + w0], RY = [oy, oy, oy + h0, oy + h0], RW = [w0, w1, w0, w1], RH = [h0, h0, h1, h1];
    var inter = (mul || id === "sort") && !S.closed, sel = mul ? w.msel : w.drag ? w.drag.k : w.sel;
    GEO = { u: u, regs: [], trays: {}, combine: null }; TRAY = {};
    var fg = grp(g, { "data-fig": "1" });
    el("rect", { x: ox, y: oy, width: w0 + w1, height: h0 + h1, fill: "#fff" }, fg);
    /* the four regions - none before the piece count is predicted (the cuts would answer it) */
    if (!pre) RG.forEach(function (rg) {
      var k = rg.k, x = RX[k], y = RY[k], bad = mul && w.bad.indexOf(k) >= 0;
      if (!rg.n || !w.filled[k] || (id === "sort" && w.placed[k] != null)) {
        el("rect", { x: x, y: y, width: RW[k], height: RH[k], rx: 4, fill: !rg.n || w.placed[k] != null ? "none" : "#fff", "fill-opacity": 0.55, stroke: bad ? C.coral : w.placed[k] != null ? C.hair : C.inkSoft, "stroke-width": bad ? 5 : 3, "stroke-dasharray": "10 8" }, fg);
        return;
      }
      var sk = w.shake && w.shake.k === k ? anim(w.shake.at, 500) : null, la = w.newK[k] ? anim(w.tapAt, 350) : null;
      var rgp = grp(fg, sk ? { class: "np-shake", style: sk } : la ? { class: "np-lay", style: la } : {});
      drawTiles(rgp, rg, x, y, u, w.drag && w.drag.k === k ? 0.3 : null);
      var lab = termOf(rg), lw = measure(lab, T.label) + 16;
      if (Math.abs(rg.n) <= CAP && RW[k] >= lw && RH[k] >= 44 && !(w.drag && w.drag.k === k)) { var lt = txt(rgp, lab, x + RW[k] / 2, y + RH[k] / 2 + 11, { size: "label", anchor: "middle", fill: inkOn(rg) }); lt.setAttribute("stroke", rg.n < 0 ? KC.neg[0] : KC[rg.kind][0]); lt.setAttribute("stroke-width", 7); lt.setAttribute("paint-order", "stroke"); lt.setAttribute("stroke-linejoin", "round"); }
    });
    /* the cuts (drawn only once the piece count has been predicted) and the outline */
    if (!pre) { gline(fg, [ox + w0, oy], [ox + w0, oy + h0 + h1], C.ink, 4); gline(fg, [ox, oy + h0], [ox + w0 + w1, oy + h0], C.ink, 4); }
    el("rect", { x: ox, y: oy, width: w0 + w1, height: h0 + h1, fill: "none", stroke: C.ink, "stroke-width": 5 }, fg);
    if (sel >= 0 && inter && (mul ? !w.filled[sel] : w.placed[sel] == null) && RG[sel].n) el("rect", { x: RX[sel] - 5, y: RY[sel] - 5, width: RW[sel] + 10, height: RH[sel] + 10, rx: 6, fill: "none", stroke: mul && w.bad.indexOf(sel) >= 0 ? C.coral : C.accentDark, "stroke-width": 6 }, fg);
    if (mul) w.bad.forEach(function (k) { if (k !== sel && !w.filled[k]) el("rect", { x: RX[k] + 7, y: RY[k] + 7, width: RW[k] - 14, height: RH[k] - 14, rx: 4, fill: "none", stroke: C.coral, "stroke-width": 5, "stroke-dasharray": "12 8" }, fg); });   /* the regions to multiply again */
    /* the two sides, term by term (the two terms of the selected region in blue) */
    var hc = mul && inter && sel >= 0 && !w.filled[sel] ? sel % 2 : -1, hr = hc >= 0 ? sel >> 1 : -1, lc = function (on) { return on ? C.accent : C.ink; };
    gline(fg, [ox + 4, oy - 8], [ox + w0 - 4, oy - 8], C.inkSoft, 3); gline(fg, [ox + w0 + 4, oy - 8], [ox + w0 + w1 - 4, oy - 8], C.inkSoft, 3);
    gline(fg, [ox - 8, oy + 4], [ox - 8, oy + h0 - 4], C.inkSoft, 3); gline(fg, [ox - 8, oy + h0 + 4], [ox - 8, oy + h0 + h1 - 4], C.inkSoft, 3);
    txt(fg, tX(s.q), ox + w0 / 2, oy - 20, { size: "label", anchor: "middle", fill: lc(hc === 0) }); txt(fg, sgS(s.b), ox + w0 + w1 / 2, oy - 20, { size: "label", anchor: "middle", fill: lc(hc === 1) });
    txt(fg, tX(s.p), ox - 20, oy + h0 / 2 + 11, { size: "label", anchor: "end", fill: lc(hr === 0) }); txt(fg, sgS(s.a), ox - 20, oy + h0 + h1 / 2 + 11, { size: "label", anchor: "end", fill: lc(hr === 1) });
    /* the child's own products, written in the regions they picked them for (no tiles until Check) */
    if (mul) RG.forEach(function (rg) {
      var k = rg.k; if (w.filled[k] || w.ans[k] == null) return;
      chip(grp(fg, { "data-own": "1" }), RX[k] + RW[k] / 2, RY[k] + RH[k] / 2, w.ans[k], { size: "label", h: 52, stroke: k === sel ? C.accent : C.hair, ink: C.accentDark });
    });
    /* the readout: the block picked up, named from its two sides (its product is the child's own, checked on the step before) */
    if (id === "sort" && sel >= 0 && inter && RG[sel].n && w.placed[sel] == null) chip(g, (44 + dEnd) / 2, bh - 62, eqOf(RG[sel]), { size: "micro", minw: 200 });
    /* the panel */
    var px = 740, pw = bw - 44 - px, py = 56, tH = bh - py - 16 - 104 - 34, tw3 = (pw - 40) / 3;
    if (mul && inter && sel >= 0 && !w.filled[sel]) {   /* the slim rail: the selected region's two terms and three products to pick from */
      var rx = bw - 40 - RAILW, top = 46, rg0 = RG[sel], y0 = top + 64, bhh = Math.min(120, (bh - 34 - y0 - 24) / 3);
      txt(g, par(rg0.rf) + " × " + par(rg0.cf) + " =", rx + RAILW / 2, top + 40, { size: "prompt", anchor: "middle", fill: C.accentDark, maxw: RAILW, sizes: ["prompt", "label", "micro"] });
      mulOpts(rg0, s, ri).forEach(function (o, i) {
        bbtn(g, "opt:" + o.v, o.v, rx, y0 + i * (bhh + 12), RAILW, bhh, o.v, function () { pickProduct(o.v); }, { kind: "ghost", selected: w.ans[sel] === o.v, size: "prompt", r: 22 });
      });
    } else if (id === "sort") {
      ["sq", "st", "un"].forEach(function (kd, j) { trayDraw(g, kd, px + j * (tw3 + 20), py, tw3, tH); GEO.trays[kd] = { cx: px + j * (tw3 + 20) + tw3 / 2, cy: py + tH / 2 }; });
      GEO.combine = { cx: px + pw / 2, cy: py + tH + 16 + 52 };
      bbtn(g, "combine", "Combine", px, py + tH + 16, pw, 104, tr("combine"), doCombine, { kind: "primary", size: "prompt", disabled: S.closed || w.combined || !allPlaced(w) });
    } else if (id === "set") {
      var sw = 400, P = prodOf(s);
      txt(g, tr("setL"), px, 58, { size: "micro", weight: REG, fill: C.inkSoft });
      stepper(g, "setL", px, 72, sw, 104, binom(1, w.L[1]), function () { adj("L", -1); }, function () { adj("L", 1); }, { off: S.closed, minusOff: w.L[1] <= 0, plusOff: w.L[1] >= 9 });
      txt(g, tr("setT"), px, 220, { size: "micro", weight: REG, fill: C.inkSoft });
      stepper(g, "setT", px, 234, sw, 104, binom(1, w.T[1]), function () { adj("T", -1); }, function () { adj("T", 1); }, { off: S.closed, minusOff: w.T[1] <= 0, plusOff: w.T[1] >= 9 });
      chip(g, px + sw / 2, 388, expStr(P.A, P.B, P.C), { size: "prompt", minw: sw, h: 72 });
    } else if (pills) {
      pillList(id, s).forEach(function (pl, j) { pill2(g, 646, 50 + j * 88, bw - 44 - 646, 76, tr(pl[0]) + ": " + pl[1], { size: "micro" }); });
    }
    /* handles are drawn LAST so nothing sits on top of a press (a finger target of at least 104 units) */
    RG.forEach(function (rg) {
      var k = rg.k; if (!inter || !rg.n || (mul && w.filled[k]) || (id === "sort" && w.placed[k] != null)) return;
      var pad = Math.max(0, (TOUCH - RW[k]) / 2), pady = Math.max(0, (TOUCH - RH[k]) / 2), hg = grp(g, { "data-drag": "reg" + k });
      el("rect", { x: RX[k] - pad, y: RY[k] - pady, width: RW[k] + 2 * pad, height: RH[k] + 2 * pady, fill: "transparent" }, hg);
      GEO.regs[k] = { k: k, cx: RX[k] + RW[k] / 2, cy: RY[k] + RH[k] / 2, w: RW[k], h: RH[k] };
    });
    if (w.drag && id === "sort") {   /* the block being carried */
      var dr = RG[w.drag.k], gw = dr.nx * dr.tw * u, gh = dr.ny * dr.th * u, gx = clampN(w.drag.x - gw / 2, 30, bw - 30 - gw), gy = clampN(w.drag.y - gh / 2, 30, bh - 30 - gh);
      drawTiles(g, dr, gx, gy, u, 0.88).setAttribute("pointer-events", "none");
    }
  },
  geo: function () { return GEO; },
  pillKeys: { sayN: 0, sayMul: 0, saySort: 0, saySet: 0, sayPick: 0, mAllPicked: 0, mRefuse: 0, mPlaced: { t: "−21" }, mNoSel: 0, mCombined: { e: "x² + 11x + 30" }, mCancel: { n: 3 },
    rMul: 0, rSort: 0, rYes: { e: "x² + 4x − 21" }, rN: 0, rR: 0, rHole: { s: 11 }, rCoef: { a: 10, b: 3, c: 13 }, rLike: 0,
    missPick: 0, missN: 0, missAdd: 0, missPow: 0, missSign: 0, missSet: { e: "x² + 10x + 25" }, ansPick: 0, ansMul: 0, ansSort: 0, ansSet: { e: "x² + 7x + 12" },
    hN1: 0, hN2: 0, hN3: 0, hR1: 0, hR2: 0, hR3: 0, hM1: 0, hM2: 0, hM3: 0, hS1: 0, hS2: 0, hS3: { t: "2x", k: "Strips" }, hS3b: 0, hSet1: 0, hSet2: { s: 7 }, hSet3: { p: 12 },
    hH1: 0, hH2: { e: "x² + 30" }, hH3: 0, hC1: 0, hC2: 0, hC3: { a: 10, b: 3 }, hX1: 0, hX2: 0, hX3: { a: 7, b: 3 }, hL1: 0, hL2: 0, hL3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "binomial_tile_multiplier" });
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
