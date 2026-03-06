import type {TestProject} from 'vitest/node';

let container: {stop(): Promise<unknown>; getConnectionString?(): string; getConnectionUri?(): string};

export const setup = async (project: TestProject) => {
    const dbType = project.config.env.DB_TYPE;

    process.env.DATABASE_TYPE = dbType;

    if (dbType === 'mongodb') {
        const mongoImage = project.config.env.MONGO_DB_IMAGE;

        if (!mongoImage) {
            throw new Error('MONGO_DB_IMAGE is not set. Check your vitest project setup.');
        }

        const {MongoDBContainer} = await import('@testcontainers/mongodb');
        container = await new MongoDBContainer(mongoImage).start();

        process.env.DATABASE_URL = `${container.getConnectionString?.()}?directConnection=true`;
    } else if (dbType === 'postgres') {
        const postgresImage = project.config.env.POSTGRES_IMAGE;

        if (!postgresImage) {
            throw new Error('POSTGRES_IMAGE is not set. Check your vitest project setup.');
        }

        const {PostgreSqlContainer} = await import('@testcontainers/postgresql');
        container = await new PostgreSqlContainer(postgresImage).start();

        process.env.DATABASE_URL = container.getConnectionUri?.();
    } else {
        throw new Error('No or wrong DB_TYPE set. Check your vitest project setup.');
    }
};

export const teardown = async () => {
    await container?.stop();
};
