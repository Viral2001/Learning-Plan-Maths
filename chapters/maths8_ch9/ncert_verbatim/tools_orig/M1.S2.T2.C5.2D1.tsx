import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Square Doubler - Class 8, The Baudhayana-Pythagoras Theorem (cbse_eng_maths8_ch9_V3).
// Hand-built port of ops/share/cbse_eng_maths8_ch9_V3_M1.S2.T2.C6.2D1_square_doubler.html — SAME markup (class names), SAME CSS (converted), SAME logic.
// Flow: start page -> 1 Square -> 2 Diagonal -> 3 Construct -> 4 Triangles -> 5 Area -> celebration card -> Finish (the terminal call).

const TOOL_ID = 'M1.S2.T2.C6.2D1';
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

// ---- the HTML's <style>, converted by ops/gates/tsx_port_kit/html_css_to_tsx.py (paste its output here, unedited) ----
const CSS = `
:where(.tp){color-scheme:light;
  --u:calc(min(calc(100*var(--vw)),calc(175*var(--vh)))/100);
  --p:#4A4DC9;--p-ink:#3a3db0;--acc:#FF7212;--g1:#533086;--g2:#FC9145;
  --bg:#F4F5FB;--surface:#FFFFFF;--ink:#1E2040;--muted:#666985;--line:#E1E3F1;--dot:#CDD0E6;
  --ok:#1E9E62;--bad:#D63A3A;--orig:rgba(74,77,201,.10);--origOn:rgba(74,77,201,.34);
  --new:rgba(255,114,18,.10);--newOn:rgba(255,114,18,.36);
  box-sizing:border-box;padding-top:env(safe-area-inset-top,0px);padding-bottom:env(safe-area-inset-bottom,0px);}
:where(.tp) [hidden]{display:none!important}
:where(.tp),:where(.tp) *{box-sizing:border-box}
:where(.tp){height:100%;scroll-padding-top:env(safe-area-inset-top,0px)}
:where(.tp){height:100%;margin:0;background:var(--bg);color:var(--ink);font-family:"Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans","Helvetica Neue",Arial,sans-serif;overflow:hidden}
:where(.tp) button{font-family:inherit}
:where(.tp) .app{height:100%;display:grid;grid-template-rows:auto 1fr auto}
:where(.tp) .start{min-height:0;display:grid;padding:calc(1.6*var(--u)) calc(2*var(--u));
  background-color:var(--bg);background-image:radial-gradient(circle,var(--dot) 1.6px,transparent 1.8px);background-size:54px 54px}
:where(.tp) .scard{min-height:0;display:flex;flex-direction:column;align-items:center;gap:calc(1.1*var(--u));
  padding:calc(2*var(--u)) calc(3*var(--u)) calc(2.2*var(--u));background:var(--surface);
  border:2px solid var(--line);border-radius:calc(3*var(--u));box-shadow:0 8px 24px rgba(30,32,64,.08);overflow:auto}
:where(.tp) .s-title{margin:0;font-size:max(28px,calc(4.4*var(--u)));font-weight:700;line-height:1.12;color:var(--p);text-align:center}
:where(.tp) .s-art{flex:1 1 auto;min-height:64px;width:100%;display:flex;align-items:center;justify-content:center}
:where(.tp) .s-art svg{height:100%;width:auto;max-width:100%;max-height:calc(40*var(--u))}
:where(.tp) .s-btn{flex:0 0 auto;min-width:calc(20*var(--u));font-size:max(18px,calc(2.6*var(--u)));font-weight:700;color:#fff;cursor:pointer;
  padding:.42em 2.2em;border:0;border-bottom:max(4px,calc(.45*var(--u))) solid #2b2e8a;border-radius:calc(1.8*var(--u));
  background:var(--p);touch-action:manipulation}
:where(.tp) .s-btn:active{transform:translateY(2px);border-bottom-width:max(2px,calc(.25*var(--u)))}
:where(.tp) .s-btn:focus-visible,:where(.tp) .ibtn:focus-visible{outline:3px solid var(--acc);outline-offset:3px}
:where(.tp.portrait) .scard{padding:18px 16px}
:where(.tp.portrait) .s-art svg{max-height:200px}
:where(.tp.short) .rk{display:none}
:where(.tp.short) .start{padding:6px 10px}
:where(.tp.short) .scard{gap:5px;padding:8px 18px 10px}
:where(.tp.short) .s-title{font-size:24px}
:where(.tp.short) .s-btn{font-size:16px}
:where(.tp) header{display:flex;align-items:center;justify-content:space-between;gap:12px;padding:8px 16px;background:var(--surface);border-bottom:1px solid var(--line)}
:where(.tp) .ttl{min-width:0}
:where(.tp) .ttl h1{margin:0;font-size:clamp(15px,calc(1.6*var(--vw)),20px);font-weight:700;line-height:1.2}
:where(.tp) .ttl p{margin:0;font-size:12px;color:var(--muted);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
:where(.tp) .hr{display:flex;align-items:center;gap:10px}
:where(.tp) .steps{display:flex;gap:4px;list-style:none;margin:0;padding:0}
:where(.tp) .steps li{display:flex;align-items:center;gap:6px;font-size:12px;color:var(--muted);padding:4px 10px 4px 4px;border-radius:999px}
:where(.tp) .steps li b{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;font-size:12px;background:var(--line);color:var(--muted)}
:where(.tp) .steps li.cur{background:rgba(74,77,201,.12);color:var(--p-ink);font-weight:600}
:where(.tp) .steps li.cur b{background:var(--p);color:#fff}
:where(.tp) .steps li.done b{background:var(--ok);color:#fff}
:where(.tp) .ibtn{flex:0 0 auto;width:36px;height:36px;border-radius:50%;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:grid;place-items:center;padding:0}
:where(.tp) .ibtn:hover{border-color:var(--p)}
:where(.tp) .ibtn svg{width:19px;height:19px;display:block}
:where(.tp) main{display:grid;grid-template-columns:1fr minmax(230px,31%);min-height:0}
:where(.tp) .panel{padding:16px 18px;display:flex;flex-direction:column;gap:10px;overflow-x:hidden;overflow-y:auto;border-left:1px solid var(--line);background:var(--surface);order:2}
:where(.tp) .stage{order:1}
:where(.tp) .kick{font-size:12px;color:var(--muted);font-weight:500}
:where(.tp) .prompt{margin:0;font-size:clamp(16px,calc(1.65*var(--vw)),22px);font-weight:600;line-height:1.35}
:where(.tp) .help{margin:0;font-size:13.5px;color:var(--muted);line-height:1.5}
:where(.tp) .chips{display:flex;flex-wrap:wrap;gap:8px}
:where(.tp) .chip{font:inherit;font-size:14px;font-weight:600;padding:8px 16px;border-radius:12px;border:2px solid var(--line);background:var(--bg);color:var(--ink);cursor:pointer;min-width:52px}
:where(.tp) .chip:hover{border-color:var(--p)}
:where(.tp) .chip.wrong{border-color:var(--bad);color:var(--bad)}
:where(.tp) .fb{font-size:13.5px;line-height:1.45;padding:9px 12px;border-radius:10px;border-left:4px solid;display:none}
:where(.tp) .fb.show{display:block}
:where(.tp) .fb.ok{background:rgba(30,158,98,.10);border-color:var(--ok)}
:where(.tp) .fb.bad{background:rgba(214,58,58,.09);border-color:var(--bad)}
:where(.tp) .fb.info{background:rgba(74,77,201,.08);border-color:var(--p)}
:where(.tp) .fb.hint{background:rgba(255,114,18,.10);border-color:var(--acc)}
:where(.tp) .result{border-radius:14px;padding:12px 14px;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff;display:grid;gap:6px}
:where(.tp) .result .row{display:flex;justify-content:space-between;gap:10px;font-size:13.5px}
:where(.tp) .result .calc{font-size:clamp(20px,calc(2*var(--vw)),26px);font-weight:700;text-align:center;padding:2px 0}
:where(.tp) .result .calc2{font-size:13.5px;font-weight:600;text-align:center}
:where(.tp) .result .final{margin:4px 0 0;font-size:13.5px;line-height:1.45;border-top:1px solid rgba(255,255,255,.35);padding-top:8px}
:where(.tp) .stage{position:relative;min-height:0;min-width:0}
:where(.tp) svg#ws{width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
:where(.tp) svg#ws *{vector-effect:non-scaling-stroke}
:where(.tp) footer{display:flex;justify-content:center;gap:8px;padding:8px 12px;background:var(--surface);border-top:1px solid var(--line)}
:where(.tp) .btn{font:inherit;font-size:14px;font-weight:600;padding:9px 18px;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer}
:where(.tp) .btn:hover:not(:disabled){border-color:var(--p)}
:where(.tp) .btn:disabled{opacity:.4;cursor:default}
:where(.tp) .btn.primary{background:var(--p);border-color:var(--p);color:#fff}
@keyframes nb{0%,100%{transform:scale(1);outline:3px solid rgba(74,77,201,0)}50%{transform:scale(1.09);outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .btn.primary.nudge{animation:nb 1s ease-in-out infinite}
@media (prefers-reduced-motion:reduce){:where(.tp) .btn.primary.nudge{animation:none;outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .btn.check{border-color:var(--acc);color:var(--acc)}
:where(.tp) .btn.check.ready{background:var(--acc);color:#fff}
:where(.tp) .btn:focus-visible,:where(.tp) .chip:focus-visible{outline:3px solid var(--acc);outline-offset:2px}
:where(.tp) .gdot{fill:var(--dot)}
:where(.tp) .origsq{fill:var(--orig);stroke:var(--p);stroke-width:3px;stroke-linejoin:round}
:where(.tp) .newsq{fill:var(--new)}
:where(.tp) .diag{stroke:var(--p);stroke-width:3.5px;stroke-linecap:round}
:where(.tp) .diag.side{stroke:var(--acc);stroke-width:4.5px}
:where(.tp) .nedge{stroke:var(--acc);stroke-width:4.5px;stroke-linecap:round}
:where(.tp) .guide{stroke:var(--acc);stroke-width:1.5px;stroke-dasharray:4 6;opacity:.55}
:where(.tp) .ring{fill:none;stroke:var(--acc);stroke-width:2px;stroke-dasharray:3 3;opacity:.75}
:where(.tp) .pl{fill:var(--acc);stroke:var(--surface);stroke-width:2.5px}
:where(.tp) .pl.bad{fill:var(--bad)}
:where(.tp) .vtx{fill:var(--ink);stroke:var(--surface);stroke-width:2px}
:where(.tp) .vtx.new{fill:var(--acc)}
:where(.tp) .lbl{fill:var(--ink);font-weight:700;text-anchor:middle;dominant-baseline:central;pointer-events:none}
:where(.tp) .rubber{stroke:var(--p);stroke-width:3px;stroke-dasharray:6 5;stroke-linecap:round}
:where(.tp) .pend{fill:none;stroke:var(--p);stroke-width:2.5px}
:where(.tp) .ext{stroke:var(--p);stroke-width:2.2px;stroke-dasharray:8 6}
:where(.tp) .tri{fill:transparent}
:where(.tp) .tri.on1{fill:var(--origOn)}
:where(.tp) .tri.on2{fill:var(--newOn)}
:where(.tp) .tri.hl{stroke:var(--acc);stroke-width:2.5px}
:where(.tp) .tri.fit{stroke:var(--ok);stroke-width:3px}
:where(.tp) .ghost{fill:var(--origOn);stroke:var(--p);stroke-width:2.5px}
:where(.tp) .mark{fill:none;stroke:var(--ok);stroke-width:2.2px}
:where(.tp) .arrow{fill:var(--acc);stroke:var(--acc);stroke-width:3px;stroke-linecap:round}
:where(.tp) .hlside{stroke:var(--acc);stroke-width:7px;stroke-linecap:round;opacity:.55}
:where(.tp) .badge circle{fill:var(--surface);stroke-width:2px}
:where(.tp) .badge text{font-weight:700;text-anchor:middle;dominant-baseline:central}
:where(.tp) .badge.b1 circle{stroke:var(--p)}
:where(.tp) .badge.b1 text{fill:var(--p)}
:where(.tp) .badge.b2 circle{stroke:var(--acc)}
:where(.tp) .badge.b2 text{fill:var(--acc)}
:where(.tp) .pulse{animation:pulse 1.1s ease-in-out infinite}
@keyframes pulse{50%{opacity:.2}}
@media (prefers-reduced-motion:reduce){:where(.tp) .pulse{animation:none}}
:where(.tp) .celeb{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:14px;background:rgba(30,32,64,.45)}
:where(.tp) .ccard{position:relative;overflow:hidden;width:min(100%,440px);max-height:calc(96*var(--vh));overflow-y:auto;background:var(--surface);border-radius:20px;text-align:center;
  padding:0 22px 20px;box-shadow:0 18px 50px rgba(30,32,64,.35)}
:where(.tp) .ccard .band{margin:0 -22px;padding:18px 16px 14px;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff}
:where(.tp) .ccard .badge2{width:64px;height:64px;margin:0 auto 6px;border-radius:50%;background:rgba(255,255,255,.2);display:grid;place-items:center;animation:pop .6s cubic-bezier(.2,1.4,.4,1) both}
:where(.tp) .ccard .badge2 svg{width:38px;height:38px}
:where(.tp) .ccard h2{margin:0;font-size:26px;font-weight:700;line-height:1.2}
:where(.tp) .ccard .band p{margin:4px 0 0;font-size:14px;opacity:.95}
:where(.tp) .ccard .msg{margin:14px 0 8px;font-size:15px;line-height:1.45;font-weight:600;color:var(--ink)}
:where(.tp) .ccard .recap{list-style:none;margin:0 0 12px;padding:0;display:grid;gap:6px;text-align:left}
:where(.tp) .ccard .recap li{display:flex;align-items:center;gap:8px;font-size:13.5px;padding:7px 10px;border-radius:10px;background:rgba(30,158,98,.10);color:var(--ink)}
:where(.tp) .ccard .recap li b{flex:0 0 auto;width:20px;height:20px;border-radius:50%;background:var(--ok);color:#fff;display:grid;place-items:center;font-size:12px}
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
:where(.tp.portrait) .app{grid-template-columns:minmax(0,1fr)}
:where(.tp.portrait) header{gap:8px;padding:8px 12px}
:where(.tp.portrait) .ttl p{display:none}
:where(.tp.portrait) footer{flex-wrap:wrap;gap:6px;padding:8px}
:where(.tp.portrait) .btn{padding:8px 12px;font-size:13px}
:where(.tp.portrait) main{grid-template-columns:minmax(0,1fr);grid-template-rows:1fr auto}
:where(.tp.portrait) .stage{order:1}
:where(.tp.portrait) .panel{order:2;border-left:0;border-top:1px solid var(--line);max-height:calc(42*var(--vh))}
:where(.tp.portrait) .steps li span{display:none}
:where(.tp.portrait) .steps li{padding:2px}
:where(.tp.short) header{padding:5px 12px}
:where(.tp.short) .ttl p{display:none}
:where(.tp.short) .steps li span{display:none}
:where(.tp.short) .steps li{padding:2px}
:where(.tp.short) .panel{padding:8px 14px;gap:5px}
:where(.tp.short) .prompt{font-size:16px}
:where(.tp.short) .help,:where(.tp.short) .fb{font-size:12.5px}
:where(.tp.short) footer{padding:5px 10px}
:where(.tp.short) .btn{padding:6px 14px;font-size:13px}
:where(.tp.short) .result{padding:9px 11px;gap:3px}
:where(.tp.short) .result .row,:where(.tp.short) .result .calc2,:where(.tp.short) .result .final{font-size:12px}
:where(.tp.short) .result .calc{font-size:19px}
:where(.tp) .s-title{margin:0;max-width:100%;font-size:max(28px,calc(5.4*var(--u)));line-height:1.1;font-weight:800;color:var(--p,#3A3DB0);text-align:center;text-wrap:balance}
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
:where(.tp.roomy) .prompt{font-size:calc(var(--pf)*1.15);line-height:1.35}
:where(.tp.roomy) .help,:where(.tp.roomy) .fb,:where(.tp.roomy) .result .row,:where(.tp.roomy) .result .calc2,:where(.tp.roomy) .result .final{font-size:calc(var(--pf)*.92)}
:where(.tp.roomy) .fb{padding:calc(var(--pf)*.45) calc(var(--pf)*.75)}
:where(.tp.roomy) .chip{font-size:var(--pf);padding:calc(var(--pf)*.4) var(--pf);min-width:calc(var(--pf)*3.2)}
:where(.tp.roomy) .result .calc{font-size:calc(var(--pf)*1.4)}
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
    // NB: the stylesheet const below is ALSO called CSS and shadows the global CSS API here, so read it off window
    const wcss = (window as any).CSS;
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

// Ids, keys and digits stay canonical; only the DISPLAY string is translated.
const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Square Doubler', hi: 'वर्ग दोगुना', gu: 'ચોરસ બમણો' },
  st1: { en: 'Square', hi: 'वर्ग', gu: 'ચોરસ' },
  st2: { en: 'Diagonal', hi: 'विकर्ण', gu: 'વિકર્ણ' },
  st3: { en: 'Construct', hi: 'रचना', gu: 'રચના' },
  st4: { en: 'Triangles', hi: 'त्रिभुज', gu: 'ત્રિકોણ' },
  st5: { en: 'Area', hi: 'क्षेत्रफल', gu: 'ક્ષેત્રફળ' },
  kick: { en: 'Stage {n} of 5: {name}', hi: 'चरण {n} / 5: {name}', gu: 'તબક્કો {n} / 5: {name}' },
  start: { en: 'Start', hi: 'शुरू करें', gu: 'શરૂ કરો' },
  next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  undo: { en: 'Undo', hi: 'पूर्ववत', gu: 'પાછું' },
  hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  check: { en: 'Check', hi: 'जाँचें', gu: 'તપાસો' },
  reset: { en: 'Reset', hi: 'रीसेट', gu: 'રીસેટ' },
  finish: { en: 'Finish', hi: 'समाप्त', gu: 'સમાપ્ત' },
  finished: { en: 'Finished', hi: 'पूरा हुआ', gu: 'પૂરું થયું' },
  soundOn: { en: 'Sound on', hi: 'ध्वनि चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'ध्वनि बंद', gu: 'અવાજ બંધ' },
  startTag: { en: 'Construct. Double. Discover.', hi: 'बनाइए। दोगुना कीजिए। खोजिए।', gu: 'રચો. બમણું કરો. શોધો.' },
  '1t': {
    en: 'Construct a square whose area is double the area of square ABCD.',
    hi: 'ऐसा वर्ग बनाइए जिसका क्षेत्रफल वर्ग ABCD के क्षेत्रफल का दोगुना हो।',
    gu: 'એવો ચોરસ રચો જેનું ક્ષેત્રફળ ચોરસ ABCD ના ક્ષેત્રફળ કરતાં બમણું હોય.',
  },
  '1h': {
    en: 'You will build the new square yourself. Press Start to begin.',
    hi: 'नया वर्ग आप खुद बनाएँगे। शुरू करने के लिए शुरू करें दबाइए।',
    gu: 'નવો ચોરસ તમે જાતે રચશો. શરૂ કરવા શરૂ કરો દબાવો.',
  },
  '2t': {
    en: 'First, draw a diagonal of the square.',
    hi: 'पहले वर्ग का एक विकर्ण खींचिए।',
    gu: 'પહેલાં ચોરસનો એક વિકર્ણ દોરો.',
  },
  '2h': {
    en: 'Press on a vertex and drag to another vertex. You can also tap two vertices one after the other.',
    hi: 'एक शीर्ष पर दबाकर दूसरे शीर्ष तक खींचिए। आप दो शीर्षों पर बारी-बारी से टैप भी कर सकते हैं।',
    gu: 'એક શિરોબિંદુ પર દબાવી બીજા શિરોબિંદુ સુધી ખેંચો. તમે બે શિરોબિંદુ પર વારાફરતી ટૅપ પણ કરી શકો.',
  },
  '2dt': { en: 'Diagonal {dn} is drawn.', hi: 'विकर्ण {dn} खिंच गया।', gu: 'વિકર્ણ {dn} દોરાઈ ગયો.' },
  '2dh': {
    en: 'It joins two opposite vertices of the square.',
    hi: 'यह वर्ग के दो सामने वाले शीर्षों को जोड़ता है।',
    gu: 'તે ચોરસના બે સામસામેના શિરોબિંદુ જોડે છે.',
  },
  '3st': {
    en: 'Construct a square using diagonal {dn} as one of its sides.',
    hi: 'विकर्ण {dn} को एक भुजा मानकर एक वर्ग बनाइए।',
    gu: 'વિકર્ણ {dn} ને એક બાજુ ગણીને ચોરસ રચો.',
  },
  '3sh': {
    en: 'Tap diagonal {dn} to make it a side of the new square.',
    hi: 'विकर्ण {dn} पर टैप कीजिए ताकि वह नए वर्ग की भुजा बने।',
    gu: 'વિકર્ણ {dn} પર ટૅપ કરો જેથી તે નવા ચોરસની બાજુ બને.',
  },
  '3dt': {
    en: 'On which side of {dn} will the new square be built?',
    hi: '{dn} की किस ओर नया वर्ग बनेगा?',
    gu: '{dn} ની કઈ બાજુ નવો ચોરસ રચાશે?',
  },
  '3dh': {
    en: 'Tap anywhere on that side of the diagonal.',
    hi: 'विकर्ण की उस ओर कहीं भी टैप कीजिए।',
    gu: 'વિકર્ણની તે બાજુ ગમે ત્યાં ટૅપ કરો.',
  },
  '3pt': {
    en: 'Place the two missing corners of the new square.',
    hi: 'नए वर्ग के दो बचे हुए कोने रखिए।',
    gu: 'નવા ચોરસના બાકીના બે ખૂણા મૂકો.',
  },
  '3ph': {
    en: 'Tap a point to place a corner. Drag a corner to move it. Press Check when both are placed.',
    hi: 'कोना रखने के लिए किसी बिंदु पर टैप कीजिए। कोने को खींचकर हटाइए। दोनों रखने पर जाँचें दबाइए।',
    gu: 'ખૂણો મૂકવા કોઈ બિંદુ પર ટૅપ કરો. ખૂણાને ખેંચીને ખસેડો. બંને મૂકાયા પછી તપાસો દબાવો.',
  },
  '3ct': {
    en: 'Join the corners to complete square {sq}.',
    hi: 'कोनों को जोड़कर वर्ग {sq} पूरा कीजिए।',
    gu: 'ખૂણા જોડીને ચોરસ {sq} પૂરો કરો.',
  },
  '3ch': {
    en: 'Draw the missing sides. {n} of 3 drawn.',
    hi: 'बची हुई भुजाएँ खींचिए। 3 में से {n} खिंचीं।',
    gu: 'બાકીની બાજુઓ દોરો. 3 માંથી {n} દોરાઈ.',
  },
  '3vt': { en: '{sq} is a square.', hi: '{sq} एक वर्ग है।', gu: '{sq} એક ચોરસ છે.' },
  '3vh': {
    en: 'Every side is as long as {dn}, and every angle is a right angle.',
    hi: 'हर भुजा {dn} जितनी लंबी है और हर कोण समकोण है।',
    gu: 'દરેક બાજુ {dn} જેટલી લાંબી છે અને દરેક ખૂણો કાટખૂણો છે.',
  },
  '4et': {
    en: 'Extend the two sides of ABCD that meet at {o}.',
    hi: 'ABCD की उन दो भुजाओं को बढ़ाइए जो {o} पर मिलती हैं।',
    gu: 'ABCD ની {o} પર મળતી બે બાજુઓને લંબાવો.',
  },
  '4eh': {
    en: 'Tap each of those sides. {n} of 2 extended.',
    hi: 'उनमें से हर भुजा पर टैप कीजिए। 2 में से {n} बढ़ीं।',
    gu: 'તે દરેક બાજુ પર ટૅપ કરો. 2 માંથી {n} લંબાઈ.',
  },
  '4q1t': {
    en: 'How many equal small triangles make the original square?',
    hi: 'मूल वर्ग कितने बराबर छोटे त्रिभुजों से बना है?',
    gu: 'મૂળ ચોરસ કેટલા સરખા નાના ત્રિકોણથી બનેલો છે?',
  },
  '4q1h': {
    en: 'Tap the triangles inside ABCD to count them.',
    hi: 'ABCD के अंदर के त्रिभुजों पर टैप करके गिनिए।',
    gu: 'ABCD ની અંદરના ત્રિકોણ પર ટૅપ કરી ગણો.',
  },
  '4q2t': {
    en: 'How many equal small triangles make the new square?',
    hi: 'नया वर्ग कितने बराबर छोटे त्रिभुजों से बना है?',
    gu: 'નવો ચોરસ કેટલા સરખા નાના ત્રિકોણથી બનેલો છે?',
  },
  '4q2h': {
    en: 'Tap the triangles inside {sq} to count them.',
    hi: '{sq} के अंदर के त्रिभुजों पर टैप करके गिनिए।',
    gu: '{sq} ની અંદરના ત્રિકોણ પર ટૅપ કરી ગણો.',
  },
  '4ct': {
    en: 'Are these triangles all the same shape and size?',
    hi: 'क्या ये सभी त्रिभुज एक ही आकार और माप के हैं?',
    gu: 'શું આ બધા ત્રિકોણ એક જ આકાર અને માપના છે?',
  },
  '4ch': {
    en: 'Tap each orange triangle to lay triangle {tx} on it. {n} of 3 checked.',
    hi: 'हर नारंगी त्रिभुज पर टैप कीजिए ताकि त्रिभुज {tx} उस पर रखा जाए। 3 में से {n} जाँचे गए।',
    gu: 'દરેક નારંગી ત્રિકોણ પર ટૅપ કરો જેથી ત્રિકોણ {tx} તેના પર મુકાય. 3 માંથી {n} તપાસાયા.',
  },
  '5t': {
    en: 'What is the area of the new square compared with the original square?',
    hi: 'नए वर्ग का क्षेत्रफल मूल वर्ग के क्षेत्रफल की तुलना में कितना है?',
    gu: 'નવા ચોરસનું ક્ષેત્રફળ મૂળ ચોરસના ક્ષેત્રફળની સરખામણીમાં કેટલું છે?',
  },
  o_same: { en: 'Same', hi: 'बराबर', gu: 'સરખું' },
  o_half: { en: 'Half', hi: 'आधा', gu: 'અડધું' },
  o_double: { en: 'Double', hi: 'दोगुना', gu: 'બમણું' },
  o_four: { en: 'Four times', hi: 'चार गुना', gu: 'ચાર ગણું' },
  '5dt': { en: 'The area is doubled.', hi: 'क्षेत्रफल दोगुना हो गया।', gu: 'ક્ષેત્રફળ બમણું થઈ ગયું.' },
  r_orig: { en: 'Original square', hi: 'मूल वर्ग', gu: 'મૂળ ચોરસ' },
  r_new: { en: 'New square', hi: 'नया वर्ग', gu: 'નવો ચોરસ' },
  r_2: { en: '2 equal triangles', hi: '2 बराबर त्रिभुज', gu: '2 સરખા ત્રિકોણ' },
  r_4: { en: '4 equal triangles', hi: '4 बराबर त्रिभुज', gu: '4 સરખા ત્રિકોણ' },
  r_calc2: {
    en: 'Area of new square = 2 × Area of original square',
    hi: 'नए वर्ग का क्षेत्रफल = 2 × मूल वर्ग का क्षेत्रफल',
    gu: 'નવા ચોરસનું ક્ષેત્રફળ = 2 × મૂળ ચોરસનું ક્ષેત્રફળ',
  },
  r_final: {
    en: 'A square constructed on the diagonal of a square has double the area of the original square.',
    hi: 'किसी वर्ग के विकर्ण पर बने वर्ग का क्षेत्रफल मूल वर्ग के क्षेत्रफल का दोगुना होता है।',
    gu: 'ચોરસના વિકર્ણ પર રચેલા ચોરસનું ક્ષેત્રફળ મૂળ ચોરસ કરતાં બમણું હોય છે.',
  },
  // feedback
  f_diagOk: {
    en: 'Diagonal {dn} joins two opposite vertices.',
    hi: 'विकर्ण {dn} दो सामने वाले शीर्षों को जोड़ता है।',
    gu: 'વિકર્ણ {dn} બે સામસામેના શિરોબિંદુ જોડે છે.',
  },
  f_diagSide: {
    en: '{ab} is a side of the square. A diagonal joins opposite vertices.',
    hi: '{ab} वर्ग की भुजा है। विकर्ण सामने वाले शीर्षों को जोड़ता है।',
    gu: '{ab} ચોરસની બાજુ છે. વિકર્ણ સામસામેના શિરોબિંદુ જોડે છે.',
  },
  f_already: { en: '{ab} is already drawn.', hi: '{ab} पहले से खिंचा है।', gu: '{ab} પહેલેથી દોરેલું છે.' },
  f_sideDrawn: { en: 'Side {ab} drawn.', hi: 'भुजा {ab} खिंच गई।', gu: 'બાજુ {ab} દોરાઈ.' },
  f_allSides: {
    en: 'All four sides of {sq} are in place. Press Check.',
    hi: '{sq} की चारों भुजाएँ बन गईं। जाँचें दबाइए।',
    gu: '{sq} ની ચારેય બાજુ બની ગઈ. તપાસો દબાવો.',
  },
  f_isSide: {
    en: '{dn} is already a side of the new square.',
    hi: '{dn} पहले से नए वर्ग की भुजा है।',
    gu: '{dn} પહેલેથી નવા ચોરસની બાજુ છે.',
  },
  f_belongsABCD: {
    en: 'That line belongs to square ABCD. Join the new corners E and F.',
    hi: 'वह रेखा वर्ग ABCD की है। नए कोनों E और F को जोड़िए।',
    gu: 'તે રેખા ચોરસ ABCD ની છે. નવા ખૂણા E અને F જોડો.',
  },
  f_opposite: {
    en: 'Those corners are opposite each other. Join corners that are next to each other.',
    hi: 'वे कोने आमने-सामने हैं। पास-पास वाले कोने जोड़िए।',
    gu: 'તે ખૂણા સામસામે છે. બાજુબાજુના ખૂણા જોડો.',
  },
  f_joinNear: {
    en: 'Join each new corner to its nearest end of the diagonal, then join E and F.',
    hi: 'हर नए कोने को विकर्ण के अपने सबसे पास वाले सिरे से जोड़िए, फिर E और F को जोड़िए।',
    gu: 'દરેક નવા ખૂણાને વિકર્ણના તેની સૌથી નજીકના છેડા સાથે જોડો, પછી E અને F જોડો.',
  },
  f_sideOk: {
    en: '{dn} is now a side of the new square.',
    hi: '{dn} अब नए वर्ग की भुजा है।',
    gu: '{dn} હવે નવા ચોરસની બાજુ છે.',
  },
  f_tapDiag: { en: 'Tap the diagonal {dn}.', hi: 'विकर्ण {dn} पर टैप कीजिए।', gu: 'વિકર્ણ {dn} પર ટૅપ કરો.' },
  f_besideDiag: {
    en: 'Tap beside the diagonal, not on it.',
    hi: 'विकर्ण पर नहीं, उसके बगल में टैप कीजिए।',
    gu: 'વિકર્ણ પર નહીં, તેની બાજુમાં ટૅપ કરો.',
  },
  f_dir: {
    en: 'The new square will be built on the same side as {o}.',
    hi: 'नया वर्ग {o} वाली ही ओर बनेगा।',
    gu: 'નવો ચોરસ {o} વાળી જ બાજુ રચાશે.',
  },
  f_bothPlaced: {
    en: 'Both corners are placed. Drag a corner to move it, or press Check.',
    hi: 'दोनों कोने रखे जा चुके हैं। कोने को खींचकर हटाइए, या जाँचें दबाइए।',
    gu: 'બંને ખૂણા મુકાઈ ગયા છે. ખૂણાને ખેંચીને ખસેડો, અથવા તપાસો દબાવો.',
  },
  f_pointTaken: {
    en: 'There is already a point there.',
    hi: 'वहाँ पहले से एक बिंदु है।',
    gu: 'ત્યાં પહેલેથી એક બિંદુ છે.',
  },
  f_cornerPlaced: {
    en: 'Corner placed. Place one more.',
    hi: 'कोना रख दिया। एक और रखिए।',
    gu: 'ખૂણો મુકાયો. એક વધુ મૂકો.',
  },
  f_bothCornersPlaced: {
    en: 'Both corners placed. Press Check.',
    hi: 'दोनों कोने रख दिए। जाँचें दबाइए।',
    gu: 'બંને ખૂણા મુકાયા. તપાસો દબાવો.',
  },
  f_place1: { en: 'Place 1 more corner first.', hi: 'पहले 1 और कोना रखिए।', gu: 'પહેલાં 1 વધુ ખૂણો મૂકો.' },
  f_place2: { en: 'Place 2 more corners first.', hi: 'पहले 2 और कोने रखिए।', gu: 'પહેલાં 2 વધુ ખૂણા મૂકો.' },
  f_otherSide: {
    en: 'This corner is on the other side of the diagonal. Drag the red corner to fix it.',
    hi: 'यह कोना विकर्ण की दूसरी ओर है। लाल कोने को खींचकर ठीक कीजिए।',
    gu: 'આ ખૂણો વિકર્ણની બીજી બાજુ છે. લાલ ખૂણાને ખેંચીને સુધારો.',
  },
  f_goodDir: {
    en: 'Good direction, but each new side must be exactly as long as {dn}. Drag the red corner to fix it.',
    hi: 'दिशा सही है, पर हर नई भुजा ठीक {dn} जितनी लंबी होनी चाहिए। लाल कोने को खींचकर ठीक कीजिए।',
    gu: 'દિશા સાચી છે, પણ દરેક નવી બાજુ બરાબર {dn} જેટલી લાંબી હોવી જોઈએ. લાલ ખૂણાને ખેંચીને સુધારો.',
  },
  f_rightAngle: {
    en: 'Each new side must meet {dn} at a right angle. Drag the red corner to fix it.',
    hi: 'हर नई भुजा {dn} से समकोण पर मिलनी चाहिए। लाल कोने को खींचकर ठीक कीजिए।',
    gu: 'દરેક નવી બાજુ {dn} ને કાટખૂણે મળવી જોઈએ. લાલ ખૂણાને ખેંચીને સુધારો.',
  },
  f_diffPoints: {
    en: 'Place the two corners at different points.',
    hi: 'दोनों कोनों को अलग-अलग बिंदुओं पर रखिए।',
    gu: 'બંને ખૂણા અલગ અલગ બિંદુ પર મૂકો.',
  },
  f_cornersOk: {
    en: 'Both corners are correct. They are named E and F.',
    hi: 'दोनों कोने सही हैं। उनके नाम E और F हैं।',
    gu: 'બંને ખૂણા સાચા છે. તેમના નામ E અને F છે.',
  },
  f_notSquare: {
    en: 'This shape is not a square yet.',
    hi: 'यह आकृति अभी वर्ग नहीं है।',
    gu: 'આ આકૃતિ હજી ચોરસ નથી.',
  },
  f_verified: {
    en: 'Checked: all four sides are equal and all four angles are right angles.',
    hi: 'जाँच हो गई: चारों भुजाएँ बराबर हैं और चारों कोण समकोण हैं।',
    gu: 'તપાસ થઈ: ચારેય બાજુ સરખી છે અને ચારેય ખૂણા કાટખૂણા છે.',
  },
  f_c_draw: {
    en: 'Draw the diagonal first. Join one vertex to the opposite vertex.',
    hi: 'पहले विकर्ण खींचिए। एक शीर्ष को सामने वाले शीर्ष से जोड़िए।',
    gu: 'પહેલાં વિકર્ણ દોરો. એક શિરોબિંદુને સામેના શિરોબિંદુ સાથે જોડો.',
  },
  f_c_dir: {
    en: 'Tap on one side of the diagonal to choose where the square will be built.',
    hi: 'विकर्ण की किसी एक ओर टैप कीजिए ताकि तय हो कि वर्ग कहाँ बनेगा।',
    gu: 'વિકર્ણની કોઈ એક બાજુ ટૅપ કરો જેથી ચોરસ ક્યાં રચાશે તે નક્કી થાય.',
  },
  f_c_more1: { en: 'Draw 1 more side first.', hi: 'पहले 1 और भुजा खींचिए।', gu: 'પહેલાં 1 વધુ બાજુ દોરો.' },
  f_c_more2: { en: 'Draw 2 more sides first.', hi: 'पहले 2 और भुजाएँ खींचिए।', gu: 'પહેલાં 2 વધુ બાજુ દોરો.' },
  f_c_more3: { en: 'Draw 3 more sides first.', hi: 'पहले 3 और भुजाएँ खींचिए।', gu: 'પહેલાં 3 વધુ બાજુ દોરો.' },
  f_c_ext: {
    en: 'Tap the sides of ABCD that meet at {o}.',
    hi: 'ABCD की उन भुजाओं पर टैप कीजिए जो {o} पर मिलती हैं।',
    gu: 'ABCD ની {o} પર મળતી બાજુઓ પર ટૅપ કરો.',
  },
  f_c_select: {
    en: 'Tap diagonal {dn} to use it as a side of the new square.',
    hi: 'विकर्ण {dn} को नए वर्ग की भुजा बनाने के लिए उस पर टैप कीजिए।',
    gu: 'વિકર્ણ {dn} ને નવા ચોરસની બાજુ તરીકે વાપરવા તેના પર ટૅપ કરો.',
  },
  f_c_ext1: {
    en: 'Tap the side of ABCD that meets at {o}.',
    hi: 'ABCD की उस भुजा पर टैप कीजिए जो {o} पर मिलती है।',
    gu: 'ABCD ની {o} પર મળતી બાજુ પર ટૅપ કરો.',
  },
  f_c_answer: { en: 'Choose an answer.', hi: 'एक उत्तर चुनिए।', gu: 'એક જવાબ પસંદ કરો.' },
  f_c_cmp: {
    en: 'Tap the orange triangles. {n} left to check.',
    hi: 'नारंगी त्रिभुजों पर टैप कीजिए। {n} जाँचने बाकी हैं।',
    gu: 'નારંગી ત્રિકોણ પર ટૅપ કરો. {n} તપાસવાના બાકી છે.',
  },
  f_notExt: {
    en: '{ab} does not pass through {o}. Choose the sides that meet at {o}.',
    hi: '{ab} {o} से होकर नहीं जाती। वे भुजाएँ चुनिए जो {o} पर मिलती हैं।',
    gu: '{ab} {o} માંથી પસાર થતી નથી. {o} પર મળતી બાજુઓ પસંદ કરો.',
  },
  f_extDone: {
    en: '{ab} extended. Now the other side that meets at {o}.',
    hi: '{ab} बढ़ गई। अब {o} पर मिलने वाली दूसरी भुजा।',
    gu: '{ab} લંબાઈ. હવે {o} પર મળતી બીજી બાજુ.',
  },
  f_alreadyExt: { en: '{ab} is already extended.', hi: '{ab} पहले से बढ़ी है।', gu: '{ab} પહેલેથી લંબાયેલી છે.' },
  f_extBoth: {
    en: 'The two lines cut the new square into small triangles.',
    hi: 'दोनों रेखाएँ नए वर्ग को छोटे त्रिभुजों में बाँटती हैं।',
    gu: 'બંને રેખાઓ નવા ચોરસને નાના ત્રિકોણમાં વહેંચે છે.',
  },
  f_q1ok: {
    en: 'Yes. The diagonal splits ABCD into 2 equal triangles.',
    hi: 'हाँ। विकर्ण ABCD को 2 बराबर त्रिभुजों में बाँटता है।',
    gu: 'હા. વિકર્ણ ABCD ને 2 સરખા ત્રિકોણમાં વહેંચે છે.',
  },
  f_q1a: {
    en: 'The diagonal {dn} cuts ABCD into pieces. Tap them to count.',
    hi: 'विकर्ण {dn} ABCD को टुकड़ों में बाँटता है। गिनने के लिए उन पर टैप कीजिए।',
    gu: 'વિકર્ણ {dn} ABCD ને ટુકડામાં વહેંચે છે. ગણવા તેમના પર ટૅપ કરો.',
  },
  f_q1b: {
    en: 'Only the diagonal {dn} cuts ABCD. Tap the triangles inside ABCD to count.',
    hi: 'ABCD को केवल विकर्ण {dn} काटता है। ABCD के अंदर के त्रिभुजों पर टैप करके गिनिए।',
    gu: 'ABCD ને ફક્ત વિકર્ણ {dn} કાપે છે. ABCD ની અંદરના ત્રિકોણ પર ટૅપ કરી ગણો.',
  },
  f_q2ok: {
    en: 'Yes. The two dashed lines cut {sq} into 4 triangles.',
    hi: 'हाँ। दोनों बिंदीदार रेखाएँ {sq} को 4 त्रिभुजों में बाँटती हैं।',
    gu: 'હા. બંને ટપકાંવાળી રેખાઓ {sq} ને 4 ત્રિકોણમાં વહેંચે છે.',
  },
  f_q2no: {
    en: 'Tap each triangle inside {sq}. The two dashed lines cut it into pieces.',
    hi: '{sq} के अंदर हर त्रिभुज पर टैप कीजिए। दोनों बिंदीदार रेखाएँ उसे टुकड़ों में बाँटती हैं।',
    gu: '{sq} ની અંદર દરેક ત્રિકોણ પર ટૅપ કરો. બંને ટપકાંવાળી રેખાઓ તેને ટુકડામાં વહેંચે છે.',
  },
  f_tx: {
    en: 'This is triangle {tx}. Tap an orange triangle to lay it there.',
    hi: 'यह त्रिभुज {tx} है। उसे रखने के लिए किसी नारंगी त्रिभुज पर टैप कीजिए।',
    gu: 'આ ત્રિકોણ {tx} છે. તેને મૂકવા કોઈ નારંગી ત્રિકોણ પર ટૅપ કરો.',
  },
  f_both: {
    en: 'This triangle is inside both squares. It is one of the two halves of ABCD.',
    hi: 'यह त्रिभुज दोनों वर्गों के अंदर है। यह ABCD के दो आधे भागों में से एक है।',
    gu: 'આ ત્રિકોણ બંને ચોરસની અંદર છે. તે ABCD ના બે અડધા ભાગમાંથી એક છે.',
  },
  f_checked: {
    en: 'Already checked. Try another orange triangle.',
    hi: 'यह जाँचा जा चुका है। कोई और नारंगी त्रिभुज आज़माइए।',
    gu: 'આ તપાસાઈ ગયો છે. બીજો નારંગી ત્રિકોણ અજમાવો.',
  },
  f_fits1: {
    en: 'It fits exactly. Same shape, same size.',
    hi: 'यह ठीक बैठता है। वही आकार, वही माप।',
    gu: 'તે બરાબર બેસે છે. એ જ આકાર, એ જ માપ.',
  },
  f_fits3: {
    en: 'Triangle {tx} fits exactly on every one. All the small triangles are equal.',
    hi: 'त्रिभुज {tx} हर एक पर ठीक बैठता है। सभी छोटे त्रिभुज बराबर हैं।',
    gu: 'ત્રિકોણ {tx} દરેક પર બરાબર બેસે છે. બધા નાના ત્રિકોણ સરખા છે.',
  },
  f_same: {
    en: 'The new square holds 4 triangles and the original holds 2. They are not the same.',
    hi: 'नए वर्ग में 4 त्रिभुज हैं और मूल में 2। वे बराबर नहीं हैं।',
    gu: 'નવા ચોરસમાં 4 ત્રિકોણ છે અને મૂળમાં 2. તે સરખા નથી.',
  },
  f_half: {
    en: 'The new square is the larger one. Compare 4 triangles with 2 triangles.',
    hi: 'नया वर्ग बड़ा है। 4 त्रिभुजों की तुलना 2 त्रिभुजों से कीजिए।',
    gu: 'નવો ચોરસ મોટો છે. 4 ત્રિકોણની સરખામણી 2 ત્રિકોણ સાથે કરો.',
  },
  f_four: {
    en: '4 is the number of triangles in the new square, but the original already has 2 of them. Compare 4 with 2.',
    hi: '4 नए वर्ग के त्रिभुजों की संख्या है, पर मूल वर्ग में उनमें से 2 पहले से हैं। 4 की तुलना 2 से कीजिए।',
    gu: '4 નવા ચોરસના ત્રિકોણની સંખ્યા છે, પણ મૂળ ચોરસમાં તેમાંથી 2 પહેલેથી છે. 4 ની સરખામણી 2 સાથે કરો.',
  },
  f_correct: {
    en: 'Correct. Press Finish when you are ready.',
    hi: 'सही। तैयार होने पर समाप्त दबाइए।',
    gu: 'સાચું. તૈયાર થાઓ ત્યારે સમાપ્ત દબાવો.',
  },
  f_undone: { en: 'Last step undone.', hi: 'पिछला चरण वापस हुआ।', gu: 'છેલ્લું પગલું પાછું ખેંચાયું.' },
  f_nothing: { en: 'Nothing to undo.', hi: 'पूर्ववत करने को कुछ नहीं।', gu: 'પાછું ખેંચવા કંઈ નથી.' },
  f_welldone: {
    en: 'Well done! You constructed a square with double the area.',
    hi: 'शाबाश! आपने दोगुने क्षेत्रफल वाला वर्ग बनाया।',
    gu: 'શાબાશ! તમે બમણા ક્ષેત્રફળવાળો ચોરસ રચ્યો.',
  },
  f_pending: {
    en: 'Now tap the vertex to join to {a}.',
    hi: 'अब वह शीर्ष टैप कीजिए जिसे {a} से जोड़ना है।',
    gu: 'હવે {a} સાથે જોડવાનું શિરોબિંદુ ટૅપ કરો.',
  },
  // hints
  h_2draw: {
    en: 'Join one vertex to the opposite vertex.',
    hi: 'एक शीर्ष को सामने वाले शीर्ष से जोड़िए।',
    gu: 'એક શિરોબિંદુને સામેના શિરોબિંદુ સાથે જોડો.',
  },
  h_next: { en: 'This stage is done. Press Next to go on.', hi: 'यह चरण पूरा हो गया। आगे बढ़ने के लिए "आगे" दबाइए।', gu: 'આ તબક્કો પૂરો થયો. આગળ વધવા માટે "આગળ" દબાવો.' },
  h_3select: {
    en: 'The highlighted line {dn} is the diagonal you drew. Tap it.',
    hi: 'चमकती रेखा {dn} वही विकर्ण है जो आपने खींचा। उस पर टैप कीजिए।',
    gu: 'ચમકતી રેખા {dn} એ તમે દોરેલો વિકર્ણ છે. તેના પર ટૅપ કરો.',
  },
  h_3dir: {
    en: 'Either side works. Pick one, and the square will be built there.',
    hi: 'कोई भी ओर चलेगी। एक चुनिए, वर्ग वहीं बनेगा।',
    gu: 'કોઈ પણ બાજુ ચાલશે. એક પસંદ કરો, ચોરસ ત્યાં રચાશે.',
  },
  h_3place: {
    en: 'Each new side starts at an end of {dn}, turns at a right angle, and is as long as {dn}. The glowing rings are where the corners go.',
    hi: 'हर नई भुजा {dn} के एक सिरे से शुरू होती है, समकोण पर मुड़ती है और {dn} जितनी लंबी होती है। चमकते घेरे कोनों की जगह हैं।',
    gu: 'દરેક નવી બાજુ {dn} ના એક છેડેથી શરૂ થાય છે, કાટખૂણે વળે છે અને {dn} જેટલી લાંબી હોય છે. ચમકતા વર્તુળ ખૂણાની જગ્યા છે.',
  },
  h_3connect: {
    en: 'Join {p2} to E, E to F, and F to {p1}.',
    hi: '{p2} को E से, E को F से और F को {p1} से जोड़िए।',
    gu: '{p2} ને E સાથે, E ને F સાથે અને F ને {p1} સાથે જોડો.',
  },
  h_4extend: {
    en: 'The sides that meet at {o} are {p1}{o} and {p2}{o}.',
    hi: '{o} पर मिलने वाली भुजाएँ {p1}{o} और {p2}{o} हैं।',
    gu: '{o} પર મળતી બાજુઓ {p1}{o} અને {p2}{o} છે.',
  },
  h_4q1: {
    en: 'The diagonal {dn} cuts the square into two parts.',
    hi: 'विकर्ण {dn} वर्ग को दो भागों में बाँटता है।',
    gu: 'વિકર્ણ {dn} ચોરસને બે ભાગમાં વહેંચે છે.',
  },
  h_4q2: {
    en: 'The dashed lines cross at {o}. Count the parts around {o}.',
    hi: 'बिंदीदार रेखाएँ {o} पर कटती हैं। {o} के चारों ओर के भाग गिनिए।',
    gu: 'ટપકાંવાળી રેખાઓ {o} પર કપાય છે. {o} ની આસપાસના ભાગ ગણો.',
  },
  h_4compare: {
    en: 'Tap the orange triangles one by one.',
    hi: 'नारंगी त्रिभुजों पर एक-एक करके टैप कीजिए।',
    gu: 'નારંગી ત્રિકોણ પર એક પછી એક ટૅપ કરો.',
  },
  h_5ask: {
    en: 'The new square has 4 equal triangles. The original square has 2 of the same triangles.',
    hi: 'नए वर्ग में 4 बराबर त्रिभुज हैं। मूल वर्ग में उन्हीं में से 2 हैं।',
    gu: 'નવા ચોરસમાં 4 સરખા ત્રિકોણ છે. મૂળ ચોરસમાં તેમાંથી 2 છે.',
  },
  // celebration
  c_title: { en: 'Well done!', hi: 'शाबाश!', gu: 'શાબાશ!' },
  c_sub: { en: 'You doubled a square', hi: 'आपने वर्ग दोगुना किया', gu: 'તમે ચોરસ બમણો કર્યો' },
  c_msg: {
    en: 'Brilliant constructing! You built the new square yourself and proved its area is double.',
    hi: 'बहुत बढ़िया रचना! आपने नया वर्ग खुद बनाया और सिद्ध किया कि उसका क्षेत्रफल दोगुना है।',
    gu: 'ઉત્તમ રચના! તમે નવો ચોરસ જાતે રચ્યો અને સાબિત કર્યું કે તેનું ક્ષેત્રફળ બમણું છે.',
  },
  c_r1: { en: 'Drew diagonal {dn}', hi: 'विकर्ण {dn} खींचा', gu: 'વિકર્ણ {dn} દોર્યો' },
  c_r2: { en: 'Built square {sq} on it', hi: 'उस पर वर्ग {sq} बनाया', gu: 'તેના પર ચોરસ {sq} રચ્યો' },
  c_r3: {
    en: 'Counted 2 and 4 equal triangles',
    hi: '2 और 4 बराबर त्रिभुज गिने',
    gu: '2 અને 4 સરખા ત્રિકોણ ગણ્યા',
  },
  c_r4: {
    en: 'Showed 4 ÷ 2 = 2: the area is doubled',
    hi: 'दिखाया 4 ÷ 2 = 2: क्षेत्रफल दोगुना है',
    gu: 'બતાવ્યું 4 ÷ 2 = 2: ક્ષેત્રફળ બમણું છે',
  },
  c_tag: {
    en: 'Every square has a bigger twin on its diagonal.',
    hi: 'हर वर्ग का एक बड़ा जुड़वाँ उसके विकर्ण पर होता है।',
    gu: 'દરેક ચોરસનો એક મોટો જોડિયો તેના વિકર્ણ પર હોય છે.',
  },
  wsAria: { en: 'Geometry workspace', hi: 'ज्यामिति कार्यक्षेत्र', gu: 'ભૂમિતિ કાર્યક્ષેત્ર' },
  artAria: { en: 'Square ABCD', hi: 'वर्ग ABCD', gu: 'ચોરસ ABCD' },
};

// ------------------------------------------------------------------ sound: everything is synthesised (Web Audio), no files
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
  const sweep = (t: number, d: number, v: number, f1: number, f2: number) => {
    const c = A();
    if (!c) return;
    const n = Math.floor(c.sampleRate * d);
    const buf = c.createBuffer(1, n, c.sampleRate);
    const ch = buf.getChannelData(0);
    for (let i = 0; i < n; i++) ch[i] = Math.random() * 2 - 1;
    const s = c.createBufferSource();
    const fl = c.createBiquadFilter();
    const g = c.createGain();
    const t0 = c.currentTime + t;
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
    count: (i) => tone(520 + 55 * (i || 0), 0, 0.09, 'triangle', 0.13),
    uncount: () => tone(380, 0, 0.07, 'triangle', 0.1),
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
    whoosh: () => sweep(0, 0.55, 0.12, 300, 2200),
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

// ------------------------------------------------------------------ geometry (verbatim from the HTML)
type Pt = { x: number; y: number };
type Stt = {
  sub: string;
  diag: string[] | null;
  sideSel: boolean;
  dir: string | null;
  placed: Pt[];
  bad: number[];
  placedOk: boolean;
  edges: string[];
  verified: boolean;
  extended: string[];
  num1: string[];
  num2: string[];
  compared: string[];
  wrong: string[];
};
type Msg = { kind: string; key: string; vars?: Record<string, any> } | null;
type Model = {
  screen: 'start' | 'app';
  celeb: boolean;
  st: Stt;
  hist: string[];
  timers: any[];
  later: any[];
  rafs: number[];
  drag: any;
  pending: string | null;
  ghost: { pts: Pt[] } | null;
  busy: boolean;
  fb: Msg;
  hintSub: string | null;
  vb: { x: number; y: number; w: number; h: number } | null;
  vbKey: string;
  tween: number;
};

const SZ = 3;
const V0: Record<string, Pt> = { A: { x: 0, y: 0 }, B: { x: SZ, y: 0 }, C: { x: SZ, y: SZ }, D: { x: 0, y: SZ } };
const ORDER = ['A', 'B', 'C', 'D'];
const OPP: Record<string, string> = { A: 'C', C: 'A', B: 'D', D: 'B' };
const ORIG_T = ['x', 'o1'];
const NEW_T = ['o1', 'n2', 'n3', 'n4'];
const ART_FONT = '"Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans","Helvetica Neue",Arial,sans-serif';
// the HTML's tick is a typed text mark (not an icon)
const OK_MARK = '\u2713';
const LETTER_FLOOR_SMALL = 18;
const LETTER_MAX = 44;
const LETTER_CLEAR = 21;
const LETTER_EDGE = 5;
const CONFETTI_COLS = ['#4A4DC9', '#FF7212', '#1E9E62', '#533086', '#FC9145', '#D63A3A'];

// the HTML reads prefers-reduced-motion (not a window SIZE): it zeroes the view tween and the compare animation
const reduced = () => {
  try {
    return !!(window.matchMedia && window.matchMedia('(prefers-reduced-motion: reduce)').matches);
  } catch {
    return false;
  }
};

const sub = (a: Pt, b: Pt): Pt => ({ x: a.x - b.x, y: a.y - b.y });
const cross = (a: Pt, b: Pt) => a.x * b.y - a.y * b.x;
const dot = (a: Pt, b: Pt) => a.x * b.x + a.y * b.y;
const dist = (a: Pt, b: Pt) => Math.hypot(a.x - b.x, a.y - b.y);
const eq = (a: Pt, b: Pt) => Math.abs(a.x - b.x) < 1e-6 && Math.abs(a.y - b.y) < 1e-6;
const unit = (v: Pt): Pt => {
  const l = Math.hypot(v.x, v.y) || 1;
  return { x: v.x / l, y: v.y / l };
};
const add = (a: Pt, b: Pt, k?: number): Pt => ({ x: a.x + b.x * (k == null ? 1 : k), y: a.y + b.y * (k == null ? 1 : k) });
function segDist(p: Pt, a: Pt, b: Pt) {
  const ab = sub(b, a);
  let t = dot(sub(p, a), ab) / dot(ab, ab);
  t = Math.max(0, Math.min(1, t));
  return dist(p, add(a, ab, t));
}
function inTri(p: Pt, a: Pt, b: Pt, c: Pt) {
  const d1 = cross(sub(b, a), sub(p, a));
  const d2 = cross(sub(c, b), sub(p, b));
  const d3 = cross(sub(a, c), sub(p, c));
  return !((d1 < 0 || d2 < 0 || d3 < 0) && (d1 > 0 || d2 > 0 || d3 > 0));
}
const cen = (ps: Pt[]): Pt => ({ x: (ps[0].x + ps[1].x + ps[2].x) / 3, y: (ps[0].y + ps[1].y + ps[2].y) / 3 });
const ek = (a: string, b: string) => [a, b].sort().join('');
const f = (n: number) => (+n).toFixed(4);
const poly = (ps: Pt[]) => ps.map((p) => f(p.x) + ',' + f(p.y)).join(' ');
const stageOf = (s: string) => +s[0];

const fresh = (): Stt => ({ sub: '1intro', diag: null, sideSel: false, dir: null, placed: [], bad: [], placedOk: false, edges: [], verified: false, extended: [], num1: [], num2: [], compared: [], wrong: [] });
const newModel = (): Model => ({ screen: 'start', celeb: false, st: fresh(), hist: [], timers: [], later: [], rafs: [], drag: null, pending: null, ghost: null, busy: false, fb: null, hintSub: null, vb: null, vbKey: '', tween: 0 });

function geo(st: Stt): any {
  if (!st.diag) return null;
  const p1 = st.diag[0];
  const p2 = st.diag[1];
  const P1 = V0[p1];
  const P2 = V0[p2];
  const others = ORDER.filter((k) => k !== p1 && k !== p2);
  const side = (k: string) => Math.sign(cross(sub(P2, P1), sub(V0[k], P1)));
  const cand: Record<string, { E: Pt; F: Pt }> = {};
  others.forEach((o) => {
    const O = V0[o];
    cand[o] = { E: { x: 2 * O.x - P1.x, y: 2 * O.y - P1.y }, F: { x: 2 * O.x - P2.x, y: 2 * O.y - P2.y } };
  });
  const o = st.dir;
  const x = o ? others.find((k) => k !== o) : null;
  return { p1, p2, P1, P2, others, side, cand, o, x, E: o ? cand[o].E : null, F: o ? cand[o].F : null, dn: p1 + p2, sq: p1 + p2 + 'EF', tx: x ? p1 + x + p2 : '' };
}
const tris = (g: any): Record<string, string[]> => ({ x: [g.x, g.p1, g.p2], o1: [g.o, g.p1, g.p2], n2: [g.o, g.p2, 'E'], n3: [g.o, 'E', 'F'], n4: [g.o, 'F', g.p1] });
const neededEdges = (g: any) => [ek(g.p2, 'E'), ek('E', 'F'), ek('F', g.p1)];

function targetVB(st: Stt) {
  const g = geo(st);
  const pts: Pt[] = ORDER.map((k) => V0[k]);
  let m = 1.15;
  if (g && st.sub === '3dir') {
    g.others.forEach((o: string) => pts.push(g.cand[o].E, g.cand[o].F));
    m = 0.95;
  } else if (g && g.o) {
    pts.push(g.E, g.F);
    m = 0.95;
  }
  const xs = pts.map((p) => p.x);
  const ys = pts.map((p) => p.y);
  const x0 = Math.min(...xs) - m;
  const y0 = Math.min(...ys) - m;
  return { x: x0, y: y0, w: Math.max(...xs) + m - x0, h: Math.max(...ys) + m - y0 };
}
const scaleOf = (w: number, h: number, vb: { w: number; h: number } | null) => (vb ? Math.min(w / vb.w, h / vb.h) || 40 : 40);

// the panel's text for each step: TX keys (title, help) + the variables they need
function contentOf(st: Stt, g: any): { t: string; h?: string; v?: Record<string, any>; chips?: string[]; q?: string; result?: boolean } {
  switch (st.sub) {
    case '1intro': return { t: '1t', h: '1h' };
    case '2draw': return { t: '2t', h: '2h' };
    case '2done': return { t: '2dt', h: '2dh', v: { dn: g.dn } };
    case '3select': return { t: '3st', h: '3sh', v: { dn: g.dn } };
    case '3dir': return { t: '3dt', h: '3dh', v: { dn: g.dn } };
    case '3place': return { t: '3pt', h: '3ph' };
    case '3connect': return { t: '3ct', h: '3ch', v: { sq: g.sq, n: st.edges.length } };
    case '3verify': return { t: '3vt', h: '3vh', v: { sq: g.sq, dn: g.dn } };
    case '4extend': return { t: '4et', h: '4eh', v: { o: g.o, n: st.extended.length } };
    case '4q1': return { t: '4q1t', h: '4q1h', chips: ['1', '2', '3', '4'], q: 'q1' };
    case '4q2': return { t: '4q2t', h: '4q2h', v: { sq: g.sq }, chips: ['2', '3', '4', '6'], q: 'q2' };
    case '4compare': return { t: '4ct', h: '4ch', v: { tx: g.tx, n: st.compared.length } };
    case '5ask': return { t: '5t', chips: ['Same', 'Half', 'Double', 'Four times'], q: 'q5' };
    default: return { t: '5dt', result: true };
  }
}
const CHIP_KEY: Record<string, string> = { Same: 'o_same', Half: 'o_half', Double: 'o_double', 'Four times': 'o_four' };

function Tool(props: any) {
  const [lang, setLangState] = useState<Lang>(normLang(props.lang));
  useEffect(() => {
    setLangState(normLang(props.lang));
  }, [props.lang]);
  const t = (key: string, vars?: Record<string, any>) => {
    const e = TX[key];
    let s = e ? e[lang] || e.en : key;
    if (vars) for (const k of Object.keys(vars)) s = s.split('{' + k + '}').join(String(vars[k]));
    return s;
  };
  const { ref: rootRef, W, H } = useBox();
  const F = frameOf(W, H);

  // ONE mutable model (the HTML's globals) + bump() (its render()).
  const M = useRef<Model | null>(null);
  if (!M.current) M.current = newModel();
  const m = M.current as Model;
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const finishedRef = useRef(false);
  const [sound, setSound] = useState(true);
  const soundOn = sound && !props.muted;
  const langRef = useRef<Lang>(lang);
  langRef.current = lang;
  const soundRef = useRef(soundOn);
  soundRef.current = soundOn;
  const svgRef = useRef<SVGSVGElement | null>(null);
  const celebBtnRef = useRef<HTMLButtonElement | null>(null);
  const [svgBox, setSvgBox] = useState({ w: 0, h: 0 });

  useEffect(() => {
    Snd.set(soundOn);
  }, [soundOn]);
  useEffect(() => {
    const el = svgRef.current;
    if (!el || typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver((entries) => {
      const r = entries[0].contentRect;
      setSvgBox((b) => (Math.abs(b.w - r.width) < 0.5 && Math.abs(b.h - r.height) < 0.5 ? b : { w: r.width, h: r.height }));
    });
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(
    () => () => {
      m.timers.forEach(clearTimeout);
      m.later.forEach(clearTimeout);
      m.rafs.forEach((id) => cancelAnimationFrame(id));
      if (m.tween) cancelAnimationFrame(m.tween);
    },
    [],
  );
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape' && M.current && M.current.celeb) {
        M.current.celeb = false;
        bump();
      }
    };
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, []);

  const emitState = () => emit({ type: 'state', state: snapshot() });
  const snapshot = () => {
    const st = m.st;
    return {
      toolId: TOOL_ID,
      screen: m.screen,
      stage: stageOf(st.sub),
      step: st.sub,
      diagonal: st.diag ? st.diag.join('') : null,
      sideSelected: st.sideSel,
      direction: st.dir,
      cornersPlaced: st.placed.length,
      sidesDrawn: st.edges.length,
      verified: st.verified,
      extended: st.extended.length,
      trianglesCompared: st.compared.length,
      answered: st.sub === '5done',
      canNext: canNext(),
      finished: finishedRef.current,
      sound: soundRef.current,
      lang: langRef.current,
    };
  };

  // ---------- state helpers ----------
  const G = () => geo(m.st);
  const P = (k: string): Pt => {
    if (V0[k]) return V0[k];
    const g = G();
    return g ? g[k] : (null as any);
  };
  const save = () => {
    m.hist.push(JSON.stringify(m.st));
    if (m.hist.length > 100) m.hist.shift();
  };
  const clearTimers = () => {
    m.timers.forEach(clearTimeout);
    m.timers = [];
  };
  const schedule = (fn: () => void, ms: number) => {
    const tok = m.st.sub;
    m.timers.push(
      setTimeout(() => {
        if (m.st.sub === tok) fn();
      }, ms),
    );
  };
  // untracked by undo/reset (as in the HTML), cleared on unmount only
  const later = (fn: () => void, ms: number) => {
    m.later.push(setTimeout(fn, ms));
  };
  const raf = (fn: (now: number) => void) => {
    m.rafs.push(requestAnimationFrame(fn));
  };
  const fb = (kind: string, key: string, vars?: Record<string, any>) => {
    m.fb = { kind, key, vars };
    if (kind === 'bad') Snd.cue('bad');
    else if (kind === 'hint') Snd.cue('hint');
    bump();
  };
  const updateView = () => {
    const tg = targetVB(m.st);
    const key = [tg.x, tg.y, tg.w, tg.h].join();
    if (!m.vb) {
      m.vb = tg;
      m.vbKey = key;
    }
    if (key !== m.vbKey) {
      m.vbKey = key;
      const from = Object.assign({}, m.vb);
      const t0 = performance.now();
      const dur = reduced() ? 0 : 650;
      if (m.tween) cancelAnimationFrame(m.tween);
      const step = (now: number) => {
        let k = dur ? Math.min(1, (now - t0) / dur) : 1;
        k = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        m.vb = { x: from.x + (tg.x - from.x) * k, y: from.y + (tg.y - from.y) * k, w: from.w + (tg.w - from.w) * k, h: from.h + (tg.h - from.h) * k };
        bump();
        if (k < 1) m.tween = requestAnimationFrame(step);
        else m.tween = 0;
      };
      m.tween = requestAnimationFrame(step);
    }
  };
  const render = () => {
    if (m.screen !== 'app') return;
    updateView();
    bump();
    emitState();
  };
  const go = (s: string) => {
    m.st.sub = s;
    m.st.wrong = [];
    m.fb = null;
    m.hintSub = null;
    emit({ type: 'event', name: 'stage_changed', detail: { stage: stageOf(s), step: s } });
    render();
  };

  // ---------- geometry of the pointer ----------
  const scaleNow = () => {
    const sv = svgRef.current;
    const r = sv ? sv.getBoundingClientRect() : { width: 0, height: 0 };
    return scaleOf(r.width, r.height, m.vb);
  };
  const px = (n: number) => n / scaleNow();
  const toWorld = (e: { clientX: number; clientY: number }): Pt => {
    const sv = svgRef.current as SVGSVGElement;
    const pt = sv.createSVGPoint();
    pt.x = e.clientX;
    pt.y = e.clientY;
    const p = pt.matrixTransform((sv.getScreenCTM() as DOMMatrix).inverse());
    return { x: p.x, y: p.y };
  };

  // ---------- actions ----------
  const nearestVertex = (p: Pt, keys: string[]) => {
    let best: string | null = null;
    let bd = px(30);
    for (const k of keys) {
      const V = P(k);
      if (!V) continue;
      const d = dist(p, V);
      if (d < bd) {
        bd = d;
        best = k;
      }
    }
    return best;
  };
  const lineKeys = () => (m.st.sub === '3connect' ? ORDER.concat(['E', 'F']) : ORDER);

  const tryLine = (a: string, b: string) => {
    const st = m.st;
    const g = G();
    if (st.sub === '2draw') {
      if (OPP[a] === b) {
        save();
        st.diag = [a, b].sort();
        Snd.cue('draw');
        Snd.cue('good');
        go('2done');
        fb('ok', 'f_diagOk', { dn: st.diag.join('') });
      } else fb('bad', 'f_diagSide', { ab: a + b });
      return;
    }
    const k = ek(a, b);
    const need = neededEdges(g);
    if (st.edges.includes(k)) {
      fb('info', 'f_already', { ab: a + b });
      return;
    }
    if (need.includes(k)) {
      save();
      st.edges.push(k);
      Snd.cue('draw');
      if (st.edges.length === 3) later(() => Snd.cue('good'), 140);
      render();
      if (st.edges.length === 3) fb('ok', 'f_allSides', { sq: g.sq });
      else fb('ok', 'f_sideDrawn', { ab: a + b });
      return;
    }
    if (k === ek(g.p1, g.p2)) fb('info', 'f_isSide', { dn: g.dn });
    else if (!k.includes('E') && !k.includes('F')) fb('bad', 'f_belongsABCD');
    else if (k === ek(g.p1, 'E') || k === ek(g.p2, 'F')) fb('bad', 'f_opposite');
    else fb('bad', 'f_joinNear');
  };
  const snapPt = (p: Pt, g: any): Pt => {
    const rings: Pt[] = [];
    g.others.forEach((o: string) => rings.push(g.cand[o].E, g.cand[o].F));
    for (const r of rings) if (dist(p, r) < px(28)) return { x: r.x, y: r.y };
    return { x: Math.round(p.x), y: Math.round(p.y) };
  };
  const isRing = (q: Pt, g: any) => g.others.some((o: string) => eq(q, g.cand[o].E) || eq(q, g.cand[o].F));
  const taken = (q: Pt, skip: number) => ORDER.some((k) => eq(V0[k], q)) || m.st.placed.some((z, i) => i !== skip && eq(z, q));
  const triAt = (p: Pt, T: Record<string, string[]>, ids: string[]) =>
    ids.find((id) => {
      const q = T[id].map((k) => P(k));
      return inTri(p, q[0], q[1], q[2]);
    });

  const compareAnim = (id: string, g: any) => {
    const T = tris(g);
    const src = T.x.map((k) => P(k));
    const tgt = T[id].map((k) => P(k));
    let t1 = tgt[1];
    let t2 = tgt[2];
    if (Math.sign(cross(sub(src[1], src[0]), sub(src[2], src[0]))) !== Math.sign(cross(sub(t1, tgt[0]), sub(t2, tgt[0])))) {
      const z = t1;
      t1 = t2;
      t2 = z;
    }
    let th = Math.atan2(t1.y - tgt[0].y, t1.x - tgt[0].x) - Math.atan2(src[1].y - src[0].y, src[1].x - src[0].x);
    while (th > Math.PI) th -= 2 * Math.PI;
    while (th < -Math.PI) th += 2 * Math.PI;
    const c0 = cen(src);
    const c1 = cen(tgt);
    const t0 = performance.now();
    const rm = reduced();
    const dur = rm ? 1 : 1000;
    m.busy = true;
    bump();
    Snd.cue('whoosh');
    const step = (now: number) => {
      const k = Math.min(1, (now - t0) / dur);
      const e = k < 0.5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
      const a = th * e;
      const c = { x: c0.x + (c1.x - c0.x) * e, y: c0.y + (c1.y - c0.y) * e };
      const co = Math.cos(a);
      const si = Math.sin(a);
      m.ghost = {
        pts: src.map((p) => {
          const v = sub(p, c0);
          return { x: c.x + v.x * co - v.y * si, y: c.y + v.x * si + v.y * co };
        }),
      };
      bump();
      if (k < 1) {
        raf(step);
        return;
      }
      later(() => {
        m.ghost = null;
        m.busy = false;
        save();
        m.st.compared.push(id);
        Snd.cue('fit');
        render();
        if (m.st.compared.length === 3) {
          later(() => Snd.cue('good'), 260);
          fb('ok', 'f_fits3', { tx: g.tx });
        } else fb('ok', 'f_fits1');
      }, rm ? 0 : 350);
    };
    raf(step);
  };

  const answer = (q: string, v: string) => {
    const st = m.st;
    const g = G();
    if (q === 'q1') {
      if (v === '2') {
        save();
        st.num1 = ORIG_T.slice();
        Snd.cue('good');
        go('4q2');
        fb('ok', 'f_q1ok');
      } else {
        st.wrong.push(v);
        fb('bad', v === '1' ? 'f_q1a' : 'f_q1b', { dn: g.dn });
      }
    } else if (q === 'q2') {
      if (v === '4') {
        save();
        st.num2 = NEW_T.slice();
        Snd.cue('good');
        go('4compare');
        fb('ok', 'f_q2ok', { sq: g.sq });
      } else {
        st.wrong.push(v);
        fb('bad', 'f_q2no', { sq: g.sq });
      }
    } else if (q === 'q5') {
      emit({ type: 'event', name: 'answer_checked', detail: { question: 'area_compare', choice: v, correct: v === 'Double' } });
      if (v === 'Double') {
        save();
        Snd.cue('win');
        go('5done');
        fb('ok', 'f_correct');
      } else {
        st.wrong.push(v);
        fb('bad', v === 'Same' ? 'f_same' : v === 'Half' ? 'f_half' : 'f_four');
      }
    }
  };

  const checkPlace = () => {
    const st = m.st;
    const g = G();
    const n = st.placed.length;
    if (n < 2) {
      fb('info', n === 1 ? 'f_place1' : 'f_place2');
      return;
    }
    const bad: number[] = [];
    let msg = '';
    let vars: Record<string, any> = {};
    const d = sub(g.P2, g.P1);
    st.placed.forEach((q, i) => {
      if (eq(q, g.E) || eq(q, g.F)) return;
      bad.push(i);
      if (msg) return;
      const other = g.others.find((k: string) => k !== g.o);
      const oc = g.cand[other];
      if (eq(q, oc.E) || eq(q, oc.F)) {
        msg = 'f_otherSide';
        return;
      }
      const onPerp = [g.P1, g.P2].some((A: Pt) => Math.abs(dot(sub(q, A), d)) < 1e-6) && Math.sign(cross(d, sub(q, g.P1))) === g.side(g.o);
      msg = onPerp ? 'f_goodDir' : 'f_rightAngle';
      vars = { dn: g.dn };
    });
    if (bad.length) {
      st.bad = bad;
      render();
      fb('bad', msg, vars);
      return;
    }
    if (eq(st.placed[0], st.placed[1])) {
      fb('bad', 'f_diffPoints');
      return;
    }
    save();
    st.bad = [];
    st.placedOk = true;
    Snd.cue('good');
    go('3connect');
    fb('ok', 'f_cornersOk');
  };
  const verify = () => {
    const g = G();
    const Q = [g.P1, g.P2, g.E, g.F];
    const L = Q.map((V: Pt, i: number) => dist(V, Q[(i + 1) % 4]));
    const sidesEq = L.every((l: number) => Math.abs(l - L[0]) < 1e-6);
    const right = Q.every((V: Pt, i: number) => Math.abs(dot(sub(Q[(i + 1) % 4], V), sub(Q[(i + 3) % 4], V))) < 1e-6);
    if (!(sidesEq && right)) {
      fb('bad', 'f_notSquare');
      return;
    }
    save();
    m.st.verified = true;
    Snd.cue('stage');
    go('3verify');
    emit({ type: 'event', name: 'construction_checked', detail: { ok: true, square: g.sq } });
    fb('ok', 'f_verified');
  };
  const check = () => {
    if (m.screen !== 'app') return;
    const st = m.st;
    const s = st.sub;
    const g = G();
    if (s === '2draw') fb('info', 'f_c_draw');
    else if (s === '3select') fb('info', 'f_c_select', { dn: g.dn });
    else if (s === '3dir') fb('info', 'f_c_dir');
    else if (s === '3place') checkPlace();
    else if (s === '3connect') {
      const n = 3 - st.edges.length;
      if (n > 0) fb('info', 'f_c_more' + n);
      else verify();
    } else if (s === '4extend') fb('info', st.extended.length ? 'f_c_ext1' : 'f_c_ext', { o: g.o });
    else if (s === '4q1' || s === '4q2' || s === '5ask') fb('info', 'f_c_answer');
    else if (s === '4compare') {
      if (st.compared.length >= 3) fb('info', 'h_next');
      else fb('info', 'f_c_cmp', { n: 3 - st.compared.length });
    } else if (s === '2done' || s === '3verify') fb('info', 'h_next');
  };
  const hint = () => {
    if (m.screen !== 'app') return;
    const s = m.st.sub;
    const g = G();
    const H: Record<string, [string, Record<string, any>?]> = {
      '2draw': ['h_2draw'],
      '2done': ['h_next'],
      '3select': ['h_3select', g ? { dn: g.dn } : undefined],
      '3dir': ['h_3dir'],
      '3place': ['h_3place', g ? { dn: g.dn } : undefined],
      '3connect': ['h_3connect', g ? { p1: g.p1, p2: g.p2 } : undefined],
      '3verify': ['h_next'],
      '4extend': ['h_4extend', g ? { o: g.o, p1: g.p1, p2: g.p2 } : undefined],
      '4q1': ['h_4q1', g ? { dn: g.dn } : undefined],
      '4q2': ['h_4q2', g ? { o: g.o } : undefined],
      '4compare': m.st.compared.length >= 3 ? ['h_next'] : ['h_4compare'],
      '5ask': ['h_5ask'],
    };
    const h = H[s];
    if (!h) return;
    m.hintSub = s;
    emit({ type: 'event', name: 'hint_shown', detail: { step: s } });
    fb('hint', h[0], h[1]);
  };

  // ---------- pointer input (same thresholds as the HTML) ----------
  const onDown = (e: React.PointerEvent<SVGSVGElement>) => {
    if (m.busy) return;
    const st = m.st;
    const p = toWorld(e);
    const s = st.sub;
    const g = G();
    const capture = () => {
      try {
        (e.currentTarget as any).setPointerCapture(e.pointerId);
      } catch {}
    };
    if (s === '2draw' || s === '3connect') {
      const v = nearestVertex(p, lineKeys());
      if (!v) {
        if (m.pending) {
          m.pending = null;
          bump();
        }
        return;
      }
      Snd.cue('tap');
      if (m.pending && m.pending !== v) {
        const a = m.pending;
        m.pending = null;
        tryLine(a, v);
        bump();
        return;
      }
      m.pending = null;
      m.drag = { type: 'line', from: v, cur: P(v), moved: false };
      capture();
      bump();
      return;
    }
    if (s === '3select') {
      if (segDist(p, g.P1, g.P2) < px(22)) {
        save();
        st.sideSel = true;
        Snd.cue('good');
        go('3dir');
        fb('ok', 'f_sideOk', { dn: g.dn });
      } else fb('bad', 'f_tapDiag', { dn: g.dn });
      return;
    }
    if (s === '3dir') {
      if (segDist(p, g.P1, g.P2) < px(14)) {
        fb('info', 'f_besideDiag');
        return;
      }
      const sg = Math.sign(cross(sub(g.P2, g.P1), sub(p, g.P1)));
      const o = g.others.find((k: string) => g.side(k) === sg);
      save();
      st.dir = o;
      Snd.cue('tap');
      go('3place');
      fb('info', 'f_dir', { o });
      return;
    }
    if (s === '3place') {
      const idx = st.placed.findIndex((q) => dist(p, q) < px(26));
      if (idx >= 0) {
        save();
        m.drag = { type: 'pt', idx };
        capture();
        Snd.cue('tap');
        return;
      }
      if (st.placed.length >= 2) {
        fb('info', 'f_bothPlaced');
        return;
      }
      const q = snapPt(p, g);
      if (taken(q, -1)) {
        fb('bad', 'f_pointTaken');
        return;
      }
      save();
      st.placed.push(q);
      st.bad = [];
      m.drag = { type: 'pt', idx: st.placed.length - 1 };
      capture();
      Snd.cue('place');
      render();
      fb('info', st.placed.length === 2 ? 'f_bothCornersPlaced' : 'f_cornerPlaced');
      return;
    }
    if (s === '4extend') {
      const sides = [['A', 'B'], ['B', 'C'], ['C', 'D'], ['D', 'A']];
      let bs: string[] | null = null;
      let bd = px(22);
      for (const sd of sides) {
        const d = segDist(p, V0[sd[0]], V0[sd[1]]);
        if (d < bd) {
          bd = d;
          bs = sd;
        }
      }
      if (!bs) return;
      const name = bs.join('');
      if (!bs.includes(g.o)) {
        fb('bad', 'f_notExt', { ab: name, o: g.o });
        return;
      }
      const k = ek(bs[0], bs[1]);
      if (st.extended.includes(k)) {
        fb('info', 'f_alreadyExt', { ab: name });
        return;
      }
      save();
      st.extended.push(k);
      Snd.cue('draw');
      render();
      if (st.extended.length === 2) {
        later(() => Snd.cue('good'), 150);
        fb('ok', 'f_extBoth');
        schedule(() => go('4q1'), 1400);
      } else fb('ok', 'f_extDone', { ab: name, o: g.o });
      return;
    }
    if (s === '4q1' || s === '4q2') {
      const T = tris(g);
      const list = s === '4q1' ? ORIG_T : NEW_T;
      const arr = s === '4q1' ? st.num1 : st.num2;
      const id = triAt(p, T, list);
      if (!id) return;
      const i = arr.indexOf(id);
      if (i >= 0) {
        arr.splice(i, 1);
        Snd.cue('uncount');
      } else {
        arr.push(id);
        Snd.cue('count', arr.length - 1);
      }
      bump();
      return;
    }
    if (s === '4compare') {
      const T = tris(g);
      const id = triAt(p, T, ['x'].concat(NEW_T));
      if (!id) return;
      if (id === 'x') {
        fb('info', 'f_tx', { tx: g.tx });
        return;
      }
      if (id === 'o1') {
        fb('info', 'f_both');
        return;
      }
      if (st.compared.includes(id)) {
        fb('info', 'f_checked');
        return;
      }
      compareAnim(id, g);
    }
  };
  const onMove = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = m.drag;
    if (!d) return;
    const p = toWorld(e);
    if (d.type === 'line') {
      const v = nearestVertex(p, lineKeys());
      d.cur = v ? P(v) : p;
      if (dist(p, P(d.from)) > px(8)) d.moved = true;
      bump();
    } else {
      const g = G();
      const q = snapPt(p, g);
      if (!taken(q, d.idx)) {
        if (!eq(q, m.st.placed[d.idx]) && isRing(q, g)) Snd.cue('snap');
        m.st.placed[d.idx] = q;
        m.st.bad = [];
        bump();
      }
    }
  };
  const onUp = (e: React.PointerEvent<SVGSVGElement>) => {
    const d = m.drag;
    if (!d) return;
    m.drag = null;
    if (d.type === 'line') {
      const v = nearestVertex(toWorld(e), lineKeys());
      if (v && v !== d.from) tryLine(d.from, v);
      else if (!d.moved) {
        m.pending = d.from;
        fb('info', 'f_pending', { a: d.from });
      }
    }
    render();
  };
  const onCancel = () => {
    m.drag = null;
    bump();
  };

  // ---------- flow ----------
  const closeCeleb = () => {
    m.celeb = false;
  };
  const start = () => {
    if (m.screen === 'app') {
      if (m.st.sub === '1intro') {
        save();
        Snd.cue('start');
        go('2draw');
        return true;
      }
      return false;
    }
    if (m.screen !== 'start') return false;
    Snd.cue('start');
    m.st = fresh();
    m.hist = [];
    m.drag = null;
    m.pending = null;
    m.ghost = null;
    m.busy = false;
    m.fb = null;
    m.hintSub = null;
    m.vb = null;
    m.vbKey = '';
    if (m.tween) cancelAnimationFrame(m.tween);
    m.tween = 0;
    m.screen = 'app';
    emit({ type: 'event', name: 'started', detail: {} });
    render();
    return true;
  };
  const undo = () => {
    if (m.screen !== 'app' || m.busy) return false;
    if (!m.hist.length) {
      fb('info', 'f_nothing');
      return false;
    }
    clearTimers();
    Snd.cue('undo');
    m.st = JSON.parse(m.hist.pop() as string);
    m.drag = null;
    m.pending = null;
    m.ghost = null;
    m.hintSub = null;
    m.fb = { kind: 'info', key: 'f_undone' };
    render();
    return true;
  };
  const reset = () => {
    clearTimers();
    Snd.cue('reset');
    m.st = fresh();
    m.hist = [];
    m.drag = null;
    m.pending = null;
    m.ghost = null;
    m.busy = false;
    m.fb = null;
    m.hintSub = null;
    m.vb = null;
    m.vbKey = '';
    if (m.tween) cancelAnimationFrame(m.tween);
    m.tween = 0;
    finishedRef.current = false;
    closeCeleb();
    m.screen = 'start';
    bump();
    emitState();
    return true;
  };
  // the stage is complete (this is when Next lights up): the intro, the drawn diagonal, the verified square, all three triangles compared
  const canNext = () => {
    if (m.screen !== 'app' || m.busy || m.celeb) return false;
    const st = m.st;
    return st.sub === '1intro' || st.sub === '2done' || st.sub === '3verify' || (st.sub === '4compare' && st.compared.length >= 3);
  };
  const next = () => {
    if (!canNext()) return false;
    const sub = m.st.sub;
    if (sub === '1intro') return start();
    Snd.cue('click');
    go(sub === '2done' ? '3select' : sub === '3verify' ? '4extend' : '5ask');
    return true;
  };
  // the footer's one primary button: Next on every stage, Finish (the celebration card) on the last
  const primary = () => (m.st.sub === '5done' ? openCeleb() : next());
  const openCeleb = () => {
    if (m.screen !== 'app' || m.st.sub !== '5done' || finishedRef.current) return false;
    m.celeb = true;
    Snd.cue('finish');
    emit({ type: 'event', name: 'celebration_opened', detail: {} });
    bump();
    later(() => {
      if (celebBtnRef.current) celebBtnRef.current.focus();
    }, 50);
    return true;
  };
  // the ONE terminal event: sent once, from the celebration card's Finish button (or the AI's finish call); re-armed only by reset()
  const finish = () => {
    if (m.screen !== 'app' || m.st.sub !== '5done' || finishedRef.current) return false;
    finishedRef.current = true;
    Snd.cue('good');
    closeCeleb();
    const g = G();
    emit({
      type: 'event',
      name: 'finished',
      detail: {
        doneId: DONE_ID,
        evaluated: false,
        interactions: { diagonal: g.dn, square: g.sq, answered: 'Double' },
        learned: [
          'A square constructed on the diagonal of a square has double the area of the original square.',
          'The new square is made of 4 equal triangles and the original of 2 of them, so the area is 4 ÷ 2 = 2 times.',
        ],
      },
    });
    fb('ok', 'f_welldone');
    emitState();
    return true;
  };
  const toggleSound = () => {
    const nv = !sound;
    setSound(nv);
    Snd.set(nv && !props.muted);
    if (nv && !props.muted) Snd.cue('click');
  };

  // ---------- agent control (the HTML's API object + getState/setLang/setParam) ----------
  const api: Record<string, any> = {
    start,
    next,
    undo,
    hint,
    check,
    reset,
    finish,
    celebrate: openCeleb,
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
      const d: any = e.data;
      if (!d || d.type !== 'command') return;
      const fn = apiRef.current[d.method || d.command];
      let result: any;
      try {
        if (typeof fn === 'function') result = fn.apply(null, d.args || []);
      } catch (err: any) {
        result = { error: String(err && err.message) };
      }
      emit({ type: 'response', id: d.id, result });
    };
    window.addEventListener('message', onMsg);
    emit({ type: 'ready', toolId: TOOL_ID });
    emit({ type: 'state', state: snapRef.current() });
    return () => window.removeEventListener('message', onMsg);
  }, []);
  useEffect(() => {
    emit({ type: 'state', state: snapRef.current() });
  }, [lang]);

  // ---------- render ----------
  const st = m.st;
  const g = G();
  const onApp = m.screen === 'app';
  const c = onApp ? contentOf(st, g) : null;
  const stg = stageOf(st.sub);
  const intro = st.sub === '1intro';
  const fbSig = m.fb ? m.fb.kind + '/' + m.fb.key + '/' + JSON.stringify(m.fb.vars || {}) : '';
  const sig = [lang, m.screen, st.sub, st.wrong.join(), st.edges.length, st.extended.length, st.compared.length, fbSig, m.hintSub || '', finishedRef.current ? 1 : 0, Math.round(W) + 'x' + Math.round(H)].join('|');
  const panelRef = useFitPanel(sig, F.roomy, '');

  const sceneJSX = () => {
    if (!onApp || !m.vb) return null;
    const s = st.sub;
    const hint = m.hintSub === s;
    const sc = scaleOf(svgBox.w, svgBox.h, m.vb);
    const u = 1 / sc;
    // POINT LETTERS (A, B, C, D, E, F): 6% of the main figure's pixel side (the given square ABCD, SZ units, not the grid),
    // never below FLOOR (18 on phones/portrait, max(20, 1.3*pf) on roomy frames = 20 laptop/tablet, 23.6 web, 31.2 smart),
    // never above 44 — REAL rendered px. (The HTML draws them at a fixed 16px.)
    const letterFloor = F.roomy ? Math.max(20, 1.3 * F.pf) : LETTER_FLOOR_SMALL;
    const letterPx = clamp(0.06 * SZ * sc, letterFloor, LETTER_MAX);
    // the same rule on the SETTLED view (the tween's end), so a letter that must turn away from the board edge decides once, not mid-tween
    const tg = targetVB(st);
    const scT = scaleOf(svgBox.w, svgBox.h, tg);
    const pxT = clamp(0.06 * SZ * scT, letterFloor, LETTER_MAX);
    const visX0 = tg.x + tg.w / 2 - svgBox.w / scT / 2;
    const visX1 = tg.x + tg.w / 2 + svgBox.w / scT / 2;
    const visY0 = tg.y + tg.h / 2 - svgBox.h / scT / 2;
    const visY1 = tg.y + tg.h / 2 + svgBox.h / scT / 2;
    // px of board left between a letter's ink box and the nearest board edge, if it sits in direction dir from vertex V
    const edgeRoom = (V: Pt, dir: Pt) => {
      const o = (LETTER_CLEAR + (Math.abs(dir.x) * 0.375 + Math.abs(dir.y) * 0.37) * pxT) / scT;
      const cx2 = V.x + dir.x * o;
      const cy2 = V.y + dir.y * o;
      const hw = (0.375 * pxT) / scT;
      const hh = (0.37 * pxT) / scT;
      return Math.min(cx2 - hw - visX0, visX1 - cx2 - hw, cy2 - hh - visY0, visY1 - cy2 - hh) * scT;
    };
    const turn = (dir: Pt, a: number): Pt => ({ x: dir.x * Math.cos(a) - dir.y * Math.sin(a), y: dir.x * Math.sin(a) + dir.y * Math.cos(a) });
    const vw = svgBox.w / sc;
    const vh = svgBox.h / sc;
    const cx = m.vb.x + m.vb.w / 2;
    const cy = m.vb.y + m.vb.h / 2;
    const out: React.ReactNode[] = [];
    let n = 0;
    const key = () => 'e' + n++;
    for (let x = Math.floor(cx - vw / 2); x <= Math.ceil(cx + vw / 2); x++)
      for (let y = Math.floor(cy - vh / 2); y <= Math.ceil(cy + vh / 2); y++) out.push(<circle key={'d' + x + '_' + y} className="gdot" cx={x} cy={y} r={f(2 * u)} />);
    const sqDone = !!(g && g.o && st.edges.length === 3);
    if (sqDone) out.push(<polygon key={key()} className="newsq" points={poly([g.P1, g.P2, g.E, g.F])} />);
    out.push(<polygon key={key()} className="origsq" points={poly(ORDER.map((k) => V0[k]))} />);

    // triangles
    if (sqDone && stg >= 4 && s !== '4extend') {
      const T = tris(g);
      let list: string[];
      let on1: string[] = [];
      let on2: string[] = [];
      let nums: string[] = [];
      let cls = 'b1';
      if (s === '4q1') {
        list = ORIG_T;
        on1 = st.num1;
        nums = st.num1;
      } else {
        list = ['x'].concat(NEW_T);
        on1 = ['x'];
        on2 = s === '4q2' ? st.num2 : NEW_T;
        nums = st.num2;
        cls = 'b2';
      }
      list.forEach((id) => {
        const ps = T[id].map((k) => P(k));
        let cn = 'tri';
        if (on2.includes(id) && id !== 'x') cn += ' on2';
        else if (on1.includes(id)) cn += ' on1';
        if (s === '4compare' && st.compared.includes(id)) cn += ' fit';
        if (hint && (s === '4q1' || s === '4q2')) cn += ' hl pulse';
        out.push(<polygon key={key()} className={cn} points={poly(ps)} />);
      });
      nums.forEach((id, i) => {
        const cc = cen(T[id].map((k) => P(k)));
        out.push(
          <g key={key()} className={'badge ' + cls}>
            <circle cx={f(cc.x)} cy={f(cc.y)} r={f(11 * u)} />
            <text x={f(cc.x)} y={f(cc.y)} fontSize={f(12 * u)}>{i + 1}</text>
          </g>,
        );
      });
    }
    // extended sides
    if (g && g.o) {
      st.extended.forEach((k) => {
        const K = V0[k.replace(g.o, '')];
        const O = V0[g.o];
        const Z = { x: 2 * O.x - K.x, y: 2 * O.y - K.y };
        out.push(<line key={key()} className="ext" x1={f(K.x)} y1={f(K.y)} x2={f(Z.x)} y2={f(Z.y)} />);
      });
      if (hint && s === '4extend')
        [g.p1, g.p2].forEach((k: string) => {
          const K = V0[k];
          const O = V0[g.o];
          out.push(<line key={key()} className="hlside pulse" x1={f(K.x)} y1={f(K.y)} x2={f(O.x)} y2={f(O.y)} />);
        });
    }
    // diagonal
    if (g) out.push(<line key={key()} className={'diag' + (st.sideSel ? ' side' : '') + (hint && s === '3select' ? ' pulse' : '')} x1={f(g.P1.x)} y1={f(g.P1.y)} x2={f(g.P2.x)} y2={f(g.P2.y)} />);
    // new sides
    st.edges.forEach((k) => {
      const a = P(k[0]);
      const b = P(k[1]);
      out.push(<line key={key()} className="nedge" x1={f(a.x)} y1={f(a.y)} x2={f(b.x)} y2={f(b.y)} />);
    });
    // guides
    if (g && g.o && (s === '3place' || s === '3connect')) {
      [[g.P1, g.F], [g.P2, g.E]].forEach(([A, Z]: any) => {
        const e = add(A, sub(Z, A), 1.45);
        out.push(<line key={key()} className="guide" x1={f(A.x)} y1={f(A.y)} x2={f(e.x)} y2={f(e.y)} />);
      });
    }
    // construction points
    if (g && (s === '3select' || s === '3dir' || s === '3place')) {
      g.others.forEach((o: string) => {
        if (g.o && o !== g.o) return;
        [g.cand[o].E, g.cand[o].F].forEach((cp: Pt) => {
          out.push(<circle key={key()} className={'ring' + (hint && s === '3place' ? ' pulse' : '')} cx={cp.x} cy={cp.y} r={f(13 * u)} />);
        });
      });
    }
    // direction arrows
    if (g && s === '3dir') {
      const Mid = { x: (g.P1.x + g.P2.x) / 2, y: (g.P1.y + g.P2.y) / 2 };
      g.others.forEach((o: string) => {
        const d = unit(sub(V0[o], Mid));
        const a = add(Mid, d, 0.35);
        const tp = add(Mid, d, 1.05);
        const nn = { x: -d.y, y: d.x };
        const hs = 12 * u;
        const b1 = add(add(tp, d, -hs), nn, hs * 0.7);
        const b2 = add(add(tp, d, -hs), nn, -hs * 0.7);
        out.push(
          <g key={key()} className="pulse">
            <line className="arrow" x1={f(a.x)} y1={f(a.y)} x2={f(tp.x)} y2={f(tp.y)} />
            <polygon className="arrow" points={poly([tp, b1, b2])} />
          </g>,
        );
      });
    }
    // placed corners
    if (s === '3place') st.placed.forEach((q, i) => out.push(<circle key={key()} className={'pl' + (st.bad.includes(i) ? ' bad' : '')} cx={f(q.x)} cy={f(q.y)} r={f(8 * u)} />));
    // rubber band
    if (m.drag && m.drag.type === 'line') {
      const a = P(m.drag.from);
      out.push(<line key={key()} className="rubber" x1={f(a.x)} y1={f(a.y)} x2={f(m.drag.cur.x)} y2={f(m.drag.cur.y)} />);
    }
    if (m.pending) {
      const a = P(m.pending);
      out.push(<circle key={key()} className="pend pulse" cx={f(a.x)} cy={f(a.y)} r={f(16 * u)} />);
    }
    // verification marks
    if (st.verified && s === '3verify') {
      const Q = [g.P1, g.P2, g.E, g.F];
      const mm = 11 * u;
      Q.forEach((V: Pt, i: number) => {
        const a = unit(sub(Q[(i + 1) % 4], V));
        const b = unit(sub(Q[(i + 3) % 4], V));
        const p1 = add(V, a, mm);
        const p2 = add(p1, b, mm);
        const p3 = add(V, b, mm);
        out.push(<path key={key()} className="mark" d={`M${f(p1.x)} ${f(p1.y)}L${f(p2.x)} ${f(p2.y)}L${f(p3.x)} ${f(p3.y)}`} />);
        const N = Q[(i + 1) % 4];
        const Mp = { x: (V.x + N.x) / 2, y: (V.y + N.y) / 2 };
        const nn = { x: -a.y, y: a.x };
        const t1 = add(Mp, nn, 7 * u);
        const t2 = add(Mp, nn, -7 * u);
        out.push(<line key={key()} className="mark" x1={f(t1.x)} y1={f(t1.y)} x2={f(t2.x)} y2={f(t2.y)} />);
      });
    }
    if (m.ghost) out.push(<polygon key={key()} className="ghost" points={poly(m.ghost.pts)} />);
    // vertices
    const vs = ORDER.slice();
    if (st.placedOk) vs.push('E', 'F');
    const oc = { x: SZ / 2, y: SZ / 2 };
    vs.forEach((k) => {
      const V = P(k);
      const isNew = k === 'E' || k === 'F';
      const cc = isNew ? V0[g.o] : oc;
      let d = unit(sub(V, cc));
      // outward from the figure; if that would crowd the board edge (a phone's short board, the vertex at the top/bottom), turn 45 degrees to the side with more room
      if (svgBox.w > 0 && edgeRoom(V, d) < LETTER_EDGE) {
        // never turn onto the dotted guide that runs on past a new corner (it points the way the old square's corner O does)
        const gd = g && g.o ? unit(sub(V0[g.o], oc)) : null;
        const cands = [turn(d, Math.PI / 4), turn(d, -Math.PI / 4)];
        const free = cands.filter((c2) => !gd || c2.x * gd.x + c2.y * gd.y < 0.9);
        const pool = free.length ? free : cands;
        d = pool.reduce((best, c2) => (edgeRoom(V, c2) > edgeRoom(V, best) ? c2 : best), pool[0]);
      }
      // px from the vertex to the letter's centre: clear the dot, the 16px pending ring and the 13px corner ring (21px to the
      // nearest ink edge), plus half the glyph box along the direction it sits in (width ~0.75em, cap height ~0.74em)
      const L = add(V, d, (LETTER_CLEAR + (Math.abs(d.x) * 0.375 + Math.abs(d.y) * 0.37) * letterPx) * u);
      const pl = hint && (s === '2draw' || s === '3connect') ? ' pulse' : '';
      out.push(<circle key={key()} className={'vtx' + (isNew ? ' new' : '') + pl} cx={f(V.x)} cy={f(V.y)} r={f(6.5 * u)} />);
      out.push(<text key={key()} className="lbl" x={f(L.x)} y={f(L.y)} fontSize={f(letterPx * u)}>{k}</text>);
    });
    return out;
  };

  const speaker = sound ? (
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
  );
  const allDone = st.sub === '5done';
  const nextOn = st.sub === '5done' ? !finishedRef.current : canNext();
  const ready = (st.sub === '3place' && st.placed.length === 2 && !st.bad.length) || (st.sub === '3connect' && st.edges.length === 3);
  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');
  const gg = g || { dn: '', sq: '' };

  return (
    <div
      ref={rootRef}
      className={cls}
      style={{
        // the mandatory root-sizing recipe (all four lines) + the units the converted CSS needs
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT,
        lineHeight: 'normal', // the HTML has no preflight (UA 'normal'); the CV's Tailwind preflight would inherit 1.5 into buttons and bare text
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{CSS}</style>
      <div className={'app' + (m.screen === 'start' ? ' at-start' : '')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">
            <h1>{t('title')}</h1>
          </div>
          <div className="hr">
            <ol className="steps" id="steps">
              {onApp
                ? [1, 2, 3, 4, 5].map((i) => (
                    <li key={i} className={i === stg ? 'cur' : i < stg || allDone ? 'done' : ''}>
                      <b>{i < stg || allDone ? OK_MARK : i}</b>
                      <span>{t('st' + i)}</span>
                    </li>
                  ))
                : null}
            </ol>
            <button className="ibtn sndBtn" type="button" aria-label={sound ? t('soundOn') : t('soundOff')} aria-pressed={sound} title={sound ? t('soundOn') : t('soundOff')} onClick={toggleSound}>
              {speaker}
            </button>
          </div>
        </header>
        <section className="start" id="start" aria-label={t('start')} hidden={m.screen !== 'start'}>
          <div className="scard">
            <h2 className="s-title">{t('title')}</h2>
            <div className="s-art">
              <svg viewBox="0 0 330 216" role="img" aria-label={t('artAria')}>
                <g fill="#CDD0E6">
                  <circle cx="30" cy="30" r="2" />
                  <circle cx="30" cy="100" r="2" />
                  <circle cx="30" cy="170" r="2" />
                  <circle cx="300" cy="30" r="2" />
                  <circle cx="300" cy="100" r="2" />
                  <circle cx="300" cy="170" r="2" />
                </g>
                <polygon points="90,30 240,30 240,180 90,180" fill="rgba(74,77,201,.10)" stroke="#4A4DC9" strokeWidth="4" strokeLinejoin="round" />
                <g fill="#1E2040" stroke="#fff" strokeWidth="2.5">
                  <circle cx="90" cy="30" r="6.5" />
                  <circle cx="240" cy="30" r="6.5" />
                  <circle cx="240" cy="180" r="6.5" />
                  <circle cx="90" cy="180" r="6.5" />
                </g>
                <g fontFamily={ART_FONT} fontSize="20" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central">
                  <text x="72" y="16">A</text>
                  <text x="258" y="16">B</text>
                  <text x="258" y="200">C</text>
                  <text x="72" y="200">D</text>
                </g>
                <g transform="translate(290 34)">
                  <circle r="21" fill="#fff" stroke="#E1E3F1" strokeWidth="3" />
                  <text fontFamily={ART_FONT} fontSize="24" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central">?</text>
                </g>
              </svg>
            </div>
            <p className="s-tag">{t('startTag')}</p>
            <button className="s-btn" id="bStart" type="button" onClick={() => start()}>{t('start')}</button>
          </div>
        </section>
        <main id="main" hidden={m.screen !== 'app'}>
          <section className="panel" id="panel" aria-live="polite" ref={panelRef as any}>
            <div className="pin">
              {c ? (
                <>
                  <div className={'kick' + (c.result ? ' rk' : '')}>{t('kick', { n: stg, name: t('st' + stg) })}</div>
                  <h2 className="prompt">{t(c.t, c.v)}</h2>
                  {c.h ? <p className="help">{t(c.h, c.v)}</p> : null}
                  {c.chips ? (
                    <div className="chips">
                      {c.chips.map((v) => (
                        <button
                          key={v}
                          className={'chip' + (st.wrong.includes(v) ? ' wrong' : '')}
                          data-q={c.q}
                          data-v={v}
                          onClick={() => {
                            Snd.cue('click');
                            answer(c.q as string, v);
                          }}
                        >
                          {CHIP_KEY[v] ? t(CHIP_KEY[v]) : v}
                        </button>
                      ))}
                    </div>
                  ) : null}
                  {c.result ? (
                    <div className="result">
                      <div className="row"><span>{t('r_orig')}</span><b>{t('r_2')}</b></div>
                      <div className="row"><span>{t('r_new')}</span><b>{t('r_4')}</b></div>
                      <div className="calc">4 ÷ 2 = 2</div>
                      <div className="calc2">{t('r_calc2')}</div>
                      <p className="final">{t('r_final')}</p>
                    </div>
                  ) : null}
                  <div className={'fb' + (c.result ? ' rk' : '') + (m.fb ? ' show ' + m.fb.kind : '')}>{m.fb ? t(m.fb.key, m.fb.vars) : ''}</div>
                </>
              ) : null}
            </div>
          </section>
          <div className="stage">
            <svg
              id="ws"
              ref={svgRef}
              preserveAspectRatio="xMidYMid meet"
              aria-label={t('wsAria')}
              viewBox={m.vb ? [m.vb.x, m.vb.y, m.vb.w, m.vb.h].map(f).join(' ') : undefined}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
            >
              <g id="scene">{sceneJSX()}</g>
            </svg>
          </div>
        </main>
        <footer id="foot" hidden={m.screen !== 'app'}>
          <button
            className={'btn primary' + (nextOn ? ' nudge' : '')}
            id="bNext"
            type="button"
            disabled={!nextOn}
            onClick={() => primary()}
          >
            {st.sub === '5done' ? (finishedRef.current ? t('finished') + ' ' + OK_MARK : t('finish')) : t('next')}
          </button>
          <button className="btn" id="bUndo" type="button" disabled={!m.hist.length || m.busy} onClick={() => undo()}>{t('undo')}</button>
          <button className="btn" id="bHint" type="button" disabled={st.sub === '5done' || intro} onClick={() => hint()}>{t('hint')}</button>
          <button
            className={'btn check' + (ready ? ' ready' : '')}
            id="bCheck"
            type="button"
            disabled={st.sub === '5done' || intro}
            onClick={() => {
              Snd.cue('click');
              check();
            }}
          >
            {t('check')}
          </button>
          <button className="btn" id="bReset" type="button" onClick={() => reset()}>{t('reset')}</button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!m.celeb} role="dialog" aria-modal="true" aria-labelledby="cTitle" style={{ position: 'absolute', willChange: 'transform' }}>
        <div className="ccard">
          <div className="cf" id="cf" aria-hidden="true">
            {Array.from({ length: 26 }, (_, i) => (
              <motion.i key={i} style={{ left: (i * 37) % 100 + '%', background: CONFETTI_COLS[i % CONFETTI_COLS.length], animationDelay: ((i * 13) % 20) / 10 + 's', animationDuration: 2.2 + (i % 5) * 0.35 + 's' }} />
            ))}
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
          <ul className="recap" id="recap">
            {g
              ? [t('c_r1', { dn: gg.dn }), t('c_r2', { sq: gg.sq }), t('c_r3'), t('c_r4')].map((x, i) => (
                  <li key={i}>
                    <b>{OK_MARK}</b>
                    {x}
                  </li>
                ))
              : null}
          </ul>
          <p className="tag">{t('c_tag')}</p>
          <button className="btn primary" id="bCelebFinish" type="button" ref={celebBtnRef} onClick={() => finish()}>{t('finish')}</button>
        </div>
      </div>
    </div>
  );
}

export default Tool;
