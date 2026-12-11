// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch15_viral_newtools/class7_ch15_stick_rule_builder.html ("Stick Rule Builder", M1.S4.T4.C19.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S4.T4.C19.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Stick Rule Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Stick Rule Builder"></svg>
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
/* Stick Rule Builder · M1.S4.T4.C19.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 15.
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
var TOOL_ID = "M1.S4.T4.C19.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function choose(v) { if (S.closed || !isPick(stepId())) return; clearPraise(); S.chosen = v; sfx.tick(); R.lastAct = now(); invalidate(); }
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
  var hasBtn = !S.closed && !S.guide, cw = 1472 - 40 - (hasBtn ? 250 : 0);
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
var SAVE_KEY = "c7ch15:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- shared kit: the ch 15 ALGEBRA block is at the END of this file (Q fractions, L linear forms, keypad). The geometry helpers below are left over from the ch 14 kit and may be ignored.
   (original header) constructions kit (shared by all eight ch 1 tools)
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
  o = o || {}; var leg = o.leg || 330, d = dist(P, Q), m = midP(P, Q), hgt = o.hgt != null ? o.hgt : Math.max(60, Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * (o.view || 0.5));
  /* o.up = the unit direction the hinge stands off the chord (default straight up the screen). Straight up is wrong for a VERTICAL chord: the hinge lands on the
     chord's own line and both legs overlap into one stick, so a tool that measures a steep chord passes the side (the perpendicular to PQ) and, optionally, o.hgt. */
  var up = o.up || [0, -1], H = [m[0] + up[0] * hgt, m[1] + up[1] * hgt];
  var cg = grp(g, { "pointer-events": "none" }), steel = "#8794A6", hi = "#E3EAF2", dark = "#4A5A70";
  function legLine(a, b, extra) { gline(cg, a, b, dark, 17); gline(cg, a, b, steel, 12); gline(cg, a, b, hi, 4); }
  /* shadow of the head on the sheet */
  gline(cg, [P[0] + 8, P[1] + 8], [Q[0] + 8, Q[1] + 8], "#1D2330", 7).setAttribute("opacity", 0.10);   /* the shadow of the span on the sheet */
  legLine(H, P); legLine(H, Q);
  var uQ = unitP(subP(Q, H));
  if (o.up) { var uN = unitP(subP(P, H)), nN = [-uN[1], uN[0]], bN = subP(P, mulP(uN, 40)); el("path", { d: pathOf([addP(bN, mulP(nN, 9)), P, subP(bN, mulP(nN, 9))]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg); }   /* the needle, along its own leg */
  else el("path", { d: pathOf([[P[0] - 8, P[1] - 36], P, [P[0] + 8, P[1] - 36]]), fill: "#C9D2DE", stroke: dark, "stroke-width": 2.5, "stroke-linejoin": "round" }, cg);   /* the needle */
  var tipLen = 46, a2 = addP(Q, mulP(uQ, -tipLen)), pencilCol = o.pencil || C.purple;
  gline(cg, a2, Q, "#F6E9D0", 15); gline(cg, addP(Q, mulP(uQ, -16)), Q, pencilCol, 13);   /* pencil: wood then lead */
  el("circle", { cx: Q[0], cy: Q[1], r: 6, fill: "#2B2F3A" }, cg);
  gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], dark, 12); gline(cg, H, [H[0] + up[0] * 34, H[1] + up[1] * 34], steel, 8);   /* the stem and its knob */
  el("circle", { cx: H[0] + up[0] * 46, cy: H[1] + up[1] * 46, r: 15, fill: steel, stroke: dark, "stroke-width": 3 }, cg);
  el("circle", { cx: H[0], cy: H[1], r: 15, fill: hi, stroke: dark, "stroke-width": 4 }, cg);
  return H;
}
function pencilHandle(g, Q, name, on) {   /* the grab target on the pencil end of the compass */
  var h = grp(g, { "data-drag": name }); el("circle", { cx: Q[0], cy: Q[1], r: 40, fill: "transparent" }, h);
  if (on) el("circle", { cx: Q[0], cy: Q[1], r: 24, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, h); return h;
}

/* ---- where a compass reads best. A compass measuring a chord PQ lies on the sheet with its hinge standing off the chord; straight up the screen is wrong for a steep chord (see compassDraw),
        so hingeFor() picks the side of PQ AWAY from the vertex V (it never lands on the figure), lowers the hinge to the room that side has, and only when there is none uses the other side.
        lim = the sheet {L, R, T, B}. Returns the options for compassDraw. chipSpotFor() finds a place for the opening's readout chip beside the knob, never on it. ---- */
function roomAlong(P, ang, lim) {   /* the distance from P to the edge of the sheet along ang (degrees) */
  var c = Math.cos(ang * D2R), s = Math.sin(ang * D2R), t = 1e9;
  if (c > 1e-6) t = Math.min(t, (lim.R - P[0]) / c); else if (c < -1e-6) t = Math.min(t, (lim.L - P[0]) / c);
  if (s > 1e-6) t = Math.min(t, (lim.B - P[1]) / s); else if (s < -1e-6) t = Math.min(t, (lim.T - P[1]) / s);
  return Math.max(t, 0);
}
function hingeFor(P, Q, V, lim) {
  var d = dist(P, Q), u = unitP(subP(Q, P)), n = [-u[1], u[0]], m = midP(P, Q), leg = Math.max(d * 1.25, 190), hgt0 = Math.sqrt(Math.max(400, leg * leg - d * d / 4)) * 0.85;
  if (dotP(n, subP(m, V)) < 0) n = mulP(n, -1);
  function room(v) { return roomAlong(m, angOf([0, 0], v), lim) - 72; }   /* the knob and its stem need ~72 beyond the hinge */
  var rA = room(n), rB = room(mulP(n, -1));
  if (rA < Math.max(0.45 * d, 70) && rB > rA) { n = mulP(n, -1); rA = rB; }
  return { up: n, hgt: Math.max(Math.min(hgt0, rA), 40), leg: leg };
}
function chipSpotFor(H, up, cw, lim) {
  var tries = [0, 60, -60, 110, -110, 180], i, v, c;
  for (i = 0; i < tries.length; i++) {
    v = rotP(up, tries[i]); c = addP(H, mulP(v, 61 + 18 + Math.abs(v[0]) * cw + Math.abs(v[1]) * 24));
    if (c[0] - cw >= lim.L && c[0] + cw <= lim.R && c[1] - 24 >= lim.T && c[1] + 24 <= lim.B) return c;
  }
  return [clampN(H[0], lim.L + cw, lim.R - cw), clampN(H[1] + 90, lim.T + 26, lim.B - 26)];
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


/* ================================================================ ch 15 ALGEBRA KIT (shared by all ten tools; read-only for a tool author)
   Exact fractions  Q(n,d) -> {n,d}      linear forms  mkLin(a,b) -> {a:Q,b:Q} (NOT named L: shell.js has a layout object `var L`) meaning  a*v + b      keypad + typed-answer helpers.
   The minus sign is the real one, U+2212, in every string drawn or typed. Digits stay Latin. */
function Q(n, d) { d = d == null ? 1 : d; if (d < 0) { n = -n; d = -d; } var g = gcd(n, d) || 1; return { n: n / g, d: d / g }; }
function qAdd(a, b) { return Q(a.n * b.d + b.n * a.d, a.d * b.d); }
function qSub(a, b) { return Q(a.n * b.d - b.n * a.d, a.d * b.d); }
function qMul(a, b) { return Q(a.n * b.n, a.d * b.d); }
function qDiv(a, b) { return b.n === 0 ? null : Q(a.n * b.d, a.d * b.n); }          /* null = division by zero */
function qNeg(a) { return Q(-a.n, a.d); }
function qEq(a, b) { return a.n === b.n && a.d === b.d; }
function qIsInt(a) { return a.d === 1; }
function qNum(a) { return a.n / a.d; }
function qStr(a) { return (a.n < 0 ? "\u2212" : "") + Math.abs(a.n) + (a.d === 1 ? "" : "/" + a.d); }   /* -11/5 -> "\u221211/5" */
function parseQ(str) {   /* what a child typed ("-3", "11/5", "2.5") -> Q, or null when it is not a number yet ("", "-", "3/") */
  var t = String(str == null ? "" : str).replace(/[\u2212\u2013\u2014]/g, "-").replace(/\s+/g, ""), m;
  if ((m = /^(-?)(\d+)\/(\d+)$/.exec(t))) return +m[3] === 0 ? null : Q((m[1] ? -1 : 1) * +m[2], +m[3]);
  if ((m = /^(-?)(\d+)\.(\d+)$/.exec(t))) return Q((m[1] ? -1 : 1) * +(m[2] + m[3]), Math.pow(10, m[3].length));
  if ((m = /^(-?)(\d+)\.?$/.exec(t))) return Q((m[1] ? -1 : 1) * +m[2]);
  return null;
}
function mkLin(a, b) { return { a: a == null ? Q(0) : (typeof a === "number" ? Q(a) : a), b: b == null ? Q(0) : (typeof b === "number" ? Q(b) : b) }; }
function lAdd(p, q) { return { a: qAdd(p.a, q.a), b: qAdd(p.b, q.b) }; }
function lSub(p, q) { return { a: qSub(p.a, q.a), b: qSub(p.b, q.b) }; }
function lScale(p, k) { return { a: qMul(p.a, k), b: qMul(p.b, k) }; }
function lDiv(p, k) { return k.n === 0 ? null : { a: qDiv(p.a, k), b: qDiv(p.b, k) }; }
function lEval(p, x) { return qAdd(qMul(p.a, x), p.b); }
function lStr(p, v) {   /* "5x \u2212 4", "x", "\u2212x + 3", "11", "0", "(3/2)x + 1" */
  v = v || "x"; var out = "", a = p.a, b = p.b, k;
  if (a.n !== 0) {
    k = a.n === a.d ? "" : (a.n === -a.d ? "\u2212" : (a.d === 1 ? qStr(a) : (a.n < 0 ? "\u2212(" + Math.abs(a.n) + "/" + a.d + ")" : "(" + qStr(a) + ")")));
    out = k + v;
  }
  if (b.n !== 0 || a.n === 0) out += a.n === 0 ? qStr(b) : (b.n < 0 ? " \u2212 " : " + ") + qStr(Q(Math.abs(b.n), b.d));
  return out;
}
function solveLin(left, right) {   /* left = right  ->  {kind:"one", x:Q} | {kind:"none"} (e.g. x+4 = x+5) | {kind:"all"} */
  var d = lSub(left, right);
  if (d.a.n === 0) return d.b.n === 0 ? { kind: "all" } : { kind: "none" };
  return { kind: "one", x: qDiv(qNeg(d.b), d.a) };
}
function typeKey(cur, key, o) {   /* o = {max:7, neg:true, frac:true, dec:false} -> the new typed string. Pure. */
  o = o || {}; cur = String(cur || "");
  if (key === "back") return cur.slice(0, -1);
  if (key === "clear") return "";
  if (key === "\u2212") return o.neg !== false && cur === "" ? key : cur;
  if (key === "/") return o.frac !== false && /^\u2212?\d+$/.test(cur) ? cur + "/" : cur;
  if (key === ".") return o.dec && /^\u2212?\d+$/.test(cur) ? cur + "." : cur;
  if (/^\d$/.test(key)) return cur.length >= (o.max || 7) || /^(\u2212?)0$/.test(cur) ? (/^(\u2212?)0$/.test(cur) ? cur.slice(0, -1) + key : cur) : cur + key;
  return cur;
}
function qDraw(parent, q, cx, cy, size, fill) {   /* a Q drawn as a stacked fraction (\u2212 in front when negative); returns its width */
  var neg = q.n < 0, n = Math.abs(q.n), mw = neg ? measure("\u2212", size) + 8 : 0, w;
  if (q.d === 1) { txt(parent, qStr(q), cx, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size); return measure(qStr(q), size); }
  w = Math.max(measure(String(n), size), measure(String(q.d), size)) + 14;
  var x0 = cx - (mw + w) / 2;
  if (neg) txt(parent, "\u2212", x0 + (mw - 8) / 2, cy + size * 0.35, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  frac(parent, n + "/" + q.d, x0 + mw + w / 2, cy, size, fill); return mw + w;
}
function typedBox(g, x, y, w, h, str, o) {   /* the answer box: placeholder o.ph while empty, the typed text (a fraction like 11/5 drawn stacked) otherwise. o = {ok, bad, size} */
  o = o || {}; var sz = o.size ? T[o.size] : T.xl;
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: o.bad ? C.coral : (o.ok ? C.good : C.accent), "stroke-width": 4 }, g);
  if (!str) { if (o.ph) txt(g, o.ph, x + 24, y + h / 2 + T.label * 0.35, { size: "label", fill: C.inkSoft, weight: REG, maxw: w - 48 }); return; }
  var q = /^\u2212?\d+\/\d+$/.test(str) ? parseQ(str) : null;
  if (q && q.d !== 1 && h >= sz * 1.9) qDraw(g, q, x + w / 2, y + h / 2 - sz * 0.05, sz, o.ok ? C.goodDark : C.ink);
  else txt(g, str, x + w / 2, y + h / 2 + sz * 0.35, { anchor: "middle", fill: o.ok ? C.goodDark : C.ink, size: o.size || "xl", maxw: w - 40, sizes: [o.size || "xl", "prompt", "label"] });
}
function keypadSize(n, cols, kw, kh, gap) { kw = kw || TOUCH; kh = kh || TOUCH; gap = gap == null ? 8 : gap; var rows = Math.ceil(n / cols); return { w: cols * kw + (cols - 1) * gap, h: rows * kh + (rows - 1) * gap, rows: rows }; }
function keypad(g, x, y, o) {   /* o = {keys:[..], cols, kw, kh, gap, off, backOff, onKey}. Every key is >= 104 units. A key named "back" is the delete icon, "clear" a "C".
                                   Default keys: 1..9 0 \u2212 / back. Key ids are "k:<key>" (for the QA / gesture scripts). Returns the {w,h} it occupied. */
  o = o || {}; var keys = o.keys || ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "\u2212", "/", "back"], cols = o.cols || keys.length, kw = Math.max(o.kw || TOUCH, TOUCH), kh = Math.max(o.kh || TOUCH, TOUCH), gap = o.gap == null ? 8 : o.gap;
  keys.forEach(function (key, n) {
    var kx = x + (n % cols) * (kw + gap), ky = y + Math.floor(n / cols) * (kh + gap), fn = function () { o.onKey(key); };
    if (key === "back") mkIconBtn(g, "k:back", "delete", kx, ky, kw, kh, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, fn, { kind: "ghost", disabled: o.off || o.backOff });
    else bbtn(g, "k:" + key, key === "/" ? "slash" : (key === "\u2212" ? "minus" : (key === "clear" ? "clear" : key)), kx, ky, kw, kh, key === "clear" ? "C" : key, fn, { kind: "ghost", size: "xl", disabled: o.off });
  });
  return keypadSize(keys.length, cols, kw, kh, gap);
}
// TITLE: Stick Rule Builder
// KEY: stick_rule_builder
// PICS: hero_sticks

/* NCERT Ganita Prakash Grade 7 ch 15 "A Tale of Equations" (Finding the Unknown), pp 166-168, 185, 188: matchstick patterns -> a rule -> an equation.
   Learning object: guess, then BUILD the next position stick by stick (drag only; tap a stick to take it off), read the table, say the rule in words, TYPE it in symbols,
   then "is it possible with exactly N sticks?" (rule = N becomes an equation the child puts together from two tiles) and solve it.
   Cards, all checked against the book's FIGURES (gegp207.pdf): triangles, 2n + 1 (p.166, positions 1-4 shown: 3, 5, 7, 9); a row of squares with a triangle on its RIGHT end, 3n + 3
   (Figure it Out Q16, p.188: 6, 9, 12 - the triangle moves to the new end, so it is not carried on); a staircase of squares added right-down-right, 9n + 4 (Q16: 13, 22, 31, 40);
   and the black blobs of Figure it Out Q3 (p.185): 3 blobs + 4 dots in view = 25 dots.
   The patterns are DRAWN from exact edge lists (one stick per edge) and checked against a.p+b (ENG.selfcheck, and at load in test mode).
   Doc rules kept here: nothing is judged until Check (no live right/wrong, no auto-accept), the guides of the next position are NOT drawn (a dropped stick snaps to the nearest dot
   of the next two positions, so a wrong stick is possible), the third hint ghosts ONE stick, the rule / equation numbers are TYPED answers (no +/- buttons).
   NOTE: linear forms are made with the private helper lf(a,b) below (the kit's old L(a,b) was shadowed by shell.js var L; it is now mkLin). */
Object.assign(STR, {
  title: ["Stick Rule Builder", "तीली नियम बनाओ", "દીવાસળી નિયમ બનાવો"],
  blurb: ["Build the pattern. Find the rule. Solve for the position.", "आकृति बनाओ। नियम खोजो। स्थान निकालो।", "આકૃતિ બનાવો. નિયમ શોધો. સ્થાન શોધો."],
  finishTitle: ["Rules for stick patterns", "तीली आकृतियों के नियम", "દીવાસળી આકૃતિઓના નિયમ"],
  posL: ["Position", "स्थान", "સ્થાન"], stk: ["Sticks", "तीलियाँ", "દીવાસળી"],
  wordsL: ["In words", "शब्दों में", "શબ્દોમાં"], symL: ["In symbols", "चिह्नों में", "ચિહ્નોમાં"], ruleL: ["Rule", "नियम", "નિયમ"],
  wSent: ["Start {s}, add {d} per position", "{s} से शुरू, हर स्थान पर {d} जोड़ो", "{s} થી શરૂ, દર સ્થાને {d} ઉમેરો"],
  wOpt: ["{s} + {d} per position", "{s} + {d} प्रति स्थान", "{s} + {d} દર સ્થાને"],
  locked: ["Locked: words first", "बंद: पहले शब्द", "બંધ: પહેલાં શબ્દો"], opened: ["Open: now symbols", "खुला: अब चिह्न", "ખુલ્લું: હવે ચિહ્નો"],
  trayL: ["Drag a stick", "तीली खींचो", "દીવાસળી ખેંચો"],
  canUse: ["Can it use", "क्या", "શું"], sticksQ: ["sticks?", "तीलियाँ लगेंगी?", "દીવાસળી લાગશે?"],
  noPos: ["No such position", "ऐसा कोई स्थान नहीं", "એવું કોઈ સ્થાન નથી"],
  vInt: ["Position {n} has {N} sticks.", "स्थान {n} में {N} तीलियाँ हैं।", "સ્થાન {n} માં {N} દીવાસળી છે."],
  vSeq: ["Position {p1} has {c1}, position {p2} has {c2}.", "स्थान {p1} में {c1}, स्थान {p2} में {c2}।", "સ્થાન {p1} માં {c1}, સ્થાન {p2} માં {c2}."],
  noteT: ["The counts are always odd.", "गिनती हमेशा विषम होती है।", "ગણતરી હંમેશા અયુગ્મ હોય છે."],
  noteS: ["The counts are multiples of 3.", "गिनती 3 के गुणज होती है।", "ગણતરી 3 ના ગુણાંક હોય છે."],
  noteK: ["The counts are 4 more than a multiple of 9.", "गिनती 9 के गुणज से 4 अधिक होती है।", "ગણતરી 9 ના ગુણાંક કરતાં 4 વધુ હોય છે."],
  inView: ["{c} in view", "{c} दिख रहे", "{c} દેખાય છે"], inAll: ["{t} dots in all", "कुल {t} बिंदु", "કુલ {t} ટપકાં"],
  tGuess: ["How many sticks will position 5 need?", "स्थान 5 के लिए कितनी तीलियाँ चाहिए?", "સ્થાન 5 માટે કેટલી દીવાસળી જોઈએ?"],
  tBuild: ["Add sticks to build position {p}.", "स्थान {p} बनाने के लिए तीलियाँ जोड़ो।", "સ્થાન {p} બનાવવા દીવાસળી ઉમેરો."],
  tPickW: ["Which rule in words fits the table?", "कौन-सा शब्द-नियम तालिका से मेल खाता है?", "કયો શબ્દ-નિયમ કોષ્ટક સાથે બંધબેસે છે?"],
  tSym: ["Write the rule with n for the position.", "n को स्थान मानकर नियम लिखो।", "n ને સ્થાન ગણીને નિયમ લખો."],
  tAsk: ["Is it possible with exactly {N} sticks?", "क्या ठीक {N} तीलियों से बन सकता है?", "શું બરાબર {N} દીવાસળીથી બની શકે?"],
  tPickB: ["Each blob hides b dots. All 3 hide?", "हर धब्बे के नीचे b बिंदु। तीनों के नीचे?", "દરેક ડાઘ નીચે b ટપકાં. ત્રણે નીચે?"],
  tEq: ["Write the equation: blobs + 4 in view = 25.", "समीकरण लिखो: धब्बे + 4 दिखे = 25।", "સમીકરણ લખો: ડાઘ + 4 દેખાય = 25."],
  tSolve: ["Solve for b. Dots under each blob?", "b निकालो। हर धब्बे के नीचे कितने बिंदु?", "b શોધો. દરેક ડાઘ નીચે કેટલાં ટપકાં?"],
  sGuess: ["Type a guess, then press Check.", "अंदाज़ा लिखो, फिर जाँचें दबाओ।", "અંદાજ લખો, પછી તપાસો દબાવો."],
  sBuild: ["Drag sticks from the tray. Tap one to undo.", "ट्रे से तीलियाँ खींचो। हटाने के लिए छुओ।", "ટ્રેમાંથી દીવાસળી ખેંચો. કાઢવા માટે અડો."],
  sPickW: ["Start with some, add the same each time.", "कुछ से शुरू करो, हर बार उतना ही जोड़ो।", "થોડાથી શરૂ કરો, દર વખતે એટલું જ ઉમેરો."],
  sSym: ["Type the two numbers. Then Check.", "दो संख्याएँ लिखो। फिर जाँचें।", "બે સંખ્યાઓ લખો. પછી તપાસો."],
  sAsk: ["Tap the rule and {N} to make an equation.", "समीकरण बनाने के लिए नियम और {N} छुओ।", "સમીકરણ બનાવવા નિયમ અને {N} અડો."],
  sAsk2: ["Now solve for n. Use / for a fraction.", "अब n निकालो। भिन्न के लिए / दबाओ।", "હવે n શોધો. અપૂર્ણાંક માટે / દબાવો."],
  sPickB: ["Same b under each blob. Count all 3.", "हर धब्बे के नीचे समान b। तीनों गिनो।", "દરેક ડાઘ નીચે સરખા b. ત્રણે ગણો."],
  sEq: ["Type the two numbers to match the picture.", "चित्र से मिलाकर दो संख्याएँ लिखो।", "ચિત્ર સાથે મેળવીને બે સંખ્યાઓ લખો."],
  sSolve: ["Type b: the dots under each blob.", "b लिखो: हर धब्बे के नीचे के बिंदु।", "b લખો: દરેક ડાઘ નીચેનાં ટપકાં."],
  rGuess: ["You guessed {g}. Now build and see!", "आपने {g} सोचा। अब बनाकर देखो!", "તમે {g} ધાર્યું. હવે બનાવીને જુઓ!"],
  mGuess: ["Type a number more than 0.", "0 से बड़ी संख्या लिखो।", "0 થી મોટી સંખ્યા લખો."],
  aGuess: ["Let us build it and see.", "चलो बनाकर देखें।", "ચાલો બનાવીને જોઈએ."],
  mDrop: ["Drop it next to the figure.", "इसे आकृति के पास छोड़ो।", "તેને આકૃતિ પાસે મૂકો."],
  mBreak: ["Position {p}: {c}. The table step breaks!", "स्थान {p}: {c}। तालिका की बढ़त टूटी!", "સ્થાન {p}: {c}. કોષ્ટકનો વધારો તૂટ્યો!"],
  mShape: ["{c} sticks, but not the same shape.", "{c} तीलियाँ, पर आकृति वैसी नहीं।", "{c} દીવાસળી, પણ આકાર એવો નથી."],
  rBuild: ["Built! How does the table grow?", "बन गया! तालिका कैसे बढ़ती है?", "બની ગયું! કોષ્ટક કેવી રીતે વધે છે?"],
  rBuildG: ["Position 5: {c}. You guessed {g}.", "स्थान 5: {c}। आपने {g} सोचा था।", "સ્થાન 5: {c}. તમે {g} ધાર્યું હતું."],
  aBuild: ["Here are all the positions.", "ये रहे सभी स्थान।", "આ રહ્યા બધા સ્થાન."],
  rPickW: ["Yes! {s} + {d} for each position.", "हाँ! हर स्थान पर {s} + {d}।", "હા! દર સ્થાને {s} + {d}."],
  missPickW: ["Test it on position 1 in the table.", "तालिका में स्थान 1 पर जाँचो।", "કોષ્ટકમાં સ્થાન 1 પર ચકાસો."],
  ansPickW: ["The rule is {s} + {d} per position.", "नियम है: {s} + {d} प्रति स्थान।", "નિયમ: {s} + {d} દર સ્થાને."],
  rSym: ["Yes! {rule} fits every position.", "हाँ! {rule} हर स्थान पर ठीक है।", "હા! {rule} દરેક સ્થાને બંધબેસે છે."],
  mSym: ["Position {p}: rule gives {v}, table {c}.", "स्थान {p}: नियम {v}, तालिका {c}।", "સ્થાન {p}: નિયમ {v}, કોષ્ટક {c}."],
  ansSym: ["The rule is {rule}.", "नियम है {rule}।", "નિયમ છે {rule}."],
  rAskInt: ["n = {n}. Position {n} has {N} sticks.", "n = {n}। स्थान {n} में {N} तीलियाँ।", "n = {n}. સ્થાન {n} માં {N} દીવાસળી."],
  rAskNo: ["n = {q}. Not whole: no such position.", "n = {q}। पूर्ण नहीं: ऐसा स्थान नहीं।", "n = {q}. પૂર્ણ નથી: એવું સ્થાન નથી."],
  mAsk: ["n = {x} gives {v} sticks, not {N}.", "n = {x} से {v} तीलियाँ, {N} नहीं।", "n = {x} થી {v} દીવાસળી, {N} નહીં."],
  ansAsk: ["The answer is n = {q}.", "उत्तर है n = {q}।", "જવાબ છે n = {q}."],
  rPickB: ["Yes: 3 blobs of b make 3 × b.", "हाँ: b वाले 3 धब्बे मिलकर 3 × b।", "હા: b વાળા 3 ડાઘ મળીને 3 × b."],
  missPickB: ["Each blob hides b. Take 3 of them.", "हर धब्बा b छिपाता है। 3 धब्बे लो।", "દરેક ડાઘ b છુપાવે છે. 3 ડાઘ લો."],
  ansPickB: ["The 3 blobs hide 3 × b dots.", "3 धब्बे 3 × b बिंदु छिपाते हैं।", "3 ડાઘ 3 × b ટપકાં છુપાવે છે."],
  rEq: ["Yes! {eq}. Blobs plus dots in view.", "हाँ! {eq}। धब्बे और दिखते बिंदु।", "હા! {eq}. ડાઘ અને દેખાતાં ટપકાં."],
  mEqA: ["3 blobs hide b each. Fix the b part.", "3 धब्बे, हर एक में b। b वाला भाग ठीक करो।", "3 ડાઘ, દરેકમાં b. b વાળો ભાગ સુધારો."],
  mEqC: ["Count the dots in view again.", "दिखते बिंदु फिर से गिनो।", "દેખાતાં ટપકાં ફરી ગણો."],
  ansEq: ["The equation is {eq}.", "समीकरण है {eq}।", "સમીકરણ છે {eq}."],
  rSolve: ["b = {b}. Each blob hides {b} dots!", "b = {b}। हर धब्बे के नीचे {b} बिंदु!", "b = {b}. દરેક ડાઘ નીચે {b} ટપકાં!"],
  mSolve: ["3 × {x} + 4 = {v}, not 25.", "3 × {x} + 4 = {v}, 25 नहीं।", "3 × {x} + 4 = {v}, 25 નહીં."],
  ansSolve: ["b = {b}: each blob hides {b} dots.", "b = {b}: हर धब्बे के नीचे {b} बिंदु।", "b = {b}: દરેક ડાઘ નીચે {b} ટપકાં."],
  hGu1: ["Look at how each position grows.", "देखो हर स्थान कैसे बढ़ता है।", "જુઓ દરેક સ્થાન કેવી રીતે વધે છે."],
  hGu2: ["Count the new sticks in each step.", "हर बार नई तीलियाँ गिनो।", "દરેક વખતે નવી દીવાસળી ગણો."],
  hGu3: ["Each position adds the same number.", "हर स्थान उतनी ही तीलियाँ जोड़ता है।", "દરેક સ્થાન એટલી જ દીવાસળી ઉમેરે છે."],
  hBu1: ["How many sticks does a new position add?", "नया स्थान कितनी तीलियाँ जोड़ता है?", "નવું સ્થાન કેટલી દીવાસળી ઉમેરે છે?"],
  hBu2: ["Look at the last two table cells.", "तालिका के आखिरी दो खाने देखो।", "કોષ્ટકના છેલ્લા બે ખાના જુઓ."],
  hBu3: ["A dotted stick shows where to start.", "बिंदीदार तीली दिखाती है कहाँ से शुरू करें।", "ટપકાંવાળી દીવાસળી શરૂઆત બતાવે છે."],
  hPw1: ["How much does the table grow each time?", "तालिका हर बार कितनी बढ़ती है?", "કોષ્ટક દર વખતે કેટલું વધે છે?"],
  hPw2: ["Position 1 = start + one jump.", "स्थान 1 = शुरुआत + एक कदम।", "સ્થાન 1 = શરૂઆત + એક કદમ."],
  hPw3: ["Start = sticks at position 1 − the jump.", "शुरुआत = स्थान 1 की तीलियाँ − कदम।", "શરૂઆત = સ્થાન 1 ની દીવાસળી − કદમ."],
  hSy1: ["Use your words: start + jump × n.", "अपने शब्दों से: शुरुआत + कदम × n।", "તમારા શબ્દોથી: શરૂઆત + કદમ × n."],
  hSy2: ["The jump is the number in front of n.", "कदम वही संख्या है जो n के आगे है।", "કદમ એ n ની આગળની સંખ્યા છે."],
  hSy3: ["Position 1: jump × 1 + start = sticks.", "स्थान 1: कदम × 1 + शुरुआत = तीलियाँ।", "સ્થાન 1: કદમ × 1 + શરૂઆત = દીવાસળી."],
  hAk1: ["Put the rule and {N} on two sides of =.", "नियम और {N} को = के दोनों ओर रखो।", "નિયમ અને {N} ને = ની બંને બાજુ મૂકો."],
  hAk2: ["Take {b} from both sides: {c} is left.", "दोनों ओर से {b} घटाओ: {c} बचा।", "બંને બાજુથી {b} બાદ કરો: {c} બચ્યા."],
  hAk3: ["Divide {c} by {a}. Use / for a fraction.", "{c} को {a} से भाग दो। भिन्न के लिए / दबाओ।", "{c} ને {a} થી ભાગો. અપૂર્ણાંક માટે / દબાવો."],
  hPb1: ["One blob hides b dots. Three blobs?", "एक धब्बा b बिंदु छिपाता है। तीन धब्बे?", "એક ડાઘ b ટપકાં છુપાવે છે. ત્રણ ડાઘ?"],
  hPb2: ["Make three groups of b dots.", "b बिंदुओं के तीन समूह बनाओ।", "b ટપકાંના ત્રણ જૂથ બનાવો."],
  hPb3: ["Three groups of b is written 3 × b.", "b के तीन समूह को 3 × b लिखते हैं।", "b ના ત્રણ જૂથને 3 × b લખાય."],
  hEq1: ["3 blobs of b, plus the dots in view.", "b वाले 3 धब्बे, और दिखते बिंदु।", "b વાળા 3 ડાઘ, અને દેખાતાં ટપકાં."],
  hEq2: ["How many dots are in view?", "कितने बिंदु दिख रहे हैं?", "કેટલાં ટપકાં દેખાય છે?"],
  hEq3: ["Blobs 3b, in view 4, in all 25.", "धब्बे 3b, दिखे 4, कुल 25।", "ડાઘ 3b, દેખાય 4, કુલ 25."],
  hSv1: ["Take away the 4 in view: 25 − 4.", "दिखते 4 घटाओ: 25 − 4।", "દેખાતા 4 બાદ કરો: 25 − 4."],
  hSv2: ["Then share the rest among 3 blobs.", "बचे बिंदु 3 धब्बों में बाँटो।", "બાકીનાં ટપકાં 3 ડાઘમાં વહેંચો."],
  hSv3: ["21 dots under the blobs. Share by 3.", "धब्बों के नीचे 21 बिंदु। 3 से बाँटो।", "ડાઘ નીચે 21 ટપકાં. 3 થી ભાગો."]
});

/* ---------------------------------------------------------------- the patterns: one stick per edge, built from geometry ---- */
var HG = Math.sqrt(3) / 2;                       /* height of a triangle of side 1 */
var RULE = { T: { a: 2, b: 1 }, S: { a: 3, b: 3 }, K: { a: 9, b: 4 }, B: { a: 3, b: 4, tot: 25, x: 7 } };   /* sticks(n) = a*n + b ; blobs: a*x + b = tot */
function lf(a, b) { return { a: Q(a), b: Q(b) }; }
function tPt(k) { return [k / 2, k % 2 === 0 ? 0 : -HG]; }
/* EDG[pat](p) = [the sticks position p ADDS to the figure, the sticks of the CAP that position p wears at its end]. A cap is not carried on: it moves to the new end.
   T: a strip of triangles (book p.166: 3, 5, 7, 9), no cap.   S: a row of squares with a triangle on the RIGHT end (Figure it Out Q16, p.188: 6, 9, 12).
   K: a staircase of squares, each position adds right, down, right (Figure it Out Q16, p.188: 13, 22, 31, 40). */
function tEdges(p) { return [p === 1 ? [[tPt(0), tPt(1)], [tPt(1), tPt(2)], [tPt(0), tPt(2)]] : [[tPt(p - 1), tPt(p + 1)], [tPt(p), tPt(p + 1)]], []]; }
function sEdges(p) {
  var i = p - 1, add = p === 1 ? [[[0, -1], [1, -1]], [[0, 0], [1, 0]], [[0, -1], [0, 0]], [[1, -1], [1, 0]]] : [[[i, -1], [i + 1, -1]], [[i, 0], [i + 1, 0]], [[i + 1, -1], [i + 1, 0]]];
  return [add, [[[p, -1], [p + HG, -0.5]], [[p, 0], [p + HG, -0.5]]]];
}
var KMV = ["R", "D", "R"], KCELLS = (function () { var c = [[0, 0]], x = 0, y = 0, j; for (j = 1; j <= 30; j++) { if (KMV[(j - 1) % 3] === "R") x++; else y++; c.push([x, y]); } return c; })();
function cellEdges(c, mv) {   /* the sticks a new unit square adds (y points DOWN): one that moves right shares its left side, one that moves down shares its top */
  var x = c[0], y = c[1], top = [[x, y], [x + 1, y]], bot = [[x, y + 1], [x + 1, y + 1]], lef = [[x, y], [x, y + 1]], rig = [[x + 1, y], [x + 1, y + 1]];
  return mv === "R" ? [top, rig, bot] : mv === "D" ? [lef, rig, bot] : [top, rig, bot, lef];
}
function kEdges(p) {
  var out = p === 1 ? cellEdges(KCELLS[0], null) : [], j; for (j = 3 * p - 2; j <= 3 * p; j++) out = out.concat(cellEdges(KCELLS[j], KMV[(j - 1) % 3])); return [out, []];
}
var EDG = { T: tEdges, S: sEdges, K: kEdges }, SLT = {}, EXTC = {};
function slotsOf(pat) {
  if (SLT[pat]) return SLT[pat];
  var out = [], p; for (p = 1; p <= 8; p++) EDG[pat](p).forEach(function (list, cap) { list.forEach(function (e) { out.push({ pos: p, cap: !!cap, a: e[0], b: e[1] }); }); });
  return (SLT[pat] = out);
}
function inNeed(e, p) { return e.cap ? e.pos === p : e.pos <= p; }   /* is this stick part of the figure of position p? (the sticks added up to p, and p's own cap) */
function posIdx(pat, p) { var o = [], sl = slotsOf(pat), i; for (i = 0; i < sl.length; i++) if (sl[i].pos === p) o.push(i); return o; }
function slotCount(pat, p) { var n = 0, sl = slotsOf(pat), i; for (i = 0; i < sl.length; i++) if (inNeed(sl[i], p)) n++; return n; }
function extOf(pat, p) {   /* the bounding box of the figure of position p, in stick lengths (y1 = its lowest line) */
  var k = pat + p; if (EXTC[k]) return EXTC[k];
  var x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9; slotsOf(pat).forEach(function (e) { if (inNeed(e, p)) [e.a, e.b].forEach(function (q) { x0 = Math.min(x0, q[0]); x1 = Math.max(x1, q[0]); y0 = Math.min(y0, q[1]); y1 = Math.max(y1, q[1]); }); });
  return (EXTC[k] = { w: x1 - x0, h: y1 - y0, y1: y1 });
}
function ptKey(q) { return q[0].toFixed(3) + "," + q[1].toFixed(3); }
function edgeKey(e) { var a = ptKey(e[0]), b = ptKey(e[1]); return a < b ? a + "|" + b : b + "|" + a; }
function uniqueEdges(pat, p) {   /* the stick count of position p worked out from geometry alone: the distinct edges of positions 1..p, plus the cap of position p */
  var seen = {}, n = 0, q; function add(e) { var k = edgeKey(e); if (!seen[k]) { seen[k] = 1; n++; } }
  for (q = 1; q <= p; q++) EDG[pat](q)[0].forEach(add); EDG[pat](p)[1].forEach(add); return n;
}
function checkPatterns() {   /* test mode only: a miscount is a page error */
  var ab = { T: [2, 1], S: [3, 3], K: [9, 4] }, k, p;
  for (k in ab) {
    for (p = 1; p <= 5; p++) if (slotCount(k, p) !== ab[k][0] * p + ab[k][1]) throw new Error("edge count " + k + " position " + p + " = " + slotCount(k, p));
    var all = {}, n = 0; slotsOf(k).forEach(function (e) { all[edgeKey([e.a, e.b])] = 1; }); for (p in all) n++;
    if (n !== slotsOf(k).length) throw new Error("duplicate edge in " + k);
  }
}
if (qs.get("test") === "1") checkPatterns();

var RR = [
  { steps: ["guess", "build", "pickW"], pat: "T", given: 4, last: 5, P: 5, wopts: [[2, 1], [1, 2], [1, 3]] },
  { steps: ["symbols", "ask1", "ask2"], pat: "T", given: 5, last: 5, P: 5, asks: [99, 200] },
  { steps: ["build", "pickW", "symbols"], pat: "S", given: 3, last: 4, P: 4, wopts: [[3, 2], [3, 3], [2, 3]] },
  { steps: ["ask1", "ask2"], pat: "S", given: 4, last: 4, P: 4, asks: [150, 85] },
  { steps: ["build", "pickW", "symbols"], pat: "K", given: 3, last: 4, P: 4, wopts: [[4, 9], [9, 4], [13, 4]] },
  { steps: ["ask1", "ask2"], pat: "K", given: 4, last: 4, P: 4, asks: [85, 150] },
  { steps: ["pickB", "eq", "solve"], pat: "B" }
];
var ST = { drag: null, anims: [], accAt: {} }, LAY = null;
function ruleStr(pat) { var ru = RULE[pat]; return lStr(lf(ru.a, ru.b), pat === "B" ? "b" : "n"); }
function countOf(w) { return w.placed.length; }
function askOf(r, id, w) {
  var N0 = r.asks[id === "ask1" ? 0 : 1], ru = RULE[w.pat], sol = solveLin(lf(ru.a, ru.b), lf(0, N0)).x;
  return { N0: N0, sol: sol, whole: qIsInt(sol) && sol.n >= 1, ru: ru, rule: ruleStr(w.pat) };
}
function builtUpTo(w, up) {   /* put positions 1..up on the board, accepted, in the table */
  var sl = slotsOf(w.pat), i, p; w.placed = []; w.rows = {};
  for (i = 0; i < sl.length; i++) if (!sl[i].cap && sl[i].pos <= up) w.placed.push(i);   /* what is carried on: the sticks added so far, NOT the cap (it moves to the new end) */
  for (p = 1; p <= up; p++) w.rows[p] = slotCount(w.pat, p);
  w.cur = up + 1; w.hist = []; w.sealed = false; w.help = false;
}
function needIdx(w) { var sl = slotsOf(w.pat), o = [], i; for (i = 0; i < sl.length; i++) if (inNeed(sl[i], w.cur)) o.push(i); return o; }   /* every stick position cur must have */
function okBuild(w) { var nd = needIdx(w); return w.placed.length === nd.length && nd.every(function (i) { return w.placed.indexOf(i) >= 0; }); }
function pool(w) {   /* the sticks a dropped one can snap to: the edges of position cur AND the edges of the next position that do not crowd a right one (so a wrong stick is possible, and a right one is easy to hit) */
  var sl = slotsOf(w.pat), tg = posIdx(w.pat, w.cur), o = [];
  sl.forEach(function (e, i) {
    if (w.placed.indexOf(i) >= 0) return;
    if (e.pos === w.cur) { o.push(i); return; }
    if (e.pos !== w.cur + 1) return;
    var m = midP(e.a, e.b);
    if (tg.every(function (j) { var t = sl[j]; return segDist(m, t.a, t.b) >= 0.3 && segDist(midP(t.a, t.b), e.a, e.b) >= 0.3; })) o.push(i);
  });
  return o;
}
function targetsLeft(w) { return posIdx(w.pat, w.cur).filter(function (i) { return w.placed.indexOf(i) < 0; }); }

/* ---------------------------------------------------------------- matchstick art ---- */
function stickDefs(sd) {
  var gb = el("linearGradient", { id: "stBody", x1: 0, y1: 0, x2: 0, y2: 1 }, sd);
  [[0, "#FBF1CB"], [0.5, "#F2DFA4"], [1, "#DEC47D"]].forEach(function (s) { el("stop", { offset: s[0], "stop-color": s[1] }, gb); });
  var gh = el("radialGradient", { id: "stHead", cx: "36%", cy: "30%", r: "78%" }, sd);
  [[0, "#FFB98A"], [0.45, "#F2542C"], [1, "#B0261A"]].forEach(function (s) { el("stop", { offset: s[0], "stop-color": s[1] }, gh); });
}
function stickT(s) { return Math.max(8, s * 0.09); }
function drawStick(g, a, b, t, o) {   /* a pale straw stick with a red head at its left (or upper) end, a soft shadow and a highlight */
  o = o || {};
  var flip = b[0] < a[0] - 0.01 || (Math.abs(b[0] - a[0]) <= 0.01 && b[1] < a[1]), p0 = flip ? b : a, p1 = flip ? a : b;
  var L2 = Math.hypot(p1[0] - p0[0], p1[1] - p0[1]), ang = Math.atan2(p1[1] - p0[1], p1[0] - p0[0]) / D2R;
  var sg = grp(g, { "pointer-events": "none", opacity: o.op == null ? null : o.op }), lift = o.lift ? 7 : 0;
  if (o.mine) el("line", { x1: p0[0], y1: p0[1], x2: p1[0], y2: p1[1], stroke: C.accentLight, "stroke-opacity": 0.5, "stroke-width": t + 9, "stroke-linecap": "round" }, sg);   /* a stick the child put on: a soft blue halo, so they know which ones a tap takes off */
  el("line", { x1: p0[0] + 2 + lift, y1: p0[1] + 3.5 + lift, x2: p1[0] + 2 + lift, y2: p1[1] + 3.5 + lift, stroke: "#1D2330", "stroke-opacity": o.lift ? 0.2 : 0.15, "stroke-width": t, "stroke-linecap": "round" }, sg);
  var bg = grp(sg, { transform: "translate(" + p0[0].toFixed(1) + "," + p0[1].toFixed(1) + ") rotate(" + ang.toFixed(2) + ")" });
  el("rect", { x: -t * 0.35, y: -t / 2, width: L2 + t * 0.7, height: t, rx: t / 2, fill: "url(#stBody)", stroke: "#D9BF78", "stroke-width": 1.2 }, bg);
  el("line", { x1: t * 1.1, y1: -t * 0.18, x2: L2 - t * 0.25, y2: -t * 0.18, stroke: "#fff", "stroke-opacity": 0.55, "stroke-width": Math.max(1.2, t * 0.14), "stroke-linecap": "round" }, bg);
  el("ellipse", { cx: t * 0.5, cy: 0, rx: t * 0.86, ry: t * 0.8, fill: "url(#stHead)" }, bg);
  el("ellipse", { cx: t * 0.3, cy: -t * 0.26, rx: t * 0.28, ry: t * 0.17, fill: "#fff", "fill-opacity": 0.5 }, bg);
}
function drawGhost(g, a, b, t, hot) {   /* a faint snap preview (the dot the stick would snap to) or the one hinted stick */
  var L2 = Math.hypot(b[0] - a[0], b[1] - a[1]), ang = Math.atan2(b[1] - a[1], b[0] - a[0]) / D2R;
  var gg = grp(g, { transform: "translate(" + a[0].toFixed(1) + "," + a[1].toFixed(1) + ") rotate(" + ang.toFixed(2) + ")", "pointer-events": "none" });
  el("rect", { x: -t * 0.3, y: -t * 0.7, width: L2 + t * 0.6, height: t * 1.4, rx: t * 0.7, fill: hot ? C.accentPale : "#fff", "fill-opacity": hot ? 0.9 : 0.55, stroke: hot ? C.accent : "#9FB4CC", "stroke-width": hot ? 4 : 2.5, "stroke-dasharray": hot ? null : "7 7" }, gg);
}
function stickAt(g, c, ang, len, t, o) { var h = len / 2, dx = Math.cos(ang * D2R) * h, dy = Math.sin(ang * D2R) * h; drawStick(g, [c[0] - dx, c[1] - dy], [c[0] + dx, c[1] + dy], t, o); }
function padlock(g, cx, cy, open, col) {
  el("rect", { x: cx - 14, y: cy - 2, width: 28, height: 22, rx: 5, fill: col }, g);
  el("path", { d: open ? "M" + (cx - 8) + " " + (cy - 2) + " v-8 a8 8 0 0 1 16 0" : "M" + (cx - 8) + " " + (cy - 2) + " v-9 a8 9 0 0 1 16 0 v9", fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
}
function own(g) { return grp(g, { "data-own": 1 }); }   /* the child's own value: the leak scan skips it */

/* ---------------------------------------------------------------- moves on the board: drag a stick on, tap one to take it off; nothing is judged until Check ---- */
function addAnim(key, from) { ST.anims = ST.anims.filter(function (a) { return a.key !== key; }); ST.anims.push({ key: key, from: from, t0: now(), dur: 300 }); tween(360); }
function placeSlot(w, i, from) {
  if (w.placed.indexOf(i) >= 0 || w.cur > w.last) return;
  w.placed.push(i); w.hist.push(i); w.sealed = false; addAnim("s" + i, from || LAY.trayC); sfx.pop();
}
function removeStick(w, i) { w.placed.splice(w.placed.indexOf(i), 1); w.hist.splice(w.hist.indexOf(i), 1); w.sealed = false; ST.anims = []; sfx.tick(); }
function slotPx(i) { var sl = slotsOf(S.w.pat)[i], c = LAY.cc; return [[c.px + sl.a[0] * LAY.s, LAY.base + (sl.a[1] - LAY.yo) * LAY.s], [c.px + sl.b[0] * LAY.s, LAY.base + (sl.b[1] - LAY.yo) * LAY.s]]; }
function segDist(p, a, b) { var f = footOf(p, a, b), d = subP(b, a), u = dotP(subP(f, a), d) / (dotP(d, d) || 1); if (u < 0) return dist(p, a); if (u > 1) return dist(p, b); return dist(p, f); }
function nearPool(w, x, y, rad) {   /* the free snap spot whose EDGE is nearest the point (a tie goes to the nearer middle), if within rad: the child aims along the stick, not at its middle */
  var best = -1, bd = 1e9, bm = 1e9;
  pool(w).forEach(function (i) {
    var q = slotPx(i), d = segDist([x, y], q[0], q[1]), dm = dist([x, y], midP(q[0], q[1]));
    if (d < bd - 0.5 || (Math.abs(d - bd) <= 0.5 && dm < bm)) { bd = d; bm = dm; best = i; }
  });
  return bd <= rad ? best : -1;
}
function snapRad() { return Math.max(26, LAY.s * 0.45); }
function tapBoard(w, x, y) {   /* a tap takes the child's own stick under the finger off the board (it never puts one on) */
  var best = -1, bd = 34;
  w.hist.forEach(function (i) { var q = slotPx(i), d = segDist([x, y], q[0], q[1]); if (d < bd) { bd = d; best = i; } });
  if (best >= 0) removeStick(w, best);
}
function dropAt(w, x, y) {
  var gi = nearPool(w, x, y, snapRad());
  if (gi >= 0) { placeSlot(w, gi, [x, y]); return; }
  addAnim("b", [x, y]); ST.anims[ST.anims.length - 1].back = true; say(tr("mDrop"), "info");
}

/* ---------------------------------------------------------------- typed numbers: "[A] n + [B]" ---- */
function typeDuo(w, key) {   /* the first box takes ONE digit and passes the focus on; the second takes up to two; the next digit after a focus change replaces the box */
  if (key === "back") { if (w.f === 0) w.ta = ""; else w.tb = w.tb.slice(0, -1); w.fresh = false; return; }
  if (!/^\d$/.test(key)) return;
  if (w.f === 0) { w.ta = key; w.f = 1; w.fresh = true; return; }
  w.tb = (w.fresh || w.tb.length >= 2 || w.tb === "0") ? key : w.tb + key; w.fresh = false;
}
function duoWidth(mid, tail) { return 104 + 14 + measure(mid, T.xl) + 14 + 104 + (tail ? 14 + measure(tail, T.xl) : 0); }
function duo(g, x, y, mid, tail, h, ok) {   /* two typed boxes with the fixed text between them: the child's own numbers (data-own); a tap on a box picks it */
  var w = S.w, bwid = 104, off = S.closed, xm = x + bwid + 14, xb = xm + measure(mid, T.xl) + 14, xt = xb + bwid + 14;
  [[0, x, w.ta], [1, xb, w.tb]].forEach(function (b) {
    typedBox(own(g), b[1], y, bwid, h, b[2], { ok: off && ok });
    if (off) return;
    if (w.f === b[0]) el("rect", { x: b[1] - 6, y: y - 6, width: bwid + 12, height: h + 12, rx: 26, fill: "none", stroke: C.accentLight, "stroke-width": 6, "stroke-opacity": 0.4, "pointer-events": "none" }, g);
    var hz = grp(g, { class: "btn" }); el("rect", { x: b[1], y: y - (104 - h) / 2, width: bwid, height: Math.max(h, 104), fill: "transparent" }, hz);
    mkTap(hz, b[0] ? "boxB" : "boxA", b[0] ? "second number" : "first number", A((function (k) { return function () { w.f = k; w.fresh = true; }; })(b[0])), false);
  });
  txt(g, mid, xm, y + h / 2 + T.xl * 0.35, { size: "xl", fill: C.ink });
  if (tail) txt(g, tail, xt, y + h / 2 + T.xl * 0.35, { size: "xl", fill: C.ink });
}
function numPad(g, bw, y, onKey, withSlash, off) {   /* off: dimmed and dead until the child has done what comes first (the ask steps: put the two tiles in the equation) */
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"].concat(withSlash ? ["/"] : []).concat(["back"]), kz = keypadSize(keys.length, keys.length, 104, 104, 8);
  keypad(g, (bw - kz.w) / 2, y, { keys: keys, cols: keys.length, off: S.closed || !!off, onKey: onKey });
}

/* ---------------------------------------------------------------- drawing: the pattern steps ---- */
function chipBox(g, cx, y, wd, h, text, st) {
  st = st || {}; var ep = st.pop ? anim(st.pop, 500) : null, gg = grp(g, ep ? { class: "np-pop", style: ep } : {});
  el("rect", { x: cx - wd / 2, y: y, width: wd, height: h, rx: 16, fill: st.fill || "#fff", stroke: st.stroke || C.hair, "stroke-width": 3, "stroke-dasharray": st.dash || null }, gg);
  txt(gg, text, cx, y + h / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: st.ink || C.ink, maxw: wd - 10 });
}
function putLine(g, x, y, wd, h, lab, body, bodyCol) {   /* "In words: ..." in a cell: one line (32 or 31 units) if it fits, else two lines of 31 spaced 44 apart (the cell is then 100 high) */
  var full = lab + " " + body, sz = [32, 31].filter(function (z) { return measure(full, z) <= wd - 36; })[0], cy = y + h / 2;
  if (sz) {
    txt(g, lab, x + 20, cy + sz * 0.35, { size: "micro", weight: REG, fill: C.inkSoft }).setAttribute("font-size", sz);
    txt(g, body, x + 20 + measure(lab + " ", sz, REG), cy + sz * 0.35, { size: "micro", fill: bodyCol || C.ink }).setAttribute("font-size", sz);
  } else wrapLines(full, wd - 36, 31).slice(0, 2).forEach(function (ln, i, a) { txt(g, ln, x + 20, cy + 11 + (i - (a.length - 1) / 2) * 44, { size: "micro", fill: C.ink }); });
}
function drawPat(g, bw, bh, sd) {
  var r = roundOf(), w = S.w, id = stepId(), pat = w.pat, P = w.P, ru = RULE[pat], Y0 = 40, Y1 = bh - 36, p;
  stickDefs(sd);
  var building = id === "build" && w.cur <= w.last, ex = building ? 1 : 0;   /* while building, the last picture makes room for the snap spots of the next position */
  var hasAct = id === "guess" || id === "build" || id === "symbols", hasRule = id === "pickW" || id === "symbols";
  var ah = id === "build" ? 88 : 104, yA = Y1 - ah, below = hasAct ? yA - 10 : Y1, narrow = bw < 1200, rw = bw - 88, ww = Math.round(rw * 0.5);   /* the tray is only a handle: 88 high, so the figure gets the room */
  var rh = !hasRule ? 0 : id === "symbols" ? 104 : (measure(tr("wordsL") + ": " + tr("wSent", { s: ru.b, d: ru.a }), 31) <= ww - 36 ? 72 : 100);
  var yR = below - rh, yTb = hasRule ? yR - 10 : below, x0 = narrow ? 56 : 184, Wa = bw - 44 - x0, gap = narrow ? 48 : 44, Hp = (yTb - 56 - 16) - (Y0 + 66);
  var maxH = 0; for (p = 1; p <= P + ex; p++) maxH = Math.max(maxH, extOf(pat, p).h);
  var s = Math.min(Hp / (maxH + 0.12), 120);
  function cellW(q, sz) { return Math.max(extOf(pat, q === P ? P + ex : q).w * sz, 104); }
  function total(sz) { var t = (P - 1) * gap, q; for (q = 1; q <= P; q++) t += cellW(q, sz); return t; }
  while (s > 14 && total(s) > Wa) s -= 1;
  var Yt = Y0 + Math.max(0, (yTb - Y0 - (66 + maxH * s + 16 + 56)) / 2), top = Yt + 66, base = top + maxH * s, yT = base + 16;   /* badges + pictures + table sit as one block, centred in the room above the rule box / buttons */
  var cx0 = x0 + (Wa - total(s)) / 2, cells = [], run = cx0, t = stickT(s), pics = s >= 24;
  for (p = 1; p <= P; p++) { var tw = extOf(pat, p).w * s, cw = cellW(p, s), cpx = p === P ? run + Math.max(0, (104 - tw) / 2) : run + (cw - tw) / 2; cells.push({ p: p, x: run, w: cw, px: cpx, tw: tw, cx: cpx + tw / 2 }); run += cw + gap; }
  var cc = cells[Math.min(w.cur, P) - 1] || cells[P - 1];
  LAY = { s: s, base: base, cc: cc, cells: cells, t: t, trayC: [44 + 235, yA + ah / 2], yA: yA, bw: bw, yo: extOf(pat, cc.p + ex).y1 };   /* yo: the lowest line of the figure in the cell being built, room for the snap spots included */
  var fg = grp(g, { "data-fig": 1 });   /* THE FIGURE: the position numbers, the pictures and the table of sticks */
  if (!narrow) {
    txt(fg, tr("posL"), 44, Yt + 40, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 130, sizes: ["micro"] });
    txt(fg, tr("stk"), 44, yT + 38, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 130, sizes: ["micro"] });
  }
  /* the pictures, bottom-aligned on one baseline, each under its position number */
  var hot = -1, help = -1; if (building && ST.drag) hot = nearPool(w, ST.drag.x, ST.drag.y, snapRad());
  if (building && w.help) { var tl = targetsLeft(w); if (tl.length) help = tl[0]; }
  var sl = slotsOf(pat), vals = {}, prov = {};
  cells.forEach(function (c) {
    p = c.p;
    var state = (p < w.cur || w.cur > w.last) ? "solid" : (p === w.cur && building ? "build" : "blank"), known = state !== "blank";
    el("circle", { cx: c.cx, cy: Yt + 28, r: 28, fill: known ? C.accent : "#fff", stroke: known ? "none" : C.hair, "stroke-width": 3 }, fg);
    txt(fg, String(p), c.cx, Yt + 28 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: known ? "#fff" : C.inkSoft });
    if (!pics) return;
    var hh = extOf(pat, p).h * s;
    if (state === "blank") {
      el("rect", { x: c.px - 8, y: base - hh - 8, width: c.tw + 16, height: hh + 16, rx: 14, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "8 8" }, fg);
      txt(fg, "?", c.cx, base - hh / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: "#B8C4D4" });
      return;
    }
    var yo = state === "build" ? LAY.yo : extOf(pat, p).y1;
    function px(q) { return [c.px + q[0] * s, base + (q[1] - yo) * s]; }
    var anims = ST.anims;
    if (state === "build") {   /* the dots a stick can snap to: neutral, they are the same whether or not a spot is right */
      var seen = {}; pool(w).forEach(function (i) { [sl[i].a, sl[i].b].forEach(function (q) { var k = ptKey(q); if (seen[k]) return; seen[k] = 1; var pp = px(q); el("circle", { cx: pp[0], cy: pp[1], r: 7, fill: "#B8C4D4", stroke: "#fff", "stroke-width": 2, "pointer-events": "none" }, fg); }); });
    }
    sl.forEach(function (e, i) {
      var on = state === "solid" ? inNeed(e, p) : (p === w.cur && w.placed.indexOf(i) >= 0);
      if (on) { if (state === "build" && anims.some(function (a) { return a.key === "s" + i && now() - a.t0 < a.dur; })) return; var mine = state === "build" && w.hist.indexOf(i) >= 0; drawStick(mine ? own(fg) : fg, px(e.a), px(e.b), t, mine ? { mine: true } : null); }
      else if (state === "build" && (i === hot || i === help)) drawGhost(fg, px(e.a), px(e.b), t, i === hot);
    });
  });
  /* flying sticks (a placement, or a stick going back to the tray) */
  ST.anims = ST.anims.filter(function (a) { return now() - a.t0 < a.dur + 30; });
  ST.anims.forEach(function (a) {
    var u = ease((now() - a.t0) / a.dur), to, ang = 0;
    if (a.back) to = LAY.trayC; else { var q = slotPx(+a.key.slice(1)), d = subP(q[1], q[0]); to = midP(q[0], q[1]); ang = Math.atan2(d[1], d[0]) / D2R; if (ang > 90) ang -= 180; if (ang <= -90) ang += 180; }
    stickAt(fg, lerpP(a.from, to, u), ang * u, s, t, { lift: u < 0.9, op: a.back ? 1 - u * 0.6 : null });
  });
  /* the table: one row of sticks under the pictures, the change between neighbours between the chips (shown once the words are known, or after a Check) */
  cells.forEach(function (c) {
    p = c.p;
    if (w.rows[p] != null) vals[p] = w.rows[p];
    else if (building && p === w.cur && w.hist.length) { vals[p] = countOf(w); prov[p] = 1; }
  });
  var showD = w.wordsOk || S.closed || w.sealed;
  var A_ = parseInt(w.ta, 10), B_ = parseInt(w.tb, 10);
  cells.forEach(function (c) {
    p = c.p; var v = vals[p], wrongRow = w.sealed && prov[p], stl;
    var isGuess = v == null && p === r.last && r.steps.indexOf("guess") >= 0 && id === "guess";
    if (v == null && !isGuess) { chipBox(fg, c.cx, yT + 2, 104, 52, "?", { dash: "7 7", ink: "#B8C4D4" }); return; }
    if (isGuess) { chipBox(own(fg), c.cx, yT + 2, 104, 52, w.guess || "?", { dash: "7 7", stroke: C.accent, ink: w.guess ? C.accentDark : "#B8C4D4" }); return; }
    var after = w.shown && id === "symbols" ? (A_ * p + B_ === v ? { stroke: C.good, fill: C.goodPale } : { stroke: C.coralDark, fill: "#FCE9E5" }) : null;
    stl = wrongRow ? { stroke: C.coralDark, fill: "#FCE9E5", ink: C.coralDark } : prov[p] ? { dash: "7 7", stroke: C.accent, ink: C.accentDark } : after || { pop: ST.accAt[p] };
    chipBox(prov[p] ? own(fg) : fg, c.cx, yT + 2, 104, 52, String(v), stl);
  });
  cells.forEach(function (c, j) {
    var nx = cells[j + 1]; if (!nx || !showD) return; var a = vals[c.p], b = vals[nx.p]; if (a == null || b == null || (prov[nx.p] && !w.sealed)) return;
    var d = b - a, bad = d !== ru.a;
    txt(fg, (d < 0 ? "−" : "+") + Math.abs(d), (c.cx + 52 + nx.cx - 52) / 2, yT + 2 + 26 + T.label * 0.35, { size: "label", anchor: "middle", fill: bad ? C.coralDark : C.goodDark, maxw: gap - 6, sizes: ["label", "micro"] });
  });
  /* the rule box: in words | in symbols (symbols stay locked until the words are right) */
  if (hasRule) {
    var rx = 44, sw = rw - ww - 12, wk = w.wordsOk || (id === "pickW" && S.closed);
    el("rect", { x: rx, y: yR, width: ww, height: rh, rx: 22, fill: "#fff", stroke: wk ? C.good : C.hair, "stroke-width": 3 }, g);
    putLine(g, rx, yR, ww, rh, tr("wordsL") + ":", wk ? tr("wSent", { s: ru.b, d: ru.a }) : "?", wk ? C.goodDark : C.inkSoft);
    var sx = rx + ww + 12, symOn = id === "symbols" && w.wordsOk;
    el("rect", { x: sx, y: yR, width: sw, height: rh, rx: 22, fill: symOn ? "#fff" : "#F4F1E8", stroke: symOn ? (S.closed ? C.good : C.accent) : C.hair, "stroke-width": 3 }, g);
    if (symOn) {
      var lab = tr("symL") + ":", lw = measure(lab, 32);
      txt(g, lab, sx + 20, yR + rh / 2 + 11, { size: "micro", weight: REG, fill: C.inkSoft }).setAttribute("font-size", 32);
      duo(g, sx + 20 + lw + 14, yR + (rh - 88) / 2, "n +", "", 88, S.results[S.i] !== false && !S.revealed);
    } else { padlock(g, sx + 44, yR + rh / 2 + 4, wk, wk ? C.good : C.inkSoft); txt(g, tr(wk ? "opened" : "locked"), sx + 76, yR + rh / 2 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: sw - 96, sizes: ["micro"] }); }
  }
  /* the action row */
  if (id === "guess") numPad(g, bw, yA, function (key) { w.guess = typeKey(w.guess, key, { max: 3, neg: false, frac: false }); }, false);
  else if (id === "symbols") numPad(g, bw, yA, function (key) { typeDuo(w, key); }, false);
  else if (id === "build") {
    var tx = 44, tw2 = 470, done = w.cur > w.last;
    el("rect", { x: tx, y: yA, width: tw2, height: ah, rx: 22, fill: "#EAF0F7", stroke: "#B8C4D4", "stroke-width": 3 }, g);
    el("rect", { x: tx + 10, y: yA + 10, width: tw2 - 20, height: ah - 20, rx: 16, fill: "#DCE5F0" }, g);
    txt(g, tr("trayL"), tx + 26, yA + ah / 2 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 230, sizes: ["micro"] });
    var pl = Math.min(s, 130), pcx = tx + tw2 - pl / 2 - 36;
    [[-22, 4], [-7, -3], [7, 2], [22, -4]].forEach(function (q) { stickAt(g, [pcx, yA + ah / 2 + q[0] * 0.8], q[1], pl, t); });
    if (ST.drag) stickAt(g, [ST.drag.x, ST.drag.y], 0, s, t, { lift: true });
    if (!done) { var hz = grp(g, { "data-drag": "stick" }); el("rect", { x: tx, y: yA, width: tw2, height: ah, fill: "transparent" }, hz); }   /* the handle goes LAST */
  }
}

/* ---------------------------------------------------------------- drawing: the ask box (put the equation together from two tiles, then solve it) ---- */
function drawAsk(g, bw, bh, sd) {
  var r = roundOf(), w = S.w, id = stepId(), a = askOf(r, id, w), Y0 = 40, Y1 = bh - 36, yA = Y1 - 104, closed = S.closed, N0 = String(a.N0), built = !!(w.eL && w.eR), i;
  var fg = grp(g, { "data-fig": 1 });   /* THE FIGURE: the question, the two tiles, the equation and the box for n */
  var y1 = Y0 + 4, y2 = y1 + 104 + 8, y3 = y2 + 104 + 8, x = 64;
  /* row 1: "Can it use [N] sticks?" with the N tile, and the rule tile at the right */
  var t1 = tr("canUse"), t2 = tr("sticksQ"), w1 = measure(t1, T.prompt), tile = function (key, wd, txtS, xx) {
    var used = w.eL === key || w.eR === key;
    if (used) { el("rect", { x: xx, y: y1, width: wd, height: 104, rx: 26, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "9 9" }, fg); return; }
    var hz = grp(fg, { class: "btn" }); el("rect", { class: "face", x: xx, y: y1, width: wd, height: 104, rx: 26, fill: "url(#gPale)", stroke: C.accent, "stroke-width": 4 }, hz);
    if (!closed && !built) el("rect", { x: xx - 9, y: y1 - 9, width: wd + 18, height: 122, rx: 34, fill: "none", stroke: C.accentLight, "stroke-width": 6, class: "np-halo", "pointer-events": "none" }, fg);   /* the guide (educator 2026-11-24, C17): these two boxes come FIRST - a ring round each until the equation stands; it pulses three times and rests */
    txt(hz, txtS, xx + wd / 2, y1 + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.accentDark, maxw: wd - 30, sizes: ["xl", "prompt"] });
    mkTap(hz, "tile:" + key, key === "N" ? "number of sticks" : "the rule", A(function () { if (!w.eL) w.eL = key; else if (!w.eR) w.eR = key; sfx.pop(); say(stageSay(), "info"); }), closed);
  };
  txt(fg, t1, x, y1 + 52 + T.prompt * 0.35, { size: "prompt", fill: C.ink });
  var nx = x + w1 + 18, nw = Math.max(190, measure(N0, T.xl) + 60), rt = tr("ruleL") + ":", rtw = measure(rt, T.label), rwid = Math.max(260, measure(a.rule, T.xl) + 70), rxx = bw - 44 - rwid;
  tile("N", nw, N0, nx);
  txt(fg, t2, nx + nw + 18, y1 + 52 + T.prompt * 0.35, { size: "prompt", fill: C.ink, maxw: Math.max(200, rxx - rtw - 40 - (nx + nw + 18)), sizes: ["prompt", "label", "micro"] });
  txt(fg, rt, rxx - 14 - rtw, y1 + 52 + T.label * 0.35, { size: "label", weight: REG, fill: C.inkSoft });
  tile("rule", rwid, a.rule, rxx);
  /* row 2: the equation frame:  [ ] = [ ]  - a tap on a tile fills the next empty place, a tap on a filled place takes it back */
  var sw = Math.max(300, nw + 60, rwid + 40), ex0 = x, ex1 = ex0 + sw + 24 + measure("=", T.xl) + 24;
  [[w.eL, ex0], [w.eR, ex1]].forEach(function (sp, k) {
    var key = sp[0], xx = sp[1];
    if (!key) { el("rect", { x: xx, y: y2, width: sw, height: 104, rx: 26, fill: "none", stroke: "#9FB4CC", "stroke-width": 3, "stroke-dasharray": "9 9" }, fg); return; }
    var og = own(fg), hz = grp(og, { class: "btn" }); el("rect", { class: "face", x: xx, y: y2, width: sw, height: 104, rx: 26, fill: "#fff", stroke: closed ? C.good : C.accent, "stroke-width": 4 }, hz);
    txt(hz, key === "N" ? N0 : a.rule, xx + sw / 2, y2 + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink, maxw: sw - 30, sizes: ["xl", "prompt"] });
    mkTap(hz, "slot:" + (k ? "R" : "L"), "equation side", A(function () { if (k === 0) { w.eL = w.eR; w.eR = null; } else w.eR = null; sfx.tick(); say(stageSay(), "info"); }), closed);
  });
  txt(fg, "=", ex0 + sw + 24 + measure("=", T.xl) / 2, y2 + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
  /* row 3: n = [ ] */
  var lw = measure("n =", T.xl), nb = x + lw + 22, op = built || closed ? null : 0.45, ng = grp(fg, op ? { opacity: op } : {});
  txt(ng, "n =", x, y3 + 52 + T.xl * 0.35, { size: "xl", fill: built ? C.ink : C.inkSoft });
  typedBox(own(ng), nb, y3, 300, 104, w.n, { ok: closed && S.results[S.i] !== false && !S.revealed, bad: false });
  if (!closed && built) el("rect", { x: nb - 6, y: y3 - 6, width: 312, height: 116, rx: 26, fill: "none", stroke: C.accentLight, "stroke-width": 6, "stroke-opacity": 0.4, "pointer-events": "none" }, g);
  if (closed) {   /* the verdict, right of the equation: whole -> the position; not whole -> no such position, and where the counts jump over it */
    var vx = ex1 + sw + 40, vw = bw - 44 - vx, ln = [], ly = y2 + 50;
    if (a.whole) ln.push([tr("vInt", { n: qStr(a.sol), N: a.N0 }), C.goodDark, "prompt", 2]);
    else {
      var q = Math.floor((a.N0 - a.ru.b) / a.ru.a);
      ln.push([tr("noPos"), C.coralDark, "prompt", 1], [tr("vSeq", { p1: q, c1: a.ru.a * q + a.ru.b, p2: q + 1, c2: a.ru.a * (q + 1) + a.ru.b }), C.ink, "micro", 2], [tr("note" + w.pat), C.inkSoft, "micro", 2]);
    }
    ln.forEach(function (l) { wrapLines(l[0], vw, T[l[2]]).slice(0, l[3]).forEach(function (s2) { txt(g, s2, vx, ly, { size: l[2], fill: l[1] }); ly += l[2] === "prompt" ? 52 : 40; }); ly += 6; });
  }
  numPad(g, bw, yA, function (key) {
    if (!built) { say(tr("sAsk", { N: N0 }), "info"); return; }
    w.n = typeKey(w.n, key, { max: 7, neg: false, frac: true });
  }, true, !built);
}

/* ---------------------------------------------------------------- drawing: the blobs card ---- */
var BJ = [[1.0, 0.86, 1.08, 0.92, 1.02, 0.9, 1.06, 0.94], [0.92, 1.06, 0.88, 1.04, 0.95, 1.08, 0.9, 1.0], [1.04, 0.92, 1.0, 1.08, 0.86, 1.0, 0.94, 1.06]];
function blobPath(cx, cy, rx, ry, j) {
  var n = j.length, pts = j.map(function (f, i) { var a = i * 2 * Math.PI / n - Math.PI / 2; return [cx + rx * f * Math.cos(a), cy + ry * f * Math.sin(a)]; }), d = "M" + pts[0][0].toFixed(1) + " " + pts[0][1].toFixed(1), i;
  for (i = 0; i < n; i++) {
    var p0 = pts[(i + n - 1) % n], p1 = pts[i], p2 = pts[(i + 1) % n], p3 = pts[(i + 2) % n];
    d += " C" + (p1[0] + (p2[0] - p0[0]) / 6).toFixed(1) + " " + (p1[1] + (p2[1] - p0[1]) / 6).toFixed(1) + " " + (p2[0] - (p3[0] - p1[0]) / 6).toFixed(1) + " " + (p2[1] - (p3[1] - p1[1]) / 6).toFixed(1) + " " + p2[0].toFixed(1) + " " + p2[1].toFixed(1);
  }
  return d + " Z";
}
function drawBlobs(g, bw, bh, sd) {
  var w = S.w, id = stepId(), ru = RULE.B, Y0 = 40, Y1 = bh - 36, yA = Y1 - 104, shown = id === "solve" && S.closed, pick = id === "pickB", i;
  var bgr = el("radialGradient", { id: "blobG", cx: "35%", cy: "28%", r: "80%" }, sd);
  [[0, "#4B5468"], [0.5, "#1D2330"], [1, "#0E1118"]].forEach(function (s) { el("stop", { offset: s[0], "stop-color": s[1] }, bgr); });
  var rx = bw * 0.075, ry = rx * 0.78, ec = pick ? 0 : yA - 12 - 52, cy = pick ? Y0 + 190 : Math.min(Y0 + 140, ec - 62 - ry * 0.95);
  var fg = grp(g, { "data-fig": 1 });   /* THE FIGURE: the three blobs and the dots in view / in all */
  for (i = 0; i < 3; i++) {
    var cx = bw * (0.14 + 0.19 * i), gg = grp(fg, {});
    el("ellipse", { cx: cx + 6, cy: cy + ry * 0.95, rx: rx * 0.9, ry: ry * 0.18, fill: "#1D2330", "fill-opacity": 0.14 }, gg);
    el("path", { d: blobPath(cx, cy, rx, ry, BJ[i]), fill: "url(#blobG)", "fill-opacity": shown ? 0.2 : 1 }, gg);
    if (!shown) txt(gg, "b", cx, cy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: "#fff" });
    else {   /* lifted: the same number of dots is under each blob */
      var n = ru.x, c1 = Math.ceil(n / 2), k = 0, row, col;
      for (row = 0; row < 2; row++) { var m = row === 0 ? c1 : n - c1; for (col = 0; col < m; col++) el("circle", { cx: cx + (col - (m - 1) / 2) * 38, cy: cy + (row - 0.5) * 44, r: 15, fill: C.accentLight, stroke: "#fff", "stroke-width": 3, class: "np-pop", style: "animation-delay:" + (k++ * 60) + "ms" }, gg); }
    }
  }
  var pw = bw * 0.2, px0 = bw * 0.8 - pw / 2, py = Y0 + 56;
  txt(fg, tr("inAll", { t: ru.tot }), px0 + pw / 2, py - 14 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.accentDark, maxw: pw + 120, sizes: ["label", "micro"] });
  el("rect", { x: px0, y: py + 16, width: pw, height: 130, rx: 26, fill: C.accentPale, stroke: C.accentLight, "stroke-width": 3 }, fg);
  for (i = 0; i < ru.b; i++) el("circle", { cx: px0 + pw / 2 + (i % 2 ? 1 : -1) * Math.min(48, pw * 0.2), cy: py + 16 + 36 + (i < 2 ? 0 : 1) * 58, r: 20, fill: C.accentLight, stroke: "#fff", "stroke-width": 3 }, fg);
  txt(fg, tr("inView", { c: ru.b }), px0 + pw / 2, py + 16 + 130 + 38, { size: "micro", anchor: "middle", fill: C.ink, maxw: pw + 120, sizes: ["label", "micro"] });
  if (pick) return;
  if (id === "eq") {
    var wd = duoWidth("b +", "= 25"); duo(g, (bw - wd) / 2, ec - 44, "b +", "= 25", 88, true);
    numPad(g, bw, yA, function (key) { typeDuo(w, key); }, false);
  } else {
    txt(g, ruleStr("B") + " = " + ru.tot, 64, ec + T.xl * 0.35, { size: "xl", fill: C.ink, maxw: 560, sizes: ["xl", "prompt"] });
    var bx = bw * 0.42; txt(g, "b =", bx, ec + T.xl * 0.35, { size: "xl", fill: C.ink });
    typedBox(own(g), bx + measure("b =", T.xl) + 22, ec - 52, 300, 104, w.n, { ok: S.closed && !S.revealed });
    numPad(g, bw, yA, function (key) { w.n = typeKey(w.n, key, { max: 3, neg: false, frac: false }); }, false);
  }
}

/* ---------------------------------------------------------------- the engine ---- */
function bruteN(a, b, N) { var n; for (n = 1; n <= 2000; n++) if (a * n + b === N) return n; return null; }   /* an independent route: try the positions */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    ST.drag = null; ST.anims = []; ST.accAt = {};
    var w = { pat: r.pat, guess: "", n: "", ta: "", tb: "", f: 0, fresh: false, eL: null, eR: null, shown: false, P: r.P || 0, last: r.last || 0, placed: [], hist: [], sealed: false, help: false, rows: {}, cur: 1,
      wordsOk: r.steps.indexOf("pickW") < 0 };
    if (r.pat !== "B") builtUpTo(w, r.given);
    return w;
  },
  task: function (r, id, w) {
    if (id === "guess") return tr("tGuess");
    if (id === "build") return tr("tBuild", { p: Math.min(w.cur, w.last) });
    if (id === "pickW") return tr("tPickW");
    if (id === "symbols") return tr("tSym");
    if (id === "ask1" || id === "ask2") return tr("tAsk", { N: r.asks[id === "ask1" ? 0 : 1] });
    return tr({ pickB: "tPickB", eq: "tEq", solve: "tSolve" }[id]);
  },
  say: function (r, id, w) {
    if (id === "ask1" || id === "ask2") return w.eL && w.eR ? tr("sAsk2") : tr("sAsk", { N: r.asks[id === "ask1" ? 0 : 1] });
    return tr({ guess: "sGuess", build: "sBuild", pickW: "sPickW", symbols: "sSym", pickB: "sPickB", eq: "sEq", solve: "sSolve" }[id]);
  },
  ready: function (r, id, w) {
    if (id === "guess") return w.guess.length > 0;
    if (id === "build") return w.hist.length > 0;
    if (id === "symbols" || id === "eq") return w.ta !== "" && w.tb !== "";
    if (id === "ask1" || id === "ask2") return !!(w.eL && w.eR) && parseQ(w.n) !== null;
    if (id === "solve") return w.n.length > 0;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "guess") return parseInt(w.guess, 10) >= 1 ? null : { k: "g" };
    if (id === "build") {
      if (okBuild(w)) { var p = w.cur; w.rows[p] = countOf(w); ST.accAt[p] = now(); w.cur = p + 1; w.hist = []; w.sealed = false; w.help = false; ST.anims = []; return null; }   /* the chip pops by its own CSS animation (ST.accAt): no redraw loop is needed */
      w.sealed = true; var c = countOf(w); return { p: w.cur, c: c, shape: c === slotCount(w.pat, w.cur) };
    }
    if (id === "symbols") {
      var a = parseInt(w.ta, 10), b = parseInt(w.tb, 10), q; for (q = 1; q <= w.P; q++) { var v = a * q + b; if (w.rows[q] != null && v !== w.rows[q]) { w.shown = true; return { p: q, v: v, c: w.rows[q] }; } } return null;
    }
    if (id === "ask1" || id === "ask2") { var as = askOf(r, id, w), qn = parseQ(w.n); return qEq(qn, as.sol) ? null : { x: qStr(qn), v: qStr(lEval(lf(as.ru.a, as.ru.b), qn)), N: as.N0 }; }
    if (id === "eq") return w.ta === String(RULE.B.a) && w.tb === String(RULE.B.b) ? null : { k: w.ta !== String(RULE.B.a) ? "a" : "c" };
    if (id === "solve") { var q2 = parseQ(w.n); return q2 && qEq(q2, Q(RULE.B.x)) ? null : { x: q2 ? qStr(q2) : "?", v: q2 ? qStr(qAdd(qMul(Q(RULE.B.a), q2), Q(RULE.B.b))) : "?" }; }
    return null;
  },
  reveal: function (r, id, w) {
    var ru = RULE[w.pat];
    if (id === "build") builtUpTo(w, w.last);
    if (id === "symbols") { w.ta = String(ru.a); w.tb = String(ru.b); w.shown = true; }
    if (id === "ask1" || id === "ask2") { var a = askOf(r, id, w); w.eL = "rule"; w.eR = "N"; w.n = qStr(a.sol); }
    if (id === "eq") { w.ta = String(RULE.B.a); w.tb = String(RULE.B.b); }
    if (id === "solve") w.n = String(RULE.B.x);
  },
  pick: function (r, id) {
    if (id === "pickB") return { opts: ["3 × b", "3 + b", "b ÷ 3"], ans: "3 × b" };
    var ru = RULE[r.pat]; return { opts: r.wopts.map(function (o) { return tr("wOpt", { s: o[0], d: o[1] }); }), ans: tr("wOpt", { s: ru.b, d: ru.a }) };
  },
  truth: function (r) {
    if (r.pat === "B") return "3b + 4 = 25, b = 7";
    return ruleStr(r.pat) + (r.asks ? " | " + r.asks.map(function (N) { var s = solveLin(lf(RULE[r.pat].a, RULE[r.pat].b), lf(0, N)).x; return N + ": n = " + qStr(s); }).join("; ") : "");
  },
  secrets: function (r, id, w) {   /* the answer of THIS step, in the forms it could be drawn; a bare digit that is also a given number is not listed */
    var ru = RULE[w.pat], o = [], a;
    if (w.pat === "B") { if (id === "pickB") o.push("3 × b"); if (id === "eq") o.push("3b + 4 = 25", "3b + 4"); if (id === "solve") o.push("b = " + RULE.B.x); return o; }
    if (id === "guess") o.push(String(ru.a * r.last + ru.b));
    if (id === "build" || id === "pickW") o.push(ruleStr(w.pat), tr("wSent", { s: ru.b, d: ru.a }));
    if (id === "symbols") o.push(ruleStr(w.pat));
    if (id === "ask1" || id === "ask2") { a = askOf(r, id, w); o.push("n = " + qStr(a.sol)); if (!qIsInt(a.sol)) o.push(qStr(a.sol)); if (!a.whole) o.push(tr("noPos")); }
    return o;
  },
  selfcheck: function () {   /* every stored answer re-derived by a different route */
    var bad = [], k, p, tbl = { T: [3, 5, 7, 9], S: [6, 9, 12], K: [13, 22, 31] };
    ["T", "S", "K"].forEach(function (pt) {
      var ru = RULE[pt];
      for (p = 1; p <= 8; p++) if (uniqueEdges(pt, p) !== ru.a * p + ru.b) bad.push(pt + " position " + p + ": " + uniqueEdges(pt, p) + " distinct sticks, rule says " + (ru.a * p + ru.b));
      tbl[pt].forEach(function (c, i) { if (slotCount(pt, i + 1) !== c) bad.push(pt + " table position " + (i + 1) + ": " + slotCount(pt, i + 1) + " not " + c); });
    });
    RR.forEach(function (r, i) {
      var ru = RULE[r.pat], tag = "round " + (i + 1) + ": ";
      if (r.pat === "B") { var hits = [], b; for (b = 0; b <= 200; b++) if (ru.a * b + ru.b === ru.tot) hits.push(b); if (hits.length !== 1 || hits[0] !== ru.x) bad.push(tag + "blobs 3b + 4 = 25 brute force gives " + hits.join(",")); return; }
      if (!(r.last <= r.P && r.given <= r.last)) bad.push(tag + "given / last / P do not fit");
      (r.asks || []).forEach(function (N) {
        var sol = solveLin(lf(ru.a, ru.b), lf(0, N)).x, hit = bruteN(ru.a, ru.b, N), whole = qIsInt(sol) && sol.n >= 1;
        if ((hit !== null) !== whole || (hit !== null && hit !== sol.n)) bad.push(tag + N + " sticks: solver n = " + qStr(sol) + ", brute force " + hit);
      });
      if (r.wopts) {
        var fit = r.wopts.filter(function (o) { var q, okAll = true; for (q = 1; q <= r.given; q++) if (o[0] + o[1] * q !== slotCount(r.pat, q)) okAll = false; return okAll; });
        if (fit.length !== 1 || fit[0][0] !== ru.b || fit[0][1] !== ru.a) bad.push(tag + "the word-rule options do not have exactly one right one");
      }
    });
    return bad;
  },
  msg: function (r, id, kind, j) {
    var w = S.w, ru = RULE[r.pat];
    if (id === "guess") return kind === "right" ? tr("rGuess", { g: w.guess }) : kind === "ans" ? tr("aGuess") : tr("mGuess");
    if (id === "build") return kind === "right" ? (w.guess ? tr("rBuildG", { c: w.rows[w.last], g: w.guess }) : tr("rBuild")) : kind === "ans" ? tr("aBuild") : tr(j.shape ? "mShape" : "mBreak", { p: j.p, c: j.c });
    if (id === "pickW") return kind === "right" ? tr("rPickW", { s: ru.b, d: ru.a }) : kind === "ans" ? tr("ansPickW", { s: ru.b, d: ru.a }) : tr("missPickW");
    if (id === "symbols") return kind === "right" ? tr("rSym", { rule: ruleStr(r.pat) }) : kind === "ans" ? tr("ansSym", { rule: ruleStr(r.pat) }) : tr("mSym", { p: j.p, v: j.v, c: j.c });
    if (id === "ask1" || id === "ask2") { var a = askOf(r, id, w); return kind === "right" ? (a.whole ? tr("rAskInt", { n: qStr(a.sol), N: a.N0 }) : tr("rAskNo", { q: qStr(a.sol) })) : kind === "ans" ? tr("ansAsk", { q: qStr(a.sol) }) : tr("mAsk", { x: j.x, v: j.v, N: j.N }); }
    if (id === "pickB") return kind === "right" ? tr("rPickB") : kind === "ans" ? tr("ansPickB") : tr("missPickB");
    if (id === "eq") return kind === "right" ? tr("rEq", { eq: ruleStr("B") + " = 25" }) : kind === "ans" ? tr("ansEq", { eq: ruleStr("B") + " = 25" }) : tr(j.k === "a" ? "mEqA" : "mEqC");
    return kind === "right" ? tr("rSolve", { b: RULE.B.x }) : kind === "ans" ? tr("ansSolve", { b: RULE.B.x }) : tr("mSolve", { x: j.x, v: j.v });
  },
  hints: function (r, id, w) {
    var ru = RULE[r.pat], c;
    if (id === "guess") return [tr("hGu1"), tr("hGu2"), tr("hGu3")];
    if (id === "build") return [tr("hBu1"), tr("hBu2"), tr("hBu3")];
    if (id === "pickW") return [tr("hPw1"), tr("hPw2"), tr("hPw3")];
    if (id === "symbols") return [tr("hSy1"), tr("hSy2"), tr("hSy3")];
    if (id === "ask1" || id === "ask2") { var a = askOf(r, id, w); c = a.N0 - ru.b; return [tr("hAk1", { N: a.N0 }), tr("hAk2", { b: ru.b, c: c }), tr("hAk3", { c: c, a: ru.a })]; }
    if (id === "pickB") return [tr("hPb1"), tr("hPb2"), tr("hPb3")];
    if (id === "eq") return [tr("hEq1"), tr("hEq2"), tr("hEq3")];
    return [tr("hSv1"), tr("hSv2"), tr("hSv3")];
  },
  onHint: function (r, id, w, rung) { if (id === "build" && rung >= 2) w.help = true; },   /* the third hint ghosts ONE stick; the sticks still go on by hand */
  working: function (r) {
    var ru = RULE[r.pat];
    if (r.pat === "B") return [ruleStr("B") + " = " + ru.tot, "3b = " + ru.tot + " − " + ru.b + " = " + (ru.tot - ru.b), "b = " + (ru.tot - ru.b) + " ÷ " + ru.a + " = " + ru.x];
    var out = [tr("wSent", { s: ru.b, d: ru.a }), tr("ruleL") + ": " + ruleStr(r.pat)];
    (r.asks || []).forEach(function (N) { var s = solveLin(lf(ru.a, ru.b), lf(0, N)).x; out.push(ruleStr(r.pat) + " = " + N + "  →  n = " + qStr(s) + (qIsInt(s) ? "" : ": " + tr("noPos"))); });
    return out;
  },
  snap: function (r, w, id) {
    if (w.pat === "B") return { pattern: "blobs", typedA: w.ta, typedC: w.tb, typedB: w.n };
    var rows = {}, k; for (k in w.rows) rows[k] = w.rows[k];
    return { pattern: w.pat, positionBeingBuilt: w.cur <= w.last ? w.cur : null, sticksOnBoard: countOf(w), table: rows, guess: w.guess, typedA: w.ta, typedB: w.tb, equationSides: [w.eL, w.eR], typedN: w.n };
  },
  solve: function (r, id, w) {
    if (id === "guess") w.guess = String(RULE[r.pat].a * r.last + RULE[r.pat].b);
    if (id === "build") { ST.anims = []; w.placed = needIdx(w); w.hist = posIdx(w.pat, w.cur).slice(); w.sealed = false; }   /* the right sticks on, position cur not yet accepted: Check judges it */
    if (id === "symbols") { w.ta = String(RULE[r.pat].a); w.tb = String(RULE[r.pat].b); }
    if (id === "ask1" || id === "ask2") { var a = askOf(r, id, w); w.eL = "rule"; w.eR = "N"; w.n = qStr(a.sol); }
    if (id === "eq") { w.ta = String(RULE.B.a); w.tb = String(RULE.B.b); }
    if (id === "solve") w.n = String(RULE.B.x);
  },
  wrong: function (r, id, w) {
    if (id === "guess") w.guess = "0";
    if (id === "build") { ST.anims = []; var gs = targetsLeft(w); if (gs.length) { w.placed.push(gs[0]); w.hist.push(gs[0]); } }
    if (id === "symbols") { w.ta = String(RULE[r.pat].a + 1); w.tb = String(RULE[r.pat].b); }
    if (id === "ask1" || id === "ask2") { var a2 = askOf(r, id, w); w.eL = "N"; w.eR = "rule"; w.n = a2.whole ? String(a2.sol.n + 1) : "1"; }
    if (id === "eq") { w.ta = String(RULE.B.a + 1); w.tb = String(RULE.B.b); }
    if (id === "solve") w.n = "5";
  },
  onStep: function (r, id, w) {
    w.n = ""; w.ta = ""; w.tb = ""; w.f = 0; w.fresh = false; w.eL = null; w.eR = null; w.shown = false;
    if (id === "symbols") w.wordsOk = true;
  },
  introArt: function (g, x, y, w, h) { stickDefs(defs); var s = h * 0.6, cx = x + w / 2 - s, cy = y + h / 2 + s * 0.3; for (var i = 0; i < 4; i++) drawStick(g, [cx + i * s / 2, cy - (i % 2 ? HG * s : 0)], [cx + (i + 1) * s / 2, cy - (i % 2 ? 0 : HG * s)], 10); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (id !== "build" || w.cur > w.last || !LAY) return;
    if (kind === "down" && name === "stick") ST.drag = { x: x, y: y };
    else if (kind === "move" && ST.drag) { ST.drag.x = x; ST.drag.y = y; }
    else if (kind === "up" || kind === "cancel") {
      var d = ST.drag; ST.drag = null;
      if (kind === "up" && name === "stick" && d) { if (moved) dropAt(w, x, y); else say(tr("sBuild"), "info"); }   /* a tap on the tray puts nothing on the board: sticks go on by a drag */
      else if (kind === "up" && !moved && name === "") tapBoard(w, x, y);
    }
  },
  draw: function (g, bw, bh, sd) {
    var w = S.w, id = stepId();
    if (w.pat === "B") drawBlobs(g, bw, bh, sd); else if (id === "ask1" || id === "ask2") drawAsk(g, bw, bh, sd); else drawPat(g, bw, bh, sd);
  },
  geo: function () {   /* for the check scripts only: where the snap spots are, so a real drag can aim at them */
    var w = S.w; if (!LAY || w.pat === "B" || stepId() !== "build") return null;
    var tg = targetsLeft(w), spot = function (i) { var q = slotPx(i); return { i: i, mid: midP(q[0], q[1]), ends: q }; };
    return { tray: LAY.trayC, s: LAY.s, cur: w.cur, last: w.last, count: countOf(w), sealed: w.sealed,
      targets: w.cur <= w.last ? tg.map(spot) : [], decoys: w.cur <= w.last ? pool(w).filter(function (i) { return tg.indexOf(i) < 0; }).map(spot) : [],
      mine: w.hist.map(function (i) { var o = spot(i); o.target = posIdx(w.pat, w.cur).indexOf(i) >= 0; return o; }) };
  },
  pillKeys: { sGuess: 0, sBuild: 0, sPickW: 0, sSym: 0, sAsk: { N: 200 }, sAsk2: 0, sPickB: 0, sEq: 0, sSolve: 0, rGuess: { g: 999 }, mGuess: 0, aGuess: 0, mDrop: 0, mBreak: { p: 5, c: 15 }, mShape: { c: 15 },
    rBuild: 0, rBuildG: { c: 11, g: 999 }, aBuild: 0, rPickW: { s: 13, d: 4 }, missPickW: 0, ansPickW: { s: 13, d: 4 }, rSym: { rule: "9n + 4" }, mSym: { p: 4, v: 40, c: 58 }, ansSym: { rule: "9n + 4" },
    rAskInt: { n: 49, N: 150 }, rAskNo: { q: "146/9" }, mAsk: { x: "9999999", v: "90000003", N: 150 }, ansAsk: { q: "146/9" }, rPickB: 0, missPickB: 0, ansPickB: 0, rEq: { eq: "3b + 4 = 25" }, mEqA: 0, mEqC: 0, ansEq: { eq: "3b + 4 = 25" },
    rSolve: { b: 7 }, mSolve: { x: 999, v: 3001 }, ansSolve: { b: 7 }, hGu1: 0, hGu2: 0, hGu3: 0, hBu1: 0, hBu2: 0, hBu3: 0, hPw1: 0, hPw2: 0, hPw3: 0, hSy1: 0, hSy2: 0, hSy3: 0,
    hAk1: { N: 150 }, hAk2: { b: 4, c: 146 }, hAk3: { c: 146, a: 9 }, hPb1: 0, hPb2: 0, hPb3: 0, hEq1: 0, hEq2: 0, hEq3: 0, hSv1: 0, hSv2: 0, hSv3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "stick_rule_builder" });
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
