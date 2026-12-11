import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Hand-built port of ops/share/power_sum_hunter_v1.html - SAME markup (class names, ids, data-action), SAME CSS (converted), SAME logic.
// Power Sum Hunter - Class 8, The Baudhayana-Pythagoras Theorem (cbse_eng_maths8_ch9_V3), Fermat's long-standing puzzle.
// Five stages: a prediction, a bounded search over squares, a bounded search over cubes, one near miss (6^3 + 8^3 vs 9^3),
// and "search is not a proof". Next is manual; Finish on the celebration card sends the ONE terminal `finished` event.

const TOOL_ID = 'M4.S14.T14.C140.2D1';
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
  --g1:#533086; --g2:#FC9145;
  --ink:#1E2040; --muted:#666985; --line:#E1E3F1; --dot:#CDD0E6; --bg:#F4F5FB; --surface:#FFFFFF;
  --good:#1E9E62; --good-soft:rgba(30,158,98,.10); --warn:#C24716; --warn-soft:#FDECE3;
  box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);}
:where(.tp) [hidden]{display:none!important}
:where(.tp),:where(.tp) *{box-sizing:border-box}
:where(.tp),:where(.tp){height:100%;margin:0}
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
:where(.tp) .fb{padding:9px 12px;border-radius:10px;border-left:4px solid var(--primary);font-size:13.5px;line-height:1.45;background:rgba(74,77,201,.08)}
:where(.tp) .fb.good{background:var(--good-soft);border-color:var(--good)}
:where(.tp) .fb.warn{background:rgba(214,58,58,.09);border-color:#D63A3A}
:where(.tp) .hint{padding:9px 12px;border-radius:10px;border-left:4px solid var(--accent);font-size:13.5px;line-height:1.45;background:rgba(255,114,18,.10)}
:where(.tp) .hint b{font-weight:600}
:where(.tp) .btn{font:inherit;font-size:14px;font-weight:600;padding:9px 16px;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap}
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
:where(.tp),:where(.tp){overflow-x:hidden}
:where(.tp) .app{grid-template-columns:minmax(0,1fr)}
:where(.tp) main{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,34%);min-height:0}
:where(.tp) .panel{padding:14px 16px;display:flex;flex-direction:column;gap:9px;overflow-x:hidden;overflow-y:auto;border-left:1px solid var(--line);background:var(--surface);order:2}
:where(.tp) .stage{order:1;position:relative;min-height:0;min-width:0;background:var(--bg)}
:where(.tp) #board{position:absolute;inset:0;padding:12px 16px;display:flex;flex-direction:column;gap:10px;overflow:hidden;font-variant-numeric:tabular-nums}
:where(.tp) #scene *{vector-effect:non-scaling-stroke}
:where(.tp) #handle{cursor:grab}
:where(.tp) .tri{cursor:pointer}
:where(.tp) .kick{font-size:12px;color:var(--muted);font-weight:500}
:where(.tp) .panel h2{margin:0;font-size:clamp(16px,calc(1.6*var(--vw)),21px);line-height:1.3;font-weight:600}
:where(.tp) .prompt{margin:0;font-size:14px;line-height:1.45}
:where(.tp) .opts{display:grid;gap:6px}
:where(.tp) .opt{text-align:left;padding:7px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font:inherit;font-size:14px;font-weight:600;color:var(--ink);cursor:pointer}
:where(.tp) .opt:hover:not(:disabled){border-color:var(--primary)}
:where(.tp) .opt.sel{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}
:where(.tp) .opt.wrong{border-color:#F2B79B;background:var(--warn-soft);color:var(--warn)}
:where(.tp) .opt.right{border-color:var(--good);background:var(--good-soft);color:var(--good)}
:where(.tp) .opt:disabled{cursor:default}
:where(.tp) .entry{display:flex;gap:8px;align-items:stretch}
:where(.tp) .entry input{flex:1 1 auto;min-width:0;font:inherit;font-size:18px;font-weight:600;font-variant-numeric:tabular-nums;padding:6px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
:where(.tp) .entry input:focus{outline:3px solid var(--accent);outline-offset:1px;border-color:var(--primary)}
:where(.tp) .entry .btn{flex:0 0 auto}
:where(.tp) .read{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:14px}
:where(.tp) .read .long{background:var(--good-soft);color:var(--good);font-weight:700}
:where(.tp) .chain{display:grid;gap:3px;margin:0;padding:0;list-style:none;font-size:13.5px}
:where(.tp) .chain li{display:flex;gap:8px;align-items:flex-start;padding:4px 8px;border-radius:8px;background:var(--good-soft);line-height:1.35}
:where(.tp) .chain li b{flex:0 0 auto;color:var(--good);font-weight:700}
:where(.tp) .chain li span{min-width:0;font-variant-numeric:tabular-nums}
:where(.tp) .tag2{font-size:12.5px;color:var(--muted)}
:where(.tp) .read div{display:flex;justify-content:space-between;gap:6px;padding:4px 8px;border-radius:8px;background:var(--bg)}
:where(.tp) .read b{font-variant-numeric:tabular-nums}
:where(.tp) .read .ratio{grid-column:1/-1;background:var(--good-soft);color:var(--good);font-weight:700}
:where(.tp) .dots{display:flex;gap:6px;align-items:center;font-size:12px;color:var(--muted)}
:where(.tp) .dots i{width:10px;height:10px;border-radius:50%;background:var(--line);flex:none}
:where(.tp) .dots i.on{background:var(--good)}
:where(.tp) .done{display:grid;gap:3px}
:where(.tp) .done div{font-size:13px;color:var(--good);font-weight:600}
:where(.tp) .work{padding:8px 12px;border-radius:10px;background:var(--bg);border:2px dashed var(--line);font-size:13.5px;line-height:1.45;font-variant-numeric:tabular-nums}
:where(.tp) footer{display:flex;justify-content:center;flex-wrap:wrap;gap:8px;padding:8px 12px;background:var(--surface);border-top:1px solid var(--line)}
:where(.tp) footer svg{width:16px;height:16px;flex:none}
:where(.tp) .btn.primary.nudge{animation:nb 1s ease-in-out infinite}
@keyframes nb{0%,100%{transform:scale(1);outline:3px solid rgba(74,77,201,0)}50%{transform:scale(1.09);outline:3px solid rgba(74,77,201,.5)}}
@media (prefers-reduced-motion:reduce){:where(.tp) .btn.primary.nudge{animation:none;outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .ccard .recap{grid-template-columns:1fr}
:where(.tp.portrait) main{grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto}
:where(.tp.portrait) .panel{order:2;border-left:0;border-top:1px solid var(--line);max-height:calc(50*var(--vh));padding:8px 14px;gap:6px}
:where(.tp.portrait) .kick{display:none}
:where(.tp.portrait) .steps li span{display:none}
:where(.tp.portrait) .steps li{padding:1px}
:where(.tp.portrait) .steps li b{width:21px;height:21px;font-size:12px}
:where(.tp.portrait) .steps{gap:2px}
:where(.tp.portrait) .ttl{font-size:14px;white-space:normal;line-height:1.15}
:where(.tp.portrait) .hr{gap:6px}
:where(.tp.portrait) .ibtn{width:32px;height:32px}
:where(.tp.portrait) footer{gap:6px;padding:8px}
:where(.tp.portrait) .btn{padding:8px 10px;font-size:13px}
:where(.tp.portrait) .btn .tx{display:none}
:where(.tp.portrait) .btn.primary .tx{display:inline}
:where(.tp.portrait) .opt{padding:6px 10px}
:where(.tp.short) header{padding:5px 12px}
:where(.tp.short) .steps li span{display:none}
:where(.tp.short) .steps li{padding:2px}
:where(.tp.short) .panel{padding:6px 12px;gap:4px}
:where(.tp.short) .panel h2{font-size:15px}
:where(.tp.short) .kick,:where(.tp.short) .p-opt{display:none}
:where(.tp.short) .prompt{font-size:12.5px;line-height:1.35}
:where(.tp.short) .fb,:where(.tp.short) .hint{font-size:12.5px;padding:5px 10px}
:where(.tp.short) .opt{padding:4px 10px;font-size:13px}
:where(.tp.short) .opts{gap:4px}
:where(.tp.short) .entry input{font-size:16px;padding:3px 10px}
:where(.tp.short) .read{font-size:12.5px;gap:3px 8px}
:where(.tp.short) .read div{padding:2px 8px}
:where(.tp.short) .work{padding:4px 10px;font-size:12.5px}
:where(.tp.short) .done div{font-size:12px}
:where(.tp.short) .chain{font-size:12.5px;gap:2px}
:where(.tp.short) .chain li{padding:2px 8px}
:where(.tp.short) footer{padding:5px 10px;flex-wrap:nowrap}
:where(.tp.short) .btn{padding:6px 10px;font-size:13px}
:where(.tp.short) .btn .tx{display:none}
:where(.tp.short) .btn.primary .tx{display:inline}
:where(.tp.mid) .btn .tx{display:none}
:where(.tp.mid) .btn.primary .tx{display:inline}
@media (prefers-reduced-motion:reduce){:where(.tp),:where(.tp) *{transition:none!important}}
:where(.tp) .slots{display:grid;grid-template-columns:repeat(3,1fr);gap:8px}
:where(.tp) .slots label{display:grid;gap:2px;font-size:13px;font-weight:700;color:var(--muted);text-align:center}
:where(.tp) .slots input,:where(.tp) .in1{width:100%;min-width:0;font:inherit;font-size:20px;font-weight:700;font-variant-numeric:tabular-nums;text-align:center;padding:6px 4px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
:where(.tp) .slots input:focus,:where(.tp) .in1:focus{outline:3px solid var(--accent);outline-offset:1px;border-color:var(--primary)}
:where(.tp) .acts{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
:where(.tp) .picker{display:grid;grid-template-columns:repeat(10,1fr);gap:3px}
:where(.tp) .picker button{font:inherit;font-size:13px;font-weight:600;padding:5px 0;border-radius:8px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;font-variant-numeric:tabular-nums}
:where(.tp) .picker button:hover{border-color:var(--primary)}
:where(.tp) .chips{display:flex;gap:6px;flex-wrap:wrap}
:where(.tp) .chip2{font:inherit;font-size:14px;font-weight:700;padding:5px 12px;border-radius:999px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;font-variant-numeric:tabular-nums;white-space:nowrap}
:where(.tp) .chip2[aria-pressed="true"]{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}
:where(.tp) .stepper{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600}
:where(.tp) .stepper span.l{flex:1}
/* TSX only: the stepper label (Change x) stays on one line; the panel's auto-fit zoom backs off instead */
:where(.tp) .stepper span.l{white-space:nowrap}
:where(.tp) .stepper button{flex:none}
:where(.tp) .stepper button{width:40px;height:40px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font:inherit;font-size:20px;font-weight:700;color:var(--ink);cursor:pointer}
:where(.tp) .stepper button:disabled{opacity:.4;cursor:default}
:where(.tp) .stepper b{min-width:28px;text-align:center;font-variant-numeric:tabular-nums;font-size:20px}
:where(.tp) .pend{padding:8px 10px;border-radius:12px;border:2px dashed var(--accent);background:var(--accent-soft);display:grid;gap:6px;font-size:14px}
:where(.tp) .pend b{font-variant-numeric:tabular-nums}
:where(.tp) .count{font-size:13px;color:var(--muted)}
:where(.tp) .count b{color:var(--ink)}
:where(.tp.short) .slots input,:where(.tp.short) .in1{font-size:17px;padding:3px 4px}
:where(.tp.short) .slots label{font-size:12px;gap:1px}
:where(.tp.short) .picker button{padding:2px 0;font-size:12px}
:where(.tp.short) .pend{padding:5px 8px;gap:4px}
:where(.tp.short) .chip2{padding:3px 10px}
:where(.tp.short) .stepper button{width:34px;height:34px}
:where(.tp.short) .slots{gap:6px}
:where(.tp) .eq{display:flex;align-items:baseline;justify-content:space-between;gap:12px;flex-wrap:wrap}
:where(.tp) .eq b{font-size:clamp(22px,calc(3*var(--vw)),34px);font-weight:700;letter-spacing:.5px}
:where(.tp) .eq span{font-size:14px;font-weight:600;color:var(--primary-ink)}
:where(.tp) .cnt{display:grid;gap:4px;font-size:14px;font-weight:600}
:where(.tp) .cnt .bar{height:8px;border-radius:999px;background:var(--line);overflow:hidden}
:where(.tp) .cnt .bar i{display:block;height:100%;background:var(--primary);transition:width .1s}
:where(.tp) .cnt.run .bar i{background:var(--accent)}
:where(.tp) .cmp{display:grid;grid-template-columns:minmax(0,.7fr) minmax(0,.7fr) minmax(0,1fr) minmax(0,1.5fr) minmax(0,1.3fr);gap:6px;align-items:stretch}
:where(.tp) .cell{background:var(--surface);border:2px solid var(--line);border-radius:12px;padding:6px 8px;min-width:0;display:grid;gap:2px;text-align:center}
:where(.tp) .cell small{font-size:12px;font-weight:600;color:var(--muted);line-height:1.2}
:where(.tp) .cell b{font-size:clamp(16px,calc(2*var(--vw)),24px);font-weight:700;overflow-wrap:anywhere}
/* TSX only: a result value (5² = 25, 0 (match)) stays on ONE line; fitCellB() steps its font down when the cell is too narrow for it */
:where(.tp) .cell{grid-template-columns:minmax(0,1fr)}
:where(.tp) .cell b{white-space:nowrap}
:where(.tp) .cell.exact{border-color:var(--good);background:var(--good-soft)}
:where(.tp) .cell.exact b{color:var(--good)}
:where(.tp) .cell.near{border-color:var(--accent);background:var(--accent-soft)}
:where(.tp) .cmp-note{font-size:14px;font-weight:600;min-height:20px}
:where(.tp) .cmp-note.exact{color:var(--good)}
:where(.tp) .cmp-note.near{color:#B04A00}
:where(.tp) .tbl{width:100%;border-collapse:collapse;font-size:14px}
:where(.tp) .tbl th{font-size:12px;font-weight:600;color:var(--muted);text-align:left;padding:2px 8px;border-bottom:2px solid var(--line);white-space:nowrap}
:where(.tp) .tbl td{padding:3px 8px;border-bottom:1px solid var(--line);white-space:nowrap}
:where(.tp) .tbl tr.exact td{background:var(--good-soft);color:var(--good);font-weight:700}
:where(.tp) .tbl tr.near td{background:var(--accent-soft);color:#B04A00;font-weight:600}
:where(.tp) .tbl .tag{font-size:12px;color:var(--muted);font-weight:500}
:where(.tp) .tblbox{min-height:0;flex:1 1 auto;overflow:hidden}
:where(.tp) .tbltitle{font-size:13px;font-weight:600;color:var(--muted);margin:0 0 2px}
:where(.tp) .sumbox{display:grid;grid-template-columns:1fr 1fr;gap:10px}
:where(.tp) .sumbox>div{background:var(--surface);border:2px solid var(--line);border-radius:12px;padding:8px 12px;display:grid;gap:3px;font-size:14px;align-content:start}
:where(.tp) .sumbox h3{margin:0;font-size:14px}
:where(.tp) .sumbox .good{border-color:var(--good)}
:where(.tp) .sumbox .warn{border-color:var(--accent)}
:where(.tp) .note{padding:8px 12px;border-radius:10px;background:var(--primary-soft);color:var(--primary-ink);font-size:13.5px;line-height:1.4;font-weight:600}
:where(.tp.portrait) .cmp{grid-template-columns:repeat(3,minmax(0,1fr))}
:where(.tp.portrait) .sumbox{grid-template-columns:1fr}
:where(.tp.short) #board{padding:6px 12px;gap:5px}
:where(.tp.short) .eq b{font-size:20px}
:where(.tp.short) .cell{padding:3px 6px}
:where(.tp.short) .cell b{font-size:16px}
:where(.tp.short) .tbl td{padding:1px 6px}
:where(.tp.short) .tbl th{padding:1px 6px}
:where(.tp.short) .cnt{font-size:13px;gap:2px}
:where(.tp.short) .cmp-note{font-size:13px;min-height:16px}
:where(.tp.short) .sumbox>div{padding:5px 8px;font-size:13px}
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
:where(.tp.roomy) .opt,:where(.tp.roomy) .toggle,:where(.tp.roomy) .pair{font-size:var(--pf)}
:where(.tp.roomy) .opt{padding:calc(var(--pf)*.4) calc(var(--pf)*.8)}
:where(.tp.roomy) .entry input,:where(.tp.roomy) .in1,:where(.tp.roomy) .slots input{font-size:calc(var(--pf)*1.2);padding:calc(var(--pf)*.3) calc(var(--pf)*.7)}
:where(.tp.roomy) .panel .btn{font-size:var(--pf);padding:calc(var(--pf)*.4) var(--pf)}
:where(.tp.roomy) .fb,:where(.tp.roomy) .hint,:where(.tp.roomy) .work,:where(.tp.roomy) .detail{font-size:calc(var(--pf)*.92);line-height:1.4}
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
:where(.tp) .pin{display:flex;flex-direction:column;gap:inherit;min-width:0}
:where(.tp.roomy) #board{zoom:var(--g,1)}
:where(.tp.roomy) .steps{gap:calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li{font-size:max(14px,calc(var(--pf)*.9));gap:calc(var(--pf)*.4);padding:calc(var(--pf)*.25) calc(var(--pf)*.7) calc(var(--pf)*.25) calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li b{width:max(24px,calc(var(--pf)*1.5));height:max(24px,calc(var(--pf)*1.5));font-size:max(13px,calc(var(--pf)*.8))}
`;

// UA defaults the HTML relies on and the CV's Tailwind preflight resets (<h3> is bold in a browser; zero specificity, so the HTML's own rules win)
const CSS_UA = `:where(.tp) h3{font-weight:700}`;

// ---- the frame: everything the HTML read from the WINDOW is read from the measured BOX instead ----
const PANEL_FILL = 0.8;
// TSX only: the comparison cells' value text (5² = 25, 0 (match), 9³ = 729) must not break into two lines ("(match" / ")"), so its font steps
// down until it fits the cell's width (never under 12px, and only when it is too long; short values keep the full size).
function fitCellB(el: HTMLElement | null) {
  if (!el || !el.isConnected) return;
  el.style.fontSize = '';
  let px = parseFloat(getComputedStyle(el).fontSize) || 16;
  const floor = Math.min(px, 12);
  while (el.scrollWidth > el.clientWidth + 1 && px > floor) {
    px = Math.max(floor, px - 1);
    el.style.fontSize = px + 'px';
  }
}
function frameOf(W: number, H: number) {
  const u = Math.min(W, 1.75 * H) / 100;                        // the HTML's --u
  const roomy = W >= 701 && H >= 431;                           // @media (min-width:701px) and (min-height:431px)
  const pf = clamp(1.35 * u, 14, 24);                           // the HTML's --pf (right-panel text size, roomy only)
  return {
    short: H <= 430, portrait: W <= 700 && H > W, roomy, mid: W <= 1000 && H >= 431, land: W >= H,
    u, pf, g: roomy ? clamp(pf / 11, 1, 1.8) : 1,               // g = left-side gain (the HTML's gScale())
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

// ---- the right panel auto-fit (the HTML's fitPanel + fitList). Usage:
//   const panelRef = useFitPanel(sig, F.roomy, '.log');   // sig = string that changes whenever the panel CONTENT changes
//   <div className="panel" ref={panelRef}><div className="pin">…all panel content…</div></div>
// '.pin' is the ONLY child of .panel (CSS: .pin{display:flex;flex-direction:column;gap:inherit;min-width:0}).
// listSel = a growing list inside the panel that scrolls by itself ('.log', '.rows' …) or '' for none.
function useFitPanel(sig: string, roomy: boolean, listSel: string) {
  const panelRef = useRef<HTMLDivElement | null>(null);
  useEffect(() => {
    const p = panelRef.current;
    const w = p && (p.firstElementChild as HTMLElement | null);
    if (!p || !w) return;
    const lg = listSel ? (w.querySelector(listSel) as HTMLElement | null) : null;
    const zs = (z: number) => ((w.style as any).zoom = String(z));
    if (lg) lg.style.maxHeight = '';
    p.style.paddingBottom = '';
    zs(1);
    const wcss = (window as any).CSS;   // NOT the module-level `CSS` string below: it shadows the global
    const zoomOK = !!(wcss && wcss.supports && wcss.supports('zoom', '1.5'));
    if (p.clientHeight && roomy && zoomOK) {
      const over = () =>
        p.scrollHeight > p.clientHeight + 1 ||
        p.scrollWidth > p.clientWidth + 1 ||
        Array.prototype.some.call(w.querySelectorAll('*'), (e: any) => e.scrollWidth > e.clientWidth + 1);
      if (!over()) {
        p.style.paddingBottom = (parseFloat(getComputedStyle(p).paddingBottom) || 0) + (1 - PANEL_FILL) * p.clientHeight + 'px'; // keep the bottom 20% free
        let lo = 1, hi = 2;
        if (!over()) {
          zs(hi);
          if (over()) {
            for (let i = 0; i < 9; i++) { const mid = (lo + hi) / 2; zs(mid); if (over()) hi = mid; else lo = mid; }
            zs(lo);
          }
        }
        p.style.paddingBottom = '';
      }
    }
    if (lg) {   // the list scrolls by itself: if the panel is still too tall at 1x, shrink the list (never below ~1.3 rows)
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
  let ctx: any = null;
  let master: any = null;
  let on = true;
  const A = () => {
    if (!on) return null;
    try {
      if (!ctx) {
        const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (!AC) return null;
        ctx = new AC();
        master = ctx.createGain();
        master.gain.value = 0.8;
        master.connect(ctx.destination);
      }
      if (ctx.state === 'suspended') ctx.resume();
      return ctx;
    } catch {
      return null;
    }
  };
  const tone = (f: number, t: number, d: number, type?: string, v?: number, f2?: number) => {
    const c = A();
    if (!c) return;
    const o = c.createOscillator();
    const g = c.createGain();
    const t0 = c.currentTime + t;
    o.type = type || 'sine';
    o.frequency.setValueAtTime(f, t0);
    if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v || 0.15, t0 + 0.012);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    o.connect(g);
    g.connect(master);
    o.start(t0);
    o.stop(t0 + d + 0.03);
  };
  const sweep = (d: number, v: number, f1: number, f2: number) => {
    const c = A();
    if (!c) return;
    const n = Math.floor(c.sampleRate * d);
    const buf = c.createBuffer(1, n, c.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource();
    const fl = c.createBiquadFilter();
    const g = c.createGain();
    const t0 = c.currentTime;
    s.buffer = buf;
    fl.type = 'bandpass';
    fl.Q.value = 2.2;
    fl.frequency.setValueAtTime(f1, t0);
    fl.frequency.exponentialRampToValueAtTime(f2, t0 + d);
    g.gain.setValueAtTime(0.0001, t0);
    g.gain.exponentialRampToValueAtTime(v, t0 + d * 0.35);
    g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
    s.connect(fl);
    fl.connect(g);
    g.connect(master);
    s.start(t0);
  };
  const run = (fs: number[], gap: number, d: number, v: number, type?: string) => fs.forEach((f, i) => tone(f, i * gap, d, type || 'sine', v));
  const cues: Record<string, (a?: any) => void> = {
    click: () => tone(880, 0, 0.05, 'triangle', 0.1),
    tap: () => tone(660, 0, 0.07, 'sine', 0.13),
    draw: () => tone(360, 0, 0.16, 'sine', 0.14, 820),
    place: () => {
      tone(210, 0, 0.11, 'sine', 0.2, 120);
      tone(520, 0, 0.04, 'triangle', 0.06);
    },
    snap: () => tone(1250, 0, 0.05, 'sine', 0.08),
    count: (i?: number) => tone(520 + 55 * (i || 0), 0, 0.09, 'triangle', 0.13),
    good: () => {
      tone(523, 0, 0.12, 'sine', 0.15);
      tone(784, 0.09, 0.2, 'sine', 0.15);
    },
    bad: () => {
      tone(190, 0, 0.13, 'sawtooth', 0.06);
      tone(150, 0.11, 0.17, 'sawtooth', 0.06);
    },
    hint: () => {
      tone(1047, 0, 0.35, 'sine', 0.09);
      tone(1568, 0.02, 0.3, 'sine', 0.05);
    },
    undo: () => tone(520, 0, 0.12, 'triangle', 0.11, 300),
    reset: () => {
      tone(600, 0, 0.09, 'triangle', 0.11);
      tone(450, 0.09, 0.09, 'triangle', 0.11);
      tone(320, 0.18, 0.12, 'triangle', 0.11);
    },
    start: () => run([392, 523, 659, 784], 0.07, 0.16, 0.13),
    stage: () => run([523, 659, 784, 1047], 0.08, 0.22, 0.13),
    whoosh: () => sweep(0.55, 0.12, 300, 2200),
    fit: () => {
      tone(880, 0, 0.4, 'sine', 0.11);
      tone(1320, 0, 0.3, 'sine', 0.07);
    },
    win: () => {
      run([523, 659, 784, 1047, 1319], 0.09, 0.3, 0.13);
      tone(2093, 0.45, 0.5, 'sine', 0.05);
    },
    finish: () => {
      run([392, 523, 659, 784, 1047], 0.08, 0.25, 0.13);
      run([523, 659, 784, 1047, 1319, 1568], 0.11, 0.55, 0.07, 'triangle');
    },
  };
  return {
    cue: (n: string, a?: any) => {
      try {
        if (cues[n]) cues[n](a);
      } catch {}
    },
    set: (v: boolean) => {
      on = !!v;
    },
  };
})();

// ---------- maths (ported verbatim) ----------
const LIM = 20;
const TOTAL = (LIM * (LIM + 1)) / 2; // pairs x <= y <= 20
const SUP: Record<number, string> = { 2: '²', 3: '³' };
const SEQ = ['ask', 'squares', 'cubes', 'near', 'proof', 'final'];
const HINT_N: Record<string, number> = { ask: 2, squares: 3, cubes: 3, near: 3, proof: 3 };

const nearest = (s: number, n: number) => {
  const z = Math.max(1, Math.round(Math.pow(s, 1 / n)));
  let best: any = null;
  for (let c = Math.max(1, z - 1); c <= z + 1; c++) {
    const d = Math.abs(s - Math.pow(c, n));
    if (!best || d < best.d) best = { z: c, p: Math.pow(c, n), d, below: s < Math.pow(c, n) };
  }
  return best;
};
const evalC = (x: number, y: number, n: number) => {
  const s = Math.pow(x, n) + Math.pow(y, n);
  const b = nearest(s, n);
  return { x, y, n, sum: s, z: b.z, p: b.p, d: b.d, exact: b.d === 0, near: b.d === 1 && x >= 2 && s >= 100, below: b.below };
};
const rowsFor = (hAvail: number) => Math.max(1, Math.min(8, Math.floor(hAvail / 26)));

type Fb = { kind: string; key: string; vars?: Record<string, any> } | null;
const fresh = () => ({
  si: 0,
  power: 2,
  x: 3,
  y: 4,
  pred: null as string | null,
  rows: [] as any[],
  finds: { 2: [], 3: [] } as Record<number, any[]>,
  searched: { 2: null, 3: null } as Record<number, any>,
  run: null as any,
  cnt: 0,
  cur: null as any,
  near68: false,
  qOK: false,
  att: 0,
  proofOK: false,
  proofTries: 0,
  fb: null as Fb,
  hintN: 0,
  hCount: 0,
  cmpCount: 0,
  typed: '',
  wrongOpts: {} as Record<string, number>,
  wrongTotal: 0,
});

const TICK = '\u2713'; // the typographic check mark the HTML prints (a text glyph, not an icon)
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Power Sum Hunter', hi: 'घात-योग खोजी', gu: 'ઘાત-સરવાળો શોધક' },
  startTag: { en: 'Search. Test. Discover.', hi: 'खोजो। परखो। जानो।', gu: 'શોધો. ચકાસો. જાણો.' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  svgAria: { en: 'The equation x to the n plus y to the n equals z to the n with a question mark', hi: 'समीकरण x की घात n जमा y की घात n बराबर z की घात n, साथ में एक प्रश्नचिह्न', gu: 'સમીકરણ x ની ઘાત n વત્તા y ની ઘાત n બરાબર z ની ઘાત n, સાથે એક પ્રશ્નચિહ્ન' },
  sndOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  sndOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  boardAria: { en: 'Search table', hi: 'खोज तालिका', gu: 'શોધ કોષ્ટક' },
  st1: { en: 'Question', hi: 'प्रश्न', gu: 'પ્રશ્ન' },
  st2: { en: 'Squares', hi: 'वर्ग', gu: 'ચોરસ' },
  st3: { en: 'Cubes', hi: 'घन', gu: 'ઘન' },
  st4: { en: 'Near miss', hi: 'नज़दीकी चूक', gu: 'નજીકની ચૂક' },
  st5: { en: 'Proof?', hi: 'प्रमाण?', gu: 'સાબિતી?' },
  done: { en: 'Done', hi: 'पूरा हुआ', gu: 'પૂર્ણ' },
  kick: { en: 'Step {g} of 5: {name}', hi: 'चरण {g} / 5: {name}', gu: 'પગલું {g} / 5: {name}' },
  T_ask: { en: 'A question about searching', hi: 'खोज के बारे में एक प्रश्न', gu: 'શોધ વિશે એક પ્રશ્ન' },
  T_squares: { en: 'Search squares', hi: 'वर्गों में खोजो', gu: 'ચોરસમાં શોધો' },
  T_cubes: { en: 'Search cubes', hi: 'घनों में खोजो', gu: 'ઘનમાં શોધો' },
  T_near: { en: 'A near miss', hi: 'एक नज़दीकी चूक', gu: 'એક નજીકની ચૂક' },
  T_proof: { en: 'Search versus proof', hi: 'खोज बनाम प्रमाण', gu: 'શોધ વિરુદ્ધ સાબિતી' },
  T_final: { en: 'What you found', hi: 'तुमने क्या पाया', gu: 'તમે શું શોધ્યું' },
  p_ask: { en: 'If we search enough numbers, will we eventually find a solution of xⁿ + yⁿ = zⁿ?', hi: 'अगर हम काफ़ी संख्याओं में खोजें, तो क्या हमें xⁿ + yⁿ = zⁿ का कोई हल मिल ही जाएगा?', gu: 'જો આપણે પૂરતી સંખ્યાઓમાં શોધીએ, તો શું આપણને xⁿ + yⁿ = zⁿ નો કોઈ ઉકેલ મળી જ જશે?' },
  p_squares: { en: 'Choose x and y. Compare x² + y² with the nearest perfect square, then search every pair up to 20.', hi: 'x और y चुनो। x² + y² की तुलना निकटतम पूर्ण वर्ग से करो, फिर 20 तक की हर जोड़ी में खोजो।', gu: 'x અને y પસંદ કરો. x² + y² ને નજીકના પૂર્ણ વર્ગ સાથે સરખાવો, પછી 20 સુધીની દરેક જોડીમાં શોધો.' },
  p_cubes: { en: 'Now cubes. Search for x³ + y³ = z³ with x and y up to 20.', hi: 'अब घन। x और y को 20 तक लेकर x³ + y³ = z³ खोजो।', gu: 'હવે ઘન. x અને y ને 20 સુધી લઈ x³ + y³ = z³ શોધો.' },
  p_near: { en: 'Set x = 6 and y = 8 with cubes and press Compare.', hi: 'घन चुनकर x = 6 और y = 8 रखो और तुलना करो दबाओ।', gu: 'ઘન પસંદ કરી x = 6 અને y = 8 મૂકો અને સરખાવો દબાવો.' },
  p_nearq: { en: 'What is the difference between 6³ + 8³ and the nearest perfect cube?', hi: '6³ + 8³ और निकटतम पूर्ण घन के बीच अंतर कितना है?', gu: '6³ + 8³ અને નજીકના પૂર્ણ ઘન વચ્ચે કેટલો તફાવત છે?' },
  p_proof: { en: 'After the search, does checking many cases prove that no solution exists for every positive integer?', hi: 'खोज के बाद, क्या कई मामले जाँच लेने से यह सिद्ध हो जाता है कि हर धनात्मक पूर्णांक के लिए कोई हल नहीं है?', gu: 'શોધ પછી, શું ઘણા કિસ્સા તપાસવાથી સાબિત થાય છે કે દરેક ધન પૂર્ણાંક માટે કોઈ ઉકેલ નથી?' },
  fin1b: { en: 'Experiment', hi: 'प्रयोग', gu: 'પ્રયોગ' },
  fin1: { en: ' can find examples or check finitely many cases. ', hi: ' से उदाहरण मिल सकते हैं या सीमित मामले जाँचे जा सकते हैं। ', gu: ' વડે ઉદાહરણો મળી શકે અથવા મર્યાદિત કિસ્સા તપાસી શકાય. ' },
  fin2b: { en: 'Proof', hi: 'प्रमाण', gu: 'સાબિતી' },
  fin2: { en: " is needed for every positive integer. This tool did not prove Fermat's Last Theorem.", hi: ' हर धनात्मक पूर्णांक के लिए ज़रूरी है। इस टूल ने फ़र्मा की अंतिम प्रमेय सिद्ध नहीं की।', gu: ' દરેક ધન પૂર્ણાંક માટે જરૂરી છે. આ ટૂલે ફર્મેટનું અંતિમ પ્રમેય સાબિત કર્યું નથી.' },
  a_Yes: { en: 'Yes', hi: 'हाँ', gu: 'હા' },
  a_No: { en: 'No', hi: 'नहीं', gu: 'ના' },
  'a_Not sure': { en: 'Not sure', hi: 'पक्का नहीं', gu: 'ખાતરી નથી' },
  chip2: { en: 'Squares (n = 2)', hi: 'वर्ग (n = 2)', gu: 'ચોરસ (n = 2)' },
  chip3: { en: 'Cubes (n = 3)', hi: 'घन (n = 3)', gu: 'ઘન (n = 3)' },
  chgx: { en: 'Change x', hi: 'x बदलो', gu: 'x બદલો' },
  chgy: { en: 'Change y', hi: 'y बदलो', gu: 'y બદલો' },
  smaller: { en: '{k} smaller', hi: '{k} छोटा करो', gu: '{k} નાનું કરો' },
  bigger: { en: '{k} bigger', hi: '{k} बड़ा करो', gu: '{k} મોટું કરો' },
  compare: { en: 'Compare', hi: 'तुलना करो', gu: 'સરખાવો' },
  search: { en: 'Search', hi: 'खोजो', gu: 'શોધો' },
  check: { en: 'Check', hi: 'जाँचो', gu: 'તપાસો' },
  inLbl: { en: 'Difference', hi: 'अंतर', gu: 'તફાવત' },
  inPh: { en: 'difference = ?', hi: 'अंतर = ?', gu: 'તફાવત = ?' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  finishBtn: { en: 'Finish', hi: 'समाप्त करो', gu: 'પૂર્ણ કરો' },
  finishedBtn: { en: 'Finished ' + TICK, hi: 'पूरा हुआ ' + TICK, gu: 'પૂર્ણ થયું ' + TICK },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  h_ask_0: { en: 'You could try some numbers and see. But how many numbers are there to try?', hi: 'तुम कुछ संख्याएँ आज़माकर देख सकते हो। पर आज़माने के लिए कितनी संख्याएँ हैं?', gu: 'તમે થોડી સંખ્યાઓ અજમાવી જોઈ શકો. પણ અજમાવવા માટે કેટલી સંખ્યાઓ છે?' },
  h_ask_1: { en: 'Think about whether a search can ever check every positive integer.', hi: 'सोचो: क्या कोई खोज कभी हर धनात्मक पूर्णांक को जाँच सकती है?', gu: 'વિચારો: શું કોઈ શોધ ક્યારેય દરેક ધન પૂર્ણાંકને તપાસી શકે?' },
  h_squares_0: { en: 'Choose x and y, then compare x² + y² with the nearest perfect square.', hi: 'x और y चुनो, फिर x² + y² की तुलना निकटतम पूर्ण वर्ग से करो।', gu: 'x અને y પસંદ કરો, પછી x² + y² ને નજીકના પૂર્ણ વર્ગ સાથે સરખાવો.' },
  h_squares_1: { en: 'Try x = 3 and y = 4.', hi: 'x = 3 और y = 4 आज़माओ।', gu: 'x = 3 અને y = 4 અજમાવો.' },
  h_squares_2: { en: 'Press Search to check every pair up to 20.', hi: '20 तक की हर जोड़ी जाँचने के लिए खोजो दबाओ।', gu: '20 સુધીની દરેક જોડી તપાસવા શોધો દબાવો.' },
  h_cubes_0: { en: 'Choose Cubes (n = 3) and press Search.', hi: 'घन (n = 3) चुनो और खोजो दबाओ।', gu: 'ઘન (n = 3) પસંદ કરો અને શોધો દબાવો.' },
  h_cubes_1: { en: 'Look at the difference: is any difference 0?', hi: 'अंतर देखो: क्या कोई अंतर 0 है?', gu: 'તફાવત જુઓ: શું કોઈ તફાવત 0 છે?' },
  h_cubes_2: { en: 'A difference of 0 would be an exact match.', hi: 'अंतर 0 होना ठीक मेल होगा।', gu: 'તફાવત 0 હોય તો તે ચોક્કસ મેળ હોય.' },
  h_near_0: { en: 'Choose Cubes, set x = 6 and y = 8, then press Compare.', hi: 'घन चुनो, x = 6 और y = 8 रखो, फिर तुलना करो दबाओ।', gu: 'ઘન પસંદ કરો, x = 6 અને y = 8 મૂકો, પછી સરખાવો દબાવો.' },
  h_near_1: { en: 'Work out 6³ + 8³ and compare it with 9³.', hi: '6³ + 8³ निकालो और उसकी तुलना 9³ से करो।', gu: '6³ + 8³ શોધો અને તેને 9³ સાથે સરખાવો.' },
  h_near_2: { en: 'The difference is small, but it is not 0.', hi: 'अंतर छोटा है, पर 0 नहीं है।', gu: 'તફાવત નાનો છે, પણ 0 નથી.' },
  h_proof_0: { en: 'We checked 210 cases. How many positive integers are there?', hi: 'हमने 210 मामले जाँचे। धनात्मक पूर्णांक कितने हैं?', gu: 'આપણે 210 કિસ્સા તપાસ્યા. ધન પૂર્ણાંકો કેટલા છે?' },
  h_proof_1: { en: 'A search can only look at finitely many cases.', hi: 'कोई खोज केवल सीमित मामले ही देख सकती है।', gu: 'શોધ ફક્ત મર્યાદિત કિસ્સા જ જોઈ શકે.' },
  h_proof_2: { en: 'Can a finite search settle a statement about every positive integer?', hi: 'क्या सीमित खोज हर धनात्मक पूर्णांक के बारे में कथन तय कर सकती है?', gu: 'શું મર્યાદિત શોધ દરેક ધન પૂર્ણાંક વિશેના વિધાનનો નિર્ણય કરી શકે?' },
  f_exact: { en: 'Exact match: {x}{S} + {y}{S} = {sum} = {z}{S}. The two sides are equal.', hi: 'ठीक मेल: {x}{S} + {y}{S} = {sum} = {z}{S}। दोनों पक्ष बराबर हैं।', gu: 'ચોક્કસ મેળ: {x}{S} + {y}{S} = {sum} = {z}{S}. બંને બાજુઓ સરખી છે.' },
  f_near: { en: 'Near miss: {sum} and {z}{S} = {p} differ by {d}, but they are not equal.', hi: 'नज़दीकी चूक: {sum} और {z}{S} = {p} में {d} का अंतर है, पर वे बराबर नहीं हैं।', gu: 'નજીકની ચૂક: {sum} અને {z}{S} = {p} વચ્ચે {d} નો તફાવત છે, પણ તે સરખા નથી.' },
  f_cmp: { en: '{sum} is {d} {dir} the {np} ({z}{S} = {p}). Not equal.', hi: '{sum}, {np} ({z}{S} = {p}) से {d} {dir} है। बराबर नहीं।', gu: '{sum}, {npo} ({z}{S} = {p}) કરતાં {d} {dir} છે. સરખું નથી.' },
  below: { en: 'below', hi: 'कम', gu: 'ઓછું' },
  above: { en: 'above', hi: 'ज़्यादा', gu: 'વધારે' },
  np2: { en: 'nearest perfect square', hi: 'निकटतम पूर्ण वर्ग', gu: 'નજીકનો પૂર્ણ વર્ગ' },
  np3: { en: 'nearest perfect cube', hi: 'निकटतम पूर्ण घन', gu: 'નજીકનો પૂર્ણ ઘન' },
  npo2: { en: 'nearest perfect square', hi: 'निकटतम पूर्ण वर्ग', gu: 'નજીકના પૂર્ણ વર્ગ' },
  npo3: { en: 'nearest perfect cube', hi: 'निकटतम पूर्ण घन', gu: 'નજીકના પૂર્ણ ઘન' },
  nm2: { en: 'squares', hi: 'वर्गों', gu: 'ચોરસ' },
  nm3: { en: 'cubes', hi: 'घनों', gu: 'ઘન' },
  f_search1: { en: 'Search finished: {total} of {total} cases checked for {nm} with x, y up to {lim}. Exact matches: {ex}.', hi: 'खोज पूरी: {nm} के लिए {total} में से {total} मामले जाँचे (x, y {lim} तक)। ठीक मेल: {ex}।', gu: 'શોધ પૂરી: {nm} માટે {total} માંથી {total} કિસ્સા તપાસ્યા (x, y {lim} સુધી). ચોક્કસ મેળ: {ex}.' },
  f_search_near: { en: ' Near misses (difference 1): {nr}.', hi: ' नज़दीकी चूक (अंतर 1): {nr}।', gu: ' નજીકની ચૂક (તફાવત 1): {nr}.' },
  f_search2: { en: ' This is an experimental search of a finite range, not a proof.', hi: ' यह सीमित खोज है, प्रमाण नहीं।', gu: ' આ મર્યાદિત શોધ છે, સાબિતી નથી.' },
  f_pred: { en: 'Prediction noted: “{v}”. Now let us investigate.', hi: 'अनुमान दर्ज हुआ: “{v}”। अब जाँच करते हैं।', gu: 'અનુમાન નોંધાયું: “{v}”. હવે તપાસ કરીએ.' },
  f_near_first: { en: 'First set x = 6 and y = 8 with cubes and press Compare.', hi: 'पहले घन चुनकर x = 6 और y = 8 रखो और तुलना करो दबाओ।', gu: 'પહેલાં ઘન પસંદ કરી x = 6 અને y = 8 મૂકો અને સરખાવો દબાવો.' },
  f_typenum: { en: 'Type a number.', hi: 'एक संख्या लिखो।', gu: 'એક સંખ્યા લખો.' },
  f_near_ok: { en: 'Yes: 6³ + 8³ = 728 and 9³ = 729, a difference of 1. It comes very close, but 728 ≠ 729, so it is not a solution. A near miss says nothing about other cases and is not a proof.', hi: 'हाँ: 6³ + 8³ = 728 और 9³ = 729, अंतर 1 है। यह बहुत पास आता है, पर 728 ≠ 729, इसलिए यह हल नहीं है। नज़दीकी चूक दूसरे मामलों के बारे में कुछ नहीं बताती और प्रमाण नहीं है।', gu: 'હા: 6³ + 8³ = 728 અને 9³ = 729, તફાવત 1 છે. તે ઘણું નજીક આવે છે, પણ 728 ≠ 729, તેથી તે ઉકેલ નથી. નજીકની ચૂક બીજા કિસ્સા વિશે કંઈ કહેતી નથી અને સાબિતી નથી.' },
  f_near_bad: { en: 'Not quite. Work out 6³ + 8³ and 9³, then subtract.', hi: 'ठीक नहीं। 6³ + 8³ और 9³ निकालो, फिर घटाओ।', gu: 'બરાબર નથી. 6³ + 8³ અને 9³ શોધો, પછી બાદબાકી કરો.' },
  f_proof_ok: { en: 'A search checks only finitely many cases. A statement about all positive integers needs a proof.', hi: 'खोज केवल सीमित मामले जाँचती है। सभी धनात्मक पूर्णांकों के बारे में कथन के लिए प्रमाण चाहिए।', gu: 'શોધ ફક્ત મર્યાદિત કિસ્સા તપાસે છે. બધા ધન પૂર્ણાંકો વિશેના વિધાન માટે સાબિતી જોઈએ.' },
  f_proof_bad: { en: 'Think again: we checked {total} cases. Are there only {total} positive integers?', hi: 'फिर सोचो: हमने {total} मामले जाँचे। क्या धनात्मक पूर्णांक केवल {total} ही हैं?', gu: 'ફરી વિચારો: આપણે {total} કિસ્સા તપાસ્યા. શું ધન પૂર્ણાંકો ફક્ત {total} જ છે?' },
  b_showed: { en: 'What the search showed', hi: 'खोज ने क्या दिखाया', gu: 'શોધે શું બતાવ્યું' },
  b_sq_h: { en: 'Squares (n = 2), up to {lim}', hi: 'वर्ग (n = 2), {lim} तक', gu: 'ચોરસ (n = 2), {lim} સુધી' },
  b_cu_h: { en: 'Cubes (n = 3), up to {lim}', hi: 'घन (n = 3), {lim} तक', gu: 'ઘન (n = 3), {lim} સુધી' },
  b_sq_res: { en: '{n} exact matches, e.g. {list}', hi: '{n} ठीक मेल, जैसे {list}', gu: '{n} ચોક્કસ મેળ, જેમ કે {list}' },
  b_cu_res: { en: '{n} exact matches. Near misses: {list}', hi: '{n} ठीक मेल। नज़दीकी चूक: {list}', gu: '{n} ચોક્કસ મેળ. નજીકની ચૂક: {list}' },
  b_ns: { en: 'not searched', hi: 'खोजा नहीं गया', gu: 'શોધ્યું નથી' },
  b_none: { en: 'none', hi: 'कोई नहीं', gu: 'કોઈ નહીં' },
  b_vs: { en: ' vs ', hi: ' बनाम ', gu: ' વિરુદ્ધ ' },
  b_final_note: { en: 'A search checks only finitely many cases. A statement about all positive integers needs a proof. This tool did not prove anything about every case.', hi: 'खोज केवल सीमित मामले जाँचती है। सभी धनात्मक पूर्णांकों के बारे में कथन के लिए प्रमाण चाहिए। इस टूल ने हर मामले के बारे में कुछ भी सिद्ध नहीं किया।', gu: 'શોધ ફક્ત મર્યાદિત કિસ્સા તપાસે છે. બધા ધન પૂર્ણાંકો વિશેના વિધાન માટે સાબિતી જોઈએ. આ ટૂલે દરેક કિસ્સા વિશે કંઈ સાબિત કર્યું નથી.' },
  b_first: { en: 'First exploration: n = 2', hi: 'पहली खोज: n = 2', gu: 'પહેલી શોધ: n = 2' },
  b_ask_note: { en: 'Is there a whole-number x, y and z with xⁿ + yⁿ = zⁿ? A search would check pairs one by one.', hi: 'क्या कोई पूर्ण संख्याएँ x, y और z हैं जिनके लिए xⁿ + yⁿ = zⁿ हो? खोज जोड़ियों को एक-एक करके जाँचेगी।', gu: 'શું એવી પૂર્ણ સંખ્યાઓ x, y અને z છે કે જેમના માટે xⁿ + yⁿ = zⁿ થાય? શોધ જોડીઓને એક પછી એક તપાસશે.' },
  b_c_np: { en: 'nearest perfect power', hi: 'निकटतम पूर्ण घात', gu: 'નજીકની પૂર્ણ ઘાત' },
  b_c_diff: { en: 'difference', hi: 'अंतर', gu: 'તફાવત' },
  b_c_match: { en: ' (match)', hi: ' (मेल)', gu: ' (મેળ)' },
  b_cases: { en: 'Cases checked: ', hi: 'जाँचे गए मामले: ', gu: 'તપાસેલા કિસ્સા: ' },
  b_of: { en: ' of {total}', hi: ' / {total}', gu: ' / {total}' },
  b_fin: { en: ' (finished: the search is bounded)', hi: ' (पूरा हुआ: खोज सीमित है)', gu: ' (પૂર્ણ: શોધ મર્યાદિત છે)' },
  b_note_exact: { en: 'Exact match: the two sides are equal.', hi: 'ठीक मेल: दोनों पक्ष बराबर हैं।', gu: 'ચોક્કસ મેળ: બંને બાજુઓ સરખી છે.' },
  b_note_near: { en: 'Near miss: only {d} away, but not equal.', hi: 'नज़दीकी चूक: केवल {d} का अंतर, पर बराबर नहीं।', gu: 'નજીકની ચૂક: ફક્ત {d} નો તફાવત, પણ સરખું નથી.' },
  b_note_neq: { en: 'Not equal: {d} {dir} the {np}.', hi: 'बराबर नहीं: {np} से {d} {dir}।', gu: 'સરખું નથી: {npo} કરતાં {d} {dir}.' },
  b_tbl: { en: 'x, y → sum → {np} → difference', hi: 'x, y → योग → {np} → अंतर', gu: 'x, y → સરવાળો → {np} → તફાવત' },
  b_nearest: { en: 'nearest', hi: 'निकटतम', gu: 'નજીકનો' },
  b_diff: { en: 'diff', hi: 'अंतर', gu: 'તફાવત' },
  b_empty: { en: 'Compare a pair or run the search: results appear here.', hi: 'एक जोड़ी की तुलना करो या खोज चलाओ: परिणाम यहाँ दिखेंगे।', gu: 'એક જોડીને સરખાવો અથવા શોધ ચલાવો: પરિણામો અહીં દેખાશે.' },
  b_tag_search: { en: 'search', hi: 'खोज', gu: 'શોધ' },
  b_tag_yours: { en: 'yours', hi: 'तुम्हारा', gu: 'તમારું' },
  b_tag_match: { en: ' · match', hi: ' · मेल', gu: ' · મેળ' },
  b_tag_near: { en: ' · near miss', hi: ' · नज़दीकी चूक', gu: ' · નજીકની ચૂક' },
  c_title: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  c_sub: { en: 'You searched, then asked the right question', hi: 'तुमने खोजा, फिर सही प्रश्न पूछा', gu: 'તમે શોધ્યું, પછી સાચો પ્રશ્ન પૂછ્યો' },
  c_msg: { en: 'You compared sums of powers, ran a bounded search and saw why a search is not a proof.', hi: 'तुमने घातों के योग की तुलना की, एक सीमित खोज चलाई और देखा कि खोज प्रमाण क्यों नहीं है।', gu: 'તમે ઘાતોના સરવાળાની સરખામણી કરી, એક મર્યાદિત શોધ ચલાવી અને જોયું કે શોધ સાબિતી કેમ નથી.' },
  c_r1: { en: 'Squares: {n} exact matches up to 20, such as 3² + 4² = 5²', hi: 'वर्ग: 20 तक {n} ठीक मेल, जैसे 3² + 4² = 5²', gu: 'ચોરસ: 20 સુધી {n} ચોક્કસ મેળ, જેમ કે 3² + 4² = 5²' },
  c_r2: { en: 'Cubes: {n} exact matches up to 20', hi: 'घन: 20 तक {n} ठीक मेल', gu: 'ઘન: 20 સુધી {n} ચોક્કસ મેળ' },
  c_r3: { en: 'Near miss: 6³ + 8³ = 728, and 9³ = 729 is 1 away', hi: 'नज़दीकी चूक: 6³ + 8³ = 728, और 9³ = 729 केवल 1 दूर है', gu: 'નજીકની ચૂક: 6³ + 8³ = 728, અને 9³ = 729 ફક્ત 1 દૂર છે' },
  c_r4: { en: 'Checking many cases does not prove a statement for every positive integer', hi: 'कई मामले जाँचने से हर धनात्मक पूर्णांक के लिए कथन सिद्ध नहीं होता', gu: 'ઘણા કિસ્સા તપાસવાથી દરેક ધન પૂર્ણાંક માટે વિધાન સાબિત થતું નથી' },
  c_tag: { en: 'A search checks finitely many cases. A statement about all positive integers needs a proof.', hi: 'खोज सीमित मामले जाँचती है। सभी धनात्मक पूर्णांकों के बारे में कथन के लिए प्रमाण चाहिए।', gu: 'શોધ મર્યાદિત કિસ્સા તપાસે છે. બધા ધન પૂર્ણાંકો વિશેના વિધાન માટે સાબિતી જોઈએ.' },
};

function Tool(props: any) {
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  useEffect(() => { setLangState(normLang(props.lang)); }, [props.lang]);
  const t = (key: string, vars?: Record<string, any>) => {
    const e = TX[key];
    let s = e ? e[lang] || e.en : key;
    if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  };
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);

  // The model is one mutable object (as the reviewed HTML's `st`); `bump` re-renders it.
  const S = useRef(fresh());
  const screenRef = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const celebRef = useRef(false);
  const timer = useRef<any>(null);
  const focusTimer = useRef<any>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  const snapRef = useRef<() => any>(() => ({}));
  const tickRef = useRef<() => void>(() => {});

  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(
    () => () => {
      clearInterval(timer.current);
      clearTimeout(focusTimer.current);
    },
    [],
  );

  const st = S.current;
  const stage = () => SEQ[S.current.si];
  const grp = () => Math.min(5, S.current.si + 1);
  const nowCase = () => S.current.cur || evalC(S.current.x, S.current.y, S.current.power);
  const canNext = () => {
    const s = stage();
    const q = S.current;
    if (s === 'ask') return q.pred != null;
    if (s === 'squares') return !!q.searched[2] && !q.run;
    if (s === 'cubes') return !!q.searched[3] && !q.run;
    if (s === 'near') return q.qOK;
    if (s === 'proof') return q.proofOK;
    return false;
  };
  const snapshot = () => {
    const q = S.current;
    const e = evalC(q.x, q.y, q.power);
    return {
      toolId: TOOL_ID,
      screen: screenRef.current,
      stage: stage(),
      power: q.power,
      x: q.x,
      y: q.y,
      current: { sum: e.sum, nearest: e.p, difference: e.d },
      casesChecked: q.run ? q.cnt : q.searched[q.power] ? TOTAL : 0,
      of: TOTAL,
      searched: { squares: !!q.searched[2], cubes: !!q.searched[3] },
      comparisons: q.cmpCount,
      canNext: screenRef.current === 'app' ? canNext() : false,
      finished: finishedRef.current,
      hintsUsed: q.hCount,
      lang,
    };
  };
  snapRef.current = snapshot;
  const render = () => {
    bump();
    emit({ type: 'state', state: snapRef.current() });
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
  const say = (kind: string, key: string, vars?: Record<string, any>) => {
    S.current.fb = { kind, key, vars };
    render();
  };

  // ---------- actions (the HTML's, one for one) ----------
  const compare = () => {
    const q = S.current;
    if (screenRef.current !== 'app' || q.run) return false;
    const s = stage();
    if (!(s === 'squares' || s === 'cubes' || s === 'near')) return false;
    const e = evalC(q.x, q.y, q.power);
    const last = q.rows[0];
    if (!(last && last.tag === 'you' && last.x === e.x && last.y === e.y && last.n === e.n)) {
      q.rows.unshift({ x: e.x, y: e.y, n: e.n, sum: e.sum, z: e.z, p: e.p, d: e.d, exact: e.exact, near: e.near, tag: 'you' });
    }
    q.cmpCount++;
    if (e.n === 3 && ((e.x === 6 && e.y === 8) || (e.x === 8 && e.y === 6))) q.near68 = true;
    Snd.cue(e.exact ? 'good' : 'draw');
    if (e.exact) q.fb = { kind: 'good', key: 'f_exact', vars: { x: e.x, y: e.y, sum: e.sum, z: e.z, S: SUP[e.n] } };
    else if (e.near) q.fb = { kind: 'warn', key: 'f_near', vars: { sum: e.sum, z: e.z, p: e.p, d: e.d, S: SUP[e.n] } };
    else q.fb = { kind: 'info', key: 'f_cmp', vars: { sum: e.sum, d: e.d, below: e.below, n: e.n, z: e.z, p: e.p, S: SUP[e.n] } };
    render();
    return true;
  };
  const search = () => {
    const q = S.current;
    if (screenRef.current !== 'app' || q.run) return false;
    const s = stage();
    if (!(s === 'squares' || s === 'cubes')) return false;
    const n = q.power;
    const pairs: number[][] = [];
    for (let x = 1; x <= LIM; x++) for (let y = x; y <= LIM; y++) pairs.push([x, y]);
    q.run = { n, i: 0, pairs, ex: 0, nr: 0 };
    q.cnt = 0;
    q.finds[n] = [];
    q.fb = null;
    Snd.cue('whoosh');
    clearInterval(timer.current);
    timer.current = setInterval(() => tickRef.current(), 30);
    render();
    return true;
  };
  tickRef.current = () => {
    const q = S.current;
    const r = q.run;
    if (!r) {
      clearInterval(timer.current);
      return;
    }
    for (let k = 0; k < 3 && r.i < r.pairs.length; k++) {
      const p = r.pairs[r.i++];
      const e = evalC(p[0], p[1], r.n);
      q.cnt = r.i;
      q.cur = e;
      if (e.exact) {
        r.ex++;
        q.finds[r.n].push(e);
      } else if (e.near && r.n === 3) {
        r.nr++;
        q.finds[r.n].push(e);
      } else if (e.near) r.nr++;
    }
    if (r.i % 18 === 0) Snd.cue('snap');
    if (r.i >= r.pairs.length) {
      clearInterval(timer.current);
      timer.current = null;
      q.searched[r.n] = { exact: r.ex, near: r.nr };
      q.cur = null;
      q.run = null;
      Snd.cue(r.ex ? 'stage' : 'click');
      q.fb = { kind: r.ex ? 'good' : 'info', key: 'f_search', vars: { n: r.n, ex: r.ex, nr: r.nr } };
      render();
      return;
    }
    bump();
  };
  const choosePower = (n: number) => {
    const q = S.current;
    if (screenRef.current !== 'app' || q.run) return false;
    if (!(stage() === 'squares' || stage() === 'cubes' || stage() === 'near')) return false;
    if (n !== 2 && n !== 3) return false;
    q.power = n;
    q.fb = null;
    Snd.cue('tap');
    render();
    return true;
  };
  const setXY = (k: 'x' | 'y', d: number) => {
    const q = S.current;
    if (screenRef.current !== 'app' || q.run) return false;
    const v = Math.max(1, Math.min(LIM, q[k] + d));
    if (v === q[k]) return false;
    q[k] = v;
    Snd.cue('tap');
    render();
    return true;
  };
  const predict = (v: any) => {
    const q = S.current;
    if (screenRef.current !== 'app' || stage() !== 'ask') return false;
    Snd.cue('tap');
    q.pred = v;
    q.fb = { kind: '', key: 'f_pred', vars: { v } };
    ev('predicted', { answer: v });
    render();
    return true;
  };
  const answerNear = () => {
    const q = S.current;
    const n = parseFloat(String(q.typed).replace(',', '.'));
    if (!q.near68) {
      Snd.cue('bad');
      say('info', 'f_near_first');
      return false;
    }
    if (isNaN(n)) {
      Snd.cue('bad');
      say('warn', 'f_typenum');
      return false;
    }
    if (n === 1) {
      Snd.cue('good');
      q.qOK = true;
      say('good', 'f_near_ok');
      return true;
    }
    q.att++;
    q.wrongTotal++;
    Snd.cue('bad');
    say('warn', 'f_near_bad');
    return false;
  };
  const proofAns = (v: string) => {
    const q = S.current;
    if (screenRef.current !== 'app' || stage() !== 'proof' || q.proofOK) return false;
    q.proofTries++;
    if (v === 'No') {
      q.proofOK = true;
      Snd.cue('good');
      q.fb = { kind: 'good', key: 'f_proof_ok' };
      render();
      return true;
    }
    q.wrongOpts[v] = 1;
    q.wrongTotal++;
    Snd.cue('bad');
    say('warn', 'f_proof_bad', { total: TOTAL });
    return false;
  };
  const hintFn = () => {
    const q = S.current;
    if (screenRef.current !== 'app' || stage() === 'final') return false;
    const i = Math.min(q.hintN, HINT_N[stage()] - 1);
    Snd.cue('hint');
    q.hCount++;
    q.hintN++;
    q.fb = { kind: 'hint', key: 'h_' + stage() + '_' + i };
    render();
    return true;
  };
  const next = () => {
    const q = S.current;
    if (screenRef.current !== 'app' || !canNext()) return false;
    Snd.cue(stage() === 'proof' ? 'stage' : 'click');
    q.si++;
    q.fb = null;
    q.hintN = 0;
    q.typed = '';
    q.att = 0;
    if (stage() === 'cubes' || stage() === 'near') {
      q.power = 3;
      q.x = stage() === 'near' ? 3 : q.x;
      q.y = stage() === 'near' ? 4 : q.y;
    }
    ev('stage_changed', { stage: stage() });
    render();
    return true;
  };
  const start = () => {
    if (screenRef.current !== 'start') return false;
    Snd.cue('start');
    clearInterval(timer.current);
    S.current = fresh();
    finishedRef.current = false;
    screenRef.current = 'app';
    ev('started', {});
    render();
    return true;
  };
  const reset = () => {
    clearInterval(timer.current);
    timer.current = null;
    celebRef.current = false;
    Snd.cue('reset');
    S.current = fresh();
    finishedRef.current = false;
    screenRef.current = 'start';
    render();
    return true;
  };
  const openCeleb = () => {
    if (screenRef.current !== 'app' || stage() !== 'final' || finishedRef.current) return false;
    celebRef.current = true;
    Snd.cue('finish');
    ev('celebration_opened', {});
    render();
    return true;
  };
  const finish = () => {
    if (screenRef.current !== 'app' || stage() !== 'final' || finishedRef.current) return false;
    const q = S.current;
    finishedRef.current = true;
    Snd.cue('good');
    celebRef.current = false;
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: {
        prediction: q.pred,
        searchedSquares: !!q.searched[2],
        searchedCubes: !!q.searched[3],
        comparisons: q.cmpCount,
        proofAnswerTries: q.proofTries,
        wrongAnswers: q.wrongTotal,
        hintsUsed: q.hCount,
      },
      learned: [
        'A search finds examples or checks finitely many cases; it does not prove a statement about all positive integers.',
        'Squares have many exact matches (3² + 4² = 5²). Cubes have none up to 20, and near misses like 6³ + 8³ = 728 vs 9³ = 729 are still not solutions.',
      ],
    });
    render();
    return true;
  };

  // ---------- agent control (the HTML's API, plus setLang) ----------
  const api: Record<string, any> = {
    start,
    next,
    hint: hintFn,
    reset,
    celebrate: openCeleb,
    finish,
    predict,
    search,
    compare,
    choosePower: (n: any) => choosePower(Number(n)),
    setX: (v: any) => {
      if (screenRef.current !== 'app' || S.current.run) return false;
      S.current.x = Math.max(1, Math.min(LIM, Number(v) || 1));
      render();
      return true;
    },
    setY: (v: any) => {
      if (screenRef.current !== 'app' || S.current.run) return false;
      S.current.y = Math.max(1, Math.min(LIM, Number(v) || 1));
      render();
      return true;
    },
    answer: (v: any) => {
      if (stage() === 'proof') return proofAns(String(v));
      S.current.typed = String(v);
      return answerNear();
    },
    setLang: (l: any) => setLangState(normLang(l)),
    setParam: (name: string, value: any) => {
      if (name === 'lang') setLangState(normLang(value));
      if (name === 'muted') setSound(!value);
    },
    getState: () => {
      const s = snapRef.current();
      emit({ type: 'state', state: s });
      return s;
    },
  };
  const apiRef = useRef(api);
  apiRef.current = api;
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

  // Escape closes the celebration card (it does not finish); focus goes to its Finish button, as in the HTML
  const celebOpen = celebRef.current;
  useEffect(() => {
    if (!celebOpen) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        celebRef.current = false;
        bump();
      }
    };
    document.addEventListener('keydown', onKey);
    clearTimeout(focusTimer.current);
    focusTimer.current = setTimeout(() => {
      const b = rootRef.current && (rootRef.current.querySelector('#celebFinish') as HTMLElement | null);
      if (b) b.focus();
    }, 50);
    return () => {
      document.removeEventListener('keydown', onKey);
      clearTimeout(focusTimer.current);
    };
  }, [celebOpen]);

  // ---------- the board: its clientHeight (the same number the HTML reads) caps the table rows ----------
  const boardRef = useRef<HTMLDivElement | null>(null);
  const [boardH, setBoardH] = useState(0);
  useEffect(() => {
    const el = boardRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => setBoardH((p) => (p === el.clientHeight ? p : el.clientHeight)));
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const el = boardRef.current;
    if (el && el.clientHeight !== boardH) setBoardH(el.clientHeight);
  });

  // ---------- text helpers ----------
  const ansLabel = (v: any) => (TX['a_' + v] ? t('a_' + v) : String(v));
  const fbText = (fb: any) => {
    const v: any = { ...(fb.vars || {}) };
    if (fb.key === 'f_cmp') {
      v.dir = t(v.below ? 'below' : 'above');
      v.np = t('np' + v.n);
      v.npo = t('npo' + v.n);
    }
    if (fb.key === 'f_pred') v.v = ansLabel(v.v);
    if (fb.key === 'f_search') {
      const base = t('f_search1', { nm: t('nm' + v.n), total: TOTAL, lim: LIM, ex: v.ex });
      return base + (v.n === 3 ? t('f_search_near', { nr: v.nr }) : '') + t('f_search2');
    }
    return t(fb.key, v);
  };

  // ---------- derived ----------
  const isStart = screenRef.current === 'start';
  const isApp = screenRef.current === 'app';
  const s = stage();
  const g = grp();
  const fb = st.fb;
  const wrongKeys = Object.keys(st.wrongOpts).sort().join(',');
  const sig = [screenRef.current, s, st.power, st.x, st.y, st.pred, fb ? fb.kind + '|' + fb.key + '|' + JSON.stringify(fb.vars || null) : '', st.run ? 1 : 0, st.near68 ? 1 : 0, st.qOK ? 1 : 0, st.proofOK ? 1 : 0, wrongKeys, finishedRef.current ? 1 : 0, st.hintN, lang, Math.round(W) + 'x' + Math.round(H)].join('~');
  const panelRef = useFitPanel(sig, F.roomy, '');

  // ---------- board ----------
  const cell = (key: string, l: string, v: any, cls?: string) => (
    <div key={key} className={'cell' + (cls ? ' ' + cls : '')}>
      <small>{l}</small>
      <b ref={(el) => fitCellB(el)}>{v}</b>
    </div>
  );
  const boardContent = () => {
    if (!isApp) return null;
    const n = st.power;
    const Sx = SUP[n];
    const e = nowCase();
    if (s === 'final') {
      const f2 = st.finds[2];
      const f3 = st.finds[3];
      const sqList = f2.slice(0, 3).map((c: any) => c.x + '² + ' + c.y + '² = ' + c.z + '²').join('; ') || '—';
      const cuList = f3.slice(0, 3).map((c: any) => c.x + '³ + ' + c.y + '³ = ' + c.sum + t('b_vs') + c.z + '³ = ' + c.p).join('; ') || t('b_none');
      return (
        <>
          <div className="eq">
            <b>xⁿ + yⁿ = zⁿ</b>
            <span>{t('b_showed')}</span>
          </div>
          <div className="sumbox">
            <div className="good">
              <h3>{t('b_sq_h', { lim: LIM })}</h3>
              {st.searched[2] ? <span>{t('b_sq_res', { n: st.searched[2].exact, list: sqList })}</span> : <span>{t('b_ns')}</span>}
            </div>
            <div className="warn">
              <h3>{t('b_cu_h', { lim: LIM })}</h3>
              {st.searched[3] ? <span>{t('b_cu_res', { n: st.searched[3].exact, list: cuList })}</span> : <span>{t('b_ns')}</span>}
            </div>
          </div>
          <div className="note">{t('b_final_note')}</div>
        </>
      );
    }
    if (s === 'ask') {
      return (
        <>
          <div className="eq">
            <b>xⁿ + yⁿ = zⁿ</b>
            <span>{t('b_first')}</span>
          </div>
          <div className="cmp">
            {cell('a1', 'x', '?')}
            {cell('a2', 'y', '?')}
            {cell('a3', 'xⁿ + yⁿ', '?')}
            {cell('a4', t('b_c_np'), '?')}
            {cell('a5', t('b_c_diff'), '?')}
          </div>
          <div className="note">{t('b_ask_note')}</div>
        </>
      );
    }
    const running = !!st.run;
    const done = !!st.searched[n] && !running;
    const shown = running ? st.cnt : done ? TOTAL : 0;
    const cls = e.exact ? 'exact' : e.near ? 'near' : '';
    const dir = t(e.below ? 'below' : 'above');
    const list: any[] = [];
    st.finds[n].forEach((f: any) => list.push({ x: f.x, y: f.y, n, sum: f.sum, z: f.z, p: f.p, d: f.d, exact: f.exact, near: f.near, tag: 'search' }));
    const mine = st.rows.filter((r: any) => r.n === n);
    const hAvail = boardH - (F.short ? 160 : 220);
    const all = mine.concat(list).slice(0, rowsFor(hAvail));
    return (
      <>
        <div className="eq">
          <b>{`x${Sx} + y${Sx} = z${Sx}`}</b>
          <span>{n === 2 ? t('chip2') : t('chip3')}</span>
        </div>
        <div className={'cnt' + (running ? ' run' : '')}>
          <span>
            {t('b_cases')}
            <b>{shown}</b>
            {t('b_of', { total: TOTAL }) + (done ? t('b_fin') : '')}
          </span>
          <div className="bar">
            <motion.i initial={false} animate={{ width: ((shown / TOTAL) * 100).toFixed(1) + '%' }} transition={{ duration: 0.1, ease: 'easeInOut' }} style={{ transition: 'none' }}></motion.i>
          </div>
        </div>
        <div className="cmp">
          {cell('c1', 'x', e.x)}
          {cell('c2', 'y', e.y)}
          {cell('c3', `x${Sx} + y${Sx}`, e.sum, cls)}
          {cell('c4', t('np' + n), `${e.z}${Sx} = ${e.p}`, cls)}
          {cell('c5', t('b_c_diff'), e.d + (e.exact ? t('b_c_match') : ''), cls)}
        </div>
        <div className={'cmp-note ' + cls}>{e.exact ? t('b_note_exact') : e.near ? t('b_note_near', { d: e.d }) : t('b_note_neq', { d: e.d, dir, np: t('np' + n), npo: t('npo' + n) })}</div>
        <div className="tblbox">
          <p className="tbltitle">{t('b_tbl', { np: t('np' + n) })}</p>
          <table className="tbl">
            <thead>
              <tr>
                <th>x</th>
                <th>y</th>
                <th>{`x${Sx} + y${Sx}`}</th>
                <th>{t('b_nearest')}</th>
                <th>{t('b_diff')}</th>
                <th></th>
              </tr>
            </thead>
            <tbody>
              {all.length ? null : (
                <tr>
                  <td colSpan={6} className="tag">{t('b_empty')}</td>
                </tr>
              )}
              {all.map((r: any, i: number) => (
                <tr key={i} className={r.exact ? 'exact' : r.near ? 'near' : ''}>
                  <td>{r.x}</td>
                  <td>{r.y}</td>
                  <td>{r.sum}</td>
                  <td>{`${r.z}${Sx} = ${r.p}`}</td>
                  <td>{r.d}</td>
                  <td className="tag">{(r.tag === 'search' ? t('b_tag_search') : t('b_tag_yours')) + (r.exact ? t('b_tag_match') : r.near ? t('b_tag_near') : '')}</td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </>
    );
  };

  // ---------- panel ----------
  const stepper = (k: 'x' | 'y', label: string) => {
    const v = st[k];
    return (
      <div className="stepper">
        <span className="l">{label}</span>
        <button type="button" data-action="dec" data-k={k} aria-label={t('smaller', { k })} disabled={v <= 1 || !!st.run} onClick={() => setXY(k, -1)}>−</button>
        <b>{v}</b>
        <button type="button" data-action="inc" data-k={k} aria-label={t('bigger', { k })} disabled={v >= LIM || !!st.run} onClick={() => setXY(k, 1)}>+</button>
      </div>
    );
  };
  const panelContent = () => {
    if (!isApp) return null;
    return (
      <>
        <div className="kick">{s === 'final' ? t('done') : t('kick', { g, name: t('st' + g) })}</div>
        <h2>{t('T_' + s)}</h2>
        {s === 'ask' ? (
          <>
            <p className="prompt">{t('p_ask')}</p>
            <div className="opts">
              {['Yes', 'No', 'Not sure'].map((v) => (
                <button key={v} type="button" className={'opt' + (st.pred === v ? ' sel' : '')} data-action="pred" data-v={v} onClick={() => predict(v)}>{t('a_' + v)}</button>
              ))}
            </div>
          </>
        ) : s === 'squares' || s === 'cubes' || s === 'near' ? (
          <>
            <p className="prompt p-opt">{t('p_' + s)}</p>
            {s !== 'near' ? (
              <div className="chips">
                {[2, 3].map((o) => (
                  <button key={o} type="button" className="chip2" data-action="power" data-n={o} aria-pressed={String(st.power === o)} disabled={!!st.run} onClick={() => choosePower(o)}>{t('chip' + o)}</button>
                ))}
              </div>
            ) : null}
            {stepper('x', t('chgx'))}
            {stepper('y', t('chgy'))}
            <div className="acts">
              <button className="btn accent" type="button" data-action="compare" aria-disabled={st.run ? 'true' : undefined} onClick={() => { if (!st.run) compare(); }}>{t('compare')}</button>
              {s === 'near' ? null : <button className="btn" type="button" data-action="search" aria-disabled={st.run ? 'true' : undefined} onClick={() => { if (!st.run) search(); }}>{t('search')}</button>}
            </div>
            {s === 'near' && st.near68 && !st.qOK ? (
              <>
                <p className="prompt">{t('p_nearq')}</p>
                <div className="entry">
                  <input
                    id="valIn"
                    type="text"
                    inputMode="numeric"
                    autoComplete="off"
                    aria-label={t('inLbl')}
                    placeholder={t('inPh')}
                    value={st.typed}
                    onChange={(e) => { S.current.typed = e.target.value; bump(); }}
                    onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); answerNear(); } }}
                  />
                  <button className="btn accent" type="button" data-action="ansnear" onClick={() => answerNear()}>{t('check')}</button>
                </div>
              </>
            ) : null}
          </>
        ) : s === 'proof' ? (
          <>
            <p className="prompt">{t('p_proof')}</p>
            <div className="opts">
              {['Yes', 'No'].map((v) => (
                <button key={v} type="button" className={'opt' + (st.wrongOpts[v] ? ' wrong' : '') + (st.proofOK && v === 'No' ? ' right' : '')} data-action="proof" data-v={v} disabled={!!(st.wrongOpts[v] || st.proofOK)} onClick={() => proofAns(v)}>{t('a_' + v)}</button>
              ))}
            </div>
          </>
        ) : (
          <p className="prompt">
            <b>{t('fin1b')}</b>
            {t('fin1')}
            <b>{t('fin2b')}</b>
            {t('fin2')}
          </p>
        )}
        {fb ? (
          <div className={fb.kind === 'hint' ? 'hint' : 'fb ' + fb.kind}>
            {fb.kind === 'hint' ? <b>{t('hintLbl')}</b> : null}
            {fb.kind === 'hint' ? ' ' + fbText(fb) : fbText(fb)}
          </div>
        ) : null}
      </>
    );
  };

  const can = canNext();
  const primaryDisabled = s === 'final' ? finishedRef.current : !can;
  const primaryNudge = s === 'final' ? !finishedRef.current : can;
  const hintDisabled = s === 'final';
  const recap = [t('c_r1', { n: st.searched[2] ? st.searched[2].exact : 0 }), t('c_r2', { n: st.searched[3] ? st.searched[3].exact : 0 }), t('c_r3'), t('c_r4')];
  const cols = ['#4A4DC9', '#FF7212', '#1E9E62', '#533086', '#FC9145', '#D63A3A'];
  const confetti: any[] = [];
  for (let i = 0; i < 26; i++) confetti.push(<i key={i} style={{ left: (i * 37) % 100 + '%', background: cols[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }}></i>);

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');
  return (
    <div
      ref={rootRef}
      className={cls}
      style={{
        // the mandatory root-sizing recipe (all four lines) + the units the converted CSS needs
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT, lineHeight: 'normal',
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
        ['--g' as any]: String(F.g),
      }}
    >
      <style>{CSS + CSS_UA}</style>
      <div className={'app' + (isStart ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {isApp
                ? [1, 2, 3, 4, 5].map((i) => {
                    const all = s === 'final';
                    const d = i < g || all;
                    return (
                      <li key={i} className={i === g && !all ? 'cur' : d ? 'done' : ''}>
                        <b>{d ? TICK : i}</b>
                        <span>{t('st' + i)}</span>
                      </li>
                    );
                  })
                : null}
            </ol>
            <button
              className="ibtn"
              id="sndBtn"
              type="button"
              aria-label={sound ? t('sndOn') : t('sndOff')}
              aria-pressed={String(sound)}
              title={sound ? t('sndOn') : t('sndOff')}
              onClick={() => {
                const nx = !sound;
                setSound(nx);
                Snd.set(nx && !props.muted);
                if (nx) Snd.cue('click');
              }}
            >
              {sound ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 6 6" /><path d="m22 9-6 6" /></svg>
              )}
            </button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('start')} hidden={!isStart}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art">
              <svg viewBox="0 0 330 216" role="img" aria-label={t('svgAria')}>
                <g fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" textAnchor="middle" dominantBaseline="central">
                  <rect x="20" y="52" width="290" height="70" rx="18" fill="#fff" stroke="#C9CCE0" strokeWidth="3" />
                  <text x="165" y="88" fontSize="40" fontWeight="700" fill="#1E2040">xⁿ + yⁿ = zⁿ</text>
                  <g transform="translate(288 40)"><circle r="24" fill="#FFEBDC" stroke="#FF7212" strokeWidth="3" /><text fontSize="30" fontWeight="700" fill="#C24716">?</text></g>
                  <g fontSize="20" fontWeight="700" fill="#666985"><text x="70" y="160">3² + 4² = 5²</text><text x="255" y="160">6³ + 8³ = 728</text></g>
                </g>
              </svg>
            </div>
            <p className="s-tag">{t('startTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={start}>{t('start')}</button>
          </div>
        </section>

        <main id="main" hidden={!isApp}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef as any}>
            <div className="pin">{panelContent()}</div>
          </aside>
          <div className="stage">
            <div id="board" role="region" aria-label={t('boardAria')} ref={boardRef}>{boardContent()}</div>
          </div>
        </main>

        <footer id="foot" hidden={!isApp}>
          <button
            className={'btn primary' + (primaryNudge ? ' nudge' : '')}
            data-action="primary"
            id="primaryBtn"
            type="button"
            aria-disabled={primaryDisabled ? 'true' : 'false'}
            onClick={() => {
              if (primaryDisabled) return;
              if (stage() === 'final') openCeleb();
              else next();
            }}
          >
            <span className="tx" id="primaryTx">{s === 'final' ? (finishedRef.current ? t('finishedBtn') : t('finishBtn')) : t('next')}</span>
          </button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" aria-label={t('hint')} aria-disabled={hintDisabled ? 'true' : 'false'} onClick={() => { if (!hintDisabled) hintFn(); }}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className="btn" data-action="reset" type="button" aria-label={t('reset')} onClick={() => reset()}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg>
            <span className="tx">{t('reset')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" style={{ position: 'absolute', willChange: 'transform' }} hidden={!celebOpen} role="dialog" aria-modal="true" aria-labelledby="cTitle">
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">{confetti}</div>
          <div className="band">
            <div className="badge2">
              <svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>
            </div>
            <div>
              <h2 id="cTitle">{t('c_title')}</h2>
              <p>{t('c_sub')}</p>
            </div>
          </div>
          <p className="msg">{t('c_msg')}</p>
          <ul className="recap" id="cRecap">
            {recap.map((r, i) => (
              <li key={i}>
                <b>{TICK}</b>
                {r}
              </li>
            ))}
          </ul>
          <p className="tag">{t('c_tag')}</p>
          <button className="btn primary" id="celebFinish" type="button" onClick={() => finish()}>{t('finishBtn')}</button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
