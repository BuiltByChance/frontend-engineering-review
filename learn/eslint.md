# ESLint 读懂了哪些代码，怎样让它指出一处有风险的比较

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/05-check/README.md)　·　[独立练习](../practice/05-check/README.md#try-f0606)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端代码质量](code-quality.md)　·　[ES Modules](esm.md)

ESLint 是一款静态检查工具。它读入源代码，识别变量声明、引用、比较等结构，再依据你选择的规则报告问题。先用一个数字和一段文字认识其中一条规则。

## 先看为什么要管两个等号

在空白练习页的控制台执行。

```js
console.log(0 == '0');
console.log(0 === '0');
```

第一行得到 true，宽松比较会先做类型转换。第二行得到 false，严格比较时数字和字符串类型不同。若业务已经约定只接受数字，意外放过字符串会造成不一致。团队可以开启 eqeqeq 规则，让代码里的宽松比较进入检查报告。

## 读配置里的每一层

打开 `practice/05-check/eslint.config.mjs`。它是 JavaScript 配置，下面以相同设置换行展示。

```js
import js from '@eslint/js';
export default [
  js.configs.recommended,
  {
    files: ['**/*.cjs'],
    languageOptions: { sourceType: 'commonjs' },
    rules: { 'no-unused-vars': 'error', eqeqeq: 'error' }
  }
];
```

import 拿到官方基础配置。export default 把一个数组交给 ESLint，数组里是多份可以按文件匹配并组合的设置。recommended 是一组现成推荐规则。`**/*.cjs` 是文件匹配模式，** 表示可以跨目录，* 匹配文件名部分。sourceType 说明此处用 CommonJS。rules 把规则名字与处理等级放在一起。error 表示当作错误处理，可以让命令以失败状态退出。

## 让它亲自指出两处问题

用 Node.js 24，在本章副本执行 `npm install --ignore-scripts` 和 `npm run lint`。先确认原文件干净。把下面两行临时插到 amount 函数体开头，保存后再运行 lint。

```js
const unused = price;
if (count == 0) return 0;
```

第一行给一个名字赋值，之后没有读过它，报告应含 no-unused-vars。第二行的两等号应触发 eqeqeq。报告通常有文件、行列、说明和规则名。优先定位第一条报错所在位置，别急着全局关闭规则。

## 修复为什么还得想一层

删掉 unused。把比较改成三个等号能消除这条比较警告，却还有业务问题。如果在验证输入之前遇到 count 为 0 就直接返回，`amount(-1, 0)` 会跳过负价格检查。这里最简单可靠的恢复是把新增分支也移除，保留原输入检查。再运行 lint 与测试。

<details>
<summary>独立题　有人在另一个新文件 demo.cjs 写了同样的坏比较，执行 npm run lint 却没提示，先查哪两处？</summary>

先看 package.json 的 lint 脚本，本项目只指定 amount.cjs。配置虽然能匹配 .cjs，命令却没要求读取 demo。可以在同目录运行 `npx eslint demo.cjs`，确认文件被纳入检查，再看规则配置和忽略项。

</details>

[ESLint 平面配置文件](https://eslint.org/docs/latest/use/configure/configuration-files)　·　[eqeqeq 规则](https://eslint.org/docs/latest/rules/eqeqeq)

## 换个情况，自己判断

项目启用了 ESLint 的 eqeqeq 规则。代码 n == 0 被指出，直接换成 n === 0 之前要注意什么？

- **A**　规则通过就等于库存范围已校验
- **B**　这一定只是空格风格，不会改变运行结果
- **C**　n 的实际来源与值类型

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 若 n 来自输入框，文字 "0" 与数字 0 严格比较为假。先确定业务需要的类型，再验证修改。

**如果你选了 A**　一条比较规则不会代替数量上限、下限或空输入验证。

**如果你选了 B**　两种比较对类型转换的处理不同，可能实际改变分支。

</details>

---

**继续动手**　[让四类检查各自发现一个问题](../practice/05-check/README.md)　·　[独立完成一道变式](../practice/05-check/README.md#try-f0606)

**原始资料**　[eslint.org](https://eslint.org/docs/latest/use/core-concepts/)

[← 前端代码质量](code-quality.md)　·　[专题目录](README.md)　·　[Prettier →](prettier.md)
