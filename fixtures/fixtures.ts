import { test as base } from '@playwright/test';
import { LoginPage } from '../pages/loginpage'; 
import { CartPage } from '../pages/cartpage';
import { InventoryPage } from '../pages/inventorypage';
import { CheckoutPage } from '../pages/checkoutpage';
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