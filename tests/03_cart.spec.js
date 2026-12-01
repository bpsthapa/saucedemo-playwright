const { test, expect } = require('../fixtures/fixtures');
const { users, products, messages } = require('../test-data/testData');

test.describe('Cart', () => {
  test('TC05 - added products appear in the cart with correct count, quantity and price', { tag: ['@smoke', '@cart'] }, async ({ loginPage, inventoryPage, cartPage }) => {
    const selected = [products.backpack, products.bikeLight];

    await loginPage.open();
    await loginPage.login(users.standard);

    for (const product of selected) {
      await inventoryPage.addToCart(product.name);
    }

    await expect(inventoryPage.cartBadge).toHaveText('2');

    await inventoryPage.openCart();
    await expect(cartPage.title).toHaveText('Your Cart');
    await expect(cartPage.items).toHaveCount(2);

    for (const product of selected) {
      const row = cartPage.item(product.name);
      await expect(row.getByTestId('inventory-item-name')).toHaveText(product.name);
      await expect(row.getByTestId('item-quantity')).toHaveText('1');
      await expect(row.getByTestId('inventory-item-price')).toHaveText(`$${product.price}`);
    }
    console.log('Successfully validated the cart items, quantity and price for the added products');
  });

  test('TC06 - Checkout Cart Without Any Checkout Information', { tag: ['@negative', '@cart', '@checkout'] }, async ({ loginPage, inventoryPage, cartPage, checkoutPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard);
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.checkout();
    await checkoutPage.continueButton.click();

    await expect(checkoutPage.error).toBeVisible();
    await expect(checkoutPage.error).toHaveText(messages.firstNameRequired);
  });

});
