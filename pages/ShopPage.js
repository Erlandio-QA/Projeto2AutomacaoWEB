const { expect } = require('@playwright/test');

class ShopPage {
  constructor(page) {
    this.page = page;
  }

  async goto() {
    await this.page.goto('https://www.makemyfreshener.com/shop/stock-shape-car-air-fresheners');

    await this.page.addLocatorHandler(
      this.page.getByRole('button', { name: 'Close dialog' }),
      async (locator) => {
        await locator.click();
      }
    );
  }

  async escolherForma(forma) {
    await this.page.getByRole('img', { name: forma, exact: true }).click();
  }

  async escolherFragrancia(fragrancia) {
    await this.page.getByRole('combobox', { name: 'Add new fragrance' }).selectOption(fragrancia);
  }

  async validarNomeEPrecoNosDetalhes(nomeProduto, precoProduto) {
    await expect(this.page.getByText(nomeProduto).first()).toBeVisible();
    await expect(this.page.getByText(`Item Total: ${precoProduto}`)).toBeVisible();
  }

  async irParaCarrinho() {
    await this.page.getByRole('link', { name: 'Cart Button' }).click();
  }
}

module.exports = { ShopPage };