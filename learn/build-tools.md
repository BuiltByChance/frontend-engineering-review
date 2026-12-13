# 前端构建工具把哪些文件变成了能交给浏览器的东西

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-build/README.md)　·　[独立练习](../practice/04-build/README.md#try-f0207)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[赋值、字符串、真假、条件与逐行跟踪](basics/thinking.md)　·　[Node.js、npm、模块和 import](basics/modules.md)

**需要时回看**　[ES Modules](esm.md)　·　[包管理器](package-manager.md)

两个开发者在本地各写了一个 JavaScript 文件，一个算金额，另一个把金额放进网页。交付网站时，希望代码能被目标浏览器理解、引用路径都能找到，而且不用把整个开发目录发给用户。构建工具读取源码和配置，按规则处理依赖、转换内容并写出一组可以使用的文件。这些输出叫构建产物。

## 先看不经过打包时，页面怎样自己运行

在 `practice/04-build` 运行 `python -m http.server 8344 --bind 127.0.0.1`，用浏览器访问 `http://127.0.0.1:8344/`。打开开发者工具的 Network 面板再刷新。找这三个文件。

```text
index.html
  └─ src/main.js
        └─ src/price.js
```

HTML 里 `<script type="module" src="./src/main.js">` 告诉浏览器从 main.js 开始。main.js 第一行 import 说它还需要同目录的 price.js。price.js 提供相乘的函数。浏览器支持这个简单的模块关系，直接就能画出 37.50 元。

把关系画成这样的有向图叫依赖图。箭头表示「要用到」。项目大了，图还会包含其他包、图片、样式和动态加载的模块。**入口**是工具开始分析的起点。工具可能从 HTML 进入，也可能直接把 main.js 当作入口。

## 执行第一次构建

保留刚才的服务，另开同目录终端，使用 Node.js 24 依次执行 `npm install`、`npm run rollup`。打开新出现的 `out/rollup/app.js`。现在你会看到金额函数和页面操作被组织到同一份文件里。访问 `http://127.0.0.1:8344/preview.html?engine=rollup`。开发者工具中应能找到 out/rollup/app.js，数值仍是 37.50 元。

## 把四种常见操作分开验证

| 操作 | 输入 | 在产物中看什么 |
| --- | --- | --- |
| 转换语法 | 新语法或带类型的源码 | 目标是否能识别，类型标注是否已移除 |
| 打包 | 入口与它依赖的模块 | 被用到的代码组合进了哪些文件 |
| 移除未使用代码 | 图中没有被使用且可安全移除的部分 | 搜索示例里的 `UNUSED_BOOKS_870` |
| 压缩 | 可执行的源码 | 是否缩短局部名字、减少空白、简化表达式 |

第三项经常叫 tree shaking。打开 src/price.js，你会发现它除了 amount 还导出了 debugOnly，但 main.js 没用到后者。若在 price 顶层直接加入 `console.log('价格模块被执行')`，这行本身会产生可观察的影响，叫副作用。即使一个导出没用，工具也得考虑模块其他行为是否必须保留。

## 用同一道问题检查五份结果

执行 `npm run build`，顺序调用本章五种工具。四种工具生成的脚本用共同的 preview.html 加载，Vite 在本例里自己处理 HTML，需按实作用另一个静态目录打开。比较时先看每份页面输入与输出是否相同，再比较依赖关系、资源路径与实际大小。压缩设置和入口不同，不能从几个字节就给工具排速度名次。

<details>
<summary>独立题　只修改 src/main.js 的数量为 4，原始页面和已构建页面会同时变化吗？</summary>

这个简单静态服务没有自动构建。原始页面重新取源码后可显示 50.00 元，原产物仍是 37.50 元。只跑一次 `npm run rollup`，应只有 Rollup 对照页更新。若看到不同结果，先确认实际加载的是 src 还是 out，再检查缓存和构建命令。

</details>

## 换个情况，自己判断

源码 index.html 指向尚未转换的 JSX，构建后目录里是另一份 HTML 和带指纹的脚本。准备部署普通静态站点时应该核对什么？

- **A**　从生成的 HTML 追到它引用的文件
- **B**　只上传一个生成的脚本，页面入口保留原样
- **C**　只上传源 JSX，浏览器会自行安装所有构建插件

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 入口里的文件名、目录和脚本内容必须相符，生产浏览器要能按这些路径拿到可执行代码。

**如果你选了 B**　旧入口仍指向原来的地址，可能根本不会请求新文件。

**如果你选了 C**　普通浏览器不替项目执行开发环境里的转换和依赖安装。

</details>

---

**继续动手**　[五种构建工具，共用一个验收页面](../practice/04-build/README.md)　·　[独立完成一道变式](../practice/04-build/README.md#try-f0207)

**原始资料**　[webpack.js.org](https://webpack.js.org/concepts/)

[← pnpm](pnpm.md)　·　[专题目录](README.md)　·　[webpack →](webpack.md)
