// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch14_viral_newtools/class7_ch14_gap_closer.html ("Gap Closer", M3.S25.T25.C107.2D1; the HTML's own id was class7_ch14_gap_closer).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S25.T25.C107.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Gap Closer board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Gap Closer"></svg>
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
/* Gap Closer · M3.S25.T25.C107.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 14 Constructions and Tilings.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRjIaAABXRUJQVlA4ICYaAABwuQCdASrQAuABPnk8m0okoyMholHo6JAPCWVu4XNA9SC/2zvvtl9e/tX7W/4v94vocrz9r/rH95/xf9K92PknIT9XPhD+X/U/zc+c/+t9Sf3re4F/E/5v/y/6v5oHue8wH7Tftv713+99UX+N9QL+yf+PrKPQa/db04f3T+FX+zf8j9mfab/9HsAf/H1AOoX7P+ju864t7/di+KMfzeui02X9+hUe2e9qaho//Kn2xElNKrEOmCPIkppVYh0wR5ElNKrEOmCPIkppVYh0wR5ElNKrEOmCPIkppVYh0wR5ElNKrEOmCPIkppVYh0wR5ElNKrEOmCPIkppVYh0wR5ElNKrEOmCPIkppVWw59sY8Ee8dlKNFtoeZJm+bS6yCfyHTBHkSU0qsQ6YI8iSl7FSh/R5P/8jOpbzoIcalXcl0baf+MGtNQkzetcBW4yk5ifyHTBHkSU0qsQ6YI8dqXFurq+ToIAmvX1XeJuhI+GNpa6FtxNp7qg+wHPtk8qXVthiuGMOPFHl5CDM7RLmsemCPIkppVYh0wR5Ehv7tNssmyw3IrLkfB4wIYiaE7w5+acHaOqiepFPd2JxDdxsKwkppVYh0wR5ElNKq2Evdq5C/CG+MqM6xD4yd3UlND7MNfKBImU/Orjjkl++paGofE0qsQ6YI8iSmlFjThZR2e8EKIDMRdK3XxsQ6bIPoOYSEoSzYeUaDiNzPNcxoYh0F7eqMkn8WMTsmDqx9iHTBHkSU0qsMzfmE3UZmTCKXqNqR96uYmv36I+KWbBch04zXDCx2s8Emu/3dnlB9V50/dJ6+xDpgjyJKaVWGHpB/X5CXfje1Agml5v7ejVxABbWhBIDkvO1fwGwQCjIjHo3IlXC4MnBMJKaVWIdMEeRJTQ5x3cJgM1H8UiHRwMjVsQjAurk/Y2uVtY0+C3ITmUA4QyJaP4mlViHTBHkSUusEFTgbbqLnPBS1AQYZ+sQxezVsxOyqNEtMnVvF/MqoHlZTu11ej4h0wR5ElNKrEOM4rKKyOj9T+kf799gz0tx7eFHCVD0vCJzbQoHCgANgk1O2kZU0qsQ6YI8iSmhoKbehiv3nWoNh7l0ePUVUUges6E07VRPi4hZXe3dRF6O4lqrDfMnpnXMg8YAi667H4AX+Y+xDpgjyJKaVVseV3dr1uwLUTq/JyDxDYOWGAb6fLhDx0OpODGCi6ESBKxqRhfuBNLeAv9iHTBHkSU0qsQmE/iVwlu1wSzTvbLM9b1Vej53BujKGJLoU7ALSBWX7SVx0LCK84DGcPCKa+KiPIkppVYh0wR5GHysmXkhbuJIXwWkW2QeQilOInAhUnUDW+M6Y1nqEBb3nTJnt7d6X6DmOkZO9016+xDpgjyJKaVVo74/tZGEbusMfxrBI0w1qhg3c/qgK9Cyei31Yeozts4TxJedD8wxFEBSlgN6QDEAV2yQ+mCPIkppVYh0wR7iv0dbTmbPPxRZnZL27K21jaaZOJjHMIum+eDngCG6IryRkBflzsvaQ5dRfPCIv5JTSqxDpgjyJKaVQf6D93UcVVeEdq2YFlBe6J4p6EM51cGC9Em/mQG5s3nedrQjk0mFYtGd3Bkc8EeRJTSqxDpgjyJKgDeDxWfYDPBL8wEKKzUvN0pMJp3ZiLfYl3pz+sXTB6M+oZAs8h0wR5ElNKrEOmCPHatcPeK/L+k4yZ34w+80tUuxCEgrIKLlor2+NB+ze2o4PRDaatceiuSWV87dYlezjM5Yn/nr7EOmCPIkppVYh0wR45sKFkYtCw20a8jfVUB2PyB84Tywn7fR9RdfVUK8fuFHbZ25ElNKrEOmCPIkppVYh0wSaB3f7GDcRwZPo0PQZZZYBlY9pkTPfZCYiKxDpgjyJKaVWIdMEeRJTSqxdRPrBR8TSqxDpgjyJKaVWIdMEeRJTSqxDpgjyJKaVWIdMEeRJTSqxDpgjyJKaVWIdMEeRJTSqxDpgjyJKaVWIdMEeRJTSqxDpgiwAAP78KF4iwHAAAAAAAAAACzqFd7gQIGKVjiDOAAAAAFipU4pFI89mvT9FURWi6dj96UShfCkP+JYWTEYWkn9LEdOv18DnqcJiH0PrRTT/ywhhN5jZgpC9W+xkmSPALE4Dz26qPF0DhVX+TQ+y4dxxk8n/fitKxxO3uBlNE/tkS7LI2So5WqvT8UEhK8b9HqHgtSscm8llg/Lndw2XFXz43RvNXlt7y0T2OQ1WXEYPJb7wRKao/OW4f5Y32a+wKjYpOXwwhebFZxwWvIlRF0JItetoS3fN8uNqF61jHU5SvusX+gpl/vFxE+UMVYRINh53XzzKQsP+AKSbjc3r/5a1ZKN4eM+57qbfDUrE/PeNvlc9chlhfePn9xPLhsdWuXjY/i1ACKkZUk0kWCLPEVB2tcSKePVuvoKAdhilWOXBvvqNKnWHciMsUVGizw1nAD88Le2mgzTYwJz8fmd0F81hZVyKYAArEAYvZro7tQpfKoVmNLCtIHPhZEULs7qMlDOUCd/8SdaxuVfwn4NCzfjxw4IACU5mObDOBCY9uHq7Y9Zx7hNFtqrbNxPiPDcaSrD6BNqIEEX/oPjMEOSWmF92WkJxP2bW3BQk09rXrZUpYlCR7PvPLBx0FqaB2YrzZVuJYatlj24Nmle2+hw4Imnq2zPUQjvnWYYs588zxDqvw6kIwk29iJcIzpa4SxkeysjDoFZs/BAkdrI4bccYGBLf/P1IMmnWaqnn+IMP2SIQo1LSCjlCMvMczNw/IX74nMU0PA4M0+DdKlG/wYDMy8NSjkR5yYLublXQaugfyLt3kXzUc+4+j/lT4hBGq1ixUF/r30/mfmtLFGlMQrPDuopHbp9Ae2H/fHNg9Qgk/zvX/27Ab1jXXf9Pk0/koS/q/IN4HAQIiW8R3mRMoOsRQbd6qdWyvly8EktPk848Z+wYkPGjupTfvgSi6qCSuocRsw/XrEhFc1i9WvPlbjt+lFQcLNFR4Jh+3MRKxpmyUDq2AB6MrpxcNi8yStkZtr8xF+BzbzOqQo64XBxYJA1aeQbJjs0Vjd2b+lA5wIB09HFGEAnt79wI8eIHZyVGYSeurcAPk6tfwCUyDEVe0psJl87UeWaXr1OBHmi+I8Va+KlgIQop/RC0rU0Ig8dmL8naUsuCFXLSuVARPdFnxoAkjbrpQAWpITfxElOYCOCaBo45K0WkVvwRZDrQ3FMki0B+qAjOjjHZkSQDXH+IZ55VMMgd85s+4wQx/pTRvjlJYfnxtsYSdYTn/4Pv2T4xOrCLAfgAbhGsxyumWhuMD/oH0IDR8XCLGVhPYuOidyMmmuqy4QRfnG/BHnlKA12HcsCJT4iH76DaOcic+tP7/Cvu2nZxxDqMQIbMfbClrNhQEECGNqLvd5rMkbVg5oUnkvIt3MP95KZ+YKKiQyXmbRyGeTORDrXk9MSLyCJXnQUXc5BPEEazEBBnWbxqVWc81YFcfJcAnK14aVqtO7ZfipRMvbmMyeAMLynjM1N6Cl92DltGqKTvWpCWeusvBZwxzRIA2+GibS5dzpCJtMwhVF0ETv3mqwMOxbQGJM/0QHI0ho3PHhQennfC7mbP/hFq1IOR23pyR2Srv0IWmQ1O9j0YixRMOAy8URRfdGklojTEZZcTzTU3tH0MiGklXyLW3Jv+jdKmZ/Uyq/p2I6ZYz23TUXKxfbzBbd6DzJVgNpa+EaRaEnbLk+Gj2X4idVvoPRuph08gm+gspv6e7VGtoL3QJ7tUTH6bPoba5ABuqWiBWZfQEaTA+uTJmLdZuIFs8WbNZkWBtvuKl9YgrXbdjxp33/QtJogrP3NSBsuT8n1fTFyHxIKzQRPZhWVeCZRO89gOUL0lk6S1ymeV9dOyIiDATfWg2XZ+/8B9PB9iGxw7xqoHI4nRJlIWg6vAAICLlwS/X9KEhUdAGgXdzf3rhJiIG2Xw3pZTcODg3uqg5hNFvQGX2GpPJF3mnsF3WBwfFyecZjBS4OsTHPjWa1wK4LU6/Tw5u1XKtps6tiMRt+C4eeLTueAyZ8Ao+BAgpuVB/W19ZFnku45mjL40R9PXctuVRdEj1vWM4wETEWXAjVktvufsc4YdXMcqUMh3FS+sQVArQq8AYJBdui6B4GiahoMBIhAAXgez5YAolY6O/iYNj3srsK7AgrzkdXV+FqbPXKsxUeR9/+UhAgKtyTdMddffe9O3AnxlDurtw0ZJR9aah0LfgB3/l91w1HX5bwSDkDv/hqJ0ciSINZU/EggPoXGXxaHEfGrik084CumlJQtEwnK9XTEXgIoJIqOLDXX4Zu21agsUHC6YAwlyNdyhKM3RJKGhosBjoVX+bgNAicu/pu6tAicu/sSBYz0/LkW2+4Y/hzvlI6A/nslt9zl5UoU608WbNeId9YgrPn9P9G84AepWEaH9ySfJBWUXFx6ETV8jx9M0KVRg3Kg2YEJ0QYOOyKzeVuSuNN9qiNNsq8eYtYDj3MjWHTZ37tAy3FDo14S2nqJ29fjG7AZAlOVxuA1D8UuT2aTPc+IC2ddALGSdg/cO0DkqcwUtdYz1NZehEUc4xIFRKBea1bIwOkZQ5dNFeARS7eBuM5xjWazt3tzWBUNNSEemqkprg11ch9N2ZyxRtuqHSiv83AaBE5d/Td1aBE5d/YkCxnqMIKasjTjFO9rMygMFHvN8k1gUfTEf3CQr6jXTCfTYx6qFqsMT4b0kKcvHDHZQrLEGGFl8zpAnvT3Lzgz/f2t4cBGZKIZLQXbuo+wsGmaBmxBdi+EM16v51K0+UNuXi5L6xbC2EVH2fg0oF6LhrpO+oQF2qQAqS37LKn/8vCv0uwEyJbdHSUp5++Zv9AFNTxEjj96ebZIKxZF/7QDlz57jisQ/7rJ3wKGiwUO1mTE5NDcGaDFJyKH1kWdcSwVIQN9dksRuihZaK7kYKnMQIcLVTnhxGGhHfhhQu+5+xzhh1H/YZyRhtcr7cUsTacAYJBdui6B4KIC124ywA3szPVGuMy3r3Wl74/avz/E/y8+S5Bja6WmXcQGhm76Hhxw9PPc6y9+JvYCTfqhnAMzmuufrvnG5+wyWGA4JdK2/wAEAeNtDutLSFeq5dDP5zvw+5hX9ZFq1HtvXIHvCqrklrH9Oe5O3wS6U6ffIQ51POyWI2POrQcBy99FCy0V8TTGn0LLuadzQfaIEWaJ+vFmyyypiszYE9YYlk6lP7W3+9SSmpWEf+7vrXoygcw7aoe2iX7NiSJJ2T62OgJzzzGcQHO2w4Vw6M+3sghZd+proZjTO6c1wAewpxTcOmrdRM/s9vJj/RIBeI4NPUMxXe3pcStyzf/He2z6Pt1awZvq807mwynDO0/ZxD+8+mCjxjWU5mNEBllhFitqB0w7MgbIKvciq1vUYnzOmpgHud3IqYYqRu56I8qUKdkobPe7vP4YSNDzzuRPS1tOWAE0aE+kk3AelZO66+GBKNxPzg0XDz9+OUMBOqOHlc222r/1TnMn8fEl/zbIpZx6tTdW5XOunIPxvO0h5eSW9yghppN6D40MVEq3QDpejSeWJzOZWoPyJRRp5U+L/MYWIIV/I2AV02ctmGGCBw22cgXLbnDwLxlXcrpR2txjBbgziOztfGyTtnQwW4F7GeBKoqhlROgGMLcAtREMlauGsWCSWk75ahJMZTvb4l+M0zoKOT1f2rjFXPNC7/wRWc21S2DrIbdR7neett26MIexfRAWDUKI54c4m5ys3sH2oIjGaUKIjgBsC5zrxP6dEHu1g81E7Qg8YnZaCBb2A6c+0lnYpu4l/ubPMMbDruymLkYkf1HGkkXezdX8EmfqJc6IMBzklPFmzYOfu3Tuqz80oIq/l/We1/RYgZ6QWxT3b+DXegS5Wq04Cv+oVQFL29HeHGloxMTOXaOxXxrC1rZXg8kGoGzWxnvnGFMdret9nQ1nSH5uYk0f7WHIO25SpH2KEq8/aUG+DDq3SPXMyhaVPZ/IDFhyuK+bqwysME3N3gOxhtwP3M1l9OQzFGTD+w/sTeIEY9XEQ3pM1Txvino4fmUu8Hj0SCXcMAYFG5WeUhOKBEa7Ml3hkpnDiW+XsvslZGNtYQZLAoE3ujH0zPPUAFgANxq63OtVzwxa37u0sR6wdwi/8/XvGxWI4iqlC6mXT3KTWBR9MR/cJCvqNdMJ75lQDvz8BJ12vlBdA8DR3N5e09hFdHAVRCYK3ptX9Tg/NAXHv4pWkdrMJOwl7oM4DVfHbK0zjEVFo0qrvX2/LMj36Cba9kjUpJeocMVOpe5UNLWDQEwLEoxBvhbAAMrAiAYouNwCIan8jrPBeKIYctyf6yWOSlDMOzwq8P70PSTb80ox9rGF2xSSonh+Xl0ebp8JRkkZvhABzkRw/8WKIJgBP+d7fAXoppUoWn95ZN+bGOO4GbvMvpdtMbz1LWEwKLPYQpjQhpuxxzSjxb5AMNrgJWFKraZE/Px61rtk+We/UNuYtJeBlShTppNYFIHBLoHgaN19DIqu1dSWtrSvOt0DZdeZzzFJ6+ViHErCkuI8srkShCIrkRHvyrXtxAITBovxDAScSF9Tohad7gUSUzR/8BoYT1c9M8iP6qNpD6bEHpHx8fzh929KoBmAd56Diyrm/NFmcddum/d0s//sVXd9gW+Q0Qr12qLMN90SdrCHf6RjfqLutUDCv5CrSj0GQDTd3mTZOVoruZbJr8tdrX5o0YQCo6pdoJGEUwhrZfynPzCHf96vgylu4+M+FNE8fMIyPSWBEJN+12YDNZsxBCxwq6QU4mgPObGWbqQJjKIwJLcyvFE0dRgXIAS0fTzsRBWZUjntn+wO/0ZveTIsCkBtcr7cT3J9MsR5uBva0rzrcwmQvM54PDGn0DWI9+CRHldt2AJW83bCAHEBiROwz7OiNRpi5t8loc4dsEnHrfZ0Dj32f6ncHxgU4oPzURX9hlsEIPr5fJVam6gL6Np55edNVkIi9tiRxV+0J8rVXAv0UAHlphnmjsBfpOemsJ5erg0b6IsNRNKFxU+emRJdIKj9utMLLnyenduJbh/lpDgqRHa9tg2dpJoOuuoU4aRLjbKa+RMScxXXg1lzODtwzIb0opxJQ5RiGOxDMrBcK8vObKsWaFXWlFnMPSKwmS8fphj7tW0yJ/wfXVFyq2kEGa2z/YHf6M3ssFebbTsSe+1kDCHbi+NYebgb2tK863QNl15nPBzdwA0vLkQWkWURJKXEwLLjY68t/rjeOIKgOCiSXZxkMLayaYyO4PlXPowTEDZZ94wOTdrNt8hXoEuviYFAzqL6UHCfW9DAfHYZkEOyeN8wH3DhQ6o+XkV2wEt+EykJbqD3f2LdBgVdlkrSItC3q8QJ/lAXpwV5cGfD9e9XM/To+mXNkmAMehI/ZjgAIS23CAVWZrATb9aipdo27uGgQ/m/WlEBPGyNo3zcgPgVsyfY0OH5OwWZRVBY6ZVlemSxlW21M/QT5QnR9W06SvikJm0kl81QAYqYV2gJDEijyALMLNXQOBcZV1LU5FpEUBYwYRxwJkk45I6KaTh6yrrv4L4sd7AuK6h6ihwDk8zkRnjMURXEDPDEHJOp+kR9y0tjczMhpppBZCOVxFza164Q4F2zHmxDGkEOu8I9swqCRLkCx+48u0sea5T1WrqjcNaUHJWQYg1Zi2+ydcRKBEoVHUzHZLH7TkGZnNUjCgeFVJU3sl/XWA54NcCuizxyRNApshTBJHSmgbbmR/FTqFg3bpib1l4FJTSvC13fRetGcnQXwkiw/LhDjFOZOmrv/iz5osnSSYimp9LRar2rM3HuyomYoY2VAKM4s/4aPPqKHnPOxD/NFrWnarzAQJIonFZWpfqpekygwX9EzTDktaNOCDjLbXW1//VxsOJBRxA7uRq+Di0B2aees/dvwG9suN1apS1ekdbW8Wntih/NhMu1NnpdbsdMSqE/NnJm0suORFlpyVjYOKN3xTa5ohvhSzs9k1UOih2AckI4hMm9HrPFOz/AfkkZQ0jVpu8KRJMXu/lvSwcf5O5XonEloLSLP0SCMJPHRQu0HonI/1DqYjY7wfaTDaUlWXNU9zJMPOJGiK0L04p6vDunJfZUxIFfQp3ibMu/Pb+D3OXbNDpl53IfzlggzA1X2BbWP0LB70CwxaeHnbwNoBdBPGV70Y/22mjFCZQVq6eqp7gyR+qK/wH8P3wD/reNvlJsV+5NOysePSQ/3lz4yk3MjgI1ubG7+L6j6lmUfjnQVMZSI2wwtepAkaZWA24HW9Lv5+CkbQnsA4a6xBSmSVCnyO+jbo+O+DT5kzRa3uElaUAAlnuN6KY0fr+lqsNiHz+81bZc1AEACuioggYr7PViyfQ8K3gowVthSa/6BjwtSlctNAH48StH4FqxUKpJgnwKrYVbEEILNZDUlY+ZLFFHRz3rDb7hHyR4tDXoHGg1HCJipe/nHiIbe4rCE2jqRIUQ1S2fDWaPZVExwObuK6xabkalV0o67AWwYTc+EVAW5N+2WjuayQSFsoUEYfYCWdEne1XYYnskqZKVH/6RNOtYOzaLxtI8kLE1OdT6xR5HMHKF6o+Hyvk5Vk0zWR/wdmKcPEx0YZLPR7MQ1E/ysfin06S739mcguMr/0Ek8nwDjTGvL/L3jMTog1OHmt+VMFRcAannwn6KyoXWHK2pX4a3eBly/7g7Xrl6hkbwnr6SWXR2e1hAimkWAEbxoDcquaIIIBa8Jk0W4Ou79G5ivOsRwacw7y+bCwDrcsiIp3hLH7B7yyAW5KCLkKexUx6VgaYhSclrO7mXVzTCbktZ6GS8BGrmdzXXSZZybGClgUqsvGO5icLj/UBOv6PWC14wkfaX697U2PNeVRZO2sRkrH2ToZpMzQIrKH1OL5el2VXP0+ZD0APGVxgRpnDtl9FIXXCN9juVmYDAVoE0Lk5BcAAAH6CkxuZb2AAAABUdUn5I4A0tVfDQDnlIPIQAAAAAA"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S25.T25.C107.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch14:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Gap Closer
// KEY: gap_closer
// PICS: hero_gap

/* NCERT Ganita Prakash Grade 7 ch 14, "Constructions and Tilings" (slot M3.S25.T25.C107.2D1): angles round a point add to 360 degrees.
   Learning object: wedges are fitted one after another round a point O and leave a red gap. The child ADDS the angles, SUBTRACTS the sum from 360,
   types the gap on the on-board keypad, then sets a new wedge (stepper or drag, 10-degree steps) and presses Place: exactly the gap snaps in
   and the full turn is marked, too big spills over (the overlap is shaded red and measured), too small leaves a sliver (measured too).
   Rounds follow the plan's six cards: (1) 60,60,60,60,70 -> sum 310, gap 50, then fit a wedge; (2) can a 70 fit? (try it, see 20 spill over, pick);
   (3) five 60s -> gap 60, one more fits, how many make a turn; (4) 90,90,100 -> sum 280, gap 80; (5) place six 60s, the hexagon closes,
   tap a corner (60 + 60 = 120, not 60); (6) tap the three wedges between A and D: 180, a straight angle, so AOD is a line.
   The plan's slider became the stepper/drag, and nothing sits behind a toggle. Every sum, gap, overlap and sliver is computed from the wedge list.
   Tolerance: angles are whole degrees; the new wedge moves in 10-degree steps and must equal the gap EXACTLY to snap in; typed answers are exact;
   a corner is taken when the tap lands on its dot (a 52-unit-radius disc, 104 across); a wedge when the tap lands inside its triangle. */
Object.assign(STR, {
  title: ["Gap Closer", "खाली जगह भरो", "ખાલી જગ્યા પૂરો"],
  blurb: ["Add the angles. Find the gap. Fill the full turn.", "कोण जोड़ो। खाली जगह ढूँढो। पूरा चक्कर भरो।", "ખૂણા ઉમેરો. ખાલી જગ્યા શોધો. પૂરું ચક્કર ભરો."],
  finishTitle: ["Gaps found and closed", "खाली जगहें ढूँढीं और भरीं", "ખાલી જગ્યાઓ શોધી અને પૂરી"],
  tSum: ["Add the angles. Type the sum.", "कोण जोड़ो। योग लिखो।", "ખૂણા ઉમેરો. સરવાળો લખો."],
  tGap: ["Type the gap that is left open.", "जो खाली जगह बची है, उसे लिखो।", "જે ખાલી જગ્યા બાકી છે તે લખો."],
  tFit: ["Set a wedge that fills the gap. Press Place.", "खाली जगह भरने वाला टुकड़ा चुनो। रखो दबाओ।", "ખાલી જગ્યા ભરે તેવો ટુકડો પસંદ કરો. મૂકો દબાવો."],
  tTry: ["Set the wedge to {a}°. Press Place.", "टुकड़े को {a}° पर लाओ। रखो दबाओ।", "ટુકડાને {a}° પર લાવો. મૂકો દબાવો."],
  tBuild: ["Place six {a}° wedges round O.", "O के चारों ओर {a}° के छह टुकड़े रखो।", "O ની આસપાસ {a}° ના છ ટુકડા મૂકો."],
  tCorner: ["Tap a corner of the hexagon.", "षट्भुज का कोई शीर्ष दबाओ।", "ષટ્કોણનું કોઈ શિરોબિંદુ ટેપ કરો."],
  tWedges: ["Tap the three wedges between A and D.", "A और D के बीच के तीन टुकड़े दबाओ।", "A અને D વચ્ચેના ત્રણ ટુકડા ટેપ કરો."],
  pFits: ["Can a {a}° wedge fill the {g}° gap?", "क्या {a}° का टुकड़ा {g}° की खाली जगह भरेगा?", "શું {a}° નો ટુકડો {g}° ની ખાલી જગ્યા ભરશે?"],
  pClose: ["Which wedge closes the gap exactly?", "कौन-सा टुकड़ा खाली जगह ठीक भरता है?", "કયો ટુકડો ખાલી જગ્યા બરાબર ભરે?"],
  pCount: ["How many {a}° wedges make a full turn?", "{a}° के कितने टुकड़े पूरा चक्कर बनाते हैं?", "{a}° ના કેટલા ટુકડા પૂરું ચક્કર બનાવે?"],
  pCorner: ["What is the angle at one corner?", "एक शीर्ष पर कोण कितना है?", "એક શિરોબિંદુ પર ખૂણો કેટલો છે?"],
  pAod: ["What kind of angle is AOD?", "कोण AOD किस प्रकार का है?", "ખૂણો AOD કેવા પ્રકારનો છે?"],
  oFit: ["Yes, it fits", "हाँ, भरेगा", "હા, ભરશે"], oBig: ["No, {d}° too big", "नहीं, {d}° बड़ा", "ના, {d}° મોટો"], oSmall: ["No, {d}° too small", "नहीं, {d}° छोटा", "ના, {d}° નાનો"],
  kStraight: ["Straight angle", "सरल कोण", "સરળ ખૂણો"], kRight: ["Right angle", "समकोण", "કાટખૂણો"], kFull: ["Full turn", "पूरा चक्कर", "પૂરું ચક્કર"],
  place: ["Place", "रखो", "મૂકો"], wedgeW: ["Wedge", "टुकड़ा", "ટુકડો"], wedgeA: ["Wedge angle", "टुकड़े का कोण", "ટુકડાનો ખૂણો"],
  sumW: ["Sum: {s}°", "योग: {s}°", "સરવાળો: {s}°"], gapW: ["Gap: {g}°", "खाली जगह: {g}°", "ખાલી જગ્યા: {g}°"],
  fullW: ["Full turn: 360°", "पूरा चक्कर: 360°", "પૂરું ચક્કર: 360°"], wedgeN: ["Wedge: {a}°", "टुकड़ा: {a}°", "ટુકડો: {a}°"],
  stBig: ["Too big: {d}° spills over", "बहुत बड़ा: {d}° ऊपर चढ़ा", "બહુ મોટો: {d}° ઉપર ચઢ્યો"],
  stSmall: ["Too small: {d}° left open", "बहुत छोटा: {d}° खुला रहा", "બહુ નાનો: {d}° ખુલ્લો રહ્યો"],
  stFit: ["Fits exactly!", "ठीक भरता है!", "બરાબર ભરે છે!"],
  selW: ["Picked: {n} of 3", "चुने: 3 में से {n}", "પસંદ: 3 માંથી {n}"], placedW: ["Placed: {n} of {m}", "रखे: {m} में से {n}", "મૂક્યા: {m} માંથી {n}"],
  tapCorner: ["Tap a corner dot", "शीर्ष के बिंदु को दबाओ", "શિરોબિંદુ ટેપ કરો"], notW: ["A corner is not {a}°", "शीर्ष {a}° का नहीं है", "શિરોબિંદુ {a}° નું નથી"],
  saySum: ["Add the angles. Type the sum.", "कोण जोड़ो। योग लिखो।", "ખૂણા ઉમેરો. સરવાળો લખો."],
  sayGap: ["Take the sum from 360°. Type the gap.", "360° में से योग घटाओ। खाली जगह लिखो।", "360° માંથી સરવાળો બાદ કરો. ખાલી જગ્યા લખો."],
  sayFit: ["Pick the angle in 10° steps. Press Place.", "10° के कदम में कोण चुनो। रखो दबाओ।", "10° ના પગલામાં ખૂણો પસંદ કરો. મૂકો દબાવો."],
  sayBuild: ["Set the wedge, then press Place.", "टुकड़ा चुनो, फिर रखो दबाओ।", "ટુકડો પસંદ કરો, પછી મૂકો દબાવો."],
  sayCorner: ["Tap a dot on the hexagon.", "षट्भुज पर एक बिंदु दबाओ।", "ષટ્કોણ પર એક બિંદુ ટેપ કરો."],
  sayWedges: ["Tap the wedges between A and D.", "A और D के बीच के टुकड़े दबाओ।", "A અને D વચ્ચેના ટુકડા ટેપ કરો."],
  sayPick: ["Look at the wedges. Pick an answer.", "टुकड़े देखो। उत्तर चुनो।", "ટુકડા જુઓ. જવાબ પસંદ કરો."],
  rSum: ["Yes! The angles add up to {s}°.", "सही! कोणों का योग {s}° है।", "સાચું! ખૂણાનો સરવાળો {s}° છે."],
  mSumGap: ["That is the gap. Add the angles first.", "यह खाली जगह है। पहले कोण जोड़ो।", "આ ખાલી જગ્યા છે. પહેલાં ખૂણા ઉમેરો."],
  mSum: ["Add each angle again. What is the sum?", "हर कोण फिर जोड़ो। योग क्या है?", "દરેક ખૂણો ફરી ઉમેરો. સરવાળો કેટલો?"],
  ansSum: ["The angles add up to {s}°.", "कोणों का योग {s}° है।", "ખૂણાનો સરવાળો {s}° છે."],
  rGap: ["Yes! 360° − {s}° = {g}°.", "सही! 360° − {s}° = {g}°।", "સાચું! 360° − {s}° = {g}°."],
  mGapSum: ["{s}° is the sum. Take it from 360°.", "{s}° योग है। इसे 360° में से घटाओ।", "{s}° સરવાળો છે. તેને 360° માંથી બાદ કરો."],
  mGap: ["Not yet. Work out 360° − {s}°.", "अभी नहीं। 360° − {s}° निकालो।", "હજી નહીં. 360° − {s}° કાઢો."],
  ansGap: ["The gap is {g}°.", "खाली जगह {g}° है।", "ખાલી જગ્યા {g}° છે."],
  mFits: ["A {g}° wedge fits! Full turn: 360°.", "{g}° का टुकड़ा भरा! पूरा चक्कर: 360°।", "{g}° નો ટુકડો ભર્યો! પૂરું ચક્કર: 360°."],
  rFit: ["A {g}° wedge closes the gap exactly.", "{g}° का टुकड़ा खाली जगह ठीक भरता है।", "{g}° નો ટુકડો ખાલી જગ્યા બરાબર ભરે છે."],
  mBigP: ["{a}° is too big: {d}° spills over.", "{a}° बहुत बड़ा: {d}° ऊपर चढ़ा।", "{a}° બહુ મોટો: {d}° ઉપર ચઢ્યો."],
  mSmallP: ["{a}° is too small: {d}° left open.", "{a}° बहुत छोटा: {d}° खुला रहा।", "{a}° બહુ નાનો: {d}° ખુલ્લો રહ્યો."],
  mSet: ["First set the wedge to {a}°.", "पहले टुकड़े को {a}° करो।", "પહેલાં ટુકડો {a}° કરો."],
  mFull: ["No room left. The turn is full.", "जगह नहीं बची। चक्कर भर गया।", "જગ્યા બાકી નથી. ચક્કર ભરાઈ ગયું."],
  mPlaced: ["Wedge placed. {g}° of gap left.", "टुकड़ा रखा। {g}° जगह बची।", "ટુકડો મૂક્યો. {g}° જગ્યા બાકી."],
  rTry: ["{a}° is {d}° bigger than the gap.", "{a}° खाली जगह से {d}° बड़ा है।", "{a}° ખાલી જગ્યા કરતાં {d}° મોટો છે."],
  ansTry: ["{a}° cannot fit: it is {d}° too big.", "{a}° नहीं भरेगा: यह {d}° बड़ा है।", "{a}° નહીં ભરે: તે {d}° મોટો છે."],
  rBuild: ["Six {a}° wedges close the hexagon!", "{a}° के छह टुकड़े षट्भुज बनाते हैं!", "{a}° ના છ ટુકડા ષટ્કોણ બનાવે છે!"],
  rCorner: ["A corner is {a}° + {b}° = {c}°.", "एक शीर्ष {a}° + {b}° = {c}° है।", "એક શિરોબિંદુ {a}° + {b}° = {c}° છે."],
  rWedges: ["{l} = {s}°.", "{l} = {s}°।", "{l} = {s}°."],
  mBetween: ["Look at the wedges between A and D.", "A और D के बीच के टुकड़े देखो।", "A અને D વચ્ચેના ટુકડા જુઓ."],
  mThree: ["Pick just three. Tap one to unpick.", "बस तीन चुनो। हटाने को दबाओ।", "બસ ત્રણ પસંદ કરો. હટાવવા ટેપ કરો."],
  ansWedges: ["These three wedges lie between A and D.", "ये तीन टुकड़े A और D के बीच हैं।", "આ ત્રણ ટુકડા A અને D વચ્ચે છે."],
  rPFit: ["Right! Only {g}° fits this gap.", "सही! इस खाली जगह में सिर्फ़ {g}° आता है।", "સાચું! આ જગ્યામાં ફક્ત {g}° આવે."],
  rPClose: ["Right! {g}° closes the gap.", "सही! {g}° खाली जगह भरता है।", "સાચું! {g}° ખાલી જગ્યા ભરે છે."],
  rPCount: ["Right! {n} wedges of {a}° make 360°.", "सही! {a}° के {n} टुकड़े 360° बनाते हैं।", "સાચું! {a}° ના {n} ટુકડા 360° બનાવે છે."],
  rPCorner: ["Right! A corner is {c}°, not {a}°.", "सही! शीर्ष {c}° है, {a}° नहीं।", "સાચું! શિરોબિંદુ {c}° છે, {a}° નહીં."],
  rPAod: ["Right! 180° is a straight angle.", "सही! 180° सरल कोण है।", "સાચું! 180° સરળ ખૂણો છે."],
  mPFit: ["Compare the wedge with the gap.", "टुकड़े की खाली जगह से तुलना करो।", "ટુકડાને ખાલી જગ્યા સાથે સરખાવો."],
  mPClose: ["Add it to the sum. Do you get 360°?", "इसे योग में जोड़ो। क्या 360° मिलता है?", "તેને સરવાળામાં ઉમેરો. શું 360° મળે?"],
  mPCount: ["Try {a}° again and again. Reach 360°?", "{a}° बार-बार जोड़ो। क्या 360° आता है?", "{a}° વારંવાર ઉમેરો. શું 360° આવે?"],
  mPCorner: ["Add the two angles at the corner.", "शीर्ष के दोनों कोण जोड़ो।", "શિરોબિંદુના બંને ખૂણા ઉમેરો."],
  mPAod: ["Add the three wedge angles.", "तीनों टुकड़ों के कोण जोड़ो।", "ત્રણેય ટુકડાના ખૂણા ઉમેરો."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  hG1: ["How many degrees make a full turn?", "पूरे चक्कर में कितने अंश होते हैं?", "પૂરા ચક્કરમાં કેટલા અંશ હોય?"],
  hG2: ["Add the angles. Take the sum from 360°.", "कोण जोड़ो। योग को 360° में से घटाओ।", "ખૂણા ઉમેરો. સરવાળો 360° માંથી બાદ કરો."],
  hG3: ["The angles add up to {s}°. Now 360° − {s}°.", "कोणों का योग {s}° है। अब 360° − {s}°।", "ખૂણાનો સરવાળો {s}° છે. હવે 360° − {s}°."],
  hS2: ["Add them one by one.", "एक-एक करके जोड़ो।", "એક-એક કરીને ઉમેરો."],
  hS3: ["Start with {a}° + {b}° = {c}°.", "{a}° + {b}° = {c}° से शुरू करो।", "{a}° + {b}° = {c}° થી શરૂ કરો."],
  hF1: ["Look at the red gap. How big is it?", "लाल खाली जगह देखो। वह कितनी बड़ी है?", "લાલ ખાલી જગ્યા જુઓ. તે કેટલી મોટી છે?"],
  hF2: ["Too big spills over. Too small leaves a gap.", "बड़ा ऊपर चढ़ता है। छोटा जगह छोड़ता है।", "મોટો ઉપર ચઢે છે. નાનો જગ્યા છોડે છે."],
  hF3: ["The gap is {g}°, so only {g}° fits.", "खाली जगह {g}° है, इसलिए सिर्फ़ {g}° आता है।", "ખાલી જગ્યા {g}° છે, તેથી ફક્ત {g}° આવે."],
  hT1: ["Press + until the wedge shows {a}°.", "जब तक टुकड़ा {a}° न दिखे + दबाओ।", "ટુકડો {a}° ન બતાવે ત્યાં સુધી + દબાવો."],
  hT2: ["Then press Place.", "फिर रखो दबाओ।", "પછી મૂકો દબાવો."],
  hT3: ["The red part is the spill-over.", "लाल भाग ऊपर चढ़ा हुआ भाग है।", "લાલ ભાગ ઉપર ચઢેલો ભાગ છે."],
  hB1: ["Every wedge is {a}°. Set it with + and −.", "हर टुकड़ा {a}° का है। + और − से चुनो।", "દરેક ટુકડો {a}° નો છે. + અને − થી પસંદ કરો."],
  hB2: ["Press Place again and again.", "बार-बार रखो दबाओ।", "વારંવાર મૂકો દબાવો."],
  hB3: ["Stop when no gap is left.", "जब खाली जगह न बचे, रुक जाओ।", "ખાલી જગ્યા ન રહે ત્યારે અટકો."],
  hC1: ["Tap a dot on the edge of the hexagon.", "षट्भुज के किनारे का बिंदु दबाओ।", "ષટ્કોણની કિનારી પરનું બિંદુ ટેપ કરો."],
  hC2: ["Two wedges meet at each corner.", "हर शीर्ष पर दो टुकड़े मिलते हैं।", "દરેક શિરોબિંદુ પર બે ટુકડા મળે છે."],
  hC3: ["Add the two wedge angles there.", "वहाँ दोनों टुकड़ों के कोण जोड़ो।", "ત્યાંના બંને ટુકડાના ખૂણા ઉમેરો."],
  hW1: ["A is on the left, D on the right.", "A बाईं ओर है, D दाईं ओर।", "A ડાબી બાજુ છે, D જમણી બાજુ."],
  hW2: ["Walk from A to D along the top.", "ऊपर से चलकर A से D तक जाओ।", "ઉપરથી ચાલીને A થી D સુધી જાઓ."],
  hW3: ["Three wedges lie between A and D.", "A और D के बीच तीन टुकड़े हैं।", "A અને D વચ્ચે ત્રણ ટુકડા છે."],
  hPf1: ["How big is the gap?", "खाली जगह कितनी बड़ी है?", "ખાલી જગ્યા કેટલી મોટી છે?"],
  hPf2: ["Compare the wedge with the gap.", "टुकड़े की खाली जगह से तुलना करो।", "ટુકડાને ખાલી જગ્યા સાથે સરખાવો."],
  hPf3: ["Bigger spills over. Smaller leaves a gap.", "बड़ा ऊपर चढ़ता है। छोटा जगह छोड़ता है।", "મોટો ઉપર ચઢે છે. નાનો જગ્યા છોડે છે."],
  hPc1: ["Which wedge makes the sum 360°?", "कौन-सा टुकड़ा योग को 360° बनाता है?", "કયો ટુકડો સરવાળો 360° બનાવે?"],
  hPc2: ["Add each choice to the angles.", "हर विकल्प को कोणों में जोड़ो।", "દરેક વિકલ્પ ખૂણામાં ઉમેરો."],
  hPc3: ["Gap = 360° − sum. Match the gap.", "खाली जगह = 360° − योग। मिलाओ।", "ખાલી જગ્યા = 360° − સરવાળો. મેળવો."],
  hPn2: ["Add the wedge angle again and again.", "टुकड़े का कोण बार-बार जोड़ो।", "ટુકડાનો ખૂણો વારંવાર ઉમેરો."],
  hPn3: ["Count how many reach 360°.", "गिनो कितने से 360° बनता है।", "ગણો કેટલાથી 360° બને."],
  hPo1: ["Look at the corner you tapped.", "जो शीर्ष दबाया उसे देखो।", "જે શિરોબિંદુ ટેપ કર્યું તે જુઓ."],
  hPa1: ["A, O and D: what do they make?", "A, O और D मिलकर क्या बनाते हैं?", "A, O અને D મળીને શું બનાવે?"],
  hPa2: ["Add the three wedge angles.", "तीनों टुकड़ों के कोण जोड़ो।", "ત્રણેય ટુકડાના ખૂણા ઉમેરો."],
  hPa3: ["180° is half of a full turn.", "180° पूरे चक्कर का आधा है।", "180° પૂરા ચક્કરનો અડધો છે."],
  wSum: ["{l} = {s}°", "{l} = {s}°", "{l} = {s}°"],
  wGap: ["360° − {s}° = {g}°", "360° − {s}° = {g}°", "360° − {s}° = {g}°"],
  wFit: ["A {g}° wedge fits exactly: no gap is left.", "{g}° का टुकड़ा ठीक भरता है: कोई खाली जगह नहीं बचती।", "{g}° નો ટુકડો બરાબર ભરે છે: કોઈ ખાલી જગ્યા રહેતી નથી."],
  wTry: ["{a}° − {g}° = {d}°: that is the spill-over.", "{a}° − {g}° = {d}°: यही ऊपर चढ़ा भाग है।", "{a}° − {g}° = {d}°: એ જ ઉપર ચઢેલો ભાગ છે."],
  wCount: ["360° ÷ {a}° = {n} wedges", "360° ÷ {a}° = {n} टुकड़े", "360° ÷ {a}° = {n} ટુકડા"],
  wClose: ["Only {g}° adds to {s}° to make 360°.", "सिर्फ़ {g}°, {s}° के साथ मिलकर 360° बनाता है।", "ફક્ત {g}°, {s}° સાથે મળીને 360° બનાવે છે."],
  wHex: ["6 × {a}° = 360°: the hexagon closes.", "6 × {a}° = 360°: षट्भुज बन जाता है।", "6 × {a}° = 360°: ષટ્કોણ બની જાય છે."],
  wCorner: ["{a}° + {b}° = {c}°, so a corner is not {a}°.", "{a}° + {b}° = {c}°, इसलिए शीर्ष {a}° का नहीं है।", "{a}° + {b}° = {c}°, તેથી શિરોબિંદુ {a}° નું નથી."],
  wStraight: ["180° is a straight angle, so AOD is a straight line.", "180° सरल कोण है, इसलिए AOD सीधी रेखा है।", "180° સરળ ખૂણો છે, તેથી AOD સીધી રેખા છે."]
});

var RR = [
  { steps: ["sum", "gap", "fit"], angs: [60, 60, 60, 60, 70], s0: -90, rot: 0 },
  { steps: ["try", "pick"], angs: [60, 60, 60, 60, 70], s0: -90, tryA: 70, pk: "fits", rot: 1 },
  { steps: ["gap", "fit", "pick"], angs: [60, 60, 60, 60, 60], s0: -90, pk: "count", rot: 2 },
  { steps: ["sum", "gap", "pick"], angs: [90, 90, 100], s0: -90, pk: "close", rot: 1 },
  { steps: ["build", "corner", "pick"], angs: [], unit: 60, hex: true, s0: 180, pk: "corner", rot: 2 },
  { steps: ["wedges", "pick"], angs: [60, 60, 60, 60, 60, 60], hex: true, s0: 180, pk: "aod", rot: 1 }
];
var CG = { O: [0, 0], R: 150, gs: 0 };
var WCOL = [{ f: "#CFE1F5", s: "#4E81B6" }, { f: "#FFE7B3", s: "#C4841D" }, { f: "#CDEBD2", s: "#2E8540" }, { f: "#DDDAFB", s: "#5B55E7" }, { f: "#CBEBEA", s: "#2A9D9D" }, { f: "#FBD9C6", s: "#E8743B" }];
var LTR = ["A", "B", "C", "D", "E", "F"];
var GOODC = { fill: C.goodPale, stroke: C.good, ink: C.goodDark }, BADC = { fill: "#FBE4DF", stroke: C.coral, ink: C.coralDark };

function sumOf(a) { return a.reduce(function (x, y) { return x + y; }, 0); }
function angsOf(r, w) { return r.angs.concat(w.add); }
function baseSum(r) { return sumOf(r.angs); }
function baseGap(r) { return 360 - baseSum(r); }
function gapOf(r, w) { return 360 - sumOf(angsOf(r, w)); }
function gapShown(r) { var gi = r.steps.indexOf("gap"); return gi < 0 || S.si > gi || S.closed; }
function sumShown(r) { var si = r.steps.indexOf("sum"); return si < 0 || S.si > si || S.closed; }
function rot3(o, k) { return [o[k % 3], o[(k + 1) % 3], o[(k + 2) % 3]]; }
function sectorD(c, R, a0, a1) {   /* a pie slice from angle a0 to a1 (degrees, clockwise), as a true circle arc */
  var p0 = polar(c, R, a0), p1 = polar(c, R, a1);
  return "M" + c[0].toFixed(1) + " " + c[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + R.toFixed(1) + " " + R.toFixed(1) + " 0 " + ((a1 - a0) > 180 ? 1 : 0) + " 1 " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z";
}
function triD(c, R, a0, a1) { return pathOf([c, polar(c, R, a0), polar(c, R, a1)]); }
function kindLabel(n) { return tr(n === 180 ? "kStraight" : n === 90 ? "kRight" : "kFull") + ", " + n + "°"; }
function geom(bw, bh) { var Lw = 580, R = Math.min((bh - 72) / 2 - 56, Lw / 2 - 56); return { cx: 36 + Lw / 2, cy: bh / 2, R: R, px: 36 + Lw + 36, pw: bw - 44 - (36 + Lw + 36) }; }
function chipL(g, x, y, text, o) { var wd = measure(text, T.micro) + 34; chip(g, x + wd / 2, y, text, o); return wd; }
function ghostOf(r, w, id) { return (id === "fit" && !w.placedFit) || id === "try" || id === "build" ? w.a : (id === "pick" && r.tryA ? r.tryA : 0); }

/* ---- actions ---- */
function setAng(w, d) { if (S.closed || w.placedFit) return; var v = clampN(w.a + d, 10, 180); if (v !== w.a) { w.a = v; sfx.tick(); } }
function keyType(k) {
  var w = S.w; if (S.closed) return;
  if (k === "back") { w.typ = w.typ.slice(0, -1); sfx.tick(); return; }
  if (w.typ.length >= 3 || (w.typ === "" && k === "0")) return;
  w.typ += k; sfx.tick();
}
function placeNew() {
  var w = S.w, r = roundOf(), id = stepId(), a = w.a, gap = gapOf(r, w);
  if (id === "build") {
    if (a !== r.unit) { softMiss(tr("mSet", { a: r.unit })); return; }
    if (gap <= 0) { softMiss(tr("mFull")); return; }
    w.add.push(a); var g2 = gapOf(r, w);
    if (g2 > 0) { sfx.pop(); say(tr("mPlaced", { g: g2 }), "good"); } else { sfx.ok(); say(tr("rBuild", { a: a }), "good"); }
    return;
  }
  if (id === "try") {
    if (a !== r.tryA) { softMiss(tr("mSet", { a: r.tryA })); return; }
    w.tried = true; sfx.miss(); say(tr(a > gap ? "mBigP" : "mSmallP", { a: a, d: Math.abs(a - gap) }), "miss"); return;
  }
  if (a === gap) { w.add.push(a); w.placedFit = true; sfx.ok(); say(tr("mFits", { g: gap }), "good"); }   /* an honest try that does not fit is not a wrong answer: it is shown, not scored */
  else { sfx.miss(); say(tr(a > gap ? "mBigP" : "mSmallP", { a: a, d: Math.abs(a - gap) }), "miss"); }
}

/* ---- the wheel ---- */
function labelAt(g, O, rad, ang, text, fill) { var p = polar(O, rad, ang); txt(g, text, p[0], p[1] + 11, { size: "micro", anchor: "middle", fill: fill || C.ink }); }
function drawWheel(g, G, r, w, id) {
  var O = [G.cx, G.cy], R = G.R, angs = angsOf(r, w), sum = sumOf(angs), gap = 360 - sum, gs = r.s0 + sum, tri = !!r.hex && sum === 360, i, st, e;
  CG.O = O; CG.R = R; CG.gs = gs; CG.tri = tri;
  el("circle", { cx: O[0], cy: O[1], r: R + 4, fill: "#fff", stroke: C.hair, "stroke-width": 3, "stroke-dasharray": "4 10" }, g);
  var ga = gap > 0 ? ghostOf(r, w, id) : 0;
  if (gap >= 360) el("circle", { cx: O[0], cy: O[1], r: R, fill: C.coral, "fill-opacity": 0.14, stroke: C.coral, "stroke-width": 4, "stroke-dasharray": "10 8" }, g);
  else if (gap > 0) el("path", { d: sectorD(O, R, gs, gs + gap), fill: C.coral, "fill-opacity": 0.22, stroke: C.coral, "stroke-width": 4, "stroke-dasharray": "10 8", "stroke-linejoin": "round" }, g);
  st = r.s0;
  for (i = 0; i < angs.length; i++) {
    e = st + angs[i];
    var sel = r.hex && w.sel && w.sel.indexOf(i) >= 0, hot = tri && w.corner != null && w.corner >= 0 && (i === w.corner || i === (w.corner + 5) % 6), col = WCOL[i % 6];
    el("path", { d: tri ? triD(O, R, st, e) : sectorD(O, R, st, e), fill: sel ? C.goodPale : hot ? C.warmPale : col.f, stroke: sel ? C.good : hot ? C.warm : col.s, "stroke-width": sel || hot ? 8 : 4, "stroke-linejoin": "round" }, g);
    st = e;
  }
  if (r.pk === "aod" && (id === "pick" || S.closed)) gline(g, polar(O, R, r.s0), polar(O, R, r.s0 + 180), C.purple, 8);
  st = r.s0; for (i = 0; i < angs.length; i++) { labelAt(g, O, R * 0.62, st + angs[i] / 2, angs[i] + "°"); st += angs[i]; }
  if (gap > 0 && gap < 360 && !ga) {   /* the red gap: its size is a "?" until the child has found it */
    var gt = gapShown(r) ? gap + "°" : "?";
    if (gap >= 40) labelAt(g, O, R * 0.6, gs + gap / 2, gt, C.coralDark); else { var q = polar(O, R + 40, gs + gap / 2); chip(g, q[0], q[1], gt, BADC); }
  }
  if (ga > 0) {
    var fits = ga === gap, over = ga - gap, under = gap - ga, q2;
    el("path", { d: sectorD(O, R, gs, gs + ga), fill: fits ? C.good : C.purple, "fill-opacity": fits ? 0.4 : 0.22, stroke: fits ? C.good : C.purple, "stroke-width": 5, "stroke-dasharray": fits ? null : "3 9", "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
    if (over > 0) {
      el("path", { d: sectorD(O, R, gs + gap, gs + ga), fill: C.coral, "fill-opacity": 0.55, stroke: C.coralDark, "stroke-width": 5, "stroke-linejoin": "round" }, g);
      q2 = polar(O, R + 40, gs + gap + over / 2); chip(g, q2[0], q2[1], over + "°", BADC);
    }
    if (under > 0) {
      el("path", { d: sectorD(O, R, gs + ga, gs + gap), fill: "none", stroke: C.coralDark, "stroke-width": 5, "stroke-linejoin": "round" }, g);
      q2 = polar(O, R + 40, gs + ga + under / 2); chip(g, q2[0], q2[1], under + "°", BADC);
    }
    labelAt(g, O, ga >= 40 ? R * 0.62 : R * 0.8, gs + ga / 2, ga + "°", C.purple);
  }
  if (r.hex) for (i = 0; i < 6 && r.pk === "aod"; i++) { var lp = polar(O, R + 36, r.s0 + 60 * i); txt(g, LTR[i], lp[0], lp[1] + 11, { size: "label", anchor: "middle", fill: C.accentDark }); }
  if (gap === 0 && r.pk !== "aod") {   /* the full turn is marked */
    el("circle", { cx: O[0], cy: O[1], r: R + 14, fill: "none", stroke: C.good, "stroke-width": 8 }, g);
    chip(g, O[0], O[1] + 48, "360°", GOODC);
  }
  pointDot(g, O, "O", { dx: -40, dy: -14 });
}

/* ---- panels ---- */
function keypad(g, G, bh, off, backOff) {
  var gap = 8, kw = (G.pw - 5 * gap) / 6, y1 = bh - 144 - 112, keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0", "back"];
  keys.forEach(function (key, n) {
    var x = G.px + (n % 6) * (kw + gap), y = n < 6 ? y1 : y1 + 112;
    if (key === "back") mkIconBtn(g, "k:back", "delete", x, y, kw, 104, function (gg, cx, cy, col) {
      el("path", { d: "M" + (cx - 22) + " " + cy + " L" + (cx - 6) + " " + (cy - 16) + " H" + (cx + 22) + " V" + (cy + 16) + " H" + (cx - 6) + " Z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg);
      el("path", { d: "M" + (cx - 2) + " " + (cy - 7) + " l12 14 M" + (cx + 10) + " " + (cy - 7) + " l-12 14", stroke: col, "stroke-width": 5, "stroke-linecap": "round" }, gg);
    }, null, function () { keyType("back"); }, { kind: "ghost", disabled: off || backOff });
    else bbtn(g, "k:" + key, key, x, y, kw, 104, key, function () { keyType(key); }, { kind: "ghost", size: "xl", disabled: off });
  });
}
function typedPanel(g, G, bh, r, w, id) {
  var px = G.px, ok = S.closed && !S.revealed, line;
  if (id === "sum") line = r.angs.join(" + ") + " = ?"; else line = "360° − " + baseSum(r) + "° = ?";
  txt(g, line, px, 66, { size: "prompt", fill: C.ink, maxw: G.pw, sizes: ["prompt", "label", "micro"] });
  el("rect", { x: px, y: 88, width: 360, height: 104, rx: 20, fill: ok ? C.goodPale : "#fff", stroke: ok ? C.good : C.accent, "stroke-width": 4 }, g);
  if (w.typ) txt(g, w.typ + "°", px + 180, 158, { size: "xl", anchor: "middle", fill: ok ? C.goodDark : C.ink, maxw: 330, sizes: ["xl", "prompt"] });
  else txt(g, "?", px + 180, 158, { size: "xl", anchor: "middle", fill: C.hair });
  if (id === "gap") chipL(g, px + 392, 140, tr("sumW", { s: baseSum(r) }));
  keypad(g, G, bh, S.closed, !w.typ);
}
function fitPanel(g, G, bh, r, w, id) {
  var px = G.px, gap = gapOf(r, w), off = S.closed || (id === "fit" && w.placedFit) || (id === "build" && gap <= 0), y = 240, m = r.steps.indexOf("build") >= 0 ? 6 : 0;
  txt(g, tr("wedgeA"), px, 64, { size: "micro", weight: REG, fill: C.inkSoft });
  stepper(g, "ang", px, 78, 360, 104, w.a + "°", function () { setAng(w, -10); }, function () { setAng(w, 10); }, { off: off, minusOff: w.a <= 10, plusOff: w.a >= 180 });
  bbtn(g, "place", "Place", px + 384, 78, G.pw - 384, 104, tr("place"), placeNew, { kind: "primary", size: "prompt", disabled: off });
  if (id === "build") { chipL(g, px, y, tr("placedW", { n: w.add.length, m: m })); y += 62; }
  if (gapShown(r) && gap > 0) { chipL(g, px, y, tr("gapW", { g: gap })); y += 62; }
  if (id !== "build" && gap > 0) {
    var d = Math.abs(w.a - gap);
    if (w.a === gap) chipL(g, px, y, tr("stFit"), GOODC); else chipL(g, px, y, tr(w.a > gap ? "stBig" : "stSmall", { d: d }), BADC);
    y += 62;
  }
  if (gap === 0) chipL(g, px, y, tr("fullW"), GOODC);
}
function pickChips(g, G, r, w) {
  var px = G.px, y = 96, put = function (t, o) { chipL(g, px, y, t, o); y += 62; };
  if (r.pk === "fits") { put(tr("gapW", { g: baseGap(r) })); put(tr("wedgeN", { a: r.tryA }), BADC); }
  else if (r.pk === "close") put(tr("sumW", { s: baseSum(r) }));
  else if (r.pk === "count") { put(tr("fullW"), GOODC); put(tr("wedgeN", { a: r.angs[0] })); }
  else put(tr("wedgeN", { a: r.unit || r.angs[0] }));
}
function cornerEq(r, w) { var an = angsOf(r, w), c = w.corner; return { a: an[(c + 5) % 6], b: an[c], c: an[(c + 5) % 6] + an[c] }; }
function cornerPanel(g, G, r, w) {
  var px = G.px;
  if (w.corner < 0) { chipL(g, px, 120, tr("tapCorner")); return; }
  var q = cornerEq(r, w);
  txt(g, q.a + "° + " + q.b + "° = " + q.c + "°", px, 150, { size: "xl", fill: C.ink, maxw: G.pw, sizes: ["xl", "prompt", "label"] });
  chipL(g, px, 214, tr("notW", { a: q.a }), GOODC);
}
function wedgesPanel(g, G, r, w) {
  var px = G.px, sel = w.sel.slice().sort(function (a, b) { return a - b; }), an = angsOf(r, w);
  chipL(g, px, 90, tr("selW", { n: sel.length }));
  if (sel.length) txt(g, sel.map(function (i) { return an[i] + "°"; }).join(" + ") + (sel.length === 3 ? " = " + sum3(an, sel) + "°" : ""), px, 168, { size: "prompt", fill: C.ink, maxw: G.pw, sizes: ["prompt", "label", "micro"] });
  bbtn(g, "reset", "Reset", px, 224, 300, 104, tr("reset"), function () { w.sel = []; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: S.closed || !w.sel.length });
}
function sum3(an, sel) { return sel.reduce(function (s, i) { return s + an[i]; }, 0); }
function wedgeOk(sel) { var s = sel.slice().sort(function (a, b) { return a - b; }).join(); return s === "0,1,2" || s === "3,4,5"; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { add: [], a: 30, typ: "", placedFit: false, tried: false, corner: -1, sel: [], drag: false }; },
  onStep: function (r, id, w) { w.typ = ""; },
  task: function (r, id, w) {
    if (id === "sum") return tr("tSum");
    if (id === "gap") return tr("tGap");
    if (id === "fit") return tr("tFit");
    if (id === "try") return tr("tTry", { a: r.tryA });
    if (id === "build") return tr("tBuild", { a: r.unit });
    if (id === "corner") return tr("tCorner");
    if (id === "wedges") return tr("tWedges");
    var k = { fits: "pFits", close: "pClose", count: "pCount", corner: "pCorner", aod: "pAod" }[r.pk];
    return tr(k, { a: r.pk === "fits" ? r.tryA : r.angs[0] || r.unit, g: baseGap(r) });
  },
  say: function (r, id) { return id === "sum" ? tr("saySum") : id === "gap" ? tr("sayGap") : id === "fit" || id === "try" ? tr("sayFit") : id === "build" ? tr("sayBuild") : id === "corner" ? tr("sayCorner") : id === "wedges" ? tr("sayWedges") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "sum" || id === "gap") return w.typ.length > 0;
    if (id === "fit") return w.placedFit;
    if (id === "try") return w.tried;
    if (id === "build") return gapOf(r, w) === 0;
    if (id === "corner") return w.corner >= 0;
    if (id === "wedges") return w.sel.length === 3;
    return true;
  },
  judge: function (r, id, w) {
    var v = parseInt(w.typ, 10);
    if (id === "sum") return v === baseSum(r) ? null : { kind: v === baseGap(r) ? "gapFirst" : "add" };
    if (id === "gap") return v === baseGap(r) ? null : { kind: v === baseSum(r) ? "sum" : "other" };
    if (id === "wedges") return wedgeOk(w.sel) ? null : { kind: "between" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "sum") w.typ = String(baseSum(r));
    if (id === "gap") w.typ = String(baseGap(r));
    if (id === "fit" && !w.placedFit) { w.a = gapOf(r, w); w.add.push(w.a); w.placedFit = true; }
    if (id === "try") w.tried = true;
    if (id === "build") while (gapOf(r, w) > 0) w.add.push(r.unit);
    if (id === "corner" && w.corner < 0) w.corner = 1;
    if (id === "wedges") w.sel = [0, 1, 2];
  },
  pick: function (r) {
    var gap = baseGap(r), o, ai, out;
    if (r.pk === "fits") {
      o = [tr("oFit"), tr("oBig", { d: Math.abs(r.tryA - gap) }), tr("oSmall", { d: Math.abs(r.tryA - gap) })];
      ai = r.tryA === gap ? 0 : r.tryA > gap ? 1 : 2; out = rot3([o[ai], o[(ai + 1) % 3], o[(ai + 2) % 3]], r.rot);
      return { opts: out, ans: o[ai] };
    }
    if (r.pk === "close") { o = [gap + "°", (gap + 10) + "°", (gap - 10) + "°"]; return { opts: rot3(o, r.rot), ans: o[0] }; }
    if (r.pk === "count") { var n = 360 / r.angs[0]; o = [(n - 2) + "", n + "", (n + 2) + ""]; return { opts: o, ans: o[1] }; }
    if (r.pk === "corner") { o = [2 * r.unit + "°", r.unit + "°", "90°"]; return { opts: rot3(o, r.rot), ans: o[0] }; }
    var s3 = r.angs[0] + r.angs[1] + r.angs[2]; o = [kindLabel(s3), kindLabel(90), kindLabel(360)];
    return { opts: rot3(o, r.rot), ans: o[0] };
  },
  truth: function (r) { return r.pk ? ENG.pick(r).ans : baseGap(r) + "°"; },
  msg: function (r, id, kind, j) {
    var s = baseSum(r), g = baseGap(r);
    if (id === "sum") return kind === "right" ? tr("rSum", { s: s }) : kind === "ans" ? tr("ansSum", { s: s }) : tr(j && j.kind === "gapFirst" ? "mSumGap" : "mSum");
    if (id === "gap") return kind === "right" ? tr("rGap", { s: s, g: g }) : kind === "ans" ? tr("ansGap", { g: g }) : tr(j && j.kind === "sum" ? "mGapSum" : "mGap", { s: s });
    if (id === "fit") return tr("rFit", { g: g });
    if (id === "try") return kind === "ans" ? tr("ansTry", { a: r.tryA, d: r.tryA - g }) : tr("rTry", { a: r.tryA, d: Math.abs(r.tryA - g) });
    if (id === "build") return tr("rBuild", { a: r.unit });
    if (id === "corner") { var q = cornerEq(r, S.w); return tr("rCorner", { a: q.a, b: q.b, c: q.c }); }
    if (id === "wedges") return kind === "miss" ? tr("mBetween") : kind === "ans" ? tr("ansWedges") : tr("rWedges", { l: "60° + 60° + 60°".replace(/60/g, r.angs[0]), s: r.angs[0] + r.angs[1] + r.angs[2] });
    if (kind === "ans") return tr("ansPick");
    var ok = kind === "right", k = r.pk;
    if (k === "fits") return ok ? tr("rPFit", { g: g }) : tr("mPFit");
    if (k === "close") return ok ? tr("rPClose", { g: g }) : tr("mPClose");
    if (k === "count") return ok ? tr("rPCount", { n: 360 / r.angs[0], a: r.angs[0] }) : tr("mPCount", { a: r.angs[0] });
    if (k === "corner") return ok ? tr("rPCorner", { c: 2 * r.unit, a: r.unit }) : tr("mPCorner");
    return ok ? tr("rPAod") : tr("mPAod");
  },
  hints: function (r, id) {
    var s = baseSum(r), g = baseGap(r);
    if (id === "sum") return [tr("hG1"), tr("hS2"), tr("hS3", { a: r.angs[0], b: r.angs[1], c: r.angs[0] + r.angs[1] })];
    if (id === "gap") return [tr("hG1"), tr("hG2"), tr("hG3", { s: s })];
    if (id === "fit") return [tr("hF1"), tr("hF2"), tr("hF3", { g: g })];
    if (id === "try") return [tr("hT1", { a: r.tryA }), tr("hT2"), tr("hT3")];
    if (id === "build") return [tr("hB1", { a: r.unit }), tr("hB2"), tr("hB3")];
    if (id === "corner") return [tr("hC1"), tr("hC2"), tr("hC3")];
    if (id === "wedges") return [tr("hW1"), tr("hW2"), tr("hW3")];
    var k = r.pk;
    if (k === "fits") return [tr("hPf1"), tr("hPf2"), tr("hPf3")];
    if (k === "close") return [tr("hPc1"), tr("hPc2"), tr("hPc3")];
    if (k === "count") return [tr("hG1"), tr("hPn2"), tr("hPn3")];
    if (k === "corner") return [tr("hPo1"), tr("hC2"), tr("hC3")];
    return [tr("hPa1"), tr("hPa2"), tr("hPa3")];
  },
  working: function (r) {
    var s = baseSum(r), g = baseGap(r), k = r.pk, st = r.steps;
    if (k === "aod") { var s3 = r.angs[0] * 3; return [tr("wSum", { l: [r.angs[0], r.angs[0], r.angs[0]].join("° + ") + "°", s: s3 }), tr("wStraight")]; }
    if (k === "corner") return [tr("wHex", { a: r.unit }), tr("wCorner", { a: r.unit, b: r.unit, c: 2 * r.unit })];
    var out = [tr("wSum", { l: r.angs.join(" + "), s: s }), tr("wGap", { s: s, g: g })];
    if (k === "fits") out.push(tr("wTry", { a: r.tryA, g: g, d: r.tryA - g }));
    else if (k === "count") out.push(tr("wCount", { a: r.angs[0], n: 360 / r.angs[0] }));
    else if (k === "close") out.push(tr("wClose", { g: g, s: s }));
    else out.push(tr("wFit", { g: g }));
    return out;
  },
  snap: function (r, w, id) {
    var an = angsOf(r, w), o = { cardIndex: S.i, placedAngles: an.slice(), newAngle: w.a, wedgesPlaced: w.add.length };
    if (r.angs.length && sumShown(r)) o.sum = baseSum(r);
    if (gapShown(r)) o.gap = gapOf(r, w);
    if (id === "fit" || id === "try" || S.closed) o.fits = w.a === gapOf(r, w);
    if (r.hex) { o.cornerTapped = w.corner; o.wedgesPicked = w.sel.slice(); }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "sum") w.typ = String(baseSum(r));
    else if (id === "gap") w.typ = String(baseGap(r));
    else if (id === "fit") { w.a = gapOf(r, w); if (!w.placedFit) { w.add.push(w.a); w.placedFit = true; } }
    else if (id === "try") { w.a = r.tryA; w.tried = true; }
    else if (id === "build") { w.a = r.unit; while (gapOf(r, w) > 0) w.add.push(r.unit); }
    else if (id === "corner") w.corner = 1;
    else if (id === "wedges") w.sel = [0, 1, 2];
  },
  wrong: function (r, id, w) {
    if (id === "sum") w.typ = String(baseSum(r) + 10);
    if (id === "gap") w.typ = String(baseSum(r));
    if (id === "wedges") w.sel = [0, 1, 3];
  },
  introArt: function (g, x, y, w, h) {
    var O = [x + w / 2, y + h / 2], R = 120, st = -90, i, a = [60, 60, 60, 70, 50];
    for (i = 0; i < a.length; i++) { el("path", { d: sectorD(O, R, st, st + a[i]), fill: WCOL[i].f, stroke: WCOL[i].s, "stroke-width": 4 }, g); st += a[i]; }
    pointDot(g, O, "O", { dx: -40, dy: -14 });
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId();
    if (kind === "up" || kind === "cancel") w.drag = false;
    if (name === "ghost") {
      if (kind === "down") w.drag = true;
      else if (kind === "move" && w.drag) {
        var rel = nrm360(angOf(CG.O, [x, y]) - CG.gs); if (rel > 270) rel = 0; else if (rel > 180) rel = 180;
        var v = clampN(Math.round(rel / 10) * 10, 10, 180); if (v !== w.a) { w.a = v; sfx.tick(); }
      }
    } else if (kind === "up" && !moved) {
      var m;
      if (id === "corner" && (m = /^vtx(\d)$/.exec(name))) { w.corner = +m[1]; sfx.pop(); var q = cornerEq(roundOf(), w); say(tr("rCorner", { a: q.a, b: q.b, c: q.c }), "info"); }
      else if (id === "wedges" && (m = /^wedge(\d)$/.exec(name))) {
        var i = +m[1], at = w.sel.indexOf(i);
        if (at >= 0) { w.sel.splice(at, 1); sfx.tick(); } else if (w.sel.length >= 3) { softMiss(tr("mThree")); } else { w.sel.push(i); sfx.pop(); }
      }
    }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pick = isPick(id), G = geom(bw, bh), O = [G.cx, G.cy], R = G.R, i, angs = angsOf(r, w);
    drawWheel(g, G, r, w, id);
    if (id === "sum" || id === "gap") typedPanel(g, G, bh, r, w, id);
    else if (id === "fit" || id === "try" || id === "build") fitPanel(g, G, bh, r, w, id);
    else if (id === "corner") cornerPanel(g, G, r, w);
    else if (id === "wedges") wedgesPanel(g, G, r, w);
    else pickChips(g, G, r, w);
    /* ---- handles go LAST ---- */
    if (!S.closed && (id === "fit" || id === "try" || id === "build") && ghostOf(r, w, id) > 0 && gapOf(r, w) > 0 && !(id === "fit" && w.placedFit)) {
      var hp = polar(O, R, CG.gs + w.a), hg = grp(g, { "data-drag": "ghost" });
      el("circle", { cx: hp[0], cy: hp[1], r: 52, fill: "transparent" }, hg);
      el("circle", { cx: hp[0], cy: hp[1], r: 17, fill: "#fff", stroke: C.purple, "stroke-width": 6 }, hg);
    }
    if (CG.tri && (id === "corner" || (pick && r.pk === "corner"))) for (i = 0; i < 6; i++) {
      var vp = polar(O, R, r.s0 + 60 * i), vg = grp(g, { "data-drag": "vtx" + i });
      el("circle", { cx: vp[0], cy: vp[1], r: 52, fill: "transparent" }, vg);
      el("circle", { cx: vp[0], cy: vp[1], r: 15, fill: w.corner === i ? C.warm : C.accent, stroke: "#fff", "stroke-width": 4 }, vg);
    }
    if (id === "wedges" && !S.closed) {
      var st = r.s0; for (i = 0; i < 6; i++) { var wg = grp(g, { "data-drag": "wedge" + i }); el("path", { d: triD(O, R, st, st + angs[i]), fill: "transparent" }, wg); st += angs[i]; }
    }
  },
  geo: function () {
    var w = S.w, r = roundOf();
    return { O: CG.O, R: CG.R, gs: CG.gs, a: w.a, add: w.add.slice(), s0: r.s0, ghost: [CG.O[0] + CG.R * Math.cos((CG.gs + w.a) * D2R), CG.O[1] + CG.R * Math.sin((CG.gs + w.a) * D2R)] };
  },
  pillKeys: { saySum: 0, sayGap: 0, sayFit: 0, sayBuild: 0, sayCorner: 0, sayWedges: 0, sayPick: 0,
    rSum: { s: 310 }, mSumGap: 0, mSum: 0, ansSum: { s: 310 }, rGap: { s: 280, g: 80 }, mGapSum: { s: 280 }, mGap: { s: 280 }, ansGap: { g: 130 },
    mFits: { g: 130 }, rFit: { g: 130 }, mBigP: { a: 180, d: 130 }, mSmallP: { a: 100, d: 130 }, mSet: { a: 60 }, mFull: 0, mPlaced: { g: 300 },
    rTry: { a: 70, d: 20 }, ansTry: { a: 70, d: 20 }, rBuild: { a: 60 }, rCorner: { a: 60, b: 60, c: 120 }, rWedges: { l: "60° + 60° + 60°", s: 180 },
    mBetween: 0, mThree: 0, ansWedges: 0, rPFit: { g: 130 }, rPClose: { g: 130 }, rPCount: { n: 6, a: 60 }, rPCorner: { c: 120, a: 60 }, rPAod: 0,
    mPFit: 0, mPClose: 0, mPCount: { a: 60 }, mPCorner: 0, mPAod: 0, ansPick: 0,
    hG1: 0, hG2: 0, hG3: { s: 280 }, hS2: 0, hS3: { a: 90, b: 90, c: 180 }, hF1: 0, hF2: 0, hF3: { g: 130 }, hT1: { a: 70 }, hT2: 0, hT3: 0,
    hB1: { a: 60 }, hB2: 0, hB3: 0, hC1: 0, hC2: 0, hC3: 0, hW1: 0, hW2: 0, hW3: 0,
    hPf1: 0, hPf2: 0, hPf3: 0, hPc1: 0, hPc2: 0, hPc3: 0, hPn2: 0, hPn3: 0, hPo1: 0, hPa1: 0, hPa2: 0, hPa3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "gap_closer" });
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
