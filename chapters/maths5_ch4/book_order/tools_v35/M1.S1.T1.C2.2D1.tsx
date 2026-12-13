// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be pulled in; effects use useEffect only (the live CV compiler has no layout-effect hook).
// Port of ops/share/thahimeena_new_tools/ch4/class5_ch4_balance_sums.html ("Balance the Sums", slot M1.S1.T1.C2.2D1).
// SAME markup, SAME CSS, SAME script: boot() runs the page's engine inside the component's own box. Forced differences, nothing else:
//   - a component has no window of its own: rem / vh / vw / @media are read from the MOUNT BOX (--rem --vh --vw, @container vroot);
//   - the page's document / location / timers are small stand-ins, so two tools never share a DOM and unmounting stops everything;
//   - props.lang drives the page's own language switch (S.lang), which stays visible exactly as in the page.

const TOOL_ID = 'M1.S1.T1.C2.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const IMG={};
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

//@title Balance the Sums
//@allow-svg user-approved 2026-11-19: the trains and hills are copied exactly from the user's balance-the-sums-gap-ribbon.html
/* M1.S1.T1.C2.2D1 "Balance the Sums" — LP tool (Exploration). Tap one card in each group, press Swap, and watch both sums move by the same amount in opposite ways
   on the GAP RIBBON: a number line with a pink pin (Group 1) and a yellow pin (Group 2) at the two sums, a ribbon + Gap chip between them and the Equal point.
   Opening (which group is bigger) -> Activity 1 (guided) -> Activity 2 (guided) -> Activity 3 (two swaps) -> Star puzzles (a)-(d) -> odd-gap round.
   The stage (scenery, ribbon, trains, trays, cards, change badges, wording of the swap/win lines, odd-gap round) is ported from the user's pasted
   balance-the-sums-gap-ribbon.html (2026-11-19); the state, steps, guess chips, LP feedback and hint ladder are unchanged.
   The tool COMPUTES everything (sums, gap, fewest moves by search, which swaps work) - nothing about a puzzle's answer is hard-coded, so any valid way is accepted. */
const U={
  grp:L('Group {n}','समूह {n}','જૂથ {n}'),sum:L('Sum {n}','योग {n}','સરવાળો {n}'),gap:L('Gap {n}','अंतर {n}','તફાવત {n}'),mv:L('Moves: {n}','चालें: {n}','ચાલ: {n}'),
  fewest:L('Fewest moves','सबसे कम चालें','સૌથી ઓછી ચાલ'),swap:L('Swap','अदला-बदली','અદલાબદલી'),
  oq:L("Nazrana's two groups of cards. Which group adds up to more? Tap it.","नज़राना के कार्डों के दो समूह। किस समूह का योग ज़्यादा है? उसे छुएँ।","નઝરાનાના કાર્ડના બે જૂથ. કયા જૂથનો સરવાળો વધારે છે? તેને અડો."),
  ook:L('Yes, Group {k} is bigger. The gap is {g}. Now make both sums equal!','हाँ, समूह {k} बड़ा है। अंतर {g} है। अब दोनों जोड़ बराबर करो!','હા, જૂથ {k} મોટું છે. અંતર {g} છે. હવે બંને સરવાળા સરખા કરો!'),
  ono:L('Not quite. Add the cards in each group and try again.','ठीक नहीं। हर समूह के कार्ड जोड़कर फिर कोशिश करो।','બરાબર નથી. દરેક જૂથના કાર્ડ ઉમેરીને ફરી પ્રયત્ન કરો.'),
  a1q:L('Swap the 4 and the 5 and watch the sums.','4 और 5 की अदला-बदली करें और योग देखें।','4 અને 5 ની અદલાબદલી કરો અને સરવાળા જુઓ.'),
  a1g:L("Group 1's sum:",'समूह 1 का योग:','જૂથ 1 નો સરવાળો:'),up:L('goes up','बढ़ेगा','વધશે'),dn:L('goes down','घटेगा','ઘટશે'),sm:L('stays the same','वही रहेगा','એટલો જ રહેશે'),
  a1no:L('Group 1 gets the 5 and gives away the 4. Is 5 more or less than 4?','समूह 1 को 5 मिलता है और 4 निकल जाता है। 5, 4 से ज़्यादा है या कम?','જૂથ 1 ને 5 મળે છે અને 4 જાય છે. 5, 4 કરતાં વધારે છે કે ઓછું?'),
  a1ok:L('Good guess. Now tap the 4, then the 5, and press Swap.','अच्छा अनुमान। अब 4 छुएँ, फिर 5, और अदला-बदली दबाएँ।','સારો અંદાજ. હવે 4 અડો, પછી 5, અને અદલાબદલી દબાવો.'),
  a1res:L('The gap went from {a} to {b}. {w}','अंतर {a} से {b} हो गया। {w}','તફાવત {a} થી {b} થયો. {w}'),
  a1why:L('5 is 1 more than 4, so Group 1 went up by 1 and Group 2 went down by 1.','5, 4 से 1 ज़्यादा है, इसलिए समूह 1 का योग 1 बढ़ा और समूह 2 का 1 घटा।','5, 4 કરતાં 1 વધારે છે, તેથી જૂથ 1 નો સરવાળો 1 વધ્યો અને જૂથ 2 નો 1 ઘટ્યો.'),
  a1other:L('That is a swap too. Press Reset, then swap the 4 and the 5.','यह भी एक अदला-बदली है। दोबारा दबाएँ, फिर 4 और 5 की अदला-बदली करें।','આ પણ એક અદલાબદલી છે. ફરી દબાવો, પછી 4 અને 5 ની અદલાબદલી કરો.'),
  a2q:L('Make both sums equal with one swap.','एक अदला-बदली से दोनों योग बराबर करें।','એક અદલાબદલીથી બંને સરવાળા સરખા કરો.'),
  a2g:L('Each sum must move:','हर योग को खिसकना होगा:','દરેક સરવાળો ખસવો પડશે:'),
  a2no:L('The two sums must meet in the middle. How far is {s} from the middle?','दोनों योगों को बीच में मिलना है। {s} बीच से कितना दूर है?','બંને સરવાળા વચ્ચે મળવા જોઈએ. {s} વચ્ચેથી કેટલો દૂર છે?'),
  a2ok:L('Yes: each sum moves {h}. Now find the two cards that are {h} apart.','हाँ: हर योग {h} खिसकेगा। अब वे दो कार्ड खोजें जिनमें {h} का अंतर है।','હા: દરેક સરવાળો {h} ખસશે. હવે {h} ના તફાવતવાળી બે કાર્ડ શોધો.'),
  a2why:L('{b} is {d} more than {a}, so {s1} + {d} = {m} and {s2} − {d} = {m}: both sums met in the middle.','{b}, {a} से {d} ज़्यादा है, इसलिए {s1} + {d} = {m} और {s2} − {d} = {m}: दोनों योग बीच में मिले।','{b}, {a} કરતાં {d} વધારે છે, તેથી {s1} + {d} = {m} અને {s2} − {d} = {m}: બંને સરવાળા વચ્ચે મળ્યા.'),
  a3q:L('One swap is not enough here. Make both sums equal.','यहाँ एक अदला-बदली काफ़ी नहीं है। दोनों योग बराबर करें।','અહીં એક અદલાબદલી પૂરતી નથી. બંને સરવાળા સરખા કરો.'),
  a3g:L('It will take:','इसमें लगेंगी:','તેમાં લાગશે:'),one:L('1 swap','1 अदला-बदली','1 અદલાબદલી'),two:L('2 swaps','2 अदला-बदली','2 અદલાબદલી'),
  gno:L('Half of the gap is {h}. Look at the cards: is there a pair that is {h} apart?','अंतर का आधा {h} है। कार्ड देखें: क्या कोई जोड़ी है जिसमें {h} का अंतर हो?','તફાવતનો અડધો ભાગ {h} છે. કાર્ડ જુઓ: શું {h} ના તફાવતવાળી કોઈ જોડી છે?'),
  gok:L('Good guess. Make the swaps.','अच्छा अनुमान। अब अदला-बदली करें।','સારો અંદાજ. હવે અદલાબદલી કરો.'),
  each:L('Each swap moved {d}: ','हर अदला-बदली में {d} खिसका: ','દરેક અદલાબદલીમાં {d} ખસ્યું: '),
  eachDiff:L('The swaps moved {d}: ','अदला-बदली में {d} खिसका: ','અદલાબદલીમાં {d} ખસ્યું: '),
  eqs:L('{x1} = {m} and {x2} = {m}.','{x1} = {m} और {x2} = {m}।','{x1} = {m} અને {x2} = {m}.'),
  works:L('This way works too.','यह तरीका भी सही है।','આ રીત પણ ચાલે છે.'),
  sq:L('Make both sums equal. Use the fewest moves.','दोनों योग बराबर करें। कम से कम चालें लें।','બંને સરવાળા સરખા કરો. ઓછામાં ઓછી ચાલ લો.'),
  sbook:L('Interchange pairs of numbers between the two groups to make their sums equal. Try to do this using the least number of moves.','दोनों समूहों के बीच संख्याओं के जोड़े बदलकर उनके योग बराबर करें। कम से कम चालों में ऐसा करने की कोशिश करें।','બંને જૂથ વચ્ચે સંખ્યાઓની જોડી બદલીને તેમના સરવાળા સરખા કરો. ઓછામાં ઓછી ચાલમાં આમ કરવાનો પ્રયત્ન કરો.'),
  sg:L('I will need:','मुझे लगेंगी:','મને લાગશે:'),m1:L('1 move','1 चाल','1 ચાલ'),m2:L('2 moves','2 चालें','2 ચાલ'),
  swhy:L('{b} is {d} more than {a}, so {s1} + {d} = {m} and {s2} − {d} = {m}.','{b}, {a} से {d} ज़्यादा है, इसलिए {s1} + {d} = {m} और {s2} − {d} = {m}।','{b}, {a} કરતાં {d} વધારે છે, તેથી {s1} + {d} = {m} અને {s2} − {d} = {m}.'),
  more:L('That took {n}. Can you do it in {m}? Press Reset to try.','इसमें {n} लगीं। क्या इसे {m} में कर सकते हो? फिर से दबाकर कोशिश करो।','આમાં {n} લાગી. શું {m} માં કરી શકો? ફરી બટન દબાવીને પ્રયત્ન કરો.'),
  same:L('Those two cards are the same, so nothing changed.','ये दोनों कार्ड एक जैसे हैं, इसलिए कुछ नहीं बदला।','આ બંને કાર્ડ સરખા છે, તેથી કંઈ બદલાયું નહીં.'),
  big:L('The gap got bigger: it was {a} and is now {b}. Try two cards that are closer in value.','अंतर बढ़ गया: पहले {a} था, अब {b} है। ऐसी दो कार्ड आज़माएँ जिनके मान पास-पास हों।','તફાવત વધી ગયો: પહેલાં {a} હતો, હવે {b} છે. એવી બે કાર્ડ અજમાવો જેની કિંમત નજીક હોય.'),
  tip:L('The pins crossed over: Group {g} is now the bigger sum. Try cards that are closer in value.','पिन आपस में पार हो गईं: अब समूह {g} का योग बड़ा है। ऐसे कार्ड आज़माएँ जिनके मान पास-पास हों।','પિન એકબીજાને પાર કરી ગઈ: હવે જૂથ {g} નો સરવાળો મોટો છે. નજીકની કિંમતવાળાં કાર્ડ અજમાવો.'),
  near:L('The gap is smaller, but not zero. Each sum must move {h}, and this swap moved each sum only {d}.','अंतर कम हुआ, पर शून्य नहीं। हर योग को {h} खिसकना है, और इस अदला-बदली में हर योग सिर्फ़ {d} खिसका।','તફાવત ઓછો થયો, પણ શૂન્ય નથી. દરેક સરવાળો {h} ખસવો જોઈએ, અને આ અદલાબદલીમાં દરેક સરવાળો ફક્ત {d} ખસ્યો.'),
  after:L('You swapped {a} ↔ {b}. One sum went up by {d}, the other went down by {d}. Gap {o} → {n}.','तुमने {a} ↔ {b} बदला। एक जोड़ {d} बढ़ा, दूसरा {d} घटा। अंतर {o} → {n}।','તમે {a} ↔ {b} બદલ્યું. એક સરવાળો {d} વધ્યો, બીજો {d} ઘટ્યો. અંતર {o} → {n}.'),
  h1:L('Which group has the bigger sum? Look at the gap tag.','किस समूह का योग बड़ा है? अंतर वाला टैग देखें।','કયા જૂથનો સરવાળો મોટો છે? તફાવતનું ટૅગ જુઓ.'),
  h2o:L('Add the cards in each group. The pin that sits further right is the bigger sum.','हर समूह के कार्ड जोड़ें। जो पिन ज़्यादा दाईं ओर है, उसका योग बड़ा है।','દરેક જૂથના કાર્ડ ઉમેરો. જે પિન વધુ જમણી બાજુ છે તેનો સરવાળો મોટો છે.'),
  h2a1:L('The 4 and the 5 are glowing. Group 1 gets the 5 and gives away the 4.','4 और 5 चमक रहे हैं। समूह 1 को 5 मिलता है और 4 निकल जाता है।','4 અને 5 ચમકે છે. જૂથ 1 ને 5 મળે છે અને 4 જાય છે.'),
  h2arrows:L('Look at the arrows: each sum must move to the middle. The number on the arrow is how far.','तीरों को देखें: हर योग को बीच तक जाना है। तीर पर लिखी संख्या दूरी है।','તીર જુઓ: દરેક સરવાળો વચ્ચે જવો જોઈએ. તીર પરની સંખ્યા અંતર છે.'),
  h2gap:L('The gap tag is glowing. Half of the gap is how far each sum must move.','अंतर वाला टैग चमक रहा है। अंतर का आधा हर योग के खिसकने की दूरी है।','તફાવતનું ટૅગ ચમકે છે. તફાવતનો અડધો ભાગ દરેક સરવાળો ખસવાનું અંતર છે.'),
  h3a1:L('Is 5 more than 4? Then Group 1 goes up. Tap the 4, then the 5, then press Swap.','क्या 5, 4 से ज़्यादा है? तो समूह 1 बढ़ेगा। 4 छुएँ, फिर 5, फिर अदला-बदली दबाएँ।','શું 5, 4 કરતાં વધારે છે? તો જૂથ 1 વધશે. 4 અડો, પછી 5, પછી અદલાબદલી દબાવો.'),
  h3pair:L('These two cards are the right pair. Only Swap is left to press.','ये दो कार्ड सही जोड़ी हैं। बस अदला-बदली दबानी है।','આ બે કાર્ડ સાચી જોડી છે. બસ અદલાબદલી દબાવવાની છે.'),
  h3a3:L('Now find another pair that moves the same.','अब ऐसी दूसरी जोड़ी खोजें जो उतना ही खिसकाए।','હવે એટલું જ ખસેડે એવી બીજી જોડી શોધો.'),
  hdone:L('This one is finished. Press Next.','यह पूरा हो गया। आगे दबाएँ।','આ પૂરું થયું. આગળ દબાવો.'),
  rem1:L('A swap moves the same amount from one group to the other.','एक अदला-बदली एक समूह से दूसरे समूह में उतनी ही मात्रा खिसकाती है।','એક અદલાબદલી એક જૂથમાંથી બીજા જૂથમાં એટલી જ માત્રા ખસેડે છે.'),
  rem2:L('To make two sums equal, both sums must move to the middle.','दो योग बराबर करने के लिए दोनों योगों को बीच तक आना होगा।','બે સરવાળા સરખા કરવા માટે બંને સરવાળા વચ્ચે આવવા જોઈએ.'),
  think:L('Two groups have the sums 30 and 40: how far must each sum move to meet in the middle?','दो समूहों के योग 30 और 40 हैं: बीच में मिलने के लिए हर योग को कितना खिसकना होगा?','બે જૂથના સરવાળા 30 અને 40 છે: વચ્ચે મળવા માટે દરેક સરવાળો કેટલો ખસવો પડશે?'),
  msel:L('Now tap a card in the other group.','अब दूसरे समूह का एक कार्ड टैप करो।','હવે બીજા જૂથનું એક કાર્ડ ટેપ કરો.'),
  win:L('Equal! Both sums are {s}.','बराबर! दोनों जोड़ {s} हैं।','સરખું! બંને સરવાળા {s} છે.'),
  fwst:L('Done in {n}, the fewest possible!','{n} में हो गया, सबसे कम!','{n} માં થઈ ગયું, સૌથી ઓછી!'),
  eqw:L('Equal!','बराबर!','સરખું!'),eqp:L('Equal point','बराबर बिंदु','સરખું બિંદુ'),
  cant:L("It can't be done",'यह नहीं हो सकता','આ થઈ શકે નહીં'),
  oddq:L('Can you make both sums equal? Try it!','क्या दोनों जोड़ बराबर हो सकते हैं? कोशिश करो!','શું બંને સરવાળા સરખા થઈ શકે? પ્રયત્ન કરો!'),
  mcant:L('Right! An odd gap can never become equal: every swap changes the gap by an even number.','सही! विषम अंतर कभी बराबर नहीं हो सकता, क्योंकि हर अदला-बदली अंतर को सम संख्या से बदलती है।','સાચું! એકી અંતર ક્યારેય સરખું થઈ શકે નહીં, કારણ કે દરેક અદલાબદલી અંતરને સમ સંખ્યાથી બદલે છે.'),
  h1odd:L('Look at the gap. Both pins must meet at the Equal point.','अंतर देखो। दोनों पिन बराबर बिंदु पर मिलनी चाहिए।','અંતર જુઓ. બંને પિન સરખા બિંદુ પર મળવી જોઈએ.'),
  h2odd:L('Each swap changes the gap by twice a number. Watch the gap after each swap: is it odd or even?','हर अदला-बदली अंतर को किसी संख्या के दोगुने से बदलती है। हर बार अंतर देखो: वह सम है या विषम?','દરેક અદલાબદલી અંતરને કોઈ સંખ્યાના બમણાથી બદલે છે. દર વખતે અંતર જુઓ: તે સમ છે કે એકી?'),
  h3odd:L('Twice any number is even. Can an odd gap ever become zero?','किसी भी संख्या का दोगुना सम होता है। क्या विषम अंतर कभी शून्य हो सकता है?','કોઈ પણ સંખ્યાનો બમણો સમ હોય. શું એકી અંતર ક્યારેય શૂન્ય થઈ શકે?'),
  dotOdd:L('Odd gap','विषम अंतर','એકી અંતર'),
  goalOdd:L('Equal sums?','क्या बराबर?','સરખા સરવાળા?'),
  dotOpen:L('Opening','शुरुआत','શરૂઆત'),dotA:L('Activity','गतिविधि','પ્રવૃત્તિ'),dotS:L('Star puzzle','स्टार पहेली','સ્ટાર કોયડો')
};
/* ---------- the puzzles ---------- */
const STEPS=[
  {id:'open',g1:[1,2,7,9],g2:[3,4,5,9]},
  {id:'a1',g1:[4,6,10],g2:[5,9,12],goal:L('Swap 4 and 5','4 और 5 की अदला-बदली','4 અને 5 ની અદલાબદલી'),q:U.a1q,guess:{lab:U.a1g,opts:[['up',U.up],['dn',U.dn],['sm',U.sm]],right:'up'},pair:[4,5]},
  {id:'a2',g1:[4,6,10],g2:[5,9,12],goal:L('Equal in 1 move','1 चाल में बराबर','1 ચાલમાં સરખા'),q:U.a2q,guess:{lab:U.a2g,right:'half'},fewest:1,pair:[6,9]},
  {id:'a3',g1:[4,9,13,17],g2:[6,10,15,20],goal:L('Equal sums','बराबर योग','સરખા સરવાળા'),q:U.a3q,guess:{lab:U.a3g,opts:[['1',U.one],['2',U.two]],right:'fewest'},fewest:2,badge:1,ex:[[[4,6],[13,15]]]},
  {id:'s1',star:1,g1:[1,2,7,9],g2:[3,4,5,9],goal:L('Fewest moves','सबसे कम चालें','સૌથી ઓછી ચાલ'),q:U.sq,book:1,guess:{lab:U.sg,opts:[['1',U.m1],['2',U.m2]],right:'fewest'},badge:1,ex:[[[2,3]]]},
  {id:'s2',star:2,g1:[5,7,12,15],g2:[9,11,13,14],goal:L('Fewest moves','सबसे कम चालें','સૌથી ઓછી ચાલ'),q:U.sq,guess:{lab:U.sg,opts:[['1',U.m1],['2',U.m2]],right:'fewest'},badge:1,ex:[[[5,9]],[[7,11]]]},
  {id:'odd',odd:1,g1:[2,4,6,9],g2:[1,3,5,7],goal:U.goalOdd,q:U.oddq}      /* from the pasted HTML: a gap that can never be closed -> "It can't be done" */
];
const sum=a=>a.reduce((x,y)=>x+y,0);
/* fewest swaps (one card from each group per swap) that make the sums equal: breadth-first search, depth <= 4 (-1 = it cannot be done) */
function fewestSwaps(g1,g2){
  let lay=[[g1,g2]];const seen=new window.Set();
  for(let d=0;d<=4;d++){
    if(lay.some(([a,b])=>sum(a)===sum(b)))return d;
    const nx=[];
    for(const [a,b] of lay)for(let i=0;i<a.length;i++)for(let j=0;j<b.length;j++){
      const x=a.slice(),y=b.slice();[x[i],y[j]]=[y[j],x[i]];
      const k=x.slice().sort((p,q)=>p-q)+'|'+y.slice().sort((p,q)=>p-q);if(!seen.has(k)){seen.add(k);nx.push([x,y]);}
    }
    lay=nx;
  }
  return -1;
}
STEPS.forEach(s=>{s.fewest=fewestSwaps(s.g1,s.g2);});     /* computed, never typed in */
const swTxt=n=>Frame.S.lang==='hi'?n+' अदला-बदली':Frame.S.lang==='gu'?n+' અદલાબદલી':n+(n==1?' swap':' swaps');

/* ---------- state ---------- */
const S={i:0,g:[[],[]],sel:[null,null],moves:0,swaps:[],guess:null,guessOk:false,opened:0,fb:null,done:STEPS.map(()=>false),hl:0,hlKey:'',busy:false,pulse:null,arrows:false,gapGlow:false,badgeLit:false,sh:0};
let uid=0,TOK=0;
const T=()=>STEPS[S.i];
const gsum=k=>sum(S.g[k].map(x=>x.v));
const grpOf=id=>S.g[0].some(s=>s.id===id)?0:1;
function load(i){
  TOK++;const st=STEPS[i];S.i=i;uid=0;
  S.g=[st.g1.map(v=>({id:++uid,v})),st.g2.map(v=>({id:++uid,v}))];
  S.sel=[null,null];S.moves=0;S.swaps=[];S.guess=null;S.guessOk=false;S.opened=0;S.hl=0;S.hlKey='';S.busy=false;S.arrows=false;S.gapGlow=false;S.badgeLit=false;S.sh=0;
  S.guessOk=!st.guess;
  S.fb=st.id==='open'?null:(st.book?{kind:'info',txt:tr(U.sbook)}:null);S.pulse=st.id==='a1'?'pair':null;
  Frame.paint();
  if(S.pulse)FX.after(()=>pulseSlips(st.pair),350);
}
function restart(){S.done=STEPS.map(()=>false);load(0);}
const slipEl=id=>$('[data-slip="'+id+'"]',Frame.stage);
function pulseSlips(vals){
  /* pulse the first card (per group) whose value is in `vals` */
  const picked=new window.Set();
  for(const k of [0,1])for(const s of S.g[k])if(vals.includes(s.v)&&!picked.has(s.v)){picked.add(s.v);FX.pulse(slipEl(s.id));}
}
function exactPairs(){   /* a card pair that gets one swap closer to equal (search; used only by hint rung 3) */
  const x0=S.g[0].map(s=>s.v),y0=S.g[1].map(s=>s.v),cur=fewestSwaps(x0,y0);if(cur<1)return null;
  for(const a of S.g[0])for(const b of S.g[1]){
    const x=x0.slice(),y=y0.slice();x[S.g[0].indexOf(a)]=b.v;y[S.g[1].indexOf(b)]=a.v;
    if(fewestSwaps(x,y)===cur-1)return [a,b];
  }
  return null;
}
/* ---------- actions ---------- */
function pickPan(k){
  if(T().id!=='open'||S.opened)return;
  const sA=gsum(0),sB=gsum(1),big=sA>sB?0:1;
  if(k===big){S.opened=1;S.fb={kind:'ok',txt:t$(U.ook,{k:big+1,g:Math.abs(sA-sB)})};S.done[0]=true;S.pulse=null;Frame.refresh();refreshChips();const p=V.pan&&V.pan[k];if(p){p.classList.add('ok');FX.beat(p,'bounce');}}
  else{S.fb={kind:'no',txt:tr(U.ono),shake:true};Frame.refresh();(V.pins||[]).forEach(p=>FX.pulse($('.bs-box',p)));}
}
function pickSlip(k,id){
  if(S.busy||T().id==='open')return;
  if(T().guess&&!S.guessOk)return nudgeGuess();
  S.sel[k]=S.sel[k]===id?null:id;
  S.fb=S.sel.filter(x=>x!=null).length===1?{kind:'info',txt:tr(U.msel)}:null;
  paintSel();Frame.refresh();
}
function nudgeGuess(){S.fb={kind:'info',txt:tr(T().guess.lab)};Frame.refresh();document.querySelectorAll('[data-k^="gs"]').forEach(b=>FX.pulse(b));}
function paintSel(){document.querySelectorAll('.bs-slip').forEach(e=>{const id=+e.dataset.slip;e.classList.toggle('sel',S.sel.includes(id));});}
function guess(key){
  const t=T();if(S.busy||S.guessOk)return;S.guess=key;
  const half=Math.abs(sum(t.g2)-sum(t.g1))/2;let right=false;
  if(t.guess.right==='half')right=+key===half;
  else if(t.guess.right==='fewest')right=+key===t.fewest;
  else right=key===t.guess.right;
  if(right){S.guessOk=true;S.fb={kind:'ok',txt:t.id==='a1'?tr(U.a1ok):t.id==='a2'?t$(U.a2ok,{h:half}):tr(U.gok)};}
  else{
    S.guess=key;
    if(t.id==='a1'){S.fb={kind:'no',txt:tr(U.a1no),shake:true};pulseSlips(t.pair);}
    else if(t.id==='a2'){S.fb={kind:'no',txt:t$(U.a2no,{s:Math.min(sum(t.g1),sum(t.g2))}),shake:true};const g=$('.bs-gap',Frame.stage);if(g)FX.pulse(g);}
    else S.fb={kind:'no',txt:t$(U.gno,{h:half}),shake:true};
  }
  Frame.refresh();
  if(right&&t.id==='a1')FX.after(()=>pulseSlips(t.pair),200);
}
function doSwap(){
  if(S.busy||S.sel[0]==null||S.sel[1]==null)return;
  const t=T(),a=S.g[0].find(s=>s.id===S.sel[0]),b=S.g[1].find(s=>s.id===S.sel[1]);if(!a||!b)return;
  if(a.v===b.v){S.sel=[null,null];paintSel();S.fb={kind:'info',txt:tr(U.same)};Frame.refresh();return;}   /* nothing moves, Moves stays the same */
  const before=[gsum(0),gsum(1)],gapB=Math.abs(before[1]-before[0]),sgnB=Math.sign(before[1]-before[0]);
  S.busy=true;S.fb=null;S.pulse=null;S.arrows=false;S.gapGlow=false;hideBadges();Frame.refresh();
  const ia=S.g[0].indexOf(a),ib=S.g[1].indexOf(b);S.g[0][ia]=b;S.g[1][ib]=a;
  S.sel=[null,null];S.moves++;S.swaps.push([a.v,b.v]);paintSel();
  const tok=TOK,after=[gsum(0),gsum(1)];
  [a,b].forEach(s=>{const e=slipEl(s.id);if(e){e.classList.add('fly');FX.after(()=>e.classList.remove('fly'),650);}});
  layoutAll(true);showMove(after[0]-before[0]);       /* the cards glide to the other tray, both pins glide on the ribbon, +d / -d badges rise */
  FX.after(()=>{
    if(tok!==TOK)return;
    S.busy=false;
    S.fb=verdict(t,a.v,b.v,before,after,gapB,sgnB,false);
    updateTop();Frame.refresh();
    if(S.fb&&S.fb.kind==='ok')FX.confetti(Frame.stage,18);
    if(after[0]===after[1])click();
  },RED?1:750);
}
/* trains puff + "+2 / -2" badges: same amount, opposite ways (from the pasted HTML) */
function showMove(dA){
  [[V.pins[0],dA],[V.pins[1],-dA]].forEach(([pin,v])=>{
    const dl=$('.bs-delta',pin);
    dl.textContent=(v>0?'▲ +':'▼ −')+Math.abs(v);
    dl.style.background=v>0?'#2f9e5f':'#d64545';
    dl.style.left=v>0?'calc(-10.4*var(--ub))':'calc(4.4*var(--ub))';
    dl.classList.remove('show','hold');pin.classList.remove('go');void dl.offsetWidth;
    dl.classList.add('show');pin.classList.add('go');
    FX.after(()=>{pin.classList.remove('go');dl.classList.remove('show');},2700);
  });
}
function hideBadges(){(V.pins||[]).forEach(p=>{const d=$('.bs-delta',p);d.classList.remove('show','hold');p.classList.remove('go');});}
let AC=null;
function click(){try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();const o=AC.createOscillator(),g=AC.createGain();o.frequency.value=880;g.gain.setValueAtTime(.06,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+.09);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.1);}catch(e){}}
/* what the strip says after a swap: a computed reply, never a fixed "wrong" */
function verdict(t,va,vb,before,after,gapB,sgnB,same){
  if(same)return {kind:'info',txt:tr(U.same)};
  const gapA=Math.abs(after[1]-after[0]),sgnA=Math.sign(after[1]-after[0]);
  if(t.id==='a1'){
    const pair=[va,vb].sort((x,y)=>x-y).join(',')===t.pair.slice().sort((x,y)=>x-y).join(',');
    if(!pair)return {kind:'info',txt:tr(U.a1other)};
    done();return {kind:'ok',txt:t$(U.a1res,{a:gapB,b:gapA,w:tr(U.a1why)})};
  }
  if(gapA===0){
    const k=S.moves,head=t$(U.win,{s:after[0]});
    if(t.badge&&k>t.fewest)return {kind:'no',txt:head+' '+t$(U.more,{n:swTxt(k),m:swTxt(t.fewest)}),shake:true};
    done();S.badgeLit=!!t.badge;
    const s1=sum(t.g1),s2=sum(t.g2),m=after[0],dl=S.swaps.map(([x,y])=>y-x);   /* signed change to Group 1's sum per swap */
    const sg=n=>n<0?'−'+(-n):'+'+n;
    let why;
    if(k===1){const d=Math.abs(va-vb);why=t$(t.star?U.swhy:U.a2why,{a:Math.min(va,vb),b:Math.max(va,vb),d,s1,s2,m});}
    else{
      const same=dl.every(x=>x===dl[0]);
      const lead=same?t$(U.each,{d:Math.abs(dl[0])}):t$(U.eachDiff,{d:dl.map(Math.abs).join(' / ')});
      const x1=s1+dl.map(d=>' '+sg(d).replace('-','−').replace(/^([+−])/,'$1 ')).join(''),x2=s2+dl.map(d=>' '+sg(-d).replace('-','−').replace(/^([+−])/,'$1 ')).join('');
      why=lead+t$(U.eqs,{x1,x2,m});
    }
    const pk=p=>p.slice().sort((x,y)=>x-y).join('-'),key=a=>a.map(pk).sort().join('|');
    const alt=!!t.ex&&k===t.fewest&&!t.ex.some(sol=>key(sol)===key(S.swaps));
    return {kind:'ok',txt:(k===t.fewest?t$(U.fwst,{n:swTxt(k)}):head)+' '+why+(alt?' '+tr(U.works):'')};   /* the why line already names both sums, so the fewest line leads instead of stacking after "Equal! Both sums are N." (keeps the strip within 3 lines on a phone) */
  }
  if(gapA>gapB)return {kind:'no',txt:t$(U.big,{a:gapB,b:gapA}),shake:true};
  if(sgnA!==0&&sgnB!==0&&sgnA!==sgnB)return {kind:'no',txt:t$(U.tip,{g:sgnA>0?2:1}),shake:true};
  const d=Math.abs(va-vb);
  if(t.fewest===1&&!t.badge&&t.id==='a2')return {kind:'info',txt:t$(U.near,{h:gapB/2,d})};
  return {kind:'info',txt:t$(U.after,{a:va,b:vb,d,o:gapB,n:gapA})};
}
function done(){S.done[S.i]=true;refreshChips();}
function reset(){if(S.busy)return;load(S.i);}
function cantClick(){S.done[S.i]=true;S.fb={kind:'ok',txt:tr(U.mcant)};refreshChips();Frame.refresh();}
function hint(){
  if(S.busy)return;const t=T(),n=3;
  if(t.id==='open'){S.hl=Math.min(S.hl+1,2);S.fb=Frame.hintMsg(S.hl,2,S.hl===1?U.h1:U.h2o);Frame.refresh();return;}
  if(S.done[S.i]){S.fb={kind:'info',txt:tr(U.hdone)};Frame.refresh();return;}
  S.hl=Math.min(S.hl+1,n);
  if(t.odd){S.fb=Frame.hintMsg(S.hl,n,[U.h1odd,U.h2odd,U.h3odd][S.hl-1]);Frame.refresh();return;}
  if(S.hl===1)S.fb=Frame.hintMsg(1,n,U.h1);
  else if(S.hl===2){
    if(t.id==='a1'){S.fb=Frame.hintMsg(2,n,U.h2a1);pulseSlips(t.pair);}
    else if(t.id==='a3'){S.fb=Frame.hintMsg(2,n,U.h2gap);S.gapGlow=true;const g=$('.bs-gap',Frame.stage);if(g)FX.glow(g);}
    else{S.fb=Frame.hintMsg(2,n,U.h2arrows);S.arrows=true;paintArrows();}
  }else{
    if(t.id==='a1'){S.fb=Frame.hintMsg(3,n,U.h3a1);pulseSlips(t.pair);}
    else{
      const p=exactPairs();
      if(t.id==='a3'){S.fb=Frame.hintMsg(3,n,U.h3a3);pulseSlips(t.ex[0][0]);}
      else{S.fb=Frame.hintMsg(3,n,U.h3pair);if(p){FX.pulse(slipEl(p[0].id));FX.pulse(slipEl(p[1].id));}}
    }
  }
  Frame.refresh();
}
/* hint rung 2 "arrows": the lower sum shows how far it must rise, the higher how far it must fall - the same badges the swap uses, held on screen */
function paintArrows(){
  if(!V.pins)return;const gap=Math.abs(gsum(1)-gsum(0)),half=gap/2;if(!gap)return;
  const low=gsum(0)<gsum(1)?0:1;
  [low,1-low].forEach((k,i)=>{const dl=$('.bs-delta',V.pins[k]);dl.textContent=(i===0?'▲ +':'▼ −')+half;dl.style.background=i===0?'#2f9e5f':'#d64545';
    dl.style.left=i===0?'calc(-10.4*var(--ub))':'calc(4.4*var(--ub))';dl.classList.remove('show');dl.classList.add('hold');});
}
/* ---------- stage: the pasted HTML's gap-ribbon scene (scenery, number-line ribbon with two train pins, wheeled trays, handle cards) ---------- */
const TRAIN='<svg viewBox="0 0 64 36"><rect x="22" y="2" width="36" height="9" rx="3" style="fill:var(--d)"/><rect x="26" y="8" width="28" height="19" rx="3" style="fill:var(--c)"/><rect x="31" y="12" width="10" height="8" rx="1.5" fill="#d7ecff"/><rect x="8" y="12" width="26" height="15" rx="4" style="fill:var(--c)"/><rect x="10" y="4" width="6" height="9" rx="1.5" style="fill:var(--d)"/><rect x="8" y="2" width="10" height="3" rx="1.5" style="fill:var(--d)"/><circle cx="24" cy="12" r="3" style="fill:var(--d)"/><circle cx="9" cy="19" r="2.2" fill="#fff3a0"/><path d="M1 29 L9 22 L9 29Z" fill="#555"/><rect x="5" y="26" width="53" height="3" rx="1.5" fill="#444"/><g fill="#2b2b2b"><circle cx="16" cy="30.5" r="5"/><circle cx="30" cy="30.5" r="5"/><circle cx="48" cy="30.5" r="5"/></g><g fill="#c9ced8"><circle cx="16" cy="30.5" r="1.8"/><circle cx="30" cy="30.5" r="1.8"/><circle cx="48" cy="30.5" r="1.8"/></g></svg><i class="bs-puff"></i><i class="bs-puff"></i><i class="bs-puff"></i>';
const HILLS='<svg viewBox="0 0 940 76" preserveAspectRatio="none"><path d="M0 50 Q90 8 190 40 T380 34 T570 44 T760 30 T940 42 V76 H0Z" fill="#d3e9d2"/><path d="M0 62 Q120 30 260 56 T520 52 T780 58 T940 54 V76 H0Z" fill="#bfdfbf"/></svg>';
const V={};
const chipList=()=>{const st=T();return Frame.chips(st.id==='open'?[{t:L('Which is bigger?','कौन-सा बड़ा?','કયો મોટો?'),ok:S.done[0]}]:[{t:st.goal,ok:S.done[S.i]}]);};
function refreshChips(){const old=$('.caps',Frame.stage);if(old)old.replaceWith(chipList());}
function paintStage(el){
  const st=T(),open=st.id==='open';
  V.ready=false;V.cards=new window.Map();V.pins=[];V.pan=[];V.tkW=-1;
  const all=[...st.g1,...st.g2].sort((a,b)=>a-b),n=st.g1.length,maxGap=sum(all.slice(-n))-sum(all.slice(0,n));
  V.mid=sum(all)/2;V.lo=V.mid-(maxGap/2+1);V.hi=V.mid+(maxGap/2+1);        /* the total never changes, so the ruler is fixed for the step */
  const cv=h('div',{class:'bs-cv'});V.cv=cv;
  V.sun=h('div',{class:'bs-sun'});V.c1=h('div',{class:'bs-cloud'});V.c2=h('div',{class:'bs-cloud c2'});
  V.hills=h('div',{class:'bs-hills','aria-hidden':'true',html:HILLS});V.plat=h('div',{class:'bs-plat'});V.safety=h('div',{class:'bs-safety'});
  const rb=h('div',{class:'bs-rb'});V.rb=rb;
  V.t1=h('div',{class:'bs-track t1'});V.t2=h('div',{class:'bs-track t2'});V.strip=h('div',{class:'bs-strip'});V.ticks=h('div',{class:'bs-ticks'});
  V.midEl=h('div',{class:'bs-mid'});V.midl=h('div',{class:'bs-midl'});V.ribbon=h('div',{class:'bs-ribbon'});V.gap=h('div',{class:'bs-gap'},h('span'));
  rb.append(V.t1,V.t2,V.strip,V.ticks,V.midEl,V.midl,V.ribbon,V.gap);
  [0,1].forEach(k=>{const pin=h('div',{class:'bs-pin p'+k},h('div',{class:'bs-stem'}),h('div',{class:'bs-train',html:TRAIN}),h('div',{class:'bs-box'}),h('div',{class:'bs-delta'}));V.pins[k]=pin;rb.append(pin);});
  [0,1].forEach(k=>{
    V.pan[k]=h('div',{class:'bs-pan p'+k+(open&&S.opened&&(gsum(0)>gsum(1)?0:1)===k?' ok':''),'data-pan':k,role:open?'button':null,tabindex:open?'0':null,'aria-label':tr(U.grp).replace('{n}',k+1),
      onclick:open?()=>pickPan(k):null,onkeydown:open?(e)=>{if(e.key==='Enter'||e.key===' ')pickPan(k);}:null},h('div',{class:'bs-lbl'}));
  });
  V.swapi=h('div',{class:'bs-swapi','aria-hidden':'true'},'⇄');
  const layer=h('div',{class:'bs-cards'});
  [0,1].forEach(k=>S.g[k].forEach(s=>{
    const c=h('button',{type:'button',class:'bs-slip','data-slip':s.id,'data-v':s.v,'aria-label':String(s.v),onpointerdown:(e)=>startDrag(e,s.id),
      onclick:()=>{if(DRAGGED){DRAGGED=false;return;}if(open)pickPan(grpOf(s.id));else pickSlip(grpOf(s.id),s.id);}},h('span',null,String(s.v)));
    V.cards.set(s.id,c);layer.append(c);
  }));
  cv.append(V.sun,V.c1,V.c2,V.hills,V.plat,V.safety,rb,V.pan[0],V.pan[1],V.swapi,layer);
  V.mvEl=h('div',{class:'bs-mv'});V.badgeEl=st.badge?h('div',{class:'bs-badge'},'★ '+tr(U.fewest)):null;
  el.append(cv,chipList(),h('div',{class:'bs-tr'},V.badgeEl,V.mvEl));
  V.ready=true;layoutAll(false);
  if(S.arrows)paintArrows();
}
function updateTop(){if(V.mvEl)V.mvEl.textContent=t$(U.mv,{n:S.moves});if(V.badgeEl)V.badgeEl.classList.toggle('lit',!!S.badgeLit);}
/* every position is computed from the stage's pixel size, so the scene keeps its text >= 12px and its cards >= 44px on every frame */
function layoutAll(anim){
  const el=Frame.stage,W=el.clientWidth,H=el.clientHeight,cv=V.cv;
  if(!V.ready||!W||!H||!cv)return;
  if(!anim)cv.classList.add('nt');
  const n=Math.max(S.g[0].length,S.g[1].length),m=Math.max(10,W*.03),tw=(W-3*m)/2;
  const maxc=Math.max(1,Math.floor((tw-12)/48)),rows=Math.ceil(n/Math.min(maxc,n)),cols=Math.ceil(n/rows);
  const pitch=Math.min((tw-12)/cols,H*.2,150),cs=Math.max(44,Math.round(pitch*.84));
  const lblF=Math.max(12,Math.min(tw*.036,H*.05)),lblH=Math.round(lblF*2.1);
  const th=Math.round(rows*pitch+12+lblH),whl=Math.round(Math.max(8,Math.min(pitch*.16,H*.035)));
  const trayTop=Math.round(H-th-whl*.7-5);
  const y0=46,rbH=Math.max(60,trayTop-8-y0),ub=Math.max(3,Math.min(W/94*2.2,rbH/20.5));   /* the scene unit follows the free HEIGHT; horizontal positions already follow the width */
  cv.style.setProperty('--ub',ub+'px');
  /* scenery */
  const platTop=trayTop-6,hillsH=Math.max(34,Math.round(H*.2));
  V.plat.style.top=platTop+'px';V.safety.style.top=platTop+'px';V.hills.style.top=(platTop-hillsH)+'px';V.hills.style.height=hillsH+'px';
  /* ribbon block */
  const rb=V.rb;rb.style.top=y0+'px';rb.style.height=(20.5*ub)+'px';
  const X=v=>W*(.0745+.851*(v-V.lo)/(V.hi-V.lo));
  [V.t1,V.t2,V.strip].forEach(e=>{e.style.left=(W*.0638)+'px';e.style.width=(W*.872)+'px';});
  if(V.tkW!==W){V.tkW=W;V.ticks.replaceChildren();
    const sp=W*.851/(V.hi-V.lo),steps=[1,2,5,10,20,50,100,200,500],k1=steps.find(k=>sp*k>=5)||500,kl=steps.find(k=>sp*k>=40)||500;
    for(let v=Math.ceil(V.lo);v<=Math.floor(V.hi);v++){if(v%k1)continue;V.ticks.append(h('div',{class:'bs-tick',style:'left:'+X(v)+'px'},h('i'),v%kl===0?h('span',null,String(v)):null));}
  }
  const xm=X(V.mid);V.midEl.style.left=xm+'px';V.midl.style.left=xm+'px';V.midl.textContent='🚉 '+tr(U.eqp);
  const sA=gsum(0),sB=gsum(1),x1=X(sA),x2=X(sB),gap=Math.abs(sA-sB);
  [[0,x1,true,sA],[1,x2,false,sB]].forEach(([k,x,first,sv])=>{
    const pin=V.pins[k],box=$('.bs-box',pin);pin.style.left=x+'px';
    box.textContent=tr(U.grp).replace('{n}',k+1)+': '+sv;
    const bw=box.offsetWidth,adj=Math.max(bw/2+4-x,0)-Math.max(x+bw/2+4-W,0);box.style.transform='translateX(calc(-50% + '+adj+'px))';   /* a pin at the end of the ruler keeps its tag on screen */
    const right=x<xm-.01?true:(x>xm+.01?false:first);          /* trains face the Equal point */
    $('.bs-train',pin).style.transform='translateX(-50%)'+(right?' scaleX(-1)':'');
  });
  V.ribbon.style.left=Math.min(x1,x2)+'px';V.ribbon.style.width=Math.abs(x1-x2)+'px';
  V.ribbon.style.background=x1<=x2?'linear-gradient(90deg,#d6457f,#f2b705)':'linear-gradient(90deg,#f2b705,#d6457f)';
  const gs=$('span',V.gap);gs.textContent=gap===0?'= '+tr(U.eqw):t$(U.gap,{n:gap});
  const gw=V.gap.offsetWidth,gx=(x1+x2)/2,gadj=Math.max(gw/2+4-gx,0)-Math.max(gx+gw/2+4-W,0);
  V.gap.style.left=gx+'px';V.gap.style.transform='translateX(calc(-50% + '+gadj+'px))';
  cv.classList.toggle('solved',gap===0);
  /* trays + cards */
  [0,1].forEach(k=>{
    const x0=m+k*(tw+m),tray=V.pan[k];
    tray.style.cssText='left:'+x0+'px;top:'+trayTop+'px;width:'+tw+'px;height:'+th+'px;--tw:'+tw+'px;--whl:'+whl+'px';
    const lb=$('.bs-lbl',tray);lb.style.fontSize=lblF+'px';lb.innerHTML='<b>'+tr(U.grp).replace('{n}',k+1)+'</b>'+S.g[k].map(s=>s.v).join(' + ');
    S.g[k].forEach((s,j)=>{
      const c=V.cards.get(s.id),col=j%cols,row=Math.floor(j/cols);
      c.classList.toggle('A',k===0);c.classList.toggle('B',k===1);c.classList.toggle('sel',S.sel.includes(s.id));
      c.style.setProperty('--cs',cs+'px');
      c.style.left=(x0+(tw-cols*pitch)/2+col*pitch+(pitch-cs)/2)+'px';c.style.top=(trayTop+6+row*pitch+(pitch-cs)/2)+'px';
    });
  });
  V.swapi.style.left=(W/2)+'px';V.swapi.style.top=(trayTop+th/2)+'px';
  updateTop();
  if(!anim){void cv.offsetWidth;cv.classList.remove('nt');}
}
/* drag one card onto a card of the other group = select both + swap */
let DRAGGED=false;
function startDrag(e,id){
  const t=T();if(S.busy||t.id==='open'||(t.guess&&!S.guessOk))return;
  const k=grpOf(id),sx=e.clientX,sy=e.clientY,src=e.currentTarget;let ghost=null;
  const move=ev=>{
    if(!ghost&&Math.hypot(ev.clientX-sx,ev.clientY-sy)>10){ghost=src.cloneNode(true);ghost.style.cssText='position:fixed;pointer-events:none;z-index:50;opacity:.9;transition:none;width:'+src.offsetWidth+'px;height:'+src.offsetHeight+'px';ghost.style.setProperty('--cs',src.style.getPropertyValue('--cs'));document.body.append(ghost);src.style.opacity='.35';DRAGGED=true;}
    if(ghost){ghost.style.left=ev.clientX-src.offsetWidth/2+'px';ghost.style.top=ev.clientY-src.offsetHeight/2+'px';}
  };
  const up=ev=>{
    __wr('pointermove',move);__wr('pointerup',up);
    if(!ghost)return;ghost.remove();src.style.opacity='';
    const over=document.elementsFromPoint(ev.clientX,ev.clientY).find(x=>x.classList&&x.classList.contains('bs-slip')&&x!==src);
    if(over&&grpOf(+over.dataset.slip)!==k){S.sel[k]=id;S.sel[1-k]=+over.dataset.slip;paintSel();doSwap();}
    setTimeout(()=>{DRAGGED=false;},0);
  };
  __wl('pointermove',move);__wl('pointerup',up);
}
/* ---------- chrome ---------- */
function chrome(){
  const t=T(),last=S.i===STEPS.length-1,fin=S.done[S.i];
  const dots=STEPS.map((s,i)=>({k:'d'+i,label:s.id==='open'?U.dotOpen:s.odd?U.dotOdd:L((s.star?U.dotS.en+' ':U.dotA.en+' ')+(s.star||i),(s.star?U.dotS.hi+' ':U.dotA.hi+' ')+(s.star||i),(s.star?U.dotS.gu+' ':U.dotA.gu+' ')+(s.star||i)),on:i===S.i,done:S.done[i],g2:s.star===1,onclick:()=>{if(!S.busy)load(i);}}));
  const groups=[];
  if(t.guess&&!(fin&&S.guessOk))groups.push({gl:t.guess.lab,items:guessOpts(t)});     /* once the step is solved the guess has done its job; dropping it keeps the phone card to two button lines in hi/gu */
  groups.push([Frame.hintBtn(hint),Frame.resetBtn(reset,S.busy||t.id==='open')]);
  const ready=S.sel[0]!=null&&S.sel[1]!=null&&!S.busy&&(!t.guess||S.guessOk);
  const prim=[];
  if(t.odd&&!fin&&S.moves>=2&&!S.busy)prim.push({k:'cant',t:U.cant,on:cantClick});          /* offered after two tries, as in the pasted HTML */
  if(t.id!=='open')prim.push({k:'sw',t:U.swap,cls:'pri',dis:!ready,on:doSwap});
  if(fin&&!S.busy)prim.push(last?{k:'fin',t:UI.fin,cls:'go',on:()=>Frame.finish()}:{k:'nx',t:UI.next,cls:'pri',on:()=>load(S.i+1)});
  groups.push(prim);
  return {ask:t.id==='open'?U.oq:t.q,fb:S.fb,groups,dots,dotsLabel:L('Steps','चरण','પગલાં')};
}
function guessOpts(t){
  if(t.guess.right==='half'){const gap=Math.abs(sum(t.g2)-sum(t.g1)),h2=gap/2,opts=[...new window.Set([1,h2,gap])].sort((a,b)=>a-b);
    return opts.map(n=>({k:'gs'+n,t:String(n),cls:S.guess==n?(S.guessOk&&+S.guess===h2?'right':'wrong'):'',dis:S.guessOk||S.busy,on:()=>guess(String(n))}));}
  return t.guess.opts.map(([key,lab])=>({k:'gs'+key,t:lab,cls:S.guess===key?(S.guessOk?'right':'wrong'):'',dis:S.guessOk||S.busy,on:()=>guess(key)}));
}
/* the scene's own rules are written in the pasted HTML's rem and converted to the scene unit --ub (1 unit = 1/94 of the scene width, or less on a short stage) */
const ubCss=c=>c.replace(/(-?\d*\.?\d+)rem/g,(m,n)=>'calc('+n+'*var(--ub))');
Frame.css(ubCss(`
.bs-cv{position:absolute;inset:0;overflow:hidden;--ub:10px;background:linear-gradient(180deg,#bfe0ff 0%,#e6f3ff 55%,#f3f7ee 100%)}
.bs-cv.nt *{transition:none!important}
.bs-sun{position:absolute;left:56%;top:.8rem;width:5rem;height:5rem;border-radius:50%;background:#ffe08a;box-shadow:0 0 0 1rem #ffe08a55,0 0 0 2rem #ffe08a33}
.bs-cloud{position:absolute;left:21%;top:4.4rem;height:2.4rem;width:8rem;border-radius:1.2rem;background:#ffffffcc;animation:bs-drift 40s ease-in-out 1 forwards}
.bs-cloud.c2{left:70%;top:6.6rem;animation-duration:55s}
.bs-cloud::before{content:"";position:absolute;left:1.4rem;top:-1.3rem;width:3.4rem;height:3.4rem;border-radius:50%;background:inherit}
.bs-cloud::after{content:"";position:absolute;left:3.8rem;top:-.9rem;width:2.8rem;height:2.8rem;border-radius:50%;background:inherit}
@keyframes bs-drift{from{transform:translateX(0)}to{transform:translateX(9rem)}}
.bs-hills{position:absolute;left:0;width:100%}.bs-hills svg{display:block;width:100%;height:100%}
.bs-plat{position:absolute;left:0;width:100%;bottom:0;background:linear-gradient(#eadfc0,#d9c99f)}
.bs-safety{position:absolute;left:0;width:100%;height:.6rem;background:#f2c230}
.bs-rb{position:absolute;left:0;width:100%}
.bs-track{position:absolute;height:.9rem;border-radius:.2rem;background:linear-gradient(#6d5d4d,#6d5d4d) 0 .08rem/100% .2rem no-repeat,linear-gradient(#6d5d4d,#6d5d4d) 0 .62rem/100% .2rem no-repeat,repeating-linear-gradient(90deg,#a98763 0 .5rem,transparent .5rem 1.6rem)}
.bs-track.t1{top:9.45rem}.bs-track.t2{top:15.2rem}
.bs-strip{position:absolute;top:10.4rem;height:1.5rem;border-radius:.75rem;background:#ffffffaa}
.bs-ticks{position:absolute;inset:0;z-index:1;pointer-events:none}
.bs-tick{position:absolute;top:10.4rem;width:0}
.bs-tick i{position:absolute;left:-.1rem;top:0;width:.2rem;height:.45rem;background:#8f9bbd;border-radius:.1rem}
.bs-tick span{position:absolute;left:0;transform:translateX(-50%);white-space:nowrap;text-align:center;top:.1rem;line-height:1.4rem;font-size:max(12px,1.15rem);color:#33406b;font-weight:700}
.bs-ribbon{position:absolute;top:10.4rem;height:1.5rem;border-radius:.75rem;transition:left .7s cubic-bezier(.4,0,.2,1),width .7s cubic-bezier(.4,0,.2,1);opacity:.6;z-index:0}
.bs-mid{position:absolute;top:3.2rem;height:15.6rem;width:0;border-left:.25rem dashed #5fb384}
.bs-midl{position:absolute;top:18.85rem;margin-top:6px;transform:translateX(-50%);font-size:max(12px,1.15rem);font-weight:800;color:#2f8f5b;white-space:nowrap}
.bs-gap{position:absolute;top:-4px;background:#1b2a5e;color:#fff;border-radius:1.4rem;padding:.5rem 1.6rem;font-size:max(14px,1.6rem);font-weight:800;white-space:nowrap;transition:left .7s cubic-bezier(.4,0,.2,1),background .3s;z-index:3}
.bs-cv.solved .bs-gap{background:#2f9e5f}
.bs-cv.solved .bs-ribbon{opacity:.9;background:#2f9e5f!important}
.bs-cv.solved .bs-mid{border-left-style:solid}
.bs-pin{position:absolute;top:0;width:0;height:0;transition:left .7s cubic-bezier(.4,0,.2,1);z-index:2}
.bs-pin.p0{--c:#d6457f;--d:#a02a5b}.bs-pin.p1{--c:#f2b705;--d:#b98700}
.bs-box{position:absolute;min-height:max(22px,2.6rem);padding:0 1.3rem;border-radius:1.1rem;display:flex;align-items:center;font-weight:800;font-size:max(12px,1.45rem);white-space:nowrap;box-shadow:0 .2rem .5rem #0002;left:0;transform:translateX(-50%)}
.bs-pin.p0 .bs-box{top:3.3rem;background:#d6457f;color:#fff}.bs-pin.p1 .bs-box{top:16.2rem;background:#f2b705;color:#1b2a5e}
.bs-stem{position:absolute;width:.3rem;border-radius:.15rem}
.bs-pin.p0 .bs-stem{top:10.35rem;height:1.5rem;left:-.3rem;background:#d6457f}.bs-pin.p1 .bs-stem{top:10.5rem;height:1.3rem;left:0;background:#d98f00}
.bs-train{position:absolute;left:0;width:6.4rem;height:3.6rem;transition:transform .3s}
.bs-pin.p0 .bs-train{top:6rem}.bs-pin.p1 .bs-train{top:11.75rem}
.bs-train svg{width:100%;height:100%;display:block;overflow:visible;filter:drop-shadow(0 .15rem .15rem #0003)}
.bs-puff{position:absolute;left:1rem;top:-.2rem;width:1rem;height:1rem;border-radius:50%;background:#fff;opacity:0}
.bs-puff:nth-child(3){animation-delay:.25s!important}.bs-puff:nth-child(4){animation-delay:.5s!important}
.bs-pin.go .bs-puff{animation:bs-puff 1s ease-out 2}
.bs-pin.go svg{animation:bs-chug .2s ease-in-out 6}
@keyframes bs-puff{0%{opacity:0;transform:translate(0,0) scale(.5)}25%{opacity:.95}100%{opacity:0;transform:translate(-1.4rem,-2.8rem) scale(2)}}
@keyframes bs-chug{50%{transform:translateY(-.18rem)}}
.bs-delta{position:absolute;opacity:0;padding:.2rem 1rem;border-radius:1rem;color:#fff;font-weight:800;font-size:max(12px,1.5rem);white-space:nowrap;box-shadow:0 .2rem .5rem #0003;z-index:4}
.bs-pin.p0 .bs-delta{top:6.6rem}.bs-pin.p1 .bs-delta{top:12.4rem}
.bs-delta.show{animation:bs-dlt 2.6s ease-out}
.bs-delta.hold{opacity:1}
@keyframes bs-dlt{0%{opacity:0;transform:scale(.6)}12%{opacity:1;transform:scale(1.15)}22%{transform:scale(1)}80%{opacity:1}100%{opacity:0}}
.bs-pan{position:absolute;border-radius:1.8rem;border:max(3px,.4rem) solid;z-index:1}
.bs-pan.p0{background:#fde8f1;border-color:#e58bb2}.bs-pan.p1{background:#fff5cf;border-color:#e3b61d}
.bs-pan::after{content:"";position:absolute;left:calc(var(--tw)*.1);bottom:calc(var(--whl)*-.6);width:var(--whl);height:var(--whl);border-radius:50%;background:#444;box-shadow:calc(var(--tw)*.71) 0 0 0 #444}
.bs-pan[role=button]{cursor:pointer}
.bs-pan.ok{box-shadow:0 0 0 4px #2f9e5f,0 0 18px rgba(47,158,95,.8)}
.bs-lbl{position:absolute;left:50%;transform:translateX(-50%);bottom:max(4px,.6rem);white-space:nowrap;background:#fff;border-radius:1.3rem;padding:.3rem 1.4rem;font-weight:700;box-shadow:0 .1rem .3rem #0002;color:#1b2a5e}
.bs-lbl b{margin-right:.8rem}
.bs-pan.p0 .bs-lbl b{color:#c2306b}.bs-pan.p1 .bs-lbl b{color:#a97f00}
.bs-swapi{position:absolute;transform:translate(-50%,-50%);font-size:max(22px,3rem);color:#8a93b3;font-weight:800;z-index:1}
.bs-cards{position:absolute;inset:0;pointer-events:none}
.bs-slip{position:absolute;pointer-events:auto;width:var(--cs);height:var(--cs);border-radius:calc(var(--cs)*.158);display:flex;align-items:center;justify-content:center;border:calc(var(--cs)*.04) solid;cursor:pointer;z-index:1;padding:0;
  box-shadow:0 calc(var(--cs)*.04) 0 #0003,0 calc(var(--cs)*.066) calc(var(--cs)*.13) #0002;transition:left .6s cubic-bezier(.4,0,.2,1),top .6s cubic-bezier(.4,0,.2,1),transform .2s,box-shadow .2s;touch-action:none}
.bs-slip span{position:relative;z-index:1;width:calc(var(--cs)*.63);height:calc(var(--cs)*.63);border-radius:50%;background:#fff;display:flex;align-items:center;justify-content:center;font-size:max(16px,calc(var(--cs)*.395));font-weight:800;color:#1b2a5e;box-shadow:0 calc(var(--cs)*.02) calc(var(--cs)*.04) #0003}
.bs-slip::before{content:"";position:absolute;top:calc(var(--cs)*-.158);left:50%;width:calc(var(--cs)*.395);height:calc(var(--cs)*.197);transform:translateX(-50%);border:calc(var(--cs)*.059) solid var(--k);border-bottom:none;border-radius:calc(var(--cs)*.13) calc(var(--cs)*.13) 0 0}
.bs-slip::after{content:"";position:absolute;top:0;bottom:0;left:calc(var(--cs)*.13);width:calc(var(--cs)*.066);background:#0002;box-shadow:calc(var(--cs)*.605) 0 0 #0002}
.bs-slip.A{--k:#d86a9a;background:#f4a9c9;border-color:#e07aa6}.bs-slip.B{--k:#d9a400;background:#ffd54a;border-color:#e0ae14}
.bs-slip.sel{transform:translateY(calc(var(--cs)*-.13)) scale(1.06);box-shadow:0 0 0 calc(var(--cs)*.053) #1b2a5e,0 calc(var(--cs)*.13) calc(var(--cs)*.18) #0003;z-index:4}
.bs-slip.fly{z-index:5}
.bs-cv.solved .bs-slip{animation:bs-hop .6s ease}
@keyframes bs-hop{0%,100%{transform:none}40%{transform:translateY(-1.2rem)}}
`));
Frame.css(`
.bs-tr{position:absolute;right:.7rem;top:.6rem;z-index:6;display:flex;flex-direction:column;align-items:flex-end;gap:.3rem}
.bs-mv{padding:.1rem .8rem;border-radius:1rem;background:rgba(255,255,255,.9);font-size:max(14px,1.05rem);font-weight:800;color:var(--navy);white-space:nowrap}
.bs-badge{padding:.25rem .9rem;border-radius:1.2rem;background:rgba(255,255,255,.88);color:#8a93a3;font-weight:800;font-size:max(14px,min(1.2rem,3.4cqw));border:2px dashed #c5cbd6;white-space:nowrap}
.bs-badge.lit{color:#7a4b00;background:#FFE08A;border:2px solid var(--amber);animation:bnc .6s ease-out 1}
`);
Frame.run({title:L('Balance the Sums','योग संतुलित करें','સરવાળા સંતુલિત કરો'),stage:el=>paintStage(el),chrome,restart,endCard:()=>({remember:[U.rem1,U.rem2],think:U.think})});
if(typeof ResizeObserver!=='undefined')new ResizeObserver(()=>layoutAll(false)).observe(Frame.stage);
load(0);
window.BS={S,STEPS,load,doSwap,pickSlip,pickPan,guess,hint,fewestSwaps,gsum};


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
  __post({ type: 'ready', toolId: TOOL_ID, toolKey: 'balance_sums' });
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
