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
// Target Meter: a fundraising tube with a 100% target line; the liquid runs past it so the class reads 120%, 156%, 191%, then runs it backwards from a percent to rupees.

const TOOL_ID = 'M2.S7.T7.C39.2D1'; // must equal the folder name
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

// ======================= the tool: Target Meter (Pattern A, the AI drives) =======================
// Sixteen beats = the plan's eight teaching steps; every step where the AI waits is split into an ask beat
// (the board hides the answer) and an answer beat (the board reveals it, the figure counts up).
// Every beat's board is a pure function of the beat index (beatScene); the AI verbs edit the scene off-script.
const BEAT_IDS = ['target', 'day1', 'ask_pct', 'show_40', 'days2_3', 'day4', 'ask_above', 'show_120', 'ask_day5', 'show_156', 'ask_day6', 'show_191', 'ask_150', 'show_7500', 'ask_210', 'show_10500'];
const STEP_OF = [1, 2, 3, 3, 4, 5, 6, 6, 7, 7, 7, 7, 8, 8, 8, 8];
const LAST = BEAT_IDS.length - 1;
const TARGET0 = 5000;
const TOP_PCT = 250; // the tube runs to 250%, so the 100% line sits at 40% of its height
const TICKS = [150, 200, 250];
type Scene = { target: number; amt: number; day: number; rev: boolean; showAmt: boolean; showPct: boolean; br: '' | 'ask' | 'ans' };
type Beat = Scene & { q: boolean; via: number };
const B = (amt: number, day: number, o: Partial<Beat> = {}): Beat => ({ target: TARGET0, amt, day, rev: false, showAmt: true, showPct: true, br: '', q: false, via: 0, ...o });
const BEATS: Beat[] = [
  B(0, 0),
  B(2000, 1, { showPct: false }),
  B(2000, 1, { showPct: false, q: true }),
  B(2000, 1),
  B(5000, 3, { via: 3500 }),
  B(6000, 4, { showPct: false }),
  B(6000, 4, { showPct: false, br: 'ask', q: true }),
  B(6000, 4, { br: 'ans' }),
  B(7800, 5, { showPct: false, q: true }),
  B(7800, 5, { br: 'ans' }),
  B(9550, 6, { showPct: false, q: true }),
  B(9550, 6, { br: 'ans' }),
  B(7500, 0, { rev: true, showAmt: false, q: true }),
  B(7500, 0, { rev: true, br: 'ans' }),
  B(10500, 0, { rev: true, showAmt: false, q: true }),
  B(10500, 0, { rev: true, br: 'ans' }),
];
const beatScene = (i: number): Scene => {
  const { q, via, ...sc } = BEATS[i];
  return sc;
};
const r2 = (v: number) => Math.round(v * 100) / 100;
const nf = (v: number) => {
  const x = r2(v);
  return Math.abs(x) >= 10000 ? x.toLocaleString('en-IN', { maximumFractionDigits: 2 }) : String(x);
};
const rs = (v: number) => '₹' + nf(v);
const pctOf = (sc: Scene, amt = sc.amt) => r2((amt / sc.target) * 100);
// educator request 2026-10-05: every question beat gets tap options, all graded, one try. The right id is read off the
// reveal beat that follows (i + 1), never typed; the distractors are the misconceptions each step targets. u = how an option reads.
type Opt = { ids: string[]; right: string; u: '%' | '₹' };
const nearTick = (p: number) => TICKS.reduce((a, b) => (Math.abs(b - p) < Math.abs(a - p) ? b : a));
const mkOpt = (u: '%' | '₹', right: number, wrong: number[]): Opt => ({
  u,
  right: String(r2(right)),
  ids: [right, ...wrong].map(r2).filter((v, k, a) => a.indexOf(v) === k).sort((a, b) => a - b).map(String),
});
const OPTS: Record<number, Opt> = {};
for (const i of [2, 8, 10]) {
  // amount -> percent: the reveal beat shows pctOf. q2: ÷100, the part still to go, divided the wrong way; above the line: forgot the 100%, stopped at the line, read the nearest mark
  const a = BEATS[i].amt, T = BEATS[i].target, p = pctOf(BEATS[i + 1]);
  OPTS[i] = mkOpt('%', p, p <= 100 ? [a / 100, 100 - p, (T / a) * 100] : [p - 100, 100, nearTick(p)]);
}
{
  // the part above the line: the reveal beat's bracket = amt - target. Distractors: the line itself, the whole reading, added instead of took away
  const b = BEATS[7];
  OPTS[6] = mkOpt('₹', b.amt - b.target, [b.target, b.amt, b.amt + b.target]);
}
for (const i of [12, 14]) {
  // percent -> rupees: the reveal beat shows its amount. Distractors: forgot the 100%, stopped at the line (or read the nearest mark), 150 added as rupees (or 100% counted twice)
  const T = BEATS[i].target, p = pctOf(BEATS[i]), v = BEATS[i + 1].amt, tk = nearTick(p);
  OPTS[i] = mkOpt('₹', v, [(T * (p - 100)) / 100, tk === p ? T : (T * tk) / 100, tk === p ? T + p : T + v]);
}
const optLabel = (o: Opt, id: string) => (o.u === '%' ? nf(+id) + '%' : rs(+id));
// the one-line working shown with the feedback, mirroring the reveal beat's sum
const optWork = (i: number) => {
  const b = BEATS[i], v = +OPTS[i].right;
  if (OPTS[i].u === '%') return `${nf(b.amt)} ÷ ${nf(b.target)} × 100 = ${nf(v)}%`;
  return b.rev ? `${rs(b.target)} + ${rs(v - b.target)} = ${rs(v)}` : `${rs(b.amt)} − ${rs(b.target)} = ${rs(v)}`;
};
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
const fitPx = (s: string, maxW: number, base: number, wt = 600) => Math.max(12, Math.min(base, (base * Math.max(1, maxW)) / Math.max(1, tw(s, base, wt))));
const reduceMotion = () => {
  try { return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches); } catch { return false; }
};
const easeOut = (x: number) => 1 - Math.pow(1 - clamp(x, 0, 1), 3);
const Tick = () => (
  <svg viewBox="0 0 16 16" width="0.95em" height="0.95em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
    <path d="M3 8.5 6.5 12 13 4.5" />
  </svg>
);
const CONF = ['#4A4DC9', '#FF7212', '#F2A93B', '#1E9E62', '#3E7CC0', '#FC9145'];

const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Target Meter', hi: 'लक्ष्य मीटर', gu: 'લક્ષ્ય મીટર' },
  startTag: { en: '100% is a mark, not the end.', hi: '100% एक निशान है, अंत नहीं।', gu: '100% એક નિશાન છે, અંત નહીં.' },
  startArt: { en: 'A fundraising meter with a target line', hi: 'लक्ष्य रेखा वाला चंदा मीटर', gu: 'લક્ષ્ય રેખા વાળું ફાળા મીટર' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  fin: { en: 'Finish', hi: 'पूरा करो', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished', hi: 'पूरा हुआ', gu: 'પૂર્ણ થયું' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  kick: { en: 'Step {i} of {n}', hi: 'चरण {i} / {n}', gu: 'પગલું {i} / {n}' },
  n0: { en: 'The target', hi: 'लक्ष्य', gu: 'લક્ષ્ય' },
  n1: { en: 'Day 1', hi: 'दिन 1', gu: 'દિવસ 1' },
  n2: { en: 'What percent?', hi: 'कितना प्रतिशत?', gu: 'કેટલા ટકા?' },
  n3: { en: 'Day 1 = 40%', hi: 'दिन 1 = 40%', gu: 'દિવસ 1 = 40%' },
  n4: { en: 'Days 2 and 3', hi: 'दिन 2 और 3', gu: 'દિવસ 2 અને 3' },
  n5: { en: 'Day 4', hi: 'दिन 4', gu: 'દિવસ 4' },
  n6: { en: 'Above the line?', hi: 'रेखा के ऊपर?', gu: 'રેખાની ઉપર?' },
  n7: { en: 'Day 4 = 120%', hi: 'दिन 4 = 120%', gu: 'દિવસ 4 = 120%' },
  n8: { en: 'Day 5?', hi: 'दिन 5?', gu: 'દિવસ 5?' },
  n9: { en: 'Day 5 = 156%', hi: 'दिन 5 = 156%', gu: 'દિવસ 5 = 156%' },
  n10: { en: 'Day 6?', hi: 'दिन 6?', gu: 'દિવસ 6?' },
  n11: { en: 'Day 6 = 191%', hi: 'दिन 6 = 191%', gu: 'દિવસ 6 = 191%' },
  n12: { en: 'Backwards: 150%', hi: 'उल्टा: 150%', gu: 'ઊલટું: 150%' },
  n13: { en: '150% = ₹7500', hi: '150% = ₹7500', gu: '150% = ₹7500' },
  n14: { en: 'Backwards: 210%', hi: 'उल्टा: 210%', gu: 'ઊલટું: 210%' },
  n15: { en: '210% = ₹10,500', hi: '210% = ₹10,500', gu: '210% = ₹10,500' },
  p0: {
    en: 'This line is the target. Five thousand rupees. We are calling it one hundred percent.',
    hi: 'यह रेखा लक्ष्य है। पाँच हज़ार रुपये। हम इसे सौ प्रतिशत कह रहे हैं।',
    gu: 'આ રેખા લક્ષ્ય છે. પાંચ હજાર રૂપિયા. આપણે તેને સો ટકા કહીએ છીએ.',
  },
  p1: {
    en: 'Day one, two thousand. Look where it lands. Not even half way.',
    hi: 'पहला दिन, दो हज़ार। देखो यह कहाँ पहुँचा। आधे तक भी नहीं।',
    gu: 'પહેલો દિવસ, બે હજાર. જુઓ તે ક્યાં પહોંચ્યું. અડધે સુધી પણ નહીં.',
  },
  p2: { en: '₹2000 in the meter. The target is ₹5000.', hi: 'मीटर में ₹2000। लक्ष्य ₹5000 है।', gu: 'મીટરમાં ₹2000. લક્ષ્ય ₹5000 છે.' },
  q2: { en: 'What percent is that?', hi: 'यह कितना प्रतिशत है?', gu: 'તે કેટલા ટકા છે?' },
  p3: { en: 'Forty percent. ₹2000 out of ₹5000 is 40%.', hi: 'चालीस प्रतिशत। ₹5000 में से ₹2000 यानी 40%।', gu: 'ચાળીસ ટકા. ₹5000માંથી ₹2000 એટલે 40%.' },
  p4: {
    en: 'Day two, ₹3500: seventy percent. Day three, he hits it exactly. The meter sits right on the line. A hundred percent.',
    hi: 'दूसरा दिन, ₹3500: सत्तर प्रतिशत। तीसरा दिन, वह ठीक लक्ष्य पर पहुँचता है। मीटर ठीक रेखा पर है। सौ प्रतिशत।',
    gu: 'બીજો દિવસ, ₹3500: સિત્તેર ટકા. ત્રીજો દિવસ, તે બરાબર લક્ષ્ય પર પહોંચે છે. મીટર બરાબર રેખા પર છે. સો ટકા.',
  },
  p5: {
    en: 'Day four, six thousand. And the meter does not stop at the line. It keeps going.',
    hi: 'चौथा दिन, छह हज़ार। और मीटर रेखा पर नहीं रुकता। यह आगे बढ़ता जाता है।',
    gu: 'ચોથો દિવસ, છ હજાર. અને મીટર રેખા પર અટકતું નથી. તે આગળ વધતું જ જાય છે.',
  },
  p6: { en: 'Day four: ₹6000. Look at the part above the line.', hi: 'चौथा दिन: ₹6000। रेखा के ऊपर वाला भाग देखो।', gu: 'ચોથો દિવસ: ₹6000. રેખાની ઉપરનો ભાગ જુઓ.' },
  q6: { en: 'How much is sticking out above the line?', hi: 'रेखा के ऊपर कितना निकला हुआ है?', gu: 'રેખાની ઉપર કેટલું બહાર નીકળ્યું છે?' },
  p7: {
    en: '₹1000. And a thousand is what part of five thousand? A fifth, twenty percent. So the whole thing is a hundred and twenty percent.',
    hi: '₹1000। और एक हज़ार, पाँच हज़ार का कौन-सा भाग है? पाँचवाँ भाग, बीस प्रतिशत। तो पूरा एक सौ बीस प्रतिशत है।',
    gu: '₹1000. અને એક હજાર, પાંચ હજારનો કયો ભાગ છે? પાંચમો ભાગ, વીસ ટકા. તો આખું એકસો વીસ ટકા છે.',
  },
  p8: { en: 'Day five, ₹7800. Your turn to tell me the percentages.', hi: 'पाँचवाँ दिन, ₹7800। अब तुम मुझे प्रतिशत बताओ।', gu: 'પાંચમો દિવસ, ₹7800. હવે તમે મને ટકા કહો.' },
  q8: { en: 'What percent is ₹7800?', hi: '₹7800 कितना प्रतिशत है?', gu: '₹7800 કેટલા ટકા છે?' },
  p9: { en: '156%. ₹2800 sits above the line, and that is 56% more.', hi: '156%। रेखा के ऊपर ₹2800 है, यानी 56% और।', gu: '156%. રેખાની ઉપર ₹2800 છે, એટલે 56% વધુ.' },
  p10: { en: 'Day six, ₹9550.', hi: 'छठा दिन, ₹9550।', gu: 'છઠ્ઠો દિવસ, ₹9550.' },
  q10: { en: 'What percent is ₹9550?', hi: '₹9550 कितना प्रतिशत है?', gu: '₹9550 કેટલા ટકા છે?' },
  p11: { en: '191%. ₹4550 sits above the line, and that is 91% more.', hi: '191%। रेखा के ऊपर ₹4550 है, यानी 91% और।', gu: '191%. રેખાની ઉપર ₹4550 છે, એટલે 91% વધુ.' },
  p12: { en: 'Now I run it backwards. I set the percentage: 150%.', hi: 'अब मैं इसे उल्टा चलाता हूँ। मैं प्रतिशत रखता हूँ: 150%।', gu: 'હવે હું તેને ઊલટું ચલાવું છું. હું ટકા મૂકું છું: 150%.' },
  q12: { en: 'How many rupees is 150%?', hi: '150% कितने रुपये हैं?', gu: '150% કેટલા રૂપિયા છે?' },
  p13: { en: '₹7500. The line is ₹5000, and 50% more is ₹2500.', hi: '₹7500। रेखा ₹5000 है, और 50% और यानी ₹2500।', gu: '₹7500. રેખા ₹5000 છે, અને 50% વધુ એટલે ₹2500.' },
  p14: { en: 'Now 210%.', hi: 'अब 210%।', gu: 'હવે 210%.' },
  q14: { en: 'How many rupees is 210%?', hi: '210% कितने रुपये हैं?', gu: '210% કેટલા રૂપિયા છે?' },
  p15: { en: '₹10,500. The line is ₹5000, and 110% more is ₹5500.', hi: '₹10,500। रेखा ₹5000 है, और 110% और यानी ₹5500।', gu: '₹10,500. રેખા ₹5000 છે, અને 110% વધુ એટલે ₹5500.' },
  fbOk: { en: 'Right! {w}.', hi: 'सही! {w}।', gu: 'સાચું! {w}.' },
  fbNo: { en: 'Not quite. The answer is {v}: {w}.', hi: 'पूरी तरह नहीं। सही उत्तर {v} है: {w}।', gu: 'બરાબર નથી. સાચો જવાબ {v} છે: {w}.' },
  offH: { en: 'The AI’s own numbers', hi: 'AI की अपनी संख्याएँ', gu: 'AI ની પોતાની સંખ્યાઓ' },
  offBoth: { en: '{a} is {p}% of the {t} target.', hi: '{a}, {t} के लक्ष्य का {p}% है।', gu: '{a}, {t}ના લક્ષ્યના {p}% છે.' },
  offPct: { en: '{a} in the meter. The target is {t}.', hi: 'मीटर में {a}। लक्ष्य {t} है।', gu: 'મીટરમાં {a}. લક્ષ્ય {t} છે.' },
  offPctQ: { en: 'What percent is that?', hi: 'यह कितना प्रतिशत है?', gu: 'તે કેટલા ટકા છે?' },
  offAmt: { en: '{p}% of the {t} target.', hi: '{t} के लक्ष्य का {p}%।', gu: '{t}ના લક્ષ્યના {p}%.' },
  offAmtQ: { en: 'How many rupees is that?', hi: 'यह कितने रुपये हैं?', gu: 'તે કેટલા રૂપિયા છે?' },
  flag: { en: 'TARGET · 100% · {t}', hi: 'लक्ष्य · 100% · {t}', gu: 'લક્ષ્ય · 100% · {t}' },
  flagA: { en: 'TARGET', hi: 'लक्ष्य', gu: 'લક્ષ્ય' },
  flagB: { en: '100% · {t}', hi: '100% · {t}', gu: '100% · {t}' },
  day: { en: 'Day {d}', hi: 'दिन {d}', gu: 'દિવસ {d}' },
  coll: { en: 'Collected', hi: 'जमा', gu: 'જમા' },
  rev: { en: 'Backwards', hi: 'उल्टा', gu: 'ઊલટું' },
  boardAria: {
    en: 'Target meter. The target line is {t}, called 100%. The meter shows {a}, {p}.',
    hi: 'लक्ष्य मीटर। लक्ष्य रेखा {t} है, जिसे 100% कहा गया है। मीटर {a}, {p} दिखाता है।',
    gu: 'લક્ષ્ય મીટર. લક્ષ્ય રેખા {t} છે, જેને 100% કહ્યું છે. મીટર {a}, {p} બતાવે છે.',
  },
  c_title: { en: 'Past 100%!', hi: '100% से आगे!', gu: '100% થી આગળ!' },
  c_sub: { en: '100% is a mark on the scale.', hi: '100% पैमाने पर एक निशान है।', gu: '100% માપ પરનું એક નિશાન છે.' },
  c_msg: { en: 'The meter does not stop at the line. Add the part above to 100%.', hi: 'मीटर रेखा पर नहीं रुकता। ऊपर वाला भाग 100% में जोड़ो।', gu: 'મીટર રેખા પર અટકતું નથી. ઉપરનો ભાગ 100%માં ઉમેરો.' },
  c_tag: { en: '100% + the part above = the reading', hi: '100% + ऊपर वाला भाग = पढ़त', gu: '100% + ઉપરનો ભાગ = વાંચન' },
};

const TOOL_CSS = `
/* a short landscape modal (431-519px, e.g. the CV at 1366x440-520): options in two columns so the answered panel (options + feedback) fits */
:where(.tp.lowh) .panel .opts{grid-template-columns:1fr 1fr}
:where(.tp){--part:#F2A93B;--part-soft:#FDEBCB;--part-ink:#8A5300;--fillb:#3E7CC0}
:where(.tp) .app{grid-template-columns:minmax(0,1fr)}
:where(.tp.short.land) main{grid-template-columns:minmax(0,1fr) minmax(260px,34%)}
:where(.tp) .steps li:not(.cur) span{display:none}
:where(.tp) .steps li:not(.cur){padding:2px}
:where(.tp) .steps{gap:2px}
:where(.tp.portrait) .ttl{display:none}
:where(.tp.portrait) .steps li:not(.cur){display:none}
:where(.tp) .panel .pin{flex-shrink:0}
:where(.tp) .panel .pin>*{flex-shrink:0}
:where(.tp) .panel h2{white-space:nowrap}
:where(.tp) .result .calc{font-size:clamp(16px,calc(1.7*var(--vw)),24px)}
:where(.tp.short) .result .calc{font-size:15px}
:where(.tp) .result .calc{min-width:0}
:where(.tp) .result .calc .nw{white-space:nowrap}
:where(.tp) .ccard .recap{grid-template-columns:1fr 1fr}
:where(.tp) .ccard .recap.one{grid-template-columns:1fr}
:where(.tp) .panel .opts,:where(.tp) .panel .fb{margin-top:8px}
:where(.tp.short) .panel .opts,:where(.tp.short) .panel .fb{margin-top:2px}
:where(.tp.short) .pin.has-opts .kick{display:none}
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

  // one mutable model; bump() re-renders. disp = the level drawn now; dDay = the day label drawn now; cnt = count-up of a just-revealed figure
  const S = useRef<any>({ screen: 'start', beat: 0, sc: beatScene(0), pick: null, answers: {}, off: false, settled: true, disp: 0, dDay: 0, cnt: 1, newRev: '', celeb: false, finished: false });
  const raf = useRef<any>(0);
  const tm = useRef<any>(null);
  const focusTm = useRef<any>(null);
  const celebBtnRef = useRef<HTMLButtonElement | null>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(() => () => { cancelAnimationFrame(raf.current); clearTimeout(tm.current); clearTimeout(focusTm.current); }, []);

  const canNext = () => {
    const s = S.current;
    return s.screen === 'app' && !s.celeb && !s.finished && s.settled;
  };
  const snapshot = () => {
    const s = S.current, sc: Scene = s.sc;
    const p = pctOf(sc);
    return {
      toolId: TOOL_ID,
      screen: s.screen,
      stage: s.beat,
      stageCount: BEAT_IDS.length,
      beatId: BEAT_IDS[s.beat],
      teachingStep: STEP_OF[s.beat],
      canNext: canNext(),
      settled: s.settled,
      finished: s.finished,
      celebrationOpen: s.celeb,
      lang: langRef.current,
      offScript: s.off,
      target: sc.target,
      mode: sc.rev ? 'percent_to_amount' : 'amount_to_percent',
      day: sc.day || null,
      amount: sc.showAmt ? sc.amt : null,
      percent: sc.showPct ? p : null,
      amountShown: sc.showAmt,
      percentShown: sc.showPct,
      level: p,
      aboveLine: sc.amt > sc.target,
      aboveAmount: sc.br === 'ans' && sc.amt > sc.target ? r2(sc.amt - sc.target) : null,
      abovePercent: sc.br === 'ans' && sc.amt > sc.target ? r2(p - 100) : null,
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

  // ---------- motion: pour the liquid along segments, count a revealed figure up, then settle ----------
  const settle = () => {
    const s = S.current;
    s.settled = true;
    s.disp = s.sc.amt;
    s.dDay = s.sc.day;
    s.cnt = 1;
    render();
  };
  const animate = (segs: { to: number; dur: number; day: number }[], newRev: string, onCross: boolean) => {
    const s = S.current;
    cancelAnimationFrame(raf.current);
    clearTimeout(tm.current);
    s.settled = false;
    s.newRev = newRev;
    if (reduceMotion()) {
      tm.current = setTimeout(settle, 40);
      render();
      return;
    }
    const from = s.disp;
    const total = Math.max(newRev ? 700 : 0, segs.reduce((a, g) => a + g.dur, 0));
    s.cnt = newRev ? 0 : 1;
    let t0 = 0;
    let crossed = false;
    const frame = (now: number) => {
      if (!t0) t0 = now;
      const el = now - t0;
      let lvl = from, acc = 0, prev = from, day = s.dDay;
      for (const g of segs) {
        if (el >= acc + g.dur) { lvl = g.to; prev = g.to; day = g.day; acc += g.dur; continue; }
        lvl = prev + (g.to - prev) * easeOut((el - acc) / Math.max(1, g.dur));
        day = g.day;
        break;
      }
      s.disp = lvl;
      s.dDay = day;
      if (newRev) s.cnt = easeOut(el / 700);
      if (onCross && !crossed && lvl > s.sc.target) { crossed = true; Snd.cue('snap'); }
      if (el >= total) { settle(); return; }
      bump();
      raf.current = requestAnimationFrame(frame);
    };
    raf.current = requestAnimationFrame(frame);
    render();
  };
  const pourDur = (a: number, b: number, tg: number) => Math.round(300 + Math.min(600, (Math.abs(b - a) / tg) * 400));

  // ---------- beats ----------
  const enterBeat = (i: number) => {
    const s = S.current;
    const old: Scene = s.sc;
    const bt = BEATS[i];
    s.beat = i;
    s.sc = beatScene(i);
    s.off = false;
    s.pick = null;
    const segs: { to: number; dur: number; day: number }[] = [];
    if (bt.via) {
      segs.push({ to: bt.via, dur: pourDur(s.disp, bt.via, bt.target), day: bt.day - 1 });
      segs.push({ to: bt.via, dur: 650, day: bt.day - 1 });
      segs.push({ to: bt.amt, dur: pourDur(bt.via, bt.amt, bt.target), day: bt.day });
    } else if (Math.abs(s.disp - bt.amt) > 0.001) {
      segs.push({ to: bt.amt, dur: pourDur(s.disp, bt.amt, bt.target), day: bt.day });
    } else {
      s.dDay = bt.day;
    }
    const newRev = bt.showPct && !old.showPct ? 'pct' : bt.showAmt && !old.showAmt ? 'amt' : '';
    if (segs.length) Snd.cue('draw');
    if (newRev) Snd.cue('count');
    if (!segs.length && !newRev) {
      cancelAnimationFrame(raf.current);
      clearTimeout(tm.current);
      s.settled = false;
      tm.current = setTimeout(settle, reduceMotion() ? 40 : 250);
      render();
      return;
    }
    animate(segs, newRev, !old.rev && old.amt <= old.target);
  };
  const start = () => {
    const s = S.current;
    if (s.screen === 'app') return false;
    s.screen = 'app';
    s.celeb = false;
    Snd.cue('start');
    ev('started', {});
    s.disp = 0;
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
        '100% is the target line, not the top: ₹6000 against a ₹5000 target is 100% + 20% = 120%.',
        'Above the line, work out the extra as a percent of the target and add it to 100% (₹7800 = 156%, ₹9550 = 191%); backwards, 150% = ₹7500 and 210% = ₹10,500.',
      ],
    });
    render();
    return true;
  };
  const reset = () => {
    const s = S.current;
    s.screen = 'app';
    s.celeb = false;
    s.finished = false;
    s.answers = {};
    Snd.cue('reset');
    ev('reset', {});
    enterBeat(0);
    return true;
  };
  // the student taps an option (or the agent relays a spoken answer): one try, then the right one is shown
  const choose = (id: any) => {
    const s = S.current;
    const o: Opt | null = s.screen === 'app' && !s.off && !s.celeb && !s.finished ? OPTS[s.beat] || null : null;
    const k0 = String(id == null ? '' : id).toLowerCase().replace(/\s+/g, '').replace(/rupees?|percent|rs\.?|inr|[₹%,]/g, '');
    const k = k0 !== '' && isFinite(Number(k0)) ? String(r2(Number(k0))) : k0;
    if (!o || !o.ids.includes(k) || s.pick != null) return false;
    s.pick = k;
    const ok = k === o.right;
    s.answers = { ...s.answers, [BEAT_IDS[s.beat]]: { picked: k, correct: ok } };
    Snd.cue(ok ? 'good' : 'bad');
    ev('answer_checked', { stage: s.beat, beatId: BEAT_IDS[s.beat], picked: k, correct: ok });
    render();
    return snapshot();
  };
  // off-script verbs: change the board directly, real maths, push state
  const edit = (verb: string, nx: Scene, detail: any = {}) => {
    const s = S.current;
    const old: Scene = s.sc;
    if (s.screen !== 'app') { s.screen = 'app'; s.celeb = false; }
    s.sc = nx;
    s.off = true;
    ev('board_changed', { verb, ...detail });
    const segs = Math.abs(s.disp - nx.amt) > 0.001 ? [{ to: nx.amt, dur: pourDur(s.disp, nx.amt, nx.target), day: nx.day }] : [];
    const newRev = nx.showPct && !old.showPct ? 'pct' : nx.showAmt && !old.showAmt ? 'amt' : '';
    if (segs.length) Snd.cue('draw');
    if (!segs.length && !newRev) { s.dDay = nx.day; render(); return snapshot(); }
    animate(segs, newRev, old.amt <= old.target);
    return snapshot();
  };
  const setTarget = (v: any) => {
    const x = numArg(v, 1, 1e8);
    if (x == null) return { error: 'target must be a positive number of rupees' };
    return edit('setTarget', { target: r2(x), amt: 0, day: 0, rev: false, showAmt: true, showPct: true, br: '' }, { target: r2(x) });
  };
  const pour = (v: any, d?: any) => {
    const sc0: Scene = S.current.sc;
    const x = numArg(v, 0, (sc0.target * TOP_PCT) / 100);
    if (x == null) return { error: 'amount must be between 0 and ' + nf((sc0.target * TOP_PCT) / 100) + ' (the top of the tube is ' + TOP_PCT + '%)' };
    const dy = numArg(d, 1, 99);
    return edit('pour', { ...sc0, amt: r2(x), day: dy == null ? 0 : Math.round(dy), rev: false, showAmt: true, showPct: false, br: '' }, { amount: r2(x) });
  };
  const readPercent = () => {
    const sc0: Scene = S.current.sc;
    edit('readPercent', { ...sc0, showAmt: true, showPct: true, br: sc0.amt > sc0.target ? 'ans' : '' });
    return { percent: pctOf(sc0), amount: sc0.amt, target: sc0.target };
  };
  const setPercent = (p: any) => {
    const sc0: Scene = S.current.sc;
    const x = numArg(p, 0, TOP_PCT);
    if (x == null) return { error: 'percent must be between 0 and ' + TOP_PCT };
    return edit('setPercent', { ...sc0, amt: r2((sc0.target * x) / 100), day: 0, rev: true, showAmt: false, showPct: true, br: '' }, { percent: r2(x) });
  };
  const readAmount = () => {
    const sc0: Scene = S.current.sc;
    edit('readAmount', { ...sc0, showAmt: true, showPct: true, br: sc0.amt > sc0.target ? 'ans' : '' });
    return { amount: sc0.amt, percent: pctOf(sc0), target: sc0.target };
  };

  const api: Record<string, any> = {
    start,
    next,
    gotoStep,
    reset,
    finish,
    celebrate: openCeleb,
    choose,
    setTarget,
    pour,
    readPercent,
    setPercent,
    readAmount,
    setLang: (l: any) => { setLangState(normLang(l)); return true; },
    setParam: (name: string, value: any) => {
      if (name === 'lang') { setLangState(normLang(value)); return true; }
      if (name === 'muted') { setSound(!value); return true; }
      if (name === 'target') return setTarget(value);
      if (name === 'amount') return pour(value);
      if (name === 'percent') return setPercent(value);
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
  const screen = s.screen;
  const beat = s.beat;
  const okNext = canNext();
  const opt: Opt | null = !s.off && screen === 'app' ? OPTS[beat] || null : null;
  const nudge = okNext && (!opt || s.pick != null);
  const P = pctOf(sc);
  const above = r2(sc.amt - sc.target), abP = r2(P - 100);

  // panel working lines (answer beats, or off-script once both figures are shown)
  const lines: string[] = [];
  const both = sc.showAmt && sc.showPct && sc.amt > 0;
  if (!s.off && BEATS[beat].via) lines.push(`${nf(BEATS[beat].via)} ÷ ${nf(sc.target)} × 100 = ${nf(pctOf(sc, BEATS[beat].via))}%`);
  if (both && (s.off || (s.settled && (beat === 3 || beat === 4 || sc.br === 'ans')))) {
    if (sc.amt <= sc.target) lines.push(`${nf(sc.amt)} ÷ ${nf(sc.target)} × 100 = ${nf(P)}%`);
    else if (!sc.rev) {
      lines.push(`${nf(above)} ÷ ${nf(sc.target)} × 100 = ${nf(abP)}%`);
      lines.push(`100% + ${nf(abP)}% = ${nf(P)}%`);
    } else {
      lines.push(`${nf(P)}% = 100% + ${nf(abP)}%`);
      lines.push(`${rs(sc.target)} + ${rs(above)} = ${rs(sc.amt)}`);
    }
  }
  if (!s.off && beat === 4 && !s.settled) lines.length = 0;
  let prompt = '', qTxt = '';
  if (s.off) {
    const a = rs(sc.amt), tg = rs(sc.target);
    if (both || (sc.showAmt && sc.showPct)) prompt = t('offBoth', { a, p: nf(P), t: tg });
    else if (!sc.showPct) { prompt = t('offPct', { a, t: tg }); qTxt = t('offPctQ'); }
    else { prompt = t('offAmt', { p: nf(P), t: tg }); qTxt = t('offAmtQ'); }
  } else {
    prompt = t('p' + beat);
    if (BEATS[beat].q) qTxt = t('q' + beat);
  }
  const panelBody = (
    <div className={'pin' + (opt ? ' has-opts' : '')}>
      <div className="kick">{t('kick', { i: beat + 1, n: BEAT_IDS.length })}</div>
      <h2>{s.off ? t('offH') : t('n' + beat)}</h2>
      <p className="prompt">{prompt}</p>
      {qTxt ? <p className="q">{qTxt}</p> : null}
      {opt ? (
        <div className="opts" role="group" aria-label={qTxt} data-region="answer_options">
          {opt.ids.map((id) => {
            const done = s.pick != null;
            const c = !done ? '' : id === opt.right ? ' right' : id === s.pick ? ' wrong' : '';
            return (
              <button key={id} type="button" className={'opt' + c} data-action="choose" data-id={id} disabled={done}
                aria-pressed={s.pick === id ? 'true' : 'false'} onClick={() => choose(id)}>
                {optLabel(opt, id)}
              </button>
            );
          })}
        </div>
      ) : null}
      {opt && s.pick != null ? (
        <p className={'fb' + (s.pick === opt.right ? ' good' : ' warn')} role="status">
          {s.pick === opt.right ? t('fbOk', { w: optWork(beat) }) : t('fbNo', { v: optLabel(opt, opt.right), w: optWork(beat) })}
        </p>
      ) : null}
      {lines.length ? (
        <div className="result" data-region="working">
          {lines.map((l, i) => (
            <div className="calc" key={i}>
              {(() => {
                const k = l.lastIndexOf(' = ');
                return k < 0 ? <span className="nw">{l}</span> : (<><span className="nw">{l.slice(0, k)}</span> <span className="nw">{l.slice(k + 1)}</span></>);
              })()}
            </div>
          ))}
        </div>
      ) : null}
    </div>
  );
  const sig = [screen, lang, beat, s.off ? JSON.stringify(sc) : '', s.pick, lines.length, Math.round(W), Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  // board
  const drawBoard = () => {
    const sw = SW, sh = SH;
    const fs = clamp(Math.min(sw / 32, sh / 15), 12, 30);
    const pad = Math.max(10, fs * 0.6);
    const yT = pad + fs * 0.5, yB = sh - pad;
    const tubeW = clamp(Math.min(sw * 0.085, (yB - yT) / 4), 26, 84), r = tubeW / 2;
    const y0 = yB - r * 0.7, yTop = yT + r * 0.7;
    const yOf = (p: number) => y0 - (clamp(p, 0, TOP_PCT) / TOP_PCT) * (y0 - yTop);
    const fsB = Math.max(12, fs * 0.9);
    const leftRes = Math.max(tw('₹5500', fsB, 800), tw('110%', fsB, 700)) + fs * 1.3;
    const tubeX = pad + leftRes, tubeR = tubeX + tubeW, tcx = tubeX + r;
    const yTg = yOf(100);
    // ticks (right of the tube)
    const fsT = Math.max(12, fs * 0.78);
    const tickX = tubeR + fs * 0.35;
    const tickLabW = tw('250%', fsT, 600) + fs * 0.6;
    // the target flag
    const fsF = Math.max(12, fs * 0.85);
    const flagX = tubeR + 6;
    const flagAvail = sw - pad - flagX - fs * 0.8;
    const one = t('flag', { t: rs(sc.target) });
    const twoLine = tw(one, fsF, 700) > flagAvail;
    const fA = t('flagA'), fB = t('flagB', { t: rs(sc.target) });
    const fsF2 = twoLine ? Math.min(fsF, fitPx(fA, flagAvail, fsF, 700), fitPx(fB, flagAvail, fsF, 700)) : fsF;
    const flagTW = twoLine ? Math.max(tw(fA, fsF2, 700), tw(fB, fsF2, 700)) : tw(one, fsF2, 700);
    const flagW = flagTW + fs * 0.9, flagH = twoLine ? fsF2 * 2.6 : fsF2 * 1.65;
    const flagTop = yTg - flagH / 2;
    // readout (right third, above the flag)
    const readX = tickX + tickLabW + fs * 0.6, readR = sw - pad;
    const zoneT = yT, zoneB = flagTop - fs * 0.5;
    const rw = Math.max(40, readR - readX), rh = Math.max(40, zoneB - zoneT);
    const sz0 = [fs * 1.1, fs * 2.5, fs * 2];
    const LH = 1.5; // line box per text (fits Devanagari/Gujarati ascent+descent)
    const k = Math.min(1, rh / (LH * (sz0[0] + sz0[1] + sz0[2])));
    const lvlP = (s.disp / sc.target) * 100;
    const dayTxt = sc.rev ? t('rev') : s.dDay ? t('day', { d: s.dDay }) : t('coll');
    const amtTxt = sc.showAmt ? rs(s.newRev === 'amt' ? sc.amt * s.cnt : s.disp) : '₹ ?';
    const pctTxt = sc.showPct ? nf(Math.round(s.newRev === 'pct' ? P * s.cnt : lvlP)) + '%' : '? %';
    const pctFin = sc.showPct && s.settled ? nf(P) + '%' : pctTxt;
    const f1 = Math.max(12, Math.min(sz0[0] * k, fitPx(dayTxt, rw, sz0[0] * k, 600)));
    const f2 = Math.max(12, Math.min(sz0[1] * k, fitPx('₹10,500', rw, sz0[1] * k, 800)));
    const f3 = Math.max(12, Math.min(sz0[2] * k, fitPx('191%', rw, sz0[2] * k, 800)));
    const blockH = LH * (f1 + f2 + f3);
    const rTop = zoneT + Math.max(0, (rh - blockH) / 2);
    const rcx = readX + rw / 2;
    const yLv = yOf(lvlP);
    const over = lvlP > 100.0001;
    const liqX = tubeX + 3, liqW = tubeW - 6;
    // bracket (left of the tube) for the part above the line
    const showBr = sc.br && sc.amt > sc.target && s.settled;
    const yLvF = yOf(P);
    const brX = tubeX - fs * 0.55;
    const brMid = (yTg + yLvF) / 2;
    const brA = sc.br === 'ans' ? rs(above) : '₹ ?';
    const brP = sc.br === 'ans' ? nf(abP) + '%' : '';
    const brPx = Math.min(fsB, fitPx(brA, leftRes - fs * 0.9, fsB, 800));
    const dur = reduceMotion() ? 0 : 0.35;
    return (
      <g>
        <defs>
          <clipPath id="tm8-tube">
            <rect x={liqX} y={yT + 3} width={liqW} height={yB - yT - 6} rx={liqW / 2} />
          </clipPath>
          <linearGradient id="tm8-glass" x1="0" x2="1" y1="0" y2="0">
            <stop offset={0} stopColor="#FFFFFF" stopOpacity={0} />
            <stop offset={0.3} stopColor="#FFFFFF" stopOpacity={0.55} />
            <stop offset={0.55} stopColor="#FFFFFF" stopOpacity={0} />
          </linearGradient>
        </defs>

        {/* the tube */}
        <g data-region="meter_tube">
          <rect x={tubeX} y={yT} width={tubeW} height={yB - yT} rx={r} fill="#FFFFFF" stroke="var(--grid)" strokeWidth={3} />
        </g>
        {/* the liquid: blue up to the line, amber above it */}
        <g data-region="liquid" clipPath="url(#tm8-tube)">
          {s.disp > 0 ? (
            <rect x={liqX} y={Math.max(yLv, yTg)} width={liqW} height={Math.max(0, yB - Math.max(yLv, yTg))} fill="var(--fillb)" />
          ) : null}
          {over ? <rect data-region="beyond_part" x={liqX} y={yLv} width={liqW} height={Math.max(0, yTg - yLv)} fill="var(--part)" /> : null}
          {s.disp > 0 ? <rect x={liqX} y={yLv} width={liqW} height={Math.min(3, yB - yLv)} fill="#FFFFFF" opacity={0.45} /> : null}
        </g>
        <rect x={tubeX + tubeW * 0.14} y={yT + r * 0.6} width={tubeW * 0.32} height={Math.max(0, yB - yT - r * 1.2)} rx={tubeW * 0.16} fill="url(#tm8-glass)" pointerEvents="none" />

        {/* overflow marks */}
        <g data-region="overflow_ticks">
          {TICKS.map((p) => (
            <g key={p}>
              <line x1={tubeX + 4} y1={yOf(p)} x2={tubeR - 4} y2={yOf(p)} stroke="var(--grid)" strokeWidth={1.5} strokeDasharray="4 4" />
              <line x1={tubeR - 2} y1={yOf(p)} x2={tickX + fs * 0.1} y2={yOf(p)} stroke="var(--grid)" strokeWidth={2} />
              <text x={tickX + fs * 0.3} y={yOf(p)} dominantBaseline="central" fontSize={fsT} fontWeight={600} fill="var(--muted)">{p + '%'}</text>
            </g>
          ))}
        </g>

        {/* the target line and its flag */}
        <g data-region="target_line">
          <line x1={tubeX - 8} y1={yTg} x2={tubeR + 6} y2={yTg} stroke="var(--ink)" strokeWidth={4} strokeLinecap="round" />
          <path d={`M${flagX},${yTg} L${flagX + fs * 0.45},${flagTop} L${flagX + flagW + fs * 0.45},${flagTop} L${flagX + flagW + fs * 0.45},${flagTop + flagH} L${flagX + fs * 0.45},${flagTop + flagH} Z`}
            fill="var(--ink)" />
          {twoLine ? (
            <g>
              <text x={flagX + fs * 0.45 + flagW / 2} y={flagTop + flagH * 0.3} dominantBaseline="central" textAnchor="middle" fontSize={fsF2} fontWeight={800} fill="#FFFFFF">{fA}</text>
              <text x={flagX + fs * 0.45 + flagW / 2} y={flagTop + flagH * 0.7} dominantBaseline="central" textAnchor="middle" fontSize={fsF2} fontWeight={700} fill="#FFFFFF">{fB}</text>
            </g>
          ) : (
            <text x={flagX + fs * 0.45 + flagW / 2} y={yTg} dominantBaseline="central" textAnchor="middle" fontSize={fsF2} fontWeight={700} fill="#FFFFFF">{one}</text>
          )}
        </g>

        {/* the part above the line, bracketed */}
        {showBr ? (
          <motion.g data-region="above_line" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: dur }}>
            <path d={`M${brX + fs * 0.35},${yTg} H${brX} V${yLvF} H${brX + fs * 0.35}`} fill="none" stroke="var(--part-ink)" strokeWidth={2.5} strokeLinejoin="round" />
            <text x={brX - fs * 0.35} y={brP ? brMid - brPx * 0.78 : brMid} dominantBaseline="central" textAnchor="end" fontSize={brPx} fontWeight={800} fill="var(--part-ink)">{brA}</text>
            {brP ? <text x={brX - fs * 0.35} y={brMid + brPx * 0.78} dominantBaseline="central" textAnchor="end" fontSize={brPx} fontWeight={700} fill="var(--part-ink)">{brP}</text> : null}
          </motion.g>
        ) : null}

        {/* the day's figure and the percentage reading */}
        <g data-region="day_readout">
          <text x={rcx} y={rTop + (LH * f1) / 2} dominantBaseline="central" textAnchor="middle" fontSize={f1} fontWeight={600} fill="var(--muted)">{dayTxt}</text>
          <text x={rcx} y={rTop + LH * f1 + (LH * f2) / 2} dominantBaseline="central" textAnchor="middle" fontSize={f2} fontWeight={800} fill={sc.showAmt ? 'var(--ink)' : 'var(--primary)'}>{amtTxt}</text>
        </g>
        <g data-region="percent_reading">
          <text x={rcx} y={rTop + LH * (f1 + f2) + (LH * f3) / 2} dominantBaseline="central" textAnchor="middle" fontSize={f3} fontWeight={800}
            fill={!sc.showPct ? 'var(--primary)' : over ? 'var(--part-ink)' : 'var(--fillb)'}>{pctFin}</text>
        </g>
      </g>
    );
  };

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', F.land && !F.short && H < 520 && 'lowh'].filter(Boolean).join(' ');
  const celebOpen = s.celeb;
  const recap = ['₹5000 = 100%', '₹6000 = 120%', '₹9550 = 191%', '210% = ₹10,500'];
  const ariaBoard = t('boardAria', { t: rs(sc.target), a: sc.showAmt ? rs(sc.amt) : '₹ ?', p: sc.showPct ? nf(P) + '%' : '? %' });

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
                <rect x="120" y="12" width="44" height="192" rx="22" fill="#FFFFFF" stroke="#C3D6EA" strokeWidth="3" />
                <rect x="124" y="128" width="36" height="72" rx="0" fill="#3E7CC0" />
                <rect x="124" y="180" width="36" height="20" rx="18" fill="#3E7CC0" />
                <rect x="124" y="92" width="36" height="36" fill="#F2A93B" />
                {[60, 40].map((y) => (
                  <line key={y} x1="126" y1={y} x2="158" y2={y} stroke="#C3D6EA" strokeWidth="2" strokeDasharray="4 4" />
                ))}
                <line x1="110" y1="128" x2="170" y2="128" stroke="#1E2040" strokeWidth="5" strokeLinecap="round" />
                <path d="M172,128 L182,112 L300,112 L300,144 L182,144 Z" fill="#1E2040" />
                <text x="241" y="134" fontFamily={FONT} fontSize="20" fontWeight="800" fill="#FFFFFF" textAnchor="middle">100%</text>
                <path d="M104,128 H96 V92 H104" fill="none" stroke="#8A5300" strokeWidth="3" />
                <text x="88" y="116" fontFamily={FONT} fontSize="22" fontWeight="800" fill="#8A5300" textAnchor="end">+20%</text>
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
