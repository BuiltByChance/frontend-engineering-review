const {defineConfig}=require('cypress');
module.exports=defineConfig({video:false,e2e:{baseUrl:'http://127.0.0.1:8346',supportFile:false}});
