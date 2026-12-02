import {test,expect} from '../fixtures/fixtures.ts';

test('logged-in user lands on the inventory page',async({page,inventoryPage})=>
{
    await page.goto('/inventory.html');
await expect(page).toHaveURL('/inventory.html');
await expect(inventoryPage.title).toHaveText('Products');
}
);