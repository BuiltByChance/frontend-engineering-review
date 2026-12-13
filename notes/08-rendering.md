# 08　页面在什么时候生成

[← 上一章](07-production.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-08)　·　[下一章 →](09-delivery.md)

> 同一商城的帮助中心、商品详情、账户余额和交互式筛选器，适合共享同一种渲染方式吗？

<a id="term-01"></a>

## 元框架（Meta-Framework）

**第一次学**　[元框架做了什么，为什么新建一个文件就能多一个网址](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/meta-frameworks.md)

**边做边看**　[07.01　Next.js 用三只时钟分辨静态生成、请求渲染与增量再生成](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#learn-f0801)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#try-f0801)

元框架建立在界面库或框架之上，为路由、数据获取、页面渲染、构建与部署提供组合方案。开发者可以围绕页面组织业务。

**例子**　做文章站时，底层组件负责正文和评论外观，元框架负责把文章地址映射到页面并决定何时读取内容。

**辨析**　部分能力依赖服务端运行环境。若发布目标只支持静态文件，选型时就要检查哪些功能可以导出。

**合上笔记想一想**　为什么路由和部署方式可能比组件语法更能影响元框架选型？

原始资料　[react.dev](https://react.dev/learn/creating-a-react-app)

<a id="term-02"></a>

## Next.js（React）

**第一次学**　[Next.js 怎样把一张商品页分给服务器和浏览器](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/nextjs.md)

**边做边看**　[07.01　Next.js 用三只时钟分辨静态生成、请求渲染与增量再生成](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#learn-f0802)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#try-f0802)

Next.js 的 App Router 默认用服务端组件组织页面和布局。需要状态、事件和浏览器能力的部分，可通过 `'use client'` 划定客户端模块边界。

**例子**　服务端读取商品介绍，把可序列化的商品编号传给收藏按钮。只有按钮等交互部分需要在客户端处理点击。

**辨析**　客户端组件也能参与首次 HTML 预渲染。依赖 `window` 的初始化要考虑实际执行时机。

**合上笔记想一想**　为什么声明了客户端组件，首次渲染时直接读取 window 仍可能失败？

原始资料　[nextjs.org](https://nextjs.org/docs/app/getting-started/server-and-client-components)

<a id="term-03"></a>

## Nuxt.js（Nuxt，Vue）

**第一次学**　[Nuxt.js 里一个 Vue 页面怎样在服务器取一次数据，点击再取一次](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/nuxt.md)

**边做边看**　[07.02　Nuxt 把服务端页面、纯客户端工作台和静态帮助放在一起](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/02-nuxt/README.md#learn-f0803)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/02-nuxt/README.md#try-f0803)

Nuxt 基于 Vue，提供文件路由、数据获取和通用渲染。服务端先生成 HTML，浏览器再执行相应代码以接管交互，这一步称为水合。

**例子**　文章标题可随首个响应到达，按钮则在客户端接管后响应点击。读取本地存储等操作可安排在挂载后执行。

**辨析**　若两端首次输出依赖不同的随机值或时间，可能出现水合不一致。可把首屏需要的数据传给客户端复用。

**合上笔记想一想**　页面明明已经显示出来，为什么按钮还需要等片刻才响应？

原始资料　[nuxt.com](https://nuxt.com/docs/4.x/getting-started/introduction)

<a id="term-04"></a>

## 混合渲染模式（Hybrid Rendering）

**第一次学**　[混合渲染模式怎样为同一个站点分配不同生成时机](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/hybrid-rendering.md)

**边做边看**　[07.01　Next.js 用三只时钟分辨静态生成、请求渲染与增量再生成](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#learn-f0804)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#try-f0804)

混合渲染允许同一应用为不同路由或区域选择生成时机和缓存方式。关键条件是数据新鲜度、共享范围与交互需求。

**例子**　在 Nuxt 中可通过 `routeRules` 让帮助页预渲染，并让内部工具页采用客户端渲染，公开目录则根据更新频率配置缓存。

**辨析**　对访客可共享的页面和依赖登录身份的页面要分别设计缓存。还应确认部署环境支持所选策略。

**合上笔记想一想**　为什么公开产品目录和个人订单页不宜直接共用同一个缓存策略？

原始资料　[nuxt.com](https://nuxt.com/docs/4.x/guide/concepts/rendering)

<a id="term-05"></a>

## CSR（Client-Side Rendering，客户端渲染）

**第一次学**　[CSR 客户端渲染为什么收到 200 仍然可能是空白页](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/csr.md)

**边做边看**　[07.02　Nuxt 把服务端页面、纯客户端工作台和静态帮助放在一起](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/02-nuxt/README.md#learn-f0805)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/02-nuxt/README.md#try-f0805)

客户端渲染把主要界面的生成交给浏览器。浏览器先取得网页入口和必要脚本，再获取数据并更新 DOM。

**例子**　后台报表先显示骨架，数据返回后才绘制图表。切换筛选条件可以只更新对应区域，不必重新加载整个文档。

**辨析**　首屏内容可能依赖多次下载与脚本执行。可检查初始 HTML 中是否已有正文，并提供加载、失败和空结果状态。

**合上笔记想一想**　为什么浏览器已收到成功的页面响应，用户却还在等待正文？

原始资料　[nextjs.org](https://nextjs.org/docs/pages/building-your-application/rendering/client-side-rendering)

<a id="term-06"></a>

## SSR（Server-Side Rendering，服务端渲染）

**第一次学**　[SSR 服务端渲染为什么要等这次请求到来](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/ssr.md)

**边做边看**　[07.01　Next.js 用三只时钟分辨静态生成、请求渲染与增量再生成](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#learn-f0806)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#try-f0806)

服务端渲染按请求生成页面 HTML，可以结合本次请求的上下文取数。浏览器收到内容后，仍可下载脚本接管后续交互。

**例子**　在 Next.js 的 Pages Router 中，`getServerSideProps` 可在每次请求时读取当次数据，再将页面结果返回给浏览器。

**辨析**　服务端查询较慢会拖长响应等待。传给页面的属性可能出现在浏览器里，敏感信息应留在服务端。

**合上笔记想一想**　服务端执行了取数逻辑，为什么仍要审查传给页面的字段？

原始资料　[nextjs.org](https://nextjs.org/docs/pages/building-your-application/rendering/server-side-rendering)

<a id="term-07"></a>

## SSG（Static Site Generation，静态站点生成）

**第一次学**　[SSG 静态站点生成，把哪一次计算提前了](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/ssg.md)

**边做边看**　[07.01　Next.js 用三只时钟分辨静态生成、请求渲染与增量再生成](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#learn-f0807)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#try-f0807)

静态站点生成把页面生成工作提前到构建阶段。构建得到的 HTML 能被重复分发，适合内容相对稳定且可公开共享的页面。

**例子**　帮助中心在构建时生成每篇说明。读者打开页面时可直接获取静态文件，搜索和反馈按钮仍能通过脚本工作。

**辨析**　内容源修改后，已发布的静态 HTML 不会自行同步。需要重新构建部署，或另行引入更新机制。

**合上笔记想一想**　作者已修正文稿，为什么读者刷新静态帮助页仍看到原文？

原始资料　[nextjs.org](https://nextjs.org/docs/pages/building-your-application/rendering/static-site-generation)

<a id="term-08"></a>

## ISR（Incremental Static Regeneration，增量静态再生成）

**第一次学**　[ISR 增量静态再生成的五秒，为什么等完还会看到旧价格](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/isr.md)

**边做边看**　[07.01　Next.js 用三只时钟分辨静态生成、请求渲染与增量再生成](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#learn-f0808)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#try-f0808)

增量静态再生成允许已缓存的页面在上线后按规则重新生成，减少每次内容变化都重建整个站点的开销。

**例子**　以 Next.js 的按时间再验证为例，设为 60 秒后，过期后的首次访问仍可获得旧页，同时触发后台再生成。成功后后续访问才看到新页。

**辨析**　时间间隔没有保证页面准时刷新。没有请求或生成失败时，旧版本可能保留更久。

**合上笔记想一想**　第 61 秒才有首位访问者，为什么他仍可能读到旧内容？

原始资料　[nextjs.org](https://nextjs.org/docs/app/guides/incremental-static-regeneration)

<a id="term-09"></a>

## API 路由（API Routes）

**第一次学**　[API 路由怎么让同一站点既会返回网页，也会返回数据](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/learn/api-routes.md)

**边做边看**　[07.01　Next.js 用三只时钟分辨静态生成、请求渲染与增量再生成](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#learn-f0809)　·　[独立练习与参考解法](https://github.com/BuiltByChance/rendering-platforms-practice/blob/main/practice/01-next/README.md#try-f0809)

API 路由把特定路径和 HTTP 方法映射到服务端处理函数，可在同一工程内提供数据响应。处理函数负责校验请求、授权和返回结果。

**例子**　Next.js 的 Pages Router 可用 `pages/api/items.ts`，App Router 可用 `app/api/items/route.ts` 导出 `GET`，二者是不同路由体系中的示例。

**辨析**　客户端可直接请求公开地址。动态处理依赖能执行服务端代码的环境，纯静态托管不能按请求替它执行。

**合上笔记想一想**　项目导出成静态文件后，为何动态提交接口还需要独立的运行环境？

原始资料　[nextjs.org · 1](https://nextjs.org/docs/pages/building-your-application/routing/api-routes) · [nextjs.org · 2](https://nextjs.org/docs/app/getting-started/route-handlers)

## 串联练习

回到本章开头的问题，先画出或口述你的处理步骤。

<details>
<summary>对照一个具体场景</summary>

把帮助中心在构建时生成，允许短暂过期的商品介绍按需再生成。个人资料按请求鉴权并隔离缓存，筛选器由客户端响应输入。分别查看原始 HTML 和脚本执行后的 DOM，标记哪些内容能在脚本加载前出现。

</details>

[← 上一章](07-production.md)　·　[目录](../README.md)　·　[本章自测](../quiz.md#test-08)　·　[下一章 →](09-delivery.md)
