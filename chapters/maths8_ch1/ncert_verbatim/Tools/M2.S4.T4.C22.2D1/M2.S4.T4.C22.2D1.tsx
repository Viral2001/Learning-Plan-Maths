// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch1_viral_newtools/class8_ch1_square_builder.html ("Square Builder", M2.S4.T4.C22.2D1; the HTML's own id was class8_ch1_square_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S4.T4.C22.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Square Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Square Builder"></svg>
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
/* Square Builder · M2.S4.T4.C22.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 1 A Square and A Cube.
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
var TOOL_ID = "M2.S4.T4.C22.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Square Builder
// KEY: square_builder
// PICS: hero_square

/* NCERT Ganita Prakash Grade 8 ch 1, section 1.1-1.2: a square of side n holds n x n unit tiles.
   Learning object: the squared paper. Predict, fill row by row, step the side up (the L-shaped border), find a side from a count,
   see that a count between two squares is no square, test a rule at n = 2, 5, 9, then use it past the 12-tile-side drawing limit (side 25).
   Nothing that gives a step's answer is drawn or said before the child answers it (educator feedback 2026-11-23). */
Object.assign(STR, {
  title: ["Square Builder", "वर्ग बनाओ", "ચોરસ બનાવો"],
  blurb: ["Build a square of tiles. Count it. Find the rule.", "टाइलों से वर्ग बनाओ। गिनो। नियम खोजो।", "ટાઇલોથી ચોરસ બનાવો. ગણો. નિયમ શોધો."],
  finishTitle: ["Squares built tile by tile", "टाइल-टाइल जोड़कर बने वर्ग", "ટાઇલ-ટાઇલ જોડીને બનેલા ચોરસ"],
  /* tasks (the card) */
  tPredict: ["How many tiles fill a square of side {n}? Type your guess.", "भुजा {n} वाले वर्ग में कितनी टाइलें आएँगी? अनुमान लिखो।", "{n} બાજુવાળા ચોરસમાં કેટલી ટાઇલ આવશે? અંદાજ લખો."],
  tBuild: ["Fill the square. Then drag its corner to side {m}.", "वर्ग भरो। फिर कोना भुजा {m} तक खींचो।", "ચોરસ ભરો. પછી ખૂણો બાજુ {m} સુધી ખેંચો."],
  tAdd: ["The side went from {n} to {m}. How many tiles were added?", "भुजा {n} से {m} हुई। कितनी टाइलें जुड़ीं?", "બાજુ {n} થી {m} થઈ. કેટલી ટાઇલ ઉમેરાઈ?"],
  tSet: ["Make a square of side {t}. Drag the purple corner.", "भुजा {t} का वर्ग बनाओ। बैंगनी कोना खींचो।", "{t} બાજુનો ચોરસ બનાવો. જાંબલી ખૂણો ખેંચો."],
  tCount: ["This square has side {n}. How many tiles does it hold?", "इस वर्ग की भुजा {n} है। इसमें कितनी टाइलें हैं?", "આ ચોરસની બાજુ {n} છે. તેમાં કેટલી ટાઇલ છે?"],
  tGrow: ["Drag the corner from side {n} to {m}. Watch the border.", "कोने को भुजा {n} से {m} तक खींचो। किनारी देखो।", "ખૂણાને બાજુ {n} થી {m} સુધી ખેંચો. કિનારી જુઓ."],
  tGrowQ: ["Side {n} to side {m}. By how many does the tile count go up?", "भुजा {n} से {m}। टाइलों की संख्या कितनी बढ़ी?", "બાજુ {n} થી {m}. ટાઇલની સંખ્યા કેટલી વધી?"],
  tFind: ["A square holds {c} tiles. Find its side and type it.", "एक वर्ग में {c} टाइलें हैं। उसकी भुजा लिखो।", "એક ચોરસમાં {c} ટાઇલ છે. તેની બાજુ લખો."],
  tBracket: ["Can {c} tiles make a square? Try side {a}, then side {b}.", "क्या {c} टाइलों से वर्ग बनेगा? भुजा {a}, फिर {b} आज़माओ।", "શું {c} ટાઇલથી ચોરસ બને? બાજુ {a}, પછી {b} અજમાવો."],
  tSq: ["Can {c} tiles make a square with none left over?", "क्या {c} टाइलों से बिना बचे वर्ग बन सकता है?", "શું {c} ટાઇલથી કંઈ બચ્યા વગર ચોરસ બને?"],
  tRule: ["Pick a rule for the tiles in a square of side n. Then test it.", "भुजा n वाले वर्ग की टाइलों का नियम चुनो। फिर जाँचो।", "n બાજુવાળા ચોરસની ટાઇલનો નિયમ પસંદ કરો. પછી ચકાસો."],
  tBig: ["Side {n} is too big to draw. How many tiles? Use the rule.", "भुजा {n} बहुत बड़ी है। कितनी टाइलें? नियम लगाओ।", "{n} બાજુ બહુ મોટી છે. કેટલી ટાઇલ? નિયમ વાપરો."],
  /* the pill when a step opens */
  sPredict: ["Some say 7 squared is 14. Your guess?", "कुछ कहते हैं 7 का वर्ग 14 है। आपका अनुमान?", "કેટલાક કહે છે 7 નો વર્ગ 14 છે. તમારો અંદાજ?"],
  sBuild: ["Press Fill. Watch the rows come in.", "भरो दबाओ। पंक्तियाँ भरते देखो।", "ભરો દબાવો. હરોળો ભરાતી જુઓ."],
  sSet: ["Move the corner to side {t}.", "कोने को भुजा {t} पर ले जाओ।", "ખૂણાને બાજુ {t} પર લઈ જાઓ."],
  sCount: ["Count the rows and the tiles in a row.", "पंक्तियाँ और एक पंक्ति की टाइलें गिनो।", "હરોળ અને એક હરોળની ટાઇલ ગણો."],
  sGrow: ["Drag the corner out by one tile.", "कोने को एक टाइल बाहर खींचो।", "ખૂણાને એક ટાઇલ બહાર ખેંચો."],
  sPick: ["Look at the squares. Pick an answer.", "वर्गों को देखो। उत्तर चुनो।", "ચોરસ જુઓ. જવાબ પસંદ કરો."],
  sFind: ["Try sides until the tiles read {c}.", "भुजा बदलो जब तक टाइलें {c} न हों।", "ટાઇલ {c} થાય ત્યાં સુધી બાજુ બદલો."],
  sBracket: ["Try side {a} and side {b}.", "भुजा {a} और भुजा {b} आज़माओ।", "બાજુ {a} અને બાજુ {b} અજમાવો."],
  sRule: ["Pick a rule and press Test.", "नियम चुनो और जाँचो दबाओ।", "નિયમ પસંદ કરો અને ચકાસો દબાવો."],
  sBig: ["Use your rule for side {n}.", "भुजा {n} पर अपना नियम लगाओ।", "બાજુ {n} પર તમારો નિયમ લગાવો."],
  /* live notes */
  mFilled: ["{c} tiles: {n} rows of {n}.", "{c} टाइलें: {n} पंक्तियाँ, हर में {n}।", "{c} ટાઇલ: {n} હરોળ, દરેકમાં {n}."],
  mTwoRows: ["{g} fills only {r} of {n} rows.", "{g} केवल {n} में से {r} पंक्तियाँ भरते हैं।", "{g} માત્ર {n} માંથી {r} હરોળ ભરે છે."],
  mGrown: ["The new border lights in 3 pieces.", "नई किनारी 3 हिस्सों में जगमगाई।", "નવી કિનારી 3 ભાગમાં ચમકી."],
  /* right */
  rPredict: ["Guess locked. Now fill the square.", "अनुमान पक्का। अब वर्ग भरो।", "અંદાજ નક્કી. હવે ચોરસ ભરો."],
  rAdd: ["Yes! {x} + {x} + 1 = {a} more tiles.", "सही! {x} + {x} + 1 = {a} टाइलें और।", "સાચું! {x} + {x} + 1 = {a} ટાઇલ વધુ."],
  rSet: ["Side {t}. Now count the tiles.", "भुजा {t} है। अब टाइलें गिनो।", "બાજુ {t} છે. હવે ટાઇલ ગણો."],
  rCount: ["Right! {n} rows of {n} is {c}.", "सही! {n} पंक्तियाँ, हर में {n}: {c}।", "સાચું! {n} હરોળ, દરેકમાં {n}: {c}."],
  rGrow: ["Good. Now count the lit tiles.", "ठीक है। अब जगमगाती टाइलें गिनो।", "સરસ. હવે ચમકતી ટાઇલ ગણો."],
  rGrowQ: ["Right! It goes up by {a}, not by 1.", "सही! यह {a} बढ़ती है, 1 नहीं।", "સાચું! તે {a} વધે છે, 1 નહીં."],
  rFind: ["Yes! Side {n} holds {c} tiles.", "हाँ! भुजा {n} में {c} टाइलें हैं।", "હા! બાજુ {n} માં {c} ટાઇલ છે."],
  rBracket: ["Good. You tried both sides.", "बढ़िया। दोनों भुजाएँ आज़मा लीं।", "સરસ. બંને બાજુ અજમાવી લીધી."],
  rSq: ["Right! {c} is between {a} and {b}.", "सही! {c}, {a} और {b} के बीच है।", "સાચું! {c}, {a} અને {b} ની વચ્ચે છે."],
  rRule: ["That rule works for every side!", "यह नियम हर भुजा के लिए सही है!", "આ નિયમ દરેક બાજુ માટે સાચો છે!"],
  rBig: ["Right! {n} × {n} = {c} tiles.", "सही! {n} × {n} = {c} टाइलें।", "સાચું! {n} × {n} = {c} ટાઇલ."],
  /* miss */
  mCount: ["Not {a}. Rows × tiles in a row.", "{a} नहीं। पंक्तियाँ × एक पंक्ति की टाइलें।", "{a} નથી. હરોળ × એક હરોળની ટાઇલ."],
  mPick: ["Look at the squares again.", "वर्गों को फिर देखो।", "ચોરસને ફરી જુઓ."],
  mFind: ["Side {a} holds {s}, not {c}.", "भुजा {a} में {s} टाइलें हैं, {c} नहीं।", "બાજુ {a} માં {s} ટાઇલ છે, {c} નહીં."],
  mRule: ["{r} gives {y} at n = {n}, not {z}.", "{r} से n = {n} पर {y} मिला, {z} नहीं।", "{r} થી n = {n} પર {y} મળ્યું, {z} નહીં."],
  mBig: ["Not {a}. Use the rule from before.", "{a} नहीं। पहले वाला नियम लगाओ।", "{a} નથી. પહેલાંનો નિયમ વાપરો."],
  /* answer shown */
  aCount: ["The answer is {c}: {n} rows of {n}.", "उत्तर {c} है: {n} पंक्तियाँ, हर में {n}।", "જવાબ {c} છે: {n} હરોળ, દરેકમાં {n}."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  aFind: ["The side is {n}: {n} × {n} = {c}.", "भुजा {n} है: {n} × {n} = {c}।", "બાજુ {n} છે: {n} × {n} = {c}."],
  aRule: ["n × n works for every side.", "n × n हर भुजा पर सही है।", "n × n દરેક બાજુએ સાચું છે."],
  aBig: ["{n} × {n} = {c} tiles.", "{n} × {n} = {c} टाइलें।", "{n} × {n} = {c} ટાઇલ."],
  /* hints (3 rungs) */
  hPr1: ["How many tiles are in one row?", "एक पंक्ति में कितनी टाइलें हैं?", "એક હરોળમાં કેટલી ટાઇલ છે?"],
  hPr2: ["How many rows are there?", "कितनी पंक्तियाँ हैं?", "કેટલી હરોળ છે?"],
  hPr3: ["Multiply the rows by the tiles in a row.", "पंक्तियाँ × एक पंक्ति की टाइलें निकालो।", "હરોળને એક હરોળની ટાઇલથી ગુણો."],
  hBu1: ["Press Fill. Watch one row at a time.", "भरो दबाओ। एक-एक पंक्ति देखो।", "ભરો દબાવો. એક-એક હરોળ જુઓ."],
  hBu2: ["Compare your guess with the true count.", "अपने अनुमान को सही संख्या से मिलाओ।", "તમારા અંદાજને સાચી સંખ્યા સાથે સરખાવો."],
  hBu3: ["Now drag the corner out by one tile.", "अब कोने को एक टाइल बाहर खींचो।", "હવે ખૂણાને એક ટાઇલ બહાર ખેંચો."],
  hAd1: ["Look at the lit border on the paper.", "कागज़ पर जगमगाती किनारी देखो।", "કાગળ પર ચમકતી કિનારી જુઓ."],
  hAd2: ["Count the three pieces of the border.", "किनारी के तीन हिस्से गिनो।", "કિનારીના ત્રણ ભાગ ગણો."],
  hAd3: ["Two arms of the same length and one corner.", "बराबर लंबाई की दो पट्टियाँ और एक कोना।", "સરખી લંબાઈની બે પટ્ટી અને એક ખૂણો."],
  hSe1: ["Drag the purple corner of the square.", "वर्ग के बैंगनी कोने को खींचो।", "ચોરસના જાંબલી ખૂણાને ખેંચો."],
  hSe2: ["Or tap a tile to make it the corner.", "या किसी टाइल को छूकर उसे कोना बनाओ।", "અથવા કોઈ ટાઇલને અડીને તેને ખૂણો બનાવો."],
  hSe3: ["Stop when the side reads {t}.", "जब भुजा {t} दिखे तब रुको।", "બાજુ {t} દેખાય ત્યારે અટકો."],
  hCo1: ["How many tiles are in the top row?", "सबसे ऊपर की पंक्ति में कितनी टाइलें हैं?", "સૌથી ઉપરની હરોળમાં કેટલી ટાઇલ છે?"],
  hCo2: ["How many rows are stacked?", "कितनी पंक्तियाँ एक के नीचे एक हैं?", "કેટલી હરોળ એક નીચે એક છે?"],
  hCo3: ["Tiles in a row × rows. Type it.", "एक पंक्ति की टाइलें × पंक्तियाँ। लिखो।", "એક હરોળની ટાઇલ × હરોળ. લખો."],
  hGr1: ["Drag the corner out. The side grows by 1.", "कोना बाहर खींचो। भुजा 1 बढ़ती है।", "ખૂણો બહાર ખેંચો. બાજુ 1 વધે છે."],
  hGr2: ["Look at the border that lights up.", "जो किनारी जगमगाती है उसे देखो।", "જે કિનારી ચમકે છે તેને જુઓ."],
  hGr3: ["It has two arms and one corner tile.", "इसमें दो पट्टियाँ और एक कोने की टाइल है।", "તેમાં બે પટ્ટી અને એક ખૂણાની ટાઇલ છે."],
  hGq1: ["Count the tiles of the lit border.", "जगमगाती किनारी की टाइलें गिनो।", "ચમકતી કિનારીની ટાઇલ ગણો."],
  hGq2: ["Each arm has as many tiles as the old side.", "हर पट्टी में पुरानी भुजा जितनी टाइलें हैं।", "દરેક પટ્ટીમાં જૂની બાજુ જેટલી ટાઇલ છે."],
  hGq3: ["Two arms of {o} and one corner tile.", "{o} की दो पट्टियाँ और एक कोने की टाइल।", "{o} ની બે પટ્ટી અને એક ખૂણાની ટાઇલ."],
  hFi1: ["Try different sides. Watch the tiles.", "अलग-अलग भुजाएँ आज़माओ। टाइलें देखो।", "જુદી-જુદી બાજુ અજમાવો. ટાઇલ જુઓ."],
  hFi2: ["Squares grow fast. Try bigger sides.", "वर्ग तेज़ी से बढ़ते हैं। बड़ी भुजाएँ आज़माओ।", "ચોરસ ઝડપથી વધે છે. મોટી બાજુ અજમાવો."],
  hFi3: ["Stop when the tiles read {c}.", "जब टाइलें {c} दिखें तब रुको।", "ટાઇલ {c} દેખાય ત્યારે અટકો."],
  hBr1: ["Try side {a} and side {b}.", "भुजा {a} और भुजा {b} आज़माओ।", "બાજુ {a} અને બાજુ {b} અજમાવો."],
  hBr2: ["Does {c} land exactly on one of them?", "क्या {c} ठीक इनमें से किसी पर आता है?", "શું {c} બરાબર આમાંથી કોઈ પર આવે છે?"],
  hBr3: ["Put the corner on side {a}, then on {b}.", "कोना भुजा {a} पर, फिर {b} पर रखो।", "ખૂણો બાજુ {a} પર, પછી {b} પર મૂકો."],
  hSq1: ["Is {c} one of the counts you saw?", "क्या {c} उन संख्याओं में से एक है?", "શું {c} તમે જોયેલી સંખ્યાઓમાંની એક છે?"],
  hSq2: ["A square needs a count a side can make.", "वर्ग के लिए ऐसी संख्या चाहिए जो भुजा से बने।", "ચોરસ માટે બાજુથી બનતી સંખ્યા જોઈએ."],
  hSq3: ["Is there a whole side between {a} and {b}?", "क्या {a} और {b} के बीच कोई पूरी भुजा है?", "શું {a} અને {b} વચ્ચે કોઈ પૂરી બાજુ છે?"],
  hRu1: ["Pick a rule, then press Test.", "नियम चुनो, फिर जाँचो दबाओ।", "નિયમ પસંદ કરો, પછી ચકાસો દબાવો."],
  hRu2: ["A rule must work for every side.", "नियम हर भुजा के लिए चलना चाहिए।", "નિયમ દરેક બાજુ માટે ચાલવો જોઈએ."],
  hRu3: ["Tiles = tiles in a row × rows.", "टाइलें = एक पंक्ति की टाइलें × पंक्तियाँ।", "ટાઇલ = એક હરોળની ટાઇલ × હરોળ."],
  hBg1: ["There are no tiles to count here.", "यहाँ गिनने के लिए टाइलें नहीं हैं।", "અહીં ગણવા માટે ટાઇલ નથી."],
  hBg2: ["Use the rule that passed the test.", "जो नियम जाँच में सही निकला उसे लगाओ।", "ચકાસણીમાં સાચો નિયમ વાપરો."],
  hBg3: ["Side {n}: {n} rows of {n} tiles.", "भुजा {n}: {n} पंक्तियाँ, हर में {n} टाइलें।", "બાજુ {n}: {n} હરોળ, દરેકમાં {n} ટાઇલ."],
  /* working */
  wSq: ["A square of side n is n rows of n tiles.", "भुजा n वाला वर्ग n पंक्तियों का है, हर में n टाइलें।", "n બાજુવાળો ચોરસ n હરોળનો છે, દરેકમાં n ટાઇલ."],
  wMul: ["So it holds n × n tiles, written n².", "इसलिए इसमें n × n टाइलें हैं, जिसे n² लिखते हैं।", "તેથી તેમાં n × n ટાઇલ છે, જેને n² લખાય છે."],
  wGrow: ["Side n to n + 1 adds 2n + 1 tiles.", "भुजा n से n + 1 होने पर 2n + 1 टाइलें जुड़ती हैं।", "બાજુ n થી n + 1 થતાં 2n + 1 ટાઇલ ઉમેરાય છે."],
  wFind: ["{s} × {s} = {c}, so the side is {s}.", "{s} × {s} = {c}, इसलिए भुजा {s} है।", "{s} × {s} = {c}, તેથી બાજુ {s} છે."],
  wBetween: ["A count between two squares is no square.", "दो वर्गों के बीच की संख्या वर्ग नहीं होती।", "બે ચોરસની વચ્ચેની સંખ્યા ચોરસ નથી."],
  wRule: ["A rule must work for every side, not one.", "नियम हर भुजा पर चलना चाहिए, एक पर नहीं।", "નિયમ દરેક બાજુ પર ચાલવો જોઈએ, એક પર નહીં."],
  /* labels on the board */
  gSide: ["Side", "भुजा", "બાજુ"],
  gTiles: ["Tiles: {v}", "टाइलें: {v}", "ટાઇલ: {v}"],
  gGuessIs: ["My guess: {v}", "मेरा अनुमान: {v}", "મારો અંદાજ: {v}"],
  gSideIs: ["Side: {v}", "भुजा: {v}", "બાજુ: {v}"],
  gRows: ["Rows: {k} of {n}", "पंक्तियाँ: {n} में से {k}", "હરોળ: {n} માંથી {k}"],
  gTarget: ["Make side {t}", "भुजा {t} बनाओ", "બાજુ {t} બનાવો"],
  gTargetC: ["Target: {c} tiles", "लक्ष्य: {c} टाइलें", "લક્ષ્ય: {c} ટાઇલ"],
  gBefore: ["Side {o}: {c} tiles", "भुजा {o}: {c} टाइलें", "બાજુ {o}: {c} ટાઇલ"],
  gFromTo: ["Side {a} to {b}", "भुजा {a} से {b}", "બાજુ {a} થી {b}"],
  gSetNote: ["Every row holds as many tiles as the side.", "हर पंक्ति में भुजा जितनी टाइलें होती हैं।", "દરેક હરોળમાં બાજુ જેટલી ટાઇલ હોય છે."],
  gLitNote: ["Count the lit tiles of the border.", "किनारी की जगमगाती टाइलें गिनो।", "કિનારીની ચમકતી ટાઇલ ગણો."],
  gTry: ["Move the corner to side {a}, then {b}.", "कोने को भुजा {a}, फिर {b} पर ले जाओ।", "ખૂણાને બાજુ {a}, પછી {b} પર લઈ જાઓ."],
  gNotDrawn: ["Tiles not drawn", "टाइलें नहीं दिखाई", "ટાઇલ દોરી નથી"],
  gGuess: ["Guess", "अनुमान", "અંદાજ"], gTrue: ["Count", "गिनती", "ગણતરી"], gGap: ["Off by", "अंतर", "તફાવત"], gExact: ["Exactly right!", "बिल्कुल सही!", "બરાબર સાચું!"],
  gRule: ["Rule", "नियम", "નિયમ"], gTilesW: ["Tiles", "टाइलें", "ટાઇલ"],
  fill: ["Fill", "भरो", "ભરો"], clear: ["Clear", "हटाओ", "હટાવો"], test: ["Test my rule", "मेरा नियम जाँचो", "મારો નિયમ ચકાસો"],
  oNot: ["Not a perfect square", "पूर्ण वर्ग नहीं", "પૂર્ણ વર્ગ નથી"], oSideN: ["Side {n}", "भुजा {n}", "બાજુ {n}"]
});

var RR = [
  { n0: 7, steps: ["predict", "build", "pickAdd"] },
  { n0: 4, T: 11, steps: ["set", "count"] },
  { n0: 6, steps: ["grow", "pickGrow"] },
  { n0: 4, C: 100, steps: ["find"] },
  { n0: 8, C: 90, lo: 9, steps: ["bracket", "pickSq"] },
  { n0: 5, big: 25, steps: ["rule", "big"] }
];
var GG = { k: 36, sx: 44, sy: 44, s: 432, px: 580, pw: 848, bw: 1472, bh: 572 };
var ROW_MS = 260, PIECE_MS = 380, RULES = ["n + n", "n × 5", "n × n", "n²"], RULE_AT = [2, 5, 9], KEYS = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "del"];

function sqr(n) { return n * n; }
function lastOf(r) { return r.steps[r.steps.length - 1]; }
function rootOf(r) { return Math.round(Math.sqrt(r.C)); }
function ruleVal(i, n) { return i === 0 ? n + n : i === 1 ? n * 5 : n * n; }
function ruleFail(i) { for (var q = 0; q < RULE_AT.length; q++) if (ruleVal(i, RULE_AT[q]) !== sqr(RULE_AT[q])) return RULE_AT[q]; return 0; }
function typedVal(w) { return w.typed === "" ? -1 : parseInt(w.typed, 10); }
function growing(id, w) { return (id === "build" && w.filled && !w.grown) || (id === "grow" && !w.grown); }   /* the corner is dragged out by one tile: that drag IS the grow */
function canDrag(id) { return id === "set" || id === "find" || id === "bracket" || growing(id, S.w); }
function filledRows(w) { if (w.filled) return w.n; if (!w.fillT0) return 0; return Math.min(w.n, Math.floor((now() - w.fillT0) / ROW_MS)); }
function rowsShown(w, id) { if (id === "predict") return 0; if (id === "build" && !w.grown) return filledRows(w); return w.grown ? w.n - 1 : w.n; }
function tickFill(w, r) {
  if (!w.fillT0 || w.filled || now() - w.fillT0 < w.n * ROW_MS) return;
  w.filled = true; w.fillT0 = 0; sfx.ok();
  var g = w.guess, n = w.n;
  say(g != null && g < sqr(n) && g % n === 0 ? tr("mTwoRows", { g: g, r: g / n, n: n }) : tr("mFilled", { c: sqr(n), n: n }), "info");
}
function startFill() { var w = S.w; if (w.filled || w.fillT0 || w.grown) return; w.fillT0 = now(); tween(w.n * ROW_MS + 80); sfx.fold(); }
function clearFill() { var w = S.w; if (w.grown) return; w.filled = false; w.fillT0 = 0; sfx.tick(); }
function doGrow() {
  var w = S.w; if (w.grown || w.n >= 12) return;
  w.grown = true; w.growT0 = now(); w.n++; sfx.pop(); tween(3 * PIECE_MS + 100); say(tr("mGrown"), "info");
}
function setSide(n) {
  var w = S.w, id = stepId(); n = clampN(n, 1, 12); if (n === w.n) return;
  if (growing(id, w)) { if (n === w.n + 1) doGrow(); return; }
  w.n = n; sfx.tick();
  if ((id === "find" || id === "bracket") && w.known.indexOf(n) < 0) w.known.push(n);
}
function typeKey(k) {
  var w = S.w; if (S.closed) return;
  if (k === "del") { w.typed = w.typed.slice(0, -1); sfx.tick(); return; }
  if (w.typed.length >= 3 || (w.typed === "" && k === "0")) return;
  w.typed += k; sfx.tick();
}
function sideAt(x, y) { return clampN(Math.round(((x - GG.sx) + (y - GG.sy)) / (2 * GG.k)), 1, 12); }
function cellAt(x, y) { return clampN(Math.max(Math.ceil((x - GG.sx) / GG.k), Math.ceil((y - GG.sy) / GG.k)), 1, 12); }
function setRule(i) { var w = S.w; if (S.closed) return; w.rule = i; w.test = null; sfx.tick(); }
function testRule() { var w = S.w; if (w.rule == null || S.closed) return; w.test = { rule: w.rule, fresh: true }; sfx.pop(); }

/* ---- drawing ---- */
function drawSheet(g, r, w, id) {
  var k = GG.k, sx = GG.sx, sy = GG.sy, s = GG.s, n = w.n, i, j, d = "", rows = rowsShown(w, id);
  el("rect", { x: sx + 5, y: sy + 8, width: s, height: s, rx: 10, fill: "#1D2330", "fill-opacity": 0.12 }, g);
  el("rect", { x: sx, y: sy, width: s, height: s, rx: 10, fill: "#fff", stroke: "#CFC8B4", "stroke-width": 3 }, g);
  for (i = 1; i < 12; i++) d += "M" + (sx + i * k) + " " + sy + "v" + s + "M" + sx + " " + (sy + i * k) + "h" + s;
  el("path", { d: d, fill: "none", stroke: "#E4DECE", "stroke-width": 2 }, g);
  if (n > 12) {   /* past the drawing limit: a labelled outline, no tiles */
    el("rect", { x: sx + 14, y: sy + 14, width: s - 28, height: s - 28, rx: 8, fill: "#EEF0FF", stroke: C.purple, "stroke-width": 6, "stroke-dasharray": "18 12" }, g);
    chip(g, sx + s / 2, sy + 52, String(n), { size: "label", minw: 84 });
    chip(g, sx + 62, sy + s / 2 - 70, String(n), { size: "label", minw: 84 });
    txt(g, tr("gNotDrawn"), sx + s / 2, sy + s / 2 + 14, { size: "label", anchor: "middle", fill: C.inkSoft, maxw: s - 60, sizes: ["label", "micro"] });
    return;
  }
  var base = w.grown ? n - 1 : n;
  for (i = 0; i < rows; i++) for (j = 0; j < base; j++)
    el("rect", { x: sx + j * k + 2, y: sy + i * k + 2, width: k - 4, height: k - 4, rx: 4, fill: "#9DC1E8", stroke: C.accent, "stroke-width": 2 }, g);
  /* the guess, outlined over the tiles it would cover (a whole row at a time, then a partial row) */
  var gs = w.guess;
  if (gs != null && !w.grown && rows >= n && gs <= sqr(n) && (id === "build" || id === "pickAdd")) {
    var fr = Math.floor(gs / n), pr = gs % n, pts = pr === 0 ? [[0, 0], [n, 0], [n, fr], [0, fr]] : [[0, 0], [n, 0], [n, fr], [pr, fr], [pr, fr + 1], [0, fr + 1]];
    el("path", { d: pathOf(pts.map(function (p) { return [sx + p[0] * k, sy + p[1] * k]; })), fill: "none", stroke: C.coral, "stroke-width": 7, "stroke-dasharray": "14 9", "stroke-linejoin": "round" }, g);
  }
  if (w.grown) {   /* the L-shaped border, lit in three counted pieces */
    var o = n - 1, np = w.growT0 ? Math.min(3, Math.floor((now() - w.growT0) / PIECE_MS) + 1) : 3;
    for (i = 0; i < o; i++) if (np >= 1) el("rect", { x: sx + o * k + 2, y: sy + i * k + 2, width: k - 4, height: k - 4, rx: 4, fill: "#C9C5FA", stroke: C.purple, "stroke-width": 2.5 }, g);
    for (j = 0; j < o; j++) if (np >= 2) el("rect", { x: sx + j * k + 2, y: sy + o * k + 2, width: k - 4, height: k - 4, rx: 4, fill: "#C9C5FA", stroke: C.purple, "stroke-width": 2.5 }, g);
    if (np >= 3) el("rect", { x: sx + o * k + 2, y: sy + o * k + 2, width: k - 4, height: k - 4, rx: 4, fill: "#FFD84D", stroke: C.starEdge, "stroke-width": 2.5 }, g);
    if (np >= 1 && S.closed) chip(g, sx + n * k + 46, sy + o * k / 2, String(o), { size: "micro", minw: 60, fill: "#EFEDFF", stroke: C.purple });
    if (np >= 2 && S.closed) chip(g, sx + o * k / 2, sy + n * k + 44, String(o), { size: "micro", minw: 60, fill: "#EFEDFF", stroke: C.purple });
    if (np >= 3 && S.closed) chip(g, sx + n * k + 46, sy + n * k + 44, "1", { size: "micro", minw: 60, fill: "#FFF3C4", stroke: C.starEdge });
  }
  el("rect", { x: sx, y: sy, width: n * k, height: n * k, fill: "none", stroke: C.accentDark, "stroke-width": 6, rx: 3 }, g);
}
function keypad(g, x, y, off) {
  KEYS.forEach(function (key, i) {
    var kx = x + (i % 6) * 112, ky = y + Math.floor(i / 6) * 112;
    if (key === "del") {
      var b = bbtn(g, "k:del", "delete", kx, ky, 104, 104, null, function () { typeKey("del"); }, { kind: "ghost", disabled: off });
      el("path", { d: "M" + (kx + 30) + " " + (ky + 52) + " l22 -22 h26 v44 h-26 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, b);
      el("path", { d: "M" + (kx + 56) + " " + (ky + 44) + " l14 16 M" + (kx + 70) + " " + (ky + 44) + " l-14 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, b);
    } else bbtn(g, "k:" + key, "key " + key, kx, ky, 104, 104, key, (function (kk) { return function () { typeKey(kk); }; })(key), { kind: "ghost", size: "xl", disabled: off });
  });
}
function sideCol(g, x, y, id, w) {   /* a readout only: the side is set by dragging the corner. On "find" the side IS the answer, so it stays "?" until Check */
  txt(g, tr("gSide"), x + 52, y + 30, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: 120 });
  txt(g, id === "find" && !S.closed ? "?" : String(w.n), x + 52, y + 120, { size: "xl", anchor: "middle", fill: C.ink });
}
function rowBars(g, x, y, wid, guess, truth) {
  var bx = x + 150, bmax = wid - 150 - 130, top = Math.max(guess, truth), gap = Math.abs(truth - guess), rows = [[tr("gGuess"), guess, C.coral], [tr("gTrue"), truth, C.good]];
  if (gap) rows.push([tr("gGap"), gap, C.warm]);
  rows.forEach(function (rw, i) {
    var yy = y + i * 50, bl = Math.max(8, bmax * rw[1] / top);
    txt(g, rw[0], x, yy + 34, { size: "micro", fill: C.inkSoft, maxw: 140 });
    el("rect", { x: bx, y: yy + 4, width: bl, height: 38, rx: 10, fill: rw[2] }, g);
    txt(g, String(rw[1]), x + wid, yy + 34, { size: "micro", anchor: "end", fill: C.ink });
  });
  if (!gap) txt(g, tr("gExact"), bx + bmax / 2, y + 3 * 50 - 6, { size: "micro", anchor: "middle", fill: C.goodDark });
}
function markAt(g, cx, cy, ok) {
  if (ok) tickMark(g, cx, cy, 26, C.good);
  else el("path", { d: "M" + (cx - 13) + " " + (cy - 13) + " l26 26 M" + (cx + 13) + " " + (cy - 13) + " l-26 26", stroke: C.coralDark, "stroke-width": 6, "stroke-linecap": "round" }, g);
}
function panelPick(g, r, w, id) {
  var x = GG.px, y = GG.sy, pw = GG.pw, o = r.n0, rows = [], i;
  pill2(g, x, y, pw, 80, id === "pickSq" ? tr("gTargetC", { c: r.C }) : tr("gFromTo", { a: o, b: o + 1 }), { size: "label", fill: C.warmPale, stroke: C.warm });
  if (id === "pickSq") rows = [r.lo, r.lo + 1]; else rows = [o, o + 1];
  if (!S.closed) {
    if (id === "pickSq") rows.forEach(function (n, i2) { txt(g, tr("gBefore", { o: n, c: sqr(n) }), x + 16, y + 150 + i2 * 62, { size: "label", fill: C.ink, maxw: pw - 20 }); });
    else wrapTxt(g, tr("gLitNote"), x, y + 128, pw, { size: "micro", max: 3, fill: C.inkSoft });
    return;
  }
  rows.forEach(function (n, i2) {
    txt(g, n + " × " + n + " = " + sqr(n), x + 16, y + 150 + i2 * 62, { size: "prompt", fill: C.ink });
  });
  if (id === "pickSq") txt(g, sqr(r.lo) + " < " + r.C + " < " + sqr(r.lo + 1), x + 16, y + 150 + 2 * 62, { size: "prompt", fill: C.warmDark, maxw: pw - 20 });
}
function panelAct(g, r, w, id) {
  var G = GG, px = G.px, py = G.sy, hasA = id !== "rule" && id !== "big", bx = hasA ? px + 140 : px, bwid = G.pw - (hasA ? 140 : 0), off = S.closed, n = w.n, yy, i;
  if (hasA) sideCol(g, px, py, id, w);
  if (id === "predict") {
    pill2(g, bx, py, bwid, 80, tr("gGuessIs", { v: w.typed === "" ? "?" : w.typed }), { size: "label", stroke: C.accent });
    keypad(g, bx, py + 96, off);
  } else if (id === "build") {
    if (w.grown) {   /* the side changed: the old guess bars go, and the new total is not shown (it would answer the next question) */
      pill2(g, bx, py, bwid, 80, tr("gFromTo", { a: n - 1, b: n }), { size: "label", fill: C.warmPale, stroke: C.warm });
      wrapTxt(g, tr("gLitNote"), bx, py + 150, Math.min(bwid, 700), { size: "micro", max: 2, fill: C.inkSoft });
    } else {
      var fr = filledRows(w);
      pill2(g, bx, py, 344, 80, tr("gTiles", { v: fr ? String(fr * n) : "?" }), { size: "label" });
      pill2(g, bx + 364, py, bwid - 364, 80, tr("gRows", { k: fr, n: n }), { size: "label" });
      bbtn(g, "fill", "fill", bx, py + 96, 344, 104, tr("fill"), startFill, { kind: "primary", size: "prompt", disabled: off || w.filled || !!w.fillT0 });
      bbtn(g, "clear", "clear", bx + 364, py + 96, 344, 104, tr("clear"), clearFill, { kind: "ghost", size: "prompt", disabled: off || !w.filled });
      if (w.filled && w.guess != null) rowBars(g, bx, py + 216, Math.min(bwid, 708), w.guess, sqr(n));
    }
  } else if (id === "set") {
    pill2(g, bx, py, 344, 80, tr("gTarget", { t: r.T }), { size: "label", fill: C.warmPale, stroke: C.warm });
    pill2(g, bx + 364, py, bwid - 364, 80, tr("gTiles", { v: "?" }), { size: "label" });
    wrapTxt(g, tr("gSetNote"), bx, py + 150, Math.min(bwid, 700), { size: "micro", max: 2, fill: C.inkSoft });
  } else if (id === "count") {
    pill2(g, bx, py, bwid, 80, tr("gTiles", { v: w.typed === "" ? "?" : w.typed }), { size: "label", stroke: C.accent });
    keypad(g, bx, py + 96, off);
  } else if (id === "grow") {
    pill2(g, bx, py, bwid, 80, tr("gBefore", { o: w.grown ? n - 1 : n, c: sqr(w.grown ? n - 1 : n) }), { size: "label" });
    wrapTxt(g, tr(w.grown ? "gLitNote" : "sGrow"), bx, py + 150, Math.min(bwid, 700), { size: "micro", max: 2, fill: C.inkSoft });
  } else if (id === "find") {
    pill2(g, bx, py, 344, 80, tr("gTiles", { v: sqr(n) }), { size: "label" });
    pill2(g, bx + 364, py, bwid - 364, 80, tr("gSideIs", { v: w.typed === "" ? "?" : w.typed }), { size: "label", stroke: C.accent });
    keypad(g, bx, py + 96, off);
  } else if (id === "bracket") {
    pill2(g, bx, py, 344, 80, tr("gTargetC", { c: r.C }), { size: "label", fill: C.warmPale, stroke: C.warm });
    pill2(g, bx + 364, py, bwid - 364, 80, tr("gTiles", { v: sqr(n) }), { size: "label" });
    var lo = r.lo, by = py + 150;
    [lo, lo + 1].forEach(function (sd) { if (w.known.indexOf(sd) >= 0) { txt(g, tr("gBefore", { o: sd, c: sqr(sd) }), bx + 16, by, { size: "label", fill: C.ink, maxw: Math.min(bwid, 700) - 20 }); by += 62; } });
    if (w.known.indexOf(lo) < 0 || w.known.indexOf(lo + 1) < 0) wrapTxt(g, tr("gTry", { a: lo, b: lo + 1 }), bx, by, Math.min(bwid, 700), { size: "micro", max: 2, fill: C.inkSoft });
  } else if (id === "rule") {
    var cw = Math.floor((bwid - 3 * 12) / 4);
    RULES.forEach(function (nm, k2) { bbtn(g, "rule:" + k2, "rule " + nm, bx + k2 * (cw + 12), py, cw, 104, nm, (function (kk) { return function () { setRule(kk); }; })(k2), { kind: "ghost", size: "prompt", selected: w.rule === k2, disabled: off }); });
    bbtn(g, "test", "test", bx, py + 120, 344, 104, tr("test"), testRule, { kind: "primary", size: "prompt", disabled: off || w.rule == null });
    var cd = Math.floor((bwid - 24) / 3), ty = py + 240, tst = w.test;
    RULE_AT.forEach(function (nv, q) {
      var cx0 = bx + q * (cd + 12), val = tst ? ruleVal(tst.rule, nv) : null, okc = tst ? val === sqr(nv) : null;
      el("rect", { x: cx0, y: ty, width: cd, height: 140, rx: 20, fill: "#fff", stroke: tst ? (okc ? C.good : C.coral) : C.hair, "stroke-width": 4 }, g);
      txt(g, "n = " + nv, cx0 + 20, ty + 40, { size: "micro", fill: C.ink });
      txt(g, tr("gRule") + ": " + (tst ? val : "?"), cx0 + 20, ty + 88, { size: "micro", weight: REG, fill: C.inkSoft, maxw: cd - 100 });
      txt(g, tr("gTilesW") + ": " + sqr(nv), cx0 + 20, ty + 130, { size: "micro", weight: REG, fill: C.inkSoft, maxw: cd - 100 });
      if (tst) markAt(g, cx0 + cd - 40, ty + 40, okc);
    });
  } else if (id === "big") {
    pill2(g, bx, py, 344, 80, tr("gSideIs", { v: n }), { size: "label", fill: C.warmPale, stroke: C.warm });
    pill2(g, bx + 364, py, bwid - 364, 80, tr("gTiles", { v: w.typed === "" ? "?" : w.typed }), { size: "label", stroke: C.accent });
    keypad(g, bx, py + 96, off);
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { n: r.n0, typed: "", guess: null, filled: false, fillT0: 0, grown: false, growT0: 0, known: [], rule: null, test: null, drag: false }; },
  onStep: function (r, id, w) { w.typed = ""; if (id === "big") w.n = r.big; },
  task: function (r, id, w) {
    var o = r.n0;
    if (id === "predict") return tr("tPredict", { n: o });
    if (id === "build") return tr("tBuild", { m: o + 1 });
    if (id === "pickAdd") return tr("tAdd", { n: o, m: o + 1 });
    if (id === "pickGrow") return tr("tGrowQ", { n: o, m: o + 1 });
    if (id === "set") return tr("tSet", { t: r.T });
    if (id === "count") return tr("tCount", { n: w.n });
    if (id === "grow") return tr("tGrow", { n: o, m: o + 1 });
    if (id === "find") return tr("tFind", { c: r.C });
    if (id === "bracket") return tr("tBracket", { c: r.C, a: r.lo, b: r.lo + 1 });
    if (id === "pickSq") return tr("tSq", { c: r.C });
    if (id === "rule") return tr("tRule");
    return tr("tBig", { n: r.big });
  },
  say: function (r, id) {
    if (id === "predict") return tr("sPredict");
    if (id === "build") return tr("sBuild");
    if (id === "set") return tr("sSet", { t: r.T });
    if (id === "count") return tr("sCount");
    if (id === "grow") return tr("sGrow");
    if (id === "find") return tr("sFind", { c: r.C });
    if (id === "bracket") return tr("sBracket", { a: r.lo, b: r.lo + 1 });
    if (id === "rule") return tr("sRule");
    if (id === "big") return tr("sBig", { n: r.big });
    return tr("sPick");
  },
  ready: function (r, id, w) {
    if (id === "predict") { var v = typedVal(w); return v >= 1 && v <= 400; }
    if (id === "build" || id === "grow") return !!w.grown;
    if (id === "set") return w.n === r.T;
    if (id === "bracket") return w.known.indexOf(r.lo) >= 0 && w.known.indexOf(r.lo + 1) >= 0;
    if (id === "rule") return !!(w.test && w.test.fresh);
    return typedVal(w) >= 0;
  },
  judge: function (r, id, w) {
    var v = typedVal(w);
    if (id === "predict") { w.guess = v; w.typed = ""; return null; }
    if (id === "count") { if (v === sqr(w.n)) return null; w.typed = ""; return { a: v }; }
    if (id === "find") { if (v === rootOf(r)) return null; w.typed = ""; return { a: v }; }
    if (id === "big") { if (v === sqr(r.big)) return null; w.typed = ""; return { a: v }; }
    if (id === "rule") { if (ruleFail(w.test.rule) === 0) return null; w.test.fresh = false; return { rule: w.test.rule }; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "count") w.typed = String(sqr(w.n));
    if (id === "find") { w.typed = String(rootOf(r)); w.n = rootOf(r); }
    if (id === "big") w.typed = String(sqr(r.big));
    if (id === "rule") { w.rule = 2; w.test = { rule: 2, fresh: true }; }
  },
  pick: function (r, id) {
    var o = r.n0;
    if (id === "pickAdd") return { opts: [String(2 * o), String(2 * o + 1), String(2 * o + 2)], ans: String(2 * o + 1) };
    if (id === "pickGrow") return { opts: ["+1", "+" + (2 * o), "+" + (2 * o + 1)], ans: "+" + (2 * o + 1) };
    return { opts: [tr("oNot"), tr("oSideN", { n: r.lo }), tr("oSideN", { n: r.lo + 1 })], ans: tr("oNot") };
  },
  truth: function (r) {
    var id = lastOf(r);
    if (id === "pickAdd") return String(2 * r.n0 + 1);
    if (id === "pickGrow") return "+" + (2 * r.n0 + 1);
    if (id === "count") return String(sqr(r.T));
    if (id === "find") return String(rootOf(r));
    if (id === "pickSq") return tr("oNot");
    return String(sqr(r.big));
  },
  msg: function (r, id, kind, j) {
    var w = S.w, o = r.n0;
    if (id === "predict") return tr("rPredict");
    if (id === "build") return tr("rGrow");
    if (id === "pickAdd") return kind === "right" ? tr("rAdd", { x: o, a: 2 * o + 1 }) : kind === "ans" ? tr("aPick") : tr("mPick");
    if (id === "set") return tr("rSet", { t: r.T });
    if (id === "count") return kind === "right" ? tr("rCount", { n: w.n, c: sqr(w.n) }) : kind === "ans" ? tr("aCount", { n: w.n, c: sqr(w.n) }) : tr("mCount", { a: j ? j.a : 0 });
    if (id === "grow") return tr("rGrow");
    if (id === "pickGrow") return kind === "right" ? tr("rGrowQ", { a: 2 * o + 1 }) : kind === "ans" ? tr("aPick") : tr("mPick");
    if (id === "find") return kind === "right" ? tr("rFind", { n: rootOf(r), c: r.C }) : kind === "ans" ? tr("aFind", { n: rootOf(r), c: r.C }) : tr("mFind", { a: j ? j.a : 0, s: j ? sqr(j.a) : 0, c: r.C });
    if (id === "bracket") return tr("rBracket");
    if (id === "pickSq") return kind === "right" ? tr("rSq", { c: r.C, a: sqr(r.lo), b: sqr(r.lo + 1) }) : kind === "ans" ? tr("aPick") : tr("mPick");
    if (id === "rule") {
      if (kind === "right") return tr("rRule");
      if (kind === "ans") return tr("aRule");
      var ri = j ? j.rule : 0, nf = ruleFail(ri);
      return tr("mRule", { r: RULES[ri], n: nf, y: ruleVal(ri, nf), z: sqr(nf) });
    }
    return kind === "right" ? tr("rBig", { n: r.big, c: sqr(r.big) }) : kind === "ans" ? tr("aBig", { n: r.big, c: sqr(r.big) }) : tr("mBig", { a: j ? j.a : 0 });
  },
  hints: function (r, id) {
    var o = r.n0;
    if (id === "predict") return [tr("hPr1"), tr("hPr2"), tr("hPr3")];
    if (id === "build") return [tr("hBu1"), tr("hBu2"), tr("hBu3")];
    if (id === "pickAdd") return [tr("hAd1"), tr("hAd2"), tr("hAd3")];
    if (id === "set") return [tr("hSe1"), tr("hSe2"), tr("hSe3", { t: r.T })];
    if (id === "count") return [tr("hCo1"), tr("hCo2"), tr("hCo3")];
    if (id === "grow") return [tr("hGr1"), tr("hGr2"), tr("hGr3")];
    if (id === "pickGrow") return [tr("hGq1"), tr("hGq2"), tr("hGq3", { o: o })];
    if (id === "find") return [tr("hFi1"), tr("hFi2"), tr("hFi3", { c: r.C })];
    if (id === "bracket") return [tr("hBr1", { a: r.lo, b: r.lo + 1 }), tr("hBr2", { c: r.C }), tr("hBr3", { a: r.lo, b: r.lo + 1 })];
    if (id === "pickSq") return [tr("hSq1", { c: r.C }), tr("hSq2"), tr("hSq3", { a: r.lo, b: r.lo + 1 })];
    if (id === "rule") return [tr("hRu1"), tr("hRu2"), tr("hRu3")];
    return [tr("hBg1"), tr("hBg2"), tr("hBg3", { n: r.big })];
  },
  working: function (r) {
    var id = lastOf(r);
    if (id === "pickAdd") return [tr("wSq"), tr("wMul"), tr("wGrow")];
    if (id === "count") return [tr("wSq"), tr("wMul")];
    if (id === "pickGrow") return [tr("wSq"), tr("wGrow")];
    if (id === "find") return [tr("wMul"), tr("wFind", { s: rootOf(r), c: r.C })];
    if (id === "pickSq") return [tr("wBetween"), sqr(r.lo) + " < " + r.C + " < " + sqr(r.lo + 1)];
    return [tr("wRule"), tr("wMul"), r.big + " × " + r.big + " = " + sqr(r.big)];
  },
  snap: function (r, w, id) {
    var seen = (id === "build" && !w.grown) || id === "find" || id === "bracket" || S.closed;
    return { side: id === "find" && !S.closed ? null : w.n, typed: w.typed, guess: w.guess, tileCount: seen ? sqr(w.n) : null, filled: !!w.filled, borderLit: !!w.grown, sidesTried: w.known.slice(), rule: w.rule == null ? null : RULES[w.rule] };
  },
  solve: function (r, id, w) {
    if (id === "predict") w.typed = "14";
    if (id === "build") { w.filled = true; w.fillT0 = 0; if (!w.grown) { w.grown = true; w.growT0 = 0; w.n++; } }
    if (id === "set") w.n = r.T;
    if (id === "count") w.typed = String(sqr(w.n));
    if (id === "grow") { if (!w.grown) { w.grown = true; w.growT0 = 0; w.n++; } }
    if (id === "find") { w.n = rootOf(r); w.typed = String(rootOf(r)); }
    if (id === "bracket") { w.n = r.lo + 1; w.known = [r.lo, r.lo + 1]; }
    if (id === "rule") { w.rule = 2; w.test = { rule: 2, fresh: true }; }
    if (id === "big") w.typed = String(sqr(r.big));
  },
  wrong: function (r, id, w) {
    if (id === "count") w.typed = String(sqr(w.n) + 1);
    if (id === "find") w.typed = String(rootOf(r) + 1);
    if (id === "big") w.typed = "50";
    if (id === "rule") { w.rule = 0; w.test = { rule: 0, fresh: true }; }
  },
  introArt: function (g, x, y, w, h) { for (var i = 0; i < 3; i++) for (var j = 0; j < 3; j++) el("rect", { x: x + w / 2 - 105 + j * 72, y: y + h / 2 - 105 + i * 72, width: 66, height: 66, rx: 8, fill: "#9DC1E8", stroke: C.accent, "stroke-width": 3 }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), was = w.drag;
    if (kind === "up" || kind === "cancel") w.drag = false;   /* always let go, even if the drag just grew the square and closed the handle */
    if (!canDrag(id) || S.closed) return;
    if (kind === "down" && name === "side") w.drag = true;
    else if (kind === "move" && w.drag) setSide(sideAt(x, y));
    else if (kind === "up" && !moved && (was || (name === "" && x >= GG.sx && y >= GG.sy && x <= GG.sx + GG.s && y <= GG.sy + GG.s))) setSide(cellAt(x, y));
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), k = Math.floor((bh - 88) / 12), s = 12 * k, pk = isPick(id);
    GG = { k: k, sx: 44, sy: 44, s: s, px: 44 + s + 56, pw: bw - 44 - (44 + s + 56), bw: bw, bh: bh };
    tickFill(w, r);
    drawSheet(grp(g, { "data-fig": "1" }), r, w, id);
    if (pk) panelPick(g, r, w, id); else panelAct(g, r, w, id);
    if (canDrag(id) && !S.closed) {   /* the grab handle goes LAST so nothing drawn later can sit on top of it */
      var hx = GG.sx + w.n * k, hy = GG.sy + w.n * k, hg = grp(g, { "data-drag": "side" });
      el("circle", { cx: hx, cy: hy, r: 22, fill: C.purple, stroke: "#fff", "stroke-width": 5 }, hg);
      el("circle", { cx: hx, cy: hy, r: 44, fill: "transparent" }, hg);
    }
  },
  secrets: function (r, id) {   /* what must not be on screen when the step opens (the leak probe) */
    var o = r.n0, add = [String(2 * o + 1), String(sqr(o + 1))];
    if (id === "predict") return [String(sqr(o))];
    if (id === "build" || id === "grow" || id === "pickGrow") return add;
    if (id === "pickAdd") return add.concat([o + " + " + o + " + 1"]);
    if (id === "set" || id === "count") return [String(sqr(r.T))];
    if (id === "find") return [String(rootOf(r))];
    if (id === "bracket" || id === "pickSq") return [tr("oNot"), sqr(r.lo) + " < " + r.C];
    return [String(sqr(r.big))];
  },
  selfcheck: function () {   /* every stored answer re-derived by counting cells, not by n * n */
    var bad = [];
    function cells(n, pred) { var t = 0, a, b; for (a = 0; a < n; a++) for (b = 0; b < n; b++) if (!pred || pred(a, b)) t++; return t; }
    function side(c) { for (var a = 1; a * a < c; a++); return a; }
    RR.forEach(function (r, ri) {
      var id = lastOf(r), o = r.n0, t = ENG.truth(r), border = cells(o + 1, function (a, b) { return a === o || b === o; });
      if (id === "pickAdd" && (t !== String(border) || ENG.pick(r, id).ans !== t)) bad.push("round " + (ri + 1) + ": border " + border + " vs " + t);
      if (id === "pickGrow" && (t !== "+" + border || ENG.pick(r, id).ans !== t)) bad.push("round " + (ri + 1) + ": growth " + border + " vs " + t);
      if (id === "count" && t !== String(cells(r.T))) bad.push("round " + (ri + 1) + ": count " + t);
      if (id === "find" && (side(r.C) * side(r.C) !== r.C || t !== String(side(r.C)))) bad.push("round " + (ri + 1) + ": side " + t);
      if (id === "pickSq" && (side(r.C) * side(r.C) === r.C || side(r.C) !== r.lo + 1 || ENG.pick(r, id).ans !== tr("oNot"))) bad.push("round " + (ri + 1) + ": " + r.C + " is a square or lo is wrong");
      if (id === "big" && t !== String(cells(r.big))) bad.push("round " + (ri + 1) + ": big " + t);
    });
    if (ruleFail(2) || !ruleFail(0) || !ruleFail(1)) bad.push("rule test does not separate n × n from n + n / n × 5");
    return bad;
  },
  geo: function () { var w = S.w; return { k: GG.k, sx: GG.sx, sy: GG.sy, n: w.n, handle: [GG.sx + w.n * GG.k, GG.sy + w.n * GG.k], known: w.known, step: stepId() }; },
  pts: function (id) { return id === "predict" || id === "build" || id === "grow" || id === "set" || id === "bracket" ? [20, 20] : null; },
  pillKeys: { sPredict: 0, sBuild: 0, sSet: { t: 11 }, sCount: 0, sGrow: 0, sPick: 0, sFind: { c: 100 }, sBracket: { a: 9, b: 10 }, sRule: 0, sBig: { n: 25 },
    mFilled: { c: 49, n: 7 }, mTwoRows: { g: 14, r: 2, n: 7 }, mGrown: 0, rPredict: 0, rAdd: { x: 7, a: 15 }, rSet: { t: 11 }, rCount: { n: 11, c: 121 }, rGrow: 0, rGrowQ: { a: 13 },
    rFind: { n: 10, c: 100 }, rBracket: 0, rSq: { c: 90, a: 81, b: 100 }, rRule: 0, rBig: { n: 25, c: 625 },
    mCount: { a: 80 }, mPick: 0, mFind: { a: 11, s: 121, c: 100 }, mRule: { r: "n × 5", n: 2, y: 10, z: 4 }, mBig: { a: 50 },
    aCount: { n: 11, c: 121 }, aPick: 0, aFind: { n: 10, c: 100 }, aRule: 0, aBig: { n: 25, c: 625 },
    hPr1: 0, hPr2: 0, hPr3: 0, hBu1: 0, hBu2: 0, hBu3: 0, hAd1: 0, hAd2: 0, hAd3: 0, hSe1: 0, hSe2: 0, hSe3: { t: 11 }, hCo1: 0, hCo2: 0, hCo3: 0, hGr1: 0, hGr2: 0, hGr3: 0,
    hGq1: 0, hGq2: 0, hGq3: { o: 6 }, hFi1: 0, hFi2: 0, hFi3: { c: 100 }, hBr1: { a: 9, b: 10 }, hBr2: { c: 90 }, hBr3: { a: 9, b: 10 }, hSq1: { c: 90 }, hSq2: 0, hSq3: { a: 9, b: 10 },
    hRu1: 0, hRu2: 0, hRu3: 0, hBg1: 0, hBg2: 0, hBg3: { n: 25 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "square_builder" });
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
