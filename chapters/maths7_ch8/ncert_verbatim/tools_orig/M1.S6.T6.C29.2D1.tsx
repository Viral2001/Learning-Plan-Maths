// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch8_viral_newtools/class7_ch8_unit_square_product_maker.html ("Unit Square Product Maker", M1.S6.T6.C29.2D1; the HTML's own id was class7_ch8_unit_square_product_maker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M1.S6.T6.C29.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Unit Square Product Maker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Unit Square Product Maker"></svg>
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
/* Unit Square Product Maker · M1.S6.T6.C29.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 8 Working with Fractions.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRi4fAABXRUJQVlA4ICIfAADQ/QCdASrQAuABPnk8mUmkrSgopRWZaaAPCWdu1M7j1/3yvnT3SA56HZ7XmwcVmNUShT0bhk7v8f/MP7npx7E/Peav8R33v+367P/H6ZnSA/nnog80rTq/4Z6lP7d+uX6aPrSaZb7s9EHs5ne8fvl8p5+X8KzfD89pQvowPLaNElghI0COZDfHgfr+nGzT4YVJ1PFfSVPvq3usYmNPMgZXh8W5sqCPzrJ60E/zE3IIGrE3IIGqouXaO5Cch1ieyMOaz/7ObU2yVBSrZbZ9t35Q9s6DIXNCMkVOeTktt6qRsg8qly6fkxYm5A/3ivg6/UvlO69R+rHWML0nAGzKyu3O26jn2ofA4P/59P4mznJhtx8DKeFLcpjLvkS4H7htmKjUfrMEesGetZlBDN3uiKNPBOchf+8Dj/4T0E7LEffqfxv9tj9e2kntG3dQrBOcBDvApSqoDg54DyDJ6hmqXLVA5zpm7YNGxT9LaxxUfxprbkItD//i8f1y+af9iwP/ocijtgf0qYYc3l5dJ1mPLtG+0EgKfGVXsKbEJ7Dq+jmrpZUIfv+F1Ljc4Ailmvzh+QtB+LT44yX1LyWLlCp8kXj/+k13VwtZmVZ9QMcQPCsxhD96GNCCURhisMuKdMi2T0eTJuhljnEQR9aJcJGh7+75o0GUE2S1SFuuN9GahzH5e/edMDIp+1zeTY9Rt1x9QGrFoym9O2l/aEZ0pTV6Hf/CBcaeYqr7uS1mbIKnPNku7bMiJ0NjH3sCUk1VQLXI/WHeFW2DWiAObvbmx9jky+ge0M3SscR+0Q+GU2pJct3U1tsFUr/8a0mbNNvp4ba43RjItlTzi/Zxaw1HzMpN0cOCMx2ySqKlxvcFUAVZOKUkOm7hkaJ0X0mXZsbAt5zFwKDNNmiOgyAuO5PpnEVGYINOAV5Nz1LzU6OtU1KsEakzychn6rJWAFEZWR+rmLhDZ53N9+BbKpEuBr3imsxDf3AqenJ1Z3NByvuOdHJzSMIVLpubJQAFAnlK/PW15ZBNwp/b1v62zkEn9ZCofW7VwCv3XsJXGs7VQc9hVd0+RayA4eiiccAbUE3Hsfz1V1u9gRYH4EWxZlna7S9esdrpPDIftfsQkwxaDLd9oVG5Ng0sPf+2dFzohmxeJosP7ntox7IRpnyNVOM6fRkZg+LO6HyXcsA/8idu/mVWpcDU1WlLLyrm/IDs05mHzYT1SP+q9w47YdH1NdPZmQcErXpK98erS4dpNsR/13BLzJhtgfBXYgivgiEt+lGG+QBDskCPWhFzj/zFmHtP9D+gXneoyn37sCbhAA1qYWpC+RaF6wPl463LtzxzK/vIVxUivsnARQWoTNLaxXMvdRQACpumVJvVhDs5qto4Xcsg2H2SYW3V7tynIhphqnq4DW/vX7OAYv6lJUv7q3mmcOarHb4nGIWFmskMWBDU42Dwb3+15znTKPP4YU3ylJ59FzPnbUDaMIKV6I03NclBFscVZa6vBBZDGjggLPimlAj2gGNbNho22yrghbvIB7518Ujzm2lq151mTy+E989uISo4To8LtR4lo3bcarQNU70ww1noMkEVeYtnaPoqUoz76+ziElecDnyoTopVdkuvpD23HmypmHFDN9tfOAHVSqR+N1x2O2F+nxKOXzomwmr1UYOZDoeP1XSQo9G8YZMF0fnEb/yG4laE8NbHw9IjrRQ99PeKMuX3oHKJIBRguJjqbcE5zPgXgKfdNEzn+N7xuNQ5Emjj56k9sr5JDhzm8qY0N8183Knz+h/vAHFMWpuaGWC+QXkBiUpnwFVkcC09Pjm1Pkuny3EI3NIDmGsx6rrdOcHItxwnHviM/HxFTmQihz7jJZd0+OHQHsZCaTf9OhUnG+wkEF0SzpyWfKJIDWL0gM5CqcBTCJSAMHEd5xQi7zo3ngPIy/lkRiae7Ja2kYtvQcsgm50GP/EElF8W9N9XFDpbCA9pbAEonv7CW8z0dLktebPHaZw/K8DjyTMeM9FBnO94E0iZ2+iwyF+viq80EeoybVis7ZQ4zlEZK4dZOkvtOBcJJNVB5pJD80OOh8ZtSOe6GDtDOUVp0CsXoVR3r8Tvz9N3z2FpSLapvhW1djJXe2xNfY5j4p9mYMpbXMYh9e9qH+ww5x0esor9CdcVFhOLYQigCcPg546D5cfZg5vhWFkRGprjtzs/AQ4ZULA4pILH5DohYTHjHi9b0u0PFiWbeL6aNvetJ1BmvAQUchmt4tqCCkOoylhQ4egw6E5ObpsNlBGdtL7yPyGXM5YGLfAS0982wvoEvdJcuKj6ZaqqQ9wH+L+zbM/cUSP+l6M7SArn2dBVztxr3q4PHtnIBiOTXAq7P2go8Yo0ItZ/zICICgZOAT8jARqVi4kbxbd7hENdgM/XzN83vZOSS9EFDF7XGeu8Bi4bFoUi7eBTkjtwDK9+xrgNa85wChm0z367eziiFXnchZad1TFfnGphmf9S6FaLEXpNfbhSASepee+5ikctyxRsHFUT3MIjvCV+1tLD0t4/RFCOTe/vXPiQrkvpDIGiQ6LwmXv8SqmmQQFBYO2hLNCe1BUn5YrinSe5epVX3IZ+CnrQQ6T148A+Bgc65mP3vX4XWgldDT/ScBftZhHZRIQFPiuezbODiqJ/mJuOTWXDyxXMHAtWvUo/29dWV/UYmVSOb8r8Hv+52k9aCZJEzuWE3Xq94XZA7PMVG2Mk31P7xL9hF5/KwAD+z5yFLWt2ZVlY/OPdiORqobSAna/vD1XA+HWRbAA5ION3pPwjzNP2IsTzRu63PweTSL/g/+xvyiheDlbUCGt9wHP1lL9dGQKamb4scH4cT09ycPw2JIGwrBrM3AoSOewdxpEUfqZE6KGbBC1hisXDfbj7jrKdp707Q7gHeVeb2yKUyim2DG8/OS3aSpZbM9mPAtVO4w2tEyunmnVE01YXQk6dyzR6xYHjNZOBHyHqAjKHOc9vX4HvyNSjG1CF5gNGnCcf0HFZI2rcMIi4gJFKXTNnmVNIyxeavGsZ7Er1K3Z7PF1RJ3IhpkqLFK+k4oV8QHM/o4wg+/gpQBppNeRTgAV7eBKMHxQOyZugS+KhVuC8C1V3TChFFDpToylO8ODdN9w2vCiiSa8PmulqX4BeY4LtCbml/A/llop+FrbjRjVUQROyC2ghg1pVjESZkQbKfDyU9UADkIrxq05Z5JkvVcg/8efpQdlH/5u8eUnoikTOTF/DHtdcLeAa8sy5a5tv3aYcHdiIj1yR17rcEJ8rayvLyX8aHEqjX0n6k7Sa9ma+T0HJgAdR1YfkOQpeTXncrlJSIZK/MeWUExqvy7CQwTsoCJZGtzyN9eGas41Qufpg0gGXDbLHr+g689sOA165G46mDvGExiTXeyeniSfu2TuBk5+M5k0KlBoMlWrfBr/CwioqQAS6ILY5zEIHtE9q8bZhsaCqnUEwhCRDmFXcdnEgteDjpH7/WKsYgsQ9sLcKK8MDUcVuSWgCYZGOvVp7NTS8SXl8lsqHPuPBPgzsCpmALXXbwdccpL5EZC/BwgDELpnrW8SROOpL2jq754+bsDzrt5jMmnp5/q/hrRrWnBTkhkhC5Oy40YqgZuF0dBlywA0tLKIXi/0g+alPDrCjkTHaFhC31V6n+CVwZy5zMR5PCjHU7dejdPjl2su1oUAMrZdCVFnjc7kntQa9JyBffIHXc07A1wHxa1orT5VPBuSRgQzfrZ7UK/v+SgYkWRfDafB/GTcHoQ4pejKB4ddPc3aaNiP4ck2fpSzOXQ4PBChWGdTqK+knMuMlqFsZ5DMrstwL9g8sRKjePW78I+avJUthKBT01Ti6fjdQpfBGwFiHCoD8hEYcIUlqfZJvEAbPl9lQjeClXxKI6ya4kG4Fhgb4JdclBldEfT0TT2Y8O0emBzTP27FzSH0S2gJbw/8Az/B6qLaAD4M7+RE0ia8HUxBX5NmdVwW/RwwQBa5hrxS6bNbR+NVFxgChxrCD2iL6mCn2KqClLKzKxtgXHDYf/7UeuxVG8eCxJOFzlpZB1m+5NW95BjnC3kfGXOHCbEwY8AEsEbsi6K+2uNz1CVaQDh2oLg+tZrOdgiVRdvRDL+PuU9ZtSkfUmv06HyhoWnmqDgOwtN0uTv4pN1Kmaq6dVfcIrd3XfHtuMJ8GMZoV7EFVKQl41ffdThDIEQSe0uW5zvmSxp7jV+ltO/cD7DrIa/aSBQib9MUAKGeiXjI0bfp0o+rriUdYGalwuOzqGIFIuw5940R+vs9jpI7ld7Hfcm8lDV4HvEmmJMfqK4UsoO1pHO2qLWrFMGvyQDHHIb5RqOhIYUubfu/DIjLoTO9wBu5y14OsmFIUzbv8y6qgZr5t9ywY4H+5XHZgy8kjMQtmZpIuJ2JEhXR4KFh4JxzVNg1zHP0TPhtt4jGB4iSrNiQRNK88wa3oukblUWIMbLPhc/ie7kTmO5Pdc1MlXrCQOU/KkQuzH+gt4iXxxUFb+Rs1TaM/14RnMBjMt0lmJ/tjJU8ECm0cGc3xmHu1uph/JZ9GSN55lkCSUVMUvmsFF4YKn7QSXGnOyXmIpx+58nj0A4KneqZilh952l4xYtp7R8BTtlfnzaLX/fy806pvYxNHajWtLHPCgIzJJ+UVnqSdYnAxfSzH3SKlLtaH+GdBE/+8N9uYWX3RiYt29y+EfQzHWdZnD+REx1h/+q8KD3fqsZLvHRyiu5cHJ3EUh+zBKE0U0QoWYsWd0GceGKvqKTvsEQQcPp9sHPviyQOx6JQuwdZmVnJdwlPi6n6rr/KcyJWnjPdqECCsGXnTh9nMWVw7yuF+5905/7Zj5v/m6kLrJ3RR7dD99jl491yK9HEO5oZTgtHRqiwoRxM/ztlyCeXCW4xEbmW6zqFb5GDhM160/HlK67QQ/RuSSbBTcoQNrZbqCOCo9Ub0m7ZKcLY8qM3+rIa3dHB2J5FhqyZodOpSQf8VAObVOxaC+jYlnEZFJAYWpGs5Y+5fH9M0ejf4FTJJJbvKAU0embeGo55k7Vp0oyfX0C3/mNl43H/xIiYuO+0WPZmI9G0ieyVEFEhSy5DWwnSWpNAyXp9pZvM86PGk2JJunzsqJ5FGsVTca1JH9UEuqX+A16A4Xf2oU888e1UIsBLCnsJbdlyb3P+lYyzn2rpmzmtEINO+998JwZDU/OqYzlJigcWAYtxskdUpLJ7FlIH0i4aGmNLHaup38+0pnQSYLUpEy6afDXVdgjne06tFgmT4eVb2faqeLNgauTiJVjKfu2xGqMC3tfrd+tPXF2jwT2GMv2MN24TVJhi4HdT7jjDWgIJbj/hezIZSmN5eNMX/Xy0JRgAf6itncKdJtaM5ZgLBAwUKDpWbQUFOOVpZrphJVsZPFxhabEETDa/VDMskmORHPFBHl9MCrj7AT+u7lYJMdTqvlDN6XLQTX7iDgXNbzcQnuTYwS6D39strm4NaiUrJAQhYLFufYtDbyy5swgRV9RCuNizalDdkyeOyKDt533v0T5br/egPPyWntVUS6Kwd8WOIzgMf5bPWCHkEh8WExDq6oIvA/g//Y0npW5VSAUmehhKQt1Vq+sIqhXswtVMqEgwCaVAYO397/dN9HNr2qtOR94AHRTN2Bc00Wlkn/gGQbmJG6syrxxFNUJs3SxY1fjXoDAY5LFVEXaQHa2O5OCGSW/CTVW3O5YJpml2oanQJBlhzYp3OWHtyb9CMeiHdiEBrLgYAijM8N93mWrMr7weUrwtEsWnxlFweycXjy+4Iwd/JbNTPq7tnZwfHVHHwRzfcUweAFGDohKIHg8BjZFRq6XIzusp1Vhan3sbQH354pYg0ZxBUOyiTudbz5psexCOW6iPGIvxB9FXuOWNC+UoHbLVqr50uvnOuoI/3gcyXOf5fzuIPFn3YQ+Iov5pHJGjxKJAlJltIaT1uOgtycE/cpyApeOiIkYviGaU1x9tRQ+SKcPy0fWT40pBvWMoFfJAgbQypGzo2kjcDWlNoYLsehubupch5NVtn72rqQ8ErWypGCDmxuL9mxkbtbuapZDUMYWIuGpQqAOaRloPGk4jPq5nXcWio7U7Fh96hAP9mDHK1krKKOK8ObmJpBs54tg+7URKVKN+FRt3ePNXLuRtzJCBtmVLACcmTJPPQzlotDZllEdZ9nRzqQniqBiNfZDox5gHcqLcyPsrbm/HRoAJUicw2ihhNou+lei1zLfY8X9MFa1P7iQ8cpeBzxKUkl2X2if25lOildOEM3yX5rFPignSFmy5j002bHMj4vZTHIITtRiEeYi5ouk6idxDcMvd+/tw2H8X2swDEdDfgFmcGVrOWt3AypqBfqQmbGBHqamKsNpB+IG9EVgCjdOT2cPbcrF523ngLJpfKWL/AemSsD2rg4DLPZJ1nWHcbo02os7x5DXpL9N2ibyjN4jp4rEg1HZk/wZcsmU5dNjcrOCg8iSlq9h6T7lzRABm9FwE+JAHC6b1KE6fq0EQHlgrlAntSZTpxWF67h6HBb/imv0jZXGPqJHMV49enl6LUMBmY4aQQ76EXvji18WT7PXQo5YZIY0Vd+BTGqaq+4D6PHAAYNZpK9qcBnMlVh0eSa9ybPrDGAMb3VMc9E0oykIxinV5tCzwjGEktFQVLUi2Q0IysP6EiMc2WDGUzLmCJfAqbJ8mezev6khXXAgDZvDIpBtN3zX7zgCkn6hntCi7emtS4C6n1TaYWIf8qMGn6fWYr4MdbzMpE9y6+nGHlUm6eGdO4JK+/jG1BR7v2itY/j6yl7c5BVN3RqWoiFFyl59tS16Cbs1ArSbBQTut3YGPVxasGeHjVG6oDefwMhADbKXyxElUiTKA8AqWP20jIBuS5Q/Veq0bzL1vQeZIcujHoIkp2WGnMs+I1bAi+Y1wU/5bRMrzN3uBlKfA6jnR8DKjlt2HAY11gJfchcBkOH/sA0X80xCYzCV3A51wD5pQgFwID9WHWlw4bsQN5kiHwCShKKHlH/fFQQlLsc1Prk3HIDq9/5BA2QUU02FbBz01vNisKkrPUofCjTV0P/4pVy5hiZ5TY7SJ/miWU2XVO8OLSOFXWsy6FshB3IHQKeT0oHJT8pgB3KVkx610YR3y1eQyw2DTpbqte4dKgZg46fjcnXe5OTcMolGcqtzSANF0rSGG+cye9rJ1TGfr95su6EjKRQ+jWqN5IcF52CjqxdyiJ00rVCHqkKyPahQclpjSSzjstNtGiB1OlUNBaFI5l1VlSzhktxPCZwebYmK+2M2pjxB34f6AiIqu6y17ELPipmISZW5c5AHlnzPvyZQJym9rh0eime8S3uOuv+6t0QSfgDebN3VYgWsd88xZv9fH8YBwfdjeCLatZdO4z6XD5HAaGw/MpAZ67vccDcyqwOM2vVlpR3NEDQqnoLMSMEVsS9vfstPdyDFItH4PQO1KHUyAz8EOU+KckvqfISvRJoOlbCHGJ6mFNrjNUNCCXoUMh+1iwZ/0tve5Po8klnxworgYJZ8whblLBASqNMajEiZ4TZeTHq15v2M5EOt6eksoC+VvAJ14RxrdFZ0j22/fE2RKQTFbZSZFat7C+66HmUJ0yxCr6Cm/vEcrRixo6oiGXnCMklWwCPyzmR7ArLJ7ZRrKK+R+Tl1QpuKCBnXLpZ1iHfu7Y2IX1TFh5byob2TYTQpbVDXHj90UOf2def+FqXgZe0NRVFfOU7g7GtF+5+xjZJaolxW7o2SgjtqaJl7igvtTwfBRvXQEi6mTrvUh3YBb9+YaNcFr24DcwlI0rey7WKXCoYL2WqvPe4ZDCwC5fKqvB+ZW1bWMlYiv2xi71Or5XGIApb5W/5F8DZ5HVFu0L8wk6nBlSnYh0lb2Kq5pK0k1k3aaky3C5FUOYM6GIUbufayBNlQ0ygCdNeferz5N34rUb4184KHMTVdiqk8ukqIgNtPc8bXSo3Tj/yCmuqTqzfCdc5pUnbwuWhYZubDXI+EE5B7bvh92kVn7ZkEfwWCRuAqlgxgIAo0w72xvCWVz+CFDqYhFL3fHNh3OHYG73bMQ+AAAIDQBC6KPWwy4BenNZ0Sy7iYS8al7duH6HI7sEathTFiSdNYmJeNcNnr260I7j9s76i596N+qEl2qvh/qjm0pxxH/KtuaXe4BuEed4uwM9AZhIZzRxh1oBI0CD7C9SrOT24bIWg8f3FxkhIcJ0PcTko6lXkmjukPAHCky9+6EoK6a5C5TV6ABalkcCDPQVfq/PTGDg4JPmurt4RdmfmGQPAwo0p8ga/WRH06wG/zJMsvpfbFNRvdrDTbvNYiHa7rODyzNRRAAAI+hvgXR9s8qwfddhKxnqmrNq3fTCix8CecTE9pqdpw5RvGcdiE6DecB8EwRAfmCzb3Z806cGIWCknqgGMUiRGXyK0cQnDiExXFRz3bEcTnxKOs2PHWVHv2qoE0rd8gb2tqzgd47tzmmzmUvGlqzhINpfn83VRgE1lsy/9D/1Rwq1/NMQkeA8Oa0swJjMBwDSStGf6zv6o4PI4lz2OvA4sDsl7OAFZNNKxFogjhizfvg1YbvJzEUtdxeYwxPLbY03QsxVAELBqNoTY3oIAAkao8EzFwGMEFdhDPbOG5S1Tqur2xt7TEKngVZVHQzWTMVcCvCwuy0a8/G2KsOmvGWMD0wkJMGKretVdI/0S9Qm7QWr1CrV/iafziPaMP8Pvb+1N9yx76cRGplceNN6dQoHL+oQ3Kbfnxs2yfzzxRxLcTVk/XEnXdz5MQmnCWafFFTT0bbUqHH1bdbruyxEBbk5+BwmP8C4ZlmZM8zOdL9Hu7i5wlTpcx1Ufeh/KhSTAvjGXDzZoXnKC6iXAzR6U+A8Z9mgAl27otSeRsiQwEMV8iGSJiJh9nTWKoZKvhZNPwSf1fuwIR40qsJ0l8VzKftax1+5fiGmrj9shHX4SmDfn+nUOob7mK5uFxcijlgitSwbcEcYVgAzvE5jdLuxmxKhdaVbLuaRsuMvvWNEQAmAcR7nYNN6scBWN8TFGOWUkpvEIc1CtxmDFyCQT2c0nqXapOvbT6rEEemXbw5IIRN3zoLtpMntc45B+2P3loEUCoexLTjKU5lQ3G4J1cJqqNJy+8q3HEqI+N+WIMM4DnBPHfRKKAAH58Vo8MyXlldL06lj710EohZUs/xxBv/Wu0VoGjK16XDSrFW/OhP9KQqOLXII18Y+rlzHtmTuupRqXk05t6tGRuuNSvKywSQFhnJDr3SyrmXRMi7WogWGSLNyfCXJYoacx1hRFnx/oQOSmB3yIr8dqVW7UAp54rDbiOgEt1/TfPyHDGQ7xOOnjbbX83PzeOOIP2TQLbB+1s4Vmu2QhZeV7+3DIvoK0EnLMbnroS+Q34RdmOys/6M1valKHEKv7s0dg/NfelMck2Q7vTjt4of8EzgwpEh+zo9HMMrqv5t6eS1tuKxL72eHjWcxmmwlcXkNVy+C5rUAd4zQJaMRR98S0E0WkGWRfXCe6dBQUt3vCwkIpvqa11GVE3BpmuEbfEKYxWOjXC1TeQsmbHbvNNyyrwEPPoVuntylAKeWXF3gKIgmghOchAGORs1nHgv/DPJf7DuwkByJzjlSzutlk2XL25ax3Ljy6HtibjxRAbzFm8rPx2EUfbq9X0/OpblrPFxFlZlKmrH/dVlSmVbt/NRCW+8Csr0ca77eVw+5OM2hJ6j4ZtpuoSzByRu9p47tG9PoNYGoZOD23AagnSoLfVPKZ6Q0xZHxEQuGWrjAaYD2O0NG6MVZmI15dcRpM5HfgUJXhjSd4mTsBzX1FcUrAFc6gsvXQYlw7o2m2wN6waX9qXJKq4Wh/TMJDw47cI4kXAal05390omFk5oNZA/Y+eWKkpwAVWOVbfajo4QcVwOKNRRzTWLupz/2QGB9f+CE0JAH1C3gz4eOnbTY1+p4qhBzkskxITHUCfRfzzzwwbfXBNNh1FXK+lRKKLUNCzQShe9/mn4m+PILG5qkfzSYsPyt+jaq2bVIU2ttwuA6c9n5Nd3V16jWWcQp7tJhYYXxMYpxEAKXu7OtHNFHyObmo8SE3p19olSfODw8ObXBN5sEK+8XMCjhehdgfyKWOPWVT/UjcV8fpgCBjMDlFrTXoL5eh5DE+tUfIySkDIAuOswZFBkeYjSILvlqgfvDEJSWwJ4qEuI5lye49bvLg9pUWspDMtUMXRaXT2B7SJTxSzPhl/fXLPCEeal+YZa7MLJPY1GKdDB2OoTvOQYuH+cTRPNLOBo6Pe/VqKvnRCdk4lvKKCvzTfKNOPVEhn2RgFNMGz73bnjkFSJmKKpJ9Z4F6IuZoS7IdwfATG5w3/c7uQEtA7jpOBYjRFEjUIkM6EH+XFOYZXzi0xUEjl7VLMdSH+2dh3hwT1wQB9CThzbde8lqpggNAR0wWfOkuLEWqgmAAACzOvX/aVndERyLBmdKuq3LDOsgVG5jtN6qSM6KIBkuR/C5IABTcSf9kRrqmkPiqjik1J86kEPgRTitZPhRmiB37CSWcj/OdX7u0DWDWOJeK+eAN/Xtgizwet2sRKeCjZJugXk9XB+x7AaNUoA7F0H0ApPDVyYp0SWGJ6QNdxk5zhiWVOoeT8T5AfOCBwFkufHBK6jKB1lfXvzF9Vbbfusd85eLLgyR7pT0FLNgEzbhd2FVyqEVMx/EQxAPkHwl1IAAAA=="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M1.S6.T6.C29.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch8:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Unit Square Product Maker
// KEY: unit_square_product_maker
// PICS: hero_unitsq

/* NCERT Ganita Prakash Grade 7 ch 8, multiplying two fractions with a unit square.
   Learning object: ONE unit square cut into columns (denominator of the first fraction) and rows (denominator of the second).
   Blue columns = the first fraction, coral rows = the second, purple overlap = the numerator of the product, all the cells = the denominator.
   Round steps: predict (type the number of parts) -> build (set both fractions with steppers) -> prod (type overlap over all parts).
   A wrong product is drawn as its own unit square beside the real overlap. Card 6 has no pickers: columns x rows = 216 parts. */
Object.assign(STR, {
  title: ["Unit Square Product Maker", "इकाई वर्ग से गुणनफल", "એકમ ચોરસથી ગુણાકાર"],
  blurb: ["Cut a square into rows and columns. Count the parts.", "वर्ग को पंक्तियों और स्तंभों में बाँटो। भाग गिनो।", "ચોરસને હાર અને સ્તંભમાં વહેંચો. ભાગ ગણો."],
  finishTitle: ["Products found with a unit square", "इकाई वर्ग से मिले गुणनफल", "એકમ ચોરસથી મળેલા ગુણાકાર"],
  tPredict: ["Predict: how many equal parts for {a} × {b}?", "अनुमान: {a} × {b} में कितने बराबर भाग?", "અંદાજ: {a} × {b} માં કેટલા સરખા ભાગ?"],
  tBuild: ["Set {a} for columns and {b} for rows.", "स्तंभों के लिए {a} और पंक्तियों के लिए {b} चुनो।", "સ્તંભ માટે {a} અને હાર માટે {b} પસંદ કરો."],
  tProd: ["Read the counters. Type the product {a} × {b}.", "गिनतियाँ पढ़ो। गुणनफल {a} × {b} लिखो।", "ગણતરી વાંચો. ગુણાકાર {a} × {b} લખો."],
  tCR: ["Type the columns and rows for {a} × {b}.", "{a} × {b} के स्तंभ और पंक्तियाँ लिखो।", "{a} × {b} માટે સ્તંભ અને હાર લખો."],
  tParts: ["How many equal parts in all? Multiply.", "कुल कितने बराबर भाग? गुणा करो।", "કુલ કેટલા સરખા ભાગ? ગુણાકાર કરો."],
  tPick: ["What is {a} × {b}?", "{a} × {b} कितना है?", "{a} × {b} કેટલું થાય?"],
  lOver: ["Overlap parts", "साझा भाग", "સહિયારા ભાગ"], lAll: ["All parts", "कुल भाग", "કુલ ભાગ"], lProd: ["Product", "गुणनफल", "ગુણાકાર"],
  lCols: ["Columns", "स्तंभ", "સ્તંભ"], lRows: ["Rows", "पंक्तियाँ", "હાર"], lParts: ["Equal parts", "बराबर भाग", "સરખા ભાગ"],
  lNum: ["numerator", "अंश", "અંશ"], lDen: ["denominator", "हर", "છેદ"], lTop: ["top", "ऊपर", "ઉપર"], lBot: ["bottom", "नीचे", "નીચે"],
  lYours: ["Yours: {N} of {D} parts", "तुम्हारा: {D} में {N} भाग", "તમારું: {D} માંથી {N} ભાગ"],
  sayPredict: ["Guess the parts, then press Check.", "भाग का अनुमान लगाओ, फिर जाँचें दबाओ।", "ભાગનો અંદાજ લગાવો, પછી તપાસો દબાવો."],
  sayBuild: ["Set both fractions with + and −.", "+ और − से दोनों भिन्न चुनो।", "+ અને − થી બંને અપૂર્ણાંક પસંદ કરો."],
  sayProd: ["Type the overlap over all the parts.", "साझा भाग ऊपर, कुल भाग नीचे लिखो।", "સહિયારા ભાગ ઉપર, કુલ ભાગ નીચે લખો."],
  sayCR: ["Type the columns and the rows.", "स्तंभ और पंक्तियाँ लिखो।", "સ્તંભ અને હાર લખો."],
  sayParts: ["Multiply the columns by the rows.", "स्तंभ और पंक्तियों का गुणा करो।", "સ્તંભ અને હારનો ગુણાકાર કરો."],
  sayPick: ["Pick the product.", "गुणनफल चुनो।", "ગુણાકાર પસંદ કરો."],
  rPredict: ["Yes! {p} equal parts.", "हाँ! {p} बराबर भाग।", "હા! {p} સરખા ભાગ."],
  rBuild: ["Columns and rows are set.", "स्तंभ और पंक्तियाँ बन गए।", "સ્તંભ અને હાર બની ગયા."],
  rProd: ["The product is {N}/{D}!", "गुणनफल {N}/{D} है!", "ગુણાકાર {N}/{D} છે!"],
  rProdLow: ["{N}/{D} = {n}/{d} in lowest form.", "{N}/{D} = {n}/{d}, सरलतम रूप।", "{N}/{D} = {n}/{d}, સાદું રૂપ."],
  rCR: ["Yes! {c} columns and {r} rows.", "हाँ! {c} स्तंभ और {r} पंक्तियाँ।", "હા! {c} સ્તંભ અને {r} હાર."],
  rParts: ["{c} × {r} = {p} equal parts.", "{c} × {r} = {p} बराबर भाग।", "{c} × {r} = {p} સરખા ભાગ."],
  rPick: ["Right! One part out of {p}.", "सही! {p} में से एक भाग।", "સાચું! {p} માંથી એક ભાગ."],
  mPredict: ["Parts = columns × rows. Try again.", "भाग = स्तंभ × पंक्तियाँ। फिर देखो।", "ભાગ = સ્તંભ × હાર. ફરી જુઓ."],
  mPredAdd: ["Multiply the denominators. Do not add.", "हर का गुणा करो, जोड़ो मत।", "છેદનો ગુણાકાર કરો, સરવાળો નહીં."],
  mB1: ["The first fraction should be {a}.", "पहली भिन्न {a} होनी चाहिए।", "પહેલો અપૂર્ણાંક {a} હોવો જોઈએ."],
  mB2: ["The second fraction should be {b}.", "दूसरी भिन्न {b} होनी चाहिए।", "બીજો અપૂર્ણાંક {b} હોવો જોઈએ."],
  mB3: ["Set {a} first and {b} second.", "पहले {a}, फिर {b} चुनो।", "પહેલાં {a}, પછી {b} પસંદ કરો."],
  mProd: ["Overlap on top, all parts below.", "साझा भाग ऊपर, कुल भाग नीचे।", "સહિયારા ભાગ ઉપર, કુલ ભાગ નીચે."],
  mProdAdd: ["Adding tops and bottoms gives {N}/{D}.", "अंश-हर जोड़ने से {N}/{D} मिला।", "અંશ-છેદ ઉમેરવાથી {N}/{D} મળ્યું."],
  mCR: ["Columns: 1st fraction. Rows: 2nd.", "स्तंभ: पहली भिन्न। पंक्तियाँ: दूसरी।", "સ્તંભ: પહેલો. હાર: બીજો."],
  mParts: ["Multiply the columns by the rows.", "स्तंभ × पंक्तियाँ का गुणा करो।", "સ્તંભ × હારનો ગુણાકાર કરો."],
  mPick: ["Count the shaded part and all parts.", "रंगे भाग और कुल भाग गिनो।", "રંગેલો ભાગ અને કુલ ભાગ ગણો."],
  aPredict: ["There are {p} equal parts.", "{p} बराबर भाग हैं।", "{p} સરખા ભાગ છે."],
  aBuild: ["The fractions are set for you.", "भिन्न तुम्हारे लिए लगा दीं।", "અપૂર્ણાંક તમારા માટે મૂક્યા."],
  aProd: ["The product is {N}/{D}.", "गुणनफल {N}/{D} है।", "ગુણાકાર {N}/{D} છે."],
  aPick: ["The answer is {a}, shown in green.", "उत्तर {a} है, हरे रंग में।", "જવાબ {a} છે, લીલા રંગમાં."],
  hP1: ["How many rows and columns will it have?", "इसमें कितनी पंक्तियाँ और स्तंभ होंगे?", "તેમાં કેટલી હાર અને સ્તંભ હશે?"],
  hP2: ["Each denominator gives one of the counts.", "हर भिन्न का हर एक गिनती देता है।", "દરેક છેદ એક ગણતરી આપે છે."],
  hP3: ["Multiply the two counts.", "दोनों गिनतियों का गुणा करो।", "બંને ગણતરીનો ગુણાકાર કરો."],
  hB1: ["Columns come from the first fraction.", "स्तंभ पहली भिन्न से आते हैं।", "સ્તંભ પહેલા અપૂર્ણાંકથી આવે છે."],
  hB2: ["Rows come from the second fraction.", "पंक्तियाँ दूसरी भिन्न से आती हैं।", "હાર બીજા અપૂર્ણાંકથી આવે છે."],
  hB3: ["Set the denominator, then the numerator.", "पहले हर, फिर अंश चुनो।", "પહેલાં છેદ, પછી અંશ પસંદ કરો."],
  hQ1: ["Look at the two counters.", "दोनों गिनतियाँ देखो।", "બંને ગણતરી જુઓ."],
  hQ2: ["The overlap parts go on top.", "साझा भाग ऊपर लिखो।", "સહિયારા ભાગ ઉપર લખો."],
  hQ3: ["All the parts go below.", "कुल भाग नीचे लिखो।", "કુલ ભાગ નીચે લખો."],
  hC1: ["Columns come from the first denominator.", "स्तंभ पहले हर से आते हैं।", "સ્તંભ પહેલા છેદથી આવે છે."],
  hC2: ["Rows come from the second denominator.", "पंक्तियाँ दूसरे हर से आती हैं।", "હાર બીજા છેદથી આવે છે."],
  hC3: ["Look at the two denominators.", "दोनों हर देखो।", "બંને છેદ જુઓ."],
  hS1: ["Each column holds as many cells as rows.", "हर स्तंभ में उतने खाने, जितनी पंक्तियाँ।", "દરેક સ્તંભમાં હાર જેટલાં ખાનાં."],
  hS2: ["All parts = columns × rows.", "कुल भाग = स्तंभ × पंक्तियाँ।", "કુલ ભાગ = સ્તંભ × હાર."],
  hS3: ["Multiply the two numbers you typed.", "लिखी हुई दोनों संख्याओं का गुणा करो।", "લખેલી બંને સંખ્યાનો ગુણાકાર કરો."],
  hK1: ["The overlap is one small part.", "साझा भाग एक छोटा भाग है।", "સહિયારો ભાગ એક નાનો ભાગ છે."],
  hK2: ["Write it over all the parts.", "उसे कुल भागों के ऊपर लिखो।", "તેને કુલ ભાગની ઉપર લખો."],
  wAll: ["All parts: {a} × {b} = {c}", "कुल भाग: {a} × {b} = {c}", "કુલ ભાગ: {a} × {b} = {c}"],
  wOver: ["Overlap parts: {a} × {b} = {c}", "साझा भाग: {a} × {b} = {c}", "સહિયારા ભાગ: {a} × {b} = {c}"],
  wProd: ["Product = {N}/{D}", "गुणनफल = {N}/{D}", "ગુણાકાર = {N}/{D}"],
  wLow: ["{N}/{D} = {n}/{d} in lowest form", "{N}/{D} = {n}/{d} सरलतम रूप में", "{N}/{D} = {n}/{d} સાદા રૂપમાં"]
});

var RR = [
  { a: [1, 3], b: [1, 5], steps: ["predict", "build", "prod"] },
  { a: [1, 4], b: [1, 3], steps: ["predict", "build", "prod"] },
  { a: [1, 5], b: [1, 2], steps: ["predict", "build", "prod"] },
  { a: [2, 3], b: [4, 5], steps: ["predict", "build", "prod"] },
  { a: [3, 4], b: [2, 5], steps: ["predict", "build", "prod"] },
  { a: [1, 12], b: [1, 18], steps: ["cr", "parts", "pick"] }
];
var COL = { A: "#4E81B6", Ad: "#2F5D8A", Ap: "#E3ECF6", B: "#D9604C", Bd: "#A63E2E", Bp: "#FBE4DF", O: "#5B55E7", Od: "#3F39B8", Y: "#F2B705" };
var UQ = { sq: 0 };
function nums(r) { var N = r.a[0] * r.b[0], D = r.a[1] * r.b[1], g = gcd(N, D); return { N: N, D: D, g: g, n: N / g, d: D / g }; }
function fs(p) { return p[0] + "/" + p[1]; }
function numF(w, i) { var s = w.f[i]; return s === "" ? NaN : parseInt(s, 10); }
function nFields(id) { return id === "cr" || id === "prod" ? 2 : 1; }
function counters(r, id) { return id === "build" || id === "prod" || id === "pick"; }

/* ---- drawing helpers ---- */
function sfW(n, d, size) { return Math.max(measure(String(n), size), measure(String(d), size)) + 16; }
function sf(g, n, d, cx, cy, size, fill) {   /* a fraction stacked with room between the numbers and the bar */
  var wd = sfW(n, d, size);
  txt(g, String(n), cx, cy - size * 0.30, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
  el("line", { x1: cx - wd / 2, x2: cx + wd / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3.5, size * 0.09), "stroke-linecap": "round" }, g);
  txt(g, String(d), cx, cy + size * 0.98, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
}
function exprW(items, size) { return items.reduce(function (a, it) { return a + (it.s != null ? measure(it.s, size) + 22 : sfW(it.n, it.d, size)) + 10; }, -10); }
function exprDraw(g, items, x, cy, size) {
  var cx = x;
  items.forEach(function (it) {
    if (it.s != null) { var sw = measure(it.s, size) + 22; txt(g, it.s, cx + sw / 2, cy + size * 0.35, { anchor: "middle", fill: it.fill || C.ink }).setAttribute("font-size", size); cx += sw + 10; }
    else { var fw = sfW(it.n, it.d, size); sf(g, it.n, it.d, cx + fw / 2, cy, size, it.fill || C.ink); cx += fw + 10; }
  });
}
function partGrid(D) {   /* [cols, rows] of D equal parts of a square */
  if (D <= 12) return [D, 1];
  var r = 1, i; for (i = 2; i * i <= D; i++) if (D % i === 0) r = i;
  return r === 1 ? [D, 1] : [D / r, r];
}
function sqDraw(g, x, y, s, FA, FB, o) {   /* the unit square: FA = {n,d} cuts columns, FB = {n,d} cuts rows */
  o = o || {};
  var i, cw = FA.d ? s / FA.d : 0, rh = FB.d ? s / FB.d : 0, ow = FA.d && FA.n ? FA.n * cw : 0, oh = FB.d && FB.n ? FB.n * rh : 0, lw = (FA.d > 12 || FB.d > 12) ? 1.5 : 2.5;
  el("rect", { x: x, y: y, width: s, height: s, fill: "#fff" }, g);
  if (ow) el("rect", { x: x, y: y, width: ow, height: s, fill: COL.A, "fill-opacity": 0.38 }, g);
  if (oh) el("rect", { x: x, y: y, width: s, height: oh, fill: COL.B, "fill-opacity": 0.38 }, g);
  if (ow && oh) el("rect", { x: x, y: y, width: ow, height: oh, fill: COL.O, "fill-opacity": 0.85, stroke: COL.Od, "stroke-width": 3 }, g);
  for (i = 1; i < FA.d; i++) gline(g, [x + i * cw, y], [x + i * cw, y + s], COL.Ad, lw).setAttribute("stroke-opacity", 0.75);
  for (i = 1; i < FB.d; i++) gline(g, [x, y + i * rh], [x + s, y + i * rh], COL.Bd, lw).setAttribute("stroke-opacity", 0.75);
  el("rect", { x: x, y: y, width: s, height: s, fill: "none", stroke: C.ink, "stroke-width": 4 }, g);
  if (o.labels) {   /* the two sides of the overlap rectangle, on the edges */
    if (ow) { gline(g, [x, y - 8], [x + ow, y - 8], COL.Ad, 6); sf(g, FA.n, FA.d, clampN(x + ow / 2, x + 14, x + s - 14), y - 46, 31, COL.Ad); }
    if (oh) { var lwd = sfW(FB.n, FB.d, 31); gline(g, [x - 8, y], [x - 8, y + oh], COL.Bd, 6); sf(g, FB.n, FB.d, x - 22 - lwd / 2, clampN(y + oh / 2, y + 22, y + s - 30), 31, COL.Bd); }
  }
}
function cmpDraw(g, x, y, s, N, D) {   /* the child's fraction as its own unit square: N of D equal parts shaded */
  var pg = partGrid(D), cols = pg[0], rows = pg[1], cw = s / cols, rh = s / rows, k;
  el("rect", { x: x, y: y, width: s, height: s, fill: "#fff" }, g);
  for (k = 0; k < N && k < D; k++) el("rect", { x: x + (k % cols) * cw, y: y + Math.floor(k / cols) * rh, width: cw, height: rh, fill: COL.Y, "fill-opacity": 0.85 }, g);
  for (k = 1; k < cols; k++) gline(g, [x + k * cw, y], [x + k * cw, y + s], C.inkSoft, 2.5).setAttribute("stroke-opacity", 0.7);
  for (k = 1; k < rows; k++) gline(g, [x, y + k * rh], [x + s, y + k * rh], C.inkSoft, 2.5).setAttribute("stroke-opacity", 0.7);
  el("rect", { x: x, y: y, width: s, height: s, fill: "none", stroke: C.ink, "stroke-width": 4 }, g);
}
function statStack(g, x, y, wd, h, label, val, col) {   /* a counter: label over value */
  el("rect", { x: x, y: y, width: wd, height: h, rx: 22, fill: "#fff", stroke: col, "stroke-width": 4 }, g);
  txt(g, label, x + wd / 2, y + 36, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: wd - 24, sizes: ["micro"] });
  txt(g, String(val), x + wd / 2, y + h - 16, { size: "prompt", anchor: "middle", fill: C.ink, maxw: wd - 24, sizes: ["prompt", "label"] });
}
function statLine(g, x, y, wd, h, label, val, col) {   /* a counter on one line */
  el("rect", { x: x, y: y, width: wd, height: h, rx: h / 2, fill: "#fff", stroke: col, "stroke-width": 4 }, g);
  el("circle", { cx: x + 28, cy: y + h / 2, r: 11, fill: col }, g);
  txt(g, label, x + 50, y + h / 2 + T.micro * 0.35, { size: "micro", weight: REG, fill: C.inkSoft, maxw: wd - 50 - 84, sizes: ["micro"] });
  txt(g, String(val), x + wd - 20, y + h / 2 + T.prompt * 0.35, { size: "prompt", anchor: "end", fill: C.ink });
}
function fieldBox(g, i, x, y, wd, ph) {
  var w = S.w, v = w.f[i];
  var b = bbtn(g, "f" + i, "field " + (i + 1), x, y, wd, 104, v || null, function () { S.w.foc = i; sfx.tick(); },
    { kind: "ghost", selected: w.foc === i && !S.closed, size: "xl", sizes: ["xl", "prompt", "label"], r: 20, dim: false, disabled: S.closed });
  if (!v) txt(b, ph, x + wd / 2, y + 52 + T.micro * 0.35, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: wd - 20, sizes: ["micro"] });
}
function typeDigit(k) { var w = S.w, s = w.f[w.foc]; if (s.length >= 3) return; w.f[w.foc] = s === "0" ? k : s + k; sfx.tick(); }
function backspace() { var w = S.w; w.f[w.foc] = w.f[w.foc].slice(0, -1); sfx.tick(); }
function keypad(g, bw, y, nf) {
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"], n = keys.length + 1 + (nf > 1 ? 1 : 0), kw = 104, gap = 6, x0 = (bw - (n * kw + (n - 1) * gap)) / 2, off = S.closed;
  keys.forEach(function (k, i) { bbtn(g, "k" + k, k, x0 + i * (kw + gap), y, kw, kw, k, function () { typeDigit(k); }, { kind: "ghost", size: "xl", sizes: ["xl"], disabled: off, r: 20 }); });
  var bx = x0 + 10 * (kw + gap), b = bbtn(g, "kb", "delete", bx, y, kw, kw, null, backspace, { kind: "ghost", disabled: off, r: 20 }), cx = bx + kw / 2, cy = y + kw / 2;
  el("path", { d: "M" + (cx + 26) + " " + (cy - 16) + " H" + (cx - 6) + " L" + (cx - 28) + " " + cy + " L" + (cx - 6) + " " + (cy + 16) + " H" + (cx + 26) + " Z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, b);
  el("path", { d: "M" + (cx + 2) + " " + (cy - 7) + " l14 14 M" + (cx + 16) + " " + (cy - 7) + " l-14 14", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, b);
  if (nf > 1) {
    var nx = x0 + 11 * (kw + gap), nb = bbtn(g, "kn", "next box", nx, y, kw, kw, null, function () { S.w.foc = (S.w.foc + 1) % nf; sfx.tick(); }, { kind: "ghost", disabled: off, r: 20 }), mx = nx + kw / 2;
    el("path", { d: "M" + (mx - 24) + " " + cy + " H" + (mx + 22) + " M" + (mx + 6) + " " + (cy - 16) + " L" + (mx + 24) + " " + cy + " L" + (mx + 6) + " " + (cy + 16), fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round", "stroke-linejoin": "round" }, nb);
  }
}
function stepFrac(key, part, dir) {   /* the pickers: denominator 2..8, numerator 1..denominator */
  var f = S.w[key];
  if (part === "d") { f.d = dir > 0 ? (f.d ? Math.min(8, f.d + 1) : 2) : Math.max(2, f.d - 1); if (f.n > f.d) f.n = f.d; }
  else { if (!f.d) return; f.n = dir > 0 ? (f.n ? Math.min(f.d, f.n + 1) : 1) : Math.max(1, f.n - 1); }
  sfx.tick();
}
function pickerRow(g, key, x, y, tint, edge, name, fr) {
  var f = S.w[key], txtv = (f.n ? f.n : "?") + "/" + (f.d ? f.d : "?"), nOff = !f.d;
  el("rect", { x: x, y: y, width: 170, height: 104, rx: 22, fill: tint, stroke: edge, "stroke-width": 4 }, g);
  txt(g, name, x + 85, y + 38, { size: "micro", anchor: "middle", fill: edge, maxw: 150, sizes: ["micro"] });
  txt(g, txtv, x + 85, y + 86, { size: "prompt", anchor: "middle", fill: C.ink, maxw: 150, sizes: ["prompt", "label"] });
  stepper(g, key + "n", x + 186, y, 312, 104, f.n ? String(f.n) : "?", function () { stepFrac(key, "n", -1); }, function () { stepFrac(key, "n", 1); }, { minusOff: nOff || f.n <= 1, plusOff: nOff || f.n >= f.d });
  stepper(g, key + "d", x + 514, y, 312, 104, f.d ? String(f.d) : "?", function () { stepFrac(key, "d", -1); }, function () { stepFrac(key, "d", 1); }, { minusOff: f.d <= 2, plusOff: f.d >= 8 });
}
function resultPanel(g, bw, y, r) {   /* the tool writes the product, then its lowest form */
  var m = nums(r), x = (bw - 1204) / 2, items = [{ n: r.a[0], d: r.a[1], fill: COL.Ad }, { s: "×" }, { n: r.b[0], d: r.b[1], fill: COL.Bd }, { s: "=" }, { n: m.N, d: m.D, fill: COL.Od }];
  if (m.g > 1) { items.push({ s: "=" }); items.push({ n: m.n, d: m.d, fill: C.goodDark }); }
  el("rect", { x: x, y: y, width: 1204, height: 104, rx: 26, fill: C.goodPale, stroke: C.good, "stroke-width": 4 }, g);
  exprDraw(g, items, bw / 2 - exprW(items, 34) / 2, y + 50, 34);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { f: ["", ""], foc: 0, a: { n: 0, d: 0 }, b: { n: 0, d: 0 }, cmp: null }; },
  onStep: function (r, id, w) { w.f = ["", ""]; w.foc = 0; },
  task: function (r, id) {
    var o = { a: fs(r.a), b: fs(r.b) };
    return tr(id === "predict" ? "tPredict" : id === "build" ? "tBuild" : id === "prod" ? "tProd" : id === "cr" ? "tCR" : id === "parts" ? "tParts" : "tPick", o);
  },
  say: function (r, id) { return tr(id === "predict" ? "sayPredict" : id === "build" ? "sayBuild" : id === "prod" ? "sayProd" : id === "cr" ? "sayCR" : id === "parts" ? "sayParts" : "sayPick"); },
  ready: function (r, id, w) {
    if (id === "build") return w.a.d > 0 && w.a.n > 0 && w.b.d > 0 && w.b.n > 0;
    var i; for (i = 0; i < nFields(id); i++) if (w.f[i] === "") return false;
    return true;
  },
  judge: function (r, id, w) {
    var m = nums(r), v;
    if (id === "predict") { v = numF(w, 0); return v === m.D ? null : { kind: v === r.a[1] + r.b[1] ? "add" : "gen" }; }
    if (id === "build") {
      var okA = w.a.n === r.a[0] && w.a.d === r.a[1], okB = w.b.n === r.b[0] && w.b.d === r.b[1];
      return okA && okB ? null : { kind: okA ? "b" : okB ? "a" : "ab" };
    }
    if (id === "prod") {
      var N = numF(w, 0), D = numF(w, 1);
      if ((N === m.N && D === m.D) || (N === m.n && D === m.d)) return null;
      w.cmp = { n: N, d: D };
      return { kind: N === r.a[0] + r.b[0] && D === r.a[1] + r.b[1] ? "add" : "gen", N: N, D: D };
    }
    if (id === "cr") return numF(w, 0) === r.a[1] && numF(w, 1) === r.b[1] ? null : { kind: "gen" };
    if (id === "parts") return numF(w, 0) === m.D ? null : { kind: "gen" };
    return null;
  },
  reveal: function (r, id, w) {
    var m = nums(r);
    if (id === "predict" || id === "parts") w.f = [String(m.D), ""];
    if (id === "build") { w.a = { n: r.a[0], d: r.a[1] }; w.b = { n: r.b[0], d: r.b[1] }; }
    if (id === "prod") w.f = [String(m.N), String(m.D)];
    if (id === "cr") w.f = [String(r.a[1]), String(r.b[1])];
  },
  pick: function (r) { return { opts: ["1 / 30", "1 / 216", "2 / 30"], ans: "1 / 216" }; },
  truth: function (r) { var m = nums(r); return r.steps[2] === "pick" ? m.N + " / " + m.D : m.N + "/" + m.D; },
  msg: function (r, id, kind, j) {
    var m = nums(r), o = { a: fs(r.a), b: fs(r.b), p: m.D, N: m.N, D: m.D, n: m.n, d: m.d, c: r.a[1], r: r.b[1] };
    if (id === "predict") return kind === "right" ? tr("rPredict", o) : kind === "ans" ? tr("aPredict", o) : tr(j && j.kind === "add" ? "mPredAdd" : "mPredict");
    if (id === "build") return kind === "right" ? tr("rBuild") : kind === "ans" ? tr("aBuild") : tr(j.kind === "a" ? "mB1" : j.kind === "b" ? "mB2" : "mB3", o);
    if (id === "prod") {
      if (kind === "right") return m.g > 1 ? tr("rProdLow", o) : tr("rProd", o);
      if (kind === "ans") return tr("aProd", o);
      return j && j.kind === "add" ? tr("mProdAdd", { N: j.N, D: j.D }) : tr("mProd");
    }
    if (id === "cr") return kind === "miss" ? tr("mCR") : tr("rCR", o);
    if (id === "parts") return kind === "miss" ? tr("mParts") : tr("rParts", o);
    return kind === "right" ? tr("rPick", o) : kind === "ans" ? tr("aPick", { a: "1/216" }) : tr("mPick");
  },
  hints: function (r, id) {
    var k = id === "predict" ? ["hP1", "hP2", "hP3"] : id === "build" ? ["hB1", "hB2", "hB3"] : id === "prod" ? ["hQ1", "hQ2", "hQ3"] : id === "cr" ? ["hC1", "hC2", "hC3"] : id === "parts" ? ["hS1", "hS2", "hS3"] : ["hK1", "hK2"];
    return k.map(function (x) { return tr(x); });
  },
  working: function (r) {
    var m = nums(r), a = tr("wAll", { a: r.a[1], b: r.b[1], c: m.D }), b = tr("wOver", { a: r.a[0], b: r.b[0], c: r.a[0] * r.b[0] }), c = tr("wProd", { N: m.N, D: m.D });
    return m.g > 1 ? [a, b, c, tr("wLow", { N: m.N, D: m.D, n: m.n, d: m.d })] : [a, b, c];
  },
  snap: function (r, w, id) {
    var vis = counters(r, id), m = nums(r), six = r.steps[0] === "cr", a = six ? r.a : [w.a.n, w.a.d], b = six ? r.b : [w.b.n, w.b.d];
    return { firstNumerator: counters(r, id) || id === "build" ? a[0] : null, firstDenominator: six || w.a.d ? a[1] : null, secondNumerator: vis ? b[0] : null, secondDenominator: six || w.b.d ? b[1] : null,
      overlapParts: vis && a[0] && b[0] ? a[0] * b[0] : null, allParts: vis && a[1] && b[1] ? a[1] * b[1] : null, cardIndex: S.i, typed: w.f.slice(0, nFields(id)) };
  },
  solve: function (r, id, w) { this.reveal(r, id, w); },
  wrong: function (r, id, w) {
    var m = nums(r);
    if (id === "predict") w.f = [String(m.D + 1), ""];
    if (id === "build") { w.a = { n: 1, d: r.a[1] === 3 ? 4 : 3 }; w.b = { n: r.b[0], d: r.b[1] }; }
    if (id === "prod") w.f = [String(r.a[0] + r.b[0]), String(r.a[1] + r.b[1])];
    if (id === "cr") w.f = [String(r.b[1]), String(r.a[1])];
    if (id === "parts") w.f = [String(r.a[1] + r.b[1]), ""];
  },
  introArt: function (g, x, y, w, h) { sqDraw(g, x + w / 2 - 110, y + h / 2 - 100, 220, { n: 2, d: 3 }, { n: 4, d: 5 }); },
  pointer: function () {},
  geo: function () { return { sq: UQ.sq, a: S.w.a, b: S.w.b, f: S.w.f, foc: S.w.foc }; },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), m = nums(r), sx = 154, sy = 114, sq, zx, i;
    var FA0 = { n: 0, d: 0 }, ky = bh - 140;
    if (id === "build") {
      var zy = Math.min(60, bh - 414), yA, yB, yC;
      sq = Math.min(360, bh - 150); UQ.sq = sq; zx = sx + sq + 70;
      sqDraw(g, sx, sy, sq, w.a, w.b, { labels: true });
      txt(g, tr("lNum"), zx + 186 + 156, zy + 28, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: 300, sizes: ["micro"] });
      txt(g, tr("lDen"), zx + 514 + 156, zy + 28, { size: "micro", weight: REG, anchor: "middle", fill: C.inkSoft, maxw: 300, sizes: ["micro"] });
      yA = zy + 44; yB = yA + 118; yC = yB + 124;
      pickerRow(g, "a", zx, yA, COL.Ap, COL.Ad, tr("lCols"), r.a);
      pickerRow(g, "b", zx, yB, COL.Bp, COL.Bd, tr("lRows"), r.b);
      var ov = w.a.n && w.b.n ? w.a.n * w.b.n : "–", al = w.a.d && w.b.d ? w.a.d * w.b.d : "–";
      statStack(g, zx, yC, 264, 96, tr("lOver"), ov, COL.O); statStack(g, zx + 278, yC, 264, 96, tr("lAll"), al, C.inkSoft); statStack(g, zx + 556, yC, 264, 96, tr("lProd"), "?", C.good);
      return;
    }
    if (id === "pick") {
      sq = Math.min(330, bh - 150); UQ.sq = sq; zx = sx + sq + 60;
      sqDraw(g, sx, sy, sq, { n: r.a[0], d: r.a[1] }, { n: r.b[0], d: r.b[1] }, { labels: true });
      exprDraw(g, [{ n: r.a[0], d: r.a[1], fill: COL.Ad }, { s: "×" }, { n: r.b[0], d: r.b[1], fill: COL.Bd }, { s: "=" }, { s: "?", fill: COL.Od }], zx, sy + 40, 36);
      statLine(g, zx, sy + 112, 440, 76, tr("lAll"), m.D, C.inkSoft); statLine(g, zx, sy + 202, 440, 76, tr("lOver"), r.a[0] * r.b[0], COL.O);
      return;
    }
    /* predict / prod / cr / parts: a square, a row of fields, a keypad along the bottom */
    sq = Math.max(150, Math.min(250, bh - 268)); UQ.sq = sq; zx = sx + sq + 80;
    var ShowF = id === "prod" ? { a: { n: r.a[0], d: r.a[1] }, b: { n: r.b[0], d: r.b[1] } } : { a: FA0, b: FA0 };
    sqDraw(g, sx, sy, sq, ShowF.a, ShowF.b, { labels: id === "prod" });
    var fy = sy + 84;
    if (id === "predict") {
      exprDraw(g, [{ n: r.a[0], d: r.a[1], fill: COL.Ad }, { s: "×" }, { n: r.b[0], d: r.b[1], fill: COL.Bd }], zx, sy + 36, 36);
      txt(g, tr("lParts"), zx, fy + 52 + T.prompt * 0.35, { size: "prompt", fill: C.ink, maxw: 240, sizes: ["prompt", "label", "micro"] });
      fieldBox(g, 0, zx + 260, fy, 170, "?");
    } else if (id === "cr") {
      exprDraw(g, [{ n: r.a[0], d: r.a[1], fill: COL.Ad }, { s: "×" }, { n: r.b[0], d: r.b[1], fill: COL.Bd }], zx, sy + 36, 36);
      txt(g, tr("lCols"), zx, fy + 52 + T.label * 0.35, { size: "label", fill: COL.Ad, maxw: 190, sizes: ["label", "micro"] });
      fieldBox(g, 0, zx + 200, fy, 160, "?");
      txt(g, tr("lRows"), zx + 390, fy + 52 + T.label * 0.35, { size: "label", fill: COL.Bd, maxw: 150, sizes: ["label", "micro"] });
      fieldBox(g, 1, zx + 550, fy, 160, "?");
    } else if (id === "parts") {
      var it = [{ s: String(r.a[1]), fill: COL.Ad }, { s: "×" }, { s: String(r.b[1]), fill: COL.Bd }, { s: "=" }], ew = exprW(it, 56);
      exprDraw(g, it, zx, fy + 52, 56);
      fieldBox(g, 0, zx + ew + 24, fy, 190, tr("lParts"));
    } else {   /* prod */
      zx = sx + sq + 70;
      statLine(g, zx, sy, 330, 76, tr("lOver"), r.a[0] * r.b[0], COL.O); statLine(g, zx + 344, sy, 330, 76, tr("lAll"), m.D, C.inkSoft);
      var py = sy + 94;
      txt(g, tr("lProd"), zx, py + 52 + T.label * 0.35, { size: "label", fill: C.good, maxw: 176, sizes: ["label", "micro"] });
      fieldBox(g, 0, zx + 186, py, 200, tr("lTop"));
      gline(g, [zx + 186 + 200 + 12, py + 90], [zx + 186 + 200 + 32, py + 14], C.ink, 6);
      fieldBox(g, 1, zx + 186 + 200 + 44, py, 200, tr("lBot"));
      if (w.cmp && w.cmp.d > 0 && w.cmp.d <= 40 && w.cmp.n <= w.cmp.d) {
        var cx = bw - 44 - sq;
        cmpDraw(g, cx, sy, sq, w.cmp.n, w.cmp.d);
        txt(g, tr("lYours", { N: w.cmp.n, D: w.cmp.d }), cx + sq / 2, sy - 16, { size: "micro", anchor: "middle", fill: C.ink, maxw: sq + 80, sizes: ["micro"] });
      }
    }
    if (id === "prod" && S.closed) resultPanel(g, bw, ky, r); else keypad(g, bw, ky, nFields(id));
  },
  pillKeys: { sayPredict: 0, sayBuild: 0, sayProd: 0, sayCR: 0, sayParts: 0, sayPick: 0, rPredict: { p: 20 }, rBuild: 0, rProd: { N: 16, D: 30 }, rProdLow: { N: 18, D: 100, n: 9, d: 50 }, rCR: { c: 12, r: 18 }, rParts: { c: 12, r: 18, p: 216 }, rPick: { p: 216 },
    mPredict: 0, mPredAdd: 0, mB1: { a: "3/4" }, mB2: { b: "4/5" }, mB3: { a: "3/4", b: "4/5" }, mProd: 0, mProdAdd: { N: 11, D: 17 }, mCR: 0, mParts: 0, mPick: 0,
    aPredict: { p: 20 }, aBuild: 0, aProd: { N: 18, D: 100 }, aPick: { a: "1/216" },
    hP1: 0, hP2: 0, hP3: 0, hB1: 0, hB2: 0, hB3: 0, hQ1: 0, hQ2: 0, hQ3: 0, hC1: 0, hC2: 0, hC3: 0, hS1: 0, hS2: 0, hS3: 0, hK1: 0, hK2: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "unit_square_product_maker" });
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
