# npm 从安装一份依赖到凭锁文件重新安装

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/03-packages/README.md)　·　[独立练习](../practice/03-packages/README.md#try-f0202)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)

**需要时回看**　[包管理器](package-manager.md)

先明确 npm 的两种工作。`npm install` 帮这个项目取得依赖，`npm test` 负责执行项目声明的测试脚本。只执行其中一个不能推断另一个已经完成。

## 从空副本开始

在本专题复制 `practice/03-packages` 到一个自己专用的新目录。安装本课采用的 Node.js 24 及 npm 11。用终端进入该目录，执行下列命令，逐行观察。

```sh
node --version
npm --version
npm install --ignore-scripts
npm ls decimal.js
npm test
```

前两行确认当前终端实际找到的工具。第三行从当前项目的 package.json 读到 decimal.js 10.6.0，安装依赖。--ignore-scripts 让安装阶段跳过包里声明的生命周期脚本，适合本例。有些包本来需要安装脚本完成构建，其他项目要按其说明处理。

`npm ls decimal.js` 列出这个包在依赖树中的位置和版本，可以核对确实是这个项目声明的依赖。最后一行查 scripts.test，执行 `node check.cjs`。看到 37.45 并且没有断言错误，说明这里要用的十进制库可以被找到并给出正确结果。

## 锁文件里该看什么

打开 package-lock.json，搜索 decimal.js。先看项目对它的版本要求，再找对应安装位置的具体版本。对常见注册表包还能看到来源和完整性信息。完整性摘要用来核对取回的内容是否与记录一致，并不能代替对代码来源和功能的审查。

为什么只有一个包、而且写死了版本，还要有锁文件？这个小实验故意减少了变化。真实项目中，直接依赖内部的其他依赖也可能使用版本范围。只写第一层往往不足以说明整棵依赖树如何解析。

## 做一次干净重建

只在刚才专用的练习副本执行。`npm ci` 会在安装前清理当前项目已有的 node_modules，不能把自己的手写文件存在里面。

```sh
npm ci --ignore-scripts
npm test
```

ci 要求已有合适的锁文件，清单和锁信息不一致时会失败，正常不会帮你改写两份声明。第二次测试仍应得到同样的结果。它适合自动检查或交付时按既定记录重建依赖。

现在只把副本中 package.json 的 10.6.0 改成 10.5.0，保存，不改锁，再执行同一个 ci。预期失败。先看提示中清单要求与锁定值的不同。恢复清单，重跑 ci 和测试。如果本来就是要升级或降级，就应有意识地运行安装更新两份文件，检查差异再验收。

<details>
<summary>独立题　怎样增加一个叫 price 的项目命令，而不增加任何库？</summary>

把 scripts 写成 `{"test":"node check.cjs","price":"node check.cjs"}`，保留外层其他字段。在同目录运行 `npm run price`。两个不同的命令名可以指向同一条实际命令。这里没有新增依赖，修改的是脚本入口。

</details>

[npm install](https://docs.npmjs.com/cli/v11/commands/npm-install)　·　[查看依赖树](https://docs.npmjs.com/cli/v11/commands/npm-ls)

## 换个情况，自己判断

只改了 package.json，把允许版本范围改到不再包含锁定版本。此时 npm ci 为什么可能直接退出？

- **A**　清单和锁文件不相符，需要检查并更新锁文件
- **B**　只要重新启动编辑器就能使两个文件一致
- **C**　ci 必须静默挑最新版本再改锁文件

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** ci 要按已有锁文件执行可复现安装。依赖范围不相容时应回到变更步骤处理。

**如果你选了 B**　编辑器重启不会自动消除声明范围和实际锁定值的差异。

**如果你选了 C**　它的用途是按已有约定重新安装，选择并写回新版本属于另一种工作。

</details>

---

**继续动手**　[用 npm、Yarn 和 pnpm 重建同一棵依赖树](../practice/03-packages/README.md)　·　[独立完成一道变式](../practice/03-packages/README.md#try-f0202)

**原始资料**　[docs.npmjs.com](https://docs.npmjs.com/cli/v11/commands/npm-ci/)

[← 包管理器](package-manager.md)　·　[专题目录](README.md)　·　[Yarn →](yarn.md)
