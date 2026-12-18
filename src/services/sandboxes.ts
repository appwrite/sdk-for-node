import {
    AppwriteException,
    Client,
    type Payload,
    UploadProgress,
    applyDefaults,
    encodePath,
} from '../client';
import type { Models } from '../models';
import { InputFile } from '../inputFile';

export class Sandboxes {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List the sandboxes of the project. URLs are left out of the list; get a sandbox to read its URL.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: image, specification, status
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxList>}
     */
    list(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.SandboxList>;
    /**
     * List the sandboxes of the project. URLs are left out of the list; get a sandbox to read its URL.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: image, specification, status
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    list(queries?: string[], total?: boolean): Promise<Models.SandboxList>;
    list(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.SandboxList> {
        let params: { queries?: string[]; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                total: rest[0] as boolean,
            };
        }

        const queries = params.queries;
        const total = params.total;
        const apiPath = '/sandboxes';
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof total !== 'undefined') {
            apiPayload['total'] = total;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxList',
            models: {
                sandboxList: {
                    defaults: {
                        total: 0,
                        sandboxes: [],
                    },
                    properties: {
                        sandboxes: {
                            items: 'sandbox',
                        },
                    },
                },
                sandbox: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        image: '',
                        specification: '',
                        status: '',
                        url: '',
                        timeout: 0,
                        idleTimeout: 0,
                        storage: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create an isolated sandbox and wait until it is ready. Every sandbox runs the same prepared image, with Node.js, Bun, Deno, Python, Go and Rust installed through mise, and the Appwrite CLI, git, gh and common build tools. Then run commands in it with create execution, manage its files, and start background processes and terminals. Variables are set in the environment of everything the sandbox runs. A sandbox is stopped after `idleTimeout` seconds without traffic: its files, including packages installed anywhere in it, are saved and the sandbox starts again on the next call that uses it. Running processes do not survive a stop.
     *
     * @param {string} params.sandboxId - Sandbox ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.specification - CPU and memory size of the sandbox. Your plan sets which sizes are available, as it does for functions.
     * @param {number} params.timeout - Maximum duration of one request to the sandbox URL, in seconds. 0 means no limit. Defaults to 300.
     * @param {number} params.idleTimeout - Seconds without traffic after which the sandbox is stopped. Your plan sets the maximum. Defaults to 900.
     * @param {object} params.variables - Environment variables every command, process and terminal in the sandbox inherits, as an object of names to string values. Names use letters, digits and underscores, cannot start with a digit or `SANDBOX_`, and at most 100 are allowed. Variables are stored encrypted, to set again when the sandbox starts after a stop, and never returned.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Sandbox>}
     */
    create(params: {
        sandboxId: string;
        specification?: string;
        timeout?: number;
        idleTimeout?: number;
        variables?: object;
    }): Promise<Models.Sandbox>;
    /**
     * Create an isolated sandbox and wait until it is ready. Every sandbox runs the same prepared image, with Node.js, Bun, Deno, Python, Go and Rust installed through mise, and the Appwrite CLI, git, gh and common build tools. Then run commands in it with create execution, manage its files, and start background processes and terminals. Variables are set in the environment of everything the sandbox runs. A sandbox is stopped after `idleTimeout` seconds without traffic: its files, including packages installed anywhere in it, are saved and the sandbox starts again on the next call that uses it. Running processes do not survive a stop.
     *
     * @param {string} sandboxId - Sandbox ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} specification - CPU and memory size of the sandbox. Your plan sets which sizes are available, as it does for functions.
     * @param {number} timeout - Maximum duration of one request to the sandbox URL, in seconds. 0 means no limit. Defaults to 300.
     * @param {number} idleTimeout - Seconds without traffic after which the sandbox is stopped. Your plan sets the maximum. Defaults to 900.
     * @param {object} variables - Environment variables every command, process and terminal in the sandbox inherits, as an object of names to string values. Names use letters, digits and underscores, cannot start with a digit or `SANDBOX_`, and at most 100 are allowed. Variables are stored encrypted, to set again when the sandbox starts after a stop, and never returned.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Sandbox>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    create(
        sandboxId: string,
        specification?: string,
        timeout?: number,
        idleTimeout?: number,
        variables?: object,
    ): Promise<Models.Sandbox>;
    create(
        paramsOrFirst:
            | {
                  sandboxId: string;
                  specification?: string;
                  timeout?: number;
                  idleTimeout?: number;
                  variables?: object;
              }
            | string,
        ...rest: [string?, number?, number?, object?]
    ): Promise<Models.Sandbox> {
        let params: {
            sandboxId: string;
            specification?: string;
            timeout?: number;
            idleTimeout?: number;
            variables?: object;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                specification?: string;
                timeout?: number;
                idleTimeout?: number;
                variables?: object;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                specification: rest[0] as string,
                timeout: rest[1] as number,
                idleTimeout: rest[2] as number,
                variables: rest[3] as object,
            };
        }

        const sandboxId = params.sandboxId;
        const specification = params.specification;
        const timeout = params.timeout;
        const idleTimeout = params.idleTimeout;
        const variables = params.variables;
        if (typeof sandboxId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        const apiPath = '/sandboxes';
        const apiPayload: Payload = {};
        if (typeof sandboxId !== 'undefined') {
            apiPayload['sandboxId'] = sandboxId;
        }
        if (typeof specification !== 'undefined') {
            apiPayload['specification'] = specification;
        }
        if (typeof timeout !== 'undefined') {
            apiPayload['timeout'] = timeout;
        }
        if (typeof idleTimeout !== 'undefined') {
            apiPayload['idleTimeout'] = idleTimeout;
        }
        if (typeof variables !== 'undefined') {
            apiPayload['variables'] = variables;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandbox',
            models: {
                sandbox: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        image: '',
                        specification: '',
                        status: '',
                        url: '',
                        timeout: 0,
                        idleTimeout: 0,
                        storage: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a sandbox by its unique ID, including its current status and URL. A sandbox removed by its idle timeout is no longer found.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Sandbox>}
     */
    get(params: { sandboxId: string }): Promise<Models.Sandbox>;
    /**
     * Get a sandbox by its unique ID, including its current status and URL. A sandbox removed by its idle timeout is no longer found.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Sandbox>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    get(sandboxId: string): Promise<Models.Sandbox>;
    get(
        paramsOrFirst: { sandboxId: string } | string,
    ): Promise<Models.Sandbox> {
        let params: { sandboxId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { sandboxId: string };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
            };
        }

        const sandboxId = params.sandboxId;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandbox',
            models: {
                sandbox: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        image: '',
                        specification: '',
                        status: '',
                        url: '',
                        timeout: 0,
                        idleTimeout: 0,
                        storage: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a sandbox, running or stopped. Its URL and the URLs of its exposed ports stop working immediately, and its files are discarded: a stopped sandbox's saved files can no longer be started from.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    delete(params: { sandboxId: string }): Promise<{}>;
    /**
     * Delete a sandbox, running or stopped. Its URL and the URLs of its exposed ports stop working immediately, and its files are discarded: a stopped sandbox's saved files can no longer be started from.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    delete(sandboxId: string): Promise<{}>;
    delete(paramsOrFirst: { sandboxId: string } | string): Promise<{}> {
        let params: { sandboxId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { sandboxId: string };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
            };
        }

        const sandboxId = params.sandboxId;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Run a shell command in a sandbox and wait for it to exit. The command runs through `/bin/sh -c` in the workspace directory, with the sandbox's variables. One execution runs at a time per sandbox; for commands that should run alongside each other, keep running, or stream their output as it is written, start a process instead.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.command - Shell command to run.
     * @param {number} params.timeout - Seconds after which the command and everything it started are killed, with exit code 124. Defaults to 60, at most 300.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxExecution>}
     */
    createExecution(params: {
        sandboxId: string;
        command: string;
        timeout?: number;
    }): Promise<Models.SandboxExecution>;
    /**
     * Run a shell command in a sandbox and wait for it to exit. The command runs through `/bin/sh -c` in the workspace directory, with the sandbox's variables. One execution runs at a time per sandbox; for commands that should run alongside each other, keep running, or stream their output as it is written, start a process instead.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} command - Shell command to run.
     * @param {number} timeout - Seconds after which the command and everything it started are killed, with exit code 124. Defaults to 60, at most 300.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxExecution>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createExecution(
        sandboxId: string,
        command: string,
        timeout?: number,
    ): Promise<Models.SandboxExecution>;
    createExecution(
        paramsOrFirst:
            { sandboxId: string; command: string; timeout?: number } | string,
        ...rest: [string?, number?]
    ): Promise<Models.SandboxExecution> {
        let params: { sandboxId: string; command: string; timeout?: number };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                command: string;
                timeout?: number;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                command: rest[0] as string,
                timeout: rest[1] as number,
            };
        }

        const sandboxId = params.sandboxId;
        const command = params.command;
        const timeout = params.timeout;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof command === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "command"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}/executions'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        if (typeof command !== 'undefined') {
            apiPayload['command'] = command;
        }
        if (typeof timeout !== 'undefined') {
            apiPayload['timeout'] = timeout;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxExecution',
            models: {
                sandboxExecution: {
                    defaults: {
                        exitCode: 0,
                        stdout: '',
                        stderr: '',
                        truncated: false,
                        duration: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * List the files and directories in a directory of a sandbox's workspace.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.xpath - Directory path, relative to the workspace. Defaults to the workspace itself.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxFileList>}
     */
    listFiles(params: {
        sandboxId: string;
        xpath?: string;
    }): Promise<Models.SandboxFileList>;
    /**
     * List the files and directories in a directory of a sandbox's workspace.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} xpath - Directory path, relative to the workspace. Defaults to the workspace itself.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxFileList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listFiles(
        sandboxId: string,
        xpath?: string,
    ): Promise<Models.SandboxFileList>;
    listFiles(
        paramsOrFirst: { sandboxId: string; xpath?: string } | string,
        ...rest: [string?]
    ): Promise<Models.SandboxFileList> {
        let params: { sandboxId: string; xpath?: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                xpath?: string;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                xpath: rest[0] as string,
            };
        }

        const sandboxId = params.sandboxId;
        const xpath = params.xpath;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}/files'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxFileList',
            models: {
                sandboxFileList: {
                    defaults: {
                        total: 0,
                        files: [],
                    },
                    properties: {
                        files: {
                            items: 'sandboxFile',
                        },
                    },
                },
                sandboxFile: {
                    defaults: {
                        name: '',
                        type: 'file',
                        size: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Upload a file into a sandbox's workspace, creating its parent directories and replacing a file already at the path. Files are limited to 5 MB; for larger files, download them from inside the sandbox with an execution.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.xpath - File path, relative to the workspace.
     * @param {File | InputFile} params.file - Binary file, at most 5 MB. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxFile>}
     */
    createFile(params: {
        sandboxId: string;
        xpath: string;
        file: File | InputFile;
        onProgress?: (progress: UploadProgress) => void;
    }): Promise<Models.SandboxFile>;
    /**
     * Upload a file into a sandbox's workspace, creating its parent directories and replacing a file already at the path. Files are limited to 5 MB; for larger files, download them from inside the sandbox with an execution.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} xpath - File path, relative to the workspace.
     * @param {File | InputFile} file - Binary file, at most 5 MB. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxFile>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createFile(
        sandboxId: string,
        xpath: string,
        file: File | InputFile,
        onProgress?: (progress: UploadProgress) => void,
    ): Promise<Models.SandboxFile>;
    createFile(
        paramsOrFirst:
            | {
                  sandboxId: string;
                  xpath: string;
                  file: File | InputFile;
                  onProgress?: (progress: UploadProgress) => void;
              }
            | string,
        ...rest: [
            string?,
            (File | InputFile)?,
            ((progress: UploadProgress) => void)?,
        ]
    ): Promise<Models.SandboxFile> {
        let params: {
            sandboxId: string;
            xpath: string;
            file: File | InputFile;
        };
        let onProgress: (progress: UploadProgress) => void;

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                xpath: string;
                file: File | InputFile;
            };
            // A file passed first narrows to the file type here, so read onProgress off a plain record
            onProgress = (paramsOrFirst as Record<string, unknown> | undefined)
                ?.onProgress as (progress: UploadProgress) => void;
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                xpath: rest[0] as string,
                file: rest[1] as File | InputFile,
            };
            onProgress = rest[2] as (progress: UploadProgress) => void;
        }

        const sandboxId = params.sandboxId;
        const xpath = params.xpath;
        const file = params.file;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof xpath === 'undefined') {
            throw new AppwriteException('Missing required parameter: "xpath"');
        }
        if (typeof file === 'undefined') {
            throw new AppwriteException('Missing required parameter: "file"');
        }
        const apiPath = '/sandboxes/{sandboxId}/files'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        if (typeof file !== 'undefined') {
            apiPayload['file'] = file;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'multipart/form-data',
            accept: 'application/json',
        };

        return this.client.chunkedUpload(
            'post',
            uri,
            apiHeaders,
            apiPayload,
            onProgress,
        );
    }

    /**
     * Delete a file from a sandbox's workspace. A directory is deleted with everything in it.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.xpath - File or directory path, relative to the workspace. The workspace itself cannot be deleted.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteFile(params: { sandboxId: string; xpath: string }): Promise<{}>;
    /**
     * Delete a file from a sandbox's workspace. A directory is deleted with everything in it.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} xpath - File or directory path, relative to the workspace. The workspace itself cannot be deleted.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteFile(sandboxId: string, xpath: string): Promise<{}>;
    deleteFile(
        paramsOrFirst: { sandboxId: string; xpath: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { sandboxId: string; xpath: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                xpath: string;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                xpath: rest[0] as string,
            };
        }

        const sandboxId = params.sandboxId;
        const xpath = params.xpath;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof xpath === 'undefined') {
            throw new AppwriteException('Missing required parameter: "xpath"');
        }
        const apiPath = '/sandboxes/{sandboxId}/files'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Download a file from a sandbox's workspace. Files are limited to 50 MB; for larger files, upload them from inside the sandbox with an execution.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.xpath - File path, relative to the workspace.
     * @throws {AppwriteException}
     * @returns {Promise<ArrayBuffer>}
     */
    getFileDownload(params: {
        sandboxId: string;
        xpath: string;
    }): Promise<ArrayBuffer>;
    /**
     * Download a file from a sandbox's workspace. Files are limited to 50 MB; for larger files, upload them from inside the sandbox with an execution.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} xpath - File path, relative to the workspace.
     * @throws {AppwriteException}
     * @returns {Promise<ArrayBuffer>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getFileDownload(sandboxId: string, xpath: string): Promise<ArrayBuffer>;
    getFileDownload(
        paramsOrFirst: { sandboxId: string; xpath: string } | string,
        ...rest: [string?]
    ): Promise<ArrayBuffer> {
        let params: { sandboxId: string; xpath: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                xpath: string;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                xpath: rest[0] as string,
            };
        }

        const sandboxId = params.sandboxId;
        const xpath = params.xpath;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof xpath === 'undefined') {
            throw new AppwriteException('Missing required parameter: "xpath"');
        }
        const apiPath = '/sandboxes/{sandboxId}/files/download'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        if (typeof xpath !== 'undefined') {
            apiPayload['path'] = xpath;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: '*/*',
        };

        return this.client.call(
            'get',
            uri,
            apiHeaders,
            apiPayload,
            'arrayBuffer',
        );
    }

    /**
     * Create a new sandbox from the files of an existing one, and wait until it is ready. The fork starts with every file the source sandbox has at the moment of the call, including packages installed anywhere in it, and runs with the same size, timeouts and variables. From then on the two are independent: changes in one never reach the other. A running source keeps running: its files are saved first, which pauses new requests to it for a moment. A stopped source is forked from the files it saved when it stopped. Running processes are not copied, and the fork gets its own URL and preview URLs.
     *
     * @param {string} params.sandboxId - ID of the sandbox to fork.
     * @param {string} params.forkId - ID of the new sandbox. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Sandbox>}
     */
    createFork(params: {
        sandboxId: string;
        forkId?: string;
    }): Promise<Models.Sandbox>;
    /**
     * Create a new sandbox from the files of an existing one, and wait until it is ready. The fork starts with every file the source sandbox has at the moment of the call, including packages installed anywhere in it, and runs with the same size, timeouts and variables. From then on the two are independent: changes in one never reach the other. A running source keeps running: its files are saved first, which pauses new requests to it for a moment. A stopped source is forked from the files it saved when it stopped. Running processes are not copied, and the fork gets its own URL and preview URLs.
     *
     * @param {string} sandboxId - ID of the sandbox to fork.
     * @param {string} forkId - ID of the new sandbox. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Sandbox>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createFork(sandboxId: string, forkId?: string): Promise<Models.Sandbox>;
    createFork(
        paramsOrFirst: { sandboxId: string; forkId?: string } | string,
        ...rest: [string?]
    ): Promise<Models.Sandbox> {
        let params: { sandboxId: string; forkId?: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                forkId?: string;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                forkId: rest[0] as string,
            };
        }

        const sandboxId = params.sandboxId;
        const forkId = params.forkId;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}/forks'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        if (typeof forkId !== 'undefined') {
            apiPayload['forkId'] = forkId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandbox',
            models: {
                sandbox: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        image: '',
                        specification: '',
                        status: '',
                        url: '',
                        timeout: 0,
                        idleTimeout: 0,
                        storage: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * List a sandbox's ports: those something listens on, such as a dev server, and those exposed to the internet, each exposed one with its public URL. Nothing has to be declared: a server shows up as soon as it listens. A port is reachable from the internet only once it is exposed. Like an execution, this answers 409 while another execution runs.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxPortList>}
     */
    listPorts(params: { sandboxId: string }): Promise<Models.SandboxPortList>;
    /**
     * List a sandbox's ports: those something listens on, such as a dev server, and those exposed to the internet, each exposed one with its public URL. Nothing has to be declared: a server shows up as soon as it listens. A port is reachable from the internet only once it is exposed. Like an execution, this answers 409 while another execution runs.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxPortList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listPorts(sandboxId: string): Promise<Models.SandboxPortList>;
    listPorts(
        paramsOrFirst: { sandboxId: string } | string,
    ): Promise<Models.SandboxPortList> {
        let params: { sandboxId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { sandboxId: string };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
            };
        }

        const sandboxId = params.sandboxId;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}/ports'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxPortList',
            models: {
                sandboxPortList: {
                    defaults: {
                        total: 0,
                        ports: [],
                    },
                    properties: {
                        ports: {
                            items: 'sandboxPort',
                        },
                    },
                },
                sandboxPort: {
                    defaults: {
                        port: 0,
                        listening: false,
                        exposed: false,
                        url: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Expose a port of a sandbox to the internet, such as a dev server's. The port gets its own public URL, which anyone can open, and which reaches only this port. A sandbox's ports are closed until exposed. Nothing has to listen on the port yet, and the URL stays the same while the sandbox is stopped and started again. Delete the port to close it.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {number} params.port - TCP port to expose.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxPort>}
     */
    createPort(params: {
        sandboxId: string;
        port: number;
    }): Promise<Models.SandboxPort>;
    /**
     * Expose a port of a sandbox to the internet, such as a dev server's. The port gets its own public URL, which anyone can open, and which reaches only this port. A sandbox's ports are closed until exposed. Nothing has to listen on the port yet, and the URL stays the same while the sandbox is stopped and started again. Delete the port to close it.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {number} port - TCP port to expose.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxPort>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createPort(sandboxId: string, port: number): Promise<Models.SandboxPort>;
    createPort(
        paramsOrFirst: { sandboxId: string; port: number } | string,
        ...rest: [number?]
    ): Promise<Models.SandboxPort> {
        let params: { sandboxId: string; port: number };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                port: number;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                port: rest[0] as number,
            };
        }

        const sandboxId = params.sandboxId;
        const port = params.port;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof port === 'undefined') {
            throw new AppwriteException('Missing required parameter: "port"');
        }
        const apiPath = '/sandboxes/{sandboxId}/ports'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        if (typeof port !== 'undefined') {
            apiPayload['port'] = port;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxPort',
            models: {
                sandboxPort: {
                    defaults: {
                        port: 0,
                        listening: false,
                        exposed: false,
                        url: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Close an exposed port of a sandbox. Its URL stops working within seconds and is never handed out again: exposing the port again gives it a new URL. Whatever listens on the port keeps running inside the sandbox.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {number} params.port - Exposed TCP port.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deletePort(params: { sandboxId: string; port: number }): Promise<{}>;
    /**
     * Close an exposed port of a sandbox. Its URL stops working within seconds and is never handed out again: exposing the port again gives it a new URL. Whatever listens on the port keeps running inside the sandbox.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {number} port - Exposed TCP port.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deletePort(sandboxId: string, port: number): Promise<{}>;
    deletePort(
        paramsOrFirst: { sandboxId: string; port: number } | string,
        ...rest: [number?]
    ): Promise<{}> {
        let params: { sandboxId: string; port: number };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                port: number;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                port: rest[0] as number,
            };
        }

        const sandboxId = params.sandboxId;
        const port = params.port;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof port === 'undefined') {
            throw new AppwriteException('Missing required parameter: "port"');
        }
        const apiPath = '/sandboxes/{sandboxId}/ports/{port}'
            .replace('{sandboxId}', encodePath(sandboxId))
            .replace('{port}', encodePath(port));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * List the processes of a sandbox, running and exited. A sandbox keeps up to 32: the oldest exited ones are dropped to make room for new ones.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcessList>}
     */
    listProcesses(params: {
        sandboxId: string;
    }): Promise<Models.SandboxProcessList>;
    /**
     * List the processes of a sandbox, running and exited. A sandbox keeps up to 32: the oldest exited ones are dropped to make room for new ones.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcessList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listProcesses(sandboxId: string): Promise<Models.SandboxProcessList>;
    listProcesses(
        paramsOrFirst: { sandboxId: string } | string,
    ): Promise<Models.SandboxProcessList> {
        let params: { sandboxId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { sandboxId: string };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
            };
        }

        const sandboxId = params.sandboxId;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}/processes'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxProcessList',
            models: {
                sandboxProcessList: {
                    defaults: {
                        total: 0,
                        processes: [],
                    },
                    properties: {
                        processes: {
                            items: 'sandboxProcess',
                        },
                    },
                },
                sandboxProcess: {
                    defaults: {
                        $id: '',
                        command: '',
                        pty: false,
                        running: false,
                        cols: 0,
                        rows: 0,
                        startedAt: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Start a process in a sandbox that runs in the background, alongside executions and other processes: a dev server, a watcher, a long build. Read what it writes with get process output, send it input, and delete it to stop it.
     *
     * Set `pty` to run it on a terminal of `cols` by `rows`. Without a `command`, a terminal runs an interactive shell: type into it with create process input, draw its screen from get process output, and resize it with update process size.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.command - Shell command to run. Required unless `pty` is set, where it defaults to an interactive shell.
     * @param {boolean} params.pty - Run the process on a terminal. Defaults to false.
     * @param {number} params.cols - Terminal width in columns. Defaults to 80.
     * @param {number} params.rows - Terminal height in rows. Defaults to 24.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcess>}
     */
    createProcess(params: {
        sandboxId: string;
        command?: string;
        pty?: boolean;
        cols?: number;
        rows?: number;
    }): Promise<Models.SandboxProcess>;
    /**
     * Start a process in a sandbox that runs in the background, alongside executions and other processes: a dev server, a watcher, a long build. Read what it writes with get process output, send it input, and delete it to stop it.
     *
     * Set `pty` to run it on a terminal of `cols` by `rows`. Without a `command`, a terminal runs an interactive shell: type into it with create process input, draw its screen from get process output, and resize it with update process size.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} command - Shell command to run. Required unless `pty` is set, where it defaults to an interactive shell.
     * @param {boolean} pty - Run the process on a terminal. Defaults to false.
     * @param {number} cols - Terminal width in columns. Defaults to 80.
     * @param {number} rows - Terminal height in rows. Defaults to 24.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcess>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createProcess(
        sandboxId: string,
        command?: string,
        pty?: boolean,
        cols?: number,
        rows?: number,
    ): Promise<Models.SandboxProcess>;
    createProcess(
        paramsOrFirst:
            | {
                  sandboxId: string;
                  command?: string;
                  pty?: boolean;
                  cols?: number;
                  rows?: number;
              }
            | string,
        ...rest: [string?, boolean?, number?, number?]
    ): Promise<Models.SandboxProcess> {
        let params: {
            sandboxId: string;
            command?: string;
            pty?: boolean;
            cols?: number;
            rows?: number;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                command?: string;
                pty?: boolean;
                cols?: number;
                rows?: number;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                command: rest[0] as string,
                pty: rest[1] as boolean,
                cols: rest[2] as number,
                rows: rest[3] as number,
            };
        }

        const sandboxId = params.sandboxId;
        const command = params.command;
        const pty = params.pty;
        const cols = params.cols;
        const rows = params.rows;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}/processes'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        if (typeof command !== 'undefined') {
            apiPayload['command'] = command;
        }
        if (typeof pty !== 'undefined') {
            apiPayload['pty'] = pty;
        }
        if (typeof cols !== 'undefined') {
            apiPayload['cols'] = cols;
        }
        if (typeof rows !== 'undefined') {
            apiPayload['rows'] = rows;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxProcess',
            models: {
                sandboxProcess: {
                    defaults: {
                        $id: '',
                        command: '',
                        pty: false,
                        running: false,
                        cols: 0,
                        rows: 0,
                        startedAt: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a process of a sandbox, including whether it is still running and its exit code once it has exited.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.processId - Process ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcess>}
     */
    getProcess(params: {
        sandboxId: string;
        processId: string;
    }): Promise<Models.SandboxProcess>;
    /**
     * Get a process of a sandbox, including whether it is still running and its exit code once it has exited.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} processId - Process ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcess>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getProcess(
        sandboxId: string,
        processId: string,
    ): Promise<Models.SandboxProcess>;
    getProcess(
        paramsOrFirst: { sandboxId: string; processId: string } | string,
        ...rest: [string?]
    ): Promise<Models.SandboxProcess> {
        let params: { sandboxId: string; processId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                processId: string;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                processId: rest[0] as string,
            };
        }

        const sandboxId = params.sandboxId;
        const processId = params.processId;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof processId === 'undefined' || processId === '') {
            throw new AppwriteException(
                'Missing required parameter: "processId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}/processes/{processId}'
            .replace('{sandboxId}', encodePath(sandboxId))
            .replace('{processId}', encodePath(processId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxProcess',
            models: {
                sandboxProcess: {
                    defaults: {
                        $id: '',
                        command: '',
                        pty: false,
                        running: false,
                        cols: 0,
                        rows: 0,
                        startedAt: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a process from a sandbox. A running process is killed first, together with everything it started. Its output can no longer be read afterwards.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.processId - Process ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteProcess(params: {
        sandboxId: string;
        processId: string;
    }): Promise<{}>;
    /**
     * Delete a process from a sandbox. A running process is killed first, together with everything it started. Its output can no longer be read afterwards.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} processId - Process ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteProcess(sandboxId: string, processId: string): Promise<{}>;
    deleteProcess(
        paramsOrFirst: { sandboxId: string; processId: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { sandboxId: string; processId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                processId: string;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                processId: rest[0] as string,
            };
        }

        const sandboxId = params.sandboxId;
        const processId = params.processId;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof processId === 'undefined' || processId === '') {
            throw new AppwriteException(
                'Missing required parameter: "processId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}/processes/{processId}'
            .replace('{sandboxId}', encodePath(sandboxId))
            .replace('{processId}', encodePath(processId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }

    /**
     * Send input to a running process: written to its stdin, or typed into its terminal, where control characters such as `\u0003` for Ctrl+C reach it as keystrokes. Include the newline to submit a line.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.processId - Process ID.
     * @param {string} params.data - Input to send.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    createProcessInput(params: {
        sandboxId: string;
        processId: string;
        data: string;
    }): Promise<{}>;
    /**
     * Send input to a running process: written to its stdin, or typed into its terminal, where control characters such as `\u0003` for Ctrl+C reach it as keystrokes. Include the newline to submit a line.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} processId - Process ID.
     * @param {string} data - Input to send.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createProcessInput(
        sandboxId: string,
        processId: string,
        data: string,
    ): Promise<{}>;
    createProcessInput(
        paramsOrFirst:
            { sandboxId: string; processId: string; data: string } | string,
        ...rest: [string?, string?]
    ): Promise<{}> {
        let params: { sandboxId: string; processId: string; data: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                processId: string;
                data: string;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                processId: rest[0] as string,
                data: rest[1] as string,
            };
        }

        const sandboxId = params.sandboxId;
        const processId = params.processId;
        const data = params.data;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof processId === 'undefined' || processId === '') {
            throw new AppwriteException(
                'Missing required parameter: "processId"',
            );
        }
        if (typeof data === 'undefined') {
            throw new AppwriteException('Missing required parameter: "data"');
        }
        const apiPath = '/sandboxes/{sandboxId}/processes/{processId}/input'
            .replace('{sandboxId}', encodePath(sandboxId))
            .replace('{processId}', encodePath(processId));
        const apiPayload: Payload = {};
        if (typeof data !== 'undefined') {
            apiPayload['data'] = data;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('post', uri, apiHeaders, apiPayload);
    }

    /**
     * Read what a process has written since `offset`, stdout and stderr together in the order written. With `wait`, the request waits up to that many seconds for output when there is none yet, so calling it in a loop from `nextOffset` streams the output as it is written. Once `running` is false and `data` is empty, everything has been read.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.processId - Process ID.
     * @param {number} params.offset - Byte offset to read from: 0, or the `nextOffset` of the previous read. Defaults to 0.
     * @param {number} params.wait - Seconds to wait for output when there is none at `offset` yet. Defaults to 0, at most 30.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcessOutput>}
     */
    getProcessOutput(params: {
        sandboxId: string;
        processId: string;
        offset?: number;
        wait?: number;
    }): Promise<Models.SandboxProcessOutput>;
    /**
     * Read what a process has written since `offset`, stdout and stderr together in the order written. With `wait`, the request waits up to that many seconds for output when there is none yet, so calling it in a loop from `nextOffset` streams the output as it is written. Once `running` is false and `data` is empty, everything has been read.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} processId - Process ID.
     * @param {number} offset - Byte offset to read from: 0, or the `nextOffset` of the previous read. Defaults to 0.
     * @param {number} wait - Seconds to wait for output when there is none at `offset` yet. Defaults to 0, at most 30.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcessOutput>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getProcessOutput(
        sandboxId: string,
        processId: string,
        offset?: number,
        wait?: number,
    ): Promise<Models.SandboxProcessOutput>;
    getProcessOutput(
        paramsOrFirst:
            | {
                  sandboxId: string;
                  processId: string;
                  offset?: number;
                  wait?: number;
              }
            | string,
        ...rest: [string?, number?, number?]
    ): Promise<Models.SandboxProcessOutput> {
        let params: {
            sandboxId: string;
            processId: string;
            offset?: number;
            wait?: number;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                processId: string;
                offset?: number;
                wait?: number;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                processId: rest[0] as string,
                offset: rest[1] as number,
                wait: rest[2] as number,
            };
        }

        const sandboxId = params.sandboxId;
        const processId = params.processId;
        const offset = params.offset;
        const wait = params.wait;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof processId === 'undefined' || processId === '') {
            throw new AppwriteException(
                'Missing required parameter: "processId"',
            );
        }
        const apiPath = '/sandboxes/{sandboxId}/processes/{processId}/output'
            .replace('{sandboxId}', encodePath(sandboxId))
            .replace('{processId}', encodePath(processId));
        const apiPayload: Payload = {};
        if (typeof offset !== 'undefined') {
            apiPayload['offset'] = offset;
        }
        if (typeof wait !== 'undefined') {
            apiPayload['wait'] = wait;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxProcessOutput',
            models: {
                sandboxProcessOutput: {
                    defaults: {
                        data: '',
                        offset: 0,
                        nextOffset: 0,
                        running: false,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Resize the terminal of a running process, for example when the window showing it is resized. Programs running on it are told of the new size.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.processId - Process ID.
     * @param {number} params.cols - Terminal width in columns.
     * @param {number} params.rows - Terminal height in rows.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcess>}
     */
    updateProcessSize(params: {
        sandboxId: string;
        processId: string;
        cols: number;
        rows: number;
    }): Promise<Models.SandboxProcess>;
    /**
     * Resize the terminal of a running process, for example when the window showing it is resized. Programs running on it are told of the new size.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} processId - Process ID.
     * @param {number} cols - Terminal width in columns.
     * @param {number} rows - Terminal height in rows.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SandboxProcess>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateProcessSize(
        sandboxId: string,
        processId: string,
        cols: number,
        rows: number,
    ): Promise<Models.SandboxProcess>;
    updateProcessSize(
        paramsOrFirst:
            | {
                  sandboxId: string;
                  processId: string;
                  cols: number;
                  rows: number;
              }
            | string,
        ...rest: [string?, number?, number?]
    ): Promise<Models.SandboxProcess> {
        let params: {
            sandboxId: string;
            processId: string;
            cols: number;
            rows: number;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                processId: string;
                cols: number;
                rows: number;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                processId: rest[0] as string,
                cols: rest[1] as number,
                rows: rest[2] as number,
            };
        }

        const sandboxId = params.sandboxId;
        const processId = params.processId;
        const cols = params.cols;
        const rows = params.rows;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof processId === 'undefined' || processId === '') {
            throw new AppwriteException(
                'Missing required parameter: "processId"',
            );
        }
        if (typeof cols === 'undefined') {
            throw new AppwriteException('Missing required parameter: "cols"');
        }
        if (typeof rows === 'undefined') {
            throw new AppwriteException('Missing required parameter: "rows"');
        }
        const apiPath = '/sandboxes/{sandboxId}/processes/{processId}/size'
            .replace('{sandboxId}', encodePath(sandboxId))
            .replace('{processId}', encodePath(processId));
        const apiPayload: Payload = {};
        if (typeof cols !== 'undefined') {
            apiPayload['cols'] = cols;
        }
        if (typeof rows !== 'undefined') {
            apiPayload['rows'] = rows;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandboxProcess',
            models: {
                sandboxProcess: {
                    defaults: {
                        $id: '',
                        command: '',
                        pty: false,
                        running: false,
                        cols: 0,
                        rows: 0,
                        startedAt: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Stop or start a sandbox. Stopping saves every file in the sandbox, including packages installed anywhere in it, then frees its compute. A stop answers at once with the sandbox `stopping`, and it becomes `stopped` when its files are saved; it cannot be started again until then. If the save fails, the sandbox keeps running and returns to `ready`. A stopped sandbox does not count toward your plan's running sandboxes. Starting brings it back with its files, variables and preview URLs, at a new sandbox URL. Running processes do not survive a stop. A stopped sandbox also starts by itself on the next call that runs a command, starts a process or works on its files. Calls on an existing process, and listing processes or ports, never start it: a stopped sandbox has no processes and no listening ports.
     *
     * @param {string} params.sandboxId - Sandbox ID.
     * @param {string} params.status - Status to move the sandbox to: `stopped` to stop it, `ready` to start it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Sandbox>}
     */
    updateStatus(params: {
        sandboxId: string;
        status: string;
    }): Promise<Models.Sandbox>;
    /**
     * Stop or start a sandbox. Stopping saves every file in the sandbox, including packages installed anywhere in it, then frees its compute. A stop answers at once with the sandbox `stopping`, and it becomes `stopped` when its files are saved; it cannot be started again until then. If the save fails, the sandbox keeps running and returns to `ready`. A stopped sandbox does not count toward your plan's running sandboxes. Starting brings it back with its files, variables and preview URLs, at a new sandbox URL. Running processes do not survive a stop. A stopped sandbox also starts by itself on the next call that runs a command, starts a process or works on its files. Calls on an existing process, and listing processes or ports, never start it: a stopped sandbox has no processes and no listening ports.
     *
     * @param {string} sandboxId - Sandbox ID.
     * @param {string} status - Status to move the sandbox to: `stopped` to stop it, `ready` to start it.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Sandbox>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateStatus(sandboxId: string, status: string): Promise<Models.Sandbox>;
    updateStatus(
        paramsOrFirst: { sandboxId: string; status: string } | string,
        ...rest: [string?]
    ): Promise<Models.Sandbox> {
        let params: { sandboxId: string; status: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                sandboxId: string;
                status: string;
            };
        } else {
            params = {
                sandboxId: paramsOrFirst as string,
                status: rest[0] as string,
            };
        }

        const sandboxId = params.sandboxId;
        const status = params.status;
        if (typeof sandboxId === 'undefined' || sandboxId === '') {
            throw new AppwriteException(
                'Missing required parameter: "sandboxId"',
            );
        }
        if (typeof status === 'undefined') {
            throw new AppwriteException('Missing required parameter: "status"');
        }
        const apiPath = '/sandboxes/{sandboxId}/status'.replace(
            '{sandboxId}',
            encodePath(sandboxId),
        );
        const apiPayload: Payload = {};
        if (typeof status !== 'undefined') {
            apiPayload['status'] = status;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'sandbox',
            models: {
                sandbox: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        image: '',
                        specification: '',
                        status: '',
                        url: '',
                        timeout: 0,
                        idleTimeout: 0,
                        storage: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }
}
