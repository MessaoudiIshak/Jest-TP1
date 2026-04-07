const { add, subtract, multiply, divide } = require('../src/calculator.js');
describe('Calculator', () => {
    describe('add', () => {
        it('retourne la somme de deux entiers', () => {
            // ARRANGE
            const a = 2;
            const b = 3;
            // ACT
            const result = add(a, b);
            // ASSERT
            expect(result).toBe(5);
        });
        it('retourne 0 si les deux arguments sont 0', () => {
            // ARRANGE
            const a = 0;
            const b = 0;
            // ACT
            const result = add(a, b);
            // ASSERT
            expect(result).toBe(0);
        });
        it('faire la soustraction si un des arguments est négatif', () => {
            // ARRANGE
            const a = -5;
            const b = 5;
            // ACT
            const result = add(a, b);
            // ASSERT
            expect(result).toBe(0);
        }
        );
        it('lève une erreur si un des arguments n\'est pas un nombre', () => {
            // ARRANGE
            const a = "a";
            const b = 5;
            // ACT & ASSERT
            expect(() => add(a, b)).toThrow('Les arguments doivent être des nombres');
        });
        it('faire la somme entre deux nombres à virgule', () => {
            // ARRANGE
            const a = 0.1;
            const b = 0.2;
            // ACT
            const result = add(a, b);
            // ASSERT
            expect(result).toBeCloseTo(0.3);
        });

    });
    describe('subtract', () => {
        it('retourne la différence de deux entiers', () => {
            // ARRANGE
            const a = 10;
            const b = 3;
            // ACT
            const result = subtract(a, b);
            // ASSERT
            expect(result).toBe(7);
        });
        it("retourne la différence de deux nombres négatives", () => {
            // ARRANGE
            const a = -2;
            const b = -3;
            // ACT
            const result = subtract(a, b);
            // ASSERT
            expect(result).toBe(1);
        });

        // 🎁 BONUS TEST - Pour atteindre 100% de couverture
        it('lève une erreur si un des arguments n\'est pas un nombre', () => {
            // ARRANGE
            const a = "10";
            const b = 3;
            // ACT & ASSERT
            expect(() => subtract(a, b)).toThrow('Les arguments doivent être des nombres');
        });
    });
    describe('multiply', () => {
         test.each([
            [2, 3, 6],
            [0, 5, 0],
            [-4, 3, -12],
            [1.5, 2, 3],
            ])('multiply(%i, %i) retourne %i', (a, b, expected) => {
                // ACT
                const result = multiply(a, b);
                // ASSERT
                expect(result).toBe(expected);
             });
    });
    describe('divide', () => {
        test.each([
            [10, 2, 5],
            [7, 2, 3.5],
            [0, 5, 0],
            ])('divide(%f, %f) should return %f', (a, b, expected) => {
                // ACT
                const result = divide(a, b);
                // ASSERT
                expect(result).toBe(expected);
            });
        it('lève une erreur en cas de division par zéro', () => {
            // ARRANGE
            const a = 10;
            const b = 0;
            // ACT & ASSERT
            expect(() => divide(a, b)).toThrow('Division par zéro impossible');
        }
        );
    });
});