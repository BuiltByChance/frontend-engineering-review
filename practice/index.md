# 前端构建与质量保障 · 技术与任务对照

[回到专题首页](../README.md)　·　[闭卷自测](quiz.md)

按技术名搜索，点左栏进入对应操作。右栏直达规范、官方手册、维护方文档或原始论文。

[改错挑战 · 类型检查通过了，为什么结算页还能买三点五本](challenge/README.md)

## [01　把同一段逻辑交给三个运行时与三种模块系统](01-modules/README.md)

| 技术或概念 | 动手验证 | 资料 |
| --- | --- | --- |
| [前端工程化](01-modules/README.md#learn-f0101) | [做题](01-modules/README.md#try-f0101) | [MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Overview) |
| [前端模块化](01-modules/README.md#learn-f0102) | [做题](01-modules/README.md#try-f0102) | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules) |
| [JavaScript 运行时（Runtime）](01-modules/README.md#learn-f0106) | [做题](01-modules/README.md#try-f0106) | [MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model) |
| [ES Modules（ESM）](01-modules/README.md#learn-f0103) | [做题](01-modules/README.md#try-f0103) | [nodejs.org](https://nodejs.org/api/esm.html) |
| [CommonJS（CJS）](01-modules/README.md#learn-f0104) | [做题](01-modules/README.md#try-f0104) | [nodejs.org](https://nodejs.org/api/modules.html) |
| [AMD（Asynchronous Module Definition）](01-modules/README.md#learn-f0105) | [做题](01-modules/README.md#try-f0105) | [requirejs.org](https://requirejs.org/docs/whyamd.html) |
| [Node.js](01-modules/README.md#learn-f0107) | [做题](01-modules/README.md#try-f0107) | [nodejs.org](https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser) |
| [Bun](01-modules/README.md#learn-f0108) | [做题](01-modules/README.md#try-f0108) | [bun.sh](https://bun.sh/docs/runtime) |
| [Deno](01-modules/README.md#learn-f0109) | [做题](01-modules/README.md#try-f0109) | [docs.deno.com](https://docs.deno.com/runtime/fundamentals/security/) |

## [02　给订单金额加上静态检查和运行时边界](02-types/README.md)

| 技术或概念 | 动手验证 | 资料 |
| --- | --- | --- |
| [TypeScript（JavaScript 的类型超集）](02-types/README.md#learn-f0110) | [做题](02-types/README.md#try-f0110) | [typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/basic-types.html) |
| [编译器与转译器（Compiler / Transpiler）](02-types/README.md#learn-f0205) | [做题](02-types/README.md#try-f0205) | [typescriptlang.org](https://www.typescriptlang.org/docs/handbook/compiler-options.html) |
| [Babel](02-types/README.md#learn-f0206) | [做题](02-types/README.md#try-f0206) | [babeljs.io](https://babeljs.io/docs/) |

## [03　用 npm、Yarn 和 pnpm 重建同一棵依赖树](03-packages/README.md)

| 技术或概念 | 动手验证 | 资料 |
| --- | --- | --- |
| [包管理器（Package Manager）](03-packages/README.md#learn-f0201) | [做题](03-packages/README.md#try-f0201) | [docs.npmjs.com](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/) |
| [npm（NPM）](03-packages/README.md#learn-f0202) | [做题](03-packages/README.md#try-f0202) | [docs.npmjs.com](https://docs.npmjs.com/cli/v11/commands/npm-ci/) |
| [Yarn（yarnpkg）](03-packages/README.md#learn-f0203) | [做题](03-packages/README.md#try-f0203) | [yarnpkg.com](https://yarnpkg.com/features/pnp)　·　[yarnpkg/yarn](https://github.com/yarnpkg/yarn/blob/master/package.json) |
| [pnpm](03-packages/README.md#learn-f0204) | [做题](03-packages/README.md#try-f0204) | [pnpm.io](https://pnpm.io/symlinked-node-modules-structure) |

## [04　五种构建工具，共用一个验收页面](04-build/README.md)

| 技术或概念 | 动手验证 | 资料 |
| --- | --- | --- |
| [前端构建工具（Build Tools）](04-build/README.md#learn-f0207) | [做题](04-build/README.md#try-f0207) | [webpack.js.org](https://webpack.js.org/concepts/) |
| [webpack（Webpack）](04-build/README.md#learn-f0208) | [做题](04-build/README.md#try-f0208) | [webpack.js.org](https://webpack.js.org/concepts/loaders/) |
| [Vite](04-build/README.md#learn-f0209) | [做题](04-build/README.md#try-f0209) | [vite.dev](https://vite.dev/guide/) |
| [Rollup](04-build/README.md#learn-f0210) | [做题](04-build/README.md#try-f0210) | [rollupjs.org](https://rollupjs.org/introduction/) |
| [esbuild](04-build/README.md#learn-f0211) | [做题](04-build/README.md#try-f0211) | [esbuild.github.io](https://esbuild.github.io/content-types/#typescript) |
| [Rspack](04-build/README.md#learn-f0212) | [做题](04-build/README.md#try-f0212) | [rspack.rs](https://rspack.rs/guide/start/introduction) |

## [05　让四类检查各自发现一个问题](05-check/README.md)

| 技术或概念 | 动手验证 | 资料 |
| --- | --- | --- |
| [前端代码质量（Code Quality）](05-check/README.md#learn-f0605) | [做题](05-check/README.md#try-f0605) | [prettier.io](https://prettier.io/docs/comparison) |
| [ESLint](05-check/README.md#learn-f0606) | [做题](05-check/README.md#try-f0606) | [eslint.org](https://eslint.org/docs/latest/use/core-concepts/) |
| [Prettier](05-check/README.md#learn-f0607) | [做题](05-check/README.md#try-f0607) | [prettier.io](https://prettier.io/docs/cli) |
| [前端测试（Frontend Testing）](05-check/README.md#learn-f0601) | [做题](05-check/README.md#try-f0601) | [docs.cypress.io](https://docs.cypress.io/app/core-concepts/testing-types) |
| [Jest](05-check/README.md#learn-f0602) | [做题](05-check/README.md#try-f0602) | [jestjs.io](https://jestjs.io/docs/asynchronous) |
| [Mocha](05-check/README.md#learn-f0603) | [做题](05-check/README.md#try-f0603) | [mochajs.org](https://mochajs.org/features/asynchronous-code/) |

## [06　用 Cypress 验收浏览器里的真实操作](06-browser/README.md)

| 技术或概念 | 动手验证 | 资料 |
| --- | --- | --- |
| [Cypress](06-browser/README.md#learn-f0604) | [做题](06-browser/README.md#try-f0604) | [docs.cypress.io](https://docs.cypress.io/app/core-concepts/retry-ability) |

## [07　用 Storybook 固定容易漏掉的界面状态](07-stories/README.md)

| 技术或概念 | 动手验证 | 资料 |
| --- | --- | --- |
| [前端文档生成（Component Documentation）](07-stories/README.md#learn-f0608) | [做题](07-stories/README.md#try-f0608) | [storybook.js.org](https://storybook.js.org/docs/writing-docs) |
| [Storybook](07-stories/README.md#learn-f0609) | [做题](07-stories/README.md#try-f0609) | [storybook.js.org](https://storybook.js.org/docs/writing-stories) |

## [08　维护 Markdown 与组件并排的 Styleguidist 手册](08-styleguide/README.md)

| 技术或概念 | 动手验证 | 资料 |
| --- | --- | --- |
| [Styleguidist（React Styleguidist）](08-styleguide/README.md#learn-f0610) | [做题](08-styleguide/README.md#try-f0610) | [react-styleguidist.js.org](https://react-styleguidist.js.org/docs/documenting/) |

## [09　用一处可观察的布局偏移练习性能优化](09-performance/README.md)

| 技术或概念 | 动手验证 | 资料 |
| --- | --- | --- |
| [前端性能优化（Web Performance）](09-performance/README.md#learn-f0701) | [做题](09-performance/README.md#try-f0701) | [web.dev](https://web.dev/articles/optimize-lcp) |
| [Lighthouse](09-performance/README.md#learn-f0702) | [做题](09-performance/README.md#try-f0702) | [Chrome Developers](https://developer.chrome.com/docs/lighthouse/overview/) |
| [Web Vitals 与 Core Web Vitals](09-performance/README.md#learn-f0703) | [做题](09-performance/README.md#try-f0703) | [web.dev](https://web.dev/articles/vitals) |
