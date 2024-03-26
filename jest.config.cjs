module.exports = {
  roots: ['<rootDir>/src'],
  collectCoverageFrom: [
    '<rootDir>/src/**/*.ts',
    '!<rootDir>/src/main/**',
    '!<rootDir>/src/tests/**',
    '!<rootDir>/src/helpers/**',
    '!<rootDir>/src/databases/**',
    '!<rootDir>/src/repository/**/*-factory.ts',
    '!<rootDir>/src/**/*-stub.ts',
  ],
  coverageDirectory: 'test-reports/coverage',
  coverageReporters: ['text', 'html', 'cobertura', 'lcov'],
  coverageProvider: 'babel',
  // testEnvironment: 'node',
  // preset: 'ts-jest',
  transform: {
      '.+\\.ts$': 'ts-jest',
  },
    testResultsProcessor: 'jest-junit',
  reporters: [
    'default',
    [
        'jest-junit',
        {
            outputDirectory: 'test-reports',
            outputName: 'jest-junit.xml',
        },
    ],
  ],
};
