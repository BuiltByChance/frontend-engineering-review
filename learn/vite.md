# Vite 开发时打开的是哪份页面，发布时又该交哪一份

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-build/README.md)　·　[独立练习](../practice/04-build/README.md#try-f0209)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)

**需要时回看**　[前端构建工具](build-tools.md)　·　[ES Modules](esm.md)

运行开发命令，改动源码马上能在浏览器看到。把同一个地址发给别人却打不开。用 Vite 的时候，首先要区分**本机开发服务、构建出的静态文件和预览服务**。本专题固定 Vite 7，以项目依赖实际运行的行为为准。

## 从一个很小的入口看起

进入 `practice/04-build` 的练习副本，Node.js 24 下运行 `npm install`，然后运行 `npx vite --host 127.0.0.1`。npx 在已安装好依赖的工程里运行本地 vite 工具。--host 127.0.0.1 让这个开发服务只在本机等待访问。打开终端给出的网址，保持这个窗口运行。

找到 index.html 的关键两行。

```html
<p id="total">计算中</p>
<script type="module" src="./src/main.js"></script>
```

第一行预留一个显示位置。第二行要求加载 JavaScript 模块。Vite 把 HTML 当作工程入口的一部分。浏览器请求到模块时，开发服务会按照需要处理和提供源码及依赖。打开 Network 看 main.js，再看它请求的 price.js。

在 src/main.js 中把 `amount(1250,3)` 改为 `amount(1250,4)`，保存。页面应更新为 50.00 元。开发工具可以用热模块替换（HMR）在运行中替换受支持的模块。当修改没有相应的热更新处理时，也可能重新加载页面。两种方式都能看到新结果，不能仅凭数字变了断定页面的全部内存状态被保留。

## 关掉开发服务，构建发布文件

在开发终端按 Ctrl+C。运行下面两行，第一行结束后才运行第二行。

```sh
npm run vite
npx vite preview --host 127.0.0.1 --outDir out/vite
```

这里有一个容易读错的地方。`npm run vite` 是本项目取的脚本名字，打开 package.json 会发现它实际执行 `vite build --outDir out/vite`。它完成生产构建并退出。第二行则启动预览服务，读取刚才写出的目录。打开预览地址，应看到 50.00 元。

对比原始 index.html 和 out/vite/index.html。原页引用 src/main.js，新页会引用处理后的资源，例如 assets 下面名字含一段内容标识的 JS。这个标识通常叫哈希，是根据内容等信息计算得到的短串，能帮助资源更新时区分文件。具体名字以你的构建为准，不要照抄别人的。

## 做一个能区分三件事的实验

只在源文件把数量从 4 改回 3，保存，先别运行构建。正常刷新预览页，仍应是 50.00 元。停止预览，重新执行构建和预览两行，才会看到 37.50 元。预览读取的是生成文件。交付静态网站时需要发布整个输出目录及其正确路径。vite preview 适合本地检查，不是生产服务器。

## 为什么部署后能打开 HTML 却看不到金额

假如站点发布在 `https://example.com/book/`，生成的页面却去 `/assets/...` 请求文件，开头的斜杠会从主机根目录开始。检查构建的 base 选项与实际部署目录是否配套。可以在副本执行 `npx vite build --base=/book/ --outDir out/book`，只看它生成的 index.html，观察引用如何改变。访问时也要真的在 /book/ 下提供这些资源。

<details>
<summary>迁移题　开发页正确，预览页停在「计算中」，该先看哪个文件？</summary>

先在预览页网络面板确认取到了哪份 index.html、它引用的 JS 是什么地址、状态是否成功。再看控制台是否有模块解析或运行时错误。若脚本成功而 #total 元素不存在，回到 HTML 和页面脚本之间的约定。

</details>

[Vite 生产构建和公开基础路径](https://vite.dev/guide/build)　·　[静态部署与本机预览](https://vite.dev/guide/static-deploy)

## 换个情况，自己判断

Vite 开发服务器能打开网站。要确认将交付给普通静态主机的内容确实可用，应该再做什么？

- **A**　构建后预览实际输出和资源路径
- **B**　截图证明开发服务器首页可以访问
- **C**　把正在运行的开发终端窗口保存成一个文件

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 开发服务器会提供额外转换和更新能力。生产站点需要依赖生成的文件正确工作。

**如果你选了 B**　截图只能表明开发环境这个页面曾经可见，没覆盖生产构建结果。

**如果你选了 C**　终端输出记录不了浏览器真正需要的静态资源。

</details>

---

**继续动手**　[五种构建工具，共用一个验收页面](../practice/04-build/README.md)　·　[独立完成一道变式](../practice/04-build/README.md#try-f0209)

**原始资料**　[vite.dev](https://vite.dev/guide/)

[← webpack](webpack.md)　·　[专题目录](README.md)　·　[Rollup →](rollup.md)
