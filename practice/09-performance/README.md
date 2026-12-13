# 09　用一处可观察的布局偏移练习性能优化

[← 上一章](../08-styleguide/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-09)

**验收目标**　在相同页面做单变量对照，解释 CLS 变化，区分实验室负载与真实用户交互指标。

**实测**　Chrome、Lighthouse 13 与 web-vitals 5 的本地样本。没有线上用户数据

<details>
<summary>本章文件 · 3 份</summary>

- [compare.cjs](compare.cjs)
- [index.html](index.html)
- [package.json](package.json)

</details>

## 先复现再改

<a id="learn-f0701"></a>

**先读懂这一步**　[前端性能优化](../../learn/web-performance.md)

<details>
<summary>先修回顾与原始资料 · 前端性能优化</summary>

**前端性能优化（Web Performance）**　性能优化要先定位用户在等什么。以首屏大图为例，可以把首字节等待、资源发现延迟、下载时间和下载完成后的渲染延迟分开测量。

[web.dev](https://web.dev/articles/optimize-lcp)　·　[独立练习](#try-f0701)

</details>

安装 Node.js 24 和 Chrome。执行 `npm install`，再运行 `python -m http.server 8349 --bind 127.0.0.1`。先访问 `http://127.0.0.1:8349/`，等两秒再点按钮。注意预告出现后「加入清单」的位置。然后访问 `http://127.0.0.1:8349/?reserve=1`。两页都在 1.1 秒后插入预告，只有后者提前保留 112 像素的空间。不要在加载瞬间点击，以免交互窗口影响布局偏移统计。

**[index.html](index.html)**

```html
<!doctype html><html lang="zh-CN"><meta charset="utf-8">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>实验书店</title>
<style>
body{margin:1rem auto;max-width:38rem;font:18px/1.7 system-ui;padding:0 1rem}
#offer:not(:empty){background:#ecf5f3;color:#164f4a;height:112px}
button{font:inherit}
</style>
<h1>实验书店</h1>
<div id="offer"></div>
<script>
const offer=document.querySelector('#offer');
if(new URLSearchParams(location.search).get('reserve')==='1')offer.style.minHeight='112px';
</script>
<section>
  <h2>本周书单</h2>
  <p>设计一本给初学者的 Web 手册，阅读样章后再决定是否加入清单。</p>
  <button id="add">加入清单</button><p id="count">0 本</p>
  <p>序章 · 浏览器如何呈现文本</p>
  <p>第一章 · 让页面可以交互</p>
  <p>第二章 · 服务器如何回答</p>
</section>
<script src="./node_modules/web-vitals/dist/web-vitals.iife.js"></script>
<script>
let total=0;
document.querySelector('#add').onclick=()=>{
  document.querySelector('#count').textContent=(++total)+' 本';
};
for(const observe of [webVitals.onCLS,webVitals.onLCP,webVitals.onINP]){
  observe(m=>console.log(m.name,m.value,m.rating),{reportAllChanges:true});
}
setTimeout(()=>{offer.textContent='新书预告 · 周五上架'},1100);
</script></html>
```

浏览器先布局，再绘制。没有尺寸的晚到内容会把下方的大块已显示区域推开。预留位置改变了首次布局，不必等数据到了才挪动按钮。真实图片可设置准确的 width、height 或 aspect-ratio。不合适的固定高度在文案换行时可能溢出，需用长文案和窄屏复测。

## Lighthouse 固定条件跑两组

<a id="learn-f0702"></a>

**先读懂这一步**　[Lighthouse](../../learn/lighthouse.md)

<details>
<summary>先修回顾与原始资料 · Lighthouse</summary>

**Lighthouse**　Lighthouse 在指定环境中自动审核性能、可访问性等项目，输出分项结果与改进建议，适合建立可重复的实验室基线。

[Chrome Developers](https://developer.chrome.com/docs/lighthouse/overview/)　·　[独立练习](#try-f0702)

</details>

保持本地服务运行，在第二个终端同目录依次执行下列三行。若 CLI 找不到 Chrome，按平台指定 CHROME_PATH，或改用浏览器开发者工具的 Lighthouse 面板，以相同设备和网络模拟分别分析两个 URL。

```sh
npm run baseline
npm run fixed
npm run compare
```

**[compare.cjs](compare.cjs)**

```js
const fs=require('node:fs');
for(const file of ['before.json','after.json']){
  const report=JSON.parse(fs.readFileSync(file,'utf8'));
  const read=k=>report.audits[k].numericValue;
  console.log(file,{CLS:read('cumulative-layout-shift'),
    LCP_ms:read('largest-contentful-paint'),TBT_ms:read('total-blocking-time')});
}
```

对每个地址重复三次、记录各自中位数。读报告的具体数值与诊断项，优先比较 cumulative-layout-shift，预留版应明显降低，理想情况下为 0。LCP 受本地负载与模拟节流影响，不要保证每次都变好，也不要只看汇总评分。如果 CLS 两边都为 0，检查是否打开了同一 URL、是否在采集结束后才插入内容，在 Performance 录制中定位 Layout Shift 条目。

本章配套代码的本机示范记录如下。Lighthouse 13 对每个地址各运行三次，CLS 三轮都从约 0.094 降到 0，LCP 的中位数约从 781 毫秒变成 782 毫秒。结论是这个修改减少了位移，无法据此声称内容更早绘制。设备、版本、字体与视口都会影响数字，你的实验只需对照方向和发生原因。

## Web Vitals 看用户真正经历的过程

<a id="learn-f0703"></a>

**先读懂这一步**　[Web Vitals 与 Core Web Vitals](../../learn/web-vitals.md)

<details>
<summary>先修回顾与原始资料 · Web Vitals 与 Core Web Vitals</summary>

**Web Vitals 与 Core Web Vitals**　Web Vitals 是度量网页体验的一组指标。核心指标 LCP 反映主要内容呈现速度，INP 反映交互响应，CLS 反映视觉稳定性。

[web.dev](https://web.dev/articles/vitals)　·　[独立练习](#try-f0703)

</details>

| 指标 | 取样的体验 | 常用良好阈值 | 对应诊断 |
| --- | --- | --- | --- |
| LCP | 最大可见内容绘制 | ≤ 2.5 秒 | 查看关键资源何时发现、下载与绘制 |
| INP | 点击、按键等交互到下次绘制的响应性 | ≤ 200 毫秒 | 看主线程排队、处理函数和后续渲染 |
| CLS | 非预期布局偏移的累计程度 | ≤ 0.1 | 找到移动的元素与它上方后来插入的内容 |

在 Console 保留日志，等预告出现，按几次按钮再切到另一个标签页。观察 onLCP、onCLS、onINP 回调。`reportAllChanges` 用于诊断中间值，不能把一位用户的一串更新都当成独立页面访问。没有发生交互的页面可能没有 INP。Lighthouse 默认导航报告中的 TBT 反映主线程阻塞，不能当作真实用户 INP。

线上常按移动和桌面分开统计，以访问样本的第 75 百分位判断。实验室里这两次加载只能支持对单个改动的解释。若要做真实监控，先明确同意、采样、匿名化、版本与聚合口径。本示例仅输出到本机 Console。

## 独立任务

把预告移到列表下方，删除预留高度，记录首次绘制、可见内容位移和按钮体验。然后加入一张会延迟加载的封面，自行设计不移动标题的方案。

<details>
<summary>应能解释的差别</summary>

移到普通内容末尾时，上方已显示的区域无需移动，CLS 可能很低，但这不代表预告更早可见。封面应在资源到达前已知比例，并核对响应式尺寸。只把插入延迟拉长到一次检测结束后，真实用户稍后仍会看到跳动，不能算修复。

</details>

[Chrome Lighthouse](https://developer.chrome.com/docs/lighthouse/overview) · [Web Vitals 指标与阈值](https://web.dev/articles/vitals) · [web-vitals 回调](https://github.com/GoogleChrome/web-vitals)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0701"></a>

### 前端性能优化（Web Performance）

为延迟出现的预告预留高度。如何判断改动真的减轻了页面跳动？

<details>
<summary>核对做法与结果</summary>

在相同视口、缓存和网络条件下分别重复采集两组数据。对照布局偏移记录中移动的节点与 CLS。另查 LCP 和交互，不能只靠把内容延后到测量结束。

[回看讲解](#learn-f0701)

</details>

<a id="try-f0702"></a>

### Lighthouse

各导出一次预留空间前后的 Lighthouse JSON，并给比较脚本喂一个错误文件名。

<details>
<summary>核对做法与结果</summary>

compare.cjs 默认读取 before.json 和 after.json。先解决路径与报告格式，再对照具体 audit 的 numericValue 和单位。使用多轮结果，不能用单个总分推断原因。

[回看讲解](#learn-f0702)

</details>

<a id="try-f0703"></a>

### Web Vitals 与 Core Web Vitals

同时观察 LCP、INP 与 CLS。某次只打开页面没有交互，INP 缺失应如何记录？

<details>
<summary>核对做法与结果</summary>

无交互样本不能填成零延迟。按页面访问去重，分端汇总第 75 百分位。良好参考线为 LCP 2.5 秒、INP 200 毫秒、CLS 0.1，实验室 TBT 不能代替真实交互数据。

[回看讲解](#learn-f0703)

</details>

---

[← 上一章](../08-styleguide/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-09)
