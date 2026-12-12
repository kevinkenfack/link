# Reprendre le Bio link de référence avec l’identité E6

## Ce qui change

- Remplacer la liste actuelle par la disposition de la référence : en-tête avec sélecteur FR/EN, date et heure de Douala, identité, grille de quatre colonnes, widget Chess.com et dock de réseaux sociaux.
- Remettre les mêmes contenus et le même ordre : Travora, Voxylio, Tchopé, Lysties, Chess.com, Portfolio, GitHub, Contact et le dossier Collabs contenant Saily. Oddwink reste masqué.
- Utiliser les vraies icônes déjà copiées depuis la référence et reprendre ses icônes sociales.

## Interactions et pages

- Ouvrir chaque app, collaboration et Contact dans un tiroir inférieur avec description, liens, code promo copiable et retour du focus au bon élément.
- Ajouter la fiche contact téléchargeable `/contact.vcf`, construite depuis les informations du profil.
- Ajouter la page bilingue `/privacy` avec le texte intégral de la référence et un lien discret depuis l’accueil.
- Conserver l’heure réelle de Douala, le choix de langue et les deux meilleures statistiques publiques Chess.com, avec un texte de repli si elles sont indisponibles.

## Style et vérifications

- Garder exclusivement l’identité lavande E6 actuelle : panneaux, touches en relief, couleurs, Archivo et Martian Mono. Seules la disposition et les interactions suivent la référence.
- Centraliser les données dans `src/data/profile.ts` et `src/data/content.ts`, sans dupliquer les informations dans les composants.
- Ajouter les tests de la fiche contact et des routes, puis vérifier sur mobile l’ouverture des tiroirs, le changement de langue, le dossier Collabs, le code Saily et la page Confidentialité.
