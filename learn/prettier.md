# Prettier 怎么统一排版，怎样只检查不改文件

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/05-check/README.md)　·　[独立练习](../practice/05-check/README.md#try-f0607)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)

**需要时回看**　[前端代码质量](code-quality.md)

一位同学写单引号，另一位写双引号。合并时改了两行功能，却出现整页排版差异。Prettier 是代码格式化工具。它解析能识别的代码，根据自己的打印规则和项目配置重新排版。先用一个只有几十个字符的练习文件观察它会改什么。

## 做一个可以丢掉的小文件

用 Node.js 24 在 `practice/05-check` 的副本运行 `npm install --ignore-scripts`。新建 `tiny.cjs`，只写下面一行。

```js
function fee(n){return n*30}console.log(fee(2))
```

function 定义函数。参数 n 表示数量，return 交回总价。紧跟在函数结束花括号后的 console.log 调用它，并显示结果。运行 `node tiny.cjs` 应输出 60。现在观察三个不同动作。

```sh
npx prettier --check tiny.cjs
npx prettier tiny.cjs
npx prettier --write tiny.cjs
```

逐条运行。第一条检查是否符合预期排版，发现差异会给出提示和非零退出码，文件内容仍在。第二条把重新排好的内容打印出来，供你预览。第三条才直接改写这个文件。请只对自己的练习文件使用 --write。再次运行 --check 就应通过。

在本章默认设置下可以看到这样的排版。

```js
function fee(n) {
  return n * 30;
}
console.log(fee(2));
```

乘法两侧多了空格，函数内部缩进，语句末尾有分号。再用 Node 执行，结果仍应是 60。看清哪些只是书写习惯，不要把所有排版变化误当作业务修改。

## 明明每行看起来一样，为什么检查还失败

在 Windows 上有时会遇到这个现象。换行在文件中也用字符保存。LF 表示一种换行，CRLF 是另一种常见写法，编辑器中看起来可能完全一样。这个练习使用 Prettier 默认的 LF。若刚保存过文件就突然报告整份排版不同，观察编辑器状态栏的行尾模式，核对项目里的 .editorconfig 和 Prettier 配置。可以用刚才的 tiny.cjs 副本切换一次 CRLF，检查后再用 --write 恢复。不要为修一个练习批量改整个目录的行尾。

## 哪些事情它不会替你决定

把乘法改成 `n + 30`，保持已有格式。再次检查可能通过，但程序运行得到 32。要检查正确金额需要业务断言。若括号未配对导致语法无法解析，格式化工具也可能直接停止，先修复那处语法。

在团队工程里通常把格式化版本和配置跟项目一起管理，开发时按需写回，自动检查环境用 --check。若两个编辑器反复把同一行改来改去，核对是否使用同一个项目版本、配置、文件匹配范围，有没有另一个工具同时管相同的格式规则。

<details>
<summary>迁移题　运行 npm run format，文件没变化但命令退出失败。工具坏了吗？</summary>

先看本章的 scripts.format，实际是 `prettier --check amount.cjs`。命令只核对指定文件。若要写回，先确认目标路径并在副本执行 `npx prettier --write amount.cjs`，然后查看差异和测试。脚本取名 format 并不能推断它会不会改文件。

</details>

## 换个情况，自己判断

团队希望持续集成只报告未按规则排版的文件，不在检查时改它们。用什么方式？

- **A**　运行 prettier --check 及指定文件范围
- **B**　只执行一次程序计算测试
- **C**　运行 prettier --write 后不查看差异

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 检查模式可以用退出状态通知调用方有文件不符合规则。决定改写时再使用写入模式。

**如果你选了 B**　行为测试可以通过，文件仍然可能不符合统一格式。

**如果你选了 C**　写入模式会改变匹配文件，已经超出只报告的要求。

</details>

---

**继续动手**　[让四类检查各自发现一个问题](../practice/05-check/README.md)　·　[独立完成一道变式](../practice/05-check/README.md#try-f0607)

**原始资料**　[prettier.io](https://prettier.io/docs/cli)

[← ESLint](eslint.md)　·　[专题目录](README.md)　·　[前端测试 →](frontend-testing.md)
