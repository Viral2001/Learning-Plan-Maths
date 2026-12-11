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
// <TOOL: Direct or Inverse Sorter - drag each table card into the Direct / Inverse / Neither bin, then fill in a two-blank table>

const TOOL_ID = 'M3.S12.T12.C64.2D1'; // e.g. M1.S2.T2.C5.2D1 — must equal the folder name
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

// ===== the tool =====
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
/* UNMAPPED @media (max-width:1000px) */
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
/* UNMAPPED @media (max-width:300px) */
:where(.tp){--sea:#DCEAF7;--grid:#C3D6EA;--slab:#FFF3EA;--slabS:#FFD9BF}
:where(.tp) #board text{font-family:"Segoe UI",system-ui,Roboto,"Noto Sans",Arial,sans-serif}
:where(.tp) #board [data-action]{cursor:pointer}
:where(.tp) #board .grab{cursor:grab}
@keyframes drop{from{transform:translateY(-14px) scale(.9);opacity:.4}to{transform:none;opacity:1}}
:where(.tp) .pc{transform-box:fill-box;transform-origin:center}
:where(.tp) .pc.drop{animation:drop .45s cubic-bezier(.3,1.4,.5,1) both}
@media (prefers-reduced-motion:reduce){:where(.tp) .pc.drop{animation:none}}
:where(.tp) #board:focus:not(:focus-visible){outline:none}
:where(.tp) #scene *{vector-effect:none}
:where(.tp) #board text{font-family:"Segoe UI",system-ui,Roboto,"Noto Sans","Noto Sans Devanagari","Noto Sans Gujarati",Arial,sans-serif}
:where(.tp.w1000) .steps li:not(.cur) span{display:none}
:where(.tp.w1000) .steps li:not(.cur){padding:2px}
:where(.tp.w300) footer{flex-wrap:wrap}
`;


// ---------- content: the book's tables + everyday cards (text is a TX key; numbers are canonical) ----------
const STEPS = ['Table A', 'Near miss', 'Table C', 'Everyday', 'Fill in'];
const BIN: Record<string, { n: string; c: string; s: string; cap: string; sh: string }> = {
  direct: { n: 'Direct', c: '#1C9C95', s: '#E0F3F1', cap: 'y ÷ x stays the same', sh: 'y ÷ x same' },
  inverse: { n: 'Inverse', c: '#2F7BD6', s: '#E2EEFB', cap: 'x × y stays the same', sh: 'x × y same' },
  neither: { n: 'Neither', c: '#6E7387', s: '#EEEFF4', cap: 'Neither stays the same', sh: 'Both change' },
};
const BINS = ['direct', 'inverse', 'neither'];
const BINX = [20, 345, 670];
const BINW = 310;
const CX0 = 262;
const CX1 = 800;
type CardT = { name: string; xn: string; yn: string; xw: string; yw: string; xs: number[]; ys: number[]; kind: string; story: string; broke?: string; yes?: string };
const CARDS: CardT[] = [
  { name: 'Table A', xn: 'x', yn: 'y', xw: 'x', yw: 'y', xs: [40, 80, 25, 16], ys: [20, 10, 32, 50], kind: 'inverse', story: 's0' },
  { name: 'Table B', xn: 'x', yn: 'y', xw: 'x', yw: 'y', xs: [40, 80, 25, 16], ys: [20, 10, 12.5, 8], kind: 'neither', story: 's1', broke: 'brokeB', yes: 'yesB' },
  { name: 'Table C', xn: 'x', yn: 'y', xw: 'x', yw: 'y', xs: [30, 90, 150, 10], ys: [15, 5, 3, 45], kind: 'inverse', story: 's2' },
  { name: 'Taps & tank', xn: 'Taps', yn: 'Hours', xw: 'taps', yw: 'hours', xs: [1, 2, 3], ys: [12, 6, 4], kind: 'inverse', story: 's3' },
  { name: 'Painters & days', xn: 'Painters', yn: 'Days', xw: 'painters', yw: 'days', xs: [2, 4, 8], ys: [12, 6, 3], kind: 'inverse', story: 's4' },
  { name: 'Petrol & distance', xn: 'Petrol (L)', yn: 'Distance (km)', xw: 'litres', yw: 'km', xs: [2, 5, 8], ys: [30, 75, 120], kind: 'direct', story: 's5' },
  { name: 'Speed & time', xn: 'Speed (km/h)', yn: 'Time (h)', xw: 'speed', yw: 'hours', xs: [30, 60, 90], ys: [6, 3, 2], kind: 'inverse', story: 's6' },
  { name: 'Cloth & price', xn: 'Cloth (m)', yn: 'Price (₹)', xw: 'metres', yw: 'rupees', xs: [2, 3, 5], ys: [240, 360, 600], kind: 'direct', story: 's7' },
  { name: 'Pages & time', xn: 'Pages', yn: 'Minutes', xw: 'pages', yw: 'minutes', xs: [10, 20, 30], ys: [15, 30, 45], kind: 'direct', story: 's8' },
  { name: 'Age & height', xn: 'Age (years)', yn: 'Height (cm)', xw: 'age', yw: 'height', xs: [2, 8, 14], ys: [85, 125, 160], kind: 'neither', story: 's9', yes: 'yesAge' },
];
const GOALS: { cards?: number[]; fill?: boolean }[] = [{ cards: [0] }, { cards: [1] }, { cards: [2] }, { cards: [3, 4, 5, 6, 7, 8] }, { fill: true }];
/* fill-in: x × y = 144 */
const FX = [16, 12, 3, 36];
const FY = [9, 12, 48, 4];
const BL = [{ r: 'y', i: 1 }, { r: 'x', i: 2 }];
const FCARD = { name: 'Fill in the table', xn: 'x', yn: 'y', xw: 'x', yw: 'y' };
const CONFETTI = ['#4A4DC9', '#FF7212', '#1E9E62', '#1C9C95', '#FC9145', '#D63A3A'];
const fmt3 = (v: number) => String(Math.round(v * 1000) / 1000);
const fmt = (v: any) => { if (v === null || v === undefined || v === '') return ''; const r = Math.round(v * 100) / 100; return String(r).replace(/^-/, '−'); };
const num = (s: any) => { s = String(s == null ? '' : s).trim().replace(/,/g, '').replace(/−/g, '-'); if (!/^-?\d*\.?\d+$/.test(s)) return null; return parseFloat(s); };
const same = (a: number | null, b: number | null) => a !== null && b !== null && Math.abs(a - b) < 1e-6;
const quos = (c: CardT) => c.xs.map((x, i) => c.ys[i] / x);
const prods = (c: CardT) => c.xs.map((x, i) => x * c.ys[i]);
const constant = (a: number[]) => a.every((v) => same(v, a[0]));
const sortedBy = (c: CardT) => {
  const ix = c.xs.map((_, i) => i).sort((a, b) => c.xs[a] - c.xs[b]);
  return { x: ix.map((i) => c.xs[i]), y: ix.map((i) => c.ys[i]) };
};
const dirOf = (c: CardT) => {
  const s = sortedBy(c);
  let up = true, dn = true;
  for (let i = 1; i < s.y.length; i++) { if (s.y[i] <= s.y[i - 1]) up = false; if (s.y[i] >= s.y[i - 1]) dn = false; }
  return up ? 'grows' : dn ? 'shrinks' : 'neither';
};
type Tt = (k: string, v?: Record<string, any>) => string;
const dirLine = (c: CardT, tt: Tt) => { const s = sortedBy(c); return tt('dirGood', { xs: s.x.map(fmt).join(' → '), ys: s.y.map(fmt).join(' → ') }); };
const names = (c: CardT, tt: Tt) => (c.xw === 'x' ? '' : ' (' + tt(c.xw) + (c.kind === 'direct' ? ' ' + tt('and') + ' ' : ' × ') + tt(c.yw) + ')');
const checkLine = (c: CardT, tt: Tt) => {
  if (c.kind === 'inverse') return tt('chkInv', { v: fmt3(prods(c)[0]), n: names(c, tt) });
  if (c.kind === 'direct') return tt('chkDir', { v: fmt3(quos(c)[0]), n: names(c, tt) });
  return tt(c.yes as string);
};
const fresh = () => ({
  g: 0, fb: null as any, tries: 0, hints: 0, typed: '', ci: 0, phase: 'dir', dir: null as any, guess: null as any, tests: { div: false, mul: false },
  bin: null as any, reason: null as any, placed: [] as { card: number; bin: string }[], fill: [null, null] as (number | null)[], fi: 0, won: [] as any[],
  drag: null as any, hover: null as any, flash: null as any, drop: false,
});
// the HTML rewrites the panel with the same two replaces (a number and its unit, and the sign between two terms, never break across a line)
const rich = (s: string) =>
  s.replace(/(\d) (cm|km|L|°|min)\b/g, '$1 $2').replace(/ ([×÷=→]) /g, ' $1 ').split(/(<b>.*?<\/b>)/).map((p, i) => (/^<b>/.test(p) ? <b key={i}>{p.slice(3, -4)}</b> : p));
const SPK_ON = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>
);
const SPK_OFF = (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 6 6" /><path d="m22 9-6 6" /></svg>
);

// ---------- every visible string: en (the HTML's text, byte for byte) + hi + gu. {name} = a substituted value; <b>..</b> = bold. ----------
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  // chrome
  title: { en: 'Direct or Inverse?', hi: 'सीधा या विलोम?', gu: 'સીધું કે વ્યસ્ત?' },
  startAria: { en: 'A card with a table of numbers above three bins: Direct, Inverse and Neither', hi: 'संख्याओं की सारणी वाला कार्ड, उसके नीचे तीन डिब्बे: सीधा, विलोम और कोई नहीं', gu: 'સંખ્યાઓના કોષ્ટકવાળું કાર્ડ, તેની નીચે ત્રણ ખાનાં: સીધું, વ્યસ્ત અને એકેય નહીં' },
  startTag: { en: 'Test the table. Pick the bin.', hi: 'सारणी को जाँचो। डिब्बा चुनो।', gu: 'કોષ્ટક ચકાસો. ખાનું પસંદ કરો.' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  finish: { en: 'Finish', hi: 'समाप्त करो', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished ✓', hi: 'समाप्त ✓', gu: 'પૂર્ણ ✓' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  check: { en: 'Check', hi: 'जाँचो', gu: 'તપાસો' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  boardAria: { en: 'A card with a table of x and y. Test it with y divided by x and x times y, then drag it into the Direct, Inverse or Neither bin.', hi: 'x और y की सारणी वाला कार्ड। इसे y ÷ x और x × y से जाँचो, फिर सीधा, विलोम या कोई नहीं डिब्बे में खींचो।', gu: 'x અને y ના કોષ્ટકવાળું કાર્ડ. તેને y ÷ x અને x × y થી ચકાસો, પછી સીધું, વ્યસ્ત કે એકેય નહીં ખાનામાં ખેંચો.' },
  binAria: { en: 'Put the card in {bin}', hi: 'कार्ड को {bin} डिब्बे में रखो', gu: 'કાર્ડને {bin} ખાનામાં મૂકો' },
  testAria: { en: 'Test {lab}', hi: '{lab} की जाँच करो', gu: '{lab} ની ચકાસણી કરો' },
  ansAria: { en: 'Your answer', hi: 'तुम्हारा उत्तर', gu: 'તમારો જવાબ' },
  // steps + card names
  'Table A': { en: 'Table A', hi: 'सारणी A', gu: 'કોષ્ટક A' },
  'Near miss': { en: 'Near miss', hi: 'लगभग सही', gu: 'લગભગ સાચું' },
  'Table C': { en: 'Table C', hi: 'सारणी C', gu: 'કોષ્ટક C' },
  Everyday: { en: 'Everyday', hi: 'रोज़मर्रा', gu: 'રોજિંદું' },
  'Fill in': { en: 'Fill in', hi: 'भरो', gu: 'ભરો' },
  'Table B': { en: 'Table B', hi: 'सारणी B', gu: 'કોષ્ટક B' },
  'Taps & tank': { en: 'Taps & tank', hi: 'नल और टंकी', gu: 'નળ અને ટાંકી' },
  'Painters & days': { en: 'Painters & days', hi: 'पेंटर और दिन', gu: 'પેઇન્ટર અને દિવસ' },
  'Petrol & distance': { en: 'Petrol & distance', hi: 'पेट्रोल और दूरी', gu: 'પેટ્રોલ અને અંતર' },
  'Speed & time': { en: 'Speed & time', hi: 'चाल और समय', gu: 'ઝડપ અને સમય' },
  'Cloth & price': { en: 'Cloth & price', hi: 'कपड़ा और कीमत', gu: 'કાપડ અને કિંમત' },
  'Pages & time': { en: 'Pages & time', hi: 'पन्ने और समय', gu: 'પાનાં અને સમય' },
  'Age & height': { en: 'Age & height', hi: 'उम्र और ऊँचाई', gu: 'ઉંમર અને ઊંચાઈ' },
  'Fill in the table': { en: 'Fill in the table', hi: 'सारणी भरो', gu: 'કોષ્ટક ભરો' },
  // axis names (row chips)
  Taps: { en: 'Taps', hi: 'नल', gu: 'નળ' },
  Hours: { en: 'Hours', hi: 'घंटे', gu: 'કલાક' },
  Painters: { en: 'Painters', hi: 'पेंटर', gu: 'પેઇન્ટર' },
  Days: { en: 'Days', hi: 'दिन', gu: 'દિવસ' },
  'Petrol (L)': { en: 'Petrol (L)', hi: 'पेट्रोल (L)', gu: 'પેટ્રોલ (L)' },
  'Distance (km)': { en: 'Distance (km)', hi: 'दूरी (km)', gu: 'અંતર (km)' },
  'Speed (km/h)': { en: 'Speed (km/h)', hi: 'चाल (km/h)', gu: 'ઝડપ (km/h)' },
  'Time (h)': { en: 'Time (h)', hi: 'समय (h)', gu: 'સમય (h)' },
  'Cloth (m)': { en: 'Cloth (m)', hi: 'कपड़ा (m)', gu: 'કાપડ (m)' },
  'Price (₹)': { en: 'Price (₹)', hi: 'कीमत (₹)', gu: 'કિંમત (₹)' },
  Pages: { en: 'Pages', hi: 'पन्ने', gu: 'પાનાં' },
  Minutes: { en: 'Minutes', hi: 'मिनट', gu: 'મિનિટ' },
  'Age (years)': { en: 'Age (years)', hi: 'उम्र (वर्ष)', gu: 'ઉંમર (વર્ષ)' },
  'Height (cm)': { en: 'Height (cm)', hi: 'ऊँचाई (cm)', gu: 'ઊંચાઈ (cm)' },
  // axis words (inside sentences)
  taps: { en: 'taps', hi: 'नल', gu: 'નળ' },
  hours: { en: 'hours', hi: 'घंटे', gu: 'કલાક' },
  painters: { en: 'painters', hi: 'पेंटर', gu: 'પેઇન્ટર' },
  days: { en: 'days', hi: 'दिन', gu: 'દિવસ' },
  litres: { en: 'litres', hi: 'लीटर', gu: 'લિટર' },
  km: { en: 'km', hi: 'km', gu: 'km' },
  speed: { en: 'speed', hi: 'चाल', gu: 'ઝડપ' },
  metres: { en: 'metres', hi: 'मीटर', gu: 'મીટર' },
  rupees: { en: 'rupees', hi: 'रुपये', gu: 'રૂપિયા' },
  pages: { en: 'pages', hi: 'पन्ने', gu: 'પાનાં' },
  minutes: { en: 'minutes', hi: 'मिनट', gu: 'મિનિટ' },
  age: { en: 'age', hi: 'उम्र', gu: 'ઉંમર' },
  height: { en: 'height', hi: 'ऊँचाई', gu: 'ઊંચાઈ' },
  and: { en: 'and', hi: 'और', gu: 'અને' },
  // stories
  s0: { en: 'A table of <b>x</b> and <b>y</b>. Is it direct, inverse or neither?', hi: '<b>x</b> और <b>y</b> की एक सारणी। यह सीधा है, विलोम है या कोई नहीं?', gu: '<b>x</b> અને <b>y</b>નું એક કોષ્ટક. તે સીધું છે, વ્યસ્ત છે કે એકેય નહીં?' },
  s1: { en: 'This one looks a lot like Table A. Look closely.', hi: 'यह सारणी A जैसी ही दिखती है। ध्यान से देखो।', gu: 'આ કોષ્ટક A જેવું જ લાગે છે. ધ્યાનથી જુઓ.' },
  s2: { en: 'One more table of <b>x</b> and <b>y</b>.', hi: '<b>x</b> और <b>y</b> की एक और सारणी।', gu: '<b>x</b> અને <b>y</b>નું વધુ એક કોષ્ટક.' },
  s3: { en: 'Taps fill the same tank. How long does it take?', hi: 'नल एक ही टंकी भरते हैं। कितना समय लगता है?', gu: 'નળ એ જ ટાંકી ભરે છે. કેટલો સમય લાગે?' },
  s4: { en: 'Painters paint the same house.', hi: 'पेंटर एक ही घर रंगते हैं।', gu: 'પેઇન્ટર એ જ ઘર રંગે છે.' },
  s5: { en: 'A scooter runs on petrol.', hi: 'एक स्कूटर पेट्रोल से चलता है।', gu: 'એક સ્કૂટર પેટ્રોલથી ચાલે છે.' },
  s6: { en: 'A bus makes the same trip at different speeds.', hi: 'एक बस अलग-अलग चाल से वही सफ़र करती है।', gu: 'એક બસ જુદી જુદી ઝડપે એ જ સફર કરે છે.' },
  s7: { en: 'A shop sells the same cloth by the metre.', hi: 'एक दुकान वही कपड़ा मीटर के हिसाब से बेचती है।', gu: 'એક દુકાન એ જ કાપડ મીટર પ્રમાણે વેચે છે.' },
  s8: { en: 'Meera reads at a steady pace.', hi: 'मीरा एक समान गति से पढ़ती है।', gu: 'મીરા એકસરખી ગતિએ વાંચે છે.' },
  s9: { en: 'A child grows taller with age.', hi: 'बच्चा उम्र के साथ लंबा होता है।', gu: 'બાળક ઉંમર સાથે ઊંચું થાય છે.' },
  brokeB: { en: 'Two pairs break it: 25 × 12.5 = 312.5 and 16 × 8 = 128, not 800.', hi: 'दो जोड़े इसे तोड़ते हैं: 25 × 12.5 = 312.5 और 16 × 8 = 128, 800 नहीं।', gu: 'બે જોડ એને તોડે છે: 25 × 12.5 = 312.5 અને 16 × 8 = 128, 800 નહીં.' },
  yesB: { en: 'x × y is 800 for two pairs, but 25 × 12.5 = 312.5 and 16 × 8 = 128.', hi: 'दो जोड़ों के लिए x × y = 800 है, पर 25 × 12.5 = 312.5 और 16 × 8 = 128।', gu: 'બે જોડ માટે x × y = 800 છે, પણ 25 × 12.5 = 312.5 અને 16 × 8 = 128.' },
  yesAge: { en: 'Height grows with age, but y ÷ x and x × y both change.', hi: 'उम्र के साथ ऊँचाई बढ़ती है, पर y ÷ x और x × y दोनों बदलते हैं।', gu: 'ઉંમર સાથે ઊંચાઈ વધે છે, પણ y ÷ x અને x × y બંને બદલાય છે.' },
  // bins
  Direct: { en: 'Direct', hi: 'सीधा', gu: 'સીધું' },
  Inverse: { en: 'Inverse', hi: 'विलोम', gu: 'વ્યસ્ત' },
  Neither: { en: 'Neither', hi: 'कोई नहीं', gu: 'એકેય નહીં' },
  'y ÷ x stays the same': { en: 'y ÷ x stays the same', hi: 'y ÷ x वही रहता है', gu: 'y ÷ x એ જ રહે' },
  'y ÷ x same': { en: 'y ÷ x same', hi: 'y ÷ x वही', gu: 'y ÷ x એ જ' },
  'x × y stays the same': { en: 'x × y stays the same', hi: 'x × y वही रहता है', gu: 'x × y એ જ રહે' },
  'x × y same': { en: 'x × y same', hi: 'x × y वही', gu: 'x × y એ જ' },
  'Neither stays the same': { en: 'Neither stays the same', hi: 'कोई वही नहीं रहता', gu: 'કંઈ એ જ રહેતું નથી' },
  'Both change': { en: 'Both change', hi: 'दोनों बदलते हैं', gu: 'બંને બદલાય' },
  // panel
  kick: { en: 'Step {n} of {m}: {name}', hi: 'चरण {n} / {m}: {name}', gu: 'પગલું {n} / {m}: {name}' },
  fillP1: { en: 'x and y are in <b>inverse proportion</b>.', hi: 'x और y <b>विलोम अनुपात</b> में हैं।', gu: 'x અને y <b>વ્યસ્ત પ્રમાણ</b>માં છે.' },
  fillFind: { en: 'Find the missing <b>{r}</b> when {o} = <b>{kn}</b>.', hi: 'जब {o} = <b>{kn}</b> हो, तो छूटा हुआ <b>{r}</b> ज्ञात करो।', gu: 'જ્યારે {o} = <b>{kn}</b> હોય, ત્યારે ખૂટતો <b>{r}</b> શોધો.' },
  dirQ: { en: '<b>When x grows, what does y do?</b>', hi: '<b>जब x बढ़ता है, तो y क्या करता है?</b>', gu: '<b>જ્યારે x વધે, ત્યારે y શું કરે?</b>' },
  'Grows ↑': { en: 'Grows ↑', hi: 'बढ़ता है ↑', gu: 'વધે છે ↑' },
  'Shrinks ↓': { en: 'Shrinks ↓', hi: 'घटता है ↓', gu: 'ઘટે છે ↓' },
  guessQ: { en: '<b>Your guess:</b> which bin?', hi: '<b>तुम्हारा अनुमान:</b> कौन-सा डिब्बा?', gu: '<b>તમારું અનુમાન:</b> કયું ખાનું?' },
  note: { en: 'Drag the card into a bin, or tap a bin. Keys: 1, 2, 3.', hi: 'कार्ड को डिब्बे में खींचो, या डिब्बे को छुओ। कुंजियाँ: 1, 2, 3।', gu: 'કાર્ડને ખાનામાં ખેંચો, અથવા ખાનાને ટેપ કરો. કી: 1, 2, 3.' },
  allH2: { en: 'All sorted!', hi: 'सब छँट गया!', gu: 'બધું ગોઠવાઈ ગયું!' },
  allP: { en: 'Direct: <b>y ÷ x</b> stays the same. Inverse: <b>x × y</b> stays the same. If neither stays the same, it is neither.', hi: 'सीधा: <b>y ÷ x</b> वही रहता है। विलोम: <b>x × y</b> वही रहता है। अगर कोई भी वही न रहे, तो वह कोई नहीं है।', gu: 'સીધું: <b>y ÷ x</b> એ જ રહે છે. વ્યસ્ત: <b>x × y</b> એ જ રહે છે. જો કંઈ એ જ ન રહે, તો તે એકેય નહીં.' },
  finMsg: { en: 'Finished. Press Reset to play again.', hi: 'पूरा हुआ। दोबारा खेलने के लिए “फिर से” दबाओ।', gu: 'પૂર્ણ થયું. ફરી રમવા “ફરીથી” દબાવો.' },
  // feedback
  almost: { en: '<b>Almost.</b>', hi: '<b>लगभग।</b>', gu: '<b>લગભગ.</b>' },
  yes1: { en: '<b>Yes.</b>', hi: '<b>हाँ।</b>', gu: '<b>હા.</b>' },
  yes2: { en: '<b>Yes!</b>', hi: '<b>हाँ!</b>', gu: '<b>હા!</b>' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  dirGood: { en: 'As x goes {xs}, y goes {ys}.', hi: 'x जब {xs} होता है, y {ys} होता है।', gu: 'x જ્યારે {xs} થાય, y {ys} થાય.' },
  dirBad: { en: 'Read the y row again.', hi: 'y वाली पंक्ति फिर से पढ़ो।', gu: 'y ની હરોળ ફરી વાંચો.' },
  dirBadHint: { en: 'Put x in order, smallest first: {xs}. What does y do?', hi: 'x को क्रम में रखो, सबसे छोटा पहले: {xs}। y क्या करता है?', gu: 'x ને ક્રમમાં ગોઠવો, સૌથી નાનું પહેલાં: {xs}. y શું કરે છે?' },
  locked: { en: 'Guess locked: <b>{bin}</b>. Test it with <b>y ÷ x</b> and <b>x × y</b> on the card, then put the card in a bin.', hi: 'अनुमान पक्का: <b>{bin}</b>। कार्ड पर <b>y ÷ x</b> और <b>x × y</b> से जाँचो, फिर कार्ड को डिब्बे में रखो।', gu: 'અનુમાન નક્કી: <b>{bin}</b>. કાર્ડ પર <b>y ÷ x</b> અને <b>x × y</b> થી ચકાસો, પછી કાર્ડને ખાનામાં મૂકો.' },
  guessRight: { en: 'Your guess was right.', hi: 'तुम्हारा अनुमान सही था।', gu: 'તમારું અનુમાન સાચું હતું.' },
  settled: { en: 'The test settled it.', hi: 'जाँच ने तय कर दिया।', gu: 'ચકાસણીએ નક્કી કરી દીધું.' },
  chkInv: { en: 'x × y is always {v}{n}.', hi: 'x × y हमेशा {v}{n} होता है।', gu: 'x × y હંમેશા {v}{n} હોય છે.' },
  chkDir: { en: 'y ÷ x is always {v}{n}.', hi: 'y ÷ x हमेशा {v}{n} होता है।', gu: 'y ÷ x હંમેશા {v}{n} હોય છે.' },
  dChanges: { en: 'y ÷ x changes: {q}.', hi: 'y ÷ x बदलता है: {q}।', gu: 'y ÷ x બદલાય છે: {q}.' },
  dHint1: { en: 'Look at the two rows. Which one stays the same all the way?', hi: 'दोनों पंक्तियाँ देखो। कौन-सी शुरू से अंत तक वही रहती है?', gu: 'બંને હરોળ જુઓ. કઈ શરૂથી અંત સુધી એ જ રહે છે?' },
  dHint2: { en: 'Direct needs y ÷ x to be the same for every pair.', hi: 'सीधे अनुपात में हर जोड़ी के लिए y ÷ x वही होना चाहिए।', gu: 'સીધા પ્રમાણમાં દરેક જોડ માટે y ÷ x એ જ હોવું જોઈએ.' },
  moreX: { en: 'More {xw} gives more {yw} here, not less. x × y changes: {p}.', hi: 'यहाँ ज़्यादा {xw} से ज़्यादा {yw} मिलता है, कम नहीं। x × y बदलता है: {p}।', gu: 'અહીં વધુ {xw} થી વધુ {yw} મળે છે, ઓછું નહીં. x × y બદલાય છે: {p}.' },
  iHint1: { en: 'Inverse needs x × y to stay the same. Which row is green all the way?', hi: 'विलोम में x × y वही रहना चाहिए। कौन-सी पंक्ति पूरी हरी है?', gu: 'વ્યસ્તમાં x × y એ જ રહેવું જોઈએ. કઈ હરોળ આખી લીલી છે?' },
  mChanges: { en: 'x × y changes: {p}.', hi: 'x × y बदलता है: {p}।', gu: 'x × y બદલાય છે: {p}.' },
  iHint2: { en: 'Inverse needs x × y to be the same for every pair.', hi: 'विलोम में हर जोड़ी के लिए x × y वही होना चाहिए।', gu: 'વ્યસ્તમાં દરેક જોડ માટે x × y એ જ હોવું જોઈએ.' },
  nWrong: { en: 'One test does stay the same here.', hi: 'यहाँ एक जाँच में मान वही रहता है।', gu: 'અહીં એક ચકાસણીમાં મૂલ્ય એ જ રહે છે.' },
  nHint: { en: 'Look for the row that is green all the way.', hi: 'वह पंक्ति ढूँढो जो पूरी हरी है।', gu: 'જે હરોળ આખી લીલી છે તે શોધો.' },
  typeNum: { en: 'Type a number.', hi: 'एक संख्या लिखो।', gu: 'એક સંખ્યા લખો.' },
  fillDone: { en: 'x × y = 144 in every column: 16 × 9, 12 × 12, 3 × 48, 36 × 4.', hi: 'हर स्तंभ में x × y = 144: 16 × 9, 12 × 12, 3 × 48, 36 × 4।', gu: 'દરેક સ્તંભમાં x × y = 144: 16 × 9, 12 × 12, 3 × 48, 36 × 4.' },
  fillGood: { en: '{kn} × {v} = 144. On to the next blank.', hi: '{kn} × {v} = 144। अब अगला खाली स्थान।', gu: '{kn} × {v} = 144. હવે પછીની ખાલી જગ્યા.' },
  fillTrap: { en: 'That keeps y ÷ x the same. That is direct.', hi: 'इससे y ÷ x वही रहता है। यह तो सीधा अनुपात है।', gu: 'આનાથી y ÷ x એ જ રહે છે. એ તો સીધું પ્રમાણ છે.' },
  fillTrapHint: { en: 'This table is inverse: x × y = 144. So the blank = 144 ÷ {kn}.', hi: 'यह सारणी विलोम है: x × y = 144। इसलिए खाली स्थान = 144 ÷ {kn}।', gu: 'આ કોષ્ટક વ્યસ્ત છે: x × y = 144. એટલે ખાલી જગ્યા = 144 ÷ {kn}.' },
  fillBad: { en: '{kn} × {v} = {p}, not 144.', hi: '{kn} × {v} = {p}, 144 नहीं।', gu: '{kn} × {v} = {p}, 144 નહીં.' },
  fillBadHint: { en: 'x × y = 144. So the blank = 144 ÷ {kn}.', hi: 'x × y = 144। इसलिए खाली स्थान = 144 ÷ {kn}।', gu: 'x × y = 144. એટલે ખાલી જગ્યા = 144 ÷ {kn}.' },
  hDir0: { en: 'Read the table from the smallest x to the biggest. Watch y.', hi: 'सारणी को सबसे छोटे x से सबसे बड़े x तक पढ़ो। y पर ध्यान दो।', gu: 'કોષ્ટકને સૌથી નાના x થી સૌથી મોટા x સુધી વાંચો. y પર ધ્યાન આપો.' },
  hDir1: { en: 'Put x in order: {xs}. Does y keep going up, keep going down, or neither?', hi: 'x को क्रम में रखो: {xs}। y बढ़ता ही जाता है, घटता ही जाता है, या कोई नहीं?', gu: 'x ને ક્રમમાં ગોઠવો: {xs}. y વધતું જ જાય છે, ઘટતું જ જાય છે કે એકેય નહીં?' },
  hGuess: { en: 'Any guess is fine. You will test it next.', hi: 'कोई भी अनुमान ठीक है। आगे तुम इसे जाँचोगे।', gu: 'કોઈ પણ અનુમાન ચાલશે. આગળ તમે તેની ચકાસણી કરશો.' },
  hTest0: { en: 'Tap y ÷ x and x × y on the card. Which row stays the same?', hi: 'कार्ड पर y ÷ x और x × y को छुओ। कौन-सी पंक्ति वही रहती है?', gu: 'કાર્ડ પર y ÷ x અને x × y ને ટેપ કરો. કઈ હરોળ એ જ રહે છે?' },
  hTest1: { en: 'Direct: y ÷ x stays the same. Inverse: x × y stays the same. Neither: both change.', hi: 'सीधा: y ÷ x वही रहता है। विलोम: x × y वही रहता है। कोई नहीं: दोनों बदलते हैं।', gu: 'સીધું: y ÷ x એ જ રહે છે. વ્યસ્ત: x × y એ જ રહે છે. એકેય નહીં: બંને બદલાય છે.' },
  hFill0: { en: '16 × 9 = 144. In an inverse table x × y is the same in every column.', hi: '16 × 9 = 144। विलोम सारणी में हर स्तंभ में x × y वही रहता है।', gu: '16 × 9 = 144. વ્યસ્ત કોષ્ટકમાં દરેક સ્તંભમાં x × y એ જ રહે છે.' },
  hFill1: { en: 'The missing {r} = 144 ÷ {kn}.', hi: 'छूटा हुआ {r} = 144 ÷ {kn}।', gu: 'ખૂટતો {r} = 144 ÷ {kn}.' },
  // board
  dl_grows: { en: 'x grows → y grows ↑', hi: 'x बढ़ता है → y बढ़ता है ↑', gu: 'x વધે → y વધે ↑' },
  dl_shrinks: { en: 'x grows → y shrinks ↓', hi: 'x बढ़ता है → y घटता है ↓', gu: 'x વધે → y ઘટે ↓' },
  dl_neither: { en: 'x grows → y goes up and down', hi: 'x बढ़ता है → y कभी बढ़ता कभी घटता है', gu: 'x વધે → y ક્યારેક વધે ક્યારેક ઘટે' },
  tapTo: { en: 'Tap {lab} on the card to test', hi: 'जाँचने के लिए कार्ड पर {lab} को छुओ', gu: 'ચકાસવા કાર્ડ પર {lab} ને ટેપ કરો' },
  same: { en: 'same ✓', hi: 'वही ✓', gu: 'એ જ ✓' },
  changes: { en: 'changes', hi: 'बदलता है', gu: 'બદલાય છે' },
  slab: { en: 'Inverse: x × y is the same in every column', hi: 'विलोम: हर स्तंभ में x × y वही रहता है', gu: 'વ્યસ્ત: દરેક સ્તંભમાં x × y એ જ રહે છે' },
  // celebration
  wellDone: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  finAll: { en: 'You finished all 5 steps', hi: 'तुमने सभी 5 चरण पूरे किए', gu: 'તમે બધા 5 પગલાં પૂરાં કર્યાં' },
  cMsg: { en: 'Direct: y ÷ x stays the same. Inverse: x × y stays the same.', hi: 'सीधा: y ÷ x वही रहता है। विलोम: x × y वही रहता है।', gu: 'સીધું: y ÷ x એ જ રહે છે. વ્યસ્ત: x × y એ જ રહે છે.' },
  cTag: { en: 'If neither stays the same, it is neither.', hi: 'अगर कोई भी वही न रहे, तो वह कोई नहीं है।', gu: 'જો કંઈ એ જ ન રહે, તો તે એકેય નહીં.' },
  recapFill: { en: 'Fill in: y = 12, x = 3', hi: 'भरो: y = 12, x = 3', gu: 'ભરો: y = 12, x = 3' },
};

// the start picture (HTML startArt): same rects, same numbers, same colours
const startArt = () => {
  const X = [40, 80, 25, 16], Y = [20, 10, 32, 50];
  const bc = [['#1C9C95', '#E0F3F1', 'Direct'], ['#2F7BD6', '#E2EEFB', 'Inverse'], ['#6E7387', '#EEEFF4', 'Neither']];
  return { X, Y, bc };
};

function Tool(props: any) {
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  const langRef = useRef<Lang>(lang);
  useEffect(() => { langRef.current = normLang(props.lang); setLangState(normLang(props.lang)); }, [props.lang]);
  langRef.current = lang;
  const [, setV] = useState(0);
  const bump = () => setV((n) => n + 1);
  const st = useRef(fresh()).current;
  // transient flags: scr = which screen, celeb = card open, ck = the footer Check's (render-time, so stale while typing) enabled flag,
  // inited = the HTML's `st` exists (set by the first Start/Reset), tot = wrong tries, pv = panel version (drives the fit), fin = finished
  const g = useRef({ scr: 'start', celeb: false, ck: false, inited: false, tot: 0, t0: 0, pv: 0, recap: [] as any[], fin: false, dragging: false, tk: 0 }).current;
  const soundRef = useRef(true);
  const mutedRef = useRef(false);
  mutedRef.current = !!props.muted;
  useEffect(() => { Snd.set(soundRef.current && !props.muted); }, [props.muted]);
  const setSound = (v: boolean) => { soundRef.current = v; Snd.set(v && !mutedRef.current); bump(); };
  const sndOn = soundRef.current;
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });

  // ---------- text: t() = the language-live string, {name} placeholders filled from v; a key that is not in TX (x, y, a unit) is shown as is ----------
  const t: Tt = (k, v) => {
    const e: any = (TX as any)[k];
    let s: string = e ? e[langRef.current] || e.en : k;
    if (v) s = s.replace(/\{(\w+)\}/g, (_m, n) => (v[n] === undefined ? '{' + n + '}' : String(v[n])));
    return s;
  };
  const R = (k: string, v?: Record<string, any>) => rich(t(k, v));

  // ---------- model ----------
  const isAll = () => st.g >= STEPS.length;
  const isFill = () => !!(GOALS[st.g] || {}).fill;
  const cardNo = () => (isAll() || isFill() ? CARDS.length : (GOALS[st.g].cards as number[])[st.ci]);
  const cur = () => CARDS[cardNo()];
  const enterCard = () => { st.dir = null; st.guess = null; st.tests = { div: false, mul: false }; st.bin = null; st.reason = null; st.flash = null; st.phase = isFill() ? 'fill' : 'dir'; };
  const enterGoal = () => { st.ci = 0; enterCard(); };
  const canNext = () => st.phase === 'done';
  const canCheck = () => st.phase === 'fill' && num(st.typed) !== null;
  const nextInGoal = () => { const gl = GOALS[st.g]; if (gl.cards && st.ci < gl.cards.length - 1) { st.ci++; enterCard(); return true; } return false; };

  const snapshot = () => {
    const base = { lang: langRef.current, canNext: g.scr === 'app' && !isAll() && canNext() };
    if (!g.inited) return { challengeIndex: 0, ...base };
    const all = isAll(), fill = all || isFill(), c: CardT | null = fill ? null : cur();
    return {
      cardIndex: cardNo(), card: fill ? 'fill' : (c as CardT).name, direction: st.dir, guess: st.guess,
      quotients: c && st.tests.div ? quos(c) : null, products: c && st.tests.mul ? prods(c) : null,
      bin: st.bin, reason: st.reason, fillCells: st.fill.slice(), challengeIndex: st.g, phase: all ? 'all' : st.phase, finished: g.fin, ...base,
    };
  };
  const push = () => { const s = snapshot(); pushState(s); emit({ type: 'state', state: s }); };
  const render = () => { g.ck = !isAll() && canCheck(); g.pv++; bump(); push(); };

  // feedback is kept as language-live thunks (the values are captured at the moment of the action), so a language switch re-translates it
  const say = (kind: string, text: () => string, extra?: any) => { st.fb = { kind, text, extra: extra || null }; };
  const wrong = (text: () => string, hint?: () => string) => { Snd.cue('bad'); st.tries++; g.tot++; say('warn', () => t('almost') + ' ' + text(), hint ? { kind: 'hint', text: hint } : null); };
  const right = (text: () => string) => { Snd.cue('win'); say('good', () => t('yes2') + ' ' + text()); };

  // ---------- actions ----------
  const place = (v: string) => {
    const c = cur(), k = c.kind, q = quos(c), p = prods(c), guess = st.guess;
    st.tests = { div: true, mul: true };
    if (v === k) {
      st.bin = v; st.phase = 'done'; st.drop = true; st.flash = null;
      st.reason = k === 'inverse' ? 'x × y constant = ' + fmt3(p[0]) : k === 'direct' ? 'y ÷ x constant = ' + fmt3(q[0]) : 'neither constant';
      st.placed.push({ card: cardNo(), bin: v });
      right(() => t(BIN[v].n) + '! ' + checkLine(c, t) + ' ' + (guess === k ? t('guessRight') : t('settled')));
      st.won.push({ n: c.name, b: BIN[k].n });
    } else {
      st.flash = v;
      const qs = q.map(fmt3).join(', '), ps = p.map(fmt3).join(', ');
      if (v === 'direct') wrong(() => t('dChanges', { q: qs }), () => t(k === 'inverse' ? 'dHint1' : 'dHint2'));
      else if (v === 'inverse') {
        if (k === 'direct') wrong(() => t('moreX', { xw: t(c.xw), yw: t(c.yw), p: ps }), () => t('iHint1'));
        else wrong(() => (c.broke ? t(c.broke) : t('mChanges', { p: ps })), () => t('iHint2'));
      } else wrong(() => t('nWrong'), () => t('nHint'));
    }
    render();
  };
  const fillCheck = () => {
    if (st.phase !== 'fill') return;
    const v = num(st.typed);
    if (v === null) { say('warn', () => t('typeNum')); render(); return; }
    const bl = BL[st.fi], ans = bl.r === 'y' ? FY[bl.i] : FX[bl.i], kn = bl.r === 'y' ? FX[bl.i] : FY[bl.i], dir = bl.r === 'y' ? (kn * 9) / 16 : (kn * 16) / 9;
    st.typed = '';
    if (same(v, ans)) {
      st.fill[st.fi] = v; st.fi++;
      if (st.fi === BL.length) { st.phase = 'done'; right(() => t('fillDone')); st.won.push({ fill: true }); }
      else { Snd.cue('good'); say('good', () => t('yes1') + ' ' + t('fillGood', { kn: fmt(kn), v: fmt(v) })); }
    } else if (Math.abs(v - dir) < 0.05) wrong(() => t('fillTrap'), () => t('fillTrapHint', { kn: fmt(kn) }));
    else wrong(() => t('fillBad', { kn: fmt(kn), v: fmt(v), p: fmt3(kn * v) }), () => t('fillBadHint', { kn: fmt(kn) }));
    render();
  };
  const act = (a: string, v?: string) => {
    if (a === 'dir' && st.phase === 'dir') {
      const c = cur();
      st.dir = v;
      if (v === dirOf(c)) { Snd.cue('good'); st.phase = 'guess'; say('good', () => t('yes1') + ' ' + dirLine(c, t)); }
      else { const xs = sortedBy(c).x.map(fmt).join(' → '); wrong(() => t('dirBad'), () => t('dirBadHint', { xs })); }
      render();
    } else if (a === 'guess' && st.phase === 'guess') {
      st.guess = v; st.phase = 'test'; Snd.cue('snap');
      say('', () => t('locked', { bin: t(BIN[v as string].n) })); render();
    } else if (a === 'test' && (st.phase === 'test' || st.phase === 'done')) {
      (st.tests as any)[v as string] = !(st.tests as any)[v as string]; Snd.cue('tap'); render();
    } else if (a === 'bin' && st.phase === 'test') place(v as string);
    else if (a === 'fill') fillCheck();
  };
  const hintSpec = (): [string, any] => {
    if (st.phase === 'dir') return st.hints <= 1 ? ['hDir0', {}] : ['hDir1', { xs: sortedBy(cur()).x.map(fmt).join(' → ') }];
    if (st.phase === 'guess') return ['hGuess', {}];
    if (st.phase === 'test') return [st.hints <= 1 ? 'hTest0' : 'hTest1', {}];
    const bl = BL[st.fi];
    return st.hints <= 1 ? ['hFill0', {}] : ['hFill1', { r: bl.r, kn: fmt(bl.r === 'y' ? FX[bl.i] : FY[bl.i]) }];
  };
  const hint = () => {
    if (g.scr !== 'app' || isAll() || st.phase === 'done') return false;
    Snd.cue('hint'); st.hints++;
    const [k, vv] = hintSpec();
    say('hint', () => t(k, vv)); render(); return true;
  };
  const check = () => { const ok = g.scr === 'app' && st.phase === 'fill'; if (ok) act('fill'); return ok; };
  const start = () => {
    if (g.scr !== 'app') {
      Snd.cue('start'); Object.assign(st, fresh()); g.fin = false; g.tot = 0; g.t0 = Date.now(); g.recap = []; g.scr = 'app'; g.inited = true;
      enterGoal(); render();
    }
    return true;
  };
  const next = () => {
    if (g.scr !== 'app' || isAll() || !canNext()) return false;
    st.fb = null; st.tries = 0; st.typed = '';
    if (!nextInGoal()) { st.g++; if (st.g < STEPS.length) enterGoal(); }
    Snd.cue(isAll() ? 'whoosh' : 'stage'); render();
    return true;
  };
  const reset = () => {
    g.celeb = false; Snd.cue('reset'); Object.assign(st, fresh()); g.fin = false; g.tot = 0; g.recap = []; g.scr = 'start'; g.inited = true;
    g.pv++; bump(); push(); return true;
  };
  const openCeleb = () => {
    if (g.scr !== 'app' || !isAll() || g.fin) return false;
    g.recap = st.won.slice(); g.celeb = true; Snd.cue('finish'); bump(); push();
    setTimeout(() => { const b = rootRef.current && (rootRef.current.querySelector('#celebFinish') as HTMLElement | null); if (b) b.focus(); }, 50);
    return true;
  };
  const finish = () => {
    if (g.scr !== 'app' || !isAll() || g.fin) return false;
    g.fin = true; Snd.cue('good'); g.celeb = false;
    ev('finished', {
      doneId: DONE_ID, evaluated: false, outcome: 'success', solved: true, timeUsed: Math.round((Date.now() - g.t0) / 1000),
      interactions: { tries: g.tot, hintsUsed: st.hints },
      learned: ['Direct: y ÷ x stays the same.', 'Inverse: x × y stays the same.', 'If neither stays the same, it is neither.'],
    });
    render(); return true;
  };
  const setLang = (l: any) => { const n = normLang(l); langRef.current = n; setLangState(n); return true; };
  const setParam = (name: string, value: any) => { if (name === 'muted') setSound(!value); if (name === 'lang') setLang(value); return true; };

  // ---------- agent control: the HTML's functions + getState / setLang / setProp / setParam ----------
  const api: Record<string, any> = {
    start, next, hint, check, reset, finish, celebrate: openCeleb, setLang, setProp: setParam, setParam,
    getState: () => { const s = snapshot(); emit({ type: 'state', state: s }); return s; },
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
      try { if (typeof fn === 'function') result = fn.apply(null, m.args || []); } catch (err: any) { result = { error: String(err && err.message) }; }
      emit({ type: 'response', id: m.id, result });
    };
    window.addEventListener('message', onMsg);
    emit({ type: 'ready', toolId: TOOL_ID });
    emit({ type: 'state', state: snapRef.current() });
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => { emit({ type: 'state', state: snapRef.current() }); }, [lang]);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape' && g.celeb) { g.celeb = false; bump(); } };
    document.addEventListener('keydown', on);
    return () => document.removeEventListener('keydown', on);
  }, []);
  useHighlight(rootRef);
  useEffect(() => { st.drop = false; }); // the mini-card's drop animation plays on the commit that placed it, then the flag is spent

  // ---------- panel fit: the kit's zoom-up + the HTML's zoom-down + the #valIn size trick ----------
  const sig = [lang, W, H, g.pv].join('|');
  const viSize = useRef(0);
  useEffect(() => {
    const vi = rootRef.current && (rootRef.current.querySelector('#valIn') as HTMLInputElement | null);
    if (vi) { viSize.current = vi.size; vi.size = Math.max(vi.size, 9); vi.style.flexShrink = '0'; }
  }, [sig, F.roomy]);
  const panelRef = useFitPanel(sig, F.roomy, '');
  useEffect(() => {
    const p = panelRef.current, w = p && (p.firstElementChild as HTMLElement | null);
    const wc: any = (window as any).CSS;
    if (p && w && F.roomy && p.clientHeight && wc && wc.supports && wc.supports('zoom', '1.5') && (parseFloat((w.style as any).zoom) || 1) <= 1.001) {
      const over = () => p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1 || Array.prototype.some.call(w.querySelectorAll('*'), (e: any) => e.scrollWidth > e.clientWidth + 1);
      if (over()) {
        // too long at 1x: zoom down, but never so far that the smallest text drops under 12px
        let mn = 99;
        w.querySelectorAll('*').forEach((e: any) => { if (Array.prototype.some.call(e.childNodes, (n: any) => n.nodeType === 3 && (n.textContent || '').trim())) mn = Math.min(mn, parseFloat(getComputedStyle(e).fontSize) || 99); });
        let zl = Math.min(1, 12 / mn), zh = 1;
        (w.style as any).zoom = String(zl);
        if (!over()) { for (let j = 0; j < 8; j++) { const zm = (zl + zh) / 2; (w.style as any).zoom = String(zm); if (over()) zh = zm; else zl = zm; } }
        (w.style as any).zoom = String(zl);
      }
    }
    const vi = rootRef.current && (rootRef.current.querySelector('#valIn') as HTMLInputElement | null);
    if (vi) { vi.size = viSize.current || vi.size; vi.style.flexShrink = ''; }
  }, [sig, F.roomy]);

  // ---------- board (HTML renderBoard, same geometry) ----------
  const boardRef = useRef<SVGSVGElement>(null);
  const kRef = useRef(1);
  // the HTML measures the board's pixel size at every draw; here it is measured after every commit and the board redrawn only if it moved
  useEffect(() => {
    const b = boardRef.current;
    if (!b) return;
    const r = b.getBoundingClientRect();
    const k = Math.min(r.width / 1000, r.height / 520) || 1;
    if (Math.abs(k - kRef.current) > 0.002) { kRef.current = k; bump(); }
  });
  const sz = (n: number) => Math.max(n, 13 / kRef.current).toFixed(1);
  const T = (key: string, x: number, y: number, s: number, txt: any, o: any = {}) => (
    <text key={key} x={(+x).toFixed(1)} y={(+y).toFixed(1)} fontSize={sz(s)} fontWeight={o.w || 600} fill={o.f || 'var(--ink)'} textAnchor={o.a || 'middle'} dominantBaseline="central">{txt}</text>
  );
  const colX = (n: number, i: number) => { const w = (CX1 - CX0) / n; return CX0 + w * i + w / 2; };
  const rowLab = (key: string, y: number, letter: string, txt: string) => [
    <circle key={key + 'c'} cx={46} cy={y} r={18} fill="var(--primary)" />,
    T(key + 'l', 46, y, 20, letter, { w: 800, f: '#fff' }),
    <rect key={key + 'r'} x={72} y={y - 26} width={180} height={52} rx={10} fill="var(--primary-soft)" />,
    T(key + 't', 162, y, 19, txt, { w: 700, f: 'var(--primary-ink)' }),
  ];
  const testRow = (y: number, reg: string, key: string, lab: string, vals: any[] | null, n: number, target?: number) => {
    if (!vals) {
      return (
        <g key={key + 'row'} data-region={reg}>
          <rect x={20} y={y - 26} width={960} height={52} rx={12} fill="none" stroke="var(--grid)" strokeWidth={2.5} strokeDasharray="8 6" />
          {T('tp', 500, y, 18, t('tapTo', { lab }), { f: 'var(--muted)' })}
        </g>
      );
    }
    const w = (CX1 - CX0) / n - 12, ok = constant(vals.filter((v) => v !== null)) && vals.indexOf(null) < 0;
    const ch: any[] = [
      <rect key="bg" x={20} y={y - 28} width={960} height={56} rx={12} fill="var(--surface)" stroke="var(--line)" strokeWidth={2} />,
      <rect key="lr" x={30} y={y - 22} width={222} height={44} rx={10} fill="var(--primary-soft)" />,
      T('lt', 141, y, 22, lab, { w: 800, f: 'var(--primary-ink)' }),
    ];
    vals.forEach((v, j) => {
      const cx = colX(n, j), twin = v !== null && (target ? same(v, target) : vals.some((u, k) => k !== j && u !== null && same(u, v)));
      const col = v === null ? 'var(--muted)' : twin ? 'var(--good)' : 'var(--bad)';
      ch.push(
        <rect key={'c' + j} x={(cx - w / 2).toFixed(1)} y={y - 22} width={w.toFixed(1)} height={44} rx={9} fill={v === null ? 'var(--bg)' : twin ? 'var(--good-soft)' : 'rgba(214,58,58,.10)'} stroke={col} strokeWidth={2} />,
        T('v' + j, cx, y, 22, v === null ? '?' : fmt3(v), { w: 800, f: col }),
      );
    });
    if (vals.indexOf(null) < 0) ch.push(T('ok', 895, y, 20, t(ok ? 'same' : 'changes'), { w: 800, f: ok ? 'var(--good)' : 'var(--bad)' }));
    return <g key={key + 'row'} data-region={reg}>{ch}</g>;
  };
  const renderBoard = () => {
    const all = isAll(), fill = all || isFill(), c: any = fill ? FCARD : cur();
    const els: any[] = [<rect key="sea" width="1000" height="520" fill="var(--sea)" />];
    for (let i = 1; i < 10; i++) els.push(<line key={'vx' + i} x1={i * 100} y1={0} x2={i * 100} y2={520} stroke="var(--grid)" strokeWidth={2} />);
    for (let i = 1; i < 6; i++) els.push(<line key={'hy' + i} x1={0} y1={i * 90} x2={1000} y2={i * 90} stroke="var(--grid)" strokeWidth={2} />);
    // the card
    const xs: any[] = fill ? FX.slice() : c.xs, ys: any[] = fill ? FY.slice() : c.ys, blank: any[] = [];
    if (fill) BL.forEach((bl, j) => { if (!all && st.fill[j] === null) { (bl.r === 'y' ? ys : xs)[bl.i] = null; blank.push({ r: bl.r, i: bl.i, on: j === st.fi }); } });
    const n = xs.length;
    const dragging = st.drag && st.drag.moved, grab = st.phase === 'test' && !fill;
    const card: any[] = [
      <rect key="sh" x={24} y={18} width={960} height={220} rx={18} fill="rgba(30,32,64,.08)" />,
      <rect key="cd" x={20} y={12} width={960} height={220} rx={18} fill="var(--surface)" stroke="var(--line)" strokeWidth={2} />,
      T('nm', 44, 46, 24, t(c.name), { a: 'start', w: 800 }),
    ];
    if (!fill && st.phase !== 'dir') card.push(T('dl', 800, 46, 18, t('dl_' + dirOf(c)), { a: 'end', f: 'var(--muted)' }));
    ([[108, 'x', c.xn, xs], [172, 'y', c.yn, ys]] as any[]).forEach((r) => {
      card.push(...rowLab(r[1], r[0], r[1], t(r[2])));
      const w = (CX1 - CX0) / n - 12;
      r[3].forEach((v: any, j: number) => {
        const cx = colX(n, j), b = blank.filter((q) => q.r === r[1] && q.i === j)[0], kk = r[1] + j;
        if (b) card.push(
          <rect key={kk + 'b'} x={(cx - w / 2).toFixed(1)} y={r[0] - 26} width={w.toFixed(1)} height={52} rx={10} fill="var(--accent-soft)" stroke="var(--accent)" strokeWidth={b.on ? 4 : 2} strokeDasharray={b.on ? undefined : '6 5'} />,
          T(kk + 'q', cx, r[0], 26, '?', { w: 800, f: 'var(--accent)' }),
        );
        else card.push(
          <rect key={kk + 'b'} x={(cx - w / 2).toFixed(1)} y={r[0] - 26} width={w.toFixed(1)} height={52} rx={10} fill="var(--bg)" stroke="var(--line)" strokeWidth={2} />,
          T(kk + 'v', cx, r[0], 26, fmt3(v), { w: 800 }),
        );
      });
    });
    if (!fill) {
      const on = st.phase === 'test' || st.phase === 'done';
      ([['div', 'y ÷ x', 70], ['mul', 'x × y', 150]] as any[]).forEach((q) => {
        const p = (st.tests as any)[q[0]];
        const ex: any = on ? { 'data-action': 'test', 'data-v': q[0] } : { opacity: '.4' };
        card.push(
          <g key={'tb' + q[0]} {...ex} role="button" aria-label={t('testAria', { lab: q[1] })}>
            <rect x={826} y={q[2]} width={138} height={66} rx={14} fill={p ? 'var(--primary)' : 'var(--surface)'} stroke="var(--primary)" strokeWidth={3} />
            {T('tl', 895, q[2] + 33, 24, q[1], { w: 800, f: p ? '#fff' : 'var(--primary)' })}
          </g>,
        );
      });
    }
    els.push(<g key="card" data-region={fill ? 'fill_table' : 'card'} opacity={dragging ? '.35' : undefined} className={grab ? 'grab' : undefined}>{card}</g>);
    // test rows
    if (fill) {
      els.push(testRow(300, 'product_row', 'mul', 'x × y', xs.map((x, j) => (x === null || ys[j] === null ? null : x * ys[j])), n, 144));
      els.push(<rect key="slab" x={200} y={388} width={600} height={84} rx={20} fill="var(--slab)" stroke="var(--slabS)" strokeWidth={3} />, T('slabt', 500, 430, 24, t('slab'), { w: 800, f: 'var(--warn)' }));
    } else {
      els.push(testRow(270, 'quotient_row', 'div', 'y ÷ x', st.tests.div ? quos(c) : null, n));
      els.push(testRow(330, 'product_row', 'mul', 'x × y', st.tests.mul ? prods(c) : null, n));
      // bins
      const live = st.phase === 'test';
      els.push(
        <g key="bins" data-region="bins">
          {BINS.map((k, j) => {
            const B = BIN[k], x = BINX[j], hot = st.hover === k || st.flash === k, win = st.phase === 'done' && st.bin === k, mine = st.placed.filter((p: any) => p.bin === k);
            const ex: any = {};
            if (live) { ex['data-action'] = 'bin'; ex['data-v'] = k; ex.role = 'button'; ex['aria-label'] = t('binAria', { bin: t(B.n) }); }
            if (!(live || win)) ex.opacity = st.phase === 'done' ? '.3' : '.6';
            const cap = +sz(17) * 0.56 * t(B.cap).length > BINW - 24 ? t(B.sh) : t(B.cap);
            const mw = mine.length * 44 - 10, mx = x + BINW / 2 - mw / 2;
            return (
              <g key={k} {...ex}>
                <rect x={x} y={372} width={BINW} height={140} rx={16} fill={win ? 'var(--good-soft)' : B.s} stroke={st.flash === k ? 'var(--bad)' : win ? 'var(--good)' : B.c} strokeWidth={hot || win ? 6 : 3} />
                {T('n', x + BINW / 2, 400, 26, t(B.n), { w: 800, f: win ? 'var(--good)' : B.c })}
                {T('c', x + BINW / 2, 432, 17, cap, { f: 'var(--muted)' })}
                {mine.map((p: any, q: number) => {
                  const last = st.phase === 'done' && q === mine.length - 1 && p.card === cardNo(), px = mx + q * 44;
                  return (
                    <g key={q} className={'pc' + (last && st.drop ? ' drop' : '')}>
                      <rect x={px} y={452} width={34} height={44} rx={6} fill="var(--surface)" stroke={last ? 'var(--accent)' : B.c} strokeWidth={last ? 4 : 2.5} />
                      <path d={'M' + (px + 8) + ' 466h18M' + (px + 8) + ' 476h18M' + (px + 8) + ' 486h12'} stroke={B.c} strokeWidth={3} strokeLinecap="round" />
                    </g>
                  );
                })}
              </g>
            );
          })}
        </g>,
      );
      if (dragging) els.push(
        <g key="ghost" transform={'translate(' + st.drag.x.toFixed(1) + ' ' + st.drag.y.toFixed(1) + ')'} pointerEvents="none">
          <rect x={-120} y={-36} width={240} height={72} rx={16} fill="var(--surface)" stroke="var(--accent)" strokeWidth={4} />
          {T('gn', 0, 0, 22, t(c.name), { w: 800 })}
        </g>,
      );
    }
    return els;
  };

  // ---------- drag the card into a bin (HTML logic: pointer capture on the board, 10-unit move threshold, keys 1/2/3) ----------
  const pt = (e: any): [number, number] => {
    const b = boardRef.current as SVGSVGElement, p = b.createSVGPoint();
    p.x = e.clientX; p.y = e.clientY;
    const m = b.getScreenCTM();
    if (!m) return [0, 0];
    const q = p.matrixTransform(m.inverse());
    return [q.x, q.y];
  };
  const binAt = (p: number[]) => { if (p[1] < 372 || p[1] > 512) return null; for (let j = 0; j < 3; j++) if (p[0] >= BINX[j] && p[0] <= BINX[j] + BINW) return BINS[j]; return null; };
  const boardDown = (p: number[]) => {
    if (st.phase !== 'test' || isFill() || p[0] < 20 || p[0] > 820 || p[1] < 12 || p[1] > 232) return false;
    st.drag = { x: p[0], y: p[1], x0: p[0], y0: p[1], moved: false }; st.hover = null; return true;
  };
  const boardMove = (p: number[]) => {
    const d = st.drag; if (!d) return;
    d.x = p[0]; d.y = p[1]; if (Math.hypot(d.x - d.x0, d.y - d.y0) > 10) d.moved = true;
    const h = binAt(p);
    if (d.moved) { if (h !== st.hover) Snd.cue('click'); st.hover = h; bump(); }
  };
  const boardUp = (cancel: boolean) => {
    const d = st.drag, h = st.hover; st.drag = null; st.hover = null;
    if (!cancel && d && d.moved && h) place(h); else bump();
  };
  const boardKey = (e: any) => {
    if (st.phase !== 'test' || isFill()) return false;
    const k = ({ '1': 'direct', '2': 'inverse', '3': 'neither' } as any)[e.key];
    if (k) { place(k); return true; }
    return false;
  };
  const endDrag = (cancel: boolean) => { if (!g.dragging) return; g.dragging = false; boardUp(cancel); push(); };
  const boardProps: any = {
    onPointerDown: (e: any) => {
      if (g.scr !== 'app' || isAll()) return;
      if (boardDown(pt(e))) { g.dragging = true; try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} e.preventDefault(); }
    },
    onPointerMove: (e: any) => { if (g.dragging) boardMove(pt(e)); },
    onPointerUp: () => endDrag(false),
    onPointerCancel: () => endDrag(true),
    onKeyDown: (e: any) => { if (g.scr === 'app' && !isAll() && boardKey(e)) { e.preventDefault(); push(); } },
  };


  // ---------- render ----------
  const app = g.scr === 'app';
  const all = isAll();
  const can = !all && canNext();
  const gi = all ? STEPS.length : st.g;
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', W <= 1000 && 'w1000', W <= 300 && 'w300'].filter(Boolean).join(' ');
  const bt = (a: string, v: string, txt: string) => <button className="btn" type="button" data-action={a} data-v={v}>{txt}</button>;
  const fbEl = (f: any, k: string) => f.kind === 'hint'
    ? <div key={k} className="hint"><b>{t('hintLbl')}</b>{' '}{rich(f.text())}</div>
    : <div key={k} className={'fb ' + f.kind}>{rich(f.text())}</div>;
  const panelCard = () => {
    if (isFill()) {
      const bl = BL[st.fi];
      return (
        <>
          <h2>{t('Fill in the table')}</h2>
          <p className="prompt">{R('fillP1')}</p>
          {st.phase === 'fill' && (
            <>
              <p className="prompt">{R('fillFind', { r: bl.r, o: bl.r === 'y' ? 'x' : 'y', kn: fmt(bl.r === 'y' ? FX[bl.i] : FY[bl.i]) })}</p>
              <div className="entry">
                <input id="valIn" type="text" inputMode="decimal" autoComplete="off" size={Math.max(3, String(st.typed || '').length + 1)} aria-label={t('ansAria')} value={st.typed}
                  onChange={(e) => { st.typed = e.target.value; bump(); }}
                  onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); act('fill'); } }} />
                <button className="btn accent" type="button" data-action="fill">{t('check')}</button>
              </div>
            </>
          )}
        </>
      );
    }
    const c = cur();
    return (
      <>
        <h2>{t(c.name)}</h2>
        <p className="prompt">{R(c.story)}</p>
        {st.phase === 'dir' && (
          <>
            <p className="prompt">{R('dirQ')}</p>
            <div className="brow" data-region="direction_buttons">{bt('dir', 'grows', t('Grows ↑'))}{bt('dir', 'shrinks', t('Shrinks ↓'))}{bt('dir', 'neither', t('Neither'))}</div>
          </>
        )}
        {st.phase === 'guess' && (
          <>
            <p className="prompt">{R('guessQ')}</p>
            <div className="brow">{BINS.map((k) => <React.Fragment key={k}>{bt('guess', k, t(BIN[k].n))}</React.Fragment>)}</div>
          </>
        )}
        {st.phase === 'test' && <p className="note">{R('note')}</p>}
      </>
    );
  };
  const panelBody = all ? (
    <>
      <h2>{t('allH2')}</h2>
      <p className="prompt">{R('allP')}</p>
      {g.fin && <div className="fb good">{R('finMsg')}</div>}
    </>
  ) : (
    <>
      <div className="kick">{t('kick', { n: st.g + 1, m: STEPS.length, name: t(STEPS[st.g]) })}</div>
      {panelCard()}
      {st.fb && fbEl(st.fb, 'fb')}
      {st.fb && st.fb.extra && fbEl(st.fb.extra, 'ex')}
    </>
  );
  const onRootClick = (e: React.MouseEvent) => {
    const b = (e.target as Element).closest('[data-action]') as HTMLElement | null;
    if (!b || b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-action') as string, v = b.getAttribute('data-v') || undefined;
    if (a === 'primary') { if (isAll()) openCeleb(); else next(); }
    else if (a === 'reset') reset();
    else if (a === 'hint') hint();
    else if (a === 'check') { if (canCheck()) check(); }
    else act(a, v);
  };
  const art = startArt();
  const SF: any = { fontFamily: FONT, textAnchor: 'middle', dominantBaseline: 'central', fontWeight: 800 };

  return (
    <div
      ref={rootRef}
      className={cls}
      onClick={onRootClick}
      style={{
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch', position: 'relative', fontFamily: FONT, lineHeight: 'normal',
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px', ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{CSS + TOOL_CSS}</style>
      <div className={'app' + (app ? '' : ' at-start')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {app && STEPS.map((n, i) => {
                const d = i < gi || all;
                return <li key={i} className={i === gi && !all ? 'cur' : d ? 'done' : ''}><b>{d ? '✓' : i + 1}</b><span>{t(n)}</span></li>;
              })}
            </ol>
            <button className="ibtn" id="sndBtn" type="button" aria-label={t(sndOn ? 'soundOn' : 'soundOff')} aria-pressed={sndOn} title={t(sndOn ? 'soundOn' : 'soundOff')}
              onClick={() => { const nv = !soundRef.current; setSound(nv); if (nv && !mutedRef.current) Snd.cue('click'); }}>{sndOn ? SPK_ON : SPK_OFF}</button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('start')} hidden={app}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art">
              <svg id="sart" viewBox="0 0 360 340" role="img" aria-label={t('startAria')}>
                <rect width="360" height="340" rx="16" fill="#DCEAF7" />
                <rect x="24" y="22" width="312" height="150" rx="16" fill="#fff" stroke="#E1E3F1" strokeWidth="2" />
                {[0, 1, 2, 3].map((i) => (
                  <React.Fragment key={i}>
                    <rect x={48 + i * 70} y="40" width="60" height="44" rx="8" fill="#F4F5FB" stroke="#E1E3F1" strokeWidth="2" />
                    <text x={78 + i * 70} y="62" fontSize="20" fill="#1E2040" {...SF}>{art.X[i]}</text>
                    <rect x={48 + i * 70} y="94" width="60" height="44" rx="8" fill="#F4F5FB" stroke="#E1E3F1" strokeWidth="2" />
                    <text x={78 + i * 70} y="116" fontSize="20" fill="#1E2040" {...SF}>{art.Y[i]}</text>
                    <text x={78 + i * 70} y="156" fontSize="15" fill="#1E9E62" {...SF}>800</text>
                  </React.Fragment>
                ))}
                {[0, 1, 2].map((i) => (
                  <React.Fragment key={i}>
                    <rect x={18 + i * 110} y="230" width="104" height="90" rx="12" fill={art.bc[i][1]} stroke={art.bc[i][0]} strokeWidth="3" />
                    <text x={70 + i * 110} y="256" fontSize="17" fill={art.bc[i][0]} {...SF}>{t(art.bc[i][2])}</text>
                  </React.Fragment>
                ))}
                <path d="M180 176 C 200 196, 190 214, 180 236" fill="none" stroke="#FF7212" strokeWidth="4" strokeDasharray="7 6" />
                <path d="M170 228 l10 12 10-12" fill="none" stroke="#FF7212" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="150" y="266" width="40" height="44" rx="6" fill="#fff" stroke="#2F7BD6" strokeWidth="3" />
              </svg>
            </div>
            <p className="s-tag">{t('startTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={start}>{t('start')}</button>
          </div>
        </section>

        <main id="main" hidden={!app}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef}>
            <div className="pin">{app && panelBody}</div>
          </aside>
          <div className="stage">
            <svg id="board" ref={boardRef} tabIndex={0} viewBox="0 0 1000 520" preserveAspectRatio="xMidYMid meet" role="img" aria-label={t('boardAria')} {...boardProps}>
              <g id="scene">{app && renderBoard()}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={!app}>
          <button className={'btn primary' + ((all ? !g.fin : can) ? ' nudge' : '')} data-action="primary" id="primaryBtn" type="button" aria-disabled={all ? (g.fin ? 'true' : 'false') : can ? 'false' : 'true'}>
            <span className="tx" id="primaryTx">{all ? t(g.fin ? 'finished' : 'finish') : t('next')}</span>
          </button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" aria-label={t('hint')} aria-disabled={all || can ? 'true' : 'false'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className="btn check" data-action="check" id="checkBtn" type="button" aria-label={t('check')} aria-disabled={g.ck ? 'false' : 'true'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3 3 7-7" /></svg>
            <span className="tx">{t('check')}</span>
          </button>
          <button className="btn" data-action="reset" type="button" aria-label={t('reset')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg>
            <span className="tx">{t('reset')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!g.celeb} role="dialog" aria-modal="true" aria-labelledby="cTitle" style={{ position: 'absolute', willChange: 'transform' }}>
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">
            {g.celeb && Array.from({ length: 26 }, (_, i) => (
              <i key={i} style={{ left: (i * 37) % 100 + '%', background: CONFETTI[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />
            ))}
          </div>
          <div className="band">
            <div className="badge2"><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg></div>
            <div><h2 id="cTitle">{t('wellDone')}</h2><p>{t('finAll')}</p></div>
          </div>
          <p className="msg">{t('cMsg')}</p>
          <ul className="recap" id="cRecap">
            {g.recap.map((w: any, i: number) => <li key={i}><b>✓</b>{w.fill ? t('recapFill') : t(w.n) + ' → ' + t(w.b)}</li>)}
          </ul>
          <p className="tag">{t('cTag')}</p>
          <button className="btn primary" id="celebFinish" type="button" onClick={finish}>{t('finish')}</button>
        </div>
      </div>
    </div>
  );
}
export default Tool;
