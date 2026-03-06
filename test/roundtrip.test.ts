import type {CollectionConfig, GlobalConfig} from 'payload';
import {describe, expect, it} from 'vitest';
import {getTestContextFor} from '@/getTestContextFor';

const DummyCollection: CollectionConfig = {
    slug: 'dummy',
    fields: [
        {
            type: 'text',
            name: 'foo',
        },
    ],
};

const DummyGlobal: GlobalConfig = {
    slug: 'dummy-global',
    fields: [
        {
            type: 'text',
            name: 'bar',
        },
    ],
};

const ctx = getTestContextFor({
    collections: [DummyCollection],
    globals: [DummyGlobal],
});

describe('collections', () => {
    it('has an empty initial database and creates documents (beforeAll/afterAll)', async () => {
        const initCount = await ctx.payload.count({collection: 'dummy'});
        expect(initCount.totalDocs).toStrictEqual(0);

        const created = await ctx.payload.create({
            collection: 'dummy',
            data: {foo: 'bar'},
        });

        const result = await ctx.payload.find({collection: 'dummy'});

        expect(result.totalDocs).toStrictEqual(1);
        expect(result.docs[0].id).toStrictEqual(created.id);
    });

    it('has deleted all former entries from the database (beforeEach)', async () => {
        const initCount = await ctx.payload.count({collection: 'dummy'});
        expect(initCount.totalDocs).toStrictEqual(0);
    });
});

describe('globals', () => {
    it('can update and read a global', async () => {
        await ctx.payload.updateGlobal({
            slug: 'dummy-global',
            data: {bar: 'hello'},
        });

        const result = await ctx.payload.findGlobal({slug: 'dummy-global'});
        expect(result.bar).toStrictEqual('hello');
    });
});
