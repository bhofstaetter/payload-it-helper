import {type BasePayload, buildConfig, type CollectionConfig, type GlobalConfig, getPayload} from 'payload';
import {generateTypes} from 'payload/node';

let cachedPayload: BasePayload | null = null;
let cachedForUrl: string | null = null;

const getDbAdapter = async () => {
    const dbType = process.env.DATABASE_TYPE;

    if (dbType === 'mongodb') {
        const {mongooseAdapter} = await import('@payloadcms/db-mongodb');
        return mongooseAdapter({
            url: process.env.DATABASE_URL || '',
        });
    } else if (dbType === 'postgres') {
        const {postgresAdapter} = await import('@payloadcms/db-postgres');
        return postgresAdapter({
            pool: {
                connectionString: process.env.DATABASE_URL || '',
            },
        });
    }

    throw new Error('No or wrong DB_TYPE set. Check your vitest project setup.');
};

export const getPayloadInstance = async (
    collections: CollectionConfig[],
    globals: GlobalConfig[],
    tsOutputFile?: string,
) => {
    const currentUrl = process.env.DATABASE_URL || '';

    if (cachedPayload && cachedForUrl === currentUrl) {
        return cachedPayload;
    }

    const config = buildConfig({
        collections,
        globals,
        secret: 'test-secret',
        db: await getDbAdapter(),
        typescript: {
            outputFile: tsOutputFile ?? '/dev/null',
        },
    });

    cachedPayload = await getPayload({config});
    cachedForUrl = currentUrl;

    if (tsOutputFile) {
        await generateTypes(cachedPayload.config);
    }

    return cachedPayload;
};
