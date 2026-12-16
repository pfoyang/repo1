import { test, expect } from '@playwright/test';

test.describe('Tests fonctionnels - ACV Vienna (acvienna.at)', () => {

  test.beforeEach(async ({ page }) => {
    // Ouverture de la page d'accueil avant chaque test
    await page.goto('https://acvienna.at');
  });

  test('1. Vérification de l’identité et des menus de navigation principaux', async ({ page }) => {
    // Vérifie le titre de la page et le slogan principal
    await expect(page).toHaveTitle(/ACV Vienna/i);
    await expect(page.getByRole('heading', { name: 'Entre Vienne et le Cameroun, une même communauté.' })).toBeVisible();

    // Vérifie la présence des liens principaux dans la barre de navigation
    const menus = [
      "L'association",
      "Adhésion",
      "Culture et sport",
      "Projets et coopération",
      "Informations et découverte",
      "Actualités"
    ];

    for (const menu of menus) {
      await expect(page.getByRole('link', { name: menu }).first()).toBeVisible();
    }

    // Vérifie les boutons d'action principaux
    await expect(page.getByRole('link', { name: "Adhérer à l'ACV" }).first()).toBeVisible();
    await expect(page.getByRole('link', { name: "Faire un don" }).first()).toBeVisible();
  });

  test('2. Vérification du sélecteur de langues (FR / EN / DE)', async ({ page }) => {
    // Vérifie que les trois langues sont proposées sur la page
    const lienFR = page.getByRole('link', { name: 'FR', exact: true }).first();
    const lienEN = page.getByRole('link', { name: 'EN', exact: true }).first();
    const lienDE = page.getByRole('link', { name: 'DE', exact: true }).first();

    await expect(lienFR).toBeVisible();
    await expect(lienEN).toBeVisible();
    await expect(lienDE).toBeVisible();

    // Teste le passage en allemand (DE)
    await lienDE.click();
    await expect(page).toHaveURL(/\/de\/?/i);
  });

  test('3. Vérification de la section Projets au Cameroun et des filtres', async ({ page }) => {
    // Fait défiler jusqu'à la section des projets
    const titreProjets = page.getByRole('heading', { name: 'Nos projets au Cameroun' });
    await titreProjets.scrollIntoViewIfNeeded();
    await expect(titreProjets).toBeVisible();

    // Vérifie que les onglets de filtrage sont présents
    await expect(page.getByText('Tous 6')).toBeVisible();
    const filtreEnPrep = page.getByText('En préparation 3');
    const filtreFinancement = page.getByText('En recherche de financement 3');

    await expect(filtreEnPrep).toBeVisible();
    await expect(filtreFinancement).toBeVisible();

    // Vérifie qu'un projet phare est affiché par défaut
    await expect(page.getByRole('heading', { name: "Rendre l'eau potable à cinq villages" })).toBeVisible();

    // Clique sur le filtre "En préparation 3" et vérifie l'affichage d'un projet correspondant
    await filtreEnPrep.click();
    await expect(page.getByRole('heading', { name: 'Réhabiliter quatre salles de classe' })).toBeVisible();
  });

  test('4. Vérification des informations de contact et des rendez-vous', async ({ page }) => {
    // Vérifie la présence des prochains rendez-vous
    await expect(page.getByRole('heading', { name: 'Entraînement de football 2zéro' })).toBeVisible();
    await expect(page.getByRole('heading', { name: 'Assemblée générale mensuelle' })).toBeVisible();

    // Vérifie les coordonnées en pied de page (Adresse, ZVR et email)
    await expect(page.getByText('ZVR 637204956').first()).toBeVisible();
    await expect(page.getByText('Kantnergasse 62-66/11/7')).toBeVisible();
    await expect(page.getByRole('link', { name: 'contact@acvienna.at' })).toBeVisible();
  });

});
