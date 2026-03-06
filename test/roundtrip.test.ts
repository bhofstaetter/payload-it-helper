import type {CollectionConfig} from 'payload';
import {expect, it} from 'vitest';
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

const ctx = getTestContextFor([DummyCollection]);

it('has an empty initial database and creates documents (beforeAll/afterAll)', async () => {
    // prepare
    const initCount = await ctx.payload.count({collection: 'dummy'});

    expect(initCount.totalDocs).toStrictEqual(0);

    const created = await ctx.payload.create({
        collection: 'dummy',
        data: {
            foo: 'bar',
        },
    });

    // test
    const result = await ctx.payload.find({collection: 'dummy'});

    // verify
    expect(result.totalDocs).toStrictEqual(1);
    expect(result.docs[0].id).toStrictEqual(created.id);
});

it('has deleted all former entries from the database (beforeEach)', async () => {
    // prepare
    const initCount = await ctx.payload.count({collection: 'dummy'});
    expect(initCount.totalDocs).toStrictEqual(0);

    const created = await ctx.payload.create({
        collection: 'dummy',
        data: {
            foo: 'bar',
        },
    });

    // test
    const result = await ctx.payload.find({collection: 'dummy'});

    // verify
    expect(result.totalDocs).toStrictEqual(1);
    expect(result.docs[0].id).toStrictEqual(created.id);
});
