# 01　一段 JavaScript 在哪里运行

[目录](../README.md)　·　[本章自测](../quiz.md#test-01)　·　[下一章 →](02-toolchain.md)

> 同一段代码为什么能在浏览器里显示列表，在命令行里却找不到 document？

<a id="term-01"></a>

## 前端工程化

**第一次学**　[前端工程化从「换一台电脑还能算对吗」开始](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/frontend-engineering.md)

**边做边看**　[04.01　把同一段逻辑交给三个运行时与三种模块系统](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#learn-f0101)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#try-f0101)

把依赖安装、源代码转换、校验、测试和交付固定为可重复的步骤。每一步都要明确输入、产物和失败条件。

**例子**　新同事取到代码，按锁文件安装依赖，运行检查和构建，最终在产物目录看到网页与带哈希的脚本。

**辨析**　本地开发服务器能打开首页，仍需检查正式构建和部署路径。

**合上笔记想一想**　为什么交付前还要用生产产物预览一次？

原始资料　[MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Overview)

<a id="term-02"></a>

## 前端模块化

**第一次学**　[前端模块化怎么决定一段代码该放在哪个文件](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/modularity.md)

**边做边看**　[04.01　把同一段逻辑交给三个运行时与三种模块系统](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#learn-f0102)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#try-f0102)

把程序按职责拆分，模块只导出外部需要的接口。导入关系构成依赖图，决定哪些代码需要一起加载。

**例子**　购物车和订单页都从 `money.js` 导入同一个格式化函数，各自的局部变量互不影响。

**辨析**　拆成多个文件后仍向全局对象写同一个名字，依旧可能互相覆盖。

**合上笔记想一想**　两个文件都有同名变量，怎样防止它们互相干扰？

原始资料　[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

<a id="term-03"></a>

## ES Modules（ESM）

**第一次学**　[ES Modules 的 import 怎样找到文件里的函数](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/esm.md)

**边做边看**　[04.01　把同一段逻辑交给三个运行时与三种模块系统](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#learn-f0103)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#try-f0103)

ES 标准模块用 `export` 声明接口，用静态 `import` 建立可分析的依赖关系。导入方读取的是导出方维护的实时绑定。

**例子**　模块导出计数值和递增函数，调用函数后再次读取导入值，会看见新数值。按需加载可用 `import()`。

**辨析**　导入方不能直接给这个绑定重新赋值。在 Node.js 中，还需注意扩展名和包的模块类型。

**合上笔记想一想**　导入的计数值为什么会变化，调用方能直接给它赋值吗？

原始资料　[nodejs.org](https://nodejs.org/api/esm.html)

<a id="term-04"></a>

## CommonJS（CJS）

**第一次学**　[CommonJS 中 require 取到什么，为什么给 exports 赋值没生效](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/commonjs.md)

**边做边看**　[04.01　把同一段逻辑交给三个运行时与三种模块系统](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#learn-f0104)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#try-f0104)

Node.js 的传统模块机制用 `require()` 同步取得模块导出值。每个文件有私有作用域，首次加载后通常按解析后的文件名缓存。

**例子**　在 `tax.cjs` 中写 `module.exports = calcTax`，调用方就能用 `require('./tax.cjs')` 取得函数。

**辨析**　单写 `exports = calcTax` 只改了局部变量指向，无法替换实际导出值。

**合上笔记想一想**　为什么导出函数后，调用方取得的仍是空对象？

原始资料　[nodejs.org](https://nodejs.org/api/modules.html)

<a id="term-05"></a>

## AMD（Asynchronous Module Definition）

**第一次学**　[AMD 怎样让浏览器等到依赖下载完再执行代码](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/amd.md)

**边做边看**　[04.01　把同一段逻辑交给三个运行时与三种模块系统](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#learn-f0105)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#try-f0105)

AMD 用依赖列表和工厂函数描述模块。RequireJS 等加载器可以异步取得浏览器端脚本，等依赖就绪再调用工厂函数。

**例子**　`define(['cart'], cart => cart.total())` 表示先取得购物车模块，再算出当前总价作为导出值。

**辨析**　浏览器原生模块没有内置 `define`。维护旧项目时要查找负责解析模块标识的加载器。

**合上笔记想一想**　为什么把 AMD 文件直接改成模块脚本仍提示 define 未定义？

原始资料　[requirejs.org](https://requirejs.org/docs/whyamd.html)

<a id="term-06"></a>

## JavaScript 运行时（Runtime）

**第一次学**　[JavaScript 运行时为什么能执行乘法，却找不到网页](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/js-runtime.md)

**边做边看**　[04.01　把同一段逻辑交给三个运行时与三种模块系统](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#learn-f0106)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#try-f0106)

运行时把执行语言的引擎和宿主提供的能力组合在一起。语言规定表达式如何求值，宿主决定哪些外部资源可用。

**例子**　`Array.map` 属于语言能力，页面元素来自浏览器 DOM，本地文件访问则依赖具体运行时及其权限。

**辨析**　两个环境都能解析同一段语法，依然可能提供不同的全局对象和模块解析规则。

**合上笔记想一想**　一段代码语法正确却缺少全局对象，该查哪一层？

原始资料　[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)

<a id="term-07"></a>

## Node.js

**第一次学**　[Node.js 从运行一个脚本到读文件、提供一个网页接口](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/nodejs.md)

**边做边看**　[04.01　把同一段逻辑交给三个运行时与三种模块系统](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#learn-f0107)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#try-f0107)

Node.js 让 JavaScript 在浏览器之外运行，提供文件系统、网络和进程等接口，常用于服务端程序和前端构建脚本。

**例子**　构建脚本借助 `node:fs` 读取目录并生成文章索引，浏览器收到的只需是已经生成的数据文件。

**辨析**　Node.js 也提供若干 Web API，但默认没有承载网页的 `document`，共享模块要隔离 DOM 操作。

**合上笔记想一想**　为什么能在 Node.js 里调用 fetch，却不能直接更新网页标题？

原始资料　[nodejs.org](https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser)

<a id="term-08"></a>

## Bun

**第一次学**　[Bun 怎样运行已有脚本，并为一个函数写两种测试](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/bun.md)

**边做边看**　[04.01　把同一段逻辑交给三个运行时与三种模块系统](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#learn-f0108)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#try-f0108)

Bun 将 JavaScript 运行时、依赖安装、测试和打包工具放进同一套命令，也能直接运行包含 TypeScript 语法的文件。

**例子**　`bun run report.ts` 执行报表脚本，`bun test` 运行测试。前者能启动只说明完成了必要的转换并进入执行阶段。

**辨析**　运行时去除类型注解不会证明类型关系正确。迁移 Node.js 项目还要验证所用 API 的兼容性。

**合上笔记想一想**　Bun 已经运行了 TypeScript，为什么还要独立做类型检查？

原始资料　[bun.sh](https://bun.sh/docs/runtime)

<a id="term-09"></a>

## Deno

**第一次学**　[Deno 为什么能算出金额，却不能直接读取订单文件](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/deno.md)

**边做边看**　[04.01　把同一段逻辑交给三个运行时与三种模块系统](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#learn-f0109)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/01-modules/README.md#try-f0109)

Deno 为文件、网络等敏感操作设置权限边界。脚本可使用标准 Web API，读取本地数据等操作则需要相应授权。

**例子**　读取 `./data` 下的报表时，可为该次运行授予 `--allow-read=./data`，不必开放整个文件系统。

**辨析**　读取数据文件的权限不自动带来网络权限。自动化环境还需考虑无法交互确认的情况。

**合上笔记想一想**　已授予目录读取权限，程序为什么仍可能无法上传结果？

原始资料　[docs.deno.com](https://docs.deno.com/runtime/fundamentals/security/)

<a id="term-10"></a>

## TypeScript（JavaScript 的类型超集）

**第一次学**　[TypeScript 如何让一个错误在页面打开前就暴露](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/typescript.md)

**边做边看**　[04.02　给订单金额加上静态检查和运行时边界](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/02-types/README.md#learn-f0110)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/02-types/README.md#try-f0110)

TypeScript 在 JavaScript 之上加入静态类型检查和类型推断。编译成 JavaScript 时，多数纯类型信息会被擦除。

**例子**　把字符串 `'3'` 传给声明接收 `number` 的数量计算函数，类型检查器会在运行前报告参数不匹配。

**辨析**　给接口响应写类型断言不会验证真实数据。边界处仍需检查字段是否存在及其取值类型。

**合上笔记想一想**　为什么给网络返回值标注类型后还需要运行时校验？

原始资料　[typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)

## 串联练习

回到本章开头的问题，先画出或口述你的处理步骤。

<details>
<summary>对照一个具体场景</summary>

把商品总价函数和页面更新函数拆进两个模块。用命令行算出两件单价 15 元的商品共 30 元，再让浏览器把结果写入页面。若命令行启动时就报错，检查计算模块是否在顶层访问了 DOM。

</details>

[目录](../README.md)　·　[本章自测](../quiz.md#test-01)　·　[下一章 →](02-toolchain.md)
