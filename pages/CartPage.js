class CartPage {
  constructor(page) {
    this.page = page;
    this.title = page.getByTestId('title');
    this.items = page.getByTestId('inventory-item');
    this.checkoutButton = page.getByTestId('checkout');
  }

  // A single cart row, found by product name
  item(name) {
    return this.items.filter({ hasText: name });
  }

  async checkout() {
    await this.checkoutButton.click();
  }
}

module.exports = { CartPage };
