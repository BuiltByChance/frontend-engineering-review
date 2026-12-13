# 04　五种构建工具，共用一个验收页面

[← 上一章](../03-packages/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-04)　·　[下一章 →](../05-check/README.md)

**验收目标**　确定入口、跟随 import 找到依赖、检查输出目录和脚本加载方式，再用同一组输入验证五份结果。

**实测**　Node.js 24，分别执行 webpack 5、Vite 7、Rollup 4、esbuild 0.27、Rspack 1 的生产构建并用 Chrome 读取产物

<details>
<summary>本章文件 · 7 份</summary>

- [index.html](index.html)
- [package.json](package.json)
- [preview.html](preview.html)
- [rspack.config.cjs](rspack.config.cjs)
- [src/main.js](src/main.js)
- [src/price.js](src/price.js)
- [webpack.config.cjs](webpack.config.cjs)

</details>

## 建立对照组

<a id="learn-f0207"></a>

**先读懂这一步**　[前端构建工具](../../learn/build-tools.md)

<details>
<summary>先修回顾与原始资料 · 前端构建工具</summary>

**前端构建工具（Build Tools）**　构建工具从入口追踪模块和资源，应用转换规则，再把依赖图输出成浏览器可加载的文件。分块决定何时下载哪些代码。

[webpack.js.org](https://webpack.js.org/concepts/)　·　[独立练习](#try-f0207)

</details>

用 Node.js 24 在本章目录执行 `npm install` 和 `npm run build`。各工具使用独立子目录。输入与业务结果相同，输出格式、压缩、默认策略不同，本题只比较功能与产物。示例依赖版本写在 [package.json](package.json)，其中 scripts 就是所有命令的来源。

**[src/price.js](src/price.js)**

```js
export function amount(cents, count) { return cents * count; }
export function debugOnly() { return 'UNUSED_BOOKS_870'; }
```
**[src/main.js](src/main.js)**

```js
import {amount} from './price.js';
const output = document.querySelector('#total');
output.textContent = (amount(1250,3)/100).toFixed(2)+' 元';
```
**[index.html](index.html)**

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>生产构建</title>
<p id="total">计算中</p><script type="module" src="./src/main.js"></script></html>
```

把依赖关系画成 `HTML → main.js → price.js`。main 使用 amount，没有调用 debugOnly。基于模块图判断导出是否被使用，可以帮助移除无副作用的未用代码，通常称为 tree shaking。它与压缩空格、缩短局部变量名是不同的优化。试在生产 JS 中搜索 `UNUSED_BOOKS_870`。若给模块顶层加一个日志副作用，即使不用该导出，也可能必须保留日志。

## webpack 从显式入口出发

<a id="learn-f0208"></a>

**先读懂这一步**　[webpack](../../learn/webpack.md)

<details>
<summary>先修回顾与原始资料 · webpack</summary>

**webpack（Webpack）**　webpack 从入口建立模块图，用 loader 转换具体文件，用插件参与构建过程与产物处理。多个普通 loader 通常从右向左执行。

[webpack.js.org](https://webpack.js.org/concepts/loaders/)　·　[独立练习](#try-f0208)

</details>

**[webpack.config.cjs](webpack.config.cjs)**

```js
const path=require('node:path');
module.exports={
  mode:'production',entry:'./src/main.js',
  output:{path:path.resolve(__dirname,'out/webpack'),filename:'app.js'}
};
```

执行 `npm run webpack`。entry 决定首个模块，output.path 要绝对路径，filename 是文件名。生产模式启用一组优化。若加入 TS，先考虑是否需要类型检查以及由哪个 loader 处理语法。插件可以介入构建生命周期，例如生成 HTML。当前配置只交付 app.js，不能假设它自动复制了 HTML。

## Vite 把入口 HTML 也纳入构建

<a id="learn-f0209"></a>

**先读懂这一步**　[Vite](../../learn/vite.md)

<details>
<summary>先修回顾与原始资料 · Vite</summary>

**Vite**　Vite 的开发服务器利用原生 ES 模块和即时转换提供模块热更新。生产构建则生成适合部署的优化资源，两者目的不同。

[vite.dev](https://vite.dev/guide/)　·　[独立练习](#try-f0209)

</details>

`npx vite --host 127.0.0.1` 开发时访问终端提供的地址，改源文件观察浏览器更新。Ctrl+C 后执行 `npm run vite`，打开 out/vite/index.html 的文本，查看其脚本引用如何指向带哈希的文件。用 `npx vite preview --host 127.0.0.1 --outDir out/vite` 预览。发布在子目录时要配置对应 base。源页面开发成功而静态部署白屏，先看 HTML 引用的绝对路径。这里固定 Vite 7，升级大版本后再核对其构建后端与配置。

## Rollup 按目标格式输出

<a id="learn-f0210"></a>

**先读懂这一步**　[Rollup](../../learn/rollup.md)

<details>
<summary>先修回顾与原始资料 · Rollup</summary>

**Rollup**　Rollup 以模块为单位分析导入导出关系，按目标格式打包应用或库。它能在保持程序行为的前提下移除未使用的代码。

[rollupjs.org](https://rollupjs.org/introduction/)　·　[独立练习](#try-f0210)

</details>

`npm run rollup` 对应 `rollup src/main.js --file out/rollup/app.js --format es`。打开输出，可以直接把计算和更新页面的代码对上。需要发布可复用库时，可针对目标给出 ES 模块或 CommonJS 输出，并考虑哪些运行时依赖应被标记为 external。动态导入导致多块产物时，改用输出目录并保留相对引用。本例只有一个入口和静态依赖。

## esbuild 区分转换与打包

<a id="learn-f0211"></a>

**先读懂这一步**　[esbuild](../../learn/esbuild.md)

<details>
<summary>先修回顾与原始资料 · esbuild</summary>

**esbuild**　esbuild 提供快速转换、打包和压缩功能。它能解析 TypeScript 并移除类型语法，转换主要按单个文件进行。

[esbuild.github.io](https://esbuild.github.io/content-types/#typescript)　·　[独立练习](#try-f0211)

</details>

`npm run esbuild` 使用 `--bundle --minify --format=esm`。删除 --bundle 另输出到 out/single.js，打开文件观察对 price.js 的引用是否仍在。仅转换入口语法不保证依赖已经包含。部署时若只上传这一个文件，页面可能请求不到相邻依赖。esbuild 可以去除 TS 语法，仍要另设类型检查。

## Rspack 用相同边界验收迁移

<a id="learn-f0212"></a>

**先读懂这一步**　[Rspack](../../learn/rspack.md)

<details>
<summary>先修回顾与原始资料 · Rspack</summary>

**Rspack**　Rspack 使用 Rust 实现打包核心，并提供兼容许多 webpack 配置、loader 和插件的接口，适合评估既有工程的构建迁移。

[rspack.rs](https://rspack.rs/guide/start/introduction)　·　[独立练习](#try-f0212)

</details>

**[rspack.config.cjs](rspack.config.cjs)**

```js
const path=require('node:path');
module.exports={
  mode:'production',entry:'./src/main.js',
  output:{path:path.resolve(__dirname,'out/rspack'),filename:'app.js'}
};
```

执行 `npm run rspack`。保留入口与输出文件名，改用独立路径，便于并行对照。现有 webpack 项目迁移时先列出 loader、插件和环境变量。从单入口跑通，再逐一恢复 CSS、图片、懒加载和插件。配置形似不保证插件在不同版本完全兼容。

## 打开实际产物

在本章目录启动 `python -m http.server 8344 --bind 127.0.0.1`。打开 `http://127.0.0.1:8344/preview.html` 逐个点四个链接。另开一个终端在同目录运行 `python -m http.server 8345 --bind 127.0.0.1 --directory out/vite`，访问 `http://127.0.0.1:8345/`。五种页面都应显示 37.50 元。在 Network 中核对脚本实际来自 out 而非 src。预览页为四个单文件输出提供共同宿主，Vite 使用自己生成的 HTML。

**[preview.html](preview.html)**

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>产物对照</title>
<nav><a href="?engine=webpack">webpack</a> <a href="?engine=rollup">Rollup</a>
<a href="?engine=esbuild">esbuild</a> <a href="?engine=rspack">Rspack</a></nav>
<p id="total">计算中</p>
<script type="module">
const selected=new URLSearchParams(location.search).get('engine')||'webpack';
if(['webpack','rollup','esbuild','rspack'].includes(selected)){
  await import('./out/'+selected+'/app.js');
}
</script></html>
```

## 变式

把数量改为 4，只重建 Rollup。强制刷新五个生产页，记录哪些已变为 50.00 元。再重建全部并重新核对。

<details>
<summary>验收标准</summary>

第一次只有 Rollup 改变。若其他也变了，检查是否打开了开发服务或原始 index.html。若全都没有改变，先检查命令工作目录、请求路径和缓存。最终五份均为 50.00 元。不要只凭生成了文件就认定应用成功运行。

</details>

[webpack 指南](https://webpack.js.org/guides/getting-started/) · [Vite 生产构建](https://vite.dev/guide/build) · [Rollup](https://rollupjs.org/introduction/) · [esbuild](https://esbuild.github.io/getting-started/) · [Rspack](https://rspack.rs/guide/start/quick-start)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0207"></a>

### 前端构建工具（Build Tools）

让五个构建目标都处理一次单价变更。怎样排除「仍开着旧产物」的情况？

<details>
<summary>核对做法与结果</summary>

统一修改入口输入，例如 1350 × 3，分别重新构建并从各自输出页加载。检查网络路径和显示的 40.50 元。文件体积不同不等于业务结果不同。

[回看讲解](#learn-f0207)

</details>

<a id="try-f0208"></a>

### webpack（Webpack）

在 webpack 配置里更换输出文件名，故意先不改 HTML，观察页面和网络结果。

<details>
<summary>核对做法与结果</summary>

核对 entry、output.path 与 filename。旧目录可能还保留旧文件，最好用新输出目录。HTML 必须引用真正生成的文件，重新加载后检查 #total。

[回看讲解](#learn-f0208)

</details>

<a id="try-f0209"></a>

### Vite

改一个模块让 Vite 开发页更新，然后只访问已生成的生产目录，比较新旧内容。

<details>
<summary>核对做法与结果</summary>

开发服务器按需处理模块。生产目录在重新运行 build 前仍是上一次产物。检查生成的 index.html 引用了哪个带散列的脚本，使用 preview 指向对应输出目录。

[回看讲解](#learn-f0209)

</details>

<a id="try-f0210"></a>

### Rollup

给 price.js 增加一个从未导入的纯导出，使用 Rollup 产出 ES 模块。它是否还在文件中？

<details>
<summary>核对做法与结果</summary>

搜索唯一常量，并确认正在使用的 amount 仍有效。未使用且无可见副作用的代码可被移除。再给模块加入可观察的顶层行为，对比摇树条件。

[回看讲解](#learn-f0210)

</details>

<a id="try-f0211"></a>

### esbuild

使用 esbuild 对同一入口先仅转换，再加 --bundle。移动入口文件后，哪份还需要原依赖路径？

<details>
<summary>核对做法与结果</summary>

比对输出中是否仍有指向 price.js 的 import。打包会跟随可解析依赖，单文件转换通常保留外部引用。测试前确认输出格式与 script 的加载方式一致。

[回看讲解](#learn-f0211)

</details>

<a id="try-f0212"></a>

### Rspack

用现有 webpack 项目试迁到 Rspack，先只替换构建器，写一份最小验收表。

<details>
<summary>核对做法与结果</summary>

核对入口、模式、输出文件、浏览器目标、所用 loader 与插件兼容性。用相同 HTML 结构验证金额，比较未使用标记，构建速度应在同一环境重复测量。

[回看讲解](#learn-f0212)

</details>

---

[← 上一章](../03-packages/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-04)　·　[下一章 →](../05-check/README.md)
