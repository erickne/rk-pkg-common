module.exports = {
    roots: ['<rootDir>/src'],
    collectCoverageFrom: [
        '<rootDir>/src/**/*.ts',
        '!<rootDir>/src/main/**',
        '!<rootDir>/src/tests/**',
        '!<rootDir>/src/databases/**',
        '!<rootDir>/src/repository/**/*-factory.ts',
        '!<rootDir>/src/**/*-stub.ts',
        "!<rootDir>/src/index.ts",
        "!<rootDir>/src/charts/index.ts",
        "!<rootDir>/src/helpers/index.ts",
        "!<rootDir>/src/helpers/log-debug.ts",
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
