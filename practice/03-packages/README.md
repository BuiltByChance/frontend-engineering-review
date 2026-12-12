# 03　用 npm、Yarn 和 pnpm 重建同一棵依赖树

[← 上一章](../02-types/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-03)　·　[下一章 →](../04-build/README.md)

**验收目标**　从零产生锁文件，按锁重建，并能解释为什么同一个 require 在某个终端找不到包。

**实测**　npm 11、Yarn 4、pnpm 10，各在独立目录安装并执行相同断言

## 先弄清三份东西

<a id="learn-f0201"></a>

<details>
<summary>先修回顾与原始资料 · 包管理器</summary>

**包管理器（Package Manager）**　包管理器解析版本范围，下载依赖，组织直接依赖和传递依赖。清单表达项目接受的版本，锁文件记录一次具体解析结果。

[docs.npmjs.com](https://docs.npmjs.com/cli/v11/configuring-npm/package-lock-json/)

</details>

把本章的两个文件复制到三个空目录。没有计划迁移的项目只选择其中一种包管理器，沿用团队的版本与锁文件。本练习用三个副本消除交叉影响。Node.js 24 自带 npm，使用 `npm --version`、`yarn --version` 和 `pnpm --version` 确认所选版本。未安装后两者时见 [Yarn 安装](https://yarnpkg.com/getting-started/install) 和 [pnpm 安装](https://pnpm.io/installation)。可先只跑 npm 一栏。

**[package.json](package.json)**

```json
{
  "name":"order-packages",
  "private":true,
  "scripts":{"test":"node check.cjs"},
  "dependencies":{"decimal.js":"10.6.0"}
}
```
**[check.cjs](check.cjs)**

```js
const Decimal = require('decimal.js');
const assert = require('node:assert/strict');
const due = new Decimal('12.50').times(3).minus('0.05');
assert.equal(due.toFixed(2),'37.45');
console.log(due.toFixed(2));
```

清单声明需求，锁文件记录解析后的版本与完整性等信息，安装布局让运行时找到这些代码。decimal.js 用字符串接收十进制价格。三种工具最终都要能运行 `node check.cjs` 所代表的脚本并得到 37.45。用各自的 test 命令，而不是假定全局路径上存在库。

## npm 先更新再冻结

<a id="learn-f0202"></a>

<details>
<summary>先修回顾与原始资料 · npm</summary>

**npm（NPM）**　npm 提供命令行工具来安装包、运行脚本和维护依赖。应用项目通常在开发时更新依赖，在持续集成中按锁文件执行干净安装。

[docs.npmjs.com](https://docs.npmjs.com/cli/v11/commands/npm-ci/)

</details>

```sh
npm install --ignore-scripts
npm ls decimal.js
npm test
npm ci --ignore-scripts
npm test
```

首次 install 产生 package-lock.json。把清单和锁文件一起提交，部署时用 ci 干净安装。ci 会清理对应项目的 node_modules，因此这里只在练习副本里运行。把清单里的版本临时改为 `10.5.0`，不更新锁再运行 ci，预期非零退出。还原为 10.6.0 后重试。若是一次有意升级，改清单后用 install 更新锁、审阅差异并运行测试。`--ignore-scripts` 适用于本例，带原生构建步骤的依赖另需评估。

## Yarn 4 与 Plug'n'Play

<a id="learn-f0203"></a>

<details>
<summary>先修回顾与原始资料 · Yarn</summary>

**Yarn（yarnpkg）**　Yarn 是包管理器，旧版还提供 `yarnpkg` 命令名。现代 Yarn 的 Plug'n'Play 模式通过加载文件记录包的位置和可见依赖。

[yarnpkg.com](https://yarnpkg.com/features/pnp)　·　[yarnpkg/yarn](https://github.com/yarnpkg/yarn/blob/master/package.json)

</details>

```sh
yarn install
yarn why decimal.js
yarn test
yarn install --immutable
yarn node check.cjs
```

确认使用 Yarn 4。默认 PnP 布局通常会看到 .pnp.cjs 和 yarn.lock，不一定有 node_modules。加载器根据包、依赖与缓存位置解析模块。直接启动一个未加载 PnP 的系统 node 可能报模块不存在，优先尝试 yarn node。`--immutable` 阻止安装隐式改写锁。老项目中的 yarnpkg 经常是 Yarn 的命令别名，先看项目的 packageManager 字段和实际版本再选择用法。需要传统布局时，项目 .yarnrc.yml 可指定 `nodeLinker: node-modules`，随后重新安装。

## pnpm 的存储与链接

<a id="learn-f0204"></a>

<details>
<summary>先修回顾与原始资料 · pnpm</summary>

**pnpm**　pnpm 在常用的隔离布局中复用内容寻址存储，通过链接把包文件放入项目，并用符号链接表达包之间的依赖关系。

[pnpm.io](https://pnpm.io/symlinked-node-modules-structure)

</details>

```sh
pnpm install --ignore-scripts
pnpm why decimal.js
pnpm test
pnpm install --frozen-lockfile --ignore-scripts
pnpm store path
```

典型隔离布局在 node_modules/.pnpm 中组织虚拟存储，用链接让当前项目看见声明的直接依赖。多个项目可以复用内容寻址存储。观察顶层 decimal.js 实际指向哪里，不要手动改缓存或把内部目录写死在 import 中。严格安装用 pnpm-lock.yaml。若迁移后出现「找不到以前能用的包」，检查代码是否误用了仅由其他依赖带入的包，应用直接导入的应显式声明。

## 独立任务

把版本改成 `^10.5.0`。如果旧锁记录 10.6.0，能否仅凭「范围允许」断定三种冻结安装都会通过？在三个副本中分别观察退出码、锁文件 diff、实际测试结果。

<details>
<summary>核对</summary>

范围只回答版本是否可用。锁文件也可能记录原始请求描述符、根项目的依赖规格和解析关系。某个版本满足新范围，不代表所有包管理器都能在完全不改锁时接受新的清单。应分别记录各工具的实际判定。修复时用所选工具正常安装，再执行冻结安装和测试；不要同时维护三套相互漂移的锁。

</details>

[npm ci](https://docs.npmjs.com/cli/v11/commands/npm-ci) · [Yarn install](https://yarnpkg.com/cli/install) · [Yarn PnP](https://yarnpkg.com/features/pnp) · [pnpm 链接布局](https://pnpm.io/symlinked-node-modules-structure) · [pnpm install](https://pnpm.io/cli/install)

---

[← 上一章](../02-types/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-03)　·　[下一章 →](../04-build/README.md)
