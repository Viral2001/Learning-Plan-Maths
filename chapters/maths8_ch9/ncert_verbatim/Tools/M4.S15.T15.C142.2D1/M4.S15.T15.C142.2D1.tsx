import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Hidden Triangle Finder - Class 8, The Baudhayana-Pythagoras Theorem (cbse_eng_maths8_ch9_V3).
// Hand-built port of ops/share/hidden_triangle_finder_v1.html (the reviewed design): SAME markup (class names, ids,
// data-action), SAME CSS (converted), SAME logic. Practice: find the hidden right triangle in a lotus, a rhombus and an
// equilateral triangle (tap the right angle, pick the triangle, tap the hypotenuse), write the Pythagorean relation and
// solve it with typed answers that are read as polynomials / numbers (any equivalent way of writing is accepted).

const TOOL_ID = 'M4.S15.T15.C142.2D1';
const DONE_ID = TOOL_ID + '.DONE';
const OK = '\u2713'; // the check mark of the HTML, written as an escape so the source carries no emoji glyph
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
/* TSX only: the answer box keeps at least 150px so a whole equation stays readable; on a narrow panel (tablet) the Check button drops below it instead of squeezing the box */
:where(.tp) .entry{flex-wrap:wrap;justify-content:flex-end}
:where(.tp) .entry input{flex:1 1 150px}
:where(.tp) .read{display:grid;grid-template-columns:1fr 1fr;gap:4px 10px;font-size:14px}
:where(.tp) .read .long{background:var(--good-soft);color:var(--good);font-weight:700}
:where(.tp) .chain{display:grid;gap:3px;margin:0;padding:0;list-style:none;font-size:13.5px}
:where(.tp) .chain li{display:flex;gap:8px;align-items:flex-start;padding:4px 8px;border-radius:8px;background:var(--good-soft);line-height:1.35}
:where(.tp) .chain li b{flex:0 0 auto;color:var(--good);font-weight:700}
:where(.tp) .chain li span{min-width:0;font-variant-numeric:tabular-nums}
:where(.tp) .tag2{font-size:12.5px;color:var(--muted)}
:where(.tp) .chain li em{font-style:normal;font-weight:600}
:where(.tp) .chain .wl{display:block;margin-top:2px;font-variant-numeric:tabular-nums}
:where(.tp) .chain.num li{padding:5px 8px}
:where(.tp) .chain.num li em{display:block}
:where(.tp) .chain.num li b{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;background:var(--good);color:#fff}
:where(.tp) .chain.num li.now b{background:var(--primary);color:#fff}
:where(.tp) .chain.num li.fut b{background:var(--line);color:var(--muted)}
:where(.tp) .chain li.now{background:var(--primary-soft)}
:where(.tp) .chain li.now b{color:var(--primary-ink)}
:where(.tp) .chain li.fut{background:var(--bg);color:var(--muted)}
:where(.tp) .chain li.fut b{color:var(--muted)}
:where(.tp.short) .chain li.fut{display:none}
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
:where(.tp.portrait) main{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) calc(46*var(--vh))}
:where(.tp.portrait) .panel{order:2;border-left:0;border-top:1px solid var(--line);height:calc(46*var(--vh));max-height:calc(46*var(--vh));padding:8px 14px;gap:6px}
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
:where(.tp.portrait) .chain.num li{padding:2px 8px}
:where(.tp.portrait) .chain.num .wl{margin-top:0}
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
:where(.tp.short) .chain.num li{padding:2px 8px;gap:6px}
:where(.tp.short) .chain.num li b{width:20px;height:20px}
:where(.tp.short) .chain.num .wl{display:inline-block;margin:0 12px 0 0}
:where(.tp.short) .panel.hasnum .trk{display:none}
:where(.tp.short) footer{padding:5px 10px;flex-wrap:nowrap}
:where(.tp.short) .btn{padding:6px 10px;font-size:13px}
:where(.tp.short) .btn .tx{display:none}
:where(.tp.short) .btn.primary .tx{display:inline}
:where(.tp.mid) .btn .tx{display:none}
:where(.tp.mid) .btn.primary .tx{display:inline}
@media (prefers-reduced-motion:reduce){:where(.tp),:where(.tp) *{transition:none!important}}
:where(.tp) .trk{display:flex;align-items:center;gap:6px;font-size:13px;color:var(--muted);font-weight:600}
:where(.tp) .trk i{width:22px;height:22px;border-radius:50%;background:var(--line);color:var(--muted);display:grid;place-items:center;font-style:normal;font-size:12px;font-weight:700;flex:none}
:where(.tp) .trk i.on{background:var(--good);color:#fff}
:where(.tp) .trk i.cur{background:var(--primary);color:#fff}
:where(.tp) .trk span{margin-left:4px;color:var(--ink)}
:where(.tp) .in1{width:100%;min-width:0;font:inherit;font-size:17px;font-weight:600;padding:6px 12px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink)}
:where(.tp) .in1:focus{outline:3px solid var(--accent);outline-offset:1px;border-color:var(--primary)}
:where(.tp) .acts{display:flex;gap:8px;flex-wrap:wrap;align-items:center}
:where(.tp) #finBox{position:absolute;inset:0;display:grid;grid-template-columns:repeat(3,minmax(0,1fr));gap:12px;padding:16px;align-content:center}
:where(.tp) #finBox[hidden]{display:none}
:where(.tp) .fcard{background:var(--surface);border:2px solid var(--line);border-radius:16px;padding:12px;display:grid;gap:8px;justify-items:center;text-align:center;align-content:start}
:where(.tp) .fcard svg{width:100%;max-height:120px}
:where(.tp) .fcard b{font-size:15px;line-height:1.3}
:where(.tp) .fcard span{font-size:13px;color:var(--muted)}
:where(.tp) .fnote{grid-column:1/-1;text-align:center;font-weight:700;font-size:15px;color:var(--primary-ink);padding:6px 10px;background:var(--primary-soft);border-radius:12px}
:where(.tp.portrait) #finBox{grid-template-columns:1fr;gap:8px;padding:10px;align-content:start;overflow:hidden}
:where(.tp.portrait) .fcard{grid-template-columns:70px 1fr;justify-items:start;text-align:left;align-items:center}
:where(.tp.portrait) .fcard svg{max-height:60px}
:where(.tp.short) #finBox{padding:8px;gap:8px}
:where(.tp.short) .fcard{padding:6px;gap:4px}
:where(.tp.short) .fcard svg{max-height:70px}
:where(.tp.short) .fcard b{font-size:13.5px}
:where(.tp.short) .fcard span{display:none}
:where(.tp.short) .fnote{font-size:13.5px}
:where(.tp.short) .trk i{width:20px;height:20px}
:where(.tp.short) .in1{font-size:15px;padding:3px 10px}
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
:where(.tp.roomy) #finBox{zoom:var(--g,1)}
:where(.tp.roomy) .steps{gap:calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li{font-size:max(14px,calc(var(--pf)*.9));gap:calc(var(--pf)*.4);padding:calc(var(--pf)*.25) calc(var(--pf)*.7) calc(var(--pf)*.25) calc(var(--pf)*.25)}
:where(.tp.roomy) .steps li b{width:max(24px,calc(var(--pf)*1.5));height:max(24px,calc(var(--pf)*1.5));font-size:max(13px,calc(var(--pf)*.8))}
/* window -> box: the HTML's celebration overlay covers its WINDOW (position:fixed); here it covers the tool's own box (the root is position:relative); will-change keeps the card on its own layer, as a position:fixed overlay is, so its text is anti-aliased the same way */
:where(.tp) .celeb{position:absolute;will-change:opacity}
`;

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
    g: roomy ? clamp(pf / 11, 1, 1.8) : 1, // g = left-side gain (the HTML's gScale())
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

// ---- the right panel auto-fit (the HTML's fitPanel). sig = string that changes whenever the panel CONTENT changes ----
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
    const wc: any = (window as any).CSS; // NOT the module's `const CSS` (the stylesheet string) that shadows the global
    const zoomOK = !!(wc && wc.supports && wc.supports('zoom', '1.5'));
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
        const C = (window as any).AudioContext || (window as any).webkitAudioContext;
        if (!C) return null;
        ctx = new C();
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

// ---------- the typed-answer engine: educator-reviewed, ported VERBATIM from the HTML (pure functions) ----------
/* ---------- small polynomial engine: read what the student writes ---------- */
function padd(a: any, b: any) { var r: any = [], i; for (i = 0; i < Math.max(a.length, b.length); i++) r[i] = (a[i] || 0) + (b[i] || 0); return r; }
function pneg(a: any) { return a.map(function (x: any) { return -x; }); }
function pmul(a: any, b: any) { var r: any = [], i, j; for (i = 0; i < a.length; i++) for (j = 0; j < b.length; j++) r[i + j] = (r[i + j] || 0) + a[i] * b[j]; return r.slice(0, 7); }
function tokenize(s: any, ctx: any) {
  var t: any = [], i = 0, c;
  while (i < s.length) {
    c = s[i];
    if (/[0-9.]/.test(c)) { var j = i; while (j < s.length && /[0-9.]/.test(s[j])) j++; var n = parseFloat(s.slice(i, j)); if (isNaN(n)) return null; t.push({ k: 'n', v: n }); i = j; continue; }
    if (/[a-z]/.test(c)) { if (ctx.v && ctx.v !== c) return null; ctx.v = c; t.push({ k: 'v' }); i++; continue; }
    if (c === '²') { t.push({ k: '^', v: 2 }); i++; continue; }
    if (c === '^') { var m = /^\^(\d)/.exec(s.slice(i)); if (!m) return null; t.push({ k: '^', v: parseInt(m[1], 10) }); i += 2; continue; }
    if ('+-*()/'.indexOf(c) >= 0) { t.push({ k: c }); i++; continue; }
    return null;
  }
  return t;
}
function isVar(p: any) { return p.length > 1 && p.slice(1).some(function (c: any) { return Math.abs(c) > 1e-12; }); }
function parseExpr(s: any, ctx: any) {
  var tk = tokenize(s, ctx); if (!tk) return null; var pos = 0;
  function peek() { return tk[pos]; }
  function expr(): any { var v = term(), o; while (peek() && (peek().k === '+' || peek().k === '-')) { o = tk[pos++].k; var r = term(); if (!r) return null; v = o === '+' ? padd(v, r) : padd(v, pneg(r)); } return v; }
  function term(): any {
    var neg = false; while (peek() && (peek().k === '-' || peek().k === '+')) { if (tk[pos].k === '-') neg = !neg; pos++; }
    var v = factor(); if (!v) return null;
    while (peek() && (peek().k === '*' || peek().k === '/' || peek().k === 'n' || peek().k === 'v' || peek().k === '(')) {
      if (peek().k === '/') { pos++; var d = factor(); if (!d || isVar(d) || Math.abs(d[0] || 0) < 1e-12) return null; v = v.map(function (c: any) { return c / d[0]; }); continue; }
      if (peek().k === '*') pos++;
      var f = factor(); if (!f) return null;
      if (isVar(v) && isVar(f)) { ctx.sq++; ctx.vsq++; } /* x·x is x² too */
      else if (!isVar(v) && !isVar(f) && v.length === 1 && f.length === 1 && v[0] === f[0] && v[0] > 1) ctx.sq++; /* 3·3 is 3² */
      v = pmul(v, f);
    }
    return neg ? pneg(v) : v;
  }
  function factor(): any {
    var b = peek(), v: any; if (!b) return null;
    if (b.k === 'n') { pos++; v = [b.v]; } else if (b.k === 'v') { pos++; v = [0, 1]; }
    else if (b.k === '(') { pos++; v = expr(); if (!v || !peek() || peek().k !== ')') return null; pos++; } else return null;
    while (peek() && peek().k === '^') { var e = tk[pos++].v, r: any = [1], i; if (e > 3) return null; ctx.sq++; if (isVar(v)) ctx.vsq++; for (i = 0; i < e; i++) r = pmul(r, v); v = r; }
    return v;
  }
  var r = expr(); if (!r || pos !== tk.length) return null; return r;
}
function normEq(t: any) { return String(t).toLowerCase().replace(/\s+/g, '').replace(/\*\*2/g, '²').replace(/\^2/g, '²').replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/'); }
/* returns {ok,P,v,s,sq} where P = LHS - RHS as a polynomial */
function readEq(t: any): any {
  var s = normEq(t), p = s.split('='), ctx: any = { v: null, sq: 0, vsq: 0 }; if (p.length !== 2 || !p[0] || !p[1]) return { ok: false };
  var L = parseExpr(p[0], ctx), R = parseExpr(p[1], ctx); if (!L || !R) return { ok: false };
  return { ok: true, P: padd(L, pneg(R)), v: ctx.v, s: s, sq: ctx.sq, vsq: ctx.vsq }; /* sq = squares written, vsq = squares of something with the letter in it */
}
/* the relation: written unsimplified (at least two squares, brackets where the scene needs them) and true */
function relOK(r: any, sc: any) { return r.sq >= 2 && (!sc.relNeed || !sc.relNeed.paren || /\(/.test(r.s)) && proportional(r.P, sc.E); }
/* expand / cancel steps: any true equation of the right shape, in any order of terms */
function eqStepOK(Q: any, r: any, sc: any) { var eqv = proportional(r.P, sc.E); return { eqv: eqv, ok: eqv && (Q.t === 'expand' ? !/[()]/.test(r.s) && r.sq >= 2 : r.vsq === 0 && /x/.test(r.s)) }; }
function proportional(P: any, E: any) {
  var i = -1, k; for (k = 0; k < E.length; k++) if (Math.abs(E[k]) > 1e-9) { i = k; break; } if (i < 0) return false;
  var r = (P[i] || 0) / E[i]; if (Math.abs(r) < 1e-9) return false;
  for (k = 0; k < Math.max(P.length, E.length); k++) if (Math.abs((P[k] || 0) - r * (E[k] || 0)) > 1e-6) return false;
  return true;
}
/* a number written any way: 36 - 9, 6² - 3², 8/2, √27, 3√3, √3 × 3, 3 × √3, √(27), √108/2 */
function calc(s: any): any {
  s = s.replace(/\s+/g, '').replace(/\^2/g, '²'); if (!/^[\d.+\-*\/()²√]+$/.test(s)) return null;
  var i = 0;
  function prim(): any { var v, m; if (s[i] === '(') { i++; v = expr(); if (v == null || s[i] !== ')') return null; i++; return v; } m = /^\d+(?:\.\d+)?/.exec(s.slice(i)); if (!m) return null; i += m[0].length; return parseFloat(m[0]); }
  function atom(): any { var v; if (s[i] === '√') { i++; v = prim(); if (v == null || v < 0) return null; v = Math.sqrt(v); } else v = prim(); if (v == null) return null; while (s[i] === '²') { v *= v; i++; } return v; }
  function term(): any { var v = atom(), o, r; while (v != null) { if (s[i] === '*' || s[i] === '/') { o = s[i++]; r = atom(); if (r == null) return null; v = o === '*' ? v * r : v / r; } else if (s[i] === '√' || s[i] === '(' || /\d/.test(s[i] || '')) { r = atom(); if (r == null) return null; v *= r; } else break; } return v; }
  function expr(): any { var v = term(), o, r; while (v != null && (s[i] === '+' || s[i] === '-')) { o = s[i++]; r = term(); if (r == null) return null; v = o === '+' ? v + r : v - r; } return v; }
  var v = expr(); return v != null && i === s.length && isFinite(v) ? v : null;
}
/* numbers: 4, 5.2, √27, 3√3, 36 - 9, "4 units" */
function readVal(t: any): any {
  var s = String(t).trim().toLowerCase().replace(/[−–—]/g, '-').replace(/[×·]/g, '*').replace(/÷/g, '/').replace(/(?:square\s*root|sq\.?\s*root|sqrt|root)(?:\s*of)?/g, '√').replace(/,/g, '.').replace(/^[a-z]+\s*=\s*/, '');
  var um = s.match(/([a-z\u0900-\u097F\u0A80-\u0AFF][a-z\u0900-\u097F\u0A80-\u0AFF\s.]*)$/), unit = um ? um[1].replace(/[\s.]/g, '') : '', body = (um ? s.slice(0, um.index) : s).trim();
  if (!body) return { num: false, unit: unit };
  var m = /^(\d+(?:\.\d+)?)?\s*√\s*\(?\s*(\d+)\s*\)?$/.exec(body), k;
  if (m) { k = m[1] ? parseFloat(m[1]) : 1; var n = parseInt(m[2], 10); return { num: true, unit: unit, val: k * Math.sqrt(n), sq: k * k * n, exact: true }; }
  if (/^\d+(\.\d+)?$/.test(body)) { var v = parseFloat(body); return { num: true, unit: unit, val: v, sq: v * v, exact: /^\d+$/.test(body) }; }
  var c = calc(body); if (c != null) return { num: true, unit: unit, val: c, sq: c * c, exact: !/\./.test(body) }; /* a typed decimal is an approximation */
  return { num: false, unit: unit, bad: true };
}
/* an answer may carry its own working: "h² = 36 − 9", "h = √27 = 3√3", "x = 8/2 = 4 units".
   The last part is the answer; every part has to agree with it. */
function readChain(t: any): any {
  var raw = String(t).split('=').map(function (x) { return x.trim(); }), lead = /^[a-z]+(²|\^2)?$/i.exec(raw[0] || ''),
    parts = raw.filter(function (x) { return x && !/^[a-z]+(?:²|\^2)?$/i.test(x); });
  if (!parts.length) return { num: false, unit: '' };
  var ps = parts.map(readVal), bad = ps.filter(function (p: any) { return !p.num; })[0], last = ps[ps.length - 1];
  if (bad) return bad;
  var tol = ps.some(function (p: any) { return !p.exact; }) ? 0.06 : 1e-6; /* a rounded line (5.2) may sit beside an exact one (√27) */
  if (ps.some(function (p: any) { return Math.abs(p.val - last.val) > tol; })) return { num: false, bad: true, mismatch: true, unit: last.unit };
  last.lhsSq = lead ? !!lead[1] : null; /* null = no letter written; true = h², s²; false = h, s, x */
  return last;
}
/* a value is the answer to this step only if its letter (when written) agrees: h² = 27 asks for h², h = 3√3 asks for h */
function lhsOK(Q: any, p: any) { return p.lhsSq == null || (Q.plain != null) === p.lhsSq; }
function valOK(p: any, ans2: any, tol: any) { if (p.val < 0) return false; return p.exact ? Math.abs(p.sq - ans2) < 1e-6 : Math.abs(p.val - Math.sqrt(ans2)) <= tol; }

// ---------- scenes (every visible string is a TX key; the maths — relations, lines, answers — is language-neutral) ----------
const STEP_KEYS = ['n_lotus', 'n_rhombus', 'n_equi'];
const SUBK = ['angle', 'tri', 'hyp', 'rel', 'solve'];
const SC: any[] = [
  {
    name: 'Lotus', nameKey: 'n_lotus',
    ids: ['R', 'W', 'T', 'F'], angle: 'W',
    hints: {
      angle: ['h_perp', 'h_l_angle1'],
      tri: ['h_l_tri0', 'h_l_tri1'],
      hyp: ['h_hyp0', 'h_l_hyp1'],
      rel: ['h_l_rel0', 'h_l_rel1'],
      solve: ['h_l_solve0', 'h_l_solve1'],
    },
    E: [8, -2],
    rel: 'x² + 3² = (x + 1)²', how: 'how0',
    qs: [
      { t: 'expand', ttl: 'q_l0', lines: ['x² + 3² = x² + 1 + 2x'], hint: 'q_l0_hint', p: 'q_l0_p', work: 'q_l0_work' },
      { t: 'cancel', ttl: 'q_l1', lines: ['3² = 1 + 2x', '9 = 1 + 2x'], hint: 'q_l1_hint', p: 'q_l1_p', work: 'q_l1_work' },
      { t: 'val', ttl: 'q_l2', lines: ['2x = 9 − 1', 'x = 8/2 = 4'], hint: 'q_l2_hint', p: 'q_l2_p', ans2: 16, unit: true, work: 'q_l2_work' },
    ],
    relNeed: { paren: true },
  },
  {
    name: 'Rhombus', nameKey: 'n_rhombus',
    ids: ['A', 'B', 'C', 'D', 'O'], angle: 'O',
    hints: {
      angle: ['h_perp', 'h_r_diag'],
      tri: ['h_r_diag', 'h_r_tri1'],
      hyp: ['h_hyp0', 'h_r_hyp1'],
      rel: ['h_r_rel0', 'h_r_rel1'],
      solve: ['h_r_solve0', 'h_r_solve1'],
    },
    E: [1369, 0, -1],
    rel: '12² + 35² = s²', how: 'how1',
    qs: [
      { t: 'val', ttl: 'q_r0', res: 'q_r0_res', hint: 'q_r0_hint', p: 'q_r0_p', ans2: 1369 * 1369, plain: 1369, work: 'q_r0_work' },
      { t: 'val', ttl: 'q_sqrt', res: 'q_r1_res', hint: 'q_r1_hint', p: 'q_r1_p', ans2: 1369, work: 'q_r1_work' },
    ],
  },
  {
    name: 'Equilateral', nameKey: 'n_equi',
    ids: ['A', 'D', 'B', 'C'], angle: 'D',
    hints: {
      angle: ['h_e_angle0', 'h_e_angle1'],
      tri: ['h_e_tri0', 'h_e_tri1'],
      hyp: ['h_hyp0', 'h_e_hyp1'],
      rel: ['h_e_rel0', 'h_e_rel1'],
      solve: ['h_e_solve0', 'h_e_solve1'],
    },
    E: [-27, 0, 1],
    rel: 'h² + 3² = 6²', how: 'how2',
    qs: [
      { t: 'val', ttl: 'q_e0', lines: ['h² = 36 − 9', 'h² = 27'], hint: 'q_e0_hint', p: 'q_e0_p', ans2: 27 * 27, plain: 27, work: 'q_e0_work' },
      { t: 'val', ttl: 'q_sqrt', lines: ['h = √27', '= 3√3'], hint: 'q_e1_hint', p: 'q_e1_p', ans2: 27, tol: 0.06, work: 'q_e1_work' },
    ],
  },
];
const SUM_KEYS = ['sum0', 'sum1', 'sum2'];

// ---------- state ----------
type Fb = { kind: string; key: string; how?: string; ttl?: string } | null;
type Work = { key: string; pre?: string } | null;
type St = {
  si: number; sub: string; sel: string[]; tri: string[] | null; hypOK: boolean; qi: number; att: number; typed: string;
  fb: Fb; work: Work; hintN: number; hist: string[]; done: number[]; alt: boolean | null; altDrag: { p: { x: number; y: number } } | null;
  wrongOpts: any; hCount: number; wrongTotal: number; tapWrong: number; relTries: number; solved: string[];
};
const fresh = (): St => ({
  si: 0, sub: 'angle', sel: [], tri: null, hypOK: false, qi: 0, att: 0, typed: '', fb: null, work: null, hintN: 0, hist: [], done: [],
  alt: null, altDrag: null, wrongOpts: {}, hCount: 0, wrongTotal: 0, tapWrong: 0, relTries: 0, solved: [],
});

// ---------- geometry per scene (world units): the HTML's fit()/px()/wp(), a pure function of the board size ----------
type Pt = { x: number; y: number };
const HT = Math.sqrt(27);
const WORLD: any[] = [
  { R: { x: 0, y: -4 }, W: { x: 0, y: 0 }, T: { x: 3, y: 0 }, F: { x: 0, y: 1 } },
  { A: { x: -35, y: 0 }, B: { x: 0, y: 12 }, C: { x: 35, y: 0 }, D: { x: 0, y: -12 }, O: { x: 0, y: 0 } },
  { A: { x: 0, y: HT }, D: { x: 0, y: 0 }, B: { x: -3, y: 0 }, C: { x: 3, y: 0 } },
];
// The answer box (TSX only): a long equation such as x^2 + 3^2 = (x + 1)^2 must stay visible whole, so the box's own font steps down
// until the text fits its width (never under 12px, and only when the text is too long; short answers keep the full size).
function fitIn(el: HTMLInputElement | null) {
  if (!el || !el.isConnected) return;
  el.style.fontSize = '';
  let px = parseFloat(getComputedStyle(el).fontSize) || 16;
  const floor = Math.min(px, 12);
  while (el.scrollWidth > el.clientWidth + 1 && px > floor) {
    px = Math.max(floor, px - 1);
    el.style.fontSize = px + 'px';
  }
}
// LB = the measurement-label size in px (the HTML's labelPx()): bigger than the panel text so they stand out: 18 on a phone, 1.3 x pf (20 up to 31) on a roomy screen
const labelPx = (roomy: boolean, pf: number) => (roomy ? Math.max(20, 1.3 * pf) : 18);
function geoFor(si: number, W: number, H: number, LB: number) {
  const V = { s: 30, ox: 0, oy: 0 };
  // p = [left,right,top,bottom] px the drawing needs beyond the world box (rings, labels), so the figure takes all the rest of the board
  const fit = (x0: number, x1: number, y0: number, y1: number, top: number, p?: number[]) => {
    const q = p || [0, 0, 0, 0];
    const mx = 12, mb = 8, aw = W - 2 * mx - q[0] - q[1], ah = H - top - mb - q[2] - q[3], s = Math.min(aw / (x1 - x0), ah / (y1 - y0));
    V.s = s;
    V.ox = mx + q[0] + (aw - (x1 - x0) * s) / 2 - x0 * s;
    V.oy = top + q[2] + (ah - (y1 - y0) * s) / 2 + y1 * s;
  };
  if (si === 0) fit(-2, 5.2, -4.6, 1, 32, [0, 0, 16, 2]); // the flower is the highest thing: 16px above y=1
  else if (si === 1) fit(-35, 35, -12, 12, 40, [14, 14, 14, 13 + Math.max(4, 0.25 * LB) + 1.04 * LB]); // '24' sits under the bottom vertex: its whole text box needs the room
  else fit(-3, 3, 0, HT, 44, [14, 14, 13, 18 + Math.max(4, 0.25 * LB) + 0.96 * LB]); // below the base: right-angle mark, then the '3 | 3' label
  const px = (p: Pt): Pt => ({ x: V.ox + p.x * V.s, y: V.oy - p.y * V.s });
  const wp = (p: Pt): Pt => ({ x: (p.x - V.ox) / V.s, y: (V.oy - p.y) / V.s });
  return { V, px, wp };
}
function ptsOf(si: number, W: number, H: number, LB: number) {
  const g = geoFor(si, W, H, LB);
  const o: Record<string, Pt> = {};
  SC[si].ids.forEach((id: string) => { o[id] = g.px(WORLD[si][id]); });
  return o;
}
const f1 = (n: number) => n.toFixed(1);
function uv(a: Pt, b: Pt): Pt { const d = Math.hypot(b.x - a.x, b.y - a.y) || 1; return { x: (b.x - a.x) / d, y: (b.y - a.y) / d }; }
function nearestPt(p: Pt, ids: string[], tol: number, pts: Record<string, Pt>): string | null {
  let best: string | null = null, bd = 1e9;
  ids.forEach((id) => { const q = pts[id]; if (!q) return; const d = Math.hypot(q.x - p.x, q.y - p.y); if (d < bd) { bd = d; best = id; } });
  return bd <= tol ? best : null;
}
function segD(p: Pt, a: Pt, b: Pt) {
  const dx = b.x - a.x, dy = b.y - a.y, t = Math.max(0, Math.min(1, ((p.x - a.x) * dx + (p.y - a.y) * dy) / (dx * dx + dy * dy)));
  return Math.hypot(p.x - (a.x + t * dx), p.y - (a.y + t * dy));
}

// ---------- scene drawing (the HTML's string builders, as JSX elements; same coordinates, same order) ----------
type Opt = { px?: number; w?: number; c?: string; a?: string };
function sceneBody(si: number, s: St, W: number, H: number, cap: string, tt: (k: string) => string, LB: number): any[] {
  const geo = geoFor(si, W, H, LB);
  // the LETTERS of the figure (x, h) grow with the figure: clamp(0.055 x S, LB, 44) px, S = the pixel min side of the figure's bounding box (TSX only, the HTML keeps them at max(18, LB))
  const S = Math.min(...[[7.2, 5.6], [70, 24], [6, HT]][si]) * geo.V.s;
  const LP = Math.min(44, Math.max(LB, 0.055 * S)), kL = LP / 16;
  const k = LB / 16, gp = Math.max(4, 0.25 * LB), y3 = 2 + gp + 0.36 * LB; // y3: the lotus '3' sits just clear of the water line. Every label size and offset below is LB (the one value fed to txt())
  const { V, px } = geo;
  const out: any[] = [];
  let n = 0;
  const K = () => 'k' + n++;
  const txt = (x: number, y: number, str: string, o?: Opt) => {
    const q = o || {};
    out.push(
      <text key={K()} x={f1(x)} y={f1(y)} fontSize={q.px || 14} fontWeight={q.w || 700} fill={q.c || '#1E2040'} textAnchor={(q.a || 'middle') as any} dominantBaseline="central" style={{ paintOrder: 'stroke', stroke: '#fff', strokeWidth: '3px' }}>
        {str}
      </text>,
    );
  };
  const line = (a: Pt, b: Pt, stroke: string, w: number, dash?: string) => {
    const p = px(a), q = px(b);
    out.push(<line key={K()} x1={f1(p.x)} y1={f1(p.y)} x2={f1(q.x)} y2={f1(q.y)} stroke={stroke} strokeWidth={w} strokeLinecap="round" {...(dash ? { strokeDasharray: dash } : {})} />);
  };
  const poly = (P: Pt[], fill: string, stroke: string, w: number, fo?: string) => {
    out.push(
      <polygon key={K()} points={P.map((p) => { const q = px(p); return f1(q.x) + ',' + f1(q.y); }).join(' ')} fill={fill} stroke={stroke} strokeWidth={w || 3} strokeLinejoin="round" {...(fo ? { fillOpacity: fo } : {})} />,
    );
  };
  const ring = (id: string, p: Pt) => {
    const q = px(p);
    const on = s.sel.indexOf(id) >= 0 || (!!s.tri && s.tri.indexOf(id) >= 0);
    out.push(<circle key={K()} cx={f1(q.x)} cy={f1(q.y)} r={on ? 11 : 8} fill={on ? '#FF7212' : '#fff'} fillOpacity={on ? '.4' : '.95'} stroke="#FF7212" strokeWidth={3} />);
  };
  const rightMark = (v: Pt, u1: Pt, u2: Pt, m: number) => {
    const a = { x: v.x + u1.x * m, y: v.y + u1.y * m }, b = { x: v.x + u2.x * m, y: v.y + u2.y * m }, d = { x: a.x + u2.x * m, y: a.y + u2.y * m };
    out.push(<polyline key={K()} points={f1(a.x) + ',' + f1(a.y) + ' ' + f1(d.x) + ',' + f1(d.y) + ' ' + f1(b.x) + ',' + f1(b.y)} fill="none" stroke="#1E9E62" strokeWidth={3.5} />);
  };
  const tri = s.tri;
  if (si === 0) {
    const w = WORLD[0];
    const L = px({ x: -2, y: 0 }), Rr = px({ x: 5.2, y: 0 }), Bt = px({ x: 5.2, y: -4.6 });
    out.push(<rect key={K()} x={f1(L.x)} y={f1(L.y)} width={f1(Rr.x - L.x)} height={f1(Bt.y - L.y)} fill="#DCEBFA" fillOpacity=".8" />);
    line({ x: -2, y: 0 }, { x: 5.2, y: 0 }, '#4A6FC9', 3.5);
    line({ x: -2, y: -4 }, { x: 5.2, y: -4 }, '#9E8E6E', 3);
    txt(Rr.x - 8, L.y - 14, tt('b_water'), { px: 13, a: 'end', c: '#3A55A8' });
    txt(Rr.x - 8, px({ x: 0, y: -4 }).y + 16, tt('b_bottom'), { px: 13, a: 'end', c: '#7A6A4A' });
    line(w.R, w.F, '#1E9E62', 4, '7 6');
    line(w.R, w.T, '#1E9E62', 5);
    const F = px(w.F), T = px(w.T);
    out.push(<circle key={K()} cx={f1(F.x)} cy={f1(F.y - 6)} r={9} fill="#F08A9F" stroke="#fff" strokeWidth={2} />);
    out.push(<circle key={K()} cx={f1(T.x)} cy={f1(T.y + 0)} r={9} fill="#F08A9F" stroke="#fff" strokeWidth={2} />);
    /* given dimensions */
    line({ x: 0, y: 0.75 }, { x: 3, y: 0.75 }, '#1E2040', 2);
    txt(px({ x: 1.5, y: 0.75 }).x, px({ x: 1.5, y: 0.75 }).y - LB, tt('b_3units'), { px: LB });
    line({ x: -0.55, y: 0 }, { x: -0.55, y: 1 }, '#1E2040', 2);
    txt(px({ x: -0.55, y: 0.5 }).x - 8 * k, px({ x: -0.55, y: 0.5 }).y, tt('b_1unit'), { px: LB, a: 'end' });
    if (tri) {
      poly([w.R, w.W, w.T], '#FFEBDC', '#FF7212', 4, '.85');
      const W_ = px(w.W);
      rightMark(W_, uv(W_, px(w.R)), uv(W_, px(w.T)), Math.min(16, V.s * 0.5));
      txt(px(w.R).x - 14 * kL, (px(w.R).y + W_.y) / 2, 'x', { px: LP, a: 'end', c: '#C24716' });
      txt((W_.x + T.x) / 2, W_.y - y3, '3', { px: LB });
      txt((px(w.R).x + T.x) / 2 + 18 * k, (px(w.R).y + T.y) / 2 + 4, 'x + 1', { px: LB, a: 'start', c: '#B04A00' });
      if (s.hypOK) line(w.R, w.T, '#B04A00', 7);
    }
    ['R', 'W', 'T', 'F'].forEach((id) => ring(id, w[id]));
  } else if (si === 1) {
    const w = WORLD[1];
    // xo: the '12' beside the vertical diagonal, clear of its 7px tick; dx: slide a label along the horizontal diagonal until it is clear of its tick; yo: just clear of the line
    const xo = 8.5 + gp, dx = 0.55 * LB + 1.5 + gp, yo = 2 + gp + 0.36 * LB;
    const hz = tri ? tri.filter((id) => id === 'A' || id === 'C')[0] : null, vt = tri ? tri.filter((id) => id === 'B' || id === 'D')[0] : null; // the chosen triangle's horizontal / vertical end
    poly([w.A, w.B, w.C, w.D], '#FFEBDC', '#FF7212', 4, '.7');
    line(w.A, w.C, '#B04A00', 2.5, '7 6');
    line(w.B, w.D, '#B04A00', 2.5, '7 6');
    const pa = px(w.A), pc = px(w.C), pb = px(w.B), pd = px(w.D);
    const O = px(w.O), mO = Math.min(16, V.s * 3), up90 = hz === 'A' && vt === 'D'; // '90°' leaves the lower right for that triangle's '12': it goes beside the mark
    if (s.sub !== 'angle') {
      rightMark(O, { x: 1, y: 0 }, { x: 0, y: -1 }, mO);
      /* bisect ticks */
      [[w.A, -17.5], [w.C, 17.5]].forEach((t: any) => {
        const q = px({ x: t[1], y: 0 });
        out.push(<line key={K()} x1={f1(q.x)} y1={q.y - 7} x2={f1(q.x)} y2={q.y + 7} stroke="#1E7A4E" strokeWidth={3} />);
      });
      [[6], [-6]].forEach((t: any) => {
        const q = px({ x: 0, y: t[0] });
        out.push(<line key={K()} x1={q.x - 7} y1={f1(q.y)} x2={q.x + 7} y2={f1(q.y)} stroke="#1E7A4E" strokeWidth={3} />);
      });
    }
    if (tri) {
      const pts = tri.map((id) => w[id]);
      poly(pts, '#CFD0F6', '#6E71D8', 4, '.85');
      const O2 = px(w.O);
      txt((px(w[hz as string]).x + O2.x) / 2 + (hz === 'C' ? -dx : dx), O2.y + (vt === 'B' ? yo : -yo), '35', { px: LB, c: '#3A3DB0' });
      txt(O2.x + (hz === 'C' ? -xo : xo), (px(w[vt as string]).y + O2.y) / 2, '12', { px: LB, c: '#3A3DB0', a: hz === 'C' ? 'end' : 'start' });
      if (s.hypOK) line(w[hz as string], w[vt as string], '#B04A00', 7);
    }
    // '70' steps above its diagonal when the chosen triangle's own '35' would sit on it; '24' names the vertical diagonal under its bottom end, where no leg label can reach it.
    // These and '90°' are drawn after the triangle so its fill never dims them
    const up70 = hz === 'C' && vt === 'B';
    txt((pa.x + pc.x) / 2 + V.s * 17.5 - dx, pa.y + (up70 ? -yo : yo), '70', { px: LB, c: '#B04A00' });
    txt(pd.x, pd.y + 13 + gp + 0.36 * LB, '24', { px: LB, c: '#B04A00' });
    if (s.sub !== 'angle') txt(O.x + (up90 ? mO + 1.75 + gp : 18 * k), O.y + (up90 ? -yo : yo), '90°', { px: LB, c: '#1E7A4E', a: 'start' });
    ['A', 'B', 'C', 'D', 'O'].forEach((id) => ring(id, w[id]));
  } else {
    const w = WORLD[2];
    const mk = Math.min(14, V.s * 0.5); // the right-angle mark's size at D
    poly([w.A, w.B, w.C], '#FFEBDC', '#FF7212', 4, '.7');
    const pa = px(w.A), pb = px(w.B), pc = px(w.C);
    txt((pa.x + pb.x) / 2 - 22 * k, (pa.y + pb.y) / 2, '6', { px: LB });
    txt((pa.x + pc.x) / 2 + 22 * k, (pa.y + pc.y) / 2, '6', { px: LB });
    if (!s.alt) txt((pb.x + pc.x) / 2, pb.y + 22 * k, '6', { px: LB });
    const d = s.altDrag;
    if (d) line(w.A, d.p, '#4A4DC9', 3, '7 6');
    if (s.alt) {
      line(w.A, w.D, '#B04A00', 4, '8 6');
      const D = px(w.D);
      rightMark(D, { x: 1, y: 0 }, { x: 0, y: 1 }, Math.min(14, V.s * 0.5));
      if (tri) {
        const T3 = tri.map((id) => w[id]);
        poly(T3, '#CFD0F6', '#6E71D8', 4, '.85');
        rightMark(D, { x: 1, y: 0 }, { x: 0, y: 1 }, Math.min(14, V.s * 0.5));
        if (s.hypOK) {
          const bs = tri.filter((id) => id === 'B' || id === 'C')[0];
          line(w.A, w[bs], '#B04A00', 7);
        }
      }

      // after the triangle: its fill must not dim the labels
      txt(D.x, D.y + mk + 1.75 + gp + 0.36 * LB, '3 | 3', { px: LB, c: '#1E7A4E' });
      txt(D.x + 16 * kL, (D.y + pa.y) / 2, 'h', { px: LP, c: '#B04A00', a: 'start' });
      ['A', 'D', 'B', 'C'].forEach((id) => ring(id, w[id]));
    } else {
      out.push(
        <g key={K()} id="handle">
          <circle cx={f1(pa.x)} cy={f1(pa.y)} r={11} fill="#FF7212" stroke="#fff" strokeWidth={3} />
          <circle cx={f1(pa.x)} cy={f1(pa.y)} r={22} fill="transparent" />
        </g>,
      );
    }
  }
  txt(24, 16, cap, { px: 15, a: 'start' });
  return out;
}

function MiniIcon({ k }: { k: number }) {
  if (k === 0)
    return (
      <svg viewBox="0 0 120 80">
        <rect x="4" y="30" width="112" height="46" rx="6" fill="#DCEBFA" />
        <line x1="4" y1="30" x2="116" y2="30" stroke="#4A6FC9" strokeWidth="2.5" />
        <polygon points="34,70 34,30 78,30" fill="#FFEBDC" stroke="#FF7212" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  if (k === 1)
    return (
      <svg viewBox="0 0 120 80">
        <polygon points="60,6 112,40 60,74 8,40" fill="#FFEBDC" stroke="#FF7212" strokeWidth="3" strokeLinejoin="round" />
        <polygon points="60,40 60,6 112,40" fill="#CFD0F6" stroke="#6E71D8" strokeWidth="3" strokeLinejoin="round" />
      </svg>
    );
  return (
    <svg viewBox="0 0 120 80">
      <polygon points="60,6 112,74 8,74" fill="#FFEBDC" stroke="#FF7212" strokeWidth="3" strokeLinejoin="round" />
      <polygon points="60,6 60,74 8,74" fill="#CFD0F6" stroke="#6E71D8" strokeWidth="3" strokeLinejoin="round" />
    </svg>
  );
}

// ---------- three languages: every visible string. `en` is the HTML's text byte for byte; maths, ids and digits stay as they are ----------
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  // header, start page, footer
  ttl: { en: 'Hidden Triangle Finder', hi: 'छिपा त्रिभुज खोजो', gu: 'છુપાયેલો ત્રિકોણ શોધો' },
  startArt: { en: 'A lotus in a lake, a rhombus and an equilateral triangle, each hiding a right triangle', hi: 'झील में एक कमल, एक समचतुर्भुज और एक समबाहु त्रिभुज, हर एक में एक समकोण त्रिभुज छिपा है', gu: 'તળાવમાં એક કમળ, એક સમબાજુ ચતુષ્કોણ અને એક સમબાજુ ત્રિકોણ, દરેકમાં એક કાટકોણ ત્રિકોણ છુપાયેલો છે' },
  tag: { en: 'Look. Find. Solve.', hi: 'देखो। खोजो। हल करो।', gu: 'જુઓ. શોધો. ઉકેલો.' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  sndOn: { en: 'Sound on', hi: 'ध्वनि चालू', gu: 'અવાજ ચાલુ' },
  sndOff: { en: 'Sound off', hi: 'ध्वनि बंद', gu: 'અવાજ બંધ' },
  boardAria: { en: 'A scene with a hidden right triangle', hi: 'एक दृश्य जिसमें एक समकोण त्रिभुज छिपा है', gu: 'એક દૃશ્ય જેમાં એક કાટકોણ ત્રિકોણ છુપાયેલો છે' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  undo: { en: 'Undo', hi: 'वापस', gu: 'પાછું' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  check: { en: 'Check', hi: 'जाँचो', gu: 'તપાસો' },
  reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  finish: { en: 'Finish', hi: 'समाप्त करो', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished \u2713', hi: 'समाप्त \u2713', gu: 'પૂર્ણ \u2713' },
  // panel furniture
  stepsAria: { en: 'Steps', hi: 'चरण', gu: 'પગલાં' },
  methodAria: { en: 'Method', hi: 'विधि', gu: 'રીત' },
  working: { en: 'Working:', hi: 'गणना:', gu: 'ગણતરી:' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  kick: { en: 'Scene {g} of 3: {name}', hi: 'दृश्य {g} / 3: {name}', gu: 'દૃશ્ય {g} / 3: {name}' },
  done: { en: 'Done', hi: 'पूरा हुआ', gu: 'પૂર્ણ થયું' },
  fin_h: { en: 'Your three hidden triangles', hi: 'तुम्हारे तीन छिपे त्रिभुज', gu: 'તમારા ત્રણ છુપાયેલા ત્રિકોણ' },
  rule: { en: 'When a right triangle is hidden inside a problem, find it first. Then apply a² + b² = c².', hi: 'जब किसी सवाल में समकोण त्रिभुज छिपा हो, तो पहले उसे खोजो। फिर a² + b² = c² लगाओ।', gu: 'જ્યારે કોઈ કોયડામાં કાટકોણ ત્રિકોણ છુપાયેલો હોય, ત્યારે પહેલા તેને શોધો. પછી a² + b² = c² લગાડો.' },
  n_lotus: { en: 'Lotus', hi: 'कमल', gu: 'કમળ' },
  n_rhombus: { en: 'Rhombus', hi: 'समचतुर्भुज', gu: 'સમબાજુ ચતુષ્કોણ' },
  n_equi: { en: 'Equilateral', hi: 'समबाहु', gu: 'સમબાજુ ત્રિકોણ' },
  sub_angle: { en: 'Right angle', hi: 'समकोण', gu: 'કાટખૂણો' },
  sub_tri: { en: 'Triangle', hi: 'त्रिभुज', gu: 'ત્રિકોણ' },
  sub_hyp: { en: 'Hypotenuse', hi: 'कर्ण', gu: 'કર્ણ' },
  sub_rel: { en: 'Relation', hi: 'संबंध', gu: 'સંબંધ' },
  sub_solve: { en: 'Solve', hi: 'हल करो', gu: 'ઉકેલો' },
  sub_done: { en: 'Solved', hi: 'हल हो गया', gu: 'ઉકેલાઈ ગયું' },
  T_angle2: { en: 'How can you create a right triangle?', hi: 'तुम समकोण त्रिभुज कैसे बना सकते हो?', gu: 'તમે કાટકોણ ત્રિકોણ કેવી રીતે બનાવી શકો?' },
  T_angle: { en: 'Where is the right angle?', hi: 'समकोण कहाँ है?', gu: 'કાટખૂણો ક્યાં છે?' },
  T_tri: { en: 'Where is the hidden right triangle?', hi: 'छिपा हुआ समकोण त्रिभुज कहाँ है?', gu: 'છુપાયેલો કાટકોણ ત્રિકોણ ક્યાં છે?' },
  T_hyp: { en: 'Which side is the hypotenuse?', hi: 'कर्ण कौन-सी भुजा है?', gu: 'કર્ણ કઈ બાજુ છે?' },
  T_rel: { en: 'Write the Pythagorean relation', hi: 'पाइथागोरस संबंध लिखो', gu: 'પાયથાગોરસનો સંબંધ લખો' },
  p_angle2: { en: 'Draw a line inside the triangle that creates a right angle: drag from the top vertex down to the base.', hi: 'त्रिभुज के अंदर एक ऐसी रेखा खींचो जिससे समकोण बने: ऊपर के शीर्ष से नीचे आधार तक खींचो।', gu: 'ત્રિકોણની અંદર એવી રેખા દોરો જેનાથી કાટખૂણો બને: ઉપરના શિરોબિંદુથી નીચે આધાર સુધી ખેંચો.' },
  p_angle: { en: 'Tap the point where the right angle is.', hi: 'जिस बिंदु पर समकोण है उसे छुओ।', gu: 'જ્યાં કાટખૂણો છે તે બિંદુને ટેપ કરો.' },
  p_tri: { en: 'Tap the three points that make the hidden right triangle ({n} of 3 selected).', hi: 'छिपा हुआ समकोण त्रिभुज बनाने वाले तीन बिंदुओं को छुओ (3 में से {n} चुने)।', gu: 'છુપાયેલો કાટકોણ ત્રિકોણ બનાવતા ત્રણ બિંદુઓને ટેપ કરો (3 માંથી {n} પસંદ કર્યા).' },
  p_hyp: { en: 'Tap the hypotenuse of the triangle.', hi: 'त्रिभुज के कर्ण को छुओ।', gu: 'ત્રિકોણના કર્ણને ટેપ કરો.' },
  rel_p0: { en: 'Write the equation for the right triangle, with x as the depth. Use ^2 for a square.', hi: 'समकोण त्रिभुज के लिए समीकरण लिखो, x को गहराई मानकर। वर्ग के लिए ^2 का उपयोग करो।', gu: 'કાટકોણ ત્રિકોણ માટે સમીકરણ લખો, x ને ઊંડાઈ ગણીને. વર્ગ માટે ^2 વાપરો.' },
  rel_p1: { en: 'Write the equation for the right triangle, with s as the rhombus side. Use ^2 for a square.', hi: 'समकोण त्रिभुज के लिए समीकरण लिखो, s को समचतुर्भुज की भुजा मानकर। वर्ग के लिए ^2 का उपयोग करो।', gu: 'કાટકોણ ત્રિકોણ માટે સમીકરણ લખો, s ને સમબાજુ ચતુષ્કોણની બાજુ ગણીને. વર્ગ માટે ^2 વાપરો.' },
  rel_p2: { en: 'Write the equation for the right triangle, with h as the altitude. Use ^2 for a square.', hi: 'समकोण त्रिभुज के लिए समीकरण लिखो, h को शीर्षलंब मानकर। वर्ग के लिए ^2 का उपयोग करो।', gu: 'કાટકોણ ત્રિકોણ માટે સમીકરણ લખો, h ને ઊંચાઈ ગણીને. વર્ગ માટે ^2 વાપરો.' },
  ph_rel0: { en: 'e.g. x² + 3² = (x + 1)²', hi: 'जैसे x² + 3² = (x + 1)²', gu: 'જેમ કે x² + 3² = (x + 1)²' },
  ph_rel1: { en: 'e.g. 12² + 35² = s²', hi: 'जैसे 12² + 35² = s²', gu: 'જેમ કે 12² + 35² = s²' },
  ph_rel2: { en: 'e.g. h² + 3² = 6²', hi: 'जैसे h² + 3² = 6²', gu: 'જેમ કે h² + 3² = 6²' },
  ph_unit: { en: 'e.g. 4 units', hi: 'जैसे 4 इकाई', gu: 'જેમ કે 4 એકમ' },
  ph_ans: { en: 'answer', hi: 'उत्तर', gu: 'જવાબ' },
  ph_eq: { en: 'equation', hi: 'समीकरण', gu: 'સમીકરણ' },
  aria_eq: { en: 'Equation', hi: 'समीकरण', gu: 'સમીકરણ' },
  aria_ans: { en: 'Your answer', hi: 'तुम्हारा उत्तर', gu: 'તમારો જવાબ' },
  m_rel: { en: 'Write the relation', hi: 'संबंध लिखो', gu: 'સંબંધ લખો' },
  // scene captions and drawing labels
  cap0: { en: 'Lotus in a lake', hi: 'झील में कमल', gu: 'તળાવમાં કમળ' },
  cap1: { en: 'Rhombus with diagonals 24 and 70', hi: '24 और 70 विकर्णों वाला समचतुर्भुज', gu: '24 અને 70 વિકર્ણોવાળો સમબાજુ ચતુષ્કોણ' },
  cap2: { en: 'Equilateral triangle with side 6', hi: '6 भुजा वाला समबाहु त्रिभुज', gu: '6 બાજુવાળો સમબાજુ ત્રિકોણ' },
  b_water: { en: 'water surface', hi: 'पानी की सतह', gu: 'પાણીની સપાટી' },
  b_bottom: { en: 'lake bottom', hi: 'झील की तली', gu: 'તળાવનું તળિયું' },
  b_3units: { en: '3 units', hi: '3 इकाई', gu: '3 એકમ' },
  b_1unit: { en: '1 unit', hi: '1 इकाई', gu: '1 એકમ' },
  sum0: { en: 'Lotus → hidden right triangle', hi: 'कमल → छिपा हुआ समकोण त्रिभुज', gu: 'કમળ → છુપાયેલો કાટકોણ ત્રિકોણ' },
  sum1: { en: 'Rhombus → diagonals create right triangles', hi: 'समचतुर्भुज → विकर्ण समकोण त्रिभुज बनाते हैं', gu: 'સમબાજુ ચતુષ્કોણ → વિકર્ણો કાટકોણ ત્રિકોણ બનાવે છે' },
  sum2: { en: 'Equilateral triangle → altitude creates right triangles', hi: 'समबाहु त्रिभुज → शीर्षलंब समकोण त्रिभुज बनाता है', gu: 'સમબાજુ ત્રિકોણ → લંબ કાટકોણ ત્રિકોણ બનાવે છે' },
  // celebration card
  c_title: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  c_sub: { en: 'You found every hidden triangle', hi: 'तुमने हर छिपा त्रिभुज खोज लिया', gu: 'તમે દરેક છુપાયેલો ત્રિકોણ શોધી કાઢ્યો' },
  c_msg: { en: 'You found the right angle, the triangle and the hypotenuse before any calculation.', hi: 'तुमने किसी भी गणना से पहले समकोण, त्रिभुज और कर्ण खोज लिया।', gu: 'તમે કોઈ પણ ગણતરી પહેલાં કાટખૂણો, ત્રિકોણ અને કર્ણ શોધી કાઢ્યા.' },
  c_r0: { en: 'Lotus: the depth is 4 units', hi: 'कमल: गहराई 4 इकाई है', gu: 'કમળ: ઊંડાઈ 4 એકમ છે' },
  c_r1: { en: 'Rhombus: diagonals 24 and 70 give side 37', hi: 'समचतुर्भुज: विकर्ण 24 और 70 से भुजा 37 मिलती है', gu: 'સમબાજુ ચતુષ્કોણ: વિકર્ણો 24 અને 70 પરથી બાજુ 37 મળે છે' },
  c_r2: { en: 'Equilateral triangle, side 6: height 3√3', hi: 'समबाहु त्रिभुज, भुजा 6: ऊँचाई 3√3', gu: 'સમબાજુ ત્રિકોણ, બાજુ 6: ઊંચાઈ 3√3' },
  // hint ladders (two hints per step)
  h_perp: { en: 'Look for perpendicular lines.', hi: 'लंब रेखाएँ ढूँढो।', gu: 'લંબ રેખાઓ શોધો.' },
  h_hyp0: { en: 'The hypotenuse is opposite the right angle.', hi: 'कर्ण समकोण के सामने की भुजा होती है।', gu: 'કર્ણ કાટખૂણાની સામેની બાજુ હોય છે.' },
  h_r_diag: { en: 'The diagonals meet at right angles and bisect each other.', hi: 'विकर्ण समकोण पर मिलते हैं और एक-दूसरे को समद्विभाजित करते हैं।', gu: 'વિકર્ણો કાટખૂણે મળે છે અને એકબીજાને દુભાગે છે.' },
  h_l_angle1: { en: 'The stem stands straight up from the water: the stem and the water surface are perpendicular.', hi: 'डंठल पानी से सीधा ऊपर खड़ा है: डंठल और पानी की सतह एक-दूसरे पर लंब हैं।', gu: 'નાળ પાણીમાંથી સીધી ઉપર ઊભી છે: નાળ અને પાણીની સપાટી એકબીજાને લંબ છે.' },
  h_l_tri0: { en: 'The stem before and after bending has the same length.', hi: 'झुकने से पहले और बाद में डंठल की लंबाई समान रहती है।', gu: 'વળતા પહેલાં અને પછી નાળની લંબાઈ સરખી રહે છે.' },
  h_l_tri1: { en: 'The bent stem, the depth and the distance along the water make a triangle.', hi: 'झुका हुआ डंठल, गहराई और पानी के साथ की दूरी मिलकर एक त्रिभुज बनाते हैं।', gu: 'વળેલી નાળ, ઊંડાઈ અને પાણી સાથેનું અંતર મળીને એક ત્રિકોણ બનાવે છે.' },
  h_l_hyp1: { en: 'It is the bent stem: the longest side.', hi: 'यह झुका हुआ डंठल है: सबसे लंबी भुजा।', gu: 'તે વળેલી નાળ છે: સૌથી લાંબી બાજુ.' },
  h_l_rel0: { en: 'Add the squares of the two legs and set it equal to the square of the hypotenuse.', hi: 'दोनों भुजाओं के वर्गों को जोड़ो और उसे कर्ण के वर्ग के बराबर रखो।', gu: 'બંને બાજુઓના વર્ગનો સરવાળો કરો અને તેને કર્ણના વર્ગ બરાબર મૂકો.' },
  h_l_rel1: { en: 'The depth is x, so the bent stem is x + 1.', hi: 'गहराई x है, इसलिए झुका हुआ डंठल x + 1 है।', gu: 'ઊંડાઈ x છે, તેથી વળેલી નાળ x + 1 છે.' },
  h_l_solve0: { en: 'Expand (x + 1)² carefully.', hi: '(x + 1)² का ध्यान से विस्तार करो।', gu: '(x + 1)² નું ધ્યાનથી વિસ્તરણ કરો.' },
  h_l_solve1: { en: 'Cancel x² from both sides, then solve.', hi: 'दोनों पक्षों से x² काटो, फिर हल करो।', gu: 'બંને બાજુથી x² કાઢી નાખો, પછી ઉકેલો.' },
  h_r_tri1: { en: 'Pick the centre and one end of each diagonal.', hi: 'केंद्र और हर विकर्ण का एक-एक सिरा चुनो।', gu: 'કેન્દ્ર અને દરેક વિકર્ણનો એક-એક છેડો પસંદ કરો.' },
  h_r_hyp1: { en: 'It is a side of the rhombus.', hi: 'यह समचतुर्भुज की एक भुजा है।', gu: 'તે સમબાજુ ચતુષ્કોણની એક બાજુ છે.' },
  h_r_rel0: { en: 'Half of each diagonal is a leg: 24 ÷ 2 and 70 ÷ 2.', hi: 'हर विकर्ण का आधा एक भुजा है: 24 ÷ 2 और 70 ÷ 2।', gu: 'દરેક વિકર્ણનો અડધો ભાગ એક બાજુ છે: 24 ÷ 2 અને 70 ÷ 2.' },
  h_r_rel1: { en: 'Write leg² + leg² = side².', hi: 'भुजा² + भुजा² = कर्ण² लिखो।', gu: 'બાજુ² + બાજુ² = કર્ણ² લખો.' },
  h_r_solve0: { en: 'Square each leg and add.', hi: 'हर भुजा का वर्ग करके जोड़ो।', gu: 'દરેક બાજુનો વર્ગ કરીને ઉમેરો.' },
  h_r_solve1: { en: 'Take the square root of the total.', hi: 'कुल का वर्गमूल लो।', gu: 'કુલનું વર્ગમૂળ લો.' },
  h_e_angle0: { en: 'Drop an altitude from the top vertex.', hi: 'ऊपर के शीर्ष से शीर्षलंब गिराओ।', gu: 'ઉપરના શિરોબિંદુથી લંબ દોરો.' },
  h_e_angle1: { en: 'An altitude meets the base at a right angle.', hi: 'शीर्षलंब आधार से समकोण पर मिलता है।', gu: 'લંબ આધારને કાટખૂણે મળે છે.' },
  h_e_tri0: { en: 'Each half of the triangle is a right triangle.', hi: 'त्रिभुज का हर आधा भाग एक समकोण त्रिभुज है।', gu: 'ત્રિકોણનો દરેક અડધો ભાગ એક કાટકોણ ત્રિકોણ છે.' },
  h_e_tri1: { en: 'Pick the top vertex, the foot of the altitude and one base vertex.', hi: 'ऊपर का शीर्ष, शीर्षलंब का पाद और आधार का एक शीर्ष चुनो।', gu: 'ઉપરનું શિરોબિંદુ, લંબનો પાદબિંદુ અને આધારનું એક શિરોબિંદુ પસંદ કરો.' },
  h_e_hyp1: { en: 'It is one of the original sides.', hi: 'यह मूल भुजाओं में से एक है।', gu: 'તે મૂળ બાજુઓમાંથી એક છે.' },
  h_e_rel0: { en: 'The base is split into 3 and 3, so one leg is 3 and the hypotenuse is 6.', hi: 'आधार 3 और 3 में बँट जाता है, इसलिए एक भुजा 3 है और कर्ण 6 है।', gu: 'આધાર 3 અને 3 માં વહેંચાય છે, તેથી એક બાજુ 3 છે અને કર્ણ 6 છે.' },
  h_e_rel1: { en: 'Write h² + 3² = 6².', hi: 'h² + 3² = 6² लिखो।', gu: 'h² + 3² = 6² લખો.' },
  h_e_solve0: { en: 'Subtract: h² = 36 − 9.', hi: 'घटाओ: h² = 36 − 9।', gu: 'બાદબાકી કરો: h² = 36 − 9.' },
  h_e_solve1: { en: 'Then take the square root of h².', hi: 'फिर h² का वर्गमूल लो।', gu: 'પછી h² નું વર્ગમૂળ લો.' },
  // how each relation is built
  how0: { en: 'The legs are 3 and x. The hypotenuse is the bent stem, x + 1, so write it in brackets before squaring.', hi: 'भुजाएँ 3 और x हैं। कर्ण झुका हुआ डंठल x + 1 है, इसलिए वर्ग करने से पहले उसे कोष्ठक में लिखो।', gu: 'બાજુઓ 3 અને x છે. કર્ણ વળેલી નાળ x + 1 છે, તેથી વર્ગ કરતાં પહેલાં તેને કૌંસમાં લખો.' },
  how1: { en: 'The diagonals bisect each other at a right angle, so the legs are half of each diagonal: 12 and 35. The hypotenuse is the side s.', hi: 'विकर्ण एक-दूसरे को समकोण पर समद्विभाजित करते हैं, इसलिए भुजाएँ हर विकर्ण का आधा हैं: 12 और 35। कर्ण भुजा s है।', gu: 'વિકર્ણો એકબીજાને કાટખૂણે દુભાગે છે, તેથી બાજુઓ દરેક વિકર્ણનો અડધો ભાગ છે: 12 અને 35. કર્ણ બાજુ s છે.' },
  how2: { en: 'The altitude splits the base into 3 and 3. The legs are h and 3. The hypotenuse is a side of the triangle, 6.', hi: 'शीर्षलंब आधार को 3 और 3 में बाँटता है। भुजाएँ h और 3 हैं। कर्ण त्रिभुज की एक भुजा, 6, है।', gu: 'લંબ આધારને 3 અને 3 માં વહેંચે છે. બાજુઓ h અને 3 છે. કર્ણ ત્રિકોણની એક બાજુ, 6, છે.' },
  // the solve questions
  q_l0: { en: 'Expand the equation', hi: 'समीकरण का विस्तार करो', gu: 'સમીકરણનું વિસ્તરણ કરો' },
  q_l1: { en: 'Cancel x² from both sides', hi: 'दोनों पक्षों से x² काटो', gu: 'બંને બાજુથી x² કાઢી નાખો' },
  q_l2: { en: 'Solve for x', hi: 'x के लिए हल करो', gu: 'x માટે ઉકેલો' },
  q_r0: { en: 'Square each leg and add', hi: 'हर भुजा का वर्ग करके जोड़ो', gu: 'દરેક બાજુનો વર્ગ કરીને ઉમેરો' },
  q_sqrt: { en: 'Take the square root', hi: 'वर्गमूल लो', gu: 'વર્ગમૂળ લો' },
  q_e0: { en: 'Subtract to get h²', hi: 'h² पाने के लिए घटाओ', gu: 'h² મેળવવા માટે બાદ કરો' },
  q_l0_hint: { en: 'Use (a + b)² = a² + 2ab + b² with a = x and b = 1.', hi: '(a + b)² = a² + 2ab + b² का उपयोग करो, जहाँ a = x और b = 1।', gu: '(a + b)² = a² + 2ab + b² વાપરો, જ્યાં a = x અને b = 1.' },
  q_l0_p: { en: 'Expand the bracket and write the equation with no brackets.', hi: 'कोष्ठक का विस्तार करो और समीकरण बिना कोष्ठक के लिखो।', gu: 'કૌંસનું વિસ્તરણ કરો અને સમીકરણ કૌંસ વગર લખો.' },
  q_l0_work: { en: '(x + 1)² = x² + 2x + 1, so x² + 3² = x² + 1 + 2x.', hi: '(x + 1)² = x² + 2x + 1, इसलिए x² + 3² = x² + 1 + 2x।', gu: '(x + 1)² = x² + 2x + 1, તેથી x² + 3² = x² + 1 + 2x.' },
  q_l1_hint: { en: 'x² is on both sides, so subtract x² from both sides.', hi: 'x² दोनों पक्षों में है, इसलिए दोनों पक्षों से x² घटाओ।', gu: 'x² બંને બાજુ છે, તેથી બંને બાજુથી x² બાદ કરો.' },
  q_l1_p: { en: 'Cancel x² from both sides and simplify.', hi: 'दोनों पक्षों से x² काटो और सरल करो।', gu: 'બંને બાજુથી x² કાઢી નાખો અને સાદું કરો.' },
  q_l1_work: { en: '3² = 1 + 2x, so 9 = 1 + 2x.', hi: '3² = 1 + 2x, इसलिए 9 = 1 + 2x।', gu: '3² = 1 + 2x, તેથી 9 = 1 + 2x.' },
  q_l2_hint: { en: 'Get the x term alone: 2x = 9 − 1. Then divide both sides by 2.', hi: 'x वाला पद अकेला करो: 2x = 9 − 1। फिर दोनों पक्षों को 2 से भाग दो।', gu: 'x વાળું પદ એકલું કરો: 2x = 9 − 1. પછી બંને બાજુને 2 વડે ભાગો.' },
  q_l2_p: { en: 'Solve for x. Enter the depth with its unit.', hi: 'x के लिए हल करो। गहराई को उसकी इकाई के साथ लिखो (इकाई या units)।', gu: 'x માટે ઉકેલો. ઊંડાઈ તેના એકમ સાથે લખો (એકમ અથવા units).' },
  q_l2_work: { en: '2x = 9 − 1, so x = 8/2 = 4. The depth is 4 units.', hi: '2x = 9 − 1, इसलिए x = 8/2 = 4। गहराई 4 इकाई है।', gu: '2x = 9 − 1, તેથી x = 8/2 = 4. ઊંડાઈ 4 એકમ છે.' },
  q_r0_res: { en: '12² + 35² = 144 + 1225 = 1369, so s² = 1369', hi: '12² + 35² = 144 + 1225 = 1369, इसलिए s² = 1369', gu: '12² + 35² = 144 + 1225 = 1369, તેથી s² = 1369' },
  q_r0_hint: { en: 'Square 12 and 35, then add the two squares.', hi: '12 और 35 का वर्ग करो, फिर दोनों वर्गों को जोड़ो।', gu: '12 અને 35 નો વર્ગ કરો, પછી બંને વર્ગ ઉમેરો.' },
  q_r0_p: { en: 'Work out the side squared, s², from your relation.', hi: 'अपने संबंध से भुजा का वर्ग s² निकालो।', gu: 'તમારા સંબંધ પરથી બાજુનો વર્ગ s² શોધો.' },
  q_r0_work: { en: '12² + 35² = 144 + 1225 = 1369.', hi: '12² + 35² = 144 + 1225 = 1369।', gu: '12² + 35² = 144 + 1225 = 1369.' },
  q_r1_res: { en: 's = √1369 = 37', hi: 's = √1369 = 37', gu: 's = √1369 = 37' },
  q_r1_hint: { en: 's² = 1369, so s is the square root of 1369.', hi: 's² = 1369, इसलिए s, 1369 का वर्गमूल है।', gu: 's² = 1369, તેથી s એ 1369 નું વર્ગમૂળ છે.' },
  q_r1_p: { en: 'What is the side s of the rhombus?', hi: 'समचतुर्भुज की भुजा s कितनी है?', gu: 'સમબાજુ ચતુષ્કોણની બાજુ s કેટલી છે?' },
  q_r1_work: { en: 's² = 1369, so s = 37.', hi: 's² = 1369, इसलिए s = 37।', gu: 's² = 1369, તેથી s = 37.' },
  q_e0_hint: { en: 'Subtract 3² from 6²: 36 − 9.', hi: '6² में से 3² घटाओ: 36 − 9।', gu: '6² માંથી 3² બાદ કરો: 36 − 9.' },
  q_e0_p: { en: 'Work out h² from your relation.', hi: 'अपने संबंध से h² निकालो।', gu: 'તમારા સંબંધ પરથી h² શોધો.' },
  q_e0_work: { en: 'h² = 36 − 9, so h² = 27.', hi: 'h² = 36 − 9, इसलिए h² = 27।', gu: 'h² = 36 − 9, તેથી h² = 27.' },
  q_e1_hint: { en: 'h is the square root of 27. Write √27 or 3√3.', hi: 'h, 27 का वर्गमूल है। √27 या 3√3 लिखो।', gu: 'h એ 27 નું વર્ગમૂળ છે. √27 અથવા 3√3 લખો.' },
  q_e1_p: { en: 'What is h? Enter it exactly (a square root) or as a decimal.', hi: 'h कितना है? इसे ठीक-ठीक (वर्गमूल के रूप में) या दशमलव में लिखो।', gu: 'h કેટલો છે? તેને ચોક્કસ (વર્ગમૂળ તરીકે) અથવા દશાંશમાં લખો.' },
  q_e1_work: { en: 'h = √27 = 3√3.', hi: 'h = √27 = 3√3।', gu: 'h = √27 = 3√3.' },
  // feedback: tapping and drawing
  f_tapangle: { en: 'Tap the point where you think the right angle is.', hi: 'जहाँ तुम्हें लगता है कि समकोण है, वह बिंदु छुओ।', gu: 'જ્યાં તમને લાગે છે કે કાટખૂણો છે તે બિંદુને ટેપ કરો.' },
  f_angle_ok0: { en: 'Yes: the stem meets the water surface at a right angle.', hi: 'हाँ: डंठल पानी की सतह से समकोण पर मिलता है।', gu: 'હા: નાળ પાણીની સપાટીને કાટખૂણે મળે છે.' },
  f_angle_ok1: { en: 'Yes: the diagonals cross at right angles. They also bisect each other, so each half of a diagonal is 12 and 35.', hi: 'हाँ: विकर्ण समकोण पर काटते हैं। वे एक-दूसरे को समद्विभाजित भी करते हैं, इसलिए हर विकर्ण का आधा 12 और 35 है।', gu: 'હા: વિકર્ણો કાટખૂણે છેદે છે. તેઓ એકબીજાને દુભાગે પણ છે, તેથી દરેક વિકર્ણનો અડધો ભાગ 12 અને 35 છે.' },
  f_angle_bad: { en: 'That point is not a right angle. Look for perpendicular lines.', hi: 'वह बिंदु समकोण नहीं है। लंब रेखाएँ ढूँढो।', gu: 'તે બિંદુ કાટખૂણો નથી. લંબ રેખાઓ શોધો.' },
  f_taptri: { en: 'Tap the three points that make the hidden right triangle.', hi: 'छिपा हुआ समकोण त्रिभुज बनाने वाले तीन बिंदु छुओ।', gu: 'છુપાયેલો કાટકોણ ત્રિકોણ બનાવતા ત્રણ બિંદુઓને ટેપ કરો.' },
  f_tapside: { en: 'Tap one of the three sides of the triangle.', hi: 'त्रिभुज की तीन भुजाओं में से एक को छुओ।', gu: 'ત્રિકોણની ત્રણ બાજુઓમાંથી એકને ટેપ કરો.' },
  f_hyp_ok: { en: 'Yes, that side is opposite the right angle: it is the hypotenuse.', hi: 'हाँ, वह भुजा समकोण के सामने है: वही कर्ण है।', gu: 'હા, તે બાજુ કાટખૂણાની સામે છે: તે જ કર્ણ છે.' },
  f_tri_ok0: { en: 'That is the hidden right triangle: the depth x, the distance 3 and the bent stem x + 1.', hi: 'यही छिपा हुआ समकोण त्रिभुज है: गहराई x, दूरी 3 और झुका हुआ डंठल x + 1।', gu: 'આ જ છુપાયેલો કાટકોણ ત્રિકોણ છે: ઊંડાઈ x, અંતર 3 અને વળેલી નાળ x + 1.' },
  f_tri_ok1: { en: 'That is a right triangle with legs 12 and 35.', hi: 'यह 12 और 35 भुजाओं वाला समकोण त्रिभुज है।', gu: 'આ 12 અને 35 બાજુઓવાળો કાટકોણ ત્રિકોણ છે.' },
  f_tri_ok2: { en: 'That is a right triangle with legs 3 and h.', hi: 'यह 3 और h भुजाओं वाला समकोण त्रिभुज है।', gu: 'આ 3 અને h બાજુઓવાળો કાટકોણ ત્રિકોણ છે.' },
  f_tri_bad0: { en: 'Those three points do not make the right triangle. Use the stem and the water: the bent stem before and after has the same length.', hi: 'ये तीन बिंदु समकोण त्रिभुज नहीं बनाते। डंठल और पानी का उपयोग करो: झुकने से पहले और बाद में डंठल की लंबाई समान रहती है।', gu: 'આ ત્રણ બિંદુઓ કાટકોણ ત્રિકોણ બનાવતા નથી. નાળ અને પાણીનો ઉપયોગ કરો: વળતા પહેલાં અને પછી નાળની લંબાઈ સરખી રહે છે.' },
  f_tri_bad1: { en: 'Not that one. Use the centre and one end of each diagonal.', hi: 'यह नहीं। केंद्र और हर विकर्ण का एक सिरा लो।', gu: 'આ નહીં. કેન્દ્ર અને દરેક વિકર્ણનો એક છેડો લો.' },
  f_tri_bad2: { en: 'Not that one. Use the top vertex, the foot of the altitude and one base vertex.', hi: 'यह नहीं। ऊपर का शीर्ष, शीर्षलंब का पाद और आधार का एक शीर्ष लो।', gu: 'આ નહીં. ઉપરનું શિરોબિંદુ, લંબનો પાદબિંદુ અને આધારનું એક શિરોબિંદુ લો.' },
  f_alt_down: { en: 'Drag all the way down to the base.', hi: 'पूरा नीचे आधार तक खींचो।', gu: 'આખેઆખું નીચે આધાર સુધી ખેંચો.' },
  f_alt_ok: { en: 'The altitude meets the base at a right angle. It splits the base into 3 and 3, because the two right triangles are congruent.', hi: 'शीर्षलंब आधार से समकोण पर मिलता है। यह आधार को 3 और 3 में बाँटता है, क्योंकि दोनों समकोण त्रिभुज सर्वांगसम हैं।', gu: 'લંબ આધારને કાટખૂણે મળે છે. તે આધારને 3 અને 3 માં વહેંચે છે, કારણ કે બંને કાટકોણ ત્રિકોણ એકરૂપ છે.' },
  f_alt_bad: { en: 'That line is not the altitude: it does not meet the base at a right angle. Drop it from the top vertex straight down.', hi: 'वह रेखा शीर्षलंब नहीं है: वह आधार से समकोण पर नहीं मिलती। उसे ऊपर के शीर्ष से सीधे नीचे गिराओ।', gu: 'તે રેખા લંબ નથી: તે આધારને કાટખૂણે મળતી નથી. તેને ઉપરના શિરોબિંદુથી સીધી નીચે દોરો.' },
  f_press_apex: { en: 'Press on the top vertex and drag down to the base.', hi: 'ऊपर के शीर्ष पर दबाओ और नीचे आधार तक खींचो।', gu: 'ઉપરના શિરોબિંદુ પર દબાવો અને નીચે આધાર સુધી ખેંચો.' },
  // feedback: typed answers
  f_rel_simpl: { en: 'That is true, but it is already simplified. First write the relation, leg² + leg² = hypotenuse².', hi: 'यह सही है, लेकिन यह पहले से सरल रूप में है। पहले संबंध लिखो: भुजा² + भुजा² = कर्ण²।', gu: 'આ સાચું છે, પણ તે પહેલેથી સાદા રૂપમાં છે. પહેલા સંબંધ લખો: બાજુ² + બાજુ² = કર્ણ².' },
  f_rel_sq: { en: 'Not quite. All three sides have to be squared: leg² + leg² = hypotenuse².', hi: 'ठीक नहीं। तीनों भुजाओं का वर्ग करना है: भुजा² + भुजा² = कर्ण²।', gu: 'બરાબર નથી. ત્રણે બાજુઓનો વર્ગ કરવાનો છે: બાજુ² + બાજુ² = કર્ણ².' },
  f_rel_nq: { en: 'Not quite. Write leg² + leg² = hypotenuse².', hi: 'ठीक नहीं। भुजा² + भुजा² = कर्ण² लिखो।', gu: 'બરાબર નથી. બાજુ² + બાજુ² = કર્ણ² લખો.' },
  f_relread: { en: 'I could not read that. Write it like x² + 3² = (x + 1)². Use ^2 for a square.', hi: 'मैं इसे पढ़ नहीं सका। इसे इस तरह लिखो: x² + 3² = (x + 1)²। वर्ग के लिए ^2 का उपयोग करो।', gu: 'હું તે વાંચી શક્યો નહીં. તેને આ રીતે લખો: x² + 3² = (x + 1)². વર્ગ માટે ^2 વાપરો.' },
  f_relok: { en: 'That is the Pythagorean relation. Follow the method below.', hi: 'यही पाइथागोरस संबंध है। नीचे दी गई विधि अपनाओ।', gu: 'આ જ પાયથાગોરસનો સંબંધ છે. નીચે આપેલી રીતને અનુસરો.' },
  f_relhere: { en: 'Not quite. Here is the relation; then continue.', hi: 'ठीक नहीं। यह रहा संबंध; फिर आगे बढ़ो।', gu: 'બરાબર નથી. આ રહ્યો સંબંધ; પછી આગળ વધો.' },
  f_eq_cancel: { en: 'Write it as an equation, like 9 = 1 + 2x.', hi: 'इसे समीकरण के रूप में लिखो, जैसे 9 = 1 + 2x।', gu: 'તેને સમીકરણ તરીકે લખો, જેમ કે 9 = 1 + 2x.' },
  f_eq_expand: { en: 'Write it as an equation, like x² + 3² = x² + 1 + 2x.', hi: 'इसे समीकरण के रूप में लिखो, जैसे x² + 3² = x² + 1 + 2x।', gu: 'તેને સમીકરણ તરીકે લખો, જેમ કે x² + 3² = x² + 1 + 2x.' },
  f_expand_not: { en: 'That is correct but not expanded: remove the brackets and keep the x² terms.', hi: 'यह सही है लेकिन विस्तार नहीं हुआ: कोष्ठक हटाओ और x² वाले पद रखो।', gu: 'આ સાચું છે પણ વિસ્તરણ થયું નથી: કૌંસ કાઢી નાખો અને x² વાળા પદો રાખો.' },
  f_cancel_not: { en: 'That is correct but x² is still there. Cancel it from both sides.', hi: 'यह सही है लेकिन x² अभी भी मौजूद है। उसे दोनों पक्षों से काटो।', gu: 'આ સાચું છે પણ x² હજી છે. તેને બંને બાજુથી કાઢી નાખો.' },
  f_notq: { en: 'Not quite. This step: {s}. Try again, or press Hint.', hi: 'ठीक नहीं। यह चरण: {s}। फिर कोशिश करो, या संकेत दबाओ।', gu: 'બરાબર નથી. આ પગલું: {s}. ફરી પ્રયત્ન કરો, અથવા સંકેત દબાવો.' },
  f_mismatch: { en: 'The lines you wrote do not give the same value. Check each line.', hi: 'तुमने जो पंक्तियाँ लिखीं वे एक ही मान नहीं देतीं। हर पंक्ति जाँचो।', gu: 'તમે લખેલી લીટીઓ એક જ કિંમત આપતી નથી. દરેક લીટી તપાસો.' },
  f_bad: { en: 'I could not read that. Write a number, a root like √27, or a line like h² = 27.', hi: 'मैं इसे पढ़ नहीं सका। एक संख्या, √27 जैसा मूल, या h² = 27 जैसी पंक्ति लिखो।', gu: 'હું તે વાંચી શક્યો નહીં. એક સંખ્યા, √27 જેવું મૂળ, અથવા h² = 27 જેવી લીટી લખો.' },
  f_num: { en: 'Type a number.', hi: 'एक संख्या लिखो।', gu: 'એક સંખ્યા લખો.' },
  f_unit: { en: 'Give the depth with its unit: write units after the number.', hi: 'गहराई को उसकी इकाई के साथ लिखो: संख्या के बाद इकाई (या units) लिखो।', gu: 'ઊંડાઈ તેના એકમ સાથે લખો: સંખ્યા પછી એકમ (અથવા units) લખો.' },
  f_correct: { en: 'Correct!', hi: 'सही!', gu: 'સાચું!' },
  f_done0: { en: 'Depth = 4 units.', hi: 'गहराई = 4 इकाई।', gu: 'ઊંડાઈ = 4 એકમ.' },
  f_done1: { en: 'The side of the rhombus is 37.', hi: 'समचतुर्भुज की भुजा 37 है।', gu: 'સમબાજુ ચતુષ્કોણની બાજુ 37 છે.' },
  f_done2: { en: 'h = √27 = 3√3.', hi: 'h = √27 = 3√3।', gu: 'h = √27 = 3√3.' },
  f_workhere: { en: 'Not quite. Here is the working; then try again.', hi: 'ठीक नहीं। यह रही गणना; फिर कोशिश करो।', gu: 'બરાબર નથી. આ રહી ગણતરી; પછી ફરી પ્રયત્ન કરો.' },
  f_info_alt: { en: 'Draw the altitude from the top vertex.', hi: 'ऊपर के शीर्ष से शीर्षलंब खींचो।', gu: 'ઉપરના શિરોબિંદુથી લંબ દોરો.' },
  f_info_angle: { en: 'Tap the right angle.', hi: 'समकोण को छुओ।', gu: 'કાટખૂણાને ટેપ કરો.' },
  f_info_tri: { en: 'Tap three points to pick the triangle.', hi: 'त्रिभुज चुनने के लिए तीन बिंदु छुओ।', gu: 'ત્રિકોણ પસંદ કરવા ત્રણ બિંદુઓને ટેપ કરો.' },
  f_info_hyp: { en: 'Tap the hypotenuse.', hi: 'कर्ण को छुओ।', gu: 'કર્ણને ટેપ કરો.' },
  f_info_solved: { en: 'Solved. Press Next.', hi: 'हल हो गया। आगे दबाओ।', gu: 'ઉકેલાઈ ગયું. આગળ દબાવો.' },
};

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

  // ---- the model: ONE mutable object `S` (the HTML's `st`) + `bump()` (its render()) ----
  const S = useRef<St>(fresh());
  const screenRef = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const celebRef = useRef(false); // the celebration card is open (the HTML's `#celeb` not hidden)
  const panelVer = useRef(0); // bumped every time the HTML would rebuild the panel (a fresh input element, as in the HTML)
  const focusRef = useRef<null | { on: boolean; s: number; e: number }>(null);
  const focTimer = useRef<any>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  useEffect(() => {
    Snd.set(sound && !props.muted);
  }, [sound, props.muted]);
  useEffect(
    () => () => {
      clearTimeout(focTimer.current);
    },
    [],
  );

  // ---- the board: sized from a ResizeObserver on the board element (the HTML's layout()) ----
  const boardRef = useRef<SVGSVGElement | null>(null);
  const [bd, setBd] = useState({ w: 1000, h: 520 });
  useEffect(() => {
    const el = boardRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(() => {
      const w = el.clientWidth, h = el.clientHeight;
      if (!w || !h) return;
      setBd((b) => (b.w === w && b.h === h ? b : { w, h }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const bw = Math.max(200, bd.w), bh = Math.max(150, bd.h);
  const LB = labelPx(F.roomy, F.pf); // the measurement labels in the figure: as big as the panel text (16px on a phone)
  const dimRef = useRef({ w: bw, h: bh, lb: LB });
  dimRef.current = { w: bw, h: bh, lb: LB };
  // the HTML's G.pts: screen position of each tappable point; {} on the final screen, stale (like the HTML) on the start page
  const lastPts = useRef<Record<string, Pt>>({});
  const curPts = () => {
    if (screenRef.current === 'app') lastPts.current = S.current.si >= 3 ? {} : ptsOf(S.current.si, dimRef.current.w, dimRef.current.h, dimRef.current.lb);
    return lastPts.current;
  };

  const canNext = () => S.current.si < 3 && S.current.sub === 'done';
  const snapshot = () => {
    const s = S.current;
    return {
      toolId: TOOL_ID,
      screen: screenRef.current,
      scene: s.si < 3 ? SC[s.si].name : 'final',
      step: s.si < 3 ? s.sub : 'final',
      selected: s.sel.slice(),
      triangle: s.tri ? s.tri.slice() : null,
      altitudeDrawn: !!s.alt,
      canNext: screenRef.current === 'app' ? canNext() : false,
      finished: finishedRef.current,
      hintsUsed: s.hCount,
      lang: langRef.current,
    };
  };
  const emitState = () => emit({ type: 'state', state: snapshot() });
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });

  // the HTML rebuilds the panel (a NEW input) on every renderPanel() and restores focus + caret; do the same
  const capFocus = () => {
    if (focusRef.current) return;
    const d = rootRef.current ? rootRef.current.ownerDocument : document;
    const a: any = d.activeElement;
    const on = !!(a && a.id === 'valIn');
    focusRef.current = { on, s: on ? a.selectionStart : 0, e: on ? a.selectionEnd : 0 };
  };
  useEffect(() => {
    const f = focusRef.current;
    focusRef.current = null;
    if (!f || !f.on) return;
    const d = rootRef.current ? rootRef.current.ownerDocument : document;
    const el = d.getElementById('valIn') as HTMLInputElement | null;
    if (el) {
      el.focus();
      try { el.setSelectionRange(f.s, f.e); } catch {}
    }
  });
  const rp = () => { // renderPanel()
    capFocus();
    panelVer.current++;
    bump();
  };
  const render = () => { // render(): panel + board + state
    rp();
    emitState();
  };
  const say = (kind: string, key: string, how?: string, ttl?: string) => {
    S.current.fb = { kind, key, ...(how ? { how } : {}), ...(ttl ? { ttl } : {}) };
    rp();
  };

  // ---------- history ----------
  const pushH = () => {
    const s = S.current;
    s.hist.push(JSON.stringify({ sub: s.sub, sel: s.sel, tri: s.tri, hypOK: s.hypOK, qi: s.qi, alt: s.alt, typed: s.typed }));
    if (s.hist.length > 50) s.hist.shift();
  };
  const undo = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || !s.hist.length || finishedRef.current) return false;
    const h = JSON.parse(s.hist.pop() as string);
    s.sub = h.sub; s.sel = h.sel; s.tri = h.tri; s.hypOK = h.hypOK; s.qi = h.qi; s.alt = h.alt; s.typed = h.typed; s.fb = null; s.work = null;
    Snd.cue('undo');
    render();
    return true;
  };

  // ---------- tapping and drawing ----------
  const evalTri = () => {
    const s = S.current;
    const sorted = s.sel.slice().sort();
    let ok = false;
    if (s.si === 0) ok = sorted.join() === ['R', 'T', 'W'].join();
    else if (s.si === 1) {
      const hz = sorted.filter((x) => x === 'A' || x === 'C'), vt = sorted.filter((x) => x === 'B' || x === 'D');
      ok = sorted.indexOf('O') >= 0 && hz.length === 1 && vt.length === 1;
    } else ok = sorted.indexOf('A') >= 0 && sorted.indexOf('D') >= 0 && (sorted.indexOf('B') >= 0) !== (sorted.indexOf('C') >= 0);
    if (ok) {
      s.tri = s.sel.slice(); s.sel = []; s.sub = 'hyp'; Snd.cue('good');
      say('good', s.si === 0 ? 'f_tri_ok0' : s.si === 1 ? 'f_tri_ok1' : 'f_tri_ok2');
      render();
    } else {
      s.tapWrong++; s.sel = []; Snd.cue('bad');
      say('warn', s.si === 0 ? 'f_tri_bad0' : s.si === 1 ? 'f_tri_bad1' : 'f_tri_bad2');
      render();
    }
  };
  const tapAt = (p: Pt) => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.si >= 3) return;
    const sc = SC[s.si], sub = s.sub, pts = curPts();
    let id: string | null;
    if (sub === 'angle') {
      if (s.si === 2) return; /* equilateral: draw the altitude instead */
      id = nearestPt(p, sc.ids, 32, pts);
      if (!id) { Snd.cue('click'); say('info', 'f_tapangle'); return; }
      if (id === sc.angle) {
        pushH(); s.sub = 'tri'; Snd.cue('good');
        say('good', s.si === 0 ? 'f_angle_ok0' : 'f_angle_ok1');
        render();
      } else { s.tapWrong++; Snd.cue('bad'); say('warn', 'f_angle_bad'); }
      return;
    }
    if (sub === 'tri') {
      id = nearestPt(p, sc.ids, 32, pts);
      if (!id) { Snd.cue('click'); say('info', 'f_taptri'); return; }
      const i = s.sel.indexOf(id);
      pushH();
      if (i >= 0) s.sel.splice(i, 1); else s.sel.push(id);
      Snd.cue('tap');
      if (s.sel.length === 3) evalTri(); else { s.fb = null; render(); }
      return;
    }
    if (sub === 'hyp') {
      const tr = s.tri as string[];
      const ps = tr.map((q) => pts[q]), sides = [[0, 1], [1, 2], [0, 2]];
      let best = -1, dmin = 1e9;
      sides.forEach((sd, k) => { const d = segD(p, ps[sd[0]], ps[sd[1]]); if (d < dmin) { dmin = d; best = k; } });
      if (dmin > 26) { Snd.cue('click'); say('info', 'f_tapside'); return; }
      const a = tr[sides[best][0]], b = tr[sides[best][1]], rt = s.si === 0 ? 'W' : s.si === 1 ? 'O' : 'D';
      if (a !== rt && b !== rt) { pushH(); s.hypOK = true; s.sub = 'rel'; Snd.cue('good'); say('good', 'f_hyp_ok'); render(); }
      else { s.tapWrong++; Snd.cue('bad'); say('warn', 'h_hyp0'); }
    }
  };
  const altStart = (p: Pt) => {
    const A = curPts().A;
    if (!A) return false;
    if (Math.hypot(A.x - p.x, A.y - p.y) > 34) return false;
    S.current.altDrag = { p: WORLD[2].A };
    return true;
  };
  const altEnd = (p: Pt) => {
    const s = S.current;
    const d = s.altDrag;
    s.altDrag = null;
    if (!d) return;
    const w = geoFor(2, dimRef.current.w, dimRef.current.h, dimRef.current.lb).wp(p), tol = 0.4;
    if (w.y > 0.5) { Snd.cue('click'); say('info', 'f_alt_down'); bump(); return; }
    if (Math.abs(w.x) <= tol) { pushH(); s.alt = true; s.sub = 'tri'; Snd.cue('good'); say('good', 'f_alt_ok'); render(); }
    else { s.tapWrong++; Snd.cue('bad'); say('warn', 'f_alt_bad'); bump(); }
  };

  // ---------- typed answers ----------
  const relFb = (r: any, sc: any) => {
    if (proportional(r.P, sc.E)) say('warn', 'f_rel_simpl', sc.how);
    else if (r.sq < 3) say('warn', 'f_rel_sq', sc.how);
    else say('warn', 'f_rel_nq', sc.how);
  };
  const checkRel = () => {
    const s = S.current;
    const sc = SC[s.si], r = readEq(s.typed);
    if (!r.ok) { Snd.cue('bad'); say('warn', 'f_relread'); return false; }
    s.relTries++;
    if (relOK(r, sc)) { pushH(); s.sub = 'solve'; s.qi = 0; s.att = 0; s.typed = ''; Snd.cue('good'); s.work = null; say('good', 'f_relok'); render(); return true; }
    if (proportional(r.P, sc.E)) { Snd.cue('bad'); relFb(r, sc); return false; }
    s.wrongTotal++; Snd.cue('bad'); s.att++;
    if (s.att >= 3) {
      s.work = { pre: sc.rel, key: sc.how };
      say('warn', 'f_relhere');
      s.sub = 'solve'; s.qi = 0; s.att = 0; s.typed = '';
      render();
      return false;
    }
    relFb(r, sc);
    return false;
  };
  const checkSolve = () => {
    const s = S.current;
    const sc = SC[s.si], Q = sc.qs[s.qi];
    if (!Q) return false;
    let ok = false, msgKey = 'f_notq';
    const tx = s.typed;
    if (Q.t === 'expand' || Q.t === 'cancel') {
      const r = readEq(tx);
      if (!r.ok) { Snd.cue('bad'); say('warn', Q.t === 'cancel' ? 'f_eq_cancel' : 'f_eq_expand'); return false; }
      const chk = eqStepOK(Q, r, sc), eqv = chk.eqv;
      ok = chk.ok; /* cancel: no squared letter left; 3² is fine */
      if (!ok && eqv) msgKey = Q.t === 'expand' ? 'f_expand_not' : 'f_cancel_not';
    } else {
      const p = readChain(tx);
      if (!p.num) { Snd.cue('bad'); say('warn', p.mismatch ? 'f_mismatch' : p.bad ? 'f_bad' : 'f_num'); return false; }
      if (Q.unit && !/^(units?|\u0907\u0915\u093E\u0908|\u0A8F\u0A95\u0AAE)$/.test(p.unit)) { Snd.cue('bad'); say('warn', 'f_unit'); return false; }
      if (Q.plain != null) ok = Math.abs(p.val - Q.plain) < 1e-9;
      else ok = valOK(p, Q.ans2, Q.tol || 1e-6);
      ok = ok && lhsOK(Q, p);
    }
    if (ok) {
      Snd.cue('good'); s.solved.push(Q.work); s.qi++; s.att = 0; s.typed = ''; s.work = null; s.fb = { kind: 'good', key: 'f_correct' };
      if (s.qi >= sc.qs.length) {
        s.sub = 'done'; Snd.cue('stage'); s.done.push(s.si);
        s.fb = { kind: 'good', key: s.si === 0 ? 'f_done0' : s.si === 1 ? 'f_done1' : 'f_done2' };
      }
      render();
      return true;
    }
    s.wrongTotal++; s.att++; Snd.cue('bad');
    if (s.att >= 2) { s.work = { key: Q.work }; say('warn', 'f_workhere'); } else say('warn', msgKey, undefined, msgKey === 'f_notq' ? Q.ttl : undefined);
    render();
    return false;
  };
  const check = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.si >= 3) return false;
    const sub = s.sub;
    Snd.cue('click');
    if (sub === 'rel') return checkRel();
    if (sub === 'solve') return checkSolve();
    if (sub === 'tri' && s.sel.length === 3) { evalTri(); return true; }
    say('info', sub === 'angle' ? (s.si === 2 ? 'f_info_alt' : 'f_info_angle') : sub === 'tri' ? 'f_info_tri' : sub === 'hyp' ? 'f_info_hyp' : 'f_info_solved');
    return true;
  };
  const hintFn = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.si >= 3) return false;
    const sc = SC[s.si], sb = s.sub === 'done' ? 'solve' : s.sub, Qh = sb === 'solve' && sc.qs[s.qi];
    const arr: string[] = Qh ? [Qh.hint, Qh.work] : sc.hints[sb];
    const i = Math.min(s.hintN, arr.length - 1);
    Snd.cue('hint'); s.hCount++; s.hintN++; s.fb = { kind: 'hint', key: arr[i] };
    rp();
    emitState();
    return true;
  };
  const next = () => {
    const s0 = S.current;
    if (screenRef.current !== 'app' || !canNext()) return false;
    Snd.cue('click');
    const keep: any = { done: s0.done, hCount: s0.hCount, wrongTotal: s0.wrongTotal, tapWrong: s0.tapWrong, relTries: s0.relTries, solved: s0.solved };
    const si = s0.si + 1;
    const ns: any = fresh();
    Object.keys(keep).forEach((k) => { ns[k] = keep[k]; });
    ns.si = si; ns.sub = 'angle';
    S.current = ns;
    ev('stage_changed', { scene: si });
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
    celebRef.current = false;
    Snd.cue('reset');
    S.current = fresh();
    finishedRef.current = false;
    screenRef.current = 'start';
    bump();
    emitState();
    return true;
  };
  const openCeleb = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.si !== 3 || finishedRef.current) return false;
    celebRef.current = true;
    bump();
    Snd.cue('finish');
    ev('celebration_opened', {});
    clearTimeout(focTimer.current);
    focTimer.current = setTimeout(() => {
      const d = rootRef.current ? rootRef.current.ownerDocument : document;
      const el = d.getElementById('celebFinish');
      if (el) el.focus();
    }, 50);
    return true;
  };
  const finish = () => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.si !== 3 || finishedRef.current) return false;
    finishedRef.current = true;
    Snd.cue('good');
    celebRef.current = false;
    ev('finished', {
      doneId: DONE_ID,
      evaluated: false,
      interactions: { scenes: s.done.length, wrongTaps: s.tapWrong, relationAttempts: s.relTries, wrongAnswers: s.wrongTotal, hintsUsed: s.hCount },
      learned: [
        'When a right triangle is hidden inside a problem, find it first, then apply a² + b² = c².',
        'Lotus: x² + 3² = (x+1)², x = 4. Rhombus: 12² + 35² = 37². Equilateral triangle: h = √27 = 3√3.',
      ],
    });
    rp();
    emitState();
    return true;
  };

  // ---------- agent control ----------
  const api: Record<string, any> = {
    start,
    next,
    undo,
    hint: hintFn,
    check: () => check(),
    reset,
    celebrate: openCeleb,
    finish,
    tap: (id: string) => {
      const pts = curPts();
      if (!pts[id]) return false;
      tapAt(pts[id]);
      return true;
    },
    answer: (tx: any) => {
      S.current.typed = String(tx);
      return check();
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
  useEffect(() => {
    const d = rootRef.current ? rootRef.current.ownerDocument : document;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && celebRef.current) { celebRef.current = false; bump(); }
    };
    d.addEventListener('keydown', onKey);
    return () => d.removeEventListener('keydown', onKey);
  }, []);

  // ---------- pointer input on the board ----------
  const sp = (e: any): Pt => {
    const b = boardRef.current;
    if (!b) return { x: 0, y: 0 };
    const pt = b.createSVGPoint();
    pt.x = e.clientX; pt.y = e.clientY;
    const m = b.getScreenCTM();
    if (!m) return { x: 0, y: 0 };
    return pt.matrixTransform(m.inverse());
  };
  const onDown = (e: any) => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.si >= 3) return;
    const p = sp(e);
    if (s.si === 2 && s.sub === 'angle') {
      if (altStart(p)) { try { e.currentTarget.setPointerCapture(e.pointerId); } catch {} }
      else { Snd.cue('click'); say('info', 'f_press_apex'); }
      return;
    }
    tapAt(p);
  };
  const onMove = (e: any) => {
    const d = S.current.altDrag;
    if (!d) return;
    d.p = geoFor(2, dimRef.current.w, dimRef.current.h, dimRef.current.lb).wp(sp(e));
    bump();
  };
  const onUp = (e: any) => {
    if (!S.current.altDrag) return;
    altEnd(sp(e));
  };
  const onCancel = () => {
    S.current.altDrag = null;
    bump();
  };
  const act = (a: string, e: any) => {
    const b = e.currentTarget;
    if (b.getAttribute('aria-disabled') === 'true' || b.disabled) return;
    if (a === 'primary') { if (S.current.si >= 3) openCeleb(); else next(); }
    else if (a === 'reset') reset();
    else if (a === 'hint') hintFn();
    else if (a === 'undo') undo();
    else if (a === 'check') check();
  };

  // ---------- render ----------
  const s = S.current;
  const app = screenRef.current === 'app';
  const fin = app && s.si >= 3;
  const finished = finishedRef.current;
  const g = Math.min(3, s.si + 1);
  const sc = !fin ? SC[s.si] : null;
  const num = !!(sc && sc.qs[0].lines);
  const hasnum = app && !fin && (s.sub === 'solve' || s.sub === 'done') && num;
  const fbText = (fb: NonNullable<Fb>) => t(fb.key, fb.ttl ? { s: t(fb.ttl).toLowerCase() } : undefined) + (fb.how ? ' ' + t(fb.how) : '');
  const workText = (w: NonNullable<Work>) => (w.pre ? w.pre + '. ' + t(w.key) : t(w.key));
  const can = canNext();

  const pts = app && !fin ? curPts() : null;
  const sig = [screenRef.current, s.si, s.sub, s.qi, s.sel.length, s.fb ? s.fb.kind + '/' + s.fb.key + '/' + (s.fb.how || '') + '/' + (s.fb.ttl || '') : '', s.work ? (s.work.pre || '') + s.work.key : '', lang, finished ? 1 : 0, W, H].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  const track = () => {
    const idx = Math.max(0, SUBK.indexOf(s.sub === 'done' ? 'solve' : s.sub)), all = s.sub === 'done';
    return (
      <div className="trk" aria-label={t('stepsAria')}>
        {SUBK.map((k, i) => (
          <i key={k} className={all || i < idx ? 'on' : i === idx ? 'cur' : ''}>{all || i < idx ? OK : i + 1}</i>
        ))}
        <span>{all ? t('sub_done') : t('sub_' + SUBK[idx])}</span>
      </div>
    );
  };
  const methodList = () => {
    const all = s.sub === 'done', cur = all ? -1 : 1 + s.qi;
    const rows: [string, string[] | undefined, string | undefined, boolean][] = [[t('m_rel'), [sc.rel], sc.rel, true]];
    sc.qs.forEach((Q: any, i: number) => rows.push([t(Q.ttl), Q.lines, Q.res ? t(Q.res) : undefined, all || i < s.qi]));
    return (
      <ul className={'chain method' + (num ? ' num' : '')} aria-label={t('methodAria')}>
        {rows.map((r, i) => {
          const d = r[3];
          const body = d ? (num ? (r[1] as string[]).map((l, k) => <span className="wl" key={k}>{l}</span>) : ': ' + r[2]) : null;
          return (
            <li key={i} className={d ? '' : i === cur ? 'now' : 'fut'}>
              <b>{d && !num ? OK : i + 1}</b>
              <span><em>{r[0]}</em>{body}</span>
            </li>
          );
        })}
      </ul>
    );
  };
  const entry = (aria: string, ph: string) => (
    <div className="entry">
      <input
        key={'in' + panelVer.current}
        ref={(el) => fitIn(el)}
        id="valIn"
        className="in1"
        type="text"
        autoComplete="off"
        aria-label={aria}
        placeholder={ph}
        defaultValue={s.typed.replace(/"/g, '')}
        onChange={(e) => { S.current.typed = e.target.value; fitIn(e.target); }}
        onKeyDown={(e) => { if (e.key === 'Enter') { e.preventDefault(); check(); } }}
      />
      <button className="btn accent" type="button" data-action="check" onClick={(e) => act('check', e)}>{t('check')}</button>
    </div>
  );
  let panelBody: any;
  if (!app) panelBody = null;
  else if (fin) {
    panelBody = (
      <>
        <div className="kick">{t('done')}</div>
        <h2>{t('fin_h')}</h2>
        <p className="prompt">{t('rule')}</p>
      </>
    );
  } else {
    const Tk = s.sub === 'angle' ? (s.si === 2 ? 'T_angle2' : 'T_angle') : s.sub === 'tri' ? 'T_tri' : s.sub === 'hyp' ? 'T_hyp' : s.sub === 'rel' ? 'T_rel' : s.sub === 'solve' ? 'sub_solve' : 'sub_done';
    const Q = s.sub === 'solve' ? sc.qs[s.qi] : null;
    panelBody = (
      <>
        <div className="kick">{t('kick', { g, name: t(sc.nameKey) })}</div>
        <h2>{t(Tk)}</h2>
        {track()}
        {s.sub === 'angle' ? <p className="prompt p-opt">{t(s.si === 2 ? 'p_angle2' : 'p_angle')}</p> : null}
        {s.sub === 'tri' ? <p className="prompt p-opt">{t('p_tri', { n: s.sel.length })}</p> : null}
        {s.sub === 'hyp' ? <p className="prompt p-opt">{t('p_hyp')}</p> : null}
        {s.sub === 'rel' ? (
          <>
            <p className="prompt">{t('rel_p' + s.si)}</p>
            {entry(t('aria_eq'), t('ph_rel' + s.si))}
          </>
        ) : null}
        {s.sub === 'solve' && Q ? (
          <>
            <p className="prompt">{t(Q.p)}</p>
            {entry(t('aria_ans'), Q.t === 'val' ? (Q.unit ? t('ph_unit') : t('ph_ans')) : t('ph_eq'))}
          </>
        ) : null}
        {s.sub === 'solve' || s.sub === 'done' ? methodList() : null}
      </>
    );
  }

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');
  const cols = ['#4A4DC9', '#FF7212', '#1E9E62', '#533086', '#FC9145', '#D63A3A'];
  const recapKeys = ['c_r0', 'c_r1', 'c_r2'];
  const soundOn = sound;

  return (
    <div
      ref={rootRef}
      className={cls}
      style={{
        // the mandatory root-sizing recipe (all four lines) + the units the converted CSS needs
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT, lineHeight: 'normal', // 'normal' = the standalone page's default; the CV host sets 1.5 on html, which would grow every button and input
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
        ['--g' as any]: F.g,
      }}
    >
      <style>{CSS}</style>
      <div className={'app' + (app ? '' : ' at-start')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('ttl')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {app
                ? STEP_KEYS.map((k, i) => {
                    const all = s.si >= 3, gg = Math.min(3, g), d = i + 1 < gg || all;
                    return (
                      <li key={k} className={i + 1 === gg && !all ? 'cur' : d ? 'done' : ''}>
                        <b>{d ? OK : i + 1}</b>
                        <span>{t(k)}</span>
                      </li>
                    );
                  })
                : null}
            </ol>
            <button
              className="ibtn"
              id="sndBtn"
              type="button"
              aria-label={t(soundOn ? 'sndOn' : 'sndOff')}
              aria-pressed={String(soundOn) as any}
              title={t(soundOn ? 'sndOn' : 'sndOff')}
              onClick={() => {
                const nx = !sound;
                setSound(nx);
                Snd.set(nx && !props.muted);
                if (nx) Snd.cue('click');
              }}
            >
              {soundOn ? (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></svg>
              ) : (
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round"><path d="M11 5 6 9H3v6h3l5 4z" /><path d="m16 9 6 6" /><path d="m22 9-6 6" /></svg>
              )}
            </button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('start')} hidden={app}>
          <div className="scard">
            <h1 className="s-title">{t('ttl')}</h1>
            <div className="s-art">
              <svg viewBox="0 0 330 216" role="img" aria-label={t('startArt')}>
                <rect x="14" y="108" width="140" height="92" rx="10" fill="#DCEBFA" />
                <line x1="14" y1="108" x2="154" y2="108" stroke="#6E71D8" strokeWidth="3" />
                <g stroke="#1E9E62" strokeWidth="4" strokeLinecap="round"><line x1="60" y1="190" x2="60" y2="88" /><line x1="60" y1="190" x2="120" y2="108" strokeDasharray="6 5" /></g>
                <circle cx="60" cy="84" r="9" fill="#F08A9F" /><circle cx="120" cy="108" r="6" fill="#fff" stroke="#1E9E62" strokeWidth="3" />
                <polygon points="222,30 262,68 222,106 182,68" fill="#FFEBDC" stroke="#FF7212" strokeWidth="3" strokeLinejoin="round" />
                <line x1="182" y1="68" x2="262" y2="68" stroke="#B04A00" strokeWidth="2.5" strokeDasharray="5 4" /><line x1="222" y1="30" x2="222" y2="106" stroke="#B04A00" strokeWidth="2.5" strokeDasharray="5 4" />
                <polygon points="222,196 268,196 245,126" fill="#CFD0F6" fillOpacity=".8" stroke="#6E71D8" strokeWidth="3" strokeLinejoin="round" />
                <line x1="245" y1="126" x2="245" y2="196" stroke="#3A3DB0" strokeWidth="2.5" strokeDasharray="5 4" />
                <g transform="translate(296 40)"><circle r="24" fill="#fff" stroke="#E1E3F1" strokeWidth="3" /><text fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" fontSize="26" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central">?</text></g>
              </svg>
            </div>
            <p className="s-tag">{t('tag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={() => start()}>{t('start')}</button>
          </div>
        </section>

        <main id="main" hidden={!app}>
          <aside className={'panel' + (hasnum ? ' hasnum' : '')} id="panel" aria-live="polite" ref={panelRef}>
            <div className="pin">
              {panelBody}
              {app && s.work ? <div className="work"><b>{t('working')}</b>{' ' + workText(s.work)}</div> : null}
              {app && s.fb ? (
                s.fb.kind === 'hint' ? (
                  <div className="hint"><b>{t('hintLbl')}</b>{' ' + fbText(s.fb)}</div>
                ) : (
                  <div className={'fb ' + s.fb.kind}>{fbText(s.fb)}</div>
                )
              ) : null}
            </div>
          </aside>
          <div className="stage">
            <div id="finBox" hidden={!fin}>
              {fin ? (
                <>
                  {SUM_KEYS.map((k, i) => (
                    <div className="fcard" key={k}>
                      <MiniIcon k={i} />
                      <div><b>{t(k)}</b></div>
                    </div>
                  ))}
                  <div className="fnote">{t('rule')}</div>
                </>
              ) : null}
            </div>
            <svg
              id="board"
              ref={boardRef}
              viewBox={'0 0 ' + bw + ' ' + bh}
              preserveAspectRatio="xMidYMid meet"
              role="img"
              aria-label={t('boardAria')}
              style={fin ? { display: 'none' } : undefined}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
            >
              <g id="scene" data-pts={pts ? JSON.stringify(pts) : undefined}>
                {app && !fin ? sceneBody(s.si, s, bw, bh, t('cap' + s.si), t, LB) : null}
              </g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={!app}>
          <button
            className={'btn primary' + ((fin ? !finished : can) ? ' nudge' : '')}
            data-action="primary"
            id="primaryBtn"
            type="button"
            aria-disabled={fin ? (finished ? 'true' : 'false') : can ? 'false' : 'true'}
            onClick={(e) => act('primary', e)}
          >
            <span className="tx" id="primaryTx">{fin ? (finished ? t('finished') : t('finish')) : t('next')}</span>
          </button>
          <button className="btn" data-action="undo" id="undoBtn" type="button" aria-label={t('undo')} aria-disabled={s.hist.length && !finished ? 'false' : 'true'} onClick={(e) => act('undo', e)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 3 2 6l3 3" /><path d="M2 6h7.5a4 4 0 0 1 0 8H7" /></svg>
            <span className="tx">{t('undo')}</span>
          </button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" aria-label={t('hint')} aria-disabled={fin ? 'true' : 'false'} onClick={(e) => act('hint', e)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className="btn check" data-action="check" id="checkBtn" type="button" aria-label={t('check')} aria-disabled={fin ? 'true' : 'false'} onClick={(e) => act('check', e)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3 3 7-7" /></svg>
            <span className="tx">{t('check')}</span>
          </button>
          <button className="btn" data-action="reset" type="button" aria-label={t('reset')} onClick={(e) => act('reset', e)}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg>
            <span className="tx">{t('reset')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!celebRef.current} role="dialog" aria-modal="true" aria-labelledby="cTitle">
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">
            {celebRef.current
              ? Array.from({ length: 26 }, (_, i) => (
                  <motion.i key={i} style={{ left: (i * 37) % 100 + '%', background: cols[i % 6], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />
                ))
              : null}
          </div>
          <div className="band">
            <div className="badge2">
              <svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg>
            </div>
            <div><h2 id="cTitle">{t('c_title')}</h2><p>{t('c_sub')}</p></div>
          </div>
          <p className="msg">{t('c_msg')}</p>
          <ul className="recap" id="cRecap">
            {celebRef.current ? recapKeys.map((k) => <li key={k}><b>{OK}</b>{t(k)}</li>) : null}
          </ul>
          <p className="tag">{t('rule')}</p>
          <button className="btn primary" id="celebFinish" type="button" onClick={() => finish()}>{t('finish')}</button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
