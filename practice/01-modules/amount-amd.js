define([], function(){
  return { amount(price,count){
    if (![price,count].every(n=>Number.isSafeInteger(n)&&n>=0)) throw TypeError('invalid');
    const cents=price*count;
    if(!Number.isSafeInteger(cents))throw RangeError('overflow');
    return cents;
  }};
});
