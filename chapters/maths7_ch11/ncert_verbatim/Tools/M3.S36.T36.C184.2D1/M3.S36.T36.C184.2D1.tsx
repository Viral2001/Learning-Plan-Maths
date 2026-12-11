// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch11_viral_newtools/class7_ch11_hcf_or_lcm_decider.html ("HCF or LCM Decider", M3.S36.T36.C184.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S36.T36.C184.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="HCF or LCM Decider board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="HCF or LCM Decider"></svg>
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
/* HCF or LCM Decider · class7_ch11_hcf_or_lcm_decider · CBSE Class 7 NCERT Ganita Prakash ch 11 "Finding Common Ground" (HCF / LCM).
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Two steps per round: pick HCF or LCM, then pick the number that solves the story. The hero picture is a Gemini image embedded as WebP; the board is drawn.
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero": "data:image/webp;base64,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"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S36.T36.C184.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function say(text, kind) { var fn = typeof text === "function" ? text : null; S.pill = { text: fn ? fn() : text, fn: fn, kind: kind || "info", at: now() }; }   /* a function is re-run when the language changes */
function mm(r, id, kind, j) { var ch = S.chosen; return function () { var k = S.chosen; S.chosen = ch; try { return ENG.msg(r, id, kind, j); } finally { S.chosen = k; } }; }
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
    if (ok) { stepDone(id, mm(r, id, "right")); invalidate(); return; }
    stepMiss(id, mm(r, id, "miss"), function () { say(mm(r, id, "ans"), "info"); });
    S.chosen = S.closed ? S.chosen : null; invalidate(); return;
  }
  var j = ENG.judge(r, id, S.w);
  ev("answer_checked", { index: S.i, stage: id, correct: !j });
  if (!j) { stepDone(id, mm(r, id, "right")); invalidate(); return; }
  stepMiss(id, mm(r, id, "miss", j), function () { ENG.reveal(r, id, S.w); say(mm(r, id, "ans"), "info"); });
  invalidate();
}
function choose(v) { if (S.closed || !isPick(stepId())) return; S.chosen = v; sfx.tick(); R.lastAct = now(); invalidate(); }
function hintLines() { return ENG.hints(roundOf(), stepId(), S.w); }
function askHint(auto) {
  if (S.screen !== "walk" || S.closed) return;
  var hs = hintLines(), i = S.i;
  if (!S.hintPaid[i]) { S.hintPaid[i] = true; S.points -= 50; }
  if (S.hintRung < hs.length) { var hi = S.hintRung; say(function () { return hintLines()[hi] || ""; }, "hint"); if (ENG.onHint) ENG.onHint(roundOf(), stepId(), S.w, S.hintRung); S.hintRung++; S.hintCard = false; }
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
  var tw = isHint ? measure(tr("hint"), T.micro) + 28 : 0, pre = isMiss || isGood ? 52 : isHint ? tw + 18 : 0;
  var lines = p.text ? wrapLines(p.text, B.w - 60 - pre, T.micro) : [""], two = lines.length > 1;   /* a long line wraps to two, and the pill grows upward to hold both */
  var py = two ? B.y - 40 : B.y, ph = two ? B.h + 40 : B.h;
  var sk = isMiss ? anim(p.at, 500) : null, fl = anim(isMiss || isGood ? p.at : 0, 900);
  var bg = grp(g, sk ? { class: "np-shake", style: sk } : {});
  el("rect", { x: B.x, y: py, width: B.w, height: ph, rx: 25, fill: "#fff", stroke: stroke, "stroke-width": 3, class: fl ? "np-glow" : null, style: fl }, bg);
  var x0 = B.x + 30, cy = py + ph / 2;
  if (isMiss) {
    var mp = anim(p.at, 500), md = grp(bg, mp ? { class: "np-pop", style: mp } : {});
    el("circle", { cx: x0 + 17, cy: cy, r: 17, fill: C.coral }, md);
    el("path", { d: "M" + (x0 + 10) + " " + (cy - 7) + " L" + (x0 + 24) + " " + (cy + 7) + " M" + (x0 + 24) + " " + (cy - 7) + " L" + (x0 + 10) + " " + (cy + 7), stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, md);
  } else if (isGood) {
    var gx = x0 + 17, gp = anim(p.at, 500), gd = grp(bg, gp ? { class: "np-pop", style: gp } : {});
    el("circle", { cx: gx, cy: cy, r: 17, fill: C.good }, gd); tickMark(gd, gx, cy + 1, 18, "#fff");
    var gr = anim(p.at, 800);
    if (gr) {
      el("circle", { cx: gx, cy: cy, r: 17, fill: "none", stroke: C.good, "stroke-width": 3, class: "np-ring", style: gr }, bg);
      var sc = [C.star, C.good, C.accentLight, C.coral];
      for (var q = 0; q < 8; q++) { var qa = q * Math.PI / 4; el("circle", { cx: gx, cy: cy, r: 4.5, fill: sc[q % 4], class: "np-spark", style: gr + ";--dx:" + Math.round(Math.cos(qa) * 46) + "px;--dy:" + Math.round(Math.sin(qa) * 26) + "px" }, bg); }
    }
  } else if (isHint) {
    el("rect", { x: x0, y: cy - 17, width: tw, height: 34, rx: 17, fill: C.warm }, bg);
    txt(bg, tr("hint"), x0 + tw / 2, cy + 10, { size: "micro", anchor: "middle", fill: "#fff" });
  }
  x0 += pre;
  var lh = T.micro * 1.34;
  lines.slice(0, 2).forEach(function (ln, i) { txt(bg, ln, x0, cy + 11 + (i - (Math.min(lines.length, 2) - 1) / 2) * lh, { size: "micro", fill: C.ink }); });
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
function tex(key) {   /* a Gemini texture as a fill for any shape: "url(#tx_key)" */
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
  var hasBtn = !S.closed, cw = 1472 - 40 - (hasBtn ? 250 : 0);
  var lay = layoutData(task, cw, ["prompt", "label", "micro"]), th = cardH(lay.lines.length);
  card(g, 64, 108, 1472, th);
  var lh = T[lay.size] * 1.36, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr("check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
  placeEngine(64, wy, bw, bh); drawScene(bw, bh);
  if (pk) {
    var p = ENG.pick(r, id), lay2 = pickLayout(p.opts.length, 1134, wy + 6), grpS = grp(g, { "data-band": "surface" });
    p.opts.forEach(function (o, i) {
      var b = lay2[i], isAns = S.closed && o === p.ans, picked = S.chosen === i;
      button(grpS, "opt:" + o, o, b.x, b.y, b.w, b.h, o, (function (v) { return function () { choose(v); }; })(i),
        { kind: isAns ? "good" : "ghost", selected: picked && !isAns, r: 26, frac: true, fsize: p.opts.length > 4 ? 44 : 52, disabled: S.closed, dim: false, size: p.big || "prompt" });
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
  var hw = 540, hh = 360, hx = 800 - hw / 2, hy = 226, cp = document.getElementById("heroClip");
  if (!cp) { cp = el("clipPath", { id: "heroClip" }, defs); el("rect", { x: hx, y: hy, width: hw, height: hh, rx: 30 }, cp); }
  el("rect", { x: hx - 6, y: hy - 6, width: hw + 12, height: hh + 12, rx: 34, fill: "#fff", stroke: C.hair, "stroke-width": 3, filter: "url(#fCard)" }, g);
  el("image", { href: IMG.hero, x: hx, y: hy, width: hw, height: hh, preserveAspectRatio: "xMidYMid slice", "clip-path": "url(#heroClip)" }, g);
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
  if (S.pill.fn) S.pill.text = S.pill.fn(); else if (S.screen === "walk" && !S.closed && S.pill.kind === "info") say(stageSay());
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
    else stepMiss(id, "", function () { ENG.reveal(roundOf(), id, S.w); say(mm(roundOf(), id, "ans"), "info"); });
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

/* ---------------------------------------------------------------- HCF or LCM Decider: words */
Object.assign(STR, {
  title: ["HCF or LCM Decider", "म.स. या ल.स. तय करो", "ગુ.સા.અ. કે લ.સા.અ. નક્કી કરો"],
  blurb: ["Splitting or meeting? Decide: HCF or LCM, then solve!", "बाँटना है या मिलना? म.स. या ल.स. चुनो, फिर हल करो!", "વહેંચવું કે મળવું? ગુ.સા.અ. કે લ.સા.અ. પસંદ કરો, પછી ઉકેલો!"],
  finishTitle: ["HCF or LCM: you can decide!", "म.स. या ल.स.: अब तुम तय कर सकते हो!", "ગુ.સા.અ. કે લ.સા.અ.: હવે તમે નક્કી કરી શકો!"],
  nH: ["HCF", "म.स.", "ગુ.સા.અ."], nL: ["LCM", "ल.स.", "લ.સા.અ."],
  tile: ["tile", "टाइल", "ટાઇલ"], u_ft: ["ft", "फुट", "ફૂટ"],
  nowSolve: ["Now solve:", "अब हल करो:", "હવે ઉકેલો:"],
  sayM: ["Which one do you need: HCF or LCM?", "तुम्हें कौन-सा चाहिए: म.स. या ल.स.?", "તમને કયું જોઈએ: ગુ.સા.અ. કે લ.સા.અ.?"],
  sayN: ["Pick the number that solves it.", "हल वाली संख्या चुनो।", "ઉકેલ આપતી સંખ્યા પસંદ કરો."],
  missMH: ["Not quite: nothing repeats here. The numbers are split into equal parts.", "अभी नहीं: यहाँ कुछ दोहराया नहीं जाता। संख्याएँ बराबर भागों में बाँटी जाती हैं।", "હજી નહીં: અહીં કંઈ ફરી ફરી થતું નથી. સંખ્યાઓ સરખા ભાગમાં વહેંચાય છે."],
  missML: ["Not quite: nothing is split here. Things repeat until they match.", "अभी नहीं: यहाँ कुछ बाँटा नहीं जाता। चीज़ें मिलने तक दोहराई जाती हैं।", "હજી નહીં: અહીં કંઈ વહેંચાતું નથી. વસ્તુઓ મળે ત્યાં સુધી ફરી ફરી થાય છે."],
  hint1M: ["Are the numbers split into equal parts, or do they repeat until they match?", "संख्याएँ बराबर भागों में बँटती हैं, या मिलने तक दोहराई जाती हैं?", "સંખ્યાઓ સરખા ભાગમાં વહેંચાય છે, કે મળે ત્યાં સુધી ફરી ફરી થાય છે?"],
  hbH: ["Splitting into equal parts means a common factor: pick HCF.", "बराबर भागों में बाँटना यानी उभयनिष्ठ गुणनखंड: म.स. चुनो।", "સરખા ભાગમાં વહેંચવું એટલે સામાન્ય અવયવ: ગુ.સા.અ. પસંદ કરો."],
  hbL: ["Repeating until they match means a common multiple: pick LCM.", "मिलने तक दोहराना यानी उभयनिष्ठ गुणज: ल.स. चुनो।", "મળે ત્યાં સુધી ફરી ફરી થવું એટલે સામાન્ય અવયવી: લ.સા.અ. પસંદ કરો."],
  ansM: ["The answer is {m}.", "उत्तर {m} है।", "જવાબ {m} છે."],
  ansN: ["The answer is {v}: see the picture.", "उत्तर {v} है: चित्र देखो।", "જવાબ {v} છે: ચિત્ર જુઓ."],
  rightH: ["Yes: {v}! The HCF of {a} and {b} is {G}.", "सही: {v}! {a} और {b} का म.स. {G} है।", "સાચું: {v}! {a} અને {b} નો ગુ.સા.અ. {G} છે."],
  rightL: ["Yes: {v}! The LCM of {a} and {b} is {L}.", "सही: {v}! {a} और {b} का ल.स. {L} है।", "સાચું: {v}! {a} અને {b} નો લ.સા.અ. {L} છે."],
  rightP: ["Yes: {v} pieces! The longest piece is the HCF, {G} cm.", "सही: {v} टुकड़े! सबसे लंबा टुकड़ा म.स. है, {G} सेमी।", "સાચું: {v} ટુકડા! સૌથી લાંબો ટુકડો ગુ.સા.અ. છે, {G} સેમી."],
  missO: ["{v} is the {o} of {a} and {b}. This story needs the {m}.", "{v}, {a} और {b} का {o} है। इस कहानी में {m} चाहिए।", "{v}, {a} અને {b} નો {o} છે. આ વાર્તામાં {m} જોઈએ."],
  missBH: ["{v} divides {a} and {b}, but a bigger number does too.", "{v} दोनों को भाग देता है, पर कोई बड़ी संख्या भी देती है।", "{v} બંનેને ભાગે છે, પણ કોઈ મોટી સંખ્યા પણ ભાગે છે."],
  missBL: ["{v} is a common multiple, but a smaller one comes first.", "{v} उभयनिष्ठ गुणज है, पर उससे छोटा पहले आता है।", "{v} સામાન્ય અવયવી છે, પણ તેનાથી નાની પહેલાં આવે છે."],
  missS: ["Adding {a} + {b} gives {v}. Think again about the story.", "{a} + {b} = {v}। कहानी पर फिर से सोचो।", "{a} + {b} = {v}. વાર્તા વિશે ફરી વિચારો."],
  missP: ["{a} × {b} = {v} is a common multiple, but not the first.", "{a} × {b} = {v} उभयनिष्ठ गुणज है, पर पहला नहीं।", "{a} × {b} = {v} સામાન્ય અવયવી છે, પણ પહેલી નથી."],
  missW: ["{v} cm is one piece. The question asks how many pieces.", "{v} सेमी एक टुकड़ा है। प्रश्न टुकड़ों की संख्या पूछता है।", "{v} સેમી એક ટુકડો છે. પ્રશ્ન ટુકડાની સંખ્યા પૂછે છે."],
  hnH1: ["Which numbers divide both {a} and {b} exactly?", "कौन-सी संख्याएँ {a} और {b} दोनों को पूरा भाग देती हैं?", "કઈ સંખ્યાઓ {a} અને {b} બંનેને પૂરેપૂરી ભાગે છે?"],
  hnL1: ["Count in steps of {a}, then of {b}. Which number is in both lists?", "{a} के गुणज और {b} के गुणज गिनो। कौन-सी संख्या दोनों में है?", "{a} ની અવયવી અને {b} ની અવયવી ગણો. કઈ સંખ્યા બંનેમાં છે?"],
  hnW: ["First find the longest piece that fits {a} and {b} exactly.", "पहले सबसे लंबा टुकड़ा खोजो जो {a} और {b} में ठीक बैठे।", "પહેલાં સૌથી લાંબો ટુકડો શોધો જે {a} અને {b} માં બરાબર બેસે."],
  wf: ["Factors of {z}: {list}", "{z} के गुणनखंड: {list}", "{z} ના અવયવ: {list}"],
  wm: ["Multiples of {z}: {list}", "{z} के गुणज: {list}", "{z} ની અવયવી: {list}"],
  wcH: ["Common factors: {list}. Highest: {G}.", "उभयनिष्ठ गुणनखंड: {list}। सबसे बड़ा: {G}।", "સામાન્ય અવયવ: {list}. સૌથી મોટો: {G}."],
  wcL: ["First common multiple: {L}.", "पहला उभयनिष्ठ गुणज: {L}।", "પહેલી સામાન્ય અવયવી: {L}."],
  wp: ["Pieces: {a} ÷ {G} + {b} ÷ {G} = {x} + {y} = {n}.", "टुकड़े: {a} ÷ {G} + {b} ÷ {G} = {x} + {y} = {n}।", "ટુકડા: {a} ÷ {G} + {b} ÷ {G} = {x} + {y} = {n}."]
});
function P(id, o) { for (var k in o) STR[k + id] = o[k]; }
P(1, {
  story: ["A floor is {a} ft by {b} ft. Square tiles of one size must cover it, and no tile may be cut. The tiles should be as big as possible.", "एक फर्श {a} फुट × {b} फुट का है। एक ही माप की वर्गाकार टाइलों से उसे ढकना है, कोई टाइल काटी नहीं जाएगी। टाइलें जितनी बड़ी हो सकें, उतनी बड़ी हों।", "એક ભોંયતળિયું {a} ફૂટ × {b} ફૂટનું છે. એક જ માપની ચોરસ ટાઇલ્સથી તેને ઢાંકવાનું છે અને કોઈ ટાઇલ કાપવાની નથી. ટાઇલ્સ શક્ય તેટલી મોટી હોવી જોઈએ."],
  why: ["Whole tiles must fit {a} ft and {b} ft exactly: a common factor, the highest one (HCF).", "पूरी टाइलें {a} और {b} फुट में ठीक बैठें: उभयनिष्ठ गुणनखंड, सबसे बड़ा (म.स.)।", "આખી ટાઇલ {a} અને {b} ફૂટમાં બરાબર બેસે: સામાન્ય અવયવ, સૌથી મોટો (ગુ.સા.અ.)."],
  q: ["what is the side of each tile, in ft?", "हर टाइल की भुजा कितने फुट है?", "દરેક ટાઇલની બાજુ કેટલા ફૂટ છે?"],
  hc: ["Whole tiles must fit {a} ft and {b} ft. Is that splitting or repeating?", "पूरी टाइलें {a} और {b} फुट में बैठनी हैं। यह बाँटना है या दोहराना?", "આખી ટાઇલ {a} અને {b} ફૂટમાં બેસવી જોઈએ. આ વહેંચવું છે કે ફરી ફરી થવું?"],
  cap: ["{x} × {y} = {n} tiles, each {G} ft wide", "{x} × {y} = {n} टाइलें, हर एक {G} फुट चौड़ी", "{x} × {y} = {n} ટાઇલ્સ, દરેક {G} ફૂટ પહોળી"]
});
P(2, {
  story: ["A toran is made by joining strips of {a} cm. Another toran is made from strips of {b} cm. Both torans must be the same length, and as short as possible.", "{a} सेमी की पट्टियों को जोड़कर एक तोरण बनता है। {b} सेमी की पट्टियों से दूसरा तोरण बनता है। दोनों तोरण एक जैसी लंबाई के हों, और जितने छोटे हो सकें, उतने छोटे।", "{a} સેમીની પટ્ટીઓ જોડીને એક તોરણ બને છે. {b} સેમીની પટ્ટીઓથી બીજું તોરણ બને છે. બંને તોરણ સરખી લંબાઈનાં હોય અને શક્ય તેટલાં ટૂંકાં હોય."],
  why: ["Strips repeat until two lengths match: a common multiple, the first one (LCM).", "पट्टियाँ दोहराते हुए दो लंबाइयाँ बराबर हों: उभयनिष्ठ गुणज, पहला (ल.स.)।", "પટ્ટીઓ ફરી ફરી મૂકતાં બે લંબાઈ સરખી થાય: સામાન્ય અવયવી, પહેલી (લ.સા.અ.)."],
  q: ["how long is the shortest toran, in cm?", "सबसे छोटा तोरण कितने सेमी का है?", "સૌથી ટૂંકું તોરણ કેટલા સેમીનું છે?"],
  hc: ["Strips are laid end to end again and again. Splitting or repeating?", "पट्टियाँ बार-बार सिरे से सिरा जोड़कर रखी जाती हैं। बाँटना या दोहराना?", "પટ્ટીઓ વારંવાર છેડે છેડા જોડીને મૂકાય છે. વહેંચવું કે ફરી ફરી થવું?"],
  la: ["Strip A: {a} cm", "पट्टी A: {a} सेमी", "પટ્ટી A: {a} સેમી"], lb: ["Strip B: {b} cm", "पट्टी B: {b} सेमी", "પટ્ટી B: {b} સેમી"],
  cap: ["{p} × {a} = {q} × {b} = {L} cm", "{p} × {a} = {q} × {b} = {L} सेमी", "{p} × {a} = {q} × {b} = {L} સેમી"]
});
P(3, {
  story: ["Two sacks hold {a} kg and {b} kg of rice. All the rice is packed into bags of one weight, with none left over. Each bag should be as heavy as possible.", "दो बोरियों में {a} किग्रा और {b} किग्रा चावल है। सारा चावल एक ही वज़न के थैलों में भरना है, कुछ बचना नहीं चाहिए। हर थैला जितना भारी हो सके, उतना भारी हो।", "બે કોથળામાં {a} કિગ્રા અને {b} કિગ્રા ચોખા છે. બધા ચોખા એક જ વજનની થેલીઓમાં ભરવાના છે, કંઈ બચવું ન જોઈએ. દરેક થેલી શક્ય તેટલી ભારે હોવી જોઈએ."],
  why: ["Rice is split into equal bags with none left: a common factor, the highest one (HCF).", "चावल बराबर थैलों में बँटे, कुछ न बचे: उभयनिष्ठ गुणनखंड, सबसे बड़ा (म.स.)।", "ચોખા સરખી થેલીઓમાં વહેંચાય, કંઈ ન બચે: સામાન્ય અવયવ, સૌથી મોટો (ગુ.સા.અ.)."],
  q: ["how many kg does each bag hold?", "हर थैले में कितने किग्रा चावल है?", "દરેક થેલીમાં કેટલા કિગ્રા ચોખા છે?"],
  hc: ["All the rice must be shared into equal bags. Splitting or repeating?", "सारा चावल बराबर थैलों में बाँटना है। बाँटना या दोहराना?", "બધા ચોખા સરખી થેલીઓમાં વહેંચવાના છે. વહેંચવું કે ફરી ફરી થવું?"],
  la: ["Sack A: {a} kg", "बोरी A: {a} किग्रा", "કોથળો A: {a} કિગ્રા"], lb: ["Sack B: {b} kg", "बोरी B: {b} किग्रा", "કોથળો B: {b} કિગ્રા"],
  cap: ["{x} + {y} = {n} bags of {G} kg", "{x} + {y} = {n} थैले, हर एक {G} किग्रा का", "{x} + {y} = {n} થેલી, દરેક {G} કિગ્રાની"]
});
P(4, {
  story: ["Anu has {a} red and {b} white flowers. She uses every flower to make garlands that are all exactly alike. She wants as many garlands as possible.", "अनु के पास {a} लाल और {b} सफ़ेद फूल हैं। वह सारे फूलों से बिल्कुल एक जैसी मालाएँ बनाती है। वह ज़्यादा से ज़्यादा मालाएँ बनाना चाहती है।", "અનુ પાસે {a} લાલ અને {b} સફેદ ફૂલ છે. તે બધાં ફૂલોથી બિલકુલ એકસરખી માળાઓ બનાવે છે. તે વધુમાં વધુ માળાઓ બનાવવા માગે છે."],
  why: ["Both piles are shared into the same number of garlands, the most possible: HCF.", "दोनों ढेर उतनी ही मालाओं में बँटें, ज़्यादा से ज़्यादा: म.स.।", "બંને ઢગલા એટલી જ માળાઓમાં વહેંચાય, વધુમાં વધુ: ગુ.સા.અ."],
  q: ["how many garlands can Anu make?", "अनु कितनी मालाएँ बना सकती है?", "અનુ કેટલી માળાઓ બનાવી શકે?"],
  hc: ["Every flower is shared out into alike garlands. Splitting or repeating?", "हर फूल एक जैसी मालाओं में बँटता है। बाँटना या दोहराना?", "દરેક ફૂલ એકસરખી માળાઓમાં વહેંચાય છે. વહેંચવું કે ફરી ફરી થવું?"],
  la: ["Red flowers: {a}", "लाल फूल: {a}", "લાલ ફૂલ: {a}"], lb: ["White flowers: {b}", "सफ़ेद फूल: {b}", "સફેદ ફૂલ: {b}"],
  cap: ["{G} garlands: {x} red + {y} white in each", "{G} मालाएँ: हर एक में {x} लाल + {y} सफ़ेद", "{G} માળાઓ: દરેકમાં {x} લાલ + {y} સફેદ"]
});
P(5, {
  story: ["Two lamps blink together now. Lamp A blinks every {a} seconds and lamp B every {b} seconds. When will they blink together again?", "दो लैंप अभी साथ-साथ जलते-बुझते हैं। लैंप A हर {a} सेकंड और लैंप B हर {b} सेकंड में जलता है। वे दोबारा साथ-साथ कब जलेंगे?", "બે લેમ્પ હમણાં સાથે ઝબકે છે. લેમ્પ A દર {a} સેકન્ડે અને લેમ્પ B દર {b} સેકન્ડે ઝબકે છે. તે ફરી ક્યારે સાથે ઝબકશે?"],
  why: ["Blinks repeat until they meet: a common multiple, the first one (LCM).", "झपकियाँ दोहराते हुए मिलें: उभयनिष्ठ गुणज, पहला (ल.स.)।", "ઝબકારા ફરી ફરી થતાં મળે: સામાન્ય અવયવી, પહેલી (લ.સા.અ.)."],
  q: ["after how many seconds do they blink together?", "कितने सेकंड बाद वे साथ-साथ जलेंगे?", "કેટલી સેકન્ડ પછી તે સાથે ઝબકશે?"],
  hc: ["Each lamp keeps blinking again and again. Splitting or repeating?", "हर लैंप बार-बार जलता-बुझता रहता है। बाँटना या दोहराना?", "દરેક લેમ્પ વારંવાર ઝબકતો રહે છે. વહેંચવું કે ફરી ફરી થવું?"],
  la: ["Lamp A: every {a} sec", "लैंप A: हर {a} सेकंड", "લેમ્પ A: દર {a} સેકન્ડ"], lb: ["Lamp B: every {b} sec", "लैंप B: हर {b} सेकंड", "લેમ્પ B: દર {b} સેકન્ડ"],
  cap: ["Together again after {L} seconds", "{L} सेकंड बाद फिर साथ-साथ", "{L} સેકન્ડ પછી ફરી સાથે"]
});
P(6, {
  story: ["Two buses leave the depot together. Bus A returns every {a} minutes, bus B every {b} minutes. After how many minutes are both there at once?", "दो बसें डिपो से साथ निकलती हैं। बस A हर {a} मिनट में और बस B हर {b} मिनट में डिपो लौटती है। कितने मिनट बाद दोनों एक साथ डिपो में होंगी?", "બે બસ ડેપોથી સાથે નીકળે છે. બસ A દર {a} મિનિટે અને બસ B દર {b} મિનિટે ડેપો પર પાછી આવે છે. કેટલી મિનિટ પછી બંને એકસાથે ડેપો પર હશે?"],
  why: ["Trips repeat until the buses meet at the depot: the first common multiple (LCM).", "फेरे दोहराते हुए दोनों बसें डिपो में मिलें: पहला उभयनिष्ठ गुणज (ल.स.)।", "ફેરા ફરી ફરી થતાં બંને બસ ડેપો પર મળે: પહેલી સામાન્ય અવયવી (લ.સા.અ.)."],
  q: ["after how many minutes are both at the depot?", "कितने मिनट बाद दोनों डिपो में होंगी?", "કેટલી મિનિટ પછી બંને ડેપો પર હશે?"],
  hc: ["Each bus keeps coming back, trip after trip. Splitting or repeating?", "हर बस फेरे पर फेरा लगाती रहती है। बाँटना या दोहराना?", "દરેક બસ ફેરા પર ફેરા મારતી રહે છે. વહેંચવું કે ફરી ફરી થવું?"],
  la: ["Bus A: every {a} min", "बस A: हर {a} मिनट", "બસ A: દર {a} મિનિટ"], lb: ["Bus B: every {b} min", "बस B: हर {b} मिनट", "બસ B: દર {b} મિનિટ"],
  cap: ["Both at the depot after {L} minutes", "{L} मिनट बाद दोनों डिपो में", "{L} મિનિટ પછી બંને ડેપો પર"]
});
P(7, {
  story: ["Two ribbons, {a} cm and {b} cm, are cut into pieces that are all the same length, with no ribbon left over. Zoya wants the fewest pieces in all.", "{a} सेमी और {b} सेमी के दो फ़ीते एक ही लंबाई के टुकड़ों में काटने हैं, फ़ीते का कोई भाग बचना नहीं चाहिए। ज़ोया को कुल टुकड़े कम से कम चाहिए।", "{a} સેમી અને {b} સેમીની બે રિબન એકસરખી લંબાઈના ટુકડામાં કાપવાની છે, રિબનનો કોઈ ભાગ બચવો ન જોઈએ. ઝોયાને કુલ ટુકડા ઓછામાં ઓછા જોઈએ છે."],
  why: ["Fewest pieces means the longest pieces, so cut the ribbons by their HCF.", "कम से कम टुकड़े यानी सबसे लंबे टुकड़े, इसलिए फ़ीतों को म.स. से काटो।", "ઓછામાં ઓછા ટુકડા એટલે સૌથી લાંબા ટુકડા, તેથી રિબનને ગુ.સા.અ. થી કાપો."],
  q: ["how many pieces are there in all?", "कुल कितने टुकड़े होंगे?", "કુલ કેટલા ટુકડા થશે?"],
  hc: ["The ribbons are cut into equal pieces. What makes the fewest pieces?", "फ़ीते बराबर टुकड़ों में कटते हैं। कम से कम टुकड़े कब बनते हैं?", "રિબન સરખા ટુકડામાં કપાય છે. ઓછામાં ઓછા ટુકડા ક્યારે બને?"],
  la: ["Ribbon A: {a} cm", "फ़ीता A: {a} सेमी", "રિબન A: {a} સેમી"], lb: ["Ribbon B: {b} cm", "फ़ीता B: {b} सेमी", "રિબન B: {b} સેમી"],
  cap: ["{x} + {y} = {n} pieces of {G} cm", "{x} + {y} = {n} टुकड़े, हर एक {G} सेमी का", "{x} + {y} = {n} ટુકડા, દરેક {G} સેમીનો"]
});

/* ---------------------------------------------------------------- the seven rounds. Every number below is DERIVED (gcd / lcm / divisors), never typed. */
/*MATH-BEGIN*/
function divisors(n) { var o = []; for (var i = 1; i <= n; i++) if (n % i === 0) o.push(i); return o; }
function multiples(n, upto) { var o = []; for (var i = n; i <= upto; i += n) o.push(i); return o; }
function smallestPrime(n) { for (var i = 2; i * i <= n; i++) if (n % i === 0) return i; return n; }
var DEF = [
  { id: 1, k: "room", m: "H", a: 12, b: 16, pos: 1 },
  { id: 2, k: "strips", m: "L", a: 6, b: 8, pos: 3 },
  { id: 3, k: "bars", m: "H", a: 84, b: 108, pos: 0 },
  { id: 4, k: "bars", m: "H", a: 18, b: 30, pos: 2, groups: true, flowers: true },
  { id: 5, k: "line", m: "L", a: 12, b: 18, pos: 1 },
  { id: 6, k: "line", m: "L", a: 15, b: 20, pos: 3 },
  { id: 7, k: "bars", m: "H", a: 40, b: 56, pos: 0, pieces: true }
];
function build(d) {
  var r = {}, k, D, pr; for (k in d) r[k] = d[k];
  r.G = gcd(d.a, d.b); r.L = lcm(d.a, d.b); r.x = d.a / r.G; r.y = d.b / r.G; r.p = r.L / d.a; r.q = r.L / d.b;
  r.n = d.k === "room" ? r.x * r.y : r.x + r.y;
  r.ans = d.m === "L" ? r.L : d.pieces ? r.n : r.G;
  if (d.pieces) D = [{ v: r.G, t: "W" }, { v: r.L, t: "O" }, { v: d.a + d.b, t: "S" }];
  else if (d.m === "H") D = [{ v: r.G / smallestPrime(r.G), t: "B" }, { v: r.L, t: "O" }, { v: d.a + d.b, t: "S" }];
  else { pr = d.a * d.b; D = [{ v: 2 * r.L, t: "B" }, { v: r.G, t: "O" }, pr !== 2 * r.L && pr !== r.L ? { v: pr, t: "P" } : { v: d.a + d.b, t: "S" }]; }
  r.o = D.slice(); r.o.splice(d.pos, 0, { v: r.ans, t: "ok" });   /* four options, each wrong one tagged with WHY it is wrong */
  r.div = d.groups ? [r.x, r.y] : [r.G, r.G];
  return r;
}
var RR = DEF.map(build);
/*MATH-END*/
function sl(r) { return { a: r.a, b: r.b, G: r.G, L: r.L, x: r.x, y: r.y, p: r.p, q: r.q, n: r.n, m: tr(r.m === "H" ? "nH" : "nL"), o: tr(r.m === "H" ? "nL" : "nH") }; }
function lst(a) { return a.join(", "); }

/* ---------------------------------------------------------------- the pictures on the board (drawn; the answer picture appears only once the round is closed) */
function colsFor(r) {
  return r.flowers ? [[C.coral, "#fff", C.coralDark, "#fff"], ["#fff", C.ink, C.ink, C.ink]]
    : [[C.accent, "#fff", C.accentDark, "#fff"], [C.good, "#fff", C.goodDark, "#fff"]];
}
function chip(g, xr, y, m) {
  var t = tr(m === "H" ? "nH" : "nL"), wd = Math.max(150, measure(t, T.label) + 96), x = xr - wd;
  el("rect", { x: x, y: y, width: wd, height: 52, rx: 26, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
  tickMark(g, x + 34, y + 27, 18, C.good);
  txt(g, t, x + 64, y + 37, { size: "label", fill: C.goodDark });
}
function dimH(g, x1, x2, y) { el("path", { d: "M" + x1 + " " + (y - 9) + " V" + (y + 9) + " M" + x2 + " " + (y - 9) + " V" + (y + 9) + " M" + x1 + " " + y + " H" + x2, stroke: C.inkSoft, "stroke-width": 3, "stroke-linecap": "round", fill: "none" }, g); }
function dimV(g, x, y1, y2) { el("path", { d: "M" + (x - 9) + " " + y1 + " H" + (x + 9) + " M" + (x - 9) + " " + y2 + " H" + (x + 9) + " M" + x + " " + y1 + " V" + y2, stroke: C.inkSoft, "stroke-width": 3, "stroke-linecap": "round", fill: "none" }, g); }
function rowLabel(g, r, i, y) { txt(g, tr((i ? "lb" : "la") + r.id, sl(r)), 60, y, { size: "label", fill: C.ink, maxw: 800, sizes: ["label", "micro"] }); }
var DRAW = {
  room: function (g, r, bw, top, DH, done) {
    var u = tr("u_ft"), lab = 46, s = Math.min((bw - 420) / r.a, (DH - lab - 26) / r.b), rw = r.a * s, rh = r.b * s, i, j;
    var rx = (bw - rw) / 2 - 70, ry = top + lab + (DH - lab - rh) / 2;
    el("rect", { x: rx, y: ry, width: rw, height: rh, fill: "#fff", stroke: C.ink, "stroke-width": 4 }, g);
    if (done) for (i = 0; i < r.x; i++) for (j = 0; j < r.y; j++)
      el("rect", { x: rx + i * r.G * s, y: ry + j * r.G * s, width: r.G * s, height: r.G * s, fill: (i + j) % 2 ? C.accentPale : "#fff", stroke: C.accent, "stroke-width": 3 }, g);
    dimH(g, rx, rx + rw, ry - 20); txt(g, r.a + " " + u, rx + rw / 2, ry - 32, { size: "label", anchor: "middle", fill: C.ink });
    dimV(g, rx - 22, ry, ry + rh); txt(g, r.b + " " + u, rx - 40, ry + rh / 2 + 11, { size: "label", anchor: "end", fill: C.ink });
    if (!done) {
      var tx = rx + rw + 130, ty = ry + rh / 2 - 60;
      el("rect", { x: tx, y: ty, width: 120, height: 120, rx: 14, fill: "#fff", stroke: C.accent, "stroke-width": 4, "stroke-dasharray": "14 10" }, g);
      txt(g, "?", tx + 60, ty + 78, { size: "xl", anchor: "middle", fill: C.accent });
      txt(g, tr("tile"), tx + 60, ty + 162, { size: "micro", anchor: "middle", fill: C.inkSoft, maxw: 200 });
    }
  },
  bars: function (g, r, bw, top, DH, done) {
    var mx = Math.max(r.a, r.b), bx = 60, full = bw - 120, rowH = DH / 2, hh = Math.min(64, rowH - 52), cols = colsFor(r);
    [0, 1].forEach(function (i) {
      var val = i ? r.b : r.a, y0 = top + i * rowH, col = cols[i], len = full * val / mx, by = y0 + 46, pc = r.div[i], cnt = val / pc, j;
      rowLabel(g, r, i, y0 + 32);
      el("rect", { x: bx, y: by, width: len, height: hh, rx: 10, fill: col[0], stroke: col[2], "stroke-width": 3 }, g);
      if (done) for (j = 0; j < cnt; j++) {
        if (j) el("line", { x1: bx + len * j / cnt, x2: bx + len * j / cnt, y1: by + 2, y2: by + hh - 2, stroke: col[3], "stroke-width": 4 }, g);
        txt(g, String(pc), bx + len * (j + 0.5) / cnt, by + hh / 2 + 11, { size: "label", anchor: "middle", fill: col[1] });
      }
    });
  },
  strips: function (g, r, bw, top, DH, done) {
    var bx = 60, full = bw - 120, rowH = DH / 2, hh = Math.min(64, rowH - 52), sc = done ? full / r.L : full / (3 * Math.max(r.a, r.b));
    var tint = [[C.accent, C.accentLight], [C.good, "#4FA463"]];
    [0, 1].forEach(function (i) {
      var val = i ? r.b : r.a, y0 = top + i * rowH, by = y0 + 46, cnt = done ? r.L / val : 1, j;
      rowLabel(g, r, i, y0 + 32);
      for (j = 0; j < cnt; j++) {
        el("rect", { x: bx + j * val * sc, y: by, width: val * sc - 4, height: hh, rx: 8, fill: tint[i][j % 2], stroke: i ? C.goodDark : C.accentDark, "stroke-width": 3 }, g);
        txt(g, String(val), bx + (j + 0.5) * val * sc - 2, by + hh / 2 + 11, { size: "label", anchor: "middle", fill: "#fff" });
      }
      if (!done) txt(g, "· · ·", bx + val * sc + 24, by + hh / 2 + 11, { size: "label", fill: C.inkSoft });
    });
    if (done) { var ex = bx + r.L * sc - 2; el("line", { x1: ex, x2: ex, y1: top + 6, y2: top + DH + 6, stroke: C.brand, "stroke-width": 5, "stroke-dasharray": "12 9", "stroke-linecap": "round" }, g); }
  },
  line: function (g, r, bw, top, DH, done) {
    var x0 = 110, xr = bw - 110, rowH = DH / 2, mx = Math.max(r.a, r.b), span = done ? r.L : 1.7 * mx, sc = (xr - x0) / span, rad = 20, hue = [C.accent, C.warm];
    [0, 1].forEach(function (i) {
      var val = i ? r.b : r.a, y0 = top + i * rowH, ay = y0 + 70, last = done ? r.L : val, k;
      rowLabel(g, r, i, y0 + 32);
      el("line", { x1: x0 - 30, x2: xr, y1: ay, y2: ay, stroke: "#CFC8B4", "stroke-width": 5, "stroke-linecap": "round" }, g);
      for (k = 0; k * val <= last; k++) {
        var x = x0 + k * val * sc, hit = done && k * val === r.L;
        if (hit) el("circle", { cx: x, cy: ay, r: rad + 10, fill: "none", stroke: C.good, "stroke-width": 5 }, g);
        el("circle", { cx: x, cy: ay, r: rad, fill: hit ? C.good : hue[i], stroke: "#fff", "stroke-width": 3 }, g);
        txt(g, String(k * val), x, ay + rad + 40, { size: "micro", anchor: "middle", fill: hit ? C.goodDark : C.ink });
      }
      if (!done) txt(g, "· · ·", x0 + val * sc + 50, ay + 11, { size: "label", fill: C.inkSoft });
    });
  }
};

ENG = {
  rounds: RR,
  steps: function () { return ["pickM", "pickN"]; },   /* 1 pick the method, 2 pick the number that solves it */
  reset: function () { return { m: null }; },
  task: function (r, id) { return id === "pickM" ? tr("story" + r.id, sl(r)) : tr("nowSolve") + " " + tr("q" + r.id, sl(r)); },
  say: function (r, id) { return tr(id === "pickM" ? "sayM" : "sayN"); },
  ready: function () { return true; },
  judge: function () { return null; },
  reveal: function (r, id, w) { if (id === "pickM") w.m = r.m; },
  onStep: function (r, id, w) { if (id === "pickN") w.m = r.m; },
  pick: function (r, id) {
    if (id === "pickM") return { opts: [tr("nH"), tr("nL")], ans: tr(r.m === "H" ? "nH" : "nL"), big: "xl" };
    return { opts: r.o.map(function (o) { return String(o.v); }), ans: String(r.ans), big: "xl" };
  },
  truth: function (r) { return String(r.ans); },
  msg: function (r, id, kind) {
    var s = sl(r);
    if (id === "pickM") {
      if (kind === "right") return tr("why" + r.id, s);
      if (kind === "miss") return tr(r.m === "H" ? "missMH" : "missML", s);
      return tr("ansM", s) + " " + tr("why" + r.id, s);
    }
    if (kind === "right") { s.v = r.ans; return tr(r.pieces ? "rightP" : r.m === "H" ? "rightH" : "rightL", s); }
    if (kind === "miss") { var o = r.o[S.chosen] || { v: "", t: "O" }; s.v = o.v; return tr("miss" + (o.t === "B" ? (r.m === "H" ? "BH" : "BL") : o.t), s); }
    s.v = r.ans; return tr("ansN", s);
  },
  hints: function (r, id) {
    var s = sl(r), H = r.m === "H";
    if (id === "pickM") return [tr("hint1M"), tr("hc" + r.id, s), tr(H ? "hbH" : "hbL", s)];
    var A = H ? divisors(r.a) : multiples(r.a, r.L), B = H ? divisors(r.b) : multiples(r.b, r.L), f = H ? "wf" : "wm";
    return [tr(r.pieces ? "hnW" : H ? "hnH1" : "hnL1", s), tr(f, { z: r.a, list: lst(A) }), tr(f, { z: r.b, list: lst(B) }),
      r.pieces ? tr("wp", s) : H ? tr("wcH", { list: lst(divisors(r.G)), G: r.G }) : tr("wcL", s)];
  },
  working: function (r) {
    var s = sl(r), H = r.m === "H", f = H ? "wf" : "wm", out = [tr(f, { z: r.a, list: lst(H ? divisors(r.a) : multiples(r.a, r.L)) }), tr(f, { z: r.b, list: lst(H ? divisors(r.b) : multiples(r.b, r.L)) }),
      H ? tr("wcH", { list: lst(divisors(r.G)), G: r.G }) : tr("wcL", s)];
    if (r.pieces) out.push(tr("wp", s)); return out;
  },
  snap: function (r, w) { return { method: w.m || null }; },
  taps: function () { return []; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, done = S.closed, top = 104, DH = bh - 84 - top;
    if (w.m) chip(g, bw - 50, 40, w.m);
    DRAW[r.k](g, r, bw, top, DH, done);
    if (done) txt(g, tr("cap" + r.id, sl(r)), bw / 2, bh - 44, { anchor: "middle", fill: C.goodDark, size: "label", maxw: bw - 120, sizes: ["label", "micro"] });
  }
};

SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only: the right option, and how many lines the message pill needs */
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; },
  lines: function (s, kind) { var pre = kind === "miss" || kind === "good" ? 52 : kind === "hint" ? measure(tr("hint"), T.micro) + 46 : 0; return wrapLines(s, L.bubble.w - 60 - pre, T.micro).length; },
  RR: RR, ENG: ENG, S: function () { return S; }, STR: STR, layout: function (t) { return layoutData(t, 1472 - 40 - 250, ["prompt", "label", "micro"]); }, T: function (k, s) { return tr(k, s); }, sl: sl
};
S = freshState(false);
resumeProgress();
render();
post({ type: "ready", toolId: TOOL_ID, toolKey: "hcf_or_lcm_decider" });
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
