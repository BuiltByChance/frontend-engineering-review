const Decimal = require('decimal.js');
const assert = require('node:assert/strict');
const due = new Decimal('12.50').times(3).minus('0.05');
assert.equal(due.toFixed(2),'37.45');
console.log(due.toFixed(2));
