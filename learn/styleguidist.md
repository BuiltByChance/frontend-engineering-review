# React Styleguidist 怎样把隔壁的 Markdown 变成组件预览

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/08-styleguide/README.md)　·　[独立练习](../practice/08-styleguide/README.md#try-f0610)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)　·　[JSX 花括号、组件属性和点击函数](basics/jsx.md)

**需要时回看**　[前端文档生成](component-docs.md)　·　[CommonJS](commonjs.md)

维护旧工程时，常能看到同一目录里有 `Stock.js` 和 `Stock.md`。前者定义库存组件，后者写人能读懂的用法，还能包含工具实际执行的示例。React Styleguidist 可以按配置找到组件，读取文档并生成可交互的组件手册。

## 把旧工程单独启动

进入 `practice/08-styleguide` 的独立副本。这一章使用 React 18、Styleguidist 13 和 webpack 5，上一章是另一组版本。用 Node.js 24 运行以下两行。

```sh
npm install --legacy-peer-deps
npm run build
```

peer dependency 表示一个包期望由使用它的工程提供的配套依赖及版本范围。这里为了复现练习组合，安装时使用旧式的同伴依赖处理方式。该参数可能掩盖真实版本冲突，其他工程先核对依赖范围。构建完成后，目录里出现 manual。运行 `python -m http.server 6349 --bind 127.0.0.1 --directory manual`，浏览器打开 `http://127.0.0.1:6349/`。

## 先确认组件是怎么被找到的

打开 styleguide.config.js。`components: 'src/*.js'` 指示工具去 src 下找文件名匹配 .js 的组件。这里星号表示文件名中可变化的部分。styleguideDir 指定静态输出目录 manual。webpackConfig 传给处理源文件的构建工具。示例的组件实现用普通 JavaScript，先不引入额外语法转换。

```js
const React = require('react');
function Stock({ left = 0 }) {
  return React.createElement('strong', null,
    left > 0 ? '可借 ' + left + ' 本' : '暂不可借');
}
module.exports = Stock;
```

require 取得 React，函数参数从传入对象取 left，未提供时默认为 0。createElement 第一个参数给元素名称 strong，第二个 null 表示这里没另外传属性，后面的内容是显示文字。问号前检查 left 是否大于 0。module.exports 将函数作为这个模块交出的组件。

## 再确认示例从哪儿来

打开紧邻的 src/Stock.md。Markdown 段落说明使用场景，标记为 jsx 的代码块提供示例。`<Stock left={2} />` 是向 Stock 传数字 2，另一个例子传 0。对应页面应出现「可借 2 本」「暂不可借」。普通 Markdown 阅读器通常只显示代码，Styleguidist 会在自己的示例环境中渲染它。

在 Stock.md 末尾增加一段「如果后端意外给出负数」。新增一个与前面格式相同的 jsx 代码块，只把组件用法写为下面这样。

```jsx
<Stock left={-1} />
```

保存后重新运行构建，刷新刚才的手册。按原实现，负数走条件不成立的分支，也显示「暂不可借」。如果文档没变，先确认改的是 src 旁边的 Markdown，然后确认生成目录与静态服务目录一致。

<details>
<summary>迁移题　产品要求负数要明确显示「库存异常」。改文档中的中文段落够吗？</summary>

还需要改组件的判断。在 return 前先判断 `if (left < 0) return React.createElement('strong', null, '库存异常')`。重建后逐一查看 2、0、−1 三个例子。先保留原用法再扩充特殊状态，才能发现修改是否影响了旧行为。

</details>

[Styleguidist 配置说明](https://react-styleguidist.js.org/docs/configuration/)

## 换个情况，自己判断

React Styleguidist 的组件示例来自旁边的 Markdown。把说明中的示例属性从可用改为禁用后，最应该检查哪里？

- **A**　数据库里是否新增了一个按钮记录
- **B**　项目里所有真实按钮是否都被自动禁用
- **C**　预览是否按新属性渲染，并与文字说明相符

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 示例既是文档的一部分，也可以展示组件如何使用。它的变化不等于修改了组件默认实现。

**如果你选了 A**　展示文档和业务存储没有这种自动关联。

**如果你选了 B**　示例只影响那一次预览传入的属性，不会改写所有使用者。

</details>

---

**继续动手**　[维护 Markdown 与组件并排的 Styleguidist 手册](../practice/08-styleguide/README.md)　·　[独立完成一道变式](../practice/08-styleguide/README.md#try-f0610)

**原始资料**　[react-styleguidist.js.org](https://react-styleguidist.js.org/docs/documenting/)

[← Storybook](storybook.md)　·　[专题目录](README.md)　·　[前端性能优化 →](web-performance.md)
