import {test, expect} from '@playwright/test';

test.describe('TodoMVC', () => {
    test.beforeEach(async ({ page }) => {
        await page.goto('https://demo.playwright.dev/todomvc');
    });

    test('add a todo item', async ({ page}) => {
        await page.getByPlaceholder("What needs to be done?").fill('Learn Playwright');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await expect(page.getByTestId('todo-title')).toHaveText(['Learn Playwright']);   
    });

    test('filter completed todos', async ({ page }) => {
        await page.getByPlaceholder('What needs to be done?').fill('Active task');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await page.getByPlaceholder('What needs to be done?').fill('Done task');
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        await page.getByRole('listitem').filter({ hasText: 'Done task'}).getByRole('checkbox').check();
        await page.getByRole('link', {name: 'Completed' }).click();
        await expect(page.getByTestId('todo-title')).toHaveText((['Done task']));
    });

    test('mark todo as complete', async ({ page }) => {
        await page.getByPlaceholder('What needs to be done?').fill("Write tests");
        await page.getByPlaceholder('What needs to be done?').press('Enter');
        // await page.getByRole('checkbox').check(); // not unique on the page
        await page.getByLabel("Mark all as complete").check();

        await expect(page.locator('.todo-list li')).toHaveClass(/completed/);
    });

});