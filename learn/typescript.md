# TypeScript 如何让一个错误在页面打开前就暴露

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/02-types/README.md)　·　[独立练习](../practice/02-types/README.md#try-f0110)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[TypeScript 类型、联合、泛型与可选值](basics/types.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[Node.js、npm、模块和 import](basics/modules.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)

**需要时回看**　[JavaScript](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/javascript.md)　·　[Node.js](nodejs.md)

订单里有 `price` 和 `count`。程序员把 count 拼成了 cout，另一个同学把数量 3 作为文字提交。两个错误都可能导致错误金额，却要在不同地方处理。TypeScript 为 JavaScript 增加静态类型检查。所谓静态，就是在运行这份程序之前，根据代码中已知的信息检查哪些使用方式对不上。

## 给函数的输入和输出先写一条约定

在本专题 `practice/02-types` 的副本运行 `npm install --ignore-scripts`，安装本章指定的 TypeScript 5.9 和其他工具。进入 src 目录可找到 main.ts。为保留原件，先在和 package.json 同一层新建 `first.ts`，不要放进 src。

```ts
function amount(price: number, count: number): number {
  return price * count;
}

const total = amount(1250, 3);
console.log(total);
```

在 package.json 所在目录执行两条命令。npx 在安装好依赖的这个项目里能找到 TypeScript 提供的本地 tsc。tsc 是 TypeScript 编译器。

```sh
npx tsc first.ts --strict --target ES2020 --outDir first-out
node first-out/first.js
```

--strict 打开严格类型检查，--target 设置输出所面向的 JavaScript 语法级别，--outDir 指定写到哪个目录。第一条命令处理 .ts，第二条执行写出的 .js，最后得到 3750。打开 first-out/first.js 对比。`price: number` 中的冒号后注明价格要用数字，count 同样要求数字，圆括号后的 `: number` 规定返回值也应是数字。生成的 JavaScript 里这些类型标注消失，乘号仍然在。

将调用改成 `amount(1250, '3')`。单引号使第二个实参变为字符串。运行 `npx tsc first.ts --strict --noEmit`。它只检查，不生成文件。你应在第二项附近看到类型不匹配。若现在直接运行先前生成的 JS，还可能看到 3750，因为那个文件是上一次的结果。还原再继续。

## 传入一张订单，怎样一次说清结构

用下面整段替换 first.ts。先观察每个冒号，在类型中它说明字段允许放什么，在实际对象中它把名字和值连起来。

```ts
type Order = {
  price: number;
  count: number;
  discount?: number;
};

function quote(order: Order): number {
  const cut = order.discount ?? 0;
  return Math.max(0, order.price * order.count - cut);
}

const a: Order = { price: 1250, count: 3 };
const b: Order = { price: 1250, count: 3, discount: 50 };
console.log(quote(a), quote(b));
```

type 给这种形状取名 Order。价格和数量必须存在。discount 后的问号说明它可以不提供。a 没有 discount，读取它得到 undefined，`?? 0` 用默认的 0。b 取到 50，表示少付 50 分。Math.max 选两个数中较大的一个，让这份示例的最低价格为零。重新执行前面的编译与运行命令，输出 3750、3700。

有意把 `order.count` 改成 `order.cout` 再只检查。编译器知道 Order 里根本没有 cout，所以可以指出这个拼写错误。但如果你把乘号错写成加号，程序仍然对两个数字运算并返回数字。类型检查可能满意，业务测试却会发现金额不对。

## 成功才有金额，失败应该返回什么

一种直观做法是把所有字段都写成可选。这样就允许「成功却没有金额」「失败缺少原因」的记录。把结果改为两种彼此可区分的结构更准确。在第二版程序后面追加下段。

```ts
type Result =
  | { ok: true; cents: number }
  | { ok: false; reason: string };

function display(result: Result): string {
  if (result.ok) {
    return result.cents + ' 分';
  }
  return result.reason;
}

console.log(display({ ok: true, cents: quote(b) }));
console.log(display({ ok: false, reason: '数量无效' }));
```

竖线表示两种可能。这里 ok 不是随意的真假类型，而是在第一种形状里一定为 true，在第二种里一定为 false。进到 if 分支，编译器知道只剩第一种可能，允许访问 cents。返回之后，走到下面的一定是另一种，允许访问 reason。根据控制流程逐渐缩小类型范围，叫**类型收窄**。预期多看到 3700 分和数量无效。

## 真正麻烦的输入来自程序外面

把下面代码单独保存在同目录的 `input.ts`。先看两条 JSON 的差别，3 外面有没有引号。

```ts
function readCount(value: unknown): number | null {
  if (typeof value !== 'number') return null;
  if (!Number.isSafeInteger(value) || value < 0) return null;
  return value;
}

for (const text of ['3', '"3"', '-1', '0']) {
  const value: unknown = JSON.parse(text);
  console.log(text, readCount(value));
}
```

编译命令把 first.ts 改成 input.ts，随后运行 `node first-out/input.js`。输入段都先是 JavaScript 字符串，因为 JSON 是以文字传来的。JSON.parse 解析后，第一项变成数字 3，第二项仍是文字 3，后两项是数字 −1 和 0。函数结果依次是 3、null、null、0。null 在这里是我们为「无效」选的信号。

unknown 表示还不知道这个值是什么。typeof 先看实际类型，`!==` 表示不严格相等。第一处判断不通过就提前返回。第二处的 `!` 是否定，`||` 表示或者。要求安全整数并且不小于零。这些 if 真正会保留在运行的 JS 中。写 `value as number` 只是告诉检查器你想把它当数字，无法在运行时把坏数据变好。

## 回到原项目，读懂一条难句

打开原来的 src/main.ts，找到 `function isOrder(obj: unknown): obj is Order`。最后的 `obj is Order` 是一个类型谓词。意思是「如果这个函数返回真，在相应分支可以把 obj 当作 Order」。这项承诺的可靠程度取决于你写的判断。`Record<string, unknown>` 描述按字符串键取得未知值的对象。文件先确认它有对象形状，再对读出的 price、count、discount 做实际检查。

执行 `npm test`。会分别通过 tsc 和 Babel 两条路径运行原例子。每条路径都应该对有效输入显示 3750 分，对错误类型显示格式错误。

<details>
<summary>迁移题　要求 discount 如果出现必须是 0 到总价之间的整数。只把 discount 的类型写成 number 行吗？</summary>

number 包括小数和负数，也不能独自表达与另两个字段的关系。先判断是否提供，再用实际条件检查它是安全整数、非负且不超过乘积。分别测试省略、0、恰好等于总价、大一分、负数、小数和文字。还需先确认单价、数量和乘积本身合法。

</details>

[TypeScript 常用类型](https://www.typescriptlang.org/docs/handbook/2/everyday-types.html)　·　[控制流程与类型谓词](https://www.typescriptlang.org/docs/handbook/2/narrowing.html)　·　[noEmit](https://www.typescriptlang.org/tsconfig/noEmit.html)

## 换个情况，自己判断

把真实接口返回的 unknown 直接断言成 Book 后，编译器不再提示。能保证 book.title 是字符串吗？

- **A**　能，因为 as 会把所有属性自动转成声明的类型
- **B**　能，因为服务器会读取客户端的 TypeScript 类型
- **C**　不能，仍需在运行时检查 title 的实际类型

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 类型断言告诉检查器你怎样看待值，实际网络内容没有因此改变。

**如果你选了 A**　转成 JavaScript 时这层类型语法会被移除，不会替你执行校验或转换。

**如果你选了 B**　普通 HTTP 请求没有把本地类型声明交给服务用于核对。

</details>

---

**继续动手**　[给订单金额加上静态检查和运行时边界](../practice/02-types/README.md)　·　[独立完成一道变式](../practice/02-types/README.md#try-f0110)

**原始资料**　[typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)

[← Deno](deno.md)　·　[专题目录](README.md)　·　[编译器与转译器 →](compilers.md)
