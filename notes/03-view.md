# 03　组件、状态与多语言界面

[← 上一章](02-toolchain.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-03)　·　[下一章 →](04-style.md)

> 购物车角标、列表和结算页如何始终显示同一份数据？

<a id="term-01"></a>

## 前端框架与库（UI Frameworks & Libraries）

**第一次学**　[前端框架与库究竟替我们做了哪些事](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/ui-frameworks.md)

**边做边看**　[05.01　用 React 写出可重置、有库存上限的购物车](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/01-react/README.md#learn-f0301)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/01-react/README.md#try-f0301)

组件把界面拆成可组合的单元。库可聚焦视图更新，框架还可能为依赖注入、表单与路由等问题提供统一约定。

**例子**　一个商品卡片组件接收价格和名称，点击时向父组件报告商品编号。列表页面复用它来显示多条记录。

**辨析**　评估选型时还需看团队要自行集成哪些能力、组件的复用范围和升级成本。

**合上笔记想一想**　只比较组件模板的长短，会漏掉哪些选型条件？

原始资料　[MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Core/Frameworks_libraries/Introduction)

<a id="term-02"></a>

## React

**第一次学**　[React 怎样把一次点击变成下一张画面](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/react.md)

**边做边看**　[05.01　用 React 写出可重置、有库存上限的购物车](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/01-react/README.md#learn-f0302)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/01-react/README.md#try-f0302)

React 用组件根据输入和状态计算界面。状态更新可以触发重新渲染，提交阶段才把必要的差异反映到 DOM。

**例子**　购物车数量增加后，父组件和子组件可能重新执行，但如果标题内容未变，原来的标题节点可继续复用。

**辨析**　渲染可能发生多次。把付款请求放进渲染函数会让请求次数脱离用户的点击次数。

**合上笔记想一想**　一次重新渲染是否意味着页面上每个 DOM 节点都会被替换？

原始资料　[react.dev](https://react.dev/learn/render-and-commit)

<a id="term-03"></a>

## Vue.js（Vue）

**第一次学**　[Vue.js 怎样知道改一个数要更新哪些地方](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/vue.md)

**边做边看**　[05.02　用 Vue 3 单文件组件维护同一份清单](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/02-vue/README.md#learn-f0303)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/02-vue/README.md#try-f0303)

Vue 用响应式数据配合模板描述视图。组件渲染时会追踪读取的响应式值，值变化后框架安排更新相关视图。

**例子**　在脚本里定义 `const count = ref(1)`，执行 `count.value++`，直接在模板中使用的顶层 `count` 会显示 2。

**辨析**　多次修改会批量更新 DOM。若要读取更新后的元素尺寸，可在修改后等待 `nextTick()`。

**合上笔记想一想**　数据已经改变，为什么立即测量到的元素宽度仍可能是旧值？

原始资料　[vuejs.org](https://vuejs.org/guide/essentials/reactivity-fundamentals.html)

<a id="term-04"></a>

## Angular

**第一次学**　[Angular 里一对括号怎样把按钮、数据和页面接起来](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/angular.md)

**边做边看**　[05.03　用 Angular 的信号与模板控制流重建购物车](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/03-angular/README.md#learn-f0304)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/03-angular/README.md#try-f0304)

Angular 将界面组织为组件。信号用函数调用读取当前值，`computed` 会追踪计算过程中实际读取的信号，按需计算派生值。

**例子**　设 `qty = signal(2)`，用 `computed(() => qty() * 15)` 计算总价。执行 `qty.set(3)` 后再读取总价会得到 45。

**辨析**　计算信号只读，应更新源信号。分支变化还可能改变下一次要追踪的依赖。

**合上笔记想一想**　要把总价从 30 改成 45，应该写入哪个信号？

原始资料　[angular.dev](https://angular.dev/guide/signals)

<a id="term-05"></a>

## 状态管理（State Management）

**第一次学**　[状态管理从「清空后有两处数字对不上」学起](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/state-management.md)

**边做边看**　[05.04　同一个订阅测试，四种状态管理方案](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#learn-f0305)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#try-f0305)

状态管理决定谁持有原始数据、谁可以修改、变化后如何通知使用者。共享数据可上移到最近的公共父组件。

**例子**　列表和角标都读取同一份购物车明细，件数由明细求和。删除商品时只改明细，两处显示随之变化。

**辨析**　把能计算出的总数再存一份，容易漏掉某条更新路径。仅组件自己用的状态通常可以留在本地。

**合上笔记想一想**　删除商品后角标偶尔不变，如何从数据结构上避免这种问题？

原始资料　[react.dev](https://react.dev/learn/sharing-state-between-components)

<a id="term-06"></a>

## Redux

**第一次学**　[Redux 为什么让点击按钮先生成一条动作](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/redux.md)

**边做边看**　[05.04　同一个订阅测试，四种状态管理方案](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#learn-f0306)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#try-f0306)

Redux 用 action 描述发生的事件，store 把旧状态和 action 交给 reducer 算出新状态，视图通过选择器读取数据。

**例子**　点击加入购物车后派发包含商品编号的事件，reducer 更新数量，角标选择器再从商品明细求和。

**辨析**　reducer 应保持纯粹。请求服务器或读写外部存储等副作用应放在中间件等合适位置。

**合上笔记想一想**　为什么只给 reducer 提供相同的旧状态和事件就应该得到相同的结果？

原始资料　[redux.js.org](https://redux.js.org/tutorials/essentials/part-1-overview-concepts)

<a id="term-07"></a>

## MobX

**第一次学**　[MobX 在哪一步知道金额用到了数量](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/mobx.md)

**边做边看**　[05.04　同一个订阅测试，四种状态管理方案](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#learn-f0307)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#try-f0307)

MobX 让数据可观察，在受追踪的函数同步执行时记录实际读取的属性。属性发生变化后，相应计算或观察者会重新运行。

**例子**　在 `autorun` 内部读取 `cart.total` 会建立关联。如果在外面先复制成一个数字，内部只读该数字，就没有这个关联。

**辨析**　在定时器回调中才访问属性，也可能错过当前追踪过程。排查时要找出属性究竟在哪里被读取。

**合上笔记想一想**　为什么把属性读数提前到 autorun 外面后界面就不再更新？

原始资料　[mobx.js.org](https://mobx.js.org/understanding-reactivity.html)

<a id="term-08"></a>

## Vuex

**第一次学**　[Vuex 为什么先 dispatch，等报价回来再 commit](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/vuex.md)

**边做边看**　[05.04　同一个订阅测试，四种状态管理方案](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#learn-f0308)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#try-f0308)

Vuex 为 Vue 应用集中管理共享状态，用 getter 提取派生值，通过提交 mutation 改变状态，action 可以组织异步流程。

**例子**　用 action 请求库存，成功后提交同步 mutation 写入结果，多个页面就能读到一致的可售数量。

**辨析**　维护旧项目时仍需理解 Vuex。官方建议新项目优先考虑 Pinia，迁移前要评估已有模块和插件。

**合上笔记想一想**　库存请求应放在 action 还是 mutation 里？为什么？

原始资料　[vuex.vuejs.org](https://vuex.vuejs.org/)

<a id="term-09"></a>

## Zustand

**第一次学**　[Zustand 的 set 到底替换了哪一层数据](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/zustand.md)

**边做边看**　[05.04　同一个订阅测试，四种状态管理方案](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#learn-f0309)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/04-state/README.md#try-f0309)

Zustand 用 store 保存数据和更新方法。React 组件通过选择器订阅需要的状态片段，更新时按所选结果的变化决定是否重新渲染。

**例子**　角标只选取 `state.count`，修改商店里的主题色时，选中的数量没变，就不会因此触发角标更新。

**辨析**　订阅整个 store 会扩大更新范围。每次都新建一个结果对象也会改变引用，需要留意比较方式。

**合上笔记想一想**　只想显示商品件数，为什么优先选择一个数字而非整个 store？

原始资料　[zustand.docs.pmnd.rs](https://zustand.docs.pmnd.rs/learn/getting-started/introduction)

<a id="term-10"></a>

## 前端国际化（i18n）

**第一次学**　[前端国际化 i18n 为何光翻译按钮还不够](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/internationalization.md)

**边做边看**　[05.05　切换语言时保留数量与币种](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/05-locales/README.md#learn-f0310)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/05-locales/README.md#try-f0310)

国际化把界面语言、地区习惯和业务数据分开。除了翻译文本，日期、货币、数字分组及复数形式也要根据区域处理。

**例子**　同一个数值 `1234.5` 经 `Intl.NumberFormat` 格式化，在美国英语中可显示为 `1,234.5`，在德语中为 `1.234,5`。

**辨析**　格式化后的字符串适合展示。计算和排序应保留原始数值，避免按某种地区的分隔符误读。

**合上笔记想一想**　切换界面语言后，为什么订单排序和总价应该保持一致？

原始资料　[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Intl)

<a id="term-11"></a>

## i18next

**第一次学**　[i18next 怎样从同一个键找到两种语言的整句话](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/i18next.md)

**边做边看**　[05.05　切换语言时保留数量与币种](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/05-locales/README.md#learn-f0311)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/05-locales/README.md#try-f0311)

i18next 用翻译键查找语言资源，并依据语言规则选择复数分支。传入的数量参数需要命名为 `count`。

**例子**　在英语资源中准备 `item_one` 和 `item_other`。调用 `t('item', { count: 2 })` 时会选中后者。

**辨析**　不同语言的复数类别数量不同。自行判断数量是否大于 1 难以覆盖所有语言规则。

**合上笔记想一想**　为什么资源里已经有复数文案，传入名为 quantity 的参数却没有选中它？

原始资料　[i18next.com](https://www.i18next.com/translation-function/plurals)

<a id="term-12"></a>

## react-intl（React Intl）

**第一次学**　[react-intl 如何让 React 组件在语言切换后保留数量](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/react-intl.md)

**边做边看**　[05.05　切换语言时保留数量与币种](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/05-locales/README.md#learn-f0312)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/05-locales/README.md#try-f0312)

React Intl 属于 FormatJS，借助 `IntlProvider` 传递语言环境和消息表，组件再根据消息标识和变量格式化内容。

**例子**　用 `FormattedMessage` 显示包含商品名和数量的整句提示，用 `FormattedNumber` 按选定币种显示金额。

**辨析**　不同语言的词序可能相反。把一句话拆成几个固定顺序的片段，会限制译者调整语序。

**合上笔记想一想**　一条含用户名和数量的消息，为什么适合整句翻译后再插入变量？

原始资料　[formatjs.github.io](https://formatjs.github.io/docs/react-intl/components/)

## 串联练习

回到本章开头的问题，先画出或口述你的处理步骤。

<details>
<summary>对照一个具体场景</summary>

让两个组件分别显示商品总件数和合计。单价为 15 元，数量从 1 改为 2，核对总额随之从 15 变成 30。切换语言后只应改变文案和格式，购物车数量要保持不变。

</details>

[← 上一章](02-toolchain.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-03)　·　[下一章 →](04-style.md)
