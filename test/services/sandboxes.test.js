const { Client } = require('../../dist/client');
const { InputFile } = require('../../dist/inputFile');
const { Sandboxes } = require('../../dist/services/sandboxes');

const { fetch: mockedFetch, Response } = require('undici');
jest.mock('undici', () => ({
    ...jest.requireActual('undici'),
    fetch: jest.fn(),
}));

describe('Sandboxes', () => {
    const client = new Client();
    const sandboxes = new Sandboxes(client);

    test('test method list()', async () => {
        const data = {
            total: 5,
            sandboxes: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.list();

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method create()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            image: 'universal',
            specification: 's-1vcpu-1gb',
            status: 'ready',
            url: 'https://s-9f3c1a04b7e28d65f1024c8ba3e7d95f.sandboxes.appwrite.network',
            timeout: 300,
            idleTimeout: 900,
            storage: 48211968,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.create('<SANDBOX_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method get()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            image: 'universal',
            specification: 's-1vcpu-1gb',
            status: 'ready',
            url: 'https://s-9f3c1a04b7e28d65f1024c8ba3e7d95f.sandboxes.appwrite.network',
            timeout: 300,
            idleTimeout: 900,
            storage: 48211968,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.get('<SANDBOX_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method delete()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.delete('<SANDBOX_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createExecution()', async () => {
        const data = {
            exitCode: 0,
            stdout: 'hello\n',
            stderr: '',
            truncated: true,
            duration: 0.042,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.createExecution(
            '<SANDBOX_ID>',
            '<COMMAND>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listFiles()', async () => {
        const data = {
            total: 5,
            files: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.listFiles('<SANDBOX_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createFile()', async () => {
        const data = {
            name: 'index.js',
            type: 'file',
            size: 1024,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.createFile(
            '<SANDBOX_ID>',
            '<PATH>',
            InputFile.fromBuffer(new Uint8Array(0), 'image.png'),
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteFile()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.deleteFile('<SANDBOX_ID>', '<PATH>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getFileDownload()', async () => {
        const data = new ArrayBuffer(0);
        mockedFetch.mockImplementation(() => new Response(data));
        const response = await sandboxes.getFileDownload(
            '<SANDBOX_ID>',
            '<PATH>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createFork()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            image: 'universal',
            specification: 's-1vcpu-1gb',
            status: 'ready',
            url: 'https://s-9f3c1a04b7e28d65f1024c8ba3e7d95f.sandboxes.appwrite.network',
            timeout: 300,
            idleTimeout: 900,
            storage: 48211968,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.createFork('<SANDBOX_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listPorts()', async () => {
        const data = {
            total: 5,
            ports: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.listPorts('<SANDBOX_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createPort()', async () => {
        const data = {
            port: 3000,
            listening: true,
            exposed: true,
            url: 'https://4b1e9c07d2a35f86e0c1-3000.fra.appwrite.space',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.createPort('<SANDBOX_ID>', 1);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deletePort()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.deletePort('<SANDBOX_ID>', 1);

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method listProcesses()', async () => {
        const data = {
            total: 5,
            processes: [],
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.listProcesses('<SANDBOX_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createProcess()', async () => {
        const data = {
            $id: '1',
            command: 'npm run dev',
            pty: true,
            running: true,
            cols: 80,
            rows: 24,
            startedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.createProcess('<SANDBOX_ID>');

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getProcess()', async () => {
        const data = {
            $id: '1',
            command: 'npm run dev',
            pty: true,
            running: true,
            cols: 80,
            rows: 24,
            startedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.getProcess(
            '<SANDBOX_ID>',
            '<PROCESS_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method deleteProcess()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.deleteProcess(
            '<SANDBOX_ID>',
            '<PROCESS_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method createProcessInput()', async () => {
        const data = { message: '' };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.createProcessInput(
            '<SANDBOX_ID>',
            '<PROCESS_ID>',
            '<DATA>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method getProcessOutput()', async () => {
        const data = {
            data: 'ready on port 3000\n',
            offset: 0,
            nextOffset: 19,
            running: true,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.getProcessOutput(
            '<SANDBOX_ID>',
            '<PROCESS_ID>',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateProcessSize()', async () => {
        const data = {
            $id: '1',
            command: 'npm run dev',
            pty: true,
            running: true,
            cols: 80,
            rows: 24,
            startedAt: '2020-10-15T06:38:00.000+00:00',
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.updateProcessSize(
            '<SANDBOX_ID>',
            '<PROCESS_ID>',
            1,
            1,
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
    test('test method updateStatus()', async () => {
        const data = {
            $id: '5e5ea5c16897e',
            $createdAt: '2020-10-15T06:38:00.000+00:00',
            $updatedAt: '2020-10-15T06:38:00.000+00:00',
            image: 'universal',
            specification: 's-1vcpu-1gb',
            status: 'ready',
            url: 'https://s-9f3c1a04b7e28d65f1024c8ba3e7d95f.sandboxes.appwrite.network',
            timeout: 300,
            idleTimeout: 900,
            storage: 48211968,
        };
        mockedFetch.mockImplementation(() => Response.json(data));
        const response = await sandboxes.updateStatus(
            '<SANDBOX_ID>',
            'stopped',
        );

        // Remove custom toString method on the objects to allow for clean data comparison.
        delete response.toString;

        expect(response).toEqual(data);
    });
});
