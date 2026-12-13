# 编译器和转译器怎样处理一行 TypeScript

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/02-types/README.md)　·　[独立练习](../practice/02-types/README.md#try-f0205)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[TypeScript 类型、联合、泛型与可选值](basics/types.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[Node.js、npm、模块和 import](basics/modules.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)

**需要时回看**　[TypeScript](typescript.md)　·　[JavaScript 运行时](js-runtime.md)

浏览器拿到文件，必须能理解其中的语言。你写的 TypeScript 可能带有类型标注，目标环境认识普通 JavaScript。编译器读取源程序、分析并输出另一种形式。把一种高级语言或语法版本转成另一种相近的高级语言或版本时，工程里也常用「转译」来描述。两类说法可以重叠。

## 先手工做一次转换

```ts
function cut(discount?: number): number {
  return discount ?? 0;
}
```

这个函数接收一个可选数字。省略参数时 discount 为 undefined，返回 0。先只去掉类型部分，得到现代 JavaScript。

```js
function cut(discount) {
  return discount ?? 0;
}
```

假设目标 JavaScript 环境还不理解空值合并运算符 `??`，可以进一步表达成旧一些的写法。下面是帮助理解的等价逻辑，真实工具可能使用临时变量或不同排版。

```js
function cut(discount) {
  return discount !== null && discount !== undefined ? discount : 0;
}
```

拆开比较式。`!==` 表示严格不相等，`&&` 要求两边都为真。discount 既不是 null 也不是 undefined 时，问号后选它自己，否则选最后的 0。若把默认值改成 5 并传入 0，仍应保留 0。直接换成 `discount || 5` 就会错误返回 5，这表明语法转换必须保留原语义。

## 工具内部为什么不只做字符串替换

想象另一个文件里有一段提示字符串 `'折扣用 ?? 处理'`。如果盲目替换问号，会把用户看到的文字也改坏。典型编译器先读出有意义的符号，按语法建成树形结构，用节点区分函数、参数、文字和运算。这样的结构常称为抽象语法树（AST）。随后工具可在相应节点做分析或改写，最后生成目标代码。某些工具还会做独立的类型检查或优化。

## 让同一份源码接受三种处理

在 `practice/02-types` 运行 `npm install --ignore-scripts`。三条命令都在 package.json 所在目录执行。

| 命令 | 实际让谁做事 | 去哪里看结果 |
| --- | --- | --- |
| `npm run check` | tsc 加 --noEmit 分析类型 | 终端提示和退出状态 |
| `npm run compile` | tsc 按 tsconfig.json 输出 JS | out-ts/main.js |
| `npm run babel` | Babel 按预设转换源码 | out-babel/main.js |

对照两份文件查找 `type Order`、`isOrder` 和 `??`。类型别名应消失，真正的输入校验函数仍在。两套工具的目标设置不同，空值处理的写法可以不同。执行各自的 JS 确认同一组订单的行为一致。

<details>
<summary>迁移题　构建没有报错，旧设备运行时却提示某个新 API 不存在，为什么？</summary>

改写语法和提供运行环境缺少的 API 是两件事。工具可以把一种语法转成旧形式，但若程序调用了宿主没有的功能，还要确认目标环境支持、提供合适的兼容实现，或调整需求。测试应覆盖实际目标环境。

</details>

[TypeScript 编译与输出的基本概念](https://www.typescriptlang.org/docs/handbook/2/basic-types.html)

## 换个情况，自己判断

工具接收含类型注解的 .ts 文件，输出没有类型注解、可以继续交给其他工具的 .js 文件。只观察这次输入和输出，证明了什么？

- **A**　已把一种源代码表示转换成另一种
- **B**　已经把所有依赖合成了一个文件
- **C**　应用的所有业务计算已通过测试

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 这是源到源的转换。是否做类型检查、打包或执行，要另看工具实际启用的功能。

**如果你选了 B**　即使只有一个输出，它里面仍可能保留 import，不能由后缀判断打包结果。

**如果你选了 C**　产生 JavaScript 没有提供任何真实输入与预期输出的比较。

</details>

---

**继续动手**　[给订单金额加上静态检查和运行时边界](../practice/02-types/README.md)　·　[独立完成一道变式](../practice/02-types/README.md#try-f0205)

**原始资料**　[typescriptlang.org](https://www.typescriptlang.org/docs/handbook/compiler-options.html)

[← TypeScript](typescript.md)　·　[专题目录](README.md)　·　[Babel →](babel.md)
