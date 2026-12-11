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
// Shop Counter (Pattern A): the cost price is the line everything is measured from. The AI drives a money stack against a paid line.

const TOOL_ID = 'M3.S12.T12.C127.2D1';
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

// ======================= the tool: Shop Counter (Pattern A, the AI drives) =======================
// Eleven beats = the plan's eight teaching steps, with step 3 split ask/answer/answer, step 4 and step 6 split ask/answer.
// The paid line always sits at the same height above the counter; a stack is drawn at height (sp / cp) x that.
// Every beat's board is a pure function of the beat index (beatScene); the AI verbs edit the scene off-script.
const BEAT_IDS = ['line', 'stack', 'ask_above', 'above', 'percent', 'ask_whole', 'wholesale', 'short', 'ask_back', 'back', 'trap'];
const STEP_OF = [1, 2, 3, 3, 3, 4, 4, 5, 6, 7, 8];
const LAST = BEAT_IDS.length - 1;
// educator request: every question the AI asks gets options to tap. One try per beat, then the right option is shown.
// Right ids = what the reveal beat shows (beat 3 ₹130, beat 4 43.33%, beat 6 18.58%, beat 9 ₹40); u = how a label is drawn.
const OPTS: Record<number, { ids: string[]; right: string; u: '₹' | '%' }> = {
  2: { ids: ['430', '130', '730'], right: '130', u: '₹' },
  3: { ids: ['30.23', '143.33', '43.33'], right: '43.33', u: '%' },
  5: { ids: ['18.58', '15.67', '118.58'], right: '18.58', u: '%' },
  8: { ids: ['37.5', '40', '62.5'], right: '40', u: '₹' },
};
type Scene = { cp: number; sp: number; hidden: boolean; given: number | null; tag: boolean; ptr: boolean; bands: number; trap: boolean };
const SC0: Scene = { cp: 300, sp: 0, hidden: false, given: null, tag: false, ptr: false, bands: 0, trap: false };
const beatScene = (i: number): Scene => {
  const b: Scene = { ...SC0 };
  if (i >= 1 && i <= 4) b.sp = 430;
  if (i === 3) b.tag = true;
  if (i === 4) { b.tag = true; b.ptr = true; }
  if (i === 5 || i === 6) { b.cp = 253; b.sp = 300; }
  if (i === 6) { b.tag = true; b.ptr = true; }
  if (i === 7) { b.cp = 350; b.sp = 300; b.tag = true; b.ptr = true; }
  if (i >= 8) { b.cp = 40; b.sp = 50; b.given = 25; }
  if (i === 8) b.hidden = true;
  if (i >= 9) { b.tag = true; b.ptr = true; b.bands = 5; }
  if (i === 10) b.trap = true;
  return b;
};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const r2 = (v: number) => Math.round(v * 100) / 100;
const nf = (v: number) => r2(v).toLocaleString('en-IN', { maximumFractionDigits: 2 });
// money: ₹ + Indian grouping, Latin digits; paise shown as two decimals (₹0.40, ₹37.50)
const rs = (v: number) => {
  const x = r2(v);
  return '₹' + (Number.isInteger(x) ? x.toLocaleString('en-IN') : x.toLocaleString('en-IN', { minimumFractionDigits: 2, maximumFractionDigits: 2 }));
};
const sgn = (v: number) => (v < 0 ? '−' : '+') + nf(Math.abs(v)) + '%';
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
const Cross = () => (
  <svg viewBox="0 0 16 16" width="0.95em" height="0.95em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" aria-hidden="true">
    <path d="M4 4 12 12M12 4 4 12" />
  </svg>
);
const CONF = ['#4A4DC9', '#FF7212', '#F2A93B', '#1E9E62', '#3E7CC0', '#FC9145'];
const RULER = [0.75, 0.9, 1, 1.1, 1.25, 1.5];

const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Shop Counter', hi: 'दुकान का काउंटर', gu: 'દુકાનનું કાઉન્ટર' },
  startTag: { en: 'Everything is measured from the paid line.', hi: 'सब कुछ खरीद की रेखा से नापा जाता है।', gu: 'બધું ખરીદની રેખાથી મપાય છે.' },
  startArt: { en: 'A money stack on a shop counter, with the paid line on the wall', hi: 'दुकान के काउंटर पर पैसों का ढेर, दीवार पर खरीद की रेखा', gu: 'દુકાનના કાઉન્ટર પર પૈસાનો ઢગલો, દીવાલ પર ખરીદની રેખા' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  fin: { en: 'Finish', hi: 'पूरा करो', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished', hi: 'पूरा हुआ', gu: 'પૂર્ણ થયું' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  kick: { en: 'Step {i} of {n}', hi: 'चरण {i} / {n}', gu: 'પગલું {i} / {n}' },
  n0: { en: 'The paid line', hi: 'खरीद की रेखा', gu: 'ખરીદની રેખા' },
  n1: { en: 'Sold for ₹430', hi: '₹430 में बेचा', gu: '₹430 માં વેચ્યું' },
  n2: { en: 'How much above?', hi: 'कितना ऊपर?', gu: 'કેટલું ઉપર?' },
  n3: { en: '₹130 above', hi: '₹130 ऊपर', gu: '₹130 ઉપર' },
  n4: { en: 'Read the scale', hi: 'पैमाना पढ़ो', gu: 'માપપટ્ટી વાંચો' },
  n5: { en: 'The wholesaler', hi: 'थोक व्यापारी', gu: 'જથ્થાબંધ વેપારી' },
  n6: { en: 'His profit', hi: 'उसका लाभ', gu: 'તેનો નફો' },
  n7: { en: 'Falls short', hi: 'कम पड़ा', gu: 'ઓછું પડ્યું' },
  n8: { en: 'Hide the line', hi: 'रेखा छिपाओ', gu: 'રેખા છુપાવો' },
  n9: { en: 'Work backwards', hi: 'उल्टा चलो', gu: 'ઊલટું ચાલો' },
  n10: { en: 'The trap', hi: 'जाल', gu: 'જાળ' },
  p0: {
    en: 'This line is what the shopkeeper paid. ₹300. Everything gets measured from here.',
    hi: 'यह रेखा वह है जो दुकानदार ने चुकाया। ₹300। सब कुछ यहीं से नापा जाता है।',
    gu: 'આ રેખા એ છે જે દુકાનદારે ચૂકવ્યું. ₹300. બધું અહીંથી જ મપાય છે.',
  },
  p1: { en: 'He sold it for ₹430. Look, it clears the line.', hi: 'उसने इसे ₹430 में बेचा। देखो, ढेर रेखा के पार है।', gu: 'તેણે તે ₹430 માં વેચ્યું. જુઓ, ઢગલો રેખાની પાર છે.' },
  p2: { en: 'Paid ₹300. Sold for ₹430.', hi: 'चुकाए ₹300। बेचा ₹430 में।', gu: 'ચૂકવ્યા ₹300. વેચ્યું ₹430 માં.' },
  q2: { en: 'How much is sticking up above the line?', hi: 'रेखा के ऊपर कितना निकला हुआ है?', gu: 'રેખાની ઉપર કેટલું નીકળેલું છે?' },
  p3: { en: '₹130 is sticking up above the line.', hi: 'रेखा के ऊपर ₹130 निकला हुआ है।', gu: 'રેખાની ઉપર ₹130 નીકળેલા છે.' },
  q3: { en: 'And 130 compared to 300 is…?', hi: 'और 300 की तुलना में 130 है…?', gu: 'અને 300 ની સરખામણીમાં 130 છે…?' },
  p4: { en: 'The side scale reads 43.33% above the line.', hi: 'बगल का पैमाना रेखा से 43.33% ऊपर दिखाता है।', gu: 'બાજુની માપપટ્ટી રેખાથી 43.33% ઉપર બતાવે છે.' },
  p5: { en: 'Now the wholesaler. He paid ₹253 and sold for ₹300.', hi: 'अब थोक व्यापारी। उसने ₹253 चुकाए और ₹300 में बेचा।', gu: 'હવે જથ્થાબંધ વેપારી. તેણે ₹253 ચૂકવ્યા અને ₹300 માં વેચ્યું.' },
  q5: { en: 'You tell me where the line goes and what comes out.', hi: 'तुम बताओ, रेखा कहाँ जाएगी और क्या निकलेगा।', gu: 'તમે કહો, રેખા ક્યાં જશે અને શું નીકળશે.' },
  p6: { en: 'The line goes at ₹253. ₹47 sticks up: 18.58% profit.', hi: 'रेखा ₹253 पर। ₹47 ऊपर निकला: 18.58% लाभ।', gu: 'રેખા ₹253 પર. ₹47 ઉપર નીકળ્યા: 18.58% નફો.' },
  p7: {
    en: 'Raghu’s rice. The stack does not reach the line. ₹50 missing: a 14.29% loss.',
    hi: 'रघु का चावल। ढेर रेखा तक नहीं पहुँचता। ₹50 कम: 14.29% हानि।',
    gu: 'રઘુના ચોખા. ઢગલો રેખા સુધી પહોંચતો નથી. ₹50 ઓછા: 14.29% ખોટ.',
  },
  p8: {
    en: 'Now work backwards. He sold crayons at ₹50 and made 25% profit.',
    hi: 'अब उल्टा चलो। उसने क्रेयॉन ₹50 में बेचे और 25% लाभ कमाया।',
    gu: 'હવે ઊલટું ચાલો. તેણે ક્રેયોન ₹50 માં વેચ્યા અને 25% નફો કર્યો.',
  },
  q8: { en: 'What did he pay?', hi: 'उसने कितना चुकाया था?', gu: 'તેણે કેટલું ચૂકવ્યું હતું?' },
  p9: {
    en: 'If 125% is ₹50, then 1% is ₹0.40, so 100% is ₹40. The line goes at ₹40.',
    hi: 'अगर 125% = ₹50, तो 1% = ₹0.40, तो 100% = ₹40। रेखा ₹40 पर आती है।',
    gu: 'જો 125% = ₹50, તો 1% = ₹0.40, તો 100% = ₹40. રેખા ₹40 પર આવે છે.',
  },
  p10: {
    en: 'The wrong answer people give is 50 minus 25% of 50, ₹37.50. That takes the percentage off the selling price. But the profit was never measured from there.',
    hi: 'लोग गलत उत्तर देते हैं: 50 में से 50 का 25% घटाओ, ₹37.50। यह प्रतिशत बिक्री मूल्य से घटाता है। पर लाभ कभी वहाँ से नापा ही नहीं गया था।',
    gu: 'લોકો ખોટો જવાબ આપે છે: 50 માંથી 50 ના 25% બાદ કરો, ₹37.50. આ ટકા વેચાણ કિંમતમાંથી બાદ કરે છે. પણ નફો ક્યારેય ત્યાંથી મપાયો જ નહોતો.',
  },
  offH: { en: 'The AI’s own numbers', hi: 'AI की अपनी संख्याएँ', gu: 'AI ની પોતાની સંખ્યાઓ' },
  offLine: { en: 'Paid {c}. Sold for {s}.', hi: 'चुकाए {c}। बेचा {s} में।', gu: 'ચૂકવ્યા {c}. વેચ્યું {s} માં.' },
  offPaid: { en: 'Paid {c}.', hi: 'चुकाए {c}।', gu: 'ચૂકવ્યા {c}.' },
  offHide: { en: 'Sold for {s}, that is {p}% of what he paid.', hi: '{s} में बेचा, यह चुकाए का {p}% है।', gu: '{s} માં વેચ્યું, તે ચૂકવેલાના {p}% છે.' },
  paid1: { en: 'WHAT I PAID', hi: 'मैंने जो चुकाया', gu: 'મેં જે ચૂકવ્યું' },
  paid2: { en: '100% · {c}', hi: '100% · {c}', gu: '100% · {c}' },
  short: { en: '{v} short', hi: '{v} कम', gu: '{v} ઓછા' },
  tagA: { en: 'this is {p}%', hi: 'यह {p}% है', gu: 'આ {p}% છે' },
  tagB: { en: 'of what I paid', hi: 'मेरे चुकाए का', gu: 'મેં ચૂકવેલાના' },
  tagFull: { en: 'this is {p}% of what I paid', hi: 'यह मेरे चुकाए का {p}% है', gu: 'આ મેં ચૂકવેલાના {p}% છે' },
  profit: { en: 'Profit: {p}', hi: 'लाभ: {p}', gu: 'નફો: {p}' },
  loss: { en: 'Loss: {p}', hi: 'हानि: {p}', gu: 'ખોટ: {p}' },
  even: { en: 'No profit, no loss', hi: 'न लाभ, न हानि', gu: 'ન નફો, ન ખોટ' },
  paidIs: { en: 'He paid {c}', hi: 'उसने {c} चुकाए', gu: 'તેણે {c} ચૂકવ્યા' },
  of: { en: 'of', hi: 'का', gu: 'ના' },
  wrongH: { en: 'Wrong way', hi: 'गलत तरीका', gu: 'ખોટી રીત' },
  rightH: { en: 'Right way', hi: 'सही तरीका', gu: 'સાચી રીત' },
  wrongEq: { en: '{s} − {p}% of {s} =', hi: '{s} − {s} का {p}% =', gu: '{s} − {s} ના {p}% =' },
  rightEq: { en: '{q}% = {s}, so 100% = {c}', hi: '{q}% = {s}, तो 100% = {c}', gu: '{q}% = {s}, તો 100% = {c}' },
  boardAria: { en: 'Shop counter. {a}', hi: 'दुकान का काउंटर। {a}', gu: 'દુકાનનું કાઉન્ટર. {a}' },
  c_title: { en: 'Measured from the line!', hi: 'रेखा से नापा!', gu: 'રેખાથી માપ્યું!' },
  c_sub: { en: 'What he paid is always 100%.', hi: 'जो चुकाया, वह हमेशा 100% है।', gu: 'જે ચૂકવ્યું, તે હંમેશા 100% છે.' },
  c_msg: {
    en: 'Profit sticks up above the paid line, loss falls short of it. Both are measured from what he paid, never from the selling price.',
    hi: 'लाभ खरीद की रेखा के ऊपर निकलता है, हानि उससे कम पड़ती है। दोनों चुकाए गए से नापे जाते हैं, बिक्री मूल्य से कभी नहीं।',
    gu: 'નફો ખરીદની રેખાની ઉપર નીકળે છે, ખોટ તેનાથી ઓછી પડે છે. બંને ચૂકવેલામાંથી મપાય છે, વેચાણ કિંમતમાંથી ક્યારેય નહીં.',
  },
  c_tag: { en: 'Cost price = 100%', hi: 'क्रय मूल्य = 100%', gu: 'ખરીદ કિંમત = 100%' },
  r1: { en: '{s} on {c}: {p}', hi: '{c} पर {s}: {p}', gu: '{c} પર {s}: {p}' },
  r4: { en: '125% = ₹50, so 100% = ₹40', hi: '125% = ₹50, तो 100% = ₹40', gu: '125% = ₹50, તો 100% = ₹40' },
  fb2ok: { en: 'Right! 430 − 300 = ₹130.', hi: 'सही! 430 − 300 = ₹130।', gu: 'સાચું! 430 − 300 = ₹130.' },
  fb2no: { en: 'Not quite. The answer is ₹130: 430 − 300 = 130.', hi: 'पूरी तरह नहीं। सही उत्तर ₹130 है: 430 − 300 = 130।', gu: 'બરાબર નથી. સાચો જવાબ ₹130 છે: 430 − 300 = 130.' },
  fb3ok: { en: 'Right! 130 ÷ 300 × 100 = 43.33%.', hi: 'सही! 130 ÷ 300 × 100 = 43.33%।', gu: 'સાચું! 130 ÷ 300 × 100 = 43.33%.' },
  fb3no: { en: 'Not quite. The answer is 43.33%: 130 ÷ 300 × 100.', hi: 'पूरी तरह नहीं। सही उत्तर 43.33% है: 130 ÷ 300 × 100।', gu: 'બરાબર નથી. સાચો જવાબ 43.33% છે: 130 ÷ 300 × 100.' },
  fb5ok: { en: 'Right! Line at ₹253: 47 ÷ 253 × 100 = 18.58%.', hi: 'सही! रेखा ₹253 पर: 47 ÷ 253 × 100 = 18.58%।', gu: 'સાચું! રેખા ₹253 પર: 47 ÷ 253 × 100 = 18.58%.' },
  fb5no: {
    en: 'Not quite. The answer is 18.58%: line at ₹253, 47 ÷ 253 × 100.',
    hi: 'पूरी तरह नहीं। सही उत्तर 18.58% है: रेखा ₹253 पर, 47 ÷ 253 × 100।',
    gu: 'બરાબર નથી. સાચો જવાબ 18.58% છે: રેખા ₹253 પર, 47 ÷ 253 × 100.',
  },
  fb8ok: { en: 'Right! 125% = ₹50, so 100% = ₹40.', hi: 'सही! 125% = ₹50, तो 100% = ₹40।', gu: 'સાચું! 125% = ₹50, તો 100% = ₹40.' },
  fb8no: { en: 'Not quite. The answer is ₹40: 125% = ₹50, so 100% = ₹40.', hi: 'पूरी तरह नहीं। सही उत्तर ₹40 है: 125% = ₹50, तो 100% = ₹40।', gu: 'બરાબર નથી. સાચો જવાબ ₹40 છે: 125% = ₹50, તો 100% = ₹40.' },
};

const TOOL_CSS = `
:where(.tp){--part:#F2A93B;--part-soft:#FDEBCB;--part-ink:#7A4A00;--fillb:#3E7CC0;--wall:#EEF4FA;--wood:#B98A62;--wood-top:#D8B48C;--wood-ink:#7A5536}
:where(.tp) .app{grid-template-columns:minmax(0,1fr)}
:where(.tp) .celeb{position:absolute}
:where(.tp.short.land) main{grid-template-columns:minmax(0,1fr) minmax(260px,34%)}
:where(.tp) .steps li:not(.cur) span{display:none}
:where(.tp) .steps li:not(.cur){padding:2px}
:where(.tp.mid) .steps li span{display:none}
:where(.tp.portrait) .ttl{display:none}
:where(.tp.portrait) .steps{gap:2px}
:where(.tp.portrait) .steps li{padding:0}
:where(.tp.portrait) .steps li b{width:20px;height:20px}
:where(.tp) .panel .pin{flex-shrink:0}
:where(.tp) .panel .pin>*{flex-shrink:0}
:where(.tp) .panel h2{white-space:nowrap}
:where(.tp) .result{grid-template-columns:minmax(0,1fr)}
:where(.tp) .result .calc{white-space:nowrap;min-width:0}
:where(.tp.short) .result .calc{font-size:16px}
:where(.tp) .trapcard{margin-top:10px;border-radius:12px;border:1.5px solid var(--grid);background:#fff;padding:8px 12px;display:grid;gap:6px}
:where(.tp) .trapcard .tr{display:flex;align-items:baseline;gap:8px;flex-wrap:wrap;font-size:15px;line-height:1.35}
:where(.tp) .trapcard .tr b{display:inline-flex;align-items:center;gap:4px;white-space:nowrap;font-size:13px}
:where(.tp) .trapcard .tr.w b{color:var(--bad)}
:where(.tp) .trapcard .tr.ok b{color:var(--good)}
:where(.tp) .trapcard s{background:var(--warn-soft);color:var(--ink);text-decoration-color:var(--bad);text-decoration-thickness:2px;padding:0 4px;border-radius:4px;white-space:nowrap}
:where(.tp) .trapcard .eq{white-space:nowrap}
:where(.tp.short) .trapcard{margin-top:6px;padding:4px 10px;gap:2px}
:where(.tp.short) .trapcard .tr{line-height:1.25;row-gap:0}
:where(.tp) .ccard .recap{grid-template-columns:1fr 1fr}
:where(.tp) .ccard .recap.one{grid-template-columns:1fr}
:where(.tp) .panel .opts,:where(.tp) .panel .fb{margin-top:8px}
:where(.tp.short) .panel .opts,:where(.tp.short) .panel .fb{margin-top:0}
:where(.tp) .panel .opts{grid-template-columns:repeat(3,minmax(0,1fr))}
:where(.tp) .panel .opt{text-align:center;white-space:nowrap}
:where(.tp.short) .panel .opt{padding:5px 6px}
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

  // one mutable model; bump() re-renders. rd = the stack height on screen, in "paid lines" (tweened).
  const S = useRef<any>({ screen: 'start', beat: 0, sc: beatScene(0), pick: null, answers: {}, off: false, settled: true, rd: 0, celeb: false, finished: false });
  const tm = useRef<any>(null);
  const raf = useRef<any>(null);
  const focusTm = useRef<any>(null);
  const celebBtnRef = useRef<HTMLButtonElement | null>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(focusTm.current); cancelAnimationFrame(raf.current); }, []);

  // ---------- derived numbers ----------
  const derive = (sc: Scene) => {
    const diff = sc.sp - sc.cp;
    const pct = sc.cp ? (diff * 100) / sc.cp : 0;
    const kind = !sc.sp ? null : Math.abs(diff) < 0.005 ? 'even' : diff > 0 ? 'profit' : 'loss';
    return { diff, pct, kind, ratio: sc.cp ? sc.sp / sc.cp : 0 };
  };
  const canNext = () => {
    const s = S.current;
    return s.screen === 'app' && !s.celeb && !s.finished && s.settled;
  };
  const snapshot = () => {
    const s = S.current, sc: Scene = s.sc;
    const d = derive(sc);
    const shown = sc.sp > 0 && !sc.hidden;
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
      settled: s.settled,
      lang: langRef.current,
      offScript: s.off,
      costPrice: sc.hidden ? null : sc.cp,
      sellingPrice: sc.sp || null,
      lineHidden: sc.hidden,
      givenPercent: sc.given,
      difference: shown && sc.tag ? r2(d.diff) : null,
      kind: shown && sc.tag ? d.kind : null,
      percent: shown && sc.ptr ? r2(d.pct) : null,
      pieces: sc.bands || null,
      trapShown: sc.trap,
      trapAnswer: sc.trap && sc.given != null ? r2((sc.sp * (100 - sc.given)) / 100) : null,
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

  // ---------- the stack tween (JS, so geometry never goes through a framer transform) ----------
  const growTo = (to: number, done: () => void) => {
    const s = S.current;
    cancelAnimationFrame(raf.current);
    const from = s.rd;
    if (reduceMotion() || Math.abs(to - from) < 1e-3) { s.rd = to; done(); return; }
    const t0 = performance.now(), dur = 520;
    const step = () => {
      const k = Math.min(1, (performance.now() - t0) / dur);
      s.rd = from + (to - from) * (1 - Math.pow(1 - k, 3));
      bump();
      if (k < 1) raf.current = requestAnimationFrame(step);
      else { s.rd = to; done(); }
    };
    raf.current = requestAnimationFrame(step);
  };

  // ---------- beats ----------
  const settle = () => {
    S.current.settled = true;
    render();
  };
  const enterBeat = (i: number) => {
    const s = S.current;
    clearTimeout(tm.current);
    s.beat = i;
    s.sc = beatScene(i);
    s.off = false;
    s.settled = false;
    s.pick = null;
    const to = derive(s.sc).ratio;
    const cue = i === 0 ? 'draw' : i === 1 || i === 5 ? 'place' : i === 7 ? 'bad' : i === 8 ? 'whoosh' : i === 9 ? 'fit' : i === 10 ? 'hint' : i === 4 || i === 6 ? 'snap' : 'tap';
    Snd.cue(cue);
    growTo(to, () => {
      tm.current = setTimeout(settle, reduceMotion() ? 40 : 380);
    });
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
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: { beat: BEAT_IDS[s.beat], offScript: s.off, answers: s.answers },
      learned: [
        'The cost price is the line: 430 − 300 = ₹130 above it, 130 ÷ 300 × 100 = 43.33% profit; 50 ÷ 350 × 100 = 14.29% loss.',
        'Working backwards: 125% = ₹50, so 1% = ₹0.40 and 100% = ₹40; 50 − 25% of 50 = ₹37.50 is the trap.',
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
    cancelAnimationFrame(raf.current);
    s.rd = derive(nx).ratio;
    ev('board_changed', { verb, ...detail });
    render();
    return snapshot();
  };
  const setLine = (c: any) => {
    const x = numArg(c, 1, 1e7);
    if (x == null) return { error: 'cost price must be between 1 and 1,00,00,000' };
    const sp0 = S.current.sc.sp;
    if (sp0 / x > 3) return { error: 'the stack would be more than 3 times the paid line; stack a smaller amount first' };
    Snd.cue('draw');
    return edit('setLine', (sc) => ({ ...sc, cp: r2(x), hidden: false, given: null, tag: false, ptr: false, bands: 0, trap: false }), { costPrice: r2(x) });
  };
  const stack = (v: any) => {
    const sc0: Scene = S.current.sc;
    const x = numArg(v, 0, 1e7);
    if (x == null) return { error: 'selling price must be between 0 and 1,00,00,000' };
    if (x / sc0.cp > 3 && !sc0.hidden) return { error: 'more than 3 times the paid line does not fit the wall' };
    Snd.cue('place');
    return edit('stack', (sc) => {
      const cp = sc.hidden && sc.given != null ? r2((x * 100) / (100 + sc.given)) : sc.cp;
      return { ...sc, sp: r2(x), cp, tag: false, ptr: false, bands: 0, trap: false };
    }, { sellingPrice: r2(x) });
  };
  const readPercent = () => {
    const sc0: Scene = S.current.sc;
    if (!sc0.sp) return { error: 'stack a selling amount first' };
    if (sc0.hidden) return { error: 'the line is hidden; place it first' };
    Snd.cue('snap');
    return edit('readPercent', (sc) => ({ ...sc, tag: true, ptr: true }));
  };
  const hideLine = (v?: any, p?: any) => {
    const sp = v == null ? 50 : numArg(v, 0.01, 1e7);
    const pc = p == null ? 25 : numArg(p, -60, 200);
    if (sp == null || pc == null) return { error: 'use hideLine(sellingPrice, percent) with percent from −60 to 200' };
    Snd.cue('whoosh');
    return edit('hideLine', () => ({ ...SC0, sp: r2(sp), cp: r2((sp * 100) / (100 + pc)), hidden: true, given: pc }), { sellingPrice: r2(sp), givenPercent: pc });
  };
  const placeLine = () => {
    const sc0: Scene = S.current.sc;
    if (!sc0.hidden || sc0.given == null) return { error: 'no hidden line on the board' };
    const whole = 100 + sc0.given, g = gcd(100, Math.round(whole));
    const n = Number.isInteger(sc0.given) && whole / g <= 12 && 100 / g <= 12 ? whole / g : 0;
    Snd.cue('fit');
    return edit('placeLine', (sc) => ({ ...sc, hidden: false, tag: true, ptr: true, bands: n }), { costPrice: sc0.cp });
  };
  const showTrap = (on?: any) => {
    const sc0: Scene = S.current.sc;
    const v = on == null ? true : !!on;
    if (v && (sc0.given == null || sc0.given <= 0)) return { error: 'the trap needs a reverse profit question: hideLine(sp, percent) first' };
    Snd.cue('hint');
    return edit('showTrap', (sc) => ({ ...sc, trap: v }), { on: v });
  };

  // the student taps an option (or the agent relays a spoken answer): one try, then the right one is shown
  const choose = (id: any) => {
    const s = S.current;
    const o = s.screen === 'app' && !s.off && !s.celeb && !s.finished ? OPTS[s.beat] : null;
    const k0 = String(id == null ? '' : id).trim().toLowerCase().replace(/rupees?|percent|profit|rs\.?|[₹,%\s]/g, '');
    const k = k0 !== '' && isFinite(+k0) ? String(+k0) : k0;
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
    setLine,
    stack,
    readPercent,
    hideLine,
    placeLine,
    showTrap,
    choose,
    setLang: (l: any) => { setLangState(normLang(l)); return true; },
    setParam: (name: string, value: any) => {
      if (name === 'lang') { setLangState(normLang(value)); return true; }
      if (name === 'muted') { setSound(!value); return true; }
      if (name === 'costPrice') return setLine(value);
      if (name === 'sellingPrice') return stack(value);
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
  const live = s.settled; // tags and the pointer fade in once the stack has landed

  // panel
  const calc: string[] = [];
  let final = '';
  const hasRead = sc.sp > 0 && !sc.hidden && sc.tag;
  if (hasRead) {
    const big = Math.max(sc.sp, sc.cp), small = Math.min(sc.sp, sc.cp);
    if (sc.given != null && sc.bands) {
      calc.push(`100% + ${nf(sc.given)}% = ${nf(100 + sc.given)}% = ${rs(sc.sp)}`);
      calc.push(`1% = ${nf(sc.sp)} ÷ ${nf(100 + sc.given)} = ${rs(sc.sp / (100 + sc.given))}`);
      calc.push(`100% = 100 × ${rs(sc.sp / (100 + sc.given)).slice(1)} = ${rs(sc.cp)}`);
      final = t('paidIs', { c: rs(sc.cp) });
    } else {
      calc.push(`${nf(big)} − ${nf(small)} = ${rs(Math.abs(dv.diff))}`);
      if (sc.ptr) {
        calc.push(`${nf(Math.abs(dv.diff))} ÷ ${nf(sc.cp)} × 100 = ${nf(Math.abs(dv.pct))}%`);
        const pv = nf(Math.abs(dv.pct)) + '%';
        final = dv.kind === 'profit' ? t('profit', { p: pv }) : dv.kind === 'loss' ? t('loss', { p: pv }) : t('even');
      }
    }
  }
  const showCalc = calc.length > 0 && !sc.trap && live;
  const qKey = !s.off && (beat === 2 || beat === 3 || beat === 5 || beat === 8) ? 'q' + beat : '';
  let offP = '';
  if (s.off) offP = sc.hidden && sc.given != null ? t('offHide', { s: rs(sc.sp), p: nf(100 + sc.given) }) : sc.sp ? t('offLine', { c: rs(sc.cp), s: rs(sc.sp) }) : t('offPaid', { c: rs(sc.cp) });
  const trapWrong = sc.given != null ? (sc.sp * (100 - sc.given)) / 100 : 0;
  const panelBody = (
    <div className="pin">
      <div className="kick">{t('kick', { i: beat + 1, n: BEAT_IDS.length })}</div>
      <h2>{s.off ? t('offH') : t('n' + beat)}</h2>
      <p className="prompt">{s.off ? offP : t('p' + beat)}</p>
      {qKey ? <p className="q">{t(qKey)}</p> : null}
      {opt ? (
        <div className="opts" role="group" aria-label={t(qKey)} data-region="answer_options">
          {opt.ids.map((id) => {
            const done = s.pick != null;
            const c = !done ? '' : id === opt.right ? ' right' : id === s.pick ? ' wrong' : '';
            return (
              <button key={id} type="button" className={'opt' + c} data-action="choose" data-id={id} disabled={done}
                aria-pressed={s.pick === id ? 'true' : 'false'} onClick={() => choose(id)}>
                {opt.u === '₹' ? rs(+id) : nf(+id) + '%'}
              </button>
            );
          })}
        </div>
      ) : null}
      {opt && s.pick != null ? (
        <p className={'fb' + (s.pick === opt.right ? ' good' : ' warn')} role="status">
          {t('fb' + beat + (s.pick === opt.right ? 'ok' : 'no'))}
        </p>
      ) : null}
      {showCalc ? (
        <div className="result" data-region="working">
          {calc.map((l, i) => (
            <div className="calc" key={i}>{l}</div>
          ))}
          {final ? <p className="final">{final}</p> : null}
        </div>
      ) : null}
      {sc.trap && sc.given != null && live ? (
        <div className="trapcard" data-region="trap_panel">
          <div className="tr w">
            <b><Cross />{t('wrongH')}</b>
            <span className="eq">{t('wrongEq', { s: nf(sc.sp), p: nf(sc.given) })}</span>
            <s>{rs(trapWrong)}</s>
          </div>
          <div className="tr ok">
            <b><Tick />{t('rightH')}</b>
            <span className="eq">{t('rightEq', { q: nf(100 + sc.given), s: rs(sc.sp), c: rs(sc.cp) })}</span>
          </div>
        </div>
      ) : null}
    </div>
  );
  const sig = [screen, lang, beat, s.off ? JSON.stringify(sc) : '', live ? 1 : 0, s.pick, Math.round(W), Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  // board
  const drawBoard = () => {
    const sw = Math.max(200, SW), sh = Math.max(160, SH);
    const fs = clamp(Math.min(sw / 34, sh / 16), 12, 28);
    const fsS = Math.max(12, fs * 0.82);
    const pad = Math.max(10, fs * 0.7);
    // vertical budget: counter body, slab, stack room (R paid-lines high), labels above
    const bodyH = clamp(sh * 0.13, fs * 1.4, fs * 3);
    const slabH = Math.max(8, fs * 0.6);
    const yTop = sh - bodyH - slabH; // the counter surface the stack stands on
    const ratioMax = Math.max(1.5, Math.min(3, dv.ratio), Math.min(3, s.rd));
    const showTagChip = sc.given != null && sc.sp > 0;
    // the "this is 125% of what I paid" chip: one line if it fits at 12px+, else two authored lines
    const tagFull = t('tagFull', { p: nf(100 + (sc.given || 0)) });
    const chipMaxW = sw - 2 * pad - fs * 2;
    const oneLine = fitPx(tagFull, chipMaxW, fsS, 600) >= 12;
    const chipLines = showTagChip ? (oneLine ? [tagFull] : [t('tagA', { p: nf(100 + (sc.given || 0)) }), t('tagB')]) : [];
    const chipPx = chipLines.length ? Math.max(12, Math.min(...chipLines.map((l) => fitPx(l, chipMaxW, fsS, 600)))) : fsS;
    const chipH = chipLines.length ? chipLines.length * chipPx * 1.25 + chipPx * 0.6 : 0;
    const topRes = pad * 0.6 + fs * 1.45 + (chipH ? chipH + fs * 0.35 : 0);
    const Hl = Math.max(20, (yTop - topRes) / ratioMax);
    const yLine = yTop - Hl;
    const yOf = (r: number) => yTop - Hl * r;

    // horizontal layout: plaque (left) · stack · pointer chip · ruler (right)
    const rulerLblW = tw('+50%', fsS, 700) + 6;
    const rulerX = sw - pad - rulerLblW - fs * 0.5;
    const ptrTxt = sc.ptr && !sc.hidden && sc.sp ? sgn(dv.pct) : '';
    const ptrPx = fsS;
    const ptrW = tw(ptrTxt || '+43.33%', ptrPx, 800) + fs * 0.9;
    const plaque1 = t('paid1');
    const plaque2 = sc.hidden ? '100% · ₹ ?' : t('paid2', { c: rs(sc.cp) });
    const fl12 = 12 / Math.min(1, SW / sw, SH / sh); // 12 rendered px in viewBox units when the pane is under the viewBox floor
    const plaqueBase = Math.max(fl12, fs * 0.8);
    const plaqueMaxW = Math.max(60, sw * 0.3);
    const pPx1 = Math.max(fl12, fitPx(plaque1, plaqueMaxW, plaqueBase, 800));
    const pPx2 = Math.max(fl12, fitPx(plaque2, plaqueMaxW, plaqueBase * 1.05, 700));
    const plaqueW = Math.max(tw(plaque1, pPx1, 800), tw(plaque2, pPx2, 700)) + fs * 0.8;
    const plaqueH = pPx1 * 1.25 + pPx2 * 1.25 + fs * 0.45;
    const midL = pad + plaqueW + fs * 0.6, midR = rulerX - ptrW - fs * 0.9;
    const stW = clamp((midR - midL) * 0.55, fs * 3.6, fs * 7);
    const stX = clamp((midL + midR) / 2 - stW / 2, midL, Math.max(midL, midR - stW));
    const stCx = stX + stW / 2;
    const rd = s.rd;
    const stTop = yOf(rd);
    const lineShown = !sc.hidden;
    const aboveH = lineShown && rd > 1 ? Hl * (rd - 1) : 0;
    const shortH = lineShown && sc.sp > 0 && rd < 1 ? Hl * (1 - rd) : 0;
    const isShort = shortH > 0.5;
    // value label: above the stack, or just inside its top when it falls short of the line
    const valTxt = sc.sp ? rs(sc.sp) : '';
    const valPx = Math.max(12, fitPx(valTxt, stW - 8, fs, 800));
    const valInside = isShort;
    const valY = valInside ? stTop + valPx * 1.05 : stTop - fs * 0.35;
    // the green portion's tag
    const upTxt = '+' + rs(Math.abs(dv.diff));
    const upPx = Math.max(12, fitPx(upTxt, stW - 10, fs * 0.9, 800));
    const upFits = aboveH >= upPx * 1.15;
    // shortfall tag, left of the stack, below the line
    const shTxt = t('short', { v: rs(Math.abs(dv.diff)) });
    const shPx = Math.max(12, fitPx(shTxt, stX - pad - fs * 0.5, fsS, 700));
    // the ruler
    const ticks = RULER.filter((r) => {
      if (yOf(r) < pad * 0.5) return false;
      if ((r === 0.9 || r === 1.1) && 0.1 * Hl < fsS * 1.15) return false;
      return true;
    });
    const rTop = Math.min(...ticks.map(yOf)) - fs * 0.3, rBot = Math.max(...ticks.map(yOf)) + fs * 0.3;
    const ptrY = clamp(stTop, ptrPx, yTop - ptrPx * 0.5);
    // trap line
    const trapR = sc.trap && sc.given != null && sc.cp ? trapWrong / sc.cp : 0;
    const trapY = yOf(trapR);
    const trapTxt = rs(trapWrong);
    const trapPx = fsS;
    const trapLX = stX + stW + fs * 0.4;
    // notes inside the stack (thin white lines) and bands for the worked reverse
    const noteGap = Math.max(5, fs * 0.42);
    const noteYs: number[] = [];
    for (let y = yTop - noteGap; y > stTop + 2; y -= noteGap) noteYs.push(y);
    const bandH = sc.bands ? (Hl * rd) / sc.bands : 0;
    const bandVal = sc.bands ? sc.sp / sc.bands : 0;
    const bandPx = sc.bands ? Math.max(12, fitPx(rs(bandVal), stW - 10, fs * 0.8, 700)) : 12;
    const bandLbl = sc.bands && bandH >= bandPx * 1.2;
    const fade = (d = 0) => ({ initial: { opacity: 0 }, animate: { opacity: 1 }, transition: { duration: reduceMotion() ? 0 : 0.35, delay: reduceMotion() ? 0 : d } });
    const coinR = Math.max(5, fs * 0.45);
    const coinX = stX + stW + coinR + 4;
    const coinsOk = !sc.trap && coinX + coinR < rulerX - ptrW - 4;

    return (
      <g>
        <defs>
          <pattern id="shc-hatch" patternUnits="userSpaceOnUse" width={8} height={8} patternTransform="rotate(45)">
            <rect width={8} height={8} fill="var(--warn-soft)" />
            <line x1={0} y1={0} x2={0} y2={8} stroke="var(--warn)" strokeWidth={2.4} />
          </pattern>
          <linearGradient id="shc-note" x1="0" x2="1" y1="0" y2="0">
            <stop offset={0} stopColor="#5A93D1" />
            <stop offset={1} stopColor="var(--fillb)" />
          </linearGradient>
        </defs>

        {/* wall + counter (side view) */}
        <rect x={0} y={0} width={sw} height={yTop} fill="var(--wall)" />
        <g data-region="shop_counter">
          <rect x={0} y={yTop} width={sw} height={slabH} fill="var(--wood-top)" />
          <rect x={0} y={yTop + slabH} width={sw} height={bodyH} fill="var(--wood)" />
          <line x1={0} y1={yTop + slabH} x2={sw} y2={yTop + slabH} stroke="var(--wood-ink)" strokeWidth={1.5} opacity={0.5} />
          {[0.25, 0.5, 0.75].map((f) => (
            <line key={f} x1={sw * f} y1={yTop + slabH + 4} x2={sw * f} y2={sh - 4} stroke="var(--wood-ink)" strokeWidth={1.2} opacity={0.35} />
          ))}
        </g>

        {/* the side scale: 0% at the line */}
        <g data-region="side_scale">
          <line x1={rulerX} y1={rTop} x2={rulerX} y2={rBot} stroke="var(--muted)" strokeWidth={2} />
          {ticks.map((r) => {
            const y = yOf(r), main = r === 1;
            const lbl = main ? '0%' : sgn((r - 1) * 100);
            return (
              <g key={r}>
                <line x1={rulerX - (main ? fs * 0.5 : fs * 0.3)} y1={y} x2={rulerX + (main ? fs * 0.5 : fs * 0.3)} y2={y} stroke={main ? 'var(--ink)' : 'var(--muted)'} strokeWidth={main ? 2.5 : 1.6} />
                <text x={rulerX + fs * 0.55} y={y} dominantBaseline="central" fontSize={fsS} fontWeight={main ? 800 : 600} fill={main ? 'var(--ink)' : 'var(--muted)'}>{lbl}</text>
              </g>
            );
          })}
        </g>

        {/* the money stack */}
        {sc.sp > 0 ? (
          <g data-region="money_stack">
            <rect x={stX} y={stTop} width={stW} height={Math.max(0, yTop - stTop)} rx={4} fill="url(#shc-note)" stroke="#2C5F96" strokeWidth={1.5} />
            {noteYs.map((y, i) => (
              <line key={i} x1={stX + 3} y1={y} x2={stX + stW - 3} y2={y} stroke="#FFFFFF" strokeWidth={1} opacity={0.45} />
            ))}
            {aboveH > 0.5 ? (
              <rect data-region="above_part" x={stX} y={stTop} width={stW} height={aboveH} rx={4} fill="var(--good)" stroke="#167A4B" strokeWidth={1.5} />
            ) : null}
            {sc.bands && live
              ? Array.from({ length: sc.bands - 1 }, (_, i) => (
                  <motion.line key={'bd' + i} x1={stX} y1={yTop - bandH * (i + 1)} x2={stX + stW} y2={yTop - bandH * (i + 1)} stroke="#FFFFFF" strokeWidth={2.5} {...fade(i * 0.06)} />
                ))
              : null}
            {sc.bands && live && bandLbl
              ? Array.from({ length: sc.bands }, (_, i) => (
                  <motion.text key={'bt' + i} x={stCx} y={yTop - bandH * (i + 0.5)} dominantBaseline="central" textAnchor="middle" fontSize={bandPx} fontWeight={700} fill="#FFFFFF" {...fade(0.1 + i * 0.06)}>{rs(bandVal)}</motion.text>
                ))
              : null}
            {valTxt ? (
              <text x={stCx} y={valY} textAnchor="middle" fontSize={valPx} fontWeight={800} fill={valInside ? '#FFFFFF' : 'var(--ink)'}>{valTxt}</text>
            ) : null}
          </g>
        ) : null}
        {coinsOk && sc.sp > 0
          ? [0, 1, 2].map((i) => (
              <ellipse key={'cn' + i} cx={coinX} cy={yTop - coinR * 0.45 - i * coinR * 0.55} rx={coinR} ry={coinR * 0.42} fill="var(--part)" stroke="#C9831A" strokeWidth={1.2} />
            ))
          : null}

        {/* the shortfall: a hollow hatched gap up to the line */}
        {isShort && live ? (
          <motion.g data-region="shortfall" {...fade()}>
            <rect x={stX} y={yLine} width={stW} height={shortH} fill="url(#shc-hatch)" stroke="var(--warn)" strokeWidth={1.5} strokeDasharray="5 3" />
            {sc.tag ? (
              <text x={stX - fs * 0.4} y={yLine + shortH / 2} dominantBaseline="central" textAnchor="end" fontSize={shPx} fontWeight={700} fill="var(--warn)">{shTxt}</text>
            ) : null}
          </motion.g>
        ) : null}

        {/* the paid line, across the wall, drawn over the stack so the reading is plain */}
        {lineShown ? (
          <g data-region="paid_line">
            <line x1={pad * 0.5} y1={yLine} x2={rulerX - fs * 0.6} y2={yLine} stroke="var(--ink)" strokeWidth={Math.max(4, fs * 0.28)} strokeLinecap="round" />
          </g>
        ) : (
          <g data-region="hidden_line">
            <line x1={pad * 0.5} y1={yLine} x2={rulerX - fs * 0.6} y2={yLine} stroke="var(--muted)" strokeWidth={Math.max(3, fs * 0.2)} strokeDasharray="10 8" strokeLinecap="round" />
            <circle cx={stX - fs * 1.1} cy={yLine} r={fs * 0.75} fill="#FFFFFF" stroke="var(--muted)" strokeWidth={2} />
            <text x={stX - fs * 1.1} y={yLine} dominantBaseline="central" textAnchor="middle" fontSize={fs} fontWeight={800} fill="var(--muted)">?</text>
          </g>
        )}
        <g data-region={lineShown ? 'paid_label' : 'hidden_line_label'}>
          <rect x={pad} y={yLine - plaqueH - fs * 0.3} width={plaqueW} height={plaqueH} rx={8} fill="#FFFFFF" stroke={lineShown ? 'var(--ink)' : 'var(--muted)'} strokeWidth={1.5} strokeDasharray={lineShown ? undefined : '5 4'} />
          <text x={pad + fs * 0.4} y={yLine - plaqueH - fs * 0.3 + fs * 0.22 + pPx1} fontSize={pPx1} fontWeight={800} fill="var(--muted)">{plaque1}</text>
          <text x={pad + fs * 0.4} y={yLine - fs * 0.3 - fs * 0.25} fontSize={pPx2} fontWeight={700} fill={lineShown ? 'var(--ink)' : 'var(--muted)'}>{plaque2}</text>
        </g>

        {/* the green portion's rupee tag */}
        {aboveH > 0.5 && sc.tag && live && upFits && !sc.bands ? (
          <motion.text data-region="above_tag" x={stCx} y={stTop + aboveH / 2} dominantBaseline="central" textAnchor="middle" fontSize={upPx} fontWeight={800} fill="#FFFFFF" {...fade()}>{upTxt}</motion.text>
        ) : null}

        {/* "this is 125% of what I paid" */}
        {chipLines.length ? (
          <g data-region="stack_tag">
            {(() => {
              const cw = Math.max(...chipLines.map((l) => tw(l, chipPx, 600))) + chipPx * 1.2;
              const cx = clamp(stCx, pad + cw / 2, sw - pad - cw / 2);
              const cy = stTop - fs * 1.45 - fs * 0.35 - chipH;
              return (
                <g>
                  <rect x={cx - cw / 2} y={cy} width={cw} height={chipH} rx={chipPx * 0.6} fill="var(--part-soft)" stroke="var(--part)" strokeWidth={1.6} />
                  {chipLines.map((l, i) => (
                    <text key={i} x={cx} y={cy + chipPx * 0.3 + chipPx * 1.25 * (i + 0.5)} dominantBaseline="central" textAnchor="middle" fontSize={chipPx} fontWeight={600} fill="var(--part-ink)">{l}</text>
                  ))}
                </g>
              );
            })()}
          </g>
        ) : null}

        {/* the scale pointer */}
        {ptrTxt && live ? (
          <motion.g data-region="scale_pointer" {...fade(0.1)}>
            <rect x={rulerX - fs * 0.5 - ptrW} y={ptrY - ptrPx * 0.85} width={ptrW - fs * 0.35} height={ptrPx * 1.7} rx={ptrPx * 0.5}
              fill={dv.kind === 'loss' ? 'var(--warn-soft)' : '#E3F5EC'} stroke={dv.kind === 'loss' ? 'var(--warn)' : 'var(--good)'} strokeWidth={1.6} />
            <path d={`M${rulerX - fs * 0.85},${ptrY - ptrPx * 0.45} L${rulerX - fs * 0.15},${ptrY} L${rulerX - fs * 0.85},${ptrY + ptrPx * 0.45} Z`} fill={dv.kind === 'loss' ? 'var(--warn)' : 'var(--good)'} />
            <text x={rulerX - fs * 0.5 - ptrW + (ptrW - fs * 0.35) / 2} y={ptrY} dominantBaseline="central" textAnchor="middle" fontSize={ptrPx} fontWeight={800} fill="var(--ink)">{ptrTxt}</text>
          </motion.g>
        ) : null}

        {/* the trap: 50 − 25% of 50, drawn where it lands, red dashed */}
        {trapR > 0 && live ? (
          <motion.g data-region="trap_line" {...fade(0.15)}>
            <line x1={pad * 0.5} y1={trapY} x2={rulerX - fs * 0.6} y2={trapY} stroke="var(--bad)" strokeWidth={Math.max(2.5, fs * 0.16)} strokeDasharray="9 6" />
            <g transform={`translate(${trapLX},${trapY + trapPx * 0.95})`}>
              <path d={`M0,${-trapPx * 0.32} l${trapPx * 0.64},${trapPx * 0.64} M${trapPx * 0.64},${-trapPx * 0.32} l${-trapPx * 0.64},${trapPx * 0.64}`} stroke="var(--bad)" strokeWidth={2.4} strokeLinecap="round" />
              <text x={trapPx * 0.95} y={0} dominantBaseline="central" fontSize={trapPx} fontWeight={800} fill="var(--bad)">{trapTxt}</text>
            </g>
          </motion.g>
        ) : null}
      </g>
    );
  };

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');
  const celebOpen = s.celeb;
  const pr = (sp: number, cp: number) => sgn(((sp - cp) * 100) / cp);
  const recap = [
    t('r1', { s: rs(430), c: rs(300), p: pr(430, 300) }),
    t('r1', { s: rs(300), c: rs(253), p: pr(300, 253) }),
    t('r1', { s: rs(300), c: rs(350), p: pr(300, 350) }),
    t('r4'),
  ];
  const ariaBoard = t('boardAria', { a: s.off ? offP : t('p' + beat) });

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
                <rect x="0" y="0" width="330" height="170" rx="10" fill="#EEF4FA" />
                <rect x="0" y="170" width="330" height="12" fill="#D8B48C" />
                <rect x="0" y="182" width="330" height="34" rx="4" fill="#B98A62" />
                <rect x="150" y="50" width="62" height="120" rx="4" fill="#3E7CC0" stroke="#2C5F96" strokeWidth="2" />
                <rect x="150" y="50" width="62" height="38" rx="4" fill="#1E9E62" stroke="#167A4B" strokeWidth="2" />
                <line x1="12" y1="88" x2="290" y2="88" stroke="#1E2040" strokeWidth="6" strokeLinecap="round" />
                <rect x="16" y="32" width="112" height="50" rx="8" fill="#FFFFFF" stroke="#1E2040" strokeWidth="2" />
                <text x="26" y="54" fontFamily={FONT} fontSize="17" fontWeight="800" fill="#5B6478">100%</text>
                <text x="26" y="75" fontFamily={FONT} fontSize="19" fontWeight="700" fill="#1E2040">₹300</text>
                <line x1="304" y1="40" x2="304" y2="150" stroke="#7C8796" strokeWidth="2.5" />
                {[50, 88, 126].map((y) => (
                  <line key={y} x1="296" y1={y} x2="312" y2={y} stroke="#7C8796" strokeWidth="2.5" />
                ))}
                {[0, 1, 2].map((i) => (
                  <ellipse key={i} cx="232" cy={166 - i * 6} rx="11" ry="5" fill="#F2A93B" stroke="#C9831A" strokeWidth="1.5" />
                ))}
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
            <svg id="board" viewBox={`0 0 ${Math.max(200, SW)} ${Math.max(160, SH)}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={ariaBoard}>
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
