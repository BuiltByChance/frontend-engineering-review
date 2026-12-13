module.exports = function quote(qty) {
  if (!Number.isSafeInteger(qty)) return {error:'format'};
  if (qty < 1) return {error:'quantity'};
  const cents = qty * 1590;
  if (!Number.isSafeInteger(cents)) return {error:'amount'};
  const part = String(cents % 100).padStart(2, '0');
  return {cents, text: Math.floor(cents / 100) + '.' + part};
};
