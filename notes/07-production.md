# 07　线上页面为何变慢或出错

[← 上一章](06-quality.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-07)　·　[下一章 →](08-rendering.md)

> 测试机加载很快，用户却说页面慢、按钮卡、保存无反应，怎样区分这些症状？

<a id="term-01"></a>

## 前端性能优化（Web Performance）

**第一次学**　[前端性能优化怎样从一个会挪动的按钮开始](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/web-performance.md)

**边做边看**　[04.09　用一处可观察的布局偏移练习性能优化](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/09-performance/README.md#learn-f0701)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/09-performance/README.md#try-f0701)

性能优化要先定位用户在等什么。以首屏大图为例，可以把首字节等待、资源发现延迟、下载时间和下载完成后的渲染延迟分开测量。

**例子**　网络记录显示图片只下载了 0.2 秒，却在脚本执行两秒后才开始请求。让浏览器从初始 HTML 发现图片更值得先试。

**辨析**　继续压缩图片只能改善下载这一段。改动后要重新测量总耗时，以防瓶颈转到其他环节。

**合上笔记想一想**　首屏大图只有几十 KB 却很晚出现，除了文件大小还应查什么？

原始资料　[web.dev](https://web.dev/articles/optimize-lcp)

<a id="term-02"></a>

## Lighthouse

**第一次学**　[Lighthouse 怎样读一次性能报告，并做有意义的前后对照](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/lighthouse.md)

**边做边看**　[04.09　用一处可观察的布局偏移练习性能优化](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/09-performance/README.md#learn-f0702)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/09-performance/README.md#try-f0702)

Lighthouse 在指定环境中自动审核性能、可访问性等项目，输出分项结果与改进建议，适合建立可重复的实验室基线。

**例子**　固定页面、设备模拟和网络设置，在优化前后各运行多次，比较首屏指标和报告中的阻塞资源。

**辨析**　单次得分受机器负载和环境影响。实验室结果不能直接代表真实使用者在不同设备上的体验分布。

**合上笔记想一想**　为什么发布后仍需收集用户数据，即使本地审核分数很高？

原始资料　[Chrome Developers](https://developer.chrome.com/docs/lighthouse/overview/)

<a id="term-03"></a>

## Web Vitals 与 Core Web Vitals

**第一次学**　[Web Vitals 把「页面体验不好」拆成三个能分别测量的问题](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/learn/web-vitals.md)

**边做边看**　[04.09　用一处可观察的布局偏移练习性能优化](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/09-performance/README.md#learn-f0703)　·　[独立练习与参考解法](https://github.com/BuiltByChance/frontend-engineering-review/blob/main/practice/09-performance/README.md#try-f0703)

Web Vitals 是度量网页体验的一组指标。核心指标 LCP 反映主要内容呈现速度，INP 反映交互响应，CLS 反映视觉稳定性。

**例子**　按移动端和桌面端分别看第 75 百分位，良好阈值依次为不超过 2.5 秒、200 毫秒和 0.1，CLS 没有时间单位。

**辨析**　要分别评估三项。页面很快显示出来，用户点击后仍可能等待很久，平均值还可能掩盖慢设备。

**合上笔记想一想**　页面初次显示快但点击迟钝，重点查哪一项及其良好阈值？

原始资料　[web.dev](https://web.dev/articles/vitals)

<a id="term-04"></a>

## 前端监控（Real User Monitoring，RUM）

**第一次学**　[前端监控，用户点了一次查书，浏览器等了多久](https://github.com/BuiltByChance/observability-practice/blob/main/learn/real-user-monitoring.md)

**边做边看**　[17.05　浏览器里点一次失败，用请求编号找到同一条服务端日志](https://github.com/BuiltByChance/observability-practice/blob/main/practice/05-browser/README.md#learn-f0704)　·　[独立练习与参考解法](https://github.com/BuiltByChance/observability-practice/blob/main/practice/05-browser/README.md#try-f0704)

前端监控收集异常、性能与请求信息。真实用户监测在实际访问中采样，把指标和页面、版本、设备等维度关联起来。

**例子**　新版首页整体数据稳定，但按设备分组后发现只有旧款手机的交互延迟变高。接着在相近设备上尝试复现。

**辨析**　样本量、采样率和用户构成都会影响比较。只采集诊断必要的字段，避免把用户输入或身份凭据带入日志。

**合上笔记想一想**　总体指标几乎没变，如何判断一次更新是否影响了特定用户群？

原始资料　[web.dev](https://web.dev/articles/vitals-field-measurement-best-practices)

<a id="term-05"></a>

## Sentry

**第一次学**　[Sentry 从一次 503 追到经过筛选的错误事件](https://github.com/BuiltByChance/observability-practice/blob/main/learn/sentry.md)

**边做边看**　[17.05　浏览器里点一次失败，用请求编号找到同一条服务端日志](https://github.com/BuiltByChance/observability-practice/blob/main/practice/05-browser/README.md#learn-f0705)　·　[独立练习与参考解法](https://github.com/BuiltByChance/observability-practice/blob/main/practice/05-browser/README.md#try-f0705)

Sentry 可采集前端异常并呈现调用栈。Source Map 描述发布脚本与源文件的位置关系，帮助把压缩后的错误还原到可读代码。

**例子**　线上报告指向 `app.js` 第一行某一列。将该次构建对应的映射上传并正确关联后，新事件可定位到原组件中的具体行。

**辨析**　即使文件名相同，另一轮构建的代码位置也可能已经不同。应让映射与实际发布的产物一一对应。

**合上笔记想一想**　为什么上传了开发环境生成的 Source Map，线上堆栈仍可能指错位置？

原始资料　[docs.sentry.io](https://docs.sentry.io/platforms/javascript/sourcemaps/)

<a id="term-06"></a>

## LogRocket

**第一次学**　[LogRocket 先记录一次可查找的操作，再理解会话回放](https://github.com/BuiltByChance/observability-practice/blob/main/learn/logrocket.md)

**边做边看**　[17.06　给 LogRocket 和 New Relic 定义同一个可核对的页面动作](https://github.com/BuiltByChance/observability-practice/blob/main/practice/06-rum/README.md#learn-f0706)　·　[独立练习与参考解法](https://github.com/BuiltByChance/observability-practice/blob/main/practice/06-rum/README.md#try-f0706)

LogRocket 可通过记录 DOM 及其变化重建会话，帮助理解错误发生前后用户进行了哪些操作、界面显示了什么。

**例子**　回放显示提示框遮住了提交按钮。若某块区域包含私人资料，可用 `data-private` 让回放保留空间而隐藏内容。

**辨析**　页面遮罩只处理相应采集通道。启用回放前还需分别评估网络数据、日志、用户告知和采集范围。

**合上笔记想一想**　为表单设置了回放遮罩，为什么仍应检查日志和网络记录？

原始资料　[docs.logrocket.com](https://docs.logrocket.com/reference/dom)

<a id="term-07"></a>

## New Relic

**第一次学**　[New Relic 把每次查书变成可分组统计的页面动作](https://github.com/BuiltByChance/observability-practice/blob/main/learn/new-relic.md)

**边做边看**　[17.06　给 LogRocket 和 New Relic 定义同一个可核对的页面动作](https://github.com/BuiltByChance/observability-practice/blob/main/practice/06-rum/README.md#learn-f0707)　·　[独立练习与参考解法](https://github.com/BuiltByChance/observability-practice/blob/main/practice/06-rum/README.md#try-f0707)

New Relic 的浏览器监测通过页面端代理收集加载、交互、异步请求和 JavaScript 错误等信息，便于从整体趋势下钻到具体页面。

**例子**　发现结算页变慢后，先看异步请求耗时是否也升高，再核对客户端处理时间和同一时段的服务端记录。

**辨析**　浏览器观测到的请求时间还包含网络等待等开销。仅凭这一数值，很难确定是服务端处理慢还是传输慢。

**合上笔记想一想**　为什么浏览器记录到的请求耗时不能直接当成后端执行时间？

原始资料　[docs.newrelic.com](https://docs.newrelic.com/docs/browser/browser-monitoring/getting-started/introduction-browser-monitoring/)

<a id="term-08"></a>

## 前端安全（Browser Security）

**第一次学**　[前端安全从一行书名开始](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/browser-security.md)

**边做边看**　[01.03　同时排查页面策略、跨源读取和离线缓存](https://github.com/BuiltByChance/browser-dom-practice/blob/main/practice/03-offline/README.md#learn-f0708)　·　[独立练习与参考解法](https://github.com/BuiltByChance/browser-dom-practice/blob/main/practice/03-offline/README.md#try-f0708)

浏览器用源隔离不同站点的脚本和数据。常见 HTTP 地址的源由协议、主机名和端口共同决定，路径不影响同源判断。

**例子**　`https://shop.example/a` 与同站的 `/b` 同源，改为 `https://api.example` 或改用另一个端口便跨源。

**辨析**　浏览器限制脚本读取跨源数据，服务端仍要独立验证身份和权限。隐藏一个页面控件也无法代替授权。

**合上笔记想一想**　同一台服务器运行的两个不同端口，浏览器会把它们视作同源吗？

原始资料　[MDN](https://developer.mozilla.org/en-US/docs/Web/Security/Defenses/Same-origin_policy)

<a id="term-09"></a>

## CSP（Content Security Policy，内容安全策略）

**第一次学**　[CSP 如何决定一张网页能把请求发到哪里](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/csp.md)

**边做边看**　[01.03　同时排查页面策略、跨源读取和离线缓存](https://github.com/BuiltByChance/browser-dom-practice/blob/main/practice/03-offline/README.md#learn-f0709)　·　[独立练习与参考解法](https://github.com/BuiltByChance/browser-dom-practice/blob/main/practice/03-offline/README.md#try-f0709)

CSP 由网站向浏览器声明页面允许使用的资源与执行方式。不同指令可以分别约束脚本、图片和由脚本发起的连接。

**例子**　页面设置 `connect-src 'self'` 后，脚本尝试连接另一个源的 API 会受到限制，控制台通常会指出违反的指令。

**辨析**　即使 API 允许跨源读取，页面自己的连接策略仍可能阻止请求。排查时先看文档响应中的策略。

**合上笔记想一想**　API 的跨源响应头正确，为什么请求仍可能在发出前就被页面策略拦下？

原始资料　[MDN · 1](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CSP) · [MDN · 2](https://developer.mozilla.org/en-US/docs/Web/HTTP/Reference/Headers/Content-Security-Policy/connect-src)

<a id="term-10"></a>

## CORS（Cross-Origin Resource Sharing，跨源资源共享）

**第一次学**　[CORS 为什么接口返回 200，页面却读不到数据](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/cors.md)

**边做边看**　[01.03　同时排查页面策略、跨源读取和离线缓存](https://github.com/BuiltByChance/browser-dom-practice/blob/main/practice/03-offline/README.md#learn-f0710)　·　[独立练习与参考解法](https://github.com/BuiltByChance/browser-dom-practice/blob/main/practice/03-offline/README.md#try-f0710)

CORS 让服务器通过响应头告知浏览器哪些源能读取响应。某些跨源请求会先发送 `OPTIONS` 预检，确认方法和请求头是否获准。

**例子**　前端向另一个源提交 JSON，预检未获准时实际提交可能不会发出。符合简单请求条件的请求则可能已到达服务器。

**辨析**　脚本读不到响应，不能据此断定服务端未执行操作。重试有副作用的操作前先核对服务端结果。

**合上笔记想一想**　一次跨源请求报错后，为什么不能一概认为服务端没有收到请求？

原始资料　[MDN](https://developer.mozilla.org/en-US/docs/Web/HTTP/Guides/CORS)

## 串联练习

回到本章开头的问题，先画出或口述你的处理步骤。

<details>
<summary>对照一个具体场景</summary>

假设某移动页面第 75 百分位的 LCP 为 2.1 秒、INP 为 380 毫秒、CLS 为 0.04。先判定交互响应需要改善，再按页面版本和设备分组，复现点击时的长任务。若请求被浏览器拦截，另查控制台中的策略提示。

</details>

[← 上一章](06-quality.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-07)　·　[下一章 →](08-rendering.md)
