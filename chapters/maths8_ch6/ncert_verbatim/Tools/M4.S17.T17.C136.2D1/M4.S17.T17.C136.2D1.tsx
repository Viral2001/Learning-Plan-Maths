// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch6_viral_newtools/class8_ch6_identity_match_sort.html ("Identity Match Sort", M4.S17.T17.C136.2D1; the HTML's own id was class8_ch6_identity_match_sort).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S17.T17.C136.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Identity Match Sort board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Identity Match Sort"></svg>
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
/* Identity Match Sort · M4.S17.T17.C136.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 6 We Distribute, Yet Things Multiply.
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
var TOOL_ID = "M4.S17.T17.C136.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Identity Match Sort
// KEY: identity_match_sort
// PICS: hero_matchsort

/* NCERT Class 8 ch 6 (algebraic expressions and identities): choose an identity by the STRUCTURE of an expression.
   Learning object: four bins - (a+b)^2, (a-b)^2, (a+b)(a-b) and "none of these" - and a table of expression cards x^2 + bx + c.
   The child drags each card to a bin, presses Check (right cards lock, wrong ones travel back with "Look at the card again"),
   and flips a middle sign to watch a card change bin. The test by expansion of every card is the round's worked solution (the ? card,
   only after the round closes) - never on the sort board, where it would give the bin and the next pick's answer away.
   Every bin and check line is COMPUTED from the card's two numbers (b, c) by one structural matcher, binOf(). */
Object.assign(STR, {
  title: ["Identity Match Sort", "सर्वसमिका मिलाओ और छाँटो", "નિત્યસમ મેળવો અને ગોઠવો"],
  blurb: ["Sort each expression into the identity it fits.", "हर व्यंजक को उसकी सर्वसमिका में रखो।", "દરેક પદાવલિને તેના નિત્યસમમાં મૂકો."],
  finishTitle: ["Expressions sorted by structure", "बनावट से छाँटे गए व्यंजक", "બંધારણથી ગોઠવેલી પદાવલિઓ"],
  bSum: ["square of a sum", "योग का वर्ग", "સરવાળાનો ચોરસ"],
  bDiff: ["square of a difference", "अंतर का वर्ग", "તફાવતનો ચોરસ"],
  bProd: ["difference of squares", "वर्गों का अंतर", "ચોરસનો તફાવત"],
  bNone: ["none of these", "इनमें से कोई नहीं", "આમાંથી એકેય નહીં"],
  none: ["None", "कोई नहीं", "એકેય નહીં"],
  tNone: ["fits no identity", "कोई सर्वसमिका नहीं", "કોઈ નિત્યસમ નહીં"],
  tPickP: ["Look at the cards. Which identity bin gets the fewest?", "कार्ड देखो। किस सर्वसमिका में सबसे कम कार्ड आएँगे?", "કાર્ડ જુઓ. કયા નિત્યસમમાં સૌથી ઓછાં કાર્ડ આવશે?"],
  tSort: ["Drag each card to the identity it fits.", "हर कार्ड को उसकी सर्वसमिका में खींचो।", "દરેક કાર્ડને તેના નિત્યસમમાં ખેંચો."],
  tPickF: ["{a} and {b} look alike. What decides the bin?", "{a} और {b} एक-से दिखते हैं। डिब्बा क्या तय करता है?", "{a} અને {b} સરખાં લાગે છે. ખાનું શું નક્કી કરે છે?"],
  tFlip: ["Flip the middle sign of {e}. Watch where it goes.", "{e} का बीच का चिह्न पलटो। देखो यह कहाँ जाता है।", "{e} ની વચ્ચેની નિશાની ફેરવો. જુઓ તે ક્યાં જાય છે."],
  tPickM: ["The last term of {e} is {k}². Which middle term fits (a + b)²?", "{e} का अंतिम पद {k}² है। (a + b)² के लिए बीच का पद क्या हो?", "{e} નું છેલ્લું પદ {k}² છે. (a + b)² માટે વચ્ચેનું પદ શું હોય?"],
  tPickK: ["{e} fits an identity. Which whole number is squared in its last term?", "{e} एक सर्वसमिका में आता है। अंतिम पद किस पूर्ण संख्या का वर्ग है?", "{e} એક નિત્યસમમાં બેસે છે. છેલ્લું પદ કઈ પૂર્ણ સંખ્યાનો ચોરસ છે?"],
  tPickT: ["Which card has the biggest square root in its last term?", "किस कार्ड के अंतिम पद का वर्गमूल सबसे बड़ा है?", "કયા કાર્ડના છેલ્લા પદનું વર્ગમૂળ સૌથી મોટું છે?"],
  sayPickP: ["Read all the cards, then choose.", "सब कार्ड पढ़ो, फिर चुनो।", "બધાં કાર્ડ વાંચો, પછી પસંદ કરો."],
  saySort: ["Drag each card to a bin.", "हर कार्ड को एक डिब्बे में खींचो।", "દરેક કાર્ડને એક ખાનામાં ખેંચો."],
  sayPickF: ["Look at what changes between the two.", "देखो दोनों में क्या बदला है।", "જુઓ બંનેમાં શું બદલાયું છે."],
  sayFlip: ["Press Flip and watch the card move.", "पलटो दबाओ और कार्ड को चलते देखो।", "ફેરવો દબાવો અને કાર્ડને ખસતું જુઓ."],
  sayPickM: ["Read the last term first.", "पहले अंतिम पद पढ़ो।", "પહેલાં છેલ્લું પદ વાંચો."],
  sayPickK: ["Look at the last term only.", "बस अंतिम पद को देखो।", "ફક્ત છેલ્લું પદ જુઓ."],
  sayPickT: ["Compare the last terms of the cards.", "कार्डों के अंतिम पदों की तुलना करो।", "કાર્ડનાં છેલ્લાં પદોની સરખામણી કરો."],
  mPlaced: ["{n} of {t} cards placed.", "{t} में से {n} कार्ड रखे।", "{t} માંથી {n} કાર્ડ મૂક્યાં."],
  mAll: ["All placed. Press Check.", "सब रख दिए। जाँचें दबाओ।", "બધાં મૂક્યાં. તપાસો દબાવો."],
  mBack: ["Card back on the table.", "कार्ड मेज़ पर लौट आया।", "કાર્ડ ટેબલ પર પાછું આવ્યું."],
  rSort: ["All sorted! Structure decided every card.", "सब छँट गए! बनावट ने हर कार्ड तय किया।", "બધાં ગોઠવાયાં! બંધારણે બધું નક્કી કર્યું."],
  rPickP: ["Right! It gets {n} cards.", "सही! उसमें {n} कार्ड आते हैं।", "સાચું! તેમાં {n} કાર્ડ આવે છે."],
  rPickF: ["Yes! The sign between the squares decides.", "हाँ! वर्गों के बीच का चिह्न तय करता है।", "હા! ચોરસોની વચ્ચેની નિશાની નક્કી કરે છે."],
  rFlip: ["Now {e}: it joins {f}.", "अब {e}: यह {f} में गया।", "હવે {e}: તે {f} માં ગયું."],
  rPickM: ["Yes! The middle term must be {m}x.", "हाँ! बीच का पद {m}x होना चाहिए।", "હા! વચ્ચેનું પદ {m}x હોવું જોઈએ."],
  rPickK: ["Right! {c} = {k} × {k}.", "सही! {c} = {k} × {k}।", "સાચું! {c} = {k} × {k}."],
  rPickT: ["Yes! {e} has the biggest root, {k}.", "हाँ! {e} का मूल सबसे बड़ा, {k}, है।", "હા! {e} નું મૂળ સૌથી મોટું, {k}, છે."],
  missPick: ["Not quite. Look at the card again.", "ठीक नहीं। कार्ड फिर से देखो।", "બરાબર નથી. કાર્ડ ફરી જુઓ."],
  missOne: ["Look at the card again.", "कार्ड फिर से देखो।", "કાર્ડ ફરી જુઓ."],
  missMany: ["Look at the cards again.", "कार्डों को फिर से देखो।", "કાર્ડ ફરીથી જુઓ."],
  ansSort: ["The cards are shown in their bins.", "कार्ड अपने डिब्बों में दिखाए हैं।", "કાર્ડ તેમના ખાનામાં બતાવ્યાં છે."],
  ansFlip: ["The card is flipped. See where it went.", "कार्ड पलट दिया। देखो कहाँ गया।", "કાર્ડ ફેરવી દીધું. જુઓ ક્યાં ગયું."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hP1: ["Imagine sorting every card first.", "पहले मन में हर कार्ड छाँटो।", "પહેલાં મનમાં દરેક કાર્ડ ગોઠવો."],
  hP2: ["Check each card's signs and last term.", "हर कार्ड के चिह्न और अंतिम पद देखो।", "દરેક કાર્ડની નિશાનીઓ અને છેલ્લું પદ જુઓ."],
  hP3: ["Count how many cards fit each identity.", "गिनो हर सर्वसमिका में कितने कार्ड आते हैं।", "ગણો દરેક નિત્યસમમાં કેટલાં કાર્ડ આવે છે."],
  hS1: ["Count the terms: two or three?", "पद गिनो: दो या तीन?", "પદ ગણો: બે કે ત્રણ?"],
  hS2: ["Are the first and last terms squares?", "क्या पहला और अंतिम पद वर्ग हैं?", "શું પહેલું અને છેલ્લું પદ ચોરસ છે?"],
  hS3: ["Two terms: the sign. Three: the middle term.", "दो पद: चिह्न। तीन पद: बीच का पद।", "બે પદ: નિશાની. ત્રણ પદ: વચ્ચેનું પદ."],
  hF1: ["Put the two cards side by side.", "दोनों कार्ड साथ-साथ रखकर देखो।", "બંને કાર્ડ સાથે રાખીને જુઓ."],
  hF2: ["Spot the one symbol that differs.", "वह एक चिह्न ढूँढो जो अलग है।", "જે એક ચિહ્ન અલગ છે તે શોધો."],
  hF3: ["Is it a sum or a difference of squares?", "यह वर्गों का योग है या अंतर?", "આ ચોરસનો સરવાળો છે કે તફાવત?"],
  hFl1: ["Press Flip and look at the card.", "पलटो दबाओ और कार्ड देखो।", "ફેરવો દબાવો અને કાર્ડ જુઓ."],
  hFl2: ["Only the middle sign changes.", "सिर्फ़ बीच का चिह्न बदलता है।", "ફક્ત વચ્ચેની નિશાની બદલાય છે."],
  hFl3: ["Match the new sign to a bin's pattern.", "नए चिह्न को किसी डिब्बे के रूप से मिलाओ।", "નવી નિશાનીને કોઈ ખાનાની ભાત સાથે મેળવો."],
  hM1: ["Which number squared is the last term?", "किस संख्या का वर्ग अंतिम पद है?", "કઈ સંખ્યાનો ચોરસ છેલ્લું પદ છે?"],
  hM2: ["The middle term is twice a product.", "बीच का पद एक गुणनफल का दुगुना है।", "વચ્ચેનું પદ એક ગુણાકારનું બમણું છે."],
  hM3: ["Double the root, then compare.", "मूल को दुगुना करो, फिर तुलना करो।", "મૂળને બમણું કરો, પછી સરખાવો."],
  hK1: ["Which number times itself is the last term?", "कौन-सी संख्या का खुद से गुणा अंतिम पद है?", "કઈ સંખ્યાનો પોતાની સાથે ગુણાકાર છેલ્લું પદ?"],
  hK2: ["Square a few numbers and compare.", "कुछ संख्याओं के वर्ग निकालकर मिलाओ।", "થોડી સંખ્યાઓના ચોરસ કાઢીને સરખાવો."],
  hK3: ["{j} × {j} = {jj}, which is too big.", "{j} × {j} = {jj}, यह बहुत बड़ा है।", "{j} × {j} = {jj}, તે બહુ મોટું છે."],
  hT1: ["First find the cards that fit an identity.", "पहले सर्वसमिका वाले कार्ड ढूँढो।", "પહેલાં નિત્યસમવાળાં કાર્ડ શોધો."],
  hT2: ["Find the root of each last term.", "हर अंतिम पद का वर्गमूल निकालो।", "દરેક છેલ્લા પદનું વર્ગમૂળ કાઢો."],
  hT3: ["Compare those roots. Take the biggest.", "उन मूलों की तुलना करो। सबसे बड़ा लो।", "તે મૂળની સરખામણી કરો. સૌથી મોટું લો."],
  midSign: ["Middle sign:", "बीच का चिह्न:", "વચ્ચેની નિશાની:"],
  flipW: ["Flip", "पलटो", "ફેરવો"],
  wLast: ["Last term: {c} = {k} × {k}", "अंतिम पद: {c} = {k} × {k}", "છેલ્લું પદ: {c} = {k} × {k}"],
  wLastQ: ["Last term: {c} = ? × ?", "अंतिम पद: {c} = ? × ?", "છેલ્લું પદ: {c} = ? × ?"],
  wMid: ["Middle term on the card: {b}x", "कार्ड पर बीच का पद: {b}x", "કાર્ડ પર વચ્ચેનું પદ: {b}x"],
  oSign: ["The sign between", "बीच का चिह्न", "વચ્ચેની નિશાની"],
  oTerms: ["Number of terms", "पदों की संख्या", "પદની સંખ્યા"],
  oHasX: ["Having x²", "x² का होना", "x² હોવું"]
});

var MN = "−", SQ = "²";
var BCOL = [{ c: C.accent, p: C.accentPale }, { c: C.purple, p: "#EDECFD" }, { c: "#14808A", p: "#E0F3F4" }, { c: "#5B6475", p: "#EEF0F3" }];
var BK = ["bSum", "bDiff", "bProd", "bNone"];
var BFORM = ["(a + b)" + SQ, "(a " + MN + " b)" + SQ, "(a + b)(a " + MN + " b)", null];
var BTEST = ["a" + SQ + " + 2ab + b" + SQ, "a" + SQ + " " + MN + " 2ab + b" + SQ, "a" + SQ + " " + MN + " b" + SQ, null];
function formOf(i) { return i === 3 ? tr("none") : BFORM[i]; }
function testOf(i) { return i === 3 ? tr("tNone") : BTEST[i]; }

/* a card is [b, c] = x^2 + b x + c. isq(n) = the whole-number root of n (0 if n is not a perfect square). */
function isq(n) { var k = Math.round(Math.sqrt(n)); return n > 0 && k * k === n ? k : 0; }
function binOf(c) {   /* THE structural matcher: 0 (a+b)^2, 1 (a-b)^2, 2 (a+b)(a-b), 3 none of these */
  var b = c[0], k;
  if (b === 0) return c[1] < 0 && isq(-c[1]) ? 2 : 3;
  k = isq(c[1]);
  return k && Math.abs(b) === 2 * k ? (b > 0 ? 0 : 1) : 3;
}
function binsOf(c) { return [binOf(c)]; }   /* every bin that is acceptable for the card (one reading in every set here) */
function rootOf(c) { return isq(Math.abs(c[1])); }
function ex(c) { return "x" + SQ + (c[0] ? (c[0] > 0 ? " + " : " " + MN + " ") + Math.abs(c[0]) + "x" : "") + (c[1] < 0 ? " " + MN + " " + (-c[1]) : " + " + c[1]); }
function guess(c) {   /* the product a child would write from the card, expanded: tells whether the claim holds */
  var b = c[0], k = Math.max(1, Math.round(Math.sqrt(Math.abs(c[1])))), f, e;
  if (b === 0) { f = "(x " + MN + " " + k + ")(x + " + k + ")"; e = [0, -k * k]; }
  else if (b > 0) { f = "(x + " + k + ")" + SQ; e = [2 * k, k * k]; }
  else { f = "(x " + MN + " " + k + ")" + SQ; e = [-2 * k, k * k]; }
  return { f: f, text: f + " = " + ex(e), ok: e[0] === b && e[1] === c[1], e: e };
}
function workLine(c) { var q = guess(c); return q.ok ? ex(c) + " = " + q.f : q.text + " ≠ " + ex(c); }   /* the test by expansion, for the ? card after the round */
function perm(base, ord) { return ord.map(function (i) { return base[i]; }); }

var RR = [
  { steps: ["pickP", "sort", "pickF"], cards: [[6, 9], [8, 16], [0, -9], [0, -16], [0, 9]], pf: [2, 4], ordF: [1, 0, 2] },
  { steps: ["sort", "flip"], cards: [[-6, 9], [10, 25], [-4, 4], [0, -25]], f: 1 },
  { steps: ["sort", "pickM"], cards: [[5, 9], [0, -5], [0, 25], [14, 49], [0, -49]], pm: 0, ordM: [0, 1, 2] },
  { steps: ["sort", "pickK"], cards: [[0, -81], [12, 36], [-14, 49], [0, 49], [0, -36]], pk: 0, ordK: [1, 2, 0] },
  { steps: ["sort", "pickK", "pickM"], cards: [[0, -121], [22, 121], [-16, 64], [7, 16], [0, 16]], pk: 1, pm: 3, ordK: [2, 0, 1], ordM: [1, 2, 0] },
  { steps: ["sort", "pickT"], cards: [[0, -100], [16, 64], [-12, 36], [0, 36], [0, -49]], ordT: [1, 2, 0] }
];

var BG = { bins: [], slots: [] };   /* the board geometry of the current frame: the pointer handler and geo() read it */
function layout(bw, bh, n, full) {   /* full = the sort board (no strip under the table): the bins take the strip's height */
  var x0 = 44, inner = bw - 88, gap = 14, bwid = (inner - 3 * gap) / 4, i, sw, tot, sx, ty = full ? bh - 138 : bh - 190;
  BG.bins = []; for (i = 0; i < 4; i++) BG.bins.push({ x: x0 + i * (bwid + gap), y: 44, w: bwid, h: full ? bh - 212 : 272 });
  sw = Math.min(270, (inner - (n - 1) * 12) / n); tot = n * sw + (n - 1) * 12; sx = x0 + (inner - tot) / 2;
  BG.slots = []; for (i = 0; i < n; i++) BG.slots.push({ x: sx + i * (sw + 12), y: ty, w: sw, h: 104 });
}
function binAt(x, y) { var i, b; for (i = 0; i < BG.bins.length; i++) { b = BG.bins[i]; if (x >= b.x - 6 && x <= b.x + b.w + 6 && y >= b.y - 6 && y <= b.y + b.h + 6) return i; } return -1; }
function nPlaced(w) { var n = 0; w.at.forEach(function (a) { if (a >= 0) n++; }); return n; }
function binList(w, i, flipStep) {   /* indices of the cards sitting in bin i */
  var out = []; w.cards.forEach(function (c, j) { if ((flipStep ? binOf(c) : w.at[j]) === i) out.push(j); }); return out;
}
function linePos(i, li) { var b = BG.bins[i]; return [b.x + 52, b.y + 170 + li * 40]; }
function placeCard(w, i, bin) {
  w.at[i] = bin; sfx.pop(); var n = nPlaced(w);
  say(n >= w.cards.length ? tr("mAll") : tr("mPlaced", { n: n, t: w.cards.length }), "info");
}
function flipNow(r, w, anim) {
  var c = w.cards[r.f], from = binOf(c); w.cards[r.f] = [-c[0], c[1]];
  if (anim) { w.fl = { t0: now(), from: from }; tween(620); sfx.fold(); }
}
function flipped(r, w) { return w.cards[r.f][0] !== r.cards[r.f][0]; }
function minBin(r) {   /* the identity bin (0..2) that gets the fewest cards */
  var cnt = [0, 0, 0, 0]; r.cards.forEach(function (c) { cnt[binOf(c)]++; });
  var best = 0, i; for (i = 1; i < 3; i++) if (cnt[i] < cnt[best]) best = i;
  return { bin: best, n: cnt[best] };
}
function topCards(r) {   /* the three identity cards with the biggest roots, smallest first */
  return r.cards.filter(function (c) { return binOf(c) < 3; }).sort(function (a, b) { return rootOf(a) - rootOf(b); }).slice(-3);
}

/* ---- drawing ---- */
function cardShape(g, x, y, w, h, o) {
  o = o || {};
  el("rect", { x: x + 4, y: y + 7, width: w, height: h, rx: 18, fill: "#1D2330", "fill-opacity": 0.14 }, g);
  el("rect", { x: x, y: y, width: w, height: h, rx: 18, fill: o.fill || "#fff", stroke: o.stroke || C.hair, "stroke-width": o.sw || 3 }, g);
}
function cardText(g, s, cx, cy, w, o) { o = o || {}; txt(g, s, cx, cy + T.label * 0.35, { size: "label", anchor: "middle", fill: o.fill || C.ink, maxw: w - 24, sizes: ["label", "micro"] }); }
function bigCard(g, cx, y, w, h, s, col) {
  el("rect", { x: cx - w / 2 + 4, y: y + 7, width: w, height: h, rx: 22, fill: "#1D2330", "fill-opacity": 0.12 }, g);
  el("rect", { x: cx - w / 2, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: col || C.hair, "stroke-width": 4 }, g);
  txt(g, s, cx, y + h / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink, maxw: w - 30, sizes: ["xl", "speech", "prompt"] });
}
function drawBins(g, w, flipStep, hover, r) {
  var i, ft = w.fl ? clampN((now() - w.fl.t0) / 560, 0, 1) : 1, moving = flipStep && w.fl && ft < 1 ? r.f : -1;
  for (i = 0; i < 4; i++) {
    var b = BG.bins[i], col = BCOL[i], list = binList(w, i, flipStep), cx = b.x + b.w / 2, li, shown;
    el("rect", { x: b.x, y: b.y, width: b.w, height: b.h, rx: 22, fill: col.p, stroke: hover === i ? C.accentDark : col.c, "stroke-width": hover === i ? 8 : 4 }, g);
    txt(g, formOf(i), cx, b.y + 36, { size: "label", anchor: "middle", fill: col.c, maxw: b.w - 24, sizes: ["label", "micro"] });
    txt(g, tr(BK[i]), cx, b.y + 76, { size: "micro", weight: REG, anchor: "middle", fill: C.ink, maxw: b.w - 16, sizes: ["micro"] });
    txt(g, testOf(i), cx, b.y + 114, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: b.w - 16, sizes: ["micro"] });
    el("line", { x1: b.x + 22, y1: b.y + 130, x2: b.x + b.w - 22, y2: b.y + 130, stroke: col.c, "stroke-width": 2, opacity: 0.45 }, g);
    shown = list.filter(function (j) { return j !== moving; });
    shown.forEach(function (j, k) {
      var p = linePos(i, k), locked = flipStep || w.lock[j];
      if (shown.length > 3 && k >= 2) { if (k === 2) txt(g, "+" + (shown.length - 2), b.x + 52, p[1], { size: "micro", weight: REG, fill: C.inkSoft }); return; }
      if (locked) tickMark(g, b.x + 30, p[1] - 9, 18, C.good); else el("circle", { cx: b.x + 30, cy: p[1] - 10, r: 9, fill: "none", stroke: C.purple, "stroke-width": 3.5 }, g);
      txt(g, ex(w.cards[j]), p[0], p[1], { size: "micro", weight: REG, fill: C.ink, maxw: b.w - 100, sizes: ["micro"] });
    });
    el("circle", { cx: b.x + b.w - 32, cy: b.y + b.h - 30, r: 20, fill: col.c }, g);
    txt(g, String(list.length), b.x + b.w - 32, b.y + b.h - 30 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: "#fff" });
  }
  if (moving >= 0) {   /* the flipped card travels from its old bin to its new one */
    var c = w.cards[moving], to = binOf(c), oi = 0, ni = 0, j;
    for (j = 0; j < moving; j++) { if (binOf(w.cards[j]) === w.fl.from) oi++; if (binOf(w.cards[j]) === to) ni++; }
    var a = linePos(w.fl.from, Math.min(oi, 2)), z = linePos(to, Math.min(ni, 2)), e = ease(ft), q = lerpP(a, z, e);
    var chipW = measure(ex(c), T.micro, REG) + 24;
    el("rect", { x: q[0] - 12, y: q[1] - 32, width: chipW, height: 42, rx: 14, fill: "#fff", stroke: C.purple, "stroke-width": 3 }, g);
    txt(g, ex(c), q[0], q[1], { size: "micro", weight: REG, fill: C.ink });
  }
}
function drawStrip(g, bw, bh, c) {
  var x = 44, y = bh - 78, w = bw - 88, h = 44;
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var q = guess(c), tw = measure(q.text, T.micro, REG), x0 = x + 24;
  txt(g, q.text, x0, y + 31, { size: "micro", weight: REG, fill: C.ink });
  if (q.ok) tickMark(g, x0 + tw + 34, y + 22, 22, C.good); else txt(g, "≠ " + ex(c), x0 + tw + 20, y + 31, { size: "micro", weight: REG, fill: C.coralDark });
}
function drawSort(g, bw, bh) {
  var r = roundOf(), w = S.w, n = w.cards.length, i, drag = w.drag, hover = drag ? binAt(drag.x, drag.y) : -1;
  layout(bw, bh, n, true);
  drawBins(g, w, false, hover, r);
  /* the table: a card still on the table is a handle (drawn LAST among the static parts); an empty place is a dashed outline */
  BG.slots.forEach(function (s, k) {
    var on = w.at[k] < 0 && !w.lock[k], isDrag = drag && drag.i === k;
    if (!on || isDrag) { el("rect", { x: s.x, y: s.y, width: s.w, height: s.h, rx: 18, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "6 10" }, g); return; }
    var ret = w.retSet.indexOf(k) >= 0 ? anim(w.retAt, 550) : null, cg = grp(g, ret ? { class: "np-cardin", style: ret } : {});
    cardShape(cg, s.x, s.y, s.w, s.h);
    cardText(cg, ex(w.cards[k]), s.x + s.w / 2, s.y + s.h / 2, s.w);
    var h = grp(g, { "data-drag": "c" + k }); el("rect", { x: s.x, y: s.y, width: s.w, height: s.h, fill: "transparent" }, h);
  });
  if (drag) { var sl = BG.slots[drag.i], dg = grp(g, { "pointer-events": "none" }); cardShape(dg, drag.x - sl.w / 2, drag.y - sl.h / 2, sl.w, sl.h, { stroke: C.accent, sw: 5 }); cardText(dg, ex(w.cards[drag.i]), drag.x, drag.y, sl.w); }
}
function drawFlip(g, bw, bh) {
  var r = roundOf(), w = S.w, c = w.cards[r.f], ty = bh - 190, tw = 330 + 20 + 400 + 20 + 330, x = (bw - tw) / 2;
  layout(bw, bh, w.cards.length);
  drawBins(g, w, true, -1, r);
  drawStrip(g, bw, bh, c);
  cardShape(g, x, ty, 330, 104, { stroke: C.accent, sw: 5 }); cardText(g, ex(c), x + 165, ty + 52, 330);
  pill2(g, x + 350, ty + 20, 400, 64, tr("midSign") + " " + (c[0] > 0 ? "+" : MN), { size: "label" });
  mkIconBtn(g, "flip", "Flip", x + 770, ty, 330, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, true, 0.95); }, tr("flipW"), function () { if (!w.fl || now() - w.fl.t0 > 600) flipNow(r, w, true); }, { kind: "primary", size: "prompt", disabled: S.closed });
}
function cardGrid(g, cards, bw, y0, cw, ch, per) {
  var gap = 14, rows = Math.ceil(cards.length / per), k, row, col, inRow, tot, sx;
  for (k = 0; k < cards.length; k++) {
    row = Math.floor(k / per); col = k % per; inRow = Math.min(per, cards.length - row * per); tot = inRow * cw + (inRow - 1) * gap; sx = (bw - tot) / 2;
    cardShape(g, sx + col * (cw + gap), y0 + row * (ch + 14), cw, ch); cardText(g, ex(cards[k]), sx + col * (cw + gap) + cw / 2, y0 + row * (ch + 14) + ch / 2, cw);
  }
  return y0 + rows * (ch + 14);
}
function drawPick(g0, bw, bh, r, id, w) {
  var i, y, c, end = { pickP: 440, pickT: 240, pickF: 330, pickM: 370, pickK: 310 }[id], g = grp(g0, { transform: "translate(0," + Math.round(Math.max(0, (bh - end) / 2 - 36)) + ")" });
  if (id === "pickP" || id === "pickT") {
    y = cardGrid(g, r.cards, bw, 40, 300, 84, 3);
    if (id === "pickP") for (i = 0; i < 3; i++) {
      var ry = y + 30 + i * 58;
      el("circle", { cx: 64, cy: ry - 11, r: 12, fill: BCOL[i].c }, g);
      txt(g, BFORM[i], 96, ry, { size: "label", fill: BCOL[i].c });
      txt(g, BTEST[i], 400, ry, { size: "micro", weight: REG, fill: C.inkSoft });
      txt(g, tr(BK[i]), 640, ry, { size: "micro", weight: REG, fill: C.ink, maxw: bw - 640 - 40, sizes: ["micro"] });
    }
  } else if (id === "pickF") {
    for (i = 0; i < 2; i++) {
      c = r.cards[r.pf[i]]; var cx = bw / 2 + (i ? 250 : -250), t = binOf(c);
      bigCard(g, cx, 70, 440, 130, ex(c), BCOL[t].c);
      txt(g, formOf(t), cx, 262, { size: "label", anchor: "middle", fill: BCOL[t].c, maxw: 440, sizes: ["label", "micro"] });
      txt(g, tr(BK[t]), cx, 306, { size: "micro", weight: REG, anchor: "middle", fill: C.ink, maxw: 440, sizes: ["micro"] });
    }
  } else {
    c = r.cards[id === "pickM" ? r.pm : r.pk];
    bigCard(g, bw / 2, 60, 560, 140, ex(c), BCOL[binOf(c)].c);
    if (id === "pickK") txt(g, tr("wLastQ", { c: Math.abs(c[1]) }), bw / 2, 290, { size: "label", anchor: "middle", fill: C.ink, maxw: bw - 80, sizes: ["label", "micro"] });
    else { txt(g, tr("wLast", { c: c[1], k: rootOf(c) }), bw / 2, 290, { size: "label", anchor: "middle", fill: C.ink, maxw: bw - 80, sizes: ["label", "micro"] }); txt(g, tr("wMid", { b: Math.abs(c[0]) }), bw / 2, 346, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: bw - 80, sizes: ["label", "micro"] }); }
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    return { cards: r.cards.map(function (c) { return c.slice(); }), at: r.cards.map(function () { return -1; }), lock: r.cards.map(function () { return false; }),
      drag: null, retSet: [], retAt: 0, fl: null };
  },
  task: function (r, id) {
    if (id === "pickP") return tr("tPickP");
    if (id === "sort") return tr("tSort");
    if (id === "pickF") return tr("tPickF", { a: ex(r.cards[r.pf[0]]), b: ex(r.cards[r.pf[1]]) });
    if (id === "flip") return tr("tFlip", { e: ex(r.cards[r.f]) });
    if (id === "pickM") return tr("tPickM", { e: ex(r.cards[r.pm]), k: rootOf(r.cards[r.pm]) });
    if (id === "pickK") return tr("tPickK", { e: ex(r.cards[r.pk]) });
    return tr("tPickT");
  },
  say: function (r, id) { return tr({ pickP: "sayPickP", sort: "saySort", pickF: "sayPickF", flip: "sayFlip", pickM: "sayPickM", pickK: "sayPickK", pickT: "sayPickT" }[id]); },
  ready: function (r, id, w) {
    if (id === "sort") return nPlaced(w) >= w.cards.length;
    if (id === "flip") return flipped(r, w);
    return true;
  },
  judge: function (r, id, w) {
    if (id !== "sort") return null;
    var bad = [];
    w.cards.forEach(function (c, i) { if (w.lock[i]) return; if (binsOf(c).indexOf(w.at[i]) >= 0) w.lock[i] = true; else bad.push(i); });
    if (!bad.length) return null;
    bad.forEach(function (i) { w.at[i] = -1; }); w.retSet = bad; w.retAt = now();
    return { i: bad[0], n: bad.length };
  },
  reveal: function (r, id, w) {
    if (id === "sort") w.cards.forEach(function (c, i) { if (!w.lock[i]) { w.at[i] = binOf(c); w.lock[i] = true; } });
    if (id === "flip" && !flipped(r, w)) flipNow(r, w, false);
  },
  pick: function (r, id) {
    var c, k, base;
    if (id === "pickP") { var m = minBin(r); return { opts: [0, 1, 2].map(formOf), ans: formOf(m.bin) }; }
    if (id === "pickF") { base = [tr("oSign"), tr("oTerms"), tr("oHasX")]; return { opts: perm(base, r.ordF), ans: base[0] }; }
    if (id === "pickM") { c = r.cards[r.pm]; k = rootOf(c); base = [k + "x", 2 * k + "x", k * k + "x"]; return { opts: perm(base, r.ordM), ans: base[1] }; }
    if (id === "pickK") { c = r.cards[r.pk]; k = rootOf(c); base = [String(k - 1), String(k), String(k + 1)]; return { opts: perm(base, r.ordK), ans: base[1] }; }
    var top = topCards(r).map(ex); return { opts: perm(top, r.ordT), ans: top[2] };
  },
  truth: function (r) { return r.cards.map(function (c) { return ex(c) + " → " + formOf(binOf(c)); }).join("; "); },
  msg: function (r, id, kind, j) {
    var w = S.w, c;
    if (id === "sort") return kind === "right" ? tr("rSort") : kind === "ans" ? tr("ansSort") : tr(j && j.n > 1 ? "missMany" : "missOne");   /* a miss never states the rule */
    if (id === "flip") { if (kind === "ans") return tr("ansFlip"); c = w.cards[r.f]; return tr("rFlip", { e: ex(c), f: formOf(binOf(c)) }); }
    if (kind === "miss") return tr("missPick");
    if (kind === "ans") return tr("ansPick");
    if (id === "pickP") return tr("rPickP", { n: minBin(r).n });
    if (id === "pickF") return tr("rPickF");
    if (id === "pickM") return tr("rPickM", { m: 2 * rootOf(r.cards[r.pm]) });
    if (id === "pickK") { c = r.cards[r.pk]; return tr("rPickK", { c: Math.abs(c[1]), k: rootOf(c) }); }
    c = topCards(r)[2]; return tr("rPickT", { e: ex(c), k: rootOf(c) });
  },
  hints: function (r, id) {
    if (id === "pickP") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "sort") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "pickF") return [tr("hF1"), tr("hF2"), tr("hF3")];
    if (id === "flip") return [tr("hFl1"), tr("hFl2"), tr("hFl3")];
    if (id === "pickM") return [tr("hM1"), tr("hM2"), tr("hM3")];
    if (id === "pickK") { var j = rootOf(r.cards[r.pk]) + 1; return [tr("hK1"), tr("hK2"), tr("hK3", { j: j, jj: j * j })]; }
    return [tr("hT1"), tr("hT2"), tr("hT3")];
  },
  working: function (r) { return r.cards.map(workLine); },
  selfcheck: function () {   /* the structural matcher against the expansion test, card by card: a card fits an identity exactly when its expansion matches */
    var bad = []; RR.forEach(function (r, i) { r.cards.forEach(function (c) { if (guess(c).ok !== (binOf(c) < 3)) bad.push("round " + (i + 1) + ": " + ex(c)); }); });
    return bad;
  },
  secrets: function (r, id) { return id === "sort" ? r.cards.map(function (c) { return guess(c).text; }).concat(r.cards.map(workLine)) : []; },
  snap: function (r, w, id) {
    return { step: id, cards: w.cards.map(function (c, i) { return { card: ex(c), bin: w.at[i] < 0 ? "table" : formOf(w.at[i]), locked: !!w.lock[i] }; }), placed: nPlaced(w), flipped: r.f != null ? flipped(r, w) : false };
  },
  solve: function (r, id, w) {
    if (id === "sort") w.cards.forEach(function (c, i) { if (!w.lock[i]) w.at[i] = binOf(c); });
    if (id === "flip" && !flipped(r, w)) flipNow(r, w, false);
  },
  wrong: function (r, id, w) {
    if (id !== "sort") return;
    var first = true; w.cards.forEach(function (c, i) { if (w.lock[i]) return; w.at[i] = first ? (binOf(c) + 1) % 4 : binOf(c); first = false; });
  },
  introArt: function (g, x, y, w, h) {
    var i, bw = (w - 60) / 4;
    for (i = 0; i < 4; i++) { el("rect", { x: x + 12 + i * (bw + 12), y: y + 60, width: bw, height: h - 120, rx: 16, fill: BCOL[i].p, stroke: BCOL[i].c, "stroke-width": 4 }, g); }
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), d, bin, list;
    if (id !== "sort") return;
    if (kind === "down") { if (name.charAt(0) === "c") { var i = +name.slice(1); if (w.at[i] === -1 && !w.lock[i]) w.drag = { i: i, x: x, y: y }; } }
    else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } }
    else if (kind === "cancel") w.drag = null;
    else if (kind === "up") {
      d = w.drag; w.drag = null;
      if (d) {
        if (moved) { bin = binAt(x, y); if (bin >= 0) placeCard(w, d.i, bin); }
      } else if (!moved && name === "") {   /* a tap on a bin takes its newest unlocked card back to the table */
        bin = binAt(x, y); if (bin < 0) return;
        list = binList(w, bin, false).filter(function (j) { return !w.lock[j]; });
        if (list.length) { w.at[list[list.length - 1]] = -1; sfx.tick(); say(tr("mBack"), "info"); }
      }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(); g = grp(g, { "data-fig": "1" });   /* the whole board is the figure (doc probe: figure share) */
    if (isPick(id)) drawPick(g, bw, bh, r, id, w);
    else if (id === "sort") drawSort(g, bw, bh);
    else drawFlip(g, bw, bh);
  },
  geo: function () { return { bins: BG.bins, slots: BG.slots, at: S.w.at, lock: S.w.lock, step: stepId() }; },
  pillKeys: { sayPickP: 0, saySort: 0, sayPickF: 0, sayFlip: 0, sayPickM: 0, sayPickK: 0, sayPickT: 0, mPlaced: { n: 4, t: 5 }, mAll: 0, mBack: 0, rSort: 0, rPickP: { n: 2 }, rPickF: 0, rFlip: { e: "x² − 10x + 25", f: "(a − b)²" }, rPickM: { m: 22 }, rPickK: { c: 121, k: 11 }, rPickT: { e: "x² − 100", k: 10 }, missPick: 0, missOne: 0, missMany: 0, ansSort: 0, ansFlip: 0, ansPick: 0,
    hP1: 0, hP2: 0, hP3: 0, hS1: 0, hS2: 0, hS3: 0, hF1: 0, hF2: 0, hF3: 0, hFl1: 0, hFl2: 0, hFl3: 0, hM1: 0, hM2: 0, hM3: 0, hK1: 0, hK2: 0, hK3: { j: 12, jj: 144 }, hT1: 0, hT2: 0, hT3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "identity_match_sort" });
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
