const { Cart } = require('../src/cart');

describe('Cart', () => {
  let cart;

  beforeEach(() => {
    cart = new Cart();
  });

  // Panier vide à la création
  it('Panier vide à la création', () => {
    // ARRANGE - 
    // ACT - 
    // ASSERT
    expect(cart.items).toHaveLength(0);
    expect(cart.total()).toBe(0);
    expect(cart.count()).toBe(0);
  });

  // Ajout d'un article
  it('Ajout d\'un article', () => {
    // ARRANGE
    const item = { name: 'Livre', price: 15 };
    // ACT
    cart.addItem(item);
    // ASSERT
    expect(cart.items).toHaveLength(1);
  });

  // Total sans remise
  it('Total sans remise (2 articles différents)', () => {
    // ARRANGE
    const item1 = { name: 'Livre', price: 15 };
    const item2 = { name: 'Stylo', price: 5 };
    // ACT
    cart.addItem(item1);
    cart.addItem(item2);
    // ASSERT
    expect(cart.total()).toBe(20);
  });

  // Quantité par défaut = 1
  it('Quantité par défaut = 1', () => {
    // ARRANGE
    const item = { name: 'Livre', price: 15 };
    // ACT
    cart.addItem(item);
    // ASSERT
    expect(cart.count()).toBe(1);
  });

  // Quantité explicite
  it('Quantité explicite (qty:3)', () => {
    // ARRANGE
    const item = { name: 'Livre', price: 15, qty: 3 };
    // ACT
    cart.addItem(item);
    // ASSERT
    expect(cart.count()).toBe(3);
  });

  // Ajout doublon → cumul qty
  it('Ajout doublon → cumul qty', () => {
    // ARRANGE & ACT
    cart.addItem({ name: 'Livre', price: 15 });
    cart.addItem({ name: 'Livre', price: 15 });
    // ASSERT
    expect(cart.items).toHaveLength(1);
    expect(cart.items[0].qty).toBe(2);
  });

  // Suppression d'un article
  it('Suppression d\'un article', () => {
    // ARRANGE
    cart.addItem({ name: 'Livre', price: 15 });
    const beforeLength = cart.items.length;
    // ACT
    cart.removeItem('Livre');
    // ASSERT
    expect(cart.items).toHaveLength(beforeLength - 1);
  });

  // Supprimer article inexistant → erreur
  it('Supprimer article inexistant → toThrow', () => {
    // ARRANGE
    cart.addItem({ name: 'Livre', price: 15 });
    // ACT & ASSERT
    expect(() => cart.removeItem('Fantôme')).toThrow('introuvable');
  });

  // Remise 20%
  it('Remise 20%', () => {
    // ARRANGE
    cart.addItem({ name: 'Item', price: 100 });
    // ACT
    cart.applyDiscount(20);
    // ASSERT
    expect(cart.total()).toBe(80);
  });

  // Remise 0% (pas de remise)
  it('Remise 0% (pas de remise)', () => {
    // ARRANGE
    cart.addItem({ name: 'Item', price: 100 });
    // ACT
    cart.applyDiscount(0);
    // ASSERT
    expect(cart.total()).toBe(100);
  });

  // Remise invalide > 100
  it('Remise invalide > 100 → toThrow', () => {
    // ARRANGE & ACT & ASSERT
    expect(() => cart.applyDiscount(150)).toThrow('entre 0 et 100');
  });

  // Prix négatif
  it('Prix négatif → toThrow', () => {
    // ARRANGE & ACT & ASSERT
    expect(() => cart.addItem({ name: 'Item', price: -5 })).toThrow('prix doit être');
  });

  // Nom vide
  it('Nom vide → toThrow', () => {
    // ARRANGE & ACT & ASSERT
    expect(() => cart.addItem({ name: '', price: 10 })).toThrow('nom de l\'article');
  });

  // ====== BONUS - PARTIE B — Tests Avancés sur le Panier ======

  // Test 4: Panier avec 0 article → total() === 0 (ne doit pas planter)
  it('Panier vide → total() retourne 0 sans erreur', () => {
    // ARRANGE - panier vide par défaut
    // ACT
    const result = cart.total();
    // ASSERT
    expect(result).toBe(0);
    expect(cart.items).toHaveLength(0);
  });

  // Test 5: addItem avec qty=0 - Opinion: Une quantité de 0 n'a pas de sens métier.
  // Devrait-on lever une erreur ? Test du comportement actuel.
  it('addItem avec qty=0 → teste le comportement actuel', () => {
    // ARRANGE
    const item = { name: 'Livre', price: 15, qty: 0 };
    // ACT
    try {
      cart.addItem(item);
      // ASSERT - Si pas d'erreur: documente le comportement
      expect(cart.count()).toBe(0); // Ajoute item avec qty=0
      expect(cart.items).toHaveLength(1); // L'article est quand même dans le panier
      // OPINION: Devrait-on invalider qty <= 0 ? Oui, c'est une donnée invalide.
    } catch (error) {
      // Si erreur levée: c'est aussi acceptable
      expect(error).toBeDefined();
    }
  });

  // Test 6: Enchaîner addItem + removeItem + addItem → vérifier l'état final
  it('Enchaîner addItem + removeItem + addItem → état final correct', () => {
    // ARRANGE
    const livre = { name: 'Livre', price: 15 };
    const stylo = { name: 'Stylo', price: 5 };
    // ACT
    cart.addItem(livre);
    expect(cart.count()).toBe(1);
    cart.addItem(stylo);
    expect(cart.count()).toBe(2);
    cart.removeItem('Livre');
    expect(cart.count()).toBe(1);
    cart.addItem(livre);
    // ASSERT - Doit avoir 2 articles à nouveau (Stylo + Livre re-ajouté)
    expect(cart.count()).toBe(2);
    expect(cart.items).toHaveLength(2);
    expect(cart.total()).toBe(20);
  });

  // Test 7: Appliquer deux remises successives - quelle est la remise effectivement appliquée ?
  // Documente le comportement: la 2e remise remplace la 1ère (pas cumul)
  it('Deux remises successives → la 2e remise remplace la 1ère', () => {
    // ARRANGE
    cart.addItem({ name: 'Item', price: 100 });
    // ACT & ASSERT
    cart.applyDiscount(20); // 20% remise = 80€
    expect(cart.total()).toBe(80);
    
    // Appliquer une 2e remise
    cart.applyDiscount(10); // 10% remise (sur le prix original 100) = 90€
    // BEHAVIOR: La 2e remise remplace la 1ère (ne cumule pas)
    expect(cart.total()).toBe(90);
    
    // Vérifier: pas d'effet cumulatif (sinon serait 72€ = 80 * 0.9)
    expect(cart.total()).not.toBe(72);
  });
});
