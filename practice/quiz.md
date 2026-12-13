# 前端构建与质量保障 · 自测

[回到专题首页](../README.md)　·　[按词找练习](index.md)

先回答，再展开核对。能解释原理后，回到对应小节，改动一个输入或条件，预测并检查结果。

[改错挑战 · 类型检查通过了，为什么结算页还能买三点五本](challenge/README.md)

<a id="quiz-01"></a>

## [01　把同一段逻辑交给三个运行时与三种模块系统](01-modules/README.md)

**1**　为什么交付前还要用生产产物预览一次？

<details>
<summary>展开核对</summary>

**[前端工程化](01-modules/README.md#learn-f0101)**　把依赖安装、源代码转换、校验、测试和交付固定为可重复的步骤。每一步都要明确输入、产物和失败条件。

新同事取到代码，按锁文件安装依赖，运行检查和构建，最终在产物目录看到网页与带哈希的脚本。

本地开发服务器能打开首页，仍需检查正式构建和部署路径。

[用具体任务验证](01-modules/README.md#try-f0101)

</details>

**2**　两个文件都有同名变量，怎样防止它们互相干扰？

<details>
<summary>展开核对</summary>

**[前端模块化](01-modules/README.md#learn-f0102)**　把程序按职责拆分，模块只导出外部需要的接口。导入关系构成依赖图，决定哪些代码需要一起加载。

购物车和订单页都从 `money.js` 导入同一个格式化函数，各自的局部变量互不影响。

拆成多个文件后仍向全局对象写同一个名字，依旧可能互相覆盖。

[用具体任务验证](01-modules/README.md#try-f0102)

</details>

**3**　一段代码语法正确却缺少全局对象，该查哪一层？

<details>
<summary>展开核对</summary>

**[JavaScript 运行时（Runtime）](01-modules/README.md#learn-f0106)**　运行时把执行语言的引擎和宿主提供的能力组合在一起。语言规定表达式如何求值，宿主决定哪些外部资源可用。

`Array.map` 属于语言能力，页面元素来自浏览器 DOM，本地文件访问则依赖具体运行时及其权限。

两个环境都能解析同一段语法，依然可能提供不同的全局对象和模块解析规则。

[用具体任务验证](01-modules/README.md#try-f0106)

</details>

**4**　导入的计数值为什么会变化，调用方能直接给它赋值吗？

<details>
<summary>展开核对</summary>

**[ES Modules（ESM）](01-modules/README.md#learn-f0103)**　ES 标准模块用 `export` 声明接口，用静态 `import` 建立可分析的依赖关系。导入方读取的是导出方维护的实时绑定。

模块导出计数值和递增函数，调用函数后再次读取导入值，会看见新数值。按需加载可用 `import()`。

导入方不能直接给这个绑定重新赋值。在 Node.js 中，还需注意扩展名和包的模块类型。

[用具体任务验证](01-modules/README.md#try-f0103)

</details>

**5**　为什么导出函数后，调用方取得的仍是空对象？

<details>
<summary>展开核对</summary>

**[CommonJS（CJS）](01-modules/README.md#learn-f0104)**　Node.js 的传统模块机制用 `require()` 同步取得模块导出值。每个文件有私有作用域，首次加载后通常按解析后的文件名缓存。

在 `tax.cjs` 中写 `module.exports = calcTax`，调用方就能用 `require('./tax.cjs')` 取得函数。

单写 `exports = calcTax` 只改了局部变量指向，无法替换实际导出值。

[用具体任务验证](01-modules/README.md#try-f0104)

</details>

**6**　为什么把 AMD 文件直接改成模块脚本仍提示 define 未定义？

<details>
<summary>展开核对</summary>

**[AMD（Asynchronous Module Definition）](01-modules/README.md#learn-f0105)**　AMD 用依赖列表和工厂函数描述模块。RequireJS 等加载器可以异步取得浏览器端脚本，等依赖就绪再调用工厂函数。

`define(['cart'], cart => cart.total())` 表示先取得购物车模块，再算出当前总价作为导出值。

浏览器原生模块没有内置 `define`。维护旧项目时要查找负责解析模块标识的加载器。

[用具体任务验证](01-modules/README.md#try-f0105)

</details>

**7**　为什么能在 Node.js 里调用 fetch，却不能直接更新网页标题？

<details>
<summary>展开核对</summary>

**[Node.js](01-modules/README.md#learn-f0107)**　Node.js 让 JavaScript 在浏览器之外运行，提供文件系统、网络和进程等接口，常用于服务端程序和前端构建脚本。

构建脚本借助 `node:fs` 读取目录并生成文章索引，浏览器收到的只需是已经生成的数据文件。

Node.js 也提供若干 Web API，但默认没有承载网页的 `document`，共享模块要隔离 DOM 操作。

[用具体任务验证](01-modules/README.md#try-f0107)

</details>

**8**　Bun 已经运行了 TypeScript，为什么还要独立做类型检查？

<details>
<summary>展开核对</summary>

**[Bun](01-modules/README.md#learn-f0108)**　Bun 将 JavaScript 运行时、依赖安装、测试和打包工具放进同一套命令，也能直接运行包含 TypeScript 语法的文件。

`bun run report.ts` 执行报表脚本，`bun test` 运行测试。前者能启动只说明完成了必要的转换并进入执行阶段。

运行时去除类型注解不会证明类型关系正确。迁移 Node.js 项目还要验证所用 API 的兼容性。

[用具体任务验证](01-modules/README.md#try-f0108)

</details>

**9**　已授予目录读取权限，程序为什么仍可能无法上传结果？

<details>
<summary>展开核对</summary>

**[Deno](01-modules/README.md#learn-f0109)**　Deno 为文件、网络等敏感操作设置权限边界。脚本可使用标准 Web API，读取本地数据等操作则需要相应授权。

读取 `./data` 下的报表时，可为该次运行授予 `--allow-read=./data`，不必开放整个文件系统。

读取数据文件的权限不自动带来网络权限。自动化环境还需考虑无法交互确认的情况。

[用具体任务验证](01-modules/README.md#try-f0109)

</details>

<a id="quiz-02"></a>

## [02　给订单金额加上静态检查和运行时边界](02-types/README.md)

**10**　为什么给网络返回值标注类型后还需要运行时校验？

<details>
<summary>展开核对</summary>

**[TypeScript（JavaScript 的类型超集）](02-types/README.md#learn-f0110)**　TypeScript 在 JavaScript 之上加入静态类型检查和类型推断。编译成 JavaScript 时，多数纯类型信息会被擦除。

把字符串 `'3'` 传给声明接收 `number` 的数量计算函数，类型检查器会在运行前报告参数不匹配。

给接口响应写类型断言不会验证真实数据。边界处仍需检查字段是否存在及其取值类型。

[用具体任务验证](02-types/README.md#try-f0110)

</details>

**11**　只想检查类型，如何避免检查工具再写一份构建产物？

<details>
<summary>展开核对</summary>

**[编译器与转译器（Compiler / Transpiler）](02-types/README.md#learn-f0205)**　编译器把源程序转换为目标形式。前端常把从一种源码语法转换到另一种源码语法称作转译，类型检查可以独立执行。

在配置了项目文件的目录运行 `tsc --noEmit`，可收到类型诊断，却不会输出新的 JavaScript 文件。

构建流程可把检查与发射代码交给不同工具。定位错误时要区分语法解析、类型检查和生成代码。

[用具体任务验证](02-types/README.md#try-f0205)

</details>

**12**　浏览器已经能解析脚本，为什么仍提示某个内置方法不存在？

<details>
<summary>展开核对</summary>

**[Babel](02-types/README.md#learn-f0206)**　Babel 用插件和预设把现代 JavaScript 语法转换成目标环境能理解的形式，也可转换 JSX 等语法扩展。

若目标浏览器不支持可选链，配置对应转换后，`user?.name` 可以变成先判断空值再读取属性的代码。

转换语法不会自动补全缺失的运行时 API。使用新内置方法还要核对兼容性，必要时引入补丁。

[用具体任务验证](02-types/README.md#try-f0206)

</details>

<a id="quiz-03"></a>

## [03　用 npm、Yarn 和 pnpm 重建同一棵依赖树](03-packages/README.md)

**13**　有了版本范围，为什么团队通常还会提交锁文件？

<details>
<summary>展开核对</summary>

**[包管理器（Package Manager）](03-packages/README.md#learn-f0201)**　包管理器解析版本范围，下载依赖，组织直接依赖和传递依赖。清单表达项目接受的版本，锁文件记录一次具体解析结果。

清单允许 `^2.1.0` 时，锁文件可以固定为 `2.3.1`。干净环境按锁文件安装，就能减少依赖意外漂移。

锁文件覆盖依赖解析，复现构建还要控制运行时、工具版本与环境配置。

[用具体任务验证](03-packages/README.md#try-f0201)

</details>

**14**　流水线发现依赖清单与锁文件冲突，应该在哪里修正？

<details>
<summary>展开核对</summary>

**[npm（NPM）](03-packages/README.md#learn-f0202)**　npm 提供命令行工具来安装包、运行脚本和维护依赖。应用项目通常在开发时更新依赖，在持续集成中按锁文件执行干净安装。

给 `package.json` 手动新增依赖却没有更新 `package-lock.json`，执行 `npm ci` 会因两者不一致而失败。

`npm ci` 要求已有锁文件，会清理现有依赖目录。要调整依赖，应在开发环境更新并审查变更。

[用具体任务验证](03-packages/README.md#try-f0202)

</details>

**15**　安装成功却找不到 node_modules，如何判断原因？

<details>
<summary>展开核对</summary>

**[Yarn（yarnpkg）](03-packages/README.md#learn-f0203)**　Yarn 是包管理器，旧版还提供 `yarnpkg` 命令名。现代 Yarn 的 Plug'n'Play 模式通过加载文件记录包的位置和可见依赖。

项目出现 `.pnp.cjs` 却没有传统 `node_modules` 目录时，先确认当前采用的安装模式。

依赖旧目录布局的工具可能需要适配。现代 Yarn 也可配置成使用常规目录布局。

[用具体任务验证](03-packages/README.md#try-f0203)

</details>

**16**　为何更换包管理器后，过去能导入的传递依赖突然找不到了？

<details>
<summary>展开核对</summary>

**[pnpm](03-packages/README.md#learn-f0204)**　pnpm 在常用的隔离布局中复用内容寻址存储，通过链接把包文件放入项目，并用符号链接表达包之间的依赖关系。

应用依赖 A，A 又依赖 B。应用通常能直接导入 A，B 则从 A 自己的依赖位置解析。

其他包间接带来的 B 未必能从应用入口导入。若业务代码要调用 B，应显式声明依赖。

[用具体任务验证](03-packages/README.md#try-f0204)

</details>

<a id="quiz-04"></a>

## [04　五种构建工具，共用一个验收页面](04-build/README.md)

**17**　如何验证一次拆包真的减少了首页下载量？

<details>
<summary>展开核对</summary>

**[前端构建工具（Build Tools）](04-build/README.md#learn-f0207)**　构建工具从入口追踪模块和资源，应用转换规则，再把依赖图输出成浏览器可加载的文件。分块决定何时下载哪些代码。

把报表页改成动态导入后，检查产物和网络记录，确认访问首页时是否还会下载体积较大的图表库。

压缩只减少传输体积。若多个入口都同步引用图表库，延迟加载一个页面可能无法让它离开首屏。

[用具体任务验证](04-build/README.md#try-f0207)

</details>

**18**　给定这组 loader，为什么 sass-loader 写在最后却最先工作？

<details>
<summary>展开核对</summary>

**[webpack（Webpack）](04-build/README.md#learn-f0208)**　webpack 从入口建立模块图，用 loader 转换具体文件，用插件参与构建过程与产物处理。多个普通 loader 通常从右向左执行。

给 `.scss` 配置 `['style-loader', 'css-loader', 'sass-loader']`，先编译 Sass，再处理 CSS 依赖，最后注入页面。

样式编译报错先查转换规则与次序。若要在构建结束后生成资源清单，则适合使用插件。

[用具体任务验证](04-build/README.md#try-f0208)

</details>

**19**　开发服务器和生产预览各自能发现哪些问题？

<details>
<summary>展开核对</summary>

**[Vite](04-build/README.md#learn-f0209)**　Vite 的开发服务器利用原生 ES 模块和即时转换提供模块热更新。生产构建则生成适合部署的优化资源，两者目的不同。

修改组件样式后，开发页可以局部更新。运行 `vite build` 后，再用 `vite preview` 检查生成的页面。

预览命令用于本地核验。部署在子路径时还要验证资源地址，开发时根路径可用并不保证线上正确。

[用具体任务验证](04-build/README.md#try-f0209)

</details>

**20**　为什么一个没有被使用的导出所在的文件仍可能出现在产物中？

<details>
<summary>展开核对</summary>

**[Rollup](04-build/README.md#learn-f0210)**　Rollup 以模块为单位分析导入导出关系，按目标格式打包应用或库。它能在保持程序行为的前提下移除未使用的代码。

工具库同时导出加法和乘法，应用只导入加法。若乘法实现没有副作用且不可达，最终包可省去它。

模块顶层的注册或日志可能影响运行结果。看到未引用的导出时，仍要检查相关模块是否有副作用。

[用具体任务验证](04-build/README.md#try-f0210)

</details>

**21**　为什么 esbuild 构建通过的程序仍可能有类型错误？

<details>
<summary>展开核对</summary>

**[esbuild](04-build/README.md#learn-f0211)**　esbuild 提供快速转换、打包和压缩功能。它能解析 TypeScript 并移除类型语法，转换主要按单个文件进行。

`const n: number = '3'` 可在转译后变成含字符串的 JavaScript。额外运行 `tsc --noEmit` 才会报告这个类型错误。

在流水线中单独保留类型检查，并确保项目写法适合逐文件转换。

[用具体任务验证](04-build/README.md#try-f0211)

</details>

**22**　为什么比较两个打包器时不能只记录构建耗时？

<details>
<summary>展开核对</summary>

**[Rspack](04-build/README.md#learn-f0212)**　Rspack 使用 Rust 实现打包核心，并提供兼容许多 webpack 配置、loader 和插件的接口，适合评估既有工程的构建迁移。

选一个含动态导入和样式处理的入口，比较迁移前后的分块、资源路径、页面表现和冷启动时间。

兼容性要按实际插件逐项验证，尤其留意直接使用打包器内部接口的自定义插件。

[用具体任务验证](04-build/README.md#try-f0212)

</details>

<a id="quiz-05"></a>

## [05　让四类检查各自发现一个问题](05-check/README.md)

**23**　为什么统一代码格式后仍需保留静态检查和测试？

<details>
<summary>展开核对</summary>

**[前端代码质量（Code Quality）](05-check/README.md#learn-f0605)**　代码质量检查可以分工。格式化器处理代码排版，静态分析工具检查可疑模式，测试则验证有具体输入的业务行为。

一段缩进混乱、引用了未知变量、又算错折扣的代码，可以分别用格式化、静态规则和价格测试发现三类问题。

工具覆盖范围存在交集。若两套工具对同一排版规则要求相反，自动修复可能反复改动同一段代码。

[用具体任务验证](05-check/README.md#try-f0605)

</details>

**24**　为什么同一个浏览器全局对象在两个目录里得到不同诊断？

<details>
<summary>展开核对</summary>

**[ESLint](05-check/README.md#learn-f0606)**　ESLint 解析源代码并按配置运行规则，可针对不同文件启用插件、设置规则严重程度，对部分问题提供自动修复。

在 JavaScript 文件中启用 `no-undef`，引用未声明的变量 `totla` 会收到诊断，可据此发现拼写错误。

工具需要知道允许使用的全局变量和语法。浏览器与服务端文件混用配置时，可能出现误报或漏报。

[用具体任务验证](05-check/README.md#try-f0606)

</details>

**25**　流水线只想阻止未经格式化的提交，应该选哪个模式？

<details>
<summary>展开核对</summary>

**[Prettier](05-check/README.md#learn-f0607)**　Prettier 解析代码，再按统一规则输出排版，适合减少缩进、换行和引号风格带来的无关改动。

在开发环境执行 `prettier --write src` 格式化源文件，在持续集成里执行 `prettier --check src` 检查差异。

写入模式会改变文件，检查模式便于只读验证。格式一致仍然不能证明业务计算正确。

[用具体任务验证](05-check/README.md#try-f0607)

</details>

**26**　有一百种折扣组合但只有两条下单路径，如何分配测试？

<details>
<summary>展开核对</summary>

**[前端测试（Frontend Testing）](05-check/README.md#learn-f0601)**　测试按目标区分层次。独立函数可检验输入与输出，组件测试关注交互和视图，端到端测试覆盖浏览器中的完整用户流程。

分别检查优惠计算、按钮禁用逻辑、从购物车提交到成功页的流程。失败发生在哪一层，可帮助缩小排查范围。

大量端到端用例会增加运行和维护成本。覆盖许多价格组合时，可把多数边界条件放在函数测试中。

[用具体任务验证](05-check/README.md#try-f0601)

</details>

**27**　网络返回明显不对，为什么测试报告仍可能显示通过？

<details>
<summary>展开核对</summary>

**[Jest](05-check/README.md#learn-f0602)**　Jest 提供测试运行器、断言和模拟能力。检查异步结果时要把 Promise 返回给测试框架，或者在异步测试函数中等待断言完成。

在异步用例里写 `await expect(loadCount()).resolves.toBe(2)`，返回数量为 3 时测试就应失败。

若丢掉 Promise，测试可能在回调中的断言执行前就结束。测试拒绝分支时也要等待断言。

[用具体任务验证](05-check/README.md#try-f0602)

</details>

**28**　回调接口改成 Promise 后，为什么测试函数签名也需要修改？

<details>
<summary>展开核对</summary>

**[Mocha](05-check/README.md#learn-f0603)**　Mocha 负责组织和执行测试，断言库可自行选择。异步测试可用 `done` 回调、返回 Promise 或使用异步函数表示何时完成。

测试旧式回调接口时，成功调用 `done()`，遇到错误调用 `done(err)`。迁移到 Promise 后可直接返回它。

同一测试不要同时接收 `done` 又返回 Promise，双重完成信号会引起框架报错。

[用具体任务验证](05-check/README.md#try-f0603)

</details>

<a id="quiz-06"></a>

## [06　用 Cypress 验收浏览器里的真实操作](06-browser/README.md)

**29**　页面刷新后按钮引用失效，为什么重新查询比固定等待两秒更可靠？

<details>
<summary>展开核对</summary>

**[Cypress](06-browser/README.md#learn-f0604)**　Cypress 可以在浏览器里驱动应用。相连的查询与断言会在超时范围内重试，适合等待异步界面达到可观察的状态。

单击保存后执行 `cy.get('[role=status]').should('contain', '已保存')`，无须猜测响应会花几秒。

查询重试与重复执行提交动作是两回事。应在动作后重新查询页面，避免一直持有已经被替换的按钮节点。

[用具体任务验证](06-browser/README.md#try-f0604)

</details>

<a id="quiz-07"></a>

## [07　用 Storybook 固定容易漏掉的界面状态](07-stories/README.md)

**30**　既然可以自动提取属性表，还需要哪些手工编写的内容？

<details>
<summary>展开核对</summary>

**[前端文档生成（Component Documentation）](07-stories/README.md#learn-f0608)**　组件文档工具从属性定义、说明和示例中组织可浏览的页面。可执行示例让读者直接观察输入改变后界面如何响应。

同一个日期选择器提供空值、已选择、非法范围和禁用四个示例，并列出每种状态触发的事件。

自动提取可以列出参数类型，但何时禁止提交、失败时怎样恢复等业务约定仍需明确写出。

[用具体任务验证](07-stories/README.md#try-f0608)

</details>

**31**　为什么组件在业务页面中能工作，单独打开故事却提示缺少上下文？

<details>
<summary>展开核对</summary>

**[Storybook](07-stories/README.md#learn-f0609)**　Storybook 在隔离环境中展示组件，每个故事描述一种可复现的组件状态。通过 `args` 可以给示例传入一组明确参数。

为付款按钮写出空闲、请求中、失败三个故事，评审者无需操作一整套结算流程就能重现某个画面。

依赖主题或路由上下文的组件仍需装饰器等环境支持。孤立状态通过后还要验证真实页面的组合行为。

[用具体任务验证](07-stories/README.md#try-f0609)

</details>

<a id="quiz-08"></a>

## [08　维护 Markdown 与组件并排的 Styleguidist 手册](08-styleguide/README.md)

**32**　为什么生成指南后需要同时检查属性表和示例能否运行？

<details>
<summary>展开核对</summary>

**[Styleguidist（React Styleguidist）](08-styleguide/README.md#learn-f0610)**　React Styleguidist 把组件属性说明、注释和 Markdown 示例组织成风格指南，支持读者直接修改示例中的 React 代码。

在按钮组件旁放置 `Button.md`，展示普通按钮和禁用按钮。修改示例中的属性即可观察效果差异。

属性说明依赖源码和工具的解析能力。复杂组件包装可能影响自动提取，生成后仍要检查文档内容。

[用具体任务验证](08-styleguide/README.md#try-f0610)

</details>

<a id="quiz-09"></a>

## [09　用一处可观察的布局偏移练习性能优化](09-performance/README.md)

**33**　首屏大图只有几十 KB 却很晚出现，除了文件大小还应查什么？

<details>
<summary>展开核对</summary>

**[前端性能优化（Web Performance）](09-performance/README.md#learn-f0701)**　性能优化要先定位用户在等什么。以首屏大图为例，可以把首字节等待、资源发现延迟、下载时间和下载完成后的渲染延迟分开测量。

网络记录显示图片只下载了 0.2 秒，却在脚本执行两秒后才开始请求。让浏览器从初始 HTML 发现图片更值得先试。

继续压缩图片只能改善下载这一段。改动后要重新测量总耗时，以防瓶颈转到其他环节。

[用具体任务验证](09-performance/README.md#try-f0701)

</details>

**34**　为什么发布后仍需收集用户数据，即使本地审核分数很高？

<details>
<summary>展开核对</summary>

**[Lighthouse](09-performance/README.md#learn-f0702)**　Lighthouse 在指定环境中自动审核性能、可访问性等项目，输出分项结果与改进建议，适合建立可重复的实验室基线。

固定页面、设备模拟和网络设置，在优化前后各运行多次，比较首屏指标和报告中的阻塞资源。

单次得分受机器负载和环境影响。实验室结果不能直接代表真实使用者在不同设备上的体验分布。

[用具体任务验证](09-performance/README.md#try-f0702)

</details>

**35**　页面初次显示快但点击迟钝，重点查哪一项及其良好阈值？

<details>
<summary>展开核对</summary>

**[Web Vitals 与 Core Web Vitals](09-performance/README.md#learn-f0703)**　Web Vitals 是度量网页体验的一组指标。核心指标 LCP 反映主要内容呈现速度，INP 反映交互响应，CLS 反映视觉稳定性。

按移动端和桌面端分别看第 75 百分位，良好阈值依次为不超过 2.5 秒、200 毫秒和 0.1，CLS 没有时间单位。

要分别评估三项。页面很快显示出来，用户点击后仍可能等待很久，平均值还可能掩盖慢设备。

[用具体任务验证](09-performance/README.md#try-f0703)

</details>
