const { test, expect } = require('../fixtures/fixtures');
const { users, messages } = require('../test-data/testData');

const shoppingCartLinkTestId = 'shopping-cart-link';

test.describe('Login', () => {
  test.beforeEach(async ({ loginPage }) => {
    await loginPage.open();
  });

  test('TC01 - valid user can log in', { tag: ['@smoke', '@login'] }, async ({ page, loginPage, inventoryPage }) => {
    await loginPage.login(users.standard);

    await expect(page).toHaveURL(/inventory\.html/);
    await expect(inventoryPage.title).toHaveText('Products');
    await expect(page.getByTestId(shoppingCartLinkTestId)).toBeVisible();
  });

  test('TC02 - locked-out user cannot log in', { tag: ['@negative', '@login'] }, async ({ page, loginPage }) => {
    await loginPage.login(users.lockedOut);

    await expect(loginPage.error).toHaveText(messages.lockedOut);
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(page.getByTestId(shoppingCartLinkTestId)).not.toBeVisible();
  });

  test('TC03 - invalid credentials show an error (negative)', { tag: ['@negative', '@login'] }, async ({ page, loginPage }) => {
    await loginPage.login(users.invalid);

    await expect(loginPage.error).toHaveText(messages.invalidLogin);
    await expect(page).not.toHaveURL(/inventory\.html/);
    await expect(page.getByTestId(shoppingCartLinkTestId)).not.toBeVisible();
  });
});
