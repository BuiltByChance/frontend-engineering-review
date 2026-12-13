# esbuild 的转换、打包和压缩怎样分别看出来

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/04-build/README.md)　·　[独立练习](../practice/04-build/README.md#try-f0211)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)　·　[TypeScript 类型、联合、泛型与可选值](basics/types.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[Node.js、npm、模块和 import](basics/modules.md)

**需要时回看**　[前端构建工具](build-tools.md)　·　[编译器与转译器](compilers.md)

你把 main.js 交给 esbuild，拿到了一个新文件。现在只把这个文件给别人，他打开会不会缺少 price.js？看工具是否跟随了依赖，以及输出保留了哪些引用。下面每次只变一个选项。

## 一次只转换入口

在 `practice/04-build` 副本按本章要求执行 `npm install`，使用项目中安装的 esbuild。第一条命令只指定输入、模块格式和输出文件。

```sh
npx esbuild src/main.js --format=esm --outfile=out/single.js
```

打开 out/single.js。应看到导入 price.js 的语句还在。--format=esm 要求 ES 模块形式。--outfile 指定生成文件。因为没有把其他文件打包进来，运行时还要继续解析 import。留意相对位置，原始文件在 src 里找相邻的 price.js，现在换到 out 后，同样写法会从新位置找。

## 再加一个开关

```sh
npx esbuild src/main.js --bundle --format=esm --outfile=out/together.js
```

--bundle 表示追踪需要的依赖并把它们组织进产物。现在找 amount 的逻辑，能在输出里看到乘法，对本项目的 price.js 不再需要原来的单独导入。这不代表所有工程都只有一个文件，外部依赖、资源文件和代码分割都会影响实际结果。

## 最后缩小体积

```sh
npx esbuild src/main.js --bundle --minify --format=esm --outfile=out/esbuild/app.js
```

--minify 打开压缩，常见变化有去除多余空白、缩短局部变量名、简化表达式。比较 together.js 和 app.js 的大小与可读性。压缩不会替你创建网页。执行 `python -m http.server 8344 --bind 127.0.0.1`，打开 `http://127.0.0.1:8344/preview.html?engine=esbuild` 检查结果。仍是 37.50 元才算通过第一层验收。

## 能去掉类型，能不能发现传错参数

另建 `mistake.ts`，保存下面的代码。

```ts
function addOne(n: number) { return n + 1; }
console.log(addOne('3'));
```

`n: number` 要求数字，传入的单引号内容却是文字。运行 `npx esbuild mistake.ts --outfile=out/mistake.js`，再用 `node out/mistake.js` 执行。这个语法转换可以成功，运行会得到文字 31。加号遇到字符串按这里的规则拼接。用 TypeScript 的类型检查命令才会提前指出参数类型错误。要把两种能力都纳入工程，分别安排转换和检查。

<details>
<summary>独立题　只给 single.js 增加 --minify，能解决缺少 price.js 吗？</summary>

不能。压缩改变输出代码的表达，依赖边界仍由打包与外部依赖的配置决定。先看产物中有无外部 import，再确认浏览器能否从实际路径拿到文件。

</details>

[esbuild 的打包、压缩和输出选项](https://esbuild.github.io/api/)

## 换个情况，自己判断

esbuild 转换之后，文件里仍保留 import "./fee.js"。如果想让工具继续解析并合入这个本地依赖，应先检查哪个选项？

- **A**　是否把输出文件改名为 all.js
- **B**　是否只启用了 minify
- **C**　bundle 和外部依赖设置

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 转换单个文件和跨文件跟踪依赖是不同任务。开启打包后再看最终产物。

**如果你选了 A**　文件名是给人的线索，没有决定工具要处理哪些依赖。

**如果你选了 B**　压缩改变代码大小和外观，本身不要求将其他模块收进来。

</details>

---

**继续动手**　[五种构建工具，共用一个验收页面](../practice/04-build/README.md)　·　[独立完成一道变式](../practice/04-build/README.md#try-f0211)

**原始资料**　[esbuild.github.io](https://esbuild.github.io/content-types/#typescript)

[← Rollup](rollup.md)　·　[专题目录](README.md)　·　[Rspack →](rspack.md)
