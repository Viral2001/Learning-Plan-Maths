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
// Ratio Bar Splitter: cut a whole bar into the equal parts a ratio asks for, drag the marks to give each share its parts (5 stages: 2 : 1, Concrete, Session, Coins, Books).

const TOOL_ID = 'M2.S4.T4.C10.2D1'; // e.g. M1.S2.T2.C5.2D1 — must equal the folder name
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

// ---------- the HTML's own stylesheet (appended after the kit CSS) ----------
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
:where(.tp.w300) footer{flex-wrap:wrap}
:where(.tp) #scene *{vector-effect:none}
:where(.tp){--sea:#DCEAF7;--grid:#C3D6EA;--slab:#FFF3EA;--slabS:#FFD9BF;--chikki:#E8BE7A;--chikkiS:#B07A3A;--nut:#C98F45;--rod:#4A4DC9}
:where(.tp) #board text{font-family:"Segoe UI",system-ui,Roboto,"Noto Sans",Arial,sans-serif}
@keyframes drop{from{transform:translateY(-14px) scaleX(.94);opacity:.4}to{transform:none;opacity:1}}
:where(.tp) .pc{transform-box:fill-box;transform-origin:center}
:where(.tp) .pc.drop{animation:drop .45s cubic-bezier(.3,1.4,.5,1) both}
@media (prefers-reduced-motion:reduce){:where(.tp) .pc.drop{animation:none}}
:where(.tp) .stp{display:flex;align-items:center;gap:10px;flex-wrap:wrap}
:where(.tp) .stp .n{min-width:64px;text-align:center;font-size:calc(var(--pf)*1.4);font-weight:800}
:where(.tp) .stp .btn{min-width:44px}`;


// ---------- the book's numbers (language-free; every visible word lives in TX) ----------
const C4 = ['#F29A2E', '#1C9C95', '#8B3A8F', '#3FAF7E'];
type Goal = { whole: number; terms: number[]; unit: string; u?: number; after?: string; kind?: string };
const GOALS: Goal[] = [
  { whole: 12, terms: [2, 1], unit: '' },
  { whole: 110, terms: [1, 1.5, 3], unit: 'units', u: 0.5 },
  { whole: 150, terms: [3, 4, 3, 5], unit: 'min' },
  { whole: 100, terms: [4, 3, 2, 1], unit: 'coins', after: 'money' },
  { whole: 1728, terms: [3, 2, 1], unit: 'books', kind: 'books' },
];
const NSTEPS = 5;
const BX = 80, BW = 840, BY = 160, BH = 80;
const fmt = (v: any): string => (v === null || v === undefined || v === '' ? '' : String(Math.round(v * 100) / 100).replace(/^-/, '−'));
const num = (s: any): number | null => {
  const x = String(s == null ? '' : s).trim().replace(/,/g, '').replace(/−/g, '-');
  return /^-?\d*\.?\d+$/.test(x) ? parseFloat(x) : null;
};
const same = (a: number | null, b: number | null) => a !== null && b !== null && Math.abs(a - b) < 1e-6;
const sum = (a: number[]) => a.reduce((s, x) => s + x, 0);
const counts = (b: number[], N: number) => {
  const e = [0].concat(b, [N]), c: number[] = [];
  for (let i = 1; i < e.length; i++) c.push(e[i] - e[i - 1]);
  return c;
};
const shareOf = (m: number, b: number[]) => { for (let j = 0; j < b.length; j++) if (m < b[j]) return j; return b.length; };
// bold runs in a TX string (<b>..</b>) become real <b> elements; no dangerouslySetInnerHTML
const rich = (s: string): any[] => s.split(/(<b>.*?<\/b>)/).filter(Boolean).map((p, i) => (p.startsWith('<b>') ? <b key={i}>{p.slice(3, -4)}</b> : p));
// the HTML glues a number to its unit with a no-break space (cm|km|L|°|min); the hi/gu words for 'min' get the same
const nb = (s: string) => s.replace(/(\d) (cm|km|L|°|min)\b/g, '$1\u00a0$2').replace(/(\d) (मिनट|મિનિટ)/g, '$1\u00a0$2');
const R = (s: string) => rich(nb(s));

type Fb = { kind: string; pre: string; text: () => string; extra: null | { text: () => string } };
type St = {
  g: number; fb: Fb | null; tries: number; hints: number; typed: string; phase: string; N: number; split: boolean; b: number[]; sel: number;
  guess: number | null; blocks: boolean; books: string | null; drop: boolean; won: { k: string; g?: number; vals?: number[] }[];
};
const fresh = (): St => ({ g: 0, fb: null, tries: 0, hints: 0, typed: '', phase: 'guess', N: 1, split: false, b: [], sel: 0, guess: null, blocks: false, books: null, drop: false, won: [] });

// ---------- every visible string, three languages (digits stay Latin; ids/answers stay canonical) ----------
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Ratio Bar Splitter', hi: 'अनुपात पट्टी विभाजक', gu: 'ગુણોત્તર પટ્ટી વિભાજક' },
  sndOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  sndOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  startTag: { en: 'Cut the whole. Share it fairly.', hi: 'पूरे को काटो। उसे बराबर बाँटो।', gu: 'આખાને કાપો. તેને વાજબી રીતે વહેંચો.' },
  startArt: { en: 'A bar cut into equal pieces, coloured in two shares, with a bracket over the whole', hi: 'बराबर टुकड़ों में कटी एक पट्टी, दो हिस्सों में रंगी हुई, ऊपर पूरे का कोष्ठक', gu: 'સરખા ટુકડામાં કપાયેલી એક પટ્ટી, બે હિસ્સામાં રંગાયેલી, ઉપર આખાનો કૌંસ' },
  board: { en: 'A bar for the whole. Cut it into equal parts, then drag the marks to give each share its parts.', hi: 'पूरे के लिए एक पट्टी। उसे बराबर भागों में काटो, फिर निशान खींचकर हर हिस्से को उसके भाग दो।', gu: 'આખા માટે એક પટ્ટી. તેને સરખા ભાગમાં કાપો, પછી નિશાન ખેંચીને દરેક હિસ્સાને તેના ભાગ આપો.' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  check: { en: 'Check', hi: 'जाँचो', gu: 'તપાસો' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  finish: { en: 'Finish', hi: 'समाप्त करो', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished ✓', hi: 'पूरा ✓', gu: 'પૂર્ણ ✓' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  almost: { en: 'Almost.', hi: 'लगभग सही।', gu: 'લગભગ સાચું.' },
  yes: { en: 'Yes!', hi: 'हाँ!', gu: 'હા!' },
  kick: { en: 'Step {n} of 5: {name}', hi: 'चरण {n} / 5: {name}', gu: 'પગલું {n} / 5: {name}' },
  step0: { en: '2 : 1', hi: '2 : 1', gu: '2 : 1' },
  step1: { en: 'Concrete', hi: 'कंक्रीट', gu: 'કોંક્રીટ' },
  step2: { en: 'Session', hi: 'सत्र', gu: 'સત્ર' },
  step3: { en: 'Coins', hi: 'सिक्के', gu: 'સિક્કા' },
  step4: { en: 'Books', hi: 'किताबें', gu: 'પુસ્તકો' },
  g0_title: { en: '12 in 2 : 1', hi: '12 को 2 : 1 में', gu: '12 ને 2 : 1 માં' },
  g1_title: { en: 'Concrete', hi: 'कंक्रीट', gu: 'કોંક્રીટ' },
  g2_title: { en: 'The session', hi: 'सत्र', gu: 'સત્ર' },
  g3_title: { en: 'Coins', hi: 'सिक्के', gu: 'સિક્કા' },
  g4_title: { en: 'Library books', hi: 'पुस्तकालय की किताबें', gu: 'પુસ્તકાલયનાં પુસ્તકો' },
  g0_story: { en: 'Share <b>12</b> in the ratio <b>2 : 1</b>. Cut the bar so the shares match 2 : 1.', hi: '<b>12</b> को <b>2 : 1</b> के अनुपात में बाँटो। पट्टी को ऐसे काटो कि हिस्से 2 : 1 से मेल खाएँ।', gu: '<b>12</b> ને <b>2 : 1</b> ના ગુણોત્તરમાં વહેંચો. પટ્ટીને એવી રીતે કાપો કે હિસ્સા 2 : 1 સાથે મેળ ખાય.' },
  g1_story: { en: 'Make <b>110 units</b> of concrete in <b>1 : 1.5 : 3</b> (cement : sand : gravel).', hi: '<b>110 इकाई</b> कंक्रीट <b>1 : 1.5 : 3</b> (सीमेंट : रेत : बजरी) के अनुपात में बनाओ।', gu: '<b>110 એકમ</b> કોંક્રીટ <b>1 : 1.5 : 3</b> (સિમેન્ટ : રેતી : કપચી) ના ગુણોત્તરમાં બનાવો.' },
  g2_story: { en: 'A <b>150-minute</b> session is split <b>3 : 4 : 3 : 5</b>.', hi: 'एक <b>150 मिनट</b> के सत्र को <b>3 : 4 : 3 : 5</b> में बाँटा गया है।', gu: '<b>150 મિનિટ</b> ના સત્રને <b>3 : 4 : 3 : 5</b> માં વહેંચવામાં આવ્યું છે.' },
  g3_story: { en: '<b>100 coins</b> are in the ratio <b>4 : 3 : 2 : 1</b> (₹10 : ₹5 : ₹2 : ₹1 coins).', hi: '<b>100 सिक्के</b> <b>4 : 3 : 2 : 1</b> के अनुपात में हैं (₹10 : ₹5 : ₹2 : ₹1 के सिक्के)।', gu: '<b>100 સિક્કા</b> <b>4 : 3 : 2 : 1</b> ના ગુણોત્તરમાં છે (₹10 : ₹5 : ₹2 : ₹1 ના સિક્કા).' },
  g4_story: { en: 'Library books are <b>3 : 2 : 1</b> (English : Hindi : Odiya). There are <b>288 Odiya books</b>.', hi: 'पुस्तकालय की किताबें <b>3 : 2 : 1</b> (अंग्रेज़ी : हिंदी : ओड़िया) में हैं। <b>288 ओड़िया किताबें</b> हैं।', gu: 'પુસ્તકાલયનાં પુસ્તકો <b>3 : 2 : 1</b> (અંગ્રેજી : હિન્દી : ઓડિયા) છે. <b>288 ઓડિયા પુસ્તકો</b> છે.' },
  nm0_0: { en: 'First', hi: 'पहला', gu: 'પહેલો' },
  nm0_1: { en: 'Second', hi: 'दूसरा', gu: 'બીજો' },
  nm1_0: { en: 'Cement', hi: 'सीमेंट', gu: 'સિમેન્ટ' },
  nm1_1: { en: 'Sand', hi: 'रेत', gu: 'રેતી' },
  nm1_2: { en: 'Gravel', hi: 'बजरी', gu: 'કપચી' },
  nm2_0: { en: 'A', hi: 'A', gu: 'A' },
  nm2_1: { en: 'B', hi: 'B', gu: 'B' },
  nm2_2: { en: 'C', hi: 'C', gu: 'C' },
  nm2_3: { en: 'D', hi: 'D', gu: 'D' },
  nm3_0: { en: '₹10', hi: '₹10', gu: '₹10' },
  nm3_1: { en: '₹5', hi: '₹5', gu: '₹5' },
  nm3_2: { en: '₹2', hi: '₹2', gu: '₹2' },
  nm3_3: { en: '₹1', hi: '₹1', gu: '₹1' },
  nm4_0: { en: 'English', hi: 'अंग्रेज़ी', gu: 'અંગ્રેજી' },
  nm4_1: { en: 'Hindi', hi: 'हिंदी', gu: 'હિન્દી' },
  nm4_2: { en: 'Odiya', hi: 'ओड़िया', gu: 'ઓડિયા' },
  shareN: { en: 'Share {n}', hi: 'हिस्सा {n}', gu: 'હિસ્સો {n}' },
  u_units: { en: 'units', hi: 'इकाई', gu: 'એકમ' },
  u_min: { en: 'min', hi: 'मिनट', gu: 'મિનિટ' },
  u_coins: { en: 'coins', hi: 'सिक्के', gu: 'સિક્કા' },
  u_books: { en: 'books', hi: 'किताबें', gu: 'પુસ્તકો' },
  part1: { en: '{n} part', hi: '{n} भाग', gu: '{n} ભાગ' },
  partN: { en: '{n} parts', hi: '{n} भाग', gu: '{n} ભાગ' },
  inAll: { en: ' = {s} in all', hi: ' = कुल {s}', gu: ' = કુલ {s}' },
  guessBig2: { en: 'Guess first: how big is the bigger share?', hi: 'पहले अंदाज़ा लगाओ: बड़ा हिस्सा कितना बड़ा है?', gu: 'પહેલાં અંદાજ લગાવો: મોટો હિસ્સો કેટલો મોટો છે?' },
  guessBigN: { en: 'Guess first: how big is the biggest share?', hi: 'पहले अंदाज़ा लगाओ: सबसे बड़ा हिस्सा कितना बड़ा है?', gu: 'પહેલાં અંદાજ લગાવો: સૌથી મોટો હિસ્સો કેટલો મોટો છે?' },
  lock: { en: 'Lock my guess', hi: 'अंदाज़ा पक्का करो', gu: 'અંદાજ પાકો કરો' },
  howMany: { en: 'How many equal parts?', hi: 'कितने बराबर भाग?', gu: 'કેટલા સરખા ભાગ?' },
  fewer: { en: 'Fewer parts', hi: 'कम भाग', gu: 'ઓછા ભાગ' },
  more: { en: 'More parts', hi: 'ज़्यादा भाग', gu: 'વધુ ભાગ' },
  split: { en: 'Split', hi: 'काटो', gu: 'કાપો' },
  note: { en: 'Drag the marks under the bar. Keys: ← → move a mark, ↑ ↓ pick a mark.', hi: 'पट्टी के नीचे के निशान खींचो। कुंजियाँ: ← → निशान हिलाओ, ↑ ↓ निशान चुनो।', gu: 'પટ્ટીની નીચેનાં નિશાન ખેંચો. કી: ← → નિશાન ખસેડો, ↑ ↓ નિશાન પસંદ કરો.' },
  askQ: { en: '<b>Is 288 the whole, or one share?</b>', hi: '<b>क्या 288 पूरा है, या एक हिस्सा?</b>', gu: '<b>શું 288 આખું છે, કે એક હિસ્સો?</b>' },
  whole: { en: 'The whole', hi: 'पूरा', gu: 'આખું' },
  share: { en: 'One share', hi: 'एक हिस्सा', gu: 'એક હિસ્સો' },
  totalQ: { en: 'How many books in all?', hi: 'कुल कितनी किताबें हैं?', gu: 'કુલ કેટલાં પુસ્તકો છે?' },
  moneyQ: { en: 'How much money is that in all?', hi: 'यह कुल कितने रुपये हैं?', gu: 'આ કુલ કેટલા રૂપિયા થાય?' },
  ansAria: { en: 'Your answer', hi: 'आपका उत्तर', gu: 'તમારો જવાબ' },
  ansAriaU: { en: 'Your answer in {u}', hi: 'आपका उत्तर {u} में', gu: 'તમારો જવાબ {u} માં' },
  allH: { en: 'Every slab shared!', hi: 'हर पट्टी बँट गई!', gu: 'દરેક પટ્ટી વહેંચાઈ ગઈ!' },
  allP: { en: 'Add the terms to find the parts. Each share is its term × one part, and the shares add back to the whole.', hi: 'भाग जानने के लिए पदों को जोड़ो। हर हिस्सा = उसका पद × एक भाग, और सारे हिस्से जुड़कर पूरा बनते हैं।', gu: 'ભાગ જાણવા પદોને ઉમેરો. દરેક હિસ્સો = તેનું પદ × એક ભાગ, અને બધા હિસ્સા ઉમેરતાં આખું મળે છે.' },
  finMsg: { en: 'Finished. Press Reset to play again.', hi: 'पूरा हुआ। फिर से खेलने के लिए "फिर से" दबाओ।', gu: 'પૂર્ણ થયું. ફરી રમવા માટે "ફરીથી" દબાવો.' },
  cTitle: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  cSub: { en: 'You finished all 5 steps', hi: 'तुमने सभी 5 चरण पूरे कर लिए', gu: 'તમે બધાં 5 પગલાં પૂરાં કર્યાં' },
  cMsg: { en: 'Add the terms to get the number of equal parts. Each share is its term × one part.', hi: 'बराबर भागों की संख्या पाने के लिए पदों को जोड़ो। हर हिस्सा = उसका पद × एक भाग।', gu: 'સરખા ભાગની સંખ્યા મેળવવા પદોને ઉમેરો. દરેક હિસ્સો = તેનું પદ × એક ભાગ.' },
  cTag: { en: 'The shares always add back to the whole.', hi: 'सारे हिस्से हमेशा जुड़कर पूरा बनते हैं।', gu: 'બધા હિસ્સા હંમેશાં ઉમેરતાં આખું મળે છે.' },
  won_coins: { en: 'Coins: 40, 30, 20, 10 coins = ₹600', hi: 'सिक्के: 40, 30, 20, 10 सिक्के = ₹600', gu: 'સિક્કા: 40, 30, 20, 10 સિક્કા = ₹600' },
  won_books: { en: 'Books: 288 is 1 part, so 6 parts = 1728', hi: 'किताबें: 288 का 1 भाग है, इसलिए 6 भाग = 1728', gu: 'પુસ્તકો: 288 નો 1 ભાગ છે, એટલે 6 ભાગ = 1728' },
  wholeOk: { en: '{eq}  ✓ the whole', hi: '{eq}  ✓ पूरा', gu: '{eq}  ✓ આખું' },
  warnBoard: { en: 'Odiya gets only 48, not 288!', hi: 'ओड़िया को सिर्फ़ 48 मिलते हैं, 288 नहीं!', gu: 'ઓડિયાને માત્ર 48 મળે, 288 નહીં!' },
  // feedback
  f_typeGuess: { en: 'Type a number for your guess.', hi: 'अपने अंदाज़े के लिए एक संख्या लिखो।', gu: 'તમારા અંદાજ માટે એક સંખ્યા લખો.' },
  f_locked: { en: 'Guess locked: {g}. Now cut the bar into equal parts.', hi: 'अंदाज़ा पक्का: {g}। अब पट्टी को बराबर भागों में काटो।', gu: 'અંદાજ પાકો: {g}. હવે પટ્ટીને સરખા ભાગમાં કાપો.' },
  f_split: { en: '{s} equal parts. One part = {o}. Now drag the marks under the bar to give each share its parts.', hi: '{s} बराबर भाग। एक भाग = {o}। अब पट्टी के नीचे के निशान खींचकर हर हिस्से को उसके भाग दो।', gu: '{s} સરખા ભાગ. એક ભાગ = {o}. હવે પટ્ટીની નીચેનાં નિશાન ખેંચીને દરેક હિસ્સાને તેના ભાગ આપો.' },
  f_cut: { en: 'You cut {n}. The bar below shows {b}.', hi: 'तुमने {n} काटे। नीचे की पट्टी {b} दिखाती है।', gu: 'તમે {n} કાપ્યા. નીચેની પટ્ટી {b} બતાવે છે.' },
  f_cutH: { en: 'Each term is a number of parts. Add the terms.', hi: 'हर पद भागों की एक संख्या है। पदों को जोड़ो।', gu: 'દરેક પદ ભાગની એક સંખ્યા છે. પદોને ઉમેરો.' },
  f_whole: { en: 'If 288 is the whole, Odiya gets only 48, not 288. The Odiya share underfills.', hi: 'अगर 288 पूरा है, तो ओड़िया को सिर्फ़ 48 मिलते हैं, 288 नहीं। ओड़िया का हिस्सा कम पड़ता है।', gu: 'જો 288 આખું હોય, તો ઓડિયાને માત્ર 48 મળે, 288 નહીં. ઓડિયાનો હિસ્સો ઓછો પડે છે.' },
  f_wholeH: { en: 'Read again: 288 is the number of <b>Odiya</b> books. Is the number the whole or one share?', hi: 'फिर से पढ़ो: 288 <b>ओड़िया</b> किताबों की संख्या है। क्या यह संख्या पूरा है या एक हिस्सा?', gu: 'ફરી વાંચો: 288 એ <b>ઓડિયા</b> પુસ્તકોની સંખ્યા છે. શું આ સંખ્યા આખું છે કે એક હિસ્સો?' },
  f_share: { en: '288 is the Odiya share. Odiya is 1 part, so one part = 288.', hi: '288 ओड़िया का हिस्सा है। ओड़िया 1 भाग है, इसलिए एक भाग = 288।', gu: '288 એ ઓડિયાનો હિસ્સો છે. ઓડિયા 1 ભાગ છે, એટલે એક ભાગ = 288.' },
  f_typeNum: { en: 'Type a number.', hi: 'एक संख्या लिखो।', gu: 'એક સંખ્યા લખો.' },
  f_totalOk: { en: '6 parts × 288 = 1728 books. English 864, Hindi 576, Odiya 288.', hi: '6 भाग × 288 = 1728 किताबें। अंग्रेज़ी 864, हिंदी 576, ओड़िया 288।', gu: '6 ભાગ × 288 = 1728 પુસ્તકો. અંગ્રેજી 864, હિન્દી 576, ઓડિયા 288.' },
  f_total288: { en: '288 is only the Odiya share.', hi: '288 सिर्फ़ ओड़िया का हिस्सा है।', gu: '288 માત્ર ઓડિયાનો હિસ્સો છે.' },
  f_total288H: { en: 'The whole has 3 + 2 + 1 = 6 parts. Each part is 288.', hi: 'पूरे में 3 + 2 + 1 = 6 भाग हैं। हर भाग 288 है।', gu: 'આખામાં 3 + 2 + 1 = 6 ભાગ છે. દરેક ભાગ 288 છે.' },
  f_totalBad: { en: 'That is not 6 parts of 288.', hi: 'यह 288 के 6 भाग नहीं है।', gu: 'આ 288 ના 6 ભાગ નથી.' },
  f_moneyOk: { en: '40 × 10 + 30 × 5 + 20 × 2 + 10 × 1 = ₹600.', hi: '40 × 10 + 30 × 5 + 20 × 2 + 10 × 1 = ₹600।', gu: '40 × 10 + 30 × 5 + 20 × 2 + 10 × 1 = ₹600.' },
  f_moneyBad: { en: 'Count each kind of coin by its value.', hi: 'हर तरह के सिक्के को उसके मूल्य से गिनो।', gu: 'દરેક પ્રકારના સિક્કાને તેની કિંમતથી ગણો.' },
  f_moneyBadH: { en: '40 coins × ₹10, 30 × ₹5, 20 × ₹2 and 10 × ₹1. Then add.', hi: '40 सिक्के × ₹10, 30 × ₹5, 20 × ₹2 और 10 × ₹1। फिर जोड़ो।', gu: '40 સિક્કા × ₹10, 30 × ₹5, 20 × ₹2 અને 10 × ₹1. પછી ઉમેરો.' },
  f_line: { en: '{S} parts, {W} ÷ {S} = {o} each. Shares {v}.', hi: '{S} भाग, {W} ÷ {S} = प्रत्येक {o}। हिस्से {v}।', gu: '{S} ભાગ, {W} ÷ {S} = દરેક {o}. હિસ્સા {v}.' },
  f_spot: { en: ' Your guess was spot on.', hi: ' तुम्हारा अंदाज़ा बिल्कुल सही था।', gu: ' તમારો અંદાજ બિલકુલ સાચો હતો.' },
  f_guessed: { en: ' You guessed {g}.', hi: ' तुमने {g} का अंदाज़ा लगाया था।', gu: ' તમે {g} નો અંદાજ લગાવ્યો હતો.' },
  f_order: { en: 'The shares are in the wrong order.', hi: 'हिस्से गलत क्रम में हैं।', gu: 'હિસ્સા ખોટા ક્રમમાં છે.' },
  f_orderH: { en: 'The first bracket gets {a}, the next gets {b}.', hi: 'पहले कोष्ठक को {a} मिलते हैं, अगले को {b}।', gu: 'પહેલા કૌંસને {a} મળે છે, પછીનાને {b}.' },
  f_count: { en: '{name} has {c}. The ratio gives it {t}.', hi: '{name} के पास {c} हैं। अनुपात इसे {t} देता है।', gu: '{name} પાસે {c} છે. ગુણોત્તર તેને {t} આપે છે.' },
  f_countH: { en: 'Drag the marks so the brackets hold {l} parts.', hi: 'निशान ऐसे खींचो कि कोष्ठकों में {l} भाग हों।', gu: 'નિશાન એવી રીતે ખેંચો કે કૌંસમાં {l} ભાગ હોય.' },
  h_guess: { en: 'Any sensible guess is fine. You will check it soon.', hi: 'कोई भी ठीक-ठाक अंदाज़ा चलेगा। जल्द ही उसे जाँचोगे।', gu: 'કોઈ પણ વાજબી અંદાજ ચાલશે. તમે તેને જલદી તપાસશો.' },
  h_parts: { en: 'A ratio term is a number of parts. {r} has how many parts in all?', hi: 'अनुपात का हर पद भागों की संख्या है। {r} में कुल कितने भाग हैं?', gu: 'ગુણોત્તરનું દરેક પદ ભાગની સંખ્યા છે. {r} માં કુલ કેટલા ભાગ છે?' },
  h_ask: { en: 'Is 288 all the books, or only the Odiya books?', hi: 'क्या 288 सारी किताबें हैं, या सिर्फ़ ओड़िया की किताबें?', gu: 'શું 288 બધાં પુસ્તકો છે, કે માત્ર ઓડિયા પુસ્તકો?' },
  h_total: { en: 'One part = 288. The whole has 3 + 2 + 1 parts.', hi: 'एक भाग = 288। पूरे में 3 + 2 + 1 भाग हैं।', gu: 'એક ભાગ = 288. આખામાં 3 + 2 + 1 ભાગ છે.' },
  h_money: { en: 'Multiply each number of coins by its value. Then add.', hi: 'हर तरह के सिक्कों की संख्या को उसके मूल्य से गुणा करो। फिर जोड़ो।', gu: 'દરેક પ્રકારના સિક્કાની સંખ્યાને તેની કિંમતથી ગુણો. પછી ઉમેરો.' },
  h_1: { en: 'Count the parts under each bracket. Match them to the ratio terms.', hi: 'हर कोष्ठक के नीचे भाग गिनो। उन्हें अनुपात के पदों से मिलाओ।', gu: 'દરેક કૌંસ નીચેના ભાગ ગણો. તેમને ગુણોત્તરનાં પદો સાથે મેળવો.' },
  h_2: { en: 'Brackets: {l}. Drag a mark, or use the arrow keys.', hi: 'कोष्ठक: {l}। निशान खींचो, या तीर वाली कुंजियाँ इस्तेमाल करो।', gu: 'કૌંસ: {l}. નિશાન ખેંચો, અથવા ઍરો કી વાપરો.' },
};

// ---------- small drawings ----------
const SVG_FONT = 'Segoe UI,system-ui,Arial,sans-serif';
const SpkOn = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 5 6 9H3v6h3l5 4z" />
    <path d="M15.5 8.5a5 5 0 0 1 0 7" />
    <path d="M18.5 5.5a9 9 0 0 1 0 13" />
  </svg>
);
const SpkOff = () => (
  <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
    <path d="M11 5 6 9H3v6h3l5 4z" />
    <path d="m16 9 6 6" />
    <path d="m22 9-6 6" />
  </svg>
);
const CONFETTI = ['#4A4DC9', '#FF7212', '#1E9E62', '#1C9C95', '#FC9145', '#D63A3A'];
const StartArt = () => (
  <>
    <rect width="360" height="340" rx="16" fill="#DCEAF7" />
    <rect x="18" y="70" width="324" height="200" rx="18" fill="#FFF3EA" stroke="#FFD9BF" strokeWidth="3" />
    <path d="M40 128V106H320V128" fill="none" stroke="#4A4DC9" strokeWidth="4" />
    <rect x="140" y="86" width="80" height="34" rx="17" fill="#fff" stroke="#4A4DC9" strokeWidth="3" />
    <text x="180" y="104" fontSize="20" fontWeight="800" fill="#4A4DC9" textAnchor="middle" dominantBaseline="central" fontFamily={SVG_FONT}>12</text>
    {[0, 1, 2].map((k) => (
      <g key={k}>
        <rect x={42 + k * 93} y="140" width="88" height="70" rx="8" fill={k < 2 ? '#F29A2E' : '#1C9C95'} stroke="#B07A3A" strokeWidth="2.5" />
        <text x={86 + k * 93} y="176" fontSize="24" fontWeight="800" fill="#fff" textAnchor="middle" dominantBaseline="central" fontFamily={SVG_FONT}>4</text>
      </g>
    ))}
    <path d="M44 222V234H222V222" fill="none" stroke="#F29A2E" strokeWidth="5" />
    <path d="M230 222V234H316V222" fill="none" stroke="#1C9C95" strokeWidth="5" />
    <text x="133" y="254" fontSize="20" fontWeight="800" fill="#F29A2E" textAnchor="middle" fontFamily={SVG_FONT}>8</text>
    <text x="273" y="254" fontSize="20" fontWeight="800" fill="#1C9C95" textAnchor="middle" fontFamily={SVG_FONT}>4</text>
  </>
);

type V = { split: boolean; N: number; b: number[]; op: number | null; wholeTxt: string; warn?: boolean; known?: number };
const kOf = (el: Element) => {
  const r = el.getBoundingClientRect();
  return Math.min(r.width / 1000, r.height / 520) || 1;
};

function Tool(props: any) {
  // ---------- language ----------
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  const langRef = useRef<Lang>(lang);
  useEffect(() => {
    langRef.current = normLang(props.lang);
    setLangState(normLang(props.lang));
  }, [props.lang]);
  langRef.current = lang;
  const t = (k: string, vars?: Record<string, any>): string => {
    const e = TX[k];
    if (!e) return k;
    let s = e[langRef.current] || e.en;
    if (vars) for (const kk in vars) s = s.split('{' + kk + '}').join(String(vars[kk]));
    return s;
  };

  // ---------- box, state, refs ----------
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);
  useHighlight(rootRef);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [S] = useState(() => ({ current: fresh() }));
  const scr = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const celebRef = useRef(false);
  const seq = useRef(0);
  const dropNow = useRef(false);
  const dragRef = useRef(-1);
  const draggingRef = useRef(false);
  const boardRef = useRef<SVGSVGElement | null>(null);
  const finBtnRef = useRef<HTMLButtonElement | null>(null);
  const soundRef = useRef(true);
  const mutedRef = useRef(!!props.muted);
  mutedRef.current = !!props.muted;
  useEffect(() => { Snd.set(soundRef.current && !props.muted); }, [props.muted]);
  const [K, setK] = useState(1);
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const k = kOf(el);
    setK((o) => (Math.abs(o - k) < 0.0005 ? o : k));
  });
  useEffect(() => {
    const el = boardRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => { const k = kOf(el); setK((o) => (Math.abs(o - k) < 0.0005 ? o : k)); });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const sz = (n: number) => Math.max(n, 13 / K).toFixed(1);

  // ---------- the book's numbers, as functions of the state ----------
  const isAll = () => S.current.g >= NSTEPS;
  const G = () => GOALS[Math.min(S.current.g, NSTEPS - 1)];
  const U = () => (isAll() ? 1 : G().u || 1);
  const partsTxt = (n: number) => t(n === 1 ? 'part1' : 'partN', { n: fmt(n) });
  const unitOf = (q: Goal) => (q.unit ? t('u_' + q.unit) : '');
  const fmtU = (v: number, q?: Goal) => {
    const u = unitOf(q || GOALS[S.current.g] || GOALS[0]);
    return fmt(v) + (u ? ' ' + u : '');
  };
  const blockTxt = (q: Goal) => q.terms.map(partsTxt).join(' + ') + t('inAll', { s: fmt(sum(q.terms)) });
  const nm = (g: number, j: number) => (TX['nm' + g + '_' + j] ? t('nm' + g + '_' + j) : t('shareN', { n: j + 1 }));
  const view = (): V => {
    const s = S.current, q = G();
    if (q.kind === 'books') {
      if (s.phase === 'ask')
        return s.books === 'whole'
          ? { split: true, N: 6, b: [3, 5], op: 48, wholeTxt: fmtU(288, q), warn: true }
          : { split: false, N: s.N, b: [], op: null, wholeTxt: fmtU(288, q) + '?' };
      if (s.phase === 'total') return { split: true, N: 6, b: [3, 5], op: null, known: 2, wholeTxt: '? ' + unitOf(q) };
      return { split: true, N: 6, b: [3, 5], op: 288, wholeTxt: fmtU(1728, q) };
    }
    return { split: s.split, N: s.N, b: s.b, op: s.split ? q.whole / s.N : null, wholeTxt: fmtU(q.whole, q) };
  };
  const shares = (v: V): number[] | null => (v.split && v.op !== null ? counts(v.b, v.N).map((c) => c * (v.op as number)) : null);

  // ---------- state out ----------
  const snapshot = () => {
    const s = S.current, all = isAll(), q = all ? null : G(), v = q ? view() : null;
    return {
      toolId: TOOL_ID,
      screen: scr.current,
      whole: q ? (q.kind === 'books' && s.phase !== 'done' ? null : q.whole) : null,
      terms: q ? q.terms.slice() : [],
      parts: v && v.split ? v.N : q && s.phase === 'parts' ? s.N : null,
      onePart: v ? v.op : null,
      shares: v ? shares(v) : null,
      guess: s.guess,
      challengeIndex: s.g,
      goal: q ? TX['g' + s.g + '_title'].en : 'done',
      phase: s.phase,
      canNext: scr.current === 'app' && !all && s.phase === 'done',
      finished: finishedRef.current,
      lang: langRef.current,
    };
  };
  const push = () => {
    const sn = snapshot();
    pushState(sn);
    emit({ type: 'state', state: sn });
  };
  const render = () => {
    seq.current++;
    dropNow.current = S.current.drop;
    S.current.drop = false;
    bump();
    push();
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });

  // ---------- feedback (stored as thunks so it re-translates when the language changes) ----------
  const say = (kind: string, pre: string, text: () => string, extra: Fb['extra'] = null) => { S.current.fb = { kind, pre, text, extra }; };
  const wrong = (text: () => string, hintText?: () => string) => {
    Snd.cue('bad');
    S.current.tries++;
    say('warn', 'almost', text, hintText ? { text: hintText } : null);
  };
  const right = (text: () => string) => { Snd.cue('win'); say('good', 'yes', text); };

  // ---------- flow ----------
  const enterGoal = () => {
    const s = S.current, q = G();
    s.N = U(); s.split = false; s.b = []; s.sel = 0; s.guess = null; s.blocks = false; s.books = null;
    s.phase = q.kind === 'books' ? 'ask' : 'guess';
  };
  const moveMark = (j: number, tt: number): boolean => {
    const s = S.current, u = U();
    const lo = (j ? s.b[j - 1] : 0) + u, hi = (j < s.b.length - 1 ? s.b[j + 1] : s.N) - u;
    let nt = Math.min(hi, Math.max(lo, Math.round(tt / u) * u));
    nt = Math.round(nt * 100) / 100;
    if (same(nt, s.b[j])) return false;
    s.b[j] = nt; s.fb = null; Snd.cue('snap'); render();
    return true;
  };
  const act = (a: string, b?: any): boolean => {
    const s = S.current;
    if (scr.current !== 'app' || isAll()) return false;
    const q = G(), v = num(s.typed), u = U(), Sm = sum(q.terms);
    if (a === 'lockguess') {
      if (s.phase !== 'guess') return false;
      if (v === null) { say('warn', '', () => t('f_typeGuess')); render(); return true; }
      s.guess = v; s.typed = ''; s.phase = 'parts'; Snd.cue('snap');
      say('', '', () => t('f_locked', { g: fmtU(v, q) }));
      render();
      return true;
    }
    if (a === 'inc' || a === 'dec') {
      if (s.phase !== 'parts') return false;
      const n = Math.round((s.N + (a === 'inc' ? u : -u)) * 100) / 100;
      if (n < u || n > 20) return false;
      s.N = n; Snd.cue('tap'); render();
      return true;
    }
    if (a === 'split') {
      if (s.phase !== 'parts') return false;
      if (same(s.N, Sm)) {
        s.split = true; s.drop = true; s.blocks = false; s.phase = 'claim'; s.sel = 0;
        s.b = q.terms.slice(1).map((_, i) => (i + 1) * u);
        Snd.cue('place'); // the HTML's 'crack'
        say('', '', () => t('f_split', { s: fmt(Sm), o: fmtU(q.whole / Sm, q) }));
      } else {
        s.blocks = true;
        const cut = s.N;
        wrong(() => t('f_cut', { n: partsTxt(cut), b: blockTxt(q) }), () => t('f_cutH'));
      }
      render();
      return true;
    }
    if (a === 'ans') {
      if (s.phase !== 'ask') return false;
      if (b === 'whole') { s.books = 'whole'; wrong(() => t('f_whole'), () => t('f_wholeH')); }
      else if (b === 'share') { s.books = 'share'; s.phase = 'total'; Snd.cue('good'); say('good', 'yes', () => t('f_share')); }
      else return false;
      render();
      return true;
    }
    if (a === 'total') {
      if (s.phase !== 'total') return false;
      if (v === null) { say('warn', '', () => t('f_typeNum')); render(); return true; }
      s.typed = '';
      if (same(v, 1728)) { right(() => t('f_totalOk')); s.phase = 'done'; s.won.push({ k: 'books' }); }
      else if (same(v, 288)) wrong(() => t('f_total288'), () => t('f_total288H'));
      else wrong(() => t('f_totalBad'), () => t('f_total288H'));
      render();
      return true;
    }
    if (a === 'money') {
      if (s.phase !== 'money') return false;
      if (v === null) { say('warn', '', () => t('f_typeNum')); render(); return true; }
      s.typed = '';
      if (same(v, 600)) { right(() => t('f_moneyOk')); s.phase = 'done'; s.won.push({ k: 'coins' }); }
      else wrong(() => t('f_moneyBad'), () => t('f_moneyBadH'));
      render();
      return true;
    }
    return false;
  };
  const check = (): boolean => {
    const s = S.current;
    if (scr.current !== 'app' || isAll() || s.phase !== 'claim') return false;
    const q = G(), gi = s.g, Sm = sum(q.terms), c = counts(s.b, s.N), op = q.whole / Sm;
    if (c.every((x, i) => same(x, q.terms[i]))) {
      const vals = q.terms.map((x) => x * op), mx = Math.max(...vals), gs = s.guess;
      const text = () =>
        t('f_line', { S: fmt(Sm), W: fmt(q.whole), o: fmtU(op, q), v: vals.map((x) => fmtU(x, q)).join(', ') }) +
        (gs === null ? '' : same(gs, mx) ? t('f_spot') : t('f_guessed', { g: fmtU(gs, q) }));
      if (q.after === 'money') { s.phase = 'money'; Snd.cue('win'); say('good', 'yes', text); }
      else { s.phase = 'done'; s.won.push({ k: 'shares', g: gi, vals }); right(text); }
      render();
      return true;
    }
    const rev = c.slice().reverse().every((x, i) => same(x, q.terms[i]));
    let j = 0;
    while (j < c.length && same(c[j], q.terms[j])) j++;
    if (rev) wrong(() => t('f_order'), () => t('f_orderH', { a: partsTxt(q.terms[0]), b: partsTxt(q.terms[1]) }));
    else {
      const cj = c[j];
      wrong(() => t('f_count', { name: nm(gi, j), c: partsTxt(cj), t: partsTxt(q.terms[j]) }), () => t('f_countH', { l: q.terms.map(fmt).join(', ') }));
    }
    render();
    return true;
  };
  const hint = (): boolean => {
    const s = S.current;
    if (scr.current !== 'app' || isAll()) return false;
    Snd.cue('hint');
    s.hints++;
    const q = G(), ph = s.phase, h = s.hints;
    say('hint', '', () => {
      if (ph === 'guess') return t('h_guess');
      if (ph === 'parts') return t('h_parts', { r: q.terms.map(fmt).join(' : ') });
      if (ph === 'ask') return t('h_ask');
      if (ph === 'total') return t('h_total');
      if (ph === 'money') return t('h_money');
      return h <= 1 ? t('h_1') : t('h_2', { l: q.terms.map(partsTxt).join(', ') });
    });
    render();
    return true;
  };
  const start = (): boolean => {
    if (scr.current !== 'app') {
      Snd.cue('start');
      S.current = fresh(); finishedRef.current = false; scr.current = 'app';
      enterGoal();
      ev('started', { steps: NSTEPS });
      render();
    }
    return true;
  };
  const next = (): boolean => {
    const s = S.current;
    if (scr.current !== 'app' || isAll() || s.phase !== 'done') return false;
    s.fb = null; s.tries = 0; s.typed = ''; s.g++;
    if (s.g < NSTEPS) enterGoal();
    Snd.cue(isAll() ? 'whoosh' : 'stage');
    render();
    return true;
  };
  const reset = (): boolean => {
    celebRef.current = false; dragRef.current = -1; draggingRef.current = false; dropNow.current = false;
    Snd.cue('reset');
    S.current = fresh(); finishedRef.current = false; scr.current = 'start';
    render();
    return true;
  };
  const celebrate = (): boolean => {
    if (scr.current !== 'app' || !isAll() || finishedRef.current) return false;
    celebRef.current = true;
    Snd.cue('finish');
    bump();
    setTimeout(() => { if (finBtnRef.current) finBtnRef.current.focus(); }, 50);
    return true;
  };
  const finish = (): boolean => {
    if (scr.current !== 'app' || !isAll() || finishedRef.current) return false;
    finishedRef.current = true;
    Snd.cue('good');
    celebRef.current = false;
    ev('finished', {
      doneId: DONE_ID, evaluated: false, outcome: 'completed', steps: NSTEPS,
      interactions: { hintsUsed: S.current.hints },
      learned: [TX.cMsg.en, TX.cTag.en],
    });
    render();
    return true;
  };
  const setLang = (l: any) => { const n = normLang(l); langRef.current = n; setLangState(n); return true; };
  const setSound = (v: boolean) => { soundRef.current = v; Snd.set(v && !mutedRef.current); bump(); };

  // ---------- the drag (the HTML's boardDown / boardMove / boardUp / boardKey) ----------
  const pt = (e: React.PointerEvent): [number, number] => {
    const svg = boardRef.current;
    const m = svg && svg.getScreenCTM();
    if (!svg || !m) return [0, 0];
    const p = svg.createSVGPoint();
    p.x = e.clientX; p.y = e.clientY;
    const r = p.matrixTransform(m.inverse());
    return [r.x, r.y];
  };
  const markAt = (p: [number, number]) => {
    const v = view(), pw = BW / v.N;
    let best = -1, bd = 70;
    v.b.forEach((b, j) => { const d = Math.abs(BX + b * pw - p[0]); if (d < bd) { bd = d; best = j; } });
    return best;
  };
  const boardDown = (p: [number, number]): boolean => {
    const s = S.current;
    if (s.phase !== 'claim' || p[1] < 140 || p[1] > 370) return false;
    const j = markAt(p), pw = BW / s.N;
    if (j < 0) {
      const tt = (p[0] - BX) / pw;
      let bj = -1, bd = 1e9;
      s.b.forEach((b, i) => { const d = Math.abs(b - tt); if (d < bd) { bd = d; bj = i; } });
      s.sel = bj;
      moveMark(bj, tt);
      return false;
    }
    s.sel = j; dragRef.current = j;
    render();
    return true;
  };
  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (scr.current === 'app' && !isAll() && boardDown(pt(e))) {
      draggingRef.current = true;
      try { e.currentTarget.setPointerCapture(e.pointerId); } catch {}
      e.preventDefault();
    }
  };
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    if (draggingRef.current && dragRef.current >= 0) moveMark(dragRef.current, (pt(e)[0] - BX) / (BW / S.current.N));
  };
  const endDrag = () => {
    if (!draggingRef.current) return;
    draggingRef.current = false; dragRef.current = -1;
    render();
  };
  const onKey = (e: React.KeyboardEvent<SVGSVGElement>) => {
    const s = S.current;
    if (scr.current !== 'app' || isAll() || s.phase !== 'claim') return;
    let h = false;
    if (e.key === 'ArrowUp' || e.key === 'ArrowDown') {
      s.sel = (s.sel + (e.key === 'ArrowDown' ? 1 : -1) + s.b.length) % s.b.length;
      Snd.cue('tap'); render(); h = true;
    } else if (e.key === 'ArrowLeft' || e.key === 'ArrowRight') {
      moveMark(s.sel, s.b[s.sel] + (e.key === 'ArrowRight' ? U() : -U()));
      h = true;
    }
    if (h) { e.preventDefault(); push(); }
  };

  // ---------- the api (host / teacher agent) ----------
  const api: Record<string, (...a: any[]) => any> = {
    start, next, hint, check, reset, finish, celebrate,
    act: (a: any, b?: any) => act(String(a), b),
    setTyped: (x: any) => { S.current.typed = String(x == null ? '' : x); bump(); return true; },
    moveMark: (j: any, p: any) => {
      const s = S.current, jj = Number(j), pp = Number(p);
      if (scr.current !== 'app' || isAll() || s.phase !== 'claim' || !Number.isInteger(jj) || jj < 0 || jj >= s.b.length || !isFinite(pp)) return false;
      s.sel = jj;
      return moveMark(jj, pp);
    },
    getState: () => { const sn = snapshot(); emit({ type: 'state', state: sn }); return sn; },
    setLang,
    setParam: (name: string, value: any) => {
      if (name === 'muted') setSound(!value);
      else if (name === 'lang') setLang(value);
      else return false;
      return true;
    },
    setProp: (name: string, value: any) => api.setParam(name, value),
  };
  const apiRef = useRef(api);
  apiRef.current = api;
  const snapRef = useRef(snapshot);
  snapRef.current = snapshot;
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const m: any = e.data;
      if (!m || typeof m !== 'object') return;
      const name = m.method || m.command;
      if (m.type !== 'command' && !(m.type === undefined && typeof name === 'string' && Object.prototype.hasOwnProperty.call(apiRef.current, name))) return;
      const fn = apiRef.current[name];
      let result: any;
      try { if (typeof fn === 'function' && Object.prototype.hasOwnProperty.call(apiRef.current, name)) result = fn.apply(null, m.args || []); } catch (err: any) { result = { error: String(err && err.message) }; }
      emit({ type: 'response', id: m.id, result });
    };
    window.addEventListener('message', onMsg);
    emit({ type: 'ready', toolId: TOOL_ID });
    emit({ type: 'state', state: snapRef.current() });
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => { emit({ type: 'state', state: snapRef.current() }); }, [lang]);
  useEffect(() => {
    const on = (e: KeyboardEvent) => { if (e.key === 'Escape' && celebRef.current) { celebRef.current = false; setV((v) => v + 1); } };
    window.addEventListener('keydown', on);
    return () => window.removeEventListener('keydown', on);
  }, []);

  // ---------- the right panel's fit: the kit's fill, with the HTML's fitZoom on top (answer box measured wide; zoom DOWN when it overflows) ----------
  const fitSig = [seq.current, Math.round(W), Math.round(H), lang].join('|');
  const vsRef = useRef(3);
  useEffect(() => {
    const vi = rootRef.current && (rootRef.current.querySelector('#valIn') as HTMLInputElement | null);
    if (vi) { vsRef.current = vi.size; vi.size = Math.max(vi.size, 9); vi.style.flexShrink = '0'; }
  }, [fitSig, F.roomy]);
  const panelRef = useFitPanel(fitSig, F.roomy, '');
  useEffect(() => {
    const vi = rootRef.current && (rootRef.current.querySelector('#valIn') as HTMLInputElement | null);
    const p = panelRef.current, w = p && (p.firstElementChild as HTMLElement | null);
    const zs = (z: number) => ((w as any).style.zoom = String(z));
    if (p && w && F.roomy && p.clientHeight && (parseFloat((w.style as any).zoom) || 1) <= 1.001) {
      const over = () =>
        p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1 ||
        Array.prototype.some.call(w.querySelectorAll('*'), (e: any) => e.scrollWidth > e.clientWidth + 1);
      if (over()) {
        let mn = 99;
        Array.prototype.forEach.call(w.querySelectorAll('*'), (e: any) => {
          if (Array.prototype.some.call(e.childNodes, (n: any) => n.nodeType === 3 && n.textContent.trim())) mn = Math.min(mn, parseFloat(getComputedStyle(e).fontSize) || 99);
        });
        let zl = Math.min(1, 12 / mn), zh = 1;
        zs(zl);
        if (!over()) {
          for (let j = 0; j < 8; j++) { const zm = (zl + zh) / 2; zs(zm); if (over()) zh = zm; else zl = zm; }
        }
        zs(zl);
      }
    }
    if (vi) { vi.size = vsRef.current; vi.style.flexShrink = ''; }
  }, [fitSig, F.roomy]);

  // ---------- board drawing (the HTML's renderBoard, as JSX) ----------
  const T = (key: string, x: number, y: number, size: number, txt: string, o: { w?: number; f?: string; a?: string; extra?: boolean } = {}) => {
    const x2: any = o.extra ? { paintOrder: 'stroke', stroke: 'rgba(0,0,0,.35)', strokeWidth: 3 } : {};
    return (
      <text key={key} x={(+x).toFixed(1)} y={(+y).toFixed(1)} fontSize={sz(size)} fontWeight={o.w || 600} fill={o.f || 'var(--ink)'} textAnchor={(o.a || 'middle') as any} dominantBaseline="central" {...x2}>
        {txt}
      </text>
    );
  };
  const board = (): any[] => {
    const s = S.current, done = isAll();
    const q = done ? GOALS[0] : G(), gi = done ? 0 : s.g;
    const v: V = done ? { split: true, N: 3, b: [2], op: 4, wholeTxt: '12' } : view();
    const n = q.terms.length;
    const out: any[] = [];
    out.push(<rect key="sea" width="1000" height="520" fill="var(--sea)" />);
    for (let i = 1; i < 10; i++) out.push(<line key={'vl' + i} x1={i * 100} y1="0" x2={i * 100} y2="520" stroke="var(--grid)" strokeWidth="2" />);
    for (let i = 1; i < 6; i++) out.push(<line key={'hl' + i} x1="0" y1={i * 90} x2="1000" y2={i * 90} stroke="var(--grid)" strokeWidth="2" />);
    out.push(<rect key="slab" x="30" y="96" width="940" height="270" rx="22" fill="var(--slab)" stroke="var(--slabS)" strokeWidth="3" />);
    const cw = 70, gap = 34, tw = n * cw + (n - 1) * gap;
    let x = 500 - tw / 2;
    for (let i = 0; i < n; i++) {
      out.push(<rect key={'tr' + i} x={x} y="22" width={cw} height="50" rx="12" fill={C4[i]} />);
      out.push(T('tt' + i, x + cw / 2, 47, 28, fmt(q.terms[i]), { w: 800, f: '#fff' }));
      if (i < n - 1) out.push(T('tc' + i, x + cw + gap / 2, 45, 28, ':', { w: 800 }));
      x += cw + gap;
    }
    const lw = Math.max(150, v.wholeTxt.length * 15);
    out.push(
      <g key="whole" data-region="whole_bracket">
        <path d={'M' + BX + ' 150V126H' + (BX + BW) + 'V150'} fill="none" stroke="var(--rod)" strokeWidth="4" strokeLinejoin="round" />
        <rect x={500 - lw / 2} y="106" width={lw} height="40" rx="20" fill="var(--surface)" stroke="var(--rod)" strokeWidth="3" />
        {T('wt', 500, 126, 22, v.wholeTxt, { w: 800, f: 'var(--rod)' })}
      </g>,
    );
    if (!v.split) {
      out.push(<rect key="bar" x={BX} y={BY} width={BW} height={BH} rx="14" fill="var(--chikki)" stroke="var(--chikkiS)" strokeWidth="3" />);
      for (let i = 0; i < 46; i++)
        out.push(<ellipse key={'nu' + i} cx={BX + 18 + ((i * 97) % (BW - 36))} cy={BY + 14 + ((i * 37) % (BH - 28))} rx={5 + (i % 3) * 2} ry="4" fill="var(--nut)" opacity=".75" />);
      out.push(<rect key="barhl" x={BX + 10} y={BY + 8} width={BW - 20} height="10" rx="5" fill="#fff" opacity=".28" />);
    } else {
      const N = v.N, pw = BW / N, u = done ? 1 : U(), np = Math.ceil(N - 1e-9);
      for (let k = 0; k < np; k++) {
        const fr = Math.min(1, N - k), px = BX + k * pw + 3, pww = fr * pw - 6;
        const g: any[] = [];
        for (let sub = 0; sub < fr - 1e-9; ) {
          const j = shareOf(k + sub + u / 2, v.b);
          let e2 = sub + u;
          while (e2 < fr - 1e-9 && shareOf(k + e2 + u / 2, v.b) === j) e2 += u;
          const a0 = BX + (k + sub) * pw + (sub === 0 ? 3 : 0), a1 = BX + (k + Math.min(e2, fr)) * pw - (e2 >= fr - 1e-9 ? 3 : 0);
          g.push(<rect key={'sg' + sub} x={a0.toFixed(1)} y={BY} width={(a1 - a0).toFixed(1)} height={BH} fill={C4[j]} />);
          sub = e2;
        }
        g.push(<rect key="ol" x={px.toFixed(1)} y={BY} width={pww.toFixed(1)} height={BH} rx="8" fill="none" stroke="var(--chikkiS)" strokeWidth="2.5" />);
        g.push(<rect key="hi" x={(px + 6).toFixed(1)} y={BY + 6} width={Math.max(0, pww - 12).toFixed(1)} height="8" rx="4" fill="#fff" opacity=".3" />);
        const js = shareOf(k + fr / 2, v.b), lab = v.op !== null ? fmt(v.op * fr) : js === v.known ? fmtU(288, q) : '?';
        if (pww > 26) g.push(T('lb', px + pww / 2, BY + BH / 2 + 4, pww < 60 ? 18 : 22, lab === fmtU(288, q) ? '288' : lab, { w: 800, f: '#fff', extra: true }));
        const reg = k === 0 ? 'one_part' : js === 0 ? 'part_a' : js === 1 ? 'part_b' : undefined;
        out.push(
          <g key={'pc' + k} data-region={reg}>
            <g className={'pc' + (dropNow.current ? ' drop' : '')} style={{ animationDelay: (k * 0.04).toFixed(2) + 's' }}>{g}</g>
          </g>,
        );
      }
      const e = [0].concat(v.b, [N]), vals = shares(v), bk: any[] = [];
      for (let j = 0; j < e.length - 1; j++) {
        const x1 = BX + e[j] * pw + 4, x2 = BX + e[j + 1] * pw - 4, wd = x2 - x1, cx = (x1 + x2) / 2, cnt = e[j + 1] - e[j];
        bk.push(<path key={'bp' + j} d={'M' + x1.toFixed(1) + ' 250V264H' + x2.toFixed(1) + 'V250'} fill="none" stroke={C4[j]} strokeWidth="5" strokeLinejoin="round" />);
        const val = vals ? fmtU(vals[j], q) : j === v.known ? fmtU(288, q) : '?';
        if (wd >= 46) bk.push(T('bv' + j, cx, 284, wd < 90 ? 16 : 20, val, { w: 800, f: C4[j] }));
        if (wd >= 40) bk.push(T('bn' + j, cx, 308, wd < 150 ? 14 : 16, wd >= 200 ? nm(gi, j) + ' · ' + partsTxt(cnt) : wd >= 60 ? partsTxt(cnt) : fmt(cnt), { w: 600, f: 'var(--muted)' }));
      }
      out.push(<g key="brk" data-region="share_brackets">{bk}</g>);
      if (s.phase === 'claim') {
        for (let j = 0; j < v.b.length; j++) {
          const bx = BX + v.b[j] * pw, on = j === s.sel, col = on ? 'var(--accent)' : 'var(--rod)';
          out.push(
            <g key={'mk' + j} style={{ cursor: 'ew-resize' }}>
              <line x1={bx} y1={BY - 8} x2={bx} y2="330" stroke={col} strokeWidth={on ? 5 : 4} strokeDasharray={on ? '0' : '7 5'} />
              <circle cx={bx} cy="336" r="22" fill="var(--surface)" stroke={col} strokeWidth="4" />
              <path d={'M' + (bx - 9) + ' 336l-6 0M' + (bx + 9) + ' 336l6 0M' + (bx - 11) + ' 330l-6 6 6 6M' + (bx + 11) + ' 330l6 6-6 6'} stroke={col} strokeWidth="3" fill="none" strokeLinecap="round" />
            </g>,
          );
        }
      }
      if (vals && !v.warn) out.push(T('sumline', 500, 388, 20, t('wholeOk', { eq: vals.map((y) => fmt(y)).join(' + ') + ' = ' + fmt(sum(vals)) }), { w: 800, f: 'var(--good)' }));
      if (v.warn) out.push(T('warnline', 500, 388, 20, t('warnBoard'), { w: 800, f: 'var(--bad)' }));
    }
    if (!done && s.blocks) {
      const bs = Math.min(30, 560 / (sum(q.terms) + n * 1.5));
      let bx0 = 500 - (sum(q.terms) * bs + (n - 1) * bs * 1.5) / 2;
      for (let i = 0; i < n; i++) {
        for (let tt = 0; tt < q.terms[i] - 1e-9; tt++) {
          const fw = Math.min(1, q.terms[i] - tt) * bs;
          out.push(<rect key={'bl' + i + '_' + tt} x={(bx0 + 2).toFixed(1)} y="420" width={(fw - 4).toFixed(1)} height={(bs - 4).toFixed(1)} rx="4" fill={C4[i]} />);
          bx0 += fw;
        }
        bx0 += bs * 1.5;
      }
      out.push(T('bltxt', 500, 480, 22, blockTxt(q), { w: 800 }));
    }
    if (!done && q.after === 'money') {
      const cx0 = 230;
      for (let i = 0; i < 4; i++) {
        out.push(<circle key={'co' + i} cx={cx0 + i * 180} cy="455" r="34" fill={C4[i]} stroke="var(--surface)" strokeWidth="4" />);
        out.push(T('cn' + i, cx0 + i * 180, 455, 20, nm(gi, i), { w: 800, f: '#fff' }));
      }
    }
    return out;
  };

  // ---------- panel pieces ----------
  const fbNode = (f: Fb | null, key: string) =>
    !f ? null : (
      <div key={key} className={f.kind === 'hint' ? 'hint' : 'fb ' + f.kind}>
        {f.kind === 'hint' ? <><b>{t('hintLbl')}</b>{' '}</> : null}
        {f.pre ? <><b>{t(f.pre)}</b>{' '}</> : null}
        {R(f.text())}
      </div>
    );
  const entry = (unit: string, btn: string, action: string) => (
    <div className="entry" key={'entry-' + action}>
      <input
        id="valIn"
        type="text"
        inputMode="decimal"
        autoComplete="off"
        size={Math.max(3, S.current.typed.length + 1)}
        aria-label={unit ? t('ansAriaU', { u: unit }) : t('ansAria')}
        value={S.current.typed}
        onChange={(e) => { S.current.typed = e.target.value; bump(); }}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); act(action); } }}
      />
      {unit ? <span className="unit">{unit}</span> : null}
      <button className="btn accent" type="button" data-action={action} onClick={() => act(action)}>{btn}</button>
    </div>
  );
  const pin = () => {
    const s = S.current, all = isAll();
    if (scr.current !== 'app') return <div className="pin" key="pin" />;
    if (all)
      return (
        <div className="pin" key="pin">
          <h2>{t('allH')}</h2>
          <p className="prompt">{R(t('allP'))}</p>
          {finishedRef.current ? <div className="fb good">{t('finMsg')}</div> : null}
        </div>
      );
    const q = G(), ph = s.phase;
    return (
      <div className="pin" key="pin">
        <div className="kick">{t('kick', { n: s.g + 1, name: t('step' + s.g) })}</div>
        <h2>{R(t('g' + s.g + '_title'))}</h2>
        <p className="prompt">{R(t('g' + s.g + '_story'))}</p>
        {ph === 'guess' ? <p className="prompt" key="pg">{t(q.terms.length === 2 ? 'guessBig2' : 'guessBigN')}</p> : null}
        {ph === 'guess' ? entry(unitOf(q), t('lock'), 'lockguess') : null}
        {ph === 'parts' ? <p className="prompt" key="pp">{t('howMany')}</p> : null}
        {ph === 'parts' ? (
          <div className="stp" key="stp">
            <button className="btn" type="button" data-action="dec" aria-label={t('fewer')} onClick={() => act('dec')}>−</button>
            <span className="n" aria-live="polite">{fmt(s.N)}</span>
            <button className="btn" type="button" data-action="inc" aria-label={t('more')} onClick={() => act('inc')}>+</button>
            <button className="btn accent" type="button" data-action="split" onClick={() => act('split')}>{t('split')}</button>
          </div>
        ) : null}
        {ph === 'claim' ? <p className="note" key="pn">{t('note')}</p> : null}
        {ph === 'ask' ? <p className="prompt" key="pa">{R(t('askQ'))}</p> : null}
        {ph === 'ask' ? (
          <div className="brow" key="brow">
            <button className="btn" type="button" data-action="ans" data-v="whole" onClick={() => act('ans', 'whole')}>{t('whole')}</button>
            <button className="btn" type="button" data-action="ans" data-v="share" onClick={() => act('ans', 'share')}>{t('share')}</button>
          </div>
        ) : null}
        {ph === 'total' ? <p className="prompt" key="pt">{t('totalQ')}</p> : null}
        {ph === 'total' ? entry(t('u_books'), t('check'), 'total') : null}
        {ph === 'money' ? <p className="prompt" key="pm">{t('moneyQ')}</p> : null}
        {ph === 'money' ? entry('₹', t('check'), 'money') : null}
        {fbNode(s.fb, 'fb')}
        {s.fb && s.fb.extra ? fbNode({ kind: 'hint', pre: '', text: s.fb.extra.text, extra: null }, 'fbx') : null}
      </div>
    );
  };
  const wonTxt = (w: St['won'][number]) =>
    w.k === 'shares' ? t('g' + w.g + '_title') + ': ' + (w.vals || []).map((x) => fmtU(x, GOALS[w.g as number])).join(', ') : t(w.k === 'coins' ? 'won_coins' : 'won_books');
  const onFoot = (a: string) => (e: React.MouseEvent<HTMLButtonElement>) => {
    if (e.currentTarget.getAttribute('aria-disabled') === 'true') return;
    if (a === 'primary') { if (isAll()) celebrate(); else next(); }
    else if (a === 'reset') reset();
    else if (a === 'hint') hint();
    else if (a === 'check') check();
  };

  // ---------- render ----------
  const s0 = S.current, all0 = isAll(), isApp = scr.current === 'app';
  const can = isApp && !all0 && s0.phase === 'done';
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', W <= 1000 && 'w1000', W <= 300 && 'w300'].filter(Boolean).join(' ');
  const sndOn = soundRef.current;
  return (
    <div
      ref={rootRef}
      className={cls}
      style={{
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT, lineHeight: 'normal',
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px', ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{CSS + TOOL_CSS}</style>
      <div className={'app' + (!isApp ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {isApp
                ? [0, 1, 2, 3, 4].map((i) => {
                    const d = i < s0.g || all0;
                    return (
                      <li key={i} className={i === s0.g && !all0 ? 'cur' : d ? 'done' : ''}>
                        <b>{d ? '✓' : i + 1}</b>
                        <span>{t('step' + i)}</span>
                      </li>
                    );
                  })
                : null}
            </ol>
            <button
              className="ibtn"
              id="sndBtn"
              type="button"
              aria-label={t(sndOn ? 'sndOn' : 'sndOff')}
              aria-pressed={sndOn}
              title={t(sndOn ? 'sndOn' : 'sndOff')}
              onClick={() => { const nv = !soundRef.current; setSound(nv); if (nv && !mutedRef.current) Snd.cue('click'); }}
            >
              {sndOn ? <SpkOn /> : <SpkOff />}
            </button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('start')} hidden={isApp}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art">
              <svg id="sart" viewBox="0 0 360 340" role="img" aria-label={t('startArt')}><StartArt /></svg>
            </div>
            <p className="s-tag">{t('startTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={() => start()}>{t('start')}</button>
          </div>
        </section>

        <main id="main" hidden={!isApp}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef as any}>{pin()}</aside>
          <div className="stage">
            <svg
              id="board"
              ref={boardRef}
              tabIndex={0}
              viewBox="0 0 1000 520"
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={t('board')}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={endDrag}
              onPointerCancel={endDrag}
              onKeyDown={onKey}
            >
              <g id="scene">{isApp ? board() : null}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={!isApp}>
          <button
            className={'btn primary' + ((all0 ? !finishedRef.current : can) ? ' nudge' : '')}
            type="button"
            data-action="primary"
            id="primaryBtn"
            aria-disabled={all0 ? (finishedRef.current ? 'true' : 'false') : can ? 'false' : 'true'}
            onClick={onFoot('primary')}
          >
            <span className="tx" id="primaryTx">{all0 ? (finishedRef.current ? t('finished') : t('finish')) : t('next')}</span>
          </button>
          <button className="btn" type="button" data-action="hint" id="hintBtn" aria-label={t('hint')} aria-disabled={all0 || can ? 'true' : 'false'} onClick={onFoot('hint')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className="btn check" type="button" data-action="check" id="checkBtn" aria-label={t('check')} aria-disabled={!all0 && isApp && s0.phase === 'claim' ? 'false' : 'true'} onClick={onFoot('check')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3 3 7-7" /></svg>
            <span className="tx">{t('check')}</span>
          </button>
          <button className="btn" type="button" data-action="reset" aria-label={t('reset')} onClick={onFoot('reset')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg>
            <span className="tx">{t('reset')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!celebRef.current} role="dialog" aria-modal="true" aria-labelledby="cTitle" style={{ position: 'absolute', willChange: 'transform' }}>
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">
            {Array.from({ length: 26 }, (_, i) => (
              <i key={i} style={{ left: (i * 37) % 100 + '%', background: CONFETTI[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />
            ))}
          </div>
          <div className="band">
            <div className="badge2">
              <svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>
            </div>
            <div>
              <h2 id="cTitle">{t('cTitle')}</h2>
              <p>{t('cSub')}</p>
            </div>
          </div>
          <p className="msg">{t('cMsg')}</p>
          <ul className="recap" id="cRecap">
            {s0.won.map((w, i) => (
              <li key={i}><b>✓</b>{wonTxt(w)}</li>
            ))}
          </ul>
          <p className="tag">{t('cTag')}</p>
          <button className="btn primary" id="celebFinish" type="button" ref={finBtnRef} onClick={() => finish()}>{t('finish')}</button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
