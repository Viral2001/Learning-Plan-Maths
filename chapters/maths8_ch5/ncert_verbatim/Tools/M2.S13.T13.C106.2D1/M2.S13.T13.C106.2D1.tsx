// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch5_viral_newtools/class8_ch5_divisibility_rule_bench.html ("Divisibility Rule Bench", M2.S13.T13.C106.2D1; the HTML's own id was class8_ch5_divisibility_rule_bench).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S13.T13.C106.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Divisibility Rule Bench board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Divisibility Rule Bench"></svg>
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
/* Divisibility Rule Bench · M2.S13.T13.C106.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 5.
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
var TOOL_ID = "M2.S13.T13.C106.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Divisibility Rule Bench
// KEY: divisibility_rule_bench
// PICS: hero_rulebench

/* NCERT Ganita Prakash Grade 8 ch 5 "Number Play": divisibility rules for 2, 4, 5, 8, 10 and 11.
   Learning object: one number stands in separate digit cells and a bench of six testers sits under it. Each tester draws a bracket over exactly the digits
   its rule reads (growing from the units end); the place strip under the number strikes the places that are already multiples of the divisor.
   Every verdict, reading, bracket and count on the board is computed by bnRead() from the digits on the bench - nothing is typed in. */
Object.assign(STR, {
  title: ["Divisibility Rule Bench", "विभाज्यता नियम बेंच", "વિભાજ્યતા નિયમ બેન્ચ"],
  blurb: ["Light the testers. See which digits each rule reads.", "जाँचक जलाओ। देखो हर नियम कौन-से अंक पढ़ता है।", "ચકાસક પ્રગટાવો. જુઓ દરેક નિયમ કયા અંક વાંચે છે."],
  finishTitle: ["Each rule reads only some digits", "हर नियम सिर्फ़ कुछ अंक पढ़ता है", "દરેક નિયમ ફક્ત કેટલાક અંક વાંચે છે"],
  /* tasks */
  tMove: ["Edit the thousands digit of {n}. Which testers could change?", "{n} का हज़ार वाला अंक बदलें। कौन-से जाँचक बदल सकते हैं?", "{n} નો હજારનો અંક બદલો. કયા ચકાસક બદલાઈ શકે?"],
  tLight: ["Tap each tester to light it. Read its bracket.", "हर जाँचक को छूकर जलाओ। उसका ब्रैकेट पढ़ो।", "દરેક ચકાસકને ટેપ કરીને પ્રગટાવો. તેનો કૌંસ વાંચો."],
  tEdit: ["Change the thousands digit from {a} to {b}.", "हज़ार वाला अंक {a} से बदलकर {b} करो।", "હજારનો અંક {a} માંથી બદલીને {b} કરો."],
  tJudge: ["Run the testers on {n}. Mark each pass or fail.", "{n} पर जाँचक चलाओ। हर एक को पास या फेल चुनो।", "{n} પર ચકાસક ચલાવો. દરેકને પાસ કે નાપાસ ચિહ્નિત કરો."],
  tMust: ["{n} passes the testers for 2 and 4. Must it pass 8?", "{n} जाँचक 2 और 4 में पास है। क्या 8 में भी पास होगी?", "{n} ચકાસક 2 અને 4 માં પાસ છે. શું 8 માં પણ પાસ થશે?"],
  tType: ["Tester ÷{d} on {n}. Type the number it reads.", "{n} पर जाँचक ÷{d}। वह संख्या टाइप करो जो उसने पढ़ी।", "{n} પર ચકાસક ÷{d}. તેણે વાંચેલી સંખ્યા લખો."],
  tTapd: ["Tap the digits tester ÷{d} reads in {n}.", "{n} में जाँचक ÷{d} जो अंक पढ़ता है उन्हें छुओ।", "{n} માં ચકાસક ÷{d} જે અંક વાંચે છે તે ટેપ કરો."],
  tShort: ["Tester ÷{d} reads the last {k} digits. What does it read on {n}?", "जाँचक ÷{d} अंतिम {k} अंक पढ़ता है। {n} पर वह क्या पढ़ेगा?", "ચકાસક ÷{d} છેલ્લા {k} અંક વાંચે છે. {n} પર તે શું વાંચશે?"],
  tStrike: ["Tester ÷{d}: tap each place that is already a multiple of {d}.", "जाँचक ÷{d}: जो स्थान पहले से {d} का गुणज है उसे छुओ।", "ચકાસક ÷{d}: જે સ્થાન પહેલેથી {d} નો ગુણક છે તે ટેપ કરો."],
  tTens: ["A child tests ÷{d} on the units digit alone. What is missed?", "एक बच्चा ÷{d} सिर्फ़ इकाई अंक से जाँचता है। क्या छूट गया?", "એક બાળક ÷{d} ફક્ત એકમના અંકથી તપાસે છે. શું રહી ગયું?"],
  tStep: ["Step {n} up by one. Tap the testers that flip.", "{n} को एक बढ़ाओ। जो जाँचक पलटें उन्हें छुओ।", "{n} ને એક વધારો. જે ચકાસક પલટાય તે ટેપ કરો."],
  tFlip: ["Which tester flips every time a number steps up by one?", "संख्या एक बढ़ने पर हर बार कौन-सा जाँचक पलटता है?", "સંખ્યા એક વધે ત્યારે દર વખતે કયો ચકાસક પલટાય છે?"],
  tSort: ["Mark each number's passes. Then order them, fewest first.", "हर संख्या के पास चिह्नित करो। फिर क्रम दो, सबसे कम पहले।", "દરેક સંખ્યાના પાસ ચિહ્નિત કરો. પછી ક્રમ આપો, સૌથી ઓછા પહેલાં."],
  tHunt: ["Step up from {n} until the testers for {a} and {b} both pass.", "{n} से बढ़ाते जाओ जब तक जाँचक {a} और {b} दोनों पास न हों।", "{n} થી વધારતા જાઓ જ્યાં સુધી ચકાસક {a} અને {b} બંને પાસ ન થાય."],
  /* options (short: they sit on one line) */
  oNone: ["None of them", "कोई नहीं", "એકેય નહીં"], oOnly: ["Only ÷{l}", "सिर्फ़ ÷{l}", "ફક્ત ÷{l}"], oSome: ["÷{l}", "÷{l}", "÷{l}"],
  oNo: ["No, not always", "नहीं, ज़रूरी नहीं", "ના, જરૂરી નથી"], oYes: ["Yes, always", "हाँ, हमेशा", "હા, હંમેશા"], oProd: ["Yes, 2 × 4 = 8", "हाँ, 2 × 4 = 8", "હા, 2 × 4 = 8"],
  oWhole: ["The whole number {n}", "पूरी संख्या {n}", "આખી સંખ્યા {n}"], oUnits: ["Only the digit {u}", "सिर्फ़ अंक {u}", "ફક્ત અંક {u}"], oPad: ["Padded: {s}", "शून्य जोड़कर: {s}", "શૂન્ય ઉમેરીને: {s}"],
  oTens: ["The tens digit", "दहाई का अंक", "દશકનો અંક"], oThou: ["The thousands digit", "हज़ार का अंक", "હજારનો અંક"], oNoth: ["Nothing is missed", "कुछ नहीं छूटा", "કંઈ રહ્યું નથી"],
  oDiv: ["÷{d}", "÷{d}", "÷{d}"],
  /* stage lines */
  sPick: ["Think first. Then pick.", "पहले सोचो। फिर चुनो।", "પહેલાં વિચારો. પછી પસંદ કરો."],
  sLight: ["Tap a tester. Its bracket grows.", "जाँचक छुओ। उसका ब्रैकेट बढ़ेगा।", "ચકાસક ટેપ કરો. તેનો કૌંસ વધશે."],
  sEdit: ["Tap a digit, then press + or drag it.", "अंक छुओ, फिर + दबाओ या खींचो।", "અંક ટેપ કરો, પછી + દબાવો કે ખેંચો."],
  sJudge: ["Tap a tester to set its verdict.", "जाँचक छुओ और उसका फ़ैसला चुनो।", "ચકાસક ટેપ કરો અને નિર્ણય પસંદ કરો."],
  sType: ["Type the number on the keypad.", "कीपैड पर संख्या टाइप करो।", "કીપેડ પર સંખ્યા લખો."],
  sTapd: ["Tap each digit this tester reads.", "जो अंक यह जाँचक पढ़ता है उन्हें छुओ।", "આ ચકાસક જે અંક વાંચે તે ટેપ કરો."],
  sStrike: ["Tap a place. Is its remainder 0?", "स्थान छुओ। क्या शेषफल 0 है?", "સ્થાન ટેપ કરો. શું શેષ 0 છે?"],
  sStep: ["Press +1, then test both numbers.", "+1 दबाओ, फिर दोनों संख्याएँ जाँचो।", "+1 દબાવો, પછી બંને સંખ્યા તપાસો."],
  sSort: ["Tap a box when the number passes.", "संख्या पास हो तो डिब्बा छुओ।", "સંખ્યા પાસ થાય તો ખાનું ટેપ કરો."],
  sHunt: ["Press + and test each number.", "+ दबाओ और हर संख्या जाँचो।", "+ દબાવો અને દરેક સંખ્યા તપાસો."],
  sGen: ["Look at the bench. Pick an answer.", "बेंच को देखो। उत्तर चुनो।", "બેન્ચ જુઓ. જવાબ પસંદ કરો."],
  /* right */
  rMove: ["Only testers that read it can move.", "सिर्फ़ उसे पढ़ने वाले जाँचक बदलते हैं।", "ફક્ત તેને વાંચતા ચકાસક જ બદલાય છે."],
  rLight: ["All six lit. Compare the brackets.", "छहों जल गए। ब्रैकेट मिलाओ।", "છએ પ્રગટ્યા. કૌંસની સરખામણી કરો."],
  rEdit: ["Flipped: {l}. The rest never read it.", "पलटे: {l}। बाकी ने इसे पढ़ा ही नहीं।", "પલટ્યા: {l}. બાકીનાએ તે વાંચ્યો નહીં."],
  rJudge: ["All six verdicts are right!", "छहों फ़ैसले सही हैं!", "છએ નિર્ણય સાચા છે!"],
  rMust: ["Right. Passing 2 and 4 is not enough.", "सही। 2 और 4 में पास होना काफ़ी नहीं।", "સાચું. 2 અને 4 માં પાસ થવું પૂરતું નથી."],
  rType: ["Yes: ÷{d} reads {s}.", "हाँ: ÷{d} {s} पढ़ता है।", "હા: ÷{d} {s} વાંચે છે."],
  rTapd: ["Yes, ÷{d} reads {s}.", "हाँ, ÷{d} {s} पढ़ता है।", "હા, ÷{d} {s} વાંચે છે."],
  rShort: ["Yes: {n} ÷ {d} = {q}. It passes.", "हाँ: {n} ÷ {d} = {q}। यह पास है।", "હા: {n} ÷ {d} = {q}. તે પાસ છે."],
  rStrike: ["Right. Those places leave nothing over.", "सही। उन स्थानों से कुछ नहीं बचता।", "સાચું. તે સ્થાનોમાંથી કંઈ બચતું નથી."],
  rTens: ["Right. {p} is not a multiple of {d}.", "सही। {p}, {d} का गुणज नहीं है।", "સાચું. {p}, {d} નો ગુણક નથી."],
  rStep: ["Yes! Flipped: {l}.", "हाँ! पलटे: {l}।", "હા! પલટ્યા: {l}."],
  rFlip: ["Right. One step flips odd and even.", "सही। एक कदम विषम-सम बदल देता है।", "સાચું. એક પગલું એકી-બેકી બદલે છે."],
  rSort: ["Right! The passes go {l}.", "सही! पास की गिनती {l} है।", "સાચું! પાસની ગણતરી {l} છે."],
  rHunt: ["{n}: both pass, and it is the first!", "{n}: दोनों पास, और यह पहली है!", "{n}: બંને પાસ, અને આ પહેલી છે!"],
  mPick: ["Look at the brackets again.", "ब्रैकेट फिर देखो।", "કૌંસ ફરી જુઓ."],
  mEdit: ["Make the thousands digit {b}.", "हज़ार वाला अंक {b} करो।", "હજારનો અંક {b} કરો."],
  mJudge: ["Recheck {l}: divide the digits read.", "{l} फिर जाँचो: पढ़े अंकों को भाग दो।", "{l} ફરી તપાસો: વાંચેલા અંક ભાગો."],
  mType: ["That is not what ÷{d} reads.", "÷{d} यह नहीं पढ़ता।", "÷{d} આ વાંચતો નથી."],
  mTapd: ["Some digits are wrong or missing.", "कुछ अंक गलत हैं या छूटे हैं।", "કેટલાક અંક ખોટા છે કે રહી ગયા છે."],
  mStrike: ["Check each place's remainder.", "हर स्थान का शेषफल देखो।", "દરેક સ્થાનનો શેષ જુઓ."],
  mStep: ["Recheck {l}: test both numbers.", "{l} फिर जाँचो: दोनों संख्याएँ परखो।", "{l} ફરી તપાસો: બંને સંખ્યા ચકાસો."],
  mSort: ["Boxes right. Order: fewest passes first.", "डिब्बे सही। क्रम: सबसे कम पास पहले।", "ખાનાં સાચાં. ક્રમ: સૌથી ઓછા પાસ પહેલાં."],
  mSortB: ["Recheck the boxes of {l}.", "{l} के डिब्बे फिर जाँचो।", "{l} નાં ખાનાં ફરી તપાસો."],
  mHunt: ["A smaller number passes both.", "एक छोटी संख्या दोनों में पास है।", "નાની સંખ્યા બંનેમાં પાસ છે."],
  mHuntF: ["{n} fails {l}: divide the digits read.", "{n}, {l} में फेल: पढ़े अंकों को भाग दो।", "{n}, {l} માં નાપાસ: વાંચેલા અંક ભાગો."],
  ansAct: ["Here is how the bench reads it.", "देखो बेंच इसे कैसे पढ़ता है।", "જુઓ બેન્ચ તેને કેવી રીતે વાંચે છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* soft refusals and taps */
  mDigit: ["Tap a digit first.", "पहले एक अंक छुओ।", "પહેલાં એક અંક ટેપ કરો."],
  mLead: ["The first digit cannot be 0.", "पहला अंक 0 नहीं हो सकता।", "પહેલો અંક 0 ન હોઈ શકે."],
  mFull: ["Three digits at most.", "अधिकतम तीन अंक।", "વધુમાં વધુ ત્રણ અંક."],
  mStepFirst: ["Press +1 first.", "पहले +1 दबाओ।", "પહેલાં +1 દબાવો."],
  mUp: ["Go up from {n}.", "{n} से ऊपर जाओ।", "{n} થી ઉપર જાઓ."],
  mLit: ["÷{d} reads {c} of the {t} digits.", "÷{d} {t} में से {c} अंक पढ़ता है।", "÷{d} {t} માંથી {c} અંક વાંચે છે."],
  mMark: ["÷{d} marked: {w}", "÷{d} चुना: {w}", "÷{d} પસંદ: {w}"],
  mDone: ["{n}: ÷{d} remainder {r}", "{n}: ÷{d} शेषफल {r}", "{n}: ÷{d} શેષ {r}"],
  /* hints (three rungs per step, each short) */
  hMv1: ["Which rules look at the thousands place?", "कौन-से नियम हज़ार का स्थान देखते हैं?", "કયા નિયમ હજારનું સ્થાન જુએ છે?"],
  hMv2: ["Most rules look only at the last digits.", "ज़्यादातर नियम सिर्फ़ आख़िरी अंक देखते हैं।", "મોટાભાગના નિયમ ફક્ત છેલ્લા અંક જુએ છે."],
  hMv3: ["Which rule needs every digit?", "कौन-सा नियम हर अंक माँगता है?", "કયો નિયમ દરેક અંક માગે છે?"],
  hLi1: ["Tap the ÷2 tester first.", "पहले ÷2 जाँचक छुओ।", "પહેલાં ÷2 ચકાસક ટેપ કરો."],
  hLi2: ["Compare how wide each bracket is.", "हर ब्रैकेट की चौड़ाई मिलाओ।", "દરેક કૌંસની પહોળાઈ સરખાવો."],
  hLi3: ["Light all six, one after another.", "छहों को एक-एक करके जलाओ।", "છએને એક પછી એક પ્રગટાવો."],
  hEd1: ["Tap the leftmost digit.", "सबसे बाएँ वाला अंक छुओ।", "સૌથી ડાબો અંક ટેપ કરો."],
  hEd2: ["Press + once, or drag the digit up.", "+ एक बार दबाओ, या अंक ऊपर खींचो।", "+ એક વાર દબાવો, કે અંક ઉપર ખેંચો."],
  hEd3: ["Watch which cards get a gold ring.", "देखो किन कार्डों पर सुनहरा घेरा आता है।", "જુઓ કયા કાર્ડ પર સોનેરી ગોળ આવે છે."],
  hJu1: ["Divide the digits in the bracket.", "ब्रैकेट वाले अंकों को भाग दो।", "કૌંસના અંકોને ભાગો."],
  hJu2: ["Remainder 0 or difference 0 means pass.", "शेषफल 0 या अंतर 0 का मतलब पास।", "શેષ 0 કે તફાવત 0 એટલે પાસ."],
  hJu3: ["Tap again to switch pass and fail.", "पास और फेल बदलने को फिर छुओ।", "પાસ-નાપાસ બદલવા ફરી ટેપ કરો."],
  hMu1: ["Read the digits tester 8 uses.", "देखो जाँचक 8 कौन-से अंक लेता है।", "જુઓ ચકાસક 8 કયા અંક લે છે."],
  hMu2: ["Divide those digits by 8.", "उन अंकों को 8 से भाग दो।", "તે અંકોને 8 વડે ભાગો."],
  hMu3: ["Passing 2 and 4 reads only two digits.", "2 और 4 में पास होना सिर्फ़ दो अंक देखता है।", "2 અને 4 માં પાસ થવું ફક્ત બે અંક જુએ છે."],
  hTy1: ["Find the places that are not multiples.", "ऐसे स्थान ढूँढो जो गुणज नहीं हैं।", "ગુણક ન હોય એવાં સ્થાન શોધો."],
  hTy2: ["Tester ÷{d} cares about {k} digits.", "जाँचक ÷{d} {k} अंकों की परवाह करता है।", "ચકાસક ÷{d} {k} અંકની પરવા કરે છે."],
  hTy3: ["Read the last {k} digits as one number.", "अंतिम {k} अंकों को एक संख्या पढ़ो।", "છેલ્લા {k} અંકને એક સંખ્યા વાંચો."],
  hTa1: ["Start from the units digit.", "इकाई अंक से शुरू करो।", "એકમના અંકથી શરૂ કરો."],
  hTa2: ["How many digits does ÷{d} read?", "÷{d} कितने अंक पढ़ता है?", "÷{d} કેટલા અંક વાંચે છે?"],
  hTa3: ["Tap the last {k} digits.", "अंतिम {k} अंक छुओ।", "છેલ્લા {k} અંક ટેપ કરો."],
  hSh1: ["What if the number is too short?", "अगर संख्या बहुत छोटी हो तो?", "જો સંખ્યા બહુ ટૂંકી હોય તો?"],
  hSh2: ["It cannot read digits that are missing.", "वह गायब अंकों को नहीं पढ़ सकता।", "તે ગેરહાજર અંક વાંચી શકતો નથી."],
  hSh3: ["Divide the whole number by 8.", "पूरी संख्या को 8 से भाग दो।", "આખી સંખ્યાને 8 વડે ભાગો."],
  hSt1: ["Divide the place value by {d}.", "स्थानीय मान को {d} से भाग दो।", "સ્થાનકિંમતને {d} વડે ભાગો."],
  hSt2: ["Remainder 0 means a multiple.", "शेषफल 0 यानी गुणज।", "શેષ 0 એટલે ગુણક."],
  hSt3: ["Try 10, 100 and 1000 one by one.", "10, 100 और 1000 एक-एक करके देखो।", "10, 100 અને 1000 એક પછી એક જુઓ."],
  hTe1: ["Which place is not a multiple of {d}?", "कौन-सा स्थान {d} का गुणज नहीं है?", "કયું સ્થાન {d} નો ગુણક નથી?"],
  hTe2: ["The units digit is only one place.", "इकाई अंक सिर्फ़ एक स्थान है।", "એકમનો અંક ફક્ત એક સ્થાન છે."],
  hTe3: ["10 is not a multiple of {d}.", "10, {d} का गुणज नहीं है।", "10, {d} નો ગુણક નથી."],
  hSp1: ["Press +1 once.", "+1 एक बार दबाओ।", "+1 એક વાર દબાવો."],
  hSp2: ["Test both numbers on each tester.", "हर जाँचक पर दोनों संख्याएँ परखो।", "દરેક ચકાસક પર બંને સંખ્યા ચકાસો."],
  hSp3: ["Tap only the testers whose answer changes.", "सिर्फ़ वे जाँचक छुओ जिनका उत्तर बदले।", "ફક્ત એ ચકાસક ટેપ કરો જેનો જવાબ બદલાય."],
  hFl1: ["Step {n} to {m} and see who flips.", "{n} से {m} करके देखो कौन पलटता है।", "{n} થી {m} કરીને જુઓ કોણ પલટાય છે."],
  hFl2: ["Which rule reads only odd or even?", "कौन-सा नियम सिर्फ़ विषम या सम देखता है?", "કયો નિયમ ફક્ત એકી કે બેકી જુએ છે?"],
  hFl3: ["Odd and even swap at every step.", "हर कदम पर विषम और सम बदलते हैं।", "દરેક પગલે એકી અને બેકી બદલાય છે."],
  hSo1: ["Divide the digits each tester reads.", "हर जाँचक के पढ़े अंकों को भाग दो।", "દરેક ચકાસકે વાંચેલા અંકને ભાગો."],
  hSo2: ["Tap the tile with the fewest first.", "सबसे कम वाली पट्टी पहले छुओ।", "સૌથી ઓછાવાળી પટ્ટી પહેલાં ટેપ કરો."],
  hSo3: ["Press Undo if you tap the wrong one.", "गलत छू लो तो वापस दबाओ।", "ખોટી ટેપ થાય તો પાછું દબાવો."],
  hHu1: ["÷8 reads the last 3 digits.", "÷8 अंतिम 3 अंक पढ़ता है।", "÷8 છેલ્લા 3 અંક વાંચે છે."],
  hHu2: ["Find the next multiple of 8 first.", "पहले 8 का अगला गुणज ढूँढो।", "પહેલાં 8 નો પછીનો ગુણક શોધો."],
  hHu3: ["Then test that number for 11.", "फिर उस संख्या को 11 से जाँचो।", "પછી તે સંખ્યાને 11 થી તપાસો."],
  /* the working card */
  w1: ["A rule reads only the places that are not already multiples of its divisor.", "नियम सिर्फ़ वे स्थान पढ़ता है जो पहले से भाजक के गुणज नहीं हैं।", "નિયમ ફક્ત એવાં સ્થાન વાંચે છે જે પહેલેથી ભાજકના ગુણક નથી."],
  w2: ["100 is a multiple of 4 and 1000 is a multiple of 8, so ÷4 reads 2 digits and ÷8 reads 3.", "100, 4 का गुणज है और 1000, 8 का, इसलिए ÷4 दो अंक और ÷8 तीन अंक पढ़ता है।", "100, 4 નો ગુણક છે અને 1000, 8 નો, તેથી ÷4 બે અંક અને ÷8 ત્રણ અંક વાંચે છે."],
  w3: ["A digit outside the bracket can never change the verdict.", "ब्रैकेट के बाहर का अंक फ़ैसला कभी नहीं बदल सकता।", "કૌંસની બહારનો અંક નિર્ણય ક્યારેય બદલી શકતો નથી."],
  /* board words */
  tapTester: ["Tap a tester to see what it reads.", "जाँचक छुओ और देखो वह क्या पढ़ता है।", "ચકાસક ટેપ કરો અને જુઓ તે શું વાંચે છે."],
  darkNote: ["Every tester is dark. Think first.", "सारे जाँचक बुझे हैं। पहले सोचो।", "બધા ચકાસક બુઝાયેલા છે. પહેલાં વિચારો."],
  readsW: ["÷{d} reads {s}", "÷{d} पढ़ता है {s}", "÷{d} વાંચે છે {s}"],
  wholeNote: ["Short number: read it all.", "छोटी संख्या: पूरी पढ़ो।", "ટૂંકી સંખ્યા: આખી વાંચો."],
  divLine: ["{v} ÷ {d} = {q}, remainder {r}", "{v} ÷ {d} = {q}, शेषफल {r}", "{v} ÷ {d} = {q}, શેષ {r}"],
  passRem: ["Remainder 0: pass", "शेषफल 0: पास", "શેષ 0: પાસ"], failRem: ["Remainder not 0: fail", "शेषफल 0 नहीं: फेल", "શેષ 0 નથી: નાપાસ"],
  altA: ["Alternate: {e}", "एकांतर: {e}", "એકાંતર: {e}"], altB: ["Others: {e}", "बाकी: {e}", "બાકીના: {e}"], altD: ["Difference: {x}", "अंतर: {x}", "તફાવત: {x}"],
  pass11: ["Difference 0 or a multiple of 11: pass", "अंतर 0 या 11 का गुणज: पास", "તફાવત 0 કે 11 નો ગુણક: પાસ"], fail11: ["Not a multiple of 11: fail", "11 का गुणज नहीं: फेल", "11 નો ગુણક નથી: નાપાસ"],
  passW: ["pass", "पास", "પાસ"], failW: ["fail", "फेल", "નાપાસ"],
  passL: ["Pass: {l}", "पास: {l}", "પાસ: {l}"], failL: ["Fail: {l}", "फेल: {l}", "નાપાસ: {l}"],
  remTag: ["rem {r}", "शेष {r}", "શેષ {r}"],
  predW: ["You said: {l}", "तुमने कहा: {l}", "તમે કહ્યું: {l}"], movedW: ["Moved: {l}", "बदले: {l}", "બદલાયા: {l}"], noneW: ["none", "कोई नहीं", "કોઈ નહીં"],
  restW: ["Unmoved: {l}", "नहीं बदले: {l}", "ન બદલાયા: {l}"],
  digitW: ["Digit", "अंक", "અંક"], nothingW: ["Tap a digit", "अंक छुओ", "અંક ટેપ કરો"],
  wasW: ["Small mark: was. Big mark: now.", "छोटा निशान: पहले। बड़ा निशान: अब।", "નાની નિશાની: પહેલાં. મોટી નિશાની: હવે."],
  numW: ["{a} → {b}", "{a} → {b}", "{a} → {b}"],
  tapped: ["Tapped: {l}", "छुए: {l}", "ટેપ કર્યા: {l}"], orderW: ["Order: {l}", "क्रम: {l}", "ક્રમ: {l}"],
  testerW: ["Tester ÷{d}", "जाँचक ÷{d}", "ચકાસક ÷{d}"], hitW: ["Out of {t} digits you tapped {c}.", "{t} अंकों में से तुमने {c} छुए।", "{t} અંકમાંથી તમે {c} ટેપ કર્યા."],
  mineW: ["Yours", "तुम्हारे", "તમારા"],
  huntDiv: ["÷{d}: {v} leaves remainder {r}", "÷{d}: {v} का शेषफल {r}", "÷{d}: {v} નો શેષ {r}"], huntAlt: ["÷11: difference {x}", "÷11: अंतर {x}", "÷11: તફાવત {x}"],
  keyBack: ["Back", "मिटाओ", "ભૂંસો"],
  yourTurn: ["Work it out, then mark pass or fail.", "हल करो, फिर पास या फेल चुनो।", "ગણો, પછી પાસ કે નાપાસ ચિહ્નિત કરો."],
  flipAsk: ["Test both numbers on every tester.", "हर जाँचक पर दोनों संख्याएँ परखो।", "દરેક ચકાસક પર બંને સંખ્યા ચકાસો."],
  /* the first-time "How to play" cards (shell ENG.guide) */
  gGo: ["Let's go", "चलो शुरू करें", "ચાલો શરૂ કરીએ"], gTitle: ["How to play", "कैसे खेलें", "કેવી રીતે રમવું"],
  gB1: ["Each small box is a digit. Filled means the tester reads it.", "हर छोटा डिब्बा एक अंक है। भरा मतलब जाँचक उसे पढ़ता है।", "દરેક નાનું ખાનું એક અંક છે. ભરેલું એટલે ચકાસક તે વાંચે છે."],
  gB2: ["? means not tested yet. A tick is pass, a cross is fail.", "? का मतलब अभी जाँचा नहीं। सही का निशान पास, क्रॉस फेल।", "? એટલે હજી તપાસ્યું નથી. ખરાની નિશાની પાસ, ચોકડી નાપાસ."],
  gB3: ["The bracket covers the digits the tester reads.", "ब्रैकेट उन अंकों पर है जिन्हें जाँचक पढ़ता है।", "કૌંસ એ અંક પર છે જે ચકાસક વાંચે છે."],
  gJ1: ["Tap a tester once: a tick means pass.", "जाँचक को एक बार छुओ: सही का निशान मतलब पास।", "ચકાસકને એક વાર ટેપ કરો: ખરાની નિશાની એટલે પાસ."],
  gJ2: ["Tap it again: a cross means fail.", "फिर छुओ: क्रॉस मतलब फेल।", "ફરી ટેપ કરો: ચોકડી એટલે નાપાસ."],
  gJ3: ["Work out each one yourself. The working shows after Check.", "हर एक खुद हल करो। जाँचें के बाद हल दिखेगा।", "દરેક જાતે ગણો. તપાસો પછી ગણતરી દેખાશે."],
  gS1: ["Test each number. Tap a box if it passes that tester.", "हर संख्या जाँचो। जिस जाँचक में पास हो, उसका डिब्बा छुओ।", "દરેક સંખ્યા તપાસો. જે ચકાસકમાં પાસ થાય તેનું ખાનું ટેપ કરો."],
  gS2: ["A box you leave empty means fail.", "खाली छोड़ा डिब्बा मतलब फेल।", "ખાલી છોડેલું ખાનું એટલે નાપાસ."],
  gS3: ["Then tap the numbers, fewest passes first.", "फिर संख्याएँ छुओ, सबसे कम पास वाली पहले।", "પછી સંખ્યાઓ ટેપ કરો, સૌથી ઓછા પાસવાળી પહેલાં."]
});

var DIV = [2, 4, 5, 8, 10, 11];
/* ------------------------------------------------ the bench's arithmetic: everything on the board comes from here ---- */
function bnND(n) { return String(n).length; }
function bnDig(n, p) { return Math.floor(n / Math.pow(10, p)) % 10; }
function bnK(d) { var k = 1; if (d === 11) return 99; while (Math.pow(10, k) % d) k++; return k; }   /* how many digits tester d reads: the first power of 10 that is a multiple of d */
function bnReads(n, d, p) { return p < bnND(n) && p < bnK(d); }
function bnSums(n, par) { var t = [], s = 0, p; for (p = par; p < bnND(n); p += 2) { t.push(bnDig(n, p)); s += bnDig(n, p); } return { e: (t.length ? t.join(" + ") : "0") + " = " + s, s: s }; }
function bnRead(n, d) {
  var nd = bnND(n), o = { nd: nd, d: d }, k = bnK(d);
  if (d === 11) { var A = bnSums(n, 0), B = bnSums(n, 1); o.alt = true; o.ea = A.e; o.eb = B.e; o.diff = Math.abs(A.s - B.s); o.pass = o.diff % 11 === 0; o.take = nd; o.ds = String(n); o.v = n; o.whole = false; return o; }
  o.take = Math.min(nd, k); o.ds = String(n).slice(nd - o.take); o.v = n % Math.pow(10, o.take); o.q = Math.floor(o.v / d); o.r = o.v % d; o.pass = o.r === 0; o.whole = nd < k; return o;
}
function bnPass(n, d) { return bnRead(n, d).pass; }
function bnCnt(n) { return DIV.filter(function (d) { return bnPass(n, d); }).length; }
function bnList(a) { return a.length ? a.join(", ") : tr("noneW"); }
function bnListD(a) { return a.length ? a.map(function (d) { return "÷" + d; }).join(", ") : tr("noneW"); }
function bnKind(id) { return id.replace(/\d+$/, ""); }
function bnCfg(r, id, w) { w = w || S.w; if (w && !w.cfg) w.cfg = bnGen(RR.indexOf(r)); return (w && w.cfg[id]) || {}; }   /* this round's numbers live in w.cfg (made by bnGen in reset, saved with w) */
function bnFlipped(a, b) { return DIV.filter(function (d) { return bnPass(a, d) !== bnPass(b, d); }); }
function bnHuntAns(c) { var n = c.n + 1; while (!(bnPass(n, c.d[0]) && bnPass(n, c.d[1]))) n++; return n; }
function bnAlwaysFlips(d) { var n; for (n = 1000; n < 1200; n++) if (bnPass(n, d) === bnPass(n + 1, d)) return false; return true; }
function bnSetL(set) { return set.length === 0 ? tr("oNone") : set.length === 1 ? tr("oOnly", { l: set[0] }) : tr("oSome", { l: set.join(", ÷") }); }
function bnSortAns(c) { return c.nums.slice().sort(function (a, b) { return bnCnt(a) - bnCnt(b); }); }

/* six rounds; g = which "How to play" card the round opens with the first time (shell ENG.guide) */
var RR = [
  { steps: ["pick1", "light", "edit"], g: "bench", h: { pick1: ["hMv1", "hMv2", "hMv3"], light: ["hLi1", "hLi2", "hLi3"], edit: ["hEd1", "hEd2", "hEd3"] } },
  { steps: ["judge", "pick"], g: "judge", h: { judge: ["hJu1", "hJu2", "hJu3"], pick: ["hMu1", "hMu2", "hMu3"] } },
  { steps: ["type", "tapd", "pick"], g: "bench", h: { type: ["hTy1", "hTy2", "hTy3"], tapd: ["hTa1", "hTa2", "hTa3"], pick: ["hSh1", "hSh2", "hSh3"] } },
  { steps: ["strike1", "strike2", "pick"], g: "bench", h: { strike1: ["hSt1", "hSt2", "hSt3"], strike2: ["hSt1", "hSt2", "hSt3"], pick: ["hTe1", "hTe2", "hTe3"] } },
  { steps: ["stepup", "pick", "hunt"], g: "bench", h: { stepup: ["hSp1", "hSp2", "hSp3"], pick: ["hFl1", "hFl2", "hFl3"], hunt: ["hHu1", "hHu2", "hHu3"] } },
  { steps: ["sort"], g: "sort", h: { sort: ["hSo1", "hSo2", "hSo3"] } }
];
/* ------------------------------------------------ the numbers: a fresh, valid set every round and every play (seeded; ?test=1 fixes the seed) ---- */
var BN = { G: null, n: 0, play: 0, seed0: qs.get("test") === "1" ? (+qs.get("seed") || 1) : ((Date.now() ^ Math.floor(Math.random() * 4294967296)) >>> 0) };
function bnRng(seed) { var s = seed >>> 0; return function (k) { s = (s + 0x6D2B79F5) >>> 0; var t = Math.imul(s ^ (s >>> 15), 1 | s); t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t; return ((t ^ (t >>> 14)) >>> 0) % k; }; }   /* mulberry32 */
function bnScan(R, lo, hi, ok) { var span = hi - lo + 1, st = R(span), i, n; for (i = 0; i < span; i++) { n = lo + (st + i) % span; if (ok(n)) return n; } return null; }   /* from a random start, the first n that fits */
function bnTo11(n) { var a = bnDig(n, 3), d = n % 11; return d && a + d <= 9 ? a + d : d && a + d >= 12 ? a + d - 11 : -1; }   /* the thousands digit that makes n a multiple of 11 (1000 leaves 10 = -1 over 11) */
var SORTC = [[0, 1, 2, 3], [0, 1, 2, 4], [0, 1, 2, 5], [0, 1, 3, 4], [0, 1, 3, 5], [0, 2, 3, 4], [1, 2, 3, 4], [0, 1, 4, 5], [0, 2, 3, 5], [1, 2, 3, 5], [0, 2, 4, 5]];   /* distinct pass counts, at most 11 passes to tap */
var GEN = [
  function (R) { var n = bnScan(R, 1000, 9999, function (x) { return x % 11 !== 0 && bnTo11(x) > 0; }); return { pick1: { n: n, place: 3, q: "move" }, light: { n: n }, edit: { n: n, place: 3, to: bnTo11(n) } }; },
  function (R) { var n = bnScan(R, 1000, 9999, function (x) { return x % 4 === 0 && x % 8 !== 0; }); return { judge: { n: n }, pick: { n: n, lit: 1, rev: 8, q: "must" } }; },
  function (R) {
    var a = bnScan(R, 1000, 9999, function (x) { return x % 100 >= 10; }), b = bnScan(R, 1000, 9999, function (x) { return x !== a && bnDig(x, 2) > 0; });
    return { type: { n: a, d: 4 }, tapd: { n: b, d: 8 }, pick: { n: 8 * (2 + R(11)), d: 8, rev: 8, q: "short" } };
  },
  function (R) { var n = bnScan(R, 1000, 9999, function () { return true; }); return { strike1: { n: n, d: 4 }, strike2: { n: n, d: 8 }, pick: { n: n, d: 4, rev: 4, q: "tens" } }; },
  function (R) {
    var n = bnScan(R, 1000, 9998, function (x) { return bnFlipped(x, x + 1).length >= 2; }), m = 88 * (12 + R(102));   /* both 8 and 11 pass = a multiple of 88; 88 x 12..113 stays four digits */
    return { stepup: { n: n }, pick: { n: n, lit: 1, q: "flip" }, hunt: { n: m - 3 - R(6), d: [8, 11] } };
  },
  function (R) {
    var cs = SORTC[R(SORTC.length)], used = {}, nums = cs.map(function (k) { var x = bnScan(R, 1000, 9999, function (y) { return !used[y] && bnCnt(y) === k; }); used[x] = 1; return x; }), i, j, t;
    for (i = nums.length - 1; i > 0; i--) { j = R(i + 1); t = nums[i]; nums[i] = nums[j]; nums[j] = t; }
    if (bnSortAns({ nums: nums }).join() === nums.join()) { t = nums[0]; nums[0] = nums[1]; nums[1] = t; }   /* never already in order */
    return { sort: { nums: nums } };
  }
];
function bnGen(i, play) { return GEN[i](bnRng(BN.seed0 ^ Math.imul((play == null ? BN.play : play) + 1, 0x9E3779B1) ^ Math.imul(i + 1, 0x85EBCA6B))); }
/* the maths, re-derived by plain division (not bnRead) for 200 plays: every generated round must be valid */
function bnSelfcheck() {
  var bad = [], p, c, n, m, k, d, f, s0 = BN.seed0;
  function pass(x, dv) { return x % dv === 0; }
  for (p = 0; p < 200; p++) {
    BN.seed0 = (s0 + p * 7919) >>> 0;
    c = bnGen(0, p); n = c.edit.n; m = n + (c.edit.to - bnDig(n, 3)) * 1000;
    f = DIV.filter(function (dv) { return pass(n, dv) !== pass(m, dv); });
    if (pass(n, 11) || !pass(m, 11) || f.join() !== "11" || c.edit.to < 1 || c.edit.to > 9 || DIV.some(function (dv) { return bnPass(n, dv) !== pass(n, dv); })) bad.push("r1 " + n + " -> " + m);
    c = bnGen(1, p); n = c.judge.n; if (!pass(n, 2) || !pass(n, 4) || pass(n, 8) || bnPick(RR[1], "pick", { cfg: c }).ans !== tr("oNo")) bad.push("r2 " + n);
    c = bnGen(2, p); if (bnRead(c.type.n, 4).v !== c.type.n % 100 || c.type.n % 100 < 10 || bnRead(c.tapd.n, 8).ds !== String(c.tapd.n).slice(1) || c.pick.n > 99 || !pass(c.pick.n, 8) || !bnRead(c.pick.n, 8).whole) bad.push("r3");
    c = bnGen(3, p); if (bnKeys(bnMultSet(c.strike1.n, 4)).join() !== "2,3" || bnKeys(bnMultSet(c.strike2.n, 8)).join() !== "3") bad.push("r4");
    c = bnGen(4, p); n = c.stepup.n; f = DIV.filter(function (dv) { return pass(n, dv) !== pass(n + 1, dv); });
    if (n > 9998 || f.length < 2 || f.join() !== bnFlipped(n, n + 1).join()) bad.push("r5 step " + n);
    n = c.hunt.n; for (m = n + 1; !(pass(m, 8) && pass(m, 11)); m++);
    if (m !== bnHuntAns(c.hunt) || m - n < 3 || m - n > 8 || m > 9999) bad.push("r5 hunt " + n);
    c = bnGen(5, p).sort; k = c.nums.map(function (x) { return DIV.filter(function (dv) { return pass(x, dv); }).length; });
    if (k.slice().sort().join() !== k.filter(function (v, i2) { return k.indexOf(v) === i2; }).sort().join() || k.length !== 4 || k.reduce(function (a, b) { return a + b; }, 0) > 11
      || c.nums.some(function (x) { return x < 1000 || x > 9999; }) || bnSortAns(c).join() === c.nums.join()) bad.push("r6 " + c.nums.join());
  }
  BN.seed0 = s0; return bad;
}


/* the multiple choice of a pick step: option labels are built from the digits, and the right one is found by computing */
function bnPick(r, id, w) {
  var c = bnCfg(r, id, w), q = c.q, n = c.n, ls, ok, i, sets;
  if (q === "move") {
    var cm = DIV.filter(function (d) { return bnReads(n, d, c.place); }), sm = DIV.filter(function (d) { return bnK(d) >= 2; });
    sets = [[], cm, sm]; ls = sets.map(bnSetL); ok = 1;
  } else if (q === "must") { ls = [tr("oYes"), tr("oProd"), tr("oNo")]; ok = bnPass(n, 8) ? -1 : 2; }
  else if (q === "short") { var rd = bnRead(n, c.d); ls = [tr("oWhole", { n: n }), tr("oUnits", { u: n % 10 }), tr("oPad", { s: "0" + n })]; ok = rd.whole ? 0 : -1; }
  else if (q === "tens") { ls = [tr("oThou"), tr("oTens"), tr("oNoth")]; ok = 1; }
  else { var ds = [5, 11, 2]; ls = ds.map(function (d) { return tr("oDiv", { d: d }); }); ok = -1; for (i = 0; i < 3; i++) if (bnAlwaysFlips(ds[i])) ok = i; }
  return { opts: ls, ans: ls[ok], sets: sets, q: q };
}
function bnPickTask(r, id) {
  var c = bnCfg(r, id), q = c.q;
  if (q === "move") return tr("tMove", { n: c.n });
  if (q === "must") return tr("tMust", { n: c.n });
  if (q === "short") return tr("tShort", { d: c.d, k: bnK(c.d), n: c.n });
  if (q === "tens") return tr("tTens", { d: c.d });
  return tr("tFlip");
}

function bnInit(r, id, w) {
  var c = bnCfg(r, id, w), k = bnKind(id);
  if (c.n != null) { w.n = c.n; w.base = c.n; }
  w.lit = w.lit || {}; w.sel = null; w.ed = null; w.pk = {}; w.mk = {}; w.typed = ""; w.flip = {}; w.order = []; w.sp = {}; w.drag = null; w.last = null;
  if (k === "stepup") DIV.forEach(function (d) { w.lit[d] = 1; });
  if (k === "hunt") { w.lit[c.d[0]] = 1; w.lit[c.d[1]] = 1; w.sel = c.d[0]; }
  if (k === "pick" && c.lit) DIV.forEach(function (d) { w.lit[d] = 1; });
  if (k === "edit") DIV.forEach(function (d) { w.lit[d] = 1; });
  return w;
}
function bnSetDigit(w, p, dg) {
  var nd = bnND(w.base); if (p === nd - 1 && dg === 0) return false;
  var before = w.n; w.n = w.n - bnDig(w.n, p) * Math.pow(10, p) + dg * Math.pow(10, p); return w.n !== before;
}
function bnStepDigit(w, up) {
  if (w.ed == null) { softMiss(tr("mDigit")); return; }
  var p = w.ed, dg = bnDig(w.n, p), lead = p === bnND(w.base) - 1;
  do { dg = (dg + (up ? 1 : 9)) % 10; } while (lead && dg === 0);
  if (bnSetDigit(w, p, dg)) sfx.tick();
}
function bnLight(d) { var w = S.w; w.lit[d] = 1; w.sel = d; sfx.pop(); var o = bnRead(w.n, d); say(tr("mLit", { d: d, c: o.take, t: o.nd })); }
function bnTypeKey(dg) { var w = S.w; if (w.typed.length >= 3) { softMiss(tr("mFull")); return; } w.typed += dg; sfx.tick(); }
function bnToggle(w, set, key) { if (set[key]) delete set[key]; else set[key] = 1; sfx.tick(); }
function bnKeys(set) { return Object.keys(set).map(Number).sort(function (a, b) { return a - b; }); }
function bnMultSet(n, d) { var s = {}, p; for (p = 0; p < bnND(n); p++) if (Math.pow(10, p) % d === 0) s[p] = 1; return s; }
function bnReadSet(n, d) { var s = {}, p; for (p = 0; p < bnND(n); p++) if (bnReads(n, d, p)) s[p] = 1; return s; }
function bnSameSet(a, b) { var ka = bnKeys(a), kb = bnKeys(b); return ka.length === kb.length && ka.every(function (v, i) { return v === kb[i]; }); }

/* ------------------------------------------------ drawing parts ---- */
function bnGeom(bw, bh) {
  var wide = bw > 1200, cw = wide ? 168 : 126, gap = wide ? 14 : 10, x0 = 50, rowW = 4 * cw + 3 * gap, xr = x0 + rowW + 36;
  return { bw: bw, bh: bh, wide: wide, cw: cw, gap: gap, x0: x0, xU: x0 + 3 * (cw + gap), xr: xr, wr: bw - 50 - xr, cy: 96, ch: 100, ctop: bh - 40 - 112, chh: 112 };
}
function bnCellX(G, p) { return G.xU - p * (G.cw + G.gap); }
function bnHit(g, id, aria, x, y, w, h, fn, off) {
  var hg = grp(g, { class: "btn" });
  el("rect", { x: x - Math.max(0, TOUCH - w) / 2, y: y - Math.max(0, TOUCH - h) / 2, width: Math.max(w, TOUCH), height: Math.max(h, TOUCH), fill: "transparent" }, hg);
  mkTap(hg, id, aria, A(fn), !!off); return hg;
}
function bnBadge(g, cx, cy, r, kind) {
  el("circle", { cx: cx, cy: cy, r: r, fill: kind === "pass" ? C.good : kind === "fail" ? C.coral : "#B9C1CE" }, g);
  if (kind === "pass") tickMark(g, cx, cy + 1, r * 0.95, "#fff");
  else if (kind === "fail") el("path", { d: "M" + (cx - r * 0.38) + " " + (cy - r * 0.38) + " L" + (cx + r * 0.38) + " " + (cy + r * 0.38) + " M" + (cx + r * 0.38) + " " + (cy - r * 0.38) + " L" + (cx - r * 0.38) + " " + (cy + r * 0.38), stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round", fill: "none" }, g);
  else if (r > 16) txt(g, "?", cx, cy + 11, { size: "label", anchor: "middle", fill: "#fff" });
}
function bnPanel(g, x, y, w, h, lines) {
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  var yy = y + 46, i, j, ls, ln;
  for (i = 0; i < lines.length; i++) {
    ln = lines[i]; ls = wrapLines(ln.t, w - 40, T.micro, ln.b ? BOLD : REG);
    for (j = 0; j < ls.length; j++) { if (yy > y + h - 12) return; txt(g, ls[j], x + 20, yy, { size: "micro", weight: ln.b ? BOLD : REG, fill: ln.c || C.ink }); yy += 37; }
    yy += 5;
  }
}
function bnReadLines(n, d, verdict) {
  var o = bnRead(n, d), L = [];
  if (o.alt) {
    L.push({ t: tr("altA", { e: o.ea }) }, { t: tr("altB", { e: o.eb }) }, { t: tr("altD", { x: o.diff }), b: 1 });
    if (verdict) L.push({ t: tr(o.pass ? "pass11" : "fail11"), b: 1, c: o.pass ? C.goodDark : C.coralDark });
  } else {
    L.push({ t: tr("readsW", { d: d, s: o.ds }), b: 1 });
    if (o.whole) L.push({ t: tr("wholeNote") });
    L.push({ t: tr("divLine", { v: o.v, d: d, q: o.q, r: o.r }) });
    if (verdict) L.push({ t: tr(o.pass ? "passRem" : "failRem"), b: 1, c: o.pass ? C.goodDark : C.coralDark });
  }
  return L;
}
/* the number: separate digit cells, a bracket over the digits tester o.sel reads, the place strip under it */
function bnNumber(g, G, n, o) {
  o = o || {}; var nd = bnND(n), p, d = o.sel, x, inb, picked, lo = 99, hi = -1;
  for (p = 0; p < nd; p++) {
    x = bnCellX(G, p); inb = d && bnReads(n, d, p); picked = !o.plate && o.pk && o.pk[p];
    if (inb) { lo = Math.min(lo, p); hi = Math.max(hi, p); }
    el("rect", { x: x, y: G.cy, width: G.cw, height: G.ch, rx: 18, fill: picked ? C.warmPale : inb ? "#ECEBFD" : "#fff", stroke: o.ed === p ? C.accent : picked ? C.warm : inb ? C.purple : C.hair, "stroke-width": o.ed === p || picked || inb ? 6 : 3 }, g);
    txt(g, String(bnDig(n, p)), x + G.cw / 2, G.cy + 75, { size: "display", anchor: "middle", fill: d && !inb ? "#9AA3B2" : C.ink });
  }
  if (d && hi >= 0) {   /* the bracket over exactly the digits read */
    var xl = bnCellX(G, hi), xr = bnCellX(G, 0) + G.cw, by = G.cy - 20;
    el("path", { d: "M" + xl + " " + (by + 18) + " V" + by + " H" + xr + " V" + (by + 18), fill: "none", stroke: C.purple, "stroke-width": 8, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
  }
  /* the place strip: values, the places already multiples of the divisor struck and tagged with their remainder */
  var dd = o.d || d, py = G.cy + G.ch + 10, ph = o.plate ? 104 : 76, sk = o.struck || (d && o.strip ? bnMultSet(n, d) : {});
  for (p = 0; p < nd; p++) {
    x = bnCellX(G, p); var cx = x + G.cw / 2, val = Math.pow(10, p), pk = o.pk && o.plate && o.pk[p], isSk = sk[p];
    if (o.plate) {
      el("rect", { x: x, y: py, width: G.cw, height: ph, rx: 16, fill: pk ? C.warmPale : "#fff", stroke: pk ? C.warm : C.hair, "stroke-width": pk ? 5 : 3 }, g);
    }
    var lab = txt(g, String(val), cx, py + 38, { size: "micro", anchor: "middle", fill: isSk ? C.inkSoft : C.ink, weight: REG });
    if (isSk) {
      var lw = measure(String(val), T.micro, REG);
      el("line", { x1: cx - lw / 2 - 6, y1: py + 27, x2: cx + lw / 2 + 6, y2: py + 27, stroke: C.coralDark, "stroke-width": 5, "stroke-linecap": "round" }, g);
      if (!o.noRem) txt(g, tr("remTag", { r: val % dd }), cx, py + 38 + 36, { size: "micro", anchor: "middle", fill: val % dd === 0 ? C.goodDark : C.coralDark });
    }
  }
}
/* a tester card: divisor, its scope squares (one per digit; the ones it reads are filled), and a verdict badge */
function bnCard(g, x, y, w, h, d, n, st) {
  var big = w > 190, lit = !!st.lit, nd = bnND(n), b, p, sx;
  b = st.fn ? bbtn(g, "t" + d, "tester " + d, x, y, w, h, null, st.fn, { kind: "ghost", dim: false, r: 22 }) : grp(g, {});
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: st.pick ? C.warmPale : lit ? "#fff" : "#E8EBF1", stroke: st.sel ? C.purple : st.pick ? C.warm : lit ? C.accent : "#C0C7D3", "stroke-width": st.sel || st.pick ? 6 : 3 }, b);
  if (st.moved) el("rect", { x: x - 6, y: y - 6, width: w + 12, height: h + 12, rx: 27, fill: "none", stroke: C.warm, "stroke-width": 5, "stroke-dasharray": "10 8" }, b);
  txt(b, "÷" + d, x + 16, y + (big ? 46 : 42), { size: big ? "prompt" : "label", fill: lit ? C.accentDark : C.inkSoft });
  var br = big ? 22 : 20, bx = x + w - 16 - br, by = y + 36;
  bnBadge(b, bx, by, br, st.badge || "none");
  if (st.was) bnBadge(b, bx - br - 12 - 14, by, 14, st.was);
  for (p = nd - 1; p >= 0; p--) {
    sx = x + 16 + (nd - 1 - p) * 30; var rd = lit && bnReads(n, d, p);
    el("rect", { x: sx, y: y + h - 38, width: 24, height: 24, rx: 5, fill: rd ? C.purple : lit ? "#DDE2EA" : "#fff", stroke: rd ? C.purple : "#C0C7D3", "stroke-width": 2.5 }, b);
  }
  return b;
}
function bnCards(g, G, items, n, o) {
  o = o || {}; var cnt = items.length, gp = 12, tot = o.w || (G.bw - 80), cw = o.cw || (cnt === 1 ? Math.min(280, tot) : (tot - (cnt - 1) * gp) / cnt), x0 = o.x != null ? o.x : 40, i;
  for (i = 0; i < cnt; i++) bnCard(g, x0 + i * (cw + gp), G.ctop, cw, G.chh, items[i].d, n, items[i]);
}
function bnSumLines(n) {   /* after Check: one line per tester, its reading and remainder (or the difference for 11) */
  return DIV.map(function (d) { var o = bnRead(n, d), cl = o.pass ? C.goodDark : C.coralDark; return o.alt ? { t: tr("huntAlt", { x: o.diff }), b: 1, c: cl } : { t: tr("huntDiv", { d: d, v: o.v, r: o.r }), b: 1, c: cl }; });
}
function bnBadgeOf(n, d) { return bnPass(n, d) ? "pass" : "fail"; }
function bnPickLines(litm, n) {
  var L = DIV.filter(function (d) { return litm[d]; });
  if (!L.length) return [{ t: tr("darkNote") }];
  return [{ t: tr("passL", { l: bnList(L.filter(function (d) { return bnPass(n, d); })) }), b: 1, c: C.goodDark }, { t: tr("failL", { l: bnList(L.filter(function (d) { return !bnPass(n, d); })) }), b: 1, c: C.coralDark }];
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    if (!S.visited.some(Boolean)) BN.play++;   /* round 0 of a fresh session = a new play: new numbers */
    return bnInit(r, r.steps[0], { lit: {}, cfg: bnGen(RR.indexOf(r)) });
  },
  guideKey: function (r) { return r.g; },
  guide: function (r) {
    if (r.g === "judge") return [{ pic: "j1", t: tr("gJ1") }, { pic: "j2", t: tr("gJ2") }, { pic: "j3", t: tr("gJ3") }];
    if (r.g === "sort") return [{ pic: "s1", t: tr("gS1") }, { pic: "s2", t: tr("gS2") }, { pic: "s3", t: tr("gS3") }];
    return [{ pic: "b1", t: tr("gB1") }, { pic: "b2", t: tr("gB2") }, { pic: "b3", t: tr("gB3") }];
  },
  guideArt: function (g, pic, cx, cy) {   /* small pictures drawn with the board's own card / badge / cell code */
    function arrow(x) { el("path", { d: "M" + (x - 22) + " " + cy + " h40 m-14 -14 l14 14 l-14 14", fill: "none", stroke: C.accent, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
    function box(x, y, d, on) {
      el("rect", { x: x, y: y, width: 92, height: 84, rx: 12, fill: on ? C.goodPale : "#fff", stroke: on ? C.good : "#C0C7D3", "stroke-width": 3 }, g);
      txt(g, "÷" + d, x + 46, y + (on ? 36 : 54), { size: "micro", anchor: "middle", fill: on ? C.goodDark : C.inkSoft });
      if (on) tickMark(g, x + 46, y + 62, 18, C.good);
    }
    if (pic === "b1") bnCard(g, cx - 70, cy - 46, 170, 100, 4, 1000, { lit: true, badge: "pass" });   /* clear of the step number in the corner */
    else if (pic === "b2") { bnBadge(g, cx - 90, cy, 26, "none"); bnBadge(g, cx, cy, 26, "pass"); bnBadge(g, cx + 90, cy, 26, "fail"); }
    else if (pic === "b3") {
      [7, 3, 1, 6].forEach(function (v, i) { var x = cx - 132 + i * 68; el("rect", { x: x, y: cy - 22, width: 60, height: 64, rx: 10, fill: i > 1 ? "#ECEBFD" : "#fff", stroke: i > 1 ? C.purple : C.hair, "stroke-width": i > 1 ? 4 : 3 }, g); txt(g, String(v), x + 30, cy + 22, { size: "label", anchor: "middle", fill: i > 1 ? C.ink : "#9AA3B2" }); });
      el("path", { d: "M" + (cx + 4) + " " + (cy - 30) + " V" + (cy - 44) + " H" + (cx + 132) + " V" + (cy - 30), fill: "none", stroke: C.purple, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    } else if (pic === "j1") { bnBadge(g, cx - 70, cy, 28, "none"); arrow(cx); bnBadge(g, cx + 70, cy, 28, "pass"); }
    else if (pic === "j2") { bnBadge(g, cx - 70, cy, 28, "pass"); arrow(cx); bnBadge(g, cx + 70, cy, 28, "fail"); }
    else if (pic === "j3") {
      el("rect", { x: cx - 112, y: cy - 30, width: 150, height: 60, rx: 30, fill: "url(#gAccent)" }, g); txt(g, tr("check"), cx - 37, cy + 11, { size: "micro", anchor: "middle", fill: "#fff", maxw: 130 });
      arrow(cx + 62); el("rect", { x: cx + 92, y: cy - 30, width: 28, height: 8, rx: 4, fill: C.inkSoft }, g); el("rect", { x: cx + 92, y: cy - 10, width: 40, height: 8, rx: 4, fill: C.inkSoft }, g); el("rect", { x: cx + 92, y: cy + 10, width: 34, height: 8, rx: 4, fill: C.inkSoft }, g);
    } else if (pic === "s1") { box(cx - 130, cy - 42, 4, false); arrow(cx); box(cx + 38, cy - 42, 4, true); }
    else if (pic === "s2") box(cx - 46, cy - 42, 5, false);
    else {   /* s3: two number tiles, ranked 1 and 2 */
      [0, 1].forEach(function (i) { var x = cx - 150 + i * 160; el("rect", { x: x, y: cy - 34, width: 140, height: 68, rx: 16, fill: C.accentPale, stroke: C.accent, "stroke-width": 4 }, g); txt(g, i ? "4620" : "7305", x + 70, cy + 12, { size: "label", anchor: "middle", fill: C.ink }); el("circle", { cx: x + 132, cy: cy - 34, r: 20, fill: C.accent }, g); txt(g, String(i + 1), x + 132, cy - 23, { size: "micro", anchor: "middle", fill: "#fff" }); });
    }
  },
  onStep: function (r, id, w) { bnInit(r, id, w); },
  task: function (r, id, w) {
    var k = bnKind(id), c = bnCfg(r, id);
    if (k === "pick") return bnPickTask(r, id);
    if (k === "light") return tr("tLight");
    if (k === "edit") return tr("tEdit", { a: bnDig(c.n, c.place), b: c.to });
    if (k === "judge") return tr("tJudge", { n: c.n });
    if (k === "type") return tr("tType", { d: c.d, n: c.n });
    if (k === "tapd") return tr("tTapd", { d: c.d, n: c.n });
    if (k === "strike") return tr("tStrike", { d: c.d });
    if (k === "stepup") return tr("tStep", { n: c.n });
    if (k === "sort") return tr("tSort");
    return tr("tHunt", { n: c.n, a: c.d[0], b: c.d[1] });
  },
  say: function (r, id) {
    var k = bnKind(id); return tr(k === "pick" ? (bnCfg(r, id).q === "move" ? "sPick" : "sGen") : k === "light" ? "sLight" : k === "edit" ? "sEdit" : k === "judge" ? "sJudge" : k === "type" ? "sType" : k === "tapd" ? "sTapd" : k === "strike" ? "sStrike" : k === "stepup" ? "sStep" : k === "sort" ? "sSort" : "sHunt");
  },
  ready: function (r, id, w) {
    var k = bnKind(id), c = bnCfg(r, id);
    if (k === "light") return DIV.every(function (d) { return w.lit[d]; });
    if (k === "edit") return w.n !== w.base;
    if (k === "judge") return DIV.every(function (d) { return w.mk[d]; });
    if (k === "type") return w.typed.length > 0;
    if (k === "tapd" || k === "strike") return bnKeys(w.pk).length > 0;
    if (k === "stepup") return w.n !== w.base && bnKeys(w.flip).length > 0;
    if (k === "sort") return w.order.length === c.nums.length;
    if (k === "hunt") return w.n !== w.base;   /* never "Check lights up when it passes": that would be the answer */
    return true;
  },
  judge: function (r, id, w) {
    var k = bnKind(id), c = bnCfg(r, id);
    if (k === "light") return null;
    if (k === "edit") { var want = c.n + (c.to - bnDig(c.n, c.place)) * Math.pow(10, c.place); return w.n === want ? null : { kind: "edit" }; }
    if (k === "judge") { var bad = DIV.filter(function (d) { return (w.mk[d] === 1) !== bnPass(c.n, d); }); return bad.length ? { kind: "judge", bad: bad } : null; }
    if (k === "type") return parseInt(w.typed, 10) === bnRead(c.n, c.d).v ? null : { kind: "type" };
    if (k === "tapd") return bnSameSet(w.pk, bnReadSet(c.n, c.d)) ? null : { kind: "tapd" };
    if (k === "strike") return bnSameSet(w.pk, bnMultSet(c.n, c.d)) ? null : { kind: "strike" };
    if (k === "stepup") { var fd = bnFlipped(c.n, c.n + 1), sb = DIV.filter(function (d) { return !!w.flip[d] !== (fd.indexOf(d) >= 0); }); return sb.length ? { kind: "step", bad: sb } : null; }
    if (k === "sort") {
      var nb = c.nums.filter(function (x) { return DIV.some(function (d) { return !!w.sp[x + ":" + d] !== bnPass(x, d); }); });
      return nb.length ? { kind: "sort", bad: nb } : w.order.join() === bnSortAns(c).join() ? null : { kind: "sort", bad: [] };
    }
    if (k === "hunt") { var hf = c.d.filter(function (d) { return !bnPass(w.n, d); }); return w.n === bnHuntAns(c) ? null : { kind: "hunt", fail: hf }; }
    return null;
  },
  reveal: function (r, id, w) {
    var k = bnKind(id), c = bnCfg(r, id);
    if (k === "light") DIV.forEach(function (d) { w.lit[d] = 1; });
    if (k === "edit") w.n = c.n + (c.to - bnDig(c.n, c.place)) * Math.pow(10, c.place);
    if (k === "judge") DIV.forEach(function (d) { w.mk[d] = bnPass(c.n, d) ? 1 : 2; });
    if (k === "type") w.typed = String(bnRead(c.n, c.d).v);
    if (k === "tapd") w.pk = bnReadSet(c.n, c.d);
    if (k === "strike") w.pk = bnMultSet(c.n, c.d);
    if (k === "stepup") { w.n = c.n + 1; w.flip = {}; bnFlipped(c.n, c.n + 1).forEach(function (d) { w.flip[d] = 1; }); }
    if (k === "sort") { w.order = bnSortAns(c); w.sp = {}; c.nums.forEach(function (x) { DIV.forEach(function (d) { if (bnPass(x, d)) w.sp[x + ":" + d] = 1; }); }); }
    if (k === "hunt") w.n = bnHuntAns(c);
  },
  pick: function (r, id) { var p = bnPick(r, id); return { opts: p.opts, ans: p.ans }; },
  selfcheck: bnSelfcheck,
  secrets: function (r, id, w) {   /* what must not be on screen before Check (for the leak scan) */
    var k = bnKind(id), c = bnCfg(r, id, w), n = w.n != null ? w.n : c.n, out = [];
    if (k === "judge" || k === "hunt") DIV.forEach(function (d) { var o = bnRead(n, d); out.push(o.alt ? tr("altD", { x: o.diff }) : tr("divLine", { v: o.v, d: d, q: o.q, r: o.r }), o.alt ? tr("huntAlt", { x: o.diff }) : tr("huntDiv", { d: d, v: o.v, r: o.r })); });
    if (k === "strike") [1, 10, 100, 1000].forEach(function (v) { out.push(tr("divLine", { v: v, d: c.d, q: Math.floor(v / c.d), r: v % c.d })); });
    if (k === "sort") out.push(tr("rSort", { l: bnSortAns(c).map(bnCnt).join(", ") }));
    return out;
  },
  truth: function (r) {
    var last = r.steps[r.steps.length - 1], c = bnCfg(r, last), k = bnKind(last);
    if (k === "pick") return bnPick(r, last).ans;
    if (k === "edit") return bnList(bnFlipped(c.n, c.n + (c.to - bnDig(c.n, c.place)) * Math.pow(10, c.place)));
    if (k === "hunt") return String(bnHuntAns(c));
    if (k === "sort") return bnSortAns(c).join(", ");
    return "";
  },
  msg: function (r, id, kind, j) {
    var k = bnKind(id), c = bnCfg(r, id), w = S.w;
    if (k === "pick") {
      if (c.q === "move" && w.pred == null && typeof S.chosen === "number") w.pred = bnPick(r, id).sets[S.chosen];   /* what the child first committed to, kept for the comparison */
      if (kind === "miss") return tr("mPick");
      if (kind === "ans") return tr("ansPick");
      if (c.q === "move") return tr("rMove");
      if (c.q === "must") return tr("rMust");
      if (c.q === "short") { var rd = bnRead(c.n, c.d); return tr("rShort", { n: rd.v, d: c.d, q: rd.q }); }
      if (c.q === "tens") return tr("rTens", { p: Math.pow(10, bnK(c.d) - 1), d: c.d });
      return tr("rFlip");
    }
    if (kind === "ans") return tr("ansAct");
    if (kind === "right") {
      if (k === "light") return tr("rLight");
      if (k === "edit") return tr("rEdit", { l: bnList(bnFlipped(w.base, w.n)) });
      if (k === "judge") return tr("rJudge");
      if (k === "type") return tr("rType", { d: c.d, s: bnRead(c.n, c.d).ds });
      if (k === "tapd") return tr("rTapd", { d: c.d, s: bnRead(c.n, c.d).ds });
      if (k === "strike") return tr("rStrike");
      if (k === "stepup") return tr("rStep", { l: bnList(bnFlipped(c.n, c.n + 1)) });
      if (k === "sort") return tr("rSort", { l: bnSortAns(c).map(bnCnt).join(", ") });
      return tr("rHunt", { n: w.n });
    }
    if (k === "edit") return tr("mEdit", { b: c.to });
    if (k === "judge") return tr("mJudge", { l: bnListD(j ? j.bad : []) });
    if (k === "type") return tr("mType", { d: c.d });
    if (k === "tapd") return tr("mTapd");
    if (k === "strike") return tr("mStrike");
    if (k === "stepup") return tr("mStep", { l: bnListD(j ? j.bad : []) });
    if (k === "sort") return j && j.bad.length ? tr("mSortB", { l: j.bad.join(", ") }) : tr("mSort");
    return j && j.fail && j.fail.length ? tr("mHuntF", { n: w.n, l: bnListD(j.fail) }) : tr("mHunt");
  },
  hints: function (r, id) {
    var hs = (r.h && r.h[id]) || ["hMv1", "hMv2", "hMv3"], c = bnCfg(r, id), d = c.d, s = { d: d && d.length ? d[0] : d, k: d && !d.length ? bnK(d) : 0, n: c.n, m: c.n + 1 };
    return hs.map(function (k) { return tr(k, s); });
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3")]; },
  snap: function (r, w, id) {
    var k = bnKind(id), o = { step: k, number: w.n != null ? w.n : null, selectedTester: w.sel, selectedPlace: w.ed };
    o.lit = DIV.filter(function (d) { return w.lit && w.lit[d]; });
    if (w.n != null && (S.closed || k === "light" || k === "edit" || k === "pick")) { o.verdicts = {}; o.lit.forEach(function (d) { o.verdicts[d] = bnPass(w.n, d); }); }   /* never before Check on a step that asks for them */
    if (k === "judge") o.marks = DIV.map(function (d) { return w.mk[d] || 0; });
    if (k === "type") o.typed = w.typed;
    if (k === "tapd" || k === "strike") o.picked = bnKeys(w.pk);
    if (k === "stepup") o.flipped = bnKeys(w.flip);
    if (k === "sort") { o.order = w.order.slice(); o.marked = Object.keys(w.sp).sort(); }
    return o;
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    var k = bnKind(id), c = bnCfg(r, id);
    if (k === "edit") w.n = c.n + (9 - bnDig(c.n, c.place)) * Math.pow(10, c.place);
    if (k === "judge") { DIV.forEach(function (d) { w.mk[d] = bnPass(c.n, d) ? 1 : 2; }); w.mk[2] = w.mk[2] === 1 ? 2 : 1; }
    if (k === "type") w.typed = "1";
    if (k === "tapd" || k === "strike") w.pk = { 0: 1 };
    if (k === "stepup") { w.n = c.n + 1; w.flip = { 5: 1 }; }
    if (k === "sort") { this.reveal(r, id, w); w.order = bnSortAns(c).reverse(); }
    if (k === "hunt") w.n = c.n + 1;
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), k = bnKind(id);
    if (k !== "edit" || !name || name.charAt(0) !== "c") return;
    var p = +name.slice(1);
    if (kind === "down") { w.ed = p; w.drag = { p: p, y0: y, v0: bnDig(w.n, p) }; sfx.tick(); }
    else if (kind === "move" && w.drag && moved) {
      var dv = Math.round((w.drag.y0 - y) / 55), dg = (((w.drag.v0 + dv) % 10) + 10) % 10;
      if (bnSetDigit(w, w.drag.p, dg)) sfx.tick();
    } else if (kind === "up" || kind === "cancel") w.drag = null;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w, k = bnKind(id), c = bnCfg(r, id), G = bnGeom(bw, bh), n = w.n != null ? w.n : c.n, closed = S.closed, items, i, lines;
    BN.G = G; BN.n = n;
    var F = grp(g, { "data-fig": "1" });   /* the number and its testers = the main figure */
    var px = G.xr, pw = G.wr;
    if (k === "pick") {
      var litm = w.lit || {}, selp = closed && c.rev ? c.rev : null;
      items = DIV.map(function (d) { var lt = !!litm[d] || selp === d; return { d: d, lit: lt, badge: lt ? bnBadgeOf(n, d) : "none", sel: selp === d }; });
      bnNumber(F, G, n, { sel: selp, strip: !!selp });
      bnPanel(g, px, 60, pw, G.ctop - 80, selp ? bnReadLines(n, selp, true) : bnPickLines(litm, n));
      bnCards(F, G, items, n);
    } else if (k === "light") {
      items = DIV.map(function (d) { return { d: d, lit: !!w.lit[d], badge: w.lit[d] ? bnBadgeOf(n, d) : "none", sel: w.sel === d, fn: function () { bnLight(d); } }; });
      bnNumber(F, G, n, { sel: w.sel, strip: !!w.sel });
      bnPanel(g, px, 60, pw, G.ctop - 80, w.sel ? bnReadLines(n, w.sel, true) : [{ t: tr("tapTester") }]);
      bnCards(F, G, items, n);
    } else if (k === "edit") {
      var moved = bnFlipped(w.base, n), still = DIV.filter(function (d) { return moved.indexOf(d) < 0; });
      items = DIV.map(function (d) { return { d: d, lit: true, badge: bnBadgeOf(n, d), sel: w.sel === d, moved: moved.indexOf(d) >= 0, fn: function () { w.sel = d; sfx.pop(); } }; });
      bnNumber(F, G, n, { sel: w.sel, strip: !!w.sel, ed: w.ed });
      var sw = Math.min(pw, 440);
      stepper(g, "ed", px, 60, sw, 104, w.ed == null ? tr("nothingW") : String(bnDig(n, w.ed)), function () { bnStepDigit(w, false); }, function () { bnStepDigit(w, true); }, { off: S.closed || w.ed == null });
      lines = [{ t: tr("predW", { l: w.pred ? bnListD(w.pred) : "–" }), c: C.accentDark, b: 1 }, { t: tr("movedW", { l: bnListD(moved) }), c: C.warmDark, b: 1 }];
      if (n !== w.base) lines.push({ t: tr("restW", { l: bnListD(still) }), c: C.inkSoft });
      bnPanel(g, px, 178, pw, G.ctop - 198, lines);
      bnCards(F, G, items, n);
      for (i = 0; i < bnND(n); i++) (function (p) {   /* the drag handles go LAST so nothing drawn later sits on top of them */
        var hg = grp(g, { "data-drag": "c" + p }); el("rect", { x: bnCellX(G, p), y: G.cy - 4, width: G.cw, height: G.ch + 8, fill: "transparent" }, hg);
      })(i);
    } else if (k === "judge") {
      var selj = w.sel;
      items = DIV.map(function (d) { var m = w.mk[d] || 0; return { d: d, lit: m > 0 || closed, badge: m === 1 ? "pass" : m === 2 ? "fail" : "none", sel: selj === d, fn: function () { w.mk[d] = w.mk[d] === 1 ? 2 : 1; w.sel = d; sfx.pop(); say(tr("mMark", { d: d, w: tr(w.mk[d] === 1 ? "passW" : "failW") })); } }; });
      bnNumber(F, G, n, { sel: selj, strip: closed && !!selj });
      /* before Check the panel names only the digits the tester reads: the child divides them (no remainder, no difference, no verdict) */
      bnPanel(g, px, 60, pw, G.ctop - 80, closed ? bnSumLines(n) : selj ? [{ t: tr("readsW", { d: selj, s: bnRead(n, selj).ds }), b: 1, c: C.purple }, { t: tr("yourTurn") }] : [{ t: tr("tapTester") }]);
      bnCards(F, G, items, n);
    } else if (k === "type") {
      var rdT = bnRead(n, c.d);
      bnNumber(F, G, n, { sel: closed ? c.d : null, strip: closed });
      bnCards(F, G, [{ d: c.d, lit: closed, badge: closed ? bnBadgeOf(n, c.d) : "none", sel: closed }], n, { x: G.x0 });
      /* the keypad: an answer box, a back key and ten digit keys, every key 104 units */
      var ky = 60, kw = 104, kg = 10, boxW = 5 * kw + 4 * kg - kw - kg;
      el("rect", { x: px, y: ky, width: boxW, height: kw, rx: 22, fill: "#fff", stroke: closed ? C.good : C.accent, "stroke-width": 4 }, g);
      txt(g, w.typed || "?", px + boxW / 2, ky + kw / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: w.typed ? C.ink : "#B9C1CE" }).setAttribute("data-own", "1");
      var bk = bbtn(g, "kback", tr("keyBack"), px + boxW + kg, ky, kw, kw, null, function () { w.typed = w.typed.slice(0, -1); sfx.tick(); }, { kind: "ghost", disabled: S.closed || !w.typed });
      el("path", { d: "M" + (px + boxW + kg + 70) + " " + (ky + 34) + " H" + (px + boxW + kg + 40) + " L" + (px + boxW + kg + 24) + " " + (ky + 52) + " L" + (px + boxW + kg + 40) + " " + (ky + 70) + " H" + (px + boxW + kg + 70) + " Z M" + (px + boxW + kg + 46) + " " + (ky + 42) + " L" + (px + boxW + kg + 60) + " " + (ky + 62) + " M" + (px + boxW + kg + 60) + " " + (ky + 42) + " L" + (px + boxW + kg + 46) + " " + (ky + 62), fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, bk);
      "1234567890".split("").forEach(function (dg, i2) {
        var col = i2 % 5, row = Math.floor(i2 / 5);
        bbtn(g, "k" + dg, dg, px + col * (kw + kg), ky + kw + kg + row * (kw + kg), kw, kw, dg, function () { bnTypeKey(dg); }, { kind: "ghost", size: "xl", disabled: S.closed });
      });
      if (closed) bnPanel(g, G.x0 + 300, G.ctop - 6, 430, G.chh + 6, bnReadLines(n, c.d, true).slice(0, 3));
    } else if (k === "tapd") {
      var showB = closed || (S.tries[id] || 0) > 0;
      bnNumber(F, G, n, { sel: showB ? c.d : null, pk: w.pk, strip: false });
      bnCards(F, G, [{ d: c.d, lit: closed, badge: closed ? bnBadgeOf(n, c.d) : "none", sel: showB }], n, { x: G.x0 });
      var kt = bnKeys(w.pk).length;
      bnPanel(g, px, 60, pw, G.ctop - 80, [{ t: tr("testerW", { d: c.d }), b: 1, c: C.accentDark }, { t: tr("hitW", { t: bnND(n), c: kt }) }].concat(showB ? [{ t: tr("readsW", { d: c.d, s: bnRead(n, c.d).ds }), b: 1, c: C.purple }] : []));
      for (i = 0; i < bnND(n); i++) (function (p) { bnHit(g, "d" + p, "digit " + p, bnCellX(G, p), G.cy - 4, G.cw, G.ch + 8, function () { bnToggle(w, w.pk, p); }, S.closed); })(i);
    } else if (k === "strike") {
      bnNumber(F, G, n, { sel: closed ? c.d : null, struck: closed ? bnMultSet(n, c.d) : w.pk, pk: closed ? null : w.pk, plate: true, d: c.d, noRem: !closed });   /* the child's strikes carry no remainder: they divide it themselves */
      lines = [{ t: tr("testerW", { d: c.d }), b: 1, c: C.accentDark }];
      if (closed) { bnKeys(bnMultSet(n, c.d)).forEach(function (p) { var pv = Math.pow(10, p); lines.push({ t: tr("divLine", { v: pv, d: c.d, q: Math.floor(pv / c.d), r: pv % c.d }) }); }); lines.push({ t: tr("readsW", { d: c.d, s: bnRead(n, c.d).ds }), b: 1, c: C.purple }); }
      bnPanel(g, px, 60, pw, G.ctop - 80, lines);
      bnCards(F, G, [{ d: c.d, lit: closed, badge: closed ? bnBadgeOf(n, c.d) : "none", sel: closed }], n, { x: G.x0 });
      for (i = 0; i < bnND(n); i++) (function (p) { bnHit(g, "pl" + p, "place " + p, bnCellX(G, p), G.cy + G.ch + 10, G.cw, 104, function () { bnToggle(w, w.pk, p); w.last = p; }, S.closed); })(i);
    } else if (k === "stepup") {
      var stepped = n !== w.base;
      /* no verdicts before Check: the child tests both numbers and taps the testers that flip */
      items = DIV.map(function (d) { return { d: d, lit: true, badge: closed ? bnBadgeOf(n, d) : "none", was: closed && stepped ? bnBadgeOf(w.base, d) : null, pick: !!w.flip[d], moved: closed && bnPass(n, d) !== bnPass(w.base, d), fn: function () { if (!stepped) { softMiss(tr("mStepFirst")); return; } bnToggle(w, w.flip, d); } }; });
      bnNumber(F, G, n, {});
      bbtn(g, "plus1", "plus one", px, 60, 220, 104, "+1", function () { if (n === w.base) { w.n = w.base + 1; sfx.pop(); } }, { kind: "primary", size: "xl", disabled: S.closed || stepped });
      bbtn(g, "undo", "undo", px + 232, 60, 220, 104, tr("undo"), function () { w.n = w.base; w.flip = {}; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed || !stepped });
      bnPanel(g, px, 178, pw, G.ctop - 198, [{ t: tr("numW", { a: w.base, b: n }), b: 1, c: C.accentDark }, { t: tr(closed ? "wasW" : "flipAsk") }]);
      bnCards(F, G, items, n);
    } else if (k === "sort") {   /* nothing is pre-coloured: the child taps a box for each tester the number passes, then taps the numbers in order */
      var nn = c.nums.length, tg = 20, tw = (bw - 100 - (nn - 1) * tg) / nn, ty = 24, hh = 104, ord = w.order, bxW = (tw - 24 - 16) / 3, bxH = Math.min(110, (G.ctop - 16 - ty - hh - 30) / 2), th = hh + 2 * bxH + 30;
      c.nums.forEach(function (num, i2) {
        var tx = 50 + i2 * (tw + tg), rank = ord.indexOf(num);
        el("rect", { x: tx, y: ty, width: tw, height: th, rx: 24, fill: "#fff", stroke: rank >= 0 ? C.accent : C.hair, "stroke-width": rank >= 0 ? 6 : 3 }, F);
        el("rect", { x: tx + 6, y: ty + 6, width: tw - 12, height: hh - 12, rx: 18, fill: rank >= 0 ? C.accentPale : "#F4F6FA" }, F);
        txt(F, String(num), tx + tw / 2, ty + 78, { size: "display", anchor: "middle", fill: C.ink });
        if (rank >= 0) { var rg = grp(F, { "data-own": "1" }); el("circle", { cx: tx + tw - 8, cy: ty + 8, r: 26, fill: C.accent }, rg); txt(rg, String(rank + 1), tx + tw - 8, ty + 20, { size: "label", anchor: "middle", fill: "#fff" }); }
        bnHit(g, "tile" + i2, "number " + num, tx, ty, tw, hh, function () {
          var at = ord.indexOf(num); if (at >= 0) { w.order = ord.slice(0, at); sfx.tick(); } else { w.order = ord.concat([num]); sfx.pop(); }
        }, S.closed);
        DIV.forEach(function (d, j) {
          var key = num + ":" + d, on = !!w.sp[key], bx = tx + 12 + (j % 3) * (bxW + 8), by2 = ty + hh + 10 + Math.floor(j / 3) * (bxH + 10), bg = grp(F, on ? { "data-own": "1" } : {});
          el("rect", { x: bx, y: by2, width: bxW, height: bxH, rx: 14, fill: on ? C.goodPale : "#fff", stroke: on ? C.good : "#C0C7D3", "stroke-width": on ? 4 : 3 }, bg);
          txt(bg, "÷" + d, bx + bxW / 2, on ? by2 + 40 : by2 + bxH / 2 + 11, { size: "micro", anchor: "middle", fill: on ? C.goodDark : C.inkSoft });
          if (on) tickMark(bg, bx + bxW / 2, by2 + bxH - 26, 20, C.good);
          bnHit(g, "box" + i2 + "_" + d, "number " + num + " tester " + d, bx, by2, bxW, bxH, function () { bnToggle(w, w.sp, key); }, S.closed);
        });
      });
      txt(g, tr("orderW", { l: ord.length ? ord.join(" → ") : "–" }), 50, G.ctop + 66, { size: "label", fill: C.accentDark, maxw: bw - 100 - 260 }).setAttribute("data-own", "1");
      bbtn(g, "undo", "undo", bw - 50 - 220, G.ctop, 220, 104, tr("undo"), function () { w.order = w.order.slice(0, -1); sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed || !ord.length });
    } else {   /* hunt */
      var dd = c.d;
      items = dd.map(function (d) { return { d: d, lit: true, badge: closed ? bnBadgeOf(n, d) : "none", sel: d === dd[0] }; });
      bnNumber(F, G, n, { sel: dd[0], strip: closed });
      stepper(g, "hunt", px, 60, Math.min(pw, 440), 104, "+" + (n - w.base), function () { if (n - 1 < w.base) softMiss(tr("mUp", { n: w.base })); else { w.n = n - 1; sfx.tick(); } }, function () { w.n = n + 1; sfx.tick(); }, { off: S.closed, minusOff: n <= w.base });
      lines = dd.map(function (d) { var o = bnRead(n, d); return !closed ? { t: tr("readsW", { d: d, s: o.ds }), b: 1, c: C.purple } : o.alt ? { t: tr("huntAlt", { x: o.diff }), b: 1, c: o.pass ? C.goodDark : C.ink } : { t: tr("huntDiv", { d: d, v: o.v, r: o.r }), b: 1, c: o.pass ? C.goodDark : C.ink }; });   /* the remainders only after Check */
      bnPanel(g, px, 178, pw, G.ctop - 198, lines);
      bnCards(F, G, items, n, { x: G.x0, cw: 300 });
    }
  },
  geo: function () {
    var G = BN.G, w = S.w, o = { n: w.n, step: stepId(), cell: {}, card: {}, ed: w.ed, order: w.order };
    if (!G) return o;
    for (var p = 0; p < 4; p++) o.cell[p] = [bnCellX(G, p) + G.cw / 2, G.cy + G.ch / 2];
    DIV.forEach(function (d, i) { var gp = 12, tot = G.bw - 80, cw = (tot - 5 * gp) / 6; o.card[d] = [40 + i * (cw + gp) + cw / 2, G.ctop + G.chh / 2]; });
    return o;
  },
  pillKeys: { sPick: 0, sLight: 0, sEdit: 0, sJudge: 0, sType: 0, sTapd: 0, sStrike: 0, sStep: 0, sSort: 0, sHunt: 0, sGen: 0, rMove: 0, rLight: 0, rEdit: { l: "÷11" },
    rJudge: 0, rMust: 0, rType: { d: 8, s: 176 }, rTapd: { d: 8, s: 483 }, rShort: { n: 96, d: 8, q: 12 }, rStrike: 0, rTens: { p: 10, d: 4 }, rStep: { l: "2, 4" }, rFlip: 0, rSort: { l: "1, 3, 4, 5" }, rHunt: { n: 3520 },
    mPick: 0, mEdit: { b: 8 }, mJudge: { l: "÷2, ÷4, ÷5, ÷8, ÷10, ÷11" }, mType: { d: 8 }, mTapd: 0, mStrike: 0, mStep: { l: "÷2, ÷4, ÷5, ÷10" }, mSort: 0, mSortB: { l: "7305, 3512, 9856, 4620" }, mHunt: 0, mHuntF: { n: 3516, l: "÷8, ÷11" }, ansAct: 0, ansPick: 0, mDigit: 0, mLead: 0, mFull: 0, mStepFirst: 0, mUp: { n: 3512 },
    mLit: { d: 11, c: 4, t: 4 }, mMark: { d: 11, w: "fail" }, hMv1: 0, hMv2: 0, hMv3: 0, hLi1: 0, hLi2: 0, hLi3: 0, hEd1: 0, hEd2: 0, hEd3: 0, hJu1: 0, hJu2: 0, hJu3: 0, hMu1: 0, hMu2: 0, hMu3: 0,
    hTy1: 0, hTy2: { d: 8, k: 3 }, hTy3: { k: 3 }, hTa1: 0, hTa2: { d: 8 }, hTa3: { k: 3 }, hSh1: 0, hSh2: 0, hSh3: 0, hSt1: { d: 4 }, hSt2: 0, hSt3: 0, hTe1: { d: 4 }, hTe2: 0, hTe3: { d: 4 },
    hSp1: 0, hSp2: 0, hSp3: 0, hFl1: { n: 7316, m: 7317 }, hFl2: 0, hFl3: 0, hSo1: 0, hSo2: 0, hSo3: 0, hHu1: 0, hHu2: 0, hHu3: 0 }
};
if (qs.get("test") === "1") {
  if (qs.get("guide") !== "1") R.guideSeen = { bench: 1, judge: 1, sort: 1 };   /* the check scripts drive the board; the guide card is checked with &guide=1 */
  setTimeout(function () { if (window.__test) { window.__test.selfcheck = function () { return ENG.selfcheck(); }; window.__test.secrets = function () { return ENG.secrets(roundOf(), stepId(), S.w); }; } }, 0);
}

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "divisibility_rule_bench" });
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
