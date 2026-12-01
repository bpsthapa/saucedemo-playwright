// Covers the three checkout screens: information, overview and complete.
class CheckoutPage {
  constructor(page) {
    this.page = page;
    // Step 1 - information
    this.firstName = page.getByTestId('firstName');
    this.lastName = page.getByTestId('lastName');
    this.postalCode = page.getByTestId('postalCode');
    this.continueButton = page.getByTestId('continue');
    this.error = page.getByTestId('error');
    // Step 2 - overview
    this.itemTotal = page.getByTestId('subtotal-label');
    this.finishButton = page.getByTestId('finish');
    // Step 3 - complete
    this.completeHeader = page.getByTestId('complete-header');
  }

  async fillInformation(customer) {
    await this.firstName.fill(customer.firstName);
    await this.lastName.fill(customer.lastName);
    await this.postalCode.fill(customer.postalCode);
    await this.continueButton.click();
  }

  async finish() {
    await this.finishButton.click();
  }
}

module.exports = { CheckoutPage };
