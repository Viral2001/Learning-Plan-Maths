// STD 8 MATHS SHELL KIT — `cp` it into the slot as <slot>.tsx, set TOOL_ID to the folder name, then add the tool. Rules: docs/STD_8_MATHS_TOOL_PROMPT.md
// ==== API (read THIS header only; the rest is implementation — never retype or reformat it) ====
// Imports: react, framer-motion, lucide-react ONLY. No React.useLayoutEffect(missing from the live CV compiler).
// Consts: TOOL_ID (= folder name), DONE_ID, FONT (Latin + Devanagari + Gujarati), PANEL_FILL = 0.8.
// Helpers: emit(msg) -> parent.postMessage · type Lang = 'en'|'hi'|'gu' · normLang(l) · clamp(v,a,b)
//   pushState(snapshot)        set window.toolState + emit {type:'tool:state',state}; call after EVERY change
//   useHighlight(rootRef)      tool:highlight {region} -> pulses the root's [data-region=region] (.hl, 1.5 s)
//   useBox() -> {ref,W,H}      measured mount box; put ref on the root
//   frameOf(W,H) -> {short,portrait,roomy,mid,land,u,pf,g}   root classes = 'tp' + the true flags
//   useFitPanel(sig,roomy,listSel) -> panelRef   zooms the right panel to fill 80%; change sig when its content changes
//   Snd.cue(name,arg?) · Snd.set(on)   cues: click tap draw place snap count good bad hint undo reset start stage whoosh fit win finish
// CSS (string, all :where(.tp)-scoped): shell .tp .app .stage .panel .ttl .kick .prompt .q .tx; start .start .scard .s-art .s-title
//   .s-tag .s-btn .at-start .ready; buttons .btn .primary .accent .check .ibtn .nudge (min 44px); answers .opt .opts .entry .in1
//   .slots .seg .stp .toggle .sw .keys .k-sqrt .stepper .chip2 .pend .pin .row .count; feedback .fb .good .wrong .warn .hint .work
//   .result .read .range .final .done; lists .steps .chain .num .wl .trk .trow .mil .dots .tag2 .more .logh .cur .calc .hr .right;
//   finish .celeb .ccard .band .badge2 .msg .recap .tag .cf; cursors .c-grab .c-point .c-tap; region pulse .hl.
//   Frame classes .short .portrait .roomy .mid .land. Board vars --sea --grid --slab --slabS; result gradient --g1 --g2.
// Tool CSS goes in your own `const TOOL_CSS`; render <style>{CSS + TOOL_CSS}</style>. Footer order: Next · Hint · Check · Reset.
// ==== END OF API ====
import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Coupon Stacker (Pattern A): the second percentage is taken from a price that has already shrunk. The AI peels coupons onto a cake tag; the 100% scale slides onto the shorter bar.

const TOOL_ID = 'M4.S23.T23.C216.2D1'; // e.g. M1.S2.T2.C5.2D1 — must equal the folder name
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
  --g1:#2F6FB3; --g2:#FC9145;
  --ink:#1E2040; --muted:#666985; --line:#E1E3F1; --dot:#CDD0E6; --bg:#F4F5FB; --surface:#FFFFFF;
  --good:#1E9E62; --good-soft:rgba(30,158,98,.10); --warn:#C24716; --warn-soft:#FDECE3; --bad:#D63A3A;
  --sea:#DCEAF7; --grid:#C3D6EA; --slab:#FFF3EA; --slabS:#FFD9BF;
  box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);}
:where(.tp) [hidden]{display:none!important}
:where(.tp),:where(.tp) *{box-sizing:border-box}
:where(.tp){height:100%;margin:0}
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
:where(.tp) .stage{order:1;position:relative;min-height:0;min-width:0;background:var(--bg)}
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
:where(.tp) .opt{text-align:left;min-height:44px;padding:7px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font-size:14px;font-weight:600;color:var(--ink);cursor:pointer}
:where(.tp) .opt:hover:not(:disabled){border-color:var(--primary)}
:where(.tp) .opt.wrong{border-color:#F2B79B;background:var(--warn-soft);color:var(--warn)}
:where(.tp) .opt.right{border-color:var(--good);background:var(--good-soft);color:var(--good)}
:where(.tp) .opt:disabled{cursor:default}
:where(.tp) .fb{padding:9px 12px;border-radius:10px;border-left:4px solid var(--primary);font-size:13.5px;line-height:1.45;background:rgba(74,77,201,.08)}
:where(.tp) .fb.good{background:var(--good-soft);border-color:var(--good)}
:where(.tp) .fb.warn{background:rgba(214,58,58,.09);border-color:#D63A3A}
:where(.tp) .hint{padding:9px 12px;border-radius:10px;border-left:4px solid var(--accent);font-size:13.5px;line-height:1.45;background:rgba(255,114,18,.10)}
:where(.tp) .hint b{font-weight:600}
:where(.tp) .btn{font:inherit;font-size:14px;font-weight:600;min-height:44px;padding:9px 16px;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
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
:where(.tp) .result{border-radius:14px;padding:12px 14px;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff;display:grid;gap:6px}
:where(.tp) .result .calc{font-size:clamp(20px,calc(2*var(--vw)),26px);font-weight:700;text-align:center;padding:2px 0}
:where(.tp) .result .final{margin:0;font-size:14px;line-height:1.45}
:where(.tp) .entry{display:flex;gap:8px;align-items:stretch}
:where(.tp) .entry input{flex:0 1 auto;width:5.5em;min-width:4em;font:inherit;font-size:18px;font-weight:600;font-variant-numeric:tabular-nums;padding:6px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
:where(.tp) .entry .btn{flex:0 0 auto}
:where(.tp) .seg{display:flex;flex-wrap:wrap;border:2px solid var(--line);border-radius:14px;overflow:hidden;width:max-content;max-width:100%}
:where(.tp) .seg button{flex:1 1 auto;font:inherit;font-size:14px;font-weight:700;min-height:44px;padding:8px 14px;border:0;background:var(--surface);color:var(--ink);cursor:pointer;white-space:nowrap}
:where(.tp) .seg button+button{box-shadow:-2px 0 0 var(--line),0 -2px 0 var(--line)}
:where(.tp) .seg button[aria-pressed="true"]{background:var(--primary);color:#fff}
:where(.tp) .seg button:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
:where(.tp) .stp{display:inline-flex;align-items:center;border:2px solid var(--line);border-radius:12px;background:var(--surface)}
:where(.tp) .stp button{font:inherit;font-size:20px;font-weight:700;width:44px;height:44px;border:0;background:none;color:var(--primary-ink);cursor:pointer;padding:0}
:where(.tp) .stp button:focus-visible{outline:3px solid var(--accent);outline-offset:-3px;border-radius:10px}
:where(.tp) .stp b{min-width:2.2em;text-align:center;font-size:18px;font-variant-numeric:tabular-nums}
@keyframes hlp{0%,100%{filter:none}50%{filter:drop-shadow(0 0 6px #FF7212) drop-shadow(0 0 2px #FF7212)}}
:where(.tp) .hl{animation:hlp .5s ease-in-out 3}
@media (prefers-reduced-motion:reduce){:where(.tp) .hl{animation:none;filter:drop-shadow(0 0 4px #FF7212)}}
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
:where(.tp.roomy) .opt,:where(.tp.roomy) .toggle{font-size:var(--pf)}
:where(.tp.roomy) .opt{padding:calc(var(--pf)*.4) calc(var(--pf)*.8)}
:where(.tp.roomy) .entry input,:where(.tp.roomy) .in1,:where(.tp.roomy) .slots input{font-size:calc(var(--pf)*1.2);padding:calc(var(--pf)*.3) calc(var(--pf)*.7)}
:where(.tp.roomy) .panel .btn{font-size:var(--pf);padding:calc(var(--pf)*.4) var(--pf)}
:where(.tp.roomy) .fb,:where(.tp.roomy) .hint,:where(.tp.roomy) .work{font-size:calc(var(--pf)*.92);line-height:1.4}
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

// ---- host link (rules §9): window.toolState + tool:state out, tool:highlight in ----
// Call pushState(snapshot()) after every change. useHighlight(rootRef) pulses the root's [data-region] for 1.5 s.
const pushState = (s: any) => { (window as any).toolState = s; emit({ type: 'tool:state', state: s }); };
function useHighlight(rootRef: { current: HTMLElement | null }) {
  useEffect(() => {
    let t = 0 as any;
    const on = (e: MessageEvent) => {
      const m: any = e.data;
      if (!m || m.type !== 'tool:highlight' || typeof m.region !== 'string' || !/^[a-z_]+$/.test(m.region)) return;
      const els = rootRef.current ? Array.from(rootRef.current.querySelectorAll('[data-region="' + m.region + '"]')) : [];
      els.forEach((el) => { el.classList.remove('hl'); void (el as any).getBoundingClientRect(); el.classList.add('hl'); });
      clearTimeout(t); t = setTimeout(() => els.forEach((el) => el.classList.remove('hl')), 1500);
    };
    window.addEventListener('message', on);
    return () => { window.removeEventListener('message', on); clearTimeout(t); };
  }, []);
}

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
  let ctx: any = null, master: any = null, on = true;
  const A = () => {
    if (!on) return null;
    try {
      if (!ctx) {
        const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (!AC) return null;
        ctx = new AC(); master = ctx.createGain(); master.gain.value = 0.8; master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch { return null; }
  };
  const tone = (f: number, t: number, d: number, type?: string, v?: number, f2?: number) => {
    const c = A(); if (!c) return;
    const o = c.createOscillator(), g = c.createGain(), t0 = c.currentTime + t;
    o.type = type || 'sine'; o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v || 0.15, t0 + 0.012); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g); g.connect(master); o.start(t0); o.stop(t0 + d + 0.03);
  };
  const sweep = (d: number, v: number, f1: number, f2: number) => {
    const c = A(); if (!c) return;
    const n = Math.floor(c.sampleRate * d), buf = c.createBuffer(1, n, c.sampleRate), ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource(), fl = c.createBiquadFilter(), g = c.createGain(), t0 = c.currentTime;
    s.buffer = buf; fl.type = 'bandpass'; fl.Q.value = 2.2;
    fl.frequency.setValueAtTime(f1, t0); fl.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(0.0001, t0); g.gain.exponentialRampToValueAtTime(v, t0 + d * 0.35); g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    s.connect(fl); fl.connect(g); g.connect(master); s.start(t0);
  };
  const run = (fs: number[], gap: number, d: number, v: number, type?: string) => fs.forEach((f, i) => tone(f, i * gap, d, type || 'sine', v));
  const cues: Record<string, (a?: any) => void> = {
    click: () => tone(880, 0, 0.05, 'triangle', 0.1),
    tap: () => tone(660, 0, 0.07, 'sine', 0.13),
    draw: () => tone(360, 0, 0.16, 'sine', 0.14, 820),
    place: () => { tone(210, 0, 0.11, 'sine', 0.2, 120); tone(520, 0, 0.04, 'triangle', 0.06); },
    snap: () => tone(1250, 0, 0.05, 'sine', 0.08),
    count: (i?: number) => tone(520 + 55 * (i || 0), 0, 0.09, 'triangle', 0.13),
    good: () => { tone(523, 0, 0.12, 'sine', 0.15); tone(784, 0.09, 0.2, 'sine', 0.15); },
    bad: () => { tone(190, 0, 0.13, 'sawtooth', 0.06); tone(150, 0.11, 0.17, 'sawtooth', 0.06); },
    hint: () => { tone(1047, 0, 0.35, 'sine', 0.09); tone(1568, 0.02, 0.3, 'sine', 0.05); },
    undo: () => tone(520, 0, 0.12, 'triangle', 0.11, 300),
    reset: () => { tone(600, 0, 0.09, 'triangle', 0.11); tone(450, 0.09, 0.09, 'triangle', 0.11); tone(320, 0.18, 0.12, 'triangle', 0.11); },
    start: () => run([392, 523, 659, 784], 0.07, 0.16, 0.13),
    stage: () => run([523, 659, 784, 1047], 0.08, 0.22, 0.13),
    whoosh: () => sweep(0.55, 0.12, 300, 2200),
    fit: () => { tone(880, 0, 0.4, 'sine', 0.11); tone(1320, 0, 0.3, 'sine', 0.07); },
    win: () => { run([523, 659, 784, 1047, 1319], 0.09, 0.3, 0.13); tone(2093, 0.45, 0.5, 'sine', 0.05); },
    finish: () => { run([392, 523, 659, 784, 1047], 0.08, 0.25, 0.13); run([523, 659, 784, 1047, 1319, 1568], 0.11, 0.55, 0.07, 'triangle'); },
  };
  return { cue: (n: string, a?: any) => { try { if (cues[n]) cues[n](a); } catch {} }, set: (v: boolean) => { on = !!v; } };
})();

// ======================= the tool: Coupon Stacker (Pattern A, the AI drives) =======================
// Nine beats = the plan's eight teaching steps, with step 4 split into ask + answer.
// Every beat's resting board is a pure function of the beat index (beatScene); beatSeq plays the
// animation that leads into it. The AI verbs edit the scene off-script.
const BEAT_IDS = ['set', 'coupon30', 'relabel', 'ask_base', 'ans_base', 'coupon20', 'compare', 'swap', 'multipliers'];
const STEP_OF = [1, 2, 3, 4, 4, 5, 6, 7, 8];
const LAST = BEAT_IDS.length - 1;
const STACK = [30, 20, 50]; // peeled in this order; 50 is Cakify's single coupon
const SLOT: Record<number, number> = { 50: 0, 20: 1, 30: 2 }; // pile position, 2 = front
const CMP_PCT = 50;
type Scene = { price0: number; coupons: number[]; based: number; ghost: boolean; ask: boolean; hl: boolean; cmp: number; mult: number; mOrder: number[] | null; dip: boolean };
const BASE0: Scene = { price0: 200, coupons: [], based: 0, ghost: false, ask: false, hl: false, cmp: 0, mult: 0, mOrder: null, dip: false };
const beatScene = (i: number): Scene => {
  const b: Scene = { ...BASE0 };
  if (i >= 1) { b.coupons = [30]; b.ghost = true; }
  if (i >= 2) b.based = 1;
  if (i === 3) b.ask = true;
  if (i === 4) b.hl = true;
  if (i >= 5) { b.coupons = [30, 20]; b.based = 2; }
  if (i >= 6) b.cmp = 2;
  if (i >= 7) b.coupons = [20, 30];
  if (i >= 8) { b.mult = 4; b.mOrder = [30, 20]; }
  return b;
};
// the animation into beat i: [ms, scene] steps (first = where it starts), then settle at `end`
const beatSeq = (i: number): { steps: [number, Scene][]; end: number } => {
  const B = beatScene(i);
  const P = beatScene(Math.max(0, i - 1));
  const slide = (from: Scene, at: number, based: number, to?: Scene): [number, Scene][] => [
    [at, { ...from, dip: true }],
    [at + 250, { ...from, based, dip: true }],
    [at + 900, to || { ...from, based, dip: false }],
  ];
  if (i === 1) return { steps: [[0, P], [60, B]], end: 1500 };
  if (i === 2) return { steps: [[0, P], ...slide(P, 60, 1, B)], end: 1250 };
  if (i === 5) {
    const B2 = beatScene(2), a = { ...B2, coupons: [30, 20] };
    return { steps: [[0, B2], [60, a], ...slide(a, 1350, 2, B)], end: 2550 };
  }
  if (i === 6) return { steps: [[0, P], [60, { ...P, cmp: 1 }], [800, B]], end: 2300 };
  if (i === 7) {
    const c0 = { ...P, coupons: [], based: 0, ghost: false };
    const c1 = { ...c0, coupons: [20], ghost: true };
    const c2 = { ...c1, based: 1, coupons: [20, 30] };
    return { steps: [[0, P], [60, c0], [900, c1], ...slide(c1, 2150, 1), [3350, c2], ...slide(c2, 4650, 2, B)], end: 5850 };
  }
  if (i === 8) return { steps: [[0, P], [60, { ...B, mult: 1 }], [750, { ...B, mult: 2 }], [1450, { ...B, mult: 3 }], [2150, B]], end: 2450 };
  return { steps: [[0, B]], end: i === 4 ? 500 : 350 };
};
const r4 = (v: number) => Math.round(v * 10000) / 10000;
const priceChain = (sc: Scene) => {
  const out = [sc.price0];
  for (const c of sc.coupons) out.push(r4(out[out.length - 1] * (1 - c / 100)));
  return out;
};
// tap answer options (2026-10-05). Every value comes from the beats' own scenes, so `right` is what
// the reveal shows: ask_base -> ans_base "Of ₹140" / "100% = ₹140"; coupon20 -> compare "₹100 < ₹112".
const CH5 = priceChain(beatScene(5)); // [200, 140, 112]
const HALF = r4(CH5[0] * (1 - CMP_PCT / 100)); // 100
const OPTS: Record<number, { ids: string[]; right: string }> = {
  3: { ids: [String(CH5[0]), String(r4(CH5[0] - CH5[1])), String(CH5[1])], right: String(CH5[1]) },
  5: { ids: ['yes', 'no'], right: 'no' },
};
const YESNO: Record<string, string> = { 'हाँ': 'yes', 'हां': 'yes', 'હા': 'yes', 'नहीं': 'no', 'ના': 'no' };
const nf = (v: number) => (Math.round(v * 100) / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const rs = (v: number) => '₹' + nf(v);
const mf = (c: number) => String(r4(1 - c / 100));
const numArg = (v: any, lo: number, hi: number) => {
  const x = typeof v === 'string' ? parseFloat(v) : v;
  return typeof x === 'number' && isFinite(x) && x >= lo && x <= hi ? x : null;
};
let measureCtx: any = null;
const tw = (s: string, px: number, wt = 600) => {
  try {
    if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
    measureCtx.font = `${wt} ${px}px ${FONT}`;
    return measureCtx.measureText(s).width;
  } catch {
    return s.length * px * 0.6;
  }
};
const reduceMotion = () => {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch { return false; }
};
const Tick = () => (
  <svg viewBox="0 0 16 16" width="0.95em" height="0.95em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8.5 6.5 12 13 4.5" />
  </svg>
);
const CONF = ['#4A4DC9', '#FF7212', '#F2A93B', '#1E9E62', '#3E7CC0', '#FC9145'];

const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Coupon Stacker', hi: 'कूपन का ढेर', gu: 'કૂપનનો ઢગલો' },
  startTag: { en: 'Two coupons. Is it really 50% off?', hi: 'दो कूपन। क्या सच में 50% छूट?', gu: 'બે કૂપન. શું ખરેખર 50% છૂટ?' },
  startArt: { en: 'A cake with a price tag and paper coupons', hi: 'कीमत की पर्ची और कागज़ के कूपन वाला केक', gu: 'કિંમતની ચિઠ્ઠી અને કાગળની કૂપનવાળી કેક' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  fin: { en: 'Finish', hi: 'पूरा करो', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished', hi: 'पूरा हुआ', gu: 'પૂર્ણ થયું' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  kick: { en: 'Step {i} of {n}', hi: 'चरण {i} / {n}', gu: 'પગલું {i} / {n}' },
  n0: { en: 'The full price', hi: 'पूरी कीमत', gu: 'પૂરી કિંમત' },
  n1: { en: '30% coupon', hi: '30% कूपन', gu: '30% કૂપન' },
  n2: { en: 'The new 100%', hi: 'नया 100%', gu: 'નવા 100%' },
  n3: { en: '20% of what?', hi: 'किसका 20%?', gu: 'શેના 20%?' },
  n4: { en: 'Of ₹140', hi: '₹140 का', gu: '₹140 ના' },
  n5: { en: '20% coupon', hi: '20% कूपन', gu: '20% કૂપન' },
  n6: { en: 'Against 50%', hi: '50% से तुलना', gu: '50% સાથે સરખામણી' },
  n7: { en: 'Swap the order', hi: 'क्रम बदलो', gu: 'ક્રમ બદલો' },
  n8: { en: 'The multipliers', hi: 'गुणक', gu: 'ગુણક' },
  p0: {
    en: 'Two hundred rupees. Right now, the whole bar is the price, and any coupon works on all of it.',
    hi: 'दो सौ रुपये। अभी पूरी पट्टी ही कीमत है, और कोई भी कूपन पूरी पट्टी पर लगता है।',
    gu: 'બસો રૂપિયા. અત્યારે આખી પટ્ટી જ કિંમત છે, અને કોઈ પણ કૂપન આખી પટ્ટી પર લાગે છે.',
  },
  p1: { en: 'Thirty percent coupon. Watch the bar.', hi: 'तीस प्रतिशत का कूपन। पट्टी को देखो।', gu: 'ત્રીસ ટકાની કૂપન. પટ્ટી જુઓ.' },
  p2: {
    en: 'Now look carefully at what just happened. The bar got shorter, and the hundred percent label moved with it. Two hundred is not our hundred percent any more. A hundred and forty is.',
    hi: 'अब ध्यान से देखो कि अभी क्या हुआ। पट्टी छोटी हो गई, और सौ प्रतिशत का लेबल उसके साथ खिसक गया। दो सौ अब हमारा सौ प्रतिशत नहीं है। एक सौ चालीस है।',
    gu: 'હવે ધ્યાનથી જુઓ કે હમણાં શું થયું. પટ્ટી નાની થઈ, અને સો ટકાનું લેબલ તેની સાથે ખસી ગયું. બસો હવે આપણા સો ટકા નથી. એકસો ચાળીસ છે.',
  },
  p3: { en: 'The twenty percent coupon is next.', hi: 'अगला कूपन बीस प्रतिशत का है।', gu: 'હવે પછીની કૂપન વીસ ટકાની છે.' },
  q3: {
    en: 'So when I put the twenty percent coupon on, it takes twenty percent of which number?',
    hi: 'तो जब मैं बीस प्रतिशत का कूपन लगाऊँगा, तो वह किस संख्या का बीस प्रतिशत लेगा?',
    gu: 'તો જ્યારે હું વીસ ટકાની કૂપન લગાવીશ, ત્યારે તે કઈ સંખ્યાના વીસ ટકા લેશે?',
  },
  p4: { en: 'One forty. Not two hundred.', hi: 'एक सौ चालीस। दो सौ नहीं।', gu: 'એકસો ચાળીસ. બસો નહીં.' },
  p5: { en: 'Twenty-eight rupees. A hundred and twelve.', hi: 'अट्ठाईस रुपये। एक सौ बारह।', gu: 'અઠ્ઠાવીસ રૂપિયા. એકસો બાર.' },
  p6: { en: 'Against a hundred flat. Cakify wins.', hi: 'सीधे सौ रुपये के सामने। केकिफ़ाई जीता।', gu: 'સીધા સો રૂપિયા સામે. કેકિફાઈ જીત્યું.' },
  p7: {
    en: 'One more thing. Try them the other way round. Same answer. The order does not matter. But the multiplying still does.',
    hi: 'एक बात और। इन्हें उल्टे क्रम में लगाओ। वही उत्तर। क्रम से फ़र्क नहीं पड़ता। पर गुणा करने से अब भी पड़ता है।',
    gu: 'એક વાત વધુ. એમને ઊલટા ક્રમમાં લગાવો. એ જ જવાબ. ક્રમથી ફરક નથી પડતો. પણ ગુણાકારથી હજી પડે છે.',
  },
  p8: { en: 'Fifty-six percent of the price. Forty-four percent off.', hi: 'कीमत का छप्पन प्रतिशत। चवालीस प्रतिशत छूट।', gu: 'કિંમતના છપ્પન ટકા. ચુંમાળીસ ટકા છૂટ.' },
  pay: { en: 'You pay {p}%, so you saved {s}%.', hi: 'आप {p}% देते हैं, यानी {s}% बचाए।', gu: 'તમે {p}% ચૂકવો છો, એટલે {s}% બચાવ્યા.' },
  offH: { en: 'The AI’s own numbers', hi: 'AI की अपनी संख्याएँ', gu: 'AI ની પોતાની સંખ્યાઓ' },
  offP: {
    en: 'Now {p}. The 100% scale sits on {b}.',
    hi: 'अब {p}। 100% का पैमाना {b} पर है।',
    gu: 'હવે {p}. 100% ની માપપટ્ટી {b} પર છે.',
  },
  off: { en: '{c}% OFF', hi: '{c}% छूट', gu: '{c}% છૂટ' },
  cap: { en: '100%, this is what the next coupon works on.', hi: '100%, अगला कूपन इसी पर लगता है।', gu: '100%, આગળની કૂપન આના પર જ લાગે છે.' },
  pctOf: { en: '{c}% of {p}', hi: '{p} का {c}%', gu: '{p} ના {c}%' },
  hund: { en: '100% = {p}', hi: '100% = {p}', gu: '100% = {p}' },
  cmpLine: { en: '{a} < {b}: Cakify is cheaper', hi: '{a} < {b}: केकिफ़ाई सस्ता है', gu: '{a} < {b}: કેકિફાઈ સસ્તું છે' },
  cakely: { en: 'Cakely', hi: 'केकली', gu: 'કેકલી' },
  cakify: { en: 'Cakify', hi: 'केकिफ़ाई', gu: 'કેકિફાઈ' },
  boardAria: {
    en: 'Cake price tag {p}. Coupons on it: {c}. The 100% scale sits on {b}.',
    hi: 'केक की कीमत {p}। लगे कूपन: {c}। 100% का पैमाना {b} पर है।',
    gu: 'કેકની કિંમત {p}. લાગેલી કૂપન: {c}. 100% ની માપપટ્ટી {b} પર છે.',
  },
  c_title: { en: 'Coupons stacked!', hi: 'कूपन लग गए!', gu: 'કૂપન લાગી ગઈ!' },
  c_sub: { en: 'The second coupon works on a smaller price.', hi: 'दूसरा कूपन छोटी कीमत पर लगता है।', gu: 'બીજી કૂપન નાની કિંમત પર લાગે છે.' },
  c_msg: { en: '30% + 20% is not 50% off.', hi: '30% + 20%, 50% छूट नहीं है।', gu: '30% + 20% એ 50% છૂટ નથી.' },
  c_tag: { en: 'Successive percentages multiply, they do not add.', hi: 'एक के बाद एक प्रतिशत गुणा होते हैं, जुड़ते नहीं।', gu: 'એક પછી એક ટકા ગુણાય છે, ઉમેરાતા નથી.' },
  r3: { en: '50% off: {v}, Cakify is cheaper', hi: '50% छूट: {v}, केकिफ़ाई सस्ता', gu: '50% છૂટ: {v}, કેકિફાઈ સસ્તું' },
  r4: { en: '{m}: {s}% off', hi: '{m}: {s}% छूट', gu: '{m}: {s}% છૂટ' },
  q5: { en: 'Is it really 50% off?', hi: 'क्या सच में 50% छूट?', gu: 'શું ખરેખર 50% છૂટ?' },
  yes: { en: 'Yes', hi: 'हाँ', gu: 'હા' },
  no: { en: 'No', hi: 'नहीं', gu: 'ના' },
  fb3ok: { en: 'Right! 20% of {v}.', hi: 'सही! {v} का 20%।', gu: 'સાચું! {v} ના 20%.' },
  fb3no: {
    en: 'Not quite. It is {v}, the price after the first coupon.',
    hi: 'पूरी तरह नहीं। सही है {v}, पहले कूपन के बाद की कीमत।',
    gu: 'બરાબર નથી. સાચું {v} છે, પહેલી કૂપન પછીની કિંમત.',
  },
  fb5ok: { en: 'Right! You pay {p}, not {h}.', hi: 'सही! आप {p} देते हैं, {h} नहीं।', gu: 'સાચું! તમે {p} ચૂકવો છો, {h} નહીં.' },
  fb5no: {
    en: 'Not quite. The answer is No: you pay {p}; 50% off is {h}.',
    hi: 'पूरी तरह नहीं। उत्तर है नहीं: आप {p} देते हैं; 50% छूट {h} है।',
    gu: 'બરાબર નથી. જવાબ ના છે: તમે {p} ચૂકવો છો; 50% છૂટ {h} છે.',
  },
};

const TOOL_CSS = `
/* a short landscape modal (431-519px, e.g. the CV at 1366x440-520): options in two columns so the answered panel (options + feedback) fits */
:where(.tp.lowh) .panel .opts{grid-template-columns:1fr 1fr}
:where(.tp){--part:#F2A93B;--part-soft:#FDEBCB;--part-ink:#7A4A00;--fillb:#3E7CC0;--bad-soft:#F9D7D7;--paper:#FFF8E8}
:where(.tp) .app{grid-template-columns:minmax(0,1fr)}
:where(.tp) .celeb{position:absolute}
:where(.tp.short.land) main{grid-template-columns:minmax(0,1fr) minmax(260px,34%)}
:where(.tp) .steps li:not(.cur) span{display:none}
:where(.tp) .steps li:not(.cur){padding:2px}
:where(.tp.mid) .steps li span{display:none}
:where(.tp.portrait) .ttl{display:none}
:where(.tp.portrait) .steps{gap:2px}
:where(.tp.portrait) .steps li b{width:20px;height:20px}
:where(.tp) .panel .pin{flex-shrink:0}
:where(.tp) .panel .pin>*{flex-shrink:0}
:where(.tp) .panel h2{white-space:nowrap}
:where(.tp.short) .result.offs .calc{font-size:15px;padding:0}
:where(.tp) .ccard .recap{grid-template-columns:1fr 1fr}
:where(.tp) .ccard .recap.one{grid-template-columns:1fr}
:where(.tp) .panel .opts,:where(.tp) .panel .fb{margin-top:8px}
:where(.tp.short) .panel .opts,:where(.tp.short) .panel .fb{margin-top:2px}
:where(.tp.short.land) .panel .opts{grid-template-columns:repeat(auto-fit,minmax(0,1fr))}
:where(.tp.short) .pin.ask .kick{display:none}
:where(.tp.short) .pin.ask .result .calc{font-size:15px;padding:0}
`;

function Tool(props: any) {
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  useEffect(() => {
    setLangState(normLang(props.lang));
  }, [props.lang]);
  const langRef = useRef(lang);
  langRef.current = lang;
  const t = (key: string, vars?: Record<string, any>) => {
    const e = TX[key];
    let s = e ? e[lang] || e.en : key;
    if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  };
  const { ref: rootRef, W, H } = useBox();
  const { ref: stageRef, W: SW, H: SH } = useBox();
  const F = frameOf(W, H);
  useHighlight(rootRef);

  // one mutable model; bump() re-renders
  const S = useRef<any>({ screen: 'start', beat: 0, sc: beatScene(0), off: false, settled: true, celeb: false, finished: false, pick: null, answers: {} });
  const tms = useRef<any[]>([]);
  const focusTm = useRef<any>(null);
  const celebBtnRef = useRef<HTMLButtonElement | null>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  const clearTimers = () => { tms.current.forEach((x) => clearTimeout(x)); tms.current = []; };
  useEffect(() => () => { clearTimers(); clearTimeout(focusTm.current); }, []);

  // ---------- derived numbers ----------
  const derive = (sc: Scene) => {
    const chain = priceChain(sc);
    const n = sc.coupons.length;
    const price = chain[n];
    const order = sc.mOrder || sc.coupons;
    let prod = 1;
    for (const c of order) prod *= 1 - c / 100;
    prod = r4(prod);
    return { chain, n, price, base: chain[Math.min(sc.based, n)], order, prod, cmpPrice: r4(sc.price0 * (1 - CMP_PCT / 100)) };
  };
  const canNext = () => {
    const s = S.current;
    return s.screen === 'app' && !s.celeb && !s.finished && s.settled;
  };
  const snapshot = () => {
    const s = S.current, sc: Scene = s.sc;
    const d = derive(sc);
    return {
      toolId: TOOL_ID,
      screen: s.screen,
      stage: s.beat,
      stageCount: BEAT_IDS.length,
      beatId: BEAT_IDS[s.beat],
      teachingStep: STEP_OF[s.beat],
      canNext: canNext(),
      finished: s.finished,
      celebrationOpen: s.celeb,
      lang: langRef.current,
      offScript: s.off,
      settled: s.settled,
      originalPrice: sc.price0,
      coupons: sc.coupons.slice(),
      priceChain: d.chain,
      price: d.price,
      scaleBase: d.base,
      labelOnNewPrice: sc.based === d.n,
      ghost: sc.ghost,
      comparison: sc.cmp > 0,
      comparePrice: sc.cmp === 2 ? d.cmpPrice : sc.cmp === 1 ? sc.price0 : null,
      multipliersShown: sc.mult > 0,
      multipliers: sc.mult > 0 ? d.order.map((c) => r4(1 - c / 100)) : null,
      multiplier: sc.mult >= 3 ? d.prod : null,
      paidPct: sc.mult >= 4 ? r4(d.prod * 100) : null,
      savedPct: sc.mult >= 4 ? r4(100 - d.prod * 100) : null,
      options: !s.off && OPTS[s.beat] ? OPTS[s.beat].ids : null,
      picked: s.pick,
      pickedCorrect: s.pick != null && OPTS[s.beat] ? s.pick === OPTS[s.beat].right : null,
    };
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
  const render = () => {
    bump();
    const st = snapshot();
    pushState(st);
    emit({ type: 'state', state: st });
  };
  const cueDiff = (a: Scene, b: Scene) => {
    if (b.coupons.length > a.coupons.length || b.cmp === 2 && a.cmp < 2) Snd.cue('place');
    else if (b.coupons.length < a.coupons.length) Snd.cue('undo');
    if (b.based !== a.based) Snd.cue('whoosh');
    if (b.mult > a.mult) Snd.cue('count', b.mult);
    if (b.cmp === 1 && a.cmp === 0) Snd.cue('draw');
  };

  // ---------- beats ----------
  const settle = () => {
    S.current.settled = true;
    render();
  };
  const enterBeat = (i: number) => {
    const s = S.current;
    clearTimers();
    s.beat = i;
    s.pick = null;
    s.off = false;
    s.settled = false;
    const rm = reduceMotion();
    const { steps, end } = rm ? { steps: [[0, beatScene(i)]] as [number, Scene][], end: 40 } : beatSeq(i);
    s.sc = steps[0][1];
    for (const [ms, sc] of steps.slice(1)) {
      tms.current.push(setTimeout(() => { cueDiff(s.sc, sc); s.sc = sc; render(); }, ms));
    }
    tms.current.push(setTimeout(settle, end));
    if (i === 0) Snd.cue('stage');
    render();
  };
  const start = () => {
    const s = S.current;
    if (s.screen === 'app') return false;
    s.screen = 'app';
    s.celeb = false;
    Snd.cue('start');
    ev('started', {});
    enterBeat(0);
    return true;
  };
  const gotoStep = (i: any) => {
    const n = typeof i === 'string' ? parseInt(i, 10) : i;
    if (typeof n !== 'number' || !isFinite(n)) return false;
    const b = clamp(Math.round(n), 0, LAST);
    const s = S.current;
    s.screen = 'app';
    s.celeb = false;
    ev('stage_changed', { stage: b, beatId: BEAT_IDS[b], via: 'gotoStep' });
    enterBeat(b);
    return true;
  };
  const openCeleb = () => {
    const s = S.current;
    if (s.screen !== 'app' || s.beat !== LAST || s.finished || s.celeb) return false;
    s.celeb = true;
    Snd.cue('finish');
    ev('celebration_opened', {});
    clearTimeout(focusTm.current);
    focusTm.current = setTimeout(() => { if (celebBtnRef.current) celebBtnRef.current.focus(); }, 50);
    render();
    return true;
  };
  const next = () => {
    const s = S.current;
    if (s.screen === 'start') return start();
    if (!canNext()) return false;
    if (s.beat >= LAST) return openCeleb();
    Snd.cue('click');
    ev('stage_changed', { stage: s.beat + 1, beatId: BEAT_IDS[s.beat + 1], via: 'next' });
    enterBeat(s.beat + 1);
    return true;
  };
  const finish = () => {
    const s = S.current;
    if (s.finished || s.screen !== 'app' || (s.beat !== LAST && !s.celeb)) return false;
    s.finished = true;
    s.celeb = false;
    Snd.cue('good');
    const d = derive(s.sc);
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: { beat: BEAT_IDS[s.beat], price: d.price, coupons: s.sc.coupons.slice(), offScript: s.off, answers: s.answers },
      learned: [
        'The second coupon works on a price that has already shrunk: 30% of ₹200 = ₹60 leaves ₹140, then 20% of ₹140 = ₹28 leaves ₹112.',
        '30% + 20% is not 50% off: Cakify’s single 50% gives ₹100, cheaper than ₹112.',
        'Successive percentages multiply: × 0.7 × 0.8 = × 0.56, so you pay 56% and save 44%, in either order.',
      ],
    });
    render();
    return true;
  };
  const reset = () => {
    const s = S.current;
    clearTimers();
    s.screen = 'app';
    s.celeb = false;
    s.finished = false;
    s.answers = {};
    Snd.cue('reset');
    ev('reset', {});
    enterBeat(0);
    return true;
  };
  // off-script verbs: change the board directly, real maths, push state
  const edit = (verb: string, fn: (sc: Scene) => Scene | null, detail: any = {}) => {
    const s = S.current;
    const nx = fn({ ...s.sc, coupons: s.sc.coupons.slice(), dip: false });
    if (!nx) return false;
    clearTimers();
    if (s.screen !== 'app') { s.screen = 'app'; s.celeb = false; }
    cueDiff(s.sc, nx);
    s.sc = nx;
    s.off = true;
    s.settled = true;
    ev('board_changed', { verb, ...detail });
    render();
    return snapshot();
  };
  const setPrice = (v: any) => {
    const x = numArg(v, 1, 1e7);
    if (x == null) return { error: 'price must be a number from 1 to 1,00,00,000' };
    const p = Math.round(x * 100) / 100;
    return edit('setPrice', (sc) => ({ ...sc, price0: p }), { price: p });
  };
  const applyCoupon = (n: any) => {
    const x = numArg(n, 1, 99);
    if (x == null) return { error: 'coupon must be a percentage from 1 to 99' };
    if (S.current.sc.coupons.length >= 4) return { error: 'at most 4 coupons on one tag; clear() first' };
    const c = Math.round(x);
    return edit('applyCoupon', (sc) => ({ ...sc, coupons: [...sc.coupons, c], ghost: true, mult: 0, mOrder: null, hl: false, ask: false }), { percent: c });
  };
  const slideLabel = () => edit('slideLabel', (sc) => ({ ...sc, based: sc.coupons.length, hl: false, ask: false }));
  const showGhost = (on: any = true) => edit('showGhost', (sc) => ({ ...sc, ghost: on !== false && on !== 'false' && on !== 0 }));
  const showComparison = (on: any = true) => edit('showComparison', (sc) => ({ ...sc, cmp: on !== false && on !== 'false' && on !== 0 ? 2 : 0 }));
  const showMultipliers = (on: any = true) => {
    if (!S.current.sc.coupons.length && on !== false) return { error: 'no coupons applied yet' };
    return edit('showMultipliers', (sc) => ({ ...sc, mult: on !== false && on !== 'false' && on !== 0 ? 4 : 0, mOrder: null }));
  };
  const swapOrder = () => {
    if (S.current.sc.coupons.length < 2) return { error: 'need at least 2 coupons to swap' };
    return edit('swapOrder', (sc) => ({ ...sc, coupons: sc.coupons.slice().reverse(), based: sc.coupons.length, mOrder: null, hl: false, ask: false }));
  };
  const clear = () => edit('clear', (sc) => ({ ...sc, coupons: [], based: 0, ghost: false, mult: 0, mOrder: null, hl: false, ask: false }));
  // the student's tap on an answer option, or a spoken answer the AI relays; one try per beat
  const choose = (id: any) => {
    const s = S.current;
    const o = s.screen === 'app' && !s.off && !s.celeb && !s.finished ? OPTS[s.beat] : null;
    let k = String(id == null ? '' : id).trim().toLowerCase().replace(/₹|rupees?|rs\.?|percent|%|,|\s/g, '');
    k = YESNO[k] || k;
    if (/^\d+(\.\d+)?$/.test(k)) k = String(+k);
    if (!o || !o.ids.includes(k) || s.pick != null) return false;
    const ok = k === o.right;
    s.pick = k;
    s.answers = { ...s.answers, [BEAT_IDS[s.beat]]: { picked: k, correct: ok } };
    Snd.cue(ok ? 'good' : 'bad');
    ev('answer_checked', { stage: s.beat, beatId: BEAT_IDS[s.beat], picked: k, correct: ok });
    render();
    return snapshot();
  };

  const api: Record<string, any> = {
    start,
    next,
    gotoStep,
    reset,
    finish,
    celebrate: openCeleb,
    setPrice,
    applyCoupon,
    slideLabel,
    showGhost,
    showComparison,
    showMultipliers,
    swapOrder,
    clear,
    choose,
    setLang:(l: any) => { setLangState(normLang(l)); return true; },
    setParam: (name: string, value: any) => {
      if (name === 'lang') { setLangState(normLang(value)); return true; }
      if (name === 'muted') { setSound(!value); return true; }
      if (name === 'price') return setPrice(value);
      return false;
    },
    getState: () => {
      const st = snapshot();
      emit({ type: 'state', state: st });
      return st;
    },
  };
  api.setProp = api.setParam;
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
        else result = { error: 'unknown method' };
      } catch (err: any) {
        result = { error: String(err && err.message) };
      }
      emit({ type: 'response', id: m.id, result });
    };
    window.addEventListener('message', onMsg);
    emit({ type: 'ready', toolId: TOOL_ID });
    const st = snapRef.current();
    pushState(st);
    emit({ type: 'state', state: st });
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => {
    const st = snapRef.current();
    pushState(st);
    emit({ type: 'state', state: st });
  }, [lang]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && S.current.celeb) { S.current.celeb = false; bump(); }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // ---------- render ----------
  const s = S.current;
  const sc: Scene = s.sc;
  const dv = derive(sc);
  const screen = s.screen;
  const beat = s.beat;
  const okNext = canNext();
  const opt = !s.off && screen === 'app' ? OPTS[beat] : null;
  const nudge = okNext && (!opt || s.pick != null);
  const rm = reduceMotion();

  // panel working lines
  const chainLine = (j: number) => {
    const c = sc.coupons[j], a = dv.chain[j], b = dv.chain[j + 1];
    return `${t('pctOf', { c, p: rs(a) })} = ${rs(r4(a - b))} → ${rs(b)}`;
  };
  const cmpL = [`${t('pctOf', { c: CMP_PCT, p: rs(sc.price0) })} = ${rs(dv.cmpPrice)}`];
  if (dv.cmpPrice < dv.price) cmpL.push(t('cmpLine', { a: rs(dv.cmpPrice), b: rs(dv.price) }));
  const multLine = `${dv.order.map((c) => '× ' + mf(c)).join(' ')} = × ${dv.prod}`;
  let shown: string[] = [];
  if (s.off) {
    shown = sc.coupons.map((_, j) => chainLine(j));
    if (sc.mult) shown.push(multLine);
  } else if (beat === 1 || beat === 5) shown = sc.coupons.length > (beat === 1 ? 0 : 1) ? [chainLine(sc.coupons.length - 1)] : [];
  else if (beat === 2 || beat === 4) shown = [t('hund', { p: rs(dv.base) })];
  else if (beat === 6) shown = sc.cmp === 2 && s.settled ? cmpL : [];
  else if (beat === 7) shown = sc.coupons.map((_, j) => chainLine(j));
  else if (beat === 8) shown = sc.mult >= 3 ? [multLine] : [];
  const payTxt = sc.mult >= 4 ? t('pay', { p: nf(dv.prod * 100), s: nf(100 - dv.prod * 100) }) : '';
  const panelBody = (
    <div className={'pin' + (opt ? ' ask' : '')}>
      <div className="kick">{t('kick', { i: beat + 1, n: BEAT_IDS.length })}</div>
      <h2>{s.off ? t('offH') : t('n' + beat)}</h2>
      <p className="prompt">
        {s.off ? t('offP', { p: rs(dv.price), b: rs(dv.base) }) : t('p' + beat)}
      </p>
      {opt ? <p className="q">{t('q' + beat)}</p> : null}
      {opt ? (
        <div className="opts" role="group" aria-label={t('q' + beat)} data-region="answer_options">
          {opt.ids.map((id) => {
            const done = s.pick != null;
            const c = !done ? '' : id === opt.right ? ' right' : id === s.pick ? ' wrong' : '';
            return (
              <button key={id} type="button" className={'opt' + c} data-action="choose" data-id={id} disabled={done}
                aria-pressed={s.pick === id ? 'true' : 'false'} onClick={() => choose(id)}>
                {id === 'yes' || id === 'no' ? t(id) : rs(+id)}
              </button>
            );
          })}
        </div>
      ) : null}
      {opt && s.pick != null ? (
        <p className={'fb' + (s.pick === opt.right ? ' good' : ' warn')} role="status">
          {t('fb' + beat + (s.pick === opt.right ? 'ok' : 'no'), { v: rs(CH5[1]), p: rs(CH5[2]), h: rs(HALF) })}
        </p>
      ) : null}
      {shown.length || payTxt ? (
        <div className={'result' + (s.off ? ' offs' : '')} data-region="working">
          {shown.map((l, i) => (
            <div className="calc" key={i}>{l}</div>
          ))}
          {payTxt ? <p className="final">{payTxt}</p> : null}
        </div>
      ) : null}
    </div>
  );
  const sig = [screen, lang, beat, s.off ? JSON.stringify(sc) : '', shown.length, payTxt, s.pick, Math.round(W), Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  // board
  const drawBoard = () => {
    const sw = SW, sh = SH;
    const fs = clamp(Math.min(sw / 34, sh / 18.6), 12, 28);
    const padX = Math.max(12, fs * 0.8);
    const x0 = padX, x1 = sw - padX, L = Math.max(80, x1 - x0);
    const k = L / sc.price0;
    const fsS = Math.max(12, fs * 0.82);
    // caption: one line if it fits, else two lines broken at the comma
    const capTxt = t('cap');
    const fsCap = Math.max(12, fs * 0.85);
    const capOne = tw(capTxt, fsCap, 700) <= L;
    const ci = capTxt.indexOf(',');
    const capLines = capOne || ci < 0 ? [capTxt] : [capTxt.slice(0, ci + 1), capTxt.slice(ci + 1).trim()];
    const capW = Math.max(...capLines.map((l) => tw(l, fsCap, 700)));
    // rows
    const topH = fs * 5, labH = fs * 1.5, barH = clamp(fs * 2.1, 24, 58), scH = fs * 2.3, capH = capLines.length * fsCap * 1.3 + fs * 0.3;
    const gp = fs * 0.5, cmpH = fs * 2, multH = fs * 1.9;
    const T = topH + labH + barH + scH + capH + gp + cmpH + gp + multH;
    const y0 = Math.max(2, (sh - T) / 2);
    const yTop = y0, yLab = yTop + topH, barTop = yLab + labH, barBot = barTop + barH, yScale = barBot, yCap = yScale + scH;
    const yCmp = yCap + capH + gp, yMult = yCmp + cmpH + gp;
    const { chain, n, price, base } = dv;
    const pX = x0 + price * k, bX = x0 + base * k;
    const D = (sec: number) => (rm ? 0 : sec);

    // ---- top row: cake, tag, stuck coupons, the stack ----
    const cakeW = fs * 4.2, cakeH = fs * 3.4;
    const cakeY = yTop + topH - cakeH - fs * 0.15;
    const fsTag = Math.max(14, fs * 1.35);
    const tagTxt = rs(price);
    const tagW = Math.max(fs * 4.4, tw(tagTxt, fsTag, 800) + fs * 1.6), tagH = fs * 2.3;
    const tagX = x0 + cakeW + fs * 0.9, tagY = yTop + fs * 1.2;
    const fsC = Math.max(12, fs * 0.74);
    const cw = Math.max(...STACK.map((c) => tw(t('off', { c }), fsC, 800))) + fs * 1.1, ch = fs * 1.75;
    const stackX = x1 - cw;
    const off = (topH - ch) / 2;
    const stickX0 = tagX + tagW + fs * 0.4;
    const nStuck = Math.max(1, sc.coupons.length);
    const stickStep = Math.min(cw + fs * 0.35, (stackX - fs * 0.5 - stickX0 - cw) / Math.max(1, nStuck - 1));
    const stickY = tagY + (tagH - ch) / 2;
    const used: Record<string, boolean> = {};
    const stuckPos = sc.coupons.map((c, j) => ({ c, j, x: stickX0 + j * stickStep, y: stickY + (j % 2 ? fs * 0.25 : -fs * 0.15), r: j % 2 ? 4 : -4 }));
    const couponEls: { key: string; c: number; x: number; y: number; r: number; stuck: boolean }[] = [];
    for (const c of STACK) {
      const hit = stuckPos.find((p) => p.c === c && !used['s' + p.j]);
      if (c === CMP_PCT && sc.cmp === 2 && !hit) {
        couponEls.push({ key: 'k' + c, c, x: x1 - cw, y: yCmp + (cmpH - ch) / 2, r: -3, stuck: true });
        continue;
      }
      if (hit) { used['s' + hit.j] = true; couponEls.push({ key: 'k' + c, c, x: hit.x, y: hit.y, r: hit.r, stuck: true }); }
      else couponEls.push({ key: 'k' + c, c, x: stackX, y: yTop + SLOT[c] * off, r: 0, stuck: false });
    }
    stuckPos.filter((p) => !used['s' + p.j]).forEach((p) => couponEls.push({ key: 'x' + p.j + '-' + p.c, c: p.c, x: p.x, y: p.y, r: p.r, stuck: true }));
    couponEls.sort((a, b) => (a.stuck === b.stuck ? (a.stuck ? 0 : SLOT[a.c] - SLOT[b.c]) : a.stuck ? 1 : -1));
    const coupon = (e: { key: string; c: number; x: number; y: number; r: number; stuck: boolean }) => (
      <motion.g key={e.key} initial={e.key[0] === 'x' ? { x: stackX, y: yTop + 2 * off, rotate: 0 } : false}
        animate={{ x: e.x, y: e.y, rotate: e.r }} transition={{ duration: D(0.4), ease: 'easeOut' }}>
        <rect x={0} y={0} width={cw} height={ch} rx={3} fill="var(--paper)" stroke="var(--part-ink)" strokeWidth={1.4} strokeDasharray="3 2.5" />
        <circle cx={0} cy={ch / 2} r={fs * 0.22} fill="var(--bg)" />
        <circle cx={cw} cy={ch / 2} r={fs * 0.22} fill="var(--bg)" />
        <text x={cw / 2} y={e.stuck ? ch / 2 : fs * 0.62} dominantBaseline="central" fontSize={fsC} fontWeight={800} fill="var(--part-ink)" textAnchor="middle">{t('off', { c: e.c })}</text>
      </motion.g>
    );

    // ---- the scale under the bar: 0..100 over the base price ----
    const scaleLen = Math.max(1, base * k);
    const fsN = fsS;
    const wEnd = tw('100%', fsN, 800), w90 = tw('90', fsN, 600);
    const endRight = x0 + scaleLen + wEnd / 2 > sw - 2;
    let step = 50;
    for (const st of [10, 20, 50]) {
      const seg = (scaleLen * st) / 100;
      if (seg >= w90 / 2 + (endRight ? wEnd : wEnd / 2) + fs * 0.4 && seg >= w90 + fs * 0.5) { step = st; break; }
    }
    const ticks = Array.from({ length: 11 }, (_, i) => i * 10);
    const dipY = sc.dip ? fs * 0.45 : 0;
    const tickY = yScale + fs * 0.15;
    const capX = clamp(bX - capW, x0, x1 - capW);
    const tr6 = { duration: D(0.6), ease: 'easeInOut' };

    // ---- ghost gaps ----
    const gaps: { a: number; b: number; d: number }[] = [];
    if (sc.ghost) for (let j = 0; j < n; j++) gaps.push({ a: x0 + chain[j + 1] * k, b: x0 + chain[j] * k, d: r4(chain[j] - chain[j + 1]) });
    // the piece that dissolves when the latest coupon goes on
    const dropA = n ? x0 + chain[n] * k : 0, dropB = n ? x0 + chain[n - 1] * k : 0;
    // inside-bar labels
    const inPx = Math.max(12, fs * 0.85);
    const priceIn = tw(tagTxt, inPx, 800) + fs * 0.8 < pX - x0;
    const nameTxt = t('cakely');
    const nameIn = sc.cmp > 0 && tw(nameTxt, inPx, 700) + tw(tagTxt, inPx, 800) + fs * 1.6 < pX - x0;
    // answer-beat highlight: the slice the next coupon will take
    const nextC = sc.hl ? 20 : 0;
    const hlA = bX - (base * k * nextC) / 100;
    const hlTxt = t('pctOf', { c: nextC, p: rs(base) });
    const hlW = tw(hlTxt, fsS, 700);
    const hlCx = clamp((hlA + bX) / 2, x0 + hlW / 2, x1 - hlW / 2);
    // comparison bar
    const cmpP = sc.cmp === 2 ? dv.cmpPrice : sc.price0;
    const cX = x0 + cmpP * k, cBarH = fs * 1.5, cY = yCmp + (cmpH - cBarH) / 2;
    const cName = t('cakify');
    const cNameIn = tw(cName, inPx, 700) + fs * 0.8 < cX - x0;
    const cVal = rs(cmpP);
    // multipliers
    const fsM = Math.max(12, fs * 0.95);
    const mParts: string[] = [];
    dv.order.forEach((c, j) => { if (sc.mult > j && j < 2) mParts.push('× ' + mf(c)); });
    if (dv.order.length > 2 && sc.mult >= 2) dv.order.slice(2).forEach((c) => mParts.push('× ' + mf(c)));
    const multTxt = mParts.join('  ') + (sc.mult >= 3 ? `  =  × ${dv.prod}` : '');
    const multPx = Math.max(12, Math.min(fsM, (fsM * L) / Math.max(1, tw(multTxt, fsM, 800))));

    return (
      <g>
        {/* cake + price tag */}
        <g data-region="cake">
          <rect x={x0} y={cakeY + cakeH * 0.42} width={cakeW} height={cakeH * 0.58} rx={fs * 0.35} fill="#F6D2B0" stroke="#B9814F" strokeWidth={1.5} />
          <rect x={x0} y={cakeY + cakeH * 0.68} width={cakeW} height={cakeH * 0.1} fill="#E59AAE" />
          <path d={`M${x0},${cakeY + cakeH * 0.5} Q${x0},${cakeY + cakeH * 0.22} ${x0 + cakeW * 0.2},${cakeY + cakeH * 0.22} L${x0 + cakeW * 0.8},${cakeY + cakeH * 0.22} Q${x0 + cakeW},${cakeY + cakeH * 0.22} ${x0 + cakeW},${cakeY + cakeH * 0.5} Q${x0 + cakeW * 0.83},${cakeY + cakeH * 0.62} ${x0 + cakeW * 0.66},${cakeY + cakeH * 0.5} Q${x0 + cakeW * 0.5},${cakeY + cakeH * 0.62} ${x0 + cakeW * 0.33},${cakeY + cakeH * 0.5} Q${x0 + cakeW * 0.17},${cakeY + cakeH * 0.62} ${x0},${cakeY + cakeH * 0.5} Z`}
            fill="#FFFFFF" stroke="#D9C2AE" strokeWidth={1.2} />
          <rect x={x0 + cakeW * 0.47} y={cakeY} width={cakeW * 0.06} height={cakeH * 0.22} fill="var(--accent)" />
          <circle cx={x0 + cakeW * 0.5} cy={cakeY - fs * 0.12} r={fs * 0.14} fill="var(--part)" />
        </g>
        <g data-region="price_tag">
          <path d={`M${x0 + cakeW * 0.86},${cakeY + cakeH * 0.3} Q${(x0 + cakeW + tagX) / 2},${tagY - fs * 0.3} ${tagX + fs * 0.5},${tagY + tagH / 2}`} fill="none" stroke="var(--muted)" strokeWidth={1.4} />
          <path d={`M${tagX},${tagY + tagH / 2} L${tagX + fs * 0.9},${tagY} L${tagX + tagW},${tagY} L${tagX + tagW},${tagY + tagH} L${tagX + fs * 0.9},${tagY + tagH} Z`}
            fill="#FFFFFF" stroke="var(--ink)" strokeWidth={1.6} strokeLinejoin="round" />
          <circle cx={tagX + fs * 0.5} cy={tagY + tagH / 2} r={fs * 0.16} fill="none" stroke="var(--ink)" strokeWidth={1.3} />
          <text x={tagX + fs * 0.9 + (tagW - fs * 0.9) / 2} y={tagY + tagH / 2} dominantBaseline="central" fontSize={fsTag} fontWeight={800} fill="var(--ink)" textAnchor="middle">{tagTxt}</text>
        </g>
        <g data-region="coupon_stack">{couponEls.filter((e) => !e.stuck).map(coupon)}</g>
        <g data-region="stuck_coupons">{couponEls.filter((e) => e.stuck).map(coupon)}</g>

        {/* ghosts of the longer bars */}
        {sc.ghost ? (
          <g data-region="ghost_outline">
            {chain.slice(0, n).map((p, j) => (
              <rect key={'g' + j} x={x0} y={barTop} width={Math.max(1, p * k)} height={barH} rx={6} fill="none" stroke="var(--muted)" strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="6 4" />
            ))}
            {gaps.map((g, j) => {
              const txt = '−' + rs(g.d);
              const px = Math.max(12, fs * 0.8);
              return g.b - g.a > tw(txt, px, 700) + 8 ? (
                <motion.text key={'gt' + j + '-' + g.d} x={(g.a + g.b) / 2} y={barTop + barH / 2} dominantBaseline="central" fontSize={px} fontWeight={700} fill="var(--muted)" textAnchor="middle"
                  initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: D(0.3), delay: D(1.1) }}>{txt}</motion.text>
              ) : null;
            })}
          </g>
        ) : null}

        {/* the price bar */}
        <g data-region="price_bar">
          <motion.rect x={x0} y={barTop} height={barH} rx={6} fill="var(--fillb)" initial={false}
            animate={{ width: Math.max(1, price * k) }} transition={{ duration: D(0.3), delay: D(n ? 0.8 : 0), ease: 'easeOut' }} />
          {nameIn ? <text x={x0 + fs * 0.5} y={barTop + barH / 2} dominantBaseline="central" fontSize={inPx} fontWeight={700} fill="#FFFFFF">{nameTxt}</text> : null}
          {priceIn ? <text x={(sc.hl ? hlA : pX) - fs * 0.45} y={barTop + barH / 2} dominantBaseline="central" fontSize={inPx} fontWeight={800} fill="#FFFFFF" textAnchor="end">{tagTxt}</text> : null}
        </g>
        {n && !rm ? (
          <motion.rect data-region="removed_piece" key={'drop' + sc.coupons.join('-') + '|' + sc.price0} x={dropA} y={barTop} width={Math.max(1, dropB - dropA)} height={barH}
            fill="var(--bad-soft)" stroke="var(--bad)" strokeWidth={1.2} initial={{ opacity: 0, y: 0 }}
            animate={{ opacity: [0, 1, 1, 0], y: [0, 0, 0, fs * 2.2] }} transition={{ duration: 1.1, delay: 0.3, times: [0, 0.15, 0.45, 1] }}
            style={{ pointerEvents: 'none' }} />
        ) : null}
        {sc.hl ? (
          <motion.g data-region="next_slice" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: D(0.35) }}>
            <rect x={hlA} y={barTop + 2} width={Math.max(1, bX - hlA)} height={barH - 4} fill="var(--part-soft)" fillOpacity={0.55} stroke="var(--part)" strokeWidth={2.5} strokeDasharray="6 4" />
            <line x1={hlCx} y1={yLab + labH * 0.82} x2={(hlA + bX) / 2} y2={barTop + 2} stroke="var(--part-ink)" strokeWidth={1.5} />
            <text x={hlCx} y={yLab + labH * 0.45} dominantBaseline="central" fontSize={fsS} fontWeight={700} fill="var(--part-ink)" textAnchor="middle">{hlTxt}</text>
          </motion.g>
        ) : null}

        {/* the 0-100 scale and the 100% label: detach, slide, re-attach */}
        <motion.g data-region="percent_scale" initial={false} animate={{ y: dipY }} transition={{ duration: D(0.22) }}>
          <motion.line x1={x0} y1={tickY} y2={tickY} stroke="var(--ink)" strokeWidth={2} initial={false} animate={{ x2: x0 + scaleLen }} transition={tr6} />
          {ticks.map((v) => {
            const lab = v % step === 0;
            const end = v === 100;
            return (
              <motion.g key={'t' + v} initial={false} animate={{ x: x0 + (scaleLen * v) / 100 }} transition={tr6}>
                <line x1={0} y1={tickY} x2={0} y2={tickY + (lab ? fs * 0.55 : fs * 0.32)} stroke="var(--ink)" strokeWidth={end ? 2.4 : 1.5} />
                {lab && !end ? <motion.text x={0} y={tickY + fs * 1.3} fontSize={fsN} fontWeight={600} fill="var(--muted)" textAnchor="middle" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: D(0.2), delay: D(0.6) }}>{v}</motion.text> : null}
                {end ? (
                  <text data-region="hundred_label" x={0} y={tickY + fs * 1.3} fontSize={fsN} fontWeight={800} fill="var(--primary-ink)" textAnchor={endRight ? 'end' : 'middle'}>100%</text>
                ) : null}
              </motion.g>
            );
          })}
          <motion.g initial={false} animate={{ x: capX }} transition={tr6}>
            {capLines.map((l, i) => (
              <text key={i} x={0} y={yCap + fsCap * (0.95 + i * 1.3)} fontSize={fsCap} fontWeight={700} fill="var(--primary-ink)">{l}</text>
            ))}
          </motion.g>
        </motion.g>

        {/* comparison strip */}
        {sc.cmp ? (
          <motion.g data-region="comparison_bar" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: D(0.35) }}>
            <rect x={x0} y={cY} width={L} height={cBarH} rx={5} fill="none" stroke="var(--muted)" strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="6 4" />
            <motion.rect x={x0} y={cY} height={cBarH} rx={5} fill="var(--good)" initial={false} animate={{ width: Math.max(1, cmpP * k) }}
              transition={{ duration: D(0.3), delay: D(sc.cmp === 2 ? 0.8 : 0), ease: 'easeOut' }} />
            {cNameIn ? <text x={x0 + fs * 0.45} y={cY + cBarH / 2} dominantBaseline="central" fontSize={inPx} fontWeight={700} fill="#FFFFFF">{cName}</text> : null}
            <text x={cX + fs * 0.4} y={cY + cBarH / 2} dominantBaseline="central" fontSize={inPx} fontWeight={800} fill="var(--ink)">{cVal}</text>
          </motion.g>
        ) : null}

        {/* multiplier readout */}
        {sc.mult && multTxt ? (
          <g data-region="multiplier_readout">
            <text x={x0} y={yMult + multH * 0.55} dominantBaseline="central" fontSize={multPx} fontWeight={800} fill="var(--ink)">{multTxt}</text>
          </g>
        ) : null}
      </g>
    );
  };

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', F.land && !F.short && H < 520 && 'lowh'].filter(Boolean).join(' ');
  const celebOpen = s.celeb;
  const recap = [
    `${rs(200)} × 0.7 = ${rs(140)}`,
    `${rs(140)} × 0.8 = ${rs(112)}`,
    t('r3', { v: rs(100) }),
    t('r4', { m: '× 0.7 × 0.8 = × 0.56', s: 44 }),
  ];
  const ariaBoard = t('boardAria', { p: rs(dv.price), c: sc.coupons.length ? sc.coupons.map((c) => c + '%').join(', ') : '—', b: rs(dv.base) });

  return (
    <div
      ref={rootRef}
      className={cls}
      style={{
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT, lineHeight: 'normal',
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{CSS + TOOL_CSS}</style>
      <div className={'app' + (screen === 'start' ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {screen === 'app'
                ? BEAT_IDS.map((_, i) => (
                    <li key={i} className={i === beat ? 'cur' : i < beat || s.finished ? 'done' : ''}>
                      <b>{i < beat || (s.finished && i <= beat) ? <Tick /> : i + 1}</b>
                      <span>{t('n' + i)}</span>
                    </li>
                  ))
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
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M11 5 6 9H3v6h3l5 4z" />
                  <path d="M15.5 8.5a5 5 0 0 1 0 7" />
                  <path d="M18.5 5.5a9 9 0 0 1 0 13" />
                </svg>
              ) : (
                <svg viewBox="0 0 24 24" width="18" height="18" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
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
                <rect x="24" y="96" width="92" height="56" rx="8" fill="#F6D2B0" stroke="#B9814F" strokeWidth="2" />
                <rect x="24" y="126" width="92" height="7" fill="#E59AAE" />
                <path d="M24,104 Q24,80 44,80 L96,80 Q116,80 116,104 Q101,113 85,104 Q70,113 55,104 Q40,113 24,104 Z" fill="#FFFFFF" stroke="#D9C2AE" strokeWidth="2" />
                <rect x="67" y="60" width="6" height="20" fill="#FF7212" />
                <path d="M104,86 Q130,40 150,64" fill="none" stroke="#666985" strokeWidth="2" />
                <path d="M146,64 L162,46 L238,46 L238,82 L162,82 Z" fill="#FFFFFF" stroke="#1E2040" strokeWidth="2.5" strokeLinejoin="round" />
                <text x="202" y="72" fontFamily={FONT} fontSize="24" fontWeight="800" fill="#1E2040" textAnchor="middle">₹200</text>
                {[0, 1].map((i) => (
                  <g key={i} transform={`translate(${250} ${26 + i * 34}) rotate(${i ? 4 : -4})`}>
                    <rect width="62" height="30" rx="3" fill="#FFF8E8" stroke="#7A4A00" strokeWidth="2" strokeDasharray="4 3" />
                    <text x="31" y="21" fontFamily={FONT} fontSize="16" fontWeight="800" fill="#7A4A00" textAnchor="middle">{i ? '20%' : '30%'}</text>
                  </g>
                ))}
                <rect x="24" y="172" width="282" height="28" rx="6" fill="none" stroke="#666985" strokeWidth="2" strokeDasharray="7 5" />
                <rect x="24" y="172" width="158" height="28" rx="6" fill="#3E7CC0" />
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
            {screen === 'app' ? panelBody : <div className="pin" />}
          </aside>
          <div className="stage" ref={stageRef}>
            <svg id="board" viewBox={`0 0 ${SW} ${SH}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={ariaBoard}>
              <g id="scene">{screen === 'app' ? drawBoard() : null}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={screen !== 'app'}>
          <button
            className={'btn primary' + (nudge ? ' nudge' : '')}
            data-action="primary"
            id="primaryBtn"
            type="button"
            aria-disabled={okNext ? 'false' : 'true'}
            onClick={() => { if (canNext()) next(); }}
          >
            <span className="tx" id="primaryTx">{beat === LAST ? (s.finished ? t('finished') : t('fin')) : t('next')}</span>
          </button>
          <button className="btn" data-action="reset" id="resetBtn" type="button" aria-label={t('reset')} onClick={reset}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" />
              <path d="M2.5 2.5v3h3" />
            </svg>
            <span className="tx">{t('reset')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!celebOpen} role="dialog" aria-modal="true" aria-labelledby="cTitle">
        <div className="ccard">
          <div className="cf" aria-hidden="true">
            {celebOpen
              ? Array.from({ length: 26 }, (_, i) => (
                  <i key={i} style={{ left: ((i * 37) % 100) + '%', background: CONF[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />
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
          <ul className={'recap' + (W < 500 ? ' one' : '')}>
            {recap.map((r, i) => (
              <li key={i}>
                <b><Tick /></b>
                {r}
              </li>
            ))}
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
