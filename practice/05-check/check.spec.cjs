const assert=require('node:assert/strict');
const {amount}=require('./amount.cjs');
describe('以分计算',()=>{
  it('不把字符串数量默默转成数字',()=>assert.throws(()=>amount(1250,'3'),TypeError));
  it('异步取得单价后再计算',async ()=>{
    const unit=await Promise.resolve(1250);
    assert.equal(amount(unit,3),3750);
  });
  it('负值无效',()=>assert.throws(()=>amount(-1,3),TypeError));
});
