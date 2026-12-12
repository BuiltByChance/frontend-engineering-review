import {test,expect} from 'bun:test';
import {amount} from './amount.mjs';
test('计算三本图书的金额',()=>expect(amount(1250,3)).toBe(3750));
test('拒绝负数量',()=>expect(()=>amount(1250,-1)).toThrow(TypeError));
