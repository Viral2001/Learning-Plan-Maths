// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch15_viral_newtools/class7_ch15_rule_of_four_numbers.html ("Rule of Four Numbers", M4.S25.T25.C161.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S25.T25.C161.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rule of Four Numbers board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rule of Four Numbers"></svg>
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
/* Rule of Four Numbers · M4.S25.T25.C161.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 15.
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
var TOOL_ID = "M4.S25.T25.C161.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Rule of Four Numbers
// KEY: rule_of_four_numbers
// PICS: hero_four

/* NCERT Ganita Prakash Grade 7 ch 15 (7.4 "A Pinch of History", pp 183-184, and Figure it Out Q14, p 188): Brahmagupta's rule x = (D - B) / (A - C) for Ax + B = Cx + D.
   Learning object: a CALCULATOR built by hand. The child guesses the sign of x on a number line, SPOTS the four numbers of the equation by dragging each one out of it into its slot
   of the rule, works the top and the bottom on a keypad, divides, then puts the answer back in. The tool only checks; it never computes a step for the child.
   Rounds 1-4 are the book's own equations (5x + 4 = 3x + 8, 3x - 6 = 2x + 4, 650m + 4000 = 500m + 5050, 2x + 3 = 4x + 5); round 5 is the plan's A = C case (not in the book);
   round 6 is the Bakhshali sharing of 132 (Q14); round 7 lets the child ENTER the four numbers on four number cards and make x negative.
   Names: this file never uses a bare A, B, C, D, L as a variable (the shell owns A() C L); the four numbers are V.A V.B V.C V.D. Helpers are prefixed r4. */
Object.assign(STR, {
  title: ["Rule of Four Numbers", "चार संख्याओं का नियम", "ચાર સંખ્યાઓનો નિયમ"],
  blurb: ["Four numbers. One rule. Find the unknown.", "चार संख्याएँ। एक नियम। अज्ञात खोजो।", "ચાર સંખ્યાઓ. એક નિયમ. અજ્ઞાત શોધો."],
  finishTitle: ["One rule for Ax + B = Cx + D", "Ax + B = Cx + D के लिए एक नियम", "Ax + B = Cx + D માટે એક નિયમ"],
  histBtn: ["Brahmagupta", "ब्रह्मगुप्त", "બ્રહ્મગુપ્ત"], histX: ["Close", "बंद करें", "બંધ કરો"],
  histT: ["Brahmagupta (ब्रह्मगुप्त), 7th century CE", "ब्रह्मगुप्त, सातवीं सदी ई.", "બ્રહ્મગુપ્ત, સાતમી સદી ઈ.સ."],
  histA: ["His book Brāhmasphuṭasiddhānta (628 CE) outlines a systematic way to solve equations with one unknown.",
    "उनकी पुस्तक ब्राह्मस्फुटसिद्धांत (628 ई.) में एक अज्ञात वाले समीकरण हल करने की व्यवस्थित विधि बताई गई है।",
    "તેમના પુસ્તક બ્રાહ્મસ્ફુટસિદ્ધાંત (628 ઈ.સ.)માં એક અજ્ઞાતવાળા સમીકરણ ઉકેલવાની વ્યવસ્થિત રીત આપી છે."],
  histB: ["Today we write his rule for Ax + B = Cx + D like this:", "Ax + B = Cx + D के लिए उनका नियम आज हम ऐसे लिखते हैं:", "Ax + B = Cx + D માટેનો તેમનો નિયમ આજે આપણે આ રીતે લખીએ છીએ:"],
  tPlace: ["Tap the line: is {v} positive or negative? Then drag the four numbers into the rule.", "रेखा दबाओ: {v} धनात्मक है या ऋणात्मक? फिर चारों संख्याएँ नियम में खींचो।", "રેખા દબાવો: {v} ધન છે કે ઋણ? પછી ચારેય સંખ્યાઓ નિયમમાં ખેંચો."],
  tPlace0: ["Drag the four numbers from the equation into the rule.", "समीकरण से चारों संख्याएँ नियम में खींचो।", "સમીકરણમાંથી ચારેય સંખ્યાઓ નિયમમાં ખેંચો."],
  tCalc: ["Work out D − B, then A − C, then {v}.", "D − B, फिर A − C, फिर {v} निकालो।", "D − B, પછી A − C, પછી {v} શોધો."],
  tCalc0: ["Work out D − B and A − C.", "D − B और A − C निकालो।", "D − B અને A − C શોધો."],
  tVerify: ["Put {v} = {x} into both sides. Type the number you get.", "दोनों पक्षों में {v} = {x} रखो। जो संख्या मिले, लिखो।", "બંને બાજુ {v} = {x} મૂકો. જે સંખ્યા મળે તે લખો."],
  tCoef: ["Say the first person gets {v}. How many {v}'s do all four get?", "मान लो पहले व्यक्ति को {v} मिला। चारों को कुल कितने {v} मिले?", "ધારો કે પહેલા જણને {v} મળ્યા. ચારેયને કુલ કેટલા {v} મળ્યા?"],
  tSolve: ["Now find {v}.", "अब {v} निकालो।", "હવે {v} શોધો."],
  tShare: ["Put {v} = {x} in. How much does the 4th person get?", "{v} = {x} रखो। चौथे व्यक्ति को कितना मिला?", "{v} = {x} મૂકો. ચોથા જણને કેટલું મળ્યું?"],
  tWhy: ["Why can the rule not work here?", "यहाँ नियम क्यों काम नहीं करता?", "અહીં નિયમ કેમ કામ કરતો નથી?"],
  tMake: ["Type A, B, C and D so that {v} is negative. Then work out {v}.", "A, B, C, D ऐसे लिखो कि {v} ऋणात्मक हो। फिर {v} निकालो।", "A, B, C, D એવા લખો કે {v} ઋણ થાય. પછી {v} શોધો."],
  mMakeX: ["Work out (D − B) ÷ (A − C) again.", "(D − B) ÷ (A − C) फिर निकालो।", "(D − B) ÷ (A − C) ફરી શોધો."],
  sPlace: ["Tap the line: is {v} positive or negative?", "रेखा दबाओ: {v} धनात्मक या ऋणात्मक?", "રેખા દબાવો: {v} ધન કે ઋણ?"],
  sPlace0: ["Drag each number to its slot.", "हर संख्या को उसके खाने में खींचो।", "દરેક સંખ્યાને તેના ખાનામાં ખેંચો."],
  sCalc: ["Tap a box, then use the keypad.", "डिब्बा दबाओ, फिर कीपैड से लिखो।", "ખાનું દબાવો, પછી કીપેડથી લખો."],
  sVerify: ["Work out both sides with {v} = {x}.", "{v} = {x} से दोनों पक्ष निकालो।", "{v} = {x} થી બંને બાજુ શોધો."],
  sCoef: ["Count the blocks in all four bars.", "चारों पट्टियों के खंड गिनो।", "ચારેય પટ્ટીના ખંડ ગણો."],
  sSolve: ["Divide to find {v}.", "भाग देकर {v} निकालो।", "ભાગ કરીને {v} શોધો."],
  sShare: ["Work out the 4th share with {v} = {x}.", "{v} = {x} से चौथा हिस्सा निकालो।", "{v} = {x} થી ચોથો ભાગ શોધો."],
  sWhy: ["Look at the bottom of the rule.", "नियम का नीचे वाला भाग देखो।", "નિયમનો નીચેનો ભાગ જુઓ."],
  sMake: ["Tap a card, then use the keypad.", "कार्ड दबाओ, फिर कीपैड से लिखो।", "કાર્ડ દબાવો, પછી કીપેડથી લખો."],
  mGuess: ["Guess the sign of {v} first.", "पहले {v} का चिह्न अनुमान लगाओ।", "પહેલાં {v} ની નિશાની અનુમાન કરો."],
  mGuessSet: ["Now drag the four numbers.", "अब चारों संख्याएँ खींचो।", "હવે ચારેય સંખ્યાઓ ખેંચો."],
  rPlace: ["Every number is in its place!", "हर संख्या अपनी जगह पर है!", "દરેક સંખ્યા પોતાની જગ્યાએ છે!"],
  missPlace: ["A number is in the wrong slot. Look again.", "कोई संख्या गलत खाने में है। फिर देखो।", "કોઈ સંખ્યા ખોટા ખાનામાં છે. ફરી જુઓ."],
  missPlaceSame: ["Same answer, but D − B goes on top.", "उत्तर वही है, पर D − B ऊपर जाता है।", "જવાબ સરખો છે, પણ D − B ઉપર જાય છે."],
  ansPlace: ["D − B goes on top, A − C below.", "D − B ऊपर, A − C नीचे।", "D − B ઉપર, A − C નીચે."],
  disMiss: ["Your rule gives {v} = {a}. That does not fit the equation.", "तुम्हारे नियम से {v} = {a} आया। यह समीकरण में नहीं बैठता।", "તમારા નિયમથી {v} = {a} આવ્યું. તે સમીકરણમાં બંધબેસતું નથી."],
  disZero: ["Your rule divides by zero. That is not allowed.", "तुम्हारे नियम में शून्य से भाग आ गया। यह संभव नहीं।", "તમારા નિયમમાં શૂન્યથી ભાગ આવ્યો. તે શક્ય નથી."],
  mNum: ["Check the top: D − B. Mind the signs.", "ऊपर देखो: D − B। चिह्न देखो।", "ઉપર જુઓ: D − B. નિશાની જુઓ."],
  mDen: ["Check the bottom: A − C. Mind the signs.", "नीचे देखो: A − C। चिह्न देखो।", "નીચે જુઓ: A − C. નિશાની જુઓ."],
  mX: ["Now divide the top by the bottom.", "अब ऊपर को नीचे से भाग दो।", "હવે ઉપરને નીચેથી ભાગો."],
  rCalcOk: ["{v} = {x}: {s}, as you guessed!", "{v} = {x}: {s}, जैसा अनुमान था!", "{v} = {x}: {s}, જેવું અનુમાન હતું!"],
  rCalcNo: ["{v} = {x}: {s}. You guessed {g}.", "{v} = {x}: {s}। तुमने {g} सोचा था।", "{v} = {x}: {s}. તમે {g} ધાર્યું હતું."],
  rCalc: ["{v} = {x}. The rule gave it!", "{v} = {x}। नियम से मिल गया!", "{v} = {x}. નિયમથી મળી ગયું!"],
  ansCalc: ["D − B = {n}, A − C = {d}, {v} = {x}.", "D − B = {n}, A − C = {d}, {v} = {x}।", "D − B = {n}, A − C = {d}, {v} = {x}."],
  ansCalc0: ["D − B = {n}, A − C = 0.", "D − B = {n}, A − C = 0।", "D − B = {n}, A − C = 0."],
  rZero: ["You found D − B and A − C. Now divide.", "D − B और A − C मिल गए। अब भाग दो।", "D − B અને A − C મળ્યા. હવે ભાગો."],
  mCoef: ["Count the blocks in each bar again.", "हर पट्टी के खंड फिर गिनो।", "દરેક પટ્ટીના ખંડ ફરી ગણો."],
  rCoef: ["{n}{v} = {d}. Now find {v}.", "{n}{v} = {d}। अब {v} निकालो।", "{n}{v} = {d}. હવે {v} શોધો."],
  ansCoef: ["{l} = {n}, so {n}{v} = {d}.", "{l} = {n}, इसलिए {n}{v} = {d}।", "{l} = {n}, તેથી {n}{v} = {d}."],
  mSolve: ["Divide {d} by {n}.", "{d} को {n} से भाग दो।", "{d} ને {n} વડે ભાગો."],
  rSolve: ["{v} = {x}. The first person gets {x}!", "{v} = {x}। पहले व्यक्ति को {x} मिला!", "{v} = {x}. પહેલા જણને {x} મળ્યા!"],
  ansSolve: ["{d} ÷ {n} = {x}.", "{d} ÷ {n} = {x}।", "{d} ÷ {n} = {x}."],
  rVerify: ["Both sides give {n}. {v} = {x} works!", "दोनों पक्षों में {n}। {v} = {x} सही है!", "બંને બાજુ {n}. {v} = {x} સાચું છે!"],
  mV: ["Work out each side again. Both must match.", "हर पक्ष फिर निकालो। दोनों बराबर होने चाहिए।", "દરેક બાજુ ફરી શોધો. બંને સરખા હોવા જોઈએ."],
  ansVerify: ["Both sides give {n}.", "दोनों पक्षों में {n} मिलता है।", "બંને બાજુ {n} મળે છે."],
  rShare: ["{s} for the 4th. All four add up to {n}!", "चौथे को {s}। चारों मिलकर {n} होते हैं!", "ચોથાને {s}. ચારેય મળીને {n} થાય છે!"],
  mShare: ["Look at the 4th bar. Work it out again.", "चौथी पट्टी देखो। फिर से निकालो।", "ચોથી પટ્ટી જુઓ. ફરી શોધો."],
  ansShare: ["{l} = {n}.", "{l} = {n}।", "{l} = {n}."],
  oW0: ["D − B = 0", "D − B = 0", "D − B = 0"], oW1: ["A − C = 0", "A − C = 0", "A − C = 0"],
  oW2: ["A is bigger than C", "A, C से बड़ा है", "A, C કરતાં મોટો છે"],
  rWhy: ["Yes. We cannot divide by zero.", "हाँ। शून्य से भाग नहीं होता।", "હા. શૂન્યથી ભાગ થતો નથી."],
  mWhy: ["Look at A − C in this equation.", "इस समीकरण में A − C देखो।", "આ સમીકરણમાં A − C જુઓ."],
  rMake: ["{v} = {x}. A negative answer!", "{v} = {x}। ऋणात्मक उत्तर!", "{v} = {x}. ઋણ જવાબ!"],
  mZero: ["A = C: dividing by zero is not allowed.", "A = C: शून्य से भाग नहीं हो सकता।", "A = C: શૂન્યથી ભાગ ન થઈ શકે."],
  mTarget: ["{v} = {x} is not negative. Change a card.", "{v} = {x} ऋणात्मक नहीं है। कार्ड बदलो।", "{v} = {x} ઋણ નથી. કાર્ડ બદલો."],
  ansMake: ["Try A = 2, B = 3, C = 4, D = 5.", "A = 2, B = 3, C = 4, D = 5 आज़माओ।", "A = 2, B = 3, C = 4, D = 5 અજમાવો."],
  hP1: ["Which two go with {v}? Which two are alone?", "कौन-सी दो {v} के साथ हैं? कौन-सी दो अकेली?", "કઈ બે {v} ની સાથે છે? કઈ બે એકલી?"],
  hP2: ["D − B goes on top. A − C goes below.", "D − B ऊपर जाता है। A − C नीचे जाता है।", "D − B ઉપર જાય છે. A − C નીચે જાય છે."],
  hP3: ["Take care with the sign of B.", "B के चिह्न का ध्यान रखो।", "B ની નિશાનીનું ધ્યાન રાખો."],
  hP3n: ["B is {b}, so D − B is {d} − ({b}).", "B = {b} है, इसलिए D − B = {d} − ({b})।", "B = {b} છે, તેથી D − B = {d} − ({b})."],
  hC1: ["Do the top first: D − B.", "पहले ऊपर: D − B निकालो।", "પહેલાં ઉપર: D − B શોધો."],
  hC2: ["Then the bottom: A − C.", "फिर नीचे: A − C निकालो।", "પછી નીચે: A − C શોધો."],
  hC3: ["Divide the top by the bottom.", "ऊपर को नीचे से भाग दो।", "ઉપરને નીચેથી ભાગો."],
  hC3z: ["What is A − C here?", "यहाँ A − C कितना है?", "અહીં A − C કેટલું છે?"],
  hV1: ["Put {v} = {x} into the left side.", "बाएँ पक्ष में {v} = {x} रखो।", "ડાબી બાજુ {v} = {x} મૂકો."],
  hV2: ["Multiply first. Then add or subtract.", "पहले गुणा करो। फिर जोड़ो या घटाओ।", "પહેલાં ગુણાકાર કરો. પછી ઉમેરો કે બાદ કરો."],
  hV3: ["Do the same on the right side.", "दाएँ पक्ष में भी यही करो।", "જમણી બાજુ પણ આમ જ કરો."],
  hK1: ["Each block is one {v}.", "हर खंड एक {v} है।", "દરેક ખંડ એક {v} છે."],
  hK2: ["Count the blocks in each bar.", "हर पट्टी के खंड गिनो।", "દરેક પટ્ટીના ખંડ ગણો."],
  hK3: ["Add the blocks of all four bars.", "चारों पट्टियों के खंड जोड़ो।", "ચારેય પટ્ટીના ખંડ ઉમેરો."],
  hQ1: ["{n} times {v} equals {d}.", "{n} गुणा {v} बराबर {d}।", "{n} ગુણ્યા {v} બરાબર {d}."],
  hQ2: ["What do you do to undo × {n}?", "× {n} को उलटने के लिए क्या करें?", "× {n} ને ઉલટાવવા શું કરવું?"],
  hQ3: ["Divide {d} by {n}.", "{d} को {n} से भाग दो।", "{d} ને {n} વડે ભાગો."],
  hS1: ["How many {v}'s does the 4th person get?", "चौथे व्यक्ति को कितने {v} मिले?", "ચોથા જણને કેટલા {v} મળ્યા?"],
  hS2: ["Each {v} is {x}. Multiply to get the share.", "हर {v} = {x}। गुणा करके हिस्सा निकालो।", "દરેક {v} = {x}. ગુણાકારથી ભાગ શોધો."],
  hS3: ["Multiply the blocks of the 4th bar by {x}.", "चौथी पट्टी के खंडों को {x} से गुणा करो।", "ચોથી પટ્ટીના ખંડને {x} વડે ગુણો."],
  hW1: ["Work out A − C for this equation.", "इस समीकरण के लिए A − C निकालो।", "આ સમીકરણ માટે A − C શોધો."],
  hW2: ["The bottom of the rule is A − C.", "नियम का नीचे वाला भाग A − C है।", "નિયમનો નીચેનો ભાગ A − C છે."],
  hW3: ["What can we never do with zero?", "शून्य से हम क्या नहीं कर सकते?", "શૂન્ય સાથે આપણે શું ન કરી શકીએ?"],
  hM1: ["When is a fraction negative?", "भिन्न कब ऋणात्मक होती है?", "અપૂર્ણાંક ક્યારે ઋણ હોય?"],
  hM2: ["D − B and A − C need opposite signs.", "D − B और A − C के चिह्न उलटे चाहिए।", "D − B અને A − C ની નિશાની ઊલટી જોઈએ."],
  hM3: ["Try D > B and C > A.", "D > B और C > A रखो।", "D > B અને C > A રાખો."],
  gPos: ["{v} is positive", "{v} धनात्मक है", "{v} ધન છે"], gNeg: ["{v} is negative", "{v} ऋणात्मक है", "{v} ઋણ છે"],
  pos: ["positive", "धनात्मक", "ધન"], neg: ["negative", "ऋणात्मक", "ઋણ"],
  rel2: ["twice the 1st", "पहले का दोगुना", "પહેલાથી બમણું"], rel3: ["thrice the 2nd", "दूसरे का तीन गुना", "બીજાથી ત્રણ ગણું"], rel4: ["4 times the 3rd", "तीसरे का चार गुना", "ત્રીજાથી ચાર ગણું"],
  fourthLab: ["4th person gets:", "चौथे को मिला:", "ચોથાને મળ્યા:"], bothLab: ["Both sides give:", "दोनों पक्षों में:", "બંને બાજુ:"], solveLab: ["{v} =", "{v} =", "{v} ="],
  disRule: ["Rule: {v} = {a}", "नियम: {v} = {a}", "નિયમ: {v} = {a}"], disBal: ["Balance: {v} = {b}", "तराज़ू: {v} = {b}", "ત્રાજવું: {v} = {b}"],
  disNo: ["not allowed", "संभव नहीं", "શક્ય નથી"], none: ["No solution", "कोई हल नहीं", "કોઈ ઉકેલ નથી"],
  balTitle: ["Balance moves", "तराज़ू के कदम", "ત્રાજવાનાં પગલાં"], balStart: ["Start", "शुरुआत", "શરૂઆત"],
  storyJS: ["After {n} months, Jahnavi and Sunita have equal savings.", "{n} महीने बाद जाह्नवी और सुनीता की बचत बराबर है।", "{n} મહિના પછી જાહ્નવી અને સુનીતાની બચત સરખી છે."],
  balTake: ["Take {t} off both sides", "दोनों पक्षों से {t} घटाओ", "બંને બાજુથી {t} બાદ કરો"],
  balAdd: ["Add {t} to both sides", "दोनों पक्षों में {t} जोड़ो", "બંને બાજુ {t} ઉમેરો"],
  balDiv: ["Divide both sides by {k}", "दोनों पक्षों को {k} से भाग दो", "બંને બાજુને {k} વડે ભાગો"],
  balFlip: ["Swap the sides", "पक्ष बदलो", "બાજુઓ બદલો"], balSame: ["Same answer!", "वही उत्तर!", "એ જ જવાબ!"],
  balNever: ["{e} is never true", "{e} कभी सही नहीं होता", "{e} ક્યારેય સાચું નથી"], balShares: ["The four shares", "चारों हिस्से", "ચારેય ભાગ"],
  stopWhy: ["No number times 0 gives {n}.", "किसी संख्या का 0 से गुणा {n} नहीं देता।", "કોઈ સંખ્યાનો 0 સાથે ગુણાકાર {n} આપતો નથી."],
  stopT: ["Dividing by zero is not allowed.", "शून्य से भाग नहीं हो सकता।", "શૂન્યથી ભાગ ન થઈ શકે."],
  leftSide: ["Left side", "बायाँ पक्ष", "ડાબી બાજુ"], rightSide: ["Right side", "दायाँ पक्ष", "જમણી બાજુ"],
  coefLab: ["All together:", "कुल मिलाकर:", "કુલ મળીને:"]
});

/* The rounds. 1-4: the book's own equations (pp 176, 184); 5: the plan's A = C case; 6: the Bakhshali sharing, Figure it Out Q14, p 188 (a, twice a, 3 x 2a, 4 x 6a = 132);
   7: the child enters A, B, C, D on four number cards. In round 6 A = 33 is NOT shown: it is what the child works out (the sum of the shares in a's). */
var RR = [
  { A: 5, B: 4, C: 3, D: 8, v: "x", guess: true, steps: ["place", "calc", "verify"] },
  { A: 3, B: -6, C: 2, D: 4, v: "x", guess: true, steps: ["place", "calc", "verify"] },
  { A: 650, B: 4000, C: 500, D: 5050, v: "m", guess: true, story: true, steps: ["place", "calc"] },
  { A: 2, B: 3, C: 4, D: 5, v: "x", guess: true, steps: ["place", "calc", "verify"] },
  { A: 3, B: 2, C: 3, D: 7, v: "x", zero: true, steps: ["place", "calc", "pickWhy"] },
  { A: 33, B: 0, C: 0, D: 132, v: "a", share: [1, 2, 6, 24], rel: [2, 3, 4], steps: ["coef", "solve", "verify"] },
  { free: true, v: "x", steps: ["make"] }
];

var MINUS = "−", MUL = "×", DIV = "÷", NEQ = "≠", ARROW = "→";
var R4K = { A: ["#2F6FBF", "#E3EEFA"], B: ["#E07B00", "#FFEFD6"], C: ["#7C3FBF", "#EFE5FA"], D: ["#1F8A5B", "#DFF3E9"] };   /* ink, tint: the same four colours on the general form, the slots and the placed numbers */
var R4SL = ["D", "B", "A", "C"], R4EH = 124, R4T = 176, R4G = { slots: {}, chips: {}, pad: null, zone: null }, R4Y = 0;   /* R4Y: the room a one-line task card leaves, spent below the equation card */
var R4EDGE = "#B8C4D4";

/* ---------------------------------------------------------------- numbers ---- */
function r4num(n) { return (n < 0 ? MINUS : "") + Math.abs(n); }
function r4par(n) { return n < 0 ? "(" + MINUS + Math.abs(n) + ")" : String(n); }
function r4lin(a, b) { return { a: Q(a), b: Q(b) }; }
function r4V(r, w) {
  if (!r.free) return { A: r.A, B: r.B, C: r.C, D: r.D };
  var o = {}; ["A", "B", "C", "D"].forEach(function (k) { var q = parseQ(w.t[k]); o[k] = q && q.d === 1 ? q.n : null; }); return o;   /* round 7: what the child typed on the four cards */
}
function r4has(V) { return V.A != null && V.B != null && V.C != null && V.D != null; }
function r4x(V) { return !r4has(V) || V.A === V.C ? null : Q(V.D - V.B, V.A - V.C); }
function r4pq(w, k) { return parseQ(w.t[k]); }
function r4isQ(q, n) { return !!q && qEq(q, typeof n === "number" ? Q(n) : n); }
function r4fields(r, id) { return id === "coef" ? ["num"] : id === "solve" ? ["x"] : id === "calc" ? (r.zero ? ["num", "den"] : ["num", "den", "x"]) : id === "verify" ? ["v"] : id === "make" ? ["A", "B", "C", "D", "x"] : []; }
function r4shareStr(r) { return r.share.join(" + "); }
function r4side(V, x, left) { return lEval(left ? r4lin(V.A, V.B) : r4lin(V.C, V.D), x); }
function r4want(r, V, x) { return r.share ? Q(r.share[r.share.length - 1] * qNum(x)) : r4side(V, x, true); }   /* what the verify box must hold: the 4th share, or the value both sides take */
function r4negative(V) { var x = r4x(V); return !!x && qNum(x) < 0; }
function r4ruleFromSlots(w, V) {
  var s = w.slots; if (!s.D || !s.B || !s.A || !s.C) return null;
  var bot = V[s.A] - V[s.C]; return bot === 0 ? null : Q(V[s.D] - V[s.B], bot);
}
function r4allSlots(w) { return !!(w.slots.D && w.slots.B && w.slots.A && w.slots.C); }
function r4anySlot(w) { return !!(w.slots.D || w.slots.B || w.slots.A || w.slots.C); }
function r4nudge(t) { sfx.miss(); say(t, "miss"); }   /* a refused move that is not a wrong answer: it costs no star */
function r4plainRuns(V, v) {   /* the equation with nothing coloured: opening the history card must not give away which number is which */
  var a = [{ t: r4num(V.A), r: 0.1 }, { t: v }];
  if (V.B < 0) a.push({ t: r4num(V.B), l: 0.3 }); else { a.push(r4op("+")); a.push({ t: String(V.B) }); }
  a.push(r4op("=")); a.push({ t: r4num(V.C), r: 0.1 }, { t: v });
  if (V.D < 0) a.push({ t: r4num(V.D), l: 0.3 }); else { a.push(r4op("+")); a.push({ t: String(V.D) }); }
  return a;
}

/* ---------------------------------------------------------------- drawing helpers ---- */
function r4t(g, s, x, y, size, fill, anchor, weight) {
  var t = txt(g, String(s), x, y, { anchor: anchor || "start", fill: fill || C.ink, weight: weight || BOLD });
  t.setAttribute("font-size", Math.max(28, size)); return t;
}
function r4op(t, l, r) { return { t: t, l: l == null ? 0.34 : l, r: r == null ? 0.34 : r }; }
function r4runsW(runs, size) { var s = 0; runs.forEach(function (p) { s += measure(p.t, size) + ((p.l || 0) + (p.r || 0)) * size; }); return s; }
function r4fit(runs, maxw, sizes) { for (var i = 0; i < sizes.length; i++) if (r4runsW(runs, sizes[i]) <= maxw) return sizes[i]; return sizes[sizes.length - 1]; }
function r4runs(g, runs, x0, base, size, o) {   /* a line of text pieces; a piece with k is one of the four numbers: tinted, in its own colour, optionally tagged with its letter */
  o = o || {}; var tot = r4runsW(runs, size), x = o.anchor === "middle" ? x0 - tot / 2 : o.anchor === "end" ? x0 - tot : x0;
  runs.forEach(function (p) {
    var w = measure(p.t, size), px = x + (p.l || 0) * size;
    if (p.k) {
      var kc = R4K[p.k];
      el("rect", { x: px - 8, y: base - size * 0.84, width: w + 16, height: size * 1.12, rx: 12, fill: kc[1], stroke: kc[0], "stroke-width": 2.5 }, g);
      if (o.tags) r4t(g, p.k, px + w / 2, o.tagY != null ? o.tagY : base - size * 0.84 - 10, 31, kc[0], "middle");
    }
    r4t(g, p.t, px, base, size, p.k ? R4K[p.k][0] : (p.fill || C.ink));
    x += w + ((p.l || 0) + (p.r || 0)) * size;
  });
  return tot;
}
function r4frac(g, top, bot, cx, cy, size) {   /* a stacked fraction of two run lists, as on p 184; cy is the bar */
  var w = Math.max(r4runsW(top, size), r4runsW(bot, size)) + 28;
  r4runs(g, top, cx, cy - 12 - 0.28 * size, size, { anchor: "middle" });
  el("line", { x1: cx - w / 2, x2: cx + w / 2, y1: cy, y2: cy, stroke: C.ink, "stroke-width": 4, "stroke-linecap": "round" }, g);
  r4runs(g, bot, cx, cy + 12 + 0.84 * size, size, { anchor: "middle" });
  return w;
}
function r4eqRuns(V, v) {   /* Ax + B = Cx + D with the four numbers tagged; a negative number carries its minus sign inside its own colour */
  var a = [{ t: r4num(V.A), k: "A", r: 0.1 }, { t: v }];
  if (V.B < 0) a.push({ t: r4num(V.B), k: "B", l: 0.3 }); else { a.push(r4op("+")); a.push({ t: String(V.B), k: "B" }); }
  a.push(r4op("="));
  a.push({ t: r4num(V.C), k: "C", r: 0.1 }, { t: v });
  if (V.D < 0) a.push({ t: r4num(V.D), k: "D", l: 0.3 }); else { a.push(r4op("+")); a.push({ t: String(V.D), k: "D" }); }
  return a;
}
function r4shareRuns(r) {   /* a + 2a + 6a + 24a = 132 */
  var a = []; r.share.forEach(function (c, i) { if (i) a.push(r4op("+")); a.push({ t: (c === 1 ? "" : c) + r.v }); });
  a.push(r4op("=")); a.push({ t: String(r.D) }); return a;
}
function r4generalRuns() {   /* Ax + B = Cx + D, the letters in their four colours */
  return [{ t: "A", fill: R4K.A[0] }, { t: "x" }, r4op("+"), { t: "B", fill: R4K.B[0] }, r4op("="), { t: "C", fill: R4K.C[0] }, { t: "x" }, r4op("+"), { t: "D", fill: R4K.D[0] }];
}
function r4ruleRuns(v) {   /* x = (D - B) / (A - C), one line, coloured letters (the history card) */
  return [{ t: v }, r4op("=", 0.3, 0.3), { t: "(", r: 0.14 }, { t: "D", k: "D" }, r4op(MINUS), { t: "B", k: "B" }, { t: ")", l: 0.14 }, r4op("/", 0.2, 0.2), { t: "(", r: 0.14 }, { t: "A", k: "A" }, r4op(MINUS), { t: "C", k: "C" }, { t: ")", l: 0.14 }];
}
function r4card(g, x, y, w, h, o) {
  o = o || {}; return el("rect", { x: x, y: y, width: w, height: h, rx: o.r || 22, fill: o.fill || "#fff", stroke: o.stroke || R4EDGE, "stroke-width": o.sw || 3, filter: o.flat ? null : "url(#fCard)" }, g);
}
function r4E(g, x, y, w, runs, tags) {   /* the large equation display */
  r4card(g, x, y, w, R4EH, { r: 24 });
  var s = r4fit(runs, w - 64, [56, 50, 44, 38, 34]);
  r4runs(g, runs, x + w / 2, tags ? y + 43 + 1.07 * s : y + R4EH / 2 + 0.35 * s, s, { anchor: "middle", tags: tags, tagY: y + 34 });
}
function r4box(g, w, field, x, y, bwid, h, o) {   /* a typed answer box: tap it to make it the one the keypad writes into; what is typed is the child's OWN value */
  o = o || {}; h = h || 76; var act = w.fld === field && !S.closed, bad = w.bad === field, str = w.t[field];
  el("rect", { x: x, y: y, width: bwid, height: h, rx: 20, fill: o.ok ? C.goodPale : "#fff", stroke: bad ? C.coral : (o.ok ? C.good : (act ? C.accent : R4EDGE)), "stroke-width": act || bad ? 6 : 3 }, g);
  if (str) r4t(grp(g, { "data-own": 1 }), str, x + bwid / 2, y + h / 2 + 0.35 * 52, 52, o.ok ? C.goodDark : C.ink, "middle");
  else r4t(g, "?", x + bwid / 2, y + h / 2 + 12, 36, C.inkSoft, "middle", REG);
  var hit = grp(g, {}); el("rect", { x: x, y: y, width: bwid, height: h, fill: "transparent" }, hit);
  mkTap(hit, "f:" + field, "answer box", A(function () { w.fld = field; sfx.tick(); }), S.closed);
}
function r4rowCard(g, x, y, w, h, tint) { r4card(g, x, y, w, h, { r: 22, flat: true, fill: tint || "#fff", stroke: C.hair }); }
function r4body(g, bw, bh, sd) {   /* the calculator body: a light panel over the cloth */
  var gr = el("linearGradient", { id: "r4body", x1: 0, y1: 0, x2: 0, y2: 1 }, sd); el("stop", { offset: 0, "stop-color": "#F7F9FC" }, gr); el("stop", { offset: 1, "stop-color": "#E9EEF5" }, gr);
  el("rect", { x: 16, y: 16, width: bw - 32, height: bh - 32, rx: 20, fill: "url(#r4body)", stroke: "#CBD5E1", "stroke-width": 3 }, g);
}
function r4histChip(g, w, bw) {
  bbtn(g, "hist", "Brahmagupta", bw - 44 - 300, 40, 300, R4EH, w.hist ? tr("histX") : tr("histBtn"), function () { w.hist = !w.hist; w.sel = null; w.drag = null; sfx.tick(); }, { kind: "ghost", selected: !!w.hist, size: "label", sizes: ["label", "micro"] });
}
function r4hist(g, x, y, w, h, v) {   /* the short historical card: secondary, closed by the chip that opened it */
  r4card(g, x, y, w, h, { r: 24 });
  var ts = r4fit([{ t: tr("histT") }], w - 80, [40, 34, 31]); r4t(g, tr("histT"), x + 40, y + 58, ts, C.brand);
  var yy = y + 118; yy = wrapTxt(g, tr("histA"), x + 40, yy, w - 80, { size: "label", lh: 44, fill: C.ink, max: 3 }) + 14;
  yy = wrapTxt(g, tr("histB"), x + 40, yy, w - 80, { size: "label", lh: 44, fill: C.ink, max: 3 });
  var top = [{ t: "D", k: "D" }, r4op(MINUS), { t: "B", k: "B" }], bot = [{ t: "A", k: "A" }, r4op(MINUS), { t: "C", k: "C" }], s = 44, lab = v + " =", wl = measure(lab, 56), wf = Math.max(r4runsW(top, s), r4runsW(bot, s)) + 28;
  var cy = Math.min(y + h - 62, yy + 40 + 0.28 * s), cx = x + w / 2 - (wl + 24 + wf) / 2;   /* the rule stacked, as the book writes it */
  r4t(g, lab, cx, cy + 20, 56, C.ink); r4frac(g, top, bot, cx + wl + 24 + wf / 2, cy, s);
}

/* ---------------------------------------------------------------- the balance panel (after the round) ---- */
function r4fs(s, maxw, sizes, wt) { for (var i = 0; i < sizes.length; i++) if (measure(s, sizes[i], wt) <= maxw) return sizes[i]; return sizes[sizes.length - 1]; }
function r4balLines(r, V, v) {   /* the same equation solved by balance moves: [{d: what we do, e: what is left}] */
  var out = [], x = r4x(V), d = V.A - V.C, cl, cr;
  if (r.share) {
    var sh = r.share.map(function (c) { return (c === 1 ? "" : c) + v; }).join(" + ") + " = " + V.D;
    out.push({ d: tr("balStart"), e: sh });
    out.push({ d: tr("coefLab"), e: V.A + v + " = " + V.D });
    out.push({ d: tr("balDiv", { k: V.A }), e: v + " = " + qStr(x) });
    out.push({ d: tr("balShares"), e: r.share.map(function (c) { return c * qNum(x); }).join(" + ") + " = " + V.D });
    return out;
  }
  cl = r4lin(V.A, V.B); cr = r4lin(V.C, V.D);
  out.push({ d: tr("balStart"), e: lStr(cl, v) + " = " + lStr(cr, v) });
  function mv(m) {
    var isVar = m.a.n !== 0, c = isVar ? m.a : m.b, t = (isVar && Math.abs(c.n) === 1 ? "" : String(Math.abs(c.n))) + (isVar ? v : "");
    cl = lSub(cl, m); cr = lSub(cr, m);
    out.push({ d: tr(c.n > 0 ? "balTake" : "balAdd", { t: t }), e: lStr(cl, v) + " = " + lStr(cr, v) });
  }
  if (d === 0) {
    if (V.C !== 0) mv(r4lin(V.C, 0));
    out.push({ d: tr("balNever", { e: lStr(cl, v) + " = " + lStr(cr, v) }), e: "", none: true });
    out.push({ d: tr("stopWhy", { n: r4num(V.D - V.B) }), e: "" }); return out;
  }
  if (d > 0) { if (V.C !== 0) mv(r4lin(V.C, 0)); if (V.B !== 0) mv(r4lin(0, V.B)); if (d !== 1) out.push({ d: tr("balDiv", { k: d }), e: v + " = " + qStr(x) }); }
  else { if (V.A !== 0) mv(r4lin(V.A, 0)); if (V.D !== 0) mv(r4lin(0, V.D)); if (-d !== 1) out.push({ d: tr("balDiv", { k: -d }), e: qStr(x) + " = " + v }); out.push({ d: tr("balFlip"), e: v + " = " + qStr(x) }); }
  return out;
}
function r4bal(g, x, y, w, h, r, ww) {   /* the side panel: the balance moves, and the rule's answer beside the balance answer */
  var V = r4V(r, ww), v = r.v, lines = r4balLines(r, V, v), xq = r4x(V), wide = w >= 1200, ttl = r.story && xq ? tr("storyJS", { n: qStr(xq) }) : tr("balTitle");
  r4card(g, x, y, w, h, { r: 24 });
  r4t(g, ttl, x + 32, y + 50, r4fs(ttl, wide ? w - 470 : w - 64, [34, 31]), C.accentDark);
  var descW = wide ? 400 : 440, resX = x + 32 + descW + 20, resW = (wide ? x + w - 32 - 410 : x + w - 32) - resX, yy = y + 104;
  lines.forEach(function (ln) {
    if (ln.d) r4t(g, ln.d, x + 32, yy, r4fs(ln.d, descW, [31, 28], REG), C.inkSoft, "start", REG);
    if (ln.e) r4t(g, ln.e, resX, yy, r4fs(ln.e, resW, [38, 34, 31]), C.ink);
    if (ln.none) r4t(g, tr("none"), x + 32 + descW + 20, yy, 38, C.coralDark);
    yy += 48;
  });
  if (wide) {
    var cx = x + w - 32 - 380;
    el("rect", { x: cx - 24, y: y + 24, width: 2, height: h - 48, fill: C.hair }, g);
    pill2(g, cx, y + 60, 380, 60, tr("disRule", { v: v, a: xq ? qStr(xq) : tr("disNo") }), { size: "label", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    pill2(g, cx, y + 136, 380, 60, tr("disBal", { v: v, b: xq ? qStr(xq) : tr("none") }), { size: "label", fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    tickMark(g, cx + 30, y + 240, 26, C.good); r4t(g, tr("balSame"), cx + 62, y + 250, r4fs(tr("balSame"), 320, [31, 28]), C.goodDark);
  }
}

/* ---------------------------------------------------------------- the keypad column (Calc, Coef, Solve, Verify, Make) ---- */
function r4key(w, r, id, k) {
  var fs = r4fields(r, id); if (!fs.length) return;
  if (k === ARROW) { w.fld = fs[(Math.max(0, fs.indexOf(w.fld)) + 1) % fs.length]; sfx.tick(); return; }
  if (fs.indexOf(w.fld) < 0) w.fld = fs[0];
  w.t[w.fld] = typeKey(w.t[w.fld], k, { max: id === "make" && w.fld !== "x" ? 3 : 6, neg: true, frac: id === "make" && w.fld === "x" }); w.bad = null; sfx.tick();
  if (id === "make") { var V = r4V(r, w); if (V.A != null && V.A === V.C) say(tr("mZero"), "miss"); }   /* A = C is refused WITH the reason, and costs nothing */
}
function r4pad(g, bw, bh, w, r, id) {
  var keys = ["1", "2", "3", "back", "4", "5", "6", MINUS, "7", "8", "9", ARROW, "0"].concat(id === "make" ? ["/"] : []), px = bw - 44 - 440, py = Math.max(30, (bh - 440) / 2);
  R4G.pad = [px, py];
  keypad(g, px, py, { keys: keys, cols: 4, kw: 104, kh: 104, gap: 8, off: S.closed, onKey: function (k) { r4key(w, r, id, k); } });
}
function r4cols(bw) { return { x0: 44, lw: bw - 44 - 440 - 28 - 44 }; }

/* ---------------------------------------------------------------- step: place (guess the sign on the line, then drag the four numbers out of the equation into the rule) ---- */
function r4slotAt(x, y) {
  for (var i = 0; i < R4SL.length; i++) { var s = R4G.slots[R4SL[i]]; if (s && x >= s.x - 14 && x <= s.x + s.w + 14 && y >= s.y - 14 && y <= s.y + s.h + 14) return R4SL[i]; }
  return null;
}
function r4put(w, k, s, from) {   /* k goes into slot s; what was there goes back to the equation, or swaps into the slot k came from */
  var old = w.slots[s];
  R4SL.forEach(function (t) { if (w.slots[t] === k) w.slots[t] = null; });
  w.slots[s] = k; if (old && old !== k && from) w.slots[from] = old;
  w.sel = null; w.dis = null; w.dp = false; sfx.pop();   /* the marks of the last miss are about THAT arrangement: touching a number clears them, so nothing is judged live */
}
function r4parts(V, v, s) {   /* the equation as pieces left to right: four number tiles, the letter, + and = : [{t:"tile"|"txt"|"gap", w}] */
  var P = [], tot = 0;
  function add(o) { P.push(o); tot += o.w; }
  function tile(k) { var tx = r4num(V[k]); add({ t: "tile", k: k, tx: tx, w: Math.max(112, measure(tx, s) + 44) }); }
  function sp(n) { add({ t: "gap", w: n * s }); }
  function word(str, l, r) { add({ t: "txt", s: str, l: l * s, w: measure(str, s) + (l + r) * s }); }
  tile("A"); sp(0.1); word(v, 0, 0);
  if (V.B < 0) { sp(0.25); tile("B"); } else { word("+", 0.34, 0.34); tile("B"); }
  word("=", 0.34, 0.34);
  tile("C"); sp(0.1); word(v, 0, 0);
  if (V.D < 0) { sp(0.25); tile("D"); } else { word("+", 0.34, 0.34); tile("D"); }
  return { P: P, tot: tot, s: s };
}
function r4eqPlace(fig, V, v, x0, y0, cw) {   /* the equation card for the place step: the general form above, the child's equation below as four tiles. Records the tile boxes. */
  var Lo, i, sizes = [56, 50, 44, 38], cyT = y0 + 124;
  r4card(fig, x0, y0, cw, 170, { r: 24 });
  r4runs(fig, r4generalRuns(), x0 + cw / 2, y0 + 48, 36, { anchor: "middle" });
  for (i = 0; i < sizes.length; i++) { Lo = r4parts(V, v, sizes[i]); if (Lo.tot <= cw - 56) break; }
  var x = x0 + cw / 2 - Lo.tot / 2;
  Lo.P.forEach(function (p) {
    if (p.t === "tile") R4G.chips[p.k] = { x: x + p.w / 2, y: cyT, w: p.w, h: 80, s: Lo.s, tx: p.tx };
    else if (p.t === "txt") r4t(fig, p.s, x + p.l, cyT + 0.35 * Lo.s, Lo.s, C.ink);
    x += p.w;
  });
}
function r4tilePaint(g, cx, cy, tw, th, tx, s, o) {   /* one number tile: white (still in the equation), tinted (in a slot), dashed (being carried) */
  o = o || {}; var kc = o.slot ? R4K[o.slot] : null;
  el("rect", { x: cx - tw / 2, y: cy - th / 2, width: tw, height: th, rx: 20, fill: o.ghost ? "none" : (kc ? kc[1] : "#fff"), stroke: o.ghost ? C.hair : (kc ? kc[0] : (o.sel ? C.accentDark : "#98A6B8")), "stroke-width": o.sel ? 8 : 4, "stroke-dasharray": o.ghost ? "10 9" : null, filter: !kc && !o.ghost ? "url(#fCard)" : null }, g);
  if (!o.ghost) r4t(g, tx, cx, cy + 0.35 * s, s, kc ? kc[0] : C.ink, "middle");
  if (kc && !o.ghost) { el("circle", { cx: cx - tw / 2 + 14, cy: cy - th / 2 + 2, r: 19, fill: kc[0] }, g); r4t(g, o.slot, cx - tw / 2 + 14, cy - th / 2 + 13, 31, "#fff", "middle"); }
}
function r4tiles(g, V, w, live) {   /* the four tiles of the equation, drawn LAST so a press on one is not swallowed; a tile already in a slot is tinted with that slot's colour */
  ["A", "B", "C", "D"].forEach(function (k) {
    var c = R4G.chips[k], slot = null, moving = !!(w.drag && !w.drag.from && w.drag.k === k);
    R4SL.forEach(function (s) { if (w.slots[s] === k && !(w.drag && w.drag.from === s)) slot = s; });
    var can = live && !w.hist && !S.closed && !slot && !moving, gg = grp(g, can ? { "data-drag": "c:" + k } : {});
    r4tilePaint(gg, c.x, c.y, c.w, c.h, c.tx, c.s, { slot: slot, ghost: moving, sel: w.sel === k });
    if (can) el("rect", { x: c.x - Math.max(c.w, 112) / 2, y: c.y - 52, width: Math.max(c.w, 112), height: 104, fill: "transparent" }, gg);
  });
}
function r4zone(g, bw, w, ty) {   /* the sign guess: TAP the number line, left of 0 = negative, right of 0 = positive. The pin that appears is the child's own guess. */
  var x0 = 612, x1 = bw - 44, zx = (x0 + x1) / 2, y0 = ty - 6, h = 176, ly = ty + 62, v = roundOf().v;
  R4G.zone = { x0: x0, x1: x1, y0: y0 + R4Y, y1: y0 + h + R4Y, zx: zx, ly: ly + R4Y };
  [["neg", x0, zx - 6, "gNeg"], ["pos", zx + 6, x1, "gPos"]].forEach(function (z) {
    var sel = w.guess === z[0];
    el("rect", { x: z[1], y: y0, width: z[2] - z[1], height: h, rx: 24, fill: sel ? C.accentPale : "#fff", stroke: sel ? C.accent : R4EDGE, "stroke-width": sel ? 6 : 3 }, g);
    r4t(g, tr(z[3], { v: v }), (z[1] + z[2]) / 2, y0 + h - 22, 32, sel ? C.accentDark : C.inkSoft, "middle");
  });
  el("line", { x1: x0 + 34, x2: x1 - 34, y1: ly, y2: ly, stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round" }, g);
  el("path", { d: "M" + (x0 + 24) + " " + ly + " L" + (x0 + 52) + " " + (ly - 14) + " L" + (x0 + 52) + " " + (ly + 14) + " Z", fill: C.ink }, g);
  el("path", { d: "M" + (x1 - 24) + " " + ly + " L" + (x1 - 52) + " " + (ly - 14) + " L" + (x1 - 52) + " " + (ly + 14) + " Z", fill: C.ink }, g);
  el("line", { x1: zx, x2: zx, y1: ly - 22, y2: ly + 22, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, g);
  r4t(g, "0", zx, ly + 66, 40, C.ink, "middle");
  if (w.guess) {
    var px = clampN(w.gx, x0 + 60, x1 - 60), pg = grp(g, { "data-own": 1 });
    el("line", { x1: px, x2: px, y1: ly - 30, y2: ly, stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, pg);
    el("circle", { cx: px, cy: ly - 58, r: 28, fill: C.accent }, pg); r4t(pg, v, px, ly - 47, 31, "#fff", "middle");
    el("circle", { cx: px, cy: ly, r: 8, fill: C.accent }, pg);
  }
}
function r4place(g0, bw, bh, r, w) {
  var V = r4V(r, w), v = r.v, sw = 170, sh = 76, gap = 60, ty = 222, sx0 = 154, sx1 = sx0 + sw + gap, barY = ty + sh + 9, cw = bw - 88 - 312, fig = grp(g0, { "data-fig": 1 });
  r4histChip(g0, w, bw);
  if (w.hist) { r4card(fig, 44, 40, cw, R4EH, { r: 24 }); r4runs(fig, r4plainRuns(V, v), 44 + cw / 2, 40 + R4EH / 2 + 0.35 * 50, 50, { anchor: "middle" }); r4hist(g0, 44, R4T, bw - 88, bh - 40 - R4T, v); return; }
  r4eqPlace(fig, V, v, 44, 40, cw);
  var g = grp(g0, { transform: "translate(0," + R4Y + ")" }), rg = grp(g, { "data-fig": 1 });   /* everything below the equation card slides down by R4Y; R4G keeps BOARD coordinates for the hit tests */
  var pos = { D: [sx0, ty], B: [sx1, ty], A: [sx0, ty + sh + 18], C: [sx1, ty + sh + 18] };
  r4t(rg, v + " =", 44, barY + 20, 56, C.ink);
  el("line", { x1: sx0 - 12, x2: sx1 + sw + 12, y1: barY, y2: barY, stroke: C.ink, "stroke-width": 5, "stroke-linecap": "round" }, rg);
  r4t(rg, MINUS, (sx0 + sw + sx1) / 2, ty + sh / 2 + 20, 56, C.ink, "middle"); r4t(rg, MINUS, (sx0 + sw + sx1) / 2, ty + sh + 18 + sh / 2 + 20, 56, C.ink, "middle");
  R4SL.forEach(function (s) {
    var p = pos[s], k = w.slots[s], away = !!(w.drag && w.drag.from === s), full = !!k && !away, wrong = !!(w.dis && full && w.dis[s] === k);
    R4G.slots[s] = { x: p[0], y: p[1] + R4Y, w: sw, h: sh };
    el("rect", { x: p[0], y: p[1], width: sw, height: sh, rx: 20, fill: full ? R4K[s][1] : "#fff", stroke: wrong ? C.coral : R4K[s][0], "stroke-width": wrong ? 7 : 4, "stroke-dasharray": full ? null : "10 9" }, rg);
    if (!full) r4t(rg, s, p[0] + sw / 2, p[1] + sh / 2 + 15, 44, R4K[s][0], "middle").setAttribute("opacity", 0.6);
    else {
      var og = grp(rg, { "data-own": 1 });
      r4t(og, s, p[0] + 26, p[1] + 32, 31, R4K[s][0], "middle");
      var tx = (s === "B" || s === "C") ? r4par(V[k]) : r4num(V[k]), sz = r4fs(tx, sw - 78, [44, 38, 32]);
      r4t(og, tx, p[0] + 52 + (sw - 52) / 2, p[1] + sh / 2 + 0.35 * sz, sz, R4K[s][0], "middle");
    }
  });
  if (r.guess) r4zone(rg, bw, w, ty);
  if (w.dis && w.dp) {   /* the rule the child built does not fit the equation: said with THEIR number, never the true answer */
    var py = bh - 40 - 76 - R4Y, msg = w.dq ? tr("disMiss", { v: v, a: w.dq }) : tr("disZero");
    el("rect", { x: 44, y: py, width: bw - 88, height: 76, rx: 22, fill: "#FDECE8", stroke: C.coral, "stroke-width": 3 }, g);
    r4t(grp(g, { "data-own": 1 }), msg, 72, py + 49, r4fs(msg, bw - 88 - 56, [34, 31]), C.coralDark);
  }
  /* every handle LAST: the numbers in the slots, the four tiles of the equation, the one being carried */
  R4SL.forEach(function (s) {
    if (w.slots[s] && !(w.drag && w.drag.from === s)) { var p = R4G.slots[s], hh = grp(g, { "data-drag": "s:" + s }); el("rect", { x: p.x, y: p.y - R4Y, width: p.w, height: p.h, fill: "transparent" }, hh); }
  });
  r4tiles(g0, V, w, true);
  if (w.drag) { var dk = w.drag.k, c = R4G.chips[dk], dg = grp(g0, { "pointer-events": "none", "data-own": 1 }); r4tilePaint(dg, w.drag.x, w.drag.y, c.w, 80, c.tx, c.s, {}); }
}

/* ---------------------------------------------------------------- steps: calc, solve, verify (keypad on the right) ---- */
function r4row(g, x0, ry, lw, runs, field, w, boxW, o) {
  o = o || {}; var bx = x0 + lw - 16 - boxW, rg = grp(g, o.own ? { "data-own": 1 } : {});
  r4rowCard(rg, x0, ry, lw, 88);
  var s = r4fit(runs, (field ? bx : x0 + lw) - (x0 + 24) - 20, [44, 40, 36, 32]);
  r4runs(rg, runs, x0 + 24, ry + 44 + 0.35 * s, s);
  if (field) r4box(g, w, field, bx, ry + 6, boxW, 76);
}
function r4calc(g0, bw, bh, r, w) {
  var V = r4V(r, w), v = r.v, cl = r4cols(bw), x0 = cl.x0, lw = cl.lw, nq = r4pq(w, "num"), dq = r4pq(w, "den"), i, fg = grp(g0, { "data-fig": 1 });
  r4E(fg, x0, 40, lw, r4eqRuns(V, v), true);
  var g = grp(fg, { transform: "translate(0," + R4Y + ")" });
  var rows = [
    { f: "num", runs: [{ t: "D", k: "D" }, r4op(MINUS), { t: "B", k: "B" }, r4op("=", 0.3, 0.3), { t: r4num(V.D), k: "D" }, r4op(MINUS), { t: r4par(V.B), k: "B" }, r4op("=", 0.3, 0.1)] },
    { f: "den", runs: [{ t: "A", k: "A" }, r4op(MINUS), { t: "C", k: "C" }, r4op("=", 0.3, 0.3), { t: r4num(V.A), k: "A" }, r4op(MINUS), { t: r4par(V.C), k: "C" }, r4op("=", 0.3, 0.1)] }
  ];
  var xr = nq && dq ? [{ t: v }, r4op("=", 0.3, 0.3), { t: qStr(nq) }, r4op(DIV), { t: dq.n < 0 ? "(" + qStr(dq) + ")" : qStr(dq) }, r4op("=", 0.3, 0.1)]
    : [{ t: v }, r4op("=", 0.3, 0.3), { t: "(", r: 0.14 }, { t: "D", k: "D" }, r4op(MINUS), { t: "B", k: "B" }, { t: ")", l: 0.14 }, r4op(DIV), { t: "(", r: 0.14 }, { t: "A", k: "A" }, r4op(MINUS), { t: "C", k: "C" }, { t: ")", l: 0.14 }, r4op("=", 0.3, 0.1)];
  for (i = 0; i < 2; i++) r4row(g, x0, R4T + i * 98, lw, rows[i].runs, rows[i].f, w, 190);
  if (r.zero) r4row(g, x0, R4T + 196, lw, xr.slice(0, xr.length - 1), null, w, 0, { own: !!(nq && dq) });   /* the division is only drawn: what happens to it is the next step's question */
  else r4row(g, x0, R4T + 196, lw, xr, "x", w, 190, { own: !!(nq && dq) });
  r4pad(g0, bw, bh, w, r, "calc");
}
function r4bars(g, x0, y0, lw, r, v1, ph) {   /* Figure it Out Q14: four bars of blocks, one block = one a; the captions say how each person's share is made from the one before. ph = the pitch of a row */
  var capW = 390, unit = (lw - capW - 10) / 24, j;
  r.share.forEach(function (c, i2) {
    var y = y0 + i2 * ph, cap = i2 === 0 ? v1 : tr("rel" + (i2 + 1));
    el("circle", { cx: x0 + 34, cy: y + ph / 2 - 2, r: 21, fill: C.accent }, g); r4t(g, String(i2 + 1), x0 + 34, y + ph / 2 + 9, 31, "#fff", "middle");
    r4t(g, cap, x0 + 70, y + ph / 2 + 9, r4fs(cap, capW - 80, [31]), C.ink);
    for (j = 0; j < c; j++) el("rect", { x: x0 + capW + j * unit, y: y + 5, width: unit - 3.5, height: ph - 14, rx: 5, fill: i2 === 0 ? C.accent : C.accentLight }, g);
  });
}
function r4coef(g0, bw, bh, r, w) {
  var cl = r4cols(bw), x0 = cl.x0, lw = cl.lw, v = r.v, fg = grp(g0, { "data-fig": 1 });
  r4card(fg, x0, 40, lw, R4EH, { r: 24 });
  var runs = [{ t: v }, r4op("=", 0.3, 0.3), { t: String(r.D) }], bwid = 200, by = 40 + (R4EH - 84) / 2, tw = bwid + 14 + r4runsW(runs, 56), sx = x0 + lw / 2 - tw / 2;   /* [ ? ] a = 132 : the child's number goes in front of a */
  r4box(fg, w, "num", sx, by, bwid, 84);
  r4runs(fg, runs, sx + bwid + 14, 40 + R4EH / 2 + 0.35 * 56, 56);
  r4bars(grp(fg, { transform: "translate(0," + R4Y + ")" }), x0, R4T, lw, r, v, 70);
  r4pad(g0, bw, bh, w, r, "coef");
}
function r4solve(g0, bw, bh, r, w) {   /* 33a = 132 : divide */
  var cl = r4cols(bw), x0 = cl.x0, lw = cl.lw, v = r.v, fg = grp(g0, { "data-fig": 1 });
  r4E(fg, x0, 40, lw, [{ t: r.A + v }, r4op("="), { t: String(r.D) }], false);
  var g = grp(fg, { transform: "translate(0," + R4Y + ")" });
  r4bars(g, x0, R4T, lw, r, v, 54);
  var ry = R4T + 4 * 54 + 12, lab = tr("solveLab", { v: v });
  r4rowCard(g, x0, ry, lw, 88); r4t(g, lab, x0 + 24, ry + 44 + 17, 48, C.ink);
  r4box(g, w, "x", x0 + 24 + measure(lab, 48) + 24, ry + 6, 190, 76);
  r4pad(g0, bw, bh, w, r, "solve");
}
function r4subRuns(V, xq, left) {   /* A x + B with the answer put in: 5 x 2 + 4 */
  var a = left ? V.A : V.C, b = left ? V.B : V.D, k1 = left ? "A" : "C", k2 = left ? "B" : "D", xs = xq.n < 0 ? "(" + qStr(xq) + ")" : qStr(xq);
  var runs = [{ t: r4num(a), k: k1 }, r4op(MUL, 0.2, 0.2), { t: xs }];
  if (b < 0) runs.push({ t: r4num(b), k: k2, l: 0.3 }); else { runs.push(r4op("+")); runs.push({ t: String(b), k: k2 }); }
  return runs;
}
function r4verify(g0, bw, bh, r, w) {
  var V = r4V(r, w), v = r.v, xq = r4x(V), cl = r4cols(bw), x0 = cl.x0, lw = cl.lw, fg = grp(g0, { "data-fig": 1 });
  r4E(fg, x0, 40, lw, r.share ? r4shareRuns(r) : r4eqRuns(V, v), !r.share);
  var g = grp(fg, { transform: "translate(0," + R4Y + ")" });
  if (r.share) {   /* the 4th person's share: the bars again, the first one now carrying the child's own a */
    r4bars(g, x0, R4T, lw, r, v + " = " + qStr(xq), 54);
    r4row(g, x0, R4T + 4 * 54 + 12, lw, [{ t: tr("fourthLab") }], "v", w, 190);
  } else {
    [true, false].forEach(function (left, i) {
      var ry = R4T + i * 98, lab = tr(left ? "leftSide" : "rightSide"), lwid = Math.min(220, measure(lab, 31, REG) + 24), runs = r4subRuns(V, xq, left);
      r4rowCard(g, x0, ry, lw, 88);
      r4t(g, lab, x0 + 24, ry + 44 + 11, 31, C.inkSoft, "start", REG);
      var s = r4fit(runs, x0 + lw - 24 - (x0 + 24 + lwid), [44, 40, 36, 32]);
      r4runs(g, runs, x0 + 24 + lwid, ry + 44 + 0.35 * s, s);
    });
    r4row(g, x0, R4T + 196, lw, [{ t: tr("bothLab") }], "v", w, 190);
  }
  r4pad(g0, bw, bh, w, r, "verify");
}

/* ---------------------------------------------------------------- step: pickWhy (round 5), make (round 7) and the closed view ---- */
function r4why(g0, bw, bh, r, w) {
  var V = r4V(r, w), v = r.v, fg = grp(g0, { "data-fig": 1 });
  r4E(fg, 44, 40, bw - 88 - 312, r4eqRuns(V, v), true); r4histChip(g0, w, bw);
  if (w.hist) { r4hist(fg, 44, R4T, bw - 88, bh - 40 - R4T, v); return; }
  var ch = Math.min(300, bh - 40 - R4T), cy = R4T + R4Y / 2 + ch / 2, s = 48;
  r4card(fg, 44, R4T + R4Y / 2, bw - 88, ch, { r: 24 });
  var t1 = [{ t: r4num(V.D), k: "D" }, r4op(MINUS), { t: r4par(V.B), k: "B" }], b1 = [{ t: r4num(V.A), k: "A" }, r4op(MINUS), { t: r4par(V.C), k: "C" }];
  var t2 = [{ t: r4num(V.D - V.B) }], b2 = [{ t: r4num(V.A - V.C) }], w1 = r4fracW(t1, b1, s), w2 = r4fracW(t2, b2, s), lab = v + " =", wl = measure(lab, 56);
  var tot = wl + 24 + w1 + 24 + measure("=", 56) + 24 + w2, cx = 44 + (bw - 88) / 2 - tot / 2;
  r4t(fg, lab, cx, cy + 20, 56, C.ink); cx += wl + 24;
  r4frac(fg, t1, b1, cx + w1 / 2, cy, s); cx += w1 + 24;
  r4t(fg, "=", cx, cy + 20, 56, C.ink); cx += measure("=", 56) + 24;
  r4frac(fg, t2, b2, cx + w2 / 2, cy, s);
}
function r4fracW(top, bot, size) { return Math.max(r4runsW(top, size), r4runsW(bot, size)) + 28; }
function r4make(g0, bw, bh, r, w) {   /* round 7: four number cards A B C D that the child fills on the keypad; the equation is built from them; nothing is computed until Check */
  var cl = r4cols(bw), x0 = cl.x0, lw = cl.lw, v = r.v, fg = grp(g0, { "data-fig": 1 });
  var s = 56, cw = 124, ch = 108, g = fg;
  r4card(g, x0, 40, lw, 170, { r: 24 });
  var parts = [["A", null], [null, v], ["+", null], ["B", null], ["=", null], ["C", null], [null, v], ["+", null], ["D", null]], tot = 0, i;
  parts.forEach(function (p) { tot += p[0] && p[0].length === 1 && "ABCD".indexOf(p[0]) >= 0 ? cw : measure(p[0] || p[1], s) + 40; });
  var x = x0 + lw / 2 - tot / 2, cy = 40 + 85;
  parts.forEach(function (p) {
    var k = p[0] && "ABCD".indexOf(p[0]) >= 0 && p[0].length === 1 ? p[0] : null;
    if (k) {
      var kc = R4K[k], act = w.fld === k && !S.closed, bad = w.bad === k, str = w.t[k], hg = grp(g, {});
      el("rect", { x: x, y: cy - ch / 2, width: cw, height: ch, rx: 22, fill: kc[1], stroke: bad ? C.coral : kc[0], "stroke-width": act || bad ? 8 : 4 }, hg);
      if (str) { var og = grp(hg, { "data-own": 1 }); r4t(og, str, x + cw / 2 + 8, cy + 0.35 * 56, 56, kc[0], "middle"); }
      else r4t(hg, k, x + cw / 2, cy + 16, 44, kc[0], "middle").setAttribute("opacity", 0.55);
      el("circle", { cx: x + 14, cy: cy - ch / 2 + 2, r: 19, fill: kc[0] }, hg); r4t(hg, k, x + 14, cy - ch / 2 + 13, 31, "#fff", "middle");
      el("rect", { x: x, y: cy - ch / 2, width: cw, height: ch, fill: "transparent" }, hg);
      mkTap(hg, "f:" + k, "number card " + k, A((function (kk) { return function () { w.fld = kk; sfx.tick(); }; })(k)), S.closed);
      x += cw;
    } else { var t = p[0] || p[1]; r4t(g, t, x + 20, cy + 0.35 * s, s, C.ink); x += measure(t, s) + 40; }
  });
  /* the rule, stacked as in the book, below the cards: the child knows it from the page; the work is deciding the signs */
  var top = [{ t: "D", k: "D" }, r4op(MINUS), { t: "B", k: "B" }], bot = [{ t: "A", k: "A" }, r4op(MINUS), { t: "C", k: "C" }], fs = 60, wf = r4fracW(top, bot, fs), lab = v + " =", wl = measure(lab, 60), ry = 350 + R4Y;
  var eqw = measure("=", 60), rx = x0 + lw / 2 - (wl + 24 + wf + 24 + eqw + 24 + 190) / 2, rg = grp(fg, {});
  r4t(rg, lab, rx, ry + 21, 60, C.ink); r4frac(rg, top, bot, rx + wl + 24 + wf / 2, ry, fs);
  r4t(rg, "=", rx + wl + 24 + wf + 24, ry + 21, 60, C.ink); r4box(fg, w, "x", rx + wl + 24 + wf + 24 + eqw + 24, ry - 42, 190, 84);   /* the child works x out: the tool only checks it */
  r4pad(g0, bw, bh, w, r, "make");
}
function r4closed(g0, bw, bh, r, w) {   /* the round is over: the equation with its four numbers named, then the balance moves beside the rule's answer */
  var V = r4V(r, w), v = r.v, fg = grp(g0, { "data-fig": 1 });
  r4E(fg, 44, 40, bw - 88 - 312, r.share ? r4shareRuns(r) : r4eqRuns(V, v), !r.share); r4histChip(g0, w, bw);
  if (w.hist) r4hist(fg, 44, R4T, bw - 88, bh - 40 - R4T, v); else r4bal(fg, 44, R4T, bw - 88, bh - 40 - R4T, r, w);
}

/* ---------------------------------------------------------------- the engine ---- */
function r4correct(r, id, w) {   /* put the CURRENT step's typed / placed state right (used by reveal and by the check scripts' solve) */
  var V = r4V(r, w), x = r4x(V), top = V.D - V.B, bot = V.A - V.C;
  if (id === "place") { w.slots = { D: "D", B: "B", A: "A", C: "C" }; w.guess = w.guess || (x && qNum(x) < 0 ? "neg" : "pos"); if (!w.gx) w.gx = w.guess === "neg" ? 800 : 1200; w.dis = null; w.dp = false; w.sel = null; w.drag = null; }
  else if (id === "coef") w.t.num = String(V.A);
  else if (id === "solve") w.t.x = qStr(x);
  else if (id === "calc") { w.t.num = r4num(top); w.t.den = r4num(bot); if (!r.zero) w.t.x = qStr(x); }
  else if (id === "verify") w.t.v = qStr(r4want(r, V, x));
  else if (id === "make") w.t = { num: "", den: "", x: "−1", l: "", r: "", v: "", A: "2", B: "3", C: "4", D: "5" };
  w.bad = null;
}
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    return { slots: { D: null, B: null, A: null, C: null }, guess: null, gx: 0, sel: null, drag: null, fld: r.free ? "A" : "num", t: { num: "", den: "", x: "", l: "", r: "", v: "", A: "", B: "", C: "", D: "" }, bad: null, dis: null, dp: false, dq: "", hist: false };
  },
  onStep: function (r, id, w) { w.dis = null; w.dp = false; w.sel = null; w.drag = null; w.hist = false; w.bad = null; var fs = r4fields(r, id); w.fld = fs.length ? fs[0] : "num"; },
  task: function (r, id, w) {
    var x = r4x(r4V(r, w)), xs = x ? qStr(x) : "";
    if (id === "place") return tr(r.guess ? "tPlace" : "tPlace0", { v: r.v });
    if (id === "coef") return tr("tCoef", { v: r.v });
    if (id === "solve") return tr("tSolve", { v: r.v });
    if (id === "calc") return tr(r.zero ? "tCalc0" : "tCalc", { v: r.v });
    if (id === "verify") return tr(r.share ? "tShare" : "tVerify", { v: r.v, x: xs });
    if (id === "pickWhy") return tr("tWhy");
    return tr("tMake", { v: r.v });
  },
  say: function (r, id, w) {
    var x = r4x(r4V(r, w)), xs = x ? qStr(x) : "";
    if (id === "place") return tr(r.guess ? "sPlace" : "sPlace0", { v: r.v });
    if (id === "coef") return tr("sCoef");
    if (id === "solve") return tr("sSolve", { v: r.v });
    if (id === "calc") return tr("sCalc");
    if (id === "verify") return tr(r.share ? "sShare" : "sVerify", { v: r.v, x: xs });
    if (id === "pickWhy") return tr("sWhy");
    return tr("sMake");
  },
  ready: function (r, id, w) {
    if (id === "place") return r4allSlots(w) && (!r.guess || !!w.guess);
    var fs = r4fields(r, id), ok = fs.every(function (f) { return !!r4pq(w, f); });
    if (id === "make") { var V = r4V(r, w); return ok && r4has(V) && V.A !== V.C; }   /* all five boxes filled, and A is not C */
    return ok;
  },
  judge: function (r, id, w) {
    var V = r4V(r, w), x = r4x(V), top = V.D - V.B, bot = V.A - V.C, q;
    w.bad = null;
    if (id === "place") {
      var off = false; R4SL.forEach(function (s) { var k = w.slots[s]; if (!k || V[k] !== V[s]) off = true; });
      if (!off) { w.dis = null; w.dp = false; return null; }
      var rv = r4ruleFromSlots(w, V), same = !!(rv && x && qEq(rv, x)); w.dis = {}; R4SL.forEach(function (s) { var k = w.slots[s]; if (!k || V[k] !== V[s]) w.dis[s] = k; });
      w.dp = !same; w.dq = rv ? qStr(rv) : ""; return { kind: "slots", same: same };   /* what the child's own rule gives is stored NOW; moving a number later does not recompute it */
    }
    if (id === "coef") { if (r4isQ(r4pq(w, "num"), V.A)) return null; w.bad = "num"; return { kind: "coef" }; }
    if (id === "solve") { if (r4isQ(r4pq(w, "x"), x)) return null; w.bad = "x"; return { kind: "solve" }; }
    if (id === "calc") {
      q = r4pq(w, "num"); if (!r4isQ(q, top)) { w.bad = "num"; return { kind: V.B < 0 && r4isQ(q, V.D + V.B) ? "numsign" : "num" }; }
      if (!r4isQ(r4pq(w, "den"), bot)) { w.bad = "den"; return { kind: "den" }; }
      if (!r.zero && !r4isQ(r4pq(w, "x"), x)) { w.bad = "x"; return { kind: "x" }; }
      return null;
    }
    if (id === "verify") { if (r4isQ(r4pq(w, "v"), r4want(r, V, x))) return null; w.bad = "v"; return { kind: "v" }; }
    if (id === "make") {   /* the child works x out: first it must be the rule's value (never printed), then it must be negative */
      var tq = r4pq(w, "x"); if (!x || !r4isQ(tq, x)) { w.bad = "x"; return { kind: "x" }; }
      return qNum(x) < 0 ? null : { kind: "target", x: qStr(tq) };
    }
    return null;
  },
  reveal: function (r, id, w) { r4correct(r, id, w); },
  pick: function () { return { opts: [tr("oW0"), tr("oW1"), tr("oW2")], ans: tr("oW1") }; },
  truth: function (r) { var x = r4x(r4V(r, S.w)); return r.free ? "x < 0" : (x ? r.v + " = " + qStr(x) : tr("none")); },
  msg: function (r, id, kind, j) {
    var w = S.w, V = r4V(r, w), x = r4x(V), top = V.D - V.B, bot = V.A - V.C, v = r.v, xs = x ? qStr(x) : "";
    if (id === "place") return kind === "right" ? tr("rPlace") : kind === "ans" ? tr("ansPlace") : tr(j && j.same ? "missPlaceSame" : "missPlace");
    if (id === "coef") return kind === "right" ? tr("rCoef", { n: V.A, v: v, d: V.D }) : kind === "ans" ? tr("ansCoef", { l: r4shareStr(r), n: V.A, v: v, d: V.D }) : tr("mCoef");
    if (id === "solve") return kind === "right" ? tr("rSolve", { v: v, x: xs }) : kind === "ans" ? tr("ansSolve", { d: V.D, n: V.A, x: xs }) : tr("mSolve", { d: V.D, n: V.A });
    if (id === "calc") {
      if (r.zero) return kind === "miss" ? tr(j && j.kind === "den" ? "mDen" : "mNum") : kind === "ans" ? tr("ansCalc0", { n: r4num(top) }) : tr("rZero");
      if (kind === "right") {
        if (!r.guess || !w.guess) return tr("rCalc", { v: v, x: xs });
        var neg = qNum(x) < 0, ok = (w.guess === "neg") === neg;
        return ok ? tr("rCalcOk", { v: v, x: xs, s: tr(neg ? "neg" : "pos") }) : tr("rCalcNo", { v: v, x: xs, s: tr(neg ? "neg" : "pos"), g: tr(w.guess === "neg" ? "neg" : "pos") });
      }
      if (kind === "ans") return tr("ansCalc", { n: r4num(top), d: r4num(bot), v: v, x: xs });
      if (j && j.kind === "numsign") return tr("hP3n", { b: r4num(V.B), d: r4num(V.D) });
      return tr(j && j.kind === "den" ? "mDen" : j && j.kind === "x" ? "mX" : "mNum");
    }
    if (id === "verify") {
      if (r.share) { var s4 = qStr(r4want(r, V, x)); return kind === "right" ? tr("rShare", { s: s4, n: V.D }) : kind === "ans" ? tr("ansShare", { l: r.share[3] + " " + MUL + " " + xs, n: s4 }) : tr("mShare"); }
      var lv = qStr(r4side(V, x, true));
      return kind === "right" ? tr("rVerify", { n: lv, v: v, x: xs }) : kind === "ans" ? tr("ansVerify", { n: lv }) : tr("mV");
    }
    if (id === "pickWhy") return kind === "right" ? tr("rWhy") : kind === "ans" ? tr("stopT") : tr("mWhy");
    return kind === "right" ? tr("rMake", { v: v, x: xs }) : kind === "ans" ? tr("ansMake") : j && j.kind === "x" ? tr("mMakeX") : tr("mTarget", { v: v, x: j ? j.x : "" });
  },
  hints: function (r, id, w) {
    var V = r4V(r, w), v = r.v, x = r4x(V), xs = x ? qStr(x) : "";
    if (id === "place") return [tr("hP1", { v: v }), tr("hP2"), V.B < 0 ? tr("hP3n", { b: r4num(V.B), d: r4num(V.D) }) : tr("hP3")];
    if (id === "coef") return [tr("hK1", { v: v }), tr("hK2"), tr("hK3")];
    if (id === "solve") return [tr("hQ1", { n: V.A, v: v, d: V.D }), tr("hQ2", { n: V.A }), tr("hQ3", { d: V.D, n: V.A })];
    if (id === "calc") return [tr("hC1"), tr("hC2"), tr(r.zero ? "hC3z" : "hC3")];
    if (id === "verify") return r.share ? [tr("hS1", { v: v }), tr("hS2", { v: v, x: xs }), tr("hS3", { x: xs })] : [tr("hV1", { v: v, x: xs }), tr("hV2"), tr("hV3")];
    if (id === "pickWhy") return [tr("hW1"), tr("hW2"), tr("hW3")];
    return [tr("hM1"), tr("hM2"), tr("hM3")];
  },
  working: function (r) {
    var V = r4V(r, S.w), v = r.v, x = r4x(V);
    if (r.share) return [r4shareStr(r).split(" + ").map(function (c) { return (c === "1" ? "" : c) + v; }).join(" + ") + " = " + V.D, V.A + v + " = " + V.D, v + " = " + V.D + " " + DIV + " " + V.A + " = " + qStr(x)];
    return [v + " = (D " + MINUS + " B) / (A " + MINUS + " C)", "= (" + V.D + " " + MINUS + " " + r4par(V.B) + ") / (" + V.A + " " + MINUS + " " + r4par(V.C) + ")",
      "= " + r4num(V.D - V.B) + " / " + r4num(V.A - V.C) + (x ? " = " + qStr(x) : ": " + tr("stopT"))];
  },
  snap: function (r, w, id) {
    var V = r4V(r, w), x = r4x(V), done = S.closed;
    return { A: id === "coef" && !done ? null : V.A, B: V.B, C: V.C, D: V.D, slots: w.slots, guess: w.guess, ruleAnswer: w.t.x || null, balanceAnswer: done ? (x ? qStr(x) : "none") : null };
  },
  /* the strings that must NOT be visible on THIS step before Check: the answer of the step in the forms it could be drawn. A bare single digit (it would hit "Score 2 of 7", a step number or a given number) is never listed. */
  secrets: function (r, id, w) {
    var V = r4V(r, w), x = r4x(V), v = r.v, o = [], given = [V.A, V.B, V.C, V.D].map(r4num);
    function add(s) { if (s && o.indexOf(s) < 0) o.push(s); }
    function bare(n) { var s = typeof n === "string" ? n : r4num(n); return /^\d$/.test(s) || given.indexOf(s) >= 0 ? null : s; }
    if (id === "make") { if (x && !S.tries.make) add(v + " = " + qStr(x)); }   /* before the first Check; afterwards the pill only echoes the child's own typed x */
    else if (id === "place" || id === "solve") { if (x) add(v + " = " + qStr(x)); if (x) add(bare(qStr(x))); }
    else if (id === "coef") { add(String(V.A)); add(String(V.A) + v); }
    else if (id === "calc") { if (x) { add(v + " = " + qStr(x)); add(bare(qStr(x))); } add(bare(V.D - V.B)); add(bare(V.A - V.C)); }
    else if (id === "verify") { if (x) add(bare(qStr(r4want(r, V, x)))); }
    else if (id === "pickWhy") add(tr("oW1"));
    return o;
  },
  selfcheck: function () {   /* every round's stored answer by an independent route (solveLin, the book's printed values, brute force); round 7's judge x200 against solveLin */
    var bad = [], EXPECT = { 0: "2", 1: "10", 2: "7", 3: "−1" }, seed = 12345, i, k, V, a, b, c, d;
    function rnd(n) { seed = (seed * 1103515245 + 12345) % 2147483648; return seed % n; }
    RR.forEach(function (r, ri) {
      var tag = "round " + (ri + 1), sol, x;
      if (r.free) {
        for (k = 0; k < 200; k++) {
          a = rnd(19) - 9; b = rnd(19) - 9; c = rnd(19) - 9; d = rnd(19) - 9; if (a === c) continue;
          V = { A: a, B: b, C: c, D: d }; sol = solveLin(mkLin(a, b), mkLin(c, d));
          if (sol.kind !== "one") bad.push(tag + ": " + a + "x+" + b + "=" + c + "x+" + d + " should have one solution");
          else if (r4negative(V) !== (qNum(sol.x) < 0)) bad.push(tag + ": judge and solveLin disagree for " + JSON.stringify(V));
          else if (!qEq(lEval(mkLin(a, b), sol.x), lEval(mkLin(c, d), sol.x))) bad.push(tag + ": solveLin answer does not satisfy " + JSON.stringify(V));
          else if (!/^[\u22120-9\/]+$/.test(qStr(sol.x)) || !qEq(parseQ(qStr(sol.x)), sol.x)) bad.push(tag + ": x = " + qStr(sol.x) + " cannot be typed on the keypad for " + JSON.stringify(V));
        }
        V = { A: 2, B: 3, C: 4, D: 5 }; if (!r4negative(V) || !r4isQ(r4x(V), -1)) bad.push(tag + ": the revealed cards 2, 3, 4, 5 must give x = −1");
        V = { A: 5, B: 4, C: 3, D: 8 }; if (r4negative(V)) bad.push(tag + ": the wrong arrangement 5, 4, 3, 8 must not count as negative");
        return;
      }
      if (r.share) {
        var run = 1, sh = [1]; r.rel.forEach(function (m) { run *= m; sh.push(run); });
        if (JSON.stringify(sh) !== JSON.stringify(r.share)) bad.push(tag + ": the shares from the relations " + sh + " differ from " + r.share);
        var sum = sh.reduce(function (p, q) { return p + q; }, 0); if (sum !== r.A) bad.push(tag + ": A should be " + sum);
        var hits = []; for (i = 1; i <= 132; i++) if (sum * i === r.D) hits.push(i);
        if (hits.length !== 1 || !r4isQ(r4x(r4V(r, null)), hits[0])) bad.push(tag + ": the first person's share is " + hits + ", the tool says " + qStr(r4x(r4V(r, null))));
        if (hits[0] !== 4) bad.push(tag + ": expected 4 (Q14 prints no answer; computed), brute force gives " + hits[0]);
        if (sh.map(function (m) { return m * hits[0]; }).reduce(function (p, q) { return p + q; }, 0) !== r.D) bad.push(tag + ": the four shares do not add up to " + r.D);
        if (!r4isQ(r4want(r, r4V(r, null), r4x(r4V(r, null))), 96)) bad.push(tag + ": the 4th share must be 96");
        return;
      }
      V = r4V(r, null); sol = solveLin(mkLin(r.A, r.B), mkLin(r.C, r.D)); x = r4x(V);
      if (r.zero) { if (sol.kind !== "none" || x) bad.push(tag + ": A = C must have no solution (solveLin says " + sol.kind + ")"); if (V.A !== V.C) bad.push(tag + ": the zero round needs A = C"); return; }
      if (sol.kind !== "one") { bad.push(tag + ": solveLin finds no single solution"); return; }
      if (!x || !qEq(x, sol.x)) bad.push(tag + ": the rule gives " + (x ? qStr(x) : "nothing") + ", solveLin gives " + qStr(sol.x));
      if (!qEq(lEval(mkLin(r.A, r.B), sol.x), lEval(mkLin(r.C, r.D), sol.x))) bad.push(tag + ": the two sides differ at the answer");
      if (EXPECT[ri] !== qStr(sol.x)) bad.push(tag + ": expected " + EXPECT[ri] + " (only m = 7 is printed in the book, p 177; the others are computed from its numbers), solveLin gives " + qStr(sol.x));
      var last = r4balLines(r, V, r.v).slice(-1)[0]; if (last.e !== r.v + " = " + qStr(sol.x)) bad.push(tag + ": the balance moves end at '" + last.e + "'");
      var brute = null; for (i = -2000; i <= 2000; i++) if (r.A * i + r.B === r.C * i + r.D) brute = i; if (brute !== null && !r4isQ(x, brute)) bad.push(tag + ": brute force finds " + brute);
    });
    return bad;
  },
  solve: function (r, id, w) { r4correct(r, id, w); },
  wrong: function (r, id, w) {
    var V = r4V(r, w), top = V.D - V.B, bot = V.A - V.C;
    if (id === "place") { w.slots = r.zero ? { D: "D", B: "A", A: "B", C: "C" } : { D: "B", B: "D", A: "A", C: "C" }; w.guess = w.guess || "pos"; if (!w.gx) w.gx = 1200; }
    else if (id === "coef") w.t.num = String(V.A + 1);
    else if (id === "solve") w.t.x = String(Math.round(V.D / V.A) + 1);
    else if (id === "calc") { w.t.num = r4num(V.B !== 0 && V.D + V.B !== top ? V.D + V.B : top + 1); w.t.den = r4num(bot); w.t.x = "1"; }
    else if (id === "verify") w.t.v = r.share ? "1" : r4num(qNum(r4side(V, r4x(V), true)) + 1);
    else if (id === "make") w.t = { num: "", den: "", x: "2", l: "", r: "", v: "", A: "5", B: "4", C: "3", D: "8" };   /* x is right for these cards but not negative */
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf();
    if (stepId() !== "place" || w.hist || S.closed) return;
    if (kind === "down") {
      if (name.indexOf("c:") === 0 || name.indexOf("s:") === 0) {
        if (r.guess && !w.guess) { r4nudge(tr("mGuess", { v: r.v })); return; }
        var from = name.charAt(0) === "s" ? name.slice(2) : null, k = from ? w.slots[from] : name.slice(2);
        if (k) w.drag = { k: k, from: from, x: x, y: y };
      }
    } else if (kind === "move") { if (w.drag) { w.drag.x = x; w.drag.y = y; } }
    else {
      var d = w.drag; w.drag = null;
      if (d && kind === "up") {
        if (moved) { var s = r4slotAt(x, y); if (s) r4put(w, d.k, s, d.from); else if (d.from) { w.slots[d.from] = null; w.dis = null; w.dp = false; sfx.tick(); } }
        else if (d.from) { if (w.sel) r4put(w, w.sel, d.from, null); else { w.slots[d.from] = null; w.dis = null; w.dp = false; sfx.tick(); } }
        else { w.sel = w.sel === d.k ? null : d.k; sfx.tick(); }
      } else if (kind === "up" && !moved && name === "") {
        var z = R4G.zone;
        if (r.guess && z && !r4anySlot(w) && x >= z.x0 && x <= z.x1 && y >= z.y0 && y <= z.y1) { w.guess = x < z.zx ? "neg" : "pos"; w.gx = x; sfx.tick(); say(tr("mGuessSet")); }
        else if (w.sel) { var s2 = r4slotAt(x, y); if (s2) r4put(w, w.sel, s2, null); }
      }
    }
  },
  draw: function (g, bw, bh, sd) {
    var r = roundOf(), w = S.w, id = stepId();
    R4G = { slots: {}, chips: {}, pad: null, zone: null }; R4Y = Math.max(0, Math.round((bh - 518) * 0.8));
    r4body(g, bw, bh, sd);
    if (S.closed) r4closed(g, bw, bh, r, w);
    else if (id === "place") r4place(g, bw, bh, r, w);
    else if (id === "coef") r4coef(g, bw, bh, r, w);
    else if (id === "solve") r4solve(g, bw, bh, r, w);
    else if (id === "calc") r4calc(g, bw, bh, r, w);
    else if (id === "verify") r4verify(g, bw, bh, r, w);
    else if (id === "pickWhy") r4why(g, bw, bh, r, w);
    else r4make(g, bw, bh, r, w);
  },
  geo: function () {
    var o = { slots: {}, chips: {}, pad: R4G.pad, zone: null }, k, z = R4G.zone;
    for (k in R4G.slots) o.slots[k] = [R4G.slots[k].x + R4G.slots[k].w / 2, R4G.slots[k].y + R4G.slots[k].h / 2];
    for (k in R4G.chips) o.chips[k] = [R4G.chips[k].x, R4G.chips[k].y];
    if (z) o.zone = { neg: [(z.x0 + z.zx) / 2, z.y0 + 40], pos: [(z.zx + z.x1) / 2, z.y0 + 40] };
    return o;
  },
  pillKeys: { sPlace: { v: "x" }, sPlace0: 0, sCalc: 0, sVerify: { v: "m", x: "7" }, sCoef: 0, sSolve: { v: "a" }, sShare: { v: "a", x: "4" }, sWhy: 0, sMake: 0, mGuess: { v: "x" }, mGuessSet: 0, rPlace: 0, missPlace: 0, missPlaceSame: 0, ansPlace: 0,
    mNum: 0, mDen: 0, mX: 0, rCalcOk: { v: "x", x: "−1", s: "negative" }, rCalcNo: { v: "x", x: "−1", s: "negative", g: "positive" }, rCalc: { v: "x", x: "10" }, ansCalc: { n: 1050, d: 150, v: "m", x: "7" }, ansCalc0: { n: 5 },
    rZero: 0, mCoef: 0, rCoef: { n: 33, v: "a", d: 132 }, ansCoef: { l: "1 + 2 + 6 + 24", n: 33, v: "a", d: 132 }, mSolve: { d: 132, n: 33 }, rSolve: { v: "a", x: "4" }, ansSolve: { d: 132, n: 33, x: "4" },
    rVerify: { n: 8550, v: "m", x: "7" }, mV: 0, ansVerify: { n: 8550 }, rShare: { s: "96", n: 132 }, mShare: 0, ansShare: { l: "24 × 4", n: "96" }, rWhy: 0, mWhy: 0, stopT: 0, rMake: { v: "x", x: "−11/5" }, mZero: 0, mTarget: { v: "x", x: "−11/5" }, mMakeX: 0, ansMake: 0,
    hP1: { v: "x" }, hP2: 0, hP3: 0, hP3n: { b: "−6", d: 4 }, hC1: 0, hC2: 0, hC3: 0, hC3z: 0, hV1: { v: "m", x: "7" }, hV2: 0, hV3: 0, hK1: { v: "a" }, hK2: 0, hK3: 0,
    hQ1: { n: 33, v: "a", d: 132 }, hQ2: { n: 33 }, hQ3: { d: 132, n: 33 }, hS1: { v: "a" }, hS2: { v: "a", x: "4" }, hS3: { x: "4" }, hW1: 0, hW2: 0, hW3: 0, hM1: 0, hM2: 0, hM3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "rule_of_four_numbers" });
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
