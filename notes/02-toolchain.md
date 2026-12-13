# 02　从依赖清单到上线产物

[← 上一章](01-modules.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-02)　·　[下一章 →](03-view.md)

> 一次构建中，哪些步骤决定安装什么、检查什么，又把什么交给浏览器？

<a id="term-01"></a>

## 包管理器（Package Manager）

**第一次学**　[包管理器怎样把一句 require 变成可调用的函数](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/package-manager.md)

**边做边看**　[04.03　用 npm、Yarn 和 pnpm 重建同一棵依赖树](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/03-packages/README.md#learn-f0201)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/03-packages/README.md#try-f0201)

包管理器解析版本范围，下载依赖，组织直接依赖和传递依赖。清单表达项目接受的版本，锁文件记录一次具体解析结果。

**例子**　清单允许 `^2.1.0` 时，锁文件可以固定为 `2.3.1`。干净环境按锁文件安装，就能减少依赖意外漂移。

**辨析**　锁文件覆盖依赖解析，复现构建还要控制运行时、工具版本与环境配置。

**合上笔记想一想**　有了版本范围，为什么团队通常还会提交锁文件？

原始资料　[docs.npmjs.com](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/)

<a id="term-02"></a>

## npm（NPM）

**第一次学**　[npm 从安装一份依赖到凭锁文件重新安装](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/npm.md)

**边做边看**　[04.03　用 npm、Yarn 和 pnpm 重建同一棵依赖树](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/03-packages/README.md#learn-f0202)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/03-packages/README.md#try-f0202)

npm 提供命令行工具来安装包、运行脚本和维护依赖。应用项目通常在开发时更新依赖，在持续集成中按锁文件执行干净安装。

**例子**　给 `package.json` 手动新增依赖却没有更新 `package-lock.json`，执行 `npm ci` 会因两者不一致而失败。

**辨析**　`npm ci` 要求已有锁文件，会清理现有依赖目录。要调整依赖，应在开发环境更新并审查变更。

**合上笔记想一想**　流水线发现依赖清单与锁文件冲突，应该在哪里修正？

原始资料　[docs.npmjs.com](https://docs.npmjs.com/cli/v11/commands/npm-ci/)

<a id="term-03"></a>

## Yarn（yarnpkg）

**第一次学**　[Yarn 为什么安装成功后找不到 node_modules 也能运行](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/yarn.md)

**边做边看**　[04.03　用 npm、Yarn 和 pnpm 重建同一棵依赖树](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/03-packages/README.md#learn-f0203)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/03-packages/README.md#try-f0203)

Yarn 是包管理器，旧版还提供 `yarnpkg` 命令名。现代 Yarn 的 Plug'n'Play 模式通过加载文件记录包的位置和可见依赖。

**例子**　项目出现 `.pnp.cjs` 却没有传统 `node_modules` 目录时，先确认当前采用的安装模式。

**辨析**　依赖旧目录布局的工具可能需要适配。现代 Yarn 也可配置成使用常规目录布局。

**合上笔记想一想**　安装成功却找不到 node_modules，如何判断原因？

原始资料　[yarnpkg.com](https://yarnpkg.com/features/pnp) · [yarnpkg/yarn](https://github.com/yarnpkg/yarn/blob/master/package.json)

<a id="term-04"></a>

## pnpm

**第一次学**　[pnpm 的包存在何处，为什么同一个文件可以被几个项目复用](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/pnpm.md)

**边做边看**　[04.03　用 npm、Yarn 和 pnpm 重建同一棵依赖树](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/03-packages/README.md#learn-f0204)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/03-packages/README.md#try-f0204)

pnpm 在常用的隔离布局中复用内容寻址存储，通过链接把包文件放入项目，并用符号链接表达包之间的依赖关系。

**例子**　应用依赖 A，A 又依赖 B。应用通常能直接导入 A，B 则从 A 自己的依赖位置解析。

**辨析**　其他包间接带来的 B 未必能从应用入口导入。若业务代码要调用 B，应显式声明依赖。

**合上笔记想一想**　为何更换包管理器后，过去能导入的传递依赖突然找不到了？

原始资料　[pnpm.io](https://pnpm.io/symlinked-node-modules-structure)

<a id="term-05"></a>

## 编译器与转译器（Compiler / Transpiler）

**第一次学**　[编译器和转译器怎样处理一行 TypeScript](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/compilers.md)

**边做边看**　[04.02　给订单金额加上静态检查和运行时边界](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/02-types/README.md#learn-f0205)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/02-types/README.md#try-f0205)

编译器把源程序转换为目标形式。前端常把从一种源码语法转换到另一种源码语法称作转译，类型检查可以独立执行。

**例子**　在配置了项目文件的目录运行 `tsc --noEmit`，可收到类型诊断，却不会输出新的 JavaScript 文件。

**辨析**　构建流程可把检查与发射代码交给不同工具。定位错误时要区分语法解析、类型检查和生成代码。

**合上笔记想一想**　只想检查类型，如何避免检查工具再写一份构建产物？

原始资料　[typescriptlang.org](https://www.typescriptlang.org/docs/handbook/compiler-options.html)

<a id="term-06"></a>

## Babel

**第一次学**　[Babel 把 TypeScript 变成 JavaScript 后，为什么仍会算错](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/babel.md)

**边做边看**　[04.02　给订单金额加上静态检查和运行时边界](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/02-types/README.md#learn-f0206)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/02-types/README.md#try-f0206)

Babel 用插件和预设把现代 JavaScript 语法转换成目标环境能理解的形式，也可转换 JSX 等语法扩展。

**例子**　若目标浏览器不支持可选链，配置对应转换后，`user?.name` 可以变成先判断空值再读取属性的代码。

**辨析**　转换语法不会自动补全缺失的运行时 API。使用新内置方法还要核对兼容性，必要时引入补丁。

**合上笔记想一想**　浏览器已经能解析脚本，为什么仍提示某个内置方法不存在？

原始资料　[babeljs.io](https://babeljs.io/docs/)

<a id="term-07"></a>

## 前端构建工具（Build Tools）

**第一次学**　[前端构建工具把哪些文件变成了能交给浏览器的东西](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/build-tools.md)

**边做边看**　[04.04　五种构建工具，共用一个验收页面](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#learn-f0207)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#try-f0207)

构建工具从入口追踪模块和资源，应用转换规则，再把依赖图输出成浏览器可加载的文件。分块决定何时下载哪些代码。

**例子**　把报表页改成动态导入后，检查产物和网络记录，确认访问首页时是否还会下载体积较大的图表库。

**辨析**　压缩只减少传输体积。若多个入口都同步引用图表库，延迟加载一个页面可能无法让它离开首屏。

**合上笔记想一想**　如何验证一次拆包真的减少了首页下载量？

原始资料　[webpack.js.org](https://webpack.js.org/concepts/)

<a id="term-08"></a>

## webpack（Webpack）

**第一次学**　[webpack 怎么从一个入口追到整个依赖图](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/webpack.md)

**边做边看**　[04.04　五种构建工具，共用一个验收页面](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#learn-f0208)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#try-f0208)

webpack 从入口建立模块图，用 loader 转换具体文件，用插件参与构建过程与产物处理。多个普通 loader 通常从右向左执行。

**例子**　给 `.scss` 配置 `['style-loader', 'css-loader', 'sass-loader']`，先编译 Sass，再处理 CSS 依赖，最后注入页面。

**辨析**　样式编译报错先查转换规则与次序。若要在构建结束后生成资源清单，则适合使用插件。

**合上笔记想一想**　给定这组 loader，为什么 sass-loader 写在最后却最先工作？

原始资料　[webpack.js.org](https://webpack.js.org/concepts/loaders/)

<a id="term-09"></a>

## Vite

**第一次学**　[Vite 开发时打开的是哪份页面，发布时又该交哪一份](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/vite.md)

**边做边看**　[04.04　五种构建工具，共用一个验收页面](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#learn-f0209)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#try-f0209)

Vite 的开发服务器利用原生 ES 模块和即时转换提供模块热更新。生产构建则生成适合部署的优化资源，两者目的不同。

**例子**　修改组件样式后，开发页可以局部更新。运行 `vite build` 后，再用 `vite preview` 检查生成的页面。

**辨析**　预览命令用于本地核验。部署在子路径时还要验证资源地址，开发时根路径可用并不保证线上正确。

**合上笔记想一想**　开发服务器和生产预览各自能发现哪些问题？

原始资料　[vite.dev](https://vite.dev/guide/)

<a id="term-10"></a>

## Rollup

**第一次学**　[Rollup 怎样把两个 ES 模块合成一个文件](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/rollup.md)

**边做边看**　[04.04　五种构建工具，共用一个验收页面](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#learn-f0210)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#try-f0210)

Rollup 以模块为单位分析导入导出关系，按目标格式打包应用或库。它能在保持程序行为的前提下移除未使用的代码。

**例子**　工具库同时导出加法和乘法，应用只导入加法。若乘法实现没有副作用且不可达，最终包可省去它。

**辨析**　模块顶层的注册或日志可能影响运行结果。看到未引用的导出时，仍要检查相关模块是否有副作用。

**合上笔记想一想**　为什么一个没有被使用的导出所在的文件仍可能出现在产物中？

原始资料　[rollupjs.org](https://rollupjs.org/introduction/)

<a id="term-11"></a>

## esbuild

**第一次学**　[esbuild 的转换、打包和压缩怎样分别看出来](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/esbuild.md)

**边做边看**　[04.04　五种构建工具，共用一个验收页面](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#learn-f0211)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#try-f0211)

esbuild 提供快速转换、打包和压缩功能。它能解析 TypeScript 并移除类型语法，转换主要按单个文件进行。

**例子**　`const n: number = '3'` 可在转译后变成含字符串的 JavaScript。额外运行 `tsc --noEmit` 才会报告这个类型错误。

**辨析**　在流水线中单独保留类型检查，并确保项目写法适合逐文件转换。

**合上笔记想一想**　为什么 esbuild 构建通过的程序仍可能有类型错误？

原始资料　[esbuild.github.io](https://esbuild.github.io/content-types/#typescript)

<a id="term-12"></a>

## Rspack

**第一次学**　[Rspack 迁移练习，怎样证明换工具没有改坏页面](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/rspack.md)

**边做边看**　[04.04　五种构建工具，共用一个验收页面](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#learn-f0212)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/04-build/README.md#try-f0212)

Rspack 使用 Rust 实现打包核心，并提供兼容许多 webpack 配置、loader 和插件的接口，适合评估既有工程的构建迁移。

**例子**　选一个含动态导入和样式处理的入口，比较迁移前后的分块、资源路径、页面表现和冷启动时间。

**辨析**　兼容性要按实际插件逐项验证，尤其留意直接使用打包器内部接口的自定义插件。

**合上笔记想一想**　为什么比较两个打包器时不能只记录构建耗时？

原始资料　[rspack.rs](https://rspack.rs/guide/start/introduction)

## 串联练习

回到本章开头的问题，先画出或口述你的处理步骤。

<details>
<summary>对照一个具体场景</summary>

给示例项目的数字参数传入字符串，再分别运行类型检查和只做转译的构建。后者可能仍输出脚本。把安装、类型检查和生产构建分开记录，就能指出应该在哪一步阻止发布。

</details>

[← 上一章](01-modules.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-02)　·　[下一章 →](03-view.md)
