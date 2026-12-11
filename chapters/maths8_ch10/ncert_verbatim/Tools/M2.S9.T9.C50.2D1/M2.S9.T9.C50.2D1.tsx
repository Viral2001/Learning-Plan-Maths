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
// Pie Chart Builder: construct a pie chart with compass, ruler and protractor over four surveys, then think 360 / parts (ported from the hand-built HTML)

const TOOL_ID = 'M2.S9.T9.C50.2D1'; // e.g. M1.S2.T2.C5.2D1 — must equal the folder name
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

// ==== the tool: Pie Chart Builder (ported from the hand-built HTML; the HTML is the spec) ====
const TOOL_CSS = `:where(.tp){color-scheme:light dark;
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
:where(.tp.narrow) .steps li:not(.cur) span{display:none}
:where(.tp.narrow) .steps li:not(.cur){padding:2px}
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
:where(.tp) .celeb{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:14px;background:rgba(30,32,64,.45)}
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
:where(.tp.tiny) footer{flex-wrap:wrap}
:where(.tp){--sea:#DCEAF7;--grid:#C3D6EA;--slab:#FFF3EA;--slabS:#FFD9BF;--rod:#4A4DC9;--glass:rgba(255,255,255,.9)}
:where(.tp) .entry{flex-wrap:wrap}
:where(.tp) .panel select{font:inherit;font-size:14px;font-weight:600;min-height:44px;padding:6px 10px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);max-width:100%;min-width:0;flex:1 1 auto}
:where(.tp) .panel select:focus-visible,:where(.tp) .orow input:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
:where(.tp) .orow{display:grid;grid-template-columns:minmax(0,1fr) 4.5em;gap:6px}
:where(.tp) .orow input{min-width:0;width:100%;font:inherit;font-size:15px;font-weight:600;padding:4px 10px;min-height:38px;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
:where(.tp) #board text{font-family:"Segoe UI",system-ui,Roboto,"Noto Sans",Arial,sans-serif}`;

// ---- the right panel is filled to 80% of its height (the HTML's fitZoom0: zoom DOWN when it overflows, UP to 2x when it fits) ----
function useFitZoom(sig: string, roomy: boolean, box: string) {
  const panelRef = useRef<HTMLElement | null>(null);
  useEffect(() => {
    const p = panelRef.current;
    const w = p && (p.firstElementChild as HTMLElement | null);
    if (!p || !w) return;
    const zs = (z: number) => ((w.style as any).zoom = String(z));
    p.style.paddingBottom = '';
    zs(1);
    const wc: any = (window as any).CSS;
    if (!p.clientHeight || !roomy || !(wc && wc.supports && wc.supports('zoom', '1.5'))) return;
    const over = () =>
      p.scrollHeight > p.clientHeight + 1 ||
      p.scrollWidth > p.clientWidth + 1 ||
      Array.prototype.some.call(w.querySelectorAll('*'), (e: any) => e.scrollWidth > e.clientWidth + 1);
    if (over()) {
      // too long at 1x: zoom down, but never so far that the smallest text drops under 12px
      let mn = 99;
      w.querySelectorAll('*').forEach((e: any) => {
        if (Array.prototype.some.call(e.childNodes, (n: any) => n.nodeType === 3 && n.textContent.trim())) mn = Math.min(mn, parseFloat(getComputedStyle(e).fontSize) || 99);
      });
      let zl = Math.min(1, 12 / mn), zh = 1;
      zs(zl);
      if (!over()) {
        for (let j = 0; j < 8; j++) {
          const zm = (zl + zh) / 2;
          zs(zm);
          if (over()) zh = zm;
          else zl = zm;
        }
      }
      zs(zl);
      return;
    }
    p.style.paddingBottom = (parseFloat(getComputedStyle(p).paddingBottom) || 0) + (1 - PANEL_FILL) * p.clientHeight + 'px';
    let lo = 1, hi = 2;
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
  }, [sig, roomy, box]);
  return panelRef;
}

// ---------- every visible string, three languages (ids, keys and digits stay canonical) ----------
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Pie Chart Builder', hi: 'पाई चार्ट बनाएँ', gu: 'પાઈ ચાર્ટ બનાવો' },
  sTag: { en: 'Every slice is a share of 360°.', hi: 'हर टुकड़ा 360° का एक हिस्सा है।', gu: 'દરેક ટુકડો 360°નો એક ભાગ છે.' },
  start: { en: 'Start', hi: 'शुरू करें', gu: 'શરૂ કરો' },
  sartAria: { en: 'A pie chart in five colours inside a ring meter', hi: 'रिंग मीटर के अंदर पाँच रंगों का पाई चार्ट', gu: 'રિંગ મીટરની અંદર પાંચ રંગનો પાઈ ચાર્ટ' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  Grades: { en: 'Grades', hi: 'कक्षाएँ', gu: 'ધોરણો' },
  Seasons: { en: 'Seasons', hi: 'मौसम', gu: 'ઋતુઓ' },
  Survey: { en: 'Survey', hi: 'सर्वे', gu: 'સર્વે' },
  Sleep: { en: 'Sleep', hi: 'नींद', gu: 'ઊંઘ' },
  ch0: { en: 'Grades in a school survey', hi: 'स्कूल सर्वे में कक्षाएँ', gu: 'શાળાના સર્વેમાં ધોરણો' },
  ch1: { en: 'Which season do people like?', hi: 'लोगों को कौन-सा मौसम पसंद है?', gu: 'લોકોને કઈ ઋતુ ગમે છે?' },
  ch2: { en: 'My own class survey', hi: 'मेरी कक्षा का अपना सर्वे', gu: 'મારા વર્ગનો પોતાનો સર્વે' },
  ch3: { en: 'A day of sleep (24 hours)', hi: 'नींद का एक दिन (24 घंटे)', gu: 'ઊંઘનો એક દિવસ (24 કલાક)' },
  kick: { en: 'Step {n} of 4: {name}', hi: 'चरण {n} / 4: {name}', gu: 'પગલું {n} / 4: {name}' },
  'Grade 12': { en: 'Grade 12', hi: 'कक्षा 12', gu: 'ધોરણ 12' },
  'Grade 10': { en: 'Grade 10', hi: 'कक्षा 10', gu: 'ધોરણ 10' },
  'Grade 8': { en: 'Grade 8', hi: 'कक्षा 8', gu: 'ધોરણ 8' },
  'Grade 6': { en: 'Grade 6', hi: 'कक्षा 6', gu: 'ધોરણ 6' },
  'Grade 4': { en: 'Grade 4', hi: 'कक्षा 4', gu: 'ધોરણ 4' },
  Summer: { en: 'Summer', hi: 'गर्मी', gu: 'ઉનાળો' },
  Winter: { en: 'Winter', hi: 'सर्दी', gu: 'શિયાળો' },
  'Remaining season': { en: 'Remaining season', hi: 'बची हुई ऋतु', gu: 'બાકીની ઋતુ' },
  Sleeps: { en: 'Sleeps', hi: 'सोता है', gu: 'ઊંઘે છે' },
  Awake: { en: 'Awake', hi: 'जागता है', gu: 'જાગે છે' },
  Students: { en: 'Students', hi: 'विद्यार्थी', gu: 'વિદ્યાર્થીઓ' },
  People: { en: 'People', hi: 'लोग', gu: 'લોકો' },
  Count: { en: 'Count', hi: 'गिनती', gu: 'સંખ્યા' },
  Hours: { en: 'Hours', hi: 'घंटे', gu: 'કલાક' },
  Item: { en: 'Item', hi: 'वस्तु', gu: 'વસ્તુ' },
  Angle: { en: 'Angle', hi: 'कोण', gu: 'ખૂણો' },
  Total: { en: 'Total', hi: 'कुल', gu: 'કુલ' },
  Giraffe: { en: 'Giraffe', hi: 'जिराफ़', gu: 'જિરાફ' },
  Elephant: { en: 'Elephant', hi: 'हाथी', gu: 'હાથી' },
  Human: { en: 'Human', hi: 'मनुष्य', gu: 'માણસ' },
  Dog: { en: 'Dog', hi: 'कुत्ता', gu: 'કૂતરો' },
  Cat: { en: 'Cat', hi: 'बिल्ली', gu: 'બિલાડી' },
  Squirrel: { en: 'Squirrel', hi: 'गिलहरी', gu: 'ખિસકોલી' },
  Python: { en: 'Python', hi: 'अजगर', gu: 'અજગર' },
  Bat: { en: 'Bat', hi: 'चमगादड़', gu: 'ચામાચીડિયું' },
  animal: { en: 'Animal', hi: 'जानवर', gu: 'પ્રાણી' },
  optSleeps: { en: '{name}: sleeps {h} h', hi: '{name}: {h} घंटे सोता है', gu: '{name}: {h} કલાક ઊંઘે છે' },
  Compass: { en: 'Compass', hi: 'परकार', gu: 'પરિકર' },
  Ruler: { en: 'Ruler', hi: 'पटरी', gu: 'પટ્ટી' },
  Protractor: { en: 'Protractor', hi: 'चाँदा', gu: 'ચાંદો' },
  ownPrompt: { en: 'Ask your class one question. Fill 3 to 5 rows.', hi: 'अपनी कक्षा से एक सवाल पूछो। 3 से 5 पंक्तियाँ भरो।', gu: 'તમારા વર્ગને એક પ્રશ્ન પૂછો. 3 થી 5 હરોળ ભરો.' },
  Name: { en: 'Name', hi: 'नाम', gu: 'નામ' },
  catAria: { en: 'Category {n}', hi: 'श्रेणी {n}', gu: 'વર્ગ {n}' },
  cntAria: { en: 'Count {n}', hi: 'गिनती {n}', gu: 'સંખ્યા {n}' },
  useown: { en: 'Use this survey', hi: 'यह सर्वे इस्तेमाल करें', gu: 'આ સર્વેનો ઉપયોગ કરો' },
  note360: { en: '360 people were surveyed.', hi: '360 लोगों का सर्वे किया गया।', gu: '360 લોકોનો સર્વે કરવામાં આવ્યો.' },
  restPrompt: { en: 'How many people are in the remaining season?', hi: 'बची हुई ऋतु में कितने लोग हैं?', gu: 'બાકીની ઋતુમાં કેટલા લોકો છે?' },
  restAria: { en: 'Remaining count', hi: 'बचे हुए की गिनती', gu: 'બાકી રહેલી સંખ્યા' },
  peopleU: { en: 'people', hi: 'लोग', gu: 'લોકો' },
  Check: { en: 'Check', hi: 'जाँचें', gu: 'તપાસો' },
  Set: { en: 'Set', hi: 'तय करें', gu: 'નક્કી કરો' },
  angleFor: { en: 'Angle for {cat}:', hi: '{cat} का कोण:', gu: '{cat} માટે ખૂણો:' },
  angAria: { en: 'My angle for {cat}', hi: '{cat} के लिए मेरा कोण', gu: '{cat} માટે મારો ખૂણો' },
  Simplify: { en: 'Simplify', hi: 'सरल करें', gu: 'સરળ કરો' },
  partsAria: { en: 'Total parts', hi: 'कुल भाग', gu: 'કુલ ભાગ' },
  oneAria: { en: 'One part', hi: 'एक भाग', gu: 'એક ભાગ' },
  OK: { en: 'OK', hi: 'ठीक है', gu: 'બરાબર' },
  onePartPre: { en: '✓ one part = ', hi: '✓ एक भाग = ', gu: '✓ એક ભાગ = ' },
  f_intro0: { en: 'Here is the survey. Can you construct a pie chart for it?', hi: 'यह रहा सर्वे। क्या तुम इसका पाई चार्ट बना सकते हो?', gu: 'આ રહ્યો સર્વે. શું તમે તેનો પાઈ ચાર્ટ બનાવી શકો?' },
  f_next: { en: 'Now try another survey.', hi: 'अब दूसरा सर्वे आज़माओ।', gu: 'હવે બીજો સર્વે અજમાવો.' },
  f_typeAng: { en: 'Type an angle in degrees.', hi: 'कोण डिग्री में लिखो।', gu: 'ખૂણો ડિગ્રીમાં લખો.' },
  f_drawFirst: { en: 'Draw the circle and the first radius first.', hi: 'पहले वृत्त और पहली त्रिज्या बनाओ।', gu: 'પહેલાં વર્તુળ અને પહેલી ત્રિજ્યા દોરો.' },
  f_setang: { en: 'Now drag the arm on the protractor to {v}°, then press ✓.', hi: 'अब चाँदे पर भुजा को {v}° तक खींचो, फिर ✓ दबाओ।', gu: 'હવે ચાંદા પર હાથને {v}° સુધી ખેંચો, પછી ✓ દબાવો.' },
  f_restYes: { en: 'Yes. The whole is 360.', hi: 'हाँ। पूरा 360 है।', gu: 'હા. આખું 360 છે.' },
  f_restNo: { en: 'Not quite. Remaining = the whole minus the others.', hi: 'ठीक नहीं। बचा हुआ = पूरा − बाकी सब।', gu: 'બરાબર નથી. બાકી = આખું − બીજા બધા.' },
  f_findRest: { en: 'Find the remaining count first. The whole is 360.', hi: 'पहले बची हुई गिनती निकालो। पूरा 360 है।', gu: 'પહેલાં બાકી રહેલી સંખ્યા શોધો. આખું 360 છે.' },
  f_part: { en: '✓ one part = {v}°', hi: '✓ एक भाग = {v}°', gu: '✓ એક ભાગ = {v}°' },
  f_partNo: { en: 'How many equal parts make the whole?', hi: 'कितने बराबर भागों से पूरा बनता है?', gu: 'કેટલા સરખા ભાગથી આખું બને છે?' },
  f_ownNo: { en: 'Use 3 to 5 rows, each with a name and a count.', hi: '3 से 5 पंक्तियाँ लो, हर एक में नाम और गिनती हो।', gu: '3 થી 5 હરોળ લો, દરેકમાં નામ અને સંખ્યા હોય.' },
  f_ownTrap: { en: 'Do these numbers make up one whole?', hi: 'क्या ये संख्याएँ मिलकर एक पूरा बनाती हैं?', gu: 'શું આ સંખ્યાઓ મળીને એક આખું બને છે?' },
  f_ownOk: { en: 'One survey, one whole. Construct your pie chart.', hi: 'एक सर्वे, एक पूरा। अपना पाई चार्ट बनाओ।', gu: 'એક સર્વે, એક આખું. તમારો પાઈ ચાર્ટ બનાવો.' },
  f_allDrawn: { en: 'All sectors are drawn.', hi: 'सभी त्रिज्यखंड बन चुके हैं।', gu: 'બધા ખંડ દોરાઈ ગયા છે.' },
  f_setProt: { en: 'Set the angle with the protractor first.', hi: 'पहले चाँदे से कोण तय करो।', gu: 'પહેલાં ચાંદાથી ખૂણો નક્કી કરો.' },
  f_zero: { en: 'Zero stays zero.', hi: 'शून्य शून्य ही रहता है।', gu: 'શૂન્ય શૂન્ય જ રહે છે.' },
  f_fits: { en: 'That sector fits.', hi: 'यह त्रिज्यखंड सही बैठता है।', gu: 'આ ખંડ બરાબર બેસે છે.' },
  f_almostA: { en: 'Almost. A count is not an angle yet. Check the share again.', hi: 'लगभग। गिनती अभी कोण नहीं है। हिस्सा फिर से जाँचो।', gu: 'લગભગ. સંખ્યા હજી ખૂણો નથી. ભાગ ફરી તપાસો.' },
  f_almostB: { en: 'Almost. Check the share again.', hi: 'लगभग। हिस्सा फिर से जाँचो।', gu: 'લગભગ. ભાગ ફરી તપાસો.' },
  f_closes: { en: 'The circle closes! {p} equal parts make 360°. Each part is {q}°.', hi: 'वृत्त पूरा हुआ! {p} बराबर भाग मिलकर 360° बनाते हैं। हर भाग {q}° का है।', gu: 'વર્તુળ પૂરું થયું! {p} સરખા ભાગ મળીને 360° બને છે. દરેક ભાગ {q}° નો છે.' },
  f_noClose: { en: 'The circle does not close: {t}° of 360°. Undo the red sectors and look again.', hi: 'वृत्त पूरा नहीं हुआ: 360° में से {t}°। लाल त्रिज्यखंड वापस लो और फिर देखो।', gu: 'વર્તુળ પૂરું થતું નથી: 360° માંથી {t}°. લાલ ખંડ પાછા લો અને ફરી જુઓ.' },
  f_undone: { en: 'Undone.', hi: 'वापस किया।', gu: 'પાછું લીધું.' },
  f_pickTool: { en: 'Pick a tool from the tray.', hi: 'ट्रे से कोई औज़ार चुनो।', gu: 'ટ્રેમાંથી કોઈ સાધન પસંદ કરો.' },
  f_circleDone: { en: 'The circle is already drawn.', hi: 'वृत्त पहले ही बन चुका है।', gu: 'વર્તુળ પહેલેથી દોરાઈ ગયું છે.' },
  f_drawCircle: { en: 'Draw the circle first.', hi: 'पहले वृत्त बनाओ।', gu: 'પહેલાં વર્તુળ દોરો.' },
  f_radiusDone: { en: 'The first radius is already drawn.', hi: 'पहली त्रिज्या पहले ही बन चुकी है।', gu: 'પહેલી ત્રિજ્યા પહેલેથી દોરાઈ ગઈ છે.' },
  f_circleOk: { en: 'Circle drawn. Nice.', hi: 'वृत्त बन गया। बढ़िया।', gu: 'વર્તુળ દોરાઈ ગયું. સરસ.' },
  f_radiusOk: { en: 'First radius drawn. Sectors are measured anti-clockwise from it.', hi: 'पहली त्रिज्या बन गई। त्रिज्यखंड इससे वामावर्त मापे जाते हैं।', gu: 'પહેલી ત્રિજ્યા દોરાઈ ગઈ. ખંડ તેનાથી ઘડિયાળની ઊલટી દિશામાં મપાય છે.' },
  f_cancel: { en: 'Cancelled.', hi: 'रद्द किया।', gu: 'રદ કર્યું.' },
  f_animal: { en: '{an} sleeps {h} hours of 24. Draw its pie chart.', hi: '{an} 24 में से {h} घंटे सोता है। इसका पाई चार्ट बनाओ।', gu: '{an} 24 માંથી {h} કલાક ઊંઘે છે. તેનો પાઈ ચાર્ટ બનાવો.' },
  f_finished: { en: 'Finished. Press Reset to play again.', hi: 'पूरा हुआ। फिर से खेलने के लिए रीसेट दबाओ।', gu: 'પૂરું થયું. ફરી રમવા માટે રીસેટ દબાવો.' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  hOwn: { en: 'One survey, one whole: 3 to 5 rows that add up to all the children asked.', hi: 'एक सर्वे, एक पूरा: 3 से 5 पंक्तियाँ जो पूछे गए सभी बच्चों के बराबर हों।', gu: 'એક સર્વે, એક આખું: 3 થી 5 હરોળ જે પૂછાયેલા બધા બાળકોના જેટલી થાય.' },
  h0: { en: 'How many equal parts make the whole circle?', hi: 'पूरे वृत्त में कितने बराबर भाग हैं?', gu: 'આખા વર્તુળમાં કેટલા સરખા ભાગ છે?' },
  h1: { en: 'Look at the numbers. Can they be simplified?', hi: 'संख्याओं को देखो। क्या इन्हें सरल किया जा सकता है?', gu: 'સંખ્યાઓ જુઓ. શું તેને સરળ કરી શકાય?' },
  h2: { en: 'One part = 360° ÷ total parts. Angle = (count ÷ total) × 360°.', hi: 'एक भाग = 360° ÷ कुल भाग। कोण = (गिनती ÷ कुल) × 360°।', gu: 'એક ભાગ = 360° ÷ કુલ ભાગ. ખૂણો = (સંખ્યા ÷ કુલ) × 360°.' },
  Next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  Hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  Undo: { en: 'Undo', hi: 'वापस', gu: 'પાછું' },
  Reset: { en: 'Reset', hi: 'रीसेट', gu: 'રીસેટ' },
  Finish: { en: 'Finish', hi: 'पूरा करें', gu: 'પૂરું કરો' },
  finishedTx: { en: 'Finished ✓', hi: 'पूरा हुआ ✓', gu: 'પૂરું થયું ✓' },
  allH: { en: 'Every pie closed!', hi: 'सभी पाई चार्ट पूरे हुए!', gu: 'બધા પાઈ ચાર્ટ પૂરા થયા!' },
  allP: { en: 'Each slice is its share of 360°. The angles keep the ratio of the counts and add to exactly 360°.', hi: 'हर टुकड़ा 360° का उसका हिस्सा है। कोण गिनतियों का अनुपात बनाए रखते हैं और ठीक 360° जोड़ते हैं।', gu: 'દરેક ટુકડો 360°નો તેનો ભાગ છે. ખૂણા સંખ્યાઓનો ગુણોત્તર જાળવે છે અને બરાબર 360° થાય છે.' },
  boardTotal: { en: 'Total {t}° / 360°', hi: 'कुल {t}° / 360°', gu: 'કુલ {t}° / 360°' },
  boardAria: { en: 'A circle, a protractor and a data table. Pick a tool, draw the circle and the first radius, then set each angle with the protractor.', hi: 'एक वृत्त, एक चाँदा और एक डेटा तालिका। औज़ार चुनो, वृत्त और पहली त्रिज्या बनाओ, फिर चाँदे से हर कोण तय करो।', gu: 'એક વર્તુળ, એક ચાંદો અને એક માહિતી કોષ્ટક. સાધન પસંદ કરો, વર્તુળ અને પહેલી ત્રિજ્યા દોરો, પછી ચાંદાથી દરેક ખૂણો નક્કી કરો.' },
  cTitle: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  cSub: { en: 'You finished all 4 steps', hi: 'तुमने सभी 4 चरण पूरे किए', gu: 'તમે બધા 4 પગલાં પૂરાં કર્યાં' },
  cMsg: { en: 'Each slice is its share of 360°. One part = 360° ÷ the total parts.', hi: 'हर टुकड़ा 360° का उसका हिस्सा है। एक भाग = 360° ÷ कुल भाग।', gu: 'દરેક ટુકડો 360°નો તેનો ભાગ છે. એક ભાગ = 360° ÷ કુલ ભાગ.' },
  cTag: { en: 'The angles always add to exactly 360°.', hi: 'कोण हमेशा ठीक 360° जोड़ते हैं।', gu: 'ખૂણા હંમેશાં બરાબર 360° થાય છે.' },
};

const SPK_ON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>
);
const SPK_OFF = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 6 6" /><path d="m22 9-6 6" /></svg>
);

const STEP_KEYS = ['Grades', 'Seasons', 'Survey', 'Sleep'];
const COL = ['#FF6B5B', '#F2A93B', '#1C9C95', '#7B5CD6', '#7DBB3A'];
const CONFETTI = ['#4A4DC9', '#FF7212', '#1E9E62', '#1C9C95', '#FC9145', '#D63A3A'];
const ANIMALS: [string, number][] = [['Giraffe', 2.5], ['Elephant', 3.5], ['Human', 8], ['Dog', 10.5], ['Cat', 13], ['Squirrel', 15], ['Python', 18], ['Bat', 20]];
const BX = 285, BY = 262, RM = 194, TX0 = 545, TX1 = 985, TTOP = 34;

const hcf = (a: number, b: number) => { a = Math.round(a * 100); b = Math.round(b * 100); while (b) { const t = a % b; a = b; b = t; } return a / 100; };
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
const fmt = (v: any): string => { if (v === null || v === undefined || v === '') return ''; const r = Math.round(v * 100) / 100; return String(r).replace(/^-/, '−'); };
const num = (s: any): number | null => { s = String(s == null ? '' : s).trim().replace(/,/g, '').replace(/−/g, '-'); if (!/^-?\d*\.?\d+$/.test(s)) return null; return parseFloat(s); };
const same = (a: number | null, b: number | null) => a !== null && b !== null && Math.abs(a - b) < 1e-6;
const rowH = (n: number) => Math.min(58, 400 / (n + 2));

type Sec = { from: number; theta: number; to: number; ok: boolean };
type Fb = { kind: string; key: string; vars?: Record<string, any> };
type St = {
  g: number; fb: Fb | null; tries: number; hints: number; hl: number; inp: Record<string, string>; tool: string | null; circle: boolean;
  R: number; cx: number; cy: number; a0: number | null; arm: number; secs: Sec[]; closed: boolean; rest: boolean; simp: boolean;
  onePart: number | null; own: { cats: string[]; cnt: number[] } | null; animal: number; cp: { r: number } | null; rl: number | null; won: Record<number, number[]>;
};
type Dat = { cats: string[]; cnt: (number | null)[]; u: string };
const fresh = (): St => ({ g: 0, fb: null, tries: 0, hints: 0, hl: 0, inp: {}, tool: null, circle: false, R: 170, cx: BX, cy: BY, a0: null, arm: 0, secs: [], closed: false, rest: false, simp: false, onePart: null, own: null, animal: 0, cp: null, rl: null, won: {} });
const known = (d: Dat) => d.cnt.length > 0 && d.cnt.every((x) => x !== null);
const gcdAll = (d: Dat) => (known(d) ? (d.cnt as number[]).reduce((a, b) => hcf(a, b)) : 0);
const partsOf = (d: Dat) => { const g = gcdAll(d), s = sum(d.cnt as number[]); return g > 1 ? s / g : s; };

function Tool(props: any) {
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);
  useHighlight(rootRef as any);

  // ---------- language ----------
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  const langRef = useRef<Lang>(lang);
  useEffect(() => { langRef.current = normLang(props.lang); setLangState(normLang(props.lang)); }, [props.lang]);
  langRef.current = lang;
  const t = (key: string, vars?: Record<string, any>): string => {
    const e = TX[key];
    let s = e ? e[lang] || e.en : key;
    if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  };

  // ---------- state (a mutable round object + a render counter; feedback is a key, never English text) ----------
  const [S] = useState(() => ({ current: null as St | null }));
  const scr = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const [card, setCard] = useState(false);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const soundRef = useRef(true);
  const mutedRef = useRef(false);
  mutedRef.current = !!props.muted;
  useEffect(() => { Snd.set(soundRef.current && !props.muted); }, [props.muted]);
  const setSound = (v: boolean) => { soundRef.current = v; Snd.set(v && !mutedRef.current); bump(); };
  const dragRef = useRef<null | 'c' | 'r' | 'p'>(null);
  const draggingRef = useRef(false);
  const [pulse, setPulse] = useState<string[]>([]);
  const pulseTimer = useRef<any>(0);
  const focusTimer = useRef<any>(0);
  const boardRef = useRef<SVGSVGElement | null>(null);
  const celebBtn = useRef<HTMLButtonElement | null>(null);
  const [K, setK] = useState(1);
  useEffect(() => () => { clearTimeout(pulseTimer.current); clearTimeout(focusTimer.current); }, []);

  const s = () => S.current as St;
  const isAll = () => !!S.current && S.current.g >= 4;
  const D = (): Dat => {
    const st = s();
    const g = st.g;
    if (g === 0) return { cats: ['Grade 12', 'Grade 10', 'Grade 8', 'Grade 6', 'Grade 4'], cnt: [12, 10, 8, 6, 4], u: 'Students' };
    if (g === 1) return { cats: ['Summer', 'Winter', 'Remaining season'], cnt: [90, 120, st.rest ? 150 : null], u: 'People' };
    if (g === 2) return st.own ? { cats: st.own.cats, cnt: st.own.cnt, u: 'Count' } : { cats: [], cnt: [], u: 'Count' };
    const h = ANIMALS[st.animal][1];
    return { cats: ['Sleeps', 'Awake'], cnt: [h, 24 - h], u: 'Hours' };
  };
  const disp = (name: string) => (s().g === 2 ? name : t(name)); // own-survey names are the child's own words
  const canSimp = () => !s().simp && gcdAll(D()) > 1;
  const total = () => sum(s().secs.map((x) => x.theta));
  const prevR = (): number => { const st = s(); return st.secs.length ? st.secs[st.secs.length - 1].to : (st.a0 as number); };
  const ready = () => s().circle && s().a0 !== null;
  const ownReady = () => s().g !== 2 || !!s().own;
  const canNext = () => s().closed;
  const canCheck = () => ready() && ownReady() && !s().closed;
  const canUndo = () => s().secs.length > 0;

  // ---------- host link ----------
  const snapshot = (): any => {
    const st = S.current;
    let base: any;
    if (!st) base = { challengeIndex: 0 };
    else if (st.g >= 4) base = { challengeIndex: st.g, finished: finishedRef.current };
    else {
      const d = D();
      base = { categories: d.cats.slice(), counts: d.cnt.slice(), simplified: st.simp, onePart: st.onePart, angles: st.secs.map((x) => x.theta), drawn: st.secs.map((x) => x.ok), guess: st.inp.ang || '', challengeIndex: st.g, phase: st.closed ? 'done' : 'draw', finished: finishedRef.current };
    }
    return { ...base, lang: langRef.current, canNext: !!st && st.g < 4 && st.closed };
  };
  const push = () => { const sn = snapshot(); pushState(sn); emit({ type: 'state', state: sn }); };
  const render = () => { bump(); push(); };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
  const say = (kind: string, key: string, vars?: Record<string, any>) => { s().fb = { kind, key, vars }; };
  const miss = (key: string) => { Snd.cue('bad'); s().tries++; say('warn', key); };
  const firePulse = (regs: string[]) => { setPulse(regs); clearTimeout(pulseTimer.current); pulseTimer.current = setTimeout(() => setPulse([]), 1500); };

  const resetRound = () => { const st = s(); st.secs = []; st.arm = 0; st.closed = false; st.simp = false; st.onePart = null; st.inp = {}; st.hl = 0; st.cp = null; st.rl = null; delete st.won[st.g]; };
  const enterGoal = (g: number) => {
    const st = s();
    st.g = g; resetRound(); st.rest = false; st.own = null; st.animal = 0; st.tries = 0;
    st.circle = g > 0; st.R = 170; st.cx = BX; st.cy = BY; st.a0 = g === 0 ? null : 0; st.tool = g === 0 ? null : 'protractor';
    say('', g === 0 ? 'f_intro0' : 'f_next');
  };
  const setArm = (v: number) => { const st = s(); const n = Math.max(0, Math.min(359.5, Math.round(v * 2) / 2)); if (n === st.arm) return false; st.arm = n; return true; };

  // ---------- actions ----------
  const useOwn = () => {
    const st = s();
    const rows: { n: string; c: number | null }[] = [];
    for (let i = 0; i < 5; i++) { const n = (st.inp['n' + i] || '').trim(), c = (st.inp['c' + i] || '').trim(); if (n || c) rows.push({ n, c: num(c) }); }
    if (rows.length < 3 || rows.some((r) => !r.n || r.c === null || r.c < 0) || sum(rows.map((r) => r.c as number)) <= 0) { miss('f_ownNo'); return; }
    const seen: Record<string, number> = {};
    let trap = false;
    rows.forEach((r) => { const k = r.n.toLowerCase(); if (/total|^all$|\bsum\b|\+|&|\band\b/.test(k) || seen[k]) trap = true; seen[k] = 1; });
    if (trap) { miss('f_ownTrap'); return; }
    st.own = { cats: rows.map((r) => r.n), cnt: rows.map((r) => r.c as number) };
    Snd.cue('good'); say('good', 'f_ownOk');
  };
  const commit = () => {
    const st = s(), d = D(), n = d.cats.length, i = st.secs.length;
    if (!ownReady()) return;
    if (!ready()) { say('warn', 'f_drawFirst'); render(); return; }
    if (i >= n) { say('warn', 'f_allDrawn'); render(); return; }
    if (d.cnt[i] === null) { say('warn', 'f_findRest'); render(); return; }
    const exp = ((d.cnt[i] as number) / (st.g === 1 ? 360 : sum(d.cnt as number[]))) * 360, th = st.arm;
    if (th <= 0 && exp > 0) { say('warn', 'f_setProt'); render(); return; }
    const ok = Math.abs(th - exp) <= 0.6, from = prevR();
    st.secs.push({ from, theta: th, to: from + th, ok }); st.arm = 0; st.inp.ang = '';
    if (ok) { Snd.cue('place'); say('good', exp === 0 ? 'f_zero' : 'f_fits'); }
    else { Snd.cue('bad'); st.tries++; say('warn', Math.abs(th - (d.cnt[i] as number)) <= 0.6 ? 'f_almostA' : 'f_almostB'); }
    if (st.secs.length === n) {
      const tt = total();
      if (st.secs.every((x) => x.ok) && Math.abs(tt - 360) <= 1.5) {
        const pp = partsOf(d);
        st.closed = true; Snd.cue('win');
        say('good', 'f_closes', { p: fmt(pp), q: fmt(360 / pp) });
        st.won[st.g] = st.secs.map((x) => x.theta);
      } else say('warn', 'f_noClose', { t: fmt(tt) });
    }
    render();
  };
  const undo = () => {
    const st = s();
    if (!canUndo()) return;
    st.secs.pop(); st.closed = false; st.arm = 0; delete st.won[st.g]; Snd.cue('tap'); say('', 'f_undone'); render();
  };
  // a panel action exists only while its control is drawn; the api honours the same condition
  const avail = (a: string) => {
    if (scr.current !== 'app' || !S.current || isAll()) return false;
    const st = s(), d = D();
    switch (a) {
      case 'tool': return st.g === 0;
      case 'rest': return st.g === 1 && !st.rest;
      case 'setang': return ownReady() && ready() && !st.closed && st.secs.length < d.cats.length;
      case 'simp': return known(d);
      case 'parts': return known(d);
      case 'useown': return st.g === 2 && !st.own;
    }
    return false;
  };
  const act = (a: string, arg?: any, arg2?: any) => {
    const st = s(), d = D();
    let v: number | null;
    if (a === 'tool') { st.tool = String(arg); Snd.cue('tap'); }
    else if (a === 'setang') {
      v = num(st.inp.ang);
      if (v === null) say('warn', 'f_typeAng');
      else if (!ready()) say('warn', 'f_drawFirst');
      else { st.tool = 'protractor'; Snd.cue('tap'); say('', 'f_setang', { v: fmt(v) }); }
    } else if (a === 'rest') {
      v = num(st.inp.rest);
      if (same(v, 150)) { st.rest = true; Snd.cue('good'); say('good', 'f_restYes'); }
      else miss('f_restNo');
    } else if (a === 'simp') { if (!canSimp()) return; st.simp = true; Snd.cue('snap'); }
    else if (a === 'parts') {
      if (!known(d)) say('warn', 'f_findRest');
      else {
        const p = num(st.inp.pp), o = num(st.inp.po), SS = sum(d.cnt as number[]);
        if (p !== null && o !== null && (same(p, SS) || same(p, partsOf(d))) && Math.abs(o - 360 / p) <= 0.011) { st.onePart = o; Snd.cue('good'); say('good', 'f_part', { v: fmt(o) }); }
        else { st.onePart = null; miss('f_partNo'); }
      }
    } else if (a === 'useown') useOwn();
    render();
  };
  const apiAct = (a: string, arg?: any, arg2?: any) => {
    if (!avail(a)) return false;
    const st = s();
    if (a === 'tool' && ['compass', 'ruler', 'protractor'].indexOf(String(arg)) < 0) return false;
    if (a === 'setang' && arg !== undefined) st.inp.ang = String(arg);
    if (a === 'rest' && arg !== undefined) st.inp.rest = String(arg);
    if (a === 'parts') { if (arg !== undefined) st.inp.pp = String(arg); if (arg2 !== undefined) st.inp.po = String(arg2); }
    if (a === 'useown' && Array.isArray(arg)) { st.inp = { ...st.inp }; for (let i = 0; i < 5; i++) { const r: any = arg[i]; st.inp['n' + i] = r ? String(r[0]) : ''; st.inp['c' + i] = r ? String(r[1]) : ''; } }
    act(a, arg, arg2);
    return true;
  };

  // ---------- flow ----------
  const start = () => {
    if (scr.current !== 'app') {
      Snd.cue('start'); S.current = fresh(); finishedRef.current = false; scr.current = 'app'; enterGoal(0); ev('started'); render();
    }
    return true;
  };
  const next = () => {
    if (scr.current !== 'app' || isAll() || !canNext()) return false;
    const st = s();
    st.fb = null; st.tries = 0;
    st.g++; if (st.g < 4) enterGoal(st.g);
    Snd.cue(isAll() ? 'whoosh' : 'stage'); render();
    return true;
  };
  const reset = () => {
    setCard(false); setPulse([]); clearTimeout(pulseTimer.current); Snd.cue('reset');
    S.current = fresh(); finishedRef.current = false; scr.current = 'start'; render();
    return true;
  };
  const openCeleb = () => {
    if (scr.current !== 'app' || !isAll() || finishedRef.current) return false;
    setCard(true); Snd.cue('finish'); bump();
    clearTimeout(focusTimer.current); focusTimer.current = setTimeout(() => { if (celebBtn.current) celebBtn.current.focus(); }, 50);
    return true;
  };
  const finish = () => {
    if (scr.current !== 'app' || !isAll() || finishedRef.current) return false;
    finishedRef.current = true; Snd.cue('good'); setCard(false);
    ev('finished', {
      doneId: DONE_ID, evaluated: false, outcome: 'completed', stages: 4,
      interactions: { tries: s().tries, hintsUsed: s().hints },
      learned: [
        'Each slice of a pie chart is its count\'s share of 360°: angle = (count ÷ total) × 360°.',
        'One part = 360° ÷ the total number of equal parts, and the angles always add to exactly 360°.',
      ],
    });
    render();
    return true;
  };
  const hint = () => {
    if (scr.current !== 'app' || !S.current || isAll() || canNext()) return false;
    const st = s();
    Snd.cue('hint'); st.hints++;
    let key: string;
    if (st.g === 2 && !st.own) key = 'hOwn';
    else {
      const l = Math.min(st.hl++, 2);
      if (l === 0) key = 'h0';
      else if (l === 1) { firePulse(['data_table', 'simplify_button']); key = 'h1'; }
      else key = 'h2';
    }
    say('hint', key); render();
    return true;
  };
  const check = () => {
    if (scr.current !== 'app' || !S.current || isAll() || !canCheck()) return false;
    commit();
    return true;
  };
  const undoApi = () => {
    if (scr.current !== 'app' || !S.current || isAll() || !canUndo()) return false;
    undo();
    return true;
  };
  const setLang = (l: any) => { const n = normLang(l); langRef.current = n; setLangState(n); return true; };

  // ---------- the board: compass, ruler and protractor ----------
  const ang = (p: number[]) => { const st = s(); return ((Math.atan2(st.cy - p[1], p[0] - st.cx) * 180) / Math.PI + 360) % 360; };
  const armTo = (p: number[]) => {
    const pv = ((prevR() % 360) + 360) % 360;
    if (setArm((ang(p) - pv + 360) % 360)) { s().fb = null; Snd.cue('tap'); render(); }
  };
  const boardDown = (p: number[]) => {
    const st = s();
    if (st.closed || !ownReady()) return false;
    const tl = st.tool;
    if (!tl) { say('warn', 'f_pickTool'); render(); return false; }
    if (tl === 'compass') {
      if (st.circle) { say('warn', 'f_circleDone'); render(); return false; }
      st.cx = Math.max(BX - 14, Math.min(BX + 14, p[0])); st.cy = Math.max(BY - 14, Math.min(BY + 14, p[1])); st.cp = { r: 0 }; dragRef.current = 'c'; render(); return true;
    }
    if (tl === 'ruler') {
      if (!st.circle) { say('warn', 'f_drawCircle'); render(); return false; }
      if (st.a0 !== null) { say('warn', 'f_radiusDone'); render(); return false; }
      dragRef.current = 'r'; st.rl = Math.round(ang(p)); render(); return true;
    }
    if (!ready()) { say('warn', 'f_drawFirst'); render(); return false; }
    dragRef.current = 'p'; armTo(p); return true;
  };
  const boardMove = (p: number[]) => {
    const st = s(), dr = dragRef.current;
    if (dr === 'c') { (st.cp as { r: number }).r = Math.hypot(p[0] - st.cx, p[1] - st.cy); render(); }
    else if (dr === 'r') { st.rl = Math.round(ang(p)); render(); }
    else if (dr === 'p') armTo(p);
  };
  const boardUp = (cancel: boolean) => {
    const st = s(), dr = dragRef.current;
    if (dr === 'c') {
      if (!cancel) { const r = (st.cp as { r: number }).r; st.R = r < 90 ? 150 : Math.min(170, Math.max(150, r)); st.circle = true; st.tool = 'ruler'; Snd.cue('place'); say('good', 'f_circleOk'); }
      st.cp = null;
    } else if (dr === 'r') {
      if (!cancel) { st.a0 = st.rl; st.tool = 'protractor'; Snd.cue('place'); say('good', 'f_radiusOk'); }
      st.rl = null;
    }
    if (dr) render();
    dragRef.current = null;
  };
  const boardKey = (e: React.KeyboardEvent) => {
    const st = s();
    if (st.closed || !ready() || st.tool !== 'protractor' || !ownReady()) return false;
    const k = e.key, step = e.shiftKey ? 0.5 : 1;
    if (k === 'ArrowRight' || k === 'ArrowUp') setArm(st.arm + step);
    else if (k === 'ArrowLeft' || k === 'ArrowDown') setArm(st.arm - step);
    else if (k === 'Enter') { commit(); return true; }
    else if (k === 'Escape') { st.arm = 0; say('', 'f_cancel'); render(); return true; }
    else return false;
    st.fb = null; Snd.cue('tap'); render(); return true;
  };
  const pt = (e: React.PointerEvent<SVGSVGElement>) => {
    const b = e.currentTarget;
    const p = b.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const m = b.getScreenCTM(); if (!m) return [0, 0];
    const q = p.matrixTransform(m.inverse()); return [q.x, q.y];
  };
  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (scr.current !== 'app' || isAll()) return;
    if (boardDown(pt(e))) { draggingRef.current = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} e.preventDefault(); }
  };
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => { if (draggingRef.current) boardMove(pt(e)); };
  const endDrag = (cancel: boolean) => { if (!draggingRef.current) return; draggingRef.current = false; boardUp(cancel); push(); };
  const onKey = (e: React.KeyboardEvent<SVGSVGElement>) => { if (scr.current === 'app' && !isAll() && S.current && boardKey(e)) { e.preventDefault(); push(); } };

  // ---------- api (the standard command listener) ----------
  const api: Record<string, any> = {
    start, next, hint, check, undo: undoApi, reset, finish, celebrate: openCeleb, setLang,
    tool: (n: string) => apiAct('tool', n),
    setang: (v?: any) => apiAct('setang', v),
    rest: (v?: any) => apiAct('rest', v),
    simp: () => apiAct('simp'),
    parts: (p?: any, o?: any) => apiAct('parts', p, o),
    useown: (rows?: any) => apiAct('useown', rows),
    setProp: (name: string, value: any) => { if (name === 'muted') setSound(!value); if (name === 'lang') setLang(value); return true; },
    setParam: (name: string, value: any) => { if (name === 'muted') setSound(!value); if (name === 'lang') setLang(value); return true; },
    getState: () => { const sn = snapshot(); emit({ type: 'state', state: sn }); return sn; },
  };
  const apiRef = useRef(api); apiRef.current = api;
  const snapRef = useRef(snapshot); snapRef.current = snapshot;
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const m: any = e.data;
      if (!m || m.type !== 'command') return;
      const fn = apiRef.current[m.method || m.command];
      let result: any;
      try { if (typeof fn === 'function') result = fn.apply(null, m.args || []); } catch (err: any) { result = { error: String(err && err.message) }; }
      emit({ type: 'response', id: m.id, result });
    };
    window.addEventListener('message', onMsg);
    emit({ type: 'ready', toolId: TOOL_ID });
    const sn = snapRef.current(); pushState(sn); emit({ type: 'state', state: sn });
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => { const sn = snapRef.current(); pushState(sn); emit({ type: 'state', state: sn }); }, [lang]);

  // Enter in an input presses its action button; Escape closes the finish card without finishing
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      const el: any = e.target;
      const en = e.key === 'Enter' && el && el.getAttribute && el.getAttribute('data-enter');
      if (en) { e.preventDefault(); const b: any = rootRef.current && rootRef.current.querySelector('[data-action="' + en + '"]'); if (b) b.click(); }
      if (e.key === 'Escape') setCard(false);
    };
    document.addEventListener('keydown', onKeyDown);
    return () => document.removeEventListener('keydown', onKeyDown);
  }, []);

  // the board's own scale (the HTML read it from the SVG's rect on every render): text there never drops under 13 CSS px
  useEffect(() => {
    const b = boardRef.current; if (!b) return;
    const r = b.getBoundingClientRect(); const k = Math.min(r.width / 1000, r.height / 520) || 1;
    setK((p) => (Math.abs(p - k) < 0.002 ? p : k));
  });

  // ---------- derived view state ----------
  const screen = scr.current;
  const st0 = S.current;
  const all = !!st0 && st0.g >= 4;
  const finished = finishedRef.current;
  const can = !!st0 && !all && st0.closed;
  const sndOn = soundRef.current;
  const fitSig = st0 ? [screen, st0.g, all, finished, lang, st0.fb ? st0.fb.key + JSON.stringify(st0.fb.vars || '') : '', st0.own ? st0.own.cats.join('|') : '', st0.rest, st0.simp, st0.onePart, st0.closed, st0.secs.length, st0.animal, st0.tool, st0.circle, st0.a0 !== null].join('~') : screen;
  const panelRef = useFitZoom(fitSig, F.roomy, Math.round(W) + 'x' + Math.round(H));

  const setInp = (k: string, v: string) => { s().inp[k] = v; bump(); push(); };
  const inputEl = (k: string, label: string, en: string, style?: any, ph?: string) => (
    <input type="text" inputMode="decimal" autoComplete="off" data-k={k} data-enter={en} aria-label={label} value={s().inp[k] || ''} placeholder={ph} style={style} onChange={(e) => setInp(k, e.target.value)} />
  );
  const entry = (k: string, label: string, unit: string | null, btn: string | null, action: string) => (
    <div className="entry">
      {inputEl(k, label, action)}
      {unit ? <span className="unit">{unit}</span> : null}
      {btn ? <button className="btn accent" type="button" data-action={action} onClick={() => act(action)}>{btn}</button> : null}
    </div>
  );

  const panelBody = () => {
    const st = s(), d = D(), g = st.g;
    const out: any[] = [<h2 key="h2">{t('ch' + g)}</h2>];
    if (g === 2 && !st.own) {
      out.push(<p className="prompt" key="p">{t('ownPrompt')}</p>);
      for (let i = 0; i < 5; i++) {
        out.push(
          <div className="orow" key={'o' + i}>
            <input type="text" maxLength={12} autoComplete="off" data-k={'n' + i} data-enter="useown" aria-label={t('catAria', { n: i + 1 })} placeholder={t('Name')} value={st.inp['n' + i] || ''} onChange={(e) => setInp('n' + i, e.target.value)} />
            {inputEl('c' + i, t('cntAria', { n: i + 1 }), 'useown', undefined, t('Count'))}
          </div>,
        );
      }
      out.push(<button key="use" className="btn accent" type="button" data-action="useown" onClick={() => act('useown')}>{t('useown')}</button>);
      return out;
    }
    if (g === 1) out.push(<p className="note" key="note">{t('note360')}</p>);
    if (g === 3) {
      out.push(
        <div className="entry" key="anim">
          <span className="unit">{t('animal')}</span>
          <select id="animSel" aria-label={t('animal')} value={st.animal} onChange={(e) => {
            const s2 = s(); s2.animal = +e.target.value; resetRound(); say('', 'f_animal', { an: ANIMALS[s2.animal][0], h: fmt(ANIMALS[s2.animal][1]) }); render();
          }}>
            {ANIMALS.map((a, j) => <option key={j} value={j}>{t('optSleeps', { name: t(a[0]), h: fmt(a[1]) })}</option>)}
          </select>
        </div>,
      );
    }
    if (g === 0) {
      out.push(
        <div className="brow" key="brow">
          <div className="seg">
            {[['compass', 'Compass'], ['ruler', 'Ruler'], ['protractor', 'Protractor']].map((x) => (
              <button key={x[0]} type="button" data-action="tool" data-t={x[0]} aria-pressed={st.tool === x[0] ? 'true' : 'false'} onClick={() => act('tool', x[0])}>{t(x[1])}</button>
            ))}
          </div>
        </div>,
      );
    }
    if (g === 1 && !st.rest) { out.push(<p className="prompt" key="rp">{t('restPrompt')}</p>); out.push(React.cloneElement(entry('rest', t('restAria'), t('peopleU'), t('Check'), 'rest'), { key: 'rest' })); }
    if (ready() && !st.closed && st.secs.length < d.cats.length) {
      const cat = disp(d.cats[st.secs.length]);
      const parts = t('angleFor', { cat: '\u0000' }).split('\u0000');
      out.push(<p className="prompt" key="ap">{parts[0]}<b>{cat}</b>{parts[1]}</p>);
      out.push(React.cloneElement(entry('ang', t('angAria', { cat }), '°', t('Set'), 'setang'), { key: 'ang' }));
    }
    if (known(d)) {
      const gg = gcdAll(d);
      out.push(
        <div className="entry" key="simp">
          <button className="btn" type="button" data-action="simp" data-region="simplify_button" aria-disabled={canSimp() ? 'false' : 'true'} onClick={() => { if (canSimp()) act('simp'); }}>{t('Simplify')}</button>
          {st.simp ? <span className="read">{(d.cnt as number[]).map((x) => fmt(x / gg)).join(' : ')}</span> : null}
        </div>,
      );
      out.push(
        <div className="entry" key="parts">
          <span className="colon">360 ÷</span>
          {inputEl('pp', t('partsAria'), 'parts', { width: '4em', minWidth: '3em' })}
          <span className="colon">=</span>
          {inputEl('po', t('oneAria'), 'parts', { width: '4em', minWidth: '3em' })}
          <span className="unit">°</span>
          <button className="btn accent" type="button" data-action="parts" onClick={() => act('parts')}>{t('OK')}</button>
        </div>,
      );
      if (st.onePart !== null) out.push(<div className="read" key="one">{t('onePartPre')}<b>{fmt(st.onePart)}°</b></div>);
    }
    return out;
  };
  const fbView = (f: Fb | null) => {
    if (!f) return null;
    const vars = f.vars && f.vars.an ? { ...f.vars, an: t(f.vars.an) } : f.vars;
    const txt = f.key === 'f_part' ? t(f.key, vars) : t(f.key, vars);
    if (f.kind === 'hint') return <div className="hint"><b>{t('hintLbl')}</b> {txt}</div>;
    return <div className={'fb ' + f.kind}>{txt}</div>;
  };

  const scene = (): any => {
    const st = s();
    const done = st.g >= 4;
    const CX = st.cx, CY = st.cy, R = st.circle ? st.R : 170;
    const d: Dat = done ? { cats: [], cnt: [], u: '' } : D();
    const sz = (n: number) => Math.max(n, 13 / K).toFixed(1);
    let kk = 0;
    const T = (x: number, y: number, size: number, txt: string, o: { w?: number; f?: string; a?: string; extra?: any } = {}) => (
      <text key={'t' + kk++} x={(+x).toFixed(1)} y={(+y).toFixed(1)} fontSize={sz(size)} fontWeight={o.w || 600} fill={o.f || 'var(--ink)'} textAnchor={(o.a || 'middle') as any} dominantBaseline="central" {...(o.extra || {})}>{txt}</text>
    );
    const P = (r: number, dg: number) => { const a = (dg * Math.PI) / 180; return [CX + r * Math.cos(a), CY - r * Math.sin(a)]; };
    const wedge = (a0: number, a1: number, r: number, fill: string, o: any = {}) => {
      if (a1 - a0 < 0.01) return null;
      if (a1 - a0 >= 359.99) return <circle key={'w' + kk++} cx={CX} cy={CY} r={r} fill={fill} {...o} />;
      const p = P(r, a0), q = P(r, a1);
      return <path key={'w' + kk++} d={'M' + CX + ' ' + CY + 'L' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 0 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1) + 'Z'} fill={fill} {...o} />;
    };
    const arc = (a0: number, a1: number, r: number, stroke: string, w: number) => {
      if (a1 - a0 < 0.01) return null;
      if (a1 - a0 >= 359.99) return <circle key={'a' + kk++} cx={CX} cy={CY} r={r} fill="none" stroke={stroke} strokeWidth={w} />;
      const p = P(r, a0), q = P(r, a1);
      return <path key={'a' + kk++} d={'M' + p[0].toFixed(1) + ' ' + p[1].toFixed(1) + 'A' + r + ' ' + r + ' 0 ' + (a1 - a0 > 180 ? 1 : 0) + ' 0 ' + q[0].toFixed(1) + ' ' + q[1].toFixed(1)} fill="none" stroke={stroke} strokeWidth={w} />;
    };
    const slabel = (a0: number, a1: number, txt: string) => {
      const m = P(R * 0.64, (a0 + a1) / 2);
      return a1 - a0 < 14 ? null : T(m[0], m[1], a1 - a0 < 30 ? 16 : 20, txt, { w: 800, f: '#fff', extra: { paintOrder: 'stroke', stroke: 'rgba(0,0,0,.35)', strokeWidth: 3 } });
    };
    const secs = st.secs;
    const sl: any[] = [];
    secs.forEach((sc, k) => {
      if (sc.ok) { sl.push(wedge(sc.from, sc.to, R, COL[k], { stroke: 'var(--surface)', strokeWidth: 3 })); sl.push(slabel(sc.from, sc.to, fmt(sc.theta) + '°')); }
      else sl.push(wedge(sc.from, sc.to, R, 'var(--bad)', { fillOpacity: 0.28, stroke: 'var(--bad)', strokeWidth: 3, strokeDasharray: '7 5' }));
    });
    const showProt = ready() && !st.closed && st.tool === 'protractor' && ownReady();
    if (showProt && st.arm > 0) { const k0 = secs.length, p0 = prevR(); sl.push(wedge(p0, p0 + st.arm, R, COL[k0 % 5], { opacity: 0.4 })); sl.push(slabel(p0, p0 + st.arm, fmt(st.arm) + '°')); }
    if (!done && st.circle && st.a0 !== null) { const e0 = P(R + 6, st.a0); sl.push(<line key="a0" x1={CX} y1={CY} x2={e0[0].toFixed(1)} y2={e0[1].toFixed(1)} stroke="var(--ink)" strokeWidth="3" />); }
    if (st.cp) sl.push(<circle key="cp" cx={CX} cy={CY} r={Math.max(2, st.cp.r).toFixed(1)} fill="none" stroke="var(--accent)" strokeWidth="4" strokeDasharray="9 6" />);
    if (st.rl !== null) { const rp = P(R + 6, st.rl); sl.push(<line key="rl" x1={CX} y1={CY} x2={rp[0].toFixed(1)} y2={rp[1].toFixed(1)} stroke="var(--accent)" strokeWidth="5" />); }

    const tot = total(), red = tot > 360.6, closed = st.closed;
    const out: any[] = [];
    out.push(<rect key="sea" width="1000" height="520" fill="var(--sea)" />);
    for (let i = 1; i < 10; i++) out.push(<line key={'vx' + i} x1={i * 100} y1="0" x2={i * 100} y2="520" stroke="var(--grid)" strokeWidth="2" />);
    for (let i = 1; i < 6; i++) out.push(<line key={'hy' + i} x1="0" y1={i * 90} x2="1000" y2={i * 90} stroke="var(--grid)" strokeWidth="2" />);
    out.push(<circle key="slab" cx={CX} cy={CY} r={RM + 16} fill="var(--slab)" stroke="var(--slabS)" strokeWidth="3" />);
    if (st.circle && !done) out.push(<circle key="glass" cx={CX} cy={CY} r={R} fill="var(--glass)" stroke="var(--grid)" strokeWidth="3" />);
    out.push(<circle key="ring" cx={CX} cy={CY} r={RM} fill="none" stroke="var(--grid)" strokeWidth="12" />);
    out.push(<g key="slice" data-region="slice">{sl}</g>);
    out.push(
      <g key="angtot" data-region="angle_total">
        {arc(0, Math.min(360, tot), RM, red ? 'var(--bad)' : closed ? 'var(--good)' : 'var(--rod)', 12)}
        {closed ? <circle cx={CX} cy={CY} r={RM} fill="none" stroke="var(--good)" strokeWidth="22" opacity=".22" /> : null}
        {T(CX, CY + RM + 38, 18, t('boardTotal', { t: fmt(tot) }), { w: 800, f: red ? 'var(--bad)' : closed ? 'var(--good)' : 'var(--ink)' })}
      </g>,
    );
    if (showProt) {
      const s1 = prevR(), pr: any[] = [];
      for (let dd = 0; dd < 360; dd += 5) {
        const big = dd % 30 === 0, L = big ? 16 : dd % 10 === 0 ? 11 : 7, pa = P(R, s1 + dd), pb = P(R - L, s1 + dd);
        pr.push(<line key={'tk' + dd} x1={pa[0].toFixed(1)} y1={pa[1].toFixed(1)} x2={pb[0].toFixed(1)} y2={pb[1].toFixed(1)} stroke="var(--ink)" strokeWidth={big ? 2.5 : 1.5} opacity=".55" />);
        if (big && dd) { const pl = P(R - 30, s1 + dd); pr.push(T(pl[0], pl[1], 12, dd + '°', { f: 'var(--muted)' })); }
      }
      const eh = P(R, s1 + st.arm), ek = P(R + 2, s1 + st.arm);
      pr.push(<line key="arm" x1={CX} y1={CY} x2={eh[0].toFixed(1)} y2={eh[1].toFixed(1)} stroke="var(--accent)" strokeWidth="4" />);
      pr.push(<circle key="hd" cx={ek[0].toFixed(1)} cy={ek[1].toFixed(1)} r="20" fill="var(--surface)" stroke="var(--accent)" strokeWidth="4" style={{ cursor: 'grab' }} />);
      pr.push(<circle key="hd2" cx={ek[0].toFixed(1)} cy={ek[1].toFixed(1)} r="6" fill="var(--accent)" />);
      out.push(<g key="prot" data-region="protractor" opacity=".9">{pr}</g>);
    }
    if (st.circle || st.cp) out.push(<circle key="ctr" cx={CX} cy={CY} r="5" fill="var(--ink)" />);
    if (!done) {
      const n = d.cats.length, rh = rowH(n), fs = Math.min(22, rh * 0.42), ca = TX0 + 24, cb = 790, cc = 915;
      let y = TTOP + 6 + rh / 2;
      const tb: any[] = [];
      tb.push(<rect key="tbr" x={TX0} y={TTOP} width={TX1 - TX0} height={rh * (n + 2) + 12} rx="18" fill="var(--surface)" stroke="var(--slabS)" strokeWidth="3" />);
      tb.push(T(ca, y, fs * 0.85, t('Item'), { a: 'start', f: 'var(--muted)' }), T(cb, y, fs * 0.85, t(d.u), { f: 'var(--muted)' }), T(cc, y, fs * 0.85, t('Angle'), { f: 'var(--muted)' }));
      for (let i = 0; i < n; i++) {
        y += rh;
        const on = !st.closed && i === secs.length && ownReady(), nm = disp(d.cats[i]), nf = Math.min(fs, Math.max(13, 170 / (nm.length * 0.56)));
        if (on) tb.push(<rect key={'on' + i} x={TX0 + 8} y={y - rh / 2 + 2} width={TX1 - TX0 - 16} height={rh - 4} rx="10" fill="var(--slab)" stroke="var(--accent)" strokeWidth="2.5" />);
        tb.push(<rect key={'sw' + i} x={ca - 4} y={y - 9} width="18" height="18" rx="5" fill={COL[i % 5]} />, T(ca + 24, y, nf, nm, { a: 'start' }));
        tb.push(T(cb, y, fs, d.cnt[i] === null ? '?' : fmt(d.cnt[i]), { w: 800 }));
      }
      const ac: any[] = [];
      let yy = TTOP + 6 + rh / 2;
      for (let i = 0; i < n; i++) {
        yy += rh;
        const sc = secs[i];
        ac.push(T(cc, yy, fs, sc ? fmt(sc.theta) + '°' : '?', { w: 800, f: sc ? (sc.ok ? COL[i % 5] : 'var(--bad)') : 'var(--muted)' }));
        if (sc) ac.push(T(cc + 46, yy, fs, sc.ok ? '✓' : '✗', { w: 800, f: sc.ok ? 'var(--good)' : 'var(--bad)' }));
      }
      tb.push(<g key="angcol" data-region="angle_column">{ac}</g>);
      y += rh;
      tb.push(<line key="sep" x1={TX0 + 16} y1={y - rh / 2} x2={TX1 - 16} y2={y - rh / 2} stroke="var(--line)" strokeWidth="2" />);
      tb.push(T(ca + 24, y, fs, t('Total'), { a: 'start', w: 800 }), T(cb, y, fs, known(d) ? fmt(sum(d.cnt as number[])) : '?', { w: 800 }), T(cc, y, fs, secs.length ? fmt(tot) + '°' : '?', { w: 800, f: closed ? 'var(--good)' : red ? 'var(--bad)' : 'var(--ink)' }));
      out.push(<g key="table" data-region="data_table">{tb}</g>);
    }
    return out;
  };

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', W <= 1000 && 'narrow', W <= 300 && 'tiny'].filter(Boolean).join(' ');
  const primDis = all ? finished : !can;
  const nudge = all ? !finished : can;
  const recap = () => {
    const w = (st0 as St).won;
    return Object.keys(w).sort((a, b) => +a - +b).map((k) => <li key={k}><b>✓</b>{t(STEP_KEYS[+k]) + ': ' + w[+k].map((x) => fmt(x) + '°').join(', ')}</li>);
  };

  return (
    <div
      ref={rootRef}
      className={cls}
      style={{
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch', position: 'relative', fontFamily: FONT, lineHeight: 'normal',
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px', ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{CSS + TOOL_CSS}</style>
      {pulse.length > 0 ? <style>{pulse.map((r) => '[data-region="' + r + '"]').join(',') + '{animation:hlp .5s ease-in-out 3}'}</style> : null}
      <div className={'app' + (screen === 'start' ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {screen === 'app' && st0
                ? STEP_KEYS.map((n, i) => {
                    const dn = all || i < st0.g;
                    return <li key={n} className={i === st0.g && !all ? 'cur' : dn ? 'done' : ''}><b>{dn ? '✓' : i + 1}</b><span>{t(n)}</span></li>;
                  })
                : null}
            </ol>
            <button className="ibtn" id="sndBtn" type="button" aria-label={t(sndOn ? 'soundOn' : 'soundOff')} aria-pressed={sndOn} title={t(sndOn ? 'soundOn' : 'soundOff')} onClick={() => { const nv = !soundRef.current; setSound(nv); if (nv && !mutedRef.current) Snd.cue('click'); }}>{sndOn ? SPK_ON : SPK_OFF}</button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('start')} hidden={screen !== 'start'}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art">
              <svg id="sart" viewBox="0 0 360 340" role="img" aria-label={t('sartAria')}>
                <rect width="360" height="340" rx="16" fill="#DCEAF7" />
                <circle cx="180" cy="170" r="152" fill="#FFF3EA" stroke="#FFD9BF" strokeWidth="3" />
                <circle cx="180" cy="170" r="135" fill="none" stroke="#C3D6EA" strokeWidth="10" />
                <circle cx="180" cy="170" r="135" fill="none" stroke="#4A4DC9" strokeWidth="10" strokeDasharray="640 1000" transform="rotate(-90 180 170)" />
                {[108, 90, 72, 54, 36].map((x, k, arr) => {
                  const c = arr.slice(0, k).reduce((a, b) => a + b, 0);
                  const a0 = (c * Math.PI) / 180, a1 = ((c + x) * Math.PI) / 180;
                  return <path key={k} d={'M180 170L' + (180 + 118 * Math.cos(a0)).toFixed(1) + ' ' + (170 - 118 * Math.sin(a0)).toFixed(1) + 'A118 118 0 0 0 ' + (180 + 118 * Math.cos(a1)).toFixed(1) + ' ' + (170 - 118 * Math.sin(a1)).toFixed(1) + 'Z'} fill={COL[k]} stroke="#fff" strokeWidth="3" />;
                })}
              </svg>
            </div>
            <p className="s-tag">{t('sTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={start}>{t('start')}</button>
          </div>
        </section>

        <main id="main" hidden={screen !== 'app'}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef}>
            <div className="pin">
              {screen === 'app' && st0
                ? all
                  ? <>
                      <h2>{t('allH')}</h2>
                      <p className="prompt">{t('allP')}</p>
                      {finished ? <div className="fb good">{t('f_finished')}</div> : null}
                    </>
                  : <>
                      <div className="kick">{t('kick', { n: st0.g + 1, name: t(STEP_KEYS[st0.g]) })}</div>
                      {panelBody()}
                      {fbView(st0.fb)}
                    </>
                : null}
            </div>
          </aside>
          <div className="stage">
            <svg id="board" ref={boardRef} tabIndex={0} viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t('boardAria')} onPointerDown={onDown} onPointerMove={onMove} onPointerUp={() => endDrag(false)} onPointerCancel={() => endDrag(true)} onKeyDown={onKey}>
              <g id="scene">{screen === 'app' && st0 ? scene() : null}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={screen !== 'app'}>
          <button className={'btn primary' + (nudge ? ' nudge' : '')} data-action="primary" id="primaryBtn" type="button" aria-disabled={primDis ? 'true' : 'false'} onClick={() => { if (primDis) return; if (isAll()) openCeleb(); else next(); }}><span className="tx" id="primaryTx">{all ? t(finished ? 'finishedTx' : 'Finish') : t('Next')}</span></button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" aria-label={t('Hint')} aria-disabled={all || can ? 'true' : 'false'} onClick={() => { if (all || can) return; hint(); }}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg><span className="tx">{t('Hint')}</span></button>
          <button className="btn check" data-action="check" id="checkBtn" type="button" aria-label={t('Check')} aria-disabled={!all && st0 && canCheck() ? 'false' : 'true'} onClick={() => { if (!all && st0 && canCheck()) check(); }}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3 3 7-7" /></svg><span className="tx">{t('Check')}</span></button>
          <button className="btn" data-action="undo" id="undoBtn" type="button" aria-label={t('Undo')} aria-disabled={!all && st0 && canUndo() ? 'false' : 'true'} onClick={() => { if (!all && st0 && canUndo()) undo(); }}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 3 2 6l3 3" /><path d="M2 6h7a4.5 4.5 0 0 1 0 9H6" /></svg><span className="tx">{t('Undo')}</span></button>
          <button className="btn" data-action="reset" type="button" aria-label={t('Reset')} onClick={reset}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg><span className="tx">{t('Reset')}</span></button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!card} role="dialog" aria-modal="true" aria-labelledby="cTitle" style={{ position: 'absolute', willChange: 'transform' }}>
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">
            {Array.from({ length: 26 }, (_, i) => <i key={i} style={{ left: (i * 37) % 100 + '%', background: CONFETTI[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />)}
          </div>
          <div className="band">
            <div className="badge2"><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg></div>
            <div><h2 id="cTitle">{t('cTitle')}</h2><p>{t('cSub')}</p></div>
          </div>
          <p className="msg">{t('cMsg')}</p>
          <ul className="recap" id="cRecap">{card && all ? recap() : null}</ul>
          <p className="tag">{t('cTag')}</p>
          <button className="btn primary" id="celebFinish" type="button" ref={celebBtn} onClick={finish}>{t('Finish')}</button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
