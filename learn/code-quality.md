# 前端代码质量，拿四个能否发现的错误来判断

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/05-check/README.md)　·　[独立练习](../practice/05-check/README.md#try-f0605)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端工程化](frontend-engineering.md)　·　[TypeScript](typescript.md)

同学交来一段金额代码。函数名看得懂，页面也能打开，能据此说它没问题吗？我们用同一个输入，故意做出四类不同改动，看看哪种检查能发现它。先不要急着把所有工具都装上。

## 从一份计算正确的文件开始

```js
function amount(price, count) {
  return price * count;
}
console.log(amount(1250, 3));
```

在浏览器控制台整段运行。函数接收以分为单位的单价和数量，把两个数字的乘积交回，外面的 log 打印 3750。现在每次恢复原件后只改一处。

| 改动 | 运行时可能出现什么 | 哪个环节最容易发现 |
| --- | --- | --- |
| 把几行挤成一行，减少空格 | 仍能算出 3750 | 格式化工具发现排版与配置不同 |
| 增加 `const unused = 1`，后面没人用 | 也能得到 3750 | 静态规则检查指出未使用变量 |
| 类型明确要求数字却传 `'3'` | 乘号可能把文字自动转换，结果碰巧正确 | TypeScript 等类型检查，或显式运行时输入校验 |
| 乘号改成加号 | 结果是 1253 | 有期望值的业务测试 |

静态检查表示先读代码找问题，不要求触发所有执行路径。动态测试让程序在给定条件下运行，对照期望结果。代码审查还要由人确认「用分」「只允许非负整数」这些约定是否合理。即使四种检查全绿，需求中遗漏的「最多购买十本」仍然需要人补上。

## 自己查看一次检查链

在 `practice/05-check` 用 Node.js 24 执行 `npm install --ignore-scripts` 和 `npm test`。打开 package.json 找 test。会看到 lint、format、jest、mocha 用 `&&` 连接。终端里这种连法要求左边命令成功，再继续右边。若第一步就报错，不能据此说最后的业务测试运行过。

在独立副本把 amount.cjs 的 `price * count` 改为 `price + count`。依次单独执行 `npm run lint`、`npm run format`、`npm run jest`。文件保留原排版和 LF 换行时，前两项应能通过，后面会暴露金额错误。再恢复原文件。

## 写下自己项目的验收依据

一个小页面至少要能解释输入、错误、界面、可维护性。输入 0 件能否保持 0？负数被怎样拒绝？只用键盘能否提交？服务失败会不会清空购物车？其他人能否在新电脑跑出相同结果？这些问题分别需要函数测试、浏览器交互、可访问性检查、清晰的安装和运行说明。

<details>
<summary>迁移题　把价格显示从 37.50 改成 37.5，为什么金额函数测试仍通过？</summary>

函数返回的是 3750 分，金额没有变化。两位小数属于格式化或界面约定。可以单独为输出字符串写测试，再在浏览器里检查用户看到的文本。先区分哪一层承诺了这个行为。

</details>

---

**继续动手**　[让四类检查各自发现一个问题](../practice/05-check/README.md)　·　[独立完成一道变式](../practice/05-check/README.md#try-f0605)

**原始资料**　[prettier.io](https://prettier.io/docs/comparison)

[← Rspack](rspack.md)　·　[专题目录](README.md)　·　[ESLint →](eslint.md)
