// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch8_viral_newtools/class6_ch8_side_and_diagonal_builder.html ("Side and Diagonal Builder", M3.S32.T32.C119.2D1; the HTML's own id was class6_ch8_side_and_diagonal_builder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S32.T32.C119.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Side and Diagonal Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Side and Diagonal Builder"></svg>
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
/* Side and Diagonal Builder · M3.S32.T32.C119.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 8 Playing with Constructions.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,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","pap_sheet":"data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAACwEwCdASoAAQABPmEwlkikIyIhICgAgAwJaW7haaEb8/oAT2Ae+ly09LfvUPFrJ6K7kFQLJdrxcnIe+2TkPhEHJdrxcnH8gQUIuTkPfWbBdpQ+oQWS5ZEM4QXaVArSEQCIUWPoPfbHEMiIoM8nIb0ToKSelLstEyw9dtL1ku14k+cSce/NubL63KcD2IgsESt9J20p6BVdy2UZCt6Qq3WXIIC8muvAAP7+KPXQQRMQdLOZAJ48AAOUCjfvH/Gl6BLQ9GsYAAA=","ruler_tex":"data:image/webp;base64,UklGRrQBAABXRUJQVlA4IKgBAACwFgCdASoAAQABPmEwlkikIqIhICgAgAwJaW7dXyTzVADF6wBbmjfkco09JOrnkdbqVZsxan1flUueOCii032ynJodLAR3vfomuloOLiwEFXV419p5tWKfutoilgGDHiTkf9yGu7za8XKBHFvIJzJ6Jv09soG4JtOdtwunv+mPerc2vK9QXvKJIfA99tpWovxTbJyHvUo8hOWsXLKIFkpdRKZIaEVQjqrrJ8u0w6MrWLYUXYDe73T6OQSVXZcgAP70trGbS/4uTDvFn/7m5r5rqOXSfVejDt1e8lwH8mRU+NAlmyKH20s+QHPVE6l7APUhqtOtRmZBqV6+jQoE4VpqiMF0a3TGBzIQYdmJetdFeBDDawtFSgnEiX6yNpPjLMEgt95BGBU7mwKRFDSqQETfpRmUZiDrB19A723bbctD7dyVbgHUZgd9TrtIiIlCFF7C47jVwPYDnvjZl6YAApj3BXD0uHVlH9PaeubT/1K/uScYRKIg0mIcjk4JFW8Km5GKIX4PizQO9Nef2h+l2JmjYwVvKyZ6pqYpmUUiR/nuHceBQEOxQAAA"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S32.T32.C119.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function A(fn) { return function (e) { if (S.screen !== "walk" || S.closed || S.guide) return; R.lastAct = now(); fn(e); invalidate(); }; }   /* an action on the board */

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
function choose(v) { if (S.closed || !isPick(stepId())) return; S.chosen = v; sfx.tick(); R.lastAct = now(); invalidate(); }
function hintLines() { return ENG.hints(roundOf(), stepId(), S.w); }
function askHint(auto) {
  if (S.screen !== "walk" || S.closed || S.guide) return;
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
  R.lastAct = now(); ENG.pointer("down", xy[0], xy[1], PG.name, false); invalidate();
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
    el("rect", { x: cx - 33, y: 822, width: 66, height: 66, fill: "transparent" }, dg);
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
var SAVE_KEY = "ch8:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 8 tools)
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
// TITLE: Side and Diagonal Builder
// KEY: side_and_diagonal_builder
// PICS: hero_sidediag,pap_sheet,ruler_tex

/* NCERT Ganita Prakash Grade 6 ch 8, section 8.5 (pp. 205-210): a rectangle from ONE side and its DIAGONAL.
   Learning object: PROBLEM SOLVING THROUGH CONSTRUCTION. The child works out WHERE the missing vertex B is:
   B is on the 90 degree line through C (it is a corner of the rectangle) AND B is DB from D (the diagonal), so it is on the arc
   centred on D. The only point on both is where they cross. Geometry is in cm (D = origin, x right, y up): C = (s, 0), B = (s, h), A = (0, h), h = sqrt(d*d - s*s). */
Object.assign(STR, {
  title: ["Side and Diagonal Builder", "भुजा और विकर्ण से आयत", "બાજુ અને વિકર્ણથી લંબચોરસ"],
  blurb: ["Build a rectangle from one side and its diagonal.", "एक भुजा और उसके विकर्ण से आयत बनाओ।", "એક બાજુ અને તેના વિકર્ણથી લંબચોરસ બનાવો."],
  finishTitle: ["Rectangles built from a side and a diagonal", "भुजा और विकर्ण से बने आयत", "બાજુ અને વિકર્ણથી બનેલા લંબચોરસ"],
  given: ["CD = {s} cm · DB = {d} cm", "CD = {s} सेमी · DB = {d} सेमी", "CD = {s} સેમી · DB = {d} સેમી"],
  tBase: ["Set the side to {s} cm. Draw the base CD.", "भुजा {s} सेमी रखो। आधार CD बनाओ।", "બાજુ {s} સેમી રાખો. આધાર CD દોરો."],
  tPerp: ["Make a line at C that is 90° to CD.", "C पर CD से 90° की रेखा बनाओ।", "C પર CD થી 90° ની રેખા બનાવો."],
  tBuild: ["Draw CD = {s} cm. Then a 90° line at C.", "CD = {s} सेमी बनाओ। फिर C पर 90° की रेखा।", "CD = {s} સેમી દોરો. પછી C પર 90° ની રેખા."],
  tArc: ["The diagonal DB is {d} cm. Draw the arc that finds B.", "विकर्ण DB = {d} सेमी है। B खोजने वाला चाप बनाओ।", "વિકર્ણ DB = {d} સેમી છે. B શોધતો ચાપ દોરો."],
  tFind: ["Tap the point B. Stay within 0.5 cm.", "बिंदु B दबाओ। 0.5 सेमी के भीतर रहो।", "બિંદુ B ટેપ કરો. 0.5 સેમીની અંદર રહો."],
  tComplete: ["Tap the fourth corner A. Stay within 0.5 cm.", "चौथा कोना A दबाओ। 0.5 सेमी के भीतर रहो।", "ચોથો ખૂણો A ટેપ કરો. 0.5 સેમીની અંદર રહો."],
  tArcG: ["Rectangle Architect: CD = {s} cm, DB = {d} cm. Draw the arc.", "आयत वास्तुकार: CD = {s} सेमी, DB = {d} सेमी। चाप बनाओ।", "લંબચોરસ આર્કિટેક્ટ: CD = {s} સેમી, DB = {d} સેમી. ચાપ દોરો."],
  tFindG: ["Rectangle Architect: find the missing vertex B.", "आयत वास्तुकार: लुप्त शीर्ष B खोजो।", "લંબચોરસ આર્કિટેક્ટ: ખૂટતું શિરોબિંદુ B શોધો."],
  tCompleteG: ["Rectangle Architect: place the last vertex A, within 0.5 cm.", "आयत वास्तुकार: अंतिम शीर्ष A रखो, 0.5 सेमी के भीतर।", "લંબચોરસ આર્કિટેક્ટ: છેલ્લું શિરોબિંદુ A મૂકો, 0.5 સેમીની અંદર."],
  pPerp: ["Why must B lie on the 90° line through C?", "B को C वाली 90° रेखा पर क्यों होना चाहिए?", "B એ C વાળી 90° રેખા પર કેમ હોવો જોઈએ?"],
  pDist: ["What does the {d} cm diagonal tell us about DB?", "{d} सेमी का विकर्ण DB के बारे में क्या बताता है?", "{d} સેમીનો વિકર્ણ DB વિશે શું કહે છે?"],
  pCentre: ["Why do we draw the arc with D as the centre?", "चाप का केंद्र D क्यों लेते हैं?", "ચાપનું કેન્દ્ર D કેમ લઈએ છીએ?"],
  pBoth: ["Which point is on BOTH the 90° line and the arc?", "कौन-सा बिंदु 90° रेखा और चाप दोनों पर है?", "કયું બિંદુ 90° રેખા અને ચાપ બંને પર છે?"],
  oAng90: ["Angle C is 90°", "कोण C = 90°", "ખૂણો C = 90°"], oSameCD: ["BC equals CD", "BC = CD", "BC = CD"], oDiagBC: ["BC is a diagonal", "BC विकर्ण है", "BC વિકર્ણ છે"],
  oDB: ["DB = {n} cm", "DB = {n} सेमी", "DB = {n} સેમી"], oBC: ["BC = {n} cm", "BC = {n} सेमी", "BC = {n} સેમી"],
  oFromD: ["B is {n} cm from D", "B, D से {n} सेमी दूर", "B, D થી {n} સેમી દૂર"], oFromC: ["B is {n} cm from C", "B, C से {n} सेमी दूर", "B, C થી {n} સેમી દૂર"],
  oPt: ["Point {p}", "बिंदु {p}", "બિંદુ {p}"],
  sayBase: ["Set {s} cm with + and −, then Draw CD.", "+ और − से {s} सेमी रखो, फिर CD बनाओ।", "+ અને − થી {s} સેમી રાખો, પછી CD દોરો."],
  sayPerp: ["Drag the line to turn it. B lies on it.", "रेखा खींचकर घुमाओ। B इसी पर है।", "રેખા ખેંચીને ફેરવો. B એના પર છે."],
  sayArc: ["Tap D or C for the needle. Set {d} cm.", "सुई के लिए D या C दबाओ। {d} सेमी रखो।", "સોય માટે D કે C ટેપ કરો. {d} સેમી રાખો."],
  sayFind: ["Tap where the arc meets the line.", "जहाँ चाप रेखा से मिले, वहाँ दबाओ।", "જ્યાં ચાપ રેખાને મળે ત્યાં ટેપ કરો."],
  sayComplete: ["Tap corner A. The 90° buttons help.", "कोना A दबाओ। 90° बटन मदद करते हैं।", "ખૂણો A ટેપ કરો. 90° બટન મદદ કરે છે."],
  sayPick: ["Look at the picture. Pick an answer.", "आकृति देखो। उत्तर चुनो।", "આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  rBase: ["CD is {s} cm. The base is drawn!", "CD {s} सेमी है। आधार बन गया!", "CD {s} સેમી છે. આધાર બન્યો!"],
  rPerp: ["A 90° line at C. B is on it!", "C पर 90° की रेखा। B इसी पर है!", "C પર 90° ની રેખા. B એના પર છે!"],
  rBuild: ["Base and 90° line are ready!", "आधार और 90° रेखा तैयार हैं!", "આધાર અને 90° રેખા તૈયાર છે!"],
  rArc: ["Every point of this arc is {d} cm from D.", "इस चाप का हर बिंदु D से {d} सेमी दूर है।", "આ ચાપનું દરેક બિંદુ D થી {d} સેમી દૂર છે."],
  rFind: ["B is on the line AND on the arc!", "B रेखा पर भी है और चाप पर भी!", "B રેખા પર પણ છે અને ચાપ પર પણ!"],
  rComplete: ["A rectangle! Both diagonals are {d} cm.", "आयत बन गया! दोनों विकर्ण {d} सेमी हैं।", "લંબચોરસ બન્યો! બંને વિકર્ણ {d} સેમી છે."],
  rPPerp: ["Yes! BC is a side, so angle C is 90°.", "हाँ! BC भुजा है, इसलिए कोण C = 90°।", "હા! BC બાજુ છે, તેથી ખૂણો C = 90°."],
  rPDist: ["Yes! DB is exactly {d} cm.", "हाँ! DB ठीक {d} सेमी है।", "હા! DB બરાબર {d} સેમી છે."],
  rPCentre: ["Yes! B is {d} cm from D: D is the centre.", "हाँ! B, D से {d} सेमी दूर: केंद्र D।", "હા! B, D થી {d} સેમી દૂર: કેન્દ્ર D."],
  rPBoth: ["Yes! It is on the line and the arc: B.", "हाँ! वह रेखा और चाप दोनों पर है: B।", "હા! તે રેખા અને ચાપ બંને પર છે: B."],
  mBase: ["CD is {a} cm. It should be {s} cm.", "CD {a} सेमी है। {s} सेमी चाहिए।", "CD {a} સેમી છે. {s} સેમી જોઈએ."],
  mPerp: ["The line makes {a}° with CD. Need 90°.", "रेखा CD से {a}° बनाती है। 90° चाहिए।", "રેખા CD સાથે {a}° બનાવે છે. 90° જોઈએ."],
  mArcC: ["Arc from C, {r} cm. DB starts at D.", "C से {r} सेमी का चाप। DB, D से शुरू।", "C થી {r} સેમીનો ચાપ. DB, D થી શરૂ."],
  mArcR: ["Arc from D is {r} cm. DB is {d} cm.", "D से चाप {r} सेमी का है। DB {d} सेमी है।", "D થી ચાપ {r} સેમીનો છે. DB {d} સેમી છે."],
  mFindArc: ["That point is {a} cm from D, not {d}.", "यह बिंदु D से {a} सेमी है, {d} नहीं।", "આ બિંદુ D થી {a} સેમી છે, {d} નહીં."],
  mFindLine: ["That point is {b} cm off the 90° line.", "यह बिंदु 90° रेखा से {b} सेमी दूर है।", "આ બિંદુ 90° રેખાથી {b} સેમી દૂર છે."],
  mFindBoth: ["Not on the line and not on the arc.", "न रेखा पर, न चाप पर।", "ન રેખા પર, ન ચાપ પર."],
  mComplete: ["That point is {a} cm from corner A.", "यह बिंदु कोने A से {a} सेमी दूर है।", "આ બિંદુ ખૂણા A થી {a} સેમી દૂર છે."],
  mPick: ["Look at the picture again.", "आकृति को फिर देखो।", "આકૃતિ ફરી જુઓ."],
  aBase: ["Here is CD = {s} cm.", "यह रहा CD = {s} सेमी।", "આ રહ્યો CD = {s} સેમી."],
  aPerp: ["Here is the 90° line at C.", "यह रही C पर 90° की रेखा।", "આ રહી C પર 90° ની રેખા."],
  aBuild: ["Here are CD = {s} cm and the 90° line.", "यह रहा CD = {s} सेमी और 90° रेखा।", "આ રહ્યો CD = {s} સેમી અને 90° રેખા."],
  aArc: ["Here is the arc: centre D, {d} cm.", "यह रहा चाप: केंद्र D, {d} सेमी।", "આ રહ્યો ચાપ: કેન્દ્ર D, {d} સેમી."],
  aFind: ["B is where the arc meets the line.", "B वहाँ है जहाँ चाप रेखा से मिलता है।", "B ત્યાં છે જ્યાં ચાપ રેખાને મળે છે."],
  aComplete: ["Here is corner A. The rectangle is done.", "यह रहा कोना A। आयत पूरा हुआ।", "આ રહ્યો ખૂણો A. લંબચોરસ પૂરો થયો."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  sCentre: ["Tap D or C first, for the needle.", "पहले सुई के लिए D या C दबाओ।", "પહેલાં સોય માટે D કે C ટેપ કરો."],
  sTurn: ["Wait for the pencil to finish.", "पेंसिल को पूरा घूमने दो।", "પેન્સિલને પૂરું ફરવા દો."],
  sAbove: ["Tap above the base line.", "आधार रेखा के ऊपर दबाओ।", "આધાર રેખાની ઉપર ટેપ કરો."],
  mShort: ["The arc never meets the line.", "चाप रेखा से कभी नहीं मिलता।", "ચાપ રેખાને ક્યારેય મળતો નથી."],
  mArcDone: ["Arc drawn: centre {c}, {r} cm.", "चाप बना: केंद्र {c}, {r} सेमी।", "ચાપ બન્યો: કેન્દ્ર {c}, {r} સેમી."],
  mCentre: ["Needle on {c}. Now set the opening.", "सुई {c} पर है। अब फैलाव रखो।", "સોય {c} પર છે. હવે ફેલાવો રાખો."],
  hB1: ["Look at the ruler. Where should C be?", "पटरी देखो। C कहाँ होना चाहिए?", "પટ્ટી જુઓ. C ક્યાં હોવો જોઈએ?"],
  hB2: ["Each + or − moves C by 1 cm.", "हर + या − से C 1 सेमी खिसकता है।", "દરેક + કે − થી C 1 સેમી ખસે છે."],
  hB3: ["Make the ruler show {s}, then Draw CD.", "पटरी पर {s} दिखाओ, फिर CD बनाओ।", "પટ્ટી પર {s} બતાવો, પછી CD દોરો."],
  hP1: ["A 90° line makes a square corner at C.", "90° की रेखा C पर चौकोर कोना बनाती है।", "90° ની રેખા C પર ચોરસ ખૂણો બનાવે છે."],
  hP2: ["Watch the angle number. Aim for 90°.", "कोण की संख्या देखो। 90° लाओ।", "ખૂણાનો આંકડો જુઓ. 90° લાવો."],
  hP3: ["Point the line straight up from C.", "रेखा को C से सीधा ऊपर करो।", "રેખાને C થી સીધી ઉપર કરો."],
  hA1: ["B is DB away from which point?", "B किस बिंदु से DB दूर है?", "B કયા બિંદુથી DB દૂર છે?"],
  hA2: ["The diagonal DB starts at D.", "विकर्ण DB, D से शुरू होता है।", "વિકર્ણ DB, D થી શરૂ થાય છે."],
  hA3: ["Needle on D, opening {d} cm, then Swing.", "सुई D पर, फैलाव {d} सेमी, फिर घुमाओ।", "સોય D પર, ફેલાવો {d} સેમી, પછી ફેરવો."],
  hF1: ["B is on the 90° line and on the arc.", "B 90° रेखा पर और चाप पर है।", "B 90° રેખા પર અને ચાપ પર છે."],
  hF2: ["Slide your point. Watch both numbers.", "अपना बिंदु सरकाओ। दोनों संख्याएँ देखो।", "તમારું બિંદુ સરકાવો. બંને આંકડા જુઓ."],
  hF3: ["Aim for {d} cm from D, 0 from the line.", "D से {d} सेमी और रेखा से 0 लाओ।", "D થી {d} સેમી અને રેખાથી 0 લાવો."],
  hC1: ["A joins D and B at right angles.", "A, D और B से समकोण पर जुड़ता है।", "A, D અને B સાથે કાટખૂણે જોડાય છે."],
  hC2: ["Try the buttons: 90° at D, 90° at B.", "बटन दबाओ: D पर 90°, B पर 90°।", "બટન દબાવો: D પર 90°, B પર 90°."],
  hC3: ["A is where those two lines cross.", "A वहाँ है जहाँ वे दो रेखाएँ मिलती हैं।", "A ત્યાં છે જ્યાં તે બે રેખાઓ મળે છે."],
  hQ1: ["Think about a corner of a rectangle.", "आयत के किसी कोने के बारे में सोचो।", "લંબચોરસના કોઈ ખૂણા વિશે વિચારો."],
  hQ2: ["BC and CD are two sides meeting at C.", "BC और CD, C पर मिलने वाली भुजाएँ हैं।", "BC અને CD, C પર મળતી બાજુઓ છે."],
  hQ3: ["How big is the angle between two sides?", "दो भुजाओं के बीच का कोण कितना है?", "બે બાજુઓ વચ્ચેનો ખૂણો કેટલો છે?"],
  hD1: ["A diagonal joins opposite corners.", "विकर्ण सामने के कोनों को जोड़ता है।", "વિકર્ણ સામસામેના ખૂણા જોડે છે."],
  hD2: ["Which two corners does DB join?", "DB कौन-से दो कोने जोड़ता है?", "DB કયા બે ખૂણા જોડે છે?"],
  hD3: ["The diagonal's length is the distance DB.", "विकर्ण की लंबाई ही दूरी DB है।", "વિકર્ણની લંબાઈ એ જ અંતર DB છે."],
  hE1: ["The arc has all points one distance away.", "चाप के सब बिंदु एक-सी दूरी पर हैं।", "ચાપનાં બધાં બિંદુ સરખા અંતરે છે."],
  hE2: ["Which corner is DB measured from?", "DB किस कोने से मापा जाता है?", "DB કયા ખૂણાથી મપાય છે?"],
  hE3: ["DB is {d} cm, so measure from D.", "DB {d} सेमी है, इसलिए D से मापो।", "DB {d} સેમી છે, તેથી D થી માપો."],
  hG1: ["B must be on the line AND on the arc.", "B रेखा और चाप दोनों पर होना चाहिए।", "B રેખા અને ચાપ બંને પર હોવો જોઈએ."],
  hG2: ["Which dot touches both curves?", "कौन-सा बिंदु दोनों पर है?", "કયું બિંદુ બંને પર છે?"],
  hG3: ["Look where the line and the arc cross.", "देखो रेखा और चाप कहाँ मिलते हैं।", "રેખા અને ચાપ ક્યાં મળે છે તે જુઓ."],
  w1: ["B is on the 90° line through C, because angle C = 90°.", "B, C वाली 90° रेखा पर है, क्योंकि कोण C = 90° है।", "B, C વાળી 90° રેખા પર છે, કારણ કે ખૂણો C = 90° છે."],
  w2: ["DB = {d} cm, so B is {d} cm from D: it is on the arc centred at D.", "DB = {d} सेमी है, इसलिए B, D से {d} सेमी दूर है: वह D केंद्र वाले चाप पर है।", "DB = {d} સેમી છે, તેથી B, D થી {d} સેમી દૂર છે: તે D કેન્દ્રવાળા ચાપ પર છે."],
  w3: ["Only the crossing point is on both, so that is B.", "दोनों पर सिर्फ़ कटान बिंदु है, वही B है।", "બંને પર ફક્ત છેદબિંદુ છે, એ જ B છે."],
  lblSide: ["Side CD", "भुजा CD", "બાજુ CD"], lblOpen: ["Compass opening", "परकार का फैलाव", "પરિકરનો ફેલાવો"],
  drawCD: ["Draw CD", "CD बनाओ", "CD દોરો"], redoCD: ["Redo CD", "CD फिर से", "CD ફરી"], swing: ["Swing", "घुमाओ", "ફેરવો"],
  angC: ["Angle at C", "C पर कोण", "C પર ખૂણો"], fromD: ["From D", "D से दूरी", "D થી અંતર"], fromLine: ["From the line", "रेखा से दूरी", "રેખાથી અંતર"],
  at90D: ["90° at D", "D पर 90°", "D પર 90°"], at90B: ["90° at B", "B पर 90°", "B પર 90°"],
  needle: ["Needle: {c}", "सुई: {c}", "સોય: {c}"], verify: ["DB = AC = {d} cm", "DB = AC = {d} सेमी", "DB = AC = {d} સેમી"]
});

var RR = [
  { s: 5, d: 7, steps: ["base", "perp", "pickPerp"], pre: [], len0: 3, rot: { pickPerp: 1 } },
  { s: 5, d: 7, steps: ["pickDist", "arc", "find"], pre: ["base", "perp"], rot: { pickDist: 2 } },
  { s: 5, d: 7, steps: ["complete", "pickCentre", "pickBoth"], pre: ["base", "perp", "arc", "B"], rot: { pickCentre: 0, pickBoth: 2 } },
  { s: 4, d: 8, steps: ["build", "arc", "find"], pre: [], len0: 6 },
  { s: 3, d: 7, steps: ["build", "arc", "find"], pre: [], len0: 5 },
  { s: 8, d: 10, steps: ["arc", "find", "complete"], pre: ["base", "perp"], game: true }
];
var BOTHL = { x: "Q", arc: "R", line: "P" }, SW_MS = 1500, TOL = 0.5, GG = { D: [0, 0], C: [0, 0], B: [0, 0], A: [0, 0], k: 40, hh: 5, hx: 0, hy: 0 };
function hhOf(r) { return Math.sqrt(r.d * r.d - r.s * r.s); }
function bp(x, y) { return [GG.D[0] + x * GG.k, GG.D[1] - y * GG.k]; }       /* cm (x right, y up, D = origin) -> board */
function cmOf(p) { return [(p[0] - GG.D[0]) / GG.k, (GG.D[1] - p[1]) / GG.k]; }
function lenOf(w, r) { return w.base ? w.base.len : r.s; }
function angC(w) { return Math.abs(angDiff(w.pa, 180)); }                      /* the angle at C between CD (pointing left) and the line */
function isOkArc(r, a) { return a.c === "D" && a.r === r.d; }
function arcAng(c, rc, s) {   /* the stretch of the circle drawn: about 4 cm of arc, centred where it crosses the vertical through C (if it does) */
  var dx = c === "D" ? s : 0, ac = rc > dx + 1e-6 ? Math.atan2(-Math.sqrt(rc * rc - dx * dx), dx) / D2R : -40;
  var hs = clampN(2.2 / rc / D2R, 12, 40), a0 = ac - hs, a1 = ac + hs;
  if (a1 > -4) { a0 -= a1 + 4; a1 = -4; }
  return [a0, a1];
}
function haloT(g, s, x, y, anchor, fill) {
  var t = txt(g, s, x, y, { size: "micro", anchor: anchor || "middle", fill: fill || C.ink });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}
function readCard(g, x, y, w, h, label, value, good) {
  el("rect", { x: x, y: y, width: w, height: h, rx: 26, fill: good ? C.goodPale : "#fff", stroke: good ? C.good : C.hair, "stroke-width": 3 }, g);
  txt(g, label, x + w / 2, y + 38, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: w - 24 });
  txt(g, value, x + w / 2, y + 86, { size: "prompt", anchor: "middle", fill: good ? C.goodDark : C.ink, maxw: w - 24, sizes: ["prompt", "label", "micro"] });
}
function setAim(w, x, y) {
  var a = angOf(GG.C, [x, y]);
  if (a > -8) a = a <= 90 ? -8 : -172; else if (a < -172) a = -172;
  if (Math.abs(a + 90) <= 4) a = -90;      /* a stated tolerance: within 4 degrees of straight up counts as 90 */
  w.pa = a; w.aimed = true;
}
function setLen(d) { var w = S.w; w.len = clampN(w.len + d, 1, 9); sfx.tick(); }
function drawBase() { var w = S.w; w.base = { len: w.len }; sfx.pop(); w.aimed = false; w.pa = -50; if (stepId() === "build") say(tr("sayPerp")); }
function setOpen(d) { var w = S.w; if (w.sw) { softMiss(tr("sTurn")); return; } w.open = clampN(w.open + d, 1, 11); sfx.tick(); }
function startSwing() {
  var w = S.w; if (w.sw) return;
  if (!w.centre) { softMiss(tr("sCentre")); return; }
  w.sw = { t0: now(), c: w.centre, r: w.open }; tween(SW_MS + 60); sfx.fold();
}
function tickSwing(w, r) {
  if (!w.sw) return; var p = (now() - w.sw.t0) / SW_MS; if (p < 1) return;
  var a = { c: w.sw.c, r: w.sw.r }; w.sw = null;
  if (!w.arcs.some(function (q) { return q.c === a.c && q.r === a.r; })) w.arcs.push(a);
  if (w.arcs.length > 6) w.arcs.shift();
  if (a.c === "D" && a.r <= r.s + 1e-9) { sfx.miss(); say(tr("mShort"), "miss"); }
  else { sfx.pop(); say(tr("mArcDone", { c: a.c, r: fmt(a.r) }), "info"); }
  R.lastAct = now();
}
function tapNear(x, y) {   /* the needle: the nearer of D and C, if the tap is within about a finger of it */
  var w = S.w, best = null, bd = 95;
  [["D", GG.D], ["C", GG.C]].forEach(function (c) { var d = dist([x, y], c[1]); if (d < bd) { bd = d; best = c[0]; } });
  if (best) { w.centre = best; sfx.tick(); say(tr("mCentre", { c: best }), "info"); }
}
function placeT(kind, x, y) {
  var w = S.w, t = cmOf([x, y]);
  if (t[1] < 0.15) { if (kind === "down") softMiss(tr("sAbove")); return; }
  w.T = [t[0], t[1]]; if (kind === "down") sfx.tick();
}
function pickList(r, id) {   /* [correct, wrong, wrong] then rotated so the right answer is not always first */
  var a, ws;
  if (id === "pickPerp") { a = tr("oAng90"); ws = [tr("oSameCD"), tr("oDiagBC")]; }
  else if (id === "pickDist") { a = tr("oDB", { n: fmt(r.d) }); ws = [tr("oDB", { n: fmt(r.s) }), tr("oDB", { n: fmt(r.s + r.d) })]; }
  else if (id === "pickCentre") { a = tr("oFromD", { n: fmt(r.d) }); ws = [tr("oFromC", { n: fmt(r.d) }), tr("oFromD", { n: fmt(r.s) })]; }
  else { a = tr("oPt", { p: BOTHL.x }); ws = [tr("oPt", { p: BOTHL.arc }), tr("oPt", { p: BOTHL.line })]; }   /* neutral letters: the answer is the point, not a letter that matches the vertex name */
  var base = [a, ws[0], ws[1]], k = (r.rot && r.rot[id]) || 0, out = [0, 0, 0];
  base.forEach(function (o, i) { out[(i + k) % 3] = o; });
  return { opts: out, ans: a };
}
function stepTask(r, id, w) {
  var g = r.game;
  if (id === "base") return tr("tBase", { s: r.s });
  if (id === "perp") return tr("tPerp");
  if (id === "build") return tr("tBuild", { s: r.s });
  if (id === "arc") return g ? tr("tArcG", { s: r.s, d: r.d }) : tr("tArc", { d: r.d });
  if (id === "find") return g ? tr("tFindG") : tr("tFind");
  if (id === "complete") return g ? tr("tCompleteG") : tr("tComplete");
  if (id === "pickPerp") return tr("pPerp");
  if (id === "pickDist") return tr("pDist", { d: r.d });
  if (id === "pickCentre") return tr("pCentre");
  return tr("pBoth");
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var has = function (k) { return r.pre.indexOf(k) >= 0; };
    return { len: r.len0 || 3, base: has("base") ? { len: r.s } : null, pa: has("perp") ? -90 : -50, aimed: has("perp"), sq: false,
      open: 4, centre: null, arcs: has("arc") ? [{ c: "D", r: r.d }] : [], sw: null, T: null, B: has("B"), A: false, lines: { d: false, b: false } };
  },
  task: stepTask,
  say: function (r, id, w) {
    if (id === "base" || (id === "build" && !w.base)) return tr("sayBase", { s: r.s });
    if (id === "perp" || id === "build") return tr("sayPerp");
    if (id === "arc") return tr("sayArc", { d: r.d });
    if (id === "find") return tr("sayFind");
    if (id === "complete") return tr("sayComplete");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "base") return !!w.base;
    if (id === "perp") return !!w.base && w.aimed;
    if (id === "build") return !!w.base && w.aimed;
    if (id === "arc") return !w.sw && w.arcs.length > 0;
    if (id === "find" || id === "complete") return !!w.T;
    return true;
  },
  judge: function (r, id, w) {
    if (id === "base" || id === "build") { if (w.base.len !== r.s) return { kind: "base", a: w.base.len }; if (id === "base") return null; }
    if (id === "perp" || id === "build") return w.pa === -90 ? null : { kind: "perp", a: fmt(angC(w), 0) };
    if (id === "arc") { var a = w.arcs[w.arcs.length - 1]; return isOkArc(r, a) ? null : a.c !== "D" ? { kind: "c", r: a.r } : { kind: "r", r: a.r }; }
    if (id === "find") {
      var t = w.T, dD = Math.hypot(t[0], t[1]), off = Math.abs(t[0] - r.s), okD = Math.abs(dD - r.d) <= TOL, okL = off <= TOL;
      if (okD && okL) { w.B = true; return null; }
      return { kind: okD ? "line" : okL ? "arc" : "both", a: fmt(dD, 1), b: fmt(off, 1) };
    }
    if (id === "complete") { var e = Math.hypot(w.T[0], w.T[1] - hhOf(r)); if (e <= TOL) { w.A = true; return null; } return { kind: "a", a: fmt(e, 1) }; }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "base" || id === "build") { w.base = { len: r.s }; w.len = r.s; }
    if (id === "perp" || id === "build") { w.pa = -90; w.aimed = true; }
    if (id === "arc") { w.arcs = [{ c: "D", r: r.d }]; w.centre = "D"; w.open = r.d; w.sw = null; }
    if (id === "find") { w.B = true; w.T = null; }
    if (id === "complete") { w.A = true; w.T = null; }
  },
  onStep: function (r, id, w) {
    w.T = null; w.sq = false;
    if (id !== "arc") w.arcs = w.arcs.filter(function (a) { return isOkArc(r, a); });   /* the wrong tries are wiped once the right arc stands */
  },
  onHint: function (r, id, w, rung) { if ((id === "perp" || id === "build") && w.base && rung === 2) w.sq = true; },
  pick: function (r, id) { return pickList(r, id); },
  truth: function (r) { return "DB = " + fmt(r.d) + " cm, BC = " + fmt(hhOf(r), 1) + " cm"; },
  msg: function (r, id, kind, j) {
    var pk = isPick(id);
    if (kind === "right") {
      if (pk) return tr(id === "pickPerp" ? "rPPerp" : id === "pickDist" ? "rPDist" : id === "pickCentre" ? "rPCentre" : "rPBoth", { d: fmt(r.d) });
      return tr(id === "base" ? "rBase" : id === "perp" ? "rPerp" : id === "build" ? "rBuild" : id === "arc" ? "rArc" : id === "find" ? "rFind" : "rComplete", { s: fmt(r.s), d: fmt(r.d) });
    }
    if (kind === "ans") {
      if (pk) return tr("aPick");
      return tr(id === "base" ? "aBase" : id === "perp" ? "aPerp" : id === "build" ? "aBuild" : id === "arc" ? "aArc" : id === "find" ? "aFind" : "aComplete", { s: fmt(r.s), d: fmt(r.d) });
    }
    if (pk) return tr("mPick");
    if (j.kind === "base") return tr("mBase", { a: fmt(j.a), s: fmt(r.s) });
    if (j.kind === "perp") return tr("mPerp", { a: j.a });
    if (j.kind === "c") return tr("mArcC", { r: fmt(j.r) });
    if (j.kind === "r") return tr("mArcR", { r: fmt(j.r), d: fmt(r.d) });
    if (j.kind === "arc") return tr("mFindArc", { a: j.a, d: fmt(r.d) });
    if (j.kind === "line") return tr("mFindLine", { b: j.b });
    if (j.kind === "both") return tr("mFindBoth");
    return tr("mComplete", { a: j.a });
  },
  hints: function (r, id, w) {
    if (id === "build") id = w.base ? "perp" : "base";
    var d = { d: fmt(r.d), s: fmt(r.s) };
    if (id === "base") return [tr("hB1"), tr("hB2"), tr("hB3", d)];
    if (id === "perp") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "arc") return [tr("hA1"), tr("hA2"), tr("hA3", d)];
    if (id === "find") return [tr("hF1"), tr("hF2"), tr("hF3", d)];
    if (id === "complete") return [tr("hC1"), tr("hC2"), tr("hC3")];
    if (id === "pickPerp") return [tr("hQ1"), tr("hQ2"), tr("hQ3")];
    if (id === "pickDist") return [tr("hD1"), tr("hD2"), tr("hD3")];
    if (id === "pickCentre") return [tr("hE1"), tr("hE2"), tr("hE3", d)];
    return [tr("hG1"), tr("hG2"), tr("hG3")];
  },
  working: function (r) { return [tr("w1"), tr("w2", { d: fmt(r.d) }), tr("w3")]; },
  snap: function (r, w, id) {
    return { sideCm: r.s, diagonalCm: r.d, baseCm: w.base ? w.base.len : null, lineAngleDeg: w.base && w.aimed ? Math.round(angC(w)) : null, needleOn: w.centre,
      openingCm: w.open, arcsDrawn: w.arcs.map(function (a) { return a.c + ":" + a.r; }), foundB: !!w.B && (S.closed || id !== "find"), cornerA: !!w.A };
  },
  solve: function (r, id, w) {
    if (id === "base" || id === "build" || id === "perp") { if (!w.base) w.base = { len: r.s }; w.len = r.s; }
    if (id === "base") w.base = { len: r.s };
    if (id === "build") w.base = { len: r.s };
    if (id === "perp" || id === "build") { w.pa = -90; w.aimed = true; }
    if (id === "arc") { w.arcs = [{ c: "D", r: r.d }]; w.centre = "D"; w.open = r.d; w.sw = null; }
    if (id === "find") w.T = [r.s, hhOf(r)];
    if (id === "complete") w.T = [0, hhOf(r)];
  },
  wrong: function (r, id, w) {
    if (id === "base" || id === "build") { w.base = { len: r.s + 1 }; w.len = r.s + 1; w.aimed = true; }
    if (id === "perp") { w.pa = -60; w.aimed = true; }
    if (id === "arc") { w.arcs = [{ c: "C", r: r.d }]; w.centre = "C"; w.open = r.d; w.sw = null; }
    if (id === "find") w.T = [r.s * 0.55, hhOf(r) * 0.6];
    if (id === "complete") w.T = [r.s * 0.4, hhOf(r) * 0.5];
  },
  introArt: function (g, x, y, w, h) {
    var a = [x + w / 2 - 170, y + 90], b = [x + w / 2 + 170, y + 90], c = [x + w / 2 + 170, y + h - 60], d = [x + w / 2 - 170, y + h - 60];
    el("path", { d: pathOf([a, b, c, d]), fill: C.goodPale, stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g);
    gline(g, d, b, C.purple, 5, "10 10"); pointDot(g, d, "D", { dx: -40, dy: -14 }); pointDot(g, c, "C"); pointDot(g, b, "B");
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if ((id === "perp" || id === "build") && w.base) { if (kind === "down" || kind === "move") setAim(w, x, y); return; }
    if (id === "arc") { if (kind === "up" && !moved && name === "" && !w.sw) tapNear(x, y); return; }
    if (id === "find" || id === "complete") { if (kind === "down" || kind === "move") placeT(kind, x, y); }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), hh = hhOf(r), i;
    tickSwing(w, r);
    var px = bw - 370, sx = 44, sy = 68, sw = (pick ? bw - 40 : px - 30) - sx, sh = bh - sy - 28;
    var k = clampN(Math.min((sh - 136) / hh, (sw - 160) / (r.d + 0.4), 56), 22, 56);
    GG.k = k; GG.hh = hh; GG.D = [sx + 90, sy + sh - 92];
    var D = GG.D, len = lenOf(w, r), Cp = bp(len, 0), B = bp(r.s, hh), A = bp(0, hh); GG.C = Cp; GG.B = B; GG.A = A;
    var aim = (id === "perp" || id === "build") && !!w.base, inArc = id === "arc", both = id === "pickBoth";
    var showRuler = id === "base" || id === "build" || id === "perp" || inArc;
    var dir = polar([0, 0], 1, w.pa), perpOn = !!w.base && id !== "base", isPerp = w.pa === -90;
    /* ---- the paper ---- */
    paperSheet(g, sx, sy, sw, sh);
    var cp = el("clipPath", { id: "pclip" }, sd); el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 12 }, cp);
    var fg = grp(g, { "clip-path": "url(#pclip)" });
    /* the ruler lies on the baseline; its zero is on the needle when the compass stands on Cp */
    var org = inArc && w.centre === "C" ? Cp[0] : D[0];
    if (showRuler) rulerDraw(fg, { x: org, y: D[1], ang: 0, cm: Math.max(3, Math.min(11, Math.floor((sx + sw - 16 - org) / k))), k: k, w: 70, op: 0.9, numSize: 28 });
    /* the finished rectangle underneath the lines */
    var rectOn = w.A && !both;
    if (rectOn) el("path", { d: pathOf([D, Cp, B, A]), fill: C.goodPale, "fill-opacity": 0.75, stroke: "none" }, fg);
    /* the clue lines of the 'complete' step */
    if (id === "complete" || rectOn) {
      if (w.lines.d && !w.A) gline(fg, D, bp(0, hh + 2.5), C.accentLight, 5, "12 10");
      if (w.lines.b && !w.A) gline(fg, B, bp(-0.8, hh), C.accentLight, 5, "12 10");
    }
    /* the 90 degree line through Cp */
    if (perpOn) {
      var tip = [Cp[0] + dir[0] * 12 * k, Cp[1] + dir[1] * 12 * k];
      gline(fg, Cp, tip, isPerp ? C.purple : C.warm, 7, isPerp ? null : "14 10");
      if (isPerp || id === "pickPerp") rightAngleMark(fg, Cp, D, [Cp[0], Cp[1] - 100], 30, C.good);
    }
    /* the base CD (or the preview of where Cp would be) */
    if (w.base) gline(fg, D, Cp, "#2B2F3A", 9);
    else if (id === "base" || id === "build") {
      var pc = bp(w.len, 0); gline(fg, [pc[0], pc[1] - 8], [pc[0], pc[1] - 70], C.purple, 4, "3 9");
      el("circle", { cx: pc[0], cy: pc[1], r: 13, fill: "#fff", "fill-opacity": 0.7, stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "5 6" }, fg);
    }
    /* the arcs already drawn, then the one being swung */
    w.arcs.forEach(function (a) {
      var P0 = a.c === "D" ? D : Cp, an = arcAng(a.c, a.r, r.s);
      el("path", { d: arcXY(P0, a.r * k, an[0], an[1]), fill: "none", stroke: C.coral, "stroke-width": 7, "stroke-linecap": "round" }, fg);
    });
    var swPose = null;
    if (w.sw) {
      var P1 = w.sw.c === "D" ? D : Cp, an2 = arcAng(w.sw.c, w.sw.r, r.s), p = clampN((now() - w.sw.t0) / SW_MS, 0, 1), cur;
      if (p < 0.3) cur = an2[0] * ease(p / 0.3); else { cur = an2[0] + (an2[1] - an2[0]) * ease((p - 0.3) / 0.7); el("path", { d: arcXY(P1, w.sw.r * k, an2[0], Math.max(an2[0] + 0.01, cur)), fill: "none", stroke: C.coral, "stroke-width": 7, "stroke-linecap": "round" }, fg); }
      swPose = { P: P1, Q: polar(P1, w.sw.r * k, cur), rk: w.sw.r * k };
    }
    /* the diagonal DB, the side BC, and the rectangle's marks */
    if (w.B && !both) {
      gline(fg, D, B, C.accentDark, 5, "12 9");
      if (!rectOn) {
      var mid = lerpP(D, B, 0.5), nv = unitP([B[1] - D[1], -(B[0] - D[0])]);   /* the normal that points up and to the left of the diagonal */
      haloT(fg, cmS(r.d), mid[0] + nv[0] * 52, mid[1] + nv[1] * 52 + 11, "middle", C.accentDark); }
    }
    if (rectOn) {
      gline(fg, A, B, "#2B2F3A", 9); gline(fg, D, A, "#2B2F3A", 9); gline(fg, Cp, B, "#2B2F3A", 9);
      gline(fg, A, Cp, C.accentDark, 5, "12 9");
      equalTicks(fg, D, Cp, 1); equalTicks(fg, A, B, 1); equalTicks(fg, Cp, B, 2); equalTicks(fg, D, A, 2);
      rightAngleMark(fg, D, Cp, A, 26, C.good); rightAngleMark(fg, B, A, Cp, 26, C.good); rightAngleMark(fg, A, D, B, 26, C.good);
    }
    /* the candidate dots of the 'which point is on both' question */
    if (both) {
      var an3 = arcAng("D", r.d, r.s), M = polar(D, r.d * k, an3[0] + (an3[1] - an3[0]) * 0.9), N = bp(r.s, hh * 0.5);
      pointDot(fg, M, BOTHL.arc, { r: 13, fill: C.coral }); pointDot(fg, N, BOTHL.line, { r: 13, fill: C.purple }); pointDot(fg, B, S.closed ? BOTHL.x + " = B" : BOTHL.x, { r: 13, fill: S.closed ? C.good : C.accentDark });
    }
    /* the ghost 'B somewhere on the line' of the diagonal question */
    if (id === "pickDist") {
      var gh = bp(r.s, hh * 0.9); gline(fg, D, gh, C.accentDark, 5, "12 9");
      var gm = lerpP(D, gh, 0.5); haloT(fg, "DB", gm[0] - 40, gm[1] - 14, "middle", C.accentDark); pointDot(fg, gh, "B ?", { r: 13, fill: C.warm, ink: C.warmDark });
    }
    /* the child's tapped point: its two distances are the whole lesson */
    if (w.T && ((id === "find" && !w.B) || (id === "complete" && !w.A))) {
      var tp = bp(w.T[0], w.T[1]);
      if (id === "find") gline(fg, D, tp, C.purple, 4, "2 9");
      pointDot(fg, tp, id === "complete" ? "A ?" : "", { r: 13, fill: C.coral });
    }
    if (w.B && !both) el("circle", { cx: B[0], cy: B[1], r: 30, fill: "none", stroke: C.good, "stroke-width": 4 }, fg);
    if (rectOn || (w.B && !both)) pointDot(fg, B, "B", { r: 14, fill: C.good });
    if (rectOn) pointDot(fg, A, "A", { r: 13, fill: C.good, dx: -20, anchor: "end" });
    if (w.B && !both) haloT(fg, fmt(hh, 1) + " " + tr("cm"), Cp[0] + 46, (Cp[1] + B[1]) / 2 + 11, "start", C.ink);
    if (!showRuler && w.base) haloT(fg, cmS(len), (D[0] + Cp[0]) / 2, D[1] + 46, "middle", C.ink);
    if (id === "pickPerp") haloT(fg, "90°", Cp[0] - 62, Cp[1] - 42, "middle", C.goodDark);
    pointDot(fg, D, "D", { dx: -44, dy: -16 });
    if (w.base) pointDot(fg, Cp, "C");
    /* the compass: needle on the centre, pencil on the arc being swung; at rest the pencil sits on the baseline so its opening reads off the ruler */
    if (inArc) {
      var pose = swPose, last = w.arcs[w.arcs.length - 1];
      if (!pose && w.centre && !(last && last.c === w.centre && last.r === w.open)) { var Pc = w.centre === "D" ? D : Cp; pose = { P: Pc, Q: polar(Pc, w.open * k, 0), rk: w.open * k }; }
      if (pose) compassDraw(grp(fg, { opacity: 0.62 }), pose.P, pose.Q, { leg: Math.max(pose.rk * 1.05, 230), view: 0.35 });
      if (!w.centre && !w.sw) { gline(fg, [D[0], D[1] + 9], [D[0] + w.open * k, D[1] + 9], C.purple, 7); el("circle", { cx: D[0] + w.open * k, cy: D[1] + 9, r: 10, fill: C.purple }, fg); }
      if (w.centre) el("circle", { cx: (w.centre === "D" ? D : Cp)[0], cy: (w.centre === "D" ? D : Cp)[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, fg);
    }
    if (aim && w.sq) setSquareDraw(fg, Cp, { size: 3.4 * k, ang: 0, op: 0.55 });
    /* top strip: what is given, then what the child has set */
    var gt = tr("given", { s: fmt(r.s), d: fmt(r.d) }), gw = measure(gt, T.micro) + 34;
    chip(g, sx + 12 + gw / 2, 40, gt, { size: "micro" });
    if (inArc) txt(g, tr("needle", { c: w.centre || "–" }), sx + sw - 12, 50, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft, maxw: sw - gw - 60 });
    else if (w.A) txt(g, tr("verify", { d: fmt(r.d) }), sx + sw - 12, 50, { size: "micro", anchor: "end", weight: REG, fill: C.goodDark, maxw: sw - gw - 60 });
    /* the control panel */
    if (!pick) {
      var off = S.closed;
      if (id === "base" || (id === "build" && !w.base)) {
        txt(g, tr("lblSide"), px, 54, { size: "micro", weight: REG, fill: C.inkSoft });
        stepper(g, "len", px, 70, 330, 104, cmS(w.len), function () { setLen(-1); }, function () { setLen(1); }, { off: off, minusOff: w.len <= 1, plusOff: w.len >= 9 });
        bbtn(g, "drawbase", "Draw the base", px, 196, 330, 104, tr("drawCD"), drawBase, { kind: "primary", size: "prompt", disabled: off });
        bbtn(g, "reset", "Reset", px, 312, 330, 104, tr("reset"), function () { w.base = null; w.aimed = false; w.pa = -50; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || !w.base });
      } else if (aim) {
        readCard(g, px, 70, 330, 104, tr("angC"), fmt(angC(w), 0) + "°", isPerp);
        bbtn(g, "reset", "Reset", px, 196, 330, 104, tr("reset"), function () { w.pa = -50; w.aimed = false; w.sq = false; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || !w.aimed });
        if (id === "build") bbtn(g, "redo", "Redo CD", px, 312, 330, 104, tr("redoCD"), function () { w.base = null; w.aimed = false; w.pa = -50; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off });
      } else if (inArc) {
        txt(g, tr("lblOpen"), px, 54, { size: "micro", weight: REG, fill: C.inkSoft });
        stepper(g, "open", px, 70, 330, 104, cmS(w.open), function () { setOpen(-1); }, function () { setOpen(1); }, { off: off || !!w.sw, minusOff: w.open <= 1, plusOff: w.open >= 11 });
        mkIconBtn(g, "swing", "Swing the pencil", px, 196, 330, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, true, 0.95); }, tr("swing"), startSwing, { kind: "primary", size: "prompt", disabled: off || !!w.sw });
        bbtn(g, "reset", "Reset", px, 312, 330, 104, tr("reset"), function () { w.arcs = []; w.centre = null; w.sw = null; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || (!w.arcs.length && !w.centre) });
      } else if (id === "find") {
        var tD = w.T ? Math.hypot(w.T[0], w.T[1]) : 0, tL = w.T ? Math.abs(w.T[0] - r.s) : 0;
        readCard(g, px, 70, 330, 104, tr("fromD"), w.T ? cmS(tD) : "–", !!w.T && Math.abs(tD - r.d) <= TOL);
        readCard(g, px, 196, 330, 104, tr("fromLine"), w.T ? cmS(tL) : "–", !!w.T && tL <= TOL);
        bbtn(g, "reset", "Reset", px, 312, 330, 104, tr("reset"), function () { w.T = null; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || !w.T });
      } else if (id === "complete") {
        bbtn(g, "lnD", "90 degrees at D", px, 70, 330, 104, tr("at90D"), function () { w.lines.d = !w.lines.d; sfx.tick(); }, { kind: "ghost", selected: w.lines.d, size: "prompt", disabled: off });
        bbtn(g, "lnB", "90 degrees at B", px, 196, 330, 104, tr("at90B"), function () { w.lines.b = !w.lines.b; sfx.tick(); }, { kind: "ghost", selected: w.lines.b, size: "prompt", disabled: off });
        bbtn(g, "reset", "Reset", px, 312, 330, 104, tr("reset"), function () { w.T = null; w.lines = { d: false, b: false }; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: off || (!w.T && !w.lines.d && !w.lines.b) });
      }
    }
    /* the handle to turn the line is drawn LAST, so nothing sits on top of it */
    if (aim && !S.closed) {
      var hp = [Cp[0] + dir[0] * 3.2 * k, Cp[1] + dir[1] * 3.2 * k]; GG.hx = hp[0]; GG.hy = hp[1];
      var hg = grp(g, { "data-drag": "aim" });
      el("circle", { cx: hp[0], cy: hp[1], r: 40, fill: "transparent" }, hg);
      el("circle", { cx: hp[0], cy: hp[1], r: 17, fill: C.purple, stroke: "#fff", "stroke-width": 4 }, hg);
      el("circle", { cx: hp[0], cy: hp[1], r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg);
    }
  },
  geo: function () { return { D: GG.D, C: GG.C, B: GG.B, A: GG.A, k: GG.k, hh: GG.hh, handle: [GG.hx, GG.hy], w: S.w }; },
  pillKeys: { sayBase: { s: 5 }, sayPerp: 0, sayArc: { d: 7 }, sayFind: 0, sayComplete: 0, sayPick: 0, rBase: { s: 5 }, rPerp: 0, rBuild: 0, rArc: { d: 7 }, rFind: 0, rComplete: { d: 7 }, rPPerp: 0, rPDist: { d: 7 }, rPCentre: { d: 7 }, rPBoth: 0,
    mBase: { a: 6, s: 5 }, mPerp: { a: 130 }, mArcC: { r: 7 }, mArcR: { r: 11, d: 7 }, mFindArc: { a: 6.1, d: 7 }, mFindLine: { b: 3.5 }, mFindBoth: 0, mComplete: { a: 5.5 }, mPick: 0,
    aBase: { s: 5 }, aPerp: 0, aBuild: { s: 5 }, aArc: { d: 7 }, aFind: 0, aComplete: 0, aPick: 0, sCentre: 0, sTurn: 0, sAbove: 0, mShort: 0, mArcDone: { c: "D", r: 7 }, mCentre: { c: "D" },
    hB1: 0, hB2: 0, hB3: { s: 5 }, hP1: 0, hP2: 0, hP3: 0, hA1: 0, hA2: 0, hA3: { d: 7 }, hF1: 0, hF2: 0, hF3: { d: 7 }, hC1: 0, hC2: 0, hC3: 0, hQ1: 0, hQ2: 0, hQ3: 0, hD1: 0, hD2: 0, hD3: 0, hE1: 0, hE2: 0, hE3: { d: 7 }, hG1: 0, hG2: 0, hG3: 0 }
};

SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only */
  steps: function () { return stepsOf(); }, step: function () { return stepId(); }, rounds: function () { return SESSION; },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; },
  solve: function () { if (ENG.solve) ENG.solve(roundOf(), stepId(), S.w); invalidate(); },   /* put the board in a right state for this step */
  wrong: function () { if (ENG.wrong) ENG.wrong(roundOf(), stepId(), S.w); invalidate(); },
  S: function () { return S; }, snap: snapshot, str: STR, pillMsgs: function () { return ENG.pillKeys || []; }, measure: measure, layoutData: layoutData, T: T, tr: tr, setLang: setLang,
  geo: function () { return ENG.geo ? ENG.geo() : null; },   /* the tool's board geometry, so a check script can aim real mouse events at it */
  toClient: function (x, y) { var m = scene.getScreenCTM(), p = scene.createSVGPoint(); p.x = x; p.y = y; var q = p.matrixTransform(m); return [q.x, q.y]; }
};
S = freshState(false);
resumeProgress();
render();
/* the start page is shown; the Start button (or the host's start()) begins */
post({ type: "ready", toolId: TOOL_ID, toolKey: "side_and_diagonal_builder" });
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
