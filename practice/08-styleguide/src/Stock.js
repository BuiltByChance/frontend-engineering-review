const React=require('react');
/** 展示仓库可借数量。余量不会小于零。 */
function Stock({left=0}){
  return React.createElement('strong',null,left>0?'可借 '+left+' 本':'暂不可借');
}
module.exports=Stock;
