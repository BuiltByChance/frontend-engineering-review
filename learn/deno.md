# Deno 为什么能算出金额，却不能直接读取订单文件

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-modules/README.md)　·　[独立练习](../practice/01-modules/README.md#try-f0109)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)　·　[Promise、then、await 和错误处理](basics/async.md)

**需要时回看**　[JavaScript 运行时](js-runtime.md)　·　[ES Modules](esm.md)

程序从两个地方得到输入。一次把数字写在代码里，另一次打开旁边的 order.json。它们做的是同一个乘法，却对环境有不同要求。Deno 是可以执行 JavaScript 和 TypeScript 的运行时，默认限制程序访问文件、网络等系统资源。用一次具体的读取看这个区别。

## 先确认脚本能执行

按 [Deno 的安装说明](https://docs.deno.com/runtime/getting_started/installation/) 准备 Deno 2。进入 `practice/01-modules`，在终端运行 `deno --version`，接着运行 `deno run run.mjs`。这里 run 是命令，run.mjs 才是脚本名。它从本地模块引入函数，直接使用 1250 和 3，应看到 3750。

## 现在让输入来自一个文件

打开 order.json，先确认里面确实有 price 和 count 两个数字。再打开 deno-read.mjs。以下只是把同一段程序分开展示。

```js
const file = new URL('./order.json', import.meta.url);
const txt = await Deno.readTextFile(file);
const { price, count } = JSON.parse(txt);
const { amount } = await import('./amount.mjs');
console.log(amount(price, count));
```

第一行算地址，暂时还没读文件。import.meta.url 是当前模块地址，`./` 表示从同一目录开始。第二行通过 Deno 提供的 readTextFile 读取文字。await 等待完成。第三行把 JSON 文字转成对象，再按名字一次取出两个字段。第四行动态加载金额模块，取出其中的 amount。最后才做乘法。

## 只变一个访问条件

```sh
deno run --no-prompt deno-read.mjs
deno run --allow-read=./order.json deno-read.mjs
```

请分开运行。第一行的 --no-prompt 禁止在终端临时询问授权。在没有其他授权的普通环境中，程序尝试主动读取订单文件时应报告缺少所需读取权限。看到这条错误，说明程序已执行到访问文件这一步，不能据此判定 JSON 内容写错。

第二行只给出本次读取 order.json 所需的权限。此时应输出 3750。注意命令里的相对授权路径根据当前工作目录解释，示例程序中的文件位置按模块地址计算，所以应在本章目录打开终端。

Deno 对加载程序依赖和运行中读取业务文件有各自的处理规则。能正常载入本地入口和导入模块，并不能推导出任意数据文件都可以读。实际上线前逐项列出文件、网络和环境变量需求，避免为了消除一条错误就把全部权限都打开。

<details>
<summary>迁移题　已经授予读取文件权限，却得到 JSON 解析错误，先查什么？</summary>

这时程序至少走到了有字符串可供解析的阶段。核对文件路径和实际内容，检查是否有多余逗号、单引号或半截文件。若 JSON 合法但 count 是带引号的文字，错误又会后移到 amount 的参数检查。权限、格式与字段三层应分别排查。

</details>

[Deno run 命令行选项](https://docs.deno.com/runtime/reference/cli/run/)

## 换个情况，自己判断

Deno 的脚本能计算价格，但默认权限下读本机 order.json 报权限错误。只需要这个练习文件，应怎样处理？

- **A**　检查路径并仅授予这个文件的读取权限
- **B**　给 JSON 文件再加一层花括号
- **C**　给脚本全部网络和文件写入权限

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 算术不访问磁盘。读文件需要运行时允许相应资源操作，范围可以限制到练习输入。

**如果你选了 B**　读取阶段已经被阻止，程序还没有进入 JSON 解析。

**如果你选了 C**　题目只缺一次读取，扩大到无关权限增加风险且没解释原因。

</details>

---

**继续动手**　[把同一段逻辑交给三个运行时与三种模块系统](../practice/01-modules/README.md)　·　[独立完成一道变式](../practice/01-modules/README.md#try-f0109)

**原始资料**　[docs.deno.com](https://docs.deno.com/runtime/fundamentals/security/)

[← Bun](bun.md)　·　[专题目录](README.md)　·　[TypeScript →](typescript.md)
