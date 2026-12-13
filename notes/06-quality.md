# 06　测试、代码检查和可运行文档

[← 上一章](05-motion.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-06)　·　[下一章 →](07-production.md)

> 提交按钮一直转圈，应该用哪种测试复现，又怎样让下一位开发者看懂预期行为？

<a id="term-01"></a>

## 前端测试（Frontend Testing）

**第一次学**　[前端测试怎样把「用户能下单」拆成可以判断的事情](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/frontend-testing.md)

**边做边看**　[04.05　让四类检查各自发现一个问题](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#learn-f0601)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#try-f0601)

测试按目标区分层次。独立函数可检验输入与输出，组件测试关注交互和视图，端到端测试覆盖浏览器中的完整用户流程。

**例子**　分别检查优惠计算、按钮禁用逻辑、从购物车提交到成功页的流程。失败发生在哪一层，可帮助缩小排查范围。

**辨析**　大量端到端用例会增加运行和维护成本。覆盖许多价格组合时，可把多数边界条件放在函数测试中。

**合上笔记想一想**　有一百种折扣组合但只有两条下单路径，如何分配测试？

原始资料　[docs.cypress.io](https://docs.cypress.io/app/core-concepts/testing-types)

<a id="term-02"></a>

## Jest

**第一次学**　[Jest 写出一个测试，再把三个边界放进同一张表](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/jest.md)

**边做边看**　[04.05　让四类检查各自发现一个问题](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#learn-f0602)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#try-f0602)

Jest 提供测试运行器、断言和模拟能力。检查异步结果时要把 Promise 返回给测试框架，或者在异步测试函数中等待断言完成。

**例子**　在异步用例里写 `await expect(loadCount()).resolves.toBe(2)`，返回数量为 3 时测试就应失败。

**辨析**　若丢掉 Promise，测试可能在回调中的断言执行前就结束。测试拒绝分支时也要等待断言。

**合上笔记想一想**　网络返回明显不对，为什么测试报告仍可能显示通过？

原始资料　[jestjs.io](https://jestjs.io/docs/asynchronous)

<a id="term-03"></a>

## Mocha

**第一次学**　[Mocha 怎样知道测试已经完成，断言又是谁来做的](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/mocha.md)

**边做边看**　[04.05　让四类检查各自发现一个问题](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#learn-f0603)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#try-f0603)

Mocha 负责组织和执行测试，断言库可自行选择。异步测试可用 `done` 回调、返回 Promise 或使用异步函数表示何时完成。

**例子**　测试旧式回调接口时，成功调用 `done()`，遇到错误调用 `done(err)`。迁移到 Promise 后可直接返回它。

**辨析**　同一测试不要同时接收 `done` 又返回 Promise，双重完成信号会引起框架报错。

**合上笔记想一想**　回调接口改成 Promise 后，为什么测试函数签名也需要修改？

原始资料　[mochajs.org](https://mochajs.org/features/asynchronous-code/)

<a id="term-04"></a>

## Cypress

**第一次学**　[Cypress 怎样替用户点一次结算，还能等到正确的订单号](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/cypress.md)

**边做边看**　[04.06　用 Cypress 验收浏览器里的真实操作](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/06-browser/README.md#learn-f0604)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/06-browser/README.md#try-f0604)

Cypress 可以在浏览器里驱动应用。相连的查询与断言会在超时范围内重试，适合等待异步界面达到可观察的状态。

**例子**　单击保存后执行 `cy.get('[role=status]').should('contain', '已保存')`，无须猜测响应会花几秒。

**辨析**　查询重试与重复执行提交动作是两回事。应在动作后重新查询页面，避免一直持有已经被替换的按钮节点。

**合上笔记想一想**　页面刷新后按钮引用失效，为什么重新查询比固定等待两秒更可靠？

原始资料　[docs.cypress.io](https://docs.cypress.io/app/core-concepts/retry-ability)

<a id="term-05"></a>

## 前端代码质量（Code Quality）

**第一次学**　[前端代码质量，拿四个能否发现的错误来判断](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/code-quality.md)

**边做边看**　[04.05　让四类检查各自发现一个问题](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#learn-f0605)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#try-f0605)

代码质量检查可以分工。格式化器处理代码排版，静态分析工具检查可疑模式，测试则验证有具体输入的业务行为。

**例子**　一段缩进混乱、引用了未知变量、又算错折扣的代码，可以分别用格式化、静态规则和价格测试发现三类问题。

**辨析**　工具覆盖范围存在交集。若两套工具对同一排版规则要求相反，自动修复可能反复改动同一段代码。

**合上笔记想一想**　为什么统一代码格式后仍需保留静态检查和测试？

原始资料　[prettier.io](https://prettier.io/docs/comparison)

<a id="term-06"></a>

## ESLint

**第一次学**　[ESLint 读懂了哪些代码，怎样让它指出一处有风险的比较](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/eslint.md)

**边做边看**　[04.05　让四类检查各自发现一个问题](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#learn-f0606)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#try-f0606)

ESLint 解析源代码并按配置运行规则，可针对不同文件启用插件、设置规则严重程度，对部分问题提供自动修复。

**例子**　在 JavaScript 文件中启用 `no-undef`，引用未声明的变量 `totla` 会收到诊断，可据此发现拼写错误。

**辨析**　工具需要知道允许使用的全局变量和语法。浏览器与服务端文件混用配置时，可能出现误报或漏报。

**合上笔记想一想**　为什么同一个浏览器全局对象在两个目录里得到不同诊断？

原始资料　[eslint.org](https://eslint.org/docs/latest/use/core-concepts/)

<a id="term-07"></a>

## Prettier

**第一次学**　[Prettier 怎么统一排版，怎样只检查不改文件](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/prettier.md)

**边做边看**　[04.05　让四类检查各自发现一个问题](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#learn-f0607)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/05-check/README.md#try-f0607)

Prettier 解析代码，再按统一规则输出排版，适合减少缩进、换行和引号风格带来的无关改动。

**例子**　在开发环境执行 `prettier --write src` 格式化源文件，在持续集成里执行 `prettier --check src` 检查差异。

**辨析**　写入模式会改变文件，检查模式便于只读验证。格式一致仍然不能证明业务计算正确。

**合上笔记想一想**　流水线只想阻止未经格式化的提交，应该选哪个模式？

原始资料　[prettier.io](https://prettier.io/docs/cli)

<a id="term-08"></a>

## 前端文档生成（Component Documentation）

**第一次学**　[前端文档生成怎样把一个按钮的使用说明变成可以看的样例](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/component-docs.md)

**边做边看**　[04.07　用 Storybook 固定容易漏掉的界面状态](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/07-stories/README.md#learn-f0608)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/07-stories/README.md#try-f0608)

组件文档工具从属性定义、说明和示例中组织可浏览的页面。可执行示例让读者直接观察输入改变后界面如何响应。

**例子**　同一个日期选择器提供空值、已选择、非法范围和禁用四个示例，并列出每种状态触发的事件。

**辨析**　自动提取可以列出参数类型，但何时禁止提交、失败时怎样恢复等业务约定仍需明确写出。

**合上笔记想一想**　既然可以自动提取属性表，还需要哪些手工编写的内容？

原始资料　[storybook.js.org](https://storybook.js.org/docs/writing-docs)

<a id="term-09"></a>

## Storybook

**第一次学**　[Storybook 怎样把一闪而过的提交状态单独留下来](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/storybook.md)

**边做边看**　[04.07　用 Storybook 固定容易漏掉的界面状态](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/07-stories/README.md#learn-f0609)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/07-stories/README.md#try-f0609)

Storybook 在隔离环境中展示组件，每个故事描述一种可复现的组件状态。通过 `args` 可以给示例传入一组明确参数。

**例子**　为付款按钮写出空闲、请求中、失败三个故事，评审者无需操作一整套结算流程就能重现某个画面。

**辨析**　依赖主题或路由上下文的组件仍需装饰器等环境支持。孤立状态通过后还要验证真实页面的组合行为。

**合上笔记想一想**　为什么组件在业务页面中能工作，单独打开故事却提示缺少上下文？

原始资料　[storybook.js.org](https://storybook.js.org/docs/writing-stories)

<a id="term-10"></a>

## Styleguidist（React Styleguidist）

**第一次学**　[React Styleguidist 怎样把隔壁的 Markdown 变成组件预览](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/styleguidist.md)

**边做边看**　[04.08　维护 Markdown 与组件并排的 Styleguidist 手册](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/08-styleguide/README.md#learn-f0610)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/08-styleguide/README.md#try-f0610)

React Styleguidist 把组件属性说明、注释和 Markdown 示例组织成风格指南，支持读者直接修改示例中的 React 代码。

**例子**　在按钮组件旁放置 `Button.md`，展示普通按钮和禁用按钮。修改示例中的属性即可观察效果差异。

**辨析**　属性说明依赖源码和工具的解析能力。复杂组件包装可能影响自动提取，生成后仍要检查文档内容。

**合上笔记想一想**　为什么生成指南后需要同时检查属性表和示例能否运行？

原始资料　[react-styleguidist.js.org](https://react-styleguidist.js.org/docs/documenting/)

## 串联练习

回到本章开头的问题，先画出或口述你的处理步骤。

<details>
<summary>对照一个具体场景</summary>

把提交过程分成可提交、请求中、成功、失败四种状态。为请求失败写一个异步测试，再在组件文档中固定失败画面。浏览器测试应确认用户看到错误提示，并能再次点击提交。

</details>

[← 上一章](05-motion.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-06)　·　[下一章 →](07-production.md)
