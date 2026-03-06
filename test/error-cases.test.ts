import {describe, expect, it, vi} from 'vitest';
import type {TestProject} from 'vitest/node';
import {getPayloadInstance} from '@/getPayloadInstance';
import {setup} from '@/setup';

const createTestProject = (env: Record<string, string>) => ({config: {env}}) as TestProject;

describe('setup', () => {
    it('throws when DB_TYPE is missing', async () => {
        await expect(setup(createTestProject({}))).rejects.toThrow('No or wrong DB_TYPE set');
    });

    it('throws when DB_TYPE is invalid', async () => {
        await expect(setup(createTestProject({DB_TYPE: 'sqlite'}))).rejects.toThrow('No or wrong DB_TYPE set');
    });

    it('throws when DB_TYPE is mongodb but MONGO_DB_IMAGE is missing', async () => {
        await expect(setup(createTestProject({DB_TYPE: 'mongodb'}))).rejects.toThrow('MONGO_DB_IMAGE is not set');
    });

    it('throws when DB_TYPE is postgres but POSTGRES_IMAGE is missing', async () => {
        await expect(setup(createTestProject({DB_TYPE: 'postgres'}))).rejects.toThrow('POSTGRES_IMAGE is not set');
    });
});

describe('getPayloadInstance', () => {
    it('throws when DB_TYPE is invalid', async () => {
        vi.stubEnv('DATABASE_TYPE', 'sqlite');

        await expect(getPayloadInstance([], [])).rejects.toThrow('No or wrong DB_TYPE set');

        vi.unstubAllEnvs();
    });
});
