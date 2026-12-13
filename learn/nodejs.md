# Node.js 从运行一个脚本到读文件、提供一个网页接口

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/01-modules/README.md)　·　[独立练习](../practice/01-modules/README.md#try-f0107)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[Promise、then、await 和错误处理](basics/async.md)

**需要时回看**　[ES Modules](esm.md)　·　[JavaScript 运行时](js-runtime.md)

你已经会让浏览器执行 JavaScript。现在关掉浏览器，能不能让程序自己读订单文件、计算总价、等别人来查？Node.js 是在浏览器外运行 JavaScript 的运行时。除了语言本身，它还提供处理文件、网络和进程的接口。

## 先让终端成为输入端

准备 Node.js 24。在新目录里新建 `sum.mjs`。文件名后缀 .mjs 表示按 ES 模块读取。保存后打开终端，执行 `node sum.mjs 1250 3`。

```js
const [priceText, countText] = process.argv.slice(2);
console.log(typeof priceText, priceText);
const price = Number(priceText);
const count = Number(countText);
console.log('应付分数', price * count);
```

process 让程序访问自己运行时的信息。argv 是参数数组。这个启动方式下，前两项分别是解释器和脚本路径。slice(2) 从下标 2 开始取出余下部分，得到 `['1250', '3']`。等号左边的方括号按顺序把两项分别交给 priceText、countText。

即使在终端输入的是数字字符，程序最初拿到的也是字符串，第一行输出能看见 string。Number 尝试转换为数字。之后乘法得到 3750。试着不输入 3，缺失值会导致最后得到 NaN。这个极简程序只能演示输入，下面给它补上验证。

## 换成读一份真正的文件

进入本仓库 `practice/01-modules` 的副本。用编辑器打开 order.json，里面是 `{"price":1250,"count":3}`。在同目录创建 `read-order.mjs`。

```js
import { readFile } from 'node:fs/promises';
import { amount } from './amount.mjs';

const file = new URL('./order.json', import.meta.url);
const raw = await readFile(file, 'utf8');
const order = JSON.parse(raw);
const cents = amount(order.price, order.count);
console.log((cents / 100).toFixed(2) + ' 元');
```

执行 `node read-order.mjs`，预期 37.50 元。第一行从 Node 自带的文件系统模块取得返回 Promise 的读文件方法，不需要安装名叫 fs 的包。第二行从自己的代码取计算函数。`import.meta.url` 是当前模块自身的地址，new URL 用它定位旁边的订单文件。即使终端从不同位置启动，程序仍能按模块位置找文件。

`await readFile(file, 'utf8')` 等文件读完并按指定编码得到字符串。JSON.parse 把字符串还原成对象。点号读出两个属性，交给 amount。最后转换显示单位，再用 toFixed 保留两位。

打开 amount.mjs，重点看 `[price,count].every(n => Number.isSafeInteger(n) && n >= 0)`。数组中每一项都交给箭头函数，n 先后代表单价与数量。左边要求 n 是安全整数，右边要求非负，`&&` 表示两项都成立。every 要每个值都通过。外面的惊叹号取反，失败就用 throw 报错。把文件里的数字 3 换成 `"3"`，这次会明确拒绝。试完还原。

## 再让同样的计算回应一次 HTTP 请求

仍在同一副本，新建 `price-server.mjs`，输入完整代码。

```js
import { createServer } from 'node:http';
import { amount } from './amount.mjs';

const server = createServer((req, res) => {
  const url = new URL(req.url, 'http://127.0.0.1:8340');
  const raw = url.searchParams.get('count');
  if (url.pathname !== '/price') {
    res.writeHead(404);
    res.end('not found');
    return;
  }
  if (req.method !== 'GET' || !['0', '1', '2', '3'].includes(raw)) {
    res.writeHead(400);
    res.end('use GET with count 0 to 3');
    return;
  }
  const cents = amount(1250, Number(raw));
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ cents }));
});
server.listen(8340, '127.0.0.1', () => console.log('本机 8340 已就绪'));
```

执行 `node price-server.mjs`。看到已就绪后，浏览器访问 `http://127.0.0.1:8340/price?count=3`。会读到 `{"cents":3750}`。把 3 改成 9，得到 400 的提示。把路径改成 `/other`，得到 404。终端保持运行，结束时按 Ctrl+C。

从最后一行倒着读。listen 在回环地址的 8340 端口等待连接。createServer 接受的函数在每次请求时执行。req 是到来的请求，res 是用于送出回答的响应对象。URL 的 searchParams 按名字取出数量文字，includes 检查允许列表里有没有它。`||` 表示任一条件为真就走错误分支。writeHead 设置状态和头，end 结束响应，return 避免继续执行后面的成功路径。这里为演示限定只能用 0 到 3。

文件读写、网络输入和业务计算已分开。Node 可以在等待许多异步操作时继续处理其他工作，但同一个 JavaScript 执行线程上的长时间同步计算仍会让其他回调等待。

<details>
<summary>独立改写　为每次正确响应同时返回数量和总价，再检查输入缺失、0 和 2</summary>

把成功路径的对象改为 `{ count: Number(raw), cents }`。缺失时 get 取得 null，不在允许列表，返回 400。0 是允许的字符串，转换后应得到数量 0 和金额 0。2 应得到 2500 分。先确认这个小接口可用，再去 Node Web 框架专题比较路由写法。

</details>

[Node 文件 API](https://nodejs.org/api/fs.html)　·　[Node HTTP 服务器](https://nodejs.org/api/http.html)　·　[程序启动参数](https://nodejs.org/api/process.html#processargv)

## 换个情况，自己判断

用户在父目录执行 node tools/read.mjs。脚本用 fs.readFile("./books.json")，想读 tools 里面的同名文件却找不到。先查哪里？

- **A**　把读取改成同步调用就会自动找到
- **B**　当前工作目录与文件所在目录是否不同
- **C**　把文件扩展名一律改为 .js

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 字符串相对路径通常从进程工作目录解释。若资源跟模块放在一起，可按模块地址建立明确路径。

**如果你选了 A**　改变等待方式不会自动改变路径参照点。

**如果你选了 C**　文件缺失是定位问题，改后缀不说明原来的相对位置。

</details>

---

**继续动手**　[把同一段逻辑交给三个运行时与三种模块系统](../practice/01-modules/README.md)　·　[独立完成一道变式](../practice/01-modules/README.md#try-f0107)

**原始资料**　[nodejs.org](https://nodejs.org/en/learn/getting-started/differences-between-nodejs-and-the-browser)

[← AMD](amd.md)　·　[专题目录](README.md)　·　[Bun →](bun.md)
