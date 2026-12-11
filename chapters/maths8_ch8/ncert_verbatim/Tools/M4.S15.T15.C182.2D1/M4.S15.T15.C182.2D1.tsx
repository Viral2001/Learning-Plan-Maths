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
// Two Jars: interest taken out every year (simple) against interest left in the jar (compound), plus Decline mode.

const TOOL_ID = 'M4.S15.T15.C182.2D1'; // must equal the folder name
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

// =====================================================================================================
// TOOL — Two Jars (Pattern B: the student explores; §6 no-stage shell: Start -> free play -> Finish)
// =====================================================================================================
// Every value is money in PAISE (integers), so a table row always adds up: End = Start ± this year's amount.
// TAKEN OUT jar = simple interest (the interest leaves each year). LEFT IN jar = compound interest (bank-rounded
// to the paisa each year). Decline = the value falls by r% of itself each year.
const PSTEPS = [100, 200, 500, 1000, 2000, 5000, 6000, 10000, 20000, 50000, 100000];
const DEF = { P: 6000, r: 10, n: 3, mode: 'growth' as 'growth' | 'decline' };
const DISC = ['d1', 'd2', 'd3', 'd4'];
const CONF = ['#4A4DC9', '#F2A93B', '#1E9E62', '#2F6DB5', '#FC9145', '#D63A3A'];
const C = { fill: '#8DBBE8', fillS: '#2F6DB5', part: '#F2A93B', part2: '#F7C46E', partS: '#C9821C', partInk: '#A0620A', glass: '#9DB7D3', ink: '#1E2040', muted: '#666985', axis: '#A3A8C6', warn: '#C24716' };

type Row = { y: number; start: number; amt: number; end: number };
function series(P: number, r: number, n: number, mode: string) {
  const comp: Row[] = [];
  const simp: Row[] = [];
  let a = P * 100;
  const si = P * r; // P rupees x r% = P*r paise
  for (let y = 1; y <= n; y++) {
    const i = Math.round((a * r) / 100);
    const e = mode === 'decline' ? a - i : a + i;
    comp.push({ y, start: a, amt: i, end: e });
    a = e;
    simp.push({ y, start: P * 100, amt: si, end: P * 100 });
  }
  return { comp, simp };
}
// Indian grouping by hand (never the active language's locale): digits stay Latin in every language
const grp = (n: number) => {
  const s = String(Math.trunc(Math.abs(n)));
  if (s.length <= 3) return s;
  let rest = s.slice(0, -3);
  const parts: string[] = [];
  while (rest.length > 2) {
    parts.unshift(rest.slice(-2));
    rest = rest.slice(0, -2);
  }
  if (rest) parts.unshift(rest);
  return parts.join(',') + ',' + s.slice(-3);
};
const rs = (p: number) => '₹' + grp(Math.floor(p / 100)) + (p % 100 ? '.' + String(p % 100).padStart(2, '0') : '');
const toR = (p: number) => Math.round(p) / 100;

const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Two Jars', hi: 'दो जार', gu: 'બે બરણી' },
  startTag: { en: 'Take the interest out, or leave it in?', hi: 'ब्याज निकाल लें, या जार में रहने दें?', gu: 'વ્યાજ કાઢી લો, કે બરણીમાં રહેવા દો?' },
  start: { en: 'Start', hi: 'शुरू करें', gu: 'શરૂ કરો' },
  startArt: { en: 'Two jars of coins', hi: 'सिक्कों के दो जार', gu: 'સિક્કાની બે બરણી' },
  handover: {
    en: 'You have seen how it works. Now go and break it. Try leaving it for twenty years. Try a small rate for a long time against a big rate for a short time. See if you can make the two jars end up equal. Tell me anything that surprises you.',
    hi: 'आपने देख लिया कि यह कैसे काम करता है। अब इसे खूब आज़माइए। इसे बीस साल के लिए छोड़कर देखिए। कम दर पर लंबा समय और ज़्यादा दर पर कम समय, दोनों आज़माइए। देखिए, क्या आप दोनों जारों को बराबर कर सकते हैं। जो भी बात आपको चौंकाए, मुझे बताइए।',
    gu: 'તમે જોયું કે આ કેવી રીતે કામ કરે છે. હવે તેને ખૂબ અજમાવો. તેને વીસ વર્ષ માટે રહેવા દો. ઓછા દરે લાંબો સમય અને વધુ દરે ટૂંકો સમય, બંને અજમાવો. જુઓ, તમે બંને બરણી સરખી કરી શકો છો? જે કંઈ નવાઈ લાગે તે મને કહો.',
  },
  growth: { en: 'Growth', hi: 'वृद्धि', gu: 'વૃદ્ધિ' },
  decline: { en: 'Decline', hi: 'ह्रास', gu: 'ઘટાડો' },
  modeAria: { en: 'Growth or decline', hi: 'वृद्धि या ह्रास', gu: 'વૃદ્ધિ કે ઘટાડો' },
  pAria: { en: 'Starting money: {v}', hi: 'शुरुआती राशि: {v}', gu: 'શરૂઆતની રકમ: {v}' },
  rAria: { en: 'Rate per year: {v}', hi: 'वार्षिक दर: {v}', gu: 'વાર્ષિક દર: {v}' },
  nAria: { en: 'Number of years: {v}', hi: 'वर्षों की संख्या: {v}', gu: 'વર્ષની સંખ્યા: {v}' },
  less: { en: 'Less. {what}', hi: 'कम करें। {what}', gu: 'ઓછું કરો. {what}' },
  more: { en: 'More. {what}', hi: 'बढ़ाएँ। {what}', gu: 'વધારો. {what}' },
  yrs: { en: '{n} years', hi: '{n} वर्ष', gu: '{n} વર્ષ' },
  yr1: { en: '1 year', hi: '1 वर्ष', gu: '1 વર્ષ' },
  tryKick: { en: 'Try these: {n} of 4 done', hi: 'ये आज़माएँ: 4 में से {n} हुए', gu: 'આ અજમાવો: 4 માંથી {n} થયા' },
  c1: { en: 'Leave it for 20 years', hi: 'इसे 20 वर्ष के लिए छोड़ दें', gu: 'તેને 20 વર્ષ રહેવા દો' },
  c2: { en: 'Try 5% for 4 years, then 10% for 2', hi: '5% पर 4 वर्ष, फिर 10% पर 2 वर्ष आज़माएँ', gu: '5% પર 4 વર્ષ, પછી 10% પર 2 વર્ષ અજમાવો' },
  c3: { en: 'At 10%, find when the money doubles', hi: '10% पर देखें, पैसा कब दोगुना होता है', gu: '10% પર જુઓ, પૈસા ક્યારે બમણા થાય' },
  c4: { en: 'In Decline, leave it for 10 years', hi: 'ह्रास में, इसे 10 वर्ष के लिए छोड़ दें', gu: 'ઘટાડામાં, તેને 10 વર્ષ રહેવા દો' },
  doneAria: { en: 'done', hi: 'हो गया', gu: 'થઈ ગયું' },
  notAria: { en: 'not yet', hi: 'अभी नहीं', gu: 'હજી નહીં' },
  nextYear: { en: 'Next year', hi: 'अगला वर्ष', gu: 'આગલું વર્ષ' },
  run: { en: 'Run', hi: 'चलाएँ', gu: 'ચલાવો' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  fin: { en: 'Finish', hi: 'पूरा करें', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished', hi: 'पूरा हुआ', gu: 'પૂર્ણ થયું' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  tOut: { en: 'Taken out', hi: 'निकाल लिया', gu: 'કાઢી લીધું' },
  tIn: { en: 'Left in', hi: 'रहने दिया', gu: 'અંદર રાખ્યું' },
  home: { en: 'Taken home so far', hi: 'अब तक घर ले गए', gu: 'અત્યાર સુધી ઘરે' },
  kept: { en: 'Interest kept in', hi: 'जार में रखा ब्याज', gu: 'અંદર રાખેલું વ્યાજ' },
  valLeft: { en: 'Value left', hi: 'बची राशि', gu: 'બાકી રકમ' },
  lostYr: { en: 'Lost this year', hi: 'इस वर्ष घटा', gu: 'આ વર્ષે ઘટ્યું' },
  yearN: { en: 'Year {n}', hi: 'वर्ष {n}', gu: 'વર્ષ {n}' },
  wedge: { en: 'What compounding gave you', hi: 'चक्रवृद्धि से मिला', gu: 'ચક્રવૃદ્ધિથી મળ્યું' },
  boardAria: { en: 'Two jars of money and a graph of the amount over the years', hi: 'पैसों के दो जार और वर्षों के साथ राशि का ग्राफ़', gu: 'પૈસાની બે બરણી અને વર્ષો સાથે રકમનો આલેખ' },
  thYear: { en: 'Year', hi: 'वर्ष', gu: 'વર્ષ' },
  thStart: { en: 'Start', hi: 'शुरू', gu: 'શરૂ' },
  thInt: { en: 'Interest', hi: 'ब्याज', gu: 'વ્યાજ' },
  thDec: { en: 'Decrease', hi: 'कमी', gu: 'ઘટાડો' },
  thEnd: { en: 'End', hi: 'अंत', gu: 'અંત' },
  c_title: { en: 'Well explored!', hi: 'बहुत बढ़िया खोज!', gu: 'સરસ શોધ!' },
  c_sub: { en: 'You tried all four', hi: 'आपने चारों आज़माए', gu: 'તમે ચારેય અજમાવ્યા' },
  c_msg: { en: 'Interest left in the jar starts earning too.', hi: 'जार में छोड़ा गया ब्याज भी कमाने लगता है।', gu: 'બરણીમાં રહેલું વ્યાજ પણ કમાવા લાગે છે.' },
  d1: { en: 'The gap between the jars starts tiny and then runs away.', hi: 'दोनों जारों का अंतर पहले बहुत छोटा होता है, फिर तेज़ी से बढ़ता है।', gu: 'બંને બરણી વચ્ચેનો તફાવત પહેલાં નાનો હોય છે, પછી ઝડપથી વધે છે.' },
  d2: { en: '5% for 4 years beats 10% for 2 years, even though both are "20% of simple interest".', hi: '5% पर 4 वर्ष, 10% पर 2 वर्ष से आगे निकलता है, जबकि दोनों "20% साधारण ब्याज" हैं।', gu: '5% પર 4 વર્ષ, 10% પર 2 વર્ષ કરતાં આગળ નીકળે છે, ભલે બંને "20% સાદું વ્યાજ" હોય.' },
  d3: { en: 'At 10%, money roughly doubles in about seven years with compounding but takes ten without.', hi: '10% पर, चक्रवृद्धि से पैसा लगभग सात वर्ष में दोगुना होता है, उसके बिना दस वर्ष लगते हैं।', gu: '10% પર, ચક્રવૃદ્ધિથી પૈસા આશરે સાત વર્ષમાં બમણા થાય છે, તેના વિના દસ વર્ષ લાગે છે.' },
  d4: { en: 'In Decline mode, the amount lost gets smaller every year, it never quite reaches zero.', hi: 'ह्रास में, हर वर्ष घटने वाली राशि छोटी होती जाती है, यह कभी पूरी तरह शून्य नहीं होती।', gu: 'ઘટાડામાં, દર વર્ષે ઘટતી રકમ નાની થતી જાય છે, તે ક્યારેય પૂરેપૂરી શૂન્ય થતી નથી.' },
  c_tag: { en: 'Tell the AI what surprised you.', hi: 'AI को बताइए कि आपको क्या चौंकाया।', gu: 'AI ને કહો કે તમને શું નવાઈ લાગી.' },
};

const fresh = () => ({
  P: DEF.P,
  r: DEF.r,
  n: DEF.n,
  mode: DEF.mode,
  y: 0, // the year on show (0 = nothing has happened yet); Next year / Run move it towards n
  fly: 0, // +1 on every real year step (replays the coin animation, never on a settings change)
  running: false,
  seen: { d1: false, d2: false, d3: false, d4: false } as Record<string, boolean>,
  prod: {} as Record<string, number[]>, // growth: rate x year -> the rates seen at that product (discovery 2)
  steps: 0,
  runs: 0,
});

// text width from the real font (svg labels are fitted to their room, never under 12px)
let _cx: CanvasRenderingContext2D | null = null;
const textW = (s: string, px: number, w: number) => {
  try {
    if (!_cx) _cx = document.createElement('canvas').getContext('2d');
    if (_cx) {
      _cx.font = `${w} ${px}px ${FONT}`;
      return _cx.measureText(s).width;
    }
  } catch {}
  return s.length * px * 0.58;
};
const fitPx = (s: string, base: number, room: number, w: number) => {
  let px = base;
  while (px > 12 && textW(s, px, w) > room) px -= 0.5;
  return Math.max(12, px);
};
// HTML nowrap label fit: step the font down to the 12px floor until it fits its box
const fitEl = (el: HTMLElement | null) => {
  if (!el) return;
  el.style.fontSize = '';
  let px = parseFloat(getComputedStyle(el).fontSize) || 14;
  let guard = 0;
  while (el.scrollWidth > el.clientWidth + 0.5 && px > 12 && guard++ < 40) {
    px -= 0.5;
    el.style.fontSize = px + 'px';
  }
};

const Tick = () => (
  <svg viewBox="0 0 16 16" width="0.85em" height="0.85em" fill="none" stroke="currentColor" strokeWidth="2.6" strokeLinecap="round" strokeLinejoin="round" style={{ display: 'block' }}>
    <path d="M3.2 8.6l3 3L12.8 4.8" />
  </svg>
);
function T(x: number, y: number, s: string, o: any) {
  return (
    <text
      key={o.k}
      x={x}
      y={y}
      fontSize={o.px}
      fontWeight={o.w || 600}
      fill={o.c || C.ink}
      textAnchor={o.a || 'middle'}
      dominantBaseline="central"
      fontFamily={FONT}
      data-region={o.region}
    >
      {s}
    </text>
  );
}
// clamp a label's anchor so the whole label stays inside [lo, hi]
const clampX = (x: number, wdt: number, a: string, lo: number, hi: number) => {
  if (a === 'middle') return clamp(x, lo + wdt / 2, hi - wdt / 2);
  if (a === 'start') return clamp(x, lo, hi - wdt);
  return clamp(x, lo + wdt, hi);
};

function jarShape(k: string, cx: number, top: number, jw: number, jh: number) {
  const neck = clamp(jh * 0.05, 6, 18);
  const bx = cx - jw / 2;
  return {
    neck,
    bodyTop: top + neck,
    inTop: top + neck + 4,
    inBot: top + jh - 4,
    clip: (
      <clipPath id={'tj-cl-' + k} key={'cl' + k}>
        <rect x={bx + 2} y={top + neck + 2} width={jw - 4} height={jh - neck - 4} rx={jw * 0.12} />
      </clipPath>
    ),
    glass: (
      <g key={'gl' + k}>
        <rect x={bx} y={top + neck} width={jw} height={jh - neck} rx={jw * 0.13} fill="rgba(220,234,247,.35)" stroke={C.glass} strokeWidth={2.5} />
        <rect x={cx - jw * 0.42} y={top} width={jw * 0.84} height={neck + 2} rx={3} fill="#fff" stroke={C.glass} strokeWidth={2.5} />
      </g>
    ),
    shine: (
      <rect
        key={'sh' + k}
        x={bx + jw * 0.12}
        y={top + neck + 6}
        width={Math.max(3, jw * 0.09)}
        height={(jh - neck) * 0.72}
        rx={Math.max(1.5, jw * 0.045)}
        fill="url(#tj-shine)"
      />
    ),
  };
}

function drawBoard(s: any, bw: number, bh: number, t: (k: string, v?: any) => string, fly: number) {
  const out: any[] = [];
  const { comp, simp } = series(s.P, s.r, s.n, s.mode);
  const y = s.y;
  const P = s.P * 100;
  const cur = y > 0 ? comp[y - 1].end : P;
  const prev = y > 1 ? comp[y - 2].end : P;
  const home = simp.slice(0, y).reduce((a, x) => a + x.amt, 0);
  const side = bw >= 1.3 * bh;
  const fs = clamp(Math.min(bw, bh * 1.45) / 24, 12, 24);
  const fsS = Math.max(12, fs * 0.86);
  const pad = Math.max(6, fs * 0.5);
  const J = side ? { x: 0, y: 0, w: bw * 0.5, h: bh } : { x: 0, y: 0, w: bw, h: bh * 0.55 };
  const G = side ? { x: bw * 0.5, y: 0, w: bw * 0.5, h: bh } : { x: 0, y: bh * 0.55, w: bw, h: bh * 0.45 };
  out.push(
    <defs key="defs">
      <linearGradient id="tj-shine" x1="0" y1="0" x2="1" y2="0">
        <stop offset="0" stopColor="#fff" stopOpacity="0" />
        <stop offset=".5" stopColor="#fff" stopOpacity=".75" />
        <stop offset="1" stopColor="#fff" stopOpacity="0" />
      </linearGradient>
    </defs>,
  );
  if (side) out.push(<line key="div" x1={bw * 0.5} y1={pad} x2={bw * 0.5} y2={bh - pad} stroke="#E1E3F1" strokeWidth={1.5} />);
  else out.push(<line key="div" x1={pad} y1={G.y} x2={bw - pad} y2={G.y} stroke="#E1E3F1" strokeWidth={1.5} />);

  // ---- jars ----
  // growth titles wider than their columns (a zoomed phone): they stack on two rows instead of meeting
  const gCol = J.w / 2;
  const stackT = s.mode === 'growth' && (textW(t('tOut'), fitPx(t('tOut'), fs, gCol - 8, 700), 700) > gCol - 4 || textW(t('tIn'), fitPx(t('tIn'), fs, gCol - 8, 700), 700) > gCol - 4);
  const titleH = fs * (stackT ? 2.9 : 1.5);
  const amtH = fs * 1.45;
  // a crushed board (a zoomed phone) cannot hold the growth caption words at the 12px floor: the words stand down
  // and the purse + amounts take ONE row, so the jar block keeps its own height
  const pw = fsS * 1.5;
  const narrow = s.mode === 'growth' && (textW(t('home'), 12, 600) > J.w / 2 - pw - 10 || textW(t('kept'), 12, 600) > J.w / 2 - 8);
  const capH = narrow ? fsS * 1.6 : fsS * 2.95;
  const jarTop = J.y + pad + titleH;
  const jh = Math.max(40, J.h - pad * 2 - titleH - amtH - capH - 6);
  const lineAt = (bot: number, hIn: number, v: number, sc: number) => bot - Math.max(2, v * sc);
  if (s.mode === 'growth') {
    const colW = J.w / 2;
    const jw = Math.min(colW * 0.56, jh * 0.78, 190);
    const cxL = J.x + colW * 0.5;
    const cxR = J.x + colW * 1.5;
    const L = jarShape('L', cxL, jarTop, jw, jh);
    const R = jarShape('R', cxR, jarTop, jw, jh);
    const hIn = L.inBot - L.inTop;
    const top = Math.max(P, cur);
    const sc = (0.85 * hIn) / top; // shared vertical scale: the taller jar sits at 85%
    out.push(L.clip, R.clip);
    // titles (kept inside their own column)
    const tpxL = fitPx(t('tOut'), fs, colW - 8, 700);
    const tpxR = fitPx(t('tIn'), fs, colW - 8, 700);
    // wider than their columns (a zoomed phone): the two titles move out to the board's edges instead of meeting
    const edge = textW(t('tOut'), tpxL, 700) > colW - 4 || textW(t('tIn'), tpxR, 700) > colW - 4;
    const ty = J.y + pad + titleH / 2;
    const tyL = edge ? J.y + pad + titleH * 0.27 : ty;
    const tyR = edge ? J.y + pad + titleH * 0.73 : ty;
    out.push(T(edge ? J.x + 2 : cxL, tyL, t('tOut'), { k: 'tL', px: tpxL, w: 700, c: C.fillS, a: edge ? 'start' : 'middle' }));
    out.push(T(edge ? J.x + J.w - 2 : cxR, tyR, t('tIn'), { k: 'tR', px: tpxR, w: 700, c: C.partInk, a: edge ? 'end' : 'middle' }));
    // left jar: the principal only, its level never rises
    const lvL = lineAt(L.inBot, hIn, P, sc);
    out.push(
      <g key="jarL" data-region="taken_out_jar">
        {L.glass}
        <g clipPath="url(#tj-cl-L)">
          <rect x={cxL - jw / 2} y={lvL} width={jw} height={L.inBot + 4 - lvL} fill={C.fill} />
        </g>
        {L.shine}
      </g>,
    );
    // right jar: principal (blue) + one amber band per year, each thicker than the last
    const lvR = lineAt(R.inBot, hIn, cur, sc);
    const bands: any[] = [];
    let base = R.inBot - Math.max(2, P * sc);
    bands.push(<rect key="rp" x={cxR - jw / 2} y={base} width={jw} height={R.inBot + 4 - base} fill={C.fill} />);
    for (let k = 0; k < y; k++) {
      const bh2 = comp[k].amt * sc;
      const yy = base - bh2;
      const props = { x: cxR - jw / 2, y: yy, width: jw, height: Math.max(0.6, bh2), fill: k % 2 ? C.part2 : C.part, stroke: C.partS, strokeWidth: bh2 > 3 ? 0.8 : 0 };
      if (k === y - 1 && fly > 0)
        bands.push(
          <motion.rect key={'nb' + fly} {...props} initial={{ opacity: 0, y: -Math.min(40, jh * 0.3) }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.3, ease: 'easeOut' }} />,
        );
      else bands.push(<rect key={'b' + k} {...props} />);
      base = yy;
    }
    out.push(
      <g key="jarR" data-region="left_in_jar">
        {R.glass}
        <g clipPath="url(#tj-cl-R)">
          {bands}
          {y >= 1 ? (
            <line x1={cxR - jw / 2} x2={cxR + jw / 2} y1={lineAt(R.inBot, hIn, prev, sc)} y2={lineAt(R.inBot, hIn, prev, sc)} stroke={C.ink} strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="4 3" />
          ) : null}
        </g>
        {R.shine}
      </g>,
    );
    // amounts under the jars
    const amY = jarTop + jh + amtH / 2 + 2;
    const aL = rs(P);
    const aR = rs(cur);
    const pxL = fitPx(aL, fs, colW - 6, 700);
    const pxR = fitPx(aR, fs, colW - 6, 700);
    out.push(T(cxL, amY, aL, { k: 'aL', px: pxL, w: 700, c: C.ink }));
    out.push(T(cxR, amY, aR, { k: 'aR', px: pxR, w: 700, c: C.ink }));
    // captions: purse + taken home (left), interest kept (right) — an authored two-line break
    const c1 = jarTop + jh + amtH + 4 + fsS * 0.62;
    const c2 = narrow ? c1 : c1 + fsS * 1.5;
    const capRoom = colW - pw - 10;
    const hT = t('home');
    const kT = t('kept');
    const hPx = narrow ? fitPx(rs(home), fsS, capRoom, 700) : fitPx(hT, fsS, capRoom, 600);
    const hW = narrow ? textW(rs(home), hPx, 700) : Math.max(textW(hT, hPx, 600), textW(rs(home), hPx, 700));
    // narrower still: no room for the purse beside the amount, so the purse stands down and the amount centres
    const noPurse = narrow && hW + pw + 10 > colW - 6;
    const capX = noPurse ? cxL - hW / 2 - pw - 6 : clamp(cxL - (hW + pw + 6) / 2, J.x + 4, J.x + colW - hW - pw - 10);
    const purseX = noPurse ? cxL : capX + pw / 2;
    const purseY = (c1 + c2) / 2;
    out.push(
      <g key="purse" data-region="purse">
        {noPurse ? null : <path
          d={`M${purseX - pw * 0.42} ${purseY - pw * 0.18} Q${purseX} ${purseY - pw * 0.42} ${purseX + pw * 0.42} ${purseY - pw * 0.18} L${purseX + pw * 0.5} ${purseY + pw * 0.38} Q${purseX} ${purseY + pw * 0.52} ${purseX - pw * 0.5} ${purseY + pw * 0.38} Z`}
          fill="#E8B26A"
          stroke={C.partS}
          strokeWidth={1.5}
        />}
        {noPurse ? null : <path d={`M${purseX - pw * 0.22} ${purseY - pw * 0.3} L${purseX} ${purseY - pw * 0.5} L${purseX + pw * 0.22} ${purseY - pw * 0.3}`} fill="none" stroke={C.partS} strokeWidth={1.5} />}
        {narrow ? null : T(capX + pw + 6, c1, hT, { k: 'h1', px: hPx, w: 600, c: C.muted, a: 'start' })}
        {T(capX + pw + 6, c2, rs(home), { k: 'h2', px: hPx, w: 700, c: C.fillS, a: 'start' })}
      </g>,
    );
    const kPx = narrow ? fitPx(rs(cur - P), fsS, colW - 6, 700) : fitPx(kT, fsS, colW - 8, 600);
    if (!narrow) out.push(T(cxR, c1, kT, { k: 'k1', px: kPx, w: 600, c: C.muted }));
    out.push(T(cxR, c2, rs(cur - P), { k: 'k2', px: kPx, w: 700, c: C.partInk }));
    // this year's interest leaves the left jar: three coins fly up and drop into the purse (bounded, ends at rest)
    if (fly > 0 && y > 0) {
      const sx = cxL;
      const sy = lvL;
      const dx = purseX - sx;
      const dy = purseY - sy;
      const up = Math.max(14, sy - jarTop + 10);
      out.push(
        <g key={'fl' + fly} transform={`translate(${sx} ${sy})`} pointerEvents="none">
          {[0, 1, 2].map((i) => (
            <motion.g
              key={i}
              initial={{ x: (i - 1) * 6, y: 0, opacity: 1 }}
              animate={{ x: [(i - 1) * 6, dx * 0.3, dx], y: [0, -up, dy], opacity: [1, 1, 0] }}
              transition={{ duration: 0.55, delay: i * 0.07, ease: 'easeOut' }}
            >
              <circle r={Math.max(4, fs * 0.32)} fill={C.part} stroke={C.partS} strokeWidth={1.2} />
            </motion.g>
          ))}
        </g>,
      );
    }
  } else {
    // ---- Decline: one jar that shrinks; each year's loss fades out of the top ----
    const cx = J.x + J.w / 2;
    const jw = Math.min(J.w * 0.32, jh * 0.78, 200);
    const D = jarShape('D', cx, jarTop, jw, jh);
    const hIn = D.inBot - D.inTop;
    const sc = (0.85 * hIn) / P;
    const lv = lineAt(D.inBot, hIn, cur, sc);
    const lvPrev = lineAt(D.inBot, hIn, prev, sc);
    out.push(D.clip);
    out.push(T(cx, J.y + pad + titleH / 2, t('valLeft'), { k: 'tD', px: fitPx(t('valLeft'), fs, J.w - 12, 700), w: 700, c: C.fillS }));
    out.push(
      <g key="jarD" data-region="decline_jar">
        {D.glass}
        <g clipPath="url(#tj-cl-D)">
          <rect x={cx - jw / 2} y={lv} width={jw} height={D.inBot + 4 - lv} fill={C.fill} />
          {y >= 1 && fly > 0 ? (
            <motion.rect key={'lost' + fly} x={cx - jw / 2} y={lvPrev} width={jw} height={Math.max(0.6, lv - lvPrev)} fill={C.part} initial={{ opacity: 0.95 }} animate={{ opacity: 0 }} transition={{ duration: 0.6, ease: 'easeOut' }} />
          ) : null}
          {y >= 1 ? <line x1={cx - jw / 2} x2={cx + jw / 2} y1={lvPrev} y2={lvPrev} stroke={C.ink} strokeOpacity={0.55} strokeWidth={1.5} strokeDasharray="4 3" /> : null}
        </g>
        {D.shine}
      </g>,
    );
    const amY = jarTop + jh + amtH / 2 + 2;
    out.push(T(cx, amY, rs(cur), { k: 'aD', px: fitPx(rs(cur), fs, J.w - 12, 700), w: 700, c: C.ink }));
    const c1 = jarTop + jh + amtH + 4 + fsS * 0.62;
    const lost = y > 0 ? comp[y - 1].amt : 0;
    const lPx = fitPx(t('lostYr'), fsS, J.w - 12, 600);
    out.push(T(cx, c1, t('lostYr'), { k: 'l1', px: lPx, w: 600, c: C.muted }));
    out.push(T(cx, c1 + fsS * 1.5, y > 0 ? rs(lost) : '—', { k: 'l2', px: lPx, w: 700, c: C.warn }));
  }

  // ---- graph: x = years, y = amount ----
  const gfs = Math.max(12, fs * 0.86);
  const gx0 = G.x + pad + 4;
  const gx1 = G.x + G.w - pad - 4;
  const legH = gfs * 1.6;
  const gy0 = G.y + pad + legH;
  const gy1 = G.y + G.h - pad - gfs * 1.5;
  const all = comp;
  const yMax = s.mode === 'growth' ? Math.max(all.length ? all[all.length - 1].end : P, P) * 1.06 : P * 1.06;
  const X = (k: number) => gx0 + ((gx1 - gx0) * k) / s.n;
  const Y = (v: number) => gy1 - ((gy1 - gy0) * v) / yMax;
  const g: any[] = [];
  g.push(<line key="ax" x1={gx0} y1={gy1} x2={gx1} y2={gy1} stroke={C.axis} strokeWidth={1.5} />);
  g.push(<line key="ay" x1={gx0} y1={gy0 - 4} x2={gx0} y2={gy1} stroke={C.axis} strokeWidth={1.5} />);
  // x labels: 0, the horizon and the year on show (each kept clear of the others)
  const lblY = gy1 + gfs * 0.85;
  const endT = s.n === 1 ? t('yr1') : t('yrs', { n: s.n });
  const endW = textW(endT, gfs, 600);
  const curT = t('yearN', { n: y });
  const curW = textW(curT, gfs, 700);
  const curX = clampX(X(y), curW, 'middle', G.x + 2, G.x + G.w - 2);
  const endX = gx1 - endW / 2;
  const zeroX = gx0;
  if (y > 0 && y < s.n) g.push(<line key="cm" x1={X(y)} y1={gy0} x2={X(y)} y2={gy1} stroke={C.muted} strokeOpacity={0.5} strokeWidth={1} strokeDasharray="3 3" />);
  if (y === 0 || curX - curW / 2 > zeroX + gfs * 1.2) g.push(T(zeroX, lblY, '0', { k: 'x0', px: gfs, w: 600, c: C.muted }));
  if (y !== s.n && curX + curW / 2 < endX - endW / 2 - 6) g.push(T(endX, lblY, endT, { k: 'xn', px: gfs, w: 600, c: C.muted }));
  if (y > 0) g.push(T(curX, lblY, curT, { k: 'xc', px: gfs, w: 700, c: C.ink }));
  if (s.mode === 'growth') {
    // 2x reference line
    if (2 * P <= yMax) {
      g.push(<line key="d2" x1={gx0} x2={gx1} y1={Y(2 * P)} y2={Y(2 * P)} stroke={C.muted} strokeOpacity={0.6} strokeWidth={1} strokeDasharray="5 4" />);
      g.push(T(gx0 + 4, Y(2 * P) - gfs * 0.7, '2×', { k: 'd2t', px: gfs, w: 700, c: C.muted, a: 'start' }));
    }
    const sp: string[] = [];
    const cp: string[] = [];
    for (let k = 0; k <= y; k++) {
      sp.push(`${X(k)},${Y(P + k * P * s.r / 100)}`);
      cp.push(`${X(k)},${Y(k ? comp[k - 1].end : P)}`);
    }
    if (y >= 1) g.push(<polygon key="wedge" points={sp.concat(cp.slice().reverse()).join(' ')} fill={C.part} fillOpacity={0.22} data-region="wedge" />);
    g.push(<polyline key="ls" points={sp.join(' ')} fill="none" stroke={C.fillS} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />);
    g.push(<polyline key="lc" points={cp.join(' ')} fill="none" stroke={C.part} strokeWidth={3.2} strokeLinejoin="round" strokeLinecap="round" />);
    g.push(<circle key="ds" cx={X(y)} cy={Y(P + y * P * s.r / 100)} r={4} fill={C.fillS} />);
    g.push(<circle key="dc" cx={X(y)} cy={Y(cur)} r={4.5} fill={C.part} stroke="#fff" strokeWidth={1.2} />);
    // legend: the wedge
    const lw = t('wedge');
    const lroom = G.w - pad * 2 - gfs * 1.6;
    const lpx = fitPx(lw, gfs, lroom, 600);
    if (textW(lw, lpx, 600) <= lroom + 0.5) {
    g.push(<rect key="lgs" x={gx0} y={G.y + pad + legH / 2 - gfs * 0.45} width={gfs * 0.9} height={gfs * 0.9} rx={3} fill={C.part} fillOpacity={0.35} stroke={C.partS} strokeWidth={1} />);
    g.push(T(gx0 + gfs * 1.25, G.y + pad + legH / 2, lw, { k: 'lgt', px: lpx, w: 600, c: C.partInk, a: 'start' }));
    } // ponytail: on a crushed graph the legend stands down (the shaded wedge stays)
  } else {
    const dp: string[] = [];
    for (let k = 0; k <= y; k++) dp.push(`${X(k)},${Y(k ? comp[k - 1].end : P)}`);
    g.push(<polyline key="ld" points={dp.join(' ')} fill="none" stroke={C.fillS} strokeWidth={3} strokeLinejoin="round" strokeLinecap="round" />);
    for (let k = 0; k <= y; k++) g.push(<circle key={'dd' + k} cx={X(k)} cy={Y(k ? comp[k - 1].end : P)} r={s.n > 15 ? 2.5 : 3.5} fill={C.fillS} />);
  }
  out.push(
    <g key="graph" data-region="graph">
      {g}
    </g>,
  );
  return out;
}

function Tool(props: any) {
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  useEffect(() => {
    setLangState(normLang(props.lang));
  }, [props.lang]);
  const t = (key: string, vars?: Record<string, any>) => {
    const e = TX[key];
    let s = e ? (e as any)[lang] || e.en : key;
    if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  };
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);
  useHighlight(rootRef);

  const S = useRef<any>(fresh());
  const screenRef = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const celebRef = useRef(false);
  const runT = useRef<any>(null);
  const focusTimer = useRef<any>(null);
  const boardRef = useRef<SVGSVGElement | null>(null);
  const celebBtnRef = useRef<HTMLButtonElement | null>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  const [bsize, setBsize] = useState({ w: 0, h: 0 });
  const [tblN, setTblN] = useState(0);

  const s0 = S.current;
  const found0 = DISC.filter((d) => s0.seen[d]).length;
  const sig = [screenRef.current, lang, s0.mode, s0.P, s0.r, s0.n, s0.y, found0, tblN, Math.round(W), Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(() => () => {
    clearTimeout(runT.current);
    clearTimeout(focusTimer.current);
  }, []);

  const ev = (name: string, detail: any) => emit({ type: 'event', name, detail });
  const allDone = () => DISC.every((d) => S.current.seen[d]);
  const snapshot = () => {
    const s = S.current;
    const { comp, simp } = series(s.P, s.r, s.n, s.mode);
    const y = s.y;
    const cur = y > 0 ? comp[y - 1].end : s.P * 100;
    const home = simp.slice(0, y).reduce((a: number, x: Row) => a + x.amt, 0);
    return {
      toolId: TOOL_ID,
      screen: screenRef.current,
      stage: 1,
      stageCount: 1,
      beatId: 'explore',
      canNext: allDone() && !finishedRef.current,
      finished: finishedRef.current,
      celebrationOpen: celebRef.current,
      lang,
      mode: s.mode,
      principal: s.P,
      ratePercent: s.r,
      years: s.n,
      year: y,
      running: s.running,
      takenOut: s.mode === 'growth' ? { inJar: s.P, takenHomeSoFar: toR(home), total: toR(s.P * 100 + home), interestThisYear: y > 0 ? toR(simp[y - 1].amt) : 0 } : null,
      leftIn: s.mode === 'growth' ? { inJar: toR(cur), interestKept: toR(cur - s.P * 100), interestThisYear: y > 0 ? toR(comp[y - 1].amt) : 0 } : null,
      compoundingGain: s.mode === 'growth' ? toR(cur - s.P * 100 - home) : null,
      decline: s.mode === 'decline' ? { valueLeft: toR(cur), lostThisYear: y > 0 ? toR(comp[y - 1].amt) : 0, lostSoFar: toR(s.P * 100 - cur) } : null,
      discoveries: { gap_runs_away: s.seen.d1, small_rate_long_beats: s.seen.d2, doubling_at_10: s.seen.d3, decline_never_zero: s.seen.d4 },
      discoveriesFound: DISC.filter((d) => s.seen[d]).length,
      yearSteps: s.steps,
      runs: s.runs,
    };
  };
  const render = () => {
    bump();
    pushState(snapshot());
  };
  const tick = (id: string) => {
    const s = S.current;
    if (s.seen[id]) return;
    s.seen[id] = true;
    ev('discovery', { id, found: DISC.filter((d) => s.seen[d]).length });
    if (allDone()) {
      Snd.cue('fit');
      ev('task_complete', {});
    } else Snd.cue('good');
  };
  // the four discoveries tick themselves from the year ON SHOW (never from a setting the student has not played out)
  const checkDisc = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.y < 1) return;
    if (s.mode === 'growth') {
      if (s.y >= 20) tick('d1');
      if (s.r === 10 && s.y >= 10) tick('d3');
      const k = String(s.r * s.y);
      const m = s.prod[k] || (s.prod[k] = []);
      if (m.indexOf(s.r) < 0) m.push(s.r);
      if (m.length >= 2) tick('d2');
    } else if (s.y >= 10) tick('d4');
  };
  const stopRun = () => {
    clearTimeout(runT.current);
    S.current.running = false;
  };
  const advance = () => {
    const s = S.current;
    if (s.y >= s.n) return false;
    s.y += 1;
    s.fly += 1;
    s.steps += 1;
    Snd.cue('count', s.y % 8);
    checkDisc();
    return true;
  };
  const inApp = () => screenRef.current === 'app';

  const start = () => {
    if (inApp()) return false;
    screenRef.current = 'app';
    Snd.cue('start');
    ev('started', {});
    render();
    return true;
  };
  const nextYear = () => {
    const s = S.current;
    if (!inApp() || s.running || s.y >= s.n) return false;
    advance();
    render();
    return true;
  };
  const run = () => {
    const s = S.current;
    if (!inApp() || s.running) return false;
    if (s.y >= s.n) {
      s.y = 0;
      s.fly = 0;
    }
    s.running = true;
    s.runs += 1;
    const dt = clamp(Math.round(2400 / Math.max(1, s.n - s.y)), 120, 450); // the whole run stays under ~3.6 s
    const step = () => {
      if (!S.current.running) return;
      advance();
      if (S.current.y >= S.current.n) {
        S.current.running = false;
        render();
        return;
      }
      render();
      runT.current = setTimeout(step, dt);
    };
    step();
    return true;
  };
  const gotoYear = (v: any) => {
    const s = S.current;
    const n = Math.round(Number(v));
    if (!inApp() || !isFinite(n)) return false;
    stopRun();
    s.y = clamp(n, 0, s.n);
    checkDisc();
    render();
    return true;
  };
  const setP = (v: any) => {
    const n = Number(v);
    if (!isFinite(n)) return false;
    let best = PSTEPS[0];
    for (const p of PSTEPS) if (Math.abs(p - n) < Math.abs(best - n)) best = p;
    S.current.P = best;
    checkDisc();
    render();
    return true;
  };
  const stepP = (d: number) => {
    const i = PSTEPS.indexOf(S.current.P);
    const j = clamp(i + d, 0, PSTEPS.length - 1);
    if (j === i) return false;
    Snd.cue('tap');
    return setP(PSTEPS[j]);
  };
  const setR = (v: any) => {
    const n = Math.round(Number(v));
    if (!isFinite(n)) return false;
    S.current.r = clamp(n, 1, 20);
    checkDisc();
    render();
    return true;
  };
  const setN = (v: any) => {
    const s = S.current;
    const n = Math.round(Number(v));
    if (!isFinite(n)) return false;
    s.n = clamp(n, 1, 30);
    if (s.y > s.n) s.y = s.n;
    if (s.running && s.y >= s.n) stopRun();
    checkDisc();
    render();
    return true;
  };
  const setMode = (m: any) => {
    if (m !== 'growth' && m !== 'decline') return false;
    if (S.current.mode === m) return true;
    S.current.mode = m;
    Snd.cue('click');
    checkDisc();
    render();
    return true;
  };
  const reset = () => {
    stopRun();
    if (finishedRef.current) {
      S.current = fresh();
      finishedRef.current = false;
      celebRef.current = false;
      screenRef.current = 'start';
    } else {
      const s = S.current;
      Object.assign(s, { P: DEF.P, r: DEF.r, n: DEF.n, mode: DEF.mode, y: 0, fly: 0 });
    }
    Snd.cue('reset');
    render();
    return true;
  };
  const openCeleb = () => {
    if (!inApp() || !allDone() || finishedRef.current || celebRef.current) return false;
    stopRun();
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
    if (!inApp() || !allDone() || finishedRef.current) return false;
    finishedRef.current = true;
    celebRef.current = false;
    Snd.cue('good');
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: { yearSteps: s.steps, runs: s.runs, discoveries: DISC.filter((d) => s.seen[d]) },
      learned: [
        'Interest left in the jar starts earning too: compound interest grows faster than simple interest.',
        'The gap between the jars starts tiny and then runs away.',
        '5% for 4 years beats 10% for 2 years, even though both are 20% of simple interest.',
        'At 10%, money roughly doubles in about seven years with compounding but takes ten without.',
        'In Decline mode, the amount lost gets smaller every year; it never quite reaches zero.',
      ],
    });
    render();
    return true;
  };

  const api: Record<string, any> = {
    start,
    nextYear,
    next: nextYear,
    run,
    gotoYear,
    gotoStep: gotoYear,
    setPrincipal: setP,
    setRate: setR,
    setYears: setN,
    setMode,
    reset,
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
    emit({ type: 'state', state: snapRef.current() });
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => {
    emit({ type: 'state', state: snapRef.current() });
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

  // the year table only where the panel has room for it (roomy frames): grow while the fit zoom shows >=15% spare,
  // shrink while the panel overflows at zoom 1 — it never becomes an inner scroller
  useEffect(() => {
    const p = panelRef.current as HTMLElement | null;
    if (!p || screenRef.current !== 'app') return;
    const w = p.firstElementChild as HTMLElement | null;
    const z = w ? parseFloat((w.style as any).zoom) || 1 : 1;
    const over = p.scrollHeight > p.clientHeight + 1;
    if (!F.roomy) {
      if (tblN) setTblN(0);
    } else if (over && z <= 1.001 && tblN > 0) setTblN(tblN - 1);
    else if (!over && z >= 1.15 && tblN < 4) setTblN(tblN + 1);
  });

  const onRootClick = (e: any) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-action');
    if (a === 'primary') openCeleb();
    else if (a === 'reset') reset();
    else if (a === 'next') nextYear();
    else if (a === 'run') run();
    else if (a === 'mode') setMode(b.getAttribute('data-v'));
    else if (a === 'p-') stepP(-1);
    else if (a === 'p+') stepP(1);
    else if (a === 'r-') {
      Snd.cue('tap');
      setR(S.current.r - 1);
    } else if (a === 'r+') {
      Snd.cue('tap');
      setR(S.current.r + 1);
    } else if (a === 'n-') {
      Snd.cue('tap');
      setN(S.current.n - 1);
    } else if (a === 'n+') {
      Snd.cue('tap');
      setN(S.current.n + 1);
    }
  };

  // ---------- render ----------
  const s = S.current;
  const screen = screenRef.current;
  const finished = finishedRef.current;
  const celebOpen = celebRef.current;
  const done = allDone();
  const found = DISC.filter((d) => s.seen[d]).length;
  const bw = Math.max(200, bsize.w);
  const bh = Math.max(150, bsize.h);
  const tight = F.land && !F.short && H < 560;
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', tight && 'tight'].filter(Boolean).join(' ');
  const yrsT = (n: number) => (n === 1 ? t('yr1') : t('yrs', { n }));
  const pI = PSTEPS.indexOf(s.P);
  const { comp, simp } = series(s.P, s.r, s.n, s.mode);

  const table = (() => {
    if (!tblN || screen !== 'app') return null;
    const from = Math.max(1, s.y - tblN + 1);
    const ys: (number | null)[] = [];
    for (let k = 0; k < tblN; k++) ys.push(from + k <= s.y ? from + k : null);
    const block = (key: string, title: string, rows: Row[], up: boolean, amtH: string) => (
      <div className={'tb ' + key} key={key}>
        <div className="tbh">{title}</div>
        <table>
          <thead>
            <tr>
              <th>{t('thYear')}</th>
              <th>{t('thStart')}</th>
              <th>{amtH}</th>
              <th>{t('thEnd')}</th>
            </tr>
          </thead>
          <tbody>
            {ys.map((yy, i) => {
              if (yy === null)
                return (
                  <tr key={i} className="empty">
                    <td>{' '}</td>
                    <td />
                    <td />
                    <td />
                  </tr>
                );
              const r = rows[yy - 1];
              const grew = up && yy > 1 && r.amt > rows[yy - 2].amt;
              return (
                <tr key={i}>
                  <td>{yy}</td>
                  <td>{rs(r.start)}</td>
                  <td>
                    {rs(r.amt)}
                    {grew ? <span className="up">{'↑'}</span> : null}
                  </td>
                  <td>{rs(r.end)}</td>
                </tr>
              );
            })}
          </tbody>
        </table>
      </div>
    );
    return (
      <div className="tbl" data-region="table">
        {s.mode === 'growth'
          ? [block('out', t('tOut'), simp, false, t('thInt')), block('in', t('tIn'), comp, true, t('thInt'))]
          : [block('dec', t('valLeft'), comp, false, t('thDec'))]}
      </div>
    );
  })();

  const stp = (key: string, region: string, val: string, aria: string, minus: boolean, plus: boolean, wide: boolean) => (
    <div className="stp" data-region={region} role="group" aria-label={aria}>
      <button type="button" data-action={key + '-'} aria-label={t('less', { what: aria })} aria-disabled={minus ? 'false' : 'true'}>
        {'−'}
      </button>
      <b className={wide ? 'wide' : ''} ref={(el) => fitEl(el)} aria-live="polite">
        {val}
      </b>
      <button type="button" data-action={key + '+'} aria-label={t('more', { what: aria })} aria-disabled={plus ? 'false' : 'true'}>
        +
      </button>
    </div>
  );

  const panelBody = (
    <div className="pb">
      <p className="prompt" data-region="handover">
        {t('handover')}
      </p>
      <div className="ctl" data-region="controls">
        <div className="seg" role="group" aria-label={t('modeAria')} data-region="mode">
          {(['growth', 'decline'] as const).map((m) => (
            <button key={m} type="button" data-action="mode" data-v={m} aria-pressed={s.mode === m ? 'true' : 'false'} ref={(el) => fitEl(el)}>
              {t(m)}
            </button>
          ))}
        </div>
        {stp('p', 'principal', rs(s.P * 100), t('pAria', { v: rs(s.P * 100) }), pI > 0, pI < PSTEPS.length - 1, true)}
        {stp('r', 'rate', s.r + '%', t('rAria', { v: s.r + '%' }), s.r > 1, s.r < 20, false)}
        {stp('n', 'years', yrsT(s.n), t('nAria', { v: yrsT(s.n) }), s.n > 1, s.n < 30, true)}
      </div>
      <div className="disc" data-region="discoveries">
        <div className="kick">{t('tryKick', { n: found })}</div>
        <ul>
          {['c1', 'c2', 'c3', 'c4'].map((c, i) => {
            const ok = s.seen[DISC[i]];
            return (
              <li key={c} className={ok ? 'ok' : ''} aria-label={t(c) + ': ' + (ok ? t('doneAria') : t('notAria'))}>
                <i aria-hidden="true">{ok ? <Tick /> : null}</i>
                <span>{t(c)}</span>
              </li>
            );
          })}
        </ul>
      </div>
      {table}
    </div>
  );

  return (
    <div
      ref={rootRef}
      className={cls}
      onClick={onRootClick}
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
            <button
              className="ibtn"
              id="sndBtn"
              type="button"
              aria-label={sound ? t('soundOn') : t('soundOff')}
              aria-pressed={String(sound) as any}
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
                <g>
                  <rect x="62" y="58" width="80" height="128" rx="11" fill="rgba(220,234,247,.45)" stroke="#9DB7D3" strokeWidth="3" />
                  <rect x="70" y="46" width="64" height="14" rx="3" fill="#fff" stroke="#9DB7D3" strokeWidth="3" />
                  <rect x="65" y="128" width="74" height="55" rx="8" fill="#8DBBE8" />
                  <rect x="72" y="66" width="7" height="96" rx="3.5" fill="#fff" opacity=".6" />
                </g>
                <g>
                  <rect x="188" y="58" width="80" height="128" rx="11" fill="rgba(220,234,247,.45)" stroke="#9DB7D3" strokeWidth="3" />
                  <rect x="196" y="46" width="64" height="14" rx="3" fill="#fff" stroke="#9DB7D3" strokeWidth="3" />
                  <rect x="191" y="128" width="74" height="55" rx="8" fill="#8DBBE8" />
                  <rect x="191" y="116" width="74" height="12" fill="#F2A93B" stroke="#C9821C" strokeWidth="1" />
                  <rect x="191" y="102" width="74" height="14" fill="#F7C46E" stroke="#C9821C" strokeWidth="1" />
                  <rect x="191" y="85" width="74" height="17" fill="#F2A93B" stroke="#C9821C" strokeWidth="1" />
                  <rect x="198" y="66" width="7" height="96" rx="3.5" fill="#fff" opacity=".6" />
                </g>
                <g fill="#F2A93B" stroke="#C9821C" strokeWidth="1.5">
                  <circle cx="102" cy="30" r="7" />
                  <circle cx="72" cy="22" r="7" />
                  <circle cx="40" cy="40" r="7" />
                </g>
                <path d="M18 168 Q36 152 54 168 L58 196 Q36 204 14 196 Z" fill="#E8B26A" stroke="#C9821C" strokeWidth="2" />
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
            <svg id="board" ref={boardRef} viewBox={`0 0 ${bw} ${bh}`} preserveAspectRatio="xMidYMid meet" role="img" aria-label={t('boardAria')}>
              <g id="scene">{screen === 'app' ? drawBoard(s, bw, bh, t, s.fly) : null}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={screen !== 'app'}>
          <button
            className={'btn primary' + (done && !finished && !celebOpen ? ' nudge' : '')}
            data-action="primary"
            id="primaryBtn"
            type="button"
            aria-disabled={done && !finished ? 'false' : 'true'}
          >
            <span className="tx">{finished ? t('finished') : t('fin')}</span>
          </button>
          <button className="btn" data-action="reset" id="resetBtn" type="button" aria-label={t('reset')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6">
              <path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" />
              <path d="M2.5 2.5v3h3" />
            </svg>
            <span className="tx">{t('reset')}</span>
          </button>
          <button className="btn yr" data-action="next" id="nextYearBtn" data-region="next_year" type="button" aria-label={t('nextYear')} aria-disabled={!s.running && s.y < s.n ? 'false' : 'true'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round">
              <path d="M8 3v10M3 8h10" />
            </svg>
            <span className="tx">{t('nextYear')}</span>
          </button>
          <button className="btn yr" data-action="run" id="runBtn" data-region="run" type="button" aria-label={t('run')} aria-disabled={s.running ? 'true' : 'false'}>
            <svg viewBox="0 0 16 16" fill="currentColor" stroke="none">
              <path d="M4.5 2.8v10.4L13 8z" />
            </svg>
            <span className="tx">{t('run')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!celebOpen} role="dialog" aria-modal="true" aria-labelledby="cTitle">
        <div className="ccard">
          <div className="cf" aria-hidden="true">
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
          <ul className="recap">
            {celebOpen
              ? DISC.map((d) => (
                  <li key={d}>
                    <b>
                      <Tick />
                    </b>
                    <span>{t(d)}</span>
                  </li>
                ))
              : null}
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

const TOOL_CSS = `
:where(.tp){--part:#F2A93B;--part-soft:#FCE9C8;--part-ink:#A0620A;--fill:#8DBBE8;--fill-ink:#2F6DB5}
:where(.tp) .hr{display:flex;align-items:center;gap:10px}
:where(.tp) .pb{display:flex;flex-direction:column;gap:12px;min-width:0}
:where(.tp) .ctl{display:flex;flex-wrap:wrap;gap:8px;align-items:center}
:where(.tp) .seg{overflow:visible}
:where(.tp) .seg button:first-child{border-radius:12px 0 0 12px}
:where(.tp) .seg button:last-child{border-radius:0 12px 12px 0}
:where(.tp) .stp b{white-space:nowrap;padding:0 2px;overflow:hidden}
:where(.tp) .stp b.wide{min-width:5.4em}
:where(.tp) .stp button[aria-disabled="true"],:where(.tp) .btn[aria-disabled="true"]{opacity:.4;cursor:default}
:where(.tp) .disc{display:flex;flex-direction:column;gap:5px}
:where(.tp) .disc ul{list-style:none;margin:0;padding:0;display:grid;grid-template-columns:1fr 1fr;gap:5px 12px}
:where(.tp) .disc li{display:flex;align-items:flex-start;gap:6px;font-size:13px;line-height:1.3;color:var(--ink)}
:where(.tp) .disc li i{flex:0 0 auto;width:18px;height:18px;box-sizing:border-box;border-radius:50%;border:2px solid var(--dot);display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;color:#fff}
:where(.tp) .disc li.ok i{background:var(--good);border-color:var(--good)}
:where(.tp) .disc li.ok span{color:var(--good);font-weight:600}
:where(.tp) .tbl{display:flex;flex-direction:column;gap:6px}
:where(.tp) .tbh{font-size:12.5px;font-weight:700}
:where(.tp) .tb.out .tbh,:where(.tp) .tb.dec .tbh{color:var(--fill-ink)}
:where(.tp) .tb.in .tbh{color:var(--part-ink)}
:where(.tp) .tbl table{width:100%;border-collapse:collapse;font-size:12.5px;font-variant-numeric:tabular-nums}
:where(.tp) .tbl th{font-weight:600;color:var(--muted);text-align:right;padding:1px 4px;border-bottom:1px solid var(--line);white-space:nowrap}
:where(.tp) .tbl td{text-align:right;padding:1px 4px;white-space:nowrap;line-height:1.35}
:where(.tp) .tbl th:first-child,:where(.tp) .tbl td:first-child{text-align:left}
:where(.tp) .tbl .up{color:var(--part-ink);font-weight:700;margin-left:2px}
:where(.tp.short) .pb{gap:5px}
:where(.tp.short) .disc{gap:3px}
:where(.tp.short) .disc ul{gap:3px 10px}
:where(.tp.short) .disc li{font-size:12.5px;line-height:1.25}
:where(.tp.portrait) .pb{gap:6px}
:where(.tp.portrait) .ctl{gap:6px}
:where(.tp.portrait) .disc{gap:3px}
:where(.tp.portrait) .disc li{font-size:12.5px}
:where(.tp.roomy) .pb{gap:calc(var(--pf)*.55)}
:where(.tp.roomy) .disc li{font-size:calc(var(--pf)*.88)}
:where(.tp.roomy) .disc li i{width:calc(var(--pf)*1.15);height:calc(var(--pf)*1.15)}
:where(.tp.roomy) .tbl table{font-size:max(12.5px,calc(var(--pf)*.72))}
:where(.tp.roomy) .tbh{font-size:max(12.5px,calc(var(--pf)*.74))}
.tp.tight .panel{padding:6px 12px;gap:4px}
.tp.tight .pb{gap:5px}
.tp.tight .prompt{font-size:13px;line-height:1.4}
.tp.tight .disc li{font-size:13px}
.tp .btn.yr .tx{display:inline}
:where(.tp) .ccard .recap li{align-items:flex-start;text-align:left;line-height:1.3}
`;

export default Tool;
