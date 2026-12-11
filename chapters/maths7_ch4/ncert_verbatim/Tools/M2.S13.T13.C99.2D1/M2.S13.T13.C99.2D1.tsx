// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch4_viral_newtools/class7_ch4_minus_bracket_sign_flipper.html ("Minus Bracket Sign Flipper", M2.S13.T13.C99.2D1; the HTML's own id was class7_ch4_minus_bracket_sign_flipper).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S13.T13.C99.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Minus Bracket Sign Flipper board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Minus Bracket Sign Flipper"></svg>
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
/* Minus Bracket Sign Flipper · M2.S13.T13.C99.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 1 Large Numbers Around Us.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRrQfAABXRUJQVlA4IKgfAACwAgGdASrQAuABPnk8mkokozEyonPZKlAPCWdu4Thuw+kZvvR+Bl2s0jxiz4H+r/NH3CLJ/g/xn/dfdP9IHxv2Z5uPOX/j+5z5c/6b1Q/pr/re4F+tn7Eeuv6s/Md+2v7r+9n/tfWB/jfUX/v3+q6z/0Iv3J9O72fv7B/1vTV9QD//8FtFjwAoM7o9Pg470KHvmGrSHOeDoYGz2UZ7ftTK/7d5Q7mFj4Gx8DY2JBfsp2kKZYwwofNNhGG5462ZLXTzSjYwOepKb1KFXQzsTeByA9k+lYRXCM7RPTkqvONs6qypKyzpiE4RZBW7n1NT6MdnsWVWAGZbEzuA9T2JA1lZgnOU88dZh/MT8EFvMt2txlvrDoOG3xs5NRyG9P17smnlRToxCMNn0Biyc1DAeCHcIoP1lL16YNYm2XtDuKmnRB2h2zy27h1p62hE4GR+Wdd/eTnsMVo0DhJ75BKcf6APDO0x872GfX4TcqtLFyTa+J8MJMQaztWGJZp05TJdIOlstdNnUu3M1ufIgO2baIVjVnQGswq60Vsjt7dcGh6eOuYIj/6+50roa31QPQOWNqAMJvYm+UFnAfiWKj1dYljOP/NbYRiLaF+Okcj95AYxTfLt3mWI44CvzN8NKVLy6bRP2aN1YVUU/9zbfIeWOPm/xKyfUJ+p4XxMt8rz4IhlCTfSUzWei3rCpGSVxyJ87NY5xmYr38Bmlq59SWVBIfQDO9y7LB4A9nez++rJk/nU6nU6lFmMiin1kduQet3z9/RkNPP2Dv5XgwBrQtJpPf8/CBkgY6XCaBukCRueIJY6L2NzYSNcnrMpgvHnou0jWRNoHv4d59ouXRWd6nLlmtzg7pC2mPhiDt4CX7+o2+NJivhVSTyq8gILfzOcwby4m6aoKXMblliwUHltfbpbwoZrP1ykLn4cW50cc+GtJshtrZm3+a8o3+HsMOl8iVu9X5zAFYGUqvbBatxcoTs5NswG5ywC7ePpAoxqCGJJaWl6tPA4/vSv2e9ISJ0bjmlu4hxSBacEnlcWV9s2lrCfvGdIgkIb5boDn4AbqdKwmZ6Ah9bI2+g+4DEjnFEEBjllM7isKEIZIp/HfthJZM8SVP+ptHDFjHSKDNZVzHXKVWUM0nN/y1BokUIv01ZV9RD/tkjTOG3lTFnECrRf2fGl4r9FRZw5UhxwbkmzPhx/G3ka8h6FLxaYwHHU5HB6ypfmsXnOJkz1XiH/aP/s3yMqcAVPUbEfkPPsPGs0T6CMPmw4BTnkEDffHIOQoiwocGAPG2uyw10B9Kk9qyeCdgDaLiq6jFg5FlCQYGtBhgRYhsKvtCh8jvwZ3K96+1zP7tW5pz8rSDn6KwFj/taKsJm2TXsnpwu2JhznLsXH/2T96/xMTETYziXejqk838KVVXVw+EX7xak5kucbbdkL79n9fqBNJJCmM/zQpuV1j7xKycqWVvU9trfEhbsNCVXXAF1D38vvEX5ZBsDt4KfjrHUGDNvG6xiuzYrc9wzzoQE3Tge/pbGuvyIqTGo0idsyBKGJIxbggViqOgnKOb/gv/b+3K/6ZrJfXTSWdnK8jiURtvpxyH/1cuIKMx3CXOONy6m63qnl7dn4dblESUcp115JwO5ZI6oHBLvVyiolJTHFqAxhGqr8yljOudK+KbVCg4OZLYD5BmFAx3qndZqgnkvO4tjopp+MNJkgx1zbwgg2odbZVBETTtOVBhLsmNkV7XDJWYqUe1VH6h3QhgnwVYzSIk0N28+GU8z7bDR7rsSxveUfTSp1UW55HQbj+aVd8pYKwKk6/h/eNwT7Cb7u4dyRa4UuUo/58egWIWl/RqdHf3+ZQtLBFrC7GLUYl2k9Ke0z84jiyHCo3JsHjWswoac+M7SotG34uh9CyMv0q9DBhS8BmCf1HvJmUPxbJoPVF3f3CQj4OCtOPbLuGvqP8zRu3Ik4mN4Qy81YK/1B7/G869iXOze9vOvxqjNooChgvtiSjNmvTT+gpbeUINajoCfj/0ySKOMWPN65F94YLW5z2u8Hb8ULQoE0iKKRTmKDCf8ozCr/Fj9aSQncfEQGgJ3pOgnM4Eh3j+5sha6Gz1Z6OPXVmy1QS83uZXDsk0o8eVbbRg7PWAhSe3MRBsHpeoXftRnpJGFmZSA8++4xT0VRdlvta4MoTbcXyhhsnD1J+wqj2ujPpG1VaxGgo6M2sV0iHt7tKcoiUDnA03M0wXnLZE2FrB38A+5kRXwiV6hS6XS6SJgHJT0jhorzSQn2kptj0rp4C+QN5MgGUI3h3efRoHZ2ZJ2GHyvtjIW8kNPf5L1bYMD1t1VLBq6US9TkzIWwh8TfDR63fYYu5p0bVXP2RFXf+dDwARmoxxikiNFGR3NqGFQeQxVE3XqVQRWfYjCO4S5zLlXb1sucAt1nEEthBLobuP0yZ6t8dCVbhHVmtaVY0TwueCRz2qkIHrg/eqZcorLEXcPD4z5JCl+syXIJ3jbf3J9dgrjB55OJmQVYdHfNxUlN5MTHm+utnrht9AE1HA533Ehz1STUkSs3vhPu0P1wlm4JvlBCpPUlmqhqWkrrWcuUnWXJBhi6snLy7AqHYyeyKmpql3OzBiavlmS5z49yWbxJEA/lIHGcs1bVuoBSPjkcRE8Tl8Tb/EmeIjpPXCXOfH0HJvCmPjAqAhURyNwk+4pTeArVOE1z65Pm1YzLC+lUARmBtezjzXv9GE58syXREvCc+7F+YYYXgy2eVdy7LWYRSBEJAxs2+z0UogD5ix/5gMZz5Zkuc+6/c+osAAD+/nRoEOlWXGE8TL307bKeMiyKo2KzhCY1j0TJDKxky4VIFjHJyrNEdclX1HNYM3x7a8PvNQVO9FvuOIY34wSO/o4bJCQxkPg2lkeYxEwbCgiY37QYJ7ZWdE2qwosyzDgpyBQJL4eJSRioLpEhQ+HPoByA3f4b15CWIgCZLLbD3ZisWqh5/GykleiseJvVrBjEuywXpkW0ObSPguj8l2Ermt+juo/o79XuIyj6K5NcZ8yX/7O8HvGKqJiwvU8AtKNpj/kBsNzhJ9Afk52rIgJ1+qqep9exMfyJAOgAoa63e9Fihm9Fsh8B5+59o+ZqvqRTOv5gCjkGao8uAdJXiOVs+FT1WLV+PtV6nMNgknNWK847qvYvsn6qJd05O1vkUDRa+N6Pqarp1EGKrsm33VD7xRnuvpmBU4qtjG+pOu+mtX2SrIjIqRHu685jB0Li9r89yC/lO7j6OpSlhl1Us6U2HivpltWsKoxnPEKhCbE7u8l0i1Gq+ARaxUPEcQMJLUbdUxuWWKXyRcOyU+R3qEX74+FtdwbCa9+PeAOkV8hGbuqExIskeaPQqZK62U56aaaZsJAcwdjjux8GOnDthAwKBPWK2bEIRlTRv/jG08QSPX6AgbFeA+GdnrHlExfUJpcNlKJkyaCm4PrDdBoEtidCNLIN5M3hsR3Xj7v46uih7ULar1lEBA/S7k+4Wal4HAey0rmBW+YhErSK5dwJ9Vh09w3baPcYkb6fRaKb1BXyyJHIWkFribD+Ny1xLeaO4WEEnKrgoaIgKbeSF91jXM2kS+RhWQP5m0vO2jiSS1RrloPC9VN/k1o3HbSufo5WsTepGGOxmojmNwGTbMWuPGAZI6YmJs7Q1n9UiYEMC4YYBUz4nzMwQIzPjOCnGFPLwvdFh3fzt5rc+6Ca62m7FyF9a7LL2yrnsuBLq4NtNCxrDvWuoDKF1huXc9Eg0boEJmKS+Pd1IS6FY2sA5KHscD67n3+MMmfcHXxQMQP+w8mVJxAcj/pSj1LWuo7PxlxdS/Pt0u24tJy3TKVrTYEDuyTGeRAwgcgSiHbTvSxZDGDoi9eAtFZHphO0M/R7GpeGUUPWHTkj5xSVTjFMYPMtPr5QgXL4aMBibDnAb9Ww8pJJ94KRjz6YectrZpxszvYHg+XSL91qpp/9umq3lFTdHViETT1z+pqXWiki1wN+6CZ3vsfvcIjg6Ux8eWux1c+tglyVxYSnpFoP/TBSTtDjx2vhjW+Vv+8GqWLSpMXj8JPO/U4AP3E+162iygPXarrZgfHiVQ/jo7EpPtzHIao21iutmGpFBrYBZDIY2JPP7PCSWMnQ5jfpuwdjqjfP4Kso54m+4K9tjolNZxU6iCSnAX6bKp9cT4jpaeIRoJb5zvdFcu/FfPgvpLM/2/xUboG13eMO8+cH89y9LnHsqXwbL4DxUXSExti3J3asxLe+KyTaZzpqPCuS2r1WC+QkPPtA7WCUPf/lbuZmOitDZGr2HxRxOLf8Bi6+5+1aNAaZzECRmj+UC+lyLfevgVCI0529omn62kG3hZlaudoQTV/IJEwmD1hxQq/qOM6PyX1yas4a9Kr4Qiu0l/IcC3RAkbrWzkExnfeDdIO250en6YZ/PXXpD8dB6EEoANkKBRCjNlac5GyWYpkeZ9MpofFE8UI7TncZ8lBJKeQcVW4IXt37osvXebPRtHLDm+31Cw2gh3u6C74/tvnie2BArTe2kJoVahkf0SLujTQtk69LSU+pRhpux+mM0r4MiqTlpg8KMj/GZSIUQ+C+/Fsr0qrdFHvH9BNmUmNDzKPNimw7xxG9Au4QqEpdhP9be1YFf0yPQlq3NiCiF/TdHhKOmjzX/Ks8ABDxd2BSckXPSzmLKUbDGMmIvqydUE+JetCur0Csec9ZhbAFmQLW1b9PHgHymc9YaZlCRaJki1/j7IPnvs3ctjbPInNJq1oGPRfKKldjv2f7gDqWEbL+RzgHLmXmNYViNy7o2EbykhwJUZGcOOQW+1lmhc9/0JVyfM9MtMUvG/xSLyGaax6/6Rcz4eRJ7VGTHbmj6jsGTmnf63w/SBFISvPIjh9p//hCurmAagdCjNTm5HLi658dwi0voBMCOtv7RogUPOzUDBRCb6zso5L8xrxP4BHFDdZcV1DXBmjDnrgmJTACKLIQbUgu+CmbLwrEo+HhTe25h/nE0zbZ5ViM15vuWSQyYhBawYyWQbhxIjYB8hDyE8b9tKWzkIuLz6vmRWye4BtCtHsdjw/aemGzGwsXCT8B4MWhv1CR9+mMuHQC9gMGUOaoE2wutJDQgxZLG7WPwmV6mQB8LE3cDfWvlAjdRprJOsbz9NT/lX54c5t0HNm8t+E3osPoctvJ0TweFeuUEbR05FP2+B5OTkxW0gD+8cBi0pTnJFc8juOOtf70GHKFS+e20mcxgy2Kmu+RPnKmCA85dtp5MwV68l6i/HUE7QIq7QXR/t2NM/blbG6nY+XPRHuNnzQfPepj3u7A0ToZI7FZM3evXBwqIuuUJqUDRc6nmaD0ouLPqOtmBWkay7sXjJ32RITuxJTA9zcdwMjp+DpLLT4YGUJK8nzeW1SSuAoaY3MZ1o1PR+lnRr9rhxE0cAOHmThJeRk/k4OwW7Lphs+AEBns/9lePWrjXu8KYDpYyzkViK+OROEAEDcWGFjP2mxPlbv8yNF/7xHWNo03ZOSj41y/Dx6eOs7RZYzV+elxE6UWr33AMntvBqoDoW2zcnutPoceHFSjniGi4sBTtz9OhQjwTW/VZxcHZfFwwZTVAMLWCxKttxwzsXQFlQ0GEMy7WMYjfF5ejyeQJfEIiARg5tIvrPpgMqwBNtz4n7Jr+UzY2/9BR92DxYmSVFBf68BYCwrci8bce8AG14IUtTntFUC+kCDwQxzokhHWsoI5in747zglB5QzCWfDX+2RaLXBH1aemQlkm0OpNZh/FyUO1D2RAhrrJr7jI0TVaX9oskObomPxyW4eda4KzfClm22gbVY4Wwr+nfTVrx77dfmDfqwqo1Ss3EGrlSq5ZeDaBKZJ5ffY1ez9M3RNEjB7rFPCTzd8LVsuPJsxYqHv8F4T6US21TDLt00aWbirKYSxr6hM/pOdWxY6Uey2gJxfAsZe/VA6lmflL39NvJb8w6558eALb3zvhJ5pv+qvyGOBBDfuldVcLjwAJsWYTzc69JAhESgietqk0NhZCOqhJneRTqBbUTyS7raIDk6Y8cmdoW9r30XjdqMwYv2IEr9MSHvE1RtMYf/OiexGVw7VipItV6Jz9FF4wLtWCENFSOV2wHS2pm2oppzIToKrzZao5+/DQKaREUJVL6Dgv/XZM1M/OyzNL5GChtfEaN2njeqGSFjk7RotxWV1bKj0SgEOKlGcgY51kv3VZJRa0R4jmUZa14Wd4cug9n/rFHUHszhEWZyORK+xh5Y/KTNEvG+sU5b2n7BGcyCIbSuHPNyYgNgRlAdcvAIxkryaB4SqILXyalCKENtrV2qcr+F6pUbPIrAa5rx3kD5H9zoGtHFrSYL39kF7EYC2pNGDNa+OsPb/fveGZ+0GycZ69TXdQmYQLBnHEFpjvLEXzCMQB5VU/lzRpDuja9JKLeR0Bpb9zWSGqgHCdacxeiO2gIZgrwDoNGbYx/CZ4AdyBEZq7FgOl/byBQVwzIY88tgnkQlGQhdoAwfl1YiyPpMUFmcHJWaOeR5E07wh+coDac7dOkw4RxL/+lCUKrwnVvEBXJoOaMcLnSWQjNl3vTTU1f94KNh2Pp8365L3hYqDvsvj9fl7ov60si4GoI4eIF4WDap8VoAsdrBmut9R1cErIpPg0pVx0ax8hAXCuQP1tuJ1Wfh53sUBcg4Tz29yya87xxBGZFrphlzlAsgBFlxtOdShYCq+3cPYXzpr0zQnJ/VM/PNt4vNMsXWn4H7JSWQTl0P3PBSMitOo91LOF5PZe85VtXE03pAGhDDWxDFQM/3KmqVtBPzu/NoRUlGoF5yRpnEbfEjSx+9ljQcEn7BtslmNk+9XXTchP3s2G9pQPStLGPW01L2z+M8waczHqWJV96zKKRLH6ffhow5BTmbTTOdRvJWt2kNetE21m0uiJOCPI+VVzQ7nJN7Z/HMjfi/UW//DAGuLT3tPKHo7NOxsykQtx41iwi5w2TWwruh7tXgclHUey4ecQuYvnw1ikzRLucjKJwqjBK0j0yo8XfDbnUMrmMlfdns+32JXdkG2MyGO3688g6vsGmNVUrAgN3D/AV56/UAQhrFPrUKyv96GIZrrknQSXvVi/IOXHCwuIAcxYENgeoaiVXGeWv4+4OpN8jw4roqoFlFaFs2SgfEMaC0qUGQYPWzOL+CyKNPQme3WoLMunmipOBR66lr7zK3n8PzKm4ViEGegdahRS6WfCySmMVO2k/Q7y7AwEmsYU9925DI7yNcTABtSeAsZFoQ9hNWvvDkKtIs4UASyXMr0we+zsYe1/C9ZH0ChMeEtOPZ/lpIylvmJhuIiZHTBXl/KSyPE8XlWVsh7BQoif0vlC6tS8yAScnF8/0pXI+qMl0dmZw1906zaXZxftG2YaIaHWuMfQVc7+ct1O11b08RZQKenQ/vh0SwOsMweQHBXZXFZhMowWntuGBGUDSM7tXrb6v4MNL0294rD04PQJiW9gCktYRE7r6PSk5OG3gV+xZIMi9SD5eBg7chADSLPgUxT9cJnYTBqMTbMW8DRiD+T6FdW+l+zY6YROCtrFEgKLr+1dtO1jTzzGp01iXC6n2sh++7R1dFOpl48ugOWdA1cIeYtc5wZSmLM+h2uCfcmEkSSJZGiGlEYWf4oFqS1ekVXioxHYye5eJIdOYPWGSAmJr9FN5+LMCsnBot2sBVlzzaWXjnkTHcwJMqEJ2WilwuVX2ND3CTg2rYc0Fa7M+uxdg2oq69CeiW8BoBcgOwQTnKi8osqtXTCeMwDSIQIijZ8wkidTdMq9jLUyJ1E7dxGyEV28zONDqc0s7z+c0onHhm6t1uIGUhAeecWZEgXHVufJpyLArlDJDjPeRgLRCG14OkHCaUrphiwyYFbRAfjHHXHQ6ZYc/1SgbXLqKa2LMzmk6wvn+Gd8tFNkTj7OOOOD1pbQEQKcdhs5DOkCRcs+z1QzeXYJUbXNqYQtYnfqQtvL7C3KA2dSRz7vVG3ncGo869TGW2aWbbF4iEhtMB2grLyppRueAwgqZh1O1hOeCPUKsGQ8wwP42zHryVxSOuQLsnGXdEHKTdksQUxCkckvgqQbTq4AGiN2EX95bANl2tDZIFlKOsniXqK45dUoJd2cLRBAnh+Fvvs9kXa90A83DWk31b9BlBz4Wye8StYf8DHalmpBPccN7sVyA5NkJ0SUUc4z8bY5SAihMmcixcQmrZw3zwdJ7sNxW++n0H1U9voXazXLHs0ZuaFXR5V4xC9D0T+LzsUp6xAdYx2LJ/YPhSAXztGtiO5HldoHPCRLfzLLZuYrNT8oIaIAIRGo7mDTmXzhiUYWS9O8TFXx0tVl9JhkgF2oD+FxfaNDo/rv9iiCXZGo8oaZEgOx3ETVpAy7z4HVmz2bymCauBIJ6shC53acp3gyxuJpIE8ceRjCjKwjVtwL4F7L4noVVo6mF8uFbqNkWQVg2voxLBHH2IrefQkELJEC1FbsXhvi44twAaqsGMUxP48N5B7604ndkq3c4S3ytXSWON7VTpK/Em2bWemj8T+/+/IaRFcxz0zfmab5mp/VTTU9C6gE97cnAOSLi2Ku6UfrbqDlLj7Iwj7+dUx0rajBvGesu0aXKtJkvk3sqWyrkNQddyX9a1LpTP26v4faP9pzgZwL8NHjtwE5z6WDR/fXs63THWA9Ai54cYCWrdQnObTnZB6e8VhkqCaA3/LeNtb6jfpTyv0qUBUhmrTN9ttaUZKV/3HT/jYf2Eng4/oE4Ngejvll0ta+hmyZGjfn43nOwdDQSPKmHo2uPVZFTRxNmHHCAc1GEhoBn0C2DQPHIGjtbTg+UuyOuFneTmfgvJELKs3dkBYI/0wg2c8SPYquKXyWw0xIslN7XRsdt7XyC93Y4Vz9UOGdmESRWFJnpzvbhRdRtosDNSE/JLel24co70oMlpRBavZYnCBr1C0XP2qp0lO62RCGWRL00D//hOmTV2Qa1Y9OFOSrU/3KPZHAMKocvX2IiF5BRMTLHJDkK9VbDOy43VTNgU/bR137xQFdTr1ZLQvEHfLDS/WpdnRInmI56Q8d/ZFWp3lRfC1JnR/usCsXvE1J/amR+JhmmAtomB54xyLGfL76ezPEfh9nM6hSSs76VfB7wmiAb30i1xti7a7+ZQsWt5HzDpB4/CPrLDe0S0guEhTJ6WF+c6AmteJ/csMWtjI9jKAQ8UEDQqwzkif9eWr3Ji8j7BMCap0WmdReEydt+mPrr0guNahqqGllJNr7/HD5cx+35JK8gLQHrfc0gTk8og2EEXpFedYhLVTsPAIJS9/3l67488oZ+IcgaIKKru3g5K+d8IDkvSynOgR0wXY4H17E9zCxyaC3nYL+dOhIN6pbsBN5G5aOIKqik+oHwswbgPGbKejtMWWgCjwDcLy0/X60DZaDD2P6W7i+6MBqfRTH48CQ6Q8ZWQUoJ1PiZpT4OptHmwZf51dEaDJzbtKKGMasoYoUXrk44ipRwaMgTRu1gKCToWeptK+D4y4guykj9/8LLgHJPJCd9Om+lYcvafL5SXFCe8TkBsCRBdVug6BV4ulC0QEyu6ns8ycAr6SEtc2m0nnpCr6I68Vnb5/AT8PkDB8r4Nqv18s2nMqWFkYDSZzvLOsS0pB9iBMksr/9nLBhn/QjQpTh4b6uz2hZiPA0HjbUYDQdCAmrYS0fbCXtqFyAlTUsa8WYtFENTNY+9JZcTEZGQfsXCHKhN4IccrQRfUDhaL89WaOmCLNMxTY3JTXuR3V9AiW0YORiTG7a98s/Zyt5tdLXBo1zJeYNC+NuYDH46H6xINNLqVCUxTwcqC9UC46lgaSIxzHdbNJHiy24vUkb52X5n3d5XEsO4FEO2DgfiYIiiowTKQVn0UMDxgBA4odAPyn+S1165FgsMeqr2J9FiTNPhMIMDKiCxZjWhAdhdX0Lhd4pI63omxdrYIxy7fXr0yUywq/Y34wOQU13ZOgFtjQNK1ezc9g5JXYNVBPuHx+Pg3RpAC7+1bkItyUVow72/ucx9Wnsx4b7CLpyUhasEE+QKzoOzHgsWLhBQkszISZoww2SiCl05GYG1EMPqTZaKS1XlP+lguaK5EaQF6hXTamADKDPJJgvJyAKr2pUbeg65cVBFEzAWfPNPR1yQLZIZEf6HD4dFA4dUWDFlUJPOjqhyVWGJjaCmXU4H2jmQgNSIZSBnNgKg8NE5csQUyMg3mUDNZVD+kAdNNcBhNPioQf8GdW+5ouvQ4SnxgYPMFuBeaOIuM+ui0F2mRc9XilKs7+M31jX0wmbzl59LPri+vZkHwG/i7eN2Vj6MK8jqyYAO8m4LasEorYwaHrcAaJQW0IIUWXWKxcHNPDOGxQmVgRwwvuxBYmGjtYtDSLKX/3yPIEah8uYm4hkA28Q1NAFUjmiHTiPtGLC9SBC+FRi9WHb1urlC1eUhsfE5TzbWj9VUOSbDMC0sDGNbORjGP8wogw4lzhyItAYoy7SvrbBUH8uSNU0eOG2SGYKMXo4EwOip2I9EaSjuyKqpKjL+A9paTaMU6Nl0ZJiFMHFDDVM29dntkS1WcBMS7+x0cAmiA/pQy71us4QxyzyBywLDp/1PEVgXe6pb+l14qAiW7oRacgBWmcXdYsQVHOQHrjbGs6WHBaJZD3VmCBAcKKUOqD9TUHSpkJqaP/Q8JBIH7DShP+8o1eGZd/2pKizqV6XrwVmb3cyohQdWrCHTIt6oSk88Pjpl5EJ4XoMpoCbNMSVoh9VyVPQcB5ulMoMXCakFQE+hwzDoAam9oOCEpXMUw4zt2IUhmDh97bgAgKr7NUE9fLlex/aP+E/EtY6BATdXkMeQ7rDFLD3l5O85cTqitKKqX8iXkfuTZlJBBBM2pjVFGurMCnAAAA"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S13.T13.C99.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch4:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Minus Bracket Sign Flipper
// KEY: minus_bracket_sign_flipper
// PICS: hero_flip

/* NCERT Ganita Prakash Grade 7 ch 4 "Expressions using Letter-Numbers", Adding and Subtracting Expressions (chairs and tables, Charu's quiz scores).
   Learning object: the BRACKET WORKBENCH. A bracket with a sign or number in front, each term inside its own card. Flip turns EVERY card over (minus),
   Open leaves every sign (plus), Multiply multiplies EVERY card (a number). The terms drop onto a result line, like terms are gathered by typing, and a
   number test sets the original beside the line so a card that was missed is outlined. Terms are [coefficient, letter] ("" = a plain number). */
Object.assign(STR, {
  title: ["Minus Bracket Sign Flipper", "माइनस कोष्ठक चिह्न पलटो", "માઇનસ કૌંસ ચિહ્ન પલટો"],
  blurb: ["A minus before a bracket flips every sign inside it.", "कोष्ठक से पहले का माइनस अंदर हर चिह्न पलट देता है।", "કૌંસ પહેલાંનો માઇનસ અંદરનાં દરેક ચિહ્નને પલટે છે."],
  finishTitle: ["Brackets opened, like terms gathered", "कोष्ठक खोले, सजातीय पद इकट्ठा किए", "કૌંસ ખોલ્યા, સજાતીય પદ ભેગાં કર્યાં"],
  tAct: ["Open the bracket: {e}", "कोष्ठक खोलो: {e}", "કૌંસ ખોલો: {e}"],
  tGather: ["Gather the like terms. Type each total.", "सजातीय पद इकट्ठा करो। हर कुल लिखो।", "સજાતીય પદ ભેગાં કરો. દરેકનો કુલ લખો."],
  tPick: ["Put {t} in {e}. What value do you get?", "{e} में {t} रखो। मान क्या आया?", "{e} માં {t} મૂકો. કિંમત શું આવી?"],
  flip: ["Flip", "पलटो", "પલટો"], open: ["Open", "खोलो", "ખોલો"], mult: ["Multiply", "गुणा करो", "ગુણો"],
  numTest: ["Number test", "संख्या जाँच", "સંખ્યા કસોટી"], orig: ["Original", "मूल", "મૂળ"], yours: ["Your line", "तुम्हारा", "તમારું"],
  testNums: ["Test numbers", "जाँच की संख्याएँ", "કસોટીની સંખ્યાઓ"], yourLine: ["Your line", "तुम्हारी पंक्ति", "તમારી પંક્તિ"],
  capNoFlip: ["The outlined card was not flipped.", "घेरे वाला पद नहीं पलटा।", "ઘેરાવાળું પદ પલટાયું નથી."],
  capNoMult: ["The outlined card was not multiplied.", "घेरे वाला पद गुणा नहीं हुआ।", "ઘેરાવાળું પદ ગુણાયું નથી."],
  capFlipped: ["The outlined card should not change.", "घेरे वाले पद को नहीं बदलना था।", "ઘેરાવાળું પદ બદલવાનું ન હતું."],
  capOff: ["The outlined card is not right.", "घेरे वाला पद सही नहीं है।", "ઘેરાવાળું પદ બરાબર નથી."],
  sayAct: ["Look in front of the bracket, then press.", "कोष्ठक के आगे देखो, फिर दबाओ।", "કૌંસની આગળ જુઓ, પછી દબાવો."],
  sayGather: ["Type each gathered number. Mind the signs.", "हर इकट्ठा किया अंक लिखो। चिह्न देखो।", "દરેક ભેગી કરેલી સંખ્યા લખો. ચિહ્ન જુઓ."],
  sayPick: ["Put the numbers in. Pick the value.", "संख्याएँ रखो। मान चुनो।", "સંખ્યાઓ મૂકો. કિંમત પસંદ કરો."],
  mNoNum: ["There is no number in front.", "आगे कोई संख्या नहीं है।", "આગળ કોઈ સંખ્યા નથી."],
  mDone: ["That card is already multiplied.", "यह पद पहले ही गुणा हो चुका है।", "આ પદ પહેલેથી ગુણાઈ ગયું છે."],
  rActM: ["Every sign inside flipped. Well done!", "अंदर हर चिह्न पलट गया। शाबाश!", "અંદર દરેક ચિહ્ન પલટાયું. શાબાશ!"],
  rActP: ["A plus changes nothing. Well done!", "प्लस कुछ नहीं बदलता। शाबाश!", "પ્લસ કંઈ બદલતો નથી. શાબાશ!"],
  rActN: ["The number multiplied every card!", "संख्या ने हर पद को गुणा किया!", "સંખ્યાએ દરેક પદને ગુણ્યું!"],
  rGather: ["Gathered: {e}", "इकट्ठा किया: {e}", "ભેગું કર્યું: {e}"],
  rPick: ["Both lines give {v}. They match!", "दोनों का मान {v} है। मेल खाता है!", "બંનેની કિંમત {v} છે. મેળ ખાય છે!"],
  mMinus: ["A minus flips EVERY card, not just one.", "माइनस हर पद का चिह्न पलटता है, एक का नहीं।", "માઇનસ દરેક પદનું ચિહ્ન પલટે છે, એકનું નહીં."],
  mPlus: ["A plus changes nothing inside.", "प्लस अंदर कुछ नहीं बदलता।", "પ્લસ અંદર કંઈ બદલતો નથી."],
  mNum: ["The number multiplies EVERY card inside.", "संख्या हर पद को गुणा करती है।", "સંખ્યા દરેક પદને ગુણે છે."],
  mGather: ["Mind the signs when you gather.", "जोड़ते समय चिह्न देखो।", "ભેગાં કરતાં ચિહ્ન જુઓ."],
  mPickX: ["Not quite. Work out each card again.", "ठीक नहीं। हर पद फिर निकालो।", "બરાબર નથી. દરેક પદ ફરી શોધો."],
  pwFlip: ["{v}: only the first card was flipped.", "{v}: केवल पहला पद पलटा गया।", "{v}: ફક્ત પહેલું પદ પલટ્યું."],
  pwPlus: ["{v}: the plus was flipped by mistake.", "{v}: प्लस को गलती से पलट दिया।", "{v}: પ્લસ ભૂલથી પલટાવ્યો."],
  pwMult: ["{v}: only the first card was multiplied.", "{v}: केवल पहला पद गुणा हुआ।", "{v}: ફક્ત પહેલા પદને ગુણ્યું."],
  ansAct: ["Here is the correct result line.", "यह सही परिणाम-पंक्ति है।", "આ સાચી પરિણામ-પંક્તિ છે."],
  ansGather: ["The gathered numbers are filled in.", "इकट्ठे किए अंक भर दिए गए हैं।", "ભેગી કરેલી સંખ્યા ભરી દીધી છે."],
  ansPick: ["The right value is shown in green.", "सही मान हरे रंग में है।", "સાચી કિંમત લીલા રંગમાં છે."],
  hAct1: ["A plus, a minus or a number in front?", "आगे प्लस है, माइनस या संख्या?", "આગળ પ્લસ છે, માઇનસ કે સંખ્યા?"],
  hActM: ["A minus changes the sign of every term.", "माइनस हर पद का चिह्न बदलता है।", "માઇનસ દરેક પદનું ચિહ્ન બદલે છે."],
  hActP: ["A plus changes nothing inside.", "प्लस अंदर कुछ नहीं बदलता।", "પ્લસ અંદર કંઈ બદલતો નથી."],
  hActN: ["A number multiplies every term.", "संख्या हर पद को गुणा करती है।", "સંખ્યા દરેક પદને ગુણે છે."],
  hBtnFlip: ["Press Flip: every card turns over.", "पलटो दबाओ: हर पद पलट जाएगा।", "પલટો દબાવો: દરેક પદ પલટાશે."],
  hBtnOpen: ["Press Open: the signs stay as they are.", "खोलो दबाओ: चिह्न जैसे हैं वैसे रहेंगे।", "ખોલો દબાવો: ચિહ્નો જેમ છે તેમ રહેશે."],
  hBtnMult: ["Press Multiply: every card times {n}.", "गुणा करो दबाओ: हर पद × {n}।", "ગુણો દબાવો: દરેક પદ × {n}."],
  hGa1: ["Group the terms with the same letter.", "एक ही अक्षर वाले पद साथ रखो।", "સરખા અક્ષરવાળાં પદ સાથે મૂકો."],
  hGa2: ["Add the numbers in front, with their signs.", "आगे की संख्याएँ चिह्न सहित जोड़ो।", "આગળની સંખ્યાઓ ચિહ્ન સાથે ઉમેરો."],
  hGa3: ["Start with {s}.", "{s} से शुरू करो।", "{s} થી શરૂ કરો."],
  hPk1: ["Put the number in for each letter.", "हर अक्षर की जगह संख्या रखो।", "દરેક અક્ષરની જગ્યાએ સંખ્યા મૂકો."],
  hPk2: ["Work out each card, keep its sign.", "हर पद निकालो, चिह्न रखो।", "દરેક પદ શોધો, ચિહ્ન રાખો."],
  hPk3: ["The original gives {v}. Yours should too.", "मूल का मान {v} है। तुम्हारा भी वही हो।", "મૂળની કિંમત {v} છે. તમારી પણ એ જ થશે."],
  wRuleM: ["A minus before a bracket changes the sign of every term inside.", "कोष्ठक से पहले का माइनस अंदर हर पद का चिह्न बदलता है।", "કૌંસ પહેલાંનો માઇનસ અંદરના દરેક પદનું ચિહ્ન બદલે છે."],
  wRuleP: ["A plus before a bracket changes nothing inside.", "कोष्ठक से पहले का प्लस अंदर कुछ नहीं बदलता।", "કૌંસ પહેલાંનો પ્લસ અંદર કંઈ બદલતો નથી."],
  wRuleN: ["A number before a bracket multiplies every term inside.", "कोष्ठक से पहले की संख्या अंदर हर पद को गुणा करती है।", "કૌંસ પહેલાંની સંખ્યા અંદરના દરેક પદને ગુણે છે."],
  wEq: ["{a} = {b}", "{a} = {b}", "{a} = {b}"],
  wMisFlip: ["Flip only the first card: {l} gives {a} at {t}. The original gives {b}.", "सिर्फ़ पहला पद पलटा: {t} पर {l} का मान {a} है। मूल का मान {b} है।", "ફક્ત પહેલું પદ પલટ્યું: {t} પર {l} ની કિંમત {a} છે. મૂળની {b} છે."],
  wMisPlus: ["Flip after a plus: {l} gives {a} at {t}. The original gives {b}.", "प्लस के बाद पलटा: {t} पर {l} का मान {a} है। मूल का मान {b} है।", "પ્લસ પછી પલટ્યું: {t} પર {l} ની કિંમત {a} છે. મૂળની {b} છે."],
  wMisMult: ["Multiply only the first card: {l} gives {a} at {t}. The original gives {b}.", "सिर्फ़ पहला पद गुणा किया: {t} पर {l} का मान {a} है। मूल का मान {b} है।", "ફક્ત પહેલું પદ ગુણ્યું: {t} પર {l} ની કિંમત {a} છે. મૂળની {b} છે."]
});

/* ---- the six expressions (the plan's cards, unchanged). lead = free terms before the bracket, out = -1 (minus) | 1 (plus) | n (a number), br = the bracket, tail = free terms after it ---- */
var MN = "−";
var RR = [
  { lead: [[40, "x"], [75, "y"]], leadBr: 1, out: -1, br: [[6, "x"], [10, "y"]], tail: [], test: { x: 1, y: 2 }, ord: ["x", "y"], wk: "pwFlip", wl: "wMisFlip" },
  { lead: [[23, "p"], [-7, "q"]], leadBr: 0, out: -1, br: [[21, "p"], [-9, "q"]], tail: [], test: { p: 1, q: 2 }, ord: ["p", "q"], wk: "pwFlip", wl: "wMisFlip" },
  { lead: [], leadBr: 0, out: 4, br: [[1, "x"], [1, "y"]], tail: [[-1, "y"]], test: { x: 1, y: 2 }, ord: ["x", "y"], wk: "pwMult", wl: "wMisMult" },
  { lead: [[5, ""]], leadBr: 0, out: -1, br: [[2, ""], [-6, "z"]], tail: [], test: { z: 2 }, ord: ["", "z"], wk: "pwFlip", wl: "wMisFlip" },
  { lead: [[2, ""]], leadBr: 0, out: 1, br: [[1, "x"], [3, ""]], tail: [], test: { x: 4 }, ord: ["x", ""], wk: "pwPlus", wl: "wMisPlus" },
  { lead: [[6, "a"], [9, "b"], [-18, ""]], leadBr: 1, out: -1, br: [[9, "a"], [-6, "b"], [14, ""]], tail: [], test: { a: 1, b: 2 }, ord: ["a", "b", ""], wk: "pwFlip", wl: "wMisFlip" }
];
function sgnS(c) { return c < 0 ? MN : "+"; }
function bodyS(c, v) { var a = Math.abs(c); return (a === 1 && v ? "" : String(a)) + v; }
function tTxt(c, v) { return sgnS(c) + bodyS(c, v); }
function nS(n) { return n < 0 ? MN + (-n) : String(n); }
function exprTxt(ts) { return ts.map(function (t, i) { return (i ? (t[0] < 0 ? " " + MN + " " : " + ") : (t[0] < 0 ? MN : "")) + bodyS(t[0], t[1]); }).join(""); }
function valOf(ts, vals) { return ts.reduce(function (s, t) { return s + t[0] * (t[1] ? vals[t[1]] : 1); }, 0); }
function origVal(r, vals) { return valOf(r.lead, vals) + r.out * valOf(r.br, vals) + valOf(r.tail, vals); }
function oneBr(ts) { return "(" + exprTxt(ts) + ")"; }
function prep(r, ix) {
  var vs = [], all = r.lead.concat(r.br, r.tail), keys = [], gs = {}, i;
  all.forEach(function (t) { if (t[1] && vs.indexOf(t[1]) < 0) vs.push(t[1]); });
  r.vars = vs;
  r.ex = (r.lead.length ? (r.leadBr ? oneBr(r.lead) : exprTxt(r.lead)) : "") + (r.out === -1 ? (r.lead.length ? " " + MN + " " : MN) : r.out === 1 ? (r.lead.length ? " + " : "") : String(r.out)) + oneBr(r.br) +
    r.tail.map(function (t) { return " " + sgnS(t[0]) + " " + bodyS(t[0], t[1]); }).join("");
  r.expBr = r.br.map(function (t) { return [r.out * t[0], t[1]]; });
  r.lineExp = r.lead.concat(r.expBr, r.tail);
  r.lineTxt = exprTxt(r.lineExp);
  r.lineExp.forEach(function (t) { if (!(t[1] in gs)) { gs[t[1]] = []; keys.push(t[1]); } gs[t[1]].push(t[0]); });
  r.groups = keys.map(function (k, gi) { return { k: k, cs: gs[k], sum: gs[k].reduce(function (a, b) { return a + b; }, 0), gi: gi }; });
  r.fields = r.groups.filter(function (g) { return g.cs.length >= 2; });
  r.fin = exprTxt(r.ord.map(function (k) { return [r.groups.filter(function (g) { return g.k === k; })[0].sum, k]; }));
  r.finT = r.ord.map(function (k) { return [r.groups.filter(function (g) { return g.k === k; })[0].sum, k]; });
  r.vr = origVal(r, r.test);
  r.wrongBr = r.br.map(function (t, j) { return [r.out === -1 ? (j === 0 ? -t[0] : t[0]) : r.out === 1 ? -t[0] : (j === 0 ? r.out * t[0] : t[0]), t[1]]; });
  r.wlT = r.lead.concat(r.wrongBr, r.tail);
  r.wlTxt = exprTxt(r.wlT);
  r.vw = valOf(r.wlT, r.test);
  var ones = {}; vs.forEach(function (v) { ones[v] = 1; });
  var v3 = valOf(r.finT, ones); while (v3 === r.vr || v3 === r.vw) v3 += 10;
  var wr = [r.vw, v3], pos = ix % 3, vals = [];
  for (i = 0; i < 3; i++) vals.push(i === pos ? r.vr : wr.shift());
  r.opts = vals.map(nS); r.optAns = nS(r.vr);
  r.tTxt = vs.map(function (v) { return v + " = " + r.test[v]; }).join(", ");
}
RR.forEach(prep);

/* ---- state helpers ---- */
function fresh(r) { return r.br.map(function (t) { return { c: t[0], v: t[1], fl: 0, m: 0, prev: t[0], t: 0, d: 0 }; }); }
function lineOf(r, w) { return r.lead.concat(w.cards.map(function (k) { return [k.c, k.v]; }), r.tail); }
function badCards(r, w) { var out = []; w.cards.forEach(function (k, i) { if (k.c !== r.expBr[i][0]) out.push(i); }); return out; }
function tapCard(i) {
  var r = roundOf(), w = S.w, k = w.cards[i]; if (w.opened) return;
  if (r.out > 1) { if (k.m) { softMiss(tr("mDone")); return; } k.prev = k.c; k.c *= r.out; k.m = 1; }
  else { k.prev = k.c; k.c = -k.c; k.fl = k.fl ? 0 : 1; }
  k.t = now(); k.d = 0; sfx.fold(); tween(520);
}
function pressOp(kind) {
  var r = roundOf(), w = S.w, n = 0, base = now(), dur; if (w.opened) return;
  if (kind === "mult" && r.out < 2) { softMiss(tr("mNoNum")); return; }
  w.cards.forEach(function (k) {
    if (kind === "flip" && !k.fl) { k.prev = k.c; k.c = -k.c; k.fl = 1; k.t = base; k.d = 330 * n++; }
    else if (kind === "mult" && !k.m) { k.prev = k.c; k.c *= r.out; k.m = 1; k.t = base; k.d = 330 * n++; }
  });
  dur = n ? 330 * (n - 1) + 460 : 240;
  w.opened = true; w.dropAt = base + dur; sfx.fold(); tween(dur + 700);
}
function undoAct() { var r = roundOf(), w = S.w; w.cards = fresh(r); w.opened = false; w.dropAt = 0; sfx.tick(); }
function cardAnim(k, t) {
  var p = k.t ? (t - k.t - k.d) / 300 : 1;
  if (p >= 1) return { c: k.c, sx: 1 };
  if (p <= 0) return { c: k.prev, sx: 1 };
  return { c: p < 0.5 ? k.prev : k.c, sx: Math.max(0.05, Math.abs(Math.cos(Math.PI * p))) };
}
function dial(v, d) { var w = S.w; w.test[v] = clampN((w.test[v] || 0) + d, 0, 9); sfx.tick(); }
function keyPress(k) {
  var r = roundOf(), w = S.w, f = r.fields[w.sel]; if (!f) return;
  var key = "g" + f.gi, s = w.g[key] || "";
  if (k === "del") s = s.slice(0, -1);
  else if (k === "neg") s = s.charAt(0) === "-" ? s.slice(1) : "-" + s;
  else if (s.replace("-", "").length < 3) s = (s === "0" || s === "-0") ? s.replace("0", "") + k : s + k;
  w.g[key] = s; sfx.tick();
}
function gval(w, f) { var s = w.g["g" + f.gi]; return /^-?\d+$/.test(s || "") ? parseInt(s, 10) : null; }
function dispG(s) { return s ? s.replace("-", MN) : ""; }

/* ---- drawing ---- */
function termCard(g, x, y, w, h, c, v, o) {
  o = o || {}; var neg = c < 0, cx = x + w / 2, cy = y + h / 2, top = grp(g, { class: o.press ? "btn" : null, opacity: o.alpha != null && o.alpha < 1 ? o.alpha : null });
  var inner = grp(top, o.sx != null && o.sx < 0.999 ? { transform: "translate(" + cx.toFixed(1) + " 0) scale(" + o.sx.toFixed(3) + " 1) translate(" + (-cx).toFixed(1) + " 0)" } : {});
  el("rect", { class: "face", x: x, y: y, width: w, height: h, rx: 22, fill: o.fill || (neg ? "#FBE7E3" : "#E3ECF6"), stroke: o.out ? C.coral : o.stroke || (neg ? C.coralDark : C.accent), "stroke-width": o.out ? 8 : 3 }, inner);
  txt(inner, tTxt(c, v), cx, cy + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: neg ? C.coralDark : C.accentDark });
  if (o.bar) el("rect", { x: x + 16, y: y + h - 13, width: w - 32, height: 7, rx: 3.5, fill: o.bar }, inner);
  return top;
}
function cardW(c, v, press) { return Math.max(press ? 112 : 92, measure(tTxt(c, v), T.prompt) + 34); }
function crossMark(g, cx, cy, s, col) { el("path", { d: "M" + (cx - s) + " " + (cy - s) + " L" + (cx + s) + " " + (cy + s) + " M" + (cx + s) + " " + (cy - s) + " L" + (cx - s) + " " + (cy + s), stroke: col, "stroke-width": 6, "stroke-linecap": "round" }, g); }
function outChip(g, r, cx, cy) {
  var col = r.out === -1 ? C.coralDark : r.out === 1 ? C.accent : C.purple, lab = r.out === -1 ? MN : r.out === 1 ? "+" : String(r.out);
  el("circle", { cx: cx, cy: cy, r: 38, fill: "#fff", stroke: col, "stroke-width": 6 }, g);
  txt(g, lab, cx, cy + T.xl * 0.35, { size: "xl", anchor: "middle", fill: col });
}
function parenTxt(g, ch, cx, cy) { txt(g, ch, cx, cy + T.display * 0.3, { size: "display", anchor: "middle", weight: REG, fill: C.inkSoft }); }

function drawAct(g, bw, bh, r, w) {
  var t = now(), RX = 44, RW = bw - 44 - 368 - 28 - 44, px = bw - 44 - 368, off = Math.max(0, Math.min(56, (bh - 518) * 0.6));
  var yA = 44 + off, yB = yA + 104 + 24, yC = yB + 104 + 24, i;
  var shown = w.opened && t >= w.dropAt, ghost = shown ? 1 - 0.62 * ease((t - w.dropAt) / 350) : 1, fadeIn = shown ? ease((t - w.dropAt) / 350) : 0;
  var line = lineOf(r, w), vo = origVal(r, w.test), vl = valOf(line, w.test), mism = shown && vl !== vo, bad = mism ? badCards(r, w) : [];
  /* row A: the starting expression, the bracket cards are the pressable ones */
  var items = [], gA = grp(g, ghost < 1 ? { opacity: ghost } : {});
  function st(tt, isBr, bi) { items.push({ k: isBr ? "c" : "s", t: tt, bi: bi, w: cardW(tt[0], tt[1], isBr) }); }
  if (r.lead.length && r.leadBr) items.push({ k: "p", ch: "(", w: 30 });
  r.lead.forEach(function (tt) { st(tt, false); });
  if (r.lead.length && r.leadBr) items.push({ k: "p", ch: ")", w: 30 });
  items.push({ k: "o", w: 76 }); items.push({ k: "p", ch: "(", w: 30 });
  w.cards.forEach(function (k, bi) { items.push({ k: "c", t: [k.c, k.v], bi: bi, w: cardW(r.br[bi][0], r.br[bi][1], true) }); });
  items.push({ k: "p", ch: ")", w: 30 });
  r.tail.forEach(function (tt) { st(tt, false); });
  var tot = items.reduce(function (a, it) { return a + it.w + 8; }, -8), x = RX + (RW - tot) / 2;
  items.forEach(function (it) {
    var cy = yA + 52;
    if (it.k === "p") parenTxt(gA, it.ch, x + it.w / 2, cy);
    else if (it.k === "o") outChip(gA, r, x + 38, cy);
    else if (it.k === "s") termCard(gA, x, cy - 44, it.w, 88, it.t[0], it.t[1], { fill: "#fff", stroke: C.hair });
    else {
      var k = w.cards[it.bi], an = cardAnim(k, t), off2 = w.opened || S.closed;
      var cg = termCard(gA, x, yA, it.w, 104, an.c, k.v, { sx: an.sx, press: !off2 });
      mkTap(cg, "card:" + it.bi, "card " + tTxt(k.c, k.v), A((function (j) { return function () { tapCard(j); }; })(it.bi)), off2);
    }
    x += it.w + 8;
  });
  /* row B: the three verbs and Undo */
  var dis = w.opened || S.closed, bx = RX + (RW - 948) / 2, changed = w.opened || w.cards.some(function (k) { return k.t; });
  bbtn(g, "op:flip", "Flip", bx, yB, 250, 104, tr("flip"), function () { pressOp("flip"); }, { kind: "primary", size: "prompt", disabled: dis });
  bbtn(g, "op:open", "Open", bx + 266, yB, 250, 104, tr("open"), function () { pressOp("open"); }, { kind: "primary", size: "prompt", disabled: dis });
  bbtn(g, "op:mult", "Multiply", bx + 532, yB, 250, 104, tr("mult"), function () { pressOp("mult"); }, { kind: "primary", size: "prompt", disabled: dis });
  bbtn(g, "undo", "Undo", bx + 798, yB, 150, 104, tr("undo"), undoAct, { kind: "ghost", size: "label", disabled: !changed || S.closed });
  /* row C: the result line */
  var ci = [], gC = grp(g, {});
  line.forEach(function (tt, li) { ci.push({ t: tt, w: cardW(tt[0], tt[1], false), bad: li >= r.lead.length && li < r.lead.length + w.cards.length && bad.indexOf(li - r.lead.length) >= 0 }); });
  var tc = 52 + ci.reduce(function (a, it) { return a + it.w + 8; }, 0) - 8, xc = RX + (RW - tc) / 2, cyC = yC + 44;
  txt(gC, "=", xc + 20, cyC + T.xl * 0.35, { size: "xl", anchor: "middle", weight: REG, fill: C.inkSoft }); xc += 52;
  ci.forEach(function (it) {
    if (!shown) el("rect", { x: xc, y: cyC - 44, width: it.w, height: 88, rx: 22, fill: "none", stroke: C.hair, "stroke-width": 4, "stroke-dasharray": "3 12", "stroke-linecap": "round" }, gC);
    else termCard(gC, xc, cyC - 44, it.w, 88, it.t[0], it.t[1], { alpha: fadeIn, out: it.bad });
    xc += it.w + 8;
  });
  if (mism && bad.length) {
    var k0 = w.cards[bad[0]], c0 = r.br[bad[0]][0], key = k0.c === c0 ? (r.out > 1 ? "capNoMult" : "capNoFlip") : (r.out === 1 && k0.c === -c0 ? "capFlipped" : "capOff");
    txt(g, tr(key), RX + RW / 2, yC + 88 + 52, { size: "micro", anchor: "middle", weight: REG, fill: C.coralDark, maxw: RW - 20, sizes: ["micro"] });
  }
  /* the number test: a dial for each letter, the original beside the line */
  txt(g, tr("numTest"), px, 66, { size: "micro", weight: REG, fill: C.inkSoft });
  r.vars.forEach(function (v, vi) {
    var y = 82 + vi * 116 + off / 2;
    txt(g, v, px + 20, y + 52 + T.xl * 0.35 - 6, { size: "xl", anchor: "middle", fill: C.ink });
    stepper(g, "dial" + v, px + 48, y, 320, 104, String(w.test[v]), function () { dial(v, -1); }, function () { dial(v, 1); }, { off: S.closed, minusOff: w.test[v] <= 0, plusOff: w.test[v] >= 9 });
  });
  var yv = 82 + r.vars.length * 116 + 4 + off / 2;
  pill2(g, px, yv, 316, 60, tr("orig") + " = " + nS(vo), { size: "label", fill: "#fff", stroke: C.accent });
  var okc = shown && !mism;
  pill2(g, px, yv + 74, 316, 60, tr("yours") + " = " + (shown ? nS(vl) : "–"), { size: "label", fill: !shown ? "#fff" : okc ? C.goodPale : "#FBE7E3", stroke: !shown ? C.hair : okc ? C.good : C.coral });
  if (shown) { if (okc) tickMark(g, px + 342, yv + 74 + 32, 30, C.good); else crossMark(g, px + 342, yv + 74 + 30, 14, C.coral); }
}

function drawGather(g, bw, bh, r, w) {
  var RX = 44, kx = bw - 44 - 336, RW = kx - 28 - RX, ky = Math.max(34, (bh - 446) / 2), pal = [C.accent, C.purple, C.warm], i;
  /* the result line, each chip underlined in its group's colour */
  var ci = r.lineExp.map(function (tt) { var gi = r.groups.filter(function (q) { return q.k === tt[1]; })[0].gi; return { t: tt, w: cardW(tt[0], tt[1], false), gi: gi }; });
  var tc = 52 + ci.reduce(function (a, it) { return a + it.w + 8; }, 0) - 8, xc = RX + (RW - tc) / 2, y0 = 44;
  txt(g, "=", xc + 20, y0 + 36 + T.xl * 0.35 - 2, { size: "xl", anchor: "middle", weight: REG, fill: C.inkSoft }); xc += 52;
  ci.forEach(function (it) { termCard(g, xc, y0, it.w, 72, it.t[0], it.t[1], { bar: pal[it.gi % 3] }); xc += it.w + 8; });
  /* one row for each letter (or the plain numbers) that has two or more terms */
  r.fields.forEach(function (f, fi) {
    var y = y0 + 72 + 18 + fi * 116, col = pal[f.gi % 3], on = w.sel === fi && !S.closed, val = w.g["g" + f.gi];
    el("rect", { x: RX, y: y + 10, width: 10, height: 84, rx: 5, fill: col }, g);
    txt(g, exprTxt(f.cs.map(function (c) { return [c, f.k]; })), RX + 30, y + 52 + T.prompt * 0.35, { size: "prompt", fill: C.ink, maxw: 380, sizes: ["prompt", "label", "micro"] });
    txt(g, "=", RX + 440, y + 52 + T.xl * 0.35, { size: "xl", anchor: "middle", weight: REG, fill: C.inkSoft });
    bbtn(g, "fld:" + fi, "type here", RX + 480, y, 170, 104, val ? dispG(val) : "?", function () { w.sel = fi; sfx.tick(); }, { kind: "ghost", selected: on, size: "xl", sizes: ["xl", "prompt", "label"], dim: false });
    if (f.k) txt(g, f.k, RX + 672, y + 52 + T.xl * 0.35, { size: "xl", fill: C.ink });
  });
  var keys = ["1", "2", "3", "4", "5", "6", "7", "8", "9", "neg", "0", "del"];
  keys.forEach(function (k, ki) {
    bbtn(g, "key:" + k, k === "neg" ? "minus" : k === "del" ? "delete" : k, kx + (ki % 3) * 116, ky + Math.floor(ki / 3) * 114, 104, 104, k === "neg" ? MN : k === "del" ? "←" : k, function () { keyPress(k); }, { kind: "ghost", size: "xl", disabled: S.closed, dim: false });
  });
}

function drawPick(g, bw, bh, r, w) {
  var off = Math.max(0, Math.min(56, (bh - 518) * 0.6)), x = 44, cw = bw - 88, ch = 128, y1 = 44 + off, done = S.closed;
  [{ lbl: "orig", ex: r.ex, val: done ? nS(r.vr) : "?", col: C.accent }, { lbl: "yours", ex: r.fin, val: done ? nS(r.vr) : "?", col: done ? C.good : C.hair }].forEach(function (c, ci) {
    var y = y1 + ci * (ch + 16);
    el("rect", { x: x, y: y, width: cw, height: ch, rx: 24, fill: done && ci ? C.goodPale : "#fff", stroke: c.col, "stroke-width": 4 }, g);
    txt(g, tr(c.lbl === "yours" ? "yourLine" : "orig"), x + 26, y + 40, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 300, sizes: ["micro"] });
    txt(g, c.ex, x + 26, y + 98, { size: "prompt", fill: C.ink, maxw: cw - 52 - 230, sizes: ["prompt", "label", "micro"] });
    txt(g, "= " + c.val, x + cw - 26, y + 94, { size: "xl", anchor: "end", fill: ci && done ? C.goodDark : C.ink, maxw: 210, sizes: ["xl", "prompt"] });
  });
  var y3 = y1 + 2 * (ch + 16) + 8, xx = x;
  txt(g, tr("testNums"), xx + 10, y3 + 40, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 280, sizes: ["micro"] });
  xx += Math.min(300, measure(tr("testNums"), T.micro, REG) + 40);
  r.vars.forEach(function (v) { pill2(g, xx, y3, 150, 60, v + " = " + r.test[v], { size: "label", fill: "#fff", stroke: C.purple }); xx += 166; });
}

ENG = {
  rounds: RR,
  steps: function () { return ["act", "gather", "pickV"]; },
  reset: function (r) { return { cards: fresh(r), opened: false, dropAt: 0, test: JSON.parse(JSON.stringify(r.test)), g: {}, sel: 0 }; },
  task: function (r, id) {
    if (id === "act") return tr("tAct", { e: r.ex });
    if (id === "gather") return tr("tGather");
    return tr("tPick", { e: r.fin, t: r.tTxt });
  },
  say: function (r, id) { return id === "act" ? tr("sayAct") : id === "gather" ? tr("sayGather") : tr("sayPick"); },
  ready: function (r, id, w) {
    if (id === "act") return w.opened && now() >= w.dropAt;
    if (id === "gather") return r.fields.every(function (f) { return gval(w, f) !== null; });
    return true;
  },
  judge: function (r, id, w) {
    if (id === "act") { var b = badCards(r, w); return b.length ? { bad: b } : null; }
    if (id === "gather") return r.fields.every(function (f) { return gval(w, f) === f.sum; }) ? null : { kind: "sum" };
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "act") { w.cards = fresh(r); w.cards.forEach(function (k, i) { k.c = r.expBr[i][0]; k.prev = k.c; k.fl = r.out < 0 ? 1 : 0; k.m = r.out > 1 ? 1 : 0; }); w.opened = true; w.dropAt = 0; }
    if (id === "gather") r.fields.forEach(function (f) { w.g["g" + f.gi] = String(f.sum); });
  },
  pick: function (r) { return { opts: r.opts, ans: r.optAns }; },
  truth: function (r) { return r.fin; },
  msg: function (r, id, kind) {
    if (id === "act") {
      if (kind === "right") return tr(r.out === -1 ? "rActM" : r.out === 1 ? "rActP" : "rActN");
      if (kind === "ans") return tr("ansAct");
      return tr(r.out === -1 ? "mMinus" : r.out === 1 ? "mPlus" : "mNum");
    }
    if (id === "gather") return kind === "right" ? tr("rGather", { e: r.fin }) : kind === "ans" ? tr("ansGather") : tr("mGather");
    if (kind === "right") return tr("rPick", { v: r.optAns });
    if (kind === "ans") return tr("ansPick");
    return S.chosen != null && r.opts[S.chosen] === nS(r.vw) ? tr(r.wk, { v: nS(r.vw) }) : tr("mPickX");
  },
  hints: function (r, id) {
    if (id === "act") return [tr("hAct1"), tr(r.out === -1 ? "hActM" : r.out === 1 ? "hActP" : "hActN"), tr(r.out === -1 ? "hBtnFlip" : r.out === 1 ? "hBtnOpen" : "hBtnMult", { n: r.out })];
    if (id === "gather") { var f = r.fields[0]; return [tr("hGa1"), tr("hGa2"), tr("hGa3", { s: exprTxt(f.cs.map(function (c) { return [c, ""]; })) })]; }
    return [tr("hPk1"), tr("hPk2"), tr("hPk3", { v: r.optAns })];
  },
  working: function (r) {
    return [tr(r.out === -1 ? "wRuleM" : r.out === 1 ? "wRuleP" : "wRuleN"), tr("wEq", { a: r.lineTxt, b: r.fin }),
      tr(r.wl, { l: r.wlTxt, a: nS(r.vw), b: nS(r.vr), t: r.tTxt })];
  },
  snap: function (r, w, id) {
    return { bracketTerms: w.cards.map(function (k) { return k.c + k.v; }), outsideSign: r.out === -1 ? "minus" : r.out === 1 ? "plus" : r.out, bracketOpened: w.opened,
      result: w.opened ? exprTxt(lineOf(r, w)) : null, testValue: w.test, cardIndex: w.sel, typed: w.g };
  },
  solve: function (r, id, w) {
    if (id === "act") this.reveal(r, id, w);
    if (id === "gather") this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "act") { w.cards = fresh(r); w.cards.forEach(function (k, i) { k.c = r.wrongBr[i][0]; k.prev = k.c; }); w.opened = true; w.dropAt = 0; }
    if (id === "gather") r.fields.forEach(function (f) { w.g["g" + f.gi] = String(f.sum + 1); });
  },
  introArt: function (g, x, y, w, h) { txt(g, MN + "(a + b)", x + w / 2, y + h / 2 + 20, { size: "display", anchor: "middle", fill: C.brand }); },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId();
    if (id === "act") drawAct(g, bw, bh, r, w); else if (id === "gather") drawGather(g, bw, bh, r, w); else drawPick(g, bw, bh, r, w);
  },
  geo: function () { var w = S.w; return { cards: w.cards.length, opened: w.opened, sel: w.sel }; },
  pillKeys: {
    sayAct: 0, sayGather: 0, sayPick: 0, mNoNum: 0, mDone: 0, rActM: 0, rActP: 0, rActN: 0, rGather: { e: "−3a + 15b − 32" }, rPick: { v: "−30" }, mMinus: 0, mPlus: 0, mNum: 0, mGather: 0, mPickX: 0,
    pwFlip: { v: "−30" }, pwPlus: { v: "−30" }, pwMult: { v: "−30" }, ansAct: 0, ansGather: 0, ansPick: 0,
    hAct1: 0, hActM: 0, hActP: 0, hActN: 0, hBtnFlip: 0, hBtnOpen: 0, hBtnMult: { n: 4 }, hGa1: 0, hGa2: 0, hGa3: { s: "−18 − 14" }, hPk1: 0, hPk2: 0, hPk3: { v: "−30" }
  }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "minus_bracket_sign_flipper" });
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
