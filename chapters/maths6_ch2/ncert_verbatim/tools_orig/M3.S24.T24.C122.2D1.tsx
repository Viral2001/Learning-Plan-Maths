// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch2_viral_newtools/class6_ch2_protractor_reader.html ("Protractor Reader", M3.S24.T24.C122.2D1; the HTML's own id was class6_ch2_protractor_reader).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M3.S24.T24.C122.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Protractor Reader board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Protractor Reader"></svg>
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
/* Protractor Reader · M3.S24.T24.C122.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 2 Lines and Angles.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRogcAABXRUJQVlA4IHwcAAAw0ACdASrQAuABPnk8mkqkozQroZOo6oAPCWlu+CY0RsBNd7dbpBcG7VvFwcLfM/Kbo/Pg/6zzlPMA/g/8i6Zn/w9Bf/T9MfzffUK/mfUt8/R+4Hwsf3P/e/shmZ08DTXxJ8wfwaYycf2YP7jv/4AXtLum+38tx/z/UI9vL/TVZ8I60zQC/o/+a/WL2YNA31Z+0nwJfsF11fRkDn03Jnra0FXNlMURqWwBC90YfihtnDV0tEqb2xoVKdaMJ98gTwD9uYpfQv879cy+JyuOgOSMd3sSe1OsvJOjPyflM9Sx/mXGENYclYqw5W6XpV1pj8u/Sxc1HAWAsBaGzAqleHXi9lZ0QLborcUI2mE3NWfqiCinWiq6csexnLZfkmIEeG2VSsXjLwOLVJ4/LGH+k9jmLnGITaBVxnfnulRwDaZYsahm8zqn7bzZPixjbhPtfsTwwUQvyblfnukJdINUhOMH0sV/iURd3hFDgnkeypcKG+jPyDkK4YKfcGdswhNHk7FqMRvVj8yvQiA8yKBBn4c7BwTHkiKn12KqBDtAvTqrGIeqxrLRsTOApHtpsNpp39S450KQCmlAtrd+9lpHcvRFWypI4pBOAo/g9qLliXAr9OLFTnv8opcC1NAsqeNgfzvw9jKeCNilVFTuAlf6VVFhvb51u8rwu49Myj117w8NST6bArcKLK8wN1NTN2rNSS5Sz6qECpm029vJH6xcW82RJ6LoyVnu2YjUZ/d2ADsRwV/wL1ggDXe6XJfO9NlfkKsjKJDwuRdwZeQN5HOtNlvpsN1Gx29q7//j3rBnVXW5DBv4IQGuFIltzMEqslOW+yyDQyMZSqI1yAyNhbiW3g7kcvalrw5RDDa1vhVQmH3h6GKsX4elnCbo/sxQxRcaxxjlw7R4rwYKdDNYdaoAirFNtgKjZuh6re7nFosM0fj2Q2pKmksd8SgpT7i2hURKoNr6IiBv2bYP042K/TwxWbf3SW7JSHly4L2oNDc3QRToPOcwXggZFVelw8bGaYZ7i7/aGWvLNINs6n3gJ0+akzrz5qYzw6tbvUg+jLVOif/E5a6irq0SFAlfEMRx27o27+FDTrV0j5u7IUcrZLSF6sFkpJhQNj48Q+30g5bIlZ+9f4H8UoaTnECdEDqGmAb9dmLwCkcC45J8hc/qRR22DOWa3sMtoPQLJDFonFY69+B5UnwOsRdPjDvdCSFjyxoDiWR7TLNXtIQOL9TKzKmTBH6RABKl5Pgq6mCygbQ41EPn9aL0K38qE3N7o5Pt35ZAZQgZtVGwdUCFtVjItR9J66dIE0GIbM1+gNMCV7ERXP3ygtHL09EnB8qtPAmpodLLAIMdk6UkdvOd1zQyszLPYTOIKi1eMeOZMNK5iTRYqYWNBjV6uB9LNQAIJQet1L/VW1Ec4Vp6AvgrAp19+EvF+vkdTYJomHAYmsiBtiROSGj4+AVF7tC6LRsJZdicOUlEGkGu7Sk7CQSJVfbTl9fnt5Z0W46xJzM6+DNmvSLbvVA+OTj8vo9o0Z+WcLSGyAGEzw8kfMenP5bMAZ0+3msv+Y+lT+4OBwTxnnfAji5YDSP7wxorN3GGYSRrkOCWUdUI3wLAFuEVRgqLVMT1UHkivIk4ZeTvBxQASNTzvREZJE/KP/Wnvam3ni87zx/fAs//NDUJsuWirKNNMFL1OCUDLoy3ZIiwkqNZxPy/ZRlVSRrTRuXj5X0IItG6qgmot0kw7zebPLrS0FStj5P0tpbxBMuTLPIZzOVmPRvOJlQoOFOCE4/yC7WZYEkcL7fwlOIIodazZhRYX3RkpsP8MFgS3kM1HQ7dNy+FjOV5x9jl+Bd9OtUc8pia83EOymsPDeGfz0WldnVJvBMYxOQPahbXJG0jrrpJ8YR4xZHXRZytmd+KT9p+3P4wLz2Ao5se+nC2dwj6WlXmSGqTwFgLAWQ+cPSVGPEMfp7+1s2WRv+szUmZc91o+xqPY6B7DO/TWZhmg08EdsD8ICYaH5f8RDfHZN8qwT9AZJetA/neGwe6VHJPhh6C7QxubPk/LiELS2c9EPey30OEzHyZsH2DFaAX88lXjNnl+C87ceFRw7JK/Yx1OvkLvr5b5a39Kjf9dXN9Eu/+Ab2qI7AcUfa3+mwDKts/X2iVLUqeo2NjkQx75xm+ptTbkRAgdlFNnT3WGOOnk7yA6USQyZmC4mBi+2YfbmoB5HpJyuOe4n0fnlkU8KVf45g+3wyJPCTm4QAA/vin4HAeNw+uznum+5znYKeYawZVxPfoMdbWSRmLlJbPJKrL26a+n2lvy4K/y2hklIRlrXnarfYZp5BMNTCTOEHeJIcbkghFZuDBJOZWh4yqGJ93qkryJCAAT/GhRfHs0NyQ5mV/vn47oCm27EZbK4wbmDGl0pXer06jDib0WgNqLMtpbJ7nTjVJ7dH7t5E/roOogdhEFiITKGgDvTNxwz6/KdKrvT/4Mwyez+tjWwADNYjXjDfEZ/o4N33TVjt1INIp+33DLpxZEBu8MGFjpKMB0t9Tp7Hwgafx6mHcmm6N+6zclRkGsVUW+Xiticns57Ds9OaIhHDqNHV/ceCN4WtsV0cMRelw2gDwT35Syhczsi0/9N8x3M3frQyNRmK8gGW+8TBzN69v6EsIFDppST87UUD517mM6d9VL7/fZ2nVaB2hhr82pMQmGYas1aDZAt0v4iWOIN8886elRc29ro3fIGT2ZSTj/2pcK1de7DSLjuY73BL7QQzHOZUnnxf9eMJKo6tEGnO9048Kdy/0nodR0sNTO3qpUvt6gts+mhYP4yAD2uco43qW3YnHKAlFU3dzqjZpeiYFN7oM84+JV9WIzR/DP1uMoPk+9V+lnGLZ9rPUMVA2AwPM/zRk9NcyUD41ewol/eQ3IvLuYG9x9QSnGNi7O80MJr1f/b0mC5vbPO87Dux3dutdPKVclI2znqDbgbVq0vgioRQGyRzj9CmzVbIsyoqf3El3DvMuyFHdPzomgcJ83VQ6tlRXYO5j5bGON9bGGbmgflMihWrndVrn2RWi3G1iKCxDdBzqJI2bUDT7pRCLVcx6qMiIFuC8Kj7G1EgnL4Ma2S4d8ppBJM0fWtDFh+TRRd829DwEeYceviODMDf/FZn2zYq7laCynNj3XczRoihp5TsHpbZYxUewshz/MlpJfqXLMw0dScg8Si7MwVVwz9h70YPjF2u9XuOg1N50yg/xSmUCs3IVwusPGLQDSTiMuiAfvX6hNWl2cCqX/hbzlAgqXRvSbZpC4WRLr817DaXlWFeKhZ8jvO1A8v67fSMaAz+oX6D31eiIJa4E3tt7LP8Ha41/NbIhfvyvVIYFAzL2TUSz9/PGKc8Swy7bJJRedlPRdvYfQlLimjQHk4GY3vOk2SH/7bxnC8ShIWylj9bZj1u8msU5jJSdILc7deow2KOpuKEmqLJQjp9MqeJ3djqfSxz5YfxnQmlT4MMLORhb/qB/I3TSxnIyvRI047tVOj0KWtArKWFALo1ER1i8yrZJT9R6Z764HeA21JbNcolAfBfIgVy89pz7/nXSfxusL59gp0a3fiPxGaWxvniIlFy165BYbd025HNLmG/UMGD6X3I/XM73aALhHrUOQzE1wGgsrjdUckt2WX2FB0iyQsT3A0lO2Q2J/MMUa+t02IW0yuvcL1Cmq+XufJBVBhkRb/GfE5m47Kj98EnQXQ2qsOr5Q5Se7Z6v5RJO0Fyl8twFFUm2gQnG+kv48Dh5vAYVJBVDizSxO9/aCu/sYDdxIiJooNllRBnzPfhPOUGf3xKgm61y4Wqoofvofrkm4x64Pz9ajIyuhDQoaUNx409xP4hv9CniM96evBYW6jB+0hSGaskdxp6XI3Gx0U81QO0pIuaDTu5jUqexbc06V2X6vT6gldRhGuw8Ad7Q/MDPNM1EhExXyWpg+591zq/QgLEPepDBihT8Io2KorF/E4KeYcmI8UQxLwx9CWJDfDhbd4XkxytSyO+IS7UBIXuEXL0xBN7osiGqnIID1hXl4s5aWSH8sm5eT3ngU0lKQTsUrbN0sp9lc1IFhZtUEc9HX/hGMdnQdXh7tjvyA5QLtrXo5L/MXvxjwcHed7fQpHahp8lFA5/uKshFaCh8wrhtfMVAihTLudDea0UNF2V6tkrG7h+ttXewHONexbO3fKRYM8HJhcs9sSS5eMllrVw43YGjK99+x7OpH94T17PMkVmVuSxqqW+W0Luu9606tcS6nGuA58ZOcaptrilzJNtUrG5Nb+C1liEf+PeeO7P5PNeKoSQgyWPLFnMhUl5+4IyxOJXExxIGvLBnRtNeHMN+MC19StSQ0SEd/gZ1kzlaoKp4JMtnCP4/p333GaJ26tqrOrzkd0pVQQ6rBBwli4j0zjJnvUSBKa+C78G9m3iSTm+Pxiw9DI/B4qY04ZMjcG8+zHOqW3O7vJyuAGIFAVTnBCGctHd8C3u31HRfdUBmvYdgUljS2ChpKL98VosCSW0fClKY1/fRa7N8fnCEIDkQu0qsn+7DnYHGoM6JX5Yt0MXCyunWvmgGCKs3uhPJFy3uhOatSgrdfVaMGwt88mgjrP6nDaa0zJR3Qq7570zDgTK2clOOhuFK4yKAgehmAouATtrkwwz14qOqsTtGs1IiorVDJiBCW0L3reKouepsZcdUJCTAEWhfzF4+dD/puI87k9Dyek6ZnNrQEylfvMOLZwNwJ8zDfRYI2pcLvT7dskGYDszLZJ/8LA8BMWm/D9zB8LCLaZr1iibhkAAZ8x7npyV/2Vo+xlk82RsVGNNCeihsTEIymPEZTGLMLyKhJKR6vzzu/VUze3iMubn/dD9tjCglD6yc8ZzoyuW0r1iDFAhU2SeKojJdj/WH0MkoleicWYvXRFWHau1qm7yphsMMZdh6E+frJevOsRiAlzq/bN3Z0mSys5/e+C1uWXR3WI6YROoF8TLK3ngAGbwhyysbDLXpWalwdn4ztmqhXaaDFYI0khO4idn+sEm1PhJMa4IKFvBLeXQr82v/DHEJNETGxtKd6bx8SSI6yems5mlnLgTylngCf0afOWxva7pVfnDgWSFPcWgZAYHsJL4F9rB7MRY3WEFKwSd8v4vULShb4cTaZn+7O+mhrgjdSFpY3sowtH+Lx7vThipvjcIl4a2egLVaoLkEZbTmmjIe0w4hiYDKTjYdNnMQL9PdjOvTUeLzlN/GYsEErUhy8rByPkkGaBHrAPShTl/kcIAV04Ckvt7X2676Yr3U9tKoX8thACnVmgm18GgKvHZ0bdo8maG4zovcH8sqsYAnzUR+RTZAoiW6CLT8it55bMudrXV8jSSeBhgfzDHKpNa95co8qcvPNfPKd7p2hV0XMPaSGC3LIlECMUXGNU5jwYncG9r3z1DZ53rJ6lTSx7ABRgMHHLRAPcaBA0ono1/0Hi+DhC5sowBZWeuqEetr98w97HcjaJaH6fZmjgXOXxPu+jQm1Z8yxJW3I9ZyvaNo2nPeukuDisOe5qAZvmMKpVhN9/Mgj7/OqFkRf8nbRtjTK9kyO2wMpKhTqw0NIRc0bTT3L1kmk1euP9l3Ta5hofv8zwsbiCjNfKhujZO75Vfahfsn2UvQ9EzxO4SqtPaZGuDtHGk60Sng9LoxJ16HeY2q7VdRPs6Nv1FmgarnPXGgyrRaOuh/UMWQlBpMfAI2L39SisrODmdjALqPUTZVvBE8JKjNpyEiu2oAcTB8XcnZVvmIZmX+LcjpZgIYjNKzN3Rgj1ZRHXj0D3dSDocAHV/4pfdujN5CDfksVdxMYhDOxEbk18Gc8K7K/CMlcdXIrjCBxMmfFDQ8NvarOjas8EwOjRAjCeokr/rElDuPvRJnqFFGmfzgo80M0YCpWRcEcanXhqkFtKELCaWUd0CcyrTCJKsTcbpNMeicdFGtmyvbbhS1F7qcjXayzHX3rgILWQOeZcsBSF4VsYHdj9uSaVWlh9r9YGORmFR0ezQ+bP/0nhdv9lcpSeKusWc6k+m+pcsG3Ih22hwuvpzS1DyD1AmhWDxnS2BdhjQSd6IRIlAWzMHgHWgNWJ0MfJeVtD/bh9fIvEk7CKTYx2+ncgZQWLUotOJAtLYt84hzkvBbHyBVdcjqMelYLp7BO89ESz6sL8gKTFC6hM12vIf+okFjZKq6mneDVfDJ8SgMPSP1P3BrDTHhGlveSDEQltI6Z50dOaRfOaj1Dn8yhbmxMz9s6Vd7ytQ7ClwOBEc5oQyXvYUeabsXZvmz6iA4R2pNhVR+YrNoc/YdffRkCzxY9PJTkObqdp0l7sdMGyPAX8d07eA+pArkSj1LFKLOrFC5Yh9mUXGFiayqMBLe7PIYwh81L1Xx4ylZvWYETDrzpoLfgQGjxoFhkAof86glZDGQvuZylDof/8tiUPon5DEczzEL7GyaTTKLVu/RA8HY/4Kh3Ye13o2tiCl2sQge3U9rnaoAHxXkOnRovlOMaGStxjdvJc+l5pGTk9pBZxfya3lmqRniuQebiD8rnhsVFOTPnN9EC5NUVZYjU7bP8wQs4YzVDM29gpmDKkRRAX1SWZ0QUCmqegWzr3dRZYlymKf0WPmZxKPAulr380FwarzPYlW6ImIXJasQgv36W9mY8U5R8+lXrX+Yt4U7yUJBrUKIztEGjWaiJfKcPGzYCwBkmZSeFfna6X3t2CW/NQvTOeZsaf3EeCjAIIISxE4yaPp8AeAzGarrhZHPWMN17rTpow7prxz6vBvEZT5vaynl3IeL33Rn8g9xC4ky6IFPNxwTwPqLcFytm65Zf2IFlPnGZ3u1Ep/KMwmxtlzEd2v0B3bzbuxRg6WG6jiGrr06sb55k8iojVWfvBlOIIOxT4o33DEq8IVRIM4jz2lb9R44hJod9FVIZQ2x53L/VLbc/tzrzep6RFzR730Q1rvPJMHhKTue4EI/y7+sQQlylcMWkRT+33t83Vvv5jZ4hoBcWB3fEoD92C3B1ZiLU5YPyCPGX4EyOwqEOmn11xxO4SitrAiJwICj7+vKwU77UOwQAK8OHBKBmveTekwsvJSDT+lxOCBgqg1zDu3haxPCT2m4s19UpfynoyRxUqjKRXgJyLnAq2Ze71S0nvsoFTJEetsH1612dEt5OltASEVcZdWRxW6nKXlOU1fqH2VrwAzKWwFtc6d71lKOy2f1Tc2Ssmp5zqRMuflHj1KZKiIm6+kcbHc3Ml2sgSSQNibNKE7Gb8ps7h+ZMecpfyBnbkXxpC4pwCUAq+wHpfA6Rkztk8isHv8fTvlbqM67KV5454BCTO3LVMQgMcuaqwJr8HFGsAUK7zUEElbWrgjXGtJgFKza2vSBetZR77fKnRCtOjPR0glRhdMn/dPP84nfVrka3K0iqBFHLeIkyX1qKgEbdKtcPIs17C5I+xactKU4gxs+ZPHdr46dgNTPZvRNvMsX3R7IsXygI1pb/kduxVKdavQiqnqc/rok/0vNHXrclN13B4/NxCPZdOjVCOSQpO/LSTJ+WaKJwTHeDDZ8GJfT/nV/92uR9/M4ORv0DVKA/YCg33lvz+TG1iBhLk39WYgz5FPRzpmxRJy+JkKKBbOf4yavSlAyU1+wgwVB2AJhjpKWibHYRlBOi3eOKnepXxK4Q5o0UUnyWNkRhWVidF94NYa/4JzyzQMKAlVypfh/vpRVNhoN73nBwX49NmFuIdJO4rsDDLwCuXHsvZ6CC3fPrztHiDO1dygDMlX29D0JFJDv/dzixYzvlJ+RS/XKCYaFT5qDiFvgxYf8IkmRT7yDT57tANDnkH6s4tId4xfc0X5l200KCabf752vEBb/Bgn5zXeyw6QZzqIIn7h0fa7dTb2lV88Z+Eas1eBLEewXgHFDlKewLnK9JbDdVLm6zue9F7WU/d8F41Ti3lyAm4LEwBNJ5D6GGUH19+WpywuKsCMAj3aew7q5C3VrnHATize34oYIliwJW0Yt8vM6SpnIcFfPxH8wdKMgFGENp1g3Hf9+LAtUP6o8HzdNG6qaMDgmrjdcSuTvWhbEos/8rHZYEeUwtM/XoRxkEPTpaSB7tb4oqz5QYqGV9OfjQqeOHHirXrSsRoRO8nTw1Z7awZeQv5tCLXUB8ROdFvK4FV+I7wbxsWG3UJHLND+GUnH+QmHIneubgnteSdB7K6SPL3vll2dxAFAa1XK0sqycooSNraddhJ9IViolUH3sIdd1yDMUnf1HJ3LI2wTdaTTR5Qe9jLb9lBKTU1z4CN/WgSjVCRHSuEbviaF7YboFS40Rqzl2neOua72W6RTeG/ZTWpHv3PZREayFJjtgfpmzcRBEDpkwrOjY7T0tCYb5hVtpyCtu+mCTkWZ7mm/rqqH16Ccu33Tzy/NKBpFjOYrJgJ8dRiSsdtfPGEGiLlNfc785Eu9BjHdNwvonNpvgUU3kJgE884FXfAlThXUlEiMywwDaGurAs/ZRGECdq26PtkMz0VKfgDO10xqTI3vuvgFVcLTwtoLl4NlAA+3X/MP7DjwgkSa4fwcGDSvX2JJHKmOgFO4G2VCThr5HEebzzV/FXCrf/uszTY7kWiDkku5+PRZGJ1Qpdpml63/cPKZcmmKK/nZfvpJpZCidXLIrdy6RJOvaXsyrRMaD88nNjbZ0ArtVjdaU35xEP+jjcV6+9QCezwxIM0Aw6esl1gZYtO8gdXKZVN2BCbFGssOok9MXJ9xCet9msYiE0vcX+egkYwTZXP9Fgg8Hg28TsUCxxoHDpC0pRD/JnEHQ2s5it4MjjMGhSlr8yPXnCA1NPLBJdZLmxnYBJ4umTPS2QGMfyqPIo+y8xcPDM0aic3DtHuPkFV2dxaUKDTqbAFL2O3uzIRzOKbfZRPcpHoZnA0LYT/iaxNdsqAHrgem5VR8aysiWB5BM3BwXEFUdQ+GiKbj0bNxDhAKx534pOG07yybGmLyu9EhsryMC7bjno2/GGLpIPsQ/fbt3VAsV0SMnSBQuwwyklY+z2gAL7Txa6+1c+h50S0zuoGrnwuTyqMZINATpafyF0b6xclNg14nvWuK3J8MTLxSo6mhDV4DkGwvarT/ShU8wmsn4FmT1SF4cDciN39GnAZyxkSAZYWnVpJg3iSE+z1N+d6xaVAsx0CXwhyqrugUv9WaFvMwd2clQiNtp/WmlwOCPm2czF9DLGU6aHr+4743/flT2GODniVc9cDhrp29YFOgGlil8OUDZzruslEpzSTRdR9ddK50hTNnGINZpfiAANCBZq042hChqXpJsHawJyAtFWzpikH9JNuPtF90nYZlcjQkfWETrQ4Nzoip79WaLoX1li7ZtqtMql/G+VMHoxlxgdLdAlblq0JsvZoCGEIXoe70Wvr1TNNNQWpWC+/RFUFScnsPq3oqi9OsWeCy0faAAAHu22WdX88e3DIsIs/lvWKQBwde7s1waABAP59d3mBaXB5RT0e9/sPkBeo5hi+vmggNsp5dcWSzQLqPdeCT3CcJ+RaQN/XaC1I9MKZcWMGQHh2gxP/JBtxhDb8jN7PRREkt3CrpD1RB5XYa3dkT/I4j/doqIOlDm5AZgbLG5WX3Fz+ZlefJlyrB5v59TC1go9g4raS7E9te2nhLMxxx0vDC0QluoL9vdcTXKifw/Cas/9pqeJj/fwLXUreqQSzG17lArSqEr/HBBiOp3lZ2Cgi+oVYw/+uK+exbZG1TYq3PWOKkeKQsPDSOOqgYXrE7TPwiWubPMDigOhvG9boOMch5pTeLT+ClYVnODha9Yh+Di5WP3RoAAAA=="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M3.S24.T24.C122.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch2:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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


/* ---------------------------------------------------------------- constructions kit (shared by all eight ch 2 tools)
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
// TITLE: Protractor Reader
// KEY: protractor_reader
// PICS: hero_reader

/* NCERT Ganita Prakash Grade 6 ch 2 (Lines and Angles): using a protractor well.
   Learning object: PLACING the instrument. Drag the protractor so its centre dot sits on the vertex, turn it (round knob) so one arm lies on a 0,
   then read the row of numbers that starts at 0 on that arm and type it. Three checks: centre on the vertex, an arm on 0, the right row.
   Six cards: acute (base left) / obtuse (base right) / opens up + opens down / two angles at one vertex / mend a wrong reading / triangle sum. */
Object.assign(STR, {
  title: ["Protractor Reader", "चाँदा पढ़ो", "ચાંદો વાંચો"],
  blurb: ["Put the protractor on the angle. Read it.", "चाँदा कोण पर रखो। माप पढ़ो।", "ચાંદો ખૂણા પર મૂકો. માપ વાંચો."],
  finishTitle: ["You can read a protractor", "अब तुम चाँदा पढ़ सकते हो", "હવે તમે ચાંદો વાંચી શકો છો"],
  tKind: ["Guess first: is this angle acute or obtuse?", "पहले अनुमान लगाओ: यह न्यून कोण है या अधिक कोण?", "પહેલાં અનુમાન કરો: આ લઘુકોણ છે કે ગુરુકોણ?"],
  tRead: ["Put the centre on O and 0 on an arm. Type the reading.", "केंद्र O पर और 0 एक भुजा पर रखो। माप लिखो।", "કેન્દ્ર O પર અને 0 એક ભુજા પર મૂકો. માપ લખો."],
  tScale: ["Which numbers did you read: outer or inner?", "तुमने कौन-से अंक पढ़े: बाहरी या भीतरी?", "તમે કયા અંકો વાંચ્યા: બહારના કે અંદરના?"],
  tUp: ["This angle opens upward. Turn the protractor, then read.", "यह कोण ऊपर की ओर खुलता है। चाँदा घुमाओ, फिर पढ़ो।", "આ ખૂણો ઉપર તરફ ખૂલે છે. ચાંદો ફેરવો, પછી વાંચો."],
  tDown: ["This angle opens downward. Turn the protractor, then read.", "यह कोण नीचे की ओर खुलता है। चाँदा घुमाओ, फिर पढ़ो।", "આ ખૂણો નીચે તરફ ખૂલે છે. ચાંદો ફેરવો, પછી વાંચો."],
  tRd1: ["The protractor is placed. Read where arm OA crosses.", "चाँदा रखा है। भुजा OA जहाँ काटती है, पढ़ो।", "ચાંદો મૂકેલો છે. ભુજા OA જ્યાં કાપે છે તે વાંચો."],
  tRd2: ["Now read where arm OB crosses.", "अब पढ़ो कि भुजा OB कहाँ काटती है।", "હવે ભુજા OB ક્યાં કાપે છે તે વાંચો."],
  tSub: ["Find angle AOB: subtract, then turn 0 onto OA to check.", "कोण AOB: घटाओ, फिर 0 को OA पर घुमाकर जाँचो।", "ખૂણો AOB: બાદબાકી કરો, પછી 0 ને OA પર ફેરવી ચકાસો."],
  tWhy: ["A student read 130 here. What went wrong?", "एक विद्यार्थी ने यहाँ 130 पढ़ा। क्या गलत हुआ?", "એક વિદ્યાર્થીએ અહીં 130 વાંચ્યું. શું ખોટું થયું?"],
  tFix: ["Mend the mistake. Type the right reading.", "गलती सुधारो। सही माप लिखो।", "ભૂલ સુધારો. સાચું માપ લખો."],
  tTri: ["Measure angle {v} of the triangle. Type it.", "त्रिभुज का कोण {v} मापो। उसे लिखो।", "ત્રિકોણનો ખૂણો {v} માપો. તે લખો."],
  oAcute: ["Acute", "न्यून कोण", "લઘુકોણ"], oObtuse: ["Obtuse", "अधिक कोण", "ગુરુકોણ"],
  oOuter: ["Outer numbers", "बाहरी अंक", "બહારના અંકો"], oInner: ["Inner numbers", "भीतरी अंक", "અંદરના અંકો"],
  oWrong: ["Read wrong row", "गलत पंक्ति पढ़ी", "ખોટી હરોળ વાંચી"], oCentreOff: ["Centre off O", "केंद्र O पर नहीं", "કેન્દ્ર O પર નહીં"], oArmOff: ["Arm not on 0", "भुजा 0 पर नहीं", "ભુજા 0 પર નહીં"],
  sayKind: ["Compare it with the dashed right angle.", "बिंदुओं वाले समकोण से मिलाओ।", "ટપકાંવાળા કાટખૂણા સાથે સરખાવો."],
  sayRead: ["Drag the protractor. Turn it with the knob.", "चाँदा खींचो। गोल घुंडी से घुमाओ।", "ચાંદો ખેંચો. ગોળ ઘૂંડીથી ફેરવો."],
  saySc: ["Which numbers start at 0 on the arm?", "भुजा पर 0 से कौन-से अंक शुरू होते हैं?", "ભુજા પર 0 થી કયા અંકો શરૂ થાય છે?"],
  sayWhy: ["The protractor looks well placed. So?", "चाँदा ठीक रखा दिखता है। तो?", "ચાંદો બરાબર મૂક્યો લાગે છે. તો?"],
  sayFix: ["Read the numbers that start at 0.", "0 से शुरू होने वाले अंक पढ़ो।", "0 થી શરૂ થતા અંકો વાંચો."],
  sayRd: ["Find where the arm crosses the numbers.", "देखो भुजा अंकों को कहाँ काटती है।", "ભુજા અંકોને ક્યાં કાપે છે તે જુઓ."],
  saySub: ["Subtract first. Then turn 0 onto OA.", "पहले घटाओ। फिर 0 को OA पर घुमाओ।", "પહેલાં બાદબાકી કરો. પછી 0 ને OA પર ફેરવો."],
  mCentre: ["Centre clicked onto O (within 0.6 cm).", "केंद्र O पर बैठ गया (0.6 सेमी के भीतर)।", "કેન્દ્ર O પર બેસી ગયું (0.6 સેમીની અંદર)."],
  mZero: ["0 clicked onto the arm (within 5°).", "0 भुजा पर बैठ गया (5° के भीतर)।", "0 ભુજા પર બેસી ગયો (5° ની અંદર)."],
  mGap: ["Centre is {d} cm away from O.", "केंद्र O से {d} सेमी दूर है।", "કેન્દ્ર O થી {d} સેમી દૂર છે."],
  mFlip: ["The angle is outside. Turn it over.", "कोण चाँदे के बाहर है। उलट दो।", "ખૂણો ચાંદાની બહાર છે. ઉલટાવો."],
  mNoZero: ["Turn it until an arm is on 0.", "तब तक घुमाओ जब भुजा 0 पर आए।", "ભુજા 0 પર આવે ત્યાં સુધી ફેરવો."],
  mPlaced: ["Well placed. Now read and type.", "ठीक रखा। अब पढ़ो और लिखो।", "બરાબર મૂક્યું. હવે વાંચો અને લખો."],
  rKind: ["Right! Now measure it to be sure.", "सही! अब माप कर पक्का करो।", "સાચું! હવે માપીને ખાતરી કરો."],
  missKind: ["Look again at the dashed line.", "बिंदुओं वाली रेखा को फिर देखो।", "ટપકાંવાળી રેખાને ફરી જુઓ."],
  ansKindA: ["It is smaller than a right angle.", "यह समकोण से छोटा है।", "તે કાટખૂણાથી નાનો છે."],
  ansKindO: ["It is bigger than a right angle.", "यह समकोण से बड़ा है।", "તે કાટખૂણાથી મોટો છે."],
  rRead: ["{a}° is right. Well read!", "{a}° सही है। बढ़िया!", "{a}° સાચું છે. વાહ!"],
  ansRead: ["The arm crosses {a}° from 0.", "भुजा 0 से {a}° पर काटती है।", "ભુજા 0 થી {a}° પર કાપે છે."],
  mScaleLo: ["Smaller than a right angle: not {v}.", "समकोण से छोटा है, {v} नहीं हो सकता।", "કાટખૂણાથી નાનો છે, {v} ન હોય."],
  mScaleHi: ["Bigger than a right angle: not {v}.", "समकोण से बड़ा है, {v} नहीं हो सकता।", "કાટખૂણાથી મોટો છે, {v} ન હોય."],
  mOff: ["Not yet. Look where the arm crosses.", "अभी नहीं। देखो भुजा कहाँ काटती है।", "હજી નહીં. ભુજા ક્યાં કાપે છે તે જુઓ."],
  rScale: ["Yes. Read the numbers that start at 0.", "हाँ। 0 से शुरू होने वाले अंक पढ़ो।", "હા. 0 થી શરૂ થતા અંકો વાંચો."],
  missScale: ["Find the 0 that sits on the arm.", "भुजा पर बैठा 0 ढूँढो।", "ભુજા પર બેઠેલો 0 શોધો."],
  ansScaleO: ["It was the outer numbers.", "वे बाहरी अंक थे।", "તે બહારના અંકો હતા."],
  ansScaleI: ["It was the inner numbers.", "वे भीतरी अंक थे।", "તે અંદરના અંકો હતા."],
  rWhy: ["Yes! The other row was read.", "सही! दूसरी पंक्ति के अंक पढ़ लिए।", "સાચું! બીજી હરોળ વાંચી લીધી."],
  missWhy: ["Look again: centre and 0 are fine.", "फिर देखो: केंद्र और 0 ठीक हैं।", "ફરી જુઓ: કેન્દ્ર અને 0 બરાબર છે."],
  ansWhy: ["The other row of numbers was read.", "दूसरी पंक्ति के अंक पढ़ लिए गए थे।", "બીજી હરોળના અંકો વાંચી લીધા હતા."],
  rSub: ["Right! The turned protractor agrees.", "सही! घुमाया चाँदा भी यही बताता है।", "સાચું! ફેરવેલો ચાંદો પણ એ જ કહે છે."],
  ansSub: ["Subtract the readings. Check by turning.", "माप घटाओ। घुमाकर जाँचो।", "માપ બાદ કરો. ફેરવીને ચકાસો."],
  rTri: ["{a}° measured. On to the next corner.", "{a}° माप लिया। अगले कोने पर चलो।", "{a}° મપાયો. હવે પછીના ખૂણે જઈએ."],
  rTriLast: ["{a}°. All three add up to 180°.", "{a}°। तीनों का योग 180° है।", "{a}°. ત્રણેયનો સરવાળો 180° છે."],
  rFix: ["Mended! {a}° is the true reading.", "सुधर गया! सही माप {a}° है।", "સુધર્યું! સાચું માપ {a}° છે."],
  hK1: ["Smaller or bigger than a right angle?", "समकोण से छोटा है या बड़ा?", "કાટખૂણાથી નાનો કે મોટો?"],
  hK2: ["The dashed line is a right angle, 90°.", "बिंदुओं वाली रेखा समकोण है, 90°।", "ટપકાંવાળી રેખા કાટખૂણો છે, 90°."],
  hK3: ["Does the second arm stay before that line?", "क्या दूसरी भुजा उस रेखा से पहले रहती है?", "શું બીજી ભુજા તે રેખા પહેલાં રહે છે?"],
  hR2: ["Centre on O, arm on 0. Read from that 0.", "केंद्र O पर, भुजा 0 पर। उसी 0 से पढ़ो।", "કેન્દ્ર O પર, ભુજા 0 પર. એ જ 0 થી વાંચો."],
  hR3a: ["An acute angle reads less than 90.", "न्यून कोण का माप 90 से कम होता है।", "લઘુકોણનું માપ 90 થી ઓછું હોય છે."],
  hR3o: ["An obtuse angle reads more than 90.", "अधिक कोण का माप 90 से ज़्यादा होता है।", "ગુરુકોણનું માપ 90 થી વધુ હોય છે."],
  hS1: ["Find the 0 that sits on the arm.", "भुजा पर बैठा 0 ढूँढो।", "ભુજા પર બેઠેલો 0 શોધો."],
  hS2: ["Follow that 0 along its row of numbers.", "उस 0 से शुरू होने वाली पंक्ति देखो।", "તે 0 થી શરૂ થતી હરોળ જુઓ."],
  hS3: ["Is that row on the outside or inside?", "वह पंक्ति बाहर है या भीतर?", "તે હરોળ બહાર છે કે અંદર?"],
  hD1: ["Find where the arm crosses the numbers.", "देखो भुजा अंकों को कहाँ काटती है।", "ભુજા અંકોને ક્યાં કાપે છે તે જુઓ."],
  hD2: ["Read the row that starts at 0 there.", "जहाँ 0 से शुरू हो वही पंक्ति पढ़ो।", "જ્યાંથી 0 શરૂ થાય તે હરોળ વાંચો."],
  hD3: ["Count the small ticks from a long tick.", "लंबे निशान से छोटे निशान गिनो।", "લાંબા નિશાનથી નાના નિશાન ગણો."],
  hU1: ["Subtract the two readings first.", "पहले दोनों माप घटाओ।", "પહેલાં બંને માપ બાદ કરો."],
  hU2: ["Then turn the protractor: 0 on arm OA.", "फिर चाँदा घुमाओ: 0 भुजा OA पर।", "પછી ચાંદો ફેરવો: 0 ભુજા OA પર."],
  hU3: ["Now read arm OB. It should match.", "अब भुजा OB पढ़ो। यह मेल खाना चाहिए।", "હવે ભુજા OB વાંચો. તે મળવું જોઈએ."],
  hW1: ["Check: centre, 0, and which row.", "जाँचो: केंद्र, 0 और कौन-सी पंक्ति।", "ચકાસો: કેન્દ્ર, 0 અને કઈ હરોળ."],
  hW2: ["Centre and 0 fine. Can it read 130?", "केंद्र और 0 ठीक। क्या यह 130 हो सकता है?", "કેન્દ્ર અને 0 બરાબર. શું 130 હોઈ શકે?"],
  hW3: ["It is acute, so the other row was read.", "यह न्यून है, इसलिए दूसरी पंक्ति पढ़ी।", "આ લઘુકોણ છે, એટલે બીજી હરોળ વંચાઈ."],
  ck1: ["Centre on O", "केंद्र O पर", "કેન્દ્ર O પર"], ckGap: ["Centre {d} cm from O", "केंद्र O से {d} सेमी दूर", "કેન્દ્ર O થી {d} સેમી દૂર"], ck2: ["An arm on 0", "एक भुजा 0 पर", "એક ભુજા 0 પર"],
  typePh: ["Type reading", "माप लिखो", "માપ લખો"],
  clueLo: ["Angle: less than 90°", "कोण: 90° से कम", "ખૂણો: 90° થી ઓછો"], clueHi: ["Angle: more than 90°", "कोण: 90° से अधिक", "ખૂણો: 90° થી વધુ"],
  stud: ["Student read: {v}°", "विद्यार्थी ने पढ़ा: {v}°", "વિદ્યાર્થીએ વાંચ્યું: {v}°"],
  w1: ["Centre on the vertex. One arm on 0.", "केंद्र शीर्ष पर। एक भुजा 0 पर।", "કેન્દ્ર શિરોબિંદુ પર. એક ભુજા 0 પર."],
  w2: ["Read the scale that starts at 0 on that arm.", "उस भुजा पर 0 से शुरू होने वाला पैमाना पढ़ो।", "તે ભુજા પર 0 થી શરૂ થતો સ્કેલ વાંચો."],
  w3: ["Check: acute is under 90, obtuse is over 90.", "जाँचो: न्यून 90 से कम, अधिक कोण 90 से ज़्यादा।", "ચકાસો: લઘુકોણ 90 થી ઓછો, ગુરુકોણ 90 થી વધુ."],
  w4: ["The turned protractor gives the same answer.", "घुमाया हुआ चाँदा भी यही उत्तर देता है।", "ફેરવેલો ચાંદો પણ એ જ જવાબ આપે છે."],
  w5: ["The three angles of a triangle add up to 180°.", "त्रिभुज के तीनों कोणों का योग 180° होता है।", "ત્રિકોણના ત્રણેય ખૂણાનો સરવાળો 180° થાય છે."]
});

/* ---- geometry. Angles are screen degrees (clockwise from "right", y down). The protractor is a half disc: pa = the screen direction of its OUTER 0
        (the right end); its INNER 0 is at pa + 180. Outer reading u = degrees anticlockwise (upward) from the outer 0; inner reading = 180 - u. ---- */
var PRK = { r: 240, K: 40, tolC: 24, tolZ: 1, snapZ: 5, L: 250, kpw: 552, ro: 176, ri: 118 };
var LAY = null;
function nrmA(a) { a = nrm360(a); return a > 180 ? a - 360 : a; }
function triArms(r, k) { var a = r.tri[0], b = r.tri[1]; return k === 0 ? [0, 360 - a] : k === 1 ? [180, 180 + b] : [180 - a, b]; }
var TRI_P0 = [[200, -40, 0], [-200, -40, 0], [60, 100, 0]];   /* every start pose has turn 0: the protractor arrives straight, never slanted */
var RR = [
  { steps: ["pickKind", "read", "pickScale"], tru: "47°", sp: { all: { arms: [180, 227], pair: [0, 1], th: 47, free: true, cp: 0, p0: [160, -40, 0], chip: true } } },
  { steps: ["pickKind", "read", "pickScale"], tru: "108°", sp: { all: { arms: [0, 252], pair: [0, 1], th: 108, free: true, cp: 0, p0: [-160, -40, 0], chip: true } } },
  { steps: ["read", "readB"], tru: "60°, 120°", sp: {
      read: { arms: [330, 270], pair: [0, 1], th: 60, free: true, cp: 330, p0: [-160, -40, 0], chip: true, task: "tUp" },
      readB: { arms: [25, 145], pair: [0, 1], th: 120, free: true, cp: 145, p0: [-160, 0, 0], chip: true, task: "tDown" } } },
  { steps: ["rd1", "rd2", "sub"], tru: "20°, 55°, 35°", sp: {
      rd1: { arms: [0, 340, 305], pair: [0, 1], th: 20, hi: 1, free: false, cp: 0, lab: ["P", "A", "B"], memo: "bottom", task: "tRd1" },
      rd2: { arms: [0, 340, 305], pair: [0, 2], th: 55, hi: 2, free: false, cp: 0, lab: ["P", "A", "B"], memo: "bottom", task: "tRd2" },
      sub: { arms: [0, 340, 305], pair: [1, 2], th: 35, hi: -1, free: true, cp: 340, p0: [0, 0, 0], lab: ["P", "A", "B"], memo: "bottom", task: "tSub" } } },
  { steps: ["pickWhy", "fix"], tru: "50°", stud: 130, sp: { all: { arms: [0, 310], pair: [0, 1], th: 50, free: false, cp: 0, chip: true, memo: "bottom", rim: true } } },
  { steps: ["tA", "tB", "tC"], tru: "50° + 60° + 70° = 180°", tri: [50, 60, 70] }
];
function specOf(r, id) {
  if (r.tri) { var k = id === "tA" ? 0 : id === "tB" ? 1 : 2; return { arms: triArms(r, k), pair: [0, 1], th: r.tri[k], free: true, cp: k === 2 ? 180 - r.tri[0] : 0, p0: TRI_P0[k], k: k, memo: "top", chip: false }; }
  return r.sp[id] || r.sp.all;
}
function placeInfo(s, w) {   /* centre on the vertex? an arm on a 0? is the other arm inside the half disc? */
  var gap = Math.hypot(w.dx, w.dy), a = s.arms[s.pair[0]], b = s.arms[s.pair[1]], res = { gap: gap, cOK: gap <= PRK.tolC, zero: false, inside: false, used: null, o0: false, i0: false };
  [[a, b], [b, a]].forEach(function (p) {
    [["outer", w.pa], ["inner", w.pa + 180]].forEach(function (sc) {
      if (Math.abs(angDiff(p[0], sc[1])) <= PRK.tolZ) {
        res.zero = true; if (sc[0] === "outer") res.o0 = true; else res.i0 = true;
        var u = -angDiff(p[1], w.pa);
        if (u > 0.5 && u < 179.5) { res.inside = true; res.used = sc[0]; }
      }
    });
  });
  res.all = res.cOK && res.zero && res.inside; return res;
}
function snapPose(s, w) {   /* close enough counts: within 0.6 cm of the vertex, then within 5 degrees of a 0 */
  if (Math.hypot(w.dx, w.dy) > PRK.tolC) return;
  w.dx = 0; w.dy = 0;
  var best = null;
  [0, 1].forEach(function (i) {
    var arm = s.arms[s.pair[i]], other = s.arms[s.pair[1 - i]];
    [0, 180].forEach(function (off) {
      var d = angDiff(arm, w.pa + off); if (Math.abs(d) > PRK.snapZ) return;
      var np = w.pa + d, u = -angDiff(other, np), ok = u > 0.5 && u < 179.5, sc = Math.abs(d) + (ok ? 0 : 1000);
      if (!best || sc < best.sc) best = { np: np, sc: sc };
    });
  });
  if (best) w.pa = nrmA(best.np);
}
function canon(s, w) { w.dx = 0; w.dy = 0; w.pa = s.cp; w.used = placeInfo(s, w).used; }
function isRead(id) { return !isPick(id); }
function memoText(r, id, w) {
  if (r.tri) { var t = w.tri, p = [0, 1, 2].map(function (k) { return t[k] != null ? t[k] + "°" : "__"; }); return p.join(" + ") + " = " + (t.length === 3 && t[0] != null && t[1] != null && t[2] != null ? "180°" : "?"); }
  if (id === "rd1" || id === "rd2") return "OA = " + (w.m.a != null ? w.m.a + "°" : "__") + "    OB = " + (w.m.b != null ? w.m.b + "°" : "__");
  if (id === "sub") return "OB − OA = 55° − 20° = " + (w.m.s ? "35°" : "?");
  if (r.stud) return tr("stud", { v: r.stud });
  return null;
}
function markDone(r, id, w) {
  if (r.tri) w.tri[specOf(r, id).k] = specOf(r, id).th;
  else if (id === "rd1") w.m.a = 20; else if (id === "rd2") w.m.b = 55; else if (id === "sub") w.m.s = 1;
}

/* ---- the layout of one step: the sheet, the vertex, the arm tips ---- */
function lay(r, id, bw, bh) {
  var s = specOf(r, id), pk = isPick(id), o = { s: s, pk: pk, Sx: 44, Sy: 46, Sh: bh - 46 - 28, tp: null };
  o.Sw = pk ? bw - 44 - 40 : bw - 44 - PRK.kpw - 40 - 24; o.px = bw - 40 - PRK.kpw; o.py = bh >= 500 ? 46 : 40; o.bh = bh;
  var L = PRK.L, i, up = 0, dn = 0, lf = 0, rt = 0;
  if (r.tri) {
    var A = r.tri[0], B = r.tri[1], Cc = 180 - A - B, Lt = 340, bl = Lt * Math.sin(B * D2R) / Math.sin(Cc * D2R), ht = bl * Math.sin(A * D2R);
    var ax = o.Sx + (o.Sw - Lt) / 2, ay = clampN(o.Sy + o.Sh / 2 + ht / 2 + 14, o.Sy + 90 + ht, o.Sy + o.Sh - 56);
    var P = [[ax, ay], [ax + Lt, ay], [ax + bl * Math.cos(A * D2R), ay - ht]]; o.tp = P;
    o.V = P[s.k]; o.tips = s.k === 0 ? [P[1], P[2]] : s.k === 1 ? [P[0], P[2]] : [P[0], P[1]];
    return o;
  }
  s.arms.forEach(function (a) { var c = Math.cos(a * D2R), sn = Math.sin(a * D2R); up = Math.max(up, -sn * L); dn = Math.max(dn, sn * L); lf = Math.max(lf, -c * L); rt = Math.max(rt, c * L); });
  o.V = [clampN(o.Sx + o.Sw / 2, o.Sx + 14 + lf, o.Sx + o.Sw - 14 - rt), clampN(o.Sy + o.Sh / 2 + (dn < 30 ? 40 : 0), o.Sy + 14 + up, o.Sy + o.Sh - 14 - dn)];
  o.tips = s.arms.map(function (a) { return polar(o.V, L, a); });
  return o;
}
function sectorD(V, rad, a1, a2) {
  var d = angDiff(a2, a1), p0 = polar(V, rad, a1), p1 = polar(V, rad, a1 + d);
  return "M" + V[0].toFixed(1) + " " + V[1].toFixed(1) + " L" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + " A" + rad + " " + rad + " 0 0 " + (d >= 0 ? 1 : 0) + " " + p1[0].toFixed(1) + " " + p1[1].toFixed(1) + " Z";
}
function tag(g, p, text, ang, d, col) {   /* a letter beside a point, d units off in direction ang, with a white halo */
  var q = polar(p, d, ang), t = txt(g, text, q[0], q[1] + 11, { size: "label", anchor: "middle", fill: col || C.brand });
  t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 7); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round");
}

var GLASS = 0;
function glassDefs() {   /* white glass: a see-through white wash (the paper, the triangle and the memo show through) that is a touch cooler toward the base, drawn once into the shell's <defs> */
  if (GLASS) return; GLASS = 1;
  var gr = el("linearGradient", { id: "gGlassBody", x1: 0, y1: 0, x2: 0.3, y2: 1 }, defs);
  el("stop", { offset: 0, "stop-color": "#FFFFFF", "stop-opacity": 0.66 }, gr);
  el("stop", { offset: 1, "stop-color": "#E4EEF8", "stop-opacity": 0.46 }, gr);
}
function protNum(g, s, x, y, col) {   /* a numeral: dark, semibold, 33 units, with a white halo so no tick or arm can cut through it */
  var t = txt(g, s, x, y + 12, { size: "micro", anchor: "middle", fill: col, weight: 600 });
  t.setAttribute("font-size", 33); t.setAttribute("stroke", "#fff"); t.setAttribute("stroke-width", 6); t.setAttribute("paint-order", "stroke"); t.setAttribute("stroke-linejoin", "round"); return t;
}

/* ---- the protractor: a half disc with one set of ticks and TWO rows of numbers (outer: 0 at the right end, inner: 0 at the left end).
        Numerals stay upright (they are drawn outside the turning group), every 30 degrees. ---- */
function protDraw(g, Q, pa, info, handle) {
  var r = PRK.r, pg = grp(g, { transform: "translate(" + Q[0].toFixed(1) + "," + Q[1].toFixed(1) + ") rotate(" + pa.toFixed(2) + ")", "pointer-events": handle ? null : "none" }), u, d1 = "", d5 = "", d10 = "", z;
  if (handle) pg.setAttribute("data-drag", "mv");
  var body = "M" + (-r) + " 0 A" + r + " " + r + " 0 0 1 " + r + " 0 L" + r + " 26 L" + (-r) + " 26 Z";
  if (handle) { el("path", { d: body, fill: "transparent" }, pg); return pg; }
  glassDefs();
  el("path", { d: body, transform: "translate(4,7)", fill: "#1D2330", "fill-opacity": 0.1 }, pg);
  el("path", { d: body, fill: "url(#gGlassBody)", stroke: "#6F8FB3", "stroke-width": 3.5, "stroke-linejoin": "round" }, pg);
  el("path", { d: "M" + (-r + 9) + " -2 A" + (r - 9) + " " + (r - 9) + " 0 0 1 " + (r - 9) + " -2", fill: "none", stroke: "#fff", "stroke-width": 4, "stroke-opacity": 0.95 }, pg);   /* the bright inner rim */
  var gl = polar([0, 0], r - 22, -128), gl2 = polar([0, 0], r - 22, -152);
  el("path", { d: "M" + gl[0].toFixed(1) + " " + gl[1].toFixed(1) + " A" + (r - 22) + " " + (r - 22) + " 0 0 0 " + gl2[0].toFixed(1) + " " + gl2[1].toFixed(1), fill: "none", stroke: "#fff", "stroke-width": 9, "stroke-linecap": "round", "stroke-opacity": 0.9 }, pg);   /* one still glint on the upper left */
  [[PRK.ro, 0, info.o0], [-PRK.ri, 0, info.i0]].forEach(function (zz) {   /* the two 0 marks, highlighted; green once an arm lies on one */
    el("circle", { cx: zz[0], cy: zz[1], r: 22, fill: zz[2] ? C.goodPale : C.warmPale, stroke: zz[2] ? C.good : C.warm, "stroke-width": zz[2] ? 6 : 4 }, pg);
  });
  for (u = 0; u <= 180; u++) {
    var len = u % 10 === 0 ? 33 : u % 5 === 0 ? 24 : 16, p0 = polar([0, 0], r - len, -u), p1 = polar([0, 0], r - 1, -u), sg = "M" + p0[0].toFixed(1) + " " + p0[1].toFixed(1) + "L" + p1[0].toFixed(1) + " " + p1[1].toFixed(1);
    if (u % 10 === 0) d10 += sg; else if (u % 5 === 0) d5 += sg; else d1 += sg;
  }
  el("path", { d: d1, stroke: "#0B2239", "stroke-width": 2, fill: "none" }, pg); el("path", { d: d5, stroke: "#0B2239", "stroke-width": 3, fill: "none" }, pg); el("path", { d: d10, stroke: "#0B2239", "stroke-width": 4.2, fill: "none" }, pg);
  el("line", { x1: -r, y1: 0, x2: r, y2: 0, stroke: "#0B2239", "stroke-width": 3 }, pg);
  el("line", { x1: 0, y1: -24, x2: 0, y2: 24, stroke: "#0B2239", "stroke-width": 3 }, pg); el("circle", { cx: 0, cy: 0, r: 16, fill: "none", stroke: "#0B2239", "stroke-width": 3.4 }, pg);
  for (z = 0; z <= 6; z++) {
    u = z * 30;
    var po = addP(Q, rotP(polar([0, 0], PRK.ro, -u), pa)), pi = addP(Q, rotP(polar([0, 0], PRK.ri, -u), pa));
    protNum(g, String(u), po[0], po[1], "#0B2239");
    protNum(g, String(180 - u), pi[0], pi[1], "#4527B5");
  }
  return pg;
}

/* ---- the number box and keypad (every key >= 104 units) ---- */
function backIcon(g, cx, cy, col) { el("path", { d: "M" + (cx + 18) + " " + cy + " H" + (cx - 14) + " M" + (cx - 14) + " " + cy + " l14 -14 M" + (cx - 14) + " " + cy + " l14 14", fill: "none", stroke: col, "stroke-width": 6, "stroke-linecap": "round", "stroke-linejoin": "round" }, g); }
function chkRow(g, x, y, w, text, ok) {
  el("rect", { x: x, y: y, width: w, height: 46, rx: 23, fill: ok ? C.goodPale : "#fff", stroke: ok ? C.good : C.hair, "stroke-width": 3 }, g);
  el("circle", { cx: x + 28, cy: y + 23, r: 14, fill: ok ? C.good : "#fff", stroke: ok ? C.good : "#B8C4D4", "stroke-width": 3 }, g); if (ok) tickMark(g, x + 28, y + 24, 14, "#fff");
  txt(g, text, x + 56, y + 23 + T.micro * 0.35, { size: "micro", fill: ok ? C.goodDark : C.ink, maxw: w - 72, sizes: ["micro"] });
}
function keypad(g, o, w, info) {
  var px = o.px, py = o.py, off = S.closed, i, ks = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "0"];
  el("rect", { x: px, y: py, width: 436, height: 104, rx: 26, fill: "#fff", stroke: w.clue ? C.coral : S.closed ? C.good : C.accentLight, "stroke-width": 4 }, g);
  if (w.typ) txt(g, w.typ + "°", px + 218, py + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: w.clue ? C.coralDark : S.closed ? C.goodDark : C.ink, maxw: 400, sizes: ["xl", "prompt"] });
  else txt(g, tr("typePh"), px + 218, py + 52 + T.label * 0.35, { size: "label", anchor: "middle", fill: C.inkSoft, weight: REG, maxw: 400 });
  mkIconBtn(g, "key:bk", "delete", px + 444, py, 108, 104, backIcon, null, function () { w.typ = w.typ.slice(0, -1); w.clue = null; sfx.tick(); }, { kind: "ghost", disabled: off || !w.typ });
  ks.forEach(function (d, k) {
    bbtn(g, "key:" + d, d, px + (k % 5) * 112, py + 112 + Math.floor(k / 5) * 112, 104, 104, d, function () { if (w.typ.length >= 3) { softMiss(tr("mOff")); return; } w.typ += d; w.clue = null; sfx.tick(); }, { kind: "ghost", size: "xl", disabled: off });
  });
  var y0 = py + 338;
  if (w.clue) {
    el("rect", { x: px, y: y0, width: PRK.kpw, height: 46, rx: 23, fill: C.warmPale, stroke: C.coral, "stroke-width": 3 }, g);
    txt(g, tr(w.clue.lo ? "clueLo" : "clueHi"), px + PRK.kpw / 2, y0 + 23 + T.micro * 0.35, { size: "micro", anchor: "middle", fill: C.coralDark, maxw: PRK.kpw - 30, sizes: ["micro"] });
  } else if (info && o.bh >= 500 && !S.closed) { chkRow(g, px, y0, PRK.kpw, info.cOK ? tr("ck1") : tr("ckGap", { d: fmt(info.gap / PRK.K, 1) }), info.cOK); chkRow(g, px, y0 + 54, PRK.kpw, tr("ck2"), info.zero && info.inside); }
}
function released(s, b, w) {
  var p = placeInfo(s, w);
  if (p.all) { if (!b.all) { sfx.pop(); say(tr("mPlaced"), "good"); } }
  else if (!p.cOK) say(tr("mGap", { d: fmt(p.gap / PRK.K, 1) }), "info");
  else if (!p.zero) say(tr(b.cOK ? "mNoZero" : "mCentre"), b.cOK ? "info" : "good");
  else if (!p.inside) say(tr("mFlip"), "info");
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = { typ: "", dx: 0, dy: 0, pa: 0, drag: null, used: null, clue: null, m: {}, tri: [] }; this.onStep(r, r.steps[0], w); return w; },
  onStep: function (r, id, w) {
    w.typ = ""; w.clue = null; w.drag = null; var s = specOf(r, id);
    if (isRead(id) && s.free && s.p0) { w.dx = s.p0[0]; w.dy = s.p0[1]; w.pa = s.p0[2]; }
  },
  task: function (r, id) {
    if (id === "pickKind") return tr("tKind"); if (id === "pickScale") return tr("tScale"); if (id === "pickWhy") return tr("tWhy"); if (id === "fix") return tr("tFix");
    var s = specOf(r, id); if (r.tri) return tr("tTri", { v: "ABC".charAt(s.k) });
    return tr(s.task || "tRead");
  },
  say: function (r, id) {
    if (id === "pickKind") return tr("sayKind"); if (id === "pickScale") return tr("saySc"); if (id === "pickWhy") return tr("sayWhy"); if (id === "fix") return tr("sayFix");
    if (id === "rd1" || id === "rd2") return tr("sayRd"); if (id === "sub") return tr("saySub"); return tr("sayRead");
  },
  ready: function (r, id, w) {
    if (isPick(id)) return true; if (!w.typ) return false;
    var s = specOf(r, id); return s.free ? placeInfo(s, w).all : true;
  },
  judge: function (r, id, w) {
    var s = specOf(r, id), v = parseInt(w.typ, 10);
    if (isNaN(v)) return { kind: "off", v: 0 };
    if (Math.abs(v - s.th) <= 1) { if (s.free) w.used = placeInfo(s, w).used; markDone(r, id, w); w.clue = null; return null; }
    var sc = Math.abs(v - (180 - s.th)) <= 1; w.clue = sc ? { v: v, lo: s.th < 90 } : null;
    return { kind: sc ? "scale" : "off", v: v, lo: s.th < 90 };
  },
  reveal: function (r, id, w) {
    if (isPick(id)) return; var s = specOf(r, id);
    if (s.free) canon(s, w); w.typ = String(s.th); w.clue = null; w.drag = null; markDone(r, id, w);
  },
  pick: function (r, id) {
    var s = specOf(r, id);
    if (id === "pickKind") return { opts: [tr("oAcute"), tr("oObtuse")], ans: tr(s.th < 90 ? "oAcute" : "oObtuse") };
    if (id === "pickScale") return { opts: [tr("oOuter"), tr("oInner")], ans: tr(S.w.used === "inner" ? "oInner" : "oOuter") };
    return { opts: [tr("oWrong"), tr("oCentreOff"), tr("oArmOff")], ans: tr("oWrong") };
  },
  truth: function (r) { return r.tru; },
  msg: function (r, id, kind, j) {
    var s = specOf(r, id);
    if (id === "pickKind") return kind === "right" ? tr("rKind") : kind === "ans" ? tr(s.th < 90 ? "ansKindA" : "ansKindO") : tr("missKind");
    if (id === "pickScale") return kind === "right" ? tr("rScale") : kind === "ans" ? tr(S.w.used === "inner" ? "ansScaleI" : "ansScaleO") : tr("missScale");
    if (id === "pickWhy") return kind === "right" ? tr("rWhy") : kind === "ans" ? tr("ansWhy") : tr("missWhy");
    if (kind === "right") return id === "sub" ? tr("rSub") : id === "fix" ? tr("rFix", { a: s.th }) : r.tri ? tr(s.k === 2 ? "rTriLast" : "rTri", { a: s.th }) : tr("rRead", { a: s.th });
    if (kind === "ans") return id === "sub" ? tr("ansSub") : tr("ansRead", { a: s.th });
    return j && j.kind === "scale" ? tr(j.lo ? "mScaleLo" : "mScaleHi", { v: j.v }) : tr("mOff");
  },
  hints: function (r, id) {
    var s = specOf(r, id);
    if (id === "pickKind") return [tr("hK1"), tr("hK2"), tr("hK3")];
    if (id === "pickScale") return [tr("hS1"), tr("hS2"), tr("hS3")];
    if (id === "pickWhy") return [tr("hW1"), tr("hW2"), tr("hW3")];
    if (id === "rd1" || id === "rd2") return [tr("hD1"), tr("hD2"), tr("hD3")];
    if (id === "sub") return [tr("hU1"), tr("hU2"), tr("hU3")];
    if (id === "fix") return [tr("hK1"), tr("hD2"), tr("hR3a")];
    return [tr("hK1"), tr("hR2"), tr(s.th < 90 ? "hR3a" : "hR3o")];
  },
  working: function (r) {
    var a = [tr("w1"), tr("w2"), tr("w3")];
    if (r.tri) a.push("50° + 60° + 70° = 180°", tr("w5")); else if (r.steps[0] === "rd1") a.push("55° − 20° = 35°", tr("w4"));
    return a;
  },
  snap: function (r, w, id) { return { protractorPosition: { dx: Math.round(w.dx), dy: Math.round(w.dy), turn: Math.round(w.pa) }, scale: w.used, reading: w.typ === "" ? null : +w.typ, cardIndex: S.i }; },
  solve: function (r, id, w) { if (isPick(id)) return; var s = specOf(r, id); if (s.free) canon(s, w); w.typ = String(s.th); w.clue = null; },
  wrong: function (r, id, w) { if (isPick(id)) return; var s = specOf(r, id); if (s.free) canon(s, w); w.typ = String(s.th === 90 ? 91 : 180 - s.th); },
  introArt: function (g, x, y, w, h) { protractorDraw(g, [x + w / 2, y + h - 50], { r: 170 }); },
  pointer: function (kind, x, y, name) {
    var o = LAY; if (!o || !o.s.free || o.pk || S.closed) return;
    var w = S.w, Q = [o.V[0] + w.dx, o.V[1] + w.dy];
    if (kind === "down") { if (name === "mv") w.drag = { t: "mv", ox: x - Q[0], oy: y - Q[1], b: placeInfo(o.s, w) }; else if (name === "rot") w.drag = { t: "rot", b: placeInfo(o.s, w) }; }
    else if (kind === "move" && w.drag) {
      if (w.drag.t === "mv") { w.dx = clampN(x - w.drag.ox, o.Sx + 14, o.Sx + o.Sw - 14) - o.V[0]; w.dy = clampN(y - w.drag.oy, o.Sy + 14, o.Sy + o.Sh - 14) - o.V[1]; }
      else if (dist([x, y], Q) > 24) w.pa = nrmA(angOf(Q, [x, y]) + 90);
    } else if ((kind === "up" || kind === "cancel") && w.drag) { var b = w.drag.b; w.drag = null; snapPose(o.s, w); released(o.s, b, w); }
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), id = stepId(), w = S.w, o = lay(r, id, bw, bh), s = o.s, V = o.V, i, prot = id !== "pickKind", free = s.free && !o.pk && !S.closed;
    LAY = o;
    var pose = (s.free || id === "pickScale") ? [w.dx, w.dy, w.pa] : [0, 0, s.cp || 0], Q = [V[0] + pose[0], V[1] + pose[1]], info = placeInfo(s, { dx: pose[0], dy: pose[1], pa: pose[2] });
    var a1 = s.arms[s.pair[0]], a2 = s.arms[s.pair[1]], col = S.closed ? C.good : C.accent, mem = memoText(r, id, w);
    paperSheet(g, o.Sx, o.Sy, o.Sw, o.Sh);
    if (mem) {
      var mw = measure(mem, T.micro) + 40, mcy = s.memo === "bottom" ? o.Sy + o.Sh - 16 - 26 : o.Sy + 16 + 26, stu = !!r.stud;
      chip(g, o.Sx + 16 + mw / 2, mcy, mem, { size: "micro", h: 52, minw: mw, fill: stu ? C.warmPale : "#fff", stroke: stu ? C.coral : C.hair, ink: stu ? C.coralDark : C.ink });
      if (stu && id === "fix") gline(g, [o.Sx + 24, mcy], [o.Sx + 8 + mw, mcy], C.coral, 5);
    }
    if (r.tri) {   /* the triangle: pale body, then the sides */
      el("path", { d: pathOf(o.tp), fill: C.accentPale, "fill-opacity": 0.6, stroke: "#2B2F3A", "stroke-width": 6, "stroke-linejoin": "round" }, g);
      [0, 1, 2].forEach(function (k) { if (w.tri[k] != null && k !== s.k) { var ar = triArms(r, k), P0 = o.tp[k]; el("path", { d: arcXY(P0, 52, ar[0], ar[0] + angDiff(ar[1], ar[0])), fill: "none", stroke: C.good, "stroke-width": 8, "stroke-linecap": "round" }, g); } });
    }
    if (prot) el("path", { d: sectorD(V, 130, a1, a2), fill: S.closed ? C.goodPale : C.accentPale, "fill-opacity": 0.85 }, g);
    function refDraw() {   /* the dashed right angle to compare with */
      var sd = angDiff(a2, a1) >= 0 ? 1 : -1, ra = a1 + 90 * sd, rt = polar(V, 225, ra), lp = polar(V, 255, ra);
      gline(g, V, rt, C.purple, 4, "2 12"); rightAngleMark(g, V, polar(V, 44, a1), polar(V, 44, ra), 44, C.purple);
      txt(g, "90°", clampN(lp[0], o.Sx + 40, o.Sx + o.Sw - 40), clampN(lp[1] + 11, o.Sy + 40, o.Sy + o.Sh - 20), { size: "micro", anchor: "middle", fill: C.purple });
    }
    if (!prot) refDraw();
    if (prot) protDraw(g, Q, pose[2], info, false);
    if (prot && w.clue) refDraw();
    /* the arms, on top of the protractor, so the child sees where they cross the numbers */
    if (!r.tri) s.arms.forEach(function (a, k) { gline(g, V, o.tips[k], k === s.hi ? C.purple : "#2B2F3A", k === s.hi ? 8 : 6).setAttribute("pointer-events", "none"); });
    else { var tt = o.tips; [0, 1].forEach(function (k) { gline(g, V, tt[k], C.purple, 8).setAttribute("pointer-events", "none"); }); }
    if (s.lab) s.lab.forEach(function (lb, k) { pointDot(g, o.tips[k], "", { r: 9, fill: "#2B2F3A" }); tag(g, o.tips[k], lb, s.arms[k], 34); });
    if (r.tri) [0, 1, 2].forEach(function (k) { var P0 = o.tp[k], cen = [(o.tp[0][0] + o.tp[1][0] + o.tp[2][0]) / 3, (o.tp[0][1] + o.tp[1][1] + o.tp[2][1]) / 3]; pointDot(g, P0, "", { r: k === s.k ? 13 : 9, fill: k === s.k ? C.brand : "#2B2F3A" }); tag(g, P0, "ABC".charAt(k), angOf(cen, P0), 40); });
    else {
      pointDot(g, V, "", { r: 11 });
      var sx = 0, sy = 0; s.arms.forEach(function (a) { sx += Math.cos(a * D2R); sy += Math.sin(a * D2R); });
      tag(g, V, "O", Math.hypot(sx, sy) < 0.2 ? 90 : Math.atan2(-sy, -sx) / D2R, 36);
    }
    if (s.rim && prot) { var rp = polar(V, PRK.r, s.arms[1]); pointDot(g, rp, "", { r: 9, fill: C.coral }); }
    /* the gap between the centre dot and the vertex */
    if (free && info.gap > PRK.tolC && info.gap < 420) {
      gline(g, Q, V, C.coral, 5, "6 9");
    }
    /* a solved card: the protractor placed, the reading marked */
    if (S.closed && prot && !r.tri && s.chip) {
      var cp = polar(V, PRK.L + 40, a2); chip(g, clampN(cp[0], o.Sx + 70, o.Sx + o.Sw - 70), clampN(cp[1], o.Sy + 40, o.Sy + o.Sh - 40), s.th + "°", { size: "label", h: 56, fill: C.goodPale, stroke: C.good, ink: C.goodDark });
    }
    if (S.closed && prot) el("path", { d: arcXY(V, 70, a1, a1 + angDiff(a2, a1)), fill: "none", stroke: C.good, "stroke-width": 8, "stroke-linecap": "round" }, g);
    /* handles last: the body to drag, the round knob to turn */
    if (free && prot) {
      protDraw(g, Q, pose[2], info, true);
      var kp = addP(Q, rotP([0, -66], pose[2])), kg = grp(g, { "data-drag": "rot" });
      el("circle", { cx: kp[0], cy: kp[1], r: 54, fill: "transparent" }, kg);
      el("circle", { cx: kp[0], cy: kp[1], r: 27, fill: C.accent, stroke: "#fff", "stroke-width": 4 }, kg); turnIcon(kg, kp[0], kp[1], "#fff", true, 1);
      o.knob = kp; o.Q = Q;
    }
    if (!o.pk) keypad(g, o, w, free ? info : null);
  },
  geo: function () {
    var o = LAY, w = S.w, Q = [o.V[0] + w.dx, o.V[1] + w.dy];
    return { V: o.V, Q: Q, pa: w.pa, knob: addP(Q, rotP([0, -66], w.pa)), grab: addP(Q, rotP([110, -50], w.pa)), arms: o.s.arms, cp: o.s.cp, free: !!o.s.free, typ: w.typ };
  },
  pillKeys: { sayKind: 0, sayRead: 0, saySc: 0, sayWhy: 0, sayFix: 0, sayRd: 0, saySub: 0, mCentre: 0, mZero: 0, mGap: { d: 12.5 }, mFlip: 0, mNoZero: 0, mPlaced: 0, rKind: 0, missKind: 0, ansKindA: 0, ansKindO: 0,
    rRead: { a: 108 }, ansRead: { a: 108 }, mScaleLo: { v: 160 }, mScaleHi: { v: 100 }, mOff: 0, rScale: 0, missScale: 0, ansScaleO: 0, ansScaleI: 0, rWhy: 0, missWhy: 0, ansWhy: 0, rSub: 0, ansSub: 0,
    rTri: { a: 60 }, rTriLast: { a: 70 }, rFix: { a: 50 }, hK1: 0, hK2: 0, hK3: 0, hR2: 0, hR3a: 0, hR3o: 0, hS1: 0, hS2: 0, hS3: 0, hD1: 0, hD2: 0, hD3: 0, hU1: 0, hU2: 0, hU3: 0, hW1: 0, hW2: 0, hW3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "protractor_reader" });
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
