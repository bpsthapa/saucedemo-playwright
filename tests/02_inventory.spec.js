const { test, expect } = require('../fixtures/fixtures');
const { users } = require('../test-data/testData');
const validProductCount = 6;

test.describe('Products page', () => {
  test('TC04 - Verify the products page shows the product list', { tag: ['@smoke', '@inventory'] }, async ({ page, loginPage, inventoryPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(inventoryPage.items).toHaveCount(validProductCount);

    // Every product shows a name, a price and an "Add to cart" button
    for (const item of await inventoryPage.items.all()) {
      await expect(item.getByTestId('inventory-item-name')).not.toBeEmpty();
      await expect(item.getByTestId('inventory-item-price')).toHaveText(/^\$\d+\.\d{2}$/);
      await expect(item.getByRole('button', { name: 'Add to cart' })).toBeVisible();
    }
  });
});