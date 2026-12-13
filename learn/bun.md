# Bun 怎样运行已有脚本，并为一个函数写两种测试

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-modules/README.md)　·　[独立练习](../practice/01-modules/README.md#try-f0108)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[Node.js](nodejs.md)　·　[JavaScript 运行时](js-runtime.md)

已经有一个用 JavaScript 写的价格函数，要在新环境里试运行，再检查非法输入会不会被拒绝。Bun 提供运行 JavaScript 与 TypeScript 的环境，也附带测试运行器、包管理与构建等工具。先用它完成两件独立的事，运行脚本和运行测试。

## 先不改代码，确认这段程序在 Bun 中的表现

按 [Bun 安装说明](https://bun.com/docs/installation) 准备可用的 Bun 1.x，在新终端输入 `bun --version`。进入 `practice/01-modules`，执行 `bun run.mjs`。这里 run.mjs 是文件名，最前面的 bun 才是要运行的程序。

```text
cents 3750
document undefined
```

第一行从 amount.mjs 导入金额函数，给它 1250 和 3。第二行 typeof document 的结果提醒我们，此处是命令行脚本环境，没有现成的网页文档。相同结果目前只能证明这一小段计算与模块加载正常，不能由此保证所有依赖 Node 专属接口的项目都兼容。

## 拆开第一条测试

在本章副本新建 `lesson.test.js`，让它和 amount.mjs 同级。在终端运行 `bun test lesson.test.js`。

```js
import { test, expect } from 'bun:test';
import { amount } from './amount.mjs';

test('三本书合计 3750 分', () => {
  const actual = amount(1250, 3);
  expect(actual).toBe(3750);
});

test('负数量应被拒绝', () => {
  expect(() => amount(1250, -1)).toThrow(TypeError);
});
```

第一行从 Bun 自带的测试模块拿出两个函数。test 收到一段说明和一段待运行的函数。第一条的 actual 接计算结果，expect 把实际结果交给断言，toBe 检查它是不是预期的数字 3750。把 3750 暂时改成 3700，保存再跑。测试输出应分别说明期望和实际。先查规则再决定改预期还是改程序。

## 第二条为什么多一层箭头

`amount(1250, -1)` 如果立刻执行，在 expect 收到参数前就会抛出错误。我们希望测试工具亲自执行它，观察错的类型。因此使用 `() => amount(1250, -1)` 创建一个稍后执行的函数，再用 toThrow 要求它抛出 TypeError。负数触发的是本项目明确写下的检查规则。

对照自带的 amount.test.js。里面写得更短，因为箭头后面直接给了表达式。可以先用有花括号的版本分行调试，再识别简写。

## 换成自己的验收

如果只允许整数，用户提交数字 0、文字 3、数字 1.5，哪些能通过？补一条测试，看看程序实际如何处理。

<details>
<summary>查看可接在后面的测试函数</summary>

```js
test('数量边界', () => {
  expect(amount(1250, 0)).toBe(0);
  expect(() => amount(1250, '3')).toThrow(TypeError);
  expect(() => amount(1250, 1.5)).toThrow(TypeError);
});
```

这里的判断要求类型是数字且为安全整数。文字 3 和非整数各违反一项要求。若希望输入框接受文字，应该在页面边界有意识地解析和校验，别把所有类型都默默交给乘号转换。

</details>

[Bun 测试运行器](https://bun.com/docs/test)

## 换个情况，自己判断

一个纯 JavaScript 金额函数在 Bun 里运行通过，整个应用还用到文件、数据库驱动和框架插件。迁移结论是什么？

- **A**　所有 Node.js 插件因此都兼容
- **B**　只要用 Bun 就不能复用任何已有测试
- **C**　只验证了这段计算，还要测依赖和入口

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 先用相同测试比对纯计算，再逐一验证运行环境和插件提供的功能。

**如果你选了 A**　只用到算术的例子没有触及这些插件的加载和运行行为。

**如果你选了 B**　不少现有语言代码和测试思路可以复用，实际兼容性要看具体工具与版本。

</details>

---

**继续动手**　[把同一段逻辑交给三个运行时与三种模块系统](../practice/01-modules/README.md)　·　[独立完成一道变式](../practice/01-modules/README.md#try-f0108)

**原始资料**　[bun.sh](https://bun.sh/docs/runtime)

[← Node.js](nodejs.md)　·　[专题目录](README.md)　·　[Deno →](deno.md)
