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

import { Compression } from '../enums/compression';
import { ImageGravity } from '../enums/image-gravity';
import { ImageFormat } from '../enums/image-format';
export class Storage {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Get a list of all the storage buckets. You can use the query params to filter your results.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: enabled, name, fileSecurity, maximumFileSize, encryption, antivirus, transformations, stripMetadata
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.BucketList>}
     */
    listBuckets(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.BucketList>;
    /**
     * Get a list of all the storage buckets. You can use the query params to filter your results.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: enabled, name, fileSecurity, maximumFileSize, encryption, antivirus, transformations, stripMetadata
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.BucketList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listBuckets(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.BucketList>;
    listBuckets(
        paramsOrFirst?:
            { queries?: string[]; search?: string; total?: boolean } | string[],
        ...rest: [string?, boolean?]
    ): Promise<Models.BucketList> {
        let params: { queries?: string[]; search?: string; total?: boolean };

        if (
            (typeof paramsOrFirst === 'undefined' && rest.length === 0) ||
            (paramsOrFirst &&
                typeof paramsOrFirst === 'object' &&
                !Array.isArray(paramsOrFirst))
        ) {
            params = (paramsOrFirst || {}) as {
                queries?: string[];
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                queries: paramsOrFirst as string[],
                search: rest[0] as string,
                total: rest[1] as boolean,
            };
        }

        const queries = params.queries;
        const search = params.search;
        const total = params.total;
        const apiPath = '/storage/buckets';
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof search !== 'undefined') {
            apiPayload['search'] = search;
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
            root: 'bucketList',
            models: {
                bucketList: {
                    defaults: {
                        total: 0,
                        buckets: [],
                    },
                    properties: {
                        buckets: {
                            items: 'bucket',
                        },
                    },
                },
                bucket: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        fileSecurity: false,
                        name: '',
                        description: '',
                        enabled: true,
                        maximumFileSize: 0,
                        allowedFileExtensions: [],
                        compression: '',
                        encryption: true,
                        antivirus: true,
                        transformations: true,
                        stripMetadata: false,
                        totalSize: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new storage bucket.
     *
     * @param {string} params.bucketId - Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Bucket name
     * @param {string[] | null} params.permissions - An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {boolean} params.fileSecurity - Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {boolean} params.enabled - Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.
     * @param {number} params.maximumFileSize - Maximum file size allowed in bytes. Maximum allowed value is 5GB. Set to 0 to use the server or plan limit.
     * @param {string[]} params.allowedFileExtensions - Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.
     * @param {Compression} params.compression - Compression algorithm chosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled
     * @param {boolean} params.encryption - Is encryption enabled? Files of any size are encrypted.
     * @param {boolean} params.antivirus - Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled
     * @param {boolean} params.transformations - Are image transformations enabled?
     * @param {string} params.description - Optional description for the bucket.
     * @param {boolean} params.stripMetadata - Remove metadata such as location, device and capture time from uploaded images. The color profile and orientation are kept. For file size above 20MB metadata is not removed even if it's enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Bucket>}
     */
    createBucket(params: {
        bucketId: string;
        name: string;
        permissions?: string[] | null;
        fileSecurity?: boolean;
        enabled?: boolean;
        maximumFileSize?: number;
        allowedFileExtensions?: string[];
        compression?: Compression;
        encryption?: boolean;
        antivirus?: boolean;
        transformations?: boolean;
        description?: string;
        stripMetadata?: boolean;
    }): Promise<Models.Bucket>;
    /**
     * Create a new storage bucket.
     *
     * @param {string} bucketId - Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Bucket name
     * @param {string[] | null} permissions - An array of permission strings. By default, no user is granted with any permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {boolean} fileSecurity - Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {boolean} enabled - Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled.
     * @param {number} maximumFileSize - Maximum file size allowed in bytes. Maximum allowed value is 5GB. Set to 0 to use the server or plan limit.
     * @param {string[]} allowedFileExtensions - Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long.
     * @param {Compression} compression - Compression algorithm chosen for compression. Can be one of none,  [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled
     * @param {boolean} encryption - Is encryption enabled? Files of any size are encrypted.
     * @param {boolean} antivirus - Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled
     * @param {boolean} transformations - Are image transformations enabled?
     * @param {string} description - Optional description for the bucket.
     * @param {boolean} stripMetadata - Remove metadata such as location, device and capture time from uploaded images. The color profile and orientation are kept. For file size above 20MB metadata is not removed even if it's enabled.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Bucket>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createBucket(
        bucketId: string,
        name: string,
        permissions?: string[] | null,
        fileSecurity?: boolean,
        enabled?: boolean,
        maximumFileSize?: number,
        allowedFileExtensions?: string[],
        compression?: Compression,
        encryption?: boolean,
        antivirus?: boolean,
        transformations?: boolean,
        description?: string,
        stripMetadata?: boolean,
    ): Promise<Models.Bucket>;
    createBucket(
        paramsOrFirst:
            | {
                  bucketId: string;
                  name: string;
                  permissions?: string[] | null;
                  fileSecurity?: boolean;
                  enabled?: boolean;
                  maximumFileSize?: number;
                  allowedFileExtensions?: string[];
                  compression?: Compression;
                  encryption?: boolean;
                  antivirus?: boolean;
                  transformations?: boolean;
                  description?: string;
                  stripMetadata?: boolean;
              }
            | string,
        ...rest: [
            string?,
            (string[] | null)?,
            boolean?,
            boolean?,
            number?,
            string[]?,
            Compression?,
            boolean?,
            boolean?,
            boolean?,
            string?,
            boolean?,
        ]
    ): Promise<Models.Bucket> {
        let params: {
            bucketId: string;
            name: string;
            permissions?: string[] | null;
            fileSecurity?: boolean;
            enabled?: boolean;
            maximumFileSize?: number;
            allowedFileExtensions?: string[];
            compression?: Compression;
            encryption?: boolean;
            antivirus?: boolean;
            transformations?: boolean;
            description?: string;
            stripMetadata?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                name: string;
                permissions?: string[] | null;
                fileSecurity?: boolean;
                enabled?: boolean;
                maximumFileSize?: number;
                allowedFileExtensions?: string[];
                compression?: Compression;
                encryption?: boolean;
                antivirus?: boolean;
                transformations?: boolean;
                description?: string;
                stripMetadata?: boolean;
            };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                name: rest[0] as string,
                permissions: rest[1] as string[] | null,
                fileSecurity: rest[2] as boolean,
                enabled: rest[3] as boolean,
                maximumFileSize: rest[4] as number,
                allowedFileExtensions: rest[5] as string[],
                compression: rest[6] as Compression,
                encryption: rest[7] as boolean,
                antivirus: rest[8] as boolean,
                transformations: rest[9] as boolean,
                description: rest[10] as string,
                stripMetadata: rest[11] as boolean,
            };
        }

        const bucketId = params.bucketId;
        const name = params.name;
        const permissions = params.permissions;
        const fileSecurity = params.fileSecurity;
        const enabled = params.enabled;
        const maximumFileSize = params.maximumFileSize;
        const allowedFileExtensions = params.allowedFileExtensions;
        const compression = params.compression;
        const encryption = params.encryption;
        const antivirus = params.antivirus;
        const transformations = params.transformations;
        const description = params.description;
        const stripMetadata = params.stripMetadata;
        if (typeof bucketId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/storage/buckets';
        const apiPayload: Payload = {};
        if (typeof bucketId !== 'undefined') {
            apiPayload['bucketId'] = bucketId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
        }
        if (typeof fileSecurity !== 'undefined') {
            apiPayload['fileSecurity'] = fileSecurity;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof maximumFileSize !== 'undefined') {
            apiPayload['maximumFileSize'] = maximumFileSize;
        }
        if (typeof allowedFileExtensions !== 'undefined') {
            apiPayload['allowedFileExtensions'] = allowedFileExtensions;
        }
        if (typeof compression !== 'undefined') {
            apiPayload['compression'] = compression;
        }
        if (typeof encryption !== 'undefined') {
            apiPayload['encryption'] = encryption;
        }
        if (typeof antivirus !== 'undefined') {
            apiPayload['antivirus'] = antivirus;
        }
        if (typeof transformations !== 'undefined') {
            apiPayload['transformations'] = transformations;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof stripMetadata !== 'undefined') {
            apiPayload['stripMetadata'] = stripMetadata;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'bucket',
            models: {
                bucket: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        fileSecurity: false,
                        name: '',
                        description: '',
                        enabled: true,
                        maximumFileSize: 0,
                        allowedFileExtensions: [],
                        compression: '',
                        encryption: true,
                        antivirus: true,
                        transformations: true,
                        stripMetadata: false,
                        totalSize: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a storage bucket by its unique ID. This endpoint response returns a JSON object with the storage bucket metadata.
     *
     * @param {string} params.bucketId - Bucket unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Bucket>}
     */
    getBucket(params: { bucketId: string }): Promise<Models.Bucket>;
    /**
     * Get a storage bucket by its unique ID. This endpoint response returns a JSON object with the storage bucket metadata.
     *
     * @param {string} bucketId - Bucket unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Bucket>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getBucket(bucketId: string): Promise<Models.Bucket>;
    getBucket(
        paramsOrFirst: { bucketId: string } | string,
    ): Promise<Models.Bucket> {
        let params: { bucketId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { bucketId: string };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
            };
        }

        const bucketId = params.bucketId;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        const apiPath = '/storage/buckets/{bucketId}'.replace(
            '{bucketId}',
            encodePath(bucketId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'bucket',
            models: {
                bucket: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        fileSecurity: false,
                        name: '',
                        description: '',
                        enabled: true,
                        maximumFileSize: 0,
                        allowedFileExtensions: [],
                        compression: '',
                        encryption: true,
                        antivirus: true,
                        transformations: true,
                        stripMetadata: false,
                        totalSize: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a storage bucket by its unique ID.
     *
     * @param {string} params.bucketId - Bucket unique ID.
     * @param {string} params.name - Bucket name
     * @param {string[] | null} params.permissions - An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {boolean | null} params.fileSecurity - Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. By default, the current setting is kept. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {boolean | null} params.enabled - Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled. By default, the current setting is kept.
     * @param {number | null} params.maximumFileSize - Maximum file size allowed in bytes. Maximum allowed value is 5GB. Set to 0 to use the server or plan limit. By default, the current limit is kept.
     * @param {string[] | null} params.allowedFileExtensions - Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long. By default, the current list is kept.
     * @param {Compression | null} params.compression - Compression algorithm chosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled. By default, the current setting is kept.
     * @param {boolean | null} params.encryption - Is encryption enabled? Files of any size are encrypted. By default, the current setting is kept.
     * @param {boolean | null} params.antivirus - Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled. By default, the current setting is kept.
     * @param {boolean | null} params.transformations - Are image transformations enabled? By default, the current setting is kept.
     * @param {string | null} params.description - Optional description for the bucket.
     * @param {boolean | null} params.stripMetadata - Remove metadata such as location, device and capture time from uploaded images. The color profile and orientation are kept. For file size above 20MB metadata is not removed even if it's enabled. By default, the current setting is kept.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Bucket>}
     */
    updateBucket(params: {
        bucketId: string;
        name: string;
        permissions?: string[] | null;
        fileSecurity?: boolean | null;
        enabled?: boolean | null;
        maximumFileSize?: number | null;
        allowedFileExtensions?: string[] | null;
        compression?: Compression | null;
        encryption?: boolean | null;
        antivirus?: boolean | null;
        transformations?: boolean | null;
        description?: string | null;
        stripMetadata?: boolean | null;
    }): Promise<Models.Bucket>;
    /**
     * Update a storage bucket by its unique ID.
     *
     * @param {string} bucketId - Bucket unique ID.
     * @param {string} name - Bucket name
     * @param {string[] | null} permissions - An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {boolean | null} fileSecurity - Enables configuring permissions for individual file. A user needs one of file or bucket level permissions to access a file. By default, the current setting is kept. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {boolean | null} enabled - Is bucket enabled? When set to 'disabled', users cannot access the files in this bucket but Server SDKs with and API key can still access the bucket. No files are lost when this is toggled. By default, the current setting is kept.
     * @param {number | null} maximumFileSize - Maximum file size allowed in bytes. Maximum allowed value is 5GB. Set to 0 to use the server or plan limit. By default, the current limit is kept.
     * @param {string[] | null} allowedFileExtensions - Allowed file extensions. Maximum of 100 extensions are allowed, each 64 characters long. By default, the current list is kept.
     * @param {Compression | null} compression - Compression algorithm chosen for compression. Can be one of none, [gzip](https://en.wikipedia.org/wiki/Gzip), or [zstd](https://en.wikipedia.org/wiki/Zstd), For file size above 20MB compression is skipped even if it's enabled. By default, the current setting is kept.
     * @param {boolean | null} encryption - Is encryption enabled? Files of any size are encrypted. By default, the current setting is kept.
     * @param {boolean | null} antivirus - Is virus scanning enabled? For file size above 20MB AntiVirus scanning is skipped even if it's enabled. By default, the current setting is kept.
     * @param {boolean | null} transformations - Are image transformations enabled? By default, the current setting is kept.
     * @param {string | null} description - Optional description for the bucket.
     * @param {boolean | null} stripMetadata - Remove metadata such as location, device and capture time from uploaded images. The color profile and orientation are kept. For file size above 20MB metadata is not removed even if it's enabled. By default, the current setting is kept.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Bucket>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateBucket(
        bucketId: string,
        name: string,
        permissions?: string[] | null,
        fileSecurity?: boolean | null,
        enabled?: boolean | null,
        maximumFileSize?: number | null,
        allowedFileExtensions?: string[] | null,
        compression?: Compression | null,
        encryption?: boolean | null,
        antivirus?: boolean | null,
        transformations?: boolean | null,
        description?: string | null,
        stripMetadata?: boolean | null,
    ): Promise<Models.Bucket>;
    updateBucket(
        paramsOrFirst:
            | {
                  bucketId: string;
                  name: string;
                  permissions?: string[] | null;
                  fileSecurity?: boolean | null;
                  enabled?: boolean | null;
                  maximumFileSize?: number | null;
                  allowedFileExtensions?: string[] | null;
                  compression?: Compression | null;
                  encryption?: boolean | null;
                  antivirus?: boolean | null;
                  transformations?: boolean | null;
                  description?: string | null;
                  stripMetadata?: boolean | null;
              }
            | string,
        ...rest: [
            string?,
            (string[] | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (number | null)?,
            (string[] | null)?,
            (Compression | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (boolean | null)?,
            (string | null)?,
            (boolean | null)?,
        ]
    ): Promise<Models.Bucket> {
        let params: {
            bucketId: string;
            name: string;
            permissions?: string[] | null;
            fileSecurity?: boolean | null;
            enabled?: boolean | null;
            maximumFileSize?: number | null;
            allowedFileExtensions?: string[] | null;
            compression?: Compression | null;
            encryption?: boolean | null;
            antivirus?: boolean | null;
            transformations?: boolean | null;
            description?: string | null;
            stripMetadata?: boolean | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                name: string;
                permissions?: string[] | null;
                fileSecurity?: boolean | null;
                enabled?: boolean | null;
                maximumFileSize?: number | null;
                allowedFileExtensions?: string[] | null;
                compression?: Compression | null;
                encryption?: boolean | null;
                antivirus?: boolean | null;
                transformations?: boolean | null;
                description?: string | null;
                stripMetadata?: boolean | null;
            };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                name: rest[0] as string,
                permissions: rest[1] as string[] | null,
                fileSecurity: rest[2] as boolean | null,
                enabled: rest[3] as boolean | null,
                maximumFileSize: rest[4] as number | null,
                allowedFileExtensions: rest[5] as string[] | null,
                compression: rest[6] as Compression | null,
                encryption: rest[7] as boolean | null,
                antivirus: rest[8] as boolean | null,
                transformations: rest[9] as boolean | null,
                description: rest[10] as string | null,
                stripMetadata: rest[11] as boolean | null,
            };
        }

        const bucketId = params.bucketId;
        const name = params.name;
        const permissions = params.permissions;
        const fileSecurity = params.fileSecurity;
        const enabled = params.enabled;
        const maximumFileSize = params.maximumFileSize;
        const allowedFileExtensions = params.allowedFileExtensions;
        const compression = params.compression;
        const encryption = params.encryption;
        const antivirus = params.antivirus;
        const transformations = params.transformations;
        const description = params.description;
        const stripMetadata = params.stripMetadata;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/storage/buckets/{bucketId}'.replace(
            '{bucketId}',
            encodePath(bucketId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
        }
        if (typeof fileSecurity !== 'undefined') {
            apiPayload['fileSecurity'] = fileSecurity;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        if (typeof maximumFileSize !== 'undefined') {
            apiPayload['maximumFileSize'] = maximumFileSize;
        }
        if (typeof allowedFileExtensions !== 'undefined') {
            apiPayload['allowedFileExtensions'] = allowedFileExtensions;
        }
        if (typeof compression !== 'undefined') {
            apiPayload['compression'] = compression;
        }
        if (typeof encryption !== 'undefined') {
            apiPayload['encryption'] = encryption;
        }
        if (typeof antivirus !== 'undefined') {
            apiPayload['antivirus'] = antivirus;
        }
        if (typeof transformations !== 'undefined') {
            apiPayload['transformations'] = transformations;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        if (typeof stripMetadata !== 'undefined') {
            apiPayload['stripMetadata'] = stripMetadata;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('put', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'bucket',
            models: {
                bucket: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        fileSecurity: false,
                        name: '',
                        description: '',
                        enabled: true,
                        maximumFileSize: 0,
                        allowedFileExtensions: [],
                        compression: '',
                        encryption: true,
                        antivirus: true,
                        transformations: true,
                        stripMetadata: false,
                        totalSize: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a storage bucket by its unique ID.
     *
     * @param {string} params.bucketId - Bucket unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteBucket(params: { bucketId: string }): Promise<{}>;
    /**
     * Delete a storage bucket by its unique ID.
     *
     * @param {string} bucketId - Bucket unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteBucket(bucketId: string): Promise<{}>;
    deleteBucket(paramsOrFirst: { bucketId: string } | string): Promise<{}> {
        let params: { bucketId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { bucketId: string };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
            };
        }

        const bucketId = params.bucketId;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        const apiPath = '/storage/buckets/{bucketId}'.replace(
            '{bucketId}',
            encodePath(bucketId),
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
     * Get a list of all the user files. You can use the query params to filter your results.
     *
     * @param {string} params.bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, folder, signature, mimeType, sizeOriginal, chunksTotal, chunksUploaded
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.FileList>}
     */
    listFiles(params: {
        bucketId: string;
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.FileList>;
    /**
     * Get a list of all the user files. You can use the query params to filter your results.
     *
     * @param {string} bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, folder, signature, mimeType, sizeOriginal, chunksTotal, chunksUploaded
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.FileList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listFiles(
        bucketId: string,
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.FileList>;
    listFiles(
        paramsOrFirst:
            | {
                  bucketId: string;
                  queries?: string[];
                  search?: string;
                  total?: boolean;
              }
            | string,
        ...rest: [string[]?, string?, boolean?]
    ): Promise<Models.FileList> {
        let params: {
            bucketId: string;
            queries?: string[];
            search?: string;
            total?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                queries?: string[];
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                queries: rest[0] as string[],
                search: rest[1] as string,
                total: rest[2] as boolean,
            };
        }

        const bucketId = params.bucketId;
        const queries = params.queries;
        const search = params.search;
        const total = params.total;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        const apiPath = '/storage/buckets/{bucketId}/files'.replace(
            '{bucketId}',
            encodePath(bucketId),
        );
        const apiPayload: Payload = {};
        if (typeof queries !== 'undefined') {
            apiPayload['queries'] = queries;
        }
        if (typeof search !== 'undefined') {
            apiPayload['search'] = search;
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
            root: 'fileList',
            models: {
                fileList: {
                    defaults: {
                        total: 0,
                        files: [],
                    },
                    properties: {
                        files: {
                            items: 'file',
                        },
                    },
                },
                file: {
                    defaults: {
                        $id: '',
                        bucketId: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        name: '',
                        folder: '',
                        key: '',
                        signature: '',
                        mimeType: '',
                        sizeOriginal: 0,
                        sizeActual: 0,
                        chunksTotal: 0,
                        chunksUploaded: 0,
                        encryption: false,
                        compression: 'none',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new file. Before using this route, you should create a new bucket resource using either a [server integration](https://appwrite.io/docs/server/storage#storageCreateBucket) API or directly from your Appwrite console.
     *
     * Larger files should be uploaded using multiple requests with the [content-range](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Range) header to send a partial request with a maximum supported chunk of `5MB`. The `content-range` header values should always be in bytes.
     *
     * When the first request is sent, the server will return the **File** object, and the subsequent part request must include the file's **id** in `x-appwrite-id` header to allow the server to know that the partial upload is for the existing file and not for a new one.
     *
     * If you're creating a new file using one of the Appwrite SDKs, all the chunking logic will be managed by the SDK internally.
     *
     *
     * @param {string} params.bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} params.fileId - File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {File | InputFile} params.file - Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).
     * @param {string[]} params.permissions - An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {string} params.folder - Virtual folder to place the file in, for example "photos/2026". Nest folders with `/`. Defaults to the bucket root.
     * @throws {AppwriteException}
     * @returns {Promise<Models.File>}
     */
    createFile(params: {
        bucketId: string;
        fileId: string;
        file: File | InputFile;
        permissions?: string[];
        folder?: string;
        onProgress?: (progress: UploadProgress) => void;
    }): Promise<Models.File>;
    /**
     * Create a new file. Before using this route, you should create a new bucket resource using either a [server integration](https://appwrite.io/docs/server/storage#storageCreateBucket) API or directly from your Appwrite console.
     *
     * Larger files should be uploaded using multiple requests with the [content-range](https://developer.mozilla.org/en-US/docs/Web/HTTP/Headers/Content-Range) header to send a partial request with a maximum supported chunk of `5MB`. The `content-range` header values should always be in bytes.
     *
     * When the first request is sent, the server will return the **File** object, and the subsequent part request must include the file's **id** in `x-appwrite-id` header to allow the server to know that the partial upload is for the existing file and not for a new one.
     *
     * If you're creating a new file using one of the Appwrite SDKs, all the chunking logic will be managed by the SDK internally.
     *
     *
     * @param {string} bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} fileId - File ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {File | InputFile} file - Binary file. Appwrite SDKs provide helpers to handle file input. [Learn about file input](https://appwrite.io/docs/products/storage/upload-download#input-file).
     * @param {string[]} permissions - An array of permission strings. By default, only the current user is granted all permissions. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @param {string} folder - Virtual folder to place the file in, for example "photos/2026". Nest folders with `/`. Defaults to the bucket root.
     * @throws {AppwriteException}
     * @returns {Promise<Models.File>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createFile(
        bucketId: string,
        fileId: string,
        file: File | InputFile,
        permissions?: string[],
        folder?: string,
        onProgress?: (progress: UploadProgress) => void,
    ): Promise<Models.File>;
    createFile(
        paramsOrFirst:
            | {
                  bucketId: string;
                  fileId: string;
                  file: File | InputFile;
                  permissions?: string[];
                  folder?: string;
                  onProgress?: (progress: UploadProgress) => void;
              }
            | string,
        ...rest: [
            string?,
            (File | InputFile)?,
            string[]?,
            string?,
            ((progress: UploadProgress) => void)?,
        ]
    ): Promise<Models.File> {
        let params: {
            bucketId: string;
            fileId: string;
            file: File | InputFile;
            permissions?: string[];
            folder?: string;
        };
        let onProgress: (progress: UploadProgress) => void;

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                fileId: string;
                file: File | InputFile;
                permissions?: string[];
                folder?: string;
            };
            // A file passed first narrows to the file type here, so read onProgress off a plain record
            onProgress = (paramsOrFirst as Record<string, unknown> | undefined)
                ?.onProgress as (progress: UploadProgress) => void;
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                fileId: rest[0] as string,
                file: rest[1] as File | InputFile,
                permissions: rest[2] as string[],
                folder: rest[3] as string,
            };
            onProgress = rest[4] as (progress: UploadProgress) => void;
        }

        const bucketId = params.bucketId;
        const fileId = params.fileId;
        const file = params.file;
        const permissions = params.permissions;
        const folder = params.folder;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        if (typeof fileId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "fileId"');
        }
        if (typeof file === 'undefined') {
            throw new AppwriteException('Missing required parameter: "file"');
        }
        const apiPath = '/storage/buckets/{bucketId}/files'.replace(
            '{bucketId}',
            encodePath(bucketId),
        );
        const apiPayload: Payload = {};
        if (typeof fileId !== 'undefined') {
            apiPayload['fileId'] = fileId;
        }
        if (typeof file !== 'undefined') {
            apiPayload['file'] = file;
        }
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
        }
        if (typeof folder !== 'undefined') {
            apiPayload['folder'] = folder;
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
     * Get a file by its unique ID. This endpoint response returns a JSON object with the file metadata.
     *
     * @param {string} params.bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} params.fileId - File ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.File>}
     */
    getFile(params: { bucketId: string; fileId: string }): Promise<Models.File>;
    /**
     * Get a file by its unique ID. This endpoint response returns a JSON object with the file metadata.
     *
     * @param {string} bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} fileId - File ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.File>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getFile(bucketId: string, fileId: string): Promise<Models.File>;
    getFile(
        paramsOrFirst: { bucketId: string; fileId: string } | string,
        ...rest: [string?]
    ): Promise<Models.File> {
        let params: { bucketId: string; fileId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                fileId: string;
            };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                fileId: rest[0] as string,
            };
        }

        const bucketId = params.bucketId;
        const fileId = params.fileId;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        if (typeof fileId === 'undefined' || fileId === '') {
            throw new AppwriteException('Missing required parameter: "fileId"');
        }
        const apiPath = '/storage/buckets/{bucketId}/files/{fileId}'
            .replace('{bucketId}', encodePath(bucketId))
            .replace('{fileId}', encodePath(fileId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'file',
            models: {
                file: {
                    defaults: {
                        $id: '',
                        bucketId: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        name: '',
                        folder: '',
                        key: '',
                        signature: '',
                        mimeType: '',
                        sizeOriginal: 0,
                        sizeActual: 0,
                        chunksTotal: 0,
                        chunksUploaded: 0,
                        encryption: false,
                        compression: 'none',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a file by its unique ID. Only users with write permissions have access to update this resource.
     *
     * @param {string} params.bucketId - Bucket unique ID.
     * @param {string} params.fileId - File ID.
     * @param {string} params.name - File name.
     * @param {string[] | null} params.permissions - An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @throws {AppwriteException}
     * @returns {Promise<Models.File>}
     */
    updateFile(params: {
        bucketId: string;
        fileId: string;
        name?: string;
        permissions?: string[] | null;
    }): Promise<Models.File>;
    /**
     * Update a file by its unique ID. Only users with write permissions have access to update this resource.
     *
     * @param {string} bucketId - Bucket unique ID.
     * @param {string} fileId - File ID.
     * @param {string} name - File name.
     * @param {string[] | null} permissions - An array of permission strings. By default, the current permissions are inherited. [Learn more about permissions](https://appwrite.io/docs/permissions).
     * @throws {AppwriteException}
     * @returns {Promise<Models.File>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateFile(
        bucketId: string,
        fileId: string,
        name?: string,
        permissions?: string[] | null,
    ): Promise<Models.File>;
    updateFile(
        paramsOrFirst:
            | {
                  bucketId: string;
                  fileId: string;
                  name?: string;
                  permissions?: string[] | null;
              }
            | string,
        ...rest: [string?, string?, (string[] | null)?]
    ): Promise<Models.File> {
        let params: {
            bucketId: string;
            fileId: string;
            name?: string;
            permissions?: string[] | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                fileId: string;
                name?: string;
                permissions?: string[] | null;
            };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                fileId: rest[0] as string,
                name: rest[1] as string,
                permissions: rest[2] as string[] | null,
            };
        }

        const bucketId = params.bucketId;
        const fileId = params.fileId;
        const name = params.name;
        const permissions = params.permissions;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        if (typeof fileId === 'undefined' || fileId === '') {
            throw new AppwriteException('Missing required parameter: "fileId"');
        }
        const apiPath = '/storage/buckets/{bucketId}/files/{fileId}'
            .replace('{bucketId}', encodePath(bucketId))
            .replace('{fileId}', encodePath(fileId));
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof permissions !== 'undefined') {
            apiPayload['permissions'] = permissions;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('put', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'file',
            models: {
                file: {
                    defaults: {
                        $id: '',
                        bucketId: '',
                        $createdAt: '',
                        $updatedAt: '',
                        $permissions: [],
                        name: '',
                        folder: '',
                        key: '',
                        signature: '',
                        mimeType: '',
                        sizeOriginal: 0,
                        sizeActual: 0,
                        chunksTotal: 0,
                        chunksUploaded: 0,
                        encryption: false,
                        compression: 'none',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a file by its unique ID. Only users with write permissions have access to delete this resource.
     *
     * @param {string} params.bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} params.fileId - File ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteFile(params: { bucketId: string; fileId: string }): Promise<{}>;
    /**
     * Delete a file by its unique ID. Only users with write permissions have access to delete this resource.
     *
     * @param {string} bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} fileId - File ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteFile(bucketId: string, fileId: string): Promise<{}>;
    deleteFile(
        paramsOrFirst: { bucketId: string; fileId: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { bucketId: string; fileId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                fileId: string;
            };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                fileId: rest[0] as string,
            };
        }

        const bucketId = params.bucketId;
        const fileId = params.fileId;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        if (typeof fileId === 'undefined' || fileId === '') {
            throw new AppwriteException('Missing required parameter: "fileId"');
        }
        const apiPath = '/storage/buckets/{bucketId}/files/{fileId}'
            .replace('{bucketId}', encodePath(bucketId))
            .replace('{fileId}', encodePath(fileId));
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
     * Get a file content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.
     *
     * @param {string} params.bucketId - Storage bucket ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} params.fileId - File ID.
     * @param {string} params.token - File token for accessing this file.
     * @throws {AppwriteException}
     * @returns {Promise<ArrayBuffer>}
     */
    getFileDownload(params: {
        bucketId: string;
        fileId: string;
        token?: string;
    }): Promise<ArrayBuffer>;
    /**
     * Get a file content by its unique ID. The endpoint response return with a 'Content-Disposition: attachment' header that tells the browser to start downloading the file to user downloads directory.
     *
     * @param {string} bucketId - Storage bucket ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} fileId - File ID.
     * @param {string} token - File token for accessing this file.
     * @throws {AppwriteException}
     * @returns {Promise<ArrayBuffer>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getFileDownload(
        bucketId: string,
        fileId: string,
        token?: string,
    ): Promise<ArrayBuffer>;
    getFileDownload(
        paramsOrFirst:
            { bucketId: string; fileId: string; token?: string } | string,
        ...rest: [string?, string?]
    ): Promise<ArrayBuffer> {
        let params: { bucketId: string; fileId: string; token?: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                fileId: string;
                token?: string;
            };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                fileId: rest[0] as string,
                token: rest[1] as string,
            };
        }

        const bucketId = params.bucketId;
        const fileId = params.fileId;
        const token = params.token;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        if (typeof fileId === 'undefined' || fileId === '') {
            throw new AppwriteException('Missing required parameter: "fileId"');
        }
        const apiPath = '/storage/buckets/{bucketId}/files/{fileId}/download'
            .replace('{bucketId}', encodePath(bucketId))
            .replace('{fileId}', encodePath(fileId));
        const apiPayload: Payload = {};
        if (typeof token !== 'undefined') {
            apiPayload['token'] = token;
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
     * Get a file preview image. Currently, this method supports preview for image files (jpg, png, and gif), other supported formats, like pdf, docs, slides, and spreadsheets, will return the file icon image. You can also pass query string arguments for cutting and resizing your preview image. Set `output` to `auto` to receive avif or webp when the client's `Accept` header supports it, falling back to the original image format. Preview is supported only for image files smaller than 10MB.
     *
     *
     * @param {string} params.bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} params.fileId - File ID
     * @param {number} params.width - Resize preview image width, Pass an integer between 0 to 4000.
     * @param {number} params.height - Resize preview image height, Pass an integer between 0 to 4000.
     * @param {ImageGravity} params.gravity - Image crop gravity. Can be one of auto,center,top-left,top,top-right,left,right,bottom-left,bottom,bottom-right
     * @param {number} params.quality - Preview image quality. Pass an integer between 0 to 100. Defaults to keep existing image quality.
     * @param {number} params.borderWidth - Preview image border in pixels. Pass an integer between 0 to 100. Defaults to 0.
     * @param {string} params.borderColor - Preview image border color. Use a valid HEX color, no # is needed for prefix.
     * @param {number} params.borderRadius - Preview image border radius in pixels. Pass an integer between 0 to 4000.
     * @param {number} params.opacity - Preview image opacity. Only works with images having an alpha channel (like png). Pass a number between 0 to 1.
     * @param {number} params.rotation - Preview image rotation in degrees. Pass an integer between -360 and 360.
     * @param {string} params.background - Preview image background color. Only works with transparent images (png). Use a valid HEX color, no # is needed for prefix.
     * @param {ImageFormat} params.output - Output format type (jpeg, jpg, png, gif, webp, heic and avif). Pass auto to serve avif or webp when the client's Accept header supports it, falling back to the original format.
     * @param {string} params.token - File token for accessing this file.
     * @throws {AppwriteException}
     * @returns {Promise<ArrayBuffer>}
     */
    getFilePreview(params: {
        bucketId: string;
        fileId: string;
        width?: number;
        height?: number;
        gravity?: ImageGravity;
        quality?: number;
        borderWidth?: number;
        borderColor?: string;
        borderRadius?: number;
        opacity?: number;
        rotation?: number;
        background?: string;
        output?: ImageFormat;
        token?: string;
    }): Promise<ArrayBuffer>;
    /**
     * Get a file preview image. Currently, this method supports preview for image files (jpg, png, and gif), other supported formats, like pdf, docs, slides, and spreadsheets, will return the file icon image. You can also pass query string arguments for cutting and resizing your preview image. Set `output` to `auto` to receive avif or webp when the client's `Accept` header supports it, falling back to the original image format. Preview is supported only for image files smaller than 10MB.
     *
     *
     * @param {string} bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} fileId - File ID
     * @param {number} width - Resize preview image width, Pass an integer between 0 to 4000.
     * @param {number} height - Resize preview image height, Pass an integer between 0 to 4000.
     * @param {ImageGravity} gravity - Image crop gravity. Can be one of auto,center,top-left,top,top-right,left,right,bottom-left,bottom,bottom-right
     * @param {number} quality - Preview image quality. Pass an integer between 0 to 100. Defaults to keep existing image quality.
     * @param {number} borderWidth - Preview image border in pixels. Pass an integer between 0 to 100. Defaults to 0.
     * @param {string} borderColor - Preview image border color. Use a valid HEX color, no # is needed for prefix.
     * @param {number} borderRadius - Preview image border radius in pixels. Pass an integer between 0 to 4000.
     * @param {number} opacity - Preview image opacity. Only works with images having an alpha channel (like png). Pass a number between 0 to 1.
     * @param {number} rotation - Preview image rotation in degrees. Pass an integer between -360 and 360.
     * @param {string} background - Preview image background color. Only works with transparent images (png). Use a valid HEX color, no # is needed for prefix.
     * @param {ImageFormat} output - Output format type (jpeg, jpg, png, gif, webp, heic and avif). Pass auto to serve avif or webp when the client's Accept header supports it, falling back to the original format.
     * @param {string} token - File token for accessing this file.
     * @throws {AppwriteException}
     * @returns {Promise<ArrayBuffer>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getFilePreview(
        bucketId: string,
        fileId: string,
        width?: number,
        height?: number,
        gravity?: ImageGravity,
        quality?: number,
        borderWidth?: number,
        borderColor?: string,
        borderRadius?: number,
        opacity?: number,
        rotation?: number,
        background?: string,
        output?: ImageFormat,
        token?: string,
    ): Promise<ArrayBuffer>;
    getFilePreview(
        paramsOrFirst:
            | {
                  bucketId: string;
                  fileId: string;
                  width?: number;
                  height?: number;
                  gravity?: ImageGravity;
                  quality?: number;
                  borderWidth?: number;
                  borderColor?: string;
                  borderRadius?: number;
                  opacity?: number;
                  rotation?: number;
                  background?: string;
                  output?: ImageFormat;
                  token?: string;
              }
            | string,
        ...rest: [
            string?,
            number?,
            number?,
            ImageGravity?,
            number?,
            number?,
            string?,
            number?,
            number?,
            number?,
            string?,
            ImageFormat?,
            string?,
        ]
    ): Promise<ArrayBuffer> {
        let params: {
            bucketId: string;
            fileId: string;
            width?: number;
            height?: number;
            gravity?: ImageGravity;
            quality?: number;
            borderWidth?: number;
            borderColor?: string;
            borderRadius?: number;
            opacity?: number;
            rotation?: number;
            background?: string;
            output?: ImageFormat;
            token?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                fileId: string;
                width?: number;
                height?: number;
                gravity?: ImageGravity;
                quality?: number;
                borderWidth?: number;
                borderColor?: string;
                borderRadius?: number;
                opacity?: number;
                rotation?: number;
                background?: string;
                output?: ImageFormat;
                token?: string;
            };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                fileId: rest[0] as string,
                width: rest[1] as number,
                height: rest[2] as number,
                gravity: rest[3] as ImageGravity,
                quality: rest[4] as number,
                borderWidth: rest[5] as number,
                borderColor: rest[6] as string,
                borderRadius: rest[7] as number,
                opacity: rest[8] as number,
                rotation: rest[9] as number,
                background: rest[10] as string,
                output: rest[11] as ImageFormat,
                token: rest[12] as string,
            };
        }

        const bucketId = params.bucketId;
        const fileId = params.fileId;
        const width = params.width;
        const height = params.height;
        const gravity = params.gravity;
        const quality = params.quality;
        const borderWidth = params.borderWidth;
        const borderColor = params.borderColor;
        const borderRadius = params.borderRadius;
        const opacity = params.opacity;
        const rotation = params.rotation;
        const background = params.background;
        const output = params.output;
        const token = params.token;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        if (typeof fileId === 'undefined' || fileId === '') {
            throw new AppwriteException('Missing required parameter: "fileId"');
        }
        const apiPath = '/storage/buckets/{bucketId}/files/{fileId}/preview'
            .replace('{bucketId}', encodePath(bucketId))
            .replace('{fileId}', encodePath(fileId));
        const apiPayload: Payload = {};
        if (typeof width !== 'undefined') {
            apiPayload['width'] = width;
        }
        if (typeof height !== 'undefined') {
            apiPayload['height'] = height;
        }
        if (typeof gravity !== 'undefined') {
            apiPayload['gravity'] = gravity;
        }
        if (typeof quality !== 'undefined') {
            apiPayload['quality'] = quality;
        }
        if (typeof borderWidth !== 'undefined') {
            apiPayload['borderWidth'] = borderWidth;
        }
        if (typeof borderColor !== 'undefined') {
            apiPayload['borderColor'] = borderColor;
        }
        if (typeof borderRadius !== 'undefined') {
            apiPayload['borderRadius'] = borderRadius;
        }
        if (typeof opacity !== 'undefined') {
            apiPayload['opacity'] = opacity;
        }
        if (typeof rotation !== 'undefined') {
            apiPayload['rotation'] = rotation;
        }
        if (typeof background !== 'undefined') {
            apiPayload['background'] = background;
        }
        if (typeof output !== 'undefined') {
            apiPayload['output'] = output;
        }
        if (typeof token !== 'undefined') {
            apiPayload['token'] = token;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'image/*',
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
     * Get a file content by its unique ID. This endpoint is similar to the download method but returns with no  'Content-Disposition: attachment' header.
     *
     * @param {string} params.bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} params.fileId - File ID.
     * @param {string} params.token - File token for accessing this file.
     * @throws {AppwriteException}
     * @returns {Promise<ArrayBuffer>}
     */
    getFileView(params: {
        bucketId: string;
        fileId: string;
        token?: string;
    }): Promise<ArrayBuffer>;
    /**
     * Get a file content by its unique ID. This endpoint is similar to the download method but returns with no  'Content-Disposition: attachment' header.
     *
     * @param {string} bucketId - Storage bucket unique ID. You can create a new storage bucket using the Storage service [server integration](https://appwrite.io/docs/server/storage#createBucket).
     * @param {string} fileId - File ID.
     * @param {string} token - File token for accessing this file.
     * @throws {AppwriteException}
     * @returns {Promise<ArrayBuffer>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getFileView(
        bucketId: string,
        fileId: string,
        token?: string,
    ): Promise<ArrayBuffer>;
    getFileView(
        paramsOrFirst:
            { bucketId: string; fileId: string; token?: string } | string,
        ...rest: [string?, string?]
    ): Promise<ArrayBuffer> {
        let params: { bucketId: string; fileId: string; token?: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                bucketId: string;
                fileId: string;
                token?: string;
            };
        } else {
            params = {
                bucketId: paramsOrFirst as string,
                fileId: rest[0] as string,
                token: rest[1] as string,
            };
        }

        const bucketId = params.bucketId;
        const fileId = params.fileId;
        const token = params.token;
        if (typeof bucketId === 'undefined' || bucketId === '') {
            throw new AppwriteException(
                'Missing required parameter: "bucketId"',
            );
        }
        if (typeof fileId === 'undefined' || fileId === '') {
            throw new AppwriteException('Missing required parameter: "fileId"');
        }
        const apiPath = '/storage/buckets/{bucketId}/files/{fileId}/view'
            .replace('{bucketId}', encodePath(bucketId))
            .replace('{fileId}', encodePath(fileId));
        const apiPayload: Payload = {};
        if (typeof token !== 'undefined') {
            apiPayload['token'] = token;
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
}
