// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Port of ops/share/class6_ch5_viral_newtools/class6_ch5_thread_art_coprime_check.html ("Thread Art Co-prime Check", M2.S14.T14.C83.2D1; the HTML's own id was class6_ch5_thread_art_coprime_check).
// SAME markup (ids), SAME CSS, SAME script: boot() runs the HTML's engine inside the component's own box.
// Differences from the HTML page, all forced by being a component and nothing else:
//   - the 16:9 stage is sized from the mount box (--bw/--bh), not from the window;
//   - the HTML's EN | hi | gu pills are not drawn (the host renders the switch; props.lang -> setLang);
//   - listeners/timers/AudioContexts the script opens are closed on unmount.

const TOOL_ID = 'M2.S14.T14.C83.2D1';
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
  <div id="eng"><svg id="scene" viewBox="0 0 1472 572" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Thread Art Co-prime Check board"></svg></div>
  <svg id="ui" viewBox="0 0 1600 900" preserveAspectRatio="xMidYMid meet" role="application" aria-label="Thread Art Co-prime Check"></svg>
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
/* Thread Art Co-prime Check · M2.S14.T14.C83.2D1 · CBSE Class 6 NCERT Ganita Prakash ch 5 Prime Time.
   Shell: the Viral_V3 shell of Equal Share Roti Dealer (docs/BRIEF_maths6_ch7_Viral_V3.md) - white page, marigold frame and cream cloth board,
   header / task card / message pill / step dots / Next / finish screen, 3 languages, hint ladder, host protocol.
   Pictures (hero, paper, ruler, wall) are generated images (Gemini) embedded as WebP; the board geometry, instruments and controls are drawn exactly (a generated picture cannot be an exact construction).
   Everything the child sees starts raw and changes only when the child acts. */
__wl("error", function (e) {   /* a failure shows on the page instead of looking like a stuck button */
  var d = document.getElementById("errbox") || document.body.appendChild(document.createElement("div")); d.id = "errbox";
  d.style.cssText = "position:fixed;left:8px;right:8px;bottom:8px;z-index:9;background:#A63E2E;color:#fff;font:600 13px system-ui,sans-serif;padding:8px 12px;border-radius:10px";
  d.textContent = "Error: " + (e.message || "unknown") + (e.lineno ? " (line " + e.lineno + ")" : "");
});
var IMG = {"hero":"data:image/webp;base64,UklGRuJSAABXRUJQVlA4INZSAABQcQGdASrQAuABPnk8l0kko68spTi5oeAPCU3bn2zb8gzqxdWUDmMU6yn/uecrxr2Newfun+S/Yf3deEvVHlZ9Nedb/cfst7pv1r7An7N+fH6xf3X9R/7a/ub73H5Y+7T+8eoJ/Nf9H//+xB9Bzzk//T+8Hw0/4H/u/ur///fj9QD/++2v/AOofj/slfN/vXCOCTW2P8vwD/X/EUfV8xPQdwf8K/3/XQtQeWCPXxERIDGMYxjGOBYxjGMYxeBYxjGMYu2ixeBXa7u7u7wXGLH3qrCT+5sNoNF+MEZA5TwiUjq0kHttWQr5+vbUHwqVoGwSDjAChRTiuKOy5qXgogd0HiabnbZFmyLLPwcmYqLx6rV3c3J/49y2lA2uigJnWlh5/d0lOCvzbRZjfx1vFAT51xuwMkuODdXA+c2ocQHpsEgCGYazH0E4R/bfDw7qoYxqb/lqrssW2Z5v9JoBhxEodn8t9Nfs4AMeKGGipplKvgkbBYEDkPKRmqR8FSrHvmZIvEwwzND+5nU0uTzrZ+uK0+4b7B439fEiFbyBQPMba76Jm6aWENgsZPld4Nz40+Nu7D0IT6UeXBMZWl2ZkNf+4SbncmXs9gPVVV1OVV2y/A6ZA/x//b4uVLAJCqLlzmts4YZvkNNyQSrlQMSuhKXTx8kMeU7wBgbUOq2H3FgFycZ5ZO06geBvnELbMQBl60j5jaqm88SIat35XCW7w4pQIxN/+tWZPWpGzx+5L7hEPKrwvEknQ4C/9adjKzfwl/Lj7fACecHQrFREF0rg1g1CEF9rJC5w+F4Lp6YbmY6xKvcTo260RIPvT07Ty9rCgIEQePv4AKdUfeUrlE+gY8mQKqm9fDFQDO7xUBpXi3t4mXKH4tmzfLhTjvNom/alLzmwS/SX7QpJppt/mMEGXjYMxnZ+JMtbxLLcWC0tb2pfezSds0Gi8ja/PmXyqf7abhSU5pBGzTs3ibmXoeSJBhRnfrkpIQfMeSOIcpykNc2Da6G0H5Poql7aB9EvJr5UvUgH4pWKAsyZczFvk7PkiMVWCPIxZ2u1KJPClGzB6m1fDF/kfO0boxWq3ZRDkG9IPgcVbcIjSYW/RdMugvsmeh0LwkOAOXXJZwUT0Kv158cunP/MXh8L63VuPSaFqUc4eAKBAdjtBlCbh61pAU/GOYh9yYDbxpmeqEZAIbLuTwiNI/me5C6ErYTSs32t2T1JtpcRY6sj6pUYFVF3nZOyWWPPDJGcCREokZUlfqa92Cv5N/GYq8mhfVyF1TTsw7rDS5nU5B/Qwuj4fwox7MPd2Zvd7IoWexl/sWf/MYXGmSKE3RWH8u8fMNNN3G4SHga178JBhysVkaazFxSTP1zFuhPPLLwdVVVcuDXFgzIjhxChYYtBR1RHUB13GZbGYmBfkRhyburuE2Xb1RgVevFc/SPFOCYhBkQvv9nKt14FIN98XJKD3AkTramoIA0xzl9Z2XgSNc0EmHqIAkae4T5vsNPFoY0mWrlM8rxFTaQ+cPhPr8nQ6IHMGZVYJ4scCFxhk9qW873d8eIGmL0whIdghQvGD4AsJHsVQPjd8a6WSWAstrcjMhArSIkqwP7ax2pQ0uBJdmDnm42nAT1arvcg47Ddfq3r7zU61jwVOwcrSgZnjoZ/IZLwSGGatu2XxFAXk3+W7iNU9UDzkvvfSbJGzW8aACR1TweGNWGMtNb+LT/3xFnOTdOW2ygONjzFo2EfpfgWtwwaRswOYx4EolCKstYFVnHzvMxfhu4ygscbCi03LTbBgBHDR3NvMWUPWyU/xNqRntS2XOV563T5eSj7U6B38IGlvhEdSDy8bg3iYTw//lcfTDW5uMtY5/M1vNTEicdYOqfqQG4NbRsXWY2Y2LBLNtOPzMbJuiQwZUXRVzwmbFylqIir160fqwgDD2hvd8KMAabzwm2CZu0H1KFU9Si1BXu0iTs8NNFnO/n473BjqJCWBwvAi0ndqYEpvRieJiAANozDDnc9c7ZHOB1Jbwv6mdhwCdy13MtPKvEGER8JURpQmPTLrQkGnjY0/9+FQWn7I68+hdbiV906uIdNJ4x7AXIka+3FMZSWjdePLZTDN+OA+i08yb5zUbo7w18SArcJt0DXb4wkcjZevzbjQhb/98f2W7YzqS2h/pphrL0MlDzKPtAIcP1qVbp+o6r4PAmUBQVNmB+VIp55OM2UU6eFAfK91U0+BT86PL2XTLIKuim9k2kzU7neQKtKbdovY+inGD1ZaHkU/j/+9wdFk1tB6aOeDTSsOFSjaePicVz5sewwsCbO0GwgJkXmEpkcHQevU3DDMNJ/EubhUx6uRmEYVuRdQ1SkmMoQqcx35vk9BUas1b29vGmDSMDFSkXThJzx1r+0z7xyz0mlJPnqgeX94h0ycf/QXNL4BqRf/3gfGMw3NvLN8srZsdzW2blx+0xc3YKL/xCnX/8NPEKLsP3yieJo8aZN7QjTw74x2D7yGmb4a5+o8BwFaFNXqqHb7JrZsUX851gFxzWM8L5sv6n47TvolLrpNPbta83XrtOI1LlYDZUoHODZnIqDRel9TjV2fnw/XU7gwsG4ccGcw2wGVcUh0eG2ZRl55t6IYGfCz9crL2gOsT2lM22Q784gbP+PYdPMI2BCBda1xP2y7muiRyJBzRfpKmtnyPNQuyWDYe2t+nAOgwDVRtwJQMvybBvp9y/Z7kHz9ANjloeSgf62BgtMucMwmpQ5QMgNcCQ6DrWcVgwXhc0BiUM/ym0Bh8zz8+xaFD6vdzyyvwQGLhwO6GwWRF/nl3Glpw/+T2dW1RtXo9wyUHxeHaPBOYSapRZYnddPjfqcFG0zBZ7GM/F9CCbJhdhxTS/A7JcUWTUdZao1jnrhi9hBGtNxZDM3FX0spd6ryi5Ud3shlsqad1fnQP8THMLU6i74vmM79/HCYRHCcvjtr0+8JTIuXq+C8jDrU4FtVcYUhPGMrUH5u0Q0FncIk3DHKdPwHbdvjKsXbJxfXaoZsHaxTCYMe43kd/pkJ1wgO9eFNmZvAAAQcTI5xDxLglijPTkPvRwM/A9LJHwTsQndW8WxFyfS1A5+Zj3kw470II45FrlTI+O6hgx4LWJG/6iFBvdp3bCdVt7QVhu01t8NBUyKKB90c0r6l39aGml3NYGNtsqaAkJ3Zjr4jG5uyS0mi6/Fb8v2rFQIaKs7yPsXZ5P1dna5uw1MvfVm75CDIK+ixCgNbCWcd3+icVgJH3ha9PVaJk4lWT6GtWj8JMvtd4pdgTPJ0bbGDo1zBhFF2sM0mRny0AvyU5OY8fubjJq8cx7EjReSQa3gfyMRxFzOxMTqZswSLJSNDTcp/R+WihJiN6vCxXxDPeusqJ9s9gQnQCxn5LrUa4ak6ZXsJmGuJdOkZrSIw6rHvI1jCk8dt6QnwOwKBejYBDyhduRhEHwEQOQYXvsbYyKqT5RK/ZkXyXzgyNkVg5lFjQPwZN+9nUuUYeeiUo9nJfNf5rqrHbZeaFSS0+ae3k6mBRpkejLca6i7DQX/IIFk/ryOPOE84GlSu//1R2xKlseOUFQ5qYC1YZ7Iin6in/b06+l7tnja1uLSMsetK8UoQP8IL9E5c7JIJzuAsq6qaYxr7348w7+dQ2cQ09AUNSV1F6+x6DD/92r2BBQFwu4dmJ6RDe5Cpn8ZD5tr48288H+3dQzM9ygPsb5nh0qSELQbKlJgXJh0iyZvVHJj2nVOTBJdBIkiGGibvr2UuM2y8ggO0s++Kk/Tat3K/UgIzQrYf3FvPjmidjv4+LMo6O8p1umKIDhJ95u04Gzv3MAmcWo+rIHL8wvnYB9gaLrhzOGtpqv14x6m1bXsCBa8XnYszNeDcWDhkC6CdjBdBsDBJJB5O6fFqewnYRIuqy1MeeFMEFBEMZkoSS7XCvJEpQWQpHxjB1WQMPZnuR9cCtoTxlyax+kPOMA3bQLrvwDYfeCm9JuEAAD+95PbPK6ZfOH9sAgijrvxA/ligt2LtdtV3w6W6Yg8SsRLdl+xLawhkPsqY+dliP0kOWgLDMqv66xsHjW7G3srIXZXuGY/A47AjwIOo/NqMzKpO4obhQGijNfFd1wDVcpsqp7ZPsulufzwKyeM1Qxw1GWuyE8mbQZLuxnvyaUbsGxrSsOS7AUj0DjJ0WqfiMvq3hM8/sV+o0P1z9DEvFAiDzRyiSOwUEixtu0AlCMBtH7cKL1xLWVRbm9IIUIe3CmwgW80kSzj99maCiP20qv95sGz30ALJUboMnfGrYzIZmbXwiVkY1JODkcpUSmI61+FABLrYGZ3sI9gmLjEXYJJLbK3h8DcGGrWXMOEdePraa4oEHdy3DoNwb51qg4A7AvBpbauxjq6JGEqLk414yCfRxpSEeBIX76+dw7ToVC8FZ8+yP6u5SfdT6IFNKIClRwO8JsNJoGGrbJ+iOv6lqfGxb1LzhqHWyHex4AqGWsPVUFnYWy/3OvISTL+/835jfpnKCB0mW9sg6bAWG7NDMTt5wvO8bRlQ65bKbB/eIhcWizqJeabeoka5dZd4LQzgj9I9RKNlJonP36vBpor54rqLV1V6IOQaOu6dgOKYWyG6Z73RIZql7fk1raUBJB+fddb13+dxetoZg+mzA3Wrzwrt1roXXBYSK/UR24FIy8gANVRSEuP2jUgQtEGDfOjkz60jsApMZUn6Es8m4KCdMiwAQz8FW0LwYy9pCbmEfPBQkE0GUhykur6XTAIiSbj0r7XB5KSI/vINx4E9IKwQorWLes0l9gh+H1PGKDhs7k+bGMAbrXd0ceETlwy7jzVIkal1k+r+Xt49dUip3mfoOnHeH2nwjAJteeZPI6eH9Y+b56TejoZUVX0Z4njecKenW6WT5I8LHVSyO1WZw0mly1q3D3QW9c3SBomifrm+RkZ0iw5UT9NarBF+VI0S2ZDi/AyjC7SAwjMkc3TXygp8Xf7CA3/iejVcgpipnnY40L5HZ9PAJaznIkw10puKmzsQ7MpgybIe6+glgjbJSBky/O7KC3xJqxaa8SjcxT4bijMKT84oN5s2DE74Hxs1ILwM9YvraLw+vr/p7iE/ULEBmQkZyAbZaRwhhGkkPkTUDe8Qn8P7692FE9JsB14JzuQTa9mreq0rEMzV5ZIPH/1QxCghfkyumlTrTjC0XX4ZFqv6nQpP/YqwUZhCEB1i8IcMPgYICTtGuA1hdAr7srG+Wx4qo35G1kTcWtf8tSqHlSYbjt4886yUN5bc8FE7+JxuNC4CYZfM2QQI0U48vpZZ1/FRjYOF2yFuLNgRq9EnH1TjPNcxZKGyRwjMYZeDwhTjg6egD7JSYCTn4an27KWqrOinB37pIAulqrZopPdoqvrD6SUli/iVwoNN+78RuHtxukDdw4uurCAndBRgcBBqc72VfE5q3CMvAe/UqQ3wEQxBs8FyK0Sf0Yr7eP69GGkqgMPDGWToV/jSIK/Sor2KTGjERkAojc181F7hfqdVckLTZw3gqklF0Bo4mPM0mNlW0oXQZ6JDsSuD2DlmzKhrcVVSgWRI3PI3YsNQFRTPddbUffC5ya5Hi/mbuGY1cf0i2AAfeID1oD5LpwpsZMecNjmTpNOoqjtGe4LNbvEc2znyV2Zv0ZUDgN7j5BtGNAx6iLSb2paQjYjm6uoTcR+uJLbNrcxJ4ci0a7WBWtUeUSSIadVGYiKTazJj9QVaKgK1tdYD7loezDqu/NhPlbaohDqbNZNe3YXxhDj9TaPafngrIXJp4m15LcicxsOc4v6gTiE2Mc/i/BYOFw+sWvSeP9quGFOG1ljMc3X8K7cJqI6fcy4knLcFf9Uqrw6PqE5Hh8imsKvPl1MkJBYjiTH2HDLwqpc2iYMfFySFmHMjvRMScl7RQ0dhgMgvDwBWNG4/nVUAfHTD4gYY4nehy/F6+CSm7lzBV7yYLU9FVdjAOyZcn0j9uIi5MJ55d5AgBP/kixozz0aFoPNrrEkNUrS48p25wVniXTxdeE2dqT0XH9MAND3Fbk7WviW3t/O81hMa6Onmr7wrNy2QFOMv8m6W0Ks4fBG8GPJGlhDoctqj+kPOn2lv1KVvftcZ8smArcZoHviVlED9yNgYI+NnCo1j7sBlcAhNAEioNodsARs1mlhBCZf+/E2KWfv7tmqrRdAL7GoXR+//QsNnADNjQoMEoNgjMO4b0iUhpFk0n8hzdjiwy0+ocjoeHz/JldfaFTGS6UsLbuh+BHUZYorp4B/7STFGmw8D1Iif/CFGitPIQcZIyufBh2vpAP56EJM5csXeRvA0yi996570ffxwfPEvYg4sfc0rDIHd/zIbFXe4FQeFSuCt/CON5GGpb9FNiWHdSjIjR5mOyOzIJjE0vAnyjig5W2B5jTdKt+pD6clGCREAmMpNXOiPJW7srmTp2lZ6urmYh6pv5nxv6Ld4SiSyyjwGm404KggVWicW2S4hBtf8bB2kWl494+BG/IDFWQ3hzXUuaAGgjoQjs023K1mqDd5yCGnY5M1mgVYuv/rCkrtW/qEaBWrN4x1hdko79TIwLRkABzigw5TeS2+oOqsUo2jqTh5AlxgEP5ySewVVpP8sVvk02WXeCs/JENBI1XxhM5MvcrxB/8SkFeW0o2WvuDBBggwF5kKayX6d0pv4yaCYZEx7OFoToLZDVvWDxO9iw6PHmrcK10rlvaqaBMMUpfD9qwndlU5XLQmH5nowYKNp4M6cVnLw7tebc6Im6drU80mlUNM+T9JKeQmP49uX7P+6Ht2YwwqDK6F2DyvzcJMuKb5wkW2y3m7Pb/z2KS5LDS7xWPfeskq9sP15BkG9+qgsjywWtZB3BzDLQcTQdmlA8ROweZRmDk2OzgZCobIxx3DHH7A6anBxDHTD0hcOy2ncd9fnE3JIvjkpuGtSS4qp+3co+2aRmBJx1znxiZlY1435EmMMjFerrnbt/Ckwt31d3EocDs6htlS0d1XIYuT8m2dJ88F5gpeACpD+HMTgRWb/L4dcZs2ycL62CwQxosS0zBztiFxjHyac5lrMsZINdAzD/i4QyELYhZ3I0/i7UC1Dptmv5fMtWtHpuDs22uz31aJlkCvgIvSnxQDasAbV42YqfXnmo9H541NlomCoSpJEdjM8mKGNT9g0pW407CE4EypngAdXSFbQbwmzg3pmv7MS6z2YkVmwPOAtlgdGxoadP4Kz+3Cr9/fPY8XG38gmFwlpe9pnWN63holvGcPaibD0dRpU0NwxdUPqT7B+PMEHs/Bd7JPtcHZ1lOEidVpYlVZYEp58uGXA3Y7dc/C6Mj/teiRZcNUTOkg8SlBh86JY0pMY4Pw80Xxe6tWLUWOlBE9ZlwoslKzAyrnqs2XyqeQrMAdMMvjcYQ4Gcce/oMIcAFCnksqTt50bWyiSG9jG6vFKN4E773/I9tKEjGpnzZ2vG294bU7H5m+Q9VrSeV2XWDRPRGj1SEt4HmDLEqTqqW9pSI39zO2FAwE5U32VJVkGB+0AtlLPNB3bFCDOf8WGwdK+p8Lwf6gdmqVQg/xGfGbVip41Mj6BsX+zh96sL5r6061537ufjgNtTdPWmRlHk6Ei7hv9tIk7dcYdtP75eSBKHwURFrhJi+41zIJDvAzWV4qCG/lVbrlIiERMjzLpU75qin3P1KuyiSnGpI89szUxZ6Qy71bGjV1nrDd4Hon/UkunCz0qT965+zF+94IiMNsb5sN74QsKla51RBPzr+V3Tx8h9TmTZOH5EQ3hYlToDn6urVISBmdHB9xsauX7G/RWaSlr5xiv1rIY7/x+u7KXOXtVrWMdYAPsOYBmoWKuEZ6DdfOLOhbiST+JzLWcfUd9DpF2dM/KDMFZxShrk0EkF1woXi5CvpUOV3jXxEHz4H/q0PjdpjG3WbM6aSrj35oniN4qBnK1qmQLI0tkWu1Hh36MRycsNIDv3SUZsrPaXITVrJfvF8v3aCfn6NL+CvHmFFWKr414EvPJG8H3XhrZsAT03ezitXDmoh4Rp0tuW3BJzTxryR4Ld0+YQ5c3uIcK3ALqlXb/8eN1jN1D3HavyPj5O8JsYEd+x0lbXYPbq5RaYkqhsQUrdsXZMD37W7Pw0R9ZXngHd3Z3RVlB+Eq75pDXkiGE7Yv549Yf816ps8mMav29qTfUo9ayd67fVcq3J1dau/+xie8x5kMKWiolokhvnYh+QP0zo9X4pckf/NxcDX8VDc6BejoT+4JhDsaJ6Yv1KSsANUIvs6WTN2oFG/l0t/VqQNsaFFsxje4f5cmIxM/JTM6MKpBWQqE6uuF7naL6l8MFG3Up6YBz1rZuLUqsF1zsg6JQ0MDaukZPBlrLImiiFMSjz57VhifUAWt+PtFjnhdJ63KtajPj/Qxvf9GgXkmbgDwvS9/4GNxNY4iUpnG5YhhRf2QLpIBl58D07maQeneqgIdFIdNiIXVIL/UcVyadv2KSulNmuPoZCyDEq9pP8C9u6mrMNFgw78lStOGX0dui6xgyp0fF33EMncw/ysrURTpwBNzWdfIY3oyiI1akCgNjtOPQxlcO9iuDsD58Ge3aS6kuautCJmWL9HotbAnNvQS9ZNJC2HCE8ulxxZwqwKivY7PqkMRiFFY76lRCTxnxqD/efRAfL6kQr9WzMr3dK9kcz08ef7UOyCCYfai+Qd8Yo33bd1oaarpurOna/P8srlkyqMNfe1NfSeJZE+U9H4fD9wsumBJQnaDiIhOoWnxngCX/87OPnP9ByDXXhC8KjgQiWDXHmzYkmB/6gelHoGXrkhvkm0QOnVzn4s0twYVyhqCBpjuwUWAc8BoU7O5sHXRItbj6GEplGuzCnqQPSfyEiJMwDJSOKPm2RRq3r9sRq+D/sH5DL/Z3wLcZp+PzSkOB7sbAiiJYPnEmECLfZ/nopwp1eo/UzoHVnrz2vgNtPEEIsSqWbvyAyrwVUeYf6d2migm7BOmBuitAJAKzlAwTUbk+8rwp0yVJmfHBOQW3RRUyW/NPCfvjUMie2vNY8snj8SyyMfP1XqdQ6gJgN61FEaCPiCE024gD3ltdsb7L7xFSzoXtGdl4ZGv53vogAEMHn+4zR94t424Gmz4Xv71ctng3EYy3F+QpBhRxdJMLm6i6J+ofF3zLqrbLE9cjwO8SMdWJOWpEmkgOWA26sCo/ZQ+I6attSvJN//Q1ptneNvDjW4OCUAP/83mKIgQWD+fFNU/q09oyfFDcZ6Xx6Tq/rIBM8EsKQ69e9fbHpVOmp2NccRiKc45eiefuW5k0HPgzI3UJROSt4a0xGRMQ+0P5cKflHhQABAsHaEFqd1bYAFVIkL2Cxvu+I8rnDlyOv1zl8FeBO6Qg+3v5dd6RZnOCANWwA90VKS7MvooshadSYFOf6ykT+k/NM7PM0BcV/QyPiIjhiwArhLW1IfRoj43j2aNV0h6z73L0sXUPc8v8DWXMxBk8X+MvOR0Fk/nj7ocfR/79h9pJ/LnX/XEQ/NSWjnbgZD5hy+Ct4TTrQBmTNBxRfo4koTZR3EjEWY6B+FnzKzP98wYnOYx3K2NP1bSHDx+vejfSAXRPACF4U0ixbWDPZ10D4IWCSWsFZH16oBY+W30J4JihmJHE9ZkN88ojceB4ZdtW46bwj3HZd3iQKbrRSOmQaQqclj8uEe6oOoOMGoNXY7KgWF5rRQjewDYZxFRzYfblnnqR7gcHpZzXW2B9cfmTWkpRd4utKXtQ5SqMA1BXVaNGv4T/Pf4tntfgPKjL/rNgS2nvAS6ejk7dg+/FJalNGRSct5J/rDnI3C9LinYAI/GMD0k6xmocMyZbu04IFVHs40cnNnSZWvczq4oIBV4WqHh6jVCVHcEH7abmoGEOYpt1rvf23oI5k9QJNqOe+B/MUX0A7PMlyRojgwPmbUJvJQIzhMlCBjsXe4shjk6mZrw1X21uZTaToYvmgywJ05rhfNkheI90qDK1datFVQnJYuR75Js2gJ9fF9ctAZlCGF51AeEcUQ1kfv8qr5SqAqODACXOPvxYBdqLfW5lUZCowAed1yYP95nRfTksd19MaRiDZD/7SIjdz3DbVia7T2afDkdDdu79EvmQqSnhXSKFFUcvfPhdC8JS+0yJnisa7kxpG/sC6WG+TLQVLeKlh7nl05FZeEiwdysggoXx38E6WWodbN7d+yXdACrHj073tNqKzHq0lfrJP7PHzeNNLgP2PotX2Ppc9aD1FTIg1m8bMrfRKgTxMo8L8Lmgu91Y6XJjKRLLruvGu1Yd9uXgsxR8kZoBxbFFvSkiP8/T4C5MMCymiqYuSoBPlgkDaEd+gnhHY9zgh7X9gd6YWJFvfu/eAVSwWJkd+cC16A4oeApFf3a3dMb4zIm8t2BhnIIhrvdtiAIlJ+wjNt/q7B/1uWKyhkio7SfhT210eRD8gbm5kPeY+t/km4tDEaJ0mimdeuzG/m4To1lU6Q7oEFkQLt0lxejEAtNqw7ZMwmFwRu5WDzWilBatpSIC3RH5c/6eLzevWNPW04XhHaO9RiS6VombOOFNxF4EeQxPwGJLiIWo4StBSQGpGozOh6cY5bUMdZggn397utszDLZ5lHffkOVk7Ouol+KTjrYJ0y/pQTnMSyodQwQPgPY5q60eyhS40Ues9bihUlzMiP3Zyliuq8xHWcXmhshh3W79mmPWEresInXPEDxFu29IX5NGEbF8Yv2yELW0JvlZEjXv4fRTBtXzm4ai99Ighq8fF4AkDiSXSse0rr6GDNU7ozZpDjVaqrXv9PUl5ARI2m0uMAoy3DGkLRoDossbSdX+gzVGrBJXO0OVfmWhrTVgqp1CXUSJBjkkdu7M9a9ZvsrDGwe2ddbqUMOl8zDt+QFL+XYxCWizDXZobnNL35LLpayFdgnttHYzZV+Vs9A/bKhv11cXb1q1NkxDq8gsFs7OVIN/kNScZCcPS9K8Q0vH4e6oDHsQwdgwdla+NWmAbx9hHTVWKjYij1FqMM1PlOlPCAxrzSX9TVnLhtJFyAE/k+InvDDduFZz6JLE9SRjtuAVnjvw/Ds7K6EbEULi8MnSslr0f2QJni3S7atj6kzfaKzD2GED8ChN5Ip4tHxk0PLu3R5u70tplKpevUtXSmAGGOrqljpuRHcXtkP6RZATdtnNI7wZa0H7wT/H4yCXczNC30/M/rUJ/xoBYh/0HnuiGgQqu/gd9VMObN6RquJu8LaEXMxoa8bpcaL4wPB+kVIaKdnCHDTEzGFp4jUjtmjVzCvZ/jr/zbBRPPnMzrPyNA24Qpjz25fgCqZyfW5CC2Oq5kwpkLppoMmgmFSg3TJ4OU7C+OGpRBdWPwjuo3A1VJyYPVBzKCT3qHpHZWJar40MMfn+93gTA1qbSy2Lz5hWZeDUjK8h42PXIXy6B9fIYR6xid2ILr1/gwX8hEbV+Z+mf2pbCWKJA7pzfSwhmQAGqxDQ+0tkexkOAWeDFIvVrR7OU3PkSF+uR317czzEco00RzCa3BzQhXqhgNdaY9okH37pAFIf2lC/agvCdgNcHDWXD3leP0RnwARO2Pvp6+Ym8W+RojPWIHo29DAXCwS9/OD7UuTly0KEiBpm1LVbGwdInDFCh7OLdAqP72rRjm0r3UB6hqPUrprNuGGxlJDCmVHN7XQE+dQhw7ggCwJnxwxKlcXaOHGyFB8snzlGYlANHjBIiXeIfL6bKEq18JfdPTh8klZK3q27PDb/FlsrwiBWErEsUzrPuMpD6Z5leS5cuRmyEVl79Gs7RBbSFNahJCoRgEU291pZhsH89fQH8gRpuhRJNPpzdfrMWG41tVtLXXNw9PPTAzE6hyeCTpKVMXxxB8biz5NsmyxcZLSLWRQD7HXeXrOOqsBcGAUpW4BF/G1xtXlIGMawz0BTw7gSBY02r7XtmPh8lvmR/3fpuayVEYSztUh35WT785MCddRFdxKANc2fYP9PelvannEB64V8q4dD1doGJyebemzngt3Qd+ZxMkagnvmKdQH8X52ot0clt/oWcZOvIf1tEFqZAlzM0D3owkFHmdDbJ4d38cAEJuAg2W4A5TSWj1YifAK+rmErkuso26ZeSn3gaxyrbZ6t5WI9rAx5xyPEKq4CX1CWROnYq1v0Cq1rUMvGN0Qs7fuGdJXZ9D6qBVIemo3jeIlNYRZDD+Qwgp3s2PnJGhI1+lfgBAjauAYnBULY2gvDucQu9W0dPzZbFWoFdnt4sPUSUCbFJskEnGHClgf++NNmuv62oUoc1sFBphvI/VaCj53Zp1kTY9t+KoeyutaXI0h0j2vOcZ66+SYjFCVrS5xl3Xx36WhPy3dRPEDCtfsyKwa9FwqOFkq1luyInxYTEgt6sh9VnVNncLL+htrd5EVN1WVcOLLWUG+/J2QXeE+KxkhOW86bmtzIvT++f5bmTB5U6t8+xlFShDoKMn30EAW01eljxyN0d0/FjBC4kyAzdzV7c6z8MxyjcIxpXdk5z+XGok7BKQqDHXI2E0JQFZXqS5n92+MZU3Rrub+UO4DsrX0mr4YWEpygSV1Wmgh5ZFpo0kWye7NLCHK2yb3YAvOX+nEx7r6x/OCvwecYkywdKDPhgQHOupkUcX/US8Cmwg0Qwvap32c6nea6+Y4tPJnrlmvp7A+780RLVGD7mvm6eN19Qhg0UgnqQ6ah+KZbeaKcbHYnZkB1gVgeHHvDzhYgPTFqKwFuwjiPJqeudTQlk65SCr97CO0dH8zATKvMGrciFj+5Yrp+xzjtlj2Lx1zSG6HOORHILfi70MtW9Enkx8yKBKBc9Qh4TuD/XsPoamSj+vO04RX4naMC07zhWT5ZZ7Y/IFGZXA9F2hNMwGb0WsheVnKPo2aeOeDs6OjFQ1CLFzVPeXQlTBOaUkI6IQgvjTfdsqf817+kpwTO56ehn/mZSzZrjWnlPaYLpXdgg7DY1RVOw53i5ralXmdaoLlv0lUiDFvEJ8cBmq1GjjjGPeG8cA3ni82FYMxKadp35HBnKWyhmfPi1ThKLDPmcRuofhlwfjdOvsecqevDWWe8j6ALsl73Ec7vtjGGZz8JAeghqnMwQXhIz6X3uKdmaGfCuxhY8szVSjeqBk06Vqg9YkE88DYWw0LmLXHRfWiAFJ3diSeELcA+N/uMN3xNKh/GJYCwzGE6PGuCFBfJaOwCWYr3B6MTMcYbtUKCK8a2pz0MuKHI1/jc9TYF7iB/XxUTyadiDh3eM79X66mwZqtfww6/Yr6+YC/WRf4bCCsGbHeOBD0qjoAxfaTq+RBlSTdUkpUvhkIraA6vdhPPUs5E37HP7queSNHuaDweoPQ8b6QbuTuaHeBdThSgTtwRtB9S95o5iWu0paX5EPX+EIPM7BG0t86xhCbzbD/g7iOuDkEh6b0ZaGokSXFnuQjXLyEiOwhpXTavmsLaaf4pdxR+f64pAMSWVddZGndVd9b8Je1O5D68v/dGIWcnYJ2WQ4GDjXfZhbOg/7S38aFhBoAuCfzMib75BB7k7ff37xK2xrGp5H9KRKa4xrqbmuxA0XjhZKzuKoo7p1zXV3ELFRq5jdmfaTv9SGlu8l/hcOp9FMv8fuaVpGWOKgITIsmYFgHGeVWXWFVWgpz+UKwLWko0/IpV8ChJFjACoiWB1RKggma+UNleuKhYMoi24ksBGgn1g/WRIYtT/QJAeytfvPmZQypp0eZtILYHSvnz32c22l0ozsL17JPlE1ACN1Qjd43iFJ1JvBmP6s1osnDHNuCDxOtiBzGI2Q0hmJG5d64Z18VBkLz2M4NXb9d2/lnU8D5oaOIC7GQQi2gbnlRZRWhsd58avB54EwuAAcCgT22DuZVhzTv31nHmb967LmCMh6DtwfgHmXJIoM8EZD6iwIUmfyP9PdbgCUozPGlWq144UE2Y4UzBmPjxQdMan5WVBxdT5pTSsMKdbLI48avzI7pay+WI8a0eeqPDhD+UCkX/Y+CwnkWTAOGwUUbplf7dbMFxst9IZ914QXoxvMvnl6tHTKhR+/3gZ1+CYIjPaq9aIFnhUdZtKggTxeI2GM6s+/PaJyhbLGws6hrAH6Mq0ejvEMUL8TvletiavmrdH9uhSB+OzkHSU/iYy1f5phyHsb6l/jHG6tkmQWVM272N4S22fLQhkg8O6Bm51rWcp8GgD0/MjK5l/67VbdaUEsqQSrfuk2gSwDoQslZV9mRLdqE2Bljj+Lt0Xo9hllqbf/6hcpBud4tZnBIuwc5On0/O0MzJVhb2seztG2LFCZGkxyq2XgyExxxsSbye1MKsE9KdEGFNkxM/ycWSGNkDWHNZOvwXLYuF408h6godKLhajR2EMaCAJKgEKTOkpNKRJsABvv9sOdSG0L1TUxIuWxSVx4f0Q775K2wDLB3jm8gbboRa0Epcd3zlAYqAUEuZLC/IPTkSQkMaS98Nb8NYa9gzPHpQNC43IEt3eAz3a/CxgkfwChzCixGAM3psVYP4bWoryA2rnuZlcaB+IJutCERJnRG9mm8B+WlsVb9tS6HaZb9s7zyI5He31HDnNOpZ71NDR8cDg0HVeemS4EUujv8V9aSoE5pvKSl79vJWBQBB8ccn5qQAwoQGf2HH63zMDDBEhllVE39shTblDLe8NZn3Na5eG/EKQAx53a6j9f9tzO3TDEAhVybjNaReeXVdIqlfoK8QU+v2JCUPJfyAAZ+TI/MHZXAhZmwMfFJKSBXIz5qLU9l2tQoLuT8WZKDXYmzGX7OejIEhwZlqOWmPKVEXLI96+0EPUE2t/Re+irL+HhL6e0uMB7SNMO1qk9MHXGQGtAteitSoxJ0zkShCOnRC/sFaIVvDa096NSDL+wuMtBi1/FsHYyWVZbjDeJYpMl4CZLaIeUy2WmJvnXmJ1j7s6UIucCExcyqEB5yREI8lmnbM4I7EUnvDXHv7Nr7hVcVLbrm9PbP83/RPj6VzDrRrW/tqtTudoh4Tj04efyrNEHzX4CDPhF/w2w2ixMGzic26T6fUV1+Y9F95WmOfPah4qfTp/MotcZmWS84VbRmt3DItgfklEE2T/ih1vtSGYTV6VVMH2vgxLy2/Qz8rlpPxTib489uBi40e4h/bPrEyouMcVLFrqygC8dCme0izTxBYo3WQHh9rV1wP4g1kv7jjnRhqzYecwqRNk7xSP2zwF+SGa7MLAJmZDGvah1399YT/44xmIWCnwW1WJu9QaWp5tPvIreeql/YJZKIwQWRxNYUcjqxkqI7Q5AnRS9PXSX25OnlO25UAr3QTK0LdAZ8c6HvH3HiGr0gnp1g3z3kixRn8E8V0Ce/xbRJcxY4sTy1qelilyo1XhzvyKQxG7lKgPb1d3cbLqbZUS1tvhG9qD63UW9qtEnx+Gsn0HQ/Hfl81XjKmP1Jnq2oWSbJIrnyd92hHsO1CAa0MJyueUjWTdmhpNYtSCGZYgn0HxeEF61QuH0MnIwYNUiO6Q7rJmhwgbqinoF4yDqfjnUgyDRvMAlYotjX0Mwxu61o4HL9517nhK2TR2CNbgJY2fn5fpgTdHFv5SF6iGWp7Il0FHD7svVTzI+HIP3hPDX3ww7PEizBQyUEenSCxuTiSX2SbQv2fYRci8skg1vnCiNyttWaJdAAdZfscsFUXydQNXAoF3GrahRtd+l3gMEmy8kEa8/tguYGtwao7MJQbXF/IQfUljNqLXlW2b7rcuPlvicrzWU7ybSXLwIdiEO2fTLHxld9n+VzDGK6I5UB9G7zHqU07dtkU8lsyeECH75h06ad49x69JbWld+qExjkrUty7jWbY79E/XSauB+8PaUFN16iIPtzEJAkMp51bej2Y+FJQvqsItwYtMZ2RpU/Fuqbzz+9b/RJaQo1YR5eGmpRWJLS6iTC6htCznFjPoilpjxRyBDQCZ05SXYzaLQVOQJxn2TCWNvDVuYU6DqqmF7TXBU65vuNXEa80xWt/4jXX+mYvIcXWytoqaQDjwbHtmeo0YXT4BZnbh3CQI0IvP9hpraIJk2wHIJ7/BEY7SiKuyi1SVzzOX7COg5k6P2W76r1p8e3ZV7Ff6xZ9V+Rj189WfafugNPq2ipxjBf7g02oqz6fYXY9FsBCa9i46o+e4TgOcHe9V6tu8R54GhXluN1xOzAAWeqd5rCddUaylcoA3RcExacOHEZdg9aL8D5PqiqB5d6gTqrfzVjhdOT1FJEEz5XJrREf6oGR28nisTmaGHTZj1SZKEeybDhfG+U3huiyxvJ1Y/JLy4cgApjra5gIurydj9FhCPKpEHD+lg6HVgwG2wHLXDiHHGYcxS2srGnGGsawEoELezjK4RAtPcG5xY8O3rBpIANRTjIyeVHOUqBScBWfI8ehGCH9KOZOvq8l4Or9dlhykkKptnvf6nKqoWZpMYmk7wioTd9gtYUHwFtCp7RJEtXF8LRtTwPvXKwtRgBiKXYLJTOVO1MyVzA8SG9gfGfY1OZbROlHF03/FEV5Qh3qS3EDy2DxRZUPwg7fkkGF5YCPlKOZQhZVtL2wkqrHc9oyVqVWA6CoJYaXLB+tEPIXVSFM7MJkT20jYiAdQURh7kMTNJT2K+fbf9fFr71raXPh+LzNTfdTguTMYFsUhezEBVlymzCrjUocoqvuPzs45YozTzqnu88wtA1s2zL1K6k4zdheJ/mt2sdYpxGlT+0sVlw0no0NP+TXthUtoSwYTwKWjR/f0SQlWTAAfEM82OqYkC9LxgblYVeJY4ZuUAXi+viw41bztemmKpv5UHS4BBBS1oBH/g3Mq28CZ/k77eSP8awhQ25/cjLWsw4ek2v65nBi3DHldNBLoelFqVkIfVzysiXaLcf6yLvno35kP18/H8SSE7fpPWx3NTGG696dfiXC2xRuFt3RN8sXONBbGPkqvZV0+71ydQgar8m5g9+YWjjHX2XWplH+rnamP+LRH0uE2YiOsXLmfX9h+xoSSKMqwl4nmQYYcdk4q9ea0qEgDQlmSPfXYikVbPD/bJQOx8dxj2ObNOtNPMDacpAtBTNo2wsoWmhgm6FG07Fezi9ftZzlu6v8C67mBpR0CIhCic6S8DrutwDCUBbppmxyD0xEQta9c/Cn9g1tszdZ4gopIV8OoPd8+V4Tvb6PNBpv3IealOT+GiCTb94fUz18sq26HYx0u5AD4TkEaaj7Pg3+PFd24WcGw20HELeXbmavxLzo2/7p5evRVhV9HUW/aFUXRma3dAv/RNKU7X5tki66nrQzI6xyHxvvcFAJnMXmyWrRajjIdkrvTwuOelhmkwKxF9HMjYSoABkVVMqbNhi7s8GEuPqWHh3RdrntubVkOL2N9voLlEfXtXvt6Bd955snf8f6S6EbZajv8vAb9Fd06/XPGX0KSruaDl2hpx2trYGt7iST6ohUp/sF2qIR6IP3/mVi2KsaY1kfgC1nwyWZVSyh2nqSrbnrrR4RwM8111wdtzrjFWPIdI/fsDIT4UtmVLkpcQjc/ZtezH4hun0VWt5xB7UUnht31xlsnOnbFBNHn8+BY8NTjKI3YrlH5/3hmvaLPsvvU7Aibqe6GICYB8t4OR5Q448d3vWBB7LhpwJFbmy1AV1dlEoAXhfkYXQh5VmHC6LgkdUlRxzlASA/jMAY9vvTpUfslNrZJTaC5uSqgDmvT9Jblt+x2Uk6F4QrqASNQ53YWE/tes5hllqFJ3dUD3X0FyXsYfN/H9Agnbq89lTmpx+l1McmEBJqNM0CPS5A15Ho1s6LJ1pDGFXyoLmbc0VKnNb0jHKViqQv6boXVcOMcvMFjkyZ+qd745R9KGSeY4hUZjJiMYmwCcJn91SBzZowheCgOExKXQOdFuiMeBnL+h/6dYpdujJNnQAR4sjvlhGS6BXcFRIrbz17peI3kimNkNgzY/5THRQ3K9C2DrK9nxovRfUnu6WYEgXOKxTDcX3NNP72qCTkyPH/n0YVMKzAukzUmYM0tFflmLKDyqWPgBWb8sMnNdyfBRsdohiwN/jjZpywUv59L0cFX/0Uuzwzp5xorrdQlXDaaV7B4kw5ABaky+r/cV0AAnA3G1wnkyIoqmlNs3wnl8DST/UxzWKNS6dswHqFeqYJYlL24Aszd6aSaz+uTYf61thvoA9PZ/RwIHWo6Q/qBzLQRRTgkk0KovPuB05bDMQ8YAzE7ARUtmHTKTiJOLMALwNnkz6sM4bPoSIBcrPWvMTlxlqslkL+n+eMjlbrGnafjKbdwdiYwhTpLGZPtGqpTSdHq1dEiwi4lXCquubgjJ5LVBaSfgl4NNJx/A1CNBIUbtfiLQjz4I0A6AgIdZZ6SrqkaQMVIkmpV8AGD9QMIs/DVlzZxPXArm70W8ltMXDL5uHQrQOz/da6nLkj1kNgug+WYaQVl4ZZcsB8JvudmdpyqxE7ZLK5D8HreUqCb+BjRharOnFb3BgLgKc82/mxTZOrhtpmzarEpfs2E/hE1PRolgxc6T6dAHG8glaMD+a7N39tqHKxa5KqnamOrTbAaKtgfq9DtMNU16741scWsB53insGLhw9NfPrRpjIMd5q9/g+pHDV351FmuFLDmYF7KTUrTfnIwA1WLklWUKxq55btaip/rmCIkNXepCoQwCJg5kO6xqL1MUpNfq2CEGH0cfm2N+iNF8uuSMpCh9HhI+h4hsQ9U8pzUuG+LKNSYeJ2o2z+nFXX4tb7sxGTx7sCIsH0D3Pycu/jDo0F2VMZ+IBhgCJVqwRlLQEFNR6t+eiYaeFa96AVukJHtBcavbrJwhR9XrivNf4dpH6OlAVqlqaplqwnqTGLTSZ0h/hPD7mS9VKokD9mJU8AStHXEVF8mJtUVn7ipKAd4yM3FV4t2zARkpd08lucwvbTswPI/rASkmUDIqNqsn5r94Auri1ciQkRYqMhM260CqxWNeFGhq2tOg9BPiFTjO606qdzh+MvXEKNPFcQu4C51tvW+AEqDFYh61NqL+Zt00rTtrnaCe9VPzPSt0VH7DCyDD2PFfDbGomyZjP/fpfFRQzeVXWg2oPPeJ5niE/1+fAhxoFdjlPIJM328sU1iVHWgfp8hvTAYCTN+IBu69GY+OU4J47rZi74L+B9q4H5ZhoSjUnB7sWYX61ZDjS6I6ElVbhX9N93ZD5n08fYvfj9iOVxUZxrRI9cq8UNmRYLhMng1Q2rAhTiyn1pAWZiN5cXHjPjWhwRwXCtG17INF/l10TwIVAWrWVB0/iFs+eeDGSQsAHERXwWESjXY+nHue3o+fh2GEfY8vQGbO3Au/R9+lpV/ri44usH8lIDtJ1cZa0p6eAXUTZuHeKEtKJyTzXBNhX31wwGU/+U6NjGqAVIT01Er4ZPc6diPBzStPCffrEvulMBAjZCtac8DUqUDOZOs9FVCCnPP6VubaSNnjGct0WPba0PCNjH30mlilJn7rg2KBIWqryj57iaziVcB1CVtwlX59sY2qT3dsKIbbppjqjU47o7n0C3KtYjtcGBO2whILBEjZCrINHMJ5I8v5vPWm8RzKmt/6bLn0USp/cepvYobGERzuhOxOkcNDRvPkniik/6SNUnIUYob0eRuvmYnVjeHnws0HC4zXRWoQCdde/+OUHmnocxOo9I7zHjH4k50Vs/x4ECjyDfyXJU8yogCuCgFuBBjNnQHOG2Tf9eilPJC2NmZM2KdKANe4AucOOf/ow/fjW9mMe4WEKK2N479t1NiBrgwFM4DyoiyP4ZVJa7NGO9OIx05lD+z87dFc8Nk/g9O8my9q5oMbIh8f339tMMhfZlLdI9qrOg8x2ZMaTLktzg/c7/ppoijKXEoZ3HZ88//95MZfjkTkzqqBRyH4O/QUGyamApoDO1M5Se9O78aA7hEhHn04UEqYJpFsPUCG3k/lnibGJxBilKyYG4Ji3CdPt4pw4NQ3v55XdixgpdAMsRdWPkHXz/5lUEb59u/Cmj8dyI7Il6CWOG/d82RVtsz/qI5oHh9vFzDxpVKG9bctwa85/55hgM12ophgZs3LG0vIFHc3GZhWyiEVpCoOL97iUdwrT0QU+pdF+NlZp7DKI8dvKIuc7zI46LZsTnlPM5q65W8qn7CQ6W8eFlttKFag2tv1g+h31N5CwMvu/9REoR16qWdn7av5eKPf08kXFK7dYGclcXNOi/Itxm/zzgcfzuomUgdoKJpPPK7pcp7fNMqZIHPIIrkbS4IIw3NoZ7Bm3u09EkxNkdYAX1CXtJmbKXwAvs/jdP9lChqsG3hhD7bAIzB43aaESacfgA1jiDJvHTRl2lCq8JWlQt4T+cDVTnJ/a8ZqJ/vBpG4UxZ+JC7oKuTxz3HDG6x2inAl3b6gPHJwLrumJGUIrRFPhHYytqRSZ1IlI6My5kFDcZudROC9MbhTm/78H1fBpbIzyMCihJFcTgyhYtjz8RjZN2eCaXS9pxQ1MpAGunHVXbDcL2mPpY86mGktAKa9cagbHwu1FP0VptVyJtwxrYhWzFyVeUbcwcZGCVDCIVK2iSQ9qhyZ50GwWASorZyeFyqPGmLhYXuOh7h9P/NG/poj6/WxmGZ6eG4LNnLnSArZn8BGz7AZHHY1Z2cPmjLJTyDrEftrEp8FJsnvIMVBaqFu4O4fXuQXOP6n4RWW7WX1POVGxvgQMB7vyuiWDOkbcxwbT1TI4cu8TXnpOzhi7NARHkZ7Zlk/Vm2Uc0XWIAgw2hknYkd6l6iQvcp9JVmXXK4hLl/DX3ltBwGsNyZ+CSh3m4srhHQkj9Plhc7WzLrAUB0IQQJvdNNG8WMUZDzzz8m2mLT0DcMMXsOh4F9C6wls6jaxGh2CB8NUSqdS/sWNJLLb7AhHGW1WEeWVpEExZY9sJkOgDAvI17WL+oVh6w93LQRE1FNTcHgVvIYAJwgqSGodDB/kQ8qdQMFn8htj2rIoyrUoJ8yLlF/NwQkIZunOB9gjeQhOFjVnLZ0Kf7a4DWSZrWcSu5nQzqxpPgXqVOMwoRfBKsuasi6U+hX1nKtjA4sOwhZLiAB2dyh9eJ0df/iIAChWSOrylpGehWS1sl3z2HwlGp3DOdGMmQL9r0bMTV6OokSDjiO6kN197PlcMBvEfBEPJ7Slw1kIE+lmRCokCsReK/C5rSwOd/meknHR/S/54NAQF+8K8wy8hR0lgWB2lZCzBDBuPYa9c5qlBhP1DZuyFVy7mhgOWIWH0/hHtDLcY9/RORo1FTTa1JoOdIAsM2ZvZEnJXzD3CyJ7VdvIR3DLRRlTFz4Nt1pCuAcEPy7ffA0V1Igacd0tQHbPFCOaYUICgVlvTcO12kKLAbli11Uhj3Wqlk/mgcHsKG3eEWGKEHz6esZ5gHmvT+xrXneaf1Jy4D+M7rNhiqeNbwaIE50TEBJtmkoDfyll0dggPeYxRPQkZjWfON72BanMLB2oT8F1F+HarxtaVLgEtp4C1C5UiJ/u2WueFgcf9SYhnZ4iE/BIR4YjE7CZ1KNa5L3DN8cclxtrwc91swnQJ6XsnPtK7jGXsTHlUDch+eYbD8Qz5O5fXNJ23r0mb9o0PwWoRpd0NFMURXQrZmXFR73qmvIxVJMcDSiMZVA8yWnM2906EjJjvkdf3XP9gaQ+iLfvCUAcQ4sQq9cju1MRslSLtJsN3Wrh4lWMenGomXrho3/p3LYDWAokqcanGFWR6T8vhEvyI6mj8iWQ8ksmPnaspHBKkl+wsln7Va94FAbp/kYYKim397m/TlEqrdyR1ekgzjCBL4SZBbyaf4LS7hesP/ii+rw/b5delmV3h6320eyQNBGjzFUu1LoMBQan9HMVinGM0U8PmPSu9AiOzZI/46ZJ20VVKpTOjtF8mZ/D4uNXOSrJdkFvTwK7Kht2FkeXsZkI3Y+xPcXJXPQCgCoXSd0z4c7SftycgJ5VSl8RdNRgbonxXX6vnxW3s8gEjH/VN4X7AkZTnlAyV+HvAucyBT5YAltBxm4f/K2/xdVBhnnORRD+5SmUims/gtC59nnxFOefvDuYHboSJSlMEWSZ3aITDrneajj1o16njl68o0b59ASekFqbIKyaIpsadHIrRPTa5JLfYObKDvo8K9JsUx1pnPuFIpQXD6Qs2Nk6dhZf4LpZf7BJPFfJtjzA+r7DqNNxuQfq6BopcbU4QtulBY+29NzOFZskRa4U4+WmKDA9e/YZ8wRiqpYFVtFCgEwxKOoQmjlsOdrYG9d4g1K4+DMRewDS0r53jWPKvyrjlaUkyziX/wuIOo05AtVDrL9GLCZKHpelvmzCfMQLNxccM8esLvwwHNJb4NzQfO7FyDefEmuz3jeNnDlLHJy22OkGSeGDCIib9hdvok7mBoFf+26wXZo+NlMDzQPdgiAuEPVtDnf/oP/yxmyWL1HkgaQUzmLC8gN5p5HeM/qx5eyxSqTKUbVbEr2ubrThI/5k3rFGHFJXmfn6mY9Bi0dVGLTJVlYpuZQlErueukzSnvQ+Y4gkcOENJQPkooQsiRtrlZw4k4oCMumg9NyNmYA3Q7SkRbNcR+MLH74dFA91dy+bq9D5+z++rBFahge56tfWHdvMzqWmprKRdvqvKA4xA+eXTy1c+NlA3foZYzrH+L6D7btfc0ELXtQoPZcbMiiH/pIrYWZXolvoKK2WYWCcY+vHk2XYhRaaWwARPpSkE3J0/RTCj5i5ROnss9Z62EJMeRDtCL/QMcIhP4KU5Wa3AIva5wv/BQ1OaEtnIMyBsW44p8op82+a2+SAWO4DhJt6Aler4lAcVDqh5Uh/wB3JpFBYXiquzrqYqFGq6dzWMSykIUfSLJx/NvU+gT8F5kvOu8YcIQ5F9GwkZ6hbALSI/SAAltAoiWVC7yX64vaBHSg2CxB7M9YEMqoJK4XVtuS4K/JxBXlCAhaWS0KOp5inKp9p2X9XMJ7E16U+1So+JGboGjXjD97feO+ODKxR4qp5vjA/41SG1SKn7O/vvfVsL2L7K1SII7NtAqzAzJVPdaChPml6S3vvp4ACvCNRqiztXTAcw39N1MGIDDUi2nFaUAyXcMQuBmYnKUvlB//mF2LA3tYOV8Law/ych3jR+ifP0ddHwwROMBNArQMWTOi7Og5UePGIbbUyHKWKQBLvaQxA/+u/jmrmFkaLts+KC0U+0mko8fUlNRlTW1WFghsNXuueK8HGBBgPQbiaJBTxLymz7u30TCMUDy6ifI4uKTaYZRAU5gCkLatpdX7poa2D83vbXIUj69Vp/oDO97EARwZ0vV9lEuvlK+cFwMVdRM6xcygDVvFNl3oJdQL04jjvRcXwMYbuNFMfSR+LJkvDhdJTmNAXNtHpCH4ybiyNqtqgrj3X507EQY6sHEYb8NMHdJmRBYCpS2EPZoJwz8ibbuKZgq74t0BQmZi04OhlYEZt8IzUKpfTKWwj8iuTL8wP2ic/RCxMGatkfDSxwNnvW6EX69N/ck+MksyfwMvd3JcjWIE/WIHkzHAzimUjzpmzktPd5Lp+2H7C6mJTbR99rujKR8kfK96Bvv8skThp/YTok1C8+4q6YPbM4l+rceuaUDZKc7XohSSLtlLibM2R83WsaPB+/2ag0yY15QRLyD2tJfKbNVMA/CxWXCt1CbS3k6Z4uYj1q6kqomOSkIo9y7JaxVbKbk1Zz9JulDgKaHJb/MNzyQICmdkYKsao37sTTc4d5zro7FxXu/qT0Ge9JlqP86SbAtUOhcmBmPKSsL6fymSRZMxqn4ZzfQToiLO46Pdh6UXopWL9Dskims5RdUU2/x+A4/KIBFU6NtzMZr0yI0VxX4lpQ4wmnhaGig3qTj8UOyi14fY3Jjq87SEA2FU5w2XU1OFgq0YobI1BMtF2NL+w2wQVp+Rhsh/K/acaUjd9iI1k97qcuuDPDMSWNBQ6j45wAfFNk/YhxRUv9jsYVcRQ3G/c34f1glSy7sP1TbNtg2JbFSwkrOTyRfbsYd45t75PKTHG3MBmS6s7ATFpODtvwJgb6wCMlBp6QI9iX70i8LdTH7Sr3hVyjRJir6QaI9pLMdMxVfDujifXjqbdJAuaTs5JAeyQsY1X4XnOIjKZGIcdBA11eIT0UXy8qSYJyftaglJOtLXXd6EHAnlgsvBND2F+pmdd7VribuIOWOSiR8ISxc5tFMuBf2F0cLtxWJ2Yjr4rWGfP3ldGS4fvMZ8TGpP2b1TOz47Q+EhQFD1LAwAagna8g7/37W3AWO3ExyZQZFjfcXmH0hkVn2F1ExIfN5d0YasmOCmmBnma8Xt5EXnSdsiEyzttqx8xorKwph00IrJ8U1LpMtW+OJp4SuF7tqvJrre8iTbUgIRlo96kHCLdj8otrjTW56F+GerL+TNbTCyF6FlvB+B6Fr2LmYCoxKfsMKARGrlNPJAKeTzsmy5Ng+bBAXcw8cW5t3ok50xDOTrvLbJEYnDBxVDYLthfeJHtopDeYL23XPKEkMoo/RXzZj8kVIoro+Z78iS4MZ6JsW9hTShq8LxcYGbstKUEZ7CZzwzToiyg7F4KWh9lFRfDsT7VfJn3w+zJ0Dxfzh7DmMs6OoGPsaEGAqeiGTgfp1puJqKX9W4FqhpiarhabVvOXwJ59EL/RyeJ3oceQjCO3x9WV/b4KlJbKejld8dJ7vEL/S9CY4dleSI53yXcdcqeQFys2/4rDMO7/NYuOwFQZFEuTdpHg7xa9oX9Z5bKUZhuiJFvvdAMv4O8yUxuE9dLEjsUPPqlv2/XPDz1twvOuQci6Jrv4SFd6Kh1PGa78GC5NBvtdkgVUH6f/dyn1ZUW9CvzgHxIQHpCbw1W9nUenbZl74AhJgFuy0ng4a3ef3kHRkuP3EcOQiyuqx+wI1XypubnqXXaEajXq0F++aeLqjwmDhzHeO/al3WEotozgLytFkYrawc6+R89hATU+PwVTAInoKOduzZjR+WXQW+U9t0hqK0x8+wjlvWiDnu3qs0qbL6+K/qItnbetRd1LI0G+8iJ6AS44O1YXoTos5I/FEl7qZlUAO/zEFdhMaGMoZ1FtlOn//OVWVY/ZOGuQm3bAbC5JkdFiEHVl4E5tmWIMRmgl+1/Spay6oBeS79PolKO+smk9lAJ32U5PcQY6K0/bSJpUbmJTu1KAh+BriswCAe7ERR7FuD37ML1FU43qJJ2cw9O/KPtaFov60jTcr0nqS6p1ZCe+cRSTEUa3Y4KfzAKSbbgVsB1+ZpdeB+iJ5q+joss9zLbVa1MR/rgMYWckZuL2/HIz4bP47FKTn4QwmYXjx1nJh3mfoNXJT9PLBzrci69kiKoCUoyAAh3XH4a9V1D/i6GYVxXc9jkYQqeYbnhYTpL5y3uy2tE7zfeU6RiL4Do1rdOdj+Bw74C6T1667AQ9u2kmGqfF6OYOTG6Z0zc87sZe7y3o2knMgRrjHq6WAFEWXc6aBWM0vPQSdG4hiJujgQHVf966DqOEZL8lbBU3fnXGj64VHpy4RHrj8qafNas4y4UrCj2Uc+f914sil6bRqi6lsfkHwewo7W5OZXg4ucnrHmIAnxmCczkjp+OD2aBREdwEFeA/GmxtU95UTC8u0xfz+8GXaS7IfWmLONwl0CekiMf17ecvkmOh3J/wlgUEvBdscMB8h2e9O2ZjeBq0jDAUOoXcLlBWeLK8NKV6112R9rnOxBZXln7C/pBNSGbGkt1DQjH3CkcUaLiPO8X9b1u5uKaYZFzrz2TpuGCivlFVlUzjRY3W4Gi7iFnmJQuO/x+3BFYiOwaph4Pyxwz5QDaDgiV4YBhuVrGHLv9MGEVtMLEGmJrEz8qnj8EJbaYWdZ7K/cuhXqqUypmRR5f+/DWgnev1xy0w47umQ/EQQjuh1Y1G9ooNhCRpM8V4wJ0lg/J8SfXuxHrd/ewI3LvWd2s1bwXDazHb2NYfa6E4dufwenU4xThY2ocULSj+tzqvZ6LrgSmLYbeLE6nfSORRHWcY+ybJWJIRliukC77msgB+3+dQnco+zqjH4gUY8W+//9BtpNKh8d04urWPKpYxCBMpkzdczxT3JlWNHNYOLc3f1aQ6jkAbGOCdDfdo+EjkIoapeIEu56M6klQxMaCOuZ+aFA+b03GHKRbVynhRG1FHe/XNx2D2DtWTSWJUaZFdpIGqu1W6Tq43Sq18AhqZ4b9IdGntKsGQgRiOwEF82iZS5lxn80EQm/gAbuIO8+FJUteamctZdVW92ZSfEqf9Qdh4R5z+JIXjsCsGPShM2iJSQX7Hhc692YUob4tC8JP6qxTv8utKIEAAxy84dBLFCB8gKGn38ZzVYMMbXealrXBoJhIZZzAzHa8d9awgqhYyuErN6VBwAqAlKWLy3y0FPG+9r3ra5acmjk2MEV3s/ThHHCM3SJakbuaABnbzyV1l0XBVT6uOtZctEAMm5RuDT3DBHTtCDqmq0JxL7SW9ntK+5RPAFEQqgDtAR9BiPctZPEcWv/FYvabmBa0s5JbDFTfZ6SII/kB9HfRSyYiYDiBsxWOy8lymUcWCmQDVNswNiyUoXNZ9T2Qs5TSOighpPnMEijof4LZ/roQAtGIJ61rrOa8i/bWll5M3k0chP4KAVJqh40E25/a6NeKLVAQiRZ9JiscNpZsuFArXJnZo6AXWFsuudCnezZmTKaLqqL0hwE7AAA7hhZYNZo6j4z7CnugtTYziKxp0MA2J/B6V756n5JX85URPqRedBgcGYhMeUkWHdPuEH3+OcpA7cu01ZDHemkcZadLDpWcaSJ4Yx8uPJZBtAYwsY8yc+rNL8poQee/DdU5vvI+BGKcUHfQRCnWX8i71Y75RgbPzwVu52x3gP7Os/Ge1i+8B7P/eEIVxQwYlG9zB2xwoRe4GQwnPmM0lLRkLjAn+efB61/T+nLmumzrpApZ1OGyt3czq9/rsjW93MBWn4W9aDHrT905hZyXCw5Wz+5wbl2d/X3BhYxOMUS//ZhBR5i4Ig/zWy3sh0Vsa5SgxIdBrbV8iEf68OsNkmQV2rMdBLb4nP1RWcM9Hqljlz10sVMPKm2SYChp7oiTBRjGnjejEPmvlq+/olIKk/zmXQcnk4JxiB7QRByhvtszDdfkZ5ESiNujAbXcLvBsYUG/WigwVZfSsc6SGeNiZkxZQubgtlRMIMlaz0XUtKPo6B6TYfFTXXpZ+sbw8EhwTwnnR6b7XILHfGOoxM8tCSFeHfH6zBr8iG2sLVO05q6uHyWFRkdpY8DLxyttHENur810BChUHV5oDd9TVZeu+ml2vguMvGv6bDjp7Y/JVI10rTmzKvHQIOSVmCNSUsdCSPUXXDOdb8ryuxzEs0ix83UqXho7UZElDV0+brD8LtmfoxyWK4mliZUh7QYXjs1qb19Z/8MZ4Xkci6ZOwjH1iA8HwejG2XzdkDGhkoVKGAzzUwqtHcxb2kUl5yWms9Big9QBOgSNVDOkSec76oXgTl4uyFPaZlWF1r5E5GhgHevVxdz3f4xLnoKB3i8EuTbfAX8YWTyT9yDSEcB4Mol3cgcADtIubF03WLXGw64wo7vBTD5Qf9cW6wAzDJd6rttgIj5pp5rxSjb3bF1kEvO/Tj364qcnk9p11ht0IWMj6mK1HOXSCen4XBn+tY5zI5vFK/XXmII7p0XlXp6iTFdPjFTsqIsDY0dGheJIDeVbWSLW3k1ljtN9A0KLrWT0N5H4YlkoA+ZsiJzBGJjd5nQeUy8lC+ojFLW/ZXLAJYtkzAqbBsv0Ll2S0+CED3uN86VkTPThW8YFHwHEp17v5iGnN7wW7/avsOliNTQPSBULk6BGabeEVHok3ywaL3oDPlY7YXsshYwCGlDgkFgWNlmN4DdPnQY8UNwsCfMQ1xDEX3rTAW/AuDaOsENdgruaYe3WdPDXezHPFnd09B3wHkZ2Ani56agrtRXw1b7Tk7Ihbn1A+UJLvivpSTMjcnjf8sPXALboeXgEJULuItF8UAdf3sMmGmCpM476y1AO051NEJcbDKB5byGJHyNoFsokpJJKd79PC6FYX2o8EyH2p42OmvYH1ugDwhktwHaxpJO4dz0Ciqgo2FkqVmr4OIrZ5Iqxzmxe4bUy9Ii3o8b4QuMO/P1xEYzSLpt0siYCAlOjhJTFSo4Ko8ia7Xzeo0VgMUDzdVcSDfSDQuHtxevAA8hm6cmZ1x7y0/R5pRZuRKyEajp+A0Ahs+N43HDthMbj8aEq1Bv4eb6Ve06XLGt/MF9Z+G6pGXVKix/NHmvPxUiFz3YBmq8CRZ6058QTQ8LkzwjgLxeQCYGrbEOsLNA+/VoETgBaSc4WKVYfAShxAj2NtSUnADMRWOfU52SQmhMDO47+dHRO0rjDoNjmhv6OhfZl2vJWWn/x0VjzprIOWVrWcQxHaW+xlFklzYAeLbdBLYAy4gUgkAAt+L6GlNfpeFfJtlEfPDoYopCjkf5xkNCkar2rLaPdz9g9tBHq0FM2ZNaAMjUshRbAid//aTJVXTZ5LpGoFYDQfqnZ9Q9tli8rKV2qxqWLKgzrM+KU7ze1AAA=="};
var NS = "http://www.w3.org/2000/svg", W = 1600, H = 900;
var TOOL_ID = "M2.S14.T14.C83.2D1", DONE_ID = TOOL_ID + ".DONE";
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
// TITLE: Thread Art Co-prime Check
// KEY: thread_art_coprime_check
// PICS: hero_thread

/* NCERT Ganita Prakash Grade 6 ch 5 "Prime Time", co-prime numbers (plan v71 slot M2.S14.T14.C83.2D1).
   Learning object: a thread tied to every gap-th peg of a circle of pegs. It touches every peg exactly when the number of pegs and the gap
   are co-prime (their only common factor is 1). The child predicts, sets pegs + gap, presses Draw and reads the gold / grey pegs.
   The last card has no pegs: two factor lists per pair, filled by tapping. */
Object.assign(STR, {
  title: ["Thread Art Co-prime Check", "धागा-कला सह-अभाज्य जाँच", "દોરા-કળા સહ-અવિભાજ્ય ચકાસણી"],
  blurb: ["Thread round the pegs. Does it touch every peg?", "कीलों पर धागा घुमाओ। क्या हर कील छुएगा?", "ખીલી પર દોરો ફેરવો. શું દરેક ખીલીને અડશે?"],
  finishTitle: ["Co-prime means only 1 is shared", "सह-अभाज्य यानी सिर्फ़ 1 साझा है", "સહ-અવિભાજ્ય એટલે ફક્ત 1 સહિયારો"],
  /* the task card */
  tPred: ["{n} pegs, gap {g}. Will the thread touch every peg?", "{n} कीलें, अंतर {g}। क्या धागा हर कील को छुएगा?", "{n} ખીલી, અંતર {g}. શું દોરો દરેક ખીલીને અડશે?"],
  tDraw: ["Set {n} pegs and gap {g}, then press Draw.", "{n} कीलें और अंतर {g} चुनो, फिर खींचो दबाओ।", "{n} ખીલી અને અંતર {g} પસંદ કરો, પછી દોરો દબાવો."],
  tFind: ["Find a gap below 12 that reaches all 12 pegs.", "12 कीलों के लिए 12 से छोटा ऐसा अंतर खोजो जो हर कील छुए।", "12 ખીલી માટે 12 થી નાનું એવું અંતર શોધો જે દરેક ખીલીને અડે."],
  tFac: ["What is the biggest number that divides both {a} and {b}?", "वह सबसे बड़ी संख्या कौन-सी है जो {a} और {b} दोनों को भाग देती है?", "{a} અને {b} બંનેને ભાગતી સૌથી મોટી સંખ્યા કઈ છે?"],
  tPrime: ["Is {b} a prime number?", "क्या {b} एक अभाज्य संख्या है?", "શું {b} અવિભાજ્ય સંખ્યા છે?"],
  tCop: ["Are {a} and {b} co-prime?", "क्या {a} और {b} सह-अभाज्य हैं?", "શું {a} અને {b} સહ-અવિભાજ્ય છે?"],
  tMiss: ["On 12 pegs, which gap misses some pegs?", "12 कीलों पर कौन-सा अंतर कुछ कीलें छोड़ देता है?", "12 ખીલી પર કયું અંતર કેટલીક ખીલી છોડી દે છે?"],
  tCount: ["How many pegs did the thread touch?", "धागे ने कितनी कीलें छुईं?", "દોરાએ કેટલી ખીલીને સ્પર્શ કર્યો?"],
  tList: ["Tap the factors of {a} and {b}. Are they co-prime?", "{a} और {b} के गुणनखंड दबाओ। क्या वे सह-अभाज्य हैं?", "{a} અને {b} ના અવયવ ટેપ કરો. શું તે સહ-અવિભાજ્ય છે?"],
  /* the board */
  pegsW: ["{n} pegs", "{n} कीलें", "{n} ખીલી"], gapW: ["gap {g}", "अंतर {g}", "અંતર {g}"], drawW: ["Draw", "खींचो", "દોરો"],
  touchedW: ["Pegs touched", "छुई गई कीलें", "સ્પર્શાયેલી ખીલી"], outOf: ["{k} of {n}", "{n} में से {k}", "{n} માંથી {k}"], outOfQ: ["? of {n}", "{n} में से ?", "{n} માંથી ?"],
  coY: ["Co-prime", "सह-अभाज्य", "સહ-અવિભાજ્ય"], coN: ["Not co-prime", "सह-अभाज्य नहीं", "સહ-અવિભાજ્ય નથી"],
  shareW: ["Shared factor: {f}", "साझा गुणनखंड: {f}", "સહિયારો અવયવ: {f}"], shareOne: ["Shared factor: only 1", "साझा गुणनखंड: सिर्फ़ 1", "સહિયારો અવયવ: ફક્ત 1"],
  facOf: ["Factors of {m}", "{m} के गुणनखंड", "{m} ના અવયવ"], coQ: ["Co-prime?", "सह-अभाज्य?", "સહ-અવિભાજ્ય?"],
  sharedL: ["You marked shared: {l}", "आपके साझा: {l}", "તમારા સહિયારા: {l}"], pairW: ["Pair {k} of 3", "जोड़ी {k} / 3", "જોડી {k} / 3"],
  /* the message pill (each at most 44 characters in every language) */
  sayPred: ["Guess first. Will it touch every peg?", "पहले अनुमान लगाओ। क्या हर कील छुएगी?", "પહેલાં અંદાજ લગાવો. શું દરેક ખીલીને અડશે?"],
  sayDraw: ["Set {n} pegs, gap {g}. Press Draw.", "{n} कीलें, अंतर {g} चुनो। खींचो दबाओ।", "{n} ખીલી, અંતર {g} રાખો. દોરો દબાવો."],
  sayFind: ["Find a gap that touches every peg.", "ऐसा अंतर खोजो जो हर कील छुए।", "એવું અંતર શોધો જે દરેક ખીલીને અડે."],
  sayPick: ["Look at the pegs. Pick an answer.", "कीलों को देखो। उत्तर चुनो।", "ખીલી જુઓ. જવાબ પસંદ કરો."],
  sayList: ["Tap every factor. Then say co-prime?", "हर गुणनखंड दबाओ। फिर बताओ सह-अभाज्य?", "દરેક અવયવ ટેપ કરો. પછી કહો સહ-અવિભાજ્ય?"],
  mWait: ["Wait for the thread to finish.", "धागे को पूरा होने दो।", "દોરાને પૂરો થવા દો."],
  mSet: ["Not this card. Need {n} pegs, gap {g}.", "यह कार्ड नहीं। चाहिए {n} कीलें, अंतर {g}।", "આ કાર્ડ નથી. જોઈએ {n} ખીલી, અંતર {g}."],
  mOne: ["Gap 1 works! Try a gap above 1.", "अंतर 1 चलता है! 1 से बड़ा अंतर आज़माओ।", "અંતર 1 ચાલે! 1 થી મોટું અંતર અજમાવો."],
  mTwelve: ["Use 12 pegs for this card.", "इस कार्ड के लिए 12 कीलें लो।", "આ કાર્ડ માટે 12 ખીલી લો."],
  mBelow: ["The gap must be below 12.", "अंतर 12 से छोटा होना चाहिए।", "અંતર 12 થી નાનું હોવું જોઈએ."],
  finAll: ["All {n} pegs touched! {n}, {g} co-prime.", "सभी {n} कीलें छुईं! {n}, {g} सह-अभाज्य।", "બધી {n} ખીલી અડી! {n}, {g} સહ-અવિભાજ્ય."],
  finSome: ["Only {k} of {n} pegs. {n}, {g} share {f}.", "सिर्फ़ {k}/{n} कीलें। {n}, {g} में {f} साझा।", "ફક્ત {k}/{n} ખીલી. {n}, {g} માં {f} સહિયારો."],
  rDrawSome: ["A shared factor means missed pegs.", "साझा गुणनखंड हो तो कीलें छूट जाती हैं।", "સહિયારો અવયવ હોય તો ખીલી રહી જાય છે."],
  rDrawAll: ["No shared factor, so every peg is touched.", "कोई साझा गुणनखंड नहीं, इसलिए हर कील छुई।", "કોઈ સહિયારો અવયવ નથી, તેથી દરેક ખીલી અડી."],
  rFind: ["Gap {g} touches every peg. Co-prime!", "अंतर {g} हर कील छूता है। सह-अभाज्य!", "અંતર {g} દરેક ખીલીને અડે છે. સહ-અવિભાજ્ય!"],
  missFind: ["Gap {g} misses pegs. 12 and {g} share {f}.", "अंतर {g} कीलें छोड़ता है। 12, {g} में {f} साझा।", "અંતર {g} ખીલી છોડે છે. 12, {g} માં {f} સહિયારો."],
  ansFind: ["Gap {g} works: 12 and {g} are co-prime.", "अंतर {g} चलता है: 12 और {g} सह-अभाज्य हैं।", "અંતર {g} ચાલે: 12 અને {g} સહ-અવિભાજ્ય છે."],
  ansDraw: ["Here is the thread: {n} pegs, gap {g}.", "यह रहा धागा: {n} कीलें, अंतर {g}।", "આ રહ્યો દોરો: {n} ખીલી, અંતર {g}."],
  rP: ["Good thinking! Now draw it and see.", "बढ़िया सोचा! अब खींचकर देखो।", "સરસ વિચાર્યું! હવે દોરીને જુઓ."],
  mP: ["Look at the pegs and the gap again.", "कीलों और अंतर को फिर देखो।", "ખીલી અને અંતર ફરી જુઓ."],
  aP: ["Draw it and see what happens.", "खींचकर देखो क्या होता है।", "દોરીને જુઓ શું થાય છે."],
  rF: ["Yes! {n} and {g} share {f}.", "हाँ! {n} और {g} में {f} साझा है।", "હા! {n} અને {g} માં {f} સહિયારો છે."],
  mF: ["Which numbers divide both {n} and {g}?", "कौन-सी संख्याएँ {n} और {g} दोनों को बाँटती हैं?", "કઈ સંખ્યાઓ {n} અને {g} બંનેને ભાગે છે?"],
  aF: ["The biggest shared factor is {f}.", "सबसे बड़ा साझा गुणनखंड {f} है।", "સૌથી મોટો સહિયારો અવયવ {f} છે."],
  rPr: ["{b} is not prime, yet co-prime with {n}!", "{b} अभाज्य नहीं, फिर भी {n} से सह-अभाज्य!", "{b} અવિભાજ્ય નથી, છતાં {n} સાથે સહ-અવિભાજ્ય!"],
  mPr: ["Does {b} have factors besides 1 and {b}?", "क्या {b} के 1 और {b} के अलावा गुणनखंड हैं?", "{b} ના 1 અને {b} સિવાય અવયવ છે?"],
  aPr: ["{b} has factors {l}: not prime.", "{b} के गुणनखंड {l}: अभाज्य नहीं।", "{b} ના અવયવ {l}: અવિભાજ્ય નથી."],
  rCo: ["Yes! {n} and {g} share only the factor 1.", "हाँ! {n} और {g} में सिर्फ़ गुणनखंड 1 साझा है।", "હા! {n} અને {g} માં ફક્ત અવયવ 1 સહિયારો છે."],
  mCo: ["Did the thread touch every peg?", "क्या धागे ने हर कील छुई?", "શું દોરાએ દરેક ખીલી અડી?"],
  aCo: ["Only 1 is shared, so they are co-prime.", "सिर्फ़ 1 साझा है, इसलिए सह-अभाज्य हैं।", "ફક્ત 1 સહિયારો છે, તેથી સહ-અવિભાજ્ય છે."],
  rMs: ["Yes! 12 and {x} share the factor {f}.", "हाँ! 12 और {x} में गुणनखंड {f} साझा है।", "હા! 12 અને {x} માં અવયવ {f} સહિયારો છે."],
  mMs: ["Which gap shares a factor with 12?", "कौन-सा अंतर 12 से कोई गुणनखंड साझा करता है?", "કયું અંતર 12 સાથે કોઈ અવયવ વહેંચે છે?"],
  aMs: ["Gap {x} shares the factor {f} with 12.", "अंतर {x} का 12 से गुणनखंड {f} साझा है।", "અંતર {x} નો 12 સાથે અવયવ {f} સહિયારો છે."],
  rCn: ["Right! The thread touches {k} pegs.", "सही! धागा {k} कीलें छूता है।", "સાચું! દોરો {k} ખીલીને અડે છે."],
  mCn: ["Count the gold pegs on the circle.", "घेरे की सुनहरी कीलें गिनो।", "વર્તુળની સોનેરી ખીલી ગણો."],
  aCn: ["The gold pegs are {k} in all.", "सुनहरी कीलें कुल {k} हैं।", "સોનેરી ખીલી કુલ {k} છે."],
  mExtra: ["{x} does not divide {m} exactly.", "{x} से {m} पूरा नहीं बँटता।", "{x} થી {m} પૂરો ભાગાતો નથી."],
  mMissing: ["A factor of {m} is still missing.", "{m} का एक गुणनखंड अभी छूटा है।", "{m} નો એક અવયવ હજી રહી ગયો છે."],
  mShare: ["{a} and {b} share the factor {f}.", "{a} और {b} में गुणनखंड {f} साझा है।", "{a} અને {b} માં અવયવ {f} સહિયારો છે."],
  mOnly1: ["{a} and {b} share only the factor 1.", "{a} और {b} में सिर्फ़ गुणनखंड 1 साझा है।", "{a} અને {b} માં ફક્ત અવયવ 1 સહિયારો છે."],
  rLCo: ["Right! {a} and {b} are co-prime.", "सही! {a} और {b} सह-अभाज्य हैं।", "સાચું! {a} અને {b} સહ-અવિભાજ્ય છે."],
  rLNo: ["Right! {a} and {b} share the factor {f}.", "सही! {a} और {b} में गुणनखंड {f} साझा है।", "સાચું! {a} અને {b} માં અવયવ {f} સહિયારો છે."],
  aLCo: ["{a} and {b}: only 1 is shared. Co-prime.", "{a}, {b}: सिर्फ़ 1 साझा है। सह-अभाज्य।", "{a}, {b}: ફક્ત 1 સહિયારો છે. સહ-અવિભાજ્ય."],
  aLNo: ["{a} and {b} share {f}: not co-prime.", "{a}, {b} में {f} साझा: सह-अभाज्य नहीं।", "{a}, {b} માં {f} સહિયારો: સહ-અવિભાજ્ય નથી."],
  /* hints: orienting, strategic, specific */
  hPeg1: ["Which pegs does the thread touch?", "धागा कौन-सी कीलें छूता है?", "દોરો કઈ ખીલીને અડે છે?"],
  hPeg2: ["All pegs if {n} and {g} share just 1.", "{n} और {g} में सिर्फ़ 1 साझा तो हर कील छुए।", "{n}, {g} માં ફક્ત 1 સહિયારો તો દરેક ખીલી અડે."],
  hPeg3: ["{n}: {a} | {g}: {b} Shared but 1?", "{n}: {a} | {g}: {b} 1 से अधिक साझा?", "{n}: {a} | {g}: {b} 1 સિવાય સહિયારો?"],
  hFnd2: ["All pegs if 12 and the gap share just 1.", "12 और अंतर में सिर्फ़ 1 साझा तो हर कील छुए।", "12 અને અંતરમાં 1 જ સહિયારો તો બધી ખીલી અડે."],
  hFnd3: ["12: 1,2,3,4,6,12. Avoid gaps with those.", "12: 1,2,3,4,6,12। इन वाले अंतर छोड़ो।", "12: 1,2,3,4,6,12. આવાં અંતર છોડો."],
  hF1: ["Which numbers divide {n} exactly?", "कौन-सी संख्याएँ {n} को पूरा बाँटती हैं?", "કઈ સંખ્યાઓ {n} ને પૂરો ભાગે છે?"],
  hF2: ["Now which numbers divide {g} exactly?", "अब कौन-सी संख्याएँ {g} को पूरा बाँटती हैं?", "હવે કઈ સંખ્યાઓ {g} ને પૂરો ભાગે છે?"],
  hF3: ["Pick the biggest one in both lists.", "दोनों सूचियों में सबसे बड़ी चुनो।", "બંને યાદીમાં સૌથી મોટી પસંદ કરો."],
  hPr1: ["A prime has only two factors: 1 and itself.", "अभाज्य के सिर्फ़ दो गुणनखंड: 1 और वह स्वयं।", "અવિભાજ્યના ફક્ત બે અવયવ: 1 અને તે પોતે."],
  hPr2: ["List all the factors of {b}.", "{b} के सभी गुणनखंड लिखो।", "{b} ના બધા અવયવ લખો."],
  hPr3: ["{b} has factors {l}. Is it prime?", "{b} के गुणनखंड {l}। क्या यह अभाज्य है?", "{b} ના અવયવ {l}. શું તે અવિભાજ્ય છે?"],
  hL1: ["Tap every number that divides {a} exactly.", "{a} को पूरा बाँटने वाली हर संख्या दबाओ।", "{a} ને પૂરો ભાગતી દરેક સંખ્યા ટેપ કરો."],
  hL2: ["Do the same for {b}. Then compare.", "यही {b} के लिए करो। फिर तुलना करो।", "આ જ {b} માટે કરો. પછી સરખાવો."],
  hL3: ["Is any factor but 1 in both lists?", "क्या 1 के अलावा कोई गुणनखंड दोनों में है?", "શું 1 સિવાયનો કોઈ અવયવ બંનેમાં છે?"],
  /* the worked lines behind the ? button */
  wJump: ["The thread jumps {g} pegs each time.", "धागा हर बार {g} कीलें आगे जाता है।", "દોરો દર વખતે {g} ખીલી આગળ જાય છે."],
  wTouch: ["It touches {k} of {n} pegs.", "यह {n} में से {k} कीलें छूता है।", "તે {n} માંથી {k} ખીલીને અડે છે."],
  wShare: ["{n} and {g} share the factor {f}.", "{n} और {g} में गुणनखंड {f} साझा है।", "{n} અને {g} માં અવયવ {f} સહિયારો છે."],
  wOne: ["{n} and {g} share only 1: co-prime.", "{n} और {g} में सिर्फ़ 1 साझा: सह-अभाज्य।", "{n} અને {g} માં ફક્ત 1 સહિયારો: સહ-અવિભાજ્ય."],
  wRule: ["Every peg is touched when the numbers are co-prime.", "संख्याएँ सह-अभाज्य हों तो हर कील छुई जाती है।", "સંખ્યાઓ સહ-અવિભાજ્ય હોય તો દરેક ખીલી અડે છે."]
});

var PAIRS = [[18, 35], [15, 37], [30, 415]];
var RR = [
  { n: 12, g: 4, steps: ["pickP", "draw", "pickF"], flip: 0, fo: [3, 2, 4] },
  { n: 13, g: 4, steps: ["pickP", "draw", "pickPr"], flip: 0 },
  { n: 12, g: 5, steps: ["pickP", "draw", "pickCo"], flip: 1 },
  { n: 12, g: 0, find: true, steps: ["draw", "pickMs"], mo: [5, 9, 7] },
  { n: 10, g: 4, steps: ["pickP", "draw", "pickCn"], flip: 1, co: [2, 10, 5] },
  { pairs: true, steps: ["list0", "list1", "list2"] }
];
var TH_PX = { cx: 0, cy: 0, rad: 0 };

function divs(m) { var o = [], i; for (i = 1; i <= m; i++) if (m % i === 0) o.push(i); return o; }
function isPr(m) { return m > 1 && divs(m).length === 2; }
function cands(m) {   /* every factor of m plus the smallest non-factors, so a child has to test each one */
  var c = divs(m), want = Math.max(8, c.length + 2), i = 2;
  while (c.length < want) { if (m % i !== 0) c.push(i); i++; }
  return c.sort(function (a, b) { return a - b; });
}
function lst(a) { return a.join(","); }
function yn(r, yes) { var a = [tr("yes"), tr("no")]; if (r.flip) a.reverse(); return { opts: a, ans: yes ? tr("yes") : tr("no") }; }
function segMs(len) { return clampN(Math.round(2400 / Math.max(len, 1)), 140, 480); }
function thrLen(w) { return w.dn / gcd(w.dn, w.dg); }
function isFin(w) { return !!w.dn && (w.fin || now() - w.t0 >= thrLen(w) * segMs(thrLen(w))); }
function busy(w) { return !!w.dn && !isFin(w); }
function clearThread(w) { w.dn = 0; w.dg = 0; w.t0 = 0; w.fin = false; w.finAt = 0; }
function setN(d) { var w = S.w; if (busy(w)) { softMiss(tr("mWait")); return; } w.n = clampN(w.n + d, 6, 24); clearThread(w); sfx.tick(); }
function setG(d) { var w = S.w; if (busy(w)) { softMiss(tr("mWait")); return; } w.g = clampN(w.g + d, 1, 12); clearThread(w); sfx.tick(); }
function doDraw() {
  var w = S.w; if (busy(w)) { softMiss(tr("mWait")); return; }
  w.dn = w.n; w.dg = w.g; w.t0 = now(); w.fin = false; w.finAt = 0;
  var len = thrLen(w); tween(len * segMs(len) + 200); sfx.fold();
}
function finSay(w) {   /* the thread has come home: say what it touched */
  var r = roundOf(), n = w.dn, g = w.dg, gc = gcd(n, g), text;
  if (r.find && n !== 12) text = tr("mTwelve"); else if (r.find && g === 1) text = tr("mOne"); else if (r.find && g >= 12) text = tr("mBelow");
  else if (!r.find && (n !== r.n || g !== r.g)) text = tr("mSet", { n: r.n, g: r.g });
  else text = gc === 1 ? tr("finAll", { n: n, g: g }) : tr("finSome", { k: n / gc, n: n, g: g, f: gc });
  if (gc === 1) sfx.ok(); else sfx.tick();
  say(text, "info");
}
function thr(w) {   /* the thread state for this frame (and the moment it finishes) */
  if (!w.dn) return null;
  var len = thrLen(w), seg = segMs(len), e = now() - w.t0;
  if (!w.fin && e >= len * seg) { w.fin = true; w.finAt = now(); finSay(w); }
  return { len: len, seg: seg, e: e, fin: w.fin, cnt: w.fin ? len : Math.min(len, 1 + Math.floor(e / seg)), gc: gcd(w.dn, w.dg) };
}
function setDrawn(w, n, g) { w.n = n; w.g = g; w.dn = n; w.dg = g; w.t0 = now() - 60000; w.fin = true; w.finAt = 0; }
function pairOf(id) { return PAIRS[+id.slice(4)]; }
function facOk(sel, m) { return lst(sel.slice().sort(function (a, b) { return a - b; })) === lst(divs(m)); }
function sharedOf(sa, sb) { return sa.filter(function (x) { return sb.indexOf(x) >= 0; }).sort(function (a, b) { return a - b; }); }
function toggle(k, side, v) { var a = side ? S.w.sb[k] : S.w.sa[k], i = a.indexOf(v); if (i >= 0) a.splice(i, 1); else a.push(v); sfx.tick(); }
function lstFac(n, g) { return { n: n, g: g, a: lst(divs(n)), b: lst(divs(g)) }; }
function badGap(r) { return r.mo.filter(function (o) { return gcd(12, o) > 1; })[0]; }

ENG = {
  rounds: RR,
  steps: function (r) { return r.steps; },
  reset: function (r) { var w = { n: 12, g: 1, dn: 0, dg: 0, t0: 0, fin: false, finAt: 0, sa: [[], [], []], sb: [[], [], []], v: [null, null, null] }; return w; },
  task: function (r, id) {
    if (id === "pickP") return tr("tPred", { n: r.n, g: r.g });
    if (id === "draw") return r.find ? tr("tFind") : tr("tDraw", { n: r.n, g: r.g });
    if (id === "pickF") return tr("tFac", { a: r.n, b: r.g });
    if (id === "pickPr") return tr("tPrime", { b: r.g });
    if (id === "pickCo") return tr("tCop", { a: r.n, b: r.g });
    if (id === "pickMs") return tr("tMiss");
    if (id === "pickCn") return tr("tCount");
    var p = pairOf(id); return tr("tList", { a: p[0], b: p[1] });
  },
  say: function (r, id) {
    if (id === "pickP") return tr("sayPred");
    if (id === "draw") return r.find ? tr("sayFind") : tr("sayDraw", { n: r.n, g: r.g });
    if (id.indexOf("list") === 0) return tr("sayList");
    return tr("sayPick");
  },
  ready: function (r, id, w) {
    if (id === "draw") return isFin(w) && (r.find ? (w.dn === 12 && w.dg >= 2 && w.dg <= 11) : (w.dn === r.n && w.dg === r.g));
    if (id.indexOf("list") === 0) { var k = +id.slice(4); return w.v[k] !== null && w.sa[k].length > 0 && w.sb[k].length > 0; }
    return true;
  },
  judge: function (r, id, w) {
    if (id === "draw") { if (!r.find) return null; var f = gcd(12, w.dg); return f === 1 ? null : { kind: "find", g: w.dg, f: f }; }
    if (id.indexOf("list") === 0) {
      var k = +id.slice(4), p = PAIRS[k], i, gg = gcd(p[0], p[1]), sides = [[w.sa[k], p[0]], [w.sb[k], p[1]]];
      for (i = 0; i < 2; i++) {
        var sel = sides[i][0], m = sides[i][1], dv = divs(m), bad = sel.filter(function (x) { return dv.indexOf(x) < 0; })[0];
        if (bad != null) return { kind: "extra", x: bad, m: m };
        if (!facOk(sel, m)) return { kind: "missing", m: m };
      }
      return w.v[k] === (gg === 1) ? null : { kind: gg === 1 ? "only1" : "share", a: p[0], b: p[1], f: gg };
    }
    return null;
  },
  reveal: function (r, id, w) {
    if (id === "draw") setDrawn(w, r.find ? 12 : r.n, r.find ? 5 : r.g);
    if (id.indexOf("list") === 0) { var k = +id.slice(4), p = PAIRS[k]; w.sa[k] = divs(p[0]); w.sb[k] = divs(p[1]); w.v[k] = gcd(p[0], p[1]) === 1; }
  },
  pick: function (r, id) {
    if (id === "pickP") return yn(r, gcd(r.n, r.g) === 1);
    if (id === "pickPr") return yn(r, isPr(r.g));
    if (id === "pickCo") return yn(r, gcd(r.n, r.g) === 1);
    if (id === "pickF") return { opts: r.fo.map(String), ans: String(gcd(r.n, r.g)) };
    if (id === "pickCn") return { opts: r.co.map(String), ans: String(r.n / gcd(r.n, r.g)) };
    return { opts: r.mo.map(String), ans: String(badGap(r)) };
  },
  truth: function (r) {
    if (r.pairs) return PAIRS.map(function (p) { return p[0] + "," + p[1] + ":" + (gcd(p[0], p[1]) === 1 ? "co-prime" : "not"); }).join(" ");
    return r.find ? "gaps 5, 7, 11" : (r.n + "," + r.g + ": " + (r.n / gcd(r.n, r.g)) + " of " + r.n + (gcd(r.n, r.g) === 1 ? " co-prime" : " not co-prime"));
  },
  msg: function (r, id, kind, j) {
    var w = S.w, n = r.n, g = r.g, gc = gcd(n, g || 1);
    if (id === "pickP") return tr(kind === "right" ? "rP" : kind === "ans" ? "aP" : "mP");
    if (id === "pickF") return kind === "right" ? tr("rF", { n: n, g: g, f: gc }) : kind === "ans" ? tr("aF", { f: gc }) : tr("mF", { n: n, g: g });
    if (id === "pickPr") return kind === "right" ? tr("rPr", { b: g, n: n }) : kind === "ans" ? tr("aPr", { b: g, l: lst(divs(g)) }) : tr("mPr", { b: g });
    if (id === "pickCo") return kind === "right" ? tr("rCo", { n: n, g: g }) : kind === "ans" ? tr("aCo") : tr("mCo");
    if (id === "pickMs") { var x = badGap(r), f = gcd(12, x); return kind === "right" ? tr("rMs", { x: x, f: f }) : kind === "ans" ? tr("aMs", { x: x, f: f }) : tr("mMs"); }
    if (id === "pickCn") return kind === "right" ? tr("rCn", { k: n / gc }) : kind === "ans" ? tr("aCn", { k: n / gc }) : tr("mCn");
    if (id === "draw") {
      if (kind === "right") return r.find ? tr("rFind", { g: w.dg }) : tr(gcd(r.n, r.g) === 1 ? "rDrawAll" : "rDrawSome");
      if (kind === "ans") return r.find ? tr("ansFind", { g: 5 }) : tr("ansDraw", { n: r.n, g: r.g });
      return tr("missFind", { g: j.g, f: j.f });
    }
    var p = pairOf(id), co = gcd(p[0], p[1]) === 1;
    if (kind === "right") return co ? tr("rLCo", { a: p[0], b: p[1] }) : tr("rLNo", { a: p[0], b: p[1], f: gcd(p[0], p[1]) });
    if (kind === "ans") return co ? tr("aLCo", { a: p[0], b: p[1] }) : tr("aLNo", { a: p[0], b: p[1], f: gcd(p[0], p[1]) });
    if (j.kind === "extra") return tr("mExtra", { x: j.x, m: j.m });
    if (j.kind === "missing") return tr("mMissing", { m: j.m });
    return j.kind === "share" ? tr("mShare", { a: j.a, b: j.b, f: j.f }) : tr("mOnly1", { a: j.a, b: j.b });
  },
  hints: function (r, id) {
    if (id.indexOf("list") === 0) { var p = pairOf(id); return [tr("hL1", { a: p[0] }), tr("hL2", { b: p[1] }), tr("hL3")]; }
    if (id === "pickF") return [tr("hF1", { n: r.n }), tr("hF2", { g: r.g }), tr("hF3")];
    if (id === "pickPr") return [tr("hPr1"), tr("hPr2", { b: r.g }), tr("hPr3", { b: r.g, l: lst(divs(r.g)) })];
    if (r.find) return [tr("hPeg1"), tr("hFnd2"), tr("hFnd3")];
    return [tr("hPeg1"), tr("hPeg2", { n: r.n, g: r.g }), tr("hPeg3", lstFac(r.n, r.g))];
  },
  working: function (r) {
    if (r.pairs) return PAIRS.map(function (p) { var f = gcd(p[0], p[1]); return f === 1 ? tr("wOne", { n: p[0], g: p[1] }) : tr("wShare", { n: p[0], g: p[1], f: f }); });
    if (r.find) return [tr("wJump", { g: 5 }), tr("wShare", { n: 12, g: 4, f: 4 }), tr("wRule")];
    var f = gcd(r.n, r.g);
    return [tr("wJump", { g: r.g }), tr("wTouch", { k: r.n / f, n: r.n }), f === 1 ? tr("wOne", { n: r.n, g: r.g }) : tr("wShare", { n: r.n, g: r.g, f: f })];
  },
  snap: function (r, w, id) {
    var o = { pegs: w.n, gap: w.g, pegsDrawn: w.dn, gapDrawn: w.dg, threadDone: isFin(w), reached: w.dn && isFin(w) ? w.dn / gcd(w.dn, w.dg) : 0, coprimeTick: w.dn && isFin(w) ? gcd(w.dn, w.dg) === 1 : null };
    if (r.pairs) { o.factorsA = w.sa; o.factorsB = w.sb; o.verdicts = w.v; }
    return o;
  },
  solve: function (r, id, w) {
    if (id === "draw") setDrawn(w, r.find ? 12 : r.n, r.find ? 5 : r.g);
    if (id.indexOf("list") === 0) this.reveal(r, id, w);
  },
  wrong: function (r, id, w) {
    if (id === "draw" && r.find) setDrawn(w, 12, 9);
    if (id.indexOf("list") === 0) { var k = +id.slice(4), p = PAIRS[k]; w.sa[k] = divs(p[0]); w.sb[k] = divs(p[1]); w.v[k] = gcd(p[0], p[1]) !== 1; }
  },
  introArt: function (g, x, y, w, h) {
    var c = [x + w / 2, y + h / 2], i, n = 12, p = []; for (i = 0; i < n; i++) p.push(polar(c, 120, -90 + 30 * i));
    el("path", { d: pathOf([p[0], p[5], p[10], p[3], p[8], p[1], p[6], p[11], p[4], p[9], p[2], p[7]]), fill: "none", stroke: C.purple, "stroke-width": 3 }, g);
    p.forEach(function (q) { el("circle", { cx: q[0], cy: q[1], r: 9, fill: C.star, stroke: C.starEdge, "stroke-width": 3 }, g); });
  },
  geo: function () { var w = S.w; return { cx: TH_PX.cx, cy: TH_PX.cy, rad: TH_PX.rad, n: w.n, g: w.g, dn: w.dn, dg: w.dg, fin: isFin(w) }; },
  draw: function (g, bw, bh) {
    var id = stepId();
    if (id.indexOf("list") === 0) drawLists(g, bw, bh, +id.slice(4)); else drawPegs(g, bw, bh, id);
  },
  pillKeys: { sayPred: 0, sayDraw: { n: 13, g: 4 }, sayFind: 0, sayPick: 0, sayList: 0, mWait: 0, mSet: { n: 13, g: 4 }, mOne: 0, mTwelve: 0, mBelow: 0,
    finAll: { n: 24, g: 11 }, finSome: { k: 12, n: 24, g: 12, f: 12 }, rDrawSome: 0, rDrawAll: 0, rFind: { g: 11 }, missFind: { g: 10, f: 12 }, ansFind: { g: 5 }, ansDraw: { n: 13, g: 4 },
    rP: 0, mP: 0, aP: 0, rF: { n: 12, g: 4, f: 4 }, mF: { n: 12, g: 4 }, aF: { f: 4 }, rPr: { b: 4, n: 13 }, mPr: { b: 4 }, aPr: { b: 4, l: "1,2,4" },
    rCo: { n: 12, g: 5 }, mCo: 0, aCo: 0, rMs: { x: 9, f: 3 }, mMs: 0, aMs: { x: 9, f: 3 }, rCn: { k: 5 }, mCn: 0, aCn: { k: 5 },
    mExtra: { x: 83, m: 415 }, mMissing: { m: 415 }, mShare: { a: 30, b: 415, f: 5 }, mOnly1: { a: 15, b: 37 }, rLCo: { a: 15, b: 37 }, rLNo: { a: 30, b: 415, f: 5 },
    aLCo: { a: 15, b: 37 }, aLNo: { a: 30, b: 415, f: 5 }, hPeg1: 0, hPeg2: { n: 13, g: 4 }, hPeg3: { n: 12, g: 4, a: "1,2,3,4,6,12", b: "1,2,4" }, hFnd2: 0, hFnd3: 0,
    hF1: { n: 12 }, hF2: { g: 4 }, hF3: 0, hPr1: 0, hPr2: { b: 4 }, hPr3: { b: 4, l: "1,2,4" }, hL1: { a: 415 }, hL2: { b: 415 }, hL3: 0 }
};

/* ---- the circle of pegs (rounds 1-5) ---- */
function drawPegs(g, bw, bh, id) {
  var r = roundOf(), w = S.w, isDraw = id === "draw", th = thr(w), n = th ? w.dn : (isDraw ? w.n : r.n), gap = th ? w.dg : (isDraw ? w.g : r.g);
  var rad = Math.min(168, (bh - 176) / 2), zl = 400, zr = isDraw ? bw - 44 - 400 - 18 : bw - 26, cx = (zl + zr) / 2, cy = bh / 2, i;
  TH_PX.cx = cx; TH_PX.cy = cy; TH_PX.rad = rad;
  var pos = function (k) { return polar([cx, cy], rad, -90 + 360 * k / n); };
  var seq = []; if (th) for (i = 0; i < th.len; i++) seq.push((i * gap) % n);
  var reached = {}; if (th) for (i = 0; i < th.cnt; i++) reached[seq[i]] = true;
  el("circle", { cx: cx, cy: cy, r: rad + 14, fill: "#fff", stroke: C.hair, "stroke-width": 4 }, g);
  if (th) for (i = 0; i < th.len; i++) {   /* the thread, one segment per step, the last one coming home to peg 0 */
    var a = pos(seq[i]), b = pos(seq[(i + 1) % th.len]), t = clampN((th.e - i * th.seg) / th.seg, 0, 1);
    if (th.len > 1 && t > 0) gline(g, a, lerpP(a, b, t), C.purple, 5, null);
  }
  for (i = 0; i < n; i++) {   /* pegs, then their numbers outside the ring */
    var p = pos(i), got = !!reached[i], miss = th && th.fin && !got, pr = n > 16 ? 13 : 16;
    if (i === 0) el("circle", { cx: p[0], cy: p[1], r: pr + 10, fill: "none", stroke: C.coral, "stroke-width": 4 }, g);
    el("circle", { cx: p[0], cy: p[1], r: got ? pr + 3 : pr, fill: got ? C.star : miss ? "#C9CFD9" : "#fff", stroke: got ? C.starEdge : miss ? "#9AA5B5" : C.accent, "stroke-width": 3 }, g);
    var q = polar([cx, cy], rad + 44, -90 + 360 * i / n);
    txt(g, String(i), q[0], q[1] + 11, { size: "micro", anchor: "middle", weight: got ? BOLD : REG, fill: miss ? C.inkSoft : C.ink });
  }
  /* the read-out: pegs touched, the co-prime tick, the shared factor */
  var x0 = 40, cw = 330, ch = 300, y0 = (bh - ch) / 2, fin = th && th.fin;
  card(g, x0, y0, cw, ch, { flat: true, r: 24 });
  txt(g, tr("touchedW"), x0 + 24, y0 + 50, { size: "micro", weight: REG, fill: C.inkSoft, maxw: cw - 48 });
  txt(g, th ? tr("outOf", { k: th.cnt, n: n }) : tr("outOfQ", { n: n }), x0 + 24, y0 + 122, { size: "xl", fill: C.ink, maxw: cw - 48, sizes: ["xl", "speech", "prompt"] });
  if (fin) {
    var ok = th.gc === 1, ty = y0 + 190, pp = anim(w.finAt, 500), ic = grp(g, pp ? { class: "np-pop", style: pp } : {});
    if (ok) { el("circle", { cx: x0 + 40, cy: ty, r: 20, fill: C.good }, ic); tickMark(ic, x0 + 40, ty + 1, 20, "#fff"); }
    else el("circle", { cx: x0 + 40, cy: ty, r: 20, fill: "#fff", stroke: "#9AA5B5", "stroke-width": 4 }, ic);
    txt(g, tr(ok ? "coY" : "coN"), x0 + 80, ty + 11, { size: "label", fill: ok ? C.goodDark : C.inkSoft, maxw: cw - 96, sizes: ["label", "micro"] });
    txt(g, ok ? tr("shareOne") : tr("shareW", { f: th.gc }), x0 + 24, y0 + 258, { size: "micro", weight: REG, fill: C.ink, maxw: cw - 48 });
  }
  if (!isDraw) return;
  /* the controls: pegs, gap, Draw (handlers last in the code, nothing is drawn over them) */
  var px = bw - 44 - 400, py = (bh - 344) / 2, off = S.closed || busy(w);
  stepper(g, "pegs", px, py, 400, 104, tr("pegsW", { n: w.n }), function () { setN(-1); }, function () { setN(1); }, { off: off, minusOff: w.n <= 6, plusOff: w.n >= 24 });
  stepper(g, "gap", px, py + 120, 400, 104, tr("gapW", { g: w.g }), function () { setG(-1); }, function () { setG(1); }, { off: off, minusOff: w.g <= 1, plusOff: w.g >= 12 });
  mkIconBtn(g, "draw", "Draw the thread", px, py + 240, 400, 104, function (gg, x, y, col) {
    var c = [x, y], k, pts = []; for (k = 0; k < 5; k++) pts.push(polar(c, 18, -90 + 144 * k));
    el("path", { d: pathOf([pts[0], pts[1], pts[2], pts[3], pts[4]]), fill: "none", stroke: col, "stroke-width": 4, "stroke-linejoin": "round" }, gg);
    pts.forEach(function (q) { el("circle", { cx: q[0], cy: q[1], r: 5, fill: col }, gg); });
  }, tr("drawW"), doDraw, { kind: "primary", size: "prompt", disabled: off });
}

/* ---- the last card: two factor lists per pair, then co-prime or not ---- */
function drawLists(g, bw, bh, k) {
  var p = PAIRS[k], w = S.w, yT = Math.max(44, (bh - 380) / 2), pitch = 112, x0 = 44, side, i;
  var gg = gcd(p[0], p[1]);
  for (side = 0; side < 2; side++) {
    var m = p[side], cs = cands(m), sel = side ? w.sb[k] : w.sa[k], yy = yT + 42 + side * 162, dv = divs(m);
    txt(g, tr("facOf", { m: m }), x0, yy - 14, { size: "label", fill: C.accentDark, maxw: 600 });
    cs.forEach(function (v, j) {
      var on = sel.indexOf(v) >= 0, isF = dv.indexOf(v) >= 0, kind = S.closed ? (isF ? "good" : "ghost") : (on ? "primary" : "ghost");
      bbtn(g, "f" + side + ":" + v, "factor " + v, x0 + j * pitch, yy, 104, 104, String(v), (function (vv, sd) { return function () { toggle(k, sd, vv); }; })(v, side), { kind: kind, size: "label", dim: false, disabled: S.closed });
    });
  }
  var ys = yT + 356, shared = sharedOf(w.sa[k], w.sb[k]);
  txt(g, tr("sharedL", { l: shared.length ? lst(shared) : "–" }), x0, ys, { size: "label", weight: REG, fill: C.inkSoft, maxw: 900 });
  var vx = 1220;
  txt(g, tr("coQ"), vx, yT + 28, { size: "label", fill: C.accentDark, maxw: bw - 44 - vx });
  [[true, "yes"], [false, "no"]].forEach(function (o, j) {
    var chosen = w.v[k] === o[0], right = S.closed && (gg === 1) === o[0];
    bbtn(g, "v" + o[1], o[1], vx, yT + 42 + j * 120, bw - 44 - vx, 104, tr(o[1]), function () { w.v[k] = o[0]; sfx.tick(); }, { kind: right ? "good" : chosen ? "primary" : "ghost", size: "prompt", dim: false, disabled: S.closed });
  });
  txt(g, tr("pairW", { k: k + 1 }), bw - 44, ys, { size: "label", weight: REG, anchor: "end", fill: C.inkSoft, maxw: bw - 44 - vx });
}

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
post({ type: "ready", toolId: TOOL_ID, toolKey: "thread_art_coprime_check" });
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
