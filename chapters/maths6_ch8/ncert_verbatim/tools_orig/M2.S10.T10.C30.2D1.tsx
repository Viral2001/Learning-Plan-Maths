// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch8_viral_newtools/class6_ch8_shape_property_checker.html ("Shape Property Checker", M2.S10.T10.C30.2D1; the HTML's own id was class6_ch8_shape_property_checker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S10.T10.C30.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Shape Property Checker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Shape Property Checker"></svg>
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
/* Shape Property Checker · M2.S10.T10.C30.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 8 Playing with Constructions.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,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","pap_sheet":"data:image/webp;base64,UklGRtIAAABXRUJQVlA4IMYAAACwEwCdASoAAQABPmEwlkikIyIhICgAgAwJaW7haaEb8/oAT2Ae+ly09LfvUPFrJ6K7kFQLJdrxcnIe+2TkPhEHJdrxcnH8gQUIuTkPfWbBdpQ+oQWS5ZEM4QXaVArSEQCIUWPoPfbHEMiIoM8nIb0ToKSelLstEyw9dtL1ku14k+cSce/NubL63KcD2IgsESt9J20p6BVdy2UZCt6Qq3WXIIC8muvAAP7+KPXQQRMQdLOZAJ48AAOUCjfvH/Gl6BLQ9GsYAAA="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S10.T10.C30.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Shape Property Checker
// KEY: shape_property_checker
// PICS: hero_shapes,pap_sheet

/* NCERT Ganita Prakash Grade 6 ch 8, section 8.2 (pp. 192-194): properties of squares and rectangles.
   Learning object: EXPLORATION AND CLASSIFICATION. Turn a shape, tap a side to read its length (its opposite side lights up), tap a corner to read its angle,
   then say what the shape is: square, rectangle or neither. Every length and angle is computed from the rotated vertices - nothing is typed. */
Object.assign(STR, {
  title: ["Shape Property Checker", "आकृति के गुण जाँचो", "આકૃતિના ગુણ તપાસો"],
  blurb: ["Turn shapes. Check sides and corners. Name each one.", "आकृतियाँ घुमाओ। भुजाएँ और कोने जाँचो। नाम बताओ।", "આકૃતિઓ ફેરવો. બાજુ અને ખૂણા તપાસો. નામ આપો."],
  finishTitle: ["Shape detective: squares and rectangles", "आकृति जासूस: वर्ग और आयत", "આકૃતિ ડિટેક્ટિવ: ચોરસ અને લંબચોરસ"],
  tEx1: ["Turn the square. Tap its 4 sides and 4 corners.", "वर्ग को घुमाओ। उसकी 4 भुजाओं और 4 कोनों पर दबाओ।", "ચોરસને ફેરવો. તેની 4 બાજુ અને 4 ખૂણા પર ટેપ કરો."],
  tEx2: ["Tap all 4 sides of the rectangle and 2 corners.", "आयत की चारों भुजाओं और 2 कोनों पर दबाओ।", "લંબચોરસની ચારેય બાજુ અને 2 ખૂણા પર ટેપ કરો."],
  tEx3: ["On each shape tap 2 sides and 1 corner.", "हर आकृति की 2 भुजाओं और 1 कोने पर दबाओ।", "દરેક આકૃતિની 2 બાજુ અને 1 ખૂણા પર ટેપ કરો."],
  tFind: ["Find the square. Tap it, then press Check.", "वर्ग ढूँढो। उस पर दबाओ, फिर जाँचें दबाओ।", "ચોરસ શોધો. તેના પર ટેપ કરો, પછી તપાસો દબાવો."],
  tCase: ["Mystery shape {n} of 5. What is it?", "5 में से रहस्य आकृति {n}। यह क्या है?", "5 માંથી રહસ્ય આકૃતિ {n}. આ શું છે?"],
  pRemain: ["A square is turned. Does it stay a square?", "वर्ग को घुमाया गया। क्या वह वर्ग ही रहता है?", "ચોરસને ફેરવ્યો. શું તે ચોરસ જ રહે?"],
  pAllEq: ["Can a rectangle have all four sides equal?", "क्या आयत की चारों भुजाएँ बराबर हो सकती हैं?", "શું લંબચોરસની ચારેય બાજુ સરખી હોઈ શકે?"],
  pTwoProps: ["Which two properties make a square?", "कौन-से दो गुण वर्ग बनाते हैं?", "કયા બે ગુણ ચોરસ બનાવે?"],
  oYesSq: ["Yes, still a square", "हाँ, अब भी वर्ग", "હા, હજી ચોરસ"], oDiamond: ["No, a diamond", "नहीं, हीरा", "ના, હીરો"], oRectNow: ["No, a rectangle", "नहीं, आयत", "ના, લંબચોરસ"],
  oYesIsSq: ["Yes, sometimes", "हाँ, कभी-कभी", "હા, ક્યારેક"], oNever: ["No, never", "नहीं, कभी नहीं", "ના, ક્યારેય નહીં"], oOnlyTurn: ["Only if turned", "सिर्फ़ घुमाने पर", "ફક્ત ફેરવવાથી"],
  oP1: ["4 equal sides, 90°", "4 बराबर भुजाएँ, 90°", "4 સરખી બાજુ, 90°"], oP2: ["2 equal pairs, 90°", "2 बराबर जोड़ी, 90°", "2 સરખી જોડ, 90°"], oP3: ["Only 4 equal sides", "सिर्फ़ 4 बराबर भुजाएँ", "ફક્ત 4 સરખી બાજુ"],
  oSquare: ["Square", "वर्ग", "ચોરસ"], oRect: ["Rectangle", "आयत", "લંબચોરસ"], oNeither: ["Neither", "कोई नहीं", "કોઈ નહીં"],
  sayEx1: ["Turn it, then tap sides and corners.", "घुमाओ, फिर भुजाओं और कोनों पर दबाओ।", "ફેરવો, પછી બાજુ અને ખૂણા પર ટેપ કરો."],
  sayInspect: ["Tap sides and corners to measure them.", "भुजाओं और कोनों को नापने के लिए दबाओ।", "માપવા માટે બાજુ અને ખૂણા પર ટેપ કરો."],
  sayFind: ["Measure each shape. Tap the square.", "हर आकृति नापो। वर्ग पर दबाओ।", "દરેક આકૃતિ માપો. ચોરસ પર ટેપ કરો."],
  sayPick: ["Look at your shape. Pick an answer.", "अपनी आकृति देखो। उत्तर चुनो।", "તમારી આકૃતિ જુઓ. જવાબ પસંદ કરો."],
  sayCase: ["Check sides and corners, then choose.", "भुजाएँ और कोने जाँचो, फिर चुनो।", "બાજુ અને ખૂણા તપાસો, પછી પસંદ કરો."],
  mSide: ["Side = {d} cm. Opposite side lit up.", "भुजा = {d} सेमी। सामने की भुजा चमकी।", "બાજુ = {d} સેમી. સામેની બાજુ ચમકી."],
  mCornerRt: ["A right angle: exactly 90°.", "समकोण: ठीक 90°।", "કાટખૂણો: બરાબર 90°."],
  mCornerNo: ["This corner is {a}°, not 90°.", "यह कोना {a}° है, 90° नहीं।", "આ ખૂણો {a}° છે, 90° નથી."],
  mTurned: ["Turned {a}°. Lengths do not change.", "{a}° घुमाया। लंबाई नहीं बदलती।", "{a}° ફેરવ્યો. લંબાઈ બદલાતી નથી."],
  mPicked: ["Shape {n} picked. Read its numbers.", "आकृति {n} चुनी। उसके माप पढ़ो।", "આકૃતિ {n} પસંદ કરી. તેનાં માપ વાંચો."],
  rEx1: ["All sides {d} cm. All corners 90°.", "सब भुजाएँ {d} सेमी। सब कोने 90°।", "બધી બાજુ {d} સેમી. બધા ખૂણા 90°."],
  rEx2: ["Opposite sides equal. All corners 90°.", "सामने की भुजाएँ बराबर। सब कोने 90°।", "સામસામેની બાજુ સરખી. બધા ખૂણા 90°."],
  rEx3: ["Both have four 90° corners.", "दोनों के चारों कोने 90° हैं।", "બંનેના ચારેય ખૂણા 90° છે."],
  rRemain: ["Right! Turning never changes a shape.", "सही! घुमाने से आकृति नहीं बदलती।", "સાચું! ફેરવવાથી આકૃતિ બદલાતી નથી."],
  rAllEq: ["Right! Equal sides make it a square.", "सही! बराबर भुजाएँ इसे वर्ग बनाती हैं।", "સાચું! સરખી બાજુ તેને ચોરસ બનાવે."],
  rTwoProps: ["Right! Equal sides and four 90° corners.", "सही! बराबर भुजाएँ और चार 90° कोने।", "સાચું! સરખી બાજુ અને ચાર 90° ખૂણા."],
  rFind: ["Yes! Four equal sides, four 90° corners.", "हाँ! चार बराबर भुजाएँ, चार 90° कोने।", "હા! ચાર સરખી બાજુ, ચાર 90° ખૂણા."],
  rIsSq: ["Square! 4 equal sides, four 90° corners.", "वर्ग! 4 बराबर भुजाएँ, चार 90° कोने।", "ચોરસ! 4 સરખી બાજુ, ચાર 90° ખૂણા."],
  rIsRect: ["Rectangle! Equal pairs, four 90° corners.", "आयत! बराबर जोड़ियाँ, चार 90° कोने।", "લંબચોરસ! સરખી જોડ, ચાર 90° ખૂણા."],
  rIsNo: ["Neither! It breaks a rule of both.", "कोई नहीं! यह दोनों का नियम तोड़ता है।", "કોઈ નહીં! તે બંનેનો નિયમ તોડે છે."],
  missPick: ["Not quite. Check sides and corners.", "ठीक नहीं। भुजाएँ और कोने जाँचो।", "બરાબર નથી. બાજુ અને ખૂણા તપાસો."],
  missFind: ["Not that one. Check all four corners.", "वह नहीं। चारों कोने जाँचो।", "તે નહીં. ચારેય ખૂણા તપાસો."],
  ansExplore: ["Here are all the sides and corners.", "ये रहीं सब भुजाएँ और कोने।", "આ રહ્યાં બધી બાજુ અને ખૂણા."],
  ansFind: ["The square is outlined in green.", "वर्ग हरे रंग में घिरा है।", "ચોરસ લીલા રંગમાં છે."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hTurn: ["Press Left or Right, or drag the shape.", "बाएँ या दाएँ दबाओ, या आकृति खींचो।", "ડાબે કે જમણે દબાવો, અથવા આકૃતિ ખેંચો."],
  hEx1: ["Tap a side to read its length.", "भुजा पर दबाकर उसकी लंबाई पढ़ो।", "લંબાઈ વાંચવા બાજુ પર ટેપ કરો."],
  hEx2: ["Tap a corner dot to read its angle.", "कोण पढ़ने के लिए कोने के बिंदु पर दबाओ।", "ખૂણો વાંચવા ખૂણાના બિંદુ પર ટેપ કરો."],
  hEx3: ["Check the count at the bottom of the sheet.", "शीट के नीचे की गिनती देखो।", "શીટની નીચેની ગણતરી જુઓ."],
  hRem1: ["Tap Left or Right and watch the sides.", "बाएँ या दाएँ दबाओ और भुजाएँ देखो।", "ડાબે કે જમણે દબાવો અને બાજુઓ જુઓ."],
  hRem2: ["Do the lengths and 90° marks change?", "क्या लंबाइयाँ और 90° के निशान बदलते हैं?", "શું લંબાઈ અને 90° ના નિશાન બદલાય છે?"],
  hRem3: ["Turning moves a shape, not its sides.", "घुमाने से भुजाएँ नहीं बदलतीं।", "ફેરવવાથી આકૃતિ ફરે છે, બાજુ બદલાતી નથી."],
  hAll1: ["Compare the long sides with the short ones.", "लंबी और छोटी भुजाओं की तुलना करो।", "લાંબી અને ટૂંકી બાજુઓની સરખામણી કરો."],
  hAll2: ["What if the short side grew to match?", "अगर छोटी भुजा भी उतनी लंबी हो जाए तो?", "જો ટૂંકી બાજુ પણ એટલી લાંબી થાય તો?"],
  hAll3: ["Which has 4 equal sides and 90° corners?", "किसकी 4 भुजाएँ बराबर, कोने 90° के हैं?", "કઈ આકૃતિની 4 બાજુ સરખી અને ખૂણા 90° ના છે?"],
  hProp1: ["Compare the square with the rectangle.", "वर्ग और आयत की तुलना करो।", "ચોરસ અને લંબચોરસની સરખામણી કરો."],
  hProp2: ["Both shapes have four 90° corners.", "दोनों आकृतियों में चार 90° कोने हैं।", "બંને આકૃતિમાં ચાર 90° ખૂણા છે."],
  hProp3: ["Only one shape has all sides equal.", "सिर्फ़ एक आकृति की सब भुजाएँ बराबर हैं।", "ફક્ત એક આકૃતિની બધી બાજુ સરખી છે."],
  hFind1: ["Tap a shape to read its sides and corners.", "आकृति पर दबाकर उसकी भुजाएँ और कोने पढ़ो।", "આકૃતિ પર ટેપ કરી તેની બાજુ અને ખૂણા વાંચો."],
  hFind2: ["A square needs equal sides AND 90° corners.", "वर्ग में बराबर भुजाएँ और 90° कोने चाहिए।", "ચોરસમાં સરખી બાજુ અને 90° ખૂણા બંને જોઈએ."],
  hFind3: ["Equal sides alone are not enough.", "सिर्फ़ बराबर भुजाएँ काफ़ी नहीं।", "ફક્ત સરખી બાજુ પૂરતી નથી. ખૂણા જુઓ."],
  hCase1: ["Tap the sides. Are they equal?", "भुजाओं पर दबाओ। क्या वे बराबर हैं?", "બાજુઓ પર ટેપ કરો. શું તે સરખી છે?"],
  hCase2: ["Tap the corners. Are all of them 90°?", "कोनों पर दबाओ। क्या सब 90° के हैं?", "ખૂણા પર ટેપ કરો. શું બધા 90° ના છે?"],
  hCase3: ["Both need four 90° corners. Check sides.", "दोनों में चार 90° कोने चाहिए। भुजाएँ देखो।", "બંનેમાં ચાર 90° ખૂણા જોઈએ. પછી બાજુ જુઓ."],
  w1: ["A rectangle: opposite sides equal, four 90° corners.", "आयत: सामने की भुजाएँ बराबर, चारों कोने 90° के।", "લંબચોરસ: સામસામેની બાજુ સરખી, ચારેય ખૂણા 90° ના."],
  w2: ["A square: all four sides equal, four 90° corners.", "वर्ग: चारों भुजाएँ बराबर, चारों कोने 90° के।", "ચોરસ: ચારેય બાજુ સરખી, ચારેય ખૂણા 90° ના."],
  w3: ["Turning never changes lengths or angles.", "घुमाने से लंबाई या कोण नहीं बदलते।", "ફેરવવાથી લંબાઈ કે ખૂણા બદલાતા નથી."],
  lL: ["Left", "बाएँ", "ડાબે"], lR: ["Right", "दाएँ", "જમણે"], spun: ["Turned: {a}°", "घुमाव: {a}°", "ફેરવ્યો: {a}°"],
  unitNote: ["Dot gap = 1 cm", "बिंदुओं की दूरी = 1 सेमी", "બિંદુ વચ્ચેનું અંતર = 1 સેમી"],
  caseOf: ["Case {n} of 5", "5 में से मामला {n}", "5 માંથી કેસ {n}"],
  needTurn: ["Also turn it once.", "इसे एक बार घुमाओ भी।", "તેને એક વાર ફેરવો પણ."],
  tally: ["Sides {a}/{b} · Corners {c}/{d}", "भुजाएँ {a}/{b} · कोने {c}/{d}", "બાજુ {a}/{b} · ખૂણા {c}/{d}"],
  sumS: ["Shape {n} · Sides: {l} cm", "आकृति {n} · भुजाएँ: {l} सेमी", "આકૃતિ {n} · બાજુ: {l} સેમી"],
  sumA: ["Corners: {l}", "कोने: {l}", "ખૂણા: {l}"],
  noSel: ["Tap a shape to read its sides and corners.", "आकृति पर दबाकर उसकी भुजाएँ और कोने पढ़ो।", "આકૃતિ પર ટેપ કરી તેની બાજુ અને ખૂણા વાંચો."]
});

/* ---- shapes: integer / exact vertices in grid units; they are turned about their centre with rotP, never typed in a turned position ---- */
function mkShape(pts, r0) {
  var cx = 0, cy = 0, R = 0; pts.forEach(function (p) { cx += p[0]; cy += p[1]; }); cx /= pts.length; cy /= pts.length;
  pts.forEach(function (p) { R = Math.max(R, Math.hypot(p[0] - cx, p[1] - cy)); });
  return { pts: pts, cen: [cx, cy], R: R, r0: r0 };
}
function rectPts(a, b) { return [[0, 0], [a, 0], [a, b], [0, b]]; }
function paraPts(a, b, deg) { var c = Math.cos(deg * D2R) * b, s = Math.sin(deg * D2R) * b; return [[0, 0], [a, 0], [a + c, s], [c, s]]; }
var SH = {
  sq3a: mkShape(rectPts(3, 3), 35), sq3b: mkShape(rectPts(3, 3), -20), sqD: mkShape(rectPts(3, 3), 45),
  rect42a: mkShape(rectPts(4, 2), 25), rect42b: mkShape(rectPts(4, 2), 15), rectF: mkShape(rectPts(4, 2), 12), rect43: mkShape(rectPts(4, 3), 20), rect52: mkShape(rectPts(5, 2), -25),
  rh: mkShape(paraPts(3, 3, 60), 30), para: mkShape(paraPts(4, 2, 60), -12), kite: mkShape([[0, -3], [2, 0], [0, 2.5], [-2, 0]], 20)
};
function unitPts(sh, rot) { return sh.pts.map(function (p) { return rotP(subP(p, sh.cen), rot); }); }   /* the vertices, in cm, turned by rot about the centre */
function facts(u) {   /* side lengths and corner angles read off the vertices */
  var s = [], a = [], i;
  for (i = 0; i < 4; i++) {
    s.push(dist(u[i], u[(i + 1) % 4]));
    var p = subP(u[(i + 3) % 4], u[i]), q = subP(u[(i + 1) % 4], u[i]);
    a.push(Math.acos(clampN(dotP(p, q) / (Math.hypot(p[0], p[1]) * Math.hypot(q[0], q[1])), -1, 1)) / D2R);
  }
  return { s: s, a: a };
}
function isRt(a) { return Math.abs(a - 90) < 0.05; }
function kindOf(sh) {
  var f = facts(unitPts(sh, 0)), eq = f.s.every(function (x) { return Math.abs(x - f.s[0]) < 0.01; });
  var opp = Math.abs(f.s[0] - f.s[2]) < 0.01 && Math.abs(f.s[1] - f.s[3]) < 0.01, rt = f.a.every(isRt);
  return rt && eq ? "sq" : rt && opp ? "rect" : "no";
}
var KIND_OPT = { sq: "oSquare", rect: "oRect", no: "oNeither" }, KIND_MSG = { sq: "rIsSq", rect: "rIsRect", no: "rIsNo" };

var RR = [
  { steps: ["explore", "pick"], shapes: ["sq3a"], need: { s: 4, c: 4, t: 1 }, tk: "tEx1", re: "rEx1", hx: ["hTurn", "hEx2", "hEx3"], pick: ["pRemain", "oYesSq", ["oDiamond", "oYesSq", "oRectNow"]], rt: "rRemain", hp: ["hRem1", "hRem2", "hRem3"] },
  { steps: ["explore", "pick"], shapes: ["rect42a"], need: { s: 4, c: 2, t: 0 }, tk: "tEx2", re: "rEx2", hx: ["hEx1", "hEx2", "hEx3"], pick: ["pAllEq", "oYesIsSq", ["oNever", "oYesIsSq", "oOnlyTurn"]], rt: "rAllEq", hp: ["hAll1", "hAll2", "hAll3"] },
  { steps: ["explore", "pick"], shapes: ["sq3b", "rect42b"], need: { s: 2, c: 1, t: 0 }, tk: "tEx3", re: "rEx3", hx: ["hEx1", "hEx2", "hEx3"], pick: ["pTwoProps", "oP1", ["oP2", "oP3", "oP1"]], rt: "rTwoProps", hp: ["hProp1", "hProp2", "hProp3"] },
  { steps: ["find"], shapes: ["rh", "para", "sqD", "rectF"] },
  { steps: ["pick1", "pick2", "pick3"], cases: ["rect43", "sqD", "rh"], off: 0, need: { s: 4, c: 4, t: 0 } },
  { steps: ["pick1", "pick2"], cases: ["kite", "rect52"], off: 3, need: { s: 4, c: 4, t: 0 } }
];
var PICKSW = 676, GEO = { items: [], k: 40 };
function shapesOf(r, id) {
  if (r.cases) return [SH[r.cases[parseInt(id.slice(4), 10) - 1]]];
  return r.shapes.map(function (k) { return SH[k]; });
}
function blank() { return { rot: 0, spin: 0, sides: [], corners: [], last: null, sel: -1, drag: null }; }
function cnt(w, i, kind) { return w[kind].filter(function (s) { return s.split(":")[0] === String(i); }).length; }
function findAns(r) { var a = -1; shapesOf(r, "find").forEach(function (s, i) { if (kindOf(s) === "sq") a = i; }); return a; }
function curFacts(i) { var sh = shapesOf(roundOf(), stepId())[i]; return facts(unitPts(sh, S.w.rot + sh.r0)); }
function turnBy(d) {
  var w = S.w; if (w.drag) return;
  w.rot = nrm360(w.rot + d); w.spin += Math.abs(d); sfx.tick(); say(tr("mTurned", { a: fmt(w.rot, 0) }), "info");
}
function tapSide(i, j) { var w = S.w, key = i + ":" + j; if (w.sides.indexOf(key) < 0) w.sides.push(key); w.last = key; sfx.pop(); say(tr("mSide", { d: fmt(curFacts(i).s[j], 1) }), "info"); }
function tapCorner(i, j) {
  var w = S.w, key = i + ":" + j, a = curFacts(i).a[j]; if (w.corners.indexOf(key) < 0) w.corners.push(key); sfx.pop();
  say(isRt(a) ? tr("mCornerRt") : tr("mCornerNo", { a: fmt(a, 0) }), "info");
}
function markAll(r, id, w) {
  var n = shapesOf(r, id).length, i, j; w.sides = []; w.corners = [];
  for (i = 0; i < n; i++) for (j = 0; j < 4; j++) { w.sides.push(i + ":" + j); w.corners.push(i + ":" + j); }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function () { return blank(); },
  onStep: function (r, id, w) { if (r.cases) { var b = blank(); for (var k in b) w[k] = b[k]; } },
  task: function (r, id) {
    if (id === "explore") return tr(r.tk);
    if (id === "find") return tr("tFind");
    if (r.cases) return tr("tCase", { n: r.off + parseInt(id.slice(4), 10) });
    return tr(r.pick[0]);
  },
  say: function (r, id) { return id === "explore" ? tr(r.need.t ? "sayEx1" : "sayInspect") : id === "find" ? tr("sayFind") : r.cases ? tr("sayCase") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "find") return w.sel >= 0;
    if (id !== "explore") return true;
    return shapesOf(r, id).every(function (s, i) { return cnt(w, i, "sides") >= r.need.s && cnt(w, i, "corners") >= r.need.c; }) && w.spin >= (r.need.t ? 30 : 0);
  },
  judge: function (r, id, w) { return id === "find" && w.sel !== findAns(r) ? { kind: "find" } : null; },
  reveal: function (r, id, w) { if (id === "explore") markAll(r, id, w); if (id === "find") w.sel = findAns(r); },
  pick: function (r, id) {
    if (r.cases) { var ks = ["oSquare", "oRect", "oNeither"]; return { opts: ks.map(function (k) { return tr(k); }), ans: tr(KIND_OPT[kindOf(shapesOf(r, id)[0])]) }; }
    return { opts: r.pick[2].map(function (k) { return tr(k); }), ans: tr(r.pick[1]) };
  },
  truth: function (r) {
    if (r.cases) return r.cases.map(function (c) { return tr(KIND_OPT[kindOf(SH[c])]); }).join(", ");
    if (r.pick) return tr(r.pick[1]);
    return "#" + (findAns(r) + 1);
  },
  msg: function (r, id, kind) {
    if (id === "explore") return kind === "right" ? tr(r.re, { d: fmt(facts(unitPts(shapesOf(r, id)[0], 0)).s[0], 1) }) : tr("ansExplore");
    if (id === "find") return kind === "right" ? tr("rFind") : kind === "ans" ? tr("ansFind") : tr("missFind");
    if (kind === "right") return tr(r.cases ? KIND_MSG[kindOf(shapesOf(r, id)[0])] : r.rt);
    return kind === "ans" ? tr("ansPick") : tr("missPick");
  },
  hints: function (r, id) {
    var h = id === "explore" ? r.hx : id === "find" ? ["hFind1", "hFind2", "hFind3"] : r.cases ? ["hCase1", "hCase2", "hCase3"] : r.hp;
    return h.map(function (k) { return tr(k); });
  },
  working: function () { return [tr("w1"), tr("w2"), tr("w3")]; },
  snap: function (r, w, id) {
    var sh = shapesOf(r, id || stepId()), o = { turnedDeg: Math.round(w.rot), sidesChecked: w.sides.length, cornersChecked: w.corners.length, selectedShape: w.sel };
    o.shapes = sh.map(function (s) { var f = facts(unitPts(s, w.rot + s.r0)); return { kind: kindOf(s), sidesCm: f.s.map(function (x) { return +fmt(x, 2); }), anglesDeg: f.a.map(function (x) { return +fmt(x, 1); }) }; });
    return o;
  },
  solve: function (r, id, w) { if (id === "explore") { markAll(r, id, w); w.spin = Math.max(w.spin, 45); } if (id === "find") w.sel = findAns(r); },
  wrong: function (r, id, w) { if (id === "find") w.sel = (findAns(r) + 1) % 4; },
  introArt: function (g, x, y, w, h) {
    var c1 = [x + w * 0.3, y + h / 2], c2 = [x + w * 0.7, y + h / 2];
    [[c1, 70, 70, 20], [c2, 130, 70, -15]].forEach(function (s) {
      var hw = s[1] / 2, hh = s[2] / 2, p = [[-hw, -hh], [hw, -hh], [hw, hh], [-hw, hh]].map(function (q) { return addP(s[0], rotP(q, s[3])); });
      el("path", { d: pathOf(p), fill: C.accentPale, stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g);
    });
  },
  pointer: function (kind, x, y, name) {
    var w = S.w;
    if (name.indexOf("rot") === 0) {
      var it = GEO.items[+name.slice(3)]; if (!it) return;
      var a = angOf(it.C, [x, y]);
      if (kind === "down") w.drag = { last: a };
      else if (kind === "move" && w.drag) { var d = angDiff(a, w.drag.last); w.drag.last = a; w.rot = nrm360(w.rot + d); w.spin += Math.abs(d); }
      else { if (w.drag) say(tr("mTurned", { a: fmt(w.rot, 0) }), "info"); w.drag = null; }
    } else if (kind === "up" || kind === "cancel") w.drag = null;
  },
  geo: function () { return { k: GEO.k, items: GEO.items, rot: S.w.rot }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), shapes = shapesOf(r, id), n = shapes.length, find = id === "find", explore = id === "explore";
    var pw = 260, px = bw - 40 - pw, sx = 44, sy = 68, sw = px - 30 - sx, sh = bh - sy - 28, Rm = 0;
    shapes.forEach(function (s) { Rm = Math.max(Rm, s.R); });
    var cw = sw / n, k = find ? Math.min(46, (cw - 40) / (2 * Rm), (sh - 150) / (2 * Rm)) : n === 1 ? Math.min(64, (sh - 150) / (2 * Rm)) : Math.min(60, (PICKSW / n - 160) / (2 * Rm), (sh - 150) / (2 * Rm));
    var cy0 = find ? sy + (sh - 120) / 2 : sy + (sh - 56) / 2, tallyOn = (explore || !!r.cases) && !S.closed;
    var L0 = [sx + 22 + ((sw - 44) % k) / 2, sy + 22 + ((sh - 44) % k) / 2], need = r.need || { s: 0, c: 0, t: 0 };
    var xlo = sx + 70, xhi = sx + sw - 70, ylo = sy + 34, yhi = sy + sh - (tallyOn ? 78 : find ? 110 : 34);
    paperSheet(g, sx, sy, sw, sh); dotGrid(g, L0[0], L0[1], Math.floor((sw - 44) / k) * k, Math.floor((sh - 44) / k) * k, k);
    GEO = { items: [], k: k };
    var chips = [], ansI = find ? findAns(r) : -1;
    shapes.forEach(function (shp, i) {
      var rot = w.rot + shp.r0, u = unitPts(shp, rot), f = facts(u), j;
      var Oc = [sx + (i + 0.5) * cw - shp.cen[0] * k, cy0 - shp.cen[1] * k];
      var O = [L0[0] + Math.round((Oc[0] - L0[0]) / k) * k, L0[1] + Math.round((Oc[1] - L0[1]) / k) * k], Cn = [O[0] + shp.cen[0] * k, O[1] + shp.cen[1] * k];
      var P = u.map(function (q) { return addP(Cn, mulP(q, k)); }), mS = [], mC = [];
      for (j = 0; j < 4; j++) { mS.push(find ? w.sel === i : w.sides.indexOf(i + ":" + j) >= 0); mC.push(find ? w.sel === i : w.corners.indexOf(i + ":" + j) >= 0); }
      GEO.items.push({ C: Cn, pts: P, mids: P.map(function (p, q) { return midP(p, P[(q + 1) % 4]); }) });
      /* the body: dragging it turns the shape (a tap on it selects it in the "find" round) */
      var pg = grp(g, find ? {} : { "data-drag": "rot" + i });
      el("path", { d: pathOf(P), fill: C.accentPale, "fill-opacity": 0.85, stroke: "none" }, pg);
      if (find) mkTap(pg, "shape:" + i, "shape " + (i + 1), A(function () { w.sel = i; sfx.pop(); say(tr("mPicked", { n: i + 1 }), "info"); }), false);
      /* looks only (they never take a press) */
      var vg = grp(g, { "pointer-events": "none" }), last = w.last && w.last.split(":")[0] === String(i) ? +w.last.split(":")[1] : -1;
      if (last >= 0) { var op = (last + 2) % 4; gline(vg, P[op], P[(op + 1) % 4], C.accentLight, 13).setAttribute("opacity", 0.6); }
      var ok = S.closed && (find ? i === ansI : explore || !!r.cases ? true : false);
      el("path", { d: pathOf(P), fill: "none", stroke: find && w.sel === i && !ok ? C.accent : ok ? C.good : "#2B2F3A", "stroke-width": find && w.sel === i ? 10 : 6, "stroke-linejoin": "round" }, vg);
      var groups = [];
      for (j = 0; j < 4; j++) if (mS[j]) {
        gline(vg, P[j], P[(j + 1) % 4], j === last ? C.accent : C.accentLight, j === last ? 11 : 8);
        var gi = -1; groups.forEach(function (gv, q) { if (Math.abs(gv - f.s[j]) < 0.02) gi = q; }); if (gi < 0) { groups.push(f.s[j]); gi = groups.length - 1; }
        equalTicks(vg, P[j], P[(j + 1) % 4], gi + 1, C.accentDark, 17);
        if (!find && (n === 1 || explore)) { var mid = midP(P[j], P[(j + 1) % 4]), nv = unitP([-(P[(j + 1) % 4][1] - P[j][1]), P[(j + 1) % 4][0] - P[j][0]]); if (dotP(nv, subP(mid, Cn)) < 0) nv = mulP(nv, -1); chips.push({ p: addP(mid, mulP(nv, 56)), t: fmt(f.s[j], 1) + " " + tr("cm"), side: true }); }
      }
      var mk = clampN(0.38 * k, 16, 28);
      for (j = 0; j < 4; j++) if (mC[j]) {
        var v = P[j], a = P[(j + 3) % 4], b = P[(j + 1) % 4], rt = isRt(f.a[j]);
        if (rt) rightAngleMark(vg, v, a, b, mk, C.good);
        else { var a0 = angOf(v, a); el("path", { d: arcXY(v, mk + 6, a0, a0 + angDiff(angOf(v, b), a0)), fill: "none", stroke: C.warm, "stroke-width": 6, "stroke-linecap": "round" }, vg); }
        if (!find && (n === 1 || explore)) { var bis = unitP(addP(unitP(subP(a, v)), unitP(subP(b, v)))); chips.push({ p: subP(v, mulP(bis, mk + 52)), t: fmt(f.a[j], 0) + "°", rt: rt }); }
      }
      if (!find && !S.closed) turnIcon(vg, Cn[0], Cn[1], C.purple, true, 1.1);
      if (!find) {   /* sides and corners are tapped: sides first, the corner dots (the smaller targets) on top */
        var hg = grp(g, {});
        for (j = 0; j < 4; j++) (function (jj) {
          var ln = el("line", { x1: P[jj][0], y1: P[jj][1], x2: P[(jj + 1) % 4][0], y2: P[(jj + 1) % 4][1], stroke: "transparent", "stroke-width": 72 }, hg);
          mkTap(ln, "side:" + i + ":" + jj, "side " + (jj + 1), A(function () { tapSide(i, jj); }), false);
        })(j);
        for (j = 0; j < 4; j++) (function (jj) {
          var cg = grp(hg, {});
          el("circle", { cx: P[jj][0], cy: P[jj][1], r: 14, fill: mC[jj] ? (isRt(f.a[jj]) ? C.good : C.warm) : "#fff", stroke: mC[jj] ? "#fff" : C.accent, "stroke-width": 4 }, cg);
          el("circle", { cx: P[jj][0], cy: P[jj][1], r: 48, fill: "transparent" }, cg);
          mkTap(cg, "corner:" + i + ":" + jj, "corner " + (jj + 1), A(function () { tapCorner(i, jj); }), false);
        })(j);
      }
      if (find) {   /* a number badge for each shape in the collection */
        var bx = sx + i * cw + 38, by = sy + 40;
        el("circle", { cx: bx, cy: by, r: 22, fill: w.sel === i ? C.accent : "#fff", stroke: C.accent, "stroke-width": 3, "pointer-events": "none" }, g);
        txt(g, String(i + 1), bx, by + 11, { size: "micro", anchor: "middle", fill: w.sel === i ? "#fff" : C.accentDark }).setAttribute("pointer-events", "none");
      }
      if (tallyOn) {
        var tt = tr("tally", { a: Math.min(cnt(w, i, "sides"), need.s), b: need.s, c: Math.min(cnt(w, i, "corners"), need.c), d: need.c });
        txt(g, (n > 1 ? String.fromCharCode(65 + i) + ": " : "") + tt, sx + (i + 0.5) * cw, sy + sh - 18, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: cw - 20 }).setAttribute("pointer-events", "none");
      }
      if (find && w.sel === i) {
        txt(g, tr("sumS", { n: i + 1, l: f.s.map(function (x) { return fmt(x, 1); }).join(" · ") }), sx + 24, sy + sh - 62, { size: "micro", weight: REG, fill: C.ink, maxw: sw - 48 }).setAttribute("pointer-events", "none");
        txt(g, tr("sumA", { l: f.a.map(function (x) { return fmt(x, 0) + "°"; }).join(" · ") }), sx + 24, sy + sh - 20, { size: "micro", weight: REG, fill: C.ink, maxw: sw - 48 }).setAttribute("pointer-events", "none");
      }
    });
    if (find && w.sel < 0) txt(g, tr("noSel"), sx + 24, sy + sh - 20, { size: "micro", weight: REG, fill: C.inkSoft, maxw: sw - 48 }).setAttribute("pointer-events", "none");
    var cg2 = grp(g, { "pointer-events": "none" });
    chips.forEach(function (c) {
      var p = [clampN(c.p[0], xlo, xhi), clampN(c.p[1], ylo, yhi)];
      chip(cg2, p[0], p[1], c.t, c.side ? { size: "micro" } : { size: "micro", fill: c.rt ? C.goodPale : C.warmPale, stroke: c.rt ? C.good : C.warm, ink: c.rt ? C.goodDark : C.warmDark });
    });
    txt(g, tr("unitNote"), sx + 12, 50, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 360 });
    if (r.cases) txt(g, tr("caseOf", { n: r.off + parseInt(id.slice(4), 10) }), sx + sw - 12, 50, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft, maxw: 260 });
    else if (explore && need.t && w.spin < 30 && !S.closed) txt(g, tr("needTurn"), sx + sw - 12, 50, { size: "micro", weight: REG, anchor: "end", fill: C.inkSoft, maxw: sw - 400 });
    /* the control panel */
    var off = S.closed;
    txt(g, tr("spun", { a: fmt(w.rot, 0) }), px, 54, { size: "micro", weight: REG, fill: C.inkSoft, maxw: pw });
    mkIconBtn(g, "turnL", "Turn left", px, 70, pw, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, false, 0.95); }, tr("lL"), function () { turnBy(-15); }, { kind: "primary", size: "prompt", disabled: off });
    mkIconBtn(g, "turnR", "Turn right", px, 186, pw, 104, function (gg, x0, y0, col) { turnIcon(gg, x0, y0, col, true, 0.95); }, tr("lR"), function () { turnBy(15); }, { kind: "primary", size: "prompt", disabled: off });
    bbtn(g, "reset", "Reset", px, 302, pw, 104, tr("reset"), function () { var b = blank(); for (var q in b) w[q] = b[q]; sfx.tick(); say(ENG.say(r, id, w)); },
      { kind: "ghost", size: "prompt", disabled: off || !(w.spin > 0 || w.sides.length || w.corners.length || w.sel >= 0) });
  },
  pillKeys: { sayEx1: 0, sayInspect: 0, sayFind: 0, sayPick: 0, sayCase: 0, mSide: { d: 4 }, mCornerRt: 0, mCornerNo: { a: 127 }, mTurned: { a: 345 }, mPicked: { n: 3 },
    rEx1: { d: 3 }, rEx2: 0, rEx3: 0, rRemain: 0, rAllEq: 0, rTwoProps: 0, rFind: 0, rIsSq: 0, rIsRect: 0, rIsNo: 0, missPick: 0, missFind: 0, ansExplore: 0, ansFind: 0, ansPick: 0,
    hTurn: 0, hEx1: 0, hEx2: 0, hEx3: 0, hRem1: 0, hRem2: 0, hRem3: 0, hAll1: 0, hAll2: 0, hAll3: 0, hProp1: 0, hProp2: 0, hProp3: 0, hFind1: 0, hFind2: 0, hFind3: 0, hCase1: 0, hCase2: 0, hCase3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "shape_property_checker" });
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
