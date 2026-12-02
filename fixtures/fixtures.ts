import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage'; 
import { CartPage } from '../pages/CartPage';
import { InventoryPage } from '../pages/InventoryPage';
import { CheckoutPage } from '../pages/CheckoutPage';
type MyFixtures = {
    loginPage : LoginPage;
    cartPage : CartPage;
    inventoryPage : InventoryPage;
    checkoutPage : CheckoutPage;
};
export const test = base.extend<MyFixtures>({
    loginPage : async ({page},use) =>
    {
        await use(new LoginPage(page));
    },
    cartPage : async ({page},use) =>
    {
        await use(new CartPage(page));
    },
    inventoryPage : async({page},use)=>
     {
      await use(new InventoryPage(page));
    },
    checkoutPage : async({page},use)=>
     {
      await use(new CheckoutPage(page));
    }
});
export { expect } from  '@playwright/test';
