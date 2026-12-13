'use strict';
const {test} = require('node:test');
const assert = require('node:assert/strict');
if (process.argv.length > 3 || (process.argv[2] && process.argv[2] !== '--answer')) {
  throw new Error('Usage: node check.cjs [--answer]');
}
const solution = require(process.argv[2] === '--answer' ? './answer.cjs' : './work.cjs');

test('三本，末尾的零仍保留',()=>{
  assert.deepEqual(solution(3),{cents:4770,text:'47.70'});
  assert.deepEqual(solution(10),{cents:15900,text:'159.00'});
});
test('拒绝隐式转换、特殊数和小数',()=>{
  for (const val of ['3',3.5,NaN,Infinity,true,null,[],{},Number.MAX_SAFE_INTEGER+1]) {
    assert.deepEqual(solution(val),{error:'format'},String(val));
  }
});
test('零与负数不可提交',()=>{
  for (const val of [0,-1]) assert.deepEqual(solution(val),{error:'quantity'});
});
test('数量合法、金额越界',()=>{
  assert.deepEqual(solution(Number.MAX_SAFE_INTEGER),{error:'amount'});
});
test('安全范围内的大数与整数基准一致',()=>{
  const qty = Math.floor(Number.MAX_SAFE_INTEGER/1590)-3;
  const exact = BigInt(qty)*1590n;
  const text = String(exact/100n)+'.'+String(exact%100n).padStart(2,'0');
  assert.deepEqual(solution(qty),{cents:Number(exact),text});
});
