const { Given, When, Then } = require('@cucumber/cucumber');
const { expect } = require('@playwright/test');

Given('que estou na loja de air fresheners', async function () {
  await this.page.goto('https://www.makemyfreshener.com/shop/stock-shape-car-air-fresheners');

  await this.page.addLocatorHandler(
    this.page.getByRole('button', { name: 'Close dialog' }),
    async (locator) => {
      await locator.click();
    }
  );
});

When('eu escolho a forma {string}', async function (forma) {
  await this.page.getByRole('img', { name: forma, exact: true }).click();
});

When('eu escolho a fragrância {string}', async function (fragrancia) {
  await this.page.getByRole('combobox', { name: 'Add new fragrance' }).selectOption(fragrancia);
});

Then('o nome {string} e o preço {string} devem aparecer nos detalhes', async function (nomeProduto, precoProduto) {
  await expect(this.page.getByText(nomeProduto).first()).toBeVisible();
  await expect(this.page.getByText(`Item Total: ${precoProduto}`)).toBeVisible();
});

When('eu vou para o carrinho', async function () {
  await this.page.getByRole('link', { name: 'Cart Button' }).click();
});

Then('o nome {string} e o preço {string} devem continuar aparecendo no carrinho', async function (nomeProduto, precoProduto) {
  await expect(this.page.locator('p:visible', { hasText: nomeProduto }).first()).toBeVisible();
  await expect(this.page.locator('*:visible', { hasText: precoProduto }).first()).toBeVisible();
});