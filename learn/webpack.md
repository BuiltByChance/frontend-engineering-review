# webpack 怎么从一个入口追到整个依赖图

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-build/README.md)　·　[独立练习](../practice/04-build/README.md#try-f0208)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端构建工具](build-tools.md)　·　[CommonJS](commonjs.md)

开发目录里有 main.js 和 price.js。浏览器显示一行金额需要两个文件配合。webpack 从入口沿着 import 等依赖关系找到相关模块，把模块按规则组织成一个或多个可交付的文件。本例先学最小配置，知道**读哪里，写哪里，谁把它引入网页**。

## 在本章副本跑起来

用 Node.js 24，进入 `practice/04-build` 的练习副本，先 `npm install`，再 `npm run webpack`。第二个命令在 package.json 里对应 `webpack --config webpack.config.cjs`，用 --config 指定让工具读取的配置文件。打开这个文件。

```js
const path = require('node:path');
module.exports = {
  mode: 'production',
  entry: './src/main.js',
  output: {
    path: path.resolve(__dirname, 'out/webpack'),
    filename: 'app.js'
  }
};
```

- .cjs 指明这份文件由 Node 按 CommonJS 执行。require 拿到 Node 自带的路径工具，module.exports 把整个配置对象交给 webpack。
- mode 为 production，使用面向发布的一组默认优化。生成的文件可能被压成一行，难读不等于程序损坏。
- entry 给开始分析的 JavaScript 入口。本次在章节目录运行，webpack 从 src/main.js 读到 `import {amount} from './price.js'`，再相对 main.js 去找 price.js。
- output 下左边的 path 是配置项名，右边的 path 是第一行拿来的工具。__dirname 是当前 CommonJS 文件所在目录。resolve 把这里和 out/webpack 组合成绝对路径。
- filename 是产物名字。整个位置因此是章节目录下的 `out/webpack/app.js`。

## 生成了 JS，为什么页面还可能没有变化

从同一目录执行 `python -m http.server 8344 --bind 127.0.0.1`，访问 `http://127.0.0.1:8344/preview.html?engine=webpack`。在 Network 里找 `/out/webpack/app.js`，再检查页面显示 37.50 元。只打开原始 index.html，会执行 src/main.js，不会检查刚构建的 app.js。

产物是脚本，需要在页面中找到 `id="total"` 的段落。若单独拿 Node 执行这份浏览器脚本，可能因为找不到 document 失败。构建在 Node 里完成，产物实际运行的环境是浏览器，这两个位置要分清。

## 再改一次配置

将配置中的 filename 改为 `'receipt.js'`。重新构建，找出新文件。原来的 app.js 可能仍留在目录里，所以默认对照页可能仍显示旧金额。在副本的 preview.html 里找到导入脚本路径，把 webpack 对应的目标文件改成 receipt.js，确认 Network 的实际地址已变。还原文件名后再做其他实作。

## 以后遇到 loader 和 plugin

如果 price.js 改成含类型的 .ts 文件，工具要知道哪些文件匹配转换规则、交给哪种转换器。webpack 中 loader 在模块内容处理时发挥作用。插件（plugin）可接入更广的构建过程，例如根据实际输出文件名生成 HTML。现在的例子只配置简单 JS，没有专门生成入口 HTML 的插件。要新增一种能力，应先明确它要处理单个模块还是构建全局。

<details>
<summary>迁移题　报错指向 ./price.js，webpack.config.cjs 与 main.js 不在同一目录，应从哪里找？</summary>

先看是哪一行导入。若来自 src/main.js，`./price.js` 是相对于 main.js 的依赖请求，应找 src/price.js。工具开始找 entry 的基准和模块内部相对导入的基准不完全一样。

</details>

[webpack 的入口](https://webpack.js.org/concepts/entry-points/)　·　[输出路径](https://webpack.js.org/concepts/output/)　·　[插件](https://webpack.js.org/concepts/plugins/)

## 换个情况，自己判断

webpack 从 main.js 进入，它静态导入 amount.js。旁边的 old.js 从没被任何入口引用，工程没有额外复制步骤。old.js 会自动因为在同一目录就进包吗？

- **A**　通常不会，构建器没有引用它的线索
- **B**　会，因为 old.js 的扩展名是 .js
- **C**　会，因为所有同级文件都必须打包

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 构建从入口追踪依赖。仅仅位于同一个目录不能让文件自动成为依赖图的一部分。

**如果你选了 B**　文件类型影响怎样处理它，但不保证它先被纳入构建。

**如果你选了 C**　按目录全部收集是另一种处理规则，这份配置使用入口和依赖关系。

</details>

---

**继续动手**　[五种构建工具，共用一个验收页面](../practice/04-build/README.md)　·　[独立完成一道变式](../practice/04-build/README.md#try-f0208)

**原始资料**　[webpack.js.org](https://webpack.js.org/concepts/loaders/)

[← 前端构建工具](build-tools.md)　·　[专题目录](README.md)　·　[Vite →](vite.md)
