import {
    AppwriteException,
    Client,
    type Payload,
    applyDefaults,
    encodePath,
} from '../client';
import type { Models } from '../models';

export class Logs {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * List the log lines a resource wrote to stdout and stderr, newest first. Leave out resourceType and resourceId to list every resource in the project. Each row is stamped with the region that served it. Results are limited to your plan's log retention.
     *
     * @param {string} params.resourceType - Type of the resource that wrote the logs. Leave out, together with resourceId, to list logs from every resource in the project.
     * @param {string} params.resourceId - ID of the resource that wrote the logs. Leave out, together with resourceType, to list logs from every resource in the project.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/databases#querying-documents). Maximum of 100 queries are allowed, each 4096 characters long. Functions and sites require a deploymentId equal filter. You may also filter on region, stream and timestamp, and on resourceType and resourceId when listing the whole project.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.RuntimeLogList>}
     */
    list(params?: {
        resourceType?: string;
        resourceId?: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.RuntimeLogList>;
    /**
     * List the log lines a resource wrote to stdout and stderr, newest first. Leave out resourceType and resourceId to list every resource in the project. Each row is stamped with the region that served it. Results are limited to your plan's log retention.
     *
     * @param {string} resourceType - Type of the resource that wrote the logs. Leave out, together with resourceId, to list logs from every resource in the project.
     * @param {string} resourceId - ID of the resource that wrote the logs. Leave out, together with resourceType, to list logs from every resource in the project.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/databases#querying-documents). Maximum of 100 queries are allowed, each 4096 characters long. Functions and sites require a deploymentId equal filter. You may also filter on region, stream and timestamp, and on resourceType and resourceId when listing the whole project.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.RuntimeLogList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    list(
        resourceType?: string,
        resourceId?: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.RuntimeLogList>;
    list(
        paramsOrFirst?:
            | {
                  resourceType?: string;
                  resourceId?: string;
                  queries?: string[];
                  total?: boolean;
              }
            | string,
        ...rest: [string?, string[]?, boolean?]
    ): Promise<Models.RuntimeLogList> {
        let params: {
            resourceType?: string;
            resourceId?: string;
            queries?: string[];
            total?: boolean;
        };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                resourceType?: string;
                resourceId?: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                resourceType: paramsOrFirst as string,
                resourceId: rest[0] as string,
                queries: rest[1] as string[],
                total: rest[2] as boolean,
            };
        }

        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        const queries = params.queries;
        const total = params.total;
        const apiPath = '/logs';
        const apiPayload: Payload = {};
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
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
            root: 'runtimeLogList',
            models: {
                runtimeLogList: {
                    defaults: {
                        total: 0,
                        logs: [],
                    },
                    properties: {
                        logs: {
                            items: 'runtimeLog',
                        },
                    },
                },
                runtimeLog: {
                    defaults: {
                        $id: '',
                        resourceType: '',
                        resourceId: '',
                        resourceInternalId: '',
                        deploymentId: '',
                        region: '',
                        timestamp: '',
                        stream: '',
                        message: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a log line by its unique ID. The log must belong to the given resource and fall within your plan's log retention.
     *
     * @param {string} params.logId - Log ID.
     * @param {string} params.resourceType - Type of the resource that wrote the log.
     * @param {string} params.resourceId - ID of the resource that wrote the log.
     * @throws {AppwriteException}
     * @returns {Promise<Models.RuntimeLog>}
     */
    get(params: {
        logId: string;
        resourceType: string;
        resourceId: string;
    }): Promise<Models.RuntimeLog>;
    /**
     * Get a log line by its unique ID. The log must belong to the given resource and fall within your plan's log retention.
     *
     * @param {string} logId - Log ID.
     * @param {string} resourceType - Type of the resource that wrote the log.
     * @param {string} resourceId - ID of the resource that wrote the log.
     * @throws {AppwriteException}
     * @returns {Promise<Models.RuntimeLog>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    get(
        logId: string,
        resourceType: string,
        resourceId: string,
    ): Promise<Models.RuntimeLog>;
    get(
        paramsOrFirst:
            | { logId: string; resourceType: string; resourceId: string }
            | string,
        ...rest: [string?, string?]
    ): Promise<Models.RuntimeLog> {
        let params: { logId: string; resourceType: string; resourceId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                logId: string;
                resourceType: string;
                resourceId: string;
            };
        } else {
            params = {
                logId: paramsOrFirst as string,
                resourceType: rest[0] as string,
                resourceId: rest[1] as string,
            };
        }

        const logId = params.logId;
        const resourceType = params.resourceType;
        const resourceId = params.resourceId;
        if (typeof logId === 'undefined' || logId === '') {
            throw new AppwriteException('Missing required parameter: "logId"');
        }
        if (typeof resourceType === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceType"',
            );
        }
        if (typeof resourceId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "resourceId"',
            );
        }
        const apiPath = '/logs/{logId}'.replace('{logId}', encodePath(logId));
        const apiPayload: Payload = {};
        if (typeof resourceType !== 'undefined') {
            apiPayload['resourceType'] = resourceType;
        }
        if (typeof resourceId !== 'undefined') {
            apiPayload['resourceId'] = resourceId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'runtimeLog',
            models: {
                runtimeLog: {
                    defaults: {
                        $id: '',
                        resourceType: '',
                        resourceId: '',
                        resourceInternalId: '',
                        deploymentId: '',
                        region: '',
                        timestamp: '',
                        stream: '',
                        message: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }
}
