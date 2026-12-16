# Rapport de scénarios de tests — ACV Vienna

## 1. Périmètre de l’exploration

- **Site exploré :** <https://acvienna.at>
- **Date :** 16 décembre 2026
- **Outil :** navigateur Playwright, exploration de la page d’accueil et des pages d’adhésion, de don et de projets; inspection des pages `/en/` et `/de/`.
- **Précaution :** aucun formulaire n’a été envoyé et aucun paiement n’a été déclenché. Les scénarios qui impliquent un envoi ou un paiement doivent être exécutés en environnement de test, avec des données fictives.

## 2. Éléments observés

| Zone | Éléments constatés |
|---|---|
| Navigation | Navigation principale avec l’association, l’adhésion, culture et sport, projets et coopération, informations et découverte et actualités; liens vers l’accueil, le don et l’adhésion; liens de langue FR, EN et DE. |
| Adhésion | Page `/adhesion/` avec un formulaire : prénom, nom, e-mail, téléphone et ville obligatoires; année d’arrivée facultative; choix membre actif/sympathisant; intérêts facultatifs; commentaire facultatif; consentement requis; bouton d’envoi. |
| Don | Page `/faire-un-don/` avec informations et FAQ, sans formulaire de paiement visible pendant l’exploration. Le lien « Demander les coordonnées bancaires » ouvre un e-mail (`mailto:`). L’introduction parle de choix de projet, de montant et de moyen de paiement : vérifier la cohérence de ce texte avec le parcours réellement disponible. |
| Projets | Six fiches visibles sur l’accueil. Les boutons « Tous », « En préparation » et « En recherche de financement » affichent respectivement 6, 3 et 3 fiches; l’état du bouton actif est exposé par `aria-pressed`. |
| Langues | Le document expose `fr-FR`, `en-GB` et `de-AT` sur les pages visitées. Les liens EN et DE mènent respectivement à `/en/` et `/de/`. Sur ces deux pages, le titre et le H1 observés restent « Actualités »; la traduction complète et la correspondance des pages sont à vérifier. |
| Responsive | Largeurs explorées : 375, 768 et 1280 px. Aucun débordement horizontal n’a été observé. À 375 px, le menu peut être ouvert et son libellé/état passe à « Fermer le menu » / `aria-expanded="true"`. |

## 3. Scénarios de test

### A. Navigation et liens

| ID | Scénario | Étapes | Résultat attendu |
|---|---|---|---|
| NAV-01 | Accéder aux rubriques depuis la navigation principale | Ouvrir l’accueil, puis suivre chaque lien de rubrique. | Chaque lien mène à la rubrique attendue; la page se charge sans erreur et affiche un titre principal pertinent. |
| NAV-02 | Retourner à l’accueil par le logo et le fil d’Ariane | Depuis une page interne, activer le logo puis le lien d’accueil du fil d’Ariane. | L’utilisateur revient à l’accueil; les URL sont cohérentes. |
| NAV-03 | Vérifier les appels à l’action d’adhésion | Activer « Adhérer », « Devenir membre » ou « Remplir la demande d’adhésion » depuis les emplacements où ils apparaissent. | Chaque CTA mène à `/adhesion/` et le formulaire est atteignable. |
| NAV-04 | Vérifier les appels à l’action de don | Activer les CTA de don depuis l’accueil et la navigation. | Chaque CTA mène à `/faire-un-don/`; le contenu et le parcours de don annoncés sont cohérents. |
| NAV-05 | Vérifier les liens de contact | Suivre les liens « Nous écrire », téléphone et e-mail. | Les liens ouvrent respectivement la page de contact, `tel:` et `mailto:` avec les coordonnées attendues. |
| NAV-06 | Vérifier le lien d’évitement | Charger une page et activer « Aller au contenu ». | Le focus/la navigation atteint le contenu principal et l’ancre `#content` fonctionne. |
| NAV-07 | Vérifier les liens de rubrique et les liens externes | Parcourir les liens de sous-rubriques, d’actualités, de calendrier et de projets. | Les destinations sont valides; les liens externes ou `mailto:` sont identifiables et ne cassent pas la navigation. |

### B. Parcours d’adhésion

| ID | Scénario | Étapes | Résultat attendu |
|---|---|---|---|
| ADH-01 | Ouvrir et parcourir la demande | Ouvrir `/adhesion/`, vérifier les champs, les informations sur l’adhésion et le lien de confidentialité. | Le formulaire et ses libellés sont visibles, associés aux champs et compréhensibles. |
| ADH-02 | Valider les champs obligatoires | En environnement de test, tenter l’envoi sans prénom, nom, e-mail, téléphone, ville ou consentement. | L’envoi est bloqué et chaque champ invalide reçoit une indication accessible. |
| ADH-03 | Valider le format des coordonnées | Saisir une adresse e-mail mal formée et des valeurs valides dans les autres champs. | L’adresse incorrecte est refusée; une adresse valide est acceptée. Vérifier également le champ téléphone. |
| ADH-04 | Choisir le type de membre | Sélectionner successivement « Membre actif » et « Membre sympathisant ». | Les choix radio sont exclusifs et la valeur sélectionnée est celle transmise. |
| ADH-05 | Sélectionner les centres d’intérêt | Cocher plusieurs intérêts, puis en décocher un. | Plusieurs choix peuvent être conservés; les états visuels et transmis correspondent aux cases cochées. |
| ADH-06 | Saisir des champs facultatifs | Remplir l’année d’arrivée et le commentaire, puis laisser chacun vide lors d’un autre essai. | Les champs sont facultatifs et n’empêchent pas l’envoi lorsqu’ils sont vides. |
| ADH-07 | Envoyer une demande valide | Avec des données fictives en environnement de test, remplir les champs requis, accepter le consentement et envoyer. | La demande est traitée une seule fois; une confirmation explicite est affichée et les erreurs serveur sont signalées clairement. |
| ADH-08 | Prévenir les doubles envois | Soumettre une demande valide puis réactiver rapidement le bouton d’envoi. | Une seule demande est créée; l’état de chargement ou le bouton désactivé évite les doublons. |
| ADH-09 | Vérifier les contrôles de confidentialité | Vérifier le lien de politique et le champ anti-spam « Website ». | La politique s’ouvre correctement; le champ anti-spam ne gêne pas l’usage normal et un formulaire légitime est accepté. |

### C. Parcours de don

| ID | Scénario | Étapes | Résultat attendu |
|---|---|---|---|
| DON-01 | Ouvrir la page de don | Activer un CTA de don et consulter le titre, les informations et la FAQ. | La page s’ouvre et décrit clairement les moyens réellement disponibles. |
| DON-02 | Demander les coordonnées bancaires | Activer « Demander les coordonnées bancaires ». | Un nouveau message est préparé vers `contact@acvienna.at` avec un sujet relatif au don. |
| DON-03 | Vérifier la cohérence des moyens de paiement | Comparer le texte d’introduction aux contrôles de paiement disponibles. | Les choix de projet, montant, virement, PayPal ou carte ne sont annoncés comme disponibles que si le parcours correspondant existe. À l’exploration, aucun formulaire ou bouton de paiement n’était visible. |
| DON-04 | Suivre les liens depuis la FAQ | Ouvrir « Documents et transparence » et « Devenir partenaire ». | Chaque lien mène à la page correspondante et reste utilisable au clavier. |
| DON-05 | Vérifier un paiement en environnement de test, si proposé | Avec une passerelle sandbox et une carte de test, essayer un don accepté puis un paiement refusé/annulé. | Le montant, le projet et le statut sont corrects; aucune transaction réelle n’est effectuée; les erreurs et confirmations sont explicites. **Ne pas exécuter sur la passerelle réelle.** |

### D. Projets et filtres

| ID | Scénario | Étapes | Résultat attendu |
|---|---|---|---|
| PRO-01 | Afficher tous les projets | Charger l’accueil et examiner la section projets. | Six fiches sont visibles; chacune présente un titre et un lien vers sa fiche. |
| PRO-02 | Filtrer « En préparation » | Activer le filtre puis parcourir les résultats. | Trois fiches correspondant à ce statut sont affichées; le filtre actif expose `aria-pressed="true"`. |
| PRO-03 | Filtrer « En recherche de financement » | Activer ce filtre après un autre filtre. | Trois fiches correspondant au statut sont affichées; l’état actif est mis à jour et l’autre filtre est désactivé. |
| PRO-04 | Revenir à « Tous » | Après un filtrage, activer « Tous ». | Les six fiches réapparaissent; le filtre « Tous » est le seul actif. |
| PRO-05 | Ouvrir une fiche projet | Activer le titre ou le lien d’une fiche visible. | La page de détail du projet correspondant s’ouvre, avec un titre cohérent. |
| PRO-06 | Vérifier les résultats vides et les transitions | En cas de données modifiées ou simulées, tester un filtre sans résultat puis alterner rapidement les filtres. | Un état vide explicite est affiché si nécessaire; les résultats ne se mélangent pas et restent cohérents avec le filtre actif. |
| PRO-07 | Utiliser les filtres au clavier | Parcourir les filtres avec Tab et les activer avec Entrée/Espace. | L’ordre de focus est logique, le focus est visible et les filtres sont utilisables sans souris. |

### E. Sélecteur de langue FR / EN / DE

| ID | Scénario | Étapes | Résultat attendu |
|---|---|---|---|
| LANG-01 | Choisir FR | Depuis une page, sélectionner FR. | La version française s’ouvre; `html[lang]` correspond à une locale française et le lien actif est identifiable. |
| LANG-02 | Choisir EN | Sélectionner EN depuis FR. | La version anglaise s’ouvre; contenu, navigation, titre, formulaire/CTA et attribut `lang` sont cohérents en anglais. |
| LANG-03 | Choisir DE | Sélectionner DE depuis FR ou EN. | La version allemande s’ouvre; contenu, navigation, titre, formulaire/CTA et attribut `lang` sont cohérents en allemand. |
| LANG-04 | Changer de langue depuis une page interne | Changer de langue depuis l’adhésion, le don et une fiche projet. | Si une traduction correspondante existe, l’utilisateur reste sur la page équivalente; sinon, une destination de repli explicite est proposée. |
| LANG-05 | Vérifier les URL, l’état actif et la persistance | Alterner les langues, recharger et utiliser précédent/suivant. | Les URL et l’état actif correspondent à la langue affichée; l’historique fonctionne sans incohérence. |
| LANG-06 | Contrôler la qualité des traductions | Vérifier les titres, le contenu principal, la navigation, les CTA et les formulaires en EN et DE. | Aucun libellé français ne subsiste involontairement. **Point à confirmer :** les pages `/en/` et `/de/` explorées affichaient le H1 « Actualités ». |

### F. Responsive et accessibilité

| ID | Scénario | Étapes | Résultat attendu |
|---|---|---|---|
| RESP-01 | Vérifier les largeurs courantes | Tester 320, 375, 768, 1024 et 1280 px, en portrait et paysage sur mobile. | Aucun débordement horizontal; texte, cartes, navigation et formulaires restent lisibles et utilisables. |
| RESP-02 | Ouvrir et fermer le menu mobile | À une largeur mobile, activer le menu, suivre un lien, puis rouvrir et le refermer. | Le bouton reflète l’état ouvert/fermé (`aria-expanded`); les liens sont visibles et utilisables; le menu ne masque pas le contenu de façon bloquante. |
| RESP-03 | Utiliser les appels à l’action sur petit écran | Vérifier adhésion, don et projets à 320–375 px. | Les CTA restent visibles, non tronqués et suffisamment espacés pour être activés. |
| RESP-04 | Utiliser les filtres sur petit écran | Parcourir les filtres projets à 320–375 px. | Les filtres restent accessibles sans chevauchement; l’état sélectionné est lisible. |
| A11Y-01 | Vérifier clavier et focus | Naviguer dans l’en-tête, les formulaires, les filtres et le pied de page avec Tab/Shift+Tab/Entrée/Espace. | Tous les contrôles sont atteignables, l’ordre est logique et le focus est visible. |
| A11Y-02 | Vérifier les noms accessibles | Examiner les liens, boutons, champs, groupes radio/checkbox et messages d’erreur. | Chaque contrôle a un nom accessible; les groupes et erreurs sont annoncés correctement. |

## 4. Priorités suggérées

1. **P1 :** navigation principale, liens adhésion/don, validation du formulaire d’adhésion et filtres de projets.
2. **P1 :** vérifier la cohérence entre le texte de la page de don et les moyens de paiement réellement disponibles.
3. **P1 :** vérifier la traduction des pages EN/DE, en particulier le titre « Actualités » constaté dans les deux versions.
4. **P2 :** responsive, navigation clavier, liens de contact, états d’erreur et confirmations.
5. **P2 :** paiements sandbox uniquement, si une passerelle de paiement est ajoutée ou accessible en environnement de test.

## 5. Limites

Ce rapport décrit les parcours repérés et les résultats d’une exploration exploratoire, pas une campagne complète de tests automatisés. Les formulaires et paiements n’ont pas été soumis; la confirmation côté serveur, les erreurs réseau, les notifications et le traitement réel des données restent à valider en environnement de test.
