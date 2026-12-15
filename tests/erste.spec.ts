import { test, expect } from '@playwright/test';

test('erste script', async ({ page }) => {
  await page.goto('https://www.reddit.com/');

  // Expect a title "to contain" a substring.
  await expect(page).toHaveTitle(/Reddit/);

  });