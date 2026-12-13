# pnpm 的包存在何处，为什么同一个文件可以被几个项目复用

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/03-packages/README.md)　·　[独立练习](../practice/03-packages/README.md#try-f0204)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)

**需要时回看**　[包管理器](package-manager.md)

一台电脑上有五个项目都在用相同版本的库。每个项目都要能独立启动，又不想为许多内容完全相同的文件反复占用空间。pnpm 通过内容寻址存储和项目内部的链接组织依赖。先安装一个包，观察两种路径。

## 跑一次可以验证的安装

使用本课的 pnpm 10，安装方法见 [官方指引](https://pnpm.io/installation)。把 `practice/03-packages` 的 package.json 和 check.cjs 放到独立空目录。用终端进入那里，逐行执行。

```sh
pnpm --version
pnpm install --ignore-scripts
pnpm why decimal.js
pnpm test
pnpm store path
```

install 读清单取得依赖。--ignore-scripts 在这份简单练习中避免运行安装生命周期脚本。why 显示是谁需要它。test 按清单执行 Node 的价格检查，应显示 37.45。最后一行显示当前配置的包存储路径。它可能并不在这个项目里。

## 分三层看目录

以下按典型的 isolated 布局说明。版本、操作系统和配置可以让实际路径有所差异。

```text
项目
├── package.json
├── pnpm-lock.yaml
└── node_modules
    ├── decimal.js                 指向项目内准备好的包
    └── .pnpm
        └── decimal.js@10.6.0
            └── node_modules
                └── decimal.js     运行时要用的文件
```

1. 内容寻址存储可以按文件内容来识别相同文件，供后续安装复用。
2. 项目中的 `.pnpm` 常称为虚拟存储，组织具体版本和依赖关系。pnpm 根据文件系统与配置可以采用克隆、硬链接或复制等方式把内容安排到这里。硬链接可以让同一文件内容有多个目录项。
3. 顶层的 decimal.js 通常是指向相应包路径的链接。符号链接可理解为通过另一个路径定位目标。代码仍然写 `require('decimal.js')`，不必把内部目录硬编码进去。

在项目目录试这一行，直接让 Node 告诉你实际解析到了哪个入口。

```sh
node -p "require.resolve('decimal.js')"
```

`-p` 表示求出后面表达式的值并打印。require.resolve 查询 Node 将如何定位指定模块。用结果对照前面的目录。不要直接修改里面的库文件，这样的改动既可能不持久，也可能影响共享内容。

## 版本复现靠什么

运行 `pnpm install --frozen-lockfile --ignore-scripts`。这次要求按现有锁定记录完成安装。若需要改写 pnpm-lock.yaml，会被阻止。存储帮助复用文件，锁文件决定这次依赖关系具体是什么。换一台电脑，即使原存储完全不在，也能按锁从相应来源获取需要的文件。

<details>
<summary>迁移题　两个项目各自需要同一个库的不同版本，复用存储会不会强迫它们升级到同一个版本？</summary>

不会因为共享存储就要求全部用同一版本。各项目按自己的要求和锁文件组织依赖，内容相同的文件有机会复用，不同的内容分别保存。要确认实际用的版本，查对应项目的 why、锁文件和解析路径。

</details>

[安装与锁文件选项](https://pnpm.io/cli/install)

## 换个情况，自己判断

两个独立 pnpm 项目都依赖同一版本的一份包。为什么两边的逻辑依赖目录都能看到它，却可能少占磁盘空间？

- **A**　复用包的内容，再分别链接或复制
- **B**　两个工程从此只能同时升级所有包
- **C**　pnpm 只保留包名，从不需要真实代码

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 内容存储、项目里的可见路径和依赖关系是不同层面，实际共享还受文件系统和配置影响。

**如果你选了 B**　各自清单与锁文件仍可选择不同版本，共用内容并不捆绑升级。

**如果你选了 C**　运行时最终仍要读到实际文件，只是它们可能复用了已有内容。

</details>

---

**继续动手**　[用 npm、Yarn 和 pnpm 重建同一棵依赖树](../practice/03-packages/README.md)　·　[独立完成一道变式](../practice/03-packages/README.md#try-f0204)

**原始资料**　[pnpm.io](https://pnpm.io/symlinked-node-modules-structure)

[← Yarn](yarn.md)　·　[专题目录](README.md)　·　[前端构建工具 →](build-tools.md)
