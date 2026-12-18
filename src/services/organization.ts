import {
    AppwriteException,
    Client,
    type Payload,
    applyDefaults,
    encodePath,
} from '../client';
import type { Models } from '../models';

import { Region } from '../enums/region';
import { ProjectKeyScopes } from '../enums/project-key-scopes';
export class Organization {
    client: Client;

    constructor(client: Client) {
        this.client = client;
    }

    /**
     * Get the current organization.
     *
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    get<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(): Promise<Models.Organization<Preferences>> {
        const apiPath = '/organization';
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        platform: 'appwrite',
                        projects: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update the current organization's name.
     *
     * @param {string} params.name - New organization name. Max length: 128 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     */
    update<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: { name: string }): Promise<Models.Organization<Preferences>>;
    /**
     * Update the current organization's name.
     *
     * @param {string} name - New organization name. Max length: 128 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Organization<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    update<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        name: string,
    ): Promise<Models.Organization<Preferences>>;
    update<Preferences extends Models.Preferences = Models.DefaultPreferences>(
        paramsOrFirst: { name: string } | string,
    ): Promise<Models.Organization<Preferences>> {
        let params: { name: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { name: string };
        } else {
            params = {
                name: paramsOrFirst as string,
            };
        }

        const name = params.name;
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/organization';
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
            root: 'organization',
            models: {
                organization: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        total: 0,
                        budgetAlerts: [75],
                        budgetNotify: ['owner', 'billing'],
                        budgetCritical: [],
                        reviewCreditsOverage: true,
                        billingPlan: 'tier-0',
                        billingPlanId: 'tier-0',
                        billingEmail: '',
                        status: 'draft',
                        markedForDeletion: false,
                        ssoRequired: false,
                        platform: 'appwrite',
                        projects: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete the current organization. All projects that belong to the organization are deleted as well.
     *
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    delete(): Promise<{}> {
        const apiPath = '/organization';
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
     * Get a list of your organization's escalations. Use `Query.search('search', term)` to search escalation IDs and names.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, repeat, search
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EscalationList>}
     */
    listEscalations(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.EscalationList>;
    /**
     * Get a list of your organization's escalations. Use `Query.search('search', term)` to search escalation IDs and names.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, repeat, search
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EscalationList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listEscalations(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.EscalationList>;
    listEscalations(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.EscalationList> {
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
        const apiPath = '/organization/escalations';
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
            root: 'escalationList',
            models: {
                escalationList: {
                    defaults: {
                        total: 0,
                        escalations: [],
                    },
                    properties: {
                        escalations: {
                            items: 'escalation',
                        },
                    },
                },
                escalation: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        steps: [],
                        repeat: 0,
                    },
                    properties: {
                        steps: {
                            items: 'escalationStep',
                        },
                    },
                },
                escalationStep: {
                    defaults: {
                        delay: 0,
                        roles: [],
                        userIds: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create an escalation for your organization. A monitor using it notifies the escalation's steps one after another while its alert fires, each by email, push and in the console, until a member acknowledges the alert or it resolves. Each step waits its `delay` in seconds, after the alert fires for the first step and after the previous step for the others, then notifies the members holding its `roles` and those named in `userIds`. With `repeat`, the steps run again from the first, a monitor's cooldown after the last step.
     *
     * @param {string} params.escalationId - Escalation ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Escalation name. Max length: 128 chars.
     * @param {object[]} params.steps - Steps notified in order while nobody acknowledges the alert. Each step is an object with `delay` (seconds to wait before the step, 0 to 2592000, default 0), `roles` (organization roles such as `owner` or `developer`) and `userIds` (organization members who accepted their invitation). A step names each role and member at most once and needs at least one of `roles` or `userIds`. Maximum of 100 steps.
     * @param {number} params.repeat - How many more times the steps run from the first while nobody acknowledges the alert, between 0 and 9. Each round starts a monitor's cooldown after the last step.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Escalation>}
     */
    createEscalation(params: {
        escalationId: string;
        name: string;
        steps: object[];
        repeat?: number;
    }): Promise<Models.Escalation>;
    /**
     * Create an escalation for your organization. A monitor using it notifies the escalation's steps one after another while its alert fires, each by email, push and in the console, until a member acknowledges the alert or it resolves. Each step waits its `delay` in seconds, after the alert fires for the first step and after the previous step for the others, then notifies the members holding its `roles` and those named in `userIds`. With `repeat`, the steps run again from the first, a monitor's cooldown after the last step.
     *
     * @param {string} escalationId - Escalation ID. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, A-Z, 0-9, period, hyphen, and underscore. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Escalation name. Max length: 128 chars.
     * @param {object[]} steps - Steps notified in order while nobody acknowledges the alert. Each step is an object with `delay` (seconds to wait before the step, 0 to 2592000, default 0), `roles` (organization roles such as `owner` or `developer`) and `userIds` (organization members who accepted their invitation). A step names each role and member at most once and needs at least one of `roles` or `userIds`. Maximum of 100 steps.
     * @param {number} repeat - How many more times the steps run from the first while nobody acknowledges the alert, between 0 and 9. Each round starts a monitor's cooldown after the last step.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Escalation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createEscalation(
        escalationId: string,
        name: string,
        steps: object[],
        repeat?: number,
    ): Promise<Models.Escalation>;
    createEscalation(
        paramsOrFirst:
            | {
                  escalationId: string;
                  name: string;
                  steps: object[];
                  repeat?: number;
              }
            | string,
        ...rest: [string?, object[]?, number?]
    ): Promise<Models.Escalation> {
        let params: {
            escalationId: string;
            name: string;
            steps: object[];
            repeat?: number;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                escalationId: string;
                name: string;
                steps: object[];
                repeat?: number;
            };
        } else {
            params = {
                escalationId: paramsOrFirst as string,
                name: rest[0] as string,
                steps: rest[1] as object[],
                repeat: rest[2] as number,
            };
        }

        const escalationId = params.escalationId;
        const name = params.name;
        const steps = params.steps;
        const repeat = params.repeat;
        if (typeof escalationId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "escalationId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof steps === 'undefined') {
            throw new AppwriteException('Missing required parameter: "steps"');
        }
        const apiPath = '/organization/escalations';
        const apiPayload: Payload = {};
        if (typeof escalationId !== 'undefined') {
            apiPayload['escalationId'] = escalationId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof steps !== 'undefined') {
            apiPayload['steps'] = steps;
        }
        if (typeof repeat !== 'undefined') {
            apiPayload['repeat'] = repeat;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'escalation',
            models: {
                escalation: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        steps: [],
                        repeat: 0,
                    },
                    properties: {
                        steps: {
                            items: 'escalationStep',
                        },
                    },
                },
                escalationStep: {
                    defaults: {
                        delay: 0,
                        roles: [],
                        userIds: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get one of your organization's escalations by its ID.
     *
     * @param {string} params.escalationId - Escalation ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Escalation>}
     */
    getEscalation(params: { escalationId: string }): Promise<Models.Escalation>;
    /**
     * Get one of your organization's escalations by its ID.
     *
     * @param {string} escalationId - Escalation ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Escalation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getEscalation(escalationId: string): Promise<Models.Escalation>;
    getEscalation(
        paramsOrFirst: { escalationId: string } | string,
    ): Promise<Models.Escalation> {
        let params: { escalationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { escalationId: string };
        } else {
            params = {
                escalationId: paramsOrFirst as string,
            };
        }

        const escalationId = params.escalationId;
        if (typeof escalationId === 'undefined' || escalationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "escalationId"',
            );
        }
        const apiPath = '/organization/escalations/{escalationId}'.replace(
            '{escalationId}',
            encodePath(escalationId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'escalation',
            models: {
                escalation: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        steps: [],
                        repeat: 0,
                    },
                    properties: {
                        steps: {
                            items: 'escalationStep',
                        },
                    },
                },
                escalationStep: {
                    defaults: {
                        delay: 0,
                        roles: [],
                        userIds: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update an escalation's name, steps or repeats; what you leave out stays as it is. Alerts already escalating keep the steps they started with; the next alert uses the new ones.
     *
     * @param {string} params.escalationId - Escalation ID.
     * @param {string | null} params.name - Escalation name. Max length: 128 chars.
     * @param {object[] | null} params.steps - Steps notified in order while nobody acknowledges the alert. Each step is an object with `delay` (seconds to wait before the step, 0 to 2592000, default 0), `roles` (organization roles such as `owner` or `developer`) and `userIds` (organization members who accepted their invitation). A step names each role and member at most once and needs at least one of `roles` or `userIds`. Maximum of 100 steps.
     * @param {number | null} params.repeat - How many more times the steps run from the first while nobody acknowledges the alert, between 0 and 9. Each round starts a monitor's cooldown after the last step.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Escalation>}
     */
    updateEscalation(params: {
        escalationId: string;
        name?: string | null;
        steps?: object[] | null;
        repeat?: number | null;
    }): Promise<Models.Escalation>;
    /**
     * Update an escalation's name, steps or repeats; what you leave out stays as it is. Alerts already escalating keep the steps they started with; the next alert uses the new ones.
     *
     * @param {string} escalationId - Escalation ID.
     * @param {string | null} name - Escalation name. Max length: 128 chars.
     * @param {object[] | null} steps - Steps notified in order while nobody acknowledges the alert. Each step is an object with `delay` (seconds to wait before the step, 0 to 2592000, default 0), `roles` (organization roles such as `owner` or `developer`) and `userIds` (organization members who accepted their invitation). A step names each role and member at most once and needs at least one of `roles` or `userIds`. Maximum of 100 steps.
     * @param {number | null} repeat - How many more times the steps run from the first while nobody acknowledges the alert, between 0 and 9. Each round starts a monitor's cooldown after the last step.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Escalation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateEscalation(
        escalationId: string,
        name?: string | null,
        steps?: object[] | null,
        repeat?: number | null,
    ): Promise<Models.Escalation>;
    updateEscalation(
        paramsOrFirst:
            | {
                  escalationId: string;
                  name?: string | null;
                  steps?: object[] | null;
                  repeat?: number | null;
              }
            | string,
        ...rest: [(string | null)?, (object[] | null)?, (number | null)?]
    ): Promise<Models.Escalation> {
        let params: {
            escalationId: string;
            name?: string | null;
            steps?: object[] | null;
            repeat?: number | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                escalationId: string;
                name?: string | null;
                steps?: object[] | null;
                repeat?: number | null;
            };
        } else {
            params = {
                escalationId: paramsOrFirst as string,
                name: rest[0] as string | null,
                steps: rest[1] as object[] | null,
                repeat: rest[2] as number | null,
            };
        }

        const escalationId = params.escalationId;
        const name = params.name;
        const steps = params.steps;
        const repeat = params.repeat;
        if (typeof escalationId === 'undefined' || escalationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "escalationId"',
            );
        }
        const apiPath = '/organization/escalations/{escalationId}'.replace(
            '{escalationId}',
            encodePath(escalationId),
        );
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof steps !== 'undefined') {
            apiPayload['steps'] = steps;
        }
        if (typeof repeat !== 'undefined') {
            apiPayload['repeat'] = repeat;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'escalation',
            models: {
                escalation: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        steps: [],
                        repeat: 0,
                    },
                    properties: {
                        steps: {
                            items: 'escalationStep',
                        },
                    },
                },
                escalationStep: {
                    defaults: {
                        delay: 0,
                        roles: [],
                        userIds: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete an escalation. An escalation that a monitor uses cannot be deleted: move the monitor to another escalation or to `notify` roles first. Open alerts keep the steps they started with.
     *
     * @param {string} params.escalationId - Escalation ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteEscalation(params: { escalationId: string }): Promise<{}>;
    /**
     * Delete an escalation. An escalation that a monitor uses cannot be deleted: move the monitor to another escalation or to `notify` roles first. Open alerts keep the steps they started with.
     *
     * @param {string} escalationId - Escalation ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteEscalation(escalationId: string): Promise<{}>;
    deleteEscalation(
        paramsOrFirst: { escalationId: string } | string,
    ): Promise<{}> {
        let params: { escalationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { escalationId: string };
        } else {
            params = {
                escalationId: paramsOrFirst as string,
            };
        }

        const escalationId = params.escalationId;
        if (typeof escalationId === 'undefined' || escalationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "escalationId"',
            );
        }
        const apiPath = '/organization/escalations/{escalationId}'.replace(
            '{escalationId}',
            encodePath(escalationId),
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
     * List app installations on the organization. Any organization member can read installations.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallationList>}
     */
    listInstallations(params?: {
        queries?: string[];
        total?: boolean;
    }): Promise<Models.AppInstallationList>;
    /**
     * List app installations on the organization. Any organization member can read installations.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallationList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listInstallations(
        queries?: string[],
        total?: boolean,
    ): Promise<Models.AppInstallationList>;
    listInstallations(
        paramsOrFirst?: { queries?: string[]; total?: boolean } | string[],
        ...rest: [boolean?]
    ): Promise<Models.AppInstallationList> {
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
        const apiPath = '/organization/installations';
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
     * Install an app on the organization. Only organization members with the owner role can install apps. The installation is granted the scopes the app currently requests.
     *
     * @param {string} params.appId - Application unique ID.
     * @param {string} params.authorizationDetails - Authorization details granted to the installation as a JSON array of objects, each with a `type` and app-defined fields. The Appwrite Console stores authorized project IDs here.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     */
    createInstallation(params: {
        appId: string;
        authorizationDetails?: string;
    }): Promise<Models.AppInstallation>;
    /**
     * Install an app on the organization. Only organization members with the owner role can install apps. The installation is granted the scopes the app currently requests.
     *
     * @param {string} appId - Application unique ID.
     * @param {string} authorizationDetails - Authorization details granted to the installation as a JSON array of objects, each with a `type` and app-defined fields. The Appwrite Console stores authorized project IDs here.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createInstallation(
        appId: string,
        authorizationDetails?: string,
    ): Promise<Models.AppInstallation>;
    createInstallation(
        paramsOrFirst:
            { appId: string; authorizationDetails?: string } | string,
        ...rest: [string?]
    ): Promise<Models.AppInstallation> {
        let params: { appId: string; authorizationDetails?: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                appId: string;
                authorizationDetails?: string;
            };
        } else {
            params = {
                appId: paramsOrFirst as string,
                authorizationDetails: rest[0] as string,
            };
        }

        const appId = params.appId;
        const authorizationDetails = params.authorizationDetails;
        if (typeof appId === 'undefined') {
            throw new AppwriteException('Missing required parameter: "appId"');
        }
        const apiPath = '/organization/installations';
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
     * Get an app installation on the organization by its unique ID. Any organization member can read installations.
     *
     * @param {string} params.installationId - Installation unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     */
    getInstallation(params: {
        installationId: string;
    }): Promise<Models.AppInstallation>;
    /**
     * Get an app installation on the organization by its unique ID. Any organization member can read installations.
     *
     * @param {string} installationId - Installation unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getInstallation(installationId: string): Promise<Models.AppInstallation>;
    getInstallation(
        paramsOrFirst: { installationId: string } | string,
    ): Promise<Models.AppInstallation> {
        let params: { installationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { installationId: string };
        } else {
            params = {
                installationId: paramsOrFirst as string,
            };
        }

        const installationId = params.installationId;
        if (typeof installationId === 'undefined' || installationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "installationId"',
            );
        }
        const apiPath = '/organization/installations/{installationId}'.replace(
            '{installationId}',
            encodePath(installationId),
        );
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
     * Update an app installation on the organization. Only organization members with the owner role can update installations. The installation's granted scopes are refreshed to the scopes the app currently requests; previously issued installation access tokens are revoked.
     *
     * @param {string} params.installationId - Installation unique ID.
     * @param {string | null} params.authorizationDetails - Authorization details granted to the installation as a JSON array of objects, each with a `type` and app-defined fields. Omit to keep the current value.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     */
    updateInstallation(params: {
        installationId: string;
        authorizationDetails?: string | null;
    }): Promise<Models.AppInstallation>;
    /**
     * Update an app installation on the organization. Only organization members with the owner role can update installations. The installation's granted scopes are refreshed to the scopes the app currently requests; previously issued installation access tokens are revoked.
     *
     * @param {string} installationId - Installation unique ID.
     * @param {string | null} authorizationDetails - Authorization details granted to the installation as a JSON array of objects, each with a `type` and app-defined fields. Omit to keep the current value.
     * @throws {AppwriteException}
     * @returns {Promise<Models.AppInstallation>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateInstallation(
        installationId: string,
        authorizationDetails?: string | null,
    ): Promise<Models.AppInstallation>;
    updateInstallation(
        paramsOrFirst:
            | { installationId: string; authorizationDetails?: string | null }
            | string,
        ...rest: [(string | null)?]
    ): Promise<Models.AppInstallation> {
        let params: {
            installationId: string;
            authorizationDetails?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                installationId: string;
                authorizationDetails?: string | null;
            };
        } else {
            params = {
                installationId: paramsOrFirst as string,
                authorizationDetails: rest[0] as string | null,
            };
        }

        const installationId = params.installationId;
        const authorizationDetails = params.authorizationDetails;
        if (typeof installationId === 'undefined' || installationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "installationId"',
            );
        }
        const apiPath = '/organization/installations/{installationId}'.replace(
            '{installationId}',
            encodePath(installationId),
        );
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
     * Uninstall an app from the organization by its installation ID. Only organization members with the owner role can remove installations. Previously issued installation access tokens are revoked.
     *
     * @param {string} params.installationId - Installation unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteInstallation(params: { installationId: string }): Promise<{}>;
    /**
     * Uninstall an app from the organization by its installation ID. Only organization members with the owner role can remove installations. Previously issued installation access tokens are revoked.
     *
     * @param {string} installationId - Installation unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteInstallation(installationId: string): Promise<{}>;
    deleteInstallation(
        paramsOrFirst: { installationId: string } | string,
    ): Promise<{}> {
        let params: { installationId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { installationId: string };
        } else {
            params = {
                installationId: paramsOrFirst as string,
            };
        }

        const installationId = params.installationId;
        if (typeof installationId === 'undefined' || installationId === '') {
            throw new AppwriteException(
                'Missing required parameter: "installationId"',
            );
        }
        const apiPath = '/organization/installations/{installationId}'.replace(
            '{installationId}',
            encodePath(installationId),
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
     * Get a list of all memberships from the current organization.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: userId, teamId, invited, joined, confirm, roles
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MembershipList>}
     */
    listMemberships(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.MembershipList>;
    /**
     * Get a list of all memberships from the current organization.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: userId, teamId, invited, joined, confirm, roles
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.MembershipList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listMemberships(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.MembershipList>;
    listMemberships(
        paramsOrFirst?:
            { queries?: string[]; search?: string; total?: boolean } | string[],
        ...rest: [string?, boolean?]
    ): Promise<Models.MembershipList> {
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
        const apiPath = '/organization/memberships';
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
     * Invite a new member to join the current organization. An email with a link to join the organization will be sent to the new member's email address. If member doesn't exist in the project it will be automatically created.
     *
     * @param {string[]} params.roles - Array of strings. Use this param to set the user roles in the organization. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @param {string} params.email - Email of the new organization member.
     * @param {string} params.userId - ID of the user to be added to the organization.
     * @param {string} params.phone - Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} params.url - URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied.
     * @param {string} params.name - Name of the new organization member. Max length: 128 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     */
    createMembership(params: {
        roles: string[];
        email?: string;
        userId?: string;
        phone?: string;
        url?: string;
        name?: string;
    }): Promise<Models.Membership>;
    /**
     * Invite a new member to join the current organization. An email with a link to join the organization will be sent to the new member's email address. If member doesn't exist in the project it will be automatically created.
     *
     * @param {string[]} roles - Array of strings. Use this param to set the user roles in the organization. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @param {string} email - Email of the new organization member.
     * @param {string} userId - ID of the user to be added to the organization.
     * @param {string} phone - Phone number. Format this number with a leading '+' and a country code, e.g., +16175551212.
     * @param {string} url - URL to redirect the user back to your app from the invitation email. This parameter is not required when an API key is supplied.
     * @param {string} name - Name of the new organization member. Max length: 128 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createMembership(
        roles: string[],
        email?: string,
        userId?: string,
        phone?: string,
        url?: string,
        name?: string,
    ): Promise<Models.Membership>;
    createMembership(
        paramsOrFirst:
            | {
                  roles: string[];
                  email?: string;
                  userId?: string;
                  phone?: string;
                  url?: string;
                  name?: string;
              }
            | string[],
        ...rest: [string?, string?, string?, string?, string?]
    ): Promise<Models.Membership> {
        let params: {
            roles: string[];
            email?: string;
            userId?: string;
            phone?: string;
            url?: string;
            name?: string;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                roles: string[];
                email?: string;
                userId?: string;
                phone?: string;
                url?: string;
                name?: string;
            };
        } else {
            params = {
                roles: paramsOrFirst as string[],
                email: rest[0] as string,
                userId: rest[1] as string,
                phone: rest[2] as string,
                url: rest[3] as string,
                name: rest[4] as string,
            };
        }

        const roles = params.roles;
        const email = params.email;
        const userId = params.userId;
        const phone = params.phone;
        const url = params.url;
        const name = params.name;
        if (typeof roles === 'undefined') {
            throw new AppwriteException('Missing required parameter: "roles"');
        }
        const apiPath = '/organization/memberships';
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
     * Get a membership from the current organization by its unique ID.
     *
     * @param {string} params.membershipId - Membership ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     */
    getMembership(params: { membershipId: string }): Promise<Models.Membership>;
    /**
     * Get a membership from the current organization by its unique ID.
     *
     * @param {string} membershipId - Membership ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getMembership(membershipId: string): Promise<Models.Membership>;
    getMembership(
        paramsOrFirst: { membershipId: string } | string,
    ): Promise<Models.Membership> {
        let params: { membershipId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { membershipId: string };
        } else {
            params = {
                membershipId: paramsOrFirst as string,
            };
        }

        const membershipId = params.membershipId;
        if (typeof membershipId === 'undefined' || membershipId === '') {
            throw new AppwriteException(
                'Missing required parameter: "membershipId"',
            );
        }
        const apiPath = '/organization/memberships/{membershipId}'.replace(
            '{membershipId}',
            encodePath(membershipId),
        );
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
     * Modify the roles of a member in the current organization.
     *
     * @param {string} params.membershipId - Membership ID.
     * @param {string[]} params.roles - An array of strings. Use this param to set the user's roles in the organization. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     */
    updateMembership(params: {
        membershipId: string;
        roles: string[];
    }): Promise<Models.Membership>;
    /**
     * Modify the roles of a member in the current organization.
     *
     * @param {string} membershipId - Membership ID.
     * @param {string[]} roles - An array of strings. Use this param to set the user's roles in the organization. A role can be any string. Learn more about [roles and permissions](https://appwrite.io/docs/permissions). Maximum of 100 roles are allowed, each 81 characters long.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Membership>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateMembership(
        membershipId: string,
        roles: string[],
    ): Promise<Models.Membership>;
    updateMembership(
        paramsOrFirst: { membershipId: string; roles: string[] } | string,
        ...rest: [string[]?]
    ): Promise<Models.Membership> {
        let params: { membershipId: string; roles: string[] };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                membershipId: string;
                roles: string[];
            };
        } else {
            params = {
                membershipId: paramsOrFirst as string,
                roles: rest[0] as string[],
            };
        }

        const membershipId = params.membershipId;
        const roles = params.roles;
        if (typeof membershipId === 'undefined' || membershipId === '') {
            throw new AppwriteException(
                'Missing required parameter: "membershipId"',
            );
        }
        if (typeof roles === 'undefined') {
            throw new AppwriteException('Missing required parameter: "roles"');
        }
        const apiPath = '/organization/memberships/{membershipId}'.replace(
            '{membershipId}',
            encodePath(membershipId),
        );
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
     * Remove a member from the current organization. The member is removed whether they accepted the invitation or not; a pending invitation is revoked.
     *
     * @param {string} params.membershipId - Membership ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteMembership(params: { membershipId: string }): Promise<{}>;
    /**
     * Remove a member from the current organization. The member is removed whether they accepted the invitation or not; a pending invitation is revoked.
     *
     * @param {string} membershipId - Membership ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteMembership(membershipId: string): Promise<{}>;
    deleteMembership(
        paramsOrFirst: { membershipId: string } | string,
    ): Promise<{}> {
        let params: { membershipId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { membershipId: string };
        } else {
            params = {
                membershipId: paramsOrFirst as string,
            };
        }

        const membershipId = params.membershipId;
        if (typeof membershipId === 'undefined' || membershipId === '') {
            throw new AppwriteException(
                'Missing required parameter: "membershipId"',
            );
        }
        const apiPath = '/organization/memberships/{membershipId}'.replace(
            '{membershipId}',
            encodePath(membershipId),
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
     * Get a list of all projects. You can use the query params to filter your results.
     *
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, teamId, labels, search, accessedAt
     * @param {string} params.search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ProjectList<Preferences>>}
     */
    listProjects<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params?: {
        queries?: string[];
        search?: string;
        total?: boolean;
    }): Promise<Models.ProjectList<Preferences>>;
    /**
     * Get a list of all projects. You can use the query params to filter your results.
     *
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: name, teamId, labels, search, accessedAt
     * @param {string} search - Search term to filter your list results. Max length: 256 chars.
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.ProjectList<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listProjects<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        queries?: string[],
        search?: string,
        total?: boolean,
    ): Promise<Models.ProjectList<Preferences>>;
    listProjects<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst?:
            { queries?: string[]; search?: string; total?: boolean } | string[],
        ...rest: [string?, boolean?]
    ): Promise<Models.ProjectList<Preferences>> {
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
        const apiPath = '/organization/projects';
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
            root: 'projectList',
            models: {
                projectList: {
                    defaults: {
                        total: 0,
                        projects: [],
                    },
                    properties: {
                        projects: {
                            items: 'project',
                        },
                    },
                },
                project: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        teamId: '',
                        region: 'fra',
                        smtpEnabled: false,
                        smtpSenderName: '',
                        smtpSenderEmail: '',
                        smtpReplyToName: '',
                        smtpReplyToEmail: '',
                        smtpHost: '',
                        smtpPort: 0,
                        smtpUsername: '',
                        smtpPassword: '',
                        smtpSecure: '',
                        ldapEnabled: false,
                        ldapHosts: [],
                        ldapPort: 636,
                        ldapEncryption: 'ldaps',
                        ldapVerification: true,
                        ldapCertificate: '',
                        ldapTimeout: 10,
                        ldapBaseDn: '',
                        ldapBindDn: '',
                        ldapBindPassword: '',
                        ldapUserFilter: '(uid={username})',
                        ldapRequiredGroupDn: '',
                        ldapIdAttribute: 'entryUUID',
                        ldapEmailAttribute: 'mail',
                        ldapNameAttribute: 'cn',
                        ldapPhoneAttribute: '',
                        pingCount: 0,
                        pingedAt: '',
                        labels: [],
                        status: 'active',
                        onboarding: {},
                        authMethods: [],
                        services: [],
                        protocols: [],
                        blocks: [],
                        consoleAccessedAt: '',
                    },
                    properties: {
                        authMethods: {
                            items: 'projectAuthMethod',
                        },
                        services: {
                            items: 'projectService',
                        },
                        protocols: {
                            items: 'projectProtocol',
                        },
                        blocks: {
                            items: 'block',
                        },
                    },
                },
                projectAuthMethod: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectService: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectProtocol: {
                    defaults: {
                        enabled: true,
                    },
                },
                block: {
                    defaults: {
                        $createdAt: '',
                        resourceType: '',
                        resourceId: '',
                        mode: 'full',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new project.
     *
     * @param {string} params.projectId - Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, and hyphen. Can't start with a special char. Max length is 36 chars.
     * @param {string} params.name - Project name. Max length: 128 chars.
     * @param {Region} params.region - Project Region.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Project<Preferences>>}
     */
    createProject<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        projectId: string;
        name: string;
        region?: Region;
    }): Promise<Models.Project<Preferences>>;
    /**
     * Create a new project.
     *
     * @param {string} projectId - Unique Id. Choose a custom ID or generate a random ID with `ID.unique()`. Valid chars are a-z, and hyphen. Can't start with a special char. Max length is 36 chars.
     * @param {string} name - Project name. Max length: 128 chars.
     * @param {Region} region - Project Region.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Project<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createProject<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        projectId: string,
        name: string,
        region?: Region,
    ): Promise<Models.Project<Preferences>>;
    createProject<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst:
            { projectId: string; name: string; region?: Region } | string,
        ...rest: [string?, Region?]
    ): Promise<Models.Project<Preferences>> {
        let params: { projectId: string; name: string; region?: Region };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                name: string;
                region?: Region;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                name: rest[0] as string,
                region: rest[1] as Region,
            };
        }

        const projectId = params.projectId;
        const name = params.name;
        const region = params.region;
        if (typeof projectId === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/organization/projects';
        const apiPayload: Payload = {};
        if (typeof projectId !== 'undefined') {
            apiPayload['projectId'] = projectId;
        }
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof region !== 'undefined') {
            apiPayload['region'] = region;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'project',
            models: {
                project: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        teamId: '',
                        region: 'fra',
                        smtpEnabled: false,
                        smtpSenderName: '',
                        smtpSenderEmail: '',
                        smtpReplyToName: '',
                        smtpReplyToEmail: '',
                        smtpHost: '',
                        smtpPort: 0,
                        smtpUsername: '',
                        smtpPassword: '',
                        smtpSecure: '',
                        ldapEnabled: false,
                        ldapHosts: [],
                        ldapPort: 636,
                        ldapEncryption: 'ldaps',
                        ldapVerification: true,
                        ldapCertificate: '',
                        ldapTimeout: 10,
                        ldapBaseDn: '',
                        ldapBindDn: '',
                        ldapBindPassword: '',
                        ldapUserFilter: '(uid={username})',
                        ldapRequiredGroupDn: '',
                        ldapIdAttribute: 'entryUUID',
                        ldapEmailAttribute: 'mail',
                        ldapNameAttribute: 'cn',
                        ldapPhoneAttribute: '',
                        pingCount: 0,
                        pingedAt: '',
                        labels: [],
                        status: 'active',
                        onboarding: {},
                        authMethods: [],
                        services: [],
                        protocols: [],
                        blocks: [],
                        consoleAccessedAt: '',
                    },
                    properties: {
                        authMethods: {
                            items: 'projectAuthMethod',
                        },
                        services: {
                            items: 'projectService',
                        },
                        protocols: {
                            items: 'projectProtocol',
                        },
                        blocks: {
                            items: 'block',
                        },
                    },
                },
                projectAuthMethod: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectService: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectProtocol: {
                    defaults: {
                        enabled: true,
                    },
                },
                block: {
                    defaults: {
                        $createdAt: '',
                        resourceType: '',
                        resourceId: '',
                        mode: 'full',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a project.
     *
     * @param {string} params.projectId - Project unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Project<Preferences>>}
     */
    getProject<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: { projectId: string }): Promise<Models.Project<Preferences>>;
    /**
     * Get a project.
     *
     * @param {string} projectId - Project unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Project<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getProject<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(projectId: string): Promise<Models.Project<Preferences>>;
    getProject<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { projectId: string } | string,
    ): Promise<Models.Project<Preferences>> {
        let params: { projectId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { projectId: string };
        } else {
            params = {
                projectId: paramsOrFirst as string,
            };
        }

        const projectId = params.projectId;
        if (typeof projectId === 'undefined' || projectId === '') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        const apiPath = '/organization/projects/{projectId}'.replace(
            '{projectId}',
            encodePath(projectId),
        );
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'project',
            models: {
                project: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        teamId: '',
                        region: 'fra',
                        smtpEnabled: false,
                        smtpSenderName: '',
                        smtpSenderEmail: '',
                        smtpReplyToName: '',
                        smtpReplyToEmail: '',
                        smtpHost: '',
                        smtpPort: 0,
                        smtpUsername: '',
                        smtpPassword: '',
                        smtpSecure: '',
                        ldapEnabled: false,
                        ldapHosts: [],
                        ldapPort: 636,
                        ldapEncryption: 'ldaps',
                        ldapVerification: true,
                        ldapCertificate: '',
                        ldapTimeout: 10,
                        ldapBaseDn: '',
                        ldapBindDn: '',
                        ldapBindPassword: '',
                        ldapUserFilter: '(uid={username})',
                        ldapRequiredGroupDn: '',
                        ldapIdAttribute: 'entryUUID',
                        ldapEmailAttribute: 'mail',
                        ldapNameAttribute: 'cn',
                        ldapPhoneAttribute: '',
                        pingCount: 0,
                        pingedAt: '',
                        labels: [],
                        status: 'active',
                        onboarding: {},
                        authMethods: [],
                        services: [],
                        protocols: [],
                        blocks: [],
                        consoleAccessedAt: '',
                    },
                    properties: {
                        authMethods: {
                            items: 'projectAuthMethod',
                        },
                        services: {
                            items: 'projectService',
                        },
                        protocols: {
                            items: 'projectProtocol',
                        },
                        blocks: {
                            items: 'block',
                        },
                    },
                },
                projectAuthMethod: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectService: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectProtocol: {
                    defaults: {
                        enabled: true,
                    },
                },
                block: {
                    defaults: {
                        $createdAt: '',
                        resourceType: '',
                        resourceId: '',
                        mode: 'full',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a project by its unique ID.
     *
     * @param {string} params.projectId - Project unique ID.
     * @param {string} params.name - Project name. Max length: 128 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Project<Preferences>>}
     */
    updateProject<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(params: {
        projectId: string;
        name: string;
    }): Promise<Models.Project<Preferences>>;
    /**
     * Update a project by its unique ID.
     *
     * @param {string} projectId - Project unique ID.
     * @param {string} name - Project name. Max length: 128 chars.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Project<Preferences>>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateProject<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(projectId: string, name: string): Promise<Models.Project<Preferences>>;
    updateProject<
        Preferences extends Models.Preferences = Models.DefaultPreferences,
    >(
        paramsOrFirst: { projectId: string; name: string } | string,
        ...rest: [string?]
    ): Promise<Models.Project<Preferences>> {
        let params: { projectId: string; name: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                name: string;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                name: rest[0] as string,
            };
        }

        const projectId = params.projectId;
        const name = params.name;
        if (typeof projectId === 'undefined' || projectId === '') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        const apiPath = '/organization/projects/{projectId}'.replace(
            '{projectId}',
            encodePath(projectId),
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

        const request = this.client.call('patch', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'project',
            models: {
                project: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        teamId: '',
                        region: 'fra',
                        smtpEnabled: false,
                        smtpSenderName: '',
                        smtpSenderEmail: '',
                        smtpReplyToName: '',
                        smtpReplyToEmail: '',
                        smtpHost: '',
                        smtpPort: 0,
                        smtpUsername: '',
                        smtpPassword: '',
                        smtpSecure: '',
                        ldapEnabled: false,
                        ldapHosts: [],
                        ldapPort: 636,
                        ldapEncryption: 'ldaps',
                        ldapVerification: true,
                        ldapCertificate: '',
                        ldapTimeout: 10,
                        ldapBaseDn: '',
                        ldapBindDn: '',
                        ldapBindPassword: '',
                        ldapUserFilter: '(uid={username})',
                        ldapRequiredGroupDn: '',
                        ldapIdAttribute: 'entryUUID',
                        ldapEmailAttribute: 'mail',
                        ldapNameAttribute: 'cn',
                        ldapPhoneAttribute: '',
                        pingCount: 0,
                        pingedAt: '',
                        labels: [],
                        status: 'active',
                        onboarding: {},
                        authMethods: [],
                        services: [],
                        protocols: [],
                        blocks: [],
                        consoleAccessedAt: '',
                    },
                    properties: {
                        authMethods: {
                            items: 'projectAuthMethod',
                        },
                        services: {
                            items: 'projectService',
                        },
                        protocols: {
                            items: 'projectProtocol',
                        },
                        blocks: {
                            items: 'block',
                        },
                    },
                },
                projectAuthMethod: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectService: {
                    defaults: {
                        enabled: true,
                    },
                },
                projectProtocol: {
                    defaults: {
                        enabled: true,
                    },
                },
                block: {
                    defaults: {
                        $createdAt: '',
                        resourceType: '',
                        resourceId: '',
                        mode: 'full',
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a project by its unique ID.
     *
     * @param {string} params.projectId - Project unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteProject(params: { projectId: string }): Promise<{}>;
    /**
     * Delete a project by its unique ID.
     *
     * @param {string} projectId - Project unique ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteProject(projectId: string): Promise<{}>;
    deleteProject(paramsOrFirst: { projectId: string } | string): Promise<{}> {
        let params: { projectId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as { projectId: string };
        } else {
            params = {
                projectId: paramsOrFirst as string,
            };
        }

        const projectId = params.projectId;
        if (typeof projectId === 'undefined' || projectId === '') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        const apiPath = '/organization/projects/{projectId}'.replace(
            '{projectId}',
            encodePath(projectId),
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
     * Get a list of all API keys of a project in your organization.
     *
     * @param {string} params.projectId - Project unique ID.
     * @param {string[]} params.queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: expire, accessedAt, name, scopes
     * @param {boolean} params.total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.KeyList>}
     */
    listProjectKeys(params: {
        projectId: string;
        queries?: string[];
        total?: boolean;
    }): Promise<Models.KeyList>;
    /**
     * Get a list of all API keys of a project in your organization.
     *
     * @param {string} projectId - Project unique ID.
     * @param {string[]} queries - Array of query strings generated using the Query class provided by the SDK. [Learn more about queries](https://appwrite.io/docs/queries). Maximum of 100 queries are allowed, each 4096 characters long. You may filter on the following attributes: expire, accessedAt, name, scopes
     * @param {boolean} total - When set to false, the total count returned will be 0 and will not be calculated.
     * @throws {AppwriteException}
     * @returns {Promise<Models.KeyList>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    listProjectKeys(
        projectId: string,
        queries?: string[],
        total?: boolean,
    ): Promise<Models.KeyList>;
    listProjectKeys(
        paramsOrFirst:
            { projectId: string; queries?: string[]; total?: boolean } | string,
        ...rest: [string[]?, boolean?]
    ): Promise<Models.KeyList> {
        let params: { projectId: string; queries?: string[]; total?: boolean };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                queries?: string[];
                total?: boolean;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                queries: rest[0] as string[],
                total: rest[1] as boolean,
            };
        }

        const projectId = params.projectId;
        const queries = params.queries;
        const total = params.total;
        if (typeof projectId === 'undefined' || projectId === '') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        const apiPath = '/organization/projects/{projectId}/keys'.replace(
            '{projectId}',
            encodePath(projectId),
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
            root: 'keyList',
            models: {
                keyList: {
                    defaults: {
                        total: 0,
                        keys: [],
                    },
                    properties: {
                        keys: {
                            items: 'key',
                        },
                    },
                },
                key: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        expire: '',
                        scopes: [],
                        secret: '',
                        accessedAt: '',
                        sdks: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Create a new ephemeral API key for a project in your organization. It's recommended to have multiple API keys with strict scopes for separate functions within your project.
     *
     * You can also create a standard API key if you need a longer-lived key instead.
     *
     * @param {string} params.projectId - Project unique ID.
     * @param {ProjectKeyScopes[]} params.scopes - Key scopes list. Maximum of 200 scopes are allowed.
     * @param {number} params.duration - Time in seconds before ephemeral key expires. Maximum duration is 3600 seconds.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EphemeralKey>}
     */
    createEphemeralProjectKey(params: {
        projectId: string;
        scopes: ProjectKeyScopes[];
        duration: number;
    }): Promise<Models.EphemeralKey>;
    /**
     * Create a new ephemeral API key for a project in your organization. It's recommended to have multiple API keys with strict scopes for separate functions within your project.
     *
     * You can also create a standard API key if you need a longer-lived key instead.
     *
     * @param {string} projectId - Project unique ID.
     * @param {ProjectKeyScopes[]} scopes - Key scopes list. Maximum of 200 scopes are allowed.
     * @param {number} duration - Time in seconds before ephemeral key expires. Maximum duration is 3600 seconds.
     * @throws {AppwriteException}
     * @returns {Promise<Models.EphemeralKey>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    createEphemeralProjectKey(
        projectId: string,
        scopes: ProjectKeyScopes[],
        duration: number,
    ): Promise<Models.EphemeralKey>;
    createEphemeralProjectKey(
        paramsOrFirst:
            | {
                  projectId: string;
                  scopes: ProjectKeyScopes[];
                  duration: number;
              }
            | string,
        ...rest: [ProjectKeyScopes[]?, number?]
    ): Promise<Models.EphemeralKey> {
        let params: {
            projectId: string;
            scopes: ProjectKeyScopes[];
            duration: number;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                scopes: ProjectKeyScopes[];
                duration: number;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                scopes: rest[0] as ProjectKeyScopes[],
                duration: rest[1] as number,
            };
        }

        const projectId = params.projectId;
        const scopes = params.scopes;
        const duration = params.duration;
        if (typeof projectId === 'undefined' || projectId === '') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        if (typeof scopes === 'undefined') {
            throw new AppwriteException('Missing required parameter: "scopes"');
        }
        if (typeof duration === 'undefined') {
            throw new AppwriteException(
                'Missing required parameter: "duration"',
            );
        }
        const apiPath =
            '/organization/projects/{projectId}/keys/ephemeral'.replace(
                '{projectId}',
                encodePath(projectId),
            );
        const apiPayload: Payload = {};
        if (typeof scopes !== 'undefined') {
            apiPayload['scopes'] = scopes;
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

        const request = this.client.call('post', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'ephemeralKey',
            models: {
                ephemeralKey: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        expire: '',
                        scopes: [],
                        secret: '',
                        accessedAt: '',
                        sdks: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Get a project key by its unique ID.
     *
     * @param {string} params.projectId - Project unique ID.
     * @param {string} params.keyId - Key ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Key>}
     */
    getProjectKey(params: {
        projectId: string;
        keyId: string;
    }): Promise<Models.Key>;
    /**
     * Get a project key by its unique ID.
     *
     * @param {string} projectId - Project unique ID.
     * @param {string} keyId - Key ID.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Key>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    getProjectKey(projectId: string, keyId: string): Promise<Models.Key>;
    getProjectKey(
        paramsOrFirst: { projectId: string; keyId: string } | string,
        ...rest: [string?]
    ): Promise<Models.Key> {
        let params: { projectId: string; keyId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                keyId: string;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                keyId: rest[0] as string,
            };
        }

        const projectId = params.projectId;
        const keyId = params.keyId;
        if (typeof projectId === 'undefined' || projectId === '') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        if (typeof keyId === 'undefined' || keyId === '') {
            throw new AppwriteException('Missing required parameter: "keyId"');
        }
        const apiPath = '/organization/projects/{projectId}/keys/{keyId}'
            .replace('{projectId}', encodePath(projectId))
            .replace('{keyId}', encodePath(keyId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            accept: 'application/json',
        };

        const request = this.client.call('get', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'key',
            models: {
                key: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        expire: '',
                        scopes: [],
                        secret: '',
                        accessedAt: '',
                        sdks: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Update a project key by its unique ID. Use this endpoint to update the name, scopes, or expiration time of an API key.
     *
     * @param {string} params.projectId - Project unique ID.
     * @param {string} params.keyId - Key ID.
     * @param {string} params.name - Key name. Max length: 128 chars.
     * @param {ProjectKeyScopes[]} params.scopes - Key scopes list. Maximum of 200 scopes are allowed.
     * @param {string | null} params.expire - Expiration time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Use null for unlimited expiration.
     * @param {string | null} params.description - Optional description for the key.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Key>}
     */
    updateProjectKey(params: {
        projectId: string;
        keyId: string;
        name: string;
        scopes: ProjectKeyScopes[];
        expire?: string | null;
        description?: string | null;
    }): Promise<Models.Key>;
    /**
     * Update a project key by its unique ID. Use this endpoint to update the name, scopes, or expiration time of an API key.
     *
     * @param {string} projectId - Project unique ID.
     * @param {string} keyId - Key ID.
     * @param {string} name - Key name. Max length: 128 chars.
     * @param {ProjectKeyScopes[]} scopes - Key scopes list. Maximum of 200 scopes are allowed.
     * @param {string | null} expire - Expiration time in [ISO 8601](https://www.iso.org/iso-8601-date-and-time-format.html) format. Use null for unlimited expiration.
     * @param {string | null} description - Optional description for the key.
     * @throws {AppwriteException}
     * @returns {Promise<Models.Key>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    updateProjectKey(
        projectId: string,
        keyId: string,
        name: string,
        scopes: ProjectKeyScopes[],
        expire?: string | null,
        description?: string | null,
    ): Promise<Models.Key>;
    updateProjectKey(
        paramsOrFirst:
            | {
                  projectId: string;
                  keyId: string;
                  name: string;
                  scopes: ProjectKeyScopes[];
                  expire?: string | null;
                  description?: string | null;
              }
            | string,
        ...rest: [
            string?,
            string?,
            ProjectKeyScopes[]?,
            (string | null)?,
            (string | null)?,
        ]
    ): Promise<Models.Key> {
        let params: {
            projectId: string;
            keyId: string;
            name: string;
            scopes: ProjectKeyScopes[];
            expire?: string | null;
            description?: string | null;
        };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                keyId: string;
                name: string;
                scopes: ProjectKeyScopes[];
                expire?: string | null;
                description?: string | null;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                keyId: rest[0] as string,
                name: rest[1] as string,
                scopes: rest[2] as ProjectKeyScopes[],
                expire: rest[3] as string | null,
                description: rest[4] as string | null,
            };
        }

        const projectId = params.projectId;
        const keyId = params.keyId;
        const name = params.name;
        const scopes = params.scopes;
        const expire = params.expire;
        const description = params.description;
        if (typeof projectId === 'undefined' || projectId === '') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        if (typeof keyId === 'undefined' || keyId === '') {
            throw new AppwriteException('Missing required parameter: "keyId"');
        }
        if (typeof name === 'undefined') {
            throw new AppwriteException('Missing required parameter: "name"');
        }
        if (typeof scopes === 'undefined') {
            throw new AppwriteException('Missing required parameter: "scopes"');
        }
        const apiPath = '/organization/projects/{projectId}/keys/{keyId}'
            .replace('{projectId}', encodePath(projectId))
            .replace('{keyId}', encodePath(keyId));
        const apiPayload: Payload = {};
        if (typeof name !== 'undefined') {
            apiPayload['name'] = name;
        }
        if (typeof scopes !== 'undefined') {
            apiPayload['scopes'] = scopes;
        }
        if (typeof expire !== 'undefined') {
            apiPayload['expire'] = expire;
        }
        if (typeof description !== 'undefined') {
            apiPayload['description'] = description;
        }
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        const request = this.client.call('put', uri, apiHeaders, apiPayload);
        const defaults = {
            root: 'key',
            models: {
                key: {
                    defaults: {
                        $id: '',
                        $createdAt: '',
                        $updatedAt: '',
                        name: '',
                        description: '',
                        expire: '',
                        scopes: [],
                        secret: '',
                        accessedAt: '',
                        sdks: [],
                    },
                },
            },
        };

        return request.then((response) => applyDefaults(response, defaults));
    }

    /**
     * Delete a project key by its unique ID. Once deleted, the key can no longer be used to authenticate API calls.
     *
     * @param {string} params.projectId - Project unique ID.
     * @param {string} params.keyId - Key ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     */
    deleteProjectKey(params: { projectId: string; keyId: string }): Promise<{}>;
    /**
     * Delete a project key by its unique ID. Once deleted, the key can no longer be used to authenticate API calls.
     *
     * @param {string} projectId - Project unique ID.
     * @param {string} keyId - Key ID.
     * @throws {AppwriteException}
     * @returns {Promise<{}>}
     * @deprecated Use the object parameter style method for a better developer experience.
     */
    deleteProjectKey(projectId: string, keyId: string): Promise<{}>;
    deleteProjectKey(
        paramsOrFirst: { projectId: string; keyId: string } | string,
        ...rest: [string?]
    ): Promise<{}> {
        let params: { projectId: string; keyId: string };

        if (
            paramsOrFirst &&
            typeof paramsOrFirst === 'object' &&
            !Array.isArray(paramsOrFirst)
        ) {
            params = (paramsOrFirst || {}) as {
                projectId: string;
                keyId: string;
            };
        } else {
            params = {
                projectId: paramsOrFirst as string,
                keyId: rest[0] as string,
            };
        }

        const projectId = params.projectId;
        const keyId = params.keyId;
        if (typeof projectId === 'undefined' || projectId === '') {
            throw new AppwriteException(
                'Missing required parameter: "projectId"',
            );
        }
        if (typeof keyId === 'undefined' || keyId === '') {
            throw new AppwriteException('Missing required parameter: "keyId"');
        }
        const apiPath = '/organization/projects/{projectId}/keys/{keyId}'
            .replace('{projectId}', encodePath(projectId))
            .replace('{keyId}', encodePath(keyId));
        const apiPayload: Payload = {};
        const uri = new URL(this.client.config.endpoint + apiPath);

        const apiHeaders: { [header: string]: string } = {
            'X-Appwrite-Project': this.client.config.project,
            'content-type': 'application/json',
            accept: 'application/json',
        };

        return this.client.call('delete', uri, apiHeaders, apiPayload);
    }
}
