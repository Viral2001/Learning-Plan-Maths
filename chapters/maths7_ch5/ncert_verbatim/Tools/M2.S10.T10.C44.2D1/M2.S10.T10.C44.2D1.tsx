// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class7_ch5_viral_newtools/class7_ch5_dot_paper_line_studio.html ("Dot Paper Line Studio", M2.S10.T10.C44.2D1; the HTML's own id was class7_ch5_dot_paper_line_studio).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S10.T10.C44.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Dot Paper Line Studio board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Dot Paper Line Studio"></svg>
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
/* Dot Paper Line Studio · M2.S10.T10.C44.2D1 · CBSE Class 7 NCERT Ganita Prakash ch 5 Parallel and Intersecting Lines.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRlIpAABXRUJQVlA4IEYpAADwLwGdASrQAuABPnk8mUokoyIhofJKWJAPCWVu/kAIx6McuDTf/N/wuzffM5gbnbyb/cveR3eRpPY/6Iyk+rfzFP1L6cfmF81r1Hf6H1E/9j1MfoAebn6tX9l/4eUMeff+N/ivYjUi2uHP3/ucU/AO9i+oe/0119AvzP5uFAr70/9eqz008P47j4PdQwUtvKZlgNAg2o9kRERERERERERERERERERERERF1iIiIiIiIiIut1iIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiIiKbMzN4H5VVVVVVVVVVVVVLQtu1ogbbJ1zMzMzMzMzMzMzMzMzMzMzMzMzMzMzMzJjrMzMzMzMzMzMzMzFTClKibwFsD5t9ACAmMMI/PwHbnB4AbVOqHfAbBbnMMCHVwevEmoCIQsPlXEShI4Ph3x6ysrG47FePScKVSb/NsrEvI/3Ye3eMdWbOmlK61HsiIiIiIiIh/Tn8rGoAj9CGLDMTDeA1brfvGXep39QOF3cFt8o09d/vhrpciKbKe5BhrIG2ydczMzMx1UE+f1ZmRFto5MR1va61RnSeFEL2h5mxbt+EZbdyCS3zhzEIQ02tH0gFSzXBqFbnNro2MDG/E2lpXWo5nGakzsPQ4CN47stImWgEPVgJcgM7Vqq4QydIxuaNZLI3cKfYZoDfjhJmLDZmZmZmZmZmZmJb6xDkymOLOCfWq1cboWETuFihY6O5N2rHHOwsBBTt3m0Dz4+rfBSQjDTVm1bo0/QB00yZ6OaDBT0lQI2ZmZmZmZmZmZmZT9OwDfTvGr3zuKdrXVfg6pSxCZU+lJoUc2DIpRnG3TKPrngni2Xe0OnLQfRjyKd+jD8GcFwdXoNVlj8tRsSrmc7OOrKmN55I58tGw+DJ6c30Ade9KoVgAy6DdMCF4ljqzsfjQfkREREREREREREPXDCFqmYu/l1pFo+A3BW9b5rATlgzP77sbXZKkHB0iPZde55zUHbmYxeAbME1o2t2xsnrcFkteutv76avBJwl9RgulhUMgXv1I/p4RUoB4NTOS4GxJVtXq47GFeTgwY7RA3QLkIiIiIiIiIiIiIfIibPm+LTHwG0ufFPFzUMb4+TAS7UNdh8N0CNhn2j5LR1Ch4y8dZnuA0cg6q7TkQyddOxJWfJ3BmjfMxyeNHHYwsRaW7R5i+y5ml21f5Kmkvi8RluHGUUeyIiIiIiIiIe+73Ez3AjqN3ZFZLmdA7hYHdDVDyBho0QfjtoniqJOniXGgW084qjmTteOWzgWe80ju5DfugCevaSzrWDB2bfTzdvWomLBVYAF4bjgJUrzCHqOW12XURsnmlICW/yi73zcjbKgR3ej8X0PV9lseudy6y1VtQbMzMzMzMzMzE/r3K9dS2Jn3zp+qDWTS2IutLKGk+cCoRHWmwe8ajfq1fYAEVbTabkuSrWz8bkfOhnUuUCfqC9OmStblVPdiTRIqCD2sU9Jj11sgYVcHkQP38UnRXjbRfoNmZmZmZmZmZiczVFosWu8144cdQurAaw1nd5laIhuzylyaEeW33ULAYvb6zCNA1DXAhZCh/ltYEkYzFav7E+RF3bVVE491oKddq8QVZ0dgtv4cw0dcoWjfNPony5Js1N/9sCTl1jkVM3m9zy/g2iLWiuBsXNqPZEREREREPXjTKpsNrwSWfzp05U5wg5QQOus5mFDUHqzY7A7nVV7/dCWhG0z/3+ay1sGR0gcsbe5C6HMTUHgWLCT7Ft3pLlOLLDe6cH+kSNh0MPXaGiviRpsom5maqXt9uPSLRNmkj6UgX86partl3d3d3d3d3d3b0lXK2m7l6Rb5VX8s1G/DqK9WS++YFFXF0EvFgeQBWCUcYnef2t+lBi7Ai31bkInayGzwUCb1TsrDWI/u6/JJaz1vN7b+jXDFK1C4LuCcQHQrMBJDQIA/KqqqqqqqqqiyrglVvqs+5dxO9VEeVMZn0zAMo+/QypUwclE7aliSKtGZKeIeiwcmUPhCrr2uVkFU4W0Yp8enkqbIhKLJBkhnGUDI+lSJCjwWMMW2sRkjP9vkoIqzymQ8a25AFJfrimNAx/HVPqpZ1fHNx4j8MLbu7u7u7u7u7u7E68OydC8XJQAr/jLlMwtG++0xMnJ06lyayhyFQuwE7r+znqQH2FqpxYSz+jmAld7W8Vz0rpCHdjO6NpFBo/E0IijEb5RkpWWWIv3Xj0ttk65mZmZmZmZmP5QrYEAu18BjDK+ij/kNUi7YM5revHK1XyjXx+u+ZTgeYhoB2oIY9gGaec03ixYafCuk78kO9srmFBU4gZvN4RaF+RR+an7tkKGRjoyHF02KUiNsz68kz5c1MvSzd2uhL/uryQ/n5UD8qqqqqqqqqqoi3vGibdedoMja74QNmoYnZ5oz2//c//6z2TBtOaWGPtqpmL9ww6y4UdE08Al2Et4UHDJQ+D/YzzUJmYZt/NvxCAlw9fN2sbl+y9KwB5DSR77y6wTTAD8KYUTiwE3q3BiKvVWsiV5GwSQlU9mZmZmZmZmZmZilr0FxyyZZIIWUVVAgjvwvrT9pAR7eTVu8wHVDcQY5LM4N60f68X5/nBh0csTHjAf4o3jzOBiPJ1WJlfWOsfIMBx+VVVVVVVVVVVRZVv/+gR2Mfi5TMuQ55fkDjDVCenRrNT9tpjKAs8luv3qKHCeAy9YYjg6iuBFpt/D0oKhcoiBV7cYyUuQbphhxW+ir26UdUEO0JBGfsjwPw9OqwCyHBDIUlceTP4DtWfcB+2kwmr3mfuydczMzMzMzMzMcul2vW/YSb50Q0bA/nUlPGpskfL6C5E1xnoE2OfCPKkiza0XqojbzGcEwNxb1nvRsUDWywHkA71GTI2ZmZmZmZmZmZmLM7Zhht5F1xOaquPJIKwe1B+JPdQc0PCQ2CYf8FAQi6LcImtMDTq45+3U+Yr+MRgPNGJElKME9DWwMyEqcwAjtTxVJ7F7JK2ovEkulADkPBpT2XCqezMzMzMzMzMzeA7PAtXQ4G0WLscVax+pdg56eFhcKrBLezKZSPGaGGp+pwtBMap4DkRsOlcJjK07rGgDgxE74uK66UI9NDH4P7uuHQPyqqqqqydUaGMSOQ1XCYMLixTB2AhzH1kum2QtCTyRRJxSVwtrNp8JOclmhrMwYI8PN7U6CeSkRERERERERERERFotXg6h3ApXpjGhL351ERERERERERERERFNmZkBXDoH5VVVUqYc/u7u7u7u7u7u7u7u7u7u7u7u7u7u1MstmZmZmUAAP7wftPOe1ff3f8AG+IbBgAKuoAAAAAAAAAFTdFYAAhJAABBXbAAAgOHavPwAAAALDVaBZ52FighRWtpFqC2+jiHM2ZpnVyjbSZfyzWdbdl9eW36MkACijptwa1dgEpo0hUWHU22t02a1rWzdYAPBVemqynSVUGHMZvH5Ac7C8pl+W8I/kZNhuCm8b0J1o3L+CIGh+QPACyyGdSJzRQIPeRiSfco6JdFZ8KWJK0tV4xDxpE+GC8RFDzbtE2sS7kZN2eUAUWj/Og23iQcsKz/+VcwtMzWqxb5rtbpckFmrjUT5GCSwMuL+SW+8OQnvpKbtYwva1ZgN4MNWiv2Yxwsu5A3+jXt86Q1+1aMRw5w6yKnijm7yiGwhdiRMk3C5pg+SYGoSPsOPIAQIkSUZfoaycYW5ZVheMNx/GI+VY1pdk1E3WyOonMIZBmgABH49Xm2jXstbe/XAUJYwGeOMn1kTQB7yzswCs44yngxFY7HkRLGc7DEr7qAJAH687ZrDO4Pd2uI9mpQMPlzKhLvnJBAAAAAioeCze+zg0tZU+xWdem2tFoRATlYodMYthZoDEygloZum5YExMJ1DSRBjCj+3brXm1Ef1WdDbIBWszuRIkCNFgiATEojlP1rr/DWP34Ez39lf7G6pR7/tJy68/S4kWBE/8LTJ2+xsMbwSMZSkHZ+s0HgsvgJHnud7drvMEWCvfC2XMpj95Ff7wpbv87YbasV5GgjG29/33g3flMwIvfqdrkixy5wNM2hxnhdQ3ba2UkjYyZ47ZqdxMzXtudQh2p5MLQ+RpB1P82n/PpCTG7e7ZV82ijRhiyXtn5WsYY6DDu9ImSV3Mlpl4KVuHcVqJKMmF2LcsHO5nVHOzgS6jTxWCZkWR7mpuYOQnflPSZ2Q0Y54bdpwr2SZVcUnA/IZk2xf8VxZQBf2mH6qZJIpp4ytCAdm3lyfXrk9TmI1fMH3xB+jMaHsawlIysKv54xRkuhTTYtwB8TzJqenWbVOZrdJ2vifWEVQOKt4zVR/ClBQMS5wvwcIgNHbgE+jHHAuCPdyyITaySg7OuLYVqZbYtyT/f4nFhtyy0vPn9OxS0voUCahmAbJ4nF5yhUya9Flu5G/BLAAAZYWobgLmi9vh2DCTCasVcfhizbiD1R7Q08YnaHhHBPMvo2ajcSMDp3WEFBy4lhR3UIAaKeQO8yUOoxZf19RzxwRRHUZovmbLutlj/CWtGnqBao6iKzm94TClQ8Q5vKaEA7AMo/DuTeuSx1m/kNr4j3lO4YzWc1EWMgpR4wwL+8hNI4A9yNMxBnDQdvI7AiWjYqjV9GBnq61ML/Bayi9ezOY9lOZu48KGOjkpBdobl7Y7KH04djOaLB/jRacuZts86tk/5TjsywdK1cWDBzqMpDrXZmO22UrePVaxGdl/2ASdr4TYzWaqoQsunzbPgABDDzlCE2wpSgOrsUfCNphyYNxfmyOXkqj9zMpMkp1yjdvIl/nBGf8gsohP/jsdlAhLHKTOswdixUDOrf+hnE6iJ2jEfsomYegs1FbLYHl5tOcn/X43B1KRMQAB7O34Q8OYVALfYVs5el0HSGkBmxugW5W3KE+I1H2Rr3FUPtFUbKXVZ9cXPqM0IiEy77KUQ9/qfO9DOGwTxjmWeISQQNGDKaW/f5BfOaS0k2cIFW39/es2H+HTeQRusY+XSOoFQ48JKBYEImc6+jlmhmkqTDpJVSJBpqDB3xaV+ecRx3NPA/MjGRm84vhY0hOHzTUint0N8qoMCKs3ctbt87Fy4hq2+q3UOoPmwbNKMOs1+o4uQw9rOtnuKMJdRIo+ZpSFjph4Oh0mJuo7JrZps3+HBYrXzg8zuDN4q/ji/jd5B30sdw48G0i3S+qdVUBVRb0DVMdK8mZI6lK2cVaOiNUAAU1EV+N6qwTxUliH2OWXZFwbdf9G+D2NgHt9AWdfM19z4WxUdhdfndPaR+PZY8RVM0uCQmiC2d+xAtBoTN4xkSvGRJYYv4jrl3pdtYmHS6BuUGT1r+02CwV7gG13mp8RwFSgUPVqr/KbNr6QqLbI5bjwpP+hopi44evRSfornHt7RLiphCjgda8auqh3a7rfbL5lT00frh+SlGFnjbtYA+1LyZ3k0MdovHQ+DfIF2ebf+UFr+NXWpTBPux87Q+jG+aeas4jTUlNs4ypKRnHNlcmZyyO0z+c5TOM2djPUTA0DNebnxXq12Ce0/4pGXeoQrd5jmDlEkSb9wVExJOL2qbjs7ZOO8nt8fvPT0ynTkoIbZaZMDsJtOqUkiohXDVXsN/GLtqk77YSMkUnQ4mnF0VXe/1QGxLYYgnRW8cMoQj3EGpfhuCrCwjk2vjM/61YLXlpspK3pJuwtP5S0rLXJ9bWhRAtomimojF6PUnFM2odc2zPzuyTM3AmowpCZfKRoRpIQ9VENaWqR0qIJSP9qgnCUdqg6YaG7q7dbdf/o9d/8LoQg3R21fksS9+dUAANKCjmpsJFHFWiFqh+7kmIYTmP/B7ZS9RVrWyi4R3H1P1phazt8U0bXAmNCfuNMHErCzEFUWSIf4cwEKZFZnwssYX4zdqXhAxZpFRFl1JIcu9QWyb3PK9WyiCx32WZAvVMI8F6Vt8B/nP5QgIgeQNE2ztmvu6UGIYiQ7v8Bgp5ywpLyUVWkj7ySHmGkG8BGHyeOVRMmsXT+T0iIPeXcxfI2QwiFuSSf6Td3+X6VCzhvBZqGfNKeDH7z910robBM1IZM5kFSkOHPg/yxAMSlse3MAbByWKgA8o9xwtIPELA6jcKNymJuGGfPNqg8Oa2W6rQ3c4I1Kqk3jif/oF9JyPtBFlY82opu60lTLBgmexdY3SNnvQo7EsDkidw88xghw2vMNwVr1AAHm26eBwOX/Hptkydpz3W4QADGoruMrkkwkYjijB6CKGEgawqS7cEFi7YpBjkICrj+V+KfjiJX7ePtb5LDPkJbS3gRkJab2MDe8SXN0ceC4DRoru641zucQafWktV/C8kW/rlfawq9sN4Dx0Fh9ys3hetLsY6nG8Xy/sKjWeQ07R4J5fwM5ZIk7BHpvbXaL893kzoiGDVNUOJBrtn5FG+oAJAbuIjHrSVSup0gEiMJ5NQ4dIcye0VmpiOcc9G4AtMrEBTjkDd/eREenqK1XOJEhKpG5NprIcsZA0m4SxlpqO9zGuEhXlw2EQ0Id8xzFWVrw82jKRaomSg/B+5Y+Y/0bSz567EWV11hcD1Opno6Pe2s9A9+kztFcT6edpU3NvB5P+OhC7OysGZyR0h0p9m5//edpoyJM1E+O+8Fx/1yU3ZkjI83b1E9U2Xk1m2OtplJEXMQhPVMSTt3PaSRXSpzRO1SZWriMDXdreSNaxQh5zlRIBvljHT4ceV4xR9SVgeAXoO5rCkpKPlBBa/lYdW1sTTOb9AviY4ET05G6VS4yHS+MxYsovuAtESElZiHvmBFZbmzBaEY4os4Qo3iOsHNIhFRJRGElFoP7NnoupS4YXShkenJxOlX/bB6ACGOSGjAMdszQlwwK2qjLYvA0wQ9FxKL76QOqhJZO2vXOSNiOTFut9ZJSNYc5ow9ObuXwP/Ed6m1l5B03PO0BnwJrqZFTlp+9ihUXH0xSGq3LnDV/2hWLssjlld7kReSsJ4JJ3TiWmxl+/wyZlnsVNUgSzFwDOxc3AWuT7yYwjatgZtgj+QAADGScoJ/44FuZlp5LB4mkj2Ql9PNgDISPEgRUKsJLqfOKaWZRx2x7TpJcJ3OpciHm/lrY6U4pyotRAZ03BFUXosotSgGzKHwVoZkfgBfOoHjcP1eAlcN4cFzy+4yStTLe0iwB2e83aaK7ES34VcNteU2QZI5+QpGuuue3tsImK+Q15yvSJTLqhZFWmNA4Ktnb4nEsfARFIy+Ti1oEYhPpVsZ7R54GS0TPn3z0BmAXrZznX0tpsjwIIzaFHgdX/cqEXwgfln34t2Z1r0J23rkU2LnuQYDrnDkClThE6FA9+V5Yh7z25ItGijTNfC5QCh2sIUITztVHlsXvztXvSIHB5QdSrdbGP/3pqeMPgu+Kbvb6L3RIxY5WtI2+1PgaKzosGfjCAwnKWUHEZme7wyewiJl3aZCLcDkX3uwYB4YmYv6gg5Aqs4LsqWK7wLTtErgpE5stmlCQjmk3MZl8rq2U3FelviC0ROztGJLoJ0loSAo4m2405JjaGx4L8rqdnfWOhCTNWdxM+2C761Eggl5BmT5EXOFa4SSb5ly5QNo3CvaN35iYLGFg5UXPxmzb2HJA8QAW1SXrLU9IBmBDJM+tpt+061RRkGkG4xH+ValAX1jK8r0bmbNtSRZdDfVcdUEI+JRPgj9EAHMvv3L6XOj3jtvue1KikYe7FwxoRhPGZ+kE3rz8xlwAwT9t8F0Vi77rq0aohQZdRkF6GVWSgF5wPud+hCKjarRKCbSS/n6AGKtuHkL0EClo5W4qPk8DpG6GJ6C58LWd06MtGGDldKg9S+0PkxBsEXUa2ECHojAI0VbK5kcKh22S0ErvuDB026Pbu2p7G2EcSHClV8MIwXo3q6/06eNf39zknC6E35LE5/9wTVC8yf3lQunKotYSe4pMsLQoIsO7NgXzc9OkNR3hvz8hVq60PrH9/5tMeVARL0zGS71q1eZ7tO3Pp96gmR9LUvlROiFlVzEUkrTtDgCc0tqHrN50IQDPTOUXVY89whKETm5ZpK0pM/G6agJysF7ms8tA/YAcAje/l2pNkKBjWStpP70w3vH5IM9r18frnpSDIgWGWgUrjVDFPrAIYyI+KEzq8qRr64/CWm/Pho8UorbbO9HM8WqAce/Mu/sHKtqOwhk3mpCYE4qSy6XjJIZTPn7Sgq1yTiVE+xMXBK93J5ldZnrmelRTz0COt5SIct18JQ++FNsvMHyqsAPCMf4ODWaFOe/PB5tP2kbyoHEaHNfRAAAEzfqmNzWRZU3zFRWtqYwIB6EGulAEZwdk5l2Sjocfp8arrTsNuO9guchwkHQz6PB/x0ad9ULlQAGo7xCUibph91puuXxmmEiBQ1flY0kXCuRdy2aJrmv0S49PF/KZRAFhTwJQfl/buPbGyH+Z9RpwyS1k0TClSoWZrvxVQ28vO/39I5VqqtU+sfkaZpgYwarzUckLptEBttLUzhn7mJWjfRA8PRLuLSXYCFcGkj0pJViQCZHU4oNVcH0M3fA3xFD3/rx+rm1wneyoJkMJOil/z4t5EvYCYCRf+BAMQnFKUpNS48T+vRyeMFCtU8VUuXNWPJmoD6HRjUaS06jSQEhyuTcKNWYQI0rjHxMwjjUOUjjEGkEaLfF4rIzH3GwCFH/Wer4pkP7dRVOp8hWr5tOfTwLmpuRgX/DBk8weWAg+E61uHOtJ/RWMGS3c2u3Pimiz5G7jj2A7lHS6ZeFKGBnS2iX0WLSl+YXMdwXRR4iBZtdfF3ZltgPpsk5jcXv0ZBgwwUGk0GEaR0VSTk6tWAxSVwpiJ12AB0a8iyKkgf0pkSEhzTgf8xhN6mSBdatgilD003x0LkqhwhJZ56/5VA8r5whYmppLbeBoYVa7/q/DqB84v4a88SIrK3A9MYllYhTdY1AA/8vqMwzMvB6CP8k79oXVM2aJCyuNbNzpidriUVOWcAXQYuh6MOvphDEZSkjKwvcAAWgBFrXM2KwiUnB/JqpoBUTmSkbjXHUBcq5X8MbhVkP2lT2gC/odmLRyKhZpHHyNrtT+kNLqIhYk1p21ZTxkeehCWQhA6qUyjUS7P6vZWz1HGHM56PTYhEnMhfXAxDFkKlqMkv7sgxbXsJ/ZgQwaMB3bSnM3cepNJCw6zm07ZCTZund1iRDQ8vdCwPu0kFlwOKofjY1ty5VIuxIxBtSQRb5pSo1Z3oMM/PPjddU5xfXQr6DAktZEXi8N4arxum3ZapT/0IkCn+ATgZW9BAgAZWooew7b5HYMn+ch+OLmS8iK90TY8imqvaP0JIMMm5xt1vkXfXjtpkmr6BVST95LRVWazTxWD9vrb9puQo2Rbu9zlu6pv8i5PLTzeWv/YOhSBU+IlXu1kF7qT11lnF52FySxjdE4WQV5poNxODmxwt9cp7X0XlBCSFYls0N8LkjmO1+DPDDtsxBIkgdAyJ6Be7/bTrlPXX4SvsxNbNZZYrNYONWagb9TzmvMCJsOqAqwNadPhwuzWnUd8T1C/OV6IzQgCZgFmgUAAD2G09zt06mvcD08ZFrDAygO8WaWr3dg0rgIqldTqwxkSBruVAx2E99DvE0/dK2PFle5rOffL9409S13w6uC1zTqlONRMWYeIIHY0+7PyMGTGx0RWavDF5z5DAvAj6ptHQx3LIqNquzCgTEv5Y56bp61rD60mKKFuZvT24rYWNQC+QwKjBSx7KAqO+QCXLuU1pnxNALbq3FgVV2y4F3UB71Ca1qqxt5IjL4JbFxDdoMylnKOKG2Hi+0QslWl/XICah3dhr879lktOfKYQKPA0JQm/sCuXJdB31ir4Sb7j01NpLHQo/ap/yt4kt7nFILfsJsV/fTJPiOvWUsT/pNCblUuUT0DnjFFCtkfhtHemgLgkGJ9Qc/1iMyxIatWpLAqxCvo1w2GNl3vbZUyTlPWrCf/Cume0QdK1p6bU3ydIdFjmRk+G3sJjP+CM6CAl1JFACeKMbXfLowcpk0P3ofjMWI66k0rj4S4ZumuYjAtcPvESFDbDv6A05xQd4sEyx+ZBHUr2P+wjGT8kfLztu6yLV2EwqOHJ7eCtTmzVE+ojV+Ly5LJ8PzEADx8FLdaBYOglFoh5hRSkB5rs79XnaUhFvuUbHs5FHEObUTY/CoKGZYDehTAE/IlKDWuz5Xnt7POwov00ZaHxpCAZAXcgWi77CkeRSsIL5XPO4ap314/d4dp+FBCK4aTUfFs2NwoJ9l6IgASK+WtWuHRwwJCsAl9EmyCVeUsRtBIAAAEttlwquThrGfeTLtaUgd5sRSPCjBznkxmNPDH6Bnb/9DSEGWGcJsU0syjjqvGxSxSPrUIA59A8hapPEZ3sSJBgZ0YazZhX06AYUKE+S5C+gpj+fdEoQGZZel4h4qps86HVqijM5YOKipaY3111Sou7dUM5YgdwRSbpcV3J/mErRBFQUmRZeWVEFM2GNK7Pvo8hokt8/VROYCuVLpQgUUOi4U8jfM8RzvazKP0ErDbRjlalv8vi299E/zi04DxMA2uVNFmC+dTsBf92W+nXAWPLmUeyEKVqvxR7Bn72f2J/H8cX7NmczraThtAf2xBH4is5jhdHVBqqEsct/luJ/s3juP38MuFSsSWTKqGWlLyoq+bByedORLrVusAbmDUQ/NIZKGu/okR84cYS8lOTIXsLLLBbZ5QcjLf9/SahuoNcN9SxWb/1rGweW8ycvHFrMKQ2XgZuN7Vy/jrBIgM5rwP6AjXVKSbB4zd68Gmh4htIymzD9MNneDNh3qgmO8D8q1iMmDQJW6rHVysLvYhZuYwiUtA+aIINf4MS0GlJEZL5lGsAgABrAkSYzenVg/+Rb7ch5aFWB2AnnFhshsBsMLQt8E4fkiwRQ4yXlexDNWFMHwAHu+QiEppZVdViSbJDecGQcGkxS4xc2rCKU8Cb+XiEPEv7gTbCHRgotjL86/v3EHnKu0oJjJo9CVeyYHItSvfN4DnEf27vK7qWRzAHijWWblbIJle9QcWYt4gSB/QoyUu9Hz3MaZbE8l+V3gtr+cjTPK6FnmoDBPvgI7gDYBDTEQTATpVkHTCLyutBCOvMWLtYq+N1UfFrBZFS5VLo6fT69TMw/U5fh7ffC0wYAod1kDo/JmoNeDCYPZI2xWf0fOPiOkDYjkyHdS0N3xY+3E/3NMRWy8JJ1ECSHekvMoVMCmu+83YGqFuHux0/D5Wrlkc+iCfAhK0t5ObKA3pK2TqGCM7j92MPf85dUjomJ+jQb5lLZwZ8dWCvgiJ47twgnBc0yQMtQ46C+WePW0sMVKVF143xkjTDFAVMcGbvr+hr5i5w2c2n0hW2wS5y6GvB2LFht61M8OaY6QzPk+XtOJMBiNumwbvj8+VJN0jzA7rZ3p1/1vro0vGm90ysRrOVH/7Sbw7MR7cK7q+MsxT/6GXaJ7UQA4Y5rtYWz8/Dbwtsqgluy1qILCP3llnnbAdTQsnsylSI91Zlb0oO9dTl118lATn+AAGfgpHeIKJwhIxbSDF8WXBITuzenxxTkiBxyWUphZjmSr2lY6tr741R0nP7Nr28qS+Q2yj/eikwx0pH1dKxtpvlV26XVLEmjHgZL2uUnKKsHUxs7Ioi7o5/ef4q07rNNiTkL8ADB6N0wqNVyJUiCXJvhXskqnp/2OuvdSG4ah59Z7E9LAUwbpraeoTRQjw4t9ya3VHGFhUDcEkza5pk3rrWFlB+lXunhWHZuUaf7v+AyAAqKDTrqjZdiJn3OttM9n3V7NYf12I9M1NX/XSWpCx08lash+jF+mft6p3Un9Lm+ieX9LbnUmRFsPm81/294262FOU9lZvPSYKGVgsY02t5J8BwuKtMMDmhnVHRvSiVAAjRik9Nzr2aluTmQJ0UyUEBYLeOptBP3qdeUJGoRV/SDwiBwn/jD9GQvp7CT3PN4C4YFvOzWEUCZjtbNy/9lHDdU9py5W3PppCikvcT61tQp7G4JE6dS4DIs1J0h7recWQI/vPxCajhYQnHiJF2Lqv3ncw0rcQ8Ho6KRdo5KfU6T2vNNmL3+FR0AvUqMNLfRTarUmGFB1J24nb9Pwns88MyHAxgVFVsIak3WQIiP64YeKWn7LGp1wKgAAr7eMh8BWP+CZE4oeCfe46NUDtc3T48jzvY+ooLXI3OCROPWTO4N4wP6fr2Aw+ekxd6JfEPnIPcvvdxwBS5Wx4Z+E+bZabpdYwXhyvGdTA92tOJv98KkscDdjlIWZrwdSa0umEEmBfWKB591o7T3sIPnqbDlzOVcyRXYY1uAUzbmwPY9NRMm3WkXKHly3kdXGm5gCRSuJQ7jYajVZ1JgR9393PzLjeCZ5+dwB4G5Q8tUAASqgsvG7dOpr8EIqHJgsPOm6BRUBJpjhnHKpzB5tDSzBGeZgUuzHgd1R+r2jE5zp+Z0ChAJDLl/+acBATtCncucpz8UCjRFT1WpMxEDwv4Od9vDG3f2Jv12/2fs44L9PAmiyTWW+GInaC7XiRQTgeNESyWM8Er3bQGBDenLMsGqg0V9aWL0H1iKR5l2YpZszy/LoTHAKUhp+RP0XDg1CES7E51g+Tl22k0fn4aZqoM7fnOv2ATsBHhgrk+/FlXNn98Mv4cxAbHeXe5QnMc/L+RnBMVSPxJPeJj9xS8hoSQRT4JrCzPs/QgvhL4SIIefuS6MIIhTqh2CkK7exTBSW6rhjLTQCYQ4zbdqhwRmwlm0Zci2PNESkq56iM/kGKmDRTNP1FXPQvyq9CWLicN4KDBtMD2ZEBJZ5/mzmAkNtzMO4F7ec/lLxKNpmtc5Z2kE0Y0aM5f9MxbRYegww7VB5JwV13DZlKaa+gqngkyEZik7+v9WXXhS+EiwmwtH7CDlbL3Nk304XC19ALzlRrZKw28vfn4mYpOpATEpbUdQZUd5Okzf8nbA6kl8AY6+N+i4UAxk2qPTQv3NvRkIw+JLChEZll1+SGrU0T5ZbLAZ43amAAAvPodQ34n2XpnFQ3qJqsz9/lX5ini2kpKLJkzlyi1YqYRrvzus9TXYORJBNOyK2oQiLO6PJ4WbE5dluIZcb+Y7C6NJggqrhzb0TWYmSRqo3hMYAeaSn/RdO/KL38wNz6gTAHX8/JsXnPK7yPZIguHIjlTfQJhyryQJ27jrOaRKPzbuK306czKez1yPRx0I7yev5d+5EX9+L8wXKhBGdK7n02rEI4iBGgFTAX1wsmkBeUHFw2cjDuOI+ntsOmrEDjm7kIvLXMhRKUMJBORWj4b/f0arkoRaibjdZ2zWg4AAIsqXW9ZJMxH+/UYMF/UUFDI5/7vB4a+yachSaJ7BIkxQceKmEzK45nanAqLu/dCb33XVKTk8NfxQixoLVlexYHgbudej3baOYmeFYWWo5wM6uwFD0hAU8oaRt5b8xHS9bdGaihHXve/wDSAJK/DzqRhFYUT0cE7hpRw/3wBs8/E9sZ3bidn/SWhZY0BJid283MWsHZQtkW9X+srAiqCZ19/zuPuW+zn5pcpQ+Z7TKXFfVAxlxYP0NNN0ET/xEQoCd//pkM9yG24pI/CrTf26XZAwkNYD//rkpOysRAaNxfuwmziN8PyjdYT9ctuLoFlFiPCGoITYkWAu6zzhq3rajQBVh+dIEKE23ADLImyIChYxkfKlgAqbcJ4+cBoyksIAHR2OrGxDaOVsRfGv6co81GDY1hq/n+7jmsg2VSGd9BU6cvWzI8Jv4afBw0tWMRhW+4PSZRp9NpnIypgHmkkWmnV+iV3EmN4koUQeldTRkahwL+XHn/4n3cg32KtEN1De4Cxk8hHOfFURVDRSnaQCgZPxLotWkaEAPyvWYmYLK86kfwh+1xVEEfPsCVBg/s+e0NqCQI5oqnh86MjCazwE/63osAfQULWMZPmdfF3Aipq9qCjdUZzH4dKzM9e6bZseWbmsNpmX/665tma/IjP0wvIVi1UJfm0J4ZeEpoMwBTqU1zuRtdzEnGXepAADvZEZFiygQI6LrfYRc7mfb80CVPQrGX8PWyMmGSMMyHNBIKNI2as9udoa5lwmv8G52bjUCi3VyC0Th/req5csYfhuDlkoJi4vSj2jjufoYM2aer1vuJJ5DU4BCQYFLrXcToqulUkawHgm0gdAmyI1/sPN4ybdYqFvhTQE5zha11oxG58wEC19IAABWyZdU4ADFOAAC9SW7OcQCefl1Ez0gAB1/AAAAAAAAA="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S10.T10.C44.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "c7ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Dot Paper Line Studio
// KEY: dot_paper_line_studio
// PICS: hero_dotpaper

/* NCERT Ganita Prakash Grade 7 ch 5, "Folding and Dot Paper" (practice: parallel and perpendicular on dot paper).
   Learning object: a line on dot paper is its STEPS (across, up). Equal steps = parallel; swap the steps and change one sign = perpendicular.
   The child joins two dots, reads the steps, drags an end dot and watches the steps and the marks come and go. */
Object.assign(STR, {
  title: ["Dot Paper Line Studio", "डॉट पेपर रेखा स्टूडियो", "ડોટ પેપર લાઇન સ્ટુડિયો"],
  blurb: ["Join dots. Read the steps. Draw parallel and perpendicular.", "बिंदु जोड़ो। कदम पढ़ो। समानांतर और लंबवत खींचो।", "બિંદુ જોડો. પગલાં વાંચો. સમાંતર અને લંબ દોરો."],
  finishTitle: ["Lines drawn from their steps", "कदमों से बनाई गई रेखाएँ", "પગલાંથી દોરેલી રેખાઓ"],
  sAcross: ["across", "दाएँ", "જમણે"], sUp: ["up", "ऊपर", "ઉપર"], sDown: ["down", "नीचे", "નીચે"],
  gvn: ["Given", "दिया हुआ", "આપેલ"], yrs: ["Yours", "तुम्हारा", "તમારું"], clr: ["Clear", "मिटाओ", "ભૂંસો"],
  readA: ["Read A", "A पढ़ो", "A વાંચો"], readB: ["Read B", "B पढ़ो", "B વાંચો"],
  vPar: ["Parallel", "समानांतर", "સમાંતર"], vPerp: ["Perpendicular", "लंबवत", "લંબ"], vNone: ["Neither", "कोई नहीं", "એકેય નહીં"],
  oYes: ["Yes", "हाँ", "હા"], oNo: ["No", "नहीं", "ના"], oDots: ["{n} dots", "{n} बिंदु", "{n} બિંદુ"],
  kDiag: ["diagonal", "तिरछे", "ત્રાંસા"], kSteep: ["steep", "खड़े", "ઊભા"], kShallow: ["shallow", "चपटे", "આડા"],
  tPerp: ["Draw a line perpendicular to the given segment.", "दिए गए खंड पर लंब रेखा खींचो।", "આપેલા ખંડને લંબ રેખા દોરો."],
  tPar: ["Draw a line parallel to the given segment.", "दिए गए खंड के समानांतर रेखा खींचो।", "આપેલા ખંડને સમાંતર રેખા દોરો."],
  tPar3: ["Draw a parallel to the {a} by {b} {k} segment.", "{a} × {b} {k} खंड के समानांतर रेखा खींचो।", "{a} × {b} {k} ખંડને સમાંતર રેખા દોરો."],
  tRead: ["Read the steps of segments A and B.", "खंड A और B के कदम पढ़ो।", "ખંડ A અને B નાં પગલાં વાંચો."],
  tYN: ["Are the lines of A and B parallel?", "क्या A और B की रेखाएँ समानांतर हैं?", "શું A અને B ની રેખાઓ સમાંતર છે?"],
  tGrid: ["Perpendicular goes {n} steps across. Grid needs how many dots across?", "लंब {n} कदम दाएँ जाता है। ग्रिड में कितने बिंदु चौड़े चाहिए?", "લંબ {n} પગલાં જમણે જાય છે. ગ્રિડમાં કેટલા બિંદુ પહોળા જોઈએ?"],
  sJoin: ["Tap a dot, then a second dot.", "एक बिंदु दबाओ, फिर दूसरा।", "એક બિંદુ ટેપ કરો, પછી બીજું."],
  sRead: ["Press Read A, then Read B.", "A पढ़ो दबाओ, फिर B पढ़ो।", "A વાંચો દબાવો, પછી B વાંચો."],
  sPick: ["Look at the steps. Pick an answer.", "कदम देखो। उत्तर चुनो।", "પગલાં જુઓ. જવાબ પસંદ કરો."],
  mPend: ["Now tap the second dot.", "अब दूसरा बिंदु दबाओ।", "હવે બીજું બિંદુ ટેપ કરો."],
  mJoined: ["Joined! Drag an end dot to explore.", "जुड़ गया! सिरे का बिंदु खींचो।", "જોડાયું! છેડાનું બિંદુ ખેંચો."],
  mBoth: ["Both read. Press Check.", "दोनों पढ़ लिए। जाँचें दबाओ।", "બંને વાંચ્યા. તપાસો દબાવો."],
  mSame: ["That is on the same line. Move it.", "यह उसी रेखा पर है। इसे हटाओ।", "આ એ જ રેખા પર છે. તેને ખસેડો."],
  mStepsPar: ["Looks parallel? Compare the steps.", "समानांतर दिखता है? कदम मिलाओ।", "સમાંતર લાગે છે? પગલાં સરખાવો."],
  mStepsPerp: ["Looks square? Check the swapped steps.", "समकोण दिखता है? बदले कदम जाँचो।", "કાટખૂણા જેવું? બદલેલાં પગલાં તપાસો."],
  mGrid: ["Count the dots, not the steps.", "कदम नहीं, बिंदु गिनो।", "પગલાં નહીં, બિંદુ ગણો."],
  mYN: ["Compare how each segment leans.", "देखो हर खंड कैसे झुकता है।", "દરેક ખંડ કેવો નમે છે તે જુઓ."],
  rPerp: ["Perpendicular! Swapped steps, one sign.", "लंबवत! कदम बदले, एक चिह्न बदला।", "લંબ! પગલાં બદલ્યાં, એક ચિહ્ન બદલ્યું."],
  rPerpLen: ["Perpendicular! Length does not matter.", "लंबवत! लंबाई से फ़र्क नहीं पड़ता।", "લંબ! લંબાઈથી ફરક પડતો નથી."],
  rPar: ["Parallel! The steps repeat.", "समानांतर! कदम दोहराए गए।", "સમાંતર! પગલાં ફરી આવ્યાં."],
  rParLen: ["Parallel! Another length is fine.", "समानांतर! दूसरी लंबाई भी ठीक है।", "સમાંતર! બીજી લંબાઈ પણ ચાલે."],
  rRead: ["Both read. Now compare the steps.", "दोनों पढ़ लिए। अब कदम मिलाओ।", "બંને વાંચ્યા. હવે પગલાં સરખાવો."],
  rGrid: ["Right! {n} steps need {m} dots across.", "सही! {n} कदम के लिए {m} बिंदु चाहिए।", "સાચું! {n} પગલાં માટે {m} બિંદુ જોઈએ."],
  rYes: ["Yes! {p} × {q} = {s} × {t} = {e}.", "हाँ! {p} × {q} = {s} × {t} = {e}।", "હા! {p} × {q} = {s} × {t} = {e}."],
  rNo: ["No! They lean opposite ways.", "नहीं! वे उलटी ओर झुकती हैं।", "ના! તે ઊલટી બાજુ નમે છે."],
  rNoN: ["No! {p} × {q} is not {s} × {t}.", "नहीं! {p} × {q}, {s} × {t} के बराबर नहीं।", "ના! {p} × {q}, {s} × {t} જેટલું નથી."],
  aGrid: ["{n} steps have {m} dots, one more.", "{n} कदम में {m} बिंदु, एक ज़्यादा।", "{n} પગલાંમાં {m} બિંદુ, એક વધારે."],
  aDraw: ["Here is one that works.", "यह एक सही रेखा है।", "આ એક સાચી રેખા છે."],
  hOrient: ["What are the given steps across and up?", "दिए खंड के दाएँ-ऊपर के कदम क्या हैं?", "આપેલા ખંડનાં જમણે-ઉપરનાં પગલાં કયાં?"],
  hPerp2: ["Swap the steps and change one sign.", "कदम अदला-बदली करो, एक चिह्न बदलो।", "પગલાં અદલાબદલી કરો, એક ચિહ્ન બદલો."],
  hPar2: ["A parallel keeps the same steps.", "समानांतर के कदम वही रहते हैं।", "સમાંતરનાં પગલાં એ જ રહે છે."],
  hStartPar: ["Start at any other dot. Take those steps.", "किसी और बिंदु से शुरू करो। वही कदम लो।", "બીજા કોઈ બિંદુથી શરૂ કરો. એ જ પગલાં લો."],
  hStartPerp: ["Start at any dot. Take the new steps.", "किसी भी बिंदु से शुरू करो। नए कदम लो।", "કોઈ પણ બિંદુથી શરૂ કરો. નવાં પગલાં લો."],
  hRead1: ["Press Read A and Read B.", "A पढ़ो और B पढ़ो दबाओ।", "A વાંચો અને B વાંચો દબાવો."],
  hRead2: ["Each shows its steps across and up.", "हर एक दाएँ और ऊपर के कदम दिखाता है।", "દરેક જમણે અને ઉપરનાં પગલાં બતાવે છે."],
  hRead3: ["Then ask: do both lean the same way?", "फिर देखो: क्या दोनों एक ओर झुकते हैं?", "પછી જુઓ: શું બંને એક બાજુ નમે છે?"],
  hYN1: ["Compare the steps of A and B.", "A और B के कदम मिलाओ।", "A અને B નાં પગલાં સરખાવો."],
  hYN2: ["Do they lean the same way?", "क्या वे एक ही ओर झुकते हैं?", "શું તે એક જ બાજુ નમે છે?"],
  hYN3: ["Try A across × B up and A up × B across.", "A दाएँ × B ऊपर और A ऊपर × B दाएँ देखो।", "A જમણે × B ઉપર અને A ઉપર × B જમણે જુઓ."],
  hGrid1: ["How many steps across does it take?", "यह कितने कदम दाएँ जाता है?", "તે કેટલાં પગલાં જમણે જાય છે?"],
  hGrid2: ["Steps are the gaps between dots.", "कदम बिंदुओं के बीच के अंतर हैं।", "પગલાં બિંદુઓ વચ્ચેનાં અંતર છે."],
  hGrid3: ["{n} gaps need {m} dots.", "{n} अंतर के लिए {m} बिंदु चाहिए।", "{n} અંતર માટે {m} બિંદુ જોઈએ."],
  w1: ["Given steps: {s}.", "दिए कदम: {s}।", "આપેલાં પગલાં: {s}."],
  wSwap: ["Swap the steps: {s}.", "कदम बदलो: {s}।", "પગલાં બદલો: {s}."],
  wSign: ["Change one sign: {s}.", "एक चिह्न बदलो: {s}।", "એક ચિહ્ન બદલો: {s}."],
  wPar: ["A parallel keeps the steps: {s}.", "समानांतर के कदम वही: {s}।", "સમાંતરનાં પગલાં એ જ: {s}."],
  wAny: ["Start at any other dot.", "किसी और बिंदु से शुरू करो।", "બીજા કોઈ બિંદુથી શરૂ કરો."],
  wLen: ["Length does not matter.", "लंबाई से फ़र्क नहीं पड़ता।", "લંબાઈથી ફરક પડતો નથી."],
  wAB: ["A: {a}. B: {b}.", "A: {a}। B: {b}।", "A: {a}. B: {b}."],
  wCross: ["A across × B up = {p}. A up × B across = {q}.", "A दाएँ × B ऊपर = {p}। A ऊपर × B दाएँ = {q}।", "A જમણે × B ઉપર = {p}. A ઉપર × B જમણે = {q}."],
  wEq: ["Equal: parallel. Not equal: not parallel.", "बराबर: समानांतर। बराबर नहीं: समानांतर नहीं।", "સરખા: સમાંતર. સરખા નથી: સમાંતર નથી."],
  wGrid: ["{n} steps across means {m} dots across.", "{n} कदम दाएँ मतलब {m} बिंदु चौड़ा।", "{n} પગલાં જમણે એટલે {m} બિંદુ પહોળું."]
});

/* a cell is [column, row]; row 0 is the TOP row, so "up" = fewer rows. cols x rows = dots in the grid. */
var RR = [
  { kind: "perp", steps: ["draw"], cols: 7, rows: 5, gs: [{ a: [1, 2], b: [5, 2] }], sol: [{ a: [3, 0], b: [3, 4] }], bad: [{ a: [3, 0], b: [4, 4] }] },
  { kind: "perp", steps: ["draw"], cols: 8, rows: 6, gs: [{ a: [1, 4], b: [3, 2] }], sol: [{ a: [4, 1], b: [6, 3] }], bad: [{ a: [4, 1], b: [6, 4] }] },
  { kind: "par", steps: ["draw"], cols: 8, rows: 6, gs: [{ a: [2, 4], b: [3, 1] }], sol: [{ a: [5, 5], b: [6, 2] }], bad: [{ a: [5, 5], b: [6, 1] }] },
  { kind: "perp", steps: ["draw", "pick"], pick: "grid", cols: 5, rows: 6, gs: [{ a: [0, 5], b: [2, 2] }], sol: [{ a: [1, 1], b: [4, 3] }], bad: [{ a: [1, 1], b: [4, 4] }] }
  /* educator feedback 2026-11-18 on the live tool: "remove last 3 steps" - rounds 5-7 (the two read+yes/no rounds and the 3-segment parallel challenge) are taken out; add a comma after round 4 and paste them back to restore:
  { kind: "yn", steps: ["read", "pick"], pick: "yn", cols: 8, rows: 6, gs: [{ a: [0, 4], b: [3, 1] }, { a: [4, 1], b: [5, 2] }] },
  { kind: "yn", steps: ["read", "pick"], pick: "yn", cols: 13, rows: 6, gs: [{ a: [0, 5], b: [5, 3] }, { a: [1, 4], b: [11, 0] }] },
  { kind: "par", steps: ["draw", "draw2", "draw3"], cols: 13, rows: 7, names: ["kDiag", "kSteep", "kShallow"],
    gs: [{ a: [0, 6], b: [4, 2] }, { a: [5, 6], b: [6, 0] }, { a: [7, 3], b: [12, 1] }],
    sol: [{ a: [1, 6], b: [5, 2] }, { a: [8, 6], b: [9, 0] }, { a: [7, 6], b: [12, 4] }],
    bad: [{ a: [1, 6], b: [5, 3] }, { a: [8, 6], b: [10, 0] }, { a: [7, 6], b: [12, 3] }] }
  */
];

/* ---- steps and relations (all integers, so every readout is exact) ---- */
var DG = null, DP_OBS = [], DP_SEGS = [], DP_IDX = { draw: 0, draw2: 1, draw3: 2 };
function dpIdx(id) { return DP_IDX[id] || 0; }
function dpIsDraw(id) { return id.indexOf("draw") === 0; }
function dpVec(s) { return [s.b[0] - s.a[0], s.a[1] - s.b[1]]; }   /* [across, up] */
function dpCanon(v) { return (v[0] < 0 || (v[0] === 0 && v[1] < 0)) ? [-v[0], -v[1]] : [v[0], v[1]]; }
function dpTxt(v) { v = dpCanon(v); return v[0] + " " + tr("sAcross") + ", " + Math.abs(v[1]) + " " + tr(v[1] >= 0 ? "sUp" : "sDown"); }
function dpCross(u, v) { return u[0] * v[1] - u[1] * v[0]; }
function dpPerp(v) { return dpCanon([-v[1], v[0]]); }
function dpGiven(r, id) { return r.gs[r.kind === "yn" ? 0 : Math.min(dpIdx(id), r.gs.length - 1)]; }
function dpRel(g, s) {
  if (!s) return "none";
  var vg = dpVec(g), vs = dpVec(s);
  if (!vs[0] && !vs[1]) return "none";
  if (dpCross(vg, vs) === 0) return dpCross([s.a[0] - g.a[0], g.a[1] - s.a[1]], vg) === 0 ? "same" : "par";
  return vg[0] * vs[0] + vg[1] * vs[1] === 0 ? "perp" : "none";
}
function dpYN(r) {   /* are segments A and B parallel? the cross-products behind the answer */
  var a = dpCanon(dpVec(r.gs[0])), b = dpCanon(dpVec(r.gs[1]));
  return { par: a[0] * b[1] === a[1] * b[0], p: a[0], q: Math.abs(b[1]), s: Math.abs(a[1]), t: b[0], e: a[0] * Math.abs(b[1]), opp: a[1] * b[1] < 0, a: a, b: b };
}
function dpGridN(r) { return dpPerp(dpVec(r.gs[0]))[0]; }

/* ---- geometry on the board ---- */
function dpPx(q) { return [DG.x0 + q[0] * DG.p, DG.y0 + q[1] * DG.p]; }
function dpNear(x, y, lim) {   /* the dot nearest to a board point (null if farther than lim pitches) */
  var c = clampN(Math.round((x - DG.x0) / DG.p), 0, DG.cols - 1), rr = clampN(Math.round((y - DG.y0) / DG.p), 0, DG.rows - 1), q = dpPx([c, rr]);
  if (lim < 50 && Math.hypot(x - q[0], y - q[1]) > lim * DG.p) return null;
  return [c, rr];
}
function dpSame(a, b) { return a && b && a[0] === b[0] && a[1] === b[1]; }
function dpClip(a, d, b) {   /* the part of the line a + t d that stays inside the box b = [x0, y0, x1, y1] */
  var t0 = -1e9, t1 = 1e9, k, lo, hi, ta, tb, tmp;
  for (k = 0; k < 2; k++) {
    lo = b[k], hi = b[k + 2];
    if (Math.abs(d[k]) < 1e-9) { if (a[k] < lo || a[k] > hi) return null; continue; }
    ta = (lo - a[k]) / d[k]; tb = (hi - a[k]) / d[k]; if (ta > tb) { tmp = ta; ta = tb; tb = tmp; }
    t0 = Math.max(t0, ta); t1 = Math.min(t1, tb);
  }
  return t0 < t1 ? [t0, t1] : null;
}
function dpCross2(u, v) { return u[0] * v[1] - u[1] * v[0]; }
function dpMeet(s1, s2) {   /* where the two LINES cross, in board units, with the parameter along each segment */
  var a1 = dpPx(s1.a), d1 = subP(dpPx(s1.b), a1), a2 = dpPx(s2.a), d2 = subP(dpPx(s2.b), a2), den = dpCross2(d1, d2);
  if (Math.abs(den) < 1e-6) return null;
  var t = dpCross2(subP(a2, a1), d2) / den, u = dpCross2(subP(a2, a1), d1) / den;
  return { v: addP(a1, mulP(d1, t)), t: t, u: u, a1: a1, b1: addP(a1, d1), a2: a2, b2: addP(a2, d2) };
}
function dpInPaper(v) { return v[0] >= DG.px0 + 8 && v[0] <= DG.px0 + DG.pw - 8 && v[1] >= DG.py0 + 8 && v[1] <= DG.py0 + DG.ph - 8; }

/* ---- drawing: small parts ---- */
function dpSeg(g, s, col, wd, op) {
  var a = dpPx(s.a), b = dpPx(s.b), sg = grp(g, op != null ? { opacity: op } : {});
  gline(sg, a, b, col, wd);
  el("circle", { cx: a[0], cy: a[1], r: wd * 0.85, fill: col }, sg); el("circle", { cx: b[0], cy: b[1], r: wd * 0.85, fill: col }, sg);
}
function dpArrow(g, m, u, col) {   /* the arrow mark of a parallel pair: one chevron on the segment */
  var n = [-u[1], u[0]], tip = addP(m, mulP(u, 14)), bs = addP(m, mulP(u, -12)), l = addP(bs, mulP(n, 17)), q = addP(bs, mulP(n, -17));
  el("path", { d: "M" + l[0].toFixed(1) + " " + l[1].toFixed(1) + " L" + tip[0].toFixed(1) + " " + tip[1].toFixed(1) + " L" + q[0].toFixed(1) + " " + q[1].toFixed(1), fill: "none", stroke: col, "stroke-width": 7, "stroke-linecap": "round", "stroke-linejoin": "round" }, g);
}
function dpExtend(g, s, col) {   /* the whole line through a segment, dashed, out to the edge of the paper */
  var a = dpPx(s.a), d = subP(dpPx(s.b), a), c = dpClip(a, d, [DG.px0 + 8, DG.py0 + 8, DG.px0 + DG.pw - 8, DG.py0 + DG.ph - 8]);
  if (c) gline(g, addP(a, mulP(d, c[0])), addP(a, mulP(d, c[1])), col, 5, "12 12").setAttribute("opacity", 0.8);
}
function dpMarks(g, gs, s, col) {   /* arrow marks on a parallel pair, a small square at the crossing of a perpendicular pair */
  var rel = dpRel(gs, s), A, B, ua, ub, m;
  if (rel === "par") {
    [gs, s].forEach(function (q) { A = dpPx(q.a); B = dpPx(q.b); m = midP(A, B); var v = dpCanon(dpVec(q)); dpArrow(g, m, unitP([v[0], -v[1]]), col); });
  } else if (rel === "perp") {
    var x = dpMeet(gs, s); if (!x || !dpInPaper(x.v)) return;
    if (x.t < 0) gline(g, x.a1, x.v, C.inkSoft, 4, "8 10"); else if (x.t > 1) gline(g, x.b1, x.v, C.inkSoft, 4, "8 10");
    if (x.u < 0) gline(g, x.a2, x.v, C.inkSoft, 4, "8 10"); else if (x.u > 1) gline(g, x.b2, x.v, C.inkSoft, 4, "8 10");
    ua = unitP(subP(x.t < 0.5 ? x.b1 : x.a1, x.v)); ub = unitP(subP(x.u < 0.5 ? x.b2 : x.a2, x.v));
    rightAngleMark(g, x.v, addP(x.v, mulP(ua, 100)), addP(x.v, mulP(ub, 100)), Math.min(34, DG.p * 0.45), col);
  }
}
function dpLabels(g, items) {   /* the steps written on each segment: chips placed clear of each other, the paper edge and their own segment */
  var placed = [], bx = [DG.px0 + 6, DG.py0 + 6, DG.px0 + DG.pw - 6, DG.py0 + DG.ph - 6];
  items.forEach(function (it) {
    var a = dpPx(it.seg.a), b = dpPx(it.seg.b), m = midP(a, b), u = unitP(subP(b, a)), n = [-u[1], u[0]];
    var tw = measure(it.text, T.micro) + 34, th = 48, need = tw / 2 * Math.abs(n[0]) + th / 2 * Math.abs(n[1]) + 14, best = null, bestScore = 1e9;
    [1, 1.6, 2.4].forEach(function (sc) { [1, -1].forEach(function (sd) { [0, 80, -80, 170, -170].forEach(function (sh) {
      var c = addP(addP(m, mulP(n, need * sc * sd)), mulP(u, sh));
      c = [clampN(c[0], bx[0] + tw / 2, bx[2] - tw / 2), clampN(c[1], bx[1] + th / 2, bx[3] - th / 2)];
      var onSeg = Math.abs(dotP(subP(c, m), n)) < need * 0.8 ? 1000 : 0, hit = 0;
      placed.forEach(function (q) { if (Math.abs(c[0] - q.c[0]) < (tw + q.w) / 2 + 8 && Math.abs(c[1] - q.c[1]) < (th + 48) / 2 + 8) hit += 500; });
      DP_OBS.forEach(function (q) { if (Math.abs(q[0] - c[0]) < tw / 2 + 36 && Math.abs(q[1] - c[1]) < th / 2 + 36) hit += 300; });   /* nor on the crossing circle */
      items.map(function (o2) { return o2.seg; }).concat(DP_SEGS).forEach(function (sg2) {   /* a chip must not sit on ANY segment drawn */
        var pa = dpPx(sg2.a), pb = dpPx(sg2.b), k;
        for (k = 0; k <= 16; k++) { var q = lerpP(pa, pb, k / 16); if (Math.abs(q[0] - c[0]) < tw / 2 + 6 && Math.abs(q[1] - c[1]) < th / 2 + 6) { hit += 40; } }
      });
      var score = onSeg + hit + sc * 10 + Math.abs(sh) / 20;
      if (score < bestScore) { bestScore = score; best = c; }
    }); }); });
    placed.push({ c: best, w: tw });
    if (it.ring) el("rect", { x: best[0] - tw / 2 - 9, y: best[1] - th / 2 - 9, width: tw + 18, height: th + 18, rx: th / 2 + 9, fill: "none", stroke: C.coral, "stroke-width": 5 }, g);
    el("rect", { x: best[0] - tw / 2, y: best[1] - th / 2, width: tw, height: th, rx: th / 2, fill: "#fff", "fill-opacity": 0.97, stroke: it.col, "stroke-width": 3 }, g);
    txt(g, it.text, best[0], best[1] + T.micro * 0.35, { size: "micro", anchor: "middle", fill: it.ink || it.col });
  });
}
function dpCard(g, x, y, w, h, lab, val, col) {
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#fff", stroke: col, "stroke-width": 3 }, g);
  txt(g, lab, x + 20, y + 34, { size: "micro", weight: REG, fill: C.inkSoft });
  txt(g, val, x + 20, y + h - 18, { size: "label", fill: col, maxw: w - 38, sizes: ["label", "micro"] });
}

/* ---- the board gestures ---- */
function dpNew(w, a, b) {
  w.cur = { a: a, b: b }; w.pend = null; w.fb = null; w.rub = null; sfx.pop(); say(tr("mJoined"), "info");
}
function dpTap(w, d) {
  if (!d) return;
  if (!w.pend) { w.cur = null; w.fb = null; w.pend = d; sfx.tick(); say(tr("mPend"), "info"); }
  else if (dpSame(w.pend, d)) { w.pend = null; sfx.tick(); say(tr("sJoin"), "info"); }
  else dpNew(w, w.pend, d);
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { cur: null, pend: null, fb: null, done: [], read: { A: false, B: false }, drag: null, dd: null, rub: null, explore: false }; },
  onStep: function (r, id, w) {
    if (!dpIsDraw(id)) return;
    if (w.cur) w.done.push({ a: w.cur.a, b: w.cur.b, gi: dpIdx(id) - 1 });
    w.cur = null; w.pend = null; w.fb = null; w.rub = null; w.explore = false;
  },
  task: function (r, id) {
    if (dpIsDraw(id)) {
      if (r.kind === "perp") return tr("tPerp");
      if (r.gs.length < 2) return tr("tPar");
      var v = dpCanon(dpVec(r.gs[dpIdx(id)]));
      return tr("tPar3", { a: v[0], b: Math.abs(v[1]), k: tr(r.names[dpIdx(id)]) });
    }
    if (id === "read") return tr("tRead");
    return r.pick === "grid" ? tr("tGrid", { n: dpGridN(r) }) : tr("tYN");
  },
  say: function (r, id, w) {
    if (dpIsDraw(id)) return w.cur ? tr("mJoined") : w.pend ? tr("mPend") : tr("sJoin");
    return id === "read" ? tr("sRead") : tr("sPick");
  },
  ready: function (r, id, w) { return dpIsDraw(id) ? !!w.cur && !w.drag : id === "read" ? w.read.A && w.read.B : true; },
  judge: function (r, id, w) {
    if (!dpIsDraw(id)) return null;
    var rel = dpRel(dpGiven(r, id), w.cur);
    if (rel === (r.kind === "perp" ? "perp" : "par")) { w.fb = null; return null; }
    w.fb = { k: rel === "same" && r.kind === "par" ? "same" : "steps" };
    return w.fb;
  },
  reveal: function (r, id, w) {
    if (dpIsDraw(id)) { w.cur = { a: r.sol[dpIdx(id)].a.slice(), b: r.sol[dpIdx(id)].b.slice() }; w.pend = null; w.fb = null; w.rub = null; w.drag = null; }
    if (id === "read") w.read = { A: true, B: true };
  },
  pick: function (r) {
    if (r.pick === "grid") { var m = dpGridN(r) + 1; return { opts: [m - 1, m, m + 1].map(function (n) { return tr("oDots", { n: n }); }), ans: tr("oDots", { n: m }) }; }
    return { opts: [tr("oYes"), tr("oNo")], ans: tr(dpYN(r).par ? "oYes" : "oNo") };
  },
  truth: function (r) {
    if (r.pick === "grid") return tr("oDots", { n: dpGridN(r) + 1 });
    if (r.kind === "yn") return tr(dpYN(r).par ? "oYes" : "oNo");
    return r.gs.map(function (q) { return dpTxt(r.kind === "perp" ? dpPerp(dpVec(q)) : dpVec(q)); }).join(" | ");
  },
  msg: function (r, id, kind, j) {
    var w = S.w;
    if (dpIsDraw(id)) {
      if (kind === "ans") return tr("aDraw");
      var g = dpGiven(r, id), vg = dpVec(g), vs = w.cur ? dpVec(w.cur) : [0, 0];
      if (kind === "right") {
        if (r.kind === "perp") return tr(vg[0] * vg[0] + vg[1] * vg[1] === vs[0] * vs[0] + vs[1] * vs[1] ? "rPerp" : "rPerpLen");
        var a = dpCanon(vg), b = dpCanon(vs); return tr(a[0] === b[0] && a[1] === b[1] ? "rPar" : "rParLen");
      }
      return j && j.k === "same" ? tr("mSame") : tr(r.kind === "perp" ? "mStepsPerp" : "mStepsPar");
    }
    if (id === "read") return tr("rRead");
    if (r.pick === "grid") { var n = dpGridN(r); return kind === "right" ? tr("rGrid", { n: n, m: n + 1 }) : kind === "ans" ? tr("aGrid", { n: n, m: n + 1 }) : tr("mGrid"); }
    var y = dpYN(r);
    if (kind === "miss") return tr("mYN");
    if (y.par) return tr("rYes", y);
    return y.opp ? tr("rNo") : tr("rNoN", { p: y.p, q: y.q, s: y.s, t: y.t });
  },
  hints: function (r, id) {
    if (dpIsDraw(id)) return r.kind === "perp" ? [tr("hOrient"), tr("hPerp2"), tr("hStartPerp")] : [tr("hOrient"), tr("hPar2"), tr("hStartPar")];
    if (id === "read") return [tr("hRead1"), tr("hRead2"), tr("hRead3")];
    if (r.pick === "grid") return [tr("hGrid1"), tr("hGrid2"), tr("hGrid3", { n: dpGridN(r), m: dpGridN(r) + 1 })];
    return [tr("hYN1"), tr("hYN2"), tr("hYN3")];
  },
  working: function (r) {
    if (r.pick === "grid") return [tr("w1", { s: dpTxt(dpVec(r.gs[0])) }), tr("wSwap", { s: dpTxt(dpCanon([dpVec(r.gs[0])[1], dpVec(r.gs[0])[0]])) }), tr("wSign", { s: dpTxt(dpPerp(dpVec(r.gs[0]))) }), tr("wGrid", { n: dpGridN(r), m: dpGridN(r) + 1 })];
    if (r.kind === "yn") {
      var y = dpYN(r); return [tr("wAB", { a: dpTxt(y.a), b: dpTxt(y.b) }), tr("wCross", { p: y.a[0] * y.b[1], q: y.a[1] * y.b[0] }), tr("wEq")];
    }
    var all = r.gs.map(function (q) { return dpTxt(dpVec(q)); }).join(" | ");
    if (r.kind === "perp") {
      var v = dpVec(r.gs[0]);
      return [tr("w1", { s: all }), tr("wSwap", { s: dpTxt([v[1], v[0]]) }), tr("wSign", { s: dpTxt(dpPerp(v)) }), tr("wLen")];
    }
    return [tr("w1", { s: all }), tr("wPar", { s: all }), tr("wAny")];
  },
  snap: function (r, w, id) {
    var show = w.explore || S.closed, g = dpIsDraw(id) ? dpGiven(r, id) : null;
    return { given: r.gs.map(function (q) { return dpTxt(dpVec(q)); }), drawn: w.cur ? dpTxt(dpVec(w.cur)) : "", relation: show && g ? dpRel(g, w.cur) : "", mode: r.kind, read: w.read };
  },
  solve: function (r, id, w) {
    if (dpIsDraw(id)) { w.cur = { a: r.sol[dpIdx(id)].a.slice(), b: r.sol[dpIdx(id)].b.slice() }; w.pend = null; w.fb = null; w.drag = null; }
    if (id === "read") w.read = { A: true, B: true };
  },
  wrong: function (r, id, w) {
    if (dpIsDraw(id)) { w.cur = { a: r.bad[dpIdx(id)].a.slice(), b: r.bad[dpIdx(id)].b.slice() }; w.pend = null; w.fb = null; w.drag = null; }
  },
  introArt: function (g, x, y, w, h) {
    var i, j; for (i = 0; i < 6; i++) for (j = 0; j < 4; j++) el("circle", { cx: x + 80 + i * 76, cy: y + 60 + j * 76, r: 6, fill: "#8A97AB" }, g);
    gline(g, [x + 80 + 76, y + 60 + 3 * 76], [x + 80 + 3 * 76, y + 60 + 76], C.coral, 10);
  },
  pointer: function (kind, x, y, name, moved) {
    var w = S.w, id = stepId(), d;
    if (!dpIsDraw(id) || !DG) return;
    if (kind === "down") {
      if (name === "endA" || name === "endB") { w.drag = name === "endA" ? "a" : "b"; w.explore = true; w.fb = null; return; }
      w.dd = dpNear(x, y, 0.8); w.rub = null; return;
    }
    if (kind === "move") {
      if (w.drag && w.cur) { d = dpNear(x, y, 99); if (d && !dpSame(d, w.cur[w.drag === "a" ? "b" : "a"]) && !dpSame(d, w.cur[w.drag])) { w.cur[w.drag] = d; w.fb = null; sfx.tick(); } }
      else if (w.dd && moved) w.rub = [x, y];
      return;
    }
    if (w.drag) { w.drag = null; return; }   /* up or cancel */
    if (kind === "up" && w.dd && moved) { d = dpNear(x, y, 99); if (d && !dpSame(d, w.dd)) dpNew(w, w.dd, d); }
    else if (kind === "up" && !moved && name === "") dpTap(w, dpNear(x, y, 0.8));
    w.dd = null; w.rub = null;
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), w = S.w, id = stepId(), pk = isPick(id), dr = dpIsDraw(id), rd = id === "read", PW = 390, pad = 40, i, j;
    var boxW = bw - 88 - (pk ? 0 : PW + 24), boxH = bh - 88;
    var p = Math.floor(Math.min((boxW - 2 * pad) / (r.cols - 1), (boxH - 2 * pad) / (r.rows - 1), 100));
    var pw = (r.cols - 1) * p + 2 * pad, ph = (r.rows - 1) * p + 2 * pad, px0 = 44 + (boxW - pw) / 2, py0 = 44 + (boxH - ph) / 2;
    DP_OBS = []; DP_SEGS = [];
    DG = { x0: px0 + pad, y0: py0 + pad, p: p, cols: r.cols, rows: r.rows, px0: px0, py0: py0, pw: pw, ph: ph };
    paperSheet(g, px0, py0, pw, ph);
    var dd = ""; for (i = 0; i < r.cols; i++) for (j = 0; j < r.rows; j++) dd += "M" + (DG.x0 + i * p).toFixed(1) + " " + (DG.y0 + j * p).toFixed(1) + "h0.01";
    el("path", { d: dd, stroke: "#8A97AB", "stroke-width": 11, "stroke-linecap": "round", fill: "none", "pointer-events": "none" }, g);

    var gi = dr ? dpIdx(id) : 0, g0 = dpGiven(r, id), cur = w.cur, closed = S.closed, yn = r.kind === "yn", y = yn ? dpYN(r) : null;
    var doneGi = w.done.map(function (q) { return q.gi; });
    /* the given segment(s) */
    r.gs.forEach(function (q, k) {
      if (yn) dpSeg(g, q, k ? C.accent : C.coral, 11);
      else if (k === gi) dpSeg(g, q, C.coral, 11);
      else dpSeg(g, q, doneGi.indexOf(k) >= 0 ? C.good : C.coral, 9, doneGi.indexOf(k) >= 0 ? 0.5 : 0.3);
    });
    w.done.forEach(function (q) { dpSeg(g, q, C.good, 9, 0.9); });
    /* extended lines: a miss, or the finished "no" answer */
    var showFb = dr && cur && w.fb && !closed;
    if (showFb) { dpExtend(g, g0, C.coral); dpExtend(g, cur, C.purple); }
    if (yn && pk && closed && !y.par) { dpExtend(g, r.gs[0], C.coral); dpExtend(g, r.gs[1], C.accent); }
    if (showFb || (yn && pk && closed && !y.par)) {
      var mt = dpMeet(yn ? r.gs[0] : g0, yn ? r.gs[1] : cur);
      if (mt && dpInPaper(mt.v)) { DP_OBS.push(mt.v); el("circle", { cx: mt.v[0], cy: mt.v[1], r: 26, fill: "none", stroke: C.coral, "stroke-width": 6 }, g); el("circle", { cx: mt.v[0], cy: mt.v[1], r: 7, fill: C.coral }, g); }
    }
    if (cur) dpSeg(g, cur, closed ? C.good : C.purple, 11);
    /* arrow marks and the square: while exploring, and on a finished pair */
    if (dr && cur && (w.explore || closed)) dpMarks(g, g0, cur, C.accentDark);
    if (yn && pk && closed && y.par) dpMarks(g, r.gs[0], r.gs[1], C.accentDark);
    /* the first dot of a segment being drawn, and the rubber band */
    if (w.pend && dr) { var pp = dpPx(w.pend); el("circle", { cx: pp[0], cy: pp[1], r: 24, fill: "none", stroke: C.purple, "stroke-width": 5 }, g); el("circle", { cx: pp[0], cy: pp[1], r: 12, fill: C.purple }, g); }
    if (w.dd && w.rub && dr) gline(g, dpPx(w.dd), w.rub, C.purple, 5, "10 10");
    /* the steps written on the segments */
    var items = [];
    if (dr && cur && (showFb || closed)) {
      items.push({ seg: g0, text: dpTxt(dpVec(g0)), col: C.coral, ink: C.coralDark });
      items.push({ seg: cur, text: dpTxt(dpVec(cur)), col: closed ? C.good : C.purple, ink: closed ? C.goodDark : C.accentDark, ring: showFb });
    } else if (yn && (rd || pk)) {
      var tags = ["A", "B"], cols = [C.coral, C.accent], inks = [C.coralDark, C.accentDark];
      r.gs.forEach(function (q, k) {
        var seen = pk || (k ? w.read.B : w.read.A);
        items.push({ seg: q, text: tags[k] + (seen ? ": " + dpTxt(dpVec(q)) : ""), col: cols[k], ink: inks[k] });
      });
    } else if (pk && cur) {
      items.push({ seg: g0, text: dpTxt(dpVec(g0)), col: C.coral, ink: C.coralDark });
      items.push({ seg: cur, text: dpTxt(dpVec(cur)), col: C.good, ink: C.goodDark });
    }
    DP_SEGS = w.done.slice(); r.gs.forEach(function (q, k) { if (k !== gi || yn) { if (!yn || items.every(function (o) { return o.seg !== q; })) DP_SEGS.push(q); } });
    dpLabels(g, items);
    /* the panel: steps readout, verdict and Clear (draw), or the two Read buttons */
    var X = bw - 44 - PW;
    if (dr) {
      var y0 = Math.max(34, (bh - 388) / 2), rel = dpRel(g0, cur), show = w.explore || closed;
      dpCard(g, X, y0, PW, 96, tr("gvn"), dpTxt(dpVec(g0)), C.coralDark);
      dpCard(g, X, y0 + 108, PW, 96, tr("yrs"), cur ? dpTxt(dpVec(cur)) : "–", closed ? C.goodDark : C.accentDark);
      var vk = show && cur ? (rel === "par" ? "vPar" : rel === "perp" ? "vPerp" : "vNone") : null, vgood = vk === "vPar" || vk === "vPerp";
      pill2(g, X, y0 + 216, PW, 56, vk ? tr(vk) : "–", { fill: vgood ? C.goodPale : "#fff", stroke: vgood ? C.good : C.hair, ink: vgood ? C.goodDark : C.inkSoft });
      bbtn(g, "clear", "Clear", X, y0 + 284, PW, 104, tr("clr"), function () { w.cur = null; w.pend = null; w.fb = null; w.rub = null; sfx.tick(); }, { kind: "ghost", size: "prompt", disabled: closed || (!w.cur && !w.pend) });
    } else if (rd) {
      var yb = (bh - 224) / 2;
      [["A", "readA", yb], ["B", "readB", yb + 120]].forEach(function (b, k) {
        var done = w.read[b[0]], lab = done ? b[0] + ": " + dpTxt(dpVec(r.gs[k])) : tr(b[1]);
        bbtn(g, "read" + b[0], "Read " + b[0], X, b[2], PW, 104, lab, function () { w.read[b[0]] = true; sfx.pop(); say(tr(w.read.A && w.read.B ? "mBoth" : "sRead"), "info"); },
          { kind: done ? "good" : "primary", size: "label", sizes: ["label", "micro"], disabled: closed, dim: false });
      });
    }
    /* the end-dot handles are drawn LAST so nothing sits on top of them */
    if (dr && cur && !closed) {
      var hr = clampN(DG.p * 0.55, 30, 40);
      [["endA", cur.a], ["endB", cur.b]].forEach(function (h) {
        var q = dpPx(h[1]), hg = grp(g, { "data-drag": h[0] });
        el("circle", { cx: q[0], cy: q[1], r: hr, fill: "transparent" }, hg);
        el("circle", { cx: q[0], cy: q[1], r: Math.max(20, hr - 10), fill: "none", stroke: C.purple, "stroke-width": 4, "stroke-dasharray": "2 9", "stroke-linecap": "round", "pointer-events": "none" }, hg);
      });
    }
  },
  geo: function () { return DG ? { x0: DG.x0, y0: DG.y0, p: DG.p, cols: DG.cols, rows: DG.rows, cur: S.w.cur, closed: S.closed } : null; },
  pillKeys: { sJoin: 0, sRead: 0, sPick: 0, mPend: 0, mJoined: 0, mBoth: 0, mSame: 0, mStepsPar: 0, mStepsPerp: 0, mGrid: 0, mYN: 0, rPerp: 0, rPerpLen: 0, rPar: 0, rParLen: 0, rRead: 0,
    rGrid: { n: 3, m: 4 }, rYes: { p: 10, q: 10, s: 10, t: 10, e: 100 }, rNo: 0, rNoN: { p: 10, q: 10, s: 10, t: 10 }, aGrid: { n: 3, m: 4 }, aDraw: 0,
    hOrient: 0, hPerp2: 0, hPar2: 0, hStartPar: 0, hStartPerp: 0, hRead1: 0, hRead2: 0, hRead3: 0, hYN1: 0, hYN2: 0, hYN3: 0, hGrid1: 0, hGrid2: 0, hGrid3: { n: 3, m: 4 } }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "dot_paper_line_studio" });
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
