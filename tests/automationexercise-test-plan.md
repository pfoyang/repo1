# Automation Exercise — plan de tests fonctionnels

## Application Overview

Plan fonctionnel pour https://automationexercise.com/, site de démonstration de commerce électronique destiné à l’entraînement à l’automatisation. L’exploration Playwright a confirmé la navigation Home, Products, Cart, Signup / Login, Test Cases, API Testing et Contact us; le catalogue expose une recherche, des catégories, des marques et des fiches produit. Les pages Login et Contact us présentent des champs de formulaire et un bandeau de consentement peut apparaître. Utiliser uniquement des identités et moyens de paiement fictifs, ne jamais employer une vraie carte, et isoler les comptes de test. Le parcours de commande est à valider dans le contexte de démonstration et sans transaction réelle.

## Test Scenarios

### 1. Accueil, navigation et abonnement

**Seed:** `tests/seed.spec.ts`

#### 1.1. [P1] La navigation principale ouvre les pages du site

**File:** `tests/automationexercise/home-navigation.spec.ts`

**Steps:**
  1. Ouvrir la page d’accueil et fermer ou accepter le bandeau de consentement si celui-ci masque la page.
    - expect: La page d’accueil et le titre Automation Exercise sont visibles.
  2. Cliquer successivement sur Home, Products, Cart, Signup / Login, Test Cases, API Testing et Contact us.
    - expect: Chaque lien ouvre la route correspondante (/ , /products, /view_cart, /login, /test_cases, /api_list, /contact_us).
    - expect: La page cible affiche un titre ou un contenu principal cohérent.

#### 1.2. [P2] L’abonnement accepte un e-mail valide et signale les erreurs

**File:** `tests/automationexercise/home-navigation.spec.ts`

**Steps:**
  1. Atteindre le champ Subscription en bas de page et saisir un e-mail fictif valide.
    - expect: Le champ accepte l’adresse saisie.
  2. Soumettre l’abonnement.
    - expect: Un message de confirmation indique le résultat de l’opération.
  3. Recommencer avec un champ vide ou une adresse mal formée.
    - expect: La saisie invalide est refusée ou un message d’erreur explicite apparaît.

#### 1.3. [P2] Les commandes de retour en haut et les liens du pied de page fonctionnent

**File:** `tests/automationexercise/home-navigation.spec.ts`

**Steps:**
  1. Faire défiler jusqu’au bas de page puis activer le contrôle de retour en haut.
    - expect: La page revient en haut sans erreur.
  2. Parcourir les liens visibles du pied de page.
    - expect: Chaque lien navigue vers sa destination attendue et reste utilisable au clavier.

### 2. Catalogue, recherche et fiches produit

**Seed:** `tests/seed.spec.ts`

#### 2.1. [P1] La liste produits affiche les produits et leurs informations

**File:** `tests/automationexercise/catalogue.spec.ts`

**Steps:**
  1. Ouvrir Products.
    - expect: La page All Products et la liste des produits sont visibles.
    - expect: La recherche, les catégories et les marques sont disponibles.
  2. Ouvrir une fiche via View Product.
    - expect: La fiche montre le nom, la catégorie, le prix, la disponibilité, l’état et la marque du produit.

#### 2.2. [P1] La recherche filtre les produits et gère un résultat absent

**File:** `tests/automationexercise/catalogue.spec.ts`

**Steps:**
  1. Rechercher un terme présent dans le catalogue, par exemple dress.
    - expect: Une liste de résultats pertinente apparaît et chaque résultat correspond à la recherche.
  2. Effacer la recherche et saisir un terme improbable.
    - expect: Les résultats sont mis à jour; un état vide clair est affiché si aucun produit ne correspond.

#### 2.3. [P2] Les filtres catégorie et marque conduisent aux bons produits

**File:** `tests/automationexercise/catalogue.spec.ts`

**Steps:**
  1. Choisir une catégorie (Women, Men ou Kids), puis une sous-catégorie.
    - expect: La page de catégorie s’ouvre et affiche des produits associés à la catégorie sélectionnée.
  2. Sélectionner une marque dans la liste Brands.
    - expect: La page de marque affiche des produits correspondant à cette marque.

#### 2.4. [P1] La fiche produit accepte une quantité et l’ajout au panier

**File:** `tests/automationexercise/catalogue.spec.ts`

**Steps:**
  1. Ouvrir une fiche, changer la quantité de 1 à 2 puis ajouter le produit au panier.
    - expect: Une confirmation d’ajout au panier apparaît.
  2. Ouvrir le panier depuis la confirmation.
    - expect: Le produit, le prix unitaire, la quantité 2 et le sous-total sont cohérents.

#### 2.5. [P2] Les recommandations produits sont ajoutables au panier

**File:** `tests/automationexercise/catalogue.spec.ts`

**Steps:**
  1. Faire défiler l’accueil jusqu’aux produits recommandés et ajouter un produit.
    - expect: La confirmation d’ajout est visible et le produit apparaît dans le panier.

### 3. Panier et commande

**Seed:** `tests/seed.spec.ts`

#### 3.1. [P1] Ajouter plusieurs produits au panier et contrôler les totaux

**File:** `tests/automationexercise/cart-checkout.spec.ts`

**Steps:**
  1. Ajouter deux produits différents au panier depuis le catalogue.
    - expect: Le panier contient les deux produits avec prix, quantité et sous-total exacts.
  2. Augmenter la quantité d’un produit et actualiser la page.
    - expect: Le sous-total et le total sont recalculés et l’état du panier est conservé selon le comportement du site.

#### 3.2. [P1] Modifier et supprimer des lignes du panier

**File:** `tests/automationexercise/cart-checkout.spec.ts`

**Steps:**
  1. Dans le panier, modifier la quantité d’une ligne puis supprimer une autre ligne.
    - expect: La quantité et le total sont recalculés.
    - expect: Le produit supprimé disparaît; si le panier devient vide, un état vide explicite est affiché.

#### 3.3. [P1] Un visiteur non connecté est redirigé pour s’authentifier avant la commande

**File:** `tests/automationexercise/cart-checkout.spec.ts`

**Steps:**
  1. Ajouter un produit puis cliquer sur Proceed To Checkout sans session connectée.
    - expect: Le site demande une inscription ou une connexion avant de poursuivre.
    - expect: Le panier reste disponible après l’authentification.

#### 3.4. [P1] Un utilisateur connecté vérifie l’adresse et le récapitulatif avant paiement

**File:** `tests/automationexercise/cart-checkout.spec.ts`

**Steps:**
  1. Avec un compte fictif de test, ajouter un produit et poursuivre la commande.
    - expect: Les adresses de livraison et de facturation correspondent au profil ou aux informations de commande.
    - expect: Le récapitulatif présente produits, quantités, prix et total attendus.
  2. Saisir un commentaire de commande et continuer.
    - expect: Le commentaire est accepté et l’étape de paiement est atteinte.

#### 3.5. [P1] Le paiement de démonstration valide les champs et confirme une commande

**File:** `tests/automationexercise/cart-checkout.spec.ts`

**Steps:**
  1. Dans le parcours de démonstration, utiliser exclusivement des données de carte fictives et remplir nom du titulaire, numéro, CVC, expiration.
    - expect: Les champs obligatoires sont validés et une saisie invalide est signalée.
  2. Confirmer le paiement avec les données fictives prévues pour le site de pratique.
    - expect: La confirmation de commande est affichée et le récapitulatif est cohérent.
    - expect: Aucune carte ou transaction réelle n’est utilisée.

### 4. Inscription, connexion et compte

**Seed:** `tests/seed.spec.ts`

#### 4.1. [P1] Une nouvelle inscription crée un compte avec les informations requises

**File:** `tests/automationexercise/account.spec.ts`

**Steps:**
  1. Sur Signup / Login, saisir un nom et un e-mail de test unique puis lancer Signup.
    - expect: Le formulaire de création de compte s’ouvre pour l’adresse saisie.
  2. Renseigner les informations de compte, date de naissance, préférences, nom et adresse fictifs requis, puis créer le compte.
    - expect: Un message de création réussie est affiché et l’utilisateur est connecté.

#### 4.2. [P1] L’inscription refuse une adresse e-mail déjà utilisée

**File:** `tests/automationexercise/account.spec.ts`

**Steps:**
  1. Tenter une inscription avec une adresse de test déjà enregistrée.
    - expect: Le site affiche un message explicite indiquant que l’adresse est déjà utilisée.

#### 4.3. [P1] La connexion distingue identifiants valides et invalides

**File:** `tests/automationexercise/account.spec.ts`

**Steps:**
  1. Essayer de se connecter avec un e-mail ou mot de passe incorrect.
    - expect: Un message d’erreur de connexion apparaît et aucune session utilisateur n’est créée.
  2. Se connecter avec un compte fictif valide.
    - expect: L’utilisateur est connecté et son nom apparaît dans la navigation.

#### 4.4. [P2] La déconnexion et la suppression de compte réinitialisent la session

**File:** `tests/automationexercise/account.spec.ts`

**Steps:**
  1. Depuis une session de test, cliquer sur Logout.
    - expect: La session est terminée et l’utilisateur revient à une page publique.
  2. Recréer ou se reconnecter à un compte jetable, puis demander Delete Account.
    - expect: La suppression est confirmée et l’utilisateur n’est plus connecté.

### 5. Contact et documentation de test

**Seed:** `tests/seed.spec.ts`

#### 5.1. [P2] Le formulaire Contact Us valide et confirme un message fictif

**File:** `tests/automationexercise/contact.spec.ts`

**Steps:**
  1. Ouvrir Contact us et remplir Name, Email, Subject et Your Message Here avec des données fictives.
    - expect: Les champs acceptent les valeurs valides et les champs requis manquants sont signalés.
  2. Soumettre le formulaire de test et confirmer toute boîte de dialogue éventuelle.
    - expect: Un message de succès est affiché et la page reste utilisable.

#### 5.2. [P2] Le téléversement d’un fichier autorisé fonctionne

**File:** `tests/automationexercise/contact.spec.ts`

**Steps:**
  1. Joindre un fichier texte de test non sensible au formulaire Contact Us.
    - expect: Le nom du fichier est affiché et le formulaire peut être envoyé sans erreur.

#### 5.3. [P3] Les pages Test Cases et API Testing sont accessibles

**File:** `tests/automationexercise/documentation.spec.ts`

**Steps:**
  1. Ouvrir Test Cases puis API Testing depuis la navigation.
    - expect: Chaque page affiche son contenu de documentation et reste navigable.
    - expect: Les liens principaux ne pointent pas vers une erreur inattendue.

### 6. Responsive et qualité de navigation

**Seed:** `tests/seed.spec.ts`

#### 6.1. [P2] Les parcours principaux restent utilisables sur mobile et tablette

**File:** `tests/automationexercise/responsive.spec.ts`

**Steps:**
  1. Tester Home, Products, Signup / Login et Cart aux largeurs 375 px, 768 px et 1280 px.
    - expect: Aucun débordement horizontal non voulu n’apparaît.
    - expect: La navigation, les champs et les boutons restent visibles et utilisables.

#### 6.2. [P2] Les principaux contrôles sont utilisables au clavier

**File:** `tests/automationexercise/responsive.spec.ts`

**Steps:**
  1. Parcourir navigation, recherche, formulaire de connexion, panier et formulaire de contact avec Tab, Shift+Tab, Entrée et Espace.
    - expect: L’ordre de focus est cohérent, le focus visible et chaque contrôle interactif atteignable.
