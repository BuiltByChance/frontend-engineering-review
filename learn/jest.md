# Jest 写出一个测试，再把三个边界放进同一张表

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/05-check/README.md)　·　[独立练习](../practice/05-check/README.md#try-f0602)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[Promise、then、await 和错误处理](basics/async.md)

**需要时回看**　[前端测试](frontend-testing.md)　·　[CommonJS](commonjs.md)

Jest 是 JavaScript 测试框架。它能找到测试文件、运行其中的用例，收集断言并指出具体哪项失败。先用一个函数、一条正常输入，学会读它的失败信息。

## 新建自己的第一个测试文件

用 Node.js 24，在 `practice/05-check` 的练习副本运行 `npm install --ignore-scripts`。新建同目录文件 `lesson.test.js`，先放下段。

```js
const { amount } = require('./amount.cjs');

test('三本书应该是 3750 分', () => {
  const actual = amount(1250, 3);
  expect(actual).toBe(3750);
});
```

运行 `npx jest --runInBand --runTestsByPath lesson.test.js`。前一项让它在一个进程内顺序运行，后一项指明要跑的文件。本章原来的 `npm run jest` 目标是 amount.test.js，因此这里指定自己的名字。

`test` 和 `expect` 是 Jest 在本例的测试环境里提供的。test 的第一项是用例名称，第二项是工具稍后会调用的函数。expect 接住实际值，`.toBe(3750)` 说明预期。把 3750 临时改为 3700，再跑。错误报告中的 Expected 来自你写的预期，Received 是程序实际算出的 3750。先确认单价与单位，改回正确预期。

## 用表格减少重复

把下段接在文件末尾，再运行同一命令。每一排数据都会变成一条独立的测试。

```js
test.each([
  [1250, 0, 0],
  [0, 3, 0],
  [1250, 2, 2500]
])('%i 分乘 %i 应为 %i 分', (price, count, expected) => {
  expect(amount(price, count)).toBe(expected);
});
```

外面的方括号是一张列表，里面每对方括号是一行。第一行给 price、count、expected 的值分别是 1250、0、0。先调用 `test.each(数据)`，它返回一个可以定义这一组用例的函数，于是出现第二对圆括号。名称中的 `%i` 让报告带上每行的整数，出现失败时能定位到具体数据。

## 验证异常与稍后才会有的结果

```js
test('拒绝负数', () => {
  expect(() => amount(1250, -1)).toThrow(TypeError);
});

test('等到价格再结算', async () => {
  const price = await Promise.resolve(1250);
  expect(amount(price, 3)).toBe(3750);
});
```

希望观察异常时，把「将要执行的动作」交给 expect。若先写 `expect(amount(...))`，错误会在 expect 被调用前抛出。第二个测试用一个已成功的 Promise 模拟稍后取得的单价。async 让测试函数返回可等待的结果，await 等价格再比较。若自己启动异步操作却不 return 也不 await，测试可能在检查执行前就被判定结束。

<details>
<summary>独立修改　给返回对象的函数写检查，为什么两个外形相同的对象用 toBe 可能失败？</summary>

两个独立创建的对象引用不同。若想比较业务字段的内容，可试 `expect({ cents: 3750 }).toEqual({ cents: 3750 })`。toBe 更适合这里的精确数字、字符串或确实需要判断同一个对象的情况。

</details>

[Jest 常用断言](https://jestjs.io/docs/using-matchers)　·　[参数化测试](https://jestjs.io/docs/api#testeachtablename-fn-timeout)

## 换个情况，自己判断

规则是满 50 减 5。只测总额 30 和 60 都通过。想查出代码误用了 &gt; 来代替 &gt;=，最该加哪个 Jest 用例？

- **A**　小计 51，应付 46
- **B**　小计 49，应付 49
- **C**　小计正好 50，应付 45

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 这个值让两种比较的结果不同，能专门捕获边界写错的情况。

**如果你选了 A**　大于阈值时两种写法都会打折，也发现不了这个错误。

**如果你选了 B**　小于阈值时两个比较都为假，发现不了等号的遗漏。

</details>

---

**继续动手**　[让四类检查各自发现一个问题](../practice/05-check/README.md)　·　[独立完成一道变式](../practice/05-check/README.md#try-f0602)

**原始资料**　[jestjs.io](https://jestjs.io/docs/asynchronous)

[← 前端测试](frontend-testing.md)　·　[专题目录](README.md)　·　[Mocha →](mocha.md)
