import React, { useState, useEffect, useRef, useMemo } from 'react';
import { motion } from 'framer-motion';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Hand-built port of ops/share/isosceles_hypotenuse_builder_v1.html — SAME markup (class names), SAME CSS (converted), SAME logic.

const TOOL_ID = 'M2.S4.T4.C13.2D1';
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
:where(.tp) #board{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
:where(.tp) #scene *{vector-effect:non-scaling-stroke}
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
    const wcss = (window as any).CSS; // NOT the bare `CSS`: that is this file's stylesheet string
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

// ---------- every visible string, three languages. {x} = a variable; a var may be {k:'key',v:{…}} = another entry ----------
// Text that is only maths symbols / numbers / units (a formula option, a placeholder like 'c² = ?') is not a key:
// t() returns an unknown key as it is, so it reads the same in every language.
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Isosceles Hypotenuse Builder', hi: 'समद्विबाहु कर्ण निर्माता', gu: 'સમદ્વિબાજુ કર્ણ બિલ્ડર' },
  soundOn: { en: 'Sound on', hi: 'ध्वनि चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'ध्वनि बंद', gu: 'અવાજ બંધ' },
  startArt: { en: 'A grid of dots and a question about the areas of two squares', hi: 'बिंदुओं की जाली और दो वर्गों के क्षेत्रफलों के बारे में एक प्रश्न', gu: 'ટપકાંની જાળી અને બે ચોરસના ક્ષેત્રફળ વિશેનો એક પ્રશ્ન' },
  startTag: { en: 'Build. Compare. Discover.', hi: 'बनाओ। तुलना करो। खोजो।', gu: 'બનાવો. સરખાવો. શોધો.' },
  start: { en: 'Start', hi: 'शुरू करें', gu: 'શરૂ કરો' },
  boardAria: { en: 'A grid of dots where you build a square, its diagonal and a square on the diagonal', hi: 'बिंदुओं की जाली, जहाँ तुम एक वर्ग, उसका विकर्ण और विकर्ण पर एक वर्ग बनाते हो', gu: 'ટપકાંની જાળી, જેમાં તમે ચોરસ, તેનો વિકર્ણ અને વિકર્ણ પર ચોરસ બનાવો છો' },
  next: { en: 'Next', hi: 'अगला', gu: 'આગળ' },
  finish: { en: 'Finish', hi: 'पूरा करें', gu: 'પૂર્ણ કરો' },
  finished: { en: 'Finished \u2713', hi: 'पूरा हुआ \u2713', gu: 'પૂર્ણ થયું \u2713' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  check: { en: 'Check', hi: 'जाँचो', gu: 'તપાસો' },
  reset: { en: 'Reset', hi: 'रीसेट', gu: 'રીસેટ' },
  // header steps + panel titles
  n_predict: { en: 'Predict', hi: 'अनुमान', gu: 'અનુમાન' },
  n_build: { en: 'Build', hi: 'बनाओ', gu: 'બનાવો' },
  n_compare: { en: 'Compare', hi: 'तुलना', gu: 'સરખામણી' },
  n_again: { en: 'Again', hi: 'फिर से', gu: 'ફરીથી' },
  n_rev: { en: 'Reverse', hi: 'उलटा', gu: 'ઊલટું' },
  n_sq: { en: 'Square', hi: 'वर्ग', gu: 'ચોરસ' },
  n_final: { en: 'Done', hi: 'पूरा', gu: 'પૂર્ણ' },
  h_predict: { en: 'Will the ratio change?', hi: 'क्या अनुपात बदलेगा?', gu: 'શું ગુણોત્તર બદલાશે?' },
  h_build: { en: 'Build the squares', hi: 'वर्ग बनाओ', gu: 'ચોરસ બનાવો' },
  h_compare: { en: 'Compare the areas', hi: 'क्षेत्रफलों की तुलना करो', gu: 'ક્ષેત્રફળ સરખાવો' },
  h_again: { en: 'Build one more', hi: 'एक और बनाओ', gu: 'એક વધુ બનાવો' },
  h_rev: { en: 'Work backwards from c', hi: 'c से पीछे की ओर चलो', gu: 'c પરથી પાછળ તરફ ચાલો' },
  h_sq: { en: 'Diagonal of a square', hi: 'वर्ग का विकर्ण', gu: 'ચોરસનો વિકર્ણ' },
  h_final: { en: 'The rule', hi: 'नियम', gu: 'નિયમ' },
  kick: { en: 'Step {n} of 6: {name}', hi: 'चरण {n} / 6: {name}', gu: 'પગલું {n} / 6: {name}' },
  // panel
  predP: { en: 'You will build a square, then a new square on its diagonal. If the first square gets bigger, does the ratio of the two areas change?', hi: 'तुम पहले एक वर्ग बनाओगे, फिर उसके विकर्ण पर एक नया वर्ग। अगर पहला वर्ग बड़ा हो जाए, तो क्या दोनों क्षेत्रफलों का अनुपात बदलता है?', gu: 'તમે પહેલાં એક ચોરસ બનાવશો, પછી તેના વિકર્ણ પર એક નવો ચોરસ. જો પહેલો ચોરસ મોટો થાય, તો શું બંને ક્ષેત્રફળોનો ગુણોત્તર બદલાય છે?' },
  yes: { en: 'Yes', hi: 'हाँ', gu: 'હા' },
  no: { en: 'No', hi: 'नहीं', gu: 'ના' },
  cp_sq: { en: 'Tap 4 dots to build a square with side {a}. Build it near the middle of the grid so there is room later.', hi: '{a} भुजा वाला वर्ग बनाने के लिए 4 बिंदुओं को छुओ। इसे जाली के बीच के पास बनाओ ताकि बाद में जगह रहे।', gu: 'બાજુ {a} વાળો ચોરસ બનાવવા 4 ટપકાં પર ટેપ કરો. તેને જાળીની વચ્ચે બનાવો, જેથી પછી જગ્યા રહે.' },
  cp_diag: { en: 'Now draw a diagonal: tap two opposite corners of your square.', hi: 'अब एक विकर्ण खींचो: अपने वर्ग के दो सम्मुख कोनों को छुओ।', gu: 'હવે એક વિકર્ણ દોરો: તમારા ચોરસના બે સામસામેના ખૂણા પર ટેપ કરો.' },
  cp_big: { en: 'Build a square on the diagonal. The diagonal is one side of it. Tap the two dots that complete the square.', hi: 'विकर्ण पर एक वर्ग बनाओ। विकर्ण उसकी एक भुजा है। वर्ग पूरा करने वाले दो बिंदुओं को छुओ।', gu: 'વિકર્ણ પર એક ચોરસ બનાવો. વિકર્ણ તેની એક બાજુ છે. ચોરસ પૂરો કરતા બે ટપકાં પર ટેપ કરો.' },
  dotsAria: { en: 'Dots tapped', hi: 'छुए गए बिंदु', gu: 'ટેપ કરેલાં ટપકાં' },
  dots: { en: 'Dots tapped: {k} of {n}', hi: 'छुए गए बिंदु: {n} में से {k}', gu: 'ટેપ કરેલાં ટપકાં: {n} માંથી {k}' },
  wellBuilt: { en: '**Well built.** Press Next.', hi: '**बहुत अच्छा बनाया।** अगला दबाओ।', gu: '**સરસ બનાવ્યું.** આગળ દબાવો.' },
  ruleFinal: { en: 'For an isosceles right triangle, **c² = 2a²**.', hi: 'समद्विबाहु समकोण त्रिभुज के लिए **c² = 2a²** होता है।', gu: 'સમદ્વિબાજુ કાટકોણ ત્રિકોણ માટે **c² = 2a²** થાય.' },
  allAnswered: { en: '**All answered.** Press Next.', hi: '**सब उत्तर हो गए।** अगला दबाओ।', gu: '**બધા જવાબ થઈ ગયા.** આગળ દબાવો.' },
  working: { en: 'Working:', hi: 'हल:', gu: 'ગણતરી:' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  yourAnswer: { en: 'Your answer', hi: 'तुम्हारा उत्तर', gu: 'તમારો જવાબ' },
  // feedback
  m_typenum: { en: 'Type a number.', hi: 'एक संख्या लिखो।', gu: 'એક સંખ્યા લખો.' },
  m_working: { en: 'Not quite. Here is the working; then try again.', hi: 'बिल्कुल सही नहीं। यह रहा हल; फिर से कोशिश करो।', gu: 'બરાબર નથી. આ રહી ગણતરી; ફરી પ્રયત્ન કરો.' },
  m_tryopt: { en: 'Not quite. Try another option.', hi: 'बिल्कुल सही नहीं। कोई दूसरा विकल्प चुनो।', gu: 'બરાબર નથી. બીજો વિકલ્પ અજમાવો.' },
  m_tryagain: { en: 'Not quite. Try again, or press Hint.', hi: 'बिल्कुल सही नहीं। फिर से कोशिश करो, या संकेत दबाओ।', gu: 'બરાબર નથી. ફરી પ્રયત્ન કરો, અથવા સંકેત દબાવો.' },
  m_correct: { en: 'Correct!', hi: 'सही!', gu: 'સાચું!' },
  m_pickyn: { en: 'Pick Yes or No: your prediction is what we test.', hi: 'हाँ या नहीं चुनो: तुम्हारा अनुमान ही हम परखेंगे।', gu: 'હા કે ના પસંદ કરો: તમારા અનુમાનને જ આપણે ચકાસીશું.' },
  m_choose: { en: 'Choose one of the options.', hi: 'विकल्पों में से एक चुनो।', gu: 'વિકલ્પોમાંથી એક પસંદ કરો.' },
  m_alldone: { en: 'All done here. Press Next.', hi: 'यहाँ सब पूरा हुआ। अगला दबाओ।', gu: 'અહીં બધું પૂરું થયું. આગળ દબાવો.' },
  m_locked: { en: 'Prediction locked: {p}. Now build the squares to test it.', hi: 'अनुमान दर्ज: {p}। अब इसे परखने के लिए वर्ग बनाओ।', gu: 'અનુમાન નોંધાયું: {p}. હવે તેને ચકાસવા ચોરસ બનાવો.' },
  m_predicted: { en: 'You predicted “{p}”. Now look at the two areas you built.', hi: 'तुमने “{p}” का अनुमान लगाया था। अब अपने बनाए दोनों क्षेत्रफलों को देखो।', gu: 'તમે “{p}” નું અનુમાન કર્યું હતું. હવે તમે બનાવેલા બંને ક્ષેત્રફળ જુઓ.' },
  m_tapcorner: { en: 'Tap a corner of your square.', hi: 'अपने वर्ग के किसी कोने को छुओ।', gu: 'તમારા ચોરસના કોઈ ખૂણા પર ટેપ કરો.' },
  m_diagends: { en: 'Those dots are the ends of the diagonal. Tap the two other corners of the new square.', hi: 'ये बिंदु विकर्ण के सिरे हैं। नए वर्ग के दूसरे दो कोनों को छुओ।', gu: 'આ ટપકાં વિકર્ણના છેડા છે. નવા ચોરસના બીજા બે ખૂણા પર ટેપ કરો.' },
  m_sqok: { en: 'You built a square with side {a}. Its area is {b}.', hi: 'तुमने {a} भुजा वाला वर्ग बनाया। उसका क्षेत्रफल {b} है।', gu: 'તમે બાજુ {a} વાળો ચોરસ બનાવ્યો. તેનું ક્ષેત્રફળ {b} છે.' },
  m_sqbad: { en: 'Those four dots do not make a square with side {a}. Tap the four corners of a {a} by {a} block. Tap a dot again to remove it.', hi: 'ये चार बिंदु {a} भुजा वाला वर्ग नहीं बनाते। {a} × {a} के खंड के चारों कोनों को छुओ। किसी बिंदु को हटाने के लिए उसे फिर से छुओ।', gu: 'આ ચાર ટપકાં બાજુ {a} વાળો ચોરસ બનાવતા નથી. {a} બાય {a} ના ખંડના ચારેય ખૂણા પર ટેપ કરો. કોઈ ટપકું કાઢવા માટે તેના પર ફરી ટેપ કરો.' },
  m_diagside: { en: 'That joins two corners that are next to each other, so it is a side. A diagonal joins opposite corners.', hi: 'यह पास-पास के दो कोनों को जोड़ता है, इसलिए यह एक भुजा है। विकर्ण सम्मुख कोनों को जोड़ता है।', gu: 'આ બાજુબાજુના બે ખૂણાને જોડે છે, તેથી તે એક બાજુ છે. વિકર્ણ સામસામેના ખૂણાને જોડે છે.' },
  m_noroom: { en: 'There is no room on the grid for a square on that diagonal. Use the other diagonal.', hi: 'उस विकर्ण पर वर्ग बनाने के लिए जाली में जगह नहीं है। दूसरा विकर्ण लो।', gu: 'તે વિકર્ણ પર ચોરસ બનાવવા જાળીમાં જગ્યા નથી. બીજો વિકર્ણ લો.' },
  m_diagok: { en: 'Diagonal drawn. It cuts your square into two triangles.', hi: 'विकर्ण खिंच गया। यह तुम्हारे वर्ग को दो त्रिभुजों में बाँटता है।', gu: 'વિકર્ણ દોરાયો. તે તમારા ચોરસને બે ત્રિકોણમાં વહેંચે છે.' },
  m_bigbad: { en: 'Those dots do not complete the square. The diagonal is one side, and each corner is a right angle.', hi: 'ये बिंदु वर्ग को पूरा नहीं करते। विकर्ण एक भुजा है, और हर कोना समकोण है।', gu: 'આ ટપકાં ચોરસ પૂરો કરતા નથી. વિકર્ણ એક બાજુ છે, અને દરેક ખૂણો કાટખૂણો છે.' },
  m_bigok: { en: 'You built the square on the diagonal. The diagonal is one of its sides.', hi: 'तुमने विकर्ण पर वर्ग बना लिया। विकर्ण उसकी एक भुजा है।', gu: 'તમે વિકર્ણ પર ચોરસ બનાવ્યો. વિકર્ણ તેની એક બાજુ છે.' },
  // hints
  hp1: { en: 'Think of a very small first square and a very big one.', hi: 'सोचो: एक बहुत छोटा पहला वर्ग और एक बहुत बड़ा।', gu: 'વિચારો: એક બહુ નાનો પહેલો ચોરસ અને એક બહુ મોટો.' },
  hp2: { en: 'Would the new square always be the same number of times bigger?', hi: 'क्या नया वर्ग हमेशा उतने ही गुना बड़ा होगा?', gu: 'શું નવો ચોરસ હંમેશાં એટલા જ ગણો મોટો હશે?' },
  hp3: { en: 'You will test your prediction by building the squares.', hi: 'वर्ग बनाकर तुम अपने अनुमान को परखोगे।', gu: 'ચોરસ બનાવીને તમે તમારા અનુમાનને ચકાસશો.' },
  hs1: { en: 'A square has four equal sides and four right angles.', hi: 'वर्ग की चारों भुजाएँ बराबर और चारों कोने समकोण होते हैं।', gu: 'ચોરસની ચારેય બાજુ સરખી અને ચારેય ખૂણા કાટખૂણા હોય છે.' },
  hs2: { en: 'Pick a corner dot. The next corners are {s} to the right and {s} up.', hi: 'एक कोने का बिंदु चुनो। अगले कोने दाईं ओर {s} और ऊपर की ओर {s} दूर हैं।', gu: 'એક ખૂણાનું ટપકું પસંદ કરો. આગળના ખૂણા જમણી તરફ {s} અને ઉપર તરફ {s} દૂર છે.' },
  hs3: { en: 'Tap a corner dot, the dot {s} to its right, the dot {s} above it, and the dot diagonally across.', hi: 'एक कोने का बिंदु, उसके दाईं ओर {s} दूर का बिंदु, उसके ऊपर {s} दूर का बिंदु और तिरछे सामने वाले बिंदु को छुओ।', gu: 'એક ખૂણાનું ટપકું, તેની જમણી તરફ {s} દૂરનું ટપકું, તેની ઉપર {s} દૂરનું ટપકું અને ત્રાંસા સામેના ટપકા પર ટેપ કરો.' },
  hd1: { en: 'A diagonal joins two corners that are not next to each other.', hi: 'विकर्ण उन दो कोनों को जोड़ता है जो पास-पास नहीं होते।', gu: 'વિકર્ણ એવા બે ખૂણાને જોડે છે જે બાજુબાજુમાં નથી.' },
  hd2: { en: 'Tap two opposite corners of your square.', hi: 'अपने वर्ग के दो सम्मुख कोनों को छुओ।', gu: 'તમારા ચોરસના બે સામસામેના ખૂણા પર ટેપ કરો.' },
  hd3: { en: 'Try the bottom-left and the top-right corner.', hi: 'नीचे-बाएँ और ऊपर-दाएँ कोने को आज़माओ।', gu: 'નીચે-ડાબા અને ઉપર-જમણા ખૂણાને અજમાવો.' },
  hb1: { en: 'The diagonal is one side of the new square. The other two corners are on one side of it.', hi: 'विकर्ण नए वर्ग की एक भुजा है। बाकी दोनों कोने उसके एक ओर हैं।', gu: 'વિકર્ણ નવા ચોરસની એક બાજુ છે. બાકીના બે ખૂણા તેની એક તરફ છે.' },
  hb2: { en: 'A side at a right angle to the diagonal is the diagonal turned a quarter turn.', hi: 'विकर्ण से समकोण पर बनी भुजा, विकर्ण को एक चौथाई घुमाने पर मिलती है।', gu: 'વિકર્ણને કાટખૂણે બનેલી બાજુ એટલે વિકર્ણને એક ચતુર્થાંશ ફેરવતાં મળતી બાજુ.' },
  hb3: { en: 'From each end of the diagonal, go {sx} {dx} and {sy} {dy}. Those are the two dots.', hi: 'विकर्ण के हर सिरे से {sx} {dx} और {sy} {dy} जाओ। वही दो बिंदु हैं।', gu: 'વિકર્ણના દરેક છેડેથી {sx} {dx} અને {sy} {dy} જાઓ. તે જ બે ટપકાં છે.' },
  hbuilt: { en: 'You have built both squares. Press Next.', hi: 'तुमने दोनों वर्ग बना लिए। अगला दबाओ।', gu: 'તમે બંને ચોરસ બનાવી લીધા. આગળ દબાવો.' },
  hc1: { en: 'Look at the dashed lines: they cut the big square into equal triangles.', hi: 'बिंदीदार रेखाओं को देखो: ये बड़े वर्ग को बराबर त्रिभुजों में काटती हैं।', gu: 'ટપકાંવાળી રેખાઓ જુઓ: તે મોટા ચોરસને સરખા ત્રિકોણમાં કાપે છે.' },
  hc2: { en: 'Your first square is 2 of those triangles. Count the triangles in the big square.', hi: 'तुम्हारा पहला वर्ग इन्हीं में से 2 त्रिभुजों के बराबर है। बड़े वर्ग में त्रिभुज गिनो।', gu: 'તમારો પહેલો ચોરસ આ ત્રિકોણોમાંથી 2 ત્રિકોણ જેટલો છે. મોટા ચોરસમાં ત્રિકોણ ગણો.' },
  hc3: { en: 'The big square is double the first square.', hi: 'बड़ा वर्ग पहले वर्ग का दुगुना है।', gu: 'મોટો ચોરસ પહેલા ચોરસ કરતાં બમણો છે.' },
  ha1: { en: 'Use the rule you found: c² = 2 × a².', hi: 'तुमने जो नियम पाया उसका उपयोग करो: c² = 2 × a²।', gu: 'તમે શોધેલો નિયમ વાપરો: c² = 2 × a².' },
  ha2: { en: 'Square the side first, then double it.', hi: 'पहले भुजा का वर्ग करो, फिर उसे दुगुना करो।', gu: 'પહેલાં બાજુનો વર્ગ કરો, પછી તેને બમણો કરો.' },
  ha3: { en: 'The side of a square with area A is √A.', hi: 'क्षेत्रफल A वाले वर्ग की भुजा √A होती है।', gu: 'ક્ષેત્રફળ A વાળા ચોરસની બાજુ √A હોય.' },
  hr1: { en: 'The relationship between c² and a² does not change.', hi: 'c² और a² का संबंध नहीं बदलता।', gu: 'c² અને a² વચ્ચેનો સંબંધ બદલાતો નથી.' },
  hr2: { en: 'If c² is 72, then 2a² is 72.', hi: 'यदि c² 72 है, तो 2a² भी 72 है।', gu: 'જો c² 72 હોય, તો 2a² પણ 72 છે.' },
  hr3: { en: 'Divide 72 by 2 to get a².', hi: 'a² पाने के लिए 72 को 2 से भाग दो।', gu: 'a² મેળવવા 72 ને 2 વડે ભાગો.' },
  hq1: { en: 'The diagonal of the square is the hypotenuse of a triangle with two equal sides.', hi: 'वर्ग का विकर्ण उस त्रिभुज का कर्ण है जिसकी दो भुजाएँ बराबर हैं।', gu: 'ચોરસનો વિકર્ણ એ ત્રિકોણનો કર્ણ છે જેની બે બાજુ સરખી છે.' },
  hq3: { en: 'Square 5 first, then double it.', hi: 'पहले 5 का वर्ग करो, फिर उसे दुगुना करो।', gu: 'પહેલાં 5 નો વર્ગ કરો, પછી તેને બમણો કરો.' },
  hnone: { en: 'Press Next to continue.', hi: 'आगे बढ़ने के लिए अगला दबाओ।', gu: 'આગળ વધવા માટે આગળ દબાવો.' },
  step1: { en: '{n} step', hi: '{n} कदम', gu: '{n} પગલું' },
  stepN: { en: '{n} steps', hi: '{n} कदम', gu: '{n} પગલાં' },
  left: { en: 'left', hi: 'बाईं ओर', gu: 'ડાબી તરફ' },
  right: { en: 'right', hi: 'दाईं ओर', gu: 'જમણી તરફ' },
  up: { en: 'up', hi: 'ऊपर', gu: 'ઉપર' },
  down: { en: 'down', hi: 'नीचे', gu: 'નીચે' },
  // questions
  between: { en: '{a} and {b}', hi: '{a} और {b}', gu: '{a} અને {b}' },
  o_equal: { en: 'equal side', hi: 'बराबर भुजा', gu: 'સરખી બાજુ' },
  o_hyp: { en: 'hypotenuse', hi: 'कर्ण', gu: 'કર્ણ' },
  o_height: { en: 'height', hi: 'ऊँचाई', gu: 'ઊંચાઈ' },
  qc1: { en: 'Each half of your first square is a triangle with two equal sides. What is the diagonal called in that triangle?', hi: 'तुम्हारे पहले वर्ग का हर आधा हिस्सा दो बराबर भुजाओं वाला त्रिभुज है। उस त्रिभुज में विकर्ण को क्या कहते हैं?', gu: 'તમારા પહેલા ચોરસનો દરેક અડધો ભાગ બે સરખી બાજુવાળો ત્રિકોણ છે. તે ત્રિકોણમાં વિકર્ણને શું કહેવાય?' },
  wc1: { en: 'The diagonal is the longest side, opposite the right angle: the hypotenuse.', hi: 'विकर्ण सबसे लंबी भुजा है, जो समकोण के सामने होती है: कर्ण।', gu: 'વિકર્ણ સૌથી લાંબી બાજુ છે, જે કાટખૂણાની સામે હોય છે: કર્ણ.' },
  qc2: { en: 'Your first square is 2 of these triangles. How many of them make the big square?', hi: 'तुम्हारा पहला वर्ग इन त्रिभुजों में से 2 से बना है। बड़े वर्ग में ऐसे कितने त्रिभुज हैं?', gu: 'તમારો પહેલો ચોરસ આ ત્રિકોણોમાંથી 2 થી બનેલો છે. મોટો ચોરસ એવા કેટલા ત્રિકોણથી બને છે?' },
  phTri: { en: 'triangles = ?', hi: 'त्रिभुज = ?', gu: 'ત્રિકોણ = ?' },
  wc2: { en: 'The dashed lines cut the big square into 4 triangles, each the same as half of your first square.', hi: 'बिंदीदार रेखाएँ बड़े वर्ग को 4 त्रिभुजों में काटती हैं, हर एक तुम्हारे पहले वर्ग के आधे के बराबर है।', gu: 'ટપકાંવાળી રેખાઓ મોટા ચોરસને 4 ત્રિકોણમાં કાપે છે, દરેક તમારા પહેલા ચોરસના અડધા જેટલો છે.' },
  qc3: { en: 'Complete: c² = ___ × a²', hi: 'पूरा करो: c² = ___ × a²', gu: 'પૂરું કરો: c² = ___ × a²' },
  wc3: { en: 'The first square is 2 triangles and the big square is 4 triangles, so c² = 2 × a².', hi: 'पहला वर्ग 2 त्रिभुज और बड़ा वर्ग 4 त्रिभुज है, इसलिए c² = 2 × a²।', gu: 'પહેલો ચોરસ 2 ત્રિકોણ અને મોટો ચોરસ 4 ત્રિકોણ છે, તેથી c² = 2 × a².' },
  qc4: { en: 'Here a = 2, so a² = 4. What is c², the area of the big square?', hi: 'यहाँ a = 2 है, इसलिए a² = 4। c², यानी बड़े वर्ग का क्षेत्रफल, क्या है?', gu: 'અહીં a = 2 છે, તેથી a² = 4. c², એટલે કે મોટા ચોરસનું ક્ષેત્રફળ, કેટલું છે?' },
  wc4: { en: 'c² = 2 × 4 = 8', hi: 'c² = 2 × 4 = 8', gu: 'c² = 2 × 4 = 8' },
  qc5: { en: 'The big square has area 8 and its side is the hypotenuse c. So c is…', hi: 'बड़े वर्ग का क्षेत्रफल 8 है और उसकी भुजा कर्ण c है। तो c बराबर है…', gu: 'મોટા ચોરસનું ક્ષેત્રફળ 8 છે અને તેની બાજુ કર્ણ c છે. તો c બરાબર છે…' },
  wc5: { en: 'A square with area 8 has side √8, so c = √8.', hi: 'क्षेत्रफल 8 वाले वर्ग की भुजा √8 होती है, इसलिए c = √8।', gu: 'ક્ષેત્રફળ 8 વાળા ચોરસની બાજુ √8 હોય, તેથી c = √8.' },
  qa1: { en: 'Your new square has side 1. Find c².', hi: 'तुम्हारे नए वर्ग की भुजा 1 है। c² ज्ञात करो।', gu: 'તમારા નવા ચોરસની બાજુ 1 છે. c² શોધો.' },
  wa1: { en: 'c² = 2 × 1² = 2', hi: 'c² = 2 × 1² = 2', gu: 'c² = 2 × 1² = 2' },
  qa2: { en: 'So the hypotenuse c is…', hi: 'तो कर्ण c है…', gu: 'તો કર્ણ c છે…' },
  wa2: { en: 'The big square has area 2, so its side is √2. c = √2.', hi: 'बड़े वर्ग का क्षेत्रफल 2 है, इसलिए उसकी भुजा √2 है। c = √2।', gu: 'મોટા ચોરસનું ક્ષેત્રફળ 2 છે, તેથી તેની બાજુ √2 છે. c = √2.' },
  qa3: { en: 'Between which two whole numbers does √2 lie?', hi: '√2 किन दो पूर्ण संख्याओं के बीच में है?', gu: '√2 કઈ બે પૂર્ણ સંખ્યાઓ વચ્ચે આવે છે?' },
  wa3: { en: '1² = 1 and 2² = 4. Since 2 is between 1 and 4, 1 < √2 < 2.', hi: '1² = 1 और 2² = 4। चूँकि 2, 1 और 4 के बीच है, 1 < √2 < 2।', gu: '1² = 1 અને 2² = 4. 2 એ 1 અને 4 ની વચ્ચે છે, તેથી 1 < √2 < 2.' },
  qa4: { en: 'Now imagine a = 12. Find c².', hi: 'अब मान लो a = 12। c² ज्ञात करो।', gu: 'હવે ધારો કે a = 12. c² શોધો.' },
  wa4: { en: 'c² = 2 × 12² = 2 × 144 = 288', hi: 'c² = 2 × 12² = 2 × 144 = 288', gu: 'c² = 2 × 12² = 2 × 144 = 288' },
  qa5: { en: 'Between which two whole numbers does c lie?', hi: 'c किन दो पूर्ण संख्याओं के बीच में है?', gu: 'c કઈ બે પૂર્ણ સંખ્યાઓ વચ્ચે આવે છે?' },
  wa5: { en: '16² = 256 and 17² = 289. Since 288 is between them, 16 < c < 17.', hi: '16² = 256 और 17² = 289। चूँकि 288 इनके बीच है, 16 < c < 17।', gu: '16² = 256 અને 17² = 289. 288 તેમની વચ્ચે છે, તેથી 16 < c < 17.' },
  qr1: { en: 'The hypotenuse is c = √72. Which relationship links the equal side a and c?', hi: 'कर्ण c = √72 है। बराबर भुजा a और c को कौन-सा संबंध जोड़ता है?', gu: 'કર્ણ c = √72 છે. સરખી બાજુ a અને c ને કયો સંબંધ જોડે છે?' },
  wr1: { en: 'For an isosceles right triangle, c² = 2a².', hi: 'समद्विबाहु समकोण त्रिभुज के लिए c² = 2a²।', gu: 'સમદ્વિબાજુ કાટકોણ ત્રિકોણ માટે c² = 2a².' },
  qr2: { en: 'c² = 72. What is a²?', hi: 'c² = 72 है। a² क्या है?', gu: 'c² = 72 છે. a² શું છે?' },
  wr2: { en: '2a² = 72, so a² = 72 ÷ 2 = 36.', hi: '2a² = 72, इसलिए a² = 72 ÷ 2 = 36।', gu: '2a² = 72, તેથી a² = 72 ÷ 2 = 36.' },
  qr3: { en: 'What is the length of each equal side a?', hi: 'हर बराबर भुजा a की लंबाई क्या है?', gu: 'દરેક સરખી બાજુ a ની લંબાઈ કેટલી છે?' },
  wr3: { en: 'a² = 36, so a = 6.', hi: 'a² = 36, इसलिए a = 6।', gu: 'a² = 36, તેથી a = 6.' },
  qs1: { en: 'A square has side 5 cm. Its diagonal is the hypotenuse of a triangle with two equal sides of 5 cm. Find c².', hi: 'एक वर्ग की भुजा 5 cm है। उसका विकर्ण उस त्रिभुज का कर्ण है जिसकी दो बराबर भुजाएँ 5 cm हैं। c² ज्ञात करो।', gu: 'એક ચોરસની બાજુ 5 cm છે. તેનો વિકર્ણ એ ત્રિકોણનો કર્ણ છે જેની બે સરખી બાજુ 5 cm છે. c² શોધો.' },
  ws1: { en: 'c² = 2 × 5² = 2 × 25 = 50', hi: 'c² = 2 × 5² = 2 × 25 = 50', gu: 'c² = 2 × 5² = 2 × 25 = 50' },
  qs2: { en: 'So the diagonal c is…', hi: 'तो विकर्ण c है…', gu: 'તો વિકર્ણ c છે…' },
  ws2: { en: 'c² = 50, so c = √50 cm.', hi: 'c² = 50, इसलिए c = √50 cm।', gu: 'c² = 50, તેથી c = √50 cm.' },
  qs3: { en: 'Between which two whole numbers is √50?', hi: '√50 किन दो पूर्ण संख्याओं के बीच है?', gu: '√50 કઈ બે પૂર્ણ સંખ્યાઓ વચ્ચે છે?' },
  ws3: { en: '7² = 49 and 8² = 64, and 50 is just above 49.', hi: '7² = 49 और 8² = 64, और 50, 49 से थोड़ा ही ऊपर है।', gu: '7² = 49 અને 8² = 64, અને 50 એ 49 કરતાં થોડું જ વધારે છે.' },
  qs4: { en: 'Estimate √50 to one decimal place.', hi: '√50 का एक दशमलव स्थान तक अनुमान लगाओ।', gu: '√50 નો એક દશાંશ સ્થાન સુધી અંદાજ કાઢો.' },
  phAbout: { en: 'about …', hi: 'लगभग …', gu: 'લગભગ …' },
  ws4: { en: '√50 ≈ 7.07, so about 7.1 cm.', hi: '√50 ≈ 7.07, इसलिए लगभग 7.1 cm।', gu: '√50 ≈ 7.07, તેથી લગભગ 7.1 cm.' },
  // board
  b_grid: { en: 'You will build on this grid of dots', hi: 'तुम इस बिंदुओं की जाली पर बनाओगे', gu: 'તમે ટપકાંની આ જાળી પર બનાવશો' },
  b_diag: { en: 'The diagonal of a square', hi: 'वर्ग का विकर्ण', gu: 'ચોરસનો વિકર્ણ' },
  b_hyp: { en: 'Hypotenuse c = √72', hi: 'कर्ण c = √72', gu: 'કર્ણ c = √72' },
  b_rule: { en: 'For an isosceles right triangle, c² = 2a²', hi: 'समद्विबाहु समकोण त्रिभुज के लिए c² = 2a²', gu: 'સમદ્વિબાજુ કાટકોણ ત્રિકોણ માટે c² = 2a²' },
  b_now: { en: 'Now: c² = 72, so a² = ?', hi: 'अब: c² = 72, तो a² = ?', gu: 'હવે: c² = 72, તો a² = ?' },
  b_sq5: { en: 'A square with side 5 cm: c² = ?', hi: '5 cm भुजा वाला वर्ग: c² = ?', gu: 'બાજુ 5 cm વાળો ચોરસ: c² = ?' },
  // celebration card
  c_title: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  c_sub: { en: 'You found the rule c² = 2a²', hi: 'तुमने नियम c² = 2a² खोज लिया', gu: 'તમે નિયમ c² = 2a² શોધી કાઢ્યો' },
  c_msg: { en: 'You built the squares yourself, and the square on the diagonal was always double the first square.', hi: 'तुमने वर्ग खुद बनाए, और विकर्ण पर बना वर्ग हमेशा पहले वर्ग का दुगुना था।', gu: 'તમે ચોરસ જાતે બનાવ્યા, અને વિકર્ણ પરનો ચોરસ હંમેશાં પહેલા ચોરસ કરતાં બમણો હતો.' },
  c_r1: { en: 'You predicted “{p}” and built two squares: c² : a² stayed 2', hi: 'तुमने “{p}” का अनुमान लगाया और दो वर्ग बनाए: c² : a² हमेशा 2 रहा', gu: 'તમે “{p}” નું અનુમાન કર્યું અને બે ચોરસ બનાવ્યા: c² : a² હંમેશાં 2 રહ્યો' },
  c_r2: { en: 'a = 12 gives c² = 2 × 144 = 288, so 16 < c < 17', hi: 'a = 12 से c² = 2 × 144 = 288 मिलता है, इसलिए 16 < c < 17', gu: 'a = 12 થી c² = 2 × 144 = 288 મળે, તેથી 16 < c < 17' },
  c_r3: { en: 'c = √72 gives a² = 36, so each equal side is 6', hi: 'c = √72 से a² = 36 मिलता है, इसलिए हर बराबर भुजा 6 है', gu: 'c = √72 થી a² = 36 મળે, તેથી દરેક સરખી બાજુ 6 છે' },
  c_r4: { en: 'Diagonal of a 5 cm square: c² = 50, c = √50 ≈ 7.1 cm', hi: '5 cm वाले वर्ग का विकर्ण: c² = 50, c = √50 ≈ 7.1 cm', gu: '5 cm વાળા ચોરસનો વિકર્ણ: c² = 50, c = √50 ≈ 7.1 cm' },
  c_tag: { en: 'For an isosceles right triangle, c² = 2a².', hi: 'समद्विबाहु समकोण त्रिभुज के लिए c² = 2a²।', gu: 'સમદ્વિબાજુ કાટકોણ ત્રિકોણ માટે c² = 2a².' },
};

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
  const cues: Record<string, (a?: number) => void> = {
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
    cue: (n: string, a?: number) => {
      try {
        if (cues[n]) cues[n](a);
      } catch {}
    },
    set: (v: boolean) => {
      on = !!v;
    },
  };
})();

// ---------- content ----------
type P = { x: number; y: number };
type Con = { a: number; ph: 'sq' | 'diag' | 'big' | 'done'; sel: P[]; sq: P[] | null; diag: P[] | null; big: P[] | null };
type Msg = { key: string; vars?: Record<string, any> };
type Fb = { kind: string; key: string; vars?: Record<string, any> } | null;
type Q = { t: 'mcq' | 'num'; p: string; o?: Msg[]; a?: number; lo?: number; hi?: number; ph?: string; work: string };
type St = {
  stage: string; pred: string | null; con: Con | null; cons: Record<string, Con>; qi: number; att: number;
  solved: Record<string, string>; hintN: number; fb: Fb; work: string | null; typed: string; wrongOpts: Record<number, number>;
  hCount: number; wrongTotal: number;
};
const ORDER = ['predict', 'build', 'compare', 'again', 'rev', 'sq', 'final'];
const STEPS = ['predict', 'build', 'compare', 'again', 'rev', 'sq'];
const BUILD_A: Record<string, number> = { build: 2, again: 1 };
const G = 6; // dots run 0..G in both directions
const raw = (key: string): Msg => ({ key });
const bt = (a: number, b: number): Msg => ({ key: 'between', vars: { a, b } });
const QS: Record<string, Q[]> = {
  compare: [
    { t: 'mcq', p: 'qc1', o: [raw('o_equal'), raw('o_hyp'), raw('o_height')], a: 1, work: 'wc1' },
    { t: 'num', p: 'qc2', a: 4, ph: 'phTri', work: 'wc2' },
    { t: 'num', p: 'qc3', a: 2, ph: '?', work: 'wc3' },
    { t: 'num', p: 'qc4', a: 8, ph: 'c² = ?', work: 'wc4' },
    { t: 'mcq', p: 'qc5', o: [raw('√8'), raw('8'), raw('4')], a: 0, work: 'wc5' },
  ],
  again: [
    { t: 'num', p: 'qa1', a: 2, ph: 'c² = ?', work: 'wa1' },
    { t: 'mcq', p: 'qa2', o: [raw('√2'), raw('2'), raw('1')], a: 0, work: 'wa2' },
    { t: 'mcq', p: 'qa3', o: [bt(0, 1), bt(1, 2), bt(2, 3)], a: 1, work: 'wa3' },
    { t: 'num', p: 'qa4', a: 288, ph: 'c² = ?', work: 'wa4' },
    { t: 'mcq', p: 'qa5', o: [bt(15, 16), bt(16, 17), bt(17, 18)], a: 1, work: 'wa5' },
  ],
  rev: [
    { t: 'mcq', p: 'qr1', o: [raw('c² = a²'), raw('c² = 2a²'), raw('c = 2a'), raw('c² = a² + 2')], a: 1, work: 'wr1' },
    { t: 'num', p: 'qr2', a: 36, ph: 'a² = ?', work: 'wr2' },
    { t: 'num', p: 'qr3', a: 6, ph: 'a = ?', work: 'wr3' },
  ],
  sq: [
    { t: 'num', p: 'qs1', a: 50, ph: 'c² = ?', work: 'ws1' },
    { t: 'mcq', p: 'qs2', o: [raw('√50 cm'), raw('25 cm'), raw('10 cm')], a: 0, work: 'ws2' },
    { t: 'mcq', p: 'qs3', o: [bt(6, 7), bt(7, 8), bt(8, 9)], a: 1, work: 'ws3' },
    { t: 'num', p: 'qs4', lo: 6.97, hi: 7.17, ph: 'phAbout', work: 'ws4' },
  ],
};
const stepsV = (n: number) => ({ k: n === 1 ? 'step1' : 'stepN', v: { n } });
const M = (...keys: string[]): Msg[] => keys.map((key) => ({ key }));
const HINTS: Record<string, Msg[] | ((c: Con) => Msg[])> = {
  predict: M('hp1', 'hp2', 'hp3'),
  con_sq: (c) => [{ key: 'hs1' }, { key: 'hs2', vars: { s: stepsV(c.a) } }, { key: 'hs3', vars: { s: stepsV(c.a) } }],
  con_diag: M('hd1', 'hd2', 'hd3'),
  con_big: (c) => {
    const o = sideOpts(c)[0];
    const h: Msg[] = M('hb1', 'hb2');
    if (o) h.push({ key: 'hb3', vars: { sx: stepsV(Math.abs(o.n.x)), dx: { k: o.n.x < 0 ? 'left' : 'right' }, sy: stepsV(Math.abs(o.n.y)), dy: { k: o.n.y < 0 ? 'down' : 'up' } } });
    return h;
  },
  build: M('hbuilt'),
  compare: M('hc1', 'hc2', 'hc3'),
  again: M('ha1', 'ha2', 'ha3'),
  rev: M('hr1', 'hr2', 'hr3'),
  sq: M('hq1', 'ha1', 'hq3'),
};

// ---------- model helpers ----------
const fresh = (): St => ({ stage: 'predict', pred: null, con: null, cons: {}, qi: 0, att: 0, solved: {}, hintN: 0, fb: null, work: null, typed: '', wrongOpts: {}, hCount: 0, wrongTotal: 0 });
const newCon = (a: number): Con => ({ a, ph: 'sq', sel: [], sq: null, diag: null, big: null });
const stageIdx = (s: St) => ORDER.indexOf(s.stage);
const grpOf = (s: St) => Math.min(6, stageIdx(s) + 1);
const isBuildS = (s: St) => s.stage === 'build' || s.stage === 'again';
const builtS = (s: St) => !!(s.con && s.con.ph === 'done');
const qsOf = (s: St): Q[] => (s.stage === 'again' && !builtS(s) ? [] : QS[s.stage] || []);
const qOf = (s: St): Q | undefined => qsOf(s)[s.qi];
const canNextS = (s: St) => {
  if (s.stage === 'predict') return s.pred != null;
  if (s.stage === 'final') return false;
  if (isBuildS(s) && !builtS(s)) return false;
  return s.qi >= qsOf(s).length;
};
const pt = (p: P) => [p.x, p.y];
const idx = (list: P[], p: P) => {
  for (let i = 0; i < list.length; i++) if (list[i].x === p.x && list[i].y === p.y) return i;
  return -1;
};
const inLat = (p: P) => p.x >= 0 && p.x <= G && p.y >= 0 && p.y <= G;
const isSquare = (pts: P[], a: number) => {
  const xs: number[] = [];
  const ys: number[] = [];
  pts.forEach((p) => {
    if (xs.indexOf(p.x) < 0) xs.push(p.x);
    if (ys.indexOf(p.y) < 0) ys.push(p.y);
  });
  if (xs.length !== 2 || ys.length !== 2 || Math.abs(xs[0] - xs[1]) !== a || Math.abs(ys[0] - ys[1]) !== a) return false;
  return xs.every((x) => ys.every((y) => idx(pts, { x, y }) >= 0));
};
// the square on the diagonal can stand on either side of it: keep the sides that fit the grid
function sideOpts(c: Con) {
  const Pp = c.diag![0];
  const Qq = c.diag![1];
  const dx = Qq.x - Pp.x;
  const dy = Qq.y - Pp.y;
  const out: { n: P; pts: P[] }[] = [];
  [[-dy, dx], [dy, -dx]].forEach((n) => {
    const A = { x: Pp.x + n[0], y: Pp.y + n[1] };
    const B = { x: Qq.x + n[0], y: Qq.y + n[1] };
    if (inLat(A) && inLat(B)) out.push({ n: { x: n[0], y: n[1] }, pts: [A, B] });
  });
  return out;
}

// ---------- drawing (px space: the viewBox is the measured board size / gain) ----------
type TT = { s: number; x0: number; y0: number };
const frameT = (W: number, H: number): TT => {
  const top = 34;
  const areaH = H - top - 12;
  const s = Math.min((W - 40) / G, areaH / G);
  return { s, x0: (W - G * s) / 2, y0: top + areaH / 2 + (G * s) / 2 };
};
const pxOf = (T: TT, x: number, y: number): P => ({ x: T.x0 + x * T.s, y: T.y0 - y * T.s });
const Lp = (T: TT, pts: P[]) => pts.map((p) => pxOf(T, p.x, p.y));
const txt = (k: any, x: number, y: number, s: string, o?: { px?: number; w?: number; c?: string; a?: string }) => {
  o = o || {};
  return (
    <text key={k} x={x.toFixed(1)} y={y.toFixed(1)} fontSize={o.px || 14} fontWeight={o.w || 700} fill={o.c || '#1E2040'} textAnchor={(o.a || 'middle') as any} dominantBaseline="central" style={{ paintOrder: 'stroke', stroke: '#fff', strokeWidth: '3px' }}>
      {s}
    </text>
  );
};
const poly = (k: any, pts: P[], fill: string, stroke: string, w: number, op?: string) => (
  <polygon key={k} points={pts.map((p) => p.x.toFixed(1) + ',' + p.y.toFixed(1)).join(' ')} fill={fill} stroke={stroke} strokeWidth={w || 3} strokeLinejoin="round" fillOpacity={op} />
);
const gridDots = (T: TT) => {
  const h: any[] = [];
  for (let y = 0; y <= G; y++)
    for (let x = 0; x <= G; x++) {
      const p = pxOf(T, x, y);
      h.push(<circle key={'g' + x + '_' + y} cx={p.x.toFixed(1)} cy={p.y.toFixed(1)} r="4.5" fill="#9EA3C4" />);
    }
  return h;
};
const cornersOf = (c: Con): P[] => {
  const xs = c.sq!.map((p) => p.x);
  const ys = c.sq!.map((p) => p.y);
  const x0 = Math.min.apply(null, xs);
  const x1 = Math.max.apply(null, xs);
  const y0 = Math.min.apply(null, ys);
  const y1 = Math.max.apply(null, ys);
  return [{ x: x0, y: y0 }, { x: x1, y: y0 }, { x: x1, y: y1 }, { x: x0, y: y1 }];
};
function drawCon(T: TT, c: Con, cut?: boolean) {
  const h: any[] = [];
  let K: P[] | null = null;
  let lab: P | null = null;
  if (c.big) h.push(poly('big', Lp(T, c.big), '#FFD6B8', '#F08A45', 3, '.8'));
  if (c.sq) {
    K = cornersOf(c);
    if (c.diag) {
      const up = (c.diag[0].x - c.diag[1].x) * (c.diag[0].y - c.diag[1].y) > 0;
      const T1 = up ? [K[0], K[1], K[2]] : [K[1], K[2], K[3]];
      const T2 = up ? [K[0], K[2], K[3]] : [K[1], K[3], K[0]];
      const d0 = pxOf(T, c.diag[0].x, c.diag[0].y);
      const d1 = pxOf(T, c.diag[1].x, c.diag[1].y);
      h.push(poly('t1', Lp(T, T1), '#FFEBDC', '#FF7212', 3, '.9'));
      h.push(poly('t2', Lp(T, T2), '#CFD0F6', '#6E71D8', 3, '.75'));
      h.push(<line key="dg" x1={d0.x.toFixed(1)} y1={d0.y.toFixed(1)} x2={d1.x.toFixed(1)} y2={d1.y.toFixed(1)} stroke="#B04A00" strokeWidth="4" strokeDasharray="9 6" />);
      lab = { x: (T2[0].x + T2[1].x + T2[2].x) / 3, y: (T2[0].y + T2[1].y + T2[2].y) / 3 };
    } else {
      h.push(poly('sq', Lp(T, K), '#CFD0F6', '#6E71D8', 3, '.75'));
      lab = { x: (K[0].x + K[2].x) / 2, y: (K[0].y + K[2].y) / 2 };
    }
  }
  if (cut && c.big) {
    const b = c.big;
    const Mid = { x: (b[0].x + b[2].x) / 2, y: (b[0].y + b[2].y) / 2 };
    const pm = pxOf(T, Mid.x, Mid.y);
    h.push(poly('cut', Lp(T, [b[0], b[1], Mid]), '#FFEBDC', '#FF7212', 3, '.9'));
    b.forEach((v, i) => {
      const pv = pxOf(T, v.x, v.y);
      h.push(<line key={'cl' + i} x1={pm.x.toFixed(1)} y1={pm.y.toFixed(1)} x2={pv.x.toFixed(1)} y2={pv.y.toFixed(1)} stroke="#B04A00" strokeWidth="2" strokeDasharray="6 5" />);
    });
  }
  h.push(...gridDots(T));
  c.sel.forEach((p, i) => {
    const q2 = pxOf(T, p.x, p.y);
    h.push(<circle key={'s' + i} cx={q2.x.toFixed(1)} cy={q2.y.toFixed(1)} r="10" fill="#FF7212" stroke="#fff" strokeWidth="3" />);
  });
  if (c.ph === 'big') c.diag!.forEach((p, i) => {
    const q2 = pxOf(T, p.x, p.y);
    h.push(<circle key={'d' + i} cx={q2.x.toFixed(1)} cy={q2.y.toFixed(1)} r="7" fill="#B04A00" stroke="#fff" strokeWidth="2" />);
  });
  if (K && c.a * T.s >= 60) {
    const pl = pxOf(T, lab!.x, lab!.y);
    h.push(txt('a2', pl.x, pl.y, 'a²', { px: Math.min(18, Math.max(13, c.a * T.s * 0.28)), c: '#3A3DB0' }));
  }
  if (c.big) {
    const n = { x: c.big[2].x - c.big[1].x, y: c.big[2].y - c.big[1].y };
    const pc = pxOf(T, (c.diag![0].x + c.diag![1].x) / 2 + 0.8 * n.x, (c.diag![0].y + c.diag![1].y) / 2 + 0.8 * n.y);
    h.push(txt('c2', pc.x, pc.y, 'c²', { px: 15, c: '#B04A00' }));
  }
  return h;
}

function Tool(props: any) {
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  useEffect(() => { setLangState(normLang(props.lang)); }, [props.lang]);
  const t = (key: string, vars?: Record<string, any>): string => {
    const e = TX[key];
    let s = e ? e[lang] || e.en : key;
    if (vars) for (const k of Object.keys(vars)) {
      const v = vars[k];
      s = s.split('{' + k + '}').join(String(v && typeof v === 'object' && 'k' in v ? t(v.k, v.v) : v));
    }
    return s;
  };
  const rich = (s: string) => s.split('**').map((p, i) => (i % 2 ? <b key={i}>{p}</b> : p));
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);

  // The model is one mutable object (as the HTML's `st`); `bump` re-renders it.
  const S = useRef<St>(fresh());
  const screenRef = useRef<'start' | 'app'>('start');
  const finishedRef = useRef(false);
  const celebRef = useRef(false);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [celebOpen, setCelebOpenState] = useState(false);
  const setCeleb = (v: boolean) => { celebRef.current = v; setCelebOpenState(v); };
  const [sound, setSound] = useState(true);
  const focusTimer = useRef<any>(null);
  const boardRef = useRef<SVGSVGElement | null>(null);
  const [bd, setBd] = useState({ w: 0, h: 0 });
  const soundOn = sound;

  useEffect(() => { Snd.set(sound && !props.muted); }, [sound, props.muted]);
  useEffect(() => () => { clearTimeout(focusTimer.current); }, []);
  // the board svg is sized in px space from its own element (the HTML's layout()): viewBox = clientWidth/g x clientHeight/g
  useEffect(() => {
    const el = boardRef.current;
    if (!el) return;
    const read = () => setBd((b) => (b.w === el.clientWidth && b.h === el.clientHeight ? b : { w: el.clientWidth, h: el.clientHeight }));
    read();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(read);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  const vbW = bd.w ? Math.max(200, bd.w / F.g) : 1000;
  const vbH = bd.h ? Math.max(150, bd.h / F.g) : 520;
  const T = frameT(vbW, vbH);
  const Tref = useRef<TT>(T);
  Tref.current = T;

  const snapshot = () => {
    const s = S.current;
    const c = s.con;
    const on = isBuildS(s) && c;
    return {
      toolId: TOOL_ID,
      screen: screenRef.current,
      stage: s.stage,
      finished: finishedRef.current,
      prediction: s.pred,
      construction: on ? { a: c!.a, phase: c!.ph, tapped: c!.sel.map(pt), square: c!.sq ? c!.sq.map(pt) : null, diagonal: c!.diag ? c!.diag.map(pt) : null, bigSquare: c!.big ? c!.big.map(pt) : null } : null,
      question: s.qi,
      questions: qsOf(s).length,
      canNext: screenRef.current === 'app' ? canNextS(s) : false,
      hintsUsed: s.hCount,
      lang,
    };
  };
  const render = () => {
    bump();
    emit({ type: 'state', state: snapshot() });
  };
  const ev = (name: string, detail: any = {}) => emit({ type: 'event', name, detail });
  const note = (kind: string, key: string, vars?: Record<string, any>) => {
    S.current.fb = { kind, key, vars };
    render();
  };

  // ---------- construction: the student taps dots; nothing is pre-drawn ----------
  const conEvent = (part: string) => ev('constructed', { stage: S.current.stage, part });
  const finishSq = (c: Con) => {
    const s = S.current;
    if (isSquare(c.sel, c.a)) {
      c.sq = c.sel; c.sel = []; c.ph = 'diag'; s.hintN = 0; Snd.cue('good'); conEvent('square');
      note('good', 'm_sqok', { a: c.a, b: c.a * c.a });
      return true;
    }
    c.sel = []; s.wrongTotal++; Snd.cue('bad');
    note('warn', 'm_sqbad', { a: c.a });
    return false;
  };
  const finishDiag = (c: Con) => {
    const s = S.current;
    const u = c.sel[0];
    const v = c.sel[1];
    if (Math.abs(u.x - v.x) !== c.a || Math.abs(u.y - v.y) !== c.a) { c.sel = []; Snd.cue('bad'); note('warn', 'm_diagside'); return false; }
    c.diag = c.sel; c.sel = [];
    if (!sideOpts(c).length) { c.diag = null; Snd.cue('bad'); note('warn', 'm_noroom'); return false; }
    c.ph = 'big'; s.hintN = 0; Snd.cue('good'); conEvent('diagonal'); note('good', 'm_diagok');
    return true;
  };
  const finishBig = (c: Con) => {
    const s = S.current;
    const ok = sideOpts(c).filter((o) => idx(o.pts, c.sel[0]) >= 0 && idx(o.pts, c.sel[1]) >= 0)[0];
    if (!ok) { c.sel = []; Snd.cue('bad'); note('warn', 'm_bigbad'); return false; }
    c.big = [c.diag![0], c.diag![1], ok.pts[1], ok.pts[0]]; c.sel = []; c.ph = 'done'; s.cons[s.stage] = c; s.hintN = 0;
    Snd.cue('stage'); conEvent('big square'); note('good', 'm_bigok');
    return true;
  };
  const tapDot = (x: number, y: number): boolean => {
    const s = S.current;
    const c = s.con;
    const p = { x, y };
    if (screenRef.current !== 'app' || !isBuildS(s) || !c || c.ph === 'done' || !inLat(p) || x !== Math.round(x) || y !== Math.round(y)) return false;
    const i = idx(c.sel, p);
    if (i >= 0) { c.sel.splice(i, 1); Snd.cue('click'); s.fb = null; render(); return true; }
    if (c.ph === 'diag' && idx(c.sq!, p) < 0) { Snd.cue('bad'); note('info', 'm_tapcorner'); return false; }
    if (c.ph === 'big' && idx(c.diag!, p) >= 0) { Snd.cue('click'); note('info', 'm_diagends'); return false; }
    c.sel.push(p); Snd.cue('place'); s.fb = null;
    if (c.ph === 'sq') {
      if (c.sel.length < 4) { render(); return true; }
      return finishSq(c);
    }
    if (c.sel.length < 2) { render(); return true; }
    return c.ph === 'diag' ? finishDiag(c) : finishBig(c);
  };

  // ---------- actions ----------
  const answer = (val: any): boolean => {
    const s = S.current;
    const Qn = qOf(s);
    if (!Qn || screenRef.current !== 'app') return false;
    let ok: boolean;
    if (Qn.t === 'mcq') ok = val === Qn.a;
    else {
      const n = parseFloat(String(val).replace(',', '.'));
      if (String(val).trim() === '' || isNaN(n)) { Snd.cue('bad'); note('warn', 'm_typenum'); return false; }
      ok = Qn.a != null ? Math.abs(n - Qn.a) < 1e-9 : n >= (Qn.lo as number) && n <= (Qn.hi as number);
    }
    if (ok) {
      Snd.cue('good'); s.solved[s.stage + s.qi] = Qn.p; s.qi++; s.att = 0; s.wrongOpts = {}; s.typed = '';
      s.work = Qn.work || null; s.fb = { kind: 'good', key: 'm_correct' };
      if (s.qi >= qsOf(s).length) Snd.cue('stage');
      ev('answered', { stage: s.stage, q: s.qi, correct: true });
      render();
      return true;
    }
    s.att++; s.wrongTotal++; Snd.cue('bad');
    if (Qn.t === 'mcq') s.wrongOpts[val] = 1;
    s.work = null;
    if (s.att >= 2 && Qn.work) { s.work = Qn.work; s.fb = { kind: 'warn', key: 'm_working' }; }
    else s.fb = { kind: 'warn', key: Qn.t === 'mcq' ? 'm_tryopt' : 'm_tryagain' };
    ev('answered', { stage: s.stage, q: s.qi, correct: false });
    render();
    return false;
  };
  const check = (): boolean => {
    const s = S.current;
    if (screenRef.current !== 'app') return false;
    const Qn = qOf(s);
    if (s.stage === 'predict') { Snd.cue('click'); note('info', 'm_pickyn'); return true; }
    if (s.stage === 'final') return false;
    if (isBuildS(s) && !builtS(s)) { Snd.cue('click'); note('info', 'cp_' + s.con!.ph, { a: s.con!.a }); return true; }
    if (!Qn) { Snd.cue('click'); note('info', 'm_alldone'); return true; }
    if (Qn.t === 'mcq') { Snd.cue('click'); note('info', 'm_choose'); return true; }
    return answer(s.typed);
  };
  const predict = (v: string): boolean => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.stage !== 'predict') return false;
    Snd.cue('tap'); s.pred = v; s.fb = { kind: '', key: 'm_locked', vars: { p: { k: v === 'Yes' ? 'yes' : v === 'No' ? 'no' : v } } };
    ev('predicted', { answer: v });
    render();
    return true;
  };
  const hintFn = (): boolean => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.stage === 'final') return false;
    let Hh: any = HINTS[isBuildS(s) && !builtS(s) ? 'con_' + s.con!.ph : s.stage] || M('hnone');
    if (typeof Hh === 'function') Hh = Hh(s.con);
    const i = Math.min(s.hintN, Hh.length - 1);
    Snd.cue('hint'); s.hCount++; s.hintN++; s.fb = { kind: 'hint', key: Hh[i].key, vars: Hh[i].vars };
    render();
    return true;
  };
  const next = (): boolean => {
    const s = S.current;
    if (screenRef.current !== 'app' || !canNextS(s)) return false;
    Snd.cue(s.stage === 'sq' ? 'stage' : 'click');
    s.stage = ORDER[stageIdx(s) + 1]; s.qi = 0; s.att = 0; s.hintN = 0; s.fb = null; s.work = null; s.typed = ''; s.wrongOpts = {};
    if (BUILD_A[s.stage]) s.con = newCon(BUILD_A[s.stage]);
    if (s.stage === 'compare') s.fb = { kind: 'good', key: 'm_predicted', vars: { p: { k: s.pred === 'Yes' ? 'yes' : s.pred === 'No' ? 'no' : s.pred } } };
    ev('stage_changed', { stage: s.stage });
    render();
    return true;
  };
  const start = (): boolean => {
    if (screenRef.current !== 'start') return false;
    Snd.cue('start'); S.current = fresh(); finishedRef.current = false; screenRef.current = 'app';
    ev('started', {});
    render();
    return true;
  };
  const reset = (): boolean => {
    setCeleb(false); Snd.cue('reset'); S.current = fresh(); finishedRef.current = false; screenRef.current = 'start';
    render();
    return true;
  };
  const openCeleb = (): boolean => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.stage !== 'final' || finishedRef.current) return false;
    setCeleb(true); Snd.cue('finish');
    ev('celebration_opened', {});
    clearTimeout(focusTimer.current);
    focusTimer.current = setTimeout(() => { const b = document.getElementById('celebFinish'); if (b) b.focus(); }, 50);
    bump();
    return true;
  };
  const finish = (): boolean => {
    const s = S.current;
    if (screenRef.current !== 'app' || s.stage !== 'final' || finishedRef.current) return false;
    finishedRef.current = true; Snd.cue('good'); setCeleb(false);
    ev('finished', {
      doneId: DONE_ID, evaluated: false,
      interactions: { prediction: s.pred, squaresBuilt: Object.keys(s.cons).length, wrongAnswers: s.wrongTotal, hintsUsed: s.hCount },
      learned: ['In an isosceles right triangle with equal sides a and hypotenuse c, c² = 2a² for every size.', 'The diagonal of a square with side 5 cm is √50 cm, about 7.1 cm.'],
    });
    render();
    return true;
  };

  // ---------- agent control ----------
  const api: Record<string, any> = {
    start, next, hint: hintFn, check, reset, predict, celebrate: openCeleb, finish,
    tap: (x: any, y: any) => tapDot(Number(x), Number(y)),
    answer: (v: any) => answer(v),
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
  useEffect(() => { emit({ type: 'state', state: snapRef.current() }); }, [lang]);
  // Enter in the answer box answers; Escape closes the celebration card
  const keyRef = useRef((e: KeyboardEvent) => {});
  keyRef.current = (e: KeyboardEvent) => {
    if (e.key === 'Enter' && (e.target as any)?.id === 'valIn') { e.preventDefault(); answer(S.current.typed); }
    if (e.key === 'Escape' && celebRef.current) setCeleb(false);
  };
  useEffect(() => {
    const h = (e: KeyboardEvent) => keyRef.current(e);
    document.addEventListener('keydown', h);
    return () => document.removeEventListener('keydown', h);
  }, []);

  const onAppClick = (e: React.MouseEvent) => {
    const b = (e.target as HTMLElement).closest('[data-action]') as HTMLElement | null;
    if (!b) return;
    if (b.getAttribute('aria-disabled') === 'true') return;
    const a = b.getAttribute('data-action');
    if (a === 'primary') { if (S.current.stage === 'final') openCeleb(); else next(); }
    else if (a === 'reset') reset();
    else if (a === 'hint') hintFn();
    else if (a === 'check') check();
    else if (a === 'pred') predict(b.getAttribute('data-v') as string);
    else if (a === 'mcq') answer(parseInt(b.getAttribute('data-v') as string, 10));
  };
  const onBoardDown = (e: React.PointerEvent<SVGSVGElement>) => {
    const s = S.current;
    const board = boardRef.current;
    if (screenRef.current !== 'app' || !isBuildS(s) || !board) return;
    const sp = board.createSVGPoint();
    sp.x = e.clientX; sp.y = e.clientY;
    const m = board.getScreenCTM();
    const p = m ? sp.matrixTransform(m.inverse()) : { x: 0, y: 0 };
    const TT0 = Tref.current;
    const i = Math.round((p.x - TT0.x0) / TT0.s);
    const j = Math.round((TT0.y0 - p.y) / TT0.s);
    const d = pxOf(TT0, i, j);
    if (Math.hypot(p.x - d.x, p.y - d.y) <= Math.max(18, 0.6 * TT0.s)) tapDot(i, j);
  };

  // ---------- render ----------
  const s = S.current;
  const screen = screenRef.current;
  const stage = s.stage;
  const c = s.con;
  const Qn = qOf(s);
  const finished = finishedRef.current;
  const can = canNextS(s);
  const gN = grpOf(s);
  const all = stage === 'final';
  const predLbl = s.pred === 'Yes' ? t('yes') : s.pred === 'No' ? t('no') : String(s.pred);

  // the board
  const scene: any[] = (() => {
    if (screen !== 'app') return [];
    if (stage === 'predict') return [...gridDots(T), txt('lbl', 30, 18, t('b_grid'), { px: 15, a: 'start' })];
    if (isBuildS(s)) return [...drawCon(T, c!), txt('lbl', 30, 18, 'a = ' + c!.a + (c!.sq ? '  ·  a² = ' + c!.a * c!.a : ''), { px: 15, a: 'start' })];
    if (stage === 'compare') {
      const b = s.cons.build;
      return [...drawCon(T, b, true), txt('lbl', 30, 18, 'a = ' + b.a + '  ·  a² = ' + b.a * b.a + (s.qi >= 4 ? '  ·  c² = ' + 2 * b.a * b.a : ''), { px: 15, a: 'start' })];
    }
    const cx = vbW / 2;
    const cy = vbH / 2 + 8;
    const fz = Math.min(20, Math.max(14, vbW / 24));
    const out: any[] = [txt('rule', cx, cy - fz * 2.6, 'c² = 2 × a²', { px: fz * 1.4, c: '#3A3DB0' })];
    [s.cons.build, s.cons.again].filter(Boolean).forEach((cc, i) => {
      out.push(txt('r' + i, cx, cy - fz * 0.9 + i * fz * 1.6, 'a = ' + cc.a + '   →   a² = ' + cc.a * cc.a + '   →   c² = ' + 2 * cc.a * cc.a, { px: fz }));
    });
    if (stage === 'rev') out.push(txt('now', cx, cy + fz * 2.6, t('b_now'), { px: fz, c: '#B04A00' }));
    if (stage === 'sq') out.push(txt('now', cx, cy + fz * 2.6, t('b_sq5'), { px: fz, c: '#B04A00' }));
    out.push(txt('lbl', 30, 18, stage === 'rev' ? t('b_hyp') : stage === 'sq' ? t('b_diag') : t('b_rule'), { px: stage === 'final' ? 16 : 15, a: 'start', c: stage === 'final' ? '#3A3DB0' : '#1E2040' }));
    return out;
  })();

  // the right panel
  const panelKids: any[] = [];
  panelKids.push(<div className="kick" key="kick">{t('kick', { n: gN, name: t('n_' + stage) })}</div>);
  panelKids.push(<h2 key="h2">{t('h_' + stage)}</h2>);
  if (stage === 'predict') {
    panelKids.push(<p className="prompt" key="pp">{t('predP')}</p>);
    panelKids.push(
      <div className="opts" key="po">
        {['Yes', 'No'].map((v) => (
          <button type="button" key={v} className={'opt' + (s.pred === v ? ' sel' : '')} data-action="pred" data-v={v}>{t(v === 'Yes' ? 'yes' : 'no')}</button>
        ))}
      </div>,
    );
  }
  if (isBuildS(s)) {
    if (!builtS(s)) {
      const N = c!.ph === 'sq' ? 4 : 2;
      panelKids.push(<p className="prompt" key="cp">{t('cp_' + c!.ph, { a: c!.a })}</p>);
      panelKids.push(
        <div className="dots" aria-label={t('dotsAria')} key="dots">
          {[0, 1, 2, 3].slice(0, N).map((i) => <i key={i} className={i < c!.sel.length ? 'on' : ''}></i>)}
          {t('dots', { k: c!.sel.length, n: N })}
        </div>,
      );
    } else if (!qsOf(s).length) panelKids.push(<p className="prompt" key="wb">{rich(t('wellBuilt'))}</p>);
  }
  if (stage === 'final') {
    panelKids.push(<p className="prompt" key="fr">{rich(t('ruleFinal'))}</p>);
    panelKids.push(<div className="read" key="rd"><div className="ratio"><span>c² ÷ a²</span><b>2</b></div></div>);
  }
  if (Qn) {
    panelKids.push(<p className="prompt" key="qp">{t(Qn.p)}</p>);
    if (Qn.t === 'mcq') {
      panelKids.push(
        <div className="opts" key="qo">
          {Qn.o!.map((o, i) => (
            <button type="button" key={i} className={'opt' + (s.wrongOpts[i] ? ' wrong' : '')} data-action="mcq" data-v={i} disabled={!!s.wrongOpts[i]}>{t(o.key, o.vars)}</button>
          ))}
        </div>,
      );
    }
    if (Qn.t === 'num') {
      panelKids.push(
        <div className="entry" key="qe">
          <input id="valIn" type="text" inputMode="decimal" autoComplete="off" aria-label={t('yourAnswer')} placeholder={t(Qn.ph || '')} value={s.typed} onChange={(e) => { S.current.typed = e.target.value; bump(); }} />
          <button className="btn accent" type="button" data-action="check">{t('check')}</button>
        </div>,
      );
    }
  } else if (qsOf(s).length) panelKids.push(<p className="prompt" key="aa">{rich(t('allAnswered'))}</p>);
  const done: string[] = [];
  Object.keys(s.solved).forEach((k) => { if (k.indexOf(stage) === 0) done.push(s.solved[k]); });
  if (done.length && !F.short) panelKids.push(<div className="done" key="dn">{done.slice(-2).map((d, i) => <div key={i}>{'\u2713 ' + t(d)}</div>)}</div>);
  if (s.work) panelKids.push(<div className="work" key="wk"><b>{t('working')}</b>{' ' + t(s.work)}</div>);
  if (s.fb) {
    const isHint = s.fb.kind === 'hint';
    panelKids.push(
      <div className={isHint ? 'hint' : 'fb ' + s.fb.kind} key="fb">
        {isHint ? <b>{t('hintLbl')}</b> : null}
        {(isHint ? ' ' : '') + t(s.fb.key, s.fb.vars)}
      </div>,
    );
  }
  const sig = [stage, s.qi, s.att, s.pred, c ? c.ph : '', c ? c.sel.length : '', c ? c.a : '', Object.keys(s.wrongOpts).join(','), Object.keys(s.solved).length, s.work, JSON.stringify(s.fb), s.hCount, finished ? 1 : 0, lang, screen, Math.round(W), Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  const nudge = stage === 'final' ? !finished : can;
  const primaryOff = stage === 'final' ? finished : !can;
  const confetti = useMemo(() => {
    const cols = ['#4A4DC9', '#FF7212', '#1E9E62', '#533086', '#FC9145', '#D63A3A'];
    return Array.from({ length: 26 }, (_, i) => ({ left: (i * 37) % 100, bg: cols[i % 6], delay: ((i * 13) % 20) / 10, dur: 2.2 + (i % 5) * 0.35 }));
  }, []);
  // .celeb: position absolute (the tool's box) instead of the HTML's fixed (the window); will-change = the grayscale text AA a fixed layer has
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');
  return (
    <div
      ref={rootRef}
      className={cls}
      style={{
        // the mandatory root-sizing recipe (all four lines) + the units the converted CSS needs
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT, lineHeight: 'normal', // 'normal' = the standalone page; the hosts' Tailwind preflight would inherit 1.5
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{CSS}</style>
      <div className={'app' + (screen === 'start' ? ' at-start' : '')} id="app" onClick={onAppClick} style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {screen === 'app'
                ? STEPS.map((k, i) => {
                    const d = i + 1 < gN || all;
                    return (
                      <li key={k} className={i + 1 === gN && !all ? 'cur' : d ? 'done' : ''}>
                        <b>{d ? '\u2713' : i + 1}</b>
                        <span>{t('n_' + k)}</span>
                      </li>
                    );
                  })
                : null}
            </ol>
            <button
              className="ibtn"
              id="sndBtn"
              type="button"
              aria-label={soundOn ? t('soundOn') : t('soundOff')}
              aria-pressed={soundOn}
              title={soundOn ? t('soundOn') : t('soundOff')}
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

        <section className="start" id="start" aria-label={t('start')} hidden={screen !== 'start'}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art">
              <svg viewBox="0 0 330 216" role="img" aria-label={t('startArt')}>
                <g fill="#B9BDD9">
                  {[100, 140, 180].map((y) => [55, 99, 143, 187, 231, 275].map((x) => <circle key={x + '_' + y} cx={x} cy={y} r="5" />))}
                </g>
                <g fill="#FF7212" stroke="#fff" strokeWidth="3"><circle cx="99" cy="180" r="9" /><circle cx="231" cy="100" r="9" /></g>
                <g transform="translate(165 40)">
                  <rect x="-58" y="-22" width="116" height="44" rx="14" fill="#fff" stroke="#E1E3F1" strokeWidth="3" />
                  <text fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" fontSize="22" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central">c² : a² ?</text>
                </g>
              </svg>
            </div>
            <p className="s-tag">{t('startTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={start}>{t('start')}</button>
          </div>
        </section>

        <main id="main" hidden={screen !== 'app'}>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef}>
            <div className="pin">{panelKids}</div>
          </aside>
          <div className="stage">
            <svg id="board" ref={boardRef} viewBox={'0 0 ' + vbW + ' ' + vbH} preserveAspectRatio="xMidYMid meet" role="img" aria-label={t('boardAria')} style={{ cursor: isBuildS(s) && !builtS(s) ? 'pointer' : 'default' }} onPointerDown={onBoardDown}>
              <g id="scene">{scene}</g>
            </svg>
          </div>
        </main>

        <footer id="foot" hidden={screen !== 'app'}>
          <button className={'btn primary' + (nudge ? ' nudge' : '')} data-action="primary" id="primaryBtn" type="button" aria-disabled={primaryOff ? 'true' : 'false'}>
            <span className="tx" id="primaryTx">{stage === 'final' ? (finished ? t('finished') : t('finish')) : t('next')}</span>
          </button>
          <button className="btn" data-action="hint" id="hintBtn" type="button" aria-label={t('hint')} aria-disabled={stage === 'final' ? 'true' : 'false'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg>
            <span className="tx">{t('hint')}</span>
          </button>
          <button className="btn check" data-action="check" id="checkBtn" type="button" aria-label={t('check')} aria-disabled={stage === 'final' ? 'true' : 'false'}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3 3 7-7" /></svg>
            <span className="tx">{t('check')}</span>
          </button>
          <button className="btn" data-action="reset" type="button" aria-label={t('reset')}>
            <svg viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg>
            <span className="tx">{t('reset')}</span>
          </button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!celebOpen} role="dialog" aria-modal="true" aria-labelledby="cTitle" style={{ position: 'absolute', willChange: 'transform' }}>
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">
            {celebOpen ? confetti.map((p, i) => <motion.i key={i} style={{ left: p.left + '%', background: p.bg, animationDelay: p.delay + 's', animationDuration: p.dur + 's' }}></motion.i>) : null}
          </div>
          <div className="band">
            <div className="badge2"><svg viewBox="0 0 24 24" fill="#fff" stroke="#fff" strokeWidth="1.2" strokeLinejoin="round"><path d="m12 2.8 2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 16.8l-5.4 2.9 1-6.1-4.4-4.3 6.1-.9z" /></svg></div>
            <div><h2 id="cTitle">{t('c_title')}</h2><p>{t('c_sub')}</p></div>
          </div>
          <p className="msg">{t('c_msg')}</p>
          <ul className="recap" id="cRecap">
            {[t('c_r1', { p: predLbl }), t('c_r2'), t('c_r3'), t('c_r4')].map((r, i) => <li key={i}><b>{'\u2713'}</b>{r}</li>)}
          </ul>
          <p className="tag">{t('c_tag')}</p>
          <button className="btn primary" id="celebFinish" type="button" onClick={finish}>{t('finish')}</button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
