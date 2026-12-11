// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch7_viral_newtools/cbse_eng_maths6_ch7_M1.S7.T7.C28.2D1_folding_strip_builder.html ("Folding Strip Builder", M1.S7.T7.C28.2D1).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S7.T7.C28.2D1';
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
  .np-fade{animation:npFade .4s ease-out 1 both}
  @keyframes npFade{0%{opacity:0}100%{opacity:1}}
  .np-fadeout{animation:npFadeOut .45s ease-in 1 both}
  @keyframes npFadeOut{0%{opacity:1}100%{opacity:0}}
  .np-slide{animation:npSlide .5s cubic-bezier(.3,1.1,.5,1) 1 both}
  @keyframes npSlide{from{transform:translate(var(--fx),var(--fy))}to{transform:translate(var(--tx),var(--ty))}}
  .np-draw{animation:npDraw .62s linear 1 both}
  @keyframes npDraw{0%{stroke-dashoffset:var(--L);opacity:1}52%{stroke-dashoffset:0;opacity:1}100%{stroke-dashoffset:0;opacity:0}}
  .np-crease{animation:npCrease .38s ease-out 1 both}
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
  @media (prefers-reduced-motion:reduce){.np-shake,.np-pop,.np-lay,.np-drop,.np-fade,.np-fadeout,.np-slide,.np-crease,.np-glow,.np-cardin{animation:none}.np-ring,.np-spark,.np-confetti,.np-draw{display:none}.np-halo{animation:none;opacity:.7}}
`;

type Lang = 'en' | 'hi' | 'gu';
const normLang = (l: any): Lang => (l === 'hi' || l === 'gu' ? l : 'en');

// the HTML's markup minus #lang; no children are ever rendered into #scene / #ui by React (the engine draws them),
// and the memo keeps React from ever reconciling them
const Stage = React.memo(function Stage() {
  return (
    <div id="vroot">
      <div id="wrap">
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Folding Strip Builder board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Folding Strip Builder"></svg>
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
/* Folding Strip Builder · M1.S7.T7.C28.2D1 (plan cbse_eng_maths6_ch7_v21) · CBSE Class 6 NCERT Ganita Prakash ch 7 Fractions.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (paper, roti, hero) are Gemini images embedded as WebP; the board's lines, labels and controls are drawn.
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero": "data:image/webp;base64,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", "pap_n": "data:image/webp;base64,UklGRngUAABXRUJQVlA4IGwUAABQQgCdASpYAsgAPp1KnkylpCKiIzILOLATiWli1KvZj2D//08/qn//l6f+XrxFX//CMs/hfdPzpHygf/9/av3Uj5ZV88Y2tOJH7/xH3jVlNDBmauEehX3wv6bI+zxHQ/evdz5I/QOhzX1vfoBm+SnJTkpye/LlceYxA2Tl78UWLfPFAf1YYRKUsExAx8PuYWv8Oz8KRJupSDJaFtqYkvsyE90pmjmbh4Px30fQgEePAbHehs8PKHEoE8e5TjmiJ2Yk2P8N7lL1INnzSBUoJR+h/PJwB6H2a1NUY0m7Jh+B9W1r/ybiiQshBDjgRLY+B+eQZfT8uhgcueE3yaXmG1t4c5om70BBVasX6iKhv/tBHz9BRB/drqWXaBkDZNGLgUhYO9DEJ80XFzCfiRXhqYrVn+jjPXwtEBjXoeItkk+t+aJYtzkC7LFeaPF2VBk3XQ9+Id3DGQ7XbQvPqnShF3c86fthrIbheBpJHMDKUchkm02S+SbTlRA3ZdaxTxKblxsZZCuNp1EqizBYNIQWU0fQpdokGy5c7kAdR8PwPjWQz+5JtSzG/y0nxs1SBU4DREFdTBdQUbPMXnMb3w89mHDSMnT/1aml3pBw9IWGcHQxblj/Nioeqcdy3G1DULRRSo5FgHHCSKeo+oKRlQLa+cvNEQKPDOtxcv8R5LazuQhK8IfuaTp5mCLU/0TUi4ScP1EAlvYC/CT7jumNQAD+72AAAFTZFiBvNDmc0rs74Y+w4mWHdesnnRrhCKQMHEZKw5E1HMuxTmLRP7OY3JtQ/A3mCKUUSQDmucmPybYwd7+rK+Sj12WBxFNqaOfAQHfUi44BxjaLOH4v1BM/V8PJxydlm+4KZcvKDbsT2t3HygmIQFFP57nCtBUDmHubtqTGkTRyPPJBNVlHdfFMIiNGmt9bqzm7rv0vVN6bEjBL7wdyO+lvTMqkAeUWKvbvNcHKlCzpHd8cieMA0MPfFVirdlih9rt0SJ8DUaImXElOCXi374/4xLB4+8cmN5XVvjkyvBMkK8BDWz6uIuXzwzpes1VyzOkQ65RLQFjW6smwXEmUi4ArB7hn54UFcsYlCZoOzF/orwZPVj/XyKLyJ9ZVdDgvkF27iobPAcbS4l9YbqLyb75YvEYOezPuugJjvRXPC3hMrfGz9Qgy9x+TXzv9XNzFtKk8jBPZ1OdZnVbyAhfJbBMr+5tkh7HXuhYV50BdEwYBpz5FqhtJoSPMx91D1/7KxWhGnSpoQL7qp+rH4/DSNBWY+9mfmkgFGmEbH9/nAB6nAAgl7Vqaj6jbYWEfns2WRqLtGjR5Mbsj5N8zrh/OTYheG/SI1yoo4O2nw43lELEuvaK+gJZRE8MGJs7am8hG3b0PKBlepOCzjSk0iIIMxb10SBknDBTxgRElxrynDLJ65QJox+I0SBD2FolditgxTKYIA0JE2yqBA/xi7vy1QYfMI7h/swkil+gn6W9xjRdZn4KgCnwRcWxlT/4oDzO51Qhzg+YoQ3CW3vXh4du9PWiv/ntnwcOlrHFV022j0O/PFahjGt9vpgXSgUyL0W+daszTH7KzfgsWNT5kMY1FSOuT51qf9/0iQzrJ/bTxCwPOZBPMaB3qf9j0Nxj/WLgy5HDamnKsYqW5dyz9UE0Wz7Jgh+zIEbvIYVuVjLLEfRK+pFWrjcDWWesy9k/bQEc9BPQaMJcDQYC91syqb3Vp8qX5xLJMPmCm240Jq0UeXkhUOrFA8BrXmlDmKB9UA4aWLe+f7WRjZXQJDl+aogG9LBBrUCgoa9z8CVeoXVpdo6fbF3xQdDGHwHFDR2Z/CkC9cepurSgvknCAmcTgFN6Q0fZd8qH16LneXmp51KilPkVLIaFm1BgMX+wNZ2kuqlPe8K9EhfuZpH2mwJzv6DfdB8Jbdy9vmkE4jjGFZKBQoUJ86K3ULhKFTO5bXu1ZA8hYQALzUJ3j9ZV3T3zKF1fnw0UDaM0rR35SS0/p1GNIluA2zgkM1ccyhds9gtDITJnbCXSpbRvWV+v8lwkDFAkmh1MKiD+gMkKhbb0nYmZn/TOTPoonN97q5waTqP+DiBFwtZef9Lyob1vpC69XDcHhUxuNSdnbSLGQnQHT7nWbwmh86nB/zK2cVveHe6S0VljL246vXkbOX/kIzdXQjLH+4Erm2Sr5V0oOaaAOIQvqVyGQ64qU87jYll98eKrsJVNfVdR4jSAN7zJIu58SP130rYxpC/XXfr9PkwiTaAEAm0AsHQ8rWmS8eAuRFTtVTKHniNkT6NolxeLvPiffZUCc9AP1aRZ5Z5eQSQoTSHDDN8s7KnEODhTVfKoKWDpR+3pZ0Wj4V9pcS7+ZMUXI8+vY/AU7m6jneUVxdTAhKHZE9z7IAIgU1LKUC2klQ4D1teX97lH94ivvUwBoiwCC6HHbJApEeQsn4veDak6gqoJ7B4CvEX/pJz/bRqUrihbDhV81pYdzgRPeKAe+8Fao+uu+oDKpPqtykE1t0YgVx4wr4gW4Z0td9CC/9X18eVzcziagPBMKjtOQAC4AOZpPZxwL4Les/RlarGJBNK/GiDCf4mY0zi1bouRQ2do7UkPWDZGy1XWkpK5+/UQysboasU2lFGsE0WBebnM/DC38cRxg9oDeW0rfKKnhpQfGOBTGBCJyRl9dyb7ZkZCCV47LDWOxHt/0eCiSXbNs+DjEhtww79aLmL/8q3NNLne2oWA5F4yMBun4vOa3WCebn8rEy+D5tTHVIrAM4c3x6hr6mFbPOI7PAosykt0Zm8puUxtCGFg9apXdeLqUxx5e/JH0NdcJWGE5HaI3/5cozJq5pXfM978tcK7xPFegOjUB0REbspcOKR7zF+06/W/qKV6c2Wftqk23iRk/7ctlrGs4itO2Dm4cAFK4b7VdgOX1bkPUpkwGEbBCsl2YcpVX3unHmtDzg/2W8IOFPyaig8N/JSO1IAxfTCm8ldKgw/cvn39F+ECN5y3owiYqetB6XBh+u/ZfCPj8ElZDDazjjtWA33m+nyEoSAKqOxb5q/lSRji4JRIv83N/rqvDjsXrDdYn5GIZdSv1ITE8PhTWmdHePJ3JCQsUvW19uP17PoU5TZWW4c1Bcy6koWfmKTnU/1iHxmgnXFcichygjFaWf9ItiqxhssllShpJBjO+h4qYh8uyg5gS5emsSp01A5PEQ2E5ypP2FiPab/EU0vp2BOrJA2TZrTNfN2uKudBobcS+7DZEl0jtzh+u+xJAoVpYYbHzUWJPsjvd/TDKSr24TyoeIoEQpb5r9Z42wYX2qSSwdgF3YzgID2QubdOybEyL+vS+lb5I3Urw0zhLwC3rNOas4P+VjUgq6E6llZPQlKfj7CCDjafeEPgTMh4bctl0Qp7W7H0iJi5vTHqBKpEwuHr6p8IJdiCSt9ioIb7PTDK1oMd0nnpcnhAm2sl55nWDGHJkiOgsdDMS76Hzn1TuJwBbaF0u7mJRRLU8uEB+xwbPMwLm3qsLFL33fYfPTs99VPPsflBomVm+J05ZZn6Y+xA0nAOZdSXSo7bAoHusdmrVfQPGfP6Jjwxn0apL4G1SYTP6BQzclZXL/StV5xoKVbitz3oaV5DBbjIRTGafX4ez+xQNMQtNuegJcSRTVK6vsMcFGiUwMaWdaKKSvSplACo7mtyQpVzNm6FsqHlvFLD5GSuUQovSPCcFblcA/Hx9Ygp6e5Geiuk5+8pCkaNXuSBKtUxCaAcI/5wDjX4qDhu393V8jF2tCiWPqpmo1rzxKX2Z3b6aZNINuBFc22rKEBHqfskszXGlMiKBnAPoGgXMWKk+pwXYEaCdkxzbLtPhBRER5IihZkdh6HmoJcSxp4dKvkpUvYGYX9Gma2lX/pZyWYnQezl9+t18vj3a4SfWrtlv9sK8RpOnsFJDH+nuZETI0ziYAt6puwiyiQZfeKPlzWyZTozdOD/Lulhm43ETMgtpvhC8KdXskaFz08VNMYG1FIryZMgQLPcHDcMb+K8TXSX5ZHxQ2IZH7wALEot1SL2Hzj7jgabGqQ1y0GOJq9+JnCUWq3YmiDqmTsLVYOSJ7aVhzab+Ujpyq/0EvVshIRm8kbCgnQsWqXHLCkIEBz4D1FpTGtZJ752ueeuicuaAZ8xsvAyHvNK7znp1WAdY+rTsoE44HFq8fOmEQf+OCfL/ws3uqK8uWTfOE7KVB74X2yGL+OmuL7XwEaEicBDVTh9nFgoZDfNZal9qkNU85wmkNpuQ2FlGUOBS+3TxYgKUziqde3BumFnr0QFrBsA64PQKWJV40ZtmQpXjN752tDkDil08Q8AwcqgU96a+gwMZ7svYRN61KppMJ54DBmjKAS/P5i0eKqQsI4EPOofiYghUn9qHP4Ybw+6d/wrz6EY9g2IpsgatKSBAxcTM2EDspPc4b6gInpJFmv+lYWwxn2DDLV9AEd93IlwxFnhOSN6KrplA9CL2SZ7YFD8dusKBZEWejihsIPk1wctr2uXeix564ewdNFJOlfToz/eBtwSi3eZYLDTv1FYczOoKeJEjxYg5JtqCV+YJD/aRqL81n0XbWXCMe0rBvKgqQZyf6iGgZav3Rrr9Tu3zSDudMN8YBscyj02D05lL9ENFZqye5yWgXy0MJV1zKF0zcEP5y7ck5gbYkqzE4f+eGwbdaLgD+QGlDDu9aE+LsrgV1EDq7jba5rTJaVHWFDrRTZuzv1yShqAW6I6zUYdqPVA3Ohlzth2a2oFwLMJygptTYaWB9ocawfUBypOr3+nyGaI0NwQf4D5Ifwefqdi4HRPFGu6SNYg7BKoTTSOTHH8i6aOMdxkHe1EA30uVciMCokFX2oUGJ1C4lCE0JJLzHI2XyyU1AHJgq1FqYkKPBLY7O2B2Nk3w95tReVYhZHSf7IUIdqrXUI1DubjDHvWweuwwc4odGwk0pLzqXn2LdHwIaEuZqzoIfpPQLi9F+pHToUXQGPdqe0XSpCnm0hl2s4YXwMOygbY9eF5CsZZwH73jrnnzUw9HhY26qY0FrAyl6itaJ6Vx8JGOs91PMmS7A9S1gRYjT3lrEciIL6aRYC9DzojymXDy/qISUNnJMfDBPhXm+zYrL8Pci4NI3VY2tHLDNKdtdObdoMuM7dPTWV3+Cr6168KpbfVM+klFQSpCeCXmH8sNSaiRuG7Q0jL9ymyb+zU3i2i852+mRWdd0EqEvMtJkie7ImREyZMYDPjV39XI/RI3UH7xonrBE6XOW5Fp5dXJsgmRpn2cuH35s/8yJtqGrxJRLr2aeqnV4QEHhwVDvW3AkhYdGcRKkKA9xQtwjDcS9cT/yxyOA1DoEtrOhVzeWWZ0MLSU3kOSJjBSCnJsgVa771HpayCTBRVwsqWtaPS/540nupcRXw7+ZSf6oGIQABCOJTlSg0NtlUfZp524OvC8TQKbVJnRwFA6U7hw+mjltJRjmLbDLm9r1KqWnRX8V9X2A8RYjyZnrsem1urKnzcmR2iakZ5zal1rXecD0NmXCjnVmB/AAtDlH1tPXugci5d+3sj9cynuRuJuvBXFe5Mb/eiH7L0IgnJzKuTACx67WsDGRSRn3dXsw+vlwJpf6A8r5D9iAQbWqQpchIvwe1H5zSfiY14XZAVBlyBuojPaEHU+hqBvL2Ji9VX/TvvSW6laac71NFhC4lS6tIs4B4UeqEefJ3yd1kCikadB+ct6mluRbVbc0pvmCrPr8gcIwo91eE79+u9OF9+SnETiAfmQRxoNkPodU8dd45sf0xQ559Azy2mmcMFpK+63CBE1pxk4GUIgDdf0/4Sei8xEF9utuOw8gbk2Ce97lqoEBjWm5AB5yYo9MMLY7WOLsw5vJ+4cKFSQq8RStk5e/J+v1TQiyO96u0iKU9V4qjWkj3bw+lnE0dhacv2d5ByydH/6tciaQTw9kcLZm8tDruWxlasDGOUrrtd3UePm5A7eyPptaUuPr7ye+IR1AhZGWn8vUDUVLC8OlHPGOuE0IINkbi8yRD2KP73i4lHPuIxgi1ClXUM3sBvdV8+bIqJIByb2eCPrtGRPFN4TNpEaAFRdOGQ8VFaQS/VGtRr51KbjRLkr/AK4nv4l28cxoAy0IG4SbE8HWa/uYlhkE9u8FOCQCsbLsMlwWG2ULMUWx6crJyaPeBgAyT9wEQ4JWVCFgbJaPuE2zQrs0fHquLg4Ka6Qgi0Rad3fGDXOIWjMpBJ675zu4nW4d1a9sGyPYoz09A1QSKJWxZoOVs/NZ7fo7swVOI3MzRaGng/XOe3ln/BTV9TxmPsulZyu/gEt9aDJTijbGVUyaaci7B3QOrO6YUgWpqHIeYs9HKLlEK4zLLM5dY1mTyOQr4TJjNt4TGTaXbDw+l83w1sp7VVrX+DR6FZrkTNKmsvpUHDPiXrzzGJ5ZnD9iyXMgbn8KKRpY5d4h2iZ456AThaoburMX7PWPdfu+ytGfWAfFNxK6O+EeseVtjdyfePKIqRaYErRLKIEJYyfn0zOHIpRvvNwhe8rSIkxP/o0E/lBX46q6xcSPlT99Gn5OmKxeBAtK0PzKwRGvPCF40qDDwkXxKBaMJqr3WnkAunScYN77SELw1w+2h4ZM4EpLlZnBxa9OemLh7CELlib1r4N0nJPaY1xMFPqTcrhqWu8esPQZp+m4I0WbwFX8MrRkRPBPTLq1zF0v+sX5BbAGH+cIIin9PG1O7QJwE6qoNfB4YacCtPs5GSf2s75AA5XDNEKNo495T+9i27+t9gtJSQ0VltxOpW6tp1aZJaDhSJe2WcAog0yHtuXUuKrFnCvbVLQiR2ZpPCjs1hEexT8nHwIjNv9/TeCZfzu1fl+VvpIQSzFOCzg7NLzCSjYqRGjNGon/V5eFoQvZG9Ub5dZqGzmOTxWzgTSSRXYzAa8A9cFSnEF9JBP7vbiV9IC4UqXXsOTbnXHLj5IUQr1G42bAbuchrXLkwsLcgamN1fIEvrnAiEKzxWlnLspHQF4/65uroKG7SE7CuMYQPj0MU9BmgAAAA==", "pap_a": "data:image/webp;base64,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"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M1.S7.T7.C28.2D1", DONE_ID = TOOL_ID + ".DONE";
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
function fracText(parent, s, cx, cy, size, fill) {   /* renders text containing fractions "a/b" with stacked fractions */
  var parts = s.split(/(\d+\/\d+)/).filter(Boolean);
  var fs = Math.round(size * 0.85);
  var items = parts.map(function (p) {
    var isF = /^\d+\/\d+$/.test(p);
    var w = isF ? (Math.max(measure(p.split("/")[0], fs), measure(p.split("/")[1], fs)) + 18) : measure(p, size, BOLD);
    return { text: p, isFrac: isF, w: w };
  });
  var totalW = items.reduce(function (sum, it) { return sum + it.w; }, 0);
  var curX = cx - totalW / 2;
  items.forEach(function (it) {
    if (it.isFrac) {
      frac(parent, it.text, curX + it.w / 2, cy - size * 0.35, fs, fill);
    } else {
      var t = el("text", { x: curX, y: cy, "font-size": size, "font-weight": BOLD, "text-anchor": "start", fill: fill, "font-family": FONT }, parent);
      t.textContent = it.text;
    }
    curX += it.w;
  });
}
function gcd(a, b) { a = Math.abs(a); b = Math.abs(b); while (b) { var t = a % b; a = b; b = t; } return a; }
function lcm(a, b) { return a / gcd(a, b) * b; }

/* ------------------------------------------------------------ defs, overlay ---- */
var defs = el("defs", null, ui), main = el("g", null, ui);
var overlay = el("g", { "pointer-events": "none" }, ui);
(function () {
  function lg(id, a, b) { var g = el("linearGradient", { id: id, x1: 0, y1: 0, x2: 0, y2: 1 }, defs); el("stop", { offset: 0, "stop-color": a }, g); el("stop", { offset: 1, "stop-color": b }, g); }
  function lgX(id, a, b) { var g = el("linearGradient", { id: id, x1: 0, y1: 0, x2: 1, y2: 0 }, defs); el("stop", { offset: 0, "stop-color": a }, g); el("stop", { offset: 1, "stop-color": b }, g); }
  lg("gAccent", C.accentLight, C.accent); lg("gSurface", "#fff", "#F8FAFD"); lg("gPale", "#fff", C.accentPale); lg("gStar", "#FFE27A", C.star);
  lgX("gFoldShade", "rgba(90,58,18,0.24)", "rgba(90,58,18,0.02)");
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
  if (S.screen !== "walk" || S.closed) return;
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
  var pitch = 66, x1 = 1560, nav = grp(g, { "data-nav": "1" });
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
  var lh = T[lay.size] * 1.25, ty = 108 + th / 2 - (lay.lines.length - 1) * lh / 2 + T[lay.size] * 0.35;
  lay.lines.forEach(function (ln, i) { txt(g, ln, 92, ty + i * lh, { size: lay.size, fill: C.ink }); });
  if (hasBtn) button(g, "core:check", "Check", 1536 - 24 - 220, 108 + th / 2 - 32, 220, 64, tr("check"), check, { kind: "primary", size: "prompt", disabled: !ready() });
  var wy = 108 + th + 12, hh = 816 - wy, pk = isPick(id), bw = pk ? 1050 : 1472, bh = hh - 28;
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
var SAVE_KEY = "ch7:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
  reset: function () { R.finishedFired = false; restartSession(); }, setLang: setLang, setParam: function (n, v) { if (n === "muted") R.sound = !v; }
};
__wl("message", function (e) {
  var d = e.data; if (!d || d.type !== "command") return; var result;
  try { var fn = api[d.method] || (ENG.cmds && ENG.cmds[d.method]); if (typeof fn === "function") result = fn.apply(null, d.args || []); } catch (x) {}
  post({ type: "response", id: d.id, result: result });
});
window.__tool = api;

/* ---------------------------------------------------------------- Folding Strip Builder: words */
Object.assign(STR, {
  title: ["Folding Strip Builder", "पट्टी मोड़ो और भाग बनाओ", "પટ્ટી વાળો અને ભાગ બનાવો"],
  blurb: ["Fold the paper strip into equal parts and name each one!", "कागज़ की पट्टी को बराबर भागों में मोड़ो और हर भाग का नाम बताओ!", "કાગળની પટ્ટીને સરખા ભાગમાં વાળો અને દરેક ભાગનું નામ કહો!"],
  finishTitle: ["Strips folded, parts named", "पट्टियाँ मुड़ीं, भाग पहचाने", "પટ્ટીઓ વળી, ભાગ ઓળખ્યા"],
  foldBtn: ["Fold", "मोड़ो", "વાળો"], unfoldBtn: ["Unfold", "खोलो", "ખોલો"], addBlock: ["Add block", "टुकड़ा जोड़ो", "ટુકડો ઉમેરો"], takeBack: ["Take back", "वापस लो", "પાછો લો"],
  rcParts: ["Parts: {p}", "भाग: {p}", "ભાગ: {p}"], rcBlocks: ["Blocks: {k}", "टुकड़े: {k}", "ટુકડા: {k}"],
  roBlk: ["{k} × 1/{n} = {k}/{n}", "{k} × 1/{n} = {k}/{n}", "{k} × 1/{n} = {k}/{n}"],
  roPart: ["Each part is 1/{n}", "हर भाग 1/{n} है", "દરેક ભાગ 1/{n} છે"],
  tFold: ["Fold the strip into {n} equal parts.", "पट्टी को {n} बराबर भागों में मोड़ो।", "પટ્ટીને {n} સરખા ભાગમાં વાળો."],
  tFoldBlk: ["Fold the strip into {n} equal parts, then lay {k} blocks from the left.", "पट्टी को {n} बराबर भागों में मोड़ो, फिर बाईं ओर से {k} टुकड़े रखो।", "પટ્ટીને {n} સરખા ભાગમાં વાળો, પછી ડાબી બાજુથી {k} ટુકડા મૂકો."],
  tPickPart: ["What fraction of the whole strip is one part?", "पूरी पट्टी का एक भाग कितना है?", "આખી પટ્ટીનો એક ભાગ કેટલો છે?"],
  tPickBlk: ["How much of the strip do the {k} blocks cover?", "{k} टुकड़े पट्टी का कितना भाग ढकते हैं?", "{k} ટુકડા પટ્ટીનો કેટલો ભાગ ઢાંકે છે?"],
  sayFold: ["Press Fold to cut every part in half.", "हर भाग को आधा करने के लिए मोड़ो दबाओ।", "દરેક ભાગને અડધો કરવા વાળો દબાવો."],
  sayBlock: ["Press Add block to lay a block.", "टुकड़ा रखने के लिए टुकड़ा जोड़ो दबाओ।", "ટુકડો મૂકવા ટુકડો ઉમેરો દબાવો."],
  sayCheck: ["All laid. Press Check.", "सब रख दिए। जाँचें दबाओ।", "બધા મૂક્યા. તપાસો દબાવો."],
  sayPick: ["Pick a fraction, then press Check.", "भाग चुनो, फिर जाँचें दबाओ।", "ભાગ પસંદ કરો, પછી તપાસો દબાવો."],
  missFold: ["Not yet. Fold until there are {n} equal parts.", "अभी नहीं। तब तक मोड़ो जब तक {n} बराबर भाग न हों।", "હજી નહીં. {n} સરખા ભાગ થાય ત્યાં સુધી વાળો."],
  missBlk: ["Not yet. Lay exactly {k} blocks.", "अभी नहीं। ठीक {k} टुकड़े रखो।", "હજી નહીં. બરાબર {k} ટુકડા મૂકો."],
  missPart: ["Not yet. Count the equal parts in the whole strip.", "अभी नहीं। पूरी पट्टी के बराबर भाग गिनो।", "હજી નહીં. આખી પટ્ટીના સરખા ભાગ ગણો."],
  missBlkPick: ["Not yet. Count the blocks, then the equal parts in the strip.", "अभी नहीं। टुकड़े गिनो, फिर पट्टी के बराबर भाग गिनो।", "હજી નહીં. ટુકડા ગણો, પછી પટ્ટીના સરખા ભાગ ગણો."],
  rightFold: ["Yes: {n} equal parts.", "सही: {n} बराबर भाग।", "સાચું: {n} સરખા ભાગ."],
  rightFoldBlk: ["Yes: {k} blocks of 1/{n} are laid.", "सही: 1/{n} के {k} टुकड़े रखे हैं।", "સાચું: 1/{n} ના {k} ટુકડા મૂક્યા છે."],
  rightPart: ["Yes: each part is 1/{n} of the strip.", "सही: हर भाग पट्टी का 1/{n} है।", "સાચું: દરેક ભાગ પટ્ટીનો 1/{n} છે."],
  rightBlk: ["Yes: {k} × 1/{n} = {k}/{n}.", "सही: {k} × 1/{n} = {k}/{n}।", "સાચું: {k} × 1/{n} = {k}/{n}."],
  rightWhole: ["Yes: {n} × 1/{n} = {n}/{n}, one whole strip.", "सही: {n} × 1/{n} = {n}/{n}, पूरी एक पट्टी।", "સાચું: {n} × 1/{n} = {n}/{n}, આખી એક પટ્ટી."],
  ansFold: ["The answer: fold into {n} equal parts.", "उत्तर: {n} बराबर भागों में मोड़ो।", "જવાબ: {n} સરખા ભાગમાં વાળો."],
  ansFoldBlk: ["The answer: {n} equal parts and {k} blocks.", "उत्तर: {n} बराबर भाग और {k} टुकड़े।", "જવાબ: {n} સરખા ભાગ અને {k} ટુકડા."],
  ansPart: ["The answer: each part is 1/{n}.", "उत्तर: हर भाग 1/{n} है।", "જવાબ: દરેક ભાગ 1/{n} છે."],
  ansBlk: ["The answer: {k} × 1/{n} = {k}/{n}.", "उत्तर: {k} × 1/{n} = {k}/{n}।", "જવાબ: {k} × 1/{n} = {k}/{n}."],
  hF1: ["Press Fold: every part is cut in half.", "मोड़ो दबाओ: हर भाग आधा हो जाता है।", "વાળો દબાવો: દરેક ભાગ અડધો થાય છે."],
  hF2: ["You need {n} equal parts. Count them.", "तुम्हें {n} बराबर भाग चाहिए। गिनो।", "તમારે {n} સરખા ભાગ જોઈએ. ગણો."],
  hF3: ["Each fold doubles the parts: 2, 4, 8.", "हर मोड़ से भाग दोगुने होते हैं: 2, 4, 8।", "દરેક વળાંકથી ભાગ બમણા થાય છે: 2, 4, 8."],
  hB1: ["First fold the strip into {n} equal parts.", "पहले पट्टी को {n} बराबर भागों में मोड़ो।", "પહેલાં પટ્ટીને {n} સરખા ભાગમાં વાળો."],
  hB2: ["Then press Add block {k} times.", "फिर टुकड़ा जोड़ो {k} बार दबाओ।", "પછી ટુકડો ઉમેરો {k} વાર દબાવો."],
  hP1: ["How many equal parts make the whole strip?", "पूरी पट्टी में कितने बराबर भाग हैं?", "આખી પટ્ટીમાં કેટલા સરખા ભાગ છે?"],
  hP2: ["It is one part out of all the equal parts.", "यह सब बराबर भागों में से एक भाग है।", "આ બધા સરખા ભાગમાંથી એક ભાગ છે."],
  hP3: ["Write 1 over the number of equal parts.", "बराबर भागों की गिनती के ऊपर 1 लिखो।", "સરખા ભાગની સંખ્યા પર 1 લખો."],
  hQ1: ["What is one part of the strip called?", "पट्टी के एक भाग को क्या कहते हैं?", "પટ્ટીના એક ભાગને શું કહેવાય?"],
  hQ2: ["Count the blocks laid, not the folds.", "रखे टुकड़े गिनो, मोड़ नहीं।", "મૂકેલા ટુકડા ગણો, વળાંક નહીં."],
  hQ3: ["Write the count of blocks over the number of equal parts.", "टुकड़ों की गिनती को बराबर भागों की संख्या पर लिखो।", "ટુકડાની ગણતરી સરખા ભાગની સંખ્યા પર લખો."],
  hQ4: ["{k} blocks of 1/{n}: that is {k}/{n}.", "1/{n} के {k} टुकड़े: यानी {k}/{n}।", "1/{n} ના {k} ટુકડા: એટલે {k}/{n}."],
  wA1: ["Fold the strip into {n} equal parts.", "पट्टी को {n} बराबर भागों में मोड़ो।", "પટ્ટીને {n} સરખા ભાગમાં વાળો."],
  wA2: ["{n} equal parts make 1 whole strip.", "{n} बराबर भाग मिलकर 1 पूरी पट्टी बनाते हैं।", "{n} સરખા ભાગ મળીને 1 આખી પટ્ટી બને છે."],
  wA3: ["Each part is 1/{n} of the strip.", "हर भाग पट्टी का 1/{n} है।", "દરેક ભાગ પટ્ટીનો 1/{n} છે."],
  wB1: ["Fold into {n} equal parts: each part is 1/{n}.", "{n} बराबर भागों में मोड़ो: हर भाग 1/{n} है।", "{n} સરખા ભાગમાં વાળો: દરેક ભાગ 1/{n} છે."],
  wB2: ["{k} blocks of 1/{n} are laid: {k} × 1/{n}.", "1/{n} के {k} टुकड़े रखे: {k} × 1/{n}।", "1/{n} ના {k} ટુકડા મૂક્યા: {k} × 1/{n}."],
  wB3: ["So the blocks cover {k}/{n} of the strip.", "इसलिए टुकड़े पट्टी का {k}/{n} ढकते हैं।", "તેથી ટુકડા પટ્ટીનો {k}/{n} ઢાંકે છે."]
});

/* ---------------------------------------------------------------- the six rounds (every answer and distractor checked by computation) */
var FR = [
  { n: 2, k: 0, ans: "1/2", dis: ["1/4", "2/2", "1/3"] },
  { n: 4, k: 0, ans: "1/4", dis: ["1/2", "4/4", "1/8"] },
  { n: 8, k: 0, ans: "1/8", dis: ["1/4", "8/8", "1/16"] },
  { n: 4, k: 2, ans: "2/4", dis: ["4/2", "2/2", "1/4"] },
  { n: 8, k: 6, ans: "6/8", dis: ["8/6", "6/6", "1/8"] },
  { n: 4, k: 4, ans: "4/4", dis: ["1/4", "4/8", "8/4"] }
];
function parts(w) { return Math.pow(2, w.f); }
function foldDurationFor(partsCount) {
  var stages = Math.max(1, Math.round(Math.log(partsCount) / Math.log(2)));
  var foldStep = stages === 1 ? 800 : (stages === 2 ? 650 : 550);
  var holdTime = 400;
  var unfoldStep = stages === 1 ? 750 : (stages === 2 ? 550 : 450);
  return stages * foldStep + holdTime + stages * unfoldStep;
}

ENG = {
  rounds: FR,
  steps: function () { return ["act", "pick"]; },
  reset: function () { return { f: 0, k: 0 }; },
  task: function (r, id) {
    if (id === "act") return r.k ? tr("tFoldBlk", { n: r.n, k: r.k }) : tr("tFold", { n: r.n });
    return r.k ? tr("tPickBlk", { k: r.k }) : tr("tPickPart");
  },
  say: function (r, id, w) { if (id === "pick") return tr("sayPick"); if (r.k && parts(w) === r.n) return w.k === r.k ? tr("sayCheck") : tr("sayBlock"); return tr("sayFold"); },
  ready: function (r, id, w) { return r.k ? w.k > 0 : w.f > 0; },
  judge: function (r, id, w) { if (parts(w) !== r.n) return { k: "missFold" }; if (w.k !== r.k) return { k: "missBlk" }; return null; },
  reveal: function (r, id, w) { w.f = Math.round(Math.log(r.n) / Math.log(2)); w.k = r.k; },
  pick: function (r) { var d = r.dis.slice(), at = (S.i * 3 + 1) % 4; d.splice(at, 0, r.ans); return { opts: d, ans: r.ans }; },
  truth: function (r) { return r.ans; },
  msg: function (r, id, kind, j) {
    var s = { n: r.n, k: r.k };
    if (id === "act") return kind === "right" ? tr(r.k ? "rightFoldBlk" : "rightFold", s) : kind === "miss" ? tr(j.k, s) : tr(r.k ? "ansFoldBlk" : "ansFold", s);
    if (kind === "right") return tr(r.k ? (r.k === r.n ? "rightWhole" : "rightBlk") : "rightPart", s);
    if (kind === "miss") return tr(r.k ? "missBlkPick" : "missPart", s);
    return tr(r.k ? "ansBlk" : "ansPart", s);
  },
  hints: function (r, id) {
    var s = { n: r.n, k: r.k }, o;
    if (id === "act") o = r.k ? ["hB1", "hB2"] : ["hF1", "hF2", "hF3"]; else o = r.k ? ["hQ1", "hQ2", "hQ3", "hQ4"] : ["hP1", "hP2", "hP3"];
    return o.map(function (k) { return tr(k, s); });
  },
  working: function (r) { var s = { n: r.n, k: r.k }; return (r.k ? ["wB1", "wB2", "wB3"] : ["wA1", "wA2", "wA3"]).map(function (k) { return tr(k, s); }); },
  snap: function (r, w) { return { parts: parts(w), blocks: w.k }; },
  taps: function (r, id, w) {
    if (id !== "act") return [];
    var o = [], f = Math.round(Math.log(r.n) / Math.log(2)), i; for (i = 0; i < f; i++) o.push("fold"); for (i = 0; i < r.k; i++) o.push("block"); return o;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, n = parts(w), fx = R.fx, sx = 130, sw = bw - 260, sy = 54, sh = 128, closed = S.closed, act = stepId() === "act";
    if (!act) g = grp(g, { transform: "translate(0 " + (r.k ? 80 : 120) + ")" });   /* no buttons on the naming screen: centre the picture */
    /* the strip: raw paper until it is folded */
    var stages = Math.max(1, Math.round(Math.log(n) / Math.log(2)));
    var foldStep = stages === 1 ? 800 : (stages === 2 ? 650 : 550);
    var holdTime = 400;
    var unfoldStep = stages === 1 ? 750 : (stages === 2 ? 550 : 450);
    var foldTotal = stages * foldStep;
    var holdEnd = foldTotal + holdTime;
    var totalFoldDuration = holdEnd + stages * unfoldStep;

    var elapsed = fx.foldAt ? (now() - fx.foldAt) : 999999;
    var isFolding = elapsed < totalFoldDuration && fx.prev && fx.prev * 2 === n;

    if (isFolding) {
      /* compute current active fold index and fold angle theta */
      var curK = 1, theta = 0, isHolding = false;
      if (elapsed < foldTotal) {
        curK = Math.min(stages, Math.floor(elapsed / foldStep) + 1);
        var p = (elapsed - (curK - 1) * foldStep) / foldStep;
        var easeP = 0.5 - 0.5 * Math.cos(p * Math.PI);
        theta = easeP * Math.PI;
      } else if (elapsed < holdEnd) {
        curK = stages;
        theta = Math.PI;
        isHolding = true;
      } else {
        var unTime = elapsed - holdEnd;
        var unIdx = Math.min(stages - 1, Math.floor(unTime / unfoldStep));
        curK = stages - unIdx;
        var p = (unTime - unIdx * unfoldStep) / unfoldStep;
        var easeP = 0.5 - 0.5 * Math.cos(p * Math.PI);
        theta = (1 - easeP) * Math.PI;
      }

      var cosT = Math.cos(theta), sinT = Math.sin(theta);
      var Wk = sw / Math.pow(2, curK);
      var Xk = sx + Wk;
      var lift = 22 * sinT;

      /* 1. Dashed footprint of full unfolded strip on the table */
      el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 8, fill: "none", stroke: "#D5CBB8", "stroke-width": 2, "stroke-dasharray": "6 6", opacity: 0.45 }, g);

      /* 2. Soft shadow underneath the lifting flap */
      if (sinT > 0.03) {
        var curW = Wk * Math.abs(cosT);
        var isLeft = (cosT < 0);
        var shadX = isLeft ? (Xk - curW - 8 * sinT) : (Xk - 6 * sinT);
        var shadW = curW + 14 * sinT;
        el("rect", { x: Math.max(sx, shadX), y: sy + sh + 2, width: Math.max(8, shadW), height: 16, rx: 8, fill: "#1D2330", opacity: (0.28 * sinT).toFixed(2), filter: "url(#fCard)" }, g);
      }

      /* 3. Base stationary paper lying on the table [sx, Xk] */
      var baseW = Xk - sx;
      if (baseW > 0) {
        var bg = grp(g, {});
        el("rect", { x: sx, y: sy, width: baseW, height: sh, rx: 8, fill: tex("pap_n"), stroke: C.edge, "stroke-width": 3, filter: "url(#fCard)" }, bg);
        el("rect", { x: sx, y: sy, width: baseW, height: sh, rx: 8, fill: "#FFFDF4", "fill-opacity": 0.55 }, bg);
        /* Draw previous creases within the base paper */
        var divCount = Math.pow(2, curK);
        for (var ci = 1; ci < divCount; ci++) {
          var pcx = sx + sw * ci / divCount;
          if (pcx < Xk - 1) {
            el("line", { x1: pcx, y1: sy, x2: pcx, y2: sy + sh, stroke: "#6E5E48", "stroke-width": 4 }, bg);
            el("line", { x1: pcx + 2, y1: sy + 2, x2: pcx + 2, y2: sy + sh - 2, stroke: "#fff", "stroke-opacity": 0.85, "stroke-width": 2 }, bg);
          }
        }
      }

      /* 4. Moving flap: 3D perspective quad in local SVG coordinates */
      var xOuter = Xk + Wk * cosT;
      var yTopNear = sy, yBotNear = sy + sh;
      var yTopFar = sy - lift, yBotFar = sy + sh - lift;
      var flapD = "M " + Xk + " " + yTopNear +
                  " L " + xOuter + " " + yTopFar +
                  " L " + xOuter + " " + yBotFar +
                  " L " + Xk + " " + yBotNear + " Z";
      var flapFill = (cosT < 0) ? "#EDE4D0" : "#FFFDF4";
      var flapOpacity = (cosT < 0) ? 0.95 : 0.65;
      el("path", { d: flapD, fill: tex("pap_n"), stroke: C.edge, "stroke-width": 3, "stroke-linejoin": "round" }, g);
      el("path", { d: flapD, fill: flapFill, "fill-opacity": flapOpacity, "stroke-linejoin": "round" }, g);

      /* Flap 3D shadow shading while lifted in the air */
      if (sinT > 0.05) {
        el("path", { d: flapD, fill: "#3A2810", "fill-opacity": (0.16 * sinT).toFixed(2), "stroke-linejoin": "round" }, g);
      }

      /* 5. Crease spine hinge */
      el("line", { x1: Xk, y1: sy, x2: Xk, y2: sy + sh, stroke: "#6E5E48", "stroke-width": 4 }, g);
      el("line", { x1: Xk + 2, y1: sy + 2, x2: Xk + 2, y2: sy + sh - 2, stroke: "#fff", "stroke-opacity": 0.9, "stroke-width": 2 }, g);

      /* 6. Crease press shine pulse when fully folded */
      if (isHolding) {
        var holdElapsed = elapsed - foldTotal;
        var pulse = Math.sin((holdElapsed / holdTime) * Math.PI);
        el("line", { x1: Xk, y1: sy - 4, x2: Xk, y2: sy + sh + 4, stroke: "#FFEAA7", "stroke-width": 8 + 4 * pulse, opacity: 0.6 + 0.35 * pulse }, g);
        el("line", { x1: Xk, y1: sy - 4, x2: Xk, y2: sy + sh + 4, stroke: "#FFFFFF", "stroke-width": 3 + 2 * pulse, opacity: 1 }, g);
      }

      invalidate();
    } else {
      var sg = grp(g, {});
      el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 8, fill: tex("pap_n"), stroke: C.edge, "stroke-width": 3, filter: "url(#fCard)" }, sg);
      el("rect", { x: sx, y: sy, width: sw, height: sh, rx: 8, fill: "#FFFDF4", "fill-opacity": 0.55 }, sg);
      for (var i = 1; i < n; i++) {
        var cx = sx + sw * i / n;
        el("line", { x1: cx, y1: sy, x2: cx, y2: sy + sh, stroke: "#6E5E48", "stroke-width": 4 }, sg);
        el("line", { x1: cx + 2, y1: sy + 2, x2: cx + 2, y2: sy + sh - 2, stroke: "#fff", "stroke-opacity": 0.85, "stroke-width": 2 }, sg);
      }
    }
    /* the blocks: hollow dashed slots, filled from the left */
    var y2 = sy + sh + 40, bh2 = 92;
    if (r.k && n >= 2) for (var j = 0; j < n; j++) {
      var bx = sx + sw * j / n, bwid = sw / n;
      el("rect", { x: bx + 3, y: y2, width: bwid - 6, height: bh2, rx: 8, fill: "none", stroke: C.ink, "stroke-opacity": 0.5, "stroke-width": 3, "stroke-dasharray": "12 8" }, g);
      if (j < w.k) {
        var drop = j === w.k - 1 && fx.blockAt && now() - fx.blockAt < 460 ? animD(fx.blockAt, 0, 450) : null, bg = grp(g, drop ? { class: "np-drop", style: drop } : {});
        el("rect", { x: bx + 5, y: y2 + 2, width: bwid - 10, height: bh2 - 4, rx: 8, fill: tex("pap_a"), stroke: C.edge, "stroke-width": 3 }, bg);
        txt(bg, String(j + 1), bx + bwid / 2, y2 + bh2 / 2 + 11, { size: bwid > 90 ? "label" : "micro", anchor: "middle", fill: C.ink, weight: BOLD });
      }
    }
    var ty = r.k ? y2 + bh2 + 44 : sy + sh + 66;
    txt(g, tr("rcParts", { p: n }), sx, ty, { size: "label", fill: C.inkSoft, maxw: 360 });
    if (r.k) txt(g, tr("rcBlocks", { k: w.k }), sx + sw, ty, { size: "label", anchor: "end", fill: C.inkSoft, maxw: 360 });
    if (closed) fracText(g, r.k ? tr("roBlk", { k: r.k, n: r.n }) : tr("roPart", { n: r.n }), bw / 2, ty + 2, 34, C.goodDark);
    if (!act) return;
    /* the controls */
    var by = bh - 130, hb = 90, left = r.k ? sx : (bw - 516) / 2;
    bbtn(g, "fold", "Fold", left, by, 280, hb, tr("foldBtn"), function () {
      if (w.f >= 3 || isFolding) return; fx.prev = n; w.f++; w.k = 0; fx.foldAt = now(); fx.blockAt = 0; sfx.fold();
      var dur = foldDurationFor(parts(w)) + 80;
      later(dur, invalidate);
      if (S.pill.kind !== "hint") say(stageSay());
    }, { disabled: closed || n >= 8 || isFolding, size: "prompt" });
    bbtn(g, "unfold", "Unfold", left + 296, by, 220, hb, tr("unfoldBtn"), function () {
      if (w.f <= 0 || isFolding) return; w.f--; w.k = 0; fx.foldAt = 0; sfx.tick(); if (S.pill.kind !== "hint") say(stageSay());
    }, { kind: "ghost", disabled: closed || n <= 1 || isFolding, size: "label" });
    if (r.k) {
      bbtn(g, "block", "Add block", bw - sx - 536, by, 300, hb, tr("addBlock"), function () {
        if (n < 2 || w.k >= n) return; w.k++; fx.blockAt = now(); sfx.pop(); if (S.pill.kind !== "hint") say(stageSay());
      }, { disabled: closed || n < 2 || w.k >= n, size: "prompt" });
      bbtn(g, "unblock", "Take back", bw - sx - 220, by, 220, hb, tr("takeBack"), function () {
        if (w.k <= 0) return; w.k--; fx.blockAt = 0; sfx.tick();
      }, { kind: "ghost", disabled: closed || w.k <= 0, size: "label" });
    }
  }
};


SESSION = ENG.rounds.length;
if (qs.get("test") === "1") window.__test = {   /* for the check scripts only: the taps that solve the current step, and the right option */
  taps: function () { return ENG.taps(roundOf(), stepId(), S.w); },
  answer: function () { return ENG.pick(roundOf(), stepId()).ans; }, step: function () { return stepId(); }, steps: function () { return stepsOf(); }, rounds: function () { return SESSION; }
};
S = freshState(false);
resumeProgress();
render();
post({ type: "ready", toolId: TOOL_ID, toolKey: "folding_strip_builder" });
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
