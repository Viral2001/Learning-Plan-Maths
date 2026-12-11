import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Hand-built port of ops/share/halving_a_square_v1.html (the reviewed design): SAME markup (class names, ids), SAME CSS
// (converted), SAME logic. Class 8, The Baudhayana-Pythagoras Theorem (cbse_eng_maths8_ch9_V3), concept 'Halving a square'.
// The student marks the four midpoints, folds the corners to the centre, names PQRS, measures its sides and angles, joins
// the diagonals, matches the congruent triangles, compares the areas, and presses Finish on the celebration card (the ONE
// terminal `finished` event). 9 working steps are shown as 5 header steps.

const TOOL_ID = 'M1.S2.T2.C5.2D1';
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
:where(.tp) main{display:grid;grid-template-columns:minmax(0,1fr) minmax(250px,32%);min-height:0}
:where(.tp) .panel{padding:16px 18px;display:flex;flex-direction:column;gap:12px;overflow-x:hidden;overflow-y:auto;border-left:1px solid var(--line);background:var(--surface);order:2}
:where(.tp) .stage{order:1}
:where(.tp) .stage{position:relative;min-height:0;min-width:0;background:var(--bg)}
:where(.tp) #board{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none;font-size:18px}
:where(.tp) #board.c-tap{cursor:crosshair}
:where(.tp) #board.c-grab{cursor:grab}
:where(.tp) #board.c-point{cursor:pointer}
:where(.tp) #scene *{vector-effect:non-scaling-stroke}
:where(.tp) .kick{font-size:12px;color:var(--muted);font-weight:500}
:where(.tp) .panel h2{margin:0;font-size:clamp(16px,calc(1.6*var(--vw)),21px);line-height:1.3;font-weight:600}
:where(.tp) .prompt{margin:0;font-size:14px;line-height:1.5}
:where(.tp) .count{font-size:13px;color:var(--muted)}
:where(.tp) .count b{color:var(--ink)}
:where(.tp) .q{margin:2px 0 0;font-weight:600;font-size:14.5px;line-height:1.4}
:where(.tp) .opts{display:grid;gap:6px}
:where(.tp) .opt{text-align:left;padding:7px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-size:14px;font-weight:600;color:var(--ink);cursor:pointer}
:where(.tp) .opt:hover:not(:disabled){border-color:var(--primary)}
:where(.tp) .opt.wrong{border-color:#F2B79B;background:var(--warn-soft);color:var(--warn)}
:where(.tp) .opt.right{border-color:var(--good);background:var(--good-soft);color:var(--good)}
:where(.tp) .opt:disabled{cursor:default}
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
:where(.tp) .row{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
:where(.tp) .toggle{display:flex;align-items:center;gap:10px;background:none;border:0;padding:4px 0;font-size:14px;color:var(--ink);cursor:pointer}
:where(.tp) .sw{width:38px;height:22px;border-radius:11px;background:var(--line);position:relative;flex:none}
:where(.tp) .sw::after{content:"";position:absolute;top:3px;left:3px;width:16px;height:16px;border-radius:50%;background:#fff;transition:transform .2s}
:where(.tp) .toggle[aria-pressed="true"] .sw{background:var(--primary)}
:where(.tp) .toggle[aria-pressed="true"] .sw::after{transform:translateX(16px)}
:where(.tp) .pairs{display:flex;flex-wrap:wrap;gap:4px 18px}   /* TSX only: was a fixed 2-column grid that broke the label at the congruent sign on a narrow panel */
:where(.tp) .pair{display:flex;align-items:center;gap:10px;font-size:14px;font-weight:500;white-space:nowrap}
:where(.tp) .chip{width:14px;height:14px;border-radius:4px;flex:none}
:where(.tp) .detail{border:2px solid var(--line);border-radius:12px;padding:10px 12px;display:grid;gap:5px;font-size:13.5px}
:where(.tp) .detail .ln{display:flex;align-items:center;gap:8px}
:where(.tp) .detail .bar{width:18px;height:4px;border-radius:2px;flex:none}
:where(.tp) .detail .res{font-weight:600;color:var(--primary-ink);margin-top:2px}
:where(.tp.short.land) .detail{grid-template-columns:1fr 1fr;gap:3px 12px;padding:7px 10px}
:where(.tp.short.land) .detail .res{grid-column:1/-1}
:where(.tp) .areas{display:grid;gap:12px}
:where(.tp) .arow{display:grid;gap:6px}
:where(.tp) .arow .nm{font-size:13.5px;font-weight:600;display:flex;justify-content:space-between;gap:10px}
:where(.tp) .arow .nm span{font-weight:500;color:var(--muted)}
:where(.tp) .cells{display:grid;grid-template-columns:repeat(8,1fr);gap:4px}
:where(.tp) .cell{height:20px;border-radius:5px;border:2px solid var(--line);background:#fff;transition:background .2s,border-color .2s}
:where(.tp) .cell.on-i{background:var(--primary);border-color:var(--primary)}
:where(.tp) .cell.on-c{background:#FFB27A;border-color:#FFB27A}
:where(.tp) .cell.ghost{visibility:hidden}
:where(.tp) .result{border-radius:14px;padding:12px 14px;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff;display:grid;gap:6px}
:where(.tp) .result .calc{font-size:clamp(20px,calc(2*var(--vw)),26px);font-weight:700;text-align:center;padding:2px 0}
:where(.tp) .result .final{margin:0;font-size:14px;line-height:1.45}
:where(.tp) footer{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;padding:8px 12px;background:var(--surface);border-top:1px solid var(--line)}
:where(.tp) footer svg{width:16px;height:16px;flex:none}
:where(.tp.portrait) main{grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto}
:where(.tp.portrait) .stage{order:1}
:where(.tp.portrait) .panel{order:2;border-left:0;border-top:1px solid var(--line);max-height:calc(48*var(--vh));padding:10px 14px;gap:8px}
:where(.tp.portrait) .opt{padding:6px 10px}
:where(.tp.portrait) .fb,:where(.tp.portrait) .hint{padding:6px 10px}
:where(.tp.portrait) .steps li span{display:none}
:where(.tp.portrait) .steps li{padding:2px}
:where(.tp.portrait) .ttl{font-size:15px}
:where(.tp.portrait) footer{gap:6px;padding:8px}
:where(.tp.portrait) .btn{padding:8px 10px;font-size:13px}
:where(.tp.portrait) .btn .tx{display:none}
:where(.tp.portrait) .btn.primary .tx{display:inline}
:where(.tp.short.land) main{grid-template-columns:calc(calc(100*var(--vh)) - 102px) minmax(0,1fr)}
:where(.tp.short.land) .opts{grid-template-columns:1fr 1fr}
:where(.tp.short) header{padding:5px 12px}
:where(.tp.short) .steps li span{display:none}
:where(.tp.short) .steps li{padding:2px}
:where(.tp.short) .panel{padding:6px 12px;gap:4px}
:where(.tp.short) .panel h2{font-size:15px}
:where(.tp.short) .prompt,:where(.tp.short) .fb,:where(.tp.short) .hint{font-size:12.5px}
:where(.tp.short) .opt{padding:5px 10px;font-size:13px}
:where(.tp.short) .fb,:where(.tp.short) .hint{padding:6px 10px}
:where(.tp.short) footer{padding:5px 10px;flex-wrap:nowrap}
:where(.tp.short) .btn{padding:6px 10px;font-size:13px}
:where(.tp.short) .btn .tx{display:none}
:where(.tp.short) .btn.primary .tx{display:inline}
:where(.tp.short) .result{padding:9px 11px;gap:3px}
:where(.tp.short) .result .final{font-size:12px}
:where(.tp.short) .result .calc{font-size:19px}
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
:where(.tp.roomy) #board{font-size:max(20px,calc(var(--pf)*1.3))}
:where(.tp) .pin{display:flex;flex-direction:column;gap:inherit;min-width:0}
:where(.tp.roomy) .steps{gap:calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li{font-size:max(14px,calc(var(--pf)*.9));gap:calc(var(--pf)*.4);padding:calc(var(--pf)*.25) calc(var(--pf)*.7) calc(var(--pf)*.25) calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li b{width:max(24px,calc(var(--pf)*1.5));height:max(24px,calc(var(--pf)*1.5));font-size:max(13px,calc(var(--pf)*.8))}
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
  return { ref, W: Math.max(200, box.w), H: Math.max(160, box.h) };
}

// ---- the right panel auto-fit (the HTML's fitPanel). `sig` changes whenever the panel CONTENT changes (or the box resizes).
// NB: the stylesheet constant is called CSS, so the feature test goes through window.CSS (a bare `CSS.supports` would read the string).
function useFitPanel(sig: string, roomy: boolean, listSel: string) {
  const panelRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const p = panelRef.current;
    const w = p && (p.firstElementChild as HTMLElement | null);
    if (!p || !w) return;
    const lg = listSel ? (w.querySelector(listSel) as HTMLElement | null) : null;
    const zs = (z: number) => ((w.style as any).zoom = String(z));
    if (lg) lg.style.maxHeight = '';
    p.style.paddingBottom = '';
    zs(1);
    const wc: any = (window as any).CSS;
    const zoomOK = !!(wc && wc.supports && wc.supports('zoom', '1.5'));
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

// ---------- geometry (1 cm = 50 units, paper = 8 cm) ----------
type P = { x: number; y: number };
const PT: Record<string, P> = {
  A: { x: 100, y: 100 },
  B: { x: 500, y: 100 },
  C: { x: 500, y: 500 },
  D: { x: 100, y: 500 },
  O: { x: 300, y: 300 },
  P: { x: 300, y: 100 },
  Q: { x: 500, y: 300 },
  R: { x: 300, y: 500 },
  S: { x: 100, y: 300 },
};
const CORNERS = ['A', 'B', 'C', 'D'];
const MIDS = ['P', 'Q', 'R', 'S'];
const PREV: Record<string, string> = { A: 'D', B: 'A', C: 'B', D: 'C' };
const NEXTC: Record<string, string> = { A: 'B', B: 'C', C: 'D', D: 'A' };
const CM: Record<string, string[]> = { A: ['S', 'P'], B: ['P', 'Q'], C: ['Q', 'R'], D: ['R', 'S'] };
const CREASE: Record<string, string> = { A: 'SP', B: 'PQ', C: 'QR', D: 'RS' };
const NB: Record<string, string[]> = { P: ['S', 'Q'], Q: ['P', 'R'], R: ['Q', 'S'], S: ['R', 'P'] };
const MC: Record<string, string[][]> = {
  P: [['A', 'S'], ['B', 'Q']],
  Q: [['B', 'P'], ['C', 'R']],
  R: [['C', 'Q'], ['D', 'S']],
  S: [['D', 'R'], ['A', 'P']],
};
const LBL_OFF: Record<string, number[]> = { A: [-1, -1], B: [1, -1], C: [1, 1], D: [-1, 1], P: [0, -1], Q: [1, 0], R: [0, 1], S: [-1, 0] }; // the direction each point letter stands in from its point
const PAIR_FILL: Record<string, string> = { A: '#CFD0F6', B: '#FFD6B8', C: '#C3E8DB', D: '#F6CFE0' };
const PAIR_EDGE: Record<string, string> = { A: '#6E71D8', B: '#F08A45', C: '#3FA487', D: '#D2659A' };
const SIDES = [
  { m: 'P', a: 'A', b: 'B' },
  { m: 'Q', a: 'B', b: 'C' },
  { m: 'R', a: 'C', b: 'D' },
  { m: 'S', a: 'D', b: 'A' },
];

const dist = (a: P, b: P) => Math.hypot(a.x - b.x, a.y - b.y);
const unit = (a: P, b: P): P => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  const l = Math.hypot(dx, dy) || 1;
  return { x: dx / l, y: dy / l };
};
const lerp = (a: P, b: P, t: number): P => ({ x: a.x + (b.x - a.x) * t, y: a.y + (b.y - a.y) * t });
const vadd = (a: P, v: P, k: number): P => ({ x: a.x + v.x * k, y: a.y + v.y * k });
const segDist = (p: P, a: P, b: P) => {
  const dx = b.x - a.x;
  const dy = b.y - a.y;
  let t = ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy);
  t = Math.max(0, Math.min(1, t));
  return { d: Math.hypot(p.x - (a.x + dx * t), p.y - (a.y + dy * t)), t };
};
const inTri = (p: P, a: P, b: P, c: P) => {
  const s = (p1: P, p2: P, p3: P) => (p1.x - p3.x) * (p2.y - p3.y) - (p2.x - p3.x) * (p1.y - p3.y);
  const d1 = s(p, a, b);
  const d2 = s(p, b, c);
  const d3 = s(p, c, a);
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
};
const foldGeom = (c: string, u: number) => {
  const p = PT[c];
  const dp = unit(p, PT[PREV[c]]);
  const dn = unit(p, PT[NEXTC[c]]);
  const L = 200 * u;
  return { Ep: vadd(p, dp, L), En: vadd(p, dn, L), X: lerp(p, PT.O, u) };
};
const f1 = (n: number) => (Math.round(n * 10) / 10).toString();
const pts = (arr: P[]) => arr.map((p) => f1(p.x) + ',' + f1(p.y)).join(' ');
const cornerTri = (c: string): P[] => [PT[c], PT[CM[c][0]], PT[CM[c][1]]];
const innerTri = (c: string): P[] => [PT.O, PT[CM[c][0]], PT[CM[c][1]]];
const triName = (c: string) => '△' + c + CM[c][0] + CM[c][1];
const innerName = (c: string) => '△O' + CM[c][1] + CM[c][0];
const count = (o: any) => {
  let n = 0;
  for (const k in o) if (o[k]) n++;
  return n;
};
const ease = (t: number) => (t < 0.5 ? 2 * t * t : 1 - Math.pow(-2 * t + 2, 2) / 2);

// ---------- SVG drawing helpers (the HTML's string builders, as elements; push order = paint order) ----------
const ln = (a: P, b: P, stroke: string, w: number, extra?: any) => (
  <line x1={f1(a.x)} y1={f1(a.y)} x2={f1(b.x)} y2={f1(b.y)} stroke={stroke} strokeWidth={w} strokeLinecap="round" {...extra} />
);
const tri = (a: P, b: P, c: P, fill: string, stroke?: string, extra?: any) => <polygon points={pts([a, b, c])} fill={fill} stroke={stroke || 'none'} strokeLinejoin="round" {...extra} />;
// every label in the figure has the SAME size LB (real px, bold): LBU = LB in viewBox units. It is set in ONE place (updateK, from the board's CSS font-size).
type LG = { K: number; SO: number; LB: number; LBU: number; LF: number; GAP: number; font: string }; // LF: factor that makes the point letters (A-D, P-S, O) clamp(0.06 x S, max(LB, 19.2), 44)px, S = the paper square's pixel side (TSX only: the HTML has max(LB, 19.2))
const txt = (p: P, s: string, cls: string, fill: string | undefined, g: LG, f?: number) => {
  const size = (g.LBU * (f || 1)).toFixed(2);
  const halo = cls.indexOf('halo') >= 0 || cls === 'meas';
  const style: any = { fontFamily: 'inherit', fontWeight: 700, textAnchor: 'middle', dominantBaseline: 'central' };
  if (halo) Object.assign(style, { paintOrder: 'stroke', stroke: '#fff', strokeWidth: '4px', strokeLinejoin: 'round' });
  const col = fill || (cls.indexOf('v') >= 0 && cls !== 'meas' ? '#3A3DB0' : cls === 'lbl muted' ? '#8A8EAD' : '#1E2040');
  return (
    <text x={f1(p.x)} y={f1(p.y)} fontSize={size} fill={col} style={style}>
      {s}
    </text>
  );
};
// label placement: a label is a box of its own measured size; it is pushed out along a direction until its nearest edge is GAP (4px)
// past whatever it stands beside, so a bigger label moves away instead of touching.
let _mc: any = null;
const labelKit = (g: LG) => {
  const halfW = (s: string, f?: number) => {
    if (!_mc) _mc = document.createElement('canvas').getContext('2d');
    _mc.font = '700 ' + g.LB * (f || 1) + 'px ' + g.font;
    return (_mc.measureText(s).width / 2) * g.K; // half the label's width, units
  };
  const halfH = (f?: number) => 0.4 * g.LBU * (f || 1);
  const reach = (n: P, s: string, f?: number) => Math.abs(n.x) * halfW(s, f) + Math.abs(n.y) * halfH(f); // how far the box reaches along direction n
  const placeAt = (p: P, n: P, clear: number, s: string, f?: number) => vadd(p, n, clear + reach(n, s, f) + g.GAP); // centre of a label standing `clear` units from p along n
  const lblAt = (k: string) => {
    const o = LBL_OFF[k];
    return placeAt(PT[k], unit({ x: 0, y: 0 }, { x: o[0], y: o[1] }), 15 * g.SO, k, g.LF); // point letters: beyond the fold ring (15*SO)
  };
  // label in the wedge between rays u1,u2 from v: out along the bisector until it clears the arc/mark (rIn) and both rays
  const wedge = (v: P, u1: P, u2: P, rIn: number, s: string, f?: number) => {
    const b = unit({ x: 0, y: 0 }, { x: u1.x + u2.x, y: u1.y + u2.y });
    let r = rIn + reach(b, s, f) + g.GAP;
    [u1, u2].forEach((u) => {
      let q = { x: -u.y, y: u.x };
      if (q.x * b.x + q.y * b.y < 0) q = { x: u.y, y: -u.x };
      r = Math.max(r, (2 * g.K + reach(q, s, f) + g.GAP) / Math.abs(u.x * b.y - u.y * b.x));
    });
    return vadd(v, b, r);
  };
  // '5.66 cm' beside its crease. Outside PQRS, in the corner triangle, when the box fits there with GAP to both legs and the crease;
  // otherwise (a short phone board) inside PQRS, flat, nudged along its crease so it clears the 90° tag on the horizontal axis and the next side's label.
  const sideLbl = (c: string, L: string) => {
    const a = PT[CM[c][0]];
    const b = PT[CM[c][1]];
    const m = lerp(a, b, 0.5);
    const nc = unit(m, PT[c]);
    const dmin = 2.5 * g.K + reach(nc, L) + g.GAP;
    if (dmin <= Math.SQRT2 * (100 - halfW(L) - g.GAP)) return vadd(m, nc, Math.max(0.34 * dist(m, PT[c]), dmin));
    const ni = { x: -nc.x, y: -nc.y };
    const c0 = vadd(m, ni, dmin);
    const uu = unit(a, b);
    if (200 - Math.SQRT2 * dmin >= 2 * halfW(L) + g.GAP) return c0;
    // distance from the horizontal axis: a text box is ~1.33 em tall; 1px of box overlap is the limit (B and D sides clear the 90° tag; A and C stand one label-height further out)
    const y1 = 2 * (2 / 3) * g.LBU - g.K;
    const yt = c === 'B' || c === 'D' ? y1 : y1 + 2 * halfH() + g.GAP;
    const sg = c0.y < 300 ? -1 : 1;
    const u = Math.max(0, (300 + sg * yt - c0.y) / uu.y);
    return vadd(c0, uu, u);
  };
  // paper-coloured patch: the ruler line stops behind a label
  const knock = (p: P, w: number, f?: number) => <rect x={f1(p.x - w - 4 * g.K)} y={f1(p.y - halfH(f) - 3 * g.K)} width={f1(2 * w + 8 * g.K)} height={f1(2 * halfH(f) + 6 * g.K)} fill="#F4F5FB" stroke="none" />;
  return { halfW, halfH, reach, placeAt, lblAt, wedge, sideLbl, knock };
};
const rightMark = (v: P, u1: P, u2: P, r: number, stroke: string, SO: number) => {
  r = r * SO;
  const a = vadd(v, u1, r);
  const b = { x: v.x + (u1.x + u2.x) * r, y: v.y + (u1.y + u2.y) * r };
  const c = vadd(v, u2, r);
  return <polyline points={pts([a, b, c])} fill="none" stroke={stroke} strokeWidth="1.8" />;
};
const arc = (v: P, u1: P, u2: P, r: number, stroke: string, SO: number) => {
  r = r * SO;
  const a = vadd(v, u1, r);
  const b = vadd(v, u2, r);
  const cross = u1.x * u2.y - u1.y * u2.x;
  return <path d={'M' + f1(a.x) + ' ' + f1(a.y) + ' A' + f1(r) + ' ' + f1(r) + ' 0 0 ' + (cross > 0 ? 1 : 0) + ' ' + f1(b.x) + ' ' + f1(b.y)} fill="none" stroke={stroke} strokeWidth="1.8" />;
};
const ticks = (a: P, b: P, n: number, stroke: string, SO: number) => {
  const m = lerp(a, b, 0.5);
  const u = unit(a, b);
  const nrm = { x: -u.y, y: u.x };
  const out: any[] = [];
  for (let i = 0; i < n; i++) {
    const o = (i - (n - 1) / 2) * 6 * SO;
    const c = vadd(m, u, o);
    out.push(ln(vadd(c, nrm, -7 * SO), vadd(c, nrm, 7 * SO), stroke, 2));
  }
  return out;
};

// ---------- content: 9 working steps grouped into 5 shown steps (ids, keys and answers stay canonical English) ----------
const GROUP: Record<number, number> = { 1: 1, 2: 2, 3: 3, 4: 3, 5: 4, 6: 4, 7: 5, 8: 5, 9: 5 };
const MCQ: Record<string, { opts: string[]; a: string; wrong: string[] }> = {
  shape: { opts: ['Rectangle', 'Square', 'Triangle', 'Other'], a: 'Square', wrong: ['Rectangle', 'Triangle', 'Other'] },
  sides: { opts: ['All four are equal', 'Only opposite sides are equal', 'No two sides are equal'], a: 'All four are equal', wrong: ['Only opposite sides are equal', 'No two sides are equal'] },
  angles: { opts: ['All four are 90°', 'Two are acute and two are obtuse', 'They are all 45°'], a: 'All four are 90°', wrong: ['Two are acute and two are obtuse', 'They are all 45°'] },
  diag: { opts: ['45°', '60°', '90°'], a: '90°', wrong: ['45°', '60°'] },
  area: { opts: ['Same area', 'Half the area', 'Twice the area', 'One-fourth the area'], a: 'Half the area', wrong: ['Same area', 'Twice the area', 'One-fourth the area'] },
};
const HCOUNT: Record<string, number> = { '1': 3, '2': 3, '3': 2, '4s': 2, '4a': 2, '5': 3, '6': 3, '7': 3, '8': 1, '9': 1 };
const LEARNED = [
  'Folding the four corners of a square to its centre gives a square, PQRS, with half the area.',
  'Eight equal triangles make the original square and four of them make PQRS: 4 out of 8 is half.',
];

type St = Record<string, any>;
const fresh = (): St => ({
  step: 1,
  mids: { P: false, Q: false, R: false, S: false },
  miss: null,
  fold: { A: 0, B: 0, C: 0, D: 0 },
  creased: { A: false, B: false, C: false, D: false },
  unfolded: false,
  drag: null,
  pending: null,
  ok: {},
  wrong: {},
  sides: {},
  angles: {},
  diags: { PR: 0, QS: 0 },
  pairs: {},
  sel: null,
  lastPair: null,
  showEqual: false,
  areaFolded: false,
  fill: 0,
  fillDone: false,
  showAux: true,
  history: [],
  hint: 0,
  fb: null,
  flash: 0,
});

// ---------- words (en / hi / gu): EVERY visible string, including the ones the logic builds. `en` is the HTML's text byte for byte.
// Ids, option values, answer keys and event names stay canonical English (the grader reads them); only the DISPLAY string is translated.
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Halving a Square', hi: 'वर्ग को आधा करना', gu: 'ચોરસને અડધો કરવો' },
  startAria: { en: 'Start', hi: 'शुरुआत', gu: 'શરૂઆત' },
  artLabel: { en: 'Square paper ABCD, 8 cm on each side', hi: 'वर्गाकार कागज़ ABCD, हर भुजा 8 सेमी', gu: 'ચોરસ કાગળ ABCD, દરેક બાજુ 8 સેમી' },
  cmN: { en: '{n} cm', hi: '{n} सेमी', gu: '{n} સેમી' },
  startTag: { en: 'Construct. Halve. Discover.', hi: 'बनाइए। आधा कीजिए। खोजिए।', gu: 'રચો. અડધું કરો. શોધો.' },
  startBtn: { en: 'Start construction', hi: 'रचना शुरू करें', gu: 'રચના શરૂ કરો' },
  boardLabel: { en: 'Construction area: a square sheet of paper', hi: 'रचना का क्षेत्र: वर्गाकार कागज़ की शीट', gu: 'રચનાનું ક્ષેત્ર: ચોરસ કાગળની શીટ' },
  soundOn: { en: 'Sound on', hi: 'ध्वनि चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'ध्वनि बंद', gu: 'અવાજ બંધ' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  finish: { en: 'Finish', hi: 'समाप्त', gu: 'સમાપ્ત' },
  finished: { en: 'Finished \u2713', hi: 'पूरा हुआ \u2713', gu: 'પૂરું થયું \u2713' },
  undo: { en: 'Undo', hi: 'पूर्ववत', gu: 'પાછું' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  check: { en: 'Check', hi: 'जाँचें', gu: 'તપાસો' },
  hideC: { en: 'Hide construction', hi: 'रचना छिपाएँ', gu: 'રચના છુપાવો' },
  showC: { en: 'Show construction', hi: 'रचना दिखाएँ', gu: 'રચના બતાવો' },
  replay: { en: 'Replay', hi: 'फिर चलाएँ', gu: 'ફરી ચલાવો' },
  reset: { en: 'Reset', hi: 'रीसेट', gu: 'રીસેટ' },
  // the five header steps
  g1: { en: 'Midpoints', hi: 'मध्य-बिंदु', gu: 'મધ્યબિંદુ' },
  g2: { en: 'Fold', hi: 'तह', gu: 'ગડી' },
  g3: { en: 'Shape', hi: 'आकृति', gu: 'આકૃતિ' },
  g4: { en: 'Diagonals', hi: 'विकर्ण', gu: 'વિકર્ણ' },
  g5: { en: 'Area', hi: 'क्षेत्रफल', gu: 'ક્ષેત્રફળ' },
  kick: { en: 'Step {n} of 5: {name}', hi: 'चरण {n} / 5: {name}', gu: 'તબક્કો {n} / 5: {name}' },
  // the nine working steps
  ti1: { en: 'Mark the midpoints', hi: 'मध्य-बिंदु चिह्नित कीजिए', gu: 'મધ્યબિંદુ ચિહ્નિત કરો' },
  ti2: { en: 'Fold the corners', hi: 'कोनों को मोड़िए', gu: 'ખૂણા વાળો' },
  ti3: { en: 'Name the shape', hi: 'आकृति का नाम बताइए', gu: 'આકૃતિનું નામ જણાવો' },
  ti4: { en: 'Investigate PQRS', hi: 'PQRS की जाँच कीजिए', gu: 'PQRS ની તપાસ કરો' },
  ti5: { en: 'Join the diagonals', hi: 'विकर्ण जोड़िए', gu: 'વિકર્ણ જોડો' },
  ti6: { en: 'Match congruent triangles', hi: 'सर्वांगसम त्रिभुजों का मिलान', gu: 'એકરૂપ ત્રિકોણની જોડી બનાવો' },
  ti7: { en: 'Compare the areas', hi: 'क्षेत्रफलों की तुलना कीजिए', gu: 'ક્ષેત્રફળોની સરખામણી કરો' },
  ti8: { en: 'See the area', hi: 'क्षेत्रफल देखिए', gu: 'ક્ષેત્રફળ જુઓ' },
  ti9: { en: 'Your construction', hi: 'आपकी रचना', gu: 'તમારી રચના' },
  // panel prompts and counters
  p1: { en: 'Tap the midpoint of each side of the square.', hi: 'वर्ग की हर भुजा के मध्य-बिंदु पर टैप कीजिए।', gu: 'ચોરસની દરેક બાજુના મધ્યબિંદુ પર ટૅપ કરો.' },
  cMid: { en: 'Midpoints marked:', hi: 'चिह्नित मध्य-बिंदु:', gu: 'ચિહ્નિત મધ્યબિંદુ:' },
  p2a: { en: 'Drag each corner inward. Make the crease pass through the two midpoints beside that corner.', hi: 'हर कोने को अंदर की ओर खींचिए। तह को उस कोने के पास के दोनों मध्य-बिंदुओं से होकर जाने दीजिए।', gu: 'દરેક ખૂણાને અંદર તરફ ખેંચો. ગડીને તે ખૂણા પાસેના બંને મધ્યબિંદુઓમાંથી પસાર થવા દો.' },
  cFold: { en: 'Corners folded:', hi: 'मोड़े गए कोने:', gu: 'વાળેલા ખૂણા:' },
  p2b: { en: 'All four corners now meet at one point. Unfold the paper and look at the creases.', hi: 'चारों कोने अब एक बिंदु पर मिलते हैं। कागज़ को खोलिए और तहें देखिए।', gu: 'ચારેય ખૂણા હવે એક બિંદુ પર મળે છે. કાગળ ખોલો અને ગડીઓ જુઓ.' },
  unfoldBtn: { en: 'Unfold the paper', hi: 'कागज़ खोलिए', gu: 'કાગળ ખોલો' },
  p2c: { en: 'The four creases join the midpoints and make a figure inside the square.', hi: 'चारों तहें मध्य-बिंदुओं को जोड़ती हैं और वर्ग के अंदर एक आकृति बनाती हैं।', gu: 'ચારેય ગડીઓ મધ્યબિંદુઓને જોડે છે અને ચોરસની અંદર એક આકૃતિ બનાવે છે.' },
  p3: { en: 'The creases meet the sides at P, Q, R and S.', hi: 'तहें भुजाओं से P, Q, R और S पर मिलती हैं।', gu: 'ગડીઓ બાજુઓને P, Q, R અને S પર મળે છે.' },
  p4a: { en: 'Tap each side of PQRS to measure it.', hi: 'PQRS की हर भुजा पर टैप करके उसे मापिए।', gu: 'PQRS ની દરેક બાજુ પર ટૅપ કરી તેને માપો.' },
  cSides: { en: 'Sides measured:', hi: 'मापी गई भुजाएँ:', gu: 'માપેલી બાજુઓ:' },
  p4b: { en: 'Now tap each vertex P, Q, R and S to see its angle.', hi: 'अब हर शीर्ष P, Q, R और S पर टैप करके उसका कोण देखिए।', gu: 'હવે દરેક શિરોબિંદુ P, Q, R અને S પર ટૅપ કરી તેનો ખૂણો જુઓ.' },
  cAngles: { en: 'Angles measured:', hi: 'मापे गए कोण:', gu: 'માપેલા ખૂણા:' },
  p5a: { en: 'Draw the diagonals of PQRS. Drag from a vertex to the opposite vertex, or tap one vertex and then the other.', hi: 'PQRS के विकर्ण खींचिए। एक शीर्ष से सामने वाले शीर्ष तक खींचिए, या एक शीर्ष पर और फिर दूसरे पर टैप कीजिए।', gu: 'PQRS ના વિકર્ણ દોરો. એક શિરોબિંદુથી સામેના શિરોબિંદુ સુધી ખેંચો, અથવા એક શિરોબિંદુ પર અને પછી બીજા પર ટૅપ કરો.' },
  cDiag: { en: 'Diagonals drawn:', hi: 'खींचे गए विकर्ण:', gu: 'દોરેલા વિકર્ણ:' },
  p5b: { en: 'Use the diagonals to investigate the angles and triangles formed.', hi: 'विकर्णों से बने कोणों और त्रिभुजों की जाँच कीजिए।', gu: 'વિકર્ણોથી બનેલા ખૂણા અને ત્રિકોણની તપાસ કરો.' },
  p6: { en: 'Each corner folds onto a triangle inside PQRS. Tap a corner triangle, then the triangle it lands on.', hi: 'हर कोना PQRS के अंदर के एक त्रिभुज पर बैठता है। कोने के त्रिभुज पर टैप कीजिए, फिर जिस त्रिभुज पर वह बैठता है उस पर।', gu: 'દરેક ખૂણો PQRS ની અંદરના એક ત્રિકોણ પર બેસે છે. ખૂણાના ત્રિકોણ પર ટૅપ કરો, પછી જેના પર તે બેસે છે તે ત્રિકોણ પર.' },
  cPairs: { en: 'Pairs found:', hi: 'मिली जोड़ियाँ:', gu: 'મળેલી જોડીઓ:' },
  dl: { en: '{x} = 4 cm', hi: '{x} = 4 सेमी', gu: '{x} = 4 સેમી' },
  sas: { en: 'SAS: {a} ≅ {b}', hi: 'SAS: {a} ≅ {b}', gu: 'SAS: {a} ≅ {b}' },
  eqToggle: { en: 'Show equal triangles', hi: 'बराबर त्रिभुज दिखाइए', gu: 'સરખા ત્રિકોણ બતાવો' },
  areaFold: { en: 'Fold the corners in', hi: 'कोनों को अंदर मोड़िए', gu: 'ખૂણાને અંદર વાળો' },
  areaUnfold: { en: 'Unfold the corners', hi: 'कोनों को खोलिए', gu: 'ખૂણા ખોલો' },
  p8: { en: 'Every piece is one of the same congruent triangles. Count them.', hi: 'हर टुकड़ा उन्हीं सर्वांगसम त्रिभुजों में से एक है। उन्हें गिनिए।', gu: 'દરેક ટુકડો એ જ એકરૂપ ત્રિકોણોમાંનો એક છે. તેમને ગણો.' },
  origSq: { en: 'Original square', hi: 'मूल वर्ग', gu: 'મૂળ ચોરસ' },
  nTri: { en: '{n} triangles', hi: '{n} त्रिभुज', gu: '{n} ત્રિકોણ' },
  aFull: { en: 'Area = A = 64 cm²', hi: 'क्षेत्रफल = A = 64 सेमी²', gu: 'ક્ષેત્રફળ = A = 64 સેમી²' },
  aHalf: { en: 'Area = A/2 = 32 cm²', hi: 'क्षेत्रफल = A/2 = 32 सेमी²', gu: 'ક્ષેત્રફળ = A/2 = 32 સેમી²' },
  final: { en: 'PQRS is a square whose area is half the area of the original square.', hi: 'PQRS एक वर्ग है जिसका क्षेत्रफल मूल वर्ग के क्षेत्रफल का आधा है।', gu: 'PQRS એક ચોરસ છે જેનું ક્ષેત્રફળ મૂળ ચોરસના ક્ષેત્રફળનું અડધું છે.' },
  hintOf: { en: 'Hint {i} of {n}:', hi: 'संकेत {i} / {n}:', gu: 'સંકેત {i} / {n}:' },
  hint1: { en: 'Hint {i}:', hi: 'संकेत {i}:', gu: 'સંકેત {i}:' },
  // the five questions: question, options (display only), the right answer's feedback, one line per wrong option
  q_shape: { en: 'What shape have you constructed?', hi: 'आपने कौन-सी आकृति बनाई है?', gu: 'તમે કઈ આકૃતિ રચી છે?' },
  o_shape_0: { en: 'Rectangle', hi: 'आयत', gu: 'લંબચોરસ' },
  o_shape_1: { en: 'Square', hi: 'वर्ग', gu: 'ચોરસ' },
  o_shape_2: { en: 'Triangle', hi: 'त्रिभुज', gu: 'ત્રિકોણ' },
  o_shape_3: { en: 'Other', hi: 'कुछ और', gu: 'બીજું કંઈક' },
  r_shape: { en: 'It looks like a square. Next, check that it really is one.', hi: 'यह वर्ग जैसा दिखता है। आगे जाँचिए कि क्या यह सचमुच वर्ग है।', gu: 'તે ચોરસ જેવો દેખાય છે. હવે તપાસો કે તે ખરેખર ચોરસ છે કે નહીં.' },
  w_shape_0: { en: 'A rectangle has four right angles. Look at the four sides too: are they all equal?', hi: 'आयत के चारों कोण समकोण होते हैं। चारों भुजाओं को भी देखिए: क्या वे सब बराबर हैं?', gu: 'લંબચોરસના ચારેય ખૂણા કાટખૂણા હોય છે. ચારેય બાજુઓ પણ જુઓ: શું તે બધી સરખી છે?' },
  w_shape_2: { en: 'Count the corners of PQRS. How many are there?', hi: 'PQRS के कोने गिनिए। कितने हैं?', gu: 'PQRS ના ખૂણા ગણો. કેટલા છે?' },
  w_shape_3: { en: 'Look at the four sides and the angles formed by the construction.', hi: 'रचना से बनी चारों भुजाओं और कोणों को देखिए।', gu: 'રચનાથી બનેલી ચારેય બાજુઓ અને ખૂણા જુઓ.' },
  q_sides: { en: 'What do you notice about the four sides of PQRS?', hi: 'PQRS की चारों भुजाओं के बारे में आप क्या देखते हैं?', gu: 'PQRS ની ચારેય બાજુઓ વિશે તમે શું જુઓ છો?' },
  o_sides_0: { en: 'All four are equal', hi: 'चारों बराबर हैं', gu: 'ચારેય સરખી છે' },
  o_sides_1: { en: 'Only opposite sides are equal', hi: 'केवल सामने की भुजाएँ बराबर हैं', gu: 'ફક્ત સામસામેની બાજુઓ સરખી છે' },
  o_sides_2: { en: 'No two sides are equal', hi: 'कोई दो भुजाएँ बराबर नहीं हैं', gu: 'કોઈ બે બાજુઓ સરખી નથી' },
  r_sides: { en: 'PQ = QR = RS = SP. Each side is the slanted side of an identical corner triangle with legs of 4 cm.', hi: 'PQ = QR = RS = SP। हर भुजा एक जैसे कोने वाले त्रिभुज की तिरछी भुजा है, जिसकी समकोण बनाने वाली भुजाएँ 4 सेमी की हैं।', gu: 'PQ = QR = RS = SP. દરેક બાજુ એકસરખા ખૂણાના ત્રિકોણની ત્રાંસી બાજુ છે, જેની કાટખૂણો બનાવતી બંને બાજુઓ 4 સેમીની છે.' },
  w_sides_1: { en: 'Compare PQ with QR. Are the measurements different?', hi: 'PQ की QR से तुलना कीजिए। क्या माप अलग-अलग हैं?', gu: 'PQ ની QR સાથે સરખામણી કરો. શું માપ અલગ છે?' },
  w_sides_2: { en: 'Look at the four measurements again.', hi: 'चारों माप फिर से देखिए।', gu: 'ચારેય માપ ફરીથી જુઓ.' },
  q_angles: { en: 'What do you notice about the angles of PQRS?', hi: 'PQRS के कोणों के बारे में आप क्या देखते हैं?', gu: 'PQRS ના ખૂણાઓ વિશે તમે શું જુઓ છો?' },
  o_angles_0: { en: 'All four are 90°', hi: 'चारों 90° के हैं', gu: 'ચારેય 90° ના છે' },
  o_angles_1: { en: 'Two are acute and two are obtuse', hi: 'दो न्यून कोण और दो अधिक कोण हैं', gu: 'બે લઘુકોણ અને બે ગુરુકોણ છે' },
  o_angles_2: { en: 'They are all 45°', hi: 'सभी 45° के हैं', gu: 'બધા 45° ના છે' },
  r_angles: { en: 'Along the edge of the paper, 45° + ∠P + 45° = 180°, so ∠P = 90°. The same happens at Q, R and S.', hi: 'कागज़ के किनारे पर 45° + ∠P + 45° = 180°, इसलिए ∠P = 90°। Q, R और S पर भी यही होता है।', gu: 'કાગળની ધાર પર 45° + ∠P + 45° = 180°, તેથી ∠P = 90°. Q, R અને S પર પણ આમ જ થાય છે.' },
  w_angles_1: { en: 'Look at the marks at each vertex. Are any of them different?', hi: 'हर शीर्ष पर बने चिह्न देखिए। क्या उनमें से कोई अलग है?', gu: 'દરેક શિરોબિંદુ પરના નિશાન જુઓ. શું તેમાંથી કોઈ અલગ છે?' },
  w_angles_2: { en: '45° is the angle of each corner triangle at P. Look at the angle between PS and PQ.', hi: 'P पर हर कोने वाले त्रिभुज का कोण 45° है। PS और PQ के बीच का कोण देखिए।', gu: 'P પર દરેક ખૂણાના ત્રિકોણનો ખૂણો 45° છે. PS અને PQ વચ્ચેનો ખૂણો જુઓ.' },
  q_diag: { en: 'What angle do PR and QS make where they meet at O?', hi: 'PR और QS जहाँ O पर मिलते हैं, वहाँ कितना कोण बनाते हैं?', gu: 'PR અને QS જ્યાં O પર મળે છે ત્યાં કેટલો ખૂણો બનાવે છે?' },
  o_diag_0: { en: '45°', hi: '45°', gu: '45°' },
  o_diag_1: { en: '60°', hi: '60°', gu: '60°' },
  o_diag_2: { en: '90°', hi: '90°', gu: '90°' },
  r_diag: { en: 'PR and QS cross at right angles, and O is 4 cm from P, Q, R and S. So the four triangles inside PQRS are right isosceles triangles, just like the corners.', hi: 'PR और QS समकोण पर कटते हैं, और O, P, Q, R तथा S से 4 सेमी दूर है। इसलिए PQRS के अंदर के चारों त्रिभुज समकोण समद्विबाहु त्रिभुज हैं, ठीक कोनों की तरह।', gu: 'PR અને QS કાટખૂણે કાપે છે, અને O એ P, Q, R તથા S થી 4 સેમી દૂર છે. તેથી PQRS ની અંદરના ચારેય ત્રિકોણ કાટકોણ સમદ્વિબાજુ ત્રિકોણ છે, બરાબર ખૂણાઓની જેમ.' },
  w_diag_0: { en: 'PR runs straight down the paper. Which way does QS run?', hi: 'PR कागज़ में सीधा नीचे की ओर जाता है। QS किस ओर जाता है?', gu: 'PR કાગળમાં સીધો નીચે તરફ જાય છે. QS કઈ તરફ જાય છે?' },
  w_diag_1: { en: 'PR is parallel to one edge of the paper, QS to the next edge. What angle do two edges of the paper make?', hi: 'PR कागज़ के एक किनारे के समांतर है और QS अगले किनारे के। कागज़ के दो किनारे कितना कोण बनाते हैं?', gu: 'PR કાગળની એક ધારને સમાંતર છે અને QS બાજુની ધારને. કાગળની બે ધાર કેટલો ખૂણો બનાવે છે?' },
  q_area: { en: 'How does the area of PQRS compare with the original square?', hi: 'PQRS का क्षेत्रफल मूल वर्ग के क्षेत्रफल की तुलना में कैसा है?', gu: 'PQRS નું ક્ષેત્રફળ મૂળ ચોરસના ક્ષેત્રફળ સાથે કેવું છે?' },
  o_area_0: { en: 'Same area', hi: 'समान क्षेत्रफल', gu: 'સમાન ક્ષેત્રફળ' },
  o_area_1: { en: 'Half the area', hi: 'आधा क्षेत्रफल', gu: 'અડધું ક્ષેત્રફળ' },
  o_area_2: { en: 'Twice the area', hi: 'दोगुना क्षेत्रफल', gu: 'બમણું ક્ષેત્રફળ' },
  o_area_3: { en: 'One-fourth the area', hi: 'एक-चौथाई क्षेत्रफल', gu: 'ચોથા ભાગનું ક્ષેત્રફળ' },
  r_area: { en: 'The four folded corners cover PQRS exactly. So PQRS and the four corner triangles have equal areas, and together they make the whole square.', hi: 'मोड़े गए चारों कोने PQRS को ठीक-ठीक ढक लेते हैं। इसलिए PQRS और चारों कोने वाले त्रिभुजों का क्षेत्रफल बराबर है, और मिलकर वे पूरा वर्ग बनाते हैं।', gu: 'વાળેલા ચારેય ખૂણા PQRS ને બરાબર ઢાંકી દે છે. તેથી PQRS અને ચારેય ખૂણાના ત્રિકોણનું ક્ષેત્રફળ સરખું છે, અને સાથે મળીને તે આખો ચોરસ બનાવે છે.' },
  w_area_0: { en: 'The four corner triangles lie outside PQRS. Can PQRS still have the whole area?', hi: 'चारों कोने वाले त्रिभुज PQRS के बाहर हैं। क्या फिर भी PQRS का क्षेत्रफल पूरा हो सकता है?', gu: 'ચારેય ખૂણાના ત્રિકોણ PQRS ની બહાર છે. શું તો પણ PQRS નું ક્ષેત્રફળ આખું હોઈ શકે?' },
  w_area_2: { en: 'PQRS sits inside the original square. Can it be bigger?', hi: 'PQRS मूल वर्ग के अंदर है। क्या यह बड़ा हो सकता है?', gu: 'PQRS મૂળ ચોરસની અંદર છે. શું તે મોટો હોઈ શકે?' },
  w_area_3: { en: 'Count the equal triangles: how many make PQRS, and how many make the whole square?', hi: 'बराबर त्रिभुज गिनिए: कितने से PQRS बनता है और कितने से पूरा वर्ग?', gu: 'સરખા ત્રિકોણ ગણો: કેટલાથી PQRS બને છે અને કેટલાથી આખો ચોરસ?' },
  w_default: { en: 'Not quite. Look at the construction again.', hi: 'ठीक नहीं। रचना को फिर से देखिए।', gu: 'બરાબર નથી. રચના ફરીથી જુઓ.' },
  // hints (the ladder per step; 4s = sides, 4a = angles)
  h1_0: { en: 'Each midpoint divides a side into two equal parts.', hi: 'हर मध्य-बिंदु भुजा को दो बराबर भागों में बाँटता है।', gu: 'દરેક મધ્યબિંદુ બાજુને બે સરખા ભાગમાં વહેંચે છે.' },
  h1_1: { en: 'Each side is 8 cm long. Look for the point that is 4 cm from both ends.', hi: 'हर भुजा 8 सेमी लंबी है। वह बिंदु ढूँढ़िए जो दोनों सिरों से 4 सेमी दूर है।', gu: 'દરેક બાજુ 8 સેમી લાંબી છે. બંને છેડાથી 4 સેમી દૂરનું બિંદુ શોધો.' },
  h1_2: { en: 'Use the grid dots: they are 1 cm apart. Count 4 dots from a corner along the side.', hi: 'ग्रिड के बिंदुओं का उपयोग कीजिए: वे 1 सेमी की दूरी पर हैं। कोने से भुजा के साथ 4 बिंदु गिनिए।', gu: 'ગ્રિડના ટપકાંનો ઉપયોગ કરો: તે 1 સેમીના અંતરે છે. ખૂણાથી બાજુ સાથે 4 ટપકાં ગણો.' },
  h2_0: { en: 'Use the marked midpoints to create the folds.', hi: 'चिह्नित मध्य-बिंदुओं से तह बनाइए।', gu: 'ચિહ્નિત મધ્યબિંદુઓથી ગડી બનાવો.' },
  h2_1: { en: 'Drag a corner towards the middle of the paper. Watch where the crease cuts the two sides.', hi: 'किसी कोने को कागज़ के बीच की ओर खींचिए। देखिए कि तह दोनों भुजाओं को कहाँ काटती है।', gu: 'કોઈ ખૂણાને કાગળની વચ્ચે તરફ ખેંચો. જુઓ કે ગડી બંને બાજુઓને ક્યાં કાપે છે.' },
  h2_2: { en: 'Stop when the crease joins the two midpoints next to that corner. The corner then touches the centre of the paper.', hi: 'जब तह उस कोने के पास के दोनों मध्य-बिंदुओं को जोड़ दे तब रुकिए। तब कोना कागज़ के केंद्र को छूता है।', gu: 'જ્યારે ગડી તે ખૂણા પાસેના બંને મધ્યબિંદુઓને જોડે ત્યારે અટકો. ત્યારે ખૂણો કાગળના કેન્દ્રને અડે છે.' },
  h3_0: { en: 'Look at the lengths of the four sides and the angles.', hi: 'चारों भुजाओं की लंबाइयाँ और कोण देखिए।', gu: 'ચારેય બાજુઓની લંબાઈ અને ખૂણા જુઓ.' },
  h3_1: { en: 'A square needs four equal sides and four right angles. A rectangle only needs the right angles.', hi: 'वर्ग के लिए चार बराबर भुजाएँ और चार समकोण चाहिए। आयत के लिए केवल समकोण चाहिए।', gu: 'ચોરસ માટે ચાર સરખી બાજુઓ અને ચાર કાટખૂણા જોઈએ. લંબચોરસ માટે ફક્ત કાટખૂણા જોઈએ.' },
  h4s_0: { en: 'Tap each of the four sides of PQRS to measure it.', hi: 'PQRS की चारों भुजाओं पर बारी-बारी से टैप करके उन्हें मापिए।', gu: 'PQRS ની ચારેય બાજુઓ પર વારાફરતી ટૅપ કરી માપો.' },
  h4s_1: { en: 'Every side of PQRS is the long side of one corner triangle. Are the four corner triangles alike?', hi: 'PQRS की हर भुजा एक कोने वाले त्रिभुज की सबसे लंबी भुजा है। क्या चारों कोने वाले त्रिभुज एक जैसे हैं?', gu: 'PQRS ની દરેક બાજુ એક ખૂણાના ત્રિકોણની સૌથી લાંબી બાજુ છે. શું ચારેય ખૂણાના ત્રિકોણ એકસરખા છે?' },
  h4a_0: { en: 'Tap each vertex P, Q, R and S to see its angle.', hi: 'शीर्ष P, Q, R और S पर टैप करके उनका कोण देखिए।', gu: 'શિરોબિંદુ P, Q, R અને S પર ટૅપ કરી તેનો ખૂણો જુઓ.' },
  h4a_1: { en: 'At P, the edge of the paper is a straight line, 180°. Each corner triangle takes 45° of it.', hi: 'P पर कागज़ का किनारा एक सीधी रेखा है, 180°। हर कोने वाला त्रिभुज उसमें से 45° लेता है।', gu: 'P પર કાગળની ધાર એક સીધી રેખા છે, 180°. દરેક ખૂણાનો ત્રિકોણ તેમાંથી 45° લે છે.' },
  h5_0: { en: 'Try joining opposite vertices P–R and Q–S.', hi: 'सामने के शीर्षों P–R और Q–S को जोड़कर देखिए।', gu: 'સામસામેના શિરોબિંદુઓ P–R અને Q–S ને જોડીને જુઓ.' },
  h5_1: { en: 'P and R are across from each other. So are Q and S.', hi: 'P और R एक-दूसरे के सामने हैं। Q और S भी।', gu: 'P અને R એકબીજાની સામે છે. Q અને S પણ.' },
  h5_2: { en: 'PR runs parallel to two edges of the paper, and QS runs parallel to the other two.', hi: 'PR कागज़ के दो किनारों के समांतर है और QS बाकी दो के समांतर।', gu: 'PR કાગળની બે ધારને સમાંતર છે અને QS બાકીની બે ધારને સમાંતર.' },
  h6_0: { en: 'Each corner folds across a crease onto one triangle inside PQRS.', hi: 'हर कोना तह के आर-पार मुड़कर PQRS के अंदर के एक त्रिभुज पर आ जाता है।', gu: 'દરેક ખૂણો ગડી પર વળીને PQRS ની અંદરના એક ત્રિકોણ પર આવે છે.' },
  h6_1: { en: 'Corner B folds across PQ. Which inner triangle also has PQ as a side?', hi: 'कोना B, PQ के आर-पार मुड़ता है। अंदर के किस त्रिभुज की भी एक भुजा PQ है?', gu: 'ખૂણો B, PQ પર વળે છે. અંદરના કયા ત્રિકોણની પણ એક બાજુ PQ છે?' },
  h6_2: { en: 'Tap triangle BPQ, then triangle OPQ.', hi: 'त्रिभुज BPQ पर टैप कीजिए, फिर OPQ पर।', gu: 'ત્રિકોણ BPQ પર ટૅપ કરો, પછી ત્રિકોણ OPQ પર.' },
  h7_0: { en: 'Compare the smaller triangles formed around PQRS.', hi: 'PQRS के चारों ओर बने छोटे त्रिभुजों की तुलना कीजिए।', gu: 'PQRS ની આસપાસ બનેલા નાના ત્રિકોણની સરખામણી કરો.' },
  h7_1: { en: 'Fold the corners in. Do the four flaps cover PQRS exactly, with no gaps and no overlaps?', hi: 'कोनों को अंदर मोड़िए। क्या चारों पल्ले PQRS को ठीक-ठीक ढकते हैं, बिना खाली जगह या एक-दूसरे पर चढ़े?', gu: 'ખૂણાને અંદર વાળો. શું ચારેય પાંખો PQRS ને બરાબર ઢાંકે છે, ખાલી જગ્યા કે એકબીજા પર ચડ્યા વિના?' },
  h7_2: { en: 'PQRS is made of 4 equal triangles. The whole square is made of 8 of the same triangles.', hi: 'PQRS 4 बराबर त्रिभुजों से बना है। पूरा वर्ग उन्हीं जैसे 8 त्रिभुजों से बना है।', gu: 'PQRS 4 સરખા ત્રિકોણથી બનેલો છે. આખો ચોરસ એવા જ 8 ત્રિકોણથી બનેલો છે.' },
  h8_0: { en: 'PQRS uses 4 of the 8 equal triangles.', hi: 'PQRS में 8 बराबर त्रिभुजों में से 4 हैं।', gu: 'PQRS 8 સરખા ત્રિકોણમાંથી 4 વાપરે છે.' },
  h9_0: { en: 'Press Finish when you are ready.', hi: 'तैयार होने पर समाप्त दबाइए।', gu: 'તૈયાર થાઓ ત્યારે સમાપ્ત દબાવો.' },
  // feedback the actions say
  mTapSide: { en: 'Tap on a side of the square.', hi: 'वर्ग की किसी भुजा पर टैप कीजिए।', gu: 'ચોરસની કોઈ બાજુ પર ટૅપ કરો.' },
  mAlready: { en: 'That midpoint is already marked. Try another side.', hi: 'वह मध्य-बिंदु पहले से चिह्नित है। कोई दूसरी भुजा आज़माइए।', gu: 'તે મધ્યબિંદુ પહેલેથી ચિહ્નિત છે. બીજી બાજુ અજમાવો.' },
  mMid4: { en: 'All four midpoints are marked.', hi: 'चारों मध्य-बिंदु चिह्नित हो गए।', gu: 'ચારેય મધ્યબિંદુ ચિહ્નિત થઈ ગયા.' },
  mMid: { en: 'Marked. The side is split into two parts of 4 cm each.', hi: 'चिह्नित हो गया। भुजा 4–4 सेमी के दो भागों में बँट गई।', gu: 'ચિહ્નિત થઈ ગયું. બાજુ 4–4 સેમીના બે ભાગમાં વહેંચાઈ ગઈ.' },
  mMiss: { en: 'Not the midpoint yet. The two parts of this side are not equal. Try again.', hi: 'अभी मध्य-बिंदु नहीं है। इस भुजा के दोनों भाग बराबर नहीं हैं। फिर कोशिश कीजिए।', gu: 'હજી મધ્યબિંદુ નથી. આ બાજુના બંને ભાગ સરખા નથી. ફરી પ્રયત્ન કરો.' },
  mDragOrange: { en: 'Drag one of the orange corners inward.', hi: 'किसी नारंगी कोने को अंदर खींचिए।', gu: 'નારંગી ખૂણાઓમાંથી કોઈ એકને અંદર તરફ ખેંચો.' },
  mFoldAll: { en: 'All four corners meet at the centre of the paper.', hi: 'चारों कोने कागज़ के केंद्र पर मिलते हैं।', gu: 'ચારેય ખૂણા કાગળના કેન્દ્ર પર મળે છે.' },
  mFoldOne: { en: 'The crease passes through both midpoints beside corner {c}.', hi: 'तह कोने {c} के पास के दोनों मध्य-बिंदुओं से होकर जाती है।', gu: 'ગડી ખૂણા {c} પાસેના બંને મધ્યબિંદુઓમાંથી પસાર થાય છે.' },
  mFoldIn: { en: 'Drag the corner inward, towards the middle of the paper.', hi: 'कोने को अंदर की ओर, कागज़ के बीच की ओर खींचिए।', gu: 'ખૂણાને અંદર તરફ, કાગળની વચ્ચે તરફ ખેંચો.' },
  mFoldShort: { en: 'The crease does not reach the midpoints yet. Fold the corner further in.', hi: 'तह अभी मध्य-बिंदुओं तक नहीं पहुँची। कोने को और अंदर मोड़िए।', gu: 'ગડી હજી મધ્યબિંદુઓ સુધી પહોંચી નથી. ખૂણાને વધુ અંદર વાળો.' },
  mFoldPast: { en: 'The crease has gone past the midpoints. Fold a little less.', hi: 'तह मध्य-बिंदुओं से आगे निकल गई। थोड़ा कम मोड़िए।', gu: 'ગડી મધ્યબિંદુઓથી આગળ નીકળી ગઈ. થોડું ઓછું વાળો.' },
  mSide: { en: '{x} = 5.66 cm', hi: '{x} = 5.66 सेमी', gu: '{x} = 5.66 સેમી' },
  mTapBlue: { en: 'Tap one of the blue sides of PQRS.', hi: 'PQRS की किसी नीली भुजा पर टैप कीजिए।', gu: 'PQRS ની વાદળી બાજુઓમાંથી કોઈ એક પર ટૅપ કરો.' },
  mAng: { en: '∠{v} = 90°. The two corner triangles beside it take 45° each.', hi: '∠{v} = 90°। इसके पास के दोनों कोने वाले त्रिभुज 45°-45° लेते हैं।', gu: '∠{v} = 90°. તેની પાસેના બંને ખૂણાના ત્રિકોણ 45°-45° લે છે.' },
  mTapVertex: { en: 'Tap a vertex: P, Q, R or S.', hi: 'शीर्ष पर टैप कीजिए: P, Q, R या S।', gu: 'કોઈ શિરોબિંદુ પર ટૅપ કરો: P, Q, R કે S.' },
  mOpp: { en: 'Now tap the vertex opposite {v}.', hi: 'अब {v} के सामने के शीर्ष पर टैप कीजिए।', gu: 'હવે {v} ની સામેના શિરોબિંદુ પર ટૅપ કરો.' },
  mDiagDone: { en: 'Diagonal {k} is already drawn.', hi: 'विकर्ण {k} पहले से खिंचा है।', gu: 'વિકર્ણ {k} પહેલેથી દોરાયેલો છે.' },
  mDiagBoth: { en: 'Both diagonals are drawn. They cross at O, the centre of the paper.', hi: 'दोनों विकर्ण खिंच गए। वे कागज़ के केंद्र O पर कटते हैं।', gu: 'બંને વિકર્ણ દોરાઈ ગયા. તે કાગળના કેન્દ્ર O પર કપાય છે.' },
  mDiagOne: { en: 'Diagonal {k} drawn. Now draw the other one.', hi: 'विकर्ण {k} खिंच गया। अब दूसरा खींचिए।', gu: 'વિકર્ણ {k} દોરાઈ ગયો. હવે બીજો દોરો.' },
  mDiagAdj: { en: '{a} and {b} are next to each other, so {ab} is a side of PQRS. Join opposite vertices.', hi: '{a} और {b} एक-दूसरे के पास हैं, इसलिए {ab} PQRS की एक भुजा है। सामने वाले शीर्षों को जोड़िए।', gu: '{a} અને {b} એકબીજાની બાજુમાં છે, તેથી {ab} PQRS ની એક બાજુ છે. સામસામેના શિરોબિંદુ જોડો.' },
  mPairDone: { en: 'That pair is already matched.', hi: 'यह जोड़ी पहले से मिल चुकी है।', gu: 'આ જોડી પહેલેથી મળી ગઈ છે.' },
  mPickOne: { en: 'Pick one corner triangle and one triangle inside PQRS.', hi: 'एक कोने वाला त्रिभुज और PQRS के अंदर का एक त्रिभुज चुनिए।', gu: 'એક ખૂણાનો ત્રિકોણ અને PQRS ની અંદરનો એક ત્રિકોણ પસંદ કરો.' },
  mAllPairs: { en: 'All eight triangles are congruent. So the four sides of PQRS are equal, and the four triangles inside PQRS match the four corners outside it.', hi: 'आठों त्रिभुज सर्वांगसम हैं। इसलिए PQRS की चारों भुजाएँ बराबर हैं, और अंदर के चारों त्रिभुज बाहर के चारों कोनों से मेल खाते हैं।', gu: 'આઠેય ત્રિકોણ એકરૂપ છે. તેથી PQRS ની ચારેય બાજુઓ સરખી છે, અને અંદરના ચારેય ત્રિકોણ બહારના ચારેય ખૂણા સાથે મેળ ખાય છે.' },
  mPairOne: { en: 'These two share the crease {x}. The fold places one exactly on the other.', hi: 'इन दोनों में तह {x} उभयनिष्ठ है। मोड़ने पर एक दूसरे पर ठीक बैठ जाता है।', gu: 'આ બંનેમાં ગડી {x} સામાન્ય છે. વાળવાથી એક બીજા પર બરાબર બેસે છે.' },
  mPairNo: { en: 'These two do not share a crease. Corner {c} folds across {x}. Which inner triangle also has side {x}?', hi: 'इन दोनों में तह उभयनिष्ठ नहीं है। कोना {c}, {x} के आर-पार मुड़ता है। अंदर के किस त्रिभुज की भी भुजा {x} है?', gu: 'આ બંનેમાં ગડી સામાન્ય નથી. ખૂણો {c}, {x} પર વળે છે. અંદરના કયા ત્રિકોણની પણ બાજુ {x} છે?' },
  mNoUndo: { en: 'Nothing to undo in this step.', hi: 'इस चरण में पूर्ववत करने को कुछ नहीं है।', gu: 'આ તબક્કામાં પાછું લેવા જેવું કંઈ નથી.' },
  mUnfold: { en: 'The creases join the four midpoints.', hi: 'तहें चारों मध्य-बिंदुओं को जोड़ती हैं।', gu: 'ગડીઓ ચારેય મધ્યબિંદુઓને જોડે છે.' },
  mAreaFold: { en: 'The four folded corners cover PQRS exactly, with no gaps and no overlaps.', hi: 'मुड़े हुए चारों कोने PQRS को ठीक-ठीक ढक लेते हैं, बिना खाली जगह या एक-दूसरे पर चढ़े।', gu: 'વાળેલા ચારેય ખૂણા PQRS ને બરાબર ઢાંકે છે, ખાલી જગ્યા કે એકબીજા પર ચડ્યા વિના.' },
  mWell: { en: 'Well done! You constructed a square with half the area.', hi: 'शाबाश! आपने आधे क्षेत्रफल वाला वर्ग बना लिया।', gu: 'શાબાશ! તમે અડધા ક્ષેત્રફળવાળો ચોરસ રચ્યો.' },
  // feedback the Check button says
  cMidsN: { en: '{n} of 4 midpoints marked. Tap the midpoint of each remaining side.', hi: '4 में से {n} मध्य-बिंदु चिह्नित हुए। बाकी हर भुजा के मध्य-बिंदु पर टैप कीजिए।', gu: '4 માંથી {n} મધ્યબિંદુ ચિહ્નિત થયા. બાકીની દરેક બાજુના મધ્યબિંદુ પર ટૅપ કરો.' },
  cFoldN: { en: '{n} of 4 corners folded. Each crease must join the two midpoints beside its corner.', hi: '4 में से {n} कोने मोड़े गए। हर तह को अपने कोने के पास के दोनों मध्य-बिंदुओं को जोड़ना चाहिए।', gu: '4 માંથી {n} ખૂણા વળ્યા. દરેક ગડીએ પોતાના ખૂણા પાસેના બંને મધ્યબિંદુઓને જોડવા જોઈએ.' },
  cFoldOK: { en: 'All folds are correct. Unfold the paper to see the creases.', hi: 'सारी तहें सही हैं। तहें देखने के लिए कागज़ को खोलिए।', gu: 'બધી ગડીઓ સાચી છે. ગડીઓ જોવા કાગળ ખોલો.' },
  cCreases: { en: 'The four creases are in place.', hi: 'चारों तहें अपनी जगह पर हैं।', gu: 'ચારેય ગડીઓ પોતાની જગ્યાએ છે.' },
  c3ok: { en: 'Correct: PQRS is a square.', hi: 'सही: PQRS एक वर्ग है।', gu: 'સાચું: PQRS એક ચોરસ છે.' },
  c3no: { en: 'Choose the shape of PQRS.', hi: 'PQRS की आकृति चुनिए।', gu: 'PQRS ની આકૃતિ પસંદ કરો.' },
  c4s1: { en: 'Measure all four sides first.', hi: 'पहले चारों भुजाएँ मापिए।', gu: 'પહેલાં ચારેય બાજુઓ માપો.' },
  c4s2: { en: 'Answer the question about the sides.', hi: 'भुजाओं के बारे में प्रश्न का उत्तर दीजिए।', gu: 'બાજુઓ વિશેના પ્રશ્નનો જવાબ આપો.' },
  c4a1: { en: 'Measure all four angles.', hi: 'चारों कोण मापिए।', gu: 'ચારેય ખૂણા માપો.' },
  c4a2: { en: 'Answer the question about the angles.', hi: 'कोणों के बारे में प्रश्न का उत्तर दीजिए।', gu: 'ખૂણાઓ વિશેના પ્રશ્નનો જવાબ આપો.' },
  c4ok: { en: 'Four equal sides and four right angles: PQRS is a square.', hi: 'चार बराबर भुजाएँ और चार समकोण: PQRS एक वर्ग है।', gu: 'ચાર સરખી બાજુઓ અને ચાર કાટખૂણા: PQRS એક ચોરસ છે.' },
  c5a: { en: 'Draw both PR and QS.', hi: 'PR और QS दोनों खींचिए।', gu: 'PR અને QS બંને દોરો.' },
  c5ok: { en: 'PR ⟂ QS at O.', hi: 'O पर PR ⟂ QS।', gu: 'O પર PR ⟂ QS.' },
  c5no: { en: 'Answer the question about the angle at O.', hi: 'O पर बने कोण के प्रश्न का उत्तर दीजिए।', gu: 'O પરના ખૂણા વિશેના પ્રશ્નનો જવાબ આપો.' },
  c6ok: { en: 'All four pairs found.', hi: 'चारों जोड़ियाँ मिल गईं।', gu: 'ચારેય જોડીઓ મળી ગઈ.' },
  c6no: { en: '{n} of 4 pairs found.', hi: '4 में से {n} जोड़ियाँ मिलीं।', gu: '4 માંથી {n} જોડીઓ મળી.' },
  c7ok: { en: 'PQRS has half the area of the square.', hi: 'PQRS का क्षेत्रफल वर्ग का आधा है।', gu: 'PQRS નું ક્ષેત્રફળ ચોરસના ક્ષેત્રફળથી અડધું છે.' },
  c7no: { en: 'Answer the area question. Folding the corners in may help.', hi: 'क्षेत्रफल का प्रश्न हल कीजिए। कोनों को अंदर मोड़ना मददगार है।', gu: 'ક્ષેત્રફળના પ્રશ્નનો જવાબ આપો. ખૂણાને અંદર વાળવાથી મદદ મળી શકે.' },
  c8ok: { en: '8 triangles in the square, 4 in PQRS.', hi: 'वर्ग में 8 त्रिभुज, PQRS में 4।', gu: 'ચોરસમાં 8 ત્રિકોણ, PQRS માં 4.' },
  c8no: { en: 'Watch the count finish.', hi: 'गिनती पूरी होने तक देखिए।', gu: 'ગણતરી પૂરી થાય ત્યાં સુધી જુઓ.' },
  c9: { en: 'Construction complete. Press Finish.', hi: 'रचना पूरी हुई। समाप्त दबाइए।', gu: 'રચના પૂરી થઈ. સમાપ્ત દબાવો.' },
  // the celebration card
  cTitle: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  cSub: { en: 'You halved a square', hi: 'आपने वर्ग को आधा कर दिया', gu: 'તમે ચોરસને અડધો કરી દીધો' },
  cMsg: { en: 'Brilliant folding! You built the new square yourself and proved its area is half.', hi: 'वाह, क्या तह की! आपने नया वर्ग खुद बनाया और सिद्ध किया कि उसका क्षेत्रफल आधा है।', gu: 'વાહ, શું ગડી વાળી! તમે નવો ચોરસ જાતે બનાવ્યો અને સાબિત કર્યું કે તેનું ક્ષેત્રફળ અડધું છે.' },
  r1: { en: 'Marked the four midpoints', hi: 'चारों मध्य-बिंदु चिह्नित किए', gu: 'ચારેય મધ્યબિંદુ ચિહ્નિત કર્યા' },
  r2: { en: 'Folded the corners to the centre', hi: 'कोनों को केंद्र तक मोड़ा', gu: 'ખૂણાને કેન્દ્ર સુધી વાળ્યા' },
  r3: { en: 'Showed PQRS is a square', hi: 'दिखाया कि PQRS एक वर्ग है', gu: 'બતાવ્યું કે PQRS એક ચોરસ છે' },
  r4: { en: 'Counted 4 triangles against 8: half the area', hi: '8 के मुकाबले 4 त्रिभुज गिने: आधा क्षेत्रफल', gu: '8 સામે 4 ત્રિકોણ ગણ્યા: અડધું ક્ષેત્રફળ' },
  cTag: { en: 'Fold the four corners of a square to its centre and you get a square of half the area.', hi: 'वर्ग के चारों कोनों को उसके केंद्र तक मोड़ दीजिए तो आधे क्षेत्रफल वाला वर्ग बनता है।', gu: 'ચોરસના ચારેય ખૂણાને તેના કેન્દ્ર સુધી વાળો તો અડધા ક્ષેત્રફળવાળો ચોરસ મળે છે.' },
};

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
  const S = useRef<St>(fresh());
  const screenRef = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const celebRef = useRef(false);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [celeb, setCelebState] = useState(false);
  const setCeleb = (v: boolean) => {
    celebRef.current = v;
    setCelebState(v);
  };
  const [sound, setSound] = useState(true);
  const animsRef = useRef<any[]>([]);
  const rafRef = useRef(0);
  const timersRef = useRef<any[]>([]); // the HTML's `timers` (after())
  const bgRef = useRef<any[]>([]); // every other timeout (cleared on unmount)
  const aliveRef = useRef(true);
  const uiRef = useRef({ undo: false }); // the Undo button's aria-disabled, read at renderPanel time like the HTML
  const geo = useRef<LG>({ K: 1, SO: 1, LB: 18, LBU: 18, LF: 1, GAP: 4, font: FONT });
  const boardRef = useRef<SVGSVGElement | null>(null);
  const finBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);

  // screen-size factors: K = viewBox units per screen px. Text and hit areas are kept in PIXELS (read from the board's own box).
  // LB = the ONE measurement-label size in real px: the board's CSS font-size (18, or 1.3x the right-panel text size --pf on roomy screens, never under 20).
  // LF makes the point letters letterPx = clamp(0.06 x S, max(LB, 19.2), 44) real px, S = the pixel side of the paper square (400 units / K): the
  // letters grow with the figure and are never smaller than the HTML's (which are max(LB, 19.2)). Placement takes the bigger box through the `f` factor.
  const updateK = () => {
    const el = boardRef.current;
    if (!el) return;
    const r = el.getBoundingClientRect();
    if (!(r.width > 0 && r.height > 0)) return;
    const K = 540 / Math.max(120, Math.min(r.width, r.height));
    const LB = parseFloat(getComputedStyle(el).fontSize) || 18;
    const font = (rootRef.current && getComputedStyle(rootRef.current).fontFamily) || FONT;
    const S = 400 / K;
    const letterPx = Math.min(Math.max(0.06 * S, Math.max(LB, 19.2)), 44);
    geo.current = { K, SO: Math.max(1, K * 0.75), LB, LBU: LB * K, LF: letterPx / LB, GAP: 4 * K, font };
  };
  const T = (px: number) => px * Math.max(geo.current.K, 0.8);

  const later = (fn: () => void, ms: number) => {
    const id: any = setTimeout(() => {
      bgRef.current = bgRef.current.filter((x) => x !== id);
      fn();
    }, ms);
    bgRef.current.push(id);
    return id;
  };
  const after = (step: number, ms: number, fn: () => void) => {
    timersRef.current.push(
      setTimeout(() => {
        if (screenRef.current === 'app' && S.current.step === step) fn();
      }, ms),
    );
  };
  const clearTimers = () => {
    timersRef.current.forEach(clearTimeout);
    timersRef.current = [];
  };

  // ---------- state helpers ----------
  const allCreased = () => CORNERS.every((c) => S.current.creased[c]);
  const isComplete = (n: number) => {
    const s = S.current;
    switch (n) {
      case 1:
        return count(s.mids) === 4;
      case 2:
        return allCreased() && s.unfolded;
      case 3:
        return !!s.ok.shape;
      case 4:
        return !!s.ok.sides && !!s.ok.angles;
      case 5:
        return s.diags.PR === 1 && s.diags.QS === 1 && !!s.ok.diag;
      case 6:
        return count(s.pairs) === 4;
      case 7:
        return !!s.ok.area;
      case 8:
        return s.fillDone;
      default:
        return true;
    }
  };
  const canUndo = () => {
    if (animsRef.current.length) return false;
    const h = S.current.history;
    for (let i = h.length - 1; i >= 0; i--) if (h[i].step === S.current.step) return true;
    return false;
  };
  const hintKey = () => {
    const s = S.current;
    if (s.step === 4) return s.ok.sides ? '4a' : '4s';
    return String(s.step);
  };
  const snapshot = () => {
    const s = S.current;
    return {
      toolId: TOOL_ID,
      screen: screenRef.current,
      step: s.step,
      shownStep: GROUP[s.step] || 1,
      midpoints: count(s.mids),
      cornersFolded: count(s.creased),
      unfolded: s.unfolded,
      answered: { shape: !!s.ok.shape, sides: !!s.ok.sides, angles: !!s.ok.angles, diagonals: !!s.ok.diag, area: !!s.ok.area },
      pairs: count(s.pairs),
      diagonalsDrawn: (s.diags.PR === 1 ? 1 : 0) + (s.diags.QS === 1 ? 1 : 0),
      finished: finishedRef.current,
      lang,
    };
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
  const say = (kind: string, key: string, vars?: Record<string, any>) => {
    S.current.fb = { kind, key, vars };
    if (kind === 'warn') Snd.cue('bad');
  };
  const renderBoard = () => {
    if (screenRef.current !== 'app') return;
    bump();
  };
  const renderPanel = () => {
    if (screenRef.current !== 'app') return;
    uiRef.current.undo = canUndo();
    bump();
    emit({ type: 'state', state: snapshot() });
  };
  const render = () => {
    renderBoard();
    renderPanel();
  };

  // ---------- animation ----------
  const reduceMotion = () => !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  const loop = (now: number) => {
    if (!aliveRef.current) return;
    const list = animsRef.current.slice();
    for (let i = 0; i < list.length; i++) {
      const a = list[i];
      const tt = Math.min(1, (now - a.t0) / a.dur);
      a.fn(a.linear ? tt : ease(tt));
      if (tt >= 1) {
        const k = animsRef.current.indexOf(a);
        if (k >= 0) animsRef.current.splice(k, 1);
        if (a.done) a.done();
      }
    }
    renderBoard();
    if (animsRef.current.length) rafRef.current = requestAnimationFrame(loop);
  };
  const tween = (dur: number, fn: (t: number) => void, done?: () => void, linear?: boolean) => {
    const a = { t0: performance.now(), dur: reduceMotion() ? 1 : dur, fn, done, linear: !!linear };
    animsRef.current.push(a);
    if (animsRef.current.length === 1) rafRef.current = requestAnimationFrame(loop);
    return a;
  };
  const stopAll = () => {
    animsRef.current.length = 0;
  };
  const animFold = (cs: string[], to: number, dur: number, done?: () => void) => {
    const from: Record<string, number> = {};
    cs.forEach((c) => {
      from[c] = S.current.fold[c];
    });
    tween(
      dur,
      (tt) => {
        cs.forEach((c) => {
          S.current.fold[c] = from[c] + (to - from[c]) * tt;
        });
      },
      done,
    );
  };
  const flash = () =>
    tween(
      900,
      (tt) => {
        S.current.flash = Math.sin(tt * Math.PI);
      },
      () => {
        S.current.flash = 0;
      },
    );

  // ---------- actions ----------
  const runFill = () => {
    const s0 = S.current;
    s0.fill = 0;
    s0.fillDone = false;
    let last = -1;
    tween(
      8 * 420,
      (tt) => {
        const s = S.current;
        s.fill = tt * 8.4;
        const k = Math.floor(s.fill);
        if (k !== last) {
          last = k;
          if (k > 0 && k <= 8) Snd.cue('count', k - 1);
          renderPanel();
        }
      },
      () => {
        const s = S.current;
        s.fill = 8.4;
        s.fillDone = true;
        render();
        after(8, 1300, () => goStep(9));
      },
      true,
    );
  };
  const goStep = (n: number) => {
    stopAll();
    const s = S.current;
    const prevGroup = GROUP[s.step];
    s.step = n;
    s.hint = 0;
    s.fb = null;
    s.sel = null;
    s.pending = null;
    s.drag = null;
    s.flash = 0;
    CORNERS.forEach((c) => {
      s.fold[c] = 0;
    });
    s.areaFolded = false;
    if (GROUP[n] !== prevGroup) Snd.cue('stage');
    ev('stage_changed', { step: n, shownStep: GROUP[n] });
    if (n === 3) flash();
    if (n === 8) runFill();
    render();
  };

  const tapMidpoint = (p: P) => {
    const s = S.current;
    const K = geo.current.K;
    let best: any = null;
    SIDES.forEach((sd) => {
      const r = segDist(p, PT[sd.a], PT[sd.b]);
      if (!best || r.d < best.d) best = { d: r.d, t: r.t, sd };
    });
    if (!best || best.d > T(26)) {
      say('', 'mTapSide');
      s.miss = null;
      render();
      return;
    }
    const sd = best.sd;
    if (s.mids[sd.m]) {
      say('', 'mAlready');
      s.miss = null;
      render();
      return;
    }
    const off = Math.abs(best.t - 0.5) * 400;
    if (off <= 16 * Math.max(1, K * 0.9)) {
      s.mids[sd.m] = true;
      s.miss = null;
      s.history.push({ step: 1, type: 'mid', k: sd.m });
      Snd.cue('place');
      if (count(s.mids) === 4) later(() => Snd.cue('good'), 140);
      if (count(s.mids) === 4) say('good', 'mMid4');
      else say('good', 'mMid');
    } else {
      const l1 = best.t * 8;
      const l2 = 8 - l1;
      s.miss = { p: lerp(PT[sd.a], PT[sd.b], best.t), side: sd, l1: l1.toFixed(1), l2: l2.toFixed(1) };
      say('warn', 'mMiss');
    }
    render();
  };

  const projU = (c: string, p: P) => {
    const a = PT[c];
    const v = { x: PT.O.x - a.x, y: PT.O.y - a.y };
    const tt = ((p.x - a.x) * v.x + (p.y - a.y) * v.y) / (v.x * v.x + v.y * v.y);
    return Math.max(0, Math.min(1.45, tt));
  };
  const startFold = (p: P, e: any) => {
    const s = S.current;
    if (s.unfolded || animsRef.current.length) return;
    let hit: any = null;
    CORNERS.forEach((c) => {
      if (!s.creased[c] && dist(p, PT[c]) < T(42)) hit = c;
    });
    if (!hit) {
      if (!allCreased()) {
        say('', 'mDragOrange');
        renderPanel();
      }
      return;
    }
    s.drag = { type: 'fold', c: hit };
    Snd.cue('tap');
    try {
      boardRef.current && boardRef.current.setPointerCapture(e.pointerId);
    } catch {}
    s.fold[hit] = projU(hit, p);
    renderBoard();
  };
  const endFold = () => {
    const s = S.current;
    const c = s.drag.c;
    const u = s.fold[c];
    s.drag = null;
    const tol = 0.1 * Math.max(1, geo.current.K * 0.8);
    if (Math.abs(u - 1) <= tol) {
      s.creased[c] = true;
      s.history.push({ step: 2, type: 'fold', k: c });
      animFold([c], 1, 160, () => {
        renderPanel();
      });
      Snd.cue('snap');
      Snd.cue('draw');
      if (allCreased()) {
        later(() => Snd.cue('good'), 160);
        say('good', 'mFoldAll');
      } else say('good', 'mFoldOne', { c });
    } else if (u < 0.05) {
      s.fold[c] = 0;
      say('', 'mFoldIn');
    } else {
      if (u < 1) say('warn', 'mFoldShort');
      else say('warn', 'mFoldPast');
      animFold([c], 0, 260);
    }
    renderBoard();
    renderPanel();
  };

  const tapInvestigate = (p: P) => {
    const s = S.current;
    if (!s.ok.sides) {
      let best: any = null;
      CORNERS.forEach((c) => {
        const r = segDist(p, PT[CM[c][0]], PT[CM[c][1]]);
        if (!best || r.d < best.d) best = { d: r.d, c };
      });
      if (best && best.d < T(22)) {
        if (!s.sides[best.c]) {
          s.sides[best.c] = true;
          s.history.push({ step: 4, type: 'side', k: best.c });
          Snd.cue('count', count(s.sides) - 1);
          say('', 'mSide', { x: CREASE[best.c] });
        }
      } else say('', 'mTapBlue');
    } else if (!s.ok.angles) {
      let v: any = null;
      MIDS.forEach((m) => {
        if (dist(p, PT[m]) < T(32)) v = m;
      });
      if (v) {
        if (!s.angles[v]) {
          s.angles[v] = true;
          s.history.push({ step: 4, type: 'angle', k: v });
          Snd.cue('count', count(s.angles) - 1);
          say('', 'mAng', { v });
        }
      } else say('', 'mTapVertex');
    }
    render();
  };

  const nearestVertex = (p: P) => {
    let v: any = null;
    let bd = T(34);
    MIDS.forEach((m) => {
      const d = dist(p, PT[m]);
      if (d < bd) {
        bd = d;
        v = m;
      }
    });
    return v as string | null;
  };
  const joinVertices = (a: string, b: string) => {
    const s = S.current;
    const key = [a, b].sort().join('');
    if (key === 'PR' || key === 'QS') {
      if (s.diags[key] > 0) {
        say('', 'mDiagDone', { k: key });
        render();
        return;
      }
      s.history.push({ step: 5, type: 'diag', k: key });
      Snd.cue('draw');
      tween(
        550,
        (tt) => {
          S.current.diags[key] = tt;
        },
        () => {
          const q = S.current;
          q.diags[key] = 1;
          if (q.diags.PR === 1 && q.diags.QS === 1) {
            Snd.cue('good');
            say('good', 'mDiagBoth');
          } else say('good', 'mDiagOne', { k: key });
          render();
        },
      );
      s.fb = null;
      renderPanel();
    } else {
      say('warn', 'mDiagAdj', { a, b, ab: a + b });
      render();
    }
  };
  const startDiag = (p: P, e: any) => {
    const s = S.current;
    if (s.diags.PR === 1 && s.diags.QS === 1) return;
    const v = nearestVertex(p);
    if (!v) {
      s.pending = null;
      renderBoard();
      return;
    }
    Snd.cue('tap');
    if (s.pending && s.pending !== v) {
      const a = s.pending;
      s.pending = null;
      joinVertices(a, v);
      return;
    }
    s.drag = { type: 'diag', from: v, p };
    try {
      boardRef.current && boardRef.current.setPointerCapture(e.pointerId);
    } catch {}
    renderBoard();
  };
  const endDiag = (p: P) => {
    const s = S.current;
    const from = s.drag.from;
    s.drag = null;
    const v = nearestVertex(p);
    if (v && v !== from) {
      s.pending = null;
      joinVertices(from, v);
      return;
    }
    if (v === from) {
      s.pending = from;
      say('', 'mOpp', { v: from });
    }
    render();
  };

  const findTri = (p: P) => {
    for (let i = 0; i < 4; i++) {
      const c = CORNERS[i];
      let tt = cornerTri(c);
      if (inTri(p, tt[0], tt[1], tt[2])) return 'c' + c;
      tt = innerTri(c);
      if (inTri(p, tt[0], tt[1], tt[2])) return 'i' + c;
    }
    return null;
  };
  const tapTriangle = (p: P) => {
    const s = S.current;
    const id = findTri(p);
    if (!id) return;
    const c = id.charAt(1);
    if (s.pairs[c]) {
      say('', 'mPairDone');
      render();
      return;
    }
    Snd.cue('tap');
    if (!s.sel) {
      s.sel = id;
      s.fb = null;
      render();
      return;
    }
    if (s.sel === id) {
      s.sel = null;
      render();
      return;
    }
    const a = s.sel;
    const b = id;
    if (a.charAt(0) === b.charAt(0)) {
      say('warn', 'mPickOne');
      s.sel = id;
      render();
      return;
    }
    if (a.charAt(1) === b.charAt(1)) {
      s.pairs[c] = true;
      s.lastPair = c;
      s.sel = null;
      s.history.push({ step: 6, type: 'pair', k: c });
      Snd.cue('fit');
      if (count(s.pairs) === 4) {
        later(() => Snd.cue('good'), 250);
        say('good', 'mAllPairs');
      } else say('good', 'mPairOne', { x: CREASE[c] });
    } else {
      const corner = a.charAt(0) === 'c' ? a.charAt(1) : b.charAt(1);
      say('warn', 'mPairNo', { c: corner, x: CREASE[corner] });
      s.sel = null;
    }
    render();
  };

  const answer = (q: string, v: string) => {
    const Q = MCQ[q];
    const s = S.current;
    if (!Q || s.ok[q]) return;
    if (v === Q.a) {
      s.ok[q] = true;
      Snd.cue('good');
      say('good', 'r_' + q);
      ev('answer_checked', { question: q, choice: v, correct: true });
      if (q === 'shape') after(3, 1700, () => goStep(4));
      if (q === 'diag') after(5, 2200, () => goStep(6));
      if (q === 'area') after(7, 2200, () => goStep(8));
    } else {
      (s.wrong[q] = s.wrong[q] || []).push(v);
      say('warn', Q.wrong.indexOf(v) >= 0 ? 'w_' + q + '_' + Q.opts.indexOf(v) : 'w_default');
      ev('answer_checked', { question: q, choice: v, correct: false });
    }
    render();
  };

  const undo = () => {
    if (screenRef.current !== 'app') return false;
    const s = S.current;
    if (!canUndo()) {
      say('', 'mNoUndo');
      renderPanel();
      return false;
    }
    let idx = -1;
    for (let i = s.history.length - 1; i >= 0; i--) {
      if (s.history[i].step === s.step) {
        idx = i;
        break;
      }
    }
    const hst = s.history.splice(idx, 1)[0];
    s.fb = null;
    Snd.cue('undo');
    switch (hst.type) {
      case 'mid':
        s.mids[hst.k] = false;
        s.miss = null;
        break;
      case 'fold':
        s.creased[hst.k] = false;
        animFold([hst.k], 0, 260);
        break;
      case 'unfold':
        s.unfolded = false;
        animFold(CORNERS, 1, 500, () => {
          renderPanel();
        });
        break;
      case 'side':
        delete s.sides[hst.k];
        break;
      case 'angle':
        delete s.angles[hst.k];
        break;
      case 'diag':
        s.diags[hst.k] = 0;
        s.pending = null;
        break;
      case 'pair':
        delete s.pairs[hst.k];
        s.lastPair = null;
        for (let j = s.history.length - 1; j >= 0; j--) {
          if (s.history[j].type === 'pair') {
            s.lastPair = s.history[j].k;
            break;
          }
        }
        break;
    }
    render();
    return true;
  };

  const check = () => {
    if (screenRef.current !== 'app') return false;
    const s = S.current;
    const n = s.step;
    const done = isComplete(n);
    let m: [string, string, any?];
    switch (n) {
      case 1:
        m = done ? ['good', 'mMid4'] : ['', 'cMidsN', { n: count(s.mids) }];
        break;
      case 2:
        if (!allCreased()) m = ['', 'cFoldN', { n: count(s.creased) }];
        else if (!s.unfolded) m = ['', 'cFoldOK'];
        else m = ['good', 'cCreases'];
        break;
      case 3:
        m = done ? ['good', 'c3ok'] : ['', 'c3no'];
        break;
      case 4:
        if (!s.ok.sides) m = ['', count(s.sides) < 4 ? 'c4s1' : 'c4s2'];
        else if (!s.ok.angles) m = ['', count(s.angles) < 4 ? 'c4a1' : 'c4a2'];
        else m = ['good', 'c4ok'];
        break;
      case 5:
        if (s.diags.PR !== 1 || s.diags.QS !== 1) m = ['', 'c5a'];
        else m = done ? ['good', 'c5ok'] : ['', 'c5no'];
        break;
      case 6:
        m = done ? ['good', 'c6ok'] : ['', 'c6no', { n: count(s.pairs) }];
        break;
      case 7:
        m = done ? ['good', 'c7ok'] : ['', 'c7no'];
        break;
      case 8:
        m = done ? ['good', 'c8ok'] : ['', 'c8no'];
        break;
      default:
        m = ['good', 'c9'];
    }
    if (m[0] === 'good') Snd.cue('good');
    say(m[0], m[1], m[2]);
    renderPanel();
    return true;
  };
  const openCeleb = () => {
    if (screenRef.current !== 'app' || S.current.step !== 9 || finishedRef.current) return false;
    setCeleb(true);
    Snd.cue('finish');
    ev('celebration_opened', {});
    later(() => {
      if (finBtnRef.current) finBtnRef.current.focus();
    }, 50);
    return true;
  };
  const next = () => {
    if (screenRef.current !== 'app') return false;
    if (S.current.step === 9) return openCeleb();
    if (!isComplete(S.current.step)) {
      Snd.cue('click');
      check();
      return false;
    }
    goStep(S.current.step + 1);
    return true;
  };
  const hintFn = () => {
    if (screenRef.current !== 'app') return false;
    const s = S.current;
    const n = HCOUNT[hintKey()] || 0;
    s.hint = Math.min(s.hint + 1, n);
    Snd.cue('hint');
    renderPanel();
    return true;
  };
  const replay = () => {
    if (screenRef.current !== 'app' || animsRef.current.length) return false;
    const s = S.current;
    const n = s.step;
    if (n === 1 || n === 3 || n === 4) {
      flash();
      return true;
    }
    if (n === 2) {
      if (s.unfolded)
        animFold(CORNERS, 1, 700, () => {
          later(() => animFold(CORNERS, 0, 700), 450);
        });
      else {
        const cs = CORNERS.filter((c) => s.creased[c]);
        cs.forEach((c) => {
          s.fold[c] = 0;
        });
        animFold(cs, 1, 700);
      }
      Snd.cue('whoosh');
      return true;
    }
    if (n === 5) {
      ['PR', 'QS'].forEach((k) => {
        if (s.diags[k] === 1) {
          tween(
            550,
            (tt) => {
              S.current.diags[k] = tt;
            },
            () => {
              S.current.diags[k] = 1;
            },
          );
        }
      });
      Snd.cue('draw');
      return true;
    }
    if (n === 8) {
      runFill();
      renderPanel();
      return true;
    }
    animFold(CORNERS, 1, 700, () => {
      later(
        () =>
          animFold(CORNERS, 0, 700, () => {
            S.current.areaFolded = false;
            renderPanel();
          }),
        600,
      );
    });
    Snd.cue('whoosh');
    return true;
  };

  // ---------- screens, celebration, terminal call ----------
  const start = () => {
    if (screenRef.current !== 'start') return false;
    Snd.cue('start');
    clearTimers();
    stopAll();
    S.current = fresh();
    finishedRef.current = false;
    screenRef.current = 'app';
    ev('started', {});
    renderBoard();
    renderPanel();
    return true;
  };
  const reset = () => {
    clearTimers();
    stopAll();
    Snd.cue('reset');
    S.current = fresh();
    finishedRef.current = false;
    setCeleb(false);
    screenRef.current = 'start';
    emit({ type: 'state', state: snapshot() });
    bump();
    return true;
  };
  // the ONE terminal event: sent once, from the celebration card's Finish button (or the AI's finish call); only reset() re-arms it
  const finish = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.step !== 9 || finishedRef.current) return false;
    finishedRef.current = true;
    Snd.cue('good');
    setCeleb(false);
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: { midpoints: count(s.mids), folds: count(s.creased), pairs: count(s.pairs), answered: 'half' },
      learned: LEARNED,
    });
    s.fb = { kind: 'good', key: 'mWell' };
    renderPanel();
    return true;
  };

  // ---------- agent control ----------
  const api: Record<string, any> = {
    start,
    next,
    undo,
    hint: hintFn,
    check,
    reset,
    replay,
    celebrate: openCeleb,
    finish,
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
  useEffect(() => {
    aliveRef.current = true;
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
      if (e.key === 'Escape' && celebRef.current) setCeleb(false);
    };
    window.addEventListener('message', onMsg);
    document.addEventListener('keydown', onKey);
    emit({ type: 'ready', toolId: TOOL_ID });
    emit({ type: 'state', state: snapRef.current() });
    return () => {
      aliveRef.current = false;
      window.removeEventListener('message', onMsg);
      document.removeEventListener('keydown', onKey);
      timersRef.current.forEach(clearTimeout);
      timersRef.current = [];
      bgRef.current.forEach(clearTimeout);
      bgRef.current = [];
      animsRef.current.length = 0;
      cancelAnimationFrame(rafRef.current);
    };
  }, []);
  useEffect(() => {
    emit({ type: 'state', state: snapRef.current() });
  }, [lang]);
  // the HTML re-measures the board right after it is un-hidden: do the same once the app screen is in the DOM
  const screen = screenRef.current;
  useEffect(() => {
    if (screen === 'app') bump();
  }, [screen]);
  useEffect(() => {
    const el = boardRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      if (screenRef.current === 'app') bump();
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);

  // ---------- pointer input ----------
  const toSvg = (e: any): P => {
    const svg = boardRef.current;
    const m = svg && svg.getScreenCTM();
    if (!svg || !m) return { x: 0, y: 0 };
    const pt = svg.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const r = pt.matrixTransform(m.inverse());
    return { x: r.x, y: r.y };
  };
  const onDown = (e: any) => {
    if (screenRef.current !== 'app') return;
    const p = toSvg(e);
    const n = S.current.step;
    if (n === 1) tapMidpoint(p);
    else if (n === 2) startFold(p, e);
    else if (n === 4) tapInvestigate(p);
    else if (n === 5) startDiag(p, e);
    else if (n === 6) tapTriangle(p);
  };
  const onMove = (e: any) => {
    const s = S.current;
    if (!s.drag) return;
    const p = toSvg(e);
    if (s.drag.type === 'fold') {
      s.fold[s.drag.c] = projU(s.drag.c, p);
      renderBoard();
    } else if (s.drag.type === 'diag') {
      s.drag.p = p;
      renderBoard();
    }
  };
  const onUp = (e: any) => {
    const s = S.current;
    if (!s.drag) return;
    if (s.drag.type === 'fold') endFold();
    else if (s.drag.type === 'diag') endDiag(toSvg(e));
  };
  const onCancel = () => {
    const s = S.current;
    if (s.drag && s.drag.type === 'fold') {
      const c = s.drag.c;
      s.drag = null;
      animFold([c], 0, 200);
    } else s.drag = null;
    renderBoard();
  };
  // one delegated click handler, as the HTML's document-level one
  const onRootClick = (e: any) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!b) return;
    const a = b.getAttribute('data-action');
    const s = S.current;
    if (a === 'primary') next();
    else if (a === 'reset') reset();
    else if (a === 'undo') undo();
    else if (a === 'check') {
      Snd.cue('click');
      check();
    } else if (a === 'hint') hintFn();
    else if (a === 'aux') {
      Snd.cue('click');
      s.showAux = !s.showAux;
      render();
    } else if (a === 'replay') replay();
    else if (a === 'mcq') {
      Snd.cue('click');
      answer(b.getAttribute('data-q'), b.getAttribute('data-v'));
    } else if (a === 'unfold') {
      if (animsRef.current.length) return;
      Snd.cue('whoosh');
      s.history.push({ step: 2, type: 'unfold' });
      animFold(CORNERS, 0, 800, () => {
        S.current.unfolded = true;
        Snd.cue('good');
        say('good', 'mUnfold');
        render();
      });
    } else if (a === 'equal') {
      Snd.cue('click');
      s.showEqual = !s.showEqual;
      render();
    } else if (a === 'areafold') {
      if (animsRef.current.length) return;
      Snd.cue('whoosh');
      const to = s.areaFolded ? 0 : 1;
      s.areaFolded = !s.areaFolded;
      renderPanel();
      animFold(CORNERS, to, 800, () => {
        if (to === 1) {
          Snd.cue('fit');
          say('', 'mAreaFold');
        }
        renderPanel();
      });
    }
  };

  // ---------- the board (the HTML's renderBoard, as elements in the same paint order) ----------
  if (screen === 'app') updateK();
  const st = S.current;
  const scene = () => {
    const s = st;
    const n = s.step;
    const aux = s.showAux;
    const g = geo.current;
    const { SO } = g;
    const L = labelKit(g);
    const h: any[] = [];
    const put = (x: any) => {
      if (Array.isArray(x)) x.forEach(put);
      else h.push(React.cloneElement(x, { key: h.length }));
    };
    const T2 = (p: P, str: string, cls: string, fill?: string, f?: number) => txt(p, str, cls, fill, g, f);

    if (n <= 2 && aux) {
      const ry = L.lblAt('P').y; // the ruler runs at the height of the P label, which it passes behind
      const c8 = t('cmN', { n: 8 });
      put(ln({ x: 100, y: ry }, { x: 500, y: ry }, '#9EA2C2', 1.2));
      put(ln({ x: 100, y: ry - 8 * SO }, { x: 100, y: ry + 8 * SO }, '#9EA2C2', 1.2));
      put(ln({ x: 500, y: ry - 8 * SO }, { x: 500, y: ry + 8 * SO }, '#9EA2C2', 1.2));
      put(L.knock({ x: 190, y: ry }, L.halfW(c8)));
      if (s.mids.P) put(L.knock({ x: 300, y: ry }, L.halfW('P', g.LF), g.LF));
      put(T2({ x: 190, y: ry }, c8, 'lbl muted'));
    }

    const poly: P[] = [];
    CORNERS.forEach((c) => {
      if (s.fold[c] > 0.002) {
        const g = foldGeom(c, s.fold[c]);
        poly.push(g.Ep, g.En);
      } else poly.push(PT[c]);
    });
    put(<polygon points={pts(poly)} fill="#fff" stroke="#C9CCE0" strokeWidth="1.6" strokeLinejoin="round" />);

    let regionFills = false;
    if (aux) {
      if (n === 6) {
        regionFills = true;
        CORNERS.forEach((c) => {
          const cid = 'c' + c;
          const iid = 'i' + c;
          let tt = cornerTri(c);
          put(tri(tt[0], tt[1], tt[2], s.pairs[c] ? PAIR_FILL[c] : s.sel === cid ? '#FFE7D4' : 'rgba(0,0,0,0)', s.sel === cid ? '#FF7212' : 'none', s.sel === cid ? { strokeWidth: 2.5 } : {}));
          tt = innerTri(c);
          put(tri(tt[0], tt[1], tt[2], s.pairs[c] ? PAIR_FILL[c] : s.sel === iid ? '#FFE7D4' : 'rgba(0,0,0,0)', s.sel === iid ? '#FF7212' : 'none', s.sel === iid ? { strokeWidth: 2.5 } : {}));
        });
      } else if (n === 7 && s.showEqual) {
        regionFills = true;
        CORNERS.forEach((c) => {
          let tt = cornerTri(c);
          put(tri(tt[0], tt[1], tt[2], PAIR_FILL[c]));
          tt = innerTri(c);
          put(tri(tt[0], tt[1], tt[2], PAIR_FILL[c]));
        });
      } else if (n === 8) {
        regionFills = true;
        CORNERS.forEach((c, i) => {
          const ai = Math.max(0, Math.min(1, s.fill - i));
          const ac = Math.max(0, Math.min(1, s.fill - 4 - i));
          let tt = innerTri(c);
          put(tri(tt[0], tt[1], tt[2], 'rgba(74,77,201,' + (0.55 * ai).toFixed(3) + ')'));
          tt = cornerTri(c);
          put(tri(tt[0], tt[1], tt[2], 'rgba(255,145,70,' + (0.45 * ac).toFixed(3) + ')'));
          if (ai > 0.5) {
            const ci = lerp(PT.O, lerp(PT[CM[c][0]], PT[CM[c][1]], 0.5), 0.55);
            put(T2(ci, String(i + 1), 'meas', '#3A3DB0'));
          }
          if (ac > 0.5) {
            const cc = lerp(PT[c], lerp(PT[CM[c][0]], PT[CM[c][1]], 0.5), 0.55);
            put(T2(cc, String(i + 5), 'meas', '#8A3D07'));
          }
        });
      } else if (n === 9) {
        regionFills = true;
        CORNERS.forEach((c) => {
          let tt = innerTri(c);
          put(tri(tt[0], tt[1], tt[2], 'rgba(74,77,201,.22)'));
          tt = cornerTri(c);
          put(tri(tt[0], tt[1], tt[2], 'rgba(255,145,70,.16)'));
        });
      }
    }
    if (n >= 3 && !regionFills) put(<polygon points={pts([PT.P, PT.Q, PT.R, PT.S])} fill={'rgba(74,77,201,' + (0.1 + 0.12 * s.flash).toFixed(3) + ')'} />);

    if (aux && n <= 2) {
      SIDES.forEach((sd) => {
        if (!s.mids[sd.m]) return;
        put(ticks(PT[sd.a], PT[sd.m], 1, '#FF7212', SO));
        put(ticks(PT[sd.m], PT[sd.b], 1, '#FF7212', SO));
      });
    }

    CORNERS.forEach((c) => {
      if (!s.creased[c]) return;
      const a = PT[CM[c][0]];
      const b = PT[CM[c][1]];
      if (n <= 2) put(ln(a, b, '#FF7212', 2.5, { strokeDasharray: '7 5' }));
      else {
        let w = 3 + 2 * s.flash;
        let col = '#4A4DC9';
        if (n === 4 && s.sides[c] && !s.ok.sides) {
          w = 4.5;
          col = '#3A3DB0';
        }
        put(ln(a, b, col, w));
      }
    });

    if (aux) {
      if (s.diags.PR > 0) put(ln(PT.P, lerp(PT.P, PT.R, s.diags.PR), '#3A3DB0', 2.4));
      if (s.diags.QS > 0) put(ln(PT.Q, lerp(PT.Q, PT.S, s.diags.QS), '#3A3DB0', 2.4));
      if (s.drag && s.drag.type === 'diag') put(ln(PT[s.drag.from], s.drag.p, '#FF7212', 2.4, { strokeDasharray: '6 5' }));
      if (s.diags.PR === 1 && s.diags.QS === 1 && n >= 5 && n !== 8) {
        if (n === 5 || n === 9) put(rightMark(PT.O, { x: 0, y: -1 }, { x: 1, y: 0 }, 14, '#3A3DB0', SO));
        put(<circle cx="300" cy="300" r={f1(4 * SO)} fill="#3A3DB0" />);
        let q1: P = { x: -1, y: 0 }; // O sits in the quadrant opposite the right-angle mark and the '4 cm' labels (upper left); in the match step, opposite that pair's mark
        let q2: P = { x: 0, y: -1 };
        if (n === 6 && s.lastPair) {
          q1 = unit(PT[CM[s.lastPair][0]], PT.O);
          q2 = unit(PT[CM[s.lastPair][1]], PT.O);
        }
        put(T2(L.wedge(PT.O, q1, q2, 4 * SO, 'O', g.LF), 'O', 'lbl v halo', undefined, g.LF));
        if (n === 5 && s.ok.diag) {
          const c4 = t('cmN', { n: 4 });
          // each '4 cm' stands beside its half-diagonal, clear of that line and of the crease on its other side (sliding toward O, where the triangle is wider)
          const W4 = L.halfW(c4);
          const H4 = L.halfH();
          const e4 = 2 * g.K + g.GAP;
          const cc4 = Math.SQRT2 * (g.GAP + 2.5 * g.K);
          const xt = 300 + e4 + W4;
          const yb = 300 - e4 - H4;
          const xb = 300 - e4 - W4;
          const yl = 300 + e4 + H4;
          put(T2({ x: xt, y: Math.max(200, xt + W4 + H4 - 200 + cc4) }, c4, 'meas', '#3A3DB0'));
          put(T2({ x: Math.min(400, 200 + yb - H4 - W4 - cc4), y: yb }, c4, 'meas', '#3A3DB0'));
          put(T2({ x: xb, y: Math.min(400, 500 - e4 - 2 * W4 - H4 - cc4) }, c4, 'meas', '#3A3DB0'));
          put(T2({ x: Math.max(200, yl + H4 + W4 - 200 + cc4), y: yl }, c4, 'meas', '#3A3DB0'));
        }
      }
    }

    if (n === 4 && aux) {
      CORNERS.forEach((c) => {
        if (!s.sides[c]) return;
        const c566 = t('cmN', { n: '5.66' });
        put(T2(L.sideLbl(c, c566), c566, 'meas', '#3A3DB0'));
      });
      MIDS.forEach((m) => {
        if (!s.angles[m]) return;
        const v = PT[m];
        const u1 = unit(v, PT[NB[m][0]]);
        const u2 = unit(v, PT[NB[m][1]]);
        put(rightMark(v, u1, u2, 16, '#3A3DB0', SO));
        put(T2(L.wedge(v, u1, u2, 16 * SO * Math.SQRT2, '90°'), '90°', 'meas', '#3A3DB0'));
        MC[m].forEach((pair) => {
          const ue = unit(v, PT[pair[0]]);
          const un = unit(v, PT[pair[1]]);
          put(arc(v, ue, un, 26, '#FF7212', SO));
          put(T2(L.wedge(v, ue, un, 26 * SO, '45°'), '45°', 'meas', '#C2560C'));
        });
      });
    }

    if (n === 6 && aux && s.lastPair) {
      const c = s.lastPair;
      const m1 = PT[CM[c][0]];
      const m2 = PT[CM[c][1]];
      const cp = PT[c];
      const o = PT.O;
      put(ln(cp, m1, '#FF7212', 3.2));
      put(ln(o, m2, '#FF7212', 3.2));
      put(ln(cp, m2, '#4A4DC9', 3.2));
      put(ln(o, m1, '#4A4DC9', 3.2));
      put(ticks(cp, m1, 1, '#FF7212', SO));
      put(ticks(o, m2, 1, '#FF7212', SO));
      put(ticks(cp, m2, 2, '#4A4DC9', SO));
      put(ticks(o, m1, 2, '#4A4DC9', SO));
      put(rightMark(cp, unit(cp, m1), unit(cp, m2), 14, '#1E2040', SO));
      put(rightMark(o, unit(o, m1), unit(o, m2), 14, '#1E2040', SO));
    }

    CORNERS.forEach((c) => {
      const u = s.fold[c];
      if (u <= 0.002) return;
      const g = foldGeom(c, u);
      let fill = '#FFE1C7';
      let edge = '#EFA66E';
      if (n === 7 && s.showEqual) {
        fill = PAIR_FILL[c];
        edge = PAIR_EDGE[c];
      }
      put(tri(g.Ep, g.X, g.En, fill, edge, { strokeWidth: 1.5, opacity: '.96' }));
      const dragging = s.drag && s.drag.type === 'fold' && s.drag.c === c;
      if (dragging) {
        const near = Math.abs(u - 1) <= 0.1;
        put(ln(g.Ep, g.En, near ? '#1E9E62' : '#FF7212', 3, { strokeDasharray: '8 5' }));
        put(<circle cx={f1(g.Ep.x)} cy={f1(g.Ep.y)} r={f1(5 * SO)} fill={near ? '#1E9E62' : '#FF7212'} />);
        put(<circle cx={f1(g.En.x)} cy={f1(g.En.y)} r={f1(5 * SO)} fill={near ? '#1E9E62' : '#FF7212'} />);
      }
    });

    if (n >= 7 && CORNERS.some((c) => s.fold[c] > 0.002)) put(<polygon points={pts([PT.P, PT.Q, PT.R, PT.S])} fill="none" stroke="#3A3DB0" strokeWidth="2" strokeDasharray="6 5" />);

    MIDS.forEach((m) => {
      if (!s.mids[m]) return;
      const col = n <= 2 ? '#FF7212' : '#3A3DB0';
      if (n === 5 && s.pending === m) put(<circle cx={PT[m].x} cy={PT[m].y} r={f1(15 * SO)} fill="none" stroke="#FF7212" strokeWidth="2.5" />);
      put(<circle cx={PT[m].x} cy={PT[m].y} r={f1(6.5 * SO)} fill={col} stroke="#fff" strokeWidth="2" />);
    });

    if (n === 1 && s.miss) {
      const mp = s.miss.p;
      const sd = s.miss.side;
      const a = PT[sd.a];
      const b = PT[sd.b];
      const out = ({ P: { x: 0, y: -1 }, Q: { x: 1, y: 0 }, R: { x: 0, y: 1 }, S: { x: -1, y: 0 } } as Record<string, P>)[sd.m];
      put(<circle cx={f1(mp.x)} cy={f1(mp.y)} r={f1(7 * SO)} fill="#fff" stroke="#C24716" strokeWidth="2.5" />);
      const inw = { x: -out.x, y: -out.y }; // inside the paper: it has the room, the ruler and the board edge do not
      const us = unit(a, b);
      // centred on its part; if the part is too short to leave room beside the circle, it stands below the circle
      ([[s.miss.l1, -1, a], [s.miss.l2, 1, b]] as any[]).forEach((q) => {
        const Lt = t('cmN', { n: q[0] });
        const len = dist(mp, q[2]);
        const half = Math.max(0, Math.min(len / 2, len - L.reach(us, Lt) - g.GAP - g.K));
        const beside = half >= 7 * SO + L.reach(us, Lt) + g.GAP;
        put(T2(L.placeAt(vadd(mp, us, q[1] * half), inw, beside ? g.K : 7 * SO, Lt), Lt, 'meas', '#C24716'));
      });
    }

    if (n === 2 && !s.unfolded) {
      CORNERS.forEach((c) => {
        if (s.creased[c]) return;
        if (s.drag && s.drag.type === 'fold' && s.drag.c === c) return;
        const p = PT[c];
        const u = unit(p, PT.O);
        put(<circle cx={p.x} cy={p.y} r={f1(15 * SO)} fill="rgba(255,114,18,.12)" stroke="#FF7212" strokeWidth="2" />);
        const tip = vadd(p, u, 36 * SO);
        const l1 = vadd(p, u, 22 * SO);
        put(ln(l1, tip, '#FF7212', 2, { strokeDasharray: '3 4' }));
      });
    }

    CORNERS.forEach((c) => put(T2(L.lblAt(c), c, 'lbl muted', undefined, g.LF)));
    if (n >= 3) MIDS.forEach((m) => put(T2(L.lblAt(m), m, 'lbl v', undefined, g.LF)));
    else if (n >= 1)
      MIDS.forEach((m) => {
        if (s.mids[m]) put(T2(L.lblAt(m), m, 'lbl v', undefined, g.LF));
      });
    return h;
  };
  const boardCls = st.step === 1 ? 'c-tap' : st.step === 2 && !st.unfolded ? 'c-grab' : st.step >= 4 && st.step <= 6 ? 'c-point' : '';

  // ---------- the right panel (the HTML's panelHTML) ----------
  const mcq = (key: string) => {
    const Q = MCQ[key];
    const done = !!st.ok[key];
    const wr = st.wrong[key] || [];
    return [
      <p className="q" key={'q' + key}>
        {t('q_' + key)}
      </p>,
      <div className="opts" key={'o' + key}>
        {Q.opts.map((o, i) => {
          let cls = 'opt';
          if (done && o === Q.a) cls += ' right';
          else if (wr.indexOf(o) >= 0) cls += ' wrong';
          return (
            <button key={o} className={cls} type="button" data-action="mcq" data-q={key} data-v={o} disabled={done}>
              {t('o_' + key + '_' + i)}
            </button>
          );
        })}
      </div>,
    ];
  };
  const panelNodes = () => {
    const s = st;
    const n = s.step;
    const P: any[] = [];
    const put = (x: any) => {
      if (Array.isArray(x)) x.forEach(put);
      else P.push(React.cloneElement(x, { key: P.length }));
    };
    put(
      <div>
        <div className="kick">{t('kick', { n: GROUP[n], name: t('g' + GROUP[n]) })}</div>
      </div>,
    );
    put(<h2>{t('ti' + n)}</h2>);
    if (n === 1) {
      put(<p className="prompt">{t('p1')}</p>);
      put(
        <div className="count">
          {t('cMid') + ' '}
          <b>{count(s.mids) + ' / 4'}</b>
        </div>,
      );
    }
    if (n === 2) {
      if (!allCreased()) {
        put(<p className="prompt">{t('p2a')}</p>);
        put(
          <div className="count">
            {t('cFold') + ' '}
            <b>{count(s.creased) + ' / 4'}</b>
          </div>,
        );
      } else if (!s.unfolded) {
        put(<p className="prompt">{t('p2b')}</p>);
        put(
          <div className="row">
            <button className="btn accent" type="button" data-action="unfold">
              {t('unfoldBtn')}
            </button>
          </div>,
        );
      } else put(<p className="prompt">{t('p2c')}</p>);
    }
    if (n === 3) {
      put(<p className="prompt">{t('p3')}</p>);
      put(mcq('shape'));
    }
    if (n === 4) {
      if (!s.ok.sides) {
        put(<p className="prompt">{t('p4a')}</p>);
        put(
          <div className="count">
            {t('cSides') + ' '}
            <b>{count(s.sides) + ' / 4'}</b>
          </div>,
        );
        if (count(s.sides) === 4) put(mcq('sides'));
      } else {
        put(<p className="prompt">{t('p4b')}</p>);
        put(
          <div className="count">
            {t('cAngles') + ' '}
            <b>{count(s.angles) + ' / 4'}</b>
          </div>,
        );
        if (count(s.angles) === 4) put(mcq('angles'));
      }
    }
    if (n === 5) {
      const d = (s.diags.PR === 1 ? 1 : 0) + (s.diags.QS === 1 ? 1 : 0);
      if (d < 2) {
        put(<p className="prompt">{t('p5a')}</p>);
        put(
          <div className="count">
            {t('cDiag') + ' '}
            <b>{d + ' / 2'}</b>
          </div>,
        );
      } else {
        put(<p className="prompt">{t('p5b')}</p>);
        put(mcq('diag'));
      }
    }
    if (n === 6) {
      put(<p className="prompt">{t('p6')}</p>);
      put(
        <div className="count">
          {t('cPairs') + ' '}
          <b>{count(s.pairs) + ' / 4'}</b>
        </div>,
      );
      const found = CORNERS.filter((c) => s.pairs[c]);
      if (found.length) {
        put(
          <div className="pairs">
            {found.map((c) => (
              <div className="pair" key={c}>
                <span className="chip" style={{ background: PAIR_FILL[c], border: '2px solid ' + PAIR_EDGE[c] }}></span>
                {triName(c) + ' ≅ ' + innerName(c)}
              </div>
            ))}
          </div>,
        );
      }
      if (s.lastPair) {
        const c = s.lastPair;
        const m1 = CM[c][0];
        const m2 = CM[c][1];
        put(
          <div className="detail">
            <div className="ln">
              <span className="bar" style={{ background: '#FF7212' }}></span>
              {t('dl', { x: c + m1 + ' = O' + m2 })}
            </div>
            <div className="ln">
              <span className="bar" style={{ background: '#4A4DC9' }}></span>
              {t('dl', { x: c + m2 + ' = O' + m1 })}
            </div>
            <div className="ln">
              <span className="bar" style={{ background: '#1E2040' }}></span>
              {'∠' + c + ' = ∠O = 90°'}
            </div>
            <div className="res">{t('sas', { a: triName(c), b: innerName(c) })}</div>
          </div>,
        );
      }
    }
    if (n === 7) {
      put(
        <div className="row">
          <button className="toggle" type="button" data-action="equal" aria-pressed={s.showEqual ? 'true' : 'false'}>
            <span className="sw"></span>
            {t('eqToggle')}
          </button>
          <button className="btn" type="button" data-action="areafold">
            {t(s.areaFolded ? 'areaUnfold' : 'areaFold')}
          </button>
        </div>,
      );
      put(mcq('area'));
    }
    if (n === 8) {
      const k = Math.floor(s.fill + 1e-6);
      put(<p className="prompt">{t('p8')}</p>);
      put(
        <div className="areas">
          <div className="arow">
            <div className="nm">
              {t('origSq')}
              <span>{s.fillDone ? t('aFull') : t('nTri', { n: Math.min(k, 8) })}</span>
            </div>
            <div className="cells">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((i) => (
                <div key={i} className={'cell ' + (i < k ? (i < 4 ? 'on-i' : 'on-c') : '')}></div>
              ))}
            </div>
          </div>
          <div className="arow">
            <div className="nm">
              PQRS
              <span>{s.fillDone ? t('aHalf') : t('nTri', { n: Math.min(k, 4) })}</span>
            </div>
            <div className="cells">
              {[0, 1, 2, 3, 4, 5, 6, 7].map((j) => (
                <div key={j} className={'cell ' + (j >= 4 ? 'ghost' : j < k ? 'on-i' : '')}></div>
              ))}
            </div>
          </div>
        </div>,
      );
    }
    if (n === 9) {
      put(
        <div className="result">
          <div className="calc">4 ÷ 8 = ½</div>
          <p className="final">{t('final')}</p>
        </div>,
      );
    }
    if (s.fb) put(<div className={'fb ' + (s.fb.kind || '')}>{t(s.fb.key, s.fb.vars)}</div>);
    if (s.hint > 0) {
      const hk = hintKey();
      const cnt = HCOUNT[hk] || 0;
      const i2 = Math.min(s.hint, cnt) - 1;
      if (i2 >= 0)
        put(
          <div className="hint">
            <b>{t(cnt > 1 ? 'hintOf' : 'hint1', { i: i2 + 1, n: cnt })}</b>
            {' ' + t('h' + hk + '_' + i2)}
          </div>,
        );
    }
    return P;
  };

  // panelSig changes whenever the panel CONTENT changes; the panel is rebuilt from scratch then (the HTML replaces its innerHTML), so no CSS
  // transition (the toggle's knob) carries over from the previous content into the next fit; the box size only re-fits.
  const panelSig = [
    lang,
    screen,
    st.step,
    st.fb ? st.fb.kind + ':' + st.fb.key + ':' + JSON.stringify(st.fb.vars || {}) : '',
    st.hint,
    count(st.mids),
    count(st.creased),
    st.unfolded ? 1 : 0,
    JSON.stringify(st.ok),
    JSON.stringify(st.wrong),
    count(st.sides),
    count(st.angles),
    st.diags.PR === 1 ? 1 : 0,
    st.diags.QS === 1 ? 1 : 0,
    count(st.pairs),
    st.lastPair,
    st.showEqual ? 1 : 0,
    st.areaFolded ? 1 : 0,
    Math.floor(st.fill + 1e-6),
    st.fillDone ? 1 : 0,
    finishedRef.current ? 1 : 0,
  ].join('|');
  const panelRef = useFitPanel(panelSig + '|' + Math.round(W) + 'x' + Math.round(H), F.roomy, '');

  // ---------- chrome ----------
  const n9 = st.step === 9;
  const finishedNow = finishedRef.current;
  const pbDisabled = n9 ? finishedNow : !isComplete(st.step);
  const gShown = GROUP[st.step] || 1;
  const stepLis = [1, 2, 3, 4, 5].map((i) => {
    const cur = i === gShown && !n9;
    const done = i < gShown || n9;
    return (
      <li key={i} className={cur ? 'cur' : done ? 'done' : ''}>
        <b>{done ? '\u2713' : String(i)}</b>
        <span>{t('g' + i)}</span>
      </li>
    );
  });
  const confetti = (() => {
    const cols = ['#4A4DC9', '#FF7212', '#1E9E62', '#533086', '#FC9145', '#D63A3A'];
    const out: any[] = [];
    // the HTML's CSS `fall` loop (translateY 420px + rotate 540deg + opacity .9, linear, forever), drawn by framer-motion instead
    for (let i = 0; i < 26; i++)
      out.push(
        <motion.i
          key={i}
          style={{ left: ((i * 37) % 100) + '%', background: cols[i % 6], animation: 'none' }}
          initial={{ y: 0, rotate: 0, opacity: 1 }}
          animate={{ y: 420, rotate: 540, opacity: 0.9 }}
          transition={{ duration: 2.2 + (i % 5) * 0.35, delay: ((i * 13) % 20) / 10, repeat: Infinity, ease: 'linear' }}
        ></motion.i>,
      );
    return out;
  })();
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');

  return (
    <div
      ref={rootRef}
      className={cls}
      onClick={onRootClick}
      style={{
        // the mandatory root-sizing recipe (all four lines) + the units the converted CSS needs
        width: '100%',
        height: 'auto',
        minHeight: '100%',
        maxHeight: 'calc(100dvh - 32px)',
        alignSelf: 'stretch',
        position: 'relative',
        fontFamily: FONT,
        lineHeight: 'normal', // the HTML body sets none (UA 'normal'); the host page's Tailwind preflight would inherit 1.5
        ['--vw' as any]: W / 100 + 'px',
        ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px',
        ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{CSS}</style>
      <div className={'app' + (screen === 'start' ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {screen === 'app' ? stepLis : null}
            </ol>
            <button
              className="ibtn"
              id="sndBtn"
              type="button"
              aria-label={sound ? t('soundOn') : t('soundOff')}
              aria-pressed={sound}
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

        <section className="start" id="start" aria-label={t('startAria')} hidden={screen !== 'start'}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art">
              <svg viewBox="0 0 330 216" role="img" aria-label={t('artLabel')}>
                <g fill="#CDD0E6">
                  <circle cx="30" cy="30" r="2" />
                  <circle cx="30" cy="100" r="2" />
                  <circle cx="30" cy="170" r="2" />
                  <circle cx="300" cy="100" r="2" />
                  <circle cx="300" cy="170" r="2" />
                </g>
                <polygon points="90,36 240,36 240,186 90,186" fill="#fff" stroke="#C9CCE0" strokeWidth="3" strokeLinejoin="round" />
                <g fill="#1E2040" stroke="#fff" strokeWidth="2.5">
                  <circle cx="90" cy="36" r="6.5" />
                  <circle cx="240" cy="36" r="6.5" />
                  <circle cx="240" cy="186" r="6.5" />
                  <circle cx="90" cy="186" r="6.5" />
                </g>
                <g fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans','Noto Sans Devanagari','Noto Sans Gujarati',Arial,sans-serif" fontSize="20" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central">
                  <text x="72" y="20">A</text>
                  <text x="258" y="20">B</text>
                  <text x="258" y="204">C</text>
                  <text x="72" y="204">D</text>
                  <text x="165" y="111" fontSize="24" fill="#666985">
                    {t('cmN', { n: 8 })}
                  </text>
                </g>
                <g transform="translate(292 44)">
                  <circle r="21" fill="#fff" stroke="#E1E3F1" strokeWidth="3" />
                  <text fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" fontSize="22" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central">
                    ½?
                  </text>
                </g>
              </svg>
            </div>
            <p className="s-tag">{t('startTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={start}>
              {t('startBtn')}
            </button>
          </div>
        </section>

        <main id="main" hidden={screen !== 'app'}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef as any}>
            <div className="pin" key={panelSig}>
              {screen === 'app' ? panelNodes() : null}
            </div>
          </aside>
          <div className="stage">
            <svg
              id="board"
              ref={boardRef}
              className={boardCls}
              viewBox="30 30 540 540"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={t('boardLabel')}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
            >
              <defs>
                <pattern id="grid" width="50" height="50" patternUnits="userSpaceOnUse" x="0" y="0">
                  <circle cx="0" cy="0" r="2.2" fill="#CDD0E6" />
                  <circle cx="50" cy="0" r="2.2" fill="#CDD0E6" />
                  <circle cx="0" cy="50" r="2.2" fill="#CDD0E6" />
                  <circle cx="50" cy="50" r="2.2" fill="#CDD0E6" />
                </pattern>
              </defs>
              <rect x="-200" y="-200" width="1000" height="1000" fill="url(#grid)" />
              <g id="scene">{screen === 'app' ? scene() : null}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={screen !== 'app'}>
          <button className={'btn primary' + (pbDisabled ? '' : ' nudge')} data-action="primary" id="primaryBtn" type="button" aria-disabled={pbDisabled ? 'true' : 'false'}>
            <span className="tx" id="primaryTx">
              {n9 ? (finishedNow ? t('finished') : t('finish')) : t('next')}
            </span>
          </button>
          <button className="btn" data-action="undo" id="undoBtn" type="button" aria-label={t('undo')} aria-disabled={uiRef.current.undo ? 'false' : 'true'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M5 3 2 6l3 3" />
              <path d="M2 6h7.5a4 4 0 0 1 0 8H7" />
            </svg>
            <span className="tx">{t('undo')}</span>
          </button>
          <button className="btn" data-action="hint" type="button" aria-label={t('hint')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" />
              <path d="M6 14.5h4" />
            </svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className={'btn check' + (isComplete(st.step) && st.step !== 9 ? ' ready' : '')} data-action="check" id="checkBtn" type="button" aria-label={t('check')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8">
              <path d="m3 8.5 3 3 7-7" />
            </svg>
            <span className="tx">{t('check')}</span>
          </button>
          <button className="btn" data-action="aux" id="auxBtn" type="button" aria-label={st.showAux ? t('hideC') : t('showC')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M1 8s2.5-5 7-5 7 5 7 5-2.5 5-7 5-7-5-7-5Z" />
              <circle cx="8" cy="8" r="2" />
            </svg>
            <span className="tx" id="auxTxt">
              {st.showAux ? t('hideC') : t('showC')}
            </span>
          </button>
          <button className="btn" data-action="replay" type="button" aria-label={t('replay')}>
            <svg viewBox="0 0 16 16" fill="currentColor">
              <path d="M4 2.5v11l9-5.5z" />
            </svg>
            <span className="tx">{t('replay')}</span>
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
          <div className="cf" id="cf" aria-hidden="true">
            {confetti}
          </div>
          <div className="band">
            <div className="badge2">
              <svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round">
                <path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" />
              </svg>
            </div>
            <div>
              <h2 id="cTitle">{t('cTitle')}</h2>
              <p>{t('cSub')}</p>
            </div>
          </div>
          <p className="msg">{t('cMsg')}</p>
          <ul className="recap">
            <li>
              <b>{'\u2713'}</b>
              {t('r1')}
            </li>
            <li>
              <b>{'\u2713'}</b>
              {t('r2')}
            </li>
            <li>
              <b>{'\u2713'}</b>
              {t('r3')}
            </li>
            <li>
              <b>{'\u2713'}</b>
              {t('r4')}
            </li>
          </ul>
          <p className="tag">{t('cTag')}</p>
          <button className="btn primary" id="celebFinish" type="button" ref={finBtnRef} onClick={() => finish()}>
            {t('finish')}
          </button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
