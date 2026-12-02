import {test as setup, expect} from '@playwright/test';
import {LoginPage} from '../pages/LoginPage';
const authFile = 'playwright/.auth/user.json';
 setup('login and save session',async({page})=>
{
    const loginPage = new LoginPage(page);
    await loginPage.goto();
    //await loginPage.login('standard_user','secret_sauce'); previously hardcoded values
    await loginPage.login(process.env.STANDARD_USER!,process.env.PASSWORD!)
    
    await expect(page).toHaveURL('/inventory.html');

    await page.context().storageState({path:authFile});
})