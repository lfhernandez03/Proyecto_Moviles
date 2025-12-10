// Pruebas para validadores
import { Validators } from '../validators';

describe('Validadores', () => {
  describe('isValidEmail', () => {
    test('debe aceptar emails válidos', () => {
      expect(Validators.isValidEmail('usuario@ejemplo.com')).toBe(true);
      expect(Validators.isValidEmail('test@mail.co')).toBe(true);
    });

    test('debe rechazar emails sin @', () => {
      expect(Validators.isValidEmail('invalido.com')).toBe(false);
    });

    test('debe rechazar emails sin dominio', () => {
      expect(Validators.isValidEmail('usuario@')).toBe(false);
    });
  });

  describe('isValidPassword', () => {
    test('debe aceptar contraseñas de 6+ caracteres', () => {
      expect(Validators.isValidPassword('123456')).toBe(true);
      expect(Validators.isValidPassword('passwordlargo')).toBe(true);
    });

    test('debe rechazar contraseñas cortas', () => {
      expect(Validators.isValidPassword('12345')).toBe(false);
      expect(Validators.isValidPassword('')).toBe(false);
    });

    test('debe validar con longitud mínima personalizada', () => {
      expect(Validators.isValidPassword('1234', 4)).toBe(true);
      expect(Validators.isValidPassword('12345678', 8)).toBe(true);
      expect(Validators.isValidPassword('123', 4)).toBe(false);
    });
  });

  describe('isValidName', () => {
    test('debe aceptar nombres válidos', () => {
      expect(Validators.isValidName('Juan')).toBe(true);
      expect(Validators.isValidName('María García')).toBe(true);
    });

    test('debe rechazar nombres vacíos', () => {
      expect(Validators.isValidName('')).toBe(false);
      expect(Validators.isValidName('   ')).toBe(false);
    });
  });
});
