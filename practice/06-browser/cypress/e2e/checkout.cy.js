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
