// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch5_viral_newtools/class8_ch5_remainder_rows.html ("Remainder Rows: Sums and Conditions", M1.S13.T13.C49.2D1; the HTML's own id was class8_ch5_remainder_rows).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S13.T13.C49.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Remainder Rows: Sums and Conditions board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Remainder Rows: Sums and Conditions"></svg>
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
/* Remainder Rows: Sums and Conditions · M1.S13.T13.C49.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 5.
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
var TOOL_ID = "M1.S13.T13.C49.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Remainder Rows: Sums and Conditions
// KEY: remainder_rows
// PICS: hero_remrows

/* NCERT Ganita Prakash Grade 8 ch 5 "Number Play", "What Remains?" (slot M1.S13.T13.C49.2D1).
   Learning object: a number laid out in ROWS of d dots - full rows plus the dots left over. Only the leftovers matter when numbers are joined
   or taken away; a strip of numbers sieved for several remainder conditions repeats every LCM of the divisors. Six cards = six rounds.
   The child does every step being taught: drags the leftover row of each number, predicts the leftover of a sum / difference (a miss joins the
   leftover dots and the child drags them into a row of d), and finds the sieved numbers by tapping them. Counts appear only after Check. */
Object.assign(STR, {
  title: ["Remainder Rows: Sums and Conditions", "शेषफल की पंक्तियाँ: योग और शर्तें", "શેષની હરોળ: સરવાળો અને શરતો"],
  blurb: ["Lay numbers in rows. Join the leftover dots.", "संख्याओं को पंक्तियों में सजाओ। बचे बिंदु जोड़ो।", "સંખ્યાઓને હરોળમાં ગોઠવો. વધેલા બિંદુ જોડો."],
  finishTitle: ["Only the leftovers matter", "सिर्फ़ बचे हुए बिंदु मायने रखते हैं", "ફક્ત વધેલા બિંદુ મહત્ત્વના છે"],
  /* words */
  rowsOf: ["Rows of {d}", "{d} की पंक्तियाँ", "{d}ની હરોળ"],
  row1: ["{n} row", "{n} पंक्ति", "{n} હરોળ"], rowsN: ["{n} rows", "{n} पंक्तियाँ", "{n} હરોળ"],
  cnt: ["{k} + {l} left", "{k} + {l} बचे", "{k} + {l} બાકી"],
  leftW: ["+ {n} left", "+ {n} बचे", "+ {n} બાકી"], leftN: ["{n} left", "{n} बचे", "{n} બાકી"],
  leftoverQ: ["Leftover:", "बचे:", "બાકી:"], moreRows: ["more full rows", "और पूरी पंक्तियाँ", "વધુ પૂરી હરોળ"],
  newRow: ["new row", "नई पंक्ति", "નવી હરોળ"], noRow: ["no new row", "नई पंक्ति नहीं", "નવી હરોળ નથી"], dragHere: ["Drag dots here", "बिंदु यहाँ खींचो", "બિંદુ અહીં ખેંચો"],
  tapOr: ["Tap an orange dot", "नारंगी बिंदु दबाओ", "નારંગી બિંદુ ટેપ કરો"],
  joinHere: ["The leftover dots will gather here.", "बचे हुए बिंदु यहाँ इकट्ठे होंगे।", "વધેલા બિંદુ અહીં ભેગા થશે."],
  dotsSum: ["{a} + {b} = {t} dots", "{a} + {b} = {t} बिंदु", "{a} + {b} = {t} બિંદુ"],
  dotsTake: ["Take {b} dots from {a}", "{a} में से {b} बिंदु", "{a} માંથી {b} બિંદુ"],
  chosenN: ["Chosen: {n} of 4", "चुनीं: 4 में से {n}", "પસંદ: 4 માંથી {n}"],
  lcmOf: ["LCM of {l} = {m}", "{l} का ल.स.प. = {m}", "{l} નો લ.સા.અ. = {m}"],
  and: ["and", "और", "અને"], every: ["Every {n}", "हर {n} पर", "દર {n} પછી"], bothF: ["Both", "दोनों", "બંને"],
  tapLay: ["Tap to lay out", "दबाकर सजाओ", "ટેપ કરીને ગોઠવો"], yourNum: ["Your number", "तुम्हारी संख्या", "તમારી સંખ્યા"],
  capSieve: ["Leftover {r} on ÷ {l}", "÷ {l} पर शेष {r}", "÷ {l} પર શેષ {r}"],
  /* tasks */
  tFind: ["Rows of {d}. How many dots of {a} and {b} are left over?", "{d} की पंक्तियाँ। {a} और {b} में कितने बिंदु बचते हैं?", "{d}ની હરોળ. {a} અને {b} માં કેટલા બિંદુ વધે છે?"],
  tJoin: ["Rows of {d}. Predict the leftover of {p} + {q}.", "{d} की पंक्तियाँ। {p} + {q} में कितने बचेंगे?", "{d}ની હરોળ. {p} + {q} માં કેટલા બાકી રહેશે?"],
  tTake: ["Rows of {d}. Predict the leftover of {p} − {q}.", "{d} की पंक्तियाँ। {p} − {q} में कितने बचेंगे?", "{d}ની હરોળ. {p} − {q} માં કેટલા બાકી રહેશે?"],
  tJoin2: ["Now add {q} to {p}. Predict the leftover.", "अब {p} में {q} जोड़ो। कितने बचेंगे?", "હવે {p} માં {q} ઉમેરો. કેટલા બાકી રહેશે?"],
  tSieve: ["{lo} to {hi}: tap the first four that leave {r} on ÷ {l}.", "{lo} से {hi}: ÷ {l} पर {r} बचाने वाली पहली चार दबाओ।", "{lo} થી {hi}: ÷ {l} પર {r} બાકી રાખતી પહેલી ચાર ટેપ કરો."],
  tForm1: ["Which form fits every number that stays?", "बची हुई हर संख्या किस रूप की है?", "રહેલી દરેક સંખ્યા કયા સ્વરૂપની છે?"],
  tAll: ["Any three numbers leave {r} in rows of {d}. Join them: what is left?", "तीन संख्याएँ {d} की पंक्तियों में {r} बचाती हैं। जोड़ने पर कितने बचेंगे?", "ત્રણ સંખ્યાઓ {d}ની હરોળમાં {r} બાકી રાખે. જોડતાં કેટલા બાકી રહેશે?"],
  tLay: ["Tap each card to lay the number out in rows of {d}.", "हर कार्ड दबाकर संख्या को {d} की पंक्तियों में सजाओ।", "દરેક કાર્ડ ટેપ કરીને સંખ્યાને {d}ની હરોળમાં ગોઠવો."],
  tForm2: ["Which form always leaves {r} in rows of {d}?", "कौन-सा रूप {d} की पंक्तियों में हमेशा {r} बचाता है?", "કયું સ્વરૂપ {d}ની હરોળમાં હંમેશાં {r} બાકી રાખે?"],
  tSeq: ["Rows of {d}, {r} left: {s}, … Type the next number.", "{d} की पंक्तियाँ, {r} बचे: {s}, … अगली संख्या लिखो।", "{d}ની હરોળ, {r} બાકી: {s}, … પછીની સંખ્યા લખો."],
  tMult: ["Which number that stays is a multiple of {m}? Type it.", "बची हुई कौन-सी संख्या {m} का गुणज है? लिखो।", "રહેલી કઈ સંખ્યા {m}નો ગુણક છે? લખો."],
  tRep: ["How far apart are the neighbours that stay?", "बची हुई पास-पास की संख्याओं में कितना अंतर है?", "રહેલી પાસપાસેની સંખ્યાઓ વચ્ચે કેટલું અંતર છે?"],
  /* the pill on entering a step */
  sayFind: ["Drag each handle to set the leftover dots.", "हर हैंडल खींचकर बचे बिंदु भरो।", "દરેક હેન્ડલ ખેંચીને વધેલા બિંદુ ભરો."],
  sayPred: ["Pick the leftover, then press Check.", "बचे बिंदु चुनो, फिर जाँचें दबाओ।", "વધેલા બિંદુ પસંદ કરો, પછી તપાસો દબાવો."],
  saySieve: ["Tap a number to mark it. Tap again to undo.", "संख्या दबाकर चुनो। फिर दबाकर हटाओ।", "સંખ્યા ટેપ કરી પસંદ કરો. ફરી ટેપ કરી કાઢો."],
  sayLay: ["Tap a card to lay it out.", "कार्ड दबाकर सजाओ।", "કાર્ડ ટેપ કરીને ગોઠવો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  sayKey: ["Use the keypad to type your answer.", "कीपैड से उत्तर लिखो।", "કીપેડથી જવાબ લખો."],
  /* right */
  rFind: ["{p} leaves {x}, {q} leaves {y}.", "{p} में {x} और {q} में {y} बचे।", "{p} માં {x} અને {q} માં {y} બાકી."],
  rJoin: ["Yes! {a} + {b} = {t} dots, so {l} left.", "सही! {a} + {b} = {t} बिंदु, तो {l} बचे।", "સાચું! {a} + {b} = {t} બિંદુ, એટલે {l} બાકી."],
  rTake: ["Yes! {p} − {q} leaves {l}.", "सही! {p} − {q} में {l} बचे।", "સાચું! {p} − {q} માં {l} બાકી."],
  rSieve: ["Yes! Each leaves {r} on ÷ {l}.", "सही! हर एक ÷ {l} पर {r} बचाती है।", "સાચું! દરેક ÷ {l} પર {r} બાકી રાખે છે."],
  rForm1: ["Right! Every one is {f}.", "सही! हर संख्या {f} है।", "સાચું! દરેક સંખ્યા {f} છે."],
  rForm2: ["Right! {f} always leaves {r}.", "सही! {f} में हमेशा {r} बचे।", "સાચું! {f} માં હંમેશાં {r} બાકી."],
  rAll: ["Right! {t} dots fill a row of {d}.", "सही! {t} बिंदु से {d} की पंक्ति भरी।", "સાચું! {t} બિંદુથી {d}ની હરોળ ભરાઈ."],
  rLay: ["All laid out. Compare the leftovers.", "सब सज गईं। बचे बिंदुओं की तुलना करो।", "બધી ગોઠવાઈ. વધેલા બિંદુ સરખાવો."],
  rSeq: ["Yes! Add {d} each time.", "सही! हर बार {d} जोड़ो।", "સાચું! દર વખતે {d} ઉમેરો."],
  rMult: ["Yes! {n} = {m} × {q}.", "सही! {n} = {m} × {q}।", "સાચું! {n} = {m} × {q}."],
  rRep: ["Right! They repeat every {n}.", "सही! ये हर {n} पर दोहराती हैं।", "સાચું! તે દર {n} પછી ફરી આવે છે."],
  /* miss */
  mFind: ["Not {x} for {n}. Fill full rows of {d} first.", "{n} के लिए {x} नहीं। पहले पूरी पंक्तियाँ भरो।", "{n} માટે {x} નહીં. પહેલાં {d}ની પૂરી હરોળ ભરો."],
  mJoin: ["Not {x}. Drag the dots into a row of {d}.", "{x} नहीं। बिंदुओं को {d} की पंक्ति में खींचो।", "{x} નહીં. બિંદુને {d}ની હરોળમાં ખેંચો."],
  mTake: ["Not {x}. Tap each orange dot to take it.", "{x} नहीं। हर नारंगी बिंदु दबाकर हटाओ।", "{x} નહીં. દરેક નારંગી બિંદુ ટેપ કરી કાઢો."],
  mSvBad: ["{n} ÷ {v} leaves {x}, not {r}.", "{n} ÷ {v} में {x} बचते हैं, {r} नहीं।", "{n} ÷ {v} માં {x} બાકી રહે, {r} નહીં."],
  mSvSmall: ["All leave {r}, but a smaller one is missing.", "सब में {r} बचते हैं, पर एक छोटी छूट गई।", "બધામાં {r} બાકી, પણ એક નાની રહી ગઈ."],
  mPick: ["Look at the board again.", "बोर्ड को फिर देखो।", "બોર્ડ ફરી જુઓ."],
  mNum: ["Not quite. Look at the pattern.", "ठीक नहीं। पैटर्न देखो।", "બરાબર નથી. પેટર્ન જુઓ."],
  mFour: ["Four only. Tap one again to undo.", "सिर्फ़ चार। हटाने को फिर दबाओ।", "ફક્ત ચાર. કાઢવા ફરી ટેપ કરો."],
  mFull: ["Enough digits already.", "अंक काफ़ी हैं।", "અંક પૂરતા છે."],
  mRowFull: ["This row is full.", "यह पंक्ति भर गई।", "આ હરોળ ભરાઈ ગઈ."],
  /* answer shown after two misses */
  aFind: ["The leftover dots are filled in.", "बचे बिंदु भर दिए हैं।", "વધેલા બિંદુ ભરી દીધા છે."],
  aJoin: ["Regrouped: {l} left.", "फिर बाँटने पर {l} बचे।", "ફરી વહેંચતાં {l} બાકી."],
  aTake: ["Taken away: {l} left.", "हटाने पर {l} बचे।", "કાઢતાં {l} બાકી."],
  aTap: ["These are the first four.", "ये रहीं पहली चार।", "આ રહી પહેલી ચાર."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  aNum: ["The number is {n}.", "संख्या {n} है।", "સંખ્યા {n} છે."],
  /* hints */
  hFd1: ["How many dots fill the full rows?", "पूरी पंक्तियों में कितने बिंदु हैं?", "પૂરી હરોળમાં કેટલા બિંદુ છે?"],
  hFd2: ["Take those dots away from the number.", "उन बिंदुओं को संख्या में से घटाओ।", "તે બિંદુ સંખ્યામાંથી બાદ કરો."],
  hFd3: ["{d} × {k} = {m}. {n} − {m} = ?", "{d} × {k} = {m}। {n} − {m} = ?", "{d} × {k} = {m}. {n} − {m} = ?"],
  hJ1: ["How many dots are left over in each?", "हर संख्या में कितने बिंदु बचे हैं?", "દરેકમાં કેટલા બિંદુ વધ્યા છે?"],
  hJ2: ["Join only the leftovers. Regroup them.", "सिर्फ़ बचे बिंदु जोड़ो। पंक्ति बनाओ।", "ફક્ત વધેલા બિંદુ જોડો. હરોળ બનાવો."],
  hJ3: ["{a} + {b} = {t} dots. Can they fill a row of {d}?", "{a} + {b} = {t} बिंदु। क्या {d} की पंक्ति भरती है?", "{a} + {b} = {t} બિંદુ. શું {d}ની હરોળ ભરાય?"],
  hT2: ["Take the smaller leftover from the larger.", "बड़े बचे हुए में से छोटा घटाओ।", "મોટા વધેલામાંથી નાનું બાદ કરો."],
  hT3: ["{a} dots, take away {b}. How many stay?", "{a} बिंदु में से {b} हटाओ। कितने बचे?", "{a} બિંદુમાંથી {b} કાઢો. કેટલા રહ્યા?"],
  hSv1: ["Which numbers leave {r} on ÷ {m}?", "÷ {m} पर कौन-सी संख्याएँ {r} बचाती हैं?", "÷ {m} પર કઈ સંખ્યાઓ {r} બાકી રાખે?"],
  hSv2: ["On ÷ {m}: {s}, … Test each one.", "÷ {m} पर: {s}, … हर एक जाँचो।", "÷ {m} પર: {s}, … દરેક તપાસો."],
  hTap3: ["The first one that stays is {x}.", "पहली बची हुई संख्या {x} है।", "પહેલી રહેલી સંખ્યા {x} છે."],
  hF1: ["How far apart are the ones that stay?", "बची हुई संख्याओं में कितना अंतर है?", "રહેલી સંખ્યાઓ વચ્ચે કેટલું અંતર છે?"],
  hF2: ["That gap is the LCM of the divisors.", "वह अंतर भाजकों का ल.स.प. है।", "તે અંતર ભાજકોનો લ.સા.અ. છે."],
  hF3: ["A gap of {L} gives {L}k + {r}.", "{L} का अंतर यानी {L}k + {r}।", "{L} નું અંતર એટલે {L}k + {r}."],
  hA1: ["Add up the leftovers of the three.", "तीनों के बचे बिंदु जोड़ो।", "ત્રણેયના વધેલા બિંદુ ઉમેરો."],
  hA2: ["Do the joined dots fill a row?", "क्या जुड़े बिंदुओं से पंक्ति भरती है?", "શું જોડેલા બિંદુથી હરોળ ભરાય છે?"],
  hA3: ["{t} dots make a full row of {d}.", "{t} बिंदु से {d} की पूरी पंक्ति बनती है।", "{t} બિંદુથી {d}ની પૂરી હરોળ બને છે."],
  hL1: ["Tap the cards one at a time.", "कार्ड एक-एक करके दबाओ।", "કાર્ડ એક પછી એક ટેપ કરો."],
  hL2: ["Compare the dots left in each card.", "हर कार्ड के बचे बिंदुओं की तुलना करो।", "દરેક કાર્ડના વધેલા બિંદુ સરખાવો."],
  hL3: ["Look at the cards where k = 0.", "जहाँ k = 0 है वे कार्ड देखो।", "જ્યાં k = 0 છે તે કાર્ડ જુઓ."],
  hQ1: ["Each number is {d} more than the last.", "हर संख्या पिछली से {d} अधिक है।", "દરેક સંખ્યા પાછલી કરતાં {d} વધુ છે."],
  hQ2: ["Add {d} to the last number.", "आख़िरी संख्या में {d} जोड़ो।", "છેલ્લી સંખ્યામાં {d} ઉમેરો."],
  hQ3: ["Last is {z}. What is {z} + {d}?", "आख़िरी {z} है। {z} + {d} कितना है?", "છેલ્લી {z} છે. {z} + {d} કેટલા?"],
  hM1: ["Which of these is in the {m} times table?", "इनमें से कौन {m} के पहाड़े में है?", "આમાંથી કઈ {m}ના ઘડિયામાં છે?"],
  hM2: ["Try dividing each one by {m}.", "हर एक को {m} से भाग देकर देखो।", "દરેકને {m} વડે ભાગીને જુઓ."],
  hM3: ["Look at the biggest one.", "सबसे बड़ी संख्या देखो।", "સૌથી મોટી સંખ્યા જુઓ."],
  hR1: ["Subtract two neighbours that stay.", "बची हुई दो पास की संख्याएँ घटाओ।", "રહેલી બે પાસપાસેની સંખ્યાઓ બાદ કરો."],
  hR2: ["The gap is the same every time.", "अंतर हर बार एक-सा है।", "અંતર દર વખતે સરખું છે."],
  hR3: ["It is the LCM of {l}.", "यह {l} का ल.स.प. है।", "તે {l} નો લ.સા.અ. છે."],
  /* working (the hint card) */
  wkA: ["{n} = {k} rows + {l} left, in rows of {d}.", "{d} की पंक्तियों में {n} = {k} पंक्तियाँ + {l} बचे।", "{d}ની હરોળમાં {n} = {k} હરોળ + {l} બાકી."],
  wkJ: ["{x} + {y} = {t} dots: {l} left after regrouping.", "{x} + {y} = {t} बिंदु: फिर बाँटने पर {l} बचे।", "{x} + {y} = {t} બિંદુ: ફરી વહેંચતાં {l} બાકી."],
  wkT: ["{x} − {y} = {l} dots left.", "{x} − {y} = {l} बिंदु बचे।", "{x} − {y} = {l} બિંદુ બાકી."],
  wkS: ["The numbers that stay: {s}.", "बची हुई संख्याएँ: {s}।", "રહેલી સંખ્યાઓ: {s}."],
  wkL: ["They repeat every {L}, the LCM of {l}.", "ये हर {L} पर दोहराती हैं, {l} का ल.स.प.।", "તે દર {L} પછી ફરી આવે છે, {l} નો લ.સા.અ."],
  wkF: ["So they are {f}.", "इसलिए ये {f} हैं।", "એટલે તે {f} છે."],
  wkF5: ["{f} always leaves {r} in rows of {d}.", "{f} में {d} की पंक्तियों में हमेशा {r} बचते हैं।", "{f} માં {d}ની હરોળમાં હંમેશાં {r} બાકી રહે."],
  wkG5: ["{g}: k = 0 gives {n}, which leaves {l}.", "{g}: k = 0 पर {n} मिलता है, जिसमें {l} बचे।", "{g}: k = 0 પર {n} મળે, જેમાં {l} બાકી."],
  wkM: ["{n} = {m} × {q}.", "{n} = {m} × {q}।", "{n} = {m} × {q}."]
});

var RR = [
  { id: "rows", steps: ["find", "join", "take"], d: 5, jn: [17, 24], tk: [24, 17] },
  { id: "big", steps: ["find", "join", "take"], d: 7, jn: [4779, 661], tk: [4779, 661] },
  { id: "sv1", steps: ["sieve", "pickForm"], lo: 2, hi: 60, divs: [3, 4], rem: 2 },
  { id: "tri", steps: ["join", "join2", "pickAll"], d: 6, rem: 2, jn: [14, 26], third: 38 },
  { id: "frm", steps: ["lay6", "pickForm", "type"], d: 5, rem: 3, forms: [[5, 3], [3, 5]] },
  { id: "sv2", steps: ["sieve", "type", "pickRep"], lo: 1, hi: 99, divs: [2, 3, 5], rem: 1, mult: 7 }
];
var DR = 12, HH = 104, PMAX = 88, COLF = "#9DB4D0", PURP = C.purple, WARM = C.warm, OWNPALE = "#ECEBFD";
var GEO = { cells: [], slots: [], loose: [], frame: null, orange: [], Ps: 0 }, DRAG = null, DRAGF = null;

/* ---- the maths: every number on the board comes from these ---- */
function rrMod(n, d) { return ((n % d) + d) % d; }
function rowsTxt(n) { return tr(n === 1 ? "row1" : "rowsN", { n: n }); }
function cntTxt(n, d) { return tr("cnt", { k: rowsTxt(Math.floor(n / d)), l: n % d }); }
function listAnd(a) { return a.length < 2 ? a.join("") : a.slice(0, -1).join(", ") + " " + tr("and") + " " + a[a.length - 1]; }
function lcmAll(a) { return a.reduce(function (x, y) { return lcm(x, y); }, 1); }
function fLabel(f) { return f[0] + "k + " + f[1]; }
function isOp(id) { return id === "join" || id === "take" || id === "join2"; }
function opsOf(r, id) {
  if (id === "take") return { op: "−", p: r.tk[0], q: r.tk[1] };
  if (id === "join2") return { op: "+", p: r.jn[0] + r.jn[1], q: r.third };
  return { op: "+", p: r.jn[0], q: r.jn[1] };
}
function opRes(o) { return o.op === "+" ? o.p + o.q : o.p - o.q; }
function opLeft(r, id) { return rrMod(opRes(opsOf(r, id)), r.d); }
function svOf(r, conds, rem) { var out = [], x; if (!conds.length) return out; for (x = r.lo; x <= r.hi; x++) if (conds.every(function (d) { return x % d === rem; })) out.push(x); return out; }
function svTruth(r) { return svOf(r, r.divs, r.rem); }
function svFirst(r) { return svTruth(r).slice(0, 4); }
function typeTarget(r) { return r.id === "frm" ? r.rem + 3 * r.d : svTruth(r).filter(function (x) { return x % r.mult === 0; })[0]; }
function numOf(s) { return s === "" || s == null ? null : parseInt(s, 10); }
function sameList(a, b) { return a.length === b.length && a.every(function (x, i) { return x === b[i]; }); }
function byNum(a, b) { return a - b; }
function stageMv(r, id, solved, mv) {   /* where each joined dot sits: join = its place in the new row (-1 = loose); take = 1 when the orange dot is taken away */
  var o = opsOf(r, id), d = r.d, ra = o.p % d, rb = o.q % d, i, out = [];
  if (id === "take") { for (i = 0; i < rb; i++) out.push(solved ? 1 : (mv && mv[i]) || 0); return out; }
  for (i = 0; i < ra + rb; i++) out.push(solved ? (ra + rb >= d && i < d ? i : -1) : (mv && mv[i] != null ? mv[i] : -1));
  return out;
}

/* ---- small drawing parts ---- */
function rrDot(g, x, y, col, o) {
  o = o || {};
  return el("circle", { cx: x, cy: y, r: o.r || DR, fill: o.hollow ? "none" : col, stroke: o.hollow ? col : "#fff", "stroke-width": o.hollow ? 3 : 2, "stroke-dasharray": o.hollow ? "4 6" : null, opacity: o.op == null ? null : o.op }, g);
}
function rrLay(n, d) { var rows = Math.floor(n / d); return { rows: rows, l: n % d, cut: rows > 4, show: rows > 4 ? 2 : rows }; }   /* a tall stack: 2 real full rows, a break, then the last row */
function rrUnits(n, d) { var L = rrLay(n, d); return L.show + (L.cut ? 0.9 : 0) + 1; }
function rrFit(n, d, w, h, extra) { return Math.min(PMAX, (w - 24) / d, (h - HH - extra) / rrUnits(n, d)); }
function rrCard(g, x, y, w, h) { el("rect", { x: x, y: y, width: w, height: h, rx: 24, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); }
function rrNum(g, x, y, w, n, d, P, col, o) {   /* n laid out in rows of d at dot pitch P: the number, its count line (o.count), the full rows, then the leftover row
                                                   (o.left: "dots" | "ghost" = the dots left for the stage | "slot" = empty places the child fills). Returns where the leftover row sits. */
  o = o || {}; var L = rrLay(n, d), x0 = x + (w - d * P) / 2, rr = P * 0.36, i, j, yy = y + HH + P / 2;
  txt(g, String(n), x + 18, y + 46, { size: "prompt", fill: C.ink });
  if (o.count) txt(g, cntTxt(n, d), x + 18, y + 94, { size: "micro", fill: o.ink || col, maxw: w - 30, sizes: ["micro"] });
  for (i = 0; i < L.show; i++) { for (j = 0; j < d; j++) rrDot(g, x0 + (j + 0.5) * P, yy, COLF, { r: rr }); yy += P; }
  if (L.cut) {   /* the break in a tall stack: the other full rows are not drawn one by one */
    var bc = yy - P / 2 + 0.45 * P;
    for (j = -1; j <= 1; j++) el("circle", { cx: x0 + P / 2, cy: bc + j * P * 0.24, r: Math.max(4, P * 0.06), fill: C.inkSoft }, g);
    txt(g, tr("moreRows"), x0 + P + 4, bc + 11, { size: "micro", weight: REG, fill: C.inkSoft, maxw: d * P - P - 8, sizes: ["micro"] });
    yy += 0.9 * P;
  }
  var own = grp(g, o.left === "slot" ? { "data-own": "1" } : {});
  if (o.left === "dots" || o.left === "ghost") for (j = 0; j < L.l; j++) rrDot(g, x0 + (j + 0.5) * P, yy, col, { r: rr, hollow: o.left === "ghost" });
  else if (o.left === "slot") for (j = 0; j < d - 1; j++) {
    if (o.val != null && j < o.val) rrDot(own, x0 + (j + 0.5) * P, yy, col, { r: rr });
    else el("circle", { cx: x0 + (j + 0.5) * P, cy: yy, r: rr, fill: "#fff", stroke: COLF, "stroke-width": 3, "stroke-dasharray": "6 6" }, g);
  }
  return { lx: x0 + P / 2, ly: yy, P: P, x0: x0, y: yy, d: d };
}
function rrHandle(g, name, A, val) {   /* the leftover handle: a filled dot under the leftover row, at the end of the dots the child has laid; it shows the child's own count */
  var hx = A.x0 + (val || 0) * A.P, hy = A.y + A.P / 2 + 34, h = grp(g, { "data-drag": name, "data-own": "1", style: "cursor:grab" });
  el("line", { x1: hx, y1: A.y - A.P * 0.45, x2: hx, y2: hy - 28, stroke: C.accent, "stroke-width": 4, "stroke-linecap": "round" }, h);
  el("circle", { cx: hx, cy: hy, r: 30, fill: C.accent, stroke: "#fff", "stroke-width": 3 }, h);
  txt(h, val == null ? "?" : String(val), hx, hy + 11, { size: "micro", anchor: "middle", fill: "#fff" });
  el("circle", { cx: hx, cy: hy, r: 54, fill: "transparent" }, h);
}
function rrKeypad(g, x, y) {
  var keys = [["1", "2", "3", "del"], ["4", "5", "6", "clr"], ["7", "8", "9", "0"]];
  keys.forEach(function (row, ri) {
    row.forEach(function (k, ci) {
      var sp = k === "del" || k === "clr", bx = x + ci * (TOUCH + 8), by = y + ri * (TOUCH + 8);
      var b = bbtn(g, "key:" + k, k === "del" ? "delete" : k === "clr" ? "clear" : k, bx, by, TOUCH, TOUCH, k === "del" ? null : k === "clr" ? "C" : k, function () { rrKey(k); }, { kind: sp ? "warm" : "ghost", size: "xl", disabled: S.closed, dim: false });
      if (k === "del") {   /* a drawn back-arrow: no glyph needed */
        var cx = bx + TOUCH / 2, cy = by + TOUCH / 2, ink = C.warmDark;
        el("path", { d: "M" + (cx + 22) + " " + cy + " H" + (cx - 20) + " M" + (cx - 4) + " " + (cy - 16) + " L" + (cx - 20) + " " + cy + " L" + (cx - 4) + " " + (cy + 16), fill: "none", stroke: ink, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, b);
      }
    });
  });
}
function rrKey(k) {
  var w = S.w, f = w.fld, s = w.txt[f];
  if (k === "del") s = s.slice(0, -1); else if (k === "clr") s = ""; else { if (s.length >= 5) { say(tr("mFull"), "info"); return; } s = s === "0" ? k : s + k; }
  w.txt[f] = s; sfx.tick();
}
function rrField(g, x, y, w, h, s) {
  var o = grp(g, { "data-own": "1" });
  el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, o);
  txt(o, s === "" ? "?" : s, x + w / 2, y + h / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: s === "" ? C.inkSoft : C.ink });
}
function rrRibbon(g, x, y, w, items, hop) {   /* chips in a row with "+L" arrows between them */
  var n = items.length, cw = 112, ch = 72, step = n > 1 ? Math.min(210, (w - cw) / (n - 1)) : 0, x0 = x + (w - (cw + step * (n - 1))) / 2, i;
  for (i = 0; i < n; i++) {
    var cx = x0 + i * step + cw / 2, it = items[i];
    if (i > 0 && hop) {
      var ax = x0 + (i - 1) * step + cw + 6, bx = x0 + i * step - 6;
      gline(g, [ax, y], [bx, y], C.accentLight, 5);
      el("path", { d: "M" + (bx - 14) + " " + (y - 12) + " L" + bx + " " + y + " L" + (bx - 14) + " " + (y + 12), fill: "none", stroke: C.accentLight, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
      txt(g, hop, (ax + bx) / 2, y - 24, { size: "micro", anchor: "middle", fill: C.accent });
    }
    var cg = grp(g, it.own ? { "data-own": "1" } : {});
    el("rect", { x: cx - cw / 2, y: y - ch / 2, width: cw, height: ch, rx: 20, fill: it.fill || "#fff", stroke: it.stroke || C.hair, "stroke-width": 3 }, cg);
    txt(cg, it.s, cx, y + 14, { size: "prompt", anchor: "middle", fill: it.ink || C.ink, maxw: cw - 16, sizes: ["prompt", "label"] });
  }
}
function rrGrid(g, x, y, w, h, r, taps) {   /* the strip of numbers, all alike: the child finds and marks the ones that pass (nothing is faded or coloured for them) */
  var cnt = r.hi - r.lo + 1, cols = 8, best = 0, c, i;
  for (c = 6; c <= 24; c++) { var s = Math.min(w / c, h / Math.ceil(cnt / c)); if (s > best) { best = s; cols = c; } }
  var rows = Math.ceil(cnt / cols), cw = w / cols, ch = Math.min(h / rows, 112), y0 = y + (h - rows * ch) / 2, fig = grp(g, { "data-fig": "1" });
  for (i = 0; i < cnt; i++) {
    var n = r.lo + i, cx = x + (i % cols) * cw, cy = y0 + Math.floor(i / cols) * ch, on = taps.indexOf(n) >= 0, cg = grp(fig, on ? { "data-own": "1" } : {});
    GEO.cells.push({ n: n, x: cx, y: cy, w: cw, h: ch });
    el("rect", { x: cx + 3, y: cy + 3, width: cw - 6, height: ch - 6, rx: 10, fill: on ? OWNPALE : "#fff", stroke: on ? PURP : C.hair, "stroke-width": on ? 6 : 3 }, cg);
    txt(cg, String(n), cx + cw / 2, cy + ch / 2 + 11, { size: "micro", anchor: "middle", fill: on ? PURP : C.ink });
  }
}

/* ---- the stage where the leftover dots of two numbers meet (only after a checked prediction: a miss, or the round closed) ---- */
function rrFly(g, from, to, col, r, t0, op) {   /* a dot that has just come from its number: it slides from there (CSS, so the page is not redrawn every frame) */
  var a = anim(t0, 500), c = rrDot(g, to[0], to[1], col, { r: r, op: op });
  if (a) { c.setAttribute("class", "np-slide"); c.setAttribute("style", a + ";--fx:" + Math.round(from[0] - to[0]) + "px;--fy:" + Math.round(from[1] - to[1]) + "px;--tx:0px;--ty:0px"); }
  return c;
}
function rrStage(g, x, y, w, h, P, o) {
  var d = o.d, ra = o.ra, rb = o.rb, take = o.take, i;
  rrCard(g, x, y, w, h);
  txt(g, o.solved ? String(o.res) : "?", x + 18, y + 46, { size: "prompt", fill: o.solved ? C.ink : C.inkSoft });
  if (o.solved) txt(g, cntTxt(o.res, d), x + 18, y + 94, { size: "micro", fill: C.goodDark, maxw: w - 30, sizes: ["micro"] });
  else if (o.joined) txt(g, take ? tr("dotsTake", { a: ra, b: rb }) : tr("dotsSum", { a: ra, b: rb, t: ra + rb }), x + 18, y + 94, { size: "micro", weight: REG, fill: C.inkSoft, maxw: w - 30, sizes: ["micro"] });
  GEO.loose = []; GEO.orange = []; GEO.frame = null;
  if (!o.joined) {
    el("rect", { x: x + 18, y: y + HH + 10, width: w - 36, height: h - HH - 28, rx: 20, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "9 11" }, g);
    wrapTxt(g, tr("joinHere"), x + 40, y + HH + 70, w - 80, { size: "micro", max: 4 }); return;
  }
  function org(src, k) { return [src.lx + k * src.P, src.ly]; }
  if (!take) {
    var tot = ra + rb, nl = Math.ceil(tot / d), mv = o.mv, inRow = mv.filter(function (v) { return v >= 0; }).length, loose = tot - inRow;
    var Ps = Math.min(P, (w - 40) / d, (h - HH - 64 - 36) / (1 + nl + 0.3)), fw = d * Ps + 16, fx = x + (w - fw) / 2, fy = y + HH + 50, ly0 = fy + Ps + 16 + 20 + Ps / 2, full = inRow >= d;
    txt(g, tr(full ? "newRow" : loose === 0 ? "noRow" : "dragHere"), x + w / 2, fy - 14, { size: "micro", anchor: "middle", weight: full ? BOLD : REG, fill: full ? C.goodDark : C.inkSoft, maxw: w - 30, sizes: ["micro"] });
    el("rect", { x: fx, y: fy, width: fw, height: Ps + 16, rx: (Ps + 16) / 2, fill: full ? C.goodPale : "#fff", stroke: full ? C.good : C.accentLight, "stroke-width": full ? 5 : 3, "stroke-dasharray": full ? null : "8 8" }, g);
    GEO.frame = { x: fx, y: fy, w: fw, h: Ps + 16 }; GEO.Ps = Ps;
    for (i = 0; i < tot; i++) {
      var col = i < ra ? PURP : WARM;
      if (mv[i] >= 0) { rrDot(g, fx + 8 + (mv[i] + 0.5) * Ps, fy + 8 + Ps / 2, col, { r: Ps * 0.36 }); continue; }
      var to = [fx + 8 + (i % d + 0.5) * Ps, ly0 + Math.floor(i / d) * Ps];
      GEO.loose.push({ i: i, x: to[0], y: to[1] });
      if (DRAG && DRAG.i === i) continue;
      rrFly(g, i < ra ? org(o.A, i) : org(o.B, i - ra), to, col, Ps * 0.36, o.t0);
    }
    if (!o.solved && loose) el("rect", { x: x + 10, y: ly0 - Ps * 0.6, width: w - 20, height: nl * Ps + Ps * 0.2, fill: "transparent", "data-drag": "loose" }, g);
    if (DRAG && mv[DRAG.i] < 0) rrDot(g, DRAG.x, DRAG.y, DRAG.i < ra ? PURP : WARM, { r: Ps * 0.42 });
  } else {
    var Pt = Math.min(P, (w - 40) / Math.max(ra, 1), (h - HH - 64 - 30) / 2.4), sx = x + (w - ra * Pt) / 2, ty = y + HH + 50 + Pt / 2, gone = o.mv, left = rb - gone.filter(Boolean).length;
    if (!o.solved && left) txt(g, tr("tapOr"), x + w / 2, ty - Pt / 2 - 14, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: w - 30, sizes: ["micro"] });
    for (i = 0; i < ra; i++) {
      var q = [sx + (i + 0.5) * Pt, ty], out = i < rb && gone[i];
      rrFly(g, org(o.A, i), q, PURP, Pt * 0.36, o.t0, out ? 0.3 : null);
      if (out) { gline(g, [q[0] - 12, q[1] - 12], [q[0] + 12, q[1] + 12], C.coralDark, 5); gline(g, [q[0] - 12, q[1] + 12], [q[0] + 12, q[1] - 12], C.coralDark, 5); }
    }
    for (i = 0; i < rb; i++) {
      if (gone[i]) continue;
      var qo = [sx + (i + 0.5) * Pt, ty + Pt * 1.1]; rrFly(g, org(o.B, i), qo, WARM, Pt * 0.36, o.t0);
      GEO.orange.push({ i: i, x: qo[0], y: qo[1] });
    }
    GEO.Ps = Pt;
    if (!o.solved && left) el("rect", { x: x + 10, y: ty + Pt * 1.1 - 56, width: w - 20, height: 112, fill: "transparent", "data-drag": "orange" }, g);
  }
}

/* ---- the boards, one per kind of step ---- */
function boardFind(g, bw, bh, r, w) {   /* each number in big rows of d; the child drags the handle to lay the leftover dots */
  var d = r.d, gap = 40, pw = (bw - 80 - gap) / 2, top = 34, ph = bh - top - 34, P = 1e9, k, A = [];
  for (k = 0; k < 2; k++) P = Math.min(P, rrFit(r.jn[k], d, pw - 20, ph - 16, 72));
  var fig = grp(g, { "data-fig": "1" });
  for (k = 0; k < 2; k++) {
    var x = 40 + k * (pw + gap); rrCard(fig, x, top, pw, ph);
    A.push(rrNum(fig, x + 10, top + 4, pw - 20, r.jn[k], d, P, k ? WARM : PURP, { left: "slot", val: w.lf[k] }));
  }
  GEO.slots = A;
  for (k = 0; k < 2; k++) rrHandle(g, "lf" + k, A[k], w.lf[k]);   /* drawn LAST: nothing may sit on a handle */
}
function boardOp(g, bw, bh, r, id, w) {
  var o = opsOf(r, id), d = r.d, take = id === "take", gap = 56, pw = (bw - 80 - 2 * gap) / 3, x1 = 40, x2 = x1 + pw + gap, x3 = x2 + pw + gap, y1 = 30, i;
  var py = bh - 34 - TOUCH, ph = py - 18 - y1, ra = o.p % d, rb = o.q % d, tl = opLeft(r, id), solved = S.closed, joined = w.joined || solved;
  var P = Math.min(rrFit(o.p, d, pw - 20, ph - 8, 0), rrFit(o.q, d, pw - 20, ph - 8, 0)), fig = grp(g, { "data-fig": "1" });
  rrCard(fig, x1, y1, pw, ph); rrCard(fig, x2, y1, pw, ph);
  var A = rrNum(fig, x1 + 10, y1 + 2, pw - 20, o.p, d, P, PURP, { count: true, left: joined ? "ghost" : "dots" });
  var B = rrNum(fig, x2 + 10, y1 + 2, pw - 20, o.q, d, P, WARM, { count: true, left: joined ? "ghost" : "dots", ink: C.warmDark });
  txt(g, o.op, x1 + pw + gap / 2, y1 + ph / 2 + 20, { size: "xl", anchor: "middle", fill: C.accent });
  txt(g, "=", x2 + pw + gap / 2, y1 + ph / 2 + 20, { size: "xl", anchor: "middle", fill: C.accent });
  var lw = measure(tr("leftoverQ"), T.micro) + 24, sh = x1 + lw + d * (TOUCH + 8) < x3 - 8 ? bh - 34 - y1 : ph;   /* the stage runs down past the chip row when the chips stop short of it */
  rrStage(fig, x3, y1, pw, sh, P, { d: d, ra: ra, rb: rb, take: take, joined: joined, solved: solved, t0: w.t0, res: opRes(o), A: A, B: B, mv: stageMv(r, id, solved, w.mv) });
  txt(g, tr("leftoverQ"), x1, py + 64, { size: "micro", fill: C.inkSoft });
  for (i = 0; i < d; i++) (function (k) {
    var good = S.closed && k === tl;
    bbtn(g, "pred:" + k, "leftover " + k, x1 + lw + k * (TOUCH + 8), py, TOUCH, TOUCH, String(k), function () { S.w.pred = k; sfx.tick(); },
      { kind: good ? "good" : "ghost", selected: w.pred === k && !good, size: "xl", disabled: S.closed, dim: false });
  })(i);
}
function boardSieve(g, bw, bh, r, w) {
  txt(g, tr("chosenN", { n: w.taps.length }), 44, 74, { size: "label", fill: C.accent });
  rrGrid(g, 40, 96, bw - 80, bh - 96 - 34, r, w.taps);
}
function boardCells(g, bw, bh, r, w, live) {   /* the six cards of 5k+3 and 3k+5 */
  var cw = (bw - 80 - 40) / 3, ch = Math.min(190, (bh - 80 - 14) / 2), y0 = (bh - (2 * ch + 14)) / 2, fi, k, fig = grp(g, { "data-fig": "1" });
  for (fi = 0; fi < 2; fi++) for (k = 0; k < 3; k++) (function (f, kk) {
    var x = 40 + kk * (cw + 20), y = y0 + f * (ch + 14), seen = !live || w.seen["f" + f + "k" + kk], n = r.forms[f][0] * kk + r.forms[f][1], ok = n % r.d === r.rem, cg;
    if (live) {
      cg = bbtn(fig, "cell:" + f + kk, fLabel(r.forms[f]) + " k=" + kk, x, y, cw, ch, null, function () { S.w.seen["f" + f + "k" + kk] = true; sfx.pop(); }, { kind: seen && ok ? "good" : "ghost", r: 22, disabled: S.closed, dim: false });
    } else { cg = grp(fig, {}); el("rect", { x: x, y: y, width: cw, height: ch, rx: 22, fill: ok ? C.goodPale : "#fff", stroke: ok ? C.good : C.hair, "stroke-width": 3 }, cg); }
    rrCell(cg, x, y, cw, ch, r, f, kk, seen);
  })(fi, k);
}
function rrCell(g, x, y, cw, ch, r, fi, k, seen) {
  var f = r.forms[fi], n = f[0] * k + f[1], d = r.d, rows = Math.floor(n / d), l = n % d, ok = l === r.rem, i, j;
  txt(g, f[0] + " × " + k + " + " + f[1] + (seen ? " = " + n : ""), x + 18, y + 38, { size: "micro", fill: C.ink });
  if (!seen) { txt(g, tr("tapLay"), x + cw / 2, y + ch / 2 + 28, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: cw - 30 }); return; }
  for (i = 0; i <= rows; i++) for (j = 0; j < (i < rows ? d : l); j++) rrDot(g, x + 30 + j * 26, y + 70 + i * 26, i < rows ? COLF : (ok ? C.good : C.coral), { r: 9 });
  var s1 = rowsTxt(rows), wd = measure(s1, T.micro, REG) + 12;
  txt(g, s1, x + 18, y + ch - 20, { size: "micro", weight: REG, fill: C.inkSoft }); txt(g, tr("leftW", { n: l }), x + 18 + wd, y + ch - 20, { size: "micro", fill: ok ? C.goodDark : C.coralDark });
}
function survivorItems(r) { return svTruth(r).map(function (n) { return { s: String(n), fill: C.goodPale, stroke: C.good }; }); }
function boardRibbon(g, bw, bh, r) {
  var L = lcmAll(r.divs), fig = grp(g, { "data-fig": "1" });
  rrRibbon(fig, 40, bh / 2 - 40, bw - 80, survivorItems(r), r.id === "sv1" ? "+" + L : null);
  if (r.id === "sv1") txt(g, tr("lcmOf", { l: listAnd(r.divs), m: L }), bw / 2, bh / 2 + 70, { size: "prompt", anchor: "middle", fill: C.accent, maxw: bw - 80, sizes: ["prompt", "label", "micro"] });
  else txt(g, tr("capSieve", { r: r.rem, l: listAnd(r.divs) }), bw / 2, bh / 2 + 70, { size: "prompt", anchor: "middle", fill: C.accent, maxw: bw - 80, sizes: ["prompt", "label", "micro"] });
}
function boardRecap(g, bw, bh, r) {   /* three leftovers of rem dots each, joined: they fill a row. Scaled to the board. */
  var gr = r.rem, tot = 3 * gr, G = 1.3, P = Math.min(130, (bw - 140) / (tot + 2 * G)), rowW = (tot + 2 * G) * P, x0 = (bw - rowW) / 2, y = bh / 2 - 50, i, k, cx = x0 + P / 2, cols = [PURP, WARM, C.accentLight], fig = grp(g, { "data-fig": "1" });
  for (k = 0; k < 3; k++) {
    for (i = 0; i < gr; i++) { rrDot(fig, cx, y, cols[k], { r: P * 0.36 }); cx += P; }
    if (k < 2) { txt(fig, "+", cx - P / 2 + G * P / 2, y + 20, { size: "xl", anchor: "middle", fill: C.accent }); cx += G * P; }
  }
  txt(g, [gr, gr, gr].join(" + ") + " = " + tot, bw / 2, y + P * 0.5 + 70, { size: "prompt", anchor: "middle", fill: C.ink });
  if (!S.closed) return;   /* the ring and the regrouped count are the answer: only after the child has chosen */
  el("rect", { x: x0 - 6, y: y - P * 0.5 - 6, width: rowW + 12, height: P + 12, rx: (P + 12) / 2, fill: "none", stroke: C.good, "stroke-width": 5 }, g);
  txt(g, tr("rowsOf", { d: r.d }) + "  →  " + rowsTxt(Math.floor(tot / r.d)) + " " + tr("leftW", { n: tot % r.d }), bw / 2, y + P * 0.5 + 130, { size: "label", anchor: "middle", fill: C.goodDark, maxw: bw - 80, sizes: ["label", "micro"] });
}
function boardSeq(g, bw, bh, r, w) {
  var items = [0, 1, 2].map(function (k) { return { s: String(r.rem + k * r.d), fill: C.goodPale, stroke: C.good }; }), lw = bw - 80 - 440 - 30, fig = grp(g, { "data-fig": "1" });
  items.push({ s: w.txt[0] === "" ? "?" : w.txt[0], stroke: C.accent, own: true });
  rrRibbon(fig, 40, bh / 2 - 30, lw, items, "+" + r.d);
  txt(g, tr("rowsOf", { d: r.d }) + " · " + tr("leftN", { n: r.rem }), 40 + lw / 2, bh / 2 + 70, { size: "label", anchor: "middle", fill: C.accent, maxw: lw, sizes: ["label", "micro"] });
  rrKeypad(g, bw - 40 - 440, Math.max(40, (bh - 328) / 2));
}
function boardMult(g, bw, bh, r, w) {
  var lw = bw - 80 - 440 - 30, fig = grp(g, { "data-fig": "1" });
  rrRibbon(fig, 40, 120, lw, survivorItems(r), null);
  txt(g, tr("yourNum"), 40 + lw / 2, 232, { size: "label", anchor: "middle", fill: C.inkSoft });
  rrField(g, 40 + lw / 2 - 130, 256, 260, 104, w.txt[0]);
  rrKeypad(g, bw - 40 - 440, Math.max(40, (bh - 328) / 2));
}

/* ---- gestures ---- */
function rrFindVal(A, x) { return clampN(Math.round((x - A.x0) / A.P), 0, A.d - 1); }
function rrNear(list, x, y, lim) { var best = null, bd = lim, i; for (i = 0; i < list.length; i++) { var q = Math.hypot(list[i].x - x, list[i].y - y); if (q < bd) { bd = q; best = list[i]; } } return best; }
function rrToRow(i) {   /* the child puts one joined dot into the new row */
  var w = S.w, r = roundOf(), d = r.d, n = 0, k;
  w.mv = stageMv(r, stepId(), false, w.mv);
  for (k = 0; k < w.mv.length; k++) if (w.mv[k] >= 0) n++;
  if (n >= d) { softMiss(tr("mRowFull")); return; }
  w.mv[i] = n; if (n + 1 === d) sfx.fold(); else sfx.pop();
}

/* ---- the engine ---- */
function wkNum(n, d) { return tr("wkA", { n: n, k: Math.floor(n / d), l: n % d, d: d }); }
function stepReset(w) { w.lf = [null, null]; w.pred = null; w.joined = false; w.t0 = 0; w.mv = []; w.txt = ["", ""]; w.fld = 0; w.taps = []; DRAG = null; DRAGF = null; }
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = { seen: {} }; stepReset(w); return w; },
  onStep: function (r, id, w) { stepReset(w); },
  task: function (r, id) {
    var o;
    if (id === "find") return tr("tFind", { d: r.d, a: r.jn[0], b: r.jn[1] });
    if (id === "type") return r.id === "frm" ? tr("tSeq", { d: r.d, r: r.rem, s: [0, 1, 2].map(function (k) { return r.rem + k * r.d; }).join(", ") }) : tr("tMult", { m: r.mult });
    if (isOp(id)) { o = opsOf(r, id); return tr(id === "join2" ? "tJoin2" : id === "join" ? "tJoin" : "tTake", { d: r.d, p: o.p, q: o.q }); }
    if (id === "sieve") return tr("tSieve", { lo: r.lo, hi: r.hi, r: r.rem, l: listAnd(r.divs) });
    if (id === "lay6") return tr("tLay", { d: r.d });
    if (id === "pickForm") return r.id === "sv1" ? tr("tForm1") : tr("tForm2", { d: r.d, r: r.rem });
    if (id === "pickAll") return tr("tAll", { d: r.d, r: r.rem });
    return tr("tRep");
  },
  say: function (r, id) {
    if (id === "find") return tr("sayFind"); if (id === "type") return tr("sayKey");
    if (isOp(id)) return tr("sayPred"); if (id === "sieve") return tr("saySieve"); if (id === "lay6") return tr("sayLay");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "find") return w.lf[0] != null && w.lf[1] != null;
    if (id === "type") return w.txt[0] !== "";
    if (isOp(id)) return w.pred != null;
    if (id === "sieve") return w.taps.length === 4;
    if (id === "lay6") return Object.keys(w.seen).length >= 6;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "find") { for (var k = 0; k < 2; k++) if (w.lf[k] !== r.jn[k] % r.d) return { n: r.jn[k], x: w.lf[k] }; return null; }
    if (id === "type") return numOf(w.txt[0]) === typeTarget(r) ? null : { kind: "num" };
    if (isOp(id)) {   /* the prediction is the answer. A miss brings the leftover dots together, loose, for the child to regroup, and asks for a fresh prediction */
      var x = w.pred;
      if (!w.joined) w.t0 = now();
      if (x === opLeft(r, id)) return null;
      if (!w.joined) { w.joined = true; w.mv = stageMv(r, id, false, null); }
      w.pred = null; return { x: x };
    }
    if (id === "sieve") return sameList(w.taps.slice().sort(byNum), svFirst(r)) ? null : { t: w.taps.slice().sort(byNum) };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "find") w.lf = [r.jn[0] % r.d, r.jn[1] % r.d];
    if (id === "type") w.txt = [String(typeTarget(r)), ""];
    if (isOp(id)) { w.pred = opLeft(r, id); w.joined = true; w.mv = stageMv(r, id, true); }
    if (id === "sieve") w.taps = svFirst(r);
  },
  pick: function (r, id) {
    var L, o;
    if (id === "pickForm" && r.id === "sv1") { L = lcmAll(r.divs); return { opts: [(r.divs[0] + r.divs[1]) + "k + " + r.rem, L + "k + " + r.rem, r.rem + "k + " + L], ans: L + "k + " + r.rem }; }
    if (id === "pickForm") return { opts: [fLabel(r.forms[1]), fLabel(r.forms[0]), tr("bothF")], ans: fLabel(r.forms[0]) };
    if (id === "pickAll") { var t = (3 * r.rem) % r.d, a = [r.rem, t, (2 * r.rem) % r.d]; return { opts: a.map(function (n) { return tr("leftN", { n: n }); }), ans: tr("leftN", { n: t }) }; }
    L = lcmAll(r.divs); o = [r.divs.reduce(function (s, x) { return s + x; }, 0), L, L / 2];
    return { opts: o.map(function (n) { return tr("every", { n: n }); }), ans: tr("every", { n: L }) };
  },
  truth: function (r) {
    var L;
    if (r.id === "rows" || r.id === "big") return opLeft(r, "join") + ", " + opLeft(r, "take");
    if (r.id === "sv1") { L = lcmAll(r.divs); return L + "k + " + r.rem; }
    if (r.id === "tri") return String((3 * r.rem) % r.d);
    if (r.id === "frm") return fLabel(r.forms[0]);
    return String(lcmAll(r.divs));
  },
  msg: function (r, id, kind, j) {
    var o, p;
    if (id === "find") return kind === "right" ? tr("rFind", { p: r.jn[0], x: r.jn[0] % r.d, q: r.jn[1], y: r.jn[1] % r.d }) : kind === "ans" ? tr("aFind") : tr("mFind", { x: j.x, n: j.n, d: r.d });
    if (id === "type") return kind === "right" ? (r.id === "frm" ? tr("rSeq", { d: r.d }) : (p = typeTarget(r), tr("rMult", { n: p, m: r.mult, q: p / r.mult }))) : kind === "ans" ? tr("aNum", { n: typeTarget(r) }) : tr("mNum");
    if (isOp(id)) {
      o = opsOf(r, id);
      return kind === "right" ? tr(id === "take" ? "rTake" : "rJoin", { p: o.p, q: o.q, a: o.p % r.d, b: o.q % r.d, t: o.p % r.d + o.q % r.d, l: opLeft(r, id) }) : kind === "ans" ? tr(id === "take" ? "aTake" : "aJoin", { l: opLeft(r, id) }) : tr(id === "take" ? "mTake" : "mJoin", { x: j.x, d: r.d });
    }
    if (id === "sieve") {
      if (kind === "right") return tr("rSieve", { r: r.rem, l: listAnd(r.divs) }); if (kind === "ans") return tr("aTap");
      var bad = null; j.t.some(function (n) { return r.divs.some(function (v) { if (n % v !== r.rem) { bad = { n: n, v: v, x: n % v, r: r.rem }; return true; } return false; }); });
      return bad ? tr("mSvBad", bad) : tr("mSvSmall", { r: r.rem });
    }
    if (id === "lay6") return tr("rLay");
    if (kind === "ans") return tr("aPick"); if (kind === "miss") return tr("mPick");
    if (id === "pickForm") return r.id === "sv1" ? tr("rForm1", { f: lcmAll(r.divs) + "k + " + r.rem }) : tr("rForm2", { f: fLabel(r.forms[0]), r: r.rem });
    if (id === "pickAll") return tr("rAll", { t: 3 * r.rem, d: r.d });
    return tr("rRep", { n: lcmAll(r.divs) });
  },
  hints: function (r, id) {
    var o, m, k;
    if (id === "find") { k = Math.floor(r.jn[0] / r.d); return [tr("hFd1"), tr("hFd2"), tr("hFd3", { d: r.d, k: k, m: r.d * k, n: r.jn[0] })]; }
    if (id === "type") return r.id === "frm" ? [tr("hQ1", { d: r.d }), tr("hQ2", { d: r.d }), tr("hQ3", { z: r.rem + 2 * r.d, d: r.d })] : [tr("hM1", { m: r.mult }), tr("hM2", { m: r.mult }), tr("hM3")];
    if (id === "join" || id === "join2") { o = opsOf(r, id); return [tr("hJ1"), tr("hJ2"), tr("hJ3", { a: o.p % r.d, b: o.q % r.d, t: o.p % r.d + o.q % r.d, d: r.d })]; }
    if (id === "take") { o = opsOf(r, id); return [tr("hJ1"), tr("hT2"), tr("hT3", { a: o.p % r.d, b: o.q % r.d })]; }
    if (id === "sieve") {
      m = Math.max.apply(null, r.divs); var s = []; for (k = r.lo; s.length < 3; k++) if (k % m === r.rem) s.push(k);
      return [tr("hSv1", { r: r.rem, m: m }), tr("hSv2", { m: m, s: s.join(", ") }), tr("hTap3", { x: svTruth(r)[0] })];
    }
    if (id === "lay6") return [tr("hL1"), tr("hL2"), tr("hL3")];
    if (id === "pickAll") return [tr("hA1"), tr("hA2"), tr("hA3", { t: 3 * r.rem, d: r.d })];
    if (id === "pickForm" && r.id === "sv1") return [tr("hF1"), tr("hF2"), tr("hF3", { L: lcmAll(r.divs), r: r.rem })];
    if (id === "pickForm") return [tr("hL1"), tr("hL2"), tr("hL3")];
    return [tr("hR1"), tr("hR2"), tr("hR3", { l: listAnd(r.divs) })];
  },
  working: function (r) {
    var L, s;
    if (r.id === "rows" || r.id === "big") {
      var a = opsOf(r, "join"), b = opsOf(r, "take"), d = r.d, ra = a.p % d, rb = a.q % d;
      return [wkNum(a.p, d), wkNum(a.q, d), tr("wkJ", { x: ra, y: rb, t: ra + rb, l: opLeft(r, "join") }), tr("wkT", { x: b.p % d, y: b.q % d, l: opLeft(r, "take") })];
    }
    if (r.id === "tri") return [tr("wkJ", { x: r.rem, y: r.rem, t: 2 * r.rem, l: (2 * r.rem) % r.d }), tr("wkJ", { x: (2 * r.rem) % r.d, y: r.rem, t: (2 * r.rem) % r.d + r.rem, l: (3 * r.rem) % r.d })];
    if (r.id === "frm") return [tr("wkF5", { f: fLabel(r.forms[0]), r: r.rem, d: r.d }), tr("wkG5", { g: fLabel(r.forms[1]), n: r.forms[1][1], l: r.forms[1][1] % r.d })];
    L = lcmAll(r.divs); s = svTruth(r).join(", ");
    var out = [tr("wkS", { s: s }), tr("wkL", { L: L, l: listAnd(r.divs) })];
    out.push(r.id === "sv1" ? tr("wkF", { f: L + "k + " + r.rem }) : tr("wkM", { n: typeTarget(r), m: r.mult, q: typeTarget(r) / r.mult }));
    return out;
  },
  snap: function (r, w, id) {   /* only the child's own values before Check */
    var o = { rowLength: r.d || null, step: id };
    if (id === "find") o.leftoversSet = w.lf.slice();
    if (id === "type") o.typed = w.txt.slice();
    if (isOp(id)) { o.prediction = w.pred; o.joined = w.joined; o.dotsInNewRow = (w.mv || []).filter(function (v) { return id !== "take" && v >= 0; }).length; }
    if (id === "sieve") o.chosen = w.taps.slice();
    if (id === "lay6") o.cardsLaidOut = Object.keys(w.seen).length;
    return o;
  },
  secrets: function (r, id) {   /* what must not be on screen before Check (the leak scan of the check harness) */
    var res;
    if (id === "find") return r.jn.map(function (n) { return cntTxt(n, r.d); }).concat(r.jn.map(function (n) { return rowsTxt(Math.floor(n / r.d)); }));
    if (isOp(id)) { res = opRes(opsOf(r, id)); return [String(res), cntTxt(res, r.d)]; }
    if (id === "type" && r.id === "frm") return [String(typeTarget(r))];
    return [];
  },
  selfcheck: function () {   /* every stored answer re-derived by another route: rows taken away one at a time, the sieve by brute force */
    var bad = [];
    function slow(n, d) { while (n >= d) n -= d; return n; }
    RR.forEach(function (r) {
      r.steps.forEach(function (id) {
        if (id === "find") r.jn.forEach(function (n) { if (slow(n, r.d) !== n % r.d) bad.push(r.id + " find " + n); });
        if (isOp(id)) {
          var o = opsOf(r, id), res = opRes(o), a = slow(o.p, r.d), b = slow(o.q, r.d);
          if (res < 0) bad.push(r.id + " " + id + " negative");
          if (slow(o.op === "+" ? a + b : a - b + r.d, r.d) !== slow(res, r.d) || opLeft(r, id) !== slow(res, r.d)) bad.push(r.id + " " + id + " leftover");
          if (o.op === "−" && a < b) bad.push(r.id + " take needs a borrow: the stage draws only a >= b");
        }
        if (id === "sieve") {
          var t = [], x, L = lcmAll(r.divs);
          for (x = r.lo; x <= r.hi; x++) { var ok = true; r.divs.forEach(function (v) { if (slow(x, v) !== r.rem) ok = false; }); if (ok) t.push(x); }
          if (!sameList(t, svTruth(r))) bad.push(r.id + " sieve list");
          if (t.length < 4) bad.push(r.id + " fewer than four stay");
          for (x = 1; x < t.length; x++) if (t[x] - t[x - 1] !== L) bad.push(r.id + " gap is not the LCM");
        }
      });
    });
    if (svFirst(RR[2]).join() !== "2,14,26,38") bad.push("sv1 first four");
    if (svTruth(RR[5]).join() !== "1,31,61,91" || typeTarget(RR[5]) !== 91) bad.push("sv2 list");
    if (opLeft(RR[1], "join") !== 1 || opLeft(RR[1], "take") !== 2 || opLeft(RR[0], "join") !== 1 || opLeft(RR[0], "take") !== 2) bad.push("plan's leftovers");
    return bad;
  },
  solve: function (r, id, w) {
    if (isOp(id)) w.pred = opLeft(r, id);
    else if (id === "lay6") { [0, 1].forEach(function (f) { [0, 1, 2].forEach(function (k) { w.seen["f" + f + "k" + k] = true; }); }); }
    else this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "find") w.lf = [(r.jn[0] % r.d + 1) % r.d, r.jn[1] % r.d];
    if (id === "type") w.txt = [String(typeTarget(r) + 1), ""];
    if (isOp(id)) w.pred = (opLeft(r, id) + 1) % r.d;
    if (id === "sieve") w.taps = [r.lo, r.lo + 1, r.lo + 2, r.lo + 3];
  },
  introArt: function (g, x, y, w, h) { var i, j; for (i = 0; i < 3; i++) for (j = 0; j < 5; j++) rrDot(g, x + w / 2 - 80 + j * 40, y + h / 2 - 50 + i * 40, i < 2 ? COLF : PURP, { r: 14 }); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), r = roundOf(), c, k, i, A;
    if (id === "find") {
      if (kind === "down" && /^lf\d$/.test(name)) { DRAGF = +name.slice(2); if (w.lf[DRAGF] == null) { w.lf[DRAGF] = 0; sfx.tick(); } return; }
      if (kind === "move" && DRAGF != null) { A = GEO.slots[DRAGF]; var v = rrFindVal(A, x); if (v !== w.lf[DRAGF]) { w.lf[DRAGF] = v; sfx.tick(); } return; }
      if ((kind === "up" || kind === "cancel") && DRAGF != null) { DRAGF = null; return; }
      if (kind === "up" && !moved && name === "") for (k = 0; k < GEO.slots.length; k++) {   /* a tap on the leftover row: up to that place (the same place again takes one off) */
        A = GEO.slots[k];
        if (Math.abs(y - A.y) <= A.P * 0.6 && x >= A.x0 - A.P * 0.5 && x <= A.x0 + (A.d - 0.5) * A.P) {
          var t = clampN(Math.round((x - A.x0) / A.P + 0.5), 0, A.d - 1); if (w.lf[k] === t) t = Math.max(0, t - 1);
          w.lf[k] = t; sfx.tick(); return;
        }
      }
      return;
    }
    if (isOp(id) && w.joined) {
      if (id === "take") {
        if (kind === "up" && name === "orange") { c = rrNear(GEO.orange, x, y, GEO.Ps * 0.9); if (c) { w.mv = stageMv(r, id, false, w.mv); w.mv[c.i] = 1; sfx.pop(); } }
        return;
      }
      if (kind === "down" && name === "loose") { c = rrNear(GEO.loose, x, y, GEO.Ps * 0.8); if (c) DRAG = { i: c.i, x: x, y: y }; return; }
      if (kind === "move" && DRAG) { DRAG.x = x; DRAG.y = y; return; }
      if ((kind === "up" || kind === "cancel") && DRAG) {
        i = DRAG.i; DRAG = null; var F = GEO.frame;
        if (kind === "up" && (!moved || (F && x > F.x - 40 && x < F.x + F.w + 40 && y > F.y - 50 && y < F.y + F.h + 40))) rrToRow(i);
      }
      return;
    }
    if (id !== "sieve" || kind !== "up" || moved || name !== "") return;
    for (i = 0; i < GEO.cells.length; i++) { c = GEO.cells[i]; if (x >= c.x && x < c.x + c.w && y >= c.y && y < c.y + c.h) break; c = null; }
    if (!c) return;
    k = w.taps.indexOf(c.n);
    if (k >= 0) { w.taps.splice(k, 1); sfx.tick(); } else if (w.taps.length >= 4) { softMiss(tr("mFour")); } else { w.taps.push(c.n); sfx.pop(); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    GEO.cells = []; GEO.slots = [];
    if (id === "find") boardFind(g, bw, bh, r, w);
    else if (id === "type") { if (r.id === "frm") boardSeq(g, bw, bh, r, w); else boardMult(g, bw, bh, r, w); }
    else if (isOp(id)) boardOp(g, bw, bh, r, id, w);
    else if (id === "sieve") boardSieve(g, bw, bh, r, w);
    else if (id === "lay6") boardCells(g, bw, bh, r, w, true);
    else if (id === "pickForm") { if (r.id === "sv1") boardRibbon(g, bw, bh, r); else boardCells(g, bw, bh, r, w, false); }
    else if (id === "pickAll") boardRecap(g, bw, bh, r);
    else boardRibbon(g, bw, bh, r);
  },
  geo: function () { return { step: stepId(), cells: GEO.cells, slots: GEO.slots, loose: GEO.loose, frame: GEO.frame, orange: GEO.orange, Ps: GEO.Ps, lf: S.w.lf, mv: S.w.mv, joined: S.w.joined }; },
  pillKeys: { sayFind: 0, sayPred: 0, saySieve: 0, sayLay: 0, sayPick: 0, sayKey: 0,
    rFind: { p: 4779, x: 5, q: 661, y: 3 }, rJoin: { a: 5, b: 3, t: 8, l: 1 }, rTake: { p: 4779, q: 661, l: 2 }, rSieve: { r: 1, l: "2, 3 and 5" }, rForm1: { f: "12k + 2" },
    rForm2: { f: "5k + 3", r: 3 }, rAll: { t: 6, d: 6 }, rLay: 0, rSeq: { d: 5 }, rMult: { n: 91, m: 7, q: 13 }, rRep: { n: 30 },
    mFind: { x: 4, n: 4779, d: 7 }, mJoin: { x: 4, d: 7 }, mTake: { x: 4 }, mSvBad: { n: 50, v: 3, x: 2, r: 1 }, mSvSmall: { r: 2 }, mPick: 0, mNum: 0, mFull: 0, mFour: 0, mRowFull: 0,
    aFind: 0, aJoin: { l: 4 }, aTake: { l: 2 }, aTap: 0, aPick: 0, aNum: { n: 91 },
    hFd1: 0, hFd2: 0, hFd3: { d: 7, k: 682, m: 4774, n: 4779 }, hJ1: 0, hJ2: 0, hJ3: { a: 5, b: 3, t: 8, d: 7 }, hT2: 0, hT3: { a: 5, b: 3 }, hSv1: { r: 2, m: 4 }, hSv2: { m: 4, s: "2, 6, 10" },
    hTap3: { x: 2 }, hF1: 0, hF2: 0, hF3: { L: 12, r: 2 }, hA1: 0, hA2: 0, hA3: { t: 6, d: 6 }, hL1: 0, hL2: 0, hL3: 0, hQ1: { d: 5 }, hQ2: { d: 5 }, hQ3: { z: 13, d: 5 },
    hM1: { m: 7 }, hM2: { m: 7 }, hM3: 0, hR1: 0, hR2: 0, hR3: { l: "2, 3 and 5" } }
};
if (qs.get("test") === "1") setTimeout(function () {   /* the check harness reads these (tail.js exposes neither) */
  if (window.__test) { window.__test.secrets = function () { return S && S.screen === "walk" ? ENG.secrets(roundOf(), stepId(), S.w) : []; }; window.__test.selfcheck = function () { return ENG.selfcheck(); }; }
}, 0);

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "remainder_rows" });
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
