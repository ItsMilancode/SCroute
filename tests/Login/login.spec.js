import { test, expect } from '@playwright/test';

test.describe('Login', () => {
  test('should login with valid credentials', async ({ page }) => {
    await page.goto('/login');
    await page.getByRole('textbox', { name: 'Enter your email' }).fill(process.env.LOGIN_USERNAME);
    await page.getByRole('textbox', { name: 'Enter your password' }).fill(process.env.LOGIN_PASSWORD);
    await page.getByRole('button', { name: 'CONTINUE' }).click();
    await expect(page.locator('//div[text()="Area of Interest"]')).toBeVisible();
  });
});