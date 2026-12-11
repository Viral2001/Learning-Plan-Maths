// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch4_viral_newtools/class8_ch4_quad_hierarchy_sorter.html ("Quad Hierarchy Sorter", M5.S26.T26.C218.2D1; the HTML's own id was class8_ch4_quad_hierarchy_sorter).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M5.S26.T26.C218.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Quad Hierarchy Sorter board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Quad Hierarchy Sorter"></svg>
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
/* Quad Hierarchy Sorter · M5.S26.T26.C218.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 4 Quadrilaterals.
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
var TOOL_ID = "M5.S26.T26.C218.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c8ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Quad Hierarchy Sorter
// KEY: quad_hierarchy_sorter
// PICS: hero_sorter

/* NCERT Ganita Prakash Grade 8 ch 4, the family of quadrilaterals. Learning object: a card belongs to EVERY ring whose conditions its MEASURES meet.
   Cards are real quadrilaterals (vertices in cm). Sides, angles, diagonals and the regions are all computed from the vertices (qhProps); nothing is typed in.
   Every helper here is prefixed qh so it cannot replace a shell function (the shell and the tool share one scope). */
Object.assign(STR, {
  title: ["Quad Hierarchy Sorter", "चतुर्भुज परिवार छँटाई", "ચતુષ્કોણ પરિવાર છટણી"],
  blurb: ["Drop figure cards on the rings. Let the measures decide.", "आकृति-कार्ड घेरों में रखो। नाप से तय करो।", "આકૃતિ-કાર્ડ ઘેરામાં મૂકો. માપ નક્કી કરશે."],
  finishTitle: ["Every card in every ring it fits", "हर कार्ड उन सब घेरों में जिनमें वह आता है", "દરેક કાર્ડ તે બધા ઘેરામાં જેમાં તે બેસે"],
  rQuad: ["Quadrilaterals", "चतुर्भुज", "ચતુષ્કોણ"], rPara: ["Parallelograms", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"], rRect: ["Rectangles", "आयत", "લંબચોરસ"],
  rRhom: ["Rhombuses", "समचतुर्भुज", "સમચતુષ્કોણ"], rSq: ["Squares", "वर्ग", "ચોરસ"], hDiag: ["Diagonals", "विकर्ण", "વિકર્ણ"],
  cSq: ["Square", "वर्ग", "ચોરસ"], cRect: ["Rectangle", "आयत", "લંબચોરસ"], cRhom: ["Rhombus", "समचतुर्भुज", "સમચતુષ્કોણ"],
  cPara: ["Parallelogram", "समांतर चतुर्भुज", "સમાંતર ચતુષ્કોણ"], cTrap: ["Trapezium", "समलंब चतुर्भुज", "સમલંબ ચતુષ્કોણ"], cKite: ["Kite", "पतंग", "પતંગ"],
  cardX: ["Card {x}", "कार्ड {x}", "કાર્ડ {x}"], trayN: ["Cards in the tray: {n}", "ट्रे में कार्ड: {n}", "ટ્રેમાં કાર્ડ: {n}"],
  bBack: ["Back", "वापस", "પાછા"], turnW: ["Turn", "घुमाओ", "ફેરવો"], fitN: ["Fits {n} of 5 rings", "5 में से {n} घेरों में", "5 માંથી {n} ઘેરામાં"],
  shPar: ["Parallel pairs: {n}", "समानांतर जोड़ियाँ: {n}", "સમાંતર જોડ: {n}"], shAng: ["Angles {l}°", "कोण {l}°", "ખૂણા {l}°"],
  shSides: ["Sides {l} cm", "भुजाएँ {l} सेमी", "બાજુ {l} સેમી"], shDiag: ["{l} cm", "{l} सेमी", "{l} સેમી"],
  shQuad: ["4 sides", "4 भुजाएँ", "4 બાજુ"], shSq: ["Equal sides, 90°", "बराबर भुजाएँ, 90°", "સરખી બાજુ, 90°"],
  condEq: ["Four equal sides", "चारों भुजाएँ बराबर", "ચારેય બાજુ સરખી"], condRt: ["Four right angles", "चारों कोण समकोण", "ચારેય ખૂણા કાટખૂણા"], condPar: ["Parallel sides", "समानांतर भुजाएँ", "સમાંતર બાજુઓ"],
  oSame: ["Same {n} rings", "वही {n} घेरे", "એ જ {n} ઘેરા"], oOuter: ["Only the outer ring", "सिर्फ़ बाहरी घेरा", "ફક્ત બહારનો ઘેરો"], oRhomI: ["Rhombuses instead", "इसके बदले समचतुर्भुज", "તેની જગ્યાએ સમચતુષ્કોણ"],
  /* the task card */
  tPredict: ["Where does a square belong? Drag the square card to your guess.", "वर्ग कहाँ आता है? वर्ग कार्ड को अपने अनुमान पर खींचो।", "ચોરસ ક્યાં આવે? ચોરસ કાર્ડને તમારા અંદાજ પર ખેંચો."],
  tRead: ["Tap the rhombus card and the rectangle card. Read their measures.", "समचतुर्भुज और आयत कार्ड पर दबाओ। उनके नाप पढ़ो।", "સમચતુષ્કોણ અને લંબચોરસ કાર્ડ ટેપ કરો. તેમનાં માપ વાંચો."],
  tSort: ["Drag each card to the innermost ring it fits.", "हर कार्ड को सबसे अंदर वाले उस घेरे में खींचो जिसमें वह आता है।", "દરેક કાર્ડને સૌથી અંદરના તે ઘેરામાં ખેંચો જેમાં તે બેસે."],
  tSquare: ["Place the square card where it truly belongs.", "वर्ग कार्ड को वहाँ रखो जहाँ वह सच में आता है।", "ચોરસ કાર્ડ ત્યાં મૂકો જ્યાં તે ખરેખર બેસે."],
  tTurn: ["Turn the rectangle card until no side is level. Watch its measures.", "आयत कार्ड को तब तक घुमाओ जब तक कोई भुजा सीधी न रहे। नाप देखो।", "લંબચોરસ કાર્ડને એટલું ફેરવો કે કોઈ બાજુ સીધી ન રહે. માપ જુઓ."],
  tTdrop: ["Now drop the tilted rectangle in its innermost ring.", "अब झुके हुए आयत को उसके सबसे अंदर वाले घेरे में रखो।", "હવે ત્રાંસા લંબચોરસને તેના સૌથી અંદરના ઘેરામાં મૂકો."],
  tBuild: ["Move the corners. Make a figure that fits Rhombuses but not Rectangles.", "कोने खिसकाओ। ऐसी आकृति बनाओ जो समचतुर्भुज में आए, आयत में नहीं।", "ખૂણા ખસેડો. એવી આકૃતિ બનાવો જે સમચતુષ્કોણમાં આવે, લંબચોરસમાં નહીં."],
  tFinal: ["Six cards, no names. Read the measures and drop each in its innermost ring.", "छह कार्ड, कोई नाम नहीं। नाप पढ़ो और हर कार्ड को सबसे अंदर वाले घेरे में रखो।", "છ કાર્ડ, કોઈ નામ નહીં. માપ વાંચો અને દરેક કાર્ડ સૌથી અંદરના ઘેરામાં મૂકો."],
  tP1: ["The rhombus card has sides of {s} and angles of {a}° and {b}°. How many rings does it fit?", "समचतुर्भुज कार्ड की भुजाएँ {s} और कोण {a}° तथा {b}° हैं। यह कितने घेरों में आता है?", "સમચતુષ્કોણ કાર્ડની બાજુ {s} અને ખૂણા {a}° તથા {b}° છે. તે કેટલા ઘેરામાં બેસે?"],
  tP2: ["Quadrilaterals shows {q} and Parallelograms {p}. How many cards are in Quadrilaterals only?", "चतुर्भुज में {q} और समांतर चतुर्भुज में {p} हैं। सिर्फ़ चतुर्भुज में कितने कार्ड हैं?", "ચતુષ્કોણમાં {q} અને સમાંતર ચતુષ્કોણમાં {p} છે. ફક્ત ચતુષ્કોણમાં કેટલાં કાર્ડ?"],
  tP3: ["How many rings does the square card light up?", "वर्ग कार्ड कितने घेरे जगमगाता है?", "ચોરસ કાર્ડ કેટલા ઘેરા ઝળકાવે છે?"],
  tP4: ["The rectangle was turned and dropped. Which rings does it light now?", "आयत को घुमाकर रखा गया। अब वह कौन-से घेरे जगमगाता है?", "લંબચોરસને ફેરવીને મૂક્યો. હવે તે કયા ઘેરા ઝળકાવે છે?"],
  tP5: ["A parallelogram moves into Rectangles. What must it also have?", "समांतर चतुर्भुज आयत में जाता है। उसमें और क्या होना चाहिए?", "સમાંતર ચતુષ્કોણ લંબચોરસમાં જાય છે. તેમાં બીજું શું હોવું જોઈએ?"],
  tP6: ["How many of the six cards belong in Parallelograms?", "छह कार्डों में से कितने समांतर चतुर्भुज में आते हैं?", "છ કાર્ડમાંથી કેટલાં સમાંતર ચતુષ્કોણમાં આવે?"],
  /* the pill: what to do */
  sayPredict: ["Drag the square. No guess is wrong.", "वर्ग को खींचो। कोई अनुमान गलत नहीं।", "ચોરસ ખેંચો. કોઈ અંદાજ ખોટો નથી."],
  sayRead: ["Tap a card to turn it over.", "कार्ड पर दबाकर उसे पलटो।", "કાર્ડ ટેપ કરીને પલટાવો."],
  saySort: ["Drag a card onto a ring.", "कार्ड को घेरे पर खींचो।", "કાર્ડને ઘેરા પર ખેંચો."],
  saySquare: ["Where does the square really belong?", "वर्ग सच में कहाँ आता है?", "ચોરસ ખરેખર ક્યાં આવે?"],
  sayTurn: ["Press Turn a few times. Watch the rows.", "घुमाओ कई बार दबाओ। पंक्तियाँ देखो।", "ફેરવો થોડી વાર દબાવો. હરોળ જુઓ."],
  sayBuild: ["Drag a corner. The rings light as you go.", "कोना खींचो। घेरे साथ-साथ जगमगाते हैं।", "ખૂણો ખેંચો. ઘેરા સાથે સાથે ઝળહળે છે."],
  sayFinal: ["Tap a card to read it, then drop it.", "कार्ड पर दबाकर पढ़ो, फिर उसे रखो।", "કાર્ડ ટેપ કરી વાંચો, પછી મૂકો."],
  sayPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  /* the pill: what just happened */
  mLock1: ["Only the outer ring fits. Locked!", "सिर्फ़ बाहरी घेरा ठीक है। पक्का!", "ફક્ત બહારનો ઘેરો બેસે છે. પાકું!"],
  mLock: ["{n} rings light up. It fits here!", "{n} घेरे जगमगाए। यह यहाँ ठीक है!", "{n} ઘેરા ઝળહળ્યા. અહીં બરાબર છે!"],
  mLockIn: ["It fits here! Locked.", "यह यहाँ ठीक है! पक्का।", "અહીં બરાબર બેસે છે! પાકું."],
  mMore: ["True! Could it go further in?", "सही! क्या यह और अंदर जा सकता है?", "સાચું! શું તે વધુ અંદર જઈ શકે?"],
  mGuess: ["A guess to test. We will find out.", "जाँचने वाला अनुमान। हम पता करेंगे।", "ચકાસવાનો અંદાજ. આપણે જાણીશું."],
  mPlaced: ["Card placed. Drag it to move it.", "कार्ड रख दिया। हिलाने के लिए खींचो।", "કાર્ડ મૂક્યું. ખસેડવા ખેંચો."],
  mOff: ["Drop the card on a ring.", "कार्ड को किसी घेरे पर छोड़ो।", "કાર્ડને કોઈ ઘેરા પર છોડો."],
  mNoCard: ["Use the card the task asks for.", "जो कार्ड कहा है, वही लो।", "જે કાર્ડ કહ્યું છે તે જ લો."],
  mTurn: ["Turned. Check the rows.", "घुमाया। पंक्तियाँ देखो।", "ફેરવ્યું. હરોળ જુઓ."],
  mBuild: ["{n} rings light up for this figure.", "इस आकृति के लिए {n} घेरे जगमगाए।", "આ આકૃતિ માટે {n} ઘેરા ઝળહળ્યા."],
  mCross: ["Corners must not cross or fold.", "कोने आपस में न कटें, न मुड़ें।", "ખૂણા કપાય નહીં કે વળે નહીં."],
  mFailAng: ["Angle {a}°, but this ring needs 90°.", "कोण {a}° है, पर इस घेरे को 90° चाहिए।", "ખૂણો {a}° છે, પણ આ ઘેરાને 90° જોઈએ."],
  mFailSide: ["Sides {a} and {b} differ; all must match.", "भुजाएँ {a} और {b} अलग हैं; सब बराबर चाहिए।", "બાજુ {a} અને {b} જુદી છે; બધી સરખી જોઈએ."],
  mFailPar: ["Parallel pairs: {n}. This ring needs 2.", "समानांतर जोड़ियाँ: {n}। इस घेरे को 2 चाहिए।", "સમાંતર જોડ: {n}. આ ઘેરાને 2 જોઈએ."],
  mLeaveRhom: ["Sides {a}, {a}, {a}, {a}: would leave Rhombuses.", "भुजाएँ {a}, {a}, {a}, {a}: समचतुर्भुज छूटेगा।", "બાજુ {a}, {a}, {a}, {a}: સમચતુષ્કોણ છૂટશે."],
  mLeaveRect: ["All angles {a}°: would leave Rectangles.", "सब कोण {a}°: आयत छूट जाएगा।", "બધા ખૂણા {a}°: લંબચોરસ છૂટી જશે."],
  /* right / miss / answer */
  rPredict: ["Guess saved. Let us read the cards.", "अनुमान सहेजा। कार्ड पढ़ें।", "અંદાજ સાચવ્યો. ચાલો કાર્ડ વાંચીએ."],
  rRead: ["Each row decides one ring.", "हर पंक्ति एक घेरा तय करती है।", "દરેક હરોળ એક ઘેરો નક્કી કરે છે."],
  rSort: ["All five cards are in their rings!", "पाँचों कार्ड अपने घेरों में हैं!", "પાંચેય કાર્ડ પોતાના ઘેરામાં છે!"],
  rSquare: ["The square is locked in!", "वर्ग अपनी जगह पक्का हुआ!", "ચોરસ તેની જગ્યાએ પાકો થયો!"],   /* no count: pick3 asks for it next */
  rTurn: ["The measures did not change.", "नाप बिल्कुल नहीं बदले।", "માપ જરાય બદલાયા નહીં."],
  rTdrop: ["Locked in its innermost ring!", "सबसे अंदर वाले घेरे में पक्का!", "સૌથી અંદરના ઘેરામાં પાકું!"],   /* no "same": pick4 asks for it next */
  rBuild: ["A rhombus that is not a rectangle!", "समचतुर्भुज, पर आयत नहीं!", "સમચતુષ્કોણ, પણ લંબચોરસ નહીં!"],
  rFinal: ["All six cards sit in the right rings!", "छहों कार्ड सही घेरों में हैं!", "છએય કાર્ડ સાચા ઘેરામાં છે!"],
  rP1: ["Yes: it meets {n} of the 5 rings.", "हाँ: यह 5 में से {n} घेरों में आता है।", "હા: તે 5 માંથી {n} ઘેરામાં આવે છે."],
  rP2: ["{d} cards stop at the outer ring.", "{d} कार्ड बाहरी घेरे पर रुकते हैं।", "{d} કાર્ડ બહારના ઘેરે અટકે છે."],
  rP3: ["The square lights {n}; the rectangle {m}.", "वर्ग {n} घेरे जगाता है; आयत {m}।", "ચોરસ {n} ઘેરા ઝળકાવે છે; લંબચોરસ {m}."],
  rP4: ["Turning changes no measure, so no ring.", "घुमाने से नाप नहीं बदलते, घेरा भी नहीं।", "ફેરવવાથી માપ બદલાતાં નથી, ઘેરો પણ નહીં."],
  rP5: ["Right angles are the extra condition.", "समकोण वह अतिरिक्त शर्त है।", "કાટખૂણા એ વધારાની શરત છે."],
  rP6: ["{n} of the six fit Parallelograms.", "छह में से {n} समांतर चतुर्भुज में आते हैं।", "છમાંથી {n} સમાંતર ચતુષ્કોણમાં આવે છે."],
  missRows: ["Check the ticked rows again.", "टिक वाली पंक्तियाँ फिर देखो।", "ટીક વાળી હરોળ ફરી જુઓ."],
  missLook: ["Look at the rings again.", "घेरों को फिर देखो।", "ઘેરા ફરી જુઓ."],
  missFinal: ["Card {x} is not in its innermost ring.", "कार्ड {x} सबसे अंदर वाले घेरे में नहीं है।", "કાર્ડ {x} સૌથી અંદરના ઘેરામાં નથી."],
  missRect: ["Four right angles make a rectangle.", "चार समकोण से आयत बनता है।", "ચાર કાટખૂણાથી લંબચોરસ બને છે."],
  missSides: ["Sides {a} and {b} differ. Make them equal.", "भुजाएँ {a} और {b} अलग हैं। बराबर करो।", "બાજુ {a} અને {b} જુદી છે. સરખી કરો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  ansBuild: ["Here is a rhombus that is not a rectangle.", "यह रहा वह समचतुर्भुज जो आयत नहीं है।", "આ રહ્યો તે સમચતુષ્કોણ જે લંબચોરસ નથી."],
  ansFinal: ["The cards are moved to their rings.", "कार्ड उनके घेरों में रख दिए गए।", "કાર્ડ તેમના ઘેરામાં મૂકી દીધાં."],
  /* hints: orienting, strategic, specific */
  hPd1: ["Which rings could a square fit in?", "वर्ग किन घेरों में आ सकता है?", "ચોરસ કયા ઘેરામાં બેસી શકે?"],
  hPd2: ["A square has equal sides and right angles.", "वर्ग की भुजाएँ बराबर, कोण समकोण होते हैं।", "ચોરસની બાજુ સરખી અને ખૂણા કાટખૂણા હોય છે."],
  hPd3: ["Any guess is fine. We test it next.", "कोई भी अनुमान ठीक है। आगे जाँचेंगे।", "કોઈ પણ અંદાજ ચાલે. આગળ ચકાસીશું."],
  hRd1: ["Tap the rhombus card to turn it over.", "समचतुर्भुज कार्ड पर दबाकर पलटो।", "સમચતુષ્કોણ કાર્ડ ટેપ કરી પલટાવો."],
  hRd2: ["Each row belongs to one ring.", "हर पंक्ति एक घेरे की है।", "દરેક હરોળ એક ઘેરાની છે."],
  hRd3: ["A tick means the card meets that ring.", "टिक का मतलब कार्ड उस घेरे में आता है।", "ટીકનો અર્થ કાર્ડ તે ઘેરામાં આવે છે."],
  hSr1: ["Which conditions does this card meet?", "इस कार्ड की कौन-सी शर्तें पूरी हैं?", "આ કાર્ડની કઈ શરતો પૂરી છે?"],
  hSr2: ["Go to the ring that needs one more.", "उस घेरे में जाओ जिसे एक शर्त और चाहिए।", "તે ઘેરામાં જાઓ જેને એક શરત વધુ જોઈએ."],
  hSr3: ["Open the card: ticked rows name the ring.", "कार्ड खोलो: टिक से घेरा पता चलता है।", "કાર્ડ ખોલો: ટીકવાળી હરોળ ઘેરો બતાવે છે."],
  hSq1: ["Open the square card and read its rows.", "वर्ग कार्ड खोलकर उसकी पंक्तियाँ पढ़ो।", "ચોરસ કાર્ડ ખોલી તેની હરોળ વાંચો."],
  hSq2: ["Which two rings does it tick at once?", "वह एक साथ किन दो घेरों में टिक पाता है?", "તે એકસાથે કયા બે ઘેરામાં ટીક મેળવે?"],
  hSq3: ["Sides all {a}, angles all 90°: both fit.", "भुजाएँ सब {a}, कोण सब 90°: दोनों ठीक।", "બાજુ બધી {a}, ખૂણા બધા 90°: બંને બેસે."],
  hTn1: ["Press Turn. Does any row change?", "घुमाओ दबाओ। क्या कोई पंक्ति बदलती है?", "ફેરવો દબાવો. શું કોઈ હરોળ બદલાય છે?"],
  hTn2: ["Compare the rows before and after.", "घुमाने से पहले और बाद की तुलना करो।", "ફેરવતાં પહેલાં અને પછી સરખાવો."],
  hTn3: ["Sides {a}, {b} and angles {c}° stay put.", "भुजाएँ {a}, {b} और कोण {c}° वही रहते हैं।", "બાજુ {a}, {b} અને ખૂણા {c}° એમના એમ રહે."],
  hBd1: ["A rhombus has four equal sides.", "समचतुर्भुज की चारों भुजाएँ बराबर होती हैं।", "સમચતુષ્કોણની ચારેય બાજુ સરખી હોય છે."],
  hBd2: ["Slide the top two corners together.", "ऊपर के दोनों कोने साथ-साथ खिसकाओ।", "ઉપરના બંને ખૂણા સાથે સરકાવો."],
  hBd3: ["Slide C and D {k} squares to the right.", "C और D को {k} खाने दाईं ओर खिसकाओ।", "C અને D ને {k} ખાનાં જમણે સરકાવો."],
  hFn1: ["Read the measures. Ignore the letter.", "नाप पढ़ो। अक्षर को मत देखो।", "માપ વાંચો. અક્ષર ન જુઓ."],
  hFn2: ["Find the ring that needs one more.", "वह घेरा खोजो जिसे एक शर्त और चाहिए।", "એવો ઘેરો શોધો જેને એક શરત વધુ જોઈએ."],
  hFn3: ["Equal sides and right angles: the overlap.", "बराबर भुजाएँ और समकोण: बीच का भाग।", "સરખી બાજુ અને કાટખૂણા: વચ્ચેનો ભાગ."],
  hP11: ["Count the ticked rows on the card.", "कार्ड की टिक वाली पंक्तियाँ गिनो।", "કાર્ડની ટીકવાળી હરોળ ગણો."],
  hP12: ["Quadrilaterals counts as a ring too.", "चतुर्भुज भी एक घेरा गिना जाता है।", "ચતુષ્કોણ પણ એક ઘેરો ગણાય."],
  hP13: ["All four sides equal: Rhombuses ticks.", "चारों भुजाएँ बराबर: समचतुर्भुज में टिक।", "ચારેય બાજુ સરખી: સમચતુષ્કોણમાં ટીક."],
  hP21: ["Quadrilaterals counts every placed card.", "चतुर्भुज में रखे सभी कार्ड गिने जाते हैं।", "ચતુષ્કોણમાં મૂકેલાં બધાં કાર્ડ ગણાય છે."],
  hP22: ["Which cards stay outside Parallelograms?", "कौन-से कार्ड समांतर चतुर्भुज से बाहर हैं?", "કયાં કાર્ડ સમાંતર ચતુષ્કોણની બહાર છે?"],
  hP23: ["Subtract: {q} − {p} cards.", "घटाओ: {q} − {p} कार्ड।", "બાદ કરો: {q} − {p} કાર્ડ."],
  hP31: ["Count the rings the square card ticks.", "वर्ग कार्ड के टिक वाले घेरे गिनो।", "ચોરસ કાર્ડના ટીકવાળા ઘેરા ગણો."],
  hP32: ["Rectangles and Rhombuses both tick.", "आयत और समचतुर्भुज दोनों में टिक है।", "લંબચોરસ અને સમચતુષ્કોણ બંનેમાં ટીક છે."],
  hP33: ["The rectangle lights {m}; add {k} more.", "आयत {m} जगाता है; {k} और जोड़ो।", "લંબચોરસ {m} ઝળકાવે છે; {k} વધુ ઉમેરો."],
  hP41: ["Does turning change any side or angle?", "क्या घुमाने से कोई भुजा या कोण बदलता है?", "શું ફેરવવાથી કોઈ બાજુ કે ખૂણો બદલાય છે?"],
  hP42: ["Compare with the rows in the Turn step.", "घुमाओ वाले चरण की पंक्तियों से मिलाओ।", "ફેરવો પગલાંની હરોળ સાથે સરખાવો."],
  hP43: ["Same measures, so the same {n} rings.", "वही नाप, इसलिए वही {n} घेरे।", "એ જ માપ, એટલે એ જ {n} ઘેરા."],
  hP51: ["Which condition does a rectangle add?", "आयत कौन-सी शर्त जोड़ता है?", "લંબચોરસ કઈ શરત ઉમેરે છે?"],
  hP52: ["Test each choice on your rhombus.", "हर विकल्प को अपने समचतुर्भुज पर जाँचो।", "દરેક વિકલ્પ તમારા સમચતુષ્કોણ પર ચકાસો."],
  hP53: ["Your rhombus: equal sides, no 90° angle.", "बराबर भुजाएँ हैं, पर 90° कोण नहीं।", "તમારા સમચતુષ્કોણમાં સરખી બાજુ છે, 90° નહીં."],
  hP61: ["Count the cards inside Parallelograms.", "समांतर चतुर्भुज के अंदर के कार्ड गिनो।", "સમાંતર ચતુષ્કોણની અંદરનાં કાર્ડ ગણો."],
  hP62: ["Cards in inner rings count here too.", "भीतरी घेरों के कार्ड यहाँ भी गिने जाते हैं।", "અંદરના ઘેરાનાં કાર્ડ અહીં પણ ગણાય છે."],
  hP63: ["Only the trapezium and kite stay out.", "सिर्फ़ समलंब चतुर्भुज और पतंग बाहर रहते हैं।", "ફક્ત સમલંબ ચતુષ્કોણ અને પતંગ બહાર રહે છે."],
  w1: ["A card sits in every ring whose conditions it meets.", "हर कार्ड उन सब घेरों में आता है जिनकी शर्तें वह पूरी करता है।", "દરેક કાર્ડ તે બધા ઘેરામાં આવે છે જેની શરતો તે પૂરી કરે."],
  w2: ["More conditions put a ring further in.", "ज़्यादा शर्तें घेरे को और अंदर ले जाती हैं।", "વધુ શરતો ઘેરાને વધુ અંદર લઈ જાય છે."],
  w3: ["Measures decide the ring, not the name or the turn.", "घेरा नाप से तय होता है, नाम या घुमाव से नहीं।", "ઘેરો માપથી નક્કી થાય છે, નામ કે ફેરવણીથી નહીં."]
});

/* ------------------------------------------------------------ the cards: vertices in cm; the measures come from these ---- */
var QH_C72 = Math.cos(72 * D2R) * 6, QH_S72 = Math.sin(72 * D2R) * 6;
var QH_CARD = {
  square: { v: [[0, 0], [7, 0], [7, 7], [0, 7]], nm: "cSq" },
  rect: { v: [[0, 0], [11, 0], [11, 4], [0, 4]], nm: "cRect" },
  rhom: { v: [[0, 0], [6, 0], [6 + QH_C72, QH_S72], [QH_C72, QH_S72]], nm: "cRhom" },
  para: { v: [[0, 0], [8, 0], [10.5, 5 * Math.sin(60 * D2R)], [2.5, 5 * Math.sin(60 * D2R)]], nm: "cPara" },
  trap: { v: [[0, 0], [9, 0], [6, 4], [2, 4]], nm: "cTrap" },
  kite: { v: [[0, 3], [4, 0], [8, 3], [4, 9]], nm: "cKite" },
  /* the challenge round: six cards with no names, in other sizes and turned */
  ma: { v: [[0, 0], [10, 0], [10, 3], [0, 3]], lt: "A", rot: 335 },
  mb: { v: [[0, 2], [3, 0], [6, 2], [3, 7]], lt: "B", rot: 330 },
  mc: { v: [[0, 0], [5, 0], [5, 5], [0, 5]], lt: "C", rot: 20 },
  md: { v: [[0, 0], [8, 0], [5, 3], [2, 3]], lt: "D", rot: 15 },
  me: { v: [[0, 0], [4, 0], [6, 4 * Math.sin(60 * D2R)], [2, 4 * Math.sin(60 * D2R)]], lt: "E", rot: 40 },
  mf: { v: [[0, 0], [7, 0], [7 + 3 * Math.cos(45 * D2R), 3 * Math.sin(45 * D2R)], [3 * Math.cos(45 * D2R), 3 * Math.sin(45 * D2R)]], lt: "F", rot: 10 }
};
var QH_REGS = ["quad", "para", "rect", "rhom", "sq"], QH_NAME = { quad: "rQuad", para: "rPara", rect: "rRect", rhom: "rRhom", sq: "rSq" };
var QH_TURN = 35;

function qhSides(v) { return v.map(function (p, i) { return dist(p, v[(i + 1) % 4]); }); }
function qhAngles(v) {
  return v.map(function (p, i) {
    var u = subP(v[(i + 3) % 4], p), w = subP(v[(i + 1) % 4], p);
    return Math.acos(clampN(dotP(u, w) / (Math.hypot(u[0], u[1]) * Math.hypot(w[0], w[1])), -1, 1)) / D2R;
  });
}
function qhValid(v) {   /* four corners, all turning the same way: a simple convex quadrilateral */
  var s = 0, i;
  for (i = 0; i < 4; i++) {
    var a = subP(v[(i + 1) % 4], v[i]), b = subP(v[(i + 2) % 4], v[(i + 1) % 4]), c = a[0] * b[1] - a[1] * b[0];
    if (Math.abs(c) < 1e-6) return false;
    if (!s) s = c > 0 ? 1 : -1; else if ((c > 0 ? 1 : -1) !== s) return false;
  }
  return true;
}
function qhParPairs(v) {   /* how many pairs of opposite sides are parallel (within 0.5 degrees) */
  var n = 0;
  [[0, 2], [1, 3]].forEach(function (pr) {
    var a = subP(v[(pr[0] + 1) % 4], v[pr[0]]), b = subP(v[(pr[1] + 1) % 4], v[pr[1]]);
    if (Math.abs(a[0] * b[1] - a[1] * b[0]) / (Math.hypot(a[0], a[1]) * Math.hypot(b[0], b[1])) < Math.sin(0.5 * D2R)) n++;
  });
  return n;
}
function qhProps(v) {   /* the predicates: tolerance 0.5 degrees and 0.01 units */
  var ok = qhValid(v), s = qhSides(v), a = qhAngles(v), par = ok ? qhParPairs(v) : 0, para = ok && par === 2;
  var rect = para && a.every(function (x) { return Math.abs(x - 90) <= 0.5; }), rhom = para && s.every(function (x) { return Math.abs(x - s[0]) <= 0.01; });
  return { v: v, ok: ok, s: s, a: a, par: par, para: para, rect: rect, rhom: rhom, sq: rect && rhom, d: [dist(v[0], v[2]), dist(v[1], v[3])] };
}
function qhIn(p) { return p.sq ? "sq" : p.rect ? "rect" : p.rhom ? "rhom" : p.para ? "para" : "quad"; }
function qhRings(p) { var o = ["quad"]; if (p.para) o.push("para"); if (p.rect) o.push("rect"); if (p.rhom) o.push("rhom"); if (p.sq) o.push("sq"); return o; }
function qhVerts(c) { var b = QH_CARD[c.k].v; return c.rot ? b.map(function (p) { return rotP(p, c.rot); }) : b; }
function qhCard(c) { return qhProps(qhVerts(c)); }
function qhNameOf(c) { var d = QH_CARD[c.k]; return d.nm ? tr(d.nm) : tr("cardX", { x: d.lt }); }
function qhFind(k) { var i; for (i = 0; i < S.w.cards.length; i++) if (S.w.cards[i].k === k) return S.w.cards[i]; return null; }
function qhAngList(p) { return p.a.map(function (x) { return fmt(x, 0); }).join(", "); }
function qhSideList(p) { return p.s.map(function (x) { return fmt(x, 1); }).join(", "); }
/* cards placed in a ring, counted into every ring around it */
function qhCount(w, reg) {
  var n = 0;
  w.cards.forEach(function (c) {
    var a = c.at; if (a === "tray") return;
    if (reg === "quad" || (reg === "para" && a !== "quad") || (reg === "rect" && (a === "rect" || a === "sq")) || (reg === "rhom" && (a === "rhom" || a === "sq")) || (reg === "sq" && a === "sq")) n++;
  });
  return n;
}
/* why a ring refuses a card: the first failed condition, with its measured value */
function qhFail(p, reg) {
  if (reg !== "quad" && !p.para) return { m: "mFailPar", s: { n: p.par }, chip: "∥ " + p.par + " / 2" };
  if ((reg === "rect" || reg === "sq") && !p.rect) { var bad = p.a.filter(function (x) { return Math.abs(x - 90) > 0.5; })[0]; return { m: "mFailAng", s: { a: fmt(bad, 0) }, chip: fmt(bad, 0) + "° ≠ 90°" }; }
  if ((reg === "rhom" || reg === "sq") && !p.rhom) { var o = p.s.filter(function (x) { return Math.abs(x - p.s[0]) > 0.01; })[0]; return { m: "mFailSide", s: { a: fmt(p.s[0], 1), b: fmt(o, 1) }, chip: fmt(p.s[0], 1) + " ≠ " + fmt(o, 1) }; }
  if (reg === "rect" && p.rhom) return { m: "mLeaveRhom", s: { a: fmt(p.s[0], 1) }, chip: qhSideList(p) };
  return { m: "mLeaveRect", s: { a: "90" }, chip: qhAngList(p) + "°" };
}

/* ------------------------------------------------------------ the rounds ---- */
var RR = [
  { steps: ["predict", "read", "pick1"], cards: ["square", "rect", "rhom", "para", "trap", "kite"], pk: "p1", off: -1 },
  { steps: ["sort", "pick2"], cards: ["rect", "rhom", "para", "trap", "kite"], pk: "p2", off: 0 },
  { steps: ["square", "pick3"], cards: ["square"], pre: ["rect", "rhom", "para", "trap", "kite"], pk: "p3", off: -2 },
  { steps: ["turn", "tdrop", "pick4"], cards: ["rect"], pk: "p4" },
  { steps: ["build", "pick5"], fig: [[2, 7], [7, 7], [7, 3], [2, 3]], pk: "p5" },
  { steps: ["final", "pick6"], cards: ["ma", "mb", "mc", "md", "me", "mf"], pk: "p6", off: -1 }
];
var QL = null, QH_GRID = 18, QH_ROWS = 10;

/* the whole layout comes from the board size: the diagram takes every unit the tray panel does not (the panel only exists while a card is in the tray or open).
   Columns: [para-only column pc][Venn 3rx][..] inside Parallelograms, then the Quadrilaterals-only strip qw. The lobes sit rx apart, so the lens and each crescent are rx wide;
   pc and qw are wide enough for the longest card name (Parallelogram / gu Trapezium) at the 28-unit fallback. */
function qhLayout(bw, bh, panel) {
  var tw = 476, dx = 44, dy = 40, dh = bh - 80, dw = panel ? bw - 88 - tw - 24 : bw - 88, inner = dw - 28, ph = dh - 66, QMIN = 200, PMIN = 206;
  var ry = Math.floor((ph - 60 - 50) / 2), rx = Math.floor(Math.min((inner - QMIN - PMIN - 20) / 3, 1.9 * ry)), slack = Math.max(0, inner - QMIN - PMIN - 20 - 3 * rx);
  var pc = PMIN + Math.floor(slack / 2), qw = inner - (pc + 20 + 3 * rx), pr = { x: dx + 14, y: dy + 52, w: pc + 20 + 3 * rx, h: ph };
  var o = { bw: bw, bh: bh, dx: dx, dy: dy, dw: dw, dh: dh, pr: pr, panel: panel, tx: bw - 44 - tw, tw: tw, rx: rx, ry: ry, pc: pc, qw: qw };
  o.cxm = pr.x + pc + 10 + 1.5 * rx; o.cxl = o.cxm - rx / 2; o.cxr = o.cxm + rx / 2; o.cy = pr.y + 60 + ry;
  o.cw = (o.tw - 12) / 2; o.ty = dy + 46; o.ch = Math.floor((bh - 40 - o.ty - 20) / 3);
  return o;
}
function qhCell(L, i) { return { x: L.tx + (i % 2) * (L.cw + 12), y: L.ty + Math.floor(i / 2) * (L.ch + 10), w: L.cw, h: L.ch }; }
/* x of a region's centre line at height y (the crescents shift with the height, the lens and the columns do not) */
function qhRegX(L, reg, y) {
  if (reg === "rect" || reg === "rhom") { var t = clampN((y - L.cy) / L.ry, -1, 1), s = L.rx * Math.sqrt(1 - t * t); return reg === "rect" ? L.cxm - s : L.cxm + s; }
  if (reg === "sq") return L.cxm;
  if (reg === "para") return L.pr.x + L.pc / 2;
  return L.pr.x + L.pr.w + (L.dx + L.dw - 14 - L.pr.x - L.pr.w) / 2;
}
function qhRegW(L, reg) { return reg === "para" ? L.pc : reg === "quad" ? L.qw : L.rx; }   /* the width a card in this region may use */
function qhSlots(L, reg, k) {   /* k cards spread evenly down the region */
  var P = L.pr, lo, hi, o = [], i, y;
  if (reg === "rect" || reg === "rhom" || reg === "sq") { var f = reg === "sq" ? 0.3 : 0.42; lo = L.cy - f * L.ry; hi = L.cy + f * L.ry; }
  else if (reg === "para") { lo = P.y + 100; hi = P.y + P.h - 100; }
  else { lo = L.dy + 104; hi = L.dy + L.dh - 84; }
  for (i = 0; i < k; i++) { y = k === 1 ? (lo + hi) / 2 : lo + (hi - lo) * i / (k - 1); o.push([qhRegX(L, reg, y), y]); }
  o.sp = k > 1 ? (hi - lo) / (k - 1) : 999;   /* the room each card gets: a crowded region draws smaller shapes */
  return o;
}
function qhSlotOf(L, w, c) {
  var same = w.cards.filter(function (d) { return d.at === c.at && d.at !== "tray"; }).sort(function (a, b) { return a.ord - b.ord; });
  var sl = qhSlots(L, c.at, same.length), s = sl[same.indexOf(c)].slice(); s.sp = sl.sp; return s;
}
function qhRegionAt(x, y) {
  var L = QL, P = L.pr;
  function inE(cx) { var a = (x - cx) / L.rx, b = (y - L.cy) / L.ry; return a * a + b * b <= 1; }
  var l = inE(L.cxl), r = inE(L.cxr);
  if (l && r) return "sq"; if (l) return "rect"; if (r) return "rhom";
  if (x >= P.x && x <= P.x + P.w && y >= P.y && y <= P.y + P.h) return "para";
  if (x >= L.dx && x <= L.dx + L.dw && y >= L.dy && y <= L.dy + L.dh) return "quad";
  return "";
}
function qhGlow(w, id) { var p = w.pulse; if (!p) return 0; var i = p.chain.indexOf(id), dt = now() - p.t0 - i * 170; return i < 0 || dt < 0 || dt > 600 ? 0 : 1 - dt / 600; }

/* ------------------------------------------------------------ drawing ---- */
function qhShape(g, v, cx, cy, fw, fh, fill, stroke, sw, dash) {   /* a polygon fitted into a box, centred on (cx, cy) */
  var xs = v.map(function (p) { return p[0]; }), ys = v.map(function (p) { return p[1]; }), x0 = Math.min.apply(null, xs), x1 = Math.max.apply(null, xs), y0 = Math.min.apply(null, ys), y1 = Math.max.apply(null, ys);
  var s = Math.min(fw / Math.max(0.01, x1 - x0), fh / Math.max(0.01, y1 - y0)), mx = (x0 + x1) / 2, my = (y0 + y1) / 2;
  var pts = v.map(function (p) { return [cx + (p[0] - mx) * s, cy + (p[1] - my) * s]; });
  el("path", { d: pathOf(pts), fill: fill, stroke: stroke, "stroke-width": sw || 4, "stroke-linejoin": "round", "stroke-dasharray": dash || null }, g);
  return { pts: pts, s: s };
}
function qhTick(g, cx, cy, ok) {
  el("circle", { cx: cx, cy: cy, r: 17, fill: ok ? C.good : C.coral }, g);
  if (ok) tickMark(g, cx, cy + 1, 18, "#fff");
  else el("path", { d: "M" + (cx - 7) + " " + (cy - 7) + " L" + (cx + 7) + " " + (cy + 7) + " M" + (cx + 7) + " " + (cy - 7) + " L" + (cx - 7) + " " + (cy + 7), stroke: "#fff", "stroke-width": 4, "stroke-linecap": "round" }, g);
}
function qhLabel(g, s, x, y, o) { var t = txt(g, s, x, y, o); t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 6); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t; }
function qhDiagram(g, L, w, sd) {
  var P = L.pr, ids = ["qhClipL", "qhClipR"];
  [L.cxl, L.cxr].forEach(function (cx, i) { el("ellipse", { cx: cx, cy: L.cy, rx: L.rx, ry: L.ry }, el("clipPath", { id: ids[i] }, sd)); });
  el("rect", { x: L.dx, y: L.dy, width: L.dw, height: L.dh, rx: 26, fill: "#fff", stroke: "#8FB0D3", "stroke-width": 5 + 9 * qhGlow(w, "quad") }, g);
  el("rect", { x: P.x, y: P.y, width: P.w, height: P.h, rx: 22, fill: C.accentPale, stroke: C.accentLight, "stroke-width": 5 + 9 * qhGlow(w, "para") }, g);
  el("ellipse", { cx: L.cxl, cy: L.cy, rx: L.rx, ry: L.ry, fill: "#FBE3DE", stroke: C.coral, "stroke-width": 5 + 9 * qhGlow(w, "rect") }, g);
  el("ellipse", { cx: L.cxr, cy: L.cy, rx: L.rx, ry: L.ry, fill: "#E8E7FC", stroke: C.purple, "stroke-width": 5 + 9 * qhGlow(w, "rhom") }, g);
  var gs = 4 + 9 * qhGlow(w, "sq");   /* the overlap, drawn as its own region */
  el("ellipse", { cx: L.cxr, cy: L.cy, rx: L.rx, ry: L.ry, fill: C.goodPale, stroke: C.good, "stroke-width": gs, "clip-path": "url(#qhClipL)" }, g);
  el("ellipse", { cx: L.cxl, cy: L.cy, rx: L.rx, ry: L.ry, fill: "none", stroke: C.good, "stroke-width": gs, "clip-path": "url(#qhClipR)" }, g);
  txt(g, tr("rQuad") + ": " + qhCount(w, "quad"), L.dx + 28, L.dy + 38, { size: "label", fill: C.accentDark });
  txt(g, tr("rPara") + ": " + (qhHidePara() ? "?" : qhCount(w, "para")), P.x + 24, P.y + 38, { size: "label", fill: C.accentDark });
  /* Rectangles | Rhombuses under the lobes as one centred pair; Squares above the lens, joined to its top point */
  var sR = tr("rRect") + ": " + qhCount(w, "rect"), sH = tr("rRhom") + ": " + qhCount(w, "rhom"), fs = measure(sR, 32) + measure(sH, 32) + 24 > P.w - 32 ? 31 : 32;
  var wR = measure(sR, fs), wH = measure(sH, fs), x0 = clampN(L.cxm - (wR + 24 + wH) / 2, P.x + 16, P.x + P.w - 16 - wR - 24 - wH), yb = L.cy + L.ry + 38;
  txt(g, sR, x0, yb, { size: fs === 32 ? "label" : "micro", fill: C.coralDark });
  txt(g, sH, x0 + wR + 24, yb, { size: fs === 32 ? "label" : "micro", fill: "#3F3AB0" });
  var lt = L.cy - L.ry * Math.sqrt(1 - 0.25);
  el("line", { x1: L.cxm, y1: P.y + 50, x2: L.cxm, y2: lt - 4, stroke: C.good, "stroke-width": 3, "stroke-linecap": "round" }, g);
  txt(g, tr("rSq") + ": " + qhCount(w, "sq"), L.cxm, P.y + 38, { size: "label", anchor: "middle", fill: C.goodDark });
}
function qhHidePara() { return isPick(stepId()) && roundOf().pk === "p6" && !S.closed; }   /* pick6 asks for this number */
function qhOutline(g, L, reg) {   /* the ring under a card being dragged */
  var a = { fill: "none", stroke: C.purple, "stroke-width": 9, "stroke-dasharray": "3 14", "stroke-linecap": "round", "pointer-events": "none" };
  if (reg === "quad") el("rect", Object.assign({ x: L.dx, y: L.dy, width: L.dw, height: L.dh, rx: 26 }, a), g);
  else if (reg === "para") el("rect", Object.assign({ x: L.pr.x, y: L.pr.y, width: L.pr.w, height: L.pr.h, rx: 22 }, a), g);
  else if (reg === "rect") el("ellipse", Object.assign({ cx: L.cxl, cy: L.cy, rx: L.rx, ry: L.ry }, a), g);
  else if (reg === "rhom") el("ellipse", Object.assign({ cx: L.cxr, cy: L.cy, rx: L.rx, ry: L.ry }, a), g);
  else if (reg === "sq") { el("ellipse", Object.assign({ cx: L.cxr, cy: L.cy, rx: L.rx, ry: L.ry, "clip-path": "url(#qhClipL)" }, a), g); el("ellipse", Object.assign({ cx: L.cxl, cy: L.cy, rx: L.rx, ry: L.ry, "clip-path": "url(#qhClipR)" }, a), g); }
}
function qhOnRings(g, L, w) {
  w.cards.forEach(function (c) {
    if (c.at === "tray" || (w.drag && w.drag.k === c.k)) return;
    var s = qhSlotOf(L, w, c), p = qhCard(c), rw = qhRegW(L, c.at), nm = qhNameOf(c), sh = clampN(Math.round(Math.min(L.ry * 0.42, s.sp - 50)), 30, 76), top = s[1] - (sh + 44) / 2, ys = top + sh / 2, yl = top + sh + 36;
    qhShape(g, p.v, qhRegX(L, c.at, ys), ys, Math.min(sh * 2.3, rw - 28), sh, c.lock ? C.goodPale : c.guess ? "#fff" : C.warmPale, c.lock ? C.good : c.guess ? C.purple : C.warm, 4, c.guess ? "5 7" : null);
    var t = qhLabel(g, nm, qhRegX(L, c.at, yl), yl, { size: "micro", anchor: "middle", fill: C.ink });   /* a dropped card keeps its name */
    if (measure(nm, 31) > rw - 12) t.setAttribute("font-size", 28);
  });
}
function qhTray(g, L, w) {
  var n = w.cards.filter(function (c) { return c.at === "tray"; }).length, i;
  txt(g, tr("trayN", { n: n }), L.tx, L.dy + 26, { size: "label", fill: C.inkSoft, weight: REG });
  for (i = 0; i < 6; i++) {
    var cl = qhCell(L, i), c = w.cards.filter(function (d) { return d.cell === i; })[0], here = c && c.at === "tray" && !(w.drag && w.drag.k === c.k) && !(w.ret && w.ret.k === c.k && now() - w.ret.t0 < 240);
    if (!c) continue;
    if (!here) { el("rect", { x: cl.x, y: cl.y, width: cl.w, height: cl.h, rx: 18, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "6 10" }, g); continue; }
    el("rect", { x: cl.x, y: cl.y, width: cl.w, height: cl.h, rx: 18, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    qhShape(g, qhVerts(c), cl.x + cl.w / 2, cl.y + (cl.h - 36) / 2 + 8, cl.w - 70, cl.h - 74, C.accentPale, C.accent, 4);
    var nm = qhNameOf(c), t = txt(g, nm, cl.x + cl.w / 2, cl.y + cl.h - 16, { size: "micro", anchor: "middle", fill: C.ink });
    if (measure(nm, 31) > cl.w - 12) t.setAttribute("font-size", 28);
  }
}
/* the card's rows: ONE per ring (all five, outer to inner), so the ticked rows are exactly the rings it lights; then the diagonals (they decide no ring) */
function qhRows(p) {
  return QH_REGS.map(function (rg) {
    return { n: QH_NAME[rg], ok: rg === "quad" ? p.ok : p[rg], m: rg === "quad" ? tr("shQuad") : rg === "para" ? tr("shPar", { n: p.par }) : rg === "rect" ? tr("shAng", { l: qhAngList(p) }) : rg === "rhom" ? tr("shSides", { l: qhSideList(p) }) : tr("shSq") };
  }).concat([{ n: "hDiag", ok: null, m: tr("shDiag", { l: p.d.map(function (d) { return fmt(d, 1); }).join(", ") }) }]);
}
function qhSheet(g, x, y, wd, ht, c, noBack) {   /* a card turned over: its measures, grouped by the ring each one decides */
  var p = qhCard(c), pad = 16, rows = qhRows(p), hh = noBack ? 96 : 114, iw = wd - 2 * pad, tx0 = x + pad + 16, tkx = x + wd - pad - 34, y0 = y + hh;
  card(g, x, y, wd, ht, { r: 22 });
  qhShape(g, p.v, x + 70, y + 54, 96, 64, C.accentPale, C.accent, 4);
  txt(g, qhNameOf(c), x + 138, y + 66, { size: "label", fill: C.brand, maxw: wd - 138 - (noBack ? 16 : 150) });
  if (!noBack) bbtn(g, "back", "Back", x + wd - 140, y + 8, 124, 104, tr("bBack"), function () { S.w.open = null; sfx.tick(); }, { kind: "ghost", size: "label" });
  function bg(r, h) { el("rect", { x: x + pad, y: y0, width: iw, height: h, rx: 14, fill: r.ok === true ? C.goodPale : "#F6F8FB" }, g); if (r.ok !== null) qhTick(g, tkx, y0 + h / 2, r.ok); }
  if (wd >= 680) {   /* wide: every row on one line, name | measure | tick */
    var rh = Math.min(64, Math.floor((y + ht - 8 - y0) / rows.length)), nc = 0;
    rows.forEach(function (r) { nc = Math.max(nc, measure(tr(r.n), 31)); });
    rows.forEach(function (r) {
      bg(r, rh - 6);
      txt(g, tr(r.n), tx0, y0 + (rh - 6) / 2 + 11, { size: "micro", fill: C.accentDark });
      txt(g, r.m, tx0 + nc + 28, y0 + (rh - 6) / 2 + 11, { size: "micro", weight: REG, fill: C.ink, maxw: tkx - 30 - tx0 - nc - 28, sizes: ["micro"] });
      y0 += rh;
    });
    return;
  }
  /* narrow (the tray panel): the three measured rings on two lines, Quadrilaterals / Squares / Diagonals on one line; the diagonals row only when the board is tall enough */
  var room = y + ht - 8 - y0, two = 74, one = 46, gap = 4, need = 3 * (two + gap) + 2 * (one + gap), withD = room >= need + one + gap;
  rows.forEach(function (r, k) {
    if (r.ok === null && !withD) return;
    var single = k === 0 || k >= 4, h = single ? one : two, nm = tr(r.n), nw = measure(nm, 31);
    bg(r, h);
    if (single) {
      txt(g, nm, tx0, y0 + h / 2 + 11, { size: "micro", fill: C.accentDark });
      if (measure(r.m, 31, REG) <= tkx - 30 - tx0 - nw - 18) txt(g, r.m, tx0 + nw + 18, y0 + h / 2 + 11, { size: "micro", weight: REG, fill: C.ink });
    } else {
      txt(g, nm, tx0, y0 + 27, { size: "micro", fill: C.accentDark });
      txt(g, r.m, tx0, y0 + 65, { size: "micro", weight: REG, fill: C.ink, maxw: tkx - 24 - tx0, sizes: ["micro"] });
    }
    y0 += h + gap;
  });
}
function qhHandles(g, L, w) {
  w.cards.forEach(function (c) {
    if (w.drag && w.drag.k === c.k) return;
    var h = grp(g, { "data-drag": "card:" + c.k });
    if (c.at === "tray") { if (w.open) { g.removeChild(h); return; } var cl = qhCell(L, c.cell); el("rect", { x: cl.x, y: cl.y, width: cl.w, height: cl.h, rx: 18, fill: "transparent" }, h); }
    else { var s = qhSlotOf(L, w, c); el("circle", { cx: s[0], cy: s[1], r: 52, fill: "transparent" }, h); }
  });
}
function qhGhost(g, L, w) {
  var d = w.drag, c, p, ret = w.ret;
  if (d) { c = qhFind(d.k); p = qhCard(c); var sh = grp(g, { "pointer-events": "none", opacity: 0.16 }); qhShape(sh, p.v, d.x + 6, d.y + 10, 86, 76, "#1D2330", "none", 0); qhShape(grp(g, { "pointer-events": "none" }), p.v, d.x, d.y, 86, 76, "#fff", C.purple, 6); }
  else if (ret && now() - ret.t0 < 240) {
    var cl = qhCell(L, qhFind(ret.k).cell), t = ease((now() - ret.t0) / 220), q = lerpP(ret.from, [cl.x + cl.w / 2, cl.y + cl.h / 2 - 8], t);
    qhShape(grp(g, { "pointer-events": "none" }), qhCard(qhFind(ret.k)).v, q[0], q[1], 86, 76, C.accentPale, C.coral, 5);
  }
  if (w.fail && !d) {
    var f = w.fail; chip(g, clampN(f.x, L.dx + 150, L.bw - 150), clampN(f.y - 64, L.dy + 40, L.bh - 60), f.chip, { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
  }
}
function qhTurnView(g, L, w) {   /* no "fits n rings" chip: the sheet's ticked rows say it, and pick4 asks for it */
  var c = w.cards[0], p = qhCard(c), sw = 720, ax = 44, aw = L.bw - 88 - 24 - sw;
  card(g, ax, L.dy, aw, L.dh, { r: 22 });
  var fit = Math.min(aw - 250, L.dh - 200), cx = ax + aw / 2 + 50, cy = L.dy + 46 + fit / 2;
  var sh = qhShape(g, p.v, cx, cy, fit, fit, C.accentPale, C.accent, 5), q = sh.pts, mc = [cx, cy];
  q.forEach(function (pt, i) {
    var pv = q[(i + 3) % 4], nx = q[(i + 1) % 4];
    if (Math.abs(p.a[i] - 90) <= 0.5) rightAngleMark(g, pt, pv, nx, 22, C.good);
  });
  q.forEach(function (pt, i) {
    var nx = q[(i + 1) % 4], m = midP(pt, nx), u = unitP(subP(m, [(q[0][0] + q[1][0] + q[2][0] + q[3][0]) / 4, (q[0][1] + q[1][1] + q[2][1] + q[3][1]) / 4])), lp = addP(m, mulP(u, 36));
    qhLabel(g, fmt(p.s[i], 1), lp[0], lp[1] + 11, { size: "label", anchor: "middle", fill: C.accentDark });
  });
  mkIconBtn(g, "turn", "Turn the card", ax + 24, L.dy + L.dh - 104 - 14, 260, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, true, 0.95); }, tr("turnW"), function () {
    var cc = S.w.cards[0]; cc.rot = (cc.rot + QH_TURN) % 360; S.w.turns++; sfx.fold(); say(tr("mTurn"), "info");
  }, { kind: "primary", size: "prompt" });
  qhSheet(g, L.bw - 44 - sw, 28, sw, L.bh - 56, c, true);
}
function qhFigProps(w) { return qhProps(w.fig); }
function qhBuild(g, L, w, stat) {
  var u = stat ? 28 : Math.min(46, Math.floor((L.dh - 20) / QH_ROWS)), gw = QH_GRID * u, gh = QH_ROWS * u, gx = stat ? 54 : 44 + (884 - gw) / 2, gy = stat ? L.dy + (L.dh - gh) / 2 : L.dy + (L.dh - gh) / 2;
  QL.grid = { x0: gx, y0: gy, u: u, cols: QH_GRID, rows: QH_ROWS };
  var p = qhFigProps(w), px = gx + gw + 24, pw = L.bw - 44 - px, pt = w.fig.map(function (q) { return [gx + q[0] * u, gy + q[1] * u]; }), i;
  el("rect", { x: gx - 10, y: gy - 10, width: gw + 20, height: gh + 20, rx: 16, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  dotGrid(g, gx, gy, gw, gh, u, "#9AA7B8");
  el("path", { d: pathOf(pt), fill: p.ok ? "rgba(78,129,182,0.22)" : "none", stroke: p.ok ? C.accent : C.coral, "stroke-width": 6, "stroke-linejoin": "round", "stroke-dasharray": p.ok ? null : "8 10" }, g);
  if (p.ok) {
    var seen = [];
    p.s.forEach(function (s, k) {   /* equal sides carry the same number of ticks */
      var gi = -1, j; for (j = 0; j < seen.length; j++) if (Math.abs(seen[j] - s) <= 0.01) gi = j;
      if (gi < 0) { seen.push(s); gi = seen.length - 1; }
      if (p.s.filter(function (t) { return Math.abs(t - s) <= 0.01; }).length > 1) equalTicks(g, pt[k], pt[(k + 1) % 4], gi + 1, C.accentDark, 14);
    });
    pt.forEach(function (q, k) { if (Math.abs(p.a[k] - 90) <= 0.5) rightAngleMark(g, q, pt[(k + 3) % 4], pt[(k + 1) % 4], Math.min(26, u * 0.6), C.good); });
  }
  /* the rings this figure fits */
  var cen = [(pt[0][0] + pt[1][0] + pt[2][0] + pt[3][0]) / 4, (pt[0][1] + pt[1][1] + pt[2][1] + pt[3][1]) / 4], lit = p.ok ? qhRings(p) : [], ry = L.dy + 30;
  txt(g, p.ok ? tr("fitN", { n: lit.length }) : tr("mCross"), px, ry, { size: "label", fill: p.ok ? C.goodDark : C.coralDark, maxw: pw });
  QH_REGS.forEach(function (rg, k) {
    var y0 = ry + 44 + k * 40, on = lit.indexOf(rg) >= 0;
    qhTick(g, px + 18, y0 - 10, on);
    txt(g, tr(QH_NAME[rg]), px + 48, y0, { size: "micro", fill: on ? C.ink : C.inkSoft, weight: on ? BOLD : REG, maxw: pw - 52 });
  });
  if (p.ok && !stat) {
    txt(g, tr("shSides", { l: qhSideList(p) }), px, ry + 250, { size: "micro", weight: REG, fill: C.ink, maxw: pw });
    txt(g, tr("shAng", { l: qhAngList(p) }), px, ry + 290, { size: "micro", weight: REG, fill: C.ink, maxw: pw });
  }
  if (stat) {
    if (!S.closed) return;   /* "Four right angles" with a cross is pick5's answer: shown after the pick only */
    var eq = p.s.every(function (x) { return Math.abs(x - p.s[0]) <= 0.01; }), rt = p.a.every(function (x) { return Math.abs(x - 90) <= 0.5; });
    qhTick(g, px + 18, ry + 240, eq); txt(g, tr("condEq"), px + 48, ry + 250, { size: "micro", fill: C.ink, maxw: pw - 52 });
    qhTick(g, px + 18, ry + 284, rt); txt(g, tr("condRt"), px + 48, ry + 294, { size: "micro", fill: C.ink, maxw: pw - 52 });
  } else {
    bbtn(g, "reset", "Reset", px, L.bh - 30 - 104, 330, 104, tr("reset"), function () { S.w.fig = roundOf().fig.map(function (q) { return q.slice(); }); sfx.tick(); }, { kind: "ghost", size: "prompt" });
    pt.forEach(function (q, k) {   /* the corners: drawn LAST so nothing sits on top of the handle */
      var out = unitP(subP(q, cen)), lp = addP(q, mulP(out, 38)), h = grp(g, { "data-drag": "v" + k });
      qhLabel(h, "ABCD".charAt(k), lp[0], lp[1] + 11, { size: "label", anchor: "middle", fill: C.brand });
      el("circle", { cx: q[0], cy: q[1], r: 52, fill: "transparent" }, h);
      el("circle", { cx: q[0], cy: q[1], r: 15, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, h);
    });
  }
}

/* ------------------------------------------------------------ actions ---- */
function qhPlace(c, reg) { var w = S.w; c.at = reg; c.ord = ++w.n; w.pulse = null; w.fail = null; }
function qhBounce(c, x, y, text, chipTxt) {
  var w = S.w; c.at = "tray"; w.ret = { k: c.k, from: [x, y], t0: now() }; w.fail = { x: x, y: y, chip: chipTxt || "" };
  sfx.miss(); say(text, "miss"); tween(300);
}
function qhOpen(k) {
  var w = S.w; if (w.open === k) { w.open = null; sfx.tick(); return; }
  w.open = k; if (w.seen.indexOf(k) < 0) w.seen.push(k); sfx.tick();
}
function qhAllowed(k) {
  var id = stepId(), c = qhFind(k); if (!c || c.lock) return false;
  if (id === "read") return false;
  if (id === "predict") return k === "square";
  return true;
}
function qhDrop(k, x, y) {
  var w = S.w, c = qhFind(k), id = stepId(), reg = qhRegionAt(x, y), p = qhCard(c), inn = qhIn(p);
  if (!reg) { qhBounce(c, x, y, tr("mOff"), ""); return; }
  if (id === "predict") { qhPlace(c, reg); c.guess = true; w.guess = reg; sfx.pop(); say(tr("mGuess"), "info"); return; }
  if (id === "final") { qhPlace(c, reg); sfx.pop(); say(tr("mPlaced"), "info"); return; }
  if (reg === inn) {   /* the count only where no question about it follows (square -> pick3, tdrop -> pick4) */
    qhPlace(c, reg); c.lock = true; w.pulse = { t0: now(), chain: qhRings(p) }; tween(1400); sfx.ok();
    say(qhRings(p).length === 1 ? tr("mLock1") : id === "sort" ? tr("mLock", { n: qhRings(p).length }) : tr("mLockIn"), "good"); return;
  }
  if ((reg === "quad" || (reg === "para" && p.para))) { qhPlace(c, reg); sfx.pop(); say(tr("mMore"), "info"); return; }   /* true, but not the innermost ring */
  var f = qhFail(p, reg); qhBounce(c, x, y, tr(f.m, f.s), f.chip);
}
function qhAllLocked(w) { return w.cards.every(function (c) { return c.lock; }); }
function qhLockAll(w) { w.cards.forEach(function (c) { c.at = qhIn(qhCard(c)); c.lock = true; c.guess = false; c.ord = c.ord || ++w.n; }); }
function qhRhombusFig(r) { var f = r.fig, wd = f[1][0] - f[0][0], ht = f[0][1] - f[3][1], sh = Math.round(Math.sqrt(Math.max(0, wd * wd - ht * ht))); return [f[0].slice(), f[1].slice(), [f[1][0] + sh, f[2][1]], [f[0][0] + sh, f[3][1]]]; }
function qhPickData(r) {
  var w = S.w, pk = r.pk, d = null, n;
  if (pk === "p1") d = qhRings(qhCard({ k: "rhom", rot: 0 })).length;
  else if (pk === "p2") d = qhCount(w, "quad") - qhCount(w, "para");
  else if (pk === "p3") d = qhRings(qhCard({ k: "square", rot: 0 })).length;
  else if (pk === "p6") d = w.cards.filter(function (c) { return qhCard(c).para; }).length;
  if (d !== null) return { opts: [0, 1, 2].map(function (i) { return String(d + r.off + i); }), ans: String(d), d: d };
  if (pk === "p4") { n = qhRings(qhCard(w.cards[0])).length; return { opts: [tr("oOuter"), tr("oSame", { n: n }), tr("oRhomI")], ans: tr("oSame", { n: n }), d: n }; }
  return { opts: [tr("condPar"), tr("condEq"), tr("condRt")], ans: tr("condRt"), d: 0 };
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var w = { cards: [], n: 0, open: null, seen: [], drag: null, fail: null, ret: null, guess: null, turns: 0, pulse: null, fig: null, vd: null };
    (r.pre || []).forEach(function (k, i) { var c = { k: k, rot: 0, at: "tray", lock: true, ord: 0, cell: i + 1, guess: false }; c.at = qhIn(qhCard(c)); c.ord = ++w.n; w.cards.push(c); });
    (r.cards || []).forEach(function (k, i) { w.cards.push({ k: k, rot: QH_CARD[k].rot || 0, at: "tray", lock: false, ord: 0, cell: i, guess: false }); });
    if (r.fig) w.fig = r.fig.map(function (q) { return q.slice(); });
    return w;
  },
  onStep: function (r, id, w) {
    w.open = null; w.drag = null; w.fail = null; w.ret = null; w.pulse = null;
    if (id === "read") { var c = qhFind("square"); if (c) { c.at = "tray"; c.guess = false; } }
  },
  task: function (r, id, w) {
    if (isPick(id)) {
      if (r.pk === "p1") { var p = qhCard({ k: "rhom", rot: 0 }); return tr("tP1", { s: fmt(p.s[0], 0), a: fmt(p.a[0], 0), b: fmt(p.a[1], 0) }); }
      if (r.pk === "p2") return tr("tP2", { q: qhCount(w, "quad"), p: qhCount(w, "para") });
      return tr("t" + r.pk.toUpperCase());
    }
    return tr({ predict: "tPredict", read: "tRead", sort: "tSort", square: "tSquare", turn: "tTurn", tdrop: "tTdrop", build: "tBuild", final: "tFinal" }[id]);
  },
  say: function (r, id) { return isPick(id) ? tr("sayPick") : tr({ predict: "sayPredict", read: "sayRead", sort: "saySort", square: "saySquare", turn: "sayTurn", tdrop: "saySort", build: "sayBuild", final: "sayFinal" }[id]); },
  ready: function (r, id, w) {
    if (id === "predict") return !!w.guess;
    if (id === "read") return w.seen.indexOf("rhom") >= 0 && w.seen.indexOf("rect") >= 0;
    if (id === "sort" || id === "square" || id === "tdrop") return qhAllLocked(w);
    if (id === "turn") return w.turns >= 2 && w.cards[0].rot % 90 !== 0;
    if (id === "build") return true;
    if (id === "final") return w.cards.every(function (c) { return c.at !== "tray"; });
    return true;
  },
  judge: function (r, id, w) {
    if (id === "final") { var bad = w.cards.filter(function (c) { return c.at !== qhIn(qhCard(c)); })[0]; return bad ? { kind: "card", x: QH_CARD[bad.k].lt } : null; }
    if (id === "build") {
      var p = qhFigProps(w); if (!p.ok) return { kind: "cross" }; if (p.rect) return { kind: "rect" };
      if (!p.rhom) { var o = p.s.filter(function (x) { return Math.abs(x - p.s[0]) > 0.01; })[0]; return { kind: "sides", a: fmt(p.s[0], 1), b: fmt(o, 1) }; }
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "build") w.fig = qhRhombusFig(r);
    else if (id === "final" || id === "sort" || id === "square" || id === "tdrop") qhLockAll(w);
  },
  pick: function (r) { var d = qhPickData(r); return { opts: d.opts, ans: d.ans }; },
  truth: function (r) { return isPick(stepId()) ? qhPickData(r).ans : ""; },
  msg: function (r, id, kind, j) {
    var w = S.w, d;
    if (isPick(id)) {
      if (kind === "ans") return tr("ansPick");
      if (kind === "miss") return tr(r.pk === "p1" ? "missRows" : "missLook");
      d = qhPickData(r);
      if (r.pk === "p1") return tr("rP1", { n: d.d });
      if (r.pk === "p2") return tr("rP2", { d: d.d });
      if (r.pk === "p3") return tr("rP3", { n: d.d, m: qhRings(qhCard({ k: "rect", rot: 0 })).length });
      if (r.pk === "p6") return tr("rP6", { n: d.d });
      return tr("rP" + r.pk.charAt(1), { n: d.d });
    }
    if (id === "build") {
      if (kind === "right") return tr("rBuild"); if (kind === "ans") return tr("ansBuild");
      return j.kind === "cross" ? tr("mCross") : j.kind === "rect" ? tr("missRect") : tr("missSides", { a: j.a, b: j.b });
    }
    if (id === "final") return kind === "right" ? tr("rFinal") : kind === "ans" ? tr("ansFinal") : tr("missFinal", { x: j.x });
    if (id === "square") return tr("rSquare");
    return tr({ predict: "rPredict", read: "rRead", sort: "rSort", turn: "rTurn", tdrop: "rTdrop" }[id]);
  },
  hints: function (r, id, w) {
    var h = function (a) { return a.map(function (k) { return tr(k.k || k, k.s); }); }, sq = qhCard({ k: "square", rot: 0 }), rc = qhCard(w.cards[0] || { k: "rect", rot: 0 }), d;
    if (id === "predict") return h(["hPd1", "hPd2", "hPd3"]);
    if (id === "read") return h(["hRd1", "hRd2", "hRd3"]);
    if (id === "sort" || id === "tdrop") return h(["hSr1", "hSr2", "hSr3"]);
    if (id === "square") return h(["hSq1", "hSq2", { k: "hSq3", s: { a: fmt(sq.s[0], 0) } }]);
    if (id === "turn") return h(["hTn1", "hTn2", { k: "hTn3", s: { a: fmt(rc.s[0], 0), b: fmt(rc.s[1], 0), c: fmt(rc.a[0], 0) } }]);
    if (id === "build") { var f = r.fig; return h(["hBd1", "hBd2", { k: "hBd3", s: { k: qhRhombusFig(r)[2][0] - f[2][0] } }]); }
    if (id === "final") return h(["hFn1", "hFn2", "hFn3"]);
    d = qhPickData(r);
    if (r.pk === "p2") return h(["hP21", "hP22", { k: "hP23", s: { q: qhCount(w, "quad"), p: qhCount(w, "para") } }]);
    if (r.pk === "p3") return h(["hP31", "hP32", { k: "hP33", s: { m: qhRings(qhCard({ k: "rect", rot: 0 })).length, k: d.d - qhRings(qhCard({ k: "rect", rot: 0 })).length } }]);
    if (r.pk === "p4") return h(["hP41", "hP42", { k: "hP43", s: { n: d.d } }]);
    return h([r.pk.replace("p", "hP") + "1", r.pk.replace("p", "hP") + "2", r.pk.replace("p", "hP") + "3"]);
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3")]; },
  snap: function (r, w, id) {
    return { step: id, counts: { quad: qhCount(w, "quad"), para: qhHidePara() ? null : qhCount(w, "para"), rect: qhCount(w, "rect"), rhom: qhCount(w, "rhom"), sq: qhCount(w, "sq") },
      cards: w.cards.map(function (c) { return { card: c.k, ring: c.at, locked: c.lock, rotation: c.rot }; }), figure: w.fig, opened: w.open };
  },
  solve: function (r, id, w) {
    if (id === "predict") { var c = qhFind("square"); qhPlace(c, "sq"); c.guess = true; w.guess = "sq"; }
    else if (id === "read") { w.seen = ["rhom", "rect"]; }
    else if (id === "turn") { w.turns = 3; w.cards[0].rot = QH_TURN * 3; }
    else if (id === "build") w.fig = qhRhombusFig(r);
    else if (id === "sort" || id === "square" || id === "tdrop" || id === "final") qhLockAll(w);
  },
  wrong: function (r, id, w) {
    if (id === "build") w.fig = r.fig.map(function (q) { return q.slice(); });
    else if (id === "final") w.cards.forEach(function (c) { c.at = "quad"; c.ord = ++w.n; });
    else if (id === "sort" || id === "square" || id === "tdrop") { var c = w.cards[w.cards.length - 1]; c.lock = false; c.at = "para"; }
    else if (id === "turn") { w.turns = 0; }
    else if (id === "read") { w.seen = []; }
  },
  /* the maths, re-derived: every card at every turn ticks exactly as many sheet rows as the rings it lights, and those match the plan
     (rhombus 3, rectangle 3, square 5, trapezium and kite 1); every pick's answer is computed from a sorted board and is one of its options */
  selfcheck: function () {
    var bad = [], plan = { square: 5, rect: 3, rhom: 3, para: 2, trap: 1, kite: 1, ma: 3, mb: 1, mc: 5, md: 1, me: 3, mf: 2 }, keep = S.w, a;
    Object.keys(QH_CARD).forEach(function (k) {
      for (a = 0; a < 360; a += 5) {
        var p = qhCard({ k: k, rot: a }), ticks = qhRows(p).filter(function (r) { return r.ok === true; }).length, rings = qhRings(p);
        if (ticks !== rings.length) bad.push(k + " @" + a + ": " + ticks + " ticked rows but " + rings.length + " rings");
        if (rings.length !== plan[k]) bad.push(k + " @" + a + ": lights " + rings.length + ", plan says " + plan[k]);
        if (rings.indexOf(qhIn(p)) < 0) bad.push(k + ": innermost ring " + qhIn(p) + " is not one it lights");
      }
    });
    var want = { p1: "3", p2: "2", p3: "5", p6: "4" };
    RR.forEach(function (r, i) {
      var w = ENG.reset(r); if (w.cards.length) qhLockAll(w); S.w = w;
      var d = qhPickData(r), o = d.opts;
      if (o.indexOf(d.ans) < 0) bad.push("round " + (i + 1) + ": answer " + d.ans + " is not an option");
      if (o.some(function (x, j) { return o.indexOf(x) !== j; })) bad.push("round " + (i + 1) + ": repeated option");
      if (want[r.pk] && d.ans !== want[r.pk]) bad.push("round " + (i + 1) + ": answer " + d.ans + ", plan says " + want[r.pk]);
      if (r.pk === "p1" && String(qhRows(qhCard({ k: "rhom", rot: 0 })).filter(function (x) { return x.ok === true; }).length) !== d.ans) bad.push("round 1: ticked rows on the rhombus card differ from the answer");
    });
    S.w = keep;
    return bad;
  },
  secrets: function (r, id) { if (!isPick(id)) return []; var o = [qhPickData(r).ans]; if (r.pk === "p5") o.push(tr("condRt")); return o; },
  introArt: function (g, x, y, w, h) { el("rect", { x: x + w / 2 - 150, y: y + h / 2 - 90, width: 300, height: 180, rx: 24, fill: C.accentPale, stroke: C.accent, "stroke-width": 6 }, g); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), k;
    if (id === "build") {
      if (kind === "down" && /^v\d$/.test(name)) w.vd = +name.charAt(1);
      else if (kind === "move" && w.vd !== null) {
        var gr = QL.grid, gx = clampN(Math.round((x - gr.x0) / gr.u), 0, gr.cols), gy = clampN(Math.round((y - gr.y0) / gr.u), 0, gr.rows);
        if (!w.fig.some(function (q, i) { return i !== w.vd && q[0] === gx && q[1] === gy; })) w.fig[w.vd] = [gx, gy];
      } else if ((kind === "up" || kind === "cancel") && w.vd !== null) {
        w.vd = null; var p = qhFigProps(w); sfx.tick(); say(p.ok ? tr("mBuild", { n: qhRings(p).length }) : tr("mCross"), p.ok ? "info" : "miss");
      }
      return;
    }
    if (!w.cards || id === "turn" || isPick(id)) return;
    if (kind === "down" && name.indexOf("card:") === 0) {
      k = name.slice(5); w.fail = null;
      if (qhAllowed(k)) w.drag = { k: k, x: x, y: y }; else w.drag = { k: k, x: x, y: y, tapOnly: true };
    } else if (kind === "move" && w.drag && !w.drag.tapOnly) { w.drag.x = x; w.drag.y = y; }
    else if (kind === "up" && w.drag) {
      var d = w.drag; w.drag = null;
      if (!moved) qhOpen(d.k);
      else if (!d.tapOnly) qhDrop(d.k, x, y);
      else if (id !== "read") softMiss(tr("mNoCard"));
    } else if (kind === "cancel") w.drag = null;
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), id = stepId(), w = S.w, pick = isPick(id), L;
    var panel = !pick && !!w.cards && (!!w.open || w.cards.some(function (c) { return c.at === "tray"; }));   /* the tray panel only while it holds something */
    QL = L = qhLayout(bw, bh, panel); qhTickRet(w);
    if (id === "build" || (pick && r.pk === "p5")) { qhBuild(grp(g, { "data-fig": 1 }), L, w, pick); return; }
    if (id === "turn") { qhTurnView(grp(g, { "data-fig": 1 }), L, w); return; }
    if (pick && r.pk === "p1") { qhSheet(grp(g, { "data-fig": 1 }), 44, 28, bw - 88, bh - 56, { k: "rhom", rot: 0 }, true); return; }
    var fg = grp(g, { "data-fig": 1 });
    qhDiagram(fg, L, w, sd);
    if (!pick) { if (w.open) qhSheet(g, L.tx, 28, L.tw, bh - 56, qhFind(w.open), false); else if (panel) qhTray(g, L, w); }
    qhOnRings(fg, L, w);
    if (w.drag && !w.drag.tapOnly) qhOutline(g, L, qhRegionAt(w.drag.x, w.drag.y));
    qhGhost(g, L, w);
    if (!pick && !S.closed) qhHandles(g, L, w);
  },
  geo: function () {
    var L = QL, w = S.w, o = { tray: {}, rings: {}, cy: L.cy, grid: L.grid || null, fig: w.fig, open: w.open };
    (w.cards || []).forEach(function (c) { if (c.at === "tray" && c.cell >= 0) { var cl = qhCell(L, c.cell); o.tray[c.k] = [cl.x + cl.w / 2, cl.y + cl.h / 2]; } else if (c.at !== "tray") o.rings[c.k] = qhSlotOf(L, w, c); });
    o.reg = {}; QH_REGS.forEach(function (rg) { o.reg[rg] = qhSlots(L, rg, 1)[0]; });
    return o;
  },
  pillKeys: {
    sayPredict: 0, sayRead: 0, saySort: 0, saySquare: 0, sayTurn: 0, sayBuild: 0, sayFinal: 0, sayPick: 0,
    mLock: { n: 5 }, mLockIn: 0, mLock1: 0, mMore: 0, mGuess: 0, mPlaced: 0, mOff: 0, mNoCard: 0, mTurn: 0, mBuild: { n: 3 }, mCross: 0, mFailAng: { a: 72 }, mFailSide: { a: 11, b: 4 }, mFailPar: { n: 1 },
    mLeaveRhom: { a: 7 }, mLeaveRect: { a: 90 }, rPredict: 0, rRead: 0, rSort: 0, rSquare: 0, rTurn: 0, rTdrop: 0, rBuild: 0, rFinal: 0, rP1: { n: 3 }, rP2: { d: 2 },
    rP3: { n: 5, m: 3 }, rP4: 0, rP5: 0, rP6: { n: 4 }, missRows: 0, missLook: 0, missFinal: { x: "C" }, missRect: 0, missSides: { a: 5.2, b: 3.4 }, ansPick: 0, ansBuild: 0, ansFinal: 0,
    hPd1: 0, hPd2: 0, hPd3: 0, hRd1: 0, hRd2: 0, hRd3: 0, hSr1: 0, hSr2: 0, hSr3: 0, hSq1: 0, hSq2: 0, hSq3: { a: 7 }, hTn1: 0, hTn2: 0, hTn3: { a: 11, b: 4, c: 90 },
    hBd1: 0, hBd2: 0, hBd3: { k: 3 }, hFn1: 0, hFn2: 0, hFn3: 0, hP11: 0, hP12: 0, hP13: 0, hP21: 0, hP22: 0, hP23: { q: 5, p: 3 }, hP31: 0, hP32: 0, hP33: { m: 3, k: 2 },
    hP41: 0, hP42: 0, hP43: { n: 3 }, hP51: 0, hP52: 0, hP53: 0, hP61: 0, hP62: 0, hP63: 0
  }
};
function qhTickRet(w) { if (w.ret && now() - w.ret.t0 >= 240) w.ret = null; }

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "quad_hierarchy_sorter" });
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
