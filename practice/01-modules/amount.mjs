export function amount(price, count) {
  if (![price,count].every(n=>Number.isSafeInteger(n)&&n>=0))
    throw new TypeError('expected non-negative integers');
  const cents=price*count;
  if (!Number.isSafeInteger(cents)) throw new RangeError('overflow');
  return cents;
}
