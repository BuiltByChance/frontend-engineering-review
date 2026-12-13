# 改错挑战 · 类型检查通过了，为什么结算页还能买三点五本

[专题首页](../../README.md)　·　[技术索引](../index.md)　·　[闭卷自测](../quiz.md)

**目标**　为整数分报价函数补充运行时边界，用同一组测试验证错误分类和金额格式。

**实测**　Node.js 24。已验证初始实现触发失败，参考实现通过同一套 5 项检查。

## 先复现失败

工作目录 `practice/challenge`。运行环境为 Node.js 24，无需 npm 安装。初始文件特意保留了问题，第一次出现失败属于预期。只改 [work.cjs](work.cjs)，保留 [检查程序](check.cjs) 作为对照。

单价固定为 1590 分，接口只能接收数值类型的正整数数量。来自输入框的 `"3"` 是字符串。页面层可以按自身规则解析用户输入，核心报价函数不做隐式转换。

运行示例后比较 `3`、`"3"`、`0` 和 `3.5`。哪个输入连格式都不正确，哪个格式正确却不可下单？

```sh
node check.cjs
```

修好后用 `node check.cjs --answer` 对照。

## 写下预测后再改

1. 参数类型不对、非整数或超出安全整数范围，返回 `{error:'format'}`。格式正确的零和负数返回 `{error:'quantity'}`。
2. 乘法结果超过 JavaScript 安全整数范围时返回 `{error:'amount'}`。正常返回 `{cents:4770, text:'47.70'}` 这种结构。整个计算过程以分为单位。
3. 新增一个非常大的合法数量，检查金额末位没有变化。提示，先用整数运算分离元和分，避免对大数转成元后才进行舍入。

**[work.cjs](work.cjs)**

```js
module.exports = function quote(qty) {
  const cents = Number(qty) * 1590;
  return {cents, text: String(cents / 100)};
};
```

## 对照答案

<details>
<summary>先尝试自己修好，再展开看原因和参考代码</summary>

自动类型转换让字符串或布尔值参与乘法。把校验放在函数入口，错误分支先返回，业务代码只处理合法输入。乘积仍需第二次检查。格式化时把两位小数部分单独补零。TypeScript 的类型信息不会自动为从网络、表单、文件读取的数据生成校验逻辑。

**[answer.cjs](answer.cjs)**

```js
module.exports = function quote(qty) {
  if (!Number.isSafeInteger(qty)) return {error:'format'};
  if (qty < 1) return {error:'quantity'};
  const cents = qty * 1590;
  if (!Number.isSafeInteger(cents)) return {error:'amount'};
  const part = String(cents % 100).padStart(2, '0');
  return {cents, text: Math.floor(cents / 100) + '.' + part};
};
```

</details>

## 再加一条测试

把报价函数接入浏览器，要求输入框留空时提交按钮不可用，填入 3 后出现 47.70。给端到端测试加一个清空再输入的步骤。最后比较开发页和生产构建的行为。

[安全整数](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Global_Objects/Number/isSafeInteger)　·　[Node 断言](https://nodejs.org/api/assert.html)

**回到对应章节**　[02-types](../02-types/README.md)　·　[05-check](../05-check/README.md)　·　[06-browser](../06-browser/README.md)

---

**全部文件**　[answer.cjs](answer.cjs)　·　[check.cjs](check.cjs)　·　[work.cjs](work.cjs)

[专题首页](../../README.md)　·　[技术索引](../index.md)　·　[闭卷自测](../quiz.md)
