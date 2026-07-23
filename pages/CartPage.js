const { expect } = require('@playwright/test');

class CartPage {
  constructor(page) {
    this.page = page;
  }

  async validarNomeEPreco(nomeProduto, precoProduto) {
    await expect(this.page.locator('p:visible', { hasText: nomeProduto }).first()).toBeVisible();
    await expect(this.page.locator('*:visible', { hasText: precoProduto }).first()).toBeVisible();
  }
}

module.exports = { CartPage };