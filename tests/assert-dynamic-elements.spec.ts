import { expect, test } from '@playwright/test';

test.beforeEach(async ({ page }) => {
    await page.goto('https://demo.playwright.dev/todomvc');
    test.setTimeout(10000);
});

test('Assert dynamic counter', async ({ page }) => {
    await page.getByPlaceholder("What needs to be done").fill("Item 1");
    await page.getByPlaceholder("What needs to be done").press('Enter');

    await expect(page.getByTestId('todo-count')).toHaveText("1 item left");
    await expect(page.getByTestId('todo-count')).toBeVisible()

    await page.getByPlaceholder("What needs to be done").fill("Item 2");
    await page.getByPlaceholder("What needs to be done").press('Enter');

    await page.getByPlaceholder("What needs to be done").fill("Item 3");
    await page.getByPlaceholder("What needs to be done").press('Enter');

    await expect(page.getByTestId('todo-count')).toHaveText("3 items left");
    await expect(page.getByTestId('todo-count')).toBeVisible()
});

test('Clear completed appearance', async ({ page }) => {
    await expect(page.getByRole("button", {name: "Clear completed"})).toBeHidden()

    await page.getByPlaceholder("What needs to be done").fill("Item 1");
    await page.getByPlaceholder("What needs to be done").press('Enter');

    await page.getByPlaceholder("What needs to be done").fill("Item 2");
    await page.getByPlaceholder("What needs to be done").press('Enter');

    await page.getByPlaceholder("What needs to be done").fill("Item 3");
    await page.getByPlaceholder("What needs to be done").press('Enter');

    // Mark item 2 as complete
    await page.getByTestId("todo-item").filter({hasText: 'Item 2'}).getByRole("checkbox").check();
    await page.getByRole("listitem").filter({hasText: 'Item 2'}).getByRole("checkbox").check();

    await expect(page.getByRole("button", {name: "Clear completed"})).toBeVisible()
});

test.only("Page URL changes when switching filters", async( {page} ) => {
    // landing page url
    const url:string = page.url();
    expect(url).toBe("https://demo.playwright.dev/todomvc/#/");

    // add todo items
    await page.getByPlaceholder("What needs to be done").fill("Item 1");
    await page.getByPlaceholder("What needs to be done").press('Enter');
    await page.getByPlaceholder("What needs to be done").fill("Item 2");
    await page.getByPlaceholder("What needs to be done").press('Enter');
    await page.getByPlaceholder("What needs to be done").fill("Item 3");
    await page.getByPlaceholder("What needs to be done").press('Enter');
    await page.getByPlaceholder("What needs to be done").fill("Item 4");
    await page.getByPlaceholder("What needs to be done").press('Enter');

    // click on active filter
    await page.getByRole("link", {name: "Active"}).click();
    await expect(page).toHaveURL(/.*\/active$/) // assert on a regex
    expect(page.url()).toBe("https://demo.playwright.dev/todomvc/#/active");

    // click on completed filter
    await page.getByRole("link", {name: "Completed"}).click();
    await expect(page).toHaveURL(/.*\/completed$/)
    expect(page.url()).toBe("https://demo.playwright.dev/todomvc/#/completed");

    // click on all filter
    await page.getByRole("link", {name: "All"}).click();
    await expect(page).toHaveURL(/.*\/#\/$/)
    expect(page.url()).toBe("https://demo.playwright.dev/todomvc/#/");

});