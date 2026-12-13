# 09　静态站点、部署与跨平台体验

[← 上一章](08-rendering.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-09)　·　[动手实验 →](../lab/README.md)

> 生成网页、把网页发布出去、让它离线可用，这三件事分别需要什么？

<a id="term-01"></a>

## 静态站点生成器（Static Site Generator）

**第一次学**　[静态站点生成器怎样把两条文字做成一座能点击的网站](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/static-generator.md)

**边做边看**　[07.03　Gatsby 把页面组件和构建期查询变成静态文件](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/03-gatsby/README.md#learn-f0901)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/03-gatsby/README.md#try-f0901)

静态站点生成器在构建时读取内容和模板，产出可由文件服务器分发的 HTML 与其他资源。SSG 描述生成策略，生成器负责实现它。

**例子**　三篇 Markdown 文章套用一个布局模板，构建后可得到三份文章页以及按发布日期排列的索引页。

**辨析**　生成器能够预先写好页面。需要实时查询的内容，还要通过浏览器请求或额外的服务端能力实现。

**合上笔记想一想**　哪些工作适合提前构建，哪些必须留到访客打开页面以后？

原始资料　[jekyllrb.com](https://jekyllrb.com/docs/)

<a id="term-02"></a>

## Gatsby

**第一次学**　[Gatsby 怎样把构建时查到的免运门槛写进网页](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/gatsby.md)

**边做边看**　[07.03　Gatsby 把页面组件和构建期查询变成静态文件](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/03-gatsby/README.md#learn-f0902)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/03-gatsby/README.md#try-f0902)

Gatsby 基于 React，默认可在构建期预渲染页面，再由浏览器接管交互。它也提供延迟静态生成与服务端渲染等选项。

**例子**　把热门文章预先构建好，冷门归档用延迟静态生成，等到有人首次访问某篇文章时再生成对应页面。

**辨析**　推迟生成可以缩短首次构建，但会让部分工作移到访问阶段，部署平台也需具备相应能力。

**合上笔记想一想**　为什么把所有文章都改成延迟生成后，不能只检查构建耗时？

原始资料　[gatsbyjs.com](https://www.gatsbyjs.com/docs/conceptual/rendering-options/)

<a id="term-03"></a>

## Hugo

**第一次学**　[Hugo 里一篇 Markdown 怎样变成页面和目录上的一条链接](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/hugo.md)

**边做边看**　[07.04　Hugo 用两套模板生成带目录的帮助站](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/04-hugo/README.md#learn-f0903)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/04-hugo/README.md#try-f0903)

Hugo 以内容文件、布局模板和站点配置为输入，适合组织文档、博客与分类页，提供本地预览和正式构建命令。

**例子**　将文章标记为草稿，用 `hugo server -D` 预览，再执行默认的 `hugo` 构建，草稿通常不会出现在正式产物里。

**辨析**　本地预览参数可能包含额外内容。部署前先看输出目录，检查草稿状态、发布时间和目标路径。

**合上笔记想一想**　为什么本地预览能读到的文章，在默认构建目录里找不到？

原始资料　[gohugo.io](https://gohugo.io/getting-started/quick-start/)

<a id="term-04"></a>

## Jekyll

**第一次学**　[Jekyll 里一篇带日期的文章怎样进入首页](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/jekyll.md)

**边做边看**　[07.05　Jekyll 从带日期的 Markdown 生成更新记录](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/05-jekyll/README.md#learn-f0904)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/05-jekyll/README.md#try-f0904)

Jekyll 用布局、模板与内容文件生成静态网页。文件开头由分隔线包围的 YAML 块称为 Front Matter，用于声明页面元数据。

**例子**　文章头部指定 `layout: post` 与 `title: 入门`，布局就能从页面变量中取得标题，将正文放入共享外观中。

**辨析**　元数据块要放在文件开头，并遵守 YAML 的格式约定。模板未生效时，先确认文件被正确识别和处理。

**合上笔记想一想**　同一布局如何为每篇文章显示不同标题，标题又应写在哪里？

原始资料　[jekyllrb.com](https://jekyllrb.com/docs/front-matter/)

<a id="term-05"></a>

## 静态资源托管（Static Hosting）

**第一次学**　[静态资源托管为什么首页正常，二级页却没有样式](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/static-hosting.md)

**边做边看**　[07.06　同一份静态产物如何交给三种平台](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/06-host/README.md#learn-f0905)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/06-host/README.md#try-f0905)

静态托管按路径分发已经生成的 HTML、脚本、样式和图片。托管平台也可能提供构建服务，但生成产物与对外提供文件是两个环节。

**例子**　生成目录包含 `index.html` 和 `assets/`。若只发布了 HTML，浏览器可能显示正文却找不到样式和交互代码。

**辨析**　静态文件可以请求其他服务，但不能自行执行服务端代码。还要确认发布目录与网页引用的路径一致。

**合上笔记想一想**　首页文本正常，却同时缺少样式和交互，先检查哪个部署环节？

原始资料　[GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/what-is-github-pages)

<a id="term-06"></a>

## Netlify

**第一次学**　[Netlify 怎样从项目文件夹中挑出真正要公开的那三份文件](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/netlify.md)

**边做边看**　[07.06　同一份静态产物如何交给三种平台](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/06-host/README.md#learn-f0906)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/06-host/README.md#try-f0906)

Netlify 可以发布构建目录，并通过重写规则让特定请求获得不同路径的内容，同时保留用户在地址栏看到的原路径。

**例子**　使用浏览器历史路由的单页应用，可在 `_redirects` 末尾写 `/* /index.html 200`，让直接访问的内页交给前端路由解析。

**辨析**　过宽的回退规则可能把资源错误也变成 HTML 响应。应优先处理接口和特殊路径，并核对响应内容类型。

**合上笔记想一想**　为什么单页应用内部跳转正常，刷新同一地址却可能返回 404？

原始资料　[docs.netlify.com](https://docs.netlify.com/manage/routing/redirects/rewrites-proxies/)

<a id="term-07"></a>

## Vercel

**第一次学**　[Vercel 上的预览已经是 B，为什么正式网址还是 A](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/vercel.md)

**边做边看**　[07.06　同一份静态产物如何交给三种平台](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/06-host/README.md#learn-f0907)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/06-host/README.md#try-f0907)

Vercel 将开发、预览和生产环境区分开来，可为代码变更建立单独的预览部署，供团队在进入正式环境前验证页面。

**例子**　修改导航后，用预览地址测试深层链接和资源加载，核对它访问的是测试数据，再发布到正式域名。

**辨析**　预览与生产的环境变量、域名和回调地址可能不同。预览通过后仍需验证与正式环境相关的配置。

**合上笔记想一想**　为什么同一版代码在预览地址能登录，切到正式域名却可能失败？

原始资料　[vercel.com](https://vercel.com/docs/deployments/environments)

<a id="term-08"></a>

## GitHub Pages

**第一次学**　[GitHub Pages 为什么提交了网页，打开仓库却看到说明文件](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/github-pages.md)

**边做边看**　[07.06　同一份静态产物如何交给三种平台](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/06-host/README.md#learn-f0908)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/06-host/README.md#try-f0908)

GitHub Pages 从仓库中的内容或工作流生成的静态产物发布站点。默认项目站点的地址通常带有仓库名这一层路径。

**例子**　项目发布在 `https://owner.github.io/guide/` 时，`/style.css` 会指向域名根目录，`/guide/style.css` 才指向项目目录。

**辨析**　部署到子路径时要正确设置站点基准路径。若使用自定义域名，路径规则可能随之改变。

**合上笔记想一想**　本地根路径访问正常，项目站点却丢失样式，怎样从请求地址判断原因？

原始资料　[GitHub Docs](https://docs.github.com/en/pages/getting-started-with-github-pages/creating-a-github-pages-site)

<a id="term-09"></a>

## 前端跨平台（Cross-Platform Development）

**第一次学**　[前端跨平台开发先决定哪些代码可以共用](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/cross-platform.md)

**边做边看**　[07.07　React Native 用同一组件实现带上限的移动书单](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/07-native/README.md#learn-f0909)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/07-native/README.md#try-f0909)

跨平台开发让多种终端共享部分代码和设计，同时在设备能力、输入方式、导航习惯与可访问性上保留必要差异。

**例子**　商品价格计算可以完全复用，文件选择或导航栏则可按平台拆分实现，并通过统一接口提供给上层页面。

**辨析**　追求所有界面代码完全一致，可能增加平台判断并损害体验。应按行为和维护成本划分共享边界。

**合上笔记想一想**　跨平台商城里，为什么价格计算通常比文件选择器更适合复用？

原始资料　[reactnative.dev](https://reactnative.dev/docs/platform-specific-code)

<a id="term-10"></a>

## React Native

**第一次学**　[React Native 的 View、Text、Pressable 如何组成一张能增减的书单](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/react-native.md)

**边做边看**　[07.07　React Native 用同一组件实现带上限的移动书单](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/07-native/README.md#learn-f0910)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/07-native/README.md#try-f0910)

React Native 用 React 描述界面，通过平台原生组件展示视图、文字和交互。平台间可共享组件逻辑及部分界面代码。

**例子**　用 `View` 承载布局，用 `Text` 显示商品名。业务逻辑可沿用已有函数，展示层则按原生组件能力组织。

**辨析**　现成网页组件若直接依赖 DOM 或浏览器样式系统，通常需要重写或通过适配层处理。

**合上笔记想一想**　为什么能复用 React 状态逻辑，却不能把所有 div 标签原样搬到手机应用？

原始资料　[reactnative.dev](https://reactnative.dev/docs/intro-react-native-components)

<a id="term-11"></a>

## Flutter Web

**第一次学**　[Flutter Web 从 Dart 的第一个括号读到按钮为什么会变灰](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/flutter-web.md)

**边做边看**　[07.08　Flutter Web 创建书单、测试交互并交付浏览器产物](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/08-flutter/README.md#learn-f0911)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/08-flutter/README.md#try-f0911)

Flutter Web 把使用 Dart 与 Flutter 编写的界面部署到浏览器，适合重用已有应用的组件和交互逻辑。

**例子**　已有移动端绘图工具可以试做网页版，重点检查键鼠操作、窗口缩放、键盘焦点和浏览器中的加载体验。

**辨析**　长篇文章、需要文档流的内容站应评估原生网页方案。还要核对移动端依赖的插件是否有 Web 实现。

**合上笔记想一想**　同是跨平台需求，为什么绘图工具和博客可能选用不同的实现？

原始资料　[docs.flutter.dev](https://docs.flutter.dev/platform-integration/web/faq)

<a id="term-12"></a>

## 渐进式 Web 应用（PWA，Progressive Web Apps）

**第一次学**　[渐进式 Web 应用 PWA 怎样在断网后仍能打开](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/pwa.md)

**边做边看**　[01.03　同时排查页面策略、跨源读取和离线缓存](https://github.com/BuiltByChance/browser-dom-practice/blob/main/practice/03-offline/README.md#learn-f0912)　·　[独立练习与参考解法](https://github.com/BuiltByChance/browser-dom-practice/blob/main/practice/03-offline/README.md#try-f0912)

PWA 在网页基础上逐步加入应用能力。Web 应用清单描述名称、图标和启动方式，Service Worker 可管理请求并配合缓存支持离线体验。

**例子**　在线访问帮助页时缓存静态内容，再断网访问测试能否读到它。未缓存的页面应给出明确的离线提示。

**辨析**　安装能力因浏览器而异。提供清单并不自动带来离线数据，还要设计缓存失效、内容更新与隐私边界。

**合上笔记想一想**　应用已经能添加到主屏幕，为什么断网后仍打不开最近查看的页面？

原始资料　[MDN · 1](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps) · [MDN · 2](https://developer.mozilla.org/en-US/docs/Web/Progressive_web_apps/Guides/Offline_and_background_operation)

## 串联练习

回到本章开头的问题，先画出或口述你的处理步骤。

<details>
<summary>对照一个具体场景</summary>

生成一篇帮助文档并部署到 `/help/` 子路径。直接访问文章、刷新内页、检查样式地址，再模拟离线。若没有离线缓存策略，在线可读并不保证断网可用。若有缓存，再检查更新版本后能否读到新版。

</details>

[← 上一章](08-rendering.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-09)　·　[动手实验 →](../lab/README.md)
