// @ts-nocheck  -- the engine below is the HTML's own plain-JS script, run unchanged; it is not typed.
import React, { useEffect, useRef } from 'react';
// Only react / framer-motion / lucide-react may be pulled in; effects use useEffect only (the live CV compiler has no layout-effect hook).
// Port of ops/share/thahimeena_new_tools/ch1/class5_ch1_digit_swap_challenge.html ("Digit Swap Challenge", slot M2.S14.T14.C55.2D1).
// SAME markup, SAME CSS, SAME script: boot() runs the page's engine inside the component's own box. Forced differences, nothing else:
//   - a component has no window of its own: rem / vh / vw / @media are read from the MOUNT BOX (--rem --vh --vw, @container vroot);
//   - the page's document / location / timers are small stand-ins, so two tools never share a DOM and unmounting stops everything;
//   - props.lang drives the page's own language switch (S.lang), which stays visible exactly as in the page.

const TOOL_ID = 'M2.S14.T14.C55.2D1';
const DONE_ID = TOOL_ID + '.DONE';

const IMG={"mb_board":"data:image/webp;base64,UklGRhwPAABXRUJQVlA4IBAPAABQEAGdASoABdsCPpVKok0lp6cioHS4gPASiWlu6r9nVfELJ/p0/q7WCfVB93G68E//6jb/c+dPEBIjogUGM7xWZmL0zvFZmZKFvVTvFZmYvTO8VnCdDpRjO8VmZi9KJ9vxfhc2fb8VmZjgKNGNqiw6U+Skv9QY0OqszMXpnglvxWH53mDC5xsnWYGYTO8wYXOM2MvVvW8VnfwKV1mZjG1QniszQcgUIjsBiHhvVPhIPaOiq/B/Q2l5EB2emiNC3fNcvhku9F2/Kp6oEWcJ3/1O8VmZXajjsHElaUclElbw4GpcfR1yQkax93d+4eXRePvQpDmJ8Kme3fJB177g8gqweQe4PIPcxkQ5tOAOwMgE7Bu1hFKMZ3VFVVm+7LYO0UJk52hgVc4YawukWKeEBjHEPnY1u2YL8ZHBL3iKrMXxclx7g8g9wdfHYR5B7kjtxBMQEldv0feW++qao2SQkk4sT0Utu/bugUyYSUgrQB4q0WjguQPOnIQZDO56eBO2Xk5O9R0lJU73hcNS7aQ7QBPsyF7w7cCmdOS6yUv4mo7EJd4zL3WmQ0krpnUKHlJskyeTqStxQzbQucbJ1mZi9RZmlGM7xWZmLfKv9nFaNZfTRDNKLdU84zM0EYyUDGa8WIIMLnGR27pneKzNByBQYzvFaHdtNKMZ4A8LUvA+cHkyuxWGJvKeUWk65aeZmLeszMXpnglvxWZmL0zvFYfliZ7rvm6EuwFziaucffGbcxf9MYzSDClEInmZi9UaH0szMXpneNfSUo6AZJ1TntO8Lemylqooce0mlzTN+L8L3qWKttp3mDC5xmlGM7xWZmL5AZ11demWzvFglPiTeyjHlRYy1J8QTzPuiEoMZ3iszMXpneK0ZI1vKBcyrqtTQw6eZmLesMTeEJt+jkGnClGM7xWH53iszMXpSYFBjPETBoKzRNEM0oxndTntl5LKW44jOG9BeJb8VmZi3rMzF6Z3itup3VN4A1lNJcOgVgyOdC9/Ghji9MsTYncKlZeGxGi9UaL0zvFZmZKFZmYvTO8VoJz6a6lFpuPmw6UYzvFZf8pK1UM6t2tH608Et+KzMxemd4rMzF6Z3iszMXrPukJRv8yuxWZmH07CdfIYl71SpnUSbNKMZ+mb8VmZi9M7xWZmL0z0c7rx5ETzNLqWSYCKiyylrWFxYfrEEaL0zxEszMXpneKzMxemWilGM8Fc1pMLnNu2ZtdPOdJt6fLhPz7T9M34rOG82Ts7XL2neKzMxemd4rNLJXRTWzWZi9KS8ISuZZS9p44sP1iCNF6Z3iszpYpOszMXpneKzMxfAQ1onRbBx253LN3N6/BQWUtubv4/WlqJ1mZi9M78/ByBQYzvrE7xWZmL01t85xQ50sy7tM34WJvi7NZjomSM0/SlGM7xWZ90QKDGd4rMzF5ciBnfDVv0RvClV0oxQWaifiDhgKgXqjRemeJcv0gI3zvFZmYvTO8VmZi+QGYV6Z3imcMvaV1UmqmX2SvTLRSjGd4rQhXp5WaPdsmrwUoxnjlZms3jxg9WG8iBQYzplk5uD9My8tHe+07xWZmL0zvKPjhJhC34rD87xXAQSPOMilE6zMxblHEh6Zq7L9BZe07xWZmL0zvFZmmHpneg/YUpDY9159p4mHRAoMUSJvqnDHqZ6NF6ksgnmXUH8+35LLqd6E/y1J2/FX+KxpH0lNFKMZ3isv/OUaCsEqDkyRmlGMtHlqaIJ5mYvTQZg6KjP8UD+z3AqZoFmZi9M7xWGPc/XjbvRm58vadOc9PQTi9M7xWZpiwu69pBnDKeK/uPpZmYvTO8LbhVu1zJneKzMxemWilGM6c56eZmL03+K0TMW0xLv18a5tGM7xWZmL0oLKXUlxJgUGM7xWZmL0zvFMBZmYvTO9EyKRHaLv4GTJMv8zF6Z3iszPiTt6kDyZXiW/FZmYvTO8VmZi9M7xWZmfKYE5b9B5NyjK6zMxemd4uu8XpO8Jhc41Fxc4zM1MasVmZi9M7xWZmfTWmElgA8NW/FZmYvTO8qVmw8SisQRovTO8VmZjM0p8lECgxqh0oxneNH44aCfnNCv+kT7fisQK/a1InfheEd4rMzF6Z3iuWnmZh9LMzer0zvFZmfFFvM/1LEr8VmZ8UhDI7d0pUwpKAxSCs/I+TAvkzF6Z3iszMXpneKxMXZUe5U+TazFCa/vzgVQEMzNS35LLqd419JSwt1IJ7dpZBuqnh+d4rM0Jn4Om+LzNyVE5OM0h1Mtk6neKw/OokkKpgGdvxWZmL0zqFD2loFB/QqOKQhmlIjUsG0Zpzk/twUWSwKqoBraNGbKQbcw7Kj+XIESk5qjy9IHhqBl8tBaS0lpBEoiljpRXLC5iwbcw7Kj+XMNuYtWC5irUYSXxt1gWPqwAXm5AgUGM7xWZ4EXbjscAFNzcGmgJtKL4MIjoHflvnfqweQe4PeYPjXeZgygZB6PxDSDHK9kEl4bhnhvDcMeANGfxMDMub++qbvu+768zBlYYBWDbI0mu8zBlAyEuPcHkI+Vc13mYMqPdCLA0jV/MgbqRdiZE71NJ0hJud7plopQGAlZ1Rj3MSvxLC78wzDMK/R6dBVmRmSDiPbMkHEcRxHEVZkZkFr2q9zMtGQVZke5mQWveI7wFo9Og7w5Jke57nue6ZHue57oPaMfBHoUqM9lw6tv0gQmm2ndTw44fWfca4ob3OcpvEnuTPzSb0eGoiJT+TW4pR2jGFzhol3o1dGMcSthuQrAh4eS6eJkb0MpFuv+p3VU6gKkXwAWo3fuv6R5pmONi1XwMdzhwJNVOkdG72qri96lilGM7xWZmHzflg8mg5AoMZ3hbEhWH6w3QMLnGaUYzvFZf+6IFBjg75yR0QEQMBLb9RaC4quXtO8VmZi9M8Et0bPMxt+C8soLL2lopRjO8L/YAAA/vlDe/y/d1YFl95LzkK0L4EK0xnFNSYfi1vSh1+HMRwVfkGh+zSRndbbr+fC8kO3leK3pxGM8GCe9StDBixQgiTMCqF2onooYepsdGw49Y7yeTCIL3udxeL8UKr3E/Qvx/H6bgu2amdGBFg/hYtcgleunFtaLKXqUxeRxO1/OwgzWlVAj5w4B3wQQ5w5aLG7hL/cf/uXtALgo8FBC+2MCSygxHwa6vMG65sS1sOoo1RqoSEjMS5HkNtQt115sUJDwlhQwMDDxIYbW/QxAsgqcs7ehmlVs8c5CJPJdvEyXBTd3cIxWJX5k2wgKVPq9H5vvQLphUciGv/yWXXZ1dffhdCdLy+2X9pugKJAEGGumeYaJADcNqeRH3FcZqwoEcUE9A2UVHq4BjxuWb9VwZzgZt+fltTDjEqWAu6T1jhDYC6VwjQwJKBGLbYt+vNwpzOsX+lbcwlKRfvhmQg8pCTZysfH2+n6YzsBelvcuw2GZ3b0L/jk9Jd5QyVM+cG0qhyvp0fs0v0foUYCi0Pq1qG0GeMz6NH0HayQDS6Lw0BW0oXk2pxzTYDYBGFfrjGtxOwM1bqWW3A++BfXbFGYrH9KH4DHNT/XgSPYYf3e0gma3plhEYr13CFtgDtFKRB5NtUaB99Pc2wbtxZrByJLLNwkIAAydKiEXPTnwRE7sAurcwNMZAUgfjBzAAwKABR94DwOwPcidnTUIMGRexsSNfmXTvVZ8ootiKqoRzwIXuEmgNi5MpHlXd8g/lMCPRQ+CZhorh+ZLQZpYIVEeCsk37H4GgTfyA3UhBtyZjIgicWb8NVjg/BtgAT7d4kiwCQFRTJ3wHv6t841Y8w9ErdhWZYmmvk/acBEr1GVD6HcaYMbazaDcEQ4gVMHpL+EH4ZMgvIAAAivBClObDI9OUVU/CWRh50hrLC+glRJFf6I+mzXgg+dk8SoV8ODIM1OJ4v0QyYDp6owv9wWxBsaHjoIfBau6EIINKNCoAM8ygBKzLq4cLUhGpC5G1/lGH0g0OUqTLSS3mvH5VbNprC6q6aMkoWB1sxQUqGg5GHMbpSJJkxXmNiMbckEGaal/QQJQufAnBA54qwAAACgCfOaFoqCMRTCEUylMPRKylQNBIFHpmq6ZQbZnCFkMS++Y0xD2BMdsQ8vsNc2Z0aTT2IK3YHxYBsgoLvalxQjii9Ot4EbyWmpAKCIkVy2ypGr7u4Q4/ZzAuhBHKqbOsYQTD/McCZZLsAGiLCsObNjZWT4HSfL6+0PMkAmBAPoaPwkHchG6uYMawudRav6sLggvnAzOfCgwCqMbkonPXLZLi/2RYinRCbBSYI+XI1IkHEAAAIfAKg4QzAeyTPCjBv6EhoCdIeu9LBQA9Q8343i3b2RwOdUJaGxW+Pu71jpUsr6v3QAWCLgrBoXOkIYYX4hLSV4Bhk3EI9hngCXBMksmChQ8hyQrUqGeL6+Suwndu8uIF03pWQq9fH3lyHFrw0zKoKTnYnIYLAlsTN3t+Ms4YF4lT3CjjFHHYJ2xKADPStC2AxvoIYKQrCkJA/oZHC2gZsDg8nKgMU4dQCw5X6/00vhB6kxm9DGxk0jdd83sI1f1aw+fVVFQ0p3MOviWXkq2H0/Nfwf4774YXxmfJAxvNOrRx+meMgQ1hNCi2pICXNjwEmhoblgR71tQhm1gD4MtYBQcgzP8htGl0zebBx1cZ9IbKW2db+aWpEMBRTYR/BxmrLBO/VRVXi8PzhpBbeHwPjW2o1a52MVpTm/wVrLj2s4fG5BfIoYL/2O3a+kLhFhikwb2/cRpDZ1Ic96o9RgiSqJpNSgf7nGyuLqWqio0WGllxK6QDAP0UNmvqqqImiD6O9mPd3dCCF7XRPkIkre66uk8kmKWCV8Z1Ai/1x+mjM9c5vWjHk4NyEhvB7sv1ByBfWsGUFfYYMssYwUWAnFlTt2gW8JOh4QHX332qRNUS6i+6AxBzPUFzaVQ0zJ7bxFBCc2vhDh3mQoroEUvAN0G/+JtMsgYBnNOeJVMVvBQCQJjZEt1mxHKFrfufLdD9s/XoEUxFhadH2hUz9VNVeQZPhyj460P1v7vnyxyPWiqXzBOQ6HfbIOfLVhQ/6/m3M/1/lkLoCU/ql6da2SMBpo2Ya5MWdhJSMMfElWJbgvY/F+qXDTahbPJLpaAar4/tOLUVRUNjQHsAKmyNT8vkGCmCHW++0xSAQoABQ6MAAAAfXxcgYgAq9zqRdQAAAA"};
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

//@title Digit Swap Challenge
//@images mb_board
/* Digit Swap Challenge — interchanging two digits of a number and seeing what happens to the place values.
   Pick two magnetic tiles -> guess (bigger / smaller / same) -> Exchange (tiles arc past each other) -> Original vs New number,
   the two digits in colour with old and new values, and the change. Seven free-play choosers (activities 1-4 + 3 challenges):
   each loads a starting number and goal line(s) that turn green when the current number meets them. Nothing is a fixed-answer quiz. */
const L=(en,hi,gu)=>({en,hi,gu});
const M=[10000,1000,100,10,1];
const CA='#6D45C9',CB='#B85F00';           /* tile A (picked first) / tile B (picked second) */
const PL=[L('TTh','द.ह.','દ.હ.'),L('Th','ह.','હ.'),L('H','सै.','સો'),L('T','द.','દ.'),L('O','इ.','એ.')];
const U={
  title:L('Digit Swap Challenge','अंक अदला-बदली चुनौती','અંક અદલાબદલી પડકાર'),
  chooser:L('Choose an activity','गतिविधि चुनें','પ્રવૃત્તિ પસંદ કરો'),
  act:L('Activity','गतिविधि','પ્રવૃત્તિ'),chal:L('Challenge','चुनौती','પડકાર'),
  guess:L('Guess:','अनुमान:','અંદાજ:'),pb:L('Bigger','बड़ी','મોટી'),ps:L('Smaller','छोटी','નાની'),pz:L('Same','वही','સરખી'),
  ex:L('Exchange','अदला-बदली','અદલાબદલી'),next:L('Next →','आगे →','આગળ →'),undo:L('Undo','वापस','પાછું'),reset:L('Reset','दोबारा','ફરી'),restart:L('Start again','फिर से शुरू करें','ફરી શરૂ કરો'),
  orig:L('Original Number','मूल संख्या','મૂળ સંખ્યા'),nw:L('New Number','नई संख्या','નવી સંખ્યા'),
  wait:L('Waiting for your exchange','आपकी अदला-बदली की प्रतीक्षा','તમારી અદલાબદલીની રાહ'),
  chg:L('Change','बदलाव','ફેરફાર'),nochg:L('No change','कोई बदलाव नहीं','કોઈ ફેરફાર નહીં'),
  gok:L('Your guess: {g} — it matched.','आपका अनुमान: {g} — मेल खाया।','તમારો અંદાજ: {g} — મેળ ખાધો.'),
  gno:L('Your guess: {g} — it did not match.','आपका अनुमान: {g} — मेल नहीं खाया।','તમારો અંદાજ: {g} — મેળ ન ખાધો.'),
  why:L('Both tiles are {d}, so one gains what the other loses.','दोनों टाइलें {d} हैं, इसलिए एक जितना पाता है दूसरा उतना खोता है।','બંને ટાઇલ {d} છે, તેથી એક જેટલું મેળવે છે બીજું એટલું ગુમાવે છે.'),
  lead0:L('A 0 at the front adds nothing: {n} is just {m}.','सबसे आगे का 0 कुछ नहीं जोड़ता: {n} असल में {m} है।','સૌથી આગળનો 0 કંઈ ઉમેરતો નથી: {n} એટલે {m}.'),
  i0:L('Tap two tiles to exchange them.','दो टाइल छुएँ और उनकी अदला-बदली करें।','બે ટાઇલ અડો અને તેમની અદલાબદલી કરો.'),
  i1:L('Tap one more tile.','एक और टाइल छुएँ।','એક વધુ ટાઇલ અડો.'),
  i2:L('Will the new number be bigger, smaller or the same? Pick one.','क्या नई संख्या बड़ी, छोटी या वही होगी? एक चुनें।','નવી સંખ્યા મોટી, નાની કે સરખી થશે? એક પસંદ કરો.'),
  i3:L('Now press Exchange.','अब अदला-बदली दबाएँ।','હવે અદલાબદલી દબાવો.'),
  i4:L('Watch the tiles swap…','टाइलों को बदलते देखें…','ટાઇલ્સને બદલાતી જુઓ…'),
  once:L('That took more than one exchange. Press Reset and try with just one.','इसमें एक से ज़्यादा अदला-बदली लगी। दोबारा दबाएँ और सिर्फ़ एक से करें।','આમાં એક કરતાં વધુ અદલાબદલી થઈ. ફરી દબાવો અને ફક્ત એકથી કરો.'),
  i5:L('Try another exchange, or press Undo.','दूसरी अदला-बदली करें, या वापस दबाएँ।','બીજી અદલાબદલી કરો, અથવા પાછું દબાવો.'),
  hint:L('Hint','संकेत','સંકેત'),hn:L('Hint {i} of {n}: ','संकेत {i}/{n}: ','સંકેત {i}/{n}: '),
  hdone:L('You have finished this activity. Try another one!','आपने यह गतिविधि पूरी कर ली है। दूसरी आज़माएँ!','તમે આ પ્રવૃત્તિ પૂરી કરી લીધી છે. બીજી અજમાવો!'),
  hp1:L('Find the two digits named in the goal. Which place is each one in?','लक्ष्य में बताए दोनों अंक खोजें। हर अंक किस स्थान पर है?','લક્ષ્યમાં કહેલા બંને અંક શોધો. દરેક અંક કયા સ્થાને છે?'),
  hp2:L('Tap one of those tiles, then tap the other. Guess, then press Exchange.','उनमें से एक टाइल छुएँ, फिर दूसरी छुएँ। अनुमान लगाएँ, फिर अदला-बदली दबाएँ।','તેમાંથી એક ટાઇલ અડો, પછી બીજી અડો. અંદાજ લગાવો, પછી અદલાબદલી દબાવો.'),
  hs1:L('Look for two tiles that show the same digit.','ऐसी दो टाइलें खोजें जिन पर एक ही अंक है।','એવી બે ટાઇલ શોધો જેના પર એક જ અંક હોય.'),
  hs2:L('Exchange them. Then compare the Original and New number boxes. What changed?','उनकी अदला-बदली करें। फिर मूल और नई संख्या के बॉक्स की तुलना करें। क्या बदला?','તેમની અદલાબદલી કરો. પછી મૂળ અને નવી સંખ્યાના બોક્સની સરખામણી કરો. શું બદલાયું?'),
  hm1:L('Say the number you want to make. Compare it with the tiles. Which two digits are in the wrong places?','जो संख्या बनानी है उसे बोलें। टाइलों से मिलाएँ। कौन-से दो अंक गलत स्थान पर हैं?','જે સંખ્યા બનાવવી છે તે બોલો. ટાઇલ સાથે સરખાવો. કયા બે અંક ખોટા સ્થાને છે?'),
  hm2:L('Tap those two tiles, guess, then press Exchange. Check the New number.','वे दोनों टाइलें छुएँ, अनुमान लगाएँ, फिर अदला-बदली दबाएँ। नई संख्या जाँचें।','તે બંને ટાઇલ અડો, અંદાજ લગાવો, પછી અદલાબદલી દબાવો. નવી સંખ્યા તપાસો.'),
  hb1:L('The biggest number has the biggest digit in the biggest place. Which place is the biggest?','सबसे बड़ी संख्या में सबसे बड़ा अंक सबसे बड़े स्थान पर होता है। सबसे बड़ा स्थान कौन-सा है?','સૌથી મોટી સંખ્યામાં સૌથી મોટો અંક સૌથી મોટા સ્થાને હોય છે. સૌથી મોટું સ્થાન કયું છે?'),
  hb2:L('Look at the tile in that place. Is there a bigger digit anywhere else on the board?','उस स्थान की टाइल देखें। क्या बोर्ड पर कहीं और उससे बड़ा अंक है?','તે સ્થાનની ટાઇલ જુઓ. શું બોર્ડ પર બીજે ક્યાંક તેનાથી મોટો અંક છે?'),
  hb3:L('Not sure? Try one exchange and read the Change line. If the number grew, try another to beat it.','पक्का नहीं? एक अदला-बदली करके बदलाव वाली पंक्ति पढ़ें। संख्या बढ़ी हो तो उसे हराने के लिए दूसरी आज़माएँ।','ખાતરી નથી? એક અદલાબદલી કરી ફેરફારવાળી લીટી વાંચો. સંખ્યા વધી હોય તો તેને હરાવવા બીજી અજમાવો.'),
  hl1:L('The smallest number has the smallest digit in the biggest place. Which place is the biggest?','सबसे छोटी संख्या में सबसे छोटा अंक सबसे बड़े स्थान पर होता है। सबसे बड़ा स्थान कौन-सा है?','સૌથી નાની સંખ્યામાં સૌથી નાનો અંક સૌથી મોટા સ્થાને હોય છે. સૌથી મોટું સ્થાન કયું છે?'),
  hl2:L('Look at the tile in that place. Is there a smaller digit anywhere else on the board?','उस स्थान की टाइल देखें। क्या बोर्ड पर कहीं और उससे छोटा अंक है?','તે સ્થાનની ટાઇલ જુઓ. શું બોર્ડ પર બીજે ક્યાંક તેનાથી નાનો અંક છે?'),
  hl3:L('Not sure? Try one exchange and read the Change line. If the number shrank, try another to beat it.','पक्का नहीं? एक अदला-बदली करके बदलाव वाली पंक्ति पढ़ें। संख्या घटी हो तो उसे हराने के लिए दूसरी आज़माएँ।','ખાતરી નથી? એક અદલાબદલી કરી ફેરફારવાળી લીટી વાંચો. સંખ્યા ઘટી હોય તો તેને હરાવવા બીજી અજમાવો.'),
  hr1:L('Read both limits in the goal. The number must land between them.','लक्ष्य की दोनों सीमाएँ पढ़ें। संख्या उनके बीच आनी चाहिए।','લક્ષ્યની બંને મર્યાદા વાંચો. સંખ્યા તેમની વચ્ચે આવવી જોઈએ.'),
  hr2:L('Which places decide if it is inside the limits? Start with the biggest places.','कौन-से स्थान तय करते हैं कि संख्या सीमाओं के भीतर है? सबसे बड़े स्थानों से शुरू करें।','કયા સ્થાન નક્કી કરે છે કે સંખ્યા મર્યાદામાં છે? સૌથી મોટા સ્થાનોથી શરૂ કરો.'),
  hr3:L('Try one exchange and read the Change line. Are you getting closer to the range?','एक अदला-बदली करके बदलाव वाली पंक्ति पढ़ें। क्या आप सीमा के पास पहुँच रहे हैं?','એક અદલાબદલી કરી ફેરફારવાળી લીટી વાંચો. શું તમે મર્યાદાની નજીક પહોંચી રહ્યા છો?'),
  hg1:L('Read the number in the goal. To be greater than it, which place matters most?','लक्ष्य की संख्या पढ़ें। उससे बड़ा होने के लिए कौन-सा स्थान सबसे ज़रूरी है?','લક્ષ્યની સંખ્યા વાંચો. તેનાથી મોટી થવા માટે કયું સ્થાન સૌથી મહત્ત્વનું છે?'),
  hg2:L('Is there a digit on the board big enough to move into that place?','क्या बोर्ड पर कोई अंक इतना बड़ा है कि उस स्थान पर जा सके?','શું બોર્ડ પર કોઈ અંક એટલો મોટો છે કે તે સ્થાને જઈ શકે?'),
  hg3:L('Try one exchange and read the Change line. Did the number go past the limit?','एक अदला-बदली करके बदलाव वाली पंक्ति पढ़ें। क्या संख्या सीमा से आगे निकल गई?','એક અદલાબદલી કરી ફેરફારવાળી લીટી વાંચો. શું સંખ્યા મર્યાદાથી આગળ નીકળી?'),
  snd:L('Sound','आवाज़','અવાજ'),sndOn:L('Sound on','आवाज़ चालू','અવાજ ચાલુ'),sndOff:L('Sound off','आवाज़ बंद','અવાજ બંધ'),
  lng:L('Language','भाषा','ભાષા'),rs:L('Restart','फिर से शुरू','ફરી શરૂ'),fin:L('Finish','पूरा करें','પૂર્ણ કરો'),well:L('Well done!','शाबाश!','શાબાશ!'),
  r1:L('Exchanging two digits changes what each digit is worth.','दो अंकों की अदला-बदली से हर अंक का मान बदल जाता है।','બે અંકની અદલાબદલીથી દરેક અંકની કિંમત બદલાય છે.'),
  r2:L('The bigger digit in the bigger place makes a bigger number.','बड़ा अंक बड़े स्थान पर हो तो संख्या बड़ी बनती है।','મોટો અંક મોટા સ્થાને હોય તો સંખ્યા મોટી બને છે.'),
  r3:L('Exchanging two same digits changes nothing.','दो एक जैसे अंकों की अदला-बदली से कुछ नहीं बदलता।','બે સરખા અંકોની અદલાબદલીથી કંઈ બદલાતું નથી.'),
  think:L('Think and talk','सोचें और बात करें','વિચારો અને વાત કરો'),
  thinkq:L('Pick any 5-digit number. Which one exchange makes it the biggest? Why does that work?','कोई भी 5 अंकों की संख्या चुनें। कौन-सी एक अदला-बदली उसे सबसे बड़ी बनाती है? ऐसा क्यों होता है?','કોઈ પણ 5 અંકની સંખ્યા પસંદ કરો. કઈ એક અદલાબદલી તેને સૌથી મોટી બનાવે છે? એવું કેમ થાય છે?')
};
const G={
  a1:L('Exchange 2 and 6 to make 6,214','2 और 6 की अदला-बदली करके 6,214 बनाएँ','2 અને 6 ની અદલાબદલી કરીને 6,214 બનાવો'),
  a2a:L('Exchange the two 5s. What happens?','दोनों 5 की अदला-बदली करें। क्या होता है?','બંને 5 ની અદલાબદલી કરો. શું થાય છે?'),
  a2b:L('Exchange 4 with the first 5 to make 5,452','4 और पहले 5 की अदला-बदली करके 5,452 बनाएँ','4 અને પહેલા 5 ની અદલાબદલી કરીને 5,452 બનાવો'),
  big:L('Make the biggest number with one exchange','एक अदला-बदली से सबसे बड़ी संख्या बनाएँ','એક અદલાબદલીથી સૌથી મોટી સંખ્યા બનાવો'),
  small:L('Make the smallest number with one exchange','एक अदला-बदली से सबसे छोटी संख्या बनाएँ','એક અદલાબદલીથી સૌથી નાની સંખ્યા બનાવો'),
  a4:L('Between 25,000 and 30,000 in one exchange','25,000 और 30,000 के बीच, एक अदला-बदली में','25,000 અને 30,000 વચ્ચે, એક અદલાબદલીમાં'),
  c1:L('Greater than 5,500 in one exchange','5,500 से बड़ी, एक अदला-बदली में','5,500 કરતાં મોટી, એક અદલાબદલીમાં'),
  c2a:L('Between 11,000 and 15,000 in one exchange','11,000 और 15,000 के बीच, एक अदला-बदली में','11,000 અને 15,000 વચ્ચે, એક અદલાબદલીમાં'),
  c2b:L('Then greater than 35,000 in one exchange','फिर 35,000 से बड़ी, एक अदला-बदली में','પછી 35,000 કરતાં મોટી, એક અદલાબદલીમાં')
};

/* ---------- numbers: a number is 5 slots (TTh..O); a 4-digit number leaves slot 0 empty (null) ---------- */
const startArr=s=>{const d=s.split('').map(Number);while(d.length<5)d.unshift(null);return d;};
const val=a=>+a.filter(x=>x!=null).join('');
function swapVals(s){const a=startArr(s),o=[];for(let i=0;i<5;i++)for(let j=i+1;j<5;j++){if(a[i]==null||a[j]==null)continue;const t=a.slice();[t[i],t[j]]=[t[j],t[i]];o.push({a:i,b:j,n:val(t)});}return o;}
const mx=(n,v)=>n===Math.max(...v),mn=(n,v)=>n===Math.min(...v);
const ACT=[
  {n:'2614',g:[{t:G.a1,f:n=>n===6214}]},
  {n:'4552',g:[{t:G.a2a,ev:1},{t:G.a2b,f:n=>n===5452}]},
  {n:'36172',g:[{t:G.big,f:mx},{t:G.small,f:mn}]},
  {n:'52430',g:[{t:G.a4,f:n=>n>25000&&n<30000}]},
  {n:'1478',star:1,g:[{t:G.c1,f:n=>n>5500}]},
  {n:'10593',star:2,g:[{t:G.c2a,f:n=>n>11000&&n<15000},{t:G.c2b,f:n=>n>35000}]},
  {n:'48247',star:3,g:[{t:G.big,f:mx},{t:G.small,f:mn}]}
];
ACT.forEach(a=>{a.v=swapVals(a.n).map(x=>x.n);});

/* ---------- state ---------- */
const S={lang:'en',end:false,shk:0,hint:0,hg:null,hfb:null,over:false,ai:0,arr:[],hist:[],sel:[],pred:null,busy:false,last:null,mv:[],tok:0,got:ACT.map(a=>a.g.map(()=>false))};
{const q=new URLSearchParams(location.search).get('lang');if(q==='hi'||q==='gu')S.lang=q;}
const tr=o=>o[S.lang]||o.en;
const t$=(k,v)=>{let s=tr(U[k]);if(v)for(const x in v)s=s.split('{'+x+'}').join(v[x]);return s;};
const sg=x=>x>0?'+'+fmt(x):x<0?'−'+fmt(-x):'0';
const RED=matchMedia('(prefers-reduced-motion: reduce)').matches;

function load(i){S.tok++;S.ai=i;S.arr=startArr(ACT[i].n);S.hist=[];S.sel=[];S.pred=null;S.busy=false;S.last=null;S.mv=[];S.over=false;S.end=false;S.hfb=null;S.hint=0;S.hg=null;render();}
function restart(){S.got=ACT.map(a=>a.g.map(()=>false));load(0);}
function tap(k){
  if(S.busy||S.arr[k]==null)return;
  S.hfb=null;S.mv=[];S.pred=null;
  const i=S.sel.indexOf(k);
  if(i>=0)S.sel.splice(i,1);else if(S.sel.length<2)S.sel.push(k);else S.sel=[k];
  render();
}
function predict(g){if(S.busy||S.sel.length!==2)return;S.hfb=null;S.pred=g;render();}
function evalGoals(){
  if(!S.hist.length)return;
  const a=ACT[S.ai],n=val(S.arr),one=a.v.includes(n);let nw=false;
  S.over=S.hist.length>1&&!one&&a.g.some(g=>!g.ev&&g.f(n,a.v));
  a.g.forEach((g,i)=>{if(S.got[S.ai][i])return;if(g.ev?S.hist.some(m=>m.same):(one&&g.f(n,a.v))){S.got[S.ai][i]=true;nw=true;}});
  return nw;
}
function exchange(){
  if(S.busy||S.sel.length!==2||!S.pred)return;
  S.hfb=null;
  const [a,b]=S.sel,before=S.arr.slice(),after=before.slice();[after[a],after[b]]=[after[b],after[a]];
  const dA=before[a]*(M[b]-M[a]),dB=before[b]*(M[a]-M[b]);
  const m={a,b,before,after,pred:S.pred,dA,dB,tot:dA+dB,same:before[a]===before[b]};
  S.hist.push(m);S.last=m;S.arr=after;S.mv=[b,a];S.sel=[];S.pred=null;S.busy='x';
  const tok=S.tok;render();
  swapAnim(a,b,()=>{if(tok!==S.tok)return;S.busy=false;const nw=evalGoals();S.shk=1;render();if(nw){const bd=document.querySelector('.ds-board');if(bd)FX.confetti(bd,16);}});
}
function undo(){
  if(S.busy||!S.hist.length)return;
  S.hfb=null;const m=S.hist.pop();S.arr=m.before.slice();S.sel=[];S.pred=null;S.mv=[];S.busy='u';S.last=null;S.over=false;
  const tok=S.tok;render();
  swapAnim(m.b,m.a,()=>{if(tok!==S.tok)return;S.busy=false;S.last=S.hist[S.hist.length-1]||null;render();});
}
function reset(){if(S.busy)return;load(S.ai);}

/* tile A (now at slot `to`) came from slot `from`; tile B the other way. They arc past each other: A rises and grows, B dips and shrinks. */
function swapAnim(from,to,done){
  let fin=false;const end=()=>{if(fin)return;fin=true;done();};
  const cells=[...document.querySelectorAll('.ds-cell')];
  const A=document.querySelector('.ds-cell[data-cell="'+to+'"] .ds-t'),B=document.querySelector('.ds-cell[data-cell="'+from+'"] .ds-t');
  if(!A||!B||cells.length<2||!A.animate){end();return;}
  const pitch=cells[1].getBoundingClientRect().left-cells[0].getBoundingClientRect().left,ts=A.getBoundingClientRect().height;
  const dx=(from-to)*pitch,dur=RED?1:950,lift=.34*ts;
  A.style.zIndex=3;B.style.zIndex=2;
  const o={duration:dur,easing:'cubic-bezier(.45,.05,.3,1)'};
  const ea=A.animate([{transform:`translate(${dx}px,0) scale(1)`},{transform:`translate(${dx/2}px,${-lift}px) scale(1.2)`},{transform:'translate(0,0) scale(1)'}],o);
  const eb=B.animate([{transform:`translate(${-dx}px,0) scale(1)`},{transform:`translate(${-dx/2}px,${lift}px) scale(.88)`},{transform:'translate(0,0) scale(1)'}],o);
  Promise.all([ea.finished,eb.finished]).then(end,end);
  setTimeout(end,dur+400);
}


/* ---------- rendering ---------- */
function numEl(arr,hl){
  const o=h('span',{class:'ds-num'});
  for(let s=0;s<5;s++){if(arr[s]==null)continue;
    o.append(h('span',{class:'ds-d'+(hl&&hl[s]?' h':''),style:hl&&hl[s]?'--c:'+hl[s]:null},String(arr[s])));
    if(s===1)o.append(h('span',{class:'ds-cm'},','));}
  return o;
}
const numTxt=arr=>{let t='';for(let s=0;s<5;s++){if(arr[s]==null)continue;t+=arr[s];if(s===1)t+=',';}return t;};
const eqL=(d,slot,col)=>h('div',{class:'ds-ql',style:'color:'+col},d+' × '+fmt(M[slot])+' = '+fmt(d*M[slot]));
const blank=()=>h('div',{class:'ds-ql ds-nb','aria-hidden':'true'},' ');
function mode(){if(S.busy)return S.busy==='x'?'wait':'idle';if(S.sel.length===2)return 'pre';return S.last?'cmp':'idle';}
function panel(title,num,lines){
  return h('section',{class:'ds-p'},h('div',{class:'ds-ph'},title),h('div',{class:'ds-pb'},h('div',{class:'ds-pnum'},num),h('div',{class:'ds-eq'},lines)));
}
function panelsEl(){
  const m=mode(),box=h('div',{class:'ds-pn'});
  const info=m==='pre'?{a:S.sel[0],b:S.sel[1],before:S.arr}:(m==='wait'||m==='cmp')?S.last:null;
  const q=h('span',{class:'ds-q'},'?'),waitTxt=()=>h('div',{class:'ds-ql ds-sent'},tr(U.wait));
  if(!info){box.append(panel(tr(U.orig),numEl(S.arr),[blank(),blank()]),panel(tr(U.nw),q,[waitTxt()]));return box;}
  const {a,b,before}=info,dA=before[a],dB=before[b];
  box.append(panel(tr(U.orig),numEl(before,{[a]:CA,[b]:CB}),[eqL(dA,a,CA),eqL(dB,b,CB)]));
  if(m==='cmp')box.append(panel(tr(U.nw),numEl(info.after,{[b]:CA,[a]:CB}),[eqL(dA,b,CA),eqL(dB,a,CB)]));
  else box.append(panel(tr(U.nw),q,[waitTxt()]));
  return box;
}
/* the Change line is part of the picture (the working), so it stays in the stage */
function changeEl(){
  const s=h('div',{class:'ds-sr',role:'status','aria-live':'polite'});
  if(mode()!=='cmp')return s;
  const l=S.last,tot=l.tot,word=tot>0?U.pb:tot<0?U.ps:U.pz;
  s.append(h('div',{class:'ds-s1'},h('b',null,tr(U.chg)+': '),h('span',{style:'color:'+CA},sg(l.dA)),' ',h('span',{style:'color:'+CB},sg(l.dB)),' = ',
    h('b',{class:'ds-tot '+(tot>0?'up':tot<0?'dn':'z')},tot?sg(tot):'0'),' · ',h('span',{class:'ds-w'},tot>0?'▲ ':tot<0?'▼ ':'',tot?tr(word):tr(U.nochg))));
  return s;
}
/* the guess verdict goes to the card's feedback strip: ok (green) when it matched, no (red) when it did not */
function verdict(){
  if(mode()!=='cmp')return null;
  const l=S.last,want=l.pred==='b'?1:l.pred==='s'?-1:0,ok=want===Math.sign(l.tot),gw=tr(l.pred==='b'?U.pb:l.pred==='s'?U.ps:U.pz);
  let txt=t$(ok?'gok':'gno',{g:gw});
  if(l.same)txt+=' '+t$('why',{d:l.before[l.a]});
  if(l.after[0]===0)txt+=' '+t$('lead0',{n:numTxt(l.after),m:fmt(val(l.after))});
  return {kind:ok?'ok':'no',txt};
}
function tilesEl(){
  const tr_=h('div',{class:'ds-tr'}),lr=h('div',{class:'ds-lr'});
  for(let k=0;k<5;k++){
    const v=S.arr[k],ia=S.sel[0]===k,ib=S.sel[1]===k,ma=S.mv[0]===k,mb=S.mv[1]===k;
    const cell=h('div',{class:'ds-cell','data-cell':k});
    if(v!=null)cell.append(h('button',{type:'button','data-k':'t'+k,'data-slot':k,class:'ds-t'+((ia||ma)?' a':(ib||mb)?' b':'')+((ia||ib)?' sel':''),
      style:(ia||ib)?'--rc:'+(ia?CA:CB):null,'aria-label':v+' · '+tr(PL[k]),'aria-pressed':String(ia||ib),onclick:()=>tap(k)},String(v)));
    tr_.append(cell);
    lr.append(h('span',{class:v==null?'off':null},tr(PL[k])));
  }
  return h('div',{class:'ds-tw'},tr_,lr);
}

/* ---------- hint: a short ladder for the first goal not met yet. Ideas and questions only - it never says the answer. ---------- */
const GT=new window.Map([[G.a1,'pair'],[G.a2a,'same'],[G.a2b,'make'],[G.big,'big'],[G.small,'small'],[G.a4,'range'],[G.c1,'more'],[G.c2a,'range'],[G.c2b,'more']]);
const HR={pair:['hp1','hp2'],same:['hs1','hs2'],make:['hm1','hm2'],big:['hb1','hb2','hb3'],small:['hl1','hl2','hl3'],range:['hr1','hr2','hr3'],more:['hg1','hg2','hg3']};
function hint(){
  if(S.busy)return;
  const gi=ACT[S.ai].g.findIndex((g,k)=>!S.got[S.ai][k]);
  if(gi<0){S.hfb=()=>({kind:'info',txt:tr(U.hdone)});render();return;}
  const R=HR[GT.get(ACT[S.ai].g[gi].t)||'make'],key=S.ai+'.'+gi;
  if(S.hg!==key){S.hg=key;S.hint=0;}
  S.hint=Math.min(S.hint+1,R.length);const i=S.hint,n=R.length;
  S.hfb=()=>({kind:'info',txt:t$('hn',{i,n})+tr(U[R[i-1]])});render();
}
function endEl(){
  return h('section',{class:'endc',role:'status'},
    h('h2',null,tr(U.well)),
    h('ul',{class:'rc'},[U.r1,U.r2,U.r3].map(r=>h('li',null,tr(r)))),
    h('div',{class:'tt'},h('b',null,tr(U.think)),h('span',null,tr(U.thinkq))),
    h('button',{type:'button','data-k':'sa',class:'btn pri',onclick:restart},'↺ '+tr(U.restart)));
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
  const root=document.getElementById('root'),act=ACT[S.ai],fk=document.activeElement&&document.activeElement.dataset&&document.activeElement.dataset.k;
  document.documentElement.lang=S.lang;document.title=tr(U.title);
  const all=S.got.every(a=>a.every(Boolean));
  const ins=S.busy?U.i4:(S.over&&!S.sel.length)?U.once:S.sel.length===1?U.i1:S.sel.length===2?(S.pred?U.i3:U.i2):S.last?U.i5:U.i0;
  const top=h('header',{class:'top'},
    h('div',{class:'ttl'},tr(U.title)),
    h('p',{class:'ask'},tr(ins)),
    h('div',{class:'lang',role:'group','aria-label':tr(U.lng)},[['en','EN'],['hi','हिं'],['gu','ગુ']].map(([l,n])=>h('button',{type:'button','data-k':'l'+l,'aria-pressed':String(S.lang===l),onclick:()=>{S.lang=l;render();}},n))),
    h('button',{type:'button','data-k':'sn',class:'rst snd'+(SND.on?'':' off'),'aria-pressed':String(SND.on),title:tr(SND.on?U.sndOn:U.sndOff),'aria-label':tr(U.snd),onclick:()=>{SND.on=!SND.on;if(SND.on)sfx.tick();render();}},h('span',{class:'ic','aria-hidden':'true'},'♫')),
    h('button',{type:'button','data-k':'rs',class:'rst',onclick:restart,title:tr(U.rs),'aria-label':tr(U.rs)},h('span',{class:'ic','aria-hidden':'true'},'↺'),h('span',{class:'lb'},tr(U.rs))));
  if(S.end){top.querySelector('.ask').textContent='';root.replaceChildren(h('div',{class:'app'},top,h('main',{class:'work end'},endEl())));
    fitAsk();const e=document.querySelector('[data-k="sa"]');if(e)e.focus({preventScroll:true});return;}
  const caps=h('div',{class:'caps'},act.g.map((g,i)=>{const d=S.got[S.ai][i];
    return h('div',{class:'cap'+(d?' ok':'')},h('span',{class:'ci','aria-hidden':'true'},d?'✓':'○'),h('span',null,tr(g.t)));}));
  const stage=h('div',{class:'ds-board'},h('div',{class:'ds-pic'}),
    h('div',{class:'ds-in'},caps,h('div',{class:'ds-mid'},h('div',{class:'ds-fit'},tilesEl(),panelsEl(),changeEl()))));
  const ready=S.sel.length===2&&!S.busy,cur=S.got[S.ai].every(Boolean),last=S.ai===ACT.length-1;
  const pb=(g,k)=>h('button',{type:'button','data-k':'p'+g,class:'btn'+(S.pred===g?' sel':''),disabled:ready?null:true,'aria-pressed':String(S.pred===g),onclick:()=>predict(g)},tr(U[k]));
  const row=h('div',{class:'row'},
    h('div',{class:'grp'},h('span',{class:'gl'},tr(U.guess)),pb('b','pb'),pb('s','ps'),pb('z','pz')),
    /* right side, in the frame's order: Hint, Reset, then the primary (Exchange; Next / Finish after it) */
    h('div',{class:'grp'},
      h('button',{type:'button','data-k':'hn',class:'btn',disabled:S.busy?true:null,onclick:hint},tr(U.hint)),
      h('button',{type:'button','data-k':'re',class:'btn',disabled:S.busy?true:null,onclick:reset},tr(U.reset)),
      h('button',{type:'button','data-k':'ex',class:'btn pri',disabled:ready&&S.pred?null:true,onclick:exchange},tr(U.ex)),
      /* educator 2026-11-17: once this activity's goals are met, Next moves on; the last one (or all done) shows Finish */
      S.busy?null:(all||cur&&last)?h('button',{type:'button','data-k':'fin',class:'btn go',onclick:()=>{S.end=true;sfx.win();render();}},tr(U.fin))
        :cur?h('button',{type:'button','data-k':'nx',class:'btn pri',onclick:()=>load(S.ai+1)},tr(U.next)):null));
  /* Undo takes back an exchange (an in-stage action, not a frame button): it rides the dots' line so Hint, Reset and the primary stay together on the right */
  const undoB=h('button',{type:'button','data-k':'un',class:'btn',disabled:S.busy||!S.hist.length?true:null,onclick:undo},tr(U.undo));
  const v=(S.hfb?S.hfb():null)||verdict();   /* a Hint press always shows its rung, even over the last verdict */
  const fb=v?h('div',{class:'fbk '+v.kind+(v.kind==='no'&&S.shk?' shake':''),role:'status','aria-live':'polite'},
    h('span',{class:'ic','aria-hidden':'true'},v.kind==='ok'?'✓':v.kind==='info'?'i':'!'),h('span',null,v.txt)):null;
  S.shk=0;
  const dots=h('nav',{class:'dots',role:'group','aria-label':tr(U.chooser)},ACT.map((a,i)=>{
    const on=i===S.ai,dn=S.got[i].every(Boolean),full=tr(a.star?U.chal:U.act)+' '+(a.star||i+1);
    return h('button',{type:'button','data-k':'c'+i,class:'dot'+(on?' on':'')+(dn?' done':'')+(i===4?' g2':''),'aria-label':full+(dn?' ✓':''),'aria-current':on?'step':null,title:full,onclick:()=>load(i)},h('i',{'aria-hidden':'true'}));}));
  root.replaceChildren(h('div',{class:'app'},top,h('main',{class:'work'},stage,h('section',{class:'card'},...[fb,h('div',{class:'bar'},dots,undoB,row)].filter(Boolean)))));
  fitAsk();
  if(fk){const e=document.querySelector('[data-k="'+fk+'"]');if(e&&!e.disabled)e.focus({preventScroll:true});}
}


/* ---------- styles: common frame (top bar / stage / card / buttons / end screen) + the untouched stage internals ---------- */
Shell.css(`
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
.ds-board{position:relative;flex:1;min-width:0;min-height:12rem;container-type:size;border-radius:1.1rem;overflow:hidden;background:#D9D6CF}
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

/* stage: goal caption chips (top-left) + the untouched board */
.ds-pic{position:absolute;left:50%;top:50%;width:max(100cqw,160cqh);aspect-ratio:1.6;transform:translate(-50%,-50%);background:url("${IMG.mb_board}") 48.38% 49.7%/131.96% auto no-repeat;pointer-events:none}
.ds-in{position:absolute;inset:0;display:grid;grid-template-columns:minmax(0,1fr);grid-template-rows:auto minmax(0,1fr);padding:.6rem .7rem .5rem}
.caps{display:flex;flex-direction:column;align-items:flex-start;gap:.3rem;min-width:0}
.cap{display:inline-flex;align-items:center;gap:.55rem;max-width:100%;padding:.25rem 1rem .25rem .35rem;border-radius:1.2rem;background:rgba(255,255,255,.93);border:2px solid transparent;font-size:calc(var(--fs)*1.4);font-weight:800;color:var(--navy);line-height:1.25;box-shadow:0 .1rem .4rem rgba(0,0,0,.12)}
.cap .ci{flex:none;width:1.8rem;height:1.8rem;border-radius:50%;display:grid;place-items:center;background:#E4E7EC;color:var(--grey);font-size:calc(var(--fs)*1.05);font-weight:800}
.cap.ok{border-color:var(--green);color:var(--green-d)}.cap.ok .ci{background:var(--green);color:#fff}
.ds-mid{min-width:0;min-height:0;container-type:size;padding:0 4.5%}
.ds-fit{--ts:min(clamp(44px,min(13cqw,24cqh),170px),17cqw);height:100%;display:flex;flex-direction:column;align-items:center;justify-content:center;gap:clamp(.25rem,2.2cqh,1.1rem)}
.ds-fit>*{width:100%;max-width:min(96cqw,1500px)}
.ds-tw{display:flex;flex-direction:column;align-items:center;gap:.2rem;padding-top:calc(var(--ts)*.3)}
.ds-tr,.ds-lr{display:grid;grid-template-columns:repeat(5,var(--ts));gap:calc(var(--ts)*.2);justify-content:center;width:auto}
.ds-cell{position:relative;width:var(--ts);height:var(--ts)}
.ds-cell::before{content:"";position:absolute;inset:0;border:2px dashed rgba(23,50,91,.22);border-radius:12%}
.ds-lr span{text-align:center;font-weight:800;font-size:max(12px,2.2vh);color:#2D3C5C;white-space:nowrap;line-height:1.2}.ds-lr .off{opacity:.35}
.ds-t{position:absolute;inset:0;z-index:1;border:0;padding:0;border-radius:12%;color:#fff;font-weight:800;font-size:calc(var(--ts)*.62);line-height:1;display:grid;place-items:center;
  background:linear-gradient(155deg,#35588F 0%,#17325B 55%,#0E2347 100%);
  box-shadow:0 .28em .5em rgba(0,0,0,.4),0 .05em .1em rgba(0,0,0,.3),inset 0 .05em .07em rgba(255,255,255,.45),inset 0 -.1em .14em rgba(0,0,0,.38);text-shadow:0 .04em .06em rgba(0,0,0,.45);transition:transform .15s}
.ds-t.a{background:linear-gradient(155deg,#9272E3 0%,#6D45C9 55%,#4B2A9B 100%)}
.ds-t.b{background:linear-gradient(155deg,#F2A650 0%,#D9770A 55%,#A85A00 100%)}
.ds-t.sel{transform:scale(1.07);outline:3px solid var(--rc);outline-offset:3px}
.ds-pn{display:grid;grid-template-columns:1fr 1fr;gap:.6rem}
.ds-p{background:rgba(255,255,255,.95);border:2px solid #C3C9D4;border-radius:.8rem;padding:.3rem .7rem .4rem;box-shadow:0 .2rem .5rem rgba(0,0,0,.18);min-width:0}
.ds-ph{font-weight:800;font-size:max(12px,2.2vh);color:var(--grey);white-space:nowrap}
.ds-pb{display:flex;align-items:center;gap:.8rem;min-width:0}
.ds-pnum,.ds-q{font-size:clamp(1.6rem,min(8cqh,5.2cqw),3.2rem);font-weight:800;color:var(--navy);white-space:nowrap;line-height:1.1}.ds-q{color:#9AA3B2}
.ds-d{display:inline-block;padding:0 .04em;border-radius:.14em}
.ds-d.h{color:var(--c);background:color-mix(in srgb,var(--c) 18%,#fff);box-shadow:0 0 0 .05em var(--c)}
.ds-cm{display:inline-block;width:.35em;text-align:center}
.ds-eq{display:flex;flex-direction:column;min-width:0}
.ds-ql{font-size:clamp(14px,min(2.6vh,1.8cqw),40px);font-weight:700;white-space:nowrap;line-height:1.3}
.ds-ql.ds-sent{white-space:normal;color:var(--grey);font-weight:600}
.ds-sr{min-height:calc(1.35em + .5rem);font-size:max(14px,min(2.6vh,3.8vw));font-weight:700;text-align:center;border-radius:.8rem;padding:.25rem .7rem;background:rgba(255,255,255,.93);box-shadow:0 .2rem .5rem rgba(0,0,0,.16);line-height:1.35;display:flex;flex-direction:column;justify-content:center}
.ds-sr:empty{background:none;box-shadow:none}
.ds-w{white-space:nowrap}.ds-tot{font-size:1.1em}.ds-tot.up{color:var(--green-d)}.ds-tot.dn{color:var(--red-d)}.ds-tot.z{color:#3F485A}

/* end screen */
.work.end{align-items:center;justify-content:center}
.endc{width:min(100%,760px);max-height:100%;overflow-x:hidden;overflow-y:auto;background:var(--card);border-radius:1.4rem;padding:1.2rem 1.5rem;box-shadow:0 .25rem .9rem rgba(0,0,0,.12);display:flex;flex-direction:column;align-items:center;gap:.7rem;text-align:center}
.endc h2{margin:0;font-size:calc(var(--fs)*1.8);font-weight:800;color:var(--navy)}
.rc{margin:0;padding:0;list-style:none;display:grid;gap:.3rem;font-size:calc(var(--fs)*1.1);font-weight:700;color:var(--ink)}
.tt{width:100%;display:flex;flex-direction:column;gap:.2rem;background:#FFF4D6;border:2px dashed var(--amber);border-radius:1rem;padding:.7rem 1rem;font-size:calc(var(--fs)*1.1);font-weight:700;color:var(--ink)}
.tt b{font-weight:800;color:var(--navy)}

/* fit on every screen */
@container (max-width:699px){.ds-fit{--ts:min(clamp(44px,min(12cqw,19cqh),170px),17cqw)}.ds-pnum,.ds-q{font-size:clamp(1.3rem,min(7cqh,6cqw),2.4rem)}.ds-ph{white-space:normal}}
@container (max-width:520px){.cap{font-size:calc(var(--fs)*1.1)}.cap .ci{width:1.5rem;height:1.5rem}}
@container (max-width:420px){.ds-pn{gap:.4rem}.ds-p{padding:.25rem .5rem .3rem}.ds-pb{flex-direction:column;align-items:flex-start;gap:.1rem}.ds-pnum,.ds-q{font-size:clamp(1.2rem,6.4cqw,1.8rem)}.ds-ql{font-size:max(12px,3.4cqw)}.ds-ph{font-size:max(12px,3.2cqw)}.ds-sr{min-height:calc(2*1.35em + .5rem)}}
@media (max-width:700px){.ttl{display:none}.rst .lb{display:none}.rst{padding:0}.top{padding:.3rem .5rem;gap:.3rem .5rem}}
@media (max-width:900px) and (min-height:521px){.top .ask{order:3;flex-basis:100%;font-size:calc(var(--fs)*1.3)}}
@media (max-height:520px) and (max-width:820px){.ttl{display:none}}
@media (max-aspect-ratio:1/1) and (min-height:521px){.card{max-height:50%;overflow-x:hidden;overflow-y:auto}}
@media (max-height:520px){.rst .lb{display:none}.rst{padding:0}.top{min-height:3rem;padding:.15rem .6rem;border-bottom-width:2px}.work{padding:.4rem .6rem .5rem;gap:.5rem}.top{flex-wrap:nowrap}.top .ask{order:0;flex:1 1 0;justify-content:flex-start;text-align:left;font-size:calc(var(--fs)*1.2)}}
@media (max-height:520px) and (min-width:560px){
  .work{flex-direction:row}
  .ds-board{flex:1.5 1 0}
  .card{flex:1 1 0;align-self:stretch;width:auto;overflow-x:hidden;overflow-y:auto;justify-content:center}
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
window.DSC={S,ACT,swapVals,tap,predict,exchange,undo,reset,load,render,val};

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
  __post({ type: 'ready', toolId: TOOL_ID, toolKey: 'digit_swap_challenge' });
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
