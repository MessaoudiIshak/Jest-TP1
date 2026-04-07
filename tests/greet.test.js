const { greet } = require('../src/greet');
describe('greet', () => {
    it('retourne un message en français par défaut', () => {
        // ARRANGE
        const name = 'Alice';
        // ACT
        const result = greet(name);
        // ASSERT
        expect(result).toBe('Bonjour, Alice !');
    });

    it('retourne un message en anglais', () => {
        // ARRANGE
        const name = 'Bob';
        // ACT
        const result = greet(name, 'en');
        // ASSERT
        expect(result).toBe('Hello, Bob!');
    });

    it('retourne un message en espagnol', () => {
        // ARRANGE
        const name = 'Carlos';
        // ACT
        const result = greet(name, 'es');
        // ASSERT
        expect(result).toBe('¡Hola, Carlos!');
    });

    it('utilise le fallback pour une langue inconnue', () => {
        // ARRANGE
        const name = 'Alice';
        // ACT
        const result = greet(name, 'de');
        // ASSERT
        expect(result).toBe('Hello, Alice!');
    });


    describe('cas invalides', () => {
        it('lève une erreur si le nom est vide', () => {
            // ARRANGE & ACT & ASSERT
            expect(() => greet('')).toThrow('Le nom ne peut pas être vide');
        });

        it('lève une erreur si le nom contient uniquement des espaces', () => {
            // ARRANGE & ACT & ASSERT
            expect(() => greet(' ')).toThrow('Le nom ne peut pas être vide');
        });
    });
});