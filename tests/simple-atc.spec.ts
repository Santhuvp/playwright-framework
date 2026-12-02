import {test,expect} from '../fixtures/fixtures.ts';

test('adding an item updates the cart badge',async({page,inventoryPage}) => {
    
await page.goto('/inventory.html');
  await expect(inventoryPage.title).toHaveText('Products');

    await inventoryPage.addToCart('Sauce Labs Fleece Jacket');

 await expect(inventoryPage.cartBadge).toHaveText('1');

 

})

test('removing an item clears the cart badge',async({page,inventoryPage}) => {
    
    await page.goto('/inventory.html');
  await expect(inventoryPage.title).toHaveText('Products');

    await inventoryPage.addToCart('Sauce Labs Bolt T-Shirt');
    await expect(inventoryPage.cartBadge).toHaveText('1');

    await inventoryPage.removeFromCart('Sauce Labs Bolt T-Shirt');

    await expect(inventoryPage.cartBadge).toHaveCount(0);
    
    
 })

