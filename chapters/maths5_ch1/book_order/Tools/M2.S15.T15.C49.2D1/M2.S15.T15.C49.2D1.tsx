// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be pulled in; effects use useEffect only (the live CV compiler has no layout-effect hook).
// Port of ops/share/thahimeena_new_tools/ch1/class5_ch1_rounding_number_line.html ("Rounding Number Line", slot M2.S15.T15.C49.2D1).
// SAME markup, SAME CSS, SAME script: boot() runs the page's engine inside the component's own box. Forced differences, nothing else:
//   - a component has no window of its own: rem / vh / vw / @media are read from the MOUNT BOX (--rem --vh --vw, @container vroot);
//   - the page's document / location / timers are small stand-ins, so two tools never share a DOM and unmounting stops everything;
//   - props.lang drives the page's own language switch (S.lang), which stays visible exactly as in the page.

const TOOL_ID = 'M2.S15.T15.C49.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const IMG={"rl_floor":"data:image/webp;base64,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"};
const RESET_CSS = `
*{box-sizing:border-box}
html{font-size:clamp(14px,min(2.05vh,1.7vw),25px)}
html,body{height:100%;margin:0;overflow:hidden;background:#E9EBEF}
body{-webkit-text-size-adjust:100%;touch-action:manipulation}
button{font:inherit;color:inherit;-webkit-tap-highlight-color:transparent}
:focus-visible{outline:3px solid #17325B;outline-offset:2px}
img{-webkit-user-drag:none;user-select:none}
@keyframes shake{0%,100%{transform:translateX(0)}25%{transform:translateX(-6px)}75%{transform:translateX(6px)}}
@keyframes conf{to{transform:translate(var(--dx),var(--dy)) rotate(var(--rot));opacity:0}}
.conf{position:absolute;width:.55rem;height:.9rem;border-radius:2px;z-index:20;pointer-events:none;animation:conf 1.3s ease-out forwards}
@media (prefers-reduced-motion:reduce){*{animation-duration:.01ms !important;animation-iteration-count:1 !important;transition-duration:.01ms !important}}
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
/* Helpers. The frame (top bar, stage, card, end screen) is built by render() below. */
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
const ICO={
  back:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg>',
  next:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg>',
  hint:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 21h4M12 3a6 6 0 0 0-3.5 10.9c.6.5 1 1.2 1 2.1h5c0-.9.4-1.6 1-2.1A6 6 0 0 0 12 3z"/></svg>',
  reset:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.4" stroke-linecap="round" stroke-linejoin="round"><path d="M4 12a8 8 0 1 0 2.6-5.9M4 4v5h5"/></svg>',
  check:'<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.8" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.5l4.5 4.5L19 7"/></svg>',
  star:'<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2.5l2.9 6 6.6.8-4.9 4.5 1.3 6.5L12 17l-5.9 3.3 1.3-6.5L2.5 9.3l6.6-.8z"/></svg>'
};
const FX={
  _live:[],
  stopAll(){FX._live.splice(0).forEach(f=>{try{f();}catch(e){}});},
  every(fn,ms){const id=setInterval(fn,ms);FX._live.push(()=>clearInterval(id));return id;},
  after(fn,ms){const id=setTimeout(fn,ms);FX._live.push(()=>clearTimeout(id));return id;},
  img(key,o={}){return h('img',{src:IMG[key],alt:o.alt||'',draggable:'false',class:o.cls||'',style:o.style||''});},
  /* frame-cycling sprite: `keys` = IMG keys of equally-sized frames, same baseline. */
  sprite(keys,o={}){
    const el=h('div',{class:'sprite '+(o.cls||''),style:'position:relative;'+(o.style||'')});
    const imgs=keys.map((k,i)=>{const im=h('img',{src:IMG[k],alt:'',draggable:'false',style:'position:absolute;inset:0;width:100%;height:100%;object-fit:contain;object-position:50% 100%;visibility:'+(i?'hidden':'visible')});
      if(!i)im.onload=()=>{el.style.aspectRatio=im.naturalWidth+'/'+im.naturalHeight;};el.append(im);return im;});
    let i=0,timer=null,fps=o.fps||8;
    const show=n=>{imgs[i].style.visibility='hidden';i=((n%imgs.length)+imgs.length)%imgs.length;imgs[i].style.visibility='visible';if(o.onFrame)o.onFrame(i);};
    FX._live.push(()=>{clearInterval(timer);timer=null;});
    const api={el,show,get playing(){return !!timer;},
      play(){if(timer)return;timer=setInterval(()=>show(i+1),1000/fps);},
      stop(){clearInterval(timer);timer=null;show(0);},
      setFps(v){fps=v;if(timer){clearInterval(timer);timer=null;api.play();}}};
    return api;
  },
  /* seamless horizontally scrolling backdrop. el = absolutely positioned div. speed in px/second. */
  pan(el,key,o={}){
    let speed=o.speed??80,x=0,run=false,raf=0,last=0,ratio=3.5;
    el.style.backgroundRepeat='repeat-x';el.style.backgroundSize='auto 100%';el.style.backgroundImage='url('+IMG[key]+')';
    const im=document.createElement('img');im.onload=()=>{const c=document.createElement('canvas');c.width=im.width*2;c.height=im.height;const g=c.getContext('2d');
      g.drawImage(im,0,0);g.translate(im.width*2,0);g.scale(-1,1);g.drawImage(im,0,0);ratio=c.width/c.height;el.style.backgroundImage='url('+c.toDataURL('image/webp',.82)+')';};
    im.src=IMG[key];
    FX._live.push(()=>{run=false;cancelAnimationFrame(raf);});
    const tick=ts=>{if(!run)return;const dt=Math.min(.05,(ts-last)/1000);last=ts;x+=speed*dt;const w=el.clientHeight*ratio;el.style.backgroundPositionX=(-(x%w))+'px';raf=requestAnimationFrame(tick);};
    return {el,get running(){return run;},start(){if(run)return;run=true;last=performance.now();raf=requestAnimationFrame(tick);},stop(){run=false;cancelAnimationFrame(raf);},setSpeed(v){speed=v;}};
  },
  confetti(host,n=28){
    const cols=['#e3812b','#2f8aa0','#f3b35f','#2f7d4a','#7a5bbf','#e5566b'];
    for(let i=0;i<n;i++){const c=h('i',{class:'conf',style:`left:50%;top:40%;background:${cols[i%cols.length]};--dx:${(Math.random()-.5)*70}cqw;--dy:${(Math.random()*40+10)}cqh;--rot:${Math.random()*720}deg`});
      host.append(c);setTimeout(()=>c.remove(),1400);}
  }
};
const Shell={css(txt){document.head.append(h('style',null,txt));}};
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

//@title Rounding Number Line
//@images rl_floor
/* Rounding Number Line — nearest ten / hundred / thousand.
   A tape-measure number line lies on the floor photo. The line always zooms to the two neighbouring multiples (10 steps between);
   a draggable marker shows its distance to BOTH ends live as arcs; the student taps the closer end; the marker then walks to the
   answer with a one-line "why". Activities 1-5, then the table (cells are filled by typing the rounded number). Mathematics: rounding = distance on the line, a number exactly in the middle rounds up. */
const L=(en,hi,gu)=>({en,hi,gu});
const cm=n=>String(n).replace(/\B(?=(\d{3})+(?!\d))/g,',');
const STEP=[10,100,1000];
const NL=[L('nearest ten','निकटतम दहाई','નજીકનો દશક'),L('nearest hundred','निकटतम सैकड़ा','નજીકનો સો'),L('nearest thousand','निकटतम हज़ार','નજીકનો હજાર')];
const NLP=[L('tens','दहाइयों','દશકો'),L('hundreds','सैकड़ों','સેંકડા'),L('thousands','हज़ारों','હજારો')];   /* plural, for the hints */
const PLC=[L('ones','इकाई','એકમ'),L('tens','दहाई','દશક'),L('hundreds','सैकड़े','શતક')];   /* the digit just right of the place being rounded */
const BT=[L('Nearest Ten','निकटतम दहाई','નજીકનો દશક'),L('Nearest Hundred','निकटतम सैकड़ा','નજીકનો સો'),L('Nearest Thousand','निकटतम हज़ार','નજીકનો હજાર')];
const flo=(n,s)=>Math.floor(n/s)*s;
const rnd=(n,s)=>{const l=flo(n,s);return (n-l)*2>=s?l+s:l;};   /* …5 (exactly in the middle) rounds up */
const ACT=[{id:'a1',n:7863,lv:[0]},{id:'a2',n:3298,lv:[0]},{id:'a3',n:4618,lv:[1]},{id:'a4',n:8327,lv:[0,1,2]},{id:'a5',lv:[0]},{id:'tb'}];
const TB=[3176,4017,5789,8203];
const A5=[6298,6303];

const U={
  title:L('Rounding Number Line','निकटतम संख्या रेखा','નજીકની સંખ્યારેખા'),
  sub:L('Nearest ten, hundred, thousand','निकटतम दहाई, सैकड़ा, हज़ार','નજીકનો દશક, સો, હજાર'),
  again:L('Start again','फिर से शुरू करें','ફરી શરૂ કરો'),
  act:L('Activity {i}','गतिविधि {i}','પ્રવૃત્તિ {i}'),
  tabT:L('Table','तालिका','કોષ્ટક'),
  target:L('Target number','लक्ष्य संख्या','લક્ષ્ય સંખ્યા'),targets:L('Target numbers','लक्ष्य संख्याएँ','લક્ષ્ય સંખ્યાઓ'),
  mk:L('Marker','मार्कर','માર્કર'),tgt:L('Target {n}','लक्ष्य {n}','લક્ષ્ય {n}'),
  endp:L('Tap to choose {n}','{n} चुनने के लिए छुएँ','{n} પસંદ કરવા અડો'),
  next:L('Next →','आगे →','આગળ →'),
  yes:L('Yes, the same','हाँ, एक ही','હા, એક જ'),no:L('No, different','नहीं, अलग','ના, અલગ'),
  num:L('Number','संख्या','સંખ્યા'),nearest:L('Nearest','निकटतम','નજીકનો'),
  ten:L('Ten','दहाई','દશક'),hun:L('Hundred','सैकड़ा','સો'),tho:L('Thousand','हज़ार','હજાર'),
  cell:L('Round {n} to the {lv}','{n} का {lv} ज्ञात करें','{n} નો {lv} શોધો'),
  /* educator 2026-11-17: only the question in the top bar; how to answer goes to the strip in the card */
  q1:L('Find the {lv} of {n}.','{n} का {lv} ज्ञात करें।','{n} નો {lv} શોધો.'),
  qa4:L('Find the {lv} of {n}.','{n} का {lv} ज्ञात करें।','{n} નો {lv} શોધો.'),
  ins:L('Drag the marker, then tap the closer end and its number.','मार्कर खींचें, फिर पास वाले सिरे और उसकी संख्या को छुएँ।','માર્કર ખેંચો, પછી નજીકના છેડા અને તેની સંખ્યાને અડો.'),
  insa4:L('Drag the marker, then tap the closer end and its number. Then try the other scales.','मार्कर खींचें, फिर पास वाले सिरे और उसकी संख्या को छुएँ। फिर दूसरे पैमाने आज़माएँ।','માર્કર ખેંચો, પછી નજીકના છેડા અને તેની સંખ્યાને અડો. પછી બીજાં માપ અજમાવો.'),
  q5:L('Do {a} and {b} have the same nearest ten?','क्या {a} और {b} का निकटतम दहाई एक ही है?','શું {a} અને {b} નો નજીકનો દશક એક જ છે?'),
  qtb:L('Tap a cell, type the rounded number, then press Check.','कोई खाना छुएँ, पूर्णांकित संख्या लिखें, फिर "जाँचें" दबाएँ।','કોઈ ખાનું અડો, ગોળ કરેલી સંખ્યા લખો, પછી "તપાસો" દબાવો.'),
  check:L('Check','जाँचें','તપાસો'),
  tbno:L('Not quite. {n} lies between {lo} and {hi}. Which one is closer to {n}?','अभी नहीं। {n}, {lo} और {hi} के बीच है। {n} के पास कौन-सा है?','હજી નહીં. {n}, {lo} અને {hi} ની વચ્ચે છે. {n} ની વધુ નજીક કયો છે?'),
  wrong:L('{x} is {far} away from {n}, but {y} is only {near} away. The smaller distance is closer. Try again.','{x}, {n} से {far} दूर है, पर {y} केवल {near} दूर है। कम दूरी वाला सिरा पास है। फिर कोशिश करें।','{x}, {n} થી {far} દૂર છે, પણ {y} ફક્ત {near} દૂર છે. ઓછું અંતર એટલે વધુ નજીક. ફરી પ્રયત્ન કરો.'),
  wrongTie:L('{n} is exactly in the middle: {a} from both ends. A number in the middle rounds up. Try the other end.','{n} ठीक बीच में है: दोनों सिरों से {a} दूर। ठीक बीच की संख्या ऊपर की ओर पूर्णांकित होती है। दूसरा सिरा चुनें।','{n} બરાબર વચ્ચે છે: બંને છેડાથી {a} દૂર. વચ્ચેની સંખ્યા ઉપર તરફ ગોળ થાય છે. બીજો છેડો પસંદ કરો.'),
  why:L('{n} is {a} from {lo} and {b} from {hi}. {s} < {l}, so the {lv} of {n} is {r}.','{n}, {lo} से {a} और {hi} से {b} दूर है। {s} < {l}, इसलिए {n} का {lv} {r} है।','{n}, {lo} થી {a} અને {hi} થી {b} દૂર છે. {s} < {l}, તેથી {n} નો {lv} {r} છે.'),
  whyTie:L('{n} is exactly in the middle: {a} from {lo} and {a} from {hi}. A middle number rounds up, so the {lv} of {n} is {r}.','{n} ठीक बीच में है: {lo} से {a} और {hi} से {a} दूर। बीच की संख्या ऊपर पूर्णांकित होती है, इसलिए {n} का {lv} {r} है।','{n} બરાબર વચ્ચે છે: {lo} થી {a} અને {hi} થી {a} દૂર. વચ્ચેની સંખ્યા ઉપર ગોળ થાય છે, તેથી {n} નો {lv} {r} છે.'),
  mid:L('Exactly in the middle: {a} from each end. A number exactly in the middle rounds up.','ठीक बीच में: दोनों सिरों से {a} दूर। ठीक बीच की संख्या ऊपर की ओर पूर्णांकित होती है।','બરાબર વચ્ચે: બંને છેડાથી {a} દૂર. બરાબર વચ્ચેની સંખ્યા ઉપર તરફ ગોળ થાય છે.'),
  a4d:L('All three scales done: {a}, {b} and {c}.','तीनों पैमाने पूरे: {a}, {b} और {c}।','ત્રણેય માપ પૂરાં: {a}, {b} અને {c}.'),
  a5no:L('Not quite. {a} is {da} from {m} and {b} is {db} from {m}. Look at the closer ten for each number.','अभी नहीं। {a}, {m} से {da} दूर है और {b}, {m} से {db} दूर है। हर संख्या के पास वाले दहाई को देखें।','હજી નહીં. {a}, {m} થી {da} દૂર છે અને {b}, {m} થી {db} દૂર છે. દરેક સંખ્યાનો નજીકનો દશક જુઓ.'),
  a5ok:L('Yes! {a} is {da} from {m} and {b} is {db} from {m}. Both round to {m}.','हाँ! {a}, {m} से {da} दूर है और {b}, {m} से {db} दूर है। दोनों {m} पर पूर्णांकित होते हैं।','હા! {a}, {m} થી {da} દૂર છે અને {b}, {m} થી {db} દૂર છે. બંને {m} પર ગોળ થાય છે.'),
  tbd:L('The table is complete. Well done!','तालिका पूरी हो गई। शाबाश!','કોષ્ટક પૂરું થયું. શાબાશ!'),
  hint:L('Hint','संकेत','સંકેત'),hn:L('Hint {i} of {n}: ','संकेत {i}/{n}: ','સંકેત {i}/{n}: '),
  hl1:L('Which two {lvp} does the target number sit between? They are the two ends of the line.','लक्ष्य संख्या किन दो {lvp} के बीच है? वे रेखा के दोनों सिरे हैं।','લક્ષ્ય સંખ્યા કયા બે {lvp}ની વચ્ચે છે? તે રેખાના બંને છેડા છે.'),
  hl2:L('Put the marker on the target number. Look at the two distance arcs. Which distance is smaller?','मार्कर को लक्ष्य संख्या पर रखें। दूरी बताने वाली दोनों घुमावदार रेखाएँ देखें। कौन-सी दूरी कम है?','માર્કરને લક્ષ્ય સંખ્યા પર મૂકો. અંતર બતાવતી બંને વળાંકવાળી રેખાઓ જુઓ. કયું અંતર ઓછું છે?'),
  hrule:L('Look at the digit in the {pl} place. If it is five or more, the number rounds up. If it is less than five, it rounds down.','{pl} के स्थान का अंक देखें। यदि वह पाँच या उससे अधिक है, तो संख्या ऊपर की ओर पूर्णांकित होती है। यदि पाँच से कम है, तो नीचे की ओर।','{pl}ના સ્થાનનો અંક જુઓ. જો તે પાંચ કે તેથી વધુ હોય, તો સંખ્યા ઉપર તરફ ગોળ થાય છે. પાંચથી ઓછો હોય, તો નીચે તરફ.'),
  hl4:L('Not sure? Drag the marker along the line and watch the two distance arcs change. Where are they equal?','पक्का नहीं? मार्कर को रेखा पर खींचें और दूरी बताने वाली दोनों रेखाओं को बदलती देखें। वे कहाँ बराबर हैं?','ખાતરી નથી? માર્કરને રેખા પર ખેંચો અને અંતર બતાવતી બંને રેખાઓને બદલાતી જુઓ. તે ક્યાં સરખી છે?'),
  ha1:L('Look at each number on its own. Which ten is each one closest to?','हर संख्या को अलग-अलग देखें। हर एक किस दहाई के सबसे पास है?','દરેક સંખ્યાને અલગ અલગ જુઓ. દરેક કયા દશકની સૌથી નજીક છે?'),
  ha2:L('Look at the two distance arcs of each marker. Which ten does the shorter arc reach? Is it the same ten for both markers?','हर मार्कर की दूरी बताने वाली दोनों रेखाएँ देखें। छोटी रेखा किस दहाई तक जाती है? क्या दोनों मार्करों के लिए वही दहाई है?','દરેક માર્કરની અંતર બતાવતી બંને રેખાઓ જુઓ. નાની રેખા કયા દશક સુધી જાય છે? શું બંને માર્કર માટે એ જ દશક છે?'),
  ha3:L('Use the digit rule on each number: a ones digit of five or more rounds up, less than five rounds down. Do both reach the same ten?','हर संख्या पर अंक का नियम लगाएँ: इकाई का अंक पाँच या अधिक हो तो ऊपर, पाँच से कम हो तो नीचे। क्या दोनों एक ही दहाई पर पहुँचती हैं?','દરેક સંખ્યા પર અંકનો નિયમ લગાવો: એકમનો અંક પાંચ કે વધુ હોય તો ઉપર, પાંચથી ઓછો હોય તો નીચે. શું બંને એક જ દશકે પહોંચે છે?'),
  ht1:L('Which two {lvp} does {n} sit between?','{n} किन दो {lvp} के बीच है?','{n} કયા બે {lvp}ની વચ્ચે છે?'),
  ht2:L('Which of the two is closer? Think about how far {n} is from each of them.','दोनों में से कौन-सी पास है? सोचें कि {n} दोनों से कितनी दूर है।','બંનેમાંથી કયું નજીક છે? વિચારો કે {n} બંનેથી કેટલું દૂર છે.'),
  ht4:L('Not sure? Type your best answer and press Check. If it is not right, read the two numbers in the message.','पक्का नहीं? अपना सबसे अच्छा उत्तर लिखें और "जाँचें" दबाएँ। सही न हो तो संदेश में दी गई दोनों संख्याएँ पढ़ें।','ખાતરી નથી? તમારો શ્રેષ્ઠ જવાબ લખો અને "તપાસો" દબાવો. સાચો ન હોય તો સંદેશમાંની બંને સંખ્યાઓ વાંચો.'),
  hdone:L('This step is done. Press {b} to go on!','यह चरण पूरा हुआ। {b} दबाएँ!','આ પગલું પૂરું થયું. {b} દબાવો!'),
  hdoneS:L('This scale is done. Try another scale!','यह पैमाना पूरा हुआ। दूसरा पैमाना आज़माएँ!','આ માપ પૂરું થયું. બીજું માપ અજમાવો!'),
  hpick:L('Tap a cell first. Then press Hint again for help with that cell.','पहले कोई खाना छुएँ। फिर उस खाने में मदद के लिए संकेत फिर से दबाएँ।','પહેલાં કોઈ ખાનું અડો. પછી તે ખાનામાં મદદ માટે સંકેત ફરી દબાવો.'),
  snd:L('Sound','आवाज़','અવાજ'),sndOn:L('Sound on','आवाज़ चालू','અવાજ ચાલુ'),sndOff:L('Sound off','आवाज़ बंद','અવાજ બંધ'),
  lng:L('Language','भाषा','ભાષા'),rs:L('Restart','फिर से शुरू','ફરી શરૂ'),fin:L('Finish','पूरा करें','પૂર્ણ કરો'),well:L('Well done!','शाबाश!','શાબાશ!'),
  chooser:L('Choose an activity','गतिविधि चुनें','પ્રવૃત્તિ પસંદ કરો'),actw:L('Activity','गतिविधि','પ્રવૃત્તિ'),
  r1:L('The smaller distance is closer.','कम दूरी वाला सिरा पास है।','ઓછું અંતર એટલે વધુ નજીક.'),
  r2:L('A number exactly in the middle rounds up.','ठीक बीच की संख्या ऊपर की ओर पूर्णांकित होती है।','બરાબર વચ્ચેની સંખ્યા ઉપર તરફ ગોળ થાય છે.'),
  r3:L('Two different numbers can round to the same ten.','दो अलग संख्याएँ एक ही दहाई पर पूर्णांकित हो सकती हैं।','બે અલગ સંખ્યાઓ એક જ દશક પર ગોળ થઈ શકે છે.'),
  think:L('Think and talk','सोचें और बात करें','વિચારો અને વાત કરો'),
  thinkq:L('Pick any number. How can you tell which ten it is closest to, without drawing a number line?','कोई भी संख्या चुनें। संख्या रेखा बनाए बिना आप कैसे बताएँगे कि वह किस दहाई के सबसे पास है?','કોઈ પણ સંખ્યા પસંદ કરો. સંખ્યારેખા દોર્યા વિના તમે કેવી રીતે કહેશો કે તે કયા દશકની સૌથી નજીક છે?')
};

const S={lang:'en',end:false,seen:null,hint:0,hk:null,a:0,lv:0,lo:0,hi:10,N:10,m:0,mv:[6298,6303],ph:'ask',bad:-1,fb:null,sol:{},hops:0,wid:0,tc:null,ty:{},tbad:null,tbn:3176,yn:[1,0],just:''};
{const q=new URLSearchParams(location.search).get('lang');if(q==='hi'||q==='gu')S.lang=q;}
const tr=o=>o[S.lang]||o.en;
const t$=(k,v)=>{let s=tr(U[k]);if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s;};
const P=v=>(v-S.lo)/(S.hi-S.lo)*100;
const isSol=(n,l)=>!!S.sol[n+'|'+l];
const nT=()=>{const a=ACT[S.a];return a.id==='tb'?S.tbn:a.n;};
const lvOK=l=>{const a=ACT[S.a];return a.id==='tb'||a.lv.length===3||a.lv.includes(l);};
function isDone(i){const A=ACT[i];if(A.id==='a5')return !!S.sol.a5;if(A.id==='tb')return TB.every(n=>[0,1,2].every(l=>isSol(n,l)));return A.lv.every(l=>isSol(A.n,l));}
const pick=a=>a[Math.floor(Math.random()*a.length)];

/* ---------- texts that depend on language are built lazily ---------- */
function whyTxt(n,l){
  const s=STEP[l],lo=flo(n,s),hi=lo+s,a=n-lo,b=hi-n,r=rnd(n,s),lv=tr(NL[l]);
  let txt=a===b?t$('whyTie',{n:cm(n),a,lo:cm(lo),hi:cm(hi),r:cm(r),lv}):t$('why',{n:cm(n),a,b,lo:cm(lo),hi:cm(hi),s:Math.min(a,b),l:Math.max(a,b),r:cm(r),lv});
  const A=ACT[S.a];
  if(A.id==='a4'&&A.lv.every(k=>isSol(A.n,k))){
    const rs=A.lv.map(k=>cm(rnd(A.n,STEP[k])));
    txt+=' '+t$('a4d',{a:rs[0],b:rs[1],c:rs[2]});}
  return txt;
}
const a5Txt=ok=>()=>t$(ok?'a5ok':'a5no',{a:cm(A5[0]),b:cm(A5[1]),m:cm(6300),da:Math.abs(A5[0]-6300),db:Math.abs(A5[1]-6300)});
function qText(){
  const A=ACT[S.a],lv=tr(NL[S.lv]),n=cm(nT());
  if(A.id==='a5')return t$('q5',{a:cm(A5[0]),b:cm(A5[1])});
  if(A.id==='tb'){const c=S.tc;if(isDone(S.a))return t$('tbd');return c?t$('cell',{n:cm(c[0]),lv:tr(NL[c[1]])}):t$('qtb');}
  if(A.id==='a4')return t$('qa4',{lv,n});
  return t$('q1',{lv,n});
}

/* ---------- state transitions ---------- */
function setLevel(l,reply){   /* reply=1: the child tapped this level chip, so a solved level answers with its why-line; a dot jump / load stays silent */
  S.wid++;S.lv=l;const n=nT(),s=STEP[l];S.lo=flo(n,s);S.hi=S.lo+s;S.N=10;S.bad=-1;S.hops=0;
  if(isSol(n,l)){S.ph='done';S.m=rnd(n,s);S.hops=Math.abs(S.m-n);S.fb=reply?{k:'ok',fn:()=>whyTxt(n,l)}:null;}
  else{S.ph='ask';S.m=n;S.fb=null;}
}
function load(a){
  S.wid++;S.end=false;S.hk=null;S.a=a;S.fb=null;S.bad=-1;const A=ACT[a];
  if(A.id==='a5'){S.lo=6290;S.hi=6310;S.N=20;S.lv=0;S.yn=Math.random()<.5?[1,0]:[0,1];
    if(S.sol.a5){S.ph='done';S.mv=[6300,6300];S.fb=null;}else{S.ph='ask';S.mv=A5.slice();}}
  else if(A.id==='tb'){S.ph='ask';S.just='';S.tc=null;S.tbad=null;}
  else{const open=A.lv.filter(l=>!isSol(A.n,l));setLevel(A.lv.length===3?pick(open.length?open:A.lv):A.lv[0]);}
  render();
}
function restart(){S.hk=null;S.sol={};S.ty={};S.tc=null;S.tbad=null;load(0);}
function pickLevel(l){if(!lvOK(l)||(S.ph==='reveal')||l===S.lv&&ACT[S.a].id!=='tb')return;setLevel(l,1);render();}
/* table: the child types the rounded number straight into the cell - no number line */
const cellId=(n,l)=>'i'+n+'_'+l;
function setCk(){const b=document.querySelector('[data-k="ck"]');if(b)b.disabled=!(S.tc&&(S.ty[S.tc[0]+'|'+S.tc[1]]||'').length);}
function selCell(n,l){
  if(S.tc&&S.tc[0]===n&&S.tc[1]===l){if(S.fb&&S.fb.k==='hint'){S.fb=null;renderQ();}return;}
  S.tc=[n,l];S.fb=null;S.tbad=null;
  document.querySelectorAll('.rn-ci').forEach(e=>{e.classList.toggle('on',e.dataset.k===cellId(n,l));e.classList.remove('bad');});
  renderQ();setCk();
}
function typeCell(n,l,el){
  const d=el.value.replace(/\D/g,'');if(d!==el.value)el.value=d;
  if(S.fb&&S.fb.k==='hint'){S.fb=null;renderQ();}
  S.ty[n+'|'+l]=d;if(S.tbad===n+'|'+l){S.tbad=null;el.classList.remove('bad');}
  setCk();
}
function checkCell(){
  if(!S.tc)return;const n=S.tc[0],l=S.tc[1],key=n+'|'+l,v=S.ty[key]||'';if(!v)return;
  const s=STEP[l],r=rnd(n,s);
  if(+v===r){S.sol[key]=1;delete S.ty[key];S.tbad=null;S.just=key;S.tc=null;S.fb={k:'ok',fn:()=>whyTxt(n,l)};render();}
  else{S.tbad=key;S.fb={k:'no',fn:()=>t$('tbno',{n:cm(n),lo:cm(flo(n,s)),hi:cm(flo(n,s)+s)})};render();
    const e=document.querySelector('[data-k="'+cellId(n,l)+'"]');if(e){e.focus({preventScroll:true});e.select();}}
}

function anim(ms,fn,done){
  const id=++S.wid,t0=performance.now();
  const f=now=>{if(id!==S.wid)return;const p=Math.min(1,(now-t0)/ms);fn(p);paint();if(p<1)requestAnimationFrame(f);else done();};
  requestAnimationFrame(f);
}
function answer(side){
  if(S.ph!=='ask')return;
  const n=nT(),l=S.lv,s=STEP[l],lo=S.lo,hi=S.hi,r=rnd(n,s),ok=(side?hi:lo)===r;
  if(ok){
    const from=S.m;S.sol[n+'|'+l]=1;S.bad=-1;S.ph='reveal';S.hops=0;S.fb={k:'ok',fn:()=>whyTxt(n,l)};
    render();
    const fin=()=>{S.m=r;S.ph='done';render();};
    anim(900,p=>{const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;S.m=Math.round(from+(r-from)*e);},fin);
  }else{
    S.m=n;S.bad=side;const x=side?hi:lo,y=side?lo:hi,tie=(n-lo)*2===s;
    S.fb={k:'no',fn:()=>tie?t$('wrongTie',{n:cm(n),a:s/2}):t$('wrong',{x:cm(x),y:cm(y),n:cm(n),far:Math.abs(n-x),near:Math.abs(n-y)})};
    render();
  }
}
function answer5(yes){
  if(S.ph!=='ask')return;
  if(!yes){S.fb={k:'no',fn:a5Txt(false)};S.bad=-9;render();return;}
  S.sol.a5=1;S.ph='reveal';S.bad=-1;S.fb={k:'ok',fn:a5Txt(true)};render();
  anim(900,p=>{const e=p<.5?2*p*p:1-Math.pow(-2*p+2,2)/2;S.mv=A5.map(v=>Math.round(v+(6300-v)*e));},()=>{S.mv=[6300,6300];S.ph='done';render();});
}
function setM(v){
  if(S.ph!=='ask')return;
  v=Math.max(S.lo,Math.min(S.hi,v));if(v===S.m)return;S.m=v;
  if(S.fb&&S.fb.k==='hint'){S.fb=null;renderQ();}
  const mid=(v-S.lo)*2===S.hi-S.lo;
  if(mid&&!(S.fb&&S.fb.k==='mid')){S.fb={k:'mid',fn:()=>t$('mid',{a:(S.hi-S.lo)/2})};renderQ();}
  else if(!mid&&S.fb&&S.fb.k==='mid'){S.fb=null;renderQ();}
  paint();
}

/* ---------- the number line ---------- */
function bindLine(hit,ln){
  let drag=false;
  const at=e=>{const r=ln.getBoundingClientRect();const f=Math.max(0,Math.min(1,(e.clientX-r.left)/r.width));return Math.round(S.lo+f*(S.hi-S.lo));};
  hit.addEventListener('pointerdown',e=>{if(S.ph!=='ask'||(e.button>0))return;drag=true;try{hit.setPointerCapture(e.pointerId);}catch(x){}
    setM(at(e));const k=document.querySelector('.rn-mk');if(k)k.focus({preventScroll:true});e.preventDefault();});
  hit.addEventListener('pointermove',e=>{if(drag)setM(at(e));});
  const up=()=>{drag=false;};hit.addEventListener('pointerup',up);hit.addEventListener('pointercancel',up);
}
function markerEl(i){
  const slider=ACT[S.a].id!=='a5'&&S.ph==='ask';
  const el=h('div',{class:'rn-mk','data-i':i,tabindex:slider?'0':null,role:slider?'slider':'img','aria-label':tr(U.mk),'aria-valuemin':slider?S.lo:null,'aria-valuemax':slider?S.hi:null},
    h('i',{class:'rn-st'}),h('b',{class:'rn-fl'}),h('i',{class:'rn-kn'}));
  if(slider)el.addEventListener('keydown',e=>{
    const st=(S.hi-S.lo)/10,k=e.key;let v=null;
    if(k==='ArrowLeft'||k==='ArrowDown')v=S.m-1;else if(k==='ArrowRight'||k==='ArrowUp')v=S.m+1;
    else if(k==='PageDown')v=S.m-st;else if(k==='PageUp')v=S.m+st;else if(k==='Home')v=S.lo;else if(k==='End')v=S.hi;
    if(v!=null){e.preventDefault();setM(v);}});
  return el;
}
function epEl(side,v,act){
  const done=S.ph!=='ask',r=ACT[S.a].id==='a5'?6300:rnd(nT(),STEP[S.lv]);
  const cls='rn-ep '+(side?'r':'l')+(S.bad===side?' bad':'')+(done&&r===v?' win':done?' lose':'');
  return h(act?'button':'span',{type:act?'button':null,class:cls,disabled:act&&done?true:null,'aria-label':act?t$('endp',{n:cm(v)}):null,onclick:act?()=>answer(side):null},
    done&&r===v?'✓ '+cm(v):cm(v));
}
function lineEl(){
  const a5=ACT[S.a].id==='a5',n=a5?0:nT(),zone=h('div',{class:'rn-zone'}),ln=h('div',{class:'rn-ln'});
  const tk=h('div',{class:'rn-tk'});
  for(let k=0;k<=S.N;k++)tk.append(h('i',{class:'rn-t'+(k===0||k===S.N||(a5&&k===S.N/2)?' e':k===S.N/2?' m':''),style:`left:${k/S.N*100}%`}));
  ln.append(h('div',{class:'rn-tape'},tk));
  if(!a5)ln.append(h('i',{class:'rn-tg','aria-hidden':'true',style:`left:${P(n)}%`,title:t$('tgt',{n:cm(n)})}));
  if(a5){ln.append(h('span',{class:'rn-ep l',style:'left:0%'},cm(6290)),h('span',{class:'rn-ep m',style:'left:50%'},cm(6300)),h('span',{class:'rn-ep r',style:'left:100%'},cm(6310)));}
  else{const e0=epEl(0,S.lo,true),e1=epEl(1,S.hi,true);e0.style.left='0%';e1.style.left='100%';
    ln.append(e0,e1,h('span',{class:'rn-mp',style:'left:50%'},cm((S.lo+S.hi)/2)));}
  ln.append(h('div',{class:'rn-dyn'}));
  (a5?[0,1]:[0]).forEach(i=>{const m=markerEl(i);if(a5)m.classList.add(i?'fr':'fl2');ln.append(m);});
  const hit=h('div',{class:'rn-hit'+(S.ph==='ask'&&!a5?'':' off')});bindLine(hit,ln);ln.append(hit);
  zone.append(ln);return zone;
}
function dispEl(){
  const A=ACT[S.a],done=S.ph!=='ask',a5=A.id==='a5';
  let body,lab;
  if(a5){lab=done?tr(NL[0]):t$('targets');
    body=h('div',{class:'rn-dn two'},A5.map(v=>h('span',{class:'rn-dv'},cm(v),done?' → '+cm(6300):'')));}
  else{const n=nT();lab=done?tr(NL[S.lv]):t$('target');
    body=h('div',{class:'rn-dn'},h('span',{class:'rn-dv'},cm(n),done?' → '+cm(rnd(n,STEP[S.lv])):''));}
  return h('div',{class:'rn-dw'},h('div',{class:'rn-disp','aria-label':lab},h('div',{class:'rn-dl'},lab),body));
}
function tableEl(){
  const hd=h('thead',null,h('tr',null,h('th',{rowspan:2,scope:'col'},tr(U.num)),h('th',{colspan:3,scope:'colgroup'},tr(U.nearest))),
    h('tr',null,[U.ten,U.hun,U.tho].map(x=>h('th',{scope:'col'},tr(x)))));
  const bd=h('tbody',null,TB.map(n=>h('tr',null,h('th',{scope:'row'},cm(n)),[0,1,2].map(l=>{
    const ok=isSol(n,l);
    const key=n+'|'+l,sel=S.tc&&S.tc[0]===n&&S.tc[1]===l;
    return h('td',null,ok?h('span',{class:'rn-cv'+(S.just===key?' pop':'')},cm(rnd(n,STEP[l]))):
      h('input',{type:'text',inputmode:'numeric',pattern:'[0-9]*',autocomplete:'off',maxlength:'6',placeholder:'?','data-k':cellId(n,l),value:S.ty[key]||'',
        class:'rn-ci'+(sel?' on':'')+(S.tbad===key?' bad':''),'aria-label':t$('cell',{n:cm(n),lv:tr(NL[l])}),
        onfocus:()=>selCell(n,l),oninput:e=>typeCell(n,l,e.target),onkeydown:e=>{if(e.key==='Enter'){e.preventDefault();checkCell();}}}));}))));
  return h('div',{class:'rn-tw'},h('table',{class:'rn-tbl'},hd,bd));
}
function sceneEl(){
  const A=ACT[S.a],tbl=A.id==='tb';
  return h('section',{class:'rn-scene'},h('div',{class:'rn-floor',style:`background-image:url(${IMG.rl_floor})`},tbl?tableEl():[dispEl(),lineEl()]));
}
/* ---------- card: question line, feedback strip, button row ---------- */
function rowEl(){
  const A=ACT[S.a],tb=A.id==='tb',showSc=!tb;
  const g=h('div',{class:'grp',role:'group','aria-label':tr(U.sub)});
  if(showSc)[0,1,2].forEach(l=>{const n=A.id==='a5'?0:nT(),sol=A.id!=='a5'&&isSol(n,l),on=S.lv===l,ok=lvOK(l);
    g.append(h('button',{type:'button','data-k':'s'+l,class:'btn'+(on?' sel':''),disabled:ok&&S.ph!=='reveal'?null:true,'aria-pressed':String(on),'aria-label':(sol?'✓ ':'')+tr(BT[l]),onclick:()=>pickLevel(l)},h('span',{class:'lg'},(sol?'✓ ':'')+tr(BT[l])),h('span',{class:'sh','aria-hidden':'true'},(sol?'✓ ':'')+tr([U.ten,U.hun,U.tho][l]))));});
  const x=h('div',{class:'grp'});
  if(A.id==='a5'&&S.ph==='ask')S.yn.forEach(y=>x.append(h('button',{type:'button','data-k':'y'+y,class:'btn'+(S.bad===-9&&!y?' wrong':''),onclick:()=>answer5(y)},tr(U[y?'yes':'no']))));
  const fin=tb?isDone(S.a):(S.ph==='done'&&isDone(S.a));
  if(tb&&!fin)x.append(h('button',{type:'button','data-k':'ck',class:'btn pri',disabled:S.tc&&(S.ty[S.tc[0]+'|'+S.tc[1]]||'').length?null:true,onclick:checkCell},tr(U.check)));
  if(fin)x.append(S.a<ACT.length-1?h('button',{type:'button','data-k':'nx',class:'btn pri',onclick:()=>load(S.a+1)},tr(U.next)):h('button',{type:'button','data-k':'fin',class:'btn go',onclick:()=>{S.end=true;sfx.win();render();}},tr(U.fin)));
  const hd=S.ph==='reveal';   /* only while the answer is animating */
  return h('div',{class:'row'},g,h('div',{class:'grp'},h('button',{type:'button','data-k':'hn',class:'btn',disabled:hd?true:null,onclick:hint},tr(U.hint))),x);
}

/* ---------- hint: a short ladder for what the child is doing now. Principles and questions only - it never says the rounded number. ---------- */
function hint(){
  const A=ACT[S.a],tb=A.id==='tb',a5=A.id==='a5',c=tb?S.tc:null,l=tb?(c?c[1]:0):S.lv;
  if(S.ph==='reveal')return;   /* the answer is walking to its place */
  if(tb?isDone(S.a):S.ph==='done'){   /* solved: no rung left to give, say so (the button never goes inert) */
    const more=!tb&&!isDone(S.a);S.fb={k:'hint',fn:()=>t$(more?'hdoneS':'hdone',{b:tr(S.a<ACT.length-1?U.next:U.fin)})};renderQ();return;}
  const key=a5?'a5':tb?(c?'t'+c[0]+'|'+c[1]:'pick'):'l'+S.a+'.'+S.lv;
  const R=a5?['ha1','ha2','ha3']:tb?(c?['ht1','ht2','hrule','ht4']:['hpick']):['hl1','hl2','hrule','hl4'];
  if(S.hk!==key){S.hk=key;S.hint=0;}
  const i=S.hint=Math.min(S.hint+1,R.length),n=R.length,k=R[i-1],how=!tb&&!a5?(A.id==='a4'?'insa4':'ins'):null;   /* the old how-to line now opens rung 1 */
  S.fb={k:'hint',fn:()=>(n>1?t$('hn',{i,n}):'')+(i===1&&how?t$(how)+' ':'')+t$(k,{lvp:tr(NLP[l]),pl:tr(PLC[l]),n:c?cm(c[0]):''})};
  renderQ();
}
function askEl(){return h('p',{class:'ask'},S.end?'':qText());}
function fbEl(){
  const f=S.fb,k=f?(f.k==='mid'||f.k==='hint'?'info':f.k):'',sh=!!f&&f.k==='no'&&f!==S.seen;S.seen=f;
  return f?h('div',{class:'fbk '+k+(sh?' shake':''),role:'status','aria-live':'polite'},
    h('span',{class:'ic','aria-hidden':'true'},k==='ok'?'✓':k==='no'?'!':'i'),h('span',null,f.fn())):null;
}
function renderQ(){
  const c=document.querySelector('.card'),a=document.querySelector('.top .ask');if(!c||!a)return;a.replaceWith(askEl());
  /* the strip exists only while there is a message: swap, insert or drop it */
  const old=c.querySelector('.fbk'),nf=fbEl();
  if(old&&nf)old.replaceWith(nf);else if(old)old.remove();else if(nf)c.prepend(nf);
  fitAsk();
}
function dotsEl(){
  return h('nav',{class:'dots',role:'group','aria-label':tr(U.chooser)},ACT.map((A,i)=>{
    const on=S.a===i,dn=isDone(i),full=A.id==='tb'?tr(U.tabT):t$('act',{i:i+1});
    return h('button',{type:'button','data-k':'c'+i,class:'dot'+(on?' on':'')+(dn?' done':'')+(A.id==='tb'?' g2':''),'aria-label':full+(dn?' ✓':''),'aria-current':on?'step':null,title:full,onclick:()=>load(i)},h('i',{'aria-hidden':'true'}));}));
}
function topEl(){
  return h('header',{class:'top'},h('div',{class:'ttl'},tr(U.title)),askEl(),
    h('div',{class:'lang',role:'group','aria-label':tr(U.lng)},[['en','EN'],['hi','हिं'],['gu','ગુ']].map(([l,n])=>h('button',{type:'button','data-k':'l'+l,'aria-pressed':String(S.lang===l),onclick:()=>{S.lang=l;render();}},n))),
    h('button',{type:'button','data-k':'sn',class:'rst snd'+(SND.on?'':' off'),'aria-pressed':String(SND.on),title:tr(SND.on?U.sndOn:U.sndOff),'aria-label':tr(U.snd),onclick:()=>{SND.on=!SND.on;if(SND.on)sfx.tick();render();}},h('span',{class:'ic','aria-hidden':'true'},'♫')),
    h('button',{type:'button','data-k':'rs',class:'rst',onclick:restart,title:tr(U.rs),'aria-label':tr(U.rs)},h('span',{class:'ic','aria-hidden':'true'},'↺'),h('span',{class:'lb'},tr(U.rs))));
}
function endEl(){
  return h('section',{class:'endc',role:'status'},
    h('h2',null,tr(U.well)),
    h('ul',{class:'rc'},[U.r1,U.r2,U.r3].map(r=>h('li',null,tr(r)))),
    h('div',{class:'tt'},h('b',null,tr(U.think)),h('span',null,tr(U.thinkq))),
    h('button',{type:'button','data-k':'sa',class:'btn pri',onclick:restart},'↺ '+tr(U.again)));
}
/* the question: full reference size when it fits on 2 lines, else a step smaller (never under 14px); the controls share its row */
function fitAsk(){
  const el=document.querySelector('.top .ask');if(!el||!el.textContent)return;
  el.style.fontSize='';
  const lines=()=>{const r=document.createRange();r.selectNodeContents(el);return new window.Set([...r.getClientRects()].filter(q=>q.width>1).map(q=>Math.round(q.top/4))).size;};
  if(lines()<=2)return;
  const base=parseFloat(getComputedStyle(el).fontSize);
  for(const k of [.9,.8,.72]){el.style.fontSize=Math.max(14,base*k)+'px';if(lines()<=2)return;}
}
__wl('resize',()=>fitAsk());
function render(){
  const fk=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.k,root=document.getElementById('root');
  document.documentElement.lang=S.lang;document.title=tr(U.title);
  if(S.end){root.replaceChildren(h('div',{class:'app'},topEl(),h('main',{class:'work end'},endEl())));
    fitAsk();const e=(fk&&document.querySelector('[data-k="'+fk+'"]'))||document.querySelector('[data-k="sa"]');if(e)e.focus({preventScroll:true});return;}
  root.replaceChildren(h('div',{class:'app'},topEl(),h('main',{class:'work'},sceneEl(),h('section',{class:'card'},fbEl(),h('div',{class:'bar'},dotsEl(),rowEl())))));
  fitAsk();paint();
  if(fk){const e=document.querySelector('[data-k="'+fk+'"]');if(e&&!e.disabled)e.focus({preventScroll:true});}
}

/* ---------- live part: marker, flags and the distance arcs (no full re-render while dragging) ---------- */
function paint(){
  const dyn=document.querySelector('.rn-dyn');if(!dyn)return;
  const A=ACT[S.a],a5=A.id==='a5',done=S.ph!=='ask',kids=[];
  const arc=(side,x1,x2,txt,win,cls)=>{
    const c=side+(win==null?'':win?' win':' lose')+(cls?' '+cls:'');
    if(x2-x1>0.01)kids.push(h('div',{class:'rn-ar '+c,style:`left:${x1}%;width:${x2-x1}%`}));
    kids.push(h('b',{class:'rn-al '+c,style:`left:${(x1+x2)/2}%`},String(txt)));};
  const pair=(v,lo,hi,r,tag)=>{       /* the two distance arcs of a marker at v between lo and hi */
    const p=P(v),wr=done?(r===hi):null;
    arc('l',P(lo),p,v-lo,wr==null?null:!wr);arc('r',p,P(hi),hi-v,wr==null?null:wr);};
  if(a5){A5.forEach(v=>{const l=flo(v,10);pair(v,l,l+10,rnd(v,10));});
    const same=S.mv[0]===S.mv[1];
    [0,1].forEach(i=>{const m=document.querySelector(`.rn-mk[data-i="${i}"]`);if(m){place(m,S.mv[i],done&&S.mv[i]===6300&&S.ph==='done');m.classList.toggle('same',same);}});}
  else{
    const n=nT(),s=STEP[S.lv],r=rnd(n,s),lo=S.lo,hi=S.hi,v=done?n:S.m;
    pair(v,lo,hi,r);
    const m=document.querySelector('.rn-mk[data-i="0"]');if(m){place(m,S.m,S.ph==='done');
      m.setAttribute('aria-valuenow',S.m);m.setAttribute('aria-valuetext',cm(S.m));}
  }
  dyn.replaceChildren(...kids);
}
function place(m,v,ok){m.style.left=P(v)+'%';m.classList.toggle('ok',!!ok);m.querySelector('.rn-fl').textContent=cm(v);}


/* ---------- styles: common frame (top bar / stage / card / buttons / end screen) + the untouched stage internals ---------- */
Shell.css(`
:root{--rn-navy:#17325B;--rn-ink:#22262E;--rn-line:#D9DCE2;--rn-green:#1E8E4E;--rn-teal:#13768A;--rn-or:#BF5F0C;--rn-red:#C93A2B}
/* stage: the number line, tape, display and table - unchanged */
.rn-scene{font-size:1.06rem;line-height:1.45;font-weight:400}   /* what the stage inherited before: keep it exactly */
.rn-scene{flex:1;min-height:0;display:flex}
.rn-floor{position:relative;flex:1;min-width:0;border-radius:1.1rem;overflow:hidden;background-color:#B9AB98;background-size:cover;background-position:center;box-shadow:0 .6rem 1.6rem rgba(0,0,0,.3);display:flex;flex-direction:column;gap:.4rem;padding:.7rem .9rem .5rem}
/* digital measurement display */
.rn-dw{flex:none;align-self:center;width:min(100%,34rem);container-type:inline-size}
.rn-disp{position:relative;background:linear-gradient(#1A1F27,#0F1319);border:.3rem solid #2D333D;border-radius:.8rem;padding:.3rem .8rem .35rem;text-align:center;box-shadow:0 .35rem .8rem rgba(0,0,0,.45),inset 0 1px 0 rgba(255,255,255,.12)}
.rn-dl{font-size:max(12px,.85rem);font-weight:700;letter-spacing:.1em;text-transform:uppercase;color:#9AA6B8;line-height:1.2}
.rn-dn{font:800 clamp(1.3rem,9.5cqw,2.8rem)/1.1 'DejaVu Sans Mono','Courier New',monospace;color:#FFB000;text-shadow:0 0 .35em rgba(255,176,0,.55);white-space:nowrap}
.rn-dn.two{font-size:clamp(1rem,4.7cqw,1.9rem);display:flex;justify-content:center;gap:1.4em}
/* the line */
.rn-zone{flex:1;min-height:12.5rem;position:relative;container-type:size}
.rn-ln{position:absolute;top:0;bottom:0;left:var(--ins);right:var(--ins);--ins:max(3.6rem,7cqw);--tt:calc(6.4rem + (100cqh - 12.5rem)*.42);--ah:min(6.5rem,calc(3.2rem + (100cqh - 12.5rem)*.15))}
.rn-tape{position:absolute;left:-1.7rem;right:-1.7rem;top:var(--tt);height:2.2rem;border-radius:.3rem;background:linear-gradient(#F8E27A,#EBC53C 60%,#D6AB22);box-shadow:0 .35rem .6rem rgba(0,0,0,.4),inset 0 1px 0 rgba(255,255,255,.75),inset 0 -2px 0 rgba(0,0,0,.18)}
.rn-tk{position:absolute;left:1.7rem;right:1.7rem;top:0;bottom:0}
.rn-t{position:absolute;top:0;width:2px;margin-left:-1px;height:34%;background:#2A2A2A}
.rn-t.e{width:3px;margin-left:-1.5px;height:78%;background:var(--rn-navy)}
.rn-t.m{width:3px;margin-left:-1.5px;height:58%;background:var(--rn-or)}
.rn-tg{position:absolute;top:calc(var(--tt) + 2.2rem);margin-left:-.35rem;width:0;height:0;border:.35rem solid transparent;border-bottom:.55rem solid #FFB000;border-top:0;filter:drop-shadow(0 1px 1px rgba(0,0,0,.5));z-index:1}
.rn-ep{position:absolute;top:calc(var(--tt) + 2.2rem + .65rem);transform:translateX(-50%);display:flex;align-items:center;justify-content:center;min-width:max(44px,5.4rem);min-height:max(44px,2.9rem);padding:0 .6rem;border-radius:.8rem;background:#fff;border:3px solid var(--c,#999);color:var(--rn-navy);font-weight:800;font-size:1.3rem;box-shadow:0 .25rem 0 rgba(0,0,0,.18),0 .45rem .8rem rgba(0,0,0,.28);z-index:5;white-space:nowrap}
.rn-ep::before{content:'';position:absolute;left:50%;top:-.6rem;margin-left:-.45rem;border:.45rem solid transparent;border-bottom:.5rem solid var(--c,#999);border-top:0}
.rn-ep.l{--c:var(--rn-teal)}.rn-ep.r{--c:var(--rn-or)}.rn-ep.m{--c:var(--rn-navy)}
button.rn-ep:active{transform:translateX(-50%) translateY(3px)}
.rn-ep.bad{border-color:var(--rn-red);animation:rnshake .5s;background:#FBE9E5}
.rn-ep.win{background:var(--rn-green);border-color:var(--rn-green);color:#fff}.rn-ep.lose{opacity:.55}
button.rn-ep[disabled]{cursor:default}
@keyframes rnshake{20%{margin-left:-8px}40%{margin-left:8px}60%{margin-left:-5px}80%{margin-left:5px}}
.rn-mp{position:absolute;top:calc(var(--tt) + 2.2rem + .75rem);transform:translateX(-50%);font-weight:700;color:#4A3A12;background:rgba(255,255,255,.82);border-radius:.5rem;padding:.15rem .55rem;font-size:1.05rem;white-space:nowrap;box-shadow:0 .1rem .3rem rgba(0,0,0,.2)}
.rn-dyn{position:absolute;inset:0;z-index:3;pointer-events:none}
.rn-ar{position:absolute;top:calc(var(--tt) - var(--ah));height:var(--ah);border:.24rem solid var(--c);border-bottom:0;border-radius:50% 50% 0 0/100% 100% 0 0;box-sizing:border-box;filter:drop-shadow(0 1px 1px rgba(255,255,255,.6))}
.rn-ar.l,.rn-al.l{--c:var(--rn-teal)}.rn-ar.r,.rn-al.r{--c:var(--rn-or)}
.rn-ar.win,.rn-al.win{--c:var(--rn-green)}.rn-ar.win{border-width:.36rem}.rn-ar.lose,.rn-al.lose{opacity:.42}
.rn-al{position:absolute;top:calc(var(--tt) - var(--ah) - .85rem);transform:translateX(-50%);min-width:1.9rem;padding:.05rem .45rem;border-radius:.7rem;background:#fff;border:.2rem solid var(--c);color:var(--c);font-weight:900;font-size:1.2rem;line-height:1.25;text-align:center;box-shadow:0 .15rem .4rem rgba(0,0,0,.25);white-space:nowrap}
.rn-ar.hp{top:calc(var(--tt) - var(--ah)*.5);height:calc(var(--ah)*.5)}.rn-al.hp{top:calc(var(--tt) - var(--ah)*.5 - .85rem);font-size:1.05rem}
.rn-mk{position:absolute;top:var(--tt);width:0;height:0;z-index:2;outline:none}
.rn-st{position:absolute;left:-1.5px;width:3px;bottom:-1.1rem;height:calc(var(--ah) + 2rem);background:var(--rn-navy);border-radius:2px}
.rn-fl{position:absolute;bottom:calc(var(--ah) + .95rem);left:0;transform:translateX(-50%);background:var(--rn-navy);color:#fff;font-weight:800;font-size:1.2rem;line-height:1.3;padding:.15rem .7rem;border-radius:.6rem;white-space:nowrap;box-shadow:0 .2rem .5rem rgba(0,0,0,.4)}
.rn-kn{position:absolute;left:-.9rem;top:.2rem;width:1.8rem;height:1.8rem;border-radius:50%;background:radial-gradient(circle at 35% 30%,#fff 0,#FFC15A 38%,#E3891A 100%);border:.18rem solid #fff;box-shadow:0 .25rem .5rem rgba(0,0,0,.5)}
.rn-mk:focus-visible .rn-kn{outline:3px solid var(--rn-navy);outline-offset:3px}
.rn-mk.ok .rn-st,.rn-mk.ok .rn-fl{background:var(--rn-green)}
.rn-hit{position:absolute;left:-1.7rem;right:-1.7rem;top:calc(var(--tt) - 1rem);height:3.2rem;z-index:4;touch-action:none;cursor:ew-resize}.rn-hit.off{pointer-events:none}
.rn-mk.fl2 .rn-fl{transform:translateX(-90%)}.rn-mk.fr .rn-fl{transform:translateX(-10%)}
.rn-mk.same.fl2 .rn-fl{transform:translateX(-50%)}.rn-mk.same.fr .rn-fl{display:none}
@container (max-width:27rem){.rn-dn.two{flex-direction:column;align-items:center;gap:0}}
.rn-al.hp{min-width:0;padding:0 .22rem;border-width:.15rem}
@media (max-width:480px){.rn-ln{--ins:max(3.1rem,7cqw)}.rn-ep{min-width:max(44px,4.6rem);font-size:1.2rem}}
/* table */
.rn-tw{flex:1;min-height:0;display:grid;place-items:center}
.rn-tbl{border-collapse:separate;border-spacing:0;background:#fff;border-radius:1rem;box-shadow:0 .5rem 1.4rem rgba(0,0,0,.35);overflow:hidden;width:min(100%,58rem);table-layout:fixed}
.rn-tbl th,.rn-tbl td{padding:.15rem .4rem;text-align:center;border-bottom:2px solid #E4E7EC;font-weight:800;font-size:1.25rem}
.rn-tbl thead th{background:var(--rn-navy);color:#fff;font-size:1.05rem;font-weight:700;border-bottom:1px solid rgba(255,255,255,.25)}
.rn-tbl tbody th{color:var(--rn-navy);font-size:1.3rem;background:#F3F4F6}
.rn-tbl tbody tr:last-child th,.rn-tbl tbody tr:last-child td{border-bottom:0}
.rn-ci{box-sizing:border-box;width:100%;max-width:6rem;min-width:max(44px,3.4rem);min-height:max(44px,3rem);padding:0 .3rem;border:3px dashed #8FA9D4;border-radius:.7rem;background:#EEF3FB;color:var(--rn-navy);font:900 1.3rem/1 inherit;text-align:center;user-select:text;-webkit-user-select:text;outline:none}
.rn-ci::placeholder{color:#8FA9D4}
.rn-ci:focus,.rn-ci.on{border-style:solid;border-color:var(--rn-navy);background:#fff;box-shadow:0 0 0 3px rgba(23,50,91,.18)}
.rn-ci.bad{border-style:solid;border-color:var(--rn-red);background:#FBE9E5;color:#8C2418;animation:shake .3s}
.rn-cv{color:var(--rn-green);font-size:1.35rem;font-weight:900;display:inline-flex;align-items:center;justify-content:center;min-height:max(44px,3rem)}.rn-cv.pop{animation:rnpop .5s 2}
@keyframes rnpop{50%{transform:scale(1.25)}}
.rn-scene{min-height:20rem}
@media (max-height:600px){.rn-scene{min-height:17rem}.rn-floor{padding:.4rem .6rem .3rem;gap:.25rem}.rn-zone{min-height:11rem}}

:root{--fs:clamp(14px,min(3.56vh,2vw),64px);--navy:#17325B;--navy-d:#0C1D38;--ink:#22262E;--grey:#5E6878;--line:#D9DCE2;--bg:#E9EBEF;--card:#fff;--soft:#EEF3FB;--soft-b:#C9D6EC;
  --green:#1E8E4E;--green-d:#136B38;--green-bg:#E6F4EA;--red:#C93A2B;--red-d:#8C2418;--red-bg:#FBE9E5;--amber:#E39A12}
body{font-family:'Segoe UI','Helvetica Neue',Arial,'Noto Sans Devanagari','Noto Sans Gujarati',system-ui,sans-serif;color:var(--ink);background:var(--bg);line-height:1.3;font-weight:700}
.app{position:fixed;inset:0;display:flex;flex-direction:column;background:var(--bg);user-select:none;-webkit-user-select:none}
.app button{font-family:inherit;cursor:pointer}

/* top bar: Title . Question . Language . Restart */
.top{flex:none;display:flex;flex-wrap:wrap;align-items:center;gap:.2rem .7rem;min-height:3.4rem;padding:.35rem .9rem;background:var(--card);border-bottom:3px solid var(--line)}
.ttl{flex:0 1 auto;min-width:3rem;font-size:1.4rem;font-weight:800;color:var(--navy);white-space:nowrap;overflow:hidden;text-overflow:ellipsis}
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
.card>*{flex:none}
.card{container:card/inline-size;flex:none;align-self:center;width:min(100%,64rem);min-width:0;background:var(--card);border-radius:1.1rem;box-shadow:0 .25rem .9rem rgba(0,0,0,.12);padding:.55rem .9rem;display:flex;flex-direction:column;gap:.45rem}
.fbk{--fbl:1;display:flex;align-items:center;gap:.6rem;min-height:calc(var(--fbl)*1.3em + .8rem + 4px);padding:.3rem .7rem;border:2px solid transparent;border-radius:.8rem;font-size:calc(var(--fs)*1);font-weight:700;line-height:1.3}
.fbk .ic{flex:none;width:1.5rem;height:1.5rem;border-radius:50%;display:grid;place-items:center;color:#fff;font-size:calc(var(--fs)*.95);font-weight:800}
.fbk:empty{background:#F3F5F8}
.fbk.info{background:var(--soft);border-color:var(--soft-b);color:var(--navy)}.fbk.info .ic{background:var(--navy)}
.fbk.ok{background:var(--green-bg);border-color:var(--green);color:var(--green-d)}.fbk.ok .ic{background:var(--green)}
.fbk.no{background:var(--red-bg);border-color:var(--red);color:var(--red-d)}.fbk.no .ic{background:var(--red)}
.fbk.shake{animation:shake .3s}
.row{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem 1rem;margin-bottom:4px;min-height:44px}
.grp{display:flex;flex-wrap:wrap;justify-content:center;align-items:center;gap:.45rem}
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

/* buttons: only these three (+ the choice states) */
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
.btn .sh{display:none}
@container card (max-width:34rem){.btn .lg{display:none}.btn .sh{display:inline}}

/* end screen */
.work.end{align-items:center;justify-content:center}
.endc{width:min(100%,760px);max-height:100%;overflow-x:hidden;overflow-y:auto;background:var(--card);border-radius:1.4rem;padding:1.2rem 1.5rem;box-shadow:0 .25rem .9rem rgba(0,0,0,.12);display:flex;flex-direction:column;align-items:center;gap:.7rem;text-align:center}
.endc h2{margin:0;font-size:calc(var(--fs)*1.8);font-weight:800;color:var(--navy)}
.rc{margin:0;padding:0;list-style:none;display:grid;gap:.3rem;font-size:calc(var(--fs)*1.1);font-weight:700;color:var(--ink)}
.tt{width:100%;display:flex;flex-direction:column;gap:.2rem;background:#FFF4D6;border:2px dashed var(--amber);border-radius:1rem;padding:.7rem 1rem;font-size:calc(var(--fs)*1.1);font-weight:700;color:var(--ink)}
.tt b{font-weight:800;color:var(--navy)}

/* fit on every screen */
@media (max-width:700px){.ttl{display:none}.rst .lb{display:none}.rst{padding:0}.top{padding:.3rem .5rem;gap:.3rem .5rem}}
@media (max-width:900px) and (min-height:521px){.top .ask{order:3;flex-basis:100%;font-size:calc(var(--fs)*1.3)}}
@media (max-height:520px) and (max-width:820px){.ttl{display:none}}
@media (max-aspect-ratio:1/1) and (min-height:521px){.card{max-height:50%;overflow-x:hidden;overflow-y:auto}}
@media (max-height:520px){.rst .lb{display:none}.rst{padding:0}.top{min-height:3rem;padding:.15rem .6rem;border-bottom-width:2px}.work{padding:.4rem .6rem .5rem;gap:.5rem}.top{flex-wrap:nowrap}.top .ask{order:0;flex:1 1 0;justify-content:flex-start;text-align:left;font-size:calc(var(--fs)*1.2)}}
@media (max-height:520px) and (min-width:560px){
  .work{flex-direction:row}
  .rn-scene{flex:1.3 1 0;min-width:0}
  .card{flex:1 1 0;align-self:stretch;width:auto;overflow-x:hidden;overflow-y:auto}
  .card>:first-child{margin-top:auto}.bar{margin-bottom:auto}.dot.g2{margin-left:0}
  .grp{justify-content:flex-start}.row{justify-content:flex-start}.bar .row{justify-content:flex-start}
}
@media (prefers-reduced-motion:reduce){.fbk.shake{animation:none}.btn{transition:none}}
/* ch1 question bar: no tool name */
.ttl{display:none}
/* A1 (2026-11-23, user): the top-bar controls (language pill, sound, Restart) use SMALL text. Frame value: calc(var(--fs)*1); icon calc(var(--fs)*1.2).
   12px on a phone, ~17.8px at 1366x768, ~25px on the smartboard. Hit areas stay >= 44px; order, labels and behaviour are unchanged. */
.lang button,.rst{font-size:max(12px,calc(var(--fs)*.65))}
.rst .ic{font-size:max(14px,calc(var(--fs)*.9))}
`);

load(0);
window.RNL={S,hint,go:load,rnd,STEP,ACT,TB,A5,setM,answer,answer5,selCell,checkCell,pickLevel,isDone,restart,render};

  // ---- end of the page's script ----

  const __api = {
    // press the page's own language pill (data-k="lhi"): each tool's handler also refreshes its message / hint, which S.lang alone would not
    setLang(l: Lang) {
      if (!S || S.lang === l) return;
      const b = __vapp.querySelector('[data-k="l' + l + '"]') as HTMLElement | null;
      if (b) b.click(); else { S.lang = l; render(); }
    },
    getState() { return { lang: S.lang, finished: __fired }; },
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
  __post({ type: 'ready', toolId: TOOL_ID, toolKey: 'rounding_number_line' });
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
