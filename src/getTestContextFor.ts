import type {BasePayload, CollectionConfig, CollectionSlug} from 'payload';
import {afterAll, beforeAll, beforeEach} from 'vitest';
import {getPayloadInstance} from './getPayloadInstance.js';

export const getTestContextFor = (collections: CollectionConfig[], tsOutputFile?: string) => {
    let payload: BasePayload;

    beforeAll(async () => {
        payload = await getPayloadInstance(collections, tsOutputFile);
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
