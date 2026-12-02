import {test,expect} from '@playwright/test';

test('Add to Cart',async({page}) =>
{
    await page.goto('/');
    await page.getByPlaceholder('Username').fill('standard_user');
    await page.getByPlaceholder('Password').fill('secret_sauce');
    await page.getByRole('button',{name:'Login'}).click();
    await expect(page).toHaveURL('/inventory.html');
    await expect(page.getByText('Products')).toHaveText('Products');

    //Adding the first product to the cart
    await page.getByTestId('add-to-cart-sauce-labs-fleece-jacket').click();

    //Verifying that the product has been added to the cart
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

    //Clicking on the cart icon to doesn't navigate to the cart page
    await expect(page).toHaveURL('/inventory.html');

   //Adding the second product to the cart
    await page.getByTestId('add-to-cart-sauce-labs-backpack').click();

    //Verifying that the product has been added to the cart
    await expect(page.getByTestId('shopping-cart-badge')).toHaveText('2');

    //Clicking on the cart icon to navigate to the cart page
   await page.getByTestId('shopping-cart-link').click();

   //Verifying that the user is navigated to the cart page
   await expect(page).toHaveURL('/cart.html');

   //Verifying that the products added to the cart are displayed in the cart page
   await expect(page.getByTestId('inventory-item-name')).toHaveText(['Sauce Labs Fleece Jacket','Sauce Labs Backpack']);   

   //Removing the  product from the cart
   await page.getByTestId('remove-sauce-labs-backpack').click();

   //Verifying that the product has been removed from the cart
   await expect(page.getByTestId('shopping-cart-badge')).toHaveText('1');

//Verifying that the product is displayed in the cart page
await expect(page.getByTestId('inventory-item-name')).toHaveText('Sauce Labs Fleece Jacket');


   //Verifying that the removed product is not displayed in the cart page
   await expect(page.getByTestId('inventory-item-name')).not.toHaveText('Sauce Labs Backpack');

//
});
