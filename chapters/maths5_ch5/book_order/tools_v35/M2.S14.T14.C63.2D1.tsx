// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be pulled in; effects use useEffect only (the live CV compiler has no layout-effect hook).
// Port of ops/share/thahimeena_new_tools/ch5/double_number_line_v3.html ("Double Number Line", slot M2.S14.T14.C63.2D1).
// SAME markup, SAME CSS, SAME script: boot() runs the page's engine inside the component's own box. Forced differences, nothing else:
//   - a component has no window of its own: rem / vh / vw / @media are read from the MOUNT BOX (--rem --vh --vw, @container vroot);
//   - the page's document / location / timers are small stand-ins, so two tools never share a DOM and unmounting stops everything;
//   - props.lang presses the page's own EN | hi | gu pill (the page keeps its own switch, exactly as in the page).

const TOOL_ID = 'M2.S14.T14.C63.2D1';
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
  var DEFS_X, END_FB, EXTRA_KEYS, KP, PANEL_BG, afterStart, bind, onClear, onRestart;   // optional page hooks (undefined here, exactly as in the page)

const T={
en:{d1:"Ride the Unit Lift! Write how many smaller units make one bigger unit.",
d2:"Fill in the blanks on the double number line (cm and mm).",d3:"Fill in the blanks on the double number line (m and cm).",d4:"Fill in the blanks on the double number line (km and m).",
d5:"Use the Unit Splitter: split the length into the bigger unit and what is left.",
d6:"Use your understanding to fill in the blank.",
liftNo:"Think of what we found: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1,000 m.",
okLift:"Yes! Going down a floor: km ×1,000 → m ×100 → cm ×10 → mm.",
multNo:"Look at the other line: it jumps the same way. Which number do we multiply by?",
downNo:"Going down from the top line to the bottom line, multiply by the same number every time.",
topNo:"Bottom ÷ the down-multiplier = top. Or think: which top number goes with this bottom number?",
botNo:"Top × the down-multiplier = bottom.",
okLine:"Yes! The whole double number line is filled. Every top number × {m} = the bottom number.",
splitNo:"Take out the biggest part that makes whole bigger units, and keep the rest.",
splitUnitNo:"Now change that part to the bigger unit: divide by {d}.",
okSplit:"Yes! The Unit Splitter cut the length into the bigger unit and the rest.",
quickNo:"Change the bigger unit to the smaller one (multiply), then add what is left.",
okQuick:"Yes! The blank is filled.",
hL:"1 cm = 10 mm, 1 m = 100 cm, 1 km = 1,000 m.",hD:"The top line and the bottom line jump by the same multiplier. Going down, multiply by the unit number.",
hS:"Example: 89 mm = 80 mm + 9 mm = 8 cm 9 mm.",hQ:"6 m 34 cm = 600 cm + 34 cm = 634 cm.",
endRem:"Going down to a smaller unit, multiply. Going up to a bigger unit, divide.",endQ:"Why is the number bigger in mm than in cm for the same length?",
lift:"UNIT LIFT",splitter:"UNIT SPLITTER",example:"Example"},
hi:{d1:"इकाई लिफ़्ट में चलो! लिखो कि एक बड़ी इकाई में कितनी छोटी इकाइयाँ होती हैं।",
d2:"दोहरी संख्या रेखा के खाली स्थान भरो (cm और mm)।",d3:"दोहरी संख्या रेखा के खाली स्थान भरो (m और cm)।",d4:"दोहरी संख्या रेखा के खाली स्थान भरो (km और m)।",
d5:"इकाई कटर इस्तेमाल करो: लंबाई को बड़ी इकाई और बचे हिस्से में बाँटो।",
d6:"अपनी समझ से खाली स्थान भरो।",
liftNo:"याद करो: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1,000 m।",
okLift:"हाँ! एक मंज़िल नीचे: km ×1,000 → m ×100 → cm ×10 → mm।",
multNo:"दूसरी रेखा देखो: वह भी उसी तरह बढ़ती है। किससे गुणा करें?",
downNo:"ऊपर की रेखा से नीचे की रेखा पर, हर बार एक ही संख्या से गुणा करो।",
topNo:"नीचे वाली संख्या ÷ नीचे का गुणक = ऊपर वाली संख्या।",
botNo:"ऊपर वाली संख्या × नीचे का गुणक = नीचे वाली संख्या।",
okLine:"हाँ! पूरी दोहरी संख्या रेखा भर गई। हर ऊपर वाली संख्या × {m} = नीचे वाली संख्या।",
splitNo:"सबसे बड़ा हिस्सा निकालो जो पूरी बड़ी इकाइयाँ बनाए, बाक़ी रख लो।",
splitUnitNo:"अब उस हिस्से को बड़ी इकाई में बदलो: {d} से भाग दो।",
okSplit:"हाँ! इकाई कटर ने लंबाई को बड़ी इकाई और बचे हिस्से में काट दिया।",
quickNo:"बड़ी इकाई को छोटी में बदलो (गुणा करो), फिर बचा हुआ जोड़ो।",
okQuick:"हाँ! खाली स्थान भर गया।",
hL:"1 cm = 10 mm, 1 m = 100 cm, 1 km = 1,000 m।",hD:"ऊपर और नीचे की रेखाएँ एक ही गुणक से बढ़ती हैं। नीचे जाते समय इकाई की संख्या से गुणा करो।",
hS:"उदाहरण: 89 mm = 80 mm + 9 mm = 8 cm 9 mm।",hQ:"6 m 34 cm = 600 cm + 34 cm = 634 cm।",
endRem:"छोटी इकाई में जाते समय गुणा करो। बड़ी इकाई में जाते समय भाग दो।",endQ:"एक ही लंबाई के लिए mm वाली संख्या cm वाली संख्या से बड़ी क्यों होती है?",
lift:"इकाई लिफ़्ट",splitter:"इकाई कटर",example:"उदाहरण"},
gu:{d1:"એકમ લિફ્ટમાં ચાલો! લખો કે એક મોટા એકમમાં કેટલા નાના એકમ હોય.",
d2:"બેવડી સંખ્યા રેખાની ખાલી જગ્યા ભરો (cm અને mm).",d3:"બેવડી સંખ્યા રેખાની ખાલી જગ્યા ભરો (m અને cm).",d4:"બેવડી સંખ્યા રેખાની ખાલી જગ્યા ભરો (km અને m).",
d5:"એકમ કટર વાપરો: લંબાઈને મોટા એકમ અને બાકીના ભાગમાં વહેંચો.",
d6:"તમારી સમજથી ખાલી જગ્યા ભરો.",
liftNo:"યાદ કરો: 1 cm = 10 mm, 1 m = 100 cm, 1 km = 1,000 m.",
okLift:"હા! એક માળ નીચે: km ×1,000 → m ×100 → cm ×10 → mm.",
multNo:"બીજી રેખા જુઓ: તે પણ એ જ રીતે વધે છે. શેનાથી ગુણીએ?",
downNo:"ઉપરની રેખાથી નીચેની રેખા પર, દર વખતે એ જ સંખ્યાથી ગુણો.",
topNo:"નીચેની સંખ્યા ÷ નીચેનો ગુણક = ઉપરની સંખ્યા.",
botNo:"ઉપરની સંખ્યા × નીચેનો ગુણક = નીચેની સંખ્યા.",
okLine:"હા! આખી બેવડી સંખ્યા રેખા ભરાઈ ગઈ. દરેક ઉપરની સંખ્યા × {m} = નીચેની સંખ્યા.",
splitNo:"સૌથી મોટો ભાગ કાઢો જે આખા મોટા એકમ બનાવે, બાકી રાખો.",
splitUnitNo:"હવે તે ભાગને મોટા એકમમાં ફેરવો: {d} વડે ભાગો.",
okSplit:"હા! એકમ કટરે લંબાઈને મોટા એકમ અને બાકીના ભાગમાં કાપી.",
quickNo:"મોટા એકમને નાનામાં ફેરવો (ગુણો), પછી બાકીનું ઉમેરો.",
okQuick:"હા! ખાલી જગ્યા ભરાઈ ગઈ.",
hL:"1 cm = 10 mm, 1 m = 100 cm, 1 km = 1,000 m.",hD:"ઉપર અને નીચેની રેખા એ જ ગુણકથી વધે છે. નીચે જતાં એકમની સંખ્યાથી ગુણો.",
hS:"ઉદાહરણ: 89 mm = 80 mm + 9 mm = 8 cm 9 mm.",hQ:"6 m 34 cm = 600 cm + 34 cm = 634 cm.",
endRem:"નાના એકમમાં જતાં ગુણો. મોટા એકમમાં જતાં ભાગો.",endQ:"એક જ લંબાઈ માટે mm ની સંખ્યા cm ની સંખ્યા કરતાં મોટી કેમ હોય છે?",
lift:"એકમ લિફ્ટ",splitter:"એકમ કટર",example:"ઉદાહરણ"}};
const CHAR={kurta:"#f08c2e",hair:"plaits"};
const STAGE_BG="#d9c49c";
const LINES={
 a:{tu:"cm",bu:"mm",top:[1,7,15,25,32,45,50],bot:[10,70,150,250,320,450,500],tb:[3,4,5],bb:[1,2,6],j:7,m:10},
 b:{tu:"m",bu:"cm",top:[1,4,10,12,14,17,21],bot:[100,400,1000,1200,1400,1700,2100],tb:[3,4,5],bb:[0,1,2,6],j:4,m:100},
 c:{tu:"km",bu:"m",top:[1,9,25,41,55,67,82],bot:[1000,9000,25000,41000,55000,67000,82000],tb:[3,4,5],bb:[1,2,6],j:9,m:1000}};
const SPLIT=[
 {l:"(d)",n:514,u:"mm",bu:"cm",d:10,big:510,rest:4}];
const QUICK=[{l:"(a)",q:"4 cm 5 mm",u:"mm",a:45}];
const STEPS=[{k:"lift",task:"d1"},{k:"line",L:"a",task:"d2"},{k:"line",L:"b",task:"d3"},{k:"line",L:"c",task:"d4"},{k:"split",task:"d5"},{k:"quick",task:"d6"}];
function lineIds(L){ const D=LINES[L]; return ["mb","md",...D.tb.map(i=>"t"+i),...D.bb.map(i=>"b"+i)]; }
function initStep(d,st){ st.si=0;
  if(d.k==="lift") st.active="l1"; if(d.k==="line") st.active="mb"; if(d.k==="split") st.active="s0a"; if(d.k==="quick") st.active="q0"; }
function wall(){ return `<rect width="940" height="560" fill="url(#peg)"/>`; }
function scene(d){
  if(d.k==="lift"){
    const fl=["km","m","cm","mm"], col=["#2f7de1","#1e8e4e","#c4600d","#8a4fd0"]; let b=`<g filter="url(#sh)"><rect x="70" y="40" width="270" height="490" rx="10" fill="#efe6d2" stroke="#8a7a5a" stroke-width="4"/></g>${TX(205,30,t('lift'),{a:'middle',f:'Mukta',s:14,c:'#6b5636',x:'letter-spacing="2"'})}`;
    const doneN=["l1","l2","l3"].filter(i=>st.ok[i]).length;
    fl.forEach((f,i)=>{ const y=50+i*120; b+=`<rect x="90" y="${y}" width="150" height="100" rx="6" fill="#d9e6f2" stroke="#8a7a5a" stroke-width="2"/><rect x="250" y="${y+20}" width="74" height="60" rx="30" fill="${col[i]}"/>${TX(287,y+60,f,{a:'middle',s:26,c:'#fff'})}`;
      if(i<3){ const ok=st.ok["l"+(i+1)]; b+=`<rect x="255" y="${y+92}" width="64" height="30" rx="8" fill="${ok?'#ffd36b':'#fff'}" stroke="#8a7a5a"/>${TX(287,y+114,ok?["×1,000","×100","×10"][i]:"× ?",{a:'middle',s:16})}`; } });
    const cy=50+doneN*120; b+=`<g id="car" filter="url(#shs)"><rect x="100" y="${cy+10}" width="130" height="82" rx="6" fill="#b9c3cf" stroke="#5e6878" stroke-width="3"/><line x1="165" y1="${cy+10}" x2="165" y2="${cy+92}" stroke="#5e6878" stroke-width="2"/>${chr(165,cy+44,.42)}</g>`;
    const rows=[["1 km =","l1","m"],["1 m =","l2","cm"],["1 cm =","l3","mm"]];
    let c=`<g filter="url(#sh)"><rect x="380" y="120" width="520" height="310" rx="18" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>`;
    rows.forEach((r,i)=>{ const y=170+i*90; c+=TX(560,y+34,r[0],{a:'end',s:34})+box(r[1],574,y,160,52,30)+TX(746,y+36,r[2],{s:28,c:'#5e6878'}); });
    return wall()+b+c;
  }
  if(d.k==="line"){
    // ticks placed in proportion to their values (0 at the left), so equal lengths get equal spaces
    const D=LINES[d.L], MAX=D.top[D.top.length-1], X0=150, W=700, X=i=>X0+D.top[i]/MAX*W, TY=200, BY=340;
    const CT="#cfe8ff", CB="#ffe08a";
    let g=`<g filter="url(#sh)"><rect x="40" y="24" width="880" height="500" rx="16" fill="url(#board)" stroke="#8a5a2e" stroke-width="10"/></g>`;
    g+=`<line x1="${X0}" y1="${TY}" x2="${X0+W+20}" y2="${TY}" stroke="${CT}" stroke-width="4"/><path d="M${X0+W+20} ${TY-7} L${X0+W+34} ${TY} L${X0+W+20} ${TY+7}Z" fill="${CT}"/>
        <line x1="${X0}" y1="${BY}" x2="${X0+W+20}" y2="${BY}" stroke="${CB}" stroke-width="4"/><path d="M${X0+W+20} ${BY-7} L${X0+W+34} ${BY} L${X0+W+20} ${BY+7}Z" fill="${CB}"/>
        <rect x="56" y="${TY-20}" width="64" height="40" rx="12" fill="${CT}"/>${TX(88,TY+10,D.tu,{a:'middle',s:26})}
        <rect x="56" y="${BY-20}" width="64" height="40" rx="12" fill="${CB}"/>${TX(88,BY+10,D.bu,{a:'middle',s:26})}
        <line x1="${X0}" y1="${TY-10}" x2="${X0}" y2="${TY+10}" stroke="${CT}" stroke-width="3"/>${TX(X0-8,TY+7,"0",{a:'end',s:20,c:CT})}
        <line x1="${X0}" y1="${BY-10}" x2="${X0}" y2="${BY+10}" stroke="${CB}" stroke-width="3"/>${TX(X0-8,BY+7,"0",{a:'end',s:20,c:CB})}`;
    D.top.forEach((v,i)=>{ const x=X(i), far=i%2===1;
      g+=`<line x1="${x}" y1="${TY+12}" x2="${x}" y2="${BY-12}" stroke="#fff" stroke-opacity=".22" stroke-width="2" stroke-dasharray="4 5"/>`;
      g+=`<line x1="${x}" y1="${TY-10}" x2="${x}" y2="${TY+10}" stroke="${CT}" stroke-width="3"/><line x1="${x}" y1="${BY-10}" x2="${x}" y2="${BY+10}" stroke="${CB}" stroke-width="3"/>`;
      const ty= far?104:150, by= far?398:352;
      if(far){ g+=`<line x1="${x}" y1="${ty+40}" x2="${x}" y2="${TY-10}" stroke="${CT}" stroke-opacity=".5" stroke-width="1.5"/><line x1="${x}" y1="${BY+10}" x2="${x}" y2="${by}" stroke="${CB}" stroke-opacity=".5" stroke-width="1.5"/>`; }
      g+= D.tb.includes(i)? box("t"+i,x-46,ty,92,38,20)+TX(x+50,ty+27,D.tu,{s:16,c:CT}) : TX(x,ty+27,fmt(v)+" "+D.tu,{a:'middle',s:20,c:CT});
      const bw=D.bot[D.bot.length-1]>=10000?118:96;
      g+= D.bb.includes(i)? box("b"+i,x-bw/2,by,bw,38,20)+TX(x+bw/2+4,by+27,D.bu,{s:16,c:CB}) : TX(x,by+27,fmt(D.bot[i])+" "+D.bu,{a:'middle',s:19,c:CB}); });
    const x0=X(0), x1=X(1), xm=(x0+x1)/2;
    // given in the book: top jump ×j and the first down arrow ×m
    g+=`<path d="M${x0} 96 Q${xm} 60 ${x1} 96" stroke="${CT}" stroke-width="3" fill="none"/><rect x="${xm-30}" y="40" width="60" height="26" rx="8" fill="${CT}"/>`+TX(xm,59,"×"+D.j,{a:'middle',s:17});
    g+=`<path d="M${x0-16} ${TY+16} L${x0-16} ${BY-16}" stroke="#fff" stroke-width="3"/><path d="M${x0-23} ${BY-24} L${x0-16} ${BY-12} L${x0-9} ${BY-24}" stroke="#fff" stroke-width="3" fill="none"/><rect x="${x0-86}" y="${(TY+BY)/2-14}" width="64" height="28" rx="8" fill="#fff"/>`+TX(x0-54,(TY+BY)/2+6,"×"+fmt(D.m),{a:'middle',s:15});
    // blanks: bottom jump and the second down arrow
    g+=`<path d="M${x0} 446 Q${xm} 470 ${x1} 446" stroke="#9fe0c4" stroke-width="3" fill="none"/>`+TX(xm-44,500,"×",{a:'end',s:22,c:'#9fe0c4'})+box("mb",xm-40,474,84,36,20);
    g+=`<path d="M${x1+16} ${TY+16} L${x1+16} ${BY-16}" stroke="#9fe0c4" stroke-width="3"/><path d="M${x1+9} ${BY-24} L${x1+16} ${BY-12} L${x1+23} ${BY-24}" stroke="#9fe0c4" stroke-width="3" fill="none"/>`+TX(x1+28,(TY+BY)/2+8,"×",{s:22,c:'#9fe0c4'})+box("md",x1+46,(TY+BY)/2-18,92,36,20);
    return wall()+g;
  }
  if(d.k==="split"){
    const it=SPLIT[Math.min(st.si,SPLIT.length-1)], p="s"+st.si;
    const doneNow=st.ok[p+"d"];
    let g=`<g filter="url(#sh)"><rect x="60" y="40" width="840" height="110" rx="16" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>
     ${TX(80,72,t('example'),{f:'Mukta',w:700,s:16,c:'#c4600d'})}${TX(480,124,"89 mm = 80 mm + 9 mm = 8 cm 9 mm",{a:'middle',s:32})}`;
    g+=`<g filter="url(#sh)"><rect x="60" y="176" width="840" height="150" rx="18" fill="url(#metal)"/></g>${TX(80,204,t('splitter'),{f:'Mukta',s:13,c:'#9aa6b8',x:'letter-spacing="2"'})}`;
    if(!doneNow) g+=`<rect x="330" y="216" width="300" height="80" rx="12" fill="#ffd36b" stroke="#a88a1a" stroke-width="3"/>${TX(480,270,fmt(it.n)+" "+it.u,{a:'middle',s:40})}`;
    else g+=`<g class="pop"><rect x="200" y="216" width="300" height="80" rx="12" fill="#9fe0c4" stroke="#1e8e4e" stroke-width="3"/>${TX(350,270,(it.big/it.d)+" "+it.bu,{a:'middle',s:40})}<rect x="540" y="216" width="220" height="80" rx="12" fill="#ffd36b" stroke="#a88a1a" stroke-width="3"/>${TX(650,270,it.rest+" "+it.u,{a:'middle',s:40})}</g>`;
    g+=`<g filter="url(#sh)"><rect x="60" y="350" width="840" height="170" rx="18" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>
     ${TX(90,400,it.l,{f:'Mukta',w:700,s:22,c:'#c4600d'})}${TX(290,402,fmt(it.n)+" "+it.u+" =",{a:'end',s:28})}${box(p+"a",300,370,140)}${TX(448,402,it.u+" +",{s:24,c:'#5e6878'})}${box(p+"b",520,370,110)}${TX(638,402,it.u,{s:24,c:'#5e6878'})}
     ${TX(290,482,"=",{a:'end',s:30})}${box(p+"c",300,450,110)}${TX(418,482,it.bu,{s:24,c:'#5e6878'})}${box(p+"d",490,450,110)}${TX(608,482,it.u,{s:24,c:'#5e6878'})}`;
    return wall()+g;
  }
  if(d.k==="quick"){
    let g=""; QUICK.forEach((q,i)=>{ const x=260, y=228;   // one card, centred in the 940x560 scene
      g+=`<g filter="url(#sh)"><rect x="${x}" y="${y}" width="420" height="104" rx="16" fill="#fffaf0" stroke="${st.ok['q'+i]?'#1e8e4e':'#e7d9bd'}" stroke-width="3"/></g>
       ${TX(x+16,y+30,q.l,{f:'Mukta',w:700,s:18,c:'#c4600d'})}${TX(x+210,y+40,q.q+" =",{a:'middle',s:28})}${box("q"+i,x+110,y+52,150,44,24)}${TX(x+270,y+84,q.u,{s:24,c:'#5e6878'})}`; });
    return wall()+g;
  }
}
function check(d){
  if(d.k==="lift"){ if(seq([{id:"l1",ans:1000,no:"liftNo"},{id:"l2",ans:100,no:"liftNo"},{id:"l3",ans:10,no:"liftNo"}])) win("okLift"); return; }
  if(d.k==="line"){ const D=LINES[d.L];
    const list=[{id:"mb",ans:D.j,no:"multNo"},{id:"md",ans:D.m,no:"downNo"},...D.tb.map(i=>({id:"t"+i,ans:D.top[i],no:"topNo"})),...D.bb.map(i=>({id:"b"+i,ans:D.bot[i],no:"botNo"}))];
    if(seq(list)) win("okLine",{m:fmt(D.m)}); return; }
  if(d.k==="split"){ const it=SPLIT[st.si], p="s"+st.si;
    if(seq([{id:p+"a",ans:it.big,no:"splitNo"},{id:p+"b",ans:it.rest,no:"splitNo"},{id:p+"c",ans:it.big/it.d,no:"splitUnitNo",p:{d:it.d}},{id:p+"d",ans:it.rest,no:"splitNo"}])){
      if(st.si>=SPLIT.length-1) return win("okSplit");
      draw(); psfx.ding(); anim(900,()=>{},()=>{ st.si++; st.active="s"+st.si+"a"; cheer("nextBox"); }); }
    return; }
  if(d.k==="quick"){ if(seq(QUICK.map((q,i)=>({id:"q"+i,ans:q.a,no:"quickNo"})))) win("okQuick"); return; }
}
function hintKeys(d){ return [d.k==="lift"?"hL": d.k==="line"?"hD": d.k==="split"?"hS":"hQ"]; }
function howKey(d){ return d.start||"typeHere"; }   /* the how-to line that used to open every step: now rung 1 of Hint */
function END_BG(){ return `<rect width="1200" height="560" fill="url(#peg)"/>`; }
function END_ART(){ return `<line x1="320" y1="230" x2="880" y2="230" stroke="#17325b" stroke-width="3"/><line x1="320" y1="290" x2="880" y2="290" stroke="#17325b" stroke-width="3"/>
  ${[1,2,3,4,5].map((v,i)=>`<line x1="${340+i*130}" y1="222" x2="${340+i*130}" y2="238" stroke="#17325b" stroke-width="3"/>${TX(340+i*130,214,v+" cm",{a:'middle',s:20})}<line x1="${340+i*130}" y1="282" x2="${340+i*130}" y2="298" stroke="#17325b" stroke-width="3"/>${TX(340+i*130,320,(v*10)+" mm",{a:'middle',s:20,c:'#c4600d'})}`).join("")}`; }

/* ================= COMMON ENGINE (Chapter 1 V2 frame) ================= */
const COMMON={
en:{hint:"Hint",hn:"Hint {i} of {n}: ",clear:"Reset",check:"Check",next:"Next",again:"Start again",restart:"Restart",keys:"NUMBER KEYS",snd:"Sound",sndOn:"Sound on",sndOff:"Sound off",
typeHere:"Tap an orange box and type with the number keys. Then press Check.",fill:"Fill the orange box first.",nextBox:"Right! Now fill the next box.",
sayHi:"Let's find out!",sayYay:"Yay! Well done!",sayHmm:"Hmm… look again!",sayThink:"You can do it!",endTitle:"Well done!",talk:"Talk about it with your friend.",sample:"sample"},
hi:{hint:"संकेत",hn:"संकेत {i}/{n}: ",clear:"दोबारा",check:"जाँचो",next:"आगे",again:"फिर से शुरू",restart:"फिर से",keys:"अंक बटन",snd:"आवाज़",sndOn:"आवाज़ चालू",sndOff:"आवाज़ बंद",
typeHere:"नारंगी डिब्बे पर टैप करो और अंक बटन से लिखो। फिर 'जाँचो' दबाओ।",fill:"पहले नारंगी डिब्बा भरो।",nextBox:"सही! अब अगला डिब्बा भरो।",
sayHi:"चलो पता लगाएँ!",sayYay:"वाह! बहुत अच्छे!",sayHmm:"हम्म… फिर से देखो!",sayThink:"तुम कर सकते हो!",endTitle:"शाबाश!",talk:"अपने दोस्त से इस पर बात करो।",sample:"नमूना"},
gu:{hint:"સંકેત",hn:"સંકેત {i}/{n}: ",clear:"ફરી",check:"તપાસો",next:"આગળ",again:"ફરી શરૂ કરો",restart:"ફરી",keys:"અંક બટન",snd:"અવાજ",sndOn:"અવાજ ચાલુ",sndOff:"અવાજ બંધ",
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
  __post({ type: 'ready', toolId: TOOL_ID, toolKey: 'double_number_line_v3' });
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
