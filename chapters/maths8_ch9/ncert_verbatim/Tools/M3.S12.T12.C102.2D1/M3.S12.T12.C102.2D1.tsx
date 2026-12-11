import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).

// Triple Hunter - Class 8, The Baudhayana-Pythagoras Theorem (cbse_eng_maths8_ch9_V3).
// Hand-built port of ops/share/triple_hunter_v1.html (the reviewed design): SAME markup (class names, ids,
// data-action), SAME CSS (converted), SAME logic. The student picks three numbers a, b, c and tests a^2 + b^2 = c^2
// (Test), finds three triples up to 20 (Find), scales a known triple by k (Scale) and divides (9, 12, 15) by a
// common factor (Divide); every triple found goes on a shelf, primitive or scaled. The card's Finish button (or the
// agent's finish()) sends the ONE terminal `finished` event.

const TOOL_ID = 'M3.S12.T12.C102.2D1';
const DONE_ID = TOOL_ID + '.DONE';
const FONT = "'Segoe UI', system-ui, -apple-system, Roboto, 'Noto Sans', 'Noto Sans Devanagari', 'Noto Sans Gujarati', 'Nirmala UI', Arial, sans-serif";

const emit = (m: any) => {
  try {
    if (window.parent && window.parent !== window) window.parent.postMessage(m, '*');
  } catch {}
};
type Lang = 'en' | 'hi' | 'gu';
const normLang = (l: any): Lang => (l === 'hi' || l === 'gu' ? l : 'en');
const OK_MARK = '\u2713';   // the HTML's tick is a typed text mark, not an icon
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
:where(.tp) #board{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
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
:where(.tp) .keys{display:grid;grid-template-columns:repeat(6,1fr);gap:4px}
:where(.tp) .keys button{font:inherit;font-size:17px;font-weight:700;min-height:40px;padding:0;border-radius:10px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;display:grid;place-items:center;font-variant-numeric:tabular-nums;touch-action:manipulation}
:where(.tp) .keys button:hover{border-color:var(--primary)}
:where(.tp) .keys button:active{background:var(--primary-soft)}
:where(.tp) .keys button[aria-disabled="true"]{opacity:.4;cursor:default}
:where(.tp) .keys svg{width:20px;height:20px}
:where(.tp) .slots label.cur{color:var(--primary-ink)}
:where(.tp) .slots label.cur input{border-color:var(--primary);box-shadow:0 0 0 3px rgba(74,77,201,.22)}
:where(.tp) .chips{display:flex;gap:6px;flex-wrap:wrap}
:where(.tp) .chip2{font:inherit;font-size:14px;font-weight:700;padding:5px 12px;border-radius:999px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;font-variant-numeric:tabular-nums;white-space:nowrap}
:where(.tp) .chip2[aria-pressed="true"]{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}
:where(.tp) .stepper{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600}
:where(.tp) .stepper span.l{flex:1}
/* TSX only: the stepper label (Scale factor k) stays on one line; the panel's auto-fit zoom backs off instead */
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
:where(.tp.short) .keys button{min-height:32px;font-size:15px}
:where(.tp.short) .keys svg{width:17px;height:17px}
:where(.tp.short) .pend{padding:5px 8px;gap:4px}
:where(.tp.short) .chip2{padding:3px 10px}
:where(.tp.short) .stepper button{width:34px;height:34px}
:where(.tp.short) .slots{gap:6px}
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
:where(.tp.roomy) .steps{gap:calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li{font-size:max(14px,calc(var(--pf)*.9));gap:calc(var(--pf)*.4);padding:calc(var(--pf)*.25) calc(var(--pf)*.7) calc(var(--pf)*.25) calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li b{width:max(24px,calc(var(--pf)*1.5));height:max(24px,calc(var(--pf)*1.5));font-size:max(13px,calc(var(--pf)*.8))}
`;

// ---- the frame: everything the HTML read from the WINDOW is read from the measured BOX instead ----
const PANEL_FILL = 0.8;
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

// ---- the right panel auto-fit (the HTML's fitPanel + fitList) ----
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
    // NB: the module constant `CSS` (the stylesheet text) shadows the global CSS object, so read it off window
    const gCSS = (window as any).CSS;
    const zoomOK = !!(gCSS && gCSS.supports && gCSS.supports('zoom', '1.5'));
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
  return {
    cue: (n: string, a?: any) => { try { if (cues[n]) cues[n](a); } catch {} },
    get on() { return on; },
    set: (v: any) => { on = !!v; },
  };
})();

// ---------- the three languages ----------
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Triple Hunter', hi: 'त्रिक खोजी', gu: 'ત્રિપુટી શોધક' },
  startLbl: { en: 'Start', hi: 'शुरू', gu: 'શરૂઆત' },
  startArt: { en: 'Three empty number slots a, b, c and the question does a squared plus b squared equal c squared', hi: 'तीन खाली संख्या-खाने a, b, c और प्रश्न: क्या a का वर्ग + b का वर्ग = c का वर्ग?', gu: 'ત્રણ ખાલી સંખ્યા-ખાનાં a, b, c અને પ્રશ્ન: શું a નો ચોરસ + b નો ચોરસ = c નો ચોરસ?' },
  startTag: { en: 'Test. Hunt. Discover.', hi: 'जाँचो। खोजो। जानो।', gu: 'ચકાસો. શોધો. જાણો.' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  st0: { en: 'Test', hi: 'जाँचो', gu: 'ચકાસો' },
  st1: { en: 'Find', hi: 'खोजो', gu: 'શોધો' },
  st2: { en: 'Scale', hi: 'गुणा', gu: 'ગુણો' },
  st3: { en: 'Divide', hi: 'भाग', gu: 'ભાગો' },
  kick: { en: 'Step {g} of 4: {name}', hi: 'चरण {g} / 4: {name}', gu: 'પગલું {g} / 4: {name}' },
  kickDone: { en: 'Done', hi: 'पूरा', gu: 'પૂર્ણ' },
  h_test: { en: 'Test a triple', hi: 'एक त्रिक जाँचो', gu: 'એક ત્રિપુટી ચકાસો' },
  h_find: { en: 'Find {n} triples up to 20', hi: '20 तक के {n} त्रिक खोजो', gu: '20 સુધીની {n} ત્રિપુટી શોધો' },
  h_scale: { en: 'Scale a triple', hi: 'त्रिक को गुणा करो', gu: 'ત્રિપુટીને ગુણો' },
  h_divide: { en: 'Divide a scaled triple', hi: 'गुणित त्रिक को भाग दो', gu: 'ગુણિત ત્રિપુટીને ભાગો' },
  h_final: { en: 'Your shelf', hi: 'तुम्हारा शेल्फ़', gu: 'તમારી છાજલી' },
  p_test: { en: 'Can these three numbers form a Baudhāyana-Pythagoras triple? Tap the numbers to fill box a, then tap the arrow for box b, then c. Press Test. Try (3, 4, 5) first.', hi: 'क्या ये तीन संख्याएँ बौधायन-पाइथागोरस त्रिक बना सकती हैं? खाना a भरने के लिए संख्याएँ दबाओ, फिर खाना b के लिए तीर दबाओ, फिर c के लिए। जाँचो दबाओ। पहले (3, 4, 5) आज़माओ।', gu: 'શું આ ત્રણ સંખ્યાઓ બૌધાયન-પાયથાગોરસ ત્રિપુટી બનાવી શકે? ખાનું a ભરવા સંખ્યાઓ પર ટૅપ કરો, પછી ખાનું b માટે તીર પર ટૅપ કરો, પછી c માટે. ચકાસો દબાવો. પહેલાં (3, 4, 5) અજમાવો.' },
  p_find: { en: 'Find {n} triples with numbers up to 20. Every one you find goes into your collection.', hi: 'संख्याएँ 20 तक रखकर {n} त्रिक खोजो। तुम जो भी खोजोगे, वह तुम्हारे संग्रह में जाएगा।', gu: 'સંખ્યાઓ 20 સુધીની રાખીને {n} ત્રિપુટી શોધો. તમે જે શોધશો તે તમારા સંગ્રહમાં જશે.' },
  p_scale: { en: 'Choose a known triple and a scale factor k, then press Scale.', hi: 'एक ज्ञात त्रिक और गुणक k चुनो, फिर गुणा करो दबाओ।', gu: 'એક જાણીતી ત્રિપુટી અને ગુણક k પસંદ કરો, પછી ગુણો દબાવો.' },
  p_divide: { en: '(9, 12, 15) is a scaled triple. Can you divide all three numbers by a common factor to get a smaller triple?', hi: '(9, 12, 15) एक गुणित त्रिक है। क्या तुम तीनों संख्याओं को एक उभयनिष्ठ गुणनखंड से भाग देकर छोटा त्रिक पा सकते हो?', gu: '(9, 12, 15) ગુણિત ત્રિપુટી છે. શું તમે ત્રણેય સંખ્યાઓને એક સામાન્ય અવયવથી ભાગીને નાની ત્રિપુટી મેળવી શકો?' },
  p_final: { en: 'A Baudhāyana-Pythagoras triple satisfies <b>a² + b² = c²</b>.', hi: 'बौधायन-पाइथागोरस त्रिक <b>a² + b² = c²</b> को संतुष्ट करता है।', gu: 'બૌધાયન-પાયથાગોરસ ત્રિપુટી <b>a² + b² = c²</b> ને સંતોષે છે.' },
  count_final: { en: 'Primitive: <b>{p}</b> · Scaled: <b>{s}</b>', hi: 'मूल: <b>{p}</b> · गुणित: <b>{s}</b>', gu: 'મૂળ: <b>{p}</b> · ગુણિત: <b>{s}</b>' },
  count_tests: { en: 'Tests: <b>{n}</b> of {m}', hi: 'जाँचें: <b>{n}</b> / {m}', gu: 'ચકાસણી: <b>{n}</b> / {m}' },
  count_found: { en: 'Found: <b>{n}</b> of {m}', hi: 'मिले: <b>{n}</b> / {m}', gu: 'મળ્યા: <b>{n}</b> / {m}' },
  btn_test: { en: 'Test', hi: 'जाँचो', gu: 'ચકાસો' },
  btn_scale: { en: 'Scale', hi: 'गुणा करो', gu: 'ગુણો' },
  btn_divide: { en: 'Divide', hi: 'भाग दो', gu: 'ભાગો' },
  kLabel: { en: 'Scale factor k', hi: 'गुणक k', gu: 'ગુણક k' },
  kSmaller: { en: 'k smaller', hi: 'k घटाओ', gu: 'k ઘટાડો' },
  kBigger: { en: 'k bigger', hi: 'k बढ़ाओ', gu: 'k વધારો' },
  numAria: { en: 'Number {l}', hi: 'संख्या {l}', gu: 'સંખ્યા {l}' },
  keysAria: { en: 'Number keys', hi: 'संख्या कुंजियाँ', gu: 'સંખ્યા કી' },
  delAria: { en: 'Delete last digit', hi: 'अंतिम अंक मिटाओ', gu: 'છેલ્લો અંક ભૂંસો' },
  nextBoxAria: { en: 'Next box', hi: 'अगला खाना', gu: 'આગલું ખાનું' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  finish: { en: 'Finish', hi: 'समाप्त', gu: 'સમાપ્ત' },
  finished: { en: 'Finished \u2713', hi: 'पूरा हुआ \u2713', gu: 'પૂરું થયું \u2713' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  reset: { en: 'Reset', hi: 'रीसेट', gu: 'રીસેટ' },
  and: { en: 'and', hi: 'और', gu: 'અને' },
  // feedback
  f_enter: { en: 'Enter three whole numbers bigger than 0 for a, b and c.', hi: 'a, b और c के लिए 0 से बड़ी तीन पूर्ण संख्याएँ भरो।', gu: 'a, b અને c માટે 0 થી મોટી ત્રણ પૂર્ણ સંખ્યાઓ ભરો.' },
  f_eq: { en: 'The two sides are equal.', hi: 'दोनों पक्ष बराबर हैं।', gu: 'બંને બાજુ સરખી છે.' },
  f_ne: { en: 'The two sides are not equal.', hi: 'दोनों पक्ष बराबर नहीं हैं।', gu: 'બંને બાજુ સરખી નથી.' },
  f_upto20: { en: 'This search is for numbers up to 20.', hi: 'यह खोज 20 तक की संख्याओं के लिए है।', gu: 'આ શોધ 20 સુધીની સંખ્યાઓ માટે છે.' },
  f_have: { en: 'You already have ({t}).', hi: '({t}) तुम्हारे पास पहले से है।', gu: '({t}) તમારી પાસે પહેલેથી છે.' },
  f_added: { en: '({t}) is added to your collection.', hi: '({t}) तुम्हारे संग्रह में जुड़ गया।', gu: '({t}) તમારા સંગ્રહમાં ઉમેરાઈ.' },
  f_got3: { en: 'You have {n}. Press Next.', hi: 'तुम्हारे पास {n} हैं। आगे दबाओ।', gu: 'તમારી પાસે {n} છે. આગળ દબાવો.' },
  f_scale: { en: '({b}) × {k} = ({r}). Check: {r0}² + {r1}² = {sum} and {r2}² = {c2}. The two sides are equal, so ({r}) is a scaled triple. Press Next.', hi: '({b}) × {k} = ({r})। जाँच: {r0}² + {r1}² = {sum} और {r2}² = {c2}। दोनों पक्ष बराबर हैं, इसलिए ({r}) एक गुणित त्रिक है। आगे दबाओ।', gu: '({b}) × {k} = ({r}). ચકાસણી: {r0}² + {r1}² = {sum} અને {r2}² = {c2}. બંને બાજુ સરખી છે, તેથી ({r}) ગુણિત ત્રિપુટી છે. આગળ દબાવો.' },
  f_divwarn: { en: '{f} does not divide {bad} exactly. Choose a common factor of all three numbers.', hi: '{f} से {bad} पूरा-पूरा विभाजित नहीं होता। तीनों संख्याओं का एक उभयनिष्ठ गुणनखंड चुनो।', gu: '{f} થી {bad} પૂરેપૂરા ભાગી શકાતા નથી. ત્રણેય સંખ્યાઓનો એક સામાન્ય અવયવ પસંદ કરો.' },
  f_div3: { en: '(9, 12, 15) ÷ 3 = (3, 4, 5). Check: 9 + 16 = 25, so it still works. (3, 4, 5) cannot be divided any more: it is a primitive triple. Press Next.', hi: '(9, 12, 15) ÷ 3 = (3, 4, 5)। जाँच: 9 + 16 = 25, इसलिए यह अब भी सही है। (3, 4, 5) को और भाग नहीं दिया जा सकता: यह एक मूल त्रिक है। आगे दबाओ।', gu: '(9, 12, 15) ÷ 3 = (3, 4, 5). ચકાસણી: 9 + 16 = 25, તેથી તે હજી પણ સાચું છે. (3, 4, 5) ને હવે વધુ ભાગી શકાતી નથી: તે મૂળ ત્રિપુટી છે. આગળ દબાવો.' },
  f_divinfo: { en: '{f} divides all three, but {f} is not the biggest common factor. {r} is still not the smallest triple. Try a bigger factor.', hi: '{f} तीनों को भाग देता है, पर {f} सबसे बड़ा उभयनिष्ठ गुणनखंड नहीं है। {r} अब भी सबसे छोटा त्रिक नहीं है। कोई बड़ा गुणनखंड आज़माओ।', gu: '{f} ત્રણેયને ભાગે છે, પણ {f} સૌથી મોટો સામાન્ય અવયવ નથી. {r} હજી સૌથી નાની ત્રિપુટી નથી. વધુ મોટો અવયવ અજમાવો.' },
  // hints
  h3_0: { en: 'Square the first two numbers and add.', hi: 'पहली दो संख्याओं के वर्ग निकालकर जोड़ो।', gu: 'પહેલી બે સંખ્યાઓના ચોરસ કરીને ઉમેરો.' },
  h3_1: { en: 'Compare the result with the square of the third number.', hi: 'परिणाम की तीसरी संख्या के वर्ग से तुलना करो।', gu: 'પરિણામની ત્રીજી સંખ્યાના ચોરસ સાથે સરખામણી કરો.' },
  h3_2: { en: 'For a scaled triple, multiply all three numbers by the same factor.', hi: 'गुणित त्रिक के लिए तीनों संख्याओं को एक ही गुणक से गुणा करो।', gu: 'ગુણિત ત્રિપુટી માટે ત્રણેય સંખ્યાઓને એક જ ગુણકથી ગુણો.' },
  ht_try: { en: 'Try 3, 4 and 5.', hi: '3, 4 और 5 आज़माओ।', gu: '3, 4 અને 5 અજમાવો.' },
  hf_start: { en: 'Start with the triple you know: 3, 4, 5. Try doubling all three numbers.', hi: 'जो त्रिक तुम जानते हो उससे शुरू करो: 3, 4, 5। तीनों संख्याओं को दोगुना करके देखो।', gu: 'તમે જાણો છો તે ત્રિપુટીથી શરૂ કરો: 3, 4, 5. ત્રણેય સંખ્યાઓને બમણી કરી જુઓ.' },
  hf_scale: { en: 'Try scaling the triples you have by 2 or 3, keeping every number up to 20.', hi: 'तुम्हारे पास जो त्रिक हैं, उन्हें 2 या 3 से गुणा करके देखो, हर संख्या 20 तक रखो।', gu: 'તમારી પાસેની ત્રિપુટીઓને 2 અથવા 3 થી ગુણી જુઓ, દરેક સંખ્યા 20 સુધીની રાખો.' },
  hf_next: { en: 'A triple you have not found yet starts with {n}.', hi: 'जो त्रिक तुमने अभी नहीं खोजा, वह {n} से शुरू होता है।', gu: 'જે ત્રિપુટી તમે હજી શોધી નથી તે {n} થી શરૂ થાય છે.' },
  hf_all: { en: 'You have them all.', hi: 'तुम्हारे पास सभी हैं।', gu: 'તમારી પાસે બધી છે.' },
  hs_pick: { en: 'Pick a triple you know and a scale factor k.', hi: 'कोई जाना हुआ त्रिक और गुणक k चुनो।', gu: 'કોઈ જાણીતી ત્રિપુટી અને ગુણક k પસંદ કરો.' },
  hs_mul: { en: 'Multiply a, b and c by k, then check a² + b² = c² again.', hi: 'a, b और c को k से गुणा करो, फिर a² + b² = c² फिर से जाँचो।', gu: 'a, b અને c ને k થી ગુણો, પછી a² + b² = c² ફરી ચકાસો.' },
  hd_find: { en: 'Find a number that divides 9, 12 and 15 exactly.', hi: 'ऐसी संख्या खोजो जो 9, 12 और 15 को पूरा-पूरा भाग दे।', gu: 'એવી સંખ્યા શોધો જે 9, 12 અને 15 ને પૂરેપૂરા ભાગે.' },
  hd_try3: { en: 'Try 3.', hi: '3 आज़माओ।', gu: '3 અજમાવો.' },
  hd_back: { en: 'To go back from a scaled triple, divide all three numbers by the same factor.', hi: 'गुणित त्रिक से वापस जाने के लिए तीनों संख्याओं को एक ही गुणनखंड से भाग दो।', gu: 'ગુણિત ત્રિપુટીમાંથી પાછા જવા ત્રણેય સંખ્યાઓને એક જ અવયવથી ભાગો.' },
  // board
  boardAria: { en: 'Three number slots, two bars and a shelf of triples', hi: 'तीन संख्या-खाने, दो पट्टियाँ और त्रिकों का शेल्फ़', gu: 'ત્રણ સંખ્યા-ખાનાં, બે પટ્ટીઓ અને ત્રિપુટીઓની છાજલી' },
  b_none: { en: 'Test the numbers to compare a² + b² with c²', hi: 'a² + b² की c² से तुलना के लिए संख्याएँ जाँचो', gu: 'a² + b² ની c² સાથે સરખામણી માટે સંખ્યાઓ ચકાસો' },
  b_does: { en: 'Does a² + b² = c² ?', hi: 'क्या a² + b² = c² ?', gu: 'શું a² + b² = c² ?' },
  b_divhead: { en: 'Divide (9, 12, 15) by a common factor', hi: '(9, 12, 15) को उभयनिष्ठ गुणनखंड से भाग दो', gu: '(9, 12, 15) ને સામાન્ય અવયવથી ભાગો' },
  b_scalehead: { en: 'Scale ({b}) by k = {k}', hi: '({b}) को k = {k} से गुणा करो', gu: '({b}) ને k = {k} થી ગુણો' },
  b_final: { en: 'Your shelf of triples', hi: 'तुम्हारे त्रिकों का शेल्फ़', gu: 'તમારી ત્રિપુટીઓની છાજલી' },
  b_foot: { en: 'A triple satisfies a² + b² = c²', hi: 'त्रिक a² + b² = c² को संतुष्ट करता है', gu: 'ત્રિપુટી a² + b² = c² ને સંતોષે છે' },
  b_prim: { en: 'Primitive', hi: 'मूल', gu: 'મૂળ' },
  b_scaled: { en: 'Scaled', hi: 'गुणित', gu: 'ગુણિત' },
  b_triples: { en: 'Your triples', hi: 'तुम्हारे त्रिक', gu: 'તમારી ત્રિપુટીઓ' },
  b_nonet: { en: 'none yet', hi: 'अभी कोई नहीं', gu: 'હજી કોઈ નથી' },
  // celebration card
  c_title: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  c_sub: { en: 'You hunted down the triples', hi: 'तुमने त्रिक खोज निकाले', gu: 'તમે ત્રિપુટીઓ શોધી કાઢી' },
  c_msg: { en: 'You tested, found, scaled and divided triples yourself.', hi: 'तुमने खुद त्रिक जाँचे, खोजे, गुणा किए और भाग दिए।', gu: 'તમે જાતે ત્રિપુટીઓ ચકાસી, શોધી, ગુણી અને ભાગી.' },
  c_r1: { en: 'Tested numbers to see if a² + b² = c²', hi: 'संख्याएँ जाँचीं कि a² + b² = c² है या नहीं', gu: 'a² + b² = c² છે કે નહીં તે સંખ્યાઓ ચકાસી' },
  c_r2: { en: 'Found {n} triples with numbers up to 20', hi: '20 तक की संख्याओं वाले {n} त्रिक खोजे', gu: '20 સુધીની સંખ્યાઓવાળી {n} ત્રિપુટી શોધી' },
  c_r3: { en: 'Scaled a triple: multiply a, b and c by the same factor', hi: 'एक त्रिक को गुणा किया: a, b और c को एक ही गुणक से गुणा करो', gu: 'એક ત્રિપુટીને ગુણી: a, b અને c ને એક જ ગુણકથી ગુણો' },
  c_r4: { en: 'Divided (9, 12, 15) by 3 to get (3, 4, 5)', hi: '(9, 12, 15) को 3 से भाग देकर (3, 4, 5) पाया', gu: '(9, 12, 15) ને 3 થી ભાગીને (3, 4, 5) મેળવ્યા' },
  c_tag: { en: 'A Baudhāyana-Pythagoras triple satisfies a² + b² = c².', hi: 'बौधायन-पाइथागोरस त्रिक a² + b² = c² को संतुष्ट करता है।', gu: 'બૌધાયન-પાયથાગોરસ ત્રિપુટી a² + b² = c² ને સંતોષે છે.' },
};

// ---------- maths (ported verbatim) ----------
const SEQ = ['test', 'find', 'scale', 'divide', 'final'];
const NEED = { test: 2, find: 3 };
const BASES = [[3, 4, 5], [5, 12, 13], [8, 15, 17]];
const ALL20 = ['3,4,5', '6,8,10', '5,12,13', '9,12,15', '8,15,17', '12,16,20'];
const COLS: Record<string, string[]> = { a: ['#CFD0F6', '#6E71D8', '#3A3DB0'], b: ['#FFD6B8', '#F08A45', '#B04A00'], c: ['#C9EBDC', '#1E9E62', '#1E7A4E'] };
const gcd = (a: number, b: number): number => (b ? gcd(b, a % b) : a);
const gcd3 = (a: number, b: number, c: number) => gcd(gcd(a, b), c);
const isPrimitive = (t: number[]) => gcd3(t[0], t[1], t[2]) === 1;
const norm = (a: number, b: number, c: number) => (a <= b ? [a, b, c] : [b, a, c]);
const key = (t: number[]) => t.join(',');
const evalT = (a: number, b: number, c: number) => {
  const s = a * a + b * b;
  const c2 = c * c;
  return { a, b, c, sum: s, c2, eq: s === c2 };
};

type St = {
  si: number; slots: string[]; focus: number; res: any; fb: any; hintN: number; tests: number; found: { t: number[] }[];
  shelf: Record<string, number[]>; scaleUsed: Record<string, number>; base: number; k: number; scaleRes: any;
  divF: number; divDone: boolean; divRes: any; wrongTotal: number; hCount: number; divWrong: number;
};
const fresh = (): St => ({ si: 0, slots: ['', '', ''], focus: 0, res: null, fb: null, hintN: 0, tests: 0, found: [], shelf: {}, scaleUsed: {}, base: 0, k: 2, scaleRes: null, divF: 3, divDone: false, divRes: null, wrongTotal: 0, hCount: 0, divWrong: 0 });
const shelfLists = (st: St) => {
  const P: number[][] = [];
  const S: number[][] = [];
  Object.keys(st.shelf).forEach((k) => { const t = st.shelf[k]; (isPrimitive(t) ? P : S).push(t); });
  const cmp = (x: number[], y: number[]) => x[2] - y[2] || x[0] - y[0];
  P.sort(cmp);
  S.sort(cmp);
  return { P, S };
};
const readSlots = (slots: string[]) => {
  const v = slots.map((s) => (/^\d{1,3}$/.test(String(s).trim()) ? parseInt(s, 10) : NaN));
  if (v.some((x) => isNaN(x) || x < 1)) return null;
  return v;
};

// bold runs inside a TX string: "Tests: <b>{n}</b> of 2" -> "Tests: ", <b>0</b>, " of 2" (one text node per run, as the HTML has)
const rich = (s: string) => s.split(/(<b>.*?<\/b>)/).filter((x) => x !== '').map((p, i) => (/^<b>/.test(p) ? <b key={i}>{p.slice(3, -4)}</b> : p));
const SVG_PAINT: any = { paintOrder: 'stroke', stroke: '#fff', strokeWidth: '3px' };

function Tool(props: any) {
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  useEffect(() => {
    setLangState(normLang(props.lang));
  }, [props.lang]);
  const t = (k: string, vars?: Record<string, any>) => {
    const e = TX[k];
    let s = e ? e[lang] || e.en : k;
    if (vars) for (const v of Object.keys(vars)) s = s.split('{' + v + '}').join(String(vars[v]));
    return s;
  };
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);

  // The model is one mutable object (as in the reviewed HTML); `bump` re-renders it.
  const S = useRef<St>(fresh());
  const screenRef = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [celebOpen, setCelebOpen] = useState(false);
  const celebRef = useRef(false);
  celebRef.current = celebOpen;
  const [sound, setSound] = useState(true);
  const focusTimer = useRef<any>(null);
  const celebBtn = useRef<HTMLButtonElement | null>(null);
  const boardRef = useRef<SVGSVGElement | null>(null);
  const [bsz, setBsz] = useState({ w: 0, h: 0 });

  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(() => () => clearTimeout(focusTimer.current), []);
  // the board is sized from its own box (the HTML's layout(): clientWidth / g, clientHeight / g)
  useEffect(() => {
    const el = boardRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const read = () => setBsz((b) => (b.w === el.clientWidth && b.h === el.clientHeight ? b : { w: el.clientWidth, h: el.clientHeight }));
    read();
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && celebRef.current) setCelebOpen(false);
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const stage = () => SEQ[S.current.si];
  const grp = () => Math.min(4, S.current.si + 1);
  const isEntry = () => { const s = stage(); return s === 'test' || s === 'find'; };
  const canNext = () => {
    const s = stage();
    const st = S.current;
    if (s === 'test') return st.tests >= NEED.test;
    if (s === 'find') return st.found.length >= NEED.find;
    if (s === 'scale') return Object.keys(st.scaleUsed).length >= 1;
    if (s === 'divide') return st.divDone;
    return false;
  };
  const missing20 = () => {
    const have: Record<string, number> = {};
    S.current.found.forEach((f) => { have[key(f.t)] = 1; });
    return ALL20.filter((k) => !have[k]);
  };

  const snapshot = () => {
    const st = S.current;
    const L = shelfLists(st);
    return {
      toolId: TOOL_ID, screen: screenRef.current, stage: stage(), slots: st.slots.slice(), activeBox: ['a', 'b', 'c'][st.focus], tests: st.tests,
      found: st.found.map((f) => f.t), foundNeeded: NEED.find, scaled: Object.keys(st.scaleUsed), divided: st.divDone,
      shelf: { primitive: L.P, scaled: L.S }, canNext: screenRef.current === 'app' ? canNext() : false, finished: finishedRef.current,
      hintsUsed: st.hCount, lang,
    };
  };
  const render = () => {
    bump();
    emit({ type: 'state', state: snapshot() });
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
  // feedback is kept as keyed parts + vars (joined with a space), so a language switch re-words it
  const say = (kind: string, parts: any[]) => {
    S.current.fb = { kind, parts };
    bump();
  };
  const shelve = (tr: number[]) => { S.current.shelf[key(tr)] = tr; };

  // ---------- actions ----------
  const testFn = () => {
    if (screenRef.current !== 'app' || !isEntry()) return false;
    const st = S.current;
    const s = stage();
    const v = readSlots(st.slots);
    if (!v) { Snd.cue('bad'); say('warn', [['f_enter']]); return false; }
    const e = evalT(v[0], v[1], v[2]);
    st.res = e;
    st.tests++;
    Snd.cue(e.eq ? 'good' : 'draw');
    const parts: any[] = [[e.eq ? 'f_eq' : 'f_ne']];
    const kind = e.eq ? 'good' : '';
    const tr = norm(v[0], v[1], v[2]);
    if (e.eq) shelve(tr);
    if (s === 'find' && e.eq) {
      if (Math.max(v[0], v[1], v[2]) > 20) parts.push(['f_upto20']);
      else if (st.found.some((f) => key(f.t) === key(tr))) parts.push(['f_have', { t: tr.join(', ') }]);
      else {
        st.found.push({ t: tr });
        parts.push(['f_added', { t: tr.join(', ') }]);
        if (st.found.length === NEED.find) parts.push(['f_got3', { n: NEED.find }]);
        Snd.cue('stage');
      }
    }
    say(kind, parts);
    render();
    return true;
  };
  const scaleFn = () => {
    if (screenRef.current !== 'app' || stage() !== 'scale') return false;
    const st = S.current;
    const b = BASES[st.base];
    const k = st.k;
    const r = b.map((x) => x * k);
    st.scaleRes = { base: b, k, t: r };
    st.scaleUsed[key(b)] = 1;
    shelve(r);
    const e = evalT(r[0], r[1], r[2]);
    st.res = e;
    Snd.cue('good');
    say('good', [['f_scale', { b: b.join(', '), k, r: r.join(', '), r0: r[0], r1: r[1], r2: r[2], sum: e.sum, c2: e.c2 }]]);
    render();
    return true;
  };
  const divideFn = () => {
    if (screenRef.current !== 'app' || stage() !== 'divide') return false;
    const st = S.current;
    const tr = [9, 12, 15];
    const f = st.divF;
    const bad = tr.filter((x) => x % f !== 0);
    if (bad.length) {
      st.divWrong++;
      Snd.cue('bad');
      st.divRes = null;
      say('warn', [['f_divwarn', { f, bad }]]);
      return false;
    }
    const r = tr.map((x) => x / f);
    st.divRes = { f, t: r };
    const e = evalT(r[0], r[1], r[2]);
    st.res = e;
    Snd.cue('good');
    shelve(r);
    if (f === 3) {
      st.divDone = true;
      Snd.cue('stage');
      say('good', [['f_div3']]);
    } else say('info', [['f_divinfo', { f, r: r.join(', ') }]]);
    render();
    return true;
  };
  const check = () => {
    if (screenRef.current !== 'app') return false;
    const s = stage();
    Snd.cue('click');
    if (isEntry()) return testFn();
    if (s === 'scale') return scaleFn();
    if (s === 'divide') return divideFn();
    return false;
  };
  // keypad: digits build up in the active box; nothing moves on by itself
  const digit = (d: number) => {
    if (screenRef.current !== 'app' || !isEntry()) return false;
    const st = S.current;
    const i = st.focus;
    let c = String(st.slots[i]);
    if (c === '0') c = '';
    if (c.length >= 3) { Snd.cue('bad'); return false; }
    st.slots[i] = c + d;
    Snd.cue('tap');
    render();
    return true;
  };
  const del = () => {
    if (screenRef.current !== 'app' || !isEntry()) return false;
    const st = S.current;
    st.slots[st.focus] = String(st.slots[st.focus]).slice(0, -1);
    Snd.cue('click');
    render();
    return true;
  };
  const nextBox = () => {
    const st = S.current;
    if (screenRef.current !== 'app' || !isEntry() || st.focus >= 2) return false;
    st.focus++;
    Snd.cue('click');
    render();
    return true;
  };
  const hintFn = () => {
    if (screenRef.current !== 'app' || stage() === 'final') return false;
    const st = S.current;
    const s = stage();
    let arr: any[];
    if (s === 'test') arr = [['ht_try'], ['h3_0'], ['h3_1']];
    else if (s === 'find') {
      const m = missing20();
      const mm = m.length ? m[0].split(',').map(Number) : null;
      arr = [['hf_start'], ['h3_0'], ['h3_1'], ['hf_scale'], mm ? ['hf_next', { n: mm[0] }] : ['hf_all']];
    } else if (s === 'scale') arr = [['hs_pick'], ['h3_2'], ['hs_mul']];
    else arr = [['hd_find'], ['hd_try3'], ['hd_back']];
    const i = Math.min(st.hintN, arr.length - 1);
    Snd.cue('hint');
    st.hCount++;
    st.hintN++;
    st.fb = { kind: 'hint', parts: [arr[i]] };
    render();
    return true;
  };
  const next = () => {
    if (screenRef.current !== 'app' || !canNext()) return false;
    const st = S.current;
    Snd.cue(stage() === 'divide' ? 'stage' : 'click');
    st.si++;
    st.res = null;
    st.fb = null;
    st.hintN = 0;
    st.slots = ['', '', ''];
    st.focus = 0;
    ev('stage_changed', { stage: stage() });
    render();
    return true;
  };
  const start = () => {
    if (screenRef.current !== 'start') return false;
    Snd.cue('start');
    S.current = fresh();
    finishedRef.current = false;
    screenRef.current = 'app';
    ev('started', {});
    render();
    return true;
  };
  const reset = () => {
    setCelebOpen(false);
    Snd.cue('reset');
    S.current = fresh();
    finishedRef.current = false;
    screenRef.current = 'start';
    render();
    return true;
  };
  const openCeleb = () => {
    if (screenRef.current !== 'app' || stage() !== 'final' || finishedRef.current) return false;
    const L = shelfLists(S.current);
    setCelebOpen(true);
    Snd.cue('finish');
    ev('celebration_opened', { primitive: L.P.length, scaled: L.S.length });
    clearTimeout(focusTimer.current);
    focusTimer.current = setTimeout(() => { if (celebBtn.current) celebBtn.current.focus(); }, 50);
    return true;
  };
  const finish = () => {
    if (screenRef.current !== 'app' || stage() !== 'final' || finishedRef.current) return false;
    const st = S.current;
    finishedRef.current = true;
    Snd.cue('good');
    setCelebOpen(false);
    const L = shelfLists(st);
    ev('finished', {
      doneId: DONE_ID, evaluated: false,
      interactions: { tests: st.tests, found: st.found.length, primitive: L.P.map(key), scaled: L.S.map(key), wrongDivisions: st.divWrong, hintsUsed: st.hCount },
      learned: ['A Baudhāyana-Pythagoras triple satisfies a² + b² = c².', 'Multiplying or dividing all three numbers by the same factor gives another triple.'],
    });
    render();
    return true;
  };

  // ---------- agent control ----------
  const api: Record<string, any> = {
    start,
    next,
    hint: hintFn,
    check: () => check(),
    reset,
    celebrate: openCeleb,
    finish,
    pickNumbers: (a: any, b: any, c: any) => {
      if (!isEntry()) return false;
      S.current.slots = [String(a), String(b), String(c)];
      render();
      return true;
    },
    digit: (d: any) => digit(Number(d)),
    test: (a: any, b: any, c: any) => {
      if (a != null) api.pickNumbers(a, b, c);
      return testFn();
    },
    scale: (base: any, k: any) => {
      if (stage() !== 'scale') return false;
      S.current.base = Math.max(0, Math.min(2, Number(base) || 0));
      S.current.k = Math.max(2, Math.min(6, Number(k) || 2));
      return scaleFn();
    },
    divide: (f: any) => {
      if (stage() !== 'divide') return false;
      S.current.divF = Number(f);
      return divideFn();
    },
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

  // ---------- input ----------
  const onAppClick = (e: any) => {
    const b = e.target && e.target.closest ? e.target.closest('[data-action]') : null;
    if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-action');
    const st = S.current;
    if (a === 'primary') { if (stage() === 'final') openCeleb(); else next(); }
    else if (a === 'reset') reset();
    else if (a === 'hint') hintFn();
    else if (a === 'test') testFn();
    else if (a === 'digit') digit(parseInt(b.getAttribute('data-d'), 10));
    else if (a === 'del') del();
    else if (a === 'nextbox') nextBox();
    else if (a === 'base') { st.base = parseInt(b.getAttribute('data-i'), 10); st.scaleRes = null; st.res = null; Snd.cue('tap'); render(); }
    else if (a === 'kinc' || a === 'kdec') { st.k = Math.max(2, Math.min(6, st.k + (a === 'kinc' ? 1 : -1))); st.scaleRes = null; st.res = null; Snd.cue('tap'); render(); }
    else if (a === 'scale') scaleFn();
    else if (a === 'fac') { st.divF = parseInt(b.getAttribute('data-f'), 10); st.divRes = null; st.res = null; Snd.cue('tap'); render(); }
    else if (a === 'divide') divideFn();
  };
  const onSlotInput = (i: number, v: string) => {
    S.current.slots[i] = v.replace(/[^\d]/g, '').slice(0, 3);
    S.current.focus = i;
    render();
  };
  const onSlotFocus = (i: number) => {
    if (S.current.focus === i) return;
    S.current.focus = i;
    bump();
  };
  const toggleSound = () => {
    const nv = !sound;
    setSound(nv);
    Snd.set(nv && !props.muted);
    if (nv && !props.muted) Snd.cue('click');
  };

  // ---------- derived view ----------
  const st = S.current;
  const atStart = screenRef.current === 'start';
  const s = stage();
  const g = grp();
  const soundOn = sound;   // the button shows the student's own choice; props.muted silences the synth on top of it
  const finished = finishedRef.current;
  const fbText = st.fb ? st.fb.parts.map((p: any) => t(p[0], p[1] && Array.isArray(p[1].bad) ? { ...p[1], bad: p[1].bad.join(' ' + t('and') + ' ') } : p[1])).join(' ') : '';
  const sig = [screenRef.current, s, st.fb ? st.fb.kind + '|' + fbText : '', st.hintN, st.tests, st.found.length, st.slots.join('|'), st.focus, st.base, st.k, st.divF, st.divDone ? 1 : 0,
    finished ? 1 : 0, Object.keys(st.scaleUsed).length, Object.keys(st.shelf).length, lang, Math.round(W) + 'x' + Math.round(H)].join('~');
  const panelRef = useFitPanel(sig, F.roomy, '');

  // ---------- board (the HTML's renderBoard, drawn into JSX) ----------
  const boardJSX = () => {
    const BW = Math.max(200, bsz.w / F.g);
    const BH = Math.max(150, bsz.h / F.g);
    // The a / b / c tags: bold, in real rendered px = clamp(0.06 x S, FLOOR, 44), where S is the pixel side of the drawn figure
    // (the board's short side less its 24-unit margins) and FLOOR = 18 on phones / portrait, max(20, 1.3 x --pf) on roomy screens.
    // Never smaller than before (13 units x the gain). Converted to viewBox units through the board's real scale.
    const sc = bsz.w > 0 && bsz.h > 0 ? Math.min(bsz.w / BW, bsz.h / BH) : F.g;
    const figSide = Math.max(0, Math.min(bsz.w, bsz.h) - 48 * sc);
    const letterPx = Math.max(13 * sc, clamp(0.06 * figSide, F.roomy ? Math.max(20, 1.3 * F.pf) : 18, 44));
    const LU = letterPx / sc;
    const slotH = (base: number) => Math.max(base, Math.ceil(LU) + 10);   // a slot is never shorter than its tag + 10
    const out: any[] = [];
    let kc = 0;
    const txt = (x: number, y: number, str: string, o: any = {}) => {
      out.push(<text key={kc++} x={x.toFixed(1)} y={y.toFixed(1)} fontSize={o.px || 14} fontWeight={o.w || 700} fill={o.c || '#1E2040'} textAnchor={o.a || 'middle'} dominantBaseline="central" style={SVG_PAINT}>{str}</text>);
    };
    const rect = (x: number, y: number, w: number, h: number, f: string, sk: string, r?: number) => {
      out.push(<rect key={kc++} x={x.toFixed(1)} y={y.toFixed(1)} width={Math.max(0, w).toFixed(1)} height={h} rx={r || 6} fill={f} stroke={sk} strokeWidth="2.5" />);
    };
    const slotVals = () => {
      let v: any = null;
      if (s === 'scale' && st.scaleRes) v = st.scaleRes.t;
      else if (s === 'divide') v = st.divRes ? st.divRes.t : [9, 12, 15];
      else if (isEntry()) v = st.slots.map((x) => (/^\d{1,3}$/.test(String(x).trim()) ? parseInt(x, 10) : null));
      return v || [null, null, null];
    };
    const drawSlots = (y: number, hgt: number) => {
      const v = slotVals();
      const gap = 10;
      const numPx = Math.min(30, hgt * 0.6);
      const nh = 0.9 * numPx;            // half the width of a three-digit number
      const lw = 0.65 * LU;              // width of a bold tag
      const w = Math.min(Math.max(110, 2 * (nh + 3 + lw + 4)), (BW - 48 - gap * 2) / 3);   // 110 as before; wider only if the tag would touch the number
      const x0 = (BW - (w * 3 + gap * 2)) / 2;
      const L = ['a', 'b', 'c'];
      const act = isEntry() ? st.focus : -1;
      for (let k = 0; k < 3; k++) {
        const x = x0 + k * (w + gap);
        rect(x, y, w, hgt, '#fff', k === act ? '#4A4DC9' : '#C9CCE0', 12);
        txt(x + w / 2, y + hgt / 2 + 1, v[k] == null ? '?' : String(v[k]), { px: numPx, c: v[k] == null ? '#9EA3C4' : '#1E2040' });
        txt(x + Math.max(3, (w / 2 - nh - lw) / 2), y + hgt / 2 + 1, L[k], { px: LU, c: '#666985', a: 'start' });
      }
    };
    const drawBars = (y: number) => {
      const e = st.res;
      const x0 = Math.min(110, BW * 0.2);
      const wAll = BW - x0 - 24;
      const bh = 26;
      if (!e) { txt(x0 + wAll / 2, y + bh + 8, t('b_none'), { px: 14, c: '#666985' }); return; }
      const mx = Math.max(e.sum, e.c2);
      const u = wAll / mx;
      const wa = e.a * e.a * u;
      const wb = e.b * e.b * u;
      const wc = e.c2 * u;
      txt(24, y + bh / 2, 'a² + b²', { px: 14, a: 'start', c: '#3A3DB0' });
      txt(24, y + bh + 14 + bh / 2, 'c²', { px: 14, a: 'start', c: '#1E7A4E' });
      rect(x0, y, wa, bh, COLS.a[0], COLS.a[1]);
      rect(x0 + wa, y, wb, bh, COLS.b[0], COLS.b[1]);
      rect(x0, y + bh + 14, wc, bh, COLS.c[0], COLS.c[1]);
      if (wa >= 44) txt(x0 + wa / 2, y + bh / 2, String(e.a * e.a), { px: 13, c: COLS.a[2] });
      if (wb >= 44) txt(x0 + wa + wb / 2, y + bh / 2, String(e.b * e.b), { px: 13, c: COLS.b[2] });
      if (wc >= 44) txt(x0 + wc / 2, y + bh + 14 + bh / 2, String(e.c2), { px: 13, c: COLS.c[2] });
    };
    const drawLines = (y: number) => {
      const e = st.res;
      if (!e) return;
      txt(24, y, 'a² + b² = ' + e.a + '² + ' + e.b + '² = ' + e.a * e.a + ' + ' + e.b * e.b + ' = ' + e.sum, { px: 14, a: 'start' });
      txt(24, y + 22, 'c² = ' + e.c + '² = ' + e.c2, { px: 14, a: 'start' });
      txt(24, y + 46, e.eq ? t('f_eq') : t('f_ne'), { px: 15, a: 'start', c: e.eq ? '#1E7A4E' : '#B04A00' });
    };
    const shelfBox = (x: number, y: number, w: number, h: number, title: string, list: number[][], tint: string[]) => {
      rect(x, y, w, h, tint[0], tint[1], 12);
      txt(x + 12, y + 15, title + ' (' + list.length + ')', { px: 14, a: 'start', c: tint[2] });
      const per = Math.max(1, Math.floor((h - 30) / 22));
      const cols = Math.ceil(list.length / per);
      const cw = (w - 16) / Math.max(1, cols);
      list.forEach((tr, i) => {
        const c = Math.floor(i / per);
        const r = i % per;
        txt(x + 10 + c * cw, y + 37 + r * 22, '(' + tr.join(', ') + ')', { px: 14, a: 'start', w: 600 });
      });
      if (!list.length) txt(x + 12, y + 38, t('b_nonet'), { px: 13, a: 'start', c: '#666985', w: 500 });
    };
    if (!atStart) {
      const short = BH < 330;
      if (s === 'final') {
        const L = shelfLists(st);
        const bw = (BW - 24 * 2 - 14) / 2;
        const bh = BH - 70;
        txt(24, 18, t('b_final'), { px: 16, a: 'start', c: '#3A3DB0' });
        shelfBox(24, 40, bw, bh, t('b_prim'), L.P, ['#EEF0FF', '#6E71D8', '#3A3DB0']);
        shelfBox(24 + bw + 14, 40, bw, bh, t('b_scaled'), L.S, ['#FFF3E8', '#F08A45', '#B04A00']);
        txt(BW / 2, BH - 14, t('b_foot'), { px: 14, c: '#3A3DB0' });
      } else if (s === 'find') {
        const sy = short ? 30 : 34;
        const sh = slotH(short ? 34 : 44);
        txt(24, 16, t('b_does'), { px: 15, a: 'start' });
        drawSlots(sy, sh);
        drawBars(sy + sh + 14);
        const top = sy + sh + 14 + 26 * 2 + 14 + 16;
        const bh2 = Math.max(60, BH - top - 8);
        shelfBox(24, top, BW - 48, bh2, t('b_triples'), st.found.map((f) => f.t), ['#EEF0FF', '#6E71D8', '#3A3DB0']);
      } else if (s === 'divide') {
        txt(24, 16, st.divRes ? '(9, 12, 15) ÷ ' + st.divRes.f + ' = (' + st.divRes.t.join(', ') + ')' : t('b_divhead'), { px: 15, a: 'start' });
        const hh = slotH(short ? 36 : 50);
        const dy = hh - (short ? 36 : 50);
        drawSlots(short ? 30 : 38, hh);
        drawBars((short ? 84 : 112) + dy);
        drawLines((short ? 160 : 206) + dy);
      } else if (s === 'scale') {
        txt(24, 16, st.scaleRes ? '(' + st.scaleRes.base.join(', ') + ') × ' + st.scaleRes.k + ' = (' + st.scaleRes.t.join(', ') + ')' : t('b_scalehead', { b: BASES[st.base].join(', '), k: st.k }), { px: 15, a: 'start' });
        const hh = slotH(short ? 36 : 50);
        const dy = hh - (short ? 36 : 50);
        drawSlots(short ? 30 : 38, hh);
        drawBars((short ? 84 : 112) + dy);
        drawLines((short ? 160 : 206) + dy);
      } else {
        txt(24, 16, t('b_does'), { px: 15, a: 'start' });
        const hh = slotH(short ? 36 : 50);
        const dy = hh - (short ? 36 : 50);
        drawSlots(short ? 30 : 38, hh);
        drawBars((short ? 84 : 112) + dy);
        drawLines((short ? 160 : 206) + dy);
      }
    }
    return { vb: '0 0 ' + BW + ' ' + BH, out };
  };

  // ---------- panel (the HTML's renderPanel) ----------
  const panelJSX = () => {
    const T = { test: t('h_test'), find: t('h_find', { n: NEED.find }), scale: t('h_scale'), divide: t('h_divide'), final: t('h_final') }[s as 'test'];
    const body: any[] = [];
    body.push(<div className="kick" key="kick">{s === 'final' ? t('kickDone') : t('kick', { g, name: t('st' + (g - 1)) })}</div>);
    body.push(<h2 key="h2">{T}</h2>);
    if (isEntry()) {
      body.push(<p className="prompt p-opt" key="pr">{s === 'test' ? t('p_test') : t('p_find', { n: NEED.find })}</p>);
      body.push(
        <div className="slots" key="slots">
          {['a', 'b', 'c'].map((l, i) => (
            <label key={i} className={i === st.focus ? 'cur' : ''}>
              {l}
              <input id={'s' + i} data-i={i} type="text" inputMode="none" autoComplete="off" aria-label={t('numAria', { l })} placeholder="?" maxLength={3}
                value={String(st.slots[i]).replace(/"/g, '')}
                onChange={(e) => onSlotInput(i, e.target.value)}
                onFocus={() => onSlotFocus(i)}
                onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); testFn(); } }} />
            </label>
          ))}
        </div>,
      );
      body.push(
        <div className="keys" role="group" aria-label={t('keysAria')} key="keys">
          {[1, 2, 3, 4, 5].map((n) => <button type="button" key={n} data-action="digit" data-d={n} aria-label={String(n)}>{n}</button>)}
          <button type="button" data-action="del" aria-label={t('delAria')}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"><path d="M21 5H9l-6 7 6 7h12z" /><path d="m13 9.5 5 5M18 9.5l-5 5" /></svg>
          </button>
          {[6, 7, 8, 9, 0].map((n) => <button type="button" key={n} data-action="digit" data-d={n} aria-label={String(n)}>{n}</button>)}
          <button type="button" data-action="nextbox" aria-label={t('nextBoxAria')} aria-disabled={st.focus >= 2 ? 'true' : undefined}>
            <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M5 12h14M13 6l6 6-6 6" /></svg>
          </button>
        </div>,
      );
      body.push(
        <div className="acts" key="acts">
          <button className="btn accent" type="button" data-action="test">{t('btn_test')}</button>
          {s === 'test'
            ? <span className="count">{rich(t('count_tests', { n: Math.min(NEED.test, st.tests), m: NEED.test }))}</span>
            : <span className="count">{rich(t('count_found', { n: Math.min(NEED.find, st.found.length), m: NEED.find }))}</span>}
        </div>,
      );
    } else if (s === 'scale') {
      body.push(<p className="prompt p-opt" key="pr">{t('p_scale')}</p>);
      body.push(
        <div className="chips" key="chips">
          {BASES.map((b, i) => <button type="button" key={i} className="chip2" data-action="base" data-i={i} aria-pressed={st.base === i}>{'(' + b.join(', ') + ')'}</button>)}
        </div>,
      );
      body.push(
        <div className="stepper" key="stepper">
          <span className="l">{t('kLabel')}</span>
          <button type="button" data-action="kdec" aria-label={t('kSmaller')} disabled={st.k <= 2}>−</button>
          <b>{st.k}</b>
          <button type="button" data-action="kinc" aria-label={t('kBigger')} disabled={st.k >= 6}>+</button>
        </div>,
      );
      body.push(<div className="acts" key="acts"><button className="btn accent" type="button" data-action="scale">{t('btn_scale')}</button></div>);
    } else if (s === 'divide') {
      body.push(<p className="prompt" key="pr">{t('p_divide')}</p>);
      body.push(
        <div className="chips" key="chips">
          {[2, 3, 4, 5].map((f) => <button type="button" key={f} className="chip2" data-action="fac" data-f={f} aria-pressed={st.divF === f}>{'÷ ' + f}</button>)}
        </div>,
      );
      body.push(<div className="acts" key="acts"><button className="btn accent" type="button" data-action="divide">{t('btn_divide')}</button></div>);
    } else {
      const Lf = shelfLists(st);
      body.push(<p className="prompt" key="pr">{rich(t('p_final'))}</p>);
      body.push(<div className="count" key="cnt">{rich(t('count_final', { p: Lf.P.length, s: Lf.S.length }))}</div>);
    }
    if (st.fb) {
      body.push(st.fb.kind === 'hint'
        ? <div className="hint" key="fb"><b>{t('hintLbl')}</b>{' ' + fbText}</div>
        : <div className={'fb ' + st.fb.kind} key="fb">{fbText}</div>);
    }
    return body;
  };

  const board = boardJSX();
  const can = canNext();
  const all = s === 'final';
  const primaryLabel = s === 'final' ? (finished ? t('finished') : t('finish')) : t('next');
  const primaryDisabled = s === 'final' ? finished : !can;
  const primaryNudge = s === 'final' ? !finished : can;
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');
  const confetti: any[] = [];
  if (celebOpen) {
    const cols = ['#4A4DC9', '#FF7212', '#1E9E62', '#533086', '#FC9145', '#D63A3A'];
    for (let i = 0; i < 26; i++) confetti.push(<motion.i key={i} style={{ left: (i * 37) % 100 + '%', background: cols[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />);
  }
  const recap = [t('c_r1'), t('c_r2', { n: NEED.find }), t('c_r3'), t('c_r4')];

  return (
    <div
      ref={rootRef}
      className={cls}
      style={{
        // the mandatory root-sizing recipe (all four lines) + the units the converted CSS needs
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT, lineHeight: 'normal',   // the HTML page has the browser default; the CV host's Tailwind preflight would give 1.5
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
        ['--g' as any]: F.g,
      }}
    >
      <style>{CSS}</style>
      <div className={'app' + (atStart ? ' at-start' : '')} id="app" onClick={onAppClick} style={{ position: 'absolute', inset: 0 }}>   {/* fills the root box in every host: the CSS's height:100% has no definite parent in the live agent's block mount */}
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {!atStart && [0, 1, 2, 3].map((i) => {
                const d = i + 1 < g || all;
                return (
                  <li key={i} className={i + 1 === g && !all ? 'cur' : d ? 'done' : ''}>
                    <b>{d ? OK_MARK : String(i + 1)}</b>
                    <span>{t('st' + i)}</span>
                  </li>
                );
              })}
            </ol>
            <button className="ibtn" id="sndBtn" type="button" aria-label={soundOn ? t('soundOn') : t('soundOff')} aria-pressed={soundOn} title={soundOn ? t('soundOn') : t('soundOff')} onClick={toggleSound}>
              {soundOn ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 6 6" /><path d="m22 9-6 6" /></svg>
              )}
            </button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('startLbl')} hidden={!atStart}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art">
              <svg viewBox="0 0 330 216" role="img" aria-label={t('startArt')}>
                <g fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" textAnchor="middle" dominantBaseline="central">
                  <g fill="#fff" stroke="#C9CCE0" strokeWidth="3"><rect x="24" y="40" width="76" height="70" rx="14" /><rect x="127" y="40" width="76" height="70" rx="14" /><rect x="230" y="40" width="76" height="70" rx="14" /></g>
                  <g fontSize="34" fontWeight="700" fill="#9EA3C4"><text x="62" y="75">?</text><text x="165" y="75">?</text><text x="268" y="75">?</text></g>
                  <g fontSize="20" fontWeight="700" fill="#666985"><text x="62" y="26">a</text><text x="165" y="26">b</text><text x="268" y="26">c</text></g>
                  <rect x="24" y="140" width="110" height="22" rx="6" fill="#CFD0F6" stroke="#6E71D8" strokeWidth="2.5" /><rect x="134" y="140" width="72" height="22" rx="6" fill="#FFD6B8" stroke="#F08A45" strokeWidth="2.5" />
                  <rect x="24" y="172" width="182" height="22" rx="6" fill="#C9EBDC" stroke="#1E9E62" strokeWidth="2.5" />
                  <g fontSize="22" fontWeight="700" fill="#1E2040"><text x="264" y="151">a² + b²</text><text x="264" y="183">c²</text></g>
                </g>
              </svg>
            </div>
            <p className="s-tag">{t('startTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={start}>{t('start')}</button>
          </div>
        </section>

        <main id="main" hidden={atStart}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef}>
            {!atStart && <div className="pin"><React.Fragment key={s}>{panelJSX()}</React.Fragment></div>}
          </aside>
          <div className="stage">
            <svg id="board" ref={boardRef} viewBox={board.vb} preserveAspectRatio="xMidYMid meet" role="img" aria-label={t('boardAria')}>
              <g id="scene">{board.out}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={atStart}>
          <button className={'btn primary' + (primaryNudge ? ' nudge' : '')} data-action="primary" id="primaryBtn" type="button" aria-disabled={primaryDisabled ? 'true' : 'false'}>
            <span className="tx" id="primaryTx">{primaryLabel}</span>
          </button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" aria-label={t('hint')} aria-disabled={s === 'final' ? 'true' : 'false'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className="btn" data-action="reset" type="button" aria-label={t('reset')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg>
            <span className="tx">{t('reset')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!celebOpen} role="dialog" aria-modal="true" aria-labelledby="cTitle" style={{ position: 'absolute', willChange: 'transform' }}>   {/* the card covers the tool's own box (the HTML's window), not the host viewport; own layer like the HTML's position:fixed one, so text rasterises the same */}
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">{confetti}</div>
          <div className="band">
            <div className="badge2"><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg></div>
            <div><h2 id="cTitle">{t('c_title')}</h2><p>{t('c_sub')}</p></div>
          </div>
          <p className="msg">{t('c_msg')}</p>
          <ul className="recap" id="cRecap">
            {recap.map((r, i) => <li key={i}><b>{OK_MARK}</b>{r}</li>)}
          </ul>
          <p className="tag">{t('c_tag')}</p>
          <button className="btn primary" id="celebFinish" type="button" ref={celebBtn} onClick={finish}>{t('finish')}</button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
