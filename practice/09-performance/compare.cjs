const fs=require('node:fs');
for(const file of ['before.json','after.json']){
  const report=JSON.parse(fs.readFileSync(file,'utf8'));
  const read=k=>report.audits[k].numericValue;
  console.log(file,{CLS:read('cumulative-layout-shift'),
    LCP_ms:read('largest-contentful-paint'),TBT_ms:read('total-blocking-time')});
}
