const txt=await Deno.readTextFile(new URL('./order.json',import.meta.url));
const {price,count}=JSON.parse(txt);
const {amount}=await import('./amount.mjs');
console.log(amount(price,count));
