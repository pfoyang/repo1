import { test, expect } from '@playwright/test';

test('locator', async ({ page }) => {
  await page.goto('https://www.interwetten.com/de/account/logon?returnUrl=%2Fde%2Fsportwetten');
  await page.locator('xpath=//*[@id="userName"]').fill('admin');
  await page.locator('css=#password').fill('admin');
  await page.locator('css=body > div._container_bryog_1 > form > div:nth-child(1) > div > div:nth-child(3) > button').click()

  });



