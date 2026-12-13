# 06　用 Cypress 验收浏览器里的真实操作

[← 上一章](../05-check/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-06)　·　[下一章 →](../07-stories/README.md)

**验收目标**　在真实页面点击、等待具体请求、核对 DOM，并让失败分支稳定可复现。

**实测**　Cypress 15 内置 Electron 对本机静态站的两条流程

<details>
<summary>本章文件 · 5 份</summary>

- [cypress/e2e/checkout.cy.js](cypress/e2e/checkout.cy.js)
- [cypress.config.cjs](cypress.config.cjs)
- [index.html](index.html)
- [package.json](package.json)
- [quote.json](quote.json)

</details>

<a id="learn-f0604"></a>

**先读懂这一步**　[Cypress](../../learn/cypress.md)

<details>
<summary>先修回顾与原始资料 · Cypress</summary>

**Cypress**　Cypress 可以在浏览器里驱动应用。相连的查询与断言会在超时范围内重试，适合等待异步界面达到可观察的状态。

[docs.cypress.io](https://docs.cypress.io/app/core-concepts/retry-ability)　·　[独立练习](#try-f0604)

</details>

在本章目录开两个终端。第一个执行 `python -m http.server 8346 --bind 127.0.0.1`。浏览器打开 `http://127.0.0.1:8346/`，初始结算按钮禁用。增加一本后显示 12.50 元，点击结算出现订单 B-7。第二个终端执行 `npm install` 和 `npm test`。首次安装要下载对应版本的 Cypress 桌面运行包。交互查看可运行 `npm run open`，选 E2E 和下方测试。

**[cypress.config.cjs](cypress.config.cjs)**

```js
const {defineConfig}=require('cypress');
module.exports=defineConfig({video:false,e2e:{baseUrl:'http://127.0.0.1:8346',supportFile:false}});
```
**[cypress/e2e/checkout.cy.js](cypress/e2e/checkout.cy.js)**

```js
describe('结算',()=>{
  beforeEach(()=>cy.visit('/'));
  it('用户点击后能看到订单号',()=>{
    cy.get('[data-cy=submit]').should('be.disabled');
    cy.get('[data-cy=add]').click();
    cy.get('[data-cy=total]').should('have.text','12.50 元');
    cy.intercept('GET','/quote.json').as('price');
    cy.get('[data-cy=submit]').click();
    cy.wait('@price').its('response.statusCode').should('equal',200);
    cy.get('[data-cy=message]').should('contain','B-7');
  });
  it('服务暂不可用时保留购物车',()=>{
    cy.intercept('GET','/quote.json',{statusCode:503,body:{}}).as('down');
    cy.get('[data-cy=add]').click();
    cy.get('[data-cy=submit]').click();
    cy.wait('@down');
    cy.get('[data-cy=message]').should('contain','报价失败');
    cy.get('[data-cy=total]').should('have.text','12.50 元');
  });
});
```

## 为什么要在点击之前注册拦截

Cypress 会把命令排入队列。第一条只观察真实的 /quote.json，先注册别名再点击，最后等待这一次请求的响应状态。选择器和 should 会在时限内重试，能等到页面渲染出订单号。若先点再注册，快速返回的请求会被漏掉，页面明明已有内容，测试却停在等待别名。不要用固定延时遮蔽顺序问题。

实际联调时，第二次点击有时立刻显示上次的 B-7，测试却等不到请求。浏览器复用了缓存，请求没有进入拦截层。本例为实时报价设置 `fetch('/quote.json',{cache:'no-store'})`，每次点击都向网络层取数。若要测试的正是缓存行为，应另设用例检查缓存命中。

第二条给同一条路径提供 503 测试响应，验证的是浏览器收到错误后保留金额并提示重试。它不能证明一个真实远程订单系统的恢复能力。用 data-cy 作为稳定选择器，单独断言用户可见文字，这样仅换按钮配色不会让用例失效。

[页面实现](index.html) 用一个计数器和一个 fetch。把 quote.json 的 id 临时改成 B-8，应只有首条测试在订单号断言处失败。若两条都失败在访问首页，先检查服务是否在本章目录启动及端口是否正确。若安装了包却缺少可执行程序，运行 `npx cypress verify`，按需执行 `npx cypress install`。

## 独立任务

用例二里模拟第一次报价 503、第二次返回真实文件。要求点击重试后显示 B-7，金额不变。

<details>
<summary>核对拦截次数</summary>

把第二条的拦截规则改为 `cy.intercept({ method:'GET', pathname:'/quote.json', times:1 }, { statusCode:503, body:{} }).as('down')`。保留错误断言后再点一次 submit，使用 `cy.get('[data-cy=message]').should('contain','B-7')` 等待。最后检查金额。若第二次仍报错，确认没有更宽的规则一直返回 503。

</details>

[Cypress 端到端测试](https://docs.cypress.io/app/end-to-end-testing/writing-your-first-end-to-end-test) · [自动重试](https://docs.cypress.io/app/core-concepts/retry-ability) · [网络拦截](https://docs.cypress.io/api/commands/intercept)

## 分项练习

先合上示例，完成下列改写或推演，再展开核对。每次保留一份能证明结果的记录，例如测试输出、前后对照或时序图。

<a id="try-f0604"></a>

### Cypress

第一次结算报价返回 503，第二次恢复正常，写一条端到端重试用例。

<details>
<summary>核对做法与结果</summary>

点击之前只拦截第一次请求，等待对应别名并断言价格未丢，第二次恢复真实本地响应并看到 B-7。避免依赖固定等待时间，确认两个请求确实发出。

[回看讲解](#learn-f0604)

</details>

---

[← 上一章](../05-check/README.md)　·　[从零学](../../learn/README.md)　·　[专题首页](../../README.md)　·　[按词找练习](../index.md)　·　[本章自测](../quiz.md#quiz-06)　·　[下一章 →](../07-stories/README.md)
