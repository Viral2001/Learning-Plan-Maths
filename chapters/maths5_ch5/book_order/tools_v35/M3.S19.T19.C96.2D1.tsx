// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be pulled in; effects use useEffect only (the live CV compiler has no layout-effect hook).
// Port of ops/share/thahimeena_new_tools/ch5/cut_and_share_v3.html ("Cut and Share", slot M3.S19.T19.C96.2D1).
// SAME markup, SAME CSS, SAME script: boot() runs the page's engine inside the component's own box. Forced differences, nothing else:
//   - a component has no window of its own: rem / vh / vw / @media are read from the MOUNT BOX (--rem --vh --vw, @container vroot);
//   - the page's document / location / timers are small stand-ins, so two tools never share a DOM and unmounting stops everything;
//   - props.lang presses the page's own EN | hi | gu pill (the page keeps its own switch, exactly as in the page).

const TOOL_ID = 'M3.S19.T19.C96.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const SKELETON = `<div class="app">
  <header class="top">
    <div class="task" id="task"></div>
    <div class="lang" role="group" aria-label="Language"><button data-l="en" class="on">EN</button><button data-l="hi">हि</button><button data-l="gu">ગુ</button></div>
    <button class="ib snd" id="snd" data-k="sn" type="button" aria-pressed="true"><span class="ic" aria-hidden="true">&#9835;</span></button>
    <button class="ib" id="restart"><svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg><span class="lb" id="tRestart"></span></button>
  </header>
  <main class="stage" id="stage"></main>
  <section class="card">
    <div class="fb" id="fb" style="display:none"><span class="ic" id="fbic">i</span><span id="fbt"></span></div>
    <div class="bar">
      <nav class="dots" id="dots"></nav>
      <div class="row"><button class="btn gh" id="bHint"></button><button class="btn gh" id="bClear"></button><button class="btn" id="bMain"></button></div>
    </div>
  </section>
</div>`;
const RESET_CSS = `
:root{--fs:clamp(14px,min(3.56vh,2vw),64px);--ink:#17325b;--line:#d9dce2;--saffron:#c4600d;--good:#1e8e4e;--bad:#c93a2b}
*{box-sizing:border-box}
html,body{margin:0;height:100%}
body{background:#e9ebef;font-family:Mukta,"Noto Sans Devanagari","Noto Sans Gujarati",system-ui,sans-serif;color:var(--ink)}
button{font-family:inherit;cursor:pointer}
.app{max-width:1366px;height:100vh;margin:0 auto;display:flex;flex-direction:column;padding:10px 14px 12px;gap:10px}
.top{flex:none;display:flex;align-items:center;gap:10px;background:#fff;border-radius:14px;padding:8px 10px 8px 18px;box-shadow:0 2px 8px rgba(23,50,91,.08)}
.task{flex:1;text-align:center;font-weight:700;font-size:clamp(14px,1.6vw,19px);line-height:1.25}
.lang{display:flex;border:2px solid var(--line);border-radius:999px;overflow:hidden;flex:none}
.lang button{border:0;background:#fff;min-width:44px;height:44px;font-weight:700;font-size:max(12px,calc(var(--fs)*.65));color:var(--ink)}
.lang button.on{background:var(--ink);color:#fff}
.ib{height:44px;min-width:44px;padding:0 12px;border-radius:999px;border:2px solid var(--line);background:#fff;font-weight:700;font-size:max(12px,calc(var(--fs)*.65));color:var(--ink);display:flex;align-items:center;justify-content:center;gap:6px;flex:none}
.ib svg{width:18px;height:18px}
.ib .ic{font-size:max(14px,calc(var(--fs)*.9));line-height:1}
.snd{position:relative;width:44px;padding:0}
.snd[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}
.snd.off::after{content:'';position:absolute;left:24%;right:24%;top:50%;height:3px;margin-top:-1.5px;border-radius:2px;background:currentColor;transform:rotate(45deg)}
.stage{flex:1;min-height:0;position:relative;border-radius:18px;overflow:hidden;box-shadow:0 8px 22px rgba(0,0,0,.22);background:#cfe4f5}
.stage svg{position:absolute;inset:0;width:100%;height:100%}
.ck{cursor:pointer}
.card{flex:none;align-self:center;width:min(1100px,100%);background:#fff;border-radius:16px;box-shadow:0 4px 14px rgba(0,0,0,.12);padding:10px 14px;display:flex;flex-direction:column;gap:8px;position:relative}
.fb{min-height:46px;border-radius:12px;background:#f1f3f6;border:2px solid transparent;display:flex;align-items:center;gap:10px;padding:6px 12px;font-weight:600;font-size:calc(var(--fs)*1);line-height:1.3}
.fb .ic{flex:none;width:max(24px,calc(var(--fs)*1));height:max(24px,calc(var(--fs)*1));border-radius:50%;display:none;place-items:center;color:#fff;font-weight:800;font-size:max(13px,calc(var(--fs)*.6))}
.fb.ok{background:#e6f4ea;border-color:#7cc79b;color:#14603a}.fb.ok .ic{display:grid;background:var(--good)}
.fb.no{background:#fbe9e5;border-color:#e8a99f;color:#8c2418}.fb.no .ic{display:grid;background:var(--bad)}
.fb.info{background:#eef3fb;border-color:#c9d6ec}.fb.info .ic{display:grid;background:var(--ink)}
.row{display:flex;flex-wrap:wrap;justify-content:center;gap:6px 10px}
/* ONE bottom row: step dots left, Hint / Clear / Check right (wraps under the dots when the card is narrow) */
.bar{display:flex;flex-wrap:wrap;align-items:center;justify-content:space-between;gap:5px 13px}
.bar .dots{flex:none}
.bar .row{flex:1 1 auto;justify-content:flex-end;margin:0;padding-bottom:4px}
.btn{min-height:46px;padding:0 22px;border:0;border-radius:999px;background:var(--ink);color:#fff;font-family:'Baloo 2',sans-serif;font-weight:700;font-size:max(16px,calc(var(--fs)*1));box-shadow:0 4px 0 #0c1d38}
.btn:active{transform:translateY(2px);box-shadow:0 2px 0 #0c1d38}
.btn.gh{background:#fff;color:var(--ink);border:2px solid #c5cbd6;box-shadow:0 3px 0 var(--line);padding:0 18px}
.btn.go{background:var(--good);box-shadow:0 4px 0 #136034}
.btn.sf{background:var(--saffron);box-shadow:0 4px 0 #7d3c08}
.dots{display:flex;flex-wrap:wrap;align-items:center;justify-content:flex-start;margin:0 0 0 -6px}
.dot{flex:none;width:44px;height:44px;border:0;border-radius:50%;background:transparent;padding:0;display:grid;place-items:center}
.dot i{display:block;width:14px;height:14px;border-radius:50%;background:#c5cbd6;transition:background .15s}
.dot.done i{background:var(--good)}
.dot.on i{width:20px;height:20px;background:var(--ink);box-shadow:0 0 0 4px #c9d6ec}
.dot:focus-visible{outline:3px solid var(--ink);outline-offset:-4px}
@keyframes blink{50%{opacity:0}} .blink{animation:blink 1s step-end infinite}
@keyframes pop{0%{transform:scale(.4);opacity:0}70%{transform:scale(1.1)}100%{transform:scale(1);opacity:1}}
.pop{animation:pop .35s ease-out both;transform-box:fill-box;transform-origin:center}
@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}} .shake{animation:shake .3s 2}
@keyframes press{50%{transform:translateY(4px)}} .press{animation:press .2s;transform-box:fill-box}
@media (max-width:640px){.btn{padding:0 14px}.ib .lb{display:none}}
@media (max-width:640px) and (min-height:521px){.top{flex-wrap:wrap;justify-content:flex-end;padding:7px 8px}.task{flex:1 1 100%}}
@media (max-width:900px) and (min-height:521px){.task{font-size:calc(var(--fs)*1.3)}}
/* a zoomed-in landscape phone (150% and more): the card steps down so the scene keeps some height */
@media (max-height:300px){.card{padding:5px 10px;gap:4px}.fb{min-height:0;padding:2px 8px}.bar{gap:0 8px}.bar .row{padding-bottom:0}.dots{margin:0}.dot{width:34px;height:30px}.dot i{width:12px;height:12px}.dot.on i{width:16px;height:16px;box-shadow:0 0 0 3px #c9d6ec}.btn{min-height:34px}}

/* question size for the whole chapter (educator feedback 2026-12) */
.task{font-size:calc(var(--fs)*1.25)}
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

  { const lk = __RD.createElement('link'); lk.rel = 'stylesheet'; lk.href = 'https://fonts.googleapis.com/css2?family=Baloo+2:wght@600;700;800&family=Mukta:wght@400;600;700&display=swap'; __RD.head.appendChild(lk); __off.push(() => { if (lk.parentNode) lk.parentNode.removeChild(lk); }); }   // the page's own web fonts, as in the page
  __addStyle(BOX_CSS);
  __addStyle(RESET_CSS);
  __fit();   // the page has its size BEFORE its script measures anything
  __vapp.innerHTML = SKELETON;   // the page's own markup (header, stage, card)

  // ---- the page's script, verbatim apart from window.add/removeEventListener -> __wl/__wr and three constructors the CV can shadow ----
  var END_FB, EXTRA_KEYS, KP, PANEL_BG, afterStart, onClear, onRestart;   // optional page hooks (undefined here, exactly as in the page)

/* Cut and Share — easier version: one small step per box, a "what to do now" line for every box, 2 hints per box */
const T={
en:{k1:"One shirt needs 1 m 80 cm of cloth. How much cloth is needed for 20 shirts?",
k2:"A shop sells cloth for bags: ₹100 for 5 m. How much does 1 m cost?",
k3:"5 m of cloth costs ₹100. What do 10 m, 20 m and 40 m cost? How many metres can ₹2,000 buy?",
k4:"Anita needs 1 m of thread for every 50 cm of sari border. The border is 5 m long. How much thread? How much money?",
k5:"A road 12 km 600 m long is made in 6 days. The same length is made every day. How much road is made each day?",
right:"Right!",notYet:"Not yet.",
g_a1:"Step 1 of 4: Every shirt uses 1 m. For 20 shirts: 20 × 1 m = ?",
g_a2:"Step 2 of 4: Every shirt also uses 80 cm. For 20 shirts: 20 × 80 cm = ?",
g_a3:"Step 3 of 4: Change 1,600 cm into metres. Remember: 100 cm = 1 m.",
g_a4:"Step 4 of 4: Put both trays together. 20 m + 16 m = ?",
g_p1:"₹100 is shared equally on the 5 pieces of 1 m. How many rupees on each piece?",
g_x1:"10 m is 2 times 5 m (see ×2 on top). So its cost is 2 times ₹100.",
g_x2:"20 m is 2 times 10 m. So its cost is 2 times the cost of 10 m.",
g_x3:"40 m is 2 times 20 m. Double the cost again.",
g_x5:"Last one! 1 m costs ₹20. How many metres can ₹2,000 buy?",
g_b1:"Step 1 of 4: Change the 5 m border into cm. Remember: 1 m = 100 cm.",
g_b2:"Step 2 of 4: How many 50 cm pieces are in 500 cm? Look at the border: each 1 m has two pieces.",
g_b3:"Step 3 of 4: Each 50 cm piece needs 1 m of thread. How many metres of thread for all the pieces?",
g_b4:"Step 4 of 4: 1 m of thread costs ₹50. What do all the metres cost?",
g_r1:"Step 1 of 3: Share the 12 km equally into 6 days. 12 km ÷ 6 = ?",
g_r2:"Step 2 of 3: Share the 600 m equally into 6 days. 600 m ÷ 6 = ?",
g_r3:"Step 3 of 3: Put both parts together. Write the km part.",
g_r4:"Step 3 of 3: Now write the m part.",
H:{a1:["Count 1 m for each shirt.","20 shirts, 1 m each: multiply 20 × 1."],
a2:["1 shirt: 80 cm. 2 shirts: 160 cm. 10 shirts: 800 cm.","20 shirts is double 10 shirts: 800 + 800 = ?"],
a3:["Every 100 cm makes 1 m.","How many hundreds are in 1,600?"],
a4:["Add the m tray and the cm tray (now in m).","20 + 16 = ?"],
p1:["Make 5 equal piles from ₹100.","Which number × 5 = 100? Count in 5s… or 20, 40, 60…"],
x1:["Top: 5 m → 10 m is ×2. Bottom does the same.","₹100 × 2 = ?"],x2:["Top: 10 m → 20 m is ×2.","₹200 × 2 = ?"],x3:["Top: 20 m → 40 m is ×2.","₹400 × 2 = ?"],
x5:["₹20 buys 1 m, ₹200 buys 10 m…","₹2,000 ÷ 20 = ?"],
b1:["1 m = 100 cm.","5 × 100 = ?"],b2:["Two 50 cm pieces make 1 m.","5 m × 2 pieces = ?"],b3:["1 piece needs 1 m of thread.","Same number as the pieces."],b4:["Each metre costs ₹50.","10 × 50 = ?"],
r1:["6 days, equal parts.","6 × ? = 12"],r2:["Share 600 into 6 equal parts.","6 × ? = 600"],r3:["Use your answer from Step 1.","12 km ÷ 6 = ? km"],r4:["Use your answer from Step 2.","600 m ÷ 6 = ? m"]},
ok1:"Yes! 20 × 1 m 80 cm = 20 m + 1,600 cm = 20 m + 16 m = 36 m.",ok2:"Yes! ₹100 ÷ 5 = ₹20 for 1 m.",
ok3:"Yes! 10 m → ₹200, 20 m → ₹400, 40 m → ₹800, and ₹2,000 buys 100 m.",
ok4:"Yes! 10 pieces of 50 cm, so 10 m of thread. 10 × ₹50 = ₹500.",ok5:"Yes! 2 km 100 m every day. 6 days make 12 km 600 m.",
endRem:"Break a length into its two units, work on each part, then put them together.",endQ:"Why does 20 × 80 cm become 16 m?",
table:"CUTTING TABLE",mTray:"m tray",cmTray:"cm tray",total:"Total =",each:"Each day =",border:"Sari border: 5 m",parts:"50 cm pieces:",thread:"Thread:",cost:"Cost: ₹",days:"Day",shirt1:"cloth for 1 shirt"},
hi:{k1:"एक कमीज़ में 1 m 80 cm कपड़ा लगता है। 20 कमीज़ों के लिए कितना कपड़ा चाहिए?",
k2:"दुकान पर थैलों का कपड़ा ₹100 में 5 m मिलता है। 1 m कितने का है?",
k3:"5 m कपड़ा ₹100 का है। 10 m, 20 m और 40 m कितने के होंगे? ₹2,000 में कितने मीटर आएँगे?",
k4:"अनीता को साड़ी की हर 50 cm किनारी के लिए 1 m धागा चाहिए। किनारी 5 m लंबी है। कितना धागा? कितने पैसे?",
k5:"12 km 600 m लंबी सड़क 6 दिनों में बनती है। हर दिन बराबर लंबाई बनती है। हर दिन कितनी सड़क बनती है?",
right:"सही!",notYet:"अभी नहीं।",
g_a1:"चरण 1/4: हर कमीज़ में 1 m लगता है। 20 कमीज़ों के लिए: 20 × 1 m = ?",
g_a2:"चरण 2/4: हर कमीज़ में 80 cm भी लगता है। 20 कमीज़ों के लिए: 20 × 80 cm = ?",
g_a3:"चरण 3/4: 1,600 cm को मीटर में बदलो। याद रखो: 100 cm = 1 m।",
g_a4:"चरण 4/4: दोनों ट्रे मिलाओ। 20 m + 16 m = ?",
g_p1:"₹100 को 1 m के 5 टुकड़ों पर बराबर बाँटो। हर टुकड़े पर कितने रुपये?",
g_x1:"10 m, 5 m का 2 गुना है (ऊपर ×2 देखो)। तो क़ीमत भी ₹100 की 2 गुना।",
g_x2:"20 m, 10 m का 2 गुना है। तो 10 m की क़ीमत का 2 गुना।",
g_x3:"40 m, 20 m का 2 गुना है। फिर से दोगुना करो।",
g_x5:"आख़िरी! 1 m ₹20 का है। ₹2,000 में कितने मीटर आएँगे?",
g_b1:"चरण 1/4: 5 m किनारी को cm में बदलो। याद रखो: 1 m = 100 cm।",
g_b2:"चरण 2/4: 500 cm में 50 cm के कितने टुकड़े? किनारी देखो: हर 1 m में दो टुकड़े।",
g_b3:"चरण 3/4: हर 50 cm टुकड़े के लिए 1 m धागा। सब टुकड़ों के लिए कितने मीटर धागा?",
g_b4:"चरण 4/4: 1 m धागा ₹50 का है। सारे मीटर कितने के?",
g_r1:"चरण 1/3: 12 km को 6 दिनों में बराबर बाँटो। 12 km ÷ 6 = ?",
g_r2:"चरण 2/3: 600 m को 6 दिनों में बराबर बाँटो। 600 m ÷ 6 = ?",
g_r3:"चरण 3/3: दोनों हिस्से साथ लिखो। km वाला हिस्सा लिखो।",
g_r4:"चरण 3/3: अब m वाला हिस्सा लिखो।",
H:{a1:["हर कमीज़ के लिए 1 m गिनो।","20 कमीज़, हर एक में 1 m: 20 × 1 करो।"],
a2:["1 कमीज़: 80 cm. 2 कमीज़: 160 cm. 10 कमीज़: 800 cm।","20 कमीज़ = 10 कमीज़ का दोगुना: 800 + 800 = ?"],
a3:["हर 100 cm से 1 m बनता है।","1,600 में कितने सौ हैं?"],
a4:["m ट्रे और cm ट्रे (अब m में) जोड़ो।","20 + 16 = ?"],
p1:["₹100 के 5 बराबर ढेर बनाओ।","कौन-सी संख्या × 5 = 100? 20, 40, 60… गिनो।"],
x1:["ऊपर: 5 m → 10 m में ×2 है। नीचे भी वही।","₹100 × 2 = ?"],x2:["ऊपर: 10 m → 20 m में ×2 है।","₹200 × 2 = ?"],x3:["ऊपर: 20 m → 40 m में ×2 है।","₹400 × 2 = ?"],
x5:["₹20 में 1 m, ₹200 में 10 m…","₹2,000 ÷ 20 = ?"],
b1:["1 m = 100 cm।","5 × 100 = ?"],b2:["50 cm के दो टुकड़े = 1 m।","5 m × 2 टुकड़े = ?"],b3:["1 टुकड़े के लिए 1 m धागा।","जितने टुकड़े, उतने मीटर।"],b4:["हर मीटर ₹50 का।","10 × 50 = ?"],
r1:["6 दिन, बराबर हिस्से।","6 × ? = 12"],r2:["600 को 6 बराबर हिस्सों में बाँटो।","6 × ? = 600"],r3:["चरण 1 का उत्तर लिखो।","12 km ÷ 6 = ? km"],r4:["चरण 2 का उत्तर लिखो।","600 m ÷ 6 = ? m"]},
ok1:"हाँ! 20 × 1 m 80 cm = 20 m + 1,600 cm = 20 m + 16 m = 36 m।",ok2:"हाँ! ₹100 ÷ 5 = 1 m के ₹20।",
ok3:"हाँ! 10 m → ₹200, 20 m → ₹400, 40 m → ₹800, और ₹2,000 में 100 m।",
ok4:"हाँ! 50 cm के 10 टुकड़े, तो 10 m धागा। 10 × ₹50 = ₹500।",ok5:"हाँ! हर दिन 2 km 100 m। 6 दिनों में 12 km 600 m।",
endRem:"लंबाई को उसकी दो इकाइयों में तोड़ो, हर हिस्से पर काम करो, फिर जोड़ो।",endQ:"20 × 80 cm, 16 m क्यों बन जाता है?",
table:"कटाई की मेज़",mTray:"m ट्रे",cmTray:"cm ट्रे",total:"कुल =",each:"हर दिन =",border:"साड़ी किनारी: 5 m",parts:"50 cm के टुकड़े:",thread:"धागा:",cost:"क़ीमत: ₹",days:"दिन",shirt1:"1 कमीज़ का कपड़ा"},
gu:{k1:"એક શર્ટમાં 1 m 80 cm કાપડ જોઈએ. 20 શર્ટ માટે કેટલું કાપડ જોઈએ?",
k2:"દુકાનમાં થેલીનું કાપડ ₹100 માં 5 m મળે છે. 1 m કેટલાનું?",
k3:"5 m કાપડ ₹100 નું છે. 10 m, 20 m અને 40 m કેટલાનાં? ₹2,000 માં કેટલા મીટર મળે?",
k4:"અનિતાને સાડીની દર 50 cm કિનારી માટે 1 m દોરો જોઈએ. કિનારી 5 m લાંબી છે. કેટલો દોરો? કેટલા પૈસા?",
k5:"12 km 600 m લાંબો રસ્તો 6 દિવસમાં બને છે. દરરોજ સરખી લંબાઈ બને છે. દરરોજ કેટલો રસ્તો બને?",
right:"સાચું!",notYet:"હજી નહીં.",
g_a1:"પગલું 1/4: દરેક શર્ટમાં 1 m વપરાય છે. 20 શર્ટ માટે: 20 × 1 m = ?",
g_a2:"પગલું 2/4: દરેક શર્ટમાં 80 cm પણ વપરાય છે. 20 શર્ટ માટે: 20 × 80 cm = ?",
g_a3:"પગલું 3/4: 1,600 cm ને મીટરમાં ફેરવો. યાદ રાખો: 100 cm = 1 m.",
g_a4:"પગલું 4/4: બંને ટ્રે ભેગી કરો. 20 m + 16 m = ?",
g_p1:"₹100 ને 1 m ના 5 ટુકડા પર સરખા વહેંચો. દરેક ટુકડા પર કેટલા રૂપિયા?",
g_x1:"10 m એ 5 m નું 2 ગણું છે (ઉપર ×2 જુઓ). તો કિંમત પણ ₹100 નું 2 ગણું.",
g_x2:"20 m એ 10 m નું 2 ગણું છે. તો 10 m ની કિંમતનું 2 ગણું.",
g_x3:"40 m એ 20 m નું 2 ગણું છે. ફરી બમણું કરો.",
g_x5:"છેલ્લું! 1 m ₹20 નું છે. ₹2,000 માં કેટલા મીટર મળે?",
g_b1:"પગલું 1/4: 5 m કિનારીને cm માં ફેરવો. યાદ રાખો: 1 m = 100 cm.",
g_b2:"પગલું 2/4: 500 cm માં 50 cm ના કેટલા ટુકડા? કિનારી જુઓ: દરેક 1 m માં બે ટુકડા.",
g_b3:"પગલું 3/4: દરેક 50 cm ટુકડા માટે 1 m દોરો. બધા ટુકડા માટે કેટલા મીટર દોરો?",
g_b4:"પગલું 4/4: 1 m દોરો ₹50 નો છે. બધા મીટર કેટલાના?",
g_r1:"પગલું 1/3: 12 km ને 6 દિવસમાં સરખા વહેંચો. 12 km ÷ 6 = ?",
g_r2:"પગલું 2/3: 600 m ને 6 દિવસમાં સરખા વહેંચો. 600 m ÷ 6 = ?",
g_r3:"પગલું 3/3: બંને ભાગ સાથે લખો. km ભાગ લખો.",
g_r4:"પગલું 3/3: હવે m ભાગ લખો.",
H:{a1:["દરેક શર્ટ માટે 1 m ગણો.","20 શર્ટ, દરેકમાં 1 m: 20 × 1 કરો."],
a2:["1 શર્ટ: 80 cm. 2 શર્ટ: 160 cm. 10 શર્ટ: 800 cm.","20 શર્ટ = 10 શર્ટનું બમણું: 800 + 800 = ?"],
a3:["દર 100 cm થી 1 m બને.","1,600 માં કેટલા સો છે?"],
a4:["m ટ્રે અને cm ટ્રે (હવે m માં) ઉમેરો.","20 + 16 = ?"],
p1:["₹100 ના 5 સરખા ઢગલા બનાવો.","કઈ સંખ્યા × 5 = 100? 20, 40, 60… ગણો."],
x1:["ઉપર: 5 m → 10 m માં ×2 છે. નીચે પણ એ જ.","₹100 × 2 = ?"],x2:["ઉપર: 10 m → 20 m માં ×2 છે.","₹200 × 2 = ?"],x3:["ઉપર: 20 m → 40 m માં ×2 છે.","₹400 × 2 = ?"],
x5:["₹20 માં 1 m, ₹200 માં 10 m…","₹2,000 ÷ 20 = ?"],
b1:["1 m = 100 cm.","5 × 100 = ?"],b2:["50 cm ના બે ટુકડા = 1 m.","5 m × 2 ટુકડા = ?"],b3:["1 ટુકડા માટે 1 m દોરો.","જેટલા ટુકડા, તેટલા મીટર."],b4:["દરેક મીટર ₹50 નો.","10 × 50 = ?"],
r1:["6 દિવસ, સરખા ભાગ.","6 × ? = 12"],r2:["600 ને 6 સરખા ભાગમાં વહેંચો.","6 × ? = 600"],r3:["પગલા 1 નો જવાબ લખો.","12 km ÷ 6 = ? km"],r4:["પગલા 2 નો જવાબ લખો.","600 m ÷ 6 = ? m"]},
ok1:"હા! 20 × 1 m 80 cm = 20 m + 1,600 cm = 20 m + 16 m = 36 m.",ok2:"હા! ₹100 ÷ 5 = 1 m ના ₹20.",
ok3:"હા! 10 m → ₹200, 20 m → ₹400, 40 m → ₹800, અને ₹2,000 માં 100 m.",
ok4:"હા! 50 cm ના 10 ટુકડા, તો 10 m દોરો. 10 × ₹50 = ₹500.",ok5:"હા! દરરોજ 2 km 100 m. 6 દિવસમાં 12 km 600 m.",
endRem:"લંબાઈને તેના બે એકમમાં તોડો, દરેક ભાગ પર કામ કરો, પછી ભેગું કરો.",endQ:"20 × 80 cm, 16 m કેમ બને છે?",
table:"કાપવાનું ટેબલ",mTray:"m ટ્રે",cmTray:"cm ટ્રે",total:"કુલ =",each:"દરરોજ =",border:"સાડીની કિનારી: 5 m",parts:"50 cm ના ટુકડા:",thread:"દોરો:",cost:"કિંમત: ₹",days:"દિવસ",shirt1:"1 શર્ટનું કાપડ"}};
/* build "right + next step" and hint keys for every box */
for(const l in T){ const H=T[l].H; for(const id in H){ T[l]["n_"+id]=T[l].right+" "+(T[l]["g_"+id]||""); H[id].forEach((h,i)=>T[l]["hk_"+id+"_"+i]=h); T[l]["w_"+id]=T[l].notYet+" "+H[id][0]; } }
const CHAR={kurta:"#8a4fd0",hair:"bun"};
const STAGE_BG="#c8935c";
const DEFS_X=`<pattern id="cloth" width="20" height="20" patternUnits="userSpaceOnUse"><rect width="20" height="20" fill="#5aa7d6"/><path d="M0 10 H20 M10 0 V20" stroke="#fff" stroke-opacity=".35" stroke-width="3"/></pattern>
<pattern id="sari" width="40" height="30" patternUnits="userSpaceOnUse"><rect width="40" height="30" fill="#c2185b"/><circle cx="20" cy="15" r="6" fill="#f2c14e"/><rect y="0" width="40" height="5" fill="#f2c14e"/><rect y="25" width="40" height="5" fill="#f2c14e"/></pattern>
<linearGradient id="note" x1="0" y1="0" x2="1" y2="1"><stop offset="0" stop-color="#b7d7a8"/><stop offset="1" stop-color="#7fae6a"/></linearGradient>`;
const ORDER={shirt:["a1","a2","a3","a4"],price:["p1"],dnl:["x1","x2","x3","x5"],anita:["b1","b2","b3","b4"],road:["r1","r2","r3","r4"]};
const ANS={a1:20,a2:1600,a3:16,a4:36,p1:20,x1:200,x2:400,x3:800,x5:100,b1:500,b2:10,b3:10,b4:500,r1:2,r2:100,r3:2,r4:100};
const STEPS=[{k:"shirt",task:"k1",start:"g_a1"},{k:"price",task:"k2",start:"g_p1"},{k:"dnl",task:"k3",start:"g_x1"},{k:"anita",task:"k4",start:"g_b1"},{k:"road",task:"k5",start:"g_r1"}];
function initStep(d,st){ st.active=ORDER[d.k][0]; }
function table(){ return `<rect width="940" height="560" fill="url(#wood)"/><rect width="940" height="560" fill="url(#grain)"/>`; }
function strips(x,y,n,w,col){ let s=""; for(let i=0;i<n;i++) s+=`<rect x="${x+(i%10)*(w+4)}" y="${y+Math.floor(i/10)*16}" width="${w}" height="12" rx="3" fill="${col||'url(#cloth)'}" stroke="#2f6f96" class="pop" style="animation-delay:${i*.03}s"/>`; return s; }
const unit=(x,y,u)=>TX(x,y,u,{s:24,c:'#5e6878'});
function scene(d){
  if(d.k==="shirt"){
    let g=table()+`${TX(40,40,t('table'),{f:'Mukta',s:13,c:'#fff6e4',x:'letter-spacing="2"'})}
     <g filter="url(#sh)"><rect x="40" y="56" width="560" height="96" rx="10" fill="#fffaf0"/></g>
     <rect x="60" y="72" width="360" height="44" fill="url(#cloth)" stroke="#2f6f96"/><rect x="420" y="72" width="160" height="44" fill="url(#cloth)" stroke="#2f6f96" opacity=".7"/>
     ${TX(240,102,"1 m",{a:'middle',s:26,c:'#fff'})}${TX(500,102,"80 cm",{a:'middle',s:22,c:'#fff'})}${TX(320,142,t('shirt1'),{a:'middle',f:'Mukta',w:700,s:16,c:'#5e6878'})}
     <g filter="url(#sh)"><rect x="620" y="56" width="290" height="96" rx="14" fill="#c4600d"/></g>${TX(765,118,"× 20",{a:'middle',s:44,c:'#fff'})}
     <g filter="url(#sh)"><rect x="40" y="168" width="420" height="150" rx="14" fill="#fff4e6"/><rect x="480" y="168" width="430" height="150" rx="14" fill="#eef5ff"/></g>
     ${TX(60,194,t('mTray')+" (1 m × 20)",{f:'Mukta',w:700,s:16,c:'#c4600d'})}${TX(500,194,t('cmTray')+" (80 cm × 20)",{f:'Mukta',w:700,s:16,c:'#2f7de1'})}`;
    if(st.ok.a1) g+=strips(60,206,20,34)+TX(250,290,"20 m",{a:'middle',s:28,c:'#c4600d'});
    if(st.ok.a2&&!st.ok.a3) g+=TX(695,270,"1,600 cm",{a:'middle',s:40,c:'#2f7de1'});
    if(st.ok.a3) g+=strips(500,206,16,34,"#9fd0ff")+TX(695,290,"16 m",{a:'middle',s:28,c:'#2f7de1'});
    g+=`<g filter="url(#sh)"><rect x="200" y="334" width="710" height="196" rx="18" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>
     ${TX(420,374,"20 × 1 m =",{a:'end',s:28})}${box("a1",432,344,110)}${unit(550,376,"m")}
     ${TX(420,422,"20 × 80 cm =",{a:'end',s:28})}${box("a2",432,392,130)}${unit(570,424,"cm")}
     ${TX(420,470,"1,600 cm =",{a:'end',s:28})}${box("a3",432,440,110)}${unit(550,472,"m")}
     ${TX(420,518,t('total'),{a:'end',f:'Mukta',w:800,s:26})}${box("a4",432,488,110,38,24)}${unit(550,516,"m")}
     ${chr(100,460,.62)}`;
    return g;
  }
  if(d.k==="price"){
    let g=table()+`<g filter="url(#sh)"><rect x="60" y="50" width="500" height="140" rx="14" fill="#fffaf0"/></g>`;
    for(let i=0;i<5;i++) g+=`<rect x="${80+i*94}" y="70" width="84" height="64" rx="8" fill="url(#cloth)" stroke="#2f6f96"/>${TX(122+i*94,110,"1 m",{a:'middle',s:22,c:'#fff'})}
      <rect x="${92+i*94}" y="142" width="60" height="32" rx="16" fill="${st.ok.p1?'#f2c14e':'#fff'}" stroke="#a88a1a" stroke-width="2"/>${TX(122+i*94,165,st.ok.p1?"₹20":"₹ ?",{a:'middle',s:18})}`;
    g+=`<g filter="url(#sh)" opacity="${st.ok.p1?.35:1}"><rect x="620" y="70" width="260" height="120" rx="10" fill="url(#note)" stroke="#4f7a3e" stroke-width="3"/>${TX(750,150,"₹100",{a:'middle',s:52,c:'#2d4a22'})}</g>
     ${TX(750,224,"= 5 m",{a:'middle',s:30,c:'#fff6e4'})}
     <g filter="url(#sh)"><rect x="200" y="300" width="560" height="130" rx="18" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>
     ${TX(470,378,"1 m = ₹",{a:'end',s:38})}${box("p1",482,336,130,56,32)}
     ${chr(100,470,.62)}`;
    return g;
  }
  if(d.k==="dnl"){
    // 0 to 40 m in proportion, then a break, then 100 m
    const X0=150, S=14, X={5:X0+5*S,10:X0+10*S,20:X0+20*S,40:X0+40*S,100:820}, TY=170, BY=300, FAR={5:0,10:1,20:0,40:1,100:0};
    const CT="#cfe8ff", CB="#ffe08a";
    let g=`<rect width="940" height="560" fill="url(#peg)"/><g filter="url(#sh)"><rect x="40" y="24" width="880" height="470" rx="16" fill="url(#board)" stroke="#8a5a2e" stroke-width="10"/></g>
     <line x1="${X0}" y1="${TY}" x2="${X0+40*S+30}" y2="${TY}" stroke="${CT}" stroke-width="4"/><line x1="${X0+40*S+60}" y1="${TY}" x2="860" y2="${TY}" stroke="${CT}" stroke-width="4"/>
     <line x1="${X0}" y1="${BY}" x2="${X0+40*S+30}" y2="${BY}" stroke="${CB}" stroke-width="4"/><line x1="${X0+40*S+60}" y1="${BY}" x2="860" y2="${BY}" stroke="${CB}" stroke-width="4"/>
     ${[TY,BY].map(y=>`<path d="M${X0+40*S+34} ${y+12} l8 -24 M${X0+40*S+48} ${y+12} l8 -24" stroke="#fff" stroke-width="3"/>`).join("")}
     <rect x="56" y="${TY-20}" width="64" height="40" rx="12" fill="${CT}"/>${TX(88,TY+10,"m",{a:'middle',s:26})}
     <rect x="56" y="${BY-20}" width="64" height="40" rx="12" fill="${CB}"/>${TX(88,BY+10,"₹",{a:'middle',s:26})}
     ${TX(X0-8,TY+7,"0",{a:'end',s:20,c:CT})}${TX(X0-8,BY+7,"0",{a:'end',s:20,c:CB})}`;
    const top={5:"5 m",10:"10 m",20:"20 m",40:"40 m",100:null}, bot={5:"₹100",10:"x1",20:"x2",40:"x3",100:"₹2,000"};
    [5,10,20,40,100].forEach(v=>{ const x=X[v];
      g+=`<line x1="${x}" y1="${TY-10}" x2="${x}" y2="${TY+10}" stroke="${CT}" stroke-width="3"/><line x1="${x}" y1="${BY-10}" x2="${x}" y2="${BY+10}" stroke="${CB}" stroke-width="3"/><line x1="${x}" y1="${TY+12}" x2="${x}" y2="${BY-12}" stroke="#fff" stroke-opacity=".25" stroke-dasharray="4 5"/>`;
      g+= top[v]? TX(x,TY-18,top[v],{a:'middle',s:22,c:CT}) : box("x5",x-46,TY-56,92,38,20)+TX(x+50,TY-30,"m",{s:18,c:CT});
      const b=bot[v], dy=FAR[v]?48:0; if(FAR[v]) g+=`<line x1="${x}" y1="${BY+12}" x2="${x}" y2="${BY+66}" stroke="${CB}" stroke-opacity=".5" stroke-width="1.5"/>`;
      g+= b.startsWith("x")? `${TX(x-52,BY+48+dy,"₹",{a:'end',s:20,c:CB})}`+box(b,x-48,BY+20+dy,96,38,20) : TX(x,BY+44+dy,b,{a:'middle',s:22,c:CB}); });
    // given ×2 jumps on the top line, same jumps (blank) on the bottom
    [[5,10],[10,20],[20,40]].forEach(([a,b])=>{ const xm=(X[a]+X[b])/2; g+=`<path d="M${X[a]} ${TY-44} Q${xm} ${TY-84} ${X[b]} ${TY-44}" stroke="${CT}" stroke-width="2.5" fill="none"/><rect x="${xm-22}" y="${TY-96}" width="44" height="24" rx="8" fill="${CT}"/>`+TX(xm,TY-78,"×2",{a:'middle',s:16});
      const on=st.active===({10:"x1",20:"x2",40:"x3"})[b]&&!st.solved; g+=`<path d="M${X[a]} ${BY+120} Q${xm} ${BY+156} ${X[b]} ${BY+120}" stroke="${on?'#ffd36b':'#9fe0c4'}" stroke-width="${on?4:2.5}" fill="none" stroke-dasharray="${on?'':'6 5'}"/>`+TX(xm,BY+172,"×2",{a:'middle',s:16,c:on?'#ffd36b':'#9fe0c4'}); });
    return g+chr(70,515,.48);
  }
  if(d.k==="anita"){
    const W=700, X0=110; let g=table()+`${TX(X0,58,t('border'),{f:'Mukta',w:700,s:20,c:'#fff6e4'})}<g filter="url(#sh)"><rect x="${X0}" y="70" width="${W}" height="56" fill="url(#sari)"/></g>`;
    for(let i=0;i<=5;i++) g+=`<line x1="${X0+i*W/5}" y1="64" x2="${X0+i*W/5}" y2="134" stroke="#fff" stroke-width="4"/>`+(i<5?TX(X0+i*W/5+W/10,152,"1 m",{a:'middle',s:18,c:'#fff6e4'}):"");
    if(st.ok.b2) for(let i=0;i<5;i++) g+=`<line x1="${X0+i*W/5+W/10}" y1="68" x2="${X0+i*W/5+W/10}" y2="130" stroke="#fff" stroke-width="2.5" stroke-dasharray="5 4" class="pop"/>`;
    if(st.ok.b3) for(let i=0;i<10;i++) g+=`<path d="M${X0+i*W/10+6} 172 q${W/40} -14 ${W/20} 0 t${W/20-12} 0" stroke="#f2c14e" stroke-width="4" fill="none" class="pop" style="animation-delay:${i*.08}s"/>`;
    if(st.ok.b4) for(let i=0;i<10;i++) g+=`<g class="pop" style="animation-delay:${i*.06}s"><circle cx="${X0+35+i*70}" cy="214" r="22" fill="#f2c14e" stroke="#a88a1a" stroke-width="2"/>${TX(X0+35+i*70,220,"₹50",{a:'middle',s:14})}</g>`;
    g+=`<g filter="url(#sh)"><rect x="200" y="250" width="710" height="280" rx="18" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>
     ${TX(520,296,"5 m =",{a:'end',s:30})}${box("b1",532,266,120)}${unit(660,298,"cm")}
     ${TX(520,360,t('parts'),{a:'end',f:'Mukta',w:700,s:22})}${box("b2",532,330,100)}
     ${TX(520,424,t('thread'),{a:'end',f:'Mukta',w:700,s:22})}${box("b3",532,394,100)}${unit(640,426,"m")}
     ${TX(520,490,t('cost'),{a:'end',f:'Mukta',w:700,s:24})}${box("b4",532,458,120)}
     ${chr(100,440,.62)}`;
    return g;
  }
  if(d.k==="road"){
    const X0=80, W=800; let g=`<rect width="940" height="560" fill="url(#sky)"/><rect y="150" width="940" height="410" fill="url(#field)"/>
     <rect x="${X0}" y="170" width="${W}" height="50" rx="8" fill="url(#dirt)"/>${TX(X0,160,"0",{s:20})}${TX(X0+W,160,"12 km 600 m",{a:'end',s:20})}`;
    for(let i=1;i<6;i++) g+=`<line x1="${X0+i*W/6}" y1="166" x2="${X0+i*W/6}" y2="224" stroke="#7a4f27" stroke-width="2" stroke-dasharray="5 4"/>`;
    for(let i=0;i<6;i++) g+=TX(X0+i*W/6+W/12,250,t('days')+" "+(i+1),{a:'middle',f:'Mukta',w:700,s:16});
    if(st.solved) for(let i=0;i<6;i++) g+=`<g class="pop" style="animation-delay:${i*.25}s"><rect x="${X0+i*W/6+2}" y="172" width="${W/6-4}" height="46" rx="6" fill="#4a4f57"/><line x1="${X0+i*W/6+10}" y1="195" x2="${X0+(i+1)*W/6-10}" y2="195" stroke="#fff" stroke-width="3" stroke-dasharray="12 8"/></g>`;
    g+=`<g filter="url(#sh)"><rect x="200" y="280" width="710" height="250" rx="18" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>
     ${TX(520,330,"12 km ÷ 6 =",{a:'end',s:30})}${box("r1",532,300,100)}${unit(640,332,"km")}
     ${TX(520,400,"600 m ÷ 6 =",{a:'end',s:30})}${box("r2",532,370,110)}${unit(650,402,"m")}
     ${TX(420,486,t('each'),{a:'end',f:'Mukta',w:700,s:26})}${box("r3",432,456,90)}${unit(530,488,"km")}${box("r4",584,456,110)}${unit(702,488,"m")}
     ${chr(100,440,.62)}`;
    return g;
  }
}
/* clicking a box picks it; what to do in it is rung 1 of Hint, not a line shown on the tap */
function bind(d){ stage.querySelectorAll(".box.ck").forEach(e=>{ const f=e.onclick; e.onclick=()=>{ f(); st.hint=0; setFb(null); }; }); }
function check(d){
  const list=ORDER[d.k].map(id=>({id,ans:ANS[id],no:"w_"+id,nextKey:"n_"+id}));
  const before=st.active;
  if(seq(list)) win({shirt:"ok1",price:"ok2",dnl:"ok3",anita:"ok4",road:"ok5"}[d.k]);
  if(st.active!==before) st.hint=0;
}
function hintKeys(d){ const id=st.active||ORDER[d.k][0]; return ["hk_"+id+"_0","hk_"+id+"_1"]; }
function howKey(d){ return "g_"+(st.active||ORDER[d.k][0]); }   /* what to do in this box: no longer shown on load / tap, it is rung 1 of Hint */
function END_BG(){ return `<rect width="1200" height="560" fill="url(#wood)"/><rect width="1200" height="560" fill="url(#grain)"/>`; }
function END_ART(){ return `<rect x="380" y="206" width="300" height="40" fill="url(#cloth)" stroke="#2f6f96"/><rect x="680" y="206" width="134" height="40" fill="#9fd0ff" stroke="#2f6f96"/>${TX(530,234,"20 m",{a:'middle',s:24,c:'#fff'})}${TX(747,234,"16 m",{a:'middle',s:22})}${TX(600,296,"20 m + 1,600 cm = 36 m",{a:'middle',s:28})}`; }

/* ================= COMMON ENGINE (Chapter 1 V2 frame) ================= */
const COMMON={
en:{hint:"Hint",hn:"Hint {i} of {n}: ",clear:"Reset",check:"Check",next:"Next",again:"Start again",restart:"Restart",keys:"NUMBER KEYS",snd:"Sound",sndOn:"Sound on",sndOff:"Sound off",snd:"Sound",sndOn:"Sound on",sndOff:"Sound off",
typeHere:"Tap an orange box and type with the number keys. Then press Check.",fill:"Fill the orange box first.",nextBox:"Right! Now fill the next box.",
sayHi:"Let's find out!",sayYay:"Yay! Well done!",sayHmm:"Hmm… look again!",sayThink:"You can do it!",endTitle:"Well done!",talk:"Talk about it with your friend.",sample:"sample"},
hi:{hint:"संकेत",hn:"संकेत {i}/{n}: ",clear:"दोबारा",check:"जाँचो",next:"आगे",again:"फिर से शुरू",restart:"फिर से",keys:"अंक बटन",snd:"आवाज़",sndOn:"आवाज़ चालू",sndOff:"आवाज़ बंद",snd:"आवाज़",sndOn:"आवाज़ चालू",sndOff:"आवाज़ बंद",
typeHere:"नारंगी डिब्बे पर टैप करो और अंक बटन से लिखो। फिर 'जाँचो' दबाओ।",fill:"पहले नारंगी डिब्बा भरो।",nextBox:"सही! अब अगला डिब्बा भरो।",
sayHi:"चलो पता लगाएँ!",sayYay:"वाह! बहुत अच्छे!",sayHmm:"हम्म… फिर से देखो!",sayThink:"तुम कर सकते हो!",endTitle:"शाबाश!",talk:"अपने दोस्त से इस पर बात करो।",sample:"नमूना"},
gu:{hint:"સંકેત",hn:"સંકેત {i}/{n}: ",clear:"ફરી",check:"તપાસો",next:"આગળ",again:"ફરી શરૂ કરો",restart:"ફરી",keys:"અંક બટન",snd:"અવાજ",sndOn:"અવાજ ચાલુ",sndOff:"અવાજ બંધ",snd:"અવાજ",sndOn:"અવાજ ચાલુ",sndOff:"અવાજ બંધ",
typeHere:"નારંગી ખાના પર ટૅપ કરો અને અંક બટનથી લખો. પછી 'તપાસો' દબાવો.",fill:"પહેલાં નારંગી ખાનું ભરો.",nextBox:"સાચું! હવે આગળનું ખાનું ભરો.",
sayHi:"ચાલો શોધીએ!",sayYay:"વાહ! ખૂબ સરસ!",sayHmm:"હમ્મ… ફરી જુઓ!",sayThink:"તમે કરી શકો!",endTitle:"શાબાશ!",talk:"તમારા મિત્ર સાથે આ વિશે વાત કરો.",sample:"નમૂનો"}};
for(const l in COMMON) T[l]=Object.assign({},COMMON[l],T[l]);
let L="en", s=0, st={}, ended=false, busy=false, stars=0, fbState={}, soundOn=true;
let RS=[];   /* RS[i] = step i as the child left it (its state and message): a dot brings it back, a solved step shows its solved view */
const t=(k,p)=>{let x=(T[L]&&T[L][k])||T.en[k]||k; if(p) for(const a in p) x=x.split("{"+a+"}").join(p[a]); return x;};
const fmt=n=>Number(n).toLocaleString("en-IN");
const $=id=>document.getElementById(id), stage=$("stage");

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

/* this tool's own cues for right / wrong / tap, kept as they were */
let AC=null;
function tone(f,d,type="sine",v=.15,slide){ if(!soundOn) return; try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  const o=AC.createOscillator(), g=AC.createGain(); o.type=type; o.frequency.value=f; if(slide) o.frequency.exponentialRampToValueAtTime(slide,AC.currentTime+d);
  g.gain.setValueAtTime(v,AC.currentTime); g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d); o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime+d);}catch(e){} }
const psfx={tap:()=>tone(660,.06,"triangle",.08), good:()=>{lastBig=performance.now();tone(660,.12);setTimeout(()=>tone(880,.12),110);setTimeout(()=>tone(1175,.22),220);},
  ding:()=>{lastBig=performance.now();tone(880,.1);setTimeout(()=>tone(1175,.15),90);}, bad:()=>{lastBig=performance.now();tone(220,.25,"sawtooth",.06,160);}, roll:()=>tone(180,.25,"triangle",.1,320), pop:()=>tone(900,.07,"triangle",.07)};

/* svg defs */
const DEFS=`<defs>
<filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".33"/></filter>
<filter id="shs" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity=".33"/></filter>
<pattern id="peg" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#d9c49c"/><circle cx="14" cy="14" r="3.2" fill="#8d7650"/></pattern>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8935c"/><stop offset="1" stop-color="#9d6a3a"/></linearGradient>
<pattern id="grain" width="220" height="40" patternUnits="userSpaceOnUse"><path d="M0 12 Q55 4 110 12 T220 12 M0 30 Q60 24 120 31 T220 29" stroke="#6e4422" stroke-opacity=".25" fill="none" stroke-width="2"/></pattern>
<linearGradient id="tape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe17a"/><stop offset="1" stop-color="#e9bf35"/></linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#78b4ea"/><stop offset="1" stop-color="#d7ecfa"/></linearGradient>
<linearGradient id="field" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8cc06a"/><stop offset="1" stop-color="#5f9a43"/></linearGradient>
<linearGradient id="dirt" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#d9b98a"/><stop offset="1" stop-color="#b8946a"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4250"/><stop offset="1" stop-color="#1c2028"/></linearGradient>
<linearGradient id="board" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5d4a"/><stop offset="1" stop-color="#244a3b"/></linearGradient>
<linearGradient id="paper" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fffdf6"/><stop offset="1" stop-color="#f3ecdc"/></linearGradient>
${typeof DEFS_X!=="undefined"?DEFS_X:""}
</defs>`;
const TX=(x,y,str,o={})=>`<text x="${x}" y="${y}" text-anchor="${o.a||'start'}" font-family="${o.f?o.f+',sans-serif':"'Baloo 2',Mukta,sans-serif"}" font-weight="${o.w||800}" font-size="${o.s||26}" fill="${o.c||'#17325b'}" ${o.x||''}>${str}</text>`;

/* character bust */
function chr(x,y,sc){
  const m=st.mood||"idle", C=CHAR;
  const mouth= m==="happy"?`<path d="M-9 8 Q0 18 9 8" stroke="#5a2a1a" stroke-width="3" fill="#fff"/>`: m==="oops"?`<ellipse cx="0" cy="11" rx="5" ry="6" fill="#5a2a1a"/>`:`<path d="M-7 10 Q0 14 7 10" stroke="#5a2a1a" stroke-width="3" fill="none"/>`;
  const eyes= m==="think"?`<circle cx="-9" cy="-6" r="3" fill="#222"/><circle cx="9" cy="-6" r="3" fill="#222"/>`:`<ellipse cx="-9" cy="-2" rx="3.4" ry="${m==='happy'?2:4}" fill="#222"/><ellipse cx="9" cy="-2" rx="3.4" ry="${m==='happy'?2:4}" fill="#222"/>`;
  const hair= C.hair==="plaits"?`<path d="M-28 -18 Q-34 30 -24 48 L-16 20Z" fill="#2b1d14"/><path d="M28 -18 Q34 30 24 48 L16 20Z" fill="#2b1d14"/><circle cx="-24" cy="50" r="5" fill="#e85d8a"/><circle cx="24" cy="50" r="5" fill="#e85d8a"/>`
            : C.hair==="bun"?`<circle cx="22" cy="-28" r="9" fill="#1d130d"/>`:"";
  const top= C.hair==="short"?`<path d="M-29 -2 Q-32 -34 0 -34 Q32 -34 29 -2 Q22 -20 0 -22 Q-22 -20 -29 -2Z" fill="#1d130d"/>`:`<path d="M-29 -4 Q-30 -34 0 -34 Q30 -34 29 -4 Q16 -22 0 -20 Q-16 -22 -29 -4Z" fill="#2b1d14"/>`;
  const say=st.say?t(st.say):"", w=Math.max(150,say.length*9.8);
  const bubble= st.say?`<g class="pop"><rect x="44" y="-58" width="${w}" height="44" rx="14" fill="#fff" stroke="#17325b" stroke-width="2"/><path d="M50 -16 l-12 16 l26 -16Z" fill="#fff" stroke="#17325b" stroke-width="2"/><rect x="48" y="-20" width="20" height="5" fill="#fff"/>${TX(60,-30,say,{f:'Mukta',w:700,s:17})}</g>`:"";
  return `<g transform="translate(${x},${y}) scale(${sc})" filter="url(#shs)">${hair}
    <path d="M-38 92 Q-36 52 0 50 Q36 52 38 92Z" fill="${C.kurta}"/><path d="M-10 52 L0 66 L10 52" fill="#fff3dc"/>
    <rect x="-7" y="30" width="14" height="22" fill="#7a4a2c"/><circle cx="0" cy="0" r="28" fill="${C.skin||'#9a6644'}"/>${top}
    ${eyes}<circle cx="-15" cy="6" r="4" fill="#e88a7a" opacity=".5"/><circle cx="15" cy="6" r="4" fill="#e88a7a" opacity=".5"/>${mouth}
  </g><g transform="translate(${x},${y}) scale(${sc})">${bubble}</g>`;
}
function starChip(){ return `<g filter="url(#shs)"><rect x="790" y="10" width="130" height="38" rx="19" fill="#fff"/>
  <path d="M818 17 l4.2 8.6 9.4 1.4 -6.8 6.6 1.6 9.4 -8.4 -4.4 -8.4 4.4 1.6 -9.4 -6.8 -6.6 9.4 -1.4Z" fill="#f2b51c" stroke="#c48f00" stroke-width="1.5"/>
  ${TX(842,36,`${stars} / ${STEPS.length}`,{s:20})}</g>`; }
function keypad(on,extra){
  let k=`<rect x="940" y="0" width="260" height="560" fill="${typeof PANEL_BG!=='undefined'?PANEL_BG:'#d9c49c'}"/><g filter="url(#sh)"><rect x="955" y="18" width="230" height="524" rx="18" fill="url(#wood)" stroke="#7a4f27" stroke-width="3"/><rect x="955" y="18" width="230" height="524" rx="18" fill="url(#grain)"/></g>
   ${TX(1070,54,t('keys'),{a:'middle',f:'Mukta',s:14,c:'#fff6e4',x:'letter-spacing="2"'})}`;
  const keys=[1,2,3,4,5,6,7,8,9,"⌫",0];
  keys.forEach((v,i)=>{ const col=v===0?1:i%3,row=Math.floor(i/3), x=972+col*68, y=72+row*76;
    k+=`<g class="${on?'ck':''} key" data-k="${v}" opacity="${on?1:.35}" filter="url(#shs)"><rect x="${x}" y="${y}" width="60" height="64" rx="12" fill="#f6ead2" stroke="#b58e63" stroke-width="2"/>${TX(x+30,y+43,v,{a:'middle',s:30})}</g>`; });
  if(extra&&extra.length){ const eon=on&&extra.on!==false;
    extra.forEach((v,i)=>{ const x=972+i*102, y=394;
      k+=`<g class="${eon?'ck':''} key" data-k="${v}" opacity="${eon?1:.35}" filter="url(#shs)"><rect x="${x}" y="${y}" width="94" height="64" rx="12" fill="#fff" stroke="#17325b" stroke-width="3"/>${TX(x+47,y+46,v,{a:'middle',s:40})}</g>`; }); }
  return k;
}
function box(id,x,y,w,h=46,fs=28){
  const on=st.active===id&&!st.ok[id]&&!st.solved, ok=st.ok[id], v=st.vals[id]||"";
  const stroke= ok?'#1e8e4e': on?'#c4600d':'#b9b2a2', fill= ok?'#e6f4ea': on?'#fff4e6':'#fff';
  return `<g class="${ok||st.solved?'':'ck'} box" data-id="${id}" id="box_${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="3" ${v||ok?'':'stroke-dasharray="8 6"'}/>
   <text x="${x+w/2}" y="${y+h/2+fs*.36}" text-anchor="middle" font-family="Courier New,monospace" font-weight="800" font-size="${fs}" fill="#17325b">${v}${on?'<tspan class="blink">|</tspan>':''}</text></g>`;
}
function confetti(){ const svg=stage.querySelector("svg"); if(!svg) return; const g=document.createElementNS("http://www.w3.org/2000/svg","g"); svg.appendChild(g);
  const cols=["#f2b51c","#e85d8a","#2f7de1","#1e8e4e","#c4600d"]; const ps=[];
  for(let i=0;i<40;i++){ const c=document.createElementNS("http://www.w3.org/2000/svg","rect"); c.setAttribute("width",10); c.setAttribute("height",6); c.setAttribute("fill",cols[i%5]); g.appendChild(c);
    ps.push({c,x:470,y:300,vx:(Math.random()-.5)*16,vy:-Math.random()*14-4,r:Math.random()*360}); }
  const t0=performance.now(); (function step(n){ ps.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy+=.6; p.r+=12; p.c.setAttribute("transform",`translate(${p.x},${p.y}) rotate(${p.r})`); });
    if(n-t0<1600) requestAnimationFrame(step); else g.remove(); })(t0);
}
function win(key,p){ st.solved=true; stars++; st.mood="happy"; st.say="sayYay"; draw(); setFb(key,"ok",p); psfx.good(); confetti(); }
function lose(key,p){ st.mood="oops"; st.say="sayHmm"; draw(); setFb(key,"no",p); psfx.bad(); const b=stage.querySelector("#box_"+st.active); if(b) b.classList.add("shake"); }
function cheer(key,p){ st.mood="happy"; st.say="sayYay"; draw(); setFb(key,"ok",p); psfx.ding(); }
/* check a list of boxes in order: [{id,ans,no,p}] → true when all are right */
function seq(list){
  let progressed=false;
  for(const it of list){
    if(st.ok[it.id]) continue;
    const v=st.vals[it.id];
    if(!v){ st.active=it.id; if(progressed){ cheer(it.nextKey||"nextBox"); } else lose("fill"); return false; }
    if(String(v)!==String(it.ans)){ st.active=it.id; lose(it.no,it.p); return false; }
    st.ok[it.id]=true; progressed=true; if(it.onOk) it.onOk();
  }
  return true;
}
function anim(dur,fn,done){ busy=true; const t0=performance.now(); (function step(n){ const p=Math.min(1,(n-t0)/dur); fn(p); if(p<1) requestAnimationFrame(step); else { busy=false; done&&done(); } })(t0); }

/* flow */
/* the feedback strip is drawn only while there is a message */
/* the strip is hidden (display:none) unless the child pressed Hint or did something that needs a reply: setFb(null) hides it. h={i,n,how}: a Hint rung, drawn "Hint i of n: " + (rung 1 only) the step's how-to line + the rung text */
function setFb(k,c,p,h){ fbState={k,c,p,h}; const f=$("fb"); f.className="fb "+(c||""); f.style.display=k?"":"none"; $("fbic").textContent=c==="ok"?"✓":c==="no"?"!":"i"; $("fbt").textContent=k?fbText(fbState):""; }
function fbText(f){ return (f.h?t("hn",{i:f.h.i,n:f.h.n})+(f.h.how?t(f.h.how)+" ":""):"")+t(f.k,f.p); }
/* one rung per press, never past the last rung; rung 1 also carries the how-to line that used to open the step */
function showHint(ks,how){ const n=ks.length, i=Math.min(n,Math.max(1,st.hint||1)); st.hint=i; setFb(ks[i-1],"info",null,{i,n,how:i===1?how:null}); }
/* the step dots: real buttons, one per step, always clickable; green = that step was solved */
const isDone=i=>ended||(i===s?!!st.solved:!!(RS[i]&&RS[i].st.solved));
function dots(){
  $("dots").innerHTML=STEPS.map((_,i)=>{ const on=i===s&&!ended, dn=isDone(i), lb=(i+1)+(dn?" \u2713":"");
    return `<button type="button" class="dot${on?" on":""}${dn?" done":""}" data-i="${i}" aria-label="${lb}" title="${lb}"${on?' aria-current="step"':""}><i aria-hidden="true"></i></button>`; }).join("");
  $("dots").querySelectorAll(".dot").forEach(b=>b.onclick=()=>goStep(+b.dataset.i));
}
function save(){ if(!ended&&STEPS[s]) RS[s]={st:{...st}}; }
/* a dot / Next brings the step back as the child left it; the strip stays hidden (also on a finished step), and Hint starts from rung 1 again */
function open(){ const e=RS[s]; if(!e) return startStep(); st=e.st; st.hint=0; draw(); setFb(null); }
function goStep(k){
  if(busy){ setTimeout(()=>goStep(k),120); return; }   /* a running animation finishes first (2 s at most), then the dot works */
  if(k===s&&!ended) return;
  save(); s=k; ended=false; open();
}
const nextOpen=()=>{ for(let k=1;k<=STEPS.length;k++){ const j=(s+k)%STEPS.length; if(!(RS[j]&&RS[j].st.solved)) return j; } return -1; };
function restartAll(){ RS=[]; s=0; stars=0; ended=false; if(typeof onRestart==="function") onRestart(); startStep(); }
/* the question: full size when it fits on 2 lines, else a step smaller (never under 14px) */
function fitAsk(){
  const el=$("task"); if(!el||!el.textContent) return;
  el.style.fontSize="";
  const lines=()=>{ const q=document.createRange(); q.selectNodeContents(el); return new window.Set([...q.getClientRects()].filter(b=>b.width>1).map(b=>Math.round(b.top/4))).size; };
  if(lines()<=2) return;
  const base=parseFloat(getComputedStyle(el).fontSize);
  for(const k of [.9,.8,.72]){ el.style.fontSize=Math.max(14,base*k)+"px"; if(lines()<=2) return; }
}
function labels(){
  $("bHint").textContent=t("hint"); $("bClear").textContent=t("clear"); $("tRestart").textContent=t("restart");
  $("bMain").textContent= ended?t("again"): st.solved?t("next"):t("check");
  $("bMain").className="btn"+(ended?" sf":st.solved?" go":"");
  const sn=$("snd"); sn.className="ib snd"+(SND.on?"":" off"); sn.setAttribute("aria-pressed",String(SND.on)); sn.title=t(SND.on?"sndOn":"sndOff"); sn.setAttribute("aria-label",t("snd"));
  $("bHint").style.display=$("bClear").style.display=ended?"none":"";
}
function kpDefault(){ return !st.solved && !!st.active && !st.ok[st.active]; }
function draw(){
  if(ended) return drawEnd();
  const d=STEPS[s]; $("task").textContent=t(d.task);
  stage.style.background=STAGE_BG;
  stage.innerHTML=`<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet">${DEFS}${scene(d)}${starChip()}${keypad((typeof KP==="function"?KP:kpDefault)(),typeof EXTRA_KEYS==="function"?EXTRA_KEYS(d):null)}</svg>`;
  stage.querySelectorAll(".key").forEach(e=>e.onclick=()=>key(e.dataset.k));
  stage.querySelectorAll(".box").forEach(e=>e.onclick=()=>{ if(st.solved||st.ok[e.dataset.id]||busy) return; st.active=e.dataset.id; psfx.tap(); draw(); });
  if(typeof bind==="function") bind(d);
  labels(); dots(); fitAsk();
}
function startStep(){ const d=STEPS[s]; st={vals:{},ok:{},active:null,solved:false,hint:0,mood:"idle",say:"sayHi"}; initStep(d,st); draw(); setFb(null); if(typeof afterStart==="function") afterStart(d); }
function key(k){
  if(st.solved||busy||!st.active||st.ok[st.active]) return; psfx.tap();
  const opBox=st.ops&&st.ops.includes(st.active);
  let v=st.vals[st.active]||"";
  if(opBox){ if(k==="+"||k==="−") v=k; else if(k==="⌫") v=""; else return; }
  else { if(k==="+"||k==="−") return; v= k==="⌫"? v.slice(0,-1) : (v.length<6? v+k : v); v=v.replace(/^0+(?=\d)/,""); }
  st.vals[st.active]=v; st.mood="think"; st.say="sayThink"; draw();
}
$("bMain").onclick=()=>{
  if(busy) return;
  if(ended) return restartAll();
  if(st.solved){ save(); const n=nextOpen(); if(n<0){ ended=true; sfx.win(); return drawEnd(); } s=n; return open(); }
  check(STEPS[s]);
};
$("bClear").onclick=()=>{ if(st.solved||busy||ended) return; if(st.active&&!st.ok[st.active]) st.vals[st.active]=""; if(typeof onClear==="function") onClear(STEPS[s]); st.hint=0; draw(); setFb(null); };
$("bHint").onclick=()=>{ if(st.solved||ended) return; const d=STEPS[s]; st.hint=(st.hint||0)+1; showHint(hintKeys(d),howKey(d)); };
$("restart").onclick=()=>{ if(busy) return; restartAll(); };
$("snd").onclick=()=>{ SND.on=!SND.on; soundOn=SND.on; if(SND.on) sfx.tick(); labels(); };
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{ L=b.dataset.l; document.querySelectorAll(".lang button").forEach(x=>x.classList.toggle("on",x===b)); if(!busy) draw(); if(fbState.k) setFb(fbState.k,fbState.c,fbState.p,fbState.h); labels(); });
document.addEventListener("keydown",e=>{ if(/^[0-9]$/.test(e.key)) key(e.key); else if(e.key==="Backspace") key("⌫"); else if(e.key==="+") key("+"); else if(e.key==="-") key("−"); else if(e.key==="Enter"&&!(e.target.classList&&e.target.classList.contains("dot"))) $("bMain").click(); });
function drawEnd(){
  $("task").textContent=t("endTitle"); dots(); st.mood="happy"; st.say=null;
  stage.style.background=STAGE_BG;
  stage.innerHTML=`<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet">${DEFS}${END_BG()}
   <rect x="150" y="24" width="900" height="512" rx="24" fill="#fffaf0" filter="url(#sh)"/>
   ${TX(600,86,t('endTitle'),{a:'middle',s:46,c:'#1e8e4e'})}
   <path d="M560 102 l6 12 13 2 -9.5 9 2.3 13 -11.8 -6 -11.8 6 2.3 -13 -9.5 -9 13 -2Z" fill="#f2b51c"/>${TX(590,130,`${stars} / ${STEPS.length}`,{s:24})}
   ${TX(600,176,t('endRem'),{a:'middle',f:'Mukta',w:700,s:20,c:'#5e6878'})}
   ${END_ART()}
   ${chr(230,430,.85)}
   <foreignObject x="330" y="330" width="680" height="190"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Mukta,sans-serif;font-size:23px;font-weight:700;color:#17325b;text-align:center;line-height:1.4;background:#eef3fb;border-radius:16px;padding:16px">${t('endQ')}</div></foreignObject>
  </svg>`;
  setFb(typeof END_FB!=="undefined"?END_FB:"talk","info"); labels(); confetti(); fitAsk();
}
__wl("resize",fitAsk);
if(document.fonts&&document.fonts.ready) document.fonts.ready.then(fitAsk);

startStep();

  // ---- end of the page's script ----

  const __api = {
    // press the page's own language pill (data-k="lhi"): each tool's handler also refreshes its message / hint, which S.lang alone would not
    setLang(l: Lang) {
      if (L === l) return;
      const b = __vapp.querySelector('.lang button[data-l="' + l + '"]') as HTMLElement | null;
      if (b) b.click();
      // the page's own pill handler skips draw() while an animation is running (`if(!busy) draw()`): a host that sets the language at mount would leave the stage in the old language
      if (typeof busy !== 'undefined' && busy && typeof draw === 'function') { const iv = setInterval(() => { if (!busy) { window.clearInterval(iv); __iv.delete(iv); draw(); } }, 80); }
    },
    getState() { return { lang: L, finished: __fired }; },
  };
  // host protocol: ready once, `finished` once per run (re-armed when the child starts again), commands from the host
  let __fired = false;
  const __state = () => __post({ type: 'state', state: __api.getState() });
  const __mo = new MutationObserver(() => {
    const end = !!ended;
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
  __post({ type: 'ready', toolId: TOOL_ID, toolKey: 'cut_and_share_v3' });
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
