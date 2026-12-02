// Render every $...$ span of a plan with KaTeX (strict parse); print the ones that fail.
const katex = require('katex'), fs = require('fs');
const plan = JSON.parse(fs.readFileSync(process.argv[2], 'utf8'));
let n = 0, bad = [];
function walk(o, where) {
  if (typeof o === 'string') {
    const spans = o.match(/\$[^$]*\$/g) || [];
    for (const s of spans) {
      n++;
      try { katex.renderToString(s.slice(1, -1), {throwOnError: true, strict: 'error'}); }
      catch (e) { bad.push(where + ': ' + s.slice(0, 90) + '  ->  ' + e.message.slice(0, 100)); }
    }
  } else if (o && typeof o === 'object') for (const k of Object.keys(o)) walk(o[k], where + '.' + k);
}
walk(plan.modules, 'modules'); walk(plan.objectives, 'objectives');
console.log('maths spans checked:', n, ' failing:', bad.length);
for (const b of bad.slice(0, 60)) console.log('  -', b);
process.exit(bad.length ? 1 : 0);
