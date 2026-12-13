# Yarn 为什么安装成功后找不到 node_modules 也能运行

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/03-packages/README.md)　·　[独立练习](../practice/03-packages/README.md#try-f0203)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)

**需要时回看**　[包管理器](package-manager.md)　·　[CommonJS](commonjs.md)

拿到一个 Yarn 工程，终端显示安装完成，眼前却没有熟悉的 node_modules 目录。怎样判断东西装到了哪里？先确认 Yarn 版本，再查它用哪种方式把包提供给运行环境。这里用现代 Yarn 4 和 Plug'n'Play，简称 PnP。

## 在独立副本里看一个包的去向

按 [Yarn 的安装说明](https://yarnpkg.com/getting-started/install) 准备 Yarn 4，把 `practice/03-packages` 里原来的 package.json 与 check.cjs 放进单独的空练习目录。不要混入 npm 生成的文件。进入该目录运行以下命令。

```sh
yarn --version
yarn config get nodeLinker
yarn install
yarn why decimal.js
yarn test
```

--version 看实际版本。第二行查询负责把依赖接到运行环境的安装模式。若显示 pnp，继续下面的观察。install 读取清单、解析依赖、获取文件并建立加载信息。why 后写包名，回答为什么这个包会出现在工程中。这里能追溯到顶层项目直接声明的 decimal.js。test 会运行项目里的金额检查，应输出 37.45。

## 用两个文件解释「找得到」

普通目录布局中，Node 会按模块解析规则在相应位置寻找依赖。PnP 则生成加载映射，记录某个包有权依赖哪些包以及它们在哪里。可以把下面的图作为查找过程，具体文件位置由实际配置决定。

```text
check.cjs 需要 decimal.js
  → 找到发起请求的项目
  → 查项目声明的依赖与实际版本
  → 定位对应的包文件
  → 交回可使用的 Decimal
```

yarn.lock 记录解析结果，.pnp.cjs 则参与运行时定位。缓存中可以有压缩存放的包。没有传统的大目录不等于没有下载。不要手改 .pnp.cjs，下一次安装会依据配置重新处理。

## 运行时也要知道这张映射

在 PnP 模式试 `yarn node check.cjs`。再试普通终端中的 `node check.cjs`。前者让项目的 PnP 加载环境参与解析，后者在没加载相应设置时可能找不到 decimal.js。若两者都通过，检查是否已经预加载了支持，或父目录里是否有另外可用的包。比较前先记录 nodeLinker 和实际终端。

需要严格复现时，执行 `yarn install --immutable`。如果必须修改锁文件才能完成安装，这次会停止。若某旧工具确实依赖传统布局，现代 Yarn 也能在 .yarnrc.yml 里把 nodeLinker 配成 node-modules 后重新安装。老的 Yarn Classic 1.x 常见的冻结锁参数叫 --frozen-lockfile。遇到 yarnpkg 一词先看它指的命令和版本。

<details>
<summary>迁移题　A 库自己用了 B，你的页面也直接 import B。PnP 提示没有声明 B，怎样处理？</summary>

若页面确实直接使用 B，应该让页面所属项目明确声明兼容的 B 版本，再安装并运行测试。不要依赖 A 永远携带 B，A 下次完全可以改用另一套内部实现。

</details>

[现代 Yarn 安装与 immutable](https://yarnpkg.com/cli/install)　·　[Classic 的安装参数](https://classic.yarnpkg.com/lang/en/docs/cli/install/)

## 换个情况，自己判断

Yarn 4 项目确认 nodeLinker 为 pnp，yarn install 成功。根目录没有 node&#95;modules，下一步怎么判断依赖能否用？

- **A**　检查 .pnp.cjs，并用项目的 Yarn 环境运行现有脚本
- **B**　手工创建一个空 node&#95;modules 就能恢复全部模块
- **C**　马上判定没有下载过任何依赖

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** PnP 用映射帮助定位包。实际能否加载，应在对应运行方式下验证。

**如果你选了 B**　空目录不含包内容，也没有提供原来的解析映射。

**如果你选了 C**　PnP 可以不构造传统的项目依赖目录，包可能在缓存等位置。

</details>

---

**继续动手**　[用 npm、Yarn 和 pnpm 重建同一棵依赖树](../practice/03-packages/README.md)　·　[独立完成一道变式](../practice/03-packages/README.md#try-f0203)

**原始资料**　[yarnpkg.com](https://yarnpkg.com/features/pnp)　·　[yarnpkg/yarn](https://github.com/yarnpkg/yarn/blob/master/package.json)

[← npm](npm.md)　·　[专题目录](README.md)　·　[pnpm →](pnpm.md)
