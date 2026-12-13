# 02　给订单金额加上静态检查和运行时边界

[← 上一章](../01-modules/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-02)　·　[下一章 →](../03-packages/README.md)

**验收目标**　故意写错一个联合类型分支，观察两种工具的差异，再让不可信的 JSON 在边界处被拒绝。

**实测**　TypeScript 5.9、Babel 7、Node.js 24。两份构建产物分别执行

<details>
<summary>本章文件 · 4 份</summary>

- [babel.config.json](babel.config.json)
- [package.json](package.json)
- [src/main.ts](src/main.ts)
- [tsconfig.json](tsconfig.json)

</details>

## TypeScript 让哪些错误提前暴露

<a id="learn-f0110"></a>

**先读懂这一步**　[TypeScript](../../learn/typescript.md)

<details>
<summary>先修回顾与原始资料 · TypeScript</summary>

**TypeScript（JavaScript 的类型超集）**　TypeScript 在 JavaScript 之上加入静态类型检查和类型推断。编译成 JavaScript 时，多数纯类型信息会被擦除。

[typescriptlang.org](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)　·　[独立练习](#try-f0110)

</details>

在本章目录运行 `npm install --ignore-scripts` 和 `npm test`。终端先执行检查，两条构建路径都应输出 `3750 分` 和 `格式错误`。第二个输入把数字 3 写成字符串，不能依赖 JavaScript 的隐式转换替用户决定数据含义。

**[src/main.ts](src/main.ts)**

```ts
type Result = { ok:true; cents:number } | { ok:false; reason:string };
type Order = { price:number; count:number; discount?:number };

function isOrder(obj:unknown): obj is Order {
  if (!obj || typeof obj!=='object') return false;
  const a=obj as Record<string,unknown>;
  const valid=(n:unknown):n is number=>typeof n==='number' && Number.isSafeInteger(n) && n>=0;
  return valid(a.price) && valid(a.count) &&
    (a.discount===undefined || valid(a.discount));
}
function checkout(value:unknown):Result {
  if (!isOrder(value)) return { ok:false,reason:'格式错误' };
  const total=value.price*value.count;
  if(!Number.isSafeInteger(total)) return {ok:false,reason:'超出范围'};
  return { ok:true,cents:Math.max(0,total-(value.discount??0)) };
}
function display(r:Result):string {
  return r.ok ? r.cents+' 分' : r.reason;
}
for (const text of ['{"price":1250,"count":3}','{"price":1250,"count":"3"}']) {
  const input:unknown=JSON.parse(text);
  console.log(display(checkout(input)));
}
```

读代码时关注三条边界。`Order` 声明折扣字段可以缺省。`Result` 是以 ok 区分的联合类型。检查 ok 之后才允许在成功分支访问 cents。`unknown` 提醒程序先验证外部值。isOrder 的类型谓词告诉编译器，当它返回 true 后能把参数视为 Order。这个承诺要靠函数里的真实检查保证。`as Record<string,unknown>` 只是帮助访问属性，不能替代判断。

把 display 改为 `return r.cents + ' 分'`，运行 `npm run check`。应在可能失败的分支上看到属性不存在的类型错误。恢复后，把输入改成 `{"price":500,"count":2,"discount":0}`，输出 1000 分。空值合并只在 null 或 undefined 时取默认值，不会丢掉合法的数字零。

## 编译、转译和类型检查分别观察什么

<a id="learn-f0205"></a><a id="learn-f0206"></a>

**先读懂这一步**　[编译器与转译器](../../learn/compilers.md)　·　[Babel](../../learn/babel.md)

<details>
<summary>先修回顾与原始资料 · 编译器与转译器 / Babel</summary>

**编译器与转译器（Compiler / Transpiler）**　编译器把源程序转换为目标形式。前端常把从一种源码语法转换到另一种源码语法称作转译，类型检查可以独立执行。

[typescriptlang.org](https://www.typescriptlang.org/docs/handbook/compiler-options.html)　·　[独立练习](#try-f0205)

**Babel**　Babel 用插件和预设把现代 JavaScript 语法转换成目标环境能理解的形式，也可转换 JSX 等语法扩展。

[babeljs.io](https://babeljs.io/docs/)　·　[独立练习](#try-f0206)

</details>

**[tsconfig.json](tsconfig.json)**

```json
{
  "compilerOptions":{
    "strict":true, "target":"ES2020", "module":"CommonJS",
    "noEmitOnError":true, "rootDir":"src", "outDir":"out-ts"
  },
  "include":["src/**/*.ts"]
}
```
**[babel.config.json](babel.config.json)**

```json
{
  "presets":[
    ["@babel/preset-env",{"targets":{"node":"12"},"modules":"commonjs"}],
    "@babel/preset-typescript"
  ]
}
```

同一份 TypeScript 源码可以交给不同程序处理。看清产物比背概念可靠。

| 命令 | 输入到输出 | 怎样核对 |
| --- | --- | --- |
| `npm run check` | tsc 读取配置并分析类型 | 不产生新 JS，错误能阻止后续步骤 |
| `npm run compile` | tsc 输出 CommonJS，放在 out-ts | 打开 main.js，类型定义消失，目标为 ES2020 |
| `npm run babel` | Babel 按预设转换，放在 out-babel | 类型被移除，较旧目标需要的空值合并语法被改写 |
| `node out-babel/main.js` | 在实际宿主执行 | 非法输入仍靠 isOrder 才会被拒绝 |

Babel 的 TypeScript 预设主要移除类型。保留刚才的错误分支，单跑 Babel 仍可能得到 JS，此时无效数据可能显示 undefined 分。项目中把类型检查作为单独的必经步骤。示例用较旧语法目标便于观察转换差异，运行环境仍选维护中的 Node。转换语法不会自动补齐所有缺失的平台 API。旧输出目录里还可能有上次成功的文件，验收要同时看退出码与实际产物。

## 变式

添加一个 `currency` 字段，只允许 CNY 和 USD。给三种输入编写断言，分别是合法币种、非法币种、缺少币种。成功结果也必须携带币种，不能直接把两种金额相加。

<details>
<summary>对照要点</summary>

定义 `type Currency = 'CNY' | 'USD'`，给 Order 与 Result 的成功分支增加 currency。在 isOrder 中显式比较两个字符串。checkout 返回 `currency:value.currency`，display 根据币种选择显示方式。先运行 `npm run check` 找出忘记传递的字段，再把三条 JSON 输入交给两套产物。两种非法输入都应走失败分支。只有类型声明而没有检查时，实际解析到的错误值仍能进入运行逻辑。

</details>

[联合类型与缩小范围](https://www.typescriptlang.org/docs/handbook/2/narrowing.html) · [noEmitOnError](https://www.typescriptlang.org/tsconfig/noEmitOnError.html) · [Babel TypeScript](https://babeljs.io/docs/babel-preset-typescript) · [环境预设](https://babeljs.io/docs/babel-preset-env)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0110"></a>

### TypeScript（JavaScript 的类型超集）

给 Order 添加可选 discount，测试缺失、零、负数和字符串四类输入。只改类型声明够吗？

<details>
<summary>核对做法与结果</summary>

把 JSON 边界保持为 unknown，同时更新 isOrder 的运行时检查。缺失或零不减价，负数和字符串被拒。用 ok 判别 Result，只有成功分支能直接读 cents。

[回看讲解](#learn-f0110)

</details>

<a id="try-f0205"></a>

### 编译器与转译器（Compiler / Transpiler）

在错误分支强行读 r.cents，把类型检查、生成 JS、执行 JS 作为三条独立命令运行。

<details>
<summary>核对做法与结果</summary>

记录每条命令的退出码与本轮输出文件。类型检查能指出不安全读取，语法转换成功也可能在运行时得到 undefined。先确认本次文件确实重新生成。

[回看讲解](#learn-f0205)

</details>

<a id="try-f0206"></a>

### Babel

让 Babel 处理同一份含 TypeScript 类型错误但语法合法的文件，查看输出保留了什么。

<details>
<summary>核对做法与结果</summary>

检查配置中处理 TS 的预设。输出不包含类型标注，业务分支仍在。单独运行 tsc 的检查步骤，并测试两个输入，才能同时发现类型使用错误和缺失的运行时校验。

[回看讲解](#learn-f0206)

</details>

---

[← 上一章](../01-modules/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-02)　·　[下一章 →](../03-packages/README.md)
