# Rollup 怎样把两个 ES 模块合成一个文件

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-build/README.md)　·　[独立练习](../practice/04-build/README.md#try-f0210)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)

**需要时回看**　[前端构建工具](build-tools.md)　·　[ES Modules](esm.md)

如果要交付一份价格计算库或一个页面脚本，常常关心三个问题。从哪个文件开始？哪些导出真的被用到？最终希望别人用什么模块格式加载？Rollup 是能从模块关系出发生成目标文件的构建工具。先用两个小文件看它做了什么。

## 先判断哪些代码会到达浏览器

打开 `practice/04-build/src/price.js`。它同时导出两个函数。

```js
export function amount(cents, count) { return cents * count; }
export function debugOnly() { return 'UNUSED_BOOKS_870'; }
```

`export` 只是允许其他模块取用这个名字。main.js 只导入 amount，调用 `amount(1250,3)`。假如从 main.js 出发完全没有地方读取 debugOnly，它也没有必须发生的外部行为，打包时就可能移除未被使用的那部分代码。

## 从命令行看三个决定

用 Node.js 24，在 `practice/04-build` 副本运行 `npm install`，再运行 `npm run rollup`。它在清单中代表下面的命令。无需在系统里再装一份全局 Rollup。

```text
rollup src/main.js --file out/rollup/app.js --format es
```

第一个路径是入口。--file 指这次写出的单个文件。--format es 指输出采用 ES 模块格式，也可以为其他使用方式选择不同格式。打开 app.js，先搜索 amount 和价格计算，再找 `UNUSED_BOOKS_870`。本例能保留计算而消除未被使用的导出。没有压缩成一行不影响这个判断。

执行 `python -m http.server 8344 --bind 127.0.0.1`。访问 `http://127.0.0.1:8344/preview.html?engine=rollup`，应显示 37.50 元。Network 面板里能确认浏览器实际读的是哪个 app.js。

## 只改入口再构建一次

换个目标。希望发布给其他人调用的库，直接把 price.js 当作入口。用项目本地的 Rollup 执行以下命令。

```sh
npx rollup src/price.js --file out/library.mjs --format es
```

这时打开 library.mjs，为什么 debugOnly 又在了？作为库的入口，它公开的名字可能被下游消费者使用，工具不能因为当前项目还没有调用就认定没人需要。若库不想公开调试函数，可以写专门的库入口，只重新导出希望别人调用的名字。

若未来遇到按需 import 产生多个代码块，输出通常改用目录模式 --dir。若依赖预期由使用者另行提供，可以配置 external，表明它是外部依赖。交付前要确认使用方也知道去哪取得它。

<details>
<summary>迁移题　给 price.js 顶层加一行 console.log('loaded')，为什么 debugOnly 可以消失，日志可能还在？</summary>

导出函数在本例没有人调用，删除它不会改变页面行为。顶层日志在模块执行时就发生，删除它会改变可见行为。用有无副作用来判断哪些操作能安全移除，再到实际产物核对。

</details>

## 换个情况，自己判断

Rollup 构建时，一个模块同时导出 used 和 spare，入口只使用 used，spare 是无副作用的普通函数。为什么成品里可能找不到 spare？

- **A**　所有函数名较长的代码一定会被删除
- **B**　浏览器下载之后替你改写了磁盘上的构建产物
- **C**　构建时去掉了不影响结果的未用代码

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 静态导入导出使这种分析成为可能。若模块还会产生外部可见的效果，仍要保留必要工作。

**如果你选了 A**　压缩改名和删除无用逻辑是两件事，名字长度不能说明代码是否会被用到。

**如果你选了 B**　查看的是已生成的文件，变化发生在构建阶段。

</details>

---

**继续动手**　[五种构建工具，共用一个验收页面](../practice/04-build/README.md)　·　[独立完成一道变式](../practice/04-build/README.md#try-f0210)

**原始资料**　[rollupjs.org](https://rollupjs.org/introduction/)

[← Vite](vite.md)　·　[专题目录](README.md)　·　[esbuild →](esbuild.md)
