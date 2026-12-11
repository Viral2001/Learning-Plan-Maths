// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch6_viral_newtools/class8_ch6_identity_generaliser.html ("Identity Generaliser", M3.S14.T14.C113.2D1; the HTML's own id was class8_ch6_identity_generaliser).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S14.T14.C113.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Identity Generaliser board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Identity Generaliser"></svg>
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
/* Identity Generaliser · M3.S14.T14.C113.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 6 We Distribute, Yet Things Multiply.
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
var TOOL_ID = "M3.S14.T14.C113.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Identity Generaliser
// KEY: identity_generaliser
// PICS: hero_generaliser

/* NCERT Class 8 ch 6: (a+b)^2 = a^2 + 2ab + b^2. Learning object: a CLAIM tested against rows of numbers, and the area square that shows what a claim leaves out.
   The child builds a claim from tiles (each tile covers a piece of the big square), presses Test and reads both sides of every row, hunts for the pair that breaks
   a wrong rule, then builds the true identity and sees it survive zero, negative and fractional rows. Numeric rows suggest; the area picture shows why.
   Rounds 2-3 (educator feedback 2026-11-23): the child DRAGS a and b (two empty squares a², b² on a whole-number grid, no steppers) and works out (a+b)², a² + b² and
   their difference in three typed boxes; only after Check does the whole square appear with every piece worked out. */
Object.assign(STR, {
  title: ["Identity Generaliser", "सर्वसमिका का सामान्यीकरण", "નિત્યસમનું સામાન્યીકરણ"],
  blurb: ["Build a rule. Test it. Find what breaks it.", "नियम बनाओ। उसे परखो। देखो कहाँ टूटता है।", "નિયમ બનાવો. તેને પરખો. જુઓ ક્યાં તૂટે છે."],
  finishTitle: ["A rule for every pair of numbers", "संख्याओं के हर जोड़े का नियम", "સંખ્યાઓની દરેક જોડીનો નિયમ"],
  left: ["Left", "बायाँ", "ડાબું"], right: ["Right", "दायाँ", "જમણું"], test: ["Test", "परखो", "પરખો"], clear: ["Clear", "साफ़ करें", "સાફ કરો"],
  claimW: ["Claim:", "दावा:", "દાવો:"], diffW: ["Difference", "अंतर", "તફાવત"],
  gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"], gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"],
  g1: ["Drag a or b. It stops at whole numbers.", "a या b खींचो। यह पूर्ण संख्याओं पर रुकता है।", "a કે b ખેંચો. તે પૂર્ણ સંખ્યાઓ પર અટકે છે."],
  g2: ["Tap a box to choose it.", "खाना चुनने के लिए उसे छुओ।", "ખાનું પસંદ કરવા તેને ટેપ કરો."],
  g3: ["Type the number, then press Check.", "संख्या लिखो, फिर जाँचें दबाओ।", "સંખ્યા લખો, પછી તપાસો દબાવો."],
  g4: ["Tap the tiles, keys or cards on the board.", "बोर्ड पर टाइलें, बटन या कार्ड छुओ।", "બોર્ડ પર ટાઇલ, બટન કે કાર્ડ ટેપ કરો."],
  g5: ["Then press Check.", "फिर जाँचें दबाओ।", "પછી તપાસો દબાવો."],
  covered: ["Pieces covered: {n} of 4", "ढके टुकड़े: 4 में से {n}", "ઢંકાયેલા ટુકડા: 4 માંથી {n}"],
  vAgree: ["All rows agree. Still not a proof.", "सब पंक्तियाँ मेल खाती हैं। फिर भी सिद्ध नहीं।", "બધી હરોળ મેળ ખાય છે. છતાં સાબિતી નથી."],
  vBreak: ["Broken at row {n}.", "पंक्ति {n} पर टूटा।", "હરોળ {n} પર તૂટ્યું."],
  smallW: ["smallest", "सबसे छोटा", "સૌથી નાનો"], largeW: ["largest", "सबसे बड़ा", "સૌથી મોટો"], yourAns: ["Your answer", "आपका उत्तर", "તમારો જવાબ"],
  /* the task card */
  tBuildW: ["Claim: {S} = {A} + {B}. Tap the two tiles.", "दावा: {S} = {A} + {B}। दोनों टाइलें दबाओ।", "દાવો: {S} = {A} + {B}. બંને ટાઇલ ટેપ કરો."],
  tBuildT: ["Cover every piece of the big square with tiles.", "बड़े वर्ग का हर टुकड़ा टाइलों से ढको।", "મોટા ચોરસનો દરેક ટુકડો ટાઇલથી ઢાંકો."],
  tBuildP: ["Now with {a} and {b}: cover every piece of the square.", "अब {a} और {b} से: वर्ग का हर टुकड़ा ढको।", "હવે {a} અને {b} વડે: ચોરસનો દરેક ટુકડો ઢાંકો."],
  tTest: ["Press Test. Read both sides of every row.", "परखो दबाओ। हर पंक्ति के दोनों पक्ष पढ़ो।", "પરખો દબાવો. દરેક હરોળની બંને બાજુ વાંચો."],
  tFind: ["Set {a} and {b}, with no 0. Find both sides and their difference.", "{a} और {b} रखो, कोई 0 नहीं। दोनों पक्ष और उनका अंतर निकालो।", "{a} અને {b} મૂકો, કોઈ 0 નહીં. બંને બાજુ અને તેમનો તફાવત શોધો."],
  tSet: ["Set {a} = {x} and {b} = {y}. Find both sides and their difference.", "{a} = {x} और {b} = {y} रखो। दोनों पक्ष और उनका अंतर निकालो।", "{a} = {x} અને {b} = {y} મૂકો. બંને બાજુ અને તેમનો તફાવત શોધો."],
  tEval: ["Find {S} when {a} = {x} and {b} = {y}.", "{a} = {x} और {b} = {y} हो तो {S} निकालो।", "{a} = {x} અને {b} = {y} હોય તો {S} શોધો."],
  tOrder: ["Tap the pairs, smallest {S} first.", "{S} के छोटे से बड़े क्रम में जोड़े दबाओ।", "{S} ના નાનાથી મોટા ક્રમમાં જોડીઓ ટેપ કરો."],
  /* the pick questions and their options */
  pWhy: ["Why do all four rows agree?", "चारों पंक्तियाँ क्यों मेल खाती हैं?", "ચારેય હરોળ કેમ મેળ ખાય છે?"],
  oMidZero: ["{M} is 0 in each", "हर में {M} शून्य है", "દરેકમાં {M} શૂન્ય છે"],
  oAlways: ["It is always true", "यह हमेशा सही है", "તે હંમેશા સાચું છે"],
  oEqual: ["{a} and {b} are equal", "{a} और {b} बराबर हैं", "{a} અને {b} સરખા છે"],
  pSmall: ["Smallest pair, both at least 1, that breaks it?", "सबसे छोटा जोड़ा (दोनों कम से कम 1) जो इसे तोड़ता है?", "તેને તોડતી સૌથી નાની જોડી (બંને ઓછામાં ઓછા 1)?"],
  pDiff: ["The difference is {g}. Which term is it?", "अंतर {g} है। यह कौन-सा पद है?", "તફાવત {g} છે. તે કયું પદ છે?"],
  pStand: ["What do {a} and {b} stand for?", "{a} और {b} किसके लिए हैं?", "{a} અને {b} શેના માટે છે?"],
  oAny: ["Any numbers", "कोई भी संख्याएँ", "કોઈ પણ સંખ્યાઓ"], oTested: ["Only tested ones", "सिर्फ़ परखी हुई", "ફક્ત પરખેલી"], oWhole: ["Only whole numbers", "सिर्फ़ पूर्ण संख्याएँ", "ફક્ત પૂર્ણ સંખ્યાઓ"],
  pProof: ["Do agreeing rows prove the rule?", "क्या मेल खाती पंक्तियाँ नियम सिद्ध करती हैं?", "શું મેળ ખાતી હરોળ નિયમ સાબિત કરે છે?"],
  oClue: ["No, only a clue", "नहीं, सिर्फ़ सुराग", "ના, ફક્ત સુરાગ"], oProved: ["Yes, it is proved", "हाँ, सिद्ध हो गया", "હા, સાબિત થઈ ગયું"], oThese: ["Only for these rows", "सिर्फ़ इन पंक्तियों का", "ફક્ત આ હરોળનું"],
  pLetters: ["Why write the rule with letters?", "नियम अक्षरों में क्यों लिखें?", "નિયમ અક્ષરોમાં કેમ લખવો?"],
  oEvery: ["Covers every pair", "हर जोड़े पर लागू", "દરેક જોડીને લાગુ"], oFour: ["Covers four pairs", "चार जोड़ों पर लागू", "ચાર જોડીને લાગુ"], oNoTest: ["Needs no testing", "परखना नहीं पड़ता", "પરખવું પડતું નથી"],
  /* the pill: first sight of a step */
  sayBuild: ["Tap tiles to fill pieces of the square.", "वर्ग के टुकड़े भरने के लिए टाइलें दबाओ।", "ચોરસના ટુકડા ભરવા ટાઇલ ટેપ કરો."],
  sayTest: ["Press Test and watch the rows fill.", "परखो दबाओ और पंक्तियाँ भरते देखो।", "પરખો દબાવો અને હરોળ ભરાતી જુઓ."],
  sayFind: ["Drag {a} and {b}. Tap a box, then type.", "{a} और {b} खींचो। खाना छुओ, फिर लिखो।", "{a} અને {b} ખેંચો. ખાનું ટેપ કરો, પછી લખો."],
  sayEval: ["Read the pieces of the square. Add them.", "वर्ग के टुकड़े पढ़ो। उन्हें जोड़ो।", "ચોરસના ટુકડા વાંચો. તેમને ઉમેરો."],
  sayOrder: ["Tap the smallest first, then the next.", "सबसे छोटे को पहले दबाओ, फिर अगले को।", "સૌથી નાનાને પહેલાં ટેપ કરો, પછી આગળનાને."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  /* the pill: things the child just did */
  sAgree: ["All {n} rows agree.", "सभी {n} पंक्तियाँ मेल खाती हैं।", "બધી {n} હરોળ મેળ ખાય છે."],
  sBreak: ["Row {n} disagrees: {l} and {r}.", "पंक्ति {n} मेल नहीं खाती: {l} और {r}।", "હરોળ {n} મેળ ખાતી નથી: {l} અને {r}."],
  /* the pill: right */
  rBuildW: ["Claim built: {S} = {A} + {B}.", "दावा बना: {S} = {A} + {B}।", "દાવો બન્યો: {S} = {A} + {B}."],
  rBuildT: ["Every piece is covered!", "हर टुकड़ा ढक गया!", "દરેક ટુકડો ઢંકાઈ ગયો!"],
  rTestW: ["All four rows agree. Why?", "चारों पंक्तियाँ मेल खाती हैं। क्यों?", "ચારેય હરોળ મેળ ખાય છે. કેમ?"],
  rTestT: ["It survived zero, negative and fraction.", "यह शून्य, ऋण और भिन्न में टिका रहा।", "તે શૂન્ય, ઋણ અને અપૂર્ણાંકમાં ટક્યું."],
  rP1: ["Yes! Each zero switches {M} off.", "सही! हर शून्य {M} को बंद कर देता है।", "સાચું! દરેક શૂન્ય {M} ને બંધ કરે છે."],
  rP2: ["Yes! At 1 and 1 it is {l} against {r}.", "सही! 1 और 1 पर {l} बनाम {r} है।", "સાચું! 1 અને 1 પર {l} સામે {r} છે."],
  rFind: ["Right! {l} is not {r}. The claim fails.", "सही! {l} और {r} बराबर नहीं। दावा गलत है।", "સાચું! {l} અને {r} સરખા નથી. દાવો ખોટો છે."],
  rSet: ["Right! {l} − {r} = {g}.", "सही! {l} − {r} = {g}।", "સાચું! {l} − {r} = {g}."],
  rP3: ["Yes! The difference is {M} = {g}.", "सही! अंतर {M} = {g} है।", "સાચું! તફાવત {M} = {g} છે."],
  rP4: ["Right! Letters stand for any number.", "सही! अक्षर किसी भी संख्या के लिए हैं।", "સાચું! અક્ષરો કોઈ પણ સંખ્યા માટે છે."],
  rEval: ["Right! The four pieces add to {v}.", "सही! चारों टुकड़े मिलकर {v} बनाते हैं।", "સાચું! ચારેય ટુકડા મળીને {v} થાય છે."],
  rP5: ["Right! Rows clue, the picture proves.", "सही! पंक्तियाँ सुराग, चित्र सिद्ध करता है।", "સાચું! હરોળ સુરાગ, ચિત્ર સાબિત કરે."],
  rOrder: ["In order: {o}", "क्रम: {o}", "ક્રમ: {o}"],
  rP6: ["Right! Letters speak for every pair.", "सही! अक्षर हर जोड़े की बात कहते हैं।", "સાચું! અક્ષરો દરેક જોડીની વાત કહે છે."],
  /* the pill: miss */
  mEmpty: ["A piece of the square is still empty.", "वर्ग का एक टुकड़ा अभी खाली है।", "ચોરસનો એક ટુકડો હજી ખાલી છે."],
  mTwice: ["A piece is covered twice.", "एक टुकड़ा दो बार ढका है।", "એક ટુકડો બે વાર ઢંકાયો છે."],
  missBuildW: ["Tap exactly {A} and {B}.", "ठीक {A} और {B} दबाओ।", "બરાબર {A} અને {B} ટેપ કરો."],
  mPair: ["First set {a} = {x} and {b} = {y}.", "पहले {a} = {x} और {b} = {y} रखो।", "પહેલાં {a} = {x} અને {b} = {y} મૂકો."],
  mBox0: ["Check {S}: add first, then square.", "{S} जाँचो: पहले जोड़ो, फिर वर्ग करो।", "{S} તપાસો: પહેલાં ઉમેરો, પછી ચોરસ કરો."],
  mBox1: ["Check {A} + {B}: square each, then add.", "{A} + {B} जाँचो: हर का वर्ग करो, फिर जोड़ो।", "{A} + {B} તપાસો: દરેકનો ચોરસ, પછી ઉમેરો."],
  mBox2: ["Difference: bigger side minus smaller.", "अंतर: बड़ा पक्ष घटा छोटा पक्ष।", "તફાવત: મોટી બાજુ ઓછા નાની બાજુ."],
  mZero: ["Both sides match. Try a pair with no 0.", "दोनों पक्ष बराबर हैं। बिना 0 का जोड़ा लो।", "બંને બાજુ સરખી છે. 0 વગરની જોડી લો."],
  missEval: ["Not yet. Add the four pieces again.", "अभी नहीं। चारों टुकड़े फिर जोड़ो।", "હજી નહીં. ચારેય ટુકડા ફરી ઉમેરો."],
  missOrder: ["Not in order yet. Work out each {S}.", "अभी क्रम में नहीं। हर {S} निकालो।", "હજી ક્રમમાં નથી. દરેક {S} શોધો."],
  missPick: ["Look at the board again.", "बोर्ड को फिर देखो।", "બોર્ડને ફરી જુઓ."],
  /* the pill: the answer, after two misses */
  ansBuildW: ["Here are the tiles {A} and {B}.", "ये रहीं टाइलें {A} और {B}।", "આ રહી ટાઇલ {A} અને {B}."],
  ansBuildT: ["Tiles {A}, {M} and {B} cover it all.", "{A}, {M} और {B} मिलकर सब ढकते हैं।", "{A}, {M} અને {B} મળીને બધું ઢાંકે છે."],
  ansFind: ["{a} = {x}, {b} = {y} gives {l} against {r}.", "{a} = {x}, {b} = {y} पर {l} बनाम {r} मिलता है।", "{a} = {x}, {b} = {y} પર {l} સામે {r} મળે છે."],
  ansSet: ["At {x} and {y}: {l} − {r} = {g}.", "{x} और {y} पर: {l} − {r} = {g}।", "{x} અને {y} પર: {l} − {r} = {g}."],
  ansEval: ["The four pieces add up to {v}.", "चारों टुकड़े जोड़कर {v} बनता है।", "ચારેય ટુકડા ઉમેરતાં {v} થાય છે."],
  ansOrder: ["Here is the right order.", "यह रहा सही क्रम।", "આ રહ્યો સાચો ક્રમ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting -> strategic -> specific */
  hBw1: ["Read the claim. Which pieces does it name?", "दावा पढ़ो। इसमें कौन-से टुकड़े हैं?", "દાવો વાંચો. તેમાં કયા ટુકડા છે?"],
  hBw2: ["Match each piece to a tile.", "हर टुकड़े को एक टाइल से मिलाओ।", "દરેક ટુકડાને એક ટાઇલ સાથે મેળવો."],
  hBw3: ["Tap {A} and {B}. Leave {M} alone.", "{A} और {B} दबाओ। {M} को छोड़ दो।", "{A} અને {B} ટેપ કરો. {M} ને રહેવા દો."],
  hBt1: ["Which pieces of the square are empty?", "वर्ग के कौन-से टुकड़े खाली हैं?", "ચોરસના કયા ટુકડા ખાલી છે?"],
  hBt2: ["Two pieces are the same rectangle.", "दो टुकड़े एक ही आयत हैं।", "બે ટુકડા એક જ લંબચોરસ છે."],
  hBt3: ["Which tile covers both rectangles?", "कौन-सी टाइल दोनों आयत ढकती है?", "કઈ ટાઇલ બંને લંબચોરસ ઢાંકે છે?"],
  hT1: ["Press Test. Rows fill one at a time.", "परखो दबाओ। पंक्तियाँ एक-एक करके भरती हैं।", "પરખો દબાવો. હરોળ એક-એક કરીને ભરાય છે."],
  hT2: ["Compare Left and Right in each row.", "हर पंक्ति में बायाँ और दायाँ मिलाओ।", "દરેક હરોળમાં ડાબું અને જમણું સરખાવો."],
  hT3: ["Look at the note in each row.", "हर पंक्ति की टिप्पणी देखो।", "દરેક હરોળની નોંધ જુઓ."],
  hF1: ["Which values switch the middle term off?", "कौन-से मान बीच का पद बंद कर देते हैं?", "કયા મૂલ્યો વચલા પદને બંધ કરે છે?"],
  hF2: ["Try a pair with no zero in it.", "ऐसा जोड़ा आज़माओ जिसमें शून्य न हो।", "શૂન્ય વગરની જોડી અજમાવો."],
  hF3: ["For {S}, add first, then square.", "{S} के लिए पहले जोड़ो, फिर वर्ग करो।", "{S} માટે પહેલાં ઉમેરો, પછી ચોરસ કરો."],
  hS1: ["Drag {a} and {b} to set them.", "{a} और {b} को खींचकर रखो।", "{a} અને {b} ને ખેંચીને મૂકો."],
  hS3: ["For {A} + {B}, square each, then add.", "{A} + {B} के लिए हर का वर्ग करो, फिर जोड़ो।", "{A} + {B} માટે દરેકનો ચોરસ, પછી ઉમેરો."],
  hE1: ["The big square has four pieces.", "बड़े वर्ग में चार टुकड़े हैं।", "મોટા ચોરસમાં ચાર ટુકડા છે."],
  hE2: ["Read each piece's area.", "हर टुकड़े का क्षेत्रफल पढ़ो।", "દરેક ટુકડાનું ક્ષેત્રફળ વાંચો."],
  hE3: ["Add all four areas together.", "चारों क्षेत्रफल जोड़ दो।", "ચારેય ક્ષેત્રફળ ઉમેરી દો."],
  hO1: ["Work out {S} for each pair.", "हर जोड़े के लिए {S} निकालो।", "દરેક જોડી માટે {S} શોધો."],
  hO2: ["Add the two numbers first, then square.", "पहले दोनों संख्याएँ जोड़ो, फिर वर्ग करो।", "પહેલાં બંને સંખ્યા ઉમેરો, પછી ચોરસ કરો."],
  hO3: ["Tap the smallest result first.", "सबसे छोटा परिणाम पहले दबाओ।", "સૌથી નાનું પરિણામ પહેલાં ટેપ કરો."],
  hP1b: ["What do the four rows share?", "चारों पंक्तियों में क्या एक-सा है?", "ચારેય હરોળમાં શું સરખું છે?"],
  hP1c: ["In every row one number is 0.", "हर पंक्ति में एक संख्या 0 है।", "દરેક હરોળમાં એક સંખ્યા 0 છે."],
  hP2a: ["Smallest means the least {a} and {b}.", "सबसे छोटा यानी {a} और {b} सबसे कम।", "સૌથી નાની એટલે {a} અને {b} સૌથી ઓછા."],
  hP2b: ["Whole numbers here start at 1.", "यहाँ पूर्ण संख्याएँ 1 से शुरू होती हैं।", "અહીં પૂર્ણ સંખ્યાઓ 1 થી શરૂ થાય છે."],
  hP2c: ["Try the smallest numbers allowed.", "सबसे छोटी मान्य संख्याएँ आज़माओ।", "સૌથી નાની માન્ય સંખ્યાઓ અજમાવો."],
  hP3a: ["Find the two empty pieces of the square.", "वर्ग के दो खाली टुकड़े खोजो।", "ચોરસના બે ખાલી ટુકડા શોધો."],
  hP3b: ["The difference is the two empty rectangles.", "अंतर दो खाली आयत हैं।", "તફાવત બે ખાલી લંબચોરસ છે."],
  hP3c: ["Each empty rectangle is {a} by {b}.", "हर खाली आयत {a} गुणा {b} है।", "દરેક ખાલી લંબચોરસ {a} ગુણ્યા {b} છે."],
  hP4a: ["Which rows did the rule pass?", "नियम किन पंक्तियों में सही रहा?", "નિયમ કઈ હરોળમાં સાચો રહ્યો?"],
  hP4b: ["It passed a negative and a fraction.", "यह ऋण और भिन्न में भी सही रहा।", "તે ઋણ અને અપૂર્ણાંકમાં પણ સાચો રહ્યો."],
  hP4c: ["A letter has no fixed value of its own.", "अक्षर का अपना कोई तय मान नहीं होता।", "અક્ષરનું પોતાનું કોઈ નક્કી મૂલ્ય હોતું નથી."],
  hP5a: ["How many rows did we actually check?", "हमने असल में कितनी पंक्तियाँ जाँचीं?", "આપણે ખરેખર કેટલી હરોળ તપાસી?"],
  hP5b: ["Could a pair we skipped break it?", "क्या छूटा हुआ जोड़ा इसे तोड़ सकता है?", "શું છોડી દીધેલી જોડી તેને તોડી શકે?"],
  hP5c: ["What shows it for every pair?", "हर जोड़े के लिए इसे क्या दिखाता है?", "દરેક જોડી માટે તેને શું બતાવે છે?"],
  hP6a: ["How many pairs can numbers make?", "संख्याओं से कितने जोड़े बन सकते हैं?", "સંખ્યાઓથી કેટલી જોડીઓ બની શકે?"],
  hP6b: ["A list covers only the pairs on it.", "सूची सिर्फ़ अपने जोड़ों को ढकती है।", "યાદી ફક્ત તેમાંની જોડીઓને આવરે છે."],
  hP6c: ["Letters stand for any number.", "अक्षर किसी भी संख्या के लिए हैं।", "અક્ષરો કોઈ પણ સંખ્યા માટે છે."],
  /* the working shown on the hint card */
  w1a: ["At {a} = {x}, {b} = {y}: both sides are {l}.", "{a} = {x}, {b} = {y} पर दोनों पक्ष {l} हैं।", "{a} = {x}, {b} = {y} પર બંને બાજુ {l} છે."],
  w1b: ["They agree only because {M} = 0 there.", "वे सिर्फ़ इसलिए मेल खाते हैं कि वहाँ {M} = 0 है।", "તેઓ ફક્ત એટલે મેળ ખાય છે કે ત્યાં {M} = 0 છે."],
  w1c: ["A case that switches {M} off cannot test {M}.", "जो उदाहरण {M} को बंद कर दे, वह {M} को नहीं परख सकता।", "જે ઉદાહરણ {M} ને બંધ કરે તે {M} ને પરખી શકતું નથી."],
  w2a: ["At {a} = 1, {b} = 1: {S} = {l}, but {A} + {B} = {r}.", "{a} = 1, {b} = 1 पर {S} = {l}, पर {A} + {B} = {r}।", "{a} = 1, {b} = 1 પર {S} = {l}, પણ {A} + {B} = {r}."],
  w2b: ["One pair is enough to end a claim.", "एक जोड़ा दावे को खत्म करने के लिए काफ़ी है।", "એક જોડી દાવાને ખતમ કરવા પૂરતી છે."],
  w3a: ["At {a} = {x}, {b} = {y}: {l} on the left, {r} on the right.", "{a} = {x}, {b} = {y} पर बायाँ {l}, दायाँ {r}।", "{a} = {x}, {b} = {y} પર ડાબું {l}, જમણું {r}."],
  w3b: ["The difference is {g}. That is {M} = 2 × {x} × {y}.", "अंतर {g} है। यह {M} = 2 × {x} × {y} है।", "તફાવત {g} છે. તે {M} = 2 × {x} × {y} છે."],
  w4a: ["{S} = {A} + {M} + {B}", "{S} = {A} + {M} + {B}", "{S} = {A} + {M} + {B}"],
  w4b: ["Two squares {A}, {B} and two {N} rectangles.", "दो वर्ग {A}, {B} और दो {N} आयत।", "બે ચોરસ {A}, {B} અને બે {N} લંબચોરસ."],
  w4c: ["Rows can suggest. The picture shows why.", "पंक्तियाँ संकेत देती हैं। चित्र कारण दिखाता है।", "હરોળ સંકેત આપે છે. ચિત્ર કારણ બતાવે છે."],
  w5a: ["({x} + {y})² = {p1} + {p2} + {p2} + {p3} = {v}", "({x} + {y})² = {p1} + {p2} + {p2} + {p3} = {v}", "({x} + {y})² = {p1} + {p2} + {p2} + {p3} = {v}"],
  w5b: ["Letters state it for every pair at once.", "अक्षर इसे एक साथ हर जोड़े के लिए कहते हैं।", "અક્ષરો તેને એકસાથે દરેક જોડી માટે કહે છે."],
  w6a: ["{S} for the pairs: {o}.", "जोड़ों के लिए {S}: {o}।", "જોડીઓ માટે {S}: {o}."]
});

var TERMS = ["A", "M", "N", "B"];
function X(r) { var a = r.L[0], b = r.L[1]; return { a: a, b: b, S: "(" + a + "+" + b + ")²", A: a + "²", B: b + "²", M: "2" + a + b, N: a + b }; }
function T2(k, r, o) { var s = X(r), j; if (o) for (j in o) s[j] = o[j]; return tr(k, s); }
function tv(t, a, b) { return t === "A" ? a * a : t === "B" ? b * b : t === "M" ? 2 * a * b : a * b; }
function lhs(a, b) { return (a + b) * (a + b); }
function rhs(ts, a, b) { return ts.reduce(function (s, t) { return s + tv(t, a, b); }, 0); }
function nf(v) { return (v < 0 ? "−" : "") + fmt(Math.abs(v), 2); }
function sortTerms(ts) { return TERMS.filter(function (k) { return ts.indexOf(k) >= 0; }); }
function termStr(r, ts) { var s = X(r); return sortTerms(ts).map(function (k) { return s[k]; }).join(" + ") || "?"; }
function cover(ts) { var c = [0, 0, 0, 0]; if (ts.indexOf("A") >= 0) c[0]++; if (ts.indexOf("B") >= 0) c[3]++; if (ts.indexOf("M") >= 0) { c[1]++; c[2]++; } if (ts.indexOf("N") >= 0) c[1]++; return c; }
function sameSet(x, y) { return sortTerms(x).join() === sortTerms(y).join(); }
function sortedOrd(r) { return r.ord.map(function (p, i) { return i; }).sort(function (i, j) { return lhs(r.ord[i][0], r.ord[i][1]) - lhs(r.ord[j][0], r.ord[j][1]); }); }

var RR = [
  { L: ["a", "b"], steps: ["build", "test", "pick"], bk: "W", tgt: ["A", "B"], pairs: [[0, 7], [3, 0], [0, 5], [4, 0]],
    pk: { q: "pWhy", opts: function (r) { return [T2("oMidZero", r), T2("oAlways", r), T2("oEqual", r)]; }, ans: 0, h: ["hT3", "hP1b", "hP1c"], ok: "rP1" } },
  { L: ["a", "b"], steps: ["find", "pick"], pre: ["A", "B"], start: [2, 1], small: [1, 1],   /* starts on a pair with no 0, so the claim fails where the child first looks */
    pk: { q: "pSmall", opts: function (r) { var s = X(r); return [s.a + " = 2, " + s.b + " = 3", s.a + " = 1, " + s.b + " = 1", s.a + " = 0, " + s.b + " = 7"]; }, ans: 1, h: ["hP2a", "hP2b", "hP2c"], ok: "rP2" } },
  { L: ["a", "b"], steps: ["set", "pick"], pre: ["A", "B"], start: [1, 2], set: [3, 4],
    pk: { q: "pDiff", opts: function (r) { var s = X(r); return [s.N, s.M, s.B]; }, ans: 1, h: ["hP3a", "hP3b", "hP3c"], ok: "rP3" } },
  { L: ["a", "b"], steps: ["build", "test", "pick"], bk: "T", tgt: ["A", "M", "B"], pairs: [[0, 7], [-3, 2], [0.5, 3], [5, 6]],
    pk: { q: "pStand", opts: function (r) { return [T2("oTested", r), T2("oWhole", r), T2("oAny", r)]; }, ans: 2, h: ["hP4a", "hP4b", "hP4c"], ok: "rP4" } },
  { L: ["p", "q"], steps: ["build", "eval", "pick"], bk: "T", tgt: ["A", "M", "B"], ev: [12, 5],
    pk: { q: "pProof", opts: function (r) { return [T2("oProved", r), T2("oThese", r), T2("oClue", r)]; }, ans: 2, h: ["hP5a", "hP5b", "hP5c"], ok: "rP5" } },
  { L: ["a", "b"], steps: ["order", "pick"], ord: [[11, 2], [9, 13], [15, 4], [20, 3]],
    pk: { q: "pLetters", opts: function (r) { return [T2("oFour", r), T2("oNoTest", r), T2("oEvery", r)]; }, ans: 2, h: ["hP6a", "hP6b", "hP6c"], ok: "rP6" } }
];

/* ---- test rows (the sample pairs are fixed by the round; the claim decides where it breaks) ---- */
function limitOf(r, w) { var rs = r.pairs, i; for (i = 0; i < rs.length; i++) if (lhs(rs[i][0], rs[i][1]) !== rhs(w.terms, rs[i][0], rs[i][1])) return i + 1; return rs.length; }
function shownOf(r, w) { return w.run ? Math.min(limitOf(r, w), 1 + Math.floor((now() - w.run) / 520)) : 0; }
function testDone(r, w) { return !!w.run && shownOf(r, w) >= limitOf(r, w); }
function rowSlots(r, w) { var lim = limitOf(r, w); return r.pairs.slice(0, lim); }
function startTest() {
  var r = roundOf(), w = S.w, lim = limitOf(r, w), ms = lim * 520 + 80;
  w.run = now(); sfx.pop(); tween(ms);
  later(ms, function () {
    if (S.w !== w || stepId() !== "test") return;
    var p = r.pairs[lim - 1], l = lhs(p[0], p[1]), rr = rhs(w.terms, p[0], p[1]);
    say(l === rr ? T2("sAgree", r, { n: lim }) : T2("sBreak", r, { n: lim, l: nf(l), r: nf(rr) }), "info"); invalidate();
  });
}
function toggleTile(k) { var w = S.w, i = w.terms.indexOf(k); if (S.closed) return; if (i >= 0) w.terms.splice(i, 1); else w.terms.push(k); sfx.tick(); }
/* the explore steps (rounds 2, 3): the child drags a and b, then works out (a+b)², a² + b² and their difference in three boxes; nothing is computed on the board before Check */
var VMAX = 5;   /* a and b run 0..5 on the drag grid (3 and 4, 1 and 1, 2 and 3 all fit; a bigger grid leaves the squares small) */
function exVals(a, b) { return [lhs(a, b), a * a + b * b, lhs(a, b) - (a * a + b * b)]; }
function isExplore(id) { return id === "find" || id === "set"; }
function okW(w) { if (!w.v) { w.v = ["", "", ""]; w.box = 0; w.fresh = false; } return w; }   /* a reload restoring a round saved by the older build (no boxes) */
function keyPress(k) {
  var w = S.w, ex = isExplore(stepId()), cur = ex ? w.v[w.box] : w.typed, max = ex ? 3 : 4; if (S.closed) return;
  if (ex && w.fresh && k !== "<" && k !== "C") cur = "";   /* the first digit after tapping a box replaces what was in it */
  if (ex) w.fresh = false;
  if (k === "C") cur = ""; else if (k === "<") cur = cur.slice(0, -1); else if (cur.length < max) cur = (cur === "0" ? "" : cur) + k;
  if (ex) w.v[w.box] = cur; else w.typed = cur;
  sfx.tick();
}
var GX = null, DRG = null;   /* GX = the explore board geometry of the last draw (pointer + geo read it); DRG = the drag in progress (not saved) */
function exGeo(bw, bh) {
  var x0 = 64, y0 = 72, F = Math.min(bh - y0 - 58, 470), u = F / (2 * VMAX), kx = bw - 44 - 328, bx = kx - 40 - 226, lx = bx - 22;
  return { x0: x0, y0: y0, F: F, u: u, kx: kx, bx: bx, lx: lx, cx0: x0 + F + 70 };
}
function handlePts(m, a, b) { return { ha: [m.x0 + a * m.u, m.y0 - 24], hb: [m.x0 + (a + b) * m.u + 44, m.y0 + (a + b) * m.u + 24] }; }   /* the pill centres: a sits on the top edge above its corner, b hangs off the far corner, so neither covers a square */
function toggleOrd(i) { var w = S.w, p = w.ord.indexOf(i); if (S.closed) return; if (p >= 0) w.ord.splice(p, 1); else w.ord.push(i); sfx.tick(); }

/* ---- drawing parts ---- */
function sqDraw(g, x, y, S0, a, b, cov, lab, red) {   /* the big square of side a+b cut into a^2, ab, ab, b^2; a piece with no tile on it is hollow */
  var tot = a + b, pa = tot > 0 ? S0 * a / tot : S0 / 2, pb = S0 - pa, i;
  var P = [[x, y, pa, pa], [x + pa, y, pb, pa], [x, y + pa, pa, pb], [x + pa, y + pa, pb, pb]];
  var F = [C.accentPale, C.goodPale, C.goodPale, "#FBE5E0"], K = [C.accent, C.good, C.good, C.coral];
  el("rect", { x: x - 5, y: y - 5, width: S0 + 10, height: S0 + 10, rx: 10, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  for (i = 0; i < 4; i++) {
    var p = P[i], on = cov[i] > 0; if (p[2] < 1 || p[3] < 1) continue;
    el("rect", { x: p[0], y: p[1], width: p[2], height: p[3], fill: on ? F[i] : "#fff", stroke: cov[i] > 1 ? C.coralDark : on ? K[i] : C.inkSoft, "stroke-width": cov[i] > 1 ? 6 : 4, "stroke-dasharray": on ? null : "10 9" }, g);
    if (lab && p[2] >= measure(lab[i], T.micro) + 12 && p[3] >= 42) txt(g, lab[i], p[0] + p[2] / 2, p[1] + p[3] / 2 + 11, { size: "micro", anchor: "middle", fill: on ? C.ink : C.inkSoft });
  }
  if (red) { txt(g, red[0], x + pa / 2, y - 16, { size: "micro", anchor: "middle", fill: C.accentDark }); txt(g, red[1], x + pa + pb / 2, y - 16, { size: "micro", anchor: "middle", fill: C.coralDark }); }
}
function crossMark(g, cx, cy, s, col) { el("path", { d: "M" + (cx - s) + " " + (cy - s) + " L" + (cx + s) + " " + (cy + s) + " M" + (cx + s) + " " + (cy - s) + " L" + (cx - s) + " " + (cy + s), stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g); }
function claimLine(g, r, w, x, y, maxw) { var s = X(r); txt(g, tr("claimW") + " " + s.S + " = " + termStr(r, w.terms), x, y, { size: "prompt", fill: C.accentDark, maxw: maxw, sizes: ["prompt", "label", "micro"] }); }
function tableDraw(g, x, y, tw, r, terms, rows, n, bh) {   /* header a | b | Left | Right | mark | note, four row slots; the rows shown are the last four */
  var s = X(r), hdr = 50, rh = clampN(Math.floor((bh - 200) / 4), 58, 76), cA = 80, cB = 80, cL = 150, cR = 150, cM = 60, note = Math.max(0, Math.min(190, tw - 520)), i;
  var xa = x + 6, xb = xa + cA, xl = xb + cB, xr = xl + cL, xm = xr + cR, xn = xm + cM;
  el("rect", { x: x, y: y, width: tw, height: 6 + hdr + 8 + 4 * rh + 6, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  el("rect", { x: x + 6, y: y + 6, width: tw - 12, height: hdr, rx: 14, fill: C.accentPale }, g);
  [[s.a, xa + cA / 2], [s.b, xb + cB / 2], [tr("left"), xl + cL / 2], [tr("right"), xr + cR / 2]].forEach(function (h) { txt(g, h[0], h[1], y + 6 + hdr / 2 + 11, { size: "micro", anchor: "middle", fill: C.accentDark }); });
  var vis = rows.slice(0, n).slice(-4);
  for (i = 0; i < 4; i++) {
    var y0 = y + 6 + hdr + 8 + i * rh, rr = vis[i];
    el("rect", { x: x + 8, y: y0, width: tw - 16, height: rh - 8, rx: 14, fill: "none", stroke: C.hair, "stroke-width": 2.5, "stroke-dasharray": "3 9", "stroke-linecap": "round" }, g);
    if (!rr) continue;
    var a = rr[0], b = rr[1], l = lhs(a, b), q = rhs(terms, a, b), ok = l === q, cy = y0 + (rh - 8) / 2 + 11;
    el("rect", { x: x + 8, y: y0, width: tw - 16, height: rh - 8, rx: 14, fill: ok ? C.goodPale : "#FBE5E0", stroke: ok ? C.good : C.coral, "stroke-width": 3 }, g);
    txt(g, nf(a), xa + cA / 2, cy, { size: "label", anchor: "middle" }); txt(g, nf(b), xb + cB / 2, cy, { size: "label", anchor: "middle" });
    txt(g, nf(l), xl + cL / 2, cy, { size: "label", anchor: "middle" }); txt(g, nf(q), xr + cR / 2, cy, { size: "label", anchor: "middle", maxw: cR - 12 });
    if (ok) tickMark(g, xm + cM / 2, y0 + (rh - 8) / 2, 20, C.good); else crossMark(g, xm + cM / 2, y0 + (rh - 8) / 2, 11, C.coralDark);
    if (note > 100 && ok && (a === 0 || b === 0)) txt(g, s.M + " = 0", xn + note / 2, cy, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: note - 8 });
  }
}

/* ---- the five views; ctl = the controls are on (an action step), otherwise the same picture is shown beside a question ---- */
function viewBuild(g, bw, bh, ctl, r, w) {
  var s = X(r), side = clampN(bh - 190, 240, 340), sx = 76, sy = 88, cov = cover(w.terms), n = cov.filter(function (c) { return c > 0; }).length;
  sqDraw(grp(g, { "data-fig": "1" }), sx, sy, side, 3, 2, cov, [s.A, s.N, s.N, s.B], [s.a, s.b]);
  var cx0 = sx + side + 44, tray = ctl ? 478 : 0, cw = bw - tray - cx0 - 34;
  el("rect", { x: cx0, y: sy - 4, width: cw, height: side - 90, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, s.S + " =", cx0 + cw / 2, sy + (side - 90) / 2 - 10, { size: "xl", anchor: "middle", fill: C.accentDark, maxw: cw - 40, sizes: ["xl", "prompt", "label"] });
  txt(g, termStr(r, w.terms), cx0 + cw / 2, sy + (side - 90) / 2 + 72, { size: "xl", anchor: "middle", fill: C.ink, maxw: cw - 40, sizes: ["xl", "prompt", "label", "micro"] });
  chip(g, cx0 + cw / 2, sy + side - 28, tr("covered", { n: n }), { size: "micro", fill: n === 4 ? C.goodPale : "#fff", stroke: n === 4 ? C.good : C.hair, minw: 300 });
  if (ctl) {
    var tx = bw - 44 - 434, ty = 100, tiles = [["A", s.A], ["B", s.B], ["M", s.M], ["N", s.N]];
    tiles.forEach(function (t, i) {
      var on = w.terms.indexOf(t[0]) >= 0;
      bbtn(g, "tile:" + t[0], t[1], tx + (i % 2) * 222, ty + Math.floor(i / 2) * 118, 212, 104, t[1], function () { toggleTile(t[0]); }, { kind: on ? "selected" : "ghost", size: "prompt", disabled: S.closed, dim: false });
    });
    bbtn(g, "clear", "Clear", tx, ty + 252, 434, 104, tr("clear"), function () { if (!S.closed) { w.terms = []; sfx.tick(); } }, { kind: "ghost", size: "prompt", disabled: S.closed || !w.terms.length });
  }
}
function viewTest(g, bw, bh, ctl, r, w) {
  var lim = limitOf(r, w), n = ctl ? shownOf(r, w) : lim, tw = ctl ? Math.min(900, bw - 44 - 44 - 330 - 30) : bw - 88, done = testDone(r, w) || !ctl, px = bw - 44 - 330;
  claimLine(g, r, w, 44, 70, bw - 100);
  tableDraw(grp(g, { "data-fig": "1" }), 44, 100, tw, r, w.terms, r.pairs, n, bh);
  if (ctl) {
    bbtn(g, "test", "Test", px, 100, 330, 104, tr("test"), startTest, { kind: "primary", size: "prompt", disabled: S.closed || (!!w.run && !testDone(r, w)) });
    if (done && w.run) {
      var ok = lim === r.pairs.length && lhs(r.pairs[lim - 1][0], r.pairs[lim - 1][1]) === rhs(w.terms, r.pairs[lim - 1][0], r.pairs[lim - 1][1]);
      wrapTxt(g, ok ? tr("vAgree") : tr("vBreak", { n: lim }), px, 250, 330, { size: "micro", max: 4, fill: ok ? C.goodDark : C.coralDark });
    }
  }
}
function keypad(g, kx, ky) {
  ["7", "8", "9", "4", "5", "6", "1", "2", "3", "C", "0", "<"].forEach(function (k, i) {
    bbtn(g, "k:" + k, k === "<" ? "delete" : k === "C" ? "clear" : k, kx + (i % 3) * 112, ky + Math.floor(i / 3) * 112, 104, 104, k === "<" ? "←" : k, function () { keyPress(k); }, { kind: k === "C" || k === "<" ? "ghost" : "primary", size: "prompt", disabled: S.closed, dim: false });
  });
}
function exHandle(g, name, p, label) {   /* a pill handle on a corner of its square, the child's own value on it; drawn last */
  var hg = grp(g, { "data-drag": name, "data-own": "1", style: "cursor:grab" }), wd = measure(label, T.label) + 40;
  el("circle", { cx: p[0], cy: p[1], r: 52, fill: "transparent" }, hg);
  el("rect", { x: p[0] - wd / 2, y: p[1] - 28, width: wd, height: 56, rx: 28, fill: C.accent, stroke: "#fff", "stroke-width": 4 }, hg);
  txt(hg, label, p[0], p[1] + 11, { size: "label", anchor: "middle", fill: "#fff" });
}
function viewExplore(g, bw, bh, ctl, r, w) {
  var s = X(r), m = exGeo(bw, bh), a = w.x, b = w.y, fig = grp(g, { "data-fig": "1" }), i;
  GX = ctl ? m : null;
  if (ctl) {   /* only the two empty squares a² and b² on a grid of whole numbers; no number is worked out for the child */
    var u = m.u, x0 = m.x0, y0 = m.y0, hp = handlePts(m, a, b);
    dotGrid(fig, x0, y0, m.F, m.F, u, "#C9D2DE");
    if (a > 0) { el("rect", { x: x0, y: y0, width: a * u, height: a * u, fill: C.accentPale, stroke: C.accent, "stroke-width": 4 }, fig); if (a * u >= 110) txt(fig, s.A, x0 + a * u / 2, y0 + a * u / 2 + 11, { size: "label", anchor: "middle", fill: C.accentDark }); }
    if (b > 0) { el("rect", { x: x0 + a * u, y: y0 + a * u, width: b * u, height: b * u, fill: "#FBE5E0", stroke: C.coral, "stroke-width": 4 }, fig); if (b * u >= 110) txt(fig, s.B, x0 + (a + b / 2) * u, y0 + (a + b / 2) * u + 11, { size: "label", anchor: "middle", fill: C.coralDark }); }
    claimLine(g, r, w, m.cx0, 64, m.kx - 40 - m.cx0);
    var labs = [s.S + " =", s.A + " + " + s.B + " =", tr("diffW") + " ="];
    for (i = 0; i < 3; i++) {
      var by = 92 + i * 118, on = w.box === i;
      txt(g, labs[i], m.lx, by + 52 + 11, { size: "label", anchor: "end", fill: C.ink, maxw: m.lx - m.cx0, sizes: ["label", "micro"] });
      var bg = bbtn(g, "box" + i, "box " + (i + 1), m.bx, by, 226, 104, null, (function (k) { return function () { w.box = k; w.fresh = !!w.v[k]; sfx.tick(); }; })(i), { kind: on ? "selected" : "ghost", r: 20, disabled: S.closed, dim: false });
      if (on) el("rect", { x: m.bx - 5, y: by - 5, width: 236, height: 114, rx: 24, fill: "none", stroke: C.accent, "stroke-width": 4, "pointer-events": "none" }, bg);
      txt(grp(bg, { "data-own": "1" }), w.v[i] || (on ? "?" : ""), m.bx + 113, by + 52 + 18, { size: "xl", anchor: "middle", fill: w.v[i] ? C.ink : C.inkSoft });
    }
    keypad(g, m.kx, Math.max(24, (bh - 440) / 2));
    exHandle(g, "ha", hp.ha, s.a + " = " + a);
    exHandle(g, "hb", hp.hb, s.b + " = " + b);
    return;
  }
  /* after Check (the question step): the whole square at the pair, every piece worked out, the claim's pieces filled and its two rectangles empty */
  var side = Math.min(bh - 100, 460), sx = 60, sy = 66, vals = exVals(a, b), cx0 = sx + side + 60, cw = bw - 34 - cx0;
  sqDraw(fig, sx, sy, side, a, b, cover(w.terms), [nf(a * a), nf(a * b), nf(a * b), nf(b * b)], [s.a + " = " + a, s.b + " = " + b]);
  claimLine(g, r, w, cx0, 70, cw);
  var rows = [s.S + " = " + vals[0], s.A + " + " + s.B + " = " + vals[1], tr("diffW") + ": " + vals[0] + " − " + vals[1] + " = " + vals[2]];
  rows.forEach(function (t, k) {
    var y = 122 + k * 112;
    el("rect", { x: cx0, y: y, width: cw, height: 92, rx: 20, fill: k === 2 ? "#FBE5E0" : "#fff", stroke: k === 2 ? C.coral : C.hair, "stroke-width": 3 }, g);
    txt(g, t, cx0 + 26, y + 46 + 12, { size: "prompt", fill: C.ink, maxw: cw - 52, sizes: ["prompt", "label", "micro"] });
  });
}
function viewEval(g, bw, bh, ctl, r, w) {
  var s = X(r), a = r.ev[0], b = r.ev[1], side = Math.min(340, bh - 150), sx = 70, sy = 90, v = lhs(a, b), kx = bw - 44 - 328;
  sqDraw(grp(g, { "data-fig": "1" }), sx, sy, side, a, b, [1, 1, 1, 1], [nf(a * a), nf(a * b), nf(a * b), nf(b * b)], [s.a + " = " + a, s.b + " = " + b]);
  var cx0 = sx + side + 40, cw = (ctl ? kx - 30 : bw - 34) - cx0;
  el("rect", { x: cx0, y: sy - 4, width: cw, height: 230, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  txt(g, s.S, cx0 + cw / 2, sy + 62, { size: "xl", anchor: "middle", fill: C.accentDark, maxw: cw - 30 });
  txt(g, "(" + a + " + " + b + ")² = " + (ctl ? "?" : String(v)), cx0 + cw / 2, sy + 130, { size: "prompt", anchor: "middle", fill: C.ink, maxw: cw - 30, sizes: ["prompt", "label", "micro"] });
  if (ctl) {
    txt(g, tr("yourAns"), cx0 + cw / 2, sy + 190, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG });
    el("rect", { x: cx0 + cw / 2 - 130, y: sy + 244, width: 260, height: 84, rx: 20, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
    txt(grp(g, { "data-own": "1" }), w.typed || "–", cx0 + cw / 2, sy + 244 + 58, { size: "xl", anchor: "middle", fill: C.ink });
    keypad(g, kx, Math.max(30, (bh - 440) / 2));
  }
}
function viewOrder(g, bw, bh, ctl, r, w) {
  var s = X(r), gap = 18, cw = Math.floor((bw - 88 - gap * 3) / 4), ch = 226, y0 = 76, best = sortedOrd(r), i, fig = grp(g, { "data-fig": "1" });
  r.ord.forEach(function (p, i) {
    var x = 44 + i * (cw + gap), pos = ctl ? w.ord.indexOf(i) : best.indexOf(i), sel = pos >= 0, show = S.closed || !ctl;
    var gg = bbtn(fig, "card" + i, s.a + " " + p[0] + " " + s.b + " " + p[1], x, y0, cw, ch, null, function () { toggleOrd(i); }, { kind: sel ? "selected" : "ghost", r: 22, disabled: !ctl || S.closed, dim: false });
    txt(gg, s.a + " = " + p[0], x + cw / 2 + 14, y0 + 80, { size: "xl", anchor: "middle", fill: C.ink, maxw: cw - 90, sizes: ["xl", "prompt", "label"] });
    txt(gg, s.b + " = " + p[1], x + cw / 2 + 14, y0 + 156, { size: "xl", anchor: "middle", fill: C.ink, maxw: cw - 90, sizes: ["xl", "prompt", "label"] });
    if (show) txt(gg, "= " + nf(lhs(p[0], p[1])), x + cw / 2, y0 + ch - 10, { size: "micro", anchor: "middle", fill: C.accentDark });
    if (sel) { el("circle", { cx: x + 36, cy: y0 + 36, r: 26, fill: C.accent }, gg); txt(gg, String(pos + 1), x + 36, y0 + 47, { size: "label", anchor: "middle", fill: "#fff" }); }
  });
  var ay = y0 + ch + 56;
  gline(g, [60, ay], [bw - 60, ay], C.accent, 6); el("path", { d: pathOf([[bw - 60, ay], [bw - 84, ay - 14], [bw - 84, ay + 14]]), fill: C.accent }, g);
  txt(g, tr("smallW"), 60, ay - 18, { size: "micro", fill: C.inkSoft, weight: REG }); txt(g, tr("largeW"), bw - 60, ay - 18, { size: "micro", anchor: "end", fill: C.inkSoft, weight: REG });
  if (ctl) bbtn(g, "reset", "Reset", 44, ay + 34, 240, 104, tr("reset"), function () { if (!S.closed) { w.ord = []; sfx.tick(); } }, { kind: "ghost", size: "prompt", disabled: S.closed || !w.ord.length });
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    R.guideSeen.basic = 1;   /* the plain rounds' "How to play" card opens only from the i button; the drag-and-type card opens the first time */
    return { terms: (r.pre || []).slice(), run: 0, x: r.start ? r.start[0] : 0, y: r.start ? r.start[1] : 0, v: ["", "", ""], box: 0, fresh: false, typed: "", ord: [] };
  },
  task: function (r, id) {
    if (id === "build") return T2(r.bk === "W" ? "tBuildW" : r.L[0] === "p" ? "tBuildP" : "tBuildT", r);
    if (id === "test") return T2("tTest", r);
    if (id === "find") return T2("tFind", r);
    if (id === "set") return T2("tSet", r, { x: r.set[0], y: r.set[1] });
    if (id === "eval") return T2("tEval", r, { x: r.ev[0], y: r.ev[1] });
    if (id === "order") return T2("tOrder", r);
    return T2(r.pk.q, r, r.set ? { g: nf(2 * r.set[0] * r.set[1]) } : null);
  },
  say: function (r, id) { return id === "build" ? tr("sayBuild") : id === "test" ? tr("sayTest") : id === "find" || id === "set" ? T2("sayFind", r) : id === "eval" ? tr("sayEval") : id === "order" ? tr("sayOrder") : tr("sayPick"); },
  ready: function (r, id, w) {
    okW(w);
    if (id === "build") return w.terms.length > 0;
    if (id === "test") return testDone(r, w);
    if (isExplore(id)) return w.v.every(function (t) { return t !== ""; });
    if (id === "eval") return w.typed.length > 0;
    if (id === "order") return w.ord.length === r.ord.length;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "build") {
      if (sameSet(w.terms, r.tgt)) return null;
      var c = cover(w.terms); return { kind: r.bk === "W" ? "w" : c.some(function (x) { return x === 0; }) ? "empty" : c.some(function (x) { return x > 1; }) ? "twice" : "w" };
    }
    if (isExplore(id)) {   /* the pair first (round 3 names it), then each box against the child's own pair, then the zero trap (round 2) */
      if (id === "set" && (w.x !== r.set[0] || w.y !== r.set[1])) return { kind: "pair" };
      var ev = exVals(w.x, w.y), k;
      for (k = 0; k < 3; k++) if (Number(w.v[k]) !== ev[k]) return { kind: "box", i: k };
      return id === "find" && (w.x === 0 || w.y === 0) ? { kind: "zero" } : null;
    }
    if (id === "eval") return Number(w.typed) === lhs(r.ev[0], r.ev[1]) ? null : { kind: "eval" };
    if (id === "order") return w.ord.join() === sortedOrd(r).join() ? null : { kind: "order" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") w.terms = r.tgt.slice();
    if (id === "test") { if (!w.run) w.run = now() - 20000; }
    if (id === "find" && (w.x === 0 || w.y === 0)) { w.x = r.start[0]; w.y = r.start[1]; }   /* a pair with no 0 the child chose is kept; never 1 and 1 (the next question's answer) */
    if (id === "set") { w.x = r.set[0]; w.y = r.set[1]; }
    if (isExplore(id)) w.v = exVals(w.x, w.y).map(String);
    if (id === "eval") w.typed = String(lhs(r.ev[0], r.ev[1]));
    if (id === "order") w.ord = sortedOrd(r);
  },
  pick: function (r) { var o = r.pk.opts(r); return { opts: o, ans: o[r.pk.ans] }; },
  truth: function (r) { return r.pk.opts(r)[r.pk.ans]; },
  msg: function (r, id, kind, j) {
    var w = S.w, sm = r.small, st = r.set;
    if (id === "build") {
      if (kind === "right") return T2(r.bk === "W" ? "rBuildW" : "rBuildT", r);
      if (kind === "ans") return T2(r.bk === "W" ? "ansBuildW" : "ansBuildT", r);
      return j && j.kind === "empty" ? tr("mEmpty") : j && j.kind === "twice" ? tr("mTwice") : T2(r.bk === "W" ? "missBuildW" : "mEmpty", r);
    }
    if (id === "test") return kind === "right" ? tr(r.bk === "W" ? "rTestW" : "rTestT") : tr("ansPick");
    if (isExplore(id)) {
      var ev = exVals(w.x, w.y), o = { x: w.x, y: w.y, l: ev[0], r: ev[1], g: ev[2] };
      if (kind === "right") return T2(id === "find" ? "rFind" : "rSet", r, o);
      if (kind === "ans") return T2(id === "find" ? "ansFind" : "ansSet", r, o);
      if (j && j.kind === "pair") return T2("mPair", r, { x: st[0], y: st[1] });
      if (j && j.kind === "zero") return T2("mZero", r);
      return j && j.i === 2 ? tr("mBox2") : T2(j && j.i === 1 ? "mBox1" : "mBox0", r);
    }
    if (id === "eval") { var v = nf(lhs(r.ev[0], r.ev[1])); return kind === "right" ? T2("rEval", r, { v: v }) : kind === "ans" ? T2("ansEval", r, { v: v }) : tr("missEval"); }
    if (id === "order") return kind === "right" ? T2("rOrder", r, { o: sortedOrd(r).map(function (i) { return nf(lhs(r.ord[i][0], r.ord[i][1])); }).join(", ") }) : kind === "ans" ? tr("ansOrder") : T2("missOrder", r);
    var sl = r.small ? { l: nf(lhs(sm[0], sm[1])), r: nf(rhs(["A", "B"], sm[0], sm[1])) } : st ? { g: nf(2 * st[0] * st[1]) } : null;
    return kind === "right" ? T2(r.pk.ok, r, sl) : kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    if (id === "build") return r.bk === "W" ? [T2("hBw1", r), T2("hBw2", r), T2("hBw3", r)] : [T2("hBt1", r), T2("hBt2", r), T2("hBt3", r)];
    if (id === "test") return [tr("hT1"), tr("hT2"), tr("hT3")];
    if (id === "find") return [tr("hF1"), tr("hF2"), T2("hF3", r)];
    if (id === "set") return [T2("hS1", r), T2("hF3", r), T2("hS3", r)];
    if (id === "eval") return [tr("hE1"), tr("hE2"), tr("hE3")];
    if (id === "order") return [T2("hO1", r), tr("hO2"), tr("hO3")];
    return r.pk.h.map(function (k) { return T2(k, r); });
  },
  working: function (r) {
    var bi = r.steps.indexOf("build") >= 0, p0 = r.pairs && r.pairs[0], sm = r.small, st = r.set;
    if (r.pairs && r.bk === "W") return [T2("w1a", r, { x: p0[0], y: p0[1], l: nf(lhs(p0[0], p0[1])) }), T2("w1b", r), T2("w1c", r)];
    if (sm) return [T2("w2a", r, { l: nf(lhs(sm[0], sm[1])), r: nf(rhs(["A", "B"], sm[0], sm[1])) }), T2("w2b", r)];
    if (st) return [T2("w3a", r, { x: st[0], y: st[1], l: nf(lhs(st[0], st[1])), r: nf(rhs(["A", "B"], st[0], st[1])) }), T2("w3b", r, { x: st[0], y: st[1], g: nf(2 * st[0] * st[1]) })];
    if (r.ev) { var a = r.ev[0], b = r.ev[1]; return [T2("w5a", r, { x: a, y: b, p1: a * a, p2: a * b, p3: b * b, v: lhs(a, b) }), tr("w5b")]; }
    if (r.ord) return [T2("w6a", r, { o: sortedOrd(r).map(function (i) { return nf(lhs(r.ord[i][0], r.ord[i][1])); }).join(", ") }), tr("w5b")];
    return [T2("w4a", r), T2("w4b", r), tr("w4c")];
  },
  snap: function (r, w, id) { return { claim: termStr(r, w.terms), tiles: sortTerms(w.terms), pairsTested: r.pairs ? (w.run ? shownOf(r, w) : 0) : 0, pair: isExplore(id) ? [w.x, w.y] : null, boxes: isExplore(id) ? w.v.slice() : null, typedAnswer: w.typed, orderChosen: w.ord.slice() }; },
  solve: function (r, id, w) {
    if (id === "build") w.terms = r.tgt.slice();
    if (id === "test") w.run = now() - 20000;
    if (id === "find") { w.x = 2; w.y = 3; w.v = exVals(2, 3).map(String); }
    if (id === "set") { w.x = r.set[0]; w.y = r.set[1]; w.v = exVals(w.x, w.y).map(String); }
    if (id === "eval") w.typed = String(lhs(r.ev[0], r.ev[1]));
    if (id === "order") w.ord = sortedOrd(r);
  },
  wrong: function (r, id, w) {
    if (id === "build") w.terms = ["N"];
    if (id === "find") { w.x = 0; w.y = 5; w.v = exVals(0, 5).map(String); }   /* right sums, but a pair with a 0 */
    if (id === "set") { w.x = 1; w.y = 1; w.v = exVals(1, 1).map(String); }   /* not the pair asked for */
    if (id === "eval") w.typed = "1";
    if (id === "order") w.ord = sortedOrd(r).slice().reverse();
  },
  introArt: function (g, x, y, w, h) { sqDraw(g, x + w / 2 - 110, y + h / 2 - 110, 220, 3, 2, [1, 1, 1, 1], null, null); },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = okW(S.w), id = stepId(), ctl = !isPick(id), v = ctl ? id : r.steps[r.steps.indexOf("pick") - 1];
    if (v === "build") viewBuild(g, bw, bh, ctl, r, w);
    else if (v === "test") viewTest(g, bw, bh, ctl, r, w);
    else if (v === "find" || v === "set") viewExplore(g, bw, bh, ctl, r, w);
    else if (v === "eval") viewEval(g, bw, bh, ctl, r, w);
    else viewOrder(g, bw, bh, ctl, r, w);
  },
  pointer: function (kind, x, y, name) {   /* drag a or b: the a pill along the top edge, the b pill from the far corner; whole numbers 0..6 */
    var w = S.w; if (!GX || !isExplore(stepId())) { DRG = null; return; }
    if (kind === "down") { DRG = name === "ha" || name === "hb" ? { n: name, x0: x, y0: y, v0: name === "ha" ? w.x : w.y } : null; return; }
    if (!DRG) return;
    if (kind !== "cancel") {
      var dx = (x - DRG.x0) / GX.u, dy = (y - DRG.y0) / GX.u, d = DRG.n === "ha" ? dx : Math.abs(dx) > Math.abs(dy) ? dx : dy, key = DRG.n === "ha" ? "x" : "y";
      var v = clampN(DRG.v0 + Math.round(d), 0, VMAX); if (v !== w[key]) { w[key] = v; sfx.tick(); }
    }
    if (kind === "up" || kind === "cancel") DRG = null;
  },
  secrets: function (r, id, w) {   /* not on screen before Check: the round-3 sums at 3 and 4 (round 2: the sums at the child's own pair, when longer than one digit) */
    if (isExplore(id)) { var p = id === "set" ? r.set : [w.x, w.y]; return exVals(p[0], p[1]).map(String).filter(function (t) { return t.length > 1; }); }
    if (id === "eval") return [String(lhs(r.ev[0], r.ev[1]))];
    return [ENG.truth(r)];
  },
  selfcheck: function () {
    var bad = [], a, b;
    for (a = 0; a <= VMAX; a++) for (b = 0; b <= VMAX; b++) {
      var v = exVals(a, b);
      if (v[0] !== (a + b) * (a + b) || v[1] !== a * a + b * b || v[2] !== 2 * a * b) bad.push("sums at " + a + "," + b);
      if ((v[2] === 0) !== (a === 0 || b === 0)) bad.push("the claim holds at " + a + "," + b + " with no 0");
    }
    RR.forEach(function (r, i) {
      var t = "r" + (i + 1), o = r.pk.opts(r), s = X(r);
      if (o.filter(function (x, k) { return o.indexOf(x) !== k; }).length || r.pk.ans < 0 || r.pk.ans >= o.length) bad.push(t + " options");
      if (r.start) {
        if (r.start[0] < 1 || r.start[1] < 1) bad.push(t + " starts on a pair with a 0");
        if (r.start[0] > VMAX || r.start[1] > VMAX) bad.push(t + " start off the grid");
        if (r.set && r.start.join() === r.set.join()) bad.push(t + " starts on the pair it asks for");
        if (r.small && r.start.join() === r.small.join()) bad.push(t + " starts on the question's answer");
        if (o.indexOf(s.a + " = " + r.start[0] + ", " + s.b + " = " + r.start[1]) >= 0) bad.push(t + " start (also the reveal pair) is one of the options");
      }
      if (r.set) {
        if (r.set[0] > VMAX || r.set[1] > VMAX) bad.push(t + " target off the grid");
        if (o[r.pk.ans] !== s.M || exVals(r.set[0], r.set[1])[2] !== 2 * r.set[0] * r.set[1]) bad.push(t + " difference is not 2ab");
      }
      if (r.small) {
        if (lhs(r.small[0], r.small[1]) === rhs(["A", "B"], r.small[0], r.small[1])) bad.push(t + " smallest pair does not break the claim");
        if (o[r.pk.ans] !== s.a + " = " + r.small[0] + ", " + s.b + " = " + r.small[1] || r.small[0] + r.small[1] !== 2) bad.push(t + " smallest pair");
      }
      if (r.pairs) r.pairs.forEach(function (p) { if (lhs(p[0], p[1]) !== rhs(r.tgt, p[0], p[1])) bad.push(t + " row " + p + " disagrees"); });
      if (r.ord) { var ls = r.ord.map(function (p) { return lhs(p[0], p[1]); }); if (ls.filter(function (x, k) { return ls.indexOf(x) !== k; }).length) bad.push(t + " order ties"); }
    });
    return bad;
  },
  guideKey: function (r) { return isExplore(r.steps[0]) ? "explore" : "basic"; },
  guide: function (r) { return isExplore(r.steps[0]) ? [{ pic: "drag", t: tr("g1") }, { pic: "box", t: tr("g2") }, { pic: "keys", t: tr("g3") }] : [{ pic: "tap", t: tr("g4") }, { pic: "check", t: tr("g5") }]; },
  guideArt: function (g, pic, cx, cy) {
    if (pic === "drag") {
      el("rect", { x: cx - 70, y: cy - 30, width: 66, height: 66, fill: C.accentPale, stroke: C.accent, "stroke-width": 4 }, g);
      el("rect", { x: cx - 4, y: cy + 36, width: 40, height: 40, fill: "#FBE5E0", stroke: C.coral, "stroke-width": 4 }, g);
      el("rect", { x: cx - 30, y: cy - 52, width: 80, height: 44, rx: 22, fill: C.accent }, g); txt(g, "a", cx + 10, cy - 21, { size: "micro", anchor: "middle", fill: "#fff" });
      el("path", { d: "M" + (cx + 62) + " " + (cy - 30) + " h44 m-13 -13 l13 13 l-13 13", fill: "none", stroke: C.inkSoft, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    } else if (pic === "box" || pic === "tap") {
      el("rect", { x: cx - 70, y: cy - 36, width: 140, height: 76, rx: 18, fill: "url(#gPale)", stroke: C.accent, "stroke-width": 4 }, g);
      txt(g, pic === "box" ? "?" : "a²", cx, cy + 14, { size: "label", anchor: "middle", fill: C.accentDark });
      el("circle", { cx: cx + 50, cy: cy + 34, r: 13, fill: C.purple || C.accent, opacity: 0.85 }, g);
    } else if (pic === "keys") {
      ["4", "9"].forEach(function (k, i) { el("rect", { x: cx - 100 + i * 70, y: cy - 30, width: 60, height: 60, rx: 14, fill: "url(#gAccent)" }, g); txt(g, k, cx - 70 + i * 70, cy + 11, { size: "micro", anchor: "middle", fill: "#fff" }); });
      el("rect", { x: cx + 50, y: cy - 30, width: 80, height: 60, rx: 14, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g); txt(g, "49", cx + 90, cy + 11, { size: "micro", anchor: "middle", fill: C.ink });
    } else {
      el("rect", { x: cx - 100, y: cy - 34, width: 200, height: 68, rx: 34, fill: "url(#gAccent)" }, g); txt(g, tr("check"), cx, cy + 11, { size: "label", anchor: "middle", fill: "#fff", maxw: 180 });
    }
  },
  geo: function () { var r = roundOf(), w = S.w, hp = GX ? handlePts(GX, w.x, w.y) : null; return { u: GX ? GX.u : 0, ha: hp && hp.ha, hb: hp && hp.hb, box: w.box, v: w.v.slice(), x: w.x, y: w.y, terms: w.terms.slice(), typed: w.typed, ord: w.ord.slice(), shown: r.pairs ? shownOf(r, w) : 0, limit: r.pairs ? limitOf(r, w) : 0, tgt: r.tgt, set: r.set, ev: r.ev, best: r.ord ? sortedOrd(r) : null }; },
  pillKeys: {
    sayBuild: 0, sayTest: 0, sayFind: { a: "a", b: "b" }, sayEval: 0, sayOrder: 0, sayPick: 0, rFind: { l: 144, r: 72 }, mPair: { a: "a", b: "b", x: 3, y: 4 },
    mBox0: { S: "(a+b)²" }, mBox1: { A: "a²", B: "b²" }, mBox2: 0, mZero: 0,
    sAgree: { n: 4 }, sBreak: { n: 4, l: 12.25, r: 9.25 }, rBuildW: { S: "(a+b)²", A: "a²", B: "b²" }, rBuildT: 0, rTestW: 0, rTestT: 0, rP1: { M: "2ab" }, rP2: { l: 4, r: 2 },
    rSet: { l: 144, r: 72, g: 72 }, rP3: { M: "2ab", g: 24 }, rP4: 0, rEval: { v: 289 }, rP5: 0, rOrder: { o: "169, 361, 484, 529" }, rP6: 0,
    mEmpty: 0, mTwice: 0, missBuildW: { A: "a²", B: "b²" }, missEval: 0, missOrder: { S: "(a+b)²" }, missPick: 0,
    ansBuildW: { A: "a²", B: "b²" }, ansBuildT: { A: "a²", B: "b²", M: "2ab" }, ansFind: { a: "a", b: "b", x: 6, y: 6, l: 144, r: 72 }, ansSet: { x: 6, y: 6, l: 144, r: 72, g: 72 }, ansEval: { v: 289 }, ansOrder: 0, ansPick: 0,
    hBw1: 0, hBw2: 0, hBw3: { A: "a²", B: "b²", M: "2ab" }, hBt1: 0, hBt2: 0, hBt3: 0, hT1: 0, hT2: 0, hT3: 0, hF1: 0, hF2: 0, hF3: { S: "(a+b)²" }, hS1: { a: "a", b: "b" }, hS3: { A: "a²", B: "b²" },
    hE1: 0, hE2: 0, hE3: 0, hO1: { S: "(a+b)²" }, hO2: 0, hO3: 0, hP1b: 0, hP1c: 0, hP2a: { a: "a", b: "b" }, hP2b: 0, hP2c: 0, hP3a: 0, hP3b: 0, hP3c: { a: "a", b: "b" },
    hP4a: 0, hP4b: 0, hP4c: 0, hP5a: 0, hP5b: 0, hP5c: 0, hP6a: 0, hP6b: 0, hP6c: 0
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "identity_generaliser" });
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
