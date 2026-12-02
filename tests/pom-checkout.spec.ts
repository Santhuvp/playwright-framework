import {test,expect} from '../fixtures/fixtures.ts';
import {Customer} from '../pages/checkoutpage.ts';

const customer : Customer = {firstname:'SAM',lastname:'RAM',postalcode:'32390'};


test('user can complete checkout and see the order confirmation',async({loginPage,inventoryPage,cartPage,checkoutPage})=>
{

  await loginPage.goto();
  await loginPage.login('standard_user','secret_sauce');
  await expect(inventoryPage.title).toHaveText('Products');
  
  await inventoryPage.addToCart('Sauce Labs Backpack');
  await inventoryPage.openCart();
  await cartPage.checkout();
  await checkoutPage.fillCustomerInfo(customer);
  await checkoutPage.continueToOverview();
  await expect(checkoutPage.itemNames).toHaveText('Sauce Labs Backpack');
  await checkoutPage.finish();

  await expect(checkoutPage.confirmationHeader).toHaveText('Thank you for your order!');
  await expect(inventoryPage.cartBadge).toHaveCount(0);

})