import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Right Triangle Solver - Class 8, The Baudhayana-Pythagoras Theorem (cbse_eng_maths8_ch9_V3).
// Hand-built port of ops/share/right_triangle_solver_v1.html (the reviewed design): SAME markup (class names, ids,
// data-action), SAME CSS (converted), SAME logic. Stage 1 and 2: tap the right angle, tap the hypotenuse, choose
// Add or Subtract, type the missing side with its unit on the answer keypad. Stage 3: only "Enter the missing side".
// Stage 4: is 5, 6, 7 a right triangle? Stage 5: drag a corner on the arc. The card's Finish (or the agent's finish())
// sends the ONE terminal `finished` event.

const TOOL_ID = 'M3.S10.T10.C86.2D1';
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
:where(.tp) .s-art svg{height:100%;width:100%;max-height:calc(40*var(--u))}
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
:where(.tp),:where(.tp){overflow-x:hidden}
:where(.tp) .app{grid-template-columns:minmax(0,1fr)}
:where(.tp) main{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,34%);min-height:0}
:where(.tp) .panel{padding:14px 16px;display:flex;flex-direction:column;gap:9px;overflow-x:hidden;overflow-y:auto;border-left:1px solid var(--line);background:var(--surface);order:2}
:where(.tp) .stage{order:1;position:relative;min-height:0;min-width:0;background:var(--bg)}
:where(.tp) #board{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
:where(.tp) #scene *{vector-effect:non-scaling-stroke}
:where(.tp) #handle{cursor:grab}
:where(.tp) .tri{cursor:pointer}
:where(.tp) .kick{font-size:12px;color:var(--muted);font-weight:500}
:where(.tp) .panel h2{margin:0;font-size:clamp(16px,calc(1.6*var(--vw)),21px);line-height:1.3;font-weight:600}
:where(.tp) .prompt{margin:0;font-size:14px;line-height:1.45}
:where(.tp) .opts{display:grid;gap:6px}
:where(.tp) .opt{text-align:left;padding:7px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font:inherit;font-size:14px;font-weight:600;color:var(--ink);cursor:pointer}
:where(.tp) .opt:hover:not(:disabled){border-color:var(--primary)}
:where(.tp) .opt.sel{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}
:where(.tp) .opt.wrong{border-color:#F2B79B;background:var(--warn-soft);color:var(--warn)}
:where(.tp) .opt.right{border-color:var(--good);background:var(--good-soft);color:var(--good)}
:where(.tp) .opt:disabled{cursor:default}
:where(.tp) .entry{display:flex;gap:8px;align-items:stretch}
:where(.tp) .entry input{flex:1 1 auto;min-width:0;font:inherit;font-size:18px;font-weight:600;font-variant-numeric:tabular-nums;padding:6px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
:where(.tp) .entry input:focus{outline:3px solid var(--accent);outline-offset:1px;border-color:var(--primary)}
:where(.tp) .entry .btn{flex:0 0 auto}
:where(.tp) .keys{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
:where(.tp) .keys button{font:inherit;font-size:17px;font-weight:700;min-height:40px;padding:0;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;display:grid;place-items:center;font-variant-numeric:tabular-nums;touch-action:manipulation}
:where(.tp) .keys button:hover{border-color:var(--primary)}
:where(.tp) .keys button:active{background:var(--primary-soft)}
:where(.tp) .keys svg{width:20px;height:20px}
:where(.tp) .keys .k-sqrt,:where(.tp) .keys .k-cm{grid-column:span 3}
:where(.tp) .keys .k-sqrt{font-size:22px;border-color:var(--accent);color:var(--accent);background:var(--accent-soft)}
:where(.tp) .read{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:14px}
:where(.tp) .read .long{background:var(--good-soft);color:var(--good);font-weight:700}
:where(.tp) .chain{display:grid;gap:3px;margin:0;padding:0;list-style:none;font-size:13.5px}
:where(.tp) .chain li{display:flex;gap:8px;align-items:flex-start;padding:4px 8px;border-radius:8px;background:var(--good-soft);line-height:1.35}
:where(.tp) .chain li b{flex:0 0 auto;color:var(--good);font-weight:700}
:where(.tp) .chain li span{min-width:0;font-variant-numeric:tabular-nums}
:where(.tp) .tag2{font-size:12.5px;color:var(--muted)}
:where(.tp) .read div{display:flex;justify-content:space-between;gap:6px;padding:4px 8px;border-radius:8px;background:var(--bg)}
:where(.tp) .read b{font-variant-numeric:tabular-nums}
/* TSX only: a readout (Leg 1  4.98) and the positions line never break inside a label: the panel's auto-fit zoom backs off instead */
:where(.tp) .read div{white-space:nowrap}
:where(.tp) .dots{white-space:nowrap}
:where(.tp) .read .ratio{grid-column:1/-1;background:var(--good-soft);color:var(--good);font-weight:700}
:where(.tp) .dots{display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)}
:where(.tp) .dots i{width:10px;height:10px;border-radius:50%;background:var(--line);flex:none}
:where(.tp) .dots i.on{background:var(--good)}
:where(.tp) .done{display:grid;gap:3px}
:where(.tp) .done div{font-size:13px;color:var(--good);font-weight:600}
:where(.tp) .work{padding:8px 12px;border-radius:10px;background:var(--bg);border:2px dashed var(--line);font-size:13.5px;line-height:1.45;font-variant-numeric:tabular-nums}
:where(.tp) footer{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;padding:8px 12px;background:var(--surface);border-top:1px solid var(--line)}
:where(.tp) footer svg{width:16px;height:16px;flex:none}
:where(.tp) .btn.primary.nudge{animation:nb 1s ease-in-out infinite}
@keyframes nb{0%,100%{transform:scale(1);outline:3px solid rgba(74,77,201,0)}50%{transform:scale(1.09);outline:3px solid rgba(74,77,201,.5)}}
@media (prefers-reduced-motion:reduce){:where(.tp) .btn.primary.nudge{animation:none;outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .ccard .recap{grid-template-columns:1fr}
:where(.tp.portrait) main{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) calc(46*var(--vh))}
:where(.tp.portrait) .panel{order:2;border-left:0;border-top:1px solid var(--line);height:calc(46*var(--vh));max-height:calc(46*var(--vh));padding:8px 14px;gap:6px}
:where(.tp.portrait) .kick{display:none}
:where(.tp.portrait) .steps li span{display:none}
:where(.tp.portrait) .steps li{padding:1px}
:where(.tp.portrait) .steps li b{width:21px;height:21px;font-size:12px}
:where(.tp.portrait) .steps{gap:2px}
:where(.tp.portrait) .ttl{font-size:14px;white-space:normal;line-height:1.15}
:where(.tp.portrait) .hr{gap:6px}
:where(.tp.portrait) .ibtn{width:32px;height:32px}
:where(.tp.portrait) footer{gap:6px;padding:8px}
:where(.tp.portrait) .btn{padding:8px 10px;font-size:13px}
:where(.tp.portrait) .btn .tx{display:none}
:where(.tp.portrait) .btn.primary .tx{display:inline}
:where(.tp.portrait) .opt{padding:6px 10px}
:where(.tp.portrait) .keys button{min-height:34px}
:where(.tp.short) header{padding:5px 12px}
:where(.tp.short) .steps li span{display:none}
:where(.tp.short) .steps li{padding:2px}
:where(.tp.short) .panel{padding:6px 12px;gap:4px}
:where(.tp.short) .panel h2{font-size:15px}
:where(.tp.short) .kick,:where(.tp.short) .p-opt{display:none}
:where(.tp.short) .prompt{font-size:12.5px;line-height:1.35}
:where(.tp.short) .fb,:where(.tp.short) .hint{font-size:12.5px;padding:5px 10px}
:where(.tp.short) .opt{padding:4px 10px;font-size:13px}
:where(.tp.short) .opts{gap:4px}
:where(.tp.short) .entry input{font-size:16px;padding:3px 10px}
:where(.tp.short) .keys button{min-height:28px;font-size:15px}
:where(.tp.short) .keys .k-sqrt{font-size:19px}
:where(.tp.short) .keys svg{width:17px;height:17px}
:where(.tp.short) .read{font-size:12.5px;gap:3px 8px}
:where(.tp.short) .read div{padding:2px 8px}
:where(.tp.short) .work{padding:4px 10px;font-size:12.5px}
:where(.tp.short) .done div{font-size:12px}
:where(.tp.short) .chain{font-size:12.5px;gap:2px}
:where(.tp.short) .chain li{padding:2px 8px}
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
/* UNMAPPED @media (max-height:310px) and (min-aspect-ratio:7/5) */
:where(.tp) .at-start .ttl{visibility:hidden}
:where(.tp){--pf:clamp(14px,calc(1.35*var(--u)),24px);--lb:18px}
:where(.tp.roomy){--lb:max(20px,calc(var(--pf)*1.3))}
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

// ---- the one @media block html_css_to_tsx.py cannot map yet: (max-height:310px) and (min-aspect-ratio:7/5) -> the root class .tiny (H <= 310 && W >= 1.4*H, the box).
// Converted with the same rules by the converter (run on a copy of the HTML with the condition renamed), kept apart from the main CSS constant so sync_css.py does not drop it. ----
const CSS_TINY = `
:where(.tp.tiny) .start{padding:4px 8px}
:where(.tp.tiny) .scard{display:grid;grid-template-columns:minmax(0,1.15fr) minmax(0,1fr);grid-template-rows:1fr auto auto auto 1fr;column-gap:10px;row-gap:4px;align-items:center;justify-items:center;padding:6px 12px}
:where(.tp.tiny) .s-art{grid-column:1;grid-row:1/6;align-self:stretch;min-height:0}
:where(.tp.tiny) .s-title{grid-column:2;grid-row:2;font-size:clamp(16px,min(calc((calc(100*var(--vw)) - 56px)/18),calc(calc(100*var(--vh))/9)),26px)}
:where(.tp.tiny) .s-tag{grid-column:2;grid-row:3;font-size:clamp(12px,min(calc((calc(100*var(--vw)) - 56px)/23),calc(calc(100*var(--vh))/13)),17px)}
:where(.tp.tiny) .s-btn{grid-column:2;grid-row:4;min-width:0;font-size:clamp(12px,min(calc((calc(100*var(--vw)) - 56px)/24),calc(calc(100*var(--vh))/13)),16px);padding:.34em 1.5em;border-bottom-width:3px}
:where(.tp.tiny) .s-title{line-height:1.05}
`;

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
  return { ref, W: Math.max(100, box.w), H: Math.max(100, box.h) }; // floors 100 (the skeleton had 200 x 160): the cover cases go down to 125px high boxes
}

// ---- the right panel auto-fit (the HTML's fitPanel). '.pin' is the ONLY child of .panel. ----
function useFitPanel(sig: string, roomy: boolean, listSel: string) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const p = panelRef.current;
    const w = p && (p.firstElementChild as HTMLElement | null);
    if (!p || !w) return;
    const lg = listSel ? (w.querySelector(listSel) as HTMLElement | null) : null;
    const zs = (z: number) => ((w.style as any).zoom = String(z));
    if (lg) lg.style.maxHeight = '';
    p.style.paddingBottom = '';
    zs(1);
    const zoomOK = !!(window.CSS && (window.CSS as any).supports && (window.CSS as any).supports('zoom', '1.5')); // window.CSS: the module's own `const CSS` string shadows the global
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
      const over = p.scrollHeight - p.clientHeight;
      if (over > 1 && (parseFloat((w.style as any).zoom) || 1) <= 1.001) {
        const r = lg.firstElementChild as HTMLElement | null;
        const two = r ? 1.3 * r.offsetHeight + (parseFloat(getComputedStyle(lg).rowGap) || 0) : 0;
        lg.style.maxHeight = Math.max(Math.min(lg.scrollHeight, two), lg.offsetHeight - over) + 'px';
      }
    }
  }, [sig, roomy, listSel]);
  return panelRef;
}

// ---------- the three languages: every visible string (en = the HTML's text) ----------
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  name: { en: 'Right Triangle Solver', hi: 'समकोण त्रिभुज सॉल्वर', gu: 'કાટકોણ ત્રિકોણ સોલ્વર' },
  sTag: { en: 'Spot. Choose. Solve.', hi: 'पहचानो। चुनो। हल करो।', gu: 'ઓળખો. પસંદ કરો. ઉકેલો.' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  startArt: {
    en: 'A tilted right triangle with two known sides and one missing side',
    hi: 'एक तिरछा समकोण त्रिभुज, जिसकी दो भुजाएँ ज्ञात हैं और एक भुजा छूटी है',
    gu: 'એક ત્રાંસો કાટકોણ ત્રિકોણ, જેની બે બાજુ જાણીતી છે અને એક બાજુ ખૂટે છે',
  },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  board: {
    en: 'A tilted right triangle with known side lengths',
    hi: 'ज्ञात भुजाओं वाला एक तिरछा समकोण त्रिभुज',
    gu: 'જાણીતી બાજુઓવાળો એક ત્રાંસો કાટકોણ ત્રિકોણ',
  },
  st1: { en: 'Find hypotenuse', hi: 'कर्ण ज्ञात करो', gu: 'કર્ણ શોધો' },
  st2: { en: 'Find a side', hi: 'एक भुजा ज्ञात करो', gu: 'એક બાજુ શોધો' },
  st3: { en: 'More triangles', hi: 'और त्रिभुज', gu: 'વધુ ત્રિકોણ' },
  st4: { en: 'Right angle?', hi: 'समकोण?', gu: 'કાટખૂણો?' },
  st5: { en: 'Explore', hi: 'खोजो', gu: 'શોધખોળ' },
  kick: { en: 'Step {g} of 5: {name}', hi: '5 में से चरण {g}: {name}', gu: '5 માંથી પગલું {g}: {name}' },
  ttl_angle: { en: 'Where is the right angle?', hi: 'समकोण कहाँ है?', gu: 'કાટખૂણો ક્યાં છે?' },
  ttl_hyp: { en: 'Which side is the hypotenuse?', hi: 'कौन-सी भुजा कर्ण है?', gu: 'કઈ બાજુ કર્ણ છે?' },
  ttl_op: { en: 'Add or subtract?', hi: 'जोड़ो या घटाओ?', gu: 'ઉમેરવું કે બાદ કરવું?' },
  ttl_ans: { en: 'Enter the missing side', hi: 'छूटी हुई भुजा लिखो', gu: 'ખૂટતી બાજુ લખો' },
  ttl_done: { en: 'Solved', hi: 'हल हो गया', gu: 'ઉકેલાઈ ગયું' },
  progress: { en: 'Progress', hi: 'प्रगति', gu: 'પ્રગતિ' },
  triOf: { en: 'Triangle {n} of {m}', hi: '{m} में से त्रिभुज {n}', gu: '{m} માંથી ત્રિકોણ {n}' },
  p_angle: {
    en: 'Tap the corner of the triangle that is the right angle.',
    hi: 'त्रिभुज का वह कोना छुओ जो समकोण है।',
    gu: 'ત્રિકોણનો જે ખૂણો કાટખૂણો છે તેને ટૅપ કરો.',
  },
  p_hyp: { en: 'Tap the hypotenuse on the triangle.', hi: 'त्रिभुज में कर्ण को छुओ।', gu: 'ત્રિકોણમાં કર્ણને ટૅપ કરો.' },
  p_op: {
    en: 'Should you add or subtract the squared lengths?',
    hi: 'वर्ग किए हुए मापों को जोड़ना है या घटाना है?',
    gu: 'વર્ગ કરેલી લંબાઈઓને ઉમેરવી કે બાદ કરવી?',
  },
  add: { en: 'Add', hi: 'जोड़ो', gu: 'ઉમેરો' },
  sub: { en: 'Subtract', hi: 'घटाओ', gu: 'બાદ કરો' },
  p_ans: {
    en: 'Enter the missing side with its unit. Use the √ key for a square root, like √130 cm.',
    hi: 'छूटी हुई भुजा उसकी इकाई के साथ लिखो। वर्गमूल के लिए √ कुंजी दबाओ, जैसे √130 cm।',
    gu: 'ખૂટતી બાજુ તેના એકમ સાથે લખો. વર્ગમૂળ માટે √ કી દબાવો, જેમ કે √130 cm.',
  },
  inAria: { en: 'Missing side with unit', hi: 'इकाई सहित छूटी हुई भुजा', gu: 'એકમ સહિત ખૂટતી બાજુ' },
  inPh: { en: 'e.g. 13 cm', hi: 'जैसे 13 cm', gu: 'દા.ત. 13 cm' },
  keysAria: { en: 'Answer keys', hi: 'उत्तर की कुंजियाँ', gu: 'જવાબની કીઓ' },
  del: { en: 'Delete', hi: 'मिटाओ', gu: 'ભૂંસો' },
  sqrtK: { en: 'Square root', hi: 'वर्गमूल', gu: 'વર્ગમૂળ' },
  cmK: { en: 'Centimetres', hi: 'सेंटीमीटर', gu: 'સેન્ટિમીટર' },
  check: { en: 'Check', hi: 'जाँचो', gu: 'તપાસો' },
  nr_h2: { en: 'Is it a right triangle?', hi: 'क्या यह समकोण त्रिभुज है?', gu: 'શું આ કાટકોણ ત્રિકોણ છે?' },
  nr_p: { en: 'Tap a corner to measure its angle.', hi: 'किसी कोने को छूकर उसका कोण मापो।', gu: 'કોઈ ખૂણાને ટૅપ કરીને તેનો ખૂણો માપો.' },
  ex_h2: { en: 'Drag the corner', hi: 'कोने को खींचो', gu: 'ખૂણાને ખેંચો' },
  ex_p: {
    en: 'Drag the orange corner along the arc. The triangle stays a right triangle.',
    hi: 'नारंगी कोने को चाप पर खींचो। त्रिभुज समकोण त्रिभुज ही रहता है।',
    gu: 'નારંગી ખૂણાને ચાપ પર ખેંચો. ત્રિકોણ કાટકોણ ત્રિકોણ જ રહે છે.',
  },
  leg1: { en: 'Leg 1', hi: 'भुजा 1', gu: 'બાજુ 1' },
  leg2: { en: 'Leg 2', hi: 'भुजा 2', gu: 'બાજુ 2' },
  hypo: { en: 'Hypotenuse', hi: 'कर्ण', gu: 'કર્ણ' },
  posAria: { en: 'Positions tried', hi: 'आज़माई गई स्थितियाँ', gu: 'અજમાવેલી સ્થિતિઓ' },
  posTried: { en: 'Positions tried: {n} of 3', hi: 'आज़माई गई स्थितियाँ: 3 में से {n}', gu: 'અજમાવેલી સ્થિતિઓ: 3 માંથી {n}' },
  done: { en: 'Done', hi: 'पूरा', gu: 'પૂરું' },
  method: { en: 'Your method', hi: 'तुम्हारी विधि', gu: 'તમારી રીત' },
  mt1: { en: 'Find the right angle', hi: 'समकोण ढूँढो', gu: 'કાટખૂણો શોધો' },
  mt2: { en: 'The hypotenuse faces it', hi: 'कर्ण उसके सामने होता है', gu: 'કર્ણ તેની સામે હોય છે' },
  mt3: {
    en: 'Missing hypotenuse: add. Missing shorter side: subtract',
    hi: 'कर्ण छूटा हो: जोड़ो। छोटी भुजा छूटी हो: घटाओ',
    gu: 'કર્ણ ખૂટે તો: ઉમેરો. ટૂંકી બાજુ ખૂટે તો: બાદ કરો',
  },
  mt4: { en: 'Answer with the unit', hi: 'उत्तर इकाई के साथ लिखो', gu: 'જવાબ એકમ સાથે લખો' },
  yes: { en: 'Yes', hi: 'हाँ', gu: 'હા' },
  no: { en: 'No', hi: 'नहीं', gu: 'ના' },
  q1p: {
    en: 'Can you apply the theorem directly to this triangle?',
    hi: 'क्या तुम इस त्रिभुज पर प्रमेय सीधे लगा सकते हो?',
    gu: 'શું તમે આ ત્રિકોણ પર પ્રમેય સીધો લગાવી શકો?',
  },
  q1w: { en: 'The theorem needs a right angle.', hi: 'प्रमेय के लिए समकोण होना ज़रूरी है।', gu: 'પ્રમેય માટે કાટખૂણો હોવો જરૂરી છે.' },
  q2p: { en: 'Why?', hi: 'क्यों?', gu: 'કેમ?' },
  q2o0: { en: 'No corner is a right angle', hi: 'कोई कोना समकोण नहीं है', gu: 'કોઈ ખૂણો કાટખૂણો નથી' },
  q2o1: { en: 'The sides are too short', hi: 'भुजाएँ बहुत छोटी हैं', gu: 'બાજુઓ બહુ નાની છે' },
  q2o2: { en: 'Two sides are equal', hi: 'दो भुजाएँ बराबर हैं', gu: 'બે બાજુઓ સરખી છે' },
  q2w: {
    en: 'The corners measure about 44°, 57° and 79°: none is 90°, and 5² + 6² = 61 is not 7² = 49.',
    hi: 'कोनों के माप लगभग 44°, 57° और 79° हैं: कोई भी 90° नहीं है, और 5² + 6² = 61, 7² = 49 के बराबर नहीं है।',
    gu: 'ખૂણાઓનાં માપ લગભગ 44°, 57° અને 79° છે: કોઈ પણ 90° નથી, અને 5² + 6² = 61 એ 7² = 49 ને બરાબર નથી.',
  },
  q3p: {
    en: 'Is the hypotenuse always the longest side?',
    hi: 'क्या कर्ण हमेशा सबसे लंबी भुजा होता है?',
    gu: 'શું કર્ણ હંમેશાં સૌથી લાંબી બાજુ હોય છે?',
  },
  q3w: {
    en: 'The hypotenuse squared equals the sum of the other two squares, so it is longer than each leg.',
    hi: 'कर्ण का वर्ग बाकी दो वर्गों के योग के बराबर होता है, इसलिए वह हर भुजा से लंबा होता है।',
    gu: 'કર્ણનો વર્ગ બાકીના બે વર્ગોના સરવાળા જેટલો હોય છે, તેથી તે દરેક બાજુ કરતાં લાંબો હોય છે.',
  },
  workLbl: { en: 'Working:', hi: 'हल:', gu: 'રીત:' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  ch_ra: { en: 'Right angle', hi: 'समकोण', gu: 'કાટખૂણો' },
  ch_ra_v: { en: 'the 90° corner', hi: '90° वाला कोना', gu: '90° વાળો ખૂણો' },
  ch_hyp_miss: { en: 'the side facing it, the missing one', hi: 'उसके सामने की भुजा, जो छूटी है', gu: 'તેની સામેની બાજુ, જે ખૂટે છે' },
  ch_hyp_len: { en: 'the side facing it, length {L}', hi: 'उसके सामने की भुजा, माप {L}', gu: 'તેની સામેની બાજુ, માપ {L}' },
  ch_eq: { en: 'Equation', hi: 'समीकरण', gu: 'સમીકરણ' },
  ch_calc: { en: 'Calculation', hi: 'गणना', gu: 'ગણતરી' },
  ch_ans: { en: 'Answer', hi: 'उत्तर', gu: 'જવાબ' },
  calc0: { en: 'h² = 25 + 144 = 169, so h = 13 cm', hi: 'h² = 25 + 144 = 169, इसलिए h = 13 cm', gu: 'h² = 25 + 144 = 169, તેથી h = 13 cm' },
  calc1: { en: 'x² = 289 − 64 = 225, so x = 15 cm', hi: 'x² = 289 − 64 = 225, इसलिए x = 15 cm', gu: 'x² = 289 − 64 = 225, તેથી x = 15 cm' },
  calc2: {
    en: 'h² = 49 + 81 = 130, so h = √130 cm ≈ 11.4 cm',
    hi: 'h² = 49 + 81 = 130, इसलिए h = √130 cm ≈ 11.4 cm',
    gu: 'h² = 49 + 81 = 130, તેથી h = √130 cm ≈ 11.4 cm',
  },
  calc3: { en: 'x² = 1681 − 1600 = 81, so x = 9 cm', hi: 'x² = 1681 − 1600 = 81, इसलिए x = 9 cm', gu: 'x² = 1681 − 1600 = 81, તેથી x = 9 cm' },
  calc4: {
    en: 'x² = 150 − 100 = 50, so x = √50 cm ≈ 7.1 cm',
    hi: 'x² = 150 − 100 = 50, इसलिए x = √50 cm ≈ 7.1 cm',
    gu: 'x² = 150 − 100 = 50, તેથી x = √50 cm ≈ 7.1 cm',
  },
  m_unread: {
    en: 'I could not read that. Write it like 13 cm or √130 cm.',
    hi: 'मैं इसे पढ़ नहीं पाया। इसे 13 cm या √130 cm की तरह लिखो।',
    gu: 'હું આ વાંચી શક્યો નહીં. તેને 13 cm અથવા √130 cm જેમ લખો.',
  },
  m_typeLen: {
    en: 'Type the length and its unit, like 13 cm.',
    hi: 'लंबाई और उसकी इकाई लिखो, जैसे 13 cm।',
    gu: 'લંબાઈ અને તેનો એકમ લખો, જેમ કે 13 cm.',
  },
  m_needUnit: { en: 'The number needs its unit. Add cm.', hi: 'संख्या के साथ इकाई ज़रूरी है। cm जोड़ो।', gu: 'સંખ્યા સાથે એકમ જરૂરી છે. cm ઉમેરો.' },
  m_wrongUnit: { en: 'Use the unit given in the problem: cm.', hi: 'सवाल में दी गई इकाई इस्तेमाल करो: cm।', gu: 'પ્રશ્નમાં આપેલો એકમ વાપરો: cm.' },
  m_nq: { en: 'Not quite.', hi: 'बिलकुल सही नहीं।', gu: 'બિલકુલ બરાબર નથી.' },
  m_chkOp: {
    en: 'Check which operation you chose, then try again.',
    hi: 'देखो कि तुमने कौन-सी क्रिया चुनी, फिर दोबारा कोशिश करो।',
    gu: 'જુઓ કે તમે કઈ ક્રિયા પસંદ કરી, પછી ફરી પ્રયત્ન કરો.',
  },
  m_chkHyp: {
    en: 'Check whether the hypotenuse or a shorter side is missing, then add or subtract the squares.',
    hi: 'देखो कि कर्ण छूटा है या कोई छोटी भुजा, फिर वर्गों को जोड़ो या घटाओ।',
    gu: 'જુઓ કે કર્ણ ખૂટે છે કે ટૂંકી બાજુ, પછી વર્ગોને ઉમેરો કે બાદ કરો.',
  },
  m_work: {
    en: 'Not quite. Here is the working; then try again.',
    hi: 'बिलकुल सही नहीं। यह रहा हल; फिर दोबारा कोशिश करो।',
    gu: 'બિલકુલ બરાબર નથી. આ રહી રીત; પછી ફરી પ્રયત્ન કરો.',
  },
  m_ok: { en: 'Correct, with the unit.', hi: 'सही, इकाई के साथ।', gu: 'સાચું, એકમ સાથે.' },
  m_tapCorner: { en: 'Tap one of the three corners.', hi: 'तीन कोनों में से किसी एक को छुओ।', gu: 'ત્રણ ખૂણામાંથી કોઈ એકને ટૅપ કરો.' },
  m_yesAngle: { en: 'Yes, that corner is the right angle.', hi: 'हाँ, वह कोना समकोण है।', gu: 'હા, તે ખૂણો કાટખૂણો છે.' },
  m_notAngle: {
    en: 'That corner is not 90°. Look for the square corner.',
    hi: 'वह कोना 90° का नहीं है। चौकोर कोना ढूँढो।',
    gu: 'તે ખૂણો 90° નો નથી. ચોરસ ખૂણો શોધો.',
  },
  m_tapSide: { en: 'Tap one of the three sides.', hi: 'तीन भुजाओं में से किसी एक को छुओ।', gu: 'ત્રણ બાજુઓમાંથી કોઈ એકને ટૅપ કરો.' },
  m_yesHyp: { en: 'Yes, that side is the hypotenuse.', hi: 'हाँ, वह भुजा कर्ण है।', gu: 'હા, તે બાજુ કર્ણ છે.' },
  m_notHyp: { en: 'The hypotenuse is opposite the right angle.', hi: 'कर्ण समकोण के सामने होता है।', gu: 'કર્ણ કાટખૂણાની સામે હોય છે.' },
  m_yesAdd: {
    en: 'Yes: the hypotenuse is missing, so add the squares.',
    hi: 'हाँ: कर्ण छूटा है, इसलिए वर्गों को जोड़ो।',
    gu: 'હા: કર્ણ ખૂટે છે, તેથી વર્ગોને ઉમેરો.',
  },
  m_yesSub: {
    en: 'Yes: a shorter side is missing, so subtract the squares.',
    hi: 'हाँ: एक छोटी भुजा छूटी है, इसलिए वर्गों को घटाओ।',
    gu: 'હા: એક ટૂંકી બાજુ ખૂટે છે, તેથી વર્ગોને બાદ કરો.',
  },
  m_correct: { en: 'Correct!', hi: 'सही!', gu: 'સાચું!' },
  m_nrWrong0: {
    en: 'Find the right angle first. Is there one? Tap the corners to measure them.',
    hi: 'पहले समकोण ढूँढो। क्या कोई समकोण है? कोनों को छूकर उन्हें मापो।',
    gu: 'પહેલાં કાટખૂણો શોધો. શું કોઈ કાટખૂણો છે? ખૂણાઓને ટૅપ કરીને માપો.',
  },
  m_dragWrong: {
    en: 'Not quite. Watch the three side lengths as you drag.',
    hi: 'बिलकुल सही नहीं। खींचते समय तीनों भुजाओं की लंबाइयाँ देखो।',
    gu: 'બિલકુલ બરાબર નથી. ખેંચતી વખતે ત્રણેય બાજુઓની લંબાઈ જુઓ.',
  },
  h0: { en: 'Find the right angle first.', hi: 'पहले समकोण ढूँढो।', gu: 'પહેલાં કાટખૂણો શોધો.' },
  h1: { en: 'The hypotenuse faces the right angle.', hi: 'कर्ण समकोण के सामने होता है।', gu: 'કર્ણ કાટખૂણાની સામે હોય છે.' },
  h2: {
    en: 'If the hypotenuse is missing, add the squares. If a shorter side is missing, subtract.',
    hi: 'कर्ण छूटा हो तो वर्गों को जोड़ो। छोटी भुजा छूटी हो तो घटाओ।',
    gu: 'કર્ણ ખૂટે તો વર્ગોને ઉમેરો. ટૂંકી બાજુ ખૂટે તો બાદ કરો.',
  },
  h3: {
    en: 'Square the two known sides, add or subtract, then take the square root. Write the unit, cm. Use the √ key for a square root.',
    hi: 'दोनों ज्ञात भुजाओं के वर्ग करो, जोड़ो या घटाओ, फिर वर्गमूल लो। इकाई cm लिखो। वर्गमूल के लिए √ कुंजी दबाओ।',
    gu: 'બંને જાણીતી બાજુઓના વર્ગ કરો, ઉમેરો કે બાદ કરો, પછી વર્ગમૂળ લો. એકમ cm લખો. વર્ગમૂળ માટે √ કી દબાવો.',
  },
  h_long: {
    en: 'The hypotenuse faces the right angle. It is the longest side.',
    hi: 'कर्ण समकोण के सामने होता है। यह सबसे लंबी भुजा है।',
    gu: 'કર્ણ કાટખૂણાની સામે હોય છે. તે સૌથી લાંબી બાજુ છે.',
  },
  h_cmp: {
    en: 'Compare the hypotenuse with each of the other two sides as you drag.',
    hi: 'खींचते समय कर्ण की तुलना बाकी दोनों भुजाओं से करो।',
    gu: 'ખેંચતી વખતે કર્ણની સરખામણી બાકીની બંને બાજુઓ સાથે કરો.',
  },
  c_angle: { en: 'Tap the corner that is the right angle.', hi: 'वह कोना छुओ जो समकोण है।', gu: 'જે ખૂણો કાટખૂણો છે તેને ટૅપ કરો.' },
  c_hyp: { en: 'Tap the hypotenuse.', hi: 'कर्ण को छुओ।', gu: 'કર્ણને ટૅપ કરો.' },
  c_op: { en: 'Choose Add or Subtract first.', hi: 'पहले जोड़ो या घटाओ चुनो।', gu: 'પહેલાં ઉમેરો કે બાદ કરો પસંદ કરો.' },
  c_done: { en: 'Solved. Press Next.', hi: 'हल हो गया। आगे दबाओ।', gu: 'ઉકેલાઈ ગયું. આગળ દબાવો.' },
  c_explore: {
    en: 'Drag the orange corner to three different positions first.',
    hi: 'पहले नारंगी कोने को तीन अलग-अलग स्थितियों में खींचो।',
    gu: 'પહેલાં નારંગી ખૂણાને ત્રણ અલગ સ્થિતિમાં ખેંચો.',
  },
  c_choose: { en: 'Choose one of the options.', hi: 'किसी एक विकल्प को चुनो।', gu: 'કોઈ એક વિકલ્પ પસંદ કરો.' },
  c_all: { en: 'All done here. Press Next.', hi: 'यहाँ सब हो गया। आगे दबाओ।', gu: 'અહીં બધું થઈ ગયું. આગળ દબાવો.' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  finish: { en: 'Finish', hi: 'समाप्त', gu: 'સમાપ્ત' },
  finishedL: { en: 'Finished \u2713', hi: 'पूरा हुआ \u2713', gu: 'પૂરું થયું \u2713' },
  undo: { en: 'Undo', hi: 'पूर्ववत', gu: 'પૂર્વવત્' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  c_title: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  c_sub: { en: 'You solved every triangle', hi: 'तुमने हर त्रिभुज हल किया', gu: 'તમે દરેક ત્રિકોણ ઉકેલ્યો' },
  c_msg: {
    en: 'You found the right angle and the hypotenuse first, then chose add or subtract and answered with the unit.',
    hi: 'तुमने पहले समकोण और कर्ण ढूँढा, फिर जोड़ना या घटाना चुना और इकाई के साथ उत्तर दिया।',
    gu: 'તમે પહેલાં કાટખૂણો અને કર્ણ શોધ્યા, પછી ઉમેરવું કે બાદ કરવું પસંદ કર્યું અને એકમ સાથે જવાબ આપ્યો.',
  },
  c_r1: { en: 'Found the missing side in {n} tilted triangles', hi: '{n} तिरछे त्रिभुजों में छूटी हुई भुजा ढूँढी', gu: '{n} ત્રાંસા ત્રિકોણમાં ખૂટતી બાજુ શોધી' },
  c_r2: {
    en: 'Right angle → hypotenuse → add or subtract → unit',
    hi: 'समकोण → कर्ण → जोड़ना या घटाना → इकाई',
    gu: 'કાટખૂણો → કર્ણ → ઉમેરવું કે બાદ કરવું → એકમ',
  },
  c_r3: {
    en: '5, 6, 7 is not a right triangle: no direct theorem',
    hi: '5, 6, 7 समकोण त्रिभुज नहीं है: प्रमेय सीधे नहीं लगता',
    gu: '5, 6, 7 કાટકોણ ત્રિકોણ નથી: પ્રમેય સીધો લાગતો નથી',
  },
  c_r4: { en: 'The hypotenuse is always the longest side', hi: 'कर्ण हमेशा सबसे लंबी भुजा होता है', gu: 'કર્ણ હંમેશાં સૌથી લાંબી બાજુ હોય છે' },
  c_tag: {
    en: 'The hypotenuse faces the right angle and is always the longest side.',
    hi: 'कर्ण समकोण के सामने होता है और हमेशा सबसे लंबी भुजा होता है।',
    gu: 'કર્ણ કાટખૂણાની સામે હોય છે અને હંમેશાં સૌથી લાંબી બાજુ હોય છે.',
  },
  b_nr: { en: 'A triangle with sides 5, 6 and 7', hi: '5, 6 और 7 भुजाओं वाला एक त्रिभुज', gu: '5, 6 અને 7 બાજુઓવાળો એક ત્રિકોણ' },
  b_ex: { en: 'Drag the orange corner. The right angle stays.', hi: 'नारंगी कोने को खींचो। समकोण बना रहता है।', gu: 'નારંગી ખૂણાને ખેંચો. કાટખૂણો જળવાઈ રહે છે.' },
  b_hypN: { en: 'hypotenuse {n}', hi: 'कर्ण {n}', gu: 'કર્ણ {n}' },
  b_leg: { en: 'leg', hi: 'भुजा', gu: 'બાજુ' },
  b_hyp: { en: 'hypotenuse', hi: 'कर्ण', gu: 'કર્ણ' },
  b_fin: {
    en: 'Right angle → hypotenuse → equation → answer',
    hi: 'समकोण → कर्ण → समीकरण → उत्तर',
    gu: 'કાટખૂણો → કર્ણ → સમીકરણ → જવાબ',
  },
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
    count: (i?: number) => tone(520 + 55 * (i || 0), 0, 0.09, 'triangle', 0.13),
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
    set: (v: boolean) => {
      on = !!v;
    },
  };
})();

// ---------- content ----------
type Pt = { x: number; y: number };
type Box = { x: number; y: number; w: number; h: number };
type Ori = { rot: number; flip: boolean };
type Fb = { kind: string; keys: string[]; vars?: Record<string, any> } | null;
type Work = { pre?: string; key: string } | null;
type St = {
  si: number;
  sub: string;
  ori: Ori;
  angleOK: boolean;
  hypOK: boolean;
  op: string | null;
  att: number;
  typed: string;
  fb: Fb;
  work: Work;
  hintN: number;
  hist: string[];
  done: number[];
  qi: number;
  wrongOpts: Record<number, number>;
  solved: Record<string, string>;
  pred: any;
  seen: Record<string, number>;
  ang: number;
  probe: number;
  hCount: number;
  wrongTotal: number;
  ansTries: number;
  opWrong: number;
  angWrong: number;
  hypWrong: number;
  chain: boolean;
  drag?: boolean;
  hint2?: number;
};
type Case = {
  A: number;
  B: number;
  lab: { A?: string; B?: string; H?: string };
  miss: string;
  ans2: number;
  eq: string;
  calcKey: string;
  ans: string;
};
type Q = { p: string; o: string[]; a: number; work: string };

const STEP_KEYS = ['st1', 'st2', 'st3', 'st4', 'st5'];
// A,B = the two legs (true lengths, cm), H = hypotenuse; lab = which sides carry a printed length; miss = 'H' or 'A'/'B'
const CASES: Case[] = [
  { A: 5, B: 12, lab: { A: '5 cm', B: '12 cm' }, miss: 'H', ans2: 169, eq: '5² + 12² = h²', calcKey: 'calc0', ans: '13 cm' },
  { A: 8, B: 15, lab: { A: '8 cm', H: '17 cm' }, miss: 'B', ans2: 225, eq: '8² + x² = 17²', calcKey: 'calc1', ans: '15 cm' },
  { A: 7, B: 9, lab: { A: '7 cm', B: '9 cm' }, miss: 'H', ans2: 130, eq: '7² + 9² = h²', calcKey: 'calc2', ans: '√130 cm' },
  { A: 40, B: 9, lab: { A: '40 cm', H: '41 cm' }, miss: 'B', ans2: 81, eq: '40² + x² = 41²', calcKey: 'calc3', ans: '9 cm' },
  { A: 10, B: Math.sqrt(50), lab: { A: '10 cm', H: '√150 cm' }, miss: 'B', ans2: 50, eq: '10² + x² = (√150)²', calcKey: 'calc4', ans: '√50 cm' },
];
const SEQ: (number | string)[] = [0, 1, 2, 3, 4, 'nonright', 'explore', 'final'];
const DIRECT = 2; // from this triangle on (stage 3, More triangles) the student only enters the missing side
const HINT_KEYS = ['h0', 'h1', 'h2', 'h3'];
const NR = [5, 6, 7];
const HYP_LEN = 10;

// ---------- state ----------
const orient = (): Ori => {
  let r = 0;
  let bad = true;
  while (bad) {
    r = 20 + Math.random() * 320;
    bad = [0, 90, 180, 270, 360].some((m) => Math.abs(r - m) < 18);
  }
  return { rot: r, flip: Math.random() < 0.5 };
};
const fresh = (): St => ({
  si: 0, sub: 'angle', ori: orient(), angleOK: false, hypOK: false, op: null, att: 0, typed: '', fb: null, work: null, hintN: 0, hist: [], done: [],
  qi: 0, wrongOpts: {}, solved: {}, pred: null, seen: {}, ang: 2.1, probe: -1, hCount: 0, wrongTotal: 0, ansTries: 0, opWrong: 0, angWrong: 0, hypWrong: 0, chain: false,
});
const curOf = (st: St) => SEQ[st.si];
const isCaseOf = (st: St) => typeof curOf(st) === 'number';
const grpOf = (st: St) => {
  const c = curOf(st);
  if (c === 'final') return 6;
  if (c === 'explore') return 5;
  if (c === 'nonright') return 4;
  return c === 0 ? 1 : c === 1 ? 2 : 3;
};
const qsFor = (st: St): Q[] => {
  const c = curOf(st);
  if (c === 'nonright')
    return [
      { p: 'q1p', o: ['yes', 'no'], a: 1, work: 'q1w' },
      { p: 'q2p', o: ['q2o0', 'q2o1', 'q2o2'], a: 0, work: 'q2w' },
    ];
  if (c === 'explore') return Object.keys(st.seen).length >= 3 ? [{ p: 'q3p', o: ['yes', 'no'], a: 0, work: 'q3w' }] : [];
  return [];
};
const qOf = (st: St): Q | undefined => qsFor(st)[st.qi];
const canNextOf = (st: St) => {
  const c = curOf(st);
  if (isCaseOf(st)) return st.sub === 'done';
  if (c === 'nonright' || c === 'explore') return (st.qi >= 2 && c === 'nonright') || (c === 'explore' && st.qi >= 1);
  return false;
};

// ---------- triangle geometry (px space) ----------
const unitV = (a: Pt, b: Pt): Pt => {
  const d = Math.hypot(b.x - a.x, b.y - a.y) || 1;
  return { x: (b.x - a.x) / d, y: (b.y - a.y) / d };
};
const segD = (p: Pt, a: Pt, b: Pt) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
};
// local right-angle vertex at origin, legs along +x (A) and +y (B); then flip/rotate and fit
const triPts = (A: number, B: number, ori: Ori, area: Box): Pt[] => {
  const loc = [{ x: 0, y: 0 }, { x: A, y: 0 }, { x: 0, y: B }]; // 0 = right angle, 1 = end of leg A, 2 = end of leg B
  const f = ori.flip ? -1 : 1;
  const r = (ori.rot * Math.PI) / 180;
  const co = Math.cos(r);
  const si = Math.sin(r);
  const pts = loc.map((p) => {
    const x = p.x * f;
    const y = p.y;
    return { x: x * co - y * si, y: x * si + y * co };
  });
  let minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
  pts.forEach((p) => {
    minx = Math.min(minx, p.x);
    maxx = Math.max(maxx, p.x);
    miny = Math.min(miny, p.y);
    maxy = Math.max(maxy, p.y);
  });
  const s = Math.min(area.w / (maxx - minx || 1), area.h / (maxy - miny || 1));
  const cx = area.x + area.w / 2;
  const cy = area.y + area.h / 2;
  const mx = (minx + maxx) / 2;
  const my = (miny + maxy) / 2;
  return pts.map((p) => ({ x: cx + (p.x - mx) * s, y: cy - (p.y - my) * s }));
};
const ang = (P: Pt[], i: number) => {
  const a = P[i], b = P[(i + 1) % 3], c = P[(i + 2) % 3];
  const v1 = { x: b.x - a.x, y: b.y - a.y };
  const v2 = { x: c.x - a.x, y: c.y - a.y };
  return (Math.acos((v1.x * v2.x + v1.y * v2.y) / (Math.hypot(v1.x, v1.y) * Math.hypot(v2.x, v2.y))) * 180) / Math.PI;
};
const apexPt = (t: number): Pt => ({ x: HYP_LEN / 2 + (HYP_LEN / 2) * Math.cos(t), y: (HYP_LEN / 2) * Math.sin(t) });
// the unrotated-then-rotated corners of the 5, 6, 7 triangle (the HTML's drawNonRight head)
const nrBase = (st: St) => {
  const a = NR[0], b = NR[1], c = NR[2]; // sides 5,6,7: base 7, apex from 5 and 6
  const x = (c * c + b * b - a * a) / (2 * c);
  const y = Math.sqrt(b * b - x * x);
  const loc = [{ x: 0, y: 0 }, { x: c, y: 0 }, { x: x, y: y }]; // vertices P0,P1,P2 ; sides: P0P1=7, P0P2=6, P1P2=5
  const o = st.ori;
  const f = o.flip ? -1 : 1;
  const r = (o.rot * Math.PI) / 180;
  const co = Math.cos(r);
  const si = Math.sin(r);
  const pts = loc.map((p) => {
    const xx = p.x * f;
    const yy = p.y;
    return { x: xx * co - yy * si, y: xx * si + yy * co };
  });
  let minx = 1e9, maxx = -1e9, miny = 1e9, maxy = -1e9;
  pts.forEach((p) => {
    minx = Math.min(minx, p.x);
    maxx = Math.max(maxx, p.x);
    miny = Math.min(miny, p.y);
    maxy = Math.max(maxy, p.y);
  });
  return { pts, minx, maxx, miny, maxy };
};
const cenOf = (p: Pt[]): Pt => ({ x: (p[0].x + p[1].x + p[2].x) / 3, y: (p[0].y + p[1].y + p[2].y) / 3 });

// ---- measurement labels: ONE size, LB (the HTML's LBu): the --lb CSS variable read through a probe as real px / the svg's own scale.
// Every offset, gap and margin below is derived from it, never from a fixed 16px. ----
type Bs = { w: number; h: number; lb: number }; // the board box (viewBox W,H) and LB in the board's own user units
type Lab = { x: number; y: number; w: number; h: number; s: string; c: string };
type TwFn = (s: string) => number; // real width of a label at LB, measured in the live svg
// a label sits outside its side, centred on it, pushed out along the side's own normal by half its extent in that direction plus a gap: the type never
// touches the line at any tilt. If two labels would touch they slide apart along their sides. Returns the label boxes (x,y = centre, w, h).
const placeLabels = (items: { a: Pt; b: Pt; s: string; c: string }[], cen: Pt, LB: number, tw: TwFn): Lab[] => {
  const h = LB * 1.25;
  const g = LB * 0.3 + 4;
  const L = items.map((it) => {
    const dx = it.b.x - it.a.x;
    const dy = it.b.y - it.a.y;
    const l = Math.hypot(dx, dy) || 1;
    let nx = dy / l;
    let ny = -dx / l;
    if (((it.a.x + it.b.x) / 2 - cen.x) * nx + ((it.a.y + it.b.y) / 2 - cen.y) * ny < 0) {
      nx = -nx;
      ny = -ny;
    }
    const w = tw(it.s);
    return { ...it, w, ux: nx, uy: ny, t: 0.5, off: (Math.abs(nx) * w) / 2 + (Math.abs(ny) * h) / 2 + g };
  });
  const pos = (it: any) => ({ x: it.a.x + (it.b.x - it.a.x) * it.t + it.ux * it.off, y: it.a.y + (it.b.y - it.a.y) * it.t + it.uy * it.off });
  const hit = (A: any, B: any) => {
    const p = pos(A);
    const q = pos(B);
    return Math.abs(p.x - q.x) < (A.w + B.w) / 2 + g / 2 && Math.abs(p.y - q.y) < h + g / 2;
  };
  const TS = [0.5, 0.3, 0.7, 0.2, 0.8];
  for (let k = 0; k < TS.length; k++) {
    let bad = false;
    for (let i = 0; i < L.length; i++)
      for (let j = i + 1; j < L.length; j++)
        if (hit(L[i], L[j])) {
          bad = true;
          L[j].t = TS[Math.min(TS.length - 1, k + 1)];
        }
    if (!bad) break;
  }
  return L.map((it) => {
    const p = pos(it);
    return { x: p.x, y: p.y, w: it.w, h, s: it.s, c: it.c };
  });
};
// the figure gets the board minus a margin (the old fixed margins are the starting point). If a label would leave the board or reach the caption line,
// that margin grows by exactly the overflow and the figure is refitted: the label keeps its size, the figure makes room. build(area) -> {labs:[boxes],...}
const fitFig = (build: (area: Box) => any, p0: { l: number; r: number; t: number; b: number } | null, W: number, H: number): any => {
  const p = p0 ? { ...p0 } : { l: 64, r: 64, t: 66, b: 40 };
  const sf = 10;
  let res: any;
  for (let k = 0; k < 5; k++) {
    res = build({ x: p.l, y: p.t, w: W - p.l - p.r, h: H - p.t - p.b });
    let o = 0;
    res.labs.forEach((q: Lab) => {
      const a = sf - (q.x - q.w / 2);
      const b = q.x + q.w / 2 - (W - sf);
      const c = 34 - (q.y - q.h / 2);
      const d = q.y + q.h / 2 - (H - sf);
      if (a > 0) { p.l += a; o = 1; }
      if (b > 0) { p.r += b; o = 1; }
      if (c > 0) { p.t += c; o = 1; }
      if (d > 0) { p.b += d; o = 1; }
    });
    if (!o) break;
  }
  return res;
};
// smallest gap between a box centred inside the triangle and its three sides
const boxGap = (P: Pt[], cx: number, cy: number, w: number, h: number) => {
  let m = 1e9;
  for (let j = 0; j < 3; j++) {
    const a = P[j], b = P[(j + 1) % 3], o = P[(j + 2) % 3];
    const dx = b.x - a.x;
    const dy = b.y - a.y;
    const l = Math.hypot(dx, dy) || 1;
    let nx = -dy / l;
    let ny = dx / l;
    if ((o.x - a.x) * nx + (o.y - a.y) * ny < 0) {
      nx = -nx;
      ny = -ny;
    }
    m = Math.min(m, (cx - a.x) * nx + (cy - a.y) * ny - (Math.abs(nx) * w / 2 + Math.abs(ny) * h / 2));
  }
  return m;
};
// an angle reading sits inside its corner on the bisector, as far from the tip as its own box needs to clear all three sides; m = the gap it ends up with
const tagPos = (P: Pt[], i: number, s: string, LB: number, tw: TwFn): Pt & { m: number } => {
  const v = P[i], p1 = P[(i + 1) % 3], p2 = P[(i + 2) % 3];
  const e1 = unitV(v, p1);
  const e2 = unitV(v, p2);
  let bx = e1.x + e2.x;
  let by = e1.y + e2.y;
  const bl = Math.hypot(bx, by) || 1;
  const w = tw(s);
  const hh = LB * 1.25;
  const g = LB * 0.3 + 4;
  const dmax = 0.7 * Math.max(Math.hypot(p1.x - v.x, p1.y - v.y), Math.hypot(p2.x - v.x, p2.y - v.y));
  const d0 = (46 * LB) / 16;
  let best = d0;
  bx /= bl;
  by /= bl;
  let bm = boxGap(P, v.x + bx * d0, v.y + by * d0, w, hh);
  for (let d = d0 + 2; d <= dmax && bm < g; d += 2) {
    const m = boxGap(P, v.x + bx * d, v.y + by * d, w, hh);
    if (m > bm) {
      bm = m;
      best = d;
    }
  }
  return { x: v.x + bx * best, y: v.y + by * best, m: bm };
};
const txt = (x: number, y: number, s: string, o: { px?: number; w?: number; c?: string; a?: string } = {}, key?: any) => (
  <text
    key={key}
    x={x.toFixed(1)}
    y={y.toFixed(1)}
    fontSize={o.px || 15}
    fontWeight={o.w || 700}
    fill={o.c || '#1E2040'}
    textAnchor={(o.a || 'middle') as any}
    dominantBaseline="central"
    style={{ paintOrder: 'stroke', stroke: '#fff', strokeWidth: '3px' }}
  >
    {s}
  </text>
);
const f1 = (n: number) => n.toFixed(1);
const ptsStr = (P: Pt[]) => P.map((p) => f1(p.x) + ',' + f1(p.y)).join(' ');

// ---------- answer parsing: number + unit ----------
const parseAns = (tv: string): any => {
  const s = String(tv).trim().toLowerCase().replace(/sqrt|root/g, '√').replace(/,/g, '.');
  const um = s.match(/([a-z.]+)\s*$/);
  const unit = um ? um[1].replace(/\./g, '') : '';
  const body = (um ? s.slice(0, um.index) : s).trim();
  if (body === '') return { num: false, unit: unit };
  const m = /^(\d+(?:\.\d+)?)?\s*√\s*\(?\s*(\d+)\s*\)?$/.exec(body);
  if (m) {
    const k = m[1] ? parseFloat(m[1]) : 1;
    const n = parseInt(m[2], 10);
    return { num: true, unit: unit, val: k * Math.sqrt(n), sq: k * k * n, exact: true };
  }
  if (/^\d+(\.\d+)?$/.test(body)) {
    const v = parseFloat(body);
    return { num: true, unit: unit, val: v, sq: v * v, exact: /^\d+$/.test(body) };
  }
  return { num: false, unit: unit, bad: true };
};

// ---- the start page's cover picture, composed around its centre in the art's own units (330x216), the HTML's cvLay / fitCover ----
const CVC = Math.cos((-24 * Math.PI) / 180);
const CVS = Math.sin((-24 * Math.PI) / 180);
const cvRot = (x: number, y: number) => ({ x: x * CVC - y * CVS, y: x * CVS + y * CVC });
// the whole picture for triangle scale k and label size f (units); w1,w2 = label widths at f
const cvLay = (k: number, f: number, w1: number, w2: number) => {
  const r = f / 22;
  const rb = Math.max(1, f / 30);
  const h = f * 1.2;
  const P = [[-75 * k, 52 * k], [75 * k, 52 * k], [-75 * k, -48 * k]].map((q) => cvRot(q[0], q[1]));
  const B = P[1];
  const d = Math.max(80.9 * k, 40 * rb);
  const L = [{ x: 0, y: 52 * k + (f * 24) / 22, w: w1, h }, { x: -75 * k - f * 1.5, y: 4 * k, w: w2, h }];
  const q = { x: B.x + d * 0.2143, y: B.y - d * 0.9768, r: 26 * rb };
  let x0 = 1e9, x1 = -1e9, y0 = 1e9, y1 = -1e9;
  const sw = (3.5 * Math.max(1, r)) / 2;
  const ext = (x: number, y: number) => {
    x0 = Math.min(x0, x);
    x1 = Math.max(x1, x);
    y0 = Math.min(y0, y);
    y1 = Math.max(y1, y);
  };
  P.forEach((p) => {
    ext(p.x - sw, p.y - sw);
    ext(p.x + sw, p.y + sw);
  });
  L.forEach((l) => {
    [[-1, -1], [1, -1], [1, 1], [-1, 1]].forEach((c) => {
      const p = cvRot(l.x + (c[0] * l.w) / 2, l.y + (c[1] * l.h) / 2);
      ext(p.x, p.y);
    });
  });
  ext(q.x - q.r - 1.5, q.y - q.r - 1.5);
  ext(q.x + q.r + 1.5, q.y + q.r + 1.5);
  return { k, f, r, rb, L, q, x0, x1, y0, y1 };
};
type Cv = { vb: string; tr: string; pts: string; sw: number; rsw: number; rd: string; fs: string; bx: string; by: string; ax: string; ay: string; q: string };
const CV0: Cv = { vb: '0 0 330 216', tr: 'translate(165 108)', pts: '-75,52 75,52 -75,-48', sw: 3.5, rsw: 3, rd: 'M-75,28h24v24', fs: '22', bx: '0', by: '76', ax: '-108', ay: '2', q: 'translate(107 -62)' };

const SPK_ON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 5 6 9H3v6h3l5 4z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
);
const SPK_OFF = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 5 6 9H3v6h3l5 4z" />
    <path d="m16 9 6 6" />
    <path d="m22 9-6 6" />
  </svg>
);
const ICO_DEL = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M21 5H9l-6 7 6 7h12z" />
    <path d="m13 9.5 5 5M18 9.5l-5 5" />
  </svg>
);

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

  // The model is one mutable object (as the reviewed HTML's `st`); `bump` re-renders it.
  const S = useRef<St>(null as any);
  if (!S.current) S.current = fresh();
  const screenRef = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [celeb, setCeleb] = useState(false);
  const [sound, setSound] = useState(true);
  const finRef = useRef<HTMLButtonElement | null>(null);
  const focusTimer = useRef<any>(null);
  const boardRef = useRef<SVGSVGElement | null>(null);
  const sceneRef = useRef<SVGGElement | null>(null);
  const probeRef = useRef<HTMLElement | null>(null); // the HTML's hidden #lbProbe: its font-size is --lb in real px
  const coverRef = useRef<SVGSVGElement | null>(null); // the start page's cover picture
  const bsRef = useRef<Bs>({ w: 1000, h: 520, lb: 16 }); // the board box (the HTML's W,H from #board.clientWidth/Height) and LB (LBu)
  const [bs, setBs] = useState<Bs>({ w: 1000, h: 520, lb: 16 });
  const cvKey = useRef('');
  const [cv, setCv] = useState<Cv>(CV0); // the cover picture's attributes (the HTML's fitCover)
  const cvLabRef = useRef<SVGGElement | null>(null);
  const twCache = useRef<Record<string, number>>({});
  const lastPts = useRef<Pt[] | null>(null); // the HTML's G.pts (data-pts)
  const lastEv = useRef('0,0,1'); // the HTML's EV (data-ev)

  // lbPx(svg): the probe's real px divided by the svg's own screen scale (so LB is that many px on screen whatever the viewBox does)
  const lbPx = (svg: SVGSVGElement) => {
    const m = svg.getScreenCTM();
    const sc = m ? Math.sqrt(Math.abs(m.a * m.d - m.b * m.c)) : 1;
    const pr = probeRef.current;
    return ((pr ? parseFloat(getComputedStyle(pr).fontSize) : 16) || 16) / (sc || 1);
  };
  const measure = () => {
    const b = boardRef.current;
    if (b && b.clientWidth) {
      const w = Math.max(200, b.clientWidth);
      const h = Math.max(150, b.clientHeight);
      const lb = lbPx(b);
      const o = bsRef.current;
      if (o.w !== w || o.h !== h || Math.abs(o.lb - lb) > 1e-6) {
        bsRef.current = { w, h, lb };
        setBs({ w, h, lb });
      }
    }
    fitCover();
  };
  // the HTML's fitCover: labels (and the ? badge, never smaller than a label) are LB too (never under 14px); the picture is composed in the art's own units:
  // when LB would no longer fit around the triangle the labels keep their px size and the triangle shrinks until everything sits inside the svg; if the triangle
  // would fall under 3.5 label-heights long, the label size gives way, down to 14px.
  const twAt = (s: string, sz: number, host: Element | null) => {
    let w = 0;
    if (host) {
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('font-size', String(sz));
      t.setAttribute('font-weight', '700');
      t.textContent = s;
      host.appendChild(t);
      w = (t as any).getComputedTextLength();
      host.removeChild(t);
    }
    return w || s.length * sz * 0.6;
  };
  const fitCover = () => {
    const sv = coverRef.current;
    const bx = sv && sv.getBoundingClientRect();
    if (!sv || !bx || !bx.width || !bx.height) return;
    const sc = Math.min(bx.width / 330, bx.height / 216);
    const W = bx.width / sc;
    const H = bx.height / sc;
    const pad = 3 / sc; // the usual scale, over the box's own shape (units from here on)
    const pr = probeRef.current;
    const lb = (pr ? parseFloat(getComputedStyle(pr).fontSize) : 18) || 18; // LB in css px
    const b1 = twAt('12 cm', 100, cvLabRef.current) / 100;
    const b2 = twAt('5 cm', 100, cvLabRef.current) / 100;
    const ok = (l: any) => l.x1 - l.x0 <= W - 2 * pad && l.y1 - l.y0 <= H - 2 * pad;
    let f = 22, k = 1, g: any;
    for (let Lt = lb; ; Lt -= 1) {
      f = Math.max(22, Lt / sc);
      k = 1;
      g = cvLay(1, f, b1 * f, b2 * f);
      if (!ok(g)) {
        let lo = 0.1, hi = 1;
        for (let i = 0; i < 14; i++) {
          k = (lo + hi) / 2;
          if (ok(cvLay(k, f, b1 * f, b2 * f))) lo = k;
          else hi = k;
        }
        k = lo;
        g = cvLay(k, f, b1 * f, b2 * f);
      }
      if (Lt <= 14 || 150 * k >= 3.5 * f) break;
    }
    const cx = Math.min(Math.max(W / 2, pad - g.x0), W - pad - g.x1); // keep the picture centred, nudged only as far as it needs to stay inside
    const cy = Math.min(Math.max(H / 2, pad - g.y0), H - pad - g.y1);
    const n: Cv = {
      vb: '0 0 ' + W.toFixed(2) + ' ' + H.toFixed(2),
      tr: 'translate(' + cx.toFixed(2) + ' ' + cy.toFixed(2) + ')',
      pts: [[-75, 52], [75, 52], [-75, -48]].map((p) => (p[0] * g.k).toFixed(2) + ',' + (p[1] * g.k).toFixed(2)).join(' '),
      sw: 3.5 * Math.max(1, g.r),
      rsw: 3 * Math.max(1, g.r),
      rd: 'M' + (-75 * g.k).toFixed(2) + ',' + (52 * g.k - 24 * g.k).toFixed(2) + 'h' + (24 * g.k).toFixed(2) + 'v' + (24 * g.k).toFixed(2),
      fs: g.f.toFixed(2),
      bx: g.L[0].x.toFixed(2),
      by: g.L[0].y.toFixed(2),
      ax: g.L[1].x.toFixed(2),
      ay: g.L[1].y.toFixed(2),
      q: 'translate(' + g.q.x.toFixed(2) + ' ' + g.q.y.toFixed(2) + ') scale(' + g.rb.toFixed(3) + ')',
    };
    const key = JSON.stringify(n);
    if (key !== cvKey.current) {
      cvKey.current = key;
      setCv(n);
    }
  };
  useEffect(() => {
    measure();
  });
  useEffect(() => {
    const b = boardRef.current;
    const cv = coverRef.current;
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => measure());
    if (b) ro.observe(b);
    if (cv) ro.observe(cv);
    return () => ro.disconnect();
  }, []);
  // real width of a label at LB, measured in the live svg (the HTML's tw); 0 while the board is not displayed -> the HTML's fallback width
  const tw = (s: string, lb: number) => {
    const key = s + '|' + lb;
    const hit = twCache.current[key];
    if (hit) return hit;
    const sc = sceneRef.current;
    const bd = boardRef.current;
    let w = 0;
    if (sc && bd && bd.clientWidth) {
      const t = document.createElementNS('http://www.w3.org/2000/svg', 'text');
      t.setAttribute('font-size', String(lb));
      t.setAttribute('font-weight', '700');
      t.textContent = s;
      sc.appendChild(t);
      w = (t as any).getComputedTextLength();
      sc.removeChild(t);
    }
    if (w) twCache.current[key] = w;
    return w || s.length * lb * 0.6;
  };
  const twf = (lb: number): TwFn => (s: string) => tw(s, lb);
  // ---- the figures: geometry + the label boxes (also what a tap is tested against, so it is computed the same way for render and taps) ----
  const figCase = (st: St, b: Bs) => {
    const c = CASES[curOf(st) as number];
    const L = (k: 'A' | 'B' | 'H') => c.lab[k] || '?';
    const lc = (k: string) => (k === '?' ? '#C24716' : '#1E2040');
    return fitFig(
      (area) => {
        const pts = triPts(c.A, c.B, st.ori, area);
        return {
          pts,
          labs: placeLabels(
            [
              { a: pts[0], b: pts[1], s: L('A'), c: lc(L('A')) },
              { a: pts[0], b: pts[2], s: L('B'), c: lc(L('B')) },
              { a: pts[1], b: pts[2], s: L('H'), c: lc(L('H')) },
            ],
            cenOf(pts),
            b.lb,
            twf(b.lb),
          ),
        };
      },
      null,
      b.w,
      b.h,
    ) as { pts: Pt[]; labs: Lab[] };
  };
  const figNr = (st: St, b: Bs) => {
    const o = nrBase(st);
    const build = (area: Box) => {
      const s = Math.min(area.w / (o.maxx - o.minx), area.h / (o.maxy - o.miny));
      const cx = area.x + area.w / 2;
      const cy = area.y + area.h / 2;
      const mx = (o.minx + o.maxx) / 2;
      const my = (o.miny + o.maxy) / 2;
      const P = o.pts.map((p) => ({ x: cx + (p.x - mx) * s, y: cy - (p.y - my) * s }));
      return {
        pts: P,
        tags: Math.min(...[0, 1, 2].map((i) => tagPos(P, i, ang(P, i).toFixed(1) + '°', b.lb, twf(b.lb)).m)),
        labs: placeLabels(
          [
            { a: P[0], b: P[1], s: '7 cm', c: '#1E2040' },
            { a: P[0], b: P[2], s: '6 cm', c: '#1E2040' },
            { a: P[1], b: P[2], s: '5 cm', c: '#1E2040' },
          ],
          cenOf(P),
          b.lb,
          twf(b.lb),
        ),
      };
    };
    // all three angle readings must fit inside their corners whichever one is tapped (so the figure never jumps on a tap): if they cannot at the usual margins
    // (a small board), the figure is broadened, margins shrinking step by step, until they do; the readings keep their size
    let fit: any;
    for (let k = 1; k > 0.45; k -= 0.1) {
      fit = fitFig(build, { l: 64 * k, r: 64 * k, t: 66 * k, b: 40 * k }, b.w, b.h);
      if (fit.tags >= 4) break;
    }
    return fit as { pts: Pt[]; labs: Lab[] };
  };
  const figExplore = (b: Bs) => {
    const lt = t('b_hypN', { n: HYP_LEN });
    const lh = b.lb * 1.25;
    const lg = b.lb * 0.3 + 4;
    const lw = tw(lt, b.lb);
    const fit = fitFig(
      (area) => {
        const s = Math.min(area.w / HYP_LEN, area.h / (HYP_LEN / 2));
        const ox = area.x + (area.w - HYP_LEN * s) / 2;
        const oy = area.y + area.h;
        return { s, ox, oy, labs: [{ x: ox + (HYP_LEN * s) / 2, y: oy + lh / 2 + lg, w: lw, h: lh, s: lt, c: '#1E2040' }] };
      },
      null,
      b.w,
      b.h,
    ) as { s: number; ox: number; oy: number; labs: Lab[] };
    return fit;
  };
  const figFinal = (b: Bs) =>
    fitFig(
      (area) => {
        const pts = triPts(3, 4, { rot: 28, flip: false }, area);
        return {
          pts,
          labs: placeLabels(
            [
              { a: pts[0], b: pts[1], s: t('b_leg'), c: '#666985' },
              { a: pts[0], b: pts[2], s: t('b_leg'), c: '#666985' },
              { a: pts[1], b: pts[2], s: t('b_hyp'), c: '#B04A00' },
            ],
            cenOf(pts),
            b.lb,
            twf(b.lb),
          ),
        };
      },
      { l: 60, r: 60, t: 44, b: 46 },
      b.w,
      b.h,
    ) as { pts: Pt[]; labs: Lab[] };
  const soundOn = sound; // the icon is the button's own state; props.muted only silences the cues
  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(
    () => () => {
      clearTimeout(focusTimer.current);
    },
    [],
  );

  const snapshot = () => {
    const st = S.current;
    const c = curOf(st);
    return {
      toolId: TOOL_ID,
      screen: screenRef.current,
      step: c,
      stage: isCaseOf(st) ? st.sub : c,
      triangle: isCaseOf(st) ? (c as number) + 1 : null,
      rightAngleFound: st.angleOK,
      hypotenuseFound: st.hypOK,
      operation: st.op,
      solved: st.done.length,
      canNext: screenRef.current === 'app' ? canNextOf(st) : false,
      finished: finishedRef.current,
      hintsUsed: st.hCount,
      lang,
    };
  };
  const render = () => {
    bump();
    emit({ type: 'state', state: snapshot() });
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
  const say = (kind: string, keys: string | string[], vars?: Record<string, any>) => {
    S.current.fb = { kind, keys: Array.isArray(keys) ? keys : [keys], vars };
    bump();
  };

  // ---------- history ----------
  const pushH = () => {
    const st = S.current;
    st.hist.push(JSON.stringify({ sub: st.sub, angleOK: st.angleOK, hypOK: st.hypOK, op: st.op, typed: st.typed, probe: st.probe, pred: st.pred, qi: st.qi, solved: st.solved }));
    if (st.hist.length > 40) st.hist.shift();
  };
  const undo = () => {
    const st = S.current;
    if (screenRef.current !== 'app' || !st.hist.length || finishedRef.current) return false;
    const h = JSON.parse(st.hist.pop() as string);
    st.sub = h.sub;
    st.angleOK = h.angleOK;
    st.hypOK = h.hypOK;
    st.op = h.op;
    st.typed = h.typed;
    st.probe = h.probe;
    st.pred = h.pred;
    st.qi = h.qi;
    st.solved = h.solved;
    st.fb = null;
    st.work = null;
    st.chain = false;
    Snd.cue('undo');
    render();
    return true;
  };

  // ---------- the answer check ----------
  const checkAns = () => {
    const st = S.current;
    const ci = curOf(st) as number;
    const c = CASES[ci];
    const p = parseAns(st.typed);
    if (!p.num) {
      Snd.cue('bad');
      say('warn', p.bad ? 'm_unread' : 'm_typeLen');
      return false;
    }
    if (!p.unit) {
      Snd.cue('bad');
      say('warn', 'm_needUnit');
      return false;
    }
    if (p.unit !== 'cm') {
      Snd.cue('bad');
      say('warn', 'm_wrongUnit');
      return false;
    }
    st.ansTries++;
    const ok = p.exact ? Math.abs(p.sq - c.ans2) < 1e-6 : Math.abs(p.val - Math.sqrt(c.ans2)) <= 0.1;
    if (ok) {
      pushH();
      Snd.cue('good');
      st.sub = 'done';
      st.att = 0;
      st.work = null;
      st.chain = true;
      st.done.push(ci);
      say('good', 'm_ok');
      ev('answered', { case: ci, correct: true });
      render();
      return true;
    }
    st.att++;
    st.wrongTotal++;
    Snd.cue('bad');
    if (st.att >= 2) {
      st.work = { pre: c.eq, key: c.calcKey };
      say('warn', 'm_work');
    } else say('warn', [...(p.exact || p.val > 0 ? ['m_nq'] : []), st.op ? 'm_chkOp' : 'm_chkHyp']);
    render();
    return false;
  };

  // ---------- interactions ----------
  const tapBoard = (p: Pt) => {
    if (screenRef.current !== 'app') return;
    const st = S.current;
    const c = curOf(st);
    if (typeof c === 'number') {
      const pts = figCase(st, bsRef.current).pts;
      if (st.sub === 'angle') {
        let best = -1;
        let bd = 1e9;
        pts.forEach((q, i) => {
          const d = Math.hypot(q.x - p.x, q.y - p.y);
          if (d < bd) {
            bd = d;
            best = i;
          }
        });
        if (bd > 34) {
          Snd.cue('click');
          say('info', 'm_tapCorner');
          return;
        }
        if (best === 0) {
          pushH();
          st.angleOK = true;
          st.sub = 'hyp';
          Snd.cue('good');
          say('good', 'm_yesAngle');
        } else {
          st.angWrong++;
          Snd.cue('bad');
          say('warn', 'm_notAngle');
        }
        render();
        return;
      }
      if (st.sub === 'hyp') {
        const sides = [[0, 1, 'A'], [0, 2, 'B'], [1, 2, 'H']];
        let bsd1 = -1;
        let bsd = 1e9;
        sides.forEach((s, i) => {
          const d = segD(p, pts[s[0] as number], pts[s[1] as number]);
          if (d < bsd) {
            bsd = d;
            bsd1 = i;
          }
        });
        if (bsd > 24) {
          Snd.cue('click');
          say('info', 'm_tapSide');
          return;
        }
        if (bsd1 === 2) {
          pushH();
          st.hypOK = true;
          st.sub = 'op';
          Snd.cue('good');
          say('good', 'm_yesHyp');
        } else {
          st.hypWrong++;
          Snd.cue('bad');
          say('warn', 'm_notHyp');
        }
        render();
        return;
      }
      return;
    }
    if (c === 'nonright') {
      let b2 = -1;
      let d2 = 1e9;
      figNr(st, bsRef.current).pts.forEach((q, i) => {
        const d = Math.hypot(q.x - p.x, q.y - p.y);
        if (d < d2) {
          d2 = d;
          b2 = i;
        }
      });
      if (d2 < 34) {
        st.probe = b2;
        Snd.cue('tap');
        render();
      }
    }
  };
  const chooseOp = (v: string) => {
    const st = S.current;
    if (screenRef.current !== 'app' || !isCaseOf(st) || st.sub !== 'op') return false;
    const right = CASES[curOf(st) as number].miss === 'H' ? 'Add' : 'Subtract';
    if (v === right) {
      pushH();
      st.op = v;
      st.sub = 'ans';
      Snd.cue('good');
      say('good', v === 'Add' ? 'm_yesAdd' : 'm_yesSub');
      render();
      return true;
    }
    st.opWrong++;
    Snd.cue('bad');
    say('warn', 'h2');
    return false;
  };
  const answerQ = (i: number) => {
    const st = S.current;
    const Qx = qOf(st);
    if (!Qx || screenRef.current !== 'app') return false;
    if (i === Qx.a) {
      Snd.cue('good');
      st.solved[curOf(st) + '_' + st.qi] = TX[Qx.p].en + ' ' + TX[Qx.o[i]].en;
      st.qi++;
      st.wrongOpts = {};
      st.work = Qx.work ? { key: Qx.work } : null;
      st.fb = { kind: 'good', keys: ['m_correct'] };
      if (qsFor(st).length <= st.qi) Snd.cue('stage');
      render();
      return true;
    }
    st.wrongTotal++;
    st.wrongOpts[i] = 1;
    Snd.cue('bad');
    st.work = null;
    say('warn', curOf(st) === 'nonright' && st.qi === 0 ? 'm_nrWrong0' : 'm_dragWrong');
    render();
    return false;
  };
  const hintFn = () => {
    const st = S.current;
    if (screenRef.current !== 'app' || curOf(st) === 'final') return false;
    const c = curOf(st);
    let i: number;
    if (isCaseOf(st) && (c as number) >= DIRECT) {
      const H3 = ['h_long', HINT_KEYS[2], HINT_KEYS[3]];
      st.fb = { kind: 'hint', keys: [H3[Math.min(st.hintN++, 2)]] };
      Snd.cue('hint');
      st.hCount++;
      bump();
      return true;
    }
    if (isCaseOf(st)) i = st.sub === 'angle' ? 0 : st.sub === 'hyp' ? 1 : st.sub === 'op' ? 2 : 3;
    else if (c === 'nonright') i = 0;
    else {
      st.hint2 = 1;
      i = -1;
    }
    Snd.cue('hint');
    st.hCount++;
    st.fb = { kind: 'hint', keys: [i < 0 ? 'h_cmp' : HINT_KEYS[i]] };
    bump();
    return true;
  };
  const next = () => {
    const st0 = S.current;
    if (screenRef.current !== 'app' || !canNextOf(st0)) return false;
    Snd.cue('click');
    st0.si++;
    const keep: any = { done: st0.done, hCount: st0.hCount, wrongTotal: st0.wrongTotal, ansTries: st0.ansTries, opWrong: st0.opWrong, angWrong: st0.angWrong, hypWrong: st0.hypWrong, solved: st0.solved };
    const n: any = fresh();
    Object.keys(keep).forEach((k) => {
      n[k] = keep[k];
    });
    n.si = st0.si;
    n.seen = {};
    S.current = n as St;
    if (isCaseOf(n) && (curOf(n) as number) >= DIRECT) {
      n.sub = 'ans';
      n.angleOK = true;
    }
    ev('stage_changed', { step: curOf(n) });
    render();
    return true;
  };
  const check = () => {
    const st = S.current;
    if (screenRef.current !== 'app') return false;
    if (isCaseOf(st)) {
      if (st.sub === 'ans') return checkAns();
      Snd.cue('click');
      say('info', st.sub === 'angle' ? 'c_angle' : st.sub === 'hyp' ? 'c_hyp' : st.sub === 'op' ? 'c_op' : 'c_done');
      return true;
    }
    const Qx = qOf(st);
    Snd.cue('click');
    if (curOf(st) === 'explore' && !Qx) {
      say('info', 'c_explore');
      return true;
    }
    if (Qx) say('info', 'c_choose');
    else say('info', 'c_all');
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
    setCeleb(false);
    Snd.cue('reset');
    S.current = fresh();
    finishedRef.current = false;
    screenRef.current = 'start';
    render();
    return true;
  };
  const openCeleb = () => {
    const st = S.current;
    if (screenRef.current !== 'app' || curOf(st) !== 'final' || finishedRef.current) return false;
    setCeleb(true);
    Snd.cue('finish');
    ev('celebration_opened', {});
    clearTimeout(focusTimer.current);
    focusTimer.current = setTimeout(() => {
      if (finRef.current) finRef.current.focus();
    }, 50);
    return true;
  };
  const finish = () => {
    const st = S.current;
    if (screenRef.current !== 'app' || curOf(st) !== 'final' || finishedRef.current) return false;
    finishedRef.current = true;
    Snd.cue('good');
    setCeleb(false);
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: { triangles: st.done.length, answerAttempts: st.ansTries, wrongAnswers: st.wrongTotal, wrongCorner: st.angWrong, wrongSide: st.hypWrong, wrongOperation: st.opWrong, hintsUsed: st.hCount },
      learned: [
        'Find the right angle first: the hypotenuse is the side facing it and it is the longest side.',
        'If the hypotenuse is missing, add the squares of the other two sides; if a shorter side is missing, subtract. Give the answer with its unit.',
      ],
    });
    render();
    return true;
  };

  // ---------- the answer keypad: builds st.typed, the same string a physical keyboard would ----------
  const ansKey = (k: string) => {
    const st = S.current;
    if (screenRef.current !== 'app' || !isCaseOf(st) || st.sub !== 'ans') return false;
    let tv = st.typed;
    const hasUnit = /cm\s*$/i.test(tv);
    if (tv.length >= 14) {
      Snd.cue('bad');
      return false;
    }
    if (k === 'cm') {
      if (hasUnit) {
        Snd.cue('click');
        return false;
      }
      tv = tv.replace(/\s+$/, '') + ' cm';
    } else if (hasUnit) {
      Snd.cue('click');
      return false;
    } else if (k === '√') {
      if (tv.indexOf('√') >= 0) {
        Snd.cue('click');
        return false;
      }
      tv += '√';
    } else if (k === '.') {
      if (/\.\d*$/.test(tv)) {
        Snd.cue('click');
        return false;
      }
      tv += '.';
    } else tv += k;
    st.typed = tv;
    Snd.cue('tap');
    bump();
    return true;
  };
  const ansBksp = () => {
    const st = S.current;
    if (screenRef.current !== 'app' || !isCaseOf(st) || st.sub !== 'ans') return false;
    st.typed = /cm\s*$/i.test(st.typed) ? st.typed.replace(/\s*cm\s*$/i, '') : st.typed.slice(0, -1);
    Snd.cue('click');
    bump();
    return true;
  };

  // ---------- the board: pointer input ----------
  const toSvg = (e: any): Pt | null => {
    const b = boardRef.current;
    if (!b) return null;
    const pt = b.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const m = b.getScreenCTM();
    if (!m) return null;
    const r = pt.matrixTransform(m.inverse());
    return { x: r.x, y: r.y };
  };
  const moveApex = (p: Pt) => {
    const st = S.current;
    const EV = figExplore(bsRef.current);
    const x = (p.x - EV.ox) / EV.s - HYP_LEN / 2;
    const y = (EV.oy - p.y) / EV.s;
    let a = Math.atan2(y, x);
    a = Math.max(0.12, Math.min(Math.PI - 0.12, a));
    st.ang = a;
    const Qp = apexPt(a);
    st.seen[Math.round(Math.hypot(Qp.x, Qp.y) * 0.8)] = 1;
    bump();
  };
  const onDown = (e: any) => {
    if (screenRef.current !== 'app') return;
    const p = toSvg(e);
    if (!p) return;
    if (curOf(S.current) === 'explore') {
      S.current.drag = true;
      try {
        e.currentTarget.setPointerCapture(e.pointerId);
      } catch {}
      moveApex(p);
      return;
    }
    tapBoard(p);
  };
  const onMove = (e: any) => {
    if (!S.current.drag) return;
    const p = toSvg(e);
    if (!p) return;
    moveApex(p);
  };
  const onUp = () => {
    S.current.drag = false;
    if (curOf(S.current) === 'explore') {
      Snd.cue('tap');
      render();
    }
  };
  const onCancel = () => {
    S.current.drag = false;
  };

  // ---------- agent control ----------
  const api: Record<string, any> = {
    start,
    next,
    undo,
    hint: hintFn,
    check,
    reset,
    celebrate: openCeleb,
    finish,
    tapCorner: (i: any) => {
      const st = S.current;
      if (!isCaseOf(st) || st.sub !== 'angle' || !lastPts.current) return false;
      tapBoard(figCase(st, bsRef.current).pts[Number(i)]);
      return true;
    },
    tapSide: (k: any) => {
      const st = S.current;
      if (!isCaseOf(st) || st.sub !== 'hyp' || !lastPts.current) return false;
      const s = [[0, 1], [0, 2], [1, 2]][Number(k)];
      if (!s) return false;
      const P = figCase(st, bsRef.current).pts;
      tapBoard({ x: (P[s[0]].x + P[s[1]].x) / 2, y: (P[s[0]].y + P[s[1]].y) / 2 });
      return true;
    },
    chooseOperation: (v: any) => chooseOp(v === 'subtract' || v === 'Subtract' ? 'Subtract' : 'Add'),
    key: (k: any) => ansKey(String(k)),
    answer: (tv: any) => {
      const st = S.current;
      if (!isCaseOf(st) || st.sub !== 'ans') return false;
      st.typed = String(tv);
      return checkAns();
    },
    setLang: (l: any) => setLangState(normLang(l)),
    setParam: (name: string, value: any) => {
      if (name === 'muted') setSound(!value);
      if (name === 'lang') setLangState(normLang(value));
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
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setCeleb(false);
    };
    window.addEventListener('message', onMsg);
    document.addEventListener('keydown', onKey);
    emit({ type: 'ready', toolId: TOOL_ID });
    emit({ type: 'state', state: snapRef.current() });
    return () => {
      window.removeEventListener('message', onMsg);
      document.removeEventListener('keydown', onKey);
    };
  }, []);
  useEffect(() => {
    emit({ type: 'state', state: snapRef.current() });
  }, [lang, celeb]);

  const onRootClick = (e: any) => {
    const el = e.target as Element;
    const b = el && el.closest ? el.closest('[data-action]') : null;
    if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-action');
    if (a === 'primary') {
      if (curOf(S.current) === 'final') openCeleb();
      else next();
    } else if (a === 'reset') reset();
    else if (a === 'hint') hintFn();
    else if (a === 'undo') undo();
    else if (a === 'check') check();
    else if (a === 'key') ansKey(b.getAttribute('data-k') as string);
    else if (a === 'bksp') ansBksp();
    else if (a === 'op') chooseOp(b.getAttribute('data-v') as string);
    else if (a === 'mcq') answerQ(parseInt(b.getAttribute('data-v') as string, 10));
  };
  const toggleSound = () => {
    const n = !sound;
    setSound(n);
    Snd.set(n && !props.muted);
    if (n) Snd.cue('click');
  };

  // ---------- the board scene (the HTML's drawCase / drawNonRight / drawExplore / drawFinal) ----------
  const rightMark = (v: Pt, p1: Pt, p2: Pt, m: number, sw: string, key: string) => {
    const u1 = unitV(v, p1);
    const u2 = unitV(v, p2);
    const a = { x: v.x + u1.x * m, y: v.y + u1.y * m };
    const b = { x: v.x + u2.x * m, y: v.y + u2.y * m };
    const d = { x: a.x + u2.x * m, y: a.y + u2.y * m };
    return <polyline key={key} points={f1(a.x) + ',' + f1(a.y) + ' ' + f1(d.x) + ',' + f1(d.y) + ' ' + f1(b.x) + ',' + f1(b.y)} fill="none" stroke="#1E9E62" strokeWidth={sw} />;
  };
  const sceneEls = (): any[] => {
    const st = S.current;
    const c = curOf(st);
    const els: any[] = [];
    const bd = bs; // the board box + LB this render draws with
    const labels = (labs: Lab[]) => labs.forEach((q, i) => els.push(txt(q.x, q.y, q.s, { c: q.c, px: bd.lb }, 'lb' + i)));
    if (typeof c === 'number') {
      const fit = figCase(st, bd);
      const pts = fit.pts;
      lastPts.current = pts;
      els.push(<polygon key="poly" points={ptsStr(pts)} fill="#FFEBDC" fillOpacity=".7" stroke="#FF7212" strokeWidth="3.5" strokeLinejoin="round" />);
      if (st.hypOK) els.push(<line key="hyp" x1={f1(pts[1].x)} y1={f1(pts[1].y)} x2={f1(pts[2].x)} y2={f1(pts[2].y)} stroke="#B04A00" strokeWidth="7" strokeLinecap="round" />);
      if (st.angleOK) {
        const v = pts[0];
        const m = Math.min(18, Math.hypot(pts[1].x - v.x, pts[1].y - v.y) * 0.3, Math.hypot(pts[2].x - v.x, pts[2].y - v.y) * 0.3);
        els.push(rightMark(v, pts[1], pts[2], m, '3.5', 'ram'));
        els.push(<circle key="rav" cx={f1(v.x)} cy={f1(v.y)} r="8" fill="#1E9E62" stroke="#fff" strokeWidth="2.5" />);
      }
      if (!st.angleOK) pts.forEach((p, i) => els.push(<circle key={'k' + i} cx={f1(p.x)} cy={f1(p.y)} r="7" fill="#fff" stroke="#FF7212" strokeWidth="3" />));
      else {
        els.push(<circle key="k1" cx={f1(pts[1].x)} cy={f1(pts[1].y)} r="5" fill="#FF7212" />);
        els.push(<circle key="k2" cx={f1(pts[2].x)} cy={f1(pts[2].y)} r="5" fill="#FF7212" />);
      }
      labels(fit.labs);
      els.push(txt(24, 18, t('triOf', { n: c + 1, m: CASES.length }), { a: 'start', px: 15 }, 'cap'));
    } else if (c === 'nonright') {
      const fit = figNr(st, bd);
      const P = fit.pts;
      lastPts.current = P;
      els.push(<polygon key="poly" points={ptsStr(P)} fill="#FFEBDC" fillOpacity=".7" stroke="#FF7212" strokeWidth="3.5" strokeLinejoin="round" />);
      const angs = [ang(P, 0), ang(P, 1), ang(P, 2)];
      P.forEach((p, i) => els.push(<circle key={'k' + i} cx={f1(p.x)} cy={f1(p.y)} r={st.probe === i ? 9 : 7} fill={st.probe === i ? '#FF7212' : '#fff'} stroke="#FF7212" strokeWidth="3" />));
      labels(fit.labs);
      if (st.probe >= 0) {
        const s = angs[st.probe].toFixed(1) + '°';
        const tp = tagPos(P, st.probe, s, bd.lb, twf(bd.lb));
        els.push(txt(tp.x, tp.y, s, { px: bd.lb, c: '#B04A00' }, 'ang'));
      }
      els.push(txt(24, 18, t('b_nr'), { a: 'start', px: 15 }, 'cap'));
    } else if (c === 'explore') {
      const Q0 = apexPt(st.ang);
      const fit = figExplore(bd);
      const EV = { s: fit.s, ox: fit.ox, oy: fit.oy };
      lastEv.current = [EV.ox, EV.oy, EV.s].join(',');
      const p = (q: Pt) => ({ x: EV.ox + q.x * EV.s, y: EV.oy - q.y * EV.s });
      const A = p({ x: 0, y: 0 });
      const B = p({ x: HYP_LEN, y: 0 });
      const D = p(Q0);
      const apts: string[] = [];
      for (let k = 0; k <= 40; k++) {
        const q = p(apexPt((Math.PI * k) / 40));
        apts.push(f1(q.x) + ',' + f1(q.y));
      }
      els.push(<polyline key="arc" points={apts.join(' ')} fill="none" stroke="#9EA3C4" strokeWidth="2.5" strokeDasharray="6 6" />);
      els.push(<polygon key="poly" points={ptsStr([A, B, D])} fill="#FFEBDC" fillOpacity=".8" stroke="#FF7212" strokeWidth="3.5" strokeLinejoin="round" />);
      els.push(<line key="base" x1={f1(A.x)} y1={f1(A.y)} x2={f1(B.x)} y2={f1(B.y)} stroke="#B04A00" strokeWidth="7" strokeLinecap="round" />);
      const m = Math.min(16, Math.hypot(A.x - D.x, A.y - D.y) * 0.25);
      els.push(rightMark(D, A, B, m, '3', 'ram'));
      els.push(
        <g key="handle" id="handle">
          <circle cx={f1(D.x)} cy={f1(D.y)} r="13" fill="#FF7212" stroke="#fff" strokeWidth="3" />
          <circle cx={f1(D.x)} cy={f1(D.y)} r="24" fill="transparent" stroke="none" />
        </g>,
      );
      els.push(txt(fit.labs[0].x, fit.labs[0].y, fit.labs[0].s, { px: bd.lb }, 'hl'));
      els.push(txt(24, 18, t('b_ex'), { a: 'start', px: 15 }, 'cap'));
    } else {
      const fit = figFinal(bd);
      const pts = fit.pts;
      lastPts.current = pts;
      els.push(<polygon key="poly" points={ptsStr(pts)} fill="#FFEBDC" fillOpacity=".7" stroke="#FF7212" strokeWidth="3.5" strokeLinejoin="round" />);
      els.push(<line key="hyp" x1={f1(pts[1].x)} y1={f1(pts[1].y)} x2={f1(pts[2].x)} y2={f1(pts[2].y)} stroke="#B04A00" strokeWidth="7" strokeLinecap="round" />);
      els.push(rightMark(pts[0], pts[1], pts[2], 16, '3.5', 'ram'));
      labels(fit.labs);
      els.push(txt(24, 18, t('b_fin'), { a: 'start', px: 15, c: '#3A3DB0' }, 'cap'));
    }
    return els;
  };

  // ---------- the right panel ----------
  const kbtn = (n: any) => (
    <button key={String(n)} type="button" data-action="key" data-k={String(n)} aria-label={String(n)}>
      {n}
    </button>
  );
  const fbText = (fb: NonNullable<Fb>) => fb.keys.map((k) => t(k, fb.vars)).join(' ');
  const panelBody = () => {
    const st = S.current;
    const c = curOf(st);
    const g = grpOf(st);
    const Qx = qOf(st);
    const isCase = isCaseOf(st);
    const k = isCase ? (c as number) : 0;
    const cs = CASES[k];
    let main: any;
    if (isCase) {
      const rows = [
        [t('ch_ra'), t('ch_ra_v')],
        [t('hypo'), t(cs.miss === 'H' ? 'ch_hyp_miss' : 'ch_hyp_len', { L: cs.lab.H })],
        [t('ch_eq'), cs.eq],
        [t('ch_calc'), t(cs.calcKey)],
        [t('ch_ans'), cs.ans],
      ];
      const chain = k >= DIRECT ? rows.slice(2) : rows;
      main = (
        <>
          <div className="kick">{t('kick', { g, name: t(STEP_KEYS[g - 1]) })}</div>
          <h2>{t('ttl_' + st.sub)}</h2>
          <div className="dots" aria-label={t('progress')}>
            {CASES.map((x, i) => (
              <i key={i} className={i < k || (st.sub === 'done' && i === k) ? 'on' : ''}></i>
            ))}
            {t('triOf', { n: k + 1, m: CASES.length })}
          </div>
          {st.sub === 'angle' && <p className="prompt p-opt">{t('p_angle')}</p>}
          {st.sub === 'hyp' && <p className="prompt p-opt">{t('p_hyp')}</p>}
          {st.sub === 'op' && (
            <>
              <p className="prompt">{t('p_op')}</p>
              <div className="opts">
                {['Add', 'Subtract'].map((v) => (
                  <button key={v} type="button" className="opt" data-action="op" data-v={v}>
                    {t(v === 'Add' ? 'add' : 'sub')}
                  </button>
                ))}
              </div>
            </>
          )}
          {st.sub === 'ans' && (
            <>
              <p className="prompt p-opt">{t('p_ans')}</p>
              <div className="entry">
                <input
                  id="valIn"
                  type="text"
                  inputMode="none"
                  autoComplete="off"
                  aria-label={t('inAria')}
                  placeholder={t('inPh')}
                  value={st.typed.replace(/"/g, '')}
                  onChange={(e) => {
                    S.current.typed = e.target.value;
                    bump();
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter') {
                      e.preventDefault();
                      if (isCaseOf(S.current) && S.current.sub === 'ans') checkAns();
                    }
                  }}
                />
                <button className="btn accent" type="button" data-action="check">
                  {t('check')}
                </button>
              </div>
              <div className="keys" role="group" aria-label={t('keysAria')}>
                {[1, 2, 3, 4, 5].map((n) => kbtn(n))}
                <button type="button" data-action="bksp" aria-label={t('del')}>
                  {ICO_DEL}
                </button>
                {[6, 7, 8, 9, 0].map((n) => kbtn(n))}
                {kbtn('.')}
                <button type="button" className="k-sqrt" data-action="key" data-k="√" aria-label={t('sqrtK')}>
                  √
                </button>
                <button type="button" className="k-cm" data-action="key" data-k="cm" aria-label={t('cmK')}>
                  cm
                </button>
              </div>
            </>
          )}
          {st.sub === 'done' && st.chain && (
            <ul className="chain">
              {chain.map((r, i) => (
                <li key={i}>
                  <b>{r[0] + ':'}</b>
                  <span>{r[1]}</span>
                </li>
              ))}
            </ul>
          )}
        </>
      );
    } else if (c === 'nonright') {
      main = (
        <>
          <div className="kick">{t('kick', { g: 4, name: t('st4') })}</div>
          <h2>{t('nr_h2')}</h2>
          <p className="prompt p-opt">{t('nr_p')}</p>
        </>
      );
    } else if (c === 'explore') {
      const Qp = apexPt(st.ang);
      const L1 = Math.hypot(Qp.x, Qp.y);
      const L2 = Math.hypot(HYP_LEN - Qp.x, Qp.y);
      const mx = Math.max(L1, L2, HYP_LEN);
      const seenN = Object.keys(st.seen).length;
      main = (
        <>
          <div className="kick">{t('kick', { g: 5, name: t('st5') })}</div>
          <h2>{t('ex_h2')}</h2>
          <p className="prompt p-opt">{t('ex_p')}</p>
          <div className="read">
            <div className={L1 === mx ? 'long' : undefined}>
              <span>{t('leg1')}</span>
              <b>{Math.round(L1 * 100) / 100}</b>
            </div>
            <div className={L2 === mx ? 'long' : undefined}>
              <span>{t('leg2')}</span>
              <b>{Math.round(L2 * 100) / 100}</b>
            </div>
            <div className="long" style={{ gridColumn: '1/-1' }}>
              <span>{t('hypo')}</span>
              <b>{HYP_LEN}</b>
            </div>
          </div>
          <div className="dots" aria-label={t('posAria')}>
            {[0, 1, 2].map((i) => (
              <i key={i} className={i < seenN ? 'on' : ''}></i>
            ))}
            {t('posTried', { n: Math.min(3, seenN) })}
          </div>
        </>
      );
    } else {
      main = (
        <>
          <div className="kick">{t('done')}</div>
          <h2>{t('method')}</h2>
          <ul className="chain">
            {['mt1', 'mt2', 'mt3', 'mt4'].map((m, i) => (
              <li key={m}>
                <b>{i + 1}</b>
                <span>{t(m)}</span>
              </li>
            ))}
          </ul>
        </>
      );
    }
    return (
      <div className="pin">
        {main}
        {Qx && (
          <>
            <p className="prompt">{t(Qx.p)}</p>
            <div className="opts">
              {Qx.o.map((o, i) => (
                <button key={i} type="button" className={'opt' + (st.wrongOpts[i] ? ' wrong' : '')} data-action="mcq" data-v={String(i)} disabled={!!st.wrongOpts[i]}>
                  {t(o)}
                </button>
              ))}
            </div>
          </>
        )}
        {st.work && (
          <div className="work">
            <b>{t('workLbl')}</b>
            {' '}
            {(st.work.pre ? st.work.pre + '. ' : '') + t(st.work.key)}
          </div>
        )}
        {st.fb && (
          <div className={st.fb.kind === 'hint' ? 'hint' : 'fb ' + st.fb.kind}>
            {st.fb.kind === 'hint' && <b>{t('hintLbl')}</b>}
            {st.fb.kind === 'hint' && ' '}
            {fbText(st.fb)}
          </div>
        )}
      </div>
    );
  };

  // ---------- derived view state ----------
  const st = S.current;
  const screen = screenRef.current;
  const cNow = curOf(st);
  const isFinal = cNow === 'final';
  const finished = finishedRef.current;
  const canN = canNextOf(st);
  const gNow = Math.min(5, grpOf(st));
  const fbSig = st.fb ? st.fb.kind + '/' + st.fb.keys.join(',') + '/' + JSON.stringify(st.fb.vars || {}) : '';
  const sig = [
    lang, screen, String(cNow), st.sub, fbSig, st.work ? (st.work.pre || '') + st.work.key : '', st.chain ? 1 : 0, st.qi,
    Object.keys(st.wrongOpts).join(','), Math.min(3, Object.keys(st.seen).length), finished ? 1 : 0, Math.round(W) + 'x' + Math.round(H),
  ].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');
  const sceneChildren = screen === 'app' ? sceneEls() : [];
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', H <= 310 && W >= 1.4 * H && 'tiny'].filter(Boolean).join(' ');
  const confetti: any[] = [];
  if (celeb) {
    const cols = ['#4A4DC9', '#FF7212', '#1E9E62', '#533086', '#FC9145', '#D63A3A'];
    for (let i = 0; i < 26; i++)
      confetti.push(<motion.i key={i} style={{ left: (i * 37) % 100 + '%', background: cols[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }}></motion.i>);
  }
  const recapRows = [t('c_r1', { n: CASES.length }), t('c_r2'), t('c_r3'), t('c_r4')];

  return (
    <div
      ref={rootRef}
      className={cls}
      onClick={onRootClick}
      style={{
        // the mandatory root-sizing recipe (all four lines) + the units the converted CSS needs
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT, lineHeight: 'normal', // 'normal' = the standalone HTML's default; the host's Tailwind preflight would inherit 1.5
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{CSS}{CSS_TINY}</style>
      <i id="lbProbe" ref={probeRef as any} aria-hidden="true" style={{ position: 'absolute', width: 0, height: 0, visibility: 'hidden', fontSize: 'var(--lb)' }}></i>
      <div className={'app' + (screen === 'start' ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('name')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {screen === 'app' &&
                STEP_KEYS.map((n, i) => {
                  const d = i + 1 < gNow || isFinal;
                  return (
                    <li key={n} className={i + 1 === gNow && !isFinal ? 'cur' : d ? 'done' : ''}>
                      <b>{d ? '\u2713' : i + 1}</b>
                      <span>{t(n)}</span>
                    </li>
                  );
                })}
            </ol>
            <button className="ibtn" id="sndBtn" type="button" aria-label={t(soundOn ? 'soundOn' : 'soundOff')} aria-pressed={String(soundOn)} title={t(soundOn ? 'soundOn' : 'soundOff')} onClick={toggleSound}>
              {soundOn ? SPK_ON : SPK_OFF}
            </button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('start')} hidden={screen !== 'start'}>
          <div className="scard">
            <h1 className="s-title">{t('name')}</h1>
            <div className="s-art">
              <svg ref={coverRef} viewBox={cv.vb} role="img" aria-label={t('startArt')}>
                <g transform={cv.tr}>
                  <g id="cvT" transform="rotate(-24)">
                    <polygon id="cvP" points={cv.pts} fill="#FFEBDC" stroke="#FF7212" strokeWidth={cv.sw} strokeLinejoin="round" />
                    <path id="cvR" d={cv.rd} fill="none" stroke="#FF7212" strokeWidth={cv.rsw} />
                    <g id="cvLab" ref={cvLabRef} fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" fontSize={cv.fs} fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central">
                      <text id="cvB" x={cv.bx} y={cv.by}>12 cm</text>
                      <text id="cvA" x={cv.ax} y={cv.ay}>5 cm</text>
                    </g>
                  </g>
                  <g id="cvQ" transform={cv.q}>
                    <circle r="26" fill="#fff" stroke="#E1E3F1" strokeWidth="3" />
                    <text fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" fontSize="30" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central">?</text>
                  </g>
                </g>
              </svg>
            </div>
            <p className="s-tag">{t('sTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={() => start()}>
              {t('start')}
            </button>
          </div>
        </section>

        <main id="main" hidden={screen !== 'app'}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef as any}>
            {screen === 'app' && panelBody()}
          </aside>
          <div className="stage">
            <svg
              id="board"
              ref={boardRef}
              viewBox={'0 0 ' + bs.w + ' ' + bs.h}
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={t('board')}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
            >
              <g id="scene" ref={sceneRef} data-pts={JSON.stringify(lastPts.current || [])} data-ev={lastEv.current}>
                {sceneChildren}
              </g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={screen !== 'app'}>
          <button className={'btn primary' + ((isFinal ? !finished : canN) ? ' nudge' : '')} data-action="primary" id="primaryBtn" type="button" aria-disabled={isFinal ? (finished ? 'true' : 'false') : canN ? 'false' : 'true'}>
            <span className="tx" id="primaryTx">{isFinal ? t(finished ? 'finishedL' : 'finish') : t('next')}</span>
          </button>
          <button className="btn" data-action="undo" id="undoBtn" type="button" aria-label={t('undo')} aria-disabled={st.hist.length && !finished ? 'false' : 'true'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M5 3 2 6l3 3" />
              <path d="M2 6h7.5a4 4 0 0 1 0 8H7" />
            </svg>
            <span className="tx">{t('undo')}</span>
          </button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" aria-label={t('hint')} aria-disabled={isFinal ? 'true' : 'false'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" />
              <path d="M6 14.5h4" />
            </svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className="btn check" data-action="check" id="checkBtn" type="button" aria-label={t('check')} aria-disabled={isFinal ? 'true' : 'false'}>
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

      <div className="celeb" id="celeb" hidden={!celeb} role="dialog" aria-modal="true" aria-labelledby="cTitle" style={{ position: 'absolute', willChange: 'transform' }}>
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">{confetti}</div>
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
            {celeb &&
              recapRows.map((r, i) => (
                <li key={i}>
                  <b>{'\u2713'}</b>
                  {r}
                </li>
              ))}
          </ul>
          <p className="tag">{t('c_tag')}</p>
          <button className="btn primary" id="celebFinish" type="button" ref={finRef} onClick={() => finish()}>
            {t('finish')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
