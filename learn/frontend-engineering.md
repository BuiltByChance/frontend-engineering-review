# 前端工程化从「换一台电脑还能算对吗」开始

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-modules/README.md)　·　[独立练习](../practice/01-modules/README.md#try-f0101)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[HTML](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/html.md)　·　[JavaScript](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/javascript.md)

你写了一个页面，给一本 12.50 元的书选 3 本，页面显示 37.50 元。发给同学以后，他遇到了三个问题。该先打开哪个文件？金额不对是因为算法错了，还是输入框传来的是文字？把源码文件直接上传到网站能用吗？前端工程化就是安排一组清楚、可重复的开发、检查、构建和交付步骤，让这些问题有可验证的答案。

## 先把一个结果说准确

有两个人准备写同一功能。甲认为 price 是元，乙认为是分。谁也没写错乘法，结果却能相差 100 倍。开始前写下小约定。

| 名字 | 约定 | 正常例子 | 不接受的例子 |
| --- | --- | --- | --- |
| price | 单价，整数分 | 1250 | 12.5、负数 |
| count | 购买数量，非负整数 | 3、0 | 负数、字符串 `"3"` |
| 返回值 | 总价，整数分 | 3750 | 超过安全整数范围的结果 |

「安全整数」是在 JavaScript 的 Number 数值类型下能可靠表达并区分相邻整数的范围内的整数。例子用整数分，避免在普通计算步骤里反复对小数做舍入。真实支付还要定义币种、精度和优惠规则。

## 跑第一步，不需要提前装一堆工具

安装 Node.js 24，解压本专题，进入 `practice/01-modules`。在终端执行 `node run.mjs`。预期输出如下。

```text
cents 3750
document undefined
```

用编辑器打开 run.mjs。第一行 import 从同目录的 amount.mjs 引入一个函数。第二行 console.log 把「cents」和函数算出的金额打印出来。第三行检查当前环境是否有浏览器里常用的文档对象。Node 脚本没有页面，照样能验证价格。

现在复制这一章，给副本加一个 `accept.mjs` 文件，把原来的口头约定变成下面的检查。

```js
import { amount } from './amount.mjs';
import assert from 'node:assert/strict';

assert.equal(amount(1250, 3), 3750);
assert.equal(amount(1250, 0), 0);
assert.throws(() => amount(1250, -1), TypeError);
console.log('三种输入都符合约定');
```

`node:assert/strict` 是 Node 自带的严格断言工具。断言是程序中「这里的结果应当是什么」的可执行检查。equal 的第一项是实际结果，第二项是期望值。throws 的第一项是一个尚未调用的函数，等断言工具准备好后才执行，这样工具能检查错误类型是否为 TypeError。运行 `node accept.mjs`，三项都通过才会看到最后的文字。

在副本故意把 amount 里的乘号换成加号。再运行检查，第一项会报告实际是 1253，期望是 3750。把计算恢复再试。你已经建立起一条很小的修改反馈路径。

## 后面的工具各自看哪里

| 步骤 | 输入和输出 | 它能先发现什么问题 |
| --- | --- | --- |
| 模块拆分 | 算法文件、界面文件，共享同一入口约定 | 引入了不存在的名字或路径 |
| 包管理 | 依赖清单、锁文件 → 可用的依赖 | 同学电脑缺包或版本不匹配 |
| 类型和静态检查 | 读取源码 → 问题列表 | 参数形状、变量拼写、部分可疑逻辑 |
| 测试 | 给定输入 → 与预期比较 | 金额算错、点击不生效 |
| 构建 | 开发文件 → 可发布文件 | 导入路径、资源引用或工具配置错误 |
| 上线前后测量 | 实际网页与交互 → 性能数据 | 首屏太慢、内容移位 |

每一步都可以先独立做。只有当你知道是哪一步报错，才知道打开哪个文件。类型正确的两个数相加仍可能写错本该相乘的业务。

<details>
<summary>独立修改　新增「满 3 本减 100 分」这一规则，先给出两个能卡住边界的测试</summary>

用单价 1250。买 2 本应是 2500，买 3 本应是 3650。再用 4 本验证「满」包含更多数量。原有单纯乘法若仍有用途，可以保留 amount，单独定义结算函数，再按新规则给结算函数写断言。不要直接把所有旧预期改成新值而不分调用场景。

</details>

[Node.js 断言工具](https://nodejs.org/api/assert.html)

## 换个情况，自己判断

同一份源码在甲电脑能构建，乙电脑装完后却得到不同结果。先怎样让两次实验更可比？

- **A**　对齐工具、锁文件和安装步骤
- **B**　从甲的下载目录随便挑一个包复制过去
- **C**　只统一两个编辑器的配色

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 先把可控条件写进项目，再对照环境差异和构建产物，更容易缩小问题范围。

**如果你选了 B**　一次能用的副本没有记下来源和安装步骤，下次仍然难复现。

**如果你选了 C**　编辑器外观不决定构建时加载的实际程序和库版本。

</details>

---

**继续动手**　[把同一段逻辑交给三个运行时与三种模块系统](../practice/01-modules/README.md)　·　[独立完成一道变式](../practice/01-modules/README.md#try-f0101)

**原始资料**　[MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Overview)

[专题目录](README.md)　·　[前端模块化 →](modularity.md)
