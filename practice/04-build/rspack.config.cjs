const path=require('node:path');
module.exports={
  mode:'production',entry:'./src/main.js',
  output:{path:path.resolve(__dirname,'out/rspack'),filename:'app.js'}
};
