# ES Modules 的 import 怎样找到文件里的函数

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-modules/README.md)　·　[独立练习](../practice/01-modules/README.md#try-f0103)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[Promise、then、await 和错误处理](basics/async.md)

[先猜结果，再一步步核对](walk.md#walk-import)

**需要时回看**　[前端模块化](modularity.md)　·　[JavaScript 运行时](js-runtime.md)

先画一个很小的依赖图。入口 run 需要一个算金额的函数，金额模块不需要知道谁会来调用它。ES Modules，简称 ESM，是 JavaScript 标准的模块系统。导出声明让别的文件看见某个名字，导入声明让本文件使用它。

## 先让两个 .mjs 文件合作

复制 `practice/01-modules`。打开 amount.mjs，先找它的第一行 `export function amount(price, count)`。export 表示把这个叫 amount 的函数作为具名导出提供给别人。新建同目录的 `use.mjs`。

```js
import { amount as total } from './amount.mjs';
const cents = total(1250, 3);
console.log(cents);
```

执行 `node use.mjs`，得到 3750。逐个看第一行。

- import 是导入声明，通常写在模块顶层。花括号里的 amount 必须对应被导出的名字。as total 允许当前文件改用 total 这个名字。
- from 后面的引号内是模块标识符。`./` 表示相对发出导入的文件所在位置。Node 的本地 ESM 路径这里写完整扩展名。
- 先确定模块和可用的导出，再执行入口中的普通语句。若把 amount 错写成 amounts，找得到文件也会因没有对应导出而失败。

## 具名、默认与按需导入

在同目录新建 `format.mjs`，只放一个默认导出。

```js
export default function format(cents) {
  return (cents / 100).toFixed(2) + ' 元';
}
```

再把 use.mjs 改为下面的完整版本。现在一次用三种写法。

```js
import { amount } from './amount.mjs';
import show from './format.mjs';

console.log(show(amount(1250, 3)));
const more = await import('./amount.mjs');
console.log(more.amount === amount);
```

第一行按指定名字取导出。第二行取默认导出，当前文件可以给它取名 show。第三条语句先算内侧的 amount，再调用外侧的 show，得到 37.50 元。

`import(...)` 在这里是表达式，运行到这一步才发起动态导入。它返回 Promise，await 等它准备好。结果是一个能按属性访问导出的模块名称空间对象。两个写法指向同一解析结果，通常不会重复执行同一份模块，这里函数身份比较为 true。动态导入适合用户打开某个功能后再加载对应代码，但要考虑等待和加载失败时怎样提示。

## 导入的数字会不会跟着变化

再做一个独立实验。创建 `counter.mjs`。

```js
export let quantity = 1;
export function add() {
  quantity = quantity + 1;
}
```

同目录创建 `watch.mjs`，运行 `node watch.mjs`。

```js
import { quantity, add } from './counter.mjs';
const saved = quantity;
add();
console.log(quantity, saved);
```

导入的 quantity 与源模块中的绑定保持联系，add 改变它后读到 2。saved 是当时另外保存的数字，仍为 1。导入方不能直接给导入的 quantity 重新赋值，要通过模块提供的行为改变它。

## 浏览器如何开始

在配套目录运行 `npm install --ignore-scripts`，接着 `python serve.py`，访问 `http://127.0.0.1:8341/`。index.html 使用 `<script type="module">` 表明该段是模块。浏览器按 URL 请求文件，还会检查返回的内容类型。若能取到文件却提示 MIME 类型错误，查看 Network 里的 Content-Type。另一行 AMD 是不同的加载方式，下一步可单独比较。

<details>
<summary>迁移题　把 use.mjs 移进 src 文件夹，amount.mjs 留在上一级，原来的 ./ 还对吗？</summary>

导入写在 use.mjs 里，从它的新位置出发要先回上一级，路径改成 `../amount.mjs`。同理检查 format 和动态导入。即使在原来那个终端目录启动，模块的相对导入也要按导入文件的位置算。

</details>

## 换个情况，自己判断

模块只写 export function fee() {}。另一文件想在本地叫它 total，应该怎样导入？

- **A**　import { total } from "./fee.mjs"
- **B**　import { fee as total } from "./fee.mjs"
- **C**　import fee from "./fee.mjs"

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 左侧 fee 必须是模块公开的名字，as 后的 total 只在这个文件中使用。

**如果你选了 A**　这种写法要去找名为 total 的导出，原文件没有提供。

**如果你选了 C**　没有花括号一般在请求默认导出，题目只提供了一个命名导出。

</details>

---

**继续动手**　[把同一段逻辑交给三个运行时与三种模块系统](../practice/01-modules/README.md)　·　[独立完成一道变式](../practice/01-modules/README.md#try-f0103)

**原始资料**　[nodejs.org](https://nodejs.org/api/esm.html)

[← JavaScript 运行时](js-runtime.md)　·　[专题目录](README.md)　·　[CommonJS →](commonjs.md)
