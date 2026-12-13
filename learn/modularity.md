# 前端模块化怎么决定一段代码该放在哪个文件

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-modules/README.md)　·　[独立练习](../practice/01-modules/README.md#try-f0102)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端工程化](frontend-engineering.md)　·　[JavaScript](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/javascript.md)

网页和命令行都要算购书总价。如果两个地方各有一份公式，折扣规则变化时可能只改了一处。试着把「算出总价」抽成一个能单独使用的单元，两个入口都去使用它。这个单元就是模块。

## 找到真正的边界

先看这段页面代码。它同时承担输入、计算和输出。

```js
const count = Number(document.querySelector('#count').value);
const cents = 1250 * count;
document.querySelector('#total').textContent = (cents / 100).toFixed(2);
```

document 是浏览器当前文档。第一行按 id 找输入框，value 读到文字，Number 尝试把文字变成数字。第二行乘出分。第三行除以 100 变回元，toFixed(2) 返回保留两位小数的文字，再显示。代码依赖有 count、total 两个元素的页面，不能放进空的 Node 脚本直接测试。

把第二行单独挑出来，它只依赖两个数。先规定这个模块不读输入框、不寻找页面元素，只接收单价和数量，交回总价。

## 从两个空文件做起

新建 `amount.mjs`。这份缩短的版本先只演示输入为非负整数的普通情况。完整工程还检查乘积是否溢出。

```js
export function amount(price, count) {
  return price * count;
}
```

再新建 `receipt.mjs`。它负责把金额转成读者看到的文字。

```js
import { amount } from './amount.mjs';

export function receipt(count) {
  const cents = amount(1250, count);
  return (cents / 100).toFixed(2) + ' 元';
}
console.log(receipt(3));
```

在两个文件所在的终端执行 `node receipt.mjs`。看到 37.50 元。先读 import，它告诉运行环境先去找同目录的 amount 文件。花括号里的 amount 是那边用 export 公开的名字。运行到最后一行时，数字 3 交给 receipt，它把 1250 和 3 交给 amount，3750 回来后除以 100，得到 37.5，再把小数补齐。

## 为什么不把这两个文件再拆为十个

分文件的理由是改变时机和使用场景不同。改变货币显示格式，改 receipt 即可。价格计算规则变了，就去 amount。把加号、乘号和每次赋值都拆成文件，读者为了追一笔钱要来回跳，收益很低。给模块选边界时可以试着写一句「只给我……，我会交回……」，若里面还夹着未说明的页面和网络依赖，可以再缩小职责。

完整项目里的模块还会抛出错误。错误本身也是对外约定的一部分。若某天把非法数量从「报告错误」变成「静默当作 0」，调用者可能把坏输入当成免费订单。

<details>
<summary>迁移题　让页面和命令行都显示人民币符号，页面用绿色，哪里复用，哪里分开？</summary>

金额计算继续复用。若两个入口要显示相同文字，可以把格式化单独做成 `format(cents)`，例如返回 `'¥' + (cents / 100).toFixed(2)`。绿色属于网页的 CSS 或其他显示端的样式规则。让纯计算文件无需知道颜色和按钮。

</details>

## 换个情况，自己判断

终端程序和网页都要算票价。哪一种模块最容易在两处共用并测试？

- **A**　只把结果写在按钮上的函数
- **B**　接收单价和数量，直接返回金额的函数
- **C**　自己在 document 中查两个输入框的函数

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 把读取输入、显示结果留在各自运行环境，计算模块只需给两个值就可以测。

**如果你选了 A**　终端调用方还要从页面里取回结果，很难把这次计算接到后续步骤。

**如果你选了 C**　普通终端里没有这张网页，计算逻辑被绑定到了浏览器界面。

</details>

---

**继续动手**　[把同一段逻辑交给三个运行时与三种模块系统](../practice/01-modules/README.md)　·　[独立完成一道变式](../practice/01-modules/README.md#try-f0102)

**原始资料**　[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)

[← 前端工程化](frontend-engineering.md)　·　[专题目录](README.md)　·　[JavaScript 运行时 →](js-runtime.md)
