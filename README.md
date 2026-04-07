# TP1 - Tests Jest Avancés

## 📋 Description

Ce projet contient une série de tests complets avec Jest pour apprendre et maîtriser les bonnes pratiques du testing en JavaScript.

**4 exercices principaux** + **Bonus questions** avec couverture de code complète.

---

## 📁 Structure du Projet

```
tp1-tests/
├── src/
│   ├── greet.js              # Fonction de salutation multilingue
│   ├── calculator.js         # Fonctions mathématiques
│   ├── emailValidator.js     # Validation d'email et extraction de domaine
│   └── cart.js               # Classe de gestion de panier
├── tests/
│   ├── greet.test.js         # 6 tests
│   ├── calculator.test.js    # 15 tests (+ 1 bonus)
│   ├── emailValidator.test.js # 16 tests
│   └── cart.test.js          # 17 tests (13 + 4 bonus)
├── bonusexercice.md          # Questions BONUS avec réponses
├── README.md                 # Ce fichier
└── .gitignore               # Exclusions Git
```

---

## ✨ Caractéristiques

### Exercices Implémentés

**Exercice 1 - greet.js** ✅
- Test d'une fonction multilingue
- Pattern AAA (Arrange, Act, Assert)
- Gestion des cas d'erreur

**Exercice 2 - calculator.js** ✅
- Tests paramétrés avec `test.each()`
- Validation des arguments
- Gestion des cas limites (division par zéro)
- **+ 1 bonus test** pour atteindre 100% couverture

**Exercice 3 - emailValidator.js** ✅
- Validation d'emails (cas valides et invalides)
- Extraction de domaine
- Tests paramétrés

**Exercice 4 - cart.js** ✅
- Classe de panier avec gestion d'état
- `beforeEach()` pour l'isolation des tests
- Validation des données
- **+ 4 tests bonus** (Partie B)

### Tests Bonus - Partie B

Voir [bonusexercice.md](bonusexercice.md) pour les réponses détaillées aux trois questions principales :

1. **Pourcentage de couverture par fichier** — Tous à **100%** ✅
2. **Branches non couvertes** — Aucune! ✅
3. **Tests manquants** — Tous implémentés! ✅

**4 tests avancés ajoutés au cart:**
- Panier vide → total() === 0 (edge case)
- addItem avec qty=0 (comportement et opinion)
- Chaînage addItem + removeItem + addItem (scénario réaliste)
- Deux remises successives (comportement documenté)

---

## 🚀 Installation & Utilisation

### Installation

```bash
npm install
```

### Lancer les tests

```bash
npm test
```

### Générer un rapport de couverture

```bash
npm run test:coverage
```

Puis ouvrir: `coverage/lcov-report/index.html`

---

## 📊 Couverture de Code

| Fichier | Statements | Branches | Functions | Lines |
|---------|-----------|----------|-----------|-------|
| cart.js | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| emailValidator.js | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| greet.js | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| calculator.js | 100% ✅ | 100% ✅ | 100% ✅ | 100% ✅ |
| **TOTAL** | **100%** ✅ | **100%** ✅ | **100%** ✅ | **100%** ✅ |

---

## 📚 Documents Importants

- **[bonusexercice.md](bonusexercice.md)** — Réponses aux 3 questions bonus + Partie B
- **package.json** — Configuration npm et dépendances

---

## 🎯 Résultats des Tests

```
Test Suites: 4 passed, 4 total
Tests:       55 passed, 55 total
Snapshots:   0 total
Time:        ~0.73s
Coverage:    100% ✅
```

---

## 📝 Key Takeaways

✅ **CommonJS** (require/module.exports) obligatoire, pas d'ES6 imports  
✅ **AAA Pattern** (Arrange, Act, Assert) pour chaque test  
✅ **beforeEach()** pour l'isolation et le setup  
✅ **test.each()** pour les tests paramétrés  
✅ **Assertions matches** : toBe(), toEqual(), toThrow(), toHaveLength(), etc.  
✅ **Edge cases** : empty states, negative values, invalid inputs  
✅ **Code coverage** : aim for 100% branches, not just statements  

---

## 👨‍💻 Auteur

TP1 - Jest Testing Masterclass

**Status**: ✅ COMPLÉTÉ - Tous les exercises + bonus questions résolus

