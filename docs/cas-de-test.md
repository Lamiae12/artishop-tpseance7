# Cas de test - Panier ArtiShop

## Regles metier et oracle

Nadia (PO) fixe les regles suivantes : tajine de Safi a 250 MAD, stock de 12 unites; livraison a Rabat a 35 MAD; livraison offerte des 1 000 MAD apres remise; le code RAMADAN20 retire 20 %.

| ID | Objectif | Donnees | Resultat attendu |
| --- | --- | --- | --- |
| TC01 | Quantite, limite basse invalide | quantite 0, stock 12 | erreur: quantite doit etre un entier positif |
| TC02 | Quantite, limite basse valide | quantite 1, stock 12 | acceptee |
| TC03 | Quantite, limite haute valide | quantite 12, stock 12 | acceptee |
| TC04 | Quantite, limite haute invalide | quantite 13, stock 12 | erreur: stock insuffisant |
| TC05 | Livraison payante sous 1 000 MAD | 2 tajines a 250 MAD, Rabat | 500 + 35 = 535 MAD |
| TC06 | Livraison offerte au seuil de 1 000 MAD | 4 tajines a 250 MAD, Rabat | 1 000 MAD |
| TC07 | RAMADAN20 applique une seule fois | 2 tajines, Rabat, RAMADAN20 saisi deux fois | 500 x 0,8 + 35 = 435 MAD |

## Partitions d'equivalence et limites

TC01 a TC04 testent les valeurs autour des bornes de quantite: zero, la borne valide basse, la borne valide haute, puis une valeur au-dessus du stock. TC05 et TC06 encadrent le seuil de livraison offerte, avec une commande sous le seuil et une commande exactement au seuil.

TC07 n'est pas automatise pendant l'activite 4. Il est conserve pour l'activite 5 afin de suivre le cycle TDD rouge, vert, refactor sur le bug RAMADAN20.
