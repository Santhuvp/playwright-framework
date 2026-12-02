import {Page,Locator} from '@playwright/test';

export class CartPage
{
    readonly page:Page;
    readonly itemNames : Locator;
    readonly checkoutBtn : Locator;

    constructor(page: Page)
    {
        this.page = page;
        this.itemNames = page.getByTestId('inventory-item-name');
        this.checkoutBtn = page.getByTestId('checkout');
    }
    async checkout() : Promise<void>
    {
        await this.checkoutBtn.click();

    }
}