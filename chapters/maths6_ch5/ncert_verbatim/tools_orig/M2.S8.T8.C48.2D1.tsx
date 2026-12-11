// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch5_viral_newtools/class6_ch5_rectangle_maker.html ("Rectangle Maker", M2.S8.T8.C48.2D1; the HTML's own id was class6_ch5_rectangle_maker).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S8.T8.C48.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rectangle Maker board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Rectangle Maker"></svg>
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
/* Rectangle Maker · M2.S8.T8.C48.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 5 Prime Time.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRtI9AABXRUJQVlA4IMY9AAAwaAGdASrQAuABPnk8mUmkoyWoo/epmRAPCWVu4T3lEohMrcW/MB7mB37L8k+7vZn04ORfCTgj1gsQP498r/tesjb7+bbzevOZ36/0Xemu/s2SvPKdeP5H9e/yf7/yf4k1idmG9BtQ7FXuWQG9ybPO+YWaOgV5OHgmOXqqWW0pqDEHt3o9Zv6q4v7vR6zehJebsVi5JP6n51bRa+eExoQHckwmde09VibB/u7vrNjuZYGGq7DxWj1XF+1lghvrHNIr3QsAC7KpFTkGEDXgOqwmAvp5BrrV8jzbPDkWiXXeCZ8sCR5ISMEn1Pgs1TDPVASXH9MjC5xLJSQF6WbZykcV/KfBWOQgzJWpsmCSw/yHdc/FW5lyxCcqazyumIDM/ROivUh884lAHcC2wSWH+QpIJhFeev9TXijVyyq9tyOKwsMebMizdDAtWph2VIoJLQxf+VV2CArGrfXK4JrE4yZpQu7UI4tTauLS5GeJ3iWY6Agz90pgTyaPAsjJ9m+rhL2oPeUXflpN461+jYgmD9yXkIaNBXe0Ggc+5i6rcpXd6h6HbTSseTPLXZqCKB8ON66Zwa14R2ppG8Bnrnf/fVFg6FGbsxu3NonS61jzHqGF9FsJDoJ6M38/JSY0rQ+193W3kVaDXsKHZjD/4p+lvdF23lNdOpgV34DU5Rud2Ni3H0QmJdbyDo0POR+1oh1bWdX22d0XFI/VrnGnLEZOfK349grgqH/8rJCj493wE+hKoYRMgB/2FlfTmF1mbBbR1tQ/DRdwvDScp4big+rrtFPTRwHGuAkuquGp9wpquLciuAEBVf/v9/XWCdJRvvW1hrStEcRa328MQrugu66ToIGTRO2d9WoKdrStsrv1TP7zAo9HWGCRY4Jf+br9TXtC5OCwJzsyYrTR/IhKKG1RDjhKlREJSu3nlpeDE8BVnc0DU1MAurbH4QcwWG/D0TnvgzB7VMIPytsVWlQLGQC7sbS2mh0/3zgKy33+UIHOMi/9/V/xKvSPBiV7sDyUaKj/ggRf622UwO90BE4rr5TPJw37JWd71KlnG8nR+bNghaoMH+q2p98zew0jHjdvimCiKAfDe+9xn1i921EwMIZZlVwqFYAz24v/oa+Uvp5OxWD0XThheoovAdxFpeYwW6qBkajY9P8nks/FOsnztPHLK1yGV+ypL3CQVOk/Y7HqiWoHt4XkP77KRyv1xOoiq3OiW0z6tLvs/6tVaTzPERCLwxlax+pRQrZIVTwbpKW8zjnEhFqizscpUvBydC/ttEAEU9iPayNS/Cw+0mkbFJUcE7zuk1RR9cetfy97OAZ2zDwBXWGZgA07LdGiVnOiklTFx+tl0oWVug8rvxvZA8huJj2PdWY53RYlz8VkPTF6XNCxDRbuPd1Z21dYMsppXa6XbHdNbT0KwMDLc0YA+WzrAO+PnYz5S+F5aHLLIBEjYD3DG/azOFSuyqgU9X9T/PV/b+Z+6hIf7glBtgQno5vWSPoRRRJPtpkjsG40vRZBGzuNXEc55phQgH4foAyoMJbO7xjRuOyjt0CmzlC/5i/3rjSBRWS1TbNRyDTNQeiU2aL7f/TfV1PYyauIA8BhRf0PuekkOOBwpBQkCMJ2Z5/A3ecxG1tZYem4aRyFam42LNOWnCr/B2ZDNaRdCLXYzTfdFOhWR2pQKRUsdiGW1afjRTMA0jCu9O57Vo+FxTceCvbg29L9YfIhaydDPvfb3JngXjdYkolD1FmXJf+ZgrLzF+VYYtJ+VxFb70+XhEQ8j6mWZSiEPNpyVDBvPCkgfwRPyimXAzmEAgPULj7YYeQ/BtF2YIc7PlDtQYG4997VTk/kFUcmn1v7l10lvU24ES+Vn9jUwTObShbPpYPobDP3oeIJgMIGeGKJVUjxbZHlvscqErCOlVCN1P5Jm+Ej2080/QwqKPcdcR/o0+g62DsgD4sgeFfdXc4Gu6ai6/cuWf8CEJZwrgZCZjitm8kVPTgnPaOg9ci3YaUzRTGSd29WyWDlOhObXiAjnHds3aHoLjSBGH0zXUkuLYCuBC3jybTXarnOebeHwY1XvkWPjTDhLlT7ygTr/0VLa6qVLQMcst+gGYtReqN+4Al08QZDrkCEV2cZgRd3ZiFlvrWm3fbG1D4pQZJTp32ioRQyU64sfoq3OMBCIqLHyC9TqQn5sFCS3dS7AG9H4fE2y32L9iiIJWtRQnu0dvuWzfbkWxLx8w4QUuLIfG833dTl2tO2XOoCvsBEYLZst2HCgWaJ3LxzcjfABBJjz4Il0Ct26zknyNiaCklCyArBnBk9eEHcOViL5/QWq5Ut2GvqxeuZK/pofg2TYXFZ5KQyVwzahrWyQ3dnGirh+Fdbb3HtnTsy6syv7td3ElL0703zpe1FAu78rXfpiD68v/LzwOzfeLge/e6m4BLVq+PiwCA4P0SqptHu2JZx6bgTUSx7/x9rnOhHU61+ovLrewYd/5aCRnu8OAUD1+ggqLD0i5/vUUIx0Ev6pVkdSLBV4jVCrNwS7PD+scms6IBhTcYfxrzGIrAATjculnpTFnxKrl1V69P3XHZFnuOAXdodSBJOkgT9ZmmVhNnjfkaqrn3mtvts4pjYIiJs0tqgGXcrFanagPEsIJp3BHm/AGt2BwjiT8txILbJHzzKVqL3A4YF2MdQH49AZPeG4oFnxvtWf4QklR3cZUxohuF3V4PJBu4QwZT/iI3CfD2ixqpBkyojcJxvNklGa9wxNkYVEvDuXP1AXeGdMdqwh99VUSKxLVAz8bCuZu81TEDQVsTX1LcPwzipMNOrwpyEMNu7uOL/EeUOxyjH4yeTsNwnYK+N5bPeojBjTk20t+E84EyvB/0/sQLHVz+1iUjKDAqpDKqZbQHiKjUJetMrEG5WzDXBIvsUl+TI8aoiizzciMK6n6X4FFswEklfabEBPx+zIX90SU55x1AiAQ75K40KJmJTe5SFqGPxFc6OOVW1uVgD9rpEgAaX6frocggBd4LZ2vxJz+su7AJ4k6JtJ2cTy3yIaBL7aTnErCxsG8f+t0v18UOoHSwmZuakSD+Si7BkyZsU9uNCVHKbdfIJyDoCV1/uOOOeUtkDWsP5IwrnT3Wmzd/QSg+keaKwpQ7Yg1ZdN74DK9P/N6QAyhLO/QtaPxOtCWq1LS+RSJOTtT/99BoyY2CqH5Tua0iIXCVFRaPAS8i1EX8yLvddSi4yGdN6K3mD3wds5CI8sw9LF0DawUxRftP75U3nZM2JTpOmMo6z66wVg/schw5PCyS/01sUtoE91fyXm/9SDr6CuB8n7sHmCpO+V72RK+zrmwQbtPZ3JBTsfNb2t+660tiFtOT4X8W6jHK1AEW5G+LZxfT9Rv0wOZD4WYMT4NY+rDchtbJYANLQMePGrMRI7lWSvIpWobFRPvSxmAxFgfgeU2mSBIXB4tiXUWR7DupdQQ0TT/f4kD99ti9iSMoXHluPb0DG7VTqS+W4qscdkx93Rjf5AQ8x/hSNfHA9nuUofUP+DZb9RRNZVZkQVI9QaYMyymTcy+tvoR+9EyM19o0lwC8AKgHb7J2oNDrarMqPEQxH6F1I1MhCeOz6JTCI9iTng3W7sR2+9FPlloVPeEZo4zt+vO51PGpTmNa/vUcz/80VWOF2vwEB882Sb4TGn1t0x6V6xX8vIePyiebkekuD2wrm4IPasleCQe70dD9+GBVU5MtiVn8S0MOpyDy5RaUZZzMxQarVirJ69GA4cM6T6kiunOD+fohWZ23BRoXAAk+debwJz2AiPW3NqFIpxW7qJkxj/O+mXyJ4of7vR6PR3NIj0m/gXK/wWLAfibEf83j27czUDCsvHp63Nu4wi2e9HlJ+cGmM7xFQjTIAAP787yYnKJQ1VDWUyioHEquGNB+ojDUNBo8WN5rX7x9ZmjmdPh1i0UBUXNPpn4vDqCahUFqFvrbHTrLJhRt+looPJgKWONt2q4SbJvvD6W/o7PPAODREgxiZ+b37mMQgAy3X/UOY0yrTylMgAAH31w9nM4DstrLAGOAbKLwQAn4BHqLNDa4r9KTRYAIXsrXDiIsg0KnLLfqma8WjA8DTHDggBjXkxgcAu4AgATrzUd5oxhonXjWC3KWd0BckAAABxiZJvPW8QIex47qpAqIWh/QTp4hwCbuq/yw24OPxRDN3NwpH1J9mz1gIkuqyIs99jEP2vPXfRRY5cgCamfeyNDVRvFat3eGyigTCLhwfLJml74zKVgGSISy73XHtTGaMb+ShTPikKtzDzBOURO6G75SdMzLmubOvXDqFjmFecJHj+7BEv+umi4PAdHWb9IsiKRVP3p77it4ETF/CBis/ba5QdDXLS4OzWz9hdrwO2R5QBG+3r8EN3X9s1ZHUOq1jK47ViEQZRFfBOnxaSCweqfvp6V8VKZF6an/hh80GURUXwBeWfnLgBsFA55PJ9AiYBbZr8XGA+VNZbe5ys5ZWEFJdZ6Ik1SwHknUpkBdszLiicly4yu4gebtcXAoG9+amd7X57sV+99ISQtQqaUREkkM/hThrR1g+9WbvrV0jqX44ci3msBXR+6VGaf01TMXUAynF2jAvgNCXdzIol0Nb0i+ojCL2Q4hxXmeGgyFNKrKv/LlBUM5zPXIBxFgo5r0ugX/4P2XKRA+ecaWOrlmvWrVKiCLUw5cgvtirhnnzSZGnNkShKClButtri79iQG83BAHtBRKGEg2wGJxCa0O3vxM8DCStw4JtRWljO60Tghfna0w/2JbDyFYJKAsndavkIn7q2UIGZ1JiHy22FOCcBlZOj7eZf4NdXK8qs1GU3uq0Gl7nYcDtdCQ8CaOkmLQ9RexLRSibMJRhWDKqEjsBOC87xJEDTrOuClSKTy6zZwEO/HhDX/v9oZ/9P6KbMPTE7cH1oXK8uwfv8KivN1+pKwntCUqS7yBFJRRIF2+zJb1VcxpmWBtXLnLTUW2ePU5V5Eija6/uZrWrPQXOe1Y69JxrvWACKg5gy5rRYyfBYtkUOf14d6wiv0dCo2Hu6rdxmFsE1Uw4jyLCcbk0UUZAnOeHZljmGW75kytQHfV1RyviM/oSglUv52FuQb7LQ7zsOCeSvE3ajO0kTnoUUdMe/7B8klBJ2SgYEcGjFacMoqqZucG5GJgBfyfeaXRzckdvL0ivfscg1mCukDgWEcZp29fjPUvw/GgIE1LAinWosyMnCY2XWyP5MN1zZZXEKClEB7hjRTq5JvUa1IpuLfRCZHt87LE0IKXdo9P7A4IH1UcwrVx2aALq6F88OR1+zyNIusnQSyaPEqERwLP85gCv/0fshv+U1kdWBuVJyGb3GPs5otdKOguKhLsv3qOy1mVt1VY/dgoJnbHbv7Y1wkFkzbY8XshIktxLvQThfzZDfL7TZnle6bkCvT7S1xICQCcmkI/VCNYaHWcluz0TfLH7mvhhAi8FTy2DzEyb0yP2lexMueUwHPXGsQ89Yg/hbMteXnvXG8v+U5DY8DE+AKPaP+o6yETTDAyCasMeFulBbLnWJbUyx1DkJ3+r8iLPzqnh4wVBj9gsR1u8PpDfYmW9Ci//paZmTL6v1PBLIppgbKWb1g4O1JAV20jLY1/ekyclEbm7o8uiy3bkvZj2mA26MJZn+1UP7FJaM37QOkYes42lOaubAy6LQfrqhnyXf/hvTuiALeLEk1ykdCFlVU3hdEJcX4Sxaq2MM7XE2q7uFVCMMZi3oVy7odmgJ1x37/YZaZv6CiZA3DvSWfxE0B7Lv1sPp/XyyEtgYGZjB48Vv+tLfb7SToWa/n934Ie6hW9Aj3S6jqRK9mJ2zkX4KfMo7IHmwOklNdzb9GTmOK+EYKZfo3wVYbrPbC5gFT+YjgwI7ek9E2BaRmhyhPI2PjtBU44CXC3aoUbyOFSJFHsJcsNMQ4lqXJmNmGeAw2YVzCg3UlzzFYw4eUTqQSv6+nkKR+nb+GBm5ysgx9fnZAwudxCvoaypyuUzisLD8+919OVV3xcCjbHIOJloGxChfzFtFW929FAt4HoA8C4hXmoU4lCCBy3r53Sre8Pww4Y336/BfW3azW8FEcokS/VdBjyY3S7TZ2UwkVSFMIWLmjF8E6uLSvVXYOefGgKU19rMatZtcEbpwal0i4CVR+XO0GI1FYrttCCaewn1g0ru2vhd2X8Y0RLMrGNQgIl2h5HmC1z6zanFudwPUTMdwiDSoKMQF167APGgtBB2Kb6CH35mh/kyISKoH0aLBZ3R3VIq268MehXX2w1VRUM9ucGHLZBBY+Os1s5SzEbNod7Imkz1lW1sz6ezRBgWx6jWegcLpjwBqslCkaxXka3MeHWl+v1qMYAu04eHuhNTAM2CKBjSKVbM2/vbKgY+MYI1AGdgFvmTuUNSptOyEqiq2SM5+ujYI+a25XaoZbbiR6Q3n0T4smGSS1ftA67P2frkRCXVw7j4ewNUGT6KXTZsYKl5kvtD+w9O7Or3oySxgi7PKN2vM26JKTt9pKXQY9dlUzVt0b1l6MwA6pzokTKU4wdlfXefdK8/gfRYyoNss2QyKjerVC6VGpwEuMcWvdC11/L7A8PV4fZIV0VGV0FEdzRiXjfiScFNK87iWLCpptCjASR4dVyl7LsGhv8o+4ZL9AhChlBL0Yjonl7Z1WTHMrDYXJI73OZ2ED90CMyYPCEyg4YcRmQU61q2kxAumw0K3TGUUVeyUcxbEcf6H4abUIz3CGEIippOvONYO5vHM5RhDD+tWzIR3T8cv0VmjMqH8C7r6GvU7cVCrsLK07tZVwXlW9W+53Sv47r53+KeWJdhULBikpBweT1+X7VXTySMqt1bXw5Zvv8GDF9vM7jNhf18kCModiozGhjj6Ao6gOkfFAtTrp6Cnv6L3ua0IvfGemVwRP6XyqNVrMJSQMMWhQLEMASKp5Ke2AHeobmHwh99skCXgEXdQIA3h0kskNhMR0j6YUTe/9ZcTYqzOw9CwE9BxPbgM6Uj3Cna745/zAFGngtNljHSUmbjQt0nbIgr8+YPrcUxb6pS36Ngrh/H47OqdyfEGXE/i1AesHdBe0YIIgr+nSFx3bF3jJb3Mw4YxN+r6KmSWcYczz03JZ37F7C0LNDzIRIgatJamE0kl2aAshGuvC8+fyrXm0e5R/Ig34XD6OkTDhLHa5lA+2jhaFUSDngS5ZvLv78L3+Xfum4KO6TjWJ4ffOzJwJdO4dlEHnkkVs/n0tCOezt8WI91jJKd/r0k3+xDXUSRFeMepMjgKazaa7DqNGi5m9VpRBjPWXzDXpfrx4Z+xOsjliIlzklB/vuPV+50SAYBI+i7pZF+R/YEr8gSG32Km2T0vwvS83ka5aviQ3IGmguT4iOraEgs9wNYAT2tgftj2jgsXCcnJnj8m2/E/VS429+UWk/YKiwLj5H08BCzO6mGiXVp5BwBcdkwWK+UP4WRFib/5q3RpIYpBp52YGnsCYb1AmvhYRp8Gp9gSUsrBlth5BgygVlQBfE+5YoppbAkH7b8iZSD9LcVLQajKpYLMp9EDi41cN15oPkzLpmfs3/M8wyRgdllnYPu3xxbiIoPnVKcP+bbwfjtmTZS0o7jD+Nm4agvk9M81c+02b2FZ0K52booqA/d73g+ryNxUpK8bVQ9dd0CKDr3nMengUCOKbj4OYbPmzBoXX+mbHEc4xmJ5TaBFvj8F0hTQp0f8/LNv51rvFYkG6d0Qvm/DCc8SNhiMoZAf8tvN4FvRDRHkaMO5HrQN/RbnYxhTi59rbNUijkTyvjdDNo22sk33M4VPB5g4rkzFcIRQnrGLwUmc22rJLtV1KaM0i1gevuUnA/sEy1l246mMpfmGlHVqb/mCIOWyOzUb6aBAYiQikOOuWyHgcqD0kPcsdTh7TB3DCJuy7QGMRMnAwRre5uJ1HPs4omLzHgNhcxIobWp47Hi7XIafa5CZuwp5J14zwggsyCvJ2BLA4VyjHZIz0hl4kpe22nccGh8P99vMF161UBN6rYtJgTdOwj+kWu4/qitjYrSJLdCHVjlj41tjvhTBKIWQpgrB6ze+/s1rN4WefQQ/vsNrt1YQNzhKEoeJtrtqxxpKpyfDyYfBXpNOv36OQ0XDjugXNjSdPVGPzHGHzxE/DiI4QGltj7n0CwZmiHyvvr1DJr+tbv9wnubY8KRkW92Z0nfg31Eg5Fzc1OmdIilKWTGBVN3TCGR6fJU/KImzFIyYYAYLmqBaKgGvvvezF+75cMlBBOg3MNvTnVWiOdDIf9/7AduHHrrqBapNDBHLayH0kS13054L4AqS+pg0qmqfA1tJXHKcx/r2Q3vF9xEDmwI6OB9KsV2gRi5AnlPio5LbRhI9/sqTVDxuJgcrx/vxR3IqYOHlJzBRUOYiqmBQDeBKdxTNdBTKxeHzB6U4LqD80EG86OxPObnyHLvt6cq7HPZ2NsbN1N5uZTkXDmeuTdRLH0Cnk8JLcu8qHGw5H5+4ljnIxunfC/84XYh1WrQRawDrHq0InICPi4SHJcrZN946aNaMqcXIxiWY0/4Ta1g1U086od2OfrCYv5mJeYOjR9UA8DXKdnm0SMV+5eGrRoBMGOC+W356HEuHHTCp8Vi4qMES2L14qravQKSCiJEA5/W+fQ49AA1qC2/Di1zT+abcVnFTbS5KI1rWE7NneFe/5kbQoFklAzbDFLuEJXVGF150Q+aSFuw4BL91FjAGGHJCFoEFSQq4Cfc4UbLXkhw7a3Me5X2sPVOq6Q0Z9vYr6dw+QQ1xqx5APdsgoBreaBoRclZ1OKq/JFfO50l+ZhZgi+IFXfT1hOXVpeAi/a6Sj77TaJHkmoA3sDRMMTe3xpVmPUEC9uV7X4yF8D5DiG1jk+H1KUNoNz7n3XmfaIkAp1Sr//QIA8bOWVt8di7J0IwSyf9ZSYJrkyqPsgBYWZJuoAZJThmihwitumNT8VAoxbSZwGt9YKXBYZv6XGDzCH0Y1qhkRyP+wNmhaUE+PeljrLsJiXVqtCzj3tdRedGZFfvREe1ZNwEgwM8xCJM7WsQRaTS37SBFCf5XUuLaGi6CM4TGaLQGz1YI4o1Cem3wYMMJvTEcFAw6iA+NbXIzGIw611sJQosCUmhBrhGVR5YjEwaO4uIwQiPWo5d1SjDWhPcRLAmXYfa8oM2zvbbZXsmeNAuIDKhFYLmx/n50ugOq7As0ZBi3I4qzvHFOnEy6ma8ry4SE22wTwCsyCJfe4GuIdW3EmNn1LwHtKf8OUS63Di1IQP03gS7gmVBxX0JTO333E0FkVSPG2+qdAq0NkADaHFFtTvpSMQ38pDLY4f1F286467mWEpCUrHJ2Yffm45VuM+pp8xzhsUAFFT5kmisqNSedNZSuLqx0yicNKmt8uji2qFzh/x+9Z5yVxgEgMchkjJ6Ad27wXRy4hDB5Kz1VXcnm9alylrLIszMoaq5Y0piYyXr1DbTnP66DzakF7dvxYIt3lZiR3FBTUirKNjRct356+W5abPtLP2SIbFQ2BBKzFD9GLCoQ8i5RvlA8erjN5yL3A2xTO1rQBpnOJ1lIT8yqtwxGp7xSFSdG/h0oDl073mzHCRStZKcYdD8Czq9XFFmNYwgK/9TPr3BeJFocsFo0yrsWWdrTZ7jrGnEYR3JS5vk/GTZY3J4ectzQ2c+WbDXx1mjZRUrb4eCAsSpCjhfe8byA0YBxYvHa+G7lgNzeC1H1z/etsAEbP/xH8K+ct8JssDKwzF8Vd3v/Z/LsC/nXzcxnx5TOjG698E8ND7SZQLouhPfDE9fO5LPrV3RJPwW8qsLSrc3/+KxLwQW6ZWJ+6Z1PlP6+3ufCQRDK8WS6XlfIl0nLwJO3R2ZQ19cJ6PY2eDoPZywUC96FCOsmWJQRHPHs35lWtRB60jlkyGU+eAQVmx6/OVEXi0yrQ1p/D8Rq90+8W7cQ6elWmldOc+gqPqNd9zSPG5CFw1pXK2WNZpyP8jrzHVwKcrHM4PKuPYlVBwWsOw5soVrIaICNqxFdoUEaLdv6eN9ipnpUL0oVnD+YcRBAT6lhq7Oatg13/W/tQP/0nqP/J7iS2Bd6a4VniCCjvXHRhx+ATBV0QCcHeZFYYtL90YU/YzA7zyrSwB0RQMp+hvAqkjPHY4t68amuAt1GH9uF39G2PbJox04usUXEmfUNh291tUJ88gDsrcvD6+Jkm7oxOa8XXriYxmjct7qVBo7aZNsWklH+e4nr8KOniJ++Wy+PaXTB1E8gElqxyLFt9zbyVnWAyBkmBJFVCduPPpH+OyE5QRdpeR+jz43AIkrYlBKISh3uzU9x2AhQPuTZwjnkDbgFbTvKx4OIJMygQFCsZNbZIBHw1yRRAZH25PmXK3R2HiXxlnFGKw2XapdIgkSL2nxTggBtrWOsABDw/xr2XEVXuVe1dzI8aDgilEeSB6u4qv9gppolV/5PwtNN0bmhmVkQ/RIsLWFdyxfzOokTJaxBJogvKvbq+y9TB5kTVwOBjIuPsH2/A78hnuwmFaWJchjW9JZuIi3SVLs2oJKsO83aNCB68mk9SP+sqax73Dy2gcEiJkD0YaJbEQwAgYA42ER4EYLT0i1RkxaAV66tzQPJhpqDhnU4I1zAlzB7fsrkeBHHn1Iq4VrLGE6UcbKKfOTnixw61wLTUq4IWSBqVV/E14jwXMZ02uxrQhUOMIrMlB/E4gCppFEML/HKYXPsESLJRQ3d6Z6qGX49I9PGXREZyOzVpc7vx42bB2gJluq1pc4cJWg6GNnyf+K3PDQKJ3ONY+Wo9xWOMUfzg6TIYYzu0Kzd/W0CoM7tcLUb6Xtp3ZJKonN1LYl/bsWj4AbYmfwta4CrfY/wuSnrV+U+BcwHc2qsmUyOKSQUfE7Bc23F573b71EdHO62PcI19IgHux/UBCL1sRRiGcSFv+L81E6BQbg8KjAkrC8USajmUThEx+vSpv1QLr0JBgpGaJ0PN8Q7YbecK/nDxKEbmzI/1DWYQCWyOFc6+Y8/4XRrAAAmzAEkh+X2vkwCIx5RzpcNMm3jU5ircYLiD4CYy5lU0+LRxLNcPxpo8lgJi9LEwHWI3DXr1I30QQwf2fzw1K3KWzqZP/l7Mnidx07ivnewXwxmshib6dqq1iqYIp7oytnaKWDvRvj8p9gySnZBFMMu2RYAcv41a0BEF9d2h9VdzYB4hnfys7BvrnwLJgrNpkgR3SpIKLV3VU0J6Zl3JQSypk4TAjL5FJv4du1Ykjjufj75fZCX/ZVQ4oiWIfaPP+cChtWpFzPQuTzoz5DGz5ifw6kycSESt2UithtyN3I+nRpV5yz4L4bDYcn2eWXnA5j2Lsf36EXLIrlTHnvaYoK+y/FLigAYfeZ+tD67IHuRuMzZS+QDdch9Qbbbkv1R6dHDV13ZtT+A9t42LAt+JLNIOxws9i4XE9fOhXsnX0CA70iNV2Z4JuRJeXjH8Sq0FHi15ywB1NEmSAJW9+xh5d7pYI37SrvMRvINZck2DSpKCpU2exQftYrx+7ErfPJF4JUQyLvGwu+ftbiNb1VxY4VWmoFfpTtThjqQ2e+/nesVr1/6qMIuzaUcuCb49rAVSs58AyRsitMfGdp+0QTud/QsboM7+JvUbjogcNeQFMAEjL+QKx32Oel/zdUVJeG9iKyF4G9LSzyV2kB8KpobGt/H3bF7EOSMpFGeCxpmUvplIVJZTcwojfAo9NlR2hMNBneg6ukhrDs4LHTubeHPBblmu3wBOCdGnVUIAYANIpIKstsFm8ASxFnf6DrrTDm60tevqGMUkhAaJTMvZRS5nZQVg9faPnUVA8Xh6ieaFVTVcy0n/46bj4rdxE9alLshv6/V3tyQNXlv0vfBBoEx32ZonrNHS2T7BogbHXNgyWcITcOR8P4uoOP6hTgBPn5Hw3KZn+YzWEIR11RHJK92zzxO3ZXvzyBrruPJXmcqZZIS4ceJEnteX7QyrtXsQxAWpqwaFqvXZsmVpvgLCbiOQFfHi0jSbCV6LuLoXhiqFGb3ZUsTA99VFmpHFw8b4I9qDlZK7Z0j4FxWdzU2B68G3vtAW8I+TcYJZ787ibPBwnQFkVgWxAu2HbrfdyUGGnUeLvdl9RluFV/k12n9NjVchlqtmAwEp2gmf5l0RW4Rf3uFJhQIfQPnyo4U23baK3dYhXUS37BefYC0RseGggWYzW2J3VkPcp8BCdN/+c8e6MeZcrJ+gVqB/FmKei7VXYyzBclOlUms66a18SLkwBGi9ytby1w603avs8eGr3fh5Xu5FkCYkx+5LM6LpYvOqivLSz5RLTg+DaBuKsnHP+unlVCC5tvm1goyJmTsTl7M9+nfP36UBxJ5e9MnDai65Ju5H21UoKLaFXHN7R+XjYlElRLHaBfsjZwql2dxUdB5DkYj7loa6GWX8Twdtvp7PAZwtVddmVDTBJM48mxSQYXqqYIxRuQ1f2S32bljyAuieocaHh1EnWzxhXYX1smQOPnigfSlxRE8iwaUdDCeQcEOCtqsdPo3zqISQTJCcL2/2lzarYE1U7QVP3Y4Bj+/4iXXaZ3bPhv9mWJQY3fACCsuKiTCaQEMAA3w8xXEd1f5KBkwz+1l1gxqJtpl1f8V3xHqqHPkRsTfSXwrpuepto2/Zsyvssgk999cNn1nBBItxlpVJKbaFcTFFdgU8D4TkNDOeSCnbet045S53gGfZ0KlgLLpBXwG8dLPZNEeT1EaF+OcnlJBTrxMoX1R0k4ZQNg0CXwYMRq7FbAhtni6Rcs/B5v+D/uH2lJQhTx2FjAzCbFKS5P0ane4n2SvjWJlG+CrZmyNKxeGLE8At/rVQzbMhsreT5YxBC2SKjCzurjPnXvuMjaaO1sNOl4ToDe6NSLT+FtczAV4kEAKXov40/7ZvLv+TKXkZKR4/7jrjZ7L/pr0SIJzCdkIdJQsukFU9CBa2Zf+Qa9zSGp70aZN4v4pjfjS+oMnr8MbxHegWVUC0AtxqPT+tHilrJi8kN2VUWYVLWheoM0vUykcATSgY9hk9sIyF4N7Qm5kihQOwUkPgMUQl6wj55Ox4mWcc+Q8s+ohCGdG0tnqW+K7g5VhzuLO7lt0ggPrqZHTxGXDn7j3ZI7YX53fh69ip+TY38cDei1FDodW84Abc1Zjz/lmiodwvVYcIks9RLdNxcM4ozodfuaiPjB1jDHOgGEdQWInpK3QOvY9wflxOWGs5J5/jR/70zT2EDmhTGF7RJTUTcN0ojqjFyrXIdNWwQLW2aFgIUtqGusuRMwiQ9YC0ayMHviD218NiH07FCBoC/vniHm41HwZCAEOFHYhfwwJVg1Jd4lTsyVKFmhbbZUZy7ZhbimltDxClfxZJUQXeRwCdPwZiLIvuhtsm6XNWPtWyZnjWYlGiLCL2FKyn0VLmpcvWnqTACqByLEf/t2wVzXja8sAwhUHTj9BuZTr6vkw3jzt/dmNq7q79skZe5o44V7jOlVPQ0wyeCEfjmYhxXAWqV/856Hx1oV1xGIRyOQpJvJeqDn4fjhPawxevyip4uKy6Lw2yP2hNtr8OYcfqdQ5Cz2bQXUxyoZ0hquYluc8eed3TS4YHskVbKWockORD4i33Cqr3adteaP8hF2dVCMlhmTmcnVPWYv0luXYBer0ClcIMSXZmiiwwcO3aKHt3DqIjo8HpsBhEYeQ6ERB16bJjq87mfxJDRdEvut8vr17RJr7cC7whcHJVuFRG0a93NJ3HTG/vwyJitOYkEaJqMjfEMs0db2gyqewt8x+9xFYCWsBXpkg7SkJpW6Y1aoM29AOtXvc785loNIFLw1D4FBY6jtlYUFzh/jEscgDhY2CColKV/fSslfe4SqSRgjlF40h2y6nTN7RJw0xpJhwNejIXXIq/lD+9NiAoUqA7LIgXLZm0xaRH4T+kly+QOl7IQJ7nZGkbtz2fExilWcVsh2HeVuVKRLU1GUVp4PD81Dz89kWSIHCP33/DOWVLaMf5LvD2bYII6UjkHoh8I5GaQE4gwS0GqchKkzIJF3RyZ3CEliDztyzxI5zaeqsEvMfAw4RVzxqs4TvfGKkLUKG3knZrc7IkdO1ogwdC6YOtLa99LcvoZNL8AtzVMijYppC+GK6487LeB3dSi19fSna7Umq1HsbXJITE+1q1045oQTMyPLvMolxWBiUZK3yhuKU5Z+zA8Od5+H7B2qddos6eHspys37ACapsiOQ8m/BgEo4hrGl45SSYMIsAg5CSwW28ONM2V9QC/ofaMxAMqPR3dj6cxakkHIjPX40t7F9pz6Gg++CnqT7DHpj8Eqw3vKsBYDpBdtMIXYKJSoe9D0LaAx6ouAbqmILzLjPy3WxHMhLvb16FkZxmMtkomT01YhGBzxzKyTfx/v0NgvTcl8sA60VYxo04N7S097HajJjjsJEiNcFeiXbrO0KLlDCne+j0qZgPhmeS9n+7EZeujvcxJ3z7hwVzqEHFHloNeag1IagZqrACZQJYupSO0PBZmQsp1GMUzkwvM0pcvFdKPSNwXoAS5qDVQqcpBFywQZUYJqRQIR1JDH2uM3c+Yq4w+7jvyeHCKp5Qw9qRb2Jg7Lm7kscaenbpFvuDXKbBlOlwEfsZtNtPgIFnwdh2261s4nw4bvDUYvSEzf/n6nhJ7iV7gN7ktnew9mmcZP8J09867NzKdB7oHWcITzpHYgNa4D3LYhUwdU7KzArCim+m3cq11RrUasGm3D2GvX8sddrxghT+igcoiPDEO8Q9m3lg57q+0C2NDtxcqJOvazrGQKwsSxPNw97FocMU8d5/D0L+//Y4DVYcadKWuhBjggcKfbbwqlqz2hGDkpsr8b8c+MJl6Ff2iHwzL1R/vjMHegR1rs3suZ0SBj4SENqzZ22mbN4J1PK2KbLJnqF1k7LdhWVa0x7Ru8MPRJAZJMjJKsT6khSjuXdoNpaj2x6JC8wqxXnSuM7bYvzaERknxiUyABL0Le9ZLVlEHd67uy/DSWZ5AI+s9nckaoTB41FXUxjD6Db667UdwHyQctPfqe/yJ+ZMacm9bMXjWeLFDqP/E8vfDZ35r4l3QzRNcPSXrT0LIjoQ0FDW6V/yZ5pzhhC8lGhpkIlM4IwRDTC1j1TxRmksi8PnUWeelmBEHRU+z62DQJMd8rc8Bu8tPLTc/Uu4T+sjJGgOeEpEjENGBgZcuT2ndezYUGyhqWlLTgNXEr1eenxcN6OTl7LnAafQf86uXIz4Oi42N+NAJMwzGyymkINCRb0udcjLz9PTurhzBSbwui47gkBFHHNTJkCsx/20+OcDrgFXkE54a65djQJNj6KmguAabitADwsuHFv3MsLq5/1fh+h/ZmM9whfbj3TMAe+cI4QlTcuS+oT0mshAzTWxHzuZ1kHw9w+GxdzZL+aV2a+DKLPy2EAJFOnQsqaUoSkplAYB2kM9WvwvtqFVnRrhmIzINwzjw7KJoi0ImNPfKR6KEcia8RgXs1N1WsbiSis6buZMY14Cu0QN1830/7sG2TaBoOqqdSRO0KGmc56RJ9rhdXXziX2gc+V39x5zETbP/nfW+bApy5N9LyI7r5yGQwhq578MpZ0M4MXa5J68NQR5kHtAU0sxlXE/ttCfAOOu4hmiX4rz2u9q/oYdGVKYXADlV4OX0EU1CVxRGW2q9YoezS0iL2w7TVP6PaXxniiNcMXgalOVXul28Y60XorHxLjSZTCGucfHJ5Dps35H4v358Ao6594YGym59cOC3eh5M6rdXGMRS2ueOdC++EuSfNDZLULCip0+JqmYxXB9OK1u1inIlC1dedyz1L6YcJy5E4HHj6TjbZc1pjRqGJus54DPO5BxxVyx94YDFfH4WjIhU59gHip2iFtV9IOyu8FFM6liKliwEFkCRVcaTjklaq2ofxgeojn7qLSkXKQ6qMuiXwLGA5RrQDQiWd+CAai83YXfANny4EgU6YkVOazWGMqcVkd60brO1lY6XjTm4nOMCUBwbZlAU4lFx2hfX/Ph+ST8USM+75lG3H9Y+xxwQauTqH36OP4tbUZkExFac5T4dxDwizemxHopQQpRVA+WKYfupZGBWqqtu4c6Ce8wnLFo0gYBDT5RCqqF4PSuAhtikJhJKmfDodKZ1rCFsQywaWOJyp4SWEgp8isQgNpYPcsztsGxw84aSZSPiGTSeIEdmionmyNTipAU0BfO4c1jRdqfz+u91MeroGzf9U9rQK5Mxytt7QEsU5V0RJijUuLN2juU7/haLHYIPmSo03fW6CHd6FRKTVPIL/F1eFrJCfLo5kN0wboSmCCUbb0Q06MTlSS4r51dGxPMbWqmdNy/AJYC4ZNYLfdFYjTAkVi3Y1NoyF/g7RFIpJSkkfDE7bcXyex2u9r17YMDajMH2nHBE2NM/CM9+Ydk64ewu+lSVfTsrjPmpup9X+rUdWzgon2rmUM9DOXOYleEXoDvLzsuyiWCv7UzEYe9wDf1Six45p9b8/pDLKFpfAVqtuzByKNn7UnlSOfcOCxBOe9Odp2rf3LTnEiI/dNTPgphyvcvQWw5V0fXrHrsuwNyn3yEtD7dPILzwo+Wa/T4uXGp0yxIgjDgrRkfSu+GPuc2iMmDs7YmO51A3ss60FPFsbwKB+phMql4APySB5yf/h1ooYtqvMvv5IC46atWd58LgsrZvXafy2ffGs1wgBbFclqxjsRHqNBy4ezGmWzHaSEf7+1gzTRoxQUFWrZPKM62+/iqDkpHeBjGMy8R4KSAMH/ZM+Ty0AnlzpyQepXicl6JYOiCqYC+X584g5PIeIA/6Kr4ITp5BAPzVjAm+vVA1vOzTsWqWA00LGheIfeBu/imD8+RG6e0Pix9K7ieQEtIFKDe1h36AaiN2Wo/Z7n+EK5BXv7GehBi43Za9M4hjH2goqgEsmTgicET3n444yCVmVOQgiWoDcrOgZBaoR75lRcfVUAQbiXn+MCaEu6M1kHCVVJ0BGXASjrtjML4VHXgxM494y9aD1a3rrcfpMMY8xP4+bXNdPILVywE9VCkWKehkCnliLcuruTSP2Eb0kgTNVTw7Llnquh9KqygKSFLxngiB27COdzGgNdRaRvVDGkkFQKJceRBW9wh57PytzCTBfQc82cVC/GfzMXDAJDP7T9XFhoZg5hIgWWiMNKPXCrAfC7Svnlow4dFdPXw+kqrUrczvsUBJYFe38Su4X5HddRwmxONTZ/dirCuXbqetfPnzHFdr+RgAh6TBcHXr+154/vGvC8oodzq0cNaUxnJO9n+/PDRhGI5QkJ9oXZlfljJatujXBRkTR3NhxRdYVp5Tvh1RVWAFYxJY/qTIEtRvjFxK8c0UmfLI2gIKgOQ7648IVfcXsuFvz5B6zzP2cdyuUmxHG6yzHZxPI0Udhdpunf2C0LnoR55YIbDt7iD1tJzx23is18PW7cdqlVBIc09arXB+0xSwoXPtwG8DgAPCbBEIIO6iTPqDDw/aCQHhGf0C5gwewncMQ/7XZR5zHLhRHTrtNVIRcjgdttiaZsRY6U+yr+QQRfLAAmkQQbwn3VzFL4OxlirALq2ubJirPO2BxkwNrvE1xZH8VY7xhNa/+uJrB8nzTsMvhMByqn2rGjec3uDwsshKDFHv0kA2Kc6F4JC30Z9rx3M+kVqndXjTWoorV2QG7mWp2s/t9nX43kZk8lCsF5BLLW2xJhqavn0iLsZakXptxzj1ltCdYeW3JQKQ1QyDTMCICo+z7U6oB9vTQ4YSlrFR+QTt7MPmgbV0NHOdxYG0siNNr2p2amu4CmXbnMOJJtv48I30p+860Piw1J6fQ/T1n822MdOMB0SxoOrZ19y5SkSVFS02/2zM6HadjV6Br3VR2op6APvPpfiNBcdu7DPcdgVMiUojKO1HL4lVgeN/0gS0qsQdXeSEG4Sr4Sgtz4AiJH2wAzEJPqOB5h6PrE06g9gFTDezRMs4dVXr36r4jAdyZDHaxwyome/EAEUSo3i2uDHNiesG7pglWAIn5Oeuyz5khqSKhAtxxlxZBguPZRQPKoI94Q1ca6s1q7iIQUVsNuLM9XrNv3s/aIpBF2X2Grum0drqL+rIyM7jWTrcgBrZb5fOKUCeD/mDSXK/8GtnI3eXXDAeG71Fd8Vbj9zYyMlm3RkjHKFJBWZZdDrkhNrwea0el4wnxGgRPlOm2oQFgxB7gvKHcOY5Y8iw205K91DyxiUShmLDfdWqBgN9TBoDIov/qQ59fecOAwwMVZnq1nmdoXb4rSqRFoI+FuEj9MXQxIiZmNXtNmppSssoy5LBWJgDLIEmuy+XmSd2xtqO8X8LnkWiieAwnzmg/jKdB6WccfMUt0RsniNiOLfiHA7HM8vAbxCTOpZ0cAUlEuOzSuxvnD5nnHiEntBadlN58LMmoN+2omjaOl7WZRx8roHBAYxwtbv5JDbT6YPfdabDJMogJ1LgBUa+qBzIoCJEDYVIr20Ot/OtP/IocCnI0P+yfrTfhEvpSy+y+QwJDD4bsTCHxhwyGudbsnBn8yLebFTL0zyP+YLdMgvkorGQ4+dPfzSsWt7mnzmyJpDwFb+/8RZOeqOsS4PJHxeXBsEXyUtgfMe1bp7/0GKHhTuuwdmUG3GvBl5HoF9spKQi6DTzC2rgmNTx5ZU5TbwGGT0dVjdhGkpojWR6TwRf81KHm0nVrazXL9TkRenouR0R5LnPbFWOh++yJE4I/nGTmbis9w4/qVamtZqCEwqcorl8PYhxncr8jWT10XOiXrXU7600CuUJQbfGcQdTEzDfiwjLaenj3ILKK5gBUecrvD4JZnULFLiFnfbiIqhS6Eo4kuBhnemp3TZCpSGN5T0jkgCf3jX7oKoukKTkXs5eMH7qJ3yatiJxzbg5mAryHKXYbpQxq2E70Ypj3BChZkdnzp7f8lJDNf6zPG9j7J8ofCgQTVnlRw+5YAWk8LehupGEZk49EaIFY1WYgROiaV3V9kuAk+r80Es9vQMNhaKJ23rGKcOOMqZ8+VI2+bjy5+U0n47ObeApCqDOZ28aJVsJoetbQ6dYySHYmrdq9MY6k+myja9TLefYiJtSuv/FI0f005vg4mpUzN2Qr+RFNmkciI6tZxn/rQ3W/msaj3EqWFonVuEv1HU6IAlG25dBKt8BkZ8RwCQmAg+wp3ovv41to0QheWwnir+75/U1HZ5G+40UjzUvOv41gV8C4z0GrvXbiRyHL/hJyoqPZhxzbOtGeQPcdAjdn110eOVo8wJfnja3ECfik7nl01BfaYfbNfeOwSVou3JxjfNnLYrmVEQusou3iyhxNm+KSp6LgkAxd7o6a4fbGO7FgCIsk8LPReEYg/FJJYevlX1/dfaYTvh53ou+e+fGygzSZe+zyX4DE4Z1OHR85QKCTJaA5RkMQveEUqu3Ul8URUGxMS9/hPf2BUiRViBhEPGGgI5+/adybVtpWgudAiprTS+B++md6U9k5i0M+Lnq327Yh9AlHpr1nW1btWRTX8zqAdLzfE+Yf3YxpJFARIjGI82SoqKzGwdMlZ2h6LpSbsmWfqw8tpMjo9h5+asiAG/Rjhm3Mlss+y3YISXYqFvqMVOL+WlLgODi8H5sbRRq+KwtFxza7wymFvHfkzRBCmb+Ji7vYkKiwM1nNyTX/YoTY8SGIfLo6d0JXP89xVXLbmS3OMXSyWc028G8J+BnM+jdZE/OFhUwxj/rZtujK+/hTGb8MkHaELoxDqnFE+E9Dn2C3cdwC1XcZ7m3uoINSbNfRlI/DGuSIeOhtmbuB4Pg85fDZQX0TGrQq/f3FR0pskPMa3G6jqFssHcPTQCUXSSJILAYOxGRNtA1sXtAOJC45zaL2gtMBVxFA2sedD3T4icFrGd44xpu3tHJa8eEhDsNvpnWyPYj31FzAhlKgveq9MbDM5KLbBJIvyDWTifcVJ++NQmdIqVE8Mae/JL+DuM7bMbeDJWBFd+qpCUTfzGZ+Ba5gGGCMYA/tltQqw1+8kLHEoxpMkAntvUxUAvXMqoZUqlE7A9NESVoyMO/yzajIHgfGzclxRevNn+XgD7LbuVZqzn3aXuAZRmAhxrxw57ybU8Wb0zy9wTNME8f4mS7n/9rJrxsRitiaDVzyOdlFxe3LYj8neouv5y/NHy/80kefo+PHLt73SkEC622UGsb1J1QjFKOYrgslEmSFFye43vU7O5iQt0RtiGssZEIJjuBkEF3VMiQTsWZsMyPmj108bWeovPp3f30Huwi2xqKOSu4DNfzSJV2Z9kYPab47YsdZC1BCN1iCuCvNlViWDwTx30Rlry70SXjBndxhae16ozfQCrCsrSC8TtqGLy3KaV+PTYfipHlTAvUsSHPK6B4A3DlVMDxfnhP3DeFYJWXrFNmaW6bYzQRH/qNIyqkSaJmDeFeRrnR1lhs98jhmC9lj3nZOORTE1rpoXn8FmRfrpSJ6mn5aGlRc1YS90YQ5rcaUGJhs8OTrI+6JTlGU1xDD1PY55FfkpO3hFLhNohffY0JoQEoNtr3kWzZ0pO5x4t2x4GIiFgVoJje5g5VWQXJOvcR9+VK66Kd4i8Pjq44SiSBWVn1rdYrDcA6kIuG4dWPPwny9tZ87k1roD9bRu6o9PafRGN8+MQRos2QSUIp0DGuZJU/37omnWY7gSWUpy8YdFkidBIWIBKVEg6Rb9R4Ry9iLx1gVYD8m0vtfgYBzlXmL/UXjEHXVQalEgS/XYKpRJhRMrMA9dfPyLewnYAKBACW5zS1RymYgK8TQYrvpGvXER+YnfcnlHSw9qxVpjUWTkQLiMQsm5MFB466FHZn6vWTzlCgAGnAALB6R9yBAyXHVqknCVWCqdwoG0LnltNYVPywHJMpuhA4DYnB8qLFeZ76nIY1kg3nSopl5TwaM6R8QYVv1+xn+GvH0t3Qo0FBEbZIyKjHPlTPsh1Lztrr3vKzIssTb37LRRq5JODn1o4cnQ66mJPVx5gjAY7YwjgL2vXDhbdjjByEMxhTXL0Vt1qo9j3OXmCW1u2wNbRfoDZVI9pQ/XSdK+RAAAsqz9SmlUzii+BMtw/HTMtq+AHmc70tqCfAaJe2R/cZpPRC+wx3kSuItnB+n3iToYoIG2J5QtAqmBVFaUY0HUNcaSHAo05jgEo4wZK+29tNpy6mZYt0yJBzvBYAlpgypWVF2D5lE1gVu3pebpLyftzaXB0R9E0CAUk40vOPUo9cnAwSrwoTVZWzJ1hG4AAAA"};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S8.T8.C48.2D1", DONE_ID = TOOL_ID + ".DONE";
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
var SAVE_KEY = "ch5:" + TOOL_ID, SAVE_FIELDS = ["i", "si", "tries", "chosen", "w", "hintRung", "hintPaid", "closed", "missed", "revealed", "points", "score", "results", "firstTry", "visited"];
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
// TITLE: Rectangle Maker
// KEY: rectangle_maker
// PICS: hero_rect

/* NCERT Ganita Prakash Grade 6 ch 5 "Prime Time", Packing figs in rectangles / Rows and columns are factors / Primes, composites and 1.
   Learning object: a TRAY OF LOOSE DOTS that the child packs into boxes. Set the number of dots, press Make Rectangles, and every rectangle (rows x columns)
   appears; each rectangle is a PAIR of factors. The child lists the factors on a number keypad, counts them, and sticks a coloured tag (prime / composite / neither). */
Object.assign(STR, {
  title: ["Rectangle Maker", "आयत बनाओ", "લંબચોરસ બનાવો"],
  blurb: ["Pack the dots into rectangles. Count the factors.", "बिंदुओं से आयत बनाओ। गुणनखंड गिनो।", "ટપકાંથી લંબચોરસ બનાવો. અવયવ ગણો."],
  finishTitle: ["Rectangles, factors and primes", "आयत, गुणनखंड और अभाज्य संख्याएँ", "લંબચોરસ, અવયવ અને અવિભાજ્ય સંખ્યાઓ"],
  /* words that change with the number */
  dot1: ["1 dot", "1 बिंदु", "1 ટપકું"], dotN: ["{n} dots", "{n} बिंदु", "{n} ટપકાં"],
  rect1: ["1 rectangle", "1 आयत", "1 લંબચોરસ"], rectN: ["{k} rectangles", "{k} आयत", "{k} લંબચોરસ"],
  fac1: ["1 factor", "1 गुणनखंड", "1 અવયવ"], facN: ["{k} factors", "{k} गुणनखंड", "{k} અવયવ"],
  /* the board */
  mkBtn: ["Make Rectangles", "आयत बनाओ", "લંબચોરસ બનાવો"], add: ["Add", "जोड़ें", "ઉમેરો"],
  tagPrime: ["Prime", "अभाज्य", "અવિભાજ્ય"], tagComp: ["Composite", "भाज्य", "ભાજ્ય"], tagNone: ["Neither", "दोनों नहीं", "બંને નહીં"],
  yourList: ["Your list: {l}", "आपकी सूची: {l}", "તમારી યાદી: {l}"],
  facLine: ["Factors: {l}  ({k})", "गुणनखंड: {l}  ({k})", "અવયવ: {l}  ({k})"],
  legend: ["= the same box, turned round", "= वही आयत, घुमाया हुआ", "= એ જ લંબચોરસ, ફેરવેલો"],
  phMake: ["Press Make Rectangles to see the boxes.", "आयत देखने के लिए 'आयत बनाओ' दबाओ।", "લંબચોરસ જોવા 'લંબચોરસ બનાવો' દબાવો."],
  phTap: ["Tap a number card to see its boxes.", "संख्या का कार्ड दबाकर उसके आयत देखो।", "સંખ્યાનું કાર્ડ દબાવીને તેના લંબચોરસ જુઓ."],
  ruleCard: ["Exactly 2 factors: prime. More than 2: composite. Just 1 factor: neither.", "ठीक 2 गुणनखंड: अभाज्य। 2 से ज़्यादा: भाज्य। सिर्फ़ 1: दोनों नहीं।", "બરાબર 2 અવયવ: અવિભાજ્ય. 2 થી વધુ: ભાજ્ય. ફક્ત 1: બંને નહીં."],
  tblNum: ["Number", "संख्या", "સંખ્યા"], tblFac: ["Factors", "गुणनखंड", "અવયવ"],
  marked: ["Primes marked: {n}", "चिह्नित अभाज्य: {n}", "ચિહ્નિત અવિભાજ્ય: {n}"],
  /* the cards (task text) */
  tGuess: ["Guess first: how many rectangles can {n} dots make?", "पहले अंदाज़ा लगाओ: {n} बिंदुओं से कितने आयत बनेंगे?", "પહેલાં અંદાજ લગાવો: {n} ટપકાંથી કેટલા લંબચોરસ બને?"],
  tMake: ["Set the tray to {n} dots. Press Make Rectangles.", "ट्रे में {n} बिंदु रखो। 'आयत बनाओ' दबाओ।", "ટ્રેમાં {n} ટપકાં રાખો. 'લંબચોરસ બનાવો' દબાવો."],
  tList: ["List all the factors of {n}.", "{n} के सभी गुणनखंड लिखो।", "{n} ના બધા અવયવ લખો."],
  tCount: ["How many factors does {n} have?", "{n} के कितने गुणनखंड हैं?", "{n} ના કેટલા અવયવ છે?"],
  tTag: ["Tag the number {n}: prime, composite or neither?", "संख्या {n} पर टैग लगाओ: अभाज्य, भाज्य या दोनों नहीं?", "સંખ્યા {n} પર ટૅગ લગાવો: અવિભાજ્ય, ભાજ્ય કે બંને નહીં?"],
  tFind: ["Find an even number below 30 with exactly 2 factors.", "30 से छोटी ऐसी सम संख्या ढूँढो जिसके ठीक 2 गुणनखंड हों।", "30 થી નાની એવી બેકી સંખ્યા શોધો જેના બરાબર 2 અવયવ હોય."],
  tScan: ["Find all the primes from 21 to 30.", "21 से 30 तक की सभी अभाज्य संख्याएँ ढूँढो।", "21 થી 30 સુધીની બધી અવિભાજ્ય સંખ્યાઓ શોધો."],
  pEven: ["Which even numbers have exactly 2 factors?", "किन सम संख्याओं के ठीक 2 गुणनखंड होते हैं?", "કઈ બેકી સંખ્યાઓના બરાબર 2 અવયવ હોય છે?"],
  pWhy: ["Why is 25 not prime?", "25 अभाज्य क्यों नहीं है?", "25 અવિભાજ્ય કેમ નથી?"],
  oAll: ["All of them", "सभी", "બધી"], oOnly2: ["Only 2", "सिर्फ़ 2", "ફક્ત 2"], o2and4: ["2 and 4", "2 और 4", "2 અને 4"],
  oOdd: ["It is odd", "यह विषम है", "તે એકી છે"], oBig: ["It is too big", "यह बहुत बड़ी है", "તે બહુ મોટી છે"], o3f: ["It has 3 factors", "इसके 3 गुणनखंड हैं", "તેના 3 અવયવ છે"],
  /* the pill: what to do */
  sGuess: ["Guess, then pick an answer.", "अंदाज़ा लगाओ, फिर उत्तर चुनो।", "અંદાજ લગાવો, પછી જવાબ પસંદ કરો."],
  sMake: ["Use + and −, then Make Rectangles.", "+ और − दबाओ, फिर आयत बनाओ।", "+ અને − દબાવો, પછી લંબચોરસ બનાવો."],
  sList: ["Type a factor, then press Add.", "गुणनखंड लिखो, फिर जोड़ें दबाओ।", "અવયવ લખો, પછી ઉમેરો દબાવો."],
  sCount: ["Type how many factors there are.", "गुणनखंड कितने हैं, लिखो।", "અવયવ કેટલા છે તે લખો."],
  sTag: ["Tap the tag that fits {n}.", "{n} के लिए सही टैग दबाओ।", "{n} માટે સાચો ટૅગ દબાવો."],
  sFind: ["Make even numbers. Count the factors.", "सम संख्याएँ बनाओ। गुणनखंड गिनो।", "બેકી સંખ્યાઓ બનાવો. અવયવ ગણો."],
  sScan: ["Tap a card. Mark each prime you find.", "कार्ड दबाओ। हर अभाज्य संख्या चुनो।", "કાર્ડ દબાવો. અવિભાજ્ય સંખ્યા ચિહ્નિત કરો."],
  sPick: ["Look at the board. Pick an answer.", "बोर्ड देखो। उत्तर चुनो।", "બોર્ડ જુઓ. જવાબ પસંદ કરો."],
  /* the pill: what the board did */
  mMade: ["{d}: {k}. Look at each box.", "{d}: {k}। हर आयत देखो।", "{d}: {k}. દરેક લંબચોરસ જુઓ."],
  mOther: ["{d}: {k}. The card needs {t}.", "{d}: {k}। कार्ड में {t} चाहिए।", "{d}: {k}. કાર્ડમાં {t} જોઈએ."],
  mCard: ["{d}: {k}, {f}.", "{d}: {k}, {f}।", "{d}: {k}, {f}."],
  mNo: ["{x} does not divide {n} exactly.", "{x} से {n} पूरा नहीं बँटता।", "{x} થી {n} પૂરો ભાગતો નથી."],
  mYes: ["{x} × {y} = {n}. That is a box!", "{x} × {y} = {n}। यह एक आयत है!", "{x} × {y} = {n}. આ એક લંબચોરસ છે!"],
  mDup: ["That is already in your list.", "यह सूची में पहले से है।", "આ યાદીમાં પહેલેથી છે."],
  mEmpty: ["Type a number first.", "पहले संख्या लिखो।", "પહેલાં સંખ્યા લખો."],
  mBig: ["Two digits are enough here.", "यहाँ दो अंक काफ़ी हैं।", "અહીં બે અંક પૂરતા છે."],
  mTapFirst: ["Tap a number card first.", "पहले संख्या का कार्ड दबाओ।", "પહેલાં સંખ્યાનું કાર્ડ દબાવો."],
  mMark: ["{n} is marked prime.", "{n} अभाज्य चिह्नित।", "{n} અવિભાજ્ય ચિહ્નિત."],
  mUnmark: ["Mark removed from {n}.", "{n} से निशान हटाया।", "{n} પરથી નિશાન હટાવ્યું."],
  mTag: ["Tag stuck on {n}. Press Check.", "{n} पर टैग लगा। जाँचें दबाओ।", "{n} પર ટૅગ લાગ્યો. તપાસો દબાવો."],
  /* right */
  rGuess: ["Right! Now make them and see.", "सही! अब बनाकर देखो।", "સાચું! હવે બનાવીને જુઓ."],
  rMake: ["Look at each box: rows × columns.", "हर आयत देखो: पंक्ति × स्तंभ।", "દરેક લંબચોરસ જુઓ: હરોળ × સ્તંભ."],
  rList: ["All the factors of {n}. Well done!", "{n} के सभी गुणनखंड मिल गए!", "{n} ના બધા અવયવ મળી ગયા!"],
  rCount: ["Yes! {n} has {k} factors.", "सही! {n} के {k} गुणनखंड हैं।", "સાચું! {n} ના {k} અવયવ છે."],
  rTagP: ["{n} has 2 factors, so it is prime.", "{n} के 2 गुणनखंड हैं, इसलिए अभाज्य।", "{n} ના 2 અવયવ છે, એટલે અવિભાજ્ય."],
  rTagN: ["1 has one factor: neither kind.", "1 का एक गुणनखंड: न अभाज्य, न भाज्य।", "1 નો એક અવયવ: ન અવિભાજ્ય, ન ભાજ્ય."],
  rFac: ["Yes! 1 has just one factor.", "सही! 1 का सिर्फ़ एक गुणनखंड है।", "સાચું! 1 નો ફક્ત એક અવયવ છે."],
  rFind: ["Yes! 2 has only 1 and 2.", "सही! 2 के गुणनखंड सिर्फ़ 1 और 2।", "સાચું! 2 ના અવયવ ફક્ત 1 અને 2."],
  rScan: ["Yes! 23 and 29 are the primes.", "सही! अभाज्य संख्याएँ 23 और 29 हैं।", "સાચું! અવિભાજ્ય સંખ્યાઓ 23 અને 29 છે."],
  rEven: ["Right! 2 is the only even prime.", "सही! 2 ही अकेली सम अभाज्य है।", "સાચું! 2 જ એકમાત્ર બેકી અવિભાજ્ય છે."],
  rWhy: ["Right! 1, 5 and 25 are 3 factors.", "सही! 1, 5 और 25: तीन गुणनखंड।", "સાચું! 1, 5 અને 25: ત્રણ અવયવ."],
  /* miss */
  xGuess: ["Think: rows × columns = {n}.", "सोचो: पंक्ति × स्तंभ = {n}।", "વિચારો: હરોળ × સ્તંભ = {n}."],
  xEnds: ["Do not forget 1 and {n}.", "1 और {n} को मत भूलो।", "1 અને {n} ને ભૂલશો નહીં."],
  xPair: ["Box {a} × {b} is missing. Add both.", "आयत {a} × {b} छूट गया। दोनों जोड़ो।", "લંબચોરસ {a} × {b} રહી ગયો. બંને ઉમેરો."],
  xRects: ["Those are boxes. Each gives 2 factors.", "ये आयत हैं। हर आयत से 2 गुणनखंड।", "આ લંબચોરસ છે. દરેકથી 2 અવયવ."],
  xCount: ["Count rows and columns of every box.", "हर आयत की पंक्ति और स्तंभ गिनो।", "દરેક લંબચોરસની હરોળ અને સ્તંભ ગણો."],
  xTagP: ["{n} has 2 factors. Exactly 2 is prime.", "{n} के 2 गुणनखंड हैं। ठीक 2 यानी अभाज्य।", "{n} ના 2 અવયવ છે. બરાબર 2 એટલે અવિભાજ્ય."],
  xTagN: ["1 has 1 factor. Prime needs exactly 2.", "1 का 1 गुणनखंड। अभाज्य के ठीक 2 होते हैं।", "1 નો 1 અવયવ. અવિભાજ્યના બરાબર 2 હોય."],
  xFac: ["Which numbers multiply to give 1?", "कौन-सी संख्याएँ गुणा करके 1 देती हैं?", "કઈ સંખ્યાઓનો ગુણાકાર 1 થાય?"],
  xFindBig: ["Choose a number below 30.", "30 से छोटी संख्या चुनो।", "30 થી નાની સંખ્યા પસંદ કરો."],
  xFindOdd: ["{n} is odd. Find an even number.", "{n} विषम है। सम संख्या ढूँढो।", "{n} એકી છે. બેકી સંખ્યા શોધો."],
  xFindMany: ["{n} has {k} factors. Need exactly 2.", "{n} के {k} गुणनखंड हैं। ठीक 2 चाहिए।", "{n} ના {k} અવયવ છે. બરાબર 2 જોઈએ."],
  xScanNot: ["{n} has {k} factors. Not prime.", "{n} के {k} गुणनखंड हैं। अभाज्य नहीं।", "{n} ના {k} અવયવ છે. અવિભાજ્ય નથી."],
  xScanMore: ["Another prime is still hiding.", "एक और अभाज्य संख्या छिपी है।", "હજી એક અવિભાજ્ય સંખ્યા છુપાઈ છે."],
  xEven: ["Check the factor counts again.", "गुणनखंडों की गिनती फिर देखो।", "અવયવની ગણતરી ફરી જુઓ."],
  xWhy: ["Count the factors of 25 again.", "25 के गुणनखंड फिर गिनो।", "25 ના અવયવ ફરી ગણો."],
  /* answer shown */
  aPick: ["The answer is shown in green.", "उत्तर हरे रंग में दिखाया है।", "જવાબ લીલા રંગમાં બતાવ્યો છે."],
  aMake: ["Here are the boxes for {n} dots.", "{n} बिंदुओं के आयत ये रहे।", "{n} ટપકાંના લંબચોરસ આ રહ્યા."],
  aList: ["Here are all the factors of {n}.", "यह रहे {n} के सभी गुणनखंड।", "આ રહ્યા {n} ના બધા અવયવ."],
  aCount: ["{n} has {k} factors.", "{n} के {k} गुणनखंड हैं।", "{n} ના {k} અવયવ છે."],
  aTag: ["The right tag is stuck on.", "सही टैग लगा दिया है।", "સાચો ટૅગ લગાવ્યો છે."],
  aFind: ["2 works: its factors are 1 and 2.", "2 सही है: गुणनखंड 1 और 2।", "2 સાચી છે: અવયવ 1 અને 2."],
  aScan: ["The primes are 23 and 29.", "अभाज्य संख्याएँ 23 और 29 हैं।", "અવિભાજ્ય સંખ્યાઓ 23 અને 29 છે."],
  /* hints: orienting, strategic, specific */
  hG1: ["How many rows and columns can {n} dots make?", "{n} बिंदुओं से कितनी पंक्ति-स्तंभ बनेंगी?", "{n} ટપકાંથી કેટલી હરોળ-સ્તંભ બને?"],
  hG2: ["Rows × columns = {n}. Think of pairs.", "पंक्ति × स्तंभ = {n}। जोड़े सोचो।", "હરોળ × સ્તંભ = {n}. જોડી વિચારો."],
  hG3: ["Try 1, 2, 3 rows. Stop when columns < rows.", "1, 2, 3 पंक्ति लो। स्तंभ < पंक्ति पर रुको।", "1, 2, 3 હરોળ અજમાવો. સ્તંભ < હરોળ પર અટકો."],
  hM1: ["Each box is rows and columns of dots.", "हर आयत बिंदुओं की पंक्ति-स्तंभ है।", "દરેક લંબચોરસ ટપકાંની હરોળ-સ્તંભ છે."],
  hM2: ["Set the tray to {n}, then press Make.", "ट्रे को {n} पर रखो, फिर आयत बनाओ।", "ટ્રેને {n} પર રાખો, પછી બનાવો."],
  hM3: ["Press + or − until the tray says {n}.", "ट्रे में {n} आने तक + या − दबाओ।", "ટ્રેમાં {n} આવે ત્યાં સુધી + કે − દબાવો."],
  hL1: ["Look at each box: its rows and columns.", "हर आयत की पंक्ति और स्तंभ देखो।", "દરેક લંબચોરસની હરોળ અને સ્તંભ જુઓ."],
  hL2: ["Rows × columns = {n}. Both are factors.", "पंक्ति × स्तंभ = {n}। दोनों गुणनखंड हैं।", "હરોળ × સ્તંભ = {n}. બંને અવયવ છે."],
  hL3: ["Add 1 and {n}, then each box's pair.", "1 और {n} जोड़ो, फिर हर आयत के जोड़े।", "1 અને {n} ઉમેરો, પછી દરેક લંબચોરસની જોડી."],
  hC1: ["Each box gives a pair of factors.", "हर आयत से गुणनखंडों का जोड़ा मिलता है।", "દરેક લંબચોરસથી અવયવની જોડી મળે છે."],
  hC2: ["Rows × columns = {n}, so both count.", "पंक्ति × स्तंभ = {n}, दोनों गिनो।", "હરોળ × સ્તંભ = {n}, બંને ગણો."],
  hC3: ["Count both numbers of every box.", "हर आयत की दोनों संख्याएँ गिनो।", "દરેક લંબચોરસની બંને સંખ્યા ગણો."],
  hT1: ["How many boxes does {n} make?", "{n} से कितने आयत बनते हैं?", "{n} થી કેટલા લંબચોરસ બને?"],
  hT2: ["Rows × columns = {n}. Count the factors.", "पंक्ति × स्तंभ = {n}। गुणनखंड गिनो।", "હરોળ × સ્તંભ = {n}. અવયવ ગણો."],
  hT3: ["Exactly 2 factors: prime. Just 1: neither.", "ठीक 2: अभाज्य। सिर्फ़ 1: दोनों नहीं।", "બરાબર 2: અવિભાજ્ય. ફક્ત 1: બંને નહીં."],
  hF1: ["Look at the box. How many rows, columns?", "आयत देखो। कितनी पंक्ति और स्तंभ?", "લંબચોરસ જુઓ. કેટલી હરોળ અને સ્તંભ?"],
  hF2: ["Rows × columns = 1. Which numbers fit?", "पंक्ति × स्तंभ = 1। कौन-सी संख्याएँ?", "હરોળ × સ્તંભ = 1. કઈ સંખ્યાઓ?"],
  hF3: ["Only 1 × 1 works. Count the factors.", "सिर्फ़ 1 × 1 होता है। गुणनखंड गिनो।", "ફક્ત 1 × 1 થાય. અવયવ ગણો."],
  hD1: ["Make an even number and count its boxes.", "सम संख्या बनाओ और आयत गिनो।", "બેકી સંખ્યા બનાવો અને લંબચોરસ ગણો."],
  hD2: ["Exactly 2 factors: only 1 and itself.", "ठीक 2 गुणनखंड: सिर्फ़ 1 और वह खुद।", "બરાબર 2 અવયવ: ફક્ત 1 અને પોતે."],
  hD3: ["Try 2, 4, 6, 8 in turn. Count factors.", "2, 4, 6, 8 बारी-बारी से देखो।", "2, 4, 6, 8 વારાફરતી જુઓ."],
  hS1: ["Tap a card to see its boxes.", "कार्ड दबाकर उसके आयत देखो।", "કાર્ડ દબાવીને તેના લંબચોરસ જુઓ."],
  hS2: ["A prime makes just one box: 1 × itself.", "अभाज्य से सिर्फ़ एक आयत बनता है।", "અવિભાજ્યથી ફક્ત એક લંબચોરસ બને."],
  hS3: ["Check every card, 21 to 30, one by one.", "21 से 30 तक हर कार्ड एक-एक करके देखो।", "21 થી 30 સુધીના દરેક કાર્ડ એક પછી એક જુઓ."],
  hE1: ["Look at the factor counts in the table.", "तालिका में गुणनखंडों की गिनती देखो।", "કોષ્ટકમાં અવયવની ગણતરી જુઓ."],
  hE2: ["Which even numbers show a 2 below them?", "किन सम संख्याओं के नीचे 2 लिखा है?", "કઈ બેકી સંખ્યાઓ નીચે 2 લખ્યું છે?"],
  hE3: ["Only the first number has the count 2.", "सिर्फ़ पहली संख्या की गिनती 2 है।", "ફક્ત પહેલી સંખ્યાની ગણતરી 2 છે."],
  hW1: ["Look at the boxes 25 makes.", "25 से बने आयत देखो।", "25 થી બનેલા લંબચોરસ જુઓ."],
  hW2: ["Count the factors: rows and columns.", "गुणनखंड गिनो: पंक्ति और स्तंभ।", "અવયવ ગણો: હરોળ અને સ્તંભ."],
  hW3: ["1, 5 and 25 are 3 factors. Prime needs 2.", "1, 5, 25: तीन गुणनखंड। अभाज्य के 2।", "1, 5, 25: ત્રણ અવયવ. અવિભાજ્યના 2."],
  /* the working shown after two misses */
  wBoxes: ["Boxes for {n}: {l}.", "{n} के आयत: {l}।", "{n} ના લંબચોરસ: {l}."],
  wPair: ["Rows × columns = the number, so both are factors.", "पंक्ति × स्तंभ = संख्या, इसलिए दोनों गुणनखंड हैं।", "હરોળ × સ્તંભ = સંખ્યા, એટલે બંને અવયવ છે."],
  wFac: ["Factors of {n}: {l}. That is {k} in all.", "{n} के गुणनखंड: {l}। कुल {k}।", "{n} ના અવયવ: {l}. કુલ {k}."],
  wP: ["Exactly 2 factors, so {n} is prime.", "ठीक 2 गुणनखंड, इसलिए {n} अभाज्य है।", "બરાબર 2 અવયવ, એટલે {n} અવિભાજ્ય છે."],
  wC: ["More than 2 factors, so {n} is composite.", "2 से ज़्यादा गुणनखंड, इसलिए {n} भाज्य है।", "2 થી વધુ અવયવ, એટલે {n} ભાજ્ય છે."],
  wN: ["1 has only one factor, so it is neither prime nor composite.", "1 का एक ही गुणनखंड है, इसलिए वह न अभाज्य है न भाज्य।", "1 નો એક જ અવયવ છે, એટલે તે ન અવિભાજ્ય છે ન ભાજ્ય."],
  wEven1: ["Every even number has 2 as a factor.", "हर सम संख्या का एक गुणनखंड 2 होता है।", "દરેક બેકી સંખ્યાનો એક અવયવ 2 હોય છે."],
  wEven2: ["So an even number above 2 has 1, 2 and itself.", "इसलिए 2 से बड़ी सम संख्या के गुणनखंड 1, 2 और वह स्वयं हैं।", "એટલે 2 થી મોટી બેકી સંખ્યાના અવયવ 1, 2 અને તે પોતે છે."],
  wEven3: ["Only 2 has exactly two factors: it is the even prime.", "सिर्फ़ 2 के ठीक दो गुणनखंड हैं: यही सम अभाज्य है।", "ફક્ત 2 ના બરાબર બે અવયવ છે: તે જ બેકી અવિભાજ્ય છે."],
  wScan1: ["23 and 29 each make only one box: 1 × 23 and 1 × 29.", "23 और 29 से सिर्फ़ एक-एक आयत बनता है: 1 × 23 और 1 × 29।", "23 અને 29 થી ફક્ત એક-એક લંબચોરસ બને છે: 1 × 23 અને 1 × 29."],
  wScan2: ["25 makes 1 × 25 and 5 × 5, so its factors are 1, 5 and 25.", "25 से 1 × 25 और 5 × 5 बनते हैं, इसलिए गुणनखंड 1, 5 और 25 हैं।", "25 થી 1 × 25 અને 5 × 5 બને છે, એટલે અવયવ 1, 5 અને 25 છે."],
  wScan3: ["The primes from 21 to 30 are 23 and 29.", "21 से 30 तक की अभाज्य संख्याएँ 23 और 29 हैं।", "21 થી 30 સુધીની અવિભાજ્ય સંખ્યાઓ 23 અને 29 છે."]
});

/* ---- the maths: all of it computed, nothing typed in ---- */
function divs(n) { var a = [], i; for (i = 1; i <= n; i++) if (n % i === 0) a.push(i); return a; }
function rectsOf(n) { var a = [], i; for (i = 1; i * i <= n; i++) if (n % i === 0) a.push([i, n / i]); return a; }   /* rows <= columns: 6 x 2 is the same box as 2 x 6 */
function tagOf(n) { var d = divs(n).length; return d === 1 ? "none" : d === 2 ? "prime" : "comp"; }   /* 1 is neither: one factor; a prime has exactly two */
function dotsW(n) { return n === 1 ? tr("dot1") : tr("dotN", { n: n }); }
function rectW(k) { return k === 1 ? tr("rect1") : tr("rectN", { k: k }); }
function facW(k) { return k === 1 ? tr("fac1") : tr("facN", { k: k }); }
var TAGS = { prime: ["tagPrime", C.good, C.goodPale, C.goodDark], comp: ["tagComp", C.coral, "#FCE6E1", C.coralDark], none: ["tagNone", C.warm, C.warmPale, C.warmDark] };
var PAL = [C.accent, C.coral, C.good, C.purple, C.warm, C.accentLight, "#3B8EA5", C.coralDark];
var LBLW = 124, MARKW = 170, GAP = 14;

var RR = [
  { n: 12, start: 8, steps: ["pickGuess", "make", "list"], opts: [2, 3, 4] },
  { n: 7, start: 4, steps: ["pickGuess", "make", "tag"], opts: [1, 2, 3] },
  { n: 18, start: 14, steps: ["pickGuess", "make", "count"], opts: [3, 4, 6] },
  { n: 1, start: 4, steps: ["make", "pickFac", "tag"] },
  { start: 9, steps: ["find", "pickEven"] },
  { hi: 30, steps: ["scan", "pickWhy"] }
];

/* ---- actions ---- */
function setN(d) { var w = S.w; if (S.closed) return; w.n = clampN(w.n + d, 1, 60); w.made = null; sfx.tick(); }
function doMake() {
  var w = S.w, r = roundOf(), n = w.n, k = rectsOf(n).length;
  if (S.closed) return; w.made = n; w.mt = now(); tween(1200); sfx.pop();
  if (r.n && n !== r.n) say(tr("mOther", { d: dotsW(n), k: rectW(k), t: r.n }), "info"); else say(tr("mMade", { d: dotsW(n), k: rectW(k) }), "good");
}
function typeDigit(d) {
  var w = S.w; if (S.closed) return;
  if (w.entry.length >= 2) { softMiss(tr("mBig")); return; }
  if (d === 0 && w.entry === "") return;
  w.entry += d; sfx.tick();
}
function delKey() { var w = S.w; if (S.closed) return; if (w.entry) w.entry = w.entry.slice(0, -1); else if (w.list.length) w.list.pop(); sfx.tick(); }
function addKey() {
  var w = S.w, n = roundOf().n, x = +w.entry;
  if (S.closed) return;
  if (!w.entry) { softMiss(tr("mEmpty")); return; }
  w.entry = "";
  if (w.list.indexOf(x) >= 0) { softMiss(tr("mDup")); return; }
  if (x > n || n % x !== 0) { softMiss(tr("mNo", { x: x, n: n })); return; }   /* a number that does not make a box is refused, and costs no try */
  w.list.push(x); w.flag = false; sfx.pop(); say(tr("mYes", { x: x, y: n / x, n: n }), "good");
}
function setTag(k) { var w = S.w; if (S.closed) return; w.tag = k; sfx.tick(); say(tr("mTag", { n: roundOf().n }), "info"); }
function pickCard(n) {
  var w = S.w; if (S.closed) return; w.cur = n; if (w.seen.indexOf(n) < 0) w.seen.push(n); w.mt = now(); tween(1000); sfx.tick();
  say(tr("mCard", { d: dotsW(n), k: rectW(rectsOf(n).length), f: facW(divs(n).length) }), "info");
}
function toggleMark() {
  var w = S.w, c = w.cur, i; if (S.closed) return;
  if (c == null) { softMiss(tr("mTapFirst")); return; }
  i = w.pr.indexOf(c);
  if (i >= 0) { w.pr.splice(i, 1); sfx.tick(); say(tr("mUnmark", { n: c }), "info"); } else { w.pr.push(c); sfx.pop(); say(tr("mMark", { n: c }), "info"); }
}

/* ---- drawing: small parts ---- */
function stackFit(rs, aw, ah, marks) {   /* the biggest dot pitch at which every rectangle fits the area, stacked in one column */
  var p, tot, mw;
  for (p = 52; p >= 8; p -= 2) {
    tot = (rs.length - 1) * GAP; mw = 0;
    rs.forEach(function (q) { tot += Math.max(44, q[0] * p); mw = Math.max(mw, LBLW + q[1] * p + (marks && q[0] < q[1] ? MARKW : 0)); });
    if (tot <= ah && mw <= aw) return p;
  }
  return 8;
}
function drawBoxes(g, ax, ay, aw, ah, n, o) {   /* every rectangle of n dots: a label, the dots in rows and columns, and the turn-round mark */
  o = o || {};
  var rs = rectsOf(n), k = rs.length, top = ay + 52, bot = ay + ah - 56 - (o.reserve || 0), hh = bot - top, tot = (k - 1) * GAP, mw = 0, i;
  txt(g, dotsW(n) + "  ·  " + rectW(k), ax, ay + 30, { size: "label", fill: C.accentDark, maxw: aw });
  var pM = stackFit(rs, aw, hh, true), pN = stackFit(rs, aw, hh, false), marks = pM >= pN * 0.75, p = marks ? pM : pN;
  rs.forEach(function (q) { tot += Math.max(44, q[0] * p); mw = Math.max(mw, LBLW + q[1] * p + (marks && q[0] < q[1] ? MARKW : 0)); });
  var y = top + Math.max(0, (hh - tot) / 2), x0 = ax + Math.max(0, (aw - mw) / 2);
  rs.forEach(function (q, idx) {
    var h = Math.max(44, q[0] * p), rh = q[0] * p, rw = q[1] * p, ry = y + (h - rh) / 2, dx = x0 + LBLW, my = y + h / 2, col = PAL[idx % PAL.length];
    var cov = o.cov ? o.cov(q) : null, lit = o.allOk || cov === true, miss = o.flag && cov === false;
    var an = o.t0 ? animD(o.t0, idx * 160, 380) : null, ig = grp(g, an ? { class: "np-lay", style: an } : {}), a, b, d = "";
    el("rect", { x: dx - 6, y: ry - 6, width: rw + 12, height: rh + 12, rx: 10, fill: lit ? C.goodPale : col, "fill-opacity": lit ? 1 : cov === false ? 0.04 : 0.12, stroke: lit ? C.good : miss ? C.coral : cov === false ? "#B8C4D4" : col, "stroke-width": lit ? 5 : 3, "stroke-dasharray": miss ? "10 8" : null }, ig);
    for (a = 0; a < q[0]; a++) for (b = 0; b < q[1]; b++) d += "M" + (dx + (b + 0.5) * p).toFixed(1) + " " + (ry + (a + 0.5) * p).toFixed(1) + "h0.01";
    el("path", { d: d, stroke: col, "stroke-width": p * 0.68, "stroke-linecap": "round", fill: "none", opacity: cov === false ? 0.5 : 1 }, ig);
    txt(ig, q[0] + " × " + q[1], x0, my + 11, { size: "micro", fill: lit ? C.goodDark : C.ink });
    if (marks && q[0] < q[1]) {   /* the same box turned on its side: 6 x 2 is 2 x 6 */
      turnIcon(ig, dx + rw + 34, my, C.inkSoft, true, 0.9);
      txt(ig, q[1] + " × " + q[0], dx + rw + 60, my + 11, { size: "micro", weight: REG, fill: C.inkSoft });
    }
    y += h + GAP;
  });
  var iy = ay + ah - 14;
  if (o.facts) { var fs = divs(n); txt(g, tr("facLine", { l: fs.join(", "), k: fs.length }), ax, iy, { size: "micro", fill: C.goodDark, maxw: aw }); }
  else if (marks) { turnIcon(g, ax + 18, iy - 10, C.inkSoft, true, 0.9); txt(g, tr("legend"), ax + 44, iy, { size: "micro", weight: REG, fill: C.inkSoft, maxw: aw - 50 }); }
  return bot;
}
function drawTray(g, x, y, w, h, n) {   /* the tray of loose dot counters: n of them, scattered a little */
  el("rect", { x: x, y: y, width: w, height: h, rx: 22, fill: "#EEF3F9", stroke: C.accentLight, "stroke-width": 3 }, g);
  txt(g, dotsW(n), x + 22, y + 40, { size: "label", fill: C.accentDark, maxw: w - 44 });
  var rx = x + 18, ry = y + 56, rw = w - 36, rh = h - 56 - 14, cols = Math.max(1, Math.ceil(Math.sqrt(n * rw / rh))), rows = Math.ceil(n / cols), px = rw / cols, py = rh / rows, pitch = Math.min(px, py), d = "", i;
  for (i = 0; i < n; i++) {
    var jx = (((i * 37) % 11) - 5) / 5 * 0.16 * pitch, jy = (((i * 53) % 13) - 6) / 6 * 0.16 * pitch;
    d += "M" + (rx + (i % cols + 0.5) * px + jx).toFixed(1) + " " + (ry + (Math.floor(i / cols) + 0.5) * py + jy).toFixed(1) + "h0.01";
  }
  el("path", { d: d, stroke: C.purple, "stroke-width": Math.min(24, pitch * 0.72), "stroke-linecap": "round", fill: "none" }, g);
}
function tagBtn(g, k, x, y, w, h, on, fn) {   /* a coloured luggage tag you press */
  var t = TAGS[k], label = tr(t[0]), b = bbtn(g, "tag:" + k, label, x, y, w, h, null, fn, { kind: "ghost", disabled: S.closed, dim: false });
  el("rect", { x: x, y: y, width: w, height: h, rx: 24, fill: on ? t[1] : t[2], stroke: t[1], "stroke-width": on ? 0 : 4 }, b);
  el("circle", { cx: x + 36, cy: y + h / 2, r: 12, fill: "#fff", stroke: t[1], "stroke-width": 4 }, b);
  txt(b, label, x + 66 + (w - 82) / 2, y + h / 2 + T.prompt * 0.35, { size: "prompt", anchor: "middle", fill: on ? "#fff" : t[3], maxw: w - 92, sizes: ["prompt", "label", "micro"] });
}
function drawStamp(g, x, y, num, k) {   /* the number with its tag stuck on */
  var t = k ? TAGS[k] : null;
  el("rect", { x: x, y: y, width: 190, height: 180, rx: 26, fill: t ? t[2] : "#fff", stroke: t ? t[1] : "#B8C4D4", "stroke-width": 4, "stroke-dasharray": t ? null : "10 8" }, g);
  txt(g, String(num), x + 95, y + 92, { size: "display", anchor: "middle", fill: t ? t[3] : C.inkSoft });
  txt(g, t ? tr(t[0]) : "?", x + 95, y + 154, { size: "label", anchor: "middle", fill: t ? t[3] : C.inkSoft, maxw: 170, sizes: ["label", "micro"] });
}
function drawKeypad(g, x, y, w, withAdd, y3label) {   /* digits 1-5 / 6-9,0 in two rows, then the answer box, delete and Add; every key is 104 wide */
  var kw = 104, gp = 8, i, off = S.closed, ry = y + 2 * (kw + gp), dg = [1, 2, 3, 4, 5, 6, 7, 8, 9, 0], bx;
  dg.forEach(function (d, j) {
    bbtn(g, "k" + d, String(d), x + (j % 5) * (kw + gp), y + Math.floor(j / 5) * (kw + gp), kw, kw, String(d), function () { typeDigit(d); }, { kind: "ghost", size: "xl", disabled: off });
  });
  var ew = withAdd ? 216 : 328;
  el("rect", { x: x, y: ry, width: ew, height: kw, rx: 26, fill: "#fff", stroke: C.accent, "stroke-width": 4 }, g);
  if (w.entry) txt(g, w.entry, x + ew / 2, ry + kw / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
  else el("line", { x1: x + ew / 2 - 26, x2: x + ew / 2 + 26, y1: ry + kw / 2 + 18, y2: ry + kw / 2 + 18, stroke: C.hair, "stroke-width": 6, "stroke-linecap": "round" }, g);
  bx = x + ew + gp;
  var dl = bbtn(g, "kdel", "delete", bx, ry, kw, kw, null, delKey, { kind: "ghost", disabled: off || (!w.entry && !w.list.length) });
  var cx = bx + kw / 2, cy = ry + kw / 2;
  el("path", { d: "M" + (cx + 26) + " " + (cy - 18) + " h-34 l-24 18 l24 18 h34 z", fill: "none", stroke: C.accent, "stroke-width": 5, "stroke-linejoin": "round" }, dl);
  el("path", { d: "M" + (cx - 2) + " " + (cy - 8) + " l16 16 M" + (cx + 14) + " " + (cy - 8) + " l-16 16", stroke: C.accent, "stroke-width": 5, "stroke-linecap": "round" }, dl);
  if (withAdd) bbtn(g, "kadd", "add", bx + kw + gp, ry, 552 - (bx + kw + gp - x), kw, tr("add"), addKey, { kind: "primary", size: "prompt", disabled: off || !w.entry });
}

function drawScan(g, bw, bh, r, wk) {   /* ten number cards 21..30; tap one and its rectangles appear; mark the primes */
  var cw = Math.floor((bw - 88 - 9 * 12) / 10), i, rx = bw - 44 - 300, c = wk.cur;
  for (i = 0; i < 10; i++) {
    (function (num) {
      var marked = wk.pr.indexOf(num) >= 0, here = c === num, seen = wk.seen.indexOf(num) >= 0, x = 44 + (num - 21) * (cw + 12);
      var b = bbtn(g, "c" + num, String(num), x, 44, cw, 104, String(num), function () { pickCard(num); }, { kind: here ? "primary" : marked ? "good" : seen ? "selected" : "ghost", size: "prompt", disabled: S.closed, dim: false });
      if (marked) tickMark(b, x + cw - 26, 44 + 28, 15, here ? "#fff" : C.good);
    })(21 + i);
  }
  var ay = 164, ah = bh - 26 - ay, aw = rx - 20 - 44;
  if (c == null) {
    el("rect", { x: 44, y: ay + 10, width: aw, height: ah - 30, rx: 24, fill: "none", stroke: "#B8C4D4", "stroke-width": 4, "stroke-dasharray": "10 10" }, g);
    wrapTxt(g, tr("phTap"), 44 + aw / 2 - Math.min(aw - 100, 600) / 2, ay + ah / 2 - 10, Math.min(aw - 100, 600), { size: "micro", max: 2, fill: C.inkSoft });
  } else drawBoxes(g, 44, ay, aw, ah, c, { t0: wk.mt, facts: true });
  var on = c != null && wk.pr.indexOf(c) >= 0;
  bbtn(g, "prime", tr("tagPrime"), rx, 178, 300, 104, tr("tagPrime"), toggleMark, { kind: on ? "good" : "ghost", size: "prompt", disabled: S.closed, dim: false });
  if (c != null) {
    var fn = divs(c).length;
    txt(g, dotsW(c), rx, 326, { size: "label", fill: C.accentDark, maxw: 300 });
    txt(g, rectW(rectsOf(c).length), rx, 366, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 300 });
    txt(g, facW(fn), rx, 404, { size: "micro", weight: REG, fill: fn === 2 ? C.goodDark : C.inkSoft, maxw: 300 });
  }
  txt(g, tr("marked", { n: wk.pr.length }), rx, bh - 44, { size: "micro", weight: REG, fill: C.inkSoft, maxw: 300 });
}
function drawTable(g, bw, bh) {   /* the even numbers 2..14 and how many factors each has: the evidence for the pick */
  var cols = 7, lab = 160, cw = Math.floor((bw - 88 - lab) / cols), i, x0 = 44 + lab, y1 = 70, y2 = 218, rh = 120;
  txt(g, tr("tblNum"), 44, y1 + rh / 2 + 11, { size: "micro", fill: C.ink, maxw: lab - 10 });
  txt(g, tr("tblFac"), 44, y2 + rh / 2 + 11, { size: "micro", fill: C.ink, maxw: lab - 10 });
  for (i = 0; i < cols; i++) {
    var num = 2 * (i + 1), k = divs(num).length, x = x0 + i * cw;
    el("rect", { x: x + 4, y: y1, width: cw - 8, height: rh, rx: 20, fill: "#fff", stroke: C.accent, "stroke-width": 3 }, g);
    txt(g, String(num), x + cw / 2, y1 + rh / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
    el("rect", { x: x + 4, y: y2, width: cw - 8, height: rh, rx: 20, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
    txt(g, String(k), x + cw / 2, y2 + rh / 2 + T.xl * 0.35, { size: "xl", anchor: "middle", fill: C.ink });
  }
}

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { return { n: r.start || 6, made: null, mt: 0, list: [], entry: "", tag: null, rule: false, flag: false, cur: null, seen: [], pr: [] }; },
  task: function (r, id) {
    if (id === "pickGuess") return tr("tGuess", { n: r.n });
    if (id === "make") return tr("tMake", { n: r.n });
    if (id === "list") return tr("tList", { n: r.n });
    if (id === "count" || id === "pickFac") return tr("tCount", { n: r.n });
    if (id === "tag") return tr("tTag", { n: r.n });
    if (id === "find") return tr("tFind");
    if (id === "scan") return tr("tScan");
    return tr(id === "pickEven" ? "pEven" : "pWhy");
  },
  say: function (r, id) {
    if (isPick(id) && id !== "pickGuess") return tr("sPick");
    return tr({ pickGuess: "sGuess", make: "sMake", list: "sList", count: "sCount", tag: "sTag", find: "sFind", scan: "sScan" }[id], { n: r.n });
  },
  ready: function (r, id, wk) {
    if (id === "make") return wk.made === r.n;
    if (id === "list") return wk.list.length > 0;
    if (id === "count") return wk.entry !== "";
    if (id === "tag") return wk.tag != null;
    if (id === "find") return wk.made != null;
    if (id === "scan") return wk.pr.length > 0;
    return true;
  },
  judge: function (r, id, wk) {
    var n = r.n, fs, missing, m, d, bad;
    if (id === "list") {
      fs = divs(n); missing = fs.filter(function (f) { return wk.list.indexOf(f) < 0; });
      if (!missing.length) return null;
      wk.flag = true;
      if (missing.indexOf(1) >= 0 || missing.indexOf(n) >= 0) return { kind: "ends" };
      return { kind: "pair", a: Math.min(missing[0], n / missing[0]), b: Math.max(missing[0], n / missing[0]) };
    }
    if (id === "count") return +wk.entry === divs(n).length ? null : { kind: +wk.entry === rectsOf(n).length ? "rects" : "n" };
    if (id === "tag") { if (wk.tag === tagOf(n)) return null; wk.rule = true; return { kind: tagOf(n) }; }
    if (id === "find") {
      m = wk.made; d = divs(m).length;
      if (m >= 30) return { kind: "big" };
      if (m % 2) return { kind: "odd", m: m };
      return d === 2 ? null : { kind: "many", m: m, k: d };
    }
    if (id === "scan") {
      bad = wk.pr.filter(function (x) { return divs(x).length !== 2; })[0];
      if (bad != null) return { kind: "not", x: bad, k: divs(bad).length };
      return wk.pr.length >= 2 ? null : { kind: "more" };
    }
    return null;
  },
  reveal: function (r, id, wk) {
    if (id === "make") { wk.n = r.n; wk.made = r.n; wk.mt = 0; }
    if (id === "list") { wk.list = divs(r.n); wk.entry = ""; wk.flag = false; }
    if (id === "count") wk.entry = String(divs(r.n).length);
    if (id === "tag") wk.tag = tagOf(r.n);
    if (id === "find") { wk.n = 2; wk.made = 2; wk.mt = 0; }
    if (id === "scan") { wk.pr = [23, 29]; wk.cur = 23; if (wk.seen.indexOf(23) < 0) wk.seen.push(23); wk.mt = 0; }
  },
  pick: function (r, id) {
    if (id === "pickGuess") return { opts: r.opts.map(rectW), ans: rectW(rectsOf(r.n).length) };
    if (id === "pickFac") return { opts: [facW(2), facW(1), facW(0)], ans: facW(1) };
    if (id === "pickEven") return { opts: [tr("oAll"), tr("oOnly2"), tr("o2and4")], ans: tr("oOnly2") };
    return { opts: [tr("oOdd"), tr("oBig"), tr("o3f")], ans: tr("o3f") };
  },
  truth: function (r) {
    if (r.hi) return "23, 29";
    if (!r.n) return "2";
    if (r.steps.indexOf("list") >= 0) return divs(r.n).join(", ");
    if (r.steps.indexOf("count") >= 0) return String(divs(r.n).length);
    return tr(TAGS[tagOf(r.n)][0]);
  },
  msg: function (r, id, kind, j) {
    var n = r.n;
    if (id === "pickGuess") return kind === "right" ? tr("rGuess") : kind === "ans" ? tr("aPick") : tr("xGuess", { n: n });
    if (id === "make") return kind === "right" ? tr("rMake") : tr("aMake", { n: n });
    if (id === "list") return kind === "right" ? tr("rList", { n: n }) : kind === "ans" ? tr("aList", { n: n }) : j && j.kind === "pair" ? tr("xPair", { a: j.a, b: j.b }) : tr("xEnds", { n: n });
    if (id === "count") return kind === "right" ? tr("rCount", { n: n, k: divs(n).length }) : kind === "ans" ? tr("aCount", { n: n, k: divs(n).length }) : j && j.kind === "rects" ? tr("xRects") : tr("xCount");
    if (id === "tag") return kind === "right" ? (tagOf(n) === "prime" ? tr("rTagP", { n: n }) : tr("rTagN")) : kind === "ans" ? tr("aTag") : (tagOf(n) === "prime" ? tr("xTagP", { n: n }) : tr("xTagN"));
    if (id === "pickFac") return kind === "right" ? tr("rFac") : kind === "ans" ? tr("aPick") : tr("xFac");
    if (id === "find") {
      if (kind === "right") return tr("rFind"); if (kind === "ans") return tr("aFind");
      return j && j.kind === "big" ? tr("xFindBig") : j && j.kind === "odd" ? tr("xFindOdd", { n: j.m }) : tr("xFindMany", { n: j ? j.m : 0, k: j ? j.k : 0 });
    }
    if (id === "scan") return kind === "right" ? tr("rScan") : kind === "ans" ? tr("aScan") : j && j.kind === "not" ? tr("xScanNot", { n: j.x, k: j.k }) : tr("xScanMore");
    if (id === "pickEven") return kind === "right" ? tr("rEven") : kind === "ans" ? tr("aPick") : tr("xEven");
    return kind === "right" ? tr("rWhy") : kind === "ans" ? tr("aPick") : tr("xWhy");
  },
  hints: function (r, id) {
    var p = { pickGuess: "hG", make: "hM", list: "hL", count: "hC", tag: "hT", pickFac: "hF", find: "hD", scan: "hS", pickEven: "hE", pickWhy: "hW" }[id];
    return [1, 2, 3].map(function (i) { return tr(p + i, { n: r.n }); });
  },
  working: function (r) {
    if (r.n) {
      var n = r.n, fs = divs(n), t = tagOf(n);
      return [tr("wBoxes", { n: n, l: rectsOf(n).map(function (q) { return q[0] + " × " + q[1]; }).join(", ") }), tr("wPair"), tr("wFac", { n: n, l: fs.join(", "), k: fs.length }), tr(t === "prime" ? "wP" : t === "comp" ? "wC" : "wN", { n: n })];
    }
    return r.hi ? [tr("wScan1"), tr("wScan2"), tr("wScan3")] : [tr("wEven1"), tr("wEven2"), tr("wEven3")];
  },
  snap: function (r, wk, id) {   /* only what the board is already showing: the factor count of a card is not given away before it is answered */
    var m = id === "scan" ? wk.cur : wk.made, open = m != null, facts = S.closed || id === "find" || id === "scan";
    return { cardIndex: S.i, number: r.n || (open ? m : wk.n), rectangles: open ? rectsOf(m).map(function (q) { return q[0] + "x" + q[1]; }) : [], factorCount: open && facts ? divs(m).length : null,
      answer: id === "list" ? wk.list.slice() : id === "count" ? wk.entry : id === "tag" ? wk.tag : id === "scan" ? wk.pr.slice() : id === "find" ? wk.made : null };
  },
  solve: function (r, id, wk) { this.reveal(r, id, wk); },
  wrong: function (r, id, wk) {
    if (id === "make") { wk.n = r.n + 1; wk.made = r.n + 1; }
    if (id === "list") wk.list = [1];
    if (id === "count") wk.entry = String(rectsOf(r.n).length);
    if (id === "tag") wk.tag = tagOf(r.n) === "prime" ? "comp" : "prime";
    if (id === "find") { wk.n = 4; wk.made = 4; }
    if (id === "scan") { wk.pr = [25]; wk.cur = 25; }
  },
  introArt: function (g, x, y, ww, h) {
    var i, j, d = ""; for (i = 0; i < 3; i++) for (j = 0; j < 4; j++) d += "M" + (x + ww / 2 - 120 + j * 80) + " " + (y + h / 2 - 80 + i * 80) + "h0.01";
    el("path", { d: d, stroke: C.accent, "stroke-width": 50, "stroke-linecap": "round", fill: "none" }, g);
  },
  draw: function (g, bw, bh) {
    var r = roundOf(), wk = S.w, id = stepId(), pk = isPick(id), ax, aw, ay = 44, ah = bh - 26 - ay, n, shown = null, o = {};
    if (id === "scan") { drawScan(g, bw, bh, r, wk); return; }
    if (id === "pickEven") { drawTable(g, bw, bh); return; }
    if (id === "list" || id === "count") {   /* the rectangles on the left, the number keypad on the right */
      n = r.n; ax = 44; aw = bw - 44 - 552 - 28 - ax;
      var kx = bw - 44 - 552, ky = id === "list" ? ay + 76 : ay + 40;
      if (id === "list") {
        el("rect", { x: kx, y: ay, width: 552, height: 64, rx: 22, fill: "#fff", stroke: C.hair, "stroke-width": 3 }, g);
        txt(g, tr("yourList", { l: wk.list.length ? wk.list.join(", ") : "–" }), kx + 20, ay + 42, { size: "micro", fill: C.ink, maxw: 512 });
      }
      drawKeypad(g, kx, ky, wk, id === "list");
      drawBoxes(g, ax, ay, aw, ah, n, { cov: id === "list" ? function (q) { return wk.list.indexOf(q[0]) >= 0 && wk.list.indexOf(q[1]) >= 0; } : null, flag: wk.flag, allOk: S.closed, facts: S.closed });
      return;
    }
    var tx = 44, tw = 330;
    ax = tx + tw + 26; aw = bw - 44 - ax;
    if (id === "tag") {
      n = r.n;
      ["prime", "comp", "none"].forEach(function (k, i) { tagBtn(g, k, tx, ay + i * 118, tw, 104, wk.tag === k, function () { setTag(k); }); });
      var reserve = wk.rule || S.closed ? 118 : 0, bot = drawBoxes(g, ax, ay, aw - 210, ah, n, { facts: wk.rule || S.closed, allOk: S.closed, reserve: reserve });
      drawStamp(g, ax + aw - 190, ay + 70, n, wk.tag);
      if (reserve) wrapTxt(g, tr("ruleCard"), ax, bot + 38, aw - 20, { size: "micro", max: 3, fill: C.ink });
      return;
    }
    n = id === "make" || id === "find" ? wk.n : id === "pickWhy" ? 25 : r.n;
    drawTray(g, tx, ay, tw, 150, n);
    if (id === "make" || id === "find") {
      stepper(g, "n", tx, ay + 160, tw, 104, String(wk.n), function () { setN(-1); }, function () { setN(1); }, { off: S.closed, minusOff: wk.n <= 1, plusOff: wk.n >= 60 });
      bbtn(g, "make", "Make Rectangles", tx, ay + 274, tw, 104, tr("mkBtn"), doMake, { kind: "primary", size: "prompt", disabled: S.closed });
      shown = wk.made; o = { t0: wk.mt, facts: id === "find" || S.closed, allOk: S.closed && id === "make" };
    } else if (id === "pickGuess") shown = null;
    else { shown = n; o = { facts: S.closed, allOk: S.closed }; }
    if (shown != null) drawBoxes(g, ax, ay, aw, ah, shown, o);
    else {
      el("rect", { x: ax, y: ay + 10, width: aw, height: ah - 30, rx: 24, fill: "none", stroke: "#B8C4D4", "stroke-width": 4, "stroke-dasharray": "10 10" }, g);
      if (pk) txt(g, "?", ax + aw / 2, ay + ah / 2 + 20, { size: "hero", anchor: "middle", fill: "#B8C4D4" });
      else wrapTxt(g, tr("phMake"), ax + 40, ay + ah / 2 - 10, aw - 80, { size: "micro", max: 2, fill: C.inkSoft });
    }
  },
  geo: function () { var wk = S.w; return { n: wk.n, made: wk.made, list: wk.list, entry: wk.entry, tag: wk.tag, cur: wk.cur, pr: wk.pr }; },
  pillKeys: { sGuess: 0, sMake: 0, sList: 0, sCount: 0, sTag: { n: 12 }, sFind: 0, sScan: 0, sPick: 0,
    mMade: { d: "60 dots", k: "6 rectangles" }, mOther: { d: "60 dots", k: "6 rectangles", t: 18 }, mCard: { d: "28 dots", k: "2 rectangles", f: "6 factors" },
    mNo: { x: 99, n: 12 }, mYes: { x: 12, y: 12, n: 12 }, mDup: 0, mEmpty: 0, mBig: 0, mTapFirst: 0, mMark: { n: 29 }, mUnmark: { n: 29 }, mTag: { n: 12 },
    rGuess: 0, rMake: 0, rList: { n: 12 }, rCount: { n: 18, k: 6 }, rTagP: { n: 7 }, rTagN: 0, rFac: 0, rFind: 0, rScan: 0, rEven: 0, rWhy: 0,
    xGuess: { n: 18 }, xEnds: { n: 12 }, xPair: { a: 3, b: 4 }, xRects: 0, xCount: 0, xTagP: { n: 7 }, xTagN: 0, xFac: 0, xFindBig: 0, xFindOdd: { n: 27 }, xFindMany: { n: 28, k: 6 }, xScanNot: { n: 28, k: 6 }, xScanMore: 0, xEven: 0, xWhy: 0,
    aPick: 0, aMake: { n: 18 }, aList: { n: 12 }, aCount: { n: 18, k: 6 }, aTag: 0, aFind: 0, aScan: 0,
    hG1: { n: 18 }, hG2: { n: 18 }, hG3: 0, hM1: 0, hM2: { n: 18 }, hM3: { n: 18 }, hL1: 0, hL2: { n: 12 }, hL3: { n: 12 }, hC1: 0, hC2: { n: 18 }, hC3: 0, hT1: { n: 7 }, hT2: { n: 7 }, hT3: 0,
    hF1: 0, hF2: 0, hF3: 0, hD1: 0, hD2: 0, hD3: 0, hS1: 0, hS2: 0, hS3: 0, hE1: 0, hE2: 0, hE3: 0, hW1: 0, hW2: 0, hW3: 0 }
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
post({ type: "ready", toolId: TOOL_ID, toolKey: "rectangle_maker" });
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
