import { test, expect } from '@playwright/test';

const user = { username: 'standard_user', password: 'secret_sauce' };
const customer = { firstName: 'UK', lastName: 'US', postalCode: '391002' };

test('Checkout flow - Successful order placement', async ({ page }) => {
  await page.goto('/');
  await page.locator('[data-test="username"]').fill(user.username);
  await page.locator('[data-test="password"]').fill(user.password);
  await page.locator('[data-test="login-button"]').click();
  await expect(page.locator('[data-test="title"]')).toContainText('Products');
  await expect(page).toHaveURL('/inventory.html');
  await page.locator('[data-test="add-to-cart-sauce-labs-backpack"]').click();
  await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');
   await page.locator('[data-test="shopping-cart-link"]').click();
  await expect(page).toHaveURL('/cart.html');
   await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Backpack']);   
  await page.locator('[data-test="checkout"]').click();
  await expect(page).toHaveURL('/checkout-step-one.html');
  await page.locator('[data-test="firstName"]').fill(customer.firstName);
  await page.locator('[data-test="lastName"]').fill(customer.lastName);
  await page.locator('[data-test="postalCode"]').fill(customer.postalCode);
  await page.locator('[data-test="continue"]').click();
  await expect(page).toHaveURL('/checkout-step-two.html');
  await page.locator('[data-test="finish"]').click();
  await expect(page).toHaveURL('/checkout-complete.html');
  await expect(page.locator('[data-test="complete-header"]')).toContainText('Thank you for your order!');
});
