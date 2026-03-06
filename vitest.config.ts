import tsconfigPaths from 'vite-tsconfig-paths';
import {defineConfig} from 'vitest/config';

export default defineConfig({
    plugins: [tsconfigPaths()],
    test: {
        globals: true,
        clearMocks: true,
        mockReset: true,
        restoreMocks: true,
        environment: 'node',
        projects: [
            {
                extends: true,
                test: {
                    name: 'unit',
                    include: ['./test/**/error-cases.test.ts'],
                },
            },
            {
                extends: true,
                test: {
                    name: 'integration',
                    include: ['./test/**/roundtrip.test.ts'],
                    globalSetup: './src/setup.ts',
                    testTimeout: 30000,
                    hookTimeout: 30000,
                    fileParallelism: false,
                    env: {
                        DB_TYPE: 'mongodb',
                        MONGO_DB_IMAGE: 'mongo:8.0',
                    },
                },
            },
            {
                extends: true,
                test: {
                    name: 'postgres',
                    include: ['./test/**/roundtrip.test.ts'],
                    globalSetup: './src/setup.ts',
                    testTimeout: 30000,
                    hookTimeout: 30000,
                    fileParallelism: false,
                    env: {
                        DB_TYPE: 'postgres',
                        POSTGRES_IMAGE: 'postgres:18.2-alpine',
                    },
                },
            },
        ],
    },
});
