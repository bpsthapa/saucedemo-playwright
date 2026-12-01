const { test, expect } = require('../fixtures/fixtures');
const { users, products, customer, messages } = require('../test-data/testData');

test.describe('Checkout', () => {
  // Every checkout test starts logged in, with the backpack in the cart, on the information form
  test.beforeEach(async ({ loginPage, inventoryPage, cartPage }) => {
    await loginPage.open();
    await loginPage.login(users.standard);
    await inventoryPage.addToCart(products.backpack.name);
    await inventoryPage.openCart();
    await cartPage.checkout();
  });

  test('TC07 - checkout with valid information shows order confirmation', { tag: ['@smoke', '@checkout'] }, async ({ page, checkoutPage }) => {
    await checkoutPage.fillInformation(customer);

    // Overview shows the right item total
    await expect(page).toHaveURL(/checkout-step-two\.html/);
    await expect(checkoutPage.itemTotal).toHaveText(`Item total: $${products.backpack.price}`);

    await checkoutPage.finish();
    
    //Complete the checkout flow with valid customer information
    // Verify the order confirmation
    await expect(page).toHaveURL(/checkout-complete\.html/);
    await expect(checkoutPage.completeHeader).toHaveText(messages.orderComplete);
  });

  test('TC08 - checkout without first name shows an error (negative)', { tag: ['@negative', '@checkout'] }, async ({ page, checkoutPage }) => {
    await checkoutPage.fillInformation({ ...customer, firstName: '' });

    await expect(checkoutPage.error).toHaveText(messages.firstNameRequired);
    await expect(page).toHaveURL(/checkout-step-one\.html/);
  });
});