# 包管理器怎样把一句 require 变成可调用的函数

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/03-packages/README.md)　·　[独立练习](../practice/03-packages/README.md#try-f0201)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[从本机地址到 HTTP 请求与 JSON 响应](basics/network.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[Node.js](nodejs.md)　·　[CommonJS](commonjs.md)

有一份订单要算 12.50 元乘 3，再减 0.05 元。团队决定用一个能按十进制处理价格的库 decimal.js。你只拿到了两份文本文件。明明没收到那套库的源码，为什么安装一次以后就能用了？

## 先认清五样东西

- **库**是一组别人已经实现、你可以调用的功能。decimal.js 在这里提供十进制计算。
- **包**是把可分发的文件和名称、版本、依赖等信息组织到一起的单位。
- **依赖**表示程序要使用另一个包。你的程序直接使用它，叫直接依赖。它还可能依赖别的包，那些对你而言是间接依赖。
- **注册表**是可以根据包名和版本查找发布信息、取得发布文件的服务。工具也可以从本地路径或其他来源取包。
- **包管理器**根据项目声明解析版本，取得相应文件，安排代码如何找到它们，并常常提供运行项目脚本的入口。npm、Yarn 和 pnpm 都能承担这些工作。

## 一个可以马上证实的过程

复制 `practice/03-packages` 到空的练习目录，确保里面只有 package.json、check.cjs 和说明文件。先读清单里这两项，下面只摘取相关部分。

```json
{
  "scripts": {"test":"node check.cjs"},
  "dependencies": {"decimal.js":"10.6.0"}
}
```

dependencies 把包名与要求的版本关联。scripts 把一个项目动作取名为 test。它实际启动 Node 去执行 check.cjs。这个名字并没有自动规定使用哪套测试框架。

先在干净副本中运行 `node check.cjs`。在没有其他上级依赖可用时通常会报找不到 decimal.js。接着运行 `npm install --ignore-scripts`。安装成功后再执行 `npm test`。结果应为 37.45。看看目录多出了什么。

| 文件或位置 | 回答哪个问题 |
| --- | --- |
| package.json | 项目声明需要什么、有哪些运行命令 |
| 锁文件，例如 package-lock.json | 这次解析出了哪些具体版本和相互关系 |
| 安装目录、缓存与加载映射 | 运行时去哪里实际取得文件 |

某个工具可能不创建传统 node_modules 文件夹，却使用专门的加载映射。只看目录长相还不能判断安装成功，试跑项目真正要调用的功能更加可靠。

## 现在能读懂 check.cjs 了吗

```js
const Decimal = require('decimal.js');
const due = new Decimal('12.50').times(3).minus('0.05');
console.log(due.toFixed(2));
```

require 根据包名加载已安装的代码，返回 Decimal。new 创建一个十进制数对象，价格用字符串交过去，明确提供原始十进制写法。点号后的 times(3) 算出 37.50，minus 再减 0.05，得到 37.45。每一步结果仍然提供继续计算的方法，叫链式调用。toFixed(2) 把结果写成两位小数的文字。

<details>
<summary>迁移题　已经下载仓库，清单和锁文件都在，程序仍说找不到包，先查什么？</summary>

先确认当前目录、项目指定的包管理器和版本，再看是否完成安装以及是否需要通过该工具启动进程。锁文件记录怎样还原依赖关系，通常并没有把所有可执行的包内容都直接放进去。

</details>

## 换个情况，自己判断

项目昨天能运行，今天只把 app.js 复制到空目录，第一次 require 一个外部包就报找不到模块。最先核对什么？

- **A**　把 require 的参数换成该包的中文简介
- **B**　只要把 app.js 名字换回昨天的时间就能恢复
- **C**　项目声明的依赖及当前目录能否解析到它们

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 程序里写明要加载的名字，还需要正确的工程环境把名字解析到实际安装的包。

**如果你选了 A**　加载依据是正确的模块标识与解析约定，简介不能定位安装内容。

**如果你选了 B**　文件名没有把缺少的依赖一起复制过来。

</details>

---

**继续动手**　[用 npm、Yarn 和 pnpm 重建同一棵依赖树](../practice/03-packages/README.md)　·　[独立完成一道变式](../practice/03-packages/README.md#try-f0201)

**原始资料**　[docs.npmjs.com](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/)

[← Babel](babel.md)　·　[专题目录](README.md)　·　[npm →](npm.md)
