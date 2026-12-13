// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be pulled in; effects use useEffect only (the live CV compiler has no layout-effect hook).
// Port of ops/share/thahimeena_new_tools/ch13/class5_ch13_array_maker.html ("Array Maker", slot M1.S4.T4.C10.2D1).
// SAME markup, SAME CSS, SAME script: boot() runs the page's engine inside the component's own box. Forced differences, nothing else:
//   - a component has no window of its own: rem / vh / vw / @media are read from the MOUNT BOX (--rem --vh --vw, @container vroot);
//   - the page's document / location / timers are small stand-ins, so two tools never share a DOM and unmounting stops everything;
//   - props.lang drives the page's own language switch (S.lang), which stays visible exactly as in the page.

const TOOL_ID = 'M1.S4.T4.C10.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const IMG={"am_choc":"data:image/webp;base64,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"};
const RESET_CSS = `
/* Class 5 ch5 common frame — lifted from the ch1 reference (digit_swap_challenge, layout V2):
   top bar = the QUESTION + EN|हिं|ગુ + Restart · stage (picture) + white card (feedback strip, buttons, step dots) · end card.
   SHARED, read-only for a tool author: a tool adds its own css through \`Frame.css(...)\` and prefixes its classes (e.g. .bs-). */
*{box-sizing:border-box}
html{font-size:clamp(14px,min(2.05vh,1.7vw),25px)}
html,body{height:100%;margin:0;overflow:hidden;background:#E9EBEF}
body{-webkit-text-size-adjust:100%;touch-action:manipulation}
button{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
:focus-visible{outline:3px solid #17325B;outline-offset:2px}
img{-webkit-user-drag:none;user-select:none}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes conf{to{transform:translate(var(--dx),var(--dy)) rotate(var(--rot));opacity:0}}
@keyframes pls{0%,100%{transform:scale(1)}50%{transform:scale(1.14)}}
@keyframes glw{0%,100%{filter:none}50%{filter:drop-shadow(0 0 .5rem #FFB020) brightness(1.12)}}
@keyframes flt{0%{opacity:0;transform:translate(-50%,0)}15%{opacity:1}100%{opacity:0;transform:translate(-50%,-3rem)}}
@keyframes bnc{0%{transform:scale(1)}40%{transform:scale(1.12)}100%{transform:scale(1)}}
.conf{position:absolute;width:.55rem;height:.9rem;border-radius:2px;z-index:20;pointer-events:none;animation:conf 1.3s ease-out forwards}
.pulse{animation:pls .65s ease-in-out 3}          /* bounded: 3 beats, then still (never infinite) */
.glow{animation:glw .8s ease-in-out 3}
.bounce{animation:bnc .5s ease-out 1}
.flt{position:absolute;z-index:15;pointer-events:none;font-weight:800;font-size:calc(var(--fs)*1.5);white-space:nowrap;animation:flt 1.1s ease-out forwards;text-shadow:0 1px 0 #fff,0 0 .4rem #fff}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important}}

:root{--fs:clamp(14px,min(3.56vh,2vw),64px);--navy:#17325B;--navy-d:#0C1D38;--ink:#22262E;--grey:#5E6878;--line:#D9DCE2;--bg:#E9EBEF;--card:#fff;--soft:#EEF3FB;--soft-b:#C9D6EC;
  --green:#1E8E4E;--green-d:#136B38;--green-bg:#E6F4EA;--red:#C93A2B;--red-d:#8C2418;--red-bg:#FBE9E5;--amber:#E39A12;--pink:#E8789A;--yellow:#F2C230}
body{font-family:'Segoe UI','Helvetica Neue',Arial,'Noto Sans Devanagari','Noto Sans Gujarati',system-ui,sans-serif;color:var(--ink);background:var(--bg);line-height:1.3;font-weight:700}
.app{position:fixed;inset:0;display:flex;flex-direction:column;background:var(--bg);user-select:none;-webkit-user-select:none}
.app button{font-family:inherit;cursor:pointer}

/* top bar: Question . Language . Restart */
.top{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:.2rem .7rem;min-height:3.4rem;padding:.35rem .9rem;background:var(--card);border-bottom:3px solid var(--line)}
.ttl{display:none}
.top .ask{flex:1 1 22rem;min-width:0;margin:0;display:flex;align-items:center;justify-content:center;text-align:center;font-size:calc(var(--fs)*1.25);font-weight:800;color:var(--navy);line-height:1.25}
.lang{margin-left:auto;flex:none;display:flex;border:2px solid var(--line);border-radius:1.5rem;overflow:hidden;background:#fff}
.lang button{border:0;background:transparent;min-width:44px;min-height:44px;padding:0 .6rem;font-size:calc(var(--fs)*1);font-weight:700;color:var(--navy);white-space:nowrap}
.lang button[aria-pressed=true]{background:var(--navy);color:#fff}
.rst{flex:none;display:inline-flex;align-items:center;justify-content:center;gap:.4rem;height:44px;min-width:44px;padding:0 1rem;border-radius:1.5rem;border:2px solid var(--line);background:#fff;color:var(--navy);font-size:calc(var(--fs)*1);font-weight:800;white-space:nowrap}
.rst .ic{font-size:calc(var(--fs)*1.2);line-height:1}
.snd{position:relative;width:44px;padding:0}
.snd[aria-pressed=true]{background:var(--navy);border-color:var(--navy);color:#fff}
.snd.off::after{content:'';position:absolute;left:24%;right:24%;top:50%;height:3px;margin-top:-1.5px;border-radius:2px;background:currentColor;transform:rotate(45deg)}

/* work area: stage + card */
.work{flex:1;min-height:0;display:flex;flex-direction:column;gap:.6rem;padding:.6rem .8rem .7rem;overflow-x:hidden;overflow-y:auto}
.stage{position:relative;flex:1;min-width:0;min-height:12rem;container-type:size;border-radius:1.1rem;overflow:hidden;background:#D9D6CF}
.plate{position:absolute;inset:0;background-size:cover;background-position:center;pointer-events:none}
.card{flex:none;align-self:center;width:min(100%,64rem);min-width:0;background:var(--card);border-radius:1.1rem;box-shadow:0 .25rem .9rem rgba(0,0,0,.12);padding:.55rem .9rem;display:flex;flex-direction:column;gap:.45rem}
.fbk{--fbl:1;display:flex;align-items:center;gap:.6rem;min-height:calc(var(--fbl)*1.3em + .8rem + 4px);padding:.3rem .7rem;border:2px solid transparent;border-radius:.8rem;font-size:calc(var(--fs)*1);font-weight:700;line-height:1.3}
.fbk .ic{flex:none;width:1.5rem;height:1.5rem;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:calc(var(--fs)*.95);font-weight:800}
.fbk:empty{background:#F3F5F8}
.fbk.info{background:var(--soft);border-color:var(--soft-b);color:var(--navy)}.fbk.info .ic{background:var(--navy)}
.fbk.ok{background:var(--green-bg);border-color:var(--green);color:var(--green-d)}.fbk.ok .ic{background:var(--green)}
.fbk.no{background:var(--red-bg);border-color:var(--red);color:var(--red-d)}.fbk.no .ic{background:var(--red)}
.fbk.shake{animation:shake .3s}
.row{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem 1rem;margin-bottom:4px}
.grp{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem}
.gl{font-size:calc(var(--fs)*1);font-weight:700;color:var(--grey);white-space:nowrap}
/* step dots: bottom-left corner of the card */
.dots{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;margin:0 0 0 -.35rem}
/* ONE bottom row: step dots left, Hint / Reset / Check right (wraps under the dots when the card is narrow) */
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:.3rem .8rem}
.bar .dots{flex:none}
.bar .row{flex:1 1 auto;justify-content:flex-end;margin:0;padding-bottom:4px}

.dot{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:transparent;padding:0;display:grid;place-items:center}
.dot i{display:block;width:14px;height:14px;border-radius:50%;background:#C5CBD6;transition:background .15s}
.dot.done i{background:var(--green)}
.dot.on i{width:20px;height:20px;background:var(--navy);box-shadow:0 0 0 4px var(--soft-b)}
.dot.g2{margin-left:.5rem}
.dot:focus-visible{outline:3px solid var(--navy);outline-offset:-4px}

/* buttons: .btn / .pri / .go (+ the choice states) */
.btn{display:inline-flex;align-items:center;justify-content:center;min-height:44px;min-width:44px;padding:0 1.1rem;border-radius:1.5rem;border:2px solid var(--line);background:#fff;color:var(--navy);font-size:calc(var(--fs)*1);font-weight:800;white-space:nowrap;box-shadow:0 4px 0 #CDD2DB;transition:transform .08s,box-shadow .08s}
.btn:active:not([disabled]){transform:translateY(3px);box-shadow:0 1px 0 #CDD2DB}
.btn.pri{background:var(--navy);border-color:var(--navy);color:#fff;box-shadow:0 4px 0 var(--navy-d)}
.btn.pri:active:not([disabled]){box-shadow:0 1px 0 var(--navy-d)}
.btn.go{background:var(--green);border-color:var(--green);color:#fff;box-shadow:0 4px 0 var(--green-d)}
.btn.go:active:not([disabled]){box-shadow:0 1px 0 var(--green-d)}
.btn.sel{border-color:var(--navy);background:var(--soft)}
.btn.right{border-color:var(--green);background:var(--green-bg)}
.btn.wrong{border-color:var(--red);background:var(--red-bg)}
.btn[disabled]{opacity:.42;box-shadow:none;cursor:not-allowed}

/* stage: goal chips (top-left of the stage) */
.caps{position:absolute;left:.7rem;top:.6rem;z-index:6;display:flex;flex-direction:column;align-items:flex-start;gap:.3rem;min-width:0;max-width:calc(100% - 1.4rem)}
.cap{display:inline-flex;align-items:center;gap:.55rem;max-width:100%;padding:.25rem 1rem .25rem .35rem;border-radius:1.2rem;background:rgba(255,255,255,.93);border:2px solid transparent;font-size:calc(var(--fs)*1.4);font-weight:800;color:var(--navy);line-height:1.25;box-shadow:0 .1rem .4rem rgba(0,0,0,.12)}
.cap .ci{flex:none;width:1.8rem;height:1.8rem;border-radius:50%;display:grid;place-items:center;background:#E4E7EC;color:var(--grey);font-size:calc(var(--fs)*1.05);font-weight:800}
.cap.ok{border-color:var(--green);color:var(--green-d)}.cap.ok .ci{background:var(--green);color:#fff}

/* end screen */
.work.end{align-items:center;justify-content:center}
.endc{width:min(100%,760px);max-height:100%;overflow-x:hidden;overflow-y:auto;background:var(--card);border-radius:1.4rem;padding:1.2rem 1.5rem;box-shadow:0 .25rem .9rem rgba(0,0,0,.12);display:flex;flex-direction:column;align-items:center;gap:.7rem;text-align:center}
.endc h2{margin:0;font-size:calc(var(--fs)*1.8);font-weight:800;color:var(--navy)}
.rc{margin:0;padding:0;list-style:none;display:grid;gap:.3rem;font-size:calc(var(--fs)*1.1);font-weight:700;color:var(--ink)}
.tt{width:100%;display:flex;flex-direction:column;gap:.2rem;background:#FFF4D6;border:2px dashed var(--amber);border-radius:1rem;padding:.7rem 1rem;font-size:calc(var(--fs)*1.1);font-weight:700;color:var(--ink)}
.tt b{font-weight:800;color:var(--navy)}

/* fit on every screen */
@container (max-width:520px){.cap{font-size:calc(var(--fs)*1.1)}.cap .ci{width:1.5rem;height:1.5rem}}
@media (max-width:700px){.rst .lb{display:none}.rst{padding:0}.top{padding:.3rem .5rem;gap:.3rem .5rem}}
@media (max-width:900px) and (min-height:521px){.top .ask{order:3;flex-basis:100%;font-size:calc(var(--fs)*1.3)}}
@media (max-aspect-ratio:1/1) and (min-height:521px){.card{max-height:50%;overflow-x:hidden;overflow-y:auto}}
@media (max-height:520px){.rst .lb{display:none}.rst{padding:0}.top{min-height:3rem;padding:.15rem .6rem;border-bottom-width:2px}.work{padding:.4rem .6rem .5rem;gap:.5rem}.top{flex-wrap:nowrap}.top .ask{order:0;flex:1 1 0;justify-content:flex-start;text-align:left;font-size:calc(var(--fs)*1.2)}}
@media (max-height:520px) and (min-width:560px){
  .work{flex-direction:row}
  .stage{flex:1.5 1 0}
  .card{flex:1 1 0;align-self:stretch;width:auto;overflow-x:hidden;overflow-y:auto;justify-content:center}
  .grp{justify-content:flex-start}.row{justify-content:flex-start}.bar .row{justify-content:flex-start}
}
@media (prefers-reduced-motion:reduce){.fbk.shake{animation:none}.btn{transition:none}}
`;

type Lang = 'en' | 'hi' | 'gu';
const normLang = (l: any): Lang => (l === 'hi' || l === 'gu' ? l : 'en');

/* ---------------------------------------------------------------- CSS: the page's rules, re-aimed at the mount box ---- */
const MQ_DEVICE = /prefers-|hover\s*:|pointer\s*:|print|forced-colors/;
function splitTop(s: string, sep: string): string[] {
  const out: string[] = [];
  let d = 0, q = '', cur = '';
  for (let i = 0; i < s.length; i++) {
    const c = s[i];
    if (q) { cur += c; if (c === '\\') { cur += s[++i] || ''; } else if (c === q) q = ''; continue; }
    if (c === '"' || c === "'") { q = c; cur += c; continue; }
    if (c === '(' || c === '[') d++; else if (c === ')' || c === ']') d--;
    if (c === sep && d === 0) { out.push(cur); cur = ''; } else cur += c;
  }
  out.push(cur);
  return out;
}
function units(txt: string): string {
  const keep: string[] = [];
  const hold = (m: string) => '\x01' + (keep.push(m) - 1) + '\x01';
  let t = txt.replace(/url\([^)]*\)|"(?:[^"\\]|\\.)*"|'(?:[^'\\]|\\.)*'/g, hold);
  t = t.replace(/(^|[^\w.#-])(-?(?:\d+\.?\d*|\.\d+))(rem|dvh|svh|lvh|vh|dvw|svw|lvw|vw|vmin|vmax)(?![\w-])/g, (m, pre, num, u) => {
    const ref = u === 'rem' ? 'var(--rem)' : u === 'vmin' ? 'min(var(--vh),var(--vw))' : u === 'vmax' ? 'max(var(--vh),var(--vw))' : /h$/.test(u) ? 'var(--vh)' : 'var(--vw)';
    return pre + 'calc(' + num + ' * ' + ref + ')';
  });
  return t.replace(/\x01(\d+)\x01/g, (m, i) => keep[+i]);
}
function mq2cq(cond: string): string {
  const parts = splitTop(cond, ',')
    .map((p) => p.trim().replace(/^(only\s+)?(screen|all)\s+and\s+/i, '').replace(/^(only\s+)?(screen|all)$/i, '').trim())
    .filter(Boolean)
    .map((p) => p.replace(/\((min|max)-aspect-ratio\s*:\s*([^)]+)\)/g, (m, mm, r) => '(aspect-ratio ' + (mm === 'min' ? '>=' : '<=') + ' ' + r.trim() + ')'));
  return parts.length === 1 ? parts[0] : parts.map((p) => '(' + p + ')').join(' or ');
}
function scopeSelectors(pre: string): string {
  const out: string[] = [];
  splitTop(pre, ',').forEach((raw) => {
    let s = raw.trim().replace(/#root\b/g, '#vapp');
    if (!s) return;
    if (s === '*') { out.push('#vtool', '#vtool *'); return; }
    if (s === 'body') { out.push('#vroot', '#vportal'); return; }
    let m = /^(html|:root)(?![\w-])([\s\S]*)$/.exec(s);
    if (m) { out.push('#vtool' + m[2]); return; }
    m = /^body(?![\w-])([\s\S]*)$/.exec(s);
    if (m) { out.push('#vroot' + m[1]); return; }
    out.push('#vtool ' + s);
  });
  return out.join(',');
}
function xform(src: string): string {
  let out = '', i = 0;
  const n = src.length;
  while (i < n) {
    let j = i, d = 0, q = '';
    for (; j < n; j++) {
      const c = src[j];
      if (q) { if (c === '\\') j++; else if (c === q) q = ''; continue; }
      if (c === '"' || c === "'") { q = c; continue; }
      if (c === '(') d++; else if (c === ')') d--;
      else if (d === 0 && (c === '{' || c === ';' || c === '}')) break;
    }
    if (j >= n) break;
    const pre = src.slice(i, j).trim();
    if (src[j] === ';') { i = j + 1; if (pre && !/^@(import|charset|namespace)/.test(pre)) out += pre + ';'; continue; }
    if (src[j] === '}') { i = j + 1; continue; }
    let k = j + 1, dd = 1;
    q = '';
    for (; k < n && dd > 0; k++) {
      const c = src[k];
      if (q) { if (c === '\\') k++; else if (c === q) q = ''; continue; }
      if (c === '"' || c === "'") { q = c; continue; }
      if (c === '{') dd++; else if (c === '}') dd--;
    }
    const body = src.slice(j + 1, k - 1);
    i = k;
    if (pre[0] === '@') {
      const m = /^@([\w-]+)\s*([\s\S]*)$/.exec(pre);
      const name = m[1].toLowerCase(), rest = m[2];
      if (name === 'media') out += MQ_DEVICE.test(rest) ? '@media ' + rest + '{' + xform(body) + '}' : '@container vroot ' + mq2cq(rest) + '{' + xform(body) + '}';
      else if (name === 'container' || name === 'supports' || name === 'layer') out += '@' + name + ' ' + rest + '{' + xform(body) + '}';
      else out += pre + '{' + units(body) + '}';
    } else {
      out += scopeSelectors(pre) + '{' + units(body) + '}';
    }
  }
  return out;
}
const cssFix = (src: string) => xform(String(src).replace(/\/\*[\s\S]*?\*\//g, ''));

/* ---------------------------------------------------------------- the markup: React draws these boxes and nothing inside them ---- */
const Stage = React.memo(function Stage() {
  return (
    <>
      <div id="vroot"><div id="vapp"></div></div>
      <div id="vportal"></div>
    </>
  );
});

const BOX_CSS = `
#vroot{position:absolute;inset:0;container-type:size;container-name:vroot;contain:layout;overflow:hidden}   /* contain:layout makes #vroot the containing block of the page's position:fixed .app */
#vapp{position:absolute;inset:0}
#vportal{position:static;width:0;height:0}
`;

function boot(__el: HTMLElement, __opts: { lang: Lang }) {
  const __RD = window.document;
  const __vroot = __el.querySelector('#vroot') as HTMLElement;
  const __vapp = __el.querySelector('#vapp') as HTMLElement;
  const __vportal = __el.querySelector('#vportal') as HTMLElement;
  const __off: Array<() => void> = [];
  const __sty: HTMLElement[] = [];
  const __tm = new Set<number>(), __iv = new Set<number>(), __raf = new Set<number>();
  const __post = (m: any) => { try { if (window.parent !== window) window.parent.postMessage(m, '*'); } catch (e) {} };
  const __wl = (t: string, f: any, o?: any) => { window.addEventListener(t, f, o); __off.push(() => window.removeEventListener(t, f, o)); };
  const __wr = (t: string, f: any, o?: any) => { window.removeEventListener(t, f, o); };
  const __dl = (t: string, f: any, o?: any) => { __RD.addEventListener(t, f, o); __off.push(() => __RD.removeEventListener(t, f, o)); };
  const __dr = (t: string, f: any, o?: any) => { __RD.removeEventListener(t, f, o); };
  const __addStyle = (txt: string) => {
    const s = __RD.createElement('style');
    s.textContent = cssFix(txt);
    __el.appendChild(s);
    __sty.push(s);
    return s;
  };
  // the box the page thinks of as "the window": --vh / --vw are 1% of it, --rem is the page's own root font size evaluated on it
  const __fit = () => {
    __el.style.setProperty('--vw', (Math.max(1, __vroot.clientWidth) / 100) + 'px');
    __el.style.setProperty('--vh', (Math.max(1, __vroot.clientHeight) / 100) + 'px');
    const fs = parseFloat(window.getComputedStyle(__el).fontSize);
    if (fs > 0) __el.style.setProperty('--rem', fs + 'px');
  };
  const __fakeHead = {
    append(...nodes: any[]) { nodes.forEach((n) => { if (n && n.tagName === 'STYLE') __addStyle(n.textContent || ''); }); },
    appendChild(n: any) { this.append(n); return n; },
  };
  const document: any = new Proxy(__RD, {
    get(t: any, p: any) {
      switch (p) {
        case 'getElementById': return (id: string) => (id === 'root' ? __vapp : __el.querySelector('[id="' + id + '"]'));
        case 'querySelector': return (s: string) => (s === 'body' || s === 'html' ? __vroot : __vroot.querySelector(s.replace(/#root\b/g, '#vapp')));
        case 'querySelectorAll': return (s: string) => __vroot.querySelectorAll(s.replace(/#root\b/g, '#vapp'));
        case 'body': return __vportal;
        case 'head': return __fakeHead;
        case 'documentElement': return __vroot;
        case 'title': return '';
        case 'addEventListener': return __dl;
        case 'removeEventListener': return __dr;
        default: { const v = t[p]; return typeof v === 'function' ? v.bind(t) : v; }
      }
    },
    set(t: any, p: any, v: any) { if (p !== 'title') t[p] = v; return true; },
  });
  const setTimeout = (f: any, ms?: number, ...a: any[]) => { const id = window.setTimeout(() => { __tm.delete(id); f(...a); }, ms); __tm.add(id); return id; };
  const setInterval = (f: any, ms?: number) => { const id = window.setInterval(f, ms); __iv.add(id); return id; };
  const requestAnimationFrame = (f: any) => { const id = window.requestAnimationFrame((t) => { __raf.delete(id); f(t); }); __raf.add(id); return id; };
  const location = { search: '?lang=' + __opts.lang };   // the page reads ?lang= once, at start

  __addStyle(BOX_CSS);
  __addStyle(RESET_CSS);
  __fit();   // the page has its size BEFORE its script measures anything

  // ---- the page's script, verbatim apart from window.add/removeEventListener -> __wl/__wr and three constructors the CV can shadow ----
/* Class 5 ch5 common frame — SHARED, read-only for a tool author. Globals for a tool:
   $, h(tag,attrs,...kids), fmt(n) (Indian commas), shuffle, L(en,hi,gu), IMG, FX, Frame.
   NO SVG anywhere (user rule 2026-11-17): every depictive object is a real Gemini photo from images/; digits, tick marks, bars, arcs and arrows are HTML/CSS/<canvas>.
   A tool calls ONCE:  Frame.run({title, stage(el), chrome(), restart(), endCard()})
     title      L(...)   - page title only (the top bar shows the QUESTION, never the tool name)
     stage(el)  paints the picture area `el` (a container: use cqw/cqh/cqmin). Called on start, Restart, language switch and Frame.paint().
                You may also patch your own nodes in place (animations) and just call Frame.refresh().
     chrome()   returns what the top bar + card show NOW (pure function of your state):
                {ask: L|string,                                  the question / instruction (top bar)
                 fb: {kind:'ok'|'no'|'info', txt:string, shake?:true} | null,    the feedback strip (say what changed and WHY; never just "Correct")
                 groups: [ [btn,...] | {gl:L, items:[btn,...]} , ...],           the button row; Hint / Reset / primary (Swap -> Next -> Finish)
                 dots:  [{label:L|string, on, done, onclick, g2?}, ...] }        step dots, bottom-left of the card (opening, activities, star challenge)
                btn = {k:'data-k id', t:L|string, cls:'pri'|'go'|'sel'|'right'|'wrong'|'', dis:bool, on:fn}
     restart()  put ALL your state back to the very start (the frame then repaints)
     endCard()  {remember:[L,...], think:L}  -> the end card ("Well done!", Remember, Think and talk, Start again)
   Rules: texts are L(en,hi,gu) objects, shown with tr(o) / t$(o,{x:1}) (a {x} placeholder). Digits stay Latin. No raw setInterval/setTimeout for anything that
   outlives a repaint: use FX.every / FX.after (auto-cleaned). Pulses are BOUNDED (FX.pulse = 3 beats); a settled tool writes nothing to the DOM. */
const $=(s,r=document)=>r.querySelector(s);
function h(tag,attrs,...kids){
  const el=document.createElement(tag);
  if(attrs)for(const k in attrs){const v=attrs[k];if(v==null||v===false)continue;
    if(k==='class')el.className=v;else if(k==='style')el.style.cssText=v;else if(k==='html')el.innerHTML=v;
    else if(k.startsWith('on'))el.addEventListener(k.slice(2),v);else el.setAttribute(k,v===true?'':v);}
  for(const c of kids.flat(9)){if(c==null||c===false)continue;el.append(c.nodeType?c:document.createTextNode(c));}
  return el;
}
const fmt=n=>Number(n).toLocaleString('en-IN');
const shuffle=a=>{a=a.slice();for(let i=a.length-1;i>0;i--){const j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]];}return a;};
const L=(en,hi,gu)=>({en,hi,gu});
const RED=matchMedia('(prefers-reduced-motion: reduce)').matches;
const FX={
  _live:[],
  stopAll(){FX._live.splice(0).forEach(f=>{try{f();}catch(e){}});},
  every(fn,ms){const id=setInterval(fn,ms);FX._live.push(()=>clearInterval(id));return id;},
  after(fn,ms){const id=setTimeout(fn,ms);FX._live.push(()=>clearTimeout(id));return id;},
  img(key,o={}){return h('img',{src:IMG[key],alt:o.alt||'',draggable:'false',class:o.cls||'',style:o.style||''});},
  /* a bounded attention beat (3 pulses / glows, then the class is removed). cls = 'pulse' | 'glow' | 'bounce' */
  beat(el,cls='pulse'){if(!el)return;el.classList.remove(cls);void el.offsetWidth;el.classList.add(cls);
    const off=()=>{el.classList.remove(cls);el.removeEventListener('animationend',off);};el.addEventListener('animationend',off);setTimeout(off,3000);},
  pulse(el){FX.beat(el,'pulse');},
  glow(el){FX.beat(el,'glow');},
  /* a "+1" that floats up and fades; host = a position:relative/absolute container, x/y in px inside it */
  float(host,txt,x,y,color){const e=h('span',{class:'flt',style:`left:${x}px;top:${y}px;color:${color||'#17325B'}`},txt);host.append(e);setTimeout(()=>e.remove(),1200);},
  confetti(host,n=28){
    const cols=['#e3812b','#2f8aa0','#f3b35f','#2f7d4a','#7a5bbf','#e5566b'];
    for(let i=0;i<n;i++){const c=h('i',{class:'conf',style:`left:50%;top:40%;background:${cols[i%cols.length]};--dx:${(Math.random()-.5)*70}cqw;--dy:${(Math.random()*40+10)}cqh;--rot:${Math.random()*720}deg`});
      host.append(c);setTimeout(()=>c.remove(),1400);}
  }
};
/* sound: the SAME effects + on/off toggle as the Chikki Share tool (WebAudio tones, no files, no network). The first tap unlocks the audio context. */
const SND={on:true};let actx=null,lastAt=0,lastKey='',lastBig=0,QUIET=false;
function ac(){
  if(!SND.on)return null;
  if(!actx){const AC=window.AudioContext||window.webkitAudioContext;if(AC){try{actx=new AC();}catch(e){actx=null;}}}
  if(actx&&actx.state==='suspended'){try{actx.resume();}catch(e){}}
  return actx;
}
function blip(f,at,dur,type,gain){
  const a=ac();if(!a)return;const o=a.createOscillator(),g=a.createGain();
  o.type=type||'triangle';o.frequency.value=f;
  g.gain.setValueAtTime(0.0001,a.currentTime+at);g.gain.exponentialRampToValueAtTime(gain||0.14,a.currentTime+at+0.012);
  g.gain.exponentialRampToValueAtTime(0.0001,a.currentTime+at+dur);o.connect(g);g.connect(a.destination);o.start(a.currentTime+at);o.stop(a.currentTime+at+dur+0.02);
}
const SFX={
  ok(){[659.25,880,1174.66].forEach((f,i)=>blip(f,i*0.075,0.2));blip(1567.98,0.16,0.18,'sine',0.09);},
  miss(){
    const a=ac();if(!a)return;
    [[392,330],[294,233]].forEach((pr,i)=>{
      const o=a.createOscillator(),g=a.createGain(),t0=a.currentTime+i*0.13;o.type='sine';
      o.frequency.setValueAtTime(pr[0],t0);o.frequency.exponentialRampToValueAtTime(pr[1],t0+0.16);
      g.gain.setValueAtTime(0.0001,t0);g.gain.exponentialRampToValueAtTime(0.11,t0+0.02);g.gain.exponentialRampToValueAtTime(0.0001,t0+0.2);
      o.connect(g);g.connect(a.destination);o.start(t0);o.stop(t0+0.24);
    });
  },
  tick(){blip(880,0,0.08,'sine',0.06);},
  pop(){blip(620,0,0.07,'triangle',0.08);blip(930,0.05,0.08,'triangle',0.06);},
  win(){[523.25,659.25,783.99,1046.5].forEach((f,i)=>blip(f,i*0.13,0.26));[1318.51,1567.98].forEach((f,i)=>blip(f,0.52+i*0.13,0.3,'sine',0.1));}
};
/* one cue per action: the same cue twice inside 150 ms is dropped (a step that is both "right" and "finished"), and a tick never talks over a right/wrong/win cue */
const sfx={};
Object.keys(SFX).forEach(k=>{sfx[k]=()=>{
  const n=performance.now();
  if(k===lastKey&&n-lastAt<150)return;
  if(k==='tick'&&n-lastBig<250)return;
  lastKey=k;lastAt=n;if(k==='ok'||k==='miss'||k==='win')lastBig=n;
  try{SFX[k]();}catch(e){}
};});
document.addEventListener('visibilitychange',()=>{if(document.hidden&&actx&&actx.state==='running')actx.suspend();});
document.addEventListener('click',e=>{const b=e.target.closest&&e.target.closest('button');if(b&&b.dataset.k!=='sn')sfx.tick();});
const UI={
  lng:L('Language','भाषा','ભાષા'),rs:L('Restart','फिर से शुरू','ફરી શરૂ'),fin:L('Finish','पूरा करें','પૂર્ણ કરો'),well:L('Well done!','शाबाश!','શાબાશ!'),
  next:L('Next →','आगे →','આગળ →'),hint:L('Hint','संकेत','સંકેત'),reset:L('Reset','दोबारा','ફરી'),restart:L('Start again','फिर से शुरू करें','ફરી શરૂ કરો'),
  hn:L('Hint {i} of {n}: ','संकेत {i}/{n}: ','સંકેત {i}/{n}: '),think:L('Think and talk','सोचें और बात करें','વિચારો અને વાત કરો'),
  remember:L('Remember','याद रखें','યાદ રાખો'),
  snd:L('Sound','आवाज़','અવાજ'),sndOn:L('Sound on','आवाज़ चालू','અવાજ ચાલુ'),sndOff:L('Sound off','आवाज़ बंद','અવાજ બંધ')
};
const Frame=(()=>{
  const S={lang:'en',end:false};
  {const q=new URLSearchParams(location.search).get('lang');if(q==='hi'||q==='gu')S.lang=q;}
  let cfg=null,root,topEl,workEl,stageEl,cardEl;
  const tr=o=>o==null?'':typeof o==='string'?o:(o[S.lang]||o.en);
  const t$=(o,v)=>{let s=tr(o);if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s;};
  const css=txt=>document.head.append(h('style',null,txt));
  const btn=b=>h('button',{type:'button','data-k':b.k,class:'btn'+(b.cls?' '+b.cls:''),disabled:b.dis?true:null,'aria-pressed':b.pressed==null?null:String(!!b.pressed),'aria-label':b.aria?tr(b.aria):null,onclick:b.on},tr(b.t));
  const hintBtn=on=>({k:'hn',t:UI.hint,on});
  const resetBtn=(on,dis)=>({k:'re',t:UI.reset,on,dis});
  const hintMsg=(i,n,txt)=>({kind:'info',txt:t$(UI.hn,{i,n})+tr(txt)});
  const plate=(key,pos)=>h('div',{class:'plate',style:`background-image:url("${IMG[key]}");`+(pos?`background-position:${pos};`:'')});
  const chips=list=>h('div',{class:'caps'},list.map(c=>h('div',{class:'cap'+(c.ok?' ok':'')},h('span',{class:'ci','aria-hidden':'true'},c.ok?'✓':'○'),h('span',null,tr(c.t)))));
  function build(){
    root=document.getElementById('root');
    topEl=h('header',{class:'top'});workEl=h('main',{class:'work'});stageEl=h('div',{class:'stage'});cardEl=h('section',{class:'card'});
    workEl.append(stageEl,cardEl);root.replaceChildren(h('div',{class:'app'},topEl,workEl));
  }
  function restart(){S.end=false;FX.stopAll();cfg.restart();workEl.className='work';workEl.replaceChildren(stageEl,cardEl);paint();}
  function setLang(l){S.lang=l;paint();}
  function toggleSound(){SND.on=!SND.on;if(SND.on)sfx.tick();refresh();}
  function refresh(){
    const fk=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.k;
    document.documentElement.lang=S.lang;document.title=tr(cfg.title);
    const sp=S.end?{ask:''}:cfg.chrome();
    topEl.replaceChildren(h('div',{class:'ttl'},tr(cfg.title)),h('p',{class:'ask'},tr(sp.ask)),
      h('div',{class:'lang',role:'group','aria-label':tr(UI.lng)},[['en','EN'],['hi','हिं'],['gu','ગુ']].map(([l,n])=>h('button',{type:'button','data-k':'l'+l,'aria-pressed':String(S.lang===l),onclick:()=>setLang(l)},n))),
      h('button',{type:'button','data-k':'sn',class:'rst snd'+(SND.on?'':' off'),'aria-pressed':String(SND.on),title:tr(SND.on?UI.sndOn:UI.sndOff),'aria-label':tr(UI.snd),onclick:toggleSound},h('span',{class:'ic','aria-hidden':'true'},'♫')),
      h('button',{type:'button','data-k':'rs',class:'rst',onclick:restart,title:tr(UI.rs),'aria-label':tr(UI.rs)},h('span',{class:'ic','aria-hidden':'true'},'↺'),h('span',{class:'lb'},tr(UI.rs))));
    fitAsk();
    if(S.end){
      const e=cfg.endCard();workEl.className='work end';
      workEl.replaceChildren(h('section',{class:'endc',role:'status'},h('h2',null,tr(UI.well)),
        h('ul',{class:'rc'},e.remember.map(r=>h('li',null,tr(r)))),
        h('div',{class:'tt'},h('b',null,tr(UI.think)),h('span',null,tr(e.think))),
        h('button',{type:'button','data-k':'sa',class:'btn pri',onclick:restart},'↺ '+tr(UI.restart))));
      const b=$('[data-k="sa"]');if(b)b.focus({preventScroll:true});return;
    }
    const v=sp.fb&&!sp.fb.idle?sp.fb:null;
    const fb=v?h('div',{class:'fbk '+v.kind+(v.kind==='no'&&v.shake?' shake':''),role:'status','aria-live':'polite'},
      h('span',{class:'ic','aria-hidden':'true'},v.kind==='ok'?'✓':v.kind==='info'?'i':'!'),h('span',null,v.txt)):null;
    const row=h('div',{class:'row'},(sp.groups||[]).map(g=>{const items=Array.isArray(g)?g:g.items;
      return h('div',{class:'grp'},!Array.isArray(g)&&g.gl?h('span',{class:'gl'},tr(g.gl)):null,items.filter(Boolean).map(btn));}));
    const dots=h('nav',{class:'dots',role:'group','aria-label':tr(sp.dotsLabel||'Steps')},(sp.dots||[]).map(d=>
      h('button',{type:'button','data-k':d.k,class:'dot'+(d.on?' on':'')+(d.done?' done':'')+(d.g2?' g2':''),'aria-label':tr(d.label)+(d.done?' ✓':''),'aria-current':d.on?'step':null,title:tr(d.label),onclick:d.onclick},h('i',{'aria-hidden':'true'}))));
    cardEl.replaceChildren(...[fb,h('div',{class:'bar'},dots,row)].filter(Boolean));
    if(fk){const e=document.querySelector('[data-k="'+fk+'"]');if(e&&!e.disabled)e.focus({preventScroll:true});}
  }
  /* the question: full reference size when it fits on 2 lines, else a step smaller (never under 14px); the controls share its row */
  function fitAsk(){
    const el=topEl&&topEl.querySelector('.ask');if(!el||!el.textContent)return;
    el.style.fontSize='';
    const lines=()=>{const r=document.createRange();r.selectNodeContents(el);return new window.Set([...r.getClientRects()].filter(q=>q.width>1).map(q=>Math.round(q.top/4))).size;};
    if(lines()<=2)return;
    const base=parseFloat(getComputedStyle(el).fontSize);
    for(const k of [.9,.8,.72]){el.style.fontSize=Math.max(14,base*k)+'px';if(lines()<=2)return;}
  }
  __wl('resize',()=>fitAsk());
  function paint(){if(!S.end){stageEl.replaceChildren();cfg.stage(stageEl);}refresh();}
  function finish(){S.end=true;FX.stopAll();sfx.win();refresh();}
  function run(c){cfg=c;build();paint();}
  return {S,tr,t$,css,btn,hintBtn,resetBtn,hintMsg,plate,chips,run,refresh,paint,finish,setLang,get stage(){return stageEl;}};
})();
const tr=Frame.tr,t$=Frame.t$;
/* frame amendments (docs/chahit/FRAME_AMENDMENTS.css) */
Frame.css(`/* FRAME AMENDMENTS to the approved Kilometre Track frame (docs/chahit/MASTER_TOOL_UI_GUIDELINES.md section 7.1).
   Appended to EVERY new tool through Frame.css (the class5_ch8_weight_kit build.py does it; a new kit must too). The reference HTML itself is NOT edited.
   Add later amendments below as A2, A3 ... and list them in section 7.1. */

/* A1 (2026-11-23, user): the top-bar controls (language pill, sound, Restart) use SMALL text. Frame value: calc(var(--fs)*1); icon calc(var(--fs)*1.2).
   12px on a phone, ~17.8px at 1366x768, ~25px on the smartboard. Hit areas stay >= 44px; order, labels and behaviour are unchanged. */
.lang button,.rst{font-size:max(12px,calc(var(--fs)*.65))}
.rst .ic{font-size:max(14px,calc(var(--fs)*.9))}
`);
/* K13 - shared engine of the class 5 ch13 tools (a snapshot of the ch8 engine _k8.js, renamed K8->K13 / k8-->k13-; the Frame is already loaded above this, in the same single script). A kind may set auto:true = it finishes itself (no Check button, guideline 9.3 "a step that checks itself shows no Check"); it then calls finishPart() itself.
   Ported from the checked pieces of tools/gram_line.js (8.3, left untouched): steps with sub-part pills, the `need` rule, typed boxes with place-value digits, the number pad + keyboard,
   option buttons, the 3-rung hint ladder, the idle strip, and the short-stage layout rules. A tool = its data + its own kinds/pictures + one K13init(...) call:
     steps = [{id, dot:L, chip:L, q:L, plate?:key, need?:n, star?:1, pill:[..], parts:[part,..]}]
     part  = {k:'form'|'choice'|<your kind>, q?:L, v?:{vars}|fn(st), h:[L,L,L], done:L|fn, vis?:name, f?:{boxes,lines}, opts?:[..], miss?}
     KINDS[k] = {init(p), view(p,st)->{vis,ans,cls}, can(p,st), check(p,st), hints?(p,st), hint3?(p,st), how?(p,st), ask?(p,st), chip?(p,st), done?(p,st), reset?(p,st)}
     VIS[name] = {el(p,st), fit?(p,st)}  (a picture / canvas shown above the answer area)
   A form: boxes {id:{ans, pv?:1 (three place-value cells, leading zeros), opt?:[{id,t}] (inline choice)}}, lines [[ 'text' | L | {b:id}, ...], ...].
   Rules kept from the user: no hint / how-to text before Hint is pressed (idle strip), digits stay Latin, every answer computed from the numbers, nothing drawn at rest. */
const $$=(s,r=document)=>[...r.querySelectorAll(s)];
const fm=n=>fmt(n),p3=n=>String(n).padStart(3,'0');
const wkg=(k,g)=>k?(g?k+' kg '+g+' g':k+' kg'):g+' g';                                      /* 0 kg 750 g -> "750 g" */
const txt=(t,v)=>t==null?'':typeof t==='string'?t:typeof t==='function'?t(v):t$(t,v||{});
const UK={
 check:L('Check','जाँचें','તપાસો'),pad:L('Number pad','अंक पैड','અંક પૅડ'),del:L('Delete','मिटाएँ','ભૂંસો'),nextBox:L('Next box','अगला खाना','આગલું ખાનું'),
 hundreds:L('hundreds','सैकड़े','સેંકડા'),tens:L('tens','दहाई','દશક'),ones:L('ones','इकाई','એકમ'),dots:L('Steps','चरण','પગલાં'),
 cnt:L('{n} of {m} done','{m} में से {n} पूरे','{m} માંથી {n} પૂરા'),cDone:L('Done','पूरा हुआ','પૂરું થયું'),
 hdone:L('This one is finished. Press Next.','यह पूरा हो गया। आगे दबाएँ।','આ પૂરું થયું. આગળ દબાવો.'),
 fillSome:L('{n} of {m} are right. Check the red ones.','{m} में से {n} सही हैं। लाल वाले जाँचें।','{m} માંથી {n} સાચા છે. લાલ વાળા તપાસો.'),
 fillNone:L('None is right yet. Check the red boxes.','अभी कोई सही नहीं है। लाल खाने जाँचें।','હજી કોઈ સાચું નથી. લાલ ખાના તપાસો.'),
 howF:L('Tap a box, type its number, then press Check.','एक खाना छुएँ, संख्या लिखें, फिर जाँचें दबाएँ।','એક ખાનું અડો, સંખ્યા લખો, પછી તપાસો દબાવો.'),
 howA:L('Tap an answer, then press Check.','एक उत्तर छुएँ, फिर जाँचें दबाएँ।','એક જવાબ અડો, પછી તપાસો દબાવો.')
};
const KINDS={},VIS={};
const S={si:0,pi:0,pd:[],ps:{},hl:0,fb:null,busy:0,bad:{}};
let STEPS=[],CFG={},TOK=0,RO=null,ACT=null,VFIT=null;
const key=()=>S.si+'.'+S.pi,cur=()=>STEPS[S.si],P=()=>cur().parts[S.pi],isDone=()=>S.pd[S.si][S.pi],KD=p=>KINDS[p.k];
const pst=()=>S.ps[key()]||(S.ps[key()]=(KD(P()).init?KD(P()).init(P()):{}));
const vv=(p,st)=>typeof p.v==='function'?p.v(st||pst()):(p.v||{});
const stepDone=i=>{const s=STEPS[i];return s.need?S.pd[i].filter(Boolean).length>=s.need:S.pd[i].every(Boolean);};
const FB=(kind,f,shake,idle)=>{if(shake)sfx.miss();else if(kind==='ok'&&!QUIET)sfx.ok();return {kind,f,shake:!!shake,idle:!!idle};};
const HM=(i,n,f)=>({kind:'info',f:()=>t$(UI.hn,{i,n})+f()});
function initFb(){S.fb=FB('info',()=>'',0,1);}                       /* idle: the strip is NOT drawn on load / Reset / Restart; the first Hint adds the how-to line (guideline 8.2, 16.3) */
/* bounded animation: FX.every is cleared by FX.stopAll (part change / Reset / Restart); reduced motion jumps straight to the end state */
function tween(ms,fn,done){if(RED||!ms){fn(1);if(done)done();return;}const t0=performance.now();const id=FX.every(()=>{const t=Math.min(1,(performance.now()-t0)/ms);fn(t);if(t>=1){clearInterval(id);if(done)done();}},30);}
function freshAll(){Object.assign(S,{si:0,pi:0,pd:STEPS.map(s=>s.parts.map(()=>false)),ps:{},hl:0,busy:0,bad:{}});}
function nextOpen(){const s=cur();if(!stepDone(S.si))for(let k=S.pi+1;k<s.parts.length;k++)if(!S.pd[S.si][k])return [S.si,k];for(let j=1;j<=STEPS.length;j++){const i=(S.si+j)%STEPS.length;if(!stepDone(i)){return [i,S.pd[i].indexOf(false)];}}return null;}
function loadPart(i,p){TOK++;FX.stopAll();S.si=i;S.pi=p;S.hl=0;S.bad={};S.busy=0;ACT=null;
  if(S.pd[i][p]){QUIET=true;S.fb=FB('ok',doneText);QUIET=false;}else initFb();Frame.paint();}
function loadStep(i){const k=S.pd[i].indexOf(false);loadPart(i,k<0?0:k);}
function restart(){freshAll();TOK++;ACT=null;initFb();}
function reset(){if(S.busy)return;const p=P(),st=S.ps[key()];TOK++;FX.stopAll();S.pd[S.si][S.pi]=false;S.hl=0;S.bad={};ACT=null;if(st&&KD(p).reset)KD(p).reset(p,st);delete S.ps[key()];initFb();Frame.paint();}
function advance(){const n=nextOpen();if(n)loadPart(n[0],n[1]);else finishAll();}
function finishAll(){Frame.finish();FX.after(()=>FX.confetti($('.app'),44),120);}
function tick(){const st=Frame.stage,b=$('.k13-bot',st)||$('.k13-vis',st);if(!b)return;const a=st.getBoundingClientRect(),r=b.getBoundingClientRect();FX.float(st,'✓',r.right-a.left-56,Math.max(8,r.top-a.top-30),'#1E8E4E');}
function doneText(){const p=P(),kd=KD(p),st=pst();return txt(kd.done?kd.done(p,st):p.done,vv(p,st));}
function finishPart(){
  const i=S.si,k=S.pi;S.pd[i][k]=true;S.hl=0;S.bad={};S.fb=FB('ok',doneText);Frame.paint();
  FX.beat($('.caps .cap',Frame.stage),'bounce');const kd=KD(P());if(kd.cheer)kd.cheer(P(),pst());tick();
  if(stepDone(i)){FX.beat($('.dot.on i'),'bounce');if(!RED)FX.confetti(Frame.stage,16);}
  FX.after(()=>FX.pulse($('[data-k="nx"],[data-k="fin"]')),700);
}
/* ---------- typed boxes ---------- */
const ords=def=>def.order||(def.order=def.lines.flat().filter(t=>t&&t.b).map(t=>t.b));
const numIds=def=>ords(def).filter(id=>!def.boxes[id].opt);
const blen=b=>b.pv?3:String(b.ans).length;
const hasNum=def=>numIds(def).length>0;
function mkForm(def){const v={};ords(def).forEach(id=>{v[id]='';});return {v,sel:numIds(def)[0]||null};}
function fType(def,f,d){const b=def.boxes[f.sel];if(!b)return false;const n=blen(b);let c=f.v[f.sel];c=f.fresh||c.length>=n?d:(c==='0'&&!b.pv?d:c+d);f.fresh=0;f.v[f.sel]=c;   /* fresh = a box just tapped / moved to: the first digit REPLACES what was there (lead fix 2026-11-24, from _k12) */
  if(c.length>=n){const ids=numIds(def),i=ids.indexOf(f.sel);if(i<ids.length-1){f.sel=ids[i+1];f.fresh=1;}}return true;}
function fBack(def,f){const ids=numIds(def);const c=f.v[f.sel];if(c){f.v[f.sel]=c.slice(0,-1);return;}const i=ids.indexOf(f.sel);if(i>0){f.sel=ids[i-1];f.v[f.sel]=f.v[f.sel].slice(0,-1);}}
function fNext(def,f){const ids=numIds(def),i=ids.indexOf(f.sel);f.sel=ids[(i+1)%ids.length];f.fresh=1;}
const okOf=(b,v)=>b.opt?v===String(b.ans):b.pv?v===p3(b.ans):(v!==''&&+v===b.ans);
function fGrade(def,f){const bad={};let n=0;const ids=ords(def);ids.forEach(id=>{if(okOf(def.boxes[id],f.v[id]))n++;else bad[id]=1;});return {bad,n,m:ids.length};}
const fReady=(def,f)=>ords(def).every(id=>{const b=def.boxes[id],v=f.v[id];return b.opt?v!=='':b.pv?v.length===3:v!=='';});
function fFill(def,f){const g=fGrade(def,f),id=ords(def).find(i=>g.bad[i]);if(!id)return;const b=def.boxes[id];f.v[id]=b.opt?String(b.ans):b.pv?p3(b.ans):String(b.ans);if(!b.opt)f.sel=id;}
function pickBox(def,f,id){if(S.busy||isDone())return;f.sel=id;f.fresh=1;Frame.paint();}
function boxEl(def,f,id,o){
  const b=def.boxes[id],dn=!!o.done,off=!!o.off;
  if(b.opt)return h('span',{class:'k13-og',role:'group'},b.opt.map(op=>{const on=f.v[id]===String(op.id);
    return h('button',{type:'button','data-k':'o'+id+'_'+op.id,class:'btn k13-opt'+(dn&&String(op.id)===String(b.ans)?' right':S.bad[id]&&on?' wrong':on?' sel':''),'aria-pressed':String(on),disabled:dn||off?true:null,
      onclick:()=>{if(S.busy||isDone())return;f.v[id]=String(op.id);delete S.bad[id];Frame.paint();}},txt(op.t));}));
  const sel=!dn&&!off&&f.sel===id,show=dn?(b.pv?p3(b.ans):String(b.ans)):f.v[id],cls='k13-box'+(sel?' sel':'')+(dn?' ok':'')+(S.bad[id]&&!dn?' wrong':'');
  if(b.pv)return h('span',{class:'k13-tl',role:'group'},[0,1,2].map(i=>h('button',{type:'button','data-k':'b'+id+i,class:cls+(sel&&i===Math.min(f.v[id].length,2)?' cur':''),disabled:dn||off?true:null,
    'aria-label':tr([UK.hundreds,UK.tens,UK.ones][i]),onclick:()=>pickBox(def,f,id)},show[i]||'')));
  return h('button',{type:'button','data-k':'b'+id,class:cls,disabled:dn||off?true:null,onclick:()=>pickBox(def,f,id)},show);
}
function formEl(def,f,o){o=o||{};if(!o.done&&!o.off&&hasNum(def))ACT={def,f};
  return h('div',{class:'k13-form'},def.lines.map(line=>h('div',{class:'k13-ln'},line.map(t=>t&&t.b?boxEl(def,f,t.b,o):h('span',{class:'k13-tx'},typeof t==='string'?t:tr(t))))));}
function typeDigit(d){if(S.busy||isDone()||!ACT)return;if(fType(ACT.def,ACT.f,d))Frame.paint();}
function back(){if(S.busy||isDone()||!ACT)return;fBack(ACT.def,ACT.f);Frame.paint();}
function okKey(){if(S.busy||isDone()||!ACT)return;fNext(ACT.def,ACT.f);Frame.paint();}
function padEl(def){
  const keys=['1','2','3','4','5','6','7','8','9','0','x','ok'];
  return h('div',{class:'k13-pad',role:'group','aria-label':tr(UK.pad)},keys.map(k=>k==='x'?h('button',{type:'button','data-k':'kx',class:'k13-key del','aria-label':tr(UK.del),onclick:back},'⌫'):
    k==='ok'?h('button',{type:'button','data-k':'ko',class:'k13-key ok','aria-label':tr(UK.nextBox),disabled:def&&numIds(def).length<2?true:null,onclick:okKey},'→'):
    h('button',{type:'button','data-k':'k'+k,class:'k13-key',onclick:()=>typeDigit(k)},k)));
}
/* ---------- the two generic kinds ---------- */
const visOf=(p,st)=>{const n=p.vis;if(!n)return null;const v=typeof n==='function'?{el:n}:VIS[n];if(v.fit)VFIT=()=>v.fit(p,st);return v.el(p,st);};
KINDS.form={
  init:p=>({f:mkForm(p.f)}),
  view:(p,st)=>{const dn=isDone();return {vis:visOf(p,st),ans:h('div',{class:'k13-ans'},formEl(p.f,st.f,{done:dn}),hasNum(p.f)?padEl(p.f):null)};},
  can:(p,st)=>!isDone()&&fReady(p.f,st.f),
  check:(p,st)=>{const g=fGrade(p.f,st.f);if(g.n===g.m)return finishPart();S.bad=g.bad;
    S.fb=FB('no',()=>p.miss?txt(p.miss(g,st),vv(p,st)):g.n?t$(UK.fillSome,{n:g.n,m:g.m}):tr(UK.fillNone),1);Frame.paint();},
  hint3:(p,st)=>{fFill(p.f,st.f);return 1;},
  how:()=>UK.howF
};
KINDS.choice={
  init:p=>({ord:p.shuffle===false?p.opts.map(o=>String(o.id)):shuffle(p.opts.map(o=>String(o.id))),pick:null}),
  view:(p,st)=>({vis:visOf(p,st),ans:h('div',{class:'k13-ans k13-opts'+(p.col?' col':'')},st.ord.map(id=>{const o=p.opts.find(x=>String(x.id)===id),dn=isDone();
    return h('button',{type:'button','data-k':'o'+id,class:'btn k13-opt'+(dn&&o.ok?' right':S.bad[id]?' wrong':st.pick===id?' sel':''),'aria-pressed':String(st.pick===id),disabled:dn?true:null,
      onclick:()=>{if(S.busy||isDone())return;st.pick=id;S.bad={};Frame.paint();FX.beat($('.k13-opt.sel',Frame.stage),'bounce');}},txt(o.t,vv(p,st)));}))}),
  can:(p,st)=>!isDone()&&st.pick!=null,
  check:(p,st)=>{const o=p.opts.find(x=>String(x.id)===st.pick);if(o.ok)return finishPart();S.bad={[st.pick]:1};S.fb=FB('no',()=>txt(o.miss||p.miss,vv(p,st)),1);Frame.paint();},
  how:()=>UK.howA
};
/* ---------- stage ---------- */
const chipText=(p,st)=>isDone()?tr(UK.cDone):(KD(p).chip?txt(KD(p).chip(p,st),vv(p,st)):tr(cur().chip));
function pillsEl(){
  /* a step with `split:[[0],[1],[2,3]]` shows one dot per group (unrelated questions); sub-tabs then appear only for a group of two or more */
  const s=cur(),ix=(s.split&&s.split.find(g=>g.includes(S.pi)))||s.parts.map((_,j)=>j);if(ix.length<2)return null;
  return h('div',{class:'k13-pls',role:'group','aria-label':tr(s.dot)},ix.map((j,n)=>{
    const dn=S.pd[S.si][j],on=j===S.pi,lock=n>0&&!S.pd[S.si][ix[n-1]]&&!dn&&!s.need;
    return h('button',{type:'button','data-k':'p'+j,class:'btn k13-pl'+(on?' pri':dn?' right':''),disabled:lock?true:null,'aria-current':on?'step':null,onclick:()=>{if(!S.busy&&!lock&&j!==S.pi)loadPart(S.si,j);}},(dn?'✓ ':'')+txt(s.pill[j]));}));
}
function paintStage(el){
  const p=P(),kd=KD(p),st=pst(),s=cur();ACT=null;VFIT=null;
  const v=kd.view(p,st)||{},cnt=s.need>1?S.pd[S.si].filter(Boolean).length:null,pl=pillsEl();
  el.append(Frame.plate(s.plate||CFG.plate),h('div',{class:'k13-w pk13-'+p.k+(v.cls?' '+v.cls:'')+(pl||s.split?' haspl':'')},
    h('div',{class:'k13-top'},Frame.chips([{t:chipText(p,st),ok:isDone()}]),cnt!=null?h('div',{class:'k13-cnt'},t$(UK.cnt,{n:Math.min(cnt,s.need),m:s.need})):null,pl),
    v.vis||null,v.ans?h('div',{class:'k13-bot'},v.ans):null));
  fit();
  if(!RO&&window.ResizeObserver){RO=new ResizeObserver(()=>fit());RO.observe(Frame.stage);}
}
function fit(){if(VFIT)VFIT();}
function check(){const p=P(),kd=KD(p),st=pst();if(S.busy||!(kd.can&&kd.can(p,st)))return;kd.check(p,st);}
function hint(){
  if(S.busy)return;
  if(isDone()){S.fb=FB('info',()=>tr(UK.hdone));return Frame.refresh();}
  const p=P(),kd=KD(p),st=pst(),n=3,k=S.hl=Math.min(S.hl+1,n),hs=kd.hints?kd.hints(p,st):p.h;
  let acted=0;if(k===3&&kd.hint3)acted=kd.hint3(p,st);
  S.fb=HM(k,n,()=>txt(hs[k-1],vv(p,st))+(k===1?' '+tr(kd.how?kd.how(p,st):UK.howA):''));
  if(acted)Frame.paint();else Frame.refresh();
  if(k===2&&kd.glow)FX.after(()=>FX.glow($(kd.glow(p,st),Frame.stage)),60);
}
function chrome(){
  const p=P(),kd=KD(p),st=pst(),dn=isDone();
  const dots=STEPS.flatMap((s,k)=>(s.split||[null]).map((g,n)=>({k:n?'d'+k+'_'+n:'d'+k,label:g?txt(s.dot)+' · '+txt(s.pill[g[0]]):s.dot,on:k===S.si&&(!g||g.includes(S.pi)),done:g?g.every(j=>S.pd[k][j]):stepDone(k),g2:!!s.star&&!n,
    onclick:()=>{if(S.busy)return;if(!g)return loadStep(k);const j=g.find(j=>!S.pd[k][j]);loadPart(k,j==null?g[0]:j);}})));
  const groups=[[Frame.hintBtn(hint),Frame.resetBtn(reset,S.busy)]],prim=[];
  if(dn)prim.push(nextOpen()?{k:'nx',t:UI.next,cls:'pri',on:advance}:{k:'fin',t:UI.fin,cls:'go',on:finishAll});
  else if(!kd.auto)prim.push({k:'ck',t:UK.check,cls:'pri',dis:!(kd.can&&kd.can(p,st)),on:check});
  groups.push(prim);
  const ask=kd.ask?kd.ask(p,st):txt(p.q||cur().q,vv(p,st));
  return {ask,fb:S.fb&&{kind:S.fb.kind,txt:S.fb.f(),shake:S.fb.shake,idle:S.fb.idle},groups,dots,dotsLabel:UK.dots};
}
/* a typed sample for the probes: fills the active form with digits / picks the first option (never used by the tool itself) */
function sample(){const p=P(),st=pst();if(p.k==='choice'){st.pick=st.ord[0];Frame.paint();return;}if(!ACT)return;
  numIds(ACT.def).forEach(id=>{ACT.f.sel=id;const n=blen(ACT.def.boxes[id]);for(let i=0;i<n;i++)fType(ACT.def,ACT.f,String(1+i%3));});ACT.f.sel=numIds(ACT.def)[0];Frame.paint();}
/* returns the QA / agent hook object; the TOOL assigns it to its own window hook as an object spread, because the wrapper finds the hook by that exact assignment text */
function K13init(c){
  CFG=c;STEPS=c.steps;restart();
  /* a tool with split steps has more dots: wrap them at full 44px instead of spilling, and give a very short card back some height (other tools: no change) */
  if(c.steps.some(s=>s.split))Frame.css(`
.bar .dots{flex:0 1 auto;min-width:0;max-width:100%}
@media (max-height:300px){.card{padding-block:3px}}
`);
  Frame.run({title:c.title,stage:paintStage,chrome,restart,endCard:()=>({remember:c.end.remember,think:c.end.think})});
  __wl('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||Frame.S.end||!ACT)return;if(/^[0-9]$/.test(e.key))typeDigit(e.key);else if(e.key==='Backspace')back();});
  return Object.assign({S,STEPS,KINDS,VIS,loadPart,loadStep,check,hint,reset,advance,typeDigit,back,okKey,sample,fm,pst,isDone,selfCheck:c.selfCheck,
    forceDone:(i,j)=>{S.pd[i][j]=true;loadPart(i,j);},
    geom:()=>{const q=s=>{const e=$(s,Frame.stage);if(!e)return null;const r=e.getBoundingClientRect();return {left:r.left,top:r.top,width:r.width,height:r.height};};return {vis:q('.k13-vis'),bot:q('.k13-bot'),top:q('.k13-top'),w:q('.k13-w')};}},c.api||{});
}
Frame.css(`
.k13-w{position:absolute;inset:0;display:flex;flex-direction:column;gap:.3rem;padding:.5rem 0 .4rem;overflow-x:hidden;overflow-y:auto}
.k13-top{flex:none;display:flex;flex-wrap:wrap;align-items:flex-start;justify-content:space-between;gap:.35rem .5rem;padding:0 .7rem;min-width:0;position:relative;z-index:6}
.k13-top .caps{position:static;max-width:none;flex:1 1 auto;min-width:0}
.k13-top .cap{font-size:max(15px,1.15rem,calc(var(--fs)*.9))}
.k13-cnt{flex:none;align-self:center;padding:.1rem .8rem;border-radius:1rem;background:rgba(255,255,255,.95);color:var(--navy);font-size:max(13px,.95rem,calc(var(--fs)*.8));font-weight:800;white-space:nowrap}
.k13-pls{flex:0 1 auto;min-width:0;max-width:100%;display:flex;flex-wrap:wrap;justify-content:flex-end;gap:.3rem}
.k13-pl{padding:0 .55rem;min-width:44px;font-size:max(15px,1.05rem,calc(var(--fs)*.91))}
.k13-vis{flex:1 1 0;min-height:0;position:relative;margin:0 .7rem}
.k13-bot{flex:none;display:flex;justify-content:center;align-items:center;padding:0 .7rem;min-width:0;margin-top:auto}
.k13-ans{display:flex;flex-direction:column;align-items:center;gap:.4rem;max-width:100%}
.k13-form{display:flex;flex-direction:column;align-items:center;gap:.3rem;padding:.3rem .6rem;border-radius:1rem;background:rgba(255,255,255,.93);max-width:100%}
.k13-ln{display:flex;flex-wrap:wrap;align-items:center;justify-content:center;gap:.25rem .4rem}
.k13-tx{font-size:max(16px,1.15rem,calc(var(--fs)*1));font-weight:800;color:var(--navy);white-space:nowrap}
.k13-box{--k:max(44px,2.8rem,calc(var(--fs)*1.9));min-width:var(--k);height:var(--k);padding:0 .3rem;border-radius:.7rem;border:2.5px dashed var(--navy);background:rgba(255,255,255,.96);color:var(--navy);font:inherit;font-size:max(18px,1.3rem,calc(var(--fs)*1.15));font-weight:800;text-align:center}
.k13-box.sel{border-style:solid;background:var(--soft);box-shadow:0 0 0 3px var(--soft-b)}
.k13-box.cur{box-shadow:0 0 0 3px var(--navy)}
.k13-box.ok{border-style:solid;border-color:var(--green);color:var(--green-d)}
.k13-box.wrong{border-style:solid;border-color:var(--red);background:var(--red-bg);color:var(--red-d)}
.k13-box[disabled]{opacity:1}
.k13-tl{display:inline-flex;gap:.25rem}
.k13-pad{--k:max(44px,2.8rem,calc(var(--fs)*1.9));display:grid;grid-template-columns:repeat(6,var(--k));gap:3px;padding:.3rem;border-radius:1rem;background:rgba(255,255,255,.92)}
.k13-key{min-width:44px;height:var(--k);border-radius:.6rem;border:2px solid #7a5426;background:#FFFAF0;color:#3a2a05;font:inherit;font-size:max(20px,1.35rem);font-weight:800;box-shadow:0 3px 0 #7a5426;padding:0}
.k13-key:active:not([disabled]){transform:translateY(2px);box-shadow:0 1px 0 #7a5426}
.k13-key.ok{background:var(--green-bg);border-color:var(--green);box-shadow:0 3px 0 var(--green-d);color:var(--green-d)}
.k13-key.del{background:#F0E3C4}
.k13-key[disabled]{opacity:.42;box-shadow:none}
.k13-opts{flex-direction:row;flex-wrap:wrap;justify-content:center;gap:.5rem;padding:.35rem;border-radius:1.2rem;background:rgba(255,255,255,.92)}
.k13-opts.col{flex-direction:column;align-items:stretch;max-width:100%}.k13-opts.col .k13-opt{white-space:normal;line-height:1.25;height:auto;min-height:44px;padding-top:.3rem;padding-bottom:.3rem}  /* a reason is a SENTENCE: it may wrap */
.k13-opt{font-size:max(16px,1.15rem,calc(var(--fs)*.95));padding:0 1rem}
.k13-og{display:inline-flex;gap:.3rem}
@container (max-height:330px){.k13-w{gap:.2rem;padding:.3rem 0 .25rem}}
@container (max-width:460px){.k13-bot{padding:0 .3rem}.k13-pad{gap:2px;padding:2px}.k13-form{padding:.2rem .3rem}}
@container (max-width:300px){.k13-pad{grid-template-columns:repeat(4,var(--k))}.k13-tl{gap:.15rem}}
@container (max-height:250px){.haspl .k13-top .caps{display:none}}
`);

/* J13 - shared number truth + stepping-stone trail of the class 5 ch13 "Animal Jumps" tools. Load with `//@uses _jump` on the line AFTER `//@uses _k13`.
   SHARED, READ-ONLY for tool builders (ask the lead for changes). No SVG: every stone, band and token is a div / img.
   ONE truth for every tool - never write your own factor / multiple function:
     J13.divides(d,n)  J13.factors(n) -> [1..n]  J13.pairs(n) -> [[r,c],..] every r x c = n (r = 1..n, so 3x4 and 4x3 both)  J13.isPrime(n)
     J13.commonFactors(...ns)  J13.multiples(n,upto) -> [n,2n,..<=upto] (0 NOT included)  J13.commonMultiples(a,b,upto)  J13.isCommonMultiple(m,...ns) (m>0)
     J13.gcd(a,b)  J13.lcm(a,b)  J13.landings(jump,upto) -> [0,jump,2jump,..<=upto] (0 included: every jump starts on 0)
   Shared words (en/hi/gu, use these spellings, do not invent others):  J13.T.<term>  J13.NAME.<who>  (see the tables below)
   The trail of 13.4 (book p167 + p169 Q10; positions PINNED by the lead, every "who did he meet" is COMPUTED from this list):  J13.FRIENDS
   Stones
     J13.stones(n,{cols,from=0,cls,band=true}) -> {el, n, rows, cols, pos(i)->{x,y} (% of el, the stone CENTRE), stone(i)->div, token(key,i,{cls,h}) -> img}
        n+1 stones from `from` to `from+n`, laid in rows of `cols`, boustrophedon (row 2 runs right-to-left, like the book's snake trail),
        a path band behind each row and a bend at the row ends. Positions are % so a resize needs NO re-measure; size is the CSS var --j13s
        (one stone, px) set by J13.fit(trail, box). Each stone = div.j13-st[data-n] holding its number. Mark a stone with classes:
        .a (jumper A landed) .b (jumper B landed) .both (a shared landing: glow) .pick (the child's tap) .ok / .no (judged) .dim.
     J13.fit(trail, boxEl, {max=64,min=30}) -> stone px; call from a VIS fit() (it reads boxEl's size).
     J13.hop(tokenImg, trail, from, to, {ms=420, arc=0.9, done}) one jump, an arc in stone units; reduced motion = jump straight to the end.
        Bounded: it runs on FX.every, so FX.stopAll (part change / Reset / Restart) stops it.  J13.place(tokenImg, trail, i) puts a token on stone i.
*/
const J13=(()=>{
  const divides=(d,n)=>d!==0&&n%d===0;
  const factors=n=>{const o=[];for(let d=1;d<=n;d++)if(n%d===0)o.push(d);return o;};
  const pairs=n=>factors(n).map(r=>[r,n/r]);
  const isPrime=n=>n>1&&factors(n).length===2;
  const commonFactors=(...ns)=>factors(Math.min(...ns)).filter(d=>ns.every(n=>n%d===0));
  const multiples=(n,upto)=>{const o=[];for(let m=n;m<=upto;m+=n)o.push(m);return o;};
  const commonMultiples=(a,b,upto)=>multiples(a,upto).filter(m=>m%b===0);
  const isCommonMultiple=(m,...ns)=>m>0&&ns.every(n=>m%n===0);
  const gcd=(a,b)=>b?gcd(b,a%b):a, lcm=(a,b)=>a/gcd(a,b)*b;
  const landings=(j,upto)=>{const o=[];for(let m=0;m<=upto;m+=j)o.push(m);return o;};
  /* words: NCERT Hindi (Ganit Mela) / Gujarati board terms */
  const T={
    factor:L('factor','गुणनखंड','અવયવ'),factors:L('factors','गुणनखंड','અવયવો'),
    multiple:L('multiple','गुणज','અવયવી'),multiples:L('multiples','गुणज','અવયવીઓ'),
    cfactor:L('common factor','सार्व गुणनखंड','સામાન્ય અવયવ'),cfactors:L('common factors','सार्व गुणनखंड','સામાન્ય અવયવો'),
    cmultiple:L('common multiple','सार्व गुणज','સામાન્ય અવયવી'),cmultiples:L('common multiples','सार्व गुणज','સામાન્ય અવયવીઓ'),
    prime:L('prime','अभाज्य','અવિભાજ્ય'),divisible:L('divisible','विभाज्य','વિભાજ્ય'),remainder:L('remainder','शेषफल','શેષ'),
    multiplier:L('multiplier','गुणक','ગુણક'),array:L('array','सारणी','હાર-રચના'),jump:L('jump','छलाँग','કૂદકો'),
    row:L('row','पंक्ति','હાર'),rows:L('rows','पंक्तियाँ','હાર'),col:L('column','स्तंभ','સ્તંભ'),cols:L('columns','स्तंभ','સ્તંભો'),
    stone:L('stone','पत्थर','પથ્થર'),even:L('even','सम','બેકી'),odd:L('odd','विषम','એકી')
  };
  const NAME={
    mowgli:L('Mowgli','मोगली','મોગલી'),sherkhan:L('Sher Khan','शेर ख़ान','શેરખાન'),bagheera:L('Bagheera','बघीरा','બઘીરા'),
    baloo:L('Baloo','बल्लू','બલ્લુ'),kaa:L('Kaa','काआ','કાઆ'),akela:L('Akela','अकेला','અકેલા'),
    robby:L('Robby','रॉबी','રૉબી'),deeku:L('Deeku','डीकू','ડીકુ'),robot:L('Robot','रोबोट','રોબોટ'),
    rabbit:L('rabbit','खरगोश','સસલું'),frog:L('frog','मेंढक','દેડકો'),deer:L('deer','हिरण','હરણ'),spider:L('spider','मकड़ी','કરોળિયો'),
    grasshopper:L('grasshopper','टिड्डा','તીતીઘોડો'),tiger:L('tiger','बाघ','વાઘ'),bear:L('bear','भालू','રીંછ'),panther:L('panther','तेंदुआ','દીપડો'),
    snake:L('snake','साँप','સાપ'),wolf:L('wolf','भेड़िया','વરુ'),ant:L('ant','चींटी','કીડી'),bird:L('bird','चिड़िया','ચકલી'),monkey:L('monkey','बंदर','વાંદરો')
  };
  /* the 13.4 trail, 0-59 (book p167: ant 4, spider 9, frog 12, bird 14, Kaa 21, deer 39, rabbit 50, monkey 57; p169 Q10: Sher Khan 25 (NOT 26 - the
     page-167 red "26" is a misprint), Baloo 30, Akela 35). key = the shared picture. Mowgli starts on 0 (j_boy). */
  const FRIENDS=[
    {n:4,id:'ant',key:'j_ant'},{n:9,id:'spider',key:'j_spider'},{n:12,id:'frog',key:'j_frog'},{n:14,id:'bird',key:'j_bird'},
    {n:21,id:'kaa',key:'j_snake'},{n:25,id:'sherkhan',key:'j_tiger'},{n:30,id:'baloo',key:'j_bear'},{n:35,id:'akela',key:'j_wolf'},
    {n:39,id:'deer',key:'j_deer'},{n:50,id:'rabbit',key:'j_rabbit'},{n:57,id:'monkey',key:'j_monkey'}];

  function stones(n,o={}){
    const cols=o.cols||Math.min(n+1,12),from=o.from||0,cnt=n+1,rows=Math.ceil(cnt/cols);
    const rc=i=>{const r=Math.floor(i/cols),c0=i%cols;return [r,r%2?cols-1-c0:c0];};
    const pos=i=>{const [r,c]=rc(i-from);return {x:(c+.5)/cols*100,y:(r+.5)/rows*100};};
    const el=h('div',{class:'j13-tr'+(o.cls?' '+o.cls:''),style:`--j13c:${cols};--j13r:${rows}`});
    if(o.band!==false)for(let r=0;r<rows;r++){
      const last=Math.min(cols,cnt-r*cols),a=r%2?cols-last:0,b=r%2?cols-1:last-1;
      el.append(h('i',{class:'j13-bd',style:`left:${(a+.5)/cols*100}%;width:${(b-a)/cols*100}%;top:${(r+.5)/rows*100}%`}));
      if(r<rows-1){const c=r%2?0:cols-1;el.append(h('i',{class:'j13-bn',style:`left:${(c+.5)/cols*100}%;top:${(r+.5)/rows*100}%;height:${100/rows}%`}));}
    }
    const st=[];for(let i=0;i<cnt;i++){const p=pos(from+i);st.push(h('div',{class:'j13-st','data-n':from+i,style:`left:${p.x}%;top:${p.y}%`},h('b',{},String(from+i))));}
    el.append(...st);
    const api={el,n,rows,cols,from,pos,stone:i=>st[i-from]||null,
      token(key,i,t={}){const im=FX.img(key,{cls:'j13-tk'+(t.cls?' '+t.cls:''),style:t.h?`--j13h:${t.h}`:''});place(im,api,i);el.append(im);return im;}};
    return api;
  }
  function fit(tr,box,o={}){
    const r=box.getBoundingClientRect();if(!r.width||!r.height)return 0;
    const s=Math.max(o.min||30,Math.min(o.max||64,r.width/tr.cols*.86,r.height/tr.rows*.62));
    tr.el.style.setProperty('--j13s',s+'px');return s;
  }
  function place(im,tr,i){const p=tr.pos(i);im.style.left=p.x+'%';im.style.top=p.y+'%';im.style.setProperty('--j13y','0px');im.dataset.at=i;}
  function hop(im,tr,a,b,o={}){
    const pa=tr.pos(a),pb=tr.pos(b),s=parseFloat(getComputedStyle(tr.el).getPropertyValue('--j13s'))||40,arc=(o.arc==null?.9:o.arc)*s,ms=o.ms||420;
    if(RED){place(im,tr,b);if(o.done)o.done();return;}
    const t0=performance.now();
    const id=FX.every(()=>{const t=Math.min(1,(performance.now()-t0)/ms);
      im.style.left=(pa.x+(pb.x-pa.x)*t)+'%';im.style.top=(pa.y+(pb.y-pa.y)*t)+'%';im.style.setProperty('--j13y',(-Math.sin(Math.PI*t)*arc)+'px');
      if(t>=1){clearInterval(id);place(im,tr,b);if(o.done)o.done();}},30);
  }
  return {divides,factors,pairs,isPrime,commonFactors,multiples,commonMultiples,isCommonMultiple,gcd,lcm,landings,T,NAME,FRIENDS,stones,fit,place,hop};
})();
Frame.css(`
.j13-tr{position:absolute;inset:0;--j13s:40px}
.j13-bd{position:absolute;height:calc(var(--j13s)*.5);transform:translateY(-50%);border-radius:calc(var(--j13s)*.25);background:rgba(122,84,38,.28)}
.j13-bn{position:absolute;width:calc(var(--j13s)*.5);transform:translateX(-50%);border-radius:calc(var(--j13s)*.25);background:rgba(122,84,38,.28)}
.j13-st{position:absolute;width:var(--j13s);height:calc(var(--j13s)*.82);transform:translate(-50%,-50%);border-radius:42% 46% 40% 48%;background:#d9c7ad;border:2px solid #8a6a45;box-shadow:0 3px 0 #8a6a45;display:flex;align-items:center;justify-content:center;transition:background .2s,box-shadow .2s}
.j13-st b{font-size:max(12px,calc(var(--j13s)*.42));font-weight:800;color:#3a2a05;line-height:1}
.j13-st.a{background:#f6d9a8}.j13-st.b{background:#bfe3f0}.j13-st.a.b,.j13-st.both{background:#ffe07a;border-color:#c98a00;box-shadow:0 3px 0 #c98a00,0 0 0 4px rgba(255,200,40,.55)}
.j13-st.pick{outline:3px solid var(--navy);outline-offset:2px}.j13-st.ok{background:var(--green-bg,#e3f4e8);border-color:var(--green)}.j13-st.no{background:var(--red-bg);border-color:var(--red)}
.j13-st.dim{opacity:.45}
.j13-tk{position:absolute;height:var(--j13h,calc(var(--j13s)*1.15));width:auto;transform:translate(-50%,calc(-100% + var(--j13s)*.15 + var(--j13y,0px)));pointer-events:none;z-index:3;filter:drop-shadow(0 2px 2px rgba(0,0,0,.25))}
`);

//@title Array Maker
//@images am_choc
//@uses _k13
//@uses _jump
/* M1.S4.T4.C10.2D1 "Array Maker" (Practice) - class 5 ch13 "Animal Jumps" (brief 13.2). Six steps (the dots):
   1 15: make 3 rows of 5 (checks itself), then every other array      2 12: every array, then the book's blanks 2 x _ = 12, 3 x _, 12 x _, 1 x _
   3 10 / 14 / 20      4 25 / 32      5 46 / 54      6 13 / 37 (only 1 x n snaps) + "Why are these called prime?"      close = the end card.
   The child drags the squares themselves (the whole tray is the grab area): the array's corner moves with the finger (the nearest corner among every
   "c in each row" layout), and a pair is made only when every row is full. Any other position stays a ghost with the leftover squares marked and is
   refused on release. For n > 15 the rows can also be typed on the pad (-> makes them). r x c = r rows of c (the book's 3 x 5).
   Nothing is marked right (green, tick, Done, factor line, Next) before the child presses Check.
   Every answer is computed with J13 (selfCheck); the child's list holds only what the child made. */
const LN=(o,n)=>({en:o.en.replace('{n}',n),hi:o.hi.replace('{n}',n),gu:o.gu.replace('{n}',n)});
const U={
 dA:L('Activity {n}','गतिविधि {n}','પ્રવૃત્તિ {n}'),
 q1a:L('Drag 15 chocolate pieces into 3 rows of 5, then press Check.','15 चॉकलेट के टुकड़े खींचकर 5-5 की 3 पंक्तियाँ बनाएँ, फिर जाँचें दबाएँ।','15 ચોકલેટના ટુકડા ખેંચીને 5-5 ની 3 હાર બનાવો, પછી તપાસો દબાવો.'),
 q1b:L('Can 15 chocolate pieces make other arrays? Make them, then press Check.','क्या 15 टुकड़ों से दूसरी सारणियाँ बनती हैं? उन्हें बनाएँ, फिर जाँचें दबाएँ।','શું 15 ટુકડાથી બીજી હાર-રચનાઓ બને? તે બનાવો, પછી તપાસો દબાવો.'),
 qArr:L('Make every array of {n} chocolate pieces, then press Check.','{n} टुकड़ों की हर सारणी बनाएँ, फिर जाँचें दबाएँ।','{n} ટુકડાની દરેક હાર-રચના બનાવો, પછી તપાસો દબાવો.'),
 qPr:L('Can {n} chocolate pieces make more than one row? Make every array, then press Check.','क्या {n} टुकड़ों से एक से ज़्यादा पंक्तियाँ बनती हैं? हर सारणी बनाएँ, फिर जाँचें दबाएँ।','શું {n} ટુકડાથી એકથી વધુ હાર બને? દરેક હાર-રચના બનાવો, પછી તપાસો દબાવો.'),
 qFill:L('Why is 12 a multiple of 1, 2, 3, 4, 6 and 12? Fill the blanks.','12, संख्याओं 1, 2, 3, 4, 6 और 12 का गुणज क्यों है? खाली जगह भरें।','12 એ 1, 2, 3, 4, 6 અને 12 નો અવયવી કેમ છે? ખાલી જગ્યા ભરો.'),
 qWhy:L('Numbers like 13 and 37 are called prime numbers. Why?','13 और 37 जैसी संख्याओं को अभाज्य संख्याएँ कहते हैं। क्यों?','13 અને 37 જેવી સંખ્યાઓને અવિભાજ્ય સંખ્યાઓ કહે છે. કેમ?'),
 c1a:L('Make 3 rows of 5','5-5 की 3 पंक्तियाँ','5-5 ની 3 હાર'),cArr:L('Arrays of {n}','{n} की सारणियाँ','{n} ની હાર-રચનાઓ'),
 cFill:L('Fill the blanks','खाली जगह भरें','ખાલી જગ્યા ભરો'),cWhy:L('Why prime?','अभाज्य क्यों?','અવિભાજ્ય કેમ?'),
 p1b:L('Other arrays','दूसरी सारणियाँ','બીજી હાર-રચનાઓ'),p12:L('Arrays','सारणियाँ','હાર-રચનાઓ'),pFill:L('Blanks','खाली जगह','ખાલી જગ્યા'),pWhy:L('Why?','क्यों?','કેમ?'),
 yours:L('Your arrays:','आपकी सारणियाँ:','તમારી હાર-રચનાઓ:'),rowsL:L('Rows','पंक्तियाँ','હાર'),
 hdA:L('Drag the pieces','टुकड़े खींचें','ટુકડા ખેંચો'),mkA:L('Make the array','सारणी बनाएँ','હાર-રચના બનાવો'),
 /* replies to the child's own moves */
 turned:L('{r} × {c} is {c} × {r} turned round. No new factors.','{r} × {c}, {c} × {r} को घुमाने से बनती है। कोई नया गुणनखंड नहीं।','{r} × {c} એ {c} × {r} ને ફેરવીને બને છે. કોઈ નવો અવયવ નથી.'),
 again:L('You have made {r} × {c} already.','आप {r} × {c} पहले ही बना चुके हैं।','તમે {r} × {c} પહેલેથી બનાવ્યું છે.'),
 leftC:L('{c} in each row: {k} left over. The last row is not full.','हर पंक्ति में {c}: {k} बचे। आखिरी पंक्ति पूरी नहीं है।','દરેક હારમાં {c}: {k} વધ્યા. છેલ્લી હાર પૂરી નથી.'),
 leftR:L('{r} rows: {k} left over. The rows are not equal.','{r} पंक्तियाँ: {k} बचे। पंक्तियाँ बराबर नहीं हैं।','{r} હાર: {k} વધ્યા. હાર સરખી નથી.'),
 tooMany:L('There are only {n} pieces. Try fewer rows.','केवल {n} टुकड़े हैं। कम पंक्तियाँ लें।','ફક્ત {n} ટુકડા છે. ઓછી હાર લો.'),
 zero:L('0 rows hold no pieces. Try 1 or more.','0 पंक्तियों में कोई टुकड़ा नहीं आता। 1 या ज़्यादा लें।','0 હારમાં કોઈ ટુકડો ન આવે. 1 કે વધુ લો.'),
 notT:L('That is {r} × {c}. Make {R} rows of {C}.','यह {r} × {c} है। {C}-{C} की {R} पंक्तियाँ बनाएँ।','આ {r} × {c} છે. {C}-{C} ની {R} હાર બનાવો.'),
 chkOne:L('One row of all {n} pieces is an array too.','सभी {n} टुकड़ों की एक पंक्ति भी एक सारणी है।','બધા {n} ટુકડાની એક હાર પણ હાર-રચના છે.'),
 chkMore:L('Another number of rows also makes full rows. Keep trying.','कुछ और पंक्तियों से भी पूरी पंक्तियाँ बनती हैं। कोशिश करते रहें।','બીજી સંખ્યાની હારથી પણ પૂરી હાર બને છે. પ્રયત્ન ચાલુ રાખો.'),
 dList:L('{n} = {p}. Factors of {n}: {f}.','{n} = {p}। {n} के गुणनखंड: {f}।','{n} = {p}. {n} ના અવયવો: {f}.'),
 dPrime:L('{n} = 1 × {n} only. {n} has just two factors: 1 and {n}.','{n} = केवल 1 × {n}। {n} के केवल दो गुणनखंड हैं: 1 और {n}।','{n} = ફક્ત 1 × {n}. {n} ના ફક્ત બે અવયવ છે: 1 અને {n}.'),
 d1a:L('{R} × {C} = {n}. {R} and {C} are factors of {n}; {n} is a multiple of them.','{R} × {C} = {n}। {R} और {C}, {n} के गुणनखंड हैं; {n} उनका गुणज है।','{R} × {C} = {n}. {R} અને {C} એ {n} ના અવયવો છે; {n} તેમનો અવયવી છે.'),
 fMiss:L('{a} × {v} = {p}, not {n}.','{a} × {v} = {p}, {n} नहीं।','{a} × {v} = {p}, {n} નહીં.'),
 fDone:L('{p} = {n}. So {n} is a multiple of {f}. A number is a multiple of itself too.','{p} = {n}। इसलिए {n}, {f} का गुणज है। हर संख्या अपना गुणज भी होती है।','{p} = {n}. તેથી {n} એ {f} નો અવયવી છે. દરેક સંખ્યા પોતાનો અવયવી પણ છે.'),
 w1:L('Each has only one array, 1 × the number, so only two factors.','हर एक की केवल एक सारणी है, 1 × वह संख्या, इसलिए केवल दो गुणनखंड।','દરેકની ફક્ત એક જ હાર-રચના છે, 1 × તે સંખ્યા, તેથી ફક્ત બે અવયવ.'),
 w2:L('They are odd numbers.','ये विषम संख्याएँ हैं।','આ એકી સંખ્યાઓ છે.'),w3:L('They are big numbers.','ये बड़ी संख्याएँ हैं।','આ મોટી સંખ્યાઓ છે.'),
 m2:L('25 is odd too, but 5 rows of 5 is another array.','25 भी विषम है, पर 5-5 की 5 पंक्तियाँ एक और सारणी है।','25 પણ એકી છે, પણ 5-5 ની 5 હાર બીજી હાર-રચના છે.'),
 m3:L('54 is bigger than 37 and makes {k} arrays.','54, 37 से बड़ी है और {k} सारणियाँ बनाती है।','54 એ 37 થી મોટી છે અને {k} હાર-રચનાઓ બનાવે છે.'),
 whyOk:L('13 and 37 each make only one array, so each has just two factors: 1 and itself. They are prime numbers.','13 और 37 हर एक केवल एक सारणी बनाती है, इसलिए हर एक के केवल दो गुणनखंड हैं: 1 और वही संख्या। ये अभाज्य संख्याएँ हैं।','13 અને 37 દરેક ફક્ત એક જ હાર-રચના બનાવે છે, તેથી દરેકના ફક્ત બે અવયવ છે: 1 અને પોતે. તે અવિભાજ્ય સંખ્યાઓ છે.'),
 /* how-to (rung 1 only) and hints */
 howD:L('Drag the pieces. Let go when every row is full.','टुकड़े खींचें। हर पंक्ति पूरी हो तब छोड़ें।','ટુકડા ખેંચો. દરેક હાર પૂરી થાય ત્યારે છોડો.'),
 howT:L('Drag the pieces, or type the rows and press →.','टुकड़े खींचें, या पंक्तियाँ लिखकर → दबाएँ।','ટુકડા ખેંચો, અથવા હાર લખીને → દબાવો.'),
 hA1:L('In an array every row has the same number of pieces, and none is left over.','सारणी में हर पंक्ति में बराबर टुकड़े होते हैं, और कोई नहीं बचता।','હાર-રચનામાં દરેક હારમાં સરખા ટુકડા હોય, અને એક પણ ન વધે.'),
 hA2:L('Start with 1 row of all {n}. Then try 2 rows, 3 rows and more.','सभी {n} की 1 पंक्ति से शुरू करें। फिर 2, 3 और ज़्यादा पंक्तियाँ आज़माएँ।','બધાં {n} ની 1 હારથી શરૂ કરો. પછી 2, 3 અને વધુ હાર અજમાવો.'),
 hA3D:L('Try {c} pieces in each row.','हर पंक्ति में {c} टुकड़े रखकर देखें।','દરેક હારમાં {c} ટુકડા મૂકીને જુઓ.'),
 hA3T:L('Try {r} rows: it is typed for you. Press →.','{r} पंक्तियाँ आज़माएँ: यह लिख दिया है। → दबाएँ।','{r} હાર અજમાવો: તે લખી દીધું છે. → દબાવો.'),
 hA3T1:L('Try 1 row of all {n}: it is typed for you. Press →.','सभी {n} की 1 पंक्ति आज़माएँ: यह लिख दिया है। → दबाएँ।','બધાં {n} ની 1 હાર અજમાવો: તે લખી દીધું છે. → દબાવો.'),
 hAll:L('You have made them all. Press Check.','आपने सब बना लीं। जाँचें दबाएँ।','તમે બધી બનાવી લીધી. તપાસો દબાવો.'),
 h1a1:L('Count the pieces in the top row. How many rows are there?','ऊपर की पंक्ति के टुकड़े गिनें। कितनी पंक्तियाँ हैं?','ઉપરની હારના ટુકડા ગણો. કેટલી હાર છે?'),
 h1a2:L('Drag until the top row has {C} pieces.','तब तक खींचें जब तक ऊपर की पंक्ति में {C} टुकड़े हों।','ઉપરની હારમાં {C} ટુકડા થાય ત્યાં સુધી ખેંચો.'),
 h1a3:L('With {C} in each row, the {n} pieces make {R} full rows. Let go there.','{C}-{C} टुकड़े रखने पर {n} टुकड़े {R} पूरी पंक्तियाँ बनाते हैं। वहीं छोड़ें।','{C}-{C} ટુકડા મૂકતાં {n} ટુકડાની {R} પૂરી હાર બને. ત્યાં છોડો.'),
 hF1:L('Each blank is the other number of an array of 12.','हर खाली जगह 12 की किसी सारणी की दूसरी संख्या है।','દરેક ખાલી જગ્યા 12 ની કોઈ હાર-રચનાની બીજી સંખ્યા છે.'),
 hF2:L('2 rows of how many make 12? Think of the arrays you made.','2 पंक्तियाँ कितने-कितने की हों तो 12 बनें? अपनी सारणियाँ सोचें।','2 હાર કેટલાં-કેટલાંની હોય તો 12 થાય? તમારી હાર-રચનાઓ યાદ કરો.'),
 hF3:L('One blank is filled in for you. Do the others the same way.','एक खाली जगह भर दी है। बाकी भी ऐसे ही भरें।','એક ખાલી જગ્યા ભરી દીધી છે. બાકી પણ એમ જ ભરો.'),
 hW1:L('How many arrays did 13 make? How many did 12 make?','13 से कितनी सारणियाँ बनीं? 12 से कितनी?','13 થી કેટલી હાર-રચના બની? 12 થી કેટલી?'),
 hW2:L('Look at the rows of 13 and 37. Could they make 2 full rows?','13 और 37 की पंक्तियाँ देखें। क्या 2 पूरी पंक्तियाँ बन सकती थीं?','13 અને 37 ની હાર જુઓ. શું 2 પૂરી હાર બની શકે?'),
 hW3:L('Count their factors: 1 and the number itself, nothing else.','उनके गुणनखंड गिनें: 1 और वही संख्या, और कुछ नहीं।','તેમના અવયવો ગણો: 1 અને તે જ સંખ્યા, બીજું કંઈ નહીં.'),
 /* end card */
 rem1:L('Each array is one factor pair: 3 × 5 = 15 gives the factors 3 and 5.','हर सारणी एक गुणनखंड-जोड़ी है: 3 × 5 = 15 से गुणनखंड 3 और 5 मिलते हैं।','દરેક હાર-રચના એક અવયવ-જોડ છે: 3 × 5 = 15 થી અવયવો 3 અને 5 મળે છે.'),
 rem2:L('1 and the number itself are always factors.','1 और वही संख्या हमेशा गुणनखंड होते हैं।','1 અને તે જ સંખ્યા હંમેશા અવયવો હોય છે.'),
 rem3:L('A prime number makes only one array: 1 × the number.','अभाज्य संख्या केवल एक सारणी बनाती है: 1 × वह संख्या।','અવિભાજ્ય સંખ્યા ફક્ત એક હાર-રચના બનાવે છે: 1 × તે સંખ્યા.'),
 think:L('Why does 25 have only 3 factors when 10 has 4? Look at their arrays.','10 के 4 गुणनखंड हैं, तो 25 के केवल 3 क्यों? उनकी सारणियाँ देखें।','10 ના 4 અવયવ છે, તો 25 ના ફક્ત 3 કેમ? તેમની હાર-રચનાઓ જુઓ.')
};
/* ======================= the truth (J13 only) ======================= */
const NEED=n=>J13.pairs(n).filter(([r,c])=>r<=c);                                 /* the arrays of n, a turned one counted once */
const has=(list,a,b)=>list.some(([r,c])=>(r===a&&c===b)||(r===b&&c===a));
const missing=(n,list)=>NEED(n).filter(([a,b])=>!has(list,a,b));
const FILL=[2,3,12,1];                                                           /* the book's blanks: 2 x _ = 12, 3 x _ = 12, 12 x _ = 12, 1 x _ = 12 */
/* ======================= the tray: layouts ======================= */
const CAP=110,ELM=14,EK=3;   /* max cell px; ELM: below this cell px a finished long array is drawn with a gap (EK first + ... + EK last) */
/* m = {mode:'heap'} | {mode:'c',c} (c in each row: full rows + a short last row) | {mode:'r',r} (r rows dealt: the leftover makes a short extra column) */
function lay(n,m,asp){
  const pos=[],lo=[],em=[];let cols,rows,k=0;
  if(m.mode==='r'){const r=m.r,q=Math.floor(n/r);k=n%r;
    for(let i=0;i<r*q;i++)pos.push([i%q,Math.floor(i/q)]);for(let j=0;j<k;j++){pos.push([q,j]);lo.push(r*q+j);}if(k)for(let j=k;j<r;j++)em.push([q,j]);cols=q+(k?1:0);rows=r;}
  else if(m.mode==='c'){const c=m.c,f=Math.floor(n/c);k=n%c;
    for(let i=0;i<n;i++){pos.push([i%c,Math.floor(i/c)]);if(i>=f*c)lo.push(i);}if(k)for(let j=k;j<c;j++)em.push([j,f]);cols=c;rows=f+(k?1:0);}
  else{let hc=Math.max(2,Math.round(Math.sqrt(n*(asp||1.6)*.8)));while(n%hc===0)hc++;for(let i=0;i<n;i++)pos.push([i%hc,Math.floor(i/hc)]);cols=hc;rows=Math.ceil(n/hc);}   /* upright like the book; the short last row = not an array yet */
  const full=m.mode!=='heap'&&!k;
  return {pos,lo:new window.Set(lo),em,cols,rows,k,full};
}
const cellPx=(g,cols,rows,heap)=>Math.max(2,Math.min(g.TW/cols,g.TH/rows,heap?Math.min(g.TW,g.TH)/5:CAP));
/* one tray of n squares; o.m() = the layout to draw, o.ok() = outline it as right (only after Check); o.drag = {p,st} makes the tray draggable */
function tray(n,o){
  const T=h('div',o.drag?{class:'am-tr am-dr',tabindex:'0',role:'group','data-k':'hd','aria-label':tr(U.hdA)}:{class:'am-tr'}),A=h('div',{class:'am-ar'}),cells=[];
  for(let i=0;i<n;i++){const e=h('i',{class:'am-c'});cells.push(e);A.append(e);}
  const cap=h('b',{class:'am-eq'});T.append(A,cap);
  const g={TW:0,TH:0,pl:40,pt:30,s:20};
  const C={T,A,g,render,fit,cornerAt,cornerNow};
  function render(){
    if(!g.TW)return;const m=o.m(),Lr=lay(n,m,g.TW/g.TH);let s=cellPx(g,Lr.cols,Lr.rows,m.mode==='heap');
    /* lead fix: a finished array too long to draw at a readable size (1 x 54 = 4 px squares on a phone) keeps its first and last EK columns/rows
       with a "..." gap between them; the 54 / 1 labels still give the true count. Never while the array is being dragged. */
    const ek=Lr.full&&!g.drag&&s<ELM,ec=ek&&Lr.cols>2*EK+1,er=ek&&Lr.rows>2*EK+1,dc=ec?2*EK+1:Lr.cols,dr=er?2*EK+1:Lr.rows;
    if(ec||er)s=Math.min(CAP,g.TW/dc,g.TH/dr);g.s=s;
    const mx=(v,N,on)=>!on?v:v<EK?v:v>=N-EK?v-(N-2*EK)+1:-1;
    const ox=o.center?(g.TW-dc*s)/2:0,oy=o.center?(g.TH-dr*s)/2:0;
    A.style.cssText=`left:${g.pl+ox}px;top:${g.pt+oy}px;width:${dc*s}px;height:${dr*s}px;--s:${s}px`;
    cells.forEach((e,i)=>{let [x,y]=Lr.pos[i];x=mx(x,Lr.cols,ec);y=mx(y,Lr.rows,er);e.style.display=x<0||y<0?'none':'';if(x<0||y<0)return;
      e.style.transform=`translate(${x*s}px,${y*s}px)`;e.classList.toggle('lo',Lr.lo.has(i));});
    $$('.am-e,.am-gap',A).forEach(e=>e.remove());Lr.em.forEach(([x,y])=>A.append(h('i',{class:'am-e',style:`transform:translate(${x*s}px,${y*s}px)`})));
    if(ec)A.append(h('i',{class:'am-gap',style:`left:${EK*s}px;top:0;width:${s}px;height:${dr*s}px`},'⋯'));
    if(er)A.append(h('i',{class:'am-gap',style:`left:0;top:${EK*s}px;width:${dc*s}px;height:${s}px`},'⋮'));
    cap.style.display=Lr.full?'':'none';
    if(Lr.full){cap.textContent=eqTxt(Lr.rows,Lr.cols,n);const half=cap.offsetWidth/2;
      cap.style.left=Math.max(half+2,Math.min(T.clientWidth-half-2,g.pl+ox+dc*s/2))+'px';cap.style.top=(g.pt+oy+dr*s+2)+'px';}
    A.classList.toggle('am-ok',!!(o.ok&&Lr.full&&o.ok()));
    A.classList.toggle('am-bar',Lr.full);                                  /* full rows join into a chocolate bar */
    if(C.after)C.after();
  }
  function fit(){
    const W=T.clientWidth,H=T.clientHeight;if(!W||!H)return;
    cap.style.display='';cap.textContent=eqTxt(1,n,n);
    g.pl=8;g.pt=6;g.TW=Math.max(20,W-16);g.TH=Math.max(20,H-g.pt-cap.offsetHeight-6);render();
  }
  /* the layout whose corner is nearest the finger (fx, fy: px from the array's top-left): a fixed map for a given tray size, so it never jumps under the finger */
  function nearest(fx,fy){let best=1,bd=1e9;for(let c=1;c<=n;c++){const r=Math.ceil(n/c),s=cellPx(g,c,r),d=Math.hypot(c*s-fx,r*s-fy);if(d<bd-.01){bd=d;best=c;}}return best;}
  const origin=()=>{const r=T.getBoundingClientRect();return {x:r.left+T.clientLeft+g.pl,y:r.top+T.clientTop+g.pt};};
  const corner=m=>{const Lr=lay(n,m,g.TW/g.TH),s=cellPx(g,Lr.cols,Lr.rows,m.mode==='heap'),a=origin();return {x:a.x+Lr.cols*s,y:a.y+Lr.rows*s};};
  function cornerAt(c){return corner({mode:'c',c});}                                  /* page px of the array's bottom-right corner (QA drags by cornerAt - cornerNow) */
  function cornerNow(){return corner(o.m());}
  if(o.drag){const {p,st}=o.drag;
    let down=null;
    const set=c=>{c=Math.max(1,Math.min(n,c));if(st.m.mode!=='c'||st.m.c!==c){st.m={mode:'c',c};render();}};
    const colsNow=()=>st.m.mode==='c'?st.m.c:st.m.mode==='r'?lay(n,st.m).cols:0;
    T.addEventListener('pointerdown',e=>{if(e.button>0||S.busy||isDone())return;
      /* from the heap the corner starts at the finger; from an array it moves by the finger's travel, so grabbing it anywhere never makes it jump */
      const a=st.m.mode==='heap'?{x:e.clientX,y:e.clientY}:cornerNow();
      down={x:e.clientX,y:e.clientY,dx:a.x-e.clientX,dy:a.y-e.clientY,moved:false};T.classList.add('am-grab');try{T.setPointerCapture(e.pointerId);}catch(_){}e.preventDefault();});
    T.addEventListener('pointermove',e=>{if(!down)return;if(!down.moved){if(Math.hypot(e.clientX-down.x,e.clientY-down.y)<8)return;down.moved=true;g.drag=1;}
      const a=origin();set(nearest(e.clientX+down.dx-a.x,e.clientY+down.dy-a.y));});
    const up=ok=>{if(!down)return;const m=down.moved;down=null;g.drag=0;T.classList.remove('am-grab');if(!m)return;render();if(ok)commit(p,st,C);};   /* a tap does nothing */
    T.addEventListener('pointerup',()=>up(true));
    T.addEventListener('pointercancel',()=>up(false));
    T.addEventListener('keydown',e=>{const d={ArrowRight:1,ArrowUp:1,ArrowLeft:-1,ArrowDown:-1}[e.key];if(!d||S.busy||isDone())return;e.preventDefault();
      const c0=colsNow()||(d>0?0:n+1);set(c0+d);commit(p,st,C);});
  }
  return C;
}
const eqTxt=(r,c,n)=>r+' × '+c+' = '+n;
/* list = [[rows,cols],..]; o.cap = sentence under each, o.tags = the book's arrows to "Factors" and "Multiple", o.ok = green frame (checked) */
function gallery(n,list,o={}){
  const box=h('div',{class:'k13-vis am-gal'}),cap1=s=>s.charAt(0).toUpperCase()+s.slice(1);
  const items=list.map(([r,c])=>{const grid=h('div',{class:'am-gg',style:`grid-template-columns:repeat(${c},var(--s))`},Array.from({length:n},()=>h('i',{class:'am-gc'})));
    const kids=[grid];
    if(o.tags)kids.push(h('div',{class:'am-bk'},...[String(r),'×',String(c),'=',String(n)].map((t,i)=>h('b',{style:`grid-column:${i+1};grid-row:1`},t)),
      ...[1,3,5].map(col=>h('i',{class:'am-dn',style:`grid-column:${col};grid-row:2`},'↓')),
      h('span',{class:'am-tg fa',style:'grid-column:1/4;grid-row:3'},cap1(tr(J13.T.factors))),h('span',{class:'am-tg mu',style:'grid-column:5;grid-row:3'},cap1(tr(J13.T.multiple)))));
    else if(o.cap)kids.push(h('b',{class:'am-gq'},eqTxt(r,c,n)));
    const el=h('div',{class:'am-gi'+(o.ok?' am-ok':'')},kids);return {el,r,c};});
  box.append(...items.map(x=>x.el));
  const fit=()=>{const W=box.clientWidth,H=box.clientHeight;if(!W||!H)return;
    for(let s=60;s>=4;s--){items.forEach(x=>x.el.style.setProperty('--s',Math.min(s,(W-16)/x.c)+'px'));
      if(box.scrollHeight<=H+1&&box.scrollWidth<=W+1)break;}};
  return {el:box,fit};
}
/* release / arrow / typed rows: refuse (leftover), a turned / repeated array, or keep it - silently: it is marked right only by Check */
function commit(p,st,C){
  const n=p.n,Lr=lay(n,st.m);if(st.m.mode==='heap')return;
  if(!Lr.full){S.fb=FB('no',()=>st.m.mode==='r'?t$(U.leftR,{r:st.m.r,k:Lr.k}):t$(U.leftC,{c:st.m.c,k:Lr.k}),1);return Frame.refresh();}
  const r=Lr.rows,c=Lr.cols,v={r,c,n};
  if(!p.target){
    if(st.made.some(([a,b])=>a===r&&b===c)){S.fb=FB('info',()=>t$(U.again,v));return Frame.refresh();}
    if(has(st.made,r,c)){S.fb=FB('info',()=>t$(U.turned,v));return Frame.refresh();}
    st.made.push([r,c]);if(C.list)C.list();
  }
  initFb();FX.beat(C.A,'bounce');Frame.refresh();
}
/* ======================= the array kinds ======================= */
let CUR=null,PADON=null;                                                         /* the tray on screen (QA geometry + fit), the live pad */
const ownFit=C=>{CUR=C;VFIT=()=>{C.fit();if(C.more)C.more.forEach(x=>x.fit());};};
const pairTxt=([r,c])=>r+' × '+c;
function listEl(n,st,dn){
  const row=h('div',{class:'am-ls'});
  const draw=()=>{const l=dn?NEED(n).map(([a,b])=>st.made.find(([r,c])=>r===b&&c===a)||[a,b]):st.made;
    row.replaceChildren(h('span',{class:'am-lb'},tr(U.yours)),...l.map(x=>h('span',{class:'am-pr'+(dn?' ok':'')},pairTxt(x))));};
  draw();return {row,draw};
}
function padEl2(p,st,C){
  const box=h('span',{class:'k13-box sel am-rb'},st.t);
  const mk=h('button',{type:'button','data-k':'kmk',class:'k13-key ok','aria-label':tr(U.mkA),disabled:st.t?null:true,onclick:()=>make(p,st,C)},'→');
  const keys=['1','2','3','4','5','6','7','8','9','x','0'].map(k=>k==='x'?h('button',{type:'button','data-k':'kx',class:'k13-key del','aria-label':tr(UK.del),onclick:()=>pdel(st,C)},'⌫'):
    h('button',{type:'button','data-k':'k'+k,class:'k13-key',onclick:()=>ptype(st,C,k)},k));
  C.upd=()=>{box.textContent=st.t;mk.disabled=!st.t;};
  return h('div',{class:'k13-ans am-pd'},h('div',{class:'k13-form'},h('div',{class:'k13-ln'},h('span',{class:'k13-tx'},tr(U.rowsL)),box)),h('div',{class:'k13-pad am-pad',role:'group','aria-label':tr(UK.pad)},keys,mk));
}
function ptype(st,C,d){if(S.busy||isDone())return;st.t=st.t.length>=2||st.t==='0'?d:st.t+d;C.upd();}
function pdel(st,C){if(S.busy||isDone())return;st.t=st.t.slice(0,-1);C.upd();}
function make(p,st,C){if(S.busy||isDone()||!st.t)return;const r=+st.t;st.t='';C.upd();
  if(r===0){S.fb=FB('no',()=>tr(U.zero),1);return Frame.refresh();}
  if(r>p.n){S.fb=FB('no',()=>t$(U.tooMany,{n:p.n}),1);return Frame.refresh();}
  st.m={mode:'r',r};C.render();commit(p,st,C);}
__wl('keydown',e=>{if(e.ctrlKey||e.metaKey||e.altKey||Frame.S.end||ACT||!PADON||PADON.p!==P()||isDone())return;const {p,st,C}=PADON;
  if(/^[0-9]$/.test(e.key)){ptype(st,C,e.key);e.preventDefault();}else if(e.key==='Backspace'){pdel(st,C);e.preventDefault();}
  else if(e.key==='Enter'&&!(document.activeElement&&document.activeElement.tagName==='BUTTON')){make(p,st,C);e.preventDefault();}});
function arrView(p,st){
  const dn=isDone(),n=p.n;
  if(dn){PADON=null;const mine=p.target?[p.target]:NEED(n).slice().reverse().map(([a,b])=>st.made.find(([r,c])=>r===b&&c===a)||[a,b]);   /* the book's order: 3 x 4, 2 x 6, 1 x 12 */
    const G=gallery(n,mine,{ok:1,cap:1,tags:!!p.target});CUR=null;VFIT=G.fit;return {vis:G.el};}
  if(dn&&p.target)st.m={mode:'c',c:p.target[1]};
  else if(dn&&st.m.mode!=='c'&&st.m.mode!=='r'){const l=st.made[st.made.length-1]||NEED(n)[0];st.m={mode:'c',c:l[1]};}
  if(dn&&!lay(n,st.m).full){const l=st.made[st.made.length-1]||NEED(n)[0];st.m={mode:'c',c:l[1]};}
  const C=tray(n,{m:()=>st.m,ok:()=>dn,drag:dn?null:{p,st}});
  ownFit(C);
  const kids=[C.T];
  if(!p.target){const L=listEl(n,st,dn);C.list=L.draw;kids.push(L.row);}
  const vis=h('div',{class:'k13-vis am-v'},kids);
  PADON=null;let ans=null;
  if(p.pad&&!dn){ans=padEl2(p,st,C);PADON={p,st,C};}
  FX.after(()=>C.A.classList.add('am-mv'),60);                                  /* slide the squares only after the first layout */
  return {vis,ans,cls:p.pad&&!dn?'am-lay':''};
}
KINDS.arr={
  init:p=>({m:p.pre?{mode:'c',c:p.pre[1]}:{mode:'heap'},made:p.pre?[p.pre.slice()]:[],t:''}),
  chip:p=>p.chip||U.cArr,
  view:arrView,
  can:(p,st)=>!isDone()&&st.made.length>0,
  check:(p,st)=>{const ms=missing(p.n,st.made);if(!ms.length)return finishPart();
    S.fb=FB('no',()=>ms.some(([a])=>a===1)?t$(U.chkOne,{n:p.n}):tr(U.chkMore),1);Frame.refresh();},
  hints:(p,st)=>[U.hA1,U.hA2,()=>{const ms=missing(p.n,st.made);if(!ms.length)return tr(U.hAll);return p.pad?(ms[0][0]===1?t$(U.hA3T1,{n:p.n}):t$(U.hA3T,{r:ms[0][0]})):t$(U.hA3D,{c:ms[0][1]});}],
  hint3:(p,st)=>{const ms=missing(p.n,st.made);if(!p.pad||!ms.length)return 0;st.t=String(ms[0][0]);return 1;},
  glow:()=>'.am-ar',how:p=>p.pad?U.howT:U.howD,
  done:p=>{const n=p.n,ps=NEED(n);return J13.isPrime(n)?t$(U.dPrime,{n}):t$(U.dList,{n,p:ps.map(pairTxt).join(' = '),f:J13.factors(n).join(', ')});}
};
KINDS.arr1=Object.assign({},KINDS.arr,{                                          /* the first part: Check grades the array on screen */
  init:()=>({m:{mode:'heap'},made:[],t:''}),
  can:(p,st)=>!isDone()&&st.m.mode!=='heap'&&lay(p.n,st.m).full,
  check:(p,st)=>{const g=lay(p.n,st.m),[R,C]=p.target;if(g.rows===R&&g.cols===C){st.made=[[R,C]];return finishPart();}
    S.fb=FB('no',()=>t$(U.notT,{r:g.rows,c:g.cols,R,C}),1);Frame.refresh();},
  hint3:()=>0,
  hints:p=>[U.h1a1,U.h1a2,U.h1a3],
  done:p=>t$(U.d1a,{R:p.target[0],C:p.target[1],n:p.n})});
/* the book's blanks for 12 (engine form) beside the 12 loose squares */
KINDS.fill=Object.assign({},KINDS.form,{view:(p,st)=>Object.assign(KINDS.form.view(p,st),{cls:'am-lay am-fill'}),chip:p=>p.chip});
let GAL=null;
VIS.heap={el:p=>{GAL=gallery(p.n,[[3,4],[2,6],[1,12]],{cap:isDone()});return GAL.el;},fit:()=>GAL&&GAL.fit()};   /* the book's p164 row of three */
VIS.primes={el:()=>{const a=tray(13,{m:()=>({mode:'c',c:13}),ok:isDone,center:1,noL:1}),b=tray(37,{m:()=>({mode:'c',c:37}),ok:isDone,center:1,noL:1});a.more=[b];CUR=a;
  return h('div',{class:'k13-vis am-v am-two'},a.T,b.T);},fit:()=>{if(CUR){CUR.fit();(CUR.more||[]).forEach(x=>x.fit());}}};
/* ======================= the parts ======================= */
const arrP=(n,o={})=>Object.assign({k:'arr',n,v:{n},q:J13.isPrime(n)?U.qPr:U.qArr,pad:n>15,h:[U.hA1,U.hA2,U.hA3D]},o);
const fillPart={k:'fill',n:12,q:U.qFill,chip:U.cFill,vis:'heap',v:{n:12},h:[U.hF1,U.hF2,U.hF3],
  f:{boxes:{a:{ans:12/FILL[0]},b:{ans:12/FILL[1]},c:{ans:12/FILL[2]},d:{ans:12/FILL[3]}},lines:[[FILL[0]+' ×',{b:'a'},'= 12'],[FILL[1]+' ×',{b:'b'},'= 12'],[FILL[2]+' ×',{b:'c'},'= 12'],[FILL[3]+' ×',{b:'d'},'= 12']]},
  miss:(g,st)=>{const ids=['a','b','c','d'],i=ids.findIndex(id=>g.bad[id]),a=FILL[i],v=+st.f.v[ids[i]];return t$(U.fMiss,{a,v,p:a*v,n:12});},
  done:()=>t$(U.fDone,{p:FILL.map(a=>a+' × '+12/a).join(' = '),n:12,f:J13.factors(12).join(', ')})};
const whyPart={k:'choice',q:U.qWhy,chip:U.cWhy,col:true,vis:'primes',h:[U.hW1,U.hW2,U.hW3],
  opts:[{id:'one',t:U.w1,ok:1},{id:'odd',t:U.w2,miss:U.m2},{id:'big',t:U.w3,miss:()=>t$(U.m3,{k:NEED(54).length})}],done:U.whyOk};
const STEPS_=[
 {id:'n15',dot:LN(U.dA,1),chip:U.c1a,pill:['3 × 5',U.p1b],parts:[{k:'arr1',n:15,v:{n:15,C:5,R:3},target:[3,5],q:U.q1a,chip:U.c1a,h:[U.h1a1,U.h1a2,U.h1a3]},arrP(15,{q:U.q1b,pre:[3,5]})]},
 {id:'n12',dot:LN(U.dA,2),chip:U.cArr,pill:[U.p12,U.pFill],parts:[arrP(12),fillPart]},
 {id:'n3',dot:LN(U.dA,3),chip:U.cArr,need:1,pill:['10'],parts:[arrP(10)]},
 {id:'n4',dot:LN(U.dA,4),chip:U.cArr,need:1,pill:['25'],parts:[arrP(25)]},
 {id:'n5',dot:LN(U.dA,5),chip:U.cArr,need:1,pill:['46'],parts:[arrP(46)]},
 {id:'n6',dot:LN(U.dA,6),chip:U.cWhy,pill:['13','37',U.pWhy],parts:[arrP(13),arrP(37),whyPart]}
];
/* ======================= self check: the brief's numbers must equal the computed ones ======================= */
function selfCheck(){const e=[],C=(c,m)=>{if(!c)e.push(m);};
  const want={15:[1,3,5,15],12:[1,2,3,4,6,12],10:[1,2,5,10],14:[1,2,7,14],20:[1,2,4,5,10,20],25:[1,5,25],32:[1,2,4,8,16,32],46:[1,2,23,46],54:[1,2,3,6,9,18,27,54],13:[1,13],37:[1,37]};
  Object.keys(want).forEach(n=>C(J13.factors(+n).join()===want[n].join(),'factors of '+n));
  C(J13.isPrime(13)&&J13.isPrime(37),'13, 37 prime');[15,12,10,14,20,25,32,46,54].forEach(n=>C(!J13.isPrime(n),n+' not prime'));
  C(FILL.map(a=>12/a).join()==='6,4,1,12','fill 6, 4, 1, 12');C(NEED(15).length===2&&has(NEED(15),3,5)&&has(NEED(15),1,15),'15: 1 x 15, 3 x 5');
  C(NEED(12).map(pairTxt).join()==='1 × 12,2 × 6,3 × 4','12: 1 x 12, 2 x 6, 3 x 4');C(NEED(54).length===4,'54 makes 4 arrays');C(NEED(25).length===2,'25: 1 x 25, 5 x 5');
  const steps=STEPS_.flatMap(s=>s.parts).filter(p=>p.n&&p.k!=='fill').map(p=>p.n);C(steps.join()==='15,15,12,10,25,46,13,37','order 15, 12, 10, 25, 46, 13/37');
  [15,12,10,14,20,25,32,46,54,13,37].forEach(n=>{for(let c=1;c<=n;c++){const L=lay(n,{mode:'c',c});C(L.full===(n%c===0),'snap rule '+n+'/'+c);}
    for(let r=1;r<=n;r++){const L=lay(n,{mode:'r',r});C(L.full===(n%r===0)&&L.rows===r,'rows rule '+n+'/'+r);}});
  Object.keys(U).forEach(k=>{const o=U[k];['en','hi','gu'].forEach(l=>{if(!o[l]||!String(o[l]).trim())e.push('string '+k+' has no '+l);});
    const ph=s=>[...new window.Set(s.match(/\{\w+\}/g)||[])].sort().join();if(ph(o.en)!==ph(o.hi)||ph(o.en)!==ph(o.gu))e.push('string '+k+': placeholders differ');});
  return e;}
Frame.css(`
.stage{background:#fff}
.stage .plate{display:none}
.am-v{display:flex;flex-direction:column;gap:.3rem;min-width:0}
.am-tr{position:relative;flex:1 1 0;min-height:0;overflow:hidden}
.am-dr{cursor:grab;touch-action:none;user-select:none;-webkit-user-select:none;border-radius:1rem}
.am-dr.am-grab{cursor:grabbing}
.am-dr:focus-visible{outline:3px solid var(--navy);outline-offset:-3px}
.am-two{gap:.4rem;flex-direction:row}   /* lead fix: the two prime trays side by side (stacked, each was 48 px tall on a landscape phone and cut its row) */
.am-ar{position:absolute;left:0;top:0;--s:20px}
.am-ar.am-ok{outline:3px solid var(--green);outline-offset:3px;border-radius:.3rem}
.am-c,.am-e{position:absolute;left:0;top:0;width:calc(var(--s)*.9);height:calc(var(--s)*.9);margin:calc(var(--s)*.05);box-sizing:border-box}
.am-c,.am-gc{background:#4A1F0C url(${IMG.am_choc}) center/100% 100%;border-radius:calc(var(--s)*.08)}
.am-ar.am-bar .am-c{width:var(--s);height:var(--s);margin:0;border-radius:0}
.am-eq{position:absolute;transform:translateX(-50%);white-space:nowrap;color:#1B1F27;font-weight:800;line-height:1.3;font-size:max(15px,1.25rem,calc(var(--fs)*1));pointer-events:none}
.am-gal{display:flex;flex-wrap:wrap;align-content:safe center;align-items:flex-end;justify-content:center;gap:.5rem 1.6rem;min-height:0;overflow:hidden;padding:.2rem .5rem}
.am-gi{display:flex;flex-direction:column;align-items:center;gap:.15rem;padding:3px;border-radius:.4rem;max-width:100%}
.am-gi.am-ok{outline:2px solid var(--green)}
.am-gg{display:grid;grid-auto-rows:var(--s)}
.am-gc{width:var(--s);height:var(--s);border-radius:0}
.am-gq,.am-bk b{color:#1B1F27;font-weight:800;white-space:nowrap;font-size:max(15px,1.25rem,calc(var(--fs)*1));line-height:1.25}
.am-bk{display:grid;grid-template-columns:repeat(5,auto);justify-content:center;justify-items:center;column-gap:.35rem}
.am-dn{font-style:normal;font-weight:800;font-size:max(14px,1.05rem);line-height:1;color:#1B1F27}
.am-tg{padding:.05rem .8rem;border:2px solid #23262E;white-space:nowrap;color:#1B1F27;font-weight:800;font-size:max(14px,1.05rem,calc(var(--fs)*.85));line-height:1.3}
.am-tg.fa{background:#FFE08F}.am-tg.mu{background:#F5B6CB}
@container (max-height:300px){.am-gq,.am-bk b,.am-eq{font-size:max(14px,1rem)}.am-dn{font-size:13px;line-height:.8}.am-tg{line-height:1.15;font-size:14px}}
.am-mv .am-c{transition:transform .22s ease-out}
.am-c.lo{background:linear-gradient(rgba(255,225,225,.62),rgba(255,225,225,.62)),url(${IMG.am_choc}) center/100% 100%;outline:2px dashed var(--red);outline-offset:-1px}
.am-gap{position:absolute;display:flex;align-items:center;justify-content:center;font-style:normal;font-weight:800;color:var(--navy);font-size:max(14px,calc(var(--s)*.7));line-height:1}
.am-e{border:2px dashed var(--red-d);opacity:.75}
.am-ls{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:.25rem .4rem;min-height:2.5rem;padding:.2rem .6rem;border-radius:1.2rem;background:#F6F8FB;border:1.5px solid var(--line)}
.am-lb{font-size:max(14px,.95rem,calc(var(--fs)*.8));font-weight:800;color:var(--grey);white-space:nowrap}
.am-pr{padding:.05rem .7rem;border-radius:1rem;border:2px solid var(--soft-b);background:#fff;color:var(--navy);font-size:max(15px,1.05rem,calc(var(--fs)*.85));font-weight:800;white-space:nowrap}
.am-pr.ok{border-color:var(--green);background:var(--green-bg);color:var(--green-d)}
.k13-cnt,.k13-pad,.k13-form,.k13-opts{border:1.5px solid var(--line)}
.am-rb{display:inline-flex;align-items:center;justify-content:center}
.am-fill .k13-form{display:grid;grid-template-columns:auto auto;column-gap:1rem;justify-items:center}
@container (min-aspect-ratio:7/5){
 .am-lay{display:grid;grid-template-columns:minmax(0,1fr) auto;grid-template-rows:auto minmax(0,1fr);column-gap:.4rem}
 .am-lay>.k13-top{grid-column:1/-1}
 .am-lay>.k13-vis{grid-column:1;grid-row:2;margin:0 0 0 .7rem}
 .am-lay>.k13-bot{grid-column:2;grid-row:2;margin:auto 0;padding:0 .7rem 0 0}
 .am-lay .am-pad{grid-template-columns:repeat(3,var(--k))}
}
@container (max-height:360px){.haspl .k13-top .caps{display:none}}
/* CV landscape-phone mount: Rows box + 4-row pad overflowed by 5px */
@container (max-height:310px){.am-lay .k13-pad{gap:2px;padding:.1rem}.am-lay .am-pd{gap:2px}.am-lay .am-pd .k13-form{padding-block:0}}
`);
window.AM={...K13init({title:L('Array Maker','सारणी बनाएँ','હાર-રચના બનાવો'),hook:'AM',steps:STEPS_,end:{remember:[U.rem1,U.rem2,U.rem3],think:U.think},selfCheck,
  api:{corner:c=>CUR&&CUR.cornerAt(c),cornerNow:()=>CUR&&CUR.cornerNow(),cur:()=>CUR,STEPS_}})};


  // ---- end of the page's script ----

  const __api = {
    // press the page's own language pill (data-k="lhi"): each tool's handler also refreshes its message / hint, which S.lang alone would not
    setLang(l: Lang) {
      if (Frame.S.lang === l) return;
      const b = __vapp.querySelector('[data-k="l' + l + '"]') as HTMLElement | null;
      if (b) b.click(); else Frame.setLang(l);
    },
    getState() { return { lang: Frame.S.lang, finished: __fired }; },
  };
  // host protocol: ready once, `finished` once per run (re-armed when the child starts again), commands from the host
  let __fired = false;
  const __state = () => __post({ type: 'state', state: __api.getState() });
  const __mo = new MutationObserver(() => {
    const end = !!__vapp.querySelector('.work.end');
    if (end && !__fired) {
      __fired = true;
      __post({ type: 'event', name: 'finished', detail: { toolId: TOOL_ID, mediaId: TOOL_ID, doneId: DONE_ID, evaluated: true } });
      __state();
    } else if (!end && __fired) { __fired = false; __state(); }
  });
  __mo.observe(__vapp, { childList: true, subtree: true });
  __wl('message', (e: any) => {
    const m = e && e.data;
    if (!m || m.type !== 'command') return;
    let result: any = null;
    try {
      if (m.method === 'setLang') { __api.setLang(normLang(m.args && m.args[0])); result = true; __state(); }
      else if (m.method === 'getState') result = __api.getState();
    } catch (err) { result = String(err); }
    __post({ type: 'response', id: m.id, result });
  });
  __post({ type: 'ready', toolId: TOOL_ID, toolKey: 'class5_ch13_array_maker' });
  __state();
  return {
    api: __api,
    fit: __fit,
    dispose() {
      __mo.disconnect();
      __off.forEach((f) => { try { f(); } catch (e) {} });
      __tm.forEach((i) => window.clearTimeout(i));
      __iv.forEach((i) => window.clearInterval(i));
      __raf.forEach((i) => window.cancelAnimationFrame(i));
      try { if (window.speechSynthesis) window.speechSynthesis.cancel(); } catch (e) {}
      while (__vapp.firstChild) __vapp.removeChild(__vapp.firstChild);
      while (__vportal.firstChild) __vportal.removeChild(__vportal.firstChild);
      __sty.forEach((s) => { if (s.parentNode) s.parentNode.removeChild(s); });
    },
  };
}

function Tool(props: any) {
  const outer = useRef<HTMLDivElement | null>(null);
  const apiRef = useRef<any>(null);

  useEffect(() => {
    const el = outer.current;
    if (!el) return;
    const h = boot(el, { lang: normLang(props.lang) });
    apiRef.current = h.api;
    const vr = el.querySelector('#vroot') as HTMLElement;
    let last = vr.clientWidth + 'x' + vr.clientHeight, raf = 0;
    const ro = typeof ResizeObserver === 'undefined' ? null : new ResizeObserver(() => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(() => {
        const k = vr.clientWidth + 'x' + vr.clientHeight;
        if (k === last) return;
        last = k;
        h.fit();
        window.dispatchEvent(new window.Event('resize'));   // the page re-lays itself out on resize
      });
    });
    if (ro) ro.observe(el);
    return () => {
      if (ro) ro.disconnect();
      cancelAnimationFrame(raf);
      h.dispose();
      apiRef.current = null;
    };
  }, []);

  useEffect(() => { const a = apiRef.current; if (a) a.setLang(normLang(props.lang)); }, [props.lang]);

  return (
    <div
      ref={outer}
      id="vtool"
      data-tool-id={TOOL_ID}
      style={{
        // the mandatory root-sizing recipe (all four lines); the page draws into an absolutely placed #vroot, so it fills whatever the mount gives
        width: '100%', height: 'auto', minHeight: '100%', maxHeight: 'calc(100dvh - 32px)', alignSelf: 'stretch',
        position: 'relative', lineHeight: 'normal',
        ['--vw' as any]: '8px', ['--vh' as any]: '4.5px', ['--rem' as any]: '16px',
      }}
    >
      <Stage />
    </div>
  );
}

export default Tool;
