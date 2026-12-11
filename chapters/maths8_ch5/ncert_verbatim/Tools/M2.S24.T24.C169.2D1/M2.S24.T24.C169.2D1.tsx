// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch5_viral_newtools/class8_ch5_digital_root_dial.html ("Digital Root Dial", M2.S24.T24.C169.2D1; the HTML's own id was class8_ch5_digital_root_dial).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S24.T24.C169.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Digital Root Dial board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Digital Root Dial"></svg>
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
/* Digital Root Dial · M2.S24.T24.C169.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 5.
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
var TOOL_ID = "M2.S24.T24.C169.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Digital Root Dial
// KEY: digital_root_dial
// PICS: hero_rootdial

/* NCERT Ganita Prakash Grade 8 ch 5 "Number Play", Digital Roots (slot M2.S24.T24.C169.2D1).
   Learning object: a nine-place DIAL. The CHILD adds the digits (types each sum on the keys) and the CHILD places the pointer;
   the tool only checks what the child did. Adding a number moves the pointer forward by THAT number's root, wrapping 9 -> 1:
   the child predicts every stop by tapping (or dragging the pointer to) the place it lands on.
   A wrong sum / stop says what is off and points at the method; only the second miss on the same line / stop shows it (counted on the dial).
   Root, remainder and "multiple of 9" are printed only after the round is closed. */
Object.assign(STR, {
  title: ["Digital Root Dial", "डिजिटल रूट डायल", "ડિજિટલ રૂટ ડાયલ"],
  blurb: ["Add the digits. Turn the dial. Find the pattern.", "अंक जोड़ो। डायल घुमाओ। पैटर्न खोजो।", "અંક ઉમેરો. ડાયલ ફેરવો. પેટર્ન શોધો."],
  finishTitle: ["Digital roots and remainders", "डिजिटल रूट और शेषफल", "ડિજિટલ રૂટ અને શેષ"],
  okK: ["OK", "ठीक", "બરાબર"], gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  addN: ["Add: {a}", "जोड़ो: {a}", "ઉમેરો: {a}"], whereN: ["Where does {n} land?", "{n} कहाँ रुकेगा?", "{n} ક્યાં અટકશે?"],
  rootC: ["Root {r}", "रूट {r}", "રૂટ {r}"], remC: ["Remainder {m}", "शेषफल {m}", "શેષ {m}"], mulC: ["Multiple of 9", "9 का गुणज", "9 નો ગુણક"],
  trailW: ["Trail", "पड़ाव", "પડાવ"], triedW: ["Tried (a, b):", "आज़माए (a, b):", "અજમાવ્યા (a, b):"],
  tFold: ["Add the digits of {n} until one digit is left.", "{n} के अंक तब तक जोड़ो जब तक एक अंक न बचे।", "{n} ના અંક ત્યાં સુધી ઉમેરો જ્યાં સુધી એક અંક ન બચે."],
  tFold2: ["Add the digits of {n}. Where does the pointer stop?", "{n} के अंक जोड़ो। सूई कहाँ रुकती है?", "{n} ના અંક ઉમેરો. કાંટો ક્યાં અટકે છે?"],
  tW3: ["Start at {s}. Add {a}, {k} times. Predict each stop.", "{s} से शुरू करो। {a} को {k} बार जोड़ो। हर पड़ाव पहले सोचो।", "{s} થી શરૂ કરો. {a} ને {k} વાર ઉમેરો. દરેક પડાવ પહેલાં વિચારો."],
  tW4: ["Multiples of {a}: start at {s}, add {a}, {k} times.", "{a} के गुणज: {s} से शुरू करो, {a} जोड़ो, {k} बार।", "{a} ના ગુણકો: {s} થી શરૂ કરો, {a} ઉમેરો, {k} વાર."],
  tW5: ["Roots of {l}: start at {s}, then add {a} each time.", "{l} के रूट: {s} से शुरू करो, हर बार {a} जोड़ो।", "{l} ના રૂટ: {s} થી શરૂ કરો, દર વખતે {a} ઉમેરો."],
  tExp: ["Choose 3 pairs a, b. Where does 9a + 36b + 13 land?", "a, b के 3 जोड़े चुनो। 9a + 36b + 13 कहाँ रुकता है?", "a, b ની 3 જોડી પસંદ કરો. 9a + 36b + 13 ક્યાં અટકે છે?"],
  pRem: ["What remainder does {n} leave when divided by 9?", "{n} को 9 से भाग देने पर शेषफल क्या बचता है?", "{n} ને 9 વડે ભાગતાં શેષ કેટલી વધે?"],
  pRem0: ["The pointer is on 9. What is the remainder of {n} ÷ 9?", "सूई 9 पर है। {n} ÷ 9 का शेषफल क्या है?", "કાંટો 9 પર છે. {n} ÷ 9 નો શેષ શું છે?"],
  pMult9: ["What does a root of 9 tell us about the number?", "रूट 9 से संख्या के बारे में क्या पता चलता है?", "રૂટ 9 હોય તો સંખ્યા વિશે શું જાણવા મળે?"],
  pMove: ["How many places does adding {a} move the pointer?", "{a} जोड़ने पर सूई कितने स्थान आगे जाती है?", "{a} ઉમેરતાં કાંટો કેટલા સ્થાન આગળ જાય છે?"],
  pAll: ["Did the pointer stop on every digit from 1 to 9?", "क्या सूई 1 से 9 हर अंक पर रुकी?", "શું કાંટો 1 થી 9 દરેક અંક પર અટક્યો?"],
  pCycle: ["After how many stops do the roots start to repeat?", "कितने पड़ावों के बाद रूट दोहराने लगते हैं?", "કેટલા પડાવ પછી રૂટ ફરી આવવા લાગે છે?"],
  pAlways: ["Where does the pointer always rest?", "सूई हमेशा कहाँ रुकती है?", "કાંટો હંમેશા ક્યાં અટકે છે?"],
  pWhy: ["Why do 9a and 36b never move the pointer?", "9a और 36b सूई को क्यों नहीं हिलाते?", "9a અને 36b કાંટાને કેમ ખસેડતા નથી?"],
  oMult9: ["A multiple of 9", "9 का गुणज", "9 નો ગુણક"], oMult10: ["A multiple of 10", "10 का गुणज", "10 નો ગુણક"], oRem9: ["Remainder is 9", "शेषफल 9 है", "શેષ 9 છે"],
  oPlaces: ["{n} places", "{n} स्थान", "{n} સ્થાન"],
  oAll: ["Yes, once each", "हाँ, एक-एक बार", "હા, એક-એક વાર"], oSkip: ["No, some missed", "नहीं, कुछ छूटे", "ના, કેટલાક રહ્યા"], oTwice: ["Yes, some twice", "हाँ, कुछ दो बार", "હા, કેટલાક બે વાર"],
  oWhyA: ["Multiples of 9", "9 के गुणज", "9 ના ગુણકો"], oWhyB: ["Both are even", "दोनों सम हैं", "બંને બેકી છે"], oWhyC: ["Both are big", "दोनों बड़े हैं", "બંને મોટા છે"],
  sayFold: ["Add the digits. Type the sum, then OK.", "अंक जोड़ो। जोड़ लिखो, फिर 'ठीक'।", "અંક ઉમેરો. સરવાળો લખો, પછી 'બરાબર'."],
  sayWalk: ["Tap where {n} lands on the dial.", "डायल पर {n} जहाँ रुकेगा, वहाँ दबाओ।", "ડાયલ પર {n} જ્યાં અટકશે ત્યાં દબાવો."],
  sayExp: ["Choose a and b. Then tap where it lands.", "a और b चुनो। फिर जहाँ रुके, वहाँ दबाओ।", "a, b પસંદ કરો. પછી જ્યાં અટકે ત્યાં દબાવો."],
  sayPick: ["Look at the dial. Pick an answer.", "डायल देखो। उत्तर चुनो।", "ડાયલ જુઓ. જવાબ પસંદ કરો."],
  sayDone: ["All done here. Press Check.", "सब हो गया। 'जाँचें' दबाओ।", "બધું થઈ ગયું. 'તપાસો' દબાવો."],
  mType: ["Type the sum first.", "पहले जोड़ लिखो।", "પહેલાં સરવાળો લખો."],
  mFirst: ["First add the digits.", "पहले अंक जोड़ो।", "પહેલાં અંક ઉમેરો."],
  mMore: ["{s} has two digits. Add them again.", "{s} में दो अंक हैं। फिर जोड़ो।", "{s} માં બે અંક છે. ફરી ઉમેરો."],
  mDial: ["One digit left. Put the pointer on it.", "एक अंक बचा। सूई उस पर रखो।", "એક અંક બચ્યો. કાંટો તેના પર મૂકો."],
  mDial2: ["Now tap that digit on the dial.", "अब डायल पर वह अंक दबाओ।", "હવે ડાયલ પર તે અંક દબાવો."],
  mLine: ["The sum is not {v}. Add each digit again.", "जोड़ {v} नहीं है। हर अंक फिर जोड़ो।", "સરવાળો {v} નથી. દરેક અંક ફરી ઉમેરો."],
  mFill: ["The sum is {s}. Go on from here.", "जोड़ {s} है। यहाँ से आगे बढ़ो।", "સરવાળો {s} છે. અહીંથી આગળ વધો."],
  mPtr: ["Put the pointer on the last digit.", "सूई को आखिरी अंक पर रखो।", "કાંટો છેલ્લા અંક પર મૂકો."],
  mGood: ["Yes! {n} lands on {r}.", "सही! {n} का पड़ाव {r} है।", "સાચું! {n} નો પડાવ {r} છે."],
  mOff: ["{n} does not land on {g}. Use the root of {a}.", "{n} का पड़ाव {g} नहीं। {a} का रूट देखो।", "{n} નો પડાવ {g} નથી. {a} નો રૂટ જુઓ."],
  mLand: ["{a} has root {k}: move {k} places.", "{a} का रूट {k}: {k} स्थान आगे।", "{a} નો રૂટ {k}: {k} સ્થાન આગળ."],
  mNeedAB: ["First choose a and b.", "पहले a और b चुनो।", "પહેલાં a અને b પસંદ કરો."],
  mAB: ["Now tap where {n} lands.", "अब {n} जहाँ रुके, वहाँ दबाओ।", "હવે {n} જ્યાં અટકે ત્યાં દબાવો."],
  mTryOff: ["{n} does not land on {g}. Add its digits.", "{n} का पड़ाव {g} नहीं। इसके अंक जोड़ो।", "{n} નો પડાવ {g} નથી. તેના અંક ઉમેરો."],
  mTryShow: ["{n} lands on {r}. Choose another pair.", "{n} का पड़ाव {r} है। दूसरा जोड़ा चुनो।", "{n} નો પડાવ {r} છે. બીજી જોડી પસંદ કરો."],
  mSame: ["Try a different pair of a and b.", "a और b की कोई दूसरी जोड़ी लो।", "a અને b ની બીજી જોડી લો."],
  rFold: ["Folded! The pointer is on {r}.", "जुड़ गया! सूई {r} पर है।", "ઉમેરાઈ ગયું! કાંટો {r} પર છે."],
  rWalk: ["Every stop found. Read the trail!", "हर पड़ाव मिल गया। पड़ाव पढ़ो!", "દરેક પડાવ મળી ગયો. પડાવ વાંચો!"],
  rExp: ["Three pairs tried. Look at the dial!", "तीन जोड़े आज़माए। डायल देखो!", "ત્રણ જોડી અજમાવી. ડાયલ જુઓ!"],
  rPick: ["Right! That is the dial's rule.", "सही! यही डायल का नियम है।", "સાચું! આ જ ડાયલનો નિયમ છે."],
  missPick: ["Look at the dial and try again.", "डायल देखो और फिर कोशिश करो।", "ડાયલ જુઓ અને ફરી પ્રયત્ન કરો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansPickN: ["The answer was: {a}", "उत्तर था: {a}", "જવાબ હતો: {a}"],
  ansDone: ["Here is the finished dial.", "यह रहा पूरा डायल।", "આ રહ્યો પૂરો ડાયલ."],
  hF1: ["Add up every digit of the number.", "संख्या के सारे अंक जोड़ो।", "સંખ્યાના બધા અંક ઉમેરો."],
  hF2: ["If the sum has two digits, add again.", "जोड़ में दो अंक हों तो फिर जोड़ो।", "સરવાળામાં બે અંક હોય તો ફરી ઉમેરો."],
  hF3: ["Stop when only one digit is left.", "जब एक ही अंक बचे तब रुको।", "એક જ અંક બચે ત્યારે અટકો."],
  hW1: ["What is the digital root of {a}?", "{a} का डिजिटल रूट क्या है?", "{a} નો ડિજિટલ રૂટ શું છે?"],
  hW2: ["Move on that many places; 9 wraps to 1.", "उतने स्थान आगे चलो; 9 के बाद 1।", "તેટલા સ્થાન આગળ ચાલો; 9 પછી 1."],
  hW3: ["{a} has root {k}: each step moves {k}.", "{a} का रूट {k}: हर कदम {k} स्थान।", "{a} નો રૂટ {k}: દરેક ડગલું {k} સ્થાન."],
  hE1: ["Pick any whole numbers for a and b.", "a और b के लिए कोई भी पूर्ण संख्या लो।", "a અને b માટે કોઈ પણ પૂર્ણ સંખ્યા લો."],
  hE2: ["9a and 36b are both multiples of 9.", "9a और 36b दोनों 9 के गुणज हैं।", "9a અને 36b બંને 9 ના ગુણક છે."],
  hE3: ["Only the 13 can move the pointer.", "सिर्फ़ 13 सूई को हिला सकता है।", "ફક્ત 13 કાંટાને ખસેડી શકે."],
  hP1: ["Look at the dial and the trail.", "डायल और पड़ाव देखो।", "ડાયલ અને પડાવ જુઓ."],
  hP2: ["Compare the root with the remainder.", "रूट और शेषफल की तुलना करो।", "રૂટ અને શેષની સરખામણી કરો."],
  wRoot: ["Digital root {r}, remainder {m}.", "डिजिटल रूट {r}, शेषफल {m}।", "ડિજિટલ રૂટ {r}, શેષ {m}."],
  wNine: ["Root 9 means a multiple of 9 (remainder 0).", "रूट 9 यानी 9 का गुणज (शेषफल 0)।", "રૂટ 9 એટલે 9 નો ગુણક (શેષ 0)."],
  wRule: ["Root = remainder on ÷ 9, with 9 in place of 0.", "रूट = ÷ 9 का शेषफल, 0 की जगह 9।", "રૂટ = ÷ 9 નો શેષ, 0 ની જગ્યાએ 9."],
  wRoots: ["Roots: {l}", "रूट: {l}", "રૂટ: {l}"],
  wMove: ["{a} has root {k}, so each step moves {k} places.", "{a} का रूट {k} है, इसलिए हर कदम {k} स्थान चलता है।", "{a} નો રૂટ {k} છે, તેથી દરેક ડગલું {k} સ્થાન ચાલે છે."],
  wCycle: ["The roots repeat after {c} stops.", "रूट {c} पड़ावों के बाद दोहराते हैं।", "રૂટ {c} પડાવ પછી ફરી આવે છે."],
  wExp: ["9a and 36b are multiples of 9: no move.", "9a और 36b, 9 के गुणज हैं: सूई नहीं हिलती।", "9a અને 36b, 9 ના ગુણક છે: કાંટો ખસતો નથી."],
  wExp2: ["13 has root {r}, so the pointer rests on {r}.", "13 का रूट {r} है, इसलिए सूई {r} पर रुकती है।", "13 નો રૂટ {r} છે, તેથી કાંટો {r} પર અટકે છે."],
  gKeys: ["Add the digits. Type the sum and press OK.", "अंक जोड़ो। जोड़ लिखकर 'ठीक' दबाओ।", "અંક ઉમેરો. સરવાળો લખી 'બરાબર' દબાવો."],
  gDial: ["One digit left? Tap it on the dial.", "एक अंक बचा? डायल पर उसे दबाओ।", "એક અંક બચ્યો? ડાયલ પર તેને દબાવો."],
  gCheck: ["Then press Check.", "फिर 'जाँचें' दबाओ।", "પછી 'તપાસો' દબાવો."],
  gTap: ["Tap the digit where the next number lands.", "अगली संख्या जहाँ रुके, वह अंक दबाओ।", "આગલી સંખ્યા જ્યાં અટકે તે અંક દબાવો."],
  gDrag: ["Or drag the dot on the pointer there.", "या सूई का बिंदु वहाँ खींचो।", "અથવા કાંટાનું ટપકું ત્યાં ખેંચો."],
  gAB: ["Tap a value for a and one for b.", "a के लिए एक मान और b के लिए एक मान दबाओ।", "a માટે એક અને b માટે એક કિંમત દબાવો."],
  gTapE: ["Tap where the number lands on the dial.", "संख्या डायल पर जहाँ रुके, वहाँ दबाओ।", "સંખ્યા ડાયલ પર જ્યાં અટકે ત્યાં દબાવો."]
});

var RR = [
  { steps: ["fold", "pick"], n: 489710, pick: "rem" },
  { steps: ["fold", "pick", "pick2"], n: 4581, pick: "rem0", pick2: "mult9" },
  { steps: ["walk", "pick"], s: 5, a: 11, k: 5, pick: "move" },
  { steps: ["walk", "pick"], s: 4, a: 4, k: 8, pick: "all" },
  { steps: ["walk", "pick"], s: 7, a: 6, k: 4, pick: "cycle" },
  { steps: ["explore", "pick", "pick2"], pick: "always", pick2: "why" }
];
var AB = [0, 1, 2, 3, 4];   /* the values a and b can take on the board (one tap each) */
var DG = { cx: 0, cy: 0, rim: 0, x0: 0, wd: 0, tok: [], knob: null };
function dr(n) { return n <= 0 ? 0 : 1 + (n - 1) % 9; }
function dsum(n) { return String(n).split("").reduce(function (a, c) { return a + (+c); }, 0); }
function foldChain(n) { var out = [], cur = n, s; while (cur >= 10) { s = dsum(cur); out.push({ from: cur, v: s }); cur = s; } return out; }
function plusStr(n) { return String(n).split("").join(" + "); }
function lineStr(l) { return plusStr(l.from) + " = " + l.v; }
function angRoot(k) { return -90 + 40 * k; }
function walkNums(r) { var o = [], i; for (i = 0; i <= r.k; i++) o.push(r.s + i * r.a); return o; }
function nOf(a, b) { return 9 * a + 36 * b + 13; }
function curAng(w) {
  if (!w.sw) return w.ang;
  var t = (now() - w.sw.t0) / w.sw.ms; if (t >= 1) { w.sw = null; return w.ang; }
  return w.sw.a0 + (w.sw.a1 - w.sw.a0) * ease(t);
}
function swing(w, a0, a1, ms) { w.sw = { a0: a0, a1: a1, t0: now(), ms: ms }; w.ang = a1; tween(ms + 60); }
function swingNear(w, d) {   /* the pointer turns the short way to the digit the child chose */
  var a1 = angRoot(d), a0 = w.ptr > 0 ? w.ang : a1 - 40; a1 = a0 + angDiff(a1, a0);
  if (Math.abs(a1 - a0) < 1) { w.ang = a1; return; } swing(w, a0, a1, 260 + Math.abs(a1 - a0) * 2);
}
function kindOf(r) { return r.steps[0]; }

/* ---- the fold rounds: the child types each sum; a line is written only when the child's sum is right ---- */
function foldFrom(r, w) { return w.lines.length ? w.lines[w.lines.length - 1].v : r.n; }
function foldDone(r, w) { return w.lines.length > 0 && foldFrom(r, w) < 10; }
function typeKey(k) {
  var r = roundOf(), w = S.w; if (w.sw) return;
  if (foldDone(r, w)) { softMiss(tr("mDial2")); return; }
  if (k === "del") { w.buf = w.buf.slice(0, -1); sfx.tick(); return; }
  if (k === "ok") {
    if (!w.buf) { softMiss(tr("mType")); return; }
    var from = foldFrom(r, w), v = +w.buf, want = dsum(from), i = w.lines.length; w.buf = "";
    if (v === want) { w.lines.push({ from: from, v: v }); sfx.fold(); say(v >= 10 ? tr("mMore", { s: v }) : tr("mDial"), "info"); return; }
    w.lmiss[i] = (w.lmiss[i] || 0) + 1; S.missed = true; ev("answer_incorrect", { index: S.i, stage: "fold" });
    if (w.lmiss[i] < 2) { softMiss(tr("mLine", { v: v })); return; }
    w.lines.push({ from: from, v: want, shown: true }); S.revealed = true; sfx.miss();   /* the second miss on this line: the line is written for the child */
    say(want >= 10 ? tr("mFill", { s: want }) : tr("mDial"), "info"); return;
  }
  if (w.buf.length >= 2) return;
  w.buf += k; sfx.tick();
}

/* ---- the dial: a tap on a digit (or a drag of the pointer's dot) is the child's placement ---- */
function place(d, dragged) {
  var r = roundOf(), w = S.w, kind = kindOf(r); if (w.sw) return;
  w.bad = 0; w.arc = null;
  if (kind === "fold") {
    if (!foldDone(r, w)) { softMiss(tr("mFirst")); return; }
    if (dragged) { w.ang = angRoot(d); } else swingNear(w, d);
    w.ptr = d; sfx.tick(); say(tr("sayDone"), "info"); return;
  }
  if (kind === "walk") {
    if (w.trail.length > r.k) { softMiss(tr("sayDone")); return; }
    var last = w.trail[w.trail.length - 1], n = last.n + r.a, want = dr(n), i = w.trail.length;
    if (d !== want) {
      w.smiss[i] = (w.smiss[i] || 0) + 1; S.missed = true; ev("answer_incorrect", { index: S.i, stage: "walk" });
      if (w.smiss[i] < 2) { w.bad = d; softMiss(tr("mOff", { n: n, g: d, a: r.a })); return; }
      S.revealed = true; sfx.miss();   /* the second miss on this stop: the dial counts the hop for the child */
      hop(w, r, n, true, true); say(tr("mLand", { a: r.a, k: dr(r.a) }), "info"); return;
    }
    hop(w, r, n, !dragged, false); sfx.pop();
    say(w.trail.length > r.k ? tr("sayDone") : tr("mGood", { n: n, r: d }), w.trail.length > r.k ? "info" : "good"); return;
  }
  /* explore */
  if (w.tries.length >= 3) { softMiss(tr("sayDone")); return; }
  if (w.a == null || w.b == null) { softMiss(tr("mNeedAB")); return; }
  if (w.tries.some(function (t) { return t.a === w.a && t.b === w.b; })) { softMiss(tr("mSame")); return; }
  var N = nOf(w.a, w.b), p = dr(N), key = w.a + "," + w.b;
  if (d !== p) {
    w.tmiss[key] = (w.tmiss[key] || 0) + 1; S.missed = true; ev("answer_incorrect", { index: S.i, stage: "explore" });
    if (w.tmiss[key] < 2) { w.bad = d; softMiss(tr("mTryOff", { n: N, g: d })); return; }
    S.revealed = true; sfx.miss(); addTry(w, w.a, w.b, true); swingNear(w, p); w.ptr = p;
    say(w.tries.length >= 3 ? tr("sayDone") : tr("mTryShow", { n: N, r: p }), "info"); return;
  }
  addTry(w, w.a, w.b, false); if (dragged) w.ang = angRoot(d); else swingNear(w, d); w.ptr = d; sfx.pop();
  say(w.tries.length >= 3 ? tr("sayDone") : tr("mGood", { n: N, r: d }), w.tries.length >= 3 ? "info" : "good");
}
function hop(w, r, n, anim, counted) {   /* the pointer moves forward by the root of the number added (the child's own, already right, stop) */
  var k = dr(r.a), a0 = w.ang, cur = w.ptr, d = dr(n), places = ((d - cur) % 9 + 9) % 9 || 9;
  w.trail.push({ n: n, r: d, shown: !!counted }); w.ptr = d;
  if (counted) w.arc = { a0: angRoot(cur), k: places };
  a0 = angRoot(cur); if (anim) swing(w, a0, a0 + 40 * places, 320 + 120 * places); else w.ang = angRoot(d);
}
function addTry(w, a, b, shown) { var N = nOf(a, b); w.tries.push({ a: a, b: b, N: N, r: dr(N), shown: shown }); w.cur = { N: N, lines: foldChain(N) }; }
function setAB(key, v) { var w = S.w; if (w.sw) return; if (w.tries.length >= 3) { softMiss(tr("sayDone")); return; } w[key] = v; w.bad = 0; sfx.tick(); if (w.a != null && w.b != null) say(tr("mAB", { n: nOf(w.a, w.b) }), "info"); }

/* ---- the answers of the pick steps, all worked out from the numbers ---- */
function pickInfo(r, id) {
  var key = id === "pick" ? r.pick : r.pick2, n = r.n, m, k, c, uniq;
  if (key === "rem") { m = n % 9; return { q: tr("pRem", { n: n }), opts: [String(9 - m), String(m), "9"], ans: String(m), sec: [tr("remC", { m: m })] }; }
  if (key === "rem0") { m = n % 9; return { q: tr("pRem0", { n: n }), opts: [String(m), "9", "1"], ans: String(m), sec: [tr("remC", { m: m })] }; }
  if (key === "mult9") return { q: tr("pMult9"), opts: [tr("oMult10"), tr("oRem9"), tr("oMult9")], ans: tr("oMult9"), sec: [tr("mulC"), tr("oMult9")] };
  if (key === "move") { k = dr(r.a); return { q: tr("pMove", { a: r.a }), opts: [tr("oPlaces", { n: r.a }), tr("oPlaces", { n: k }), tr("oPlaces", { n: 9 })], ans: tr("oPlaces", { n: k }), sec: [tr("oPlaces", { n: k })] }; }
  if (key === "all") {
    uniq = {}; walkNums(r).forEach(function (x) { uniq[dr(x)] = 1; });
    var aa = Object.keys(uniq).length === 9 ? tr("oAll") : tr("oSkip");
    return { q: tr("pAll"), opts: [tr("oTwice"), tr("oAll"), tr("oSkip")], ans: aa, sec: [aa] };
  }
  if (key === "cycle") { c = 9 / gcd(r.a, 9); return { q: tr("pCycle"), opts: ["2", String(c), "9"], ans: String(c), sec: [tr("wCycle", { c: c })] }; }
  if (key === "always") return { q: tr("pAlways"), opts: ["9", String(dr(13)), "13"], ans: String(dr(13)), sec: [tr("wExp2", { r: dr(13) })] };
  return { q: tr("pWhy"), opts: [tr("oWhyB"), tr("oWhyA"), tr("oWhyC")], ans: tr("oWhyA"), sec: [tr("oWhyA"), tr("wExp")] };
}
function lastNum(r, w) { var k = kindOf(r); return k === "fold" ? r.n : k === "walk" ? w.trail[w.trail.length - 1].n : (w.cur ? w.cur.N : 0); }

/* ---- drawing ---- */
function dialDraw(g, w, r, active) {
  var c = [DG.cx, DG.cy], rim = DG.rim, k, a = w.hover != null ? angRoot(w.hover) : curAng(w), rest = !w.sw && w.hover == null, i;
  var fg = grp(g, { "data-fig": "dial" });
  el("circle", { cx: c[0], cy: c[1], r: rim + 38, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, fg);
  el("circle", { cx: c[0], cy: c[1], r: rim - 40, fill: C.accentPale, "fill-opacity": 0.55 }, fg);
  if (w.arc && w.arc.k < 9) el("path", { d: arcXY(c, rim - 62, w.arc.a0, w.arc.a0 + 40 * w.arc.k), fill: "none", stroke: C.purple, "stroke-width": 8, "stroke-linecap": "round", opacity: 0.55 }, fg);
  DG.tok = [];
  for (k = 1; k <= 9; k++) {
    var p = polar(c, rim, angRoot(k)), on = rest && w.ptr === k, hv = w.hover === k, bad = w.bad === k;
    DG.tok.push(p);
    el("circle", { cx: p[0], cy: p[1], r: 33, fill: on ? C.accent : hv ? "#ECEBFD" : "#fff", stroke: bad ? C.coral : hv ? C.purple : on ? "none" : (active ? C.purple : C.hair), "stroke-width": bad || hv ? 7 : 3, "stroke-dasharray": active && !on && !hv && !bad ? "3 8" : null, "stroke-linecap": "round" }, fg);
    txt(fg, String(k), p[0], p[1] + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: on ? "#fff" : C.ink });
  }
  if (w.ptr > 0 || w.hover != null) {
    var tip = polar(c, rim - 44, a), base = polar(c, rim - 84, a), nv = [-(tip[1] - c[1]), tip[0] - c[0]], l = Math.hypot(nv[0], nv[1]) || 1;
    gline(fg, c, tip, C.purple, 12);
    el("path", { d: pathOf([polar(c, rim - 38, a), [base[0] + nv[0] / l * 17, base[1] + nv[1] / l * 17], [base[0] - nv[0] / l * 17, base[1] - nv[1] / l * 17]]), fill: C.purple, stroke: C.purple, "stroke-width": 4, "stroke-linejoin": "round" }, fg);
    DG.knob = polar(c, rim * 0.45, a);
  } else DG.knob = null;
  if (w.arc && rest) for (i = 1; i <= w.arc.k; i++) {   /* the counted hop: shown only after the second miss on a stop */
    var b = polar(c, rim - 62, w.arc.a0 + 40 * i - 20);   /* each number labels its hop (between two places), clear of the pointer at rest */
    el("circle", { cx: b[0], cy: b[1], r: 23, fill: C.purple }, fg);
    txt(fg, String(i), b[0], b[1] + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff" });
  }
  el("circle", { cx: c[0], cy: c[1], r: 21, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, fg);
}
function readout(g, x, y, wd, n) {   /* root / remainder / multiple-of-9 chips, wrapping; only once the round is closed; returns the y below them */
  var items = [tr("rootC", { r: dr(n) }), tr("remC", { m: n % 9 })], cx = x, cy = y;
  if (n % 9 === 0) items.push(tr("mulC"));
  items.forEach(function (s, i) {
    var cw = measure(s, T.label) + 34; if (cx + cw > x + wd + 2 && cx > x) { cx = x; cy += 62; }
    var mul = i === 2; chip(g, cx + cw / 2, cy, s, { size: "label", h: 52, fill: mul ? C.goodPale : C.accentPale, stroke: mul ? C.good : C.accent, ink: mul ? C.goodDark : C.accentDark });
    cx += cw + 12;
  });
  return cy + 26;
}
function rootDot(g, cx, cy, rr, root, own) {
  var dg = grp(g, own ? { "data-own": "1" } : {});
  el("circle", { cx: cx, cy: cy, r: rr, fill: C.accent }, dg);
  txt(dg, String(root), cx, cy + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff" });
}
function chips(g, items, x, y, cols, cw, chh, gx, gy) {   /* a number (or "a, b") with the root the child found in a dot; the newest chip is tinted */
  items.forEach(function (it, i) {
    var px = x + (i % cols) * (cw + gx), py = y + Math.floor(i / cols) * (chh + gy), last = i === items.length - 1;
    el("rect", { x: px, y: py, width: cw, height: chh, rx: chh / 2, fill: last ? C.accentPale : "#fff", stroke: last ? C.accent : C.hair, "stroke-width": 3 }, g);
    txt(g, it.t, px + 18, py + chh / 2 + T.micro * 0.35, { size: "micro", fill: C.ink, maxw: cw - chh - 14, sizes: ["micro"] });
    rootDot(g, px + cw - chh / 2, py + chh / 2, chh / 2 - 6, it.r, true);
  });
}
function trailItems(r, w) { var k = kindOf(r); return k === "walk" ? w.trail.map(function (t) { return { t: String(t.n), r: t.r }; }) : w.tries.map(function (t) { return { t: t.a + ", " + t.b, r: t.r }; }); }
function foldLines(g, lines, x, y, wd, dy) {
  lines.forEach(function (l, j) { txt(g, lineStr(l), x, y + j * dy, { size: "label", maxw: wd - 8, sizes: ["label", "micro"], fill: j === lines.length - 1 ? C.accentDark : C.ink }); });
}
function keyBtn(g, id, x, y, w, label, fn, off, sel) {
  return bbtn(g, id, label, x, y, w, 104, label, fn, { kind: sel ? "primary" : "ghost", size: "xl", sizes: ["xl", "prompt", "label"], disabled: off });
}
function delIcon(g, cx, cy, col) {
  el("path", { d: "M" + (cx - 28) + " " + cy + " l16 -20 h38 v40 h-38 z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, g);
  el("path", { d: "M" + (cx - 4) + " " + (cy - 9) + " l16 18 M" + (cx + 12) + " " + (cy - 9) + " l-16 18", fill: "none", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, g);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var k = kindOf(r);
    if (k === "fold") return { lines: [], buf: "", lmiss: {}, ptr: 0, ang: 0, sw: null, hover: null, drag: false, bad: 0, arc: null };
    if (k === "walk") return { trail: [{ n: r.s, r: dr(r.s) }], smiss: {}, ptr: dr(r.s), ang: angRoot(dr(r.s)), sw: null, hover: null, drag: false, bad: 0, arc: null };
    return { a: null, b: null, tries: [], tmiss: {}, cur: null, ptr: 0, ang: 0, sw: null, hover: null, drag: false, bad: 0, arc: null };
  },
  task: function (r, id) {
    if (isPick(id)) return pickInfo(r, id).q;
    if (id === "fold") return tr(r.n === 489710 ? "tFold" : "tFold2", { n: r.n });
    if (id === "walk") return r.pick === "move" ? tr("tW3", { s: r.s, a: r.a, k: r.k }) : r.pick === "all" ? tr("tW4", { s: r.s, a: r.a, k: r.k }) : tr("tW5", { s: r.s, a: r.a, l: walkNums(r).join(", ") });
    return tr("tExp");
  },
  say: function (r, id, w) {
    if (id === "fold") return tr("sayFold");
    if (id === "walk") return w && w.trail && w.trail.length > r.k ? tr("sayDone") : tr("sayWalk", { n: (w && w.trail ? w.trail[w.trail.length - 1].n : r.s) + r.a });
    return id === "explore" ? tr("sayExp") : tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "fold") return foldDone(r, w) && w.ptr > 0 && !w.sw;
    if (id === "walk") return w.trail.length > r.k && !w.sw;
    if (id === "explore") return w.tries.length >= 3 && !w.sw;
    return true;
  },
  judge: function (r, id, w) {   /* every sum, stop and try was graded as the child made it; Check grades the fold pointer */
    if (id === "fold" && w.ptr !== foldFrom(r, w)) { w.bad = w.ptr; w.ptr = 0; return tr("mPtr"); }
    return null;
  },
  reveal: function (r, id, w) {
    w.sw = null; animUntil = 0; w.bad = 0; w.hover = null;   /* a revealed board is at rest: stop the redraw loop a swing started */
    if (id === "fold") { w.lines = foldChain(r.n).map(function (l, i) { return w.lines[i] || l; }); w.buf = ""; w.ptr = dr(r.n); w.ang = angRoot(w.ptr); }
    if (id === "walk") { while (w.trail.length <= r.k) hop(w, r, w.trail[w.trail.length - 1].n + r.a, false, false); w.arc = null; }
    if (id === "explore") { [[0, 0], [1, 1], [2, 3], [3, 2]].forEach(function (p) { if (w.tries.length < 3 && !w.tries.some(function (t) { return t.a === p[0] && t.b === p[1]; })) addTry(w, p[0], p[1], true); }); w.ptr = dr(13); w.ang = angRoot(w.ptr); }
  },
  onStep: function (r, id, w) { w.arc = null; w.bad = 0; w.hover = null; },
  pick: function (r, id) { var p = pickInfo(r, id); return { opts: p.opts, ans: p.ans }; },
  truth: function (r) { return pickInfo(r, r.steps[r.steps.length - 1]).ans; },
  msg: function (r, id, kind, j) {
    if (isPick(id)) {
      if (kind === "right") return tr("rPick");
      if (kind === "ans") return id === r.steps[r.steps.length - 1] ? tr("ansPick") : tr("ansPickN", { a: pickInfo(r, id).ans });   /* a pick that is not the round's last: the green answer is not drawn */
      return tr("missPick");
    }
    if (kind === "miss") return j;
    if (kind === "ans") return tr("ansDone");
    return id === "fold" ? tr("rFold", { r: dr(r.n) }) : id === "walk" ? tr("rWalk") : tr("rExp");
  },
  hints: function (r, id) {
    if (id === "fold") return [tr("hF1"), tr("hF2"), tr("hF3")];
    if (id === "walk") return [tr("hW1", { a: r.a }), tr("hW2"), tr("hW3", { a: r.a, k: dr(r.a) })];
    if (id === "explore") return [tr("hE1"), tr("hE2"), tr("hE3")];
    return [tr("hP1"), tr("hP2")];
  },
  working: function (r) {
    var out;
    if (r.n) { out = foldChain(r.n).map(lineStr); out.push(tr("wRoot", { r: dr(r.n), m: r.n % 9 })); out.push(r.n % 9 === 0 ? tr("wNine") : tr("wRule")); return out; }
    if (r.k) { out = [tr("wRoots", { l: walkNums(r).map(dr).join(", ") }), tr("wMove", { a: r.a, k: dr(r.a) })]; if (r.pick === "cycle") out.push(tr("wCycle", { c: 9 / gcd(r.a, 9) })); return out; }
    return [tr("wExp"), tr("wExp2", { r: dr(13) })];
  },
  secrets: function (r, id, w) {   /* never on screen while a step is open (bare digits cannot be scanned: the dial shows 1-9 all the time) */
    var k = kindOf(r), n = lastNum(r, w), s = [tr("rootC", { r: dr(n || 9) }), tr("remC", { m: (n || 0) % 9 }), tr("mulC")];
    if (isPick(id)) return s.slice(1).concat(pickInfo(r, id).sec);   /* on a pick the root is the child's own, already checked (a question may name it) */
    if (k === "fold") foldChain(r.n).slice(w.lines.length).forEach(function (l) { if (l.v >= 10) s.push(String(l.v)); });   /* the sums the child has not typed yet */
    if (k === "walk") s.push(tr("oPlaces", { n: dr(r.a) }));
    if (k === "explore") s.push(tr("wExp2", { r: dr(13) }));
    return s;
  },
  selfcheck: function () {   /* every stored answer re-derived by a second route (the rounds are fixed, so one pass is the whole space) */
    var out = [], i, a, b;
    function rem9(n) { var q = 0; while (q * 9 <= n) q++; return n - (q - 1) * 9; }   /* the remainder by repeated subtraction, not by % */
    RR.forEach(function (r, ri) {
      var tag = "round " + (ri + 1);
      if (r.n) {
        var ch = foldChain(r.n), last = ch[ch.length - 1].v, m = rem9(r.n);
        if (last !== (m === 0 ? 9 : m)) out.push(tag + ": the fold of " + r.n + " ends on " + last + ", remainder is " + m);
        ch.forEach(function (l) { if (l.v !== dsum(l.from) || (l.v >= 10) === (l === ch[ch.length - 1])) out.push(tag + ": bad fold line " + lineStr(l)); });
        if (r.n === 489710 && ch.map(function (l) { return l.v; }).join() !== "29,11,2") out.push(tag + ": 489710 should fold 29, 11, 2");
        if (r.n === 4581 && ch.map(function (l) { return l.v; }).join() !== "18,9") out.push(tag + ": 4581 should fold 18, 9");
      }
      if (r.k) {
        var nums = walkNums(r), roots = nums.map(function (x) { var m = rem9(x); return m === 0 ? 9 : m; });
        for (i = 1; i < roots.length; i++) if ((roots[i - 1] - 1 + dr(r.a)) % 9 + 1 !== roots[i]) out.push(tag + ": stop " + nums[i] + " is not " + dr(r.a) + " places on");
        var plan = { 5: "5,7,9,2,4,6", 4: "4,8,3,7,2,6,1,5,9", 7: "7,4,1,7,4" }[r.s];
        if (roots.join() !== plan) out.push(tag + ": roots " + roots.join() + " differ from the plan " + plan);
        if (r.pick === "cycle") { var c = 1; while (c < roots.length && !roots.every(function (x, j) { return j + c >= roots.length || roots[j + c] === x; })) c++; if (String(c) !== pickInfo(r, "pick").ans) out.push(tag + ": the roots repeat after " + c); }
        if (r.pick === "all" && (new Set(roots).size === 9) !== (pickInfo(r, "pick").ans === tr("oAll"))) out.push(tag + ": 'every digit' answer is wrong");
        if (r.pick === "move" && pickInfo(r, "pick").ans !== tr("oPlaces", { n: (roots[1] - roots[0] + 9) % 9 || 9 })) out.push(tag + ": the move answer is wrong");
        var w = ENG.reset(r); ENG.reveal(r, "walk", w); if (w.trail.map(function (t) { return t.r; }).join() !== roots.join()) out.push(tag + ": the revealed trail is wrong");
      }
      if (!r.n && !r.k) { for (a = 0; a <= 9; a++) for (b = 0; b <= 9; b++) { var m2 = rem9(nOf(a, b)); if ((m2 === 0 ? 9 : m2) !== 4 || dr(nOf(a, b)) !== 4) out.push(tag + ": 9a + 36b + 13 with a=" + a + ", b=" + b + " is not root 4"); } }
      r.steps.forEach(function (id) {
        if (!isPick(id)) { var x = ENG.reset(r); if (ENG.ready(r, id, x)) out.push(tag + " " + id + ": the board opens ready"); return; }
        var p = pickInfo(r, id); if (p.opts.indexOf(p.ans) < 0) out.push(tag + " " + id + ": the answer is not an option");
        if (new Set(p.opts).size !== p.opts.length) out.push(tag + " " + id + ": two options are the same");
      });
      if (r.pick === "rem" && pickInfo(r, "pick").ans !== String(rem9(r.n))) out.push(tag + ": remainder answer is wrong");
      if (r.pick === "rem0" && pickInfo(r, "pick").ans !== String(rem9(r.n))) out.push(tag + ": remainder answer is wrong");
    });
    return out;
  },
  snap: function (r, w) {
    var k = kindOf(r), shut = S.closed;
    if (k === "fold") return { number: r.n, sums: w.lines.map(function (l) { return l.v; }), typing: w.buf, pointerAt: w.ptr || null, digitalRoot: shut ? dr(r.n) : null, remainder: shut ? r.n % 9 : null };
    if (k === "walk") return { start: r.s, adding: r.a, numbers: w.trail.map(function (t) { return t.n; }), stops: w.trail.map(function (t) { return t.r; }), pointerAt: w.ptr, remainder: shut ? lastNum(r, w) % 9 : null };
    return { a: w.a, b: w.b, number: w.a != null && w.b != null ? nOf(w.a, w.b) : null, pairsTried: w.tries.length, roots: w.tries.map(function (t) { return t.r; }), pointerAt: w.ptr || null };
  },
  solve: function (r, id, w) {   /* the check scripts' right state for this step (never used in play) */
    if (isPick(id)) return;
    if (id === "fold") { w.lines = foldChain(r.n); w.buf = ""; w.ptr = dr(r.n); w.ang = angRoot(w.ptr); w.sw = null; }
    if (id === "walk") { w.sw = null; while (w.trail.length <= r.k) hop(w, r, w.trail[w.trail.length - 1].n + r.a, false, false); }
    if (id === "explore") { w.sw = null; [[0, 0], [1, 1], [2, 3], [3, 2]].forEach(function (p) { if (w.tries.length < 3 && !w.tries.some(function (t) { return t.a === p[0] && t.b === p[1]; })) addTry(w, p[0], p[1], false); }); w.ptr = dr(13); w.ang = angRoot(w.ptr); }
  },
  wrong: function (r, id, w) {   /* the fold pointer on the wrong digit (the only thing Check grades); walk / explore grade each tap as it is made */
    if (id === "fold") { w.lines = foldChain(r.n); w.buf = ""; w.sw = null; w.ptr = dr(r.n) % 9 + 1; w.ang = angRoot(w.ptr); }
  },
  introArt: function (g, x, y, w, h) {
    var c = [x + w / 2, y + h / 2], k; el("circle", { cx: c[0], cy: c[1], r: 120, fill: "#fff", stroke: C.hair, "stroke-width": 4 }, g);
    for (k = 1; k <= 9; k++) { var p = polar(c, 92, angRoot(k)); el("circle", { cx: p[0], cy: p[1], r: 17, fill: C.accentPale }, g); }
    gline(g, c, polar(c, 76, angRoot(2)), C.purple, 9);
  },
  guideKey: function (r) { return kindOf(r); },
  guide: function (r) {
    var k = kindOf(r), G = k === "fold" ? [["keys", "gKeys"], ["dial", "gDial"], ["check", "gCheck"]] : k === "walk" ? [["dial", "gTap"], ["drag", "gDrag"], ["check", "gCheck"]] : [["ab", "gAB"], ["dial", "gTapE"], ["check", "gCheck"]];
    return G.map(function (x) { return { pic: x[0], t: tr(x[1]) }; });
  },
  guideArt: function (g, pic, cx, cy) {
    var k, c = [cx, cy];
    if (pic === "keys") {
      ["2", "9", tr("okK")].forEach(function (s, j) { var w = j === 2 ? 120 : 70, x = cx - 140 + (j === 2 ? 160 : j * 80); el("rect", { x: x, y: cy - 35, width: w, height: 70, rx: 16, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g); txt(g, s, x + w / 2, cy + 12, { size: "label", anchor: "middle", fill: C.accent, maxw: w - 10 }); });
    } else if (pic === "dial" || pic === "drag") {
      el("circle", { cx: cx, cy: cy, r: 66, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      for (k = 1; k <= 9; k++) { var p = polar(c, 50, angRoot(k)); el("circle", { cx: p[0], cy: p[1], r: 11, fill: k === 3 ? C.accent : "#fff", stroke: k === 3 ? "none" : C.purple, "stroke-width": 2 }, g); }
      gline(g, c, polar(c, 34, angRoot(pic === "drag" ? 1 : 3)), C.purple, 6);
      if (pic === "drag") { var q = polar(c, 22, angRoot(1)); el("circle", { cx: q[0], cy: q[1], r: 9, fill: C.purple, stroke: "#fff", "stroke-width": 3 }, g); turnIcon(g, cx + 96, cy - 20, C.purple, true, 1.2); }
      else { var t = polar(c, 50, angRoot(3)); el("circle", { cx: t[0], cy: t[1], r: 20, fill: "none", stroke: C.purple, "stroke-width": 4 }, g); }
    } else if (pic === "ab") {
      ["a", "b"].forEach(function (s, j) { var yy = cy - 34 + j * 64; txt(g, s, cx - 120, yy + 12, { size: "label", anchor: "middle", fill: C.ink }); for (k = 0; k < 3; k++) { var on = k === (j ? 2 : 1); el("rect", { x: cx - 90 + k * 64, y: yy - 26, width: 54, height: 52, rx: 12, fill: on ? C.accentPale : "#fff", stroke: on ? C.accent : C.hair, "stroke-width": 3 }, g); txt(g, String(k), cx - 63 + k * 64, yy + 11, { size: "micro", anchor: "middle", fill: C.accent }); } });
    } else {
      el("rect", { x: cx - 112, y: cy - 30, width: 150, height: 60, rx: 30, fill: "url(#gAccent)" }, g); txt(g, tr("check"), cx - 37, cy + 11, { size: "micro", anchor: "middle", fill: "#fff", maxw: 130 });
      el("circle", { cx: cx + 84, cy: cy, r: 28, fill: C.good }, g); tickMark(g, cx + 84, cy + 2, 26, "#fff");
    }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (isPick(id) || w.sw) return;
    if (kind === "down" && name === "knob") { w.drag = true; w.hover = null; }
    else if (kind === "move" && w.drag) {
      if (dist([x, y], [DG.cx, DG.cy]) < 36) return;
      var k = ((Math.round((angOf([DG.cx, DG.cy], [x, y]) + 90) / 40) % 9) + 9) % 9 || 9;
      if (k !== w.hover) { w.hover = k; sfx.tick(); }
    } else if (kind === "up" || kind === "cancel") {
      var h = w.hover; w.hover = null;
      if (w.drag && kind === "up" && moved && h != null) { w.drag = false; place(h, true); return; }
      w.drag = false;
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), kind = kindOf(r), rim = clampN(bh / 2 - 76, 140, 195), cx = 78 + rim, x0 = cx + rim + 74, wd = bw - 44 - x0;
    DG.cx = cx; DG.cy = bh / 2; DG.rim = rim; DG.x0 = x0; DG.wd = wd;
    var open = !pk && !S.closed, ky2 = bh - 30 - 104, ky1 = ky2 - 114, j;
    var active = open && (kind === "walk" ? w.trail.length <= r.k : kind === "fold" ? foldDone(r, w) : (w.a != null && w.b != null && w.tries.length < 3));
    dialDraw(g, w, r, active && !w.sw);
    if (pk) {   /* the recap beside the dial: what the child made; root / remainder only once the round is closed */
      if (kind === "fold") { foldLines(g, w.lines, x0, 62, wd, 44); if (S.closed) readout(g, x0, 62 + w.lines.length * 44 + 28, wd, r.n); }
      else { var by = S.closed ? readout(g, x0, 56, wd, lastNum(r, w)) + 24 : 40; chips(g, trailItems(r, w), x0, by, 3, 150, 52, 10, 8); }
    } else if (kind === "fold") {
      /* the child's lines: "4 + 8 + 9 + 7 + 1 + 0 = [ ]"; the next line appears only after the child's sum is right */
      var nl = w.lines.length + (foldDone(r, w) ? 0 : 1), pitch = Math.min(80, (ky1 - 24 - 30) / Math.max(3, nl));
      for (j = 0; j < nl; j++) {
        var ln = w.lines[j], from = j === 0 ? r.n : w.lines[j - 1].v, ly = 30 + j * pitch, bh2 = pitch - 12, ex = plusStr(from) + " =";
        var et = txt(g, ex, x0, ly + bh2 / 2 + T.prompt * 0.35, { size: "prompt", maxw: wd - 150, sizes: ["prompt", "label"], fill: C.ink });
        var ew = Math.min(wd - 150, measure(ex, +et.getAttribute("font-size"))), bx = x0 + ew + 16, cur = !ln;
        var vg = grp(g, { "data-own": "1" });
        el("rect", { x: bx, y: ly, width: 120, height: bh2, rx: 14, fill: cur ? "#ECEBFD" : ln.shown ? C.warmPale : "#fff", stroke: cur ? C.purple : ln.shown ? C.warm : C.accent, "stroke-width": cur ? 5 : 3 }, vg);
        var vs = cur ? w.buf : String(ln.v);
        if (vs) txt(vg, vs, bx + 60, ly + bh2 / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: cur ? C.purple : ln.shown ? C.warmDark : C.accentDark });
        if (cur && !S.closed) el("line", { x1: bx + 60 + (vs ? measure(vs, T.prompt) / 2 + 6 : 0), y1: ly + 12, x2: bx + 60 + (vs ? measure(vs, T.prompt) / 2 + 6 : 0), y2: ly + bh2 - 12, stroke: C.purple, "stroke-width": 3 }, vg);
      }
      var done = foldDone(r, w), offAll = S.closed || done || !!w.sw;
      for (j = 1; j <= 6; j++) keyBtn(g, "k:" + j, x0 + (j - 1) * 114, ky1, 104, String(j), (function (kk) { return function () { typeKey(kk); }; })(String(j)), offAll || w.buf.length >= 2);
      ["7", "8", "9", "0"].forEach(function (s, i) { keyBtn(g, "k:" + s, x0 + i * 114, ky2, 104, s, function () { typeKey(s); }, offAll || w.buf.length >= 2); });
      var dOff = offAll || !w.buf, db = bbtn(g, "k:del", "delete", x0 + 4 * 114, ky2, 104, 104, null, function () { typeKey("del"); }, { kind: "ghost", disabled: dOff });
      delIcon(db, x0 + 4 * 114 + 52, ky2 + 52, dOff ? C.inkSoft : C.accent);
      bbtn(g, "k:ok", "OK", x0 + 5 * 114, ky2, Math.min(220, wd - 5 * 114), 104, tr("okK"), function () { typeKey("ok"); }, { kind: "primary", size: "prompt", disabled: offAll || !w.buf });
    } else if (kind === "walk") {
      var t2 = tr("addN", { a: r.a }), w2 = Math.max(200, measure(t2, T.label) + 34), nx = w.trail.length <= r.k ? w.trail[w.trail.length - 1].n + r.a : null;
      chip(g, x0 + w2 / 2, 66, t2, { size: "label", h: 56, minw: 200, fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
      if (nx != null) chip(g, x0 + w2 + 16 + (measure(tr("whereN", { n: nx }), T.label) + 34) / 2, 66, tr("whereN", { n: nx }), { size: "label", h: 56, fill: "#ECEBFD", stroke: C.purple, ink: C.ink });
      txt(g, tr("trailW"), x0, 146, { size: "micro", weight: REG, fill: C.inkSoft });
      var nums = walkNums(r), cw = Math.min(166, (wd - 40) / 5), ch = 60;
      nums.forEach(function (n, i) {   /* every number of the walk, in order; a dot holds the stop the child found */
        var px = x0 + (i % 5) * (cw + 10), py = 164 + Math.floor(i / 5) * (ch + 10), t = w.trail[i], nextOne = i === w.trail.length;
        el("rect", { x: px, y: py, width: cw, height: ch, rx: ch / 2, fill: nextOne ? "#ECEBFD" : "#fff", stroke: nextOne ? C.purple : t ? C.accent : C.hair, "stroke-width": nextOne ? 5 : 3 }, g);
        txt(g, String(n), px + 18, py + ch / 2 + T.micro * 0.35, { size: "micro", fill: t || nextOne ? C.ink : C.inkSoft, maxw: cw - ch - 10, sizes: ["micro"] });
        if (t) rootDot(g, px + cw - ch / 2, py + ch / 2, ch / 2 - 7, t.r, true);
        else el("circle", { cx: px + cw - ch / 2, cy: py + ch / 2, r: ch / 2 - 9, fill: "none", stroke: nextOne ? C.purple : C.hair, "stroke-width": 3, "stroke-dasharray": "3 7", "stroke-linecap": "round" }, g);
      });
    } else {
      var off = S.closed || !!w.sw || w.tries.length >= 3, haveN = w.a != null && w.b != null;
      var fl = "9 × " + (w.a != null ? w.a : "a") + " + 36 × " + (w.b != null ? w.b : "b") + " + 13" + (haveN ? " = " + nOf(w.a, w.b) : "");
      var fg2 = grp(g, { "data-own": "1" }); txt(fg2, fl, x0, 74, { size: "prompt", maxw: wd, sizes: ["prompt", "label"] });
      var tl = tr("triedW"), tx = x0 + measure(tl, T.micro, REG) + 16, cy0 = ky1 - 16 - 52;
      if (w.cur && w.tries.length) foldLines(grp(g, { "data-own": "1" }), w.cur.lines, x0, 124, wd, 40);
      txt(g, tl, x0, cy0 + 26 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft });
      chips(g, trailItems(r, w).slice(-3), tx, cy0, 3, 150, 52, 10, 0);
      [["a", ky1], ["b", ky2]].forEach(function (row) {
        txt(g, row[0] + " =", x0, row[1] + 52 + T.prompt * 0.35, { size: "prompt", fill: C.ink });
        AB.forEach(function (v, i) { keyBtn(g, row[0] + ":" + v, x0 + 96 + i * 114, row[1], 104, String(v), function () { setAB(row[0], v); }, off, w[row[0]] === v); });
      });
    }
    /* the hit targets and the drag knob go LAST, so nothing drawn later can sit on top of them */
    if (open) {
      DG.tok.forEach(function (p, j) {
        var hg = grp(g, { class: "btn" }); el("circle", { cx: p[0], cy: p[1], r: 54, fill: "transparent" }, hg);
        mkTap(hg, "dig:" + (j + 1), "digit " + (j + 1), A((function (kk) { return function () { place(kk, false); }; })(j + 1)), false);
      });
      if (DG.knob && active && !w.sw) {
        var kg = grp(g, { "data-drag": "knob" });
        el("circle", { cx: DG.knob[0], cy: DG.knob[1], r: 46, fill: "transparent" }, kg);
        el("circle", { cx: DG.knob[0], cy: DG.knob[1], r: 20, fill: C.purple, stroke: "#fff", "stroke-width": 5 }, kg);
      }
    }
  },
  geo: function () { var w = S.w; return { tok: DG.tok, cx: DG.cx, cy: DG.cy, rim: DG.rim, knob: DG.knob, ptr: w.ptr, lines: w.lines && w.lines.length, trail: w.trail && w.trail.length, tries: w.tries && w.tries.length, bad: w.bad }; },
  pillKeys: { sayFold: 0, sayWalk: { n: 489 }, sayExp: 0, sayPick: 0, sayDone: 0, mType: 0, mFirst: 0, mMore: { s: 29 }, mDial: 0, mDial2: 0, mLine: { v: 28 }, mFill: { s: 29 }, mPtr: 0,
    mGood: { n: 139, r: 4 }, mOff: { n: 36, g: 6, a: 11 }, mLand: { a: 11, k: 2 }, mNeedAB: 0, mAB: { n: 193 }, mTryOff: { n: 193, g: 5 }, mTryShow: { n: 193, r: 4 }, mSame: 0,
    rFold: { r: 9 }, rWalk: 0, rExp: 0, rPick: 0, missPick: 0, ansPick: 0, ansPickN: { a: "A multiple of 9" }, ansDone: 0, hF1: 0, hF2: 0, hF3: 0, hW1: { a: 11 }, hW2: 0, hW3: { a: 11, k: 2 }, hE1: 0, hE2: 0, hE3: 0, hP1: 0, hP2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "digital_root_dial" });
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
