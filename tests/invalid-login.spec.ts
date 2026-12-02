import {test,expect} from '../fixtures/fixtures';

test.use({ storageState: { cookies: [], origins: [] } });

test('Invalid Login Cases - Wrong Password ',async({loginPage}) => 
{
    
    await loginPage.goto();
    await loginPage.login('standard_user', 'wrong_password');
    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service'); 
})
test('Invalid Login Cases - Empty Password ',async({loginPage}) => 
{
    await loginPage.goto();
    await loginPage.login('standard_user','');

    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Password is required');
   
    
})

test('Invalid Login Cases - Empty Username ',async({loginPage}) => 
{
    await loginPage.goto();
    await loginPage.login('', 'secret_sauce');

    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username is required');
    await expect(loginPage.page).toHaveURL('/');
    
})

test('Invalid Login Cases - Dismiss Error Message ',async({loginPage}) => 
{
    await loginPage.goto();
    await loginPage.login('standard_user', 'wrong_password');

    await expect(loginPage.errorMessage).toHaveText('Epic sadface: Username and password do not match any user in this service');

    await loginPage.errorMessage.locator('button').click();
    await expect(loginPage.errorMessage).toBeHidden();
})



