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
// Ratio Table Scaler (std 8 ch10): scale a ratio table by one factor, 5 stages (spice, paint, concrete, library, triangle). Port of the hand-built HTML.

const TOOL_ID = 'M1.S4.T4.C19.2D1'; // e.g. M1.S2.T2.C5.2D1 — must equal the folder name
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

// ---- the HTML's stylesheet, converted (every rule scoped under :where(.tp)) ----
const TOOL_CSS = `
:where(.tp){color-scheme:light;
  --u:calc(min(calc(100*var(--vw)),calc(175*var(--vh)))/100);
  --primary:#4A4DC9; --primary-ink:#3A3DB0; --primary-soft:rgba(74,77,201,.10);
  --accent:#FF7212; --accent-soft:#FFEBDC;
  --g1:#2F6FB3; --g2:#FC9145;
  --ink:#1E2040; --muted:#666985; --line:#E1E3F1; --dot:#CDD0E6; --bg:#F4F5FB; --surface:#FFFFFF;
  --good:#1E9E62; --good-soft:rgba(30,158,98,.10); --warn:#C24716; --warn-soft:#FDECE3; --bad:#D63A3A;
  --pf:clamp(14px,calc(1.35*var(--u)),24px);
  box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);}
:where(.tp) [hidden]{display:none!important}
:where(.tp),:where(.tp) *{box-sizing:border-box}
:where(.tp),:where(.tp){height:100%;margin:0}
:where(.tp){font-family:"Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg);overflow:hidden;-webkit-font-smoothing:antialiased}
:where(.tp) button,:where(.tp) input{font-family:inherit}
:where(.tp) .app{height:100%;display:grid;grid-template-rows:auto 1fr auto;grid-template-columns:minmax(0,1fr)}
:where(.tp) header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 12px;padding:8px 16px;background:var(--surface);border-bottom:1px solid var(--line)}
:where(.tp) .ttl{min-width:0;font-size:clamp(15px,calc(1.6*var(--vw)),20px);font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:where(.tp) .hr{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:4px 10px;margin-left:auto}
:where(.tp) .steps{display:flex;gap:4px;list-style:none;margin:0;padding:0}
:where(.tp) .steps li{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);padding:4px 10px 4px 4px;border-radius:999px;white-space:nowrap}
:where(.tp) .steps li b{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;background:var(--line);color:var(--muted)}
:where(.tp) .steps li.cur{background:var(--primary-soft);color:var(--primary-ink);font-weight:600}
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
:where(.tp) .s-btn{flex:0 0 auto;min-width:calc(20*var(--u));min-height:44px;font-size:max(18px,calc(2.6*var(--u)));font-weight:700;color:#fff;cursor:pointer;
  padding:.42em 2.2em;border:0;border-bottom:max(4px,calc(.45*var(--u))) solid #2b2e8a;border-radius:calc(1.8*var(--u));
  background:var(--primary);touch-action:manipulation}
:where(.tp) .s-btn:active{transform:translateY(2px);border-bottom-width:max(2px,calc(.25*var(--u)))}
:where(.tp) .s-btn:focus-visible,:where(.tp) .ibtn:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
:where(.tp) .s-title{margin:0;max-width:100%;font-size:max(28px,calc(5.4*var(--u)));line-height:1.1;font-weight:800;color:var(--primary-ink);text-align:center;text-wrap:balance}
:where(.tp) .s-tag{margin:0;font-size:max(18px,calc(3.2*var(--u)));line-height:1.2;font-weight:600;color:var(--ink);text-align:center}
:where(.tp) .at-start .ttl{visibility:hidden}
:where(.tp.portrait) .scard{padding:18px 16px}
:where(.tp.portrait) .s-title{font-size:26px}
:where(.tp.portrait) .s-tag{font-size:19px}
:where(.tp.portrait) .s-art svg{max-height:340px}
:where(.tp.short) .start{padding:6px 10px}
:where(.tp.short) .scard{gap:4px;padding:8px 18px 10px}
:where(.tp.short) .s-btn{font-size:16px}
:where(.tp.short) .s-title{font-size:26px}
:where(.tp.short) .s-tag{font-size:17px}
:where(.tp) .fb{padding:9px 12px;border-radius:10px;border-left:4px solid var(--primary);font-size:13.5px;line-height:1.45;background:var(--primary-soft)}
:where(.tp) .fb.good{background:var(--good-soft);border-color:var(--good)}
:where(.tp) .fb.warn{background:rgba(214,58,58,.10);border-color:var(--bad)}
:where(.tp) .hint{padding:9px 12px;border-radius:10px;border-left:4px solid var(--accent);font-size:13.5px;line-height:1.45;background:rgba(255,114,18,.12)}
:where(.tp) .hint b{font-weight:600}
:where(.tp) .btn{font:inherit;font-size:14px;font-weight:600;min-height:44px;padding:9px 16px;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;justify-content:center;gap:6px;white-space:nowrap;touch-action:manipulation}
:where(.tp) .btn:hover{border-color:var(--primary)}
:where(.tp) .btn.primary{background:var(--primary);border-color:var(--primary);color:#fff}
:where(.tp) .btn.check{border-color:var(--accent);color:var(--accent)}
:where(.tp) .btn.accent{background:var(--accent);border-color:var(--accent);color:#fff}
:where(.tp) .btn[aria-pressed="true"]{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}
:where(.tp) .btn[aria-disabled="true"]{opacity:.4;cursor:default}
@keyframes nb{0%,100%{transform:scale(1);outline:3px solid rgba(74,77,201,0)}50%{transform:scale(1.09);outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .btn.primary.nudge{animation:nb 1s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){:where(.tp) .btn.primary.nudge{animation:none;outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .btn:focus-visible,:where(.tp) #board:focus-visible,:where(.tp) .entry input:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
:where(.tp) main{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,34%);min-height:0}
:where(.tp) .panel{padding:14px 16px;display:flex;flex-direction:column;gap:9px;overflow-x:hidden;overflow-y:auto;border-left:1px solid var(--line);background:var(--surface);order:2}
:where(.tp) .stage{order:1;position:relative;min-height:0;min-width:0;background:var(--bg)}
:where(.tp) #board{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
:where(.tp) .kick{font-size:12px;color:var(--muted);font-weight:500}
:where(.tp) .panel h2{margin:0;font-size:clamp(16px,calc(1.6*var(--vw)),21px);line-height:1.3;font-weight:600}
:where(.tp) .prompt{margin:0;font-size:14px;line-height:1.45}
:where(.tp) .prompt b{white-space:nowrap}
:where(.tp) .prompt.q b{white-space:normal}
:where(.tp) .entry{display:flex;gap:8px;align-items:stretch}
:where(.tp) .entry input{flex:0 1 auto;width:5.5em;min-width:4em;font:inherit;font-size:18px;font-weight:600;font-variant-numeric:tabular-nums;padding:6px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
:where(.tp) .entry .btn{flex:0 0 auto}
:where(.tp) .unit{align-self:center;font-size:14px;font-weight:600;color:var(--muted);white-space:nowrap}
:where(.tp) .read{font-size:14px;font-weight:600;padding:6px 10px;border-radius:10px;background:var(--accent-soft);font-variant-numeric:tabular-nums}
:where(.tp) .read b{font-size:1.15em;color:var(--warn)}
:where(.tp) .brow{display:flex;gap:8px;flex-wrap:wrap}
:where(.tp) .note{margin:0;font-size:12.5px;color:var(--muted)}
:where(.tp) .seg{display:flex;flex-wrap:wrap;border:2px solid var(--line);border-radius:14px;overflow:hidden;width:max-content;max-width:100%}
:where(.tp) .seg button{font:inherit;font-size:14px;font-weight:700;min-height:44px;padding:8px 14px;border:0;background:var(--surface);color:var(--ink);cursor:pointer;white-space:nowrap}
:where(.tp) .seg button{flex:1 1 auto}
:where(.tp) .seg button+button{box-shadow:-2px 0 0 var(--line),0 -2px 0 var(--line)}
:where(.tp) .seg button[aria-pressed="true"]{background:var(--primary);color:#fff}
:where(.tp) .seg button:focus-visible{outline:3px solid var(--accent);outline-offset:-3px}
:where(.tp) .stps{display:flex;flex-wrap:wrap;align-items:center;gap:6px}
:where(.tp) .stp{display:inline-flex;align-items:center;border:2px solid var(--line);border-radius:12px;background:var(--surface)}
:where(.tp) .stp button{font:inherit;font-size:20px;font-weight:700;width:44px;height:44px;border:0;background:none;color:var(--primary-ink);cursor:pointer;padding:0}
:where(.tp) .stp button:focus-visible{outline:3px solid var(--accent);outline-offset:-3px;border-radius:10px}
:where(.tp) .stp b{min-width:2.2em;text-align:center;font-size:18px;font-variant-numeric:tabular-nums}
:where(.tp) .stp small{display:block;font-size:12px;font-weight:600;color:var(--muted);text-align:center;line-height:1}
:where(.tp) .colon{font-weight:800;font-size:18px;color:var(--muted)}
:where(.tp) footer{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;padding:8px 12px;background:var(--surface);border-top:1px solid var(--line)}
:where(.tp) footer svg{width:16px;height:16px;flex:none}
@keyframes hlp{0%,100%{filter:none}50%{filter:drop-shadow(0 0 6px #FF7212) drop-shadow(0 0 2px #FF7212)}}
:where(.tp) .hl{animation:hlp .5s ease-in-out 3}
@media (prefers-reduced-motion:reduce){:where(.tp) .hl{animation:none;filter:drop-shadow(0 0 4px #FF7212)}}
:where(.tp.w1000) .steps li:not(.cur) span{display:none}
:where(.tp.w1000) .steps li:not(.cur){padding:2px}
:where(.tp.portrait) main{grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto}
:where(.tp.portrait) .panel{order:2;border-left:0;border-top:1px solid var(--line);max-height:calc(50*var(--vh));padding:8px 14px;gap:6px}
:where(.tp.portrait) header{padding:8px 12px}
:where(.tp.portrait) .hr{gap:8px}
:where(.tp.portrait) .steps{gap:2px}
:where(.tp.portrait) .kick{display:none}
:where(.tp.portrait) .steps li span{display:none}
:where(.tp.portrait) .steps li{padding:1px}
:where(.tp.portrait) .ttl{font-size:15px}
:where(.tp.portrait) footer{gap:6px;padding:8px}
:where(.tp.portrait) .btn{padding:8px 10px;font-size:13px}
:where(.tp.portrait) .btn .tx{display:none}
:where(.tp.portrait) .btn.primary .tx{display:inline}
:where(.tp.short) header{padding:4px 12px}
:where(.tp.short) .steps li span{display:none}
:where(.tp.short) .steps li{padding:2px}
:where(.tp.short) .panel{padding:6px 12px;gap:5px}
:where(.tp.short) .panel h2{font-size:15px}
:where(.tp.short) .kick{display:none}
:where(.tp.short) .prompt{font-size:12.5px;line-height:1.35}
:where(.tp.short) .fb,:where(.tp.short) .hint{font-size:12.5px;padding:4px 9px;line-height:1.35}
:where(.tp.short) .entry input{font-size:16px;padding:3px 10px}
:where(.tp.short) .read{padding:3px 8px;font-size:13px}
:where(.tp.short) footer{padding:4px 10px;flex-wrap:nowrap}
:where(.tp.short) .btn{padding:6px 10px;font-size:13px}
:where(.tp.short) .btn .tx{display:none}
:where(.tp.short) .btn.primary .tx{display:inline}
:where(.tp.mid) .btn .tx{display:none}
:where(.tp.mid) .btn.primary .tx{display:inline}
@media (prefers-reduced-motion:reduce){:where(.tp),:where(.tp) *{transition:none!important}}
:where(.tp) .celeb{position:absolute;inset:0;z-index:20;display:grid;place-items:center;padding:14px;background:rgba(30,32,64,.45)}
:where(.tp) .ccard{position:relative;overflow-x:hidden;overflow-y:auto;width:min(100%,440px);max-height:calc(96*var(--vh));background:var(--surface);border-radius:20px;text-align:center;padding:0 22px 20px;box-shadow:0 18px 50px rgba(30,32,64,.35)}
:where(.tp) .ccard .band{margin:0 -22px;padding:18px 16px 14px;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff}
:where(.tp) .ccard .badge2{width:64px;height:64px;margin:0 auto 6px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;animation:pop .6s cubic-bezier(.2,1.4,.4,1) both}
:where(.tp) .ccard .badge2 svg{width:38px;height:38px}
:where(.tp) .ccard h2{margin:0;font-size:26px;font-weight:700;line-height:1.2}
:where(.tp) .ccard .band p{margin:4px 0 0;font-size:14px;opacity:.95}
:where(.tp) .ccard .msg{margin:14px 0 8px;font-size:15px;line-height:1.45;font-weight:600}
:where(.tp) .ccard .recap{list-style:none;margin:0 0 12px;padding:0;display:grid;grid-template-columns:1fr;gap:6px;text-align:left}
:where(.tp) .ccard .recap li{display:flex;align-items:center;gap:8px;font-size:13.5px;padding:7px 10px;border-radius:10px;background:var(--good-soft);font-variant-numeric:tabular-nums}
:where(.tp) .ccard .recap li b{flex:0 0 auto;width:20px;height:20px;border-radius:50%;background:var(--good);color:#fff;display:grid;place-items:center;font-size:12px}
:where(.tp) .ccard .tag{margin:0 0 14px;font-size:13px;color:var(--muted)}
:where(.tp) .ccard .btn{min-width:150px;font-size:16px;padding:11px 28px}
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
:where(.tp.roomy) .panel{padding:var(--pf) calc(var(--pf)*1.1);gap:calc(var(--pf)*.55)}
:where(.tp.roomy) .kick{font-size:max(12px,calc(var(--pf)*.8))}
:where(.tp.roomy) .panel h2{font-size:calc(var(--pf)*1.4);line-height:1.2}
:where(.tp.roomy) .prompt{font-size:var(--pf);line-height:1.4}
:where(.tp.roomy) .entry input{font-size:calc(var(--pf)*1.2);padding:calc(var(--pf)*.3) calc(var(--pf)*.7)}
:where(.tp.roomy) .panel .btn,:where(.tp.roomy) .seg button{font-size:var(--pf);padding:calc(var(--pf)*.4) var(--pf)}
:where(.tp.roomy) .fb,:where(.tp.roomy) .hint{font-size:calc(var(--pf)*.92);line-height:1.4;padding:calc(var(--pf)*.45) calc(var(--pf)*.75)}
:where(.tp.roomy) .unit,:where(.tp.roomy) .read{font-size:var(--pf)}
:where(.tp.roomy) .note{font-size:max(12px,calc(var(--pf)*.8))}
:where(.tp.roomy) .stp b{font-size:calc(var(--pf)*1.1)}
:where(.tp.roomy) .steps{gap:calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li{font-size:max(14px,calc(var(--pf)*.9));gap:calc(var(--pf)*.4);padding:calc(var(--pf)*.25) calc(var(--pf)*.7) calc(var(--pf)*.25) calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li b{width:max(24px,calc(var(--pf)*1.5));height:max(24px,calc(var(--pf)*1.5));font-size:max(13px,calc(var(--pf)*.8))}
:where(.tp) .pin{display:flex;flex-direction:column;gap:inherit;min-width:0;container-type:inline-size}
:where(.tp.w300) footer{flex-wrap:wrap}
:where(.tp){--wood:#EBDDC3;--wood2:#D6C19B;--ivory:#FBF6EA;--tile:#F1E8D4;--brass:#4A4DC9;--lid:#B9803A;--glass:rgba(255,255,255,.78);--glassS:#B3A58A;--sticker:#FFFFFF;--stickerInk:#1E2040}
:where(.tp) #board text{font-family:"Segoe UI",system-ui,Roboto,"Noto Sans",Arial,sans-serif}
@keyframes rise{from{transform:scaleY(var(--a))}to{transform:scaleY(var(--b))}}
:where(.tp) .liq{transform-box:fill-box;transform-origin:center bottom}
:where(.tp) .liq.rise{animation:rise .7s cubic-bezier(.3,1.35,.5,1) both}
@keyframes glowp{0%,100%{opacity:.35}50%{opacity:.9}}
:where(.tp) .glow{animation:glowp 1.6s ease-in-out 2}
@media (prefers-reduced-motion:reduce){:where(.tp) .liq.rise,:where(.tp) .glow{animation:none}}

:where(.tp) .prompt.q{font-weight:400}
:where(.tp) #scene *{vector-effect:none}
`;

// ---- the HTML's embedded pictures (data URIs): <symbol>s in a hidden defs svg, drawn with <use>. Filled by a script. ----
const IMG: Record<string, string> = {i_tin0: "data:image/webp;base64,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", i_tin1: "data:image/webp;base64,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", i_tin2: "data:image/webp;base64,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", i_bag: "data:image/webp;base64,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", i_bk0: "data:image/webp;base64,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", i_bk1: "data:image/webp;base64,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", i_bk2: "data:image/webp;base64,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", i_tx0: "data:image/webp;base64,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", i_tx1: "data:image/webp;base64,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", i_tx2: "data:image/webp;base64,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"};

// ---- every visible string, three languages. Ids, answer keys, data-* and the units L / cm stay canonical. ----
type TxE = { en: string; hi: string; gu: string };
const TX: Record<string, TxE> = {
  title: { en: 'Ratio Table Scaler', hi: 'अनुपात तालिका स्केलर', gu: 'ગુણોત્તર કોષ્ટક સ્કેલર' },
  st0: { en: 'Spice', hi: 'मसाला', gu: 'મસાલા' },
  st1: { en: 'Paint', hi: 'पेंट', gu: 'રંગ' },
  st2: { en: 'Concrete', hi: 'कंक्रीट', gu: 'કોંક્રીટ' },
  st3: { en: 'Library', hi: 'पुस्तकालय', gu: 'પુસ્તકાલય' },
  st4: { en: 'Triangle', hi: 'त्रिभुज', gu: 'ત્રિકોણ' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  start: { en: 'Start', hi: 'शुरू करें', gu: 'શરૂ કરો' },
  tag: { en: 'Scale a recipe. Keep its shape.', hi: 'एक रेसिपी को बड़ा-छोटा करें। उसका आकार वैसा ही रखें।', gu: 'એક રેસિપીને મોટી-નાની કરો. તેનો આકાર એવો જ રાખો.' },
  artAria: { en: 'A spice jar, a paint tin and a bookshelf with an arrow showing the same multiplier', hi: 'एक मसाले का जार, पेंट का डिब्बा और किताबों की अलमारी, और एक तीर जो वही गुणक दिखाता है', gu: 'એક મસાલાની બરણી, રંગનો ડબ્બો અને પુસ્તકોની છાજલી, અને એ જ ગુણક બતાવતો તીર.' },
  boardAria: { en: 'The recipe amounts on top, your batch below, and a ribbon strip that shows the shape of each row', hi: 'ऊपर रेसिपी की मात्राएँ, नीचे आपका बैच, और हर पंक्ति का आकार दिखाती एक पट्टी', gu: 'ઉપર રેસિપીની રકમો, નીચે તમારો બેચ, અને દરેક હરોળનો આકાર બતાવતી એક પટ્ટી.' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  check: { en: 'Check', hi: 'जाँचें', gu: 'તપાસો' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરી' },
  finishBtn: { en: 'Finish', hi: 'समाप्त', gu: 'પૂર્ણ' },
  finished: { en: 'Finished ✓', hi: 'समाप्त ✓', gu: 'પૂર્ણ ✓' },
  ruleAria: { en: 'Rule', hi: 'नियम', gu: 'નિયમ' },
  answerAria: { en: 'Your answer', hi: 'आपका उत्तर', gu: 'તમારો જવાબ' },
  answerIn: { en: 'Your answer in {u}', hi: 'आपका उत्तर {u} में', gu: 'તમારો જવાબ {u} માં' },
  well: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  sub: { en: 'You finished all 5 steps', hi: 'आपने सभी 5 चरण पूरे कर लिए', gu: 'તમે બધા 5 પગલાં પૂરાં કર્યાં' },
  msg: { en: 'Multiply every term by the same factor. Find the factor from the amount you know.', hi: 'हर पद को एक ही गुणक से गुणा कीजिए। जो मात्रा आपको पता है उसी से गुणक ढूँढिए।', gu: 'દરેક પદને એ જ ગુણકથી ગુણો. તમને જે રકમ ખબર છે તેના પરથી ગુણક શોધો.' },
  ctag: { en: 'Adding the same amount to every term breaks the ratio.', hi: 'हर पद में बराबर राशि जोड़ने से अनुपात टूट जाता है।', gu: 'દરેક પદમાં સરખી રકમ ઉમેરવાથી ગુણોત્તર તૂટી જાય છે.' },
  // goals
  gt0: { en: 'The spice mix', hi: 'मसाले का मिश्रण', gu: 'મસાલાનું મિશ્રણ' },
  gt1: { en: 'Paint', hi: 'पेंट', gu: 'રંગ' },
  gt2: { en: 'Concrete', hi: 'कंक्रीट', gu: 'કોંક્રીટ' },
  gt3: { en: 'Library books', hi: 'पुस्तकालय की किताबें', gu: 'પુસ્તકાલયનાં પુસ્તકો' },
  gt4: { en: 'Triangle sides', hi: 'त्रिभुज की भुजाएँ', gu: 'ત્રિકોણની બાજુઓ' },
  gs0: { en: 'The spice mix is <b>8 : 4 : 2 : 1</b>. You only have <b>2 chillies</b>. Can you make the mix?', hi: 'मसाले का मिश्रण <b>8 : 4 : 2 : 1</b> है। आपके पास सिर्फ़ <b>2 मिर्च</b> हैं। क्या आप यह मिश्रण बना सकते हैं?', gu: 'મસાલાનું મિશ્રણ <b>8 : 4 : 2 : 1</b> છે. તમારી પાસે માત્ર <b>2 મરચાં</b> છે. શું તમે આ મિશ્રણ બનાવી શકો?' },
  gs1: { en: 'Paint is mixed <b>2 : 3 : 5</b> (blue : yellow : white). You have <b>10 L of white</b>.', hi: 'पेंट <b>2 : 3 : 5</b> (नीला : पीला : सफेद) में मिलाया जाता है। आपके पास <b>10 L सफेद</b> है।', gu: 'રંગ <b>2 : 3 : 5</b> (વાદળી : પીળો : સફેદ) માં ભેળવાય છે. તમારી પાસે <b>10 L સફેદ</b> છે.' },
  gs2: { en: 'Concrete is <b>1 : 1.5 : 3</b> (cement : sand : gravel). You have <b>3 bags of cement</b>.', hi: 'कंक्रीट <b>1 : 1.5 : 3</b> (सीमेंट : रेत : बजरी) में बनता है। आपके पास <b>3 बोरी सीमेंट</b> है।', gu: 'કોંક્રીટ <b>1 : 1.5 : 3</b> (સિમેન્ટ : રેતી : કાંકરી) માં બને છે. તમારી પાસે <b>3 થેલી સિમેન્ટ</b> છે.' },
  gs3: { en: 'Library books are <b>3 : 2 : 1</b> (English : Hindi : Odiya). There are <b>288 Odiya books</b>.', hi: 'पुस्तकालय की किताबें <b>3 : 2 : 1</b> (अंग्रेज़ी : हिंदी : ओड़िया) में हैं। <b>288 ओड़िया किताबें</b> हैं।', gu: 'પુસ્તકાલયનાં પુસ્તકો <b>3 : 2 : 1</b> (અંગ્રેજી : હિન્દી : ઓડિયા) માં છે. <b>288 ઓડિયા પુસ્તકો</b> છે.' },
  gs4: { en: 'Sides <b>3 : 4 : 5</b>. With 1 cm for one part, the sides are 3, 4 and 5 cm. Make a bigger triangle with <b>side a = 6 cm</b>.', hi: 'भुजाएँ <b>3 : 4 : 5</b> हैं। एक भाग के लिए 1 cm लेने पर भुजाएँ 3, 4 और 5 cm हैं। <b>भुजा a = 6 cm</b> वाला बड़ा त्रिभुज बनाइए।', gu: 'બાજુઓ <b>3 : 4 : 5</b> છે. એક ભાગ માટે 1 cm લેતાં બાજુઓ 3, 4 અને 5 cm છે. <b>બાજુ a = 6 cm</b> વાળો મોટો ત્રિકોણ બનાવો.' },
  th0: { en: 'jar', hi: 'जार', gu: 'બરણી' },
  th1: { en: 'tin', hi: 'डिब्बा', gu: 'ડબ્બો' },
  th2: { en: 'pile', hi: 'ढेर', gu: 'ઢગલો' },
  th3: { en: 'shelf', hi: 'अलमारी', gu: 'છાજલી' },
  th4: { en: 'side', hi: 'भुजा', gu: 'બાજુ' },
  ths0: { en: 'jars', hi: 'जार', gu: 'બરણીઓ' },
  ths1: { en: 'tins', hi: 'डिब्बे', gu: 'ડબ્બા' },
  ths2: { en: 'piles', hi: 'ढेर', gu: 'ઢગલા' },
  ths3: { en: 'shelves', hi: 'अलमारियाँ', gu: 'છાજલીઓ' },
  ths4: { en: 'sides', hi: 'भुजाएँ', gu: 'બાજુઓ' },
  n0_0: { en: 'Coriander', hi: 'धनिया', gu: 'ધાણા' },
  n0_1: { en: 'Chillies', hi: 'मिर्च', gu: 'મરચાં' },
  n0_2: { en: 'Toor dal', hi: 'तूर दाल', gu: 'તુવેર દાળ' },
  n0_3: { en: 'Cumin', hi: 'जीरा', gu: 'જીરું' },
  n1_0: { en: 'Blue', hi: 'नीला', gu: 'વાદળી' },
  n1_1: { en: 'Yellow', hi: 'पीला', gu: 'પીળો' },
  n1_2: { en: 'White', hi: 'सफेद', gu: 'સફેદ' },
  n2_0: { en: 'Cement', hi: 'सीमेंट', gu: 'સિમેન્ટ' },
  n2_1: { en: 'Sand', hi: 'रेत', gu: 'રેતી' },
  n2_2: { en: 'Gravel', hi: 'बजरी', gu: 'કાંકરી' },
  n3_0: { en: 'English', hi: 'अंग्रेज़ी', gu: 'અંગ્રેજી' },
  n3_1: { en: 'Hindi', hi: 'हिंदी', gu: 'હિન્દી' },
  n3_2: { en: 'Odiya', hi: 'ओड़िया', gu: 'ઓડિયા' },
  n4_0: { en: 'Side a', hi: 'भुजा a', gu: 'બાજુ a' },
  n4_1: { en: 'Side b', hi: 'भुजा b', gu: 'બાજુ b' },
  n4_2: { en: 'Side c', hi: 'भुजा c', gu: 'બાજુ c' },
  un_L: { en: 'L', hi: 'L', gu: 'L' },
  un_bags: { en: 'bags', hi: 'बोरी', gu: 'થેલી' },
  un_books: { en: 'books', hi: 'किताबें', gu: 'પુસ્તકો' },
  un_cm: { en: 'cm', hi: 'cm', gu: 'cm' },
  // panel
  kick: { en: 'Step {n} of 5: {name}', hi: 'चरण {n} / 5: {name}', gu: 'પગલું {n} / 5: {name}' },
  setPre: { en: 'Set the <b>{n}</b> {th} in your batch.', hi: 'अपने बैच में <b>{n}</b> {th} तय कीजिए।', gu: 'તમારા બેચમાં <b>{n}</b> {th} નક્કી કરો.' },
  setBtn: { en: 'Set', hi: 'तय करें', gu: 'નક્કી કરો' },
  guessPre: { en: 'Guess first: how much <b>{n}</b> in your batch?', hi: 'पहले अंदाज़ा लगाइए: आपके बैच में <b>{n}</b> कितना है?', gu: 'પહેલાં અંદાજ લગાવો: તમારા બેચમાં <b>{n}</b> કેટલું છે?' },
  lockBtn: { en: 'Lock my guess', hi: 'अंदाज़ा पक्का करें', gu: 'અંદાજ પાકો કરો' },
  mulBtn: { en: '× multiply', hi: '× गुणा करें', gu: '× ગુણાકાર કરો' },
  addBtn: { en: '+ add the same amount', hi: '+ बराबर राशि जोड़ें', gu: '+ સરખી રકમ ઉમેરો' },
  filling: { en: 'Filling: <b>{n}</b>', hi: 'भर रहे हैं: <b>{n}</b>', gu: 'ભરી રહ્યા છીએ: <b>{n}</b>' },
  fillBtn: { en: 'Fill', hi: 'भरें', gu: 'ભરો' },
  noteFull: { en: 'All {ths} are full. Tap Check.', hi: 'सभी {ths} भर गए हैं। जाँचें दबाइए।', gu: 'બધા {ths} ભરાઈ ગયા છે. તપાસો દબાવો.' },
  notePick: { en: 'Tap a {th} to pick it.', hi: 'चुनने के लिए एक {th} दबाइए।', gu: 'પસંદ કરવા માટે એક {th} દબાવો.' },
  noteAdd: { en: 'The tool added {s} to every {th}. Tap Check.', hi: 'टूल ने हर {th} में {s} जोड़ा। जाँचें दबाइए।', gu: 'ટૂલે દરેક {th} માં {s} ઉમેર્યું. તપાસો દબાવો.' },
  askQ: { en: 'Must every part change by the same factor here?', hi: 'क्या यहाँ हर भाग को एक ही गुणक से बदलना चाहिए?', gu: 'શું અહીં દરેક ભાગ એક જ ગુણકથી બદલાવો જોઈએ?' },
  yesBtn: { en: 'Yes, the same factor', hi: 'हाँ, वही गुणक', gu: 'હા, એ જ ગુણક' },
  noBtn: { en: 'No, each can differ', hi: 'नहीं, हर एक अलग हो सकता है', gu: 'ના, દરેક અલગ હોઈ શકે' },
  allH: { en: 'All scaled!', hi: 'सब बड़ा-छोटा हो गया!', gu: 'બધું માપ મુજબ થઈ ગયું!' },
  allP: { en: 'You scaled all five. Every term gets the <b>same factor</b>, and the amount you know tells you that factor.', hi: 'आपने पाँचों कर लिए। हर पद पर <b>एक ही गुणक</b> लगता है, और जो मात्रा आपको पता है वही उस गुणक को बताती है।', gu: 'તમે પાંચેય કરી લીધા. દરેક પદ પર <b>એ જ ગુણક</b> લાગે છે, અને તમને જે રકમ ખબર છે તે જ તે ગુણક જણાવે છે.' },
  doneFb: { en: 'Finished. Press Reset to play again.', hi: 'पूरा हुआ। दोबारा खेलने के लिए फिर से दबाइए।', gu: 'પૂર્ણ. ફરી રમવા માટે ફરી દબાવો.' },
  // feedback
  yesPre: { en: '<b>Yes!</b> ', hi: '<b>हाँ!</b> ', gu: '<b>હા!</b> ' },
  almostPre: { en: '<b>Almost.</b> ', hi: '<b>लगभग।</b> ', gu: '<b>લગભગ.</b> ' },
  hintPre: { en: '<b>Hint:</b> ', hi: '<b>संकेत:</b> ', gu: '<b>સંકેત:</b> ' },
  typeNum: { en: 'Type a number.', hi: 'एक संख्या लिखिए।', gu: 'એક સંખ્યા લખો.' },
  readAgain: { en: 'Read the story again: how many {n} do you have?', hi: 'कहानी फिर से पढ़िए: आपके पास {n} कितने हैं?', gu: 'વાર્તા ફરી વાંચો: તમારી પાસે {n} કેટલા છે?' },
  arrowShows: { en: 'The arrow shows <b>× {k}</b> on that {th}.', hi: 'तीर उस {th} पर <b>× {k}</b> दिखाता है।', gu: 'તીર તે {th} પર <b>× {k}</b> બતાવે છે.' },
  typeGuess: { en: 'Type a number for your guess.', hi: 'अपने अंदाज़े के लिए एक संख्या लिखिए।', gu: 'તમારા અંદાજ માટે એક સંખ્યા લખો.' },
  guessLocked: { en: 'Guess locked: {n} = {v}. Now fill the other {ths}.', hi: 'अंदाज़ा पक्का: {n} = {v}। अब बाकी {ths} भरिए।', gu: 'અંદાજ પાકો: {n} = {v}. હવે બાકીના {ths} ભરો.' },
  sameStep: { en: 'Every {th} got the same step: <b>{s}</b>.', hi: 'हर {th} में एक ही कदम लगा: <b>{s}</b>।', gu: 'દરેક {th} માં એ જ પગલું લાગ્યું: <b>{s}</b>.' },
  sameStepNeg: { en: ' Now {bad}. That is nonsense!', hi: ' अब {bad}। यह तो बेतुका है!', gu: ' હવે {bad}. આ તો અર્થહીન છે!' },
  sameStepOk: { en: ' Look at the arrows and the ribbon.', hi: ' तीरों और पट्टी को देखिए।', gu: ' તીરો અને પટ્ટી જુઓ.' },
  ansYes: { en: 'Every side × 2. Same shape, bigger size. The triangles are similar, not congruent.', hi: 'हर भुजा × 2। आकार वही, माप बड़ा। त्रिभुज समरूप हैं, सर्वांगसम नहीं।', gu: 'દરેક બાજુ × 2. આકાર એ જ, માપ મોટું. ત્રિકોણો સમરૂપ છે, એકરૂપ નથી.' },
  wonTri: { en: 'Triangle: 3, 4, 5 → 6, 8, 10, every side × 2', hi: 'त्रिभुज: 3, 4, 5 → 6, 8, 10, हर भुजा × 2', gu: 'ત્રિકોણ: 3, 4, 5 → 6, 8, 10, દરેક બાજુ × 2' },
  ansNo: { en: 'If one side changes by a different factor, the triangle changes shape.', hi: 'अगर एक भुजा किसी दूसरे गुणक से बदलती है, तो त्रिभुज का आकार बदल जाता है।', gu: 'જો એક બાજુ બીજા ગુણકથી બદલાય, તો ત્રિકોણનો આકાર બદલાઈ જાય.' },
  ansNoHint: { en: 'Look at the two triangles. Same shape needs the same factor on every side.', hi: 'दोनों त्रिभुजों को देखिए। एक जैसे आकार के लिए हर भुजा पर एक ही गुणक चाहिए।', gu: 'બંને ત્રિકોણ જુઓ. સરખા આકાર માટે દરેક બાજુ પર એ જ ગુણક જોઈએ.' },
  addWrong: { en: 'Adding {s} to every {th} changed the shape. {neg}The ribbon bent.', hi: 'हर {th} में {s} जोड़ने से आकार बदल गया। {neg}पट्टी मुड़ गई।', gu: 'દરેક {th} માં {s} ઉમેરવાથી આકાર બદલાઈ ગયો. {neg}પટ્ટી વળી ગઈ.' },
  becameP: { en: '{n} became {v}', hi: '{n} बन गया {v}', gu: '{n} બની ગયું {v}' },
  addHint: { en: 'Flip to <b>× multiply</b>. Find the factor from the {n} amount.', hi: '<b>× गुणा करें</b> पर पलटिए। {n} की मात्रा से गुणक ढूँढिए।', gu: '<b>× ગુણાકાર કરો</b> પર ફેરવો. {n} ની રકમ પરથી ગુણક શોધો.' },
  allRightLine: { en: '{t} all × {k}', hi: '{t} सभी × {k}', gu: '{t} બધા × {k}' },
  totalBags: { en: '. Total {r} = {s} {u}', hi: '। कुल {r} = {s} {u}', gu: '. કુલ {r} = {s} {u}' },
  spot: { en: ' Your guess was spot on.', hi: ' आपका अंदाज़ा बिल्कुल सही था।', gu: ' તમારો અંદાજ બિલકુલ સાચો હતો.' },
  guessedP: { en: ' You guessed {v}.', hi: ' आपने {v} का अंदाज़ा लगाया था।', gu: ' તમે {v} નો અંદાજ લગાવ્યો હતો.' },
  dot: { en: '.', hi: '।', gu: '.' },
  addWrong2: { en: 'You added the same amount to each {th}. The arrows turned red and the ribbon bent.', hi: 'आपने हर {th} में बराबर राशि जोड़ी। तीर लाल हो गए और पट्टी मुड़ गई।', gu: 'તમે દરેક {th} માં સરખી રકમ ઉમેરી. તીરો લાલ થઈ ગયા અને પટ્ટી વળી ગઈ.' },
  addHint2: { en: 'Every {th} must be <b>multiplied</b> by the same number. {n}: {a} → {b} is × what?', hi: 'हर {th} को एक ही संख्या से <b>गुणा</b> करना होगा। {n}: {a} → {b} में × कितना है?', gu: 'દરેક {th} ને એ જ સંખ્યાથી <b>ગુણવો</b> પડશે. {n}: {a} → {b} માં × કેટલું છે?' },
  mismatch: { en: 'The red arrows do not match the {n} arrow.', hi: 'लाल तीर {n} के तीर से मेल नहीं खाते।', gu: 'લાલ તીરો {n} ના તીર સાથે મેળ ખાતા નથી.' },
  mismatchHint: { en: 'Every arrow must show <b>× {k}</b>. Multiply each recipe amount by it.', hi: 'हर तीर <b>× {k}</b> दिखाना चाहिए। रेसिपी की हर मात्रा को उससे गुणा कीजिए।', gu: 'દરેક તીર <b>× {k}</b> બતાવવો જોઈએ. રેસિપીની દરેક રકમને તેનાથી ગુણો.' },
  // hints
  hKnown: { en: 'The story tells you one amount in your batch. Type it.', hi: 'कहानी आपके बैच की एक मात्रा बताती है। उसे लिखिए।', gu: 'વાર્તા તમારા બેચની એક રકમ જણાવે છે. તે લખો.' },
  hGuess: { en: 'Any sensible guess is fine. You will check it soon.', hi: 'कोई भी समझदार अंदाज़ा चलेगा। आप उसे जल्द जाँचेंगे।', gu: 'કોઈ પણ સમજદાર અંદાજ ચાલશે. તમે તેને જલદી તપાસશો.' },
  hAsk: { en: 'Look at the two triangles. Do they have the same shape?', hi: 'दोनों त्रिभुजों को देखिए। क्या उनका आकार एक जैसा है?', gu: 'બંને ત્રિકોણ જુઓ. શું તેમનો આકાર સરખો છે?' },
  hAdd: { en: 'Flip to <b>× multiply</b>. Adding the same amount bends the ribbon.', hi: '<b>× गुणा करें</b> पर पलटिए। बराबर राशि जोड़ने से पट्टी मुड़ती है।', gu: '<b>× ગુણાકાર કરો</b> પર ફેરવો. સરખી રકમ ઉમેરવાથી પટ્ટી વળે છે.' },
  hArrow: { en: 'Look at the {n} arrow. Every arrow should show that same factor.', hi: '{n} का तीर देखिए। हर तीर वही गुणक दिखाना चाहिए।', gu: '{n} નો તીર જુઓ. દરેક તીર એ જ ગુણક બતાવવો જોઈએ.' },
  hFactor: { en: 'Factor = {a} ÷ {b}. Multiply each recipe amount by it.', hi: 'गुणक = {a} ÷ {b}। रेसिपी की हर मात्रा को उससे गुणा कीजिए।', gu: 'ગુણક = {a} ÷ {b}. રેસિપીની દરેક રકમને તેનાથી ગુણો.' },
  // board text
  tRecipe: { en: 'Recipe', hi: 'रेसिपी', gu: 'રેસિપી' },
  tYour: { en: 'Your', hi: 'आपका', gu: 'તમારું' },
  tBatch: { en: 'batch', hi: 'बैच', gu: 'બેચ' },
  tShape: { en: 'Shape', hi: 'आकार', gu: 'આકાર' },
  tYourBatch: { en: 'Your batch', hi: 'आपका बैच', gu: 'તમારો બેચ' },
  tBreak: { en: 'The strip breaks: a part is below 0', hi: 'पट्टी टूट गई: एक भाग 0 से कम है', gu: 'પટ્ટી તૂટી ગઈ: એક ભાગ 0 થી ઓછો છે' },
};

// the language every t() reads; Tool sets it on each render (one tool instance per page)
let LANG: Lang = 'en';
const t = (k: string, v?: Record<string, any>): string => {
  const e = TX[k];
  let s = e ? e[LANG] || e.en : k;
  if (v) for (const x in v) s = s.split('{' + x + '}').join(String(v[x]));
  return s;
};
// <b>…</b> in a string becomes a real <b>; "6 cm" keeps its unit on one line, as the HTML does
const rich = (s: string): React.ReactNode => {
  const parts = s.replace(/(\d) (cm|km|L|°|min)\b/g, '$1 $2').split(/(<b>.*?<\/b>)/g);
  return parts.map((p, i) => (/^<b>/.test(p) ? <b key={i}>{p.slice(3, -4)}</b> : p));
};

// ---- the five stages (the HTML's GOALS). title / names / units are canonical English; display goes through t() ----
type Goal = { title: string; kind: string; names: string[]; cols: string[]; terms: number[]; kc: number; kv: number; gc: number; unit?: string };
const GOALS: Goal[] = [
  { title: 'The spice mix', kind: 'spice', names: ['Coriander', 'Chillies', 'Toor dal', 'Cumin'], cols: ['#6B9B37', '#D6452D', '#E8AE2C', '#8A5A2B'], terms: [8, 4, 2, 1], kc: 1, kv: 2, gc: 3 },
  { title: 'Paint', kind: 'paint', names: ['Blue', 'Yellow', 'White'], cols: ['#3B7DD8', '#F2C230', '#E6DFCB'], terms: [2, 3, 5], kc: 2, kv: 10, gc: 1, unit: 'L' },
  { title: 'Concrete', kind: 'concrete', names: ['Cement', 'Sand', 'Gravel'], cols: ['#9AA0A6', '#E2BE7C', '#7A7068'], terms: [1, 1.5, 3], kc: 0, kv: 3, gc: 2, unit: 'bags' },
  { title: 'Library books', kind: 'books', names: ['English', 'Hindi', 'Odiya'], cols: ['#3B7DD8', '#D6452D', '#2E9A78'], terms: [3, 2, 1], kc: 2, kv: 288, gc: 0, unit: 'books' },
  { title: 'Triangle sides', kind: 'sides', names: ['Side a', 'Side b', 'Side c'], cols: ['#2E9A78', '#E8A21A', '#D6452D'], terms: [3, 4, 5], kc: 0, kv: 6, gc: 2, unit: 'cm' },
];
const NSTAGE = GOALS.length;
const gName = (g: number, i: number) => t('n' + g + '_' + i);

// ---- number helpers (the HTML's fmt / num / same) ----
const fmt = (v: any): string => {
  if (v === null || v === undefined || v === '') return '';
  const r = Math.round(v * 100) / 100;
  return String(r).replace(/^-/, '−');
};
const num = (s: any): number | null => {
  s = String(s == null ? '' : s).trim().replace(/,/g, '').replace(/−/g, '-');
  if (!/^-?\d*\.?\d+$/.test(s)) return null;
  return parseFloat(s);
};
const same = (a: number | null, b: number | null) => a !== null && b !== null && Math.abs(a - b) < 1e-6;

// ---- state helpers (the HTML's G / fresh / factor / shownRow …). Module-level `S` is the one live state; Tool owns it. ----
type Row = (number | null)[];
type Fb = { kind: string; text: () => string; extra: { kind: string; text: () => string } | null };
type St = { g: number; fb: Fb | null; tries: number; hints: number; typed: string; phase: string; row: Row; known: number | null; guess: number | null; sel: number; mode: string; sawAdd: boolean; won: (() => string)[] };
function fresh(): St {
  return { g: 0, fb: null, tries: 0, hints: 0, typed: '', phase: 'known', row: [], known: null, guess: null, sel: 0, mode: 'mul', sawAdd: false, won: [] };
}
let S: St = fresh();
const G = (): Goal => GOALS[S.g];
const factor = (): number | null => (S.known === null ? null : S.known / G().terms[G().kc]);
const shownRow = (): Row => {
  const q = G();
  if (S.mode === 'add' && S.known !== null) {
    const d = S.known - q.terms[q.kc];
    return q.terms.map((x) => x + d);
  }
  return S.row;
};
const filled = () => shownRow().every((v) => v !== null);
const allRight = (r: Row) => {
  const k = factor();
  return k !== null && r.every((v, i) => v !== null && same(v, G().terms[i] * k));
};
const stepTxt = () => {
  const d = (S.known as number) - G().terms[G().kc];
  return (d < 0 ? '−' : '+') + fmt(Math.abs(d));
};

// ---- the board ----
const BX = { K: 1, prev: {} as Record<string, number>, lvl: {} as Record<string, number>, STK: [] as any[], SEG: [] as any[] };
const sz = (n: number) => Math.max(n, 13 / BX.K).toFixed(1);
const Tx = (key: any, x: any, y: any, s: number, txt: string, o: any = {}) => (
  <text key={key} x={x} y={y} fontSize={sz(s)} fontWeight={o.w || 600} fill={o.f || 'var(--ink)'} textAnchor={o.a || 'middle'} dominantBaseline="central" {...(o.extra || {})}>{txt}</text>
);
const OW = 190, OH = 124;
const Use = (key: any, id: string, x: number, y: number, w: number, h: number, o?: any) => (
  <use key={key} href={'#' + id} x={x.toFixed(1)} y={y.toFixed(1)} width={w.toFixed(1)} height={h.toFixed(1)} {...(o || {})} />
);
function icons(ix: number, x: number, y: number, w: number, h: number) {
  const ax = x + 6, aw = w - 12, ay = y + 16, ah = h - 22, rh = 20, cn = Math.max(2, Math.floor(aw / 22)), cw = aw / cn, rn = Math.ceil(ah / rh);
  const out: React.ReactNode[] = [];
  for (let r = 0; r < rn; r++)
    for (let c = 0; c < cn; c++) {
      const q = (r * 7 + c * 3) % 5, px = ax + cw * (c + 0.5) + (q - 2) * 1.5 + (r % 2 ? cw * 0.25 : 0), py = ay + ah - rh * (r + 0.5) - (q % 3 - 1) * 2;
      const tr = 'translate(' + px.toFixed(1) + ' ' + py.toFixed(1) + ') rotate(' + (q * 37 - 70) + ') scale(1.35)';
      out.push(
        <g key={r + '_' + c} transform={tr}>
          {ix === 0 ? (<><path d="M0 7C-8 0 -6 -8 0 -9C6 -8 8 0 0 7Z" fill="#2F5A14" /><path d="M0 7V-6" stroke="#B7DC8A" strokeWidth="1.5" /></>)
            : ix === 1 ? (<><path d="M-9 -3C-2 -9 7 -4 9 5C4 2 -3 1 -9 0Z" fill="#7A1409" /><path d="M-9 -3l-3 -2" stroke="#2F5A14" strokeWidth="2.5" strokeLinecap="round" /></>)
            : ix === 2 ? (<><ellipse rx="6" ry="4.5" fill="#A56A05" /><path d="M-3 -1h6" stroke="#F6D77A" strokeWidth="1.5" /></>)
            : (<path d="M-7 3Q0 -7 7 3Q0 -2 -7 3Z" fill="#3B2410" />)}
        </g>
      );
    }
  return out;
}
function rrPath(x: number, y: number, w: number, h: number, r: number) {
  return 'M' + (x + r) + ' ' + y + 'h' + (w - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' ' + r + 'v' + (h - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 -' + r + ' ' + r + 'h-' + (w - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 -' + r + ' -' + r + 'v-' + (h - 2 * r) + 'a' + r + ' ' + r + ' 0 0 1 ' + r + ' -' + r + 'Z';
}
const bodyPath = (x: number, y: number, w: number, h: number) => rrPath(x, y + 10, w, h - 10, Math.min(18, w * 0.2));
// paint: real tins, 1 tin = 1 L (or u L when the stage is big), counted on shelves; the last tin is cut for a part tin
function tins(id: string, x: number, y: number, w: number, h: number, ix: number, v: number | null, M: number) {
  const u = M > 15 ? Math.ceil(M / 15) : 1, slots = Math.max(1, Math.ceil(M / u - 1e-9)), n = v !== null && v > 0 ? v / u : 0;
  let best: { c: number; r: number; sc: number } | null = null;
  for (let c = 1; c <= 8; c++) {
    const rw = Math.ceil(slots / c), sc = Math.min(w / c / 130, h / rw / 170);
    if (!best || sc > best.sc + 1e-6) best = { c, r: rw, sc };
  }
  const b = best as { c: number; r: number; sc: number };
  const cw = w / b.c, ch = h / b.r, tw = 130 * b.sc, th = 170 * b.sc, tid = 'i_tin' + ix;
  const out: React.ReactNode[] = [];
  for (let i = 0; i < b.r; i++) out.push(<rect key={'s' + i} x={x - 4} y={y + h - ch * i - 2} width={w + 8} height="5" rx="2" fill="var(--wood2)" />);
  for (let i = 0; i < slots; i++) {
    const row = Math.floor(i / b.c), tx = x + cw * (i % b.c) + (cw - tw) / 2, ty = y + h - ch * row - th - 1;
    if (i + 1 <= n + 1e-9) out.push(Use('t' + i, tid, tx, ty, tw, th));
    else {
      out.push(Use('t' + i, tid, tx, ty, tw, th, { opacity: '.14' }));
      if (i < n)
        out.push(
          <React.Fragment key={'p' + i}>
            <clipPath id={'tc' + id + '_' + i}><rect x={tx.toFixed(1)} y={(ty - 4).toFixed(1)} width={(tw * (n - i)).toFixed(1)} height={(th + 8).toFixed(1)} /></clipPath>
            <g clipPath={'url(#tc' + id + '_' + i + ')'}>{Use('f' + i, tid, tx, ty, tw, th)}</g>
          </React.Fragment>
        );
    }
  }
  return out;
}
// concrete: a timber bin filled to the level with the real material; the cement column also stands a real bag beside it
function bin(id: string, x: number, y: number, w: number, h: number, ix: number, lv: number, anim: boolean, p: number) {
  const bw = 122, bx = x + (ix === 0 ? 62 : 34), wl = 8, x1 = bx + wl, iy = y + 2, iw = bw - 2 * wl, ih = h - 2 - wl;
  const ls: any = { transform: 'scaleY(' + lv.toFixed(3) + ')' };
  if (anim) { ls['--a'] = p.toFixed(3); ls['--b'] = lv.toFixed(3); }
  return [
    <rect key="bk" x={x1} y={iy} width={iw} height={ih} fill="#EFE7D6" />,
    <clipPath key="cp" id={'bn' + id}><rect className={'liq' + (anim ? ' rise' : '')} x={x1} y={iy} width={iw} height={ih} style={ls} /></clipPath>,
    <g key="fl" clipPath={'url(#bn' + id + ')'}>{Use('tx', 'i_tx' + ix, x1, iy, iw, ih)}<rect x={x1} y={iy} width={iw} height={ih} fill="url(#gShade)" /></g>,
    <rect key="w1" x={bx} y={y} width={wl} height={h} rx="2" fill="var(--lid)" stroke="#00000033" />,
    <rect key="w2" x={bx + bw - wl} y={y} width={wl} height={h} rx="2" fill="var(--lid)" stroke="#00000033" />,
    <rect key="w3" x={bx} y={y + h - wl} width={bw} height={wl} rx="2" fill="var(--lid)" stroke="#00000033" />,
    ix === 0 ? Use('bag', 'i_bag', x, y + h - 90, 58, 90) : null,
  ];
}
// library: a shelf of three tiers, 12 real books each; filled tier by tier from the bottom, left to right
function shelf(id: string, x: number, y: number, w: number, h: number, ix: number, lv: number) {
  const pl = 5, th = (h - 4 * pl) / 3, sw = th * 2.3, sx = x + (w - 2 * sw) / 2;
  x = sx - 8; w = 2 * sw + 16;
  const n = lv > 0 ? Math.max(1, Math.round(lv * 36)) : 0;
  const out: React.ReactNode[] = [<rect key="bk" x={x} y={y} width={w} height={h} rx="4" fill="#F3EAD6" stroke="var(--glassS)" strokeWidth="2" />];
  for (let t = 0; t < 3; t++) {
    const ty = y + h - pl - th - t * (th + pl), inT = Math.min(12, Math.max(0, n - 12 * t));
    for (let j = 0; j < 2; j++) {
      const nb = Math.min(6, Math.max(0, inT - 6 * j)), bx = sx + j * sw;
      if (!nb) continue;
      if (nb === 6) out.push(Use('b' + t + j, 'i_bk' + ix, bx, ty, sw, th));
      else
        out.push(
          <React.Fragment key={'b' + t + j}>
            <clipPath id={'bk' + id + '_' + t + j}><rect x={bx.toFixed(1)} y={ty.toFixed(1)} width={(sw * nb / 6).toFixed(1)} height={th.toFixed(1)} /></clipPath>
            <g clipPath={'url(#bk' + id + '_' + t + j + ')'}>{Use('c' + t + j, 'i_bk' + ix, bx, ty, sw, th)}</g>
          </React.Fragment>
        );
    }
    out.push(<rect key={'pl' + t} x={x} y={ty - pl} width={w} height={pl} fill="var(--lid)" />);
  }
  out.push(<rect key="pl3" x={x} y={y + h - pl} width={w} height={pl} fill="var(--lid)" />);
  return out;
}
const imgLvl = (v: number | null, m: number) => (v === null || v <= 0 || !m ? 0 : Math.max(0.06, Math.min(1, (v as number) / m)));
function jar(id: string, cx: number, y: number, w: number, h: number, col: string, v: number | null, cmax: number, sel: boolean, lit: boolean, kind: string, ix: number) {
  const pic = kind === 'paint' || kind === 'concrete' || kind === 'books';
  const lv = v === null || v <= 0 || !cmax ? 0 : Math.max(0.08, Math.min(1, v / cmax));
  const p = BX.prev[id];
  const anim = p !== undefined && Math.abs(p - lv) > 0.001;
  BX.lvl[id] = lv;
  const x = cx - w / 2, st1 = lv.toFixed(3);
  const lq: any = { transform: 'scaleY(' + st1 + ')' };
  if (anim) { lq['--a'] = p.toFixed(3); lq['--b'] = st1; }
  const out: React.ReactNode[] = [];
  if (pic) {
    out.push(<g key="pic">{kind === 'paint' ? tins(id, x, y, w, h, ix, v, cmax) : kind === 'concrete' ? bin(id, x, y, w, h, ix, lv, anim, p) : shelf(id, x, y, w, h, ix, imgLvl(v, cmax))}</g>);
    if (sel) out.push(<rect key="sel" x={x - 8} y={y - 6} width={w + 16} height={h + 46} rx="14" fill="none" stroke="var(--accent)" strokeWidth="5" />);
  } else {
    const bd = bodyPath(x, y, w, h), ly = y + 12, lh = h - 12, stroke = sel ? 'var(--accent)' : 'var(--glassS)', sw0 = sel ? 5 : 2.5;
    const cl = 'liq' + (anim ? ' rise' : '');
    out.push(
      <clipPath key="cp" id={'cp' + id}><path d={bd} /></clipPath>,
      <path key="bd" d={bd} fill="var(--glass)" stroke={stroke} strokeWidth={sw0} strokeLinejoin="round" />,
      <g key="liq" clipPath={'url(#cp' + id + ')'}><rect className={cl} x={x - 10} y={ly} width={w + 20} height={lh} fill={col} opacity=".9" style={lq} /></g>,
      <clipPath key="ci" id={'ci' + id}><rect className={cl} x={x - 10} y={ly} width={w + 20} height={lh} style={lq} /></clipPath>,
      <g key="ic" clipPath={'url(#ci' + id + ')'}><g clipPath={'url(#cp' + id + ')'}>{icons(ix, x, y, w, h)}</g></g>,
      <rect key="hl" x={x + w * 0.16} y={y + 22} width={w * 0.08} height={h - 40} rx="4" fill="#fff" opacity=".3" />,
      <rect key="lid" x={x - 4} y={y} width={w + 8} height="14" rx="5" fill="var(--lid)" />
    );
  }
  if (v !== null && v < 0)
    out.push(<path key="neg" d={'M' + (x + w * 0.3) + ' ' + (y + h * 0.25) + 'l' + (w * 0.15) + ' ' + (h * 0.15) + 'l-' + (w * 0.12) + ' ' + (h * 0.12) + 'l' + (w * 0.2) + ' ' + (h * 0.2)} stroke="var(--bad)" strokeWidth="4" fill="none" />);
  const sw = Math.max(pic ? 72 : w * 0.8, +sz(24) * 1.9), sh = +sz(24) * 1.35, sy = pic ? y + h + 17 : y + h * 0.55;
  out.push(
    <rect key="stk" x={cx - sw / 2} y={sy - sh / 2} width={sw} height={sh} rx="8" fill="var(--sticker)" stroke={lit ? 'var(--accent)' : 'var(--glassS)'} strokeWidth="2" />,
    Tx('stkt', cx, sy, 24, v === null ? '?' : fmt(v), { w: 800, f: v !== null && v < 0 ? 'var(--bad)' : 'var(--stickerInk)' })
  );
  return <g key={'j' + id}>{out}</g>;
}
function dial(key: any, cx: number, y1: number, y2: number, txt: string, col: string, glow: boolean) {
  const x = cx, ym = (y1 + y2) / 2, bw = Math.max(74, +sz(22) * 3.4), bh = +sz(22) * 1.5;
  return (
    <g key={key} data-region="multiplier_arrow">
      <path d={'M' + (x - 18) + ' ' + y1 + 'C' + (x + 44) + ' ' + (y1 + 8) + ' ' + (x + 44) + ' ' + (y2 - 8) + ' ' + (x - 14) + ' ' + y2} fill="none" stroke={col} strokeWidth="5" strokeLinecap="round" />
      <path d={'M' + (x - 14) + ' ' + y2 + 'l14 -12M' + (x - 14) + ' ' + y2 + 'l16 6'} stroke={col} strokeWidth="5" strokeLinecap="round" fill="none" />
      {glow ? <rect className="glow" x={x + 26 - bw / 2 - 6} y={ym - bh / 2 - 6} width={bw + 12} height={bh + 12} rx={bh / 2 + 6} fill={col} opacity=".35" /> : null}
      <rect x={x + 26 - bw / 2} y={ym - bh / 2} width={bw} height={bh} rx={bh / 2} fill="var(--surface)" stroke={col} strokeWidth="3" />
      {Tx('dt', x + 26, ym, 22, txt, { w: 800, f: col })}
    </g>
  );
}
function ribbon(vals: Row, cols: string[], x0: number, W: number, y: number, h: number): { s: React.ReactNode; xs: number[] | null; brk?: boolean } {
  const tot = vals.reduce((s: number, v) => s + ((v as number) > 0 ? (v as number) : 0), 0);
  let x = x0;
  const xs = [x0], brk = vals.some((v) => v !== null && v < 0);
  if (vals.some((v) => v === null) || tot <= 0) return { s: <rect x={x0} y={y} width={W} height={h} rx="8" fill="none" stroke="var(--glassS)" strokeDasharray="8 6" strokeWidth="2" />, xs: null };
  const rects: React.ReactNode[] = [];
  vals.forEach((v, i) => {
    const w = ((v as number) > 0 ? (v as number) : 0) / tot * W;
    rects.push(<rect key={i} x={x.toFixed(1)} y={y} width={Math.max(0, w - 1).toFixed(1)} height={h} fill={cols[i]} />);
    x += w; xs.push(x);
  });
  if (brk) rects.push(<path key="brk" d={'M' + (x0 + W + 6) + ' ' + (y - 6) + 'l12 10l-12 10l12 10'} stroke="var(--bad)" strokeWidth="4" fill="none" />);
  return { s: <g>{rects}</g>, xs, brk };
}
// triangle stage: sides a (up the left), b (along the floor), c (the slope); right angle at the bottom left when a²+b²=c²
function triPts(tt: Row | number[]): number[][] | null {
  if ((tt as any[]).some((x) => !(x > 0))) return null;
  const A = tt[0] as number, B = tt[1] as number, C = tt[2] as number, xx = (A * A + B * B - C * C) / (2 * B), y2 = A * A - xx * xx;
  return y2 > 1e-9 ? [[0, 0], [B, 0], [xx, Math.sqrt(y2)]] : null;
}
function triBox(P: number[][]) {
  const xs = P.map((p) => p[0]), ys = P.map((p) => p[1]);
  return { x0: Math.min(...xs), x1: Math.max(...xs), h: Math.max(...ys) };
}
function sidesBoard(q: Goal, gi: number, row: Row, k: number | null, allOk: boolean): React.ReactNode[] {
  const R = triPts(q.terms) as number[][], pk = row.every((v) => v !== null) ? triPts(row) : null;
  const gk = q.kv / q.terms[q.kc], big = R.map((p) => [p[0] * gk, p[1] * gk]), bG = triBox(big), BW = 350, BH = 250, BASE = 334;
  const sc = Math.min(BW / (bG.x1 - bG.x0), BH / bG.h), bB = triBox(pk || big), scB = pk ? Math.min(sc, BW / (bB.x1 - bB.x0), BH / bB.h) : sc;
  const place = (P: number[][], s_: number, cxx: number) => {
    const b = triBox(P), ox = cxx - (b.x0 + b.x1) / 2 * s_;
    return P.map((p) => [ox + p[0] * s_, BASE - p[1] * s_]);
  };
  const pR = place(R, sc, 268), pB = place(pk || big, scB, 738), EDGE = [[0, 2], [0, 1], [1, 2]], NM = ['a', 'b', 'c'];
  BX.STK = []; BX.SEG = [];
  const drawTri = (P: number[][], solid: boolean) => (
    <>
      <path d={'M' + P[0][0] + ' ' + P[0][1] + 'L' + P[1][0] + ' ' + P[1][1] + 'L' + P[2][0] + ' ' + P[2][1] + 'Z'} fill={solid ? '#fff' : 'none'} fillOpacity=".6" stroke={solid ? 'none' : 'var(--glassS)'} strokeWidth="3" strokeDasharray="9 7" strokeLinejoin="round" />
      {solid ? EDGE.map((e, i) => <path key={i} d={'M' + P[e[0]][0] + ' ' + P[e[0]][1] + 'L' + P[e[1]][0] + ' ' + P[e[1]][1]} stroke={q.cols[i]} strokeWidth="9" strokeLinecap="round" />) : null}
    </>
  );
  const labels = (P: number[][], vals: Row | number[], batch: boolean) => {
    const cen = [(P[0][0] + P[1][0] + P[2][0]) / 3, (P[0][1] + P[1][1] + P[2][1]) / 3];
    return EDGE.map((e, i) => {
      const v = vals[i] as number | null, txt = NM[i] + ' = ' + (v === null ? '?' : fmt(v)), lw = Math.max(80, txt.length * 0.62 * +sz(20) + 34), lh = +sz(20) * 1.55;
      const mx = (P[e[0]][0] + P[e[1]][0]) / 2, my = (P[e[0]][1] + P[e[1]][1]) / 2;
      let nx = mx - cen[0], ny = my - cen[1];
      const nl = Math.sqrt(nx * nx + ny * ny) || 1;
      nx /= nl; ny /= nl;
      const off = lw / 2 * Math.abs(nx) + lh / 2 * Math.abs(ny) + 12, lx = mx + nx * off, ly = my + ny * off;
      let stc = 'var(--glassS)', sw = 2;
      const isK = i === q.kc, pk2 = batch && S.phase === 'fill' && S.mode === 'mul' && !isK;
      if (batch) {
        const fk = v === null || k === null ? null : v / q.terms[i], okc = fk !== null && same(fk, k);
        stc = fk === null ? 'var(--brass)' : isK ? (allOk ? 'var(--good)' : 'var(--brass)') : okc ? 'var(--good)' : 'var(--bad)'; sw = 3;
        if (pk2 && S.sel === i) { stc = 'var(--accent)'; sw = 5; }
        BX.STK.push({ x: lx, y: ly, w: lw, h: lh, i });
      }
      const gp: any = {};
      if (batch && isK) gp['data-region'] = 'known_cell';
      if (pk2) gp.style = { cursor: 'pointer' };
      return (
        <g key={i} {...gp}>
          <rect x={(lx - lw / 2).toFixed(1)} y={(ly - lh / 2).toFixed(1)} width={lw.toFixed(1)} height={lh.toFixed(1)} rx={(lh / 2).toFixed(1)} fill="var(--sticker)" stroke={stc} strokeWidth={sw} />
          <circle cx={(lx - lw / 2 + 16).toFixed(1)} cy={ly.toFixed(1)} r="7" fill={q.cols[i]} />
          {Tx('lt', (lx + 9).toFixed(1), ly.toFixed(1), 20, txt, { w: 800, f: v !== null && v < 0 ? 'var(--bad)' : 'var(--stickerInk)' })}
        </g>
      );
    });
  };
  const rightAngle = (P: number[][]) =>
    Math.abs(P[2][0] - P[0][0]) < 1e-6 && P[2][1] < P[0][1] ? <path d={'M' + (P[0][0] + 16) + ' ' + P[0][1] + 'L' + (P[0][0] + 16) + ' ' + (P[0][1] - 16) + 'L' + P[0][0] + ' ' + (P[0][1] - 16)} fill="none" stroke="var(--ink)" strokeWidth="2.5" /> : null;
  const tri = labels(pB, row, true); // label pass fills STK (the HTML builds the batch labels after the recipe ones; STK only holds batch entries)
  if (pk) EDGE.forEach((e, i) => BX.SEG.push({ x1: pB[e[0]][0], y1: pB[e[0]][1], x2: pB[e[1]][0], y2: pB[e[1]][1], i }));
  const pc = k === null ? 'var(--glassS)' : allOk ? 'var(--good)' : 'var(--brass)', bw = Math.max(74, +sz(22) * 3.4), bh = +sz(22) * 1.5, gx = 502, gy = 34;
  return [
    <g key="rl" data-region="row_labels">{Tx('a', 268, 34, 22, t('tRecipe'), { w: 700 })}{Tx('b', 738, 34, 22, t('tYourBatch'), { w: 700 })}{Tx('c', 72, 440, 18, t('tShape'), { w: 700 })}</g>,
    <g key="rt" data-region="recipe_triangle">{drawTri(pR, true)}{rightAngle(pR)}{labels(pR, q.terms, false)}</g>,
    <g key="bt" data-region="batch_triangle">{drawTri(pB, !!pk)}{pk ? rightAngle(pB) : null}{tri}</g>,
    <g key="ma" data-region="multiplier_arrow">
      <path d={'M452 ' + (gy + 34) + 'H552M552 ' + (gy + 34) + 'l-15 -12M552 ' + (gy + 34) + 'l-15 12'} fill="none" stroke={pc} strokeWidth="6" strokeLinecap="round" strokeLinejoin="round" />
      {allOk ? <rect className="glow" x={gx - bw / 2 - 6} y={gy - bh / 2 - 6} width={bw + 12} height={bh + 12} rx={bh / 2 + 6} fill={pc} opacity=".35" /> : null}
      <rect x={gx - bw / 2} y={gy - bh / 2} width={bw} height={bh} rx={bh / 2} fill="var(--surface)" stroke={pc} strokeWidth="3" />
      {Tx('mt', gx, gy, 22, '× ' + (k === null ? '?' : fmt(k)), { w: 800, f: pc })}
    </g>,
  ];
}
// the children of g#scene (the HTML's renderBoard, as JSX)
function sceneNodes(): React.ReactNode[] {
  const live = S.g < NSTAGE, gi = live ? S.g : 0, q = GOALS[gi], n = q.terms.length;
  const row: Row = live ? shownRow() : q.terms.map(() => 0), k = live ? factor() : null;
  const sides = q.kind === 'sides', out: React.ReactNode[] = [];
  out.push(<rect key="wall" width="1000" height="520" fill="var(--ivory)" />);
  if (!sides) out.push(<rect key="shl" x="140" y="170" width="850" height="6" rx="3" fill="var(--tile)" />);
  out.push(
    <rect key="cnt" x="140" y="374" width="850" height="4" rx="2" fill="var(--tile)" />,
    <rect key="wd" y="384" width="1000" height="136" fill="var(--wood)" />,
    <rect key="wd2" y="384" width="1000" height="6" fill="var(--wood2)" />
  );
  const x0 = 150, cw = 840 / n, allOk = live && filled() && allRight(row) && S.mode === 'mul';
  if (sides) out.push(...sidesBoard(q, gi, row, k, allOk));
  else {
    const lx = 72;
    out.push(<g key="rl" data-region="row_labels">{Tx('a', lx, 104, 22, t('tRecipe'), { w: 700 })}{Tx('b', lx, 312, 22, t('tYour'), { w: 700 })}{Tx('c', lx, 312 + +sz(22) * 1.15, 22, t('tBatch'), { w: 700 })}{Tx('d', lx, 440, 18, t('tShape'), { w: 700 })}</g>);
    const pic = q.kind === 'paint' || q.kind === 'concrete' || q.kind === 'books', mt = Math.max(...q.terms), pos = row.filter((x) => (x as number) > 0) as number[];
    const mb = Math.max(k !== null && k > 0 ? mt * k : 0, pos.length ? Math.max(...pos) : 0), M = Math.max(mt, mb);
    const jw = pic ? OW : Math.min(100, cw * 0.44), yR = pic ? 30 : 36, hR = pic ? OH : 128, yB = pic ? 228 : 232, hB = pic ? OH : 138;
    for (let i = 0; i < n; i++) {
      const cx = x0 + cw * i + cw * 0.38, v = row[i], cmax = Math.max(q.terms[i], v !== null && v > 0 ? v : 0);
      const cR = pic ? (q.kind === 'paint' ? M : mt) : cmax, cB = pic ? (q.kind === 'paint' ? M : (mb || mt)) : cmax, isK = i === q.kc;
      const fk = v === null || k === null ? null : v / q.terms[i], okc = fk !== null && same(fk, k);
      const col = fk === null ? 'var(--brass)' : isK ? (allOk ? 'var(--good)' : 'var(--brass)') : okc ? 'var(--good)' : 'var(--bad)';
      const pickable = S.phase === 'fill' && S.mode === 'mul' && !isK;
      const bp: any = {};
      if (isK) bp['data-region'] = 'known_cell';
      if (pickable) { bp['data-pick'] = i; bp.style = { cursor: 'pointer' }; }
      out.push(
        <g key={'c' + i} data-region="column_pair" data-i={i}>
          <text x={cx} y="20" fontSize={sz(20)} fontWeight="700" fill="var(--ink)" textAnchor="middle" dominantBaseline="central">{gName(gi, i)}</text>
          {jar('r' + S.g + '_' + i, cx, yR, jw, hR, q.cols[i], q.terms[i], cR, false, false, q.kind, i)}
          {fk !== null ? dial('d', cx + (pic ? OW / 2 + 20 : jw / 2), 108, 300, '×' + fmt(fk), col, allOk) : null}
          <g {...bp}>{jar('b' + S.g + '_' + i, cx, yB, jw, hB, q.cols[i], v, cB, pickable && S.sel === i, isK, q.kind, i)}</g>
        </g>
      );
    }
  }
  // shape strip: each row drawn to the same length, so a correct batch keeps every boundary in place
  const SW = 840, top = ribbon(q.terms, q.cols, x0, SW, 396, 34), bot = ribbon(row, q.cols, x0, SW, 468, 34);
  const strip: React.ReactNode[] = [<React.Fragment key="top">{top.s}</React.Fragment>];
  if (top.xs && bot.xs) {
    for (let i = 0; i < n; i++) strip.push(<path key={'q' + i} d={'M' + top.xs[i] + ' 430L' + top.xs[i + 1] + ' 430L' + bot.xs[i + 1] + ' 468L' + bot.xs[i] + ' 468Z'} fill={q.cols[i]} opacity=".35" />);
    for (let i = 1; i < n; i++) {
      const dx = Math.abs(top.xs[i] - bot.xs[i]);
      strip.push(<line key={'l' + i} x1={top.xs[i]} y1="430" x2={bot.xs[i]} y2="468" stroke={dx < 1 ? 'var(--good)' : 'var(--bad)'} strokeWidth="3" />);
    }
  }
  strip.push(<React.Fragment key="bot">{bot.s}</React.Fragment>);
  if (bot.brk) strip.push(Tx('brk', x0 + SW / 2, 451, 18, t('tBreak'), { w: 700, f: '#fff', extra: { paintOrder: 'stroke', stroke: 'var(--bad)', strokeWidth: 5 } }));
  out.push(<g key="bar" data-region="bar_strip">{strip}</g>);
  return out;
}
// board hit-test (the HTML's boardDown): picks a batch cell; never starts a drag
function boardHit(p: number[], pick: (i: number) => boolean) {
  const q = G(), n = q.terms.length, cw = 840 / n;
  if (S.phase !== 'fill' || S.mode !== 'mul') return;
  if (q.kind === 'sides') {
    let best = -1, bd = 1e9;
    for (let j = 0; j < BX.STK.length; j++) {
      const b = BX.STK[j];
      if (Math.abs(p[0] - b.x) <= b.w / 2 + 6 && Math.abs(p[1] - b.y) <= b.h / 2 + 6) { best = b.i; bd = 0; break; }
    }
    if (best < 0)
      BX.SEG.forEach((g: any) => {
        const dx = g.x2 - g.x1, dy = g.y2 - g.y1, u = Math.max(0, Math.min(1, ((p[0] - g.x1) * dx + (p[1] - g.y1) * dy) / (dx * dx + dy * dy)));
        const d = Math.hypot(p[0] - g.x1 - u * dx, p[1] - g.y1 - u * dy);
        if (d < 16 && d < bd) { bd = d; best = g.i; }
      });
    if (best >= 0) pick(best);
    return;
  }
  if (p[1] < 220 || p[1] > 392) return;
  const i = Math.floor((p[0] - 150) / cw);
  if (i >= 0 && i < n) pick(i);
}
// the start page's picture (viewBox 360 x 340)
function StartArt() {
  return (
    <>
      <rect width="360" height="340" rx="16" fill="#FBF6EA" /><rect y="262" width="360" height="78" fill="#EBDDC3" /><rect y="262" width="360" height="5" fill="#D6C19B" />
      <rect x="30" y="112" width="76" height="150" rx="14" fill="#fff" stroke="#B3A58A" strokeWidth="3" /><rect x="34" y="190" width="68" height="68" rx="10" fill="#D6452D" opacity=".92" /><rect x="26" y="104" width="84" height="14" rx="5" fill="#B9803A" />
      <rect x="120" y="260" width="116" height="6" rx="2" fill="#D6C19B" />{Use('tin', 'i_tin0', 126, 118, 104, 136)}
      <rect x="244" y="104" width="88" height="164" rx="5" fill="#F3EAD6" stroke="#B3A58A" strokeWidth="3" />
      {[0, 1, 2, 0].map((b, i) => {
        const ty = 112 + i * 38;
        return <React.Fragment key={i}>{Use('k', 'i_bk' + b, 250, ty, 76, 33)}<rect x="244" y={ty + 33} width="88" height="5" fill="#B9803A" /></React.Fragment>;
      })}
      <path d="M110 60 C150 20 200 20 240 60" stroke="#1E9E62" strokeWidth="6" fill="none" strokeLinecap="round" /><path d="M240 60l-16 -4M240 60l-4 -16" stroke="#1E9E62" strokeWidth="6" strokeLinecap="round" />
      <rect x="140" y="12" width="80" height="34" rx="17" fill="#fff" stroke="#1E9E62" strokeWidth="3" /><text x="180" y="30" fontSize="20" fontWeight="800" fill="#1E9E62" textAnchor="middle" dominantBaseline="central" fontFamily="Segoe UI,system-ui,Arial,sans-serif">× 0.5</text>
      <rect x="30" y="286" width="300" height="20" fill="#2E9A78" /><rect x="190" y="286" width="80" height="20" fill="#D6452D" /><rect x="270" y="286" width="60" height="20" fill="#E8AE2C" />
    </>
  );
}

// ---- the flow: the HTML's st / screen / finished. Module-level, one tool per page; Tool re-renders through RR ----
const M = { screen: 'start', finished: false, card: false, rc: 0, fx: null as any, t0: 0, checks: 0, wrongs: 0 };
let RR: () => void = () => {};
const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
const isAll = () => S.g >= NSTAGE;
const nextEmpty = (): number => {
  const r = S.row, q = G();
  for (let i = 0; i < r.length; i++) { const j = (S.sel + 1 + i) % r.length; if (r[j] === null && j !== q.kc) return j; }
  return S.sel;
};
const enterGoal = (g: number) => {
  const q = GOALS[g];
  S.phase = 'known'; S.row = q.terms.map(() => null); S.known = null; S.guess = null; S.sel = q.kc; S.mode = 'mul'; S.sawAdd = false;
};
const canNext = () => S.phase === 'done';
const canCheck = () => S.phase === 'fill' && filled();
const snapshot = () => {
  const live = S.g < NSTAGE, q = live ? G() : null;
  return {
    toolId: TOOL_ID, screen: M.screen, lang: LANG,
    terms: q ? q.terms.slice() : [], knownColumn: q ? q.kc : null, knownValue: S.known, factor: q ? factor() : null,
    row: q ? shownRow().slice() : [], guess: S.guess, challengeIndex: S.g, goal: q ? q.title : 'done', phase: S.phase, mode: S.mode,
    finished: M.finished, canNext: M.screen === 'app' && !isAll() && canNext(),
  };
};
// every change: re-key the panel + scene (the HTML rebuilt both with innerHTML), remember focus, publish the state
function render() {
  BX.prev = { ...BX.lvl };
  M.rc++;
  const a = document.activeElement as any;
  M.fx = a && a.id === 'valIn' ? { s: a.selectionStart, e: a.selectionEnd } : null;
  RR();
  pushState(snapshot());
}
// feedback is stored as closures so it follows the language switch
const say = (kind: string, text: () => string, extra?: Fb['extra']) => { S.fb = { kind, text, extra: extra || null }; };
const wrong = (text: () => string, hint?: () => string) => {
  Snd.cue('bad'); S.tries++; M.wrongs++;
  say('warn', () => t('almostPre') + text(), hint ? { kind: 'hint', text: hint } : null);
};
const right = (text: () => string) => { Snd.cue('win'); say('good', () => t('yesPre') + text()); };

function pick(i: number): boolean {
  const q = G();
  if (S.phase !== 'fill' || S.mode !== 'mul' || i === q.kc || i < 0 || i >= q.terms.length) return false;
  S.sel = i; S.typed = S.row[i] === null ? '' : String(S.row[i]); Snd.cue('tap'); render();
  M.fx = 'sel';
  return true;
}
function boardKey(e: any): boolean {
  const q = G(), n = q.terms.length, d = ({ ArrowRight: 1, ArrowLeft: -1 } as any)[e.key];
  if (!d || S.phase !== 'fill' || S.mode !== 'mul') return false;
  let i = S.sel;
  do { i = (i + d + n) % n; } while (i === q.kc);
  S.sel = i; S.typed = S.row[i] === null ? '' : String(S.row[i]); Snd.cue('tap'); render();
  return true;
}
function act(a: string, b?: any) {
  const q = G(), v = num(S.typed), g = S.g, th = () => t('th' + g), ths = () => t('ths' + g);
  if (a === 'setknown') {
    if (v === null) { say('warn', () => t('typeNum')); render(); return; }
    if (!same(v, q.kv)) { Snd.cue('bad'); say('warn', () => t('readAgain', { n: gName(g, q.kc).toLowerCase() })); render(); return; }
    S.known = v; S.row[q.kc] = v; S.typed = ''; Snd.cue('place');
    if (q.gc >= 0) { S.phase = 'guess'; S.sel = q.gc; const k = fmt(factor()); say('', () => t('arrowShows', { k, th: th() })); }
    else { S.phase = 'fill'; S.sel = nextEmpty(); S.fb = null; }
    render();
  } else if (a === 'lockguess') {
    if (v === null) { say('warn', () => t('typeGuess')); render(); return; }
    S.guess = v; S.row[q.gc] = v; S.typed = ''; S.phase = 'fill'; Snd.cue('snap');
    S.sel = nextEmpty(); const gv = fmt(v);
    say('', () => t('guessLocked', { n: gName(g, q.gc), v: gv, ths: ths() })); render();
  } else if (a === 'fill') {
    if (v === null) { say('warn', () => t('typeNum')); render(); return; }
    S.row[S.sel] = v; S.typed = ''; S.fb = null; Snd.cue('place'); S.sel = nextEmpty(); render();
  } else if (a === 'mode') {
    const m = b && b.getAttribute('data-m');
    if (m === S.mode) return;
    S.mode = m; Snd.cue('click');
    if (m === 'add') {
      S.sawAdd = true;
      const r = shownRow(), bad = r.map((x, i) => ((x as number) <= 0 ? [i, x] : null)).filter(Boolean) as any[], s = stepTxt();
      say(bad.length ? 'warn' : '', () => t('sameStep', { th: th(), s }) + (bad.length ? t('sameStepNeg', { bad: bad.map((o) => gName(g, o[0]) + ' = ' + fmt(o[1])).join(', ') }) : t('sameStepOk')));
    } else S.fb = null;
    render();
  } else if (a === 'ans') {
    if (b && b.getAttribute('data-v') === 'yes') { right(() => t('ansYes')); S.phase = 'done'; S.won.push(() => t('wonTri')); }
    else wrong(() => t('ansNo'), () => t('ansNoHint'));
    render();
  }
}
function check() {
  const q = G(), g = S.g, r = shownRow(), k = factor(), kn = () => gName(g, q.kc), th = () => t('th' + g);
  M.checks++;
  if (S.mode === 'add') {
    const s = stepTxt(), neg = r.map((x, i) => ((x as number) <= 0 ? [i, x] : null)).filter(Boolean) as any[];
    wrong(
      () => t('addWrong', { s, th: th(), neg: neg.length ? neg.map((o) => t('becameP', { n: gName(g, o[0]), v: fmt(o[1]) })).join(', ') + '. ' : '' }),
      () => t('addHint', { n: kn() })
    );
    ev('try_checked', { challengeIndex: g, correct: false, mode: 'add' });
    render(); return;
  }
  if (allRight(r)) {
    const kk = fmt(k), terms = q.terms.slice(), rr = (r as number[]).slice(), sum = rr.reduce((s, x) => s + x, 0), guess = S.guess, spotOn = guess !== null && same(guess, r[q.gc]);
    const line = () => t('allRightLine', { t: terms.map(fmt).join(', '), k: kk }) + (q.unit === 'bags' ? t('totalBags', { r: rr.map(fmt).join(' + '), s: fmt(sum), u: t('un_bags') }) : '');
    const gl = () => (guess === null ? '' : spotOn ? t('spot') : t('guessedP', { v: fmt(guess) }));
    right(() => line() + t('dot') + gl());
    if (g === 4) S.phase = 'ask';
    else { S.phase = 'done'; S.won.push(() => t('gt' + g) + ': ' + line()); }
    ev('try_checked', { challengeIndex: g, correct: true, mode: 'mul' });
    render(); return;
  }
  const d = r.map((x, i) => (x as number) - q.terms[i]), add = d.every((x) => same(x, d[0])), known = S.known;
  if (add) wrong(() => t('addWrong2', { th: th() }), () => t('addHint2', { th: th(), n: kn(), a: fmt(q.terms[q.kc]), b: fmt(known) }));
  else wrong(() => t('mismatch', { n: kn() }), () => t('mismatchHint', { k: fmt(k) }));
  ev('try_checked', { challengeIndex: g, correct: false, mode: 'mul' });
  render();
}
// the hint, evaluated now (phase / hint count at the tap) and worded at render time
function hintText(): () => string {
  const q = G(), g = S.g, kc = q.kc;
  if (S.phase === 'known') return () => t('hKnown');
  if (S.phase === 'guess') return () => t('hGuess');
  if (S.phase === 'ask') return () => t('hAsk');
  if (S.mode === 'add') return () => t('hAdd');
  if (S.hints <= 1) return () => t('hArrow', { n: gName(g, kc) });
  const a = fmt(S.known), b = fmt(q.terms[kc]);
  return () => t('hFactor', { a, b });
}
function hint(): boolean {
  if (M.screen !== 'app' || isAll()) return false;
  Snd.cue('hint'); S.hints++; say('hint', hintText()); render(); return true;
}
function start(): boolean {
  if (M.screen !== 'app') {
    Snd.cue('start'); S = fresh(); M.finished = false; M.screen = 'app'; M.t0 = Date.now(); M.checks = 0; M.wrongs = 0;
    enterGoal(0); ev('started', {}); render();
  }
  return true;
}
function next(): boolean {
  if (M.screen !== 'app' || isAll() || !canNext()) return false;
  S.fb = null; S.tries = 0; S.typed = '';
  S.g++; if (S.g < NSTAGE) enterGoal(S.g);
  Snd.cue(isAll() ? 'whoosh' : 'stage'); render();
  return true;
}
function reset(): boolean {
  M.card = false; Snd.cue('reset'); S = fresh(); M.finished = false; M.screen = 'start'; M.rc++; RR(); pushState(snapshot());
  return true;
}
function openCeleb(): boolean {
  if (M.screen !== 'app' || !isAll() || M.finished) return false;
  M.card = true; M.rc++; Snd.cue('finish'); RR();
  setTimeout(() => { const el = document.getElementById('celebFinish'); if (el) el.focus(); }, 50);
  return true;
}
function finish(): boolean {
  if (M.screen !== 'app' || !isAll() || M.finished) return false;
  M.finished = true; Snd.cue('good'); M.card = false;
  ev('finished', {
    doneId: DONE_ID, evaluated: false, outcome: 'completed', solved: S.won.length, timeUsed: Math.round((Date.now() - M.t0) / 1000),
    interactions: { hints: S.hints, checks: M.checks, wrong: M.wrongs },
    learned: ['Every term is multiplied by the same factor', 'The amount you know tells you the factor', 'Adding the same amount to every term breaks the ratio'],
  });
  render();
  return true;
}

// ---- the panel (right of the board): fit it to 80% of its height, as the HTML does ----
function fitZoom0(p: HTMLElement, roomy: boolean) {
  const w = p.firstElementChild as HTMLElement | null;
  if (!w) return;
  p.style.paddingBottom = ''; (w.style as any).zoom = '1'; p.classList.remove('tight');
  const css = (window as any).CSS;
  if (!p.clientHeight || !roomy || !(css && css.supports && css.supports('zoom', '1.5'))) return;
  const over = () => p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1 || Array.prototype.some.call(w.querySelectorAll('*'), (e: any) => e.scrollWidth > e.clientWidth + 1);
  if (over()) p.classList.add('tight');
  if (over()) {
    // too long at 1x: zoom down, but never so far that the smallest text drops under 12px
    let mn = 99;
    Array.prototype.forEach.call(w.querySelectorAll('*'), (e: any) => {
      if (Array.prototype.some.call(e.childNodes, (n: any) => n.nodeType === 3 && n.textContent.trim())) mn = Math.min(mn, parseFloat(getComputedStyle(e).fontSize) || 99);
    });
    let zl = Math.min(1, 12 / mn), zh = 1;
    (w.style as any).zoom = String(zl);
    if (!over()) { for (let j = 0; j < 8; j++) { const zm = (zl + zh) / 2; (w.style as any).zoom = String(zm); if (over()) zh = zm; else zl = zm; } }
    (w.style as any).zoom = String(zl);
    return;
  }
  p.style.paddingBottom = (parseFloat(getComputedStyle(p).paddingBottom) || 0) + (1 - PANEL_FILL) * p.clientHeight + 'px';
  let lo = 1, hi = 2;
  if (!over()) {
    (w.style as any).zoom = String(hi);
    if (over()) { for (let i = 0; i < 9; i++) { const mid = (lo + hi) / 2; (w.style as any).zoom = String(mid); if (over()) hi = mid; else lo = mid; } (w.style as any).zoom = String(lo); }
  }
  p.style.paddingBottom = '';
}
function fitPanel(p: HTMLElement | null, roomy: boolean) {
  if (!p) return;
  const vi = p.querySelector('#valIn') as HTMLInputElement | null, vs = vi ? vi.size : 0;
  if (vi) { vi.size = Math.max(vs, 9); vi.style.flexShrink = '0'; }
  fitZoom0(p, roomy);
  if (vi) { vi.size = vs; vi.style.flexShrink = ''; }
}

// ---- pictures: the hidden defs (symbol id, viewBox, preserveAspectRatio, image x y w h) ----
const SYM: [string, string, string, number, number, number, number][] = [
  ['i_tin0', '0 0 130 170', 'xMidYMax meet', 6.5, 0, 117, 170],
  ['i_tin1', '0 0 130 170', 'xMidYMax meet', 0, 19.66, 130, 150.34],
  ['i_tin2', '0 0 130 170', 'xMidYMax meet', 6, 0, 118, 170],
  ['i_bag', '0 0 110 170', 'xMidYMax meet', 0, 0, 110, 170],
  ['i_bk0', '0 0 360 156', 'none', 0, 0, 360, 156],
  ['i_bk1', '0 0 360 156', 'none', 0, 0, 360, 156],
  ['i_bk2', '0 0 360 156', 'none', 0, 0, 360, 156],
  ['i_tx0', '0 0 352 192', 'xMidYMid slice', 0, 0, 352, 192],
  ['i_tx1', '0 0 352 192', 'xMidYMid slice', 0, 0, 352, 192],
  ['i_tx2', '0 0 352 192', 'xMidYMid slice', 0, 0, 352, 192],
];
const SPK_ON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>;
const SPK_OFF = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 6 6" /><path d="m22 9-6 6" /></svg>;
const CONF = ['#4A4DC9', '#FF7212', '#1E9E62', '#1C9C95', '#FC9145', '#D63A3A'];

// ---- panel pieces ----
const FbView = ({ f }: { f: { kind: string; text: () => string } }) =>
  f.kind === 'hint' ? <div className="hint">{rich(t('hintPre'))}{rich(f.text())}</div> : <div className={'fb ' + f.kind}>{rich(f.text())}</div>;
function entry(unit: string, btn: string, action: string) {
  return (
    <div className="entry">
      <input id="valIn" type="text" inputMode="decimal" autoComplete="off" size={Math.max(3, S.typed.length + 1)} aria-label={unit ? t('answerIn', { u: unit }) : t('answerAria')} defaultValue={S.typed}
        onInput={(e: any) => { S.typed = e.currentTarget.value; e.currentTarget.size = Math.max(3, S.typed.length + 1); }} />
      {unit ? <span className="unit">{unit}</span> : null}
      <button className="btn accent" type="button" data-action={action}>{btn}</button>
    </div>
  );
}
function panelNodes(): React.ReactNode {
  const q = G(), g = S.g, th = t('th' + g), ths = t('ths' + g), unit = q.unit ? t('un_' + q.unit) : '';
  return (
    <>
      <h2>{t('gt' + g)}</h2>
      <p className="prompt">{rich(t('gs' + g))}</p>
      {S.phase === 'known' ? (
        <>
          <p className="prompt">{rich(t('setPre', { n: gName(g, q.kc), th }))}</p>
          {entry(unit, t('setBtn'), 'setknown')}
        </>
      ) : S.phase === 'guess' ? (
        <>
          <p className="prompt">{rich(t('guessPre', { n: gName(g, q.gc) }))}</p>
          {entry(unit, t('lockBtn'), 'lockguess')}
        </>
      ) : S.phase === 'fill' ? (
        <>
          <div className="seg" role="group" aria-label={t('ruleAria')}>
            <button type="button" data-action="mode" data-m="mul" aria-pressed={S.mode === 'mul'}>{t('mulBtn')}</button>
            <button type="button" data-action="mode" data-m="add" aria-pressed={S.mode === 'add'}>{t('addBtn')}</button>
          </div>
          {S.mode === 'mul' ? (
            <>
              <div className="read">{rich(t('filling', { n: gName(g, S.sel) }))}</div>
              {entry(unit, t('fillBtn'), 'fill')}
              <p className="note">{rich(filled() ? t('noteFull', { ths }) : t('notePick', { th }))}</p>
            </>
          ) : (
            <p className="note">{rich(t('noteAdd', { s: stepTxt(), th }))}</p>
          )}
        </>
      ) : S.phase === 'ask' ? (
        <>
          <p className="prompt q"><b>{t('askQ')}</b></p>
          <div className="brow">
            <button className="btn" type="button" data-action="ans" data-v="yes">{t('yesBtn')}</button>
            <button className="btn" type="button" data-action="ans" data-v="no">{t('noBtn')}</button>
          </div>
        </>
      ) : null}
    </>
  );
}

function Tool(props: any) {
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);
  const [, setTick] = useState(0);
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  const inited = useRef(false);
  if (!inited.current) {
    inited.current = true;
    S = fresh(); BX.lvl = {}; BX.prev = {};
    Object.assign(M, { screen: 'start', finished: false, card: false, rc: 0, fx: null, t0: 0, checks: 0, wrongs: 0 });
  }
  LANG = lang;
  const boardRef = useRef<SVGSVGElement>(null);
  const panelRef = useRef<HTMLElement>(null);
  const roomyRef = useRef(false); roomyRef.current = F.roomy;
  const soundRef = useRef(true), mutedRef = useRef(false); mutedRef.current = !!props.muted;
  const apiRef = useRef<any>({}), snapRef = useRef<any>(snapshot);
  useHighlight(rootRef);

  // the board's scale (the HTML's K): measured from the board's own box
  const r0 = boardRef.current ? boardRef.current.getBoundingClientRect() : null;
  if (r0) BX.K = Math.min(r0.width / 1000, r0.height / 520) || 1;

  useEffect(() => { RR = () => setTick((x) => x + 1); return () => { RR = () => {}; }; }, []);
  useEffect(() => { setLangState(normLang(props.lang)); }, [props.lang]);
  useEffect(() => { Snd.set(soundRef.current && !props.muted); }, [props.muted]);

  const setLang = (l: any) => { const n = normLang(l); LANG = n; setLangState(n); return true; };
  const setSound = (v: boolean) => { soundRef.current = v; Snd.set(v && !mutedRef.current); setTick((x) => x + 1); };
  const setParam = (name: string, value: any) => {
    if (name === 'muted') setSound(!value);
    if (name === 'lang') setLang(value);
    return true;
  };
  const api = {
    start: () => start(),
    next: () => next(),
    hint: () => hint(),
    check: () => { if (M.screen !== 'app' || isAll() || !canCheck()) return false; check(); return true; },
    // the typed-entry controls a teacher drives: pick a column, type, press the entry button, switch method, answer yes/no
    pick: (i: any) => pick(Number(i)),
    type: (v: any) => { if (M.screen !== 'app' || isAll() || !(S.phase === 'known' || S.phase === 'guess' || S.phase === 'fill')) return false; S.typed = String(v); render(); return true; },
    enter: () => {
      if (M.screen !== 'app' || isAll()) return false;
      const a = S.phase === 'known' ? 'setknown' : S.phase === 'guess' ? 'lockguess' : S.phase === 'fill' ? 'fill' : '';
      if (!a) return false; act(a); return true;
    },
    mode: (m: any) => { if (M.screen !== 'app' || S.phase !== 'fill' || (m !== 'mul' && m !== 'add')) return false; act('mode', { getAttribute: () => m }); return true; },
    answer: (v: any) => { if (M.screen !== 'app' || S.phase !== 'ask') return false; act('ans', { getAttribute: () => (v === 'yes' || v === true ? 'yes' : 'no') }); return true; },
    reset: () => reset(),
    finish: () => finish(),
    celebrate: () => openCeleb(),
    setLang, setParam, setProp: setParam,
    getState: () => { const s = snapshot(); emit({ type: 'state', state: s }); return s; },
  };
  apiRef.current = api; snapRef.current = snapshot;

  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const m: any = e.data; if (!m || m.type !== 'command') return;
      const fn = apiRef.current[m.method || m.command]; let result: any;
      try { if (typeof fn === 'function') result = fn.apply(null, m.args || []); } catch (err: any) { result = { error: String(err && err.message) }; }
      emit({ type: 'response', id: m.id, result });
    };
    window.addEventListener('message', onMsg); emit({ type: 'ready', toolId: TOOL_ID }); emit({ type: 'state', state: snapRef.current() });
    pushState(snapRef.current());
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => { emit({ type: 'state', state: snapRef.current() }); }, [lang]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && M.card) { M.card = false; RR(); } };
    document.addEventListener('keydown', onKey);
    const f = () => fitPanel(panelRef.current, roomyRef.current);
    window.addEventListener('resize', f);
    const p = panelRef.current, RO = (window as any).ResizeObserver, ro = p && RO ? new RO(f) : null;
    if (ro) ro.observe(p);
    return () => { document.removeEventListener('keydown', onKey); window.removeEventListener('resize', f); if (ro) ro.disconnect(); };
  }, []);
  // after every commit: fit the panel, put the focus back, re-measure the board
  useEffect(() => {
    const p = panelRef.current;
    fitPanel(p, roomyRef.current);
    const fx = M.fx; M.fx = null;
    if (fx && p) {
      const el = p.querySelector('#valIn') as HTMLInputElement | null;
      if (el) { el.focus(); if (fx === 'sel') el.select(); else { try { el.setSelectionRange(fx.s, fx.e); } catch (err) { /* not selectable */ } } }
    }
    const b = boardRef.current;
    if (b && M.screen === 'app') {
      const r = b.getBoundingClientRect(), k = Math.min(r.width / 1000, r.height / 520) || 1;
      if (Math.abs(k - BX.K) > 0.001) { BX.K = k; setTick((x) => x + 1); }
    }
  });

  const pt = (e: any): number[] => {
    const b: any = boardRef.current; if (!b) return [0, 0];
    const p = b.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const m = b.getScreenCTM(); if (!m) return [0, 0];
    const q = p.matrixTransform(m.inverse()); return [q.x, q.y];
  };
  const onClick = (e: any) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-action');
    if (a === 'primary') { if (isAll()) openCeleb(); else next(); }
    else if (a === 'reset') reset();
    else if (a === 'hint') hint();
    else if (a === 'check') { if (canCheck()) check(); }
    else act(a, b);
  };
  const onKeyDown = (e: any) => {
    if (e.key === 'Enter' && e.target && e.target.id === 'valIn') {
      e.preventDefault();
      const b = e.target.parentNode.querySelector('[data-action]'); if (b) b.click();
    }
  };

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', W <= 1000 && 'w1000', W <= 300 && 'w300'].filter(Boolean).join(' ');
  const app = M.screen === 'app', all = isAll(), can = app && !all && canNext(), sndOn = soundRef.current, gi = all ? NSTAGE : S.g;

  return (
    <div ref={rootRef as any} className={cls} onClick={onClick} onKeyDown={onKeyDown}
      style={{ width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch', position: 'relative', fontFamily: FONT, lineHeight: 'normal',
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px', ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px' }}>
      <style>{CSS + TOOL_CSS}</style>
      <div className={'app' + (M.screen === 'start' ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {app ? [0, 1, 2, 3, 4].map((i) => { const d = i < gi || all; return <li key={i} className={i === gi && !all ? 'cur' : d ? 'done' : ''}><b>{d ? '✓' : i + 1}</b><span>{t('st' + i)}</span></li>; }) : null}
            </ol>
            <button className="ibtn" id="sndBtn" type="button" aria-label={t(sndOn ? 'soundOn' : 'soundOff')} aria-pressed={sndOn} title={t(sndOn ? 'soundOn' : 'soundOff')}
              onClick={() => { const nv = !soundRef.current; setSound(nv); if (nv && !mutedRef.current) Snd.cue('click'); }}>{sndOn ? SPK_ON : SPK_OFF}</button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('start')} hidden={M.screen !== 'start'}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art"><svg id="sart" viewBox="0 0 360 340" role="img" aria-label={t('artAria')}><StartArt /></svg></div>
            <p className="s-tag">{t('tag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={() => start()}>{t('start')}</button>
          </div>
        </section>

        <main id="main" hidden={!app}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef as any}>
            {app ? (
              <div className="pin" key={M.rc}>
                {all ? (
                  <>
                    <h2>{t('allH')}</h2>
                    <p className="prompt">{rich(t('allP'))}</p>
                    {M.finished ? <div className="fb good">{rich(t('doneFb'))}</div> : null}
                  </>
                ) : (
                  <>
                    <div className="kick">{t('kick', { n: S.g + 1, name: t('st' + S.g) })}</div>
                    {panelNodes()}
                    {S.fb ? <FbView f={S.fb} /> : null}
                    {S.fb && S.fb.extra ? <FbView f={S.fb.extra} /> : null}
                  </>
                )}
              </div>
            ) : null}
          </aside>
          <div className="stage">
            <svg id="board" ref={boardRef} tabIndex={0} viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t('boardAria')}
              onPointerDown={(e) => { if (M.screen !== 'app' || isAll()) return; boardHit(pt(e), pick); }}
              onKeyDown={(e) => { if (M.screen === 'app' && !isAll() && boardKey(e)) { e.preventDefault(); pushState(snapshot()); } }}>
              <g id="scene" key={M.rc}>{app ? sceneNodes() : null}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={!app}>
          <button className={'btn primary' + (all ? (M.finished ? '' : ' nudge') : can ? ' nudge' : '')} data-action="primary" id="primaryBtn" type="button"
            aria-disabled={all ? (M.finished ? 'true' : 'false') : can ? 'false' : 'true'}>
            <span className="tx" id="primaryTx">{all ? (M.finished ? t('finished') : t('finishBtn')) : t('next')}</span>
          </button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" aria-label={t('hint')} aria-disabled={all || can ? 'true' : 'false'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className="btn check" data-action="check" id="checkBtn" type="button" aria-label={t('check')} aria-disabled={!all && canCheck() ? 'false' : 'true'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3 3 7-7" /></svg>
            <span className="tx">{t('check')}</span>
          </button>
          <button className="btn" data-action="reset" type="button" aria-label={t('reset')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg>
            <span className="tx">{t('reset')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!M.card} role="dialog" aria-modal="true" aria-labelledby="cTitle" style={{ position: 'absolute' }}>
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">
            {M.card ? Array.from({ length: 26 }, (_, i) => <i key={i} style={{ left: (i * 37) % 100 + '%', background: CONF[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />) : null}
          </div>
          <div className="band">
            <div className="badge2"><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg></div>
            <div><h2 id="cTitle">{t('well')}</h2><p>{t('sub')}</p></div>
          </div>
          <p className="msg">{t('msg')}</p>
          <ul className="recap" id="cRecap">{M.card ? S.won.map((f, i) => <li key={i}><b>✓</b>{f()}</li>) : null}</ul>
          <p className="tag">{t('ctag')}</p>
          <button className="btn primary" id="celebFinish" type="button" onClick={() => finish()}>{t('finishBtn')}</button>
        </div>
      </div>

      <svg width="0" height="0" style={{ position: 'absolute' }} aria-hidden="true" focusable="false">
        <defs>
          <linearGradient id="gShade" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stopColor="#000" stopOpacity="0" /><stop offset="1" stopColor="#000" stopOpacity=".34" /></linearGradient>
          {SYM.map(([id, vb, par, x, y, w, h]) => <symbol key={id} id={id} viewBox={vb} preserveAspectRatio={par}><image x={x} y={y} width={w} height={h} href={IMG[id]} /></symbol>)}
        </defs>
      </svg>
    </div>
  );
}

export default Tool;
