import { test, expect } from '@playwright/test';

test('fangirling', async ({ page }) => {
  // Go to https://www.awoabdi.com/
  await page.goto('https://www.awoabdi.com/');

  // Go to Contact page
  await page.getByRole('link', { name: 'Contact' }).click();

  // Fill the contact form
  await page.getByRole('textbox', { name: 'First Name' }).click();
  await page.getByRole('textbox', { name: 'First Name' }).fill('Awale');
  await page.getByRole('textbox', { name: 'Last Name' }).click();
  await page.getByRole('textbox', { name: 'Last Name' }).fill('Jama');
  await page.getByRole('textbox', { name: 'Email (required)' }).click();
  await page.getByRole('textbox', { name: 'Email (required)' }).fill('awalejama@icloud.com');
  await page.getByRole('textbox', { name: 'Message (required)' }).click();
  await page.getByRole('textbox', { name: 'Message (required)' }).fill('I love your art! Keep up the great work and I hope to see you in the Saatchi soon!');

  // Submit the form
  await page.getByRole('button', { name: 'Send' }).click();
});