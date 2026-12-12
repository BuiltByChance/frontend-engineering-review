type Result = { ok:true; cents:number } | { ok:false; reason:string };
type Order = { price:number; count:number; discount?:number };

function isOrder(obj:unknown): obj is Order {
  if (!obj || typeof obj!=='object') return false;
  const a=obj as Record<string,unknown>;
  const valid=(n:unknown):n is number=>typeof n==='number' && Number.isSafeInteger(n) && n>=0;
  return valid(a.price) && valid(a.count) &&
    (a.discount===undefined || valid(a.discount));
}
function checkout(value:unknown):Result {
  if (!isOrder(value)) return { ok:false,reason:'格式错误' };
  const total=value.price*value.count;
  if(!Number.isSafeInteger(total)) return {ok:false,reason:'超出范围'};
  return { ok:true,cents:Math.max(0,total-(value.discount??0)) };
}
function display(r:Result):string {
  return r.ok ? r.cents+' 分' : r.reason;
}
for (const text of ['{"price":1250,"count":3}','{"price":1250,"count":"3"}']) {
  const input:unknown=JSON.parse(text);
  console.log(display(checkout(input)));
}
