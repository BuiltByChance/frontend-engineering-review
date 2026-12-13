# 前端性能优化怎样从一个会挪动的按钮开始

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/09-performance/README.md)　·　[独立练习](../practice/09-performance/README.md#try-f0701)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[CSS](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/css.md)　·　[DOM](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/dom.md)

页面已经打开，你正准备按「加入清单」，上方突然出现一块预告，按钮被推到别处。网络请求也许很快，体验仍然很差。做性能优化时先把用户的不舒服变成可以重复观察的现象，再决定量什么、改哪里。

## 在相同页面做两个版本

用 Node.js 24 在 `practice/09-performance` 安装依赖 `npm install`，再执行 `python -m http.server 8349 --bind 127.0.0.1`。保持服务开启。用同一个浏览器、同样大小的窗口分别打开下面两个地址，先等两秒，再点「加入清单」。

| 地址 | 记录什么 |
| --- | --- |
| `http://127.0.0.1:8349/` | 预告出现前后，按钮有没有下移 |
| `http://127.0.0.1:8349/?reserve=1` | 等待时间是否变化，按钮是否还会移动 |

两个版本都用定时器在约 1.1 秒后填入预告。只给第二个版本预留了 112 个 CSS 像素。这个实验先控制住一项差异，让你能判断结果是怎么来的。

## 沿着预告出现的顺序找原因

在 index.html 中找到以下逻辑，展示时省略了中间的其他页面代码。

```js
const offer = document.querySelector('#offer');
if (new URLSearchParams(location.search).get('reserve') === '1') {
  offer.style.minHeight = '112px';
}
setTimeout(() => { offer.textContent = '新书预告 · 周五上架'; }, 1100);
```

第一行找到负责显示预告的空元素。location.search 表示地址中从问号开始的部分，URLSearchParams 把它分成可以按名称查找的参数。get 取得的是文字，因此用三个等号和字符串 `'1'` 比较。满足条件才设置 minHeight，意思是「至少占这么高」。最后的 setTimeout 接收一段函数和延时毫秒数，到时才写入文字。

CSS 中还有 `#offer:not(:empty)` 规则。井号选这个 id，:empty 表示内容为空，:not 表示排除该情形，组合起来选「预告区有内容之后」。这时背景出现并占 112px。没有提前预留的页面多出一块高度，下方内容需要重新排位置。预留过的页面原本就有这块空间。

## 自己量一下移动了多少

在练习副本新建 `measure.js`，写入下面四行，再在 index.html 最后的 `</html>` 前加入 `<script src="./measure.js"></script>`。普通刷新，打开控制台看两次读数。

```js
const button = document.querySelector('#add');
const topNow = () => button.getBoundingClientRect().top;
console.log('开始', topNow());
setTimeout(() => console.log('稍后', topNow()), 1600);
```

getBoundingClientRect 读出元素相对当前浏览器视口的位置。top 是上边缘的位置，单位为 CSS 像素。topNow 是定义好的函数，每次调用时才重新测。用稍后的值减开始的值。不要滚动页面或改变窗口。## 为什么高 112 的预告让按钮下移了 134

一次桌面 Chrome 实测，未预留时按钮从 226.30 移到 360.70，差约 134.40 像素。预留后两次都约为 360.70。不同电脑无需得到一样的小数。多出的 22.40 像素从哪里来？

标题上下还有用来隔开内容的空白，叫外边距。预告区原本是没有内容、没有高度的空块。在这个布局里，大标题下方约 24.12 像素和小标题上方约 22.41 像素的正外边距会相遇，合在一起只留较大的那一段，称为外边距折叠。中间多了一块有高度的内容后，两段空白被隔开。原来没单独占空间的 22.41 也算了进来。于是位移约为 112 + 22.41。

在副本的 style 标签里加 `h2 { margin-top: 0; }`，不带参数重新加载。h2 指小标题，margin-top 是上外边距。这次实测从 226.30 到 338.30，差值正好 112。做完把这条临时规则撤掉。保留预告的空间才能在两种时刻维持相同布局。位移的像素数也不能直接填进 CLS，那个分数还考虑受影响区域和视口等因素。

[哪些外边距会折叠](https://developer.mozilla.org/en-US/docs/Web/CSS/Guides/Box_model/Margin_collapsing)

## 再问有没有其他代价

本例给有文字的区域固定了高度。长文案可能溢出。若实际页面允许区域随内容增高，只预留一行而文字换成两行，仍可能把内容推开。预留过多，窄屏首屏会出现大块空白。图片通常可以给出宽高或宽高比，让浏览器在图片下载前知道应该占多少。还要用窄屏、大字号和不同语言重新验收。

如果抱怨的是主图出现太迟，应记录关键资源何时被发现、下载和绘制。如果是点按钮过很久才更新，应检查主线程排队、处理函数和下一次绘制。按钮不再跳动只证明本次针对布局的改动有效。

<details>
<summary>迁移题　把定时器从 1.1 秒改成 10 秒，短时间测试没看到移动，能说问题解决了吗？</summary>

还原同样的用户流程并等待预告真实出现。只延后执行，仍可能把已显示的内容推开。判断依据是用户最终看到的位移和实际采集区间，不是让操作落在某次检查结束之后。

</details>

[浏览器中元素位置的读取](https://developer.mozilla.org/en-US/docs/Web/API/Element/getBoundingClientRect)　·　[改善布局偏移](https://web.dev/articles/optimize-cls)

## 换个情况，自己判断

页面初次显示后，封面图片到达，下面的购买按钮突然向下移动。应首先试哪一个变化？

- **A**　只把按钮的点击函数改成箭头函数
- **B**　只给商品名称加粗
- **C**　先给封面留出空间再测

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 占位正确能让后续内容不必因为图片尺寸刚刚确定而重新挪动。

**如果你选了 A**　这次问题发生在图片布局改变时，函数写法不会给图片预留高度。

**如果你选了 B**　字重可能改变其他布局，不能直接解决封面没有预留尺寸的问题。

</details>

---

**继续动手**　[用一处可观察的布局偏移练习性能优化](../practice/09-performance/README.md)　·　[独立完成一道变式](../practice/09-performance/README.md#try-f0701)

**原始资料**　[web.dev](https://web.dev/articles/optimize-lcp)

[← Styleguidist](styleguidist.md)　·　[专题目录](README.md)　·　[Lighthouse →](lighthouse.md)
