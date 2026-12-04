import {test,expect} from '@playwright/test';
import process from 'process';


test('two contexts are isolated from each other', async ({browser}) => {
const baseURL = process.env.BASE_URL;

//ClassRoom A : Starts with the saved login

const contextA = await browser.newContext({baseURL, storageState  : 'playwright/.auth/user.json'});

const contextB = await browser.newContext({baseURL, storageState : {cookies : [],origins : []}});

const pageA = await contextA.newPage();
const pageB = await contextB.newPage();

await pageA.goto('/inventory.html');
await pageB.goto('/inventory.html');

await expect(pageA.getByTestId('title')).toHaveText('Products');
await expect(pageB.getByTestId('login-button')).toBeVisible();
await expect(pageB).toHaveURL('/');

await contextA.close();
await contextB.close();

})