# Lighthouse 怎样读一次性能报告，并做有意义的前后对照

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/09-performance/README.md)　·　[独立练习](../practice/09-performance/README.md#try-f0702)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[打开终端、进入目录、读命令、停止服务](basics/terminal.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端性能优化](web-performance.md)

你刚给预告区预留了空间。怎样用测量支持「这个修改减少了页面跳动」？Lighthouse 可以在受控环境对页面执行一组审计，生成性能指标和改进线索。先带着具体问题打开报告，不必从综合评分开始猜。

## 第一次可以直接用浏览器

按 `practice/09-performance` 的说明，在该目录 `npm install` 后运行 `python -m http.server 8349 --bind 127.0.0.1`。打开 `http://127.0.0.1:8349/`。Chrome 开发者工具中打开 Lighthouse 面板，选择导航加载模式和性能类别。固定设备模式，运行一次。找到 Cumulative Layout Shift（CLS，累计布局偏移）和 Largest Contentful Paint（LCP，最大内容绘制）。

用同样设置对 `http://127.0.0.1:8349/?reserve=1` 再做一次。URL 中唯一改变的参数控制是否预留空间。若一边选手机、一边选桌面，比较里就多了屏幕和设备条件的差异。

## 要重复时改用命令行

保持本机服务运行，在同目录另开终端。以下三条脚本在本工程的 package.json 里已经定义。运行前需确认本机有可用 Chrome。

```sh
npm run baseline
npm run fixed
npm run compare
```

baseline 是修改前的基准，访问没有预留的地址，把 JSON 报告写为 before.json。fixed 是修改后的版本，生成 after.json。compare 只负责读取两份报告打印选中的数值，不会发起新测量。它的核心可以拆成下面几步，在同目录另建 `read-report.cjs` 后执行 `node read-report.cjs`。

```js
const fs = require('node:fs');
const text = fs.readFileSync('before.json', 'utf8');
const report = JSON.parse(text);
const cls = report.audits['cumulative-layout-shift'].numericValue;
console.log('CLS', cls);
```

fs 是 Node 的文件模块。readFileSync 读取报告的文字，JSON.parse 变成对象。先访问 audits，那是按名称保存的各项审计结果。中括号包着字符串键，因为键名里面有连字符。numericValue 是这一项的数值，和该项换算后的评分是两种量。将文件名改成 after.json 再读一次。

## 从几次有波动的数字里做判断

每个地址至少演练三次，每次先把读数记下来，同名报告会被下一次覆盖。下面是手算练习数据，用来说明怎样找中位数。

| 方案 | 三次 LCP，毫秒 | 从小到大排列后取中间值 | 三次 CLS |
| --- | --- | ---: | --- |
| 先不留位置 | 780、850、790 | 790 | 0.09、0.10、0.09 |
| 预留位置 | 795、770、810 | 795 | 0、0、0 |

这一组最清晰的变化是位移降到了零。两组 LCP 只差 5 毫秒，单组内部的波动比它大得多，无法支持「显著加快内容出现」。配套实作单独记录了实际本机样本，设备、浏览器版本和字体不同，数字无需一模一样。

## 报告之外还要看什么

普通导航审计没有覆盖读者打开后十分钟内的所有交互。TBT 是总阻塞时间，刻画测试期间主线程被长任务占用的情况。它能提供交互卡顿的线索，但不能直接当成真实用户 INP。要看点了按钮之后发生什么，还要录制实际交互或采集相应指标。

<details>
<summary>迁移题　改完后 CLS 下降，综合评分却少了两分，应该马上撤回吗？</summary>

先比较相同版本工具下各单项原始数值、设备条件和重复测量范围。确认变化是否可复现，找出受影响的具体资源或任务。若另一项确有明显回退，再评估是否值得这项取舍。单次综合分数无法独自决定。

</details>

[Lighthouse 性能评分如何计算](https://developer.chrome.com/docs/lighthouse/performance/performance-scoring)

## 换个情况，自己判断

两轮 Lighthouse 分数一高一低。第一轮是冷缓存慢网，第二轮是热缓存快网。能否只把差异归功于新代码？

- **A**　能，只要把最高那次留作结果
- **B**　能，分数已经是所有真实用户的平均值
- **C**　不能，应控制条件再多测几轮

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 C。** 缓存、设备和网络会影响测量。先让对照条件一致，才能判断哪些变化和代码有关。

**如果你选了 A**　只挑最好的一次会忽略波动，也没有消除这两次环境的差异。

**如果你选了 B**　这是给定环境中的实验数据，不能替代真实访问分布。

</details>

---

**继续动手**　[用一处可观察的布局偏移练习性能优化](../practice/09-performance/README.md)　·　[独立完成一道变式](../practice/09-performance/README.md#try-f0702)

**原始资料**　[Chrome Developers](https://developer.chrome.com/docs/lighthouse/overview/)

[← 前端性能优化](web-performance.md)　·　[专题目录](README.md)　·　[Web Vitals 与 Core Web Vitals →](web-vitals.md)
