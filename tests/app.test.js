const { operacionBackend } = require('../index.js');

describe('Pruebas de la Calculadora Científica', () => {
    test('Suma correctamente 15 + 25 = 40', () => {
        expect(operacionBackend(15, 25, '+')).toBe(40);
    });

    test('Multiplica correctamente 6 * 7 = 42', () => {
        expect(operacionBackend(6, 7, '*')).toBe(42);
    });
    
    test('Calcula la potencia de 2 elevado a 3 = 8', () => {
        expect(operacionBackend(2, 3, 'pow')).toBe(8);
    });
});