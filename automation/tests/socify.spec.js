
const { test, expect } = require('@playwright/test');

// TEST CASE 1: LOGIN
test('TC_LOGIN_001 - Valid Login', async ({ page }) => {
    test.setTimeout(90000);

    await page.goto('/');

    await page.getByLabel('Email')
        .fill(process.env.SOCIFY_EMAIL);

    await page.getByRole('button', { name: 'Continue with email' }).click();

    await page.getByLabel('Password', { exact: true })
        .fill(process.env.SOCIFY_PASSWORD);

    await page.getByRole('button', { name: 'Sign in', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Dashboard', level: 1, exact: true }))
        .toBeVisible({ timeout: 30000 });

});


// TEST CASE 2: CUSTOMER CREATION
test('TC_CUSTOMER_001 - Create a new customer', async ({ page }) => {
    test.setTimeout(90000);

    // Login
    await page.goto('/');

    await page.getByLabel('Email')
        .fill(process.env.SOCIFY_EMAIL);

    await page.getByRole('button', { name: 'Continue with email' }).click();

    await page.getByLabel('Password', { exact: true })
        .fill(process.env.SOCIFY_PASSWORD);

    await page.getByRole('button', { name: 'Sign in', exact: true }).click();

    await expect(page.getByRole('heading', { name: 'Dashboard', level: 1, exact: true }))
        .toBeVisible({ timeout: 30000 });

    // Navigate to Customers
    await page.getByRole('link', { name: 'Customers' }).click();

    // Add Customer
    await page.getByRole('button', { name: 'Add contact', exact: true }).click();

    // Test Data
    const customerName = `QA Test ${Date.now()}`;
    const platformUserId = `qa-${Date.now()}`;
    // Fill Customer Form
    await page.getByRole('dialog', { name: 'Add new contact' })
        .getByRole('button', { name: 'Asset', exact: true })
        .click();
    await page.getByRole('option', { name: 'Website Widget — Website Widget', exact: true }).click();
    await page.getByLabel('Platform user id', { exact: true }).fill(platformUserId);
    await page.getByLabel('Display name', { exact: true }).fill(customerName);

    // Save
    await page.getByRole('dialog', { name: 'Add new contact' })
        .getByRole('button', { name: 'Add contact', exact: true })
        .click();

    // Verify
    await expect(page.getByRole('table', { name: 'Contacts' })
        .getByText(customerName, { exact: true }))
        .toBeVisible();

});
