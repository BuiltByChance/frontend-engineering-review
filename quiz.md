# 前端工程与渲染 · 闭卷自测

[返回目录](README.md)　·　[按词查找](index.md)　·　[动手实验](lab/README.md)

每题先用自己的话解释机制，举一个例子，再说出一个会改变结论的条件。展开核对后，在纸上记下答漏的题号。隔天只重答这些题。

[01 一段 JavaScript 在哪里运行](#test-01)　·　[02 从依赖清单到上线产物](#test-02)　·　[03 组件、状态与多语言界面](#test-03)　·　[04 样式如何组织，组件如何复用](#test-04)　·　[05 动作与图表如何表达变化](#test-05)　·　[06 测试、代码检查和可运行文档](#test-06)　·　[07 线上页面为何变慢或出错](#test-07)　·　[08 页面在什么时候生成](#test-08)　·　[09 静态站点、部署与跨平台体验](#test-09)

<a id="test-01"></a>

## [01　一段 JavaScript 在哪里运行](notes/01-modules.md)

**01-01**　为什么交付前还要用生产产物预览一次？

<details>
<summary>展开核对</summary>

**[前端工程化](notes/01-modules.md#term-01)**　把依赖安装、源代码转换、校验、测试和交付固定为可重复的步骤。每一步都要明确输入、产物和失败条件。

新同事取到代码，按锁文件安装依赖，运行检查和构建，最终在产物目录看到网页与带哈希的脚本。

本地开发服务器能打开首页，仍需检查正式构建和部署路径。

</details>

**01-02**　两个文件都有同名变量，怎样防止它们互相干扰？

<details>
<summary>展开核对</summary>

**[前端模块化](notes/01-modules.md#term-02)**　把程序按职责拆分，模块只导出外部需要的接口。导入关系构成依赖图，决定哪些代码需要一起加载。

购物车和订单页都从 `money.js` 导入同一个格式化函数，各自的局部变量互不影响。

拆成多个文件后仍向全局对象写同一个名字，依旧可能互相覆盖。

</details>

**01-03**　导入的计数值为什么会变化，调用方能直接给它赋值吗？

<details>
<summary>展开核对</summary>

**[ES Modules（ESM）](notes/01-modules.md#term-03)**　ES 标准模块用 `export` 声明接口，用静态 `import` 建立可分析的依赖关系。导入方读取的是导出方维护的实时绑定。

模块导出计数值和递增函数，调用函数后再次读取导入值，会看见新数值。按需加载可用 `import()`。

导入方不能直接给这个绑定重新赋值。在 Node.js 中，还需注意扩展名和包的模块类型。

</details>

**01-04**　为什么导出函数后，调用方取得的仍是空对象？

<details>
<summary>展开核对</summary>

**[CommonJS（CJS）](notes/01-modules.md#term-04)**　Node.js 的传统模块机制用 `require()` 同步取得模块导出值。每个文件有私有作用域，首次加载后通常按解析后的文件名缓存。

在 `tax.cjs` 中写 `module.exports = calcTax`，调用方就能用 `require('./tax.cjs')` 取得函数。

单写 `exports = calcTax` 只改了局部变量指向，无法替换实际导出值。

</details>

**01-05**　为什么把 AMD 文件直接改成模块脚本仍提示 define 未定义？

<details>
<summary>展开核对</summary>

**[AMD（Asynchronous Module Definition）](notes/01-modules.md#term-05)**　AMD 用依赖列表和工厂函数描述模块。RequireJS 等加载器可以异步取得浏览器端脚本，等依赖就绪再调用工厂函数。

`define(['cart'], cart => cart.total())` 表示先取得购物车模块，再算出当前总价作为导出值。

浏览器原生模块没有内置 `define`。维护旧项目时要查找负责解析模块标识的加载器。

</details>

**01-06**　一段代码语法正确却缺少全局对象，该查哪一层？

<details>
<summary>展开核对</summary>

**[JavaScript 运行时（Runtime）](notes/01-modules.md#term-06)**　运行时把执行语言的引擎和宿主提供的能力组合在一起。语言规定表达式如何求值，宿主决定哪些外部资源可用。

`Array.map` 属于语言能力，页面元素来自浏览器 DOM，本地文件访问则依赖具体运行时及其权限。

两个环境都能解析同一段语法，依然可能提供不同的全局对象和模块解析规则。

</details>

**01-07**　为什么能在 Node.js 里调用 fetch，却不能直接更新网页标题？

<details>
<summary>展开核对</summary>

**[Node.js](notes/01-modules.md#term-07)**　Node.js 让 JavaScript 在浏览器之外运行，提供文件系统、网络和进程等接口，常用于服务端程序和前端构建脚本。

构建脚本借助 `node:fs` 读取目录并生成文章索引，浏览器收到的只需是已经生成的数据文件。

Node.js 也提供若干 Web API，但默认没有承载网页的 `document`，共享模块要隔离 DOM 操作。

</details>

**01-08**　Bun 已经运行了 TypeScript，为什么还要独立做类型检查？

<details>
<summary>展开核对</summary>

**[Bun](notes/01-modules.md#term-08)**　Bun 将 JavaScript 运行时、依赖安装、测试和打包工具放进同一套命令，也能直接运行包含 TypeScript 语法的文件。

`bun run report.ts` 执行报表脚本，`bun test` 运行测试。前者能启动只说明完成了必要的转换并进入执行阶段。

运行时去除类型注解不会证明类型关系正确。迁移 Node.js 项目还要验证所用 API 的兼容性。

</details>

**01-09**　已授予目录读取权限，程序为什么仍可能无法上传结果？

<details>
<summary>展开核对</summary>

**[Deno](notes/01-modules.md#term-09)**　Deno 为文件、网络等敏感操作设置权限边界。脚本可使用标准 Web API，读取本地数据等操作则需要相应授权。

读取 `./data` 下的报表时，可为该次运行授予 `--allow-read=./data`，不必开放整个文件系统。

读取数据文件的权限不自动带来网络权限。自动化环境还需考虑无法交互确认的情况。

</details>

**01-10**　为什么给网络返回值标注类型后还需要运行时校验？

<details>
<summary>展开核对</summary>

**[TypeScript（JavaScript 的类型超集）](notes/01-modules.md#term-10)**　TypeScript 在 JavaScript 之上加入静态类型检查和类型推断。编译成 JavaScript 时，多数纯类型信息会被擦除。

把字符串 `'3'` 传给声明接收 `number` 的数量计算函数，类型检查器会在运行前报告参数不匹配。

给接口响应写类型断言不会验证真实数据。边界处仍需检查字段是否存在及其取值类型。

</details>

<a id="test-02"></a>

## [02　从依赖清单到上线产物](notes/02-toolchain.md)

**02-01**　有了版本范围，为什么团队通常还会提交锁文件？

<details>
<summary>展开核对</summary>

**[包管理器（Package Manager）](notes/02-toolchain.md#term-01)**　包管理器解析版本范围，下载依赖，组织直接依赖和传递依赖。清单表达项目接受的版本，锁文件记录一次具体解析结果。

清单允许 `^2.1.0` 时，锁文件可以固定为 `2.3.1`。干净环境按锁文件安装，就能减少依赖意外漂移。

锁文件覆盖依赖解析，复现构建还要控制运行时、工具版本与环境配置。

</details>

**02-02**　流水线发现依赖清单与锁文件冲突，应该在哪里修正？

<details>
<summary>展开核对</summary>

**[npm（NPM）](notes/02-toolchain.md#term-02)**　npm 提供命令行工具来安装包、运行脚本和维护依赖。应用项目通常在开发时更新依赖，在持续集成中按锁文件执行干净安装。

给 `package.json` 手动新增依赖却没有更新 `package-lock.json`，执行 `npm ci` 会因两者不一致而失败。

`npm ci` 要求已有锁文件，会清理现有依赖目录。要调整依赖，应在开发环境更新并审查变更。

</details>

**02-03**　安装成功却找不到 node_modules，如何判断原因？

<details>
<summary>展开核对</summary>

**[Yarn（yarnpkg）](notes/02-toolchain.md#term-03)**　Yarn 是包管理器，旧版还提供 `yarnpkg` 命令名。现代 Yarn 的 Plug'n'Play 模式通过加载文件记录包的位置和可见依赖。

项目出现 `.pnp.cjs` 却没有传统 `node_modules` 目录时，先确认当前采用的安装模式。

依赖旧目录布局的工具可能需要适配。现代 Yarn 也可配置成使用常规目录布局。

</details>

**02-04**　为何更换包管理器后，过去能导入的传递依赖突然找不到了？

<details>
<summary>展开核对</summary>

**[pnpm](notes/02-toolchain.md#term-04)**　pnpm 在常用的隔离布局中复用内容寻址存储，通过链接把包文件放入项目，并用符号链接表达包之间的依赖关系。

应用依赖 A，A 又依赖 B。应用通常能直接导入 A，B 则从 A 自己的依赖位置解析。

其他包间接带来的 B 未必能从应用入口导入。若业务代码要调用 B，应显式声明依赖。

</details>

**02-05**　只想检查类型，如何避免检查工具再写一份构建产物？

<details>
<summary>展开核对</summary>

**[编译器与转译器（Compiler / Transpiler）](notes/02-toolchain.md#term-05)**　编译器把源程序转换为目标形式。前端常把从一种源码语法转换到另一种源码语法称作转译，类型检查可以独立执行。

在配置了项目文件的目录运行 `tsc --noEmit`，可收到类型诊断，却不会输出新的 JavaScript 文件。

构建流程可把检查与发射代码交给不同工具。定位错误时要区分语法解析、类型检查和生成代码。

</details>

**02-06**　浏览器已经能解析脚本，为什么仍提示某个内置方法不存在？

<details>
<summary>展开核对</summary>

**[Babel](notes/02-toolchain.md#term-06)**　Babel 用插件和预设把现代 JavaScript 语法转换成目标环境能理解的形式，也可转换 JSX 等语法扩展。

若目标浏览器不支持可选链，配置对应转换后，`user?.name` 可以变成先判断空值再读取属性的代码。

转换语法不会自动补全缺失的运行时 API。使用新内置方法还要核对兼容性，必要时引入补丁。

</details>

**02-07**　如何验证一次拆包真的减少了首页下载量？

<details>
<summary>展开核对</summary>

**[前端构建工具（Build Tools）](notes/02-toolchain.md#term-07)**　构建工具从入口追踪模块和资源，应用转换规则，再把依赖图输出成浏览器可加载的文件。分块决定何时下载哪些代码。

把报表页改成动态导入后，检查产物和网络记录，确认访问首页时是否还会下载体积较大的图表库。

压缩只减少传输体积。若多个入口都同步引用图表库，延迟加载一个页面可能无法让它离开首屏。

</details>

**02-08**　给定这组 loader，为什么 sass-loader 写在最后却最先工作？

<details>
<summary>展开核对</summary>

**[webpack（Webpack）](notes/02-toolchain.md#term-08)**　webpack 从入口建立模块图，用 loader 转换具体文件，用插件参与构建过程与产物处理。多个普通 loader 通常从右向左执行。

给 `.scss` 配置 `['style-loader', 'css-loader', 'sass-loader']`，先编译 Sass，再处理 CSS 依赖，最后注入页面。

样式编译报错先查转换规则与次序。若要在构建结束后生成资源清单，则适合使用插件。

</details>

**02-09**　开发服务器和生产预览各自能发现哪些问题？

<details>
<summary>展开核对</summary>

**[Vite](notes/02-toolchain.md#term-09)**　Vite 的开发服务器利用原生 ES 模块和即时转换提供模块热更新。生产构建则生成适合部署的优化资源，两者目的不同。

修改组件样式后，开发页可以局部更新。运行 `vite build` 后，再用 `vite preview` 检查生成的页面。

预览命令用于本地核验。部署在子路径时还要验证资源地址，开发时根路径可用并不保证线上正确。

</details>

**02-10**　为什么一个没有被使用的导出所在的文件仍可能出现在产物中？

<details>
<summary>展开核对</summary>

**[Rollup](notes/02-toolchain.md#term-10)**　Rollup 以模块为单位分析导入导出关系，按目标格式打包应用或库。它能在保持程序行为的前提下移除未使用的代码。

工具库同时导出加法和乘法，应用只导入加法。若乘法实现没有副作用且不可达，最终包可省去它。

模块顶层的注册或日志可能影响运行结果。看到未引用的导出时，仍要检查相关模块是否有副作用。

</details>

**02-11**　为什么 esbuild 构建通过的程序仍可能有类型错误？

<details>
<summary>展开核对</summary>

**[esbuild](notes/02-toolchain.md#term-11)**　esbuild 提供快速转换、打包和压缩功能。它能解析 TypeScript 并移除类型语法，转换主要按单个文件进行。

`const n: number = '3'` 可在转译后变成含字符串的 JavaScript。额外运行 `tsc --noEmit` 才会报告这个类型错误。

在流水线中单独保留类型检查，并确保项目写法适合逐文件转换。

</details>

**02-12**　为什么比较两个打包器时不能只记录构建耗时？

<details>
<summary>展开核对</summary>

**[Rspack](notes/02-toolchain.md#term-12)**　Rspack 使用 Rust 实现打包核心，并提供兼容许多 webpack 配置、loader 和插件的接口，适合评估既有工程的构建迁移。

选一个含动态导入和样式处理的入口，比较迁移前后的分块、资源路径、页面表现和冷启动时间。

兼容性要按实际插件逐项验证，尤其留意直接使用打包器内部接口的自定义插件。

</details>

<a id="test-03"></a>

## [03　组件、状态与多语言界面](notes/03-view.md)

**03-01**　只比较组件模板的长短，会漏掉哪些选型条件？

<details>
<summary>展开核对</summary>

**[前端框架与库（UI Frameworks & Libraries）](notes/03-view.md#term-01)**　组件把界面拆成可组合的单元。库可聚焦视图更新，框架还可能为依赖注入、表单与路由等问题提供统一约定。

一个商品卡片组件接收价格和名称，点击时向父组件报告商品编号。列表页面复用它来显示多条记录。

评估选型时还需看团队要自行集成哪些能力、组件的复用范围和升级成本。

</details>

**03-02**　一次重新渲染是否意味着页面上每个 DOM 节点都会被替换？

<details>
<summary>展开核对</summary>

**[React](notes/03-view.md#term-02)**　React 用组件根据输入和状态计算界面。状态更新可以触发重新渲染，提交阶段才把必要的差异反映到 DOM。

购物车数量增加后，父组件和子组件可能重新执行，但如果标题内容未变，原来的标题节点可继续复用。

渲染可能发生多次。把付款请求放进渲染函数会让请求次数脱离用户的点击次数。

</details>

**03-03**　数据已经改变，为什么立即测量到的元素宽度仍可能是旧值？

<details>
<summary>展开核对</summary>

**[Vue.js（Vue）](notes/03-view.md#term-03)**　Vue 用响应式数据配合模板描述视图。组件渲染时会追踪读取的响应式值，值变化后框架安排更新相关视图。

在脚本里定义 `const count = ref(1)`，执行 `count.value++`，直接在模板中使用的顶层 `count` 会显示 2。

多次修改会批量更新 DOM。若要读取更新后的元素尺寸，可在修改后等待 `nextTick()`。

</details>

**03-04**　要把总价从 30 改成 45，应该写入哪个信号？

<details>
<summary>展开核对</summary>

**[Angular](notes/03-view.md#term-04)**　Angular 将界面组织为组件。信号用函数调用读取当前值，`computed` 会追踪计算过程中实际读取的信号，按需计算派生值。

设 `qty = signal(2)`，用 `computed(() => qty() * 15)` 计算总价。执行 `qty.set(3)` 后再读取总价会得到 45。

计算信号只读，应更新源信号。分支变化还可能改变下一次要追踪的依赖。

</details>

**03-05**　删除商品后角标偶尔不变，如何从数据结构上避免这种问题？

<details>
<summary>展开核对</summary>

**[状态管理（State Management）](notes/03-view.md#term-05)**　状态管理决定谁持有原始数据、谁可以修改、变化后如何通知使用者。共享数据可上移到最近的公共父组件。

列表和角标都读取同一份购物车明细，件数由明细求和。删除商品时只改明细，两处显示随之变化。

把能计算出的总数再存一份，容易漏掉某条更新路径。仅组件自己用的状态通常可以留在本地。

</details>

**03-06**　为什么只给 reducer 提供相同的旧状态和事件就应该得到相同的结果？

<details>
<summary>展开核对</summary>

**[Redux](notes/03-view.md#term-06)**　Redux 用 action 描述发生的事件，store 把旧状态和 action 交给 reducer 算出新状态，视图通过选择器读取数据。

点击加入购物车后派发包含商品编号的事件，reducer 更新数量，角标选择器再从商品明细求和。

reducer 应保持纯粹。请求服务器或读写外部存储等副作用应放在中间件等合适位置。

</details>

**03-07**　为什么把属性读数提前到 autorun 外面后界面就不再更新？

<details>
<summary>展开核对</summary>

**[MobX](notes/03-view.md#term-07)**　MobX 让数据可观察，在受追踪的函数同步执行时记录实际读取的属性。属性发生变化后，相应计算或观察者会重新运行。

在 `autorun` 内部读取 `cart.total` 会建立关联。如果在外面先复制成一个数字，内部只读该数字，就没有这个关联。

在定时器回调中才访问属性，也可能错过当前追踪过程。排查时要找出属性究竟在哪里被读取。

</details>

**03-08**　库存请求应放在 action 还是 mutation 里？为什么？

<details>
<summary>展开核对</summary>

**[Vuex](notes/03-view.md#term-08)**　Vuex 为 Vue 应用集中管理共享状态，用 getter 提取派生值，通过提交 mutation 改变状态，action 可以组织异步流程。

用 action 请求库存，成功后提交同步 mutation 写入结果，多个页面就能读到一致的可售数量。

维护旧项目时仍需理解 Vuex。官方建议新项目优先考虑 Pinia，迁移前要评估已有模块和插件。

</details>

**03-09**　只想显示商品件数，为什么优先选择一个数字而非整个 store？

<details>
<summary>展开核对</summary>

**[Zustand](notes/03-view.md#term-09)**　Zustand 用 store 保存数据和更新方法。React 组件通过选择器订阅需要的状态片段，更新时按所选结果的变化决定是否重新渲染。

角标只选取 `state.count`，修改商店里的主题色时，选中的数量没变，就不会因此触发角标更新。

订阅整个 store 会扩大更新范围。每次都新建一个结果对象也会改变引用，需要留意比较方式。

</details>

**03-10**　切换界面语言后，为什么订单排序和总价应该保持一致？

<details>
<summary>展开核对</summary>

**[前端国际化（i18n）](notes/03-view.md#term-10)**　国际化把界面语言、地区习惯和业务数据分开。除了翻译文本，日期、货币、数字分组及复数形式也要根据区域处理。

同一个数值 `1234.5` 经 `Intl.NumberFormat` 格式化，在美国英语中可显示为 `1,234.5`，在德语中为 `1.234,5`。

格式化后的字符串适合展示。计算和排序应保留原始数值，避免按某种地区的分隔符误读。

</details>

**03-11**　为什么资源里已经有复数文案，传入名为 quantity 的参数却没有选中它？

<details>
<summary>展开核对</summary>

**[i18next](notes/03-view.md#term-11)**　i18next 用翻译键查找语言资源，并依据语言规则选择复数分支。传入的数量参数需要命名为 `count`。

在英语资源中准备 `item_one` 和 `item_other`。调用 `t('item', { count: 2 })` 时会选中后者。

不同语言的复数类别数量不同。自行判断数量是否大于 1 难以覆盖所有语言规则。

</details>

**03-12**　一条含用户名和数量的消息，为什么适合整句翻译后再插入变量？

<details>
<summary>展开核对</summary>

**[react-intl（React Intl）](notes/03-view.md#term-12)**　React Intl 属于 FormatJS，借助 `IntlProvider` 传递语言环境和消息表，组件再根据消息标识和变量格式化内容。

用 `FormattedMessage` 显示包含商品名和数量的整句提示，用 `FormattedNumber` 按选定币种显示金额。

不同语言的词序可能相反。把一句话拆成几个固定顺序的片段，会限制译者调整语序。

</details>

<a id="test-04"></a>

## [04　样式如何组织，组件如何复用](notes/04-style.md)

**04-01**　为什么在开发者工具中找不到源文件里的预处理器变量？

<details>
<summary>展开核对</summary>

**[CSS 预处理器（Preprocessor）](notes/04-style.md#term-01)**　预处理器在构建时把带变量、混入等扩展语法的源文件转换为 CSS，浏览器最终按普通 CSS 的层叠规则计算样式。

在源文件中定义统一间距，多处引用后编译，可以在输出文件里找到展开的具体长度值。

编译期变量在网页运行时通常已经消失。若要即时换肤，可考虑在输出中保留 CSS 自定义属性。

</details>

**04-02**　为什么提取混入能缩短源文件，却可能让编译后的 CSS 变大？

<details>
<summary>展开核对</summary>

**[Sass](notes/04-style.md#term-02)**　Sass 扩展了 CSS 的组织与复用能力，常见的 SCSS 语法使用花括号。`@mixin` 可声明一组带参数的样式，`@include` 在使用处展开。

把圆角和内边距写进按钮混入，卡片和工具栏各传入一个尺寸，编译后得到两套具体声明。

反复展开大段混入会增加输出体积。复用源码后仍需确认最终 CSS 的大小。

</details>

**04-03**　同一个间距变量用于列表和面板，怎样让面板内边距始终是两倍？

<details>
<summary>展开核对</summary>

**[Less](notes/04-style.md#term-03)**　Less 用 `@` 声明变量，支持嵌套规则、参数化混入和条件判断。编译时可用统一参数生成样式变体。

定义 `@gap: 8px;`，列表采用 `gap: @gap`，面板采用 `padding: (@gap * 2)`，输出间距分别为 8 和 16 像素。

多层嵌套会展开成长选择器，让样式更依赖页面结构，后续覆盖也可能更困难。

</details>

**04-04**　两个标题类名完全不同，为什么仍可能一起改变字体？

<details>
<summary>展开核对</summary>

**[CSS 模块化（样式作用域）](notes/04-style.md#term-04)**　样式模块化明确一段样式归哪个组件、哪些规则可以跨组件共享。常见做法有局部类名、组件封装以及单独维护主题变量。

商品卡和弹窗都需要标题，分别维护自己的标题类，文字颜色则共同读取一项主题设置。

类名隔离主要解决名称冲突。继承属性、全局元素选择器和层叠顺序仍然会影响组件。

</details>

**04-05**　样式文件里明明定义了 title，为什么写普通 class 却匹配不上？

<details>
<summary>展开核对</summary>

**[CSS Modules](notes/04-style.md#term-05)**　CSS Modules 默认把类名等标识限定在局部作用域。构建工具处理样式文件并导出局部名字与最终类名的映射。

在 Vite 中用 `import styles from './Card.module.css'`，把 `styles.title` 绑定到标题，浏览器会看到转换后的类名。

在模板里直接写字符串 `title` 会绕过映射。要共享全局规则，应明确划出全局范围。

</details>

**04-06**　为何按钮主次样式适合预定义，而鼠标坐标不宜每次生成一个新类？

<details>
<summary>展开核对</summary>

**[CSS-in-JS](notes/04-style.md#term-06)**　CSS-in-JS 是用 JavaScript 描述和组织样式的一类方案。部分实现根据组件属性在运行时生成规则，另一些支持构建期提取。

用 styled-components 声明按钮，根据传入的 `$primary` 决定背景色。使用者传递语义属性即可切换外观。

大量连续变化的值可能生成许多规则。对高频位置变化可考虑直接设置内联值或 CSS 变量。

</details>

**04-07**　为什么框架样式加载后，已有页面中没写新类的元素也可能变样？

<details>
<summary>展开核对</summary>

**[CSS 框架（CSS Framework）](notes/04-style.md#term-07)**　CSS 框架提供可复用的布局、断点、工具类或组件样式。使用前先看它要求的 HTML 结构，再判断哪些行为还需额外实现。

用响应式栅格让卡片在窄屏占整行，在中等屏幕占一半宽度，验证切换断点时是否正确换行。

不同框架可能重设相同的基础样式。混用时要核对类名冲突、加载顺序和最终体积。

</details>

**04-08**　折叠按钮外观正常却点不开，优先检查哪三处？

<details>
<summary>展开核对</summary>

**[Bootstrap](notes/04-style.md#term-08)**　Bootstrap 提供响应式布局、组件样式和配套 JavaScript 插件。以第 5 版为例，折叠组件用数据属性关联触发按钮与目标区域。

按钮带 `data-bs-toggle="collapse"`，并用 `data-bs-target="#filters"` 指向筛选区，加载插件后可切换显隐。

只加载 CSS 会得到样式，交互还依赖对应插件。若点击无效，应核对插件、目标标识和版本。

</details>

**04-09**　页面 DOM 已经有正确的类名，为什么样式表中仍可能找不到它？

<details>
<summary>展开核对</summary>

**[Tailwind CSS](notes/04-style.md#term-09)**　Tailwind CSS 用细粒度工具类组合样式。构建过程扫描指定源文件中的候选类名，为识别到的有效类生成 CSS。

把状态映射为完整的 `bg-red-500` 和 `bg-green-500`，扫描器就能在源码中发现两者。

运行时拼接颜色片段可能让完整类名从未出现在源码中，最终生成的 CSS 因而缺少对应规则。

</details>

**04-10**　汉堡图标已变化但菜单不显示，该检查哪个元素？

<details>
<summary>展开核对</summary>

**[Bulma](notes/04-style.md#term-10)**　Bulma 提供布局和组件的 CSS 规则。响应式导航将菜单的显示状态交给类名控制，应用需要自行处理点击行为。

移动端点击菜单按钮时，同时切换按钮和菜单区域的 `is-active` 类，并同步按钮的 `aria-expanded`。

如果只给按钮切换状态，图标可能已经变化，菜单却仍处于隐藏状态。还要保证键盘能操作按钮。

</details>

**04-11**　挑选表单组件库时，哪些问题必须通过交互原型才能看清？

<details>
<summary>展开核对</summary>

**[前端组件库（UI Component Library）](notes/04-style.md#term-11)**　组件库将视觉规则与行为封装成有输入、事件和组合方式的组件。选型时要核对技术框架、交互需求、可访问性和主题能力。

试做一个含必填校验、禁用、键盘操作和提交失败提示的表单，比单看组件截图更能检验适配程度。

引入组件库后，业务规则、服务端验证和复杂场景的可用性仍要由应用负责。

</details>

**04-12**　编辑已有用户时，为什么异步数据回来后只改输入框默认值可能无效？

<details>
<summary>展开核对</summary>

**[Ant Design（antd）](notes/04-style.md#term-12)**　Ant Design 的 React 表单组件用字段名连接控件和表单状态，并通过规则描述字段校验。表单实例可用于读取或更新字段。

给 `Form.Item` 指定 `name="email"` 和必填规则，提交空值时可在字段附近显示提示。

命名字段由表单接管值。初始化可用 `initialValues`，异步取得数据后可用 `setFieldsValue` 更新。

</details>

**04-13**　改了调色板，为什么只有部分按钮变色？

<details>
<summary>展开核对</summary>

**[Material-UI（现称 Material UI，MUI）](notes/04-style.md#term-13)**　Material UI 是面向 React 的组件库。通过 `createTheme` 配置调色板、字体和组件默认规则，再由 `ThemeProvider` 向子树提供主题。

给管理区配置不同的主色，使用主题主色的按钮会随之变化，页面其他区域仍可使用另一套主题。

直接写死颜色的自定义样式可能绕开主题。排查时先确认组件位于哪个提供者下，再检查颜色来源。

</details>

**04-14**　看到 Vue 2 项目导入 element-ui，为什么不能照抄 Element Plus 的示例？

<details>
<summary>展开核对</summary>

**[Element UI](notes/04-style.md#term-14)**　Element UI 是面向 Vue 2 的组件库，常用于已有管理后台。使用 Vue 3 时可评估同一生态中的 Element Plus。

维护历史表格页面，先核对 `vue` 与 `element-ui` 的依赖版本，再按对应文档检查列定义、插槽和分页事件。

迁移到 Vue 3 涉及组件包、注册方式和接口兼容性。应选包含表单验证与弹窗的页面做回归验证。

</details>

<a id="test-05"></a>

## [05　动作与图表如何表达变化](notes/05-motion.md)

**05-01**　为什么把位移动画改用 transform 后仍需要录制性能数据？

<details>
<summary>展开核对</summary>

**[前端动画（Web Animation）](notes/05-motion.md#term-01)**　动画在一段时间内改变元素的可表现属性，用时长、缓动和起止状态表达变化。应避免每一帧都触发昂贵的布局与绘制。

做卡片入场时，优先尝试 `transform` 与 `opacity`，在浏览器性能面板观察是否仍频繁布局或掉帧。

这些属性也不能保证流畅。复杂页面仍要实测，并为偏好减少动态效果的用户保留清晰的最终状态。

</details>

**05-02**　侧栏动作从零时刻开始，示例文字将在第几秒出现？

<details>
<summary>展开核对</summary>

**[GSAP](notes/05-motion.md#term-02)**　GSAP 的时间线把多段补间动画放到同一个时间轴上，可以控制先后、重叠和标签，并对整段序列进行暂停、倒放或跳转。

让侧栏先滑入 0.4 秒，再用位置参数 `'-=0.1'` 让文字在侧栏动画结束前 0.1 秒开始淡入。

多个独立定时器较难保证变速或暂停后仍同步。若业务允许随时关闭，最好让整组动作共享控制。

</details>

**05-03**　为什么删除通知时写了 exit，组件却仍会瞬间消失？

<details>
<summary>展开核对</summary>

**[Framer Motion（现称 Motion for React）](notes/05-motion.md#term-03)**　Motion for React 为组件声明进场、更新和离场动画。`AnimatePresence` 根据子元素的移除保留离场节点，直到 `exit` 动画完成。

删除一条通知时，给通知组件使用稳定的消息编号作为 `key`，使原通知淡出后再真正移出页面。

若动画管理组件也跟着条件一起被卸载，便无法继续管理离场。列表中还要避免用会变化的位置作标识。

</details>

**05-04**　五张卡片每张动画长 200 毫秒，如何算出最后一张的结束时间？

<details>
<summary>展开核对</summary>

**[Anime.js](notes/05-motion.md#term-04)**　Anime.js 可以为一组目标分配不同的动画参数。`stagger()` 按目标顺序或空间关系计算错开的数值，适合逐项出现等效果。

给五张卡片配置 `delay: stagger(80)`，从零开始每张多等 80 毫秒，第五张在 320 毫秒时开始。

错开间隔与单次动画时长需要分别考虑。列表很长时，最后一项可能要等很久才可见。

</details>

**05-05**　图表肉眼清楚，为什么还值得提供文字摘要或数据表？

<details>
<summary>展开核对</summary>

**[前端图表库（Charting Libraries）](notes/05-motion.md#term-05)**　图表库把数据映射为长度、位置、颜色等图形属性，并处理坐标轴和交互。先确定读者要比较什么，再选图形和展示方式。

比较三家门店的单量可用共用零基线的条形图，查看每天变化可用按日期排列的折线图。

画在 Canvas 上的像素缺少可直接读取的数据语义。应提供可访问的名称、摘要和必要的数据表。

</details>

**05-06**　榜单排序会变化，为什么应用唯一编号而非数组下标匹配图形？

<details>
<summary>展开核对</summary>

**[D3.js（D3）](notes/05-motion.md#term-06)**　D3 提供选择、数据绑定和比例尺等基础工具。数据连接按键匹配数据与元素，可分别处理新增、更新和移除。

将 `selection.data(rows, d => d.id).join('rect')` 用于条形图，门店顺序变化后，原条形仍能对应同一个编号。

省略键函数时默认按位置匹配。重新排序后，原位置可能已经属于另一家门店，过渡动画就容易传错信息。

</details>

**05-07**　新增一天后折线的日期不对，应对照检查哪两组数据？

<details>
<summary>展开核对</summary>

**[Chart.js](notes/05-motion.md#term-07)**　Chart.js 根据图表类型、标签、数据集和配置在 Canvas 上绘图，适合常见的折线、柱状等统计图。

给折线图的标签追加日期，给对应数据集追加当天销量，再调用 `chart.update()`，折线便可延伸到新日期。

若只更新一边，标签和数据点可能错位。替换整份配置前也要留意旧配置中需要保留的选项。

</details>

**05-08**　接口已经不再返回某组数据，为什么图表上还可能留下旧系列？

<details>
<summary>展开核对</summary>

**[ECharts（Apache ECharts）](notes/05-motion.md#term-08)**　Apache ECharts 通过选项对象描述坐标轴、系列和交互。用 `setOption` 更新同一图表实例时，可以合并配置并表现数据变化。

首次加载时先设置销量系列的名称，取回数据后按同一系列名称传入新值，图表会更新对应的柱形。

默认合并可能保留未再次指定的旧系列。系列会增删时，应使用稳定标识并明确替换范围。

</details>

<a id="test-06"></a>

## [06　测试、代码检查和可运行文档](notes/06-quality.md)

**06-01**　有一百种折扣组合但只有两条下单路径，如何分配测试？

<details>
<summary>展开核对</summary>

**[前端测试（Frontend Testing）](notes/06-quality.md#term-01)**　测试按目标区分层次。独立函数可检验输入与输出，组件测试关注交互和视图，端到端测试覆盖浏览器中的完整用户流程。

分别检查优惠计算、按钮禁用逻辑、从购物车提交到成功页的流程。失败发生在哪一层，可帮助缩小排查范围。

大量端到端用例会增加运行和维护成本。覆盖许多价格组合时，可把多数边界条件放在函数测试中。

</details>

**06-02**　网络返回明显不对，为什么测试报告仍可能显示通过？

<details>
<summary>展开核对</summary>

**[Jest](notes/06-quality.md#term-02)**　Jest 提供测试运行器、断言和模拟能力。检查异步结果时要把 Promise 返回给测试框架，或者在异步测试函数中等待断言完成。

在异步用例里写 `await expect(loadCount()).resolves.toBe(2)`，返回数量为 3 时测试就应失败。

若丢掉 Promise，测试可能在回调中的断言执行前就结束。测试拒绝分支时也要等待断言。

</details>

**06-03**　回调接口改成 Promise 后，为什么测试函数签名也需要修改？

<details>
<summary>展开核对</summary>

**[Mocha](notes/06-quality.md#term-03)**　Mocha 负责组织和执行测试，断言库可自行选择。异步测试可用 `done` 回调、返回 Promise 或使用异步函数表示何时完成。

测试旧式回调接口时，成功调用 `done()`，遇到错误调用 `done(err)`。迁移到 Promise 后可直接返回它。

同一测试不要同时接收 `done` 又返回 Promise，双重完成信号会引起框架报错。

</details>

**06-04**　页面刷新后按钮引用失效，为什么重新查询比固定等待两秒更可靠？

<details>
<summary>展开核对</summary>

**[Cypress](notes/06-quality.md#term-04)**　Cypress 可以在浏览器里驱动应用。相连的查询与断言会在超时范围内重试，适合等待异步界面达到可观察的状态。

单击保存后执行 `cy.get('[role=status]').should('contain', '已保存')`，无须猜测响应会花几秒。

查询重试与重复执行提交动作是两回事。应在动作后重新查询页面，避免一直持有已经被替换的按钮节点。

</details>

**06-05**　为什么统一代码格式后仍需保留静态检查和测试？

<details>
<summary>展开核对</summary>

**[前端代码质量（Code Quality）](notes/06-quality.md#term-05)**　代码质量检查可以分工。格式化器处理代码排版，静态分析工具检查可疑模式，测试则验证有具体输入的业务行为。

一段缩进混乱、引用了未知变量、又算错折扣的代码，可以分别用格式化、静态规则和价格测试发现三类问题。

工具覆盖范围存在交集。若两套工具对同一排版规则要求相反，自动修复可能反复改动同一段代码。

</details>

**06-06**　为什么同一个浏览器全局对象在两个目录里得到不同诊断？

<details>
<summary>展开核对</summary>

**[ESLint](notes/06-quality.md#term-06)**　ESLint 解析源代码并按配置运行规则，可针对不同文件启用插件、设置规则严重程度，对部分问题提供自动修复。

在 JavaScript 文件中启用 `no-undef`，引用未声明的变量 `totla` 会收到诊断，可据此发现拼写错误。

工具需要知道允许使用的全局变量和语法。浏览器与服务端文件混用配置时，可能出现误报或漏报。

</details>

**06-07**　流水线只想阻止未经格式化的提交，应该选哪个模式？

<details>
<summary>展开核对</summary>

**[Prettier](notes/06-quality.md#term-07)**　Prettier 解析代码，再按统一规则输出排版，适合减少缩进、换行和引号风格带来的无关改动。

在开发环境执行 `prettier --write src` 格式化源文件，在持续集成里执行 `prettier --check src` 检查差异。

写入模式会改变文件，检查模式便于只读验证。格式一致仍然不能证明业务计算正确。

</details>

**06-08**　既然可以自动提取属性表，还需要哪些手工编写的内容？

<details>
<summary>展开核对</summary>

**[前端文档生成（Component Documentation）](notes/06-quality.md#term-08)**　组件文档工具从属性定义、说明和示例中组织可浏览的页面。可执行示例让读者直接观察输入改变后界面如何响应。

同一个日期选择器提供空值、已选择、非法范围和禁用四个示例，并列出每种状态触发的事件。

自动提取可以列出参数类型，但何时禁止提交、失败时怎样恢复等业务约定仍需明确写出。

</details>

**06-09**　为什么组件在业务页面中能工作，单独打开故事却提示缺少上下文？

<details>
<summary>展开核对</summary>

**[Storybook](notes/06-quality.md#term-09)**　Storybook 在隔离环境中展示组件，每个故事描述一种可复现的组件状态。通过 `args` 可以给示例传入一组明确参数。

为付款按钮写出空闲、请求中、失败三个故事，评审者无需操作一整套结算流程就能重现某个画面。

依赖主题或路由上下文的组件仍需装饰器等环境支持。孤立状态通过后还要验证真实页面的组合行为。

</details>

**06-10**　为什么生成指南后需要同时检查属性表和示例能否运行？

<details>
<summary>展开核对</summary>

**[Styleguidist（React Styleguidist）](notes/06-quality.md#term-10)**　React Styleguidist 把组件属性说明、注释和 Markdown 示例组织成风格指南，支持读者直接修改示例中的 React 代码。

在按钮组件旁放置 `Button.md`，展示普通按钮和禁用按钮。修改示例中的属性即可观察效果差异。

属性说明依赖源码和工具的解析能力。复杂组件包装可能影响自动提取，生成后仍要检查文档内容。

</details>

<a id="test-07"></a>

## [07　线上页面为何变慢或出错](notes/07-production.md)

**07-01**　首屏大图只有几十 KB 却很晚出现，除了文件大小还应查什么？

<details>
<summary>展开核对</summary>

**[前端性能优化（Web Performance）](notes/07-production.md#term-01)**　性能优化要先定位用户在等什么。以首屏大图为例，可以把首字节等待、资源发现延迟、下载时间和下载完成后的渲染延迟分开测量。

网络记录显示图片只下载了 0.2 秒，却在脚本执行两秒后才开始请求。让浏览器从初始 HTML 发现图片更值得先试。

继续压缩图片只能改善下载这一段。改动后要重新测量总耗时，以防瓶颈转到其他环节。

</details>

**07-02**　为什么发布后仍需收集用户数据，即使本地审核分数很高？

<details>
<summary>展开核对</summary>

**[Lighthouse](notes/07-production.md#term-02)**　Lighthouse 在指定环境中自动审核性能、可访问性等项目，输出分项结果与改进建议，适合建立可重复的实验室基线。

固定页面、设备模拟和网络设置，在优化前后各运行多次，比较首屏指标和报告中的阻塞资源。

单次得分受机器负载和环境影响。实验室结果不能直接代表真实使用者在不同设备上的体验分布。

</details>

**07-03**　页面初次显示快但点击迟钝，重点查哪一项及其良好阈值？

<details>
<summary>展开核对</summary>

**[Web Vitals 与 Core Web Vitals](notes/07-production.md#term-03)**　Web Vitals 是度量网页体验的一组指标。核心指标 LCP 反映主要内容呈现速度，INP 反映交互响应，CLS 反映视觉稳定性。

按移动端和桌面端分别看第 75 百分位，良好阈值依次为不超过 2.5 秒、200 毫秒和 0.1，CLS 没有时间单位。

要分别评估三项。页面很快显示出来，用户点击后仍可能等待很久，平均值还可能掩盖慢设备。

</details>

**07-04**　总体指标几乎没变，如何判断一次更新是否影响了特定用户群？

<details>
<summary>展开核对</summary>

**[前端监控（Real User Monitoring，RUM）](notes/07-production.md#term-04)**　前端监控收集异常、性能与请求信息。真实用户监测在实际访问中采样，把指标和页面、版本、设备等维度关联起来。

新版首页整体数据稳定，但按设备分组后发现只有旧款手机的交互延迟变高。接着在相近设备上尝试复现。

样本量、采样率和用户构成都会影响比较。只采集诊断必要的字段，避免把用户输入或身份凭据带入日志。

</details>

**07-05**　为什么上传了开发环境生成的 Source Map，线上堆栈仍可能指错位置？

<details>
<summary>展开核对</summary>

**[Sentry](notes/07-production.md#term-05)**　Sentry 可采集前端异常并呈现调用栈。Source Map 描述发布脚本与源文件的位置关系，帮助把压缩后的错误还原到可读代码。

线上报告指向 `app.js` 第一行某一列。将该次构建对应的映射上传并正确关联后，新事件可定位到原组件中的具体行。

即使文件名相同，另一轮构建的代码位置也可能已经不同。应让映射与实际发布的产物一一对应。

</details>

**07-06**　为表单设置了回放遮罩，为什么仍应检查日志和网络记录？

<details>
<summary>展开核对</summary>

**[LogRocket](notes/07-production.md#term-06)**　LogRocket 可通过记录 DOM 及其变化重建会话，帮助理解错误发生前后用户进行了哪些操作、界面显示了什么。

回放显示提示框遮住了提交按钮。若某块区域包含私人资料，可用 `data-private` 让回放保留空间而隐藏内容。

页面遮罩只处理相应采集通道。启用回放前还需分别评估网络数据、日志、用户告知和采集范围。

</details>

**07-07**　为什么浏览器记录到的请求耗时不能直接当成后端执行时间？

<details>
<summary>展开核对</summary>

**[New Relic](notes/07-production.md#term-07)**　New Relic 的浏览器监测通过页面端代理收集加载、交互、异步请求和 JavaScript 错误等信息，便于从整体趋势下钻到具体页面。

发现结算页变慢后，先看异步请求耗时是否也升高，再核对客户端处理时间和同一时段的服务端记录。

浏览器观测到的请求时间还包含网络等待等开销。仅凭这一数值，很难确定是服务端处理慢还是传输慢。

</details>

**07-08**　同一台服务器运行的两个不同端口，浏览器会把它们视作同源吗？

<details>
<summary>展开核对</summary>

**[前端安全（Browser Security）](notes/07-production.md#term-08)**　浏览器用源隔离不同站点的脚本和数据。常见 HTTP 地址的源由协议、主机名和端口共同决定，路径不影响同源判断。

`https://shop.example/a` 与同站的 `/b` 同源，改为 `https://api.example` 或改用另一个端口便跨源。

浏览器限制脚本读取跨源数据，服务端仍要独立验证身份和权限。隐藏一个页面控件也无法代替授权。

</details>

**07-09**　API 的跨源响应头正确，为什么请求仍可能在发出前就被页面策略拦下？

<details>
<summary>展开核对</summary>

**[CSP（Content Security Policy，内容安全策略）](notes/07-production.md#term-09)**　CSP 由网站向浏览器声明页面允许使用的资源与执行方式。不同指令可以分别约束脚本、图片和由脚本发起的连接。

页面设置 `connect-src 'self'` 后，脚本尝试连接另一个源的 API 会受到限制，控制台通常会指出违反的指令。

即使 API 允许跨源读取，页面自己的连接策略仍可能阻止请求。排查时先看文档响应中的策略。

</details>

**07-10**　一次跨源请求报错后，为什么不能一概认为服务端没有收到请求？

<details>
<summary>展开核对</summary>

**[CORS（Cross-Origin Resource Sharing，跨源资源共享）](notes/07-production.md#term-10)**　CORS 让服务器通过响应头告知浏览器哪些源能读取响应。某些跨源请求会先发送 `OPTIONS` 预检，确认方法和请求头是否获准。

前端向另一个源提交 JSON，预检未获准时实际提交可能不会发出。符合简单请求条件的请求则可能已到达服务器。

脚本读不到响应，不能据此断定服务端未执行操作。重试有副作用的操作前先核对服务端结果。

</details>

<a id="test-08"></a>

## [08　页面在什么时候生成](notes/08-rendering.md)

**08-01**　为什么路由和部署方式可能比组件语法更能影响元框架选型？

<details>
<summary>展开核对</summary>

**[元框架（Meta-Framework）](notes/08-rendering.md#term-01)**　元框架建立在界面库或框架之上，为路由、数据获取、页面渲染、构建与部署提供组合方案。开发者可以围绕页面组织业务。

做文章站时，底层组件负责正文和评论外观，元框架负责把文章地址映射到页面并决定何时读取内容。

部分能力依赖服务端运行环境。若发布目标只支持静态文件，选型时就要检查哪些功能可以导出。

</details>

**08-02**　为什么声明了客户端组件，首次渲染时直接读取 window 仍可能失败？

<details>
<summary>展开核对</summary>

**[Next.js（React）](notes/08-rendering.md#term-02)**　Next.js 的 App Router 默认用服务端组件组织页面和布局。需要状态、事件和浏览器能力的部分，可通过 `'use client'` 划定客户端模块边界。

服务端读取商品介绍，把可序列化的商品编号传给收藏按钮。只有按钮等交互部分需要在客户端处理点击。

客户端组件也能参与首次 HTML 预渲染。依赖 `window` 的初始化要考虑实际执行时机。

</details>

**08-03**　页面明明已经显示出来，为什么按钮还需要等片刻才响应？

<details>
<summary>展开核对</summary>

**[Nuxt.js（Nuxt，Vue）](notes/08-rendering.md#term-03)**　Nuxt 基于 Vue，提供文件路由、数据获取和通用渲染。服务端先生成 HTML，浏览器再执行相应代码以接管交互，这一步称为水合。

文章标题可随首个响应到达，按钮则在客户端接管后响应点击。读取本地存储等操作可安排在挂载后执行。

若两端首次输出依赖不同的随机值或时间，可能出现水合不一致。可把首屏需要的数据传给客户端复用。

</details>

**08-04**　为什么公开产品目录和个人订单页不宜直接共用同一个缓存策略？

<details>
<summary>展开核对</summary>

**[混合渲染模式（Hybrid Rendering）](notes/08-rendering.md#term-04)**　混合渲染允许同一应用为不同路由或区域选择生成时机和缓存方式。关键条件是数据新鲜度、共享范围与交互需求。

在 Nuxt 中可通过 `routeRules` 让帮助页预渲染，并让内部工具页采用客户端渲染，公开目录则根据更新频率配置缓存。

对访客可共享的页面和依赖登录身份的页面要分别设计缓存。还应确认部署环境支持所选策略。

</details>

**08-05**　为什么浏览器已收到成功的页面响应，用户却还在等待正文？

<details>
<summary>展开核对</summary>

**[CSR（Client-Side Rendering，客户端渲染）](notes/08-rendering.md#term-05)**　客户端渲染把主要界面的生成交给浏览器。浏览器先取得网页入口和必要脚本，再获取数据并更新 DOM。

后台报表先显示骨架，数据返回后才绘制图表。切换筛选条件可以只更新对应区域，不必重新加载整个文档。

首屏内容可能依赖多次下载与脚本执行。可检查初始 HTML 中是否已有正文，并提供加载、失败和空结果状态。

</details>

**08-06**　服务端执行了取数逻辑，为什么仍要审查传给页面的字段？

<details>
<summary>展开核对</summary>

**[SSR（Server-Side Rendering，服务端渲染）](notes/08-rendering.md#term-06)**　服务端渲染按请求生成页面 HTML，可以结合本次请求的上下文取数。浏览器收到内容后，仍可下载脚本接管后续交互。

在 Next.js 的 Pages Router 中，`getServerSideProps` 可在每次请求时读取当次数据，再将页面结果返回给浏览器。

服务端查询较慢会拖长响应等待。传给页面的属性可能出现在浏览器里，敏感信息应留在服务端。

</details>

**08-07**　作者已修正文稿，为什么读者刷新静态帮助页仍看到原文？

<details>
<summary>展开核对</summary>

**[SSG（Static Site Generation，静态站点生成）](notes/08-rendering.md#term-07)**　静态站点生成把页面生成工作提前到构建阶段。构建得到的 HTML 能被重复分发，适合内容相对稳定且可公开共享的页面。

帮助中心在构建时生成每篇说明。读者打开页面时可直接获取静态文件，搜索和反馈按钮仍能通过脚本工作。

内容源修改后，已发布的静态 HTML 不会自行同步。需要重新构建部署，或另行引入更新机制。

</details>

**08-08**　第 61 秒才有首位访问者，为什么他仍可能读到旧内容？

<details>
<summary>展开核对</summary>

**[ISR（Incremental Static Regeneration，增量静态再生成）](notes/08-rendering.md#term-08)**　增量静态再生成允许已缓存的页面在上线后按规则重新生成，减少每次内容变化都重建整个站点的开销。

以 Next.js 的按时间再验证为例，设为 60 秒后，过期后的首次访问仍可获得旧页，同时触发后台再生成。成功后后续访问才看到新页。

时间间隔没有保证页面准时刷新。没有请求或生成失败时，旧版本可能保留更久。

</details>

**08-09**　项目导出成静态文件后，为何动态提交接口还需要独立的运行环境？

<details>
<summary>展开核对</summary>

**[API 路由（API Routes）](notes/08-rendering.md#term-09)**　API 路由把特定路径和 HTTP 方法映射到服务端处理函数，可在同一工程内提供数据响应。处理函数负责校验请求、授权和返回结果。

Next.js 的 Pages Router 可用 `pages/api/items.ts`，App Router 可用 `app/api/items/route.ts` 导出 `GET`，二者是不同路由体系中的示例。

客户端可直接请求公开地址。动态处理依赖能执行服务端代码的环境，纯静态托管不能按请求替它执行。

</details>

<a id="test-09"></a>

## [09　静态站点、部署与跨平台体验](notes/09-delivery.md)

**09-01**　哪些工作适合提前构建，哪些必须留到访客打开页面以后？

<details>
<summary>展开核对</summary>

**[静态站点生成器（Static Site Generator）](notes/09-delivery.md#term-01)**　静态站点生成器在构建时读取内容和模板，产出可由文件服务器分发的 HTML 与其他资源。SSG 描述生成策略，生成器负责实现它。

三篇 Markdown 文章套用一个布局模板，构建后可得到三份文章页以及按发布日期排列的索引页。

生成器能够预先写好页面。需要实时查询的内容，还要通过浏览器请求或额外的服务端能力实现。

</details>

**09-02**　为什么把所有文章都改成延迟生成后，不能只检查构建耗时？

<details>
<summary>展开核对</summary>

**[Gatsby](notes/09-delivery.md#term-02)**　Gatsby 基于 React，默认可在构建期预渲染页面，再由浏览器接管交互。它也提供延迟静态生成与服务端渲染等选项。

把热门文章预先构建好，冷门归档用延迟静态生成，等到有人首次访问某篇文章时再生成对应页面。

推迟生成可以缩短首次构建，但会让部分工作移到访问阶段，部署平台也需具备相应能力。

</details>

**09-03**　为什么本地预览能读到的文章，在默认构建目录里找不到？

<details>
<summary>展开核对</summary>

**[Hugo](notes/09-delivery.md#term-03)**　Hugo 以内容文件、布局模板和站点配置为输入，适合组织文档、博客与分类页，提供本地预览和正式构建命令。

将文章标记为草稿，用 `hugo server -D` 预览，再执行默认的 `hugo` 构建，草稿通常不会出现在正式产物里。

本地预览参数可能包含额外内容。部署前先看输出目录，检查草稿状态、发布时间和目标路径。

</details>

**09-04**　同一布局如何为每篇文章显示不同标题，标题又应写在哪里？

<details>
<summary>展开核对</summary>

**[Jekyll](notes/09-delivery.md#term-04)**　Jekyll 用布局、模板与内容文件生成静态网页。文件开头由分隔线包围的 YAML 块称为 Front Matter，用于声明页面元数据。

文章头部指定 `layout: post` 与 `title: 入门`，布局就能从页面变量中取得标题，将正文放入共享外观中。

元数据块要放在文件开头，并遵守 YAML 的格式约定。模板未生效时，先确认文件被正确识别和处理。

</details>

**09-05**　首页文本正常，却同时缺少样式和交互，先检查哪个部署环节？

<details>
<summary>展开核对</summary>

**[静态资源托管（Static Hosting）](notes/09-delivery.md#term-05)**　静态托管按路径分发已经生成的 HTML、脚本、样式和图片。托管平台也可能提供构建服务，但生成产物与对外提供文件是两个环节。

生成目录包含 `index.html` 和 `assets/`。若只发布了 HTML，浏览器可能显示正文却找不到样式和交互代码。

静态文件可以请求其他服务，但不能自行执行服务端代码。还要确认发布目录与网页引用的路径一致。

</details>

**09-06**　为什么单页应用内部跳转正常，刷新同一地址却可能返回 404？

<details>
<summary>展开核对</summary>

**[Netlify](notes/09-delivery.md#term-06)**　Netlify 可以发布构建目录，并通过重写规则让特定请求获得不同路径的内容，同时保留用户在地址栏看到的原路径。

使用浏览器历史路由的单页应用，可在 `_redirects` 末尾写 `/* /index.html 200`，让直接访问的内页交给前端路由解析。

过宽的回退规则可能把资源错误也变成 HTML 响应。应优先处理接口和特殊路径，并核对响应内容类型。

</details>

**09-07**　为什么同一版代码在预览地址能登录，切到正式域名却可能失败？

<details>
<summary>展开核对</summary>

**[Vercel](notes/09-delivery.md#term-07)**　Vercel 将开发、预览和生产环境区分开来，可为代码变更建立单独的预览部署，供团队在进入正式环境前验证页面。

修改导航后，用预览地址测试深层链接和资源加载，核对它访问的是测试数据，再发布到正式域名。

预览与生产的环境变量、域名和回调地址可能不同。预览通过后仍需验证与正式环境相关的配置。

</details>

**09-08**　本地根路径访问正常，项目站点却丢失样式，怎样从请求地址判断原因？

<details>
<summary>展开核对</summary>

**[GitHub Pages](notes/09-delivery.md#term-08)**　GitHub Pages 从仓库中的内容或工作流生成的静态产物发布站点。默认项目站点的地址通常带有仓库名这一层路径。

项目发布在 `https://owner.github.io/guide/` 时，`/style.css` 会指向域名根目录，`/guide/style.css` 才指向项目目录。

部署到子路径时要正确设置站点基准路径。若使用自定义域名，路径规则可能随之改变。

</details>

**09-09**　跨平台商城里，为什么价格计算通常比文件选择器更适合复用？

<details>
<summary>展开核对</summary>

**[前端跨平台（Cross-Platform Development）](notes/09-delivery.md#term-09)**　跨平台开发让多种终端共享部分代码和设计，同时在设备能力、输入方式、导航习惯与可访问性上保留必要差异。

商品价格计算可以完全复用，文件选择或导航栏则可按平台拆分实现，并通过统一接口提供给上层页面。

追求所有界面代码完全一致，可能增加平台判断并损害体验。应按行为和维护成本划分共享边界。

</details>

**09-10**　为什么能复用 React 状态逻辑，却不能把所有 div 标签原样搬到手机应用？

<details>
<summary>展开核对</summary>

**[React Native](notes/09-delivery.md#term-10)**　React Native 用 React 描述界面，通过平台原生组件展示视图、文字和交互。平台间可共享组件逻辑及部分界面代码。

用 `View` 承载布局，用 `Text` 显示商品名。业务逻辑可沿用已有函数，展示层则按原生组件能力组织。

现成网页组件若直接依赖 DOM 或浏览器样式系统，通常需要重写或通过适配层处理。

</details>

**09-11**　同是跨平台需求，为什么绘图工具和博客可能选用不同的实现？

<details>
<summary>展开核对</summary>

**[Flutter Web](notes/09-delivery.md#term-11)**　Flutter Web 把使用 Dart 与 Flutter 编写的界面部署到浏览器，适合重用已有应用的组件和交互逻辑。

已有移动端绘图工具可以试做网页版，重点检查键鼠操作、窗口缩放、键盘焦点和浏览器中的加载体验。

长篇文章、需要文档流的内容站应评估原生网页方案。还要核对移动端依赖的插件是否有 Web 实现。

</details>

**09-12**　应用已经能添加到主屏幕，为什么断网后仍打不开最近查看的页面？

<details>
<summary>展开核对</summary>

**[渐进式 Web 应用（PWA，Progressive Web Apps）](notes/09-delivery.md#term-12)**　PWA 在网页基础上逐步加入应用能力。Web 应用清单描述名称、图标和启动方式，Service Worker 可管理请求并配合缓存支持离线体验。

在线访问帮助页时缓存静态内容，再断网访问测试能否读到它。未缓存的页面应给出明确的离线提示。

安装能力因浏览器而异。提供清单并不自动带来离线数据，还要设计缓存失效、内容更新与隐私边界。

</details>

## 综合题

商品介绍允许短暂过期，余额只能本人看，优惠倒计时每秒更新，怎样组合渲染策略？

<details>
<summary>展开核对</summary>

商品介绍可做静态生成并按需再生成。余额走鉴权后的请求时渲染或私有数据请求，避免共享缓存。倒计时由客户端更新，支付时仍按服务端时间判断资格。最后检查加载、交互与布局稳定性。

</details>

[动手实验](lab/README.md)　·　[回到目录](README.md)
