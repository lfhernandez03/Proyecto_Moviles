// Pruebas para funciones de moneda
import { 
  formatCurrency, 
  formatSignedCurrency, 
  formatInputValue, 
  parseFormattedValue 
} from '../currency';

describe('Funciones de Moneda', () => {
  describe('formatCurrency', () => {
    test('debe formatear números grandes correctamente', () => {
      expect(formatCurrency(1000000)).toBe('$ 1.000.000 COP');
      expect(formatCurrency(5000)).toBe('$ 5.000 COP');
    });

    test('debe manejar cero', () => {
      expect(formatCurrency(0)).toBe('$ 0 COP');
    });

    test('debe formatear sin símbolo de moneda', () => {
      expect(formatCurrency(2500, false)).toBe('$ 2.500');
    });
  });

  describe('formatSignedCurrency', () => {
    test('debe agregar + para ingresos', () => {
      expect(formatSignedCurrency(5000, 'income')).toBe('+$ 5.000');
    });

    test('debe agregar - para gastos', () => {
      expect(formatSignedCurrency(3000, 'expense')).toBe('-$ 3.000');
    });

    test('debe manejar cero correctamente', () => {
      expect(formatSignedCurrency(0, 'income')).toBe('+$ 0');
      expect(formatSignedCurrency(0, 'expense')).toBe('-$ 0');
    });
  });

  describe('formatInputValue', () => {
    test('debe formatear valores numéricos', () => {
      expect(formatInputValue('5000')).toBe('5.000');
      expect(formatInputValue('1000000')).toBe('1.000.000');
    });

    test('debe limpiar caracteres no numéricos', () => {
      expect(formatInputValue('5.000')).toBe('5.000');
      expect(formatInputValue('$1,000')).toBe('1.000');
      expect(formatInputValue('abc123def')).toBe('123');
    });

    test('debe retornar string vacío para input vacío', () => {
      expect(formatInputValue('')).toBe('');
      expect(formatInputValue('abc')).toBe('');
    });
  });

  describe('parseFormattedValue', () => {
    test('debe convertir strings formateados a números', () => {
      expect(parseFormattedValue('5.000')).toBe(5000);
      expect(parseFormattedValue('1.000.000')).toBe(1000000);
    });

    test('debe manejar strings con símbolos', () => {
      expect(parseFormattedValue('$ 5.000')).toBe(5000);
      expect(parseFormattedValue('$1,000')).toBe(1000);
    });

    test('debe retornar 0 para valores inválidos', () => {
      expect(parseFormattedValue('')).toBe(0);
      expect(parseFormattedValue('abc')).toBe(0);
    });
  });
});
