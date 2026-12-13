# CommonJS 中 require 取到什么，为什么给 exports 赋值没生效

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-modules/README.md)　·　[独立练习](../practice/01-modules/README.md#try-f0104)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端模块化](modularity.md)　·　[JavaScript 运行时](js-runtime.md)

在一些 Node.js 项目里，入口写的是 `const { amount } = require('./amount.cjs')`。这是一套叫 CommonJS 的模块用法。理解它最直接的办法是把一条语句拆成三步，**找到文件、执行模块、取得它交出来的值**。

## 观察模块何时执行

在同一个练习目录新建 `fee.cjs` 和 `main.cjs`。扩展名 .cjs 让 Node 明确按 CommonJS 处理。先写 fee.cjs。

```js
console.log('正在准备金额函数');
function amount(price, count) {
  return price * count;
}
module.exports = { amount };
```

再写 main.cjs，并在该目录执行 `node main.cjs`。

```js
const first = require('./fee.cjs');
const second = require('./fee.cjs');
const { amount } = first;
console.log(first === second);
console.log(amount(1250, 3));
```

控制台预期只出现一次「正在准备金额函数」，之后是 true 和 3750。require 是 Node 提供给 CommonJS 模块的函数。它解析路径，第一次把 fee 文件作为模块执行，取得 `module.exports`。这次导出的是一个对象，`{ amount }` 在右边是 `{ amount: amount }` 的简写。

同一进程再次请求解析成同一文件的普通模块时，通常取出缓存的结果。两个变量指向同一个对象，三个等号比较得到 true。`const { amount } = first` 在等号左边出现花括号，是从对象取出同名属性，等价于 `const amount = first.amount`。所以最后一步能够调用函数。

## 三种写法只差一点，结果为什么不一样

在 fee.cjs 中只替换最后一行。每次保存后重新运行 `node main.cjs`，每轮都是新进程。

| 最后一行 | require 拿到什么 | 最后还能调用 amount 吗 |
| --- | --- | --- |
| `module.exports = { amount }` | 一个有 amount 属性的新对象 | 能 |
| `exports.amount = amount` | 最初的导出对象，添加了属性 | 能 |
| `exports = { amount }` | 最初的空对象 | 不能 |

进入模块时，局部名字 exports 和 module.exports 起初指向同一个对象。给 `exports.amount` 写属性，其他引用这个对象的地方能看见。给 `exports` 这个名字重新赋值，只改变它自己指向哪里。require 的交付位置仍是 module.exports。

还可以写 `module.exports = amount`，这次直接导出函数本身。调用者就要改成 `const amount = require('./fee.cjs')`。读取一个名为 amount 的属性与直接使用拿来的函数是两件事。

## 对照 ESM 阅读旧项目

CommonJS 的 require 调用出现在代码执行路径里。这里加载本地 CommonJS 文件并同步取得结果。ESM 顶层静态 import 提前声明依赖。不要只换关键字，还要核对文件类型、包的 type 设置、真实导出内容和目标运行环境支持的互操作方式。浏览器原生页面默认没有 Node 的 require。

<details>
<summary>迁移题　入口报 amount is not a function，模块中的准备信息却已经打印，先检查什么？</summary>

说明模块至少执行到打印处。先单独保存 require 返回的值，输出 `typeof first` 和 `Object.keys(first)`，区分拿到的是可调用函数、有 amount 属性的对象还是空对象。再核对模块最后是否把 exports 这个局部名字换了指向。

</details>

## 换个情况，自己判断

CommonJS 文件结尾只有 exports = { fee }，没有其他导出赋值。通常 require 这个文件后为什么拿不到 fee？

- **A**　函数只能直接导出，不能当对象属性
- **B**　require 会过滤掉导出的函数属性
- **C**　只改了 exports 的指向

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 起初 exports 和 module.exports 引用同一对象。这里只给前者重新赋了值。可改成 exports.fee = fee 或直接设置 module.exports。

**如果你选了 A**　JavaScript 的对象属性完全可以保存一个函数。

**如果你选了 B**　require 读取的是模块实际导出的值，本例没把新对象交给正确位置。

</details>

---

**继续动手**　[把同一段逻辑交给三个运行时与三种模块系统](../practice/01-modules/README.md)　·　[独立完成一道变式](../practice/01-modules/README.md#try-f0104)

**原始资料**　[nodejs.org](https://nodejs.org/api/modules.html)

[← ES Modules](esm.md)　·　[专题目录](README.md)　·　[AMD →](amd.md)
