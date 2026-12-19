// Run with Node.js from this directory. No packages required.
const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const html = fs.readFileSync('index.html', 'utf8');
const script = html.split('<script>')[1].split('</script>')[0];
new vm.Script(script);
const start = script.indexOf("const cv = $('c3d')");
const checks = script.indexOf('function runChecks()');
const end = script.indexOf('function checksTable()');
assert(start>0 && checks>start && end>checks);
const source = script.slice(0,start) + script.slice(checks,end);
const results = vm.runInNewContext(source + 'runChecks()', {}, {timeout:2000});
for(const r of results) console.log(r.ok?'PASS':'FAIL', r.n, r.g);
assert.equal(results.length,12);
assert(results.every(r=>r.ok));
if(process.argv.includes('--csv')){
  const rows = vm.runInNewContext(source + 'Array.from({length:721},(_,t)=>[t,...[15,25].map(temp=>100*model(1.67,150,temp,t).phiT)])', {}, {timeout:2000});
  fs.writeFileSync('baseline.csv','seconds,accessible_pct_15C,accessible_pct_25C\n'+rows.map(row=>row.join(',')).join('\n')+'\n');
}
