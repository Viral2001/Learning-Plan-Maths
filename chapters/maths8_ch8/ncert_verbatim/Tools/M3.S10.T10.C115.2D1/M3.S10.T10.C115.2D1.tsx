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
// Before & After (Pattern A): the base of a percentage change is the starting value. The AI clips a '100% is here' flag to a price tag; the bar re-scales, the change stub keeps its size.

const TOOL_ID = 'M3.S10.T10.C115.2D1';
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

// ======================= the tool: Before & After (Pattern A, the AI drives) =======================
// Eleven beats = the plan's eight teaching steps, with steps 4, 6 and 7 split into ask + answer.
// Every beat's board is a pure function of the beat index (beatScene); the AI verbs edit the scene off-script.
const BEAT_IDS = ['hang', 'plant', 'bar', 'ask_part', 'forty', 'move', 'ask_base', 'from_thirty', 'ask_theatre', 'theatre', 'relabel'];
const STEP_OF = [1, 2, 3, 4, 4, 5, 6, 6, 7, 7, 8];
const ASK_BEATS = [3, 6, 8];
const LAST = BEAT_IDS.length - 1;
type Kind = 'price' | 'foot' | 'pop';
type Side = '' | 'before' | 'after';
type Scene = { kind: Kind; b: number; a: number; sym: boolean; flag: Side; bar: boolean; stub: boolean; pct: 'hide' | 'ask' | 'show'; relabel: boolean };
const beatScene = (i: number): Scene => {
  const sc: Scene = { kind: 'price', b: 30, a: 42, sym: false, flag: '', bar: false, stub: false, pct: 'hide', relabel: false };
  if (i >= 8) { sc.kind = 'foot'; sc.b = 160; sc.a = 100; }
  if (i === 10) { sc.kind = 'pop'; sc.b = 100; sc.a = 165; sc.sym = true; }
  if (i >= 1 && i !== 8) sc.flag = 'before';
  if (i === 5 || i === 6) sc.flag = 'after';
  if (i >= 2 && i !== 8) { sc.bar = true; sc.stub = true; }
  if (i === 3) sc.pct = 'ask';
  if (i >= 4 && i !== 8) sc.pct = 'show';
  if (i === 10) sc.relabel = true;
  return sc;
};
const nf = (v: number) => (Math.round(v * 100) / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const r1 = (v: number) => Math.round(v * 10) / 10;
const nf1 = (v: number) => r1(v).toLocaleString('en-IN', { maximumFractionDigits: 1 });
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
const fitPx = (s: string, maxW: number, base: number, wt = 600) => Math.min(base, (base * Math.max(1, maxW)) / Math.max(1, tw(s, base, wt)));
const reduceMotion = () => {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch { return false; }
};
const Tick = () => (
  <svg viewBox="0 0 16 16" width="0.95em" height="0.95em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8.5 6.5 12 13 4.5" />
  </svg>
);
const CONF = ['#4A4DC9', '#FF7212', '#F2A93B', '#1E9E62', '#3E7CC0', '#FC9145'];
// derived numbers of a scene (pure)
const derive = (sc: Scene) => {
  const base = sc.flag === 'after' ? sc.a : sc.b;
  const change = Math.abs(sc.a - sc.b);
  const inc = sc.a >= sc.b;
  const exact = base > 0 ? (change / base) * 100 : 0;
  const ofExact = base > 0 ? (sc.a / base) * 100 : 0;
  return { base, change, inc, exact, pct: r1(exact), ofExact, ofPct: r1(ofExact) };
};
const fmtV = (sc: Scene, v: number) => (sc.sym ? (Math.abs(v - sc.b) < 1e-9 ? 'p' : nf(v / sc.b) + 'p') : sc.kind === 'price' ? '₹' + nf(v) : nf(v));
const fmtN = (sc: Scene, v: number) => (sc.sym ? (Math.abs(v - sc.b) < 1e-9 ? 'p' : nf(v / sc.b) + 'p') : nf(v));
const eqs = (exact: number) => (Math.abs(r1(exact) - exact) > 1e-9 ? '≈' : '=');
// educator request 2026-10-05: every question the AI asks shows options to tap. One try, then the right one is shown.
// right = what the reveal beat shows: beat 4 'forty' (40%), beat 7 'from_thirty' (from ₹30), beat 9 'theatre' (37.5% decrease).
const pctOf = (n: number, d: number) => String(r1((n / d) * 100));
const OPTS: Record<number, { ids: string[]; right: string; v: Record<string, any> }> = (() => {
  const p = beatScene(3), m = beatScene(6), q = beatScene(8);
  const cp = Math.abs(p.a - p.b), cq = Math.abs(q.a - q.b);
  return {
    // 12 = the change read as a percent · 12 ÷ 42 = the wrong base · 12 ÷ 30 = right · 42 ÷ 30 = forgot to take away the 100%
    3: { ids: [String(cp), pctOf(cp, p.a), pctOf(cp, p.b), pctOf(p.a, p.b)], right: pctOf(cp, p.b), v: { r: pctOf(cp, p.b), c: cp, b: p.b } },
    // from ₹30 = right (where we started) · from ₹42 = the wrong base · either = 'the base does not matter'
    6: { ids: ['before', 'after', 'either'], right: 'before', v: { r: fmtV(m, m.b) } },
    // 60 ÷ 100 = the wrong base · 60 ÷ 160 = right · 100 ÷ 160 = what is left, not the change
    8: { ids: [pctOf(cq, q.a), pctOf(cq, q.b), pctOf(q.a, q.b)], right: pctOf(cq, q.b), v: { r: pctOf(cq, q.b), c: cq, b: q.b } },
  };
})();
const normPick = (id: any) => {
  const k = String(id == null ? '' : id).trim().toLowerCase().replace(/rupees?|percent|rs\.?|inr|decrease|from|[₹%,\s−-]/g, '');
  return /^\d+(\.\d+)?$/.test(k) ? String(parseFloat(k)) : k;
};

const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Before & After', hi: 'पहले और बाद में', gu: 'પહેલાં અને પછી' },
  startTag: { en: 'Clip the 100% flag. Measure the change.', hi: '100% का झंडा लगाओ। बदलाव मापो।', gu: '100% નો ઝંડો લગાવો. ફેરફાર માપો.' },
  startArt: { en: 'Two price tags on a rail and a 100% flag', hi: 'रेल पर दो कीमत टैग और 100% का झंडा', gu: 'રેલ પર બે કિંમત ટૅગ અને 100% નો ઝંડો' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  fin: { en: 'Finish', hi: 'पूरा करो', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished', hi: 'पूरा हुआ', gu: 'પૂર્ણ થયું' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  kick: { en: 'Step {i} of {n}', hi: 'चरण {i} / {n}', gu: 'પગલું {i} / {n}' },
  n0: { en: 'Two price tags', hi: 'दो कीमत टैग', gu: 'બે કિંમત ટૅગ' },
  n1: { en: 'Plant the flag', hi: 'झंडा लगाओ', gu: 'ઝંડો લગાવો' },
  n2: { en: 'Bar and stub', hi: 'पट्टी और टुकड़ा', gu: 'પટ્ટી અને ટુકડો' },
  n3: { en: 'What part?', hi: 'कितना भाग?', gu: 'કેટલો ભાગ?' },
  n4: { en: 'Forty percent', hi: 'चालीस प्रतिशत', gu: 'ચાલીસ ટકા' },
  n5: { en: 'Move the flag', hi: 'झंडा खिसकाओ', gu: 'ઝંડો ખસેડો' },
  n6: { en: 'Which flag?', hi: 'कौन सा झंडा?', gu: 'કયો ઝંડો?' },
  n7: { en: 'From thirty', hi: 'तीस से', gu: 'ત્રીસથી' },
  n8: { en: 'Your turn', hi: 'तुम्हारी बारी', gu: 'તમારો વારો' },
  n9: { en: 'The theatre', hi: 'थिएटर', gu: 'થિયેટર' },
  n10: { en: 'One bar, two labels', hi: 'एक पट्टी, दो नाम', gu: 'એક પટ્ટી, બે નામ' },
  p0: { en: 'Tomatoes, before and after.', hi: 'टमाटर, पहले और बाद में।', gu: 'ટામેટાં, પહેલાં અને પછી.' },
  p1: {
    en: "The question says 'from ₹30'. So ₹30 is our 100%. The flag goes here.",
    hi: "प्रश्न कहता है '₹30 से'। तो ₹30 हमारा 100% है। झंडा यहाँ लगता है।",
    gu: "પ્રશ્ન કહે છે '₹30 થી'. તો ₹30 આપણા 100% છે. ઝંડો અહીં લાગે છે.",
  },
  p2: {
    en: 'Here is the ₹30. And here is the extra ₹12 sticking out.',
    hi: 'यह रहे ₹30। और यह रहे बाहर निकले अतिरिक्त ₹12।',
    gu: 'આ રહ્યા ₹30. અને આ રહ્યા બહાર નીકળેલા વધારાના ₹12.',
  },
  p3: { en: 'The bar is ₹30. The stub is ₹12.', hi: 'पट्टी ₹30 की है। टुकड़ा ₹12 का है।', gu: 'પટ્ટી ₹30 ની છે. ટુકડો ₹12 નો છે.' },
  q3: { en: '12 is what part of 30?', hi: '12, 30 का कितना भाग है?', gu: '12, 30 નો કેટલો ભાગ છે?' },
  p4: { en: 'A bit less than half… it is two-fifths. 40%.', hi: 'आधे से थोड़ा कम… यह दो-बटा-पाँच है। 40%।', gu: 'અડધાથી થોડું ઓછું… તે બે-પંચમાંશ છે. 40%.' },
  p5: {
    en: 'Watch what happens if I move the 100% to ₹42. Same ₹12. Different answer. Only the flag moved.',
    hi: 'देखो, अगर मैं 100% को ₹42 पर ले जाऊँ तो क्या होता है। वही ₹12। अलग उत्तर। बस झंडा हिला।',
    gu: 'જુઓ, જો હું 100% ને ₹42 પર લઈ જાઉં તો શું થાય છે. એ જ ₹12. જુદો જવાબ. ફક્ત ઝંડો ખસ્યો.',
  },
  p6: { en: 'Same ₹12: 40% from ₹30, 28.6% from ₹42.', hi: 'वही ₹12: ₹30 से 40%, ₹42 से 28.6%।', gu: 'એ જ ₹12: ₹30 થી 40%, ₹42 થી 28.6%.' },
  q6: {
    en: "So which flag position does the question want, 'from ₹30' or 'from ₹42'?",
    hi: "तो प्रश्न झंडा कहाँ चाहता है, '₹30 से' या '₹42 से'?",
    gu: "તો પ્રશ્ન ઝંડો ક્યાં માગે છે, '₹30 થી' કે '₹42 થી'?",
  },
  p7: { en: 'From ₹30. 40%.', hi: '₹30 से। 40%।', gu: '₹30 થી. 40%.' },
  p8: { en: 'A theatre: 160 people before, 100 now. Your turn.', hi: 'एक थिएटर: पहले 160 लोग, अब 100। तुम्हारी बारी।', gu: 'એક થિયેટર: પહેલાં 160 લોકો, હવે 100. તમારો વારો.' },
  q8: { en: 'Where does the flag go, and what is the answer?', hi: 'झंडा कहाँ जाएगा, और उत्तर क्या है?', gu: 'ઝંડો ક્યાં જશે, અને જવાબ શું છે?' },
  p9: {
    en: 'On 160, where we started. 60 less out of 160: a 37.5% decrease.',
    hi: '160 पर, जहाँ से शुरू किया। 160 में से 60 कम: 37.5% की कमी।',
    gu: '160 પર, જ્યાંથી શરૂ કર્યું. 160 માંથી 60 ઓછા: 37.5% ઘટાડો.',
  },
  p10: {
    en: 'One bar, two labels. Up by 65%, or 165% of the original. Identical.',
    hi: 'एक पट्टी, दो नाम। 65% बढ़ी, या मूल की 165%। बिल्कुल एक जैसे।',
    gu: 'એક પટ્ટી, બે નામ. 65% વધી, અથવા મૂળના 165%. બરાબર એકસરખા.',
  },
  flag: { en: '100% is here', hi: '100% यहाँ है', gu: '100% અહીં છે' },
  before: { en: 'BEFORE', hi: 'पहले', gu: 'પહેલાં' },
  after: { en: 'AFTER', hi: 'बाद में', gu: 'પછી' },
  cap: { en: 'Measuring against {v} ({w}).', hi: '{v} से माप रहे हैं ({w})।', gu: '{v} સામે માપીએ છીએ ({w}).' },
  w_before_price: { en: 'the before price', hi: 'पहले की कीमत', gu: 'પહેલાંની કિંમત' },
  w_after_price: { en: 'the after price', hi: 'बाद की कीमत', gu: 'પછીની કિંમત' },
  w_before_foot: { en: 'the before footfall', hi: 'पहले के दर्शक', gu: 'પહેલાંના દર્શકો' },
  w_after_foot: { en: 'the after footfall', hi: 'बाद के दर्शक', gu: 'પછીના દર્શકો' },
  w_before_pop: { en: 'the 1961 population', hi: '1961 की जनसंख्या', gu: '1961 ની વસ્તી' },
  w_after_pop: { en: 'the 1991 population', hi: '1991 की जनसंख्या', gu: '1991 ની વસ્તી' },
  base100: { en: '100% = {v}', hi: '100% = {v}', gu: '100% = {v}' },
  ofLbl: { en: '{p}% of {v}', hi: '{v} का {p}%', gu: '{v} ના {p}%' },
  ofCalc: { en: '{a} = {p}% of {b}', hi: '{a} = {b} का {p}%', gu: '{a} = {b} ના {p}%' },
  offH: { en: 'The AI’s own numbers', hi: 'AI की अपनी संख्याएँ', gu: 'AI ની પોતાની સંખ્યાઓ' },
  offP: { en: 'Before {b}, after {a}.', hi: 'पहले {b}, बाद में {a}।', gu: 'પહેલાં {b}, પછી {a}.' },
  boardAria: { en: 'Before {b}, after {a}. {f}', hi: 'पहले {b}, बाद में {a}। {f}', gu: 'પહેલાં {b}, પછી {a}. {f}' },
  flagOn: { en: 'The 100% flag is on {v}.', hi: '100% का झंडा {v} पर है।', gu: '100% નો ઝંડો {v} પર છે.' },
  flagNone: { en: 'No flag yet.', hi: 'अभी कोई झंडा नहीं।', gu: 'હજી ઝંડો નથી.' },
  c_title: { en: 'Flag planted right!', hi: 'झंडा सही जगह!', gu: 'ઝંડો સાચી જગ્યાએ!' },
  c_sub: { en: 'The base is where you started.', hi: 'आधार वहीं है जहाँ से शुरू किया।', gu: 'આધાર ત્યાં જ છે જ્યાંથી શરૂ કર્યું.' },
  c_msg: {
    en: 'A change is always measured against where you started, not where you ended.',
    hi: 'बदलाव हमेशा शुरुआत से मापा जाता है, अंत से नहीं।',
    gu: 'ફેરફાર હંમેશાં શરૂઆતથી મપાય છે, અંતથી નહીં.',
  },
  c_tag: { en: 'change ÷ original × 100', hi: 'बदलाव ÷ मूल × 100', gu: 'ફેરફાર ÷ મૂળ × 100' },
  r1: { en: 'Base = where you started', hi: 'आधार = जहाँ से शुरू किया', gu: 'આધાર = જ્યાંથી શરૂ કર્યું' },
  r2: { en: '12 ÷ 30 × 100 = 40%', hi: '12 ÷ 30 × 100 = 40%', gu: '12 ÷ 30 × 100 = 40%' },
  r3: { en: '60 ÷ 160 × 100 = 37.5%', hi: '60 ÷ 160 × 100 = 37.5%', gu: '60 ÷ 160 × 100 = 37.5%' },
  r4: { en: 'up 65% = 165% of p', hi: '65% बढ़ी = p का 165%', gu: '65% વધી = p ના 165%' },
  fromV: { en: 'from {v}', hi: '{v} से', gu: '{v} થી' },
  either: { en: 'Either one', hi: 'कोई भी', gu: 'કોઈ પણ' },
  decV: { en: '{p}% decrease', hi: '{p}% की कमी', gu: '{p}% ઘટાડો' },
  fb3ok: { en: 'Right! {c} ÷ {b} × 100 = {r}%.', hi: 'सही! {c} ÷ {b} × 100 = {r}%।', gu: 'સાચું! {c} ÷ {b} × 100 = {r}%.' },
  fb3no: {
    en: 'Not quite. The answer is {r}%: {c} ÷ {b} × 100 = {r}%.',
    hi: 'पूरी तरह नहीं। सही उत्तर {r}% है: {c} ÷ {b} × 100 = {r}%।',
    gu: 'બરાબર નથી. સાચો જવાબ {r}% છે: {c} ÷ {b} × 100 = {r}%.',
  },
  fb6ok: { en: 'Right! From {r}, where we started.', hi: 'सही! {r} से, जहाँ से शुरू किया।', gu: 'સાચું! {r} થી, જ્યાંથી શરૂ કર્યું.' },
  fb6no: {
    en: "Not quite. The answer is from {r}: the question says 'from {r}'.",
    hi: "पूरी तरह नहीं। सही उत्तर '{r} से' है: प्रश्न कहता है '{r} से'।",
    gu: "બરાબર નથી. સાચો જવાબ '{r} થી' છે: પ્રશ્ન કહે છે '{r} થી'.",
  },
  fb8ok: { en: 'Right! Flag on {b}: a {r}% decrease.', hi: 'सही! झंडा {b} पर: {r}% की कमी।', gu: 'સાચું! ઝંડો {b} પર: {r}% ઘટાડો.' },
  fb8no: {
    en: 'Not quite. Flag on {b}: {c} ÷ {b} × 100 = {r}% decrease.',
    hi: 'पूरी तरह नहीं। झंडा {b} पर: {c} ÷ {b} × 100 = {r}% की कमी।',
    gu: 'બરાબર નથી. ઝંડો {b} પર: {c} ÷ {b} × 100 = {r}% ઘટાડો.',
  },
};

const TOOL_CSS = `
/* a short, wide landscape modal (431-519px tall, >=1100px wide, e.g. the CV at 1366x440-520; narrower would wrap '37.5% decrease'): options in two columns so the answered panel (options + feedback) fits */
:where(.tp.lowh) .panel .opts{grid-template-columns:1fr 1fr}
:where(.tp){--part:#F2A93B;--part-soft:#FDEBCB;--part-ink:#7A4A00;--fillb:#3E7CC0;--bad-soft:#FBE1E1;--kraft:#EFD5AA;--kraft-ink:#5E4220;--rail:#9AA3B5}
:where(.tp) .app{grid-template-columns:minmax(0,1fr)}
:where(.tp.short.land) main{grid-template-columns:minmax(0,1fr) minmax(260px,34%)}
:where(.tp) .steps li:not(.cur) span{display:none}
:where(.tp) .steps li:not(.cur){padding:2px}
:where(.tp.portrait) .ttl{display:none}
:where(.tp.portrait) .steps{gap:2px}
:where(.tp.portrait) .steps li{padding:0}
:where(.tp.portrait) .steps li b{width:20px;height:20px}
:where(.tp) .panel .pin{flex-shrink:0}
:where(.tp) .panel .pin>*{flex-shrink:0}
:where(.tp) .panel h2{white-space:nowrap}
:where(.tp) .panel .cap{margin:0;font-size:13.5px;font-weight:600;color:var(--ink);background:var(--part-soft);border-left:4px solid var(--part);border-radius:8px;padding:6px 10px}
:where(.tp) #board .ba-fade{transition:opacity .45s ease-out}
:where(.tp) .ccard .recap{grid-template-columns:1fr 1fr}
:where(.tp) .ccard .recap.one{grid-template-columns:1fr}
:where(.tp:not(.short)) .panel .opts,:where(.tp:not(.short)) .panel .fb{margin-top:8px}
:where(.tp) .pin.asking>.kick,:where(.tp) .pin.asking>.cap,:where(.tp) .pin.asking>.result{display:none}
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
  const tm = useRef<any>(null);
  const focusTm = useRef<any>(null);
  const celebBtnRef = useRef<HTMLButtonElement | null>(null);
  const flagPrev = useRef<{ side: Side; x: number } | null>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(focusTm.current); }, []);

  const canNext = () => {
    const s = S.current;
    return s.screen === 'app' && !s.celeb && !s.finished && s.settled;
  };
  const snapshot = () => {
    const s = S.current, sc: Scene = s.sc;
    const d = derive(sc);
    const shown = sc.stub && sc.pct === 'show';
    return {
      toolId: TOOL_ID,
      screen: s.screen,
      stage: s.beat,
      stageCount: BEAT_IDS.length,
      beatId: BEAT_IDS[s.beat],
      teachingStep: STEP_OF[s.beat],
      askBeat: ASK_BEATS.includes(s.beat) && !s.off,
      canNext: canNext(),
      settled: s.settled,
      finished: s.finished,
      celebrationOpen: s.celeb,
      lang: langRef.current,
      offScript: s.off,
      story: sc.kind,
      before: sc.sym ? 'p' : sc.b,
      after: sc.sym ? fmtV(sc, sc.a) : sc.a,
      unit: sc.sym ? 'p' : sc.kind === 'price' ? '₹' : '',
      flagOn: sc.flag || null,
      base: sc.flag ? (sc.sym ? fmtV(sc, d.base) : d.base) : null,
      barShown: sc.bar,
      stubShown: sc.stub,
      direction: d.inc ? 'increase' : 'decrease',
      change: sc.stub ? (sc.sym ? nf(d.change / sc.b) + 'p' : d.change) : null,
      percentShown: shown,
      percent: shown && !sc.relabel ? d.pct : null,
      relabelled: sc.relabel,
      percentOf: sc.relabel ? d.ofPct : null,
      options: !s.off && OPTS[s.beat] ? OPTS[s.beat].ids : null,
      picked: s.pick,
      pickedCorrect: s.pick != null && !s.off && OPTS[s.beat] ? s.pick === OPTS[s.beat].right : null,
    };
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
  const render = () => {
    bump();
    const st = snapshot();
    pushState(st);
    emit({ type: 'state', state: st });
  };

  // ---------- beats ----------
  const settle = () => {
    S.current.settled = true;
    render();
  };
  const CUE = ['place', 'snap', 'draw', 'tap', 'good', 'whoosh', '', 'whoosh', 'place', 'draw', 'draw'];
  const DUR = [450, 500, 950, 300, 350, 650, 250, 650, 450, 950, 0];
  const enterBeat = (i: number) => {
    const s = S.current;
    clearTimeout(tm.current);
    s.beat = i;
    s.sc = beatScene(i);
    s.off = false;
    s.pick = null;
    s.settled = false;
    const rm = reduceMotion();
    if (CUE[i]) Snd.cue(CUE[i]);
    if (i === 10 && !rm) {
      // first the 100% bar + 65% stub, then the whole thing is relabelled as one 165% block
      s.sc.relabel = false;
      tm.current = setTimeout(() => {
        s.sc = beatScene(10);
        Snd.cue('fit');
        render();
        tm.current = setTimeout(settle, 650);
      }, 1500);
    } else {
      tm.current = setTimeout(settle, rm ? 40 : DUR[i]);
    }
    render();
  };
  const start = () => {
    const s = S.current;
    if (s.screen === 'app') return false;
    s.screen = 'app';
    s.celeb = false;
    s.answers = {};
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
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: { beat: BEAT_IDS[s.beat], offScript: s.off, answers: s.answers },
      learned: [
        'The base of a percentage change is the starting value: ₹30 → ₹42 is 12 ÷ 30 × 100 = 40% (not 12 ÷ 42 ≈ 28.6%).',
        'Decrease uses the same recipe: 160 → 100 is 60 ÷ 160 × 100 = 37.5%; up by 65% is the same as 165% of the original.',
      ],
    });
    render();
    return true;
  };
  const reset = () => {
    const s = S.current;
    clearTimeout(tm.current);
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
    const nx = fn({ ...s.sc });
    if (!nx) return false;
    clearTimeout(tm.current);
    if (s.screen !== 'app') { s.screen = 'app'; s.celeb = false; }
    s.sc = nx;
    s.off = true;
    s.settled = true;
    ev('board_changed', { verb, ...detail });
    render();
    return snapshot();
  };
  const unitKind = (u: any, sc: Scene): Kind => (u === '₹' || u === 'rs' || u === 'INR' ? 'price' : typeof u === 'string' ? 'foot' : sc.kind === 'pop' ? 'foot' : sc.kind);
  const setBefore = (v: any, u?: any) => {
    const x = numArg(v, 0.01, 1e7);
    if (x == null) return false;
    return edit('setBefore', (sc) => ({ ...sc, b: x, sym: false, kind: unitKind(u, sc), relabel: false }), { before: x });
  };
  const setAfter = (v: any, u?: any) => {
    const x = numArg(v, 0.01, 1e7);
    if (x == null) return false;
    return edit('setAfter', (sc) => ({ ...sc, a: x, sym: false, kind: unitKind(u, sc), relabel: false }), { after: x });
  };
  const moveFlag = (to?: any) => {
    const cur: Side = S.current.sc.flag;
    const side: Side = to === 'before' || to === 'after' ? to : cur === 'before' ? 'after' : 'before';
    Snd.cue('whoosh');
    return edit('moveFlag', (sc) => ({ ...sc, flag: side }), { to: side });
  };
  const showStub = (on: any = true) => {
    const yes = on !== false && on !== 'false' && on !== 0;
    if (yes) Snd.cue('draw');
    return edit('showStub', (sc) => (yes ? { ...sc, bar: true, stub: true, flag: sc.flag || 'before' } : { ...sc, stub: false, pct: 'hide', relabel: false }), { on: yes });
  };
  const showPercent = (on: any = true) => {
    const mode = on === 'ask' ? 'ask' : on === false || on === 'false' || on === 0 ? 'hide' : 'show';
    return edit('showPercent', (sc) => (mode === 'hide' ? { ...sc, pct: 'hide' } : { ...sc, bar: true, stub: true, flag: sc.flag || 'before', pct: mode }), { mode });
  };
  const relabel = (on: any = true) => {
    const yes = on !== false && on !== 'false' && on !== 0;
    Snd.cue('fit');
    return edit('relabel', (sc) => ({ ...sc, bar: true, stub: true, flag: sc.flag || 'before', pct: yes ? 'show' : sc.pct, relabel: yes }), { on: yes });
  };
  const clear = () => edit('clear', (sc) => ({ ...sc, flag: '', bar: false, stub: false, pct: 'hide', relabel: false }));
  // the student's tap (or a spoken answer the AI relays): one try, then the right option is shown
  const choose = (id: any) => {
    const s = S.current;
    const o = s.screen === 'app' && !s.off && !s.celeb && !s.finished ? OPTS[s.beat] : null;
    let k = normPick(id);
    if (o && !o.ids.includes(k) && o.ids.includes('before')) k = k === String(s.sc.b) ? 'before' : k === String(s.sc.a) ? 'after' : k;
    if (!o || !o.ids.includes(k) || s.pick != null) return false;
    s.pick = k;
    const ok = k === o.right;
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
    setBefore,
    setAfter,
    moveFlag,
    showStub,
    showPercent,
    relabel,
    clear,
    choose,
    setLang: (l: any) => { setLangState(normLang(l)); return true; },
    setParam: (name: string, value: any) => {
      if (name === 'lang') { setLangState(normLang(value)); return true; }
      if (name === 'muted') { setSound(!value); return true; }
      if (name === 'before') return setBefore(value);
      if (name === 'after') return setAfter(value);
      if (name === 'flag') return moveFlag(value);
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
  const optLabel = (id: string) =>
    beat === 6 ? (id === 'either' ? t('either') : t('fromV', { v: fmtV(sc, id === 'after' ? sc.a : sc.b) })) : beat === 8 ? t('decV', { p: id }) : id + '%';

  // panel
  const calc: string[] = [];
  if (sc.stub && sc.relabel) {
    calc.push(`${fmtN(sc, sc.b)} ${dv.inc ? '+' : '−'} ${sc.sym ? nf(dv.change / sc.b) + 'p' : nf(dv.change)} = ${fmtN(sc, sc.a)}`);
    calc.push(t('ofCalc', { a: fmtN(sc, sc.a), p: nf1(dv.ofExact), b: fmtN(sc, dv.base) }).replace(' = ', ` ${eqs(dv.ofExact)} `));
  } else if (sc.stub && sc.pct === 'show') {
    const chg = sc.sym ? nf(dv.change / sc.b) + 'p' : nf(dv.change);
    calc.push(`${chg} ÷ ${fmtN(sc, dv.base)} × 100 ${eqs(dv.exact)} ${nf1(dv.exact)}%`);
  }
  const qKey = !s.off && ASK_BEATS.includes(beat) ? 'q' + beat : '';
  const capTxt = sc.flag ? t('cap', { v: fmtV(sc, dv.base), w: t('w_' + sc.flag + '_' + sc.kind) }) : '';
  const panelBody = (
    <div className={'pin' + (opt && H < 600 ? ' asking' : '')}>
      <div className="kick">{t('kick', { i: beat + 1, n: BEAT_IDS.length })}</div>
      <h2>{s.off ? t('offH') : t('n' + beat)}</h2>
      <p className="prompt">{s.off ? t('offP', { b: fmtV(sc, sc.b), a: fmtV(sc, sc.a) }) : t('p' + beat)}</p>
      {qKey ? <p className="q">{t(qKey)}</p> : null}
      {opt ? (
        <div className="opts" role="group" aria-label={t(qKey)} data-region="answer_options">
          {opt.ids.map((id) => {
            const done = s.pick != null;
            const c = !done ? '' : id === opt.right ? ' right' : id === s.pick ? ' wrong' : '';
            return (
              <button key={id} type="button" className={'opt' + c} data-action="choose" data-id={id} disabled={done}
                aria-pressed={s.pick === id ? 'true' : 'false'} onClick={() => choose(id)}>
                {optLabel(id)}
              </button>
            );
          })}
        </div>
      ) : null}
      {opt && s.pick != null ? (
        <p className={'fb' + (s.pick === opt.right ? ' good' : ' warn')} role="status">
          {t('fb' + beat + (s.pick === opt.right ? 'ok' : 'no'), opt.v)}
        </p>
      ) : null}
      {capTxt ? <p className="cap" data-region="base_caption">{capTxt}</p> : null}
      {calc.length ? (
        <div className="result" data-region="working">
          {calc.map((l, i) => (
            <div className="calc" key={i}>{l}</div>
          ))}
        </div>
      ) : null}
    </div>
  );
  const sig = [screen, lang, beat, JSON.stringify(sc), s.off ? 1 : 0, s.pick, Math.round(W), Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  // board
  const drawBoard = () => {
    const sw = SW, sh = SH;
    if (sw < 40 || sh < 40) return null;
    const rm = reduceMotion();
    const fs = clamp(Math.min(sw / 30, sh / 14.2), 13, 30);
    const padX = Math.max(14, fs * 0.9);
    const x0 = padX, L = Math.max(60, sw - 2 * padX);
    const strL = fs * 2.9, tagH = fs * 3.6, gapT = fs * 0.9, labRow = fs * 1.5, barH = clamp(fs * 2.1, 26, 64), readRow = fs * 1.9;
    const T = fs * 0.5 + strL + tagH + gapT + labRow + barH + readRow;
    const y0 = Math.max(4, (sh - T) / 2);
    const railY = y0 + fs * 0.5;
    const tagTop = railY + strL, tagBot = tagTop + tagH;
    const labTop = tagBot + gapT, labBase = labTop + fs * 1.05;
    const barTop = labTop + labRow, barBot = barTop + barH;
    const readBase = barBot + fs * 1.4;
    // tags
    const fsT = Math.max(12, fs * 0.72), fsV = fs * 1.3;
    const tags = (['before', 'after'] as const).map((side, i) => {
      const cx = sw * (i ? 0.73 : 0.27);
      const lab = t(side), val = fmtV(sc, side === 'before' ? sc.b : sc.a);
      const w = Math.max(tw(lab, fsT, 700) + fs * 1.6, tw(val, fsV, 800) + fs * 1.6, fs * 4.4);
      return { side, cx, lab, val, w };
    });
    // flag (pennant on a pole, clipped to the tag's string)
    const fsP = Math.max(12, fs * 0.68);
    const ptxt = t('flag');
    const pw = tw(ptxt, fsP, 700) + fs * 1.1, ph = fs * 1.4;
    const poleTop = railY + fs * 0.4, poleBot = tagTop + fs * 0.15;
    const flagTag = tags.find((g) => g.side === sc.flag);
    const fx = flagTag ? flagTag.cx + fs * 0.22 : 0;
    const pdir = fx + pw > sw - 4 ? -1 : 1;
    const prev = flagPrev.current;
    const fromX = prev && prev.side && prev.side !== sc.flag ? prev.x : null;
    flagPrev.current = flagTag ? { side: sc.flag, x: fx } : null;
    // bar geometry: one rupee/person always takes the same length
    const k = L / Math.max(sc.b, sc.a, 1e-9);
    const base = dv.base, barEnd = x0 + base * k;
    const lo = Math.min(sc.a, sc.b), hi = Math.max(sc.a, sc.b);
    const sx0 = x0 + lo * k, sx1 = x0 + hi * k, stW = Math.max(2, sx1 - sx0);
    const inset = barH * 0.14;
    const chgTxt = sc.sym ? nf(dv.change / sc.b) + 'p' : (sc.kind === 'price' ? '₹' : '') + nf(dv.change);
    const stubTxt = (dv.inc ? '' : '−') + chgTxt;
    const stubPx = fitPx(stubTxt, stW - 10, fs * 0.95, 700);
    const readTxt = sc.pct === 'ask' ? '?' : (dv.inc ? '+' : '−') + nf1(dv.exact) + '%';
    const fsR = fs * 1.1;
    const readW = tw(readTxt, fsR, 800);
    const readCx = clamp((sx0 + sx1) / 2, x0 + readW / 2, sw - 4 - readW / 2);
    const showRead = sc.stub && sc.pct !== 'hide' && !sc.relabel;
    // label over the bar end
    const endTxt = sc.relabel ? t('ofLbl', { p: nf1(dv.ofExact), v: fmtV(sc, base) }) : t('base100', { v: fmtV(sc, base) });
    const endEdge = sc.relabel ? x0 + sc.a * k : barEnd;
    const fsE = Math.max(12, fs * 0.85);
    const endW = tw(endTxt, fsE, 700);
    const endX = clamp(endEdge, x0 + endW, sw - 4);
    const blockW = Math.max(2, sc.a * k);
    const blockTxt = fmtV(sc, sc.a);
    const blockPx = fitPx(blockTxt, blockW - 12, fs * 0.95, 700);
    const ease = (d: number) => ({ duration: rm ? 0 : d, ease: 'easeOut' as const });
    const tagPath = (cx: number, w: number) => {
      const c = fs * 0.7, l = cx - w / 2, r = cx + w / 2;
      return `M${l + c},${tagTop} L${r - c},${tagTop} L${r},${tagTop + c} L${r},${tagBot} L${l},${tagBot} L${l},${tagTop + c} Z`;
    };
    const pennant = `M0,0 L${pdir * pw},0 L${pdir * (pw - ph * 0.32)},${ph / 2} L${pdir * pw},${ph} L0,${ph} Z`;

    return (
      <g>
        {/* the shop rail */}
        <g data-region="rail">
          <line x1={sw * 0.06} y1={railY} x2={sw * 0.94} y2={railY} stroke="var(--rail)" strokeWidth={Math.max(4, fs * 0.28)} strokeLinecap="round" />
          <circle cx={sw * 0.06} cy={railY} r={Math.max(4, fs * 0.3)} fill="#7E879A" />
          <circle cx={sw * 0.94} cy={railY} r={Math.max(4, fs * 0.3)} fill="#7E879A" />
        </g>
        {/* the two cardboard price tags */}
        {tags.map((g) => (
          <motion.g key={'tag-' + g.side + sc.kind + g.val} data-region={g.side + '_tag'}
            initial={{ opacity: 0, y: -fs * 0.6 }} animate={{ opacity: 1, y: 0 }} transition={ease(0.35)}>
            <path d={`M${g.cx - fs * 0.32},${railY - fs * 0.05} Q${g.cx},${railY - fs * 0.45} ${g.cx + fs * 0.32},${railY - fs * 0.05}`} fill="none" stroke="#7E879A" strokeWidth={2} />
            <line x1={g.cx} y1={railY} x2={g.cx} y2={tagTop + fs * 0.45} stroke="#8B6B3E" strokeWidth={1.6} />
            <path d={tagPath(g.cx, g.w)} fill="var(--kraft)" stroke="#B98E5A" strokeWidth={1.6} strokeLinejoin="round" />
            <circle cx={g.cx} cy={tagTop + fs * 0.45} r={fs * 0.2} fill="var(--bg)" stroke="#B98E5A" strokeWidth={1.4} />
            <text x={g.cx} y={tagTop + fs * 1.4} fontSize={fsT} fontWeight={700} fill="var(--kraft-ink)" textAnchor="middle" letterSpacing={lang === 'en' ? 1 : 0}>{g.lab}</text>
            <text x={g.cx} y={tagTop + fs * 3.15} fontSize={fsV} fontWeight={800} fill="var(--ink)" textAnchor="middle">{g.val}</text>
          </motion.g>
        ))}

        {/* the measuring bar: its full length is whichever value holds the flag */}
        {sc.bar ? (
          <g data-region="measuring_bar">
            <g className="ba-fade" style={{ opacity: sc.relabel ? 0 : 1 }}>
              <motion.rect key={'bar-' + sc.kind} x={x0} y={barTop} height={barH} rx={6} fill="var(--sea)" stroke="var(--fillb)" strokeWidth={2}
                initial={{ width: 0 }} animate={{ width: Math.max(2, base * k) }} transition={ease(0.4)} />
            </g>
            <g className="ba-fade" style={{ opacity: sc.relabel ? 1 : 0 }}>
              <rect x={x0} y={barTop} width={blockW} height={barH} rx={6} fill="var(--sea)" stroke="var(--fillb)" strokeWidth={2.5} />
              {base < sc.a ? <line x1={barEnd} y1={barTop + 4} x2={barEnd} y2={barBot - 4} stroke="var(--fillb)" strokeWidth={1.5} strokeDasharray="4 4" /> : null}
              {sc.relabel && blockPx >= 12 ? (
                <text x={x0 + blockW / 2} y={barTop + barH / 2} dominantBaseline="central" fontSize={blockPx} fontWeight={700} fill="var(--ink)" textAnchor="middle">{blockTxt}</text>
              ) : null}
            </g>
            <line x1={endEdge} y1={labTop + fs * 1.2} x2={endEdge} y2={barTop} stroke="var(--ink)" strokeWidth={2} />
            <text x={endX} y={labBase} fontSize={fsE} fontWeight={700} fill="var(--primary-ink)" textAnchor="end">{endTxt}</text>
          </g>
        ) : null}
        {/* the change stub: same physical size wherever the flag is */}
        {sc.bar && sc.stub && !sc.relabel ? (
          <motion.g key={'stub-' + sc.kind} data-region="change_stub"
            initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: rm ? 0 : 0.3, delay: rm ? 0 : 0.4 }}>
            <rect x={sx0} y={barTop + inset} width={stW} height={barH - 2 * inset} rx={4}
              fill={dv.inc ? 'var(--part)' : 'var(--bad-soft)'} stroke={dv.inc ? '#C9831A' : 'var(--bad)'} strokeWidth={2}
              strokeDasharray={dv.inc ? undefined : '6 4'} />
            {stubPx >= 12 ? (
              <text x={sx0 + stW / 2} y={barTop + barH / 2} dominantBaseline="central" fontSize={stubPx} fontWeight={700} fill={dv.inc ? 'var(--ink)' : 'var(--bad)'} textAnchor="middle">{stubTxt}</text>
            ) : null}
          </motion.g>
        ) : null}
        {showRead ? (
          <g data-region="stub_percent">
            <text key={readTxt} x={readCx} y={readBase} fontSize={fsR} fontWeight={800} fill={sc.pct === 'ask' ? 'var(--primary-ink)' : dv.inc ? 'var(--part-ink)' : 'var(--bad)'} textAnchor="middle">{readTxt}</text>
          </g>
        ) : null}

        {/* the 100% flag: unclips, travels, clips onto the other tag (400 ms) */}
        {flagTag ? (
          <motion.g key={'flag-' + sc.flag} data-region="base_flag"
            initial={fromX != null ? { x: fromX, y: poleTop, opacity: 1 } : { x: fx, y: poleTop - fs, opacity: 0 }}
            animate={fromX != null ? { x: fx, y: [poleTop, poleTop - fs * 0.8, poleTop - fs * 0.8, poleTop], opacity: 1 } : { x: fx, y: poleTop, opacity: 1 }}
            transition={fromX != null ? { duration: rm ? 0 : 0.4, ease: 'easeInOut', y: { duration: rm ? 0 : 0.4, times: [0, 0.2, 0.8, 1] } } : ease(0.35)}>
            <line x1={0} y1={0} x2={0} y2={poleBot - poleTop} stroke="var(--ink)" strokeWidth={2.5} strokeLinecap="round" />
            <path d={pennant} fill="var(--part)" stroke="#C9831A" strokeWidth={1.5} strokeLinejoin="round" />
            <text x={(pdir * (pw - ph * 0.32)) / 2} y={ph / 2} dominantBaseline="central" fontSize={fsP} fontWeight={700} fill="var(--ink)" textAnchor="middle">{ptxt}</text>
            <rect x={-fs * 0.3} y={poleBot - poleTop - fs * 0.3} width={fs * 0.6} height={fs * 0.42} rx={2} fill="#5B6275" />
          </motion.g>
        ) : null}
      </g>
    );
  };

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', F.land && !F.short && H < 520 && W >= 1100 && 'lowh'].filter(Boolean).join(' ');
  const celebOpen = s.celeb;
  const recap = [t('r1'), t('r2'), t('r3'), t('r4')];
  const ariaBoard = t('boardAria', { b: fmtV(sc, sc.b), a: fmtV(sc, sc.a), f: sc.flag ? t('flagOn', { v: fmtV(sc, dv.base) }) : t('flagNone') });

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
                <line x1="20" y1="22" x2="310" y2="22" stroke="#9AA3B5" strokeWidth="6" strokeLinecap="round" />
                <line x1="90" y1="22" x2="90" y2="70" stroke="#8B6B3E" strokeWidth="2" />
                <line x1="240" y1="22" x2="240" y2="70" stroke="#8B6B3E" strokeWidth="2" />
                <path d="M68,62 L112,62 L124,74 L124,124 L56,124 L56,74 Z" fill="#EFD5AA" stroke="#B98E5A" strokeWidth="2" strokeLinejoin="round" />
                <path d="M218,62 L262,62 L274,74 L274,124 L206,124 L206,74 Z" fill="#EFD5AA" stroke="#B98E5A" strokeWidth="2" strokeLinejoin="round" />
                <circle cx="90" cy="72" r="4" fill="#F4F5FB" stroke="#B98E5A" strokeWidth="1.5" />
                <circle cx="240" cy="72" r="4" fill="#F4F5FB" stroke="#B98E5A" strokeWidth="1.5" />
                <text x="90" y="110" fontFamily={FONT} fontSize="22" fontWeight="800" fill="#1E2040" textAnchor="middle">₹30</text>
                <text x="240" y="110" fontFamily={FONT} fontSize="22" fontWeight="800" fill="#1E2040" textAnchor="middle">₹42</text>
                <line x1="95" y1="28" x2="95" y2="62" stroke="#1E2040" strokeWidth="2.5" strokeLinecap="round" />
                <path d="M95,28 L139,28 L131,38 L139,48 L95,48 Z" fill="#F2A93B" stroke="#C9831A" strokeWidth="2" strokeLinejoin="round" />
                <rect x="20" y="152" width="207" height="40" rx="7" fill="#DCEAF7" stroke="#3E7CC0" strokeWidth="2.5" />
                <rect x="227" y="158" width="83" height="28" rx="4" fill="#F2A93B" stroke="#C9831A" strokeWidth="2.5" />
                <line x1="227" y1="140" x2="227" y2="152" stroke="#1E2040" strokeWidth="2.5" />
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
            <svg id="board" viewBox={`0 0 ${Math.max(1, SW)} ${Math.max(1, SH)}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={ariaBoard}>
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
