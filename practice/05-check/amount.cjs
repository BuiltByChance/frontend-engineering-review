function amount(price, count) {
  if (![price, count].every((x) => Number.isSafeInteger(x) && x >= 0)) {
    throw new TypeError("non-negative integers required");
  }
  const total = price * count;
  if (!Number.isSafeInteger(total)) throw new RangeError("overflow");
  return total;
}
module.exports = { amount };
