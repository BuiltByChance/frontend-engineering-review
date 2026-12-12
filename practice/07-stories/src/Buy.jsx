import React from 'react';
export function Buy({count=0,pending=false,onBuy=()=>{}}){
  return <button type="button" disabled={pending || count<1} onClick={onBuy}>
    {pending ? '提交中' : count<1 ? '缺货' : '借阅 '+count+' 本'}
  </button>;
}
