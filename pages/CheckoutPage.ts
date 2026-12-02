import {Page,Locator} from '@playwright/test';

export interface Customer{
    firstname : string;
    lastname : string;
    postalcode : string;
}
export class CheckoutPage
{

    readonly page : Page;
    readonly firstnameInput : Locator;
    readonly lastnameInput : Locator;
    readonly postalcodeInput : Locator;
    readonly continueBtn : Locator;
    readonly finishBtn : Locator;
    readonly confirmationHeader : Locator;
    readonly itemNames : Locator ;

    constructor(page : Page)
    {
        this.page = page;
        this.firstnameInput = page.getByPlaceholder('First Name');
        this.lastnameInput = page.getByPlaceholder('Last Name');
        this.postalcodeInput = page.getByPlaceholder('Zip/Postal Code');
        this.continueBtn = page.getByTestId('continue');
        this.itemNames = page.getByTestId('inventory-item-name');
       this.confirmationHeader = page.getByTestId('complete-header');
        this.finishBtn = page.getByTestId('finish');
    }

    async fillCustomerInfo(customer:Customer) : Promise<void>
    {
        await this.firstnameInput.fill(customer.firstname);
        await this.lastnameInput.fill(customer.lastname);
        await this.postalcodeInput.fill(customer.postalcode);
    }
    async continueToOverview() : Promise<void>
    {
        await this.continueBtn.click();
    }
   
    async finish() : Promise<void>
    {
     await this.finishBtn.click();
    }
    
}