# 08　维护 Markdown 与组件并排的 Styleguidist 手册

[← 上一章](../07-stories/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-08)　·　[下一章 →](../09-performance/README.md)

**验收目标**　读懂已有 Styleguidist 项目的组件发现规则，增加一段可执行的用法并核对静态手册。

**实测**　React 18、React Styleguidist 13 和 webpack 5，构建后核对两个预览

<details>
<summary>本章文件 · 4 份</summary>

- [package.json](package.json)
- [src/Stock.js](src/Stock.js)
- [src/Stock.md](src/Stock.md)
- [styleguide.config.js](styleguide.config.js)

</details>

<a id="learn-f0610"></a>

**先读懂这一步**　[Styleguidist](../../learn/styleguidist.md)

<details>
<summary>先修回顾与原始资料 · Styleguidist</summary>

**Styleguidist（React Styleguidist）**　React Styleguidist 把组件属性说明、注释和 Markdown 示例组织成风格指南，支持读者直接修改示例中的 React 代码。

[react-styleguidist.js.org](https://react-styleguidist.js.org/docs/documenting/)　·　[独立练习](#try-f0610)

</details>

本章是独立的旧工程维护练习。依赖版本与上章不同，不要把两个 node_modules 混在一起。进入本章目录，使用 `npm install --legacy-peer-deps` 配合这组锁定的直接依赖，再执行 `npm run build`。如已有依赖规范，优先核查 peer 范围。这个参数只用于复现本例旧组合，不能保证任意新旧包组合兼容。

**[styleguide.config.js](styleguide.config.js)**

```js
module.exports={
  title:'图书组件手册',components:'src/*.js',
  serverHost:'127.0.0.1',serverPort:6349,
  webpackConfig:{mode:'development'},
  styleguideDir:'manual'
};
```
**[src/Stock.js](src/Stock.js)**

```js
const React=require('react');
/** 展示仓库可借数量。余量不会小于零。 */
function Stock({left=0}){
  return React.createElement('strong',null,left>0?'可借 '+left+' 本':'暂不可借');
}
module.exports=Stock;
```

Styleguidist 根据 components 模式查找组件，读取描述和相邻 Markdown。打开 [src/Stock.md](src/Stock.md) 看两组 JSX。Markdown 里给出场景和代码，预览由文档工具执行。组件实现用 React.createElement，所以这个最小实验不需要额外配置组件源码的 JSX loader。维护带 JSX、TS 或样式预处理的旧项目时，需要把对应构建规则补进 webpackConfig。

构建完成后执行 `python -m http.server 6349 --bind 127.0.0.1 --directory manual` 并打开 `http://127.0.0.1:6349/`。应看到「可借 2 本」「暂不可借」。开发时也可改用 `npm run dev`。没有出现组件时核对组件文件路径与导出。有标题没示例时核对大小写、同名 Markdown 和 fenced code 的语言标记。

## 独立修改

给 Stock.md 增加一个 `<Stock left={-1} />` 代码块，重新构建。预览应显示「暂不可借」。如果要求显示「库存异常」，先在实现中增加负数分支，再检查另外两种状态未受影响。与上章对照，Storybook 把场景作为具名故事导出，这里把用法放在组件旁的 Markdown。决定维护哪一套时先看现有工程的构建链与文档读者。

[Styleguidist 入门](https://react-styleguidist.js.org/docs/getting-started) · [组件说明](https://react-styleguidist.js.org/docs/documenting/)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0610"></a>

### Styleguidist（React Styleguidist）

在 Stock.md 新增零库存和有货两种可执行用法，让生成后的手册展示差异。

<details>
<summary>核对做法与结果</summary>

先查 styleguide.config.js 的发现规则与 markdown 位置。在示例中分别传 left=0 与 2，构建 manual 后看到暂不可借与可借 2 本。仅显示代码时检查围栏语言和示例格式。

[回看讲解](#learn-f0610)

</details>

---

[← 上一章](../07-stories/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-08)　·　[下一章 →](../09-performance/README.md)
