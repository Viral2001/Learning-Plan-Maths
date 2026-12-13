// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be pulled in; effects use useEffect only (the live CV compiler has no layout-effect hook).
// Port of ops/share/thahimeena_new_tools/ch5/length_bars_v3.html ("Length Bars", slot M1.S5.T5.C14.2D1).
// SAME markup, SAME CSS, SAME script: boot() runs the page's engine inside the component's own box. Forced differences, nothing else:
//   - a component has no window of its own: rem / vh / vw / @media are read from the MOUNT BOX (--rem --vh --vw, @container vroot);
//   - the page's document / location / timers are small stand-ins, so two tools never share a DOM and unmounting stops everything;
//   - props.lang presses the page's own EN | hi | gu pill (the page keeps its own switch, exactly as in the page).

const TOOL_ID = 'M1.S5.T5.C14.2D1';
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
.task{flex:1;text-align:center;font-weight:700;font-size:clamp(15px,1.7vw,20px);line-height:1.25}
.lang{display:flex;border:2px solid var(--line);border-radius:999px;overflow:hidden;flex:none}
.lang button{border:0;background:#fff;min-width:44px;height:44px;font-weight:700;font-size:max(12px,calc(var(--fs)*.65));color:var(--ink)}
.lang button.on{background:var(--ink);color:#fff}
.ib{height:44px;min-width:44px;padding:0 12px;border-radius:999px;border:2px solid var(--line);background:#fff;font-weight:700;font-size:max(12px,calc(var(--fs)*.65));color:var(--ink);display:flex;align-items:center;justify-content:center;gap:6px;flex:none}
.ib svg{width:18px;height:18px}
.ib .ic{font-size:max(14px,calc(var(--fs)*.9));line-height:1}
.snd{position:relative;width:44px;padding:0}
.snd[aria-pressed=true]{background:var(--ink);border-color:var(--ink);color:#fff}
.snd.off::after{content:'';position:absolute;left:24%;right:24%;top:50%;height:3px;margin-top:-1.5px;border-radius:2px;background:currentColor;transform:rotate(45deg)}
.stage{flex:1;min-height:0;position:relative;border-radius:18px;overflow:hidden;box-shadow:0 8px 22px rgba(0,0,0,.22);background:#d9c49c}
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
@keyframes pop{0%{transform:scale(.6);opacity:0}70%{transform:scale(1.08)}100%{transform:scale(1);opacity:1}}
.pop{animation:pop .35s ease-out;transform-box:fill-box;transform-origin:center}
@keyframes shake{25%{transform:translateX(-6px)}75%{transform:translateX(6px)}} .shake{animation:shake .3s 2}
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

/* ================= LANGUAGE ================= */
const T={
en:{
s1:"Sonu's stick is exactly 1 m long. Shikha's tape is in cm. How many cm is 1 m?",
s2:"Fill the blanks on the double number line, one by one. Then find the rule.",
rT:"Ritika has two rods. Write both lengths in cm. Then put a sign: <, = or >.",
rS:"Each rod has two pieces. Add the pieces in cm. Then put a sign: <, = or >.",
sa:"Tap the tallest statue and the Statue of Liberty. Find the difference in their heights.",
sb:"Which two statues have the least difference in height? Tap two and find their difference.",
sc:"Which two statues have the largest difference in height? Tap two and find their difference.",
sd:"Which statue, if doubled, is as tall as the Statue of Unity? Tap one and find its double.",
typeHere:"Tap the orange box and type with the number keys. Then press Check.",
s1ok:"Yes! Sonu's 1 m stick ends at 100 on Shikha's tape. 1 m = 100 cm.",
s1no:"Look at the end of the stick. Which number on the tape is just under it?",
dnlOk:"Right! Look at the sticks: each 1 m stick is 100 cm.",
dnlNo:"Not yet. 1 m is 100 cm. How many 100s make this?",
ruleQ:"Now the rule: m × ___ = cm. Fill the last box.",
ruleOk:"Yes! m × 100 = cm, and cm ÷ 100 = m. Now let's help Ritika!",
ruleNo:"1 m → 100 cm, 2 m → 200 cm. What do we multiply by each time?",
fill:"Fill the orange box first.",
convNo:"Not yet. Change the m to cm first (m × 100), then add the cm.",
sumNo:"Not yet. Add the two pieces: cm + cm.",
signQ:"Both are in cm now. Put a sign between the cards: <, = or >.",
signNo:"Look where each rod stops! Compare the two cm numbers again and change the sign.",
ok1:"Yes! 456 cm < 500 cm. 5 m is longer, even though 456 looks bigger.",
ok2:"Yes! 255 cm > 254 cm. Only 1 cm longer — look in the circle!",
ok3:"Yes! 605 cm < 650 cm. 5 cm and 50 cm are very different.",
ok4:"Yes! 350 cm = 350 cm. 2 m 150 cm and 3 m 50 cm are the same length!",
ok5:"Yes! 238 cm = 238 cm. 138 cm + 1 m is the same as 238 cm.",
pickTwo:"Tap two statues.",pickOne:"Tap one statue.",
typeDiff:"Now type the difference in m and press Check.",typeDouble:"Now type the double in m and press Check.",
noSaPair:"Tap the tallest statue and the Statue of Liberty.",
numNo:"Check again: bigger height − smaller height.",
dblNo:"Check again: double means the height + the same height.",
okSa:"Yes! 182 m − 93 m = 89 m. The Statue of Unity is 89 m taller.",
noSb:"Right, they differ by {d} m. Is there a pair that is even closer?",
okSb:"Yes! 93 m − 91 m = 2 m. That is the least difference.",
noSc:"Right, they differ by {d} m. Can you find a pair even further apart?",
okSc:"Yes! 182 m − 38 m = 144 m. The tallest and the shortest have the largest difference.",
noSd:"Right, 2 × {h} m = {d} m. Is that 182 m? Try another statue.",
okSd:"Yes! 2 × 91 m = 182 m. The Motherland Calls doubled is as tall as the Statue of Unity.",
h1:"Are both lengths in the same unit? Write both in cm first.",h2:"1 m = 100 cm. So 5 m = 5 × 100 cm. For 6 m 5 cm: 6 × 100, then add 5.",
hs1:"Read the height tags on the statues.",hs2:"Difference = bigger height − smaller height. Heights that are close have a small difference.",
hd:"Double means 2 times. Which height + the same height makes 182?",
s1h:"Find the end of the blue stick. Read the number on the tape just below it.",
s2h:"Each 1 m stick is 100 cm. 2 sticks = 100 + 100. For 400 cm: how many 100s?",
sayHi:"Let's find out!",sayGo:"3… 2… 1… Go!",sayYay:"Yay! You got it!",sayHmm:"Hmm… look again!",sayThink:"You can do it!",
endTitle:"Well done!",endRem:"1 m = 100 cm. To compare lengths, write both in the same unit.",
endQ:"When can a length with a smaller number be the longer one?",talk:"Talk about it with your friend.",
stars:"Stars",hint:"Hint",hn:"Hint {i} of {n}: ",clear:"Reset",check:"Check",next:"Next",again:"Start again",restart:"Restart",
keys:"NUMBER KEYS",signs:"SIGNS",launcher:"LAUNCHER",stick:"1 m stick",tape:"Shikha's cm tape",dnl:"Double number line",
snd:"Sound",sndOn:"Sound on",sndOff:"Sound off"},
hi:{
s1:"सोनू की छड़ी ठीक 1 m लंबी है। शिखा का टेप cm में है। 1 m में कितने cm होते हैं?",
s2:"दोहरी संख्या रेखा के खाली डिब्बे एक-एक करके भरो। फिर नियम ढूँढो।",
rT:"रितिका के पास दो छड़ें हैं। दोनों लंबाइयाँ cm में लिखो। फिर चिह्न लगाओ: <, = या >।",
rS:"हर छड़ के दो टुकड़े हैं। टुकड़ों को cm में जोड़ो। फिर चिह्न लगाओ: <, = या >।",
sa:"सबसे ऊँची मूर्ति और स्टैच्यू ऑफ़ लिबर्टी पर टैप करो। उनकी ऊँचाइयों का अंतर निकालो।",
sb:"किन दो मूर्तियों की ऊँचाई में सबसे कम अंतर है? दो पर टैप करो और अंतर निकालो।",
sc:"किन दो मूर्तियों की ऊँचाई में सबसे ज़्यादा अंतर है? दो पर टैप करो और अंतर निकालो।",
sd:"कौन-सी मूर्ति दोगुनी करने पर स्टैच्यू ऑफ़ यूनिटी जितनी ऊँची होगी? एक पर टैप करो और दोगुना निकालो।",
typeHere:"नारंगी डिब्बे पर टैप करो और अंक बटन से लिखो। फिर 'जाँचो' दबाओ।",
s1ok:"हाँ! सोनू की 1 m छड़ी शिखा के टेप पर 100 पर खत्म होती है। 1 m = 100 cm।",
s1no:"छड़ी का आख़िरी सिरा देखो। उसके ठीक नीचे टेप पर कौन-सी संख्या है?",
dnlOk:"सही! छड़ें देखो: हर 1 m छड़ी 100 cm है।",
dnlNo:"अभी नहीं। 1 m = 100 cm। इसमें कितने 100 हैं?",
ruleQ:"अब नियम: m × ___ = cm। आख़िरी डिब्बा भरो।",
ruleOk:"हाँ! m × 100 = cm, और cm ÷ 100 = m। चलो अब रितिका की मदद करें!",
ruleNo:"1 m → 100 cm, 2 m → 200 cm। हर बार किससे गुणा करते हैं?",
fill:"पहले नारंगी डिब्बा भरो।",
convNo:"अभी नहीं। पहले m को cm में बदलो (m × 100), फिर cm जोड़ो।",
sumNo:"अभी नहीं। दोनों टुकड़े जोड़ो: cm + cm।",
signQ:"अब दोनों cm में हैं। कार्डों के बीच चिह्न लगाओ: <, = या >।",
signNo:"देखो हर छड़ कहाँ रुकी! दोनों cm संख्याएँ फिर से मिलाओ और चिह्न बदलो।",
ok1:"हाँ! 456 cm < 500 cm। 5 m लंबा है, भले ही 456 बड़ा दिखता है।",
ok2:"हाँ! 255 cm > 254 cm। बस 1 cm लंबा — गोले में देखो!",
ok3:"हाँ! 605 cm < 650 cm। 5 cm और 50 cm में बहुत अंतर है।",
ok4:"हाँ! 350 cm = 350 cm। 2 m 150 cm और 3 m 50 cm बराबर लंबे हैं!",
ok5:"हाँ! 238 cm = 238 cm। 138 cm + 1 m, 238 cm के बराबर है।",
pickTwo:"दो मूर्तियों पर टैप करो।",pickOne:"एक मूर्ति पर टैप करो।",
typeDiff:"अब अंतर m में लिखो और 'जाँचो' दबाओ।",typeDouble:"अब दोगुना m में लिखो और 'जाँचो' दबाओ।",
noSaPair:"सबसे ऊँची मूर्ति और स्टैच्यू ऑफ़ लिबर्टी पर टैप करो।",
numNo:"फिर से जाँचो: बड़ी ऊँचाई − छोटी ऊँचाई।",
dblNo:"फिर से जाँचो: दोगुना यानी ऊँचाई + वही ऊँचाई।",
okSa:"हाँ! 182 m − 93 m = 89 m। स्टैच्यू ऑफ़ यूनिटी 89 m ऊँची है।",
noSb:"सही, इनमें {d} m का अंतर है। क्या इससे भी पास की कोई जोड़ी है?",
okSb:"हाँ! 93 m − 91 m = 2 m। यही सबसे कम अंतर है।",
noSc:"सही, इनमें {d} m का अंतर है। क्या इससे भी दूर की कोई जोड़ी है?",
okSc:"हाँ! 182 m − 38 m = 144 m। सबसे ऊँची और सबसे छोटी में सबसे ज़्यादा अंतर है।",
noSd:"सही, 2 × {h} m = {d} m। क्या यह 182 m है? दूसरी मूर्ति आज़माओ।",
okSd:"हाँ! 2 × 91 m = 182 m। द मदरलैंड कॉल्स दोगुनी होकर स्टैच्यू ऑफ़ यूनिटी जितनी ऊँची है।",
h1:"क्या दोनों लंबाइयाँ एक ही इकाई में हैं? पहले दोनों को cm में लिखो।",h2:"1 m = 100 cm। तो 5 m = 5 × 100 cm। 6 m 5 cm के लिए: 6 × 100, फिर 5 जोड़ो।",
hs1:"मूर्तियों पर लगी ऊँचाई की पर्चियाँ पढ़ो।",hs2:"अंतर = बड़ी ऊँचाई − छोटी ऊँचाई। पास-पास की ऊँचाइयों में अंतर कम होता है।",
hd:"दोगुना यानी 2 बार। कौन-सी ऊँचाई + वही ऊँचाई = 182?",
s1h:"नीली छड़ी का आख़िरी सिरा ढूँढो। उसके नीचे टेप पर संख्या पढ़ो।",
s2h:"हर 1 m छड़ी 100 cm है। 2 छड़ें = 100 + 100। 400 cm में कितने 100 हैं?",
sayHi:"चलो पता लगाएँ!",sayGo:"3… 2… 1… चलो!",sayYay:"वाह! सही!",sayHmm:"हम्म… फिर से देखो!",sayThink:"तुम कर सकते हो!",
endTitle:"शाबाश!",endRem:"1 m = 100 cm। लंबाइयाँ मिलाने के लिए दोनों को एक ही इकाई में लिखो।",
endQ:"छोटी संख्या वाली लंबाई कब ज़्यादा लंबी हो सकती है?",talk:"अपने दोस्त से इस पर बात करो।",
stars:"तारे",hint:"संकेत",hn:"संकेत {i}/{n}: ",clear:"दोबारा",check:"जाँचो",next:"आगे",again:"फिर से शुरू",restart:"फिर से",
keys:"अंक बटन",signs:"चिह्न",launcher:"लॉन्चर",stick:"1 m छड़ी",tape:"शिखा का cm टेप",dnl:"दोहरी संख्या रेखा",
snd:"आवाज़",sndOn:"आवाज़ चालू",sndOff:"आवाज़ बंद"},
gu:{
s1:"સોનુની લાકડી બરાબર 1 m લાંબી છે. શિખાની ટેપ cm માં છે. 1 m માં કેટલા cm હોય?",
s2:"બેવડી સંખ્યા રેખાનાં ખાલી ખાનાં એક પછી એક ભરો. પછી નિયમ શોધો.",
rT:"રિતિકા પાસે બે સળિયા છે. બંને લંબાઈ cm માં લખો. પછી ચિહ્ન મૂકો: <, = કે >.",
rS:"દરેક સળિયાના બે ટુકડા છે. ટુકડા cm માં ઉમેરો. પછી ચિહ્ન મૂકો: <, = કે >.",
sa:"સૌથી ઊંચી પ્રતિમા અને સ્ટેચ્યૂ ઑફ લિબર્ટી પર ટૅપ કરો. તેમની ઊંચાઈનો તફાવત શોધો.",
sb:"કઈ બે પ્રતિમાની ઊંચાઈમાં સૌથી ઓછો તફાવત છે? બે પર ટૅપ કરો અને તફાવત શોધો.",
sc:"કઈ બે પ્રતિમાની ઊંચાઈમાં સૌથી વધુ તફાવત છે? બે પર ટૅપ કરો અને તફાવત શોધો.",
sd:"કઈ પ્રતિમા બમણી કરવાથી સ્ટેચ્યૂ ઑફ યુનિટી જેટલી ઊંચી થાય? એક પર ટૅપ કરો અને બમણું શોધો.",
typeHere:"નારંગી ખાના પર ટૅપ કરો અને અંક બટનથી લખો. પછી 'તપાસો' દબાવો.",
s1ok:"હા! સોનુની 1 m લાકડી શિખાની ટેપ પર 100 પર પૂરી થાય છે. 1 m = 100 cm.",
s1no:"લાકડીનો છેડો જુઓ. તેની બરાબર નીચે ટેપ પર કઈ સંખ્યા છે?",
dnlOk:"સાચું! લાકડીઓ જુઓ: દરેક 1 m લાકડી 100 cm છે.",
dnlNo:"હજી નહીં. 1 m = 100 cm. આમાં કેટલા 100 છે?",
ruleQ:"હવે નિયમ: m × ___ = cm. છેલ્લું ખાનું ભરો.",
ruleOk:"હા! m × 100 = cm, અને cm ÷ 100 = m. ચાલો હવે રિતિકાની મદદ કરીએ!",
ruleNo:"1 m → 100 cm, 2 m → 200 cm. દર વખતે શેનાથી ગુણીએ છીએ?",
fill:"પહેલાં નારંગી ખાનું ભરો.",
convNo:"હજી નહીં. પહેલાં m ને cm માં ફેરવો (m × 100), પછી cm ઉમેરો.",
sumNo:"હજી નહીં. બંને ટુકડા ઉમેરો: cm + cm.",
signQ:"હવે બંને cm માં છે. કાર્ડ વચ્ચે ચિહ્ન મૂકો: <, = કે >.",
signNo:"જુઓ દરેક સળિયો ક્યાં અટક્યો! બંને cm સંખ્યા ફરી સરખાવો અને ચિહ્ન બદલો.",
ok1:"હા! 456 cm < 500 cm. 456 મોટું દેખાય તો પણ 5 m લાંબું છે.",
ok2:"હા! 255 cm > 254 cm. ફક્ત 1 cm લાંબો — વર્તુળમાં જુઓ!",
ok3:"હા! 605 cm < 650 cm. 5 cm અને 50 cm માં ઘણો તફાવત છે.",
ok4:"હા! 350 cm = 350 cm. 2 m 150 cm અને 3 m 50 cm સરખા લાંબા છે!",
ok5:"હા! 238 cm = 238 cm. 138 cm + 1 m એ 238 cm બરાબર છે.",
pickTwo:"બે પ્રતિમાઓ પર ટૅપ કરો.",pickOne:"એક પ્રતિમા પર ટૅપ કરો.",
typeDiff:"હવે તફાવત m માં લખો અને 'તપાસો' દબાવો.",typeDouble:"હવે બમણું m માં લખો અને 'તપાસો' દબાવો.",
noSaPair:"સૌથી ઊંચી પ્રતિમા અને સ્ટેચ્યૂ ઑફ લિબર્ટી પર ટૅપ કરો.",
numNo:"ફરી તપાસો: મોટી ઊંચાઈ − નાની ઊંચાઈ.",
dblNo:"ફરી તપાસો: બમણું એટલે ઊંચાઈ + એ જ ઊંચાઈ.",
okSa:"હા! 182 m − 93 m = 89 m. સ્ટેચ્યૂ ઑફ યુનિટી 89 m ઊંચી છે.",
noSb:"સાચું, આમાં {d} m નો તફાવત છે. શું આનાથી પણ નજીકની જોડી છે?",
okSb:"હા! 93 m − 91 m = 2 m. આ સૌથી ઓછો તફાવત છે.",
noSc:"સાચું, આમાં {d} m નો તફાવત છે. શું આનાથી પણ દૂરની જોડી છે?",
okSc:"હા! 182 m − 38 m = 144 m. સૌથી ઊંચી અને સૌથી નીચી વચ્ચે સૌથી વધુ તફાવત છે.",
noSd:"સાચું, 2 × {h} m = {d} m. શું તે 182 m છે? બીજી પ્રતિમા અજમાવો.",
okSd:"હા! 2 × 91 m = 182 m. ધ મધરલેન્ડ કૉલ્સ બમણી થઈને સ્ટેચ્યૂ ઑફ યુનિટી જેટલી ઊંચી છે.",
h1:"શું બંને લંબાઈ એક જ એકમમાં છે? પહેલાં બંનેને cm માં લખો.",h2:"1 m = 100 cm. તો 5 m = 5 × 100 cm. 6 m 5 cm માટે: 6 × 100, પછી 5 ઉમેરો.",
hs1:"પ્રતિમાઓ પરની ઊંચાઈની ચિઠ્ઠીઓ વાંચો.",hs2:"તફાવત = મોટી ઊંચાઈ − નાની ઊંચાઈ. નજીકની ઊંચાઈમાં તફાવત ઓછો હોય.",
hd:"બમણું એટલે 2 વાર. કઈ ઊંચાઈ + એ જ ઊંચાઈ = 182?",
s1h:"વાદળી લાકડીનો છેડો શોધો. તેની નીચે ટેપ પરની સંખ્યા વાંચો.",
s2h:"દરેક 1 m લાકડી 100 cm છે. 2 લાકડી = 100 + 100. 400 cm માં કેટલા 100?",
sayHi:"ચાલો શોધીએ!",sayGo:"3… 2… 1… ચાલો!",sayYay:"વાહ! સાચું!",sayHmm:"હમ્મ… ફરી જુઓ!",sayThink:"તમે કરી શકો!",
endTitle:"શાબાશ!",endRem:"1 m = 100 cm. લંબાઈ સરખાવવા બંનેને એક જ એકમમાં લખો.",
endQ:"નાની સંખ્યાવાળી લંબાઈ ક્યારે વધુ લાંબી હોઈ શકે?",talk:"તમારા મિત્ર સાથે આ વિશે વાત કરો.",
stars:"તારા",hint:"સંકેત",hn:"સંકેત {i}/{n}: ",clear:"ફરી",check:"તપાસો",next:"આગળ",again:"ફરી શરૂ કરો",restart:"ફરી",
keys:"અંક બટન",signs:"ચિહ્ન",launcher:"લૉન્ચર",stick:"1 m લાકડી",tape:"શિખાની cm ટેપ",dnl:"બેવડી સંખ્યા રેખા",
snd:"અવાજ",sndOn:"અવાજ ચાલુ",sndOff:"અવાજ બંધ"}
};
let L="en"; const t=(k,p)=>{let s=T[L][k]||k; if(p) for(const a in p) s=s.split("{"+a+"}").join(p[a]); return s;};

/* ================= DATA (NCERT only) ================= */
const STEPS=[
 {kind:"s1",task:"s1"},
 {kind:"dnl",task:"s2"},
 {kind:"rod",task:"rT",ok:"ok1",ans:"<",A:{lbl:"456 cm",cm:456,parts:[456]},B:{lbl:"5 m",cm:500,parts:[500],box:"conv"}},
 {kind:"stat",q:"a",task:"sa",ok:"okSa"},
 {kind:"stat",q:"b",task:"sb",ok:"okSb"},
 {kind:"stat",q:"c",task:"sc",ok:"okSc"},
 {kind:"stat",q:"d",task:"sd",ok:"okSd"}
];
// Double number line from "Different Units but Same Measure": 1 m–100 cm, 2 m–__ cm, __ m–400 cm, __–500 cm, __–700 cm; rule ×100
const DNL=[{m:1,cm:100},{m:2,cm:null,ans:200,id:"d1"},{m:null,cm:400,ans:4,id:"d2"},{m:null,cm:500,ans:5,id:"d3"},{m:null,cm:700,ans:7,id:"d4"}];
const STAT=[{n:"Statue of Unity",h:182,c:"#9c8a6e"},{n:"Guanyin of Nanshan",h:108,c:"#d8d2c4"},{n:"The Motherland Calls",h:91,c:"#a9a59a"},
            {n:"Spring Temple Buddha",h:128,c:"#c9a24a"},{n:"Statue of Liberty",h:93,c:"#6fae9c"},{n:"Christ the Redeemer",h:38,c:"#e3dfd6"}];

let s=0, st={}, ended=false, busy=false, stars=0, fbState={}, soundOn=true;
let RS=[];   /* RS[i] = step i as the child left it (its state and message): a dot brings it back, a solved step shows its solved view */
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

/* ================= SOUND (this tool's own cues for right / wrong / tap, kept as they were) ================= */
let AC=null;
function tone(f,d,type="sine",v=.15,slide){ if(!soundOn) return; try{ AC=AC||new (window.AudioContext||window.webkitAudioContext)();
  const o=AC.createOscillator(), g=AC.createGain(); o.type=type; o.frequency.value=f; if(slide) o.frequency.exponentialRampToValueAtTime(slide,AC.currentTime+d);
  g.gain.setValueAtTime(v,AC.currentTime); g.gain.exponentialRampToValueAtTime(.001,AC.currentTime+d); o.connect(g); g.connect(AC.destination); o.start(); o.stop(AC.currentTime+d);}catch(e){} }
const psfx={tap:()=>tone(660,.06,"triangle",.08), good:()=>{lastBig=performance.now();tone(660,.12);setTimeout(()=>tone(880,.12),110);setTimeout(()=>tone(1175,.22),220);},
  bad:()=>{lastBig=performance.now();tone(220,.25,"sawtooth",.06,160);}, tick:()=>tone(520,.08,"square",.06), go:()=>tone(300,.9,"sawtooth",.05,900), pop:()=>tone(900,.08,"triangle",.08)};

/* ================= STATE ================= */
function reset(){
  const d=STEPS[s];
  st={vals:{},ok:{},active:null,sign:null,revealed:false,solved:false,hint:0,pick:[],mood:"idle",say:"sayHi",confirmed:[],bracket:null,ghost:null};
  if(d.kind==="s1") st.active="s1";
  if(d.kind==="dnl") st.active="d1";
  if(d.kind==="rod") st.active=d.A.box?"A":"B";
}

/* ================= SVG PARTS ================= */
const DEFS=`<defs>
<filter id="sh" x="-20%" y="-20%" width="140%" height="160%"><feDropShadow dx="0" dy="6" stdDeviation="6" flood-opacity=".33"/></filter>
<filter id="shs" x="-20%" y="-30%" width="140%" height="180%"><feDropShadow dx="0" dy="3" stdDeviation="2.5" flood-opacity=".33"/></filter>
<pattern id="peg" width="28" height="28" patternUnits="userSpaceOnUse"><rect width="28" height="28" fill="#d9c49c"/><circle cx="14" cy="14" r="3.2" fill="#8d7650"/></pattern>
<linearGradient id="wood" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#c8935c"/><stop offset="1" stop-color="#9d6a3a"/></linearGradient>
<pattern id="grain" width="220" height="40" patternUnits="userSpaceOnUse"><path d="M0 12 Q55 4 110 12 T220 12 M0 30 Q60 24 120 31 T220 29" stroke="#6e4422" stroke-opacity=".25" fill="none" stroke-width="2"/></pattern>
<linearGradient id="rodA" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f19a4a"/><stop offset=".45" stop-color="#d9702a"/><stop offset="1" stop-color="#9e4a12"/></linearGradient>
<linearGradient id="rodA2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#f6c26a"/><stop offset=".45" stop-color="#e2a03a"/><stop offset="1" stop-color="#a86d14"/></linearGradient>
<linearGradient id="rodB" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#5cc3b5"/><stop offset=".45" stop-color="#2a9d8f"/><stop offset="1" stop-color="#16645a"/></linearGradient>
<linearGradient id="rodB2" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#8ed0f0"/><stop offset=".45" stop-color="#4aa3d6"/><stop offset="1" stop-color="#22668f"/></linearGradient>
<linearGradient id="stick" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fb2f2"/><stop offset=".5" stop-color="#2f7de1"/><stop offset="1" stop-color="#1d5bb0"/></linearGradient>
<linearGradient id="tape" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#fbe17a"/><stop offset="1" stop-color="#e9bf35"/></linearGradient>
<linearGradient id="sky" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#6fa8e0"/><stop offset=".75" stop-color="#cfe4f5"/><stop offset="1" stop-color="#f3e6c8"/></linearGradient>
<linearGradient id="metal" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#3b4250"/><stop offset="1" stop-color="#1c2028"/></linearGradient>
<linearGradient id="board" x1="0" y1="0" x2="0" y2="1"><stop offset="0" stop-color="#2f5d4a"/><stop offset="1" stop-color="#244a3b"/></linearGradient>
</defs>`;

function ritika(x,y,sc){ // bust, (x,y)=top-left
  const m=st.mood;
  const mouth= m==="happy"?`<path d="M-9 8 Q0 18 9 8" stroke="#5a2a1a" stroke-width="3" fill="#fff"/>`
             : m==="oops"?`<ellipse cx="0" cy="11" rx="5" ry="6" fill="#5a2a1a"/>`
             : m==="go"?`<path d="M-8 9 Q0 15 8 9" stroke="#5a2a1a" stroke-width="3" fill="none"/>`
             :`<path d="M-7 10 Q0 14 7 10" stroke="#5a2a1a" stroke-width="3" fill="none"/>`;
  const eyes= m==="think"?`<circle cx="-9" cy="-6" r="3" fill="#222"/><circle cx="9" cy="-6" r="3" fill="#222"/>`
             :`<ellipse cx="-9" cy="-2" rx="3.4" ry="${m==='happy'?2:4}" fill="#222"/><ellipse cx="9" cy="-2" rx="3.4" ry="${m==='happy'?2:4}" fill="#222"/>`;
  const bubble= st.say?`<g class="pop"><path d="M${62} -46 h${Math.max(150,t(st.say).length*9.8)} a14 14 0 0 1 14 14 v20 a14 14 0 0 1 -14 14 h-${Math.max(150,t(st.say).length*9.8)-14} l-18 12 l4 -12 a14 14 0 0 1 -0 -0 a14 14 0 0 1 -14 -14 v-20 a14 14 0 0 1 14 -14Z" fill="#fff" stroke="#17325b" stroke-width="2"/>
     <text x="${76}" y="-22" font-weight="700" font-size="17" fill="#17325b">${t(st.say)}</text></g>`:"";
  return `<g transform="translate(${x},${y}) scale(${sc})" filter="url(#shs)">
    <path d="M-38 92 Q-36 52 0 50 Q36 52 38 92Z" fill="#f08c2e"/><path d="M-10 52 L0 66 L10 52" fill="#fff3dc"/>
    <path d="M-28 -18 Q-34 30 -24 48 L-16 20Z" fill="#2b1d14"/><path d="M28 -18 Q34 30 24 48 L16 20Z" fill="#2b1d14"/>
    <circle cx="-24" cy="50" r="5" fill="#e85d8a"/><circle cx="24" cy="50" r="5" fill="#e85d8a"/>
    <rect x="-7" y="30" width="14" height="22" fill="#8a5a3c"/>
    <circle cx="0" cy="0" r="28" fill="#9a6644"/>
    <path d="M-29 -4 Q-30 -34 0 -34 Q30 -34 29 -4 Q16 -22 0 -20 Q-16 -22 -29 -4Z" fill="#2b1d14"/>
    ${eyes}<circle cx="-15" cy="6" r="4" fill="#e88a7a" opacity=".5"/><circle cx="15" cy="6" r="4" fill="#e88a7a" opacity=".5"/>${mouth}
  </g><g transform="translate(${x},${y}) scale(${sc})">${bubble}</g>`;
}
function starChip(){ return `<g id="starchip" filter="url(#shs)"><rect x="790" y="10" width="130" height="38" rx="19" fill="#fff"/>
  <path d="M818 17 l4.2 8.6 9.4 1.4 -6.8 6.6 1.6 9.4 -8.4 -4.4 -8.4 4.4 1.6 -9.4 -6.8 -6.6 9.4 -1.4Z" fill="#f2b51c" stroke="#c48f00" stroke-width="1.5"/>
  <text x="842" y="36" font-family="Baloo 2" font-weight="800" font-size="20" fill="#17325b">${stars} / ${STEPS.length}</text></g>`; }
function keypad(digitsOn,signsOn){
  let k=`<g filter="url(#sh)"><rect x="935" y="18" width="240" height="524" rx="18" fill="url(#wood)" stroke="#7a4f27" stroke-width="3"/><rect x="935" y="18" width="240" height="524" rx="18" fill="url(#grain)"/></g>
   <text x="1055" y="50" text-anchor="middle" font-size="14" font-weight="800" letter-spacing="2" fill="#fff6e4">${t('keys')}</text>`;
  [1,2,3,4,5,6,7,8,9,"⌫",0].forEach((v,i)=>{ const col=v===0?1:i%3,row=Math.floor(i/3), x=955+col*70, y=64+row*66;
    k+=`<g class="${digitsOn?'ck':''} key" data-k="${v}" opacity="${digitsOn?1:.35}" filter="url(#shs)"><rect x="${x}" y="${y}" width="60" height="56" rx="10" fill="#f6ead2" stroke="#b58e63" stroke-width="2"/>
      <text x="${x+30}" y="${y+38}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="28" fill="#17325b">${v}</text></g>`; });
  k+=`<text x="1055" y="368" text-anchor="middle" font-size="14" font-weight="800" letter-spacing="2" fill="#fff6e4" opacity="${signsOn?1:.4}">${t('signs')}</text>`;
  ["<","=",">"].forEach((v,i)=>{ const x=955+i*70, on=st.sign===v;
    k+=`<g class="${signsOn?'ck':''} sgn" data-s="${v}" opacity="${signsOn?1:.35}" filter="url(#shs)"><rect x="${x}" y="382" width="60" height="64" rx="12" fill="${on?'#17325b':'#fff'}" stroke="#17325b" stroke-width="3"/>
      <text x="${x+30}" y="428" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="40" fill="${on?'#fff':'#17325b'}">${v}</text></g>`; });
  return k;
}
function box(id,x,y,w,h=52,fs=30){ // typed input
  const on=st.active===id&&!st.ok[id]&&!st.solved, ok=st.ok[id], v=st.vals[id]||"";
  const stroke= ok?'#1e8e4e': on?'#c4600d':'#b9b2a2', fill= ok?'#e6f4ea': on?'#fff4e6':'#fff';
  return `<g class="${ok||st.solved?'':'ck'} box" data-id="${id}" id="box_${id}"><rect x="${x}" y="${y}" width="${w}" height="${h}" rx="10" fill="${fill}" stroke="${stroke}" stroke-width="3" ${v||ok?'':'stroke-dasharray="8 6"'}/>
   <text x="${x+w/2}" y="${y+h/2+fs*.36}" text-anchor="middle" font-family="Courier New,monospace" font-weight="800" font-size="${fs}" fill="#17325b">${v}${on?'<tspan class="blink">|</tspan>':''}</text></g>`;
}

/* ---------- Step 1: discover 1 m = 100 cm ---------- */
const TX=70, TS=6.5; // tape 0..120 cm
function sceneS1(){
  let tk="";
  for(let c=0;c<=120;c++){ const x=TX+c*TS, big=c%10===0, mid=c%5===0;
    tk+=`<line x1="${x}" y1="300" x2="${x}" y2="${big?328:mid?320:312}" stroke="#4a3a12" stroke-width="${big?2:1}"/>`;
    if(big) tk+=`<text x="${x}" y="346" text-anchor="middle" font-size="16" font-weight="800" fill="#4a3a12">${c}</text>`; }
  const done=st.ok.s1;
  return `<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet">${DEFS}
   <rect width="1200" height="560" fill="url(#peg)"/>
   <rect y="380" width="930" height="180" fill="url(#wood)"/><rect y="380" width="930" height="180" fill="url(#grain)"/>
   ${ritika(90,110,1)}
   <text x="${TX}" y="290" font-weight="700" font-size="15" fill="#6b5636">${t('tape')}</text>
   <g filter="url(#shs)"><rect x="${TX-14}" y="298" width="${120*TS+28}" height="54" rx="6" fill="url(#tape)"/></g>${tk}
   <g id="stick" filter="url(#sh)" transform="translate(0,${st.dropped?0:-260})">
     <rect x="${TX}" y="236" width="${100*TS}" height="44" rx="6" fill="url(#stick)"/>
     ${Array.from({length:11},(_,i)=>`<line x1="${TX+i*10*TS}" y1="236" x2="${TX+i*10*TS}" y2="${i%5===0?256:248}" stroke="#fff" stroke-opacity=".6" stroke-width="2"/>`).join("")}
     <text x="${TX+50*TS}" y="266" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="22" fill="#fff">${t('stick')}</text>
     <line x1="${TX+100*TS}" y1="226" x2="${TX+100*TS}" y2="300" stroke="#c4600d" stroke-width="3" stroke-dasharray="6 4"/>
   </g>
   ${done?`<g class="pop"><rect x="${TX+100*TS-34}" y="356" width="68" height="0"/></g>`:''}
   <g filter="url(#sh)"><rect x="210" y="410" width="520" height="110" rx="18" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>
   <text x="400" y="480" text-anchor="end" font-family="Baloo 2" font-weight="800" font-size="40" fill="#17325b">1 m =</text>
   ${box("s1",416,436,150,60,36)}
   <text x="580" y="480" font-family="Baloo 2" font-weight="800" font-size="36" fill="#5e6878">cm</text>
   ${starChip()}${keypad(!st.solved,false)}</svg>`;
}
/* ---------- Step 2: double number line ---------- */
const DX=[230,360,490,620,750];
function sceneDNL(){
  let top="",bot="";
  DNL.forEach((p,i)=>{ const x=DX[i];
    top+=`<line x1="${x}" y1="130" x2="${x}" y2="150" stroke="#fff" stroke-width="3"/>`;
    bot+=`<line x1="${x}" y1="240" x2="${x}" y2="260" stroke="#fff" stroke-width="3"/>`;
    if(p.m!==null) top+=`<text x="${x}" y="118" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="28" fill="#fff">${p.m} m</text>`;
    else top+=box(p.id,x-46,78,70,44,26)+`<text x="${x+30}" y="110" font-family="Baloo 2" font-weight="800" font-size="22" fill="#fff">m</text>`;
    if(p.cm!==null) bot+=`<text x="${x}" y="294" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="26" fill="#fff">${p.cm} cm</text>`;
    else bot+=box(p.id,x-50,266,76,44,26)+`<text x="${x+30}" y="298" font-family="Baloo 2" font-weight="800" font-size="20" fill="#fff">cm</text>`;
  });
  const allDnl=DNL.every(p=>!p.id||st.ok[p.id]);
  // confirmation sticks for the latest confirmed value
  let sticks="";
  const last=st.confirmed[st.confirmed.length-1]||1;
  for(let i=0;i<last;i++) sticks+=`<g class="${i===last-1&&st.confirmed.length?'pop':''}"><rect x="${150+i*100}" y="430" width="98" height="30" rx="5" fill="url(#stick)" stroke="#1d5bb0"/><text x="${199+i*100}" y="451" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="15" fill="#fff">1 m</text></g>`;
  let tk=""; for(let c=0;c<=700;c+=50){ const x=150+c, big=c%100===0; tk+=`<line x1="${x}" y1="466" x2="${x}" y2="${big?482:476}" stroke="#4a3a12" stroke-width="${big?2:1}"/>${big?`<text x="${x}" y="498" text-anchor="middle" font-size="13" font-weight="700" fill="#4a3a12">${c}</text>`:''}`; }
  return `<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet">${DEFS}
   <rect width="1200" height="560" fill="url(#peg)"/>
   <g filter="url(#sh)"><rect x="150" y="40" width="760" height="330" rx="16" fill="url(#board)" stroke="#8a5a2e" stroke-width="10"/></g>
   <text x="170" y="70" font-weight="700" font-size="15" fill="#cfe9dc">${t('dnl')}</text>
   <line x1="190" y1="140" x2="800" y2="140" stroke="#fff" stroke-width="4"/><path d="M800 132 L816 140 L800 148Z" fill="#fff"/>
   <line x1="190" y1="250" x2="800" y2="250" stroke="#fff" stroke-width="4"/><path d="M800 242 L816 250 L800 258Z" fill="#fff"/>
   <text x="836" y="148" font-family="Baloo 2" font-weight="800" font-size="24" fill="#ffd36b">m</text><text x="836" y="258" font-family="Baloo 2" font-weight="800" font-size="24" fill="#ffd36b">cm</text>
   <path d="M${DX[0]} 156 L${DX[0]} 232" stroke="#ffd36b" stroke-width="3" marker-end=""/><path d="M${DX[0]-7} 224 L${DX[0]} 236 L${DX[0]+7} 224" stroke="#ffd36b" stroke-width="3" fill="none"/>
   <rect x="${DX[0]+8}" y="180" width="62" height="28" rx="8" fill="#ffd36b"/><text x="${DX[0]+39}" y="200" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="18" fill="#17325b">${st.ok.rule?"×100":"× ?"}</text>
   ${top}${bot}
   ${allDnl?`<g class="pop"><rect x="300" y="318" width="420" height="44" rx="12" fill="#fffaf0"/><text x="470" y="349" text-anchor="end" font-family="Baloo 2" font-weight="800" font-size="26" fill="#17325b">m ×</text>${box("rule",482,322,90,36,24)}<text x="584" y="349" font-family="Baloo 2" font-weight="800" font-size="26" fill="#17325b">= cm</text></g>`:''}
   ${ritika(70,430,.8)}
   <g filter="url(#shs)"><rect x="140" y="462" width="720" height="40" rx="6" fill="url(#tape)"/></g>${tk}
   ${sticks}
   ${starChip()}${keypad(!st.solved,false)}</svg>`;
}
/* ---------- Ritika's rods ---------- */
const X0=200, SC=1.0;
function rodSVG(R,y,f){ let x=X0,o="";
  R.parts.forEach((p,i)=>{ const w=p*SC; o+=`<rect x="${x}" y="${y}" width="${w}" height="34" rx="${i===R.parts.length-1?8:3}" fill="url(#${f[i%2]})" stroke="rgba(0,0,0,.25)"/>`;
    if(R.parts.length>1) o+=`<text x="${x+w/2}" y="${y+23}" text-anchor="middle" font-size="15" font-weight="800" fill="#fff" stroke="rgba(0,0,0,.35)" stroke-width="3" paint-order="stroke">${p===100&&R.lbl.includes('1 m')?'1 m':p+' cm'}</text>`; x+=w; });
  return `<g filter="url(#shs)">${o}</g>`; }
function card(R,x,side,f){
  const hb=!!R.box;
  let h=`<g filter="url(#sh)"><rect x="${x}" y="300" width="340" height="${hb?196:130}" rx="16" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>
   <rect x="${x+16}" y="316" width="40" height="22" rx="6" fill="url(#${f})"/><text x="${x+36}" y="333" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="16" fill="#fff">${side}</text>
   <text x="${x+170}" y="${hb?382:392}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="${R.lbl.length>10?32:44}" fill="#17325b">${R.lbl}</text>`;
  if(hb) h+=`<text x="${x+92}" y="462" text-anchor="end" font-family="Baloo 2" font-weight="800" font-size="30" fill="#5e6878">=</text>${box(side,x+104,424,150,54,32)}<text x="${x+266}" y="462" font-family="Baloo 2" font-weight="800" font-size="26" fill="#5e6878">cm</text>`;
  return h; }
function sceneRod(){
  const d=STEPS[s];
  let tk=""; for(let c=0;c<=700;c+=10){ const x=X0+c*SC, big=c%100===0, mid=c%50===0;
    tk+=`<line x1="${x}" y1="62" x2="${x}" y2="${big?86:mid?78:70}" stroke="#4a3a12" stroke-width="${big?2:1}"/>`; if(big) tk+=`<text x="${x}" y="100" text-anchor="middle" font-size="14" font-weight="700" fill="#4a3a12">${c}</text>`; }
  let marks="";
  const xa=X0+d.A.cm*SC, xb=X0+d.B.cm*SC, mx=Math.max(xa,xb);
  if(st.revealed){
    marks=`<g id="marks"><line x1="${xa}" y1="108" x2="${xa}" y2="178" stroke="#d9702a" stroke-width="3" stroke-dasharray="6 4"/><line x1="${xb}" y1="196" x2="${xb}" y2="262" stroke="#16645a" stroke-width="3" stroke-dasharray="6 4"/>
     <rect x="${mx+14}" y="126" width="92" height="30" rx="15" fill="#d9702a"/><text x="${mx+60}" y="147" text-anchor="middle" font-weight="800" font-size="17" fill="#fff">${d.A.cm} cm</text>
     <rect x="${mx+14}" y="196" width="92" height="30" rx="15" fill="#2a9d8f"/><text x="${mx+60}" y="217" text-anchor="middle" font-weight="800" font-size="17" fill="#fff">${d.B.cm} cm</text>`;
    if(d.zoom) marks+=`<g filter="url(#sh)"><circle cx="600" cy="190" r="68" fill="#fff" stroke="#1e8e4e" stroke-width="5"/></g>
      <clipPath id="zc"><circle cx="600" cy="190" r="64"/></clipPath><g clip-path="url(#zc)"><rect x="470" y="142" width="190" height="34" fill="url(#rodA2)"/><rect x="470" y="198" width="178" height="34" fill="url(#rodB2)"/>
      <line x1="648" y1="128" x2="648" y2="250" stroke="#16645a" stroke-width="2" stroke-dasharray="4 3"/><line x1="660" y1="128" x2="660" y2="250" stroke="#d9702a" stroke-width="2" stroke-dasharray="4 3"/>
      <text x="600" y="250" text-anchor="middle" font-weight="800" font-size="15" fill="#1e8e4e">1 cm</text></g>`;
    marks+=`</g>`;
  }
  const signOn=!st.solved && ["A","B"].every(k=>!d[k].box||st.ok[k]);
  return `<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet">${DEFS}
   <rect width="1200" height="560" fill="url(#peg)"/>
   <rect y="282" width="930" height="278" fill="url(#wood)"/><rect y="282" width="930" height="278" fill="url(#grain)"/><rect y="282" width="930" height="8" fill="#7a4f27" opacity=".5"/>
   <g filter="url(#shs)"><rect x="${X0-14}" y="60" width="${700*SC+28}" height="46" rx="6" fill="url(#tape)"/></g>${tk}
   <g clip-path="url(#raceClip)"><clipPath id="raceClip"><rect id="raceRect" x="${X0}" y="120" width="${st.revealed?760:0}" height="150"/></clipPath>
     ${rodSVG(d.A,140,["rodA","rodA2"])}${rodSVG(d.B,210,["rodB","rodB2"])}</g>
   <g filter="url(#sh)"><rect x="28" y="118" width="${X0-24}" height="156" rx="14" fill="url(#metal)" stroke="#4a5262" stroke-width="3"/></g>
   <text x="${(X0+28)/2}" y="140" text-anchor="middle" font-size="12" font-weight="800" letter-spacing="2" fill="#9aa6b8">${t('launcher')}</text>
   <rect x="${X0-40}" y="146" width="40" height="22" rx="4" fill="#0d1015"/><circle cx="${X0-58}" cy="157" r="9" fill="#d9702a"/><text x="${X0-58}" y="162" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">A</text>
   <rect x="${X0-40}" y="216" width="40" height="22" rx="4" fill="#0d1015"/><circle cx="${X0-58}" cy="227" r="9" fill="#2a9d8f"/><text x="${X0-58}" y="232" text-anchor="middle" font-size="12" font-weight="800" fill="#fff">B</text>
   ${marks}
   <g id="count"></g>
   ${card(d.A,40,"A","rodA")}
   <g filter="url(#sh)"><rect x="400" y="330" width="80" height="80" rx="16" fill="${st.sign?'#17325b':'#fff'}" stroke="${st.sign?'#17325b':(signOn?'#c4600d':'#c9c2b0')}" stroke-width="3" ${st.sign?'':'stroke-dasharray="8 6"'}/></g>
   <text x="440" y="386" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="52" fill="${st.sign?'#fff':(signOn?'#c4600d':'#c9c2b0')}">${st.sign||'?'}</text>
   ${card(d.B,520,"B","rodB")}
   ${ritika(110,40,.62)}
   ${starChip()}${keypad(!st.solved&&!!st.active&&!st.ok[st.active],signOn)}</svg>`;
}
/* ---------- Statues ---------- */
const SX=[205,338,471,604,737,862], GY=470, HS=2.0;
function statueShape(i,x,h,col){
  const ph=h*.16, top=GY-h, w=Math.max(26,h*.2), body=GY-ph, bt=top+h*.13; let fig="";
  if(i===5) fig=`<rect x="${x-w*1.9}" y="${bt+6}" width="${w*3.8}" height="${Math.max(6,h*.06)}" rx="3" fill="${col}"/>`;
  else if(i===4) fig=`<rect x="${x+w*.22}" y="${top-h*.08}" width="${Math.max(5,w*.16)}" height="${h*.3}" rx="3" fill="${col}"/><rect x="${x+w*.12}" y="${top-h*.12}" width="${Math.max(8,w*.36)}" height="${h*.06}" rx="3" fill="#e2b23a"/>`;
  else if(i===2) fig=`<path d="M${x+w*.3} ${bt+6} L${x+w*1.1} ${top-h*.02} L${x+w*1.18} ${top+h*.02} L${x+w*.45} ${bt+16}Z" fill="${col}"/>`;
  return `<rect x="${x-w*.95}" y="${body}" width="${w*1.9}" height="${ph}" rx="3" fill="#8c8170"/>
   <path d="M${x-w*.55} ${body} L${x-w*.32} ${bt} L${x+w*.32} ${bt} L${x+w*.55} ${body}Z" fill="${col}"/>${fig}
   <ellipse cx="${x}" cy="${top+h*.07}" rx="${w*.24}" ry="${h*.07}" fill="${col}"/>`;
}
function sceneStat(){
  const d=STEPS[s]; let g="";
  STAT.forEach((S,i)=>{ const x=SX[i], h=S.h*HS, sel=st.pick.includes(i);
    g+=`<g class="${st.solved?'':'ck'} statue" data-i="${i}"><rect x="${x-64}" y="${GY-h-74}" width="128" height="${h+80}" fill="transparent"/>
      ${sel?`<rect x="${x-58}" y="${GY-h-12}" width="116" height="${h+14}" rx="14" fill="#fff4e6" opacity=".55" stroke="#c4600d" stroke-width="4"/>`:''}
      <g filter="url(#shs)">${statueShape(i,x,h,S.c)}</g>
      ${st.ghost===i?`<g opacity=".5" id="ghost" transform="translate(0,0)">${statueShape(i,x,h,S.c)}</g>`:''}
      <g filter="url(#shs)"><rect x="${x-62}" y="${GY-h-66}" width="124" height="50" rx="10" fill="#fffaf0" stroke="${sel?'#c4600d':'#e7d9bd'}" stroke-width="${sel?3:2}"/>
      <text x="${x}" y="${GY-h-46}" text-anchor="middle" font-size="${S.n.length>18?11.5:13}" font-weight="700" fill="#5e6878">${S.n}</text>
      <text x="${x}" y="${GY-h-24}" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="20" fill="#17325b">${S.h} m</text></g></g>`; });
  let extra="";
  if(d.q==="d"){ const y=GY-182*HS; extra+=`<line x1="150" y1="${y}" x2="920" y2="${y}" stroke="#c93a2b" stroke-width="3" stroke-dasharray="10 7"/><text x="915" y="${y-8}" text-anchor="end" font-weight="800" font-size="15" fill="#c93a2b">182 m</text>`; }
  if(st.bracket){ const [a,b,dd]=st.bracket, ya=GY-STAT[a].h*HS, yb=GY-STAT[b].h*HS, bx=Math.min(SX[a],SX[b])+ (Math.abs(SX[a]-SX[b])/2);
    extra+=`<g class="pop"><line x1="${SX[a]}" y1="${ya}" x2="${bx+40}" y2="${ya}" stroke="#17325b" stroke-width="2" stroke-dasharray="6 5"/><line x1="${SX[b]}" y1="${yb}" x2="${bx+40}" y2="${yb}" stroke="#17325b" stroke-width="2" stroke-dasharray="6 5"/>
      <rect x="${bx+30}" y="${ya}" width="20" height="${yb-ya}" fill="url(#tape)" stroke="#a88a1a"/>
      <rect x="${bx+54}" y="${(ya+yb)/2-15}" width="70" height="30" rx="15" fill="#17325b"/><text x="${bx+89}" y="${(ya+yb)/2+6}" text-anchor="middle" font-weight="800" font-size="16" fill="#fff">${dd} m</text></g>`; }
  let strip="";
  const need=d.q==="d"?st.pick.length===1:st.pick.length===2;
  if(need){ const lead=d.q==="d"?`2 × ${STAT[st.pick[0]].h} m =`:`${STAT[st.pick[0]].h} m − ${STAT[st.pick[1]].h} m =`;
    strip=`<g filter="url(#sh)"><rect x="250" y="490" width="600" height="60" rx="16" fill="#fffaf0" stroke="#e7d9bd" stroke-width="3"/></g>
     <text x="520" y="531" text-anchor="end" font-family="Baloo 2" font-weight="800" font-size="28" fill="#17325b">${lead}</text>
     ${box("num",530,497,140,46,30)}<text x="682" y="531" font-family="Baloo 2" font-weight="800" font-size="26" fill="#5e6878">m</text>`; }
  return `<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet">${DEFS}
   <rect width="1200" height="560" fill="url(#sky)"/>
   <ellipse cx="300" cy="70" rx="90" ry="22" fill="#fff" opacity=".75"/><ellipse cx="720" cy="56" rx="120" ry="26" fill="#fff" opacity=".7"/>
   <path d="M0 ${GY} Q200 ${GY-40} 460 ${GY-10} T930 ${GY-20} L930 560 L0 560Z" fill="#7aa95a"/><rect y="${GY}" width="930" height="90" fill="#6a9a4c"/>
   ${extra}${g}${strip}
   ${ritika(62,420,.75)}
   ${starChip()}${keypad(!st.solved&&need,false)}</svg>`;
}

/* ================= EFFECTS ================= */
function confetti(){ const svg=stage.querySelector("svg"); if(!svg) return; const g=document.createElementNS("http://www.w3.org/2000/svg","g"); svg.appendChild(g);
  const cols=["#f2b51c","#e85d8a","#2f7de1","#1e8e4e","#c4600d"]; const ps=[];
  for(let i=0;i<40;i++){ const c=document.createElementNS("http://www.w3.org/2000/svg","rect"); c.setAttribute("width",10); c.setAttribute("height",6); c.setAttribute("fill",cols[i%5]); g.appendChild(c);
    ps.push({c,x:465,y:300,vx:(Math.random()-.5)*16,vy:-Math.random()*14-4,r:Math.random()*360}); }
  const t0=performance.now(); (function step(n){ const k=(n-t0)/1000; ps.forEach(p=>{ p.x+=p.vx; p.y+=p.vy; p.vy+=.6; p.r+=12; p.c.setAttribute("transform",`translate(${p.x},${p.y}) rotate(${p.r})`); });
    if(k<1.6) requestAnimationFrame(step); else g.remove(); })(t0);
}
function win(key,p){ st.solved=true; stars++; st.mood="happy"; st.say="sayYay"; draw(); setFb(key,"ok",p); psfx.good(); confetti(); }
function lose(key,p){ st.mood="oops"; st.say="sayHmm"; draw(); setFb(key,"no",p); psfx.bad(); const b=stage.querySelector("#box_"+st.active); if(b) b.classList.add("shake"); }
function race(cb){
  busy=true; st.mood="go"; st.say="sayGo"; st.revealed=true; draw();
  const r=stage.querySelector("#raceRect"), m=stage.querySelector("#marks"), cnt=stage.querySelector("#count");
  r.setAttribute("width",0); if(m) m.style.opacity=0;
  let n=3; const show=()=>{ cnt.innerHTML=`<text x="560" y="215" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="90" fill="#17325b" stroke="#fff" stroke-width="6" paint-order="stroke" class="pop">${n}</text>`; psfx.tick(); };
  show(); const iv=setInterval(()=>{ n--; if(n>0) show(); else { clearInterval(iv); cnt.innerHTML=""; psfx.go();
    const t0=performance.now(), dur=1500; (function step(now){ const p=Math.min(1,(now-t0)/dur); r.setAttribute("width",760*p); if(p<1) requestAnimationFrame(step); else { if(m){ m.style.transition="opacity .3s"; m.style.opacity=1; } busy=false; cb(); } })(t0); } },450);
}

/* ================= FLOW ================= */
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
function restartAll(){ RS=[]; s=0; stars=0; ended=false; startStep(); }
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
function draw(){
  if(ended) return drawEnd();
  const d=STEPS[s]; $("task").textContent=t(d.task);
  stage.innerHTML= d.kind==="s1"?sceneS1(): d.kind==="dnl"?sceneDNL(): d.kind==="rod"?sceneRod(): sceneStat();
  stage.style.background= d.kind==="stat"?"linear-gradient(#6fa8e0,#cfe4f5 70%,#6a9a4c 70%)":"#d9c49c";
  stage.querySelectorAll(".key").forEach(e=>e.onclick=()=>key(e.dataset.k));
  stage.querySelectorAll(".sgn").forEach(e=>e.onclick=()=>sign(e.dataset.s));
  stage.querySelectorAll(".box").forEach(e=>e.onclick=()=>{ if(st.solved||st.ok[e.dataset.id]) return; st.active=e.dataset.id; psfx.tap(); draw(); });
  stage.querySelectorAll(".statue").forEach(e=>e.onclick=()=>pick(+e.dataset.i));
  labels(); dots(); fitAsk();
}
function startStep(){ reset(); draw(); setFb(null);
  if(STEPS[s].kind==="s1"){ const g=stage.querySelector("#stick"); const t0=performance.now(); busy=true;
    (function step(n){ const p=Math.min(1,(n-t0)/700), e=1-Math.pow(1-p,3); g.setAttribute("transform",`translate(0,${-260*(1-e)})`); if(p<1) requestAnimationFrame(step); else { st.dropped=true; busy=false; psfx.pop(); } })(t0); } }
function key(k){
  if(st.solved||busy||!st.active||st.ok[st.active]) return; psfx.tap();
  let v=st.vals[st.active]||""; v= k==="⌫"? v.slice(0,-1) : (v.length<4? v+k : v); st.vals[st.active]=v.replace(/^0+(?=\d)/,"");
  if(STEPS[s].kind==="rod"&&st.revealed&&!st.solved){ st.revealed=false; }
  st.mood="think"; st.say="sayThink"; draw();
}
function sign(v){ if(st.solved||busy) return; psfx.tap(); st.sign=v; draw(); }
function pick(i){
  if(st.solved||busy) return; const d=STEPS[s]; psfx.tap(); st.bracket=null; st.ghost=null; st.vals.num=""; st.active="num";
  if(d.q==="d") st.pick=[i];
  else { if(st.pick.includes(i)) st.pick=st.pick.filter(x=>x!==i); else { if(st.pick.length>=2) st.pick=[]; st.pick.push(i); } st.pick.sort((a,b)=>STAT[b].h-STAT[a].h); }
  draw(); const need=d.q==="d"?st.pick.length===1:st.pick.length===2;
  if(need) setFb(null);   /* what to type next is rung 1 of Hint, not a line shown on the tap */
}
function check(){
  const d=STEPS[s];
  if(d.kind==="s1"){ const v=st.vals.s1; if(!v) return lose("fill"); if(+v!==100) return lose("s1no"); st.ok.s1=true; return win("s1ok"); }
  if(d.kind==="dnl"){
    const id=st.active, v=st.vals[id]; if(!v) return lose("fill");
    if(id==="rule"){ if(+v!==100) return lose("ruleNo"); st.ok.rule=true; return win("ruleOk"); }
    const p=DNL.find(q=>q.id===id); if(+v!==p.ans) return lose("dnlNo");
    st.ok[id]=true; st.confirmed.push(p.m||p.ans); const nx=DNL.find(q=>q.id&&!st.ok[q.id]);
    st.active= nx?nx.id:"rule"; st.mood="happy"; st.say="sayYay"; draw(); psfx.good(); return setFb(nx?"dnlOk":"ruleQ","ok");
  }
  if(d.kind==="rod"){
    for(const k of ["A","B"]){ const R=d[k]; if(R.box&&!st.ok[k]){ const v=st.vals[k]; st.active=k;
        if(!v){ draw(); return lose("fill"); } if(+v!==R.cm){ draw(); return lose(R.box==="sum"?"sumNo":"convNo"); }
        st.ok[k]=true; } }
    st.active=null;
    if(!st.sign){ draw(); st.mood="idle"; st.say=null; draw(); psfx.good(); return setFb("signQ","info"); }
    const good=st.sign===d.ans;
    const after=()=>{ if(good) win(d.ok); else { st.mood="oops"; st.say="sayHmm"; draw(); setFb("signNo","no"); psfx.bad(); } };
    if(st.revealed){ after(); } else race(after);
    return;
  }
  if(d.kind==="stat"){
    const p=st.pick, need=d.q==="d"?1:2;
    if(p.length!==need) return lose(need===1?"pickOne":"pickTwo");
    if(d.q==="a" && !(p[0]===0&&p[1]===4)) return lose("noSaPair");
    const v=st.vals.num; if(!v) return lose("fill");
    if(d.q==="d"){ const h=STAT[p[0]].h, dd=2*h; if(+v!==dd) return lose("dblNo");
      st.ghost=p[0]; draw(); const gh=stage.querySelector("#ghost"); const t0=performance.now();
      (function step(n){ const q=Math.min(1,(n-t0)/800); gh.setAttribute("transform",`translate(0,${-h*HS*q})`); if(q<1) requestAnimationFrame(step);
        else { if(dd===182) win("okSd"); else { st.mood="think"; st.say="sayHmm"; setFb("noSd","no",{h,d:dd}); psfx.bad(); } } })(t0); return; }
    const dd=STAT[p[0]].h-STAT[p[1]].h; if(+v!==dd) return lose("numNo");
    st.bracket=[p[0],p[1],dd];
    if(d.q==="b" && dd!==2){ draw(); psfx.pop(); return setFb("noSb","info",{d:dd}); }
    if(d.q==="c" && dd!==144){ draw(); psfx.pop(); return setFb("noSc","info",{d:dd}); }
    return win(d.ok);
  }
}
$("bMain").onclick=()=>{
  if(busy) return;
  if(ended) return restartAll();
  if(st.solved){ save(); const n=nextOpen(); if(n<0){ ended=true; sfx.win(); return drawEnd(); } s=n; return open(); }
  check();
};
$("bClear").onclick=()=>{ if(st.solved||busy||ended) return; if(st.active&&!st.ok[st.active]) st.vals[st.active]=""; st.sign=st.revealed?st.sign:null; if(STEPS[s].kind==="stat"){ st.pick=[]; st.bracket=null; st.ghost=null; } st.hint=0; draw(); setFb(null); };
/* the Hint ladder of a step, and the how-to line that used to open it (now rung 1 of Hint) */
function hintKeys(d){ return d.kind==="s1"?["s1h"]: d.kind==="dnl"?["s2h"]: d.kind==="rod"?["h1","h2"]: d.q==="d"?["hd"]:["hs1","hs2"]; }
function howKey(d){ if(d.kind!=="stat") return "typeHere"; const need=d.q==="d"?st.pick.length===1:st.pick.length===2; return need?(d.q==="d"?"typeDouble":"typeDiff"):(d.q==="d"?"pickOne":"pickTwo"); }
$("bHint").onclick=()=>{ if(st.solved||ended) return; const d=STEPS[s]; st.hint=(st.hint||0)+1; showHint(hintKeys(d),howKey(d)); };
$("restart").onclick=restartAll;
$("snd").onclick=()=>{ SND.on=!SND.on; soundOn=SND.on; if(SND.on) sfx.tick(); labels(); };
document.querySelectorAll(".lang button").forEach(b=>b.onclick=()=>{ L=b.dataset.l; document.querySelectorAll(".lang button").forEach(x=>x.classList.toggle("on",x===b)); if(!busy) draw(); if(fbState.k) setFb(fbState.k,fbState.c,fbState.p,fbState.h); labels(); });
document.addEventListener("keydown",e=>{ if(/^[0-9]$/.test(e.key)) key(e.key); else if(e.key==="Backspace") key("⌫"); else if(["<","=",">"].includes(e.key)) sign(e.key); else if(e.key==="Enter"&&!(e.target.classList&&e.target.classList.contains("dot"))) $("bMain").click(); });

function drawEnd(){
  $("task").textContent=t("endTitle"); dots(); st.mood="happy"; st.say=null;
  stage.style.background="#d9c49c";
  stage.innerHTML=`<svg viewBox="0 0 1200 560" preserveAspectRatio="xMidYMid meet">${DEFS}
   <rect width="1200" height="560" fill="url(#peg)"/>
   <rect x="140" y="24" width="920" height="512" rx="24" fill="#fffaf0" filter="url(#sh)"/>
   <text x="600" y="88" text-anchor="middle" font-family="Baloo 2" font-weight="800" font-size="46" fill="#1e8e4e">${t('endTitle')}</text>
   <path d="M560 104 l6 12 13 2 -9.5 9 2.3 13 -11.8 -6 -11.8 6 2.3 -13 -9.5 -9 13 -2Z" fill="#f2b51c"/><text x="590" y="132" font-family="Baloo 2" font-weight="800" font-size="24" fill="#17325b">${stars} / ${STEPS.length}</text>
   <text x="600" y="176" text-anchor="middle" font-weight="700" font-size="21" fill="#5e6878">${t('endRem')}</text>
   <g filter="url(#shs)"><rect x="250" y="210" width="${456*1.4}" height="40" rx="8" fill="url(#rodA)"/><rect x="250" y="266" width="${500*1.4}" height="40" rx="8" fill="url(#rodB)"/></g>
   <text x="${250+456*1.4+14}" y="238" font-family="Baloo 2" font-weight="800" font-size="24" fill="#d9702a">456 cm</text>
   <text x="${250+500*1.4+14}" y="294" font-family="Baloo 2" font-weight="800" font-size="24" fill="#2a9d8f">5 m</text>
   ${ritika(200,420,.9)}
   <foreignObject x="320" y="350" width="700" height="160"><div xmlns="http://www.w3.org/1999/xhtml" style="font-family:Mukta,sans-serif;font-size:24px;font-weight:700;color:#17325b;text-align:center;line-height:1.4;background:#eef3fb;border-radius:16px;padding:18px">${t('endQ')}</div></foreignObject>
  </svg>`;
  setFb("talk","info"); labels(); confetti(); fitAsk();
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
  __post({ type: 'ready', toolId: TOOL_ID, toolKey: 'length_bars_v3' });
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
