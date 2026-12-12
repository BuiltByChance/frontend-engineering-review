const {amount}=require('./amount.cjs');
test.each([[1250,3,3750],[1250,0,0],[0,3,0]])(
  '%i 分 × %i 本得到 %i 分', (price,count,expected)=>{
    expect(amount(price,count)).toBe(expected);
  });
test('拒绝小数',()=>expect(()=>amount(1,0.5)).toThrow(TypeError));
test('拒绝溢出',()=>expect(()=>amount(Number.MAX_SAFE_INTEGER,2)).toThrow(RangeError));
