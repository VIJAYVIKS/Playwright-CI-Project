
import 'dotenv/config';
import { test, expect } from '@playwright/test';

test('Admin login', async ({ page }) => {

  const username = process.env.APP_USERNAME;
  const password = process.env.APP_PASSWORD;

  if (!username || !password) {
    throw new Error('Please configure APP_USERNAME and APP_PASSWORD in .env');
  }

  // Open application
  await page.goto('http://localhost:5174/');

  // Login
  await page.getByRole('textbox', { name: 'Username' }).fill(username);
  await page.getByRole('textbox', { name: 'Password' }).fill(password);
  await page.getByRole('button', { name: 'Sign in' }).click();

  // Verify login
  await expect(
    page.getByRole('button', { name: 'Sign out' })
  ).toBeVisible({ timeout: 60000 });

  console.log('LOGIN SUCCESSFUL');

});
