// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch15_viral_newtools/class7_ch15_term_mover.html ("Term Mover", M2.S12.T12.C81.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S12.T12.C81.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Term Mover board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Term Mover"></svg>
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
/* Term Mover · M2.S12.T12.C81.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 15.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRlgOAABXRUJQVlA4IEwOAACwpACdASrQAuABPnk8mkktI6WhJ5n4QaAPCWVu8oIQd/gGz/EnPoU42eJYHT/lPyU9Scu/TvyW/IT7a5Ofvx+Mf4VMDfO7+d/o35mfBf/Ef1X3m/bN7g/6jf5n+e9cX+a+gD+Y/yD9VfeL/0H/G/rXuA/V/9af7t8gH6V///saP6h6hn8e/u///9bb9gP/b8rv7o+nL1//Tf9i/Udx6TquDFQDBb+QIlDaO+HhZUs1JX6p4HxU5MKl2ba6lNvKP0ktYl4zW75MEfASuDY4+DmpMIqNY5FRr4CrUJ7033klCpd8PCyo+bk4D275MKl3w8NzNtJkdX5MKmBEL+l4ZPh/HhZUfNvGmrH56XPKnHIxjYw6U0MVUo4qYbNS74PfWfDwhVNNbGN75MKkP7FRmVvLJIlCpCeozMKsI/vUXiiETPhFRqe607egEHk1UHkkvBSGlaqG9y4g+RAnSRDtGQ/epF1w8LKfDhI0+w7EiHb1oy21oE2MSRKFT/Rpo5F0/nI5JJ7gI766QeYVOfymrZYiuAmu+uYvENDe8Jrd8mFS3aDGsboi2KxatPCurXvCzRwcLkJEHnMg3mEmxPc/KTEngOEt0SNbhVgkSxOuY9TdUB2CTlbtOp9qCgY0oj1sNS4hDgs5m5pSSK9JR/6ecOtH0SRlZidQh6mZyXiHqwkfaSC2OcrWGvJf5iUW5N59q/QQoH+KCSyKqfF3hlLRZE19QVQR0JsLIg0Xv17C2dyQTDEAKN8cYegIuM3zRDy7FrP1oyvekmpJPGr4gfXgTrj0tocs/Bo4XF3LpoPMlcjeDp8EzDES2JKQ2DUAxon4Hqcs/BcU5jqtydecnhL4HmDEqmFdR3LX5yz8t6O07DfT2hP2evj/UGbi8dpTwemMVgdl82mT6l9EvJDjs20lh7biv/KXdTXaFft0u6mu0K/8peetdoV/5S7qa7Qr/yl57M5x1bhEhqbU5EWK/jr28OqQM7z14hazff80Owf3k6VqdbsFjezNw2GOPR3HV+UvPZnOK/8pd1NecV+3Js9a7Q6vyljbWI3rWDNLAy6qBQqbBrTOW1qhKlmZmIjzom0hIJEeH+6+o/yi8WofRcMz3MeqNGJtL9NJKJtFWKzTjCTISNBFaNgtUu7cc5bYeEEENwz66b5QuMFYMdSkC2HvQbRUaM98tvY22nITL+hKG2ORKCtpiv6R6DflqmrU6B2kKaYTvDxtRf6L/1wqP6mYWVxIB7RMfJfFCKdl4Nz6KclRhXklxH1LCKANHSFrw93YW86/ytuEkJXeyZFmu3aVWk1MukOkcn8jbel3tFNFrWfGuRf2n7z2l3LSccI8ZNaMlPBIVjn3WiwrwQw/juyxfeflD2pZ7HIqNbU75KGjRlZdyweYWxiGViYY+Xqj6l6wJbu5yJQtacUlNBybd0ZAZ5ywqCy0xlO/fOzDbHIqNY3dI4bHHqt7G4rPDOjnm+jiQ3yo1kAZzVcVQ+/Cx1j1owfIzVzLK51jkU+uoQJt5FpEGrf7lJhr5wvjjmgNi8Kl3w8LMbPEipP0mpZ5oEShUu+Hsr9KNdgHFUBxM1Lvh4WXXbxqoVLw0PJKFiTkVGscio1jj58hGMVw4f7VNjlKoUXpSbMo+eg/3uh4eIH0Kl31i76NRPIAnqmBEHklFfPS+HobJVlRrHIqPqGExjs+6upHEV+caBErg5PF1QedeIlCxJyJxfKAU4TkHknl275MLXq14iUKl3w8LLr1w+7uGuO7YMwJio1jkXXbvkwqMAAA/vfvSRYQOU2vVh6PRSVBoczOxPDPCG3qusBwW9J9f31aRavHmnOq+f/bytobFCF1DkKl+nZ3gCd1UJ3I++YXsXk9VKWapAFwtpWwsADZw0AmjKknqWe9zgCJLMhbQpAAABCsAAdqKGYhbkv8nHyoJNwlRJI65ZjHwSPVeytJLNg1D0qqwiT4KMMkljGLpT8VYZxPAsn/6R8zMpU75ehF0KxWefF22milKtnNO1q4MD0tCN4SP0Em41XOk0FXlwVz0rvZyFSkvL3lqnPxHUlsary5sawkE438ugBoe0Kq16/Z+Y065vEJhGRDqMtoQb+yNcH364SLAgQoiF6ORa4Y7F2AsifzY+XyjkQPyexsSsKdkv4SukNW62ZsSljdg7k4XJe7Gf4LT0Pk0TDT57Uj3M2vqs1ERNWAA7apuQC1u0zxZ2hmcL/UbyBnauT7cbUQfjQkTcIrd7QAze1JIDiOKj8GHkqLqhBhkXGsvV42fIMHqG2lYEZS9zyfsNRtbsg6TpjM++HhWCtLxHd7smfVtdzm8eXu0eAp5E0wB3GXIoq2CSSBd8hvH/CH9jNbWeU9iZZeitTm27M4/+Rg2TpSe1+/bm8EXnWBZYNu5EnZyxrvO19rnO/chmK7M8jZ+XQDXeRP0f7Ly8D0oPtqoB2nijTeHC9l+jj7arZ6/drqPlYrFBpDMR9FIb32acWApX2DcLxmg3WnMzFhD38jjNQinXE685mcUwRScw/WwLOTKrUwBXKuuLkXYJ0CXP/AjE9XyAD+wRaph5XpHqI5zLUh59fIr1yNAPTRbGudV85/5hnSC8/O1y2kYIi6FyRDWErKnOlcmVr85tuD6ERyvkzpbCYQgSqTJorW+cQOjHn34LTBnarANIacuTLr0C+SeGGXwTjsQ8A4a2RO4qM8riockhCMzu4yYQpccHfKfZsiOAZyNtOv1tWq1uynKShzwmr7v94CK6/icCTDAZNxdbODItY0ox+I54gEUEwPhClO6e44O1YF9oppznQcNwFCIjJUVet7brgqoGeDAxsT8GfHRcqJcXDPXr6rK0IZKI22HL82rGjs4js2E7b94vBZL08ZfvLV1MvWlkiR7lTfyimlsvHcvl3PUCkVbE/G+OY905s+D6OdSSkzRj8uATUx+nGPECTDAZlVzK3EvLSZc1dEFY18tTrDXiQ3LXxeW/KzVVHLesTtjK+FCW401+Ld0tSFQ3H6MMThDy33sQz6OqKVJ8pLidjqs5/ydRLSW++VqjkWlKygn72KnOLdmMhyE+De9raeI7Ag70cV37ItbnsbjGLF/3bg7CMq4J744sKDUkOwI93RWnIbn7USupJxSN+OrElBP8YscQsssfjLJP22+NGRoLCNi95/jNfMPkOOlP9BQntAuuNsq3Sn9hRj6vL0Gds2RljflmhgIoHChH45exd+SoE7nL5PE83sFOZ+SvxdrTEfBUfimchaZZzLnSS5bRbr3H46lAWF2oQG9FXb0abP091wKJjeuUKuK0qw1MUA9o6CFhmA36Q2YKKrB0GiKu/eIEQWKHV8HLrSNwmV1sPlOUZqxM1ZqMFy1E/OMpCQaoPGBu8GDOKDhR0DIzHthRKHZEZZ3NC/29+yzu+Sr4XuMO9yMcSY/2grDR3UB/dgwo9RjZmN4sn1M1JEGUNdRMWEoFyiKQhunDRDwOrVyKc2mp/SjwralvJxEhx1ggGsxLVp4LlaCIO6L7K/Q2Ai//Obw9NRMeazLiK0BocTWkpOFT84PZvdU0frQNJVfEX4c557eHK/iXfQlka3gYwXzn/0Km6C9IhTl+KIHTahkDRk+t1PV+Zh9vSIkeuRHz8injfI3L5ZaYiW7ryUj5otRx3do5zboGEHQBTNFsqO/3zyT0yAvnwMqYpn1Xo/W7Eih17YIp/vI4RaLlkDvjFoCsGJTlJIvYzp7chyyobUpsiiRO4nA1DeQuCEtLs2NiIohC/wSNj5julZHZVAfoRQNSk3ALnPb8ihPbEIW87VKCdmRQM8FU2C6WgMGm7fx+xoiduJw56m+H0iFK/gP8nGg3lSwroGya0CqwwaN+jMD3iJUoMKHDgZczxE0oTF6tMBRdfvqwLwySTq9wsfFQYMJAmOG/Ajvw9X+VNND2TEMOF8Uaw77PmPLLByY5b3KV9buG/s/rNhi49X/mRnx3y0NRgUfixTYiUNN8huodITDP6hc73uW/U62QdeLpbLEfxH5zHDKegfBkDmYC7JIg9F1vGRSA+2RexR6RToDZmRDgMD11B8XWQDvPQTzi9/3jOTVIh9Ugbc2oqzvUSNv+5znXq5H2jnGtfIccRt3DK0aZ0mg18JzE4GqcdDsSaEHAP0gsj7o9V66L2FMXPCK6VlUb/lLADHtfwBpSCF4iLM7SBA6vBTibr/53lXvy67guMD3hNfGtKJLNq4JxqArQPGaVZgnI+IfWHh1M0p0DNg4IPijUHtCk0i6rPMnmC3oFqidyE9AtyWErCD+Qxz1zBPEGV8ZnNcCgJ7YegL1XzwDu10IaTvS+uue0D10KqOgTUSZ8Y3qEPYEDIFwPlAfPUrg1zPRXAmow4NJ/DtV4SCrSVBh/BPl5Fd/Iw49Qe+M69pv0o9NnSA9XHBmzxmv2zhEWoCN+GY0PK8n3xTnn1CJRfxSDmXzixtyev+CC5D1cNqjy6YNo3OvwNucPhoQNsx2DL4ihtfXnzZOLKjaCfQBap3GpoLUaYnWZToAIRyJmO/vWtqK2N0+3jYGZVGWDOpXeN8fJQquI6y2bP7y0m1n1f+FxzhIVvNhpSj3UONZvFZrgbvxfjWKHJ6hETNw5V+JZUVbWx3PRAWuFJvjWrTnN0B85GCC5XTRKpNhZkA2Dj4tZDNEqjpaCNW41EPowNNjVjWOrXTg0ccnfnofdY/dqYFCgrQ8PbFzGzIZHwJFQhNUEKpfELvGvX+b62Dbp2XNrKAVIKyzK9Qg47VwHq/Upr4WH9OIPy2jFJlR5YAyU5J6kgpVCu4PeL/KvB0sPLJEH3U5ncZhgAvp/ntE62HwrbpcWAUCrYU5Ap/WD5QrsYyIKgG3XPgQ4lzVZgr6AvX6yM4iAAAceJsWQNXVUAAAASLHq3/y8cm87gAAAA="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S12.T12.C81.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Term Mover
// KEY: term_mover
// PICS: hero_mover

/* NCERT Ganita Prakash Grade 7 ch 15, section 7.2 "The Shortcut: Moving Across" (p 173).
   Learning object: an equation made of TILES. A term crosses the = line with its sign flipped, a factor ring crosses by dividing the WHOLE other side,
   a divisor ring by multiplying it, and a bracket is opened (every term inside multiplied) before anything else moves.
   Every move shows the operation it stands for on BOTH sides, the old tile cancelling to 0 and the new tile arriving; nothing changes without a reason on screen.
   Shared scope note: every helper below is tm-prefixed so it cannot replace a shell/lib name (the shell has a `var L` layout object; linear forms are plain {a:Q, b:Q} here). */
Object.assign(STR, {
  title: ["Term Mover", "पद खिसकाओ", "પદ ખસેડો"],
  blurb: ["Drag a tile across =. Both sides change together.", "टाइल को = के पार खिसकाओ। दोनों पक्ष साथ बदलते हैं।", "ટાઇલને = ની પાર ખસેડો. બંને બાજુ સાથે બદલાય છે."],
  finishTitle: ["Equations solved by moving across", "पार ले जाकर हल किए गए समीकरण", "પાર લઈ જઈને ઉકેલેલાં સમીકરણ"],
  tSolve: ["Solve: {e}", "हल करो: {e}", "ઉકેલો: {e}"],
  bothSides: ["both sides", "दोनों पक्ष", "બંને બાજુ"],
  sameSol: ["Same solution", "हल वही", "ઉકેલ એ જ"],
  solvedW: ["Solved:", "हल:", "ઉકેલ:"],
  inEvery: ["every term inside", "कोष्ठक के हर पद पर", "કૌંસના દરેક પદ પર"],
  wholeSide: ["whole side", "पूरा पक्ष", "આખી બાજુ"],
  sideL: ["left", "बायीं ओर", "ડાબી બાજુ"], sideR: ["right", "दायीं ओर", "જમણી બાજુ"],
  gMove: ["Drag a tile across =. Drop it on + or −.", "टाइल को = के पार खिसकाओ। + या − पर छोड़ो।", "ટાઇલને = ની પાર ખસેડો. + કે − પર મૂકો."],
  gRing: ["Drag the ring across =. It acts on the whole side.", "रिंग को = के पार खिसकाओ। यह पूरे पक्ष पर काम करती है।", "રિંગને = ની પાર ખસેડો. તે આખી બાજુ પર અસર કરે છે."],
  gOpen: ["Tap the bracket to open it.", "कोष्ठक को दबाकर खोलो।", "કૌંસને ટેપ કરીને ખોલો."],
  sayMove: ["Drag a tile across the = line.", "टाइल को = रेखा के पार खिसकाओ।", "ટાઇલને = રેખાની પાર ખસેડો."],
  sayRing: ["Drag a tile or a ring across =.", "टाइल या रिंग को = के पार खिसकाओ।", "ટાઇલ કે રિંગને = ની પાર ખસેડો."],
  sayOpen: ["Tap a bracket to open it, or drag a tile.", "कोष्ठक दबाकर खोलो, या टाइल खिसकाओ।", "કૌંસને ટેપ કરીને ખોલો, અથવા ટાઇલ ખસેડો."],
  sayPick: ["Look at your moves. Pick an answer.", "अपनी चालें देखो। उत्तर चुनो।", "તમારી ચાલ જુઓ. જવાબ પસંદ કરો."],
  /* refusals: the short line goes to the pill (<= 44 chars), the long reason to the board */
  mNoPad: ["Drop it on + or −.", "इसे + या − पर छोड़ो।", "તેને + કે − પર મૂકો."],
  rNoPad: ["Drop the tile on the + or the − sign below.", "टाइल को नीचे + या − चिह्न पर छोड़ो।", "ટાઇલને નીચે + કે − ચિહ્ન પર મૂકો."],
  mOld: ["Not that sign. See the reason below.", "यह चिह्न नहीं। नीचे कारण देखो।", "એ ચિહ્ન નહીં. નીચે કારણ જુઓ."],
  rAdded: ["This term was added on the {a}, so it must be taken away on the {b}.", "यह पद {a} जोड़ा गया था, इसलिए इसे {b} घटाना होगा।", "આ પદ {a} ઉમેરાયું હતું, તેથી તેને {b} બાદ કરવું પડે."],
  rTaken: ["This term was taken away on the {a}, so it must be added on the {b}.", "यह पद {a} घटाया गया था, इसलिए इसे {b} जोड़ना होगा।", "આ પદ {a} બાદ થયું હતું, તેથી તેને {b} ઉમેરવું પડે."],
  mWholeDiv: ["Divide the whole side.", "पूरे पक्ष को भाग दो।", "આખી બાજુને ભાગો."],
  rWholeDiv: ["Divide the whole side, not just one term.", "पूरे पक्ष को भाग दो, सिर्फ़ एक पद को नहीं।", "આખી બાજુને ભાગો, ફક્ત એક પદને નહીં."],
  mWholeMul: ["Multiply the whole side.", "पूरे पक्ष को गुणा करो।", "આખી બાજુને ગુણો."],
  rWholeMul: ["Multiply the whole side, not just one term.", "पूरे पक्ष को गुणा करो, सिर्फ़ एक पद को नहीं।", "આખી બાજુને ગુણો, ફક્ત એક પદને નહીં."],
  mDropRing: ["Drop the ring on the whole side.", "रिंग को पूरे पक्ष पर छोड़ो।", "રિંગને આખી બાજુ પર મૂકો."],
  mBracket: ["Open the bracket first.", "पहले कोष्ठक खोलो।", "પહેલાં કૌંસ ખોલો."],
  rBracket: ["Open the bracket first: tap it. Then move terms.", "पहले कोष्ठक खोलो: उसे दबाओ। फिर पद खिसकाओ।", "પહેલાં કૌંસ ખોલો: તેને ટેપ કરો. પછી પદ ખસેડો."],
  mUnknown: ["Bring the unknown terms together.", "अज्ञात वाले पद साथ लाओ।", "અજ્ઞાતવાળાં પદ સાથે લાવો."],
  rUnknown: ["The terms with the unknown must meet on one side first. Then divide.", "पहले अज्ञात वाले पद एक पक्ष में लाओ। फिर भाग दो।", "પહેલાં અજ્ઞાતવાળાં પદ એક બાજુ લાવો. પછી ભાગો."],
  mPartial: ["Multiply every term inside.", "हर पद को गुणा करो।", "દરેક પદને ગુણો."],
  rPartial: ["Multiply EVERY term inside the bracket: one product is missing.", "कोष्ठक के हर पद को गुणा करो: एक गुणनफल छूट गया।", "કૌંસના દરેક પદને ગુણો: એક ગુણાકાર રહી ગયો."],
  mMoved: ["{o} on both sides. Same solution.", "दोनों पक्षों में {o}। हल वही।", "બંને બાજુ {o}. ઉકેલ એ જ."],
  mOpen: ["Every term × {m}. Same value.", "हर पद × {m}। मान वही।", "દરેક પદ × {m}. કિંમત એ જ."],
  rSolved: ["{e}. Only legal moves!", "{e}। सिर्फ़ सही चालें!", "{e}. ફક્ત સાચી ચાલ!"],
  missSol: ["Not the same solution. Try Undo.", "यह वही हल नहीं है। वापस करो।", "આ એ જ ઉકેલ નથી. પાછું કરો."],
  missEarly: ["Not finished: the unknown is not alone.", "अभी पूरा नहीं: अज्ञात अकेला नहीं है।", "હજી પૂરું નથી: અજ્ઞાત એકલું નથી."],
  ansSol: ["The solved form is shown.", "हल किया रूप दिखाया है।", "ઉકેલેલું રૂપ બતાવ્યું છે."],
  /* hints: orienting -> strategic -> specific (the third one also makes the tile and its sign glow) */
  hTerm1: ["What was done to {t} on its own side?", "अपने पक्ष में {t} के साथ क्या हुआ था?", "પોતાની બાજુ {t} સાથે શું થયું હતું?"],
  hTerm2: ["What takes {t} away on the other side?", "दूसरे पक्ष में {t} को क्या हटाएगा?", "બીજી બાજુ {t} ને શું દૂર કરશે?"],
  hTerm3: ["Drag the glowing tile. New sign: {s}.", "चमकता टाइल खिसकाओ। नया चिह्न: {s}।", "ચમકતી ટાઇલ ખસેડો. નવું ચિહ્ન: {s}."],
  hRingM1: ["What is the unknown multiplied by?", "अज्ञात किससे गुणा हुआ है?", "અજ્ઞાત કોનાથી ગુણાયેલું છે?"],
  hRingD1: ["What is the unknown divided by?", "अज्ञात किससे भाग हुआ है?", "અજ્ઞાત કોનાથી ભગાયેલું છે?"],
  hRingM2: ["A factor crosses by dividing the whole side.", "गुणनखंड पूरे पक्ष को भाग देकर जाता है।", "અવયવ આખી બાજુને ભાગીને જાય છે."],
  hRingD2: ["A divisor crosses by multiplying the side.", "भाजक पूरे पक्ष को गुणा करके जाता है।", "ભાજક આખી બાજુને ગુણીને જાય છે."],
  hRing3: ["Drag the glowing ring across.", "चमकती रिंग को पार खिसकाओ।", "ચમકતી રિંગને પાર ખસેડો."],
  hOpen1: ["A bracket must be opened first.", "पहले कोष्ठक खोलना होगा।", "પહેલાં કૌંસ ખોલવું પડશે."],
  hOpen2: ["Opening multiplies every term inside.", "खोलने पर अंदर का हर पद गुणा होता है।", "ખોલતાં અંદરનું દરેક પદ ગુણાય છે."],
  hOpen3: ["Tap the glowing bracket.", "चमकते कोष्ठक को दबाओ।", "ચમકતા કૌંસને ટેપ કરો."],
  hPk1: ["Think about what both sides did.", "सोचो दोनों पक्षों में क्या हुआ।", "વિચારો બંને બાજુ શું થયું."],
  hPk2: ["Remember the moves you just made.", "अभी की गई चालें याद करो।", "હમણાં કરેલી ચાલ યાદ કરો."],
  /* the three "think" questions */
  pkRecap: ["Your solved equations:", "आपके हल किए समीकरण:", "તમારાં ઉકેલેલાં સમીકરણ:"],
  pkS: ["A term crosses =. Its sign…", "पद = के पार जाता है। उसका चिह्न…", "પદ = ની પાર જાય છે. તેનું ચિહ્ન…"],
  oFlip: ["flips", "बदल जाता है", "બદલાઈ જાય છે"], oSame: ["stays the same", "वही रहता है", "એ જ રહે છે"], oGone: ["vanishes", "गायब हो जाता है", "ગાયબ થઈ જાય છે"],
  pkB: ["What is the first move for {e}?", "{e} के लिए पहली चाल क्या है?", "{e} માટે પહેલી ચાલ કઈ છે?"],
  oOpenB: ["Open the brackets", "कोष्ठक खोलो", "કૌંસ ખોલો"], oMoveN: ["Move {n} across", "{n} को पार ले जाओ", "{n} ને પાર લઈ જાઓ"],
  pkF: ["A factor crosses =. It…", "गुणनखंड = के पार जाता है। वह…", "અવયવ = ની પાર જાય છે. તે…"],
  oDivAll: ["divides the whole side", "पूरे पक्ष को भाग देता है", "આખી બાજુને ભાગે છે"], oFlipF: ["changes its own sign", "अपना चिह्न बदलता है", "પોતાનું ચિહ્ન બદલે છે"], oDivOne: ["divides one term", "एक पद को भाग देता है", "એક પદને ભાગે છે"],
  rPick: ["Right! That is the shortcut.", "सही! यही शॉर्टकट है।", "સાચું! આ જ શૉર્ટકટ છે."],
  missPick: ["Not quite. Think of both sides.", "ठीक नहीं। दोनों पक्षों को सोचो।", "બરાબર નથી. બંને બાજુનો વિચાર કરો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  wSign: ["When a term added or subtracted on one side is removed from it, its additive inverse appears on the other side.", "जब एक पक्ष में जुड़ा या घटा पद वहाँ से हटाया जाता है, तो उसका उलटा पद दूसरे पक्ष में आता है।", "જ્યારે એક બાજુ ઉમેરેલું કે બાદ કરેલું પદ ત્યાંથી દૂર થાય, ત્યારે તેનું ઊલટું પદ બીજી બાજુ આવે છે."],
  wBr: ["Open the bracket first. Then move terms.", "पहले कोष्ठक खोलो। फिर पद खिसकाओ।", "પહેલાં કૌંસ ખોલો. પછી પદ ખસેડો."],
  wFac: ["If one side is a product and a factor is removed from it, the other side is divided by that factor.", "यदि एक पक्ष गुणनफल है और उसका एक गुणनखंड हटाएँ, तो दूसरे पक्ष को उसी गुणनखंड से भाग दिया जाता है।", "જો એક બાજુ ગુણાકાર હોય અને તેનો એક અવયવ દૂર કરીએ, તો બીજી બાજુને એ અવયવથી ભાગવી પડે."],
  wDiv: ["If one side is a quotient and the divisor is removed, the other side is multiplied by that divisor.", "यदि एक पक्ष भागफल है और भाजक हटाएँ, तो दूसरे पक्ष को उसी भाजक से गुणा किया जाता है।", "જો એક બાજુ ભાગફળ હોય અને ભાજક દૂર કરીએ, તો બીજી બાજુને એ ભાજકથી ગુણવી પડે."]
});

/* ---------------------------------------------------------------- the equations ---- */
function tmV(n, d) { return { g: 0, a: Q(n, d || 1), b: Q(0) }; }   /* a spec tile: the unknown times n/d */
function tmC(n, d) { return { g: 0, a: Q(0), b: Q(n, d || 1) }; }   /* a spec tile: a number */
function tmG(m, inner) { return { g: 1, m: Q(m), inner: inner }; }   /* a spec bracket: m ( ... ) */
var TM_EQ = {
  e11: { v: "y", L: [tmV(11), tmC(-5)], R: [tmC(61)], show: "11y + (−5) = 61" },          /* the book's Example 5 (p 171), written as the book writes it */
  e1a: { v: "y", L: [tmV(2)], R: [tmC(60)] },
  e1b: { v: "x", L: [tmC(-8)], R: [tmV(5), tmC(-3)] },
  e2a: { v: "w", L: [tmV(-53)], R: [tmC(-15)] },
  e2b: { v: "z", L: [tmC(13), tmV(-1)], R: [tmC(8)] },
  e2c: { v: "u", L: [tmV(1, 15)], R: [tmC(6)] },                                          /* from the plan's description (a divisor) */
  e3a: { v: "k", L: [tmV(1), tmC(8)], R: [tmC(12), tmV(-1)] },
  e3b: { v: "m", L: [tmV(7)], R: [tmV(1), tmC(-3)] },
  e4a: { v: "r", L: [tmG(5, [tmV(1), tmC(2)])], R: [tmC(10)] },
  e4b: { v: "u", L: [tmG(-3, [tmV(1), tmC(2)])], R: [tmG(2, [tmV(1), tmC(-1)])] },
  e5a: { v: "n", L: [tmG(2, [tmC(7), tmV(-2)])], R: [tmC(-6)] },
  e5b: { v: "x", L: [tmG(2, [tmV(1), tmC(-4)])], R: [tmC(-16)] },
  e6a: { v: "x", L: [tmG(6, [tmV(1), tmC(-1)])], R: [tmG(2, [tmV(1), tmC(-1)]), tmC(-4)] },
  e6b: { v: "s", L: [tmC(3), tmV(-7)], R: [tmC(7), tmV(-3)] },
  e7a: { v: "x", L: [tmV(2), tmC(1)], R: [tmC(6), tmG(-1, [tmV(2), tmC(-3)])] },
  e7b: { v: "x", L: [tmC(10), tmV(-5)], R: [tmG(3, [tmV(1), tmC(-4)]), tmG(-2, [tmV(1), tmC(-7)])] }
};
/* seven rounds, folded from the plan's eight challenges (7 pairs + the path board): each pair is two steps; the path board is dropped (the plan gives 2 of its 12 boxes);
   round 1 starts with the user's own 11y - 5 = 61, round 2 adds the plan's u/15 = 6; rounds 3-5 end with a one-question "think" step */
var RR = [
  { steps: ["a", "b", "c"], eq: { a: "e11", b: "e1a", c: "e1b" } },
  { steps: ["a", "b", "c"], eq: { a: "e2a", b: "e2b", c: "e2c" } },
  { steps: ["a", "b", "pickS"], eq: { a: "e3a", b: "e3b" } },
  { steps: ["a", "b", "pickB"], eq: { a: "e4a", b: "e4b" } },
  { steps: ["a", "b", "pickF"], eq: { a: "e5a", b: "e5b" } },
  { steps: ["a", "b"], eq: { a: "e6a", b: "e6b" } },
  { steps: ["a", "b"], eq: { a: "e7a", b: "e7b" } }
];

/* ---------------------------------------------------------------- algebra on tiles ---- */
function tmClone(o) { return JSON.parse(JSON.stringify(o)); }
function tmZ() { return { a: Q(0), b: Q(0) }; }
function tmIsVar(t) { return !t.g && t.a.n !== 0; }
function tmQ(t) { return t.g ? t.m : (t.a.n !== 0 ? t.a : t.b); }
function tmSgn(t) { return tmQ(t).n < 0 ? -1 : 1; }
function tmMag(t) { var q = tmQ(t); return Q(Math.abs(q.n), q.d); }
function tmSumList(a) { return a.reduce(function (s, t) { return lAdd(s, tmVal(t)); }, tmZ()); }
function tmVal(t) { return t.g ? lScale(tmSumList(t.inner), t.m) : { a: t.a, b: t.b }; }
function tmSol(eq) { return solveLin(tmSumList(eq.L), tmSumList(eq.R)); }
function tmUnit(m) { return m.n === 1 && m.d === 1; }
function tmMagStr(t, v) {
  var m = tmMag(t);
  if (t.g) return (tmUnit(m) ? "" : qStr(m)) + "(" + tmListStr(t.inner, v) + ")";
  if (!tmIsVar(t)) return qStr(m);
  return tmUnit(m) ? v : (m.d === 1 ? m.n + v : (m.n === 1 ? v + "/" + m.d : "(" + qStr(m) + ")" + v));
}
function tmTermStr(t, v) { return (tmSgn(t) < 0 ? "−" : "") + tmMagStr(t, v); }
function tmListStr(a, v) { return a.map(function (t, i) { return i ? (tmSgn(t) < 0 ? " − " : " + ") + tmMagStr(t, v) : tmTermStr(t, v); }).join(""); }
function tmEqStr(eq) { return tmListStr(eq.L, eq.v) + " = " + tmListStr(eq.R, eq.v); }
function tmSolStr(eq, q) { return eq.v + " = " + qStr(q); }
function tmBuild(key) {
  var sp = TM_EQ[key], eq = { v: sp.v, L: [], R: [], n: 1, show: sp.show };
  function stamp(t) { t = tmClone(t); t.id = eq.n++; t.mv = 0; if (t.inner) t.inner = t.inner.map(stamp); return t; }
  eq.L = sp.L.map(stamp); eq.R = sp.R.map(stamp); return eq;
}
function tmFind(eq, id) {
  var sd, i; for (sd = 0; sd < 2; sd++) { var s = sd ? "R" : "L", list = eq[s]; for (i = 0; i < list.length; i++) if (list[i].id === id) return { side: s, list: list, idx: i, t: list[i] }; }
  return null;
}
function tmOther(s) { return s === "L" ? "R" : "L"; }
function tmClearMv(eq) { ["L", "R"].forEach(function (s) { eq[s].forEach(function (t) { t.mv = 0; }); }); }
function tmNeg(t) { return { g: 0, id: t.id, a: qNeg(t.a), b: qNeg(t.b), mv: 1 }; }
/* like terms on one side combine (a number with numbers, the unknown with the unknown); a sum of 0 leaves no tile, an empty side shows 0 */
function tmNorm(eq) {
  var out = [];
  ["L", "R"].forEach(function (sd) {
    var list = eq[sd];
    ["var", "num"].forEach(function (kind) {
      var idx = [], ts, sum, res = null, text;
      list.forEach(function (t, k) { if (!t.g && (kind === "var" ? t.a.n !== 0 : t.a.n === 0)) idx.push(k); });
      if (idx.length < 2) return;
      ts = idx.map(function (k) { return list[k]; }); sum = tmSumList(ts);
      if (kind === "var" ? sum.a.n !== 0 : sum.b.n !== 0) res = { g: 0, id: ts[0].id, a: kind === "var" ? sum.a : Q(0), b: kind === "var" ? Q(0) : sum.b, mv: 1 };
      text = tmListStr(ts, eq.v) + " = " + (res ? tmTermStr(res, eq.v) : "0");
      out.push({ side: sd, ids: ts.map(function (t) { return t.id; }), out: res ? res.id : null, text: text, srcs: tmClone(ts) });
      for (var j = idx.length - 1; j >= 0; j--) list.splice(idx[j], 1);
      if (res) list.splice(idx[0], 0, res);
    });
    if (list.length > 1) for (var q = list.length - 1; q >= 0; q--) if (!list[q].g && list[q].a.n === 0 && list[q].b.n === 0) { out.push({ side: sd, ids: [list[q].id], out: null, text: "", srcs: [tmClone(list[q])] }); list.splice(q, 1); }
    if (!list.length) list.push({ g: 0, id: eq.n++, a: Q(0), b: Q(0), mv: 1, fresh: 1 });
  });
  return out;
}
function tmDoTerm(eq, id) {   /* a term crosses the = line: it is added to the other side with its sign flipped */
  var f = tmFind(eq, id), t = tmClone(f.t); tmClearMv(eq); f.list.splice(f.idx, 1);
  var nt = tmNeg(t); eq[tmOther(f.side)].push(nt);
  return { kind: "term", side: f.side, old: t, nt: nt, merges: tmNorm(eq) };
}
function tmDoOpen(eq, gid) {   /* the bracket opens: every term inside is multiplied by the number in front */
  var f = tmFind(eq, gid), g = tmClone(f.t); tmClearMv(eq);
  var nt = g.inner.map(function (c) { var l = lScale(tmVal(c), g.m); return { g: 0, id: c.id, a: l.a, b: l.b, mv: 1 }; });
  f.list.splice.apply(f.list, [f.idx, 1].concat(nt));
  return { kind: "open", side: f.side, g: g, nt: nt, merges: tmNorm(eq) };
}
function tmRingProblem(eq, id) {   /* null when the ring may cross, else which refusal */
  var f = tmFind(eq, id), dest = eq[tmOther(f.side)], i;
  for (i = 0; i < dest.length; i++) if (dest[i].g) return "mBracket";
  for (i = 0; i < dest.length; i++) if (tmIsVar(dest[i])) return "mUnknown";
  return null;
}
function tmDoRing(eq, id) {   /* a factor ring crosses: the WHOLE other side is divided by it (a divisor ring multiplies) */
  var f = tmFind(eq, id), t = f.t, a = t.a, dest = eq[tmOther(f.side)], olds = [tmClone(t)];
  tmClearMv(eq); dest.forEach(function (d) { olds.push(tmClone(d)); d.b = qDiv(d.b, a); d.mv = 1; });
  t.a = Q(1); t.mv = 1;
  return { kind: "ring", side: f.side, op: a, olds: olds, ids: [t.id].concat(dest.map(function (d) { return d.id; })), merges: [] };
}
function tmOpStr(a) {
  var neg = a.n < 0, m = Q(Math.abs(a.n), a.d);
  if (m.d === 1) return "÷" + (neg ? "(−" + m.n + ")" : "" + m.n);
  if (m.n === 1) return "×" + (neg ? "(−" + m.d + ")" : "" + m.d);
  return "÷(" + qStr(a) + ")";
}
function tmIso(eq) {   /* the unknown alone with coefficient 1 on one side and ONE number on the other */
  var vt = null, vs = null, ok = true;
  ["L", "R"].forEach(function (s) { eq[s].forEach(function (t) { if (tmIsVar(t) || t.g) { if (vt || t.g) ok = false; vt = t; vs = s; } }); });
  if (!ok || !vt || !tmUnit(vt.a) || eq[vs].length !== 1) return null;
  var o = eq[tmOther(vs)]; if (o.length !== 1 || o[0].g || tmIsVar(o[0])) return null;
  return { side: vs, v: vt, c: o[0] };
}
function tmSolved(w) { var i = w.eq && tmIso(w.eq), s = w.eq && tmSol(w.eq); return !!i && s.kind === "one" && qEq(s.x, w.sol0); }
function tmSuggest(eq) {   /* the next sensible move, for the hints, the reveal and the worked path */
  var gr = null, i, s;
  ["L", "R"].forEach(function (sd) { eq[sd].forEach(function (t) { if (t.g && !gr) gr = { kind: "open", id: t.id, t: t }; }); });
  if (gr) return gr;
  var vl = eq.L.filter(tmIsVar), vr = eq.R.filter(tmIsVar);
  if (vl.length && vr.length) return { kind: "term", id: vr[0].id, t: vr[0] };
  s = vl.length ? "L" : "R";
  var cs = eq[s].filter(function (t) { return !tmIsVar(t); });
  if (eq[s].length > 1 && cs.length) return { kind: "term", id: cs[0].id, t: cs[0] };
  if (eq[s].length === 1 && tmIsVar(eq[s][0])) return tmUnit(eq[s][0].a) ? { kind: "done" } : { kind: "ring", id: eq[s][0].id, t: eq[s][0] };
  return { kind: "stuck" };
}
function tmApply(eq, sg) { return sg.kind === "open" ? tmDoOpen(eq, sg.id) : sg.kind === "term" ? tmDoTerm(eq, sg.id) : tmDoRing(eq, sg.id); }
function tmAuto(eq) { var n = 0, sg; eq = tmClone(eq); while ((sg = tmSuggest(eq)) && sg.kind !== "done" && sg.kind !== "stuck" && n++ < 24) tmApply(eq, sg); tmClearMv(eq); return eq; }
function tmTrace(eq0) {   /* the equation after each move of the model solution (all the brackets open in one line), and which kinds of move it used: T term, F factor, D divisor, O open */
  var eq = tmClone(eq0), lines = [eq.show || tmEqStr(eq)], kinds = [], n = 0, sg;
  while ((sg = tmSuggest(eq)) && sg.kind !== "done" && sg.kind !== "stuck" && n++ < 24) {
    kinds.push(sg.kind === "ring" ? (sg.t.a.d === 1 ? "F" : "D") : sg.kind === "term" ? "T" : "O");
    tmApply(eq, sg); if (sg.kind === "open" && tmSuggest(eq).kind === "open") continue; lines.push(tmEqStr(eq));
  }
  var io = tmIso(eq); if (io && io.side === "R") lines.push(eq.v + " = " + qStr(tmSol(eq).x));   /* the unknown ended on the right: write it the way the book does */
  return { lines: lines, kinds: kinds };
}

/* ---------------------------------------------------------------- state ---- */
var TMD = null, TMP = {}, TMG = null;   /* the drag in progress, the boxes drawn last frame, this frame's geometry */
function tmLoad(w, key) {
  var eq = tmBuild(key), sol = tmSol(eq);
  w.key = key; w.eq = eq; w.sol0 = sol.x; w.start = eq.show || tmEqStr(eq); w.hist = []; w.predLast = 0; w.last = null; w.refuse = null; w.fx = null; w.hl = null; w.partial = null; w.moves = 0; TMD = null;
  return w;
}
var TMPICK = { pickS: { q: "pkS", w: "wSign" }, pickB: { q: "pkB", w: "wBr" }, pickF: { q: "pkF", w: "wFac" } };
function tmPickOpts(r, id) {   /* {opts: [text], ans: text} */
  if (id === "pickS") return { opts: [tr("oFlip"), tr("oSame"), tr("oGone")], ans: tr("oFlip") };
  if (id === "pickF") return { opts: [tr("oFlipF"), tr("oDivAll"), tr("oDivOne")], ans: tr("oDivAll") };
  var e = tmBuild(r.eq.b);   /* -3(u + 2) = 2(u - 1): a term inside a bracket cannot be moved until the bracket is open */
  return { opts: [tr("oMoveN", { n: tmTermStr(e.L[0].inner[1], e.v) }), tr("oMoveN", { n: tmTermStr(e.R[0].inner[1], e.v) }), tr("oOpenB")], ans: tr("oOpenB") };
}
function tmFx(w, o) {   /* an animation record: every tile glides from where it was drawn; ghosts cancel or fly; `old` tiles show their old face for the first half */
  var from = {}, k; for (k in TMP) from[k] = TMP[k].slice();
  if (o.from) for (k in o.from) from[k] = o.from[k];
  w.fx = { t0: now(), from: from, ghosts: o.ghosts || [], pop: o.pop || [], old: o.old || {} };
  tween(1900);
}
function tmMerges(w, merges, fx) {   /* ghosts + pops for the like terms that combined */
  merges.forEach(function (m) {
    if (m.out == null) m.srcs.forEach(function (s) { fx.ghosts.push({ k: "cancel", box: fx.from[s.id], old: s }); });
    else { fx.pop.push(m.out); fx.old[m.out] = m.srcs[0]; m.srcs.forEach(function (s, i) { if (i) fx.ghosts.push({ k: "fly", box: fx.from[s.id], old: s, toId: m.out }); }); }
  });
}
function tmFinish(w, op, lines, say1) {   /* after any legal move: the strip, the pill, the re-check */
  w.last = { k: op.k, o: op.o, lines: lines }; w.moves++; w.refuse = null; w.hl = null; w.partial = null;
  sfx.pop(); say(say1, "good");
}
function tmRefuse(sk, lk, sl) { var w = S.w; w.refuse = { k: lk || sk, s: sl || null }; TMD = null; softMiss(tr(sk, sl)); }
function tmDragBox(d, box) { var cx = d.x - d.dx, cy = d.y - d.dy; return [cx - box[2] / 2, cy - box[3] / 2, box[2], box[3]]; }
function tmHit(b, x, y) { return b && x >= b[0] && x <= b[0] + b[2] && y >= b[1] && y <= b[1] + b[3]; }

function tmMoveTile(d, x, y) {   /* a tile was let go at (x, y): it must land on the + pad or the - pad of the other side - that drop IS the child's prediction of the new sign */
  var w = S.w, eq = w.eq, f = tmFind(eq, d.id), t = f.t, lay = TMG, crossed = f.side === "L" ? x > lay.eqx + 8 : x < lay.eqx - 8;
  if (!crossed) return;
  var sg = tmPadAt(lay, tmOther(f.side), x, y);
  if (!sg) { tmRefuse("mNoPad", "rNoPad"); return; }
  w.predLast = sg;
  if (sg === tmSgn(t)) { tmRefuse("mOld", tmSgn(t) > 0 ? "rAdded" : "rTaken", { a: tr(f.side === "L" ? "sideL" : "sideR"), b: tr(f.side === "L" ? "sideR" : "sideL") }); return; }
  var box = lay.byId[d.id].box, db = tmDragBox(d, box), snap = tmClone(eq), r;
  w.hist.push(snap); r = tmDoTerm(eq, d.id);
  var fx = { from: {}, ghosts: [{ k: "cancel", box: box, old: r.old }], pop: [], old: {} };
  fx.from[d.id] = db; tmFx(w, fx); tmMerges(w, r.merges, w.fx);
  w.fx.dly = {}; eq[f.side].forEach(function (q) { w.fx.dly[q.id] = 650; });   /* the tiles left behind close the gap only after the old one has cancelled */
  var op = (tmSgn(r.nt) < 0 ? "−" : "+") + tmMagStr(r.nt, eq.v);
  tmFinish(w, { k: "term", o: op }, [tmListStr([r.old, tmNeg(r.old)], eq.v) + " = 0"].concat(r.merges.map(function (m) { return m.text; }).filter(Boolean)), tr("mMoved", { o: op }));
}
function tmMoveRing(d, x, y) {
  var w = S.w, eq = w.eq, f = tmFind(eq, d.id), lay = TMG, crossed = f.side === "L" ? x > lay.eqx + 8 : x < lay.eqx - 8;
  if (!crossed) return;
  var dest = eq[tmOther(f.side)], div = f.t.a.d === 1, wk = div ? "Div" : "Mul", over = null, i;
  for (i = 0; i < dest.length; i++) if (tmHit(lay.byId[dest[i].id].box, x, y)) over = dest[i];
  if (dest.length > 1 && over) { tmRefuse("mWhole" + wk, "rWhole" + wk); return; }
  if (dest.length > 1 && !tmHit(lay.band[tmOther(f.side)], x, y)) { tmRefuse("mDropRing"); return; }
  var pr = tmRingProblem(eq, d.id); if (pr) { tmRefuse(pr, pr === "mBracket" ? "rBracket" : "rUnknown"); return; }
  w.hist.push(tmClone(eq)); var r = tmDoRing(eq, d.id), fx = { from: {}, ghosts: [], pop: r.ids.slice(), old: {} };
  r.olds.forEach(function (o) { fx.old[o.id] = o; });
  tmFx(w, fx);
  var sym = tmOpStr(r.op), sp = sym.charAt(0) + " " + sym.slice(1);
  tmFinish(w, { k: "ring", o: sym }, r.olds.map(function (o) { return tmTermStr(o, eq.v) + " " + sp + " = " + tmTermStr(tmFind(eq, o.id).t, eq.v); }), tr("mMoved", { o: sym }));
}
function tmOpenGroup(id) {
  var w = S.w, eq = w.eq, f = tmFind(eq, id); if (!f || !f.t.g) return;
  var g = f.t, ghosts = [{ k: "frame", box: TMP[id] }], pop = [];
  g.inner.forEach(function (c) { if (TMP[c.id]) ghosts.push({ k: "chip", box: TMP[c.id], text: "×" + qStr(tmMag(g)) }); });
  w.hist.push(tmClone(eq)); var r = tmDoOpen(eq, id), fx = { from: {}, ghosts: ghosts, pop: [], old: {} };
  r.g.inner.forEach(function (c) { fx.old[c.id] = c; });
  tmFx(w, fx); tmMerges(w, r.merges, w.fx);
  var m = (tmSgn(r.g) < 0 ? "−" : "") + (tmUnit(tmMag(r.g)) ? "1" : qStr(tmMag(r.g)));
  tmFinish(w, { k: "open", o: "×" + m }, r.g.inner.map(function (c, i) { var cs = tmTermStr(c, eq.v); return m + " × " + (tmSgn(c) < 0 ? "(" + cs + ")" : cs) + " = " + tmTermStr(r.nt[i], eq.v); }).concat(r.merges.map(function (q) { return q.text; }).filter(Boolean)), tr("mOpen", { m: m }));
}
function tmMultDrop(d, x, y) {   /* the number in front of a bracket let go: on ONE inner term = the "first term only" mistake; across = = refused; a tap opens */
  var w = S.w, eq = w.eq, f = tmFind(eq, d.id), lay = TMG, it = lay.byId[d.id], i;
  if (f.side === "L" ? x > lay.eqx + 8 : x < lay.eqx - 8) { tmRefuse("mBracket", "rBracket"); return; }
  for (i = 0; i < f.t.inner.length; i++) if (tmHit(lay.byId[f.t.inner[i].id].box, x, y)) { w.partial = { gid: d.id, idx: i, t0: now() }; tmRefuse("mPartial", "rPartial"); tween(2300); later(2400, invalidate); return; }
}
function tmUndo() {
  var w = S.w; if (!w.hist.length) return;
  w.eq = w.hist.pop(); w.refuse = null; w.last = null; w.hl = null; w.partial = null; w.moves = Math.max(0, w.moves - 1);
  tmFx(w, { ghosts: [], pop: [], old: {} }); w.fx.t0 = now() - 100; sfx.tick();
  say(tmSay(w), "info");
}
function tmReset() {
  var w = S.w; if (!w.key || (!w.hist.length && !w.moves)) return;
  var from = {}, k; for (k in TMP) from[k] = TMP[k].slice();
  tmLoad(w, w.key); tmFx(w, { from: from, ghosts: [], pop: [], old: {} }); sfx.tick(); say(stageSay(), "info");
}

/* ---------------------------------------------------------------- layout ---- */
function tmParts(t, v) {   /* how a tile's face is written: fac = the ringed number, den = a stacked denominator, ring = which of them wears the ring */
  var m = tmMag(t), neg = tmSgn(t) < 0;
  if (!tmIsVar(t)) return m.d === 1 ? { rest: "" + m.n } : { rest: "" + m.n, den: "" + m.d };
  if (m.d === 1) return m.n === 1 ? (neg ? { fac: "1", rest: v, ring: "fac" } : { rest: v }) : { fac: "" + m.n, rest: v, ring: "fac" };
  if (m.n === 1) return { rest: v, den: "" + m.d, ring: "den" };
  return { rest: m.n + v, den: "" + m.d };
}
function tmSF(F) { return Math.round(F * 0.78); }   /* the digits of a stacked fraction */
function tmTW(p, F, rg) {   /* rg: the ring is drawn (the tile is alone on its side), so it needs room */
  if (p.den) return Math.max(measure(p.rest, tmSF(F)), measure(p.den, tmSF(F))) + (rg && p.ring === "den" ? 44 : 24);
  return p.fac ? measure(p.fac, F) + (rg ? 40 : 6) + measure(p.rest, F) : measure(p.rest, F);
}
function tmInnerF(F, tg) { return { Fi: Math.max(34, Math.round(F * 0.82)), tgi: Math.max(40, Math.round(tg * 0.85)) }; }
function tmItemW(t, F, tg, v, rg) {
  if (!t.g) return 14 + tg + 12 + tmTW(tmParts(t, v), F, rg) + 16;
  var m = tmMag(t), q = tmInnerF(F, tg), bk = 28, w = 14 + tg + 8 + (tmUnit(m) ? 0 : measure(qStr(m), F) + 36) + bk;
  t.inner.forEach(function (c, i) { w += (i ? 8 : 0) + tmItemW(c, q.Fi, q.tgi, v); });
  return w + 6 + bk + 14;
}
function tmSideW(list, F, tg, v) { var w = 0; list.forEach(function (t, i) { w += (i ? TM_GAP : 0) + tmItemW(t, F, tg, v, list.length === 1); }); return w; }
var TM_GAP = 22, TM_G = 60;
function tmTileGeo(t, box, F, tg, v, rg) {
  var p = tmParts(t, v), x = box[0], cy = box[1] + box[3] / 2, tx = x + 14 + tg + 12, o = { p: p, cy: cy, tagCx: x + 14 + tg / 2 }, fw;
  if (p.den) {
    var sf = tmSF(F); fw = Math.max(measure(p.rest, sf), measure(p.den, sf)); o.stackCx = tx + (fw + (rg && p.ring === "den" ? 44 : 24)) / 2;
    if (rg && p.ring === "den") o.ring = { cx: o.stackCx, cy: cy + sf * 0.66, rx: measure(p.den, sf) / 2 + 22, ry: sf * 0.4 + 8 };
  } else if (p.fac) {
    fw = measure(p.fac, F); var pad = rg ? 40 : 6; o.facCx = tx + (fw + (rg ? 40 : 0)) / 2 - (rg ? 0 : 0); o.restX = tx + fw + pad;
    if (rg) o.ring = { cx: tx + (fw + 40) / 2 - 0, cy: cy, rx: fw / 2 + 20, ry: F * 0.62 + 8 }; if (!rg) o.facCx = tx + fw / 2;
  } else o.restX = tx;
  return o;
}
function tmGroupGeo(t, box, F, tg, v) {
  var x = box[0], y = box[1], h = box[3], m = tmMag(t), q = tmInnerF(F, tg), bk = 28, cx = x + 14 + tg + 8, o = { Fi: q.Fi, tgi: q.tgi, tagCx: x + 14 + tg / 2, cy: y + h / 2, inner: [] };
  if (!tmUnit(m)) { var fw = measure(qStr(m), F); o.fac = { text: qStr(m), cx: cx + (fw + 36) / 2, rx: fw / 2 + 20, ry: F * 0.62 + 8 }; cx += fw + 36; }
  o.b1 = cx + bk / 2; cx += bk;
  t.inner.forEach(function (c, i) { var iw = tmItemW(c, q.Fi, q.tgi, v); if (i) cx += 8; o.inner.push({ t: c, box: [cx, y + 15, iw, h - 30] }); cx += iw; });
  o.b2 = cx + 6 + bk / 2; return o;
}
function tmPadGeo(lay, ds) {   /* the two landing pads (+ left, - right) under the half of the board a tile is heading for; they sit in the strip band, so no tile is covered */
  var x0 = ds === "R" ? lay.eqx + 8 : 30, x1 = ds === "R" ? lay.bw - 30 : lay.eqx - 8, pw = clampN(Math.floor((x1 - x0 - 24) / 2), 150, 300), sx = (x0 + x1) / 2 - pw - 12, y = lay.nY + 4, h = lay.NH - 8;
  return { p: [sx, y, pw, h], m: [sx + pw + 24, y, pw, h] };
}
function tmPadAt(lay, ds, x, y) {   /* +1 / -1 when the point is on a pad (a little forgiving), else 0 */
  var pg = lay.pads[ds], hit = function (b) { return x >= b[0] - 20 && x <= b[0] + b[2] + 20 && y >= b[1] - 30 && y <= b[1] + b[3] + 30; };
  return hit(pg.p) ? 1 : hit(pg.m) ? -1 : 0;
}
function tmLayout(eq, bw, bh) {
  /* the figure fills the board: the type grows for a short equation (down to the old size for the widest), and each side sits centred in its own half */
  var NH = 112, CH = 104, thMax = clampN(bh - 350 - 6, 104, 190), s = 2.0, F, tg, TH, wL, wR;
  for (;;) {
    F = Math.max(34, Math.round(56 * s)); tg = Math.max(44, Math.round(40 * s)); TH = clampN(Math.round(F * 1.75), 104, 190);
    wL = tmSideW(eq.L, F, tg, eq.v); wR = tmSideW(eq.R, F, tg, eq.v);
    if ((TH <= thMax && wL + wR + 88 + 2 * TM_G <= bw) || s <= 0.62) break; s -= 0.04;
  }
  var used = 44 + 44 + TH + 18 + NH + CH + 28, free = Math.max(0, bh - used);
  var rowY = 88 + Math.round(free * 0.3), nY = rowY + TH + 18, cY = bh - 28 - CH;
  var eqx = clampN(bw / 2, 44 + wL + TM_G, bw - 44 - wR - TM_G), lay = { bw: bw, bh: bh, TH: TH, NH: NH, CH: CH, rowY: rowY, nY: nY, cY: cY, F: F, tg: tg, eqx: eqx, items: [], byId: {}, sideBox: {}, band: {}, rings: [], mults: [], pads: {} };
  var half = { L: [44, eqx - TM_G], R: [eqx + TM_G, bw - 44] };
  ["L", "R"].forEach(function (sd) {
    var list = eq[sd], ws = list.map(function (t) { return tmItemW(t, F, tg, eq.v, list.length === 1); }), tot = ws.reduce(function (a, b) { return a + b; }, 0) + TM_GAP * Math.max(0, list.length - 1), x = half[sd][0] + (half[sd][1] - half[sd][0] - tot) / 2, x00 = x, i;
    for (i = 0; i < list.length; i++) {
      var box = [x, rowY, ws[i], TH], it = { id: list[i].id, t: list[i], side: sd, idx: i, box: box }; lay.items.push(it); lay.byId[it.id] = it;
      if (list[i].g) { var gg = tmGroupGeo(list[i], box, F, tg, eq.v); gg.inner.forEach(function (c) { lay.byId[c.t.id] = { id: c.t.id, t: c.t, side: sd, box: c.box, inG: list[i].id }; }); it.gg = gg; }
      x += ws[i] + TM_GAP;
    }
    lay.sideBox[sd] = [x00, rowY - 14, tot, TH + 28];
    lay.band[sd] = [x00 - 14, rowY + TH + 10, tot + 28, nY + NH - rowY - TH - 14];
  });
  lay.pads.L = tmPadGeo(lay, "L"); lay.pads.R = tmPadGeo(lay, "R");
  return lay;
}
function tmBox(lay, id, tgt) {   /* the layout box, eased from where the tile was drawn when the last move happened */
  var fx = lay.fx; if (!fx || !fx.from[id]) return tgt;
  var p = ease((now() - fx.t0 - ((fx.dly && fx.dly[id]) || 0)) / 520), f = fx.from[id]; if (p >= 1) return tgt;
  return [f[0] + (tgt[0] - f[0]) * p, f[1] + (tgt[1] - f[1]) * p, f[2] + (tgt[2] - f[2]) * p, f[3] + (tgt[3] - f[3]) * p];
}

/* ---------------------------------------------------------------- drawing ---- */
function tmStack(g, top, den, cx, cy, F, fill) {   /* a stacked fraction: baselines 1.32 lines apart (the text boxes of the two lines never touch, at any size), the bar between them */
  var f = tmSF(F), tw = Math.max(measure(top, f), measure(den, f)) + 14;
  txt(g, top, cx, cy - f * 0.3, { anchor: "middle", fill: fill }).setAttribute("font-size", f);
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3, f * 0.07), "stroke-linecap": "round" }, g);
  txt(g, den, cx, cy + f * 1.02, { anchor: "middle", fill: fill }).setAttribute("font-size", f);
}
function tmRingShape(g, r, o) { o = o || {}; return el("ellipse", { cx: r.cx, cy: r.cy, rx: r.rx, ry: r.ry, fill: o.fill || "none", "fill-opacity": o.fill ? 0.5 : null, stroke: o.stroke || C.purple, "stroke-width": o.sw || 5, "stroke-dasharray": o.solid ? null : "12 8", "stroke-linecap": "round" }, g); }
function tmTag(g, cx, cy, d, sg) {
  el("circle", { cx: cx, cy: cy, r: d / 2, fill: sg < 0 ? C.coral : C.good }, g);
  txt(g, sg < 0 ? "−" : "+", cx, cy + d * 0.95 * 0.33, { anchor: "middle", fill: "#fff" }).setAttribute("font-size", Math.round(d * 0.95));
}
function tmDrawTile(g, t, box, o) {   /* o: F, tg, v, sign (shown), tint "ok"|"mv", hl, alpha, shadow, rg (the tile is alone on its side: it wears a ring) */
  var gg = grp(g, o.alpha != null ? { opacity: o.alpha, "data-own": "1" } : { "data-own": "1" }), x = box[0], y = box[1], w = box[2], h = box[3], sg = o.sign || tmSgn(t), ge = tmTileGeo(t, box, o.F, o.tg, o.v, o.rg), p = ge.p, F = o.F, cy = ge.cy;
  el("rect", { x: x, y: y, width: w, height: h, rx: Math.min(26, h / 4), fill: o.tint === "ok" ? C.goodPale : o.tint === "mv" ? C.accentPale : "#fff", stroke: o.hl ? C.warm : o.tint === "ok" ? C.good : o.tint === "mv" ? C.accent : C.hair, "stroke-width": o.hl ? 8 : 3.5, filter: o.shadow ? "url(#fCard)" : null }, gg);
  tmTag(gg, ge.tagCx, cy, o.tg, sg);
  if (p.den) tmStack(gg, p.rest, p.den, ge.stackCx, cy, F, C.ink);
  else if (p.fac) { txt(gg, p.fac, ge.facCx, cy + F * 0.35, { anchor: "middle", fill: C.ink }).setAttribute("font-size", F); txt(gg, p.rest, ge.restX, cy + F * 0.35, { fill: C.accentDark }).setAttribute("font-size", F); }
  else txt(gg, p.rest, ge.restX, cy + F * 0.35, { fill: tmIsVar(t) ? C.accentDark : C.ink }).setAttribute("font-size", F);
  return ge;
}
function tmDrawGroup(g, t, box, o, lay) {
  var gg = grp(g, { "data-own": "1" }), x = box[0], y = box[1], w = box[2], h = box[3], sg = tmSgn(t), part = S.w.partial, i, showP0 = part && part.gid === t.id && now() - part.t0 < 2300, ge;
  if (showP0) {   /* the "first term only" picture: the one product is wider than its tile was, so the frame grows leftwards to hold it */
    var t2 = tmClone(t), l0 = lScale(tmVal(t.inner[part.idx]), t.m), w2; t2.inner[part.idx] = { g: 0, id: t.inner[part.idx].id, a: l0.a, b: l0.b };
    w2 = tmItemW(t2, o.F, o.tg, o.v); box = [x + w - w2, y, w2, h]; x = box[0]; w = w2; t = t2;
  }
  ge = tmGroupGeo(t, box, o.F, o.tg, o.v);
  el("rect", { x: x, y: y, width: w, height: h, rx: 28, fill: "#F3F1FF", stroke: o.hl ? C.warm : "#B9B5F2", "stroke-width": o.hl ? 8 : 3.5 }, gg);
  tmTag(gg, ge.tagCx, ge.cy, o.tg, sg);
  if (ge.fac) { txt(gg, ge.fac.text, ge.fac.cx, ge.cy + o.F * 0.35, { anchor: "middle", fill: C.ink }).setAttribute("font-size", o.F); tmRingShape(gg, { cx: ge.fac.cx, cy: ge.cy, rx: ge.fac.rx, ry: ge.fac.ry }); }
  [[ge.b1, 1], [ge.b2, -1]].forEach(function (b) { el("path", { d: "M" + (b[0] + 7 * b[1]) + " " + (y + 18) + " Q" + (b[0] - 11 * b[1]) + " " + ge.cy + " " + (b[0] + 7 * b[1]) + " " + (y + h - 18), fill: "none", stroke: C.purple, "stroke-width": 7, "stroke-linecap": "round" }, gg); });
  var showP = part && part.gid === t.id && now() - part.t0 < 2300;
  ge.inner.forEach(function (c, k) {
    TMP[c.t.id] = c.box;
    if (showP && k !== part.idx) { el("rect", { x: c.box[0], y: c.box[1], width: c.box[2], height: c.box[3], rx: 22, fill: "#FDEDEA", stroke: C.coral, "stroke-width": 4, "stroke-dasharray": "10 8" }, gg); txt(gg, "?", c.box[0] + c.box[2] / 2, c.box[1] + c.box[3] / 2 + 14, { anchor: "middle", fill: C.coralDark, size: "xl" }); return; }
    var tile = c.t;
    tmDrawTile(gg, tile, c.box, { F: ge.Fi, tg: ge.tgi, v: o.v, tint: showP && k === part.idx ? "mv" : "" });
  });
  return ge;
}
function tmChipRow(g, y, items, cx) {   /* a centred row of readout chips: [{text, fill, stroke, ink, tick}] */
  var ws = items.map(function (c) { return measure(c.text, T.micro) + 34 + (c.tick ? 40 : 0); }), tot = ws.reduce(function (a, b) { return a + b; }, 0) + 16 * (items.length - 1), x = cx - tot / 2;
  items.forEach(function (c, i) {
    var w = ws[i], gg = grp(g, c.pop ? { class: "np-pop", style: c.pop, "data-own": c.own ? "1" : null } : { "data-own": c.own ? "1" : null });
    el("rect", { x: x, y: y - 24, width: w, height: 48, rx: 24, fill: c.fill || "#fff", stroke: c.stroke || C.hair, "stroke-width": 3 }, gg);
    if (c.tick) tickMark(gg, x + 30, y + 1, 18, c.stroke);
    txt(gg, c.text, x + (c.tick ? 54 : 17), y + T.micro * 0.35, { size: "micro", fill: c.ink || C.ink });
    x += w + 16;
  });
}
function tmCenterText(g, s, cx, cy, maxw, fill) {
  var ls = wrapLines(s, maxw, T.micro), n = Math.min(2, ls.length), i;
  for (i = 0; i < n; i++) txt(g, ls[i], cx, cy - (n - 1) * 19 + i * 38 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: fill || C.inkSoft, weight: REG });
}
function tmStrip(g, lay, w, solved) {
  var bw = lay.bw, y0 = lay.nY, NH = lay.NH, cy = y0 + NH / 2, eq = w.eq, ring = TMD && TMD.k === "ring" ? TMD : null, pop = w.fx ? anim(w.fx.t0, 500) : null;
  if (ring || (TMD && TMD.k === "tile")) return;   /* the strip is the whole-side drop zone while a ring is dragged (tmDropZone), and holds the + / - pads while a tile is */
  if (w.refuse) {
    var wx = 56, ww = bw - 112, s = tr(w.refuse.k, w.refuse.s), ls = wrapLines(s, ww - 150, T.micro), n = Math.min(2, ls.length), i;
    el("rect", { x: wx, y: y0, width: ww, height: NH, rx: 26, fill: "#FDEDEA", stroke: C.coral, "stroke-width": 4 }, g);
    el("circle", { cx: wx + 52, cy: cy, r: 24, fill: C.coral }, g); el("path", { d: "M" + (wx + 43) + " " + (cy - 9) + " l18 18 M" + (wx + 61) + " " + (cy - 9) + " l-18 18", stroke: "#fff", "stroke-width": 5, "stroke-linecap": "round" }, g);
    for (i = 0; i < n; i++) txt(g, ls[i], wx + 100, cy - (n - 1) * 19 + i * 38 + T.micro * 0.35, { size: "micro", fill: C.coralDark });
    return;
  }
  var L1 = w.last, row2 = [];
  if (L1) {
    var chipA = { text: L1.o, fill: C.accentPale, stroke: C.accent, ink: C.accentDark, pop: pop, own: 1 };
    if (L1.k === "open") tmChipRow(g, y0 + 32, [chipA, { text: tr("inEvery"), fill: "#fff", ink: C.inkSoft }], bw / 2);
    else {
      var lw = measure(tr("bothSides"), T.micro), cw = measure(L1.o, T.micro) + 34, sL = lay.sideBox.L, sR = lay.sideBox.R;
      var cl = clampN(sL[0] + sL[2] / 2, 44 + cw / 2, lay.eqx - 24 - lw / 2 - cw / 2), cr = clampN(sR[0] + sR[2] / 2, lay.eqx + 24 + lw / 2 + cw / 2, bw - 44 - cw / 2);
      tmChipRow(g, y0 + 32, [chipA], cl); tmChipRow(g, y0 + 32, [chipA], cr);
      txt(g, tr("bothSides"), lay.eqx, y0 + 32 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.inkSoft, weight: REG });
    }
    L1.lines.forEach(function (m) { row2.push({ text: m, fill: "#fff", ink: C.ink, own: 1 }); });   /* the arithmetic of the move the child chose: their own working */
  }
  if (solved) row2.push({ text: tr("solvedW") + " " + tmSolStr(eq, w.sol0), fill: C.goodPale, stroke: C.good, ink: C.goodDark, tick: 1 });   /* only after Check closed the round */
  else if (L1) row2.push({ text: tr("sameSol"), fill: C.goodPale, stroke: C.good, ink: C.goodDark, tick: 1 });
  var tw2 = function () { return row2.reduce(function (a, c) { return a + measure(c.text, T.micro) + 50 + (c.tick ? 40 : 0); }, 0); };
  while (row2.length > 1 && tw2() > bw - 100) row2.shift();
  if (row2.length) tmChipRow(g, y0 + (L1 ? 86 : cy - y0), row2, bw / 2);
  else { var gk = TM_GUIDE[S.i + ":" + stepId()]; if (gk) tmCenterText(g, tr(gk), bw / 2, cy, bw - 160); }   /* a guide only the first time each handle appears */
}
function tmDrawPads(g, lay, eq, dt, hl, crossed) {   /* two landing pads for the term in the air: where the child lets it go is the sign they predict */
  var f = tmFind(eq, dt.id), ds = tmOther(f.side), pg = lay.pads[ds], hov = crossed ? tmPadAt(lay, ds, dt.x, dt.y) : 0, mag = tmMagStr(f.t, eq.v), gg = grp(g, { opacity: crossed ? 1 : 0.8 });
  [[1, pg.p], [-1, pg.m]].forEach(function (q) {
    var sg = q[0], b = q[1], col = sg > 0 ? C.good : C.coral, on = hov === sg, glow = hl && hl.sign === sg;
    el("rect", { x: b[0], y: b[1], width: b[2], height: b[3], rx: 26, fill: sg > 0 ? C.goodPale : "#FDEDEA", stroke: glow ? C.warm : col, "stroke-width": on || glow ? 8 : 4, "stroke-dasharray": on ? null : "14 10" }, gg);
    tmTag(gg, b[0] + 52, b[1] + b[3] / 2, 64, sg);
    txt(gg, mag, b[0] + 98, b[1] + b[3] / 2 + T.xl * 0.35, { size: "xl", fill: C.ink, maxw: b[2] - 98 - 16, sizes: ["xl", "speech", "prompt", "label"] });
  });
}
function tmDropZone(g, lay, eq, ring) {   /* a ring in the air: the whole other side is the target (its lower band takes the drop on a many-term side) */
  var f = tmFind(eq, ring.id), ds = tmOther(f.side), sb = lay.sideBox[ds], b = lay.band[ds], inB = tmHit(b, ring.x, ring.y);
  el("rect", { x: sb[0] - 16, y: sb[1] - 6, width: sb[2] + 32, height: b[1] + b[3] - sb[1] + 6, rx: 28, fill: C.accentPale, "fill-opacity": inB ? 0.9 : 0.6, stroke: C.accent, "stroke-width": 4, "stroke-dasharray": "14 10" }, g);
  txt(g, tr("wholeSide"), b[0] + b[2] / 2, b[1] + b[3] / 2 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.accentDark, maxw: Math.max(160, b[2] - 20) });
}
function tmGhosts(g, lay, fx) {
  var t = now() - fx.t0, F = lay.F, tg = lay.tg, v = S.w.eq.v;
  fx.ghosts.forEach(function (gh) {
    if (!gh.box) return;
    if (gh.k === "cancel") {
      if (t > 900) return; var a = t < 450 ? 1 : Math.max(0, 1 - (t - 450) / 450), tile = t < 380 ? gh.old : { g: 0, a: Q(0), b: Q(0) };
      tmDrawTile(g, tile, gh.box, { F: F, tg: tg, v: v, alpha: a, tint: "mv" });
    } else if (gh.k === "fly") {
      if (t > 900) return; var tb = lay.byId[gh.toId], p = ease(t / 600), b = tb ? tb.box : gh.box, a2 = t < 520 ? 1 : Math.max(0, 1 - (t - 520) / 380);
      tmDrawTile(g, gh.old, [gh.box[0] + (b[0] - gh.box[0]) * p, gh.box[1] + (b[1] - gh.box[1]) * p, gh.box[2], gh.box[3]], { F: F, tg: tg, v: v, alpha: a2 });
    } else if (gh.k === "chip") {
      if (t > 1100) return; var a3 = t < 450 ? 1 : Math.max(0, 1 - (t - 450) / 650), cx = gh.box[0] + gh.box[2] / 2, gg = grp(g, { opacity: a3 }), cw = measure(gh.text, T.micro) + 30;
      el("rect", { x: cx - cw / 2, y: gh.box[1] - 40, width: cw, height: 44, rx: 22, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, gg); txt(gg, gh.text, cx, gh.box[1] - 40 + 22 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.accentDark });
    } else if (gh.k === "frame") {
      if (t > 500) return; el("rect", { x: gh.box[0], y: gh.box[1], width: gh.box[2], height: gh.box[3], rx: 28, fill: "#F3F1FF", stroke: "#B9B5F2", "stroke-width": 3.5, opacity: Math.max(0, 1 - t / 500) }, g);
    }
  });
}
function tmRecap(g, bw, bh) {   /* the board of a "think" step: the equations just solved; once the step is closed, the rule in the book's words */
  var w = S.w, id = stepId(), n = w.done.length, y0 = 62, rh = 96, gap = 14, fg = grp(g, { "data-fig": "1" });
  txt(g, tr("pkRecap"), 56, y0, { size: "micro", weight: REG, fill: C.inkSoft, maxw: bw - 112 });
  w.done.forEach(function (d, k) {
    var cy = y0 + 22 + rh / 2 + k * (rh + gap), s = d.a + "   →   " + d.b;
    el("rect", { x: 56, y: cy - rh / 2, width: bw - 112, height: rh, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, fg);
    txt(fg, s, bw / 2, cy + T.xl * 0.35, { anchor: "middle", fill: C.ink, size: "xl", maxw: bw - 160, sizes: ["xl", "speech", "prompt", "label"] });
  });
  if (S.closed && TMPICK[id]) {
    var lay = layoutData(tr(TMPICK[id].w), bw - 112 - 72, ["label", "micro"]), y1 = y0 + 22 + n * (rh + gap) + 6, hh = Math.min(bh - 44 - y1, lay.lines.length * 40 + 40), i;
    el("rect", { x: 56, y: y1, width: bw - 112, height: hh, rx: 26, fill: C.goodPale, stroke: C.good, "stroke-width": 3 }, g);
    for (i = 0; i < lay.lines.length; i++) txt(g, lay.lines[i], 92, y1 + 20 + 40 * i + T[lay.size] * 0.85, { size: lay.size, weight: REG, fill: C.goodDark });
  }
}
function tmHasRing(eq) { return ["L", "R"].some(function (sd) { return eq[sd].length === 1 && tmIsVar(eq[sd][0]) && !tmUnit(eq[sd][0].a); }); }
function tmHasGroup(eq) { return eq.L.concat(eq.R).some(function (t) { return t.g; }); }
function tmSay(w) {   /* the neutral instruction: it names what is ON the board, never which move comes next (that is the hint ladder's job) */
  return tr(tmHasGroup(w.eq) ? "sayOpen" : tmHasRing(w.eq) ? "sayRing" : "sayMove");
}
var TM_GUIDE = { "0:a": "gMove", "0:b": "gRing", "3:a": "gOpen" };   /* the first-time guides, by round:step - where each kind of handle first appears */

/* ---------------------------------------------------------------- the engine ---- */
ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = { done: [] }; return tmLoad(w, r.eq[r.steps[0]]); },
  onStep: function (r, id, w) {
    TMD = null; if (w.key) w.done.push({ a: w.start, b: w.eq.v + " = " + qStr(w.sol0) });
    if (isPick(id)) { w.key = null; w.eq = null; } else tmLoad(w, r.eq[id]);
  },
  task: function (r, id, w) {
    if (isPick(id)) { var q = TMPICK[id].q; return tr(q, q === "pkB" ? { e: tmEqStr(tmBuild(r.eq.b)) } : null); }
    return tr("tSolve", { e: w.start });
  },
  say: function (r, id, w) { return isPick(id) ? tr("sayPick") : tmSay(w); },
  /* Check is on as soon as the child has made a move, NOT when the unknown stands alone: a Check that lights up exactly when they are done would tell them so */
  ready: function (r, id, w) { return !!w.eq && w.moves > 0; },
  judge: function (r, id, w) {
    if (tmSolved(w)) return null;
    if (!tmIso(w.eq)) { S.tries[id] = (S.tries[id] || 0) - 1; return { kind: "early" }; }   /* "not alone yet" is not a wrong answer: the shell is about to add the try, so give it back */
    return { kind: "sol" };
  },
  reveal: function (r, id, w) { w.eq = tmAuto(w.eq); w.fx = null; w.last = null; w.refuse = null; TMD = null; },
  pick: function (r, id) { return tmPickOpts(r, id); },
  truth: function (r) {
    var id = r.steps[r.steps.length - 1];
    if (isPick(id)) return tmPickOpts(r, id).ans;
    return r.steps.map(function (s) { var e = tmBuild(r.eq[s]); return tmSolStr(e, tmSol(e).x); }).join("; ");
  },
  msg: function (r, id, kind, j) {
    if (isPick(id)) return kind === "right" ? tr("rPick") : kind === "ans" ? tr("ansPick") : tr("missPick");
    var w = S.w; return kind === "right" ? tr("rSolved", { e: w.eq ? tmSolStr(w.eq, w.sol0) : "" }) : kind === "ans" ? tr("ansSol") : j && j.kind === "early" ? tr("missEarly") : tr("missSol");
  },
  hints: function (r, id, w) {
    if (isPick(id)) return [tr("hPk1"), tr("hPk2")];
    var sg = tmSuggest(w.eq), t, a;
    if (sg.kind === "open") return [tr("hOpen1"), tr("hOpen2"), tr("hOpen3")];
    if (sg.kind === "ring") { a = sg.t.a; var dv = a.d !== 1; return [tr(dv ? "hRingD1" : "hRingM1"), tr(dv ? "hRingD2" : "hRingM2"), tr("hRing3")]; }
    if (sg.kind === "term") { t = sg.t; var ts = tmTermStr(t, w.eq.v); return [tr("hTerm1", { t: ts }), tr("hTerm2", { t: ts }), tr("hTerm3", { s: tmSgn(t) > 0 ? "−" : "+" })]; }
    return [tr("hOpen1"), tr("hTerm2", { t: "" }), tr("hRing3")];
  },
  onHint: function (r, id, w, rung) {
    if (rung !== 2 || !w.eq) return;
    var sg = tmSuggest(w.eq); w.hl = { id: sg.id || 0, sign: sg.kind === "term" ? -tmSgn(sg.t) : 0, until: now() + 9000 }; later(9100, invalidate);
  },
  working: function (r) {   /* the model path (the equation itself is on the task card), then the book's sentence for the first kind of move it used: one rule only, the card has to fit the board */
    var id = stepId(); if (isPick(id)) return [tr(TMPICK[id].w)];
    var t = tmTrace(tmBuild(r.eq[id])), o = t.lines.slice(1), k = t.kinds;
    o.push(tr(k.indexOf("T") >= 0 ? "wSign" : k.indexOf("F") >= 0 ? "wFac" : "wDiv"));
    return o;
  },
  snap: function (r, w, id) { return w.eq ? { equation: tmEqStr(w.eq), movesMade: w.moves, predictedSign: w.predLast ? (w.predLast > 0 ? "+" : "−") : "", unknownAlone: !!tmIso(w.eq), solutionUnchanged: tmSol(w.eq).kind === "one" && qEq(tmSol(w.eq).x, w.sol0) } : { equation: "" }; },
  solve: function (r, id, w) { if (!w.eq) return; w.eq = tmAuto(w.eq); w.fx = null; w.last = null; w.refuse = null; w.moves = Math.max(1, w.moves); TMD = null; },
  wrong: function (r, id, w) { if (!w.eq) return; w.eq = tmAuto(w.eq); var o = tmIso(w.eq); if (o) o.c.b = qAdd(o.c.b, Q(1)); w.fx = null; w.last = null; w.refuse = null; w.moves = Math.max(1, w.moves); TMD = null; },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(); if (isPick(id) || !w.eq || !TMG) return;
    if (kind === "down") {
      w.refuse = null; w.hl = null;
      var m = /^(tile|ring|mult):(\d+)$/.exec(name); if (!m) { TMD = null; return; }
      var it = TMG.byId[+m[2]], ge, cx, cy;
      if (!it) { TMD = null; return; }
      cx = TMP[it.id] ? TMP[it.id][0] + TMP[it.id][2] / 2 : it.box[0] + it.box[2] / 2; cy = TMP[it.id] ? TMP[it.id][1] + TMP[it.id][3] / 2 : it.box[1] + it.box[3] / 2;
      if (m[1] !== "tile") { var rc = TMG.rings.concat(TMG.mults).filter(function (q) { return q.id === +m[2]; })[0]; if (rc) { cx = rc.cx; cy = rc.cy; } }
      TMD = { k: m[1], id: +m[2], x: x, y: y, dx: x - cx, dy: y - cy }; return;
    }
    if (!TMD) return;
    if (kind === "move") { TMD.x = x; TMD.y = y; return; }
    var d = TMD; TMD = null;
    if (kind === "cancel") return;
    if (!moved) { if (d.k === "mult") tmOpenGroup(d.id); return; }
    d.x = x; d.y = y;
    if (d.k === "tile") tmMoveTile(d, x, y); else if (d.k === "ring") tmMoveRing(d, x, y); else tmMultDrop(d, x, y);
  },
  draw: function (g, bw, bh) {
    var w = S.w, id = stepId();
    if (isPick(id) || !w.eq) { TMG = null; tmRecap(g, bw, bh); return; }
    var eq = w.eq, lay = tmLayout(eq, bw, bh), fx = w.fx && now() - w.fx.t0 < 1900 ? w.fx : null, hs = [], iso = tmIso(eq), solved = S.closed && tmSolved(w), hl = w.hl && now() < w.hl.until ? w.hl : null, tint;
    lay.fx = fx; TMG = lay; TMP = { "=": [lay.eqx, 0, 0, 0] };
    var dt = TMD && TMD.k === "tile" ? TMD : null, tf = dt ? tmFind(eq, dt.id) : null, crossed = dt && tf && (tf.side === "L" ? dt.x > lay.eqx + 8 : dt.x < lay.eqx - 8);
    if (dt && tf) { var ds = tmOther(tf.side); el("rect", { x: ds === "R" ? lay.eqx + 6 : 30, y: lay.rowY - 26, width: ds === "R" ? bw - 30 - lay.eqx - 6 : lay.eqx - 36, height: lay.TH + 52, rx: 26, fill: C.accentPale, "fill-opacity": crossed ? 0.8 : 0.4, stroke: C.accent, "stroke-width": 3, "stroke-dasharray": "14 10" }, g); }
    if (TMD && TMD.k === "ring" && tmFind(eq, TMD.id)) tmDropZone(g, lay, eq, TMD);
    /* the main figure: the = line and every tile (the zones, the strip and the transparent hit areas stay outside it, so they cannot inflate it) */
    var fig = grp(g, { "data-fig": "1" });
    var ey0 = lay.rowY - 10, ey1 = lay.rowY + lay.TH + 10, ecy = (ey0 + ey1) / 2;
    el("line", { x1: lay.eqx, x2: lay.eqx, y1: ey0, y2: ey1, stroke: C.accentDark, "stroke-width": 10, "stroke-linecap": "round" }, fig);
    el("circle", { cx: lay.eqx, cy: ecy, r: 38, fill: "#fff", stroke: C.accentDark, "stroke-width": 6 }, fig);
    el("line", { x1: lay.eqx - 18, x2: lay.eqx + 18, y1: ecy - 9, y2: ecy - 9, stroke: C.accentDark, "stroke-width": 8, "stroke-linecap": "round" }, fig);
    el("line", { x1: lay.eqx - 18, x2: lay.eqx + 18, y1: ecy + 9, y2: ecy + 9, stroke: C.accentDark, "stroke-width": 8, "stroke-linecap": "round" }, fig);
    if (fx) tmGhosts(fig, lay, fx);
    lay.items.forEach(function (it) {
      var t = it.t, box = tmBox(lay, it.id, it.box), alone = eq[it.side].length === 1, oldT = fx && fx.old[it.id] && now() - fx.t0 < 480 ? fx.old[it.id] : null, glow = hl && hl.id === it.id;
      TMP[it.id] = box;
      tint = solved && iso && (it.id === iso.v.id || it.id === iso.c.id) ? "ok" : (t.mv ? "mv" : "");   /* the green "done" tint only after Check */
      if (dt && dt.id === it.id) { el("rect", { x: box[0], y: box[1], width: box[2], height: box[3], rx: 26, fill: "none", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "10 8" }, fig); return; }
      var pp = fx && fx.pop.indexOf(it.id) >= 0 && now() - fx.t0 > 500 && now() - fx.t0 < 900 ? 1 + 0.1 * Math.sin((now() - fx.t0 - 500) / 400 * Math.PI) : 1, bb = pp === 1 ? box : [box[0] - box[2] * (pp - 1) / 2, box[1] - box[3] * (pp - 1) / 2, box[2] * pp, box[3] * pp];
      if (t.g) {
        var ge = tmDrawGroup(fig, t, bb, { F: lay.F, tg: lay.tg, v: eq.v, hl: glow }, lay);
        var hg = grp(g, {}); el("rect", { x: bb[0], y: bb[1], width: bb[2], height: bb[3], fill: "transparent" }, hg); mkTap(hg, "open:" + it.id, "open the bracket", A(function () { tmOpenGroup(it.id); }), false);
        if (ge.fac) { lay.mults.push({ id: it.id, cx: ge.fac.cx, cy: ge.cy }); hs.push({ name: "mult:" + it.id, cx: ge.fac.cx, cy: ge.cy, w: Math.max(84, ge.fac.rx * 2), h: 90, last: 1 }); }
        else hs.push({ name: "mult:" + it.id, cx: ge.tagCx, cy: ge.cy, w: 84, h: 84, last: 1 });
      } else {
        var shown = oldT || t; tmDrawTile(fig, shown, bb, { F: lay.F, tg: lay.tg, v: eq.v, tint: tint, hl: glow, rg: alone });
        var zero = !tmIsVar(t) && t.b.n === 0;
        if (!zero) hs.push({ name: "tile:" + it.id, cx: bb[0] + bb[2] / 2, cy: bb[1] + bb[3] / 2, w: Math.max(84, bb[2]), h: Math.max(84, bb[3]) });
        var gp = tmTileGeo(shown, bb, lay.F, lay.tg, eq.v, alone);
        if (alone && gp.ring && !oldT) {
          var rg = gp.ring, ringDrag = TMD && TMD.k === "ring" && TMD.id === it.id;
          tmRingShape(fig, rg, { sw: ringDrag ? 3 : 5, stroke: glow ? C.warm : C.purple }); if (glow) tmRingShape(fig, rg, { sw: 10, stroke: C.warm, solid: 1 });
          lay.rings.push({ id: it.id, cx: rg.cx, cy: rg.cy, rx: rg.rx, ry: rg.ry, a: t.a });
          hs.push({ name: "ring:" + it.id, cx: rg.cx, cy: rg.cy, w: Math.max(88, rg.rx * 2), h: Math.max(88, rg.ry * 2), last: 1 });
        }
      }
    });
    tmStrip(g, lay, w, solved);
    if (dt && tf) tmDrawPads(g, lay, eq, dt, hl, crossed);
    /* the controls: Undo and Reset only - a sign is chosen by where the tile lands, not by a button */
    var cy0 = lay.cY, rx0 = bw - 56 - 190;
    bbtn(g, "reset", "Reset", rx0, cy0, 190, 104, tr("reset"), tmReset, { kind: "ghost", size: "prompt", disabled: S.closed || (!w.hist.length && !w.moves) });
    bbtn(g, "undo", "Undo", rx0 - 14 - 190, cy0, 190, 104, tr("undo"), tmUndo, { kind: "ghost", size: "prompt", disabled: S.closed || !w.hist.length });
    /* what is being dragged, above everything but below the handles: the tag shows the sign the tile is hovering over; the body stays neutral (a green body would say "right") */
    if (dt && tf) {
      var it0 = lay.byId[dt.id], db = tmDragBox(dt, it0.box), sg0 = tmSgn(it0.t), hov = crossed ? tmPadAt(lay, tmOther(tf.side), dt.x, dt.y) : 0;
      tmDrawTile(g, it0.t, db, { F: lay.F, tg: lay.tg, v: eq.v, sign: hov || sg0, tint: "mv", shadow: 1 });
    }
    if (TMD && (TMD.k === "ring" || TMD.k === "mult")) {
      var rr = (TMD.k === "ring" ? lay.rings : lay.mults).filter(function (q) { return q.id === TMD.id; })[0], rcx = TMD.x - TMD.dx, rcy = TMD.y - TMD.dy;
      if (rr) {
        var rrx = rr.rx || 44, rry = rr.ry || 44, op = TMD.k === "ring" ? tmOpStr(rr.a) : "×";
        tmRingShape(g, { cx: rcx, cy: rcy, rx: rrx, ry: rry }, { fill: "#fff", sw: 6, solid: 1 });
        if (TMD.k === "ring") { var ow = measure(op, T.micro) + 30; el("rect", { x: rcx - ow / 2, y: rcy - rry - 52, width: ow, height: 44, rx: 22, fill: C.accentPale, stroke: C.accent, "stroke-width": 3 }, g); txt(g, op, rcx, rcy - rry - 52 + 22 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.accentDark }); }
      }
    }
    /* every handle is drawn LAST (rings and bracket numbers after the tiles under them), so nothing sits on top and swallows a press */
    hs.sort(function (a, b) { return (a.last || 0) - (b.last || 0); }).forEach(function (h) { var hg = grp(g, { "data-drag": h.name }); el("rect", { x: h.cx - h.w / 2, y: h.cy - h.h / 2, width: h.w, height: h.h, fill: "transparent" }, hg); });
  },
  geo: function () {
    var l = TMG, eq = S.w.eq; if (!l || !eq) return null;
    return { eqx: l.eqx, rowY: l.rowY, TH: l.TH, band: l.band, sideBox: l.sideBox, pads: l.pads,
      tiles: l.items.filter(function (it) { return !it.t.g; }).map(function (it) { var b = TMP[it.id] || it.box; return { id: it.id, side: it.side, cx: b[0] + b[2] / 2, cy: b[1] + b[3] / 2, w: b[2], term: tmTermStr(it.t, eq.v) }; }),
      groups: l.items.filter(function (it) { return it.t.g; }).map(function (it) { var b = TMP[it.id] || it.box; return { id: it.id, side: it.side, cx: b[0] + b[2] / 2, cy: b[1] + b[3] / 2, inner: it.gg.inner.map(function (c) { return { id: c.t.id, cx: c.box[0] + c.box[2] / 2, cy: c.box[1] + c.box[3] / 2 }; }), mult: l.mults.filter(function (q) { return q.id === it.id; })[0] || null }; }),
      rings: l.rings, eq: tmEqStr(eq) };
  },
  /* the strings that must be unreadable before Check on THIS step: the answer in the forms it could be drawn as (the equation tiles and the move records are the child's own work: data-own) */
  secrets: function (r, id, w) {
    if (isPick(id)) return [tmPickOpts(r, id).ans];
    if (!w || !w.eq || !w.sol0) return [];
    var q = qStr(w.sol0), o = [w.eq.v + " = " + q];
    if (q.indexOf("/") > 0) o.push(q);   /* a bare fraction is unmistakably the answer; a bare whole number (2, 30, 90) is also a score, a divisor, a given - only "x = 2" counts */
    return o;
  },
  /* every round's stored answer, re-derived by routes that do not share code with the tile engine: the equation written out by hand as a function of the unknown (two evaluations give the root of a straight line),
     the answer written out by hand, and a full solve by the model path. Nothing here is random, so there is no x200. */
  selfcheck: function () {
    var bad = [], X = Q, hand = {
      e11: [function (x) { return qAdd(qMul(X(11), x), X(-5)); }, function () { return X(61); }, "6"],
      e1a: [function (x) { return qMul(X(2), x); }, function () { return X(60); }, "30"],
      e1b: [function () { return X(-8); }, function (x) { return qSub(qMul(X(5), x), X(3)); }, "−1"],
      e2a: [function (x) { return qMul(X(-53), x); }, function () { return X(-15); }, "15/53"],
      e2b: [function (x) { return qSub(X(13), x); }, function () { return X(8); }, "5"],
      e2c: [function (x) { return qDiv(x, X(15)); }, function () { return X(6); }, "90"],
      e3a: [function (x) { return qAdd(x, X(8)); }, function (x) { return qSub(X(12), x); }, "2"],
      e3b: [function (x) { return qMul(X(7), x); }, function (x) { return qSub(x, X(3)); }, "−1/2"],
      e4a: [function (x) { return qMul(X(5), qAdd(x, X(2))); }, function () { return X(10); }, "0"],
      e4b: [function (x) { return qMul(X(-3), qAdd(x, X(2))); }, function (x) { return qMul(X(2), qSub(x, X(1))); }, "−4/5"],
      e5a: [function (x) { return qMul(X(2), qSub(X(7), qMul(X(2), x))); }, function () { return X(-6); }, "5"],
      e5b: [function (x) { return qMul(X(2), qSub(x, X(4))); }, function () { return X(-16); }, "−4"],
      e6a: [function (x) { return qMul(X(6), qSub(x, X(1))); }, function (x) { return qSub(qMul(X(2), qSub(x, X(1))), X(4)); }, "0"],
      e6b: [function (x) { return qSub(X(3), qMul(X(7), x)); }, function (x) { return qSub(X(7), qMul(X(3), x)); }, "−1"],
      e7a: [function (x) { return qAdd(qMul(X(2), x), X(1)); }, function (x) { return qSub(X(6), qSub(qMul(X(2), x), X(3))); }, "2"],
      e7b: [function (x) { return qSub(X(10), qMul(X(5), x)); }, function (x) { return qSub(qMul(X(3), qSub(x, X(4))), qMul(X(2), qSub(x, X(7)))); }, "4/3"]
    };
    Object.keys(TM_EQ).forEach(function (k) {
      var h = hand[k], eq = tmBuild(k), sol = tmSol(eq), f, f0, f1, slope, root, w, tr0;
      if (!h) { bad.push(k + ": no hand-written form"); return; }
      f = function (x) { return qSub(h[0](x), h[1](x)); }; f0 = f(X(0)); f1 = f(X(1)); slope = qSub(f1, f0);
      if (slope.n === 0) { bad.push(k + ": not a single-solution line"); return; }
      root = qDiv(qNeg(f0), slope);
      if (sol.kind !== "one" || !qEq(sol.x, root)) bad.push(k + ": the engine says " + (sol.kind === "one" ? qStr(sol.x) : sol.kind) + " but the hand form says " + qStr(root));
      if (qStr(root) !== h[2]) bad.push(k + ": hand form gives " + qStr(root) + ", the book-checked answer is " + h[2]);
      if (!qEq(h[0](root), h[1](root))) bad.push(k + ": the root does not balance the hand-written equation");
      w = tmLoad({ done: [] }, k); w.eq = tmAuto(w.eq);
      if (!tmIso(w.eq) || !tmSolved(w)) bad.push(k + ": the model path does not end with the unknown alone at " + h[2]);
      tr0 = tmTrace(tmBuild(k)).lines; if (tr0[tr0.length - 1] !== eq.v + " = " + h[2]) bad.push(k + ": the working card ends '" + tr0[tr0.length - 1] + "', not '" + eq.v + " = " + h[2] + "'");
    });
    RR.forEach(function (r, i) { if (r.steps.length > 3) bad.push("round " + (i + 1) + ": more than 3 steps"); r.steps.forEach(function (id) { if (!isPick(id) && !TM_EQ[r.eq[id]]) bad.push("round " + (i + 1) + ": step " + id + " has no equation"); }); });
    if (RR.length < 4 || RR.length > 7) bad.push("rounds: " + RR.length);
    Object.keys(STR).forEach(function (k) { var v = STR[k]; if (!v || v.length !== 3 || !v[0] || !v[1] || !v[2]) bad.push("string '" + k + "' lacks one of en / hi / gu"); });
    return bad;
  },
  pillKeys: { sayMove: 0, sayRing: 0, sayOpen: 0, sayPick: 0, mNoPad: 0, mOld: 0, missEarly: 0, mWholeDiv: 0, mWholeMul: 0, mDropRing: 0, mBracket: 0, mUnknown: 0, mPartial: 0, mMoved: { o: "−5x" }, mOpen: { m: "−2" }, rSolved: { e: "w = 15/53" }, missSol: 0, ansSol: 0,
    hTerm1: { t: "−5x" }, hTerm2: { t: "−5x" }, hTerm3: { s: "−" }, hRingM1: 0, hRingD1: 0, hRingM2: 0, hRingD2: 0, hRing3: 0, hOpen1: 0, hOpen2: 0, hOpen3: 0, hPk1: 0, hPk2: 0, rPick: 0, missPick: 0, ansPick: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "term_mover" });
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
