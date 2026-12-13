# 04　样式如何组织，组件如何复用

[← 上一章](03-view.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-04)　·　[下一章 →](05-motion.md)

> 两个页面都写了 button 类，怎样避免互相改色，又能让全站共用一套主题？

<a id="term-01"></a>

## CSS 预处理器（Preprocessor）

**第一次学**　[CSS 预处理器在浏览器打开页面之前做了什么](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/css-preprocessors.md)

**边做边看**　[06.01　用 Sass 和 Less 编译同一枚库存标记](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/01-styles/README.md#learn-f0401)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/01-styles/README.md#try-f0401)

预处理器在构建时把带变量、混入等扩展语法的源文件转换为 CSS，浏览器最终按普通 CSS 的层叠规则计算样式。

**例子**　在源文件中定义统一间距，多处引用后编译，可以在输出文件里找到展开的具体长度值。

**辨析**　编译期变量在网页运行时通常已经消失。若要即时换肤，可考虑在输出中保留 CSS 自定义属性。

**合上笔记想一想**　为什么在开发者工具中找不到源文件里的预处理器变量？

原始资料　[sass-lang.com](https://sass-lang.com/documentation/variables/)

<a id="term-02"></a>

## Sass

**第一次学**　[Sass 怎样把一条带参数的样式规则展开成两份 CSS](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/sass.md)

**边做边看**　[06.01　用 Sass 和 Less 编译同一枚库存标记](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/01-styles/README.md#learn-f0402)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/01-styles/README.md#try-f0402)

Sass 扩展了 CSS 的组织与复用能力，常见的 SCSS 语法使用花括号。`@mixin` 可声明一组带参数的样式，`@include` 在使用处展开。

**例子**　把圆角和内边距写进按钮混入，卡片和工具栏各传入一个尺寸，编译后得到两套具体声明。

**辨析**　反复展开大段混入会增加输出体积。复用源码后仍需确认最终 CSS 的大小。

**合上笔记想一想**　为什么提取混入能缩短源文件，却可能让编译后的 CSS 变大？

原始资料　[sass-lang.com](https://sass-lang.com/documentation/at-rules/mixin/)

<a id="term-03"></a>

## Less

**第一次学**　[Less 中的 @ 和点号，分别表示变量、类还是可调用的规则](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/less.md)

**边做边看**　[06.01　用 Sass 和 Less 编译同一枚库存标记](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/01-styles/README.md#learn-f0403)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/01-styles/README.md#try-f0403)

Less 用 `@` 声明变量，支持嵌套规则、参数化混入和条件判断。编译时可用统一参数生成样式变体。

**例子**　定义 `@gap: 8px;`，列表采用 `gap: @gap`，面板采用 `padding: (@gap * 2)`，输出间距分别为 8 和 16 像素。

**辨析**　多层嵌套会展开成长选择器，让样式更依赖页面结构，后续覆盖也可能更困难。

**合上笔记想一想**　同一个间距变量用于列表和面板，怎样让面板内边距始终是两倍？

原始资料　[lesscss.org](https://lesscss.org/features/)

<a id="term-04"></a>

## CSS 模块化（样式作用域）

**第一次学**　[CSS 模块化先问一件事，这条样式会选中谁](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/css-scope.md)

**边做边看**　[06.02　两个组件都叫 label，怎样避免互相覆盖](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/02-scope/README.md#learn-f0404)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/02-scope/README.md#try-f0404)

样式模块化明确一段样式归哪个组件、哪些规则可以跨组件共享。常见做法有局部类名、组件封装以及单独维护主题变量。

**例子**　商品卡和弹窗都需要标题，分别维护自己的标题类，文字颜色则共同读取一项主题设置。

**辨析**　类名隔离主要解决名称冲突。继承属性、全局元素选择器和层叠顺序仍然会影响组件。

**合上笔记想一想**　两个标题类名完全不同，为什么仍可能一起改变字体？

原始资料　[css-modules/css-modules](https://github.com/css-modules/css-modules)

<a id="term-05"></a>

## CSS Modules

**第一次学**　[CSS Modules 怎样让两个 .label 在同一页各管各的](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/css-modules.md)

**边做边看**　[06.02　两个组件都叫 label，怎样避免互相覆盖](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/02-scope/README.md#learn-f0405)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/02-scope/README.md#try-f0405)

CSS Modules 默认把类名等标识限定在局部作用域。构建工具处理样式文件并导出局部名字与最终类名的映射。

**例子**　在 Vite 中用 `import styles from './Card.module.css'`，把 `styles.title` 绑定到标题，浏览器会看到转换后的类名。

**辨析**　在模板里直接写字符串 `title` 会绕过映射。要共享全局规则，应明确划出全局范围。

**合上笔记想一想**　样式文件里明明定义了 title，为什么写普通 class 却匹配不上？

原始资料　[vite.dev](https://vite.dev/guide/features.html#css-modules)

<a id="term-06"></a>

## CSS-in-JS

**第一次学**　[CSS-in-JS 怎样根据传给组件的库存值决定背景色](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/css-in-js.md)

**边做边看**　[06.02　两个组件都叫 label，怎样避免互相覆盖](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/02-scope/README.md#learn-f0406)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/02-scope/README.md#try-f0406)

CSS-in-JS 是用 JavaScript 描述和组织样式的一类方案。部分实现根据组件属性在运行时生成规则，另一些支持构建期提取。

**例子**　用 styled-components 声明按钮，根据传入的 `$primary` 决定背景色。使用者传递语义属性即可切换外观。

**辨析**　大量连续变化的值可能生成许多规则。对高频位置变化可考虑直接设置内联值或 CSS 变量。

**合上笔记想一想**　为何按钮主次样式适合预定义，而鼠标坐标不宜每次生成一个新类？

原始资料　[styled-components.com](https://styled-components.com/docs/basics)

<a id="term-07"></a>

## CSS 框架（CSS Framework）

**第一次学**　[CSS 框架为什么只加几个类名就能让卡片并排](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/css-frameworks.md)

**边做边看**　[06.03　三种 CSS 框架完成同一张响应式周报](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/03-css/README.md#learn-f0407)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/03-css/README.md#try-f0407)

CSS 框架提供可复用的布局、断点、工具类或组件样式。使用前先看它要求的 HTML 结构，再判断哪些行为还需额外实现。

**例子**　用响应式栅格让卡片在窄屏占整行，在中等屏幕占一半宽度，验证切换断点时是否正确换行。

**辨析**　不同框架可能重设相同的基础样式。混用时要核对类名冲突、加载顺序和最终体积。

**合上笔记想一想**　为什么框架样式加载后，已有页面中没写新类的元素也可能变样？

原始资料　[getbootstrap.com](https://getbootstrap.com/docs/5.3/layout/grid/)

<a id="term-08"></a>

## Bootstrap

**第一次学**　[Bootstrap 怎么从十二份栅格走到可展开的两张卡](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/bootstrap.md)

**边做边看**　[06.03　三种 CSS 框架完成同一张响应式周报](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/03-css/README.md#learn-f0408)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/03-css/README.md#try-f0408)

Bootstrap 提供响应式布局、组件样式和配套 JavaScript 插件。以第 5 版为例，折叠组件用数据属性关联触发按钮与目标区域。

**例子**　按钮带 `data-bs-toggle="collapse"`，并用 `data-bs-target="#filters"` 指向筛选区，加载插件后可切换显隐。

**辨析**　只加载 CSS 会得到样式，交互还依赖对应插件。若点击无效，应核对插件、目标标识和版本。

**合上笔记想一想**　折叠按钮外观正常却点不开，优先检查哪三处？

原始资料　[getbootstrap.com](https://getbootstrap.com/docs/5.3/components/collapse/)

<a id="term-09"></a>

## Tailwind CSS

**第一次学**　[Tailwind CSS 从类名到最终样式，中间经过了什么](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/tailwind.md)

**边做边看**　[06.03　三种 CSS 框架完成同一张响应式周报](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/03-css/README.md#learn-f0409)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/03-css/README.md#try-f0409)

Tailwind CSS 用细粒度工具类组合样式。构建过程扫描指定源文件中的候选类名，为识别到的有效类生成 CSS。

**例子**　把状态映射为完整的 `bg-red-500` 和 `bg-green-500`，扫描器就能在源码中发现两者。

**辨析**　运行时拼接颜色片段可能让完整类名从未出现在源码中，最终生成的 CSS 因而缺少对应规则。

**合上笔记想一想**　页面 DOM 已经有正确的类名，为什么样式表中仍可能找不到它？

原始资料　[tailwindcss.com](https://tailwindcss.com/docs/detecting-classes-in-source-files)

<a id="term-10"></a>

## Bulma

**第一次学**　[Bulma 怎样用 columns 排列卡片，再让手机菜单可以开合](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/bulma.md)

**边做边看**　[06.03　三种 CSS 框架完成同一张响应式周报](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/03-css/README.md#learn-f0410)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/03-css/README.md#try-f0410)

Bulma 提供布局和组件的 CSS 规则。响应式导航将菜单的显示状态交给类名控制，应用需要自行处理点击行为。

**例子**　移动端点击菜单按钮时，同时切换按钮和菜单区域的 `is-active` 类，并同步按钮的 `aria-expanded`。

**辨析**　如果只给按钮切换状态，图标可能已经变化，菜单却仍处于隐藏状态。还要保证键盘能操作按钮。

**合上笔记想一想**　汉堡图标已变化但菜单不显示，该检查哪个元素？

原始资料　[bulma.io](https://bulma.io/documentation/components/navbar/)

<a id="term-11"></a>

## 前端组件库（UI Component Library）

**第一次学**　[前端组件库交给你一个按钮，你还要写哪一半](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/ui-components.md)

**边做边看**　[05.06　用两套组件库实现同一个防重复提交按钮](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/06-components/README.md#learn-f0411)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/06-components/README.md#try-f0411)

组件库将视觉规则与行为封装成有输入、事件和组合方式的组件。选型时要核对技术框架、交互需求、可访问性和主题能力。

**例子**　试做一个含必填校验、禁用、键盘操作和提交失败提示的表单，比单看组件截图更能检验适配程度。

**辨析**　引入组件库后，业务规则、服务端验证和复杂场景的可用性仍要由应用负责。

**合上笔记想一想**　挑选表单组件库时，哪些问题必须通过交互原型才能看清？

原始资料　[ant.design](https://ant.design/components/overview/)

<a id="term-12"></a>

## Ant Design（antd）

**第一次学**　[Ant Design 从按钮到表单，怎样拿到一份合格的输入](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/ant-design.md)

**边做边看**　[05.06　用两套组件库实现同一个防重复提交按钮](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/06-components/README.md#learn-f0412)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/06-components/README.md#try-f0412)

Ant Design 的 React 表单组件用字段名连接控件和表单状态，并通过规则描述字段校验。表单实例可用于读取或更新字段。

**例子**　给 `Form.Item` 指定 `name="email"` 和必填规则，提交空值时可在字段附近显示提示。

**辨析**　命名字段由表单接管值。初始化可用 `initialValues`，异步取得数据后可用 `setFieldsValue` 更新。

**合上笔记想一想**　编辑已有用户时，为什么异步数据回来后只改输入框默认值可能无效？

原始资料　[ant.design](https://ant.design/components/form/)

<a id="term-13"></a>

## Material-UI（现称 Material UI，MUI）

**第一次学**　[Material UI（MUI）里颜色、输入和校验各归谁管](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/mui.md)

**边做边看**　[05.06　用两套组件库实现同一个防重复提交按钮](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/06-components/README.md#learn-f0413)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/06-components/README.md#try-f0413)

Material UI 是面向 React 的组件库。通过 `createTheme` 配置调色板、字体和组件默认规则，再由 `ThemeProvider` 向子树提供主题。

**例子**　给管理区配置不同的主色，使用主题主色的按钮会随之变化，页面其他区域仍可使用另一套主题。

**辨析**　直接写死颜色的自定义样式可能绕开主题。排查时先确认组件位于哪个提供者下，再检查颜色来源。

**合上笔记想一想**　改了调色板，为什么只有部分按钮变色？

原始资料　[mui.com](https://mui.com/material-ui/customization/theming/)

<a id="term-14"></a>

## Element UI

**第一次学**　[Element UI 旧页面里，为什么申请一本却收到两本的回执](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/element-ui.md)

**边做边看**　[05.07　在 Vue 2 旧项目中维护 Element UI](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/07-element/README.md#learn-f0414)　·　[独立练习与参考解法](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/practice/07-element/README.md#try-f0414)

Element UI 是面向 Vue 2 的组件库，常用于已有管理后台。使用 Vue 3 时可评估同一生态中的 Element Plus。

**例子**　维护历史表格页面，先核对 `vue` 与 `element-ui` 的依赖版本，再按对应文档检查列定义、插槽和分页事件。

**辨析**　迁移到 Vue 3 涉及组件包、注册方式和接口兼容性。应选包含表单验证与弹窗的页面做回归验证。

**合上笔记想一想**　看到 Vue 2 项目导入 element-ui，为什么不能照抄 Element Plus 的示例？

原始资料　[ElemeFE/element](https://github.com/ElemeFE/element) · [element-plus.org](https://element-plus.org/en-US/)

## 串联练习

回到本章开头的问题，先画出或口述你的处理步骤。

<details>
<summary>对照一个具体场景</summary>

给商品卡和结算栏各写一个局部的 `.button`，让两者共享主题色，但只把结算按钮加粗。检查浏览器中的类名和计算样式，再切换主题。预期两处一起换色，只有结算按钮保持粗体。

</details>

[← 上一章](03-view.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-04)　·　[下一章 →](05-motion.md)
