import {Page,Locator} from '@playwright/test';

export class InventoryPage 
{

    readonly page:Page;
    readonly title:Locator;
    readonly cartBadge:Locator;
    
    constructor(page:Page)
    {
        this.page =page;
        this.title = page.locator("span.title");
        this.cartBadge = page.getByTestId('shopping-cart-badge');
        

    }

    
    async goto(): Promise<void> 
    {
  await this.page.goto('/inventory.html');
}

    productCard(productName:string) : Locator {
        return this.page.getByTestId('inventory-item').filter({hasText : productName});
    }

   async addToCart(productName:string) : Promise<void>
{
   await this.productCard(productName).getByRole('button',{name : 'Add to cart'}).click();
}

async removeFromCart(productName: string): Promise<void> {
  await this.productCard(productName)
    .getByRole('button', { name: 'Remove' })
    .click();
}

async openCart() : Promise<void>
{
await this.page.getByTestId('shopping-cart-link').click();
}

}
