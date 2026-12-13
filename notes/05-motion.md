# 05　动作与图表如何表达变化

[← 上一章](04-style.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-05)　·　[下一章 →](06-quality.md)

> 榜单重新排序后，怎样让读者看清某家店从第几名升到了第几名？

<a id="term-01"></a>

## 前端动画（Web Animation）

**第一次学**　[前端动画怎样让 20% 走到 80%，同时保证数字可信](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/web-animation.md)

**边做边看**　[06.04　一次数据变更，三种动效实现](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/04-motion/README.md#learn-f0501)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/04-motion/README.md#try-f0501)

动画在一段时间内改变元素的可表现属性，用时长、缓动和起止状态表达变化。应避免每一帧都触发昂贵的布局与绘制。

**例子**　做卡片入场时，优先尝试 `transform` 与 `opacity`，在浏览器性能面板观察是否仍频繁布局或掉帧。

**辨析**　这些属性也不能保证流畅。复杂页面仍要实测，并为偏好减少动态效果的用户保留清晰的最终状态。

**合上笔记想一想**　为什么把位移动画改用 transform 后仍需要录制性能数据？

原始资料　[web.dev](https://web.dev/articles/animations-guide)

<a id="term-02"></a>

## GSAP

**第一次学**　[GSAP 怎样把两段动作排在同一条时间线上](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/gsap.md)

**边做边看**　[06.04　一次数据变更，三种动效实现](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/04-motion/README.md#learn-f0502)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/04-motion/README.md#try-f0502)

GSAP 的时间线把多段补间动画放到同一个时间轴上，可以控制先后、重叠和标签，并对整段序列进行暂停、倒放或跳转。

**例子**　让侧栏先滑入 0.4 秒，再用位置参数 `'-=0.1'` 让文字在侧栏动画结束前 0.1 秒开始淡入。

**辨析**　多个独立定时器较难保证变速或暂停后仍同步。若业务允许随时关闭，最好让整组动作共享控制。

**合上笔记想一想**　侧栏动作从零时刻开始，示例文字将在第几秒出现？

原始资料　[gsap.com](https://gsap.com/docs/v3/GSAP/Timeline/)

<a id="term-03"></a>

## Framer Motion（现称 Motion for React）

**第一次学**　[Framer Motion（Motion for React）如何让组件在消失前动完](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/motion-react.md)

**边做边看**　[06.04　一次数据变更，三种动效实现](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/04-motion/README.md#learn-f0503)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/04-motion/README.md#try-f0503)

Motion for React 为组件声明进场、更新和离场动画。`AnimatePresence` 根据子元素的移除保留离场节点，直到 `exit` 动画完成。

**例子**　删除一条通知时，给通知组件使用稳定的消息编号作为 `key`，使原通知淡出后再真正移出页面。

**辨析**　若动画管理组件也跟着条件一起被卸载，便无法继续管理离场。列表中还要避免用会变化的位置作标识。

**合上笔记想一想**　为什么删除通知时写了 exit，组件却仍会瞬间消失？

原始资料　[motion.dev](https://motion.dev/docs/react-animate-presence)

<a id="term-04"></a>

## Anime.js

**第一次学**　[Anime.js 如何让三根进度条依次出发](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/animejs.md)

**边做边看**　[06.04　一次数据变更，三种动效实现](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/04-motion/README.md#learn-f0504)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/04-motion/README.md#try-f0504)

Anime.js 可以为一组目标分配不同的动画参数。`stagger()` 按目标顺序或空间关系计算错开的数值，适合逐项出现等效果。

**例子**　给五张卡片配置 `delay: stagger(80)`，从零开始每张多等 80 毫秒，第五张在 320 毫秒时开始。

**辨析**　错开间隔与单次动画时长需要分别考虑。列表很长时，最后一项可能要等很久才可见。

**合上笔记想一想**　五张卡片每张动画长 200 毫秒，如何算出最后一张的结束时间？

原始资料　[animejs.com](https://animejs.com/documentation/utilities/stagger/)

<a id="term-05"></a>

## 前端图表库（Charting Libraries）

**第一次学**　[前端图表库接到三个数字以后，怎样把它们画成能比较的图](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/chart-libraries.md)

**边做边看**　[06.05　同一张销量表，分别用 D3、Chart.js 和 ECharts 更新](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/05-charts/README.md#learn-f0505)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/05-charts/README.md#try-f0505)

图表库把数据映射为长度、位置、颜色等图形属性，并处理坐标轴和交互。先确定读者要比较什么，再选图形和展示方式。

**例子**　比较三家门店的单量可用共用零基线的条形图，查看每天变化可用按日期排列的折线图。

**辨析**　画在 Canvas 上的像素缺少可直接读取的数据语义。应提供可访问的名称、摘要和必要的数据表。

**合上笔记想一想**　图表肉眼清楚，为什么还值得提供文字摘要或数据表？

原始资料　[chartjs.org](https://www.chartjs.org/docs/latest/general/accessibility.html)

<a id="term-06"></a>

## D3.js（D3）

**第一次学**　[D3.js 如何让数据找到自己的矩形，换顺序以后还认得它](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/d3.md)

**边做边看**　[06.05　同一张销量表，分别用 D3、Chart.js 和 ECharts 更新](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/05-charts/README.md#learn-f0506)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/05-charts/README.md#try-f0506)

D3 提供选择、数据绑定和比例尺等基础工具。数据连接按键匹配数据与元素，可分别处理新增、更新和移除。

**例子**　将 `selection.data(rows, d => d.id).join('rect')` 用于条形图，门店顺序变化后，原条形仍能对应同一个编号。

**辨析**　省略键函数时默认按位置匹配。重新排序后，原位置可能已经属于另一家门店，过渡动画就容易传错信息。

**合上笔记想一想**　榜单排序会变化，为什么应用唯一编号而非数组下标匹配图形？

原始资料　[d3js.org](https://d3js.org/d3-selection/joining)

<a id="term-07"></a>

## Chart.js

**第一次学**　[Chart.js 换一周数据时，为什么要同时更新两组数组](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/chartjs.md)

**边做边看**　[06.05　同一张销量表，分别用 D3、Chart.js 和 ECharts 更新](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/05-charts/README.md#learn-f0507)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/05-charts/README.md#try-f0507)

Chart.js 根据图表类型、标签、数据集和配置在 Canvas 上绘图，适合常见的折线、柱状等统计图。

**例子**　给折线图的标签追加日期，给对应数据集追加当天销量，再调用 `chart.update()`，折线便可延伸到新日期。

**辨析**　若只更新一边，标签和数据点可能错位。替换整份配置前也要留意旧配置中需要保留的选项。

**合上笔记想一想**　新增一天后折线的日期不对，应对照检查哪两组数据？

原始资料　[chartjs.org](https://www.chartjs.org/docs/latest/developers/updates.html)

<a id="term-08"></a>

## ECharts（Apache ECharts）

**第一次学**　[Apache ECharts 怎样靠一份配置描述可以更新的图](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/learn/echarts.md)

**边做边看**　[06.05　同一张销量表，分别用 D3、Chart.js 和 ECharts 更新](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/05-charts/README.md#learn-f0508)　·　[独立练习与参考解法](https://github.com/BuiltByChance/css-dataviz-practice/blob/main/practice/05-charts/README.md#try-f0508)

Apache ECharts 通过选项对象描述坐标轴、系列和交互。用 `setOption` 更新同一图表实例时，可以合并配置并表现数据变化。

**例子**　首次加载时先设置销量系列的名称，取回数据后按同一系列名称传入新值，图表会更新对应的柱形。

**辨析**　默认合并可能保留未再次指定的旧系列。系列会增删时，应使用稳定标识并明确替换范围。

**合上笔记想一想**　接口已经不再返回某组数据，为什么图表上还可能留下旧系列？

原始资料　[echarts.apache.org](https://echarts.apache.org/handbook/en/how-to/data/dynamic-data/)

## 串联练习

回到本章开头的问题，先画出或口述你的处理步骤。

<details>
<summary>对照一个具体场景</summary>

给 A、B 两店分别设置 10 单和 15 单。把 A 改成 18 单后按单量降序排列。检查 A 是否从第二位移到第一位、数值和颜色是否始终跟随同一家店，再用一行文字复述排名变化。

</details>

[← 上一章](04-style.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-05)　·　[下一章 →](06-quality.md)
