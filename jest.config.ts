/** @type {import('ts-jest').JestConfigWithTsJest} */
module.exports = {
  preset: 'ts-jest',
  testEnvironment: 'jest-environment-jsdom',
  setupFilesAfterEnv: ['<rootDir>/src/setupTests.ts'],
  moduleNameMapper: {
    // Menangani CSS/Assets (agar Jest tidak error saat import CSS)
    '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
    // Menangani Path Alias yang Anda buat tadi
    '^@component/(.*)$': '<rootDir>/src/components/$1',
    '^@utils/(.*)$': '<rootDir>/src/utils/$1',
  },
  transform: {
    // Menggunakan ts-jest untuk mengolah file tsx
    '^.+\\.tsx?$': ['ts-jest', { tsconfig: 'tsconfig.app.json' }],
  },
};