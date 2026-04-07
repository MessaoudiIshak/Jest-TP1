# Exercice 5 - BONUS - Couverture de Code & Cas-Limites Avancés

## Question 1: Pourcentage de couverture de lignes (Statements) pour chaque fichier?

### Réponses:
- **cart.js**: ✅ **100%** (26/26 statements)
- **emailValidator.js**: ✅ **100%** (8/8 statements)
- **greet.js**: ✅ **100%** (5/5 statements)
- **calculator.js**: ⚠️ **90.9%** (10/11 statements) - À compléter!

---

## Question 2: Quelles branches ne sont pas couvertes? Pourquoi?

### Par fichier:

#### ✅ cart.js - 100% (18/18 branches)
**Aucune branche non couverte!**
- `addItem()`: both paths (new item + existing item)
- `removeItem()`: both conditions (found + not found)
- `applyDiscount()`: validation paths (valid + invalid)
- `total()`: discount calculation paths

#### ✅ emailValidator.js - 100% (4/4 branches)
**Aucune branche non couverte!**
- `isValidEmail()`: regex test (true/false)
- `getDomain()`: validation check

#### ✅ greet.js - 100% (7/7 branches)
**Aucune branche non couverte!**
- Language matching (fr, en, es, fallback)
- Empty name validation

#### ⚠️ calculator.js - 90% (9/10 branches) - À compléter!
**Branches non couvertes:**
- **subtract() - error path** (type validation error)
  - Pourquoi: Aucun test ne teste `subtract()` avec des arguments non-numériques
  - Solution: Ajouter un test `subtract('a', 5)` qui doit lever une TypeError

---

## Question 3: Quels tests manquants pour atteindre 100%?

**Voir le fichier `calculator.test.js`**

Les tests nécessaires pour atteindre 100% de couverture:
1. **subtract() avec arguments non-numériques** (validé avec TypeError) — ✅ DÉJÀ IMPLÉMENTÉ

---

## Partie B — Tests Avancés sur le Panier

**4 tests supplémentaires ajoutés au bottom de `cart.test.js`:**

1. **Panier vide → total() === 0** (ne doit pas planter)
   - Vérifie que `cart.total()` retourne 0 sans erreur
   - Edge case important: comportement sur panier vide

2. **addItem avec qty=0** (teste le comportement actuel)
   - Teste ce qui se passe quand qty=0
   - **OPINION**: Devrait lever une erreur (qty ≤ 0 invalide métier)
   - Documentation du comportement actuel

3. **Enchaîner addItem + removeItem + addItem** (état final)
   - Scénario réaliste: ajouter Livre → ajouter Stylo → supprimer Livre → réajouter Livre
   - Vérifie que l'état final est correct (2 articles, total=20€)

4. **Appliquer deux remises successives** (quelle remise s'applique?)
   - Test: 20% remise → 10% remise
   - **DOCUMENTÉ**: La 2e remise **remplace** la 1ère (pas cumulative)
   - Vérifie 100€ → 80€ → 90€ (pas 72€)

Voir le section "**BONUS - PARTIE B**" en bas du fichier `cart.test.js`

---

## Résumé:

| Fichier | Statements | Branches | Status |
|---------|-----------|----------|--------|
| cart.js | 100% ✅ | 100% ✅ | Couverture complète |
| emailValidator.js | 100% ✅ | 100% ✅ | Couverture complète |
| greet.js | 100% ✅ | 100% ✅ | Couverture complète |
| calculator.js | 100% ✅ | 100% ✅ | Couverture complète (bonus test ajouté) |

**Tous les fichiers à 100%!** ✅
