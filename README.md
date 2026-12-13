# 前端构建与质量保障实战笔记

先让两个文件合作算票价，再把代码交给不同工具。保留相同输入，观察它们分别改变了文件、运行方式还是检查结果。

**第一次学**　[从保存文件、运行命令开始](learn/basics/README.md)　·　[看懂术语和符号](learn/basics/symbols.md)　·　[逐步看](learn/walk.md)　·　[第 1 篇　前端工程化从「换一台电脑还能算对吗」开始](learn/frontend-engineering.md)　·　[全部 35 篇讲解](learn/README.md)

**短路线**　[把一段计算拆进两个文件](learn/README.md)　找到导出的位置，读出调用时的输入，比较两种模块写法的输出。

同一个购物车有四类问题。终端能算出结果，浏览器却加载失败。类型检查没有通过，转译器却有输出。构建成功，用户却点不到按钮。页面第一次正常，第二次却读了旧数据。下面从源码出发，在每一层观察可以独立检查的证据。

**准备**　建议 Node.js 24、npm、Python 3 与 Chrome。首次安装各章依赖需要网络。Bun、Deno、Yarn 和 pnpm 只在对应对照实验用到。每章使用自己的 package.json，先进入具体目录，再执行相应安装命令。

[下载源码与笔记 ZIP](https://github.com/BuiltByChance/frontend-engineering-review/archive/refs/heads/main.zip)　·　[首次运行指南](https://github.com/BuiltByChance/web-protocols-review/blob/main/GETTING_STARTED.md)　·　[按词查找](practice/index.md)　·　[闭卷自测](practice/quiz.md)　·　[离线阅读](https://github.com/BuiltByChance/frontend-engineering-review/raw/refs/heads/main/workshop.html)　·　[18 个专题总目录](https://github.com/BuiltByChance/web-protocols-review/blob/main/WORKSHOPS.md)

**9 章 · 35 个条目 · 35 道分项练习与对应解法 · 1 道改错挑战 · 1 项综合验收**

## 按技术从头看

先看讲解中的例子，做篇末情境题，对照三种说法的理由。再合上答案自己改一个条件，到配套实作对照源码。

**01　把同一段逻辑交给三个运行时与三种模块系统**

[前端工程化](learn/frontend-engineering.md)　·　[前端模块化](learn/modularity.md)　·　[JavaScript 运行时](learn/js-runtime.md)　·　[ES Modules](learn/esm.md)　·　[CommonJS](learn/commonjs.md)　·　[AMD](learn/amd.md)　·　[Node.js](learn/nodejs.md)　·　[Bun](learn/bun.md)　·　[Deno](learn/deno.md)

**02　给订单金额加上静态检查和运行时边界**

[TypeScript](learn/typescript.md)　·　[编译器与转译器](learn/compilers.md)　·　[Babel](learn/babel.md)

**03　用 npm、Yarn 和 pnpm 重建同一棵依赖树**

[包管理器](learn/package-manager.md)　·　[npm](learn/npm.md)　·　[Yarn](learn/yarn.md)　·　[pnpm](learn/pnpm.md)

**04　五种构建工具，共用一个验收页面**

[前端构建工具](learn/build-tools.md)　·　[webpack](learn/webpack.md)　·　[Vite](learn/vite.md)　·　[Rollup](learn/rollup.md)　·　[esbuild](learn/esbuild.md)　·　[Rspack](learn/rspack.md)

**05　让四类检查各自发现一个问题**

[前端代码质量](learn/code-quality.md)　·　[ESLint](learn/eslint.md)　·　[Prettier](learn/prettier.md)　·　[前端测试](learn/frontend-testing.md)　·　[Jest](learn/jest.md)　·　[Mocha](learn/mocha.md)

**06　用 Cypress 验收浏览器里的真实操作**

[Cypress](learn/cypress.md)

**07　用 Storybook 固定容易漏掉的界面状态**

[前端文档生成](learn/component-docs.md)　·　[Storybook](learn/storybook.md)

**08　维护 Markdown 与组件并排的 Styleguidist 手册**

[Styleguidist](learn/styleguidist.md)

**09　用一处可观察的布局偏移练习性能优化**

[前端性能优化](learn/web-performance.md)　·　[Lighthouse](learn/lighthouse.md)　·　[Web Vitals 与 Core Web Vitals](learn/web-vitals.md)

## 第一次动手

从仓库下载 ZIP 并解压。准备 Node.js 24，进入 [practice/01-modules](practice/01-modules/README.md)。

`node run.mjs`，再执行 `node run.cjs`

**通过条件**　两种模块都得到 3750 分。

## 改错挑战

**[类型检查通过了，为什么结算页还能买三点五本](practice/challenge/README.md)**　为整数分报价函数补充运行时边界，用同一组测试验证错误分类和金额格式。

在 `practice/challenge` 中先运行检查，观察失败再改代码。初始版本故意保留问题。Node.js 24。已验证初始实现触发失败，参考实现通过同一套 5 项检查。

## 从模块源码做出可检查、可测试、可测量的生产包

各章以对应的章节文件夹为工作目录。先预测结果，再运行示例。完成章末的改写任务后，用下方综合练习检验自己能否脱离原代码。

| 章节 | 完成时能验证什么 | 验证范围 |
| --- | --- | --- |
| [01　把同一段逻辑交给三个运行时与三种模块系统](practice/01-modules/README.md) | 在不同宿主中调用金额函数，区分模块加载、运行时权限与页面操作，定位一次加载失败。 | 实测 |
| [02　给订单金额加上静态检查和运行时边界](practice/02-types/README.md) | 故意写错一个联合类型分支，观察两种工具的差异，再让不可信的 JSON 在边界处被拒绝。 | 实测 |
| [03　用 npm、Yarn 和 pnpm 重建同一棵依赖树](practice/03-packages/README.md) | 从零产生锁文件，按锁重建，并能解释为什么同一个 require 在某个终端找不到包。 | 实测 |
| [04　五种构建工具，共用一个验收页面](practice/04-build/README.md) | 确定入口、跟随 import 找到依赖、检查输出目录和脚本加载方式，再用同一组输入验证五份结果。 | 实测 |
| [05　让四类检查各自发现一个问题](practice/05-check/README.md) | 能为纯函数写边界断言、验证异步结果，并分清格式错误、静态问题和业务失败。 | 实测 |
| [06　用 Cypress 验收浏览器里的真实操作](practice/06-browser/README.md) | 在真实页面点击、等待具体请求、核对 DOM，并让失败分支稳定可复现。 | 实测 |
| [07　用 Storybook 固定容易漏掉的界面状态](practice/07-stories/README.md) | 独立展示正常、缺货、等待三种按钮，核对文字与 disabled 状态，构建可交付的静态组件目录。 | 实测 |
| [08　维护 Markdown 与组件并排的 Styleguidist 手册](practice/08-styleguide/README.md) | 读懂已有 Styleguidist 项目的组件发现规则，增加一段可执行的用法并核对静态手册。 | 实测 |
| [09　用一处可观察的布局偏移练习性能优化](practice/09-performance/README.md) | 在相同页面做单变量对照，解释 CLS 变化，区分实验室负载与真实用户交互指标。 | 实测 |

## 独立验收

把每本书的单价从 1250 分改为 1590 分。要求数量 0 时不能提交，3 本时显示 47.70 元，输入字符串数量时显示格式错误。选一条你准备在项目采用的构建路线，把自己的验收步骤写成可重复的命令。

1. 在类型或单元测试章节新增正例与反例，先看失败，再补实现。金额算法内部继续用整数分。
2. 在构建章节改一条入口并打包。打开实际产物，核对浏览器中显示的数字与返回错误的条件。
3. 在页面测试里连续点击三次，校验金额和提交状态。让报价请求失败，原有购物车仍可见。
4. 用开发者工具观察一次延迟内容插入，确认按钮是否移动。记录一个改动前后的指标，并交代采样条件。

<details>
<summary>验收思路</summary>

可将第 2 章的校验和金额计算导出，在第 4 章选择 Vite 入口引入。把脚本拆成类型检查、规则检查、单元测试、生产构建和浏览器验收。各步失败必须让流程退出。组件文档固定禁用态与等待态，页面测试才负责跨组件和网络行为。Lighthouse 的一份分数不能替代订单断言，单元测试也不能证明最终脚本链接正确。

</details>

## 怎样核对

每章开头注明实际验证的环境和边界。章内可展开概念回顾和原始资料。示例使用练习数据，真实系统还需根据版本、权限、容量与部署环境核对。

**离线复习**　解压后打开 `workshop.html`，点「入门 → 动手改代码」试运行简单的网页。可以在代码旁查语法、选择情境题答案并查看理由、在本机记录进度。首次装依赖和查阅外部资料可能需要网络。

## 接着练

[05　前端框架、状态与多语言](https://github.com/BuiltByChance/ui-frameworks-practice)　·　[18　版本控制与持续交付](https://github.com/BuiltByChance/git-cicd-practice)

[跨专题总目录](https://github.com/BuiltByChance/web-protocols-review/blob/main/WORKSHOPS.md)　·　[双窗口综合项目](https://github.com/BuiltByChance/web-protocols-review/blob/main/practice/project/README.md)

## 补充速查 · 前端工程与渲染

这里保留跨专题的 97 条知识速查。每个词条都能跳转到配套的完整练习。

[词条索引](index.md)　·　[概念自测](quiz.md)　·　[离线速查](https://github.com/BuiltByChance/frontend-engineering-review/raw/refs/heads/main/review.html)　·　[小实验 · 购物车与 DOM 更新](lab/README.md)
