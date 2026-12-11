import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).

// Root Squeezer - Class 8, The Baudhayana-Pythagoras Theorem (cbse_eng_maths8_ch9_V3).
// Hand-built port of ops/share/root_squeezer_v1.html (the reviewed design): SAME markup (ids, class names,
// data-action), SAME CSS (converted by ops/gates/tsx_port_kit/html_css_to_tsx.py), SAME logic.
// Practice: trap a square root between two decimals whose squares sit on opposite sides of the target area.
// Guess (drag a marker), Test (type decimals), Bounds (tap a tested value below and one above, zoom in until
// the bounds are 0.001 apart), then six more roots trapped to one decimal place. The card's Finish button (or
// the agent's finish()) sends the ONE terminal `finished` event.

const TOOL_ID = 'M2.S3.T3.C10.2D1';
const DONE_ID = TOOL_ID + '.DONE';
const FONT = "'Segoe UI', system-ui, -apple-system, Roboto, 'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Gujarati', 'Nirmala UI', Arial, sans-serif";

const emit = (m: any) => {
  try {
    if (window.parent && window.parent !== window) window.parent.postMessage(m, '*');
  } catch {}
};
type Lang = 'en' | 'hi' | 'gu';
const normLang = (l: any): Lang => (l === 'hi' || l === 'gu' ? l : 'en');
const clamp = (v: number, a: number, b: number) => Math.max(a, Math.min(b, v));

// ---- the HTML's <style>, converted by ops/gates/tsx_port_kit/html_css_to_tsx.py (pasted unedited) ----
const CSS = `
:where(.tp){color-scheme:light;
  --u:calc(min(calc(100*var(--vw)),calc(175*var(--vh)))/100);
  --primary:#4A4DC9; --primary-ink:#3A3DB0; --primary-soft:rgba(74,77,201,.10);
  --accent:#FF7212; --accent-soft:#FFEBDC;
  --g1:#533086; --g2:#FC9145;
  --ink:#1E2040; --muted:#666985; --line:#E1E3F1; --dot:#CDD0E6; --bg:#F4F5FB; --surface:#FFFFFF;
  --good:#1E9E62; --good-soft:rgba(30,158,98,.10); --warn:#C24716; --warn-soft:#FDECE3;
  box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);}
:where(.tp) [hidden]{display:none!important}
:where(.tp),:where(.tp) *{box-sizing:border-box}
:where(.tp),:where(.tp){height:100%;margin:0}
:where(.tp){font-family:"Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg);overflow:hidden;-webkit-font-smoothing:antialiased}
:where(.tp) button{font-family:inherit}
:where(.tp) .app{height:100%;display:grid;grid-template-rows:auto 1fr auto}
:where(.tp) header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 16px;background:var(--surface);border-bottom:1px solid var(--line)}
:where(.tp) .ttl{min-width:0;font-size:clamp(15px,calc(1.6*var(--vw)),20px);font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:where(.tp) .hr{display:flex;align-items:center;gap:10px}
:where(.tp) .steps{display:flex;gap:4px;list-style:none;margin:0;padding:0}
:where(.tp) .steps li{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);padding:4px 10px 4px 4px;border-radius:999px;white-space:nowrap}
:where(.tp) .steps li b{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;background:var(--line);color:var(--muted)}
:where(.tp) .steps li.cur{background:rgba(74,77,201,.12);color:var(--primary-ink);font-weight:600}
:where(.tp) .steps li.cur b{background:var(--primary);color:#fff}
:where(.tp) .steps li.done b{background:var(--good);color:#fff}
:where(.tp) .ibtn{flex:0 0 auto;width:36px;height:36px;border-radius:50%;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:grid;place-items:center;padding:0}
:where(.tp) .ibtn:hover{border-color:var(--primary)}
:where(.tp) .ibtn svg{width:19px;height:19px;display:block}
:where(.tp) .start{min-height:0;display:grid;padding:calc(1.6*var(--u)) calc(2*var(--u));
  background-color:var(--bg);background-image:radial-gradient(circle,var(--dot) 1.6px,transparent 1.8px);background-size:54px 54px}
:where(.tp) .scard{min-height:0;display:flex;flex-direction:column;align-items:center;gap:calc(1.1*var(--u));
  padding:calc(2*var(--u)) calc(3*var(--u)) calc(2.2*var(--u));background:var(--surface);
  border:2px solid var(--line);border-radius:calc(3*var(--u));box-shadow:0 8px 24px rgba(30,32,64,.08);overflow:auto}
:where(.tp) .s-art{flex:1 1 auto;min-height:64px;width:100%;display:flex;align-items:center;justify-content:center}
:where(.tp) .s-art svg{height:100%;width:auto;max-width:100%;max-height:calc(40*var(--u))}
:where(.tp) .s-btn{flex:0 0 auto;min-width:calc(20*var(--u));font-size:max(18px,calc(2.6*var(--u)));font-weight:700;color:#fff;cursor:pointer;
  padding:.42em 2.2em;border:0;border-bottom:max(4px,calc(.45*var(--u))) solid #2b2e8a;border-radius:calc(1.8*var(--u));
  background:var(--primary);touch-action:manipulation}
:where(.tp) .s-btn:active{transform:translateY(2px);border-bottom-width:max(2px,calc(.25*var(--u)))}
:where(.tp) .s-btn:focus-visible,:where(.tp) .ibtn:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
:where(.tp.portrait) .scard{padding:18px 16px}
:where(.tp.portrait) .s-art svg{max-height:200px}
:where(.tp.short) .start{padding:6px 10px}
:where(.tp.short) .scard{gap:4px;padding:8px 18px 10px}
:where(.tp.short) .s-btn{font-size:16px}
:where(.tp) .fb{padding:9px 12px;border-radius:10px;border-left:4px solid var(--primary);font-size:13.5px;line-height:1.45;background:rgba(74,77,201,.08)}
:where(.tp) .fb.good{background:var(--good-soft);border-color:var(--good)}
:where(.tp) .fb.warn{background:rgba(214,58,58,.09);border-color:#D63A3A}
:where(.tp) .hint{padding:9px 12px;border-radius:10px;border-left:4px solid var(--accent);font-size:13.5px;line-height:1.45;background:rgba(255,114,18,.10)}
:where(.tp) .hint b{font-weight:600}
:where(.tp) .btn{font:inherit;font-size:14px;font-weight:600;padding:9px 16px;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
:where(.tp) .btn:hover{border-color:var(--primary)}
:where(.tp) .btn.primary{background:var(--primary);border-color:var(--primary);color:#fff}
:where(.tp) .btn.check{border-color:var(--accent);color:var(--accent)}
:where(.tp) .btn.check.ready{background:var(--accent);color:#fff}
:where(.tp) .btn.accent{background:var(--accent);border-color:var(--accent);color:#fff}
:where(.tp) .btn[aria-disabled="true"]{opacity:.4}
@keyframes nb{0%,100%{transform:scale(1);outline:3px solid rgba(74,77,201,0)}50%{transform:scale(1.09);outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .btn.primary.nudge{animation:nb 1s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){:where(.tp) .btn.primary.nudge{animation:none;outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .btn:focus-visible,:where(.tp) .opt:focus-visible,:where(.tp) .toggle:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
:where(.tp) main{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,34%);min-height:0}
:where(.tp) .panel{padding:14px 16px;display:flex;flex-direction:column;gap:9px;overflow-x:hidden;overflow-y:auto;border-left:1px solid var(--line);background:var(--surface);order:2}
:where(.tp) .stage{order:1;position:relative;min-height:0;min-width:0;background:var(--bg)}
:where(.tp) #board{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
:where(.tp) #scene *{vector-effect:non-scaling-stroke}
:where(.tp) #knob{cursor:grab}
:where(.tp) .kick{font-size:12px;color:var(--muted);font-weight:500}
:where(.tp) .panel h2{margin:0;font-size:clamp(16px,calc(1.6*var(--vw)),21px);line-height:1.3;font-weight:600}
:where(.tp) .prompt{margin:0;font-size:14px;line-height:1.45}
:where(.tp) .dots{display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)}
:where(.tp) .dots i{width:10px;height:10px;border-radius:50%;background:var(--line);flex:none}
:where(.tp) .dots i.on{background:var(--good)}
:where(.tp) .dots i.cur{background:var(--primary)}
:where(.tp) .entry{display:flex;gap:8px;align-items:stretch}
:where(.tp) .entry input{flex:1 1 auto;min-width:0;font:inherit;font-size:18px;font-weight:600;font-variant-numeric:tabular-nums;padding:6px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
:where(.tp) .entry input:focus{outline:3px solid var(--accent);outline-offset:1px;border-color:var(--primary)}
:where(.tp) .entry .btn{flex:0 0 auto}
:where(.tp) .range{font-size:16px;font-weight:700;color:var(--primary-ink);text-align:center;padding:6px 8px;border-radius:10px;background:var(--primary-soft);font-variant-numeric:tabular-nums}
:where(.tp) .mils{display:flex;gap:6px}
:where(.tp) .mil{flex:1;text-align:center;font-size:12.5px;font-weight:600;padding:4px 2px;border-radius:999px;border:2px solid var(--line);color:var(--muted);white-space:nowrap}
:where(.tp) .mil.on{border-color:var(--good);background:var(--good-soft);color:var(--good)}
:where(.tp) .logh{margin:2px 0 0;font-size:13px;font-weight:600;color:var(--muted)}
:where(.tp) .rows{position:relative;display:grid;align-content:start;gap:4px;overflow-x:hidden;overflow-y:auto;scrollbar-width:thin}
:where(.tp) .trow{font:inherit;display:grid;grid-template-columns:1fr auto;gap:8px;align-items:center;text-align:left;font-size:13px;padding:4px 8px;border-radius:8px;border:2px solid transparent;background:var(--bg);color:var(--ink);cursor:default;font-variant-numeric:tabular-nums}
:where(.tp) .trow.pick{cursor:pointer}
:where(.tp) .trow.pick:hover{border-color:var(--primary)}
:where(.tp) .trow .t{white-space:nowrap;font-weight:600}
:where(.tp) .trow.lo{border-color:var(--primary);background:var(--primary-soft)}
:where(.tp) .trow.hi{border-color:var(--accent);background:var(--accent-soft)}
:where(.tp) .trow .cm{color:var(--muted);font-weight:500}
:where(.tp) .more{font-size:12px;color:var(--muted)}
:where(.tp) footer{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;padding:8px 12px;background:var(--surface);border-top:1px solid var(--line)}
:where(.tp) footer svg{width:16px;height:16px;flex:none}
:where(.tp) .btn.primary.nudge{animation:nb 1s ease-in-out infinite}
@keyframes nb{0%,100%{transform:scale(1);outline:3px solid rgba(74,77,201,0)}50%{transform:scale(1.09);outline:3px solid rgba(74,77,201,.5)}}
@media (prefers-reduced-motion:reduce){:where(.tp) .btn.primary.nudge{animation:none;outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .ccard .recap{grid-template-columns:1fr 1fr}
:where(.tp) .ccard .recap li{font-variant-numeric:tabular-nums}
:where(.tp.portrait) main{grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto}
:where(.tp.portrait) .panel{order:2;border-left:0;border-top:1px solid var(--line);max-height:calc(50*var(--vh));padding:8px 14px;gap:6px}
:where(.tp.portrait) .kick{display:none}
:where(.tp.portrait) .steps li span{display:none}
:where(.tp.portrait) .steps li{padding:2px}
:where(.tp.portrait) .ttl{font-size:15px}
:where(.tp.portrait) footer{gap:6px;padding:8px}
:where(.tp.portrait) .btn{padding:8px 10px;font-size:13px}
:where(.tp.portrait) .btn .tx{display:none}
:where(.tp.portrait) .btn.primary .tx{display:inline}
:where(.tp.portrait) .ccard .recap{grid-template-columns:1fr}
:where(.tp.short) header{padding:5px 12px}
:where(.tp.short) .steps li span{display:none}
:where(.tp.short) .steps li{padding:2px}
:where(.tp.short) .panel{padding:6px 12px;gap:4px}
:where(.tp.short) .panel h2{font-size:15px}
:where(.tp.short) .kick,:where(.tp.short) .p-opt,:where(.tp.short) .range{display:none}
:where(.tp.short) .prompt{font-size:12.5px;line-height:1.35}
:where(.tp.short) .fb,:where(.tp.short) .hint{font-size:12.5px;padding:5px 10px}
:where(.tp.short) .entry input{font-size:16px;padding:3px 10px}
:where(.tp.short) .range{padding:3px 8px;font-size:14px}
:where(.tp.short) .mil{padding:2px}
:where(.tp.short) .trow{padding:2px 8px;font-size:12.5px}
:where(.tp.short) .rows{gap:3px}
:where(.tp.short) footer{padding:5px 10px;flex-wrap:nowrap}
:where(.tp.short) .btn{padding:6px 10px;font-size:13px}
:where(.tp.short) .btn .tx{display:none}
:where(.tp.short) .btn.primary .tx{display:inline}
:where(.tp.mid) .btn .tx{display:none}
:where(.tp.mid) .btn.primary .tx{display:inline}
@media (prefers-reduced-motion:reduce){:where(.tp),:where(.tp) *{transition:none!important}}
:where(.tp) .celeb{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:14px;background:rgba(30,32,64,.45)}
:where(.tp) .ccard{position:relative;overflow-x:hidden;overflow-y:auto;width:min(100%,440px);max-height:calc(96*var(--vh));background:var(--surface);border-radius:20px;text-align:center;padding:0 22px 20px;box-shadow:0 18px 50px rgba(30,32,64,.35)}
:where(.tp) .ccard .band{margin:0 -22px;padding:18px 16px 14px;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff}
:where(.tp) .ccard .badge2{width:64px;height:64px;margin:0 auto 6px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;animation:pop .6s cubic-bezier(.2,1.4,.4,1) both}
:where(.tp) .ccard .badge2 svg{width:38px;height:38px}
:where(.tp) .ccard h2{margin:0;font-size:26px;font-weight:700;line-height:1.2}
:where(.tp) .ccard .band p{margin:4px 0 0;font-size:14px;opacity:.95}
:where(.tp) .ccard .msg{margin:14px 0 8px;font-size:15px;line-height:1.45;font-weight:600}
:where(.tp) .ccard .recap{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:6px;text-align:left}
:where(.tp) .ccard .recap li{display:flex;align-items:center;gap:8px;font-size:13.5px;padding:7px 10px;border-radius:10px;background:var(--good-soft)}
:where(.tp) .ccard .recap li b{flex:0 0 auto;width:20px;height:20px;border-radius:50%;background:var(--good);color:#fff;display:grid;place-items:center;font-size:12px}
:where(.tp) .ccard .tag{margin:0 0 14px;font-size:13px;color:var(--muted)}
:where(.tp) .ccard .btn{min-width:150px;font-size:16px;padding:11px 28px;justify-content:center}
:where(.tp) .cf{position:absolute;inset:0;pointer-events:none;overflow:hidden}
:where(.tp) .cf i{position:absolute;top:-16px;width:8px;height:13px;border-radius:2px;animation:fall 2.8s linear infinite}
@keyframes fall{to{transform:translateY(420px) rotate(540deg);opacity:.9}}
@keyframes pop{from{transform:scale(.3);opacity:0}to{transform:scale(1);opacity:1}}
@media (prefers-reduced-motion:reduce){:where(.tp) .cf{display:none}
:where(.tp) .ccard .badge2{animation:none}}
:where(.tp.short) .ccard{padding:0 16px 12px}
:where(.tp.short) .ccard .band{margin:0 -16px;padding:10px 12px 8px;display:flex;align-items:center;gap:12px;text-align:left}
:where(.tp.short) .ccard .badge2{width:44px;height:44px;margin:0;flex:0 0 auto}
:where(.tp.short) .ccard .badge2 svg{width:26px;height:26px}
:where(.tp.short) .ccard h2{font-size:20px}
:where(.tp.short) .ccard .band p{font-size:12.5px}
:where(.tp.short) .ccard .msg{margin:8px 0 6px;font-size:13.5px}
:where(.tp.short) .ccard .recap{gap:4px;margin-bottom:8px}
:where(.tp.short) .ccard .recap li{padding:4px 8px;font-size:12.5px}
:where(.tp.short) .ccard .tag{display:none}
:where(.tp.short) .ccard .btn{padding:7px 24px;font-size:14px}
:where(.tp) .s-title{margin:0;max-width:100%;font-size:max(28px,calc(5.4*var(--u)));line-height:1.1;font-weight:800;color:var(--primary-ink,#3A3DB0);text-align:center;text-wrap:balance}
:where(.tp) .s-tag{margin:0;font-size:max(18px,calc(3.2*var(--u)));line-height:1.2;font-weight:600;color:var(--ink);text-align:center}
:where(.tp.portrait) .s-title{font-size:26px}
:where(.tp.portrait) .s-tag{font-size:19px}
:where(.tp.portrait) .s-art svg{max-height:340px}
:where(.tp.short) .s-title{font-size:26px}
:where(.tp.short) .s-tag{font-size:17px}
:where(.tp) .at-start .ttl{visibility:hidden}
:where(.tp){--pf:clamp(14px,calc(1.35*var(--u)),24px)}
:where(.tp.roomy) .panel{padding:var(--pf) calc(var(--pf)*1.1);gap:calc(var(--pf)*.55)}
:where(.tp.roomy) .kick{font-size:max(12px,calc(var(--pf)*.8))}
:where(.tp.roomy) .panel h2{font-size:calc(var(--pf)*1.4);line-height:1.2}
:where(.tp.roomy) .prompt,:where(.tp.roomy) .q{font-size:var(--pf);line-height:1.4}
:where(.tp.roomy) .opt,:where(.tp.roomy) .toggle,:where(.tp.roomy) .pair{font-size:var(--pf)}
:where(.tp.roomy) .opt{padding:calc(var(--pf)*.4) calc(var(--pf)*.8)}
:where(.tp.roomy) .entry input,:where(.tp.roomy) .in1,:where(.tp.roomy) .slots input{font-size:calc(var(--pf)*1.2);padding:calc(var(--pf)*.3) calc(var(--pf)*.7)}
:where(.tp.roomy) .panel .btn{font-size:var(--pf);padding:calc(var(--pf)*.4) var(--pf)}
:where(.tp.roomy) .fb,:where(.tp.roomy) .hint,:where(.tp.roomy) .work,:where(.tp.roomy) .detail{font-size:calc(var(--pf)*.92);line-height:1.4}
:where(.tp.roomy) .fb,:where(.tp.roomy) .hint,:where(.tp.roomy) .work{padding:calc(var(--pf)*.45) calc(var(--pf)*.75)}
:where(.tp.roomy) .read{font-size:var(--pf)}
:where(.tp.roomy) .chain{font-size:calc(var(--pf)*.9)}
:where(.tp.roomy) .done div{font-size:calc(var(--pf)*.92)}
:where(.tp.roomy) .chain.num{font-size:calc(var(--pf)*.85)}
:where(.tp.roomy) .chain.num li{padding:calc(var(--pf)*.2) calc(var(--pf)*.5)}
:where(.tp.roomy) .chain .wl{margin-top:0}
:where(.tp.roomy) .dots,:where(.tp.roomy) .count,:where(.tp.roomy) .tag2,:where(.tp.roomy) .more,:where(.tp.roomy) .logh{font-size:max(12px,calc(var(--pf)*.8))}
:where(.tp.roomy) .range{font-size:calc(var(--pf)*1.1)}
:where(.tp.roomy) .mil{font-size:max(12px,calc(var(--pf)*.8))}
:where(.tp.roomy) .trow{font-size:calc(var(--pf)*.9)}
:where(.tp.roomy) .trk span{font-size:var(--pf)}
:where(.tp.roomy) .trk i{width:calc(var(--pf)*1.5);height:calc(var(--pf)*1.5);font-size:max(12px,calc(var(--pf)*.8))}
:where(.tp.roomy) .chain.num li b{width:calc(var(--pf)*1.4);height:calc(var(--pf)*1.4);font-size:max(12px,calc(var(--pf)*.8))}
:where(.tp.roomy) .keys button{font-size:calc(var(--pf)*1.15);min-height:calc(var(--pf)*2.2)}
:where(.tp.roomy) .keys .k-sqrt{font-size:calc(var(--pf)*1.3)}
:where(.tp.roomy) .stepper{font-size:var(--pf)}
:where(.tp.roomy) .stepper button{width:calc(var(--pf)*2.4);height:calc(var(--pf)*2.4)}
:where(.tp.roomy) .stepper b{font-size:calc(var(--pf)*1.2)}
:where(.tp.roomy) .chip2{font-size:var(--pf)}
:where(.tp.roomy) .pend{font-size:var(--pf)}
:where(.tp) .pin{display:flex;flex-direction:column;gap:inherit;min-width:0}
:where(.tp.roomy) .steps{gap:calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li{font-size:max(14px,calc(var(--pf)*.9));gap:calc(var(--pf)*.4);padding:calc(var(--pf)*.25) calc(var(--pf)*.7) calc(var(--pf)*.25) calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li b{width:max(24px,calc(var(--pf)*1.5));height:max(24px,calc(var(--pf)*1.5));font-size:max(13px,calc(var(--pf)*.8))}
`;
// port-only rule (kept out of `CSS` so that sync_css.py can re-paste the converted CSS): the result card covers the tool's BOX,
// not the window (position:fixed is the window; the tool is mounted in a box)
const PORT_CSS = ':where(.tp) .celeb{position:absolute}';

// ---- the frame: everything the HTML read from the WINDOW is read from the measured BOX instead ----
const PANEL_FILL = 0.8;
function frameOf(W: number, H: number) {
  const u = Math.min(W, 1.75 * H) / 100; // the HTML's --u
  const roomy = W >= 701 && H >= 431; // @media (min-width:701px) and (min-height:431px)
  const pf = clamp(1.35 * u, 14, 24); // the HTML's --pf (right-panel text size, roomy only)
  return {
    short: H <= 430,
    portrait: W <= 700 && H > W,
    roomy,
    mid: W <= 1000 && H >= 431,
    land: W >= H,
    u,
    pf,
    g: roomy ? clamp(pf / 11, 1, 1.8) : 1,
  };
}
function useBox() {
  const ref = useRef<HTMLDivElement | null>(null);
  const [box, setBox] = useState({ w: 900, h: 540 });
  useEffect(() => {
    const el = ref.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      setBox((b) => (Math.abs(b.w - r.width) < 1 && Math.abs(b.h - r.height) < 1 ? b : { w: r.width, h: r.height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  return { ref, W: Math.max(200, box.w), H: Math.max(160, box.h) };
}

// ---- the right panel auto-fit (the HTML's fitPanel + fitList, run on a content change AND whenever the panel's own box changes) ----
function useFitPanel(sig: string, roomy: boolean, listSel: string) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  const fitRef = useRef<() => void>(() => {});
  useEffect(() => {
    fitRef.current = () => {
      const p = panelRef.current;
      const w = p && (p.firstElementChild as HTMLElement | null);
      if (!p || !w) return;
      const lg = listSel ? (w.querySelector(listSel) as HTMLElement | null) : null;
      const zs = (z: number) => ((w.style as any).zoom = String(z));
      const top = lg ? lg.scrollTop : 0; // a refit must not move the list's scroll position (the HTML's fitPanel remembers it here ...)
      if (lg) lg.style.maxHeight = '';
      p.style.paddingBottom = '';
      zs(1);
      const wcss = (window as any).CSS; // NOT the module-level CSS style string, which shadows the global CSS object
      const zoomOK = !!(wcss && wcss.supports && wcss.supports('zoom', '1.5'));
      if (p.clientHeight && roomy && zoomOK) {
        const over = () =>
          p.scrollHeight > p.clientHeight + 1 ||
          p.scrollWidth > p.clientWidth + 1 ||
          Array.prototype.some.call(w.querySelectorAll('*'), (e: any) => e.scrollWidth > e.clientWidth + 1);
        if (!over()) {
          p.style.paddingBottom = (parseFloat(getComputedStyle(p).paddingBottom) || 0) + (1 - PANEL_FILL) * p.clientHeight + 'px'; // keep the bottom 20% free
          let lo = 1,
            hi = 2;
          if (!over()) {
            zs(hi);
            if (over()) {
              for (let i = 0; i < 9; i++) {
                const mid = (lo + hi) / 2;
                zs(mid);
                if (over()) hi = mid;
                else lo = mid;
              }
              zs(lo);
            }
          }
          p.style.paddingBottom = '';
        }
      }
      if (lg) {
        // the list scrolls by itself: if the panel is still too tall at 1x, shrink the list (never below ~1.3 rows)
        const over = p.scrollHeight - p.clientHeight;
        if (over > 1 && (parseFloat((w.style as any).zoom) || 1) <= 1.001) {
          const r = lg.firstElementChild as HTMLElement | null;
          const two = r ? 1.3 * r.offsetHeight + (parseFloat(getComputedStyle(lg).rowGap) || 0) : 0;
          lg.style.maxHeight = Math.max(Math.min(lg.scrollHeight, two), lg.offsetHeight - over) + 'px';
        }
      }
      if (lg) lg.scrollTop = top; // ... and puts it back after fitList
    };
    fitRef.current();
  }, [sig, roomy, listSel]);
  // the HTML also refits when the panel's own box changes: new ResizeObserver(fitPanel).observe(#panel) (created once)
  useEffect(() => {
    const p = panelRef.current;
    if (!p || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => fitRef.current());
    ro.observe(p);
    return () => ro.disconnect();
  }, []);
  return panelRef;
}

// ---------- the words: EVERY visible string, in three languages (ids, digits and the grader's values stay canonical) ----------
type Tx = { en: string; hi: string; gu: string };
const TX: Record<string, Tx> = {
  title: { en: 'Root Squeezer', hi: 'मूल को घेरो', gu: 'મૂળને ઘેરો' },
  startTag: { en: 'Guess. Square. Squeeze.', hi: 'अनुमान लगाओ। वर्ग करो। घेरो।', gu: 'અંદાજ લગાવો. વર્ગ કરો. ઘેરો.' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  startArt: { en: 'A number line with a marker and a question about the square root of 2', hi: 'एक संख्या रेखा, उस पर एक चिह्न और 2 के वर्गमूल के बारे में एक प्रश्न', gu: 'એક સંખ્યારેખા, તેના પર એક નિશાન અને 2 ના વર્ગમૂળ વિશેનો પ્રશ્ન' },
  startQ: { en: '√2 = ?', hi: '√2 = ?', gu: '√2 = ?' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  st_guess: { en: 'Guess', hi: 'अनुमान', gu: 'અંદાજ' },
  st_test: { en: 'Test', hi: 'परखो', gu: 'ચકાસો' },
  st_bounds: { en: 'Bounds', hi: 'सीमाएँ', gu: 'સીમાઓ' },
  st_more: { en: 'More roots', hi: 'और मूल', gu: 'વધુ મૂળ' },
  boardAria: { en: 'Number lines: a length line above and its square, an area line, below', hi: 'संख्या रेखाएँ: ऊपर लंबाई की रेखा और नीचे उसके वर्ग की, यानी क्षेत्रफल की रेखा', gu: 'સંખ્યારેખાઓ: ઉપર લંબાઈની રેખા અને નીચે તેના વર્ગની, એટલે કે ક્ષેત્રફળની રેખા' },
  k1: { en: 'Step 1 of 4: Guess', hi: 'चरण 1 / 4: अनुमान', gu: 'પગલું 1 / 4: અંદાજ' },
  k2: { en: 'Step 2 of 4: Test', hi: 'चरण 2 / 4: परखो', gu: 'પગલું 2 / 4: ચકાસો' },
  k3: { en: 'Step 3 of 4: Bounds', hi: 'चरण 3 / 4: सीमाएँ', gu: 'પગલું 3 / 4: સીમાઓ' },
  k4: { en: 'Step 4 of 4: More roots', hi: 'चरण 4 / 4: और मूल', gu: 'પગલું 4 / 4: વધુ મૂળ' },
  g_h2: { en: 'Where do you think {r} lies?', hi: 'तुम्हें क्या लगता है {r} कहाँ है?', gu: 'તમને શું લાગે છે {r} ક્યાં છે?' },
  g_p: { en: 'The target area is {T}. Drag the orange marker to the length whose square you think is {T}.', hi: 'लक्ष्य क्षेत्रफल {T} है। नारंगी चिह्न को उस लंबाई तक खींचो जिसका वर्ग तुम्हारे अनुसार {T} है।', gu: 'લક્ષ્ય ક્ષેત્રફળ {T} છે. નારંગી નિશાનને એ લંબાઈ સુધી ખેંચો જેનો વર્ગ તમારા મતે {T} છે.' },
  g_btn: { en: 'Check Guess', hi: 'अनुमान जाँचो', gu: 'અંદાજ તપાસો' },
  t_h2: { en: 'Test a decimal', hi: 'एक दशमलव परखो', gu: 'એક દશાંશ ચકાસો' },
  t_p: { en: 'Type a length or drag the marker, then test it. Compare its square with the target {T}. Find one below and one above.', hi: 'कोई लंबाई लिखो या चिह्न खींचो, फिर उसे परखो। उसके वर्ग की तुलना लक्ष्य {T} से करो। एक नीचे और एक ऊपर वाला खोजो।', gu: 'કોઈ લંબાઈ લખો અથવા નિશાન ખેંચો, પછી તેને ચકાસો. તેના વર્ગની લક્ષ્ય {T} સાથે સરખામણી કરો. એક નીચેનું અને એક ઉપરનું શોધો.' },
  testBtn: { en: 'Test', hi: 'परखो', gu: 'ચકાસો' },
  b_h2: { en: 'Squeeze {r}', hi: '{r} को घेरो', gu: '{r} ને ઘેરો' },
  b_p: { en: 'Tap a tested value to set it as a bound. Zoom in and squeeze until the bounds are 0.001 apart.', hi: 'किसी परखे हुए मान को सीमा बनाने के लिए उस पर टैप करो। ज़ूम करके तब तक घेरो जब तक सीमाओं में 0.001 का अंतर न रह जाए।', gu: 'ચકાસેલી કિંમતને સીમા બનાવવા તેના પર ટૅપ કરો. ઝૂમ કરીને સીમાઓ વચ્ચે 0.001 નો તફાવત રહે ત્યાં સુધી ઘેરો.' },
  m_h2: { en: 'Task {n} of 6: trap {r}', hi: 'कार्य {n} / 6: {r} को घेरो', gu: 'કાર્ય {n} / 6: {r} ને ઘેરો' },
  m_p: { en: 'Target area = {T}. Find two decimals one tenth apart, one with its square below {T} and one above.', hi: 'लक्ष्य क्षेत्रफल = {T}। एक-दशमांश के अंतर वाले दो दशमलव खोजो, एक का वर्ग {T} से नीचे और एक का ऊपर हो।', gu: 'લક્ષ્ય ક્ષેત્રફળ = {T}. એક-દશાંશના તફાવતવાળા બે દશાંશ શોધો, એકનો વર્ગ {T} થી નીચે અને એકનો ઉપર હોય.' },
  a_h2: { en: 'All roots trapped', hi: 'सभी मूल घिर गए', gu: 'બધાં મૂળ ઘેરાઈ ગયાં' },
  a_p: { en: 'You trapped every root. Press Finish.', hi: 'तुमने हर मूल को घेर लिया। समाप्त करो दबाओ।', gu: 'તમે દરેક મૂળને ઘેરી લીધું. પૂર્ણ કરો દબાવો.' },
  dots: { en: 'Task {n} of 6', hi: 'कार्य {n} / 6', gu: 'કાર્ય {n} / 6' },
  dotsAria: { en: 'Progress', hi: 'प्रगति', gu: 'પ્રગતિ' },
  mil1: { en: '{n} decimal', hi: '{n} दशमलव', gu: '{n} દશાંશ' },
  milN: { en: '{n} decimals', hi: '{n} दशमलव', gu: '{n} દશાંશ' },
  logh: { en: 'Tested values ({n})', hi: 'परखे हुए मान ({n})', gu: 'ચકાસેલી કિંમતો ({n})' },
  more: { en: '+ {n} earlier tests', hi: '+ {n} पहले की परख', gu: '+ {n} અગાઉની ચકાસણી' },
  none: { en: 'Your tests will appear here.', hi: 'तुम्हारी परखें यहाँ दिखेंगी।', gu: 'તમારી ચકાસણીઓ અહીં દેખાશે.' },
  r_below: { en: '< {T} (below)', hi: '< {T} (नीचे)', gu: '< {T} (નીચે)' },
  r_above: { en: '> {T} (above)', hi: '> {T} (ऊपर)', gu: '> {T} (ઉપર)' },
  r_eq: { en: '= {T}', hi: '= {T}', gu: '= {T}' },
  r_lower: { en: 'lower', hi: 'निचली', gu: 'નીચલી' },
  r_upper: { en: 'upper', hi: 'ऊपरी', gu: 'ઉપલી' },
  ph: { en: 'e.g. 1.4', hi: 'जैसे 1.4', gu: 'જેમ કે 1.4' },
  inAria: { en: 'Decimal value', hi: 'दशमलव मान', gu: 'દશાંશ કિંમત' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  fin: { en: 'Finish', hi: 'समाप्त करो', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished \u2713', hi: 'समाप्त \u2713', gu: 'પૂર્ણ \u2713' },
  undo: { en: 'Undo', hi: 'पूर्ववत', gu: 'પૂર્વવત્' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  zoom: { en: 'Zoom', hi: 'ज़ूम', gu: 'ઝૂમ' },
  zoomOut: { en: 'Zoom out', hi: 'ज़ूम घटाओ', gu: 'ઝૂમ ઘટાડો' },
  check: { en: 'Check', hi: 'जाँचो', gu: 'તપાસો' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  b_target: { en: 'Target area = {T}', hi: 'लक्ष्य क्षेत्रफल = {T}', gu: 'લક્ષ્ય ક્ષેત્રફળ = {T}' },
  b_lower: { en: 'lower {v}', hi: 'निचली {v}', gu: 'નીચલી {v}' },
  b_upper: { en: 'upper {v}', hi: 'ऊपरी {v}', gu: 'ઉપલી {v}' },
  b_guess: { en: 'guess {v}', hi: 'अनुमान {v}', gu: 'અંદાજ {v}' },
  b_trial: { en: 'trial {v}', hi: 'परख {v}', gu: 'ચકાસણી {v}' },
  b_len: { en: 'Length x', hi: 'लंबाई x', gu: 'લંબાઈ x' },
  b_area: { en: 'Area x²', hi: 'क्षेत्रफल x²', gu: 'ક્ષેત્રફળ x²' },
  b_tgt: { en: 'Target {T}', hi: 'लक्ष्य {T}', gu: 'લક્ષ્ય {T}' },
  f_bad: { en: 'Type a positive decimal such as 1.4 (up to 4 decimal places).', hi: 'कोई धनात्मक दशमलव लिखो, जैसे 1.4 (अधिकतम 4 दशमलव स्थान)।', gu: 'કોઈ ધન દશાંશ લખો, જેમ કે 1.4 (વધુમાં વધુ 4 દશાંશ સ્થાન).' },
  f_dup: { en: '{s} is already tested. Try a different value.', hi: '{s} को पहले ही परखा जा चुका है। कोई दूसरा मान आज़माओ।', gu: '{s} ને પહેલેથી ચકાસી લીધું છે. બીજી કિંમત અજમાવો.' },
  f_t_lt: { en: '{s}² = {sq} is smaller than the target {T}, so try a larger value.', hi: '{s}² = {sq}, लक्ष्य {T} से छोटा है, इसलिए कोई बड़ा मान आज़माओ।', gu: '{s}² = {sq}, લક્ષ્ય {T} કરતાં નાનું છે, તેથી મોટી કિંમત અજમાવો.' },
  f_t_gt: { en: '{s}² = {sq} is larger than the target {T}, so try a smaller value.', hi: '{s}² = {sq}, लक्ष्य {T} से बड़ा है, इसलिए कोई छोटा मान आज़माओ।', gu: '{s}² = {sq}, લક્ષ્ય {T} કરતાં મોટું છે, તેથી નાની કિંમત અજમાવો.' },
  f_t_eq: { en: '{s}² = {sq} is equal to the target {T}, so this length is exactly the square root!', hi: '{s}² = {sq}, लक्ष्य {T} के बराबर है, इसलिए यह लंबाई ठीक वर्गमूल है!', gu: '{s}² = {sq}, લક્ષ્ય {T} જેટલું જ છે, તેથી આ લંબાઈ બરાબર વર્ગમૂળ છે!' },
  f_exact: { en: '{s}² is exactly the target.', hi: '{s}² ठीक लक्ष्य के बराबर है।', gu: '{s}² બરાબર લક્ષ્ય જેટલું છે.' },
  f_haveLo: { en: 'Your lower bound is already {v}. Pick a larger value that is still below the target.', hi: 'तुम्हारी निचली सीमा पहले से {v} है। कोई बड़ा मान चुनो जो अब भी लक्ष्य से नीचे हो।', gu: 'તમારી નીચલી સીમા પહેલેથી {v} છે. કોઈ મોટી કિંમત પસંદ કરો જે હજી પણ લક્ષ્યથી નીચે હોય.' },
  f_haveUp: { en: 'Your upper bound is already {v}. Pick a smaller value that is still above the target.', hi: 'तुम्हारी ऊपरी सीमा पहले से {v} है। कोई छोटा मान चुनो जो अब भी लक्ष्य से ऊपर हो।', gu: 'તમારી ઉપલી સીમા પહેલેથી {v} છે. કોઈ નાની કિંમત પસંદ કરો જે હજી પણ લક્ષ્યથી ઉપર હોય.' },
  f_bLow: { en: 'Lower bound: {s}² = {sq} is below {T}.', hi: 'निचली सीमा: {s}² = {sq}, {T} से नीचे है।', gu: 'નીચલી સીમા: {s}² = {sq}, {T} થી નીચે છે.' },
  f_bUp: { en: 'Upper bound: {s}² = {sq} is above {T}.', hi: 'ऊपरी सीमा: {s}² = {sq}, {T} से ऊपर है।', gu: 'ઉપલી સીમા: {s}² = {sq}, {T} થી ઉપર છે.' },
  f_now: { en: 'Now {lo} < {r} < {hi}.', hi: 'अब {lo} < {r} < {hi}।', gu: 'હવે {lo} < {r} < {hi}.' },
  f_done3: { en: 'Bounds 0.001 apart!', hi: 'सीमाओं में अब 0.001 का अंतर है!', gu: 'સીમાઓ વચ્ચે હવે 0.001 નો તફાવત છે!' },
  f_done4: { en: 'Trapped to one decimal place!', hi: 'एक दशमलव स्थान तक घेर लिया!', gu: 'એક દશાંશ સ્થાન સુધી ઘેરી લીધું!' },
  f_zNeed: { en: 'Set a lower and an upper bound first, then zoom into them.', hi: 'पहले निचली और ऊपरी सीमा तय करो, फिर उन पर ज़ूम करो।', gu: 'પહેલાં નીચલી અને ઉપલી સીમા નક્કી કરો, પછી તેના પર ઝૂમ કરો.' },
  f_g_lt: { en: 'You placed your guess at {g}. Its square is {sq}, which is smaller than the target 2.', hi: 'तुमने अनुमान {g} पर रखा। उसका वर्ग {sq} है, जो लक्ष्य 2 से छोटा है।', gu: 'તમે અંદાજ {g} પર મૂક્યો. તેનો વર્ગ {sq} છે, જે લક્ષ્ય 2 કરતાં નાનો છે.' },
  f_g_gt: { en: 'You placed your guess at {g}. Its square is {sq}, which is larger than the target 2.', hi: 'तुमने अनुमान {g} पर रखा। उसका वर्ग {sq} है, जो लक्ष्य 2 से बड़ा है।', gu: 'તમે અંદાજ {g} પર મૂક્યો. તેનો વર્ગ {sq} છે, જે લક્ષ્ય 2 કરતાં મોટો છે.' },
  f_g_eq: { en: 'You placed your guess at {g}. Its square is {sq}, which is equal to the target 2.', hi: 'तुमने अनुमान {g} पर रखा। उसका वर्ग {sq} है, जो लक्ष्य 2 के बराबर है।', gu: 'તમે અંદાજ {g} પર મૂક્યો. તેનો વર્ગ {sq} છે, જે લક્ષ્ય 2 જેટલો જ છે.' },
  f_c1: { en: 'You have tested 1 value. Test one whose square is below 2 and one whose square is above 2.', hi: 'तुमने 1 मान परखा है। एक ऐसा मान परखो जिसका वर्ग 2 से नीचे हो और एक ऐसा जिसका वर्ग 2 से ऊपर हो।', gu: 'તમે 1 કિંમત ચકાસી છે. એવી એક કિંમત ચકાસો જેનો વર્ગ 2 થી નીચે હોય અને એક એવી જેનો વર્ગ 2 થી ઉપર હોય.' },
  f_cN: { en: 'You have tested {n} values. Test one whose square is below 2 and one whose square is above 2.', hi: 'तुमने {n} मान परखे हैं। एक ऐसा मान परखो जिसका वर्ग 2 से नीचे हो और एक ऐसा जिसका वर्ग 2 से ऊपर हो।', gu: 'તમે {n} કિંમતો ચકાસી છે. એવી એક કિંમત ચકાસો જેનો વર્ગ 2 થી નીચે હોય અને એક એવી જેનો વર્ગ 2 થી ઉપર હોય.' },
  f_cNeed: { en: 'Tap a tested value below the target and one above it to set both bounds.', hi: 'दोनों सीमाएँ तय करने के लिए लक्ष्य से नीचे वाले एक परखे हुए मान पर और ऊपर वाले एक पर टैप करो।', gu: 'બંને સીમાઓ નક્કી કરવા લક્ષ્યથી નીચેની એક ચકાસેલી કિંમત પર અને ઉપરની એક પર ટૅપ કરો.' },
  f_cB: { en: '{lo}² = {lsq} is below {T} and {hi}² = {hsq} is above {T}, so {lo} < {r} < {hi}.', hi: '{lo}² = {lsq}, {T} से नीचे है और {hi}² = {hsq}, {T} से ऊपर है, इसलिए {lo} < {r} < {hi}।', gu: '{lo}² = {lsq}, {T} થી નીચે છે અને {hi}² = {hsq}, {T} થી ઉપર છે, તેથી {lo} < {r} < {hi}.' },
  f_keep: { en: 'Keep squeezing.', hi: 'घेरते रहो।', gu: 'ઘેરતા રહો.' },
  h0: { en: 'Compare the square of your guess with the target area.', hi: 'अपने अनुमान के वर्ग की तुलना लक्ष्य क्षेत्रफल से करो।', gu: 'તમારા અંદાજના વર્ગની લક્ષ્ય ક્ષેત્રફળ સાથે સરખામણી કરો.' },
  h1: { en: 'If your square is too small, try a larger number.', hi: 'अगर तुम्हारा वर्ग बहुत छोटा है, तो कोई बड़ी संख्या आज़माओ।', gu: 'જો તમારો વર્ગ બહુ નાનો હોય, તો મોટી સંખ્યા અજમાવો.' },
  h2: { en: 'Your lower and upper guesses should have squares on opposite sides of the target.', hi: 'तुम्हारे निचले और ऊपरी अनुमानों के वर्ग लक्ष्य के विपरीत ओर होने चाहिए।', gu: 'તમારા નીચલા અને ઉપલા અંદાજોના વર્ગ લક્ષ્યની સામસામી બાજુએ હોવા જોઈએ.' },
  h3: { en: 'Tap a tested value in the list to use it as a bound. Squeeze from both sides.', hi: 'सूची में किसी परखे हुए मान पर टैप करके उसे सीमा बनाओ। दोनों ओर से घेरो।', gu: 'યાદીમાં ચકાસેલી કિંમત પર ટૅપ કરીને તેને સીમા બનાવો. બંને બાજુથી ઘેરો.' },
  c_title: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  c_sub: { en: 'You squeezed 7 square roots', hi: 'तुमने 7 वर्गमूलों को घेरा', gu: 'તમે 7 વર્ગમૂળોને ઘેર્યાં' },
  c_msg: { en: 'Great estimating! Every root sits between two decimals whose squares are on opposite sides of the target.', hi: 'बढ़िया अनुमान! हर मूल दो ऐसे दशमलवों के बीच होता है जिनके वर्ग लक्ष्य के विपरीत ओर हैं।', gu: 'સરસ અંદાજ! દરેક મૂળ એવા બે દશાંશ વચ્ચે હોય છે જેમના વર્ગ લક્ષ્યની સામસામી બાજુએ છે.' },
  c_tag: { en: 'Guess, square, compare, squeeze: that is how a square root is trapped.', hi: 'अनुमान लगाओ, वर्ग करो, तुलना करो, घेरो: इसी तरह वर्गमूल को घेरा जाता है।', gu: 'અંદાજ લગાવો, વર્ગ કરો, સરખામણી કરો, ઘેરો: આ રીતે વર્ગમૂળને ઘેરવામાં આવે છે.' },
};

// ---------- sound: synthesised (Web Audio), no files ----------
const Snd = (() => {
  let ctx: any = null;
  let master: any = null;
  let on = true;
  const A = () => {
    if (!on) return null;
    try {
      if (!ctx) {
        const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.8;
        master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch {
      return null;
    }
  };
  const tone = (f: number, t: number, d: number, type?: string, v?: number, f2?: number) => {
    const c = A();
    if (!c) return;
    const o = c.createOscillator();
    const g = c.createGain();
    const t0 = c.currentTime + t;
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v || 0.15, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g);
    g.connect(master);
    o.start(t0);
    o.stop(t0 + d + 0.03);
  };
  const sweep = (d: number, v: number, f1: number, f2: number) => {
    const c = A();
    if (!c) return;
    const n = Math.floor(c.sampleRate * d);
    const buf = c.createBuffer(1, n, c.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource();
    const fl = c.createBiquadFilter();
    const g = c.createGain();
    const t0 = c.currentTime;
    s.buffer = buf;
    fl.type = 'bandpass';
    fl.Q.value = 2.2;
    fl.frequency.setValueAtTime(f1, t0);
    fl.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + d * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    s.connect(fl);
    fl.connect(g);
    g.connect(master);
    s.start(t0);
  };
  const run = (fs: number[], gap: number, d: number, v: number, type?: string) => fs.forEach((f, i) => tone(f, i * gap, d, type || 'sine', v));
  const cues: Record<string, (a?: any) => void> = {
    click: () => tone(880, 0, 0.05, 'triangle', 0.1),
    tap: () => tone(660, 0, 0.07, 'sine', 0.13),
    draw: () => tone(360, 0, 0.16, 'sine', 0.14, 820),
    place: () => {
      tone(210, 0, 0.11, 'sine', 0.2, 120);
      tone(520, 0, 0.04, 'triangle', 0.06);
    },
    snap: () => tone(1250, 0, 0.05, 'sine', 0.08),
    count: (i: any) => tone(520 + 55 * (i || 0), 0, 0.09, 'triangle', 0.13),
    good: () => {
      tone(523, 0, 0.12, 'sine', 0.15);
      tone(784, 0.09, 0.2, 'sine', 0.15);
    },
    bad: () => {
      tone(190, 0, 0.13, 'sawtooth', 0.06);
      tone(150, 0.11, 0.17, 'sawtooth', 0.06);
    },
    hint: () => {
      tone(1047, 0, 0.35, 'sine', 0.09);
      tone(1568, 0.02, 0.3, 'sine', 0.05);
    },
    undo: () => tone(520, 0, 0.12, 'triangle', 0.11, 300),
    reset: () => {
      tone(600, 0, 0.09, 'triangle', 0.11);
      tone(450, 0.09, 0.09, 'triangle', 0.11);
      tone(320, 0.18, 0.12, 'triangle', 0.11);
    },
    start: () => run([392, 523, 659, 784], 0.07, 0.16, 0.13),
    stage: () => run([523, 659, 784, 1047], 0.08, 0.22, 0.13),
    whoosh: () => sweep(0.55, 0.12, 300, 2200),
    fit: () => {
      tone(880, 0, 0.4, 'sine', 0.11);
      tone(1320, 0, 0.3, 'sine', 0.07);
    },
    win: () => {
      run([523, 659, 784, 1047, 1319], 0.09, 0.3, 0.13);
      tone(2093, 0.45, 0.5, 'sine', 0.05);
    },
    finish: () => {
      run([392, 523, 659, 784, 1047], 0.08, 0.25, 0.13);
      run([523, 659, 784, 1047, 1319, 1568], 0.11, 0.55, 0.07, 'triangle');
    },
  };
  return {
    cue: (n: string, a?: any) => {
      try {
        if (cues[n]) cues[n](a);
      } catch {}
    },
    set: (v: any) => {
      on = !!v;
    },
  };
})();

// ---------- exact decimal arithmetic (integers only, no float rounding) - ported verbatim ----------
function parseDec(s0: any): any {
  const s = String(s0).trim().replace(',', '.');
  const m = /^(\d+)(?:\.(\d{1,4}))?$/.exec(s);
  if (!m) return null;
  const d = (m[2] || '').length;
  const n = parseInt(m[1] + (m[2] || ''), 10);
  const v = n / Math.pow(10, d);
  if (!(v > 0) || v > 400) return null;
  return { n, d, v, s: (m[1] + (d ? '.' + m[2] : '')).replace(/^0+(?=\d)/, '') };
}
function sqStr(n: number, d: number): string {
  let q = (n * n).toString();
  const dd = 2 * d;
  if (!dd) return q;
  while (q.length <= dd) q = '0' + q;
  const s = q.slice(0, q.length - dd) + '.' + q.slice(q.length - dd);
  return s.replace(/0+$/, '').replace(/\.$/, '');
}
function cmpT(n: number, d: number, T: number): number {
  const a = n * n;
  const b = T * Math.pow(10, 2 * d);
  return a < b ? -1 : a > b ? 1 : 0;
}
function fmtV(v: number): string {
  return String(Math.round(v * 10000) / 10000);
}

// ---------- content ----------
const STEPS = ['st_guess', 'st_test', 'st_bounds', 'st_more'];
const BASE = { T: 2, r: '√2', view: [0, 3] };
const TASKS = [
  { T: 18, r: '√18', view: [3, 6] },
  { T: 32, r: '√32', view: [4, 8] },
  { T: 72, r: '√72', view: [6, 12] },
  { T: 128, r: '√128', view: [8, 16] },
  { T: 162, r: '√162', view: [9, 18] },
  { T: 50, r: '√50', view: [0, 10] },
];
const C_BELOW = '#4A4DC9';
const C_ABOVE = '#FF7212';
const C_EQ = '#1E9E62';
const CONF = ['#4A4DC9', '#FF7212', '#1E9E62', '#533086', '#FC9145', '#D63A3A'];
const TXT_STYLE = { paintOrder: 'stroke', stroke: '#fff', strokeWidth: '3px' } as any;

type Fb = { kind: string; parts: Array<[string, any?]> };
function fresh(): any {
  return {
    stage: 'guess', item: 0, guess: 0.5, guessChecked: false, tests: [], lo: null, hi: null, zoomed: false,
    view: { lo: BASE.view[0], hi: BASE.view[1] }, viewT: { lo: BASE.view[0], hi: BASE.view[1] }, trial: 0.5, typed: '',
    fb: null as Fb | null, hintN: 0, hist: [], done: [], knobDrag: false, lastTest: null, tCount: 0, hCount: 0,
  };
}

// ---------- the board scene (the HTML's drawLines, as JSX with the SAME numbers) ----------
function niceStep(span: number, chars: number, PX0: number, PX1: number): number {
  const need = chars * 8 + 26;
  const c = [1, 2, 5];
  let p = Math.pow(10, Math.floor(Math.log10(span)) - 3);
  for (;;p *= 10)
    for (let i = 0; i < 3; i++) {
      const s = c[i] * p;
      if (((PX1 - PX0) * s) / span >= need) return s;
    }
}
function dpOf(step: number): number {
  return Math.max(0, -Math.floor(Math.log10(step) + 1e-9));
}
function drawScene(st: any, c: any, w: number, h: number, t: (k: string, v?: any) => string): any[] {
  const SHORT = h < 380;
  const PX0 = 30;
  const PX1 = w - 30;
  const YL = SHORT ? 78 : Math.max(112, Math.round(h * 0.3));
  const YA = h - (SHORT ? 52 : 86);
  const v = st.view;
  const T = c.T;
  const alo = v.lo * v.lo;
  const ahi = v.hi * v.hi;
  const X = (a: number) => PX0 + ((a - v.lo) / (v.hi - v.lo)) * (PX1 - PX0);
  const A = (a: number) => PX0 + ((a - alo) / (ahi - alo)) * (PX1 - PX0);
  const out: any[] = [];
  let kc = 0;
  const nk = () => 'k' + kc++;
  const txt = (x: number, y: number, s: string, o: any) => (
    <text key={nk()} x={x.toFixed(1)} y={y.toFixed(1)} fontSize={(o.px || 13).toFixed(2)} fontWeight={o.w || 600} fill={o.c || '#666985'} textAnchor={o.a || 'middle'} dominantBaseline="central" style={TXT_STYLE}>
      {s}
    </text>
  );
  const lo = st.lo;
  const hi = st.hi;
  // header line
  out.push(txt(PX0, 20, t('b_target', { T }), { px: 18, w: 700, c: '#1E2040', a: 'start' }));
  if (lo != null || hi != null) {
    out.push(txt(PX1, 20, `${lo != null ? fmtV(lo) : '?'} < ${c.r} < ${hi != null ? fmtV(hi) : '?'}`, { px: 18, w: 700, c: '#3A3DB0', a: 'end' }));
  }
  // bands
  if (lo != null && hi != null) {
    out.push(<rect key={nk()} x={X(lo).toFixed(1)} y={(YL - 12).toFixed(1)} width={Math.max(2, X(hi) - X(lo)).toFixed(1)} height={(24).toFixed(1)} rx={(6).toFixed(1)} fill="#4A4DC9" fillOpacity=".14" />);
    out.push(<rect key={nk()} x={A(lo * lo).toFixed(1)} y={(YA - 12).toFixed(1)} width={Math.max(2, A(hi * hi) - A(lo * lo)).toFixed(1)} height={(24).toFixed(1)} rx={(6).toFixed(1)} fill="#FF7212" fillOpacity=".14" />);
  }
  // lines + ticks
  out.push(<line key={nk()} x1={PX0} y1={YL} x2={PX1} y2={YL} stroke="#9EA3C4" strokeWidth="3" strokeLinecap="round" />);
  out.push(<line key={nk()} x1={PX0} y1={YA} x2={PX1} y2={YA} stroke="#9EA3C4" strokeWidth="3" strokeLinecap="round" />);
  const sL = niceStep(v.hi - v.lo, 5, PX0, PX1);
  const dL = dpOf(sL);
  let n0 = Math.ceil(v.lo / sL - 1e-9);
  let n1 = Math.floor(v.hi / sL + 1e-9);
  let i: number;
  for (i = n0; i <= n1; i++) {
    const x = X(i * sL);
    out.push(<line key={nk()} x1={x.toFixed(1)} y1={(YL - 7).toFixed(1)} x2={x.toFixed(1)} y2={(YL + 7).toFixed(1)} stroke="#9EA3C4" strokeWidth="2" />);
    out.push(txt(x, YL - 20, (i * sL).toFixed(dL), { px: 13 }));
  }
  const sA = niceStep(ahi - alo, Math.max(4, Math.abs(ahi).toFixed(Math.max(0, -Math.floor(Math.log10((ahi - alo) / 4)))).length), PX0, PX1);
  const dA = dpOf(sA);
  n0 = Math.ceil(alo / sA - 1e-9);
  n1 = Math.floor(ahi / sA + 1e-9);
  for (i = n0; i <= n1; i++) {
    const xa = A(i * sA);
    out.push(<line key={nk()} x1={xa.toFixed(1)} y1={(YA - 7).toFixed(1)} x2={xa.toFixed(1)} y2={(YA + 7).toFixed(1)} stroke="#9EA3C4" strokeWidth="2" />);
    out.push(txt(xa, YA + 22, (i * sA).toFixed(dA), { px: 13 }));
  }
  if (!SHORT) {
    out.push(txt(PX0, YL - 48, t('b_len'), { px: 13, c: '#3A3DB0', a: 'start', w: 700 }));
    out.push(txt(PX0, YA + 52, t('b_area'), { px: 13, c: '#C24716', a: 'start', w: 700 }));
  }
  // target pole (fixed)
  const xt = A(T);
  out.push(<line key={nk()} x1={xt.toFixed(1)} y1={(YA - (SHORT ? 38 : 60)).toFixed(1)} x2={xt.toFixed(1)} y2={(YA + 9).toFixed(1)} stroke="#1E9E62" strokeWidth="3" />);
  out.push(<circle key={nk()} cx={xt.toFixed(1)} cy={YA} r={(6).toFixed(1)} fill="#1E9E62" />);
  out.push(txt(xt, YA - (SHORT ? 50 : 72), t('b_tgt', { T }), { px: 14, w: 700, c: '#1E9E62' }));
  // tests: connectors + dots
  st.tests.forEach((x: any) => {
    const col = x.cmp < 0 ? C_BELOW : x.cmp > 0 ? C_ABOVE : C_EQ;
    const xv = X(x.v);
    const xs = A(x.v * x.v);
    if (xv < PX0 - 2 || xv > PX1 + 2) return;
    out.push(<line key={nk()} x1={xv.toFixed(1)} y1={YL} x2={xs.toFixed(1)} y2={YA} stroke={col} strokeOpacity=".45" strokeWidth="2" />);
    out.push(<circle key={nk()} cx={xv.toFixed(1)} cy={YL} r={(6).toFixed(1)} fill={col} stroke="#fff" strokeWidth="2" />);
    out.push(<circle key={nk()} cx={xs.toFixed(1)} cy={YA} r={(6).toFixed(1)} fill={col} stroke="#fff" strokeWidth="2" />);
  });
  // guess result in stage 1
  if (st.stage === 'guess' && st.guessChecked) {
    const gg = st.guess;
    const gs = Math.round(gg * 100);
    const cc = cmpT(gs, 2, 2);
    const col2 = cc < 0 ? C_BELOW : cc > 0 ? C_ABOVE : C_EQ;
    out.push(<line key={nk()} x1={X(gg).toFixed(1)} y1={YL} x2={A(gg * gg).toFixed(1)} y2={YA} stroke={col2} strokeOpacity=".5" strokeWidth="2" />);
    out.push(<circle key={nk()} cx={A(gg * gg).toFixed(1)} cy={YA} r={(7).toFixed(1)} fill={col2} stroke="#fff" strokeWidth="2" />);
    out.push(txt(A(gg * gg), YA - (SHORT ? 20 : 22), sqStr(gs, 2), { px: 14, w: 700, c: col2 === '#4A4DC9' ? '#3A3DB0' : '#C24716' }));
  }
  // latest test: square value above the area line
  const lt = st.tests.length ? st.tests[st.tests.length - 1] : null;
  if (lt && st.stage !== 'guess') {
    const lc = lt.cmp < 0 ? '#3A3DB0' : lt.cmp > 0 ? '#C24716' : '#1E9E62';
    out.push(txt(A(lt.v * lt.v), YA - (SHORT ? 22 : 26), lt.sq, { px: 14, w: 700, c: lc }));
  }
  // bounds brackets
  if (lo != null) {
    const xl = X(lo);
    out.push(<line key={nk()} x1={xl.toFixed(1)} y1={(YL - 16).toFixed(1)} x2={xl.toFixed(1)} y2={(YL + 16).toFixed(1)} stroke="#4A4DC9" strokeWidth="4" />);
    out.push(txt(xl, YL + (SHORT ? 46 : 50), t('b_lower', { v: fmtV(lo) }), { px: 13, w: 700, c: '#3A3DB0', a: hi != null ? 'end' : 'middle' }));
  }
  if (hi != null) {
    const xh = X(hi);
    out.push(<line key={nk()} x1={xh.toFixed(1)} y1={(YL - 16).toFixed(1)} x2={xh.toFixed(1)} y2={(YL + 16).toFixed(1)} stroke="#FF7212" strokeWidth="4" />);
    out.push(txt(xh, YL + (SHORT ? 46 : 50), t('b_upper', { v: fmtV(hi) }), { px: 13, w: 700, c: '#C24716', a: lo != null ? 'start' : 'middle' }));
  }
  // trial knob
  if (st.stage === 'guess' || st.stage === 'test' || st.stage === 'bounds' || st.stage === 't_trap') {
    const tv = st.stage === 'guess' ? st.guess : st.trial;
    const xk = X(tv);
    if (xk >= PX0 - 1 && xk <= PX1 + 1) {
      out.push(
        <g key={nk()} id="knob">
          <circle cx={xk.toFixed(1)} cy={YL} r={(15).toFixed(1)} fill="#FF7212" stroke="#fff" strokeWidth="3" />
          <circle cx={xk.toFixed(1)} cy={YL} r={(26).toFixed(1)} fill="transparent" stroke="none" />
        </g>,
      );
      out.push(txt(xk, YL + (SHORT ? 26 : 28), t(st.stage === 'guess' ? 'b_guess' : 'b_trial', { v: fmtV(Math.round(tv * 10000) / 10000) }), { px: 13, w: 700, c: '#C24716' }));
    }
  }
  return out;
}

function Tool(props: any) {
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  useEffect(() => {
    setLangState(normLang(props.lang));
  }, [props.lang]);
  const t = (key: string, vars?: Record<string, any>) => {
    const e = TX[key];
    let s = e ? e[lang] || e.en : key;
    if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  };
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);

  // The model is one mutable object (the HTML's `st`); `bump` re-renders it.
  const S = useRef<any>(fresh());
  const screenRef = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const celebRef = useRef(false);
  const animId = useRef(0);
  const focusTimer = useRef<any>(null);
  const pend = useRef<any>(null);
  const rowsN = useRef(0);
  const boardRef = useRef<SVGSVGElement | null>(null);
  const inputRef = useRef<HTMLInputElement | null>(null);
  const celebBtnRef = useRef<HTMLButtonElement | null>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  const [bsize, setBsize] = useState({ w: 0, h: 0 });

  // the panel auto-fit: sig changes whenever the panel CONTENT or its box changes (never on a pointer move or an animation frame)
  const s0 = S.current;
  const fbSig = s0.fb ? s0.fb.kind + '/' + JSON.stringify(s0.fb.parts) : '';
  const sig = [screenRef.current, lang, s0.stage, s0.item, s0.guessChecked ? 1 : 0, s0.tests.length, s0.lo, s0.hi, fbSig, s0.hintN, Math.round(W), Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '.rows');

  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(
    () => () => {
      cancelAnimationFrame(animId.current);
      clearTimeout(focusTimer.current);
    },
    [],
  );

  // ---------- model helpers (ported verbatim) ----------
  const cur = () => {
    const s = S.current;
    return s.stage === 't_trap' || s.stage === 'all' ? TASKS[Math.min(s.item, TASKS.length - 1)] : BASE;
  };
  const grp = () => {
    const g = S.current.stage;
    return g === 'guess' ? 1 : g === 'test' ? 2 : g === 'bounds' ? 3 : 4;
  };
  const fullView = () => {
    const c = cur();
    return { lo: c.view[0], hi: c.view[1] };
  };
  const width = () => {
    const s = S.current;
    return s.lo != null && s.hi != null ? Math.round((s.hi - s.lo) * 10000) / 10000 : null;
  };
  const mil = (k: number) => {
    const w = width();
    return w != null && w <= Math.pow(10, -k) + 1e-9;
  };
  const goalMet = () => {
    const s = S.current;
    if (s.stage === 'bounds') return mil(3);
    if (s.stage === 't_trap') return width() != null && (width() as number) <= 0.1 + 1e-9;
    return false;
  };
  const hasBoth = () => {
    let b = false;
    let a = false;
    S.current.tests.forEach((x: any) => {
      if (x.cmp < 0) b = true;
      if (x.cmp > 0) a = true;
    });
    return b && a;
  };
  const targetView = () => {
    const s = S.current;
    if (s.zoomed && s.lo != null && s.hi != null) {
      const w = s.hi - s.lo;
      const pad = w * 0.35;
      return { lo: Math.max(0, s.lo - pad), hi: s.hi + pad };
    }
    return fullView();
  };
  const canNext = () => {
    const s = S.current.stage;
    return s === 'guess' ? S.current.guessChecked : s === 'test' ? hasBoth() : s === 'bounds' ? mil(3) : s === 't_trap' ? goalMet() : false;
  };
  const push = () => {
    const s = S.current;
    s.hist.push(JSON.stringify({ tests: s.tests, lo: s.lo, hi: s.hi, zoomed: s.zoomed, guess: s.guess, guessChecked: s.guessChecked, trial: s.trial, lastTest: s.lastTest, typed: s.typed }));
    if (s.hist.length > 80) s.hist.shift();
  };
  const snapshot = () => {
    const s = S.current;
    return {
      toolId: TOOL_ID,
      screen: screenRef.current,
      stage: s.stage,
      item: s.item,
      finished: finishedRef.current,
      target: cur().T,
      guess: s.guessChecked ? s.guess : null,
      tests: s.tests.map((x: any) => ({ value: x.s, square: x.sq, vsTarget: x.cmp < 0 ? 'below' : x.cmp > 0 ? 'above' : 'equal' })),
      lower: s.lo,
      upper: s.hi,
      zoomed: s.zoomed,
      done: s.done,
      hintsUsed: s.hCount,
      lang,
    };
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });

  // ---------- re-render (the HTML's renderPanel / renderBoard / render) ----------
  // renderPanel rebuilt the panel and put back the list's scroll position and the input's focus + selection; here the
  // same facts are captured before the commit and restored after it (see the effect below useFitPanel).
  const capture = () => {
    const el = inputRef.current;
    const p = panelRef.current as HTMLElement | null;
    const rl = p ? (p.querySelector('.rows') as HTMLElement | null) : null;
    const wasFocus = !!(el && el.ownerDocument && el.ownerDocument.activeElement === el);
    pend.current = { keepTop: rl ? rl.scrollTop : 0, wasFocus, selS: wasFocus && el ? el.selectionStart : 0, selE: wasFocus && el ? el.selectionEnd : 0 };
  };
  const renderPanel = () => {
    if (screenRef.current === 'app') capture();
    bump();
  };
  const render = () => {
    renderPanel();
    emit({ type: 'state', state: snapshot() });
  };
  const say = (kind: string, parts: Array<[string, any?]>) => {
    S.current.fb = { kind, parts };
    renderPanel();
  };

  const animate = () => {
    cancelAnimationFrame(animId.current);
    const s0 = S.current;
    const from = { lo: s0.view.lo, hi: s0.view.hi };
    const to = s0.viewT;
    const t0 = performance.now();
    const D = 520;
    const step = (now: number) => {
      // Math.max(0, ..): a frame time earlier than t0 gave k < 0, the ease overshot and the view came out inverted (hi < lo),
      // which sent niceStep into an endless loop (a frozen tool). The HTML has no such clamp; every other frame is identical.
      const k = Math.max(0, Math.min(1, (now - t0) / D));
      const e = 1 - Math.pow(1 - k, 3);
      S.current.view = { lo: from.lo + (to.lo - from.lo) * e, hi: from.hi + (to.hi - from.hi) * e };
      bump();
      if (k < 1) animId.current = requestAnimationFrame(step);
    };
    step(t0);
  };
  const retarget = () => {
    S.current.viewT = targetView();
    animate();
  };

  // ---------- actions ----------
  const testValue = (str: any) => {
    const s = S.current;
    if (screenRef.current !== 'app' || !(s.stage === 'test' || s.stage === 'bounds' || s.stage === 't_trap')) return false;
    const p = parseDec(str);
    if (!p) {
      Snd.cue('bad');
      say('warn', [['f_bad']]);
      return false;
    }
    const T = cur().T;
    const dup = s.tests.some((x: any) => x.v === p.v); // the same value (1.4 = 1.40) is not tested twice
    if (dup) {
      Snd.cue('click');
      say('info', [['f_dup', { s: p.s }]]);
      return false;
    }
    push();
    const c = cmpT(p.n, p.d, T);
    const sq = sqStr(p.n, p.d);
    s.tests.push({ s: p.s, v: p.v, sq, cmp: c });
    s.lastTest = p.v;
    s.trial = p.v;
    s.tCount++;
    Snd.cue(c === 0 ? 'good' : 'draw');
    say(c === 0 ? 'good' : '', [[c < 0 ? 'f_t_lt' : c > 0 ? 'f_t_gt' : 'f_t_eq', { s: p.s, sq, T }]]);
    s.typed = '';
    render();
    return true;
  };
  const setBound = (i: number) => {
    const s = S.current;
    if (screenRef.current !== 'app' || !(s.stage === 'bounds' || s.stage === 't_trap')) return false;
    const x = s.tests[i];
    if (!x) return false;
    if (x.cmp === 0) {
      say('info', [['f_exact', { s: x.s }]]);
      return false;
    }
    const low = x.cmp < 0;
    if (low && s.lo != null && x.v <= s.lo) {
      Snd.cue('bad');
      say('warn', [['f_haveLo', { v: fmtV(s.lo) }]]);
      return false;
    }
    if (!low && s.hi != null && x.v >= s.hi) {
      Snd.cue('bad');
      say('warn', [['f_haveUp', { v: fmtV(s.hi) }]]);
      return false;
    }
    push();
    if (low) s.lo = x.v;
    else s.hi = x.v;
    Snd.cue('snap');
    const c = cur();
    const parts: Array<[string, any?]> = [[low ? 'f_bLow' : 'f_bUp', { s: x.s, sq: x.sq, T: c.T }]];
    if (width() != null) parts.push(['f_now', { lo: fmtV(s.lo), r: c.r, hi: fmtV(s.hi) }]);
    if (goalMet()) {
      Snd.cue('stage');
      parts.push([s.stage === 'bounds' ? 'f_done3' : 'f_done4']);
    }
    say(goalMet() ? 'good' : '', parts);
    if (s.zoomed) retarget();
    render();
    return true;
  };
  const zoomFn = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || !(s.stage === 'test' || s.stage === 'bounds' || s.stage === 't_trap')) return false;
    if (s.lo == null || s.hi == null) {
      Snd.cue('bad');
      say('info', [['f_zNeed']]);
      return false;
    }
    Snd.cue('whoosh');
    s.zoomed = !s.zoomed;
    retarget();
    render();
    return true;
  };
  const check = () => {
    if (screenRef.current !== 'app') return false;
    const s = S.current;
    const stg = s.stage;
    if (stg === 'guess') {
      push();
      s.guessChecked = true;
      s.trial = s.guess;
      const g = s.guess;
      const n = Math.round(g * 100);
      const sq = sqStr(n, 2);
      const c = cmpT(n, 2, 2);
      Snd.cue('click');
      say(c === 0 ? 'good' : '', [[c < 0 ? 'f_g_lt' : c > 0 ? 'f_g_gt' : 'f_g_eq', { g: g.toFixed(2), sq }]]);
      render();
      return true;
    }
    if (stg === 'test') {
      Snd.cue('click');
      say('info', [s.tests.length === 1 ? ['f_c1'] : ['f_cN', { n: s.tests.length }]]);
      return true;
    }
    if (stg === 'bounds' || stg === 't_trap') {
      if (s.lo == null || s.hi == null) {
        Snd.cue('bad');
        say('info', [['f_cNeed']]);
        return false;
      }
      const r = cur().r;
      const T = cur().T;
      const lt = s.tests.filter((x: any) => x.v === s.lo)[0];
      const ht = s.tests.filter((x: any) => x.v === s.hi)[0];
      Snd.cue(goalMet() ? 'good' : 'click');
      const parts: Array<[string, any?]> = [['f_cB', { lo: fmtV(s.lo), lsq: lt.sq, T, hi: fmtV(s.hi), hsq: ht.sq, r }]];
      if (!goalMet()) parts.push(['f_keep']);
      say(goalMet() ? 'good' : '', parts);
      return true;
    }
    return false;
  };
  const hintFn = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.stage === 'all') return false;
    const i = Math.min(s.hintN, 3 - 1);
    Snd.cue('hint');
    s.hCount++;
    let key = 'h' + i;
    if ((s.stage === 'bounds' || s.stage === 't_trap') && s.hintN >= 3 && hasBoth()) key = 'h3';
    say('hint', [[key]]);
    s.hintN++;
    return true;
  };
  const undo = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || !s.hist.length) return false;
    const h = JSON.parse(s.hist.pop());
    s.tests = h.tests;
    s.lo = h.lo;
    s.hi = h.hi;
    s.zoomed = h.zoomed;
    s.guess = h.guess;
    s.guessChecked = h.guessChecked;
    s.trial = h.trial;
    s.lastTest = h.lastTest;
    s.typed = h.typed;
    s.fb = null;
    Snd.cue('undo');
    s.viewT = targetView();
    animate();
    render();
    return true;
  };
  const toItem = (i: number) => {
    const s = S.current;
    s.stage = 't_trap';
    s.item = i;
    s.tests = [];
    s.lo = null;
    s.hi = null;
    s.zoomed = false;
    s.lastTest = null;
    s.trial = (TASKS[i].view[0] + TASKS[i].view[1]) / 2;
  };
  const next = () => {
    if (screenRef.current !== 'app' || !canNext()) return false;
    const s = S.current;
    const stg = s.stage;
    Snd.cue(stg === 't_trap' || stg === 'bounds' ? 'stage' : 'click');
    const record = () => s.done.push({ r: cur().r, lo: s.lo, hi: s.hi });
    if (stg === 'guess') {
      s.stage = 'test';
    } else if (stg === 'test') {
      s.stage = 'bounds';
    } else if (stg === 'bounds') {
      record();
      toItem(0);
    } else if (stg === 't_trap') {
      record();
      if (s.item >= TASKS.length - 1) {
        s.stage = 'all';
        s.item = TASKS.length - 1;
      } else toItem(s.item + 1);
    }
    s.hist = [];
    s.hintN = 0;
    s.fb = null;
    s.typed = '';
    ev('stage_changed', { stage: s.stage, item: s.item });
    s.viewT = fullView();
    animate();
    render();
    return true;
  };
  const start = () => {
    if (screenRef.current !== 'start') return false;
    Snd.cue('start');
    S.current = fresh();
    finishedRef.current = false;
    screenRef.current = 'app';
    ev('started', {});
    render();
    return true;
  };
  const reset = () => {
    cancelAnimationFrame(animId.current);
    clearTimeout(focusTimer.current);
    celebRef.current = false;
    Snd.cue('reset');
    S.current = fresh();
    finishedRef.current = false;
    screenRef.current = 'start';
    bump();
    emit({ type: 'state', state: snapshot() });
    return true;
  };
  const openCeleb = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.stage !== 'all' || finishedRef.current) return false;
    celebRef.current = true;
    Snd.cue('finish');
    ev('celebration_opened', {});
    clearTimeout(focusTimer.current);
    focusTimer.current = setTimeout(() => {
      if (celebBtnRef.current) celebBtnRef.current.focus();
    }, 50);
    bump();
    return true;
  };
  const finish = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.stage !== 'all' || finishedRef.current) return false;
    finishedRef.current = true;
    Snd.cue('good');
    celebRef.current = false;
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: { roots: s.done.length, testedValues: s.tCount, hintsUsed: s.hCount, bounds: s.done.map((d: any) => d.lo + ' < ' + d.r + ' < ' + d.hi) },
      learned: [
        'To trap a square root, square a decimal and compare with the target: below means too small, above means too big.',
        '1.414 < √2 < 1.415 because 1.414² = 1.999396 and 1.415² = 2.002225 sit on opposite sides of 2.',
      ],
    });
    render();
    return true;
  };

  // ---------- agent control ----------
  const api: Record<string, any> = {
    start,
    next,
    undo,
    hint: hintFn,
    check: () => check(),
    zoom: zoomFn,
    reset,
    celebrate: openCeleb,
    finish,
    test: (v: any) => testValue(String(v)),
    setBound: (v: any) => {
      const p = parseDec(String(v));
      if (!p) return false;
      const ts = S.current.tests;
      for (let i = 0; i < ts.length; i++) if (ts[i].v === p.v) return setBound(i);
      return false;
    },
    setGuess: (v: any) => {
      const s = S.current;
      if (s.stage !== 'guess' || typeof v !== 'number' || v < 0 || v > 3) return false;
      s.guess = Math.round(v * 100) / 100;
      s.guessChecked = false;
      render();
      return true;
    },
    setLang: (l: any) => setLangState(normLang(l)),
    setParam: (name: string, value: any) => {
      if (name === 'lang') setLangState(normLang(value));
      if (name === 'muted') setSound(!value);
    },
    getState: () => {
      const s = snapshot();
      emit({ type: 'state', state: s });
      return s;
    },
  };
  const apiRef = useRef(api);
  apiRef.current = api;
  const snapRef = useRef(snapshot);
  snapRef.current = snapshot;
  const bumpRef = useRef(bump);
  bumpRef.current = bump;
  const testRef = useRef(testValue);
  testRef.current = testValue;
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const m: any = e.data;
      if (!m || m.type !== 'command') return;
      const fn = apiRef.current[m.method || m.command];
      let result: any;
      try {
        if (typeof fn === 'function') result = fn.apply(null, m.args || []);
      } catch (err: any) {
        result = { error: String(err && err.message) };
      }
      emit({ type: 'response', id: m.id, result });
    };
    window.addEventListener('message', onMsg);
    emit({ type: 'ready', toolId: TOOL_ID });
    emit({ type: 'state', state: snapRef.current() });
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => {
    emit({ type: 'state', state: snapRef.current() });
  }, [lang]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      const tg: any = e.target;
      if (e.key === 'Enter' && tg && tg.id === 'valIn') {
        e.preventDefault();
        testRef.current(S.current.typed);
      }
      if (e.key === 'Escape' && celebRef.current) {
        celebRef.current = false;
        bumpRef.current();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // after the panel committed (and useFitPanel ran): the list keeps its scroll position and the newest test comes into view
  useEffect(() => {
    const pd = pend.current;
    if (!pd) return;
    pend.current = null;
    const s = S.current;
    const p = panelRef.current as HTMLElement | null;
    const rl = p ? (p.querySelector('.rows') as HTMLElement | null) : null;
    if (rl) {
      rl.scrollTop = pd.keepTop;
      const lr = rl.querySelector('[data-i="' + (s.tests.length - 1) + '"]') as HTMLElement | null;
      if (lr && s.tests.length !== rowsN.current) {
        const t0 = lr.offsetTop;
        const b0 = t0 + lr.offsetHeight;
        if (t0 < rl.scrollTop) rl.scrollTop = t0;
        else if (b0 > rl.scrollTop + rl.clientHeight) rl.scrollTop = b0 - rl.clientHeight;
      }
    }
    rowsN.current = s.tests.length;
    const el = inputRef.current;
    if (el && pd.wasFocus) {
      el.focus();
      try {
        el.setSelectionRange(pd.selS, pd.selE);
      } catch {}
    }
  });

  // the board is sized from its own box (the HTML read b.clientWidth/clientHeight)
  const measureBoard = () => {
    const b = boardRef.current;
    if (!b) return;
    const w = b.clientWidth;
    const h = b.clientHeight;
    setBsize((o) => (o.w === w && o.h === h ? o : { w, h }));
  };
  useEffect(() => {
    measureBoard();
  });
  useEffect(() => {
    const b = boardRef.current;
    if (!b || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measureBoard());
    ro.observe(b);
    return () => ro.disconnect();
  }, []);

  // ---------- pointer input on the board (drag the marker) ----------
  const bw = Math.max(200, bsize.w);
  const bh = Math.max(150, bsize.h);
  const toX = (e: any) => {
    const b = boardRef.current;
    if (!b) return 0;
    const p = b.createSVGPoint();
    p.x = e.clientX;
    p.y = e.clientY;
    const m = b.getScreenCTM();
    if (!m) return 0;
    const x = p.matrixTransform(m.inverse()).x;
    const v = S.current.view;
    return v.lo + ((x - 30) / (bw - 30 - 30)) * (v.hi - v.lo);
  };
  const prec = () => {
    const span = S.current.view.hi - S.current.view.lo;
    return Math.min(4, Math.max(1, Math.ceil(-Math.log10(span)) + 1));
  };
  const moveKnob = (e: any) => {
    const s = S.current;
    let v = toX(e);
    const d = prec();
    const f = Math.pow(10, d);
    v = Math.round(Math.min(s.view.hi, Math.max(s.view.lo, v)) * f) / f;
    if (s.stage === 'guess') {
      s.guess = Math.max(0, Math.min(3, v));
      s.guessChecked = false;
      renderPanel();
    } else {
      s.trial = v;
      s.typed = fmtV(v);
      bump();
    }
  };
  const onDown = (e: any) => {
    const s = S.current;
    if (screenRef.current !== 'app' || !(s.stage === 'guess' || s.stage === 'test' || s.stage === 'bounds' || s.stage === 't_trap')) return;
    s.knobDrag = true;
    try {
      e.currentTarget.setPointerCapture(e.pointerId);
    } catch {}
    moveKnob(e);
  };
  const onMove = (e: any) => {
    if (S.current.knobDrag) moveKnob(e);
  };
  const onUp = () => {
    if (S.current.knobDrag) {
      S.current.knobDrag = false;
      Snd.cue('tap');
    }
  };
  const onCancel = () => {
    S.current.knobDrag = false;
  };

  const onRootClick = (e: any) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-action');
    if (a === 'primary') {
      if (S.current.stage === 'all') openCeleb();
      else next();
    } else if (a === 'reset') reset();
    else if (a === 'undo') undo();
    else if (a === 'hint') hintFn();
    else if (a === 'zoom') zoomFn();
    else if (a === 'check') check();
    else if (a === 'test') testValue(S.current.typed);
    else if (a === 'row') setBound(parseInt(b.getAttribute('data-i'), 10));
  };

  // ---------- render ----------
  const s = S.current;
  const screen = screenRef.current;
  const c = cur();
  const stg = s.stage;
  const inp = stg === 'test' || stg === 'bounds' || stg === 't_trap';
  const pick = stg === 'bounds' || stg === 't_trap';
  const vr = { r: c.r, T: c.T };
  const fbText = s.fb ? s.fb.parts.map((p: any) => t(p[0], p[1])).join(' ') : '';
  const rangeTxt = `${s.lo != null ? fmtV(s.lo) : '?'} < ${c.r} < ${s.hi != null ? fmtV(s.hi) : '?'}`;

  const rowsList = () => {
    const N = F.short ? 2 : F.portrait || H <= 700 ? 3 : 5;
    const keep: number[] = [];
    s.tests.map((_: any, i: number) => i).slice(-N).forEach((i: number) => keep.push(i));
    let bb = -1;
    let ba = -1;
    s.tests.forEach((x: any, i: number) => {
      if (x.cmp < 0 && (bb < 0 || x.v > s.tests[bb].v)) bb = i;
      if (x.cmp > 0 && (ba < 0 || x.v < s.tests[ba].v)) ba = i;
    });
    s.tests.forEach((x: any, i: number) => {
      if ((x.v === s.lo || x.v === s.hi || i === bb || i === ba) && keep.indexOf(i) < 0) keep.push(i);
    });
    keep.sort((a, b) => s.tests[a].v - s.tests[b].v);
    return (
      <>
        {s.tests.length > keep.length ? <div className="more">{t('more', { n: s.tests.length - keep.length })}</div> : null}
        {keep.map((i) => {
          const x = s.tests[i];
          const cm = x.cmp < 0 ? t('r_below', { T: c.T }) : x.cmp > 0 ? t('r_above', { T: c.T }) : t('r_eq', { T: c.T });
          const cls = 'trow' + (pick ? ' pick' : '') + (x.v === s.lo ? ' lo' : x.v === s.hi ? ' hi' : '');
          return (
            <button key={i} type="button" className={cls} data-action="row" data-i={i} tabIndex={pick ? undefined : -1}>
              <span className="t">{`${x.s}² = ${x.sq}`}</span>
              <span className="cm">{cm + (x.v === s.lo ? ' · ' + t('r_lower') : x.v === s.hi ? ' · ' + t('r_upper') : '')}</span>
            </button>
          );
        })}
        {!s.tests.length ? <div className="more">{t('none')}</div> : null}
      </>
    );
  };

  const kickKey = stg === 'guess' ? 'k1' : stg === 'test' ? 'k2' : stg === 'bounds' ? 'k3' : 'k4';
  const h2Txt = stg === 'guess' ? t('g_h2', vr) : stg === 'test' ? t('t_h2') : stg === 'bounds' ? t('b_h2', vr) : stg === 't_trap' ? t('m_h2', { n: s.item + 1, r: c.r }) : t('a_h2');
  const pTxt = stg === 'guess' ? t('g_p', vr) : stg === 'test' ? t('t_p', vr) : stg === 'bounds' ? t('b_p') : stg === 't_trap' ? t('m_p', vr) : t('a_p');
  const entry = (
    <div className="entry" key="entry">
      <input
        id="valIn"
        ref={inputRef}
        type="text"
        inputMode="decimal"
        autoComplete="off"
        aria-label={t('inAria')}
        placeholder={t('ph')}
        value={s.typed}
        onChange={(e) => {
          S.current.typed = e.target.value;
          bump();
        }}
      />
      <button className="btn accent" type="button" data-action="test">
        {t('testBtn')}
      </button>
    </div>
  );

  const hintFb = s.fb && s.fb.kind === 'hint';
  const panelBody = (
    <div className="pin">
      <div className="kick">{t(kickKey)}</div>
      <h2>{h2Txt}</h2>
      <p className={stg === 'guess' || stg === 'all' ? 'prompt' : 'prompt p-opt'}>{pTxt}</p>
      {stg === 'guess' ? (
        <div key="gbtn">
          <button className="btn accent" type="button" data-action="check">
            {t('g_btn')}
          </button>
        </div>
      ) : null}
      {stg === 'bounds' ? (
        <div className="mils" key="mils">
          {[1, 2, 3].map((k) => (
            <span key={k} className={'mil' + (mil(k) ? ' on' : '')}>
              {(mil(k) ? '\u2713 ' : '') + t(k > 1 ? 'milN' : 'mil1', { n: k })}
            </span>
          ))}
        </div>
      ) : null}
      {inp ? entry : null}
      {stg === 't_trap' || stg === 'all' ? (
        <div className="dots" aria-label={t('dotsAria')} key="dots">
          {TASKS.map((_, i) => (
            <i key={i} className={stg === 'all' || i < s.item ? 'on' : i === s.item ? 'cur' : ''} />
          ))}
          {t('dots', { n: Math.min(s.item + 1, 6) })}
        </div>
      ) : null}
      {(stg === 'bounds' || stg === 't_trap') && (s.lo != null || s.hi != null) ? (
        <div className="range" key="range">
          {rangeTxt}
        </div>
      ) : null}
      {s.fb ? (
        <div className={hintFb ? 'hint' : 'fb ' + s.fb.kind} key="fb">
          {hintFb ? <b>{t('hintLbl')}</b> : null}
          {hintFb ? ' ' : null}
          {fbText}
        </div>
      ) : null}
      {inp ? (
        <p className="logh" key="logh">
          {t('logh', { n: s.tests.length })}
        </p>
      ) : null}
      {inp ? (
        <div className="rows" key="rows">
          {rowsList()}
        </div>
      ) : null}
    </div>
  );

  const all = stg === 'all';
  const can = canNext();
  const finished = finishedRef.current;
  const primaryDisabled = all ? finished : !can;
  const nudge = all ? !finished : can;
  const zo = inp && s.lo != null && s.hi != null;
  const g = grp();
  const celebOpen = celebRef.current;
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');
  return (
    <div
      ref={rootRef}
      className={cls}
      onClick={onRootClick}
      style={{
        // the mandatory root-sizing recipe (all four lines) + the units the converted CSS needs
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT, lineHeight: 'normal', // 'normal' = the standalone page's body (the CV's Tailwind preflight would give 1.5)
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{CSS + PORT_CSS}</style>
      <div className={'app' + (screen === 'start' ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {screen === 'app'
                ? STEPS.map((n, i) => {
                    const d = i + 1 < g || all;
                    return (
                      <li key={i} className={i + 1 === g && !all ? 'cur' : d ? 'done' : ''}>
                        <b>{d ? '\u2713' : i + 1}</b>
                        <span>{t(n)}</span>
                      </li>
                    );
                  })
                : null}
            </ol>
            <button
              className="ibtn"
              id="sndBtn"
              type="button"
              aria-label={sound ? t('soundOn') : t('soundOff')}
              aria-pressed={String(sound)}
              title={sound ? t('soundOn') : t('soundOff')}
              onClick={() => {
                const nx = !sound;
                setSound(nx);
                Snd.set(nx && !props.muted);
                if (nx) Snd.cue('click');
              }}
            >
              {sound ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6 9H3v6h3l5 4z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6 9H3v6h3l5 4z" />
                  <path d="m16 9 6 6" />
                  <path d="m22 9-6 6" />
                </svg>
              )}
            </button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('start')} hidden={screen !== 'start'}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art">
              <svg viewBox="0 0 330 216" role="img" aria-label={t('startArt')}>
                <g stroke="#B9BDD9" strokeWidth="3" strokeLinecap="round">
                  <line x1="30" y1="120" x2="300" y2="120" />
                </g>
                <g stroke="#B9BDD9" strokeWidth="3" strokeLinecap="round">
                  <line x1="30" y1="110" x2="30" y2="130" />
                  <line x1="120" y1="110" x2="120" y2="130" />
                  <line x1="210" y1="110" x2="210" y2="130" />
                  <line x1="300" y1="110" x2="300" y2="130" />
                </g>
                <rect x="120" y="112" width="90" height="16" rx="8" fill="#4A4DC9" fillOpacity=".14" />
                <g fill="#666985" fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" fontSize="18" fontWeight="600" textAnchor="middle">
                  <text x="30" y="156">0</text>
                  <text x="120" y="156">1</text>
                  <text x="210" y="156">2</text>
                  <text x="300" y="156">3</text>
                </g>
                <g transform="translate(166 120)">
                  <circle r="14" fill="#FF7212" stroke="#fff" strokeWidth="3" />
                </g>
                <path d="M166 100V70" stroke="#FF7212" strokeWidth="3" strokeLinecap="round" />
                <g transform="translate(166 46)">
                  <rect x="-54" y="-22" width="108" height="44" rx="14" fill="#fff" stroke="#E1E3F1" strokeWidth="3" />
                  <text fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" fontSize="24" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central">
                    {t('startQ')}
                  </text>
                </g>
              </svg>
            </div>
            <p className="s-tag">{t('startTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={start}>
              {t('start')}
            </button>
          </div>
        </section>

        <main id="main" hidden={screen !== 'app'}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef as any}>
            {screen === 'app' ? panelBody : null}
          </aside>
          <div className="stage">
            <svg
              id="board"
              ref={boardRef}
              viewBox={`0 0 ${bw} ${bh}`}
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={t('boardAria')}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
            >
              <g id="scene">{screen === 'app' ? drawScene(s, c, bw, bh, t) : null}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={screen !== 'app'}>
          <button className={'btn primary' + (nudge ? ' nudge' : '')} data-action="primary" id="primaryBtn" type="button" aria-disabled={primaryDisabled ? 'true' : 'false'}>
            <span className="tx" id="primaryTx">{all ? (finished ? t('finished') : t('fin')) : t('next')}</span>
          </button>
          <button className="btn" data-action="undo" id="undoBtn" type="button" aria-label={t('undo')} aria-disabled={s.hist.length ? 'false' : 'true'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M5 3 2 6l3 3" />
              <path d="M2 6h7.5a4 4 0 0 1 0 8H7" />
            </svg>
            <span className="tx">{t('undo')}</span>
          </button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" aria-label={t('hint')} aria-disabled={all ? 'true' : 'false'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" />
              <path d="M6 14.5h4" />
            </svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className="btn" data-action="zoom" id="zoomBtn" type="button" aria-label={t('zoom')} aria-disabled={zo ? 'false' : 'true'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <circle cx="7" cy="7" r="4.5" />
              <path d="m10.5 10.5 4 4M7 5v4M5 7h4" />
            </svg>
            <span className="tx" id="zoomTx">{s.zoomed ? t('zoomOut') : t('zoom')}</span>
          </button>
          <button className="btn check" data-action="check" id="checkBtn" type="button" aria-label={t('check')} aria-disabled={all ? 'true' : 'false'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m3 8.5 3 3 7-7" />
            </svg>
            <span className="tx">{t('check')}</span>
          </button>
          <button className="btn" data-action="reset" type="button" aria-label={t('reset')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" />
              <path d="M2.5 2.5v3h3" />
            </svg>
            <span className="tx">{t('reset')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!celebOpen} role="dialog" aria-modal="true" aria-labelledby="cTitle" style={{ willChange: 'transform' }}>
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">
            {celebOpen
              ? Array.from({ length: 26 }, (_, i) => (
                  <motion.i key={i} style={{ left: (i * 37) % 100 + '%', background: CONF[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />
                ))
              : null}
          </div>
          <div className="band">
            <div className="badge2">
              <svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round">
                <path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
            </div>
            <div>
              <h2 id="cTitle">{t('c_title')}</h2>
              <p>{t('c_sub')}</p>
            </div>
          </div>
          <p className="msg">{t('c_msg')}</p>
          <ul className="recap" id="cRecap">
            {celebOpen
              ? s.done.map((d: any, i: number) => (
                  <li key={i}>
                    <b>{'\u2713'}</b>
                    {`${fmtV(d.lo)} < ${d.r} < ${fmtV(d.hi)}`}
                  </li>
                ))
              : null}
          </ul>
          <p className="tag">{t('c_tag')}</p>
          <button className="btn primary" id="celebFinish" type="button" ref={celebBtnRef} onClick={finish}>
            {t('fin')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
