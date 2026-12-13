# Rspack 迁移练习，怎样证明换工具没有改坏页面

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-build/README.md)　·　[独立练习](../practice/04-build/README.md#try-f0212)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[webpack](webpack.md)　·　[前端构建工具](build-tools.md)

已有一个能用 webpack 构建的页面，团队想尝试 Rspack。Rspack 是基于 Rust 实现核心能力、对齐许多 webpack 用法与配置的构建工具。能认出配置只是开始，先把原项目哪些行为一定要保留列成验收条件。

## 先固定一个对照

用 Node.js 24 在 `practice/04-build` 副本执行 `npm install`。先运行 `npm run webpack`，记下产物位置 out/webpack/app.js。预期在宿主页面能找到 id 为 total 的段落，运行后看到 37.50 元。保持业务文件不变，再观察 rspack.config.cjs。

```js
const path = require('node:path');
module.exports = {
  mode: 'production',
  entry: './src/main.js',
  output: {
    path: path.resolve(__dirname, 'out/rspack'),
    filename: 'app.js'
  }
};
```

module.exports 对外提供配置对象，entry 仍是同一个业务入口。path.resolve 根据配置所在目录算出另一个绝对输出目录，最后一段从 webpack 变成 rspack。两份产物不会覆盖，比较时可以随时切换。mode 沿用生产模式，这样就没有一边开发一边生产的明显差异。

## 看实际执行的是哪个程序

运行 `npm run rspack`。对应脚本是 `rspack build --config rspack.config.cjs`。第一个词是命令行程序，build 表示执行构建，--config 后接选定的配置。终端完成后核对 `out/rspack/app.js` 的更新时间。

在同一目录执行 `python -m http.server 8344 --bind 127.0.0.1`，打开 `http://127.0.0.1:8344/preview.html`。点击 webpack 与 Rspack 两个链接，对照 Network 中实际加载的地址。页面都显示 37.50 元只是第一次检查。再把副本源代码数量改为 4，分别重新构建，两份都应显示 50.00 元。

## 为什么两份 JS 不必逐字相同

工具可能采用不同的局部变量名、压缩方式或模块运行辅助代码。更有意义的检查包括导入路径是否有效、页面行为是否一致、异步块能否加载、样式与图片是否可见，以及错误堆栈能否定位到源码。此例只覆盖一个 JS 入口，真实项目要把加载器、插件、环境变量与资源规则逐项放回。性能比较还要控制硬件、缓存、输入规模和测量次数。

<details>
<summary>迁移题　切换 Rspack 后，只有包含图片的页面失效。第一步是撤回所有配置吗？</summary>

先保留运行正常的 JS 对照，检查浏览器实际请求的图片路径、响应状态及输出目录是否有对应文件，再核对资源规则、公开基础路径和相关插件支持。把只含一张图片的最小页面跑通后，再合回完整项目，可以把问题缩小到某一项配置。

</details>

## 换个情况，自己判断

把已有 webpack 小项目迁到 Rspack。新工具显示构建成功，接下来哪种证据最有用？

- **A**　只看哪边终端输出的文字更少
- **B**　要求两份压缩代码的每一个字节都相同
- **C**　两份产物使用相同的场景做对照

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 迁移目标包含运行结果，插件和资源路径差异往往要到加载时才能观察。

**如果你选了 A**　日志详细程度不等于用户看到的功能是否一致。

**如果你选了 B**　不同工具可能生成不同的变量名与结构，字节差异本身不必然代表行为变了。

</details>

---

**继续动手**　[五种构建工具，共用一个验收页面](../practice/04-build/README.md)　·　[独立完成一道变式](../practice/04-build/README.md#try-f0212)

**原始资料**　[rspack.rs](https://rspack.rs/guide/start/introduction)

[← esbuild](esbuild.md)　·　[专题目录](README.md)　·　[前端代码质量 →](code-quality.md)
