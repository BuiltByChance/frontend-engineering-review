# Mocha 怎样知道测试已经完成，断言又是谁来做的

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/05-check/README.md)　·　[独立练习](../practice/05-check/README.md#try-f0603)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[Promise、then、await 和错误处理](basics/async.md)

**需要时回看**　[前端测试](frontend-testing.md)　·　[CommonJS](commonjs.md)

Mocha 负责组织和执行一组测试。你可以选择合适的断言工具来判断结果。本课选择 Node.js 自带的严格断言模块。读清这两种角色，遇到报错就能区分「用例没有结束」和「计算结果与预期不同」。

## 把一个文件放进测试环境

在 `practice/05-check` 的练习副本运行 `npm install --ignore-scripts`。新建 `lesson.spec.cjs`，先写下面的完整代码。运行 `npx mocha lesson.spec.cjs`。

```js
const assert = require('node:assert/strict');
const { amount } = require('./amount.cjs');

describe('购买图书', () => {
  it('一本就是单价', () => {
    assert.equal(amount(1250, 1), 1250);
  });

  it('文字数量不能冒充数字', () => {
    assert.throws(() => amount(1250, '1'), TypeError);
  });

  it('等单价送到后再计算', async () => {
    const unit = await Promise.resolve(1250);
    assert.equal(amount(unit, 3), 3750);
  });
});
```

`describe` 给一组有关联的测试取名，`it` 定义这组里的一个具体行为。运行 Mocha 时工具提供这两个函数。assert 是第一行自己导入的。每个箭头函数里是一条用例真正要做的动作。预期三条都通过。

## 用三种结束方式看时间

- 第一个普通函数执行到末尾且没有抛出异常，Mocha 可以认为这条同步测试完成。
- 第三个函数写了 async，它交回 Promise。工具等待它成功完成，若断言在 await 之后抛出错误，这个 Promise 会失败，测试随之失败。
- 如果接口采用回调，可以让测试函数声明一个完成参数，习惯叫 done。在操作结束时调用一次。下面作为第四条加到 describe 的花括号里。

```js
it('定时器结束时再交卷', done => {
  setTimeout(() => {
    try {
      assert.equal(amount(500, 2), 1000);
      done();
    } catch (error) {
      done(error);
    }
  }, 10);
});
```

done 是工具传给测试的函数。setTimeout 约定稍后运行其中的动作，10 表示毫秒。成功时 `done()`，发生错误时 `done(error)` 交回失败原因。try 包住可能出错的步骤，catch 负责接住错误。真实用例优先等待可观察的业务完成事件，别随便猜一个等待时间。

## 复现两类不同的错误

把第三条里的预期暂时改成 3751。应看到断言失败，实际与预期相差一分。恢复后，在第四条副本里临时删掉成功时的 done 调用。现在计算依然正确，但框架没有接到完成通知，达到等待上限后会超时。不要在同一个测试里既返回 Promise 又要求 done 回调，工具无法把两份互相竞争的结束信号当成清晰的完成条件。

<details>
<summary>迁移题　一个返回 Promise 的函数后来改成用回调送结果，原先的 await 为什么可能提早结束？</summary>

如果新函数本身立刻返回 undefined，await 无法替你等待以后发生的回调。可以按回调接口调用 done，或将回调正确封装为 Promise 后继续 await。关键是让测试框架等待真正执行断言的那一步。

</details>

## 换个情况，自己判断

Mocha 测试里调用了返回 Promise 的 load()，但既没有 return，也没有 await。测试很快结束，稍后才发现断言失败。如何改？

- **A**　只把测试标题改成“异步”
- **B**　返回包含断言的 Promise 链
- **C**　把断言写到更晚执行的定时器里就结束测试

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 测试运行器需要明确的完成信号，才能知道何时判断异步结果。

**如果你选了 A**　名字方便人读，运行器不会用标题替你等待请求。

**如果你选了 C**　时间改得更晚也没有把完成信号交回测试运行器。

</details>

---

**继续动手**　[让四类检查各自发现一个问题](../practice/05-check/README.md)　·　[独立完成一道变式](../practice/05-check/README.md#try-f0603)

**原始资料**　[mochajs.org](https://mochajs.org/features/asynchronous-code/)

[← Jest](jest.md)　·　[专题目录](README.md)　·　[Cypress →](cypress.md)
