const { Given, When, Then } = require('@cucumber/cucumber');
const { ShopPage } = require('../../pages/ShopPage');
const { CartPage } = require('../../pages/CartPage');

Given('que estou na loja de air fresheners', async function () {
  this.shopPage = new ShopPage(this.page);
  await this.shopPage.goto();
});

When('eu escolho a forma {string}', async function (forma) {
  await this.shopPage.escolherForma(forma);
});

When('eu escolho a fragrância {string}', async function (fragrancia) {
  await this.shopPage.escolherFragrancia(fragrancia);
});

Then('o nome {string} e o preço {string} devem aparecer nos detalhes', async function (nomeProduto, precoProduto) {
  await this.shopPage.validarNomeEPrecoNosDetalhes(nomeProduto, precoProduto);
});

When('eu vou para o carrinho', async function () {
  await this.shopPage.irParaCarrinho();
  this.cartPage = new CartPage(this.page);
});

Then('o nome {string} e o preço {string} devem continuar aparecendo no carrinho', async function (nomeProduto, precoProduto) {
  await this.cartPage.validarNomeEPreco(nomeProduto, precoProduto);
});