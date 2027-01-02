import {
    AppwriteException,
    Client,
    type Payload,
    applyDefaults,
    encodePath,
} from '../client';
import type { Models } from '../models';

export class Teams {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Get a list of all the teams in which the current user is a member. You can use the parameters to filter your results.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, total, billingPlan
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.TeamList<Preferences>>}
     */
    list<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.TeamList<Preferences>>;
    /**
     * Get a list of all the teams in which the current user is a member. You can use the parameters to filter your results.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, total, billingPlan
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.TeamList<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    list<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.TeamList<Preferences>>;
    list<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        paramsOrFirst?:
            { queries?: string[]; search?: string; total?: boolean } | string[],
        ...rest: [string?, boolean?]
    ): Promise<Models.TeamList<Preferences>> {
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
        const apiPath = '/teams';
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
            root: 'teamList',
            models: {
                teamList: {
                    defaults: {
                        total: 0,
                        teams: [],
                    },
                    properties: {
                        teams: {
                            items: 'team',
                        },
                    },
                },
                team: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        ssoRequired: false,
                        ssoDuration: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new team. The user who creates the team will automatically be assigned as the owner of the team. Only the users with the owner role can invite new members, add new owners and delete or update the team.
     *
     * @param {string} params.teamId - Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Team name. Max length: 128 chars.
     * @param {string[]} params.roles - Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Team<Preferences>>}
     */
    create<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        teamId: string;
        name: string;
        roles?: string[];
    }): Promise<Models.Team<Preferences>>;
    /**
     * Create a new team. The user who creates the team will automatically be assigned as the owner of the team. Only the users with the owner role can invite new members, add new owners and delete or update the team.
     *
     * @param {string} teamId - Team ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Team name. Max length: 128 chars.
     * @param {string[]} roles - Array of strings. Use this param to set the roles in the team for the user who created it. The default role is **owner**. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Team<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    create<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        teamId: string,
        name: string,
        roles?: string[],
    ): Promise<Models.Team<Preferences>>;
    create<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        paramsOrFirst:
            { teamId: string; name: string; roles?: string[] } | string,
        ...rest: [string?, string[]?]
    ): Promise<Models.Team<Preferences>> {
        let params: { teamId: string; name: string; roles?: string[] };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                name: string;
                roles?: string[];
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                name: rest[0] as string,
                roles: rest[1] as string[],
            };
        }

        const teamId = params.teamId;
        const name = params.name;
        const roles = params.roles;
        if (typeof teamId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/teams';
        const apiPayload: Payload = {};
        if (typeof teamId !== 'undefined') {
            apiPayload['teamId'] = teamId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof roles !== 'undefined') {
            apiPayload['roles'] = roles;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'team',
            models: {
                team: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        ssoRequired: false,
                        ssoDuration: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a team by its ID. All team members have read access for this resource.
     *
     * @param {string} params.teamId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Team<Preferences>>}
     */
    get<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: { teamId: string }): Promise<Models.Team<Preferences>>;
    /**
     * Get a team by its ID. All team members have read access for this resource.
     *
     * @param {string} teamId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Team<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    get<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        teamId: string,
    ): Promise<Models.Team<Preferences>>;
    get<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        paramsOrFirst: { teamId: string } | string,
    ): Promise<Models.Team<Preferences>> {
        let params: { teamId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { teamId: string };
        } else {
            params = {
                teamId: paramsOrFirst as string,
            };
        }

        const teamId = params.teamId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        const apiPath = '/teams/{teamId}'.replace(
            '{teamId}',
            encodePath(teamId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'team',
            models: {
                team: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        ssoRequired: false,
                        ssoDuration: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update the team's name by its unique ID.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.name - New team name. Max length: 128 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Team<Preferences>>}
     */
    updateName<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        teamId: string;
        name: string;
    }): Promise<Models.Team<Preferences>>;
    /**
     * Update the team's name by its unique ID.
     *
     * @param {string} teamId - Team ID.
     * @param {string} name - New team name. Max length: 128 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Team<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateName<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(teamId: string, name: string): Promise<Models.Team<Preferences>>;
    updateName<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { teamId: string; name: string } | string,
        ...rest: [string?]
    ): Promise<Models.Team<Preferences>> {
        let params: { teamId: string; name: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { teamId: string; name: string };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                name: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const name = params.name;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/teams/{teamId}'.replace(
            '{teamId}',
            encodePath(teamId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('put', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'team',
            models: {
                team: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        ssoRequired: false,
                        ssoDuration: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a team using its ID. Only team members with the owner role can delete the team.
     *
     * @param {string} params.teamId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    delete(params: { teamId: string }): Promise<{}>;
    /**
     * Delete a team using its ID. Only team members with the owner role can delete the team.
     *
     * @param {string} teamId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    delete(teamId: string): Promise<{}>;
    delete(paramsOrFirst: { teamId: string } | string): Promise<{}> {
        let params: { teamId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { teamId: string };
        } else {
            params = {
                teamId: paramsOrFirst as string,
            };
        }

        const teamId = params.teamId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        const apiPath = '/teams/{teamId}'.replace(
            '{teamId}',
            encodePath(teamId),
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
     * List app installations on a team. Any team member can read installations.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallationList>}
     */
    listInstallations(params: {
        teamId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AppInstallationList>;
    /**
     * List app installations on a team. Any team member can read installations.
     *
     * @param {string} teamId - Team ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallationList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listInstallations(
        teamId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AppInstallationList>;
    listInstallations(
        paramsOrFirst:
            { teamId: string; queries?: string[]; total?: boolean } | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.AppInstallationList> {
        let params: { teamId: string; queries?: string[]; total?: boolean };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const teamId = params.teamId;
        const queries = params.queries;
        const total = params.total;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        const apiPath = '/teams/{teamId}/installations'.replace(
            '{teamId}',
            encodePath(teamId),
        );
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
            root: 'appInstallationList',
            models: {
                appInstallationList: {
                    defaults: {
                        total: 0,
                        installations: [],
                    },
                    properties: {
                        installations: {
                            items: 'appInstallation',
                        },
                    },
                },
                appInstallation: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        appId: '',
                        teamId: '',
                        scopes: [],
                        authorizationDetails: [],
                        createdById: '',
                        createdByName: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Install an app on a team. When authenticated as a user, only team members with the owner role can install apps. Requests using an API key or in admin mode can install apps on any team. The installation is granted the scopes the app currently requests.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.appId - Application unique ID.
     * @param {string} params.authorizationDetails - Authorization details granted to the installation as a JSON array of objects, each with a `type` and app-defined fields. The Appwrite Console stores authorized project IDs here.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     */
    createInstallation(params: {
        teamId: string;
        appId: string;
        authorizationDetails?: string;
    }): Promise<Models.AppInstallation>;
    /**
     * Install an app on a team. When authenticated as a user, only team members with the owner role can install apps. Requests using an API key or in admin mode can install apps on any team. The installation is granted the scopes the app currently requests.
     *
     * @param {string} teamId - Team ID.
     * @param {string} appId - Application unique ID.
     * @param {string} authorizationDetails - Authorization details granted to the installation as a JSON array of objects, each with a `type` and app-defined fields. The Appwrite Console stores authorized project IDs here.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createInstallation(
        teamId: string,
        appId: string,
        authorizationDetails?: string,
    ): Promise<Models.AppInstallation>;
    createInstallation(
        paramsOrFirst:
            | { teamId: string; appId: string; authorizationDetails?: string }
            | string,
        ...rest: [string?, string?]
    ): Promise<Models.AppInstallation> {
        let params: {
            teamId: string;
            appId: string;
            authorizationDetails?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                appId: string;
                authorizationDetails?: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                appId: rest[0] as string,
                authorizationDetails: rest[1] as string,
            };
        }

        const teamId = params.teamId;
        const appId = params.appId;
        const authorizationDetails = params.authorizationDetails;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof appId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "appId"');
        }
        const apiPath = '/teams/{teamId}/installations'.replace(
            '{teamId}',
            encodePath(teamId),
        );
        const apiPayload: Payload = {};
        if (typeof appId !== 'undefined') {
            apiPayload['appId'] = appId;
        }
        if (typeof authorizationDetails !== 'undefined') {
            apiPayload['authorizationDetails'] = authorizationDetails;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'appInstallation',
            models: {
                appInstallation: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        appId: '',
                        teamId: '',
                        scopes: [],
                        authorizationDetails: [],
                        createdById: '',
                        createdByName: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get an app installation on a team by its unique ID. Any team member can read installations.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.installationId - Installation unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     */
    getInstallation(params: {
        teamId: string;
        installationId: string;
    }): Promise<Models.AppInstallation>;
    /**
     * Get an app installation on a team by its unique ID. Any team member can read installations.
     *
     * @param {string} teamId - Team ID.
     * @param {string} installationId - Installation unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getInstallation(
        teamId: string,
        installationId: string,
    ): Promise<Models.AppInstallation>;
    getInstallation(
        paramsOrFirst: { teamId: string; installationId: string } | string,
        ...rest: [string?]
    ): Promise<Models.AppInstallation> {
        let params: { teamId: string; installationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                installationId: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                installationId: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const installationId = params.installationId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof installationId === 'undefined' || installationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "installationId"',
            );
        }
        const apiPath = '/teams/{teamId}/installations/{installationId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{installationId}', encodePath(installationId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'appInstallation',
            models: {
                appInstallation: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        appId: '',
                        teamId: '',
                        scopes: [],
                        authorizationDetails: [],
                        createdById: '',
                        createdByName: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update an app installation on a team. Only team members with the owner role can update installations. The installation's granted scopes are refreshed to the scopes the app currently requests; previously issued installation access tokens are revoked.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.installationId - Installation unique ID.
     * @param {string | null} params.authorizationDetails - Authorization details granted to the installation as a JSON array of objects, each with a `type` and app-defined fields. Omit to keep the current value.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     */
    updateInstallation(params: {
        teamId: string;
        installationId: string;
        authorizationDetails?: string | null;
    }): Promise<Models.AppInstallation>;
    /**
     * Update an app installation on a team. Only team members with the owner role can update installations. The installation's granted scopes are refreshed to the scopes the app currently requests; previously issued installation access tokens are revoked.
     *
     * @param {string} teamId - Team ID.
     * @param {string} installationId - Installation unique ID.
     * @param {string | null} authorizationDetails - Authorization details granted to the installation as a JSON array of objects, each with a `type` and app-defined fields. Omit to keep the current value.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateInstallation(
        teamId: string,
        installationId: string,
        authorizationDetails?: string | null,
    ): Promise<Models.AppInstallation>;
    updateInstallation(
        paramsOrFirst:
            | {
                  teamId: string;
                  installationId: string;
                  authorizationDetails?: string | null;
              }
            | string,
        ...rest: [string?, (string | null)?]
    ): Promise<Models.AppInstallation> {
        let params: {
            teamId: string;
            installationId: string;
            authorizationDetails?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                installationId: string;
                authorizationDetails?: string | null;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                installationId: rest[0] as string,
                authorizationDetails: rest[1] as string | null,
            };
        }

        const teamId = params.teamId;
        const installationId = params.installationId;
        const authorizationDetails = params.authorizationDetails;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof installationId === 'undefined' || installationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "installationId"',
            );
        }
        const apiPath = '/teams/{teamId}/installations/{installationId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{installationId}', encodePath(installationId));
        const apiPayload: Payload = {};
        if (typeof authorizationDetails !== 'undefined') {
            apiPayload['authorizationDetails'] = authorizationDetails;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('put', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'appInstallation',
            models: {
                appInstallation: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        appId: '',
                        teamId: '',
                        scopes: [],
                        authorizationDetails: [],
                        createdById: '',
                        createdByName: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Uninstall an app from a team by its installation ID. Only team members with the owner role can remove installations. Previously issued installation access tokens are revoked.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.installationId - Installation unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteInstallation(params: {
        teamId: string;
        installationId: string;
    }): Promise<{}>;
    /**
     * Uninstall an app from a team by its installation ID. Only team members with the owner role can remove installations. Previously issued installation access tokens are revoked.
     *
     * @param {string} teamId - Team ID.
     * @param {string} installationId - Installation unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteInstallation(teamId: string, installationId: string): Promise<{}>;
    deleteInstallation(
        paramsOrFirst: { teamId: string; installationId: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { teamId: string; installationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                installationId: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                installationId: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const installationId = params.installationId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof installationId === 'undefined' || installationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "installationId"',
            );
        }
        const apiPath = '/teams/{teamId}/installations/{installationId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{installationId}', encodePath(installationId));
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
     * Use this endpoint to list a team's members using the team's ID. All team members have read access to this endpoint. Hide sensitive attributes from the response by toggling membership privacy in the Console.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: userId, teamId, invited, joined, confirm, roles
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MembershipList>}
     */
    listMemberships(params: {
        teamId: string;
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.MembershipList>;
    /**
     * Use this endpoint to list a team's members using the team's ID. All team members have read access to this endpoint. Hide sensitive attributes from the response by toggling membership privacy in the Console.
     *
     * @param {string} teamId - Team ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: userId, teamId, invited, joined, confirm, roles
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MembershipList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listMemberships(
        teamId: string,
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.MembershipList>;
    listMemberships(
        paramsOrFirst:
            | {
                  teamId: string;
                  queries?: string[];
                  search?: string;
                  total?: boolean;
              }
            | string,
        ...rest: [string[]?, string?, boolean?]
    ): Promise<Models.MembershipList> {
        let params: {
            teamId: string;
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
                teamId: string;
                queries?: string[];
                search?: string;
                total?: boolean;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                queries: rest[0] as string[],
                search: rest[1] as string,
                total: rest[2] as boolean,
            };
        }

        const teamId = params.teamId;
        const queries = params.queries;
        const search = params.search;
        const total = params.total;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        const apiPath = '/teams/{teamId}/memberships'.replace(
            '{teamId}',
            encodePath(teamId),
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
            root: 'membershipList',
            models: {
                membershipList: {
                    defaults: {
                        total: 0,
                        memberships: [],
                    },
                    properties: {
                        memberships: {
                            items: 'membership',
                        },
                    },
                },
                membership: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        userId: '',
                        userName: '',
                        userEmail: '',
                        userPhone: '',
                        teamId: '',
                        teamName: '',
                        invited: '',
                        joined: '',
                        confirm: false,
                        mfa: false,
                        userAccessedAt: '',
                        roles: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Invite a new member to join your team. Provide an ID for existing users, or invite unregistered users using an email or phone number. If initiated from a Client SDK, Appwrite will send an email or sms with a link to join the team to the invited user, and an account will be created for them if one doesn't exist. If initiated from a Server SDK, the new member will be added automatically to the team.
     *
     * You only need to provide one of a user ID, email, or phone number. Appwrite will prioritize accepting the user ID > email > phone number if you provide more than one of these parameters.
     *
     * Use the `url` parameter to redirect the user from the invitation email to your app. After the user is redirected, use the [Update Team Membership Status](https://appwrite.io/docs/references/cloud/client-web/teams#updateMembershipStatus) endpoint to allow the user to accept the invitation to the team.
     *
     * Please note that to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md) Appwrite will accept the only redirect URLs under the domains you have added as a platform on the Appwrite Console.
     *
     *
     * @param {string} params.teamId - Team ID.
     * @param {string[]} params.roles - Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @param {string} params.email - Email of the new team member.
     * @param {string} params.userId - ID of the user to be added to a team.
     * @param {string} params.phone - Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} params.url - URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.
     * @param {string} params.name - Name of the new team member. Max length: 128 chars.
     * @param {string} params.membershipId - Membership ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     */
    createMembership(params: {
        teamId: string;
        roles: string[];
        email?: string;
        userId?: string;
        phone?: string;
        url?: string;
        name?: string;
        membershipId?: string;
    }): Promise<Models.Membership>;
    /**
     * Invite a new member to join your team. Provide an ID for existing users, or invite unregistered users using an email or phone number. If initiated from a Client SDK, Appwrite will send an email or sms with a link to join the team to the invited user, and an account will be created for them if one doesn't exist. If initiated from a Server SDK, the new member will be added automatically to the team.
     *
     * You only need to provide one of a user ID, email, or phone number. Appwrite will prioritize accepting the user ID > email > phone number if you provide more than one of these parameters.
     *
     * Use the `url` parameter to redirect the user from the invitation email to your app. After the user is redirected, use the [Update Team Membership Status](https://appwrite.io/docs/references/cloud/client-web/teams#updateMembershipStatus) endpoint to allow the user to accept the invitation to the team.
     *
     * Please note that to avoid a [Redirect Attack](https://github.com/OWASP/CheatSheetSeries/blob/master/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.md) Appwrite will accept the only redirect URLs under the domains you have added as a platform on the Appwrite Console.
     *
     *
     * @param {string} teamId - Team ID.
     * @param {string[]} roles - Array of strings. Use this param to set the user roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @param {string} email - Email of the new team member.
     * @param {string} userId - ID of the user to be added to a team.
     * @param {string} phone - Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} url - URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied. Only URLs from hostnames in your project platform list are allowed. This requirement helps to prevent an [open redirect](https://cheatsheetseries.owasp.org/cheatsheets/Unvalidated_Redirects_and_Forwards_Cheat_Sheet.html) attack against your project API.
     * @param {string} name - Name of the new team member. Max length: 128 chars.
     * @param {string} membershipId - Membership ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createMembership(
        teamId: string,
        roles: string[],
        email?: string,
        userId?: string,
        phone?: string,
        url?: string,
        name?: string,
        membershipId?: string,
    ): Promise<Models.Membership>;
    createMembership(
        paramsOrFirst:
            | {
                  teamId: string;
                  roles: string[];
                  email?: string;
                  userId?: string;
                  phone?: string;
                  url?: string;
                  name?: string;
                  membershipId?: string;
              }
            | string,
        ...rest: [
            string[]?,
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
        ]
    ): Promise<Models.Membership> {
        let params: {
            teamId: string;
            roles: string[];
            email?: string;
            userId?: string;
            phone?: string;
            url?: string;
            name?: string;
            membershipId?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                roles: string[];
                email?: string;
                userId?: string;
                phone?: string;
                url?: string;
                name?: string;
                membershipId?: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                roles: rest[0] as string[],
                email: rest[1] as string,
                userId: rest[2] as string,
                phone: rest[3] as string,
                url: rest[4] as string,
                name: rest[5] as string,
                membershipId: rest[6] as string,
            };
        }

        const teamId = params.teamId;
        const roles = params.roles;
        const email = params.email;
        const userId = params.userId;
        const phone = params.phone;
        const url = params.url;
        const name = params.name;
        const membershipId = params.membershipId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof roles === 'undefined') {
            throw new AppwriteException('Missing required parameter: "roles"');
        }
        const apiPath = '/teams/{teamId}/memberships'.replace(
            '{teamId}',
            encodePath(teamId),
        );
        const apiPayload: Payload = {};
        if (typeof email !== 'undefined') {
            apiPayload['email'] = email;
        }
        if (typeof userId !== 'undefined') {
            apiPayload['userId'] = userId;
        }
        if (typeof phone !== 'undefined') {
            apiPayload['phone'] = phone;
        }
        if (typeof roles !== 'undefined') {
            apiPayload['roles'] = roles;
        }
        if (typeof url !== 'undefined') {
            apiPayload['url'] = url;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof membershipId !== 'undefined') {
            apiPayload['membershipId'] = membershipId;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'membership',
            models: {
                membership: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        userId: '',
                        userName: '',
                        userEmail: '',
                        userPhone: '',
                        teamId: '',
                        teamName: '',
                        invited: '',
                        joined: '',
                        confirm: false,
                        mfa: false,
                        userAccessedAt: '',
                        roles: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a team member by the membership unique id. All team members have read access for this resource. Hide sensitive attributes from the response by toggling membership privacy in the Console.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.membershipId - Membership ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     */
    getMembership(params: {
        teamId: string;
        membershipId: string;
    }): Promise<Models.Membership>;
    /**
     * Get a team member by the membership unique id. All team members have read access for this resource. Hide sensitive attributes from the response by toggling membership privacy in the Console.
     *
     * @param {string} teamId - Team ID.
     * @param {string} membershipId - Membership ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getMembership(
        teamId: string,
        membershipId: string,
    ): Promise<Models.Membership>;
    getMembership(
        paramsOrFirst: { teamId: string; membershipId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Membership> {
        let params: { teamId: string; membershipId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                membershipId: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                membershipId: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const membershipId = params.membershipId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof membershipId === 'undefined' || membershipId === '') {
            throw new AppwriteException(
                'Missing required parameter: "membershipId"',
            );
        }
        const apiPath = '/teams/{teamId}/memberships/{membershipId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{membershipId}', encodePath(membershipId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'membership',
            models: {
                membership: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        userId: '',
                        userName: '',
                        userEmail: '',
                        userPhone: '',
                        teamId: '',
                        teamName: '',
                        invited: '',
                        joined: '',
                        confirm: false,
                        mfa: false,
                        userAccessedAt: '',
                        roles: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Modify the roles of a team member. Only team members with the owner role have access to this endpoint. Learn more about [roles and permissions](https://appwrite.io/docs/permissions).
     *
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.membershipId - Membership ID.
     * @param {string[]} params.roles - An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     */
    updateMembership(params: {
        teamId: string;
        membershipId: string;
        roles: string[];
    }): Promise<Models.Membership>;
    /**
     * Modify the roles of a team member. Only team members with the owner role have access to this endpoint. Learn more about [roles and permissions](https://appwrite.io/docs/permissions).
     *
     *
     * @param {string} teamId - Team ID.
     * @param {string} membershipId - Membership ID.
     * @param {string[]} roles - An array of strings. Use this param to set the user's roles in the team. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateMembership(
        teamId: string,
        membershipId: string,
        roles: string[],
    ): Promise<Models.Membership>;
    updateMembership(
        paramsOrFirst:
            { teamId: string; membershipId: string; roles: string[] } | string,
        ...rest: [string?, string[]?]
    ): Promise<Models.Membership> {
        let params: { teamId: string; membershipId: string; roles: string[] };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                membershipId: string;
                roles: string[];
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                membershipId: rest[0] as string,
                roles: rest[1] as string[],
            };
        }

        const teamId = params.teamId;
        const membershipId = params.membershipId;
        const roles = params.roles;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof membershipId === 'undefined' || membershipId === '') {
            throw new AppwriteException(
                'Missing required parameter: "membershipId"',
            );
        }
        if (typeof roles === 'undefined') {
            throw new AppwriteException('Missing required parameter: "roles"');
        }
        const apiPath = '/teams/{teamId}/memberships/{membershipId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{membershipId}', encodePath(membershipId));
        const apiPayload: Payload = {};
        if (typeof roles !== 'undefined') {
            apiPayload['roles'] = roles;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'membership',
            models: {
                membership: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        userId: '',
                        userName: '',
                        userEmail: '',
                        userPhone: '',
                        teamId: '',
                        teamName: '',
                        invited: '',
                        joined: '',
                        confirm: false,
                        mfa: false,
                        userAccessedAt: '',
                        roles: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * This endpoint allows a user to leave a team or for a team owner to delete the membership of any other team member. You can also use this endpoint to delete a user membership even if it is not accepted.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.membershipId - Membership ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteMembership(params: {
        teamId: string;
        membershipId: string;
    }): Promise<{}>;
    /**
     * This endpoint allows a user to leave a team or for a team owner to delete the membership of any other team member. You can also use this endpoint to delete a user membership even if it is not accepted.
     *
     * @param {string} teamId - Team ID.
     * @param {string} membershipId - Membership ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteMembership(teamId: string, membershipId: string): Promise<{}>;
    deleteMembership(
        paramsOrFirst: { teamId: string; membershipId: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { teamId: string; membershipId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                membershipId: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                membershipId: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const membershipId = params.membershipId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof membershipId === 'undefined' || membershipId === '') {
            throw new AppwriteException(
                'Missing required parameter: "membershipId"',
            );
        }
        const apiPath = '/teams/{teamId}/memberships/{membershipId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{membershipId}', encodePath(membershipId));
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
     * Use this endpoint to allow a user to accept an invitation to join a team after being redirected back to your app from the invitation email received by the user.
     *
     * If the request is successful, a session for the user is automatically created.
     *
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.membershipId - Membership ID.
     * @param {string} params.userId - User ID.
     * @param {string} params.secret - Secret key.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     */
    updateMembershipStatus(params: {
        teamId: string;
        membershipId: string;
        userId: string;
        secret: string;
    }): Promise<Models.Membership>;
    /**
     * Use this endpoint to allow a user to accept an invitation to join a team after being redirected back to your app from the invitation email received by the user.
     *
     * If the request is successful, a session for the user is automatically created.
     *
     *
     * @param {string} teamId - Team ID.
     * @param {string} membershipId - Membership ID.
     * @param {string} userId - User ID.
     * @param {string} secret - Secret key.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateMembershipStatus(
        teamId: string,
        membershipId: string,
        userId: string,
        secret: string,
    ): Promise<Models.Membership>;
    updateMembershipStatus(
        paramsOrFirst:
            | {
                  teamId: string;
                  membershipId: string;
                  userId: string;
                  secret: string;
              }
            | string,
        ...rest: [string?, string?, string?]
    ): Promise<Models.Membership> {
        let params: {
            teamId: string;
            membershipId: string;
            userId: string;
            secret: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                membershipId: string;
                userId: string;
                secret: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                membershipId: rest[0] as string,
                userId: rest[1] as string,
                secret: rest[2] as string,
            };
        }

        const teamId = params.teamId;
        const membershipId = params.membershipId;
        const userId = params.userId;
        const secret = params.secret;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof membershipId === 'undefined' || membershipId === '') {
            throw new AppwriteException(
                'Missing required parameter: "membershipId"',
            );
        }
        if (typeof userId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "userId"');
        }
        if (typeof secret === 'undefined') {
            throw new AppwriteException('Missing required parameter: "secret"');
        }
        const apiPath = '/teams/{teamId}/memberships/{membershipId}/status'
            .replace('{teamId}', encodePath(teamId))
            .replace('{membershipId}', encodePath(membershipId));
        const apiPayload: Payload = {};
        if (typeof userId !== 'undefined') {
            apiPayload['userId'] = userId;
        }
        if (typeof secret !== 'undefined') {
            apiPayload['secret'] = secret;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'membership',
            models: {
                membership: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        userId: '',
                        userName: '',
                        userEmail: '',
                        userPhone: '',
                        teamId: '',
                        teamName: '',
                        invited: '',
                        joined: '',
                        confirm: false,
                        mfa: false,
                        userAccessedAt: '',
                        roles: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get the team's shared preferences by its unique ID. If a preference doesn't need to be shared by all team members, prefer storing them in [user preferences](https://appwrite.io/docs/references/cloud/client-web/account#getPrefs).
     *
     * @param {string} params.teamId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<Preferences>}
     */
    getPrefs<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: { teamId: string }): Promise<Preferences>;
    /**
     * Get the team's shared preferences by its unique ID. If a preference doesn't need to be shared by all team members, prefer storing them in [user preferences](https://appwrite.io/docs/references/cloud/client-web/account#getPrefs).
     *
     * @param {string} teamId - Team ID.
     * @throws {AppwriteException}
     * @returns {Promise<Preferences>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getPrefs<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(teamId: string): Promise<Preferences>;
    getPrefs<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(paramsOrFirst: { teamId: string } | string): Promise<Preferences> {
        let params: { teamId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { teamId: string };
        } else {
            params = {
                teamId: paramsOrFirst as string,
            };
        }

        const teamId = params.teamId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        const apiPath = '/teams/{teamId}/prefs'.replace(
            '{teamId}',
            encodePath(teamId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        return this.client.call('get', uri, apiHeaders, apiPayload);
    }

    /**
     * Update the team's preferences by its unique ID. The object you pass is stored as is and replaces any previous value. The maximum allowed prefs size is 64kB and throws an error if exceeded.
     *
     * @param {string} params.teamId - Team ID.
     * @param {object} params.prefs - Prefs key-value JSON object.
     * @throws {AppwriteException}
     * @returns {Promise<Preferences>}
     */
    updatePrefs<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: { teamId: string; prefs: object }): Promise<Preferences>;
    /**
     * Update the team's preferences by its unique ID. The object you pass is stored as is and replaces any previous value. The maximum allowed prefs size is 64kB and throws an error if exceeded.
     *
     * @param {string} teamId - Team ID.
     * @param {object} prefs - Prefs key-value JSON object.
     * @throws {AppwriteException}
     * @returns {Promise<Preferences>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updatePrefs<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(teamId: string, prefs: object): Promise<Preferences>;
    updatePrefs<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { teamId: string; prefs: object } | string,
        ...rest: [object?]
    ): Promise<Preferences> {
        let params: { teamId: string; prefs: object };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { teamId: string; prefs: object };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                prefs: rest[0] as object,
            };
        }

        const teamId = params.teamId;
        const prefs = params.prefs;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof prefs === 'undefined') {
            throw new AppwriteException('Missing required parameter: "prefs"');
        }
        const apiPath = '/teams/{teamId}/prefs'.replace(
            '{teamId}',
            encodePath(teamId),
        );
        const apiPayload: Payload = {};
        if (typeof prefs !== 'undefined') {
            apiPayload['prefs'] = prefs;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('put', uri, apiHeaders, apiPayload);
    }

    /**
     * List the domains a team claimed for single sign-on, with their verification status and the TXT record that proves each one.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: domain, status
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoDomainList>}
     */
    listSSODomains(params: {
        teamId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.SsoDomainList>;
    /**
     * List the domains a team claimed for single sign-on, with their verification status and the TXT record that proves each one.
     *
     * @param {string} teamId - Team ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: domain, status
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoDomainList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listSSODomains(
        teamId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.SsoDomainList>;
    listSSODomains(
        paramsOrFirst:
            { teamId: string; queries?: string[]; total?: boolean } | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.SsoDomainList> {
        let params: { teamId: string; queries?: string[]; total?: boolean };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const teamId = params.teamId;
        const queries = params.queries;
        const total = params.total;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        const apiPath = '/teams/{teamId}/sso/domains'.replace(
            '{teamId}',
            encodePath(teamId),
        );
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
            root: 'ssoDomainList',
            models: {
                ssoDomainList: {
                    defaults: {
                        total: 0,
                        domains: [],
                    },
                    properties: {
                        domains: {
                            items: 'ssoDomain',
                        },
                    },
                },
                ssoDomain: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        teamId: '',
                        domain: '',
                        status: 'unverified',
                        recordName: '',
                        recordValue: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Claim a domain for the team's single sign-on. Prove the team owns it by adding the TXT record the response names (`recordName` holding `recordValue`), then verify it with `updateSSODomainStatus`. The team's identity providers sign in only emails on its verified domains.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.domain - Domain, for example `example.com`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoDomain>}
     */
    createSSODomain(params: {
        teamId: string;
        domain: string;
    }): Promise<Models.SsoDomain>;
    /**
     * Claim a domain for the team's single sign-on. Prove the team owns it by adding the TXT record the response names (`recordName` holding `recordValue`), then verify it with `updateSSODomainStatus`. The team's identity providers sign in only emails on its verified domains.
     *
     * @param {string} teamId - Team ID.
     * @param {string} domain - Domain, for example `example.com`.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoDomain>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createSSODomain(teamId: string, domain: string): Promise<Models.SsoDomain>;
    createSSODomain(
        paramsOrFirst: { teamId: string; domain: string } | string,
        ...rest: [string?]
    ): Promise<Models.SsoDomain> {
        let params: { teamId: string; domain: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                domain: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                domain: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const domain = params.domain;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof domain === 'undefined') {
            throw new AppwriteException('Missing required parameter: "domain"');
        }
        const apiPath = '/teams/{teamId}/sso/domains'.replace(
            '{teamId}',
            encodePath(teamId),
        );
        const apiPayload: Payload = {};
        if (typeof domain !== 'undefined') {
            apiPayload['domain'] = domain;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'ssoDomain',
            models: {
                ssoDomain: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        teamId: '',
                        domain: '',
                        status: 'unverified',
                        recordName: '',
                        recordValue: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get one of a team's SSO domains, with its verification status and the TXT record that proves it.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.domainId - Domain ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoDomain>}
     */
    getSSODomain(params: {
        teamId: string;
        domainId: string;
    }): Promise<Models.SsoDomain>;
    /**
     * Get one of a team's SSO domains, with its verification status and the TXT record that proves it.
     *
     * @param {string} teamId - Team ID.
     * @param {string} domainId - Domain ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoDomain>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getSSODomain(teamId: string, domainId: string): Promise<Models.SsoDomain>;
    getSSODomain(
        paramsOrFirst: { teamId: string; domainId: string } | string,
        ...rest: [string?]
    ): Promise<Models.SsoDomain> {
        let params: { teamId: string; domainId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                domainId: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                domainId: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const domainId = params.domainId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof domainId === 'undefined' || domainId === '') {
            throw new AppwriteException(
                'Missing required parameter: "domainId"',
            );
        }
        const apiPath = '/teams/{teamId}/sso/domains/{domainId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{domainId}', encodePath(domainId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'ssoDomain',
            models: {
                ssoDomain: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        teamId: '',
                        domain: '',
                        status: 'unverified',
                        recordName: '',
                        recordValue: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Release one of a team's SSO domains. The team's identity providers stop signing in emails on it; people who already joined stay members.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.domainId - Domain ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteSSODomain(params: { teamId: string; domainId: string }): Promise<{}>;
    /**
     * Release one of a team's SSO domains. The team's identity providers stop signing in emails on it; people who already joined stay members.
     *
     * @param {string} teamId - Team ID.
     * @param {string} domainId - Domain ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteSSODomain(teamId: string, domainId: string): Promise<{}>;
    deleteSSODomain(
        paramsOrFirst: { teamId: string; domainId: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { teamId: string; domainId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                domainId: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                domainId: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const domainId = params.domainId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof domainId === 'undefined' || domainId === '') {
            throw new AppwriteException(
                'Missing required parameter: "domainId"',
            );
        }
        const apiPath = '/teams/{teamId}/sso/domains/{domainId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{domainId}', encodePath(domainId));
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
     * Verify a team's SSO domain: checks the TXT record the domain names (`recordName` holding `recordValue`), and marks the domain verified when it is there.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.domainId - Domain ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoDomain>}
     */
    updateSSODomainStatus(params: {
        teamId: string;
        domainId: string;
    }): Promise<Models.SsoDomain>;
    /**
     * Verify a team's SSO domain: checks the TXT record the domain names (`recordName` holding `recordValue`), and marks the domain verified when it is there.
     *
     * @param {string} teamId - Team ID.
     * @param {string} domainId - Domain ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoDomain>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateSSODomainStatus(
        teamId: string,
        domainId: string,
    ): Promise<Models.SsoDomain>;
    updateSSODomainStatus(
        paramsOrFirst: { teamId: string; domainId: string } | string,
        ...rest: [string?]
    ): Promise<Models.SsoDomain> {
        let params: { teamId: string; domainId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                domainId: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                domainId: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const domainId = params.domainId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof domainId === 'undefined' || domainId === '') {
            throw new AppwriteException(
                'Missing required parameter: "domainId"',
            );
        }
        const apiPath = '/teams/{teamId}/sso/domains/{domainId}/status'
            .replace('{teamId}', encodePath(teamId))
            .replace('{domainId}', encodePath(domainId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'ssoDomain',
            models: {
                ssoDomain: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        teamId: '',
                        domain: '',
                        status: 'unverified',
                        recordName: '',
                        recordValue: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * List the team's identity providers for single sign-on. Client secrets are never returned.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, type, enabled
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoProviderList>}
     */
    listSSOProviders(params: {
        teamId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.SsoProviderList>;
    /**
     * List the team's identity providers for single sign-on. Client secrets are never returned.
     *
     * @param {string} teamId - Team ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, type, enabled
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoProviderList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listSSOProviders(
        teamId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.SsoProviderList>;
    listSSOProviders(
        paramsOrFirst:
            { teamId: string; queries?: string[]; total?: boolean } | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.SsoProviderList> {
        let params: { teamId: string; queries?: string[]; total?: boolean };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const teamId = params.teamId;
        const queries = params.queries;
        const total = params.total;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        const apiPath = '/teams/{teamId}/sso/providers'.replace(
            '{teamId}',
            encodePath(teamId),
        );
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
            root: 'ssoProviderList',
            models: {
                ssoProviderList: {
                    defaults: {
                        total: 0,
                        providers: [],
                    },
                    properties: {
                        providers: {
                            items: 'ssoProvider',
                        },
                    },
                },
                ssoProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        teamId: '',
                        type: 'oidc',
                        name: '',
                        roles: [],
                        enabled: false,
                        oidcClientId: '',
                        oidcClientSecretSet: false,
                        oidcWellKnownURL: '',
                        oidcAuthorizationURL: '',
                        oidcTokenURL: '',
                        oidcUserInfoURL: '',
                        samlMetadataURL: '',
                        samlEntityId: '',
                        samlSSOURL: '',
                        samlCertificate: '',
                        samlSPEntityId: '',
                        samlACSURL: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Connect an OpenID Connect identity provider to the team for single sign-on. People with an email on one of the team's verified SSO domains sign in through it and join the team with its roles. Pass the discovery URL; the authorization, token and user info URLs override what it publishes. Only team owners can connect identity providers.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.name - Name people see when they choose how to sign in, for example `Okta`.
     * @param {string[]} params.roles - Roles people get when they join the team through this identity provider, for example `["developer"]`. At least one is required.
     * @param {string} params.clientId - Client ID of the application registered at the identity provider.
     * @param {string} params.clientSecret - Client secret of that application.
     * @param {string} params.wellKnownURL - OpenID Connect discovery URL, for example `https://example.okta.com/.well-known/openid-configuration`.
     * @param {string} params.authorizationURL - Authorization endpoint. Required without a discovery URL.
     * @param {string} params.tokenURL - Token endpoint. Required without a discovery URL.
     * @param {string} params.userInfoURL - User info endpoint. Required without a discovery URL.
     * @param {boolean} params.enabled - Whether people can sign in through the identity provider.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoProvider>}
     */
    createOidcSsoProvider(params: {
        teamId: string;
        name: string;
        roles: string[];
        clientId: string;
        clientSecret: string;
        wellKnownURL?: string;
        authorizationURL?: string;
        tokenURL?: string;
        userInfoURL?: string;
        enabled?: boolean;
    }): Promise<Models.SsoProvider>;
    /**
     * Connect an OpenID Connect identity provider to the team for single sign-on. People with an email on one of the team's verified SSO domains sign in through it and join the team with its roles. Pass the discovery URL; the authorization, token and user info URLs override what it publishes. Only team owners can connect identity providers.
     *
     * @param {string} teamId - Team ID.
     * @param {string} name - Name people see when they choose how to sign in, for example `Okta`.
     * @param {string[]} roles - Roles people get when they join the team through this identity provider, for example `["developer"]`. At least one is required.
     * @param {string} clientId - Client ID of the application registered at the identity provider.
     * @param {string} clientSecret - Client secret of that application.
     * @param {string} wellKnownURL - OpenID Connect discovery URL, for example `https://example.okta.com/.well-known/openid-configuration`.
     * @param {string} authorizationURL - Authorization endpoint. Required without a discovery URL.
     * @param {string} tokenURL - Token endpoint. Required without a discovery URL.
     * @param {string} userInfoURL - User info endpoint. Required without a discovery URL.
     * @param {boolean} enabled - Whether people can sign in through the identity provider.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createOidcSsoProvider(
        teamId: string,
        name: string,
        roles: string[],
        clientId: string,
        clientSecret: string,
        wellKnownURL?: string,
        authorizationURL?: string,
        tokenURL?: string,
        userInfoURL?: string,
        enabled?: boolean,
    ): Promise<Models.SsoProvider>;
    createOidcSsoProvider(
        paramsOrFirst:
            | {
                  teamId: string;
                  name: string;
                  roles: string[];
                  clientId: string;
                  clientSecret: string;
                  wellKnownURL?: string;
                  authorizationURL?: string;
                  tokenURL?: string;
                  userInfoURL?: string;
                  enabled?: boolean;
              }
            | string,
        ...rest: [
            string?,
            string[]?,
            string?,
            string?,
            string?,
            string?,
            string?,
            string?,
            boolean?,
        ]
    ): Promise<Models.SsoProvider> {
        let params: {
            teamId: string;
            name: string;
            roles: string[];
            clientId: string;
            clientSecret: string;
            wellKnownURL?: string;
            authorizationURL?: string;
            tokenURL?: string;
            userInfoURL?: string;
            enabled?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                name: string;
                roles: string[];
                clientId: string;
                clientSecret: string;
                wellKnownURL?: string;
                authorizationURL?: string;
                tokenURL?: string;
                userInfoURL?: string;
                enabled?: boolean;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                name: rest[0] as string,
                roles: rest[1] as string[],
                clientId: rest[2] as string,
                clientSecret: rest[3] as string,
                wellKnownURL: rest[4] as string,
                authorizationURL: rest[5] as string,
                tokenURL: rest[6] as string,
                userInfoURL: rest[7] as string,
                enabled: rest[8] as boolean,
            };
        }

        const teamId = params.teamId;
        const name = params.name;
        const roles = params.roles;
        const clientId = params.clientId;
        const clientSecret = params.clientSecret;
        const wellKnownURL = params.wellKnownURL;
        const authorizationURL = params.authorizationURL;
        const tokenURL = params.tokenURL;
        const userInfoURL = params.userInfoURL;
        const enabled = params.enabled;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof roles === 'undefined') {
            throw new AppwriteException('Missing required parameter: "roles"');
        }
        if (typeof clientId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "clientId"',
            );
        }
        if (typeof clientSecret === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "clientSecret"',
            );
        }
        const apiPath = '/teams/{teamId}/sso/providers/oidc'.replace(
            '{teamId}',
            encodePath(teamId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof roles !== 'undefined') {
            apiPayload['roles'] = roles;
        }
        if (typeof clientId !== 'undefined') {
            apiPayload['clientId'] = clientId;
        }
        if (typeof clientSecret !== 'undefined') {
            apiPayload['clientSecret'] = clientSecret;
        }
        if (typeof wellKnownURL !== 'undefined') {
            apiPayload['wellKnownURL'] = wellKnownURL;
        }
        if (typeof authorizationURL !== 'undefined') {
            apiPayload['authorizationURL'] = authorizationURL;
        }
        if (typeof tokenURL !== 'undefined') {
            apiPayload['tokenURL'] = tokenURL;
        }
        if (typeof userInfoURL !== 'undefined') {
            apiPayload['userInfoURL'] = userInfoURL;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'ssoProvider',
            models: {
                ssoProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        teamId: '',
                        type: 'oidc',
                        name: '',
                        roles: [],
                        enabled: false,
                        oidcClientId: '',
                        oidcClientSecretSet: false,
                        oidcWellKnownURL: '',
                        oidcAuthorizationURL: '',
                        oidcTokenURL: '',
                        oidcUserInfoURL: '',
                        samlMetadataURL: '',
                        samlEntityId: '',
                        samlSSOURL: '',
                        samlCertificate: '',
                        samlSPEntityId: '',
                        samlACSURL: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update one of the team's OpenID Connect identity providers. Omit the client secret to keep the stored one. Only team owners can change identity providers.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.providerId - Identity provider ID.
     * @param {string} params.name - Name people see when they choose how to sign in.
     * @param {string[]} params.roles - Roles people get when they join the team through this identity provider. At least one is required.
     * @param {string} params.clientId - Client ID of the application registered at the identity provider.
     * @param {string | null} params.clientSecret - Client secret of that application. Omit to keep the stored one.
     * @param {string} params.wellKnownURL - OpenID Connect discovery URL.
     * @param {string} params.authorizationURL - Authorization endpoint. Required without a discovery URL.
     * @param {string} params.tokenURL - Token endpoint. Required without a discovery URL.
     * @param {string} params.userInfoURL - User info endpoint. Required without a discovery URL.
     * @param {boolean} params.enabled - Whether people can sign in through the identity provider.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoProvider>}
     */
    updateOidcSsoProvider(params: {
        teamId: string;
        providerId: string;
        name: string;
        roles: string[];
        clientId: string;
        clientSecret?: string | null;
        wellKnownURL?: string;
        authorizationURL?: string;
        tokenURL?: string;
        userInfoURL?: string;
        enabled?: boolean;
    }): Promise<Models.SsoProvider>;
    /**
     * Update one of the team's OpenID Connect identity providers. Omit the client secret to keep the stored one. Only team owners can change identity providers.
     *
     * @param {string} teamId - Team ID.
     * @param {string} providerId - Identity provider ID.
     * @param {string} name - Name people see when they choose how to sign in.
     * @param {string[]} roles - Roles people get when they join the team through this identity provider. At least one is required.
     * @param {string} clientId - Client ID of the application registered at the identity provider.
     * @param {string | null} clientSecret - Client secret of that application. Omit to keep the stored one.
     * @param {string} wellKnownURL - OpenID Connect discovery URL.
     * @param {string} authorizationURL - Authorization endpoint. Required without a discovery URL.
     * @param {string} tokenURL - Token endpoint. Required without a discovery URL.
     * @param {string} userInfoURL - User info endpoint. Required without a discovery URL.
     * @param {boolean} enabled - Whether people can sign in through the identity provider.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateOidcSsoProvider(
        teamId: string,
        providerId: string,
        name: string,
        roles: string[],
        clientId: string,
        clientSecret?: string | null,
        wellKnownURL?: string,
        authorizationURL?: string,
        tokenURL?: string,
        userInfoURL?: string,
        enabled?: boolean,
    ): Promise<Models.SsoProvider>;
    updateOidcSsoProvider(
        paramsOrFirst:
            | {
                  teamId: string;
                  providerId: string;
                  name: string;
                  roles: string[];
                  clientId: string;
                  clientSecret?: string | null;
                  wellKnownURL?: string;
                  authorizationURL?: string;
                  tokenURL?: string;
                  userInfoURL?: string;
                  enabled?: boolean;
              }
            | string,
        ...rest: [
            string?,
            string?,
            string[]?,
            string?,
            (string | null)?,
            string?,
            string?,
            string?,
            string?,
            boolean?,
        ]
    ): Promise<Models.SsoProvider> {
        let params: {
            teamId: string;
            providerId: string;
            name: string;
            roles: string[];
            clientId: string;
            clientSecret?: string | null;
            wellKnownURL?: string;
            authorizationURL?: string;
            tokenURL?: string;
            userInfoURL?: string;
            enabled?: boolean;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                providerId: string;
                name: string;
                roles: string[];
                clientId: string;
                clientSecret?: string | null;
                wellKnownURL?: string;
                authorizationURL?: string;
                tokenURL?: string;
                userInfoURL?: string;
                enabled?: boolean;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                providerId: rest[0] as string,
                name: rest[1] as string,
                roles: rest[2] as string[],
                clientId: rest[3] as string,
                clientSecret: rest[4] as string | null,
                wellKnownURL: rest[5] as string,
                authorizationURL: rest[6] as string,
                tokenURL: rest[7] as string,
                userInfoURL: rest[8] as string,
                enabled: rest[9] as boolean,
            };
        }

        const teamId = params.teamId;
        const providerId = params.providerId;
        const name = params.name;
        const roles = params.roles;
        const clientId = params.clientId;
        const clientSecret = params.clientSecret;
        const wellKnownURL = params.wellKnownURL;
        const authorizationURL = params.authorizationURL;
        const tokenURL = params.tokenURL;
        const userInfoURL = params.userInfoURL;
        const enabled = params.enabled;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof roles === 'undefined') {
            throw new AppwriteException('Missing required parameter: "roles"');
        }
        if (typeof clientId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "clientId"',
            );
        }
        const apiPath = '/teams/{teamId}/sso/providers/oidc/{providerId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{providerId}', encodePath(providerId));
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof roles !== 'undefined') {
            apiPayload['roles'] = roles;
        }
        if (typeof clientId !== 'undefined') {
            apiPayload['clientId'] = clientId;
        }
        if (typeof clientSecret !== 'undefined') {
            apiPayload['clientSecret'] = clientSecret;
        }
        if (typeof wellKnownURL !== 'undefined') {
            apiPayload['wellKnownURL'] = wellKnownURL;
        }
        if (typeof authorizationURL !== 'undefined') {
            apiPayload['authorizationURL'] = authorizationURL;
        }
        if (typeof tokenURL !== 'undefined') {
            apiPayload['tokenURL'] = tokenURL;
        }
        if (typeof userInfoURL !== 'undefined') {
            apiPayload['userInfoURL'] = userInfoURL;
        }
        if (typeof enabled !== 'undefined') {
            apiPayload['enabled'] = enabled;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('put', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'ssoProvider',
            models: {
                ssoProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        teamId: '',
                        type: 'oidc',
                        name: '',
                        roles: [],
                        enabled: false,
                        oidcClientId: '',
                        oidcClientSecretSet: false,
                        oidcWellKnownURL: '',
                        oidcAuthorizationURL: '',
                        oidcTokenURL: '',
                        oidcUserInfoURL: '',
                        samlMetadataURL: '',
                        samlEntityId: '',
                        samlSSOURL: '',
                        samlCertificate: '',
                        samlSPEntityId: '',
                        samlACSURL: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get one of the team's identity providers for single sign-on. The client secret is never returned.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.providerId - Identity provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoProvider>}
     */
    getSSOProvider(params: {
        teamId: string;
        providerId: string;
    }): Promise<Models.SsoProvider>;
    /**
     * Get one of the team's identity providers for single sign-on. The client secret is never returned.
     *
     * @param {string} teamId - Team ID.
     * @param {string} providerId - Identity provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.SsoProvider>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getSSOProvider(
        teamId: string,
        providerId: string,
    ): Promise<Models.SsoProvider>;
    getSSOProvider(
        paramsOrFirst: { teamId: string; providerId: string } | string,
        ...rest: [string?]
    ): Promise<Models.SsoProvider> {
        let params: { teamId: string; providerId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                providerId: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                providerId: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const providerId = params.providerId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/teams/{teamId}/sso/providers/{providerId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{providerId}', encodePath(providerId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'ssoProvider',
            models: {
                ssoProvider: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        teamId: '',
                        type: 'oidc',
                        name: '',
                        roles: [],
                        enabled: false,
                        oidcClientId: '',
                        oidcClientSecretSet: false,
                        oidcWellKnownURL: '',
                        oidcAuthorizationURL: '',
                        oidcTokenURL: '',
                        oidcUserInfoURL: '',
                        samlMetadataURL: '',
                        samlEntityId: '',
                        samlSSOURL: '',
                        samlCertificate: '',
                        samlSPEntityId: '',
                        samlACSURL: '',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Disconnect one of the team's identity providers. People who joined through it stay members.
     *
     * @param {string} params.teamId - Team ID.
     * @param {string} params.providerId - Identity provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteSSOProvider(params: {
        teamId: string;
        providerId: string;
    }): Promise<{}>;
    /**
     * Disconnect one of the team's identity providers. People who joined through it stay members.
     *
     * @param {string} teamId - Team ID.
     * @param {string} providerId - Identity provider ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteSSOProvider(teamId: string, providerId: string): Promise<{}>;
    deleteSSOProvider(
        paramsOrFirst: { teamId: string; providerId: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { teamId: string; providerId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                providerId: string;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                providerId: rest[0] as string,
            };
        }

        const teamId = params.teamId;
        const providerId = params.providerId;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof providerId === 'undefined' || providerId === '') {
            throw new AppwriteException(
                'Missing required parameter: "providerId"',
            );
        }
        const apiPath = '/teams/{teamId}/sso/providers/{providerId}'
            .replace('{teamId}', encodePath(teamId))
            .replace('{providerId}', encodePath(providerId));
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
     * Require single sign-on for a team, or stop requiring it. While required, members with an email on the team's verified domains can reach the team only on a session from single sign-on. Owners are never required: they can always sign in with any method, so a broken identity provider cannot lock the team out. Requiring it needs a verified domain and an enabled identity provider.
     *
     * @param {string} params.teamId - Team ID.
     * @param {boolean} params.required - Whether members on the team's verified domains must reach it through single sign-on. Owners are exempt and can always sign in with any method.
     * @param {number} params.duration - How long a single sign-on session reaches the team, in seconds, before the member has to sign in through single sign-on again. Minimum is 3600 seconds (1 hour), and maximum is 2592000 seconds (30 days). Pass 0 for no limit, which is the default for the teams of a project. An organization always has a limit, 86400 seconds (24 hours) by default. When omitted, the current value is kept.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Team<Preferences>>}
     */
    updateSSORequired<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        teamId: string;
        required: boolean;
        duration?: number;
    }): Promise<Models.Team<Preferences>>;
    /**
     * Require single sign-on for a team, or stop requiring it. While required, members with an email on the team's verified domains can reach the team only on a session from single sign-on. Owners are never required: they can always sign in with any method, so a broken identity provider cannot lock the team out. Requiring it needs a verified domain and an enabled identity provider.
     *
     * @param {string} teamId - Team ID.
     * @param {boolean} required - Whether members on the team's verified domains must reach it through single sign-on. Owners are exempt and can always sign in with any method.
     * @param {number} duration - How long a single sign-on session reaches the team, in seconds, before the member has to sign in through single sign-on again. Minimum is 3600 seconds (1 hour), and maximum is 2592000 seconds (30 days). Pass 0 for no limit, which is the default for the teams of a project. An organization always has a limit, 86400 seconds (24 hours) by default. When omitted, the current value is kept.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Team<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateSSORequired<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        teamId: string,
        required: boolean,
        duration?: number,
    ): Promise<Models.Team<Preferences>>;
    updateSSORequired<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            { teamId: string; required: boolean; duration?: number } | string,
        ...rest: [boolean?, number?]
    ): Promise<Models.Team<Preferences>> {
        let params: { teamId: string; required: boolean; duration?: number };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                teamId: string;
                required: boolean;
                duration?: number;
            };
        } else {
            params = {
                teamId: paramsOrFirst as string,
                required: rest[0] as boolean,
                duration: rest[1] as number,
            };
        }

        const teamId = params.teamId;
        const required = params.required;
        const duration = params.duration;
        if (typeof teamId === 'undefined' || teamId === '') {
            throw new AppwriteException('Missing required parameter: "teamId"');
        }
        if (typeof required === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "required"',
            );
        }
        const apiPath = '/teams/{teamId}/sso/required'.replace(
            '{teamId}',
            encodePath(teamId),
        );
        const apiPayload: Payload = {};
        if (typeof required !== 'undefined') {
            apiPayload['required'] = required;
        }
        if (typeof duration !== 'undefined') {
            apiPayload['duration'] = duration;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'team',
            models: {
                team: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        ssoRequired: false,
                        ssoDuration: 0,
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }
}
