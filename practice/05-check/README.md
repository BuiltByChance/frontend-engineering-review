# 05　让四类检查各自发现一个问题

[← 上一章](../04-build/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-05)　·　[下一章 →](../06-browser/README.md)

**验收目标**　能为纯函数写边界断言、验证异步结果，并分清格式错误、静态问题和业务失败。

**实测**　ESLint 9、Prettier 3、Jest 30 与 Mocha 11，共 8 个测试用例

运行 `npm install --ignore-scripts` 和 `npm test`。脚本用 && 串联四步，任一退出码非零会停止。单独调试时用 `npm run lint`、`npm run format`、`npm run jest` 或 `npm run mocha`。

## 静态检查和格式化

<a id="learn-f0605"></a><a id="learn-f0606"></a><a id="learn-f0607"></a>

<details>
<summary>先修回顾与原始资料 · 前端代码质量 / ESLint / Prettier</summary>

**前端代码质量（Code Quality）**　代码质量检查可以分工。格式化器处理代码排版，静态分析工具检查可疑模式，测试则验证有具体输入的业务行为。

[prettier.io](https://prettier.io/docs/comparison)

**ESLint**　ESLint 解析源代码并按配置运行规则，可针对不同文件启用插件、设置规则严重程度，对部分问题提供自动修复。

[eslint.org](https://eslint.org/docs/latest/use/core-concepts/)

**Prettier**　Prettier 解析代码，再按统一规则输出排版，适合减少缩进、换行和引号风格带来的无关改动。

[prettier.io](https://prettier.io/docs/cli)

</details>

**[amount.cjs](amount.cjs)**

```js
function amount(price, count) {
  if (![price, count].every((x) => Number.isSafeInteger(x) && x >= 0)) {
    throw new TypeError("non-negative integers required");
  }
  const total = price * count;
  if (!Number.isSafeInteger(total)) throw new RangeError("overflow");
  return total;
}
module.exports = { amount };
```
**[eslint.config.mjs](eslint.config.mjs)**

```js
import js from '@eslint/js';
export default [
  js.configs.recommended,
  { files:['**/*.cjs'],languageOptions:{sourceType:'commonjs'},
    rules:{'no-unused-vars':'error','eqeqeq':'error'} }
];
```

ESLint 解析语法树，按匹配当前文件的配置执行规则。这里指定 CommonJS 环境，启用推荐规则和严格相等检查。加一行 `const extra = 123;` 再检查，会报定义未使用。先判断是漏用还是冗余，不能一律靠自动修复。

Prettier 根据语法重新打印文本。仅把 price 后面的逗号和空格写得凌乱再跑 `npm run format`，退出码应非零。先确认你在练习副本中，再用 `npx prettier --write amount.cjs` 改写单个文件，并查看 diff。格式化能让布局一致，无法判断乘法是否算错。

## Jest 表驱动断言

<a id="learn-f0601"></a><a id="learn-f0602"></a>

<details>
<summary>先修回顾与原始资料 · 前端测试 / Jest</summary>

**前端测试（Frontend Testing）**　测试按目标区分层次。独立函数可检验输入与输出，组件测试关注交互和视图，端到端测试覆盖浏览器中的完整用户流程。

[docs.cypress.io](https://docs.cypress.io/app/core-concepts/testing-types)

**Jest**　Jest 提供测试运行器、断言和模拟能力。检查异步结果时要把 Promise 返回给测试框架，或者在异步测试函数中等待断言完成。

[jestjs.io](https://jestjs.io/docs/asynchronous)

</details>

把给定输入、执行动作和期望结果分开。普通价格、零数量和免费书用同一断言，异常路径要把调用包成一个函数交给 toThrow，不能在进入断言前就把异常抛出。

**[amount.test.js](amount.test.js)**

```js
const {amount}=require('./amount.cjs');
test.each([[1250,3,3750],[1250,0,0],[0,3,0]])(
  '%i 分 × %i 本得到 %i 分', (price,count,expected)=>{
    expect(amount(price,count)).toBe(expected);
  });
test('拒绝小数',()=>expect(()=>amount(1,0.5)).toThrow(TypeError));
test('拒绝溢出',()=>expect(()=>amount(Number.MAX_SAFE_INTEGER,2)).toThrow(RangeError));
```

把乘法换成加法，不改变格式。静态与格式两步仍有可能通过，金额断言会失败。专门检查 `MAX_SAFE_INTEGER * 2` 是因为两个输入各自合法，乘积仍可能超出安全整数范围。

## Mocha 与断言库配合

<a id="learn-f0603"></a>

<details>
<summary>先修回顾与原始资料 · Mocha</summary>

**Mocha**　Mocha 负责组织和执行测试，断言库可自行选择。异步测试可用 `done` 回调、返回 Promise 或使用异步函数表示何时完成。

[mochajs.org](https://mochajs.org/features/asynchronous-code/)

</details>

**[check.spec.cjs](check.spec.cjs)**

```js
const assert=require('node:assert/strict');
const {amount}=require('./amount.cjs');
describe('以分计算',()=>{
  it('不把字符串数量默默转成数字',()=>assert.throws(()=>amount(1250,'3'),TypeError));
  it('异步取得单价后再计算',async ()=>{
    const unit=await Promise.resolve(1250);
    assert.equal(amount(unit,3),3750);
  });
  it('负值无效',()=>assert.throws(()=>amount(-1,3),TypeError));
});
```

Mocha 组织套件、运行测试并等待返回的 Promise。具体比较由 Node 的 assert/strict 完成。同一个应用一般挑一套主框架即可。这里并排运行是为了比较用法。故意把异步单价改成拒绝的 Promise，可以观察测试失败是否真正传播。不要在同一用例里既接收 done 又返回 Promise。

## 自己补一条能抓到回归的测试

给旧代码加入 `price = Number(price)`，它悄悄接受字符串价格。现有测试仅覆盖了字符串数量，应该怎样补？

<details>
<summary>核对</summary>

Jest 补 `test('拒绝字符串价格', () => expect(() => amount('1250',3)).toThrow(TypeError))`。先保留错误改动，确认新测试失败；撤销这行转换，确认它转绿。若测试从未见过红色，无法确定它真的能捕捉这个缺陷。

</details>

[ESLint 配置文件](https://eslint.org/docs/latest/use/configure/configuration-files) · [Prettier CLI](https://prettier.io/docs/cli) · [Jest](https://jestjs.io/docs/getting-started) · [Mocha](https://mochajs.org/getting-started/)

---

[← 上一章](../04-build/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-05)　·　[下一章 →](../06-browser/README.md)
