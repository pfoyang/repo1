import { expect, test } from '@playwright/test';

const SITE_ROOT = 'https://acvienna.at';

test.describe('ACV Vienna - navigation et appels a l’action', () => {
  test('la navigation expose les rubriques et les parcours principaux', async ({ page }) => {
    await page.goto(SITE_ROOT);

    const navigation = page.getByRole('navigation', { name: 'Navigation principale' });
    await expect(navigation.getByRole('link', { name: 'L’association' })).toHaveAttribute(
      'href',
      `${SITE_ROOT}/association/`,
    );
    await expect(navigation.getByRole('link', { name: 'Projets et coopération' })).toHaveAttribute(
      'href',
      `${SITE_ROOT}/projets-cooperation/`,
    );

    await page.getByRole('link', { name: 'Adhérer', exact: true }).first().click();
    await expect(page).toHaveURL(`${SITE_ROOT}/adhesion/`);
    await expect(page.getByRole('heading', { name: 'Demande d’adhésion' })).toBeVisible();
  });

  test('la page de don propose le lien de demande des coordonnees bancaires', async ({ page }) => {
    await page.goto(`${SITE_ROOT}/faire-un-don/`);

    await expect(page.getByRole('heading', { name: 'Faire un don', exact: true })).toBeVisible();
    await expect(page.getByRole('link', { name: 'Demander les coordonnées bancaires' })).toHaveAttribute(
      'href',
      /^mailto:contact@acvienna\.at\?subject=Don/,
    );
    await expect(page.locator('form')).toHaveCount(0);
  });
});

test.describe('ACV Vienna - adhesion', () => {
  test('le formulaire expose ses champs requis et facultatifs sans soumettre la demande', async ({ page }) => {
    await page.goto(`${SITE_ROOT}/adhesion/`);

    const form = page.locator('form').first();
    await expect(form.locator('input[name="acv[first_name]"]')).toHaveAttribute('required', '');
    await expect(form.locator('input[name="acv[last_name]"]')).toHaveAttribute('required', '');
    await expect(form.locator('input[name="acv[email]"]')).toHaveAttribute('required', '');
    await expect(form.locator('input[name="acv[phone]"]')).toHaveAttribute('required', '');
    await expect(form.locator('input[name="acv[city]"]')).toHaveAttribute('required', '');
    await expect(form.locator('input[name="acv_consent"]')).toHaveAttribute('required', '');
    await expect(form.locator('input[name="acv[since]"]')).not.toHaveAttribute('required');
    await expect(form.getByLabel('Ce que vous souhaitez nous dire (facultatif)')).toBeVisible();
    await expect(page.getByRole('button', { name: "Envoyer ma demande d'adhésion" })).toBeVisible();
    expect(await form.evaluate((element) => (element as HTMLFormElement).checkValidity())).toBe(false);
  });

  test('les choix de membre sont exclusifs et plusieurs centres d’interet peuvent etre coches', async ({ page }) => {
    await page.goto(`${SITE_ROOT}/adhesion/`);

    const activeMember = page.getByLabel('Membre actif');
    const supportingMember = page.getByLabel('Membre sympathisant');
    await supportingMember.check();
    await expect(supportingMember).toBeChecked();
    await expect(activeMember).not.toBeChecked();

    const culturalWeek = page.getByLabel('La semaine culturelle');
    const cameroonProjects = page.getByLabel('Projets au Cameroun');
    await culturalWeek.check();
    await cameroonProjects.check();
    await expect(culturalWeek).toBeChecked();
    await expect(cameroonProjects).toBeChecked();
  });

  test('le champ e-mail rejette une adresse mal formee', async ({ page }) => {
    await page.goto(`${SITE_ROOT}/adhesion/`);

    const email = page.locator('input[name="acv[email]"]');
    await email.fill('adresse-invalide');
    expect(await email.evaluate((element) => (element as HTMLInputElement).validity.typeMismatch)).toBe(true);
  });

  test('le formulaire complet valide les donnees fictives sans etre soumis', async ({ page }) => {
    await page.goto(SITE_ROOT);
    await page.getByRole('link', { name: 'Adhérer', exact: true }).click();
    await expect(page).toHaveURL(`${SITE_ROOT}/adhesion/`);

    const form = page.locator('form').first();
    const email = form.locator('input[name="acv[email]"]');
    const consent = form.locator('input[name="acv_consent"]');

    await expect(form.locator('input[name="acv_website"]')).toBeVisible();
    await expect(form.locator('input[name="acv_website"]')).not.toHaveAttribute('required');

    await form.locator('input[name="acv[first_name]"]').fill('Camille');
    await form.locator('input[name="acv[last_name]"]').fill('Testeur');
    await email.fill('adresse-invalide');
    await form.locator('input[name="acv[phone]"]').fill('+436601234567');
    await form.locator('input[name="acv[city]"]').fill('1010 Wien');
    await form.locator('input[name="acv[since]"]').fill('2020');
    await form.getByLabel('Membre sympathisant').check();
    await form.getByLabel('La semaine culturelle').check();
    await form.getByLabel('Projets au Cameroun').check();
    await form.getByLabel("L'accueil des nouveaux arrivants").check();
    await form.getByLabel('Le football 2zéro').check();
    await form.getByLabel('Les sorties enfants et familles').check();
    await form.locator('textarea[name="acv[message]"]').fill('Message de test fictif.');

    const emailValidation = await email.evaluate((element) => {
      const input = element as HTMLInputElement;
      input.reportValidity();
      return {
        typeMismatch: input.validity.typeMismatch,
        message: input.validationMessage,
      };
    });
    expect(emailValidation.typeMismatch).toBe(true);
    expect(emailValidation.message).not.toBe('');
    await email.fill('camille.testeur@example.com');

    expect(await form.evaluate((element) => (element as HTMLFormElement).checkValidity())).toBe(false);
    const consentValidation = await consent.evaluate((element) => {
      const input = element as HTMLInputElement;
      input.reportValidity();
      return {
        valueMissing: input.validity.valueMissing,
        message: input.validationMessage,
      };
    });
    expect(consentValidation.valueMissing).toBe(true);
    expect(consentValidation.message).not.toBe('');

    await consent.check();
    expect(await form.evaluate((element) => (element as HTMLFormElement).checkValidity())).toBe(true);
    await expect(form.getByLabel('Membre sympathisant')).toBeChecked();
    await expect(form.getByLabel('La semaine culturelle')).toBeChecked();
    await expect(form.getByLabel('Projets au Cameroun')).toBeChecked();
    await expect(consent).toBeChecked();
  });
});

test.describe('ACV Vienna - projets', () => {
  test('les filtres affichent les bons nombres de projets et leur etat actif', async ({ page }) => {
    await page.goto(SITE_ROOT);

    const projects = page.locator('article.acv-project:visible');
    const allFilter = page.getByRole('button', { name: /Tous/ });
    const preparationFilter = page.getByRole('button', { name: /En préparation/ });
    const fundingFilter = page.getByRole('button', { name: /En recherche de financement/ });

    await expect(projects).toHaveCount(6);
    await expect(allFilter).toHaveAttribute('aria-pressed', 'true');

    await preparationFilter.click();
    await expect(projects).toHaveCount(3);
    await expect(preparationFilter).toHaveAttribute('aria-pressed', 'true');
    await expect(allFilter).toHaveAttribute('aria-pressed', 'false');

    await fundingFilter.click();
    await expect(projects).toHaveCount(3);
    await expect(fundingFilter).toHaveAttribute('aria-pressed', 'true');
    await expect(preparationFilter).toHaveAttribute('aria-pressed', 'false');

    await allFilter.click();
    await expect(projects).toHaveCount(6);
    await expect(allFilter).toHaveAttribute('aria-pressed', 'true');
  });
});

test.describe('ACV Vienna - langues', () => {
  test('le selecteur permet de revenir a la version FR', async ({ page }) => {
    await page.goto(`${SITE_ROOT}/en/`);

    const languageNavigation = page.getByRole('navigation', { name: 'Language' }).first();
    if (!(await languageNavigation.isVisible())) {
      await page.getByRole('button', { name: 'Open menu' }).click();
    }
    await languageNavigation.getByRole('link', { name: 'FR', exact: true }).click();

    await expect(page).toHaveURL(`${SITE_ROOT}/`);
    await expect(page.locator('html')).toHaveAttribute('lang', 'fr-FR');
  });

  for (const language of [
    { code: 'EN', path: '/en/', locale: 'en-GB' },
    { code: 'DE', path: '/de/', locale: 'de-AT' },
  ]) {
    test(`le selecteur ouvre la page ${language.code} avec le contenu actuellement affiche`, async ({ page }) => {
      await page.goto(SITE_ROOT);

      const languageNavigation = page.getByRole('navigation', { name: 'Langue' }).first();
      if (!(await languageNavigation.isVisible())) {
        await page.getByRole('button', { name: 'Ouvrir le menu' }).click();
      }
      await languageNavigation.getByRole('link', { name: language.code, exact: true }).click();

      await expect(page).toHaveURL(`${SITE_ROOT}${language.path}`);
      await expect(page.locator('html')).toHaveAttribute('lang', language.locale);
      await expect(page).toHaveTitle('Actualités - ACV Vienna');
      await expect(page.getByRole('heading', { level: 1 })).toHaveText('Actualités');
      await expect(page.getByText("Communiqués officiels, vie de l'association et événements à venir.")).toBeVisible();
      await expect(page.getByText('No news has been published yet.')).toBeVisible();
      await expect(page.getByText(/Since 2004, the home of the Cameroonian community in Vienna/)).toBeVisible();
    });
  }
});

test.describe('ACV Vienna - responsive', () => {
  test('les pages ne debordent pas horizontalement aux largeurs courantes', async ({ page }) => {
    await page.goto(SITE_ROOT);

    for (const width of [320, 375, 768, 1024, 1280]) {
      await page.setViewportSize({ width, height: 900 });
      const hasHorizontalOverflow = await page.evaluate(
        () => document.documentElement.scrollWidth > window.innerWidth,
      );
      expect(hasHorizontalOverflow, `débordement horizontal à ${width}px`).toBe(false);
    }
  });

  test('le menu mobile peut etre ouvert et referme', async ({ page }) => {
    await page.setViewportSize({ width: 375, height: 812 });
    await page.goto(SITE_ROOT);

    const menuButton = page.locator('button.acv-burger');
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'true');
    await expect(page.getByRole('navigation', { name: 'Navigation principale' })).toBeVisible();

    await menuButton.click();
    await expect(menuButton).toHaveAttribute('aria-expanded', 'false');
  });
});
