import { test, expect } from '@playwright/test';

test('should use keyboard shortcut to multi-select', async ( { page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');

    const input = await page.getByPlaceholder('What needs to be done');
    await input.fill('Task 1');
    await input.press('Enter');
    await input.fill('Task 2');
    await input.press('Enter');
    await input.fill('Task 3');
    await input.press('Enter');
    
    await page.getByRole('listitem').first().click();
    await page.keyboard.press('Control+a');
    await page.getByRole('button', {name: 'Delete'}).click();
 
})