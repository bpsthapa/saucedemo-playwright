# Test Cases

Site: https://www.saucedemo.com · Password for all users: `secret_sauce`
Each test runs in Google Chrome.

| ID | Requirement | Test case | Steps | Expected result | Tags |
|---|---|---|---|---|---|

| TC01 | Login – valid user | Valid user can log in | Log in as `standard_user` | Inventory page opens, the title is "Products", and the shopping cart link is visible | `@smoke` `@login` |

| TC02 | Login – locked-out user | Locked-out user cannot log in | Log in as `locked_out_user` | Locked-out error is shown, inventory page does not open, and the cart link is not visible | `@negative` `@login` |

| TC03 | Login – invalid credentials | Invalid credentials show an error | Log in with an incorrect username and password | Invalid-credentials error is shown, inventory page does not open, and the cart link is not visible | `@negative` `@login` |

| TC04 | Products page | Verify the products page shows the product list | Log in as `standard_user` | Inventory page shows the "Products" title and 6 products; each product has a name, price, and "Add to cart" button | `@smoke` `@inventory` |

| TC05 | Cart | Added products appear in the cart with correct count, quantity, and price | Add Sauce Labs Backpack and Sauce Labs Bike Light, then open the cart | Cart badge shows 2; both products appear with quantity 1 and prices $29.99 and $9.99 | `@smoke` `@cart` |

| TC06 | Checkout – required information | Checkout with all information blank | Log in as `standard_user` → add Sauce Labs Backpack → open cart → Checkout → click Continue without entering any information | The visible error reads "Error: First Name is required" | `@negative` `@cart` `@checkout` |

| TC07 | Checkout – order confirmation | Checkout with valid information shows order confirmation | Add Sauce Labs Backpack → Checkout → enter John / Doe / 12345 → Continue → Finish | Overview shows "Item total: $29.99"; confirmation page shows "Thank you for your order!" | `@smoke` `@checkout` |

| TC08 | Checkout – missing first name | Checkout without first name shows an error | Add Sauce Labs Backpack → Checkout → leave first name blank, enter last name "Thapa" and postal code 12345 → Continue | "Error: First Name is required" is shown and the user remains on the checkout information page | `@negative` `@checkout` |

**Negative scenarios:** TC02, TC03, TC06, TC08.
