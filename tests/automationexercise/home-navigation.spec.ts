import { test, expect } from '@playwright/test';

// spec: tests/automationexercise-test-plan.md
// seed: tests/seed.spec.ts

test.describe('Accueil, navigation et abonnement', () => {
  test('La navigation principale ouvre les pages du site', async ({ page }) => {
    // 1. Ouvrir la page d’accueil et fermer ou accepter le bandeau de consentement si celui-ci masque la page.
    await page.goto('https://automationexercise.com/');
    const consentButton = page.getByRole('button', { name: 'Consent' });
    if (await consentButton.isVisible()) {
      await consentButton.click();
    }
    await expect(page).toHaveURL('https://automationexercise.com/');
    await expect(page.getByRole('heading', { name: 'AutomationExercise' })).toBeVisible();

    // 2. Cliquer successivement sur Home, Products, Cart, Signup / Login, Test Cases, API Testing et Contact us.
    await page.locator('header li a[href="/"]').click();
    await expect(page).toHaveURL('https://automationexercise.com/');
    await expect(page.getByRole('heading', { name: 'AutomationExercise' })).toBeVisible();

    await page.locator('header a[href="/products"]').click();
    await expect(page).toHaveURL('https://automationexercise.com/products');
    await expect(page.getByRole('heading', { name: 'All Products' })).toBeVisible();

    await page.locator('header a[href="/view_cart"]').click();
    await expect(page).toHaveURL('https://automationexercise.com/view_cart');
    await expect(page.getByText('Shopping Cart')).toBeVisible();

    await page.locator('header a[href="/login"]').click();
    await expect(page).toHaveURL('https://automationexercise.com/login');
    await expect(page.getByRole('heading', { name: 'Login to your account' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'New User Signup!' })).toBeVisible();

    await page.locator('header a[href="/test_cases"]').click();
    await expect(page).toHaveURL('https://automationexercise.com/test_cases');
    await expect(page.getByRole('heading', { name: 'Test Cases', exact: true })).toBeVisible();

    await page.locator('header a[href="/api_list"]').click();
    await expect(page).toHaveURL('https://automationexercise.com/api_list');
    await expect(page.getByRole('heading', { name: 'APIs List for practice' })).toBeVisible();

    await page.locator('header a[href="/contact_us"]').click();
    await expect(page).toHaveURL('https://automationexercise.com/contact_us');
    await expect(page.getByRole('heading', { name: 'Contact Us' })).toBeVisible();
  });
});