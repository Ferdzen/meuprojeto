import type { Config } from 'jest';

const config: Config = {
    testEnvironment: 'jest-environment-jsdom',
    setupFilesAfterEnv: ['<rootDir>/jest-setup.ts'],


    transform: {
        '^.+\\.(t|j)sx?$': [
            '@swc/jest',
            {
                jsc: {
                    parser: {
                        syntax: 'typescript',
                        tsx: true,
                    },
                    transform: {
                        react: {
                            runtime: 'automatic',
                        },
                    },
                },
            },
        ],
    },

    moduleNameMapper: {
        '\\.(css|less|scss|sass)$': 'identity-obj-proxy',
        '\\.(jpg|jpeg|png|gif|svg)$':
            '<rootDir>/tests/__mocks__/fileMock.js',
    },

    coveragePathIgnorePatterns: [
        '/node_modules/',
        'index.tsx',
        'bootstrap.tsx',
        '<rootDir>/src/models/',
        '<rootDir>/src/services/mocks/',
    ],

    watchPathIgnorePatterns: [
        '/node_modules/',
    ],

    fakeTimers: {
        enableGlobally: true,
    },


};

export default config;
