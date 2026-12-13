# 前端构建与质量保障 · 从头学

[专题首页](../README.md)　·　[从保存文件开始](basics/README.md)　·　[查语法](basics/symbols.md)　·　[逐步看](walk.md)　·　[按词找练习](../practice/index.md)　·　[闭卷自测](../practice/quiz.md)

先让两个文件合作算票价，再把代码交给不同工具。保留相同输入，观察它们分别改变了文件、运行方式还是检查结果。

## 先完成一件小事　把一段计算拆进两个文件

[打开终端、进入目录、读命令、停止服务](basics/terminal.md) → [Node.js、npm、模块和 import](basics/modules.md) → [前端模块化](modularity.md) → [ES Modules](esm.md) → [CommonJS](commonjs.md)

找到导出的位置，读出调用时的输入，比较两种模块写法的输出。

## 逐篇学习

第一次读代码，先按 [基础课目录](basics/README.md) 选择要补的写法。每篇开头给出本篇会用到的基础。遇到长程序先跟一组明确输入，看执行到哪一行时结果发生变化。每篇结尾有一道情境题，先选答案，再展开三种说法的理由，最后独立修改配套程序。

| 顺序 | 这篇解决什么问题 | 动手 |
| ---: | --- | --- |
| 01 | [前端工程化从「换一台电脑还能算对吗」开始](frontend-engineering.md) | [实作 01](../practice/01-modules/README.md#learn-f0101) · [自己试](../practice/01-modules/README.md#try-f0101) |
| 02 | [前端模块化怎么决定一段代码该放在哪个文件](modularity.md) | [实作 01](../practice/01-modules/README.md#learn-f0102) · [自己试](../practice/01-modules/README.md#try-f0102) |
| 03 | [JavaScript 运行时为什么能执行乘法，却找不到网页](js-runtime.md) | [实作 01](../practice/01-modules/README.md#learn-f0106) · [自己试](../practice/01-modules/README.md#try-f0106) |
| 04 | [ES Modules 的 import 怎样找到文件里的函数](esm.md) | [实作 01](../practice/01-modules/README.md#learn-f0103) · [自己试](../practice/01-modules/README.md#try-f0103) |
| 05 | [CommonJS 中 require 取到什么，为什么给 exports 赋值没生效](commonjs.md) | [实作 01](../practice/01-modules/README.md#learn-f0104) · [自己试](../practice/01-modules/README.md#try-f0104) |
| 06 | [AMD 怎样让浏览器等到依赖下载完再执行代码](amd.md) | [实作 01](../practice/01-modules/README.md#learn-f0105) · [自己试](../practice/01-modules/README.md#try-f0105) |
| 07 | [Node.js 从运行一个脚本到读文件、提供一个网页接口](nodejs.md) | [实作 01](../practice/01-modules/README.md#learn-f0107) · [自己试](../practice/01-modules/README.md#try-f0107) |
| 08 | [Bun 怎样运行已有脚本，并为一个函数写两种测试](bun.md) | [实作 01](../practice/01-modules/README.md#learn-f0108) · [自己试](../practice/01-modules/README.md#try-f0108) |
| 09 | [Deno 为什么能算出金额，却不能直接读取订单文件](deno.md) | [实作 01](../practice/01-modules/README.md#learn-f0109) · [自己试](../practice/01-modules/README.md#try-f0109) |
| 10 | [TypeScript 如何让一个错误在页面打开前就暴露](typescript.md) | [实作 02](../practice/02-types/README.md#learn-f0110) · [自己试](../practice/02-types/README.md#try-f0110) |
| 11 | [编译器和转译器怎样处理一行 TypeScript](compilers.md) | [实作 02](../practice/02-types/README.md#learn-f0205) · [自己试](../practice/02-types/README.md#try-f0205) |
| 12 | [Babel 把 TypeScript 变成 JavaScript 后，为什么仍会算错](babel.md) | [实作 02](../practice/02-types/README.md#learn-f0206) · [自己试](../practice/02-types/README.md#try-f0206) |
| 13 | [包管理器怎样把一句 require 变成可调用的函数](package-manager.md) | [实作 03](../practice/03-packages/README.md#learn-f0201) · [自己试](../practice/03-packages/README.md#try-f0201) |
| 14 | [npm 从安装一份依赖到凭锁文件重新安装](npm.md) | [实作 03](../practice/03-packages/README.md#learn-f0202) · [自己试](../practice/03-packages/README.md#try-f0202) |
| 15 | [Yarn 为什么安装成功后找不到 node_modules 也能运行](yarn.md) | [实作 03](../practice/03-packages/README.md#learn-f0203) · [自己试](../practice/03-packages/README.md#try-f0203) |
| 16 | [pnpm 的包存在何处，为什么同一个文件可以被几个项目复用](pnpm.md) | [实作 03](../practice/03-packages/README.md#learn-f0204) · [自己试](../practice/03-packages/README.md#try-f0204) |
| 17 | [前端构建工具把哪些文件变成了能交给浏览器的东西](build-tools.md) | [实作 04](../practice/04-build/README.md#learn-f0207) · [自己试](../practice/04-build/README.md#try-f0207) |
| 18 | [webpack 怎么从一个入口追到整个依赖图](webpack.md) | [实作 04](../practice/04-build/README.md#learn-f0208) · [自己试](../practice/04-build/README.md#try-f0208) |
| 19 | [Vite 开发时打开的是哪份页面，发布时又该交哪一份](vite.md) | [实作 04](../practice/04-build/README.md#learn-f0209) · [自己试](../practice/04-build/README.md#try-f0209) |
| 20 | [Rollup 怎样把两个 ES 模块合成一个文件](rollup.md) | [实作 04](../practice/04-build/README.md#learn-f0210) · [自己试](../practice/04-build/README.md#try-f0210) |
| 21 | [esbuild 的转换、打包和压缩怎样分别看出来](esbuild.md) | [实作 04](../practice/04-build/README.md#learn-f0211) · [自己试](../practice/04-build/README.md#try-f0211) |
| 22 | [Rspack 迁移练习，怎样证明换工具没有改坏页面](rspack.md) | [实作 04](../practice/04-build/README.md#learn-f0212) · [自己试](../practice/04-build/README.md#try-f0212) |
| 23 | [前端代码质量，拿四个能否发现的错误来判断](code-quality.md) | [实作 05](../practice/05-check/README.md#learn-f0605) · [自己试](../practice/05-check/README.md#try-f0605) |
| 24 | [ESLint 读懂了哪些代码，怎样让它指出一处有风险的比较](eslint.md) | [实作 05](../practice/05-check/README.md#learn-f0606) · [自己试](../practice/05-check/README.md#try-f0606) |
| 25 | [Prettier 怎么统一排版，怎样只检查不改文件](prettier.md) | [实作 05](../practice/05-check/README.md#learn-f0607) · [自己试](../practice/05-check/README.md#try-f0607) |
| 26 | [前端测试怎样把「用户能下单」拆成可以判断的事情](frontend-testing.md) | [实作 05](../practice/05-check/README.md#learn-f0601) · [自己试](../practice/05-check/README.md#try-f0601) |
| 27 | [Jest 写出一个测试，再把三个边界放进同一张表](jest.md) | [实作 05](../practice/05-check/README.md#learn-f0602) · [自己试](../practice/05-check/README.md#try-f0602) |
| 28 | [Mocha 怎样知道测试已经完成，断言又是谁来做的](mocha.md) | [实作 05](../practice/05-check/README.md#learn-f0603) · [自己试](../practice/05-check/README.md#try-f0603) |
| 29 | [Cypress 怎样替用户点一次结算，还能等到正确的订单号](cypress.md) | [实作 06](../practice/06-browser/README.md#learn-f0604) · [自己试](../practice/06-browser/README.md#try-f0604) |
| 30 | [前端文档生成怎样把一个按钮的使用说明变成可以看的样例](component-docs.md) | [实作 07](../practice/07-stories/README.md#learn-f0608) · [自己试](../practice/07-stories/README.md#try-f0608) |
| 31 | [Storybook 怎样把一闪而过的提交状态单独留下来](storybook.md) | [实作 07](../practice/07-stories/README.md#learn-f0609) · [自己试](../practice/07-stories/README.md#try-f0609) |
| 32 | [React Styleguidist 怎样把隔壁的 Markdown 变成组件预览](styleguidist.md) | [实作 08](../practice/08-styleguide/README.md#learn-f0610) · [自己试](../practice/08-styleguide/README.md#try-f0610) |
| 33 | [前端性能优化怎样从一个会挪动的按钮开始](web-performance.md) | [实作 09](../practice/09-performance/README.md#learn-f0701) · [自己试](../practice/09-performance/README.md#try-f0701) |
| 34 | [Lighthouse 怎样读一次性能报告，并做有意义的前后对照](lighthouse.md) | [实作 09](../practice/09-performance/README.md#learn-f0702) · [自己试](../practice/09-performance/README.md#try-f0702) |
| 35 | [Web Vitals 把「页面体验不好」拆成三个能分别测量的问题](web-vitals.md) | [实作 09](../practice/09-performance/README.md#learn-f0703) · [自己试](../practice/09-performance/README.md#try-f0703) |

---

[专题首页](../README.md)　·　[从保存文件开始](basics/README.md)　·　[查语法](basics/symbols.md)　·　[逐步看](walk.md)　·　[按词找练习](../practice/index.md)　·　[闭卷自测](../practice/quiz.md)
