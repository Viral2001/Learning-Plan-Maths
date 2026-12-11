import React, { useState, useEffect, useRef } from 'react';
import { motion } from 'framer-motion';
// Only react / framer-motion / lucide-react may be imported. NO React.useLayoutEffect(not in the live CV compiler).
// Hand-built port of ops/share/square_combiner_construction_v1.html — SAME markup (class names, ids), SAME CSS (converted), SAME logic.
// Baudhayana's construction ONLY: two squares -> their side lengths placed at a right angle -> right triangle -> hypotenuse -> square on
// the hypotenuse. Two challenges (a=3,b=4 and a=5,b=12). No reasoning, no areas, no formula: those belong to the separate "How It Works" tool.

const TOOL_ID = 'M3.S5.T5.C17.2D1';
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
  --primary:#4A4DC9; --primary-ink:#3A3DB0; --primary-soft:rgba(74,77,201,.10);
  --accent:#FF7212; --g1:#533086; --g2:#FC9145;
  --ink:#1E2040; --muted:#666985; --line:#E1E3F1; --bg:#F4F5FB; --surface:#FFFFFF;
  --good:#1E9E62; --good-soft:rgba(30,158,98,.10);}
:where(.tp) [hidden]{display:none!important}
:where(.tp),:where(.tp) *{box-sizing:border-box}
:where(.tp),:where(.tp){height:100%;margin:0;overflow:hidden}
:where(.tp){font-family:"Segoe UI",system-ui,-apple-system,Roboto,"Noto Sans","Helvetica Neue",Arial,sans-serif;color:var(--ink);background:var(--bg);-webkit-font-smoothing:antialiased}
:where(.tp) button{font-family:inherit}
:where(.tp) .app{height:100%;display:grid;grid-template-rows:auto minmax(0,1fr) auto;grid-template-columns:minmax(0,1fr)}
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
:where(.tp) .ibtn svg{width:19px;height:19px;display:block}
:where(.tp) main{display:grid;grid-template-columns:minmax(0,1fr) minmax(260px,32%);min-height:0}
:where(.tp) .stage{position:relative;min-height:0;min-width:0;background:var(--bg)}
:where(.tp) #board{position:absolute;inset:0;width:100%;height:100%;display:block;touch-action:none;user-select:none;-webkit-user-select:none}
:where(.tp) #board *{vector-effect:non-scaling-stroke}
:where(.tp) #board .lbl{font-weight:700;paint-order:stroke;stroke:#F4F5FB;stroke-width:4px;stroke-linejoin:round;pointer-events:none}
:where(.tp) #board.act{cursor:crosshair}
:where(.tp) .panel{padding:14px 16px;display:flex;flex-direction:column;gap:9px;overflow-x:hidden;overflow-y:auto;border-left:1px solid var(--line);background:var(--surface)}
:where(.tp) .kick{font-size:12px;color:var(--muted);font-weight:600;letter-spacing:.02em}
:where(.tp) .panel h2{margin:0;font-size:clamp(16px,calc(1.6*var(--vw)),21px);line-height:1.3;font-weight:700}
:where(.tp) .prompt{margin:0;font-size:14px;line-height:1.45}
:where(.tp) .fb{padding:9px 12px;border-radius:10px;border-left:4px solid var(--primary);font-size:13.5px;line-height:1.45;background:rgba(74,77,201,.08)}
:where(.tp) .fb.good{background:var(--good-soft);border-color:var(--good)}
:where(.tp) .fb.warn{background:rgba(214,58,58,.09);border-color:#D63A3A}
:where(.tp) .hint{padding:9px 12px;border-radius:10px;border-left:4px solid var(--accent);font-size:13.5px;line-height:1.45;background:rgba(255,114,18,.10)}
:where(.tp) .cards{display:grid;grid-template-columns:1fr 1fr;gap:8px}
:where(.tp) .card{display:flex;align-items:center;gap:8px;padding:8px 10px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font:inherit;font-size:14px;font-weight:700;color:var(--ink);cursor:pointer;text-align:left;touch-action:manipulation}
:where(.tp) .card i{flex:none;width:22px;height:22px;border-radius:4px;border:2px solid}
:where(.tp) .card.a i{background:#CFD0F6;border-color:#6E71D8}
:where(.tp) .card.b i{background:#FFD6B8;border-color:#F08A45}
:where(.tp) .card small{display:block;font-size:12px;font-weight:500;color:var(--muted)}
:where(.tp) .card.on small{color:var(--good);font-weight:600}
:where(.tp) .card.sel{border-color:var(--primary);background:var(--primary-soft)}
@keyframes cp{0%{box-shadow:0 0 0 0 rgba(255,114,18,.7)}100%{box-shadow:0 0 0 6px rgba(255,114,18,0)}}
:where(.tp) .card.pulse{animation:cp .7s ease-out 4}
:where(.tp) .stepper{display:flex;align-items:center;gap:8px;font-size:15px;font-weight:600}
:where(.tp) .stepper span{flex:1}
:where(.tp) .stepper button{width:40px;height:40px;border-radius:12px;border:2px solid var(--line);background:var(--bg);font:inherit;font-size:20px;font-weight:700;color:var(--ink);cursor:pointer}
:where(.tp) .stepper b{min-width:28px;text-align:center;font-variant-numeric:tabular-nums;font-size:20px}
:where(.tp) .res{padding:10px 12px;border-radius:12px;background:var(--good-soft);border:2px solid var(--good);font-size:15px;font-weight:700;color:var(--good)}
:where(.tp) .link{font:inherit;font-size:14px;font-weight:700;color:var(--primary-ink);background:var(--primary-soft);border:2px solid var(--primary);border-radius:12px;padding:9px 12px;cursor:pointer;text-align:left}
:where(.tp) footer{display:flex;justify-content:center;flex-wrap:wrap;gap:6px;padding:8px 12px;background:var(--surface);border-top:1px solid var(--line)}
:where(.tp) .btn{font:inherit;font-size:14px;font-weight:600;padding:8px 13px;border-radius:12px;border:2px solid var(--line);background:var(--surface);color:var(--ink);cursor:pointer;display:inline-flex;align-items:center;gap:6px;white-space:nowrap;touch-action:manipulation}
:where(.tp) .btn:hover{border-color:var(--primary)}
:where(.tp) .btn[aria-pressed="true"]{border-color:var(--primary);background:var(--primary-soft);color:var(--primary-ink)}
:where(.tp) .btn.ready{background:var(--accent);border-color:var(--accent);color:#fff}
:where(.tp) .btn.primary{background:var(--primary);border-color:var(--primary);color:#fff}
:where(.tp) .btn[aria-disabled="true"]{opacity:.4;cursor:default}
:where(.tp) .btn:focus-visible,:where(.tp) .ibtn:focus-visible,:where(.tp) .link:focus-visible,:where(.tp) .stepper button:focus-visible,:where(.tp) .card:focus-visible{outline:3px solid var(--accent);outline-offset:2px}
@keyframes nb{0%,100%{transform:scale(1);outline:3px solid rgba(74,77,201,0)}50%{transform:scale(1.09);outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .btn.nudge{animation:nb 1s ease-in-out infinite}
@keyframes ring{0%{opacity:1}100%{opacity:.15}}
:where(.tp) #hx .ring{animation:ring .7s ease-in-out 6 alternate}
:where(.tp.portrait) main{grid-template-columns:minmax(0,1fr);grid-template-rows:minmax(0,1fr) auto}
:where(.tp.portrait) .panel{border-left:0;border-top:1px solid var(--line);max-height:calc(40*var(--vh));padding:8px 14px;gap:6px}
:where(.tp.portrait) .steps li span{display:none}
:where(.tp.portrait) .steps li{padding:1px}
:where(.tp.portrait) .ttl{font-size:14px}
:where(.tp.portrait) .btn{padding:7px 9px;font-size:13px}
:where(.tp.short) header{padding:4px 12px}
:where(.tp.short) .steps li span{display:none}
:where(.tp.short) .steps li{padding:2px}
:where(.tp.short) .ibtn{width:30px;height:30px}
:where(.tp.short) .panel{padding:6px 12px;gap:5px}
:where(.tp.short) .panel h2{font-size:15px}
:where(.tp.short) .kick{display:none}
:where(.tp.short) .prompt{font-size:13px;line-height:1.35}
:where(.tp.short) .fb,:where(.tp.short) .hint{font-size:12.5px;padding:5px 10px}
:where(.tp.short) .stepper button{width:32px;height:32px}
:where(.tp.short) .card{padding:5px 8px;font-size:13px}
:where(.tp.short) .res{padding:6px 10px;font-size:14px}
:where(.tp.short) footer{padding:4px 8px;gap:4px;flex-wrap:nowrap}
:where(.tp.short) .btn{padding:5px 8px;font-size:13px}
:where(.tp.short) .btn svg{display:none}
@media (prefers-reduced-motion:reduce){:where(.tp) .btn.nudge,:where(.tp) #hx .ring,:where(.tp) .card.pulse{animation:none}
:where(.tp) .btn.nudge{outline:3px solid rgba(74,77,201,.5)}}
:where(.tp) .app.pre .steps{display:none}
:where(.tp) .start{min-height:0;display:grid;padding:clamp(6px,calc(1.6*var(--vmin)),20px) clamp(10px,calc(2*var(--vw)),28px);
  background-color:var(--bg);background-image:radial-gradient(circle,#CDD0E6 1.6px,transparent 1.8px);background-size:54px 54px}
:where(.tp) .scard{min-height:0;display:flex;flex-direction:column;align-items:center;gap:clamp(4px,calc(1.2*var(--vmin)),14px);
  padding:clamp(8px,calc(2*var(--vmin)),26px) clamp(14px,calc(3*var(--vw)),40px);background:var(--surface);border:2px solid var(--line);border-radius:clamp(14px,calc(2.4*var(--vmin)),28px);
  box-shadow:0 8px 24px rgba(30,32,64,.08);overflow-x:hidden;overflow-y:auto}
:where(.tp) .s-art{flex:1 1 auto;min-height:64px;width:100%;display:flex;align-items:center;justify-content:center}
:where(.tp) .s-art svg{height:100%;width:auto;max-width:100%;max-height:clamp(120px,calc(50*var(--vmin)),560px)}
:where(.tp) .s-btn{flex:0 0 auto;min-width:200px;font-size:clamp(17px,calc(2.6*var(--vmin)),28px);font-weight:700;color:#fff;cursor:pointer;padding:.42em 2.2em;border:0;border-bottom:4px solid #2b2e8a;border-radius:16px;background:var(--primary);touch-action:manipulation}
:where(.tp) .s-btn:active{transform:translateY(2px);border-bottom-width:2px}
:where(.tp) .s-btn:focus-visible{outline:3px solid var(--accent);outline-offset:3px}
:where(.tp.short) .scard{gap:4px;padding:8px 18px 10px}
:where(.tp.short) .s-btn{font-size:16px}
:where(.tp.portrait) .scard{padding:14px}
:where(.tp) .celeb{position:fixed;inset:0;z-index:20;display:grid;place-items:center;padding:14px;background:rgba(30,32,64,.45)}
:where(.tp) .ccard{overflow-x:hidden;overflow-y:auto;width:min(100%,420px);max-height:calc(96*var(--vh));background:var(--surface);border-radius:20px;text-align:center;padding:0 22px 18px;box-shadow:0 18px 50px rgba(30,32,64,.35)}
:where(.tp) .ccard .band{margin:0 -22px;padding:18px 16px 14px;background:linear-gradient(135deg,var(--g1),var(--g2));color:#fff}
:where(.tp) .ccard h2{margin:0;font-size:24px;line-height:1.2}
:where(.tp) .ccard .msg{margin:14px 0 12px;font-size:15px;line-height:1.45;font-weight:600}
:where(.tp) .ccard .acts{display:grid;gap:8px}
:where(.tp) .ccard .btn{justify-content:center;font-size:15px;padding:10px 20px}
:where(.tp.short) .ccard .band{padding:8px 12px}
:where(.tp.short) .ccard h2{font-size:19px}
:where(.tp.short) .ccard .msg{margin:8px 0}
:where(.tp.short) .ccard .btn{padding:6px 14px}
:where(.tp){--u:calc(min(calc(100*var(--vw)),calc(175*var(--vh)))/100)}
:where(.tp) .s-btn{min-width:calc(20*var(--u));font-size:max(18px,calc(2.6*var(--u)));border-bottom-width:max(4px,calc(.45*var(--u)));border-radius:calc(1.8*var(--u))}
:where(.tp) .s-title{margin:0;max-width:100%;font-size:max(28px,calc(5.4*var(--u)));line-height:1.1;font-weight:800;color:var(--primary-ink,#3A3DB0);text-align:center;text-wrap:balance}
:where(.tp) .s-tag{margin:0;font-size:max(18px,calc(3.2*var(--u)));line-height:1.2;font-weight:600;color:var(--ink);text-align:center}
:where(.tp.portrait) .s-title{font-size:26px}
:where(.tp.portrait) .s-tag{font-size:19px}
:where(.tp.portrait) .s-art svg{max-height:340px}
:where(.tp.short) .s-title{font-size:26px}
:where(.tp.short) .s-tag{font-size:17px}
:where(.tp) .app.pre .ttl{visibility:hidden}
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

// the browser's own bold on headings and <b> (the standalone page has it; the harness's Tailwind preflight resets it to inherit) — zero specificity, and
// placed BEFORE the converted CSS in <style>, so every rule the HTML itself writes still wins
const UA = `:where(.tp) h1,:where(.tp) h2,:where(.tp) b{font-weight:bold}`;

// ---- the frame: everything the HTML read from the WINDOW is read from the measured BOX instead ----
const PANEL_FILL = 0.8;
function frameOf(W: number, H: number) {
  const u = Math.min(W, 1.75 * H) / 100;                        // the HTML's --u
  const roomy = W >= 701 && H >= 431;                           // @media (min-width:701px) and (min-height:431px)
  const pf = clamp(1.35 * u, 14, 24);                           // the HTML's --pf (right-panel text size, roomy only)
  return {
    short: H <= 430, portrait: W <= 700 && H > W, roomy, mid: W <= 1000 && H >= 431, land: W >= H,
    u, pf, g: roomy ? clamp(pf / 11, 1, 1.8) : 1,               // g = left-side gain (unused by this tool)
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

// ---- the right panel auto-fit (the HTML's fitPanel). Usage:
//   const panelRef = useFitPanel(sig, F.roomy, '');   // sig = string that changes whenever the panel CONTENT changes
//   <div className="panel" ref={panelRef}><div className="pin">…all panel content…</div></div>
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
    const wc = (window as any).CSS; // NB: the module const `CSS` (the stylesheet string) shadows window.CSS, so name it through window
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

// ---------- sound (Web Audio, no files) — the HTML's synth, cue for cue ----------
const Snd = (() => {
  let ctx: any = null;
  let on = true;
  const tone = (f: number, t: number, d: number, type?: string, v?: number, f2?: number) => {
    if (!on) return;
    try {
      if (!ctx) {
        const AC = (window as any).AudioContext || (window as any).webkitAudioContext;
        ctx = new AC();
      }
      if (ctx.state === 'suspended') ctx.resume();
      const o = ctx.createOscillator();
      const g = ctx.createGain();
      const t0 = ctx.currentTime + t;
      o.type = type || 'sine';
      o.frequency.setValueAtTime(f, t0);
      if (f2) o.frequency.exponentialRampToValueAtTime(f2, t0 + d);
      g.gain.setValueAtTime(0.0001, t0);
      g.gain.exponentialRampToValueAtTime(v || 0.14, t0 + 0.012);
      g.gain.exponentialRampToValueAtTime(0.0001, t0 + d);
      o.connect(g);
      g.connect(ctx.destination);
      o.start(t0);
      o.stop(t0 + d + 0.03);
    } catch (e) {}
  };
  const cue: Record<string, () => void> = {
    tap: () => tone(660, 0, 0.07),
    place: () => { tone(210, 0, 0.11, 'sine', 0.2, 120); tone(520, 0, 0.04, 'triangle', 0.06); },
    draw: () => tone(360, 0, 0.16, 'sine', 0.12, 820),
    good: () => { tone(523, 0, 0.12); tone(784, 0.09, 0.2); },
    bad: () => { tone(190, 0, 0.13, 'sawtooth', 0.06); tone(150, 0.11, 0.17, 'sawtooth', 0.06); },
    hint: () => tone(1047, 0, 0.3, 'sine', 0.08),
    win: () => [523, 659, 784, 1047, 1319].forEach((f, i) => tone(f, i * 0.09, 0.3)),
    start: () => [1, 2, 3].forEach((i) => tone(392 * Math.pow(1.26, i), i * 0.07, 0.16)),
  };
  return {
    cue: (n: string) => { try { if (cue[n]) cue[n](); } catch (e) {} },
    set: (v: boolean) => { on = !!v; },
  };
})();
const SND = {
  tap: () => Snd.cue('tap'), place: () => Snd.cue('place'), draw: () => Snd.cue('draw'), good: () => Snd.cue('good'),
  bad: () => Snd.cue('bad'), hint: () => Snd.cue('hint'), win: () => Snd.cue('win'), start: () => Snd.cue('start'),
};

// ---------- content ----------
const CH = [{ a: 3, b: 4 }, { a: 5, b: 12 }];
const FINISH_MS = 5000;   // `finished` is sent this long after the final result card appears
const STAGE_KEYS = ['squares', 'place', 'tri', 'hyp', 'sq', 'ans'];
const STAGE_I: Record<string, number> = { squares: 0, place: 1, tri: 2, hyp: 3, sq: 4, fig: 4, ans: 5, done: 6 };
const COL: Record<string, string[]> = { a: ['#CFD0F6', '#6E71D8'], b: ['#FFD6B8', '#F08A45'], c: ['#C9EBDC', '#1E9E62'] };

const TX: Record<string, { en: string; hi: string; gu: string }> = {
  title: { en: 'Square Combiner: Construction', hi: 'वर्ग संयोजक: रचना', gu: 'ચોરસ સંયોજક: રચના' },
  startTag: { en: 'Join. Build. Discover.', hi: 'जोड़ो। बनाओ। खोजो।', gu: 'જોડો. બનાવો. શોધો.' },
  start: { en: 'Start', hi: 'शुरू करो', gu: 'શરૂ કરો' },
  artAria: { en: 'Two squares of different sizes, with side lengths a = 3 and b = 4', hi: 'अलग-अलग माप के दो वर्ग, जिनकी भुजाएँ a = 3 और b = 4 हैं', gu: 'જુદા જુદા માપના બે ચોરસ, જેમની બાજુઓ a = 3 અને b = 4 છે' },
  boardAria: { en: 'Construction board: two squares, a grid, a right triangle and the square on its hypotenuse', hi: 'रचना बोर्ड: दो वर्ग, एक ग्रिड, एक समकोण त्रिभुज और उसके कर्ण पर बना वर्ग', gu: 'રચના બોર્ડ: બે ચોરસ, એક ગ્રિડ, એક કાટકોણ ત્રિકોણ અને તેના કર્ણ પરનો ચોરસ' },
  soundOn: { en: 'Sound on', hi: 'आवाज़ चालू', gu: 'અવાજ ચાલુ' },
  soundOff: { en: 'Sound off', hi: 'आवाज़ बंद', gu: 'અવાજ બંધ' },
  smaller: { en: 'Smaller', hi: 'छोटा करो', gu: 'નાનું કરો' },
  bigger: { en: 'Bigger', hi: 'बड़ा करो', gu: 'મોટું કરો' },
  st_squares: { en: 'Squares', hi: 'वर्ग', gu: 'ચોરસ' },
  st_place: { en: 'Place', hi: 'रखो', gu: 'મૂકો' },
  st_tri: { en: 'Triangle', hi: 'त्रिभुज', gu: 'ત્રિકોણ' },
  st_hyp: { en: 'Hypotenuse', hi: 'कर्ण', gu: 'કર્ણ' },
  st_sq: { en: 'Square on c', hi: 'c पर वर्ग', gu: 'c પર ચોરસ' },
  st_ans: { en: 'Answer', hi: 'उत्तर', gu: 'જવાબ' },
  b_select: { en: 'Select Side', hi: 'भुजा चुनो', gu: 'બાજુ પસંદ કરો' },
  b_place: { en: 'Place', hi: 'रखो', gu: 'મૂકો' },
  b_construct: { en: 'Construct', hi: 'बनाओ', gu: 'રચો' },
  b_check: { en: 'Check', hi: 'जाँचो', gu: 'તપાસો' },
  b_hint: { en: 'Hint', hi: 'संकेत', gu: 'સંકેત' },
  b_undo: { en: 'Undo', hi: 'पूर्ववत', gu: 'પૂર્વવત્' },
  b_reset: { en: 'Reset', hi: 'फिर से', gu: 'ફરીથી' },
  b_next: { en: 'Next', hi: 'आगे', gu: 'આગળ' },
  kick: { en: 'Challenge {n} of {m} · a = {a}, b = {b}', hi: 'चुनौती {n} / {m} · a = {a}, b = {b}', gu: 'પડકાર {n} / {m} · a = {a}, b = {b}' },
  hintLbl: { en: 'Hint:', hi: 'संकेत:', gu: 'સંકેત:' },
  t_squares: { en: 'How can you construct one square using these two different square side lengths?', hi: 'इन दो अलग-अलग वर्गों की भुजाओं की लंबाइयों से तुम एक वर्ग कैसे बना सकते हो?', gu: 'આ બે જુદા જુદા ચોરસોની બાજુઓની લંબાઈનો ઉપયોગ કરીને તમે એક ચોરસ કેવી રીતે બનાવી શકો?' },
  p_squares: { en: 'The first square has side a = {a} and the second has side b = {b}. Tap one side of each square to choose its length.', hi: 'पहले वर्ग की भुजा a = {a} है और दूसरे की b = {b}। हर वर्ग की एक भुजा पर टैप करके उसकी लंबाई चुनो।', gu: 'પહેલા ચોરસની બાજુ a = {a} છે અને બીજાની b = {b}. દરેક ચોરસની એક બાજુ પર ટૅપ કરીને તેની લંબાઈ પસંદ કરો.' },
  t_place: { en: 'Place the two side lengths so they meet at a right angle.', hi: 'दोनों भुजाओं की लंबाइयों को ऐसे रखो कि वे समकोण पर मिलें।', gu: 'બંને બાજુઓની લંબાઈ એવી રીતે મૂકો કે તે કાટખૂણે મળે.' },
  p_place: { en: 'Choose a side, then press a grid point and drag to place it. Place both, then press Check.', hi: 'एक भुजा चुनो, फिर ग्रिड के किसी बिंदु को दबाकर खींचो और उसे रखो। दोनों रखो, फिर जाँचो दबाओ।', gu: 'એક બાજુ પસંદ કરો, પછી ગ્રિડના કોઈ બિંદુ પર દબાવીને ખેંચો અને તેને મૂકો. બંને મૂકો, પછી તપાસો દબાવો.' },
  cardFirst: { en: 'first square', hi: 'पहला वर्ग', gu: 'પહેલો ચોરસ' },
  cardSecond: { en: 'second square', hi: 'दूसरा वर्ग', gu: 'બીજો ચોરસ' },
  cardPlaced: { en: 'placed', hi: 'रखा गया', gu: 'મૂકેલ' },
  t_tri: { en: 'Complete the right triangle.', hi: 'समकोण त्रिभुज पूरा करो।', gu: 'કાટકોણ ત્રિકોણ પૂરો કરો.' },
  p_tri: { en: 'Draw the third side by joining the two free endpoints.', hi: 'दोनों खुले अंतिम बिंदुओं को जोड़कर तीसरी भुजा खींचो।', gu: 'બંને ખુલ્લા અંત્યબિંદુઓને જોડીને ત્રીજી બાજુ દોરો.' },
  t_hyp: { en: 'Which side will be used to construct the new square?', hi: 'नया वर्ग बनाने के लिए किस भुजा का उपयोग होगा?', gu: 'નવો ચોરસ બનાવવા માટે કઈ બાજુનો ઉપયોગ થશે?' },
  p_hyp: { en: 'Tap one of the three sides.', hi: 'तीनों भुजाओं में से एक पर टैप करो।', gu: 'ત્રણ બાજુઓમાંથી એક પર ટૅપ કરો.' },
  t_fig: { en: 'You have constructed the square on the hypotenuse.', hi: 'तुमने कर्ण पर वर्ग बना लिया है।', gu: 'તમે કર્ણ પર ચોરસ બનાવી લીધો છે.' },
  p_fig: { en: 'The figure shows the square on a, the square on b, the right triangle and the square on c.', hi: 'आकृति में a पर वर्ग, b पर वर्ग, समकोण त्रिभुज और c पर वर्ग दिखाए गए हैं।', gu: 'આકૃતિમાં a પરનો ચોરસ, b પરનો ચોરસ, કાટકોણ ત્રિકોણ અને c પરનો ચોરસ દેખાય છે.' },
  t_ans: { en: 'What is the side of the new square?', hi: 'नए वर्ग की भुजा कितनी है?', gu: 'નવા ચોરસની બાજુ કેટલી છે?' },
  p_ans: { en: 'Count the unit marks along the hypotenuse, set c, then press Check.', hi: 'कर्ण पर इकाई के निशान गिनो, c तय करो, फिर जाँचो दबाओ।', gu: 'કર્ણ પરના એકમના નિશાન ગણો, c નક્કી કરો, પછી તપાસો દબાવો.' },
  resTx: { en: 'New square: side = {n} units', hi: 'नया वर्ग: भुजा = {n} इकाई', gu: 'નવો ચોરસ: બાજુ = {n} એકમ' },
  t_done: { en: 'Construction complete!', hi: 'रचना पूरी हुई!', gu: 'રચના પૂર્ણ!' },
  p_done: { en: 'You have constructed a square using the two given side lengths.', hi: 'तुमने दी गई दोनों भुजाओं की लंबाइयों से एक वर्ग बनाया है।', gu: 'તમે આપેલી બંને બાજુઓની લંબાઈથી એક ચોરસ બનાવ્યો છે.' },
  howLink: { en: 'Next: How does Baudhāyana’s construction work?', hi: 'आगे: बौधायन की रचना कैसे काम करती है?', gu: 'આગળ: બૌધાયનની રચના કેવી રીતે કામ કરે છે?' },
  sb_selc_t: { en: 'Select the hypotenuse to start the new square.', hi: 'नया वर्ग शुरू करने के लिए कर्ण चुनो।', gu: 'નવો ચોરસ શરૂ કરવા માટે કર્ણ પસંદ કરો.' },
  sb_selc_p: { en: 'Tap the hypotenuse.', hi: 'कर्ण पर टैप करो।', gu: 'કર્ણ પર ટૅપ કરો.' },
  sb_perp1_t: { en: 'Construct a perpendicular at one endpoint of the hypotenuse.', hi: 'कर्ण के एक अंतिम बिंदु पर लंब बनाओ।', gu: 'કર્ણના એક અંત્યબિંદુ પર લંબ રચો.' },
  sb_perp1_p: { en: 'Press an endpoint and drag away from the right angle, at a right angle to the hypotenuse.', hi: 'किसी अंतिम बिंदु को दबाओ और समकोण से दूर, कर्ण के लंबवत खींचो।', gu: 'કોઈ અંત્યબિંદુ પર દબાવો અને કાટખૂણાથી દૂર, કર્ણને લંબ દિશામાં ખેંચો.' },
  sb_mark1_t: { en: 'Mark the same length as the hypotenuse.', hi: 'कर्ण के बराबर लंबाई अंकित करो।', gu: 'કર્ણ જેટલી જ લંબાઈ અંકિત કરો.' },
  sb_mark1_p: { en: 'Press the endpoint you drew from and drag to the other end of the hypotenuse to copy its length.', hi: 'जिस अंतिम बिंदु से खींचा था उसे दबाओ और कर्ण के दूसरे सिरे तक खींचो, ताकि उसकी लंबाई उतारी जा सके।', gu: 'જે અંત્યબિંદુથી દોર્યું હતું તેના પર દબાવો અને કર્ણના બીજા છેડા સુધી ખેંચો, જેથી તેની લંબાઈ ઉતારી શકાય.' },
  sb_perp2_t: { en: 'Construct the corresponding perpendicular at the other endpoint.', hi: 'दूसरे अंतिम बिंदु पर वैसा ही लंब बनाओ।', gu: 'બીજા અંત્યબિંદુ પર એવો જ લંબ રચો.' },
  sb_perp2_p: { en: 'Press the other endpoint and drag the same way.', hi: 'दूसरे अंतिम बिंदु को दबाओ और उसी तरफ़ खींचो।', gu: 'બીજા અંત્યબિંદુ પર દબાવો અને એ જ તરફ ખેંચો.' },
  sb_mark2_p: { en: 'Press this endpoint and drag to the other end of the hypotenuse.', hi: 'इस अंतिम बिंदु को दबाओ और कर्ण के दूसरे सिरे तक खींचो।', gu: 'આ અંત્યબિંદુ પર દબાવો અને કર્ણના બીજા છેડા સુધી ખેંચો.' },
  sb_join_t: { en: 'Connect the remaining points to complete the square.', hi: 'वर्ग पूरा करने के लिए बचे हुए बिंदुओं को जोड़ो।', gu: 'ચોરસ પૂરો કરવા માટે બાકીના બિંદુઓને જોડો.' },
  sb_join_p: { en: 'Join the two marked points.', hi: 'अंकित किए हुए दोनों बिंदुओं को जोड़ो।', gu: 'અંકિત કરેલા બંને બિંદુઓને જોડો.' },
  sb_check_t: { en: 'Check the square.', hi: 'वर्ग की जाँच करो।', gu: 'ચોરસ તપાસો.' },
  sb_check_p: { en: 'Press Check to confirm the square.', hi: 'वर्ग पक्का करने के लिए जाँचो दबाओ।', gu: 'ચોરસ પાકો કરવા માટે તપાસો દબાવો.' },
  fb_place: { en: 'Use the two given side lengths as perpendicular sides.', hi: 'दी गई दोनों लंबाइयों को लंबवत भुजाओं के रूप में लो।', gu: 'આપેલી બંને લંબાઈને લંબ બાજુઓ તરીકે લો.' },
  fb_angle: { en: 'The two sides must meet at a right angle.', hi: 'दोनों भुजाओं को समकोण पर मिलना चाहिए।', gu: 'બંને બાજુઓ કાટખૂણે મળવી જોઈએ.' },
  fb_tri: { en: 'Connect the two free endpoints to complete the right triangle.', hi: 'समकोण त्रिभुज पूरा करने के लिए दोनों खुले अंतिम बिंदुओं को जोड़ो।', gu: 'કાટકોણ ત્રિકોણ પૂરો કરવા માટે બંને ખુલ્લા અંત્યબિંદુઓને જોડો.' },
  fb_hyp: { en: 'The hypotenuse is opposite the right angle.', hi: 'कर्ण समकोण के सामने होता है।', gu: 'કર્ણ કાટખૂણાની સામે હોય છે.' },
  fb_sq: { en: 'Use the hypotenuse as one side and construct equal perpendicular sides.', hi: 'कर्ण को एक भुजा लो और बराबर लंबवत भुजाएँ बनाओ।', gu: 'કર્ણને એક બાજુ લો અને સરખી લંબ બાજુઓ રચો.' },
  fb_win: { en: 'Well done! You have constructed the square on the hypotenuse.', hi: 'शाबाश! तुमने कर्ण पर वर्ग बना लिया है।', gu: 'શાબાશ! તમે કર્ણ પર ચોરસ બનાવી લીધો છે.' },
  h1: { en: 'Use the side lengths of the two squares as the two perpendicular sides.', hi: 'दोनों वर्गों की भुजाओं की लंबाइयों को दो लंबवत भुजाओं के रूप में लो।', gu: 'બંને ચોરસોની બાજુઓની લંબાઈને બે લંબ બાજુઓ તરીકે લો.' },
  h3: { en: 'Connect the free endpoints to complete the right triangle.', hi: 'समकोण त्रिभुज पूरा करने के लिए खुले अंतिम बिंदुओं को जोड़ो।', gu: 'કાટકોણ ત્રિકોણ પૂરો કરવા માટે ખુલ્લા અંત્યબિંદુઓને જોડો.' },
  h4: { en: 'The side opposite the right angle is the hypotenuse.', hi: 'समकोण के सामने वाली भुजा कर्ण होती है।', gu: 'કાટખૂણાની સામેની બાજુ કર્ણ છે.' },
  h5: { en: 'Use the hypotenuse as one side of the new square.', hi: 'कर्ण को नए वर्ग की एक भुजा के रूप में लो।', gu: 'કર્ણને નવા ચોરસની એક બાજુ તરીકે લો.' },
  h6: { en: 'Construct equal perpendicular sides at the endpoints of the hypotenuse.', hi: 'कर्ण के अंतिम बिंदुओं पर बराबर लंबवत भुजाएँ बनाओ।', gu: 'કર્ણના અંત્યબિંદુઓ પર સરખી લંબ બાજુઓ રચો.' },
  h_count: { en: 'Count the unit marks along the hypotenuse.', hi: 'कर्ण पर इकाई के निशान गिनो।', gu: 'કર્ણ પરના એકમના નિશાન ગણો.' },
  m_both: { en: 'Both side lengths chosen: a = {a} and b = {b}. Press Next.', hi: 'दोनों भुजाओं की लंबाइयाँ चुन ली गईं: a = {a} और b = {b}। आगे दबाओ।', gu: 'બંને બાજુઓની લંબાઈ પસંદ થઈ: a = {a} અને b = {b}. આગળ દબાવો.' },
  m_first: { en: 'First square: side a = {n} units.', hi: 'पहला वर्ग: भुजा a = {n} इकाई।', gu: 'પહેલો ચોરસ: બાજુ a = {n} એકમ.' },
  m_second: { en: 'Second square: side b = {n} units.', hi: 'दूसरा वर्ग: भुजा b = {n} इकाई।', gu: 'બીજો ચોરસ: બાજુ b = {n} એકમ.' },
  m_inGrid: { en: 'Place the side inside the grid.', hi: 'भुजा को ग्रिड के अंदर रखो।', gu: 'બાજુને ગ્રિડની અંદર મૂકો.' },
  m_perpOk: { en: 'Two perpendicular sides: a and b.', hi: 'दो लंबवत भुजाएँ: a और b।', gu: 'બે લંબ બાજુઓ: a અને b.' },
  m_triOk: { en: 'Right triangle constructed.', hi: 'समकोण त्रिभुज बन गया।', gu: 'કાટકોણ ત્રિકોણ બની ગયો.' },
  m_hypOk: { en: 'Correct. This is the hypotenuse.', hi: 'सही। यह कर्ण है।', gu: 'સાચું. આ કર્ણ છે.' },
  m_hypSel: { en: 'Hypotenuse selected.', hi: 'कर्ण चुना गया।', gu: 'કર્ણ પસંદ થયો.' },
  m_already: { en: 'That endpoint already has its perpendicular. Use the other endpoint.', hi: 'इस अंतिम बिंदु पर लंब पहले से बना है। दूसरा अंतिम बिंदु लो।', gu: 'આ અંત્યબિંદુ પર લંબ પહેલેથી છે. બીજું અંત્યબિંદુ લો.' },
  m_outside: { en: 'Build the new square on the outside, away from the right angle.', hi: 'नया वर्ग बाहर की ओर, समकोण से दूर बनाओ।', gu: 'નવો ચોરસ બહારની તરફ, કાટખૂણાથી દૂર બનાવો.' },
  m_perpDone: { en: 'Perpendicular constructed.', hi: 'लंब बन गया।', gu: 'લંબ રચાઈ ગયો.' },
  m_startFrom: { en: 'Start from the endpoint where you drew the perpendicular.', hi: 'जिस अंतिम बिंदु पर लंब खींचा था वहीं से शुरू करो।', gu: 'જે અંત્યબિંદુ પર લંબ દોર્યો હતો ત્યાંથી શરૂ કરો.' },
  m_marked: { en: 'Length marked.', hi: 'लंबाई अंकित हुई।', gu: 'લંબાઈ અંકિત થઈ.' },
  m_allDrawn: { en: 'All four sides are drawn. Press Check.', hi: 'चारों भुजाएँ खींच दी गई हैं। जाँचो दबाओ।', gu: 'ચારેય બાજુઓ દોરાઈ ગઈ છે. તપાસો દબાવો.' },
  m_ansOk: { en: 'Correct. The side of the new square is {n} units.', hi: 'सही। नए वर्ग की भुजा {n} इकाई है।', gu: 'સાચું. નવા ચોરસની બાજુ {n} એકમ છે.' },
  m_howOpen: { en: 'Open the "How It Works" tool next to find out how Baudhāyana’s construction works.', hi: 'बौधायन की रचना कैसे काम करती है, यह जानने के लिए आगे "यह कैसे काम करता है" टूल खोलो।', gu: 'બૌધાયનની રચના કેવી રીતે કામ કરે છે તે જાણવા માટે આગળ "તે કેવી રીતે કામ કરે છે" ટૂલ ખોલો.' },
  pend_place: { en: 'Now tap the direction to place the side.', hi: 'अब भुजा रखने की दिशा पर टैप करो।', gu: 'હવે બાજુ મૂકવાની દિશા પર ટૅપ કરો.' },
  pend_tri: { en: 'Now tap the other free endpoint.', hi: 'अब दूसरे खुले अंतिम बिंदु पर टैप करो।', gu: 'હવે બીજા ખુલ્લા અંત્યબિંદુ પર ટૅપ કરો.' },
  pend_perp: { en: 'Now tap in the direction of the perpendicular.', hi: 'अब लंब की दिशा में टैप करो।', gu: 'હવે લંબની દિશામાં ટૅપ કરો.' },
  pend_mark: { en: 'Now tap the other end of the hypotenuse.', hi: 'अब कर्ण के दूसरे सिरे पर टैप करो।', gu: 'હવે કર્ણના બીજા છેડા પર ટૅપ કરો.' },
  pend_join: { en: 'Now tap the other marked point.', hi: 'अब दूसरे अंकित बिंदु पर टैप करो।', gu: 'હવે બીજા અંકિત બિંદુ પર ટૅપ કરો.' },
  c_next: { en: 'Next challenge', hi: 'अगली चुनौती', gu: 'આગલો પડકાર' },
  c_close: { en: 'Look at my construction', hi: 'मेरी रचना देखो', gu: 'મારી રચના જુઓ' },
};
TX.sb_mark2_t = TX.sb_mark1_t;

// ---------- geometry (world: 1 unit = 1 grid step, x right, y DOWN) ----------
const sub = (p: any, q: any) => ({ x: p.x - q.x, y: p.y - q.y });
const add = (p: any, v: any, k?: number) => { k = k == null ? 1 : k; return { x: p.x + v.x * k, y: p.y + v.y * k }; };
const dot = (p: any, q: any) => p.x * q.x + p.y * q.y;
const cross = (p: any, q: any) => p.x * q.y - p.y * q.x;
const len = (v: any) => Math.hypot(v.x, v.y);
const unit = (v: any) => { const l = len(v) || 1; return { x: v.x / l, y: v.y / l }; };
const same = (p: any, q: any) => len(sub(p, q)) < 1e-6;
function segDist(p: any, a: any, b: any) { const ab = sub(b, a); let t = dot(sub(p, a), ab) / dot(ab, ab); t = Math.max(0, Math.min(1, t)); return len(sub(p, add(a, ab, t))); }
const areaOf = (S: any) => Math.max(S.a, S.b) + 2;                         // half-size of the placing grid
function geoOf(S: any): any {
  const T = S && S.T; if (!T) return null;
  const a = S.a, b = S.b, c = Math.hypot(a, b), O = T.O, A = T.A, B = T.B, dA = T.dA, dB = T.dB;
  const off = { x: b * dA.x + a * dB.x, y: b * dA.y + a * dB.y };          // A -> E and B -> F: perpendicular to AB, length c, away from O
  return {
    O, A, B, dA, dB, c, n: { x: off.x / c, y: off.y / c }, E: add(A, off), F: add(B, off),
    sqA: [O, A, add(A, dB, -a), add(O, dB, -a)], sqB: [O, B, add(B, dA, -b), add(O, dA, -b)],
  };
}
const sqPos = (S: any, k: string) => (k === 'a' ? { x: 0, y: -S.a, n: S.a } : { x: S.a + 2, y: -S.b, n: S.b });
function sqSides(S: any, k: string) { const q = sqPos(S, k), x = q.x, y = q.y, n = q.n; return [[{ x, y }, { x: x + n, y }], [{ x: x + n, y }, { x: x + n, y: y + n }], [{ x, y: y + n }, { x: x + n, y: y + n }], [{ x, y }, { x, y: y + n }]]; }
function nextOf(S: any) {
  switch (S.stage) {
    case 'squares': return S.selSq.a != null && S.selSq.b != null;
    case 'place': return !!S.T;
    case 'tri': return S.triDone;
    case 'hyp': return S.hypSel;
    case 'sq': return false;
    case 'fig': return true;
    case 'ans': return S.ansOk;
    case 'done': return true;
  }
  return false;
}
// ---------- view (fits the current figure; tweens between stages) ----------
function fitBox(pts: any[], m: number, ms: number) {
  const xs = pts.map((p) => p.x), ys = pts.map((p) => p.y);
  let x0 = Math.min(...xs) - m, x1 = Math.max(...xs) + m, y0 = Math.min(...ys) - m, y1 = Math.max(...ys) + m;
  if (x1 - x0 < ms) { const c = (x0 + x1) / 2; x0 = c - ms / 2; x1 = c + ms / 2; }
  if (y1 - y0 < ms) { const c = (y0 + y1) / 2; y0 = c - ms / 2; y1 = c + ms / 2; }
  return { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
}
function targetViewOf(S: any) {
  const st = S.stage, a = S.a, b = S.b, g = geoOf(S);
  if (st === 'squares') return fitBox([{ x: 0, y: -Math.max(a, b) }, { x: a + 2 + b, y: 1.6 }], 1.2, 8);
  if (st === 'place') { const R = areaOf(S) + .3; return { x: -R, y: -R, w: 2 * R, h: 2 * R }; }
  if (st === 'tri' || st === 'hyp') return fitBox([g.O, g.A, g.B], 1.8, 7);
  if (st === 'sq') return fitBox([g.O, g.A, g.B, g.E, g.F], 1.5, 7);
  return fitBox([g.O, g.A, g.B, g.E, g.F].concat(g.sqA, g.sqB), 1.4, 7);
}
// ---------- LETTERS (every label in the figure) ----------
// bold, real rendered px = clamp(0.06 x S, FLOOR, 44), S = pixel side of the main figure in this view (the squares; from the triangle on, the hypotenuse = the side of the
// square built on it), FLOOR = max(20, 1.3 x --pf) on roomy screens, 18 on phones. Every label's BOX (not its centre) stands clear of the line it names by `gap`, and
// leaves the other rod's marks alone; legs and the hypotenuse are labelled on the OUTSIDE of the triangle (where the squares will be). One source for drawing AND for the view fit.
type Lab = { x: number; y: number; w: number; h: number; s: string; fill: string; halo?: string };
function labelsOf(S: any, sc: number, F: any): { L: number; items: Lab[] } {
  const items: Lab[] = [];
  const u = 1 / sc, st = S.stage, a = S.a, b = S.b, g = geoOf(S);
  const Sfig = (g && st !== 'squares' && st !== 'place' ? g.c : Math.max(a, b)) * sc;
  const L = clamp(0.06 * Sfig, F.roomy ? Math.max(20, 1.3 * F.pf) : 18, 44);
  const gap = Math.max(5, 0.2 * L);
  const late = st === 'fig' || st === 'ans' || st === 'done';
  const tw = (str: string) => L * Array.from(str).reduce((w, ch) => w + (ch === ' ' ? 0.3 : ch === '=' ? 0.62 : ch === '1' ? 0.45 : 0.6), 0);
  const box = (x: number, y: number, str: string, fill: string, halo?: string) => items.push({ x, y, w: tw(str) * u, h: 1.3 * L * u, s: str, fill, halo });
  // a label on the side `nn` of the point m of a line `half` px thick
  const put = (m: any, nn: any, str: string, half: number, fill: string, halo?: string) => {
    const off = (half + gap + Math.abs(nn.x) * tw(str) / 2 + Math.abs(nn.y) * 0.62 * L) * u;
    box(m.x + nn.x * off, m.y + nn.y * off, str, fill, halo);
  };
  if (st === 'squares') {
    ['a', 'b'].forEach((k) => { const q = sqPos(S, k); put({ x: q.x + q.n / 2, y: q.y + q.n }, { x: 0, y: 1 }, k + ' = ' + q.n, 5, '#1E2040'); });
  } else if (st === 'place') {
    ['a', 'b'].forEach((k) => {
      const rd = S.rods[k]; if (!rd) return;
      const n = k === 'a' ? a : b, str = k + ' = ' + n, m = { x: (rd.p.x + rd.q.x) / 2, y: (rd.p.y + rd.q.y) / 2 }, h = Math.abs(rd.q.x - rd.p.x) > Math.abs(rd.q.y - rd.p.y);
      put(m, h ? { x: 0, y: -1 } : { x: -1, y: 0 }, str, 5, '#1E2040');
      const it = items[items.length - 1], o = S.rods[k === 'a' ? 'b' : 'a'];
      if (o) { // slide along its own rod until its box leaves the other rod's marks (the two rods meet at a corner)
        const r0 = { x0: Math.min(o.p.x, o.q.x) - 8 * u, x1: Math.max(o.p.x, o.q.x) + 8 * u, y0: Math.min(o.p.y, o.q.y) - 8 * u, y1: Math.max(o.p.y, o.q.y) + 8 * u };
        const hit = (cx: number, cy: number) => !(cx + it.w / 2 < r0.x0 || cx - it.w / 2 > r0.x1 || cy + it.h / 2 < r0.y0 || cy - it.h / 2 > r0.y1);
        const c0 = { x: it.x, y: it.y };
        if (hit(c0.x, c0.y)) {
          for (let d = 1; d <= n * sc; d++) {
            const sh = [1, -1].map((sg) => (h ? { x: c0.x + sg * d * u, y: c0.y } : { x: c0.x, y: c0.y + sg * d * u })).find((c) => !hit(c.x, c.y));
            if (sh) { it.x = sh.x; it.y = sh.y; break; }
          }
        }
      }
    });
  } else if (g) {
    const leg = (k: string, p: any, q: any, ref: any) => {
      const m = { x: (p.x + q.x) / 2, y: (p.y + q.y) / 2 }; let nn = unit({ x: -(q.y - p.y), y: q.x - p.x }); if (dot(nn, sub(ref, m)) > 0) nn = { x: -nn.x, y: -nn.y };
      put(m, nn, k + ' = ' + (k === 'a' ? a : b), 3, COL[k][1] === '#6E71D8' ? '#3A3DB0' : '#B9540F', late ? COL[k][0] : undefined);
    };
    leg('a', g.O, g.A, g.B); leg('b', g.O, g.B, g.A);
    if ((st === 'hyp' && S.hypSel) || S.sqSel || late || S.hypSel) put({ x: (g.A.x + g.B.x) / 2, y: (g.A.y + g.B.y) / 2 }, g.n, S.ansOk ? 'c = ' + Math.round(g.c) : 'c', 3.5, '#12704A', late ? COL.c[0] : undefined);
  }
  return { L, items };
}
const vbStrOf = (vb: any) => [vb.x, vb.y, vb.w, vb.h].map((v: number) => v.toFixed(4)).join(' ');
const reducedMotion = () => { try { return !!window.matchMedia('(prefers-reduced-motion: reduce)').matches; } catch (e) { return false; } };

const f3 = (n: any) => (+n).toFixed(3);
const ptsOf = (Q: any[]) => Q.map((p) => f3(p.x) + ',' + f3(p.y)).join(' ');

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

  // The model is one mutable object (as the HTML's S); `render` re-renders it. null until Start, as in the HTML.
  const Sref = useRef<any>(null);
  const hist = useRef<string[]>([]);
  const dragRef = useRef<any>(null);
  const vbRef = useRef<any>(null);
  const vbKey = useRef('');
  const tween = useRef<any>(null);
  const started = useRef(false);
  const cel = useRef(false);
  const finishedRef = useRef(false);
  const finishTimer = useRef<any>(null);   // the 5 s auto-finish after the final result card
  const finishAt = useRef(0);
  const needFit = useRef(false);
  const autoFinishRef = useRef<() => void>(() => {});
  const hintTotal = useRef(0);
  const uiN = useRef(0);
  const focusReq = useRef('');
  const svgRef = useRef<SVGSVGElement | null>(null);
  const [, setV] = useState(0);
  const bump = () => setV((v) => v + 1);
  const [sound, setSound] = useState(true);
  const [bd, setBd] = useState({ w: 0, h: 0 });

  useEffect(() => { Snd.set(sound && !props.muted); }, [sound, props.muted]);
  useEffect(() => () => { if (tween.current) cancelAnimationFrame(tween.current); clearTimeout(finishTimer.current); }, []);
  // the board's measured size (the HTML read svg.getBoundingClientRect() on every draw)
  useEffect(() => {
    const el = svgRef.current;
    if (!el) return;
    const m = () => {
      const r = el.getBoundingClientRect();
      setBd((b) => (Math.abs(b.w - r.width) < 0.5 && Math.abs(b.h - r.height) < 0.5 ? b : { w: r.width, h: r.height }));
    };
    m();
    if (typeof ResizeObserver === 'undefined') return;
    const ro = new ResizeObserver(m);
    ro.observe(el);
    return () => ro.disconnect();
  }, []);
  useEffect(() => {
    if (!focusReq.current) return;
    const el = rootRef.current && rootRef.current.querySelector('#' + focusReq.current);
    focusReq.current = '';
    if (el) (el as HTMLElement).focus();
  });

  const geo = () => geoOf(Sref.current);
  const P = (id: string) => { const g = geo(); return g ? g[id] : null; };
  const scale = () => { const vb = vbRef.current; return vb && bd.w && bd.h ? Math.min(bd.w / vb.w, bd.h / vb.h) : 40; };
  const px = (n: number) => n / scale();
  const toWorld = (e: any) => {
    const svg = svgRef.current as any;
    const p = svg.createSVGPoint(); p.x = e.clientX; p.y = e.clientY;
    const q = p.matrixTransform(svg.getScreenCTM().inverse());
    return { x: q.x, y: q.y };
  };
  const push = () => { const h = hist.current; h.push(JSON.stringify(Sref.current)); if (h.length > 120) h.shift(); };
  const say = (key: string | null, kind?: string, vars?: any) => {
    const S = Sref.current;
    S.fb = key ? { key, kind: kind || '', vars } : null; S.hint = null; S.hl = null;
  };

  // ---------- state snapshot (agent) — never carries the answer c until the student has it right ----------
  const snapshot = () => {
    const S = Sref.current;
    const g = S ? geo() : null;
    return {
      toolId: TOOL_ID,
      screen: started.current ? 'app' : 'start',
      challenge: S ? S.ci + 1 : 0,
      challenges: CH.length,
      a: S ? S.a : null,
      b: S ? S.b : null,
      stage: S ? S.stage : null,
      step: S ? S.sub : null,
      mode: S ? S.mode : null,
      chosen: S ? { a: S.selSq.a != null, b: S.selSq.b != null } : null,
      placed: S ? { a: !!S.rods.a, b: !!S.rods.b } : null,
      rightAngle: S ? !!S.T : false,
      triangleDone: S ? S.triDone : false,
      hypotenuseChosen: S ? S.hypSel || S.sqSel : false,
      squareBuilt: S ? S.stage === 'fig' || S.stage === 'ans' || S.stage === 'done' : false,
      answer: S ? S.ans : null,
      answerCorrect: S ? S.ansOk : false,
      c: S && S.ansOk && g ? Math.round(g.c) : null,
      hintsUsed: hintTotal.current,
      canNext: S ? nextOf(S) : false,
      celebrating: cel.current,
      finished: finishedRef.current,
      finishDueInMs: finishAt.current && !finishedRef.current ? Math.max(0, finishAt.current - Date.now()) : null,
      lang,
    };
  };

  // ---------- view ----------
  // the stage's view, grown only as far as a label would otherwise leave the board (the HTML's own view is kept whenever every label already fits)
  const viewFor = (S: any) => {
    let tv = targetViewOf(S);
    if (!bd.w || !bd.h || S.stage === 'place') return tv;
    for (let i = 0; i < 6; i++) {
      const sc = Math.min(bd.w / tv.w, bd.h / tv.h), cx = tv.x + tv.w / 2, cy = tv.y + tv.h / 2, hx = bd.w / sc / 2, hy = bd.h / sc / 2, pad = 4 / sc;
      let x0 = tv.x, y0 = tv.y, x1 = tv.x + tv.w, y1 = tv.y + tv.h, grew = false;
      for (const it of labelsOf(S, sc, F).items) {
        const bx0 = it.x - it.w / 2 - pad, bx1 = it.x + it.w / 2 + pad, by0 = it.y - it.h / 2 - pad, by1 = it.y + it.h / 2 + pad;
        if (bx0 < cx - hx || bx1 > cx + hx || by0 < cy - hy || by1 > cy + hy) { x0 = Math.min(x0, bx0); x1 = Math.max(x1, bx1); y0 = Math.min(y0, by0); y1 = Math.max(y1, by1); grew = true; }
      }
      if (!grew) break;
      tv = { x: x0, y: y0, w: x1 - x0, h: y1 - y0 };
    }
    return tv;
  };
  const updateView = () => {
    const S = Sref.current;
    const tv = viewFor(S), key = [tv.x, tv.y, tv.w, tv.h].map((v) => v.toFixed(3)).join();
    if (!bd.w || !bd.h) needFit.current = true;   // the board is not measured yet: fit again, without a tween, once it is
    if (!vbRef.current) { vbRef.current = tv; vbKey.current = key; }
    else if (key !== vbKey.current) {
      vbKey.current = key;
      const from = Object.assign({}, vbRef.current), t0 = performance.now(), dur = reducedMotion() ? 0 : 600;
      if (tween.current) cancelAnimationFrame(tween.current);
      const step = (now: number) => {
        let k = dur ? Math.min(1, (now - t0) / dur) : 1;
        k = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        vbRef.current = { x: from.x + (tv.x - from.x) * k, y: from.y + (tv.y - from.y) * k, w: from.w + (tv.w - from.w) * k, h: from.h + (tv.h - from.h) * k };
        bump();
        if (k < 1) tween.current = requestAnimationFrame(step); else tween.current = null;
      };
      tween.current = requestAnimationFrame(step);
    }
  };
  const render = () => {
    if (!Sref.current) return;
    updateView();
    uiN.current++;
    bump();
    emit({ type: 'state', state: snapshot() });
  };

  // when the board's size is known or changes, the view is fitted again for it (label-aware); the first fit after Start is applied without a tween
  useEffect(() => {
    const S = Sref.current;
    if (!S || !vbRef.current) return;
    if (needFit.current) {
      needFit.current = false;
      const tv = viewFor(S); vbRef.current = tv; vbKey.current = [tv.x, tv.y, tv.w, tv.h].map((v) => v.toFixed(3)).join(); bump();
    } else updateView();
  }, [bd.w, bd.h, F.roomy, Math.round(F.pf * 10)]);

  // ---------- state ----------
  const init = (ci: number) => {
    const c = CH[ci];
    Sref.current = {
      ci, a: c.a, b: c.b, stage: 'squares', mode: 'select', sub: null,
      selSq: { a: null, b: null }, card: 'a', rods: { a: null, b: null }, T: null,
      triDone: false, hypSel: false, sqSel: false, first: null, rays: { A: false, B: false }, marks: { A: false, B: false }, joined: false,
      ans: 1, ansOk: false, pend: null, hintN: 0, fb: null, hint: null, hl: null,
    };
    hist.current = []; dragRef.current = null; vbRef.current = null; vbKey.current = ''; cel.current = false;
    stopFinishTimer();
    render();
  };
  // the final result card (end of the last challenge) sends `finished` by itself 5 s after it appears, unless something sent it first
  const stopFinishTimer = () => { clearTimeout(finishTimer.current); finishTimer.current = null; finishAt.current = 0; };
  const openCeleb = () => {
    const S = Sref.current;
    cel.current = true; SND.win(); focusReq.current = S.ci < CH.length - 1 ? 'cNext' : 'cClose';
    stopFinishTimer();
    if (S.stage === 'done' && S.ci >= CH.length - 1 && !finishedRef.current) {
      finishAt.current = Date.now() + FINISH_MS;
      finishTimer.current = setTimeout(() => autoFinishRef.current(), FINISH_MS);
    }
    render();
  };
  const goNext = () => {
    const S = Sref.current;
    if (!nextOf(S)) return;
    if (S.stage === 'done') { if (S.ci < CH.length - 1) return init(S.ci + 1); return openCeleb(); }
    push(); S.fb = null; S.hint = null; S.hl = null; S.hintN = 0; S.pend = null; SND.tap();
    switch (S.stage) {
      case 'squares': S.stage = 'place'; S.mode = 'place'; S.card = 'a'; break;
      case 'place': S.stage = 'tri'; S.mode = 'construct'; break;
      case 'tri': S.stage = 'hyp'; S.mode = 'select'; break;
      case 'hyp': S.stage = 'sq'; S.sub = 'selc'; S.mode = 'select'; break;
      case 'fig': S.stage = 'ans'; S.mode = ''; break;
      case 'ans': S.stage = 'done'; S.mode = ''; render(); return openCeleb();
    }
    render();
  };

  // ---------- picking ----------
  const nearest = (ids: string[], p: any, tol: number) => { let best: any = null, bd2 = tol; ids.forEach((id) => { const q = P(id); if (!q) return; const d = len(sub(p, q)); if (d < bd2) { bd2 = d; best = id; } }); return best; };
  const sideHit = (p: any) => { // legs and hypotenuse of the triangle
    const S = Sref.current, g = geo(); let best: any = null, bd2 = px(24);
    [['a', g.O, g.A], ['b', g.O, g.B], ['c', g.A, g.B]].forEach(([k, u, v]: any) => { if (k === 'c' && !S.triDone) return; const d = segDist(p, u, v); if (d < bd2) { bd2 = d; best = k; } });
    return best;
  };
  const pickSquareSide = (p: any) => {
    const S = Sref.current;
    let best: any = null, bd2 = px(24);
    ['a', 'b'].forEach((k) => sqSides(S, k).forEach((sd, i) => { const d = segDist(p, sd[0], sd[1]); if (d < bd2) { bd2 = d; best = { k, i }; } }));
    if (!best) return;
    push(); S.selSq[best.k] = best.i; SND.tap();
    const n = best.k === 'a' ? S.a : S.b;
    if (S.selSq.a != null && S.selSq.b != null) say('m_both', 'good', { a: S.a, b: S.b });
    else say(best.k === 'a' ? 'm_first' : 'm_second', '', { n });
    render();
  };

  // ---------- actions ----------
  const finishPlace = (start: any, to: any) => {
    const S = Sref.current;
    const k = S.card, n = k === 'a' ? S.a : S.b, v = sub(to, start);
    if (len(v) < .5) return;
    const dir = Math.abs(v.x) >= Math.abs(v.y) ? { x: Math.sign(v.x), y: 0 } : { x: 0, y: Math.sign(v.y) };
    const q = add(start, dir, n);
    if (Math.max(Math.abs(start.x), Math.abs(start.y), Math.abs(q.x), Math.abs(q.y)) > areaOf(S)) { say('m_inGrid', 'warn'); SND.bad(); return render(); }
    push(); S.rods[k] = { p: start, q }; S.T = null; const o = k === 'a' ? 'b' : 'a'; if (!S.rods[o]) S.card = o; say(null); SND.place(); render();
  };
  const checkPlace = () => {
    const S = Sref.current;
    const ra = S.rods.a, rb = S.rods.b;
    const bad = (m: string) => { say(m, 'warn'); SND.bad(); render(); };
    if (!ra || !rb) return bad('fb_place');
    let O: any = null, A: any = null, B: any = null;
    [[ra.p, ra.q], [ra.q, ra.p]].forEach((x) => [[rb.p, rb.q], [rb.q, rb.p]].forEach((y) => { if (!O && same(x[0], y[0])) { O = x[0]; A = x[1]; B = y[1]; } }));
    if (!O) return bad('fb_place');
    const dA = unit(sub(A, O)), dB = unit(sub(B, O));
    if (Math.abs(dot(dA, dB)) > 1e-6) return bad('fb_angle');
    push(); S.T = { O, A, B, dA, dB }; say('m_perpOk', 'good'); SND.good(); render();
  };
  const finishTri = (id: string, to: any) => {
    const S = Sref.current;
    const oth = id === 'A' ? 'B' : 'A';
    if (len(sub(to, P(oth))) < px(34)) { push(); S.triDone = true; say('m_triOk', 'good'); SND.good(); }
    else { say('fb_tri', 'warn'); SND.bad(); }
    render();
  };
  const selectHyp = (p: any) => {
    const S = Sref.current;
    const k = sideHit(p); if (!k) return;
    if (k === 'c') { push(); S.hypSel = true; say('m_hypOk', 'good'); SND.good(); }
    else { say('fb_hyp', 'warn'); SND.bad(); }
    render();
  };
  const finishPerp = (id: string, to: any) => {
    const S = Sref.current;
    const g = geo(), v = sub(to, P(id)); if (len(v) < px(12)) return;
    const first = S.sub === 'perp1';
    if (!first && id === S.first) { say('m_already'); return render(); }
    const ang = Math.acos(clamp(dot(v, g.n) / len(v), -1, 1));
    if (ang < .44) { push(); S.rays[id] = true; if (first) { S.first = id; S.sub = 'mark1'; } else S.sub = 'mark2'; say('m_perpDone', 'good'); SND.draw(); }
    else if (Math.PI - ang < .44) { say('m_outside'); SND.bad(); }
    else { say('fb_sq', 'warn'); SND.bad(); }
    render();
  };
  const finishMark = (id: string, to: any) => {
    const S = Sref.current;
    const center = S.sub === 'mark1' ? S.first : (S.first === 'A' ? 'B' : 'A'), oth = id === 'A' ? 'B' : 'A';
    if (id !== center) { say('m_startFrom'); return render(); }
    if (len(sub(to, P(oth))) < px(34)) { push(); S.marks[id] = true; S.sub = S.sub === 'mark1' ? 'perp2' : 'join'; say('m_marked', 'good'); SND.good(); }
    else { say('fb_sq', 'warn'); SND.bad(); }
    render();
  };
  const finishJoin = (id: string, to: any) => {
    const S = Sref.current;
    const oth = id === 'E' ? 'F' : 'E';
    if (len(sub(to, P(oth))) < px(34)) { push(); S.joined = true; S.sub = 'check'; say('m_allDrawn', 'good'); SND.draw(); }
    else { say('fb_sq', 'warn'); SND.bad(); }
    render();
  };
  const checkSquare = () => {
    const S = Sref.current;
    const g = geo(), Q = [g.A, g.B, g.F, g.E], L = Q.map((v: any, i: number) => len(sub(Q[(i + 1) % 4], v)));
    const ok = L.every((l: number) => Math.abs(l - g.c) < 1e-6) && Q.every((v: any, i: number) => Math.abs(dot(sub(Q[(i + 1) % 4], v), sub(Q[(i + 3) % 4], v))) < 1e-6);
    if (!ok) { say('fb_sq', 'warn'); SND.bad(); return render(); }
    push(); S.stage = 'fig'; S.sub = null; S.mode = ''; say('fb_win', 'good'); SND.win(); render();
  };
  const checkAns = () => {
    const S = Sref.current;
    const want = Math.round(geo().c);
    if (S.ans === want) { push(); S.ansOk = true; say('m_ansOk', 'good', { n: want }); SND.win(); }
    else { say('h_count', 'warn'); SND.bad(); }
    render();
  };
  const check = () => {
    const S = Sref.current;
    const st = S.stage;
    if (st === 'place') return checkPlace();
    if (st === 'tri') { if (S.triDone) { say('m_triOk', 'good'); SND.good(); } else { say('fb_tri', 'warn'); SND.bad(); } return render(); }
    if (st === 'sq') { if (S.sub === 'check') return checkSquare(); say('fb_sq', 'warn'); SND.bad(); return render(); }
    if (st === 'ans') return checkAns();
  };
  const hintFn = () => {
    const S = Sref.current;
    const st = S.stage; let h: string | null = null, hl: string | null = null;
    if (st === 'place') { h = S.hintN === 0 ? 'h1' : 'fb_angle'; hl = 'cards'; }
    else if (st === 'tri') { h = 'h3'; hl = 'ends'; }
    else if (st === 'hyp') { h = 'h4'; hl = 'right'; }
    else if (st === 'sq') { h = ((S.sub === 'selc' || S.sub === 'perp1') && S.hintN === 0) ? 'h5' : 'h6'; hl = 'ends'; }
    else if (st === 'ans') { h = 'h_count'; }
    if (!h) return;
    S.hintN++; hintTotal.current++; S.fb = null; S.hint = h; S.hl = hl; SND.hint(); render();
  };

  // ---------- pointer ----------
  const startDrag = (kind: string, from: any, p: any, e: any) => {
    dragRef.current = { kind, from, start: p, cur: p, moved: false };
    try { (e.currentTarget as any).setPointerCapture(e.pointerId); } catch (err) {}
    e.preventDefault(); SND.tap();
  };
  const finishDrag = (kind: string, from: any, to: any) => {
    if (kind === 'place') finishPlace(from, to);
    else if (kind === 'tri') finishTri(from, to);
    else if (kind === 'perp') finishPerp(from, to);
    else if (kind === 'mark') finishMark(from, to);
    else if (kind === 'join') finishJoin(from, to);
  };
  const onDown = (e: any) => {
    const S = Sref.current;
    if (!S || cel.current) return;
    const p = toWorld(e), st = S.stage;
    if (S.pend) { const pe = S.pend; S.pend = null; finishDrag(pe.kind, pe.from, p); return; }
    if (st === 'squares') { pickSquareSide(p); return; }
    if (st === 'place') {
      if (S.mode === 'select') { ['a', 'b'].forEach((k) => { const r = S.rods[k]; if (r && segDist(p, r.p, r.q) < px(22)) { S.card = k; SND.tap(); render(); } }); return; }
      startDrag('place', { x: Math.round(p.x), y: Math.round(p.y) }, p, e); return;
    }
    if (st === 'tri') { const id = nearest(['A', 'B'], p, px(30)); if (id) startDrag('tri', id, p, e); return; }
    if (st === 'hyp') { selectHyp(p); return; }
    if (st === 'sq') {
      const sb = S.sub;
      if (sb === 'selc') { if (sideHit(p) === 'c') { push(); S.sqSel = true; S.sub = 'perp1'; S.mode = 'construct'; say('m_hypSel', 'good'); SND.good(); render(); } else if (sideHit(p)) { say('fb_hyp', 'warn'); SND.bad(); render(); } return; }
      if (sb === 'perp1' || sb === 'perp2') { const id = nearest(['A', 'B'], p, px(30)); if (id) startDrag('perp', id, p, e); return; }
      if (sb === 'mark1' || sb === 'mark2') { const id = nearest(['A', 'B'], p, px(30)); if (id) startDrag('mark', id, p, e); return; }
      if (sb === 'join') { const id = nearest(['E', 'F'], p, px(30)); if (id) startDrag('join', id, p, e); }
    }
  };
  const onMove = (e: any) => {
    const d = dragRef.current;
    if (!d) return;
    d.cur = toWorld(e);
    if (len(sub(d.cur, d.start)) > px(10)) d.moved = true;
    bump();
  };
  const onUp = (e: any) => {
    const d = dragRef.current;
    if (!d) return;
    dragRef.current = null;
    if (d.moved) finishDrag(d.kind, d.from, toWorld(e));
    else { Sref.current.pend = { kind: d.kind, from: d.from }; say('pend_' + d.kind); render(); }
  };
  const onCancel = () => { dragRef.current = null; bump(); };

  // ---------- controls ----------
  const ctl = () => {
    const S = Sref.current;
    if (!S) return null;
    const st = S.stage, sq = st === 'sq', sb = S.sub, cons = sq && sb !== 'selc' && sb !== 'check';
    const nx = nextOf(S);
    return {
      select: st === 'squares' || st === 'hyp' || st === 'place' || (sq && sb === 'selc'),
      selectP: st === 'squares' || st === 'hyp' || (st === 'place' && S.mode === 'select') || (sq && sb === 'selc'),
      place: st === 'place', placeP: st === 'place' && S.mode === 'place',
      construct: st === 'tri' || cons,
      check: st === 'place' || st === 'tri' || (sq && sb === 'check') || (st === 'ans' && !S.ansOk),
      checkReady: (st === 'place' && !!S.rods.a && !!S.rods.b && !S.T) || (sq && sb === 'check') || (st === 'ans' && !S.ansOk),
      hint: st === 'place' || st === 'tri' || st === 'hyp' || sq || (st === 'ans' && !S.ansOk),
      undo: hist.current.length > 0,
      next: nx, nudge: nx && !cel.current,
    };
  };
  const doSelect = () => { const S = Sref.current; if (S.stage === 'place') { S.mode = 'select'; S.pend = null; SND.tap(); render(); } };
  const doPlace = () => { const S = Sref.current; if (S.stage === 'place') { S.mode = 'place'; SND.tap(); render(); } };
  const doUndo = () => { Sref.current = JSON.parse(hist.current.pop() as string); dragRef.current = null; cel.current = false; stopFinishTimer(); SND.tap(); render(); };
  const doReset = () => init(Sref.current.ci);
  const how = () => {
    // the HTML posts open-resource to the host; with no HOW_URL it closes the card and points the student at the next tool
    const S = Sref.current;
    if (S.stage === 'done' && S.ci >= CH.length - 1) doFinish();
    emit({ type: 'open-resource', target: 'how-it-works' });
    cel.current = false; stopFinishTimer(); say('m_howOpen', 'good'); render();
  };
  // the ONE terminal event: the last challenge is done and the student leaves for the next tool (or the agent's finish())
  const doFinish = () => {
    const S = Sref.current;
    if (!S || finishedRef.current || S.stage !== 'done' || S.ci < CH.length - 1) return false;
    finishedRef.current = true; stopFinishTimer();
    emit({ type: 'event', name: 'finished', detail: { doneId: DONE_ID, evaluated: false, challenges: CH.length, hintsUsed: hintTotal.current } });
    return true;
  };
  autoFinishRef.current = () => { finishTimer.current = null; if (cel.current && doFinish()) render(); };
  const start = () => {
    if (started.current) return false;
    started.current = true; finishedRef.current = false;
    SND.start();
    init(0);
    return true;
  };

  // ---------- agent control ----------
  const api: Record<string, any> = {
    start,
    next: () => { const c = ctl(); if (!c || !c.next) return false; goNext(); return true; },
    check: () => { const c = ctl(); if (!c || !c.check) return false; check(); return true; },
    hint: () => { const c = ctl(); if (!c || !c.hint) return false; hintFn(); return true; },
    undo: () => { const c = ctl(); if (!c || !c.undo) return false; doUndo(); return true; },
    reset: () => { if (!Sref.current) return false; doReset(); return true; },
    finish: () => { const ok = doFinish(); if (ok) render(); return ok; },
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

  // ---------- drawing (the HTML's draw(): the same elements in the same order) ----------
  const S = Sref.current;
  const vb = vbRef.current;
  const g = S ? geo() : null;
  let kN = 0;
  const K = () => 'k' + kN++;
  const line = (p: any, q: any, pr: any) => <line key={K()} x1={f3(p.x)} y1={f3(p.y)} x2={f3(q.x)} y2={f3(q.y)} {...pr} />;
  const ticks = (p: any, q: any, n: number, u: number, col: string) => {
    const r: any[] = []; const d = unit(sub(q, p)), nn = { x: -d.y, y: d.x };
    for (let i = 0; i <= n; i++) { const c = add(p, d, i), a = add(c, nn, 5 * u), b = add(c, nn, -5 * u); r.push(line(a, b, { stroke: col, strokeWidth: 2, strokeLinecap: 'round' })); }
    return r;
  };
  const text = (x: number, y: number, s: string, size: number, anchor?: string, fill?: string, halo?: string) => (
    <text key={K()} className="lbl" x={f3(x)} y={f3(y)} fontSize={f3(size)} textAnchor={(anchor || 'middle') as any} dominantBaseline="central" fill={fill || '#1E2040'} style={halo ? { stroke: halo } : undefined}>{s}</text>
  );
  const rightMark = (V: any, u1: any, u2: any, m: number) => {
    const p1 = add(V, u1, m), p2 = add(p1, u2, m), p3 = add(V, u2, m);
    return <path key={K()} d={'M' + f3(p1.x) + ' ' + f3(p1.y) + 'L' + f3(p2.x) + ' ' + f3(p2.y) + 'L' + f3(p3.x) + ' ' + f3(p3.y)} fill="none" stroke="#1E2040" strokeWidth="2" />;
  };
  const sceneEls = () => {
    if (!S || !vb) return [];
    const out: any[] = [];
    const sc = scale(), u = 1 / sc, st = S.stage, a = S.a, b = S.b;
    const late = st === 'fig' || st === 'ans' || st === 'done';
    const vw = bd.w / sc, vh = bd.h / sc, cx = vb.x + vb.w / 2, cy = vb.y + vb.h / 2, R = areaOf(S);
    if (st === 'place') out.push(<rect key={K()} x={-R} y={-R} width={2 * R} height={2 * R} fill="#fff" stroke="#C9CCE3" strokeWidth="2" />);
    for (let x = Math.floor(cx - vw / 2); x <= Math.ceil(cx + vw / 2); x++) for (let y = Math.floor(cy - vh / 2); y <= Math.ceil(cy + vh / 2); y++) {
      const inside = st !== 'place' || (Math.abs(x) <= R && Math.abs(y) <= R);
      out.push(<circle key={K()} cx={x} cy={y} r={f3(1.8 * u)} fill={inside ? '#CDD0E6' : '#E9EAF4'} />);
    }
    if (st === 'squares') {
      ['a', 'b'].forEach((k) => {
        const q = sqPos(S, k);
        out.push(<rect key={K()} x={q.x} y={q.y} width={q.n} height={q.n} fill={COL[k][0]} stroke={COL[k][1]} strokeWidth="2.5" />);
        out.push(...ticks({ x: q.x, y: q.y + q.n }, { x: q.x + q.n, y: q.y + q.n }, q.n, u, COL[k][1]));
        if (S.selSq[k] != null) { const sd = sqSides(S, k)[S.selSq[k]]; out.push(line(sd[0], sd[1], { stroke: COL[k][1], strokeWidth: 7, strokeLinecap: 'round' })); }
      });
    }
    if (st === 'place') {
      ['a', 'b'].forEach((k) => {
        const rd = S.rods[k]; if (!rd) return;
        const n = k === 'a' ? a : b, sel = S.card === k;
        out.push(...ticks(rd.p, rd.q, n, u, COL[k][1]));
        out.push(line(rd.p, rd.q, { stroke: COL[k][1], strokeWidth: sel ? 8 : 6, strokeLinecap: 'round', opacity: '.92' }));
        [rd.p, rd.q].forEach((e: any) => out.push(<circle key={K()} cx={e.x} cy={e.y} r={f3(5 * u)} fill="#fff" stroke={COL[k][1]} strokeWidth="2.5" />));
      });
      if (g) out.push(rightMark(g.O, g.dA, g.dB, 11 * u));
      if (S.pend && S.pend.kind === 'place') out.push(<circle key={K()} cx={S.pend.from.x} cy={S.pend.from.y} r={f3(9 * u)} fill="none" stroke="#4A4DC9" strokeWidth="2.5" />);
      const drag = dragRef.current;
      if (drag && drag.kind === 'place') {
        const n = S.card === 'a' ? a : b, v = sub(drag.cur, drag.from);
        if (len(v) >= .5) { const dir = Math.abs(v.x) >= Math.abs(v.y) ? { x: Math.sign(v.x), y: 0 } : { x: 0, y: Math.sign(v.y) }; out.push(line(drag.from, add(drag.from, dir, n), { stroke: '#4A4DC9', strokeWidth: 4, strokeDasharray: '7 5', strokeLinecap: 'round' })); }
        out.push(<circle key={K()} cx={drag.from.x} cy={drag.from.y} r={f3(7 * u)} fill="#4A4DC9" />);
      }
    }
    if (g && st !== 'place' && st !== 'squares') {
      if (late) {
        out.push(
          <g key={K()}>
            <polygon points={ptsOf([g.A, g.B, P('F'), P('E')])} fill={COL.c[0]} stroke={COL.c[1]} strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points={ptsOf(g.sqA)} fill={COL.a[0]} stroke={COL.a[1]} strokeWidth="2.5" strokeLinejoin="round" />
            <polygon points={ptsOf(g.sqB)} fill={COL.b[0]} stroke={COL.b[1]} strokeWidth="2.5" strokeLinejoin="round" />
          </g>,
        );
      } else if (S.joined) out.push(<polygon key={K()} points={ptsOf([g.A, g.B, g.F, g.E])} fill={COL.c[0]} opacity=".6" />);
      if (S.triDone) out.push(<polygon key={K()} points={ptsOf([g.O, g.A, g.B])} fill="rgba(74,77,201,.10)" />);
      out.push(line(g.O, g.A, { stroke: COL.a[1], strokeWidth: 6, strokeLinecap: 'round' }));
      out.push(line(g.O, g.B, { stroke: COL.b[1], strokeWidth: 6, strokeLinecap: 'round' }));
      out.push(rightMark(g.O, g.dA, g.dB, 11 * u));
      const hypOn = (st === 'hyp' && S.hypSel) || S.sqSel || late;
      if (S.triDone) {
        if (st === 'ans' || st === 'done') {
          const L = g.c, d = unit(sub(g.B, g.A));
          for (let i = 0; i < Math.ceil(L - 1e-9); i++) { const p = add(g.A, d, i), q = add(g.A, d, Math.min(i + 1, L)); out.push(line(p, q, { stroke: i % 2 ? '#FF7212' : '#1E2040', strokeWidth: 7, strokeLinecap: 'butt' })); }
        } else out.push(line(g.A, g.B, { stroke: hypOn ? '#1E9E62' : '#1E2040', strokeWidth: hypOn ? 7 : 5, strokeLinecap: 'round' }));
      }
      if (st === 'sq' || late) {
        const uAB = unit(sub(g.B, g.A));
        [['A', 'E', uAB, g.B], ['B', 'F', { x: -uAB.x, y: -uAB.y }, g.A]].forEach(([id, cor, toward, othr]: any) => {
          const V = P(id), C = P(cor);
          if (S.rays[id] || late) {
            if (!S.marks[id] && !late) out.push(line(V, add(V, g.n, g.c * 1.35), { stroke: '#4A4DC9', strokeWidth: 2.5, strokeDasharray: '7 5' }));
            out.push(rightMark(V, toward, g.n, 11 * u));
          }
          if (S.marks[id] || late) {
            const sw = cross(sub(othr, V), sub(C, V)) > 0 ? 1 : 0;
            out.push(<path key={K()} d={'M' + f3(othr.x) + ' ' + f3(othr.y) + 'A' + f3(g.c) + ' ' + f3(g.c) + ' 0 0 ' + sw + ' ' + f3(C.x) + ' ' + f3(C.y)} fill="none" stroke="#1E9E62" strokeWidth="2" strokeDasharray="4 5" opacity=".8" />);
            out.push(line(V, C, { stroke: '#1E9E62', strokeWidth: 6, strokeLinecap: 'round' }));
            out.push(<circle key={K()} cx={f3(C.x)} cy={f3(C.y)} r={f3(6 * u)} fill="#1E9E62" stroke="#fff" strokeWidth="2" />);
          }
        });
        if (S.joined || late) out.push(line(g.E, g.F, { stroke: '#1E9E62', strokeWidth: 6, strokeLinecap: 'round' }));
      }
      const drag = dragRef.current;
      if (drag && drag.kind !== 'place') { const from = P(drag.from); out.push(line(from, drag.cur, { stroke: '#4A4DC9', strokeWidth: 3, strokeDasharray: '6 5', strokeLinecap: 'round' })); }
      if (S.pend && S.pend.kind !== 'place') { const q = P(S.pend.from); out.push(<circle key={K()} cx={f3(q.x)} cy={f3(q.y)} r={f3(13 * u)} fill="none" stroke="#4A4DC9" strokeWidth="2.5" />); }
      [g.O, g.A, g.B].forEach((V: any) => out.push(<circle key={K()} cx={f3(V.x)} cy={f3(V.y)} r={f3(6.5 * u)} fill="#1E2040" stroke="#fff" strokeWidth="2" />));
    }
    const LB = labelsOf(S, sc, F);
    LB.items.forEach((it) => out.push(text(it.x, it.y, it.s, LB.L * u, 'middle', it.fill, it.halo)));   // the letters, on top of everything
    return out;
  };
  const ringEls = () => {
    const o: any[] = [];
    if (!S || !S.hl || !g) return o;
    const u = 1 / scale();
    const ring = (p: any, r: number) => o.push(<circle key={'r' + o.length + '_' + uiN.current} className="ring" cx={f3(p.x)} cy={f3(p.y)} r={f3(r * u)} fill="none" stroke="#FF7212" strokeWidth="3.5" />);
    if (S.hl === 'ends') { ring(g.A, 15); ring(g.B, 15); } else if (S.hl === 'right') ring(g.O, 22);
    return o;
  };
  const act = !!S && ((S.stage === 'place' && S.mode === 'place') || S.stage === 'tri' || (S.stage === 'sq' && S.sub !== 'selc' && S.sub !== 'check'));

  // ---------- panel ----------
  const panelParts = () => {
    const st = S.stage;
    let tt: string, pp: string, extra: any = null;
    switch (st) {
      case 'squares': tt = t('t_squares'); pp = t('p_squares', { a: S.a, b: S.b }); break;
      case 'place':
        tt = t('t_place'); pp = t('p_place');
        extra = (
          <div className="cards">
            {['a', 'b'].map((k) => {
              const on = !!S.rods[k], n = k === 'a' ? S.a : S.b;
              return (
                <button key={k + (S.hl === 'cards' ? ':' + uiN.current : '')} className={'card ' + k + (S.card === k ? ' sel' : '') + (on ? ' on' : '') + (S.hl === 'cards' ? ' pulse' : '')} type="button" data-card={k}>
                  <i></i>
                  <span>{k + ' = ' + n}<small>{on ? t('cardPlaced') : k === 'a' ? t('cardFirst') : t('cardSecond')}</small></span>
                </button>
              );
            })}
          </div>
        );
        break;
      case 'tri': tt = t('t_tri'); pp = t('p_tri'); break;
      case 'hyp': tt = t('t_hyp'); pp = t('p_hyp'); break;
      case 'sq': tt = t('sb_' + S.sub + '_t'); pp = t('sb_' + S.sub + '_p'); break;
      case 'fig': tt = t('t_fig'); pp = t('p_fig'); break;
      case 'ans':
        tt = t('t_ans'); pp = t('p_ans');
        extra = (
          <>
            <div className="stepper"><span>c =</span><button type="button" data-ans="-1" aria-label={t('smaller')}>−</button><b>{S.ans}</b><button type="button" data-ans="1" aria-label={t('bigger')}>+</button></div>
            {S.ansOk ? <div className="res">{t('resTx', { n: Math.round(g.c) })}</div> : null}
          </>
        );
        break;
      default: tt = t('t_done'); pp = t('p_done'); extra = <button className="link" type="button" data-how="">{t('howLink')}</button>;
    }
    return { tt, pp, extra };
  };
  const onPanelClick = (e: any) => {
    const tg = e.target as HTMLElement;
    const cd = tg.closest('[data-card]') as HTMLElement | null;
    if (cd) { Sref.current.card = cd.dataset.card; Sref.current.mode = 'place'; SND.tap(); render(); return; }
    const an = tg.closest('[data-ans]') as HTMLElement | null;
    if (an) { const Sx = Sref.current; Sx.ans = clamp(Sx.ans + (+(an.dataset.ans as string)), 1, 30); SND.tap(); render(); return; }
    if (tg.closest('[data-how]')) how();
  };

  const c = ctl();
  const pc = S ? panelParts() : null;
  const sig = [lang, Math.round(W), Math.round(H), S ? [S.stage, S.sub, S.ci, S.card, !!S.rods.a, !!S.rods.b, S.hl, S.ans, S.ansOk, S.fb && S.fb.key, S.fb && S.fb.kind, S.fb && S.fb.vars ? JSON.stringify(S.fb.vars) : '', S.hint].join('|') : ''].join('#');
  const panelRef = useFitPanel(sig, F.roomy, '');
  const on = (enabled: boolean | undefined, fn: () => void) => () => { if (enabled) fn(); };
  const dis = (v: boolean | undefined) => String(!v);

  const cls = ['tp', F.short && 'short', F.portrait && 'portrait', F.roomy && 'roomy', F.mid && 'mid', F.land && 'land'].filter(Boolean).join(' ');
  const SPK = (
    <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.2" strokeLinecap="round" strokeLinejoin="round">
      <path d="M11 5 6 9H3v6h3l5 4z" />
      {sound ? (<><path d="M15.5 8.5a5 5 0 0 1 0 7" /><path d="M18.5 5.5a9 9 0 0 1 0 13" /></>) : (<><path d="m16 9 6 6" /><path d="m22 9-6 6" /></>)}
    </svg>
  );
  // .app is the HTML's height:100%-of-<body> box: it fills the root through position:absolute, because a bare percentage collapses/overflows in the agent's block mount (root height:auto)
  return (
    <div
      ref={rootRef}
      className={cls}
      style={{
        // the mandatory root-sizing recipe (all four lines) + the units the converted CSS needs
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', fontFamily: FONT, lineHeight: 'normal', // the standalone page has no line-height; the harness's Tailwind preflight would leak 1.5
        ['--vw' as any]: W / 100 + 'px', ['--vh' as any]: H / 100 + 'px',
        ['--vmin' as any]: Math.min(W, H) / 100 + 'px', ['--vmax' as any]: Math.max(W, H) / 100 + 'px',
      }}
    >
      <style>{UA + CSS}</style>
      <div className={'app' + (started.current ? '' : ' pre')} id="app" style={{ position: 'absolute', inset: 0 }}>
        <header>
          <div className="ttl">{t('title')}</div>
          <div className="hr">
            <ol className="steps" id="steps">
              {S ? STAGE_KEYS.map((k, i) => {
                const si = STAGE_I[S.stage];
                return <li key={k} className={si === i ? 'cur' : si > i ? 'done' : ''}><b>{si > i ? '\u2713' : i + 1}</b><span>{t('st_' + k)}</span></li>;
              }) : null}
            </ol>
            <button className="ibtn" id="sndBtn" type="button" aria-label={sound ? t('soundOn') : t('soundOff')} aria-pressed={String(sound)} onClick={() => setSound(!sound)}>{SPK}</button>
          </div>
        </header>

        <section className="start" id="start" aria-label={t('start')} hidden={started.current}>
          <div className="scard">
            <h1 className="s-title">{t('title')}</h1>
            <div className="s-art">
              <svg viewBox="0 0 330 200" role="img" aria-label={t('artAria')}>
                <rect x="30" y="96" width="72" height="72" fill="#CFD0F6" stroke="#6E71D8" strokeWidth="3" />
                <rect x="130" y="72" width="96" height="96" fill="#FFD6B8" stroke="#F08A45" strokeWidth="3" />
                <g fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" fontSize="24" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central"><text x="66" y="188">a = 3</text><text x="178" y="188">b = 4</text></g>
                <path d="M240 120h26m-9-9 9 9-9 9" fill="none" stroke="#9EA3C4" strokeWidth="4" strokeLinecap="round" strokeLinejoin="round" />
                <rect x="278" y="92" width="44" height="44" fill="#FFFFFF" stroke="#9EA3C4" strokeWidth="3" strokeDasharray="7 5" />
                <g fontFamily="'Segoe UI',system-ui,Roboto,'Noto Sans',Arial,sans-serif" fontSize="28" fontWeight="700" fill="#1E2040" textAnchor="middle" dominantBaseline="central"><text x="300" y="115">?</text></g>
              </svg>
            </div>
            <p className="s-tag">{t('startTag')}</p>
            <button className="s-btn" id="startBtn" type="button" onClick={start}>{t('start')}</button>
          </div>
        </section>

        <main id="main" hidden={!started.current}>
          <div className="stage">
            <svg
              id="board"
              ref={svgRef}
              className={act ? 'act' : undefined}
              role="img"
              aria-label={t('boardAria')}
              viewBox={vb ? vbStrOf(vb) : undefined}
              onPointerDown={onDown}
              onPointerMove={onMove}
              onPointerUp={onUp}
              onPointerCancel={onCancel}
            >
              <g id="scene">{sceneEls()}</g><g id="hx" pointerEvents="none">{ringEls()}</g>
            </svg>
          </div>
          <aside className="panel" id="panel" aria-live="polite" ref={panelRef} onClick={onPanelClick}>
            <div className="pin">
              {S && pc ? (
                <>
                  <div className="kick">{t('kick', { n: S.ci + 1, m: CH.length, a: S.a, b: S.b })}</div>
                  <h2>{pc.tt}</h2>
                  <p className="prompt">{pc.pp}</p>
                  {pc.extra}
                  {S.fb ? <div className={'fb ' + S.fb.kind}>{t(S.fb.key, S.fb.vars)}</div> : null}
                  {S.hint ? <div className="hint"><b>{t('hintLbl')}</b> {t(S.hint)}</div> : null}
                </>
              ) : null}
            </div>
          </aside>
        </main>

        <footer id="foot" hidden={!started.current}>
          <button className="btn" id="bSelect" type="button" aria-disabled={c ? dis(c.select) : undefined} aria-pressed={c ? String(c.selectP) : undefined} onClick={on(c && c.select, doSelect)}>{t('b_select')}</button>
          <button className="btn" id="bPlace" type="button" aria-disabled={c ? dis(c.place) : undefined} aria-pressed={c ? String(c.placeP) : undefined} onClick={on(c && c.place, doPlace)}>{t('b_place')}</button>
          <button className="btn" id="bConstruct" type="button" aria-disabled={c ? dis(c.construct) : undefined} aria-pressed={c ? String(c.construct) : undefined} onClick={on(c && c.construct, () => SND.tap())}>{t('b_construct')}</button>
          <button className={'btn' + (c && c.checkReady ? ' ready' : '')} id="bCheck" type="button" aria-disabled={c ? dis(c.check) : undefined} onClick={on(c && c.check, check)}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.8"><path d="m3 8.5 3 3 7-7" /></svg>{t('b_check')}</button>
          <button className="btn" id="bHint" type="button" aria-disabled={c ? dis(c.hint) : undefined} onClick={on(c && c.hint, hintFn)}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M8 1.5a4.5 4.5 0 0 0-2.5 8.2V12h5V9.7A4.5 4.5 0 0 0 8 1.5Z" /><path d="M6 14.5h4" /></svg>{t('b_hint')}</button>
          <button className="btn" id="bUndo" type="button" aria-disabled={c ? dis(c.undo) : undefined} onClick={on(c && c.undo, doUndo)}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M5 3 2 6l3 3" /><path d="M2 6h7.5a4 4 0 0 1 0 8H7" /></svg>{t('b_undo')}</button>
          <button className="btn" id="bReset" type="button" onClick={() => { if (Sref.current) doReset(); }}><svg width="16" height="16" viewBox="0 0 16 16" fill="none" stroke="currentColor" strokeWidth="1.6"><path d="M2.5 8a5.5 5.5 0 1 0 1.7-4" /><path d="M2.5 2.5v3h3" /></svg>{t('b_reset')}</button>
          <button className={'btn primary' + (c && c.nudge ? ' nudge' : '')} id="bNext" type="button" aria-disabled={c ? dis(c.next) : undefined} onClick={on(c && c.next, goNext)}>{t('b_next')}</button>
        </footer>
      </div>

      <div className="celeb" id="celeb" hidden={!cel.current} style={{ position: 'absolute', willChange: 'transform' }} role="dialog" aria-modal="true" aria-labelledby="cTitle">
        <div className="ccard">
          <motion.div className="band"><h2 id="cTitle">{t('t_done')}</h2></motion.div>
          <p className="msg">{t('p_done')}</p>
          <div className="acts">
            <button className="btn primary" id="cNext" type="button" hidden={!!S && S.ci >= CH.length - 1} onClick={() => { cel.current = false; stopFinishTimer(); goNext(); }}>{t('c_next')}</button>
            <button className="link" id="cHow" type="button" onClick={how}>{t('howLink')}</button>
            <button className="btn" id="cClose" type="button" onClick={() => { cel.current = false; stopFinishTimer(); render(); }}>{t('c_close')}</button>
          </div>
        </div>
      </div>
    </div>
  );
}

export default Tool;
