// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch11_viral_newtools/class7_ch11_division_ladder.html ("Division Ladder", M3.S32.T32.C152.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S32.T32.C152.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const CSS = `
#vroot{overflow:hidden;position:absolute;inset:0;background:#fff;font-family:"Noto Sans Devanagari","Noto Sans Gujarati","Segoe UI",system-ui,Arial,sans-serif}
  #wrap{position:absolute;left:50%;top:50%;width:min(var(--bw),calc(var(--bh)*1.777778));height:min(calc(var(--bw)*.5625),var(--bh));transform:translate(-50%,-50%);background:#fff}
  #eng{position:absolute;display:block;margin:0;visibility:hidden;border-radius:26px;overflow:hidden;background:#F4B040;-webkit-tap-highlight-color:transparent;-webkit-user-select:none;user-select:none;touch-action:none;overscroll-behavior:none}
  #scene{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none}
  #ui{position:absolute;inset:0;width:100%;height:100%;display:block;pointer-events:none;user-select:none;-webkit-user-select:none;touch-action:manipulation}
  #ui .btn,#ui [data-hit]{pointer-events:all}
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Division Ladder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Division Ladder"></svg>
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
/* Division Ladder · class7_ch11_division_ladder · CBSE Class 7 NCERT Ganita Prakash ch 11 "Finding Common Ground" (HCF / LCM by the common division method).
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   No pictures from outside: the ladder, the chips and the intro example are drawn. Every divisor, HCF, LCM and distractor is computed from the pair.
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S32.T32.C152.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  if (s.indexOf("{hcf}") >= 0) s = s.split("{hcf}").join(STR.hcf[LI[lang]]);
  if (s.indexOf("{lcm}") >= 0) s = s.split("{lcm}").join(STR.lcm[LI[lang]]);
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* an action on the board */

/* ------------------------------------------------------------ state ---- */
var S = null, R = { timers: [], sound: true, starsIn: 0, starAt: [], doneAt: 0, finishedFired: false, lastAct: 0, fx: {} };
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
  clearTimers();
  i = Math.max(0, Math.min(SESSION - 1, i | 0));
  S.i = i; S.si = 0; S.tries = {}; S.chosen = null; S.w = ENG.reset(ENG.rounds[i]); S.hintRung = 0; S.hintCard = false;
  S.closed = false; S.missed = false; S.revealed = false; S.visited[i] = true; S.screen = "walk"; R.fx = {};
  say(stageSay()); R.lastAct = now(); invalidate();
}
function startTool() { if (S.screen !== "intro") return; enterRound(0); }
function restartSession() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(true); enterRound(0); }
function goHome() { clearTimers(); R.starsIn = 0; R.starAt = []; S = freshState(false); invalidate(); }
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
  if (S.tries[id] < 2) { sfx.miss(); say(why, "miss"); return; }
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
  if (S.screen !== "walk" || S.closed || !ready()) return;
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
function choose(v) { if (S.closed || !isPick(stepId())) return; S.chosen = v; sfx.tick(); R.lastAct = now(); invalidate(); }
function hintLines() { return ENG.hints(roundOf(), stepId(), S.w); }
function askHint(auto) {
  if (S.screen !== "walk" || S.closed) return;
  var hs = hintLines(), i = S.i;
  if (!S.hintPaid[i]) { S.hintPaid[i] = true; S.points -= 50; }
  if (S.hintRung < hs.length) { say(hs[S.hintRung], "hint"); if (ENG.onHint) ENG.onHint(roundOf(), stepId(), S.w, S.hintRung); S.hintRung++; S.hintCard = false; }
  else if (!auto) S.hintCard = !S.hintCard;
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
  if (S && S.screen === "walk" && !S.closed && S.pill.kind !== "hint" && now() - R.lastAct > STUCK_MS) askHint(true);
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
  txt(g, tr("pts", { n: Math.max(0, S.points) }), 1326, 52, { size: "label", anchor: "end", fill: C.ink, maxw: 220 });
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
  var pitch = SESSION > 6 ? 56 : 66, x1 = 1560, nav = grp(g, { "data-nav": "1" });
  for (var i = 0; i < SESSION; i++) {
    var cx = x1 - pitch * (SESSION - i) + pitch / 2, cy = L.bar.y + L.bar.h / 2, here = i === S.i, doneP = S.results[i] != null || (S.visited[i] && i < S.i);
    var dg = grp(nav, { class: "btn" });
    if (here) el("circle", { cx: cx, cy: cy, r: 12, fill: C.accent }, dg);
    else el("circle", { cx: cx, cy: cy, r: 9, fill: doneP ? "#8FB0D3" : "#fff", stroke: doneP ? "none" : "#B8C4D4", "stroke-width": doneP ? 0 : 2.5 }, dg);
    el("rect", { x: cx - pitch / 2, y: 822, width: pitch, height: 66, fill: "transparent" }, dg);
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
  var hasBtn = !S.closed, cw = 1472 - 40 - (hasBtn ? 250 : 0);
  var lay = layoutData(task, cw, ["prompt", "label", "micro"]), th = cardH(lay.lines.length);
  card(g, 64, 108, 1472, th);
  var lh = T[lay.size] * 1.25, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr(ENG.checkKey ? ENG.checkKey(id) : "check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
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
  var hw = 540, hh = 360, hx = 800 - hw / 2, hy = 226;
  drawHero(g, hx, hy, hw, hh);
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
function render() {
  while (main.firstChild) main.removeChild(main.firstChild);
  if (S.screen === "intro" || S.screen === "finish") engEl.style.visibility = "hidden";
  if (S.screen === "intro") introView(main);
  else { header(main); if (S.screen === "finish") finishView(main); else stepView(main); footer(main); }
  document.documentElement.lang = lang === "hi" ? "hi" : lang === "gu" ? "gu" : "en";
  Array.prototype.forEach.call(document.querySelectorAll("#lang button"), function (b) { b.classList.toggle("on", b.getAttribute("data-l") === lang); });
  post({ type: "state", state: snapshot() }); saveProgress();
}
/* a page reload (an auto-reloading preview, F5) must not throw the child back to the start: progress is kept per tab and resumed on a reload only */
var SAVE_KEY = "c7ch11:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
    phaseDone: S.closed, done: S.finished,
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
  reset: function () { R.finishedFired = false; restartSession(); }, setLang: setLang, setParam: function (n, v) { if (n === "muted") R.sound = !v; }
};
__wl("message", function (e) {
  var d = e.data; if (!d || d.type !== "command") return; var result;
  try { var fn = api[d.method] || (ENG.cmds && ENG.cmds[d.method]); if (typeof fn === "function") result = fn.apply(null, d.args || []); } catch (x) {}
  post({ type: "response", id: d.id, result: result });
});
window.__tool = api;


/* ---------------------------------------------------------------- Division Ladder: words */
Object.assign(STR, {
  title: ["Division Ladder", "भाग की सीढ़ी", "ભાગની સીડી"],
  blurb: ["Divide by common primes, step by step. One ladder gives the {hcf} and the {lcm}!", "उभयनिष्ठ अभाज्य संख्याओं से बारी-बारी भाग दो। एक ही सीढ़ी से {hcf} और {lcm} मिलते हैं!", "સામાન્ય અવિભાજ્ય સંખ્યાઓથી વારાફરતી ભાગો. એક જ સીડીથી {hcf} અને {lcm} મળે!"],
  finishTitle: ["Division ladders: {hcf} and {lcm}", "भाग की सीढ़ियाँ: {hcf} और {lcm}", "ભાગની સીડીઓ: {hcf} અને {lcm}"],
  hcf: ["HCF", "म.स.", "ગુ.સા.અ."], lcm: ["LCM", "ल.स.", "લ.સા.અ."],
  go: ["Go", "चलें", "ચાલો"], yes: ["Yes: ", "सही: ", "સાચું: "],
  none: ["none", "कोई नहीं", "કોઈ નહીં"],
  first: ["First number", "पहली संख्या", "પહેલી સંખ્યા"], second: ["Second number", "दूसरी संख्या", "બીજી સંખ્યા"],
  soFar: ["Common divisors so far", "अब तक के उभयनिष्ठ भाजक", "અત્યાર સુધીના સામાન્ય ભાજક"],
  tAct: ["Divide {n} and {d} by common primes until none is left.", "{n} और {d} को उभयनिष्ठ अभाज्य संख्याओं से तब तक भाग दो जब तक कोई न बचे।", "{n} અને {d} ને સામાન્ય અવિભાજ્ય સંખ્યાઓથી ભાગો, જ્યાં સુધી કોઈ ન બચે."],
  tSet: ["Choose your own two numbers for a ladder.", "सीढ़ी के लिए अपनी दो संख्याएँ चुनो।", "સીડી માટે તમારી બે સંખ્યાઓ પસંદ કરો."],
  tH: ["Use the ladder to find the {hcf} of {n} and {d}.", "सीढ़ी से {n} और {d} का {hcf} ज्ञात करो।", "સીડી પરથી {n} અને {d} નો {hcf} શોધો."],
  tL: ["Now use the ladder to find the {lcm} of {n} and {d}.", "अब सीढ़ी से {n} और {d} का {lcm} ज्ञात करो।", "હવે સીડી પરથી {n} અને {d} નો {lcm} શોધો."],
  sayStart: ["Press a prime: it divides both numbers.", "एक अभाज्य संख्या दबाओ: वह दोनों संख्याओं को भाग देती है।", "એક અવિભાજ્ય સંખ્યા દબાવો: તે બંને સંખ્યાને ભાગે છે."],
  divDone: ["{n} ÷ {k} = {a} and {d} ÷ {k} = {b}", "{n} ÷ {k} = {a} और {d} ÷ {k} = {b}", "{n} ÷ {k} = {a} અને {d} ÷ {k} = {b}"],
  saySet: ["Use the buttons to set the numbers, then press Go.", "बटनों से संख्याएँ चुनो, फिर चलें दबाओ।", "બટનોથી સંખ્યાઓ ગોઠવો, પછી ચાલો દબાવો."],
  sayH: ["Pick the {hcf} from the choices.", "विकल्पों में से {hcf} चुनो।", "વિકલ્પોમાંથી {hcf} પસંદ કરો."],
  sayL: ["Pick the {lcm} from the choices.", "विकल्पों में से {lcm} चुनो।", "વિકલ્પોમાંથી {lcm} પસંદ કરો."],
  refuseBoth: ["{k} divides neither {n} nor {d}.", "{k} न तो {n} को भाग देता है न {d} को।", "{k} ન તો {n} ને ભાગે છે ન {d} ને."],
  refuseOne: ["{k} divides {x}, but not {y}. It must divide both.", "{k} {x} को भाग देता है, {y} को नहीं। दोनों को भाग देना ज़रूरी है।", "{k} {x} ને ભાગે છે, {y} ને નહીં. બંનેને ભાગવું જોઈએ."],
  notPrime: ["{k} is not prime. Use primes: {f}.", "{k} अभाज्य नहीं है। अभाज्य लो: {f}।", "{k} અવિભાજ્ય નથી. અવિભાજ્ય લો: {f}."],
  missAct: ["Not yet: {n} and {d} still share the prime {p}.", "अभी नहीं: {n} और {d} में अभाज्य {p} अब भी उभयनिष्ठ है।", "હજી નહીં: {n} અને {d} માં અવિભાજ્ય {p} હજી સામાન્ય છે."],
  rightAct: ["Yes! Divisors: {list}. Last row: {a} and {b}.", "सही! भाजक: {list}। अंतिम पंक्ति: {a} और {b}।", "સાચું! ભાજક: {list}. છેલ્લી હરોળ: {a} અને {b}."],
  rightAct0: ["Yes: {a} and {b} share no prime, so no steps.", "सही: {a} और {b} में कोई अभाज्य उभयनिष्ठ नहीं, तो कोई चरण नहीं।", "સાચું: {a} અને {b} માં કોઈ અવિભાજ્ય સામાન્ય નથી, તેથી કોઈ પગલું નહીં."],
  ansAct: ["The ladder divides by {list} and ends at {a} and {b}.", "सीढ़ी में {list} से भाग दिया जाता है और अंत में {a} और {b} बचते हैं।", "સીડીમાં {list} થી ભાગવાનું છે અને અંતે {a} અને {b} રહે છે."],
  rightSet: ["Your ladder: {a} and {b}.", "तुम्हारी सीढ़ी: {a} और {b}।", "તમારી સીડી: {a} અને {b}."],
  mSum: ["Do not add: multiply the common divisors.", "जोड़ो मत: उभयनिष्ठ भाजकों का गुणा करो।", "સરવાળો નહીં: સામાન્ય ભાજકોનો ગુણાકાર કરો."],
  mLast: ["That is the last row. The {hcf} uses the divisors.", "यह अंतिम पंक्ति का गुणनफल है। {hcf} भाजकों से बनता है।", "આ છેલ્લી હરોળનો ગુણાકાર છે. {hcf} ભાજકોથી બને છે."],
  mPart: ["That skips a divisor. Multiply every divisor.", "इसमें एक भाजक छूट गया। सभी भाजकों का गुणा करो।", "આમાં એક ભાજક રહી ગયો. બધા ભાજકોનો ગુણાકાર કરો."],
  mMin: ["{m} does not divide {M}, so it is not common.", "{m} {M} को भाग नहीं देता, इसलिए उभयनिष्ठ नहीं।", "{m} {M} ને ભાગતો નથી, તેથી સામાન્ય નથી."],
  mGenH: ["Not yet: multiply all the common divisors.", "अभी नहीं: सभी उभयनिष्ठ भाजकों का गुणा करो।", "હજી નહીં: બધા સામાન્ય ભાજકોનો ગુણાકાર કરો."],
  mProd: ["{n} × {d} counts the common divisors twice.", "{n} × {d} में उभयनिष्ठ भाजक दो बार गिने गए।", "{n} × {d} માં સામાન્ય ભાજક બે વાર ગણાયા."],
  mHcf: ["That is the {hcf}. Multiply in the last row too.", "यह {hcf} है। अंतिम पंक्ति का भी गुणा करो।", "આ {hcf} છે. છેલ્લી હરોળનો પણ ગુણાકાર કરો."],
  mOne: ["{x} is just one number. Use both last-row numbers.", "{x} केवल एक संख्या है। अंतिम पंक्ति की दोनों संख्याएँ लो।", "{x} માત્ર એક સંખ્યા છે. છેલ્લી હરોળની બંને સંખ્યાઓ લો."],
  mLast2: ["That is only the last row. Multiply in the divisors too.", "यह केवल अंतिम पंक्ति है। भाजकों का भी गुणा करो।", "આ ફક્ત છેલ્લી હરોળ છે. ભાજકોનો પણ ગુણાકાર કરો."],
  mGenL: ["Not yet: multiply the divisors with the last row.", "अभी नहीं: भाजकों और अंतिम पंक्ति का गुणा करो।", "હજી નહીં: ભાજકો અને છેલ્લી હરોળનો ગુણાકાર કરો."],
  hA1: ["Find a prime that divides both numbers.", "ऐसी अभाज्य संख्या खोजो जो दोनों संख्याओं को भाग दे।", "એવી અવિભાજ્ય સંખ્યા શોધો જે બંને સંખ્યાને ભાગે."],
  hA2: ["Try the small primes in order: 2, 3, 5, 7.", "छोटी अभाज्य संख्याएँ क्रम से आज़माओ: 2, 3, 5, 7।", "નાની અવિભાજ્ય સંખ્યાઓ ક્રમથી અજમાવો: 2, 3, 5, 7."],
  hA3: ["{p} divides both {n} and {d}. Press ÷ {p}.", "{p} से {n} और {d} दोनों कटते हैं। ÷ {p} दबाओ।", "{p} થી {n} અને {d} બંને ભાગાય છે. ÷ {p} દબાવો."],
  hA3b: ["No prime divides both now. Press Check.", "अब कोई अभाज्य दोनों को भाग नहीं देता। जाँचें दबाओ।", "હવે કોઈ અવિભાજ્ય બંનેને ભાગતો નથી. તપાસો દબાવો."],
  hA4: ["Divisors still to use: {list}. Divide by each in turn.", "बचे हुए भाजक: {list}। एक-एक करके भाग दो।", "બાકી ભાજક: {list}. એક પછી એક ભાગો."],
  hS1: ["Choose any two numbers from 2 to 99.", "2 से 99 तक कोई भी दो संख्याएँ चुनो।", "2 થી 99 સુધીની કોઈ પણ બે સંખ્યાઓ પસંદ કરો."],
  hS2: ["Try a pair that share a factor, like 36 and 48.", "ऐसी जोड़ी लो जिसमें उभयनिष्ठ गुणनखंड हो, जैसे 36 और 48।", "સામાન્ય અવયવ ધરાવતી જોડી લો, જેમ કે 36 અને 48."],
  hH1: ["Look at the divisors down the left side.", "बाईं ओर के भाजकों को देखो।", "ડાબી બાજુના ભાજકોને જુઓ."],
  hH2: ["The {hcf} is the product of the common divisors.", "{hcf} उभयनिष्ठ भाजकों का गुणनफल होता है।", "{hcf} એ સામાન્ય ભાજકોનો ગુણાકાર છે."],
  hH3: ["Multiply them: {expr} = ?", "इनका गुणा करो: {expr} = ?", "તેમનો ગુણાકાર કરો: {expr} = ?"],
  hH4: ["{expr} = {v}. That is the {hcf}.", "{expr} = {v}। यही {hcf} है।", "{expr} = {v}. એ જ {hcf} છે."],
  hL1: ["The {lcm} uses the divisors and the last row.", "{lcm} में भाजक और अंतिम पंक्ति दोनों आते हैं।", "{lcm} માં ભાજકો અને છેલ્લી હરોળ બંને આવે છે."],
  hL2: ["Multiply the common divisors with the last row.", "उभयनिष्ठ भाजकों का अंतिम पंक्ति से गुणा करो।", "સામાન્ય ભાજકોનો છેલ્લી હરોળ સાથે ગુણાકાર કરો."],
  hL3: ["You have the {hcf} {H}. Now multiply by {a} and {b}.", "{hcf} {H} तुम्हारे पास है। अब {a} और {b} से गुणा करो।", "{hcf} {H} તમારી પાસે છે. હવે {a} અને {b} થી ગુણાકાર કરો."],
  hL4: ["{H} × {a} × {b} = {v}. That is the {lcm}.", "{H} × {a} × {b} = {v}। यही {lcm} है।", "{H} × {a} × {b} = {v}. એ જ {lcm} છે."],
  wA: ["Common divisors: {list}.", "उभयनिष्ठ भाजक: {list}।", "સામાન્ય ભાજક: {list}."]
});

/* ---------------------------------------------------------------- the rounds. Only the pair is authored; every divisor, HCF, LCM and distractor is computed. */
var RR = [
  { n: 12, d: 18 },
  { n: 84, d: 180 },     /* the textbook ladder: 2, 2, 3 -> HCF 12, LCM 1260 */
  { n: 60, d: 90 },
  { n: 18, d: 54 },      /* one number divides the other: the last row holds a 1 */
  { n: 96, d: 360 },
  { n: 225, d: 840 },
  { n: 36, d: 48, free: true }   /* the child's own pair */
];
function primeFactors(n) { var o = [], p = 2; while (n > 1 && p * p <= n) { while (n % p === 0) { o.push(p); n /= p; } p++; } if (n > 1) o.push(n); return o; }
function sumOf(a) { return a.reduce(function (s, v) { return s + v; }, 0); }
function unitsOf(word, terms, value) {   /* "HCF =", "2 ×", "2 ×", "3 =", "12" : glued so a line never starts with an operator */
  var u = [word + " ="];
  terms.forEach(function (t, i) { u.push(i < terms.length - 1 ? t + " ×" : t + " = " + value); });
  return u;
}
function baseNums(w) { return stepId() === "set" ? [w.a, w.b] : [w.n0, w.d0]; }
function solOf(w, ideal) {   /* the solution of this pair: the divisors on the ladder (the child's, or the ideal list), and the two last-row numbers */
  var n = w.n0, d = w.d0, g = gcd(n, d), list = ideal ? primeFactors(g) : w.hist.map(function (h) { return h[2]; });
  return { list: list, H: g, L: lcm(n, d), q1: n / g, q2: d / g, n: n, d: d };
}
function hcfStr(s, solved) {
  if (s.list.length > 1) return unitsOf(tr("hcf"), s.list, solved ? s.H : "?").join(" ");
  return tr("hcf") + " = " + (solved ? s.H : "?");
}
function lcmUnits(s, solved) { return unitsOf(tr("lcm"), s.list.concat([s.q1, s.q2]), solved ? s.L : "?"); }
function lcmStr(s, solved) { return lcmUnits(s, solved).join(" "); }
function hcfUnitsF(s, solved) { return s.list.length > 1 ? unitsOf(tr("hcf"), s.list, solved ? s.H : "?") : [tr("hcf") + " =", String(solved ? s.H : "?")]; }
function exprOf(s) { return s.list.length ? s.list.join(" × ") : "1"; }
function listOf(a) { return a.length ? a.join(" × ") : tr("none"); }

function divide(w, k) {
  var n = w.n, d = w.d, a = n % k === 0, b = d % k === 0;
  if (!a && !b) { softMiss(tr("refuseBoth", { k: k, n: n, d: d })); return; }
  if (!a || !b) { softMiss(tr("refuseOne", { k: k, x: a ? n : d, y: a ? d : n })); return; }
  if (primeFactors(k).length !== 1) { softMiss(tr("notPrime", { k: k, f: primeFactors(k).join(" × ") })); return; }
  w.hist.push([n, d, k, n / k, d / k]); w.n = n / k; w.d = d / k; w.glow = 0; R.fx.divAt = now(); sfx.pop();
  if (S.pill.kind !== "hint") say(stageSay());
}
function bump(w, key, dd) { w[key] = Math.max(2, Math.min(99, w[key] + dd)); w.n = w.a; w.d = w.b; sfx.tick(); }

/* ---------------------------------------------------------------- the ladder drawing (also the intro picture) */
function drawLadder(g, x, y, w, h, rows, o) {
  o = o || {};
  card(g, x, y, w, h, { r: 26 });
  var nR = rows.length, inner = h - 28, rh = Math.min(80, inner / Math.max(nR, 4)), fs = Math.max(36, Math.min(60, rh * 0.74));
  var top = y + 14, bx = x + 124, cw = w - 124 - 24, c1 = bx + cw * 0.27, c2 = bx + cw * 0.73, chipX = x + 64, endX = x + w - 24;
  var spanRows = Math.max(1, nR - 1);
  el("line", { x1: bx, y1: top + 6, x2: bx, y2: top + rh * spanRows, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
  for (var i = 0; i < spanRows; i++) el("line", { x1: bx, y1: top + rh * (i + 1), x2: endX, y2: top + rh * (i + 1), stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
  rows.forEach(function (rw, i) {
    var last = i === nR - 1, cy = top + rh * i + rh / 2, fresh = o.fresh && last && R.fx.divAt && now() - R.fx.divAt < 400, ra = fresh ? anim(R.fx.divAt, 350) : null;
    var rg = grp(g, ra ? { class: "np-lay", style: ra } : {});
    if (last && o.finalHi && nR > 1) el("rect", { x: bx + 14, y: cy - rh / 2 + 6, width: endX - bx - 28, height: rh - 12, rx: 16, fill: C.warmPale, stroke: o.ringFinal ? C.purple : C.warm, "stroke-width": o.ringFinal ? 5 : 3 }, rg);
    txt(rg, String(rw.a), c1, cy + fs * 0.35, { anchor: "middle", fill: C.ink }).setAttribute("font-size", fs);
    txt(rg, String(rw.b), c2, cy + fs * 0.35, { anchor: "middle", fill: C.ink }).setAttribute("font-size", fs);
    if (rw.div) {
      var ch = Math.min(rh - 10, 66);
      var cg = grp(g, o.fresh && i === nR - 2 && R.fx.divAt && now() - R.fx.divAt < 400 ? { class: "np-pop", style: anim(R.fx.divAt, 450) } : {});
      el("rect", { x: chipX - 44, y: cy - ch / 2, width: 88, height: ch, rx: 18, fill: C.accentPale, stroke: o.ringDiv ? C.purple : C.accent, "stroke-width": o.ringDiv ? 6 : 3 }, cg);
      txt(cg, String(rw.div), chipX, cy + Math.max(32, fs * 0.85) * 0.35, { anchor: "middle", fill: C.accentDark }).setAttribute("font-size", Math.max(32, fs * 0.85));
    }
  });
}
function drawHero(g, hx, hy, hw, hh) {   /* an example that is NOT one of the rounds */
  drawLadder(g, hx, hy, hw, hh, [{ a: 16, b: 24, div: 2 }, { a: 8, b: 12, div: 2 }, { a: 4, b: 6, div: 2 }, { a: 2, b: 3 }], { finalHi: true });
}

/* the formulas beside the ladder, wrapped only between terms */
function wrapUnits(units, w, size) {
  var out = [], cur = "";
  units.forEach(function (u) { var t = cur ? cur + " " + u : u; if (!cur || measure(t, size) <= w) cur = t; else { out.push(cur); cur = u; } });
  if (cur) out.push(cur); return out;
}
function formulaCard(g, x, y, w, h, items) {   /* items: [{units, fill}] */
  card(g, x, y, w, h, { r: 26 });
  var sz = null, laid = null, i;
  ["xl", "prompt", "label"].forEach(function (k) {
    if (laid) return;
    var ls = items.map(function (it) { return wrapUnits(it.units, w - 48, T[k]); }), tot = 0;
    ls.forEach(function (l) { tot += l.length * T[k] * 1.3 + 22; });
    if (tot + 20 <= h || k === "label") { sz = k; laid = ls; }
  });
  var tot2 = 0; laid.forEach(function (l) { tot2 += l.length * T[sz] * 1.3 + 22; });
  var yy = y + (h - tot2 + 22) / 2 + T[sz] * 0.95;
  laid.forEach(function (ls, j) { ls.forEach(function (ln) { txt(g, ln, x + 24, yy, { size: sz, fill: items[j].fill }); yy += T[sz] * 1.3; }); yy += 22; });
}

/* ---------------------------------------------------------------- the engine */
function pickSet(id) {
  var w = S.w, s = solOf(w), n = s.n, d = s.d, H = s.H, L = s.L, cands, ans, i = S.i;
  if (id === "pick1") {
    ans = H; var lastDiv = s.list.length ? s.list[s.list.length - 1] : 0;
    cands = [["mPart", lastDiv && s.list.length > 1 ? H / lastDiv : 0, {}], ["mLast", s.q1 * s.q2, {}], ["mSum", sumOf(s.list), {}],
      ["mMin", Math.min(n, d), { m: Math.min(n, d), M: Math.max(n, d) }], ["mGenH", n + d, {}], ["mGenH", H + 1, {}], ["mGenH", H * 2, {}], ["mGenH", H + 2, {}]];
  } else {
    ans = L;
    cands = [["mProd", n * d, { n: n, d: d }], ["mHcf", H, {}], ["mOne", n, { x: n }], ["mOne", d, { x: d }], ["mLast2", s.q1 * s.q2, {}], ["mGenL", L * 2, {}], ["mGenL", L + H, {}], ["mGenL", L + 1, {}]];
  }
  var seen = {}, ds = []; seen[ans] = 1;
  cands.forEach(function (c) { var v = c[1]; if (v > 0 && v === Math.floor(v) && !seen[v] && ds.length < 3) { seen[v] = 1; ds.push(c); } });
  ds.sort(function (a, b) { return a[1] - b[1]; });
  var pos = (i * 3 + (id === "pick1" ? 1 : 2)) % (ds.length + 1), opts = [], why = {}, q = 0;
  for (var k = 0; k <= ds.length; k++) {
    if (k === pos) opts.push(String(ans)); else { var c = ds[q++]; opts.push(String(c[1])); why[String(c[1])] = [c[0], c[2]]; }
  }
  return { opts: opts, ans: String(ans), why: why };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.free ? ["set", "act", "pick1", "pick2"] : ["act", "pick1", "pick2"]; },
  reset: function (r) { return { n: r.n, d: r.d, n0: r.n, d0: r.d, a: r.n, b: r.d, hist: [], k: 2, glow: 0 }; },
  pts: function (id) { return id === "set" ? [0, 0] : null; },
  checkKey: function (id) { return id === "set" ? "go" : "check"; },
  task: function (r, id, w) {
    var p = { n: w.n0, d: w.d0 };
    return tr(id === "set" ? "tSet" : id === "act" ? "tAct" : id === "pick1" ? "tH" : "tL", p);
  },
  say: function (r, id, w) {
    if (id === "set") return tr("saySet");
    if (id === "pick1") return tr("sayH");
    if (id === "pick2") return tr("sayL");
    if (w.hist.length) { var h = w.hist[w.hist.length - 1]; return tr("divDone", { n: h[0], d: h[1], k: h[2], a: h[3], b: h[4] }); }
    return tr("sayStart");
  },
  onStep: function (r, id, w) {
    if (id === "act") { w.n0 = w.a; w.d0 = w.b; w.n = w.a; w.d = w.b; w.hist = []; w.k = 2; w.glow = 0; }
  },
  ready: function () { return true; },
  judge: function (r, id, w) {
    if (id === "set") return null;
    var g = gcd(w.n, w.d); return g === 1 ? null : { p: primeFactors(g)[0], g: g };
  },
  reveal: function (r, id, w) {
    primeFactors(gcd(w.n, w.d)).forEach(function (p) { w.hist.push([w.n, w.d, p, w.n / p, w.d / p]); w.n /= p; w.d /= p; });
    R.fx.divAt = now();
  },
  pick: function (r, id) { return pickSet(id); },
  truth: function () { var s = solOf(S.w); return "HCF=" + s.H + ", LCM=" + s.L; },
  msg: function (r, id, kind, j) {
    var w = S.w, s = solOf(w);
    if (id === "set") return tr("rightSet", { a: w.a, b: w.b });
    if (id === "act") {
      if (kind === "miss") return tr("missAct", { n: w.n, d: w.d, p: j.p });
      if (kind === "ans") return tr("ansAct", { list: s.list.join(" × "), a: w.n, b: w.d });
      return s.list.length ? tr("rightAct", { list: s.list.join(" × "), a: w.n, b: w.d }) : tr("rightAct0", { a: w.n, b: w.d });
    }
    if (kind !== "miss") return tr("yes") + (id === "pick1" ? hcfStr(s, true) : lcmStr(s, true));
    var p = pickSet(id), ch = typeof S.chosen === "number" ? p.opts[S.chosen] : null, wy = ch != null && p.why[ch];
    if (!wy) return tr(id === "pick1" ? "mGenH" : "mGenL");
    return tr(wy[0], wy[1]);
  },
  hints: function (r, id, w) {
    var s = solOf(w), cp = primeFactors(gcd(w.n, w.d)), ks;
    if (id === "set") ks = [tr("hS1"), tr("hS2")];
    else if (id === "act") ks = [tr("hA1"), tr("hA2"), cp.length ? tr("hA3", { p: cp[0], n: w.n, d: w.d }) : tr("hA3b"), cp.length ? tr("hA4", { list: cp.join(" × ") }) : tr("hA3b")];
    else if (id === "pick1") ks = [tr("hH1"), tr("hH2"), tr("hH3", { expr: exprOf(s) }), tr("hH4", { expr: exprOf(s), v: s.H })];
    else ks = [tr("hL1"), tr("hL2"), tr("hL3", { H: s.H, a: s.q1, b: s.q2 }), tr("hL4", { H: s.H, a: s.q1, b: s.q2, v: s.L })];
    return ks;
  },
  onHint: function (r, id, w, rung) {
    if (id === "act" && rung === 2) { var cp = primeFactors(gcd(w.n, w.d)); w.glow = cp.length ? cp[0] : 0; if (w.glow > 7) w.k = w.glow; }
  },
  working: function (r) {
    var b = baseNums(S.w), w2 = { n0: b[0], d0: b[1] }, s = solOf(w2, true);
    return [tr("wA", { list: listOf(s.list) }), hcfStr(s, true), lcmStr(s, true)];
  },
  snap: function (r, w, id) { return { numbers: w.n + "," + w.d, divisors: w.hist.map(function (h) { return h[2]; }) }; },
  taps: function (r, id, w) {
    if (id === "set") return ["go"];
    if (id === "act") return primeFactors(gcd(w.n, w.d)).map(function (p) { return "div:" + p; });
    return [];
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), closed = S.closed, pickStep = isPick(id);
    var rows = w.hist.map(function (h) { return { a: h[0], b: h[1], div: h[2] }; });
    rows.push({ a: w.n, b: w.d });
    drawLadder(g, 50, 40, 520, bh - 80, rows, { fresh: true, ringDiv: pickStep, finalHi: pickStep && (id === "pick2" || closed), ringFinal: id === "pick2" && !closed });
    var px = 600, pw = bw - 600 - 50;
    if (pickStep) {
      var s = solOf(w), items = [{ units: hcfUnitsF(s, id === "pick2" || closed), fill: (id === "pick2" || closed) ? C.goodDark : C.ink }];
      if (id === "pick2" || closed) items.push({ units: lcmUnits(s, closed), fill: closed ? C.goodDark : C.ink });
      formulaCard(g, px, 40, pw, bh - 80, items);
      return;
    }
    function row(y, x0, specs) {   /* specs: [id, aria, w, label, fn, opts] */
      var x = x0; specs.forEach(function (sp) {
        if (sp[0] === "box") { el("rect", { x: x, y: y, width: sp[2], height: 104, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); txt(g, String(sp[3]), x + sp[2] / 2, y + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink }); }
        else bbtn(g, sp[0], sp[1], x, y, sp[2], 104, sp[3], sp[4], sp[5]);
        x += sp[2] + 8;
      });
    }
    if (id === "set") {
      var y0 = Math.max(24, (bh - 312) / 2), gh = { kind: "ghost", size: "label", disabled: closed };
      [["a", "first"], ["b", "second"]].forEach(function (kk, j) {
        var yy = y0 + j * 172, key = kk[0];
        txt(g, tr(kk[1]), px + pw / 2, yy + 30, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: pw - 40 });
        row(yy + 44, px + (pw - 558) / 2, [[key + "-10", "−10", 104, "−10", function () { bump(w, key, -10); }, gh], [key + "-1", "−1", 104, "−1", function () { bump(w, key, -1); }, gh],
          ["box", "", 110, w[key]], [key + "+1", "+1", 104, "+1", function () { bump(w, key, 1); }, gh], [key + "+10", "+10", 104, "+10", function () { bump(w, key, 10); }, gh]]);
      });
      return;
    }
    /* act: the prime buttons, a stepper for any other divisor, and the divisors used so far */
    var y1 = Math.max(24, (bh - 372) / 2), y2 = y1 + 120, y3 = y2 + 120, px2 = px + (pw - 794) / 2;
    [2, 3, 5, 7].forEach(function (k, j) {
      bbtn(g, "div:" + k, "Divide by " + k, px2 + j * 202, y1, 188, 104, "÷" + k, function () { divide(w, k); }, { disabled: closed, size: "prompt", kind: w.glow === k ? "warm" : "primary" });
    });
    var gh2 = { kind: "ghost", size: "label", disabled: closed };
    row(y2, px2, [["k-5", "−5", 104, "−5", function () { w.k = Math.max(2, w.k - 5); sfx.tick(); }, gh2], ["k-1", "−1", 104, "−1", function () { w.k = Math.max(2, w.k - 1); sfx.tick(); }, gh2],
      ["box", "", 110, w.k], ["k+1", "+1", 104, "+1", function () { w.k = Math.min(99, w.k + 1); sfx.tick(); }, gh2], ["k+5", "+5", 104, "+5", function () { w.k = Math.min(99, w.k + 5); sfx.tick(); }, gh2],
      ["go", "Divide by " + w.k, 220, "÷ " + w.k, function () { divide(w, w.k); }, { kind: w.glow > 7 && w.glow === w.k ? "warm" : "primary", disabled: closed, size: "prompt" }]]);
    var list = w.hist.map(function (h) { return h[2]; });
    card(g, px2, y3, 794, 132, { r: 22 });
    txt(g, tr("soFar"), px2 + 28, y3 + 42, { size: "label", fill: C.inkSoft, weight: REG, maxw: 738 });
    txt(g, list.length ? list.join(" × ") : "–", px2 + 28, y3 + 108, { size: "xl", fill: C.accentDark, maxw: 738, sizes: ["xl", "prompt", "label"] });
  }
};


SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only */
  taps: function () { return ENG.taps(roundOf(), stepId(), S.w); }, ENG: ENG, STR: STR, tr: tr, solOf: solOf, pickSet: pickSet, primeFactors: primeFactors, S: function () { return S; },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; }
};
S = freshState(false);
resumeProgress();
render();
post({ type: "ready", toolId: TOOL_ID, toolKey: "division_ladder" });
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
