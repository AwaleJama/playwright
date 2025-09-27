import { test, expect } from '@playwright/test';

test('logging in', async ({ page }) => {
  // Go to website
  await page.goto('https://www.saucedemo.com/');

  // Fill in login form
  await page.getByPlaceholder('Username').click();
  await page.getByPlaceholder('Username').fill('standard_user');
  await page.getByPlaceholder('Password').click();
  await page.getByPlaceholder('Password').fill('secret_sauce');

  // Submit login form
  await page.getByRole('button', { name: 'Login' }).click();

  // Verify successful login by checking for the presence of the products page
  await expect(page.getByText('Products')).toBeVisible();
});