# Refonte du 3 octobre 2026 : à confirmer par Ethan

Relevé par la vérification des faits dans les dépôts. Rien de ce qui suit n'est affirmé sur le site tant que ce n'est pas confirmé.

## Priorité haute (visible ou risqué en l'état)

1. **URL de Café Coquelicot.** Réglé le 16 octobre : `https://www.cafe-coquelicot.fr/`, statut « En ligne ».
2. **Identité de Coquelicot incohérente dans le dépôt.** « Café Coquelicot » (code, logo) ou « Coquelicot » (README, mentions légales) ; gérante « Léa » ou « Céline » ; La Rochelle ou Salon-de-Provence (`boutique.ts:64`) ; « depuis 2019 » ou 2026. La cliente a-t-elle autorisé la publication ?
3. **Tests Coquelicot.** Le site affiche 500 tests unitaires et 47 tests de parcours (ils existent). Au 3 octobre, 16 tests unitaires échouent, dont 11 parce que le produit `estran` a été retiré du jeu d'essai le 19 septembre. Les parcours n'ont pas été relancés. À remettre au vert.
4. **Au Taquet en ligne.** `musicdanceroller.com` sert le nouveau site depuis la bascule, et les 11 redirections répondent en 308 (vérifié le 16 octobre). Reste ouvert : l'adresse canonique pointe toujours vers `http://localhost:3100` sur le domaine réel (variable `NEXT_PUBLIC_SERVER_URL` à régler sur Vercel).
5. **Engagements de service.** « Réponse sous 24 h ouvrées », « premier appel de 30 minutes », « devis et planning sous 48 h » sont repris de ton ancien site (`portfolio/lib/copy.ts`). Toujours valables ?

## À vérifier ensuite

- Au Taquet : le site a-t-il été commandé et livré au client (le site l'affiche « En ligne », sur musicdanceroller.com) ? Plan Vercel et usage commercial signalés au client ? Compte admin par défaut changé ? Contenu périmé en ligne (mentions légales et page contact décrivent encore un formulaire supprimé).
- 3Codes : poste toujours actuel (« depuis avril 2023 ») ? Rôle exact sur chaque plateforme FIM et UCI ? « À fort trafic » reste sans chiffre.
- Ignite : statut (« en cours de développement » sur le site).
- Master Ynov 2024 – 2026 : terminé, diplôme obtenu ?
- Méthode : ton ancien site avait 3 étapes ; l'étape « On teste et on documente » est un ajout.
- Compétences : WordPress ajouté (présent au CV) ; Node.js, Design systems et Accessibilité retirés.
- Captures : celles de Coquelicot datent du 13 septembre, avant la refonte du 19 au 24. À refaire : accueil, boutique, une page produit avec variantes, un panier rempli avec point relais. Captures du back-office (Payload avec aperçu en direct, kanban Coquelicot) à fournir.
- Le CV n'est plus à jour (ni Au Taquet ni Coquelicot nommés).
- Domaine final : `SITE.url` vaut encore `https://www.opaza.fr`, qui sert l'ancien portfolio.

Sauvegarde complète de l'état d'avant refonte : `.backup/avant-refonte-2026-10-03.tar.gz`.
