# Babel 把 TypeScript 变成 JavaScript 后，为什么仍会算错

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/02-types/README.md)　·　[独立练习](../practice/02-types/README.md#try-f0206)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[从本机地址到 HTTP 请求与 JSON 响应](basics/network.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)　·　[TypeScript 类型、联合、泛型与可选值](basics/types.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[编译器与转译器](compilers.md)　·　[TypeScript](typescript.md)

一份工程同时安装了 TypeScript 和 Babel。你运行 Babel，屏幕显示转换成功。再运行类型检查，却报告某个结果没有 cents 属性。要解释这个矛盾，先看工程交给每个工具的任务。Babel 是 JavaScript 编译工具链，能靠插件和预设识别、转换不同的语法。

## 从 package.json 的一条命令开始

在 `practice/02-types` 的练习副本中，用 Node.js 24 执行 `npm install --ignore-scripts`。打开 package.json 的 scripts，找到 babel 对应的实际命令。

```text
babel src --extensions .ts --out-dir out-babel
```

`npm run babel` 会按这行调用项目里的 Babel 命令行工具。src 是要读取的目录，--extensions .ts 指明本例要处理的后缀，--out-dir 指定输出目录。命令告诉工具「处理哪些文件」，babel.config.json 说明「怎么改写」。

```json
{
  "presets": [
    ["@babel/preset-env", {"targets":{"node":"12"}, "modules":"commonjs"}],
    "@babel/preset-typescript"
  ]
}
```

外面的花括号是一份配置对象。presets 是预设列表，预设把一批相关转换组合起来。内部的小数组把预设名和它的设置放在一起。preset-typescript 识别并去掉 TypeScript 类型语法。preset-env 根据目标决定要做哪些 JavaScript 语法转换。本例把语法目标设得较旧，方便看出 `??` 被改写。实际训练依然使用 Node.js 24，无需安装旧版 Node。modules 规定涉及模块转换时采用 CommonJS 表达。

## 先得到一份正确的基准

```sh
npm run check
npm run babel
node out-babel/main.js
```

第一步让 tsc 检查。第二步转换。第三步执行结果，应先出现「3750 分」再出现「格式错误」。打开生成文件搜 isOrder。类型标注没了，但验证输入是不是合法订单的判断还在。再搜 discount，找出原来看起来只有两个问号的地方经过了怎样的改写。

## 只改展示函数，不改输入

在 src/main.ts 的 display 函数里，把条件返回语句暂时替换成这一行。

```ts
return r.cents + ' 分';
```

r 有两种可能。成功对象里有 cents，失败对象里只有 reason。分别执行上面三条命令，第一条即使失败也单独试下两条。

1. tsc 读懂了 Result 的联合类型，指出失败那一支没有 cents。
2. 本例的 Babel 预设仍能把这段合法的语法转换成 JavaScript。它没有替你验证所有分支的属性是否存在。
3. 运行新结果时，成功输入照常显示 3750 分，失败输入却变成 undefined 分。不存在的属性读出 undefined，再和一段文字拼接，得到错误提示。

恢复为 `return r.ok ? r.cents + ' 分' : r.reason`，重跑 `npm test`。这个项目把多个步骤用 `&&` 连起来，前一个命令成功才继续。单独运行转换与执行整套检查会有不同保障。

<details>
<summary>独立题　把两个问号改写成两个竖线，再把默认折扣从 0 改到 50，传入明确的 0，怎样看出问题？</summary>

`0 ?? 50` 保留 0，`0 || 50` 会选 50。在这个例子中两者都是合法语法，类型也能接受。要用「明确无折扣」这条业务输入比较执行结果。转换和类型检查都不能替你决定 0 的业务含义。

</details>

[TypeScript 预设](https://babeljs.io/docs/babel-preset-typescript)　·　[目标环境预设](https://babeljs.io/docs/babel-preset-env)

## 换个情况，自己判断

Babel 只启用了处理 TypeScript 语法的预设。源代码写 const n: number = "2"，转换后还会出现怎样的情况？

- **A**　一定在这个类型错误处停止转换
- **B**　生成 const n = "2"
- **C**　必定生成 const n = 2

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 去掉类型标注不会把文字转换成数字。想发现这类不相符，还要单独做类型检查。

**如果你选了 A**　专门移除类型语法的转换过程一般不承担完整的 TypeScript 类型检查。

**如果你选了 C**　Babel 不会仅因为这个标注就替业务代码增加运行时数据转换。

</details>

---

**继续动手**　[给订单金额加上静态检查和运行时边界](../practice/02-types/README.md)　·　[独立完成一道变式](../practice/02-types/README.md#try-f0206)

**原始资料**　[babeljs.io](https://babeljs.io/docs/)

[← 编译器与转译器](compilers.md)　·　[专题目录](README.md)　·　[包管理器 →](package-manager.md)
