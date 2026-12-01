// All test data in one place.

const users = {
  standard: { username: 'standard_user', password: 'secret_sauce' },
  lockedOut: { username: 'locked_out_user', password: 'secret_sauce' },
  invalid: { username: 'wrong_user', password: 'wrong_password' },
};

const products = {
  backpack: { name: 'Sauce Labs Backpack', price: 29.99 },
  bikeLight: { name: 'Sauce Labs Bike Light', price: 9.99 },
};

const customer = { firstName: 'John', lastName: 'Doe', postalCode: '12345' };

const messages = {
  lockedOut: 'Epic sadface: Sorry, this user has been locked out.',
  invalidLogin: 'Epic sadface: Username and password do not match any user in this service',
  firstNameRequired: 'Error: First Name is required',
  orderComplete: 'Thank you for your order!',
};

module.exports = { users, products, customer, messages };
