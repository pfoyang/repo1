import { test, expect } from '@playwright/test';

test('saucedemo', async ({ page }) => {
  await page.goto('https://www.saucedemo.com/');
  await page.locator('css=#user-name').fill('standard_user');
  await page.locator('css=#password').fill('secret_sauce');
  await page.locator('css=#login-button').click()


});