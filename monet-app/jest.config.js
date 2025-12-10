// Configuración simple de Jest para TypeScript
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'node',
  testMatch: ['**/__tests__/**/*.test.ts'],
  moduleFileExtensions: ['ts', 'js'],
  collectCoverageFrom: [
    'src/utils/**/*.ts',
    '!src/**/__tests__/**'
  ],
};
