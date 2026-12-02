import {test,expect} from '../fixtures/fixtures.ts';



test('added items appear on the cart page',async({page,inventoryPage,cartPage})=>
{
    

    await page.goto('/inventory.html');
    await expect(inventoryPage.title).toHaveText('Products');
    await inventoryPage.addToCart('Sauce Labs Backpack');
    await inventoryPage.addToCart('Sauce Labs Bike Light');
    await inventoryPage.openCart();

    await expect(cartPage.page).toHaveURL('/cart.html');
    await expect(cartPage.itemNames).toHaveText(['Sauce Labs Backpack','Sauce Labs Bike Light']);
    
});

