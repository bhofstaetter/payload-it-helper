import {mongooseAdapter} from '@payloadcms/db-mongodb';
import {postgresAdapter} from '@payloadcms/db-postgres';
import {type BasePayload, buildConfig, type CollectionConfig, getPayload} from 'payload';
import {generateTypes} from 'payload/node';

let cachedPayload: BasePayload | null = null;
let cachedForUrl: string | null = null;

const getDbAdapter = () => {
    const dbType = process.env.DATABASE_TYPE;

    if (dbType === 'mongodb') {
        return mongooseAdapter({
            url: process.env.DATABASE_URL || '',
        });
    } else if (dbType === 'postgres') {
        return postgresAdapter({
            pool: {
                connectionString: process.env.DATABASE_URL || '',
            },
        });
    }

    throw new Error('No or wrong DB_TYPE set. Check your vitest project setup.');
};

export const getPayloadInstance = async (collections: CollectionConfig[], tsOutputFile?: string) => {
    const currentUrl = process.env.DATABASE_URL || '';

    if (cachedPayload && cachedForUrl === currentUrl) {
        return cachedPayload;
    }

    const config = buildConfig({
        collections,
        secret: 'test-secret',
        db: getDbAdapter(),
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
