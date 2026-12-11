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
// Map Scale Explorer (maths 8, ch10): predict and measure a South India distance with a ruler, link the scale on a double number line, change the scale, then Gujarat quests.

const TOOL_ID = 'M1.S2.T2.C4.2D1'; // = the slot folder name (the HTML's own id was 'tool_map_scale_explorer')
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

// ---- the HTML's whole <style>, converted by html_css_to_tsx.py; the kit CSS leaked (see DIFFERENCES), so it is replaced; four @container/@media rules mapped by hand ----
const CSS = `
:where(.tp){color-scheme:light;
  --u:calc(min(calc(100*var(--vw)),calc(175*var(--vh)))/100);
  --primary:#4A4DC9; --primary-ink:#3A3DB0; --primary-soft:rgba(74,77,201,.10);
  --accent:#FF7212; --accent-soft:#FFEBDC;
  --g1:#2F6FB3; --g2:#FC9145;
  --ink:#1E2040; --muted:#666985; --line:#E1E3F1; --dot:#CDD0E6; --bg:#F4F5FB; --surface:#FFFFFF;
  --good:#1E9E62; --good-soft:rgba(30,158,98,.10); --warn:#C24716; --warn-soft:#FDECE3;
  box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);}
:where(.tp) [hidden]{display:none!important}
:where(.tp),:where(.tp) *{box-sizing:border-box}
:where(.tp),:where(.tp){height:100%;margin:0}
:where(.tp){font-family:"Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg);overflow:hidden;-webkit-font-smoothing:antialiased}
:where(.tp) button{font-family:inherit}
:where(.tp) .app{height:100%;display:grid;grid-template-rows:auto 1fr auto;grid-template-columns:minmax(0,1fr)}
:where(.tp) header{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:4px 12px;padding:8px 16px;background:var(--surface);border-bottom:1px solid var(--line)}
:where(.tp) .ttl{min-width:0;font-size:clamp(15px,calc(1.6*var(--vw)),20px);font-weight:700;line-height:1.2;white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:where(.tp) .hr{display:flex;flex-wrap:wrap;justify-content:flex-end;align-items:center;gap:4px 10px;margin-left:auto}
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
:where(.tp) .fb{padding:9px 12px;border-radius:10px;border-left:4px solid var(--primary);font-size:13.5px;line-height:1.45;background:rgba(74,77,201,.08)}
:where(.tp) .fb.good{background:var(--good-soft);border-color:var(--good)}
:where(.tp) .fb.warn{background:rgba(214,58,58,.09);border-color:#D63A3A}
:where(.tp) .fb.box{border:2px solid var(--good);border-left-width:6px}
:where(.tp) .fb.rule{border:2px solid var(--primary);border-left-width:6px;background:rgba(74,77,201,.13);text-align:center;font-weight:700;color:var(--primary)}
:where(.tp) .hint{padding:9px 12px;border-radius:10px;border-left:4px solid var(--accent);font-size:13.5px;line-height:1.45;background:rgba(255,114,18,.10)}
:where(.tp) .hint b{font-weight:600}
:where(.tp) .btn{font:inherit;font-size:14px;font-weight:600;padding:9px 16px;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
:where(.tp) .btn:hover{border-color:var(--primary)}
:where(.tp) .btn.primary{background:var(--primary);border-color:var(--primary);color:#fff}
:where(.tp) .btn.check{border-color:var(--accent);color:var(--accent)}
:where(.tp) .btn.accent{background:var(--accent);border-color:var(--accent);color:#fff}
:where(.tp) .btn[aria-pressed="true"]{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}
:where(.tp) .btn[aria-disabled="true"]{opacity:.4}
@keyframes nb{0%,100%{transform:scale(1);outline:3px solid rgba(74,77,201,0)}50%{transform:scale(1.09);outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .btn.primary.nudge{animation:nb 1s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){:where(.tp) .btn.primary.nudge{animation:none;outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .btn:focus-visible,:where(.tp) .chip:focus-visible,:where(.tp) .bx:focus-visible,:where(.tp) #board:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
:where(.tp) main{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,34%);min-height:0}
:where(.tp) .panel{padding:14px 16px;display:flex;flex-direction:column;gap:9px;overflow-x:hidden;overflow-y:auto;border-left:1px solid var(--line);background:var(--surface);order:2}
:where(.tp) .stage{order:1;position:relative;min-height:0;min-width:0;background:var(--bg)}
:where(.tp) #board{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
:where(.tp) #scene *{vector-effect:non-scaling-stroke}
:where(.tp) .kick{font-size:12px;color:var(--muted);font-weight:500}
:where(.tp) .panel h2{margin:0;font-size:clamp(16px,calc(1.6*var(--vw)),21px);line-height:1.3;font-weight:600}
:where(.tp) .prompt{margin:0;font-size:14px;line-height:1.45}
:where(.tp) .prompt b{white-space:nowrap}
:where(.tp) .dots{display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)}
:where(.tp) .dots i{width:10px;height:10px;border-radius:50%;background:var(--line);flex:none}
:where(.tp) .dots i.on{background:var(--good)}
:where(.tp) .dots i.cur{background:var(--primary)}
:where(.tp) .entry{display:flex;gap:8px;align-items:stretch}
:where(.tp) .entry input{flex:0 1 auto;min-width:4em;font:inherit;font-size:18px;font-weight:600;font-variant-numeric:tabular-nums;padding:6px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
:where(.tp) .entry input:focus{outline:3px solid var(--accent);outline-offset:1px;border-color:var(--primary)}
:where(.tp) .entry .btn{flex:0 0 auto}
:where(.tp) .unit{align-self:center;font-size:14px;font-weight:600;color:var(--muted);white-space:nowrap}
:where(.tp) .read{font-size:14px;font-weight:600;padding:6px 10px;border-radius:10px;background:var(--accent-soft);font-variant-numeric:tabular-nums}
:where(.tp) .read b{font-size:1.15em;color:var(--warn)}
:where(.tp) .mils{display:flex;flex-wrap:wrap;gap:6px}
:where(.tp) .mil{flex:1 1 auto;text-align:center;font-size:12.5px;font-weight:600;padding:4px 8px;border-radius:999px;border:2px solid var(--line);color:var(--muted);white-space:nowrap}
:where(.tp) .mil.cur{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}
:where(.tp) .mil.on{border-color:var(--good);background:var(--good-soft);color:var(--good)}
:where(.tp) .logh{margin:2px 0 0;font-size:13px;font-weight:600;color:var(--muted)}
:where(.tp) .rfl{display:grid;gap:6px}
:where(.tp) .rfb{font:inherit;display:flex;flex-direction:column;align-items:flex-start;gap:2px;text-align:left;font-size:13px;padding:6px 10px;border-radius:10px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;font-variant-numeric:tabular-nums}
:where(.tp) .rfb:hover{border-color:var(--primary)}
:where(.tp) .rfb b{font-weight:700;white-space:nowrap}
:where(.tp) .rfb span{color:var(--muted);font-weight:500}
:where(.tp) .rfb[aria-pressed="true"]{border-color:var(--primary);background:var(--primary-soft)}
:where(.tp) .rfb[aria-pressed="true"] b{color:var(--primary-ink)}
:where(.tp) .chips{display:flex;flex-wrap:wrap;gap:6px}
:where(.tp) .chip{font:inherit;font-size:13px;font-weight:600;padding:5px 10px;border-radius:10px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;white-space:nowrap}
:where(.tp) .chip:hover{border-color:var(--primary)}
:where(.tp) .chip[aria-pressed="true"]{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}
:where(.tp) .chips.sc{display:grid;grid-template-columns:repeat(3,minmax(0,1fr))}
:where(.tp) .chips.sc .chip{display:flex;flex-direction:column;align-items:center;line-height:1.2;padding:4px 4px}
:where(.tp) .chips.sc .chip small{font-size:12px;font-weight:500;color:var(--muted)}
:where(.tp) .chips.sc .chip b{font-size:15px}
:where(.tp) .sclab{display:none}
:where(.tp) .panel.tight .p-opt{display:none}
:where(.tp) .eqrow{display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr) auto minmax(0,1fr);gap:4px;align-items:stretch}
:where(.tp) .bx{display:flex;flex-direction:column;justify-content:center;align-items:center;text-align:center;gap:1px;padding:5px 3px;border-radius:10px;border:2px solid transparent;min-width:0;font:inherit;color:var(--ink);line-height:1.2}
:where(.tp) .bx small{font-size:12px;font-weight:600;color:var(--muted)}
:where(.tp) .eqrow{container-type:inline-size}
:where(.tp) .per{white-space:nowrap}
:where(.tp) .pb{display:none}
@container (max-width:259px){:where(.tp) .pb{display:inline}}
:where(.tp) .bx b{font-size:16px;font-weight:700;white-space:nowrap;font-variant-numeric:tabular-nums}
:where(.tp) .bx i{font-size:12px;font-style:normal;font-weight:600;color:var(--good)}
:where(.tp) .bx.wide{grid-column:1/-1}
:where(.tp) .b1{background:var(--primary-soft)}
:where(.tp) .b2{background:var(--accent-soft)}
:where(.tp) .b3{background:var(--good-soft)}
:where(.tp) button.bx{cursor:pointer;border:2px dashed var(--good)}
:where(.tp) button.bx:hover{border-style:solid}
:where(.tp) .op{align-self:center;font-weight:700;font-size:16px;color:var(--muted)}
:where(.tp) .brow{display:flex;gap:8px;flex-wrap:wrap}
:where(.tp) .note{margin:0;font-size:12.5px;color:var(--muted)}
:where(.tp) footer{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;padding:8px 12px;background:var(--surface);border-top:1px solid var(--line)}
:where(.tp) footer svg{width:16px;height:16px;flex:none}
:where(.tp) .ccard .recap{grid-template-columns:1fr}
:where(.tp) .ccard .recap li{font-variant-numeric:tabular-nums}
:where(.tp.w1000) .steps li:not(.cur) span{display:none}
:where(.tp.w1000) .steps li:not(.cur){padding:2px}
:where(.tp.portrait) main{grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto}
:where(.tp.portrait) .panel{order:2;border-left:0;border-top:1px solid var(--line);max-height:calc(50*var(--vh));padding:8px 14px;gap:6px}
:where(.tp.portrait) header{padding:8px 12px}
:where(.tp.portrait) .hr{gap:8px}
:where(.tp.portrait) .steps{gap:2px}
:where(.tp.portrait) .kick,:where(.tp.portrait) .p-opt{display:none}
:where(.tp.portrait) .steps li span{display:none}
:where(.tp.portrait) .steps li{padding:1px}
:where(.tp.portrait) .ttl{font-size:15px}
:where(.tp.portrait) footer{gap:6px;padding:8px}
:where(.tp.portrait) .btn{padding:8px 10px;font-size:13px}
:where(.tp.portrait) .btn .tx{display:none}
:where(.tp.portrait) .btn.primary .tx{display:inline}
:where(.tp.short) header{padding:5px 12px}
:where(.tp.short) .steps li span{display:none}
:where(.tp.short) .steps li{padding:2px}
:where(.tp.short) .panel{padding:6px 12px;gap:5px}
:where(.tp.short) .panel h2{font-size:15px}
:where(.tp.short) .kick,:where(.tp.short) .p-opt{display:none}
:where(.tp.short) .prompt{font-size:12.5px;line-height:1.35}
:where(.tp.short) .fb,:where(.tp.short) .hint{font-size:12.5px;padding:4px 9px;line-height:1.35}
:where(.tp.short) .entry input{font-size:16px;padding:3px 10px}
:where(.tp.short) .read{padding:3px 8px;font-size:13px}
:where(.tp.short) .mil{padding:2px 6px;font-size:12px}
:where(.tp.short) .rfb{padding:3px 8px;font-size:12.5px;gap:0}
:where(.tp.short) .rfl{gap:4px}
:where(.tp.short) .bx{padding:3px 2px}
:where(.tp.short) .bx b{font-size:15px}
:where(.tp.short) .chips.sc .chip{padding:2px 4px}
:where(.tp.short) .chips.sc .chip b{font-size:14px}
:where(.tp.short) .btn.sm{padding:4px 10px;font-size:13px}
:where(.tp.short) div.bx i{display:none}
:where(.tp.short) .chips.sc{grid-template-columns:auto repeat(3,minmax(0,1fr));align-items:center}
:where(.tp.short) .sclab{display:block;font-size:12px;font-weight:600;color:var(--muted)}
:where(.tp.short) .chips.sc .chip small{display:none}
:where(.tp.short) footer{padding:5px 10px;flex-wrap:nowrap}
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
:where(.tp.roomy) .prompt{font-size:var(--pf);line-height:1.4}
:where(.tp.roomy) .entry input{font-size:calc(var(--pf)*1.2);padding:calc(var(--pf)*.3) calc(var(--pf)*.7)}
:where(.tp) .entry.stack{display:grid;grid-template-columns:minmax(0,1fr) auto;gap:10px;align-items:center}:where(.tp) .entry.stack input{width:100%;min-width:0;font-size:24px;padding:10px 14px}:where(.tp) .entry.stack .btn{grid-column:1/-1;width:100%}:where(.tp.short) .entry.stack input{font-size:20px;padding:6px 12px}:where(.tp.roomy) .entry.stack input{font-size:calc(var(--pf)*1.5);padding:calc(var(--pf)*.4) calc(var(--pf)*.8)}
:where(.tp.roomy) .panel .btn{font-size:var(--pf);padding:calc(var(--pf)*.4) var(--pf)}
:where(.tp.roomy) .fb,:where(.tp.roomy) .hint{font-size:calc(var(--pf)*.92);line-height:1.4;padding:calc(var(--pf)*.45) calc(var(--pf)*.75)}
:where(.tp.roomy) .unit,:where(.tp.roomy) .read{font-size:var(--pf)}
:where(.tp.roomy) .dots,:where(.tp.roomy) .logh,:where(.tp.roomy) .note{font-size:max(12px,calc(var(--pf)*.8))}
:where(.tp.roomy) .mil{font-size:max(12px,calc(var(--pf)*.8))}
:where(.tp.roomy) .rfb{font-size:calc(var(--pf)*.9)}
:where(.tp.roomy) .panel .btn.sm{font-size:calc(var(--pf)*.85);padding:calc(var(--pf)*.25) calc(var(--pf)*.7)}
:where(.tp.roomy) .chip{font-size:calc(var(--pf)*.9)}
:where(.tp.roomy) .chips.sc .chip b{font-size:var(--pf)}
:where(.tp.roomy) .chips.sc .chip small{font-size:max(12px,calc(var(--pf)*.75))}
:where(.tp.roomy) .bx small,:where(.tp.roomy) .bx i{font-size:max(12px,calc(var(--pf)*.75))}
:where(.tp.roomy) .bx b{font-size:calc(var(--pf)*1.05)}
:where(.tp.roomy) .op{font-size:var(--pf)}
:where(.tp) .pin{display:flex;flex-direction:column;gap:inherit;min-width:0;container-type:inline-size}
@container (max-width:200px){:where(.tp) .eqrow{display:flex;flex-wrap:wrap}:where(.tp) .eqrow .bx{flex:1 1 64px}:where(.tp) .chips.sc{grid-template-columns:repeat(3,minmax(0,1fr))}:where(.tp) .sclab{grid-column:1/-1}:where(.tp) .entry{flex-wrap:wrap}:where(.tp) .entry input{flex-basis:60px}}
:where(.tp.w300) footer{flex-wrap:wrap}
:where(.tp.roomy) .steps{gap:calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li{font-size:max(14px,calc(var(--pf)*.9));gap:calc(var(--pf)*.4);padding:calc(var(--pf)*.25) calc(var(--pf)*.7) calc(var(--pf)*.25) calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li b{width:max(24px,calc(var(--pf)*1.5));height:max(24px,calc(var(--pf)*1.5));font-size:max(13px,calc(var(--pf)*.8))}
@keyframes hlp{0%,100%{filter:none}50%{filter:drop-shadow(0 0 6px #FF7212) drop-shadow(0 0 2px #FF7212)}}
:where(.tp) .hl{animation:hlp .5s ease-in-out 3}
@media (prefers-reduced-motion:reduce){:where(.tp) .hl{animation:none;filter:drop-shadow(0 0 4px #FF7212)}}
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

// ---- map outlines (lon/lat x100, first point absolute then deltas), copied from the HTML by script ----
const GEO: Record<string, string[]> = {"IN":["6812,2361 7,3 -1,1 2,2 4,-4 2,0 0,-3 1,3 4,-1 -5,3 9,-1 -13,2 9,2 -3,1 1,2 4,2 -4,-2 -2,-2 -2,3 -1,1 3,-4 -4,-2 -5,6 3,15 7,5 5,0 3,6 3,-2 36,0 1,33 5,1 2,0 4,-10 4,7 4,2 5,-8 9,5 10,-3 12,4 18,-1 10,2 14,-12 30,0 4,3 4,10 26,5 19,7 4,-1 -4,-6 2,-6 -1,-4 14,-3 10,0 10,4 -3,2 0,2 11,7 5,-2 8,6 -2,3 -10,0 -1,16 2,4 9,5 -16,25 -5,21 -14,13 -1,5 -8,7 2,13 -2,17 -5,1 -8,-3 -14,-1 -12,4 -17,23 -2,14 6,8 4,9 -1,30 -11,5 -24,-1 -31,15 -3,6 3,21 8,17 27,22 7,10 10,6 10,25 24,20 14,3 8,-3 9,-9 0,-9 6,-9 2,-2 11,-1 34,13 17,3 29,1 23,8 3,16 7,10 21,17 9,28 9,10 34,18 22,8 5,12 8,9 20,33 12,38 41,12 16,13 -1,8 -8,8 9,8 -4,0 0,5 3,-3 0,2 6,3 -1,2 6,-1 3,9 9,6 4,5 6,2 -3,3 4,1 2,7 6,1 -1,3 5,2 0,3 13,5 2,6 3,-1 10,3 -1,6 -9,0 1,-3 -4,-2 -2,1 0,3 -4,1 1,14 2,3 -1,1 2,5 5,6 5,1 -1,6 -3,1 -2,0 -1,0 4,5 -6,6 -2,7 -5,4 7,4 0,4 5,9 3,-1 3,4 5,0 4,4 6,0 6,9 5,2 8,-3 6,3 3,-1 2,2 5,-1 3,5 4,-3 8,9 0,3 5,1 1,5 -6,3 2,2 -2,2 -6,5 -7,1 1,2 -7,-1 -3,7 -7,2 -1,-3 -7,-2 -7,4 -6,1 -3,-2 -10,1 0,4 -3,1 1,3 -2,-1 1,4 -2,1 6,5 -5,4 5,14 -6,-2 2,-3 -3,-1 0,-3 -12,0 0,1 -5,3 -10,-2 -5,3 -1,3 -8,2 -4,4 -11,2 -1,2 -6,1 1,1 -5,4 -13,1 0,-2 -4,-1 0,3 -4,3 -1,4 -11,2 0,5 3,2 1,4 -2,2 -2,-1 -3,13 -2,-1 -1,4 3,5 0,2 3,1 -3,5 534,0 -1,-9 5,-8 13,-5 12,1 21,-4 -1,-6 -7,-10 2,-6 -7,-2 12,-8 11,-15 4,-1 3,-3 -19,-21 -4,0 -1,4 -7,2 -12,-11 -7,-1 2,-4 -3,-5 -9,0 -5,-4 -12,10 -3,0 -5,12 2,4 -4,6 1,4 -5,-4 -5,-1 -5,-5 -4,2 -14,-6 -2,-3 5,-3 0,-4 4,-4 4,0 -5,-8 0,-6 -3,-4 12,0 4,-4 -2,-5 3,-4 4,0 9,-11 3,-1 -4,-15 -4,-3 0,-3 5,-10 5,0 0,-3 5,-4 -12,-7 0,-6 3,1 5,-4 -2,-5 5,-2 0,-5 8,-8 2,8 7,3 5,10 7,-3 12,-10 2,-5 -2,-4 4,-2 3,-8 8,-3 2,-8 10,0 4,-7 4,-2 16,6 10,-3 7,-9 3,1 10,-5 5,-6 7,2 3,-5 3,1 0,-7 -4,-1 3,-10 8,-2 8,-4 3,1 12,-8 6,3 15,-9 7,-7 19,-6 3,-5 -9,-3 -5,4 -3,-5 0,-4 -11,-8 -2,-5 -7,-4 -7,0 -5,-11 -6,-5 -6,1 -6,-6 1,-7 4,-4 -1,-4 -7,-5 1,-3 -6,-4 1,-3 -6,-1 0,-3 4,-2 0,-4 4,-3 -2,-12 -5,2 2,-8 -4,-2 -5,2 -4,-4 0,-9 -8,-9 1,-10 5,1 10,-7 4,-1 0,-2 6,-3 4,-6 9,-1 2,-5 5,-3 1,2 -3,10 7,2 2,-1 0,-3 8,-1 2,-5 8,-2 2,-5 7,-3 0,1 4,1 1,-5 7,0 -1,-2 1,-1 4,2 1,-5 1,1 4,-2 13,-3 2,-7 9,-9 0,-3 -2,-1 3,-1 -1,-2 5,1 0,4 8,-2 3,-4 0,-4 14,-8 8,-1 19,-13 4,0 4,7 10,-1 5,-5 9,-3 24,-16 26,4 0,-5 5,-8 -2,-9 19,0 2,-3 8,-2 16,0 12,-12 5,1 5,7 -2,7 22,-1 25,-12 2,3 -5,5 2,2 18,-2 6,6 1,3 5,0 0,-3 6,-2 0,-3 4,1 4,-7 33,-4 7,-13 -2,-11 -3,-5 12,-5 1,2 2,-2 4,2 6,-5 7,-1 1,-4 9,-3 -4,-4 17,2 -1,-6 3,-5 12,-2 8,5 9,1 8,6 1,-1 3,2 10,-5 1,-17 9,-5 3,1 0,-4 10,4 1,4 7,2 11,-4 0,-2 5,0 3,-2 3,3 8,0 21,-8 3,-4 16,-8 4,4 8,-2 4,2 0,3 4,0 0,3 7,1 0,-512 -16,-21 2,0 0,-11 13,-24 -2,-6 -3,-2 6,0 0,-9 -22,-16 -5,-6 -1,-7 2,1 1,-2 3,3 1,-3 1,0 0,2 1,-3 -6,-6 -23,-14 -14,-21 3,1 -1,-1 -72,-22 -30,-14 -21,-13 -33,-28 -16,-22 -9,-10 -4,-8 -8,-8 -12,-16 -20,-17 -2,-7 -27,-14 -5,-1 -1,1 1,-2 -24,-14 -3,-5 -13,-12 0,-3 -6,-8 -13,-13 -53,-26 -26,-17 -13,-13 -2,-9 -4,-3 3,-5 8,-2 1,10 -3,4 3,-2 1,-6 0,-3 -4,-19 2,3 2,-1 -5,-5 1,-5 -1,-3 -1,9 0,-4 -3,0 2,-4 -4,-3 4,1 0,-1 1,1 0,-1 -8,-1 -27,-16 -8,-1 -16,-7 -3,2 -20,3 -18,-6 -10,-9 -6,-24 -15,-13 1,-9 -7,-4 -12,0 -1,1 0,1 -1,1 -1,2 0,1 1,1 -1,-3 2,-1 0,-1 1,2 -4,9 2,-3 1,3 -13,5 -25,-9 -15,-11 -4,-9 -2,-1 2,0 -4,-12 -9,-12 -3,-8 1,-4 0,-2 -4,-13 5,-30 10,-19 -3,-24 -4,-12 0,-13 12,-30 -1,-15 9,-21 2,-16 -5,-14 1,-1 -1,-3 1,1 -4,-14 0,-19 -11,-31 -28,-42 -12,-43 0,-8 8,-19 2,-24 -1,-28 -2,-2 5,-51 -3,-2 -4,1 1,-1 -2,-1 -9,1 -7,6 0,4 -8,1 -2,-3 -4,2 -3,-6 -8,0 -9,-6 -7,-11 0,-7 4,-4 -15,-16 0,1 0,-4 -13,-14 -6,-13 -3,-11 11,-14 6,-3 11,-2 9,1 5,4 2,-2 -2,-5 10,-7 2,-3 -14,9 -9,1 0,2 -12,-2 -13,1 -23,-6 -1,-2 -6,0 -2,-1 2,-2 -8,-3 -17,-2 -20,-14 -2,-5 -3,-14 2,-1 2,2 0,-3 3,-1 -6,0 -3,-6 -1,-19 -7,-8 1,-5 -27,-13 -6,-6 -16,-4 -2,-5 -3,-1 -21,4 -31,24 -34,43 -12,11 -7,22 -16,34 -9,53 -14,40 -19,41 -5,26 -11,30 -5,8 -7,4 -11,25 -12,13 -3,0 -4,4 -1,7 -2,1 1,-3 -1,1 -5,6 -4,-1 -38,84 0,8 -13,41 -2,30 -6,23 -4,8 -6,4 -15,53 -5,0 -4,11 1,5 -3,6 -5,0 1,-2 -3,3 -3,0 -1,3 -2,-1 -3,3 3,1 0,3 -2,6 -6,2 1,4 -3,6 -3,0 -2,5 -6,1 4,6 -7,21 -9,4 0,7 -6,13 1,2 -5,11 -4,2 1,2 -3,9 -4,6 -2,0 -4,3 -2,0 -3,9 -2,2 -2,14 -7,17 0,3 0,-1 4,2 -4,0 -5,11 1,5 2,-4 4,-1 -3,2 0,3 -4,4 3,-1 -1,2 2,2 -4,1 0,17 -3,3 1,5 -2,0 2,9 -5,5 4,4 -4,12 -2,1 1,2 -5,8 3,0 1,-2 2,2 -2,-1 -2,9 -4,2 3,4 -3,8 -3,4 2,2 -5,10 2,4 -13,30 9,3 -2,2 -5,-4 -3,2 -2,8 2,3 -1,3 1,0 1,0 -7,3 1,7 3,-1 0,-4 3,2 4,-1 2,2 -1,2 -2,-3 -3,3 -1,-2 -4,6 -4,2 2,2 -4,9 2,8 2,0 -6,11 -1,14 2,1 4,-1 3,3 -1,-3 5,-1 -2,-3 2,0 1,4 -5,4 -11,3 7,9 -3,7 -4,-9 -3,-4 1,5 -3,0 5,10 -2,0 1,8 -2,3 -2,-2 -1,17 7,2 6,-3 -4,5 -6,-2 -5,5 -1,12 -3,1 -1,4 0,6 2,1 -3,4 1,6 -3,1 0,8 -2,1 -1,3 0,2 1,-1 2,1 -2,8 6,4 -2,10 5,5 1,16 6,8 -2,0 3,2 1,9 2,-1 3,3 1,8 -5,18 -3,3 2,2 -6,11 4,1 0,2 -7,-1 -3,10 1,2 2,0 -1,1 -4,3 -2,-2 -1,3 -3,-2 -2,0 2,12 2,1 -4,2 -2,5 1,10 -14,2 -4,9 -17,0 -14,-21 -1,-9 -10,-7 -20,-6 0,-3 -6,-2 0,-2 -10,0 0,-3 -13,-2 -4,-5 -5,-1 2,5 -2,4 -5,-1 -2,3 -3,-7 -7,6 -8,-7 1,-2 -1,-2 2,-1 2,-5 -1,-3 -14,-5 -8,-2 1,2 -8,0 -4,-2 -1,-1 0,-1 -4,-1 -38,16 -36,26 -31,35 0,-1 2,0 0,1 -2,0 -2,2 1,-2 -6,7 1,1 -2,0 -46,40 -28,30 -2,7 4,10 9,7 1,-1 -4,-2 0,-6 1,1 3,-1 3,2 2,-2 6,3 1,-3 -3,-2 1,0 -3,-12 -2,-3 1,-2 2,0 3,4 2,-3 3,1 0,4 8,3 1,4 9,-1 12,6 6,-3 2,0 0,2 4,-1 0,4 4,0 0,5 3,3 2,-6 2,6 2,-2 -2,-3 4,-1 1,1 -2,3 2,1 4,-1 4,2 1,-2 1,0 -3,4 4,1 1,0 3,-1 -2,3 3,1 0,-1 0,-1 1,2 -1,0 6,3 9,-2 3,4 2,0 4,8 0,5 7,5 8,14 4,2 1,-1 1,-2 -2,-4 2,-2 -3,-1 0,-1 6,3 2,9 1,-1 1,1 -7,3 11,-1 2,7 4,0 0,3 3,0 10,9 -1,4 2,0 1,3 -2,-1 -6,2 -4,-5 -12,0 -9,4 0,-1 -11,0 0,-3 -7,-1 1,-1 -1,-2 -2,0 1,-1 -12,-15 -7,-3 3,-1 -1,-1 2,0 0,-1 -12,-3 -2,1 -26,-10 -26,1 7,-3 -2,-1 -3,1 -5,3 -4,1 -5,1 0,1 -10,0 -1,1 -6,2 -5,4 0,1 -2,0 -10,5 -3,2 4,6 -5,4 -3,-2 -1,-3 -2,-1 -2,2 -1,1 -1,0 -1,2 0,-2 -5,2 -13,9 2,-1 0,3 -2,-1 -5,5 4,2 1,5 -2,-5 0,2 -2,-2 -6,2 3,4 2,-1 -1,2 1,-1 0,2 3,-1 1,1 -6,1 2,3 -3,-2 -4,1 1,2 -2,-1 2,4 3,-1 -3,3 -3,-2 0,7 0,-8 -4,1 0,4 -2,-3 -2,2 1,2 2,1 -2,1 6,4 -2,-1 -3,3 1,-3 -4,-2 1,14 7,-1 1,2 -3,-1 -1,3 6,1 11,8 4,6 5,1 10,6 -6,0 -3,-3 -9,-1 -3,-3 -1,2 -1,-6 -7,-3 -8,-1 0,3 0,-4 -11,-14 -2,2 1,-2 -2,2 -1,-1 -10,0 -6,2","8638,2281 1,1 0,1 0,1 -1,0 0,-3","8637,2287 -2,-4 1,0 1,4","8228,1656 2,0 0,1 -2,-1","8030,1310 -1,-1 1,0 0,1","8009,1524 -1,-1 1,-1 0,2","7935,2513 3,-3 0,-4 -3,1 1,-3 1,1 4,-1 2,2 -4,3 -2,5 -2,-1","7937,2518 -2,0 2,-1 0,1","7319,2016 2,0 0,1 0,-1 -2,0","7316,2028 1,0 0,1 -1,-1","7317,2029 0,1 -1,0 1,-1","7311,2025 2,1 0,1 1,0 1,2 -1,-2 -1,0 -2,-2","7297,2022 4,1 -2,1 -2,-2","7265,1986 0,-1 1,0 -1,1","7200,2115 -1,0 1,-1 0,1","7047,2320 1,-1 0,1 -1,0","6959,2165 0,-1 1,0 -1,1","6919,2241 0,-1 1,0 -1,1","6898,2240 2,0 0,1 0,-1 -2,0","6883,2306 1,-1 0,1 -1,0","7087,2072 6,1 7,-1 -9,-2 -4,2"],"GJ":["7110,2469 19,-7 6,4 3,-3 12,5 11,0 5,-4 13,4 2,-5 4,-2 2,7 5,-1 2,-4 5,3 0,4 7,1 3,0 0,-5 7,-4 4,-1 3,3 7,-2 5,1 -1,-3 -6,1 -3,-2 4,-4 6,1 4,-5 5,1 -1,-4 3,-7 4,1 -1,4 5,6 4,-4 10,-2 1,-5 4,-5 12,1 6,-3 7,3 -3,3 4,8 4,-2 6,4 1,-7 -2,-3 7,-5 5,3 2,-2 -2,-3 -2,1 -1,-4 -3,1 -7,-12 6,-7 8,-4 -2,-4 5,-4 8,5 1,6 3,-1 4,-6 2,-11 -6,-6 -1,-8 2,-2 5,1 5,-7 4,-1 -2,-7 3,-2 5,4 5,0 4,-3 -3,-9 3,-2 -3,-6 2,-1 5,2 2,-5 4,4 3,-2 4,2 6,-12 5,1 2,4 2,-4 5,-1 1,-4 7,0 3,-2 -1,-9 5,-3 2,4 5,-1 11,-20 -2,-3 5,-5 3,2 4,-1 2,-6 -2,-3 -3,-1 -5,-18 -12,1 -5,-8 -3,1 -3,-5 -8,3 -3,-2 -1,-4 5,2 0,-5 2,0 2,-4 3,4 1,-3 2,1 1,4 1,-5 4,0 1,-2 1,2 3,-4 -3,1 -4,-2 0,-2 -2,1 -1,-5 -6,1 -2,4 -5,-2 -1,-6 4,-5 -2,-2 5,-1 0,-11 3,1 3,-2 -9,-7 6,-3 0,-4 -35,-13 3,-1 -1,-5 7,-7 0,-4 -11,-2 3,-3 4,-10 6,2 4,-1 1,3 2,-2 -1,2 4,1 13,0 4,2 2,-4 3,2 3,-1 3,3 4,-2 -1,-5 -7,-3 -4,1 0,-2 -8,1 -3,-2 -4,2 -2,-5 -10,-2 0,-10 -6,-3 -6,0 0,-10 -8,0 -2,-3 -5,1 -4,-1 -2,4 -3,-1 0,-2 4,-1 0,-2 7,-2 5,2 -1,-4 5,-2 3,2 -1,-4 10,-6 -1,-5 5,-9 0,-10 -7,-1 -1,-4 -5,0 3,-7 -6,-2 -4,-4 -4,2 -5,-2 -5,8 -8,4 -3,-2 -2,6 -2,0 -2,-5 -4,-2 4,-6 4,-1 1,-4 1,0 -7,-13 -4,-2 3,-3 1,-15 -3,-2 -1,2 -1,-1 -1,1 -6,0 -5,-9 -3,0 1,2 -2,-2 -2,1 0,3 3,3 -5,2 -4,0 1,-3 -2,-3 -4,2 -2,-1 0,7 4,0 7,6 -2,3 -5,-2 0,6 -2,-4 -4,1 -1,-4 -2,2 0,-2 -4,-2 -3,2 -2,-1 5,-5 -1,-2 -10,1 0,-1 -4,-3 0,-4 -3,1 0,-3 -5,1 0,11 4,9 6,4 5,0 -1,3 2,1 -4,1 4,2 -4,3 3,3 1,9 -5,17 -3,3 2,2 -6,11 4,1 0,2 -7,-1 -3,10 1,2 2,0 -1,2 -4,2 -2,-2 -1,4 -3,-3 -2,0 2,12 2,1 -4,2 -2,5 1,10 -14,2 -4,9 -17,0 -14,-21 -1,-9 -10,-7 -1,4 -2,-5 -19,-6 2,-2 -6,-2 0,-2 -10,0 0,-3 -13,-2 -4,-5 -5,-1 2,6 -2,3 -5,-1 -2,3 -3,-7 -7,6 -8,-7 1,-2 -1,-2 2,-1 2,-5 -1,-3 -16,-6 -13,1 -9,-5 -38,16 -27,19 -20,19 2,1 0,1 1,1 1,1 1,0 -1,0 -2,-1 -2,-3 -20,23 0,-1 2,0 1,1 -3,0 -2,2 1,-2 -6,7 1,1 -44,35 -33,35 -1,7 2,6 2,3 2,0 -2,0 3,4 6,4 1,-1 -4,-2 0,-6 4,0 3,2 1,-3 7,4 -6,-20 1,-2 2,0 3,4 2,-3 3,1 0,4 8,3 1,4 9,-1 12,6 6,-3 2,0 0,2 4,-1 0,4 4,0 0,5 3,3 2,-6 1,6 3,-2 -2,-1 2,-2 -1,-1 4,1 -2,3 2,1 4,-1 1,-3 0,1 0,-1 0,1 -1,2 1,1 4,-2 -1,3 1,-3 2,1 -4,4 4,-1 -2,1 2,1 4,-1 -1,1 2,-1 -1,2 -2,-1 0,2 3,1 0,-1 0,-2 1,1 -1,1 1,1 -1,0 6,3 9,-2 3,4 2,0 3,5 -2,0 3,2 0,6 7,5 8,14 3,1 0,-2 1,3 0,-2 -1,-1 -1,-1 1,1 1,1 0,2 0,-1 0,-1 -1,-2 2,3 -1,-3 -3,-2 3,1 1,2 0,2 1,-2 -4,-5 2,2 0,-2 -1,0 3,-1 -4,0 2,-1 -3,-1 2,0 -1,-1 0,-1 -1,0 8,4 0,2 0,-2 1,1 1,6 0,-1 1,0 0,-1 0,-1 0,2 -1,1 1,-1 1,0 -2,4 2,-3 -1,2 3,1 -9,3 11,-1 2,7 4,0 0,3 3,0 10,9 -1,4 2,0 0,3 -1,-1 -6,2 -4,-4 -6,-1 -6,0 -9,4 -11,0 -2,-1 2,-3 -5,-2 -2,1 -1,-1 2,0 -1,-2 -2,0 1,-1 -12,-15 -7,-3 3,-1 1,-2 -15,-2 -25,-10 -10,2 -10,-2 -6,1 7,-3 -2,-1 -17,7 -10,0 -12,8 -12,5 -3,2 4,6 -5,4 -6,-6 -4,5 -1,-2 -5,2 -13,9 2,-1 0,3 -2,-1 -5,5 4,3 1,4 -2,-5 0,2 -2,-2 -6,2 3,4 2,-1 -1,2 1,-1 0,2 3,-1 1,1 -6,1 2,3 -3,-2 -4,1 1,2 -2,-1 2,4 3,-1 -3,3 -3,-2 0,7 0,-8 -4,1 0,4 -2,-3 -2,2 1,2 2,1 -2,1 6,4 -2,-1 -3,3 1,-3 -4,-2 1,14 7,-1 1,2 -3,-1 -1,3 6,1 11,8 4,6 5,1 10,6 -6,0 -3,-3 -9,-1 -3,-3 -1,2 -1,-6 -7,-3 -8,-1 0,3 0,-4 -11,-14 -2,2 1,-2 -2,2 -1,-1 -10,0 -6,2 7,3 -1,1 2,2 4,-4 2,0 0,-4 1,4 4,-1 -5,3 9,-1 -13,2 9,2 -3,1 1,2 4,2 -4,-2 -2,-2 -2,3 -1,1 3,-4 -4,-2 -5,6 3,15 7,5 5,0 3,6 3,-2 36,0 1,33 5,1 2,0 4,-10 4,7 4,2 5,-8 9,5 10,-3 12,4 18,-1 10,2 14,-12 30,0 4,3 4,10 26,5 20,7 3,-1 -4,-6 2,-6 -1,-4 10,-3 14,0 10,4 -4,3 8,6 4,2 5,-2 8,6 -2,3 -10,0 0,8 -1,2 2,10 9,5","7296,2033 -1,-2 2,-1 1,2 -2,1"],"FX":["7841,3252 4,6 11,4 4,-2 5,5 8,2 5,-6 -2,-4 5,-13 15,-10 5,4 9,0 2,9 6,1 12,11 12,-6 18,20 -26,27 4,3 -2,6 8,16 -33,3 -13,5 -5,11 2,6 804,0 1,-697 -16,-9 -7,2 -4,-3 -40,19 -11,-3 -19,8 -16,-9 -13,7 -1,16 -11,6 -28,-13 -13,2 -3,5 1,6 -12,-1 -11,10 -13,6 -8,-1 -10,3 4,17 -7,13 -33,5 -4,6 -9,4 -1,3 -5,0 -8,-8 -17,1 -2,-2 5,-5 -2,-3 -25,12 -22,1 1,-8 -9,-7 -12,12 -16,0 -10,5 -17,0 -5,22 -26,-4 -38,24 -10,1 -5,-7 -3,0 -19,13 -22,9 -3,8 -8,2 -4,-4 -12,22 -13,2 -6,7 -23,7 -2,5 -7,1 -3,6 -6,0 -4,5 -6,-2 -1,-10 -6,7 -7,0 -11,11 -19,8 -1,9 8,9 0,9 13,4 -1,5 4,1 2,12 -8,10 6,3 -1,3 12,12 1,4 -5,10 5,6 7,0 11,16 7,0 8,5 12,12 3,8 4,-3 9,2 0,5 -21,7 -7,7 -15,9 -6,-2 -31,12 -3,9 4,2 0,7 -3,0 -3,4 -7,-2 -5,6 -13,5 -7,8 -10,3 -16,-6 -8,9 -9,0 -3,8 -9,3 -2,8 -4,3 2,3 -2,5 -12,10 -7,3 -5,-10 -7,-3 -1,-7 -3,0 -10,14 1,5 -9,6 13,10 -5,7 -4,0 -5,10 7,21 -16,12 -2,11 -13,2 1,10 5,8 -7,3 0,5 -5,2","8673,2043 5,9 5,3 -7,-15 -3,3","8225,1690 3,4 2,-6 -3,-1 -2,3","7975,805 3,-3 3,3 4,36 9,28 -1,21 13,20 4,11 -1,35 23,-9 11,1 -4,7 -13,6 -22,4 -8,9 1,5 2,2 26,-1 13,-16 33,-27 23,-40 8,-4 18,-27 3,-15 14,-8 5,-28 25,-37 1,-10 15,-25 4,-14 -1,-39 -9,-29 -13,-18 -33,-23 -59,-22 -22,-3 -23,6 -17,14 -24,68 -7,76 -8,48 2,15 2,-17","7987,974 2,0 6,-11 -4,-1 -5,7 1,5","7989,901 -2,-1 -11,9 10,-2 3,-6","7949,1032 11,6 7,-7 -18,1","5773,2572 -23,6 1,772 1608,0 3,-4 -5,-12 9,-16 -3,-9 11,-3 5,-9 5,3 12,-2 4,-4 30,-11 6,-6 9,1 6,-3 12,0 3,3 -2,4 6,2 -4,-11 2,-7 -4,-5 5,-12 14,0 12,-4 9,4 6,-2 3,-6 5,1 10,-5 9,-10 0,-4 -5,-2 -7,-11 -5,2 -2,-4 -17,-4 -13,1 -6,-9 -21,-7 -6,-13 -6,-4 12,-16 -3,-6 7,-4 -12,-15 -2,-18 6,-5 5,4 6,0 1,-5 -12,-2 -3,-6 -12,-5 -16,-16 1,-5 -17,-12 -2,-8 -4,1 -11,-5 2,-7 -7,-6 8,-9 1,-8 -17,-12 -40,-12 -12,-38 -33,-54 -56,-26 -9,-10 -9,-28 -28,-27 -3,-16 -23,-8 -29,-1 -17,-3 -34,-13 -13,3 -6,9 0,9 -9,9 -8,3 -14,-3 -24,-20 -10,-25 -44,-38 -8,-17 -3,-20 3,-7 31,-15 24,1 11,-5 0,-30 -9,-17 2,-14 17,-23 12,-4 27,3 0,-30 23,-25 5,-21 15,-25 -9,-7 -1,-8 1,-10 10,0 2,-3 -8,-6 -9,0 -7,-5 1,-5 -6,-2 -16,-1 -9,3 -2,10 4,6 -3,1 -46,-13 -9,-12 -29,0 -14,12 -10,-2 -18,1 -11,-4 -11,3 -9,-5 -5,8 -8,-9 -4,11 -7,-2 -1,-33 -35,0 -3,2 -4,-6 -5,0 -7,-5 -2,-6 -2,4 -5,-10 -8,9 -9,-2 -9,7 -4,-7 -15,-2 -2,11 -9,-3 -8,13 -12,7 -5,8 -2,20 -12,39 -47,10 0,37 -13,15 -4,10 -10,10 -11,2 -10,-1 -9,-10 23,2 7,-6 -20,1 -35,-4 -20,-6 -27,1 -35,-6 -28,0 -12,-12 -50,14 -10,7 -12,-6 -22,5 -16,-4 -6,-5 -2,-9 -31,4 -16,-3 -35,4 -9,-1 -25,-11 -12,8 -11,-6 -18,-3 -17,1 -21,6 -12,-10 -74,18 -8,13 -8,3 -12,-13 -37,7 -12,-2 -8,4 -20,0 -16,8 -41,-6 -25,13 -27,4 -33,0 -26,10 -14,-3 -7,6","7119,2090 7,8 7,-5 2,5 10,-3 -2,-6 -19,-8 -5,9","7007,2294 25,27 8,1 11,-4 12,0 3,4 6,-2 1,-5 -17,-12 -3,-6 -5,1 3,2 -2,9 -6,-1 -9,-14 -9,3 -18,-3","7044,2284 -2,9 2,3 4,-3 -1,-6 -3,-3","6956,2281 9,-1 13,1 -11,-5 -11,2 0,3","6954,2238 1,3 11,-2 -2,-3 -10,2","6941,2232 -1,2 9,3 -1,-3 -7,-2","6915,2220 3,14 9,-6 -5,-6 -3,2 -4,-4","6888,2305 5,3 4,-4 -4,-4 -5,5","5750,2382 62,-10 20,-10 26,2 19,-12 26,-39 16,-16 24,-31 11,-8 28,-7 2,-9 -4,-20 -43,-72 -30,-21 -17,-18 -42,-70 -13,-2 -13,3 3,18 -8,-1 -7,-2 -24,-33 -15,-56 10,-66 -13,-6 -17,-1 -1,487","5864,2033 15,17 10,16 6,-14 -11,-10 -7,-15 -5,-5 -7,-1 -1,12"],"BR":["6987,2246 0,-3 0,1 0,-1 0,1 0,2","6999,2123 1,1 0,1 1,1 1,1 1,0 -1,0 -2,-1 -1,-3","7432,2306 -7,12 -7,-3 -5,3 1,9 -10,2 -8,9 -7,-5 -6,12 -7,0 -4,-4 -2,5 -7,-1 3,17 -9,3 -5,-4 -1,9 -16,9 7,14 -6,17 -12,-10 -5,4 2,4 -14,11 15,17 -14,4 1,10 -10,-2 -4,-8 3,-3 -7,-3 -18,2 -5,10 -14,6 -4,-10 -4,-1 -2,11 -19,7 10,4 -19,-1 -10,9 -12,-8 -7,5 -2,-7 -6,7 -13,-4 -13,5 -24,-7","7275,2013 7,1 4,8 10,-1","7296,2021 0,-1 0,-1 0,-1 2,0 -1,0 0,-1 0,-1 0,-1 -1,-1 0,-1 1,-1","7300,2012 0,-1 1,0 0,-1 1,-1 0,-1 2,-1 1,0","7306,2010 1,0 1,-1 1,0 1,0 1,-1 0,-1","7311,2007 -1,2 -1,0 -1,0 -2,1","7321,2012 7,3 2,6 12,0 -4,18 11,15 -10,11 6,7 20,-16 9,0 10,6 -3,7 13,5 -4,24 -10,6 1,4 -19,4 -4,5 14,-3 10,3 0,10 12,3 0,10 10,2 2,5 4,-2 22,5 -2,7 -10,-4 -4,4 -31,-7 -7,12 11,6 -8,16 34,11","7412,1565 -3,2 12,11 8,-4 8,5 1,6 -4,0 2,2 0,2 1,0 4,-3 -2,5 7,13 -10,1 7,6 5,-2 3,10 -10,9 -9,-1 0,11 3,-1 1,4 -7,9 -4,0 2,5 4,-5 1,5 6,-2 2,5 7,3 0,5 7,-2 3,-9 12,6 -4,3 4,8 23,5 -2,9 6,2 0,3 -3,3 16,1 12,-11 7,4 0,8 19,3 2,-5 8,3 0,4 10,-5 -3,8 3,8 -4,5 3,9 -9,12 4,1 2,9 16,-11 3,5 4,-3 2,3 5,-10 15,1 4,4 6,-7 -1,5 7,3 14,-7 3,6 -8,6 5,6 -3,0 -2,11 16,6 3,10 5,0 1,-5 4,6 7,-9 2,10 8,5 -5,7 7,-3 11,5 3,27 16,-3 -1,4 11,8 3,13 8,5 9,-7 -4,-8 7,0 3,-5 4,5 4,-2","8066,2133 -6,0 -7,6 -12,-1 -3,14 -13,10 -6,2 -12,-9 -13,1 -5,-4 -15,8 -20,-6 -4,13 -27,5 -1,-7 -31,-6 3,-10 -16,-3 -3,3 -2,-3 -22,7 -6,-3 -6,11 -3,-4 -18,-1 0,-6 -24,-11 -14,2 -6,-5 -5,4 -10,-4 -6,6 -4,-5 -6,17 18,0 -7,16 -6,7 -19,-1 -8,-7 -3,4 -11,-1 -17,-12 -10,-1 -1,-12 -17,-14 4,-5 -4,-10 -13,1 -3,-8 -8,-4 -21,1 -6,8 7,2 -8,19 -88,4 -11,5 -6,11 -15,6 -12,-2 -23,7 -4,5 1,18 -9,12 -15,-10 -13,2","7415,2195 -6,7 9,7 -6,1 0,11 -5,1 -1,13 5,2 8,-5 1,5 9,2 -10,9 -7,-6 -4,9 -5,0 3,4 9,-3 11,12 12,-1 10,23 -3,6 -6,-2 -5,5 3,3 -5,8","7422,1566 -1,-1 -2,3 -2,0","7418,1495 2,-2 5,3 0,3","7432,2306 7,5 12,-2 23,12 -5,1 1,5 -15,1 -4,5 9,13 34,17 -4,5 4,8 -4,11 8,16 -8,8 0,12 -15,2 10,19 -14,5 10,16 -4,1 3,12 9,-15 5,1 8,9 -2,4 -15,1 -1,19 8,-9 11,-4 9,4 5,17 16,-1 -1,-15 -6,7 3,-5 -3,-4 17,0 -12,-7 -9,4 3,-3 -7,-6 4,-5 24,-2 12,3 3,-3 15,8 8,-3 -1,-12 8,-4 0,-11 -7,-5 -5,6 -6,-8 10,-16 -8,-9 9,-8 -12,-9 -5,5 -7,-3 -8,3 -6,-10 10,-9","7728,2780 -4,-1 -4,3 -2,-3 -2,3 -2,-4 -10,4 -1,-4 6,-4 -9,0 -2,-9 -7,0 6,49 -12,8 -6,-7 -13,-6 1,-8 -12,-5 -1,7 -9,1 5,2 -5,3 5,1 -2,5 -10,-2 -9,5 7,-6 -6,-2 6,-3 -2,-4 -16,2 3,-2 -5,-4 6,-17 -25,3 2,5 -6,3 4,0 0,9 7,5 -6,-2 -3,6 8,6 7,-2 -18,22 -14,3 1,5 -23,16 -9,31 5,8 -7,1 -8,13 4,12 -6,-4 -3,7 -8,-6 -5,4 -11,-4 -3,6 -9,-1 -2,8 -9,4 -25,-7 -7,12 9,7 -5,4 5,19 -15,2 9,10 -5,4 2,3","7459,2992 6,-1 6,7 10,1 12,-4 6,-8 10,5 2,-4","7643,1167 -2,9 -7,-2 -15,13 -7,-2 -1,13 -11,-5 -13,2 -7,13 -14,2 -18,19 -6,0 0,8 -5,9 4,0 1,4 -8,-4 -7,8 6,5 -5,3 -6,-5 -2,6 -6,1 1,4 -6,3 -4,-4 0,5 -7,2 3,3 -1,2 -12,-3","7511,2987 -1,-6 6,-3 3,6 5,-9 -7,-8 7,-7 0,-6 7,2 -1,7 16,18 10,-4","7565,2380 4,-4 5,10 -3,4 7,-5 20,8 -2,9 17,7 -1,10 7,14 2,-12 11,4 9,-5 6,3 6,-7 5,2 0,6 12,4 0,-11 10,-5 10,1 5,7 -11,12 1,15 -3,6 10,1 0,-6 6,-2 9,11 -4,14 -8,5 -9,-2 -6,7 15,6 -9,13 2,4 21,2 8,5 14,-3 10,3 2,8 -9,13 3,9 -8,1 -8,-11 -13,3 -14,-6 -4,4 -17,1 -17,12 -9,26 5,2 6,14 21,7 11,15 37,18 7,8 10,1 0,4 10,1 28,14 8,11 10,3 9,-2 2,12 7,-1 -1,4 5,1","7572,2980 11,1 4,-6 11,-2 12,8","7678,3090 -16,10 -2,18 4,4 -5,-1 0,6 -7,-1 -4,5 -4,-3 2,2 -8,14 -6,-12 -14,-1 -1,10 -15,22 -8,19 5,0 -8,13 -25,13 -7,-1 8,9 -5,8 15,5 10,11 6,-1 -10,12","7586,3283 7,-8 -4,-10 5,0","7624,3302 -6,0 -1,-1 -3,0","7622,3012 -1,4 11,-6 3,5 4,-4 3,8 4,-9 9,-2 9,7 -4,3 1,2 5,-2 -6,8 -4,-3 -1,0 6,4","7643,1167 -8,-8 -12,-2 2,-10 17,-3 13,-8 0,-6 -10,-6 1,-5 27,3 -3,-7 5,-1 0,-8 5,-1 -10,-2 -4,-10 17,-6 8,-9 -3,-14 -7,-2 2,-32 15,-8 11,9 15,4 6,-13 -3,-10 -7,-1 7,-15 -5,-6 3,-10 -8,-19 10,-4 9,3 1,-6 4,-3 -13,-21 -1,-15 -12,-13 11,-15 -9,-13 11,-19 -8,-5 3,-5 -8,-7 3,-6 -8,-2","7823,1276 -18,9 -4,-4 -6,5 -3,-3 1,6 -13,-4 -6,-18 -14,0 2,-30 -14,-10 -1,-6 26,-3 5,-7 -10,-16 -19,-1 -6,-18 -18,5 -14,-4 1,-5 -11,9 -4,-3 -6,2 -8,-14 2,-7 -27,2 -7,10 -5,-5 -3,1","7667,3317 -4,0 -1,2 -1,0","7671,3039 7,5 4,-3 3,3 5,-8","7678,3090 4,3 5,-6 5,3 2,-8 7,-1 1,-7 14,-5 1,-9 -5,-4 9,-10 14,0 5,-5 6,5 -2,-6 8,4 7,-6","7683,3068 -5,-1 -7,7 7,5","7690,3045 3,7 -4,3 4,6 -10,7","7690,3036 2,1 2,2 -4,6","7701,3299 -4,1 -1,1 -1,1 -1,1","7712,2848 -11,6 -13,-4 -4,8 5,5 5,-1 2,5","7696,2867 -1,15 9,1 4,5 6,-4 7,2","7735,2851 -11,-3 -2,-7 -5,0 -5,7","7759,3038 -1,-7 -15,-15 -1,-6 -14,-6 -16,-28 4,-7 -8,-10 5,-3 -3,-4 6,-13 -4,-2 4,-4 -3,-23 10,-18 -2,-6","7726,2875 7,-4 1,-10 -4,-3","7728,2780 7,-15 -3,-4 4,-2 -2,-6 10,-7 0,-7 18,-5 -2,-4 8,-11 -16,-9 0,-3 5,0 -1,-4 7,-2 5,4 3,-5 3,3 2,-2 -33,-15 2,-12 5,3 0,7 11,-1 15,10 14,-5 1,4 10,-2 2,-5 2,6 6,-1 1,5 10,0 5,-3 -7,-4 2,-5","7735,2851 15,-14 -3,-4 2,-8 6,-1 -5,-6 5,0 -8,-9 8,-13 -7,-3 -2,-5 -4,1 0,-4 -7,1 -5,-3 0,-1 -1,-1 -1,-1","7745,3287 -5,1 -4,-6 -3,2","7755,1829 6,-1 -5,-8 4,-10 -5,-6 11,-7 -15,-18 6,-4 -12,-6 -1,-11 7,-4 8,2 10,-5 0,-3 -3,3 -5,-6 -10,-2 2,-6 -8,0 1,-9 -8,-6 -2,-6 10,-5 4,-10 -5,-10 3,-12 -4,0 -1,-7 4,-3 -5,-2 6,-2 -1,-5 -8,-3 3,-5 -5,-3 -13,-2 11,-9 25,-4 0,-5 -11,-3 2,-33","7751,1593 -32,3 -16,-10 2,-13 8,-6 -1,-4 -9,0 0,-13 -6,0 9,-17 5,0 6,-6 -4,-4 4,-6 -9,-16 -30,7 -1,-10 10,-1 0,-3 -2,-13 -7,-2 -2,-19 11,-13 10,2 -3,-9 -6,0 8,-11 -2,-5 17,-2 5,12 13,0 -1,-6 8,0 3,-8 0,14 11,-8 0,-10 -11,1 -4,-4 5,-1 -7,-9 11,-5 -4,-9 -5,3 2,3 -5,8 -17,-3 -2,5 -10,1 -1,12 -13,-1 9,-10 -5,-4 11,-10 -6,-10 2,-8 2,3 4,-4 11,2 -4,10 5,7 2,-7 4,4 2,-5 17,-1 3,-16 2,3 5,-2 0,6 10,-2 -1,4 6,2 4,-5 0,6 12,7 -1,7 10,-3 4,5 -2,-13 10,7 7,-5 -3,-21 8,2 2,-10 5,4 16,-1 -3,-23 16,-9 4,4 1,-14 -6,-4 -5,-15 -6,-3 6,-4 -1,-4 -10,7 -5,-8 -6,0 -2,-10","8109,1780 -3,-7 -9,5 -8,-4 -1,-9 13,0 -4,-5 4,-8 12,1 2,-7 17,-9 -5,-5 -8,0 -2,-9 -14,-4 -11,3 -7,-18 -20,3 2,3 -9,5 -12,-12 -5,6 -5,-11 24,-6 -4,-9 5,-4 -4,-2 -19,10 0,-5 -9,18 -9,4 -18,-13 -2,-4 7,-7 -11,-16 -5,-1 -3,7 -11,3 -35,-15 -16,-1 -5,-8 1,-26 -21,1 -10,-6 -1,-9 -7,5 1,-6 -5,-6 -5,-1 -11,8 -8,-5 -14,3 -10,-6 -5,2 -1,-9 -12,-10 -10,7 -2,-5 -12,5 -9,-4 -29,6","8027,1872 -15,-4 -20,13 4,6 -2,16 -7,1 -1,6 9,7 -3,6 6,17 -20,20 -15,-3 -3,-6 -6,4 -7,-5 -23,12 -5,-16 -9,7 -16,2 2,11 -11,0 -1,10 -29,6 -6,-3 -17,13 -3,-7 7,-7 -2,-7 -8,-4 5,-6 -4,-6 3,-9 -12,-5 0,-17 -14,0 -9,10 -9,-4 5,-3 -6,-8 0,-10 -4,1 -5,-7 1,-5 9,-3 -2,-4 11,-8 -11,-3 -5,-12 -4,2 -1,-14 -14,-1 0,-7 -5,-1 4,-2 -6,-1 2,-15","8006,2883 -3,-8 -8,-3 -1,7 -7,1 5,0 -3,4 -4,-4 -4,0 2,8 -12,-4 -13,1 -2,5 -12,-4 -7,13 -6,-2 -10,6 -4,-2 -4,12 -9,4 -1,-6 -12,2 -4,10 -6,1 -4,4 -5,2 0,1 5,3 3,-3 14,13 -32,12 -9,8 -2,8 -8,4 -9,4 -32,-22 -8,1 4,5 -3,7 -15,-2 -9,18 9,23 16,14 -24,9 -7,7 -7,0","7892,3125 9,-14 -12,-1 -8,10 -15,-1 -5,4 -13,-3 -11,9 -34,-14 -13,0 -9,-9 3,-11 -9,0 6,-3 0,-7 -5,3 -6,-11 9,-11 1,-5 -6,-2 8,-3 0,-5 -24,-11","7768,3298 1,0 1,0 1,0 0,-1 1,0 0,-1 1,0 0,1 2,-3 1,0","7776,3294 -3,3 -1,-1 -1,2 -2,0 -1,0","7776,3294 2,-2 1,-1 1,0 1,-1","7781,3290 -2,1 -1,1 -2,2","7778,3286 1,-1 1,0 2,-1 0,-1 4,0 2,-3","7798,3262 0,-1 1,-2 1,-1 3,0 1,1 1,0 1,1","7806,3260 -2,-1 -4,-1 -2,4","7809,3265 2,1 1,0 0,-1 1,-1 1,0 0,1 1,0","7815,3265 -1,-1 -1,0 -1,2 -1,0 -2,-1","7815,3266 2,2 3,-2 2,0 1,1 1,0","7822,2683 5,-2 1,4 8,2 4,-5 18,-7 14,5 10,-4 5,-6 9,-1 -1,-4 6,2 -2,-9 8,-8 -2,-5 9,-1 -6,-8 6,-2 -2,-4 -7,-4 1,-3 -7,0 4,-4 -8,-6 6,-5 -6,-5 -1,-9 -6,-3 -3,-10 -3,2 1,-3 -8,-5 6,-13 -15,-6 -22,0 -1,-9 -8,-2 -4,-7 3,-5 -3,-3 15,-14 -12,-11","7823,1276 -2,-7 6,2 10,-8 9,-1 6,9 -3,3 7,-4 10,23 -4,6 4,4 5,-1 0,5 18,3 0,-7 5,0 -2,5 7,1 17,-7 7,15 8,-6 5,1 1,7 7,0 1,5 -4,3 4,3 -7,1 6,4 10,-1 -1,-6 5,-2 10,4 2,-8 6,-1 3,3 -6,5 21,7 3,11 8,2 -5,5 8,1 0,-6 16,-2 2,9","7834,2505 -1,-6 -16,-12 11,-21 -5,-14 14,-14 -4,-5 6,-7 13,13 15,-15 9,2 3,-8 9,3 11,21 -8,4 1,4 5,-1 -2,6 -7,9 -13,-4 2,26 -14,10 2,9 -9,16 2,4 -14,3 9,2 0,5 5,0 -1,4 9,5 5,-1 -5,-5 11,-3 -2,6 7,1 -8,3 0,5 10,-7 -1,8 11,5 0,-7","7894,2549 -3,-5 6,-1 2,-6 -5,-2 -4,2 4,0 1,3 -7,-1 -9,-9 4,0 2,-7 3,11 8,1 2,-7 -10,-3 0,-9 7,6 6,-2 -4,4 4,3 5,-5 -3,-8 6,5 3,-8 7,4 5,-4 2,4 2,-3 4,3 -4,9 6,-4 1,1 0,6 -9,0 4,7 5,-1 1,-7 1,3 4,-3 6,2 2,-1 -10,-10 2,-6 7,2 1,-5 8,9 3,-4 15,1 10,-5 3,5 -3,10 7,-1 8,4 3,7 10,-1 13,9 6,-3 -1,-10 9,-5 3,-6 -8,-4 1,-8 -7,0 4,-7 12,9 5,-4 -5,0 -1,-5 11,1 -7,10 13,-3 -2,2 1,6 8,-10 10,0 -8,8 11,1 2,-4 1,8 4,1 3,-3 -8,-13 2,-4 -6,-3 2,-4 14,5 1,-5 12,3 6,-6 3,7 5,-3 6,24 4,-6 1,6 11,-4 -3,-2 8,-4 2,11 6,1 6,-3 -2,-10 6,2 12,-8 11,1 4,-17 8,1 10,-7 8,4 -2,-9","7979,1179 -8,0 3,5 6,-2","7980,1185 -8,0 -5,4 7,2 -5,4 6,6 0,-9 6,6 2,-2","7984,1083 -1,5 -7,1 -4,7 4,0 -1,4 9,-1","8066,2133 2,-2 0,-1 -7,-7 -15,-6 -4,-16 4,-8 9,0 4,-24 -11,-7 4,-4 11,2 -4,-21 3,-6 -22,-9 0,-9 11,-1 5,-7 -3,-13 -12,0 10,-7 -11,-7 9,-3 -1,6 7,-1 0,-5 13,-7 -1,-9 17,-4 6,-9 -9,-5 4,-7 -9,-7 -7,0 -1,4 -7,-2 -4,9 -18,-16 -12,-25 8,-16 -10,-6 2,-5","8109,1780 -8,0 -6,29 3,9 -11,-4 -3,10 -4,-7 -6,0 0,5 5,4 -6,15 -22,21 -16,-2 -8,12","8281,2396 -15,-5 0,-5 -13,-4 -1,-4 -29,3 -2,4 -16,-3 -12,5 -14,-6 -12,11 -6,-2 9,-18 -12,-13 5,-11 12,9 9,-6 8,2 7,-12 4,1 3,-4 4,2 9,-8 -5,-9 2,-9 -3,-4 -19,-2 1,-12 -17,-9 -1,-21 -9,-1 -6,-11 -10,0 -11,-10 -3,7 -5,2 -2,-5 -3,2 -5,-5 -6,4 -6,-5 1,-15 -10,-7 0,-9 -4,-1 3,-6 -9,6 -9,-16 1,-16 -2,-5 -6,1 -3,-5 1,-24 -8,-14","8140,1782 -1,-3 -12,2 -10,5 -8,-6","8140,1782 0,7 4,0 4,9 5,28 13,9 9,0 2,7 19,17 -7,7 6,-2 2,6 11,2 1,5 8,3 1,10 7,2 -3,18 -5,3 2,20 -4,4 4,6 -6,0 -3,9 -7,-1 4,28 -8,1 -2,6 -12,6 2,12 8,7 8,-9 4,4 11,-8 6,2 10,-16 11,7 15,-4 -1,-10 12,7 1,15 -12,0 -20,7 4,37 -11,13 5,7 -3,26 12,-6 2,8 14,13 1,11 24,0 9,4 2,-5 9,-3 11,3 3,13 6,2 -1,9 14,-3 -7,15 4,12 6,4 2,-5 3,2 -7,5 7,6 -2,5 12,6 2,6 -7,6 0,9 7,1 -5,4 9,11 11,2 10,10 15,3 4,10 -7,3 0,2 3,1","8475,1908 -4,8 -12,-3 8,-5 -8,-6 -2,5 -10,-8 -5,3 2,-10 -5,-4 -3,2 1,-4 -4,2 1,-8 -25,-4 -5,6 -15,0 -10,20 -5,-3 5,-7 -4,0 -12,24 -9,-15 -4,1 1,5 -4,2 -1,-14 -6,6 -9,-1 2,-7 2,4 4,-4 -4,1 5,-10 -18,-6 -1,-5 -7,6 -13,-14 3,-10 5,0 -7,-9 5,-3 -2,-5 -11,-2 -5,6 -9,3 -3,-11 -13,-4 0,-6 -6,8 4,4 -8,5 2,4 -8,10 -12,-13 2,-5 -4,-4 5,-3 -8,-10 6,-5 -3,0 0,-9 -7,0 -2,-7 -8,6 -14,2 -30,-19 -6,1 -3,-5 -2,-1 0,-1","8218,2474 2,0 1,-1 1,-1 -1,3 4,2 -2,-9 7,-1 0,-7 12,-1 1,11 11,-5 13,5 4,-6 6,0 3,-6 -8,-3 -1,-17 6,-4 -3,-17 -8,-4 11,-5 -2,-7 6,-5","8281,2396 14,-9 19,1 19,22","8333,2410 8,17 -3,4 8,5 -5,4 -1,10 10,3","8401,2253 7,11 15,4 0,6 14,13 3,7 -3,4 -15,0 -3,5 -4,-6 -2,11 -9,6 3,19 -2,4 -9,2 7,16 -1,8 -9,-1 1,-5 -16,4 -7,21 -14,4 -5,17 -19,7","8350,2453 37,0 14,11 10,-16 4,6 3,-3 1,4 7,-2 4,3 3,-6 -3,-5 12,-12 9,0 -2,-4 8,12 10,-2 2,7 11,7 4,-8 5,1 1,-9 18,6 1,-6 8,5 -2,4 24,7 -2,3 15,-4 6,8 9,-2 -2,10 9,14 13,-2 8,-7 11,5 -2,-4 5,0 4,-4 -1,-9 20,-2 -4,-12 16,-10 6,14 10,10 7,-4 12,5 1,-5 12,-2 2,10 5,-2","8386,2734 0,-3 7,1 -2,-6 8,-6 -4,-11 8,1 -3,-3 5,-3 1,-15 9,0 2,-6 8,3 -1,-12 7,1 11,-12 -14,-3 -19,4 -4,-10 -14,-2 0,-7 11,0 6,-7 10,-1 -1,-13 -15,0 -1,-6 16,-19 36,-11 10,-15 -7,1 0,-6 -2,5 -4,-6 -16,7 -2,-7 -4,-1 -18,6 -2,-8 -26,-18 3,-3 -15,-3 -34,-20 -4,-18 7,-24 10,-4 1,-9 5,-3 -5,-9","8673,2222 -23,13 -7,-4 -15,14 -16,4 -7,8 -9,-11 7,-6 -3,-6 5,-3 -8,-6 6,-6 -12,-22 -14,2 3,9 4,0 -3,4 -12,-7 -29,11 -9,-4 -7,-11 -14,10 -12,-2 14,20 -5,19 -18,-6 -8,3 -6,-3 -21,1 -11,-8 -14,-1 -13,7 -2,6 -13,6","8655,2298 -11,-5 3,-3 -5,-11 9,-9 13,-3 2,-9 11,0 3,-9 -5,-3 10,-6 -1,-8","8699,2386 -7,2 -3,-6 -9,1 3,-7 -3,-7 -34,-6 -7,-6 -1,-10 -7,-6 -16,6 1,9 -11,3 -3,-4 3,-6 -19,-3 4,-6 -8,-13 7,-11 15,-2 18,-15 33,0","8673,2222 -1,-7 7,1 5,-6 12,-1","8684,2232 5,-6 -10,1 1,-5 -2,2 0,-2 -3,-1 -2,1","7426,1583 3,0 2,-4 -4,1 -1,3","7964,1185 0,2 2,0 0,-2 -2,0","7977,1190 0,-2 2,-2 1,4 -3,0","8220,1674 3,2 0,-3 8,1 -5,-4 -6,4"]};
const SST: Record<string, string[]> = {"KARNATAKA":["7600,1193 -13,2 -8,11 -21,10 -9,13 -8,0 1,8 -5,4 5,9 -14,2 -17,16 -24,8 -5,9 -15,78 -9,30 -6,6 -13,43 -12,21 -1,9 -14,7 -3,11 11,3 10,11 -3,6 5,9 -6,5 7,4 -1,9 -4,2 -3,10 3,3 -4,15 -12,-2 0,7 9,6 3,-4 11,2 11,28 -9,4 11,7 0,10 -11,1 -5,7 0,22 22,9 3,-9 6,3 7,14 22,5 -2,9 19,9 9,-11 8,2 2,10 19,3 20,-1 0,14 -4,5 2,10 -5,4 -3,7 6,10 18,-11 8,3 4,-8 30,5 15,-6 -1,13 -4,3 0,13 16,6 3,10 17,-8 2,10 8,5 -5,7 4,-2 14,4 -1,9 4,3 -3,8 3,7 11,-4 20,27 6,2 9,-5 0,-9 6,-4 8,3 5,-1 -4,-8 4,-11 -5,-3 11,-9 -21,-28 -1,-11 25,-7 -18,-8 -13,-21 -2,-6 10,-5 4,-7 -4,-16 2,-9 -5,-7 2,-10 -3,-10 -18,-5 5,-6 30,-7 -9,-12 1,-29 -26,3 -18,-5 -4,-7 5,-18 -5,-3 0,-19 3,-11 9,-4 -2,-6 3,-9 -5,-11 -12,-2 -19,9 -4,-11 11,-2 -11,-37 5,-7 9,-4 -2,-14 13,-11 11,-1 2,11 22,-6 5,6 7,-5 2,-13 -11,1 0,-15 4,-7 -3,-4 -8,12 -15,-2 -14,5 -3,14 -11,-3 6,-7 -2,-7 11,-10 -6,-10 8,-9 10,7 2,6 15,-4 10,1 4,-8 -1,-8 32,14 3,10 16,4 3,-9 12,-1 0,-14 8,-9 0,-6 20,2 -4,-23 8,-5 15,-3 -12,-31 -11,-3 -5,-8 -6,0 -2,-10 -10,2 -7,7 -8,-1 -5,5 -10,-2 -9,-20 -14,0 -1,-16 5,-2 -2,-12 -15,-13 4,-4 10,1 14,-5 3,-5 -10,-16 -19,-1 -6,-17 -14,4 -18,-4 -10,4 -10,-1 -7,-15 1,-6 -29,3 -5,8 -9,-3 -1,9 -9,-1 -11,11 -10,0 0,12"],"TAMIL NADU":["7726,851 1,7 -10,16 9,14 -11,13 12,14 1,15 12,23 -8,7 -5,-3 -10,4 8,19 -4,8 8,35 -11,13 -20,-14 -9,4 -7,16 2,18 7,18 -8,9 -17,7 9,14 -6,9 2,7 -8,-5 -19,1 8,7 3,9 -32,17 15,7 4,7 9,3 5,-8 29,-3 -1,6 7,15 10,1 10,-4 18,4 14,-4 6,17 19,1 10,16 -3,5 -14,5 -10,-1 -4,4 15,13 2,12 -5,2 1,16 14,0 9,20 10,2 5,-5 8,1 7,-7 10,-2 7,-9 11,-4 18,15 3,21 27,11 27,-8 7,9 0,5 5,-4 16,7 -3,14 13,1 -1,-6 15,2 2,-8 9,2 2,8 14,4 9,18 4,-5 13,0 6,7 6,-12 1,-16 -9,-50 -11,-37 -28,-36 -2,-9 -5,0 -10,-8 12,-4 -5,-22 10,-44 -1,-19 -10,1 -3,-7 10,-5 3,-5 1,-55 -47,4 -12,-9 -4,-9 2,-9 -27,-36 -8,-22 16,-17 28,1 -4,-6 -10,3 -33,-2 -29,-13 -20,-4 -15,-12 -6,-9 -1,-7 3,-6 -5,-7 0,-18 -8,-12 -22,-13 -5,-9 -20,-2 -3,-6 -33,10 -13,11"],"KERALA":["7690,1025 8,-3 20,14 11,-13 -8,-35 4,-8 -8,-19 10,-4 5,3 8,-7 -12,-23 -1,-15 -12,-14 11,-13 -9,-14 10,-16 -1,-7 -16,-22 -55,61 -23,58 -4,31 -11,39 4,1 -5,-1 -25,61 -8,33 -13,31 -8,5 -7,22 -19,16 -11,15 -5,0 -33,75 24,-8 17,-16 14,-2 -5,-9 5,-4 -1,-8 8,0 9,-13 21,-10 8,-11 13,-2 11,5 0,-12 10,0 11,-11 9,1 1,-9 -4,-7 -15,-7 32,-17 -3,-9 -8,-7 19,-1 8,5 -2,-7 6,-9 -9,-14 17,-7 8,-9 -7,-18 -2,-18 1,-8"],"ANDHRA PRADESH":["7916,1302 -27,8 -14,-5 -13,-6 -3,-21 -18,-15 -11,4 -7,9 2,10 6,0 5,8 11,3 12,31 -15,3 -8,5 4,23 -20,-2 0,6 -8,9 0,14 -12,1 -3,9 -16,-4 -3,-10 -32,-14 1,8 -4,8 -10,-1 -15,4 -2,-6 -10,-7 -8,9 6,10 -11,10 2,7 -6,7 11,3 3,-14 14,-5 15,2 8,-12 3,4 -4,7 0,15 11,-1 -2,13 -7,5 -5,-6 -22,6 -2,-11 -11,1 -13,11 2,14 -9,4 -5,7 11,37 -11,2 4,11 19,-9 12,2 5,11 -3,9 2,6 -9,4 -3,11 0,19 5,3 -5,18 4,7 18,5 41,-7 14,-2 9,4 19,-7 9,2 9,15 15,6 14,-3 5,4 14,-7 18,11 -2,6 13,6 13,-3 5,2 1,28 4,6 16,1 3,4 34,11 16,-9 11,10 0,23 13,5 12,-5 1,-9 25,-11 3,15 -7,4 -17,2 22,17 26,-11 4,3 0,9 6,6 5,-3 18,4 2,9 8,0 4,9 -29,11 -11,12 -2,10 8,4 9,-5 2,7 9,6 10,-5 35,1 19,14 17,5 5,6 14,-2 8,-6 7,5 3,13 -4,2 7,18 -2,5 13,11 12,-16 -2,-9 18,6 4,11 16,-9 11,4 -6,6 2,9 -4,6 14,18 6,-4 21,12 -9,10 3,5 11,-6 2,7 18,7 10,-19 -1,8 4,3 10,-20 15,0 5,-6 13,4 10,-1 19,26 8,-3 3,7 8,3 6,-5 -41,-52 -20,-18 -2,-6 -47,-23 -24,-22 -7,-13 -19,-17 -62,-31 -22,-19 -7,-12 0,-6 11,-2 -5,-30 -60,-25 -32,3 -12,-6 -6,-7 -6,-24 -14,-12 0,-10 -7,-3 -11,-1 -6,16 -9,2 -14,-4 -22,-13 -7,-9 -4,-16 -9,-10 -8,-36 7,-27 9,-15 -7,-36 2,-19 10,-26 -2,-12 4,-10 -6,-7 -13,0 -4,5 -9,-18 -14,-4 -2,-8 -9,-2 -2,8 -15,-2 1,6 -13,-1 3,-14 -16,-7 -5,4 0,-5"],"TELANGANA":["7729,1641 -5,6 18,5 3,10 -2,10 5,7 -2,9 4,16 -4,7 -10,5 2,6 13,21 18,8 -25,7 1,11 21,28 -11,9 5,3 -4,11 4,8 -5,1 -3,8 6,8 2,10 14,1 -1,11 6,1 5,13 11,3 -11,7 -4,16 6,11 0,12 8,4 10,-7 13,-3 4,19 10,5 -3,21 6,2 2,7 -5,13 7,-3 5,-7 15,1 26,-6 2,-7 10,-3 -2,-11 16,-2 9,-7 6,13 12,-1 10,-8 27,11 20,-14 4,-7 -5,-24 -7,-6 8,-7 2,-16 -5,-4 21,-15 16,4 9,-11 8,2 19,-11 7,-8 5,-27 9,4 2,-7 11,3 -1,-12 5,-26 6,1 -2,-7 -9,5 -8,-4 2,-10 11,-12 29,-11 -4,-9 -8,0 -2,-9 -18,-4 -5,3 -6,-6 0,-9 -4,-3 -26,11 -22,-17 17,-2 7,-4 -3,-15 -25,11 -1,9 -12,5 -13,-5 0,-23 -11,-10 -16,9 -34,-11 -3,-4 -16,-1 -4,-6 -1,-28 -5,-2 -13,3 -13,-6 2,-6 -18,-11 -14,7 -5,-4 -14,3 -15,-6 -9,-15 -9,-2 -19,7 -9,-4 -14,2 -15,4 -1,29 9,12"],"MAHARASHTRA":["7432,1655 0,-22 5,-7 11,-1 0,-10 -11,-7 9,-4 -11,-28 -11,-2 -3,4 -9,-6 0,-7 -13,-4 -5,13 -25,-1 -10,18 -8,3 -14,42 -2,26 -7,27 1,23 -7,15 2,5 -6,6 0,20 -21,54 0,12 6,2 -12,9 -2,11 4,8 -7,16 1,10 -7,11 4,14 -5,8 1,17 -15,54 1,9 7,4 -2,10 16,16 9,-2 0,-8 18,-4 11,3 5,9 12,-1 -2,19 7,11 0,8 -6,4 6,10 14,-9 4,-7 9,0 10,6 3,11 5,-1 2,12 -5,9 -22,22 15,2 0,10 12,3 2,10 9,5 27,5 -4,6 -12,1 -32,-5 -3,12 7,7 -6,5 0,8 33,11 13,-2 15,10 2,-7 7,-5 -2,-18 8,-7 20,-4 8,1 19,-6 6,-11 10,-5 17,-3 72,-1 6,-12 1,-17 21,0 10,7 1,4 13,-1 4,10 -4,5 16,13 0,10 8,5 4,-1 10,9 6,2 15,-2 7,7 20,1 6,-7 4,-17 -13,2 4,-18 31,4 8,-3 15,4 19,13 12,4 8,-2 1,-7 8,3 7,-4 32,1 2,9 30,6 1,7 27,-5 4,-13 20,6 18,-8 15,3 5,6 15,1 15,-18 20,-12 4,1 -5,-10 -15,-5 -2,-8 2,-17 9,0 3,-26 -6,-9 10,1 -3,-20 4,-6 -23,-9 3,-10 8,0 4,-4 -2,-16 -6,-11 8,-1 1,-6 11,-6 4,-8 19,-10 -5,-16 -10,-7 -14,2 -3,9 -10,-6 -9,-15 -6,-5 -6,-20 8,-9 -8,-8 1,-5 -16,-4 -21,15 5,4 -2,16 -8,7 7,6 5,24 -4,7 -13,11 -7,3 -27,-11 -10,8 -12,1 -6,-13 -9,7 -16,2 2,11 -10,3 -2,7 -26,6 -15,-1 -5,7 -7,3 5,-13 -2,-7 -6,-2 3,-21 -10,-5 -4,-19 -13,3 -10,7 -8,-4 0,-12 -6,-11 4,-16 11,-7 -11,-3 -5,-13 -6,-1 1,-11 -14,-1 -2,-10 -6,-8 3,-8 -8,-3 -6,4 0,9 -9,5 -6,-2 -20,-27 -11,4 -3,-7 3,-8 -4,-3 1,-9 -14,-4 -4,2 5,-7 -8,-5 -2,-10 -17,8 -3,-10 -16,-6 0,-13 4,-3 1,-13 -15,6 -30,-5 -4,8 -8,-3 -18,11 -6,-10 3,-7 5,-4 -2,-10 4,-5 0,-14 -20,1 -19,-3 -2,-10 -8,-2 -9,11 -19,-9 2,-9 -22,-5 -7,-14 -6,-3 -3,9"]};
const SFILL: Record<string, string[]> = {'KARNATAKA':['#FBE3DF','#7A1912'],'TAMIL NADU':['#DDF1E5','#0F4D2E'],'KERALA':['#D8EEF5','#08465A'],'ANDHRA PRADESH':['#ECE3F7','#42246B'],'TELANGANA':['#F8E0EC','#6B1D47'],'MAHARASHTRA':['#F7EBD3','#5A3A00']};


// ---- content, ported verbatim from the HTML (names, coordinates, quests, colours) ----
const IN = (n: number) => n.toLocaleString('en-IN');
const r1 = (x: number) => Math.round(x * 10) / 10;
const fmt = (x: number) => String(+x.toFixed(2));
// South India: km east / south of 77.5E 13N. Gujarat: km east / south of 68E 24.8N (as in the two source tools)
const llS = (lo: number, la: number): any => ({ x: (lo - 77.5) * 108.15, y: (13 - la) * 111.2 });
const llG = (lo: number, la: number): any => ({ x: (lo - 68) * 102.7, y: (24.8 - la) * 111.2 });
const mkS = (n: string, la: number, lo: number): any => { const p = llS(lo, la); p.n = n; return p; };
const CITY: any[] = [mkS('Mangaluru', 12.91, 74.86), mkS('Bengaluru', 12.97, 77.59), mkS('Mysuru', 12.3, 76.64), mkS('Chennai', 13.08, 80.27), mkS('Coimbatore', 11.02, 76.96), mkS('Madurai', 9.93, 78.12), mkS('Kochi', 9.93, 76.27), mkS('Tirupati', 13.63, 79.42), mkS('Hyderabad', 17.38, 78.48)];
const gS = (n: string): any => CITY.filter((c) => c.n === n)[0];
const STATES_S: any[] = [['KARNATAKA', 75.7, 14.6], ['TAMIL NADU', 78.7, 11.3], ['KERALA', 75.9, 10.3], ['ANDHRA PRADESH', 79.3, 15.6], ['TELANGANA', 79.4, 18], ['MAHARASHTRA', 75.5, 18.4]].map((a: any) => { const p = llS(a[1], a[2]); p.n = a[0]; return p; });
const GC: any[] = [
  { id: 'AMD', n: 'Ahmedabad', la: 23.03, lo: 72.58, l: [0, 21, 'middle'] },
  { id: 'VAD', n: 'Vadodara', la: 22.31, lo: 73.18, l: [13, 0, 'start'] },
  { id: 'SUR', n: 'Surat', la: 21.17, lo: 72.83, l: [13, 0, 'start'] },
  { id: 'RJK', n: 'Rajkot', la: 22.3, lo: 70.8, l: [0, 21, 'middle'] },
  { id: 'BHJ', n: 'Bhuj', la: 23.25, lo: 69.67, l: [0, -18, 'middle'] },
];
GC.forEach((c) => { const p = llG(c.lo, c.la); c.x = p.x; c.y = p.y; });
const STATES_G: any[] = [['RAJASTHAN', 73.8, 26.3], ['MADHYA PRADESH', 76.6, 23.4], ['MAHARASHTRA', 75, 20]].map((a: any) => { const p = llG(a[1], a[2]); p.n = a[0]; return p; });
const SCOL: Record<string, string> = { 'KARNATAKA': '#B3261E', 'TAMIL NADU': '#1E7A4C', 'KERALA': '#0E6E8C', 'ANDHRA PRADESH': '#6A3FA0', 'TELANGANA': '#A0306E', 'MAHARASHTRA': '#8A5A00', 'RAJASTHAN': '#B4471C', 'MADHYA PRADESH': '#1F5FA8' };
const C = (id: string): any => GC.filter((c) => c.id === id)[0];
const off = (a: any, b: any) => {
  const r = Math.PI / 180, R = 6371, dl = (b.la - a.la) * r, dn = (b.lo - a.lo) * r;
  const h = Math.pow(Math.sin(dl / 2), 2) + Math.cos(a.la * r) * Math.cos(b.la * r) * Math.pow(Math.sin(dn / 2), 2);
  return Math.round((2 * R * Math.asin(Math.sqrt(h))) / 10) * 10;
};
const SCALES = [50, 100, 200], RFS = [60, 100, 30];
// the five Gujarat quests: k = kind, s = scale, l = the two cities, a = the answer, u = answer unit (TX key); the texts are TX q<n>_q / q<n>_h / q<n>_ok
const QS: any[] = [
  { k: 'num', s: 50, l: ['AMD', 'VAD'], a: 100, u: 'u_km' },
  { k: 'num', s: 100, l: ['AMD', 'RJK'], a: 200, u: 'u_km' },
  { k: 'flag', s: 50, a: 2, u: 'u_cm' },
  { k: 'free', s: 50, l: ['AMD', 'SUR'], free: 1, a: 2.1, u: 'u_cm' },
  { k: 'scale', s: 100, l: ['AMD', 'BHJ'], a: 100, u: 'u_kmcm' },
];
const SOUTH = ['predict', 'measure', 'connect', 'change', 'turn'];
const REG: any = { S: { CW: 12, CH: 13, pj: llS }, G: { CW: 13.2, CH: 10.9, pj: llG } };
const COL: any = { sea: '#DCEAF7', grid: '#C3D6EA', land: '#FFFFFF', fx: '#E4E5EC', fxs: '#CDD0DC', br: '#C3C6DE', coast: '#9EA3C4', gj: '#FFEBDC', gjs: '#FF9F5A', ink: '#1E2040', muted: '#666985', pri: '#4A4DC9', priInk: '#3A3DB0', acc: '#FF7212', accInk: '#C24716', g1: '#2F6FB3', sea2: '#3F6E9E' };
const mid = (a: any, b: any) => ({ cx: (a.x + b.x) / 2, cy: (a.y + b.y) / 2 });
const PEN = llS(77.4, 11.5);
const fresh = (): any => {
  const A = gS('Bengaluru'), B = gS('Chennai');
  return {
    stage: 'predict', A, B, ruler: false, drag: false, snapped: false, L: 0, V: { K: 100, cx: -54, cy: -95 }, Kt: 100,
    guess: null, typed: '', meas: 0, measDone: false, nlv: 0, connDone: false, log: [60], turnDone: false, turnRes: null, turnCm: '', turnKm: 0,
    ga: null, gb: null, rev: false, road: false, rub: null, q: { link: 0, calc: 0, scales: 0, road: 0 }, tried: [50], qi: 0, won: [], flag: 0, solved: false,
    fb: null, hintN: 0, hCount: 0, kc: null,
  };
};

// ---- text helpers: the HTML put <b>/<br> into strings and ran one nbsp pass over the panel; here the same markup is turned into elements ----
const NBJ = /(\d) (cm|km|सेमी|किमी|સેમી|કિમી)(?![\p{L}\p{M}\d_])/gu;
const nb = (s: string) => s.replace(NBJ, '$1 $2');
function R(s: string): React.ReactNode[] {
  const out: React.ReactNode[] = [];
  const re = /<b>(.*?)<\/b>|<br class="pb">|<br>/g;
  let m: RegExpExecArray | null, last = 0, i = 0;
  while ((m = re.exec(s))) {
    if (m.index > last) out.push(nb(s.slice(last, m.index)));
    out.push(m[0] === '<br>' ? <br key={i++} /> : m[0] === '<br class="pb">' ? <br key={i++} className="pb" /> : <b key={i++}>{nb(m[1])}</b>);
    last = m.index + m[0].length;
  }
  if (last < s.length) out.push(nb(s.slice(last)));
  return out;
}

// ---- the board is drawn by the HTML's string builders (ported verbatim); this turns their SVG text into React elements (no innerHTML) ----
const attrName = (n: string) => (n === 'class' ? 'className' : /^(aria|data)-/.test(n) || n.indexOf(':') >= 0 ? n : n.replace(/-([a-z])/g, (_m, c) => c.toUpperCase()));
function svgNodes(str: string): React.ReactNode[] {
  if (!str) return [];
  const doc = new DOMParser().parseFromString('<svg xmlns="http://www.w3.org/2000/svg">' + str + '</svg>', 'image/svg+xml');
  const conv = (n: Node, k: string): React.ReactNode => {
    if (n.nodeType === 3) return n.textContent;
    const el = n as Element;
    const p: any = { key: k };
    Array.from(el.attributes).forEach((a) => {
      if (a.name === 'style') {
        const o: any = {};
        a.value.split(';').filter(Boolean).forEach((d) => { const j = d.indexOf(':'); o[d.slice(0, j).trim().replace(/-([a-z])/g, (_m, c) => c.toUpperCase())] = d.slice(j + 1).trim(); });
        p.style = o;
      } else p[attrName(a.name)] = a.value;
    });
    return React.createElement(el.tagName, p, ...Array.from(el.childNodes).map((c, i) => conv(c, k + '.' + i)));
  };
  return Array.from(doc.documentElement.childNodes).map((c, i) => conv(c, 'n' + i));
}
const xe = (s: string) => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;');
// text measuring for the label placement (the HTML's est())
let MCX: CanvasRenderingContext2D | null = null;
const est = (s: string, fs: number, w?: number) => {
  if (!MCX) MCX = document.createElement('canvas').getContext('2d');
  (MCX as CanvasRenderingContext2D).font = (w || 600) + ' ' + fs.toFixed(1) + 'px ' + FONT;
  return (MCX as CanvasRenderingContext2D).measureText(s).width;
};

// ---- the HTML's map projection / outline decoding ----
const GEOC: any = {};
function geo(key: string): any {
  if (GEOC[key]) return GEOC[key];
  const pj = REG[key].pj;
  const path = (list: string[], close: number) => list.map((s) => { let x = 0, y = 0; return s.split(' ').map((t, i) => { const p = t.split(','); x = i ? x + +p[0] : +p[0]; y = i ? y + +p[1] : +p[1]; const q = pj(x / 100, y / 100); return (i ? 'L' : 'M') + q.x.toFixed(1) + ' ' + q.y.toFixed(1); }).join('') + (close ? 'Z' : ''); }).join('');
  const o: any = { IN: path(GEO.IN, 1), GJ: path(GEO.GJ, 1), FX: path(GEO.FX, 1), BR: path(GEO.BR, 0), ST: {} };
  if (key === 'S') for (const n in SST) o.ST[n] = path(SST[n], 1);
  return (GEOC[key] = o);
}

// ---- the right panel fit: the HTML's fitZoom / fitZoom0 (tight class, zoom-down branch, answer box measured at 9 digits) ----
function fitZoom0(p: HTMLElement, roomy: boolean) {
  const w = p.firstElementChild as HTMLElement | null;
  if (!w) return;
  const zs = (z: number) => ((w.style as any).zoom = String(z));
  p.style.paddingBottom = ''; zs(1); p.classList.remove('tight');
  const cz: any = (window as any).CSS;
  if (!p.clientHeight || !roomy || !(cz && cz.supports && cz.supports('zoom', '1.5'))) return;
  const over = () => p.scrollHeight > p.clientHeight + 1 || p.scrollWidth > p.clientWidth + 1 || Array.prototype.some.call(w.querySelectorAll('*'), (e: any) => e.scrollWidth > e.clientWidth + 1);
  if (over()) p.classList.add('tight');
  if (over()) {
    // too long at 1x: zoom down, but never so far that the smallest text drops under 12px
    let mn = 99;
    w.querySelectorAll('*').forEach((e: any) => { if (Array.prototype.some.call(e.childNodes, (n: any) => n.nodeType === 3 && n.textContent.trim())) mn = Math.min(mn, parseFloat(getComputedStyle(e).fontSize) || 99); });
    let zl = Math.min(1, 12 / mn), zh = 1;
    zs(zl);
    if (!over()) { for (let j = 0; j < 8; j++) { const zm = (zl + zh) / 2; zs(zm); if (over()) zh = zm; else zl = zm; } }
    zs(zl);
    return;
  }
  p.style.paddingBottom = (parseFloat(getComputedStyle(p).paddingBottom) || 0) + (1 - PANEL_FILL) * p.clientHeight + 'px';
  let lo = 1, hi = 2;
  if (!over()) {
    zs(hi);
    if (over()) { for (let i = 0; i < 9; i++) { const m = (lo + hi) / 2; zs(m); if (over()) hi = m; else lo = m; } zs(lo); }
  }
  p.style.paddingBottom = '';
}
function fitPanelHtml(p: HTMLElement, roomy: boolean) {
  // measure with room for 8 digits in the answer box, so it can grow as the child types
  const vi = p.querySelector('#valIn') as HTMLInputElement | null;
  const vs = vi ? vi.size : 0;
  if (vi) { vi.size = Math.max(vs, 9); vi.style.flexShrink = '0'; }
  fitZoom0(p, roomy);
  if (vi) { vi.size = vs; vi.style.flexShrink = ''; }
}
function useFitHtml(sig: string, roomy: boolean) {
  const ref = useRef<HTMLElement | null>(null);
  const run = useRef<() => void>(() => {});
  run.current = () => { if (ref.current) fitPanelHtml(ref.current, roomy); };
  useEffect(() => { run.current(); }, [sig, roomy]);
  useEffect(() => {
    const p = ref.current;
    if (!p || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => run.current());
    ro.observe(p);
    return () => ro.disconnect();
  }, []);
  return ref;
}

// ---- every visible string, three languages. en = the HTML text; ids, keys and digits stay canonical; {x} = a value filled in by t() ----
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  // ---- step strip + titles ----
  step1: { en: "Predict", hi: "अनुमान", gu: "અંદાજ" },
  step2: { en: "Measure", hi: "नापो", gu: "માપો" },
  step3: { en: "Connect", hi: "जोड़ो", gu: "જોડો" },
  step4: { en: "Change scale", hi: "स्केल बदलो", gu: "સ્કેલ બદલો" },
  step5: { en: "Your turn", hi: "तुम्हारी बारी", gu: "તમારો વારો" },
  step6: { en: "Gujarat", hi: "गुजरात", gu: "ગુજરાત" },
  title1: { en: "Predict", hi: "अनुमान लगाओ", gu: "અંદાજ લગાવો" },
  title2: { en: "Measure", hi: "नापो", gu: "માપો" },
  title3: { en: "Connect the scale", hi: "स्केल को जोड़ो", gu: "સ્કેલ જોડો" },
  title4: { en: "Change the scale", hi: "स्केल बदलो", gu: "સ્કેલ બદલો" },
  title5: { en: "Your turn", hi: "तुम्हारी बारी", gu: "તમારો વારો" },
  title6: { en: "Gujarat Map Explorer", hi: "गुजरात नक्शा एक्सप्लोरर", gu: "ગુજરાત નકશા એક્સપ્લોરર" },
  u_km: { en: "km", hi: "किमी", gu: "કિમી" },
  u_cm: { en: "cm", hi: "सेमी", gu: "સેમી" },
  u_kmcm: { en: "km per cm", hi: "किमी प्रति सेमी", gu: "કિમી પ્રતિ સેમી" },
  // ---- the five Gujarat quests ----
  q1_q: { en: "You travel from Ahmedabad to Vadodara. The ruler reads 2 cm and the scale is 1 cm = 50 km. How many <b>km</b> is the real trip?", hi: "तुम Ahmedabad से Vadodara जाते हो। रूलर 2 सेमी पढ़ता है और स्केल 1 सेमी = 50 किमी है। असली यात्रा कितने <b>किमी</b> की है?", gu: "તમે Ahmedabad થી Vadodara જાઓ છો. રૂલર 2 સેમી વાંચે છે અને સ્કેલ 1 સેમી = 50 કિમી છે. સાચી મુસાફરી કેટલા <b>કિમી</b> ની છે?" },
  q1_h: { en: "1 cm stands for 50 km, so multiply 2 by 50.", hi: "1 सेमी का मतलब 50 किमी है, इसलिए 2 को 50 से गुणा करो।", gu: "1 સેમી એટલે 50 કિમી, તેથી 2 ને 50 વડે ગુણો." },
  q1_ok: { en: "2 cm × 50 = 100 km.", hi: "2 सेमी × 50 = 100 किमी।", gu: "2 સેમી × 50 = 100 કિમી." },
  q2_q: { en: "Now Ahmedabad to Rajkot on a map with 1 cm = 100 km. Read the ruler. How many <b>km</b>?", hi: "अब 1 सेमी = 100 किमी वाले नक्शे पर Ahmedabad से Rajkot। रूलर पढ़ो। कितने <b>किमी</b>?", gu: "હવે 1 સેમી = 100 કિમી વાળા નકશા પર Ahmedabad થી Rajkot. રૂલર વાંચો. કેટલા <b>કિમી</b>?" },
  q2_h: { en: "Ruler reading × 100.", hi: "रूलर की रीडिंग × 100।", gu: "રૂલરનું માપ × 100." },
  q2_ok: { en: "2 cm × 100 = 200 km.", hi: "2 सेमी × 100 = 200 किमी।", gu: "2 સેમી × 100 = 200 કિમી." },
  q3_q: { en: "A kite festival stall is <b>100 km</b> straight north of Ahmedabad. Scale: 1 cm = 50 km. Drag the flag up to the right spot.", hi: "पतंग उत्सव का एक स्टॉल Ahmedabad से सीधे उत्तर में <b>100 किमी</b> दूर है। स्केल: 1 सेमी = 50 किमी। झंडे को ऊपर खींचकर सही जगह पर रखो।", gu: "પતંગ ઉત્સવનો એક સ્ટૉલ Ahmedabad થી સીધો ઉત્તરમાં <b>100 કિમી</b> દૂર છે. સ્કેલ: 1 સેમી = 50 કિમી. ધ્વજને ઉપર ખેંચીને સાચી જગ્યાએ મૂકો." },
  q3_h: { en: "How many 50s make 100? Divide 100 by 50 to get the cm.", hi: "100 में कितने 50 आते हैं? सेमी पाने के लिए 100 को 50 से भाग दो।", gu: "100 માં કેટલા 50 આવે? સેમી મેળવવા 100 ને 50 વડે ભાગો." },
  q3_ok: { en: "100 ÷ 50 = 2 cm.", hi: "100 ÷ 50 = 2 सेमी।", gu: "100 ÷ 50 = 2 સેમી." },
  q4_q: { en: "Ahmedabad to Surat is <b>4.2 cm</b> at 1 cm = 50 km. Tap the scale <b>1 cm = 100 km</b>. How many cm is it now?", hi: "1 सेमी = 50 किमी पर Ahmedabad से Surat <b>4.2 सेमी</b> है। स्केल <b>1 सेमी = 100 किमी</b> पर टैप करो। अब यह कितने सेमी है?", gu: "1 સેમી = 50 કિમી પર Ahmedabad થી Surat <b>4.2 સેમી</b> છે. સ્કેલ <b>1 સેમી = 100 કિમી</b> પર ટૅપ કરો. હવે તે કેટલા સેમી છે?" },
  q4_h: { en: "First find the real km: 4.2 × 50. Then divide by 100.", hi: "पहले असली किमी निकालो: 4.2 × 50। फिर 100 से भाग दो।", gu: "પહેલાં સાચા કિમી શોધો: 4.2 × 50. પછી 100 વડે ભાગો." },
  q4_ok: { en: "4.2 × 50 = 210 km, and 210 ÷ 100 = 2.1 cm.", hi: "4.2 × 50 = 210 किमी, और 210 ÷ 100 = 2.1 सेमी।", gu: "4.2 × 50 = 210 કિમી, અને 210 ÷ 100 = 2.1 સેમી." },
  q5_q: { en: "On a secret map, Ahmedabad to Bhuj measures <b>3 cm</b>. In real life it is <b>300 km</b>. What is the scale: 1 cm = how many km?", hi: "एक गुप्त नक्शे पर Ahmedabad से Bhuj <b>3 सेमी</b> नापा जाता है। असल में यह <b>300 किमी</b> है। स्केल क्या है: 1 सेमी = कितने किमी?", gu: "એક ગુપ્ત નકશા પર Ahmedabad થી Bhuj <b>3 સેમી</b> મપાય છે. સાચે તે <b>300 કિમી</b> છે. સ્કેલ શું છે: 1 સેમી = કેટલા કિમી?" },
  q5_h: { en: "Real km ÷ map cm: 300 ÷ 3.", hi: "असली किमी ÷ नक्शे के सेमी: 300 ÷ 3।", gu: "સાચા કિમી ÷ નકશાના સેમી: 300 ÷ 3." },
  q5_ok: { en: "300 ÷ 3 = 100, so 1 cm = 100 km.", hi: "300 ÷ 3 = 100, इसलिए 1 सेमी = 100 किमी।", gu: "300 ÷ 3 = 100, તેથી 1 સેમી = 100 કિમી." },
  // ---- feedback lines ----
  w_typekm: { en: "Type a number of km. A rough guess is fine.", hi: "किमी की एक संख्या लिखो। मोटा-मोटा अंदाज़ा भी चलेगा।", gu: "કિમીની એક સંખ્યા લખો. આશરે અંદાજ પણ ચાલશે." },
  f_guess: { en: "You guessed {v} km. Now let's measure on the map.", hi: "तुमने {v} किमी का अनुमान लगाया। अब नक्शे पर नापते हैं।", gu: "તમે {v} કિમીનો અંદાજ લગાવ્યો. હવે નકશા પર માપીએ." },
  w_dragruler: { en: "First drag the ruler all the way onto Chennai.", hi: "पहले रूलर को खींचकर पूरा Chennai तक ले जाओ।", gu: "પહેલાં રૂલરને ખેંચીને છેક Chennai સુધી લઈ જાઓ." },
  w_typeans: { en: "Type your answer in km.", hi: "अपना उत्तर किमी में लिखो।", gu: "તમારો જવાબ કિમીમાં લખો." },
  f_turnok: { en: "Yes! {r}.", hi: "हाँ! {r}।", gu: "હા! {r}." },
  turnres: { en: "{c} cm × 60 ≈ {k} km", hi: "{c} सेमी × 60 ≈ {k} किमी", gu: "{c} સેમી × 60 ≈ {k} કિમી" },
  w_turnno: { en: "Not yet. Hint: ground distance = map distance × 60. What does your ruler read?", hi: "अभी नहीं। संकेत: असली दूरी = नक्शे की दूरी × 60। तुम्हारा रूलर कितना पढ़ता है?", gu: "હજી નહીં. સંકેત: સાચું અંતર = નકશાનું અંતર × 60. તમારું રૂલર કેટલું વાંચે છે?" },
  w_typefirst: { en: "Type a number first.", hi: "पहले एक संख्या लिखो।", gu: "પહેલાં એક સંખ્યા લખો." },
  f_gxok: { en: "<b>{c} cm × {k} = {d} km</b>", hi: "<b>{c} सेमी × {k} = {d} किमी</b>", gu: "<b>{c} સેમી × {k} = {d} કિમી</b>" },
  w_nyet: { en: "Not yet. Try again.", hi: "अभी नहीं। फिर कोशिश करो।", gu: "હજી નહીં. ફરી પ્રયત્ન કરો." },
  f_gq: { en: "Shabash! {ok}", hi: "शाबाश! {ok}", gu: "શાબાશ! {ok}" },
  w_almost: { en: "Almost! Try again.", hi: "लगभग! फिर कोशिश करो।", gu: "લગભગ! ફરી પ્રયત્ન કરો." },
  f_meas: { en: "The ruler reads <b>{v} cm</b>.", hi: "रूलर <b>{v} सेमी</b> पढ़ता है।", gu: "રૂલર <b>{v} સેમી</b> વાંચે છે." },
  f_conn: { en: "<b>{c} cm × 60 = {k} km</b>, about {r} km. Your guess was {g} km.", hi: "<b>{c} सेमी × 60 = {k} किमी</b>, लगभग {r} किमी। तुम्हारा अनुमान {g} किमी था।", gu: "<b>{c} સેમી × 60 = {k} કિમી</b>, લગભગ {r} કિમી. તમારો અંદાજ {g} કિમી હતો." },
  rule: { en: "Ground distance = Map distance × Scale factor", hi: "असली दूरी = नक्शे की दूरी × स्केल गुणक", gu: "સાચું અંતર = નકશાનું અંતર × સ્કેલ ગુણક" },
  f_rf3: { en: "The map drawing changed every time, but the real distance stayed the same.", hi: "हर बार नक्शे का चित्र बदला, पर असली दूरी वही रही।", gu: "દરેક વખતે નકશાનું ચિત્ર બદલાયું, પણ સાચું અંતર એ જ રહ્યું." },
  f_link: { en: "<b>{a}</b> to <b>{b}</b>.", hi: "<b>{a}</b> से <b>{b}</b>।", gu: "<b>{a}</b> થી <b>{b}</b>." },
  f_sc1: { en: "Map: <b>{v} cm</b>. Real: <b>{d} km</b>.", hi: "नक्शा: <b>{v} सेमी</b>। असली: <b>{d} किमी</b>।", gu: "નકશો: <b>{v} સેમી</b>. સાચું: <b>{d} કિમી</b>." },
  f_sc3: { en: "Map: <b>{v}</b>. Real: still <b>{d} km</b>.", hi: "नक्शा: <b>{v}</b>। असली: अब भी <b>{d} किमी</b>।", gu: "નકશો: <b>{v}</b>. સાચું: હજી પણ <b>{d} કિમી</b>." },
  // ---- hints ----
  h_predict: { en: "RF 1 : 1,00,00,000 means 1 cm on the map is 100 km on the ground.", hi: "RF 1 : 1,00,00,000 का मतलब है नक्शे पर 1 सेमी ज़मीन पर 100 किमी है।", gu: "RF 1 : 1,00,00,000 એટલે નકશા પર 1 સેમી જમીન પર 100 કિમી." },
  h_measure: { en: "Drag the ruler's end from Bengaluru to Chennai. Arrow keys also work.", hi: "रूलर के सिरे को Bengaluru से Chennai तक खींचो। तीर वाली कुंजियाँ भी काम करती हैं।", gu: "રૂલરના છેડાને Bengaluru થી Chennai સુધી ખેંચો. તીરની કીઓ પણ ચાલે છે." },
  h_connect: { en: "Drag the marker to your map distance, {v} cm.", hi: "मार्कर को अपनी नक्शे की दूरी, {v} सेमी, तक खींचो।", gu: "માર્કરને તમારા નકશાના અંતર, {v} સેમી, સુધી ખેંચો." },
  h_change: { en: "Tap the other scales and watch the map.", hi: "दूसरे स्केल पर टैप करो और नक्शा देखो।", gu: "બીજા સ્કેલ પર ટૅપ કરો અને નકશો જુઓ." },
  h_turn: { en: "Ground distance = map distance × 60. What does your ruler read?", hi: "असली दूरी = नक्शे की दूरी × 60। तुम्हारा रूलर कितना पढ़ता है?", gu: "સાચું અંતર = નકશાનું અંતર × 60. તમારું રૂલર કેટલું વાંચે છે?" },
  h_gx1: { en: "Press on any city and drag the line to another city. Keys: arrows pick a city, Enter selects it.", hi: "किसी भी शहर पर दबाओ और रेखा को दूसरे शहर तक खींचो। कुंजियाँ: तीर शहर चुनते हैं, Enter उसे लेता है।", gu: "કોઈ પણ શહેર પર દબાવો અને રેખાને બીજા શહેર સુધી ખેંચો. કીઓ: તીર શહેર પસંદ કરે છે, Enter તેને લે છે." },
  h_gx2: { en: "Real distance = map distance × scale: {c} × {k}.", hi: "असली दूरी = नक्शे की दूरी × स्केल: {c} × {k}।", gu: "સાચું અંતર = નકશાનું અંતર × સ્કેલ: {c} × {k}." },
  h_gx3: { en: "Tap each scale: 1 cm = 50, 100 and 200 km. Watch the cm.", hi: "हर स्केल पर टैप करो: 1 सेमी = 50, 100 और 200 किमी। सेमी देखो।", gu: "દરેક સ્કેલ પર ટૅપ કરો: 1 સેમી = 50, 100 અને 200 કિમી. સેમી જુઓ." },
  // ---- the celebration recap ----
  r1: { en: "Bengaluru to Chennai: {c} cm × 60 = {k} km", hi: "Bengaluru से Chennai: {c} सेमी × 60 = {k} किमी", gu: "Bengaluru થી Chennai: {c} સેમી × 60 = {k} કિમી" },
  r2: { en: "Changing the RF changes the drawing, not the real distance", hi: "RF बदलने से चित्र बदलता है, असली दूरी नहीं", gu: "RF બદલવાથી ચિત્ર બદલાય છે, સાચું અંતર નહીં" },
  r3: { en: "Mangaluru to Chennai: {r}", hi: "Mangaluru से Chennai: {r}", gu: "Mangaluru થી Chennai: {r}" },
  r4: { en: "Gujarat quests won: {n} of {m}", hi: "जीते गए गुजरात क्वेस्ट: {m} में से {n}", gu: "જીતેલા ગુજરાત ક્વેસ્ટ: {m} માંથી {n}" },
  // ---- chrome, panel, board, celebration ----
  title: { en: "Map Scale Explorer", hi: "नक्शा स्केल एक्सप्लोरर", gu: "નકશા સ્કેલ એક્સપ્લોરર" },
  snd_on: { en: "Sound on", hi: "आवाज़ चालू", gu: "અવાજ ચાલુ" },
  snd_off: { en: "Sound off", hi: "आवाज़ बंद", gu: "અવાજ બંધ" },
  art_aria: { en: "A map of India with a ruler from Bengaluru to Chennai", hi: "Bengaluru से Chennai तक रूलर के साथ भारत का नक्शा", gu: "Bengaluru થી Chennai સુધી રૂલર સાથે ભારતનો નકશો" },
  tag: { en: "Measure in cm. Find the real km.", hi: "सेमी में नापो। असली किमी निकालो।", gu: "સેમીમાં માપો. સાચા કિમી શોધો." },
  start: { en: "Start", hi: "शुरू करो", gu: "શરૂ કરો" },
  board_aria: { en: "Map drawn to scale with a ruler", hi: "रूलर के साथ स्केल पर बना नक्शा", gu: "રૂલર સાથે સ્કેલ પર દોરેલો નકશો" },
  next: { en: "Next", hi: "आगे", gu: "આગળ" },
  finish: { en: "Finish", hi: "समाप्त करो", gu: "પૂર્ણ કરો" },
  finished: { en: "Finished \u2713", hi: "समाप्त \u2713", gu: "પૂર્ણ \u2713" },
  hint: { en: "Hint", hi: "संकेत", gu: "સંકેત" },
  check: { en: "Check", hi: "जाँचो", gu: "તપાસો" },
  reset: { en: "Reset", hi: "फिर से", gu: "ફરીથી" },
  quests_aria: { en: "Quests", hi: "क्वेस्ट", gu: "ક્વેસ્ટ" },
  c_well: { en: "Well done!", hi: "शाबाश!", gu: "શાબાશ!" },
  c_sub: { en: "You finished all 6 steps", hi: "तुमने सभी 6 चरण पूरे किए", gu: "તમે બધા 6 પગલાં પૂરા કર્યા" },
  c_msg: { en: "Ground distance = map distance × scale factor", hi: "असली दूरी = नक्शे की दूरी × स्केल", gu: "સાચું અંતર = નકશાનું અંતર × સ્કેલ" },
  c_tag: { en: "A map scale measures the straight line, not the road.", hi: "नक्शे का स्केल सीधी रेखा नापता है, सड़क नहीं।", gu: "નકશાનો સ્કેલ સીધી રેખા માપે છે, રસ્તો નહીં." },
  kick: { en: "Step {g} of 6: {name}", hi: "6 में से चरण {g}: {name}", gu: "6 માંથી પગલું {g}: {name}" },
  p_predict: { en: "This map of South India is drawn at <b>RF 1 : 1,00,00,000</b>. How far apart are <b>Bengaluru</b> and <b>Chennai</b> in real life? Make a guess.", hi: "दक्षिण भारत का यह नक्शा <b>RF 1 : 1,00,00,000</b> पर बना है। असली ज़िंदगी में <b>Bengaluru</b> और <b>Chennai</b> के बीच कितनी दूरी है? अनुमान लगाओ।", gu: "દક્ષિણ ભારતનો આ નકશો <b>RF 1 : 1,00,00,000</b> પર દોરેલો છે. સાચા જીવનમાં <b>Bengaluru</b> અને <b>Chennai</b> વચ્ચે કેટલું અંતર છે? અંદાજ લગાવો." },
  p_measure: { en: "Drag the ruler's end from Bengaluru to Chennai (arrow keys also work).", hi: "रूलर का सिरा Bengaluru से Chennai तक खींचो (तीर वाली कुंजियाँ भी चलती हैं)।", gu: "રૂલરનો છેડો Bengaluru થી Chennai સુધી ખેંચો (ઍરો કી પણ ચાલે છે)." },
  p_connect: { en: "RF 1 : 60,00,000 means 1 cm on the map is 60,00,000 cm = <b>60 km</b> on the ground. Drag the marker to your map distance, <b>{v} cm</b>.", hi: "RF 1 : 60,00,000 का मतलब है नक्शे पर 1 सेमी = ज़मीन पर 60,00,000 सेमी = <b>60 किमी</b>। मार्कर को अपनी नक्शे की दूरी, <b>{v} सेमी</b>, तक खींचो।", gu: "RF 1 : 60,00,000 નો અર્થ છે નકશા પર 1 સેમી = જમીન પર 60,00,000 સેમી = <b>60 કિમી</b>. માર્કરને તમારા નકશાના અંતર, <b>{v} સેમી</b>, સુધી ખેંચો." },
  p_change: { en: "The two cities stay the same distance apart in real life. Tap the other scales and watch the map.", hi: "असली ज़िंदगी में दोनों शहरों की दूरी वही रहती है। दूसरे स्केल पर टैप करो और नक्शा देखो।", gu: "સાચા જીવનમાં બંને શહેરો વચ્ચેનું અંતર એટલું જ રહે છે. બીજા સ્કેલ પર ટૅપ કરો અને નકશો જુઓ." },
  rf_line: { en: "ruler {a} cm → real about {b} km", hi: "रूलर {a} सेमी → असली लगभग {b} किमी", gu: "રૂલર {a} સેમી → સાચું લગભગ {b} કિમી" },
  p_turn: { en: "At RF 1 : 60,00,000, drag the ruler from <b>Mangaluru</b> to <b>Chennai</b>. Then type the real distance.", hi: "RF 1 : 60,00,000 पर रूलर को <b>Mangaluru</b> से <b>Chennai</b> तक खींचो। फिर असली दूरी लिखो।", gu: "RF 1 : 60,00,000 પર રૂલરને <b>Mangaluru</b> થી <b>Chennai</b> સુધી ખેંચો. પછી સાચું અંતર લખો." },
  gx_task: { en: "Task {n} of 3:", hi: "3 में से काम {n}:", gu: "3 માંથી કાર્ય {n}:" },
  gx_t1: { en: "Pick <b>any two cities</b>. Drag a line from one to the other.", hi: "<b>कोई भी दो शहर</b> चुनो। एक से दूसरे तक रेखा खींचो।", gu: "<b>કોઈપણ બે શહેરો</b> પસંદ કરો. એકથી બીજા સુધી રેખા ખેંચો." },
  gx_t2: { en: "Type the real distance.", hi: "असली दूरी लिखो।", gu: "સાચું અંતર લખો." },
  gx_t3: { en: "Try 3 scales.", hi: "3 स्केल आज़माओ।", gu: "3 સ્કેલ અજમાવો." },
  q_head: { en: "Quest {n} of {m}", hi: "{m} में से क्वेस्ट {n}", gu: "{m} માંથી ક્વેસ્ટ {n}" },
  q_dflt_flag: { en: "Drag the flag up the dotted line. Arrow keys also work.", hi: "झंडे को बिंदीदार रेखा पर ऊपर खींचो। तीर वाली कुंजियाँ भी चलती हैं।", gu: "ધ્વજને ટપકાંવાળી રેખા પર ઉપર ખેંચો. ઍરો કી પણ ચાલે છે." },
  q_dflt: { en: "Read the ruler, then work it out. You can do it!", hi: "रूलर पढ़ो, फिर निकालो। तुम कर सकते हो!", gu: "રૂલર વાંચો, પછી શોધો. તમે કરી શકો છો!" },
  qdone: { en: "Quests complete!", hi: "क्वेस्ट पूरे!", gu: "ક્વેસ્ટ પૂરા!" },
  qdone_p: { en: "You won <b>{n} of {m}</b> quests. Now you can turn map cm into real km, and real km into map cm, for any city in Gujarat.", hi: "तुमने <b>{m} में से {n}</b> क्वेस्ट जीते। अब तुम गुजरात के किसी भी शहर के लिए नक्शे के सेमी को असली किमी में और असली किमी को नक्शे के सेमी में बदल सकते हो।", gu: "તમે <b>{m} માંથી {n}</b> ક્વેસ્ટ જીત્યા. હવે તમે ગુજરાતના કોઈપણ શહેર માટે નકશાના સેમીને સાચા કિમીમાં અને સાચા કિમીને નકશાના સેમીમાં બદલી શકો છો." },
  qdone_fin: { en: "Finished. Press Reset to play again.", hi: "पूरा हुआ। दोबारा खेलने के लिए ‘फिर से’ दबाओ।", gu: "પૂર્ણ થયું. ફરી રમવા માટે ‘ફરીથી’ દબાવો." },
  read_map: { en: "Map distance: {v} cm", hi: "नक्शे की दूरी: {v} सेमी", gu: "નકશાનું અંતર: {v} સેમી" },
  read_mark: { en: "Marker: {v} cm", hi: "मार्कर: {v} सेमी", gu: "માર્કર: {v} સેમી" },
  entry_aria: { en: "Your answer in {unit}", hi: "{unit} में तुम्हारा उत्तर", gu: "{unit} માં તમારો જવાબ" },
  b_lock: { en: "Lock my guess", hi: "अनुमान पक्का करो", gu: "અંદાજ પાક્કો કરો" },
  b_flag: { en: "Plant the flag!", hi: "झंडा गाड़ो!", gu: "ધ્વજ લગાવો!" },
  hint_lbl: { en: "Hint:", hi: "संकेत:", gu: "સંકેત:" },
  eq_map: { en: "Map<br>distance", hi: "नक्शे की<br>दूरी", gu: "નકશાનું<br>અંતર" },
  eq_scale: { en: "Scale", hi: "स्केल", gu: "સ્કેલ" },
  eq_real: { en: "Real<br>distance", hi: "असली<br>दूरी", gu: "સાચું<br>અંતર" },
  eq_per: { en: "km<br class=\"pb\"> per cm", hi: "किमी<br class=\"pb\"> प्रति सेमी", gu: "કિમી<br class=\"pb\"> પ્રતિ સેમી" },
  eq_flag: { en: "from Ahmedabad,<br class=\"pb\"> going north", hi: "Ahmedabad से,<br class=\"pb\"> उत्तर की ओर", gu: "Ahmedabad થી,<br class=\"pb\"> ઉત્તર તરફ" },
  eq_ruler: { en: "Ruler reads {v} cm", hi: "रूलर पर {v} सेमी", gu: "રૂલર પર {v} સેમી" },
  eq_at: { en: "at 1 cm = {k} km", hi: "1 सेमी = {k} किमी पर", gu: "1 સેમી = {k} કિમી પર" },
  eq_work: { en: "you work<br>it out", hi: "तुम<br>निकालो", gu: "તમે<br>શોધો" },
  q_cm: { en: "? cm", hi: "? सेमी", gu: "? સેમી" },
  q_km: { en: "? km", hi: "? किमी", gu: "? કિમી" },
  chip_lab: { en: "1 cm =", hi: "1 सेमी =", gu: "1 સેમી =" },
  nl_map: { en: "Map (cm)", hi: "नक्शा (सेमी)", gu: "નકશો (સેમી)" },
  nl_real: { en: "Real life (km)", hi: "असली (किमी)", gu: "સાચું (કિમી)" },
  b_scale: { en: "1 cm = {k} km", hi: "1 सेमी = {k} किमी", gu: "1 સેમી = {k} કિમી" },
  b_scaleq: { en: "1 cm = ? km", hi: "1 सेमी = ? किमी", gu: "1 સેમી = ? કિમી" },
  n_cm: { en: "{v} cm", hi: "{v} सेमी", gu: "{v} સેમી" },
  n_km: { en: "{v} km", hi: "{v} किमी", gu: "{v} કિમી" },
};


// ---- the model and its actions: the HTML's own code (one tool per page, so module level); the component below only draws and wires ----
let st: any = fresh();
let screen = 'start', finished = false, animId = 0, LANG: Lang = 'en', CARD = false;
let RF: () => void = () => {}; // set by Tool: redraw + push the state
let RD: () => void = () => {}; // set by Tool: redraw only
let FOCUS: () => void = () => {};
let TYPE: () => void = () => {}; // set by Tool: the answer box changed (redraw, no state push)
let CELEBBTN: HTMLElement | null = null; let focusT: any = null; const finEmitted = { current: false }; let dragMode: string | null = null, dragFrom: any = null;
const render = () => RF();
const T = (k: string, v?: any): string => {
  const e = TX[k];
  let s = e ? e[LANG] || e.en : k;
  if (v) for (const x in v) s = s.split('{' + x + '}').join(String(v[x]));
  return s;
};
// a feedback line is a thunk, so it is written in the language the child has on screen NOW
type Txt = () => string;
const say = (kind: string, text: Txt, extra?: any) => { st.fb = { kind, text, extra: extra || null }; render(); };
function rk() { return SOUTH.indexOf(st.stage) >= 0 ? 'S' : 'G'; }
function grp() { const i = SOUTH.indexOf(st.stage); return i >= 0 ? i + 1 : 6; }
function hasNL() { return st.stage === 'connect' || st.stage === 'gx'; }
function distS() { return Math.hypot(st.B.x - st.A.x, st.B.y - st.A.y); }
function dcm() { return distS() / st.V.K; }
function gkm(): number | null { return st.ga && st.gb ? off(st.ga, st.gb) : null; }
function curQ() { return st.stage === 'gq' ? QS[st.qi] : null; }

function view(K: number, cx: number, cy: number, D?: number) {
  cancelAnimationFrame(animId);
  const f = { K: st.V.K, cx: st.V.cx, cy: st.V.cy }, t0 = performance.now();
  st.Kt = K;
  if (!D) { st.V = { K, cx, cy }; render(); return; }
  const fr = (now: number) => {
    const p = Math.max(0, Math.min(1, (now - t0) / D)), e = 1 - Math.pow(1 - p, 3);
    st.V = p >= 1 ? { K, cx, cy } : { K: f.K + (K - f.K) * e, cx: f.cx + (cx - f.cx) * e, cy: f.cy + (cy - f.cy) * e };
    RD();
    if (p < 1) animId = requestAnimationFrame(fr);
  };
  fr(t0);
}

// ---- actions: South India ----
const num = (s: any) => parseFloat(String(s).replace(/,/g, ''));
const turnTxt = (c: any, k: any) => T('turnres', { c, k });
function check(): boolean {
  if (screen !== 'app') return false;
  const s = st.stage;
  if (s === 'predict') {
    const v = num(st.typed);
    if (!(v > 0)) { Snd.cue('bad'); say('warn', () => T('w_typekm')); return false; }
    st.guess = v; Snd.cue('place'); say('', () => T('f_guess', { v: IN(v) })); return true;
  }
  if (s === 'turn') {
    if (!st.snapped) { Snd.cue('bad'); say('warn', () => T('w_dragruler')); return false; }
    const a = num(st.typed), tt = distS();
    if (isNaN(a)) { Snd.cue('bad'); say('warn', () => T('w_typeans')); return false; }
    if (Math.abs(a - tt) <= 12) {
      st.turnDone = true; st.turnCm = r1(tt / st.Kt).toFixed(1); st.turnKm = Math.round(tt);
      st.turnRes = st.turnCm + ' cm × 60 ≈ ' + st.turnKm + ' km';
      Snd.cue('good'); const c = st.turnCm, k = st.turnKm; say('good', () => T('f_turnok', { r: turnTxt(c, k) })); return true;
    }
    Snd.cue('bad'); say('warn', () => T('w_turnno')); return false;
  }
  if (s === 'gx') {
    if (!st.q.link || st.q.calc) return false;
    const g = num(st.typed), dg = gkm() as number;
    if (isNaN(g)) { Snd.cue('bad'); say('warn', () => T('w_typefirst')); return false; }
    if (Math.abs(g - dg) <= .5) {
      st.q.calc = 1; st.rev = true; Snd.cue('good'); const kt = st.Kt;
      st.fb = { kind: 'good', text: () => T('f_gxok', { c: fmt(dg / kt), k: kt, d: IN(dg) }), extra: null }; render(); return true;
    }
    Snd.cue('bad'); say('warn', () => T('w_nyet')); return false;
  }
  if (s === 'gq') {
    const h = QS[st.qi], w = h.k === 'flag' ? st.flag : num(st.typed), qi = st.qi;
    if (isNaN(w)) { Snd.cue('bad'); say('warn', () => T('w_typefirst')); return false; }
    if (Math.abs(w - h.a) <= Math.max(.11, h.a * .005)) {
      if (st.won.indexOf(st.qi) < 0) st.won.push(st.qi);
      st.solved = true; Snd.cue('good'); say('good', () => T('f_gq', { ok: T('q' + (qi + 1) + '_ok') })); return true;
    }
    Snd.cue('bad'); say('warn', () => T('w_almost'), { kind: 'hint', text: () => T('q' + (qi + 1) + '_h') }); return false;
  }
  return false;
}
function rulerG() {
  const a = pxy(st.A), b = pxy(st.B), len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1;
  return { ax: a[0], ay: a[1], bx: b[0], by: b[1], len, ux: (b[0] - a[0]) / len, uy: (b[1] - a[1]) / len };
}
function setLq(q: number[]) { const g = rulerG(); applyL(Math.max(0, Math.min(g.len / U + 1.5, r1(((q[0] - g.ax) * g.ux + (q[1] - g.ay) * g.uy) / U)))); }
function applyL(L: number) {
  const full = rulerG().len / U, was = st.snapped;
  st.L = L; st.snapped = Math.abs(L - full) < .18;
  if (st.stage === 'measure') {
    if (st.snapped && !st.measDone) { st.measDone = true; st.meas = r1(dcm()); Snd.cue('snap'); Snd.cue('good'); const m = st.meas.toFixed(1); say('good', () => T('f_meas', { v: m })); }
    else if (!st.snapped && st.measDone) { st.measDone = false; st.fb = null; }
  } else if (st.snapped && !was) Snd.cue('snap');
  render();
}
function setNL(v: number) {
  st.nlv = Math.max(0, Math.min(10, r1(v)));
  const ok = Math.abs(st.nlv - st.meas) < .01;
  if (ok && !st.connDone) {
    st.connDone = true; const nlv = st.nlv.toFixed(1), km = Math.round(st.nlv * 60), g = st.guess; Snd.cue('good');
    say('good box', () => T('f_conn', { c: nlv, k: km, r: Math.round(km / 10) * 10, g: IN(g) }), { kind: 'rule', text: () => T('rule') });
  } else if (!ok && st.connDone) { st.connDone = false; st.fb = null; }
  render();
}
function setRF(k: number): boolean {
  if (screen !== 'app' || st.stage !== 'change' || RFS.indexOf(k) < 0) return false;
  if (st.log.indexOf(k) < 0) st.log.push(k);
  Snd.cue('whoosh'); const m = k >= 60 ? { cx: PEN.x, cy: PEN.y } : mid(st.A, st.B); view(k, m.cx, m.cy, 600);
  if (st.log.length === 3 && !st.fb) st.fb = { kind: '', text: () => T('f_rf3'), extra: null };
  render(); return true;
}

// ---- actions: Gujarat ----
function task(k: string) { if (st.q[k]) return; st.q[k] = 1; Snd.cue('stage'); }
function link(a: any, b: any) {
  st.ga = a; st.gb = b; st.rub = null; st.rev = false; Snd.cue('draw');
  if (st.stage === 'gx') { task('link'); st.kc = null; st.fb = { kind: '', text: () => T('f_link', { a: a.n, b: b.n }), extra: null }; }
  render();
}
function setScale(k: number): boolean {
  const h = curQ();
  if (screen !== 'app' || SCALES.indexOf(k) < 0 || !((st.stage === 'gx' && st.q.calc) || (h && h.free))) return false;
  Snd.cue('whoosh'); view(k, 330, 270, 500);
  if (st.tried.indexOf(k) < 0) st.tried.push(k);
  if (st.stage === 'gx' && gkm() !== null) {
    const d0 = gkm() as number; if (st.tried.length >= 3) task('scales');
    st.fb = st.q.scales
      ? { kind: 'good', text: () => T('f_sc3', { v: SCALES.map((x) => fmt(d0 / x) + ' ' + T('u_cm')).join(' → '), d: IN(d0) }), extra: null }
      : { kind: '', text: () => T('f_sc1', { v: fmt(d0 / k), d: IN(d0) }), extra: null };
  }
  render(); return true;
}
function hunt(i: number) {
  const h = QS[i]; st.stage = 'gq'; st.qi = i; st.solved = false; st.rev = false; st.road = false; st.rub = null; st.typed = '';
  if (h.k === 'flag') { st.ga = st.gb = null; st.flag = 0; } else { st.ga = C(h.l[0]); st.gb = C(h.l[1]); }
  view(h.s, 330, 270, 500);
}
function flagMax() { const ay = pxy(C('AMD'))[1]; return Math.max(0, Math.min(8, Math.floor((ay - 30 * KF) / U * 10) / 10)); }
function setFlag(v: number) { st.flag = Math.max(0, Math.min(flagMax(), Math.round(v * 10) / 10)); render(); }

// ---- hints / steps ----
function hintParts(): [string, any] {
  const s = st.stage;
  if (s === 'predict') return ['h_predict', null];
  if (s === 'measure') return ['h_measure', null];
  if (s === 'connect') return ['h_connect', { v: st.meas.toFixed(1) }];
  if (s === 'change') return ['h_change', null];
  if (s === 'turn') return ['h_turn', null];
  if (s === 'gx') {
    if (!st.q.link) return ['h_gx1', null];
    if (!st.q.calc) return ['h_gx2', { c: fmt((gkm() as number) / st.Kt), k: st.Kt }];
    return ['h_gx3', null];
  }
  if (s === 'gq') return ['q' + (st.qi + 1) + '_h', null];
  return ['', null];
}
function hintFn(): boolean {
  if (screen !== 'app' || st.stage === 'all') return false;
  Snd.cue('hint'); st.hCount++; st.hintN++; const hp = hintParts(); say('hint', () => (hp[0] ? T(hp[0], hp[1]) : '')); return true;
}
function canNext(): boolean {
  const s = st.stage;
  return s === 'predict' ? st.guess != null : s === 'measure' ? st.measDone : s === 'connect' ? st.connDone : s === 'change' ? st.log.length === 3 :
    s === 'turn' ? st.turnDone : s === 'gx' ? !!st.q.link : s === 'gq' ? st.solved : false;
}
function next(): boolean {
  if (screen !== 'app' || !canNext()) return false;
  const s = st.stage; Snd.cue('stage');
  st.fb = null; st.hintN = 0; st.typed = '';
  if (s === 'predict') { st.stage = 'measure'; st.ruler = true; st.drag = true; st.snapped = false; st.L = 0; view(60, PEN.x, PEN.y, 600); }
  else if (s === 'measure') { st.stage = 'connect'; st.drag = false; st.nlv = 0; st.connDone = false; }
  else if (s === 'connect') { st.stage = 'change'; st.ruler = true; st.snapped = true; }
  else if (s === 'change') { st.stage = 'turn'; st.A = gS('Mangaluru'); st.B = gS('Chennai'); st.ruler = true; st.drag = true; st.snapped = false; st.L = 0; view(60, PEN.x, PEN.y, 600); }
  else if (s === 'turn') { cancelAnimationFrame(animId); st.stage = 'gx'; st.ga = st.gb = st.rub = null; st.rev = false; st.road = false; st.V = { K: 50, cx: 330, cy: 270 }; st.Kt = 50; st.tried = [50]; }
  else if (s === 'gx') { hunt(0); }
  else if (s === 'gq') { if (st.qi >= QS.length - 1) { st.stage = 'all'; st.ga = st.gb = null; Snd.cue('win'); } else hunt(st.qi + 1); }
  emit({ type: 'event', name: 'stage_changed', detail: { stage: st.stage, step: grp(), quest: st.stage === 'gq' ? st.qi + 1 : null } });
  render(); FOCUS();
  return true;
}

// ---- screens / finish ----
function showScreen(n: string) { screen = n; render(); }
function start(): boolean {
  if (screen !== 'start') return false;
  Snd.cue('start'); st = fresh(); finished = false; showScreen('app');
  emit({ type: 'event', name: 'started', detail: {} }); return true;
}
function reset(): boolean {
  cancelAnimationFrame(animId); CARD = false; Snd.cue('reset'); st = fresh(); finished = false; finEmitted.current = false; showScreen('start'); return true;
}
function openCeleb(): boolean {
  if (screen !== 'app' || st.stage !== 'all' || finished) return false;
  CARD = true; Snd.cue('finish');
  emit({ type: 'event', name: 'celebration_opened', detail: {} });
  clearTimeout(focusT); focusT = setTimeout(() => { if (CELEBBTN) CELEBBTN.focus(); }, 50);
  render(); return true;
}
function finish(): boolean {
  if (screen !== 'app' || st.stage !== 'all' || finished) return false;
  if (finEmitted.current) return false;
  finEmitted.current = true;
  finished = true; Snd.cue('good'); CARD = false;
  emit({ type: 'event', name: 'finished', detail: { doneId: DONE_ID, evaluated: false,
    interactions: { guessKm: st.guess, measuredCm: st.meas, scalesTried: st.log.length, yourTurn: st.turnRes, gujaratTasks: st.q, questsWon: st.won.length, hintsUsed: st.hCount },
    learned: ['Ground distance = map distance × scale factor.', 'Changing the RF changes the drawing, not the real distance.', 'A map scale measures the straight line, not the road.'] } });
  render(); return true;
}


// ---- board: layout and drawing helpers, ported verbatim (the HTML measured the svg; here the component reports its size in BSZ) ----
let BW = 1000, BH = 520, KF = 1, KN = 1, U = 30, SOLO: any = null, MX = 0, MY = 0, MW = 360, MH = 390, NLR: any = null, NLX0 = 0, NLX1 = 1, PL: any[] = [];
const BSZ = { w: 1000, h: 520 };
function layout() {
  const w = Math.max(200, BSZ.w), h = Math.max(150, BSZ.h);
  BW = w; BH = h; KN = Math.max(1, Math.min(1.7, Math.min(w, h) / 420));
  const R = REG[rk()], cw = R.CW, ch = R.CH, p = 12, gap = 12 * KN;
  NLR = null; SOLO = null;
  const nh = 136 * KN, nwMin = 270 * KN;
  let Us = 0, Uv = 0;
  if (hasNL()) {
    Us = Math.min((w - 2 * p - gap - nwMin) / cw, (h - 2 * p) / ch); Uv = Math.min((w - 2 * p) / cw, (h - 2 * p - gap - nh) / ch);
    /* no room for both: the map shrinks to a sliver. Show the step's main one alone (the number line while connecting, else the map) */
    if (Math.max(Us, Uv) * Math.min(cw, ch) < 130) SOLO = st.stage === 'connect' ? 'nl' : 'map';
  }
  if (SOLO === 'nl') { const nw0 = Math.min(w - 2 * p, 560 * KN); NLR = { x: (w - nw0) / 2, y: (h - nh) / 2, w: nw0, h: nh }; U = 4; MW = MH = 0; MX = MY = 0; }
  else if (hasNL() && !SOLO) {
    if (Us >= Uv) {
      U = Math.max(4, Us); const nw = Math.min(w - 2 * p - gap - cw * U, 560 * KN), x0 = (w - (cw * U + gap + nw)) / 2;
      MX = x0; MY = (h - ch * U) / 2; NLR = { x: x0 + cw * U + gap, y: (h - nh) / 2, w: nw, h: nh };
    } else {
      U = Math.max(4, Uv); const nw2 = Math.min(w - 2 * p, Math.max(cw * U, nwMin)), y0 = (h - (ch * U + gap + nh)) / 2;
      MX = (w - cw * U) / 2; MY = y0; NLR = { x: (w - nw2) / 2, y: y0 + ch * U + gap, w: nw2, h: nh };
    }
    MW = cw * U; MH = ch * U;
  } else { U = Math.max(4, Math.min((w - 2 * p) / cw, (h - 2 * p) / ch)); MW = cw * U; MH = ch * U; MX = (w - MW) / 2; MY = (h - MH) / 2; }
  KF = Math.max(1, Math.min(1.7, Math.min(MW, MH) / 340));
}
function vw() { return rk() === 'S' ? st.V : { K: st.V.K, cx: 330, cy: 270 }; }
function pxy(c: any): number[] { const v = vw(), R = REG[rk()]; return [MX + (R.CW / 2 + (c.x - v.cx) / v.K) * U, MY + (R.CH / 2 + (c.y - v.cy) / v.K) * U]; }
function txt(x: number, y: number, s: string, o?: any) {
  o = o || {};
  return '<text x="' + x.toFixed(1) + '" y="' + y.toFixed(1) + '" font-size="' + (o.px || 12).toFixed(1) + '" font-weight="' + (o.w || 600) + '" fill="' + (o.c || COL.ink) + '" text-anchor="' + (o.a || 'middle') + '" dominant-baseline="central"' +
    (o.ls ? ' letter-spacing="' + o.ls.toFixed(1) + '"' : '') + (o.it ? ' font-style="italic"' : '') + ' style="paint-order:stroke;stroke:' + (o.halo || '#fff') + ';stroke-width:3px;stroke-linejoin:round">' + xe(s) + '</text>';
}
/* labels: placed in priority order, each one dropped (or, if it must show, pushed inside the map) when it would hit one already placed */
function bxy(x: number, y: number, w: number, h: number, a: string) { const x0 = a === 'start' ? x : a === 'end' ? x - w : x - w / 2; return [x0, y - h / 2, x0 + w, y + h / 2]; }
/* soft: a must-show label may sit on a city dot (its white halo keeps it readable), never on other text */
function free(b: number[], soft?: boolean, brd?: boolean) {
  if (brd ? (b[0] < 2 || b[2] > BW - 2 || b[1] < 2 || b[3] > BH - 2 || (NLR && b[0] < NLR.x + NLR.w && b[2] > NLR.x && b[1] < NLR.y + NLR.h && b[3] > NLR.y)) : (b[0] < MX + 2 || b[2] > MX + MW - 2 || b[1] < MY + 2 || b[3] > MY + MH - 2)) return false;
  for (let i = 0; i < PL.length; i++) { const o = PL[i]; if (soft && o[4]) continue; if (b[0] < o[2] && b[2] > o[0] && b[1] < o[3] && b[3] > o[1]) return false; }
  return true;
}
function ext(a: any, b: any) { const r: any = {}; let k: string; for (k in a) r[k] = a[k]; for (k in b) r[k] = b[k]; return r; }
function lab(s: string, fs: number, cands: any[], o?: any, must?: boolean) {
  o = o || {}; const w = est(s, fs, o.w || 600) + (o.ls ? s.length * o.ls : 0), h = fs * 1.36; let i: number, c: any, b: number[], best: any = null, bs = 1e9;
  for (i = 0; i < cands.length; i++) { c = cands[i]; b = bxy(c[0], c[1], w, h, c[2]); if (free(b)) { PL.push(b); return txt(c[0], c[1], s, ext(o, { px: fs, a: c[2] })); } }
  if (!must) return '';
  /* it must show: nudge it outward, up to two lines, to the nearest free spot; then allow city dots under it; then the board margin beside the map */
  const D = [[0, 0], [0, -1], [0, 1], [1, 0], [-1, 0], [1, -1], [-1, -1], [1, 1], [-1, 1]];
  for (let pass = 0; pass < 3; pass++) for (let k = pass ? 0 : 1; k <= 4; k++) for (i = 0; i < cands.length; i++) for (let j = k ? 1 : 0; j < (k ? 9 : 1); j++) {
    c = cands[i]; const sx = D[j][0] * k * h * .5, sy = D[j][1] * k * h * .5; b = bxy(c[0] + sx, c[1] + sy, w, h, c[2]);
    if (free(b, pass > 0, pass > 1)) { PL.push(b); return txt(c[0] + sx, c[1] + sy, s, ext(o, { px: fs, a: c[2] })); }
  }
  /* still nothing: keep it inside the map, at the spot that covers the least */
  for (i = 0; i < cands.length; i++) {
    c = cands[i]; b = bxy(c[0], c[1], w, h, c[2]);
    const dx = Math.max(0, MX + 2 - b[0]) - Math.max(0, b[2] - (MX + MW - 2)), dy = Math.max(0, MY + 2 - b[1]) - Math.max(0, b[3] - (MY + MH - 2));
    let a = 0;
    b = [b[0] + dx, b[1] + dy, b[2] + dx, b[3] + dy];
    PL.forEach((o2: number[]) => { const ox = Math.min(b[2], o2[2]) - Math.max(b[0], o2[0]), oy = Math.min(b[3], o2[3]) - Math.max(b[1], o2[1]); if (ox > 0 && oy > 0) a += ox * oy; });
    if (a < bs) { bs = a; best = [c[0] + dx, c[1] + dy, c[2], b]; }
  }
  PL.push(best[3]); return txt(best[0], best[1], s, ext(o, { px: fs, a: best[2] }));
}
function around(x: number, y: number, r: number, fs: number) {
  const d = r + 3 + fs * .7, q = r * .7 + 2, e = r * .7 + fs * .72;
  return [[x, y - d, 'middle'], [x, y + d, 'middle'], [x + r + 4, y, 'start'], [x - r - 4, y, 'end'], [x + q, y - e, 'start'], [x - q, y - e, 'end'], [x + q, y + e, 'start'], [x - q, y + e, 'end']];
}
function block(x: number, y: number, r: number, m?: any) { PL.push([x - r, y - r, x + r, y + r, m]); }
function blockLine(ax: number, ay: number, bx: number, by: number, r: number) { const n = Math.max(1, Math.ceil(Math.hypot(bx - ax, by - ay) / (r * 1.5))); for (let i = 1; i <= n; i++) block(ax + (bx - ax) * i / n, ay + (by - ay) * i / n, r); }
/* a ruler drawn from a to b, ticks every cm; returns its svg and the label candidates beside its middle */
function rulerSvg(ax: number, ay: number, bx: number, by: number, cm: number) {
  const len = Math.hypot(bx - ax, by - ay) || 1, ux = (bx - ax) / len, uy = (by - ay) / len, t = 7 * KF; let h = '';
  h += '<line x1="' + ax.toFixed(1) + '" y1="' + ay.toFixed(1) + '" x2="' + bx.toFixed(1) + '" y2="' + by.toFixed(1) + '" stroke="' + COL.acc + '" stroke-width="' + (7 * KF).toFixed(1) + '" stroke-linecap="round" opacity=".95"/>';
  for (let k = 0; k <= cm + 1e-9; k++) { const x = ax + ux * k * U, y = ay + uy * k * U; h += '<line x1="' + (x - uy * t).toFixed(1) + '" y1="' + (y + ux * t).toFixed(1) + '" x2="' + (x + uy * t).toFixed(1) + '" y2="' + (y - ux * t).toFixed(1) + '" stroke="#fff" stroke-width="2"/>'; }
  return h;
}
function rulerLab(ax: number, ay: number, bx: number, by: number, s: string, fs: number) {
  const len = Math.hypot(bx - ax, by - ay) || 1; let nx = -(by - ay) / len, ny = (bx - ax) / len;
  const w = est(s, fs, 700), hh = fs * 1.36, d = Math.abs(nx) * w / 2 + Math.abs(ny) * hh / 2 + 6 * KF, mx = (ax + bx) / 2, my = (ay + by) / 2;
  if (ny > 0) { nx = -nx; ny = -ny; }   /* the upper side first */
  return [[mx + nx * d, my + ny * d, 'middle'], [mx - nx * d, my - ny * d, 'middle'], [bx + nx * d, by + ny * d, 'middle'], [ax + nx * d, ay + ny * d, 'middle']];
}
/* the scale card goes in the map corner that covers the fewest markers (bottom-right first) */
function badge(lines: string[], pts: number[][]) {
  const fs = 12 * KF, h = lines.length * fs * 1.3 + 10 * KF, m = 6 * KF, g = 8 * KF; let w = 0, s = '', c0: any = null, bn = 1e9;
  lines.forEach((l) => { w = Math.max(w, est(l, fs, 700)); }); w += 16 * KF;
  [[MX + MW - m - w, MY + MH - m - h], [MX + m, MY + MH - m - h], [MX + MW - m - w, MY + m], [MX + m, MY + m]].forEach((c) => {
    let n = 0;
    pts.forEach((p) => { if (p[0] > c[0] - g && p[0] < c[0] + w + g && p[1] > c[1] - g && p[1] < c[1] + h + g) n++; });
    if (n < bn) { bn = n; c0 = c; }
  });
  s += '<rect x="' + c0[0].toFixed(1) + '" y="' + c0[1].toFixed(1) + '" width="' + w.toFixed(1) + '" height="' + h.toFixed(1) + '" rx="' + (7 * KF).toFixed(1) + '" fill="#fff" stroke="#CDD0E6" stroke-width="1.5"/>';
  lines.forEach((l, i) => { s += txt(c0[0] + w / 2, c0[1] + 5 * KF + fs * 1.3 * (i + .5), l, { px: fs, w: 700, c: i ? COL.muted : COL.ink }); });
  PL.push([c0[0] - 2, c0[1] - 2, c0[0] + w + 2, c0[1] + h + 2]);
  return s;
}
function segPts(ax: number, ay: number, bx: number, by: number) { const r: number[][] = []; for (let i = 0; i <= 16; i++) r.push([ax + (bx - ax) * i / 16, ay + (by - ay) * i / 16]); return r; }


// ---- board: the map, its overlays and the double number line (the HTML's string builders; svgNodes() turns the result into elements) ----
function mapSvg() {
  const key = rk(), v = vw(), R = REG[key], g = geo(key), s = U / v.K, tx = MX + R.CW / 2 * U - v.cx * s, ty = MY + R.CH / 2 * U - v.cy * s; let h = '', i: number;
  h += '<defs><clipPath id="mclip"><rect x="' + MX.toFixed(1) + '" y="' + MY.toFixed(1) + '" width="' + MW.toFixed(1) + '" height="' + MH.toFixed(1) + '"/></clipPath></defs><g clip-path="url(#mclip)">';
  h += '<rect x="' + MX.toFixed(1) + '" y="' + MY.toFixed(1) + '" width="' + MW.toFixed(1) + '" height="' + MH.toFixed(1) + '" fill="' + COL.sea + '"/>';
  for (i = 0; i <= R.CW; i++) h += '<line x1="' + (MX + i * U).toFixed(1) + '" y1="' + MY.toFixed(1) + '" x2="' + (MX + i * U).toFixed(1) + '" y2="' + (MY + MH).toFixed(1) + '" stroke="' + COL.grid + '" stroke-width="1"/>';
  for (i = 0; i <= R.CH; i++) h += '<line x1="' + MX.toFixed(1) + '" y1="' + (MY + i * U).toFixed(1) + '" x2="' + (MX + MW).toFixed(1) + '" y2="' + (MY + i * U).toFixed(1) + '" stroke="' + COL.grid + '" stroke-width="1"/>';
  h += '<g transform="matrix(' + s.toFixed(5) + ' 0 0 ' + s.toFixed(5) + ' ' + tx.toFixed(2) + ' ' + ty.toFixed(2) + ')">';
  h += '<path d="' + g.FX + '" fill="' + COL.fx + '" stroke="' + COL.fxs + '" stroke-width="1" fill-rule="evenodd"/>';
  h += '<path d="' + g.IN + '" fill="' + COL.land + '" fill-rule="evenodd"/>';
  if (key === 'G') h += '<path d="' + g.GJ + '" fill="' + COL.gj + '" fill-rule="evenodd"/>';
  else for (const sn in g.ST) h += '<path d="' + g.ST[sn] + '" fill="' + SFILL[sn][0] + '"/>';
  h += '<path d="' + g.BR + '" fill="none" stroke="' + COL.br + '" stroke-width="1.2" stroke-linejoin="round"/>';
  h += '<path d="' + g.IN + '" fill="none" stroke="' + COL.coast + '" stroke-width="1.4" stroke-linejoin="round"/>';
  if (key === 'G') h += '<path d="' + g.GJ + '" fill="none" stroke="' + COL.gjs + '" stroke-width="1.8" stroke-linejoin="round"/>';
  h += '</g>';
  PL = [];
  const ov = key === 'S' ? southOver() : gujOver();
  h += ov[0] + '</g><rect x="' + MX.toFixed(1) + '" y="' + MY.toFixed(1) + '" width="' + MW.toFixed(1) + '" height="' + MH.toFixed(1) + '" fill="none" stroke="#B9BDD9" stroke-width="1.5"/>';
  return h + ov[1];
}
function southOver() {
  let h = '', labs = ''; const fs = 12 * KF, fsS = 13.5 * KF, rC = 4.5 * KF, rS = 7 * KF;
  let pts: number[][] = CITY.map(pxy), g: any, L = 0, ex = 0, ey = 0;
  if (st.ruler) { g = rulerG(); L = st.snapped ? g.len / U : st.L; ex = g.ax + g.ux * L * U; ey = g.ay + g.uy * L * U; pts = pts.concat(segPts(g.ax, g.ay, g.bx, g.by)); }
  h += badge(['RF 1 : ' + IN(st.Kt * 100000)], pts);
  CITY.forEach((c) => { const p = pxy(c), sel = c === st.A || c === st.B; block(p[0], p[1], (sel ? rS : rC) + 2, 1); });
  if (st.ruler) {
    h += rulerSvg(g.ax, g.ay, ex, ey, L);
    if (st.drag) h += '<circle cx="' + ex.toFixed(1) + '" cy="' + ey.toFixed(1) + '" r="' + (13 * KF).toFixed(1) + '" fill="rgba(255,255,255,.35)" stroke="' + COL.pri + '" stroke-width="3.5"/>';
    blockLine(g.ax, g.ay, ex, ey, 4 * KF);
    if (L > .05 || st.snapped) { const s = T('n_cm', { v: r1(L).toFixed(1) }); labs += lab(s, 15 * KF, rulerLab(g.ax, g.ay, ex, ey, s, 15 * KF), { w: 700, c: COL.accInk }, true); }
  }
  [st.A, st.B].forEach((c) => { const p = pxy(c), a = around(p[0], p[1], rS, fsS);
    labs += lab(c.n, fsS, [a[1], a[0]].concat(a.slice(2)), { w: 700, c: COL.priInk }, true); });
  CITY.forEach((c) => { if (c === st.A || c === st.B) return; const p = pxy(c);
    h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + rC.toFixed(1) + '" fill="#fff" stroke="' + COL.pri + '" stroke-width="2"/>';
    labs += lab(c.n, fs, around(p[0], p[1], rC, fs), { w: 600 }); });
  STATES_S.forEach((t) => { const p = pxy(t), c: any[] = []; [0, 1.3, -1.3, 2.6, -2.6].forEach((dy) => { [0, -3, 3].forEach((dx) => { c.push([p[0] + dx * fs, p[1] + dy * fs, 'middle']); }); }); labs += lab(t.n, fs, c, { w: 800, c: SFILL[t.n][1], ls: KF }); });
  [st.A, st.B].forEach((c) => { const p = pxy(c); h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + rS.toFixed(1) + '" fill="' + COL.pri + '" stroke="#fff" stroke-width="2.5"/>'; });
  return [h, labs];
}
function gujOver() {
  let h = '', labs = ''; const fs = 12.5 * KF, rC = 6 * KF, rS = 8 * KF, K = st.V.K, d = gkm(), qh = curQ(), flagQ = qh && qh.k === 'flag';
  let pts: number[][] = GC.map(pxy);
  if (d !== null) { const a0 = pxy(st.ga), b0 = pxy(st.gb); pts = pts.concat(segPts(a0[0], a0[1], b0[0], b0[1])); }
  if (flagQ) { const am0 = pxy(C('AMD')); pts = pts.concat(segPts(am0[0], am0[1], am0[0], MY)); }
  h += badge(qh && qh.k === 'scale' ? [T('b_scaleq'), 'RF 1 : ?'] : [T('b_scale', { k: st.Kt }), 'RF 1 : ' + IN(st.Kt * 100000)], pts);
  GC.forEach((c) => { const p = pxy(c), sel = c === st.ga || c === st.gb; block(p[0], p[1], (sel ? rS : rC) + 2, 1); });
  if (d !== null) {
    const a = pxy(st.ga), b = pxy(st.gb), len = Math.hypot(b[0] - a[0], b[1] - a[1]) || 1, ux = (b[0] - a[0]) / len, uy = (b[1] - a[1]) / len;
    if (st.road && st.stage === 'gx') h += '<path d="M' + a[0].toFixed(1) + ' ' + a[1].toFixed(1) + ' Q' + ((a[0] + b[0]) / 2 - uy * len * .3).toFixed(1) + ' ' + ((a[1] + b[1]) / 2 + ux * len * .3).toFixed(1) + ' ' + b[0].toFixed(1) + ' ' + b[1].toFixed(1) + '" fill="none" stroke="' + COL.g1 + '" stroke-width="3.5" stroke-dasharray="7 6" stroke-linecap="round"/>';
    h += rulerSvg(a[0], a[1], b[0], b[1], len / U);
    blockLine(a[0], a[1], b[0], b[1], 4 * KF);
    const s = T('n_cm', { v: fmt(d / st.Kt) }); labs += lab(s, 15 * KF, rulerLab(a[0], a[1], b[0], b[1], s, 15 * KF), { w: 700, c: COL.accInk }, true);
  }
  if (st.rub && st.ga) { const a2 = pxy(st.ga); h += '<line x1="' + a2[0].toFixed(1) + '" y1="' + a2[1].toFixed(1) + '" x2="' + st.rub[0].toFixed(1) + '" y2="' + st.rub[1].toFixed(1) + '" stroke="' + COL.acc + '" stroke-width="5" stroke-dasharray="2 8" stroke-linecap="round"/>'; }
  if (flagQ) {
    const am = pxy(C('AMD')), fy = am[1] - st.flag * U, ph = 26 * KF;
    h += '<line x1="' + am[0].toFixed(1) + '" y1="' + am[1].toFixed(1) + '" x2="' + am[0].toFixed(1) + '" y2="' + MY.toFixed(1) + '" stroke="' + COL.acc + '" stroke-width="2.5" stroke-dasharray="6 6" opacity=".7"/>';
    if (st.flag > 0) h += rulerSvg(am[0], am[1], am[0], fy, st.flag);
    labs += '<line x1="' + am[0].toFixed(1) + '" y1="' + fy.toFixed(1) + '" x2="' + am[0].toFixed(1) + '" y2="' + (fy - ph).toFixed(1) + '" stroke="' + COL.ink + '" stroke-width="2.5" stroke-linecap="round"/>';
    labs += '<path d="M' + am[0].toFixed(1) + ' ' + (fy - ph).toFixed(1) + ' l' + (16 * KF).toFixed(1) + ' ' + (5.5 * KF).toFixed(1) + ' l' + (-16 * KF).toFixed(1) + ' ' + (5.5 * KF).toFixed(1) + 'Z" fill="' + COL.acc + '" stroke="' + COL.accInk + '" stroke-width="1.5" stroke-linejoin="round"/>';
    labs += '<circle cx="' + am[0].toFixed(1) + '" cy="' + fy.toFixed(1) + '" r="' + (4 * KF).toFixed(1) + '" fill="' + COL.ink + '"/>';
    block(am[0] + 8 * KF, fy - ph / 2, ph / 2 + 2);
    const fl = T('n_cm', { v: st.flag.toFixed(1) }); labs += lab(fl, 14 * KF, [[am[0] + 22 * KF, fy - ph * .55, 'start'], [am[0] - 10 * KF, fy - ph * .55, 'end']], { w: 700, c: COL.accInk }, true);
  }
  GC.forEach((c) => { const p = pxy(c), sel = c === st.ga || c === st.gb, home = c.id === 'AMD';
    if (sel) h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + rS.toFixed(1) + '" fill="' + COL.pri + '" stroke="' + (home ? COL.acc : '#fff') + '" stroke-width="' + (home ? 3.5 : 2.5) + '"/>';
    else { h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + rC.toFixed(1) + '" fill="#fff" stroke="' + (home ? COL.acc : COL.pri) + '" stroke-width="' + (home ? 3.5 : 2.5) + '"/>';
      if (home) h += '<circle cx="' + p[0].toFixed(1) + '" cy="' + p[1].toFixed(1) + '" r="' + (2.2 * KF).toFixed(1) + '" fill="' + COL.acc + '"/>'; } });
  if (st.kc != null && st.stage === 'gx' && !st.q.link) { const kp = pxy(GC[st.kc]); h += '<circle cx="' + kp[0].toFixed(1) + '" cy="' + kp[1].toFixed(1) + '" r="' + (14 * KF).toFixed(1) + '" fill="none" stroke="' + COL.acc + '" stroke-width="3" stroke-dasharray="5 4"/>'; }
  const order = GC.slice().sort((x, y) => (+(y === st.ga || y === st.gb)) - (+(x === st.ga || x === st.gb)) || (+(y.id === 'AMD')) - (+(x.id === 'AMD')));
  order.forEach((c) => { const p = pxy(c), sel = c === st.ga || c === st.gb;
    if (K >= 199 && !sel && c.id !== 'AMD') return;
    const r = sel ? rS : rC, f = sel ? 13.5 * KF : fs, src = [p[0] + c.l[0] * KF, p[1] + c.l[1] * KF, c.l[2]];
    labs += lab(c.n, f, [src].concat(around(p[0], p[1], r, f)), { w: sel ? 700 : 600, c: sel ? COL.priInk : COL.ink }, sel); });
  const sea = pxy({ x: 40, y: 400 }); labs += lab('Arabian Sea', 13 * KF, [[sea[0], sea[1], 'middle'], [sea[0], sea[1] + 30 * KF, 'middle'], [sea[0] + 30 * KF, sea[1] + 50 * KF, 'middle']], { w: 600, c: COL.sea2, it: 1, halo: COL.sea });
  STATES_G.forEach((t) => { const p = pxy(t); labs += lab(t.n, 12 * KF, [[p[0], p[1], 'middle']], { w: 700, c: SCOL[t.n], ls: KF }); });
  return [h, labs];
}
/* double number line: map cm above, real km below */
function nlSvg(K: number, v: number | null, full: boolean, guides: boolean, drag: boolean) {
  const r = NLR, fs = 12 * KN, x0 = r.x + fs * 1.6, x1 = r.x + r.w - fs * 4.2, yT = r.y + fs * 3.2 + 4 * KN, yB = yT + 46 * KN; let h = '', c: number;
  NLX0 = x0; NLX1 = x1;
  const X = (c: number) => x0 + (x1 - x0) * c / 10;
  const step = (x1 - x0) / 10, eT = step >= fs * 1.5 ? 1 : 2; let eB = 1;
  while (step * eB < est(IN(10 * K), fs, 600) + 8 * KN && eB < 5) eB = eB === 1 ? 2 : 5;
  h += '<rect x="' + r.x.toFixed(1) + '" y="' + r.y.toFixed(1) + '" width="' + r.w.toFixed(1) + '" height="' + r.h.toFixed(1) + '" rx="' + (12 * KN).toFixed(1) + '" fill="#FFF3EA" stroke="#FFD9BF" stroke-width="1.5"/>';
  h += txt(r.x + fs * .8, yT - 5 * KN - fs * 2.05, T('nl_map'), { px: fs, w: 700, c: COL.priInk, a: 'start', halo: '#FFF3EA' });
  h += txt(r.x + fs * .8, yB + 5 * KN + fs * 2.05, T('nl_real'), { px: fs, w: 700, c: COL.accInk, a: 'start', halo: '#FFF3EA' });
  h += '<line x1="' + x0.toFixed(1) + '" y1="' + yT.toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + yT.toFixed(1) + '" stroke="' + COL.ink + '" stroke-width="2"/>';
  h += '<line x1="' + x0.toFixed(1) + '" y1="' + yB.toFixed(1) + '" x2="' + x1.toFixed(1) + '" y2="' + yB.toFixed(1) + '" stroke="' + COL.ink + '" stroke-width="2"/>';
  for (c = 0; c <= 10; c++) { const x = X(c);
    if (guides && (c === 1 || c === 2)) h += '<line x1="' + x.toFixed(1) + '" y1="' + yT.toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + yB.toFixed(1) + '" stroke="' + COL.acc + '" stroke-width="1.5" stroke-dasharray="4 4"/>';
    h += '<line x1="' + x.toFixed(1) + '" y1="' + (yT - 4 * KN).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (yT + 4 * KN).toFixed(1) + '" stroke="' + COL.ink + '" stroke-width="1.5"/>';
    h += '<line x1="' + x.toFixed(1) + '" y1="' + (yB - 4 * KN).toFixed(1) + '" x2="' + x.toFixed(1) + '" y2="' + (yB + 4 * KN).toFixed(1) + '" stroke="' + COL.ink + '" stroke-width="1.5"/>';
    if (c % eT === 0) h += txt(x, yT - 5 * KN - fs * .6, String(c), { px: fs, w: 600, halo: '#FFF3EA' });
    if (c % eB === 0) h += txt(x, yB + 5 * KN + fs * .6, IN(c * K), { px: fs, w: 600, halo: '#FFF3EA' }); }
  h += txt(x1 + fs * .7, (yT + yB) / 2, '× ' + K, { px: 13 * KN, w: 700, c: COL.accInk, a: 'start', halo: '#FFF3EA' });
  if (v != null) { const m = X(Math.min(v, 10)), rr = (drag ? 6 : 5) * KN;
    h += '<line x1="' + m.toFixed(1) + '" y1="' + yT.toFixed(1) + '" x2="' + m.toFixed(1) + '" y2="' + (full ? yB : yT + 30 * KN).toFixed(1) + '" stroke="' + COL.acc + '" stroke-width="3"' + (full ? '' : ' stroke-dasharray="4 4"') + '/>';
    h += '<circle cx="' + m.toFixed(1) + '" cy="' + yT.toFixed(1) + '" r="' + rr.toFixed(1) + '" fill="' + COL.acc + '" stroke="#fff" stroke-width="2"/>';
    if (full) h += '<circle cx="' + m.toFixed(1) + '" cy="' + yB.toFixed(1) + '" r="' + rr.toFixed(1) + '" fill="' + COL.acc + '" stroke="#fff" stroke-width="2"/>'; }
  return h;
}
/* the whole scene as one svg string (the HTML's renderBoard minus the innerHTML write) */
function boardSvg(): string {
  layout();
  let h = SOLO === 'nl' ? '' : mapSvg();
  if (!NLR) { /* no number line on this step */ }
  else if (st.stage === 'connect') h += nlSvg(60, st.nlv, true, true, true);
  else if (st.stage === 'gx') { const d = gkm(); h += nlSvg(st.Kt, d === null ? null : d / st.Kt, st.rev, false, false); }
  return h;
}


// ---- the state the host reads: the HTML's snapshot() + lang + canNext (quest 5 asks the child for the scale, so it is not handed out before it is solved) ----
function snapshot() {
  const hide = st.stage === 'gq' && QS[st.qi].k === 'scale' && !st.solved;
  return {
    toolId: TOOL_ID, screen, stage: st.stage, step: grp(), finished, lang: LANG, canNext: screen === 'app' && (st.stage === 'all' ? !finished : canNext()),
    south: { guessKm: st.guess, measuredCm: st.measDone || st.connDone ? st.meas : null, markerCm: st.nlv, rf: hide ? null : '1 : ' + IN(st.Kt * 100000), scalesTried: st.log.slice(), yourTurn: st.turnRes },
    gujarat: { kmPerCm: rk() === 'G' && !hide ? st.Kt : null, from: st.ga && st.ga.n, to: st.gb && st.gb.n, revealed: st.rev, road: st.road, tasks: Object.assign({}, st.q), quest: st.stage === 'gq' ? st.qi + 1 : null, questsWon: st.won.length },
    hintsUsed: st.hCount,
  };
}

// ---- start page art: the real outline, Gujarat tinted, a ruler from Bengaluru to Chennai (the HTML's IIFE, ported; cached per language) ----
const SARTC: Record<string, React.ReactNode[]> = {};
function sartNodes(): React.ReactNode[] {
  if (SARTC[LANG]) return SARTC[LANG];
  const lo0 = 67.5, lo1 = 86.5, la1 = 25.5, k = Math.cos(17 * Math.PI / 180), sx = 360 / ((lo1 - lo0) * k);
  const pj = (lo: number, la: number) => [(lo - lo0) * k * sx, (la1 - la) * sx];
  const path = (list: string[], close: number) => list.map((s) => { let x = 0, y = 0; return s.split(' ').map((t, i) => { const p = t.split(','); x = i ? x + (+p[0]) : +p[0]; y = i ? y + (+p[1]) : +p[1]; const q = pj(x / 100, y / 100); return (i ? 'L' : 'M') + q[0].toFixed(1) + ' ' + q[1].toFixed(1); }).join('') + (close ? 'Z' : ''); }).join('');
  const a = pj(77.59, 12.97), b = pj(80.27, 13.08);
  let h = '<rect width="360" height="340" rx="16" fill="' + COL.sea + '"/>';
  for (let i = 1; i < 12; i++) h += '<line x1="' + i * 30 + '" y1="0" x2="' + i * 30 + '" y2="340" stroke="' + COL.grid + '"/>';
  for (let i = 1; i < 12; i++) h += '<line x1="0" y1="' + i * 30 + '" x2="360" y2="' + i * 30 + '" stroke="' + COL.grid + '"/>';
  h += '<path d="' + path(GEO.FX, 1) + '" fill="' + COL.fx + '" stroke="' + COL.fxs + '" fill-rule="evenodd"/><path d="' + path(GEO.IN, 1) + '" fill="#fff" fill-rule="evenodd"/>';
  h += '<path d="' + path(GEO.GJ, 1) + '" fill="' + COL.gj + '" stroke="' + COL.gjs + '" stroke-width="1.5" fill-rule="evenodd"/><path d="' + path(GEO.BR, 0) + '" fill="none" stroke="' + COL.br + '"/><path d="' + path(GEO.IN, 1) + '" fill="none" stroke="' + COL.coast + '" stroke-width="1.5"/>';
  h += '<line x1="' + a[0] + '" y1="' + a[1] + '" x2="' + b[0] + '" y2="' + b[1] + '" stroke="' + COL.acc + '" stroke-width="8" stroke-linecap="round"/>';
  h += '<circle cx="' + a[0] + '" cy="' + a[1] + '" r="7" fill="' + COL.pri + '" stroke="#fff" stroke-width="2.5"/><circle cx="' + b[0] + '" cy="' + b[1] + '" r="7" fill="' + COL.pri + '" stroke="#fff" stroke-width="2.5"/>';
  const mx = (a[0] + b[0]) / 2, my = a[1] - 50;
  h += '<path d="M' + mx + ' ' + (a[1] - 10) + 'V' + (my + 20) + '" stroke="' + COL.acc + '" stroke-width="3" stroke-linecap="round"/>';
  h += '<g transform="translate(' + mx + ' ' + my + ')"><rect x="-54" y="-20" width="108" height="40" rx="13" fill="#fff" stroke="#E1E3F1" stroke-width="3"/><text font-family="\'Segoe UI\',system-ui,Roboto,\'Noto Sans\',Arial,sans-serif" font-size="22" font-weight="700" fill="' + COL.ink + '" text-anchor="middle" dominant-baseline="central">' + xe(nb(T('q_km'))) + '</text></g>';
  return (SARTC[LANG] = svgNodes(h));
}


// ---- the panel, drawn from the model (module-level functions that return JSX, not components: they read `st` like the HTML's renderPanel did) ----
const fbJsx = (f: any, key?: string) => !f ? null : f.kind === 'hint'
  ? <div key={key} className="hint" data-region="feedback"><b>{T('hint_lbl')}</b> {R(f.text())}</div>
  : <div key={key} className={('fb ' + f.kind).trim()} data-region="feedback">{R(f.text())}</div>;
const entryJsx = (unit: string, btn: string, stack?: boolean) => (
  <div className={stack ? 'entry stack' : 'entry'} data-region="answer_entry">
    <input id="valIn" type="text" inputMode="decimal" autoComplete="off" size={Math.max(3, String(st.typed || '').length + 1)} aria-label={T('entry_aria', { unit })} value={st.typed}
      onChange={(e) => { st.typed = e.target.value; TYPE(); }} onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }} />
    <span className="unit">{unit}</span>
    <button className="btn accent" type="button" data-action="check">{btn}</button>
  </div>
);
const readJsx = (key: string, v: string) => { const p = T(key).split('{v}'); return <div className="read" data-region="readout">{p[0]}<b id="rdv">{v}</b>{p[1]}</div>; };
function eqJsx() {
  const d = gkm(), K = st.Kt, h = curQ();
  const L1 = R(T('eq_map')), L2 = T('eq_scale'), L3 = R(T('eq_real'));
  const X = <span className="op">×</span>, E = <span className="op">=</span>;
  const box = (c: string, l: React.ReactNode, v: React.ReactNode, x?: React.ReactNode) => <div className={'bx ' + c}><small>{l}</small><b>{v}</b>{x}</div>;
  const per = <small className="per">{R(T('eq_per'))}</small>;
  const km = (v: any) => nb(T('n_km', { v }));
  const cm = (v: any) => nb(T('n_cm', { v }));
  if (h && h.k === 'flag') return <div className="eqrow" data-region="equation_row"><div className="bx b1 wide"><b id="flv">{cm(st.flag.toFixed(1))}</b><small className="per">{R(T('eq_flag'))}</small></div></div>;
  if (d === null) return <div className="eqrow" data-region="equation_row">{box('b1', L1, T('q_cm'))}{X}{box('b2', L2, K, per)}{E}{box('b3', L3, T('q_km'))}</div>;
  if (h && h.k === 'free') return <div className="eqrow" data-region="equation_row"><div className="bx b1 wide"><b>{nb(T('eq_ruler', { v: fmt(d / K) }))}</b><small>{nb(T('eq_at', { k: K }))}</small></div></div>;
  const real = h ? (h.k === 'scale' ? box('b3', L3, km(IN(d))) : box('b3', L3, T('q_km'), <i>{R(T('eq_work'))}</i>)) : box('b3', L3, st.rev ? km(IN(d)) : T('q_km'));
  return <div className="eqrow" data-region="equation_row">{box('b1', L1, cm(fmt(d / K)))}{X}{box('b2', L2, h && h.k === 'scale' ? '?' : K, per)}{E}{real}</div>;
}
const scaleChips = () => (
  <div className="chips sc" data-region="scale_chips"><span className="sclab">{nb(T('chip_lab'))}</span>
    {SCALES.map((k) => <button key={k} type="button" className="chip" data-action="scale" data-k={k} aria-pressed={k === st.Kt}><small>{nb(T('chip_lab'))}</small><b>{nb(T('n_km', { v: k }))}</b></button>)}
  </div>
);
const dotsJsx = (all: boolean) => <div className="dots" aria-label={T('quests_aria')} data-region="quest_dots">{QS.map((_x, j) => <i key={j} className={all || j < st.qi || (j === st.qi && st.solved) ? 'on' : j === st.qi ? 'cur' : ''} />)}</div>;
function panelJsx(): React.ReactNode[] {
  const s = st.stage, g = grp(), o: React.ReactNode[] = [];
  const h2 = (k: string) => <h2 key="h2">{T(k)}</h2>;
  const fb = () => fbJsx(st.fb, 'fb');
  const fbx = () => (st.fb && st.fb.extra ? fbJsx(st.fb.extra, 'fbx') : null);
  o.push(<div key="kick" className="kick">{nb(T('kick', { g, name: T('step' + g) }))}</div>);
  if (s === 'predict') {
    o.push(h2('title1'), <p key="p" className="prompt">{R(T('p_predict'))}</p>, <React.Fragment key="e">{entryJsx(T('u_km'), T('b_lock'), true)}</React.Fragment>, fb());
  } else if (s === 'measure') {
    o.push(h2('title2'), <p key="p" className="prompt">{R(T('p_measure'))}</p>, <React.Fragment key="r">{readJsx('read_map', r1(st.snapped ? dcm() : st.L).toFixed(1))}</React.Fragment>, fb());
  } else if (s === 'connect') {
    o.push(h2('title3'), <p key="p" className="prompt">{R(T('p_connect', { v: st.meas.toFixed(1) }))}</p>, <React.Fragment key="r">{readJsx('read_mark', st.nlv.toFixed(1))}</React.Fragment>, fb(), fbx());
  } else if (s === 'change') {
    const d = distS();
    o.push(h2('title4'), <p key="p" className="prompt">{R(T('p_change'))}</p>,
      <div key="rfl" className="rfl" data-region="rf_buttons">{RFS.map((k) => {
        const on = st.log.indexOf(k) >= 0;
        return <button key={k} type="button" className="rfb" data-action="rf" data-k={k} aria-pressed={k === st.Kt}><b>{'RF 1 : ' + IN(k * 100000)}</b>{on ? <span>{nb(T('rf_line', { a: r1(d / k).toFixed(1), b: Math.round(d / 10) * 10 }))}</span> : null}</button>;
      })}</div>, fb());
  } else if (s === 'turn') {
    o.push(h2('title5'), <p key="p" className="prompt">{R(T('p_turn'))}</p>, <React.Fragment key="r">{readJsx('read_map', r1(st.snapped ? dcm() : st.L).toFixed(1))}</React.Fragment>, <React.Fragment key="e">{entryJsx(T('u_km'), T('check'))}</React.Fragment>, fb(), fbx());
  } else if (s === 'gx') {
    const tn = !st.q.link ? 1 : !st.q.calc ? 2 : 3;
    o.push(h2('title6'), <p key="p" className="prompt"><b>{T('gx_task', { n: tn })}</b> {R(T('gx_t' + tn))}</p>, <React.Fragment key="q">{eqJsx()}</React.Fragment>,
      tn === 2 ? <React.Fragment key="e">{entryJsx(T('u_km'), T('check'))}</React.Fragment> : tn === 3 ? <React.Fragment key="c">{scaleChips()}</React.Fragment> : null, fb());
  } else if (s === 'gq') {
    const q = QS[st.qi];
    o.push(<h2 key="h2">{T('q_head', { n: st.qi + 1, m: QS.length })}</h2>, <React.Fragment key="d">{dotsJsx(false)}</React.Fragment>, <p key="p" className="prompt">{R(T('q' + (st.qi + 1) + '_q'))}</p>,
      <React.Fragment key="q">{eqJsx()}</React.Fragment>, q.free ? <React.Fragment key="c">{scaleChips()}</React.Fragment> : null,
      q.k === 'flag' ? <div key="fl"><button className="btn accent" type="button" data-action="check">{T('b_flag')}</button></div> : <React.Fragment key="e">{entryJsx(T(q.u), T('check'))}</React.Fragment>,
      st.fb ? fb() : fbJsx({ kind: '', text: () => T(q.k === 'flag' ? 'q_dflt_flag' : 'q_dflt') }, 'fb'), fbx());
  } else {
    o.push(h2('qdone'), <React.Fragment key="d">{dotsJsx(true)}</React.Fragment>, <p key="p" className="prompt">{R(T('qdone_p', { n: st.won.length, m: QS.length }))}</p>,
      finished ? fbJsx({ kind: 'good', text: () => T('qdone_fin') }, 'fb') : null);
  }
  return o;
}

const SPK_ON = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>;
const SPK_OFF = <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 6 6" /><path d="m22 9-6 6" /></svg>;
const CONF_COLS = ['#4A4DC9', '#FF7212', '#1E9E62', '#1C9C95', '#FC9145', '#D63A3A'];
const CONF = Array.from({ length: 26 }, (_v, i) => <i key={i} style={{ left: (i * 37) % 100 + '%', background: CONF_COLS[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * .35 + 's' }} />);

function Tool(props: any) {
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);
  useState(() => { st = fresh(); screen = 'start'; finished = false; finEmitted.current = false; CARD = false; animId = 0; dragMode = null; dragFrom = null; return 0; });
  const [tick, setTick] = useState(0);   // the whole tool changed (panel + board + state push)
  const [, setBt] = useState(0);         // the board only (the zoom animation, a line being dragged)
  const [, setTt] = useState(0);         // the answer box only
  const [lang, setLangState] = useState<Lang>(() => normLang(props.lang));
  const [sound, setSoundState] = useState(true);
  LANG = lang;
  const soundRef = useRef(true), mutedRef = useRef(false);
  mutedRef.current = !!props.muted;
  const boardRef = useRef<SVGSVGElement | null>(null);
  const panelRef = useFitHtml(tick + '|' + lang + '|' + F.roomy, F.roomy);
  useHighlight(rootRef);

  RF = () => { setTick((n) => n + 1); const s = snapshot(); pushState(s); emit({ type: 'state', state: s }); };
  RD = () => setBt((n) => n + 1);
  TYPE = () => setTt((n) => n + 1);
  FOCUS = () => { if (boardRef.current) boardRef.current.focus({ preventScroll: true }); };

  useEffect(() => { setLangState(normLang(props.lang)); }, [props.lang]);
  useEffect(() => { Snd.set(soundRef.current && !props.muted); }, [props.muted]);
  useEffect(() => { RF(); }, [lang]);   // the state carries `lang`
  useEffect(() => () => { cancelAnimationFrame(animId); clearTimeout(focusT); }, []);

  // the board reports its own size (the HTML read board.clientWidth/Height at every redraw)
  useEffect(() => {
    const b = boardRef.current;
    if (!b || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => { if (b.clientWidth !== BSZ.w || b.clientHeight !== BSZ.h) { BSZ.w = b.clientWidth; BSZ.h = b.clientHeight; RD(); } });
    ro.observe(b);
    return () => ro.disconnect();
  }, []);
  useEffect(() => { const b = boardRef.current; if (b && (b.clientWidth !== BSZ.w || b.clientHeight !== BSZ.h)) { BSZ.w = b.clientWidth; BSZ.h = b.clientHeight; RD(); } });

  const setSound = (v: boolean) => { soundRef.current = v; setSoundState(v); Snd.set(v && !mutedRef.current); };
  const setLang = (l: any) => { const n = normLang(l); LANG = n; setLangState(n); return true; };

  // ---------- agent control (the HTML's API + getState / setLang / setProp) ----------
  const setParam = (n: string, v: any) => { if (n === 'muted') Snd.set(!v && soundRef.current); if (n === 'lang') setLang(v); };
  const api: Record<string, any> = {
    start, next, hint: hintFn, check, reset, celebrate: openCeleb, finish,
    setAnswer: (v: any) => { st.typed = String(v); TYPE(); return true; },
    setScale: (k: any) => (st.stage === 'change' ? setRF(+k) : setScale(+k)),
    link: (a: any, b: any) => { if (st.stage !== 'gx' || !C(a) || !C(b) || a === b) return false; link(C(a), C(b)); return true; },
    setParam, setProp: setParam, setLang,
    getState: () => { const s = snapshot(); emit({ type: 'state', state: s }); return s; },
  };
  const apiRef = useRef(api);
  apiRef.current = api;
  useEffect(() => {
    const onMsg = (e: MessageEvent) => {
      const m: any = e.data;
      if (!m || m.type !== 'command') return;
      const fn = apiRef.current[m.method || m.command];
      let result: any;
      try { if (typeof fn === 'function') result = fn.apply(null, m.args || []); } catch (err: any) { result = { error: String(err && err.message) }; }
      emit({ type: 'response', id: m.id, result });
    };
    const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape' && CARD) { CARD = false; RD(); } };
    window.addEventListener('message', onMsg);
    window.addEventListener('keydown', onKey);
    emit({ type: 'ready', toolId: TOOL_ID });
    return () => { window.removeEventListener('message', onMsg); window.removeEventListener('keydown', onKey); };
  }, []);

  // ---------- input: the HTML's pointer / keyboard / click handlers ----------
  const pt = (e: React.PointerEvent): number[] => {
    const b = boardRef.current as SVGSVGElement, p = b.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const m = b.getScreenCTM(); if (!m) return [0, 0];
    const q = p.matrixTransform(m.inverse()); return [q.x, q.y];
  };
  const near = (q: number[]) => { let best: any = null, bd = 30; GC.forEach((c) => { const p = pxy(c), d = Math.hypot(p[0] - q[0], p[1] - q[1]); if (d < bd) { bd = d; best = c; } }); return best; };
  const cap = (e: React.PointerEvent) => { try { (e.currentTarget as Element).setPointerCapture(e.pointerId); } catch (x) { /* */ } };
  const nlFromX = (x: number) => (x - NLX0) / (NLX1 - NLX0) * 10;
  const onDown = (e: React.PointerEvent) => {
    if (screen !== 'app') return;
    const s = st.stage, q = pt(e), h = curQ();
    if ((s === 'measure' || s === 'turn') && st.drag) { dragMode = 'ruler'; cap(e); setLq(q); }
    else if (s === 'connect') { if (NLR && q[0] >= NLR.x - 12 && q[0] <= NLR.x + NLR.w + 12 && q[1] >= NLR.y - 12 && q[1] <= NLR.y + NLR.h + 12) { dragMode = 'nl'; cap(e); setNL(nlFromX(q[0])); } }
    else if (h && h.k === 'flag') { dragMode = 'flag'; cap(e); setFlag((pxy(C('AMD'))[1] - q[1]) / U); }
    else if (s === 'gx') {
      const t = near(q); if (!t || st.q.link) return; cap(e);
      if (st.ga && !st.gb && t !== st.ga) { link(st.ga, t); return; }
      st.ga = t; st.gb = null; st.rev = false; dragFrom = t; st.rub = q; dragMode = 'rub'; Snd.cue('tap');
      st.fb = null; render();
    }
  };
  const onMove = (e: React.PointerEvent) => {
    if (!dragMode) return; const q = pt(e);
    if (dragMode === 'ruler') setLq(q);
    else if (dragMode === 'nl') setNL(nlFromX(q[0]));
    else if (dragMode === 'flag') setFlag((pxy(C('AMD'))[1] - q[1]) / U);
    else if (dragMode === 'rub') { st.rub = q; RD(); }
  };
  const endDrag = (e: React.PointerEvent, cancel: boolean) => {
    if (dragMode === 'rub') { const t = cancel ? null : near(pt(e)); if (t && t !== dragFrom) link(dragFrom, t); else { st.rub = null; RD(); } }
    else if (dragMode && !cancel) Snd.cue('tap');
    if (dragMode === 'flag' || dragMode === 'nl' || dragMode === 'ruler') { const s = snapshot(); pushState(s); emit({ type: 'state', state: s }); }
    dragMode = null; dragFrom = null;
  };
  const onKeyBoard = (e: React.KeyboardEvent) => {
    if (screen !== 'app') return;
    const d = ({ ArrowRight: .1, ArrowUp: .1, ArrowLeft: -.1, ArrowDown: -.1 } as any)[e.key], s = st.stage, h = curQ();
    if (s === 'gx' && !st.q.link && (d || e.key === 'Enter')) {
      e.preventDefault();
      if (d) { st.kc = ((st.kc == null ? -1 : st.kc) + (d > 0 ? 1 : GC.length - 1)) % GC.length; Snd.cue('tap'); RD(); return; }
      if (st.kc == null) return; const t = GC[st.kc];
      if (st.ga && !st.gb && t !== st.ga) link(st.ga, t); else { st.ga = t; st.gb = null; Snd.cue('tap'); render(); }
      return;
    }
    if (!d) return;
    if ((s === 'measure' || s === 'turn') && st.drag) { e.preventDefault(); const full = rulerG().len / U; applyL(Math.max(0, Math.min(full + 1.5, r1((st.snapped ? full : st.L) + d)))); }
    else if (s === 'connect') { e.preventDefault(); setNL(st.nlv + d); }
    else if (h && h.k === 'flag' && (e.key === 'ArrowUp' || e.key === 'ArrowDown')) { e.preventDefault(); setFlag(st.flag + d); }
  };
  const onClick = (e: React.MouseEvent) => {
    const b = (e.target as Element).closest('[data-action]'); if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-action');
    if (a === 'primary') { if (st.stage === 'all') openCeleb(); else next(); }
    else if (a === 'reset') reset();
    else if (a === 'hint') hintFn();
    else if (a === 'check') check();
    else if (a === 'rf') setRF(+(b.getAttribute('data-k') as string));
    else if (a === 'scale') setScale(+(b.getAttribute('data-k') as string));
  };

  // ---------- draw ----------
  const inApp = screen === 'app', s = st.stage, all = s === 'all', can = inApp && canNext(), g = grp();
  const scene = inApp ? svgNodes(boardSvg()) : [];
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land', W <= 1000 && 'w1000', W <= 300 && 'w300'].filter(Boolean).join(' ');
  const nudge = all ? !finished : can;
  const recap = [T('r1', { c: st.meas.toFixed(1), k: Math.round(st.meas * 60) }), T('r2'), T('r3', { r: st.turnRes == null ? '' : turnTxt(st.turnCm, st.turnKm) }), T('r4', { n: st.won.length, m: QS.length })];
  return (
    <div ref={rootRef} className={cls} style={{
      width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
      position: 'relative', fontFamily: FONT, lineHeight: 'normal',
      ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px', ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
    }} onClick={onClick}>
      <style>{':where(.tp) h1,:where(.tp) h2,:where(.tp) h3,:where(.tp) b{font-weight:bold}'}</style>
      <style>{CSS}</style>
      <motion.div initial={false} className={'app' + (screen === 'start' ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{T('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps" data-region="step_list">{inApp ? [1, 2, 3, 4, 5, 6].map((i) => { const d = i < g || all; return <li key={i} className={i === g && !all ? 'cur' : d ? 'done' : ''}><b>{d ? '\u2713' : i}</b><span>{T('step' + i)}</span></li>; }) : null}</ol>
            <button className="ibtn" id="sndBtn" type="button" data-region="sound_button" aria-label={sound ? T('snd_on') : T('snd_off')} aria-pressed={sound} title={sound ? T('snd_on') : T('snd_off')}
              onClick={() => { const nv = !soundRef.current; setSound(nv); if (nv && !mutedRef.current) Snd.cue('click'); }}>{sound ? SPK_ON : SPK_OFF}</button>
          </div>
        </header>

        <section className="start" id="start" aria-label={T('start')} hidden={screen !== 'start'} data-region="start_screen">
          <div className="scard">
            <h1 className="s-title">{T('title')}</h1>
            <div className="s-art"><svg id="sart" viewBox="0 0 360 340" role="img" aria-label={T('art_aria')}>{sartNodes()}</svg></div>
            <p className="s-tag">{T('tag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={() => start()}>{T('start')}</button>
          </div>
        </section>

        <main id="main" hidden={!inApp}>
          <aside className="panel" id="panel" ref={panelRef} aria-live="polite" data-region="task_panel"><div className="pin">{inApp ? panelJsx() : null}</div></aside>
          <div className="stage">
            <svg id="board" ref={boardRef} tabIndex={0} viewBox={'0 0 ' + BW + ' ' + BH} preserveAspectRatio="xMidYMid meet" role="img" aria-label={T('board_aria')} data-region="map_board"
              onPointerDown={onDown} onPointerMove={onMove} onPointerUp={(e) => endDrag(e, false)} onPointerCancel={(e) => endDrag(e, true)} onKeyDown={onKeyBoard}>
              <g id="scene">{scene}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={!inApp} data-region="controls">
          <button className={'btn primary' + (nudge ? ' nudge' : '')} data-action="primary" id="primaryBtn" type="button" data-region="next_button" aria-disabled={all ? finished : !can}><span className="tx" id="primaryTx">{all ? (finished ? T('finished') : T('finish')) : T('next')}</span></button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" data-region="hint_button" aria-label={T('hint')} aria-disabled={all}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg><span className="tx">{T('hint')}</span></button>
          <button className="btn check" data-action="check" id="checkBtn" type="button" data-region="check_button" aria-label={T('check')} aria-disabled={!(s === 'predict' || s === 'turn' || s === 'gq' || (s === 'gx' && st.q.link && !st.q.calc))}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3 3 7-7" /></svg><span className="tx">{T('check')}</span></button>
          <button className="btn" data-action="reset" type="button" data-region="reset_button" aria-label={T('reset')}><svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg><span className="tx">{T('reset')}</span></button>
        </footer>
      </motion.div>

      <div className="celeb" id="celeb" hidden={!CARD} role="dialog" aria-modal="true" aria-labelledby="cTitle" data-region="finish_card">
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">{CONF}</div>
          <div className="band">
            <div className="badge2"><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg></div>
            <div><h2 id="cTitle">{T('c_well')}</h2><p>{T('c_sub')}</p></div>
          </div>
          <p className="msg">{T('c_msg')}</p>
          <ul className="recap" id="cRecap">{recap.map((t, i) => <li key={i}><b>{'\u2713'}</b>{t}</li>)}</ul>
          <p className="tag">{T('c_tag')}</p>
          <button className="btn primary" id="celebFinish" type="button" ref={(el) => { CELEBBTN = el; }} onClick={() => finish()}>{T('finish')}</button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
