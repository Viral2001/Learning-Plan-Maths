// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch9_viral_newtools/class7_ch9_name_the_twins.html ("Name the Twins", M2.S9.T9.C43.2D1; the HTML's own id was class7_ch9_name_the_twins).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S9.T9.C43.2D1';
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
  .np-bob{transform-box:fill-box;transform-origin:center bottom;animation:npBob 1.8s ease-in-out infinite}
  @keyframes npBob{0%,100%{transform:translateY(0)}50%{transform:translateY(-7px)}}
  .np-halo{animation:npHalo 1.2s ease-in-out 3 both}
  @keyframes npHalo{0%,100%{opacity:.25}50%{opacity:.95}}
  @media (prefers-reduced-motion:reduce){.np-shake,.np-pop,.np-lay,.np-drop,.np-fold,.np-fade,.np-fadeout,.np-slide,.np-crease,.np-glow,.np-cardin{animation:none}.np-ring,.np-spark,.np-confetti,.np-draw{display:none}.np-halo{animation:none;opacity:.7}.np-bob{animation:none}}
`;

type Lang = 'en' | 'hi' | 'gu';
const normLang = (l: any): Lang => (l === 'hi' || l === 'gu' ? l : 'en');

// the HTML's markup minus #lang; no children are ever rendered into #scene / #ui by React (the engine draws them),
// and the memo keeps React from ever reconciling them
const Stage = React.memo(function Stage() {
  return (
    <div id="vroot">
      <div id="wrap">
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Name the Twins board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Name the Twins"></svg>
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
/* Name the Twins · M2.S9.T9.C43.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 9 Geometric Twins.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRpwXAABXRUJQVlA4IJAXAACwowCdASrQAuABPnk8nEokoyMhobVIuJAPCWVu4XXjvmICn/yHdFYX7L/V/3D/u3vmVd+gf0D9G/0P3D96Hiv+E/2n869U7xP82/2n9P/yX7yfPn+q/5n+Le4b+GfuD7gH8G/jf759YrzAf8//WeuZ6EfQA/hn/x6wX/u+oB+2Hpieyh/aP+7+6PwI/yL/n//X2AP//wHfoL9Z+8f7hfeOu/c17kHyt4S/uNoJbY79PHJTLPqDMr6cd6mZ40P56AW9JR61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6yNoo23RKSTUAQesCygfTiG70jAGqnHrVskXrKB9atJaipN5mR3AfU6/gIPWBZQPptqKD6ufVv31tC6nrKB9atki9ZPeH2UCO3wDO30Tmko9atki9XVViaAUlurOvNerAsoH1q2SL1dwMVAs2zVtz94T7ScFPGAVEqL/+D/E+tWyResnwa2DtFdlHA3hHswFgmdBeRq8ooyaFSUetWyResoFxW+7AKDmWIJuMB9s2cq4sfaWrZIvWUD1jenmcmbEPEsFR5WYkWr6nHEJdki9ZQPrVF1rSrTrG+eJqAUY4DdfrU4gzs6ygfWrYor5bqv37YTS1SlICv99SUZZlEQdZQPrVskXoqImCP17gHZPYDN5lizCfLpMIzf1ScCD1gV2gIoZhN/OrmWbCj1izXDbf3IPtwHV6sCygfWrYlqm2iBKfrajjYHzTpAnW60IihYWqqAIPKmnJrRrT9bUcXYk5A8ip3rg9paf1MWF6ygfWbqWSYYZVsOyXgllA9ZBj5dtkRd9FPLKB9Zup7qBonUlzyUKjjck6F67tD5vFv4KV2yResoFxW+8kcdroKvcdVXyOs1ESN4dDm90lHrNFfbVSUMEOZQSet557OSYBRsgTiTKQj1q2SLkhztmnxgnvL1LZIvV1GqqN78wAELyKQ+tUIcy4tunaWGwKJG7Iu6JnZmsaHSaOhhVQBBr4vQCrNPnOa0OUD61RIWbSNBplY2kCcRcwGrjsf8lzmzErAsoF9CXlgzzKAQIbiyAvWT4NnSVTbXhOS7IFGw7JF6ye8e4XoUe8Qof6EkBq1kDGzpKpuPz9QwrnVFYhc6esoH02td7cN8GXHfagxdbsNkyRceHZR4NpCMAGVEZAbk2/QMGriQWTNLxo2DVP3BJh0QU90qy4LXMzc1ilPIVfQfCBKb4uOcLi9kzS8aNg1cSCuiG2AsNo2NT6ELMsxF6GDVUSSJurqUBibxG9XpreNG7teNGwbplPxeyZGm1OvCLOT4A37KOvFO0Tm6qY22k4SLwzavPUbu140bBq4kFj6S7/rCsoGwAXZmPS1rlUgYHO2SIfQ5oMGFflAytI2jWcRwlVhby59fJ2MrAdbJIe5mAJDJhrSnJFLVskXrKB9atleOtBuUAQesCygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bJF6ygfWrZIvWUD61bIuAAP7/o0AAAAAAAAAAAAAAAAAAAAdPBRqrDzTCe1Krxsa1QljLsqXw7Xy45HJDX/pZTHmKza3z9L7jaLoX4OvMLI8SdpA+1djOBIdE9nIvfhNMdovYoWqEsZdl6MQ9j/ECJ91yKjqO5SakReAvLHfn2UvcHQyt77HiT964pNpV5gj6kuE5FPEDIlk7NeVhLFnX69C4Ll/ZwXeofyR36ezdU/FWVCx1YEFFRmCE9uvwmqp46nKDEnNMY9gS+aXs6az+tN9eyxjB/eGbB3+mJhBn3apooyJ8Wm/vb9tBPsYgCPgGRbKTDLFFVnMopPVqnMMmiI7nLhc64wIP+0Vis9R5dpN/Fwkct1pnNFv+E7cacJ3ALkA7kVT5sdMQkfu2P7/h4F8PgK8hNaIxeKaixYA5mTEGFNqV+WjN0CHljRz6QAP3ela1c19mlQbEys6f1hTO24J1/QNKxxcuYMkuZHpzw+IkSNg3Xn8LW7UVx6gy4hyIOw4R+8Xw4AEEsFAJ1iNFlPQRr7XdFjjcUSJgeA2fPjyvnEa3ihhOSR/rVLIsn0OdjX7ekYKnDgMtuKF/jqS++pw7p/S0XUQwnbIDrv0onAaVji5hMhuB4hbbdpptB/5+x6O2ToIbq3+TBiYM+8lVeEZJprz5cg66N1jcQBgr8WhvK2TsWitufHlrwHH8Irsig8n+nbZh7lN1qu+JT07NGgjgraHOseeBF8YPfgP/L9EhmsyhdBCSpOx9UEaf0naACJ49BENgJV9O+7I2Bz6gzLck6qZvZRk1wMhAmv9Mab2fA9+iaMrzD4dgTemd98wpo78ZLj0ujxxOntOAuQP2uT5f6clM2LDctUpYdmTIytPEIa/MyL/NtBzhdWOlCy9vPrsw8ZEms8YxMYS/Cw2XmZEd6GdEJTIxAAYmAsypqzP7xxdMhmnaKI5507yKtR8DRzyrP1MRGjCYWusgC+8QJfcx1hSYS0XDCCPSZ/wpNZmzKlwSjIA3+1kh3ni7V0EJLGTj07iDfgf4gluW0JjNta3vjYpHe603CxXFyw11D3SWTCyxGyFHRDXIig/omjK8dig5CUrlaL46Zv/8ZLjgblpz2seYc/lrGItfy/05IhYGECTYxITnhl6btP6EF6EWe48sT+Q1jT+Y4788+uudU9PLxoeL121ygHphZvGiXZ0ItX78t4E1x6aLO66Y0GrqKibJdu6jnnLH7tACvXmBBdemmDhG/8IRS754dj2LA2FffJjRejGuC7RJ9ocU3bZKtn8U0PsZtVAa2yqmTlq0mxwbB/aXTz11/Hv0bMpPIog0AK8P6sK5NwOmBcGB3UpBTRmoa6rWd2VtV0jHrtHh7z4bKWi0b18dOHxlODd24VxPvMAf4qb4TqLTIJjgOtyhnWgeRWnoev69qD0BRT7K8u4KANeHjv6YvbB6TcwiLmedl230lhgSUOh+2fF4d/NkHyKAH6g3N6k0v5VXzz5AqfdVeFMpIStQEIgLGq0SRwIiLXHambXUDBoAV4f1YVybgdMC3uGCy0lPUFbiP/q9vN+p+xDCkmfuXWDnfx5LkE2XhvcI4fem6AcF5EGk2+RyNG/zAfedlke2WRvlB4jUuZU8BZTAxy0aXJ+O5bSd5LHzYOtE0RuurS0ArPrxO+k4qI7XgoQY/OXKA2xSLum6P99zTjBqfzitWJF8RE0+19QwOQpEWUjvuiP0UekyEZj5oEvZHcaa1HjCqUDLKSgj8Qa4dIunVa6GCrreWnRHXIVe07mqHhi5S/C309AY8YYGr7LDKPWFlyPTKum+7v5JwdcCguDb9CNCH9a+cvHUazpSwlCwZoHE8IRCbwlS8NhfzZm01f4CkUsRsvjjk2mh/W96UHjQqmbKbkIyEN0RMVqfzitWJLLVMZ8FAXEXJr9gKLRS5EVtEYaBjrOF1ppKoTMyNajxhWsGav40lBILG7OkoMTxo8cgwy9GJ9miUl/hkyTKRjL+cEsxyIerqqgcyMQAjQfe5chr2HptzbLYsMudEOuWmqeUBbDOr0GuelB/a/37ELwQgqazaeHPNtcD++tlD2bo5Hc8CDxejNnAXfeUtgfwJDWoX532AqkuHtvfXYCyEsrLG1zvidO2WCq3Wfgsa48R2M5+r4iW9RthIGrtBgKx879fO3AA3T7eVYaZOPudxmt3XevBnPAi0QPSwiZRQKveBCoRXvBgKiTIDUWqKx+fMk+CJ0PQLgMgPxnlNqgGShDNqPoIdas4c9nJjnV1AbH4BHHp5M/SCyqKl039u380oDcbiZBcFXLJNdee98btplKwODwAYFtez3MQXXU29gzs2Nkula9UfKHcw7+MwoxTzHXEnGyhL5uMaDp/t6kFbZ5WRTADdPtzwQMvbM/jNbuu9eDOeGKw4EEBZts/B95MBiGRZGDH1k93tbG2Ikt/5/MZ1fymoeZuId6OY73zuTt3wRIJJuayV5Jzrp2ibGiuxOPwbCms1PZtycvsGLNgpzI7nV7x/ujfCcft9BAAhhXHZKAyQXj3+CzaWFBVOMAMcbKivGejQLWe0IZQmXBGKnAfUtoRT6gjk0ZPW1sX8l7Up0AzZikX9vjj68anHdhgCot8gX/EkaW7+R6OipNUgjQAIMhnj23oKx/aR7/g3hEkvfSKv11zAN8VHopDgQG+XvFKI9zbnX3o8CQzm5n1Jt1x8NETkBf8/ZsxVuv7Lt0hwMkp9WOmds6Qsw1VPVc4P0VF0oQA0F7QfmyFqmDckGjAR4/ZsLz2Qd5hy+DcG/G8pNc66XxC7EwEBZc5426Y/vqYipEyhXTyaQrwBBvUvb+oTfHFN6ZpswT9uWCYAK/uK61PnAKoUSP7m3nyaVkOBWluXuKep9KcBtX9h7GzUe3cYwFD2nyBtdLYDfnvTjOELPcO9YrfGXXcgmI50SBnjV6rBoQPvjegw9w6xmL4q2X6qvvj+Rb1+tEB2WE9bwJdD6O8OqQA5pEIleDMmKrZAH+a6h6rmRpcKTJGUbPJDLKDmMdRUCX03YadiVwl7BDQErnoAjRFZpBJnEgo4PCQHW6ocTTxPov+jCTvJoCjFKbyNZpcXhlbUY5lqumVw6uPiAc3gWzJP7I6l8AaoVWx22+jxVsRne+RydK4WPEpipPydnSMvYr4hvibD64T9smCglSIYa+pt7fnCOyaGWo5d/2E6RAbVi+VDTuR2Wx0EzGh3c/VtIh+RCn4hDFbbV1qYrQ2krnSrFehP7Lo4AfQxOoNCr4WanitXJjO6wTplW/5NwCxKUfV4FsJd8R6p63VosLkSaCS+t9c7NqdakDPOidjBCXO8ulYtSnlAtkJdvKemYg+2gk/U+mtb5X8q/l6tx406IGMURQQejhNiAMfi8LzvcMAju+IBR9QmrQSyBoOpXZkapQuYsBwWZ1LkWKR1zVawScRDSi7v37xlhm3fs8VdNXucbEnjMaV+8LwZEM1WbH3lcIa3XHIHKWyQuuuaSR4iUBFgH9ZyKi00xblU90MFbdgYln0GkEXoveUy7E9kVjZ+fIa0qYX4JXF+ohyX/NHT0K7DTpkvqI2ijhNiAMfi8LzvcMAju+QriHEx1QlOX1r9q98fX7sE3u5c0zJkm4NY0TlBgdxSh1rbCmwmiYWCckIed4YUrtt/0SWKJEhpZRD5gxRZFvrHqU06NWwZNRnnSEM8t83mFXieyjx8V1GEhEtF7J82ZqDFejlp5kE55zcA+FRqvsXyh8B8nlb/o9JB3mSEEgT+EMnyxBNw08zro4Ldj6/BZGtEo3jnefl3LfZ8gYAE90Xf4EDETfy4r69JNfoEUQ27nqqPQH4kVkSLfXnCnV5YgKudJkYgRaptG3KnYsR7EsOtyjFK+m3C1WsSJHfxI7FLTu5FIQIjNtAJNZw/9QcKccA5qBESp3NL1C2IeCa+a3mfDFlq0OxcM7seuCXtlGmICQd5khBIEga2pMQ22stbMpS0DwS0FrukwsunybPsQtKHlAEE90Xf4EDETfy49R/DDdDLY5jGRPv1h/2tVpgRknJdx5JAVLhlVH+G5K0c3tumrIh8SiysmgEvkC1DBzvtBcOESyuaEYBYmHrlwRKZzb8wl/CltihjBmelOUmdiUVhT3CPvJW5ORC7u8FFARyBHexGQi3BH6ArWQiyWDAM44S45EH7EM21xbQOi1uG8nMeH/TFkQ0EPfkKPd4AhyiWO23OKcbUWROTN4GBWRXH2GGkG/xTqGSd5FZZSIboQzylpoCc6Jx035hKTQd21cB/kEJxVuFzLNq3QWF+EFPMoRe2BDLwzYJ3PrjQQ/Jmqcfb2ac9o5YbJbLv2i13QYl+qYfFGltk3GGo5AFY+1WjwUUBHIEd7EZCLcEfoCtZCLK2qcErkTnkEha5z1YGbwxwRTMiLi2gK0dmmBvLEC+N6nIP95TyE2JvvLuXY0lup1iC8wB4nTCgyJpfv8sEP2Bv+qC15BMZKv7mFFKKRN+r6xWQwWf72XH97VYaXTP+xHkkz6f0bkVUMn+tWLBhw1xCNnjFz49xrzhav0HPei5pL1E8w16mB2lLfRjFgTEUPDUcgBi+0f1NACPo0y1CFrQNtYDWBTFO8YX04wWGZT38q1SbqBXXYSHLWvUYolEdo3NPg6XQm72QE36UM97DXBFcoQS4GwaPtiCJdOwEAlDrEq3DqlSLOoyrPauuSzplh7u4NGckt02/SE6YzLJQAcszwoTuylb0hkTbFeub8k8Lpifdh46V0P7nF161HxaYxsDHsbML1WQsdVk4J4zi/xwJ0ZiH7gWDznu3zneYMYRyhyBil5n8AHUjRG76CqD1D98rv3v4FPD6cRSRIncFi4iwv4M7bXd1QSrqy5nSnFcQWU1O8YX2jrg3MjMfNMuaArBW5wV3JM4/t8EE11qE6gPhgg+xcaPew1wSXjvrkfo/6XqHZaD8/t4aYtOCSh3XsxEyUYK+DChqniIoJDKkGELf54OBSMskAnzwsqaCYWIwrfjfbnMJ9tDd0YcGqkNx9b7F9BqyoBEprmDwcLbPSBdTIET09AnJSa8kU+KDDC0y4be3yYyIn78jRzaD7G4+bP62oSJGepqD1DcoV/mNz3YMV8b7fIfTiJmcQSQ1H33VLJMVNN5pk47rvynxKwpwOcuag3T3fLmfb3nkQFSfjpYf113hyXx3I9tJlHmzGnK4GsvZgyDOH3cBHYZINXrtkoJaiZGw7ptdciePjuXq6VbVuEFEqlstEscycLll0ZVE1WH52kF06sdGaJyeWr1vJsRaclZGgzB5ox/xCoZxDbwpOX8Scg+r/Yz0uRmr/H4+smypz0RE91Xgy6BKpvKiWGvZWQxUEOhSWuwInRwdmphyBllWMRsRfXWNV3vIWTDzu6dnLW3zQ6TSM4mD/r5VObRfYmJPNQDIen5b7LAiAEq4NQbqS+lS4KXzvcBG8ogtXbjqQ3X5GtpW6UIUZ9ycpSrccdsn5hbKry3P9apH4jgHK5HxAgk+P3YNNDAPbhsm9A+xHh5B41M7Mjaz0DQ70llyM1f5sBDzD2p6IXssZCsfqHHJ/9329xi/SLeHwHHSGBYE7vomCJf71LSqRsiqHHdIKhNCcIPm5YHxxXvkroAYng6QlTGDhiM5SyCUp0Wfi2Uq4viq8gGTLDPaXSosuv79oWQpjqaLN+bVnzT8njkxH8799OHAQg6Vq+WmXLCbHDuS37y5WnUp3rklxS5IbgUbQUeGsgR9rHmuRHvFxVOuj+Ia5XyhyQIY72sXtXfR9YRbBoc4nNaBamUR0AI7UIVx+Ed4n07GN4129CLwXcSbxxBBYbutTdKKLZgOfIBJd12A2PdUf+Dm5YHxxaDGNfuYGJ4GacHap9UpNKChqfMO9hW/qY6efzdPxai+HFftWIpW4Ugr6BFdj2f9whM5QPqLxyQcE1/U6Rf7xL43yanrAHJBHSgUu6qLPlgCWLVqhZSM/2d122mRQ7lRdR1X98frC5040ub6We1juBYJMHN6/DV9aO5lecN72I7LiBPSlPjSczBxmZVkBi1KWedi8/Hi3COmevttzRZH8Frpz5TR3AlPou3A9cjEjodv3AZ/WoILv7aw4R99P6LjgmInN46k54FO0LtvAiASaLQAP7GcJeH9l5ZheECRu6dd65zqLdnwuN7HZTL6ZIqoa3mGY2EKd7/AXF+kkrGOw0egrMTf0NBuXWbP9bNcm0XG5IR+X0TVJg3dTKFJ9tS7hwABMj6wGTK5JN27tc3etfAKLEAeKVy5NWNH/rMVCGRxH20CfskdWfew+qwAAAAAAAAAAAAAAAAAAAAAAAAAA=="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S9.T9.C43.2D1", DONE_ID = TOOL_ID + ".DONE";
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
  txt(parent, m[1], cx, cy - size * 0.27, { anchor: "middle", fill: fill }).setAttribute("font-size", size);   /* air above the bar: at -0.12 / 0.88 the two glyph boxes overlapped (qa OVERLAP "4" x "10") */
  el("line", { x1: cx - tw / 2, x2: cx + tw / 2, y1: cy, y2: cy, stroke: fill, "stroke-width": Math.max(3, size * 0.07), "stroke-linecap": "round" }, parent);
  txt(parent, m[2], cx, cy + size * 1.0, { anchor: "middle", fill: fill }).setAttribute("font-size", size);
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
function choose(v) { if (S.closed || !isPick(stepId())) return; S.chosen = v; sfx.tick(); R.lastAct = now(); if (ENG.onChoose) ENG.onChoose(v); invalidate(); }   /* ENG.onChoose: an opt-in hook (a pick that submits itself) */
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
var SAVE_KEY = "c7ch9:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Name the Twins
// KEY: name_the_twins
// PICS: hero_twins

/* NCERT Ganita Prakash Grade 7 ch 9 "Geometric Twins" - corresponding vertices, sides and angles, and the congruence statement (plan slot M2.S9.T9.C43.2D1).
   Learning object: TWO GIVEN congruent triangles (teal left, amber right, different tilts, one mirrored). The child drags the letters of the teal triangle onto the
   partner corners of the amber one, sees the matching parts light up in matching colours, then writes the statement in the six slots. "Land it" flies the teal
   triangle onto the amber one EXACTLY as the slots say (slot 1 -> slot 4, 2 -> 5, 3 -> 6: the best rigid map, flipped if that fits better, centroid on centroid so it
   can never leave the board): a right statement lands exactly, a wrong one lands crooked with the overhanging corners in coral. Right / wrong is decided by side
   lengths (tolerance TOLCM), never by eye; geo() also returns all 36 statements with their landing residual so a check can prove the two agree.
   Controls (validation .md 3.4): everything the child sets is done ON the figure - letters are dragged (or tapped) onto corners / into slots, and the amber triangle is
   turned by dragging the "Turn" handle drawn beside it (a tap also turns it over; it springs to the nearer half turn when let go, so the scale never has to change).
   Buttons are only for actions a gesture cannot do, in ONE slim rail (RW units) on the steps that need it: Ticks + Flip (match / write / ways), Clear (write / ways).
   "Land it" sits in the statement bar on ways / test / try only: there the landing IS the task. On write it would show right / wrong before Check, so Check lands it. */
Object.assign(STR, {
  title: ["Name the Twins", "जुड़वाँ को नाम दो", "જોડિયાંને નામ આપો"],
  blurb: ["Match the corners. Write the twin statement.", "शीर्ष मिलाओ। जुड़वाँ का कथन लिखो।", "શિરોબિંદુ મેળવો. જોડિયાંનું વિધાન લખો."],
  finishTitle: ["Twins named, corners matched", "जुड़वाँ का नाम, शीर्ष मिले", "જોડિયાંનાં નામ, શિરોબિંદુ મળ્યાં"],
  bTurn: ["Turn", "घुमाओ", "ફેરવો"], bFlip: ["Flip", "पलटो", "પલટો"], bTicks: ["Ticks", "निशान", "નિશાન"], bClear: ["Clear", "मिटाओ", "ભૂંસો"], bLand: ["Land it", "ऊपर रखो", "ઉપર મૂકો"],
  cWays: ["{n} of 6 ways", "6 में से {n} तरीके", "6 માંથી {n} રીત"], cTried: ["Tried {n} of 2", "2 में से {n} आज़माए", "2 માંથી {n} અજમાવ્યા"],
  /* tasks */
  tMatch: ["Drag each letter to its partner corner.", "हर अक्षर को उसके साथी शीर्ष पर खींचो।", "દરેક અક્ષરને તેના સાથી શિરોબિંદુ પર ખેંચો."],
  tWriteL: ["Fill the slots with each corner's partner.", "खानों में हर शीर्ष का साथी रखो।", "ખાનામાં દરેક શિરોબિંદુનો સાથી મૂકો."],
  tWriteF: ["Write it: partners go in the same place.", "लिखो: साथी एक ही जगह पर रखो।", "લખો: સાથી એક જ જગ્યાએ મૂકો."],
  tFix: ["Fix Chintu's statement. Swap two letters.", "चिंटू का कथन सुधारो। दो अक्षर बदलो।", "ચિંટુનું વિધાન સુધારો. બે અક્ષર બદલો."],
  tWays: ["Find 3 ways to write the same match.", "एक ही मेल को 3 तरीकों से लिखो।", "એક જ મેળને 3 રીતે લખો."],
  tTest: ["Chintu wrote {s}. Press Land it.", "चिंटू ने {s} लिखा। ऊपर रखो दबाओ।", "ચિંટુએ {s} લખ્યું. ઉપર મૂકો દબાવો."],
  tTry: ["Match {a} with {y}. Try both ways.", "{a} को {y} से मिलाओ। दोनों तरीके आज़माओ।", "{a} ને {y} સાથે મેળવો. બંને રીતે અજમાવો."],
  pSide: ["Which side of Δ{t} matches {s}?", "Δ{t} की कौन-सी भुजा {s} से मेल खाती है?", "Δ{t} ની કઈ બાજુ {s} સાથે મેળ ખાય છે?"],
  pName: ["{a} ≅ {b}. Partner of {c}?", "{a} ≅ {b}. {c} का साथी?", "{a} ≅ {b}. {c} નો સાથી?"],
  pAngle: ["Which angle of Δ{t} equals ∠{v}?", "Δ{t} का कौन-सा कोण ∠{v} के बराबर है?", "Δ{t} નો કયો ખૂણો ∠{v} જેટલો છે?"],
  pFault: ["Why did Chintu's statement land crooked?", "चिंटू का कथन टेढ़ा क्यों बैठा?", "ચિંટુનું વિધાન વાંકું કેમ બેઠું?"],
  pImp: ["Can {a} be matched with {y}?", "क्या {a} का साथी {y} हो सकता है?", "શું {a} નો સાથી {y} થઈ શકે?"],
  oFault: ["Long side on short", "लंबी भुजा छोटी पर", "લાંબી બાજુ ટૂંકી પર"], oAbc: ["Not in ABC order", "ABC क्रम में नहीं", "ABC ક્રમમાં નથી"], oCong: ["Not congruent", "सर्वांगसम नहीं", "એકરૂપ નથી"],
  oSides: ["No: sides differ", "नहीं: भुजाएँ अलग", "ના: બાજુઓ અલગ"], oTurn: ["Yes, turn it more", "हाँ, और घुमाओ", "હા, વધુ ફેરવો"], oAny: ["Yes, any letters", "हाँ, कोई भी अक्षर", "હા, કોઈ પણ અક્ષર"],
  /* the pill while a step is open */
  sMatch: ["Compare the sides round each corner.", "हर शीर्ष की भुजाओं की तुलना करो।", "દરેક શિરોબિંદુની બાજુઓની સરખામણી કરો."],
  sMatchTip: ["Tip: drag Turn to spin the orange triangle.", "'घुमाओ' खींचकर नारंगी त्रिभुज को घुमाओ।", "'ફેરવો' ખેંચીને નારંગી ત્રિકોણને ફેરવો."],
  sWrite: ["First goes with first, second with second.", "पहला पहले के साथ, दूसरा दूसरे के साथ।", "પહેલો પહેલા સાથે, બીજો બીજા સાથે."],
  sWays: ["Move letters as pairs, then Land it.", "अक्षर जोड़ी में रखो, फिर ऊपर रखो।", "અક્ષરો જોડીમાં મૂકો, પછી ઉપર મૂકો."],
  sTest: ["Press Land it. Watch the corners.", "ऊपर रखो दबाओ। शीर्ष देखो।", "ઉપર મૂકો દબાવો. શિરોબિંદુ જુઓ."],
  sTry: ["Make {a} and {y} partners. Land it.", "{a} और {y} को साथी बनाओ। ऊपर रखो।", "{a} અને {y} ને સાથી બનાવો. ઉપર મૂકો."],
  sPick: ["Look at the twins. Pick an answer.", "जुड़वाँ को देखो। उत्तर चुनो।", "જોડિયાંને જુઓ. જવાબ પસંદ કરો."],
  /* actions */
  mPlaced: ["{a} is now on corner {b}.", "{a} अब शीर्ष {b} पर है।", "{a} હવે શિરોબિંદુ {b} પર છે."],
  mAll: ["All placed. Press Check.", "सब रख दिए। जाँचें दबाओ।", "બધા મૂક્યા. તપાસો દબાવો."],
  mSel: ["Now tap the corner for {a}.", "अब {a} के लिए शीर्ष दबाओ।", "હવે {a} માટે શિરોબિંદુ દબાવો."],
  mSide: ["Left slots take {l}. Right take {r}.", "बाएँ खानों में {l}, दाएँ में {r}।", "ડાબા ખાનામાં {l}, જમણામાં {r}."],
  mLock: ["Those slots are already filled.", "वे खाने पहले से भरे हैं।", "એ ખાના પહેલેથી ભરેલા છે."],
  mNotAY: ["Put {a} with {y}, then Land it.", "{a} को {y} के साथ रखो, फिर ऊपर रखो।", "{a} ને {y} સાથે મૂકો, પછી ઉપર મૂકો."],
  mSameTry: ["You tried that one. Try the other.", "यह आज़मा चुके। दूसरा आज़माओ।", "આ અજમાવી લીધું. બીજું અજમાવો."],
  mHave: ["You found that one already.", "यह तुम पहले ही पा चुके हो।", "આ તમે પહેલેથી શોધી લીધું છે."],
  lOk: ["It landed. That statement is a correct one.", "ठीक बैठा। यह कथन सही है।", "બરાબર બેઠું. આ વિધાન સાચું છે."],
  lBad: ["Look where it put the corners.", "देखो, शीर्ष कहाँ चले गए।", "જુઓ, શિરોબિંદુ ક્યાં ગયા."],
  lTwo: ["Also correct. There are six altogether.", "यह भी सही। कुल छह तरीके हैं।", "આ પણ સાચું. કુલ છ રીત છે."],
  lMore: ["Another way! {n} of 6 found.", "एक और तरीका! 6 में से {n} मिले।", "બીજી રીત! 6 માંથી {n} મળી."],
  lAll: ["All six say the same thing.", "छहों एक ही बात कहते हैं।", "છએ છ એક જ વાત કહે છે."],
  /* Check */
  rMatch: ["Matched! Same colour, same part.", "मेल खा गए! एक रंग, एक भाग।", "મેળ ખાધો! એક રંગ, એક ભાગ."],
  mMatchM: ["{a}'s sides: {p}, {q}. {b}'s: {u}, {v} cm.", "{a} की भुजाएँ: {p}, {q}। {b} की: {u}, {v} सेमी।", "{a} ની બાજુઓ: {p}, {q}. {b} ની: {u}, {v} સેમી."],
  aMatch: ["These are the partner corners.", "ये साथी शीर्ष हैं।", "આ સાથી શિરોબિંદુ છે."],
  rWrite: ["Yes! Every corner has its partner.", "हाँ! हर शीर्ष का साथी सही है।", "હા! દરેક શિરોબિંદુનો સાથી સાચો છે."],
  mWriteM: ["{a} and {b} are not partners. Check sides.", "{a} और {b} साथी नहीं हैं। भुजाएँ देखो।", "{a} અને {b} સાથી નથી. બાજુઓ જુઓ."],
  aWrite: ["This statement lands exactly.", "यह कथन ठीक बैठता है।", "આ વિધાન બરાબર બેસે છે."],
  rWays: ["Three ways. They all say one thing.", "तीन तरीके। सब एक ही बात कहते हैं।", "ત્રણ રીત. બધી એક જ વાત કહે છે."],
  aWays: ["Here are three correct ways.", "ये रहे तीन सही तरीके।", "આ રહી ત્રણ સાચી રીત."],
  rTest: ["Now say what went wrong.", "अब बताओ क्या गलत हुआ।", "હવે કહો શું ખોટું થયું."],
  aTest: ["It lands crooked. Watch the corners.", "यह टेढ़ा बैठता है। शीर्ष देखो।", "આ વાંકું બેસે છે. શિરોબિંદુ જુઓ."],
  rTry: ["Neither way lands. Now say why.", "कोई तरीका नहीं बैठता। अब क्यों?", "કોઈ રીત બેસતી નથી. હવે કેમ?"],
  aTry: ["Neither way lands.", "कोई तरीका नहीं बैठता।", "કોઈ રીત બેસતી નથી."],
  rSide: ["Right! {s} and {t} are both {n} cm.", "सही! {s} और {t} दोनों {n} सेमी हैं।", "સાચું! {s} અને {t} બંને {n} સેમી છે."],
  rName: ["Right! Same order, same partners.", "सही! वही क्रम, वही साथी।", "સાચું! એ જ ક્રમ, એ જ સાથી."],
  rAngle: ["Right! ∠{v} = ∠{u} = {n}°.", "सही! ∠{v} = ∠{u} = {n}°।", "સાચું! ∠{v} = ∠{u} = {n}°."],
  rFault: ["Right! A long side hit a short one.", "सही! लंबी भुजा छोटी पर पड़ी।", "સાચું! લાંબી બાજુ ટૂંકી પર પડી."],
  rImp: ["Right! Their sides do not match.", "सही! उनकी भुजाएँ मेल नहीं खातीं।", "સાચું! તેમની બાજુઓ મેળ ખાતી નથી."],
  missPick: ["Look at the sides again.", "भुजाओं को फिर देखो।", "બાજુઓને ફરી જુઓ."],
  ansPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  /* hints: orienting, strategic, specific */
  hMa1: ["Look at the two sides at each corner.", "हर शीर्ष की दोनों भुजाएँ देखो।", "દરેક શિરોબિંદુની બંને બાજુઓ જુઓ."],
  hMa2: ["Find the corner with the same two sides.", "वही दो भुजाओं वाला शीर्ष ढूँढो।", "એ જ બે બાજુઓવાળું શિરોબિંદુ શોધો."],
  hMa3: ["{a} has sides {p} and {q} cm. Find it.", "{a} की भुजाएँ {p} और {q} सेमी हैं। ढूँढो।", "{a} ની બાજુઓ {p} અને {q} સેમી છે. શોધો."],
  hWr1: ["Read one by one: first with first.", "एक-एक करके पढ़ो: पहला पहले के साथ।", "એક-એક કરીને વાંચો: પહેલો પહેલા સાથે."],
  hWr2: ["Look at the sides before the corners.", "शीर्ष से पहले भुजाएँ देखो।", "શિરોબિંદુ પહેલાં બાજુઓ જુઓ."],
  hWr3: ["The shortest side lands on the shortest.", "सबसे छोटी भुजा सबसे छोटी पर बैठती है।", "સૌથી ટૂંકી બાજુ સૌથી ટૂંકી પર બેસે છે."],
  hRect: ["They share the side BD. Match it first.", "उनकी उभयनिष्ठ भुजा BD है। पहले उसे मिलाओ।", "તેમની સામાન્ય બાજુ BD છે. પહેલાં તેને મેળવો."],
  hWy1: ["Partners move together.", "साथी साथ-साथ चलते हैं।", "સાથી સાથે જ ખસે છે."],
  hWy2: ["If one letter moves, its partner moves too.", "एक अक्षर खिसके तो उसका साथी भी खिसके।", "એક અક્ષર ખસે તો તેનો સાથી પણ ખસે."],
  hWy3: ["Start the left side with {a}, then {b}, then {c}.", "बाईं ओर {a}, फिर {b}, फिर {c} रखो।", "ડાબી બાજુ {a}, પછી {b}, પછી {c} મૂકો."],
  hTe1: ["Press Land it and watch.", "ऊपर रखो दबाओ और देखो।", "ઉપર મૂકો દબાવો અને જુઓ."],
  hTe2: ["Does each side land on its partner?", "क्या हर भुजा अपने साथी पर बैठी?", "શું દરેક બાજુ તેના સાથી પર બેઠી?"],
  hTe3: ["Check the side that hangs over.", "जो भुजा बाहर निकली है उसे देखो।", "જે બાજુ બહાર નીકળી છે તે જુઓ."],
  hTr1: ["{a} must be partners with {y}.", "{a} को {y} का साथी बनाना है।", "{a} ને {y} નો સાથી બનાવવાનો છે."],
  hTr2: ["Compare the sides at {a} and at {y}.", "{a} और {y} की भुजाओं की तुलना करो।", "{a} અને {y} ની બાજુઓની સરખામણી કરો."],
  hTr3: ["{a} has a long and a medium side. {y} does not.", "{a} की एक लंबी, एक मध्यम भुजा है। {y} की नहीं।", "{a} ની એક લાંબી, એક મધ્યમ બાજુ છે. {y} ની નથી."],
  hPs1: ["Name the two corners of that side.", "उस भुजा के दोनों शीर्षों के नाम लो।", "એ બાજુનાં બંને શિરોબિંદુનાં નામ લો."],
  hPs2: ["Where did those two corners go?", "वे दोनों शीर्ष कहाँ गए?", "એ બંને શિરોબિંદુ ક્યાં ગયા?"],
  hPs3: ["{a} lands on {b}. Where does {c} land?", "{a} {b} पर बैठता है। {c} कहाँ बैठेगा?", "{a} {b} પર બેસે છે. {c} ક્યાં બેસશે?"],
  hPn3: ["{a} lands on {b}. Now follow the others.", "{a} {b} पर बैठता है। बाकी को देखो।", "{a} {b} પર બેસે છે. બાકીનાને જુઓ."],
  hPf3: ["{s} is {p} cm but {t} is {q} cm.", "{s} {p} सेमी है पर {t} {q} सेमी है।", "{s} {p} સેમી છે પણ {t} {q} સેમી છે."],
  hPi3: ["{a}'s sides: {p}, {q} cm. {y}'s: {u}, {v}.", "{a} की भुजाएँ: {p}, {q} सेमी। {y} की: {u}, {v}।", "{a} ની બાજુઓ: {p}, {q} સેમી. {y} ની: {u}, {v}."],
  hPn1: ["Move all three letters the same way.", "तीनों अक्षरों को एक ही तरह बदलो।", "ત્રણેય અક્ષરોને એક જ રીતે બદલો."],
  hPn2: ["Each letter keeps its own partner.", "हर अक्षर अपने साथी के साथ रहता है।", "દરેક અક્ષર પોતાના સાથી સાથે રહે છે."],
  hPa1: ["Find the partner corner of {v}.", "{v} का साथी शीर्ष ढूँढो।", "{v} નું સાથી શિરોબિંદુ શોધો."],
  hPa2: ["Partner corners have equal angles.", "साथी शीर्षों के कोण बराबर होते हैं।", "સાથી શિરોબિંદુના ખૂણા સરખા હોય છે."],
  hPf1: ["Which side landed on which?", "कौन-सी भुजा किस पर बैठी?", "કઈ બાજુ કોના પર બેઠી?"],
  hPf2: ["Compare the lengths of those sides.", "उन भुजाओं की लंबाई देखो।", "એ બાજુઓની લંબાઈ જુઓ."],
  hPi1: ["Look at the two sides at {a}.", "{a} की दोनों भुजाएँ देखो।", "{a} ની બંને બાજુઓ જુઓ."],
  hPi2: ["Turning never changes a side.", "घुमाने से भुजा नहीं बदलती।", "ફેરવવાથી બાજુ બદલાતી નથી."],
  w1: ["A congruence statement is an instruction.", "सर्वांगसमता का कथन एक निर्देश है।", "એકરૂપતાનું વિધાન એક સૂચના છે."],
  w2: ["First letter lands on first, second on second.", "पहला अक्षर पहले पर, दूसरा दूसरे पर बैठता है।", "પહેલો અક્ષર પહેલા પર, બીજો બીજા પર બેસે છે."],
  wPairs: ["Corresponding corners: {p}", "संगत शीर्ष: {p}", "અનુરૂપ શિરોબિંદુ: {p}"]
});

var TEAL = { fill: "#D9F1EE", stroke: "#1F8A83", chip: "#1F8A83", ink: "#FFFFFF" };
var AMB = { fill: "#FFEBC2", stroke: "#D9820A", chip: "#F2A33A", ink: "#1D2330" };
var PAIR = ["#5B55E7", "#D1318F", "#2E8540"];   /* matching colours: smallest angle / shortest side, middle, largest (no coral: that colour means "failed") */
var PERMS = [[0, 1, 2], [0, 2, 1], [1, 0, 2], [1, 2, 0], [2, 0, 1], [2, 1, 0]];
var CHR = 30, CHOFF = 46, TOLCM = 0.05, LAND_MS = 1300, V = null;
var SLOTSTEP = { write: 1, ways: 1, test: 1, "try": 1 };
var NOHL = { hl: false };
var RW = 170, RAIL = { match: ["ticks", "flip"], write: ["ticks", "flip", "clear"], ways: ["ticks", "flip", "clear"] };   /* the one slim button rail (170 units) and the steps that get it; every other step has none, so its figure gets the full width */
var TPW = 156, TPH = 60;   /* the Turn handle's pill (width is widened to its label) */

/* three rounds. tl / al = corner names of the teal / amber triangle; corr[i] = the amber corner that teal corner i lands on (only used to BUILD the pair: every
   judgement re-computes it from the side lengths). sides = AB, BC, CA of the teal triangle (cm; all different by >= 1 cm, so exactly one pairing works);
   rect = a rectangle cut along its diagonal (teal ABD, amber CDB). tilt / rot turn the triangles; mir mirrors the amber one. pre = slots filled for the child
   (locked, except on "ways", where it is only the starting order: that round needs 17 real clicks, not 24). */
var RR = [
  { steps: ["match", "write", "pick"], tl: ["A", "B", "C"], al: ["X", "Y", "Z"], sides: [4.5, 5.5, 3.5], tilt: 20, corr: [0, 1, 2], rot: -120, mir: false, ticks: true, pre: { lf: [0, 1, 2] }, pk: { t: "side", s: [1, 2], at: 1 } },
  { steps: ["match", "ways", "pick"], tl: ["H", "E", "N"], al: ["B", "I", "G"], sides: [4, 6, 5], tilt: 30, corr: [0, 1, 2], rot: -55, mir: true, ticks: true, pre: { lf: [0, 1, 2] }, pk: { t: "name", o: [2, 0, 1], at: 0 } },
  { steps: ["match", "write", "pick"], tl: ["A", "B", "D"], al: ["C", "D", "B"], rect: [5, 3.5], tilt: 0, rot: 0, corr: [0, 1, 2], ticks: false, pre: { lf: [0, 1, 2] }, pk: { t: "side", s: [0, 2], at: 2 } }
  /* educator feedback 2026-11-24 (M2.S9.T9.C43): the last three rounds (the fault-finder, the angle round and the "try it" round) were removed - three rounds are left */
];

/* ---------------------------------------------------------------- the geometry (cm, centroid at the origin, y down) ---- */
function crossP(a, b) { return a[0] * b[1] - a[1] * b[0]; }
function cen3(P) { var g = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3]; return P.map(function (p) { return [p[0] - g[0], p[1] - g[1]]; }); }
function sss3(ab, bc, ca) { var cA = (ab * ab + ca * ca - bc * bc) / (2 * ab * ca), sA = Math.sqrt(1 - cA * cA); return cen3([[0, 0], [ab, 0], [ca * cA, ca * sA]]); }
function opp3(P) { return [dist(P[1], P[2]), dist(P[2], P[0]), dist(P[0], P[1])]; }          /* side i is the side OPPOSITE corner i */
function rank3(a) { return a.map(function (x) { return 1 + a.filter(function (y) { return y < x - TOLCM; }).length; }); }   /* 1 = shortest side = smallest angle */
function ang3(P, i) { var a = unitP(subP(P[(i + 1) % 3], P[i])), b = unitP(subP(P[(i + 2) % 3], P[i])); return Math.acos(clampN(dotP(a, b), -1, 1)) / D2R; }
function model(r) {   /* T = teal corners (in tl order), U = amber corners (in al order), both in cm */
  if (r._T) return r;
  var T, U, i, p;
  if (r.rect) { var w = r.rect[0], h = r.rect[1]; T = cen3([[0, 0], [w, 0], [0, h]]); U = cen3([[w, h], [0, h], [w, 0]]); T = T.map(function (q) { return rotP(q, r.tilt || 0); }); U = U.map(function (q) { return rotP(q, r.rot || 0); }); }
  else { var base = sss3(r.sides[0], r.sides[1], r.sides[2]); T = base.map(function (q) { return rotP(q, r.tilt); }); U = [null, null, null]; for (i = 0; i < 3; i++) { p = base[i]; if (r.mir) p = [-p[0], p[1]]; U[r.corr[i]] = rotP(p, r.rot); } }
  r._T = T; r._U = U; r._a = opp3(T); r._b = opp3(U); r._rk = rank3(r._a); r._rkU = rank3(r._b); r._tp = PERMS.filter(function (m) { return permOk(r, m); })[0];
  return r;
}
function permOk(r, m) {   /* corner i of the teal triangle lands on corner m[i] of the amber one: right iff the side opposite is equal (a stated tolerance of TOLCM cm) */
  if (m.some(function (v) { return v == null; }) || m.slice().sort().join("") !== "012") return false;
  var a = r._a || model(r)._a, b = r._b; return m.every(function (v, i) { return Math.abs(a[i] - b[v]) < TOLCM; });
}
function stmtOf(w) {   /* the six slots -> { lf: teal letters in slot order, rg: amber letters, m: the pairing they write }, or null while a slot is empty */
  var s = w.sl, i, m = [null, null, null];
  for (i = 0; i < 6; i++) if (s[i] == null) return null;
  for (i = 0; i < 3; i++) m[s[i]] = s[3 + i];
  return { lf: s.slice(0, 3), rg: s.slice(3), m: m };
}
function stmtText(r, lf, rg) { return "Δ" + lf.map(function (i) { return r.tl[i]; }).join("") + " ≅ Δ" + rg.map(function (j) { return r.al[j]; }).join(""); }
function sideStr(r, i, j) { return r.al[Math.min(i, j)] + r.al[Math.max(i, j)]; }
function around(P, i) { var a = opp3(P); return [a[(i + 1) % 3], a[(i + 2) % 3]].sort(function (x, y) { return y - x; }); }   /* the two sides at corner i, longest first */

/* ---------------------------------------------------------------- Land it: a rigid map decided by the slots ---- */
function landFrame(Pt, Pa, lf, rg) {   /* the best rigid map of the teal corners onto the corners the slots name (slot 1 -> slot 4, 2 -> 5, 3 -> 6): centroid on centroid, then the turn (and, if it fits better, the flip)
                                           that brings the named pairs closest. Exact for a right statement; a wrong one lands crooked, and a landing can never leave the board. */
  var c0 = mulP(addP(addP(Pt[0], Pt[1]), Pt[2]), 1 / 3), c1 = mulP(addP(addP(Pa[0], Pa[1]), Pa[2]), 1 / 3), a = lf.map(function (i) { return subP(Pt[i], c0); }), b = rg.map(function (j) { return subP(Pa[j], c1); });
  var best = null, fl, S, sd, sc, th, e, q;
  for (fl = 0; fl < 2; fl++) {
    S = a.map(function (v) { return fl ? [v[0], -v[1]] : v; }); sd = 0; sc = 0;
    for (q = 0; q < 3; q++) { sd += dotP(S[q], b[q]); sc += crossP(S[q], b[q]); }
    th = Math.atan2(sc, sd) / D2R; e = 0;
    for (q = 0; q < 3; q++) e += Math.pow(dist(rotP(S[q], th), b[q]), 2);
    if (!best || e < best.e - 1e-9) best = { e: e, th: th, refl: !!fl };
  }
  return { c0: c0, c1: c1, th: best.th, refl: best.refl };
}
function landAt(F, p, t) {   /* the point p after a fraction t of the flight: a POSE (centre, turn, flip through edge-on), never a vertex-by-vertex blend */
  var e = ease(t), d = subP(p, F.c0), sp = F.refl ? Math.cos(Math.PI * e) : 1;
  return addP(lerpP(F.c0, F.c1, e), rotP([d[0], d[1] * sp], F.th * e));
}

/* ---------------------------------------------------------------- the amber triangle's pose, the layout ---- */
function busy(w) { return !!w.an && now() - w.an.t0 < w.an.ms; }
function poseOf(w, rest) {   /* rest = the settled pose (the scale and the layout use it); otherwise what is on screen now: swung by hand, or mid flip / turn */
  if (rest) return { rot: w.rot, fl: w.fl };
  if (w.spin) return { rot: w.spin.cur, fl: w.fl };
  var a = w.an, t = a ? clampN((now() - a.t0) / a.ms, 0, 1) : 1, e;
  if (!a || t >= 1) { w.an = null; return { rot: w.rot, fl: w.fl }; }
  e = ease(t); return { rot: a.r0 + (a.r1 - a.r0) * e, fl: a.f0 + (a.f1 - a.f0) * e };
}
function vecsA(r, pz) { return r._U.map(function (p) { return rotP([p[0] * pz.fl, p[1]], pz.rot); }); }
function fitK(vs, hw, hh) {   /* the biggest scale at which every corner AND its letter stays inside the half-box (centroid-centred, so a half turn cannot change it) */
  var k = 120, i, v, d, ux, uy;
  for (i = 0; i < 3; i++) {
    v = vs[i]; d = Math.hypot(v[0], v[1]) || 1; ux = Math.abs(v[0]) / d; uy = Math.abs(v[1]) / d;
    if (Math.abs(v[0]) > 1e-6) k = Math.min(k, (hw - CHR - CHOFF * ux) / Math.abs(v[0]));
    if (Math.abs(v[1]) > 1e-6) k = Math.min(k, (hh - CHR - CHOFF * uy) / Math.abs(v[1]));
  }
  return Math.max(k, 14);
}
function barGeom(y) {   /* "Δ [1][2][3] ≅ Δ [1][2][3]" */
  var o = { y: y, slot: [], dl: 82, eq: 432, dr: 502 }, i;
  for (i = 0; i < 3; i++) o.slot.push({ x: 120 + 92 * i, y: y + 10, w: 84, h: 84 });
  for (i = 0; i < 3; i++) o.slot.push({ x: 540 + 92 * i, y: y + 10, w: 84, h: 84 });
  o.land = { x: 848, y: y, w: 230, h: 104 }; o.count = { x: 1094, y: y + 20, w: 338, h: 64 }; return o;
}
/* the Turn handle: a pill just outside the middle of one side of the amber triangle (drawn clear of that side's ticks and of every corner letter) */
function turnW() { return Math.max(TPW, Math.ceil(measure(tr("bTurn"), T.micro)) + 108); }
function spotOn(P, o, i, pw) {   /* its centre, for side i (the side opposite corner i) */
  var a = P[(i + 1) % 3], b = P[(i + 2) % 3], m = midP(a, b), u = unitP(subP(b, a)), n = [-u[1], u[0]];
  if (dotP(n, subP(m, o)) < 0) n = mulP(n, -1);
  return addP(m, mulP(n, 36 + Math.abs(n[0]) * pw / 2 + Math.abs(n[1]) * TPH / 2));
}
function spotScore(c, pw, card, Lc) {   /* > 0 when the handle (its 104-unit hit box too) leaves every corner letter alone and the pill sits wholly inside the card */
  var x0 = c[0] - pw / 2, x1 = c[0] + pw / 2, s = Math.min(x0 - card.x - 14, card.x + card.w - 14 - x1, c[1] - TPH / 2 - card.y - 14, card.y + card.h - 14 - (c[1] + TPH / 2)), j, dx, dy;
  for (j = 0; j < 3; j++) { dx = Math.max(x0 - Lc[j][0], 0, Lc[j][0] - x1); dy = Math.max(c[1] - 52 - Lc[j][1], 0, Lc[j][1] - (c[1] + 52)); s = Math.min(s, Math.hypot(dx, dy) - (CHR + 8)); }
  return s;
}
function bestSpot(r, k, o, card, pw) {   /* the side whose spot is clear in BOTH mirror poses (a half turn only carries the spot through the centre of a centred card) */
  var best = { i: 0, s: -1e9 }, i, s, poses = [1, -1].map(function (fl) {
    var P = vecsA(r, { rot: 0, fl: fl }).map(function (p) { return [o[0] + p[0] * k, o[1] + p[1] * k]; });
    return { P: P, L: P.map(function (p) { return addP(p, mulP(unitP(subP(p, o)), CHOFF)); }) };
  });
  for (i = 0; i < 3; i++) { s = Math.min.apply(null, poses.map(function (q) { return spotScore(spotOn(q.P, o, i, pw), pw, card, q.L); })); if (s > best.s) best = { i: i, s: s }; }
  return best;
}
function turnSpot(w) {   /* where the handle is drawn now: beside the amber triangle as it is on screen, kept inside the card at rest */
  var cA = V.cards[1], c = spotOn(V.Pa, V.o[1], V.hs, V.pw);
  return w.spin ? c : [clampN(c[0], cA.x + 14 + V.pw / 2, cA.x + cA.w - 14 - V.pw / 2), clampN(c[1], cA.y + 14 + TPH / 2, cA.y + cA.h - 14 - TPH / 2)];
}
function layout(bw, bh, id, r, w) {
  model(r);
  var pk = isPick(id), barOn = id !== "match", rows = pk ? null : RAIL[id] || null, top = 34, bot = 26, barH = 104, M = 40, gap = 24;
  var stH = bh - top - bot - (barOn ? barH + 14 : 0), cw = (bw - 2 * M - gap - (rows ? RW + gap : 0)) / 2, cy = top + stH / 2;
  var cT = { x: M, y: top, w: cw, h: stH }, cA = { x: M + cw + gap, y: top, w: cw, h: stH }, oT = [cT.x + cw / 2, cy], oA = [cA.x + cw / 2, cy];
  /* ONE scale per STEP, fitted to what THIS step draws (the cards of a step with no rail are the full width), and it holds in both mirror poses so Flip and Turn never resize the board */
  var hw = cw / 2 - 10, hh = stH / 2 - 8, pw = turnW(), hs = 0, bs, n = 0;
  var k = Math.min(fitK(r._T, hw, hh), fitK(vecsA(r, { rot: 0, fl: 1 }), hw, hh), fitK(vecsA(r, { rot: 0, fl: -1 }), hw, hh));
  if (rows) { do { bs = bestSpot(r, k, oA, cA, pw); if (bs.s >= 0) break; k *= 0.97; } while (++n < 30); hs = bs.i; }
  var vA = vecsA(r, poseOf(w, false));
  V = { bw: bw, bh: bh, id: id, k: k, cards: [cT, cA], o: [oT, oA], stH: stH, top: top, hs: hs, pw: pw, rail: rows ? { x: bw - M - RW, rows: rows } : null,
    Pt: r._T.map(function (p) { return [oT[0] + p[0] * k, oT[1] + p[1] * k]; }), Pa: vA.map(function (p) { return [oA[0] + p[0] * k, oA[1] + p[1] * k]; }),
    bar: barOn ? barGeom(bh - bot - barH) : null };
  return V;
}
function homeOf(i, amber) { var P = amber ? V.Pa : V.Pt, o = V.o[amber ? 1 : 0], d = unitP(subP(P[i], o)); return addP(P[i], mulP(d, CHOFF)); }
function dropOf(i, j) { var o = V.o[1], d = unitP(subP(V.Pa[j], o)); return subP(V.Pa[j], mulP(d, 14)); }   /* a teal letter dropped on amber corner j sits just inside it, beside amber's own letter */
function nearAmber(x, y, lim) { var best = -1, bd = lim, j, d; for (j = 0; j < 3; j++) { d = dist([x, y], V.Pa[j]); if (d < bd) { bd = d; best = j; } } return best; }
function slotAt(x, y) { var B = V.bar, n, s; if (!B) return -1; for (n = 0; n < 6; n++) { s = B.slot[n]; if (x >= s.x - 12 && x <= s.x + s.w + 12 && y >= s.y - 12 && y <= s.y + s.h + 12) return n; } return -1; }

/* ---------------------------------------------------------------- actions ---- */
function fresh() { if (S.pill.kind === "good") say(stageSay()); }   /* the praise for the step before gives way to this step's own line on the child's first action */
function nudge(text) { sfx.miss(); say(text, "miss"); invalidate(); }   /* a refused / wrong experiment: it says so but spends no try */
function locked(r, n, id) { var p = r.pre; if (!p || id === "ways") return false; if (n < 3) return !!p.lf; return !!p.rg && !!r.fix && id !== "write"; }
function changed() { var w = S.w; w.land = null; w.sel = null; }
function used(w, side, idx) { var lo = side ? 3 : 0, k; for (k = lo; k < lo + 3; k++) if (w.sl[k] === idx) return k; return -1; }
function canGrab(r, id, nm) {
  var c = nm.charAt(0), n; if (S.closed) return false;
  if (id === "match") return c === "t";
  if (!SLOTSTEP[id]) return false;
  if (c === "s") return !locked(r, +nm.charAt(1), id);
  for (n = c === "a" ? 3 : 0; n < (c === "a" ? 6 : 3); n++) if (!locked(r, n, id)) return true;
  return false;
}
function putLetter(amber, idx, n) {
  var w = S.w, r = roundOf(), id = stepId(), lo = amber ? 3 : 0, k;
  if ((n >= 3) !== amber) { nudge(tr("mSide", { l: r.tl.join(" "), r: r.al.join(" ") })); return false; }
  if (locked(r, n, id)) { nudge(tr("mLock")); return false; }
  for (k = lo; k < lo + 3; k++) if (w.sl[k] === idx && !locked(r, k, id)) w.sl[k] = null;
  w.sl[n] = idx; changed(); sfx.pop(); return true;
}
function autoFill(amber, idx) {
  var w = S.w, r = roundOf(), id = stepId(), lo = amber ? 3 : 0, k, at = used(w, amber, idx);
  if (at >= 0) { if (!locked(r, at, id)) { w.sl[at] = null; changed(); sfx.tick(); } else nudge(tr("mLock")); return; }
  for (k = lo; k < lo + 3; k++) if (w.sl[k] == null && !locked(r, k, id)) { putLetter(amber, idx, k); return; }
}
function placeTile(i, j) {
  var w = S.w, r = roundOf(), k;
  for (k = 0; k < 3; k++) if (w.m[k] === j) w.m[k] = null;
  w.m[i] = j; w.sel = null; sfx.pop();
  say(w.m.every(function (v) { return v != null; }) ? tr("mAll") : tr("mPlaced", { a: r.tl[i], b: r.al[j] }), "info");
}
function startLand(w, s) { w.land = { key: s.lf.join("") + "-" + s.rg.join(""), lf: s.lf, rg: s.rg, m: s.m, t0: now(), ok: permOk(roundOf(), s.m) }; tween(LAND_MS + 120); }
function landIt() {
  var w = S.w, r = roundOf(), id = stepId(), s = stmtOf(w), n, mk;
  if (!s || S.closed) return;
  if (id === "try" && s.m[r.imp.a] !== r.imp.y) { nudge(tr("mNotAY", { a: r.tl[r.imp.a], y: r.al[r.imp.y] })); return; }
  mk = s.m.join(""); startLand(w, s); w.landed++;
  if (id === "try") {
    if (w.tried.indexOf(mk) >= 0) { nudge(tr("mSameTry")); return; }
    w.tried.push(mk); if (w.tried.length >= 2) { sfx.miss(); say(tr("rTry"), "info"); } else nudge(tr("lBad")); return;
  }
  if (!w.land.ok) { nudge(tr("lBad")); return; }
  w.hl = true;
  if (id === "ways") {
    mk = s.lf.join("");
    if (w.found.indexOf(mk) >= 0) { say(tr("mHave"), "info"); return; }
    w.found.push(mk); n = w.found.length; sfx.ok();
    say(n === 1 ? tr("lOk") : n === 2 ? tr("lTwo") : n === 6 ? tr("lAll") : tr("lMore", { n: n }), "good"); return;
  }
  sfx.ok(); say(tr("lOk"), "good");
}
function doFlip() { var w = S.w; if (busy(w)) return; fresh(); w.an = { t0: now(), ms: 560, r0: w.rot, r1: w.rot, f0: w.fl, f1: -w.fl }; w.fl = -w.fl; tween(640); sfx.fold(); }
function turnTo(w, from, to) { w.an = { t0: now(), ms: 320, r0: from, r1: to, f0: w.fl, f1: w.fl }; w.rot = to; tween(380); sfx.fold(); }
function turnPointer(kind, x, y, moved) {   /* the Turn handle: drag it round the amber triangle's middle; let go and it settles on the nearer half turn (a tap turns it over) */
  var w = S.w, a = angOf(V.o[1], [x, y]), s = w.spin, turns;
  if (kind === "down") { if (S.closed || busy(w) || !RAIL[stepId()]) return; fresh(); w.spin = { prev: a, cur: w.rot, r0: w.rot }; return; }
  if (!s) return;
  if (kind === "move") { s.cur += angDiff(a, s.prev); s.prev = a; return; }
  w.spin = null; turns = kind === "cancel" ? 0 : moved ? Math.round((s.cur - s.r0) / 180) : 1;
  if (turns || Math.abs(s.cur - s.r0) > 1) turnTo(w, s.cur, s.r0 + 180 * turns);
}
function doClear() {
  var w = S.w, r = roundOf(), id = stepId(), k; fresh();
  for (k = 0; k < 6; k++) if (!locked(r, k, id)) w.sl[k] = null;
  changed(); sfx.tick();
}
function anyToClear(w, r, id) { var k; for (k = 0; k < 6; k++) if (!locked(r, k, id) && w.sl[k] != null) return true; return false; }

/* ---------------------------------------------------------------- drawing pieces ---- */
function bubble(g, p, label, pal, o) {   /* a letter: a coloured disc. o.name = a drag handle (hit circle r 48); o.ghost = "already used" (hollow); o.ring = pair colour */
  o = o || {}; var r = o.r || CHR, h = grp(g, o.name ? { "data-drag": o.name } : {}), fs = o.fs || "prompt";
  if (o.name) el("circle", { cx: p[0], cy: p[1], r: Math.max(52, r + 14), fill: "transparent" }, h);
  if (o.grab) el("circle", { cx: p[0], cy: p[1], r: r + 11, fill: "none", stroke: o.sel ? C.purple : "#8B86F0", "stroke-width": o.sel ? 7 : 4, "stroke-dasharray": o.sel ? null : "2 9", "stroke-linecap": "round" }, h);
  if (o.ghost) { el("circle", { cx: p[0], cy: p[1], r: r, fill: "#fff", "fill-opacity": 0.8, stroke: pal.chip, "stroke-width": 4, "stroke-dasharray": "3 8", "stroke-linecap": "round" }, h); }
  else el("circle", { cx: p[0], cy: p[1], r: r, fill: pal.chip, stroke: "#fff", "stroke-width": 4 }, h);
  if (o.ring) el("circle", { cx: p[0], cy: p[1], r: r + 5, fill: "none", stroke: o.ring, "stroke-width": 6 }, h);
  txt(h, label, p[0], p[1] + T[fs] * 0.35, { size: fs, anchor: "middle", fill: o.ghost ? pal.chip : pal.ink });
  return h;
}
function wedge(g, v, p1, p2, n, col) {   /* the angle at v: a tinted sector and n arc marks (n = the angle's rank) */
  var a1 = angOf(v, p1), d = angDiff(angOf(v, p2), a1), q0 = polar(v, 34, a1), q1 = polar(v, 34, a1 + d), i;
  el("path", { d: "M" + v[0].toFixed(1) + " " + v[1].toFixed(1) + " L" + q0[0].toFixed(1) + " " + q0[1].toFixed(1) + " A34 34 0 0 " + (d > 0 ? 1 : 0) + " " + q1[0].toFixed(1) + " " + q1[1].toFixed(1) + " Z", fill: col, "fill-opacity": 0.42, stroke: "none" }, g);
  for (i = 0; i < n; i++) el("path", { d: arcXY(v, 42 + i * 10, a1, a1 + d), fill: "none", stroke: col, "stroke-width": 4.5, "stroke-linecap": "round" }, g);
}
function drawTri(g, P, pal, rk, w, ghost, ticks) {
  el("path", { d: pathOf(P), fill: pal.fill, "fill-opacity": ghost ? 0.4 : 1, stroke: pal.stroke, "stroke-width": ghost ? 4 : 6, "stroke-linejoin": "round", "stroke-dasharray": ghost ? "12 10" : null }, g);
  if (ghost) return;
  var i, a, b;
  for (i = 0; i < 3; i++) {
    a = P[(i + 1) % 3]; b = P[(i + 2) % 3];
    if (w.hl) gline(g, a, b, PAIR[rk[i] - 1], 10);
    if (ticks || w.hl) equalTicks(g, a, b, rk[i], C.ink, 17);
  }
  if (w.hl) for (i = 0; i < 3; i++) wedge(g, P[i], P[(i + 1) % 3], P[(i + 2) % 3], rk[i], PAIR[rk[i] - 1]);
}
function drawLand(g, w, k) {   /* the teal copy flying onto the amber triangle: no letters on it (coloured corner dots instead), so a landing never stacks two letters */
  var ld = w.land, p = clampN((now() - ld.t0) / LAND_MS, 0, 1), F = landFrame(V.Pt, V.Pa, ld.lf, ld.rg), cp = V.Pt.map(function (q) { return landAt(F, q, p); });
  var gg = grp(g, { "pointer-events": "none" }), tol = TOLCM * k * 1.2, bad = [], i, j, r = roundOf();
  if (p >= 1 && ld.ok) el("path", { d: pathOf(V.Pa), fill: "none", stroke: C.good, "stroke-width": 16, "stroke-linejoin": "round", opacity: 0.35 }, gg);
  el("path", { d: pathOf(cp), fill: TEAL.fill, "fill-opacity": 0.6, stroke: TEAL.stroke, "stroke-width": 6, "stroke-linejoin": "round", "stroke-dasharray": "16 11" }, gg);
  if (p < 1) return;
  for (i = 0; i < 3; i++) bad[i] = dist(cp[i], V.Pa[ld.m[i]]) > tol;
  if (!ld.ok) {
    for (i = 0; i < 3; i++) { j = (i + 1) % 3; if (bad[i] || bad[j]) gline(gg, cp[i], cp[j], C.coral, 9); }
    for (i = 0; i < 3; i++) if (bad[i]) { gline(gg, cp[i], V.Pa[ld.m[i]], C.coralDark, 4, "3 10"); el("circle", { cx: cp[i][0], cy: cp[i][1], r: 20, fill: "none", stroke: C.coral, "stroke-width": 7 }, gg); }
  }
  for (i = 0; i < 3; i++) el("circle", { cx: cp[i][0], cy: cp[i][1], r: 9, fill: bad[i] ? C.coralDark : PAIR[r._rk[i] - 1], stroke: "#fff", "stroke-width": 3 }, gg);
}
function turnHandle(g, c, w) {   /* a filled pill with the turn arrow and its word, ringed with the dots every pick-up-able thing here wears; hit box 104 high */
  var pw = V.pw, h = grp(g, { "data-drag": "rot" }), lw = measure(tr("bTurn"), T.micro), x0 = c[0] - (40 + 10 + lw) / 2;
  el("rect", { x: c[0] - pw / 2 - 12, y: c[1] - 52, width: pw + 24, height: 104, fill: "transparent" }, h);
  el("rect", { x: c[0] - pw / 2 - 9, y: c[1] - TPH / 2 - 9, width: pw + 18, height: TPH + 18, rx: TPH / 2 + 9, fill: "none", stroke: w.spin ? C.purple : "#8B86F0", "stroke-width": w.spin ? 6 : 4, "stroke-dasharray": w.spin ? null : "2 9", "stroke-linecap": "round" }, h);
  el("rect", { x: c[0] - pw / 2, y: c[1] - TPH / 2, width: pw, height: TPH, rx: TPH / 2, fill: "url(#sAccent)", stroke: "#fff", "stroke-width": 4 }, h);
  turnIcon(h, x0 + 20, c[1], "#fff", true, 0.95);
  txt(h, tr("bTurn"), x0 + 50, c[1] + T.micro * 0.35, { size: "micro", fill: "#fff" });
}
function deltaSign(g, x, y) { el("path", { d: "M" + x + " " + (y - 19) + " L" + (x + 24) + " " + (y + 17) + " L" + (x - 24) + " " + (y + 17) + " Z", fill: "none", stroke: C.ink, "stroke-width": 6, "stroke-linejoin": "round" }, g); }
function congSign(g, x, y) {
  el("path", { d: "M" + (x - 24) + " " + (y - 14) + " q12 -14 24 0 t24 0", fill: "none", stroke: C.ink, "stroke-width": 6, "stroke-linecap": "round" }, g);
  gline(g, [x - 24, y + 6], [x + 24, y + 6], C.ink, 6); gline(g, [x - 24, y + 22], [x + 24, y + 22], C.ink, 6);
}
function drawBar(g, w, r, id, live, plain) {
  var B = V.bar, n, s, ctr, amber, idx, ring, rk, st = stmtOf(w), dn = w.dr && w.dr.nm.charAt(0) === "s" ? +w.dr.nm.charAt(1) : -1;
  el("rect", { x: 40, y: B.y, width: 784, height: 104, rx: 28, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
  deltaSign(g, B.dl, B.y + 48); congSign(g, B.eq, B.y + 42); deltaSign(g, B.dr, B.y + 48);
  for (n = 0; n < 6; n++) {
    s = B.slot[n]; amber = n >= 3; idx = w.sl[n]; ctr = [s.x + s.w / 2, s.y + s.h / 2];
    el("rect", { x: s.x, y: s.y, width: s.w, height: s.h, rx: 18, fill: idx == null || n === dn ? "#FFFDF7" : "#fff", stroke: amber ? AMB.stroke : TEAL.stroke, "stroke-width": 4, "stroke-dasharray": idx == null || n === dn ? "9 8" : null, opacity: locked(r, n, id) ? 0.9 : 1 }, g);
    if (idx == null || n === dn) txt(g, String(n % 3 + 1), ctr[0], ctr[1] + 11, { size: "label", anchor: "middle", fill: "#B9B3A2" });
  }
  for (n = 0; n < 6; n++) {
    s = B.slot[n]; amber = n >= 3; idx = w.sl[n]; ctr = [s.x + s.w / 2, s.y + s.h / 2];
    if (idx == null || n === dn) continue;
    ring = null; if (!plain && w.land && w.land.ok && st && w.land.key === st.lf.join("") + "-" + st.rg.join("")) ring = PAIR[r._rk[amber ? st.lf[n - 3] : idx] - 1];
    bubble(g, ctr, amber ? r.al[idx] : r.tl[idx], amber ? AMB : TEAL, { r: 32, ring: ring, name: live && !locked(r, n, id) ? "s" + n : null });
  }
}

/* ---------------------------------------------------------------- the engine ---- */
function pickData(r) {   /* { q, opts, ans, hints } of this round's question (the answers are computed from the geometry) */
  model(r); var pk = r.pk, m = r._tp, o, ans, opts, i, t = r.al.join("");
  if (pk.t === "side") {
    var pairs = [[0, 1], [1, 2], [0, 2]]; opts = pairs.map(function (q) { return sideStr(r, q[0], q[1]); }); ans = sideStr(r, m[pk.s[0]], m[pk.s[1]]);
    return { q: tr("pSide", { t: t, s: r.tl[pk.s[0]] + r.tl[pk.s[1]] }), opts: opts, ans: ans, h: ["hPs1", "hPs2"], len: fmt(dist(r._T[pk.s[0]], r._T[pk.s[1]]), 1),
      h3: tr("hPs3", { a: r.tl[pk.s[0]], b: r.al[m[pk.s[0]]], c: r.tl[pk.s[1]] }) };
  }
  if (pk.t === "name") {
    var nm = function (ord, side) { return "Δ" + ord.map(function (i) { return side ? r.al[i] : r.tl[i]; }).join(""); };
    ans = nm(pk.o.map(function (i) { return m[i]; }), true); opts = [ans, nm([0, 1, 2], true), nm([2, 1, 0].map(function (i) { return m[i]; }), true)];
    if (opts[2] === ans) opts[2] = nm([1, 2, 0], true);
    opts = [opts[1], opts[2], opts[0]]; if (pk.at === 0) opts = [opts[2], opts[0], opts[1]];
    return { q: tr("pName", { a: nm([0, 1, 2], false), b: "Δ" + t, c: nm(pk.o, false) }), opts: opts, ans: ans, h: ["hPn1", "hPn2"], h3: tr("hPn3", { a: r.tl[pk.o[0]], b: r.al[m[pk.o[0]]] }) };
  }
  if (pk.t === "angle") {
    opts = [0, 1, 2].map(function (j) { return "∠" + r.al[j]; }); ans = "∠" + r.al[m[pk.v]];
    return { q: tr("pAngle", { t: t, v: r.tl[pk.v] }), opts: opts, ans: ans, h: ["hPa1", "hPa2"], deg: fmt(ang3(r._T, pk.v), 0), h3: tr("hMa3", { a: r.tl[pk.v], p: fmt(around(r._T, pk.v)[0], 1), q: fmt(around(r._T, pk.v)[1], 1) }) };
  }
  ans = tr(pk.ans); opts = pk.ord.map(function (k) { return tr(k); });
  if (pk.t === "fault") {
    var l0 = r.pre.lf[0], l1 = r.pre.lf[1], g0 = r.pre.rg[0], g1 = r.pre.rg[1];
    return { q: tr("pFault"), opts: opts, ans: ans, h: ["hPf1", "hPf2"], h3: tr("hPf3", { s: r.tl[l0] + r.tl[l1], t: r.al[g0] + r.al[g1], p: fmt(dist(r._T[l0], r._T[l1]), 1), q: fmt(dist(r._U[g0], r._U[g1]), 1) }) };
  }
  var ia = around(r._T, r.imp.a), iy = around(r._U, r.imp.y);
  return { q: tr("pImp", { a: r.tl[r.imp.a], y: r.al[r.imp.y] }), opts: opts, ans: ans, h: ["hPi1", "hPi2"], h3: tr("hPi3", { a: r.tl[r.imp.a], y: r.al[r.imp.y], p: fmt(ia[0], 1), q: fmt(ia[1], 1), u: fmt(iy[0], 1), v: fmt(iy[1], 1) }) };
}
function firstBad(r, w) { var i; for (i = 0; i < 3; i++) if (w.m[i] == null || Math.abs(r._a[i] - r._b[w.m[i]]) >= TOLCM) return i; return 0; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) {
    var sl = [null, null, null, null, null, null], i, p = r.pre || {};
    if (p.lf) for (i = 0; i < 3; i++) sl[i] = p.lf[i];
    if (p.rg) for (i = 0; i < 3; i++) sl[3 + i] = p.rg[i];
    return { m: [null, null, null], sl: sl, rot: 0, fl: 1, an: null, ticks: !!r.ticks, hl: false, land: null, found: [], tried: [], landed: 0, dr: null, sel: null, spin: null };
  },
  task: function (r, id, w) {
    if (id === "match") return tr("tMatch");
    if (id === "write") return tr(r.fix ? "tFix" : r.pre && r.pre.lf ? "tWriteL" : "tWriteF");
    if (id === "ways") return tr("tWays");
    if (id === "test") return tr("tTest", { s: stmtText(r, r.pre.lf, r.pre.rg) });
    if (id === "try") return tr("tTry", { a: r.tl[r.imp.a], y: r.al[r.imp.y] });
    return pickData(r).q;
  },
  say: function (r, id) {
    if (id === "match") return tr(r === RR[0] ? "sMatchTip" : "sMatch"); if (id === "write") return tr("sWrite"); if (id === "ways") return tr("sWays"); if (id === "test") return tr("sTest");
    if (id === "try") return tr("sTry", { a: r.tl[r.imp.a], y: r.al[r.imp.y] }); return tr("sPick");
  },
  ready: function (r, id, w) {
    if (id === "match") return w.m.every(function (v) { return v != null; });
    if (id === "write") return !!stmtOf(w);
    if (id === "ways") return w.found.length >= 3;
    if (id === "test") return w.landed >= 1;
    if (id === "try") return w.tried.length >= 2;
    return true;
  },
  judge: function (r, id, w) {
    model(r);
    if (id === "match") { if (permOk(r, w.m)) { w.hl = true; return null; } var i = firstBad(r, w); return { a: r.tl[i], b: r.al[w.m[i]], p: fmt(around(r._T, i)[0], 1), q: fmt(around(r._T, i)[1], 1), u: fmt(around(r._U, w.m[i])[0], 1), v: fmt(around(r._U, w.m[i])[1], 1) }; }
    if (id === "write") {
      var s = stmtOf(w), k, key = s.lf.join("") + "-" + s.rg.join("");
      if (!w.land || w.land.key !== key) startLand(w, s);
      if (permOk(r, s.m)) { w.hl = true; return null; }
      for (k = 0; k < 3; k++) if (Math.abs(r._a[s.lf[k]] - r._b[s.rg[k]]) >= TOLCM) return { a: r.tl[s.lf[k]], b: r.al[s.rg[k]] };
    }
    return null;
  },
  reveal: function (r, id, w) {
    model(r); var m = r._tp, i, k, all = [];
    if (id === "match") { w.m = m.slice(); w.hl = true; }
    if (id === "write") {
      var lf = r.pre && r.pre.lf ? r.pre.lf : [0, 1, 2]; for (i = 0; i < 3; i++) { w.sl[i] = lf[i]; w.sl[3 + i] = m[lf[i]]; }
      startLand(w, stmtOf(w)); w.hl = true;
    }
    if (id === "ways") {
      PERMS.forEach(function (lf) { all.push(lf.join("")); }); all.forEach(function (key) { if (w.found.length < 3 && w.found.indexOf(key) < 0) w.found.push(key); }); w.hl = true;
    }
    if (id === "test") { w.landed = Math.max(w.landed, 1); if (!w.land) startLand(w, { lf: r.pre.lf, rg: r.pre.rg, m: (function () { var q = [null, null, null]; for (k = 0; k < 3; k++) q[r.pre.lf[k]] = r.pre.rg[k]; return q; })() }); }
    if (id === "try") { w.tried = [[1, 0, 2].join(""), [1, 2, 0].join("")]; }
  },
  onChoose: function () { fresh(); },
  pick: function (r) { var d = pickData(r); return { opts: d.opts, ans: d.ans }; },
  truth: function (r) { var last = r.steps[r.steps.length - 1]; return isPick(last) ? pickData(r).ans : stmtText(r, [0, 1, 2], model(r)._tp); },
  msg: function (r, id, kind, j) {
    model(r);
    if (id === "match") return kind === "right" ? tr("rMatch") : kind === "ans" ? tr("aMatch") : tr("mMatchM", j);
    if (id === "write") return kind === "right" ? tr("rWrite") : kind === "ans" ? tr("aWrite") : tr("mWriteM", j);
    if (id === "ways") return kind === "ans" ? tr("aWays") : tr("rWays");
    if (id === "test") return kind === "ans" ? tr("aTest") : tr("rTest");
    if (id === "try") return kind === "ans" ? tr("aTry") : tr("rTry");
    var d = pickData(r), pk = r.pk;
    if (kind === "miss") return tr("missPick");
    if (kind === "ans") return tr("ansPick");
    if (pk.t === "side") return tr("rSide", { s: r.tl[pk.s[0]] + r.tl[pk.s[1]], t: d.ans, n: d.len });
    if (pk.t === "name") return tr("rName");
    if (pk.t === "angle") return tr("rAngle", { v: r.tl[pk.v], u: r.al[r._tp[pk.v]], n: d.deg });
    return tr(pk.t === "fault" ? "rFault" : "rImp");
  },
  hints: function (r, id, w) {
    model(r);
    if (id === "match") { var i = firstBad(r, w), a = around(r._T, i); return [tr("hMa1"), tr("hMa2"), tr("hMa3", { a: r.tl[i], p: fmt(a[0], 1), q: fmt(a[1], 1) })]; }
    if (id === "write") return [tr("hWr1"), tr("hWr2"), tr(r.rect ? "hRect" : "hWr3")];
    if (id === "ways") return [tr("hWy1"), tr("hWy2"), tr("hWy3", { a: r.tl[1], b: r.tl[2], c: r.tl[0] })];
    if (id === "test") return [tr("hTe1"), tr("hTe2"), tr("hTe3")];
    if (id === "try") { var o = { a: r.tl[r.imp.a], y: r.al[r.imp.y] }; return [tr("hTr1", o), tr("hTr2", o), tr("hTr3", o)]; }
    var d = pickData(r), pk = r.pk;
    return [tr(d.h[0], { a: r.tl[(r.imp || { a: 0 }).a], v: pk.v != null ? r.tl[pk.v] : "" }), tr(d.h[1], { a: r.tl[(r.imp || { a: 0 }).a] }), d.h3];
  },
  working: function (r) {
    model(r); var p = r.tl.map(function (l, i) { return l + "-" + r.al[r._tp[i]]; }).join(", ");
    return [tr("w1"), tr("w2"), tr("wPairs", { p: p })];
  },
  snap: function (r, w, id) {
    var s = stmtOf(w);
    return { corner_matches: w.m.map(function (v, i) { return v == null ? "" : r.tl[i] + ">" + r.al[v]; }).filter(Boolean), statement_slots: w.sl.map(function (v, n) { return v == null ? "" : n < 3 ? r.tl[v] : r.al[v]; }),
      statement: s ? stmtText(r, s.lf, s.rg) : "", landing_state: w.land ? (w.land.ok ? "lands exactly" : "lands crooked") : "none", ticks_visible: !!w.ticks, amber_angle: nrm360(w.rot), amber_flipped: w.fl < 0, correct_ways_found: w.found.length, ways_tried: w.tried.length };
  },
  solve: function (r, id, w) {
    model(r); var m = r._tp, i, s, past = now() - 5000;
    if (id === "match") { w.m = m.slice(); }
    if (id === "write") {
      var lf = r.pre && r.pre.lf ? r.pre.lf : [0, 1, 2]; for (i = 0; i < 3; i++) { w.sl[i] = lf[i]; w.sl[3 + i] = m[lf[i]]; }
      s = stmtOf(w); startLand(w, s); w.land.t0 = past;
    }
    if (id === "ways") { w.found = ["012", "120", "201"]; }
    if (id === "test") { w.landed = 1; if (!w.land) { var q = [null, null, null]; for (i = 0; i < 3; i++) q[r.pre.lf[i]] = r.pre.rg[i]; startLand(w, { lf: r.pre.lf, rg: r.pre.rg, m: q }); w.land.t0 = past; } }
    if (id === "try") { w.tried = ["102", "120"]; w.landed = 2; }
  },
  wrong: function (r, id, w) {
    model(r); var i, lf;
    if (id === "match") { w.m = [r._tp[1], r._tp[2], r._tp[0]]; }
    if (id === "write") {   /* the left names as given, the right names in an order that is NOT the partners' */
      lf = r.pre && r.pre.lf ? r.pre.lf : [0, 1, 2];
      var pm = PERMS.filter(function (p) { var q = []; lf.forEach(function (a, k) { q[a] = p[k]; }); return !permOk(r, q); })[0];
      for (i = 0; i < 3; i++) { w.sl[i] = lf[i]; w.sl[3 + i] = pm[i]; }
      startLand(w, stmtOf(w)); w.land.t0 = now() - 5000;
    }
  },
  introArt: function (g, x, y, w, h) {
    var a = [[x + 90, y + 250], [x + 250, y + 250], [x + 150, y + 110]], b = [[x + w - 90, y + 110], [x + w - 250, y + 110], [x + w - 150, y + 250]];
    el("path", { d: pathOf(a), fill: TEAL.fill, stroke: TEAL.stroke, "stroke-width": 7, "stroke-linejoin": "round" }, g); el("path", { d: pathOf(b), fill: AMB.fill, stroke: AMB.stroke, "stroke-width": 7, "stroke-linejoin": "round" }, g);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, r = roundOf(), id = stepId(), mt = /^([tas])(\d)$/.exec(name), d, c, v, to, j;
    if (!V) return;
    if (name === "rot") { turnPointer(kind, x, y, moved); return; }
    if (kind === "cancel") { w.dr = null; return; }
    if (kind === "down") { if (mt && canGrab(r, id, name)) { fresh(); w.dr = { nm: name, x: x, y: y }; } return; }
    if (kind === "move") { if (w.dr) { w.dr.x = x; w.dr.y = y; } return; }
    d = w.dr; w.dr = null;
    if (id === "match") {
      if (!d) { if (!moved && w.sel != null) { j = nearAmber(x, y, 130); if (j >= 0) placeTile(w.sel, j); } return; }
      v = +d.nm.charAt(1);
      if (!moved) { if (w.m[v] != null) { w.m[v] = null; w.sel = null; sfx.tick(); } else { w.sel = w.sel === v ? null : v; if (w.sel != null) say(tr("mSel", { a: r.tl[v] }), "info"); } return; }
      j = nearAmber(x, y, 120); if (j >= 0) placeTile(v, j); else if (w.m[v] != null) { w.m[v] = null; sfx.tick(); }
      return;
    }
    if (!SLOTSTEP[id] || !d) return;
    c = d.nm.charAt(0); v = +d.nm.charAt(1);
    if (c === "s") {   /* a letter that sits in a slot */
      if (!moved) { w.sl[v] = null; changed(); sfx.tick(); return; }
      to = slotAt(x, y);
      if (to < 0) { w.sl[v] = null; changed(); sfx.tick(); }
      else if (to !== v) {
        if ((to >= 3) !== (v >= 3)) nudge(tr("mSide", { l: r.tl.join(" "), r: r.al.join(" ") }));
        else if (locked(r, to, id)) nudge(tr("mLock"));
        else { var tmp = w.sl[to]; w.sl[to] = w.sl[v]; w.sl[v] = tmp; changed(); sfx.pop(); }
      }
      return;
    }
    if (!moved) { autoFill(c === "a", v); return; }
    to = slotAt(x, y); if (to >= 0) putLetter(c === "a", v, to);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), match = id === "match", pk = isPick(id), live = SLOTSTEP[id] && !S.closed, i, j, ctr;
    var Vw = layout(bw, bh, id, r, w), k = Vw.k, cT = Vw.cards[0], cA = Vw.cards[1], cy = Vw.top + Vw.stH / 2, off = S.closed;
    /* the two cards and the triangles */
    [[cT, TEAL], [cA, AMB]].forEach(function (c) { el("rect", { x: c[0].x, y: c[0].y, width: c[0].w, height: c[0].h, rx: 24, fill: "#fff", "fill-opacity": 0.78, stroke: c[1].stroke, "stroke-width": 3 }, g); });
    var clean = pk && r.pk.t !== "fault", landOn = !!w.land && !clean, tk = !!w.ticks || clean;   /* a question step shows both triangles plainly, with their ticks (the evidence); only the fault question keeps the crooked landing */
    drawTri(g, Vw.Pt, TEAL, r._rk, clean ? NOHL : w, landOn, tk);   /* a question step shows no pair colours: they would colour the answer in */
    drawTri(g, Vw.Pa, AMB, r._rkU, clean ? NOHL : w, false, tk);
    if (landOn) drawLand(g, w, k);
    /* the one slim rail: only on the steps that have buttons that a gesture cannot do */
    if (Vw.rail) {
      var rows = Vw.rail.rows, ry = cy - (rows.length * 104 + (rows.length - 1) * 12) / 2;
      rows.forEach(function (rw, n) {
        var y = ry + n * 116, X = Vw.rail.x;
        if (rw === "ticks") mkIconBtn(g, "ticks", "ticks", X, y, RW, 104, function (gg, x0, y1, col) { gline(gg, [x0 - 18, y1], [x0 + 18, y1], col, 5); gline(gg, [x0 - 6, y1 - 12], [x0 - 6, y1 + 12], col, 5); gline(gg, [x0 + 8, y1 - 12], [x0 + 8, y1 + 12], col, 5); }, tr("bTicks"), function () { fresh(); w.ticks = !w.ticks; sfx.tick(); }, { kind: "ghost", selected: !!w.ticks, size: "label", disabled: off });
        else if (rw === "flip") mkIconBtn(g, "flip", "flip", X, y, RW, 104, function (gg, x0, y1, col) { el("path", { d: "M" + (x0 - 4) + " " + (y1 - 16) + " v32 h-18 z", fill: "none", stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg); el("path", { d: "M" + (x0 + 4) + " " + (y1 - 16) + " v32 h18 z", fill: col, "fill-opacity": 0.3, stroke: col, "stroke-width": 5, "stroke-linejoin": "round" }, gg); }, tr("bFlip"), doFlip, { kind: "ghost", size: "label", disabled: off });
        else mkIconBtn(g, "clear", "clear", X, y, RW, 104, function (gg, x0, y1, col) { gline(gg, [x0 - 13, y1 - 13], [x0 + 13, y1 + 13], col, 6); gline(gg, [x0 + 13, y1 - 13], [x0 - 13, y1 + 13], col, 6); }, tr("bClear"), doClear, { kind: "ghost", size: "label", disabled: off || !anyToClear(w, r, id) });
      });
    }
    /* the statement bar, Land it, the counter */
    if (Vw.bar) {
      drawBar(g, w, r, id, !!live, clean);
      if (!pk && id !== "write") {
        var B = Vw.bar;
        mkIconBtn(g, "land", "land it", B.land.x, B.land.y, B.land.w, B.land.h, function (gg, x0, y1, col) { gline(gg, [x0, y1 - 18], [x0, y1 + 6], col, 6); el("path", { d: "M" + (x0 - 12) + " " + (y1 - 6) + " L" + x0 + " " + (y1 + 8) + " L" + (x0 + 12) + " " + (y1 - 6), fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, gg); gline(gg, [x0 - 18, y1 + 18], [x0 + 18, y1 + 18], col, 6); }, tr("bLand"), landIt, { kind: "primary", size: "label", disabled: off || !stmtOf(w) });
        if (id === "ways") pill2(g, B.count.x, B.count.y, B.count.w, B.count.h, tr("cWays", { n: w.found.length }), { size: "label", ink: C.inkSoft });
        if (id === "try") pill2(g, B.count.x, B.count.y, B.count.w, B.count.h, tr("cTried", { n: w.tried.length }), { size: "label", ink: C.inkSoft });
      }
    }
    /* the letters last (they are the drag handles). A letter being dragged is drawn on top of everything. */
    var dragNm = w.dr ? w.dr.nm : "", ghost, kind, handle;
    for (i = 0; i < 3; i++) {   /* teal letters: the drag sources */
      kind = "t" + i; handle = canGrab(r, id, kind);
      if (match) {
        if (dragNm === kind || w.m[i] != null) { bubble(g, homeOf(i, false), r.tl[i], TEAL, { ghost: true }); continue; }   /* its place stays marked while it is away */
        bubble(g, homeOf(i, false), r.tl[i], TEAL, { name: handle ? kind : null, grab: handle, sel: w.sel === i });
      } else {
        ghost = used(w, false, i) >= 0 || dragNm === kind;
        bubble(g, homeOf(i, false), r.tl[i], TEAL, { name: handle && dragNm !== kind ? kind : null, grab: handle && !ghost, ghost: ghost });
      }
    }
    for (j = 0; j < 3; j++) { kind = "a" + j; handle = canGrab(r, id, kind); ghost = !match && (used(w, true, j) >= 0 || dragNm === kind); bubble(g, homeOf(j, true), r.al[j], AMB, { name: handle && dragNm !== kind ? kind : null, grab: handle && !ghost, ghost: ghost }); }
    if (match) for (i = 0; i < 3; i++) if (w.m[i] != null && dragNm !== "t" + i) { ctr = dropOf(i, w.m[i]); bubble(g, ctr, r.tl[i], TEAL, { r: 24, fs: "micro", name: !S.closed ? "t" + i : null, ring: w.hl ? PAIR[r._rk[i] - 1] : null }); }
    if (Vw.rail && !S.closed) { Vw.rotAt = turnSpot(w); turnHandle(g, Vw.rotAt, w); }   /* drawn LAST of the handles, so nothing sits on the press */
    if (w.dr) {
      var nm = w.dr.nm, c = nm.charAt(0), v = +nm.charAt(1);
      bubble(g, [w.dr.x, w.dr.y], c === "t" ? r.tl[v] : c === "a" ? r.al[v] : (v < 3 ? r.tl[w.sl[v]] : r.al[w.sl[v]]), c === "a" || (c === "s" && v >= 3) ? AMB : TEAL, { name: nm, r: 34, grab: false });
    }
  },
  geo: function () {
    var r = roundOf(), w = S.w, id = stepId(); if (!V) return null; model(r);
    var tbl = [], lf, rg, mm, F, res, Pa = V.Pa, Pt = V.Pt;
    PERMS.forEach(function (a) { PERMS.forEach(function (b) {
      mm = []; a.forEach(function (x, i) { mm[x] = b[i]; }); F = landFrame(Pt, Pa, a, b);
      res = Math.max.apply(null, [0, 1, 2].map(function (i) { return dist(landAt(F, Pt[i], 1), Pa[mm[i]]) / V.k; }));
      tbl.push({ lf: a.join(""), rg: b.join(""), ok: permOk(r, mm), res: +res.toFixed(3) });
    }); });
    return { k: V.k, Pt: Pt, Pa: Pa, tealHome: [0, 1, 2].map(function (i) { return homeOf(i, false); }), amberHome: [0, 1, 2].map(function (i) { return homeOf(i, true); }),
      slots: V.bar ? V.bar.slot.map(function (s) { return [s.x + s.w / 2, s.y + s.h / 2]; }) : [], drop: [0, 1, 2].map(function (i) { return w.m[i] != null ? dropOf(i, w.m[i]) : null; }),
      turnAt: V.rotAt || null, turnW: V.pw, cardA: V.cards[1], amberC: V.o[1], rail: V.rail ? V.rail.rows : null, true_m: r._tp, table: tbl, sl: w.sl.slice(), m: w.m.slice(), land: w.land ? { ok: w.land.ok, key: w.land.key, refl: landFrame(Pt, Pa, w.land.lf, w.land.rg).refl } : null, found: w.found.slice(), tried: w.tried.slice(), id: id, bh: V.bh, bw: V.bw, rot: w.rot, fl: w.fl };
  },
  pillKeys: { sMatch: 0, sMatchTip: 0, sWrite: 0, sWays: 0, sTest: 0, sTry: { a: "A", y: "Y" }, sPick: 0, mPlaced: { a: "A", b: "X" }, mAll: 0, mSel: { a: "A" }, mSide: { l: "A B C", r: "X Y Z" }, mLock: 0, mNotAY: { a: "A", y: "Y" }, mSameTry: 0, mHave: 0,
    lOk: 0, lBad: 0, lTwo: 0, lMore: { n: 4 }, lAll: 0, rMatch: 0, mMatchM: { a: "A", b: "Y", p: 5.5, q: 4.5, u: 5.5, v: 3.5 }, aMatch: 0, rWrite: 0, mWriteM: { a: "A", b: "Y" }, aWrite: 0, rWays: 0, aWays: 0, rTest: 0, aTest: 0, rTry: 0, aTry: 0,
    rSide: { s: "BC", t: "YZ", n: 5.5 }, rName: 0, rAngle: { v: "P", u: "S", n: 56 }, rFault: 0, rImp: 0, missPick: 0, ansPick: 0, hMa1: 0, hMa2: 0, hMa3: { a: "A", p: 5.5, q: 4.5 }, hWr1: 0, hWr2: 0, hWr3: 0, hRect: 0, hWy1: 0, hWy2: 0, hWy3: { a: "B", b: "C", c: "A" },
    hTe1: 0, hTe2: 0, hTe3: 0, hTr1: { a: "A", y: "Y" }, hTr2: { a: "A", y: "Y" }, hTr3: { a: "A", y: "Y" }, hPs1: 0, hPs2: 0, hPn1: 0, hPn2: 0, hPa1: { v: "P" }, hPa2: 0, hPf1: 0, hPf2: 0, hPi1: { a: "A" }, hPi2: 0, hPs3: { a: "B", b: "Y", c: "C" }, hPn3: { a: "N", b: "G" }, hPf3: { s: "AB", t: "CB", p: 5, q: 3.5 }, hPi3: { a: "A", y: "Y", p: 6, q: 5, u: 5, v: 3.5 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "name_the_twins" });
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
