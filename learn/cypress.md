# Cypress 怎样替用户点一次结算，还能等到正确的订单号

[专题首页](../README.md)　·　[从头学](README.md)　·　[配套实作](../practice/06-browser/README.md)　·　[独立练习](../practice/06-browser/README.md#try-f0604)

**第一次读代码**　[基础课](basics/README.md)　·　[术语和符号](basics/symbols.md)　·　[函数、参数、返回值、箭头与回调](basics/functions.md)　·　[对象、数组、循环、解构、map 与展开](basics/js-data.md)

**需要时回看**　[前端测试](frontend-testing.md)　·　[DOM](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/dom.md)　·　[Ajax](https://github.com/BuiltByChance/browser-dom-practice/blob/main/learn/ajax.md)

单独给金额函数传入 1250 和 1，结果正确。用户点击「增加一本」后按钮真的能用吗？点结算后服务器返回的 B-7 会显示出来吗？Cypress 可以在浏览器里访问页面、查找元素、执行操作、观察网络和检查界面。现在把手工过程写成能重复执行的测试。

## 先用手完成一次

在 `practice/06-browser` 开两个终端。窗口甲执行 `python -m http.server 8346 --bind 127.0.0.1`，保持运行。浏览器访问 `http://127.0.0.1:8346/`。应该最初无法结算，点「增加一本」后总价 12.50 元，点「结算」后看到订单 B-7。这个号码来自目录里的 quote.json。

窗口乙用 Node.js 24 运行 `npm install`。首次安装还要获取 Cypress 桌面运行程序。然后 `npm test` 运行配套的成功与失败两条流程。要看交互界面可以用 `npm run open`，选端到端测试（E2E）并打开测试文件。

## 写一条独立的新路径

在副本的 `cypress/e2e` 里创建 `two.cy.js`。输入下面的完整内容。再运行 `npm test`，这条会和原来的用例一起执行。

```js
describe('买两本书', () => {
  it('显示总价与订单号', () => {
    cy.visit('/');
    cy.get('[data-cy="submit"]').should('be.disabled');
    cy.get('[data-cy="add"]').click();
    cy.get('[data-cy="add"]').click();
    cy.get('[data-cy="total"]').should('have.text', '25.00 元');

    cy.intercept('GET', '/quote.json').as('quote');
    cy.get('[data-cy="submit"]').click();
    cy.wait('@quote').its('response.statusCode').should('equal', 200);
    cy.get('[data-cy="message"]').should('contain', 'B-7');
  });
});
```

describe 给一组场景命名。it 里面写一个测试。`cy` 是 Cypress 提供的命令入口。visit 打开页面，根路径 `/` 会和 cypress.config.cjs 中的 baseUrl 组成完整的本机地址。

`cy.get('[data-cy="add"]')` 的外层单引号包住一个 CSS 选择器。方括号在这个选择器里表示按属性找元素。它会找到 HTML 中带有 `data-cy="add"` 的按钮。data-cy 是这个项目为测试约定的自定义标记。click 表示点击。should 表示要求某条件成立。`have.text` 检查整段文本，`contain` 只要求包含指定内容。

## 为什么观察网络要放在点击之前

结算按钮被点到以后立刻执行 fetch。intercept 先登记要观察的请求，GET 是方法，/quote.json 是路径，as 把这条观察规则命名为 quote。此处没有提供替代响应，仍由本机文件服务回答。点击后 wait 等待对应请求，its 沿着属性路径取响应的数字状态码，再确认等于 200。

如果先点击后登记，快请求可能已经过去，页面成功了，测试却一直等不到。另一个常见原因是缓存命中。这份页面获取报价时设置 no-store，便于稳定观察本次请求。最后一行还要等页面把号码写进文本，因为收到网络结果和用户看到结果是两个时刻。

Cypress 会把命令排入队列，按顺序处理。查询和相关断言能在规定时间内重新尝试。一次 click 造成了动作，不能期待 Cypress 反复扣款直到页面通过。不要随便加固定的几秒等待来赌机器速度。

## 再做一次受控失败

打开配套 checkout.cy.js，看第二条里的 `cy.intercept('GET','/quote.json',{statusCode:503,body:{}})`。多出来的第三项对象规定让测试提供 503 响应。这个场景能稳定检查报价失败后出现提示、金额仍保留。它测试浏览器这侧如何处理失败，不涉及真实收款服务。

<details>
<summary>迁移题　报价失败后用户点重试。怎样证明仅第一次失败，第二次看见的是新结果？</summary>

把首次替代限制为一次，第二次让真实文件应答。第一次先断言失败提示和金额，第二次点击前登记新的网络观察，等待成功，再检查消息改变、订单号正确、金额不变。配套实作给出可直接运行的改法。

</details>

[拦截、观察与替代请求](https://docs.cypress.io/api/commands/intercept)

## 换个情况，自己判断

Cypress 测试偶尔在结算后找不到订单号。服务响应时间会变化。哪种等待更接近用户真正需要的结果？

- **A**　重复点击结算直到看到订单号
- **B**　等待请求并重试结果断言
- **C**　始终等 100 毫秒就当作成功

<details>
<summary>选好了，再看每种说法的理由</summary>

**选 B。** 检查与操作结果相关的信号，能区分请求失败和界面尚未显示，也减少对固定耗时的依赖。

**如果你选了 A**　重复业务动作可能产生多笔订单。应该重试观察条件而非反复提交。

**如果你选了 C**　耗时有波动，固定时间既可能不够也没判断订单号是否出现。

</details>

---

**继续动手**　[用 Cypress 验收浏览器里的真实操作](../practice/06-browser/README.md)　·　[独立完成一道变式](../practice/06-browser/README.md#try-f0604)

**原始资料**　[docs.cypress.io](https://docs.cypress.io/app/core-concepts/retry-ability)

[← Mocha](mocha.md)　·　[专题目录](README.md)　·　[前端文档生成 →](component-docs.md)
