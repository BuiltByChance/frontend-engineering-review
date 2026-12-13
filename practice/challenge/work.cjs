module.exports = function quote(qty) {
  const cents = Number(qty) * 1590;
  return {cents, text: String(cents / 100)};
};
