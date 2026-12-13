# 01　把同一段逻辑交给三个运行时与三种模块系统

[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-01)　·　[下一章 →](../02-types/README.md)

**验收目标**　在不同宿主中调用金额函数，区分模块加载、运行时权限与页面操作，定位一次加载失败。

**实测**　Node.js 24、Bun 1、Deno 2、Chrome 和 RequireJS 2

<details>
<summary>本章文件 · 11 份</summary>

- [amount-amd.js](amount-amd.js)
- [amount.cjs](amount.cjs)
- [amount.mjs](amount.mjs)
- [amount.test.js](amount.test.js)
- [deno-read.mjs](deno-read.mjs)
- [index.html](index.html)
- [order.json](order.json)
- [package.json](package.json)
- [run.cjs](run.cjs)
- [run.mjs](run.mjs)
- [serve.py](serve.py)

</details>

## 工程化从一个可复核的行为开始

<a id="learn-f0101"></a><a id="learn-f0102"></a><a id="learn-f0106"></a>

**先读懂这一步**　[前端工程化](../../learn/frontend-engineering.md)　·　[前端模块化](../../learn/modularity.md)　·　[JavaScript 运行时](../../learn/js-runtime.md)

<details>
<summary>先修回顾与原始资料 · 前端工程化 / 前端模块化 / JavaScript 运行时</summary>

**前端工程化**　把依赖安装、源代码转换、校验、测试和交付固定为可重复的步骤。每一步都要明确输入、产物和失败条件。

[MDN](https://developer.mozilla.org/en-US/docs/Learn_web_development/Extensions/Client-side_tools/Overview)　·　[独立练习](#try-f0101)

**前端模块化**　把程序按职责拆分，模块只导出外部需要的接口。导入关系构成依赖图，决定哪些代码需要一起加载。

[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Guide/Modules)　·　[独立练习](#try-f0102)

**JavaScript 运行时（Runtime）**　运行时把执行语言的引擎和宿主提供的能力组合在一起。语言规定表达式如何求值，宿主决定哪些外部资源可用。

[MDN](https://developer.mozilla.org/en-US/docs/Web/JavaScript/Reference/Execution_model)　·　[独立练习](#try-f0106)

</details>

先约定输入是单价分和整数数量，输出也是分。12.50 元的书买 3 本，结果应为 3750 分。0 本得到 0。负数和非整数应被拒绝。一个文件负责计算，另一个文件负责把结果写到终端或页面。这样才能在没有浏览器的环境中测试，不会因为找不到按钮而跳过计算测试。

**[amount.mjs](amount.mjs)**

```js
export function amount(price, count) {
  if (![price,count].every(n=>Number.isSafeInteger(n)&&n>=0))
    throw new TypeError('expected non-negative integers');
  const cents=price*count;
  if (!Number.isSafeInteger(cents)) throw new RangeError('overflow');
  return cents;
}
```

第一轮完全不依赖第三方库。安装 Node.js 24，在当前目录执行 `node run.mjs`。预期打印 `cents 3750` 和 `document undefined`。随后执行 `node run.cjs`，数值应相同。输入数据、模块入口、测试、生产构建、结果验收都是可以复现的步骤，接下来的章节逐步补齐。

## ESM、CommonJS 与 AMD 在哪一步解析依赖

<a id="learn-f0103"></a><a id="learn-f0104"></a><a id="learn-f0105"></a>

**先读懂这一步**　[ES Modules](../../learn/esm.md)　·　[CommonJS](../../learn/commonjs.md)　·　[AMD](../../learn/amd.md)

<details>
<summary>先修回顾与原始资料 · ES Modules / CommonJS / AMD</summary>

**ES Modules（ESM）**　ES 标准模块用 `export` 声明接口，用静态 `import` 建立可分析的依赖关系。导入方读取的是导出方维护的实时绑定。

[nodejs.org](https://nodejs.org/api/esm.html)　·　[独立练习](#try-f0103)

**CommonJS（CJS）**　Node.js 的传统模块机制用 `require()` 同步取得模块导出值。每个文件有私有作用域，首次加载后通常按解析后的文件名缓存。

[nodejs.org](https://nodejs.org/api/modules.html)　·　[独立练习](#try-f0104)

**AMD（Asynchronous Module Definition）**　AMD 用依赖列表和工厂函数描述模块。RequireJS 等加载器可以异步取得浏览器端脚本，等依赖就绪再调用工厂函数。

[requirejs.org](https://requirejs.org/docs/whyamd.html)　·　[独立练习](#try-f0105)

</details>

**[run.mjs](run.mjs)**

```js
import { amount } from './amount.mjs';
console.log('cents',amount(1250,3));
console.log('document',typeof document);
```
**[amount.cjs](amount.cjs)**

```js
function amount(price,count){
  if (![price,count].every(n=>Number.isSafeInteger(n)&&n>=0)) throw TypeError('invalid');
  const cents=price*count;
  if(!Number.isSafeInteger(cents))throw RangeError('overflow');
  return cents;
}
module.exports={amount};
```
**[run.cjs](run.cjs)**

```js
const {amount}=require('./amount.cjs');
console.log('cents',amount(1250,3));
```

ESM 的静态 import 描述依赖，导入名与导出名对应。浏览器使用 `type="module"`，Node 用明确的 .mjs 扩展名，或让 package.json 的 type 指定普通 .js 用哪种语义。这里对本地相对路径保留扩展名。`import()` 是按需加载的表达式，返回 Promise。

CommonJS 用 require 取得模块导出，模块执行结果通常按解析后的文件标识缓存。`exports.amount = amount` 改的是导出对象上的属性。单独给局部变量 exports 重新赋值不会替换 module.exports。把 amount.cjs 的导出改为 `exports = {amount}` 再运行，解构得到的 amount 不可调用。恢复后继续。

**[amount-amd.js](amount-amd.js)**

```js
define([], function(){
  return { amount(price,count){
    if (![price,count].every(n=>Number.isSafeInteger(n)&&n>=0)) throw TypeError('invalid');
    const cents=price*count;
    if(!Number.isSafeInteger(cents))throw RangeError('overflow');
    return cents;
  }};
});
```
**[index.html](index.html)**

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8"><title>模块对照</title>
<p id="esm">等待 ES Module</p><p id="amd">等待 AMD</p>
<script type="module">
  import {amount} from './amount.mjs';
  document.querySelector('#esm').textContent='ESM '+amount(1250,3);
</script>
<script src="node_modules/requirejs/require.js"></script>
<script>
  require(['amount-amd'], function (mod){
    document.querySelector('#amd').textContent='AMD '+mod.amount(1250,3);
  });
</script></html>
```

AMD 面向异步加载。define 用依赖列表和工厂函数描述一个模块，require 让加载器取齐依赖后再执行回调。本例的 require 来自 RequireJS。按下面的顺序打开 `http://127.0.0.1:8341/`，两行应分别显示 ESM 3750 和 AMD 3750。

```sh
npm install --ignore-scripts
python serve.py
```

[本地静态服务](serve.py) 明确把 .mjs 和 .js 作为 text/javascript 提供。在部分 Windows 主机，默认静态服务器会把 .mjs 标成 text/plain。此时网络请求虽然得到 200，浏览器仍会拒绝执行 ES 模块，只有第二行 AMD 出现结果。检查响应的 Content-Type 即可定位。

如果只有第一行有值，先在 Network 看 require.js 与 amount-amd.js 是否 200。如果直接双击本地文件，浏览器可能拒绝加载跨文件模块。调试时分别检查入口声明、模块解析、导出形状和运行时 API。

## 同一份 ESM，在三个运行时多走一步

<a id="learn-f0107"></a><a id="learn-f0108"></a><a id="learn-f0109"></a>

**先读懂这一步**　[Node.js](../../learn/nodejs.md)　·　[Bun](../../learn/bun.md)　·　[Deno](../../learn/deno.md)

<details>
<summary>先修回顾与原始资料 · Node.js / Bun / Deno</summary>

**Node.js**　Node.js 让 JavaScript 在浏览器之外运行，提供文件系统、网络和进程等接口，常用于服务端程序和前端构建脚本。

[nodejs.org](https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser)　·　[独立练习](#try-f0107)

**Bun**　Bun 将 JavaScript 运行时、依赖安装、测试和打包工具放进同一套命令，也能直接运行包含 TypeScript 语法的文件。

[bun.sh](https://bun.sh/docs/runtime)　·　[独立练习](#try-f0108)

**Deno**　Deno 为文件、网络等敏感操作设置权限边界。脚本可使用标准 Web API，读取本地数据等操作则需要相应授权。

[docs.deno.com](https://docs.deno.com/runtime/fundamentals/security/)　·　[独立练习](#try-f0109)

</details>

三个工具独立安装即可。先看 `node --version`、`bun --version` 和 `deno --version`，项目仅需相应运行时，命令在本章目录执行。

- **Node.js**　`node run.mjs` 执行入口。运行 `node --input-type=module -e "import {amount} from './amount.mjs'; console.log(amount(1250,0))"`，验证零数量为 0。这里使用语言和 Node 模块加载器，进程没有浏览器 DOM。
- **Bun**　`bun run.mjs` 使用同一个模块。再运行 `bun test amount.test.js`。测试文件由 Bun 内置测试运行器加载，断言正常值与异常路径，预期两项通过。将预期金额改成 3700 后再运行，定位实际和期望值的差异。
- **Deno**　`deno run run.mjs` 可以完成纯计算。改用下面读取订单的程序时，`deno run --no-prompt deno-read.mjs` 应因缺少文件读取权限而停止。只授予这一份文件的读取权限，`deno run --allow-read=./order.json deno-read.mjs` 应输出 3750。程序加载自己的模块与主动读取业务文件是两种操作。

**[amount.test.js](amount.test.js)**

```js
import {test,expect} from 'bun:test';
import {amount} from './amount.mjs';
test('计算三本图书的金额',()=>expect(amount(1250,3)).toBe(3750));
test('拒绝负数量',()=>expect(()=>amount(1250,-1)).toThrow(TypeError));
```
**[deno-read.mjs](deno-read.mjs)**

```js
const txt=await Deno.readTextFile(new URL('./order.json',import.meta.url));
const {price,count}=JSON.parse(txt);
const {amount}=await import('./amount.mjs');
console.log(amount(price,count));
```

## 独立改写

在 ESM 中增加折扣函数。输入金额和百分比，规则是 0 至 100 的整数折扣百分比，最后四舍五入到分。使 3750 分打九折得到 3375 分，且 101% 报错。用 Bun 添加两条断言，再让页面调用它。

<details>
<summary>核对</summary>

可增加 `export function after(cents, off) { if (!Number.isInteger(off) || off < 0 || off > 100) throw RangeError(); return Math.round(amount(cents,100-off)/100); }`。测试 `after(3750,10)` 与 `() => after(3750,101)`。把函数导入页面并写到已有节点。若脚本能在终端工作，但网页报导入名不存在，先核对页面实际下载的模块和导出名。

</details>

[Node ESM](https://nodejs.org/api/esm.html) · [CommonJS](https://nodejs.org/api/modules.html) · [RequireJS](https://requirejs.org/docs/api.html) · [Bun 运行时](https://bun.sh/docs/runtime) · [Deno 权限](https://docs.deno.com/runtime/fundamentals/security/)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0101"></a>

### 前端工程化

交给同学一个空目录和一份金额规则。列出他从检出到判断成功必须能复现的操作。

<details>
<summary>核对做法与结果</summary>

写明运行时与包管理器版本、安装方式、入口、检查命令和样本 1250 × 3 = 3750 分。在全新副本验证，声明的依赖缺失时要明确失败，不能依赖开发机的全局包。

[回看讲解](#learn-f0101)

</details>

<a id="try-f0102"></a>

### 前端模块化

把金额函数、读取订单、格式化输出拆成三个文件，要求同一函数能在终端和网页中使用。

<details>
<summary>核对做法与结果</summary>

金额模块只接受参数并返回整数分，不能访问 document、文件或网络。两个入口分别取数和展示。给金额模块单独喂零数量与负单价，不启动页面也能测试。

[回看讲解](#learn-f0102)

</details>

<a id="try-f0106"></a>

### JavaScript 运行时（Runtime）

在浏览器、Node、Bun、Deno 分别检查 typeof document、typeof fetch，再调用纯金额函数。

<details>
<summary>核对做法与结果</summary>

把语言内建能力和宿主提供的全局对象分列记录。浏览器网页能用 document，命令行运行时不应默认有页面 DOM。支持 fetch 也不意味着具备其他浏览器 API。

[回看讲解](#learn-f0106)

</details>

<a id="try-f0103"></a>

### ES Modules（ESM）

把 amount.mjs 中的导出改为默认导出，暂时保留原有具名导入。预测入口哪一步会失败。

<details>
<summary>核对做法与结果</summary>

静态导入的名称在模块链接时就需匹配。改用 `import amount from './amount.mjs'` 或恢复具名导出。在模块环境重跑，确认仍产生 3750。

[回看讲解](#learn-f0103)

</details>

<a id="try-f0104"></a>

### CommonJS（CJS）

在 amount.cjs 里先只改为 `exports = {amount}`，看看 require 拿到什么，再修复。

<details>
<summary>核对做法与结果</summary>

重新给局部 exports 赋值不会更新已经引用的 module.exports。使用 `module.exports = {amount}` 或给仍关联的 exports 添加属性，用解构取得函数，再调用并断言数值。

[回看讲解](#learn-f0104)

</details>

<a id="try-f0105"></a>

### AMD（Asynchronous Module Definition）

给 AMD 页面加一个格式化依赖，先故意对调工厂函数形参，再找出错误。

<details>
<summary>核对做法与结果</summary>

依赖数组顺序对应工厂函数参数位置。把计算与格式化分成两个模块，确认加载器能解析路径，金额先算成 3750 再展示为 37.50。检查控制台和网络面板定位载入或调用错误。

[回看讲解](#learn-f0105)

</details>

<a id="try-f0107"></a>

### Node.js

不用服务器，让 Node 单独执行 ESM 和 CommonJS 两个入口，补上数量为零的调用。

<details>
<summary>核对做法与结果</summary>

用 node 执行 .mjs、.cjs，核对正常值 3750 和零值 0。定位加载问题时先检查文件后缀、最近的 package.json 类型、相对路径和导出方式。

[回看讲解](#learn-f0107)

</details>

<a id="try-f0108"></a>

### Bun

在 Bun 的测试文件里加入乘积超过安全整数范围的断言，并与普通脚本输出对照。

<details>
<summary>核对做法与结果</summary>

使用 bun test 调用测试，把 `amount(Number.MAX_SAFE_INTEGER,2)` 放在函数内传给抛错断言，预期 RangeError。另用 bun 运行入口，证明测试通过和脚本可执行两件事。

[回看讲解](#learn-f0108)

</details>

<a id="try-f0109"></a>

### Deno

比较 Deno 运行纯计算入口与读取 order.json 的入口所需权限。

<details>
<summary>核对做法与结果</summary>

纯计算不需要读取订单文件的权限。禁止交互提示时用 `deno run --no-prompt deno-read.mjs` 观察拒绝，再只授予 `--allow-read=./order.json`。结果应与同一订单的纯函数调用一致。

[回看讲解](#learn-f0109)

</details>

---

[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-01)　·　[下一章 →](../02-types/README.md)
