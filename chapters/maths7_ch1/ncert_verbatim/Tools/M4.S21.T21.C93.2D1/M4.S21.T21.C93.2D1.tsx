// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch1_viral_newtools/class7_ch1_rounding_line.html ("Rounding Line", M4.S21.T21.C93.2D1; the HTML's own id was class7_ch1_rounding_line).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M4.S21.T21.C93.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rounding Line board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rounding Line"></svg>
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
/* Rounding Line · M4.S21.T21.C93.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 1 Large Numbers Around Us.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRo4aAABXRUJQVlA4IIIaAAAw8QCdASrQAuABPnk8mUqkrTMpojK5CmAPCWluc/4904T15VHynQ96l93/7crvCf+TxbI2jrv9PC5p3GnlR/1MOba+gE+D1c/w8q3lXzl8phuAPOU/sHqU/4G+u+hL5bftG/uJlTtAWtg1GjGfcPCetbvVElBs0T6l6EPK4Dqf6+WOHukLZBJgFyd1LIjCrIpfZt5luSi/zJDlQwvsOim142CpV/0tTD5Yi5iYHVxOzQQh72MsnjJvoid3KviuR97gWxJZQnIp+aUaphp1BRP+EQLALixV5vC/MTvcoCo7LfLnL3SSNZMva11p4WU8S5aivrqE8PZ8WsDs+FQEO8QO7wfF1NPhZMPfzoevhGWphUm5mz6P3a7tav8ANyJN8+WIG1BKGpWzMqg1j9w9LHYakZ/cCrXoGfNXpzte5DlbDHuPhl92k2nb7UnNB2Egb/QIPm2lcxYkIh2fPNvtWPrUBbZPheaVwVLIi9MUqfQm6mFovgkMKpdQQcxYYaQ/mvZmr3LbM72+6j387oYzdq5RxPhL+dszNw+qCQ8+0fVcBo+mzMw0SjcW9TODqaVgJDbc+iRhxpOldULiPlQIYOFiTt27W8h6mUifa0q8GyFgfVu2HgGNX0NFrA+DkSqfyVn3vrWA4qSBJvzJJr34mJQZViXWYriy9chjgBhW9k+6My4j4K4Bm6uHEsZIXclCLDVd5V8e6ChaTC2dbjdvtjXNPjxXuIiRCarkvVbtgBh/tXXlewDE1VP1UFxb9uroPbMXtItxbEYkgkMuk9LtmQ7LWvqoTB+Sao2FeO6Ijr1WBUiATePyPQq94TzGW1FABCG1FluJG22SYpRniuZ/VHSfnLi/yLQtEGVPseNQr2mvxKyOq/hEkK/ZA1aZdgcwS3wodCebiaA7FVHWDrVjMNwLeyQzTqo4glLV1u2qPdbAaBZbbFrJ/hyuyCduaL6JkCFB1GTsx/0cSPlscRP7xX5rDNw6VMmJwbEAcU+6txhURPAMegtZldh2WP4j0m99MP6G4nyyIiaXOYQO2S0/vf6VpwGxBbWAb3tcMvkiLu3unqKl2mllID3vVQLjpyt3OZVLyo2m61TrQMw7Q/CQoG6bkVO2eNhf2iLwQ98ks73WdBawRYIK4R1w6XUoXMhh9Q7KGYtwy5bWpDAkAiFYVd1u2CAbKeBA39HAKbgK3yElx/ZvYKBqP9Q4It0kFQi05YMwuG3uoqYUlz33DDtMZpyTRoanQ5xpcwgfytKMznPlIBqHhrTh2KmcQqkttLQmC8GsWCoy0mD4cic35j5pvrXNspZGhYd1sa8RpeAMMiETGlj929Zs5ucIhqZSdrblEZ0z2DcG5VWrgcFzwKQW2C5DvTsrao7UJ02cXFIROhwYY54uJah7ion1tLge2t0mkoN2mST7zEyQCHRV+gN8DptG/M7+SktkrrxFWeseB5z11PpLRz3Q3uCi/XBXf0FGDpSDZhaHj2g5Onoc4QQ47zx+vxfZHTqieVJBenJeRPzwZ0/dYjHM1o7FLGoNPI86BnrFsUuQLDRfpfYrw2Yq6gDA5AlIqDDiuqd8V5oF8fWu+uIg2GztdlS1RKiOmDPYKWuaVs2Kn3sRcCli2wFvon4ZAc893UAEOMrrp7JUmW277nWy/WkPvUGbXdGDSZdnsP3Rki1ch87ka/kseKOgIz4QkFUqfMV5W6Nj8/RIpK6f6C2pAlQFXyn1dhpN1wbDNpt9KrDfqBgtHcc6fNCLHlpQxgENPL4MFsmOEZ3D833JI40/Drfds56IZVs+Ncjy5cxTNyLPDtlA/4WVJbNYum6aUCoCwwNyWSn4IlmoWnmctuEIaLQCDidDlczZrLBAr5Kf9LwPlMX+wr0qwT4JNueqP5JwDlBs/UfBoyUOirjXlntgr/WbcRh1jei3HVyDUEeSIwLSFUEfxqOejhYvt+tA75vJruQmFK+W2eTI/5/Xa3zvm9HJSCZK8VBOwvqk2Vb44os5raLq+9L582Yj1a1z5ifEuDaKaqDSMOI7ZUiXncZIlQDfBAfUgFSCE16JqAnzZ9dzmuYJVtgviIVKvVNvQ9Jm9PIuTGuNtjqiBpmEoQHLMLa5rONM2wF8rR4/jQI5eETjJifAbbu6HlKlp3Tw4EBvOa7iXgAZNHvDn1s303P6TKe2W0+leAZ9XK6du9C1FbY7ZlJXNL8jN5aAV1c6AJrF5hr+uKiKDanB7CFkFoRY5kjZVWJC151AeTXqNiRPbvmU4HmaKxRVlWmRZTGMjG+bIyRvQr6OMANyYcLZeykNEPeMTYGd9QVUB8AkM4GlNZWfWivErQGt/f5t3oOYAHMRqrPp62QZMP3fXlil/ny6kHNBhOvWD7A3q14CRZ6Zd3eLWdZy3gLiW+uGynLBLGtRfoFwKYHb96rj/lH9nekNVTNsYU7mFsODRw47RtibjRTAgJQ6qiMhq8qKSVKdyjVD5mf17dH7+AB2CErzH1LM7EzzyYcbS5AyYElw10fxDh+dSiHN88Ue9t2ViQtzqCDTn2nuSOlT0EDeSUPWqsvJjG+l4kPf7mzjApy+tHjvGZq0a8kTTQXwmkj1YW7fqwAA/vK5vlTrby+VXUmMSU2vf2ID33ZN+sdxdxAQS7aY21c3+FzuOOsKPwzol+q5/zu2m+pqOtJoq6/bHYajZSoO5bdpPieGDReMDo4xI+lg1zWiEYTrci4fp6lDcg5mEFs9wiuLl1fuJRrSMheh9C1NIgLAiYcYLyWbihmycxMm19RCsRJzfK6sqADbHk55Xc8mFO2QeYop29udyvZI+m9gALMiAB8M1MxGXhfYfsDAmWazXUEkUhO7/BAesbgH6lAHUyJfrR/q1oX1FjOibljqbRIwfyZW5FuZyAHjrBYk8hXZj15WJBYEtvR9eHiOEpSbxbB+nLNtyzQgAA7IABx/FAz7E4SHUAwMNVsOT5pEeeu0pVh0vldvWQplLXTmReOohTFQAAN73UzheHkC5lt1dMeD3lfdCLPU/zlEzNkP6Odm9rNahrCUuJlRejNeVBHn+j7DinyPkDI4cGBx6WTuX6/kjggkAAAARsE+X0Ud10BFOZjesvV6yUkpcenzApa+BH1rbeUlfK8FWhc+uPOKkNLlDwiPjtrMZrV+yjS6cPb/edIeXLOvprE9MR01V68m8I3jIkDKICAUbpRhfTtKdynElYBAyUDz0fQlsdEgkMkjpNVXOzknZ+ajSMJRRTNLRYZBwPEDp9ohqKXun/zMNtS4YmNqbNpWZLS8Mg6+jU+VzEG/9QAAV1c9htv/XI99hdRWA9ZayACQ4X5RCu3Buk2kDmJZaMSyCvhkXGBOv27/OArxDG574n4uk3pzld0/HFJr2MoHzbGNglUtcgV2kugb822IAAApYnWDnYlMB8OQ5WrP5Jp9HaF46NaSq3+Xp9rLZHQygqko7Fo01vc3uhxLoXtuaIe5CZcfQaqCuRMWhHiNN/RKpZNGKk8ip41ho2ddsPvVWAAAQoplTibV4bYQ/FHXGrr9drYFFR05a4WnVFgLhYdAOLQqoJckhTfaBUxAr2IsRcd8TlXqSw7lspMJs0mgQaMyREri3Gl0Z+LxTmIV9cyqM1DHmNS9WuT75lbBnuxEAAAAfzpYBMUDTKntiAAQcAj5dXv/ytaGu+ejjnrEs3NjI5liHK0vJj5GxGr/aDm2wpQNq27ddpy88ixPOfgMHJ18UAGIohVwSOZ5Qxyf4HLQQSP9I9y+YLgF6Od+hOOjbEwI0AryIuJH+t+Xmjv+EUYRQH860QTaqvapL/E2ULTCMelwCDW/8S0kQbAdgRevUrXFyoN+RQwsdmEQO5fT+PYMUXQPc4OUPuMR40PXioXMKbS+z2Qm56vlykPBl55tmpk6V0pXSaXII0u/bX0kISF98EB/7BC++ABIgz3vsZYykVOhkojPcIiIwDEu5rcMSB5syl8ss7meAZRGQvSHL1PJX2q0YjWISS8X1oRxA0b2G7lzPJ4iSO6vge80mmAEXqvM71TdQxizZYxhvnxNlhQ3o7GpkaM7WEh81ASVfuWGgnxedM3K7RGX49FcJ833clIyZqbqHfp6EM7EihQKmUpnwXp+xUxb7/tMHeCTTsRE0tZeDVCwz9q2JosPNekO8ZcAmtN1b/IhmdRse2AIG2q279FWGDbVbDaG4H70QBFqoP754/AjS28fefbTJ3uc+uVzH6Zn64MidcRjg3NX3hFNHLZWAfxQD9isxEQZd7qz4pbNC3YeJvwFtqA09XxyfN3ZZJDUyGj2LvICz0p8VF42iJVk8bZje+u1pupSl3nzs+0M4uQw4DzAxtXsq121zSUWn/ErBA9BHgF04dobopU0q4sBsx/G1sIyKZtetJD/hNeb/HxDrb0rw4UzDDbgzRZnBEwVIA5iOFJ3laaIZksayIJYOifBoukJ8WupBjbXveyQvbp+uyi1PZvyWjY5F/yZni2gii2LP7JIjdi+vEVd4NTZdFj3qfOdVrgbJ48S2ONM5m3fqi4IXiH3E9Fl4ip+9BtkZk1nWXsFvIFvzLVW94O1vK8G8O8efFIv3RQDX0WLK/gv56iP0py5z0PA+z8r0XEHDQoNg21XL03C+2LF1d68eNYnp4UBcTSdVeLL3rooofEC7BU4G/uF4788yXMDtl1XjAHcbu3Bwit6yfLVARomMtJix3RRWFpBC8qNOaXWduDai98lEM5X/MatyalY8T7dxksf8u6L19RAO5WYpPwhzNcKapk5TQISDrv8toE2EQ3i1PDf15JDJpmnHx+Y5Z7cqkMIE1L+dDKehNei6D5S/bFiSrhf0AgGtpgIp3yhSvPVlCc4yT8Wbql8RSlSB9LBDJEpM/iZCcgdhaYTEETIq+pGaQkWO0yYGvaet37jVmhIuOhlqEUuV2JB0FR4kEFp+3suZE3z9z30rrQrnaIm9AxG1L7/4IIryplpuOXxuoabtV19ITxfm0E0QGm9bda/Omu/0eEWUuNVYOkJJ7kR7cV3yzN6QoZ+MAxRnHMk1wU7i/cjOYEWSWtXhFSZF4+xPScw4oFG+fHM6xtwUlp5E48swjgbaIKIaiVvFYyCDp8fjZhKvQ/8q1QamQb825uEyDJU8MKzfHt9ZRtGecycCddVQpP9dIPi3psIhU3lVyD0KWYtAnbBua24PBgzQgkQt/ua3WN5KRlJknVopyiOYyafqToBnu+MytYcKGkV2yDH6sQhlYITxiOqea+fdgmIZriHM3ERsa7rw7ulZOcp5oeiMt0ehYLwGZ77zG/c2VUODnFQucQ38+lzUCmBwjApTDFhOD+kLeXMfg1l/cetzgmnIp2xQZpDBPnzOhRyrV+rL1G3VEju+xnsVwZPFzgqR+uQsyblLJkczjAoOMLge061icOx92EtmudlDAhCcYQdVhctb4zDVfcibhnzTErf18z4hWv1ynPinGrYvNqPb9fVnzZveaimotMFO+nNtDLbRg+BuZOiAiROUjuucnlk6Uj2+z05l5JtSQW7FIToU6khOgWWYWfeCfB2v1kh8VfcunEjbm77b9Z6UoRaSrBDhPw5TCjVtssRPGQDaC63cvpWlRF/6tIYMr9kcNOm7+ne6FEroPly9GAl6FVXBviLy9TS/kltKp89ST8VZ4pMLPjXB6k8r5+6U15tXlLSUadJOcfdsizz1nhonlk9oxlIjYLCQL3Bb23XjFK/FrWU2M9UgGuGs4rJDFFBoDNRM1uRNjEsjm+t44mGI4A7h9TRayvuODGD5ZypyQijIUn0XBBzDYQ7XjZFJKqj6bq+VAmxutggREM08M96rJJltieQcwie6u8CnD61vYjUzJRXeQ4PNLbSmoKr2tvMIkqQwG0d5dzFpvlaBg+yW9ka4pbl1aYwubr4JdHi64yD3wCij2fkOotFXzVhE0ydhNBN64SKNDdvDMYKKh0oD/vZMMz0EU6RE5Lrvle5wJhgK+AalO+Cy3KVRcbfnR478tB8qD6S5ClgoxbcN4tDF08kCjfLsWVm/bZOpxzUrzdG4w+EaHJW/Q9eXBidKtHUW+a5r0W6fRzCR7F/OmUX/axPeygBDOQtgVfI9MFr0yub/GoamCeH7rS1nLR4NVr7jW6oON/4vc5FSW8risODBF6Mre80d7tOmu0xbjWtLxMRWoaAIm9qKeG1tpmCOfFBg80myqGKUR/XYCaPP43kzv589b4dxrZJlTSCKfvsmnBZt/3MPbJYNp2Q/3d4ej9HwfbbVm7TAS88/RI768P7JblQfv5csfZa/x893GDkvM7PL67p/1t+I6NnSC2+shULzIY4Bf79Cm85j9+fGgc79BK8JZYi1nFBD7VJXKr7ZXiZRgJuDg8Z9mdpMksdLXe6JR+eYG+Dhp+cNUHva4fMaYJ1uUSxM3SzAW8ujbVS4gZbr7JBaPaXMqAGaavc2eD1NKfhukefXWojVsIXFHgPFgyeOFsMoCkmihcaNpsozi1nj35qy7dEWj54BXGZEmHyjGnK/CHNvB+8vqbjXDFEwFEM3SHMHBNZ35XEQ2xgxTOEX0MsDqmpOxbc5tykTC8PO8qP7BZGqSR4VO45qoGHaUWjq54YlTs9kEe+Khf7mRYrUAmFvn4Wp5HySic0c+7GLjTa0dsWqhJsw9Yq6XAw/vqdu2kClhBsRU8xhaoJc6YHK5cUKqBvtkMTcQa/D0cl1OK3SDfUd2nOy5GVeJ7oWl70V6aDerJ8v5zy8ngDV3gIp5Xse8wu6WelzecjvAdhrjQVw5P+55+MbuOJWCrRW38Nt8bGFJtnBeofXm7bbVvKbZ+HNb6jRWk+jER4/AtK+mhZ+nwTce4GMmXJuLPt3PwzjbSTZrj3F2vEY8/kTc2UyFV3SfuN6voMEor8MjYQqDRAA787FvvEL3gjHAqlNfiFHGZSwFoMeoB9WKSrdYIkOyKrIdJCkXjFXtAAJNTwJVFkLMchjpz4eGLuVHGC30QyvUskBbwDOoQbPFGSO0TpnvVM5nR7e3/8AWH5+ZGkNY7b6KN1zG4Z7XC5wEMS1eFmanxAin0/0aVbQYaI/Z4xYrGExHUSEEsa99wkiAZZmj5L+Cf1s2WNhlRxl8s3Q6Ki1bM1QNu5gxKUzKOvDw1kFONJx4bQqPTc/Uce/TQs8JHtxwabjet9yqHv4aYK0Z1qCkhQdVbEePMTiQN5ohvioO6/Bv6/ZI51ZMASejWnlTv1fdQ+X81L7DCBTYqYirx5fvzKA5qrCrf8xKGdj9NLlrI+BJeXIFWhQub3PEeXU6O9jpKfmXwuNa0UWjNpFgXYXVFZEzSksPNsTpN19LyWqfcybyQepBzVXWl+3RNYbF1xrse+r6QVW8Cvph5jy/HwFGdLV4WZTnqDSkQTPYJf9AULBLlVI+6Ay6Ukm7uV5grCAHSOgORfsgwuxrvFOxhJCOVPac3ehv+CfYjuzEmQV8ZjwBHtLEWnQfuE6OhmIQz1hp9NAWuZzqmlCr9yyZOOPk2evUg1YUk5CRwlXZ7jP7lI57Z+M334YVi6Ly3um+wWkS7wPWcktFWVsuN3iDltpGF5vbXSyLl4hJjg8by9zYYuMFtkyJauizzrHCemcSFwpHQON0EgXyOpR3tCBRCQvdOvnQyfCCMud50Y8XDrbPK8cHtdpGWXY9+mX+bjoc9sJelQY/97jNwxaATOK9f3cujOjYKwVF4hmsAzeMRWrasKo6Z7Zj3/Tetgb09G12CHPtCSZhw91rmKOspO3uXwBgDya6IzVIw15XiLBLMr7cLiT7HSie4kyh/Bs76rpdZDaD+4w+pjvIN+L9NuD+fJ2mGnqfvNoP7ycv4KSGnd5y00p1T/DrzIB4lJU7OmwDbdTm2UjWTkztDmBzwBzNgAvcAREbxDyDWkmZNLmqqgG73ZxjsamMd8jWFspxr69f+ZA94QWYo7ipNrPw0+aylPHQCSGrn5u4b18cCSu/YcR3x2ieBPrmfhnUylhYACyobiAPKPuz6nRapDTpJri1jvXUYryvZkvDPxkg01zBQZeQwiizhQ8EerWcnketlQoaV40UF6au3CdYLfmbb8ma5vusOhJZxBs/JYpEQkn5D47jHW2gJWNFqlGC9V6AeaJw2rBUAgeyI7Wy96yoHb0kA/F/6tPJpl+kA5fDjsopZGlSBcn5Ib19PeIbjtsxK04s2D9PQLKGcMR4d1+ZrIJSGfiDoHrsNEcnWcHnB2WsyoFtQSYnGC/DxmQz4D9/JK/DQ2gWj3sEn1p7pNn0JGV9Q0qZmASvl3iW9KQlR289PE6O6X9N2EYgr7WJumve5qwk/YMijADpJ7T4hkmvR00MkVsIcsP64aM0No42Kvg50sd4bwS1ZYMduogTGCkQOkGHTbbZ/1W90+trp/wFxyahgrZ6cD8LZhCFlXF0DYuC4T4kcX6I1O/nHgCXBTHjapasYjGVwYQZ5DxskHDQlSqt4ATXKwHWe9PTuoqD7flqmdEjbCtOehdfPHnQ0gi3/tEY4Hzqf7xJbvNibms9WXp2CvadCw8QuIH60MbSrc9Vj76x+isdOtZiS7XHQP0l1cigQQ7Nzc7wSkZ74sGTrPGaOnYPQplMLRBYzxTV10S/p3kNwIcv8eOtkcyEpGERXez0eotHckUJ0La9jV1bXrwsChlwQDutJk+X1K/kHrC57bmxwzDCQZ6cTy6suGronpq3bGoqH/sG1k6UE1alZmmAmSekAo0uuYl56LRpB2j0oRJ9t3+dToz3BOoA7iKA8JlzKMUXdT80JgSR0rEw9CUA5KlRGawrWvtkSmG6qMz8itf//I9CF5EOpM4rEEGViDWqhq0wpQVZQZPJbrAGvIDLUUmcHp2sfSjtM9muWvk/LpYEVXT9eK1iy/wRsa+afQB//559752VaA5AH9UQIGlZcETi1sgSl8ZinFyuS0tqAfInNFB7fuRhaOICFOnpdXRAo9GnoZ7JzrmHHKp8jaL7bEI0jJAmv6W9l0645cL58upnasa6bLVKfhjp7Wd1q0HIQQ9Altg2F//64dEUcypWXhhoDZ8+DD9ghrNzxP6AGT8BwILbLU/e3ArnMo/43S1aPlTD4gAAA="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M4.S21.T21.C93.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  /* opt-in: ENG.checkCue(r,id,w) true => a 3-pulse halo round Check (same bounded cue as Next), for "it is right, now press Check" */
  if (hasBtn && ready() && ENG.checkCue && ENG.checkCue(r, id, S.w)) el("rect", { x: 1536 - 24 - 220 - 6, y: 108 + th / 2 - 32 - 6, width: 232, height: 76, rx: 32, fill: "none", stroke: C.accentLight, "stroke-width": 5, class: "np-halo" }, g);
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
var SAVE_KEY = "c7ch1:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Rounding Line
// KEY: rounding_line
// PICS: hero_rounding

/* NCERT Ganita Prakash Grade 7 ch 1 "Large Numbers Around Us": rounding a large number to a place.
   Learning object: ZOOMING A NUMBER LINE. Every large number sits between two neighbours at each place; tap a place and the line zooms until
   those two neighbours stand either side of the marker; the digit just right of the place decides which one is nearer (a tie goes up). */
Object.assign(STR, {
  title: ["Rounding Line", "गोल करने की रेखा", "ગોળ કરવાની રેખા"],
  blurb: ["Zoom the line. Find the nearest neighbour.", "रेखा पर ज़ूम करो। सबसे पास का पड़ोसी खोजो।", "રેખા પર ઝૂમ કરો. સૌથી નજીકનો પડોશી શોધો."],
  finishTitle: ["Rounded to every place", "हर स्थान तक गोल किया", "દરેક સ્થાન સુધી ગોળ કર્યું"],
  pThou: ["thousand", "हज़ार", "હજાર"], pTenThou: ["ten thousand", "दस हज़ार", "દસ હજાર"], pLakh: ["lakh", "लाख", "લાખ"],
  pTenLakh: ["ten lakh", "दस लाख", "દસ લાખ"], pCrore: ["crore", "करोड़", "કરોડ"],
  tPickP: ["At the {p}, which end is {n} nearer to?", "{p} के स्थान पर {n} किस छोर के पास है?", "{p} ના સ્થાને {n} કયા છેડાની નજીક છે?"],
  tTable5: ["Round {n} to every place.", "{n} को हर स्थान तक गोल करो।", "{n} ને દરેક સ્થાન સુધી ગોળ કરો."],
  tTable2: ["Round {n} to the thousand and ten thousand.", "{n} को हज़ार और दस हज़ार तक गोल करो।", "{n} ને હજાર અને દસ હજાર સુધી ગોળ કરો."],
  tTable1: ["Round {n} to the nearest thousand.", "{n} को सबसे पास के हज़ार तक गोल करो।", "{n} ને સૌથી નજીકના હજાર સુધી ગોળ કરો."],
  tDrag: ["Drag the marker to the exact halfway point.", "निशान को ठीक बीचोबीच तक खींचो।", "નિશાનને બરાબર વચ્ચે ખેંચો."],
  tSlide: ["Slide the marker until all five rows say {v}.", "निशान तब तक सरकाओ जब पाँचों पंक्तियों में {v} आए।", "બધી પાંચ હરોળમાં {v} આવે ત્યાં સુધી નિશાન સરકાવો."],
  tQ2: ["Which place gives {v}?", "कौन-सा स्थान {v} देता है?", "કયું સ્થાન {v} આપે છે?"],
  tQ3: ["Which place rounds {n} UP?", "{n} किस स्थान पर ऊपर गोल होता है?", "{n} કયા સ્થાને ઉપર ગોળ થાય છે?"],
  tQ4: ["{a} and {b}: why do they differ?", "{a} और {b}: अलग क्यों हैं?", "{a} અને {b}: કેમ અલગ છે?"],
  tQ6a: ["Which place changes first as you slide away?", "दूर सरकाने पर कौन-सा स्थान पहले बदलता है?", "દૂર સરકાવતાં કયું સ્થાન પહેલાં બદલાય છે?"],
  tQ6b: ["Largest number that still gives {v} at the thousand?", "हज़ार पर भी {v} देने वाली सबसे बड़ी संख्या?", "હજાર પર પણ {v} આપતી સૌથી મોટી સંખ્યા?"],
  oWhy1: ["A different digit", "अलग अंक", "અલગ અંક"], oWhy2: ["A mistake", "ग़लती", "ભૂલ"], oWhy3: ["Luck", "संयोग", "સંયોગ"],
  enterW: ["Enter", "दर्ज करें", "દાખલ કરો"], nearestW: ["nearest", "सबसे पास", "સૌથી નજીક"], awayS: ["{d} away", "{d} दूर", "{d} દૂર"],
  halfW: ["halfway", "बीच", "વચ્ચે"], tieS: ["A tie goes up", "बराबरी पर ऊपर", "સરખું હોય તો ઉપર"],
  sayPickP: ["Look at the marker. Which end is nearer?", "निशान देखो। कौन-सा छोर पास है?", "નિશાન જુઓ. કયો છેડો નજીક છે?"],
  sayTable0: ["Tap a place to zoom the line.", "स्थान दबाओ और रेखा ज़ूम करो।", "સ્થાન દબાવો અને રેખા ઝૂમ કરો."],
  sayType: ["Type the nearest neighbour. Press Enter.", "सबसे पास का पड़ोसी लिखो। दर्ज करें दबाओ।", "સૌથી નજીકનો પડોશી લખો. દાખલ કરો દબાવો."],
  sayDrag: ["Drag the marker. Find the middle.", "निशान खींचो। बीच ढूँढो।", "નિશાન ખેંચો. વચ્ચે શોધો."],
  saySlide: ["Slide the marker. Watch the five rows.", "निशान सरकाओ। पाँचों पंक्तियाँ देखो।", "નિશાન સરકાવો. પાંચેય હરોળ જુઓ."],
  sayPickQ: ["Look at the rows. Pick an answer.", "पंक्तियाँ देखो। उत्तर चुनो।", "હરોળ જુઓ. જવાબ પસંદ કરો."],
  mUp: ["Digit {d} is 5 or more: round up.", "अंक {d}: 5 या अधिक, ऊपर गोल करो।", "અંક {d}: 5 કે વધુ, ઉપર ગોળ કરો."],
  mDn: ["Digit {d} is under 5: round down.", "अंक {d}: 5 से कम, नीचे गोल करो।", "અંક {d}: 5 થી ઓછો, નીચે ગોળ કરો."],
  mTie: ["Exactly half: a tie goes up.", "ठीक आधा: बराबरी पर ऊपर जाते हैं।", "બરાબર અડધું: સરખું હોય તો ઉપર."],
  mFar: ["That end is farther. See the distances.", "वह छोर दूर है। दूरियाँ देखो।", "તે છેડો દૂર છે. અંતર જુઓ."],
  mNot: ["Not a neighbour. Check both ends.", "यह पड़ोसी नहीं है। दोनों छोर देखो।", "આ પડોશી નથી. બંને છેડા જુઓ."],
  mPick: ["Tap a place first.", "पहले स्थान दबाओ।", "પહેલાં સ્થાન દબાવો."],
  mType: ["Type a number first.", "पहले संख्या लिखो।", "પહેલાં સંખ્યા લખો."],
  rP: ["Right! It is nearer to {x}.", "सही! यह {x} के पास है।", "સાચું! તે {x} ની નજીક છે."],
  mP: ["Look at which end is closer.", "देखो कौन-सा छोर पास है।", "જુઓ કયો છેડો નજીક છે."],
  aP: ["It is nearer to {x}.", "यह {x} के पास है।", "તે {x} ની નજીક છે."],
  rT: ["Table complete. Well rounded!", "तालिका पूरी। बढ़िया!", "કોષ્ટક પૂરું. સરસ!"],
  mT: ["Fill every row first.", "पहले हर पंक्ति भरो।", "પહેલાં દરેક હરોળ ભરો."],
  aT: ["Here is the full table.", "यह रही पूरी तालिका।", "આ રહ્યું પૂરું કોષ્ટક."],
  rD: ["Exactly halfway! A tie goes up.", "ठीक बीच में! बराबरी पर ऊपर।", "બરાબર વચ્ચે! સરખું હોય તો ઉપર."],
  mD: ["Not halfway: {a} and {b} away.", "बीच में नहीं: {a} और {b} दूर।", "વચ્ચે નથી: {a} અને {b} દૂર."],
  aD: ["The middle is {m}. A tie goes up.", "बीच {m} है। बराबरी पर ऊपर।", "વચ્ચે {m} છે. સરખું હોય તો ઉપર."],
  rS: ["All five rows say {v}!", "पाँचों पंक्तियों में {v}!", "પાંચેય હરોળમાં {v}!"],
  mS: ["One row still shows another number.", "एक पंक्ति में अभी दूसरी संख्या है।", "એક હરોળમાં હજી બીજી સંખ્યા છે."],
  aS: ["It works from 500 below to 499 above.", "500 नीचे से 499 ऊपर तक चलता है।", "500 નીચેથી 499 ઉપર સુધી ચાલે છે."],
  rQ2: ["Yes! That place gives {v}.", "हाँ! वह स्थान {v} देता है।", "હા! તે સ્થાન {v} આપે છે."],
  aQ2: ["The {p} gives {v}.", "{p} से {v} मिलता है।", "{p} થી {v} મળે છે."],
  rQ3: ["Yes! Only the {p} rounds up.", "हाँ! सिर्फ़ {p} पर ऊपर जाता है।", "હા! ફક્ત {p} પર ઉપર જાય છે."],
  aQ3: ["Only the {p} rounds up.", "सिर्फ़ {p} पर ऊपर जाता है।", "ફક્ત {p} પર ઉપર જાય છે."],
  rQ4: ["Yes. Each place has its own digit.", "हाँ। हर स्थान का अपना अंक है।", "હા. દરેક સ્થાનનો પોતાનો અંક છે."],
  aQ4: ["Each place uses its own digit.", "हर स्थान अपना अंक देखता है।", "દરેક સ્થાન પોતાનો અંક જુએ છે."],
  rQ6a: ["Yes! The thousand changes first.", "हाँ! हज़ार सबसे पहले बदलता है।", "હા! હજાર સૌથી પહેલાં બદલાય છે."],
  aQ6a: ["The thousand changes first.", "हज़ार सबसे पहले बदलता है।", "હજાર સૌથી પહેલાં બદલાય છે."],
  rQ6b: ["Yes! At {h} the thousand goes up.", "हाँ! {h} पर हज़ार ऊपर चला जाता है।", "હા! {h} પર હજાર ઉપર જાય છે."],
  aQ6b: ["The largest is {v}.", "सबसे बड़ी {v} है।", "સૌથી મોટી {v} છે."],
  mQ: ["Look at the rows and the line again.", "पंक्तियाँ और रेखा फिर देखो।", "હરોળ અને રેખા ફરી જુઓ."],
  hP1: ["Which end is the marker closer to?", "निशान किस छोर के ज़्यादा पास है?", "નિશાન કયા છેડાની વધુ નજીક છે?"],
  hP2: ["Is it past the halfway point?", "क्या यह आधे रास्ते से आगे है?", "શું તે અડધા રસ્તાથી આગળ છે?"],
  hP3: ["Compare the two distances.", "दोनों दूरियों की तुलना करो।", "બંને અંતરની સરખામણી કરો."],
  hT1: ["Look at the digit just right of the place.", "स्थान के ठीक दाएँ वाला अंक देखो।", "સ્થાનની તરત જમણી બાજુનો અંક જુઓ."],
  hT2: ["5 or more: round up. Under 5: down.", "5 या अधिक: ऊपर। 5 से कम: नीचे।", "5 કે વધુ: ઉપર. 5 થી ઓછું: નીચે."],
  hT3: ["Keep the digits up to the place. Add zeros.", "स्थान तक के अंक रखो। आगे शून्य लगाओ।", "સ્થાન સુધીના અંક રાખો. પછી શૂન્ય મૂકો."],
  hD1: ["Halfway means the same distance both ways.", "बीच यानी दोनों ओर एक-सी दूरी।", "વચ્ચે એટલે બંને બાજુ સરખું અંતર."],
  hD2: ["Look for the long tick in the middle.", "बीच की लंबी लकीर ढूँढो।", "વચ્ચેની લાંબી લીટી શોધો."],
  hD3: ["Drag the marker onto the long tick.", "निशान को लंबी लकीर पर रखो।", "નિશાનને લાંબી લીટી પર મૂકો."],
  hS1: ["Move the marker. Watch the five rows.", "निशान चलाओ। पाँचों पंक्तियाँ देखो।", "નિશાન ચલાવો. પાંચેય હરોળ જુઓ."],
  hS2: ["The thousand row is the first to change.", "हज़ार वाली पंक्ति पहले बदलती है।", "હજારવાળી હરોળ પહેલાં બદલાય છે."],
  hS3: ["Stay within 500 of {v}.", "{v} से 500 के भीतर रहो।", "{v} થી 500 ની અંદર રહો."],
  hQ1: ["Look at the rows you filled.", "भरी हुई पंक्तियाँ देखो।", "ભરેલી હરોળ જુઓ."],
  hQ2: ["Compare the rows one by one.", "पंक्तियों की एक-एक करके तुलना करो।", "હરોળની એક પછી એક સરખામણી કરો."],
  hQ3: ["Check the digit that decides each row.", "हर पंक्ति का निर्णायक अंक देखो।", "દરેક હરોળનો નક્કી કરતો અંક જુઓ."],
  wUp: ["{p}: digit {d}, up, {v}", "{p}: अंक {d}, ऊपर, {v}", "{p}: અંક {d}, ઉપર, {v}"],
  wDn: ["{p}: digit {d}, down, {v}", "{p}: अंक {d}, नीचे, {v}", "{p}: અંક {d}, નીચે, {v}"],
  wClose: ["{n} is {a} from {lo} and {b} from {hi}.", "{n}, {lo} से {a} और {hi} से {b} दूर है।", "{n}, {lo} થી {a} અને {hi} થી {b} દૂર છે."],
  wNear: ["So {x} is nearer.", "इसलिए {x} पास है।", "તેથી {x} નજીક છે."],
  wMid: ["The middle of {lo} and {hi} is {m}.", "{lo} और {hi} का बीच {m} है।", "{lo} અને {hi} ની વચ્ચે {m} છે."],
  wTie: ["A tie goes up to {x}.", "बराबरी पर {x} तक ऊपर जाते हैं।", "સરખું હોય તો {x} સુધી ઉપર જાય છે."],
  wSl1: ["At the thousand: 500 below to 499 above.", "हज़ार पर: 500 नीचे से 499 ऊपर तक।", "હજાર પર: 500 નીચેથી 499 ઉપર સુધી."],
  wSl2: ["At 500 more, the thousand moves on.", "500 और बढ़ने पर हज़ार आगे बढ़ जाता है।", "500 વધતાં હજાર આગળ વધે છે."],
  wSl3: ["The thousand is the strictest place.", "हज़ार सबसे सख़्त स्थान है।", "હજાર સૌથી કડક સ્થાન છે."]
});

var U = [1000, 10000, 100000, 1000000, 10000000], PK = ["pThou", "pTenThou", "pLakh", "pTenLakh", "pCrore"], ALL = [0, 1, 2, 3, 4], ZMS = 750, LG = null;
function ind(n) {   /* Indian grouping: 6,72,85,183 */
  var s = String(Math.round(Math.abs(n))), head;
  if (s.length <= 3) return (n < 0 ? "-" : "") + s;
  head = s.slice(0, -3).replace(/\B(?=(\d{2})+(?!\d))/g, ",");
  return (n < 0 ? "-" : "") + head + "," + s.slice(-3);
}
function cap(s) { return s.charAt(0).toUpperCase() + s.slice(1); }
function pn(p) { return tr(PK[p]); }
function bounds(n, p) { var u = U[p], lo = Math.floor(n / u) * u; return { lo: lo, hi: lo + u }; }
function nearest(n, p) { var b = bounds(n, p); return (n - b.lo) * 2 >= U[p] ? b.hi : b.lo; }   /* a tie goes UP */
function isTie(n, p) { return (n - bounds(n, p).lo) * 2 === U[p]; }
function decider(n, p) { return Math.floor(n / (U[p] / 10)) % 10; }
function ruleMsg(n, p) { return isTie(n, p) ? tr("mTie") : tr(nearest(n, p) > bounds(n, p).lo ? "mUp" : "mDn", { d: decider(n, p) }); }
function placesOf(r) { return r.places || ALL; }
function numOf(r, w) { return r.n != null ? r.n : w.n; }

var RR = [   /* educator 2026-11-18: the last three rounds were removed, three remain */
  { n: 67285183, steps: ["pickP", "table"], pp: 0 },
  { n: 38769957, steps: ["pickP", "table", "pickQ"], pp: 4, q: "gives", qv: 39000000, qo: [4, 3, 2] },
  { n: 290532481, steps: ["pickP", "table", "pickQ"], pp: 3, q: "up", qo: [2, 4, 3] }
];

function viewNow(w) {
  var z = w.zoom, t = z.t0 ? ease((now() - z.t0) / ZMS) : 1;
  return { c: z.c0 + (z.c1 - z.c0) * t, u: Math.exp(Math.log(z.u0) + (Math.log(z.u1) - Math.log(z.u0)) * t), t: t };
}
function selPlace(p) {
  var w = S.w; if (w.sel === p) return;
  var cur = viewNow(w), b = bounds(w.n, p), done = w.rows[p] != null;
  w.sel = p; w.typed = ""; w.bad = null; w.dist = done; w.help = done;
  w.zoom = { t0: now(), c0: cur.c, u0: cur.u, c1: (b.lo + b.hi) / 2, u1: U[p] }; tween(ZMS + 60); sfx.tick();
  say(done ? ruleMsg(w.n, p) : tr("sayType"), done ? "good" : "info");
}
function typeKey(d) {
  var w = S.w; if (w.sel < 0) { softMiss(tr("mPick")); return; }
  if (!w.typed && /^0+$/.test(d)) return;
  if ((w.typed + d).length > 10) return;
  w.typed += d; w.bad = null; sfx.tick();
}
function backKey() { var w = S.w; if (w.typed) { w.typed = w.typed.slice(0, -1); w.bad = null; sfx.tick(); } }
function enter() {
  var w = S.w, p = w.sel, v, b;
  if (p < 0) { softMiss(tr("mPick")); return; }
  if (w.rows[p] != null) { say(ruleMsg(w.n, p), "good"); return; }
  if (!w.typed) { softMiss(tr("mType")); return; }
  v = parseInt(w.typed, 10); b = bounds(w.n, p);
  if (v === nearest(w.n, p)) { w.rows[p] = v; w.typed = ""; w.bad = null; w.dist = true; w.help = true; sfx.pop(); say(ruleMsg(w.n, p), "good"); }
  else { w.bad = { p: p, v: v }; w.dist = true; softMiss(tr(v === b.lo || v === b.hi ? "mFar" : "mNot")); }
}
function setN(x, lo, hi, snapTo) {
  var w = S.w, v = clampN(Math.round(LG.inv(x)), lo, hi);
  if (snapTo != null && Math.abs(v - snapTo) <= 24) { v = snapTo; if (w.n !== v) sfx.tick(); }
  w.n = v; w.moved = true;
}
function slideRange(r) { return [r.target - 1000, r.target + 1000]; }
function allEqual(r, w) { return ALL.every(function (p) { return nearest(w.n, p) === r.target; }); }

/* ---- drawing ---- */
function numberCard(g, x, y, wd, h, n, p) {   /* the number, the kept digits in ink, the deciding digit lit, the dropped part in coral */
  card(g, x, y, wd, h, { flat: true, r: 20 });
  var s = ind(n).split(""), pos = [], d = 0, i, k = p == null || p < 0 ? -1 : 3 + p, size = 56, kept = "", dec = "", drop = "";
  for (i = s.length - 1; i >= 0; i--) { if (s[i] === ",") pos[i] = -1; else pos[i] = d++; }
  for (i = 0; i < s.length; i++) if (s[i] === ",") pos[i] = i > 0 ? (pos[i - 1] === k - 1 ? k - 2 : pos[i - 1]) : 99;   /* a comma travels with the digit on its left (never inside the lit digit) */
  for (i = 0; i < s.length; i++) { if (k < 0 || pos[i] >= k) kept += s[i]; else if (pos[i] === k - 1) dec += s[i]; else drop += s[i]; }
  var wk = measure(kept, size), wdc = measure(dec, size), wdr = measure(drop, size), tot = wk + wdc + wdr, x0 = x + wd / 2 - tot / 2, by = y + h / 2 + size * 0.35;
  if (kept) txt(g, kept, x0, by, { size: "xl", fill: C.ink });
  if (dec) {
    el("rect", { x: x0 + wk - 5, y: y + 9, width: wdc + 10, height: h - 18, rx: 12, fill: C.warmPale, stroke: C.warm, "stroke-width": 3 }, g);
    txt(g, dec, x0 + wk, by, { size: "xl", fill: C.warmDark });
  }
  if (drop) { txt(g, drop, x0 + wk + wdc, by, { size: "xl", fill: C.coral }); gline(g, [x0 + wk + wdc, by + 14], [x0 + tot, by + 14], C.coral, 4, "3 9"); }
}
function lineDraw(g, o) {   /* the number line: o.c, o.u = the view (centre, one neighbour-to-neighbour span); everything is placed from the value */
  var m = 124, hw = o.wd / 2, H = o.u / 2 * o.wd / (o.wd - 2 * m), yl = o.yl, xa = o.x0 + 8, xb = o.x0 + o.wd - 8, i, mx;
  function X(v) { return o.x0 + hw + (v - o.c) / H * hw; }
  LG = { x0: o.x0, wd: o.wd, c: o.c, H: H, yl: yl, X: X, inv: function (x) { return o.c + (x - o.x0 - hw) / hw * H; } };
  gline(g, [xa, yl], [xb, yl], "#9AA9BF", 10);
  var step = Math.pow(10, Math.round(Math.log(o.u) / Math.LN10)) / 10, i0 = Math.ceil((o.c - H) / step), i1 = Math.floor((o.c + H) / step);
  if (i1 - i0 <= 40) for (i = i0; i <= i1; i++) { var tx = X(i * step), big = i % 5 === 0; if (tx < xa || tx > xb) continue; gline(g, [tx, yl - (big ? 22 : 13)], [tx, yl + (big ? 22 : 13)], "#9AA9BF", big ? 5 : 3); }
  if (o.band) gline(g, [X(o.band[0]), yl], [X(o.band[1]), yl], C.good, 14);
  mx = clampN(X(o.n), xa, xb);
  if (o.dist) { gline(g, [X(o.dist.lo), yl], [mx, yl], C.accent, 12); gline(g, [mx, yl], [X(o.dist.hi), yl], C.warm, 12); }
  o.ticks.forEach(function (t) { var x = X(t.v); if (x >= xa && x <= xb) gline(g, [x, yl - 36], [x, yl + 36], C.ink, 7); });
  (o.notch || []).forEach(function (t) {
    var x = X(t.v); if (x < xa || x > xb) return;
    gline(g, [x, yl - 30], [x, yl + 30], C.warm, 6); txt(g, ind(t.v), x, yl + 82, { size: "micro", anchor: "middle", weight: REG, fill: C.warmDark });
  });
  if (o.mid != null) {
    var mxx = X(o.mid); gline(g, [mxx, yl - 32], [mxx, yl + 32], o.help ? C.good : C.warm, o.help ? 10 : 8);
    if (o.labels) txt(g, tr("halfW"), mxx, yl + 76, { size: "micro", anchor: "middle", weight: REG, fill: o.help ? C.goodDark : C.warmDark });
  }
  if (o.labels) o.ticks.forEach(function (t) {
    var x = X(t.v); if (x < o.x0 || x > o.x0 + o.wd) return;
    var lab = ind(t.v), bw_ = Math.max(150, measure(lab, T.label) + 34), cx = clampN(x, o.x0 + bw_ / 2, o.x0 + o.wd - bw_ / 2), top = yl + 46;
    var good = t.kind === "good", bad = t.kind === "bad";
    el("rect", { x: cx - bw_ / 2, y: top, width: bw_, height: 56, rx: 16, fill: good ? C.goodPale : bad ? "#FBE9E6" : "#fff", stroke: good ? C.good : bad ? C.coral : C.hair, "stroke-width": good || bad ? 5 : 3 }, g);
    txt(g, lab, cx, top + 38, { size: "label", anchor: "middle", fill: good ? C.goodDark : bad ? C.coralDark : C.ink });
    if (t.sub) txt(g, t.sub, cx, top + 56 + 38, { size: "micro", anchor: "middle", weight: REG, fill: C.inkSoft, maxw: 330 });
  });
  /* the marker, drawn on top of the line */
  gline(g, [mx, yl - 24], [mx, yl], C.coral, 4);
  el("path", { d: "M" + (mx - 15) + " " + (yl - 58) + " L" + (mx + 15) + " " + (yl - 58) + " L" + mx + " " + (yl - 24) + " Z", fill: C.coral, stroke: "#fff", "stroke-width": 3, "stroke-linejoin": "round" }, g);
  el("circle", { cx: mx, cy: yl, r: 14, fill: C.coral, stroke: "#fff", "stroke-width": 4 }, g);
  if (o.chip) chip(g, clampN(mx, o.x0 + 130, o.x0 + o.wd - 130), yl - 94, ind(o.n), { size: "label", stroke: C.accent });
  if (o.tie) chip(g, clampN(mx, o.x0 + 130, o.x0 + o.wd - 130), yl + 134, tr("tieS"), { size: "micro", fill: C.warmPale, stroke: C.warm, ink: C.warmDark });
  return { mx: mx, X: X };
}
function handle(g, mx, yl) {   /* the grab target LAST, so nothing drawn later can sit on top of it */
  var hg = grp(g, { "data-drag": "mk" }); el("circle", { cx: mx, cy: yl, r: 48, fill: "transparent" }, hg);
  if (!S.closed) el("circle", { cx: mx, cy: yl, r: 30, fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round" }, hg);
}
function cardsRow(g, bw, r, w, live) {   /* the five places: the zoom control AND the table that collects the nearest neighbours */
  var pl = placesOf(r), m = pl.length, gap = 10, cw = Math.min(268, (bw - 88 - (m - 1) * gap) / m), x0 = 44, y = 40, h = 104;
  pl.forEach(function (p, k) {
    var x = x0 + k * (cw + gap), v = live ? nearest(w.n, p) : w.rows[p], filled = v != null, good = live ? v === r.target : filled, sel = !live && w.sel === p, cg;
    if (live) { var st = KIND[good ? "good" : "ghost"]; cg = grp(g, {}); el("rect", { x: x, y: y, width: cw, height: h, rx: 26, fill: st.fill, stroke: st.stroke, "stroke-width": 3 }, cg); }
    else cg = bbtn(g, "pl:" + p, pn(p), x, y, cw, h, null, function () { selPlace(p); }, { kind: good ? "good" : "ghost", selected: sel && !good, r: 26, dim: false, disabled: S.closed });
    txt(cg, cap(pn(p)), x + 18, y + 40, { size: "micro", weight: REG, fill: C.inkSoft, maxw: cw - 36 });
    txt(cg, filled ? ind(v) : "?", x + 18, y + 88, { size: "label", fill: good ? C.goodDark : filled ? C.ink : C.inkSoft, maxw: cw - 36 - (filled && !live ? 52 : 0), sizes: ["label", "micro"] });
    if (filled && !live) { el("circle", { cx: x + cw - 34, cy: y + 76, r: 19, fill: C.good }, cg); txt(cg, String(decider(w.n, p)), x + cw - 34, y + 87, { size: "micro", anchor: "middle", fill: "#fff" }); }
  });
}
function rowsTable(g, x, y, wd, r, n) {   /* the finished rows, read-only: name | deciding digit | up or down | the neighbour */
  placesOf(r).forEach(function (p, k) {
    var ry = y + k * 62, up = nearest(n, p) > bounds(n, p).lo, tx = x + wd - 300;
    el("rect", { x: x, y: ry, width: wd, height: 56, rx: 16, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, cap(pn(p)), x + 22, ry + 38, { size: "label", weight: REG, fill: C.inkSoft, maxw: wd - 400 });
    el("circle", { cx: tx, cy: ry + 28, r: 19, fill: up ? C.warm : C.accent }, g); txt(g, String(decider(n, p)), tx, ry + 39, { size: "micro", anchor: "middle", fill: "#fff" });
    el("path", { d: up ? "M" + (tx + 36) + " " + (ry + 38) + " l12 -20 l12 20 Z" : "M" + (tx + 36) + " " + (ry + 18) + " l12 20 l12 -20 Z", fill: up ? C.warm : C.accent }, g);
    txt(g, ind(nearest(n, p)), x + wd - 20, ry + 38, { size: "label", anchor: "end", fill: C.ink });
  });
}
function drawTable(g, bw, bh) {
  var r = roundOf(), w = S.w, ex = Math.max(0, bh - 518), y1 = 150 + ex / 4, lw = 696, rx = bw - 44 - 664, p = w.sel, v = viewNow(w), b = bounds(w.n, p >= 0 ? p : placesOf(r)[placesOf(r).length - 1]), best = p >= 0 ? nearest(w.n, p) : 0, i;
  cardsRow(g, bw, r, w, false);
  numberCard(g, 44, y1, lw, 84, w.n, p);
  var ticks = [b.lo, b.hi].map(function (t) {
    return { v: t, kind: w.bad && w.bad.p === p && w.bad.v === t ? "bad" : (w.help && p >= 0 && t === best) ? "good" : "plain", sub: w.dist && p >= 0 ? tr("awayS", { d: ind(Math.abs(w.n - t)) }) : null };
  });
  lineDraw(g, { x0: 44, wd: lw, yl: y1 + 150 + ex / 3, c: v.c, u: v.u, ticks: ticks, n: w.n, labels: p >= 0 && v.t >= 1, dist: w.dist && p >= 0 && v.t >= 1 ? b : null, tie: p >= 0 && v.t >= 1 && isTie(w.n, p) });
  /* the nearest-neighbour box and the keypad */
  el("rect", { x: rx, y: y1, width: 440, height: 104, rx: 26, fill: "#fff", stroke: w.bad ? C.coral : p >= 0 ? C.accent : C.hair, "stroke-width": 4 }, g);
  txt(g, tr("nearestW"), rx + 22, y1 + 30, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, w.typed ? ind(+w.typed) : "?", rx + 22, y1 + 90, { size: "prompt", fill: w.typed ? (w.bad ? C.coralDark : C.ink) : C.inkSoft, maxw: 396, sizes: ["prompt", "label", "micro"] });
  bbtn(g, "enter", "enter", rx + 448, y1, 216, 104, tr("enterW"), enter, { kind: "primary", size: "prompt", disabled: S.closed });
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "000"];
  keys.forEach(function (d, k) {
    bbtn(g, "key:" + d, "digit " + d, rx + (k % 6) * 112, y1 + 108 + Math.floor(k / 6) * 108, 104, 104, d, function () { typeKey(d); }, { kind: "ghost", size: "xl", disabled: S.closed });
  });
  var kx = rx + 5 * 112, ky = y1 + 108 + 108, bk = bbtn(g, "key:back", "delete", kx, ky, 104, 104, null, backKey, { kind: "ghost", disabled: S.closed });
  el("path", { d: "M" + (kx + 20) + " " + (ky + 52) + " l24 -22 h40 v44 h-40 Z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, bk);
  el("path", { d: "M" + (kx + 52) + " " + (ky + 42) + " l16 20 M" + (kx + 68) + " " + (ky + 42) + " l-16 20", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, bk);
}
function drawPickP(g, bw, bh) {
  var r = roundOf(), w = S.w, ex = Math.max(0, bh - 518), y1 = 40 + ex / 4, wd = bw - 88, b = bounds(r.n, r.pp), best = nearest(r.n, r.pp);
  numberCard(g, 44, y1, wd, 84, r.n, r.pp);
  var ticks = [b.lo, b.hi].map(function (t) { return { v: t, kind: w.help && t === best ? "good" : "plain", sub: w.dist ? tr("awayS", { d: ind(Math.abs(r.n - t)) }) : null }; });
  lineDraw(g, { x0: 44, wd: wd, yl: y1 + 190 + ex / 3, c: (b.lo + b.hi) / 2, u: U[r.pp], ticks: ticks, n: r.n, labels: true, dist: w.dist ? b : null });
}
function drawPickQ(g, bw, bh) {
  var r = roundOf(), w = S.w, ex = Math.max(0, bh - 518), y1 = 40 + ex / 4, wd = bw - 88, n = numOf(r, w);
  numberCard(g, 44, y1, wd, 84, n, -1);
  rowsTable(g, 44, y1 + 98, wd, r, n);
}
function drawDrag(g, bw, bh) {
  var r = roundOf(), w = S.w, lo = r.lo, hi = lo + 1000, mid = lo + 500, wd = bw - 88, yl = 40 + (bh - 80) * 0.40;
  var o = lineDraw(g, { x0: 44, wd: wd, yl: yl, c: mid, u: 1000, n: w.n, labels: true, chip: true, mid: mid, help: w.help, tie: w.n === mid, dist: { lo: lo, hi: hi },
    ticks: [{ v: lo, kind: "plain", sub: tr("awayS", { d: ind(w.n - lo) }) }, { v: hi, kind: "plain", sub: tr("awayS", { d: ind(hi - w.n) }) }] });
  handle(g, o.mx, yl);
}
function drawSlide(g, bw, bh) {
  var r = roundOf(), w = S.w, t = r.target, wd = bw - 88, yl = 154 + (bh - 154 - 40) * 0.47;
  cardsRow(g, bw, r, w, true);
  var o = lineDraw(g, { x0: 44, wd: wd, yl: yl, c: t, u: 2000, n: w.n, labels: true, chip: true, band: S.closed ? [t - 500, t + 499] : null,
    ticks: [{ v: t - 1000, kind: "plain" }, { v: t, kind: "plain" }, { v: t + 1000, kind: "plain" }], notch: [{ v: t - 500 }, { v: t + 500 }] });
  handle(g, o.mx, yl);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var n = r.n != null ? r.n : r.n0, pm = r.places ? r.places[r.places.length - 1] : 0, b = bounds(n, pm), c = (b.lo + b.hi) / 2;
    var w = { n: n, sel: -1, typed: "", rows: [null, null, null, null, null], bad: null, dist: false, help: false, drag: false, moved: false, zoom: { t0: 0, c0: c, u0: U[pm], c1: c, u1: U[pm] } };
    if (r.places && r.places.length === 1 && r.steps[0] === "table") w.sel = r.places[0];
    return w;
  },
  onStep: function (r, id, w) {
    w.dist = false; w.help = false; w.bad = null; w.typed = "";
    if (id === "table" && placesOf(r).length === 1) { var p = placesOf(r)[0], b = bounds(w.n, p), c = (b.lo + b.hi) / 2; w.sel = p; w.zoom = { t0: 0, c0: c, u0: U[p], c1: c, u1: U[p] }; }
  },
  task: function (r, id, w) {
    if (id === "pickP") return tr("tPickP", { p: pn(r.pp), n: ind(r.n) });
    if (id === "table") return tr(r.places ? (r.places.length === 2 ? "tTable2" : "tTable1") : "tTable5", { n: ind(w.n) });
    if (id === "drag") return tr("tDrag");
    if (id === "slide") return tr("tSlide", { v: ind(r.target) });
    if (id === "pickR") return tr("tQ6b", { v: ind(r.target) });
    if (r.q === "gives") return tr("tQ2", { v: ind(r.qv) });
    if (r.q === "up") return tr("tQ3", { n: ind(r.n) });
    if (r.q === "why") return tr("tQ4", { a: ind(nearest(r.n, 0)), b: ind(nearest(r.n, 1)) });
    return tr("tQ6a");
  },
  say: function (r, id, w) {
    if (id === "pickP") return tr("sayPickP");
    if (id === "table") return w.sel < 0 ? tr("sayTable0") : tr("sayType");
    if (id === "drag") return tr("sayDrag");
    if (id === "slide") return tr("saySlide");
    return tr("sayPickQ");
  },
  ready: function (r, id, w) {
    if (id === "table") return placesOf(r).every(function (p) { return w.rows[p] != null; });
    return !!w.moved;
  },
  judge: function (r, id, w) {
    if (id === "drag") return w.n === r.lo + 500 ? null : { a: w.n - r.lo, b: r.lo + 1000 - w.n };
    if (id === "slide") return allEqual(r, w) ? null : { kind: "slide" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "table") placesOf(r).forEach(function (p) { w.rows[p] = nearest(w.n, p); });
    if (id === "drag") { w.n = r.lo + 500; w.moved = true; }
    if (id === "slide") { w.n = r.target; w.moved = true; }
  },
  pick: function (r, id) {
    var b, o, a;
    if (id === "pickP") { b = bounds(r.n, r.pp); return { opts: [ind(b.lo), ind(b.hi)], ans: ind(nearest(r.n, r.pp)) }; }
    if (id === "pickR") return { opts: [ind(r.target + 499), ind(r.target + 500), ind(r.target + 999)], ans: ind(r.target + 499) };
    if (r.q === "why") return { opts: [tr("oWhy2"), tr("oWhy1"), tr("oWhy3")], ans: tr("oWhy1") };
    if (r.q === "first") return { opts: [cap(pn(0)), cap(pn(2)), cap(pn(4))], ans: cap(pn(0)) };
    o = r.qo.map(function (p) { return cap(pn(p)); });
    a = r.qo.filter(function (p) { return r.q === "gives" ? nearest(r.n, p) === r.qv : nearest(r.n, p) > bounds(r.n, p).lo; })[0];
    return { opts: o, ans: cap(pn(a)) };
  },
  truth: function (r) {
    var last = r.steps[r.steps.length - 1];
    if (last === "table") return placesOf(r).map(function (p) { return ind(nearest(S.w.n, p)); }).join(" | ");
    return ENG.pick(r, last).ans;
  },
  msg: function (r, id, kind, j) {
    var right = kind === "right", ans = kind === "ans", p;
    if (id === "pickP") { var x = ind(nearest(r.n, r.pp)); return right ? tr("rP", { x: x }) : ans ? tr("aP", { x: x }) : tr("mP"); }
    if (id === "table") return right ? tr("rT") : ans ? tr("aT") : tr("mT");
    if (id === "drag") return right ? tr("rD") : ans ? tr("aD", { m: ind(r.lo + 500) }) : tr("mD", { a: ind(j.a), b: ind(j.b) });
    if (id === "slide") return right ? tr("rS", { v: ind(r.target) }) : ans ? tr("aS") : tr("mS");
    if (!right && !ans) return tr("mQ");
    if (id === "pickR") return right ? tr("rQ6b", { h: ind(r.target + 500) }) : tr("aQ6b", { v: ind(r.target + 499) });
    if (r.q === "gives") { p = pn(3); return right ? tr("rQ2", { v: ind(r.qv) }) : tr("aQ2", { p: p, v: ind(r.qv) }); }
    if (r.q === "up") { p = pn(3); return right ? tr("rQ3", { p: p }) : tr("aQ3", { p: p }); }
    if (r.q === "why") return right ? tr("rQ4") : tr("aQ4");
    return right ? tr("rQ6a") : tr("aQ6a");
  },
  hints: function (r, id) {
    if (id === "pickP") return [tr("hP1"), tr("hP2"), tr("hP3")];
    if (id === "table") return [tr("hT1"), tr("hT2"), tr("hT3")];
    if (id === "drag") return [tr("hD1"), tr("hD2"), tr("hD3")];
    if (id === "slide") return [tr("hS1"), tr("hS2"), tr("hS3", { v: ind(r.target) })];
    return [tr("hQ1"), tr("hQ2"), tr("hQ3")];
  },
  onHint: function (r, id, w, rung) {
    if (rung !== 2) return;
    if (id === "table" && w.sel >= 0) { w.dist = true; w.help = true; }
    if (id === "pickP") { w.dist = true; w.help = true; }
    if (id === "drag") w.help = true;
  },
  working: function (r) {
    var id = stepId(), w = S.w, n = numOf(r, w), b;
    if (id === "pickP") { b = bounds(r.n, r.pp); return [tr("wClose", { n: ind(r.n), a: ind(r.n - b.lo), lo: ind(b.lo), b: ind(b.hi - r.n), hi: ind(b.hi) }), tr("wNear", { x: ind(nearest(r.n, r.pp)) })]; }
    if (id === "drag") return [tr("wMid", { lo: ind(r.lo), hi: ind(r.lo + 1000), m: ind(r.lo + 500) }), tr("wTie", { x: ind(r.lo + 1000) })];
    if (id === "slide" || id === "pickR") return [tr("wSl1"), tr("wSl2")];
    if (r.q === "first" && id === "pickQ") return [tr("wSl3"), tr("wSl1")];
    return placesOf(r).map(function (p) { return tr(nearest(n, p) > bounds(n, p).lo ? "wUp" : "wDn", { p: pn(p), d: decider(n, p), v: ind(nearest(n, p)) }); });
  },
  snap: function (r, w, id) {
    var p = w.sel, b = p >= 0 ? bounds(w.n, p) : null, t = {};
    placesOf(r).forEach(function (q) { if (w.rows[q] != null) t[PK[q]] = w.rows[q]; });
    return { number: w.n, place: p >= 0 ? PK[p] : null, lowerNeighbour: b ? b.lo : null, upperNeighbour: b ? b.hi : null, chosen: w.typed || null, table: t, cardIndex: S.i };
  },
  solve: function (r, id, w) { if (id === "table" || id === "drag" || id === "slide") this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "table") {
      var p = placesOf(r).filter(function (q) { return w.rows[q] == null; })[0];
      if (p != null) { w.sel = p; w.zoom = { t0: 0, c0: bounds(w.n, p).lo + U[p] / 2, u0: U[p], c1: bounds(w.n, p).lo + U[p] / 2, u1: U[p] }; w.typed = String(bounds(w.n, p).lo + (nearest(w.n, p) === bounds(w.n, p).lo ? U[p] : 0)); enter(); }
    }
    if (id === "drag") { w.n = r.lo + 317; w.moved = true; }
    if (id === "slide") { w.n = r.target + 730; w.moved = true; }
  },
  introArt: function (g, x, y, w, h) { var yl = y + h / 2; gline(g, [x + 40, yl], [x + w - 40, yl], "#9AA9BF", 10); gline(g, [x + 120, yl - 30], [x + 120, yl + 30], C.ink, 7); gline(g, [x + w - 120, yl - 30], [x + w - 120, yl + 30], C.ink, 7); pointDot(g, [x + w / 2 - 50, yl], "", { fill: C.coral, r: 14 }); },
  pointer: function (kind, x, y, name) {
    var w = S.w, id = stepId(), r = roundOf(), lo, hi, snapTo = null;
    if ((id !== "drag" && id !== "slide") || !LG) return;
    if (id === "drag") { lo = r.lo; hi = r.lo + 1000; snapTo = r.lo + 500; } else { lo = slideRange(r)[0]; hi = slideRange(r)[1]; }
    if (kind === "down") { w.drag = true; if (name !== "mk") setN(x, lo, hi, snapTo); }
    else if (kind === "move" && w.drag) setN(x, lo, hi, snapTo);
    else if (kind === "up" || kind === "cancel") w.drag = false;
  },
  draw: function (g, bw, bh) {
    var id = stepId();
    if (id === "table") drawTable(g, bw, bh); else if (id === "drag") drawDrag(g, bw, bh); else if (id === "slide") drawSlide(g, bw, bh);
    else if (id === "pickP") drawPickP(g, bw, bh); else drawPickQ(g, bw, bh);
  },
  geo: function () { var w = S.w, r = roundOf(); return { step: stepId(), n: w.n, lo: r.lo, target: r.target, line: LG ? { x0: LG.x0, wd: LG.wd, c: LG.c, H: LG.H, yl: LG.yl } : null }; },
  pillKeys: {
    sayPickP: 0, sayTable0: 0, sayType: 0, sayDrag: 0, saySlide: 0, sayPickQ: 0, mUp: { d: 5 }, mDn: { d: 1 }, mTie: 0, mFar: 0, mNot: 0, mPick: 0, mType: 0,
    rP: { x: "29,10,00,000" }, mP: 0, aP: { x: "29,10,00,000" }, rT: 0, mT: 0, aT: 0, rD: 0, mD: { a: "317", b: "683" }, aD: { m: "6,72,85,500" }, rS: { v: "5,00,00,000" }, mS: 0, aS: 0,
    rQ2: { v: "3,90,00,000" }, aQ2: { p: "ten lakh", v: "3,90,00,000" }, rQ3: { p: "ten lakh" }, aQ3: { p: "ten lakh" }, rQ4: 0, aQ4: 0, rQ6a: 0, aQ6a: 0, rQ6b: { h: "5,00,00,500" }, aQ6b: { v: "5,00,00,499" }, mQ: 0,
    hP1: 0, hP2: 0, hP3: 0, hT1: 0, hT2: 0, hT3: 0, hD1: 0, hD2: 0, hD3: 0, hS1: 0, hS2: 0, hS3: { v: "5,00,00,000" }, hQ1: 0, hQ2: 0, hQ3: 0
  }
};
__dl("keydown", function (e) {   /* a real keyboard types into the same box */
  if (!S || S.screen !== "walk" || S.closed || S.guide || stepId() !== "table") return;
  var a = document.activeElement; if (a && a.getAttribute && a.getAttribute("data-hit")) return;
  if (/^\d$/.test(e.key)) typeKey(e.key); else if (e.key === "Backspace") backKey(); else if (e.key === "Enter") enter(); else return;
  R.lastAct = now(); invalidate();
});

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "rounding_line" });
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
