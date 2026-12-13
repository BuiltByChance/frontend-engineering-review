# AMD 怎样让浏览器等到依赖下载完再执行代码

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-modules/README.md)　·　[独立练习](../practice/01-modules/README.md#try-f0105)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[标签、样式、DOM 和点击事件](basics/page.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端模块化](modularity.md)　·　[CommonJS](commonjs.md)

旧页面的第三个脚本要用第二个里的价格函数，第二个又要用第一个里的折扣表。文件少时能手工排好 script 标签，依赖变多后很容易漏一项。AMD 即异步模块定义，允许模块声明自己依赖哪些模块，把准备工作交给加载器。RequireJS 是一种实现。

## 先看一次完整加载

在 `practice/01-modules` 打开终端，确保有 Node.js 24 和 Python 3。执行 `npm install --ignore-scripts` 安装本章声明的 RequireJS，然后 `python serve.py`。访问 `http://127.0.0.1:8341/`。页面有 ESM 3750 和 AMD 3750 两行。先只看第二行。

在 index.html 中找出下面几句。这里摘出了它需要的段落和脚本。

```html
<p id="amd">等待 AMD</p>
<script src="node_modules/requirejs/require.js"></script>
<script>
  require(['amount-amd'], function (mod) {
    document.querySelector('#amd').textContent = 'AMD ' + mod.amount(1250, 3);
  });
</script>
```

先加载 require.js，页面才有这里使用的 require 和 define。`['amount-amd']` 是一个数组，目前只列出一个模块标识。加载器按当前页面和自身配置找到 amount-amd.js。第二个参数是回调函数，等依赖就绪才调用。mod 是接收模块结果的名字，可以叫别的名字。`mod.amount(1250, 3)` 用模块暴露出来的功能完成计算。

## 被加载的文件怎样交出结果

下面是简化版 amount-amd.js，只演示正常正整数输入。可以保存到章节副本替换同名文件后刷新。

```js
define([], function () {
  function amount(price, count) {
    return price * count;
  }
  return { amount: amount };
});
```

define 的第一项 `[]` 表示这个模块本身没有更多要先加载的依赖。第二项是工厂函数，它被调用来产生模块值。里面的小函数负责计算，外层 return 把一个带 amount 属性的对象交给加载器。这个对象最终出现在入口的 mod 位置。

如果用 `require(['price', 'format'], function (p, f) { ... })`，两个参数按依赖列表位置对应，p 是 price，f 是 format。网络上谁先下载完不改变这个对应关系。不能在 require 后一行就假定回调已经把页面准备好了。

## 一处故障怎样定位

把模块标识改成 `'amount-missing'`，刷新后查看 Network。请求文件找不到，页面仍是等待文字。恢复文件名，改让工厂返回 `{ total: amount }`，文件这次能够取回，入口仍按 mod.amount 寻找，报的则是调用错误。先区分文件没到和文件到了但导出不符。

<details>
<summary>迁移题　浏览器里的这段 require 能直接搬进 Node 的 .cjs 文件吗？</summary>

这里的 require 来自 RequireJS，输入是依赖数组和回调。Node 普通 CommonJS 的 require 对本地模块接收一个标识并返回导出值。名字相同，提供它的加载器和调用约定不同。接手项目先看谁创建了这个函数。

</details>

[RequireJS 对依赖数组、模块名和加载路径的说明](https://requirejs.org/docs/api.html)

## 换个情况，自己判断

AMD 模块列出依赖 &#91;"price", "format"&#93;，工厂函数参数依次叫 (a, b)。format 下载更早完成，b 指谁？

- **A**　无法预测，总由网络快慢决定
- **B**　price
- **C**　format

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 等待依赖就绪后，按照依赖列表的顺序传入工厂函数。到达时间不调换参数位置。

**如果你选了 A**　加载完成时间会影响何时执行，依赖和参数的对应关系由声明确定。

**如果你选了 B**　price 是排列在第一个位置的依赖，对应 a。

</details>

---

**继续动手**　[把同一段逻辑交给三个运行时与三种模块系统](../practice/01-modules/README.md)　·　[独立完成一道变式](../practice/01-modules/README.md#try-f0105)

**原始资料**　[requirejs.org](https://requirejs.org/docs/whyamd.html)

[← CommonJS](commonjs.md)　·　[专题目录](README.md)　·　[Node.js →](nodejs.md)
