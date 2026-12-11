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
// Hundred Square (Pattern A): the AI cuts one sheet of 100 stamps into equal strips for 3/4, 2/5 and 1/3 and reads each as so many out of 100.

const TOOL_ID = 'M1.S2.T2.C3.2D1';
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

// ======================= TOOL: Hundred Square =======================
type Tx = { en: string; hi: string; gu: string };
const TX: Record<string, Tx> = {
  title: { en: 'Hundred Square', hi: 'सौ का वर्ग', gu: 'સોનો ચોરસ' },
  startTag: { en: 'Any fraction, out of 100', hi: '100 में से कोई भी भिन्न', gu: '100 માંથી કોઈ પણ અપૂર્ણાંક' },
  startArt: { en: 'A sheet of 100 stamps with 75 shaded: 3/4 is 75%', hi: '100 टिकटों की शीट, 75 रंगे: 3/4 यानी 75%', gu: '100 ટિકિટોની શીટ, 75 રંગેલી: 3/4 એટલે 75%' },
  start: { en: 'Start', hi: 'शुरू करें', gu: 'શરૂ કરો' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  fin: { en: 'Finish', hi: 'समाप्त', gu: 'પૂર્ણ' },
  finished: { en: 'Finished', hi: 'पूरा हुआ', gu: 'પૂરું થયું' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  step: { en: 'Step {i} of {n}', hi: 'चरण {i} / {n}', gu: 'પગલું {i} / {n}' },
  outOf: { en: '{n} out of 100', hi: '100 में से {n}', gu: '100 માંથી {n}' },
  outOfBit: { en: '{n} and a bit out of 100', hi: '100 में से {n} और थोड़ा सा', gu: '100 માંથી {n} અને થોડુંક' },
  bit: { en: 'and a bit', hi: 'और थोड़ा सा', gu: 'અને થોડુંક' },
  part1: { en: '1 part', hi: '1 भाग', gu: '1 ભાગ' },
  parts: { en: '{k} parts', hi: '{k} भाग', gu: '{k} ભાગ' },
  sheet: { en: 'Sheet of 100 stamps: {f}, cut into {n} parts, {k} shaded', hi: '100 टिकटों की शीट: {f}, {n} भागों में कटी, {k} रंगे', gu: '100 ટિકિટોની શીટ: {f}, {n} ભાગમાં કાપેલી, {k} રંગેલા' },
  tapShade: { en: 'Tap the parts to shade three quarters, then press Check.', hi: 'तीन चौथाई रंगने के लिए भागों पर टैप करो, फिर जाँचो दबाओ।', gu: 'ત્રણ ચતુર્થાંશ રંગવા માટે ભાગો પર ટેપ કરો, પછી તપાસો દબાવો.' },
  check: { en: 'Check', hi: 'जाँचो', gu: 'તપાસો' },
  partK: { en: 'Part {k}', hi: 'भाग {k}', gu: 'ભાગ {k}' },
  fb2ok: { en: 'Right! 3 of the 4 parts: 75 out of 100.', hi: 'सही! 4 में से 3 भाग: 100 में से 75।', gu: 'સાચું! 4 માંથી 3 ભાગ: 100 માંથી 75.' },
  fb2no: { en: 'Not quite. Three quarters is 3 of the 4 parts, shaded here: 75 out of 100.', hi: 'पूरा सही नहीं। तीन चौथाई यानी 4 में से 3 भाग, यहाँ रंगे हैं: 100 में से 75।', gu: 'બરાબર નથી. ત્રણ ચતુર્થાંશ એટલે 4 માંથી 3 ભાગ, અહીં રંગેલા છે: 100 માંથી 75.' },
  fb5ok: { en: 'Right! 2/5 needs 5 equal parts.', hi: 'सही! 2/5 के लिए 5 बराबर भाग चाहिए।', gu: 'સાચું! 2/5 માટે 5 સરખા ભાગ જોઈએ.' },
  fb5no: { en: 'Not quite. The answer is 5 parts: 2/5 means 2 of 5 equal parts.', hi: 'पूरा सही नहीं। जवाब है 5 भाग: 2/5 यानी 5 बराबर भागों में से 2।', gu: 'બરાબર નથી. જવાબ છે 5 ભાગ: 2/5 એટલે 5 સરખા ભાગમાંથી 2.' },
  pill0: { en: '3/4', hi: '3/4', gu: '3/4' },
  pill1: { en: 'Cut', hi: 'काटो', gu: 'કાપો' },
  pill2: { en: 'Ask', hi: 'पूछो', gu: 'પૂછો' },
  pill3: { en: 'Shade', hi: 'रंगो', gu: 'રંગો' },
  pill4: { en: '%', hi: '%', gu: '%' },
  pill5: { en: '2/5', hi: '2/5', gu: '2/5' },
  pill6: { en: 'Cut', hi: 'काटो', gu: 'કાપો' },
  pill7: { en: '1/3', hi: '1/3', gu: '1/3' },
  h0: { en: 'Three quarters', hi: 'तीन चौथाई', gu: 'ત્રણ ચતુર્થાંશ' },
  h1: { en: 'Cut into 4', hi: '4 भागों में काटो', gu: '4 ભાગમાં કાપો' },
  h2: { en: 'Three quarters is…?', hi: 'तीन चौथाई कितने…?', gu: 'ત્રણ ચતુર્થાંશ કેટલા…?' },
  h3: { en: 'Shade 3 parts', hi: '3 भाग रंगो', gu: '3 ભાગ રંગો' },
  h4: { en: '75 percent', hi: '75 प्रतिशत', gu: '75 ટકા' },
  h5: { en: 'Two fifths', hi: 'दो पाँचवें', gu: 'બે પંચમાંશ' },
  h6: { en: 'Cut into 5', hi: '5 भागों में काटो', gu: '5 ભાગમાં કાપો' },
  h7: { en: 'One third', hi: 'एक तिहाई', gu: 'એક તૃતીયાંશ' },
  p0: { en: 'Three quarters. Let us find it on this sheet of a hundred stamps.', hi: 'तीन चौथाई। आइए इसे सौ डाक टिकटों की इस शीट पर ढूँढें।', gu: 'ત્રણ ચતુર્થાંશ. ચાલો તેને સો ટપાલ ટિકિટોની આ શીટ પર શોધીએ.' },
  p1: { en: 'Four equal parts. Each column is one quarter. How many stamps in one column? Count with me, twenty-five.', hi: 'चार बराबर भाग। हर पट्टी एक चौथाई है। एक पट्टी में कितने टिकट हैं? मेरे साथ गिनो, पच्चीस।', gu: 'ચાર સરખા ભાગ. દરેક પટ્ટી એક ચતુર્થાંશ છે. એક પટ્ટીમાં કેટલી ટિકિટો છે? મારી સાથે ગણો, પચ્ચીસ.' },
  p2: { en: 'One quarter is twenty-five stamps.', hi: 'एक चौथाई पच्चीस टिकट है।', gu: 'એક ચતુર્થાંશ પચ્ચીસ ટિકિટો છે.' },
  q2: { en: 'So three quarters is…?', hi: 'तो तीन चौथाई कितने…?', gu: 'તો ત્રણ ચતુર્થાંશ કેટલા…?' },
  p3: { en: 'Seventy-five stamps, shaded. And the whole sheet is one hundred. Seventy-five out of a hundred.', hi: 'पचहत्तर टिकट, रंगे हुए। और पूरी शीट सौ है। सौ में से पचहत्तर।', gu: 'પંચોતેર ટિકિટો, રંગેલી. અને આખી શીટ સો છે. સોમાંથી પંચોતેર.' },
  p4: { en: 'That is all percent means. Seventy-five percent.', hi: 'प्रतिशत का बस यही मतलब है। पचहत्तर प्रतिशत।', gu: 'ટકાનો બસ આ જ અર્થ છે. પંચોતેર ટકા.' },
  p5: { en: 'Your turn to tell me what to do.', hi: 'अब तुम बताओ क्या करना है।', gu: 'હવે તમે કહો શું કરવું.' },
  q5: { en: 'How many equal parts should I cut this sheet into?', hi: 'मैं इस शीट को कितने बराबर भागों में काटूँ?', gu: 'હું આ શીટને કેટલા સરખા ભાગમાં કાપું?' },
  p6: { en: 'Five equal parts. Two columns, twenty each, forty stamps. Forty percent.', hi: 'पाँच बराबर भाग। दो पट्टियाँ, हर एक में बीस, चालीस टिकट। चालीस प्रतिशत।', gu: 'પાંચ સરખા ભાગ. બે પટ્ટીઓ, દરેકમાં વીસ, ચાલીસ ટિકિટો. ચાલીસ ટકા.' },
  p7: { en: "Now a tricky one. Thirty-three stamps and a bit left over. That 'bit' is why one-third is thirty-three point three three percent, it never lands exactly on a hundred. That is fine. Not every fraction is friendly.", hi: "अब एक मुश्किल वाला। तैंतीस टिकट और थोड़ा सा बचा। वही 'थोड़ा सा' वजह है कि एक तिहाई तैंतीस दशमलव तीन तीन प्रतिशत है, यह सौ पर ठीक-ठीक नहीं बैठता। कोई बात नहीं। हर भिन्न आसान नहीं होती।", gu: "હવે એક અઘરો. તેત્રીસ ટિકિટો અને થોડુંક બાકી. એ 'થોડુંક' જ કારણ છે કે એક તૃતીયાંશ તેત્રીસ દશાંશ ત્રણ ત્રણ ટકા છે, તે સો પર બરાબર બેસતું નથી. કોઈ વાંધો નહીં. દરેક અપૂર્ણાંક સરળ નથી હોતો." },
  boardAria: { en: 'Hundred square board', hi: 'सौ का वर्ग बोर्ड', gu: 'સોના ચોરસનું બોર્ડ' },
  c_title: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  c_sub: { en: 'Three fractions, one sheet', hi: 'तीन भिन्न, एक शीट', gu: 'ત્રણ અપૂર્ણાંક, એક શીટ' },
  c_msg: { en: 'Any fraction can be rebuilt as so many out of 100.', hi: 'हर भिन्न को 100 में से कितने के रूप में लिखा जा सकता है।', gu: 'દરેક અપૂર્ણાંકને 100 માંથી કેટલા તરીકે લખી શકાય.' },
  c_tag: { en: 'Not every fraction lands exactly on 100.', hi: 'हर भिन्न 100 पर ठीक-ठीक नहीं बैठती।', gu: 'દરેક અપૂર્ણાંક 100 પર બરાબર બેસતો નથી.' },
};

type Model = { n: number | null; d: number | null; cut: number; shade: number; counter: 'off' | 'ask' | 'on'; pct: boolean; count: boolean };
type Frame = { cutOn: boolean; counted: number; lit: number; pctOn: boolean };
type Beat = Model & { id: string; ask?: boolean; aCut?: boolean; aCount?: boolean; aShade?: boolean; aPct?: boolean };
const mk = (id: string, n: number, d: number, cut: number, shade: number, counter: Model['counter'], pct: boolean, count: boolean, x: any = {}): Beat => ({ id, n, d, cut, shade, counter, pct, count, ...x });
// plan teaching_steps 1-7; step 3 is an ask beat, step 6 is split into ask (how many parts?) + cut.
const BEATS: Beat[] = [
  mk('b1_three_quarters', 3, 4, 0, 0, 'off', false, false),
  mk('b2_cut_four', 3, 4, 4, 0, 'off', false, true, { aCut: true, aCount: true }),
  mk('b3_ask_three_quarters', 3, 4, 4, 0, 'ask', false, true, { ask: true }),
  mk('b4_shade_three', 3, 4, 4, 3, 'on', false, false, { aShade: true }),
  mk('b5_percent', 3, 4, 4, 3, 'on', true, false, { aPct: true }),
  mk('b6a_ask_two_fifths', 2, 5, 0, 0, 'off', false, false, { ask: true }),
  mk('b6b_cut_five', 2, 5, 5, 2, 'on', true, false, { aCut: true, aShade: true, aPct: true }),
  mk('b7_one_third', 1, 3, 3, 1, 'on', true, false, { aCut: true, aShade: true, aPct: true }),
];
const NB = BEATS.length;
// educator request 2026-10-05: the student shades three quarters themself, and picks how many parts 2/5 needs. One try; a wrong answer shows the right one.
const SHADE_BEAT = 2, SHADE_RIGHT = 3;
const OPTS: Record<number, { ids: string[]; right: string }> = { 5: { ids: ['2', '4', '5'], right: '5' } };
const modelOf = (b: number): Model => {
  const B = BEATS[b];
  return { n: B.n, d: B.d, cut: B.cut, shade: B.shade, counter: B.counter, pct: B.pct, count: B.count };
};
// strips are runs of `per` tiles counted DOWN the columns (tile i: column floor(i/10), row i%10); `rem` tiles are left over.
const splitOf = (cut: number) => {
  const n = Math.max(1, cut);
  const per = Math.floor(100 / n);
  return { n, per, rem: 100 - n * per };
};
const finalFrame = (m: Model): Frame => ({ cutOn: m.cut >= 2, counted: m.count ? splitOf(m.cut).per : 0, lit: m.shade, pctOn: m.pct });
// k of n parts as a percent: exact values as they are, recurring ones truncated to 2 places with an ellipsis (1/3 -> 33.33…).
const pctTxt = (k: number, n: number) => {
  const v = (k * 100) / n;
  if (Math.abs(v * 100 - Math.round(v * 100)) < 1e-9) return String(Math.round(v * 100) / 100);
  return (Math.floor(v * 100) / 100).toFixed(2) + '…';
};
const INK = '#1E2040', GRID = '#C3D6EA', PART = '#F2A93B', PART_INK = '#B5740F', GOOD = '#1E9E62', MUTED = '#666985', ACC = '#C24716';
const CONF = ['#4A4DC9', '#FF7212', '#1E9E62', '#F2A93B', '#2F6FB3', '#D63A3A'];
const CheckMark = () => <svg viewBox="0 0 12 12" width="12" height="12" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="M2.5 6.2 5 8.6 9.5 3.6" /></svg>;
const HALO = { paintOrder: 'stroke', stroke: '#fff', strokeWidth: '4px', strokeLinejoin: 'round' } as any;

let measureCtx: any = null;
const textW = (s: string, fs: number, wt: number) => {
  try {
    if (!measureCtx) measureCtx = document.createElement('canvas').getContext('2d');
    measureCtx.font = `${wt} ${fs}px ${FONT}`;
    return measureCtx.measureText(s).width * 1.06;
  } catch {
    return s.length * fs * 0.62;
  }
};

// Board layout: the square as large as the stage allows, the stacked fraction on its left, the "and a bit" tag on its right,
// the counter + percent either BELOW the square or BESIDE it (whichever gives the bigger square). Every text sits inside the viewBox.
function layoutOf(bw: number, bh: number, L: { cnt: string; pct: string; tag: string }) {
  const M = 10;
  const fz = (S: number) => {
    const tl = S / 10;
    return { tl, fr: clamp(1.1 * tl, 22, 64), tab: clamp(0.42 * tl, 12, 20), cnt: clamp(0.62 * tl, 14, 30), pct: clamp(0.8 * tl, 16, 40), tag: clamp(0.45 * tl, 12, 20), num: clamp(0.42 * tl, 12, 22) };
  };
  const dims = (S: number, mode: number) => {
    const f = fz(S);
    const g = Math.max(8, f.tl * 0.45);
    const fracW = textW('88', f.fr, 800) + 10;
    const tagW = textW(L.tag, f.tag, 700) + 16;
    const cntW = textW(L.cnt, f.cnt, 700);
    const pctW = textW(L.pct, f.pct, 800);
    const tabH = f.tab * 1.8;
    const cntH = f.cnt * 1.35;
    const pctH = f.pct * 1.3;
    const side = mode === 0 ? tagW : Math.max(tagW, cntW, pctW);
    const w = fracW + g + S + g + side;
    const h = mode === 0 ? tabH + S + g + cntH + pctH : tabH + S;
    const ok = w <= bw - 2 * M && h <= bh - 2 * M && (mode === 0 ? Math.max(cntW, pctW) <= bw - 2 * M : cntH + pctH + f.tag * 2 + g <= S);
    return { S, mode, f, g, fracW, tagW, cntW, pctW, tabH, cntH, pctH, side, w, h, ok };
  };
  let best: any = null;
  for (const mode of [0, 1]) {
    let lo = 40;
    let hi = Math.max(40, Math.min(bw, bh));
    if (!dims(lo, mode).ok) continue;
    for (let i = 0; i < 16; i++) {
      const mid = (lo + hi) / 2;
      if (dims(mid, mode).ok) lo = mid;
      else hi = mid;
    }
    const d = dims(lo, mode);
    if (!best || d.S > best.S + 0.5) best = d;
  }
  if (!best) best = dims(40, 0);
  const x0 = clamp((bw - best.S) / 2, M + best.fracW + best.g, Math.max(M + best.fracW + best.g, bw - M - best.side - best.g - best.S));
  const y0 = Math.max(M, (bh - best.h) / 2) + best.tabH;
  return { ...best, x0, y0, M };
}

function drawScene(m: Model, fr: Frame, lay: any, bw: number, t: (k: string, v?: any) => string, sel: number[] = [], pickable = false) {
  const { S, x0, y0, f, g, M } = lay;
  const tl = S / 10;
  const cut = m.cut;
  const { n, per, rem } = splitOf(cut);
  const cutLines = cut >= 2;
  const gap = Math.max(1.4, tl * 0.08);
  const rx = tl * 0.16;
  const X = (k: number) => x0 + k * tl;
  const Y = (k: number) => y0 + k * tl;
  const tiles: any[] = [];
  const groups: any[][] = [];
  const hit: string[] = [];
  for (let i = 0; i < 100; i++) {
    const c = Math.floor(i / 10);
    const r = i % 10;
    const strip = cut >= 1 && i < per * n ? Math.floor(i / per) : -1;
    const left = cutLines && rem > 0 && i >= per * n && fr.cutOn;
    const lit = strip >= 0 && (strip < fr.lit || sel.includes(strip));
    const tile = (
      <rect key={i} className="hs8t" x={X(c) + gap / 2} y={Y(r) + gap / 2} width={tl - gap} height={tl - gap} rx={rx}
        style={{ fill: left ? 'url(#hs8hatch)' : lit ? PART : '#fff', stroke: lit || left ? PART_INK : GRID, strokeWidth: 1 }} />
    );
    if (pickable && strip >= 0) {
      (groups[strip] = groups[strip] || []).push(tile);
      hit[strip] = (hit[strip] || '') + `M${X(c)},${Y(r)}h${tl}v${tl}h${-tl}z`;
    } else tiles.push(tile);
  }
  // the shading task: each strip is one tappable part
  if (pickable)
    groups.forEach((g, j) =>
      tiles.push(
        <g key={'p' + j} className="hs8pick" data-action="part" data-k={j} role="button" tabIndex={0} aria-pressed={sel.includes(j) ? 'true' : 'false'} aria-label={t('partK', { k: j + 1 })}>
          <path d={hit[j]} fill="transparent" />
          {g}
        </g>,
      ),
    );
  // tile numbers 1..per down the first strip (count-along beat); a single running number when the tiles are too small to hold one
  const nums: any[] = [];
  if (m.count && fr.counted > 0) {
    const k = Math.min(fr.counted, per);
    if (tl >= 17) {
      for (let i = 0; i < k; i++)
        nums.push(<text key={i} x={X(Math.floor(i / 10)) + tl / 2} y={Y(i % 10) + tl / 2} fontSize={f.num} fontWeight={700} fill={INK} textAnchor="middle" dominantBaseline="central">{i + 1}</text>);
    } else {
      const full = Math.floor(per / 10);
      nums.push(<text key="run" x={X(full > 0 ? full / 2 : 0.5)} y={Y(5)} fontSize={f.cnt} fontWeight={800} fill={INK} textAnchor="middle" dominantBaseline="central" style={HALO}>{k}</text>);
    }
  }
  const bounds: number[] = [];
  if (cutLines) {
    for (let j = 1; j < n; j++) bounds.push(per * j);
    if (rem > 0) bounds.push(per * n);
  }
  const bpath = (mm: number) => {
    const c = Math.floor(mm / 10);
    const r = mm % 10;
    if (r === 0) return `M${X(c)},${Y(0)}V${Y(10)}`;
    if (c === 9) return `M${X(10)},${Y(r)}H${X(9)}V${Y(10)}`;
    return `M${X(c + 1)},${Y(0)}V${Y(r)}H${X(c)}V${Y(10)}`;
  };
  const sw = Math.max(3, tl * 0.14);
  const tabs: any[] = [];
  if (cutLines && fr.cutOn) {
    const geo: { cx: number; room: number }[] = [];
    for (let j = 0; j < n; j++) {
      const s0 = j * per;
      const e0 = (j + 1) * per;
      let c0 = Math.ceil(s0 / 10);
      let c1 = Math.floor((e0 - 1) / 10);
      if (c0 > c1) {
        c0 = Math.floor(s0 / 10);
        c1 = c0;
      }
      geo.push({ cx: X((c0 + c1 + 1) / 2), room: (c1 + 1 - c0) * tl - 4 });
    }
    // one form for the whole row: words only if every tab fits its words, else numbers on all
    const word = (j: number) => (j === 0 ? t('part1') : t('parts', { k: j + 1 }));
    const words = geo.every((g, j) => textW(word(j), f.tab, 700) + 10 <= g.room);
    for (let j = 0; j < n; j++) {
      const { cx, room } = geo[j];
      const lab = words ? word(j) : String(j + 1);
      const lw = textW(lab, f.tab, 700);
      const rw = Math.min(room, lw + 12);
      const th = f.tab * 1.5;
      tabs.push(
        <g key={j}>
          <rect x={cx - rw / 2} y={y0 - th - 3} width={rw} height={th} rx={th * 0.35} fill="#fff" stroke={INK} strokeWidth={1.2} />
          <text x={cx} y={y0 - 3 - th / 2} fontSize={f.tab} fontWeight={700} fill={INK} textAnchor="middle" dominantBaseline="central">{lab}</text>
        </g>,
      );
    }
  }
  const sp = cut >= 1 ? Math.min(Math.max(fr.lit, sel.length), n) : 0;
  const bitOn = cutLines && rem > 0 && sp > 0;
  const cntTxt = m.counter === 'on' ? (bitOn ? t('outOfBit', { n: sp * per }) : t('outOf', { n: sp * per })) : t('outOf', { n: m.counter === 'ask' ? '?' : '___' });
  const cntFill = m.counter === 'on' ? INK : m.counter === 'ask' ? ACC : MUTED;
  const pctStr = '= ' + pctTxt(Math.min(m.shade, n), n) + '%';
  let cx: number, cy: number, px: number, py: number, anchor: string;
  if (lay.mode === 0) {
    cx = clamp(x0 + S / 2, M + lay.cntW / 2, bw - M - lay.cntW / 2);
    px = clamp(x0 + S / 2, M + lay.pctW / 2, bw - M - lay.pctW / 2);
    cy = y0 + S + g + lay.cntH / 2;
    py = y0 + S + g + lay.cntH + lay.pctH / 2;
    anchor = 'middle';
  } else {
    cx = px = x0 + S + g;
    cy = y0 + lay.cntH / 2;
    py = y0 + lay.cntH + lay.pctH / 2;
    anchor = 'start';
  }
  const fx = x0 - g - lay.fracW / 2;
  const fy = y0 + S / 2;
  const sheetPad = gap;
  return (
    <>
      <defs>
        <pattern id="hs8hatch" width="6" height="6" patternUnits="userSpaceOnUse" patternTransform="rotate(45)">
          <rect width="6" height="6" fill="#fff" />
          <line x1="0" y1="0" x2="0" y2="6" stroke={PART_INK} strokeWidth="2.6" />
        </pattern>
        <clipPath id="hs8clip">
          <motion.rect x={x0 - sw * 2} y={y0 - sw * 2} width={S + sw * 4} initial={false} animate={{ height: fr.cutOn ? S + sw * 4 : 0 }} transition={{ duration: 0.3, ease: 'easeOut' }} />
        </clipPath>
      </defs>
      <g data-region="hundred_square">
        <rect x={x0 - sheetPad} y={y0 - sheetPad} width={S + 2 * sheetPad} height={S + 2 * sheetPad} rx={rx * 1.5} fill="#E9EFF7" stroke={GRID} strokeWidth={1.5} />
        {tiles}
      </g>
      {cutLines && rem > 0 && fr.cutOn ? (
        <g data-region="leftover_tile">
          <rect x={X(9) + gap / 2} y={Y(10 - rem) + gap / 2} width={tl - gap} height={rem * tl - gap} rx={rx} fill="none" stroke={PART_INK} strokeWidth={2} strokeDasharray="4 3" />
          <line x1={X(10) - tl * 0.1} y1={Y(9.5)} x2={X(10) + 12} y2={Y(9.5)} stroke={PART_INK} strokeWidth={2} />
          <text x={X(10) + 15} y={Y(9.5)} fontSize={f.tag} fontWeight={700} fill={PART_INK} dominantBaseline="central">{t('bit')}</text>
        </g>
      ) : null}
      <g data-region="cut_lines" clipPath="url(#hs8clip)">
        {bounds.map((b) => (
          <path key={b} d={bpath(b)} fill="none" stroke={INK} strokeWidth={sw} strokeLinecap="round" strokeLinejoin="round" />
        ))}
      </g>
      <g data-region="strip_tabs">{tabs}</g>
      <g aria-hidden="true">{nums}</g>
      {m.d ? (
        <g data-region="fraction">
          <text x={fx} y={fy - f.fr * 0.3} fontSize={f.fr} fontWeight={800} fill={INK} textAnchor="middle">{m.n}</text>
          <line x1={fx - lay.fracW / 2 + 5} y1={fy} x2={fx + lay.fracW / 2 - 5} y2={fy} stroke={INK} strokeWidth={Math.max(3, f.fr * 0.07)} strokeLinecap="round" />
          <text x={fx} y={fy + f.fr * 1.08} fontSize={f.fr} fontWeight={800} fill={INK} textAnchor="middle">{m.d}</text>
        </g>
      ) : null}
      <text data-region="counter" x={cx} y={cy} fontSize={f.cnt} fontWeight={700} fill={cntFill} textAnchor={anchor} dominantBaseline="central">{cntTxt}</text>
      {fr.pctOn ? (
        <text data-region="percent" x={px} y={py} fontSize={f.pct} fontWeight={800} fill={GOOD} textAnchor={anchor} dominantBaseline="central">{pctStr}</text>
      ) : null}
    </>
  );
}

const TOOL_CSS = `
:where(.tp){--part:#F2A93B;--part-soft:#FDEBD0;--part-ink:#B5740F}
:where(.tp.short.land) main{grid-template-columns:minmax(0,1fr) minmax(250px,34%)}
:where(.tp.mid) .steps li span{display:none}
:where(.tp.mid) .steps li{padding:2px}
:where(.tp) .celeb{position:absolute}
:where(.tp) .pin .count{margin:0}
:where(.tp) #board .hs8t{transition:fill .3s ease-out,stroke .3s ease-out}
:where(.tp) #board .hs8pick{cursor:pointer;outline:none}
:where(.tp) #board .hs8pick:hover .hs8t,:where(.tp) #board .hs8pick:focus-visible .hs8t{stroke:var(--accent)!important;stroke-width:2px!important}
:where(.tp) .app{grid-template-columns:minmax(0,1fr)}
:where(.tp.portrait) .steps{gap:2px}
:where(.tp.portrait) .steps li{padding:0}
:where(.tp.portrait) .steps li b{width:20px;height:20px}
`;

function Tool(props: any) {
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  useEffect(() => {
    setLangState(normLang(props.lang));
  }, [props.lang]);
  const langRef = useRef<Lang>(lang);
  langRef.current = lang;
  const t = (key: string, vars?: Record<string, any>) => {
    const e = TX[key];
    let s = e ? e[lang] || e.en : key;
    if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  };
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);
  useHighlight(rootRef as any);

  const S = useRef<any>({ beat: 0, model: modelOf(0), frame: finalFrame(modelOf(0)), canNext: false, offScript: false, sel: [], checked: null, pick: null, answers: {} });
  const screenRef = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const celebRef = useRef(false);
  const gen = useRef(0);
  const timers = useRef<any[]>([]);
  const focusTimer = useRef<any>(null);
  const boardRef = useRef<SVGSVGElement | null>(null);
  const celebBtnRef = useRef<HTMLButtonElement | null>(null);
  const layCache = useRef<any>({ key: '', lay: null });
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  const [bsize, setBsize] = useState({ w: 0, h: 0 });

  const sig = [screenRef.current, lang, S.current.beat, S.current.checked, S.current.pick, Math.round(W), Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  const stopAnim = () => {
    gen.current++;
    timers.current.forEach((x) => clearTimeout(x));
    timers.current = [];
  };
  useEffect(
    () => () => {
      stopAnim();
      clearTimeout(focusTimer.current);
    },
    [],
  );

  const snapshot = () => {
    const s = S.current;
    const m: Model = s.model;
    const sp = splitOf(m.cut);
    const shaded = m.cut >= 1 ? Math.min(m.shade, sp.n) : 0;
    const bit = m.cut >= 2 && sp.rem > 0 && shaded > 0;
    return {
      toolId: TOOL_ID,
      screen: screenRef.current,
      stage: s.beat,
      stageCount: NB,
      beatId: BEATS[s.beat].id,
      canNext: s.canNext,
      finished: finishedRef.current,
      celebration: celebRef.current,
      lang: langRef.current,
      fraction: m.d ? m.n + '/' + m.d : null,
      cutInto: m.cut >= 2 ? m.cut : 0,
      stripSize: m.cut >= 2 ? sp.per : null,
      leftoverTiles: m.cut >= 2 ? sp.rem : 0,
      shadedStrips: shaded,
      shadedTiles: shaded * sp.per,
      counter: m.counter === 'on' ? shaded * sp.per + (bit ? ' and a bit' : '') + ' out of 100' : m.counter === 'ask' ? '? out of 100' : '___ out of 100',
      percent: m.pct ? pctTxt(shaded, sp.n) + '%' : null,
      tileNumbers: m.count,
      offScript: s.offScript,
      task: s.offScript ? null : s.beat === SHADE_BEAT ? 'shade' : OPTS[s.beat] ? 'choose' : null,
      selectedParts: s.beat === SHADE_BEAT ? s.sel.map((j: number) => j + 1) : [],
      options: !s.offScript && OPTS[s.beat] ? OPTS[s.beat].ids : null,
      picked: s.pick,
      pickedCorrect: s.beat === SHADE_BEAT ? s.checked : OPTS[s.beat] && s.pick != null ? s.pick === OPTS[s.beat].right : null,
    };
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
  const render = () => {
    bump();
    const st = snapshot();
    emit({ type: 'state', state: st });
    pushState(st);
  };

  // one beat's animation: start from `from`, apply each [delay, patch, cue, arg] in turn, then enable Next. Nothing runs at rest.
  const play = (from: Frame, steps: any[]) => {
    stopAnim();
    const g = gen.current;
    const s = S.current;
    s.frame = { ...from };
    s.canNext = false;
    let reduce = false;
    try {
      reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    } catch {}
    if (reduce) {
      steps.forEach((st) => st[1] && Object.assign(s.frame, st[1]));
      s.canNext = true;
      render();
      return;
    }
    let at = 0;
    steps.forEach(([d, patch, cue, arg]) => {
      at += d;
      timers.current.push(
        setTimeout(() => {
          if (g !== gen.current) return;
          if (patch) Object.assign(S.current.frame, patch);
          if (cue) Snd.cue(cue, arg);
          bump();
        }, at),
      );
    });
    timers.current.push(
      setTimeout(() => {
        if (g !== gen.current) return;
        S.current.canNext = true;
        render();
      }, at + 350),
    );
    render();
  };
  const goto = (b0: number) => {
    const b = clamp(Math.round(b0), 0, NB - 1);
    const B = BEATS[b];
    const s = S.current;
    const m = modelOf(b);
    s.beat = b;
    s.model = m;
    s.offScript = false;
    s.sel = [];
    s.checked = null;
    s.pick = null;
    const fin = finalFrame(m);
    const from: Frame = { cutOn: B.aCut ? false : fin.cutOn, counted: B.aCount ? 0 : fin.counted, lit: B.aShade ? 0 : fin.lit, pctOn: B.aPct ? false : fin.pctOn };
    const steps: any[] = [];
    if (B.aCut) steps.push([80, { cutOn: true }, 'draw'], [420, null, null]);
    if (B.aCount) for (let i = 1; i <= fin.counted; i++) steps.push([i === 1 ? 150 : 70, { counted: i }, 'count', (i - 1) % 10]);
    if (B.aShade) for (let k = 1; k <= fin.lit; k++) steps.push([450, { lit: k }, 'place']);
    if (B.aPct) steps.push([500, { pctOn: true }, 'good']);
    play(from, steps);
    return true;
  };
  const enterApp = () => {
    if (screenRef.current !== 'app') {
      screenRef.current = 'app';
      finishedRef.current = false;
    }
  };
  const start = () => {
    if (screenRef.current !== 'start') return false;
    Snd.cue('start');
    enterApp();
    ev('started', {});
    return goto(0);
  };
  const next = () => {
    if (screenRef.current !== 'app') return false;
    const s = S.current;
    if (s.beat >= NB - 1) return openCeleb();
    Snd.cue('stage');
    ev('stage', { stage: s.beat + 1, beatId: BEATS[s.beat + 1].id });
    return goto(s.beat + 1);
  };
  const reset = () => {
    stopAnim();
    celebRef.current = false;
    finishedRef.current = false;
    Snd.cue('reset');
    S.current.answers = {};
    ev('reset', {});
    if (screenRef.current === 'app') return goto(0);
    render();
    return true;
  };
  const openCeleb = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.beat !== NB - 1 || finishedRef.current) return false;
    celebRef.current = true;
    Snd.cue('finish');
    ev('celebration_opened', {});
    clearTimeout(focusTimer.current);
    focusTimer.current = setTimeout(() => {
      if (celebBtnRef.current) celebBtnRef.current.focus();
    }, 50);
    render();
    return true;
  };
  const finish = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.beat !== NB - 1 || finishedRef.current) return false;
    finishedRef.current = true;
    celebRef.current = false;
    Snd.cue('good');
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: { answers: s.answers },
      learned: ['3/4 = 75 out of 100 = 75%', '2/5 = 40 out of 100 = 40%', '1/3 = 33 and a bit out of 100 = 33.33…%'],
    });
    render();
    return true;
  };
  // AI verbs: change the board directly (off-script allowed), animate briefly, push state.
  const verb = (fn: (m: Model) => any) => {
    enterApp();
    celebRef.current = false;
    const s = S.current;
    const prev: Frame = { ...s.frame };
    const m: Model = { ...s.model };
    const r = fn(m);
    if (r === false) return false;
    s.model = m;
    s.offScript = true;
    s.sel = [];
    const fin = finalFrame(m);
    const steps: any[] = [];
    const from: Frame = { ...fin };
    if (r === 'cut' && fin.cutOn) {
      from.cutOn = false;
      steps.push([80, { cutOn: true }, 'draw'], [420, null, null]);
    }
    if (r === 'shade') {
      const p0 = Math.min(prev.lit, fin.lit);
      from.lit = p0;
      for (let k = p0 + 1; k <= fin.lit; k++) steps.push([450, { lit: k }, 'place']);
    }
    if (r === 'pct' && !prev.pctOn) {
      from.pctOn = false;
      steps.push([300, { pctOn: true }, 'good']);
    }
    play(from, steps);
    return true;
  };
  const isInt = (v: any) => typeof v === 'number' && Number.isFinite(v) && Math.floor(v) === v;
  const canPick = () => {
    const s = S.current;
    return screenRef.current === 'app' && s.beat === SHADE_BEAT && !s.offScript && s.canNext && s.checked == null && !celebRef.current;
  };
  const tapPart = (k: any) => {
    const s = S.current;
    const j = +k - 1;
    if (!canPick() || !isInt(j) || j < 0 || j >= splitOf(s.model.cut).n) return false;
    s.sel = s.sel.includes(j) ? s.sel.filter((x: number) => x !== j) : [...s.sel, j];
    Snd.cue('tap');
    render();
    return snapshot();
  };
  const check = () => {
    const s = S.current;
    if (!canPick() || !s.sel.length) return false;
    const ok = s.sel.length === SHADE_RIGHT;
    const parts = s.sel.map((j: number) => j + 1).sort((a: number, b: number) => a - b);
    s.checked = ok;
    s.answers = { ...s.answers, [BEATS[s.beat].id]: { picked: parts.length, parts, correct: ok } };
    s.model = { ...s.model, shade: SHADE_RIGHT, counter: 'on' };
    ev('answer_checked', { stage: s.beat, beatId: BEATS[s.beat].id, picked: parts.length, parts, correct: ok });
    if (ok) {
      Snd.cue('good');
      render();
    } else {
      // the right answer replaces the wrong pick, shaded one part at a time
      Snd.cue('bad');
      s.sel = [];
      const steps: any[] = [];
      for (let k = 1; k <= SHADE_RIGHT; k++) steps.push([k === 1 ? 250 : 450, { lit: k }, 'place']);
      play({ ...s.frame, lit: 0 }, steps);
    }
    return snapshot();
  };
  const choose = (id: any) => {
    const s = S.current;
    const o = screenRef.current === 'app' && !s.offScript && !celebRef.current ? OPTS[s.beat] : null;
    const k = String(id == null ? '' : id).trim().toLowerCase().replace(/\s*parts?$/, '');
    if (!o || !o.ids.includes(k) || s.pick != null) return false;
    const ok = k === o.right;
    s.pick = k;
    s.answers = { ...s.answers, [BEATS[s.beat].id]: { picked: k, correct: ok } };
    Snd.cue(ok ? 'good' : 'bad');
    ev('answer_checked', { stage: s.beat, beatId: BEATS[s.beat].id, picked: k, correct: ok });
    render();
    return snapshot();
  };
  const api: Record<string, any> = {
    start,
    next,
    reset,
    celebrate: openCeleb,
    finish,
    tapPart,
    check,
    choose,
    gotoStep: (i: any) => {
      if (!isInt(i) || i < 0 || i >= NB) return false;
      enterApp();
      celebRef.current = false;
      return goto(i);
    },
    setFraction: (n: any, d: any) =>
      verb((m) => {
        if (!isInt(n) || !isInt(d) || d < 1 || d > 12 || n < 0 || n > d) return false;
        m.n = n;
        m.d = d;
      }),
    cut: (k: any) =>
      verb((m) => {
        if (!isInt(k) || k < 1 || k > 12) return false;
        m.cut = k;
        m.shade = Math.min(m.shade, k);
        m.count = false;
        return 'cut';
      }),
    shade: (k: any) =>
      verb((m) => {
        if (!isInt(k) || m.cut < 1 || k < 0 || k > m.cut) return false;
        m.shade = k;
        return 'shade';
      }),
    showCounter: () =>
      verb((m) => {
        m.counter = 'on';
      }),
    showPercent: () =>
      verb((m) => {
        m.counter = 'on';
        m.pct = true;
        return 'pct';
      }),
    clear: () =>
      verb((m) => {
        m.n = null;
        m.d = null;
        m.cut = 0;
        m.shade = 0;
        m.counter = 'off';
        m.pct = false;
        m.count = false;
      }),
    setLang: (l: any) => {
      setLangState(normLang(l));
      return true;
    },
    setParam: (name: string, value: any) => {
      if (name === 'lang') setLangState(normLang(value));
      else if (name === 'muted') setSound(!value);
      else return false;
      return true;
    },
    getState: () => {
      const s = snapshot();
      emit({ type: 'state', state: s });
      pushState(s);
      return s;
    },
  };
  const apiRef = useRef(api);
  apiRef.current = api;
  const snapRef = useRef(snapshot);
  snapRef.current = snapshot;
  const bumpRef = useRef(bump);
  bumpRef.current = bump;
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
    const st = snapRef.current();
    emit({ type: 'state', state: st });
    pushState(st);
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => {
    const st = snapRef.current();
    emit({ type: 'state', state: st });
    pushState(st);
  }, [lang]);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && celebRef.current) {
        celebRef.current = false;
        bumpRef.current();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  // the board is sized from its own box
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

  const onRootClick = (e: any) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-action');
    if (a === 'primary') next();
    else if (a === 'reset') reset();
    else if (a === 'check') check();
    else if (a === 'part') tapPart(+b.getAttribute('data-k') + 1);
    else if (a === 'choose') choose(b.getAttribute('data-id'));
  };
  const onRootKey = (e: any) => {
    if (e.key !== 'Enter' && e.key !== ' ') return;
    const g = e.target && e.target.closest ? e.target.closest('[data-action="part"]') : null;
    if (!g) return;
    e.preventDefault();
    tapPart(+g.getAttribute('data-k') + 1);
  };

  // ---------- render ----------
  const s = S.current;
  const screen = screenRef.current;
  const B = BEATS[s.beat];
  const last = s.beat === NB - 1;
  const finished = finishedRef.current;
  const celebOpen = celebRef.current;
  const primaryDisabled = last ? finished || !s.canNext : !s.canNext;
  const shading = screen === 'app' && s.beat === SHADE_BEAT && !s.offScript;
  const opt = screen === 'app' && !s.offScript ? OPTS[s.beat] : null;
  const nudge = !primaryDisabled && !celebOpen && (shading ? s.checked != null : !opt || s.pick != null);
  const pickable = canPick();
  const fbKey = shading && s.checked != null ? (s.checked ? 'fb2ok' : 'fb2no') : opt && s.pick != null ? (s.pick === opt.right ? 'fb5ok' : 'fb5no') : '';
  const bw = Math.max(200, bsize.w);
  const bh = Math.max(150, bsize.h);
  const lkey = [bw, bh, lang].join('|');
  if (layCache.current.key !== lkey) {
    const a = t('outOfBit', { n: 88 });
    const b2 = t('outOf', { n: 100 });
    layCache.current = { key: lkey, lay: layoutOf(bw, bh, { cnt: a.length > b2.length ? a : b2, pct: '= 88.88…%', tag: t('bit') }) };
  }
  const lay = layCache.current.lay;
  const m: Model = s.model;
  const boardLabel = t('sheet', { f: m.d ? m.n + '/' + m.d : '-', n: m.cut >= 2 ? m.cut : 1, k: Math.min(m.shade, Math.max(1, m.cut)) });
  const panelBody = (
    <div className="pin">
      <div className="kick">{t('step', { i: s.beat + 1, n: NB })}</div>
      <h2>{t('h' + s.beat)}</h2>
      <p className="prompt" data-region="ai_line">{t('p' + s.beat)}</p>
      {B.ask ? <p className="q">{t('q' + s.beat)}</p> : null}
      {shading && s.checked == null ? <p className="count">{t('tapShade')}</p> : null}
      {opt ? (
        <div className="opts" role="group" aria-label={t('q' + s.beat)} data-region="answer_options">
          {opt.ids.map((id) => {
            const done = s.pick != null;
            const c = done && id === opt.right ? ' right' : done && id === s.pick ? ' wrong' : '';
            return (
              <button key={id} className={'opt' + c} data-action="choose" data-id={id} type="button" aria-pressed={s.pick === id ? 'true' : 'false'} disabled={done}>
                {t('parts', { k: id })}
              </button>
            );
          })}
        </div>
      ) : null}
      {fbKey ? <p className={'fb ' + (fbKey.endsWith('ok') ? 'good' : 'warn')} role="status">{t(fbKey)}</p> : null}
    </div>
  );
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');
  const artTiles: any[] = [];
  for (let i = 0; i < 100; i++) {
    const c = Math.floor(i / 10);
    const r = i % 10;
    artTiles.push(<rect key={i} x={100 + c * 12.6 + 0.8} y={45 + r * 12.6 + 0.8} width={11} height={11} rx={2} fill={i < 75 ? PART : '#fff'} stroke={i < 75 ? PART_INK : GRID} strokeWidth={1} />);
  }
  return (
    <div
      ref={rootRef}
      className={cls}
      onClick={onRootClick}
      onKeyDown={onRootKey}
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
                ? BEATS.map((_, i) => (
                    <li key={i} className={i === s.beat ? 'cur' : i < s.beat || finished ? 'done' : ''}>
                      <b>{i < s.beat || finished ? <CheckMark /> : i + 1}</b>
                      <span>{t('pill' + i)}</span>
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
                <rect x="97" y="42" width="132" height="132" rx="6" fill="#E9EFF7" stroke={GRID} strokeWidth="1.5" />
                {artTiles}
                <path d="M137.8 45V108H125.2V171M163 45V171M200.8 45V108H188.2V171" fill="none" stroke={INK} strokeWidth="3.5" strokeLinecap="round" strokeLinejoin="round" />
                <g fontFamily={FONT} fontWeight="800" fill={INK} textAnchor="middle">
                  <text x="52" y="98" fontSize="44">3</text>
                  <text x="52" y="156" fontSize="44">4</text>
                </g>
                <line x1="32" y1="110" x2="72" y2="110" stroke={INK} strokeWidth="4" strokeLinecap="round" />
                <text x="280" y="122" fontFamily={FONT} fontSize="40" fontWeight="800" fill={GOOD} textAnchor="middle">75%</text>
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
            <svg id="board" ref={boardRef} viewBox={`0 0 ${bw} ${bh}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={boardLabel}>
              <g id="scene">{screen === 'app' ? drawScene(m, s.frame, lay, bw, t, s.sel, pickable) : null}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={screen !== 'app'}>
          <button className={'btn primary' + (nudge ? ' nudge' : '')} data-action="primary" id="primaryBtn" type="button" aria-disabled={primaryDisabled ? 'true' : 'false'}>
            <span className="tx" id="primaryTx">{last ? (finished ? t('finished') : t('fin')) : t('next')}</span>
          </button>
          {shading && s.checked == null ? (
            <button className={'btn check' + (s.sel.length ? ' ready' : '')} data-action="check" id="checkBtn" type="button" aria-disabled={pickable && s.sel.length ? 'false' : 'true'}>
              <span className="tx">{t('check')}</span>
            </button>
          ) : null}
          <button className="btn" data-action="reset" id="resetBtn" type="button" aria-label={t('reset')}>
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
          <div className="cf" id="cf" aria-hidden="true">
            {celebOpen
              ? Array.from({ length: 26 }, (_, i) => (
                  <motion.i key={i} style={{ left: ((i * 37) % 100) + '%', background: CONF[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />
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
            <li><b><CheckMark /></b>{'3/4 = ' + t('outOf', { n: 75 }) + ' = 75%'}</li>
            <li><b><CheckMark /></b>{'2/5 = ' + t('outOf', { n: 40 }) + ' = 40%'}</li>
            <li><b><CheckMark /></b>{'1/3 = ' + t('outOfBit', { n: 33 }) + ' = 33.33…%'}</li>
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
