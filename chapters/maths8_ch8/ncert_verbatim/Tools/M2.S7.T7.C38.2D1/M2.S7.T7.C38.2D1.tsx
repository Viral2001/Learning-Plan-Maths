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
// Piece to Whole (Pattern A): a known part gives one piece; pieces build the whole. The AI drives a cloth-covered journey bar.

const TOOL_ID = 'M2.S7.T7.C38.2D1';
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

// ======================= the tool: Piece to Whole (Pattern A, the AI drives) =======================
// Nine beats = the plan's seven teaching steps, with step 2 and step 4 split into ask + answer.
// Every beat's board is a pure function of the beat index (beatScene); the AI verbs edit the scene off-script.
const BEAT_IDS = ['show', 'ask_more', 'guess', 'cut', 'ask_one', 'one_block', 'count', 'lift', 'flag'];
const STEP_OF = [1, 2, 2, 3, 4, 4, 5, 6, 7];
const LAST = BEAT_IDS.length - 1;
const SCRIPT = { part: 92, pct: 40, unit: 'km' };
const GUESS0 = 200;
// educator request: every question the AI asks gets options to tap. One try on a graded beat; the guess beat is ungraded and re-pickable.
const OPTS: Record<number, { ids: string[]; right: string | null }> = {
  1: { ids: ['yes', 'no'], right: 'yes' },
  2: { ids: ['150', '200', '250', '300'], right: null },
  4: { ids: ['23', '46', '92'], right: '46' },
};
type Scene = { part: number; pct: number; unit: string; n: number; ask: boolean; filled: number; cum: number; cloth: boolean; more: boolean; flag: boolean };
const beatScene = (i: number): Scene => {
  const b: Scene = { ...SCRIPT, n: 0, ask: false, filled: 0, cum: 0, cloth: true, more: false, flag: false };
  if (i === 2) b.more = true;
  if (i >= 3) b.n = 5;
  if (i === 4) b.ask = true;
  if (i >= 5) b.filled = 2;
  if (i >= 6) { b.filled = 5; b.cum = 5; }
  if (i >= 7) b.cloth = false;
  if (i >= 8) b.flag = true;
  return b;
};
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const natN = (p: number) => 100 / gcd(Math.round(p), 100);
const nf = (v: number) => (Math.round(v * 100) / 100).toLocaleString('en-IN', { maximumFractionDigits: 2 });
const fmtU = (v: number, u: string) => (u === '₹' ? '₹' + nf(v) : nf(v) + (u ? ' ' + u : ''));
const fmtQ = (u: string) => (u === '₹' ? '₹ ?' : '?' + (u ? ' ' + u : ''));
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

const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Piece to Whole', hi: 'टुकड़े से पूरा', gu: 'ટુકડાથી આખું' },
  startTag: { en: 'See a corner. Find the whole.', hi: 'एक कोना देखो। पूरा पता करो।', gu: 'એક ખૂણો જુઓ. આખું શોધો.' },
  startArt: { en: 'A journey bar, mostly under a cloth', hi: 'यात्रा की पट्टी, ज़्यादातर कपड़े के नीचे', gu: 'મુસાફરીની પટ્ટી, મોટા ભાગની કપડા નીચે' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  fin: { en: 'Finish', hi: 'पूरा करो', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished', hi: 'पूरा हुआ', gu: 'પૂર્ણ થયું' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  kick: { en: 'Step {i} of {n}', hi: 'चरण {i} / {n}', gu: 'પગલું {i} / {n}' },
  n0: { en: 'The hidden trip', hi: 'छिपी यात्रा', gu: 'છુપાયેલી મુસાફરી' },
  n1: { en: 'More or less?', hi: 'ज़्यादा या कम?', gu: 'વધારે કે ઓછી?' },
  n2: { en: 'Your guess', hi: 'तुम्हारा अनुमान', gu: 'તમારો અંદાજ' },
  n3: { en: 'Cut into blocks', hi: 'खंडों में काटो', gu: 'ખંડમાં કાપો' },
  n4: { en: 'One block?', hi: 'एक खंड?', gu: 'એક ખંડ?' },
  n5: { en: 'One block', hi: 'एक खंड', gu: 'એક ખંડ' },
  n6: { en: 'Count the blocks', hi: 'खंड गिनो', gu: 'ખંડ ગણો' },
  n7: { en: 'Lift the cloth', hi: 'कपड़ा हटाओ', gu: 'કપડું હટાવો' },
  n8: { en: 'The guess flag', hi: 'अनुमान का झंडा', gu: 'અંદાજનો ઝંડો' },
  p0: {
    en: 'Here is the whole trip, mostly hidden. We can only see 92 km of it, and we are told that is 40%.',
    hi: 'यह पूरी यात्रा है, ज़्यादातर छिपी हुई। हमें इसका केवल 92 km दिख रहा है, और बताया गया है कि यह 40% है।',
    gu: 'આ આખી મુસાફરી છે, મોટા ભાગની છુપાયેલી. આપણને તેના ફક્ત 92 km દેખાય છે, અને કહેવાયું છે કે તે 40% છે.',
  },
  p1: { en: 'Before I uncover anything, tell me.', hi: 'कुछ भी खोलने से पहले मुझे बताओ।', gu: 'કંઈ પણ ખોલતાં પહેલાં મને કહો.' },
  q1: { en: 'Is the whole trip more than 92 km?', hi: 'क्या पूरी यात्रा 92 km से ज़्यादा है?', gu: 'શું આખી મુસાફરી 92 km થી વધારે છે?' },
  yes: { en: 'Yes', hi: 'हाँ', gu: 'હા' },
  no: { en: 'No', hi: 'नहीं', gu: 'ના' },
  fb1ok: { en: 'Yes! 92 km is only 40%, so the whole is more.', hi: 'हाँ! 92 km केवल 40% है, तो पूरा इससे ज़्यादा है।', gu: 'હા! 92 km ફક્ત 40% છે, તો આખું તેનાથી વધારે છે.' },
  fb1no: {
    en: 'Not quite. The answer is Yes: 92 km is only 40%, so the whole is more.',
    hi: 'पूरी तरह नहीं। सही उत्तर है हाँ: 92 km केवल 40% है, तो पूरा इससे ज़्यादा है।',
    gu: 'બરાબર નથી. સાચો જવાબ હા છે: 92 km ફક્ત 40% છે, તો આખું તેનાથી વધારે છે.',
  },
  fb2: { en: 'Your guess: {g}. Hold it, we check it at the end.', hi: 'तुम्हारा अनुमान: {g}। इसे याद रखो, अंत में जाँचेंगे।', gu: 'તમારો અંદાજ: {g}. તેને યાદ રાખો, અંતે તપાસીશું.' },
  fb4ok: { en: 'Right! 92 ÷ 2 = 46 km.', hi: 'सही! 92 ÷ 2 = 46 km।', gu: 'સાચું! 92 ÷ 2 = 46 km.' },
  fb4no: { en: 'Not quite. The answer is 46 km: 92 ÷ 2 = 46.', hi: 'पूरी तरह नहीं। सही उत्तर 46 km है: 92 ÷ 2 = 46।', gu: 'બરાબર નથી. સાચો જવાબ 46 km છે: 92 ÷ 2 = 46.' },
  p2: { en: 'More. Good.', hi: 'ज़्यादा। अच्छा।', gu: 'વધારે. સરસ.' },
  q2: { en: 'So how long is the whole trip? Pick your guess.', hi: 'तो पूरी यात्रा कितनी लंबी है? अपना अनुमान चुनो।', gu: 'તો આખી મુસાફરી કેટલી લાંબી છે? તમારો અંદાજ પસંદ કરો.' },
  p3: {
    en: '40% is two-fifths, so five blocks. And look, the visible part is exactly two of them.',
    hi: '40% यानी दो-बटा-पाँच, तो पाँच खंड। और देखो, दिखने वाला भाग ठीक उनमें से दो है।',
    gu: '40% એટલે બે-પંચમાંશ, તો પાંચ ખંડ. અને જુઓ, દેખાતો ભાગ બરાબર તેમાંથી બે છે.',
  },
  p4: { en: '92 km shared between two blocks.', hi: '92 km को दो खंडों में बाँटो।', gu: '92 km ને બે ખંડમાં વહેંચો.' },
  q4: { en: 'How much is one block?', hi: 'एक खंड कितना है?', gu: 'એક ખંડ કેટલો છે?' },
  p5: { en: '46 km. One block is 46 km.', hi: '46 km। एक खंड 46 km है।', gu: '46 km. એક ખંડ 46 km છે.' },
  p6: {
    en: '46… 92… 138… 184… 230. The cloth comes off.',
    hi: '46… 92… 138… 184… 230। अब कपड़ा हटता है।',
    gu: '46… 92… 138… 184… 230. હવે કપડું હટે છે.',
  },
  p7: { en: '230 km in total. 138 km still to ride.', hi: 'कुल 230 km। 138 km अभी चलना बाकी है।', gu: 'કુલ 230 km. 138 km હજી કાપવાના બાકી છે.' },
  p8: {
    en: 'And here is where your guess landed. Look how close you were. Guessing is not cheating, it is how you build a feel for numbers.',
    hi: 'और यह रहा जहाँ तुम्हारा अनुमान पहुँचा। देखो तुम कितने पास थे। अनुमान लगाना नकल नहीं है, इसी से संख्याओं की समझ बनती है।',
    gu: 'અને આ રહ્યું જ્યાં તમારો અંદાજ પહોંચ્યો. જુઓ તમે કેટલા નજીક હતા. અંદાજ લગાવવો એ ચોરી નથી, એનાથી જ સંખ્યાઓની સમજ બને છે.',
  },
  offH: { en: 'The AI’s own numbers', hi: 'AI की अपनी संख्याएँ', gu: 'AI ની પોતાની સંખ્યાઓ' },
  offP: { en: '{v} is {p}% of the whole.', hi: '{v} पूरे का {p}% है।', gu: '{v} આખાના {p}% છે.' },
  tag: { en: 'this is {p}%', hi: 'यह {p}% है', gu: 'આ {p}% છે' },
  more: { en: 'more than {v}', hi: '{v} से ज़्यादा', gu: '{v} થી વધારે' },
  gapShort: { en: 'Your guess: {g}. Just {d} short.', hi: 'तुम्हारा अनुमान: {g}। बस {d} कम।', gu: 'તમારો અંદાજ: {g}. ફક્ત {d} ઓછો.' },
  gapOver: { en: 'Your guess: {g}. {d} over.', hi: 'तुम्हारा अनुमान: {g}। {d} ज़्यादा।', gu: 'તમારો અંદાજ: {g}. {d} વધારે.' },
  gapSpot: { en: 'Your guess: {g}. Spot on!', hi: 'तुम्हारा अनुमान: {g}। बिल्कुल सही!', gu: 'તમારો અંદાજ: {g}. બરાબર!' },
  boardAria: { en: 'Journey bar: {v} showing, that is {p}%. {rest}', hi: 'यात्रा की पट्टी: {v} दिख रहा है, यह {p}% है। {rest}', gu: 'મુસાફરીની પટ્ટી: {v} દેખાય છે, તે {p}% છે. {rest}' },
  hidden: { en: 'The rest is under a cloth.', hi: 'बाकी कपड़े के नीचे है।', gu: 'બાકીનું કપડા નીચે છે.' },
  shown: { en: 'The whole is {w}.', hi: 'पूरा {w} है।', gu: 'આખું {w} છે.' },
  c_title: { en: 'Whole found!', hi: 'पूरा मिल गया!', gu: 'આખું મળી ગયું!' },
  c_sub: { en: 'A known part gave one piece.', hi: 'जाने हुए भाग से एक टुकड़ा मिला।', gu: 'જાણીતા ભાગથી એક ટુકડો મળ્યો.' },
  c_msg: { en: 'Pieces built the whole. Never just add {p}% to {v}.', hi: 'टुकड़ों से पूरा बना। {v} में {p}% मत जोड़ो।', gu: 'ટુકડાઓથી આખું બન્યું. {v} માં {p}% ઉમેરશો નહીં.' },
  c_tag: { en: 'Part → one piece → the whole', hi: 'भाग → एक टुकड़ा → पूरा', gu: 'ભાગ → એક ટુકડો → આખું' },
  r1: { en: '{p}% = {v}', hi: '{p}% = {v}', gu: '{p}% = {v}' },
  r2: { en: '1 block ({b}%) = {o}', hi: '1 खंड ({b}%) = {o}', gu: '1 ખંડ ({b}%) = {o}' },
  r3: { en: 'whole = {n} × {o} = {w}', hi: 'पूरा = {n} × {o} = {w}', gu: 'આખું = {n} × {o} = {w}' },
  r4: { en: 'still to go = {r}', hi: 'बाकी = {r}', gu: 'બાકી = {r}' },
};

const TOOL_CSS = `
/* a short landscape modal (431-519px, e.g. the CV at 1366x440-520): options in two columns so the answered panel (options + feedback) fits */
:where(.tp.lowh) .panel .opts{grid-template-columns:1fr 1fr}
:where(.tp){--part:#F2A93B;--part-soft:#FDEBCB;--part-ink:#7A4A00;--fillb:#3E7CC0}
:where(.tp.short.land) main{grid-template-columns:minmax(0,1fr) minmax(260px,34%)}
:where(.tp) .steps li:not(.cur) span{display:none}
:where(.tp) .steps li:not(.cur){padding:2px}
:where(.tp.portrait) .ttl{display:none}
:where(.tp.portrait) .steps{gap:2px}
:where(.tp) .panel .pin{flex-shrink:0}
:where(.tp) .panel .pin>*{flex-shrink:0}
:where(.tp) .panel h2{white-space:nowrap}
:where(.tp) .ccard .recap{grid-template-columns:1fr 1fr}
:where(.tp) .ccard .recap.one{grid-template-columns:1fr}
:where(.tp) .opt.pick{border-color:var(--primary);background:rgba(74,77,201,.08);color:var(--primary-ink)}
:where(.tp) .panel .opts,:where(.tp) .panel .fb{margin-top:8px}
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
  const S = useRef<any>({ screen: 'start', beat: 0, sc: beatScene(0), guess: GUESS0, pick: null, answers: {}, off: false, settled: true, prog: null, celeb: false, finished: false });
  const tm = useRef<any>(null);
  const focusTm = useRef<any>(null);
  const celebBtnRef = useRef<HTMLButtonElement | null>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(() => () => { clearTimeout(tm.current); clearTimeout(focusTm.current); }, []);

  // ---------- derived numbers ----------
  const derive = (sc: Scene) => {
    const whole = (sc.part * 100) / sc.pct;
    const N = sc.n;
    const vis = N ? Math.round((N * sc.pct) / 100) : 0;
    const one = vis ? sc.part / vis : 0;
    return { whole, rest: whole - sc.part, N, vis, one };
  };
  const canNext = () => {
    const s = S.current;
    return s.screen === 'app' && !s.celeb && !s.finished && s.settled;
  };
  const snapshot = () => {
    const s = S.current, sc: Scene = s.sc;
    const d = derive(sc);
    const wholeKnown = !sc.cloth || (d.N > 0 && sc.cum >= d.N);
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
      part: sc.part,
      percent: sc.pct,
      unit: sc.unit,
      blocks: d.N || null,
      visibleBlocks: d.N ? d.vis : null,
      oneBlock: d.N && sc.filled > 0 && !sc.ask ? +d.one.toFixed(4) : null,
      filledBlocks: sc.filled,
      counted: sc.cum,
      clothOn: sc.cloth,
      whole: wholeKnown ? +d.whole.toFixed(4) : null,
      remaining: sc.cloth ? null : +d.rest.toFixed(4),
      guess: s.guess,
      guessFlag: sc.flag,
      guessGap: sc.flag && !sc.cloth ? +(d.whole - s.guess).toFixed(4) : null,
      options: !s.off && OPTS[s.beat] ? OPTS[s.beat].ids : null,
      picked: s.pick,
      pickedCorrect: s.pick != null && OPTS[s.beat] && OPTS[s.beat].right != null ? s.pick === OPTS[s.beat].right : null,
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
    S.current.prog = null;
    render();
  };
  const enterBeat = (i: number) => {
    const s = S.current;
    clearTimeout(tm.current);
    s.beat = i;
    s.sc = beatScene(i);
    s.off = false;
    s.settled = false;
    s.prog = null;
    s.pick = null;
    const rm = reduceMotion();
    if (i === 6 && !rm) {
      const N = s.sc.n;
      s.prog = 0;
      const tick = () => {
        s.prog += 1;
        Snd.cue('count', s.prog);
        if (s.prog < N) { tm.current = setTimeout(tick, 480); bump(); }
        else tm.current = setTimeout(settle, 350);
        if (s.prog >= N) bump();
      };
      tm.current = setTimeout(tick, 250);
    } else {
      if (i === 7) Snd.cue('whoosh');
      if (i === 3) Snd.cue('draw');
      if (i === 5) Snd.cue('place');
      if (i === 8) Snd.cue('snap');
      const dur = rm ? 40 : i === 7 ? 800 : i === 8 ? 650 : i === 3 ? 450 : 350;
      tm.current = setTimeout(settle, dur);
    }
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
      interactions: { beat: BEAT_IDS[s.beat], guess: s.guess, whole: +d.whole.toFixed(4), offScript: s.off, answers: s.answers },
      learned: [
        'A known part gives one piece: 40% = 2 blocks of 5, so one block = 92 ÷ 2 = 46 km.',
        'Pieces build the whole: 5 × 46 = 230 km, so 230 − 92 = 138 km is still to ride.',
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
    s.guess = GUESS0;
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
    s.prog = null;
    ev('board_changed', { verb, ...detail });
    render();
    return snapshot();
  };
  const setPart = (v: any, u?: any) => {
    const x = numArg(v, 0.01, 1e7);
    if (x == null) return false;
    return edit('setPart', (sc) => ({ ...sc, part: x, unit: typeof u === 'string' && u.trim() ? u.trim().slice(0, 8) : sc.unit }), { value: x });
  };
  const setPercent = (p: any) => {
    const x = numArg(p, 1, 99);
    if (x == null) return false;
    const r = Math.round(x);
    return edit('setPercent', (sc) => ({ ...sc, pct: r, n: 0, ask: false, filled: 0, cum: 0, cloth: true, more: false, flag: false }), { percent: r, blocks: natN(r) });
  };
  const cut = (nb?: any) => {
    const sc0: Scene = S.current.sc;
    const n = nb == null ? natN(sc0.pct) : numArg(nb, 1, 20);
    if (n == null || n !== Math.round(n) || n > 20) return { error: 'cannot cut ' + sc0.pct + '% into clean blocks (at most 20)' };
    if (Math.abs((n * sc0.pct) / 100 - Math.round((n * sc0.pct) / 100)) > 1e-9 || Math.round((n * sc0.pct) / 100) < 1)
      return { error: 'with ' + n + ' blocks the visible ' + sc0.pct + '% is not a whole number of blocks' };
    Snd.cue('draw');
    return edit('cut', (sc) => ({ ...sc, n, ask: false, filled: 0, cum: 0 }), { blocks: n });
  };
  const fillBlock = () => {
    const sc0: Scene = S.current.sc;
    if (!sc0.n || sc0.filled >= sc0.n) return false;
    Snd.cue('count', sc0.filled);
    return edit('fillBlock', (sc) => ({ ...sc, ask: false, filled: sc.filled + 1, cum: sc.filled + 1 }), { filled: sc0.filled + 1 });
  };
  const liftCloth = () => {
    Snd.cue('whoosh');
    return edit('liftCloth', (sc) => ({ ...sc, cloth: false, more: false }));
  };
  const setGuess = (g: any) => {
    const x = numArg(g, 0.01, 1e7);
    if (x == null) return false;
    S.current.guess = Math.round(x * 100) / 100;
    ev('guess_set', { guess: S.current.guess });
    render();
    return true;
  };
  // the student taps an option (or the agent relays a spoken answer): one try on a graded beat, then the right one is shown
  const choose = (id: any) => {
    const s = S.current;
    const o = s.screen === 'app' && !s.off && !s.celeb && !s.finished ? OPTS[s.beat] : null;
    const k = String(id == null ? '' : id).trim().toLowerCase().replace(/\s*km$/, '');
    if (!o || !o.ids.includes(k) || (o.right != null && s.pick != null)) return false;
    s.pick = k;
    if (o.right == null) {
      s.guess = +k;
      Snd.cue('place');
      ev('guess_set', { guess: s.guess, via: 'choose' });
    } else {
      const ok = k === o.right;
      s.answers = { ...s.answers, [BEAT_IDS[s.beat]]: { picked: k, correct: ok } };
      Snd.cue(ok ? 'good' : 'bad');
      ev('answer_checked', { stage: s.beat, beatId: BEAT_IDS[s.beat], picked: k, correct: ok });
    }
    render();
    return snapshot();
  };
  const dropGuess = (g?: any) => {
    if (g != null && !setGuess(g)) return false;
    Snd.cue('snap');
    return edit('dropGuess', (sc) => ({ ...sc, flag: true }), { guess: S.current.guess });
  };

  const api: Record<string, any> = {
    start,
    next,
    gotoStep,
    reset,
    finish,
    celebrate: openCeleb,
    setPart,
    setPercent,
    cut,
    fillBlock,
    liftCloth,
    dropGuess,
    setGuess,
    choose,
    setLang: (l: any) => { setLangState(normLang(l)); return true; },
    setParam: (name: string, value: any) => {
      if (name === 'lang') { setLangState(normLang(value)); return true; }
      if (name === 'muted') { setSound(!value); return true; }
      if (name === 'guess') return setGuess(value);
      if (name === 'part') return setPart(value);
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
  const dv = derive(sc);
  const screen = s.screen;
  const beat = s.beat;
  const uf = (v: number) => fmtU(v, sc.unit);
  const okNext = canNext();
  const opt = !s.off && screen === 'app' ? OPTS[beat] : null;
  const nudge = okNext && (!opt || s.pick != null);

  // panel
  const calcLines: string[] = [];
  if (dv.vis && sc.filled > 0 && !sc.ask) calcLines.push(`${nf(sc.part)} ÷ ${dv.vis} = ${uf(dv.one)}`);
  if (dv.N && sc.cum >= dv.N) calcLines.push(`${dv.N} × ${nf(dv.one)} = ${uf(dv.whole)}`);
  if (!sc.cloth) calcLines.push(`${nf(dv.whole)} − ${nf(sc.part)} = ${uf(dv.rest)}`);
  let gapCalc = '', gapText = '';
  if (sc.flag && !sc.cloth) {
    const g = s.guess, dd = Math.abs(dv.whole - g);
    if (dd < 0.005) { gapCalc = `${nf(g)} = ${nf(dv.whole)}`; gapText = t('gapSpot', { g: uf(g) }); }
    else if (g < dv.whole) { gapCalc = `${nf(dv.whole)} − ${nf(g)} = ${uf(dd)}`; gapText = t('gapShort', { g: uf(g), d: uf(dd) }); }
    else { gapCalc = `${nf(g)} − ${nf(dv.whole)} = ${uf(dd)}`; gapText = t('gapOver', { g: uf(g), d: uf(dd) }); }
  }
  let shown: string[] = [];
  if (s.off) shown = gapCalc ? [...calcLines, gapCalc] : calcLines;
  else if (beat === 5) shown = calcLines.slice(0, 1);
  else if (beat === 6) shown = s.settled ? calcLines.slice(1, 2) : [];
  else if (beat === 7) shown = calcLines.slice(2, 3);
  else if (beat === 8) shown = gapCalc ? [gapCalc] : [];
  const qKey = !s.off && (beat === 1 || beat === 2 || beat === 4) ? 'q' + beat : '';
  const panelBody = (
    <div className="pin">
      <div className="kick">{t('kick', { i: beat + 1, n: BEAT_IDS.length })}</div>
      <h2>{s.off ? t('offH') : t('n' + beat)}</h2>
      <p className="prompt">{s.off ? t('offP', { v: uf(sc.part), p: nf(sc.pct) }) : t('p' + beat)}</p>
      {qKey ? <p className="q">{t(qKey)}</p> : null}
      {opt ? (
        <div className="opts" role="group" aria-label={t(qKey)} data-region="answer_options">
          {opt.ids.map((id) => {
            const graded = opt.right != null, done = graded && s.pick != null;
            const c = !graded ? (s.pick === id ? ' pick' : '') : !done ? '' : id === opt.right ? ' right' : id === s.pick ? ' wrong' : '';
            return (
              <button key={id} type="button" className={'opt' + c} data-action="choose" data-id={id} disabled={done}
                aria-pressed={s.pick === id ? 'true' : 'false'} onClick={() => choose(id)}>
                {id === 'yes' || id === 'no' ? t(id) : uf(+id)}
              </button>
            );
          })}
        </div>
      ) : null}
      {opt && s.pick != null ? (
        <p className={'fb' + (opt.right == null ? '' : s.pick === opt.right ? ' good' : ' warn')} role="status">
          {opt.right == null ? t('fb2', { g: uf(s.guess) }) : t('fb' + beat + (s.pick === opt.right ? 'ok' : 'no'))}
        </p>
      ) : null}
      {shown.length ? (
        <div className="result" data-region="working">
          {shown.map((l, i) => (
            <div className="calc" key={i}>{l}</div>
          ))}
          {gapText && (beat === 8 || s.off) ? <p className="final">{gapText}</p> : null}
        </div>
      ) : null}
    </div>
  );
  const sig = [screen, lang, beat, s.off ? JSON.stringify(sc) : '', s.guess, s.pick, shown.length, Math.round(W), Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  // board
  const drawBoard = () => {
    const sw = SW, sh = SH;
    const fs = clamp(Math.min(sw / 30, sh / 12.5), 13, 30);
    const padX = Math.max(14, fs * 0.9);
    const x0 = padX, x1 = sw - padX, L = Math.max(60, x1 - x0);
    const flagH = fs * 2.3, labH = fs * 1.7, barH = clamp(fs * 2, 26, 60), tagH = fs * 1.9, gp = fs * 0.5, boxH = fs * 1.9, cumH = fs * 1.6;
    const T = flagH + labH + barH + tagH + gp + boxH + cumH;
    const y0 = Math.max(4, (sh - T) / 2);
    const yF = y0, yL = y0 + flagH, barTop = yL + labH, barBot = barTop + barH, boxTop = barBot + tagH + gp, yC = boxTop + boxH;
    const { whole, rest, N, vis, one } = dv;
    const g = s.guess;
    const span = sc.flag && !sc.cloth && g > whole ? Math.min(g, 2 * whole) : whole;
    const k = L / span;
    const wEnd = x0 + whole * k, vEnd = x0 + sc.part * k, bl = N ? (whole * k) / N : 0;
    const pinned = g > span;
    const poleX = x0 + Math.min(g, span) * k;
    const pr = s.prog;
    const cumD = pr == null ? sc.cum : Math.min(sc.cum, pr);
    const filD = pr == null ? sc.filled : Math.max(Math.min(sc.filled, vis), Math.min(sc.filled, pr));
    const fsL = fs, fsS = Math.max(12, fs * 0.8);
    const labBase = yL + labH * 0.72;
    const tagBase = barBot + tagH * 0.74;
    // the flag (pennant on a pole)
    const gTxt = nf(g) + (pinned ? ' →' : '');
    const fsP = Math.max(12, fs * 0.85);
    const pw = tw(gTxt, fsP, 700) + fs * 1.2, ph = fs * 1.5;
    const flip = poleX + pw > sw - 2;
    const pdir = flip ? -1 : 1;
    // labels in the label row
    const visTxt = uf(sc.part), visW = tw(visTxt, fsL, 700);
    const endTxt = sc.cloth ? fmtQ(sc.unit) : uf(whole), endW = tw(endTxt, fsL, 700);
    let visCx = clamp((x0 + vEnd) / 2, x0 + visW / 2, sw - 4 - visW / 2);
    const nearPole = (a: number, b: number) => sc.flag && poleX > a - 8 && poleX < b + 8;
    if (nearPole(visCx - visW / 2, visCx + visW / 2)) {
      visCx = poleX - x0 > visW + 12 ? poleX - 10 - visW / 2 : poleX + 10 + visW / 2;
    }
    let endBelow = nearPole(wEnd - endW, wEnd) || visCx + visW / 2 > wEnd - endW - 10;
    // tag row
    const tagTxt = t('tag', { p: nf(sc.pct) }), tagW = tw(tagTxt, fsS, 600);
    const tagCx = clamp((x0 + vEnd) / 2, x0 + tagW / 2, sw - 4 - tagW / 2);
    if (endBelow && tagCx + tagW / 2 > wEnd - endW - 10) endBelow = false;
    const moreTxt = t('more', { v: uf(sc.part) }), moreW = tw(moreTxt, fsS, 600) + fs;
    const moreCx = clamp((vEnd + wEnd) / 2, moreW / 2 + 2, sw - 2 - moreW / 2);
    // remaining stretch label (inside the bar)
    // a guess pole landing on the label moves it to the middle of the hidden block farthest from the pole (clear of the seams)
    const restTxt = uf(rest);
    let restA = vEnd, restB = wEnd;
    if (sc.flag && !pinned && poleX > vEnd && poleX < wEnd && Math.abs(poleX - (vEnd + wEnd) / 2) < tw(restTxt, fs * 0.9, 700) / 2 + fs) {
      if (N > vis) {
        let far = vis;
        for (let i = vis + 1; i < N; i++) if (Math.abs(x0 + (i + 0.5) * bl - poleX) > Math.abs(x0 + (far + 0.5) * bl - poleX)) far = i;
        restA = x0 + far * bl; restB = restA + bl;
      } else if (poleX - vEnd > wEnd - poleX) restB = poleX;
      else restA = poleX;
    }
    const restPx = fitPx(restTxt, restB - restA - 12, fs * 0.9, 700);
    // gap mark between the guess and the whole
    const gapW = Math.abs(wEnd - poleX);
    const gapTxt = uf(Math.abs(whole - g)), gapPx = Math.max(12, fs * 0.8), gapTW = tw(gapTxt, gapPx, 700);
    const gapCx = (wEnd + poleX) / 2;
    const gapTextOk =
      sc.flag && !sc.cloth && !pinned && gapW > gapTW + 10 &&
      !(gapCx + gapTW / 2 > visCx - visW / 2 - 6 && gapCx - gapTW / 2 < visCx + visW / 2 + 6) &&
      (endBelow || gapCx + gapTW / 2 < wEnd - endW - 6);
    // cloth
    const clothUp = fs * 0.3, drape = fs * 0.45;
    const cx0 = vEnd - 3, cx1 = wEnd + 4, cy0 = barTop - clothUp, cy1 = barBot + drape;
    const clothPath = (() => {
      const sp = Math.max(1, cx1 - cx0), nWave = Math.max(2, Math.round(sp / 26)), st = sp / nWave;
      let d = `M${cx0 + 2},${cy0 + 1}`;
      for (let i = 1; i <= nWave; i++) d += ` Q${cx0 + st * (i - 0.5)},${cy0 - 1.2 * (i % 2 ? 1 : -1)} ${cx0 + st * i},${cy0 + (i === nWave ? 1 : 0)}`;
      d += ` Q${cx1 + 2},${(cy0 + cy1) / 2} ${cx1},${cy1 - drape * 0.3}`;
      for (let i = nWave; i >= 1; i--) d += ` Q${cx0 + st * (i - 0.5)},${cy1 + drape * 0.35} ${cx0 + st * (i - 1)},${cy1 - drape * (i % 2 ? 0.4 : 0.15)}`;
      d += ` Q${cx0 - 2},${(cy0 + cy1) / 2} ${cx0 + 2},${cy0 + 1} Z`;
      return d;
    })();
    const liftBy = -(barBot + drape + 40);
    const seams: number[] = [];
    for (let i = 1; i < N; i++) seams.push(x0 + i * bl);
    const gpx = Math.min(4, bl * 0.08);
    const ease = { duration: reduceMotion() ? 0 : 0.5, ease: 'easeOut' };

    return (
      <g>
        <defs>
          <pattern id="ptw-weave" patternUnits="userSpaceOnUse" width={5} height={5}>
            <path d="M0,5 L5,0 M-1,1 L1,-1 M4,6 L6,4" stroke="#C3CBD5" strokeWidth={0.8} opacity={0.8} />
          </pattern>
          <linearGradient id="ptw-folds" x1="0" x2="1" y1="0" y2="0">
            {[0, 0.18, 0.3, 0.46, 0.6, 0.78, 0.9, 1].map((o, i) => (
              <stop key={o} offset={o} stopColor="#1E2040" stopOpacity={i % 2 ? 0.07 : 0} />
            ))}
          </linearGradient>
          <linearGradient id="ptw-shade" x1="0" x2="0" y1="0" y2="1">
            <stop offset={0} stopColor="#FFFFFF" stopOpacity={0.5} />
            <stop offset={1} stopColor="#1E2040" stopOpacity={0.08} />
          </linearGradient>
        </defs>

        {/* the journey bar */}
        <g data-region="journey_bar">
          <rect x={x0} y={barTop} width={Math.max(1, wEnd - x0)} height={barH} rx={6} fill="#FFFFFF" stroke="var(--grid)" strokeWidth={2} />
          {!sc.cloth ? (
            <motion.rect data-region="remaining_stretch" x={vEnd} y={barTop} width={Math.max(1, wEnd - vEnd)} height={barH} fill="var(--part)"
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion() ? 0 : 0.4, delay: reduceMotion() ? 0 : 0.35 }} />
          ) : null}
          {sc.flag && !sc.cloth && g > whole ? (
            <line x1={wEnd} y1={barTop + barH / 2} x2={poleX} y2={barTop + barH / 2} stroke="var(--muted)" strokeWidth={2} strokeDasharray="6 5" />
          ) : null}
        </g>
        <g data-region="visible_part">
          <rect x={x0} y={barTop} width={Math.max(1, vEnd - x0)} height={barH} rx={6} fill="var(--fillb)" />
          <rect x={Math.max(x0, vEnd - 8)} y={barTop} width={Math.min(8, vEnd - x0)} height={barH} fill="var(--fillb)" />
          <text x={visCx} y={labBase} fontSize={fsL} fontWeight={700} fill="var(--ink)" textAnchor="middle">{visTxt}</text>
        </g>
        {seams.map((x, i) => {
          const open = !sc.cloth || x <= vEnd + 0.5;
          return open ? (
            <motion.line key={'s' + N + '-' + i} x1={x} y1={barTop + 2} x2={x} y2={barBot - 2} stroke="#FFFFFF" strokeWidth={2.5}
              initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion() ? 0 : 0.3 }} />
          ) : null;
        })}
        {!sc.cloth && restPx >= 12 ? (
          <text x={(restA + restB) / 2} y={barTop + barH / 2} dominantBaseline="central" fontSize={restPx} fontWeight={700} fill="var(--ink)" textAnchor="middle">{restTxt}</text>
        ) : null}

        {/* the cloth: lifts up and away over 500 ms */}
        <motion.g data-region="cloth" initial={false} animate={{ y: sc.cloth ? 0 : liftBy, opacity: sc.cloth ? 1 : 0 }} transition={ease}
          style={{ pointerEvents: 'none' }}>
          <path d={clothPath} fill="#DDE2EA" stroke="#AEB8C2" strokeWidth={1.3} strokeLinejoin="round" />
          <path d={clothPath} fill="url(#ptw-weave)" />
          <path d={clothPath} fill="url(#ptw-folds)" />
          <path d={clothPath} fill="url(#ptw-shade)" />
          {seams.filter((x) => x > vEnd + 0.5).map((x, i) => (
            <line key={'c' + i} x1={x} y1={cy0 + 3} x2={x} y2={cy1 - 3} stroke="#8F9BA8" strokeWidth={1.6} strokeDasharray="4 3" />
          ))}
        </motion.g>

        {/* the whole: unknown until the cloth comes off */}
        <g data-region="whole_total">
          <text x={wEnd} y={endBelow ? tagBase : labBase} fontSize={fsL} fontWeight={700} fill={sc.cloth ? 'var(--muted)' : 'var(--ink)'} textAnchor="end">{endTxt}</text>
        </g>
        <g data-region="percent_tag">
          <text x={tagCx} y={tagBase} fontSize={fsS} fontWeight={600} fill="var(--primary-ink)" textAnchor="middle">{tagTxt}</text>
        </g>
        {sc.more ? (
          <motion.g data-region="more_chip" initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ duration: reduceMotion() ? 0 : 0.3 }}>
            <rect x={moreCx - moreW / 2} y={tagBase - fsS * 1.05} width={moreW} height={fsS * 1.5} rx={fsS * 0.75} fill="#FFFFFF" stroke="var(--primary)" strokeWidth={1.5} />
            <text x={moreCx} y={tagBase - fsS * 0.3} dominantBaseline="central" fontSize={fsS} fontWeight={600} fill="var(--primary-ink)" textAnchor="middle">{moreTxt}</text>
          </motion.g>
        ) : null}

        {/* the piece-boxes */}
        {N ? (
          <g data-region="piece_boxes">
            {Array.from({ length: N }, (_, i) => {
              const bx = x0 + i * bl + gpx, bw = Math.max(4, bl - 2 * gpx);
              const filled = i < filD, inVis = i < vis;
              const txt = filled ? nf(one) : inVis && sc.ask ? '?' : '';
              const px = txt ? Math.max(12, fitPx(txt, bw - 6, fs * 0.9, 700)) : 12;
              return (
                <g key={'b' + N + '-' + i}>
                  <rect x={bx} y={boxTop} width={bw} height={boxH} rx={6}
                    fill={filled ? 'var(--part)' : inVis ? 'var(--sea)' : '#FFFFFF'}
                    stroke={filled ? '#C9831A' : inVis ? 'var(--fillb)' : 'var(--grid)'} strokeWidth={2}
                    strokeDasharray={filled || inVis ? undefined : '5 4'} />
                  {txt ? (
                    <text x={bx + bw / 2} y={boxTop + boxH / 2} dominantBaseline="central" fontSize={px} fontWeight={700}
                      fill={filled ? 'var(--ink)' : 'var(--primary-ink)'} textAnchor="middle">{txt}</text>
                  ) : null}
                </g>
              );
            })}
          </g>
        ) : null}
        {N && cumD > 0 ? (
          <g data-region="count_row">
            {Array.from({ length: cumD }, (_, i) => {
              const v = nf((i + 1) * one);
              const px = Math.max(12, fitPx(v, bl - 6, fs * 0.85, 700));
              return (
                <text key={'n' + i} x={x0 + (i + 0.5) * bl} y={yC + cumH * 0.72} fontSize={px} fontWeight={700}
                  fill={i === cumD - 1 ? 'var(--primary-ink)' : 'var(--muted)'} textAnchor="middle">{v}</text>
              );
            })}
          </g>
        ) : null}

        {/* the student's guess, dropped as a pennant */}
        {sc.flag ? (
          <motion.g key="flag" data-region="guess_flag" initial={{ opacity: 0, y: -fs }} animate={{ opacity: 1, y: 0 }} transition={{ duration: reduceMotion() ? 0 : 0.45, ease: 'easeOut' }}>
            {gapTextOk || (!sc.cloth && !pinned && gapW > 6) ? (
              <g>
                <line x1={poleX} y1={barTop - fs * 0.22} x2={wEnd} y2={barTop - fs * 0.22} stroke="var(--part-ink)" strokeWidth={2} strokeDasharray="5 4" />
                <line x1={wEnd} y1={barTop - fs * 0.5} x2={wEnd} y2={barTop + 2} stroke="var(--part-ink)" strokeWidth={2} />
              </g>
            ) : null}
            {gapTextOk ? (
              <text x={gapCx} y={labBase} fontSize={gapPx} fontWeight={700} fill="var(--part-ink)" textAnchor="middle">{gapTxt}</text>
            ) : null}
            <line x1={poleX} y1={yF + 2} x2={poleX} y2={barTop + barH * 0.5} stroke="var(--ink)" strokeWidth={2.5} strokeLinecap="round" />
            <path
              d={`M${poleX},${yF + 2} L${poleX + pdir * pw},${yF + 2} L${poleX + pdir * (pw - ph * 0.32)},${yF + 2 + ph / 2} L${poleX + pdir * pw},${yF + 2 + ph} L${poleX},${yF + 2 + ph} Z`}
              fill="var(--part)" stroke="#C9831A" strokeWidth={1.5} strokeLinejoin="round" />
            <text x={poleX + pdir * (pw - ph * 0.32) / 2} y={yF + 2 + ph / 2} dominantBaseline="central" fontSize={fsP} fontWeight={700} fill="var(--ink)" textAnchor="middle">{gTxt}</text>
            <circle cx={poleX} cy={barTop + barH * 0.5} r={3.5} fill="var(--ink)" />
          </motion.g>
        ) : null}
      </g>
    );
  };

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', F.land && !F.short && H < 520 && 'lowh'].filter(Boolean).join(' ');
  const celebOpen = s.celeb;
  const recapN = dv.N || natN(sc.pct);
  const recapOne = sc.part / Math.round((recapN * sc.pct) / 100);
  const recap = [
    t('r1', { p: nf(sc.pct), v: uf(sc.part) }),
    t('r2', { b: nf(100 / recapN), o: uf(recapOne) }),
    t('r3', { n: recapN, o: nf(recapOne), w: uf(dv.whole) }),
    t('r4', { r: uf(dv.rest) }),
  ];
  const ariaBoard = t('boardAria', { v: uf(sc.part), p: nf(sc.pct), rest: sc.cloth ? t('hidden') : t('shown', { w: uf(dv.whole) }) });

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
                <rect x="20" y="104" width="290" height="38" rx="8" fill="#FFFFFF" stroke="#C3D6EA" strokeWidth="3" />
                <rect x="20" y="104" width="124" height="38" rx="8" fill="#3E7CC0" />
                <path d="M136,96 Q150,93 164,96 Q178,99 192,96 Q206,93 220,96 Q234,99 248,96 Q262,93 276,96 Q290,99 304,96 Q318,119 312,146 Q290,156 276,148 Q262,156 248,149 Q234,156 220,148 Q206,156 192,149 Q178,156 164,148 Q150,156 136,149 Q130,122 136,96 Z"
                  fill="#DDE2EA" stroke="#AEB8C2" strokeWidth="2" />
                <text x="82" y="86" fontFamily={FONT} fontSize="26" fontWeight="700" fill="#1E2040" textAnchor="middle">92 km</text>
                <text x="224" y="134" fontFamily={FONT} fontSize="32" fontWeight="800" fill="#7C8796" textAnchor="middle">?</text>
                <line x1="262" y1="20" x2="262" y2="104" stroke="#1E2040" strokeWidth="3" strokeLinecap="round" />
                <path d="M262,20 L306,20 L294,35 L306,50 L262,50 Z" fill="#F2A93B" stroke="#C9831A" strokeWidth="2" strokeLinejoin="round" />
                {[0, 1, 2, 3, 4].map((i) => (
                  <rect key={i} x={22 + i * 58} y="170" width="52" height="28" rx="6" fill={i < 2 ? '#F2A93B' : '#FFFFFF'} stroke={i < 2 ? '#C9831A' : '#C3D6EA'} strokeWidth="2.5" strokeDasharray={i < 2 ? undefined : '6 5'} />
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
          <p className="msg">{t('c_msg', { p: nf(sc.pct), v: uf(sc.part) })}</p>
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
