// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch7_viral_newtools/class8_ch7_ratio_table_filler.html ("Ratio Table Filler", M2.S8.T8.C30.2D1; the HTML's own id was class8_ch7_ratio_table_filler).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S8.T8.C30.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Ratio Table Filler board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Ratio Table Filler"></svg>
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
/* Ratio Table Filler · M2.S8.T8.C30.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 7 Proportional Reasoning.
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
var TOOL_ID = "M2.S8.T8.C30.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Ratio Table Filler
// KEY: ratio_table_filler
// PICS: hero_table

/* NCERT Ganita Prakash Grade 8 ch 7 (Proportional Reasoning), 7.1: a ratio table. The base ratio is pinned at the left; a column belongs only when both
   entries took the SAME multiplier. The child predicts, types the blank (the whole column is checked), writes the arrow label, builds a column by ADDING
   (types both entries), judges it, works between columns with no arrow, finds the planted bad column and fixes it.
   Nothing that answers a step (a verdict colour, cross products, a gap, a mismatch line) is drawn before that step is answered. */
Object.assign(STR, {
  title: ["Ratio Table Filler", "अनुपात तालिका भरो", "ગુણોત્તર કોષ્ટક ભરો"],
  blurb: ["Fill the table. Keep the ratio. Label the arrow.", "तालिका भरो। अनुपात बनाए रखो। तीर पर नाम लिखो।", "કોષ્ટક ભરો. ગુણોત્તર જાળવો. તીર પર નામ લખો."],
  finishTitle: ["Ratio tables kept in ratio", "अनुपात में रखी तालिकाएँ", "ગુણોત્તરમાં રાખેલાં કોષ્ટકો"],
  baseW: ["Base", "आधार", "આધાર"], crossW: ["Cross products", "आड़े गुणनफल", "ત્રાંસા ગુણાકાર"],
  gapW: ["Gap {g}", "अंतर {g}", "તફાવત {g}"], noMatchW: ["{p} does not match {q}", "{p}, {q} से मेल नहीं खाता", "{p}, {q} સાથે મેળ ખાતો નથી"], labelW: ["Arrow label", "तीर का नाम", "તીરનું નામ"],
  tPred: ["Top row: {a} → {t}. What must the bottom row do?", "ऊपर की पंक्ति: {a} → {t}। नीचे की पंक्ति में क्या हो?", "ઉપરની હરોળ: {a} → {t}. નીચેની હરોળમાં શું થાય?"],
  tFill: ["Type the blank so the column stays in {a} : {b}.", "खाली जगह भरो ताकि स्तंभ {a} : {b} में रहे।", "ખાલી જગ્યા ભરો, જેથી સ્તંભ {a} : {b} માં રહે."],
  tFillFar: ["No arrow here. Type the blank under {t}.", "यहाँ तीर नहीं है। {t} के नीचे की खाली जगह भरो।", "અહીં તીર નથી. {t} ની નીચેની ખાલી જગ્યા ભરો."],
  tFix: ["Fix it: type the bottom entry that keeps {a} : {b}.", "ठीक करो: नीचे की संख्या लिखो जिससे {a} : {b} रहे।", "સુધારો: નીચેની સંખ્યા લખો, જેથી {a} : {b} રહે."],
  tLabel: ["Label the arrow: how was this column made?", "तीर पर नाम लिखो: यह स्तंभ कैसे बना?", "તીર પર નામ લખો: આ સ્તંભ કેવી રીતે બન્યો?"],
  tLabelFix: ["The label says {l}. Put the true label on the arrow.", "नाम {l} लिखा है। तीर पर सही नाम लगाओ।", "નામ {l} લખેલું છે. તીર પર સાચું નામ મૂકો."],
  tBuild: ["Make the next column: add 4 to both rows.", "अगला स्तंभ बनाओ: दोनों पंक्तियों में 4 जोड़ो।", "આગળનો સ્તંભ બનાવો: બંને હરોળમાં 4 ઉમેરો."],
  tBelong: ["Does the column {t} and {y} belong in {a} : {b}?", "क्या स्तंभ {t} और {y}, {a} : {b} में आता है?", "શું સ્તંભ {t} અને {y}, {a} : {b} માં આવે છે?"],
  tGap: ["Adding to both rows keeps what the same?", "दोनों पंक्तियों में जोड़ने पर क्या वही रहता है?", "બંને હરોળમાં ઉમેરવાથી શું એનું એ જ રહે છે?"],
  tLabelOk: ["The {b} is right. Is the label {l} right?", "{b} सही है। क्या नाम {l} सही है?", "{b} સાચું છે. શું નામ {l} સાચું છે?"],
  tMult: ["What was {s} multiplied by to reach {t}?", "{s} को किससे गुणा करने पर {t} मिला?", "{s} ને શાથી ગુણવાથી {t} મળ્યા?"],
  tBad: ["Tap the column that is NOT in the ratio {a} : {b}.", "जो स्तंभ अनुपात {a} : {b} में नहीं है, उसे दबाओ।", "જે સ્તંભ ગુણોત્તર {a} : {b} માં નથી તેને ટેપ કરો."],
  tRule: ["Which move keeps a new column in the ratio?", "कौन-सा कदम नए स्तंभ को अनुपात में रखता है?", "કયું પગલું નવા સ્તંભને ગુણોત્તરમાં રાખે છે?"],
  oPredMul: ["Same multiplier", "वही गुणनखंड", "સમાન ગુણક"], oPredAdd: ["Add {g} as well", "{g} जोड़ दो", "{g} ઉમેરો"], oPredSame: ["Stay the same", "वैसी ही रहे", "એની એ જ રહે"],
  oGap: ["The gap", "अंतर", "તફાવત"], oRatio: ["The ratio", "अनुपात", "ગુણોત્તર"], oNothing: ["Nothing", "कुछ नहीं", "કંઈ નહીં"],
  oRuleMul: ["Same multiplier", "एक ही गुणनखंड", "સમાન ગુણક"], oRuleAdd: ["Same addition", "एक ही जोड़", "સમાન ઉમેરો"], oRuleTop: ["Add to top only", "सिर्फ़ ऊपर जोड़ना", "ફક્ત ઉપર ઉમેરો"],
  sPred: ["Think first. Pick what must happen.", "पहले सोचो। चुनो क्या होना चाहिए।", "પહેલાં વિચારો. શું થવું જોઈએ તે પસંદ કરો."],
  sFill: ["Tap the digits, then press Check.", "अंक दबाओ, फिर जाँचें दबाओ।", "અંકો દબાવો, પછી તપાસો દબાવો."],
  sLabel: ["Pick the label for the arrow.", "तीर के लिए नाम चुनो।", "તીર માટે નામ પસંદ કરો."],
  sBuild: ["Tap a box, type its number, then Check.", "खाना दबाओ, संख्या लिखो, फिर जाँचें।", "ખાનું દબાવો, સંખ્યા લખો, પછી તપાસો."],
  sGap: ["Ratio = top : bottom. Gap = bottom − top.", "अनुपात = ऊपर : नीचे। अंतर = नीचे − ऊपर।", "ગુણોત્તર = ઉપર : નીચે. તફાવત = નીચે − ઉપર."],
  sBad: ["Tap the column that does not fit.", "जो स्तंभ मेल नहीं खाता, उसे दबाओ।", "જે સ્તંભ બંધબેસતો નથી તેને ટેપ કરો."],
  sPick: ["Look at the table. Pick an answer.", "तालिका देखो। उत्तर चुनो।", "કોષ્ટક જુઓ. જવાબ પસંદ કરો."],
  rFill: ["{t} : {b} keeps the ratio!", "{t} : {b} अनुपात बनाए रखता है!", "{t} : {b} ગુણોત્તર જાળવે છે!"],
  mFill: ["Bottom needs the same multiplier as top.", "नीचे भी वही गुणनखंड लगे जो ऊपर लगा।", "નીચે પણ ઉપર જેવો જ ગુણક લાગે."],
  aFill: ["The blank is {b}. Same multiplier.", "खाली जगह {b} है। वही गुणनखंड।", "ખાલી જગ્યા {b} છે. સમાન ગુણક."],
  rLabel: ["Yes! That is how the column was made.", "हाँ! स्तंभ इसी से बना है।", "હા! સ્તંભ આનાથી જ બન્યો છે."],
  mLabel: ["That did not make this column.", "इससे यह स्तंभ नहीं बना।", "આનાથી આ સ્તંભ બન્યો નથી."],
  aLabel: ["The arrow really says {l}.", "तीर पर असल में {l} है।", "તીર પર ખરેખર {l} છે."],
  rBuild: ["Yes! {a} + 4 = {t} and {b} + 4 = {y}.", "हाँ! {a} + 4 = {t} और {b} + 4 = {y}।", "હા! {a} + 4 = {t} અને {b} + 4 = {y}."],
  mBuildT: ["Top box: add 4 to {a}.", "ऊपर का खाना: {a} में 4 जोड़ो।", "ઉપરનું ખાનું: {a} માં 4 ઉમેરો."],
  mBuildB: ["Bottom box: add 4 to {b}.", "नीचे का खाना: {b} में 4 जोड़ो।", "નીચેનું ખાનું: {b} માં 4 ઉમેરો."],
  mBuildTB: ["Add 4 to {a} on top and 4 to {b} below.", "ऊपर {a} में 4 और नीचे {b} में 4 जोड़ो।", "ઉપર {a} માં 4 અને નીચે {b} માં 4 ઉમેરો."],
  aBuild: ["Here is the column with 4 added.", "यह रहा 4 जोड़ने वाला स्तंभ।", "આ રહ્યો 4 ઉમેરેલો સ્તંભ."],
  rPred: ["Yes! Both rows take the same multiplier.", "हाँ! दोनों पंक्तियों का गुणनखंड एक है।", "હા! બંને હરોળનો ગુણક સમાન છે."],
  mPredAdd: ["Adding {g} makes {t} : {z}, not like {a} : {b}.", "{g} जोड़ने से {t} : {z} बनता है, {a} : {b} जैसा नहीं।", "{g} ઉમેરતાં {t} : {z} બને, {a} : {b} જેવું નહીં."],
  mPredSame: ["Staying gives {t} : {b}, not like {a} : {b}.", "वैसा रहे तो {t} : {b}, {a} : {b} जैसा नहीं।", "એમ જ રહે તો {t} : {b}, {a} : {b} જેવું નહીં."],
  aPred: ["The bottom row takes the same multiplier.", "नीचे की पंक्ति का गुणनखंड भी वही है।", "નીચેની હરોળનો ગુણક પણ એ જ છે."],
  rBelong: ["Right: {u} ≠ {v}, so it does not belong.", "सही: {u} ≠ {v}, इसलिए यह नहीं आता।", "સાચું: {u} ≠ {v}, તેથી તે આવતો નથી."],
  mBelong: ["Cross-multiply and compare.", "आड़े गुणा करके तुलना करो।", "ત્રાંસા ગુણીને સરખાવો."],
  aBelong: ["It does not belong: {u} ≠ {v}.", "यह नहीं आता: {u} ≠ {v}।", "તે આવતો નથી: {u} ≠ {v}."],
  rGapQ: ["Yes! Adding keeps the gap, not the ratio.", "हाँ! जोड़ने से अंतर रहता है, अनुपात नहीं।", "હા! ઉમેરવાથી તફાવત રહે છે, ગુણોત્તર નહીં."],
  mGapR: ["{u} ≠ {v}: the ratio did change.", "{u} ≠ {v}: अनुपात तो बदल गया।", "{u} ≠ {v}: ગુણોત્તર તો બદલાયો."],
  mGapN: ["One thing stayed. Compare the columns.", "एक चीज़ वही रही। स्तंभों की तुलना करो।", "એક વસ્તુ એ જ રહી. સ્તંભો સરખાવો."],
  aGapQ: ["Adding keeps the gap the same.", "जोड़ने से अंतर वही रहता है।", "ઉમેરવાથી તફાવત એનો એ જ રહે છે."],
  rLabelOk: ["Right. The rows gained {g1} and {g2}.", "सही। पंक्तियाँ {g1} और {g2} बढ़ीं।", "સાચું. હરોળ {g1} અને {g2} વધી."],
  mLabelOk: ["Compare how much each row gained.", "देखो हर पंक्ति कितनी बढ़ी।", "જુઓ દરેક હરોળ કેટલી વધી."],
  aLabelOk: ["The top gained {g1}, the bottom {g2}.", "ऊपर {g1} बढ़ा, नीचे {g2}।", "ઉપર {g1} વધ્યું, નીચે {g2}."],
  rBad: ["Yes! {t} : {y} does not match {a} : {b}.", "हाँ! {t} : {y}, {a} : {b} से मेल नहीं खाता।", "હા! {t} : {y}, {a} : {b} સાથે મેળ ખાતો નથી."],
  mBad: ["{t} : {y} fits: {a} × {y} = {b} × {t}.", "{t} : {y} ठीक है: {a} × {y} = {b} × {t}।", "{t} : {y} બંધબેસે છે: {a} × {y} = {b} × {t}."],
  aBad: ["It is {t} : {y}: {u} ≠ {v}.", "यह {t} : {y} है: {u} ≠ {v}।", "તે {t} : {y} છે: {u} ≠ {v}."],
  rMult: ["Yes! {s} × {m} = {t}.", "हाँ! {s} × {m} = {t}।", "હા! {s} × {m} = {t}."],
  mMultAdd: ["{s} + {d} = {t}, but that is adding.", "{s} + {d} = {t}, पर यह जोड़ है।", "{s} + {d} = {t}, પણ આ સરવાળો છે."],
  mMultFlip: ["{s} × {f} is less than {s}, not {t}.", "{s} × {f}, {s} से छोटा है, {t} नहीं।", "{s} × {f}, {s} થી નાનું છે, {t} નહીં."],
  mMultNear: ["{s} × {n} = {p}, not {t}.", "{s} × {n} = {p}, {t} नहीं।", "{s} × {n} = {p}, {t} નહીં."],
  aMult: ["The multiplier is {m}: {t} ÷ {s}.", "गुणनखंड {m} है: {t} ÷ {s}।", "ગુણક {m} છે: {t} ÷ {s}."],
  rRule: ["Right! Only a common multiplier works.", "सही! सिर्फ़ एक ही गुणनखंड चलता है।", "સાચું! ફક્ત સમાન ગુણક ચાલે છે."],
  mRuleAdd: ["Same addition keeps the gap, not the ratio.", "एक ही जोड़ से अंतर रहता है, अनुपात नहीं।", "સમાન ઉમેરાથી તફાવત રહે, ગુણોત્તર નહીં."],
  mRuleTop: ["Changing only the top breaks the ratio.", "सिर्फ़ ऊपर बदलने से अनुपात टूटता है।", "ફક્ત ઉપર બદલવાથી ગુણોત્તર તૂટે છે."],
  aRule: ["Same multiplier on both rows.", "दोनों पंक्तियों पर एक ही गुणनखंड।", "બંને હરોળ પર સમાન ગુણક."],
  hP1: ["What happened to the top row, {a} → {t}?", "ऊपर की पंक्ति {a} → {t} में क्या हुआ?", "ઉપરની હરોળ {a} → {t} માં શું થયું?"],
  hP2: ["Was it a multiplier or an addition?", "गुणनखंड था या जोड़?", "ગુણક હતો કે સરવાળો?"],
  hP3: ["Try +{g} on both: {t} : {z}. Like {a} : {b}?", "दोनों में +{g}: {t} : {z}। {a} : {b} जैसा?", "બંનેમાં +{g}: {t} : {z}. {a} : {b} જેવું?"],
  hF1: ["What was the top row multiplied by?", "ऊपर की पंक्ति को किससे गुणा किया?", "ઉપરની હરોળને શાથી ગુણી?"],
  hF2: ["Use the same multiplier on the bottom.", "नीचे की पंक्ति पर भी वही गुणनखंड लगाओ।", "નીચેની હરોળ પર પણ એ જ ગુણક લગાવો."],
  hF3: ["{s} × {m} = {t}, so {sb} × {m} = ?", "{s} × {m} = {t}, तो {sb} × {m} = ?", "{s} × {m} = {t}, તો {sb} × {m} = ?"],
  hG1: ["No arrow: work out the multiplier.", "तीर नहीं है: गुणनखंड खुद निकालो।", "તીર નથી: ગુણક જાતે શોધો."],
  hG2: ["Compare the top entries {s} and {t}.", "ऊपर के अंकों {s} और {t} की तुलना करो।", "ઉપરના અંકો {s} અને {t} સરખાવો."],
  hL1: ["Compare the two top entries.", "ऊपर के दोनों अंकों की तुलना करो।", "ઉપરના બંને અંકો સરખાવો."],
  hL2: ["Divide the new top by the old top.", "नए ऊपरी अंक को पुराने से भाग दो।", "નવા ઉપરના અંકને જૂનાથી ભાગો."],
  hL3: ["Write {t} ÷ {s} as a fraction, simplest form.", "{t} ÷ {s} को सरलतम भिन्न में लिखो।", "{t} ÷ {s} ને સાદા અપૂર્ણાંકમાં લખો."],
  hB1: ["Start from the column {a} : {b}.", "स्तंभ {a} : {b} से शुरू करो।", "સ્તંભ {a} : {b} થી શરૂ કરો."],
  hB2: ["Add 4 to the top, then 4 to the bottom.", "ऊपर 4 जोड़ो, फिर नीचे 4 जोड़ो।", "ઉપર 4 ઉમેરો, પછી નીચે 4 ઉમેરો."],
  hB3: ["Top: {a} + 4. Bottom: {b} + 4.", "ऊपर: {a} + 4। नीचे: {b} + 4।", "ઉપર: {a} + 4. નીચે: {b} + 4."],
  hBe1: ["Is {t} : {y} the base times one number?", "क्या {t} : {y} आधार को एक संख्या से गुणा है?", "શું {t} : {y} આધારને એક સંખ્યાથી ગુણેલો છે?"],
  hBe2: ["Cross-multiply: {a} × {y} and {b} × {t}.", "आड़े गुणा: {a} × {y} और {b} × {t}।", "ત્રાંસા ગુણાકાર: {a} × {y} અને {b} × {t}."],
  hBe3: ["Work out both products. Are they equal?", "दोनों गुणनफल निकालो। क्या बराबर हैं?", "બંને ગુણાકાર શોધો. શું સરખા છે?"],
  hGp1: ["Gap = bottom − top in a column.", "अंतर = स्तंभ में नीचे − ऊपर।", "તફાવત = સ્તંભમાં નીચે − ઉપર."],
  hGp2: ["Did the gap change? Did the ratio?", "क्या अंतर बदला? क्या अनुपात बदला?", "શું તફાવત બદલાયો? શું ગુણોત્તર?"],
  hGp3: ["Find {b1} − {t1} and {y} − {t}.", "{b1} − {t1} और {y} − {t} निकालो।", "{b1} − {t1} અને {y} − {t} શોધો."],
  hO1: ["How much did each row gain?", "हर पंक्ति कितनी बढ़ी?", "દરેક હરોળ કેટલી વધી?"],
  hO2: ["{a} to {t} is a gain of {g1}.", "{a} से {t} तक {g1} की बढ़त।", "{a} થી {t} સુધી {g1} નો વધારો."],
  hO3: ["Now find the gain from {c} to {b}.", "अब {c} से {b} तक की बढ़त निकालो।", "હવે {c} થી {b} સુધીનો વધારો શોધો."],
  hD1: ["Test each column against {a} : {b}.", "हर स्तंभ को {a} : {b} से परखो।", "દરેક સ્તંભને {a} : {b} સાથે ચકાસો."],
  hD2: ["Cross-multiply: {a} × bottom, {b} × top.", "आड़े गुणा: {a} × नीचे, {b} × ऊपर।", "ત્રાંસા ગુણાકાર: {a} × નીચે, {b} × ઉપર."],
  hD3: ["Try {t} : {y}: {a} × {y} and {b} × {t}.", "{t} : {y} परखो: {a} × {y} और {b} × {t}।", "{t} : {y} ચકાસો: {a} × {y} અને {b} × {t}."],
  hM2: ["Divide {t} by {s}.", "{t} को {s} से भाग दो।", "{t} ને {s} થી ભાગો."],
  hM3: ["Write {t}/{s} in simplest form.", "{t}/{s} को सरलतम रूप में लिखो।", "{t}/{s} ને સાદા રૂપમાં લખો."],
  hR1: ["Which move kept every good column?", "किस कदम से हर सही स्तंभ बना?", "કયા પગલાથી દરેક સાચો સ્તંભ બન્યો?"],
  hR2: ["Look at {a} : {b} and {c} : {d}.", "{a} : {b} और {c} : {d} देखो।", "{a} : {b} અને {c} : {d} જુઓ."],
  hR3: ["{a} → {c} and {b} → {d}: same + or same ×?", "{a} → {c} और {b} → {d}: एक ही + या एक ही ×?", "{a} → {c} અને {b} → {d}: સમાન + કે સમાન ×?"],
  wF1: ["The top row went from {s} to {t}: ×{m}.", "ऊपर की पंक्ति {s} से {t}: ×{m}।", "ઉપરની હરોળ {s} થી {t}: ×{m}."],
  wF2: ["The bottom row takes the same multiplier.", "नीचे की पंक्ति पर भी वही गुणनखंड।", "નીચેની હરોળ પર પણ સમાન ગુણક."],
  wF3: ["{sb} × {m} = {b}.", "{sb} × {m} = {b}।", "{sb} × {m} = {b}."],
  wF4: ["Check: {a} × {b} = {c} × {t} = {x}.", "जाँच: {a} × {b} = {c} × {t} = {x}।", "ચકાસણી: {a} × {b} = {c} × {t} = {x}."],
  wK1: ["Adding {k} to both rows gives {t} and {y}.", "दोनों में {k} जोड़ने पर {t} और {y} मिलता है।", "બંનેમાં {k} ઉમેરતાં {t} અને {y} મળે છે."],
  wK2: ["Cross-multiply: {p} × {y} = {u}.", "आड़े गुणा: {p} × {y} = {u}।", "ત્રાંસા ગુણાકાર: {p} × {y} = {u}."],
  wK3: ["And {q} × {t} = {v}.", "और {q} × {t} = {v}।", "અને {q} × {t} = {v}."],
  wK4: ["{u} and {v} differ: not in the ratio.", "{u} और {v} अलग हैं: अनुपात में नहीं।", "{u} અને {v} જુદા છે: ગુણોત્તરમાં નથી."],
  wK5: ["Adding keeps the gap, not the ratio.", "जोड़ने से अंतर रहता है, अनुपात नहीं।", "ઉમેરવાથી તફાવત રહે છે, ગુણોત્તર નહીં."],
  wA1: ["The column {t} : {b} keeps the ratio.", "स्तंभ {t} : {b} अनुपात बनाए रखता है।", "સ્તંભ {t} : {b} ગુણોત્તર જાળવે છે."],
  wA2: ["The top gained {g1}: {a} to {t}.", "ऊपर {g1} बढ़ा: {a} से {t}।", "ઉપર {g1} વધ્યું: {a} થી {t}."],
  wA3: ["The bottom gained {g2}: {c} to {b}.", "नीचे {g2} बढ़ा: {c} से {b}।", "નીચે {g2} વધ્યું: {c} થી {b}."],
  wA4: ["Different gains: no one addition did it.", "अलग बढ़त: कोई एक जोड़ नहीं है।", "જુદો વધારો: કોઈ એક સરવાળો નથી."],
  wA5: ["It was multiplied by {m}.", "यह {m} से गुणा हुआ।", "તે {m} થી ગુણાયો."],
  wB1: ["Cross-multiply each column with {a} : {b}.", "हर स्तंभ को {a} : {b} से आड़े गुणा करो।", "દરેક સ્તંભને {a} : {b} સાથે ત્રાંસા ગુણો."],
  wB2: ["{t} : {y}: {a} × {y} = {u}.", "{t} : {y}: {a} × {y} = {u}।", "{t} : {y}: {a} × {y} = {u}."],
  wB3: ["And {b} × {t} = {v}.", "और {b} × {t} = {v}।", "અને {b} × {t} = {v}."],
  wB4: ["{u} and {v} differ: not in the ratio.", "{u} और {v} अलग हैं: अनुपात में नहीं।", "{u} અને {v} જુદા છે: ગુણોત્તરમાં નથી."],
  wB5: ["The right bottom entry is {x}.", "सही नीचे की संख्या {x} है।", "નીચેની સાચી સંખ્યા {x} છે."]
});

var RR = [
  { kind: "fill", A: 4, B: 6, t: 10, steps: ["pickPred", "fill", "label"], predOrder: [1, 0, 2], labOrder: [2, 0, 3, 1] },
  { kind: "fill", A: 2, B: 3, t: 8, steps: ["fill", "label"], labOrder: [0, 3, 1, 2] },
  { kind: "break", A: 4, B: 6, c1: [8, 12], steps: ["build", "pickBelong", "pickGap"], gapOrder: [1, 0, 2] },
  { kind: "lab", A: 4, B: 6, t: 10, given: { k: "+", v: 6 }, steps: ["pickLabel", "label"], labOrder: [3, 2, 0, 1] },
  { kind: "far", A: 2, B: 5, c1: [6, 15], t: 14, steps: ["fill", "pickMult"], multOrder: [0, 1, 2, 3] },
  { kind: "bad", A: 3, B: 4, cols: [[6, 8], [9, 12], [12, 15], [15, 20]], bad: 2, steps: ["findBad", "fix", "pickRule"], ruleOrder: [1, 2, 0] }
];
RR.forEach(function (r) {   /* the expected blank, computed from the ratio and never typed in by hand */
  var t = r.kind === "bad" ? r.cols[r.bad][0] : r.t;
  if (r.kind !== "break") { r.y = t * r.B / r.A; if (r.y !== Math.round(r.y)) throw new Error("non-integer blank"); }
});

function rtRed(n, d) { var g = gcd(n, d) || 1; return [n / g, d / g]; }
function rtM(t, s) { var q = rtRed(t, s); return q[1] === 1 ? String(q[0]) : q[0] + "/" + q[1]; }
function rtOp(t, s) { var q = rtRed(t, s); return { k: "x", n: q[0], d: q[1] }; }
function rtOpStr(o) { return o.k === "+" ? "+" + o.v : o.n === 1 && o.d > 1 ? "÷" + o.d : "×" + o.n + (o.d > 1 ? "/" + o.d : ""); }
function rtPast(r, name) { var i = r.steps.indexOf(name); return i >= 0 && (i < S.si || (S.closed && i <= S.si)); }
function rtFrom(r) { return r.kind === "far" ? r.c1[0] : r.A; }
function rtLabOps(r) {   /* the four candidate arrow labels: [true, the additive route, the flipped multiplier, a near whole number] */
  var s = r.A, t = r.t, o = rtOp(t, s), c = [o, { k: "+", v: t - s }, { k: "x", n: o.d, d: o.n }, { k: "x", n: o.d > 1 ? Math.round(o.n / o.d) : o.n + 1, d: 1 }];
  return r.labOrder.map(function (i) { return c[i]; });
}
function rtAdded(r) { if (!r.c1) return { k: 0, t: 0, y: 0 }; return { k: 4, t: r.c1[0] + 4, y: r.c1[1] + 4 }; }   /* the column the build step asks for: +4 on both rows */
function rtMultOpts(r) {
  var s = r.c1[0], t = r.t, o = rtOp(t, s), c = ["+" + (t - s), "×" + o.d + "/" + o.n, "×" + o.n + "/" + o.d, "×" + Math.round(o.n / o.d)];
  return r.multOrder.map(function (i) { return c[i]; });
}
function rtLab(r, w, id) {   /* what the arrow shows right now */
  var ops = rtLabOps(r);
  if (rtPast(r, "label")) return { op: ops[r.labOrder.indexOf(0)], st: "ok" };
  if (id === "label" && w.lab >= 0) return { op: ops[w.lab], st: "pick" };
  if (r.given) return { op: r.given, st: rtPast(r, "pickLabel") ? "bad" : "given" };   /* coral only after the child has judged it */
  return { op: null, st: "slot" };
}
function rtModel(r, w, id) {   /* the table as the child sees it: columns (the base first), the arrows between them */
  var cols = [{ t: r.A, b: r.B, st: "base" }], arrows = [], ty = w.val !== "" ? +w.val : null, k, dn;
  if (r.kind === "fill") {
    dn = rtPast(r, "fill");
    cols.push({ t: r.t, b: dn ? r.y : ty, blank: !dn, st: dn ? "ok" : w.mark === "bad" ? "bad" : "plain", dr: !dn && w.mark === "bad" ? [r.t, ty] : null });
    arrows.push({ a: 0, b: 1, lab: rtLab(r, w, id) });
  } else if (r.kind === "lab") {
    cols.push({ t: r.t, b: r.y, st: "ok" });
    arrows.push({ a: 0, b: 1, lab: rtLab(r, w, id) });
  } else if (r.kind === "break") {
    cols.push({ t: r.c1[0], b: r.c1[1], st: "ok" }); arrows.push({ a: 0, b: 1, lab: { op: rtOp(r.c1[0], r.A), st: "ok" } });
    k = rtAdded(r); var judged = rtPast(r, "pickBelong");
    if (!rtPast(r, "build")) cols.push({ t: w.bt !== "" ? +w.bt : null, b: w.bb !== "" ? +w.bb : null, blankT: true, blank: true, st: "plain", act: S.closed ? "" : w.cell, miss: w.mark || "", newc: true });
    else cols.push({ t: k.t, b: k.y, st: judged ? "bad" : "plain", dr: judged ? [k.t, k.y] : null });   /* plain until the child says whether it belongs */
    arrows.push({ a: 1, b: 2, lab: { op: { k: "+", v: k.k }, st: judged ? "bad" : "given" } });
  } else if (r.kind === "far") {
    cols.push({ t: r.c1[0], b: r.c1[1], st: "ok" }); arrows.push({ a: 0, b: 1, lab: { op: rtOp(r.c1[0], r.A), st: "ok" } });
    cols.push({ gap: true });
    dn = rtPast(r, "fill");
    cols.push({ t: r.t, b: dn ? r.y : ty, blank: !dn, st: dn ? "ok" : w.mark === "bad" ? "bad" : "plain", dr: !dn && w.mark === "bad" ? [r.t, ty] : null });
    if (rtPast(r, "pickMult")) arrows.push({ a: 1, b: 3, lab: { op: rtOp(r.t, r.c1[0]), st: "ok" } });
    else if (id === "pickMult") arrows.push({ a: 1, b: 3, lab: { op: null, st: "ask" } });
  } else {
    var found = rtPast(r, "findBad"), fixed = rtPast(r, "fix");
    r.cols.forEach(function (p, i) {
      var c = { t: p[0], b: p[1], st: "ok", idx: i };
      if (!found) c.st = w.sel === i ? "sel" : "plain";
      else if (i === r.bad) {   /* found: coral, its bottom box open to be fixed */
        if (fixed) c.b = r.y;
        else { c.st = "bad"; c.blank = true; c.b = ty; c.dr = [p[0], w.mark === "bad" && ty != null ? ty : p[1]]; }
      }
      cols.push(c);
    });
  }
  return { cols: cols, arrows: arrows };
}

/* ---- drawing ---- */
var RG = { cx: [], Y1: 0, rh: 0 };
function rtOpWidth(op, size) {
  if (op.k === "x" && op.d > 1 && op.n > 1) { var fs = size * 0.9; return measure("×", size) + 8 + Math.max(measure(String(op.n), fs), measure(String(op.d), fs)) + 14; }
  return measure(rtOpStr(op), size);
}
function rtFrac(g, n, d, cx, cy, size, col) {   /* a stacked fraction whose two digit boxes do not touch */
  var tw = Math.max(measure(n, size), measure(d, size)) + 14;
  txt(g, n, cx, cy - 0.2 * size, { size: "label", anchor: "middle", fill: col }).setAttribute("font-size", size);
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: col, "stroke-width": Math.max(3, size * 0.08), "stroke-linecap": "round" }, g);
  txt(g, d, cx, cy + size, { size: "label", anchor: "middle", fill: col }).setAttribute("font-size", size);
}
function rtOpDraw(g, cx, cy, op, col, size) {   /* "+6", "×4", "÷4" or "×" beside a stacked fraction */
  if (op.k === "x" && op.d > 1 && op.n > 1) {
    var fs = size * 0.9, wx = measure("×", size), fw = Math.max(measure(String(op.n), fs), measure(String(op.d), fs)) + 14, x0 = cx - (wx + 8 + fw) / 2;
    txt(g, "×", x0 + wx / 2, cy + size * 0.35, { size: "label", anchor: "middle", fill: col }).setAttribute("font-size", size);
    rtFrac(g, String(op.n), String(op.d), x0 + wx + 8 + fw / 2, cy, fs, col);
  } else txt(g, rtOpStr(op), cx, cy + size * 0.35, { size: "label", anchor: "middle", fill: col }).setAttribute("font-size", size);
}
var RT_COL = { base: ["#E3ECF6", "#2F5D8A", 5], ok: ["#E3ECF6", "#2F5D8A", 5], plain: ["#fff", "#DAD5C8", 3], sel: ["#fff", "#5B55E7", 7], bad: ["#FDEBE6", "#D9604C", 5] };
function rtCol(g, c, cx, cw, Y1, rh, gp) {
  var ns = Math.round(rh * 0.7);
  var S0 = RT_COL[c.st];
  el("rect", { x: cx - cw / 2 - 10, y: Y1 - 10, width: cw + 20, height: 2 * rh + gp + 20, rx: 20, fill: S0[0], stroke: S0[1], "stroke-width": S0[2] }, g);
  [[c.t, Y1, !!c.blankT, "t"], [c.b, Y1 + rh + gp, !!c.blank, "b"]].forEach(function (cell) {
    var v = cell[0], y = cell[1], blank = cell[2], on = c.act === cell[3], miss = c.miss && c.miss.indexOf(cell[3]) >= 0;
    el("rect", { x: cx - cw / 2, y: y, width: cw, height: rh, rx: 12, fill: on ? "#F1F0FE" : "#fff", stroke: on ? C.purple : miss || (blank && c.st === "bad") ? C.coral : blank ? C.accent : C.hair, "stroke-width": on ? 6 : blank ? 4 : 2, "stroke-dasharray": blank && v == null && !on ? "10 8" : null }, g);
    txt(g, v == null ? "?" : String(v), cx, y + rh / 2 + ns * 0.35, { size: "xl", anchor: "middle", fill: v == null ? "#9AA7B8" : (c.st === "bad" && blank) || miss ? C.coralDark : C.ink }).setAttribute("font-size", ns);
  });
}
function rtArrow(g, x1, x2, yb, lab) {
  var h = 46, mx = (x1 + x2) / 2, col = lab.st === "ok" ? C.accent : lab.st === "bad" ? C.coral : lab.st === "pick" || lab.st === "ask" ? C.purple : lab.st === "given" ? "#5E6B7E" : "#8A93A3", dash = lab.st === "slot" || lab.st === "ask" ? "9 9" : null;
  el("path", { d: "M" + x1 + " " + yb + " Q" + mx + " " + (yb - 2 * h) + " " + x2 + " " + yb, fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-dasharray": dash }, g);
  var dx = (x2 - x1) / 2, dy = 2 * h, L = Math.hypot(dx, dy), ux = dx / L, uy = dy / L, bx = x2 - ux * 22, by = yb - uy * 22;
  el("path", { d: "M" + (x2 + ux * 2) + " " + (yb + 6 + uy * 2) + " L" + (bx - uy * 12) + " " + (by + ux * 12) + " L" + (bx + uy * 12) + " " + (by - ux * 12) + " Z", fill: col }, g);
  var cy = yb - h, op = lab.op, fr = op && op.k === "x" && op.d > 1 && op.n > 1, ch = fr ? 88 : 58, cwid = op ? Math.max(104, rtOpWidth(op, 40) + 40) : 130;
  el("rect", { x: mx - cwid / 2, y: cy - ch / 2, width: cwid, height: ch, rx: 22, fill: lab.st === "bad" ? "#FFF1EE" : "#fff", stroke: col, "stroke-width": 4, "stroke-dasharray": dash }, g);
  if (op) rtOpDraw(g, mx, cy, op, lab.st === "bad" ? C.coralDark : lab.st === "ok" ? C.accentDark : lab.st === "pick" ? C.purple : C.ink, 40);   /* "given": a label the task states, not yet judged */
  else txt(g, "?", mx, cy + 14, { size: "prompt", anchor: "middle", fill: col });
}
function rtFlagChip(g, c, cx, cy, r, w, lo, hi) {   /* one plain line under a flagged column: "8 : 9 does not match 2 : 3", in the table's own numbers */
  var t1 = tr("noMatchW", { p: c.dr[0] + " : " + c.dr[1], q: r.A + " : " + r.B }), w1 = measure(t1, T.micro) + 34, ln = anim(w.at, 400), gg = grp(g, ln ? { class: "np-lay", style: ln } : {});
  chip(gg, clampN(cx, lo + w1 / 2, hi - w1 / 2), cy, t1, { size: "micro", fill: "#FFF1EE", stroke: C.coral, ink: C.coralDark });
}
function rtCross(g, x, y, p, q, t, yy, anim0) {   /* the cross products of the base p : q AS THE TABLE SHOWS IT and the new column t : yy, drawn as two diagonals */
  var W2 = 330, xl = x + 86, xr = x + W2 - 86, ra = y + 78, rb = y + 168, u = p * yy, v = q * t, gg = grp(g, anim0 ? { class: "np-lay", style: anim0 } : {});
  txt(gg, tr("crossW"), x + W2 / 2, y + 26, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  gline(gg, [xl + 34, ra + 6], [xr - 34, rb - 40], C.accent, 6); gline(gg, [xr - 34, ra + 6], [xl + 34, rb - 40], C.coral, 6);
  [[p, xl, ra, C.ink], [q, xr, ra, C.ink], [t, xl, rb, C.ink], [yy, xr, rb, C.ink]].forEach(function (n) { txt(gg, String(n[0]), n[1], n[2] + 18, { size: "xl", anchor: "middle", fill: n[3] }); });
  txt(gg, p + " × " + yy + " = " + u, x + W2 / 2, y + 236, { size: "label", anchor: "middle", fill: C.accentDark, maxw: W2 });
  txt(gg, q + " × " + t + " = " + v, x + W2 / 2, y + 282, { size: "label", anchor: "middle", fill: C.coralDark, maxw: W2 });
  txt(gg, u + " ≠ " + v, x + W2 / 2, y + 328, { size: "prompt", anchor: "middle", fill: C.ink, maxw: W2 });
}
function rtKey(d) {   /* the keypad types into the open box: the blank on a fill step, the chosen box (top / bottom) on the build step */
  var w = S.w; if (S.closed) return;
  var f = stepId() === "build" ? (w.cell === "t" ? "bt" : "bb") : "val", v = w[f];
  if (d === "b") v = v.slice(0, -1); else { if (v === "0") v = ""; if (v.length < 3) v += d; }
  w[f] = v; w.mark = null; sfx.tick();
}
function rtBackIcon(g, cx, cy, col) {
  el("path", { d: "M" + (cx - 30) + " " + cy + " L" + (cx - 12) + " " + (cy - 20) + " H" + (cx + 28) + " V" + (cy + 20) + " H" + (cx - 12) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 9) + " l 16 18 M" + (cx + 14) + " " + (cy - 9) + " l -16 18", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
}
function rtKeypad(g, x, y) {
  [["1", "2", "3", "4"], ["5", "6", "7", "8"], ["9", "0", "b"]].forEach(function (row, ri) {
    row.forEach(function (k, ci) {
      var kx = x + ci * 112, ky = y + ri * 112;
      if (k === "b") mkIconBtn(g, "key:b", "delete", kx, ky, 104, 104, rtBackIcon, null, function () { rtKey("b"); }, { kind: "ghost", disabled: S.closed });
      else bbtn(g, "key:" + k, k, kx, ky, 104, 104, k, function () { rtKey(k); }, { kind: "ghost", size: "xl", disabled: S.closed });
    });
  });
}
function rtLabelPanel(g, x, y, r, w) {
  var ops = rtLabOps(r);
  txt(g, tr("labelW"), x + 220, y - 20, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft });
  ops.forEach(function (op, i) {
    var bx = x + (i % 2) * 226, by = y + Math.floor(i / 2) * 116, on = w.lab === i;
    var b = bbtn(g, "lab:" + i, rtOpStr(op), bx, by, 214, 104, null, function () { w.lab = i; sfx.tick(); }, { kind: "ghost", selected: on, disabled: S.closed, dim: false });
    rtOpDraw(b, bx + 107, by + 52, op, on ? C.accentDark : C.accent, 44);
  });
}

/* ---- the engine ---- */
function rtGood(r) { for (var i = 0; i < r.cols.length; i++) if (i !== r.bad) return r.cols[i]; }   /* a column that fits, for the method hint */
function rtHintSet(r, id, w) {
  var s = r.kind === "far" ? r.c1[0] : r.A, sb = r.kind === "far" ? r.c1[1] : r.B, t = r.kind === "bad" ? r.cols[r.bad][0] : r.t, m = rtM(t, s), ad = rtAdded(r, w);
  if (r.kind === "far") { s = r.A; sb = r.B; m = rtM(t, s); }   /* the far blank is reached from the BASE, so no hint names the 6 -> 14 multiplier the next step asks for */
  if (id === "pickPred") return [tr("hP1", { a: r.A, t: r.t }), tr("hP2"), tr("hP3", { g: r.t - r.A, t: r.t, z: r.B + r.t - r.A, a: r.A, b: r.B })];
  if (id === "fill" || id === "fix") return [r.kind === "far" ? tr("hG1") : tr("hF1"), r.kind === "far" ? tr("hG2", { s: s, t: t }) : tr("hF2"), tr("hF3", { s: s, m: m, t: t, sb: sb })];
  if (id === "label") return [tr("hL1"), tr("hL2"), tr("hL3", { t: r.t, s: r.A })];
  if (id === "build") return [tr("hB1", { a: r.c1[0], b: r.c1[1] }), tr("hB2"), tr("hB3", { a: r.c1[0], b: r.c1[1] })];
  if (id === "pickBelong") return [tr("hBe1", { t: ad.t, y: ad.y }), tr("hBe2", { a: r.A, b: r.B, t: ad.t, y: ad.y }), tr("hBe3")];
  if (id === "pickGap") return [tr("hGp1"), tr("hGp2"), tr("hGp3", { b1: r.c1[1], t1: r.c1[0], y: ad.y, t: ad.t })];
  if (id === "pickLabel") return [tr("hO1"), tr("hO2", { a: r.A, t: r.t, g1: r.t - r.A }), tr("hO3", { c: r.B, b: r.y })];
  if (id === "pickMult") return [tr("hL1"), tr("hM2", { t: r.t, s: r.c1[0] }), tr("hM3", { t: r.t, s: r.c1[0] })];
  var g0 = r.cols ? rtGood(r) : null;
  if (id === "findBad") return [tr("hD1", { a: r.A, b: r.B }), tr("hD2", { a: r.A, b: r.B }), tr("hD3", { a: r.A, b: r.B, t: g0[0], y: g0[1] })];
  return [tr("hR1"), tr("hR2", { a: r.cols[0][0], b: r.cols[0][1], c: r.cols[1][0], d: r.cols[1][1] }), tr("hR3", { a: r.cols[0][0], b: r.cols[0][1], c: r.cols[1][0], d: r.cols[1][1] })];
}
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return { val: "", mark: null, lab: -1, bt: "", bb: "", cell: "t", sel: -1, at: 0 }; },
  task: function (r, id, w) {
    var ad = rtAdded(r, w);
    if (id === "pickPred") return tr("tPred", { a: r.A, t: r.t });
    if (id === "fill") return r.kind === "far" ? tr("tFillFar", { t: r.t }) : tr("tFill", { a: r.A, b: r.B });
    if (id === "fix") return tr("tFix", { a: r.A, b: r.B });
    if (id === "label") return r.given ? tr("tLabelFix", { l: rtOpStr(r.given) }) : tr("tLabel");
    if (id === "build") return tr("tBuild");
    if (id === "pickBelong") return tr("tBelong", { t: ad.t, y: ad.y, a: r.A, b: r.B });
    if (id === "pickGap") return tr("tGap");
    if (id === "pickLabel") return tr("tLabelOk", { b: r.y, l: rtOpStr(r.given) });
    if (id === "pickMult") return tr("tMult", { s: r.c1[0], t: r.t });
    if (id === "findBad") return tr("tBad", { a: r.A, b: r.B });
    return tr("tRule");
  },
  say: function (r, id) { return id === "pickPred" ? tr("sPred") : id === "fill" || id === "fix" ? tr("sFill") : id === "label" ? tr("sLabel") : id === "build" ? tr("sBuild") : id === "findBad" ? tr("sBad") : id === "pickGap" ? tr("sGap") : tr("sPick"); },
  ready: function (r, id, w) { return id === "fill" || id === "fix" ? w.val !== "" : id === "label" ? w.lab >= 0 : id === "build" ? w.bt !== "" && w.bb !== "" : id === "findBad" ? w.sel >= 0 : true; },
  judge: function (r, id, w) {
    if (id === "fill" || id === "fix") {   /* the whole COLUMN is checked against the base, not the cell */
      var t = r.kind === "bad" ? r.cols[r.bad][0] : r.t, y = +w.val, ok = r.A * y === r.B * t;
      w.mark = ok ? "ok" : "bad"; w.at = now(); return ok ? null : { y: y };
    }
    if (id === "label") { var ok2 = w.lab === r.labOrder.indexOf(0); if (!ok2) w.lab = -1; return ok2 ? null : { kind: "label" }; }
    if (id === "build") {   /* the child typed both entries of the +4 column */
      var k = rtAdded(r), tOk = +w.bt === k.t, bOk = +w.bb === k.y; w.mark = (tOk ? "" : "t") + (bOk ? "" : "b"); w.at = now();
      if (!tOk) w.cell = "t"; else if (!bOk) w.cell = "b";
      return tOk && bOk ? null : { top: !tOk, bot: !bOk };
    }
    if (id === "findBad") { var ok3 = w.sel === r.bad, was = w.sel; if (!ok3) w.sel = -1; return ok3 ? null : { kind: "col", c: was }; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "fill" || id === "fix") { w.val = String(r.y); w.mark = "ok"; }
    if (id === "label") w.lab = r.labOrder.indexOf(0);
    if (id === "build") { var k = rtAdded(r); w.bt = String(k.t); w.bb = String(k.y); w.mark = null; w.at = now(); }
    if (id === "findBad") w.sel = r.bad;
  },
  pick: function (r, id) {
    if (id === "pickPred") { var ks = ["oPredMul", "oPredAdd", "oPredSame"]; return { opts: r.predOrder.map(function (i) { return tr(ks[i], { g: r.t - r.A }); }), ans: tr("oPredMul") }; }
    if (id === "pickBelong") return { opts: [tr("yes"), tr("no")], ans: tr("no") };
    if (id === "pickGap") { var gk = ["oGap", "oRatio", "oNothing"]; return { opts: r.gapOrder.map(function (i) { return tr(gk[i]); }), ans: tr("oGap") }; }
    if (id === "pickLabel") return { opts: [tr("no"), tr("yes")], ans: tr("no") };
    if (id === "pickMult") return { opts: rtMultOpts(r), ans: rtOpStr(rtOp(r.t, r.c1[0])) };
    var rk = ["oRuleMul", "oRuleAdd", "oRuleTop"]; return { opts: r.ruleOrder.map(function (i) { return tr(rk[i]); }), ans: tr("oRuleMul") };
  },
  truth: function (r) {
    if (r.kind === "fill") return String(r.y) + ", " + rtOpStr(rtOp(r.t, r.A));
    if (r.kind === "break") return "No";
    if (r.kind === "lab") return "No";
    if (r.kind === "far") return String(r.y);
    return String(r.y);
  },
  msg: function (r, id, kind, j) {   /* a miss names what is wrong with the CHOSEN option / typed entry and points at the method; it never states the answer */
    var t = r.kind === "bad" ? r.cols[r.bad][0] : r.t, ad = rtAdded(r), u = r.A * ad.y, v = r.B * ad.t, bc = r.kind === "bad" ? r.cols[r.bad] : null;
    var ch = function (order) { return order && S.chosen != null ? order[S.chosen] : -1; };   /* which candidate the child picked */
    if (id === "fill" || id === "fix") return kind === "right" ? tr("rFill", { t: t, b: r.y }) : kind === "ans" ? tr("aFill", { b: r.y }) : tr("mFill");
    if (id === "label") return kind === "right" ? tr("rLabel") : kind === "ans" ? tr("aLabel", { l: rtOpStr(rtOp(r.t, r.A)) }) : tr("mLabel");
    if (id === "build") {
      var bb = { a: r.c1[0], b: r.c1[1], t: ad.t, y: ad.y };
      return kind === "right" ? tr("rBuild", bb) : kind === "ans" ? tr("aBuild") : tr(j && j.top && j.bot ? "mBuildTB" : j && j.top ? "mBuildT" : "mBuildB", bb);
    }
    if (id === "pickPred") return kind === "right" ? tr("rPred") : kind === "ans" ? tr("aPred") : ch(r.predOrder) === 1 ? tr("mPredAdd", { g: r.t - r.A, t: r.t, z: r.B + r.t - r.A, a: r.A, b: r.B }) : tr("mPredSame", { t: r.t, a: r.A, b: r.B });
    if (id === "pickBelong") return kind === "right" ? tr("rBelong", { u: u, v: v }) : kind === "ans" ? tr("aBelong", { u: u, v: v }) : tr("mBelong");
    if (id === "pickGap") return kind === "right" ? tr("rGapQ") : kind === "ans" ? tr("aGapQ") : ch(r.gapOrder) === 1 ? tr("mGapR", { u: u, v: v }) : tr("mGapN");
    if (id === "pickLabel") { var gg = { g1: r.t - r.A, g2: r.y - r.B }; return kind === "right" ? tr("rLabelOk", gg) : kind === "ans" ? tr("aLabelOk", gg) : tr("mLabelOk"); }
    if (id === "findBad") {
      var bd = { t: bc[0], y: bc[1], a: r.A, b: r.B, u: r.A * bc[1], v: r.B * bc[0] }, pc = j && j.c >= 0 ? r.cols[j.c] : rtGood(r);
      return kind === "right" ? tr("rBad", bd) : kind === "ans" ? tr("aBad", bd) : tr("mBad", { t: pc[0], y: pc[1], a: r.A, b: r.B });
    }
    if (id === "pickMult") {
      var s0 = r.c1[0], o = rtOp(r.t, s0), mm = { s: s0, t: r.t, m: rtM(r.t, s0) }, c = ch(r.multOrder), nn = Math.round(o.n / o.d);
      if (kind === "right") return tr("rMult", mm); if (kind === "ans") return tr("aMult", mm);
      return c === 0 ? tr("mMultAdd", { s: s0, d: r.t - s0, t: r.t }) : c === 1 ? tr("mMultFlip", { s: s0, f: o.d + "/" + o.n, t: r.t }) : tr("mMultNear", { s: s0, n: nn, p: s0 * nn, t: r.t });
    }
    return kind === "right" ? tr("rRule") : kind === "ans" ? tr("aRule") : ch(r.ruleOrder) === 1 ? tr("mRuleAdd") : tr("mRuleTop");
  },
  hints: function (r, id, w) { return rtHintSet(r, id, w); },
  working: function (r) {
    var w = S.w, ad = rtAdded(r), bc = r.kind === "bad" ? r.cols[r.bad] : null, s, sb, m;
    if (r.kind === "fill" || r.kind === "far") {
      s = rtFrom(r); sb = r.kind === "far" ? r.c1[1] : r.B; m = rtM(r.t, s);
      return [tr("wF1", { s: s, t: r.t, m: m }), tr("wF2"), tr("wF3", { sb: sb, m: m, b: r.y }), tr("wF4", { a: r.A, b: r.y, c: r.B, t: r.t, x: r.A * r.y })];
    }
    if (r.kind === "break") return [tr("wK1", { k: ad.k, t: ad.t, y: ad.y }), tr("wK2", { p: r.A, y: ad.y, u: r.A * ad.y }), tr("wK3", { q: r.B, t: ad.t, v: r.B * ad.t }), tr("wK4", { u: r.A * ad.y, v: r.B * ad.t }), tr("wK5")];
    if (r.kind === "lab") return [tr("wA1", { t: r.t, b: r.y }), tr("wA2", { g1: r.t - r.A, a: r.A, t: r.t }), tr("wA3", { g2: r.y - r.B, c: r.B, b: r.y }), tr("wA4"), tr("wA5", { m: rtM(r.t, r.A) })];
    return [tr("wB1", { a: r.A, b: r.B }), tr("wB2", { t: bc[0], a: r.A, y: bc[1], u: r.A * bc[1] }), tr("wB3", { b: r.B, t: bc[0], v: r.B * bc[0] }), tr("wB4", { u: r.A * bc[1], v: r.B * bc[0] }), tr("wB5", { x: r.y })];
  },
  snap: function (r, w, id) {
    var M = rtModel(r, w, id);
    return { baseRatio: [r.A, r.B], columns: M.cols.filter(function (c) { return !c.gap; }).map(function (c) { return { top: c.t, bottom: c.b == null ? null : c.b }; }), typed: w.val,
      arrowChoice: r.labOrder && w.lab >= 0 ? rtOpStr(rtLabOps(r)[w.lab]) : "", newColumnTyped: r.kind === "break" ? [w.bt, w.bb] : null, selectedColumn: w.sel >= 0 ? w.sel + 1 : null };
  },
  solve: function (r, id, w) {
    if (id === "fill" || id === "fix") { w.val = String(r.y); }
    if (id === "label") w.lab = r.labOrder.indexOf(0);
    if (id === "build") { var k = rtAdded(r); w.bt = String(k.t); w.bb = String(k.y); }
    if (id === "findBad") w.sel = r.bad;
  },
  wrong: function (r, id, w) {
    if (id === "fill" || id === "fix") w.val = String(r.y + 1);
    if (id === "label") w.lab = (r.labOrder.indexOf(0) + 1) % 4;
    if (id === "build") { var k = rtAdded(r); w.bt = String(k.t); w.bb = String(k.y + 1); }
    if (id === "findBad") w.sel = r.bad === 0 ? 1 : 0;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), M = rtModel(r, w, id), cols = M.cols, i;
    var panelW = id === "fill" || id === "fix" || id === "label" || id === "build" ? 440 : 0, diagW = r.kind === "break" && rtPast(r, "pickBelong") ? 330 : 0;   /* the cross products appear only once the child has judged the column */
    var tx = 52, tw = bw - tx - 40 - diagW - (panelW ? panelW + 30 : 0), units = 0;
    cols.forEach(function (c) { units += c.gap ? 0.5 : 1; });
    var pitch = Math.min(240, tw / units), cw = pitch - 30, rh = bh >= 560 ? 108 : bh >= 540 ? 100 : bh >= 500 ? 92 : 84, gp = 10, Y1 = 138;
    var bottom = Y1 + 2 * rh + gp, dy = Math.max(0, Math.floor((bh - 40 - (bottom + 110)) * 0.45));
    var g0 = grp(g, { transform: "translate(0," + dy + ")", "data-fig": "table" }), x = tx + (tw - pitch * units) / 2, cx = [];
    cols.forEach(function (c, k) { var wd = c.gap ? pitch / 2 : pitch; cx[k] = x + wd / 2; x += wd; });
    RG = { cx: cx, Y1: Y1 + dy, rh: rh, bw: bw, bh: bh };
    M.arrows.forEach(function (a) { rtArrow(g0, cx[a.a], cx[a.b], Y1 - 8, a.lab); });
    cols.forEach(function (c, k) {
      if (c.gap) { for (i = -1; i <= 1; i++) el("circle", { cx: cx[k] + i * 22, cy: Y1 + rh + gp / 2, r: 6, fill: C.inkSoft }, g0); return; }
      rtCol(g0, c, cx[k], cw, Y1, rh, gp);
    });
    txt(g0, tr("baseW"), cx[0], bottom + 40, { size: "micro", anchor: "middle", fill: C.accentDark });
    cols.forEach(function (c, k) { if (c.dr) rtFlagChip(g0, c, cx[k], bottom + 92, r, w, 44, tx + tw); });
    if (diagW) { var kk = rtAdded(r); rtCross(g0, tx + tw + 8, 44, r.A, r.B, kk.t, kk.y, null); }
    if (r.kind === "break" && rtPast(r, "pickGap")) [1, 2].forEach(function (k) {   /* the gap (bottom - top) of the two columns, shown once the child has named it */
      var c = cols[k]; chip(g0, cx[k], bottom + 40, tr("gapW", { g: c.b - c.t }), { size: "micro", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    });
    if (id === "build" && !S.closed) cols.forEach(function (c, k) {   /* tap the top or the bottom box of the new column to type into it */
      if (!c.newc) return;
      [["t", Y1 - 24, rh + 29], ["b", Y1 + rh + gp / 2, rh + 25]].forEach(function (h) {
        var hg = grp(g0, { class: "btn" });
        el("rect", { x: cx[k] - cw / 2 - 10, y: h[1], width: cw + 20, height: h[2], rx: 16, fill: "transparent" }, hg);
        mkTap(hg, "cell:" + h[0], h[0] === "t" ? "top box" : "bottom box", A(function () { w.cell = h[0]; sfx.tick(); }), false);
      });
    });
    if (id === "findBad" && !S.closed) {
      cols.forEach(function (c, k) {
        if (k === 0) return; var hg = grp(g0, { class: "btn" });
        el("rect", { x: cx[k] - cw / 2 - 10, y: Y1 - 10, width: cw + 20, height: 2 * rh + gp + 20, rx: 20, fill: "transparent" }, hg);
        mkTap(hg, "col:" + k, "column " + k, A(function () { w.sel = c.idx; sfx.tick(); }), false);
      });
    }
    if (id === "fill" || id === "fix" || id === "build") rtKeypad(g, bw - 40 - 440, Math.max(46, (bh - 328) / 2));
    if (id === "label") rtLabelPanel(g, bw - 40 - 440, Math.max(70, (bh - 220) / 2 + 8), r, w);
  },
  geo: function () { return { cx: RG.cx, Y1: RG.Y1, rh: RG.rh, bw: RG.bw, bh: RG.bh, w: S.w }; },
  secrets: function (r, id, w) {   /* what must not be on screen at the START of this step (checked by the leak probe) */
    var ad = rtAdded(r), o = [];
    if (id === "pickPred" || id === "fill" || id === "fix") o.push(String(r.y));
    if (id === "pickPred" || id === "fill") o.push(rtOpStr(rtOp(r.t, rtFrom(r))));
    if (id === "build") o.push(String(ad.y));
    if (id === "pickBelong") o.push(String(r.A * ad.y), String(r.B * ad.t), tr("crossW"), tr("noMatchW", { p: ad.t + " : " + ad.y, q: r.A + " : " + r.B }));
    if (id === "pickGap") o.push(tr("gapW", { g: ad.y - ad.t }));
    if (id === "pickLabel") o.push(String(r.y - r.B));
    if (id === "pickMult") o.push(rtOpStr(rtOp(r.t, r.c1[0])));
    if (id === "findBad") { var bc = r.cols[r.bad]; o.push(String(r.A * bc[1]), String(r.B * bc[0]), tr("noMatchW", { p: bc[0] + " : " + bc[1], q: r.A + " : " + r.B })); }
    return o;
  },
  selfcheck: function () {   /* every stored answer re-derived by a second route (cross products, not the multiplier) */
    var bad = [], fits = function (A, B, t, y) { return A * y === B * t; };
    RR.forEach(function (r, i) {
      var n = "r" + (i + 1) + " ";
      if (r.y != null) { var t = r.kind === "bad" ? r.cols[r.bad][0] : r.t; if (!fits(r.A, r.B, t, r.y)) bad.push(n + "blank " + r.y); }
      if (r.c1 && !fits(r.A, r.B, r.c1[0], r.c1[1])) bad.push(n + "given column not in ratio");
      if (r.labOrder) {
        var ops = rtLabOps(r), tru = ops[r.labOrder.indexOf(0)], strs = ops.map(rtOpStr);
        if (r.A * tru.n / tru.d !== r.t) bad.push(n + "label " + rtOpStr(tru));
        if (strs.filter(function (x, k) { return strs.indexOf(x) !== k; }).length) bad.push(n + "label options repeat");
        ops.forEach(function (o, k) { if (o !== tru && (o.k === "+" ? r.B + o.v === r.y : r.A * o.n / o.d === r.t && r.B * o.n / o.d === r.y)) bad.push(n + "label option " + strs[k] + " also works"); });
      }
      if (r.kind === "break") { var ad = rtAdded(r); if (fits(r.A, r.B, ad.t, ad.y)) bad.push(n + "added column fits: answer would be Yes"); if (ad.y - ad.t !== r.c1[1] - r.c1[0]) bad.push(n + "gap not kept"); }
      if (r.kind === "lab" && r.B + r.given.v === r.y) bad.push(n + "given label works");
      if (r.kind === "far") { var mo = rtMultOpts(r), tm = rtOp(r.t, r.c1[0]); if (r.c1[0] * tm.n / tm.d !== r.t || r.c1[1] * tm.n / tm.d !== r.y) bad.push(n + "multiplier"); if (mo.filter(function (x) { return x === rtOpStr(tm); }).length !== 1) bad.push(n + "multiplier options"); }
      if (r.kind === "bad") { var off = r.cols.map(function (c, k) { return fits(r.A, r.B, c[0], c[1]) ? -1 : k; }).filter(function (k) { return k >= 0; }); if (off.length !== 1 || off[0] !== r.bad) bad.push(n + "bad column"); }
    });
    return bad;
  },
  pillKeys: { sPred: 0, sFill: 0, sLabel: 0, sBuild: 0, sGap: 0, sBad: 0, sPick: 0, rFill: { t: 14, b: 35 }, mFill: 0, aFill: { b: 35 }, rLabel: 0, mLabel: 0, aLabel: { l: "×5/2" },
    rBuild: { a: 8, b: 12, t: 12, y: 16 }, mBuildT: { a: 8 }, mBuildB: { b: 12 }, mBuildTB: { a: 8, b: 12 }, aBuild: 0, rPred: 0, mPredAdd: { g: 6, t: 10, z: 12, a: 4, b: 6 }, mPredSame: { t: 10, a: 4, b: 6 }, aPred: 0,
    rBelong: { u: 64, v: 72 }, mBelong: 0, aBelong: { u: 64, v: 72 }, rGapQ: 0, mGapR: { u: 64, v: 72 }, mGapN: 0, aGapQ: 0,
    rLabelOk: { g1: 6, g2: 9 }, mLabelOk: 0, aLabelOk: { g1: 6, g2: 9 }, rBad: { t: 12, y: 15, a: 3, b: 4 }, mBad: { t: 15, y: 20, a: 3, b: 4 }, aBad: { t: 12, y: 15, u: 45, v: 48 },
    rMult: { s: 6, m: "7/3", t: 14 }, mMultAdd: { s: 6, d: 8, t: 14 }, mMultFlip: { s: 6, f: "3/7", t: 14 }, mMultNear: { s: 6, n: 2, p: 12, t: 14 }, aMult: { m: "7/3", t: 14, s: 6 }, rRule: 0, mRuleAdd: 0, mRuleTop: 0, aRule: 0,
    hP1: { a: 4, t: 10 }, hP2: 0, hP3: { g: 6, t: 10, z: 12, a: 4, b: 6 }, hF1: 0, hF2: 0, hF3: { s: 4, m: "5/2", t: 10, sb: 6 }, hG1: 0, hG2: { s: 2, t: 14 }, hL1: 0, hL2: 0, hL3: { t: 10, s: 4 },
    hB1: { a: 8, b: 12 }, hB2: 0, hB3: { a: 8, b: 12 }, hBe1: { t: 12, y: 16 }, hBe2: { a: 4, b: 6, t: 12, y: 16 }, hBe3: 0, hGp1: 0, hGp2: 0, hGp3: { b1: 12, t1: 8, y: 16, t: 12 },
    hO1: 0, hO2: { a: 4, t: 10, g1: 6 }, hO3: { c: 6, b: 15 }, hD1: { a: 3, b: 4 }, hD2: { a: 3, b: 4 }, hD3: { t: 6, y: 8, a: 3, b: 4 },
    hM2: { t: 14, s: 6 }, hM3: { t: 14, s: 6 }, hR1: 0, hR2: { a: 6, b: 8, c: 9, d: 12 }, hR3: { a: 6, b: 8, c: 9, d: 12 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "ratio_table_filler" });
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
