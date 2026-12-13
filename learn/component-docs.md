# 前端文档生成怎样把一个按钮的使用说明变成可以看的样例

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/07-stories/README.md)　·　[独立练习](../practice/07-stories/README.md#try-f0608)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[JSX 花括号、组件属性和点击函数](basics/jsx.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[HTML](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/html.md)　·　[前端测试](frontend-testing.md)

团队有一个借阅按钮。设计同学想看「没有库存」，开发同学想知道传哪些属性，测试同学想确认提交时不能再点。贴一张正常状态的截图无法回答另外两个状态的问题。组件文档生成工具可以读取代码、注释、示例与配置，输出一组能够单独展示组件的页面。

## 先自己写一张说明，不急着选工具

组件是可以单独使用的界面单位。属性是它从外面收到的输入。例如一个 Buy 按钮可接收以下输入。

| 传入名字 | 要给的值 | 未提供时 | 影响 |
| --- | --- | --- | --- |
| count | 可借本数，按业务约定应为非负整数 | 0 | 数字与是否有货 |
| pending | 正在提交吗，传布尔值 | false | 是否显示等待 |
| onBuy | 一个要在点击时执行的函数 | 空函数 | 谁负责处理点击 |

缺少多少库存是数值问题，能不能点击是行为问题，显示什么文字是用户体验问题。先把三者分别写出来，生成页面时才有可信依据。

## 将三种输入写成可展示的用法

下面是 React 工程中使用组件的 JSX 片段。每行是一个独立用法，不能直接当普通 HTML 打开。

```jsx
<Buy count={2} />
<Buy count={0} />
<Buy count={2} pending={true} />
```

大写 Buy 指项目自己定义的组件。`count={2}` 把数字 2 传进去，写成 `count="2"` 则传入文字。`pending={true}` 明确传入真。第一行预期「借阅 2 本」，按钮能点击。第二行显示「缺货」，按钮禁用。第三行显示「提交中」，也禁用。

## 工具能替你生成什么

在 `practice/07-stories` 中，Buy.jsx 定义按钮怎样显示，Buy.stories.jsx 给不同场景起名并提供输入，.storybook/main.js 说明怎样找到这些文件和用哪个框架展示。运行 `npm install` 和 `npm run dev` 后，打开 `http://127.0.0.1:6347/`，从 Library → Buy 逐个打开。实际结果应与上面的表格一致。

同样的事情也可以用组件旁的 Markdown 维护，如 `practice/08-styleguide`。工具能读取这些材料并构建可浏览的页面，但用什么业务词、有哪些边界、发生失败后用户可以怎样恢复，需要作者写清。完整文档还应说明键盘操作、可访问名称和回调职责。

<details>
<summary>独立题　借阅 2 本的按钮可以按下，为什么点完没有增加一条借阅记录？</summary>

输入表已经给出线索。没有传入真正的 onBuy 时组件使用空函数。展示按钮的状态本身不要求连接业务服务器。要证明点击会上报行为，需要给示例传入可记录的回调，并观察它被调用。要证明真的借到书，还要有完整业务流程测试。

</details>

## 换个情况，自己判断

组件说明只有“disabled 是布尔值”。哪种补充最能让第一次用的人判断它该怎样接？

- **A**　展示两种状态及点击结果
- **B**　给出组件维护人和最近修改时间
- **C**　列出构建工具和浏览器支持版本

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 属性含义、实际外观和点击行为能相互对照，才知道如何给出输入与核对结果。

**如果你选了 B**　作者信息不能展示按钮在两种状态下的可观察差异。

**如果你选了 C**　工具版本对复现有帮助，却没有解释这个属性会怎样影响按钮。

</details>

---

**继续动手**　[用 Storybook 固定容易漏掉的界面状态](../practice/07-stories/README.md)　·　[独立完成一道变式](../practice/07-stories/README.md#try-f0608)

**原始资料**　[storybook.js.org](https://storybook.js.org/docs/writing-docs)

[← Cypress](cypress.md)　·　[专题目录](README.md)　·　[Storybook →](storybook.md)
