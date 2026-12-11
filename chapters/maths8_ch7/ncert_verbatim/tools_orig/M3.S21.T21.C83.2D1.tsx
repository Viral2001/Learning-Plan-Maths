// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class8_ch7_viral_newtools/class8_ch7_unit_rate_finder.html ("Unit Rate Finder", M3.S21.T21.C83.2D1; the HTML's own id was class8_ch7_unit_rate_finder).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S21.T21.C83.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Unit Rate Finder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Unit Rate Finder"></svg>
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
/* Unit Rate Finder · M3.S21.T21.C83.2D1 · CBSE Class 8 NCERT Ganita Prakash ch 7 Proportional Reasoning.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRhQeAABXRUJQVlA4IAgeAAAw0QCdASrQAuABPnk8m0okoyMiIbLo0JAPCWVu4WridEr8Zc8/kz5Esf+Uvyf+K/df/De+Px31m+XvvH68/tHz0fwO+n4f/n+Y50L/pP7b+8n+G+X/+q/Xf3U/lH/vf2r9//oJ/WD9hfW+9ZP9g9Av8n/2f7pe8R/uP+f/rfdn/pP9N7AH9H/r//t9cD2Sv6r/yf//7h/8e/zP/x9er9xfha/q//L/bP2wP///2tfV9G+dhpR3V/lcpI5Cqf3E6gP848qKfZ+SM0WpyF6XEuJcS4lv7az5VvCP18NRAzF4R+vhqDstWWrQ1aLPlW8OsdY6x1jrHWOsdY6x1jrHWOrZnWOsdY6x1jrF/vDrHdy0ybk3JuDq/WXBGogZi8Osc9tbR+7szrHPbR9jhH6zFwjUQMxeHWOsdYvcIoeW1BT7ZJCUHNa+rN2bs3Zuzdm7Njx26AO6p/tW14Bt4HReAkBGNQCWXo/eUio5fT5kNotnns2lsf+HWOe2u/JXtkhjq1jrsDsOmvy4Q9QEnnzudQQKrn4Mhyp80AhNOiqjaFEzDOsIc83PH0M71jiqiSYG/7uIbHpE7cP9T0pK+FxnCkXgLZi8OsWl7lkB+SCJjnIIa2Rs/w80d8WaVpXsjjOrSmIdN+Q3CAj9W9+lTJgP9eOvo76nJByBQxhtQ2FgKgIu5mvjdLgKy8eegjtZhGN8GX7yeD22OvP0p6Dz/3MIhA/1We6HVrB+/D12vv6prM4Aln/9Jqinvxq1on9EdG8cGOSNPrJlK4AuZNHafAzF4dY6x1jrHqjJGsuAPW6k277929qCBSFYjcxN7uO9GtDbsOViWYvYKBSvMBK0Tmanf6yf3DLH6cnP0smLaP/ARt1DqVkgwHLiXEuJcSG6BTt0SK4R5tJysHljV5yJb8QXCWGu++BpEKgGuFbo4dAtz+A7C35Kas3dMkU7hdwm7ab4PgD6HzYQUaBq7tmTbHWo4tNBfTwq3dn7Tbpti8OsdY6tYNDspLuD8XxSZ5q67d2QAKFjL8c3jcTD6afiwt7/EXUTZIylWlmSg/HQtmLyIktHWxbz6Gd//39heAnYvpD4SGp+FjHXzdDtoBorY6x1axzrB3H1qH5z3C6HKY0rQhpSMPPbyjMQYjH8um56hlduDezjg0z20zuYD+L0PwHRT8ScbgB50jWiRT46dzWRT/LdQdH/VB18USzjlLK6uHkk2bLvISRo1Y+d8wD5KexrTJrLg60y5Qn5x1IMHaM5hbguk6IJSC+XFpJARhhXfMwJ/UXN1r1i14alNnM6MXCdiwf2lnhfA21Cc565RKnXylXvAjLSDMdYPJoJFJyVybduqwth7BHQRhEfy4SF+Q29UXoPT0StY6x1ZWNQQR6+ajRrzeWrlE4y7DWLTMZ5QS0hioIuoFUWN5xGT92VwhrpwWDbXktwWYRP4ogEE2TlgxbWL3CQkRauhz4irVB5NyathQdZGVPwLyjCzNAqLzCc2DMyJwgKj/OJR7mZPtvlh+d88dS7JzJaEey7OUSa2//2uF1IvZ1CFD83zeaZw1UpUZp7XU7cPAyMV//yOvqsdRb3V92QvrRXlHgCXz1z30efYRB29sC3ZgEkYuNeloJn/SCE89sOeBM+Tw9A2AHnXArEZJMA8G2k6Kk8jDZYYQmTcm/4+uDrRlYNEm826u5SOlwWi4vr78FUn97kdxF6+nqLUJ1lvrF2nsw4P/6VOVuwqBEaMCyGyf3KdCwOeGbwxom0MiQk9A2id1epjURK69+4v9/TMdC/2rYezrafVFnm2q8by6R4EdZbDUg0AAMyDw0JaHAM3DapBqI+8CEiKX7EH5oUfF+gk9gPOVrG4wEB26BJAjsQK149qbi+2H+L9fK+jPOf/rSCcgDz9yYxumXB2XvQOdGqLXWbghQSbI6AOdFaipj8nojVoW/iS76+sGU3lfqE/TuyiHJzEINEA9W3nxTBfO/c4beHJuRq8SSx+rt0GN0VCx8aZz20anEcLKKB611dzrHn4mQXc3jQzywkHHhTVen9g6+NfXQOq7q6UALUNcEJQSM9nGldzYMTbgjJUPNUONP/UxQEHjLmT3JuTcm4Oc3ayn6T5bAoJTInEDMXh1jrHWOsdYv9q6HWOvpBosLCzLgjUQMpEXh1jrHWOsdYv9qNxDHEXh1i9qcgZi8OrZnPdDrHPbXOsdDq1g2pyBmLw6x1jrF/vDrHWOeNxFqP3hz3Q6x1jrHWL/d2Z1iwAAD+/hy5E41FBFX5DjmTumAvxoumiaIDqiIcFAApHC2bdTBWmMUJUz1lhHPS21MwTKUxfg/LcBRLgCTiAc61nhHZlysROgCqiABhDHBUPA2x5u5cYJTgGLoXI4sVKPmdaWZ+S0Q9ORZG0MU+nigXTBm1xUy4n787+e4zjuahUQYbfZb5dBPndIDLnKK1PGWbS7CkLkGe8z8A5BP8GfaQRN+szDrCaLOxfh4GHgPHFtDsxSt4XbsfuytmBaUqnH7B+ssNXYLkc3w+mEeYR9nG5pW7YXdyHu5Zya/C5FFEYXF9EM3m1juCZgUZPgNDhLqhisbIn5cB2w8/OV3pPR93NYhrKfCT6iQug12pV4Yt5uUocHW8Gt+FYBuWVNqJ/rLcYVUSnDOCoJg5zz4Bb51Z7t3h4fp7rxl9cXhb8rPZMGCkTtGQn/SQLlqAbysq3mY0VsrU5/FFxUD3dhXqzWKe3PErZkKoUeMbHarbx52rQP21dv3f8Qr5ITOuTjw4V8X0jZU843OtiLeDLEsQae+thWkbBBQSMtFzgqiwL0uocyRI1zTtFqZrn5WV/zq6LDJnaf3RM2zSmtu1f05lVlMA10cdntdLF9/AOLJwj73ZjOKTeWzdB3aCob7ohAOxQYr6TiMG1ZDdcKQy3E7wVQOG/VA0FYWIzlN8HJzEIb4o/ZkPdKBRiamqtK28Lae2LVM4rPSm1jiMsZpirAgoEGpxBQVoXFpqLSzocKDDWIbnGUR+qWeSINtUdo+gOLAkYB2tDJ+s7avoy718reKYsyf45mPogALJ9+566iYwqzALy/zAlWLDaVTSMdkCRse6STdfRErS7WpmB9qkweVLVnsWV2LLgk93NQLWHqyp4Abyzm7iFcCazyPwcYGn/Gc7cyHw1CwGXOL4k2yMbhKiOXvHI6zPMnhfsdg28UJe9XNT+HZ3k0uHWmLJ2ILsBvNZqqauft2sZWQ3Yd+Nxz58GcNj2ifnC44/bE7Extnc1CHOnN4YeeV+drN6ryR1aCtq0XHcNwF5UwU7wxukwDdViF304QqW9346N/FGWzfKjZIOnOdtGqaT4ilXWjSFqs4MlE8hrcVfX+52zG8SeqjF6zS1ZkLhyzB0HFO23rU79bjW/MqGqRL5+WGlo+oFgzOX5UkdzHTiOXNPczw1MwVtUlqY+CaCiq5Q9zULK0UwqXnRxF9NpxNOyfIsyIWhrTPjI6bLvHPtyIwJIiibvk4YHrakR9Quy7pdWVW6KveqSU4m2d74JF6rekXa3Ig4ibn5w63c5ug8KG1/bz2YAX0WCdccCEZ5irt3a6NHbLHnIjB3wzHiArq3ft0znFpFTjoyw+qrEwcRQygc87aKdHwpeCpjPJSOyzeOW6lBfoqklSQgttdcxpcc/fm5k8OVANRcCAb/4pW0DHWvmNUnftn72iN5glQJV4pMxjVdUczAb0YPUr8STTieivyfSYmLPzq8QNhNOLtQqbRQGXJmwSduuDe3lsMaUXc2hpJQuzSow5L5xCdIthhTYqpG5vB5lIqAwAAM6+YfptoRh4UFBgmu39ShnJSiRw01VTR2vbB2AdsEFRMX+iBfyVJjkamgOvdQe34vBGO0tZV7XGv/sU/8L4HtTHr+T34qQQx4AZXlEmAF4sR4yW3ZM2hsAIUPEyiDT93vOAIvegOrOeBKs+r5D6Zn6IFzI9nSxE+T0r2irBkvw7PZCF1PzjMM3Frh+mlYTpcWRzdY399k0fNO3pRehSaGQGgn3ijsRQZgYw/oOTuPFbMJmXGY3HGJURHCmhNec7iJkVK1G7zwMmbIZLGmdVFyisesRDcNsKxUx8w3ISvvWPczaI6ZUmPUflWvzYImALczXId+YS8+ASskLqOuH+gYo/UaRtXiYtM9sZagiuI9I3ftxbZwjbQbkD3oL2OJpKBjNeZgExmL9fuSbCSVzO2QhKh9X3AT3/6YGnGWIrJjuwV7ky/p+aFu39xJ/ayNjadmd/qYIXS2ozq8cVD3OtHZpGAy5ytyRj4LJlMLlGLjejltqT4Kbu7RLAsHj9M+DW5tQPUMEyjd/vGaSO/Ay+XegM0VQnszzYBEA4ktsMSa4oBGOP7SzAYR12EldCQ41Tl92zAqjNZsXv1bXx/QQzfpRpVJha8p4LFvgg0/LvxnIvj/Or94pERS+SefKLkProaWjRLgAeZ5dR1L7CE9aS0Tx1j3bRfv87s7zOLFleD8cTIieGxgUEWtCDj0z2CW7opCbdyrp+lKRYEdM7NI7g9pjwWCSobAOppXqSzpTN6Yaulu+Bq1aCWyJLL8pyWTZbl5Qww9ITW0LIUVv50Lhs3uBd+MWc4Wb+RFF6rv42HoxBORxJskgjaEovebqFHEvST8O6hyP80rwtqPya/1PGfeaMcn3rdE/Jh6fvJJfAVUToWV8K9i1zwjs6PGn3Q2fp+Cs5x7gO7+nVRz9MNZCNPpqi7NoLzBWfXBmyMVjSiQnG6zH1+kut19b5A+neyyJ86s8q2O8puoaLMmLV00heAX48tPEhc4EimOM/eCLGYI9PvC95OXCfL2y0rLUlr0NDArYyhAADILmWCo6WKns4X0p34d1Dcloc6B7N0peWB95Vwjz9OrMG+M9vzoALPuN01rOcNpPGuD73tQCcuHQjJbh4UWD06Eet5nRDPqu8ol4DGCTtdbn7j73xCjzhdX2DPMTmCHfVdOPog48ere3umuSDw0rEQW5T8ZTyxaC6+3TQr8uXaapSOsW/iowDKyIEhLfurLk9Dh8yO4MffwMEC8VLq9m4MWtmpEkJmFO/axspl/kywws8LGlyTEzHAf3tKOl9KXpIeI0muugFbHg9+k0bSrZg4LVmk1H04Igd8gK204SgKbWF1JI52Ana7JNsXs2DY2z4bZ7e2rpXPkT28+exCvOwk2q4+frkTu9i3gvWV7L2+5bxrERmFYEdokUBl9oRaB7m23jdGAToVYVdFatQMYmI7dI9c4sWYDp6qdhh1hGh2YmL5lbuLDRQi9dWVb9oLOfI6aP2TW9Ntzmqhn4WxTVC7OD7KKiJTzT0AEv8IIIpMJQ5mFPvogjbiePPPCMNi7BaO7k2n3kEPgyoFhyEaZ+Na//YeZnzTYAAfVIyDJ2DpMjXKrOMLJ3FsVbQgWiy5onkpvEoSL/EgajbX1DPGDEj44b8CRJi5lJEbpwuWXq7RMPKBtHsInN+/9UlFIwhFET2L2kIkt/npqSyPI2e4+mtWQw+sXjlNXWF6mUrNse0aCLuT+p6n+JEtratQaQC9iX/tio+byq8ECwMFmB5qP62hI08ggTUTHnRCbfFLbFTg+tjbTRjxE45aIOl1nmDfm8YIEcgMPP2RabO1Mr1Jqms8raNf3SH3bnJT5mK/peNVMwHezub1ab1fGP+nTGkU7Ifp2aWDXh6XpPm5Vj4NB3a+nmKSEuRBz+p/Bvs36+alWpbVG4+z49vvTGgyE90T70A0gDXG2hPhk8MLabPvc1SwxfHxMUDTo+NzDyJc6lBSEHg2UbiwbRjermTv9daVEfRf6Wv0cH2Lf2FSVU8PjC4ApkN7hNyft/vih1DXGtGPvVFjl9JoFy6FKfpNAuHH+MzAg30K6t7sHX22d28MyyBLOfIRL8ckCkoa4hnE+y0G3/Ng2NPtG9qqEj25DWRarhHLgkeXi5hbIXZ0+XaV4bpO37yXQKS4wSFdoeHBGl0zv0g0puFmt6gCNMSIuCsNm3cvQvAkhm71JpyzImrel9kbn6PrTs6enKkFQGXRAaCSphIXx4WwLGf47k8Ue6pcemmGGAXbsQHWRH9vpCvtYM3w6PPDUPzyfVNEBluINnUSt6RDeafth18gm1uJJgpjCGvJ5uSagSYv7j92klFE692z1dxcRv3lZm3E9MDvBs7JsgbQAvTV/e/Xj3ih9SJ0tO6m0kJ976jHyq6gU6wvCJElVW0b1jlOU8/+IxF1zWN8Y8wrSCYeLzc95DTiDUOkTfpFMAHBy1nFtDmflVSJoyEyb7tj1NlzCouagUyKX8IDddpUVrISLDCLVCN9UkIRjjxnAqF/aYZZMGtr6UGchlDaaTnoKyTJcxIz/hrXuruY1Tz/mrXNcXRArx6DYSzWrIpwt1Q5PMu+wtzNolV5dPylxlA/qb+QpycP8F4XZZmXvCNGxqDg9cu4eAEWuwgDOslmOzvSwqPSNK4KDUgCPaTag87rzGhEOAbrac9vw7cuzepv/N4nJKroors5aYSpqaJnPlQVO/Odv2WNCzgk+XfGCTYiPpynnxDiJnlqi5Fe4VjptgTymkZlE6i4taRkW8svOSsELCr2KssPGaBmRMT3Hne2KATkx0h5SAObF6gKCR87KmqT/dDQdQuwzhKX8K5eyNtCXO2IS7ywhmdw8xH917x0zcXFRIcYyMYQ6Q6KfDowJRW6ty4Qs4qzwPX7gVeir7hyWhVYgE613UaWuyQgMPv8WHSbdmkU6BUHyVLjnsy0U/RhJ1Yv866f2zZxNcAWPJbttX5t6A1guTRrwW3Q5ls4+7ZMEVPeDdbFkcRj1VsHlmrd2HhouKJ6Bye/nGzCw1ki3kZYl50q6KvPbtLIStPWhFY2pxsxco/HWb7ZnjFt9Mel8MJjnsN9vEg6z83Ki/eR4IZhAYkRU7ocVDod33HyxLssH7KeV+/ItWj0dzWPqcTuErbUMD+MCfFyl3jUNlcj61mF+3A96jwZnollAHs+b84IlAIoGTk2PEZ6JJyk9VSRzTtN+FPw6yh3Sg2dr8XiPwgwEfptJdOE1Qm9Fmj1m1ar0OFrTAspTyecMxTMEEAADO0W2TNUXW0Hxo4mMapOa915h+lpv6HaP2BkRi+56sKDVxY3/010XV9CBNLXnHq77CN+Z8+rZlpXbSBbuDJZVyyYUV5UnMh0W7j2fX789aeIqhZNgsgHSaP9zvdfqAFuAjCdOJyBt2ujf2YEiNOKSCeugiv6t3m8tuTvTkFn3BMrNGqtsSdxr/cXqIgtQwNV2vW1vQBbrsmyR3AvYR4C5eXsaN9nxefpiAghGXV470ij/hgKWkjgK2wiAMXQabLDSU/cNuKb4h7HIROcJzzlwuK3x/PhJ+153Q3hrJFR7wJSMOMaaBPwy25fm8g/NDxXI5oXY1GjqpK+9yZuwRUedRTL3OwtffIzzBz79ZYa4o4GK6MDUSGB7NMLxTa35hI0FTWCMiiAT9sU1+qU2Q3lapt0TTMOefg5ksSbxGCwAp3vuwxKW96a6qRRwz7oPYkwTIfKS8bwC6wgt+0xVFqQC+klCFYT6vSj9+Hd/xW57/L5R1WpoCzQPSlFcLVYVSWvEn4efnMLZmKVlHBTvhZYJDL0syiVRfqUpMqsxJk6WaDTmuIMVs4WN/M9CXvHzqP4LiSxaURaN8K2a/rIBEQOIBrnMtqXXstavZJmv/83WRZuMccGcVhy5IkXJ8lQn1QAjsshql8NgX7pceNQ7mFOzjFSdwZzax0UuUewm4uSUcAF+3WHTLLk8sTu+Unuck10ELOr2tm4eg0wfeoyouJc6y8b/Xn7vW5+11V9QhPoOye4PyPZtRiONT6DbCfsd8DBOn0HX3PN8aDITX9uRPgWgp4hwsjO/aVq+z7Kl/wXRt2pG4Kh2krxvQv72LeMxHgr9t0nDrdLiHeqVaHNdQrzkGq33BDIsavfcF/RLAchLeUSIGtQFmASvivcgzcNfTAwdH1TGa9xk5qGOE/bZfASWQzBvHWru9l3o/cyYwLhOIlKrYeFbxD4zog6SJSvTbOf5qOMJ/qLBSFViycMxoHgcZhctJDpOvi6/gjjRWH9QMZEfcePp5z+1JV2W1Yh7VkANZcH7ZXirGBydohvXFvVJJQxJZfRpN3Mb/moxr1tVyyedlqT7WNxyWN3dbM1UMFKWTVfwEyXikOh79IfoVXELkxkGqg5iBQOgfTw8IWXXYcBVSLajCXWgvmja6YbmWdg2mQfDFBkVsbI/U5fOMPfrzHQ3kWKkif/uLJKaSU1JimoXGC+Zzb0BqaHHyjwH+PDsZ9oKAuaQNVsgEteZeqPBELgEz7iITZvxvznazQZ7GgtBK40F+D5DCnfdatTzZ0lXIyx+4V1yOuMIVnvTyw24eI43zfbEOPU4DUIbRARDYZPfIpEDwigsFdKCx9iplWGATb6VvjYzra9Dg+c3s5Ox4HJLJ/WOgK7bOgB16tgJl9GYTnwp8nNNqemf4NtFfxZb+EDMCYHxv2/AYvJOdhFMgGp7M3edia3mYvap4iZUbD65sFdB8urtNbnmvNEOdf3x2NdKl2Ap7tdn0gmFGzvcuvSfHMAYXRvhlhMIra6AEKQkuGHfTBOXC02XKWK0EAVq19fKuzCZikO1adW2t6/34JUQU67wzCgKkN3D+B+m3uAlcEPZMo+nE69Ec8NyuQyCDrWI8TrTJn+fMKuDn5ZmQmSKPWCPWh40B9E9Dyj6ZW3Jc5ExFOrdcmR68Hib4e/LHREwsualLoy0YOgqyXtbzzuPujDv420C+sJIMTlzM13i6hAh6YuTL2OxP5exxjhG9PDiXzVA/q7Xa55mmc+WKeyoua3fsIL0Mg/MBGlbvHE2xKNR3k56w0Do92Z47xbr3yPfzPsFSKB3yoMPA5EzBj6oxMyhghzh6QWWBvZ/RjVj9EvoTaLr+A289bcflIyXZiW4XgTAh7WlJWj0WAb36z5xmIgWcy1VA0SF/qyMXq//FMxrDCkaq4CkLNjoNNqzx6DsJ9xN1W4mPHXTZEI7D6Qg3/tN2Cr7SZicpeQR7XqCUxd9MkhNeiZ5btfAzinMBZSkGakuBOMCfjSSfeYP1CHpwbBP2qCmm2gdHlPfSGluAZ3PLq7cT/zDPuk28KpYLdRfa3A+X2N3KrvKe4YSmjj/miswd5+Fs7khSu4sGwTMnU3W5539nfJ5ldH9Wj4BZunAhaMg2ksZRg/I8oQZOdah4FQA2tgBizl3oLCCtcmndOsnr0trEhPt55P1ivKS+T2qLrVMBSFx3C2YvVJcCxVfNQzf+1cBgBHZUKkGzIgaEYdjq8739NVRoAMvMw6W/D4YLjHVV/pmtehrPMTjbJIDgwI9DY1Pche5494NQs/BrEF0jbaFZLP8zkYjtPeC69L6EWB4ylXoZ6l2OkMZzj/WCwIKzdHSf5XSAM/YMr7iKqkIhYFYHSBdo4k51cq96QmYYAz0W6o+RGrKP4MS47PXBkdygAym2gbWATES3OcChHdz72ECYQrtPqLIT5bq8CPiq+MPz1aYT6epb+w2gJhuI0OeqjycOhSPtN/6JpB1FfQLce7KtekisEr4qIr4wp9Xkki4uxLYrmoD7abG8dCvp0JLeipU5JkxEhg0BiX1f4atPzfmDVPZgsFEtfSfHEvAd1zRoQ8tmz3JqyW2TUVbS65RYn0SYnLfsziUA2G32eoTTYsIBd0VHzzGh37CgJXUbiR5/ee4xQslu7Rz4dMB7e/yxAZ9gFK6//4NbMvUpJAT3WF/PV5uXoaPFCF9gGxmnkZGd1iVsZR/aFDauWlpyMVOxQwZY4fOaekoVxvnirfIidYZAt8kQQTK6Uy2adgeHAzlZzOHlLEFtZDXOuavwR928zzLxY8PCCqvSofDzPmSbJVObx0szT+rEV/BGMZLsRZKiOX5bC6S1VIsdMYPDeq41LIhNbIr/AdQIH1wfpU61Xh6c4z/KSaZ3qtaf7yqR02LuRRpAm8yjB7oIBgNJPTyFVGgtnDxgYpaDr4OtTxCtEi1Er4pZFXnLy9IWe+tmnHU7BRYeBUAAa6pSucIAA5skNjN5LTN+LbpZ9OgDFP3Wp3Osvgwu7lVujVmKHMthxW+ymdxzam/8VUO7bm4qRVQFZJkT043lz8wzGyYxRBnS5yZt3HSso8LyAgfQML1OZgAPqPpYAS7oRhxO7PFwc3XFqlu255Dp9JXpHvtHCzQdyPPIdQoAQAIQL0i1og03gEBDlbO2RyI2iiQVVlUqahImICAtoNwzvWA8cXLFO1CSu7KlnlKKggfVgYHhwgVE5BVggAAAAAAAA=="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S21.T21.C83.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  button(g, "core:go", "Let's go", x + w - 60 - 340, y + 36, 340, 68, tr("gGo"),   /* on the title row: at the bottom it sat on top of the cards whenever the task card took two lines (board shorter) */
    function () { S.guide = null; sfx.tick(); R.lastAct = now(); say(stageSay()); invalidate(); }, { kind: "primary", size: "prompt" });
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
var SAVE_KEY = "c8ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Unit Rate Finder
// KEY: unit_rate_finder
// PICS: hero_unitrate

/* NCERT Ganita Prakash Grade 8 ch 7 "Proportional Reasoning": the unit rate and the better buy (plan v22, slot C83).
   Learning object: TWO TAPE BARS, one per offer, each as long as its quantity. The child cuts each bar into equal parts (a slider that can only make equal parts),
   reads or types the cost of ONE, and compares offers by that rate, never by the totals. Then the same offers are bought in a bigger quantity (the ranking holds),
   in the other unit (the numbers flip, the winner stays), and at the better rate (84 items). Everything shown is computed from the offers. */
Object.assign(STR, {
  title: ["Unit Rate Finder", "इकाई दर खोजक", "એકમ દર શોધક"],
  blurb: ["Cut each offer into equal parts. Find the cost of one. Pick the better buy.", "हर ऑफ़र को बराबर भागों में बाँटो। एक की कीमत निकालो। बेहतर सौदा चुनो।", "દરેક ઓફરને સરખા ભાગમાં વહેંચો. એકની કિંમત શોધો. સારો સોદો પસંદ કરો."],
  finishTitle: ["Better buys, found with unit rates", "इकाई दर से बेहतर सौदे मिले", "એકમ દરથી સારા સોદા મળ્યા"],
  offer: ["Offer {x}", "ऑफ़र {x}", "ઓફર {x}"],
  /* the task card */
  tGuess: ["Which offer is the better buy? Guess first.", "कौन-सा ऑफ़र बेहतर सौदा है? पहले अंदाज़ा लगाओ।", "કઈ ઓફર સારો સોદો છે? પહેલાં અંદાજ લગાવો."],
  tSplit: ["Cut A into {a} equal parts and B into {b}.", "A को {a} और B को {b} बराबर भागों में बाँटो।", "A ને {a} અને B ને {b} સરખા ભાગમાં વહેંચો."],
  tRate: ["Type the cost of one {it} in each offer.", "हर ऑफ़र में एक {it} की कीमत लिखो।", "દરેક ઓફરમાં એક {it} ની કિંમત લખો."],
  tQty: ["Type what {n} {its} cost in each offer.", "हर ऑफ़र में {n} {its} की कुल कीमत लिखो।", "દરેક ઓફરમાં {n} {its} ની કુલ કિંમત લખો."],
  tUnit: ["Switch the unit. Does the winner change?", "इकाई बदलो। क्या विजेता बदलता है?", "એકમ બદલો. શું વિજેતા બદલાય છે?"],
  tCost: ["What do {n} {its} cost at the better rate?", "बेहतर दर पर {n} {its} की कीमत क्या है?", "સારા દરે {n} {its} ની કિંમત કેટલી?"],
  pBest: ["Which offer is the better buy?", "कौन-सा ऑफ़र बेहतर सौदा है?", "કઈ ઓફર સારો સોદો છે?"],
  pQty: ["Does the better offer change if you buy more?", "ज़्यादा लेने पर क्या बेहतर ऑफ़र बदल जाता है?", "વધુ લેવાથી શું સારી ઓફર બદલાઈ જાય છે?"],
  pUnit: ["Which offer wins in each unit?", "हर इकाई में कौन-सा ऑफ़र जीतता है?", "દરેક એકમમાં કઈ ઓફર જીતે છે?"],
  /* answer options (short: they sit in a 396-unit button) */
  oEq: ["Equal value", "बराबर मूल्य", "સરખું મૂલ્ય"],
  oStay: ["{x} still wins", "{x} ही जीतता है", "{x} જ જીતે છે"],
  oYes: ["The other wins", "दूसरा जीतता है", "બીજી જીતે છે"],
  oDep: ["Depends on amount", "मात्रा पर निर्भर", "જથ્થા પર આધાર"],
  oBoth: ["{x} wins in both", "दोनों में {x} जीतता", "બંનેમાં {x} જીતે"],
  oFlip: ["Winner flips", "विजेता बदलता है", "વિજેતા બદલાય છે"],
  /* the message pill (44 characters at most) */
  sGuess: ["Guess first. Tap the offer you pick.", "पहले अंदाज़ा लगाओ। ऑफ़र पर दबाओ।", "પહેલાં અંદાજ લગાવો. ઓફર પર ટેપ કરો."],
  sSplit: ["Drag each dot to cut its bar.", "बिंदु खींचकर पट्टी बाँटो।", "ટપકું ખેંચીને પટ્ટી વહેંચો."],
  sRate: ["Divide to find the cost of one.", "भाग करके एक की कीमत निकालो।", "ભાગાકાર કરીને એકની કિંમત શોધો."],
  sQty: ["Type both totals. Tap a box to switch.", "दोनों कुल लिखो। बदलने को डिब्बा दबाओ।", "બંને કુલ લખો. બદલવા ખાનું દબાવો."],
  sUnit: ["Tap each unit. Compare the numbers.", "हर इकाई दबाओ। संख्याएँ देखो।", "દરેક એકમ દબાવો. સંખ્યાઓ સરખાવો."],
  sCost: ["Cost = rate × number of items.", "कीमत = दर × वस्तुओं की संख्या।", "કિંમત = દર × વસ્તુઓની સંખ્યા."],
  sPick: ["Look at the bars. Pick an answer.", "पट्टियाँ देखो। उत्तर चुनो।", "પટ્ટીઓ જુઓ. જવાબ પસંદ કરો."],
  mGuess: ["Guess: {x}. Let us check it.", "अंदाज़ा: {x}। चलो जाँचें।", "અંદાજ: {x}. ચાલો તપાસીએ."],
  rGuess: ["Guess saved. Now cut the bars.", "अंदाज़ा सहेजा। अब पट्टियाँ बाँटो।", "અંદાજ સાચવ્યો. હવે પટ્ટીઓ વહેંચો."],
  rSplit: ["Equal parts! One part is one {it}.", "बराबर भाग! एक भाग एक {it} है।", "સરખા ભાગ! એક ભાગ એટલે એક {it}."],
  rWin: ["{x} wins: ₹{a} is less than ₹{b}.", "{x} जीतता है: ₹{a}, ₹{b} से कम है।", "{x} જીતે છે: ₹{a}, ₹{b} કરતાં ઓછા છે."],
  rWinHit: ["Good guess! {x} wins: ₹{a} < ₹{b}.", "सही अंदाज़ा! {x} जीतता: ₹{a} < ₹{b}।", "સાચો અંદાજ! {x} જીતે: ₹{a} < ₹{b}."],
  rWinNo: ["{x} wins, not your guess: ₹{a} < ₹{b}.", "{x} जीतता है, अंदाज़ा नहीं: ₹{a} < ₹{b}।", "{x} જીતે, અંદાજ નહીં: ₹{a} < ₹{b}."],
  rQty: ["At {n}: ₹{a} and ₹{b}. {x} still wins.", "{n} पर: ₹{a} और ₹{b}। {x} ही जीतता है।", "{n} પર: ₹{a} અને ₹{b}. {x} જ જીતે છે."],
  rQtyT: ["Right! Now read the two totals.", "सही! अब दोनों कुल पढ़ो।", "સાચું! હવે બંને કુલ વાંચો."],
  rUnit: ["You saw both units. Now answer.", "दोनों इकाइयाँ देख लीं। अब उत्तर दो।", "બંને એકમ જોઈ લીધા. હવે જવાબ આપો."],
  rCost: ["Yes! {n} × ₹{r} = ₹{c}.", "हाँ! {n} × ₹{r} = ₹{c}।", "હા! {n} × ₹{r} = ₹{c}."],
  rPickB: ["Right! {x} is the better buy.", "सही! {x} बेहतर सौदा है।", "સાચું! {x} સારો સોદો છે."],
  rPickEq: ["Right! Equal rates, equal value.", "सही! बराबर दर, बराबर मूल्य।", "સાચું! સરખો દર, સરખું મૂલ્ય."],
  rPickU: ["Right! Numbers flip, the winner stays.", "सही! संख्याएँ पलटती हैं, विजेता नहीं।", "સાચું! સંખ્યાઓ પલટાય, વિજેતા નહીં."],
  xSplit: ["{x} has {q} {its}: cut it in {q} parts.", "{x} में {q} {its} हैं: {q} भाग करो।", "{x} માં {q} {its} છે: {q} ભાગ કરો."],
  xRate: ["Offer {x}: divide ₹{p} by {q}.", "ऑफ़र {x}: ₹{p} में {q} का भाग दो।", "ઓફર {x}: ₹{p} ને {q} વડે ભાગો."],
  xQty: ["Offer {x}: cost of one × {n}.", "ऑफ़र {x}: एक की कीमत × {n}।", "ઓફર {x}: એકની કિંમત × {n}."],
  xCost: ["Multiply the lower rate by {n}.", "कम दर को {n} से गुणा करो।", "ઓછા દરને {n} વડે ગુણો."],
  xPickB: ["Compare the cost of one, not the total.", "एक की कीमत देखो, कुल नहीं।", "એકની કિંમત જુઓ, કુલ નહીં."],
  xPickQ: ["Both totals grow. Who is still lower?", "दोनों कुल बढ़ते हैं। कम किसका रहता है?", "બંને કુલ વધે છે. ઓછું કોનું રહે છે?"],
  xPickU: ["Check who wins in each unit.", "देखो हर इकाई में कौन जीतता है।", "દરેક એકમમાં કોણ જીતે તે જુઓ."],
  aSplit: ["Here are the equal parts.", "ये रहे बराबर भाग।", "આ રહ્યા સરખા ભાગ."],
  aRate: ["The rates are ₹{a} and ₹{b}.", "दरें ₹{a} और ₹{b} हैं।", "દર ₹{a} અને ₹{b} છે."],
  aQty: ["At {n}: ₹{a} and ₹{b}.", "{n} पर: ₹{a} और ₹{b}।", "{n} પર: ₹{a} અને ₹{b}."],
  aUnit: ["Both units are on the board.", "दोनों इकाइयाँ बोर्ड पर हैं।", "બંને એકમ બોર્ડ પર છે."],
  aCost: ["{n} × ₹{r} = ₹{c}.", "{n} × ₹{r} = ₹{c}।", "{n} × ₹{r} = ₹{c}."],
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hG1: ["Look at the sizes and the totals.", "आकार और कुल कीमतें देखो।", "માપ અને કુલ કિંમતો જુઓ."],
  hG2: ["A bigger total may buy more items.", "बड़ा कुल ज़्यादा चीज़ें भी ला सकता है।", "મોટું કુલ વધુ વસ્તુઓ પણ લાવી શકે."],
  hG3: ["Any guess is fine. We will check it.", "कोई भी अंदाज़ा चलेगा। हम जाँचेंगे।", "કોઈ પણ અંદાજ ચાલે. આપણે તપાસીશું."],
  hS1: ["Each bar needs one part per item.", "हर पट्टी में हर चीज़ का एक भाग चाहिए।", "દરેક પટ્ટીમાં દરેક વસ્તુનો એક ભાગ જોઈએ."],
  hS2: ["A has {a} items and B has {b}.", "A में {a} और B में {b} चीज़ें हैं।", "A માં {a} અને B માં {b} વસ્તુ છે."],
  hS3: ["Slide A to {a} and B to {b}.", "A को {a} और B को {b} पर खिसकाओ।", "A ને {a} અને B ને {b} પર સરકાવો."],
  hR1: ["What does ONE {it} cost in each offer?", "हर ऑफ़र में एक {it} कितने का है?", "દરેક ઓફરમાં એક {it} કેટલાનો છે?"],
  hR2: ["Divide the price by the number of items.", "कीमत में चीज़ों की संख्या से भाग दो।", "કિંમતને વસ્તુઓની સંખ્યા વડે ભાગો."],
  hR3: ["A: ₹{p} ÷ {q}. B: ₹{p2} ÷ {q2}.", "A: ₹{p} ÷ {q}। B: ₹{p2} ÷ {q2}।", "A: ₹{p} ÷ {q}. B: ₹{p2} ÷ {q2}."],
  hQ1: ["Each offer must give {n} {its}.", "हर ऑफ़र से {n} {its} लेने हैं।", "દરેક ઓફરમાંથી {n} {its} લેવાના છે."],
  hQ2: ["First find the cost of one {it}.", "पहले एक {it} की कीमत निकालो।", "પહેલાં એક {it} ની કિંમત શોધો."],
  hQ3: ["A: ₹{a} × {n}. B: ₹{b} × {n}.", "A: ₹{a} × {n}। B: ₹{b} × {n}।", "A: ₹{a} × {n}. B: ₹{b} × {n}."],
  hU1: ["The two buttons change what is measured.", "दोनों बटन नापने की चीज़ बदलते हैं।", "બંને બટન માપવાની વસ્તુ બદલે છે."],
  hU2: ["Cost per item: the smaller is better.", "प्रति चीज़ कीमत: छोटी बेहतर है।", "પ્રતિ વસ્તુ કિંમત: નાની સારી છે."],
  hU3: ["Items per rupee: the bigger is better.", "प्रति रुपया चीज़ें: बड़ी बेहतर है।", "રૂપિયા દીઠ વસ્તુઓ: મોટી સારી છે."],
  hC1: ["First find which rate is better.", "पहले देखो कौन-सी दर बेहतर है।", "પહેલાં જુઓ કયો દર સારો છે."],
  hC2: ["The better rate is the lower cost of one.", "बेहतर दर यानी एक की कम कीमत।", "સારો દર એટલે એકની ઓછી કિંમત."],
  hC3: ["Multiply that rate by {n}.", "उस दर को {n} से गुणा करो।", "તે દરને {n} વડે ગુણો."],
  hPb1: ["Find the cost of one in each offer.", "हर ऑफ़र में एक की कीमत देखो।", "દરેક ઓફરમાં એકની કિંમત જુઓ."],
  hPb2: ["Lower cost for one wins. Same is equal.", "एक की कम कीमत जीतती है। बराबर तो बराबर।", "એકની ઓછી કિંમત જીતે. સરખી તો સરખું."],
  hPb3: ["Compare ₹{a} and ₹{b}.", "₹{a} और ₹{b} की तुलना करो।", "₹{a} અને ₹{b} ની સરખામણી કરો."],
  hPq1: ["Look at the two totals now.", "अब दोनों कुल देखो।", "હવે બંને કુલ જુઓ."],
  hPq2: ["Which offer had the lower cost of one?", "एक की कम कीमत किस ऑफ़र की थी?", "એકની ઓછી કિંમત કઈ ઓફરની હતી?"],
  hPq3: ["The rates stay the same at every amount.", "हर मात्रा पर दरें वही रहती हैं।", "દરેક જથ્થા પર દર એ જ રહે છે."],
  hPu1: ["Switch between the two units.", "दोनों इकाइयाँ बदलकर देखो।", "બંને એકમ બદલીને જુઓ."],
  hPu2: ["Find the better offer in each unit.", "हर इकाई में बेहतर ऑफ़र खोजो।", "દરેક એકમમાં સારી ઓફર શોધો."],
  hPu3: ["Compare ₹{a} and ₹{b}, then {c} and {d}.", "₹{a} और ₹{b}, फिर {c} और {d} देखो।", "₹{a} અને ₹{b}, પછી {c} અને {d} જુઓ."],
  /* the hint card */
  wRate: ["Offer {x}: ₹{p} ÷ {q} = ₹{r} for one {it}.", "ऑफ़र {x}: ₹{p} ÷ {q} = ₹{r} प्रति {it}।", "ઓફર {x}: ₹{p} ÷ {q} = ₹{r} પ્રતિ {it}."],
  wWin: ["₹{a} is less than ₹{b}, so Offer {x} is the better buy.", "₹{a}, ₹{b} से कम है, इसलिए ऑफ़र {x} बेहतर सौदा है।", "₹{a}, ₹{b} કરતાં ઓછા છે, તેથી ઓફર {x} સારો સોદો છે."],
  wEq: ["The rates are equal, so the offers are equal value.", "दरें बराबर हैं, इसलिए दोनों ऑफ़र बराबर मूल्य के हैं।", "દર સરખા છે, તેથી બંને ઓફર સરખા મૂલ્યની છે."],
  wQty: ["At {n} {its}: ₹{a} for A and ₹{b} for B.", "{n} {its} पर: A के ₹{a} और B के ₹{b}।", "{n} {its} પર: A ના ₹{a} અને B ના ₹{b}."],
  wUnit: ["Per rupee: {a} and {b} {its}. The bigger number wins here.", "प्रति रुपया: {a} और {b} {its}। यहाँ बड़ी संख्या जीतती है।", "રૂપિયા દીઠ: {a} અને {b} {its}. અહીં મોટી સંખ્યા જીતે છે."],
  wCost: ["{n} × ₹{r} = ₹{c} at the better rate.", "बेहतर दर पर {n} × ₹{r} = ₹{c}।", "સારા દરે {n} × ₹{r} = ₹{c}."],
  /* labels on the board */
  parts: ["{n} parts", "{n} भाग", "{n} ભાગ"],
  better: ["Better buy", "बेहतर सौदा", "સારો સોદો"],
  equalV: ["Equal value", "बराबर मूल्य", "સરખું મૂલ્ય"],
  unitCost: ["Cost per {it}", "प्रति {it} कीमत", "પ્રતિ {it} કિંમત"],
  unitItems: ["{its} per ₹1", "₹1 में {its}", "₹1 માં {its}"],
  costOf: ["{n} {its} cost", "{n} {its} की कीमत", "{n} {its} ની કિંમત"]
});
var ITN = { pen: [["pen", "pens"], ["पेन", "पेन"], ["પેન", "પેન"]], soap: [["soap", "soaps"], ["साबुन", "साबुन"], ["સાબુ", "સાબુ"]],
  book: [["book", "books"], ["किताब", "किताबें"], ["પુસ્તક", "પુસ્તકો"]], item: [["item", "items"], ["चीज़", "चीज़ें"], ["વસ્તુ", "વસ્તુઓ"]] };
function nm(r, pl) { return ITN[r.it][LI[lang]][pl ? 1 : 0]; }

/* o = [quantity, price]. Rounds from the slot's own cards: the 5-for-60 / 8-for-88 pens, equal value (4 for 60, 6 for 90), the half rate (4 soaps for 90, 6 for 132),
   the other unit (5 books for 100, 4 for 92) and the challenge (7 for 105, 12 for 168 -> 84 items at the better rate = 1176). */
var RR = [
  { it: "pen", o: [[5, 60], [8, 88]], steps: ["guess", "split", "rate"] },
  { it: "pen", o: [[5, 60], [8, 88]], steps: ["qty", "pickq"], mT: 1, ord: ["oYes", "oStay", "oDep"] },
  { it: "pen", o: [[4, 60], [6, 90]], steps: ["split", "pickb"], ord: ["oA", "oB", "oEq"] },
  { it: "soap", o: [[4, 90], [6, 132]], steps: ["split", "pickb"], ord: ["oEq", "oA", "oB"] },
  { it: "book", o: [[5, 100], [4, 92]], steps: ["unit", "picku"], ord: ["oFlip", "oBoth", "oBothO"] },
  { it: "item", o: [[7, 105], [12, 168]], steps: ["split", "rate", "cost"], N: 84 }
];
var OC = [C.accent, C.purple], OP = [C.accentPale, "#ECEBFD"], MAXP = 12, LAY = { x0: 124, tx0: 124, tx1: 1000, ty: [0, 0], u: 80, ok: false };
function cmp(r) { var d = r.o[0][1] * r.o[1][0] - r.o[1][1] * r.o[0][0]; return d < 0 ? 0 : d > 0 ? 1 : -1; }   /* the offer with the lower cost of one; -1 = equal */
function rsOf(o) { return fmt(o[1] / o[0], 2); }
function iprOf(o) { var g = gcd(o[0], o[1]), a = o[0] / g, b = o[1] / g; return b === 1 ? String(a) : a + "/" + b; }
function winX(r) { var k = cmp(r); return k < 0 ? "" : "AB"[k]; }
function lowHi(r) { var k = cmp(r), a = k < 0 ? 0 : k; return [rsOf(r.o[a]), rsOf(r.o[1 - a])]; }
function bestRate(r) { var k = cmp(r), o = r.o[k < 0 ? 0 : k]; return o[1] / o[0]; }
function stepIx(r, id) { return r.steps.indexOf(id); }
function passed(r, id) { var k = stepIx(r, id); return k >= 0 && (k < S.si || (S.closed && k <= S.si)); }
function viewOf(r, id) { return isPick(id) ? r.steps[stepIx(r, id) - 1] : id; }
function ratesKnown(r) { return stepIx(r, "rate") >= 0 ? passed(r, "rate") : stepIx(r, "split") >= 0 ? passed(r, "split") : true; }
function descOf(r, i) { return r.o[i][0] + " " + nm(r, true) + " · ₹" + r.o[i][1]; }
function rateTxt(r, i) { return "₹" + rsOf(r.o[i]) + " / " + nm(r, false); }
function qtyN(r) { return r.mT * lcm(r.o[0][0], r.o[1][0]); }
function totOf(r, i) { return qtyN(r) / r.o[i][0] * r.o[i][1]; }   /* what qtyN items cost in offer i */
function sizeParts(w, i, v) { w.n[i] = clampN(v, 1, MAXP); }

function tape(g, x, y, wd, h, parts, i, o) {   /* one tape bar cut into `parts` EQUAL pieces; o.lit lights piece 1 (o.lab on it), o.pl labels every piece, o.win outlines it */
  o = o || {}; var pw = wd / parts, k;
  el("rect", { x: x, y: y, width: wd, height: h, fill: OP[i] }, g);
  for (k = 1; k < parts; k += 2) el("rect", { x: x + k * pw, y: y, width: pw, height: h, fill: "#fff", "fill-opacity": 0.6 }, g);
  if (o.lit) el("rect", { x: x, y: y, width: pw, height: h, fill: "#FFE27A", stroke: C.starEdge, "stroke-width": 4 }, g);
  for (k = 1; k < parts; k++) el("line", { x1: x + k * pw, x2: x + k * pw, y1: y, y2: y + h, stroke: OC[i], "stroke-width": 4 }, g);
  el("rect", { x: x, y: y, width: wd, height: h, fill: "none", stroke: o.win ? C.good : OC[i], "stroke-width": o.win ? 8 : 4 }, g);
  function put(s, k2) { if (s && measure(s, T.micro) + 10 <= pw) txt(g, s, x + (k2 + 0.5) * pw, y + h / 2 + 11, { size: "micro", anchor: "middle", fill: C.ink }); }
  if (o.pl) for (k = 0; k < parts; k++) put(o.pl, k);
  if (o.lab) put(o.lab, 0);
}
function typeDigit(d) {
  var w = S.w, id = stepId(); sfx.tick();
  if (id === "rate" || id === "qty") { var v = w.vals[w.act]; if (v.length < 4) w.vals[w.act] = v === "0" ? d : v + d; }
  else if (id === "cost") w.cost = w.cost === "0" ? d : (w.cost.length < 5 ? w.cost + d : w.cost);
}
function backspace() { var w = S.w, id = stepId(); sfx.tick(); if (id === "rate" || id === "qty") w.vals[w.act] = w.vals[w.act].slice(0, -1); else w.cost = w.cost.slice(0, -1); }
function nextBox() { var w = S.w; if (stepId() === "rate" || stepId() === "qty") { w.act = 1 - w.act; sfx.tick(); } }
function keypad(g, bw, py, canNext) {
  var x0 = 44, tot = bw - 88, kg = 8, kw = (tot - 11 * kg) / 12, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back", "next"];
  keys.forEach(function (key, n) {
    var x = x0 + n * (kw + kg);
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, backspace, { kind: "ghost" });
    else if (key === "next") mkIconBtn(g, "k:next", "other box", x, py, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 20) + " " + cy + " H" + (cx + 18) + " M" + (cx + 4) + " " + (cy - 15) + " L" + (cx + 20) + " " + cy + " L" + (cx + 4) + " " + (cy + 15), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg);
    }, null, nextBox, { kind: "primary", disabled: !canNext });
    else bbtn(g, "k:" + key, key, x, py, kw, 104, key, function () { typeDigit(key); }, { kind: "ghost", size: "xl" });
  });
}
function setFromX(w, i, x) {
  var n = clampN(Math.round((x - LAY.tx0) / (LAY.tx1 - LAY.tx0) * (MAXP - 1)) + 1, 1, MAXP);
  if (n !== w.n[i]) { w.n[i] = n; sfx.tick(); }
}
function pickKeyText(r, k) {
  var wi = cmp(r), o = wi < 0 ? "" : "AB"[1 - wi];
  if (k === "oA" || k === "oB") return tr("offer", { x: k === "oA" ? "A" : "B" });
  if (k === "oBothO") return tr("oBoth", { x: o });
  return tr(k, { x: winX(r) });
}
function pickAnsKey(r, id) {
  var wi = cmp(r);
  if (id === "pickb") return wi < 0 ? "oEq" : wi === 0 ? "oA" : "oB";
  return id === "pickq" ? "oStay" : "oBoth";
}
function cardRows(r) {
  var a = rsOf(r.o[0]), b = rsOf(r.o[1]), rows = [], k;
  for (k = 0; k < 2; k++) rows.push(tr("wRate", { x: "AB"[k], p: r.o[k][1], q: r.o[k][0], r: k ? b : a, it: nm(r, false) }));
  return rows;
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { n: [1, 1], drag: -1, vals: ["", ""], act: 0, g: -1, unit: 0, seen: [1, 0], cost: "" }; },
  pts: function (id) { return id === "guess" ? [10, 10] : id === "unit" ? [30, 15] : null; },
  task: function (r, id) {
    var O = r.o;
    if (id === "guess") return tr("tGuess");
    if (id === "split") return tr("tSplit", { a: O[0][0], b: O[1][0] });
    if (id === "rate") return tr("tRate", { it: nm(r, false) });
    if (id === "qty") return tr("tQty", { n: qtyN(r), its: nm(r, true) });
    if (id === "unit") return tr("tUnit");
    if (id === "cost") return tr("tCost", { n: r.N, its: nm(r, true) });
    return tr(id === "pickb" ? "pBest" : id === "pickq" ? "pQty" : "pUnit");
  },
  say: function (r, id) {
    return tr(id === "guess" ? "sGuess" : id === "split" ? "sSplit" : id === "rate" ? "sRate" : id === "qty" ? "sQty" : id === "unit" ? "sUnit" : id === "cost" ? "sCost" : "sPick");
  },
  ready: function (r, id, w) {
    if (id === "guess") return w.g >= 0;
    if (id === "split") return w.n[0] > 1 && w.n[1] > 1;
    if (id === "rate") return w.vals[0] !== "" && w.vals[1] !== "";
    if (id === "qty") return w.vals[0] !== "" && w.vals[1] !== "";
    if (id === "unit") return !!(w.seen[0] && w.seen[1]);
    if (id === "cost") return w.cost !== "";
    return true;
  },
  judge: function (r, id, w) {
    var bad = [], i;
    if (id === "split") { for (i = 0; i < 2; i++) if (w.n[i] !== r.o[i][0]) bad.push(i); return bad.length ? { bad: bad } : null; }
    if (id === "rate") { for (i = 0; i < 2; i++) if (+w.vals[i] * r.o[i][0] !== r.o[i][1]) bad.push(i); return bad.length ? { bad: bad } : null; }
    if (id === "qty") { for (i = 0; i < 2; i++) if (+w.vals[i] !== totOf(r, i)) bad.push(i); return bad.length ? { bad: bad } : null; }
    if (id === "cost") return +w.cost === r.N * bestRate(r) ? null : { bad: [0] };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "guess" && w.g < 0) w.g = 0;
    if (id === "split") w.n = [r.o[0][0], r.o[1][0]];
    if (id === "rate") { w.vals = [rsOf(r.o[0]), rsOf(r.o[1])]; w.act = 0; }
    if (id === "qty") { w.vals = [String(totOf(r, 0)), String(totOf(r, 1))]; w.act = 0; }
    if (id === "unit") w.seen = [1, 1];
    if (id === "cost") w.cost = String(r.N * bestRate(r));
  },
  pick: function (r, id) { return { opts: r.ord.map(function (k) { return pickKeyText(r, k); }), ans: pickKeyText(r, pickAnsKey(r, id)) }; },
  truth: function (r) { var k = cmp(r), h = lowHi(r); return k < 0 ? "Equal value: ₹" + h[0] + " each" : "Offer " + "AB"[k] + ": ₹" + h[0] + " < ₹" + h[1]; },
  msg: function (r, id, kind, j) {
    var wi = cmp(r), x = winX(r), lh = lowHi(r), O = r.o, w = S.w, N, k;
    if (id === "guess") return tr("rGuess");
    if (id === "split") {
      if (kind === "right") return tr("rSplit", { it: nm(r, false) });
      if (kind === "ans") return tr("aSplit");
      k = j && j.bad ? j.bad[0] : 0; return tr("xSplit", { x: "AB"[k], q: O[k][0], its: nm(r, true) });
    }
    if (id === "rate") {
      if (kind === "right") return tr(stepIx(r, "guess") < 0 ? "rWin" : w.g === wi ? "rWinHit" : "rWinNo", { x: x, a: lh[0], b: lh[1] });
      if (kind === "ans") return tr("aRate", { a: rsOf(O[0]), b: rsOf(O[1]) });
      k = j && j.bad ? j.bad[0] : 0; return tr("xRate", { x: "AB"[k], p: O[k][1], q: O[k][0] });
    }
    if (id === "qty") {
      if (kind === "right") return tr("rQtyT");
      if (kind === "ans") return tr("aQty", { n: qtyN(r), a: totOf(r, 0), b: totOf(r, 1) });
      k = j && j.bad ? j.bad[0] : 0; return tr("xQty", { x: "AB"[k], n: qtyN(r) });
    }
    if (id === "unit") return kind === "ans" ? tr("aUnit") : tr("rUnit");
    if (id === "cost") {
      if (kind === "right") return tr("rCost", { n: r.N, r: fmt(bestRate(r), 2), c: r.N * bestRate(r) });
      if (kind === "ans") return tr("aCost", { n: r.N, r: fmt(bestRate(r), 2), c: r.N * bestRate(r) });
      return tr("xCost", { n: r.N });
    }
    if (kind === "ans") return tr("aPick");
    if (kind === "miss") return tr(id === "pickb" ? "xPickB" : id === "pickq" ? "xPickQ" : "xPickU");
    if (id === "pickq") return tr("rQty", { n: qtyN(r), a: totOf(r, 0), b: totOf(r, 1), x: x });   /* the conclusion only AFTER the child answers */
    return id === "pickb" ? (wi < 0 ? tr("rPickEq") : tr("rPickB", { x: x })) : tr("rPickU");
  },
  hints: function (r, id) {
    var O = r.o, lh = lowHi(r);
    if (id === "guess") return [tr("hG1"), tr("hG2"), tr("hG3")];
    if (id === "split") return [tr("hS1"), tr("hS2", { a: O[0][0], b: O[1][0] }), tr("hS3", { a: O[0][0], b: O[1][0] })];
    if (id === "rate") return [tr("hR1", { it: nm(r, false) }), tr("hR2"), tr("hR3", { p: O[0][1], q: O[0][0], p2: O[1][1], q2: O[1][0] })];
    if (id === "qty") return [tr("hQ1", { n: qtyN(r), its: nm(r, true) }), tr("hQ2", { it: nm(r, false) }), tr("hQ3", { a: rsOf(O[0]), b: rsOf(O[1]), n: qtyN(r) })];
    if (id === "unit") return [tr("hU1"), tr("hU2"), tr("hU3")];
    if (id === "cost") return [tr("hC1"), tr("hC2"), tr("hC3", { n: r.N })];
    if (id === "pickb") return [tr("hPb1"), tr("hPb2"), tr("hPb3", { a: rsOf(O[0]), b: rsOf(O[1]) })];
    return id === "pickq" ? [tr("hPq1"), tr("hPq2"), tr("hPq3")] : [tr("hPu1"), tr("hPu2"), tr("hPu3", { a: rsOf(O[0]), b: rsOf(O[1]), c: iprOf(O[0]), d: iprOf(O[1]) })];
  },
  working: function (r) {
    var k = cmp(r), lh = lowHi(r), O = r.o, rows = cardRows(r), N;
    rows.push(k < 0 ? tr("wEq") : tr("wWin", { x: winX(r), a: lh[0], b: lh[1] }));
    if (stepIx(r, "qty") >= 0) { N = qtyN(r); rows.push(tr("wQty", { n: N, its: nm(r, true), a: N / O[0][0] * O[0][1], b: N / O[1][0] * O[1][1] })); }
    if (stepIx(r, "unit") >= 0) rows.push(tr("wUnit", { a: iprOf(O[0]), b: iprOf(O[1]), its: nm(r, true) }));
    if (stepIx(r, "cost") >= 0) rows.push(tr("wCost", { n: r.N, r: fmt(bestRate(r), 2), c: r.N * bestRate(r) }));
    return rows;
  },
  snap: function (r, w, id) { return { partsA: w.n[0], partsB: w.n[1], typedA: w.vals[0], typedB: w.vals[1], unit: w.unit ? "items per rupee" : "cost per item", guess: w.g < 0 ? "" : "AB"[w.g], typedCost: w.cost }; },
  solve: function (r, id, w) { if (id === "guess") w.g = 0; else this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    if (id === "split") w.n = r.o.map(function (o) { return o[0] >= MAXP ? o[0] - 1 : o[0] + 1; });
    if (id === "rate") w.vals = ["1", "2"];
    if (id === "cost") w.cost = "1";
  },
  secrets: function (r, id) {   /* not on screen before this step's Check: the verdict, the typed answers */
    var O = r.o, o = ["✓ " + tr("better")];
    if (cmp(r) < 0) o.push(tr("equalV"));
    if (id === "rate") o.push("₹" + rsOf(O[0]), "₹" + rsOf(O[1]));
    if (id === "qty") o.push("₹" + totOf(r, 0), "₹" + totOf(r, 1));
    if (id === "cost") o.push("₹" + r.N * bestRate(r));
    return o;
  },
  selfcheck: function () {   /* every stored answer re-derived by plain division */
    var bad = [];
    RR.forEach(function (r, n) {
      var a = r.o[0][1] / r.o[0][0], b = r.o[1][1] / r.o[1][0], k = a < b ? 0 : a > b ? 1 : -1, t = "r" + (n + 1) + " ";
      if (k !== cmp(r)) bad.push(t + "winner");
      if (r.N && r.N * Math.min(a, b) !== Math.round(r.N * Math.min(a, b))) bad.push(t + "cost not whole");
      if (stepIx(r, "qty") >= 0) { var q = qtyN(r); if (q % r.o[0][0] || q % r.o[1][0] || totOf(r, 0) !== q * a || totOf(r, 1) !== q * b || k < 0) bad.push(t + "totals"); }
      if (stepIx(r, "rate") >= 0) [a, b].forEach(function (v) { if (v !== Math.round(v)) bad.push(t + "rate needs a decimal point"); });
      r.steps.filter(isPick).forEach(function (id) { var p = ENG.pick(r, id); if (p.opts.filter(function (x) { return x === p.ans; }).length !== 1) bad.push(t + id + " options"); });
    });
    return bad;
  },
  introArt: function (g, x, y, w, h) { var i; for (i = 0; i < 2; i++) tape(g, x + 60, y + 70 + i * 120, 300 + i * 80, 70, 5 + i * 3, i, { lit: true }); },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), i;
    if (id !== "split" || !LAY.ok) return;
    if (kind === "down") {
      i = name === "t0" ? 0 : name === "t1" ? 1 : -1;
      if (i < 0) for (var k = 0; k < 2; k++) if (Math.abs(y - LAY.ty[k]) < 56 && x > LAY.tx0 - 60 && x < LAY.tx1 + 60) i = k;
      if (i >= 0) { w.drag = i; setFromX(w, i, x); }
    } else if (kind === "move") { if (w.drag >= 0) setFromX(w, w.drag, x); }
    else w.drag = -1;
  },
  geo: function () { return { tx0: LAY.tx0, tx1: LAY.tx1, ty: LAY.ty, n: S.w.n, M: MAXP, thumbs: [0, 1].map(function (i) { return [LAY.tx0 + (S.w.n[i] - 1) / (MAXP - 1) * (LAY.tx1 - LAY.tx0), LAY.ty[i]]; }) }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), view = viewOf(r, id), O = r.o, i, k;
    var colW = pk ? 300 : 360, colX = bw - 44 - colW, x0 = 124, Wf = colX - 24 - x0, qmax = Math.max(O[0][0], O[1][0]), u = Wf / qmax;
    var hasCtrl = !pk && (view === "guess" || view === "rate" || view === "qty" || view === "unit" || view === "cost");
    var top = 46, ctrlY = bh - 40 - 104, areaBot = hasCtrl ? ctrlY - 14 : bh - 40, rh = (areaBot - top) / 2, barH = 60;
    var thumbs = view === "split" && !pk, winShow = S.closed && ratesKnown(r), wi = cmp(r), N = r.mT ? qtyN(r) : 0;   /* the winner is marked only after the round's last answer */
    var splitDone = stepIx(r, "split") < 0 || passed(r, "split"), rateDone = passed(r, "rate"), qtyDone = passed(r, "qty");
    var fig = grp(g, { "data-fig": "1" });
    LAY = { x0: x0, tx0: x0, tx1: x0 + Wf, ty: [0, 0], u: u, ok: thumbs };
    function lab(j) {
      if (view === "unit" && w.unit === 1) return iprOf(O[j]);
      if (view === "rate" && !rateDone) return "?";
      if (view === "split" && !splitDone) return "";
      return "₹" + rsOf(O[j]);
    }
    for (i = 0; i < 2; i++) {
      var ry = top + i * rh, off = thumbs ? 0 : Math.max(0, (rh - 44 - barH) / 2 - 4), yB = ry + 44 + off, cy = yB + barH / 2, win = winShow && (wi === i), parts, wd, lit = false, labS = "", pl = "";
      if (view === "qty" && qtyDone) { wd = Wf; parts = N / O[i][0]; pl = "₹" + O[i][1]; }
      else { wd = O[i][0] * u; parts = view === "guess" ? 1 : (thumbs && !splitDone) ? w.n[i] : O[i][0]; lit = view !== "guess" && view !== "qty" && splitDone && parts === O[i][0]; if (lit) labS = lab(i); }
      var dsc = view === "cost" ? descOf(r, i) + " · " + rateTxt(r, i) : view === "qty" && qtyDone ? tr("costOf", { n: N, its: nm(r, true) }) + " (" + parts + " × ₹" + O[i][1] + ")" : descOf(r, i);
      el("circle", { cx: 72, cy: cy, r: 30, fill: OC[i] }, fig);
      txt(fig, "AB"[i], 72, cy + 14, { size: "prompt", anchor: "middle", fill: "#fff" });
      txt(fig, dsc, x0, ry + 30 + off, { size: "label", fill: C.ink, maxw: colX - x0 - 10 });
      if (winShow && wi === i) txt(g, "✓ " + tr("better"), colX + colW, ry + 30 + off, { size: "micro", anchor: "end", fill: C.goodDark });
      else if (winShow && wi < 0) txt(g, tr("equalV"), colX + colW, ry + 30 + off, { size: "micro", anchor: "end", fill: C.goodDark });
      tape(fig, x0, yB, wd, barH, parts, i, { lit: lit, lab: labS, pl: pl, win: win || (winShow && wi < 0) });
      /* the right column */
      var cpy = cy - 28, ptxt = null, pst = { fill: C.warmPale, stroke: C.warm, ink: C.warmDark };
      if (winShow && (wi === i || wi < 0)) pst = { fill: C.goodPale, stroke: C.good, ink: C.goodDark };
      if (thumbs) { ptxt = tr("parts", { n: w.n[i] }); pst = {}; }
      else if (view === "qty") ptxt = qtyDone ? parts + " × ₹" + O[i][1] + " = ₹" + parts * O[i][1] : null;
      else if (view === "unit") ptxt = w.unit === 1 ? iprOf(O[i]) + " " + nm(r, false) + " / ₹" : rateTxt(r, i);
      else if (view === "split" || (view === "rate" && rateDone)) ptxt = rateTxt(r, i);
      if ((view === "rate" && !rateDone) || (view === "qty" && !qtyDone)) {   /* the typed boxes (the child's own values) */
        var sel = !S.closed && w.act === i, v = w.vals[i], bx = colX, bb = bbtn(g, "box" + i, (view === "qty" ? "total box " : "rate box ") + "AB"[i], bx, cy - 38, colW, 76, null,
          (function (q) { return function () { w.act = q; sfx.tick(); }; })(i), { kind: "ghost", selected: sel, dim: false, r: 20, disabled: S.closed });   /* q, not the loop's i: a tap read i after the loop (= 2) and the next digit threw on w.vals[2].length */
        bb.setAttribute("data-own", "1");
        txt(bb, "₹" + v, bx + 24, cy + 14, { size: "prompt", fill: C.ink });
        if (sel) el("rect", { x: bx + 30 + measure("₹" + v, T.prompt), y: cy - 22, width: 4, height: 44, rx: 2, fill: C.accent }, bb);
        txt(bb, view === "qty" ? N + " " + nm(r, true) : "/ " + nm(r, false), bx + colW - 20, cy + 11, { size: "micro", anchor: "end", weight: REG, fill: C.inkSoft, maxw: 150 });
      } else if (ptxt) pill2(g, colX, cpy, colW, 56, ptxt, { fill: pst.fill, stroke: pst.stroke, ink: pst.ink, size: "label" });
      LAY.ty[i] = yB + barH + 14 + 34;
    }
    if (view === "cost") {   /* one answer card in the right column, spanning both rows */
      var ay = top + 6, ah = rh * 2 - 12, abx = colX + 20, aby = ay + ah / 2 - 4, cv = w.cost;
      el("rect", { x: colX, y: ay, width: colW, height: ah, rx: 26, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
      txt(g, tr("costOf", { n: r.N, its: nm(r, true) }), colX + colW / 2, ay + 50, { size: "label", anchor: "middle", fill: C.ink, maxw: colW - 30 });
      el("rect", { x: abx, y: aby, width: colW - 40, height: 76, rx: 20, fill: "url(#gPale)", stroke: C.accent, "stroke-width": 3 }, g);
      txt(g, "₹" + cv, abx + 24, aby + 52, { size: "prompt", fill: C.ink });
      if (!S.closed) el("rect", { x: abx + 30 + measure("₹" + cv, T.prompt), y: aby + 16, width: 4, height: 44, rx: 2, fill: C.accent }, g);
    }
    /* controls */
    if (hasCtrl && !S.closed) {
      if (view === "guess") for (k = 0; k < 2; k++) bbtn(g, "guess" + k, "guess " + "AB"[k], (bw - 1144) / 2 + k * 584, ctrlY, 560, 104, tr("offer", { x: "AB"[k] }), (function (q) { return function () { w.g = q; sfx.tick(); say(tr("mGuess", { x: "AB"[q] }), "info"); }; })(k), { kind: "ghost", selected: w.g === k, dim: false, size: "prompt" });
      if (view === "rate" || view === "qty" || view === "cost") keypad(g, bw, ctrlY, view !== "cost");
      if (view === "unit") for (k = 0; k < 2; k++) bbtn(g, "unit" + k, k ? "items per rupee" : "cost per item", 44 + k * ((bw - 88 - 24) / 2 + 24), ctrlY, (bw - 88 - 24) / 2, 104,
        k ? tr("unitItems", { its: nm(r, true) }) : tr("unitCost", { it: nm(r, false) }), (function (q) { return function () { w.unit = q; w.seen[q] = 1; sfx.tick(); }; })(k), { kind: "ghost", selected: w.unit === k, dim: false, size: "prompt" });
    }
    /* the thumbs go LAST so nothing drawn later can sit on top of a handle */
    if (thumbs) for (i = 0; i < 2; i++) {
      var ty = LAY.ty[i];
      el("line", { x1: LAY.tx0, y1: ty, x2: LAY.tx1, y2: ty, stroke: C.hair, "stroke-width": 10, "stroke-linecap": "round" }, g);
      for (k = 0; k < MAXP; k++) el("circle", { cx: LAY.tx0 + k / (MAXP - 1) * (LAY.tx1 - LAY.tx0), cy: ty, r: 5, fill: "#B8C4D4" }, g);
      var tx = LAY.tx0 + (w.n[i] - 1) / (MAXP - 1) * (LAY.tx1 - LAY.tx0), th = grp(g, { "data-drag": "t" + i });
      el("circle", { cx: tx, cy: ty, r: 52, fill: "transparent" }, th);
      el("circle", { cx: tx, cy: ty, r: 36, fill: OC[i], stroke: "#fff", "stroke-width": 5 }, th);
      txt(th, String(w.n[i]), tx, ty + 12, { size: "prompt", anchor: "middle", fill: "#fff" });
    }
  },
  pillKeys: { sGuess: 0, sSplit: 0, sRate: 0, sQty: 0, sUnit: 0, sCost: 0, sPick: 0, mGuess: { x: "B" }, rGuess: 0, rSplit: { it: "soap" }, rWin: { x: "B", a: 11, b: 12 }, rWinHit: { x: "B", a: 11, b: 12 }, rWinNo: { x: "B", a: 11, b: 12 },
    rQty: { n: 40, a: 480, b: 440, x: "B" }, rQtyT: 0, rUnit: 0, rCost: { n: 84, r: 14, c: 1176 }, rPickB: { x: "B" }, rPickEq: 0, rPickU: 0, xSplit: { x: "B", q: 12, its: "items" },
    xRate: { x: "B", p: 168, q: 12 }, xQty: { x: "B", n: 40 }, xCost: { n: 84 }, xPickB: 0, xPickQ: 0, xPickU: 0, aSplit: 0, aRate: { a: 15, b: 14 }, aQty: { n: 40, a: 480, b: 440 }, aUnit: 0, aCost: { n: 84, r: 14, c: 1176 }, aPick: 0,
    hG1: 0, hG2: 0, hG3: 0, hS1: 0, hS2: { a: 7, b: 12 }, hS3: { a: 7, b: 12 }, hR1: { it: "soap" }, hR2: 0, hR3: { p: 105, q: 7, p2: 168, q2: 12 }, hQ1: { n: 40, its: "pens" }, hQ2: { it: "soap" }, hQ3: { a: 12, b: 11, n: 40 },
    hU1: 0, hU2: 0, hU3: 0, hC1: 0, hC2: 0, hC3: { n: 84 }, hPb1: 0, hPb2: 0, hPb3: { a: 22.5, b: 22 }, hPq1: 0, hPq2: 0, hPq3: 0, hPu1: 0, hPu2: 0, hPu3: { a: 20, b: 23, c: "1/20", d: "1/23" } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "unit_rate_finder" });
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
