const { Client } = require('../../dist/client');
const { Logs } = require('../../dist/services/logs');

const { fetch: mockedFetch, Response } = require('undici');
jest.mock('undici', () => ({
    ...jest.requireActual('undici'),
    fetch: jest.fn(),
}));

describe('Logs', () => {
    const client = new Client();
    const logs = new Logs(client);

    test('test method list()', async () => {
        const data = {
            total: 5,
            logs: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await logs.list();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method get()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            resourceType: 'functions',
            resourceId: '610fc2f985ee0',
            resourceInternalId: '42',
            deploymentId: '610fc2f985ee0',
            region: 'fra',
            timestamp: '2020-10-15T06:38:00.000+00:00',
            stream: 'stdout',
            message: 'Listening on port 3000',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await logs.get(
            '<LOG_ID>',
            'functions',
            '<RESOURCE_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
});
