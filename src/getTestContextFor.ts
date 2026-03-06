import type {BasePayload, CollectionConfig, CollectionSlug, GlobalConfig} from 'payload';
import {afterAll, beforeAll, beforeEach} from 'vitest';
import {getPayloadInstance} from './getPayloadInstance.js';

type TestContextOptions = {
    collections?: CollectionConfig[];
    globals?: GlobalConfig[];
    tsOutputFile?: string;
};

export const getTestContextFor = (options: TestContextOptions) => {
    const {collections = [], globals = [], tsOutputFile} = options;
    let payload: BasePayload;

    beforeAll(async () => {
        payload = await getPayloadInstance(collections, globals, tsOutputFile);
    });

    beforeEach(async () => {
        for (const collection of collections) {
            await payload.delete({collection: collection.slug as CollectionSlug, where: {}});
        }
    });

    afterAll(async () => {
        for (const collection of collections) {
            await payload.delete({collection: collection.slug as CollectionSlug, where: {}});
        }
    });

    return {
        get payload() {
            return payload;
        },
    };
};
