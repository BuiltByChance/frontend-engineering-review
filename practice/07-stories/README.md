# 07　用 Storybook 固定容易漏掉的界面状态

[← 上一章](../06-browser/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-07)　·　[下一章 →](../08-styleguide/README.md)

**验收目标**　独立展示正常、缺货、等待三种按钮，核对文字与 disabled 状态，构建可交付的静态组件目录。

**实测**　React 19 与 Storybook 10，生产构建后通过 Chrome 分别检查三条故事

<details>
<summary>本章文件 · 4 份</summary>

- [.storybook/main.js](.storybook/main.js)
- [package.json](package.json)
- [src/Buy.jsx](src/Buy.jsx)
- [src/Buy.stories.jsx](src/Buy.stories.jsx)

</details>

<a id="learn-f0608"></a><a id="learn-f0609"></a>

**先读懂这一步**　[前端文档生成](../../learn/component-docs.md)　·　[Storybook](../../learn/storybook.md)

<details>
<summary>先修回顾与原始资料 · 前端文档生成 / Storybook</summary>

**前端文档生成（Component Documentation）**　组件文档工具从属性定义、说明和示例中组织可浏览的页面。可执行示例让读者直接观察输入改变后界面如何响应。

[storybook.js.org](https://storybook.js.org/docs/writing-docs)　·　[独立练习](#try-f0608)

**Storybook**　Storybook 在隔离环境中展示组件，每个故事描述一种可复现的组件状态。通过 `args` 可以给示例传入一组明确参数。

[storybook.js.org](https://storybook.js.org/docs/writing-stories)　·　[独立练习](#try-f0609)

</details>

组件文档至少要说明属性、可见状态和交互限制。只在真实下单页观察，提交状态可能瞬间消失。把各组输入做成能随时打开的故事，设计和开发可以用同一组样例检查细节。

执行 `npm install` 和 `npm run dev`，打开 `http://127.0.0.1:6347/`。左侧选择 Library → Buy。若手工复制文件，注意隐藏目录 .storybook 也要保留。示例没有启用额外面板，直接在故事文件里编辑 args 即可看到变化。

**[.storybook/main.js](.storybook/main.js)**

```js
export default {
  stories:['../src/**/*.stories.jsx'],
  framework:{ name:'@storybook/react-vite', options:{} },
  addons:[]
};
```
**[src/Buy.jsx](src/Buy.jsx)**

```jsx
import React from 'react';
export function Buy({count=0,pending=false,onBuy=()=>{}}){
  return <button type="button" disabled={pending || count<1} onClick={onBuy}>
    {pending ? '提交中' : count<1 ? '缺货' : '借阅 '+count+' 本'}
  </button>;
}
```
**[src/Buy.stories.jsx](src/Buy.stories.jsx)**

```jsx
import React from 'react';
import {Buy} from './Buy.jsx';
export default { title:'Library/Buy', component:Buy, args:{count:2} };
export const Ready={};
export const Empty={args:{count:0}};
export const Pending={args:{pending:true}};
```

默认导出提供组件和共享参数。每个具名导出是一个独立示例，局部 args 覆盖共享输入。Ready 应显示「借阅 2 本」且可点击，Empty 显示「缺货」且不可点击，Pending 显示「提交中」且不可点击。onBuy 默认空函数，所以该按钮不会真的创建订单。查看实际 HTML 的 disabled 属性，不能仅用灰色外观断定按钮被禁用。

退出开发服务后运行 `npm run build`，再运行 `python -m http.server 6348 --bind 127.0.0.1 --directory storybook-static`。打开 `http://127.0.0.1:6348/iframe.html?id=library-buy--empty&viewMode=story` 检查独立预览。故事列表为空时先看 main.js 的文件模式与导出名，组件自身报错再查缺失的 Provider 或外部数据。

## 改写题

新增第四种输入，数量为零且正在提交。产品期望防止重复点击并优先展示等待。不能改动另外三种状态。

<details>
<summary>核对</summary>

加 `export const EmptyPending = {args:{count:0,pending:true}}`。当前组件先判断 pending，所以输出「提交中」且 disabled。若把缺货分支调到最前面，第四个样例会立即暴露行为差异。组件目录固定了可观察的输入，交互正确性仍可叠加自动化测试。

</details>

[Storybook 编写故事](https://storybook.js.org/docs/writing-stories) · [静态发布](https://storybook.js.org/docs/sharing/publish-storybook)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0608"></a>

### 前端文档生成（Component Documentation）

把按钮的三个使用状态写成另一位开发者能独立复现的文档。

<details>
<summary>核对做法与结果</summary>

逐个给出输入、显示文字、disabled 与点击行为，把组件本身加载进示例。打包成静态手册后再打开，确认文档不会只在开发环境正常。

[回看讲解](#learn-f0608)

</details>

<a id="try-f0609"></a>

### Storybook

补一条 Storybook 故事，输入 count=0 且 pending=true，验证状态优先级。

<details>
<summary>核对做法与结果</summary>

导出命名 story，使用 args 同时传两个属性。应显示提交中且不可点击。再改 pending=false，文字切回缺货。生产构建的 iframe 也要能打开。

[回看讲解](#learn-f0609)

</details>

---

[← 上一章](../06-browser/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-07)　·　[下一章 →](../08-styleguide/README.md)
