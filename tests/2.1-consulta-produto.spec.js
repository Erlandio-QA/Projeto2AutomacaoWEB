const { test, expect } = require('@playwright/test');

test('Consultar produto e chegar até o carrinho mantendo nome e preço', async ({ page }) => {
  const nomeProduto = 'Square, Vanilla, White String';
  const precoProduto = '$14.85';

  // 1. Acessa a loja
  await page.goto('https://www.makemyfreshener.com/shop/stock-shape-car-air-fresheners');

// Fecha o popup de newsletter automaticamente, se ele aparecer, sem travar o teste
await page.addLocatorHandler(
  page.getByRole('button', { name: 'Close dialog' }),
  async (locator) => {
    await locator.click();
  }
);

  // 2. Consulta o produto (escolhe a forma)
  await page.getByRole('button', { name: 'Square' }).click();

  // 3. Escolhe a fragrância (isso adiciona o item ao carrinho automaticamente)
  await page.getByRole('combobox', { name: 'Add new fragrance' }).selectOption('Vanilla');

  // 4. Valida nome e preço na tela de Detalhes
  await expect(page.getByText(nomeProduto).first()).toBeVisible();
  await expect(page.getByText(`Item Total: ${precoProduto}`)).toBeVisible();

  // 5. Vai para o carrinho completo
  await page.getByRole('link', { name: 'Cart Button' }).click();

  // 6. Valida que nome e preço continuam os mesmos no carrinho
  await expect(page.locator('p:visible', { hasText: nomeProduto }).first()).toBeVisible();
  await expect(page.locator('*:visible', { hasText: precoProduto }).first()).toBeVisible();
});