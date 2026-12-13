# JavaScript 运行时为什么能执行乘法，却找不到网页

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-modules/README.md)　·　[独立练习](../practice/01-modules/README.md#try-f0106)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[JavaScript](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/javascript.md)　·　[前端模块化](modularity.md)

拿同一份 JavaScript 分别交给浏览器和 Node.js。两边都能计算 12 乘 3，为什么只有一边能从网页里找到按钮？先区分语言规定的能力和运行它的环境提供的能力。

## 原样运行同一段程序两次

把下面三行保存为 `where.mjs`。在文件所在目录用 Node.js 24 执行 `node where.mjs`。再打开自己电脑上的空白练习页，在开发者工具控制台输入相同三行。

```js
console.log(12 * 3);
console.log(typeof document);
console.log(typeof process);
```

| 新开的普通环境 | 第一行 | 第二行 | 第三行 |
| --- | --- | --- | --- |
| 普通浏览器页面 | 36 | object | undefined |
| 直接运行的 Node.js 脚本 | 36 | undefined | object |

`typeof` 询问后面值的类型。这里用它检查环境是否提供这个名字。直接写 `document.title` 在普通 Node 脚本中会因名字不存在而报错。网页里的 document 代表这份文档，Node 的 process 用来接触当前进程的信息。框架、测试环境或扩展可能额外注入名字，先在普通页面和原生脚本中观察。

## 运行时里都有谁

- **语言规则**规定变量、函数、对象和乘法等语法与行为。你写 `12 * 3`，两端都应理解它。
- **引擎**负责解析和执行 JavaScript，并管理对象所占的内存等。例如 Node.js 和 Chrome 都使用 V8。
- **宿主环境**还提供文件、网络、网页节点、计时器等外部能力，并安排调用时机。运行以文件组织的工程还需要模块加载规则。日常说「选一个运行时」时通常把这些能力一起考虑。

所以「能运行同一种语言」不能推出「能使用同一个系统接口」。Deno 直接读取文件还要考虑权限。Node 与浏览器即便都提供 fetch，使用它们的网络环境也可能不同。

## 等待中的任务由谁接手

把下面内容单独保存到 `order.mjs`，整段运行。

```js
console.log('一');
setTimeout(() => console.log('四'), 0);
Promise.resolve().then(() => console.log('三'));
console.log('二');
```

先执行当前同步代码，因此先看见一、二。setTimeout 向环境登记稍后运行的任务，0 不表示插队。then 登记的 Promise 后续动作会在当前同步代码结束后通过微任务运行。在这个例子里先处理三，再轮到定时器的四。把这些待办按规则交回执行的机制常叫事件循环。不要把这个四行示例推广为所有文件、计时器和网络回调在各种环境都有相同次序。

<details>
<summary>排错题　一个项目能直接运行价格测试，页面测试却报 document is not defined，先查哪一层？</summary>

先问测试在纯 Node 进程、模拟 DOM 还是真浏览器运行。算法测试不需要文档，交互测试需要提供相应的宿主能力。可以把计算和页面操作分开，再为页面选择合适的浏览器测试。改价格计算公式解决不了缺少文档的问题。

</details>

## 换个情况，自己判断

把浏览器脚本拿到普通 Node.js 进程里，乘法能算，document.querySelector 却失败。先看哪一点？

- **A**　是不是所有函数都需要先安装成依赖
- **B**　乘号有没有换成字母 x
- **C**　运行环境有没有提供网页文档对象

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 算术来自语言，document 则由网页环境提供。相同语言可以运行在提供不同工具的宿主里。

**如果你选了 A**　语言内置功能和环境提供的接口不能一概按第三方包处理。

**如果你选了 B**　乘法已经成功，错误发生在访问浏览器对象时。

</details>

---

**继续动手**　[把同一段逻辑交给三个运行时与三种模块系统](../practice/01-modules/README.md)　·　[独立完成一道变式](../practice/01-modules/README.md#try-f0106)

**原始资料**　[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)

[← 前端模块化](modularity.md)　·　[专题目录](README.md)　·　[ES Modules →](esm.md)
