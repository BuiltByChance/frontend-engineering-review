# Storybook 怎样把一闪而过的提交状态单独留下来

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/07-stories/README.md)　·　[独立练习](../practice/07-stories/README.md#try-f0609)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[JSX 花括号、组件属性和点击函数](basics/jsx.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端文档生成](component-docs.md)　·　[React](https://github.com/BuiltByChance/ui-frameworks-practice/blob/main/learn/react.md)

真实借阅页里，点击后「提交中」可能只停留一瞬。想修改这行文字，每次都要准备账号、找一本书、点确认，仍然可能错过。Storybook 可以把组件和一组指定输入保存成一个故事（story）。打开故事，编辑者就能反复看到同一个场景。

## 实际打开三个故事

在 `practice/07-stories` 的练习副本中使用 Node.js 24，执行 `npm install` 和 `npm run dev`。保持终端运行，打开 `http://127.0.0.1:6347/`，在左侧找到 Library 下的 Buy，依次查看 Ready、Empty、Pending。先在纸上写三个结果，稍后用代码解释。

## 先读组件，找出哪个条件优先

在 src/Buy.jsx 里，核心逻辑如下。

```jsx
export function Buy({ count = 0, pending = false, onBuy = () => {} }) {
  return (
    <button type="button" disabled={pending || count < 1} onClick={onBuy}>
      {pending ? '提交中' : count < 1 ? '缺货' : '借阅 ' + count + ' 本'}
    </button>
  );
}
```

Buy 是组件函数，花括号在参数位置表示按名字取出输入。每个等号后的值是没有传相应属性或传入 undefined 时的默认值。`() => {}` 是一个什么也不做的空函数。点击时调用 onBuy。`pending || count < 1` 表示「正在提交或者不足一本」，有一项成立就禁用。

显示文字有两个问号。先问 pending 是否为真，若为真直接显示「提交中」。否则再问 count 是否小于 1。是则缺货，否则用数量拼出借阅文字。换句话说，两种异常状态同时出现时，以提交中为先。

## 再读故事文件

```jsx
import React from 'react';
import { Buy } from './Buy.jsx';

export default { title: 'Library/Buy', component: Buy, args: { count: 2 } };
export const Ready = {};
export const Empty = { args: { count: 0 } };
export const Pending = { args: { pending: true } };
```

这是 src/Buy.stories.jsx。默认导出说明这一组故事用哪个组件、在哪个目录，以及默认提供哪些输入。args 就是要交给组件的属性集合。三条具名导出各定义一个故事。花括号里的字段覆盖相应的共享输入，没有重新给出的字段可以沿用共享设置。

| 故事 | 实际 count | 实际 pending | 显示文字 | 禁用 |
| --- | ---: | --- | --- | --- |
| Ready | 2 | false | 借阅 2 本 | 否 |
| Empty | 0 | false | 缺货 | 是 |
| Pending | 2 | true | 提交中 | 是 |

在浏览器检查元素，看看 button 有没有 disabled 属性。灰色样式和真正不可操作是不同的验证目标。

## 新增一个会暴露优先级的故事

把下面代码加在故事文件末尾，保存，回到左侧找新增项。

```jsx
export const EmptyWhilePending = {
  args: { count: 0, pending: true }
};
```

预期按钮文字「提交中」，不能点击。若你把组件的嵌套判断调换顺序，普通三个故事也许都不变，新增的第四个就能暴露差异。这是为状态交叉处专门写样例的价值。

## 怎样交给别人查看

停止开发服务，运行 `npm run build`。它生成 storybook-static。用 `python -m http.server 6348 --bind 127.0.0.1 --directory storybook-static` 在本机预览。若没有任何条目，先检查 .storybook/main.js 中的 stories 路径模式是否匹配实际文件，尤其留意隐藏文件夹和 .stories.jsx 后缀。本项目没有启用额外插件，练习用编辑 args 文件控制输入。

<details>
<summary>迁移题　把默认 args 里的 count 改成 5，哪几条会收到这个值？</summary>

Ready 和 Pending 都没有覆盖 count，所以会收到 5。Pending 仍显示提交中。Empty 与 EmptyWhilePending 显式传了 0，不受影响。判断时先合并输入，再看组件如何把输入转成结果。

</details>

[Storybook 的 args 规则](https://storybook.js.org/docs/writing-stories/args)

## 换个情况，自己判断

点击后按钮只有很短时间显示“提交中”。评审想反复看这个状态，不依赖真正的慢网络。Storybook 里适合怎样做？

- **A**　用单独的故事把组件输入固定为提交中
- **B**　把正式服务的响应永久改慢
- **C**　每次演示都手工争取在请求结束前截图

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 A。** 把稍纵即逝的状态变成可重复打开的样例，还能控制与其他状态的差异。

**如果你选了 B**　组件展示可以用确定的输入完成，没有必要让真实业务承担额外延迟。

**如果你选了 C**　时机不稳定，还不能在截图上验证按钮能否响应点击。

</details>

---

**继续动手**　[用 Storybook 固定容易漏掉的界面状态](../practice/07-stories/README.md)　·　[独立完成一道变式](../practice/07-stories/README.md#try-f0609)

**原始资料**　[storybook.js.org](https://storybook.js.org/docs/writing-stories)

[← 前端文档生成](component-docs.md)　·　[专题目录](README.md)　·　[Styleguidist →](styleguidist.md)
